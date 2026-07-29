package com.trvelplannerplatform.integration.GeoCoding.mapper;

import org.springframework.stereotype.Component;

import com.trvelplannerplatform.integration.GeoCoding.dtos.GeoapifyGeocodingResponse;
import com.trvelplannerplatform.integration.GeoCoding.dtos.GeoapifyResult;
import com.trvelplannerplatform.integration.GeoCoding.dtos.GeocodingResponse;

@Component
public class GeocodingMapper {
	
	 public GeocodingResponse mapToResponse(
	            GeoapifyGeocodingResponse response) {
		 
		 if (response == null
	                || response.getResults() == null
	                || response.getResults().isEmpty()) {

	            throw new RuntimeException("Location not found");
	        }
		 GeoapifyResult result = response.getResults().get(0);
		 String location =
			        result.getCity() != null
			                ? result.getCity()
			                : result.getState() != null
			                    ? result.getState()
			                    : result.getFormatted();

		 return GeocodingResponse.builder()
			        .city(location)
			        .state(result.getState())
			        .country(result.getCountry())
			        .formatted(result.getFormatted())
			        .latitude(result.getLat())
			        .longitude(result.getLon())
			        .build();
	 }

}
