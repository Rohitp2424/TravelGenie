package com.trvelplannerplatform.profile.mapper;

import org.springframework.stereotype.Component;

import com.trvelplannerplatform.entity.User;
import com.trvelplannerplatform.profile.dtos.UpdateProfileResponse;
import com.trvelplannerplatform.profile.dtos.UserProfileResponse;

@Component
public class UserProfileMapper {
	
	/**
     * Maps User entity to UserProfileResponse
     */
    public UserProfileResponse toUserProfileResponse(User user) {

        UserProfileResponse response = new UserProfileResponse();

        response.setId(user.getId());
        response.setFirstName(user.getFirstName());
        response.setLastName(user.getLastName());
        response.setEmail(user.getEmail());
        response.setPhoneNumber(user.getPhone());
        response.setProfileImage(user.getProfileImage());
        response.setCreatedAt(user.getCreatedAt());

        return response;
    }
    

    /**
     * Maps User entity to UpdateProfileResponse
     */
    public UpdateProfileResponse toUpdateProfileResponse(User user) {

        UpdateProfileResponse response = new UpdateProfileResponse();

        response.setId(user.getId());
        response.setFirstName(user.getFirstName());
        response.setLastName(user.getLastName());
        response.setEmail(user.getEmail());
        response.setPhoneNumber(user.getPhone());
        response.setProfileImage(user.getProfileImage());

        return response;
    }

}
