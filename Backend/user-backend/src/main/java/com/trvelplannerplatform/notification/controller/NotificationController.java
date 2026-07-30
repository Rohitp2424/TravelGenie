package com.trvelplannerplatform.notification.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.trvelplannerplatform.notification.dtos.NotificationRequest;
import com.trvelplannerplatform.notification.dtos.NotificationResponse;
import com.trvelplannerplatform.notification.dtos.NotificationSummaryResponse;
import com.trvelplannerplatform.notification.interfaces.NotificationService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@RestController
@RequestMapping("/api/user/v1/notifications")
@RequiredArgsConstructor
@Slf4j
public class NotificationController {
	
	private final NotificationService notificationService;
	
	@PostMapping
    public ResponseEntity<NotificationResponse> createNotification(
            @Valid @RequestBody NotificationRequest request) {

        log.info("Create Notification API Hit");

        return ResponseEntity.ok(
                notificationService.createNotification(request));
    }
	
    @GetMapping
    public ResponseEntity<List<NotificationResponse>> getMyNotifications() {

        log.info("Get My Notifications API Hit");

        return ResponseEntity.ok(
                notificationService.getMyNotifications());
    }
    
    @GetMapping("/summary")
    public ResponseEntity<NotificationSummaryResponse> getNotificationSummary() {

        log.info("Get Notification Summary API Hit");

        return ResponseEntity.ok(
                notificationService.getNotificationSummary());
    }
    
    @GetMapping("/unread")
    public ResponseEntity<List<NotificationResponse>> getUnreadNotifications() {

        log.info("Get Unread Notifications API Hit");

        return ResponseEntity.ok(
                notificationService.getUnreadNotifications());
    }

    
    @PutMapping("/{notificationId}/read")
    public ResponseEntity<String> markAsRead(
            @PathVariable Long notificationId) {

        log.info("Mark Notification As Read API Hit : {}", notificationId);

        notificationService.markAsRead(notificationId);

        return ResponseEntity.ok("Notification marked as read successfully.");
    }
    
    @DeleteMapping("/{notificationId}")
    public ResponseEntity<String> deleteNotification(
            @PathVariable Long notificationId) {

        log.info("Delete Notification API Hit : {}", notificationId);

        notificationService.deleteNotification(notificationId);

        return ResponseEntity.ok("Notification deleted successfully.");
    }
    
    

}
