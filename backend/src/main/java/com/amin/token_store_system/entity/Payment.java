package com.amin.token_store_system.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "payments")
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private double amountPaid;

    private LocalDateTime paymentDate;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    private Customer customer;

    @ManyToOne
    @JoinColumn(name = "plan_id")
    private TokenPlan tokenPlan;

    @ManyToOne
    @JoinColumn(name = "shop_id")
    private Shop shop;

    public Payment() {}

    public Payment(double amountPaid, LocalDateTime paymentDate,
                   Customer customer, TokenPlan tokenPlan, Shop shop) {
        this.amountPaid = amountPaid;
        this.paymentDate = paymentDate;
        this.customer = customer;
        this.tokenPlan = tokenPlan;
        this.shop = shop;
    }

    // Getters & Setters
    public Long getId() { return id; }

    public double getAmountPaid() { return amountPaid; }
    public void setAmountPaid(double amountPaid) { this.amountPaid = amountPaid; }

    public LocalDateTime getPaymentDate() { return paymentDate; }
    public void setPaymentDate(LocalDateTime paymentDate) { this.paymentDate = paymentDate; }

    public Customer getCustomer() { return customer; }
    public void setCustomer(Customer customer) { this.customer = customer; }

    public TokenPlan getTokenPlan() { return tokenPlan; }
    public void setTokenPlan(TokenPlan tokenPlan) { this.tokenPlan = tokenPlan; }

    public Shop getShop() { return shop; }
    public void setShop(Shop shop) { this.shop = shop; }
}
