package com.trvelplannerplatform.profile.services;

import org.springframework.stereotype.Service;

import com.trvelplannerplatform.entity.User;
import com.trvelplannerplatform.interfaces.UserRepository;
import com.trvelplannerplatform.mapper.UserMapper;
import com.trvelplannerplatform.profile.dtos.UpdateProfileRequest;
import com.trvelplannerplatform.profile.dtos.UpdateProfileResponse;
import com.trvelplannerplatform.profile.helper.UserProfileHelper;
import com.trvelplannerplatform.profile.mapper.UserProfileMapper;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UpdateUserProfileService {
	
	private final UserProfileHelper userHelper;
	private final UserRepository userRepository;
    private final UserProfileMapper userMapper;

	
	@Transactional
    public UpdateProfileResponse updateProfile(UpdateProfileRequest request) {
		
		User user = userHelper.getLoggedInUser();
		user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setPhone(request.getPhoneNumber());

        // Uncomment when profile image is implemented
        // user.setProfileImage(request.getProfileImage());

        userRepository.save(user);

        UpdateProfileResponse response =
                userMapper.toUpdateProfileResponse(user);
        
        response.setMessage("Profile updated successfully.");

        return response;
		
	}

}
