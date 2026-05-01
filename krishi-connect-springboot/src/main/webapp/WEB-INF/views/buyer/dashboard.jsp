<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="fmt" uri="jakarta.tags.fmt" %>
<%--
  buyer/dashboard.jsp — Buyer Dashboard
  Rendered by: BuyerController.showDashboard() on GET /buyer/dashboard

  Model attributes:
    ${buyer}           → logged-in User
    ${featuredProducts} → List<Product> from MySQL
    ${recentOrders}    → List<Order> from orderRepository
    ${totalSpent}      → computed total
--%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Buyer Dashboard &#8212; Krishi Connect</title>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css">
</head>
<body>

<%@ include file="/WEB-INF/views/common/navbar.jspf" %>

<div class="page-wrapper">
    <div class="container">

        <div class="dashboard-header">
            <div>
                <h1>&#128722; Welcome, <c:out value="${buyer.name}"/></h1>
                <p class="dashboard-sub">&#128205; <c:out value="${buyer.location}"/> &nbsp;|&nbsp; Buyer Account</p>
            </div>
            <a href="${pageContext.request.contextPath}/products" class="btn btn-primary">
                &#127806; Browse Products
            </a>
        </div>

        <c:if test="${not empty success}">
            <div class="alert alert-success"><c:out value="${success}"/></div>
        </c:if>

        <%-- ===== STATS ===== --%>
        <div class="stats-row">
            <div class="stats-card">
                <div class="stats-icon">&#128230;</div>
                <div class="stats-value">${recentOrders.size()}</div>
                <div class="stats-label">Recent Orders</div>
            </div>
            <div class="stats-card">
                <div class="stats-icon">&#8377;</div>
                <div class="stats-value">
                    <fmt:formatNumber value="${totalSpent}" type="number" maxFractionDigits="0"/>
                </div>
                <div class="stats-label">Total Spent (&#8377;)</div>
            </div>
            <div class="stats-card">
                <div class="stats-icon">&#127806;</div>
                <div class="stats-value">${featuredProducts.size()}+</div>
                <div class="stats-label">Products Available</div>
            </div>
        </div>

        <%-- ===== FEATURED PRODUCTS ===== --%>
        <div class="section-card">
            <div class="section-card-header">
                <h2>&#127806; Fresh from the Farm</h2>
                <a href="${pageContext.request.contextPath}/products" class="btn btn-outline btn-sm">
                    View All &#8594;
                </a>
            </div>
            <div class="products-grid">
                <c:forEach var="product" items="${featuredProducts}">
                    <div class="product-card">
                        <div class="product-emoji">${product.category.emoji}</div>
                        <div class="product-body">
                            <div class="product-header">
                                <h3 class="product-name"><c:out value="${product.name}"/></h3>
                                <c:if test="${product.grade != null}">
                                    <span class="grade-badge grade-${product.grade.label.toLowerCase()}">
                                        <c:out value="${product.grade.label}"/>
                                    </span>
                                </c:if>
                            </div>
                            <p class="product-location">&#128205; <c:out value="${product.farmerLocation}"/></p>
                            <div class="product-footer">
                                <span class="product-price">&#8377;<c:out value="${product.price}"/>/<c:out value="${product.unit}"/></span>
                                <a href="${pageContext.request.contextPath}/products/${product.id}"
                                   class="btn btn-primary btn-sm">Buy Now</a>
                            </div>
                        </div>
                    </div>
                </c:forEach>
            </div>
        </div>

        <%-- ===== RECENT ORDERS ===== --%>
        <div class="section-card">
            <div class="section-card-header">
                <h2>&#128230; Recent Orders</h2>
                <a href="${pageContext.request.contextPath}/buyer/orders" class="btn btn-outline btn-sm">All Orders</a>
            </div>

            <c:choose>
                <c:when test="${empty recentOrders}">
                    <div class="empty-state">
                        <p class="empty-icon">&#128230;</p>
                        <h3>No orders yet</h3>
                        <p>Start shopping from fresh farm produce!</p>
                        <a href="${pageContext.request.contextPath}/products" class="btn btn-primary">Browse Products</a>
                    </div>
                </c:when>
                <c:otherwise>
                    <div class="table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Quantity</th>
                                    <th>Total Amount</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                <c:forEach var="order" items="${recentOrders}">
                                    <tr>
                                        <td><c:out value="${order.product.name}"/></td>
                                        <td><c:out value="${order.quantity}"/> <c:out value="${order.product.unit}"/></td>
                                        <td>&#8377;<fmt:formatNumber value="${order.totalAmount}" maxFractionDigits="2"/></td>
                                        <td>
                                            <span class="status-badge status-${order.status.toString().toLowerCase()}">
                                                <c:out value="${order.status}"/>
                                            </span>
                                        </td>
                                        <td>
                                            <%-- fmt:formatDate displays LocalDateTime as readable string --%>
                                            <c:out value="${order.createdAt}"/>
                                        </td>
                                    </tr>
                                </c:forEach>
                            </tbody>
                        </table>
                    </div>
                </c:otherwise>
            </c:choose>
        </div>

    </div>
</div>

<footer class="footer">
    <div class="container">
        <div class="footer-bottom">&#169; 2024 Krishi Connect</div>
    </div>
</footer>

</body>
</html>
