package com.tripvibe.controller;

import com.tripvibe.dto.request.BookingRequest;
import com.tripvibe.dto.response.BookingResponse;
import com.tripvibe.service.BookingService;
import com.tripvibe.util.SecurityUtils;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.access.prepost.PreAuthorize;

import org.springframework.web.bind.annotation.*;

import java.util.List;


/**
 * Booking endpoints covering flight, hotel and trip bookings, payment
 * confirmation, cancellation and booking history for the current user.
 */
@RestController
@RequestMapping("/bookings")
@Tag(name = "Bookings", description = "Create, view, confirm and cancel bookings")
public class BookingController {


    private final BookingService bookingService;


    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }



    @PostMapping
    @Operation(summary = "Create a new booking (flight, hotel or trip)")
    public ResponseEntity<BookingResponse> create(
            @Valid @RequestBody BookingRequest request) {

        BookingResponse response =
                bookingService.create(
                        SecurityUtils.getCurrentUserId(),
                        request
                );

        return new ResponseEntity<>(
                response,
                HttpStatus.CREATED
        );
    }



    // ==============================
    // ADMIN - GET ALL BOOKINGS
    // ==============================
    @GetMapping("/admin/all")
    @Operation(summary = "Get all bookings for admin dashboard")
    public ResponseEntity<List<BookingResponse>> getAllBookings() {

        return ResponseEntity.ok(
                bookingService.getAllBookings()
        );
    }



    @GetMapping("/{id}")
    @Operation(summary = "Get a booking by id")
    public ResponseEntity<BookingResponse> getById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                bookingService.getById(
                        SecurityUtils.getCurrentUserId(),
                        id
                )
        );
    }



    @GetMapping("/history")
    @Operation(summary = "Get the current user's booking history")
    public ResponseEntity<List<BookingResponse>> getMyBookings() {

        return ResponseEntity.ok(
                bookingService.getMyBookings(
                        SecurityUtils.getCurrentUserId()
                )
        );
    }



    @PutMapping("/{id}/cancel")
    @Operation(summary = "Cancel a booking")
    public ResponseEntity<BookingResponse> cancel(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                bookingService.cancel(
                        SecurityUtils.getCurrentUserId(),
                        id
                )
        );
    }



    @PutMapping("/{id}/confirm-payment")
    @Operation(summary = "Confirm payment for a booking (marks it PAID and CONFIRMED)")
    public ResponseEntity<BookingResponse> confirmPayment(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                bookingService.confirmPayment(
                        SecurityUtils.getCurrentUserId(),
                        id
                )
        );
    }

}