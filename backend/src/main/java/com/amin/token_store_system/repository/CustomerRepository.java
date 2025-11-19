package com.amin.token_store_system.repository;

import com.amin.token_store_system.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CustomerRepository extends JpaRepository<Customer, Long> {

    List<Customer> findByShopId(Long shopId);
}
