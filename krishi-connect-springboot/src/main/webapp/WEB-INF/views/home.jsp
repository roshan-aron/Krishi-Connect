<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="fmt" uri="jakarta.tags.fmt" %>
<%--
  home.jsp — Landing Page
  Rendered by HomeController.showHomePage()

  JSP Expression Language (EL) accesses Model attributes:
    ${productCount}      → set by model.addAttribute("productCount", ...)
    ${featuredProducts}  → List<Product> from productRepository.findAll()

  JSTL Tags used:
    <c:forEach>  → Java for-each loop (like for(Product p : list))
    <c:if>       → Java if statement
    <c:out>      → safely outputs a value (escapes HTML)
    <c:url>      → generates context-aware URLs
--%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Krishi Connect &#8212; India's Farmer Marketplace</title>
    <meta name="description" content="Connect farmers directly with buyers across India.">
    <link rel="stylesheet" href="${pageContext.request.contextPath}/css/style.css">
</head>
<body>

<%-- Include reusable navbar JSP fragment --%>
<%@ include file="/WEB-INF/views/common/navbar.jspf" %>

<%-- ===== HERO SECTION ===== --%>
<section class="hero">
    <div class="hero-bg-blur hero-bg-blur-1"></div>
    <div class="hero-bg-blur hero-bg-blur-2"></div>
    <div class="container hero-grid">
        <div class="hero-content">
            <div class="hero-badge">&#127807; Farmer-First Marketplace &#8212; India</div>
            <h1 class="hero-title">
                Your Crop,<br>
                <span class="text-yellow">Your Price.</span><br>
                <span class="hero-sub">Direct from Farm to Market.</span>
            </h1>
            <p class="hero-desc">
                Connect directly with buyers across India. Get fair prices, AI crop grading,
                live market rates, and government scheme benefits &#8212; all in one app.
            </p>
            <div class="hero-cta">
                <a href="${pageContext.request.contextPath}/register?role=farmer" class="btn btn-white">&#127806; I am a Farmer</a>
                <a href="${pageContext.request.contextPath}/register?role=buyer" class="btn btn-yellow">&#127822; I am a Buyer</a>
            </div>
        </div>

        <div class="hero-stats">
            <div class="stat-card">
                <div class="stat-icon">&#127806;</div>
                <%-- EL expression: outputs productCount from HomeController --%>
                <div class="stat-value">${productCount}+</div>
                <div class="stat-label">Products Listed</div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">&#129302;</div>
                <div class="stat-value">AI</div>
                <div class="stat-label">Crop Grading</div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">&#8377;</div>
                <div class="stat-value">0%</div>
                <div class="stat-label">Commission</div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">&#128205;</div>
                <div class="stat-value">22+</div>
                <div class="stat-label">States Covered</div>
            </div>
        </div>
    </div>
</section>

<%-- ===== FEATURES SECTION ===== --%>
<section class="section bg-white">
    <div class="container">
        <div class="section-header">
            <h2>Everything You Need to Grow</h2>
            <p>From AI crop grading to government scheme recommendations</p>
        </div>
        <div class="features-grid">
            <div class="feature-card">
                <div class="feature-icon bg-green-light">&#9889;</div>
                <h3>AI Crop Grading</h3>
                <p>Get instant Grade A/B/C quality assessment for your crops.</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon bg-blue-light">&#128737;</div>
                <h3>Land Verification</h3>
                <p>Upload Khasra/7-12 documents and earn a verified badge.</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon bg-purple-light">&#128200;</div>
                <h3>Live Market Prices</h3>
                <p>Real-time mandi rates from across India for 50+ commodities.</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon bg-orange-light">&#128101;</div>
                <h3>Direct Buyer Connect</h3>
                <p>Sell directly to buyers  &#8212; no middlemen, full price control.</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon bg-emerald-light">&#127807;</div>
                <h3>Government Schemes</h3>
                <p>AI matches you with PM-KISAN, PMFBY and 20+ schemes.</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon bg-yellow-light">&#11088;</div>
                <h3>Multi-language</h3>
                <p>Available in English, Hindi, Marathi, Tamil, Telugu.</p>
            </div>
        </div>
    </div>
