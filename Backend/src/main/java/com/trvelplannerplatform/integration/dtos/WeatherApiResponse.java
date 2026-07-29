package com.trvelplannerplatform.integration.dtos;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;

@Data
public class WeatherApiResponse {
	
	 private String name;

	    private Integer visibility;

	    private Main main;

	    private Wind wind;

	    private List<Weather> weather;

    @Data
    public static class Main {

        private Double temp;

        private Integer humidity;

        @JsonProperty("feels_like")
        private Double feelsLike;
    }
    
    @Data
    public static class Wind {

        private Double speed;

    }

    @Data
    public static class Weather {

        private String main;

        private String description;

    }

}
