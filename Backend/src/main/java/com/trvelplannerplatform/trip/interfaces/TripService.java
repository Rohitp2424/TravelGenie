package com.trvelplannerplatform.trip.interfaces;

import java.util.List;

import com.trvelplannerplatform.trip.tripdtos.CreateTripRequest;
import com.trvelplannerplatform.trip.tripdtos.CreateTripResponse;
import com.trvelplannerplatform.trip.tripdtos.GetAllTripResponse;
import com.trvelplannerplatform.trip.tripdtos.TripResponse;
import com.trvelplannerplatform.trip.tripdtos.UpdateTripRequest;
import com.trvelplannerplatform.trip.tripdtos.UpdateTripResponse;

import jakarta.validation.Valid;

public interface TripService {
	
	public CreateTripResponse createTrip(CreateTripRequest request);

	public GetAllTripResponse getAllTrips();

	public TripResponse getTripById(Long tripId);

	public UpdateTripResponse updateTrip(Long tripId, UpdateTripRequest request);

	public Object deleteTrip(Long tripId);

}
