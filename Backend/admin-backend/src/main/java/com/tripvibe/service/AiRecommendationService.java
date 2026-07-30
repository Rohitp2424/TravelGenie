package com.tripvibe.service;

import com.tripvibe.dto.response.RecommendationResponse;

/**
 * Recommendation engine abstraction. The current implementation returns
 * rule-based/dummy recommendations; swap the implementation bean to plug
 * in a real AI/ML model later without touching the controller layer.
 */
public interface AiRecommendationService {
    RecommendationResponse recommendForUser(Long userId);
    RecommendationResponse recommendSimilarToDestination(Long destinationId);
}
