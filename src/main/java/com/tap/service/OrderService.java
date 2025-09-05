package com.tap.service;

import com.tap.model.Order;
import com.tap.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    // Get all orders
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    // Get order by ID
    public Optional<Order> getOrderById(int id) {
        return orderRepository.findById(id);
    }

    // Add new order
    public Order addOrder(Order order) {
        return orderRepository.save(order);
    }

    // Update existing order
    public Order updateOrder(int id, Order orderDetails) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + id));

        order.setUserId(orderDetails.getUserId());
        order.setOrderId(orderDetails.getOrderId());
        order.setQuantity(orderDetails.getQuantity());
        order.setTotalAmount(orderDetails.getTotalAmount());
        order.setStatus(orderDetails.getStatus());

        return orderRepository.save(order);
    }

    // Delete order
    public void deleteOrder(int id) {
        orderRepository.deleteById(id);
    }
    public List<Order> getOrdersByUser(int userId) {
        return orderRepository.findByUserId(userId);
    }

}
