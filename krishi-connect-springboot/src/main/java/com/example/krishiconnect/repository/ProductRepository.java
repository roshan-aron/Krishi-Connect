package com.example.krishiconnect.repository;

import com.example.krishiconnect.model.Product;
import com.example.krishiconnect.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * ProductRepository — Repository Layer
 *
 * Extends JpaRepository<Product, Long> to get auto-generated:
 *   save(product)       → INSERT INTO products ...
 *   findAll()           → SELECT * FROM products
 *   findById(id)        → SELECT * FROM products WHERE id = ?
 *   deleteById(id)      → DELETE FROM products WHERE id = ?
 *
 * Custom query methods (auto-implemented by Spring Data JPA):
 */
@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    /**
     * findByCategory — auto-generates:
     *   SELECT * FROM products WHERE category = ?
     *
     * Used by ProductController to filter products by category
     */
    List<Product> findByCategory(Product.Category category);

    /**
     * findByGrade — auto-generates:
     *   SELECT * FROM products WHERE grade = ?
     */
    List<Product> findByGrade(Product.Grade grade);

    /**
     * findByFarmer — auto-generates:
     *   SELECT * FROM products WHERE farmer_id = ?
     *
     * Used by FarmerController to show a farmer's own products
     */
    List<Product> findByFarmer(User farmer);

    /**
     * findByNameContainingIgnoreCase — auto-generates:
     *   SELECT * FROM products WHERE LOWER(name) LIKE LOWER(?)
     *
     * Used for the search feature
     */
    List<Product> findByNameContainingIgnoreCase(String name);

    /**
     * findByCategoryAndGrade — auto-generates:
     *   SELECT * FROM products WHERE category = ? AND grade = ?
     */
    List<Product> findByCategoryAndGrade(Product.Category category, Product.Grade grade);
}
