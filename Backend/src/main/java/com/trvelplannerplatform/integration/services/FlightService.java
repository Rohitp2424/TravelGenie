package com.trvelplannerplatform.integration.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.trvelplannerplatform.integration.client.FlightClient;
import com.trvelplannerplatform.integration.flights.dtos.FlightApiResponse;
import com.trvelplannerplatform.integration.flights.dtos.FlightResponse;
import com.trvelplannerplatform.integration.flights.dtos.FlightSearchRequest;
import com.trvelplannerplatform.integration.mapper.FlightMapper;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class FlightService {
	
	 private final FlightClient mockFlightClient;

	    private final FlightMapper flightMapper;

	    public List<FlightResponse> searchFlights(
	            FlightSearchRequest request) {

	        log.info("Searching flights");

	        FlightApiResponse response =
	                mockFlightClient.searchFlights(request);

	        return flightMapper.mapToResponse(response);
	        
	    }

}
