package com.tripvibe.service.impl;

import com.tripvibe.dto.request.TripRequest;
import com.tripvibe.dto.response.TripResponse;
import com.tripvibe.entity.Destination;
import com.tripvibe.entity.Trip;
import com.tripvibe.entity.TripItinerary;
import com.tripvibe.entity.User;
import com.tripvibe.enums.TripStatus;
import com.tripvibe.exception.BadRequestException;
import com.tripvibe.exception.ResourceNotFoundException;
import com.tripvibe.exception.UnauthorizedException;
import com.tripvibe.mapper.TripMapper;
import com.tripvibe.repository.DestinationRepository;
import com.tripvibe.repository.TripRepository;
import com.tripvibe.repository.UserRepository;
import com.tripvibe.service.TripService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TripServiceImpl implements TripService {

    private final TripRepository tripRepository;
    private final UserRepository userRepository;
    private final DestinationRepository destinationRepository;

    public TripServiceImpl(TripRepository tripRepository, UserRepository userRepository,
                            DestinationRepository destinationRepository) {
        this.tripRepository = tripRepository;
        this.userRepository = userRepository;
        this.destinationRepository = destinationRepository;
    }

    @Override
    @Transactional
    public TripResponse create(Long userId, TripRequest request) {
        validateDates(request);

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Trip trip = new Trip();
        trip.setUser(user);
        applyRequest(trip, request);
        trip.setStatus(TripStatus.PLANNED);

        tripRepository.save(trip);
        return TripMapper.toResponse(trip);
    }

    @Override
    @Transactional
    public TripResponse update(Long userId, Long tripId, TripRequest request) {
        validateDates(request);
        Trip trip = findOwnedTrip(userId, tripId);
        applyRequest(trip, request);
        tripRepository.save(trip);
        return TripMapper.toResponse(trip);
    }

    @Override
    @Transactional
    public void delete(Long userId, Long tripId) {
        Trip trip = findOwnedTrip(userId, tripId);
        tripRepository.delete(trip);
    }

    @Override
    public TripResponse getById(Long userId, Long tripId) {
        return TripMapper.toResponse(findOwnedTrip(userId, tripId));
    }

    @Override
    public List<TripResponse> getMyTrips(Long userId) {
        return tripRepository.findByUserId(userId).stream()
                .map(TripMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public TripResponse duplicate(Long userId, Long tripId) {
        Trip original = findOwnedTrip(userId, tripId);

        Trip copy = new Trip();
        copy.setUser(original.getUser());
        copy.setTripName(original.getTripName() + " (Copy)");
        copy.setDestination(original.getDestination());
        copy.setStartDate(original.getStartDate());
        copy.setEndDate(original.getEndDate());
        copy.setTravelers(original.getTravelers());
        copy.setTripType(original.getTripType());
        copy.setBudget(original.getBudget());
        copy.setStatus(TripStatus.DRAFT);

        List<TripItinerary> copiedItinerary = new ArrayList<>();
        for (TripItinerary day : original.getItineraryDays()) {
            TripItinerary newDay = new TripItinerary();
            newDay.setTrip(copy);
            newDay.setDayNumber(day.getDayNumber());
            newDay.setTime(day.getTime());
            newDay.setActivity(day.getActivity());
            newDay.setLocation(day.getLocation());
            newDay.setNotes(day.getNotes());
            copiedItinerary.add(newDay);
        }
        copy.setItineraryDays(copiedItinerary);

        tripRepository.save(copy);
        return TripMapper.toResponse(copy);
    }

    @Override
    public TripResponse shareTrip(Long userId, Long tripId) {
        // Returns the trip with a shareable identifier. A real implementation could
        // generate a public share token/link; here we expose the trip id as the share reference.
        Trip trip = findOwnedTrip(userId, tripId);
        TripResponse response = TripMapper.toResponse(trip);
        return response;
    }

    private void applyRequest(Trip trip, TripRequest request) {
        trip.setTripName(request.getTripName());
        trip.setStartDate(request.getStartDate());
        trip.setEndDate(request.getEndDate());
        trip.setTravelers(request.getTravelers());
        trip.setTripType(request.getTripType());
        trip.setBudget(request.getBudget());

        if (request.getDestinationId() != null) {
            Destination destination = destinationRepository.findById(request.getDestinationId())
                    .orElseThrow(() -> new ResourceNotFoundException("Destination", "id", request.getDestinationId()));
            trip.setDestination(destination);
        }
    }

    private void validateDates(TripRequest request) {
        if (request.getStartDate() != null && request.getEndDate() != null
                && request.getEndDate().isBefore(request.getStartDate())) {
            throw new BadRequestException("End date cannot be before start date");
        }
    }

    private Trip findOwnedTrip(Long userId, Long tripId) {
        Trip trip = tripRepository.findById(tripId)
                .orElseThrow(() -> new ResourceNotFoundException("Trip", "id", tripId));
        if (!trip.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You do not have permission to access this trip");
        }
        return trip;
    }
}
