package com.amin.token_store_system.controller;

import com.amin.token_store_system.entity.Transaction;
import com.amin.token_store_system.service.TransactionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin("*")
public class TransactionController {

    private final TransactionService service;

    public TransactionController(TransactionService service) {
        this.service = service;
    }

    @PostMapping("/create/{shopId}/{customerId}/{itemId}")
    public Transaction createTransaction(
            @PathVariable Long shopId,
            @PathVariable Long customerId,
            @PathVariable Long itemId,
            @RequestParam double amount
    ) {
        return service.createTransaction(shopId, customerId, itemId, amount);
    }

    @GetMapping("/shop/{shopId}")
    public List<Transaction> getTransactionsByShop(@PathVariable Long shopId) {
        return service.getByShop(shopId);
    }

    @GetMapping("/customer/{customerId}")
    public List<Transaction> getTransactionsByCustomer(@PathVariable Long customerId) {
        return service.getByCustomer(customerId);
    }
}
