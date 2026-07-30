package com.tripvibe.controller;

import com.tripvibe.dto.request.ChangePasswordRequest;
import com.tripvibe.dto.request.UpdateProfileRequest;
import com.tripvibe.dto.response.MessageResponse;
import com.tripvibe.dto.response.UserResponse;
import com.tripvibe.service.UserService;
import com.tripvibe.util.FileStorageUtil;
import com.tripvibe.util.SecurityUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;
/**
 * Endpoints for the currently authenticated user to manage their own profile.
 */
@RestController
@RequestMapping("/users")
@Tag(name = "User Profile", description = "View/update profile, change password, upload image, delete account")
public class UserController {

    private final UserService userService;
    private final FileStorageUtil fileStorageUtil;

    public UserController(UserService userService, FileStorageUtil fileStorageUtil) {
        this.userService = userService;
        this.fileStorageUtil = fileStorageUtil;
    }

    @GetMapping
    @Operation(summary = "Get the current user's profile")
    public ResponseEntity<UserResponse> getProfile() {
        return ResponseEntity.ok(userService.getProfile(SecurityUtils.getCurrentUserId()));
    }

    @PutMapping
    @Operation(summary = "Update the current user's profile")
    public ResponseEntity<UserResponse> updateProfile(@Valid @RequestBody UpdateProfileRequest request) {
        return ResponseEntity.ok(userService.updateProfile(SecurityUtils.getCurrentUserId(), request));
    }

    @PutMapping("/change-password")
    @Operation(summary = "Change the current user's password")
    public ResponseEntity<MessageResponse> changePassword(@Valid @RequestBody ChangePasswordRequest request) {
        return ResponseEntity.ok(userService.changePassword(SecurityUtils.getCurrentUserId(), request));
    }

    @PostMapping(value = "/profile-image", consumes = "multipart/form-data")
    @Operation(summary = "Upload/replace the current user's profile image")
    public ResponseEntity<UserResponse> uploadProfileImage(@RequestParam("file") MultipartFile file) {
        String imageUrl = fileStorageUtil.store(file);
        return ResponseEntity.ok(userService.uploadProfileImage(SecurityUtils.getCurrentUserId(), imageUrl));
    }

    @DeleteMapping
    @Operation(summary = "Permanently delete the current user's account")
    public ResponseEntity<MessageResponse> deleteAccount() {
        return ResponseEntity.ok(userService.deleteAccount(SecurityUtils.getCurrentUserId()));
    }
    @GetMapping("/admin/all")
public ResponseEntity<List<UserResponse>> getAllUsers() {
    return ResponseEntity.ok(userService.getAllUsers());
}
}
