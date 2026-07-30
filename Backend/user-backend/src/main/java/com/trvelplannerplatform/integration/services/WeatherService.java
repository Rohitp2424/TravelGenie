package com.trvelplannerplatform.integration.services;

import org.springframework.stereotype.Service;

import com.trvelplannerplatform.integration.client.WeatherClient;
import com.trvelplannerplatform.integration.dtos.WeatherApiResponse;
import com.trvelplannerplatform.integration.dtos.WeatherResponse;
import com.trvelplannerplatform.integration.mapper.WeatherMapper;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class WeatherService {
	
	private final WeatherClient weatherClient;
	private final WeatherMapper weatherMapper;
	
	 public WeatherResponse getCurrentWeather(String city) {

	        log.info("Fetching weather details for city: {}", city);

	        WeatherApiResponse apiResponse = weatherClient.getCurrentWeather(city);

	        return weatherMapper.mapToResponse(apiResponse);
	    }
}
