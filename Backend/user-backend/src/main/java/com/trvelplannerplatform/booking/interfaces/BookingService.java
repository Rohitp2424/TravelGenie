package com.trvelplannerplatform.booking.interfaces;

import com.trvelplannerplatform.booking.dtos.CreateBookingRequest;
import com.trvelplannerplatform.booking.dtos.CreateBookingResponse;
import com.trvelplannerplatform.booking.dtos.DeleteBookingResponse;
import com.trvelplannerplatform.booking.dtos.GetAllBookingsResponse;
import com.trvelplannerplatform.booking.dtos.GetBookingResponse;
import com.trvelplannerplatform.booking.dtos.UpdateBookingRequest;
import com.trvelplannerplatform.booking.dtos.UpdateBookingResponse;

public interface BookingService {
	
	public CreateBookingResponse createBooking(CreateBookingRequest request);

	public GetBookingResponse getBooking(Long bookingId);

	public GetAllBookingsResponse getAllBookings(Long tripId);

	public UpdateBookingResponse updateBooking(Long bookingId,
                                        UpdateBookingRequest request);

	public DeleteBookingResponse deleteBooking(Long bookingId);


}
