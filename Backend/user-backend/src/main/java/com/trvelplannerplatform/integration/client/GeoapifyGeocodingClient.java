package com.trvelplannerplatform.integration.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.trvelplannerplatform.integration.GeoCoding.dtos.GeoapifyGeocodingResponse;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class GeoapifyGeocodingClient {
	
	private final RestClient restClient;

    @Value("${geoapify.geocoding.url}")
    private String geocodingUrl;

    @Value("${geoapify.api.key}")
    private String apiKey;
    
    public GeoapifyGeocodingResponse getCoordinates(String city) {
    	
    	 log.info("Fetching coordinates for city: {}", city);

         String url = geocodingUrl
                 + "?text=" + city
                 + "&format=json"
                 + "&apiKey=" + apiKey;

         return restClient.get()
                 .uri(url)
                 .retrieve()
                 .body(GeoapifyGeocodingResponse.class);
    }

    	

}
