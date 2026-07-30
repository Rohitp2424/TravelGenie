package com.tripvibe;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

/**
 * Verifies the full Spring application context loads successfully
 * (all beans wire up correctly) using the in-memory H2 profile.
 */
@SpringBootTest
@ActiveProfiles("h2")
class TripVibeApplicationTests {

    @Test
    void contextLoads() {
        // If the application context fails to start, this test fails.
    }
}
