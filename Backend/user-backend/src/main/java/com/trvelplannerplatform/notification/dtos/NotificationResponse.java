package com.trvelplannerplatform.notification.dtos;

import java.time.LocalDateTime;

import com.trvelplannerplatform.notification.enums.NotificationType;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class NotificationResponse {

	private Long notificationId;

    private String title;

    private String message;

    private NotificationType type;

    private Boolean isRead;

    private LocalDateTime createdAt;
}
