package com.tripvibe.service;

import com.tripvibe.dto.request.HotelRequest;
import com.tripvibe.dto.response.HotelResponse;

import java.util.List;

public interface HotelService {
    HotelResponse create(HotelRequest request);
    HotelResponse update(Long id, HotelRequest request);
    void delete(Long id);
    HotelResponse getById(Long id);
    List<HotelResponse> getAll();
}
