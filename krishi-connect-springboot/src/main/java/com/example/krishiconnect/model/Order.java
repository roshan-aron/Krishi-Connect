package com.example.krishiconnect.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * Order — Model Class (represents the 'orders' table in MySQL)
 *
 * Relationships:
 *   @ManyToOne buyer  → many orders can be placed by the same buyer
 *   @ManyToOne product → many orders can be for the same product
 *
 * Both create foreign key columns in the orders table:
 *   buyer_id   → references users(id)
 *   product_id → references products(id)
 */
@Entity
@Table(name = "orders")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * The buyer who placed this order
     * Creates a buyer_id foreign key → users(id)
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "buyer_id", nullable = false)
    private User buyer;

    /**
     * The product purchased in this order
     * Creates a product_id foreign key → products(id)
     */
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @Column(nullable = false)
    private Integer quantity;

    @Column(nullable = false)
    private Double totalAmount;

    /**
     * Order status lifecycle:
     *   PENDING → CONFIRMED → DELIVERED
     */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    public enum Status {
        PENDING, CONFIRMED, DELIVERED
    }

    // ===== Lifecycle =====
    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
        if (this.status == null) this.status = Status.PENDING;
    }

    // ===== Constructors =====
    public Order() {}

    public Order(User buyer, Product product, Integer quantity) {
        this.buyer = buyer;
        this.product = product;
        this.quantity = quantity;
        this.totalAmount = product.getPrice() * quantity;
        this.status = Status.PENDING;
        this.createdAt = LocalDateTime.now();
    }

    // ===== Getters & Setters =====
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getBuyer() { return buyer; }
    public void setBuyer(User buyer) { this.buyer = buyer; }

    public Product getProduct() { return product; }
    public void setProduct(Product product) { this.product = product; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }

    public Double getTotalAmount() { return totalAmount; }
    public void setTotalAmount(Double totalAmount) { this.totalAmount = totalAmount; }

    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
