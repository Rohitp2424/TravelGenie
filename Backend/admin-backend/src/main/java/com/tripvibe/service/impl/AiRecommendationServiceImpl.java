package com.tripvibe.service.impl;

import com.tripvibe.dto.response.DestinationResponse;
import com.tripvibe.dto.response.RecommendationResponse;
import com.tripvibe.entity.Destination;
import com.tripvibe.exception.ResourceNotFoundException;
import com.tripvibe.mapper.DestinationMapper;
import com.tripvibe.repository.DestinationRepository;
import com.tripvibe.repository.ReviewRepository;
import com.tripvibe.repository.TripRepository;
import com.tripvibe.repository.UserRepository;
import com.tripvibe.service.AiRecommendationService;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Rule-based / dummy implementation of the AI recommendation engine.
 *
 * This satisfies the {@link AiRecommendationService} contract today with simple
 * heuristics (top-rated destinations, most-booked type, etc). To plug in a real
 * ML model or an external AI provider later, implement the same interface in a
 * new class (e.g. MLRecommendationServiceImpl), annotate it as the primary
 * @Service bean, and the controller layer requires no changes at all.
 */
@Service
public class AiRecommendationServiceImpl implements AiRecommendationService {

    private final DestinationRepository destinationRepository;
    private final TripRepository tripRepository;
    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;

    public AiRecommendationServiceImpl(DestinationRepository destinationRepository, TripRepository tripRepository,
                                        ReviewRepository reviewRepository, UserRepository userRepository) {
        this.destinationRepository = destinationRepository;
        this.tripRepository = tripRepository;
        this.reviewRepository = reviewRepository;
        this.userRepository = userRepository;
    }

    @Override
    public RecommendationResponse recommendForUser(Long userId) {
        userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        List<Destination> topRated = destinationRepository
                .findAll(PageRequest.of(0, 5, Sort.by(Sort.Direction.DESC, "rating")))
                .getContent();

        List<DestinationResponse> recommended = topRated.stream()
                .map(DestinationMapper::toResponse)
                .collect(Collectors.toList());

        RecommendationResponse response = new RecommendationResponse();
        response.setBasis("Top-rated destinations (dummy recommendation - integrate a real model here)");
        response.setRecommendedDestinations(recommended);
        response.setSuggestedActivities(List.of(
                "City walking tour", "Local food tasting", "Museum visit", "Sunset viewpoint", "Day trip to nearby attraction"
        ));
        return response;
    }

    @Override
    public RecommendationResponse recommendSimilarToDestination(Long destinationId) {
        Destination source = destinationRepository.findById(destinationId)
                .orElseThrow(() -> new ResourceNotFoundException("Destination", "id", destinationId));

        List<Destination> similar = destinationRepository.findAll().stream()
                .filter(d -> !d.getId().equals(destinationId) && d.getCountry().equalsIgnoreCase(source.getCountry()))
                .limit(5)
                .collect(Collectors.toList());

        List<DestinationResponse> recommended = similar.stream()
                .map(DestinationMapper::toResponse)
                .collect(Collectors.toList());

        RecommendationResponse response = new RecommendationResponse();
        response.setBasis("Same-country match (dummy recommendation - integrate a real model here)");
        response.setRecommendedDestinations(recommended);
        response.setSuggestedActivities(List.of("Explore nearby cities", "Try regional cuisine"));
        return response;
    }
}
