package com.amin.token_store_system.service;

import com.amin.token_store_system.entity.Customer;
import com.amin.token_store_system.entity.Shop;
import com.amin.token_store_system.repository.CustomerRepository;
import com.amin.token_store_system.repository.ShopRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CustomerService {

    private final CustomerRepository customerRepository;
    private final ShopRepository shopRepository;

    public CustomerService(CustomerRepository customerRepository, ShopRepository shopRepository) {
        this.customerRepository = customerRepository;
        this.shopRepository = shopRepository;
    }

    public Customer addCustomer(Long shopId, Customer customer) {
        Shop shop = shopRepository.findById(shopId)
                .orElseThrow(() -> new RuntimeException("Shop not found"));

        customer.setShop(shop);
        return customerRepository.save(customer);
    }

    public List<Customer> getCustomersByShop(Long shopId) {
        return customerRepository.findByShopId(shopId);
    }
    public Customer getCustomerById(Long customerId) {
        return customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
    }

    public Customer updateCustomer(Long customerId, Customer updated) {
        Customer customer = getCustomerById(customerId);

        customer.setCustomerName(updated.getCustomerName());
        customer.setPhone(updated.getPhone());
        customer.setEmail(updated.getEmail());

        return customerRepository.save(customer);
    }

    public void deleteCustomer(Long customerId) {
        customerRepository.deleteById(customerId);
    }

}
