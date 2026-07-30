package com.tripvibe.service.impl;

import com.tripvibe.dto.response.DashboardStatsResponse;
import com.tripvibe.dto.response.UserResponse;
import com.tripvibe.entity.User;
import com.tripvibe.enums.BookingStatus;
import com.tripvibe.exception.ResourceNotFoundException;
import com.tripvibe.mapper.UserMapper;
import com.tripvibe.repository.*;
import com.tripvibe.service.AdminService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AdminServiceImpl implements AdminService {

    private final UserRepository userRepository;
    private final DestinationRepository destinationRepository;
    private final TripRepository tripRepository;
    private final BookingRepository bookingRepository;
    private final ReviewRepository reviewRepository;

    public AdminServiceImpl(UserRepository userRepository, DestinationRepository destinationRepository,
                             TripRepository tripRepository, BookingRepository bookingRepository,
                             ReviewRepository reviewRepository) {
        this.userRepository = userRepository;
        this.destinationRepository = destinationRepository;
        this.tripRepository = tripRepository;
        this.bookingRepository = bookingRepository;
        this.reviewRepository = reviewRepository;
    }

    @Override
    public DashboardStatsResponse getDashboardStats() {
        DashboardStatsResponse stats = new DashboardStatsResponse();
        stats.setTotalUsers(userRepository.count());
        stats.setTotalDestinations(destinationRepository.count());
        stats.setTotalTrips(tripRepository.count());
        stats.setTotalBookings(bookingRepository.count());
        stats.setTotalReviews(reviewRepository.count());
        stats.setPendingBookings(bookingRepository.findAll().stream()
                .filter(b -> b.getBookingStatus() == BookingStatus.PENDING).count());
        stats.setConfirmedBookings(bookingRepository.findAll().stream()
                .filter(b -> b.getBookingStatus() == BookingStatus.CONFIRMED).count());
        return stats;
    }

    @Override
    public List<UserResponse> getAllUsers() {
        return userRepository.findAll().stream().map(UserMapper::toResponse).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void disableUser(Long userId) {
        User user = findUser(userId);
        user.setEnabled(false);
        userRepository.save(user);
    }

    @Override
    @Transactional
    public void enableUser(Long userId) {
        User user = findUser(userId);
        user.setEnabled(true);
        userRepository.save(user);
    }

    private User findUser(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
    }
}
