package com.example.krishiconnect.repository;

import com.example.krishiconnect.model.Product;
import com.example.krishiconnect.model.User;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

/**
 * ProductRepositoryTest — JPA Repository Layer Test
 *
 * @DataJpaTest uses in-memory H2 database (rolls back after each test)
 *
 * Tests verify:
 *   save()                         → INSERT INTO products
 *   findAll()                      → SELECT * FROM products
 *   findByCategory()               → SELECT * FROM products WHERE category = ?
 *   findByGrade()                  → SELECT * FROM products WHERE grade = ?
 *   findByFarmer()                 → SELECT * FROM products WHERE farmer_id = ?
 *   findByNameContainingIgnoreCase → SELECT * FROM products WHERE LOWER(name) LIKE ?
 *
 * Run with: mvn test
 */
@DataJpaTest
class ProductRepositoryTest {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    private User farmer;

    @BeforeEach
    void setUp() {
        // Create and persist a farmer first (required for FK: products.farmer_id)
        farmer = userRepository.save(new User(
                "Test Farmer",
                "9000000001",
                "pass",
                User.Role.FARMER,
                "Pune, Maharashtra"
        ));

        // Save several products linked to this farmer
        productRepository.save(new Product(
                "Fresh Tomatoes",
                Product.Category.VEGETABLES,
                Product.Grade.GRADE_A,
                45.0, 100, "kg",
                "Fresh red tomatoes from organic farm",
                "Nashik, Maharashtra",
                farmer
        ));

        productRepository.save(new Product(
                "Basmati Rice",
                Product.Category.GRAINS,
                Product.Grade.GRADE_B,
                80.0, 500, "kg",
                "Premium basmati rice",
                "Amravati, Maharashtra",
                farmer
        ));

        productRepository.save(new Product(
                "Raw Mango",
                Product.Category.FRUITS,
                Product.Grade.GRADE_A,
                60.0, 200, "kg",
                "Alphonso raw mango",
                "Ratnagiri, Maharashtra",
                farmer
        ));
    }

    /**
     * Test: save() and findAll()
     */
    @Test
    void testSaveAndFindAll() {
        // findAll() → SELECT * FROM products
        List<Product> products = productRepository.findAll();
        assertEquals(3, products.size(), "Should have 3 products");
        System.out.println("✓ testSaveAndFindAll passed — " + products.size() + " products");
    }

    /**
     * Test: findByCategory()
     * Auto-generates: SELECT * FROM products WHERE category = ?
     */
    @Test
    void testFindByCategory() {
        List<Product> veggies = productRepository.findByCategory(Product.Category.VEGETABLES);
        assertEquals(1, veggies.size());
        assertEquals("Fresh Tomatoes", veggies.get(0).getName());
        System.out.println("✓ testFindByCategory(VEGETABLES) — " + veggies.get(0).getName());

        List<Product> grains = productRepository.findByCategory(Product.Category.GRAINS);
        assertEquals(1, grains.size());
        System.out.println("✓ testFindByCategory(GRAINS) — " + grains.get(0).getName());
    }

    /**
     * Test: findByGrade()
     * Auto-generates: SELECT * FROM products WHERE grade = ?
     */
    @Test
    void testFindByGrade() {
        List<Product> gradeA = productRepository.findByGrade(Product.Grade.GRADE_A);
        assertEquals(2, gradeA.size(), "Should have 2 Grade A products");
        System.out.println("✓ testFindByGrade(GRADE_A) — count: " + gradeA.size());

        List<Product> gradeB = productRepository.findByGrade(Product.Grade.GRADE_B);
        assertEquals(1, gradeB.size());
        assertEquals("Basmati Rice", gradeB.get(0).getName());
    }

    /**
     * Test: findByFarmer()
     * Auto-generates: SELECT * FROM products WHERE farmer_id = ?
     */
    @Test
    void testFindByFarmer() {
        List<Product> farmerProducts = productRepository.findByFarmer(farmer);
        assertEquals(3, farmerProducts.size(), "Farmer should have 3 products");
        System.out.println("✓ testFindByFarmer — farmer " + farmer.getName() + " has " + farmerProducts.size() + " products");
    }

    /**
     * Test: findByNameContainingIgnoreCase()
     * Auto-generates: SELECT * FROM products WHERE LOWER(name) LIKE LOWER('%tomato%')
     */
    @Test
    void testSearch() {
        List<Product> results = productRepository.findByNameContainingIgnoreCase("tomato");
        assertEquals(1, results.size());
        assertEquals("Fresh Tomatoes", results.get(0).getName());

        // Case-insensitive test
        List<Product> upper = productRepository.findByNameContainingIgnoreCase("RICE");
        assertEquals(1, upper.size());
        System.out.println("✓ testSearch — found: " + results.get(0).getName());
    }

    /**
     * Test: deleteById()
     * Verifies: DELETE FROM products WHERE id = ?
     */
    @Test
    void testDeleteProduct() {
        List<Product> all = productRepository.findAll();
        Long firstId = all.get(0).getId();

        // deleteById() → DELETE FROM products WHERE id = ?
        productRepository.deleteById(firstId);

        List<Product> remaining = productRepository.findAll();
        assertEquals(2, remaining.size());
        System.out.println("✓ testDeleteProduct — remaining: " + remaining.size());
    }
}
