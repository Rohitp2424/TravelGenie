package com.trvelplannerplatform.booking.dtos;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.trvelplannerplatform.booking.enums.BookingStatus;
import com.trvelplannerplatform.booking.enums.BookingType;

import lombok.Data;

@Data
public class UpdateBookingRequest {
	
	private BookingType bookingType;

    private String title;

    private String providerName;

    private String bookingReference;

    private LocalDate bookingDate;

    private LocalDate startDate;

    private LocalDate endDate;

    private BigDecimal amount;

    private String currency;

    private BookingStatus status;

    private String notes;

}
