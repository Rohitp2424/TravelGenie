package com.tripvibe.service.impl;

import com.tripvibe.dto.request.FlightRequest;
import com.tripvibe.dto.response.FlightResponse;
import com.tripvibe.entity.Flight;
import com.tripvibe.exception.ResourceNotFoundException;
import com.tripvibe.mapper.FlightMapper;
import com.tripvibe.repository.FlightRepository;
import com.tripvibe.service.FlightService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class FlightServiceImpl implements FlightService {

    private final FlightRepository flightRepository;

    public FlightServiceImpl(FlightRepository flightRepository) {
        this.flightRepository = flightRepository;
    }

    @Override
    @Transactional
    public FlightResponse create(FlightRequest request) {
        Flight flight = FlightMapper.toEntity(request);
        flightRepository.save(flight);
        return FlightMapper.toResponse(flight);
    }

    @Override
    @Transactional
    public FlightResponse update(Long id, FlightRequest request) {
        Flight flight = findFlight(id);
        FlightMapper.updateEntity(flight, request);
        flightRepository.save(flight);
        return FlightMapper.toResponse(flight);
    }

    @Override
    @Transactional
    public void delete(Long id) {
        flightRepository.delete(findFlight(id));
    }

    @Override
    public FlightResponse getById(Long id) {
        return FlightMapper.toResponse(findFlight(id));
    }

    @Override
    public List<FlightResponse> getAll() {
        return flightRepository.findAll().stream().map(FlightMapper::toResponse).collect(Collectors.toList());
    }

    private Flight findFlight(Long id) {
        return flightRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Flight", "id", id));
    }
}
