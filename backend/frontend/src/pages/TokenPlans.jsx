import React, { useState, useEffect } from 'react';
import { tokenPlanService } from '../api/planApi';
import { shopService } from '../api/shopApi';
import DataTable from '../components/DataTable';

const TokenPlans = () => {
  const [plans, setPlans] = useState([]);
  const [shops, setShops] = useState([]);
  const [selectedShop, setSelectedShop] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ planName: '', tokenValue: '', price: '' });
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
    loadPlans(shopId);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedShop) {
      setError('Please select a shop first');
      return;
    }
    setLoading(true);
    try {
      await tokenPlanService.createPlan(selectedShop, formData);
      setShowModal(false);
      setFormData({ planName: '', tokenValue: '', price: '' });
      loadPlans(selectedShop);
    } catch (err) {
      setError('Failed to create plan');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { header: 'Plan Name', key: 'planName' },
    { header: 'Token Value', key: 'tokenValue' },
    { header: 'Price', key: 'price' }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Token Plans</h1>
            {selectedShop && (
              <button
                onClick={() => setShowModal(true)}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Add New Plan
              </button>
            )}
          </div>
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
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="text-sm text-red-700">{error}</div>
        </div>
      )}

      {selectedShop && (
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <DataTable columns={columns} data={plans} />
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Token Plan</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="planName" className="block text-sm font-medium text-gray-700">
                    Plan Name
                  </label>
                  <input
                    type="text"
                    id="planName"
                    value={formData.planName}
                    onChange={(e) => setFormData({ ...formData, planName: e.target.value })}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="tokenValue" className="block text-sm font-medium text-gray-700">
                    Token Value
                  </label>
                  <input
                    type="number"
                    id="tokenValue"
                    value={formData.tokenValue}
                    onChange={(e) => setFormData({ ...formData, tokenValue: e.target.value })}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-gray-700">
                    Price
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    id="price"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    required
                  />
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
                    {loading ? 'Creating...' : 'Create Plan'}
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

export default TokenPlans;
