package com.tripvibe.mapper;

import com.tripvibe.dto.request.FlightRequest;
import com.tripvibe.dto.response.FlightResponse;
import com.tripvibe.entity.Flight;

public class FlightMapper {

    private FlightMapper() {
    }

    public static Flight toEntity(FlightRequest request) {
        Flight flight = new Flight();
        flight.setFlightNumber(request.getFlightNumber());
        flight.setAirline(request.getAirline());
        flight.setDeparture(request.getDeparture());
        flight.setArrival(request.getArrival());
        flight.setDuration(request.getDuration());
        flight.setPrice(request.getPrice());
        flight.setBookingLink(request.getBookingLink());
        flight.setOrigin(request.getOrigin());
        flight.setDestination(request.getDestination());
        return flight;
    }

    public static void updateEntity(Flight flight, FlightRequest request) {
        flight.setFlightNumber(request.getFlightNumber());
        flight.setAirline(request.getAirline());
        flight.setDeparture(request.getDeparture());
        flight.setArrival(request.getArrival());
        flight.setDuration(request.getDuration());
        flight.setPrice(request.getPrice());
        flight.setBookingLink(request.getBookingLink());
        flight.setOrigin(request.getOrigin());
        flight.setDestination(request.getDestination());
    }

    public static FlightResponse toResponse(Flight flight) {
        if (flight == null) {
            return null;
        }
        FlightResponse response = new FlightResponse();
        response.setId(flight.getId());
        response.setFlightNumber(flight.getFlightNumber());
        response.setAirline(flight.getAirline());
        response.setDeparture(flight.getDeparture());
        response.setArrival(flight.getArrival());
        response.setDuration(flight.getDuration());
        response.setPrice(flight.getPrice());
        response.setBookingLink(flight.getBookingLink());
        response.setOrigin(flight.getOrigin());
        response.setDestination(flight.getDestination());
        return response;
    }
}
