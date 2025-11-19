import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import MainLayout from './layout/MainLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Shops from './pages/Shops';
import Customers from './pages/Customers';
import Items from './pages/Items';
import TokenPlans from './pages/TokenPlans';
import IssueToken from './pages/IssueToken';
import Transactions from './pages/Transactions';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App min-h-screen bg-gray-50">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<PrivateRoute><MainLayout><Dashboard /></MainLayout></PrivateRoute>} />
            <Route path="/shops" element={<PrivateRoute><MainLayout><Shops /></MainLayout></PrivateRoute>} />
            <Route path="/customers" element={<PrivateRoute><MainLayout><Customers /></MainLayout></PrivateRoute>} />
            <Route path="/items" element={<PrivateRoute><MainLayout><Items /></MainLayout></PrivateRoute>} />
            <Route path="/plans" element={<PrivateRoute><MainLayout><TokenPlans /></MainLayout></PrivateRoute>} />
            <Route path="/tokens/issue" element={<PrivateRoute><MainLayout><IssueToken /></MainLayout></PrivateRoute>} />
            <Route path="/transactions" element={<PrivateRoute><MainLayout><Transactions /></MainLayout></PrivateRoute>} />
          </Routes>
          <ToastContainer />
        </div>
      </Router>
    </AuthProvider>
  );
}

function PrivateRoute({ children }) {
  const { isAuthenticated, loading } = React.useContext(AuthContext);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/" />;
}

export default App;
