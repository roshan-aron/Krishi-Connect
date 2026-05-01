package com.example.krishiconnect.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * User — Model Class (represents the 'users' table in MySQL)
 *
 * JPA Annotations used:
 *   @Entity           — marks this class as a database table
 *   @Table            — specifies the table name in MySQL
 *   @Id               — marks the primary key field
 *   @GeneratedValue   — auto-increments the id (like AUTO_INCREMENT in SQL)
 *   @Column           — maps a field to a specific column name
 *   @Enumerated       — stores an enum as a String in the database
 *
 * Spring Data JPA (via UserRepository) will automatically generate:
 *   save(), findAll(), findById(), deleteById()
 */
@Entity
@Table(name = "users")
public class User {

    // ===== Primary Key =====
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ===== User Fields =====
    @NotBlank(message = "Name is required")
    @Column(nullable = false)
    private String name;

    @NotBlank(message = "Phone number is required")
    @Size(min = 10, max = 10, message = "Phone must be 10 digits")
    @Column(nullable = false, unique = true)
    private String phone;

    @NotBlank(message = "Password is required")
    @Column(nullable = false)
    private String password;

    /**
     * Role — determines access level:
     *   FARMER → can add products, view their dashboard
     *   BUYER  → can browse products, place orders
     */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    @Column
    private String location;

    // ===== Role Enum =====
    public enum Role {
        FARMER, BUYER
    }

    // ===== Constructors =====
    public User() {}

    public User(String name, String phone, String password, Role role, String location) {
        this.name = name;
        this.phone = phone;
        this.password = password;
        this.role = role;
        this.location = location;
    }

    // ===== Getters & Setters =====
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    @Override
    public String toString() {
        return "User{id=" + id + ", name='" + name + "', phone='" + phone + "', role=" + role + "}";
    }
}
