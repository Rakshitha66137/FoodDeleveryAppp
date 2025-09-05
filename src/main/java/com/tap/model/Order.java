package com.tap.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "`orders`") // quotes to avoid SQL reserved keyword conflict
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "order_id")
    private Long order_id;

    // FK to restorant.restorantId
    @Column(name = "restorantId")
    private Long restorantId;

    // FK to user.userId
    @Column(name = "userId")
    private Long userId;

    @Column(name = "orderDate")
    private LocalDate orderDate;

    @Column(name = "totalAmount", precision = 10, scale = 2)
    private BigDecimal totalAmount;

    @Column(name = "quantity")
    private Integer quantity;

    @Column(name = "status")
    private String status;

    @Column(name = "paymentMode")
    private String paymentMode;

    public Order() {}

    // Getters & Setters
    public Long getOrderId() { return order_id; }
    public void setOrderId(Long orderId) { this.order_id = orderId; }

    public Long getRestorantId() { return restorantId; }
    public void setRestorantId(Long restorantId) { this.restorantId = restorantId; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public LocalDate getOrderDate() { return orderDate; }
    public void setOrderDate(LocalDate orderDate) { this.orderDate = orderDate; }

    public BigDecimal getTotalAmount() { return totalAmount; }
    public void setTotalAmount(BigDecimal totalAmount) { this.totalAmount = totalAmount; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getPaymentMode() { return paymentMode; }
    public void setPaymentMode(String paymentMode) { this.paymentMode = paymentMode; }
}
