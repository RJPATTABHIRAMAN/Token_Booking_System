import React, { useState, useEffect } from 'react';
import { tokenService } from '../api/tokenApi';
import { shopService } from '../api/shopApi';
import { customerService } from '../api/customerApi';
import { tokenPlanService } from '../api/planApi';

const IssueToken = () => {
  const [shops, setShops] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [selectedShop, setSelectedShop] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ customerId: '', planId: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadShops();
  }, []);

  const loadShops = async () => {
    try {
      const data = await shopService.getAllShops();
      setShops(data);
    } catch (err) {
      setError('Failed to load shops');
    }
  };

  const loadCustomers = async (shopId) => {
    if (!shopId) return;
    try {
      const data = await customerService.getCustomersByShop(shopId);
      setCustomers(data);
    } catch (err) {
      setError('Failed to load customers');
    }
  };

  const loadPlans = async (shopId) => {
    if (!shopId) return;
    try {
      const data = await tokenPlanService.getPlansByShop(shopId);
      setPlans(data);
    } catch (err) {
      setError('Failed to load plans');
    }
  };

  const handleShopChange = (shopId) => {
    setSelectedShop(shopId);
    loadCustomers(shopId);
    loadPlans(shopId);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedShop || !formData.customerId || !formData.planId) {
      setError('Please fill all fields');
      return;
    }
    setLoading(true);
    try {
      const token = await tokenService.createToken(selectedShop, formData.customerId, formData.planId);
      setShowModal(false);
      setFormData({ customerId: '', planId: '' });
      alert(`Token created successfully! Token ID: ${token.id}`);
    } catch (err) {
      setError('Failed to create token');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h1 className="text-2xl font-bold text-gray-900">Issue Tokens</h1>

          <div className="mt-4">
            <label htmlFor="shop-select" className="block text-sm font-medium text-gray-700">
              Select Shop
            </label>
            <select
              id="shop-select"
              value={selectedShop}
              onChange={(e) => handleShopChange(e.target.value)}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              <option value="">Choose a shop...</option>
              {shops.map((shop) => (
                <option key={shop.id} value={shop.id}>
                  {shop.shopName}
                </option>
              ))}
            </select>
          </div>

          {selectedShop && (
            <div className="mt-4">
              <button
                onClick={() => setShowModal(true)}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Issue New Token
              </button>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="text-sm text-red-700">{error}</div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Issue New Token</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="customerId" className="block text-sm font-medium text-gray-700">
                    Select Customer
                  </label>
                  <select
                    id="customerId"
                    value={formData.customerId}
                    onChange={(e) => setFormData({ ...formData, customerId: e.target.value })}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                    required
                  >
                    <option value="">Choose a customer...</option>
                    {customers.map((customer) => (
                      <option key={customer.id} value={customer.id}>
                        {customer.customerName}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="planId" className="block text-sm font-medium text-gray-700">
                    Select Token Plan
                  </label>
                  <select
                    id="planId"
                    value={formData.planId}
                    onChange={(e) => setFormData({ ...formData, planId: e.target.value })}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                    required
                  >
                    <option value="">Choose a plan...</option>
                    {plans.map((plan) => (
                      <option key={plan.id} value={plan.id}>
                        {plan.planName} - {plan.tokenValue} tokens (${plan.price})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                  >
                    {loading ? 'Issuing...' : 'Issue Token'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IssueToken;
