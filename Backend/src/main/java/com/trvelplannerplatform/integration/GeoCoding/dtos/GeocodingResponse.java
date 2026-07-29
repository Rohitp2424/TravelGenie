package com.trvelplannerplatform.integration.GeoCoding.dtos;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class GeocodingResponse {
	
	private String city;

	private String state;

	private String country;

	private String formatted;

	private Double latitude;

	private Double longitude;


}
