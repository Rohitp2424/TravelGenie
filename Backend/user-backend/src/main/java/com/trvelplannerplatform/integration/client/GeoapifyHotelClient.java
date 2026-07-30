package com.trvelplannerplatform.integration.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.trvelplannerplatform.integration.dtos.hotel.HotelApiResponse;
import com.trvelplannerplatform.integration.dtos.hotel.HotelSearchRequest;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@RequiredArgsConstructor
@Service
@Slf4j
public class GeoapifyHotelClient {
	
	 private final RestClient restClient;

	    @Value("${geoapify.api.url}")
	    private String geoapifyApiUrl;

	    @Value("${geoapify.api.key}")
	    private String geoapifyApiKey;
	    
	    public HotelApiResponse searchHotels(
	            Double latitude,
	            Double longitude,
	            Integer radius) {

	        log.info("Searching hotels near {}, {}", latitude, longitude);

	        String filter = String.format(
	                "circle:%s,%s,%s",
	                longitude,
	                latitude,
	                radius);

	        String url = geoapifyApiUrl
	                + "?categories=accommodation.hotel"
	                + "&filter=" + filter
	                + "&limit=20"
	                + "&apiKey=" + geoapifyApiKey;

	        return restClient.get()
	                .uri(url)
	                .retrieve()
	                .body(HotelApiResponse.class);
	    }

}
