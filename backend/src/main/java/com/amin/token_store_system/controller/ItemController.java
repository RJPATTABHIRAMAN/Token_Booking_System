package com.amin.token_store_system.controller;

import com.amin.token_store_system.entity.Item;
import com.amin.token_store_system.service.ItemService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/items")
@CrossOrigin("*")
public class ItemController {

    private final ItemService itemService;

    public ItemController(ItemService itemService) {
        this.itemService = itemService;
    }

    @PostMapping("/{shopId}")
    public Item createItem(@PathVariable Long shopId, @RequestBody Item item) {
        return itemService.addItem(shopId, item);
    }

    @GetMapping("/{shopId}")
    public List<Item> getItems(@PathVariable Long shopId) {
        return itemService.getItemsByShop(shopId);
    }
}
