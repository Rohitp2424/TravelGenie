package com.tripvibe.service;

import com.tripvibe.dto.request.RegisterRequest;
import com.tripvibe.dto.response.MessageResponse;
import com.tripvibe.entity.Role;
import com.tripvibe.enums.RoleName;
import com.tripvibe.repository.RoleRepository;
import com.tripvibe.repository.UserRepository;
import com.tripvibe.security.jwt.JwtUtil;
import com.tripvibe.service.impl.AuthServiceImpl;
import com.tripvibe.util.EmailService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceImplTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private RoleRepository roleRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private AuthenticationManager authenticationManager;

    @Mock
    private JwtUtil jwtUtil;

    @Mock
    private EmailService emailService;

    private AuthService authService;

    @BeforeEach
    void setUp() {
        authService = new AuthServiceImpl(userRepository, roleRepository, passwordEncoder,
                authenticationManager, jwtUtil, emailService);
    }

    @Test
    void register_shouldSucceed_whenEmailNotTaken() {
        RegisterRequest request = new RegisterRequest();
        request.setFullName("Jane Traveler");
        request.setEmail("jane@example.com");
        request.setPassword("password123");

        when(userRepository.existsByEmail("jane@example.com")).thenReturn(false);
        when(roleRepository.findByName(RoleName.ROLE_USER))
                .thenReturn(Optional.of(new Role(2L, RoleName.ROLE_USER)));
        when(passwordEncoder.encode("password123")).thenReturn("hashed-password");

        MessageResponse response = authService.register(request);

        assertTrue(response.isSuccess());
        verify(userRepository, times(1)).save(any());
        verify(emailService, times(1)).sendSimpleMessage(eq("jane@example.com"), anyString(), anyString());
    }

    @Test
    void register_shouldThrow_whenEmailAlreadyExists() {
        RegisterRequest request = new RegisterRequest();
        request.setFullName("Jane Traveler");
        request.setEmail("jane@example.com");
        request.setPassword("password123");

        when(userRepository.existsByEmail("jane@example.com")).thenReturn(true);

        assertThrows(RuntimeException.class, () -> authService.register(request));
        verify(userRepository, never()).save(any());
    }
}
