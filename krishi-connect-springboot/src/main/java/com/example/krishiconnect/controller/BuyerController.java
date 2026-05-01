package com.example.krishiconnect.controller;

import com.example.krishiconnect.model.Order;
import com.example.krishiconnect.model.Product;
import com.example.krishiconnect.model.User;
import com.example.krishiconnect.repository.OrderRepository;
import com.example.krishiconnect.repository.ProductRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.List;

/**
 * BuyerController — /buyer/** routes
 * Views resolve to /WEB-INF/views/buyer/*.jsp
 */
@Controller
@RequestMapping("/buyer")
public class BuyerController {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private OrderRepository orderRepository;

    /**
     * GET /buyer/dashboard → /WEB-INF/views/buyer/dashboard.jsp
     */
    @GetMapping("/dashboard")
    public String showDashboard(HttpSession session, Model model) {
        User user = (User) session.getAttribute("loggedUser");
        if (user == null || user.getRole() != User.Role.BUYER) return "redirect:/login?role=buyer";

        List<Product> products = productRepository.findAll().stream().limit(6).toList();

        // orderRepository.findByBuyerOrderByCreatedAtDesc() →
        //   SELECT * FROM orders WHERE buyer_id = ? ORDER BY created_at DESC
        List<Order> recentOrders = orderRepository
                .findByBuyerOrderByCreatedAtDesc(user).stream().limit(5).toList();

        double totalSpent = orderRepository.findByBuyer(user)
                .stream().mapToDouble(Order::getTotalAmount).sum();

        model.addAttribute("buyer", user);
        model.addAttribute("featuredProducts", products);
        model.addAttribute("recentOrders", recentOrders);
        model.addAttribute("totalSpent", totalSpent);

        return "buyer/dashboard"; // → /WEB-INF/views/buyer/dashboard.jsp
    }

    /**
     * GET /buyer/orders → /WEB-INF/views/buyer/orders.jsp
     */
    @GetMapping("/orders")
    public String showOrders(HttpSession session, Model model) {
        User user = (User) session.getAttribute("loggedUser");
        if (user == null || user.getRole() != User.Role.BUYER) return "redirect:/login?role=buyer";

        List<Order> orders = orderRepository.findByBuyerOrderByCreatedAtDesc(user);
        model.addAttribute("orders", orders);
        model.addAttribute("buyer", user);

        return "buyer/orders"; // → /WEB-INF/views/buyer/orders.jsp
    }
}
