package com.amin.token_store_system.service;

import com.amin.token_store_system.entity.Item;
import com.amin.token_store_system.entity.Shop;
import com.amin.token_store_system.repository.ItemRepository;
import com.amin.token_store_system.repository.ShopRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ItemService {

    private final ItemRepository itemRepository;
    private final ShopRepository shopRepository;

    public ItemService(ItemRepository itemRepository, ShopRepository shopRepository) {
        this.itemRepository = itemRepository;
        this.shopRepository = shopRepository;
    }

    public Item addItem(Long shopId, Item item) {
        Shop shop = shopRepository.findById(shopId)
                .orElseThrow(() -> new RuntimeException("Shop not found"));

        item.setShop(shop);
        return itemRepository.save(item);
    }

    public List<Item> getItemsByShop(Long shopId) {
        return itemRepository.findByShopId(shopId);
    }
}
