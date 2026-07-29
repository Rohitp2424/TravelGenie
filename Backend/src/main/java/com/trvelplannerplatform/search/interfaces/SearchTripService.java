package com.trvelplannerplatform.search.interfaces;

import com.trvelplannerplatform.search.dtos.SearchTripResponse;

public interface SearchTripService {
	
	 public SearchTripResponse searchTrips(String keyword);

}
