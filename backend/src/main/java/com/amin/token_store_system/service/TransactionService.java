package com.amin.token_store_system.service;

import com.amin.token_store_system.entity.*;
import com.amin.token_store_system.repository.*;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final ShopRepository shopRepository;
    private final CustomerRepository customerRepository;
    private final ItemRepository itemRepository;

    public TransactionService(TransactionRepository transactionRepository,
                              ShopRepository shopRepository,
                              CustomerRepository customerRepository,
                              ItemRepository itemRepository) {
        this.transactionRepository = transactionRepository;
        this.shopRepository = shopRepository;
        this.customerRepository = customerRepository;
        this.itemRepository = itemRepository;
    }

    public Transaction createTransaction(Long shopId, Long customerId, Long itemId, double amount) {

        Shop shop = shopRepository.findById(shopId)
                .orElseThrow(() -> new RuntimeException("Shop not found"));

        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        Item item = itemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Item not found"));

        Transaction t = new Transaction();
        t.setShop(shop);
        t.setCustomer(customer);
        t.setItem(item);
        t.setAmount(amount);
        t.setTransactionDate(LocalDateTime.now());

        return transactionRepository.save(t);
    }

    public List<Transaction> getByShop(Long shopId) {
        return transactionRepository.findByShopId(shopId);
    }

    public List<Transaction> getByCustomer(Long customerId) {
        return transactionRepository.findByCustomerId(customerId);
    }
}
