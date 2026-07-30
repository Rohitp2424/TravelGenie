package com.trvelplannerplatform.integration.dtos.hotel;

import lombok.Data;

@Data
public class HotelResponse {

	private String hotelName;

    private String address;

    private Double latitude;

    private Double longitude;

    private Integer stars;

    private String phone;

    private String website;

}
