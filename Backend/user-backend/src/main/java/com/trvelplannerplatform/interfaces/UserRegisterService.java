package com.trvelplannerplatform.interfaces;

import com.trvelplannerplatform.dto.UserRegisterRequest;

public interface UserRegisterService<T> {
	
	public void validate(UserRegisterRequest request);

}
