package com.tripvibe.util;

import com.tripvibe.security.service.UserPrincipal;
import org.springframework.security.core.context.SecurityContextHolder;

/**
 * Small helper to read the currently authenticated user's id from the
 * SecurityContext inside controllers, without repeating the same cast everywhere.
 */
public class SecurityUtils {

    private SecurityUtils() {
    }

    public static Long getCurrentUserId() {
        UserPrincipal principal = (UserPrincipal) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();
        return principal.getId();
    }
}
