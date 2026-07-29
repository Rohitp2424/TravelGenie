package com.trvelplannerplatform.budget.impls;

import org.springframework.stereotype.Service;

import com.trvelplannerplatform.budget.dtos.CreateBudgetRequest;
import com.trvelplannerplatform.budget.dtos.CreateBudgetResponse;
import com.trvelplannerplatform.budget.dtos.DeleteBudgetResponse;
import com.trvelplannerplatform.budget.dtos.GetBudgetResponse;
import com.trvelplannerplatform.budget.dtos.UpdateBudgetRequest;
import com.trvelplannerplatform.budget.dtos.UpdateBudgetResponse;
import com.trvelplannerplatform.budget.interfaces.BudgetService;
import com.trvelplannerplatform.budget.services.CreateBudgetService;
import com.trvelplannerplatform.budget.services.DeleteBudgetService;
import com.trvelplannerplatform.budget.services.GetBudgetService;
import com.trvelplannerplatform.budget.services.UpdateBudgetService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
@RequiredArgsConstructor
public class BudgetServiceImpl implements BudgetService {

	private final CreateBudgetService createBudgetService;
	private final GetBudgetService getBudgetService;
	private final UpdateBudgetService updateBudgetService;
	private final DeleteBudgetService deleteBudgetService;
	
	@Override
	public CreateBudgetResponse createBudget(CreateBudgetRequest request) {
		
		return createBudgetService.createBudget(request);
	}

	@Override
	public GetBudgetResponse getBudget(Long tripId) {
		
		return getBudgetService.getBudget(tripId);
	}

	@Override
	public UpdateBudgetResponse updateBudget(Long budgetId, UpdateBudgetRequest request) {
		
		return updateBudgetService.updateBudget(budgetId, request);
	}

	@Override
	public DeleteBudgetResponse deleteBudget(Long budgetId) {
		
		return deleteBudgetService.deleteBudget(budgetId);
	}

}
