package com.amin.token_store_system.repository;

import com.amin.token_store_system.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    List<Transaction> findByShopId(Long shopId);

    List<Transaction> findByCustomerId(Long customerId);
}
