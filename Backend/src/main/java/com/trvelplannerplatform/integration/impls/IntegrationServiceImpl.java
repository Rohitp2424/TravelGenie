package com.trvelplannerplatform.integration.impls;

import java.util.List;

import org.springframework.stereotype.Service;

import com.trvelplannerplatform.integration.dtos.CurrencyConversionRequest;
import com.trvelplannerplatform.integration.dtos.CurrencyResponse;
import com.trvelplannerplatform.integration.dtos.WeatherResponse;
import com.trvelplannerplatform.integration.dtos.hotel.HotelResponse;
import com.trvelplannerplatform.integration.dtos.hotel.HotelSearchRequest;
import com.trvelplannerplatform.integration.flights.dtos.FlightResponse;
import com.trvelplannerplatform.integration.flights.dtos.FlightSearchRequest;
import com.trvelplannerplatform.integration.interfaces.IntegrationService;
import com.trvelplannerplatform.integration.services.CurrencyService;
import com.trvelplannerplatform.integration.services.FlightService;
import com.trvelplannerplatform.integration.services.HotelService;
import com.trvelplannerplatform.integration.services.WeatherService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class IntegrationServiceImpl implements IntegrationService {
	
	private final WeatherService weatherService;
	private final CurrencyService currencyService;
	private final HotelService hotelService;
	private final FlightService flightService;
	
	@Override
	public WeatherResponse getCurrentWeather(String city) {
		
		return weatherService.getCurrentWeather(city);
	}

	@Override
	public CurrencyResponse convertCurrency(CurrencyConversionRequest request) {
		
		return currencyService.convertCurrency(request);
	}

	@Override
	public List<HotelResponse> searchHotels(HotelSearchRequest request) {
	
		return hotelService.searchHotels(request);
	}

	@Override
	public List<FlightResponse> searchFlights(FlightSearchRequest request) {
		// TODO Auto-generated method stub
		return flightService.searchFlights(request);
	}

	
	

}
