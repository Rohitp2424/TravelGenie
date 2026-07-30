package com.tripvibe.mapper;

import com.tripvibe.dto.response.BookingResponse;
import com.tripvibe.entity.Booking;

public class BookingMapper {

    public static BookingResponse toResponse(Booking booking) {

        BookingResponse response = new BookingResponse();

        response.setId(booking.getId());

        response.setUserId(booking.getUser().getId());

        response.setCustomer(
    booking.getUser().getFullName()
);
if (booking.getTrip() != null && booking.getTrip().getDestination() != null) {
    response.setDestination(
        booking.getTrip().getDestination().getDestinationName()
    );
}

        response.setBookingType(
                booking.getBookingType()
        );

        response.setBookingStatus(
                booking.getBookingStatus()
        );

        response.setPaymentStatus(
                booking.getPaymentStatus()
        );

        response.setTotalAmount(
                booking.getTotalAmount()
        );

        response.setCreatedAt(
                booking.getCreatedAt()
        );

        return response;
    }

}
