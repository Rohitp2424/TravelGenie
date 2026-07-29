package com.trvelplannerplatform.iternary.impls;

import org.springframework.stereotype.Service;

import com.trvelplannerplatform.iternary.dtos.CreateItineraryRequest;
import com.trvelplannerplatform.iternary.dtos.CreateItineraryResponse;
import com.trvelplannerplatform.iternary.dtos.DeleteItineraryResponse;
import com.trvelplannerplatform.iternary.dtos.GetAllItineraryResponse;
import com.trvelplannerplatform.iternary.dtos.ItineraryResponse;
import com.trvelplannerplatform.iternary.dtos.UpdateItineraryRequest;
import com.trvelplannerplatform.iternary.dtos.UpdateItineraryResponse;
import com.trvelplannerplatform.iternary.interfaces.ItineraryService;
import com.trvelplannerplatform.iternary.services.CreateItineraryService;
import com.trvelplannerplatform.iternary.services.DeleteIterneraryService;
import com.trvelplannerplatform.iternary.services.GetAllIterneraryService;
import com.trvelplannerplatform.iternary.services.GetIterneraryByIdService;
import com.trvelplannerplatform.iternary.services.UpdateIterneraryService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class IternaryServiceImpl implements ItineraryService {

	private final CreateItineraryService createIternaryService;
	private final GetAllIterneraryService getAllIternaryService;
	private final GetIterneraryByIdService getItineraryByIdService;
	private final UpdateIterneraryService updateIternerayService;
	private final DeleteIterneraryService deleteIterneraryService;
	
	@Override
	public CreateItineraryResponse createItinerary(CreateItineraryRequest request) {
		
		return createIternaryService.create(request);
	}

	@Override
	public GetAllItineraryResponse getAllItineraries(Long tripId) {
		
		return getAllIternaryService.getAll(tripId);
	}

	@Override
	public ItineraryResponse getItineraryById(Long itineraryId) {
		
		return getItineraryByIdService.getById(itineraryId);
	}

	@Override
	public UpdateItineraryResponse updateItinerary(Long itineraryId, UpdateItineraryRequest request) {
		
		return updateIternerayService.updateItinerary(itineraryId, request);
	}

	@Override
	public DeleteItineraryResponse deleteItinerary(Long itineraryId) {
	    return deleteIterneraryService.delete(itineraryId);
	}

}
