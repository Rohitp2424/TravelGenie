package com.trvelplannerplatform.profile.helper;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.trvelplannerplatform.entity.User;
import com.trvelplannerplatform.enums.ErrorCodeEnum;
import com.trvelplannerplatform.exception.UserValidationException;
import com.trvelplannerplatform.interfaces.UserRepository;
import com.trvelplannerplatform.security.CustomUserDetails;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Component
@Slf4j
@RequiredArgsConstructor
public class UserProfileHelper {
	
	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;
	
	 /**
     * Returns the currently logged-in user.
     */
    public User getLoggedInUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null ||
                !(authentication.getPrincipal() instanceof CustomUserDetails)) {

            throw new UserValidationException(
                    ErrorCodeEnum.USER_NOT_FOUND.getCode(),
                    ErrorCodeEnum.USER_NOT_FOUND.getMessage(),
                    HttpStatus.NOT_FOUND);
        }

        CustomUserDetails userDetails =
                (CustomUserDetails) authentication.getPrincipal();

        return userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new UserValidationException(
                        ErrorCodeEnum.USER_NOT_FOUND.getCode(),
                        ErrorCodeEnum.USER_NOT_FOUND.getMessage(),
                        HttpStatus.NOT_FOUND));
    }
    
    /**
     * Fetch user by id.
     */
    public User getUser(Long userId) {

        return userRepository.findById(userId)
                .orElseThrow(() ->
                         new UserValidationException(
                                ErrorCodeEnum.USER_NOT_FOUND.getCode(),
                                ErrorCodeEnum.USER_NOT_FOUND.getMessage(),
                                HttpStatus.NOT_FOUND));
    }
    
    /**
     * Validate old password.
     */
    public void validateOldPassword(User user, String oldPassword) {

        if (!passwordEncoder.matches(oldPassword, user.getPassword())) {

            throw new UserValidationException(
                    ErrorCodeEnum.OLD_PASSWORD_IS_INCORRECT.getCode(),
                    ErrorCodeEnum.OLD_PASSWORD_IS_INCORRECT.getMessage(),
                    HttpStatus.BAD_REQUEST);
        }
    }
    
    /**
     * Validate new password and confirm password.
     */
    public void validateNewPassword(String newPassword,
                                    String confirmPassword) {

        if (!newPassword.equals(confirmPassword)) {

            throw new UserValidationException(
                    ErrorCodeEnum.NEW_PASSWORD_AND_CONFIRM_PASSWORD_MISMATCH.getCode(),
                    ErrorCodeEnum.NEW_PASSWORD_AND_CONFIRM_PASSWORD_MISMATCH.getMessage(),
                    HttpStatus.BAD_REQUEST);
        }
    }
    
    /**
     * Encode password.
     */
    public String encodePassword(String password) {

        return passwordEncoder.encode(password);
    }


}
