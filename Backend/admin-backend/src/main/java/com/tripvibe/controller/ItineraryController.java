package com.tripvibe.controller;

import com.tripvibe.dto.request.ItineraryRequest;
import com.tripvibe.dto.response.ItineraryResponse;
import com.tripvibe.service.ItineraryService;
import com.tripvibe.util.SecurityUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Day-by-day itinerary items nested under a trip.
 */
@RestController
@RequestMapping("/trips/{tripId}/itinerary")
@Tag(name = "Trip Itinerary", description = "Manage day-by-day itinerary items for a trip")
public class ItineraryController {

    private final ItineraryService itineraryService;

    public ItineraryController(ItineraryService itineraryService) {
        this.itineraryService = itineraryService;
    }

    @PostMapping
    @Operation(summary = "Add an itinerary item to a trip")
    public ResponseEntity<ItineraryResponse> create(@PathVariable Long tripId, @Valid @RequestBody ItineraryRequest request) {
        ItineraryResponse response = itineraryService.create(SecurityUtils.getCurrentUserId(), tripId, request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PutMapping("/{itineraryId}")
    @Operation(summary = "Update an itinerary item")
    public ResponseEntity<ItineraryResponse> update(@PathVariable Long tripId, @PathVariable Long itineraryId,
                                                     @Valid @RequestBody ItineraryRequest request) {
        return ResponseEntity.ok(itineraryService.update(SecurityUtils.getCurrentUserId(), itineraryId, request));
    }

    @DeleteMapping("/{itineraryId}")
    @Operation(summary = "Delete an itinerary item")
    public ResponseEntity<Void> delete(@PathVariable Long tripId, @PathVariable Long itineraryId) {
        itineraryService.delete(SecurityUtils.getCurrentUserId(), itineraryId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping
    @Operation(summary = "List all itinerary items for a trip, ordered by day and time")
    public ResponseEntity<List<ItineraryResponse>> getByTrip(@PathVariable Long tripId) {
        return ResponseEntity.ok(itineraryService.getByTrip(SecurityUtils.getCurrentUserId(), tripId));
    }
}
