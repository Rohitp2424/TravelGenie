package com.tripvibe.service;
import java.util.List;
import com.tripvibe.dto.request.DestinationRequest;
import com.tripvibe.dto.response.AdminDestinationResponse;
import com.tripvibe.dto.response.DestinationResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.math.BigDecimal;

public interface DestinationService {
    List<AdminDestinationResponse> getAdminDestinations();
    DestinationResponse create(DestinationRequest request);
    DestinationResponse update(Long id, DestinationRequest request);
    void delete(Long id);
    DestinationResponse getById(Long id);
    Page<DestinationResponse> getAll(Pageable pageable);
    Page<DestinationResponse> search(String country, BigDecimal minBudget, BigDecimal maxBudget,
                                      Double minRating, Pageable pageable);
}
