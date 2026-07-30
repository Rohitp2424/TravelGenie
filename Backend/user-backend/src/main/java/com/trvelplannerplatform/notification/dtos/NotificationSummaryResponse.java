package com.trvelplannerplatform.notification.dtos;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class NotificationSummaryResponse {
	
	private Long totalNotifications;

    private Long unreadNotifications;


}
