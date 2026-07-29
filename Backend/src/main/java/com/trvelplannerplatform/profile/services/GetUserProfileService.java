package com.trvelplannerplatform.profile.services;

import org.springframework.stereotype.Service;

import com.trvelplannerplatform.entity.User;
import com.trvelplannerplatform.profile.dtos.UserProfileResponse;
import com.trvelplannerplatform.profile.helper.UserProfileHelper;
import com.trvelplannerplatform.profile.mapper.UserProfileMapper;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class GetUserProfileService {
	
	private final UserProfileHelper profileHelper;
	private final UserProfileMapper profileMapper;

	public UserProfileResponse getProfile() {

        User user = profileHelper.getLoggedInUser();

        return profileMapper.toUserProfileResponse(user);
    }
}
