package com.trvelplannerplatform.integration.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.trvelplannerplatform.integration.dtos.WeatherApiResponse;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class WeatherClient {

	private final RestClient restClient;

	@Value("${weather.api.url}")
	private String weatherApiUrl;

	@Value("${weather.api.key}")
	private String weatherApiKey;
	
	public WeatherApiResponse getCurrentWeather(String city) {

	    String url = weatherApiUrl
	            + "?q=" + city
	            + "&appid=" + weatherApiKey
	            + "&units=metric";

	    return restClient.get()
	            .uri(url)
	            .retrieve()
	            .body(WeatherApiResponse.class);
	}


}
