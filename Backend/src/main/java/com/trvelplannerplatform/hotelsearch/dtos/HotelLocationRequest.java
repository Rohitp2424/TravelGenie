package com.trvelplannerplatform.hotelsearch.dtos;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class HotelLocationRequest {
	
	private Double latitude;

    private Double longitude;

    private Integer radius;


}
