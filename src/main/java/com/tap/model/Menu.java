package com.tap.model;

import jakarta.persistence.*;

@Entity
@Table(name = "menu")
public class Menu {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "menu_id")
    private Long menuId;

    @Column(name = "description")
    private String description;

    @Column(name = "price")
    private Double price;

    @Column(name = "ratings")
    private Float ratings;

    @Column(name = "menucol")
    private String menucol;   // if not needed, you can remove this

    @Column(name = "category")
    private String category;

    @Column(name = "image_path")
    private String imagePath;

    @Column(name = "is_available")
    private Boolean isAvailable;

    @Column(name = "item_name")
    private String itemName;

    @Column(name = "restaurant_id")
    private Long restaurantId;

    // ✅ Default constructor
    public Menu() {}

    // ✅ Getters and Setters
    public Long getMenuId() { return menuId; }
    public void setMenuId(Long menuId) { this.menuId = menuId; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }

    public Float getRatings() { return ratings; }
    public void setRatings(Float ratings) { this.ratings = ratings; }

    public String getMenucol() { return menucol; }
    public void setMenucol(String menucol) { this.menucol = menucol; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getImagePath() { return imagePath; }
    public void setImagePath(String imagePath) { this.imagePath = imagePath; }

    public Boolean getIsAvailable() { return isAvailable; }
    public void setIsAvailable(Boolean isAvailable) { this.isAvailable = isAvailable; }

    public String getItemName() { return itemName; }
    public void setItemName(String itemName) { this.itemName = itemName; }

    public Long getRestaurantId() { return restaurantId; }
    public void setRestaurantId(Long restaurantId) { this.restaurantId = restaurantId; }
}
