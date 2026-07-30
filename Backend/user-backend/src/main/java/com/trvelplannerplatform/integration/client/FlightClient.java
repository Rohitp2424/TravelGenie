package com.trvelplannerplatform.integration.client;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.trvelplannerplatform.integration.flights.dtos.FlightApiResponse;
import com.trvelplannerplatform.integration.flights.dtos.FlightSearchRequest;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@RequiredArgsConstructor
@Slf4j
@Service
public class FlightClient {

    public FlightApiResponse searchFlights(FlightSearchRequest request) {

        log.info("Fetching mock flights from {} to {}",
                request.getOrigin(),
                request.getDestination());

        List<FlightApiResponse.FlightOffer> offers = new ArrayList<>();

        offers.add(createFlight(
                "IndiGo",
                "6E412",
                request.getOrigin(),
                request.getDestination(),
                request.getDepartureDate().atTime(8, 30),
                request.getDepartureDate().atTime(9, 45),
                "PT1H15M",
                "3499"));

        offers.add(createFlight(
                "Air India",
                "AI863",
                request.getOrigin(),
                request.getDestination(),
                request.getDepartureDate().atTime(11, 10),
                request.getDepartureDate().atTime(12, 30),
                "PT1H20M",
                "4299"));

        offers.add(createFlight(
                "Akasa Air",
                "QP157",
                request.getOrigin(),
                request.getDestination(),
                request.getDepartureDate().atTime(18, 15),
                request.getDepartureDate().atTime(19, 30),
                "PT1H15M",
                "3199"));

        FlightApiResponse response = new FlightApiResponse();
        response.setData(offers);

        return response;
    }

    private FlightApiResponse.FlightOffer createFlight(
            String airline,
            String flightNumber,
            String origin,
            String destination,
            LocalDateTime departure,
            LocalDateTime arrival,
            String duration,
            String price) {

        FlightApiResponse.Departure dep =
                new FlightApiResponse.Departure();
        dep.setIataCode(origin);
        dep.setAt(departure.toString());

        FlightApiResponse.Arrival arr =
                new FlightApiResponse.Arrival();
        arr.setIataCode(destination);
        arr.setAt(arrival.toString());

        FlightApiResponse.Segment segment =
                new FlightApiResponse.Segment();
        segment.setDeparture(dep);
        segment.setArrival(arr);
        segment.setCarrierCode(airline);
        segment.setNumber(flightNumber);

        FlightApiResponse.Itinerary itinerary =
                new FlightApiResponse.Itinerary();
        itinerary.setDuration(duration);
        itinerary.setSegments(List.of(segment));

        FlightApiResponse.Price flightPrice =
                new FlightApiResponse.Price();
        flightPrice.setCurrency("INR");
        flightPrice.setTotal(price);

        FlightApiResponse.FlightOffer offer =
                new FlightApiResponse.FlightOffer();
        offer.setItineraries(List.of(itinerary));
        offer.setPrice(flightPrice);

        return offer;
    }
}
