package com.trvelplannerplatform.hotelbooking.dtos;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class HotelBookingRequest {
	
	@NotNull
    private Long tripId;

    @NotBlank
    private String hotelName;

    @NotBlank
    private String address;

    @NotNull
    private Double latitude;

    @NotNull
    private Double longitude;

    private Integer stars;

    private String phone;

    private String website;

}
