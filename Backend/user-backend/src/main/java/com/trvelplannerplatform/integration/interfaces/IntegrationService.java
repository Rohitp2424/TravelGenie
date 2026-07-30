package com.trvelplannerplatform.integration.interfaces;

import java.util.List;

import com.trvelplannerplatform.integration.dtos.CurrencyConversionRequest;
import com.trvelplannerplatform.integration.dtos.CurrencyResponse;
import com.trvelplannerplatform.integration.dtos.WeatherResponse;
import com.trvelplannerplatform.integration.dtos.hotel.HotelResponse;
import com.trvelplannerplatform.integration.dtos.hotel.HotelSearchRequest;
import com.trvelplannerplatform.integration.flights.dtos.FlightResponse;
import com.trvelplannerplatform.integration.flights.dtos.FlightSearchRequest;

import jakarta.validation.Valid;

public interface IntegrationService {
	
	public WeatherResponse getCurrentWeather(String city);
	
	public CurrencyResponse convertCurrency(CurrencyConversionRequest request);
	
	public List<HotelResponse> searchHotels(
	        HotelSearchRequest request);

	public List<FlightResponse> searchFlights(@Valid FlightSearchRequest request);

}
