package com.amin.token_store_system.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "customers")
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String customerName;

    private String phone;

    private String email;

    @ManyToOne
    @JoinColumn(name = "shop_id")
    private Shop shop;

    public Customer() {}

    public Customer(String customerName, String phone, String email, Shop shop) {
        this.customerName = customerName;
        this.phone = phone;
        this.email = email;
        this.shop = shop;
    }

    // Getters & Setters

    public Long getId() { return id; }

    public void setId(Long id) { this.id = id; }

    public String getCustomerName() { return customerName; }

    public void setCustomerName(String customerName) { this.customerName = customerName; }

    public String getPhone() { return phone; }

    public void setPhone(String phone) { this.phone = phone; }

    public String getEmail() { return email; }

    public void setEmail(String email) { this.email = email; }

    public Shop getShop() { return shop; }

    public void setShop(Shop shop) { this.shop = shop; }
}
