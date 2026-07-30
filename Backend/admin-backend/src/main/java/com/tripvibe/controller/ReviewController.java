package com.tripvibe.controller;

import com.tripvibe.dto.request.ReviewRequest;
import com.tripvibe.dto.response.ReviewResponse;
import com.tripvibe.service.ReviewService;
import com.tripvibe.util.SecurityUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Reviews for destinations and trips, including a lightweight "like" counter.
 */
@RestController
@RequestMapping("/reviews")
@Tag(name = "Reviews", description = "Destination/trip reviews, ratings and likes")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @PostMapping
    @Operation(summary = "Create a review for a destination or trip")
    public ResponseEntity<ReviewResponse> create(@Valid @RequestBody ReviewRequest request) {
        ReviewResponse response = reviewService.create(SecurityUtils.getCurrentUserId(), request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a review (owner only)")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        reviewService.delete(SecurityUtils.getCurrentUserId(), id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/destination/{destinationId}")
    @Operation(summary = "List all reviews for a destination")
    public ResponseEntity<List<ReviewResponse>> getByDestination(@PathVariable Long destinationId) {
        return ResponseEntity.ok(reviewService.getByDestination(destinationId));
    }

    @GetMapping("/trip/{tripId}")
    @Operation(summary = "List all reviews for a trip")
    public ResponseEntity<List<ReviewResponse>> getByTrip(@PathVariable Long tripId) {
        return ResponseEntity.ok(reviewService.getByTrip(tripId));
    }

    @PutMapping("/{id}/like")
    @Operation(summary = "Increment the like counter on a review")
    public ResponseEntity<ReviewResponse> like(@PathVariable Long id) {
        return ResponseEntity.ok(reviewService.likeReview(id));
    }
    @GetMapping("/admin/all")
@Operation(summary = "Get all reviews for admin")
public ResponseEntity<List<ReviewResponse>> getAllReviews() {

    return ResponseEntity.ok(reviewService.getAllReviews());

}
}

