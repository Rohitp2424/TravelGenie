package com.trvelplannerplatform.integration.GeoCoding.dtos;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class GeocodingRequest {

	@NotBlank(message = "City is required")
	private String city;

}
