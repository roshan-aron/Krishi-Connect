package com.example.krishiconnect;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.boot.web.servlet.support.SpringBootServletInitializer;

/**
 * KrishiConnectApplication — Spring Boot Entry Point
 *
 * Extends SpringBootServletInitializer because we use WAR packaging
 * with JSP. This allows the app to be deployed on an external Tomcat
 * server AND also run via: mvn spring-boot:run (embedded Tomcat).
 *
 * @SpringBootApplication = @Configuration + @EnableAutoConfiguration + @ComponentScan
 * It auto-scans all sub-packages for:
 *   @Controller   → controller package
 *   @Repository   → repository package
 *   @Entity       → model package
 *
 * Maven usage:
 *   mvn spring-boot:run   → start app on http://localhost:8080
 *   mvn package           → build krishiconnect-1.0.0.war
 *   mvn test              → run JUnit tests in src/test/java/
 */
@SpringBootApplication
public class KrishiConnectApplication extends SpringBootServletInitializer {

    /**
     * configure() — tells Tomcat how to build the app when deployed as WAR
     * Called automatically by the Servlet container during WAR deployment
     */
    @Override
    protected SpringApplicationBuilder configure(SpringApplicationBuilder builder) {
        return builder.sources(KrishiConnectApplication.class);
    }

    public static void main(String[] args) {
        SpringApplication.run(KrishiConnectApplication.class, args);
        System.out.println("\n==========================================");
        System.out.println("  Krishi Connect is running!");
        System.out.println("  Open: http://localhost:8080");
        System.out.println("  Views: src/main/webapp/WEB-INF/views/*.jsp");
        System.out.println("==========================================\n");
    }
}
