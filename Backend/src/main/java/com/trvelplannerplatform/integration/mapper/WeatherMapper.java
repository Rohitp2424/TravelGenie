package com.trvelplannerplatform.integration.mapper;

import org.springframework.stereotype.Component;

import com.trvelplannerplatform.integration.dtos.WeatherApiResponse;
import com.trvelplannerplatform.integration.dtos.WeatherResponse;

@Component
public class WeatherMapper {
	
	public WeatherResponse mapToResponse(WeatherApiResponse apiResponse) {

        WeatherResponse response = new WeatherResponse();

        response.setCity(apiResponse.getName());

        response.setTemperature(apiResponse.getMain().getTemp());

        response.setFeelsLike(apiResponse.getMain().getFeelsLike());

        response.setHumidity(apiResponse.getMain().getHumidity());

        response.setWindSpeed(apiResponse.getWind().getSpeed());

        response.setVisibility(apiResponse.getVisibility());

        if (apiResponse.getWeather() != null &&
            !apiResponse.getWeather().isEmpty()) {

            response.setCondition(
                    apiResponse.getWeather().get(0).getMain());

            response.setDescription(
                    apiResponse.getWeather().get(0).getDescription());
        }

        return response;
    }

}
