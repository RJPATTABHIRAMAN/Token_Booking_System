package com.amin.token_store_system.repository;

import com.amin.token_store_system.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

    List<Payment> findByShopId(Long shopId);

    List<Payment> findByCustomerId(Long customerId);
}
