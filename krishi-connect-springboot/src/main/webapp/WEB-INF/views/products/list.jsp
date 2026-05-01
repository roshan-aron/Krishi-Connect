<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%--
  products/list.jsp — Browse Products Page
  Rendered by: ProductController.listProducts() on GET /products

  JSTL tags:
    <c:forEach var="cat" items="${categories}"> → loops over Product.Category enum values
    <c:forEach var="product" items="${products}"> → loops over List<Product> from MySQL
    <c:if test="${selectedCategory == cat}"> → highlights selected filter
    <c:choose><c:when><c:otherwise> → Java if-else equivalent
--%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Browse Products &#8212; Krishi Connect</title>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css">
</head>
<body>

<%@ include file="/WEB-INF/views/common/navbar.jspf" %>

<div class="page-wrapper">

    <%-- ===== SEARCH BAR ===== --%>
    <div class="container">
        <div class="search-section">
            <h1 class="page-title">&#127806; Fresh Produce Marketplace</h1>
            <form action="${pageContext.request.contextPath}/products" method="get" class="search-form">
                <input type="text" name="search" value="${search}"
                       placeholder="Search crops, vegetables, fruits..."
                       class="search-input">
                <button type="submit" class="btn btn-primary">Search</button>
                <a href="${pageContext.request.contextPath}/products" class="btn btn-outline">Clear</a>
            </form>
        </div>

        <div class="products-layout">

            <%-- ===== FILTER SIDEBAR ===== --%>
            <aside class="filter-sidebar">
                <h3>Filter Products</h3>

                <div class="filter-group">
                    <h4>Category</h4>
                    <%-- loop over Product.Category enum values --%>
                    <c:forEach var="cat" items="${categories}">
                        <a href="${pageContext.request.contextPath}/products?category=${cat}"
                           class="filter-btn ${selectedCategory == cat ? 'active' : ''}">
                            ${cat.emoji} ${cat.displayName}
                        </a>
                    </c:forEach>
                    <a href="${pageContext.request.contextPath}/products"
                       class="filter-btn ${empty selectedCategory ? 'active' : ''}">
                        &#128722; All Categories
                    </a>
                </div>

                <div class="filter-group">
                    <h4>AI Grade</h4>
                    <c:forEach var="g" items="${grades}">
                        <a href="${pageContext.request.contextPath}/products?grade=${g}"
                           class="filter-btn ${selectedGrade == g ? 'active' : ''}">
                            <c:choose>
                                <c:when test="${g == 'GRADE_A'}">&#11088; Grade A &#8212; Premium</c:when>
                                <c:when test="${g == 'GRADE_B'}">&#128994; Grade B &#8212; Good</c:when>
                                <c:otherwise>&#128993; Grade C &#8212; Basic</c:otherwise>
                            </c:choose>
                        </a>
                    </c:forEach>
                </div>
            </aside>

            <%-- ===== PRODUCTS GRID ===== --%>
            <div class="products-main">
                <div class="products-count">
                    <span><strong>${products.size()}</strong> products found</span>
                </div>

                <c:choose>
                    <c:when test="${empty products}">
                        <div class="empty-state">
                            <p class="empty-icon">&#128269;</p>
                            <h3>No products found</h3>
                            <p>Try different filters or search terms.</p>
                            <a href="${pageContext.request.contextPath}/products" class="btn btn-outline">Clear Filters</a>
                        </div>
                    </c:when>
                    <c:otherwise>
                        <div class="products-grid">
                            <%--
                              c:forEach iterates List<Product> from ProductController
                              Each ${product} is a Product Java object from MySQL
                            --%>
                            <c:forEach var="product" items="${products}">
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
                                        <p class="product-desc"><c:out value="${product.description}"/></p>
                                        <div class="product-footer">
                                            <div>
                                                <span class="product-price">
                                                    &#8377;<c:out value="${product.price}"/>
                                                </span>
                                                <span class="product-unit">/<c:out value="${product.unit}"/></span>
                                            </div>
                                            <a href="${pageContext.request.contextPath}/products/${product.id}"
                                               class="btn btn-primary btn-sm">View Details</a>
                                        </div>
                                    </div>
                                </div>
                            </c:forEach>
                        </div>
                    </c:otherwise>
                </c:choose>
            </div>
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
