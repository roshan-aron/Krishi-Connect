package com.example.krishiconnect.repository;

import com.example.krishiconnect.model.User;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

/**
 * UserRepositoryTest — JPA Repository Layer Test
 *
 * @DataJpaTest — loads only JPA-related beans (not the full web context)
 *   Uses an in-memory H2 database for tests (no MySQL needed during test)
 *   Automatically rolls back all transactions after each test
 *
 * Tests verify that UserRepository methods work correctly:
 *   save()          → INSERT INTO users
 *   findAll()       → SELECT * FROM users
 *   findById()      → SELECT * FROM users WHERE id = ?
 *   findByPhone()   → SELECT * FROM users WHERE phone = ?
 *   existsByPhone() → SELECT COUNT(*) > 0 WHERE phone = ?
 *   deleteById()    → DELETE FROM users WHERE id = ?
 *
 * Run with: mvn test
 */
@DataJpaTest
class UserRepositoryTest {

    @Autowired
    private UserRepository userRepository;

    private User testUser;

    /**
     * @BeforeEach — runs before every test method
     * Creates a sample User and saves it to the test database
     */
    @BeforeEach
    void setUp() {
        // userRepository.save() → INSERT INTO users ...
        testUser = userRepository.save(new User(
                "Ramesh Kumar",
                "9876543210",
                "password123",
                User.Role.FARMER,
                "Nashik, Maharashtra"
        ));
    }

    /**
     * Test: save() and findAll()
     * Verifies: INSERT and SELECT * FROM users
     */
    @Test
    void testSaveAndFindAll() {
        // findAll() → SELECT * FROM users
        List<User> users = userRepository.findAll();

        assertFalse(users.isEmpty(), "User list should not be empty after save");
        assertEquals("Ramesh Kumar", users.get(0).getName());

        System.out.println("✓ testSaveAndFindAll passed — " + users.size() + " user(s) in DB");
    }

    /**
     * Test: findById()
     * Verifies: SELECT * FROM users WHERE id = ?
     */
    @Test
    void testFindById() {
        // findById() → SELECT * FROM users WHERE id = ?
        Optional<User> found = userRepository.findById(testUser.getId());

        assertTrue(found.isPresent(), "User should be found by ID");
        assertEquals("9876543210", found.get().getPhone());

        System.out.println("✓ testFindById passed — User: " + found.get());
    }

    /**
     * Test: findByPhone() — custom query method
     * Auto-generates: SELECT * FROM users WHERE phone = ?
     */
    @Test
    void testFindByPhone() {
        Optional<User> found = userRepository.findByPhone("9876543210");

        assertTrue(found.isPresent(), "User should be found by phone");
        assertEquals("Ramesh Kumar", found.get().getName());
        assertEquals(User.Role.FARMER, found.get().getRole());

        System.out.println("✓ testFindByPhone passed — Role: " + found.get().getRole());
    }

    /**
     * Test: existsByPhone() — auto-generates SELECT COUNT(*) > 0 WHERE phone = ?
     */
    @Test
    void testExistsByPhone() {
        assertTrue(userRepository.existsByPhone("9876543210"), "Phone should exist");
        assertFalse(userRepository.existsByPhone("0000000000"), "Random phone should not exist");

        System.out.println("✓ testExistsByPhone passed");
    }

    /**
     * Test: deleteById()
     * Verifies: DELETE FROM users WHERE id = ?
     */
    @Test
    void testDeleteById() {
        Long id = testUser.getId();
        // deleteById() → DELETE FROM users WHERE id = ?
        userRepository.deleteById(id);

        Optional<User> deleted = userRepository.findById(id);
        assertFalse(deleted.isPresent(), "User should be deleted");

        System.out.println("✓ testDeleteById passed — user ID " + id + " successfully deleted");
    }

    /**
     * Test: BUYER role registration flow
     */
    @Test
    void testSaveBuyerUser() {
        User buyer = userRepository.save(new User(
                "Anil Sharma",
                "8765432109",
                "pass456",
                User.Role.BUYER,
                "Mumbai, Maharashtra"
        ));

        assertNotNull(buyer.getId(), "Buyer should have an auto-generated ID");
        assertEquals(User.Role.BUYER, buyer.getRole());

        System.out.println("✓ testSaveBuyerUser passed — Buyer ID: " + buyer.getId());
    }
}
