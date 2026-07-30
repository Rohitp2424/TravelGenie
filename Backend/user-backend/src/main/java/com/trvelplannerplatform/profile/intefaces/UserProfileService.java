package com.trvelplannerplatform.profile.intefaces;

import com.trvelplannerplatform.profile.dtos.ChangePasswordRequest;
import com.trvelplannerplatform.profile.dtos.ChangePasswordResponse;
import com.trvelplannerplatform.profile.dtos.UpdateProfileRequest;
import com.trvelplannerplatform.profile.dtos.UpdateProfileResponse;
import com.trvelplannerplatform.profile.dtos.UserProfileResponse;

public interface UserProfileService {
	
	public UserProfileResponse getProfile();
	
	public UpdateProfileResponse updateProfile(UpdateProfileRequest request);
	
	public ChangePasswordResponse changePassword(ChangePasswordRequest request);

}
