package com.amin.token_store_system.repository;

import com.amin.token_store_system.entity.Item;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ItemRepository extends JpaRepository<Item, Long> {

    List<Item> findByShopId(Long shopId);
}
