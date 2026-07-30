package com.tripvibe.mapper;

import com.tripvibe.dto.response.TripResponse;
import com.tripvibe.entity.Trip;

public class TripMapper {

    private TripMapper() {
    }

    public static TripResponse toResponse(Trip trip) {
        if (trip == null) {
            return null;
        }
        TripResponse response = new TripResponse();
        response.setId(trip.getId());
        response.setTripName(trip.getTripName());
        response.setDestination(DestinationMapper.toResponse(trip.getDestination()));
        response.setUserId(trip.getUser() != null ? trip.getUser().getId() : null);
        response.setStartDate(trip.getStartDate());
        response.setEndDate(trip.getEndDate());
        response.setTravelers(trip.getTravelers());
        response.setTripType(trip.getTripType());
        response.setBudget(trip.getBudget());
        response.setStatus(trip.getStatus());
        response.setCreatedAt(trip.getCreatedAt());
        return response;
    }
}
