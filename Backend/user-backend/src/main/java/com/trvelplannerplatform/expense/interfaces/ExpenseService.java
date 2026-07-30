package com.trvelplannerplatform.expense.interfaces;

import com.trvelplannerplatform.expense.dtos.CreateExpenseRequest;
import com.trvelplannerplatform.expense.dtos.CreateExpenseResponse;
import com.trvelplannerplatform.expense.dtos.DeleteExpenseResponse;
import com.trvelplannerplatform.expense.dtos.GetAllExpensesResponse;
import com.trvelplannerplatform.expense.dtos.GetExpenseResponse;
import com.trvelplannerplatform.expense.dtos.UpdateExpenseRequest;
import com.trvelplannerplatform.expense.dtos.UpdateExpenseResponse;

public interface ExpenseService {
	
	CreateExpenseResponse createExpense(CreateExpenseRequest request);

    GetExpenseResponse getExpense(Long expenseId);

    GetAllExpensesResponse getAllExpenses(Long tripId);

    UpdateExpenseResponse updateExpense(Long expenseId,
                                        UpdateExpenseRequest request);

    DeleteExpenseResponse deleteExpense(Long expenseId);

}
