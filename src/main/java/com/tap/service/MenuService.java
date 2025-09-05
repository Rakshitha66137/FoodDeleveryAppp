package com.tap.service;

import com.tap.model.Menu;
import com.tap.repository.MenuRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.persistence.EntityNotFoundException;
import java.util.List;
import java.util.Optional;

@Service
public class MenuService {

    @Autowired
    private MenuRepository menuRepository;

    // Get all menus
    public List<Menu> getAllMenus() {
        return menuRepository.findAll();
    }

    // Get menu by ID
    public Optional<Menu> getMenuById(Long id) {
        return menuRepository.findById(id);
    }

    // Add new menu
    public Menu addMenu(Menu menu) {
        return menuRepository.save(menu);
    }

    // Get menus by restaurant ID
    public List<Menu> getMenusByRestaurantId(Long restaurantId) {
        return menuRepository.findByRestaurantId(restaurantId);
    }

    // Update existing menu
    public Menu updateMenu(Long id, Menu menuDetails) {
        Menu menu = menuRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Menu not found with id: " + id));

        menu.setItemName(menuDetails.getItemName());
        menu.setPrice(menuDetails.getPrice());
        menu.setCategory(menuDetails.getCategory());
        menu.setDescription(menuDetails.getDescription());
        menu.setRatings(menuDetails.getRatings());
        menu.setIsAvailable(menuDetails.getIsAvailable());
        menu.setImagePath(menuDetails.getImagePath());
        menu.setRestaurantId(menuDetails.getRestaurantId());

        return menuRepository.save(menu);
    }

    // Delete menu
    public void deleteMenu(Long id) {
        if (!menuRepository.existsById(id)) {
            throw new EntityNotFoundException("Menu not found with id: " + id);
        }
        menuRepository.deleteById(id);
    }
}
