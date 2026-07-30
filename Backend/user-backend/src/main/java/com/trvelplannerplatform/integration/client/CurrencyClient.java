package com.trvelplannerplatform.integration.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.trvelplannerplatform.integration.dtos.CurrencyApiResponse;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class CurrencyClient {
	
	private final RestClient restClient;

    @Value("${currency.api.url}")
    private String currencyApiUrl;

    @Value("${currency.api.key}")
    private String currencyApiKey;
    
    public CurrencyApiResponse getExchangeRates(String baseCurrency) {

        log.info("Fetching exchange rates for base currency: {}", baseCurrency);

        String url = currencyApiUrl
                + "/"
                + currencyApiKey
                + "/latest/"
                + baseCurrency;

        log.info("Calling Currency API: {}", url);

        return restClient.get()
                .uri(url)
                .retrieve()
                .body(CurrencyApiResponse.class);
    }

}
