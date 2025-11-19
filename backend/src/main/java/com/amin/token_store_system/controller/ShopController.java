package com.amin.token_store_system.controller;

import com.amin.token_store_system.entity.Shop;
import com.amin.token_store_system.repository.ShopRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shops")
public class ShopController {

    private final ShopRepository shopRepo;

    public ShopController(ShopRepository shopRepo) {
        this.shopRepo = shopRepo;
    }

    @PostMapping
    public Shop create(@RequestBody Shop shop) {
        return shopRepo.save(shop);
    }

    @GetMapping
    public List<Shop> getAll() {
        return shopRepo.findAll();
    }
}
