package com.tripvibe.service;

import com.tripvibe.dto.request.ItineraryRequest;
import com.tripvibe.dto.response.ItineraryResponse;

import java.util.List;

public interface ItineraryService {
    ItineraryResponse create(Long userId, Long tripId, ItineraryRequest request);
    ItineraryResponse update(Long userId, Long itineraryId, ItineraryRequest request);
    void delete(Long userId, Long itineraryId);
    List<ItineraryResponse> getByTrip(Long userId, Long tripId);
}
