package com.trvelplannerplatform.expense.services;

import java.math.BigDecimal;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import com.trvelplannerplatform.budget.interfaces.BudgetRepository;
import com.trvelplannerplatform.entity.Budget;
import com.trvelplannerplatform.entity.Trip;
import com.trvelplannerplatform.entity.User;
import com.trvelplannerplatform.enums.ErrorCodeEnum;
import com.trvelplannerplatform.exception.UserValidationException;
import com.trvelplannerplatform.expense.dtos.CreateExpenseRequest;
import com.trvelplannerplatform.expense.dtos.CreateExpenseResponse;
import com.trvelplannerplatform.expense.entity.Expense;
import com.trvelplannerplatform.expense.helper.ExpenseHelper;
import com.trvelplannerplatform.expense.interfaces.ExpenseRepository;
import com.trvelplannerplatform.expense.mapper.ExpenseMapper;
import com.trvelplannerplatform.interfaces.UserRepository;
import com.trvelplannerplatform.notification.dtos.NotificationRequest;
import com.trvelplannerplatform.notification.enums.NotificationType;
import com.trvelplannerplatform.notification.interfaces.NotificationService;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class CreateExpenseService {

	private final ExpenseRepository expenseRepository;

    private final BudgetRepository budgetRepository;

    private final UserRepository userRepository;

    private final ExpenseHelper expenseHelper;

    private final ExpenseMapper expenseMapper;
    
    private final NotificationService notificationService;
    
    @Transactional
    public CreateExpenseResponse createExpense(CreateExpenseRequest request) {
    	
    	log.info("Create Expense Request Received : {}", request);
    	
    	// Logged-in User
        User loggedInUser = expenseHelper.getLoggedInUser();
        
     // Fetch Trip
        Trip trip = expenseHelper.getTrip(request.getTripId());
        
        // Validate Trip Owner
        expenseHelper.validateTripOwner(loggedInUser, trip);
        
     // Fetch Budget
        Budget budget = expenseHelper.getBudget(request.getBudgetId());
        
        // Fetch Paid By User
        User paidBy = userRepository.findById(request.getPaidBy())
                .orElseThrow(() -> new UserValidationException(
                        ErrorCodeEnum.USER_NOT_FOUND.getCode(),
                        ErrorCodeEnum.USER_NOT_FOUND.getMessage(),
                        HttpStatus.NOT_FOUND));
        
     // Validate Remaining Budget
        BigDecimal remainingBudget = budget.getRemainingBudget();
        
        if (remainingBudget.compareTo(request.getAmount()) < 0) {

            log.error("Insufficient remaining budget");

            throw new UserValidationException(
                    ErrorCodeEnum.INSUFFICIENT_BUDGET.getCode(),
                    ErrorCodeEnum.INSUFFICIENT_BUDGET.getMessage(),
                    HttpStatus.BAD_REQUEST);
        }
        
        Expense expense =
                expenseMapper.toEntity(request, trip, budget, paidBy);

        // Save Expense
        expense = expenseRepository.save(expense);

        log.info("Expense Saved Successfully : {}", expense.getId());
        
     // Update Remaining Budget
        budget.setRemainingBudget(
                remainingBudget.subtract(request.getAmount()));

        budgetRepository.save(budget);

        log.info("Remaining Budget Updated : {}",
                budget.getRemainingBudget());

        // =============================
        // Budget Alert Notification
        // =============================

        BigDecimal totalBudget = budget.getTotalBudget();
        BigDecimal usedBudget = totalBudget.subtract(budget.getRemainingBudget());

        double percentageUsed = usedBudget
                .divide(totalBudget, 4, java.math.RoundingMode.HALF_UP)
                .multiply(BigDecimal.valueOf(100))
                .doubleValue();

        log.info("Budget Used Percentage : {}%", percentageUsed);

        if (percentageUsed >= 90) {

            NotificationRequest budgetAlert =
                    NotificationRequest.builder()
                            .title("Budget Alert")
                            .message("You have used "
                                    + Math.round(percentageUsed)
                                    + "% of your budget for trip "
                                    + trip.getDestination()
                                    + ".")
                            .type(NotificationType.BUDGET_ALERT)
                            .build();

            notificationService.createNotification(budgetAlert);

            log.info("Budget Alert Notification Created");
        }
        
        // Update Remaining Budget
        budget.setRemainingBudget(
                remainingBudget.subtract(request.getAmount()));

        budgetRepository.save(budget);

        log.info("Remaining Budget Updated : {}",
                budget.getRemainingBudget());

        // Prepare Response
        CreateExpenseResponse response =
                expenseMapper.toCreateResponse(expense);

        log.info("Returning CreateExpenseResponse : {}", response);

        
        
		return response;
    }

}
