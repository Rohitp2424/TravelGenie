package com.trvelplannerplatform.integration.flights.dtos;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class FlightResponse {

	private String airline;

    private String flightNumber;

    private String origin;

    private String destination;

    private String departureTime;

    private String arrivalTime;

    private String duration;

    private Double price;

    private String currency;


}
