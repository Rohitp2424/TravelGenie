package com.trvelplannerplatform.integration.GeoCoding.dtos;

import java.util.List;


import lombok.Data;

@Data
public class GeoapifyGeocodingResponse {
	
	private List<Feature> features;
	
	private List<GeoapifyResult> results;

}
