package com.tripvibe.service;

import com.tripvibe.dto.request.TripRequest;
import com.tripvibe.dto.response.TripResponse;

import java.util.List;

public interface TripService {
    TripResponse create(Long userId, TripRequest request);
    TripResponse update(Long userId, Long tripId, TripRequest request);
    void delete(Long userId, Long tripId);
    TripResponse getById(Long userId, Long tripId);
    List<TripResponse> getMyTrips(Long userId);
    TripResponse duplicate(Long userId, Long tripId);
    TripResponse shareTrip(Long userId, Long tripId);
}
