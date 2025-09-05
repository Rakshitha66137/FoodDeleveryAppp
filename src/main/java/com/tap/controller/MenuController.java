package com.tap.controller;

import com.tap.model.Menu;
import com.tap.service.MenuService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/menus")
public class MenuController {

    @Autowired
    private MenuService menuService;

    @GetMapping
    public List<Menu> getAllMenus() {
        return menuService.getAllMenus();
    }

    @GetMapping("/{id}")
    public Optional<Menu> getMenuById(@PathVariable long id) {
        return menuService.getMenuById(id);
    }
    
    @GetMapping("/restaurant/{restaurantId}")
    public List<Menu> getMenusByRestaurantId(@PathVariable long restaurantId) {
        return menuService.getMenusByRestaurantId(restaurantId);
    }


    @PostMapping
    public Menu addMenu(@RequestBody Menu menu) {
        return menuService.addMenu(menu);
    }

    @PutMapping("/{id}")
    public Menu updateMenu(@PathVariable long id, @RequestBody Menu menu) {
        return menuService.updateMenu(id, menu);
    }

    @DeleteMapping("/{id}")
    public String deleteMenu(@PathVariable long id) {
        menuService.deleteMenu(id);
        return "Menu deleted successfully";
    }
}
