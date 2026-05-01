package com.example.krishiconnect.controller;

import com.example.krishiconnect.model.Order;
import com.example.krishiconnect.model.User;
import com.example.krishiconnect.repository.OrderRepository;
import com.example.krishiconnect.repository.ProductRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

/**
 * OrderController — handles order placement
 *
 * URL Mappings:
 *   POST /orders/place/{productId} → buyer places an order for a product
 *
 * Saves a new Order record to MySQL linking buyer → product
 */
@Controller
public class OrderController {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private OrderRepository orderRepository;

    /**
     * POST /orders/place/{productId} — place an order
     *
     * Flow:
     *   1. Auth check — only buyers can place orders
     *   2. Look up the product by ID
     *   3. Create a new Order object (buyer + product + quantity)
     *   4. orderRepository.save(order) → INSERT INTO orders ...
     *   5. Redirect to order history
     */
    @PostMapping("/orders/place/{productId}")
    public String placeOrder(@PathVariable Long productId,
                             @RequestParam(defaultValue = "1") Integer quantity,
                             HttpSession session,
                             RedirectAttributes redirectAttrs) {

        // 1. Auth check
        User loggedUser = (User) session.getAttribute("loggedUser");
        if (loggedUser == null || loggedUser.getRole() != User.Role.BUYER) {
            return "redirect:/login?role=buyer";
        }

        // 2. Fetch product — productRepository.findById() →
        //    SELECT * FROM products WHERE id = ?
        return productRepository.findById(productId)
                .map(product -> {
                    // Validate quantity
                    if (quantity < 1 || quantity > product.getQuantity()) {
                        redirectAttrs.addFlashAttribute("error",
                                "Invalid quantity. Available: " + product.getQuantity() + " " + product.getUnit());
                        return "redirect:/products/" + productId;
                    }

                    // 3. Create Order
                    Order order = new Order(loggedUser, product, quantity);

                    // 4. Save to MySQL — orderRepository.save(order) →
                    //    INSERT INTO orders (buyer_id, product_id, quantity, total_amount, status, created_at) ...
                    orderRepository.save(order);

                    // Update product stock
                    product.setQuantity(product.getQuantity() - quantity);
                    productRepository.save(product);

                    redirectAttrs.addFlashAttribute("success",
                            "Order placed! " + quantity + " " + product.getUnit() + " of " +
                            product.getName() + " ordered for ₹" + order.getTotalAmount());

                    return "redirect:/buyer/orders";
                })
                .orElseGet(() -> {
                    redirectAttrs.addFlashAttribute("error", "Product not found.");
                    return "redirect:/products";
                });
    }
}
