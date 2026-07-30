package com.tripvibe.dto.request;

import com.tripvibe.enums.BookingType;
import jakarta.validation.constraints.NotNull;
import com.tripvibe.dto.request.BookingRequest;
import java.math.BigDecimal;

public class BookingRequest {

    @NotNull(message = "Booking type is required")
    private BookingType bookingType;

    private Long tripId;

    private Long flightId;

    private Long hotelId;

    @NotNull(message = "Total amount is required")
    private BigDecimal totalAmount;

    public BookingType getBookingType() {
        return bookingType;
    }

    public void setBookingType(BookingType bookingType) {
        this.bookingType = bookingType;
    }

    public Long getTripId() {
        return tripId;
    }

    public void setTripId(Long tripId) {
        this.tripId = tripId;
    }

    public Long getFlightId() {
        return flightId;
    }

    public void setFlightId(Long flightId) {
        this.flightId = flightId;
    }

    public Long getHotelId() {
        return hotelId;
    }

    public void setHotelId(Long hotelId) {
        this.hotelId = hotelId;
    }

    public BigDecimal getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(BigDecimal totalAmount) {
        this.totalAmount = totalAmount;
    }
}
