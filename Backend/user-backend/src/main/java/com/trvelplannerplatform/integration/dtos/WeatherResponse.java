package com.trvelplannerplatform.integration.dtos;

import lombok.Data;

@Data
public class WeatherResponse {
	
	private String city;

    private Double temperature;

    private Double feelsLike;

    private Integer humidity;

    private String condition;

    private String description;

    private Double windSpeed;

    private Integer visibility;

}
