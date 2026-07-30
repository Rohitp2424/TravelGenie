package com.tripvibe.controller;

import com.tripvibe.dto.response.DashboardStatsResponse;
import com.tripvibe.dto.response.UserResponse;
import com.tripvibe.service.AdminService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Admin dashboard: aggregate stats and user management.
 * All endpoints require ROLE_ADMIN (also enforced globally in SecurityConfig for /admin/**).
 */
@RestController
@RequestMapping("/admin")
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin Dashboard", description = "Dashboard statistics and user management (admin only)")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/dashboard/stats")
    @Operation(summary = "Get aggregate dashboard statistics")
    public ResponseEntity<DashboardStatsResponse> getDashboardStats() {
        return ResponseEntity.ok(adminService.getDashboardStats());
    }

    @GetMapping("/users")
    @Operation(summary = "List all registered users")
    public ResponseEntity<List<UserResponse>> getAllUsers() {
        return ResponseEntity.ok(adminService.getAllUsers());
    }

    @PutMapping("/users/{id}/disable")
    @Operation(summary = "Disable a user account")
    public ResponseEntity<Void> disableUser(@PathVariable Long id) {
        adminService.disableUser(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/users/{id}/enable")
    @Operation(summary = "Enable a user account")
    public ResponseEntity<Void> enableUser(@PathVariable Long id) {
        adminService.enableUser(id);
        return ResponseEntity.noContent().build();
    }
}
