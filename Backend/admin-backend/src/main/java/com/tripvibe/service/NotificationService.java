package com.tripvibe.service;

import com.tripvibe.dto.response.NotificationResponse;

import java.util.List;

public interface NotificationService {
    List<NotificationResponse> getMyNotifications(Long userId);
    NotificationResponse markAsRead(Long userId, Long notificationId);
    long getUnreadCount(Long userId);
    void delete(Long userId, Long notificationId);
    void createNotification(Long userId, String title, String message, com.tripvibe.enums.NotificationType type);
}
