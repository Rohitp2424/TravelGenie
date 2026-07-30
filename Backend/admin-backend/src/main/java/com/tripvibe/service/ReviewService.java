package com.tripvibe.service;

import com.tripvibe.dto.response.ReviewResponse;
import com.tripvibe.dto.request.ReviewRequest;

import java.util.List;

public interface ReviewService {


    ReviewResponse create(Long userId, ReviewRequest request);


    void delete(Long userId, Long reviewId);


    List<ReviewResponse> getByDestination(Long destinationId);


    List<ReviewResponse> getByTrip(Long tripId);


    ReviewResponse likeReview(Long reviewId);


    List<ReviewResponse> getAllReviews();

}