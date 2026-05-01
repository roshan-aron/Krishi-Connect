package com.example.krishiconnect;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

/**
 * KrishiConnectApplicationTests — Spring Context Test
 *
 * @SpringBootTest — loads the full Spring application context
 *   This verifies that:
 *     - All @Controller beans are created
 *     - All @Repository beans are wired
 *     - database connection is configured
 *     - application.properties is valid
 *
 * Run with: mvn test
 * Maven uses spring-boot-starter-test (pom.xml) which provides JUnit 5
 */
@SpringBootTest
class KrishiConnectApplicationTests {

    /**
     * contextLoads — verifies that the Spring context starts without errors
     * If any @Autowired dependency is missing or misconfigured, this test fails
     */
    @Test
    void contextLoads() {
        // If this test passes, the entire application context loaded correctly
        System.out.println("✓ Spring context loaded successfully");
    }
}
