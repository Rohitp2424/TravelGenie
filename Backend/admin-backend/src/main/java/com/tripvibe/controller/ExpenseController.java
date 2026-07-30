package com.tripvibe.controller;

import com.tripvibe.dto.request.ExpenseRequest;
import com.tripvibe.dto.response.BudgetSummaryResponse;
import com.tripvibe.dto.response.ExpenseResponse;
import com.tripvibe.service.ExpenseService;
import com.tripvibe.util.SecurityUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Budget tracker: per-trip expense CRUD plus a computed budget summary
 * (total / spent / remaining, broken down by category).
 */
@RestController
@RequestMapping("/trips/{tripId}/expenses")
@Tag(name = "Budget Tracker", description = "Track expenses per trip and view budget summaries")
public class ExpenseController {

    private final ExpenseService expenseService;

    public ExpenseController(ExpenseService expenseService) {
        this.expenseService = expenseService;
    }

    @PostMapping
    @Operation(summary = "Add an expense to a trip")
    public ResponseEntity<ExpenseResponse> create(@PathVariable Long tripId, @Valid @RequestBody ExpenseRequest request) {
        ExpenseResponse response = expenseService.create(SecurityUtils.getCurrentUserId(), tripId, request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PutMapping("/{expenseId}")
    @Operation(summary = "Update an expense")
    public ResponseEntity<ExpenseResponse> update(@PathVariable Long tripId, @PathVariable Long expenseId,
                                                   @Valid @RequestBody ExpenseRequest request) {
        return ResponseEntity.ok(expenseService.update(SecurityUtils.getCurrentUserId(), expenseId, request));
    }

    @DeleteMapping("/{expenseId}")
    @Operation(summary = "Delete an expense")
    public ResponseEntity<Void> delete(@PathVariable Long tripId, @PathVariable Long expenseId) {
        expenseService.delete(SecurityUtils.getCurrentUserId(), expenseId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping
    @Operation(summary = "List all expenses for a trip")
    public ResponseEntity<List<ExpenseResponse>> getByTrip(@PathVariable Long tripId) {
        return ResponseEntity.ok(expenseService.getByTrip(SecurityUtils.getCurrentUserId(), tripId));
    }

    @GetMapping("/summary")
    @Operation(summary = "Get the budget summary (total / spent / remaining, by category) for a trip")
    public ResponseEntity<BudgetSummaryResponse> getBudgetSummary(@PathVariable Long tripId) {
        return ResponseEntity.ok(expenseService.getBudgetSummary(SecurityUtils.getCurrentUserId(), tripId));
    }
}