</section>

<%-- ===== HOW IT WORKS ===== --%>
<section class="section bg-pale">
    <div class="container">
        <h2 class="text-center mb-12">How It Works</h2>
        <div class="steps-grid">
            <div class="step-card">
                <div class="step-number">1</div>
                <div class="step-emoji">&#128203;</div>
                <h3>Register &amp; Verify</h3>
                <p>Sign up as a Farmer or Buyer. Upload land documents for verification.</p>
            </div>
            <div class="step-card">
                <div class="step-number">2</div>
                <div class="step-emoji">&#129302;</div>
                <h3>List Products</h3>
                <p>Add your crops. Our AI grades them automatically as Grade A, B, or C.</p>
            </div>
            <div class="step-card">
                <div class="step-number">3</div>
                <div class="step-emoji">&#128176;</div>
                <h3>Sell Directly</h3>
                <p>Buyers discover and purchase your products. Zero commission.</p>
            </div>
        </div>
    </div>
</section>

<%-- ===== FEATURED PRODUCTS — populated from MySQL via HomeController ===== --%>
<c:if test="${not empty featuredProducts}">
<section class="section bg-white">
    <div class="container">
        <div class="section-header">
            <h2>Fresh from the Farm</h2>
            <a href="${pageContext.request.contextPath}/products" class="btn btn-outline btn-sm">View All &#8594;</a>
        </div>
        <div class="products-grid">
            <%--
              <c:forEach> = Java for-each loop
              var="product"  → loop variable (Product object)
              items="${featuredProducts}" → the List<Product> from HomeController
            --%>
            <c:forEach var="product" items="${featuredProducts}">
                <div class="product-card">
                    <div class="product-emoji">${product.category.emoji}</div>
                    <div class="product-body">
                        <div class="product-header">
                            <%-- <c:out> safely outputs the value, preventing XSS --%>
                            <h3 class="product-name"><c:out value="${product.name}"/></h3>
                            <c:if test="${product.grade != null}">
                                <span class="grade-badge grade-${product.grade.label.toLowerCase()}">
                                    <c:out value="${product.grade.label}"/>
                                </span>
                            </c:if>
                        </div>
                        <p class="product-location">&#128205; <c:out value="${product.farmerLocation}"/></p>
                        <div class="product-footer">
                            <span class="product-price">
                                &#8377;<c:out value="${product.price}"/>/<c:out value="${product.unit}"/>
                            </span>
                            <%-- <c:url> generates the correct context-path URL --%>
                            <a href="${pageContext.request.contextPath}/products/${product.id}" class="btn btn-primary btn-sm">View</a>
                        </div>
                    </div>
                </div>
            </c:forEach>
        </div>
    </div>
</section>
</c:if>

<%-- ===== CTA SECTION ===== --%>
<section class="cta-section">
    <div class="container text-center">
        <h2>Ready to Start Selling?</h2>
        <p>Join thousands of farmers already earning more with Krishi Connect.</p>
        <a href="${pageContext.request.contextPath}/register?role=farmer" class="btn btn-white btn-lg">
            Register as Farmer &#8594;
        </a>
    </div>
</section>

<%-- ===== FOOTER ===== --%>
<footer class="footer">
    <div class="container">
        <div class="footer-grid">
            <div>
                <div class="footer-brand">&#127806; Krishi Connect</div>
                <p>Empowering Indian farmers with direct market access.</p>
            </div>
            <div>
                <h4>Platform</h4>
                <ul>
                    <li><a href="${pageContext.request.contextPath}/products">Browse Products</a></li>
                    <li><a href="${pageContext.request.contextPath}/register?role=farmer">Sell as Farmer</a></li>
                </ul>
            </div>
            <div>
                <h4>Support</h4>
                <ul>
                    <li>1800-XXX-XXXX (Toll Free)</li>
                    <li>support@krishiconnect.in</li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">&#169; 2024 Krishi Connect. Made with &#10084; for Indian Farmers.</div>
    </div>
</footer>

</body>
</html>
