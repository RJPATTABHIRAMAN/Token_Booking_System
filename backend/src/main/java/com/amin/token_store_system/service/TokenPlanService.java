package com.amin.token_store_system.service;

import com.amin.token_store_system.entity.Shop;
import com.amin.token_store_system.entity.TokenPlan;
import com.amin.token_store_system.repository.ShopRepository;
import com.amin.token_store_system.repository.TokenPlanRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TokenPlanService {

    private final TokenPlanRepository tokenPlanRepository;
    private final ShopRepository shopRepository;

    public TokenPlanService(TokenPlanRepository tokenPlanRepository, ShopRepository shopRepository) {
        this.tokenPlanRepository = tokenPlanRepository;
        this.shopRepository = shopRepository;
    }

    public TokenPlan createPlan(Long shopId, TokenPlan plan) {
        Shop shop = shopRepository.findById(shopId)
                .orElseThrow(() -> new RuntimeException("Shop not found"));

        plan.setShop(shop);
        return tokenPlanRepository.save(plan);
    }

    public List<TokenPlan> getPlansByShop(Long shopId) {
        return tokenPlanRepository.findByShopId(shopId);
    }
}
