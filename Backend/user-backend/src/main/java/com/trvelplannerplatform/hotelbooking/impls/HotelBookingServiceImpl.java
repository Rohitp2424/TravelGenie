package com.trvelplannerplatform.hotelbooking.impls;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import com.trvelplannerplatform.booking.entity.Booking;
import com.trvelplannerplatform.booking.enums.BookingStatus;
import com.trvelplannerplatform.booking.enums.BookingType;
import com.trvelplannerplatform.booking.interfaces.BookingRepository;
import com.trvelplannerplatform.entity.Trip;
import com.trvelplannerplatform.enums.ErrorCodeEnum;
import com.trvelplannerplatform.exception.UserValidationException;
import com.trvelplannerplatform.hotelbooking.dtos.HotelBookingRequest;
import com.trvelplannerplatform.hotelbooking.dtos.HotelBookingResponse;
import com.trvelplannerplatform.hotelbooking.dtos.HotelBookingService;
import com.trvelplannerplatform.notification.dtos.NotificationRequest;
import com.trvelplannerplatform.notification.enums.NotificationType;
import com.trvelplannerplatform.notification.interfaces.NotificationService;
import com.trvelplannerplatform.trip.interfaces.TripRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class HotelBookingServiceImpl implements HotelBookingService {

    private final BookingRepository bookingRepository;
    private final TripRepository tripRepository;
    private final NotificationService notificationService;

    @Override
    public HotelBookingResponse bookHotel(
            HotelBookingRequest request) {

        log.info("Hotel booking initiated for hotel: {}", request.getHotelName());

        try {

            log.info("Fetching trip with id: {}", request.getTripId());

            Trip trip = tripRepository.findById(request.getTripId())
                    .orElseThrow(() -> {

                        log.error("Trip not found with id: {}", request.getTripId());

                        return new UserValidationException(
                                ErrorCodeEnum.TRIP_NOT_FOUND.getCode(),
                                ErrorCodeEnum.TRIP_NOT_FOUND.getMessage(),
                                HttpStatus.NOT_FOUND);
                    });

            Booking booking = new Booking();

            booking.setTrip(trip);

            booking.setBookingType(BookingType.HOTEL);

            booking.setTitle(request.getHotelName());

            booking.setProviderName("Geoapify");

            booking.setBookingReference(UUID.randomUUID().toString());

            booking.setBookingDate(LocalDate.now());

            booking.setStartDate(LocalDate.now());

            booking.setEndDate(LocalDate.now());

            booking.setAmount(BigDecimal.ZERO);

            booking.setCurrency("INR");

            booking.setStatus(BookingStatus.CONFIRMED);

            booking.setNotes(
                    "Address : " + request.getAddress()
                    + "\nStars : " + request.getStars()
                    + "\nPhone : " + request.getPhone()
                    + "\nWebsite : " + request.getWebsite());

            log.info("Saving hotel booking...");

            Booking savedBooking = bookingRepository.save(booking);

            log.info("Hotel booking saved successfully. Booking Id: {}",
                    savedBooking.getId());

            log.info("Creating notification for hotel booking.");

            NotificationRequest notification = NotificationRequest.builder()
                    .title("Hotel Booking Confirmed")
                    .message(request.getHotelName() + " has been booked successfully.")
                    .type(NotificationType.HOTEL_BOOKING)
                    .build();

            notificationService.createNotification(notification);

            log.info("Notification created successfully.");

            return HotelBookingResponse.builder()
                    .bookingId(savedBooking.getId())
                    .bookingReference(savedBooking.getBookingReference())
                    .message("Hotel booked successfully")
                    .build();

        } catch (UserValidationException ex) {

            log.error("Resource not found while booking hotel.", ex);

            throw ex;

        } catch (Exception ex) {

            log.error("Unexpected error occurred while booking hotel.", ex);

            throw new UserValidationException(
                    ErrorCodeEnum.HOTEL_BOOKING_FAILED.getCode(),
                    ErrorCodeEnum.HOTEL_BOOKING_FAILED.getMessage(),
                    HttpStatus.FORBIDDEN);
        }
    }
}