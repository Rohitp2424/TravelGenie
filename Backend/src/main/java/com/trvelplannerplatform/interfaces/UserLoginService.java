package com.trvelplannerplatform.interfaces;

import com.trvelplannerplatform.dto.LoginRequest;
import com.trvelplannerplatform.dto.LoginResponse;

public interface UserLoginService {
	
	public LoginResponse login(LoginRequest loginRequest);

}
