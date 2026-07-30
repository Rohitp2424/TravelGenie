package com.trvelplannerplatform.integration.GeoCoding.interfaces;

import com.trvelplannerplatform.integration.GeoCoding.dtos.GeocodingRequest;
import com.trvelplannerplatform.integration.GeoCoding.dtos.GeocodingResponse;

public interface GeocodingService {

    public GeocodingResponse getCoordinates(
            GeocodingRequest request);
}
