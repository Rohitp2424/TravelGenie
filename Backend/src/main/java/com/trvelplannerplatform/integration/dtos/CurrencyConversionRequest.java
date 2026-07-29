package com.trvelplannerplatform.integration.dtos;

import java.math.BigDecimal;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CurrencyConversionRequest {

	@NotBlank(message = "From currency is required")
	private String fromCurrency;

	@NotBlank(message = "To currency is required")
	private String toCurrency;

	@NotNull(message = "Amount is required")
	@DecimalMin(value = "0.0", inclusive = false)
	private BigDecimal amount;

}
