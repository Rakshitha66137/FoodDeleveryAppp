package com.tap.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.tap.model.Menu;

public interface MenuRepository extends JpaRepository<Menu, Long> {
	List<Menu> findByRestaurantId(long restaurantId);
}
