<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="fmt" uri="jakarta.tags.fmt" %>
<%--
  farmer/dashboard.jsp — Farmer Dashboard
  Rendered by: FarmerController.showDashboard() on GET /farmer/dashboard

  Model attributes from FarmerController:
    ${farmer}       → the logged-in User object
    ${myProducts}   → List<Product> from productRepository.findByFarmer()
    ${productCount} → total products listed
    ${totalValue}   → computed from price * quantity
    ${gradeACount}  → number of Grade A products
--%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Farmer Dashboard &#8212; Krishi Connect</title>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css">
</head>
<body>

<%@ include file="/WEB-INF/views/common/navbar.jspf" %>

<div class="page-wrapper">
    <div class="container">

        <%-- ===== WELCOME HEADER ===== --%>
        <div class="dashboard-header">
            <div>
                <h1>&#127806; Welcome, <c:out value="${farmer.name}"/></h1>
                <p class="dashboard-sub">
                    &#128205; <c:out value="${farmer.location}"/> &nbsp;|&nbsp;
                    Farmer Account
                </p>
            </div>
            <a href="${pageContext.request.contextPath}/farmer/products/add"
               class="btn btn-primary">+ List New Product</a>
        </div>

        <c:if test="${not empty success}">
            <div class="alert alert-success"><c:out value="${success}"/></div>
        </c:if>

        <%-- ===== STATS CARDS ===== --%>
        <div class="stats-row">
            <div class="stats-card">
                <div class="stats-icon">&#127806;</div>
                <div class="stats-value"><c:out value="${productCount}"/></div>
                <div class="stats-label">Products Listed</div>
            </div>
            <div class="stats-card">
                <div class="stats-icon">&#11088;</div>
                <div class="stats-value"><c:out value="${gradeACount}"/></div>
                <div class="stats-label">Grade A Products</div>
            </div>
            <div class="stats-card">
                <div class="stats-icon">&#8377;</div>
                <div class="stats-value">
                    <%-- fmt:formatNumber → Java number formatting (like String.format) --%>
                    <fmt:formatNumber value="${totalValue}" type="number" maxFractionDigits="0"/>
                </div>
                <div class="stats-label">Total Inventory Value (&#8377;)</div>
            </div>
        </div>

        <%-- ===== MY PRODUCTS TABLE ===== --%>
        <div class="section-card">
            <div class="section-card-header">
                <h2>My Listed Products</h2>
            </div>

            <c:choose>
                <c:when test="${empty myProducts}">
                    <div class="empty-state">
                        <p class="empty-icon">&#128230;</p>
                        <h3>No products listed yet</h3>
                        <p>Add your first crop to start selling!</p>
                        <a href="${pageContext.request.contextPath}/farmer/products/add"
                           class="btn btn-primary">+ Add Product</a>
                    </div>
                </c:when>
                <c:otherwise>
                    <div class="table-wrapper">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Category</th>
                                    <th>Grade</th>
                                    <th>Price</th>
                                    <th>Stock</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <%--
                                  c:forEach iterates List<Product> from MySQL
                                  varStatus="vs" gives access to vs.index, vs.first, vs.last
                                --%>
                                <c:forEach var="product" items="${myProducts}" varStatus="vs">
                                    <tr class="${vs.index % 2 == 0 ? 'row-even' : 'row-odd'}">
                                        <td>
                                            <strong><c:out value="${product.name}"/></strong>
                                        </td>
                                        <td>${product.category.emoji} <c:out value="${product.category.displayName}"/></td>
                                        <td>
                                            <c:if test="${product.grade != null}">
                                                <span class="grade-badge grade-${product.grade.label.toLowerCase()}">
                                                    <c:out value="${product.grade.label}"/>
                                                </span>
                                            </c:if>
                                        </td>
                                        <td>&#8377;<c:out value="${product.price}"/>/<c:out value="${product.unit}"/></td>
                                        <td><c:out value="${product.quantity}"/> <c:out value="${product.unit}"/></td>
                                        <td>
                                            <a href="${pageContext.request.contextPath}/products/${product.id}"
                                               class="btn btn-outline btn-xs">View</a>
                                            <%-- Delete form — POST /farmer/products/delete/{id} --%>
                                            <form action="${pageContext.request.contextPath}/farmer/products/delete/${product.id}"
                                                  method="post" style="display:inline;"
                                                  onsubmit="return confirm('Delete this product?')">
                                                <button type="submit" class="btn btn-danger btn-xs">Delete</button>
                                            </form>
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
