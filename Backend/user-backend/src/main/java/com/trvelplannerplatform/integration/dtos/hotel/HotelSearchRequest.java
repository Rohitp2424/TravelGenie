package com.trvelplannerplatform.integration.dtos.hotel;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class HotelSearchRequest {

	@NotBlank(message = "City is required")
    private String city;

    @Min(value = 100, message = "Radius must be at least 100 meters")
    private Integer radius = 5000;


}
