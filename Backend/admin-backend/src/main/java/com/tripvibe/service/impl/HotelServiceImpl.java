package com.tripvibe.service.impl;

import com.tripvibe.dto.request.HotelRequest;
import com.tripvibe.dto.response.HotelResponse;
import com.tripvibe.entity.Hotel;
import com.tripvibe.exception.ResourceNotFoundException;
import com.tripvibe.mapper.HotelMapper;
import com.tripvibe.repository.HotelRepository;
import com.tripvibe.service.HotelService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class HotelServiceImpl implements HotelService {

    private final HotelRepository hotelRepository;

    public HotelServiceImpl(HotelRepository hotelRepository) {
        this.hotelRepository = hotelRepository;
    }

    @Override
    @Transactional
    public HotelResponse create(HotelRequest request) {
        Hotel hotel = HotelMapper.toEntity(request);
        hotelRepository.save(hotel);
        return HotelMapper.toResponse(hotel);
    }

    @Override
    @Transactional
    public HotelResponse update(Long id, HotelRequest request) {
        Hotel hotel = findHotel(id);
        HotelMapper.updateEntity(hotel, request);
        hotelRepository.save(hotel);
        return HotelMapper.toResponse(hotel);
    }

    @Override
    @Transactional
    public void delete(Long id) {
        hotelRepository.delete(findHotel(id));
    }

    @Override
    public HotelResponse getById(Long id) {
        return HotelMapper.toResponse(findHotel(id));
    }

    @Override
    public List<HotelResponse> getAll() {
        return hotelRepository.findAll().stream().map(HotelMapper::toResponse).collect(Collectors.toList());
    }

    private Hotel findHotel(Long id) {
        return hotelRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hotel", "id", id));
    }
}
