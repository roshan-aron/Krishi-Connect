<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="fmt" uri="jakarta.tags.fmt" %>
<%--
  buyer/orders.jsp — Full Order History Page
  Rendered by: BuyerController.showOrders() on GET /buyer/orders

  ${orders} → List<Order> from orderRepository.findByBuyerOrderByCreatedAtDesc()
  Each Order object has: id, product (Product), quantity, totalAmount, status, createdAt
--%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>My Orders &#8212; Krishi Connect</title>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css">
</head>
<body>

<%@ include file="/WEB-INF/views/common/navbar.jspf" %>

<div class="page-wrapper">
    <div class="container">

        <div class="dashboard-header">
            <div>
                <h1>&#128230; My Orders</h1>
                <p class="dashboard-sub">Your complete purchase history</p>
            </div>
            <a href="${pageContext.request.contextPath}/products" class="btn btn-primary">
                + New Order
            </a>
        </div>

        <c:if test="${not empty success}">
            <div class="alert alert-success"><c:out value="${success}"/></div>
        </c:if>

        <div class="section-card">
            <c:choose>
                <c:when test="${empty orders}">
                    <div class="empty-state">
                        <p class="empty-icon">&#128230;</p>
                        <h3>No orders placed yet</h3>
                        <p>Start buying fresh produce from farmers across India!</p>
                        <a href="${pageContext.request.contextPath}/products" class="btn btn-primary">
                            Browse Products
                        </a>
                    </div>
                </c:when>
                <c:otherwise>
                    <div class="table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Product</th>
                                    <th>Category</th>
                                    <th>Qty</th>
                                    <th>Price/Unit</th>
                                    <th>Total</th>
                                    <th>Status</th>
                                    <th>Ordered On</th>
                                </tr>
                            </thead>
                            <tbody>
                                <%--
                                  c:forEach over List<Order> with varStatus
                                  varStatus="vs" → vs.count gives the row number (1-based)
                                --%>
                                <c:forEach var="order" items="${orders}" varStatus="vs">
                                    <tr>
                                        <td>${vs.count}</td>
                                        <td>
                                            <strong><c:out value="${order.product.name}"/></strong>
                                        </td>
                                        <td>
                                            ${order.product.category.emoji}
                                            <c:out value="${order.product.category.displayName}"/>
                                        </td>
                                        <td>
                                            <c:out value="${order.quantity}"/>
                                            <c:out value="${order.product.unit}"/>
                                        </td>
                                        <td>&#8377;<c:out value="${order.product.price}"/></td>
                                        <td>
                                            <strong>&#8377;<fmt:formatNumber value="${order.totalAmount}" maxFractionDigits="2"/></strong>
                                        </td>
                                        <td>
                                            <span class="status-badge status-${order.status.toString().toLowerCase()}">
                                                <c:out value="${order.status}"/>
                                            </span>
                                        </td>
                                        <td><c:out value="${order.createdAt}"/></td>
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
