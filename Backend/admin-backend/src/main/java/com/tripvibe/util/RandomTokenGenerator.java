package com.tripvibe.util;

import java.security.SecureRandom;
import java.util.Base64;

/**
 * Generates cryptographically-safe random tokens for email verification
 * and password reset flows.
 */
public class RandomTokenGenerator {

    private static final SecureRandom SECURE_RANDOM = new SecureRandom();

    private RandomTokenGenerator() {
    }

    public static String generate() {
        byte[] randomBytes = new byte[32];
        SECURE_RANDOM.nextBytes(randomBytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(randomBytes);
    }
}
