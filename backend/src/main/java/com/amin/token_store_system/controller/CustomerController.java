package com.amin.token_store_system.controller;

import com.amin.token_store_system.entity.Customer;
import com.amin.token_store_system.service.CustomerService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin("*")
public class CustomerController {

    private final CustomerService customerService;

    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    // CREATE customer for a shop
    @PostMapping("/{shopId}")
    public Customer addCustomer(@PathVariable Long shopId, @RequestBody Customer customer) {
        return customerService.addCustomer(shopId, customer);
    }

    // READ all customers for shop
    @GetMapping("/{shopId}")
    public List<Customer> getCustomers(@PathVariable Long shopId) {
        return customerService.getCustomersByShop(shopId);
    }

    // READ single customer by ID
    @GetMapping("/get/{customerId}")
    public Customer getCustomer(@PathVariable Long customerId) {
        return customerService.getCustomerById(customerId);
    }

    // UPDATE customer by ID
    @PutMapping("/update/{customerId}")
    public Customer updateCustomer(@PathVariable Long customerId, @RequestBody Customer updatedCustomer) {
        return customerService.updateCustomer(customerId, updatedCustomer);
    }

    // DELETE customer by ID
    @DeleteMapping("/delete/{customerId}")
    public String deleteCustomer(@PathVariable Long customerId) {
        customerService.deleteCustomer(customerId);
        return "Customer deleted successfully!";
    }
}
