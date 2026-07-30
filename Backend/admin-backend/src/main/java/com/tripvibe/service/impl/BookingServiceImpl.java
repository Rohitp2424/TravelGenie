package com.tripvibe.service.impl;

import com.tripvibe.dto.request.BookingRequest;
import com.tripvibe.dto.response.BookingResponse;
import com.tripvibe.entity.*;
import com.tripvibe.enums.BookingStatus;
import com.tripvibe.enums.NotificationType;
import com.tripvibe.enums.PaymentStatus;
import com.tripvibe.exception.ResourceNotFoundException;
import com.tripvibe.exception.UnauthorizedException;
import com.tripvibe.mapper.BookingMapper;
import com.tripvibe.repository.*;
import com.tripvibe.service.BookingService;
import com.tripvibe.service.NotificationService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final TripRepository tripRepository;
    private final FlightRepository flightRepository;
    private final HotelRepository hotelRepository;
    private final NotificationService notificationService;

    public BookingServiceImpl(BookingRepository bookingRepository, UserRepository userRepository,
                               TripRepository tripRepository, FlightRepository flightRepository,
                               HotelRepository hotelRepository, NotificationService notificationService) {
        this.bookingRepository = bookingRepository;
        this.userRepository = userRepository;
        this.tripRepository = tripRepository;
        this.flightRepository = flightRepository;
        this.hotelRepository = hotelRepository;
        this.notificationService = notificationService;
    }

    @Override
    @Transactional
    public BookingResponse create(Long userId, BookingRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Booking booking = new Booking();
        booking.setUser(user);
        booking.setBookingType(request.getBookingType());
        booking.setTotalAmount(request.getTotalAmount());
        booking.setBookingStatus(BookingStatus.PENDING);
        booking.setPaymentStatus(PaymentStatus.PENDING);

        if (request.getTripId() != null) {
            Trip trip = tripRepository.findById(request.getTripId())
                    .orElseThrow(() -> new ResourceNotFoundException("Trip", "id", request.getTripId()));
            booking.setTrip(trip);
        }
        if (request.getFlightId() != null) {
            Flight flight = flightRepository.findById(request.getFlightId())
                    .orElseThrow(() -> new ResourceNotFoundException("Flight", "id", request.getFlightId()));
            booking.setFlight(flight);
        }
        if (request.getHotelId() != null) {
            Hotel hotel = hotelRepository.findById(request.getHotelId())
                    .orElseThrow(() -> new ResourceNotFoundException("Hotel", "id", request.getHotelId()));
            booking.setHotel(hotel);
        }

        bookingRepository.save(booking);

        notificationService.createNotification(userId, "Booking Created",
                "Your " + request.getBookingType().name().toLowerCase() + " booking has been created and is pending confirmation.",
                NotificationType.BOOKING);

        return BookingMapper.toResponse(booking);
    }

    @Override
    public BookingResponse getById(Long userId, Long bookingId) {
        return BookingMapper.toResponse(findOwnedBooking(userId, bookingId));
    }

    @Override
    public List<BookingResponse> getMyBookings(Long userId) {
        return bookingRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(BookingMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public BookingResponse cancel(Long userId, Long bookingId) {
        Booking booking = findOwnedBooking(userId, bookingId);
        booking.setBookingStatus(BookingStatus.CANCELLED);
        booking.setCancelledAt(java.time.LocalDateTime.now());
        if (booking.getPaymentStatus() == PaymentStatus.PAID) {
            booking.setPaymentStatus(PaymentStatus.REFUNDED);
        }
        bookingRepository.save(booking);

        notificationService.createNotification(userId, "Booking Cancelled",
                "Your booking #" + booking.getId() + " has been cancelled.", NotificationType.BOOKING);

        return BookingMapper.toResponse(booking);
    }

    @Override
    @Transactional
    public BookingResponse confirmPayment(Long userId, Long bookingId) {
        Booking booking = findOwnedBooking(userId, bookingId);
        booking.setPaymentStatus(PaymentStatus.PAID);
        booking.setBookingStatus(BookingStatus.CONFIRMED);
        bookingRepository.save(booking);

        notificationService.createNotification(userId, "Booking Confirmed",
                "Payment received. Your booking #" + booking.getId() + " is now confirmed.", NotificationType.BOOKING);

        return BookingMapper.toResponse(booking);
    }
    @Override
public List<BookingResponse> getAllBookings() {

    return bookingRepository.findAll()
            .stream()
            .map(BookingMapper::toResponse)
            .collect(Collectors.toList());

}

    private Booking findOwnedBooking(Long userId, Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking", "id", bookingId));
        if (!booking.getUser().getId().equals(userId)) {
            throw new UnauthorizedException("You do not have permission to access this booking");
        }
        return booking;
    }
}
