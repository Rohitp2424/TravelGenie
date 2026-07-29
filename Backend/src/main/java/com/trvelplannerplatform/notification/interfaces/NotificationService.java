package com.trvelplannerplatform.notification.interfaces;

import java.util.List;

import com.trvelplannerplatform.notification.dtos.NotificationRequest;
import com.trvelplannerplatform.notification.dtos.NotificationResponse;
import com.trvelplannerplatform.notification.dtos.NotificationSummaryResponse;

public interface NotificationService {

	NotificationResponse createNotification(NotificationRequest request);

	List<NotificationResponse> getMyNotifications();

	List<NotificationResponse> getUnreadNotifications();

	NotificationSummaryResponse getNotificationSummary();

	void markAsRead(Long notificationId);

	void deleteNotification(Long notificationId);


}
