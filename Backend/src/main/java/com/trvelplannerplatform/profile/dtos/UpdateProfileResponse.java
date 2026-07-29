package com.trvelplannerplatform.profile.dtos;

import lombok.Data;

@Data
public class UpdateProfileResponse {
	
	private Long id;

    private String firstName;

    private String lastName;

    private String email;

    private String phoneNumber;

    private String profileImage;

    private String message;

}
