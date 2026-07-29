package com.trvelplannerplatform.integration.services;

import java.math.BigDecimal;

import org.springframework.stereotype.Service;

import com.trvelplannerplatform.integration.client.CurrencyClient;
import com.trvelplannerplatform.integration.dtos.CurrencyApiResponse;
import com.trvelplannerplatform.integration.dtos.CurrencyConversionRequest;
import com.trvelplannerplatform.integration.dtos.CurrencyResponse;
import com.trvelplannerplatform.integration.mapper.CurrencyMapper;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class CurrencyService {
	
	 private final CurrencyClient currencyClient;
	 private final CurrencyMapper currencyMapper;

	 public CurrencyResponse convertCurrency(CurrencyConversionRequest request) {

	        log.info("Converting currency from {} to {}",
	                request.getFromCurrency(),
	                request.getToCurrency());

	        CurrencyApiResponse apiResponse =
	                currencyClient.getExchangeRates(request.getFromCurrency());

	        BigDecimal exchangeRate =
	                apiResponse.getConversionRates()
	                           .get(request.getToCurrency());

	        if (exchangeRate == null) {
	            throw new RuntimeException(
	                    "Unsupported currency: " + request.getToCurrency());
	        }

	        BigDecimal convertedAmount =
	                request.getAmount().multiply(exchangeRate);

	        return currencyMapper.mapToResponse(
	                request,
	                exchangeRate,
	                convertedAmount
	        );
	    }
}
