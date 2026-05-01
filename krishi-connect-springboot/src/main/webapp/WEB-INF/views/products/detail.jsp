<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%--
  products/detail.jsp — Single Product Detail Page
  Rendered by: ProductController.productDetail() on GET /products/{id}

  ${product} → the Product Java object retrieved from MySQL by productRepository.findById()
  Order form → posts to OrderController.placeOrder() on POST /orders/place/{id}
--%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title><c:out value="${product.name}"/> &#8212; Krishi Connect</title>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css">
</head>
<body>

<%@ include file="/WEB-INF/views/common/navbar.jspf" %>

<div class="page-wrapper">
    <div class="container">

        <a href="${pageContext.request.contextPath}/products" class="back-link">&#8592; Back to Products</a>

        <c:if test="${not empty error}">
            <div class="alert alert-error"><c:out value="${error}"/></div>
        </c:if>
        <c:if test="${not empty success}">
            <div class="alert alert-success"><c:out value="${success}"/></div>
        </c:if>

        <div class="detail-layout">

            <%-- ===== PRODUCT IMAGE / EMOJI ===== --%>
            <div class="detail-image">
                <div class="product-emoji-lg">${product.category.emoji}</div>
                <c:if test="${product.grade != null}">
                    <div class="grade-badge-lg grade-${product.grade.label.toLowerCase()}">
                        Grade <c:out value="${product.grade.label}"/>
                    </div>
                </c:if>
                <div class="detail-category">${product.category.displayName}</div>
            </div>

            <%-- ===== PRODUCT INFO ===== --%>
            <div class="detail-info">
                <h1><c:out value="${product.name}"/></h1>

                <div class="detail-meta">
                    <span>&#128205; <c:out value="${product.farmerLocation}"/></span>
                    <span>&#128101; <c:out value="${product.farmer.name}"/></span>
                </div>

                <p class="detail-desc"><c:out value="${product.description}"/></p>

                <div class="price-box">
                    <span class="detail-price">&#8377;<c:out value="${product.price}"/></span>
                    <span class="detail-unit">per <c:out value="${product.unit}"/></span>
                </div>

                <div class="stock-info">
                    &#128230; <strong><c:out value="${product.quantity}"/></strong>
                    <c:out value="${product.unit}"/> available
                </div>

                <%--
                  Order form — POST /orders/place/{id}
                  Only visible to logged-in BUYERS
                  Submits to OrderController.placeOrder()
                --%>
                <c:if test="${sessionScope.loggedUser != null and sessionScope.loggedUser.role == 'BUYER'}">
                    <form action="${pageContext.request.contextPath}/orders/place/${product.id}"
                          method="post" class="order-form">
                        <div class="form-group">
                            <label for="qty">Quantity (<c:out value="${product.unit}"/>)</label>
                            <input type="number" id="qty" name="quantity"
                                   min="1" max="${product.quantity}"
                                   value="1" class="form-control qty-input">
                        </div>
                        <button type="submit" class="btn btn-primary btn-lg btn-block">
                            &#128722; Place Order
                        </button>
                    </form>
                </c:if>

                <c:if test="${sessionScope.loggedUser == null}">
                    <a href="${pageContext.request.contextPath}/login?role=buyer"
                       class="btn btn-primary btn-lg btn-block">
                        Login to Buy
                    </a>
                </c:if>

                <c:if test="${sessionScope.loggedUser != null and sessionScope.loggedUser.role == 'FARMER'}">
                    <div class="info-note">&#128274; Farmers cannot purchase products.</div>
                </c:if>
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
