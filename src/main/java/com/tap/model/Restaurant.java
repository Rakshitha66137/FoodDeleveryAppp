package com.tap.model;

import jakarta.persistence.*;

@Entity
@Table(name = "restorant")
public class Restaurant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "restorant_Id")
    private Long restorant_Id;

    @Column(name = "name")
    private String name;

    @Column(name = "address")
    private String address;

    @Column(name = "phoneNumber")
    private String phoneNumber;

    // DB column name is "cuisinType"
    @Column(name = "cuisinType")
    private String cuisinType;

    // assuming minutes
    @Column(name = "deliveryTime")
    private Integer deliveryTime;

    // FK to user.userId (admin). Keeping as Long primitive mapping
    @Column(name = "admineUserId")
    private Long admineUserId;

    @Column(name = "rating")
    private Double rating;

    // DB column is "isActive" — map to Boolean
    @Column(name = "isActive")
    private Boolean isActive;

    @Column(name = "imagePath")
    private String imagePath;

    // Note exact case from DB: "Restorantcol"
    @Column(name = "category")
    private String category;

    public Restaurant() {}

    // Getters & Setters
    public Long getRestorantId() { return restorant_Id; }
    public void setRestorantId(Long restorantId) { this.restorant_Id = restorantId; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
    public String getCuisinType() { return cuisinType; }
    public void setCuisinType(String cuisinType) { this.cuisinType = cuisinType; }
    public Integer getDeliveryTime() { return deliveryTime; }
    public void setDeliveryTime(Integer deliveryTime) { this.deliveryTime = deliveryTime; }
    public Long getAdmineUserId() { return admineUserId; }
    public void setAdmineUserId(Long admineUserId) { this.admineUserId = admineUserId; }
    public Double getRating() { return rating; }
    public void setRating(Double rating) { this.rating = rating; }
    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    public String getImagePath() { return imagePath; }
    public void setImagePath(String imagePath) { this.imagePath = imagePath; }
    public String getCategory() { return category; }
    public void setCategory(String restorantcol) { this.category= category; }
}
