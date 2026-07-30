package com.tripvibe.dto.response;

import java.math.BigDecimal;
import java.util.Map;

public class BudgetSummaryResponse {

    private Long tripId;
    private BigDecimal totalBudget;
    private BigDecimal spentBudget;
    private BigDecimal remainingBudget;
    private Map<String, BigDecimal> spentByCategory;

    public Long getTripId() {
        return tripId;
    }

    public void setTripId(Long tripId) {
        this.tripId = tripId;
    }

    public BigDecimal getTotalBudget() {
        return totalBudget;
    }

    public void setTotalBudget(BigDecimal totalBudget) {
        this.totalBudget = totalBudget;
    }

    public BigDecimal getSpentBudget() {
        return spentBudget;
    }

    public void setSpentBudget(BigDecimal spentBudget) {
        this.spentBudget = spentBudget;
    }

    public BigDecimal getRemainingBudget() {
        return remainingBudget;
    }

    public void setRemainingBudget(BigDecimal remainingBudget) {
        this.remainingBudget = remainingBudget;
    }

    public Map<String, BigDecimal> getSpentByCategory() {
        return spentByCategory;
    }

    public void setSpentByCategory(Map<String, BigDecimal> spentByCategory) {
        this.spentByCategory = spentByCategory;
    }
}
