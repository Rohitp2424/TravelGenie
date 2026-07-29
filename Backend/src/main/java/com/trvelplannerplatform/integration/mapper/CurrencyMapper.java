package com.trvelplannerplatform.integration.mapper;

import java.math.BigDecimal;

import org.springframework.stereotype.Component;

import com.trvelplannerplatform.integration.dtos.CurrencyConversionRequest;
import com.trvelplannerplatform.integration.dtos.CurrencyResponse;

@Component
public class CurrencyMapper {
	
	 public CurrencyResponse mapToResponse(
	            CurrencyConversionRequest request,
	            BigDecimal exchangeRate,
	            BigDecimal convertedAmount) {

	        CurrencyResponse response = new CurrencyResponse();

	        response.setFromCurrency(request.getFromCurrency());
	        response.setToCurrency(request.getToCurrency());
	        response.setAmount(request.getAmount());
	        response.setExchangeRate(exchangeRate);
	        response.setConvertedAmount(convertedAmount);

	        return response;
	    }

}
