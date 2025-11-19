import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const cards = [
    {
      title: 'Shops',
      description: 'Manage your shops',
      path: '/shops',
      icon: '🏪',
      color: 'bg-blue-500'
    },
    {
      title: 'Customers',
      description: 'Manage customers',
      path: '/customers',
      icon: '👥',
      color: 'bg-green-500'
    },
    {
      title: 'Items',
      description: 'Manage items',
      path: '/items',
      icon: '📦',
      color: 'bg-yellow-500'
    },
    {
      title: 'Token Plans',
      description: 'Manage token plans',
      path: '/plans',
      icon: '🎫',
      color: 'bg-purple-500'
    },
    {
      title: 'Issue Tokens',
      description: 'Issue tokens to customers',
      path: '/tokens/issue',
      icon: '🪙',
      color: 'bg-red-500'
    },
    {
      title: 'Transactions',
      description: 'View transactions',
      path: '/transactions',
      icon: '💳',
      color: 'bg-indigo-500'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-900">Welcome to Token Store System</h1>
          <p className="mt-2 text-gray-600">Hello, {user?.name || 'User'}!</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white overflow-hidden shadow rounded-lg hover:shadow-lg transition-shadow duration-200 cursor-pointer"
            onClick={() => navigate(card.path)}
          >
            <div className="p-6">
              <div className="flex items-center">
                <div className={`flex-shrink-0 w-12 h-12 ${card.color} rounded-lg flex items-center justify-center`}>
                  <span className="text-2xl">{card.icon}</span>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">{card.title}</h3>
                  <p className="text-gray-500">{card.description}</p>
                </div>
              </div>
              <div className="mt-4">
                <button className="text-blue-600 hover:text-blue-500 text-sm font-medium">
                  View {card.title} →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
