package com.amin.token_store_system.controller;

import com.amin.token_store_system.entity.TokenPlan;
import com.amin.token_store_system.service.TokenPlanService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/plans")
public class TokenPlanController {

    private final TokenPlanService tokenPlanService;

    public TokenPlanController(TokenPlanService tokenPlanService) {
        this.tokenPlanService = tokenPlanService;
    }

    @PostMapping("/{shopId}")
    public TokenPlan createPlan(@PathVariable Long shopId, @RequestBody TokenPlan plan) {
        return tokenPlanService.createPlan(shopId, plan);
    }

    @GetMapping("/{shopId}")
    public List<TokenPlan> getPlans(@PathVariable Long shopId) {
        return tokenPlanService.getPlansByShop(shopId);
    }
}
