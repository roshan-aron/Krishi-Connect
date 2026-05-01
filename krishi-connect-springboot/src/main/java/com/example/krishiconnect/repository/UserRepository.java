package com.example.krishiconnect.repository;

import com.example.krishiconnect.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * UserRepository — Repository Layer
 *
 * By extending JpaRepository<User, Long>, Spring Data JPA
 * automatically provides (via Maven dependency spring-boot-starter-data-jpa):
 *
 *   save(user)          → INSERT or UPDATE a user in MySQL
 *   findAll()           → SELECT * FROM users
 *   findById(id)        → SELECT * FROM users WHERE id = ?
 *   deleteById(id)      → DELETE FROM users WHERE id = ?
 *   count()             → SELECT COUNT(*) FROM users
 *   existsById(id)      → check if a user exists
 *
 * Custom query methods below are auto-implemented by Spring
 * by parsing the method name — no SQL code needed!
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * findByPhone — auto-generates:
     *   SELECT * FROM users WHERE phone = ?
     *
     * Used by AuthController to look up a user during login
     */
    Optional<User> findByPhone(String phone);

    /**
     * existsByPhone — auto-generates:
     *   SELECT COUNT(*) > 0 FROM users WHERE phone = ?
     *
     * Used during registration to prevent duplicate accounts
     */
    boolean existsByPhone(String phone);
}
