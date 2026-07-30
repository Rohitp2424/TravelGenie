package com.tripvibe.mapper;

import com.tripvibe.dto.response.ExpenseResponse;
import com.tripvibe.entity.Expense;

public class ExpenseMapper {

    private ExpenseMapper() {
    }

    public static ExpenseResponse toResponse(Expense expense) {
        if (expense == null) {
            return null;
        }
        ExpenseResponse response = new ExpenseResponse();
        response.setId(expense.getId());
        response.setTripId(expense.getTrip() != null ? expense.getTrip().getId() : null);
        response.setCategory(expense.getCategory());
        response.setAmount(expense.getAmount());
        response.setDescription(expense.getDescription());
        response.setExpenseDate(expense.getExpenseDate());
        return response;
    }
}
