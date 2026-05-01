package com.example.krishiconnect.repository;

import com.example.krishiconnect.model.Order;
import com.example.krishiconnect.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * OrderRepository — Repository Layer
 *
 * Extends JpaRepository<Order, Long> providing:
 *   save(order)        → INSERT INTO orders ...
 *   findAll()          → SELECT * FROM orders
 *   findById(id)       → SELECT * FROM orders WHERE id = ?
 *   deleteById(id)     → DELETE FROM orders WHERE id = ?
 *
 * Custom queries (auto-implemented by method name parsing):
 */
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    /**
     * findByBuyer — auto-generates:
     *   SELECT * FROM orders WHERE buyer_id = ?
     *
     * Used by BuyerController to show order history
     */
    List<Order> findByBuyer(User buyer);

    /**
     * findByBuyerOrderByCreatedAtDesc — auto-generates:
     *   SELECT * FROM orders WHERE buyer_id = ? ORDER BY created_at DESC
     */
    List<Order> findByBuyerOrderByCreatedAtDesc(User buyer);
}
