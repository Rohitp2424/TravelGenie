package com.trvelplannerplatform.budget.interfaces;

import com.trvelplannerplatform.budget.dtos.CreateBudgetRequest;
import com.trvelplannerplatform.budget.dtos.CreateBudgetResponse;
import com.trvelplannerplatform.budget.dtos.DeleteBudgetResponse;
import com.trvelplannerplatform.budget.dtos.GetBudgetResponse;
import com.trvelplannerplatform.budget.dtos.UpdateBudgetRequest;
import com.trvelplannerplatform.budget.dtos.UpdateBudgetResponse;

public interface BudgetService {

	public CreateBudgetResponse createBudget(CreateBudgetRequest request);

	public GetBudgetResponse getBudget(Long tripId);

	public UpdateBudgetResponse updateBudget(
			Long budgetId,
			UpdateBudgetRequest request);

	public DeleteBudgetResponse deleteBudget(Long budgetId);

}
