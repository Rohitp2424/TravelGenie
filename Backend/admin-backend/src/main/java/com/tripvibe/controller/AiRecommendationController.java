package com.tripvibe.controller;

import com.tripvibe.dto.response.RecommendationResponse;
import com.tripvibe.service.AiRecommendationService;
import com.tripvibe.util.SecurityUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * AI recommendation endpoints. Currently backed by a rule-based dummy
 * implementation; see {@link com.tripvibe.service.impl.AiRecommendationServiceImpl}
 * for notes on wiring in a real model.
 */
@RestController
@RequestMapping("/recommendations")
@Tag(name = "AI Recommendations", description = "Personalized destination/activity recommendations")
public class AiRecommendationController {

    private final AiRecommendationService aiRecommendationService;

    public AiRecommendationController(AiRecommendationService aiRecommendationService) {
        this.aiRecommendationService = aiRecommendationService;
    }

    @GetMapping("/for-me")
    @Operation(summary = "Get personalized recommendations for the current user")
    public ResponseEntity<RecommendationResponse> recommendForMe() {
        return ResponseEntity.ok(aiRecommendationService.recommendForUser(SecurityUtils.getCurrentUserId()));
    }

    @GetMapping("/similar/{destinationId}")
    @Operation(summary = "Get destinations similar to the given destination")
    public ResponseEntity<RecommendationResponse> recommendSimilar(@PathVariable Long destinationId) {
        return ResponseEntity.ok(aiRecommendationService.recommendSimilarToDestination(destinationId));
    }
}
