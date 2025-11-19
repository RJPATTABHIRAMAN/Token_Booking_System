package com.amin.token_store_system.service;

import com.amin.token_store_system.entity.*;
import com.amin.token_store_system.repository.*;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class TokenService {

    private final TokenRepository tokenRepository;
    private final ShopRepository shopRepository;
    private final CustomerRepository customerRepository;
    private final TokenPlanRepository planRepository;

    public TokenService(TokenRepository tokenRepository,
                        ShopRepository shopRepository,
                        CustomerRepository customerRepository,
                        TokenPlanRepository planRepository) {
        this.tokenRepository = tokenRepository;
        this.shopRepository = shopRepository;
        this.customerRepository = customerRepository;
        this.planRepository = planRepository;
    }

    public Token createToken(Long shopId, Long customerId, Long planId) {

        Shop shop = shopRepository.findById(shopId)
                .orElseThrow(() -> new RuntimeException("Shop not found"));

        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        TokenPlan plan = planRepository.findById(planId)
                .orElseThrow(() -> new RuntimeException("Plan not found"));

        Token token = new Token();
        token.setShop(shop);
        token.setCustomer(customer);
        token.setTokenPlan(plan);

        token.setIssuedDate(LocalDateTime.now());
        token.setExpiryDate(LocalDateTime.now().plusDays(plan.getValidityDays()));

        token.setStatus("ACTIVE");

        // Generate token number
        token.setTokenNumber("TNK-" + System.currentTimeMillis());

        return tokenRepository.save(token);
    }
}
