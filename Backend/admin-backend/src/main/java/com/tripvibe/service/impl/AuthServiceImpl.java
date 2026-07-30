package com.tripvibe.service.impl;

import com.tripvibe.dto.request.*;
import com.tripvibe.dto.response.AuthResponse;
import com.tripvibe.dto.response.MessageResponse;
import com.tripvibe.entity.Role;
import com.tripvibe.entity.User;
import com.tripvibe.enums.RoleName;
import com.tripvibe.exception.BadRequestException;
import com.tripvibe.exception.DuplicateResourceException;
import com.tripvibe.exception.ResourceNotFoundException;
import com.tripvibe.mapper.UserMapper;
import com.tripvibe.repository.RoleRepository;
import com.tripvibe.repository.UserRepository;
import com.tripvibe.security.jwt.JwtUtil;
import com.tripvibe.security.service.UserPrincipal;
import com.tripvibe.service.AuthService;
import com.tripvibe.util.EmailService;
import com.tripvibe.util.RandomTokenGenerator;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final EmailService emailService;

    public AuthServiceImpl(UserRepository userRepository, RoleRepository roleRepository,
                            PasswordEncoder passwordEncoder, AuthenticationManager authenticationManager,
                            JwtUtil jwtUtil, EmailService emailService) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
        this.emailService = emailService;
    }

    @Override
    @Transactional
    public MessageResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("An account with this email already exists");
        }

        Role userRole = roleRepository.findByName(RoleName.ROLE_USER)
                .orElseThrow(() -> new ResourceNotFoundException("Role", "name", RoleName.ROLE_USER));

        User user = new User();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhone(request.getPhone());
        user.setEnabled(true); // set false if email verification is enforced before login
        Set<Role> roles = new HashSet<>();
        roles.add(userRole);
        user.setRoles(roles);

        String verificationToken = RandomTokenGenerator.generate();
        user.setEmailVerificationToken(verificationToken);
        user.setEmailVerificationTokenExpiry(LocalDateTime.now().plusHours(24));

        userRepository.save(user);

        emailService.sendSimpleMessage(user.getEmail(), "Welcome to TripVibe - Verify your email",
                "Hi " + user.getFullName() + ",\n\nYour email verification token is: " + verificationToken +
                        "\n\nUse POST /api/auth/verify-email?token=" + verificationToken + " to verify your account.");

        return new MessageResponse("Registration successful. Please check your email to verify your account.");
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));

        UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();

        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));

        String accessToken = jwtUtil.generateAccessToken(principal);
        String refreshToken = jwtUtil.generateRefreshToken(principal);

        return new AuthResponse(accessToken, refreshToken, UserMapper.toResponse(user));
    }

    @Override
    public AuthResponse refreshToken(RefreshTokenRequest request) {
        String token = request.getRefreshToken();

        if (!jwtUtil.validateToken(token) || !"REFRESH".equals(jwtUtil.getTokenType(token))) {
            throw new BadRequestException("Invalid or expired refresh token");
        }

        Long userId = jwtUtil.getUserIdFromToken(token);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        UserPrincipal principal = UserPrincipal.create(user);
        String newAccessToken = jwtUtil.generateAccessToken(principal);
        String newRefreshToken = jwtUtil.generateRefreshToken(principal);

        return new AuthResponse(newAccessToken, newRefreshToken, UserMapper.toResponse(user));
    }

    @Override
    public MessageResponse logout(String refreshToken) {
        // Stateless JWT: nothing to invalidate server-side without a token blacklist store.
        // Client is expected to discard both tokens. A blacklist (e.g. Redis) can be added here.
        return new MessageResponse("Logged out successfully");
    }

    @Override
    @Transactional
    public MessageResponse forgotPassword(ForgotPasswordRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", request.getEmail()));

        String resetToken = RandomTokenGenerator.generate();
        user.setPasswordResetToken(resetToken);
        user.setPasswordResetTokenExpiry(LocalDateTime.now().plusMinutes(30));
        userRepository.save(user);

        emailService.sendSimpleMessage(user.getEmail(), "TripVibe - Password Reset Request",
                "Your password reset token is: " + resetToken +
                        "\n\nUse POST /api/auth/reset-password with this token. It expires in 30 minutes.");

        return new MessageResponse("Password reset instructions have been sent to your email");
    }

    @Override
    @Transactional
    public MessageResponse resetPassword(ResetPasswordRequest request) {
        User user = userRepository.findByPasswordResetToken(request.getToken())
                .orElseThrow(() -> new BadRequestException("Invalid or expired reset token"));

        if (user.getPasswordResetTokenExpiry() == null ||
                user.getPasswordResetTokenExpiry().isBefore(LocalDateTime.now())) {
            throw new BadRequestException("Reset token has expired. Please request a new one.");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        user.setPasswordResetToken(null);
        user.setPasswordResetTokenExpiry(null);
        userRepository.save(user);

        return new MessageResponse("Password has been reset successfully. You can now log in.");
    }

    @Override
    @Transactional
    public MessageResponse verifyEmail(String token) {
        User user = userRepository.findByEmailVerificationToken(token)
                .orElseThrow(() -> new BadRequestException("Invalid or expired verification token"));

        if (user.getEmailVerificationTokenExpiry() == null ||
                user.getEmailVerificationTokenExpiry().isBefore(LocalDateTime.now())) {
            throw new BadRequestException("Verification token has expired");
        }

        user.setEnabled(true);
        user.setEmailVerificationToken(null);
        user.setEmailVerificationTokenExpiry(null);
        userRepository.save(user);

        return new MessageResponse("Email verified successfully");
    }
}
