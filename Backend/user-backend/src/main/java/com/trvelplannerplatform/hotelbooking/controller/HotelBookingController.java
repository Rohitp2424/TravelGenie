package com.trvelplannerplatform.hotelbooking.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.trvelplannerplatform.hotelbooking.dtos.HotelBookingRequest;
import com.trvelplannerplatform.hotelbooking.dtos.HotelBookingResponse;
import com.trvelplannerplatform.hotelbooking.dtos.HotelBookingService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/user/v1")
@RequiredArgsConstructor
public class HotelBookingController {
	
	private final HotelBookingService hotelBookingService;
	
	@PostMapping("/bookings/hotel")
	public ResponseEntity<HotelBookingResponse> bookHotel(
	        @Valid
	        @RequestBody
	        HotelBookingRequest request) {

	    return ResponseEntity.ok(
	            hotelBookingService.bookHotel(request));
	}

}
