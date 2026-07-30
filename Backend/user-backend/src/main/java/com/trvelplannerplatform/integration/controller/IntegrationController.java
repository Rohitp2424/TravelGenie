package com.trvelplannerplatform.integration.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.trvelplannerplatform.integration.GeoCoding.dtos.GeocodingRequest;
import com.trvelplannerplatform.integration.GeoCoding.dtos.GeocodingResponse;
import com.trvelplannerplatform.integration.GeoCoding.interfaces.GeocodingService;
import com.trvelplannerplatform.integration.dtos.CurrencyConversionRequest;
import com.trvelplannerplatform.integration.dtos.CurrencyResponse;
import com.trvelplannerplatform.integration.dtos.WeatherResponse;
import com.trvelplannerplatform.integration.dtos.hotel.HotelResponse;
import com.trvelplannerplatform.integration.dtos.hotel.HotelSearchRequest;
import com.trvelplannerplatform.integration.flights.dtos.FlightResponse;
import com.trvelplannerplatform.integration.flights.dtos.FlightSearchRequest;
import com.trvelplannerplatform.integration.interfaces.IntegrationService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@RestController
@RequestMapping("/api/user/v1/integrations")
@RequiredArgsConstructor
@Slf4j
public class IntegrationController {
	
	private final IntegrationService integrationService;
	private final GeocodingService geocodingService;
	
	 @GetMapping("/weather")
	    public ResponseEntity<WeatherResponse> getWeather(
	            @RequestParam String city) {

	        log.info("Weather API Request for city: {}", city);

	        WeatherResponse response =
	        		integrationService.getCurrentWeather(city);

	        return ResponseEntity.ok(response);
	    }
	 @PostMapping("/currency")
	 public ResponseEntity<CurrencyResponse> convertCurrency(
	         @Valid @RequestBody CurrencyConversionRequest request) {

	     log.info("Converting {} {} to {}",
	             request.getAmount(),
	             request.getFromCurrency(),
	             request.getToCurrency());

	     CurrencyResponse response =
	             integrationService.convertCurrency(request);

	     return ResponseEntity.ok(response);
	 }

	 @PostMapping("/hotels")
	 public ResponseEntity<List<HotelResponse>> searchHotels(
	         @Valid @RequestBody HotelSearchRequest request) {

	     log.info("Hotel Search Controller Hit");

	     List<HotelResponse> response =
	             integrationService.searchHotels(request);

	     return ResponseEntity.ok(response);
	 }
	 
	 @PostMapping("/geocode")
	 public ResponseEntity<GeocodingResponse> getCoordinates(
	         @Valid
	         @RequestBody
	         GeocodingRequest request) {

	     log.info("Finding coordinates for {}", request.getCity());

	     return ResponseEntity.ok(
	             geocodingService.getCoordinates(request));

	 }
	 
	    @PostMapping("/flights")
	    public List<FlightResponse> searchFlights(
	            @Valid @RequestBody FlightSearchRequest request) {

	        log.info("Flight Search Controller Hit");

	        return integrationService.searchFlights(request);
	    }

}
