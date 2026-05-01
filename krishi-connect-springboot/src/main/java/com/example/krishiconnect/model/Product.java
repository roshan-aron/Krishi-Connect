package com.example.krishiconnect.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

/**
 * Product — Model Class (represents the 'products' table in MySQL)
 *
 * JPA Annotations:
 *   @ManyToOne — many products can belong to one farmer (User)
 *   @JoinColumn — specifies the foreign key column in the products table
 *   @Enumerated — stores Category and Grade enums as Strings
 */
@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Product name is required")
    @Column(nullable = false)
    private String name;

    /**
     * Category of the crop/product
     * Stored as String in MySQL: VEGETABLES, FRUITS, GRAINS, PULSES, OTHERS
     */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Category category;

    /**
     * AI-assigned quality grade
     * GRADE_A = Premium, GRADE_B = Good, GRADE_C = Basic
     */
    @Enumerated(EnumType.STRING)
    private Grade grade;

    @NotNull(message = "Price is required")
    @Min(value = 1, message = "Price must be at least ₹1")
    @Column(nullable = false)
    private Double price;        // price per unit (e.g. ₹45 per kg)

    @NotNull(message = "Quantity is required")
    @Column(nullable = false)
    private Integer quantity;    // available stock

    @Column(nullable = false)
    private String unit;         // kg, litre, dozen, quintal, etc.

    @Column(length = 500)
    private String description;

    @Column
    private String farmerLocation;

    /**
     * Many products belong to one farmer (User)
     * This creates a farmer_id foreign key column in the products table
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "farmer_id", nullable = false)
    private User farmer;

    // ===== Enums =====
    public enum Category {
        VEGETABLES, FRUITS, GRAINS, PULSES, OTHERS;

        public String getDisplayName() {
            return name().charAt(0) + name().substring(1).toLowerCase();
        }

        public String getEmoji() {
            return switch (this) {
                case VEGETABLES -> "🥬";
                case FRUITS -> "🍎";
                case GRAINS -> "🌾";
                case PULSES -> "🫘";
                case OTHERS -> "🌿";
            };
        }
    }

    public enum Grade {
        GRADE_A, GRADE_B, GRADE_C;

        public String getLabel() {
            return switch (this) {
                case GRADE_A -> "A";
                case GRADE_B -> "B";
                case GRADE_C -> "C";
            };
        }
    }

    // ===== Constructors =====
    public Product() {}

    public Product(String name, Category category, Grade grade, Double price,
                   Integer quantity, String unit, String description, String farmerLocation, User farmer) {
        this.name = name;
        this.category = category;
        this.grade = grade;
        this.price = price;
        this.quantity = quantity;
        this.unit = unit;
        this.description = description;
        this.farmerLocation = farmerLocation;
        this.farmer = farmer;
    }

    // ===== Getters & Setters =====
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Category getCategory() { return category; }
    public void setCategory(Category category) { this.category = category; }

    public Grade getGrade() { return grade; }
    public void setGrade(Grade grade) { this.grade = grade; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }

    public String getUnit() { return unit; }
    public void setUnit(String unit) { this.unit = unit; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getFarmerLocation() { return farmerLocation; }
    public void setFarmerLocation(String farmerLocation) { this.farmerLocation = farmerLocation; }

    public User getFarmer() { return farmer; }
    public void setFarmer(User farmer) { this.farmer = farmer; }

    @Override
    public String toString() {
        return "Product{id=" + id + ", name='" + name + "', price=" + price + ", grade=" + grade + "}";
    }
}
