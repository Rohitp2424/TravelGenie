package com.trvelplannerplatform.integration.dtos;

import java.math.BigDecimal;

import lombok.Data;

@Data
public class CurrencyResponse {
	
	private String fromCurrency;

    private String toCurrency;

    private BigDecimal amount;

    private BigDecimal exchangeRate;

    private BigDecimal convertedAmount;


}
