package com.trvelplannerplatform.iternary.interfaces;

import com.trvelplannerplatform.iternary.dtos.CreateItineraryRequest;
import com.trvelplannerplatform.iternary.dtos.CreateItineraryResponse;
import com.trvelplannerplatform.iternary.dtos.DeleteItineraryResponse;
import com.trvelplannerplatform.iternary.dtos.GetAllItineraryResponse;
import com.trvelplannerplatform.iternary.dtos.ItineraryResponse;
import com.trvelplannerplatform.iternary.dtos.UpdateItineraryRequest;
import com.trvelplannerplatform.iternary.dtos.UpdateItineraryResponse;

public interface ItineraryService {
	
	public CreateItineraryResponse createItinerary(CreateItineraryRequest request);
	
	public GetAllItineraryResponse getAllItineraries(Long tripId);
	
	public ItineraryResponse getItineraryById(Long itineraryId);
	
	public UpdateItineraryResponse updateItinerary(Long itineraryId,
            UpdateItineraryRequest request);
	
	public DeleteItineraryResponse deleteItinerary(Long itineraryId);

}
