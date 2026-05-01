<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%--
  auth/register.jsp — Registration Page
  Rendered by: AuthController.showRegisterForm() on GET /register
  Form posts to: AuthController.processRegister() on POST /register

  BindingResult validation errors are stored in "user" model attribute
  and accessible as ${user} in JSP EL expressions.
--%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Register &#8212; Krishi Connect</title>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css">
</head>
<body>

<div class="auth-page">

    <div class="auth-left">
        <div class="auth-left-content">
            <div class="auth-brand">
                <span class="logo-icon-lg">&#127806;</span>
                <div>
                    <h2>Krishi Connect</h2>
                    <p>India's Farmer Marketplace</p>
                </div>
            </div>
            <h1>Join Thousands<br>of Farmers Today</h1>
            <p class="auth-left-desc">
                Create your free account and start selling directly to buyers
                across India with zero commission.
            </p>
            <ul class="auth-features">
                <li>&#10003; Free to register</li>
                <li>&#10003; Verified farmer badge</li>
                <li>&#10003; Direct buyer connections</li>
                <li>&#10003; AI crop quality grading</li>
            </ul>
        </div>
    </div>

    <div class="auth-right">
        <div class="auth-form-card">
            <h2>Create Account</h2>
            <p class="auth-subtitle">
                Join as a <strong><c:out value="${role}"/></strong>
            </p>

            <c:if test="${not empty error}">
                <div class="alert alert-error"><c:out value="${error}"/></div>
            </c:if>

            <%-- Role Tabs --%>
            <div class="role-tabs">
                <a href="${pageContext.request.contextPath}/register?role=farmer"
                   class="role-tab ${role == 'farmer' ? 'active' : ''}">&#127806; Farmer</a>
                <a href="${pageContext.request.contextPath}/register?role=buyer"
                   class="role-tab ${role == 'buyer' ? 'active' : ''}">&#128722; Buyer</a>
            </div>

            <%--
              Registration Form
              POST /register → AuthController.processRegister()
              All field names match @ModelAttribute("user") User object fields
            --%>
            <form action="${pageContext.request.contextPath}/register" method="post" class="auth-form">

                <input type="hidden" name="role" value="${role}">

                <div class="form-group">
                    <label for="name">&#128100; Full Name</label>
                    <%-- value="${user.name}" re-populates field after validation error --%>
                    <input type="text" id="name" name="name"
                           value="${user.name}"
                           placeholder="Enter your full name"
                           required class="form-control">
                </div>

                <div class="form-group">
                    <label for="phone">&#128241; Phone Number</label>
                    <input type="tel" id="phone" name="phone"
                           value="${user.phone}"
                           placeholder="Enter 10-digit phone number"
                           maxlength="10" required class="form-control">
                </div>

                <div class="form-group">
                    <label for="location">&#128205; Location</label>
                    <input type="text" id="location" name="location"
                           value="${user.location}"
                           placeholder="e.g. Nashik, Maharashtra"
                           class="form-control">
                </div>

                <div class="form-group">
                    <label for="password">&#128274; Password</label>
                    <input type="password" id="password" name="password"
                           placeholder="Create a strong password"
                           required class="form-control">
                </div>

                <div class="form-group">
                    <label for="confirmPassword">&#128274; Confirm Password</label>
                    <input type="password" id="confirmPassword" name="confirmPassword"
                           placeholder="Re-enter your password"
                           required class="form-control">
                </div>

                <button type="submit" class="btn btn-primary btn-block">
                    Create Account &#8594;
                </button>
            </form>

            <p class="auth-switch">
                Already have an account?
                <a href="${pageContext.request.contextPath}/login?role=${role}">Sign in</a>
            </p>
        </div>
    </div>
</div>

</body>
</html>
