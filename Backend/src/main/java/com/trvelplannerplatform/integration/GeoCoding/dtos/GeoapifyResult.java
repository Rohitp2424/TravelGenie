package com.trvelplannerplatform.integration.GeoCoding.dtos;

import lombok.Data;

@Data
public class GeoapifyResult {

	private String city;

    private String country;
    
    private String state;

    private String formatted;

    private Double lat;

    private Double lon;

	
}
