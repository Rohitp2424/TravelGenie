package com.trvelplannerplatform.integration.mapper;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Component;

import com.trvelplannerplatform.integration.dtos.hotel.HotelApiResponse;
import com.trvelplannerplatform.integration.dtos.hotel.HotelResponse;

import lombok.extern.slf4j.Slf4j;

@Component
@Slf4j
public class HotelMapper {
	
	public List<HotelResponse> mapToResponse(HotelApiResponse apiResponse) {
		
		
		List<HotelResponse> hotels = new ArrayList<>();
		
		if (apiResponse == null || apiResponse.getFeatures() == null) {
            return hotels;
        }
		
		for (HotelApiResponse.Feature feature : apiResponse.getFeatures()) {

            HotelApiResponse.Properties property = feature.getProperties();
            
            log.info("Property: {}", property);

            HotelResponse response = new HotelResponse();

            response.setHotelName(property.getName());
            response.setAddress(property.getFormatted());
            response.setLatitude(property.getLat());
            response.setLongitude(property.getLon());

            if (property.getAccommodation() != null) {
                response.setStars(property.getAccommodation().getStars());
            }

            if (property.getContact() != null) {
                response.setPhone(property.getContact().getPhone());
            }

            response.setWebsite(property.getWebsite());

            hotels.add(response);
        }

        return hotels;
    }
		

}
