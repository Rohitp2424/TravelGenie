package com.trvelplannerplatform.iternary.services;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.trvelplannerplatform.entity.Itinerary;
import com.trvelplannerplatform.entity.Trip;
import com.trvelplannerplatform.entity.User;
import com.trvelplannerplatform.iternary.dtos.GetAllItineraryResponse;
import com.trvelplannerplatform.iternary.dtos.ItineraryResponse;
import com.trvelplannerplatform.iternary.helper.ItineraryHelper;
import com.trvelplannerplatform.iternary.interfaces.IternaryRepository;
import com.trvelplannerplatform.iternary.mapper.IternaryMapper;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class GetAllIterneraryService {

    private final IternaryRepository itineraryRepository;
    private final ItineraryHelper itineraryHelper;
    private final IternaryMapper itineraryMapper;

    public GetAllItineraryResponse getAll(Long tripId) {

        log.info("Fetching all itineraries for Trip {}", tripId);

        // Logged-in user
        User user = itineraryHelper.getLoggedInUser();

        // Fetch Trip
        Trip trip = itineraryHelper.getTrip(tripId);

        // Validate ownership
        itineraryHelper.validateTripOwner(user, trip);

        // Fetch itineraries
        List<Itinerary> itineraries = itineraryRepository.findByTrip(trip);

        log.info("Found {} itineraries", itineraries.size());

        // Entity -> DTO
        List<ItineraryResponse> responses =
                itineraries.stream()
                        .map(itineraryMapper::toResponse)
                        .collect(Collectors.toList());

        // Final Response
        GetAllItineraryResponse response = new GetAllItineraryResponse();

        response.setTotalItems(responses.size());
        response.setItineraries(responses);

        log.info("Returning {} itineraries", responses.size());

        return response;
    }
}