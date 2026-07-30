package com.trvelplannerplatform.integration.mapper;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Component;

import com.trvelplannerplatform.integration.flights.dtos.FlightApiResponse;
import com.trvelplannerplatform.integration.flights.dtos.FlightResponse;

@Component
public class FlightMapper {

    public List<FlightResponse> mapToResponse(
            FlightApiResponse apiResponse) {

        List<FlightResponse> flights = new ArrayList<>();

        if (apiResponse == null || apiResponse.getData() == null) {
            return flights;
        }

        for (FlightApiResponse.FlightOffer offer : apiResponse.getData()) {

            FlightApiResponse.Itinerary itinerary =
                    offer.getItineraries().get(0);

            FlightApiResponse.Segment segment =
                    itinerary.getSegments().get(0);

            FlightResponse response = new FlightResponse();

            response.setAirline(segment.getCarrierCode());

            response.setFlightNumber(segment.getNumber());

            response.setOrigin(
                    segment.getDeparture().getIataCode());

            response.setDestination(
                    segment.getArrival().getIataCode());

            response.setDepartureTime(
                    segment.getDeparture().getAt());

            response.setArrivalTime(
                    segment.getArrival().getAt());

            response.setDuration(
                    itinerary.getDuration());

            response.setPrice(
                    Double.parseDouble(
                            offer.getPrice().getTotal()));

            response.setCurrency(
                    offer.getPrice().getCurrency());

            flights.add(response);
        }

        return flights;
    }

}
