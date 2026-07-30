package com.tripvibe.service.impl;

import com.tripvibe.dto.request.DestinationRequest;
import com.tripvibe.dto.response.AdminDestinationResponse;
import com.tripvibe.dto.response.DestinationResponse;
import com.tripvibe.entity.Destination;
import com.tripvibe.exception.ResourceNotFoundException;
import com.tripvibe.mapper.DestinationMapper;
import com.tripvibe.repository.DestinationRepository;
import com.tripvibe.service.DestinationService;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.tripvibe.dto.response.AdminDestinationResponse;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
public class DestinationServiceImpl implements DestinationService {

    private final DestinationRepository destinationRepository;

    public DestinationServiceImpl(DestinationRepository destinationRepository) {
        this.destinationRepository = destinationRepository;
    }

    @Override
    @Transactional
    public DestinationResponse create(DestinationRequest request) {
        Destination destination = DestinationMapper.toEntity(request);
        destinationRepository.save(destination);
        return DestinationMapper.toResponse(destination);
    }

    @Override
    @Transactional
    public DestinationResponse update(Long id, DestinationRequest request) {
        Destination destination = findDestination(id);
        DestinationMapper.updateEntity(destination, request);
        destinationRepository.save(destination);
        return DestinationMapper.toResponse(destination);
    }

    @Override
    @Transactional
    public void delete(Long id) {
        Destination destination = findDestination(id);
        destinationRepository.delete(destination);
    }

    @Override
    public DestinationResponse getById(Long id) {
        return DestinationMapper.toResponse(findDestination(id));
    }

    @Override
    public Page<DestinationResponse> getAll(Pageable pageable) {
        return destinationRepository.findAll(pageable).map(DestinationMapper::toResponse);
    }

    @Override
    public Page<DestinationResponse> search(String country, BigDecimal minBudget, BigDecimal maxBudget,
                                             Double minRating, Pageable pageable) {
        Specification<Destination> spec = buildSearchSpecification(country, minBudget, maxBudget, minRating);
        return destinationRepository.findAll(spec, pageable).map(DestinationMapper::toResponse);
    }

    private Specification<Destination> buildSearchSpecification(String country, BigDecimal minBudget,
                                                                  BigDecimal maxBudget, Double minRating) {
        return (root, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (country != null && !country.isBlank()) {
                predicates.add(criteriaBuilder.equal(criteriaBuilder.lower(root.get("country")), country.toLowerCase()));
            }
            if (minBudget != null) {
                predicates.add(criteriaBuilder.greaterThanOrEqualTo(root.get("price"), minBudget));
            }
            if (maxBudget != null) {
                predicates.add(criteriaBuilder.lessThanOrEqualTo(root.get("price"), maxBudget));
            }
            if (minRating != null) {
                predicates.add(criteriaBuilder.greaterThanOrEqualTo(root.get("rating"), minRating));
            }

            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        };
    }

    private Destination findDestination(Long id) {
        return destinationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Destination", "id", id));
    }
    @Override
public List<AdminDestinationResponse> getAdminDestinations() {

    return destinationRepository.findAll()
            .stream()
            .map(DestinationMapper::toAdminResponse)
            .toList();
}
}
