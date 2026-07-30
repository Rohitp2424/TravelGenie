package com.tripvibe.repository;

import com.tripvibe.entity.TripItinerary;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TripItineraryRepository extends JpaRepository<TripItinerary, Long> {
    List<TripItinerary> findByTripIdOrderByDayNumberAscTimeAsc(Long tripId);
}
