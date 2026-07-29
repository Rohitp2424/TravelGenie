package com.trvelplannerplatform.integration.GeoCoding.impls;

import org.springframework.stereotype.Service;

import com.trvelplannerplatform.integration.GeoCoding.dtos.GeoapifyGeocodingResponse;
import com.trvelplannerplatform.integration.GeoCoding.dtos.GeocodingRequest;
import com.trvelplannerplatform.integration.GeoCoding.dtos.GeocodingResponse;
import com.trvelplannerplatform.integration.GeoCoding.interfaces.GeocodingService;
import com.trvelplannerplatform.integration.GeoCoding.mapper.GeocodingMapper;
import com.trvelplannerplatform.integration.client.GeoapifyGeocodingClient;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@RequiredArgsConstructor
@Slf4j
@Service
public class GeocodingServiceImpl implements GeocodingService {
	
	private final GeoapifyGeocodingClient geocodingClient;

    private final GeocodingMapper mapper;

	@Override
	public GeocodingResponse getCoordinates(GeocodingRequest request) {
		log.info("Getting coordinates for {}", request.getCity());

        GeoapifyGeocodingResponse response =
                geocodingClient.getCoordinates(request.getCity());

        return mapper.mapToResponse(response);
	}

}
