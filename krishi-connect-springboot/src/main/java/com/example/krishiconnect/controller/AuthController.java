package com.example.krishiconnect.controller;

import com.example.krishiconnect.model.User;
import com.example.krishiconnect.repository.UserRepository;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.Optional;

/**
 * AuthController — Login, Register, Logout
 *
 * All view names resolve via application.properties:
 *   prefix = /WEB-INF/views/
 *   suffix = .jsp
 *
 *   "auth/login"    → /WEB-INF/views/auth/login.jsp
 *   "auth/register" → /WEB-INF/views/auth/register.jsp
 *
 * Maven dependency: spring-boot-starter-web provides @Controller,
 * spring-boot-starter-validation provides @Valid, BindingResult
 */
@Controller
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    // ── GET /login ─────────────────────────────────────────
    @GetMapping("/login")
    public String showLoginForm(@RequestParam(defaultValue = "farmer") String role,
                                Model model) {
        model.addAttribute("role", role);
        return "auth/login"; // → /WEB-INF/views/auth/login.jsp
    }

    // ── POST /login ─────────────────────────────────────────
    @PostMapping("/login")
    public String processLogin(@RequestParam String phone,
                               @RequestParam String password,
                               @RequestParam String role,
                               HttpSession session,
                               RedirectAttributes redirectAttrs) {

        // userRepository.findByPhone() → SELECT * FROM users WHERE phone = ?
        Optional<User> userOpt = userRepository.findByPhone(phone);

        if (userOpt.isEmpty()) {
            redirectAttrs.addFlashAttribute("error", "No account found with this phone number.");
            return "redirect:/login?role=" + role;
        }

        User user = userOpt.get();

        if (!user.getPassword().equals(password)) {
            redirectAttrs.addFlashAttribute("error", "Incorrect password.");
            return "redirect:/login?role=" + role;
        }

        User.Role expectedRole = role.equalsIgnoreCase("farmer") ? User.Role.FARMER : User.Role.BUYER;
        if (user.getRole() != expectedRole) {
            redirectAttrs.addFlashAttribute("error",
                "This account is registered as " + user.getRole() + ". Please select the correct role.");
            return "redirect:/login?role=" + role;
        }

        // Store user in HttpSession — used by all controllers for auth
        session.setAttribute("loggedUser", user);

        return user.getRole() == User.Role.FARMER
                ? "redirect:/farmer/dashboard"
                : "redirect:/buyer/dashboard";
    }

    // ── GET /register ───────────────────────────────────────
    @GetMapping("/register")
    public String showRegisterForm(@RequestParam(defaultValue = "farmer") String role,
                                   Model model) {
        model.addAttribute("user", new User());
        model.addAttribute("role", role);
        return "auth/register"; // → /WEB-INF/views/auth/register.jsp
    }

    // ── POST /register ──────────────────────────────────────
    @PostMapping("/register")
    public String processRegister(@Valid @ModelAttribute("user") User user,
                                  BindingResult result,
                                  @RequestParam String confirmPassword,
                                  @RequestParam String role,
                                  HttpSession session,
                                  Model model,
                                  RedirectAttributes redirectAttrs) {

        user.setRole(role.equalsIgnoreCase("farmer") ? User.Role.FARMER : User.Role.BUYER);

        if (!user.getPassword().equals(confirmPassword)) {
            model.addAttribute("error", "Passwords do not match.");
            model.addAttribute("role", role);
            return "auth/register";
        }

        if (result.hasErrors()) {
            model.addAttribute("role", role);
            return "auth/register";
        }

        if (userRepository.existsByPhone(user.getPhone())) {
            model.addAttribute("error", "This phone number is already registered.");
            model.addAttribute("role", role);
            return "auth/register";
        }

        // userRepository.save() → INSERT INTO users ...
        User savedUser = userRepository.save(user);
        session.setAttribute("loggedUser", savedUser);

        return savedUser.getRole() == User.Role.FARMER
                ? "redirect:/farmer/dashboard"
                : "redirect:/buyer/dashboard";
    }

    // ── GET /logout ─────────────────────────────────────────
    @GetMapping("/logout")
    public String logout(HttpSession session) {
        session.invalidate();
        return "redirect:/";
    }
}
