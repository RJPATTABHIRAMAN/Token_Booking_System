package com.amin.token_store_system.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "token_plans")
public class TokenPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String planName;

    private double amount; // token cost

    private int validityDays; // ex: 30 days

    @ManyToOne
    @JoinColumn(name = "shop_id")
    private Shop shop;

    public TokenPlan() {}

    public TokenPlan(String planName, double amount, int validityDays, Shop shop) {
        this.planName = planName;
        this.amount = amount;
        this.validityDays = validityDays;
        this.shop = shop;
    }

    // ---- GETTERS ----
    public Long getId() {
        return id;
    }

    public String getPlanName() {
        return planName;
    }

    public double getAmount() {
        return amount;
    }

    public int getValidityDays() {
        return validityDays;
    }

    public Shop getShop() {
        return shop;
    }

    // ---- SETTERS ----
    public void setId(Long id) {
        this.id = id;
    }

    public void setPlanName(String planName) {
        this.planName = planName;
    }

    public void setAmount(double amount) {
        this.amount = amount;
    }

    public void setValidityDays(int validityDays) {
        this.validityDays = validityDays;
    }

    public void setShop(Shop shop) {
        this.shop = shop;  // <-- THIS WAS MISSING
    }
}
