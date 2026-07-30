package com.tripvibe.service;

import com.tripvibe.dto.request.*;
import com.tripvibe.dto.response.AuthResponse;
import com.tripvibe.dto.response.MessageResponse;

public interface AuthService {
    MessageResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
    AuthResponse refreshToken(RefreshTokenRequest request);
    MessageResponse logout(String refreshToken);
    MessageResponse forgotPassword(ForgotPasswordRequest request);
    MessageResponse resetPassword(ResetPasswordRequest request);
    MessageResponse verifyEmail(String token);
}
