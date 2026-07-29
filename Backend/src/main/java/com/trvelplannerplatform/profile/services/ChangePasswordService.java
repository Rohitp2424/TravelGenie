package com.trvelplannerplatform.profile.services;

import org.springframework.stereotype.Service;

import com.trvelplannerplatform.entity.User;
import com.trvelplannerplatform.interfaces.UserRepository;
import com.trvelplannerplatform.profile.dtos.ChangePasswordRequest;
import com.trvelplannerplatform.profile.dtos.ChangePasswordResponse;
import com.trvelplannerplatform.profile.helper.UserProfileHelper;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ChangePasswordService {
	
	private final UserProfileHelper userHelper;
    private final UserRepository userRepository;
    
    @Transactional
    public ChangePasswordResponse changePassword(
            ChangePasswordRequest request) {
    	
    	User user = userHelper.getLoggedInUser();

        userHelper.validateOldPassword(user, request.getOldPassword());
        
        userHelper.validateNewPassword(
                request.getNewPassword(),
                request.getConfirmPassword());

        user.setPassword(
                userHelper.encodePassword(request.getNewPassword()));
        
        userRepository.save(user);
        
        ChangePasswordResponse response =
                new ChangePasswordResponse();
        
        response.setMessage("Password changed successfully.");

        return response;
    	
    }
    

}
