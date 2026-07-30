package com.tripvibe.service;

import com.tripvibe.dto.request.FlightRequest;
import com.tripvibe.dto.response.FlightResponse;

import java.util.List;

public interface FlightService {
    FlightResponse create(FlightRequest request);
    FlightResponse update(Long id, FlightRequest request);
    void delete(Long id);
    FlightResponse getById(Long id);
    List<FlightResponse> getAll();
}
