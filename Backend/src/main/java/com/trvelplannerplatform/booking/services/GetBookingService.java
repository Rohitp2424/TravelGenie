package com.trvelplannerplatform.booking.services;

import org.springframework.stereotype.Service;

import com.trvelplannerplatform.booking.dtos.GetBookingResponse;
import com.trvelplannerplatform.booking.entity.Booking;
import com.trvelplannerplatform.booking.helper.BookingHelper;
import com.trvelplannerplatform.booking.mapper.BookingMapper;
import com.trvelplannerplatform.entity.Trip;
import com.trvelplannerplatform.entity.User;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class GetBookingService {

	private final BookingHelper bookingHelper;

	private final BookingMapper bookingMapper;

	public GetBookingResponse getBooking(Long bookingId) {

		log.info("Get Booking Request : {}", bookingId);

		// Fetch logged-in user
		User loggedInUser = bookingHelper.getLoggedInUser();

		// Fetch booking
		Booking booking = bookingHelper.getBooking(bookingId);

		// Fetch trip
		Trip trip = booking.getTrip();

		// Validate trip owner
		bookingHelper.validateTripOwner(loggedInUser, trip);

		// Validate booking belongs to trip
		bookingHelper.validateBookingBelongsToTrip(booking, trip);
		log.info("Booking fetched successfully : {}", bookingId);

		return bookingMapper.toGetResponse(booking);
	}

}
