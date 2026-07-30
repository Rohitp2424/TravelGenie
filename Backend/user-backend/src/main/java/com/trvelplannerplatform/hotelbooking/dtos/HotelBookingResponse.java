package com.trvelplannerplatform.hotelbooking.dtos;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class HotelBookingResponse {
	
	private Long bookingId;

    private String bookingReference;

    private String message;

}
