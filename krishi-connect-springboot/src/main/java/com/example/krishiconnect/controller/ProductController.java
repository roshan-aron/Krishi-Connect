package com.example.krishiconnect.controller;

import com.example.krishiconnect.model.Product;
import com.example.krishiconnect.model.User;
import com.example.krishiconnect.repository.ProductRepository;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.List;

/**
 * ProductController
 *
 * View returns → JSP files in /WEB-INF/views/
 *   "products/list"      → /WEB-INF/views/products/list.jsp
 *   "products/detail"    → /WEB-INF/views/products/detail.jsp
 *   "farmer/add-product" → /WEB-INF/views/farmer/add-product.jsp
 */
@Controller
public class ProductController {

    @Autowired
    private ProductRepository productRepository;

    // ── GET /products ──────────────────────────────────────────
    @GetMapping("/products")
    public String listProducts(@RequestParam(required = false) String category,
                               @RequestParam(required = false) String grade,
                               @RequestParam(required = false) String search,
                               Model model) {
        List<Product> products;

        if (search != null && !search.isBlank()) {
            products = productRepository.findByNameContainingIgnoreCase(search);
        } else if (category != null && !category.isBlank() && grade != null && !grade.isBlank()) {
            products = productRepository.findByCategoryAndGrade(
                    Product.Category.valueOf(category.toUpperCase()),
                    Product.Grade.valueOf(grade.toUpperCase()));
        } else if (category != null && !category.isBlank()) {
            products = productRepository.findByCategory(
                    Product.Category.valueOf(category.toUpperCase()));
        } else if (grade != null && !grade.isBlank()) {
            products = productRepository.findByGrade(
                    Product.Grade.valueOf(grade.toUpperCase()));
        } else {
            products = productRepository.findAll();
        }

        model.addAttribute("products", products);
        model.addAttribute("categories", Product.Category.values());
        model.addAttribute("grades", Product.Grade.values());
        model.addAttribute("selectedCategory", category);
        model.addAttribute("selectedGrade", grade);
        model.addAttribute("search", search);

        return "products/list"; // → /WEB-INF/views/products/list.jsp
    }

    // ── GET /products/{id} ────────────────────────────────────
    @GetMapping("/products/{id}")
    public String productDetail(@PathVariable Long id, Model model) {
        return productRepository.findById(id)
                .map(p -> { model.addAttribute("product", p); return "products/detail"; })
                .orElse("redirect:/products");
    }

    // ── GET /farmer/products/add ──────────────────────────────
    @GetMapping("/farmer/products/add")
    public String showAddForm(HttpSession session, Model model) {
        User user = (User) session.getAttribute("loggedUser");
        if (user == null || user.getRole() != User.Role.FARMER) return "redirect:/login?role=farmer";
        model.addAttribute("product", new Product());
        model.addAttribute("categories", Product.Category.values());
        model.addAttribute("grades", Product.Grade.values());
        return "farmer/add-product"; // → /WEB-INF/views/farmer/add-product.jsp
    }

    // ── POST /farmer/products/add ─────────────────────────────
    @PostMapping("/farmer/products/add")
    public String addProduct(@Valid @ModelAttribute("product") Product product,
                             BindingResult result,
                             HttpSession session,
                             Model model,
                             RedirectAttributes ra) {
        User user = (User) session.getAttribute("loggedUser");
        if (user == null || user.getRole() != User.Role.FARMER) return "redirect:/login?role=farmer";

        if (result.hasErrors()) {
            model.addAttribute("categories", Product.Category.values());
            model.addAttribute("grades", Product.Grade.values());
            return "farmer/add-product";
        }

        product.setFarmer(user);
        if (product.getFarmerLocation() == null || product.getFarmerLocation().isBlank()) {
            product.setFarmerLocation(user.getLocation());
        }

        // productRepository.save() → INSERT INTO products ...
        productRepository.save(product);
        ra.addFlashAttribute("success", "Product '" + product.getName() + "' listed successfully!");
        return "redirect:/farmer/dashboard";
    }

    // ── POST /farmer/products/delete/{id} ────────────────────
    @PostMapping("/farmer/products/delete/{id}")
    public String deleteProduct(@PathVariable Long id, HttpSession session, RedirectAttributes ra) {
        User user = (User) session.getAttribute("loggedUser");
        if (user == null || user.getRole() != User.Role.FARMER) return "redirect:/login";

        productRepository.findById(id).ifPresent(p -> {
            if (p.getFarmer().getId().equals(user.getId())) {
                // productRepository.deleteById() → DELETE FROM products WHERE id = ?
                productRepository.deleteById(id);
                ra.addFlashAttribute("success", "Product deleted.");
            }
        });
        return "redirect:/farmer/dashboard";
    }
}
