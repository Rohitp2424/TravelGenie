package com.tripvibe.service.impl;

import com.tripvibe.dto.request.ExpenseRequest;
import com.tripvibe.dto.response.BudgetSummaryResponse;
import com.tripvibe.dto.response.ExpenseResponse;
import com.tripvibe.entity.Expense;
import com.tripvibe.entity.Trip;
import com.tripvibe.exception.ResourceNotFoundException;
import com.tripvibe.exception.UnauthorizedException;
import com.tripvibe.mapper.ExpenseMapper;
import com.tripvibe.repository.ExpenseRepository;
import com.tripvibe.repository.TripRepository;
import com.tripvibe.service.ExpenseService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ExpenseServiceImpl implements ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final TripRepository tripRepository;

    public ExpenseServiceImpl(ExpenseRepository expenseRepository, TripRepository tripRepository) {
        this.expenseRepository = expenseRepository;
        this.tripRepository = tripRepository;
    }

    @Override
    @Transactional
    public ExpenseResponse create(Long userId, Long tripId, ExpenseRequest request) {
        Trip trip = findOwnedTrip(userId, tripId);

        Expense expense = new Expense();
        expense.setTrip(trip);
        applyRequest(expense, request);

        expenseRepository.save(expense);
        return ExpenseMapper.toResponse(expense);
    }

    @Override
    @Transactional
    public ExpenseResponse update(Long userId, Long expenseId, ExpenseRequest request) {
        Expense expense = findOwnedExpense(userId, expenseId);
        applyRequest(expense, request);
        expenseRepository.save(expense);
        return ExpenseMapper.toResponse(expense);
    }

    @Override
    @Transactional
    public void delete(Long userId, Long expenseId) {
        Expense expense = findOwnedExpense(userId, expenseId);
        expenseRepository.delete(expense);
    }

    @Override
    public List<ExpenseResponse> getByTrip(Long userId, Long tripId) {
        findOwnedTrip(userId, tripId);
        return expenseRepository.findByTripId(tripId).stream()
                .map(ExpenseMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public BudgetSummaryResponse getBudgetSummary(Long userId, Long tripId) {
        Trip trip = findOwnedTrip(userId, tripId);
        List<Expense> expenses = expenseRepository.findByTripId(tripId);

        BigDecimal spent = expenses.stream()
                .map(Expense::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalBudget = trip.getBudget() != null ? trip.getBudget() : BigDecimal.ZERO;
        BigDecimal remaining = totalBudget.subtract(spent);

        Map<String, BigDecimal> byCategory = new LinkedHashMap<>();
        for (Expense expense : expenses) {
            byCategory.merge(expense.getCategory().name(), expense.getAmount(), BigDecimal::add);
        }

        BudgetSummaryResponse summary = new BudgetSummaryResponse();
        summary.setTripId(tripId);
        summary.setTotalBudget(totalBudget);
        summary.setSpentBudget(spent);
        summary.setRemainingBudget(remaining);
        summary.setSpentByCategory(byCategory);
        return summary;
    }

    private void applyRequest(Expense expense, ExpenseRequest request) {
        expense.setCategory(request.getCategory());
        expense.setAmount(request.getAmount());
        expense.setDescription(request.getDescription());
        expense.setExpenseDate(request.getExpenseDate());
    }

    private Trip findOwnedTrip(Long userId, Long tripId) {
        Trip trip = tripRepository.findById(tripId)
                .orElseThrow(() -> new ResourceNotFoundException("Trip", "id", tripId));
        if (!trip.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You do not have permission to access this trip");
        }
        return trip;
    }

    private Expense findOwnedExpense(Long userId, Long expenseId) {
        Expense expense = expenseRepository.findById(expenseId)
                .orElseThrow(() -> new ResourceNotFoundException("Expense", "id", expenseId));
        if (!expense.getTrip().getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You do not have permission to access this expense");
        }
        return expense;
    }
}
