package com.trvelplannerplatform.iternary.interfaces;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.trvelplannerplatform.entity.Itinerary;
import com.trvelplannerplatform.entity.Trip;

public interface IternaryRepository extends JpaRepository<Itinerary, Long> {

	 List<Itinerary> findByTrip(Trip trip);

}
