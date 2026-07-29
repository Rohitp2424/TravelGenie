package com.trvelplannerplatform.trip.impls;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.trvelplannerplatform.entity.Trip;
import com.trvelplannerplatform.entity.User;
import com.trvelplannerplatform.enums.ErrorCodeEnum;
import com.trvelplannerplatform.exception.UserValidationException;
import com.trvelplannerplatform.interfaces.UserRepository;
import com.trvelplannerplatform.trip.interfaces.TripRepository;
import com.trvelplannerplatform.trip.interfaces.TripService;
import com.trvelplannerplatform.trip.service.CreateTripService;
import com.trvelplannerplatform.trip.service.DeleteTripService;
import com.trvelplannerplatform.trip.service.GetAllTrips;
import com.trvelplannerplatform.trip.service.GetTripByIdService;
import com.trvelplannerplatform.trip.service.UpdateTripService;
import com.trvelplannerplatform.trip.tripEnums.TripStatus;
import com.trvelplannerplatform.trip.tripEnums.TripVisibility;
import com.trvelplannerplatform.trip.tripdtos.CreateTripRequest;
import com.trvelplannerplatform.trip.tripdtos.CreateTripResponse;
import com.trvelplannerplatform.trip.tripdtos.DeleteTripResponse;
import com.trvelplannerplatform.trip.tripdtos.GetAllTripResponse;
import com.trvelplannerplatform.trip.tripdtos.TripResponse;
import com.trvelplannerplatform.trip.tripdtos.UpdateTripRequest;
import com.trvelplannerplatform.trip.tripdtos.UpdateTripResponse;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@Slf4j
@RequiredArgsConstructor
public class TripServiceImpl implements TripService {
	
	private final TripRepository tripRepository;
	private final UserRepository userRepository;
	private final CreateTripService createTripService;
	private final GetAllTrips getAllTrips;
	private final GetTripByIdService getTripById;
	private final UpdateTripService updateTripService;
	private final DeleteTripService deleteTripService;

	@Override
	public CreateTripResponse createTrip(CreateTripRequest request) {
		
		CreateTripResponse createResponse = createTripService.create(request);
		
		return createResponse;
	}

	//fetch all the trips
	@Override
	public GetAllTripResponse getAllTrips() {
		
		GetAllTripResponse allTrips = getAllTrips.getAllTrips();
		
		return allTrips;
	}

	@Override
	public TripResponse getTripById(Long tripId) {
		
		TripResponse response = getTripById.getTripById(tripId);
		
		return response;
		
		
	}

	@Override
	public UpdateTripResponse updateTrip(Long tripId, UpdateTripRequest request) {

		UpdateTripResponse updatedTrip = updateTripService.update(tripId, request);
		
	    return updatedTrip;
	}

	@Override
	public DeleteTripResponse deleteTrip(Long tripId) {
		
		DeleteTripResponse response = deleteTripService.delete(tripId);
		return response;
		
		
	}


}
