package com.trvelplannerplatform.profile.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.trvelplannerplatform.profile.dtos.ChangePasswordRequest;
import com.trvelplannerplatform.profile.dtos.ChangePasswordResponse;
import com.trvelplannerplatform.profile.dtos.UpdateProfileRequest;
import com.trvelplannerplatform.profile.dtos.UpdateProfileResponse;
import com.trvelplannerplatform.profile.dtos.UserProfileResponse;
import com.trvelplannerplatform.profile.intefaces.UserProfileService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@RestController
@RequestMapping("/api/user/v1")
@Slf4j
@RequiredArgsConstructor
public class ProfileController {
	
	private final UserProfileService userProfileService;
	
	@GetMapping("/profile")
	public ResponseEntity<UserProfileResponse> getProfile() {

	    log.info("Get User Profile Request");

	    UserProfileResponse response = userProfileService.getProfile();

	    return ResponseEntity.ok(response);
	}

	@PutMapping("/profile")
	public ResponseEntity<UpdateProfileResponse> updateProfile(
	        @Valid @RequestBody UpdateProfileRequest request) {

	    log.info("Update User Profile Request");

	    UpdateProfileResponse response =
	    		userProfileService.updateProfile(request);

	    return ResponseEntity.ok(response);
	}
	
	@PutMapping("/profile/password")
	public ResponseEntity<ChangePasswordResponse> changePassword(
	        @Valid @RequestBody ChangePasswordRequest request) {

	    log.info("Change Password Request");

	    ChangePasswordResponse response =
	    		userProfileService.changePassword(request);

	    return ResponseEntity.ok(response);
	}
	
}
