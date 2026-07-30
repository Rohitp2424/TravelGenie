package com.trvelplannerplatform.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.trvelplannerplatform.dto.LoginRequest;
import com.trvelplannerplatform.dto.LoginResponse;
import com.trvelplannerplatform.dto.UserRegisterRequest;
import com.trvelplannerplatform.interfaces.UserLoginService;
import com.trvelplannerplatform.service.UserServiceImpl;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@RestController
@Slf4j
@RequestMapping("/api/user/v1")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {
	
	private final UserServiceImpl userService;
	private final UserLoginService userLoginService;
	
	@PostMapping("/register")
	public String registerUser(@Valid @RequestBody UserRegisterRequest request) {
		log.info("Registering user with request: {}", request.getEmail());
		
		// Implementation for user registration
		
		String response = userService.registerUser(request);
		
		return response;
	}

	@PostMapping("/login")
	public ResponseEntity<LoginResponse> loginUser(@Valid @RequestBody LoginRequest loginRequest) {
		// Implementation for user login
		log.info("Logging in user with email: {}", loginRequest);
		
		LoginResponse response = userLoginService.login(loginRequest);
		
		log.info("User logged in successfully: {}", response);
		return ResponseEntity.ok(response);
	}
	
	
}
