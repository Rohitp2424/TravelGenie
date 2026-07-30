package com.tripvibe.service;

import com.tripvibe.dto.request.ExpenseRequest;
import com.tripvibe.dto.response.BudgetSummaryResponse;
import com.tripvibe.dto.response.ExpenseResponse;

import java.util.List;

public interface ExpenseService {
    ExpenseResponse create(Long userId, Long tripId, ExpenseRequest request);
    ExpenseResponse update(Long userId, Long expenseId, ExpenseRequest request);
    void delete(Long userId, Long expenseId);
    List<ExpenseResponse> getByTrip(Long userId, Long tripId);
    BudgetSummaryResponse getBudgetSummary(Long userId, Long tripId);
}
