package com.trvelplannerplatform.integration.dtos;

import java.math.BigDecimal;
import java.util.Map;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;

@Data
public class CurrencyApiResponse {

	private String result;

	@JsonProperty("base_code")
	private String baseCode;

	@JsonProperty("conversion_rates")
	private Map<String, BigDecimal> conversionRates;

}
