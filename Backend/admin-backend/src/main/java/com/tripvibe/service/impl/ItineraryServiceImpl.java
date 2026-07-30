package com.tripvibe.service.impl;

import com.tripvibe.dto.request.ItineraryRequest;
import com.tripvibe.dto.response.ItineraryResponse;
import com.tripvibe.entity.Trip;
import com.tripvibe.entity.TripItinerary;
import com.tripvibe.exception.ResourceNotFoundException;
import com.tripvibe.exception.UnauthorizedException;
import com.tripvibe.mapper.ItineraryMapper;
import com.tripvibe.repository.TripItineraryRepository;
import com.tripvibe.repository.TripRepository;
import com.tripvibe.service.ItineraryService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ItineraryServiceImpl implements ItineraryService {

    private final TripItineraryRepository itineraryRepository;
    private final TripRepository tripRepository;

    public ItineraryServiceImpl(TripItineraryRepository itineraryRepository, TripRepository tripRepository) {
        this.itineraryRepository = itineraryRepository;
        this.tripRepository = tripRepository;
    }

    @Override
    @Transactional
    public ItineraryResponse create(Long userId, Long tripId, ItineraryRequest request) {
        Trip trip = findOwnedTrip(userId, tripId);

        TripItinerary itinerary = new TripItinerary();
        itinerary.setTrip(trip);
        applyRequest(itinerary, request);

        itineraryRepository.save(itinerary);
        return ItineraryMapper.toResponse(itinerary);
    }

    @Override
    @Transactional
    public ItineraryResponse update(Long userId, Long itineraryId, ItineraryRequest request) {
        TripItinerary itinerary = findOwnedItinerary(userId, itineraryId);
        applyRequest(itinerary, request);
        itineraryRepository.save(itinerary);
        return ItineraryMapper.toResponse(itinerary);
    }

    @Override
    @Transactional
    public void delete(Long userId, Long itineraryId) {
        TripItinerary itinerary = findOwnedItinerary(userId, itineraryId);
        itineraryRepository.delete(itinerary);
    }

    @Override
    public List<ItineraryResponse> getByTrip(Long userId, Long tripId) {
        findOwnedTrip(userId, tripId);
        return itineraryRepository.findByTripIdOrderByDayNumberAscTimeAsc(tripId).stream()
                .map(ItineraryMapper::toResponse)
                .collect(Collectors.toList());
    }

    private void applyRequest(TripItinerary itinerary, ItineraryRequest request) {
        itinerary.setDayNumber(request.getDayNumber());
        itinerary.setTime(request.getTime());
        itinerary.setActivity(request.getActivity());
        itinerary.setLocation(request.getLocation());
        itinerary.setNotes(request.getNotes());
    }

    private Trip findOwnedTrip(Long userId, Long tripId) {
        Trip trip = tripRepository.findById(tripId)
                .orElseThrow(() -> new ResourceNotFoundException("Trip", "id", tripId));
        if (!trip.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You do not have permission to access this trip");
        }
        return trip;
    }

    private TripItinerary findOwnedItinerary(Long userId, Long itineraryId) {
        TripItinerary itinerary = itineraryRepository.findById(itineraryId)
                .orElseThrow(() -> new ResourceNotFoundException("Itinerary", "id", itineraryId));
        if (!itinerary.getTrip().getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You do not have permission to access this itinerary item");
        }
        return itinerary;
    }
}
