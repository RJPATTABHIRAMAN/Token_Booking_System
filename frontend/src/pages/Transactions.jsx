import React, { useState, useEffect } from 'react';
import { transactionService } from '../api/transactionApi';
import { shopService } from '../api/shopApi';
import { customerService } from '../api/customerApi';
import { itemService } from '../api/itemApi';
import DataTable from '../components/DataTable';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [shops, setShops] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [items, setItems] = useState([]);
  const [selectedShop, setSelectedShop] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ customerId: '', itemId: '', amount: '' });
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

  const loadTransactions = async (shopId) => {
    if (!shopId) return;
    try {
      const data = await transactionService.getTransactionsByShop(shopId);
      setTransactions(data);
    } catch (err) {
      setError('Failed to load transactions');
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

  const loadItems = async (shopId) => {
    if (!shopId) return;
    try {
      const data = await itemService.getItemsByShop(shopId);
      setItems(data);
    } catch (err) {
      setError('Failed to load items');
    }
  };

  const handleShopChange = (shopId) => {
    setSelectedShop(shopId);
    loadTransactions(shopId);
    loadCustomers(shopId);
    loadItems(shopId);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedShop || !formData.customerId || !formData.itemId || !formData.amount) {
      setError('Please fill all fields');
      return;
    }
    setLoading(true);
    try {
      await transactionService.createTransaction(selectedShop, formData.customerId, formData.itemId, formData.amount);
      setShowModal(false);
      setFormData({ customerId: '', itemId: '', amount: '' });
      loadTransactions(selectedShop);
    } catch (err) {
      setError('Failed to create transaction');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { header: 'Customer', key: 'customerName' },
    { header: 'Item', key: 'itemName' },
    { header: 'Amount', key: 'amount' },
    { header: 'Date', key: 'transactionDate' }
  ];

  const processedTransactions = transactions.map(transaction => ({
    ...transaction,
    customerName: transaction.customer?.customerName || 'N/A',
    itemName: transaction.item?.itemName || 'N/A',
    transactionDate: new Date(transaction.transactionDate).toLocaleDateString()
  }));

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
            {selectedShop && (
              <button
                onClick={() => setShowModal(true)}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Create New Transaction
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
            <DataTable columns={columns} data={processedTransactions} />
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Create New Transaction</h3>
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
                  <label htmlFor="itemId" className="block text-sm font-medium text-gray-700">
                    Select Item
                  </label>
                  <select
                    id="itemId"
                    value={formData.itemId}
                    onChange={(e) => setFormData({ ...formData, itemId: e.target.value })}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                    required
                  >
                    <option value="">Choose an item...</option>
                    {items.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.itemName} - ${item.price}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="amount" className="block text-sm font-medium text-gray-700">
                    Amount
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    id="amount"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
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
                    {loading ? 'Creating...' : 'Create Transaction'}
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

export default Transactions;
