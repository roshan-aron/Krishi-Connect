package com.example.krishiconnect.controller;

import com.example.krishiconnect.model.Product;
import com.example.krishiconnect.model.User;
import com.example.krishiconnect.repository.ProductRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.List;

/**
 * FarmerController — /farmer/** routes
 * All views resolve to /WEB-INF/views/farmer/*.jsp
 */
@Controller
@RequestMapping("/farmer")
public class FarmerController {

    @Autowired
    private ProductRepository productRepository;

    /**
     * GET /farmer/dashboard → /WEB-INF/views/farmer/dashboard.jsp
     *
     * productRepository.findByFarmer() →
     *   SELECT * FROM products WHERE farmer_id = ?
     */
    @GetMapping("/dashboard")
    public String showDashboard(HttpSession session, Model model) {
        User user = (User) session.getAttribute("loggedUser");
        if (user == null || user.getRole() != User.Role.FARMER) return "redirect:/login?role=farmer";

        List<Product> myProducts = productRepository.findByFarmer(user);

        double totalValue = myProducts.stream()
                .mapToDouble(p -> p.getPrice() * p.getQuantity()).sum();
        long gradeACount = myProducts.stream()
                .filter(p -> p.getGrade() == Product.Grade.GRADE_A).count();

        model.addAttribute("farmer", user);
        model.addAttribute("myProducts", myProducts);
        model.addAttribute("productCount", myProducts.size());
        model.addAttribute("totalValue", totalValue);
        model.addAttribute("gradeACount", gradeACount);

        return "farmer/dashboard"; // → /WEB-INF/views/farmer/dashboard.jsp
    }
}
