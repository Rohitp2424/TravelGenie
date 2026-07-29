package com.trvelplannerplatform.profile.impls;

import org.springframework.stereotype.Service;

import com.trvelplannerplatform.profile.dtos.ChangePasswordRequest;
import com.trvelplannerplatform.profile.dtos.ChangePasswordResponse;
import com.trvelplannerplatform.profile.dtos.UpdateProfileRequest;
import com.trvelplannerplatform.profile.dtos.UpdateProfileResponse;
import com.trvelplannerplatform.profile.dtos.UserProfileResponse;
import com.trvelplannerplatform.profile.intefaces.UserProfileService;
import com.trvelplannerplatform.profile.services.ChangePasswordService;
import com.trvelplannerplatform.profile.services.GetUserProfileService;
import com.trvelplannerplatform.profile.services.UpdateUserProfileService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
@RequiredArgsConstructor
public class ProfileServiceImpl implements UserProfileService{

	private final GetUserProfileService getProfileService;
	private final UpdateUserProfileService updateProfileService;
	private final ChangePasswordService changePasswordService;
	
	@Override
	public UserProfileResponse getProfile() {
		
		return getProfileService.getProfile();
	}

	@Override
	public UpdateProfileResponse updateProfile(UpdateProfileRequest request) {
		
		return updateProfileService.updateProfile(request);
	}

	@Override
	public ChangePasswordResponse changePassword(ChangePasswordRequest request) {
		
		return changePasswordService.changePassword(request);
	}

}
