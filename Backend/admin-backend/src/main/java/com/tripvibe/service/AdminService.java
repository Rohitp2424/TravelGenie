package com.tripvibe.service;

import com.tripvibe.dto.response.DashboardStatsResponse;
import com.tripvibe.dto.response.UserResponse;

import java.util.List;

public interface AdminService {
    DashboardStatsResponse getDashboardStats();
    List<UserResponse> getAllUsers();
    void disableUser(Long userId);
    void enableUser(Long userId);
}
