package com.tripvibe.service;

import com.tripvibe.dto.request.TripRequest;
import com.tripvibe.dto.response.TripResponse;
import com.tripvibe.entity.Trip;
import com.tripvibe.entity.User;
import com.tripvibe.enums.TripType;
import com.tripvibe.exception.BadRequestException;
import com.tripvibe.exception.UnauthorizedException;
import com.tripvibe.repository.DestinationRepository;
import com.tripvibe.repository.TripRepository;
import com.tripvibe.repository.UserRepository;
import com.tripvibe.service.impl.TripServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class TripServiceImplTest {

    @Mock
    private TripRepository tripRepository;

    @Mock
    private UserRepository userRepository;

    @Mock
    private DestinationRepository destinationRepository;

    private TripService tripService;

    @BeforeEach
    void setUp() {
        tripService = new TripServiceImpl(tripRepository, userRepository, destinationRepository);
    }

    @Test
    void create_shouldThrowBadRequest_whenEndDateBeforeStartDate() {
        TripRequest request = new TripRequest();
        request.setTripName("Bali Getaway");
        request.setStartDate(LocalDate.of(2026, 8, 10));
        request.setEndDate(LocalDate.of(2026, 8, 1));
        request.setTripType(TripType.COUPLE);
        request.setBudget(BigDecimal.valueOf(2000));

        assertThrows(BadRequestException.class, () -> tripService.create(1L, request));
        verify(tripRepository, never()).save(any());
    }

    @Test
    void getById_shouldThrowUnauthorized_whenTripBelongsToAnotherUser() {
        User owner = new User();
        owner.setId(99L);

        Trip trip = new Trip();
        trip.setId(5L);
        trip.setUser(owner);

        when(tripRepository.findById(5L)).thenReturn(Optional.of(trip));

        assertThrows(UnauthorizedException.class, () -> tripService.getById(1L, 5L));
    }

    @Test
    void create_shouldSucceed_withValidDates() {
        User user = new User();
        user.setId(1L);

        TripRequest request = new TripRequest();
        request.setTripName("Bali Getaway");
        request.setStartDate(LocalDate.of(2026, 8, 1));
        request.setEndDate(LocalDate.of(2026, 8, 10));
        request.setTripType(TripType.COUPLE);
        request.setBudget(BigDecimal.valueOf(2000));

        when(userRepository.findById(1L)).thenReturn(Optional.of(user));

        TripResponse response = tripService.create(1L, request);

        assertNotNull(response);
        assertEquals("Bali Getaway", response.getTripName());
        verify(tripRepository, times(1)).save(any(Trip.class));
    }
}
