package com.tripvibe.mapper;

import com.tripvibe.dto.response.ItineraryResponse;
import com.tripvibe.entity.TripItinerary;

public class ItineraryMapper {

    private ItineraryMapper() {
    }

    public static ItineraryResponse toResponse(TripItinerary itinerary) {
        if (itinerary == null) {
            return null;
        }
        ItineraryResponse response = new ItineraryResponse();
        response.setId(itinerary.getId());
        response.setTripId(itinerary.getTrip() != null ? itinerary.getTrip().getId() : null);
        response.setDayNumber(itinerary.getDayNumber());
        response.setTime(itinerary.getTime());
        response.setActivity(itinerary.getActivity());
        response.setLocation(itinerary.getLocation());
        response.setNotes(itinerary.getNotes());
        return response;
    }
}
