package com.trvelplannerplatform.integration.dtos.hotel;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class HotelApiResponse {
	

    private String type;

    private List<Feature> features;

    @Data
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class Feature {

        private String type;

        private Properties properties;

        private Geometry geometry;
    }

    @Data
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class Properties {

        private String name;

        private String formatted;

        private String addressLine1;

        private String addressLine2;

        private Double lat;

        private Double lon;

        private String country;

        private String countryCode;

        private String state;

        private String city;

        private String postcode;

        private String website;

        private String brand;

        private Contact contact;

        private Accommodation accommodation;
    }

    @Data
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class Contact {

        private String phone;

        private String email;
    }

    @Data
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class Accommodation {

        private Integer stars;
    }

    @Data
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class Geometry {

        private String type;

        private List<Double> coordinates;
    }

}
