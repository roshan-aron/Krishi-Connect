<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%--
  auth/login.jsp — Login Page
  Rendered by: AuthController.showLoginForm() on GET /login
  Form posts to: AuthController.processLogin() on POST /login

  JSP EL: ${role}   → role attribute set by controller model
  JSTL <c:if>       → conditionally shows error/success messages
  HTML form          → sends data to Spring @PostMapping("/login")
--%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Login &#8212; Krishi Connect</title>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css">
</head>
<body>

<div class="auth-page">

    <%-- LEFT PANEL — Branding --%>
    <div class="auth-left">
        <div class="auth-left-content">
            <div class="auth-brand">
                <span class="logo-icon-lg">&#127806;</span>
                <div>
                    <h2>Krishi Connect</h2>
                    <p>India's Farmer Marketplace</p>
                </div>
            </div>
            <h1>Grow More,<br>Earn More</h1>
            <p class="auth-left-desc">
                Join thousands of farmers selling directly to buyers
                across India &#8212; no middlemen, better prices.
            </p>
            <ul class="auth-features">
                <li>&#9889; AI-powered crop grading (Grade A/B/C)</li>
                <li>&#128737; Land document AI verification</li>
                <li>&#128200; Live market prices across India</li>
            </ul>
        </div>
    </div>

    <%-- RIGHT PANEL — Login Form --%>
    <div class="auth-right">
        <div class="auth-form-card">
            <h2>Welcome back</h2>
            <p class="auth-subtitle">Sign in to your account</p>

            <%-- Flash messages from RedirectAttributes --%>
            <c:if test="${not empty error}">
                <div class="alert alert-error"><c:out value="${error}"/></div>
            </c:if>
            <c:if test="${not empty success}">
                <div class="alert alert-success"><c:out value="${success}"/></div>
            </c:if>

            <%-- Role Selection Tabs --%>
            <div class="role-tabs">
                <a href="${pageContext.request.contextPath}/login?role=farmer"
                   class="role-tab ${role == 'farmer' ? 'active' : ''}">&#127806; Farmer</a>
                <a href="${pageContext.request.contextPath}/login?role=buyer"
                   class="role-tab ${role == 'buyer' ? 'active' : ''}">&#128722; Buyer</a>
            </div>

            <%--
              Login Form
              action → POST /login (handled by AuthController.processLogin)
              method="post" → sends form data in HTTP request body
            --%>
            <form action="${pageContext.request.contextPath}/login" method="post" class="auth-form">

                <%-- Hidden field passes selected role to controller --%>
                <input type="hidden" name="role" value="${role}">

                <div class="form-group">
                    <label for="phone">&#128241; Phone Number</label>
                    <input type="tel" id="phone" name="phone"
                           placeholder="Enter 10-digit phone number"
                           maxlength="10" required class="form-control">
                </div>

                <div class="form-group">
                    <label for="password">&#128274; Password</label>
                    <input type="password" id="password" name="password"
                           placeholder="Enter your password"
                           required class="form-control">
                </div>

                <button type="submit" class="btn btn-primary btn-block">Sign In &#8594;</button>
            </form>

            <p class="auth-switch">
                Don't have an account?
                <a href="${pageContext.request.contextPath}/register?role=${role}">Sign up free</a>
            </p>
        </div>
    </div>
</div>

</body>
</html>
