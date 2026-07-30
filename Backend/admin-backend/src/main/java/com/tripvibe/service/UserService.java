package com.tripvibe.service;
import java.util.List;
import com.tripvibe.dto.request.ChangePasswordRequest;
import com.tripvibe.dto.request.UpdateProfileRequest;
import com.tripvibe.dto.response.MessageResponse;
import com.tripvibe.dto.response.UserResponse;

public interface UserService {
    UserResponse getProfile(Long userId);
    UserResponse updateProfile(Long userId, UpdateProfileRequest request);
    MessageResponse changePassword(Long userId, ChangePasswordRequest request);
    UserResponse uploadProfileImage(Long userId, String imageUrl);
    List<UserResponse> getAllUsers();
    MessageResponse deleteAccount(Long userId);
}
