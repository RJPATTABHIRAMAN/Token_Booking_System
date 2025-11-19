package com.amin.token_store_system.repository;

import com.amin.token_store_system.entity.TokenPlan;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TokenPlanRepository extends JpaRepository<TokenPlan, Long> {
    List<TokenPlan> findByShopId(Long shopId);
}
