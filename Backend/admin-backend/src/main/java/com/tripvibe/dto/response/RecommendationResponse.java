package com.tripvibe.dto.response;

import java.util.List;

public class RecommendationResponse {

    private String basis;
    private List<DestinationResponse> recommendedDestinations;
    private List<String> suggestedActivities;

    public String getBasis() {
        return basis;
    }

    public void setBasis(String basis) {
        this.basis = basis;
    }

    public List<DestinationResponse> getRecommendedDestinations() {
        return recommendedDestinations;
    }

    public void setRecommendedDestinations(List<DestinationResponse> recommendedDestinations) {
        this.recommendedDestinations = recommendedDestinations;
    }

    public List<String> getSuggestedActivities() {
        return suggestedActivities;
    }

    public void setSuggestedActivities(List<String> suggestedActivities) {
        this.suggestedActivities = suggestedActivities;
    }
}
