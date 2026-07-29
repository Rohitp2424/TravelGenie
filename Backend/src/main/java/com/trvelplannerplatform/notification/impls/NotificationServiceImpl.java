package com.trvelplannerplatform.notification.impls;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import com.trvelplannerplatform.booking.helper.BookingHelper;
import com.trvelplannerplatform.entity.User;
import com.trvelplannerplatform.enums.ErrorCodeEnum;
import com.trvelplannerplatform.exception.UserValidationException;
import com.trvelplannerplatform.notification.dtos.NotificationRequest;
import com.trvelplannerplatform.notification.dtos.NotificationResponse;
import com.trvelplannerplatform.notification.dtos.NotificationSummaryResponse;
import com.trvelplannerplatform.notification.entity.Notification;
import com.trvelplannerplatform.notification.interfaces.NotificationRepository;
import com.trvelplannerplatform.notification.interfaces.NotificationService;
import com.trvelplannerplatform.notification.mapper.NotificationMapper;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class NotificationServiceImpl implements  NotificationService {

	private final NotificationRepository notificationRepository;
    private final NotificationMapper notificationMapper;
    private final BookingHelper bookingHelper;
	
	@Override
	public NotificationResponse createNotification(NotificationRequest request) {
		
		log.info("Creating notification.");

        User user = bookingHelper.getLoggedInUser();

        Notification notification =
                notificationMapper.toEntity(request);

        notification.setUser(user);

        Notification savedNotification =
                notificationRepository.save(notification);

        log.info("Notification created successfully with id {}",
                savedNotification.getId());

        return notificationMapper.toResponse(savedNotification);
	}

	@Override
	public List<NotificationResponse> getMyNotifications() {
		 log.info("Fetching notifications.");

	        User user = bookingHelper.getLoggedInUser();

	        List<Notification> notifications =
	                notificationRepository.findByUserOrderByCreatedAtDesc(user);

	        log.info("Found {} notifications.",
	                notifications.size());

	        return notifications.stream()
	                .map(notificationMapper::toResponse)
	                .toList();
		
	}

	@Override
	public List<NotificationResponse> getUnreadNotifications() {
		log.info("Fetching unread notifications.");

        User user = bookingHelper.getLoggedInUser();

        List<Notification> notifications =
                notificationRepository
                        .findByUserAndIsReadFalseOrderByCreatedAtDesc(user);

        log.info("Found {} unread notifications.",
                notifications.size());

        return notifications.stream()
                .map(notificationMapper::toResponse)
                .toList();
		
	}

	@Override
	public NotificationSummaryResponse getNotificationSummary() {
		log.info("Fetching notification summary.");

        User user = bookingHelper.getLoggedInUser();

        long unread =
                notificationRepository.countByUserAndIsReadFalse(user);

        long total =
                notificationRepository.countByUser(user);

        return NotificationSummaryResponse.builder()
                .totalNotifications(total)
                .unreadNotifications(unread)
                .build();
	}

	@Override
	public void markAsRead(Long notificationId) {
		log.info("Marking notification {} as read.", notificationId);

        Notification notification =
                notificationRepository.findById(notificationId)
                        .orElseThrow(() -> {

                            log.error("Notification not found : {}", notificationId);

                            return new UserValidationException(
                                    ErrorCodeEnum.NOTIFICATION_NOT_FOUND.getCode(),
                                    ErrorCodeEnum.NOTIFICATION_NOT_FOUND.getMessage(),
                                    HttpStatus.NOT_FOUND);
                        });

        notification.setIsRead(true);

        notificationRepository.save(notification);

        log.info("Notification marked as read.");
		
	}

	@Override
	public void deleteNotification(Long notificationId) {
		log.info("Deleting notification {}.", notificationId);

        Notification notification =
                notificationRepository.findById(notificationId)
                        .orElseThrow(() -> {

                            log.error("Notification not found : {}", notificationId);

                            return new UserValidationException(
                                    ErrorCodeEnum.NOTIFICATION_NOT_FOUND.getCode(),
                                    ErrorCodeEnum.NOTIFICATION_NOT_FOUND.getMessage(),
                                    HttpStatus.NOT_FOUND);
                        });

        notificationRepository.delete(notification);

        log.info("Notification deleted successfully.");
    }
		
	

}
