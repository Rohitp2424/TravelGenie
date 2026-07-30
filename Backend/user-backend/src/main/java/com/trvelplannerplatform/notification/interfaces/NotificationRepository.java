package com.trvelplannerplatform.notification.interfaces;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.trvelplannerplatform.entity.User;
import com.trvelplannerplatform.notification.entity.Notification;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
	
	  /**
     * Get all notifications of a user ordered by latest first.
     */
    public List<Notification> findByUserOrderByCreatedAtDesc(User user);

    /**
     * Get unread notifications of a user.
     */
    public List<Notification> findByUserAndIsReadFalseOrderByCreatedAtDesc(User user);

    /**
     * Count unread notifications.
     */
    public long countByUserAndIsReadFalse(User user);

	public long countByUser(User user);

}
