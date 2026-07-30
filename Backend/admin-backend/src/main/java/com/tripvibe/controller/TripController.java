package com.tripvibe.controller;

import com.tripvibe.dto.request.TripRequest;
import com.tripvibe.dto.response.TripResponse;
import com.tripvibe.service.TripService;
import com.tripvibe.util.SecurityUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Trip planner endpoints, scoped to the currently authenticated user.
 */
@RestController
@RequestMapping("/trips")
@Tag(name = "Trip Planner", description = "Create, update, duplicate and share trips")
public class TripController {

    private final TripService tripService;

    public TripController(TripService tripService) {
        this.tripService = tripService;
    }

    @PostMapping
    @Operation(summary = "Create a new trip")
    public ResponseEntity<TripResponse> create(@Valid @RequestBody TripRequest request) {
        TripResponse response = tripService.create(SecurityUtils.getCurrentUserId(), request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update an existing trip")
    public ResponseEntity<TripResponse> update(@PathVariable Long id, @Valid @RequestBody TripRequest request) {
        return ResponseEntity.ok(tripService.update(SecurityUtils.getCurrentUserId(), id, request));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a trip")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        tripService.delete(SecurityUtils.getCurrentUserId(), id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get a trip by id")
    public ResponseEntity<TripResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(tripService.getById(SecurityUtils.getCurrentUserId(), id));
    }

    @GetMapping("/my-trips")
    @Operation(summary = "List all trips belonging to the current user")
    public ResponseEntity<List<TripResponse>> getMyTrips() {
        return ResponseEntity.ok(tripService.getMyTrips(SecurityUtils.getCurrentUserId()));
    }

    @PostMapping("/{id}/duplicate")
    @Operation(summary = "Duplicate a trip (including its itinerary) as a new draft")
    public ResponseEntity<TripResponse> duplicate(@PathVariable Long id) {
        return new ResponseEntity<>(tripService.duplicate(SecurityUtils.getCurrentUserId(), id), HttpStatus.CREATED);
    }

    @GetMapping("/{id}/share")
    @Operation(summary = "Get shareable trip details")
    public ResponseEntity<TripResponse> share(@PathVariable Long id) {
        return ResponseEntity.ok(tripService.shareTrip(SecurityUtils.getCurrentUserId(), id));
    }
}
