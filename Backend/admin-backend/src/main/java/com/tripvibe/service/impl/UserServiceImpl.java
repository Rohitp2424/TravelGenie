package com.tripvibe.service.impl;
import java.util.List;
import com.tripvibe.dto.request.ChangePasswordRequest;
import com.tripvibe.dto.request.UpdateProfileRequest;
import com.tripvibe.dto.response.MessageResponse;
import com.tripvibe.dto.response.UserResponse;
import com.tripvibe.entity.User;
import com.tripvibe.exception.BadRequestException;
import com.tripvibe.exception.ResourceNotFoundException;
import com.tripvibe.mapper.UserMapper;
import com.tripvibe.repository.UserRepository;
import com.tripvibe.service.UserService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public UserResponse getProfile(Long userId) {
        User user = findUser(userId);
        return UserMapper.toResponse(user);
    }

    @Override
    @Transactional
    public UserResponse updateProfile(Long userId, UpdateProfileRequest request) {
        User user = findUser(userId);
        if (request.getFullName() != null && !request.getFullName().isBlank()) {
            user.setFullName(request.getFullName());
        }
        if (request.getPhone() != null) {
            user.setPhone(request.getPhone());
        }
        userRepository.save(user);
        return UserMapper.toResponse(user);
    }

    @Override
    @Transactional
    public MessageResponse changePassword(Long userId, ChangePasswordRequest request) {
        User user = findUser(userId);
        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {
            throw new BadRequestException("Current password is incorrect");
        }
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
        return new MessageResponse("Password changed successfully");
    }

    @Override
    @Transactional
    public UserResponse uploadProfileImage(Long userId, String imageUrl) {
        User user = findUser(userId);
        user.setProfileImageUrl(imageUrl);
        userRepository.save(user);
        return UserMapper.toResponse(user);
    }

    @Override
    @Transactional
    public MessageResponse deleteAccount(Long userId) {
        User user = findUser(userId);
        userRepository.delete(user);
        return new MessageResponse("Account deleted successfully");
    }

    private User findUser(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
    }
    @Override
public List<UserResponse> getAllUsers() {

    return userRepository.findAll()
            .stream()
            .map(user -> {

                UserResponse response = new UserResponse();

                response.setId(user.getId());

                response.setFullName(user.getFullName());

                response.setEmail(user.getEmail());

                if (!user.getRoles().isEmpty()) {
                    response.setRole(
                        user.getRoles()
                            .iterator()
                            .next()
                            .getName()
                            .name()
                    );
                } else {
                    response.setRole("ROLE_USER");
                }

                response.setStatus(
                        user.isEnabled()
                                ? "Active"
                                : "Inactive"
                );

                return response;

            })
            .toList();
}
}
