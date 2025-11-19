package com.amin.token_store_system.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "shops")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Shop {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String shopName;

    private String ownerName;

    @Column(unique = true)
    private String email;

    private String phone;

    @Column(columnDefinition = "TEXT")
    private String address;

    private java.time.LocalDateTime createdAt = java.time.LocalDateTime.now();
}
