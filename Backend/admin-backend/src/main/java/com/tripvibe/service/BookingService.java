package com.tripvibe.service;

import com.tripvibe.dto.request.BookingRequest;
import com.tripvibe.dto.response.BookingResponse;

import java.util.List;

public interface BookingService {

    BookingResponse create(Long userId, BookingRequest request);

    BookingResponse getById(Long userId, Long bookingId);

    List<BookingResponse> getMyBookings(Long userId);

    BookingResponse cancel(Long userId, Long bookingId);

    BookingResponse confirmPayment(Long userId, Long bookingId);

    List<BookingResponse> getAllBookings();
}