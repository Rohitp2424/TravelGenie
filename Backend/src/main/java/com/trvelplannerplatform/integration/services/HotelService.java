package com.trvelplannerplatform.integration.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.trvelplannerplatform.integration.GeoCoding.dtos.GeocodingRequest;
import com.trvelplannerplatform.integration.GeoCoding.dtos.GeocodingResponse;
import com.trvelplannerplatform.integration.GeoCoding.interfaces.GeocodingService;
import com.trvelplannerplatform.integration.client.GeoapifyHotelClient;
import com.trvelplannerplatform.integration.dtos.hotel.HotelApiResponse;
import com.trvelplannerplatform.integration.dtos.hotel.HotelResponse;
import com.trvelplannerplatform.integration.dtos.hotel.HotelSearchRequest;
import com.trvelplannerplatform.integration.mapper.HotelMapper;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class HotelService {
	
	private final GeoapifyHotelClient hotelClient;
    private final HotelMapper hotelMapper;
    private final GeocodingService geocodingService;
  

	public List<HotelResponse> searchHotels(HotelSearchRequest request) {
		
		 log.info("Searching hotels in city: {}", request.getCity());

	        // Step 1: Convert city to coordinates
	        GeocodingRequest geoRequest = new GeocodingRequest();
	        geoRequest.setCity(request.getCity());
	        

	        GeocodingResponse geoResponse =
	                geocodingService.getCoordinates(geoRequest);
	        
	        log.info("Latitude: {}", geoResponse.getLatitude());
	        log.info("Longitude: {}", geoResponse.getLongitude());

	        // Step 2: Search hotels using coordinates
	        HotelApiResponse apiResponse =
	                hotelClient.searchHotels(
	                        geoResponse.getLatitude(),
	                        geoResponse.getLongitude(),
	                        request.getRadius());

	        // Step 3: Map response
	        return hotelMapper.mapToResponse(apiResponse);
		
	}

}
