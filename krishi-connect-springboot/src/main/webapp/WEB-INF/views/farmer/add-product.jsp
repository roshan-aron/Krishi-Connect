<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%--
  farmer/add-product.jsp — Add New Product Form
  Rendered by: ProductController.showAddForm() on GET /farmer/products/add
  Form posts to: ProductController.addProduct() on POST /farmer/products/add

  ${categories} → Product.Category[] enum values
  ${grades}     → Product.Grade[] enum values
  <c:forEach>   → loops over enum arrays to build select dropdowns
--%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Add Product &#8212; Krishi Connect</title>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css">
</head>
<body>

<%@ include file="/WEB-INF/views/common/navbar.jspf" %>

<div class="page-wrapper">
    <div class="container">
        <div class="form-page-card">

            <div class="form-page-header">
                <h1>&#127806; List a New Product</h1>
                <p>Add your crop details to the marketplace</p>
            </div>

            <c:if test="${not empty error}">
                <div class="alert alert-error"><c:out value="${error}"/></div>
            </c:if>

            <%--
              Product Form
              POST /farmer/products/add → ProductController.addProduct()
              Field names match Product model fields:
                name, category, grade, price, quantity, unit, description, farmerLocation
            --%>
            <form action="${pageContext.request.contextPath}/farmer/products/add"
                  method="post" class="product-form">

                <div class="form-row">
                    <div class="form-group">
                        <label for="name">&#127806; Product / Crop Name *</label>
                        <input type="text" id="name" name="name"
                               placeholder="e.g. Fresh Tomatoes, Basmati Rice"
                               required class="form-control">
                    </div>

                    <div class="form-group">
                        <label for="category">&#128230; Category *</label>
                        <select id="category" name="category" required class="form-control">
                            <option value="">-- Select Category --</option>
                            <%--
                              c:forEach over Product.Category enum values
                              ${cat}              → enum constant (VEGETABLES, FRUITS, ...)
                              ${cat.displayName}  → calls getDisplayName() Java method
                              ${cat.emoji}        → calls getEmoji() Java method
                            --%>
                            <c:forEach var="cat" items="${categories}">
                                <option value="${cat}">${cat.emoji} ${cat.displayName}</option>
                            </c:forEach>
                        </select>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="grade">&#11088; Quality Grade</label>
                        <select id="grade" name="grade" class="form-control">
                            <option value="">-- Select Grade --</option>
                            <c:forEach var="g" items="${grades}">
                                <option value="${g}">
                                    <c:choose>
                                        <c:when test="${g == 'GRADE_A'}">Grade A &#8212; Premium Quality</c:when>
                                        <c:when test="${g == 'GRADE_B'}">Grade B &#8212; Good Quality</c:when>
                                        <c:otherwise>Grade C &#8212; Basic Quality</c:otherwise>
                                    </c:choose>
                                </option>
                            </c:forEach>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="unit">&#9878; Unit</label>
                        <select id="unit" name="unit" required class="form-control">
                            <option value="kg">Kilogram (kg)</option>
                            <option value="quintal">Quintal</option>
                            <option value="dozen">Dozen</option>
                            <option value="litre">Litre</option>
                            <option value="piece">Piece</option>
                            <option value="bundle">Bundle</option>
                        </select>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="price">&#8377; Price per Unit *</label>
                        <input type="number" id="price" name="price"
                               placeholder="e.g. 45.00" min="1" step="0.01"
                               required class="form-control">
                    </div>

                    <div class="form-group">
                        <label for="quantity">&#128230; Available Quantity *</label>
                        <input type="number" id="quantity" name="quantity"
                               placeholder="e.g. 100" min="1"
                               required class="form-control">
                    </div>
                </div>

                <div class="form-group">
                    <label for="farmerLocation">&#128205; Farm Location</label>
                    <input type="text" id="farmerLocation" name="farmerLocation"
                           placeholder="e.g. Nashik, Maharashtra"
                           class="form-control">
                </div>

                <div class="form-group">
                    <label for="description">&#128221; Description</label>
                    <textarea id="description" name="description"
                              placeholder="Describe your product — freshness, method of growing, harvest date..."
                              rows="3" class="form-control"></textarea>
                </div>

                <div class="form-actions">
                    <a href="${pageContext.request.contextPath}/farmer/dashboard"
                       class="btn btn-outline">Cancel</a>
                    <button type="submit" class="btn btn-primary btn-lg">
                        &#128200; List Product
                    </button>
                </div>

            </form>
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
