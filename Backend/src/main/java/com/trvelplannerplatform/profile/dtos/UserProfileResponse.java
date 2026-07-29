package com.trvelplannerplatform.profile.dtos;

import java.time.LocalDateTime;

import lombok.Data;

@Data
public class UserProfileResponse {
	
	private Long id;

    private String firstName;

    private String lastName;

    private String email;

    private String phoneNumber;

    private String profileImage;

    private LocalDateTime createdAt;


}
