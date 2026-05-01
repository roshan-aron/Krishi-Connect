package com.example.krishiconnect.controller;

import com.example.krishiconnect.model.Product;
import com.example.krishiconnect.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

/**
 * HomeController — handles GET /
 *
 * Returns view name "home" → Spring MVC resolves to:
 *   /WEB-INF/views/home.jsp
 * (prefix=/WEB-INF/views/  suffix=.jsp from application.properties)
 *
 * Maven: spring-boot-starter-web provides @Controller and @GetMapping
 */
@Controller
public class HomeController {

    @Autowired
    private ProductRepository productRepository;

    @GetMapping("/")
    public String showHomePage(Model model) {
        List<Product> allProducts = productRepository.findAll();

        // These become request attributes accessible in home.jsp
        // via ${productCount} and ${featuredProducts} in JSTL/EL
        model.addAttribute("productCount", allProducts.size());
        model.addAttribute("featuredProducts", allProducts.stream().limit(6).toList());

        return "home"; // → /WEB-INF/views/home.jsp
    }
}
