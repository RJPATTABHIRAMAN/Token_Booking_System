package com.amin.token_store_system.repository;

import com.amin.token_store_system.entity.Token;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TokenRepository extends JpaRepository<Token, Long> {

    List<Token> findByShopId(Long shopId);

    List<Token> findByCustomerId(Long customerId);

    List<Token> findByStatus(String status);
}
