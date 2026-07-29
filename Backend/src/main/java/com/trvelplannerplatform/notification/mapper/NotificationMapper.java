package com.trvelplannerplatform.notification.mapper;

import org.springframework.stereotype.Component;

import com.trvelplannerplatform.notification.dtos.NotificationRequest;
import com.trvelplannerplatform.notification.dtos.NotificationResponse;
import com.trvelplannerplatform.notification.entity.Notification;

import lombok.extern.slf4j.Slf4j;

@Component
@Slf4j
public class NotificationMapper {
	
	 /**
     * Convert NotificationRequest to Notification Entity
     */
    public Notification toEntity(NotificationRequest request) {

        log.debug("Mapping NotificationRequest to Notification Entity");

        if (request == null) {
            log.error("NotificationRequest is null.");
            throw new IllegalArgumentException("NotificationRequest cannot be null");
        }

        Notification notification = new Notification();

        notification.setTitle(request.getTitle());
        notification.setMessage(request.getMessage());
        notification.setType(request.getType());

        return notification;
    }
    
    /**
     * Convert Notification Entity to NotificationResponse
     */
    public NotificationResponse toResponse(Notification notification) {

        log.debug("Mapping Notification Entity to NotificationResponse");

        if (notification == null) {
            log.error("Notification entity is null.");
            throw new IllegalArgumentException("Notification cannot be null");
        }

        return NotificationResponse.builder()
                .notificationId(notification.getId())
                .title(notification.getTitle())
                .message(notification.getMessage())
                .type(notification.getType())
                .isRead(notification.getIsRead())
                .createdAt(notification.getCreatedAt())
                .build();
    }

}
