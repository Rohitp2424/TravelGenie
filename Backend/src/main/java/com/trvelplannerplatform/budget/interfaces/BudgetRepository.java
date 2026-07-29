package com.trvelplannerplatform.budget.interfaces;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.trvelplannerplatform.entity.Budget;
import com.trvelplannerplatform.entity.Trip;

public interface BudgetRepository extends JpaRepository<Budget, Long> {

    Optional<Budget> findByTrip(Trip trip);

    boolean existsByTrip(Trip trip);

}