package com.amin.token_store_system.controller;

import com.amin.token_store_system.entity.Token;
import com.amin.token_store_system.service.TokenService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tokens")
public class TokenController {

    private final TokenService tokenService;

    public TokenController(TokenService tokenService) {
        this.tokenService = tokenService;
    }

    @PostMapping("/create/{shopId}/{customerId}/{planId}")
    public Token createToken(
            @PathVariable Long shopId,
            @PathVariable Long customerId,
            @PathVariable Long planId) {
        return tokenService.createToken(shopId, customerId, planId);
    }
}
