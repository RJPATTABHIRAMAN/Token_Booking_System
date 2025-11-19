package com.amin.token_store_system.service;

import com.amin.token_store_system.entity.*;
import com.amin.token_store_system.repository.*;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final CustomerRepository customerRepository;
    private final TokenPlanRepository planRepository;
    private final ShopRepository shopRepository;

    public PaymentService(PaymentRepository paymentRepository,
                          CustomerRepository customerRepository,
                          TokenPlanRepository planRepository,
                          ShopRepository shopRepository) {
        this.paymentRepository = paymentRepository;
        this.customerRepository = customerRepository;
        this.planRepository = planRepository;
        this.shopRepository = shopRepository;
    }

    public Payment createPayment(Long customerId, Long planId, Long shopId, double amountPaid) {

        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        TokenPlan plan = planRepository.findById(planId)
                .orElseThrow(() -> new RuntimeException("Plan not found"));

        Shop shop = shopRepository.findById(shopId)
                .orElseThrow(() -> new RuntimeException("Shop not found"));

        Payment payment = new Payment();
        payment.setAmountPaid(amountPaid);
        payment.setPaymentDate(LocalDateTime.now());
        payment.setCustomer(customer);
        payment.setTokenPlan(plan);
        payment.setShop(shop);

        return paymentRepository.save(payment);
    }

    public List<Payment> getPaymentsByShop(Long shopId) {
        return paymentRepository.findByShopId(shopId);
    }

    public List<Payment> getPaymentsByCustomer(Long customerId) {
        return paymentRepository.findByCustomerId(customerId);
    }
}
