import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/common/Layout';
import PrivateRoute from './components/common/PrivateRoute';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// User Pages (Front Office)
import Dashboard from './pages/user/Dashboard';
import Profile from './pages/user/Profile';

// Wallet Pages (Front Office)
import Wallet from './pages/wallet/Wallet';
import SendMoney from './pages/wallet/SendMoney';
import Transactions from './pages/wallet/Transactions';

// Payment Pages (Front Office)
import QRPayment from './pages/payment/QRPayment';
import PaymentHistory from './pages/payment/PaymentHistory';

// Merchant Pages (Front Office)
import MerchantDashboard from './pages/merchant/MerchantDashboard';
import RegisterMerchant from './pages/merchant/RegisterMerchant';
import Invoices from './pages/merchant/Invoices';

// Blockchain Pages (Front Office)
import BlockchainExplorer from './pages/blockchain/BlockchainExplorer';
import VerifyTransaction from './pages/blockchain/VerifyTransaction';

// Admin Pages (Back Office)
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminTransactions from './pages/admin/AdminTransactions';
import AdminPayments from './pages/admin/AdminPayments';
import AdminMerchants from './pages/admin/AdminMerchants';
import AdminSecurity from './pages/admin/AdminSecurity';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Front Office - User Routes */}
          <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
          <Route path="/wallet" element={<PrivateRoute><Wallet /></PrivateRoute>} />
          <Route path="/send-money" element={<PrivateRoute><SendMoney /></PrivateRoute>} />
          <Route path="/transactions" element={<PrivateRoute><Transactions /></PrivateRoute>} />
          <Route path="/qr-payment" element={<PrivateRoute><QRPayment /></PrivateRoute>} />
          <Route path="/payments" element={<PrivateRoute><PaymentHistory /></PrivateRoute>} />
          <Route path="/blockchain" element={<PrivateRoute><BlockchainExplorer /></PrivateRoute>} />
          <Route path="/verify/:hash" element={<PrivateRoute><VerifyTransaction /></PrivateRoute>} />
          
          {/* Front Office - Merchant Routes */}
          <Route path="/merchant/dashboard" element={<PrivateRoute requiredRole="merchant"><MerchantDashboard /></PrivateRoute>} />
          <Route path="/merchant/register" element={<PrivateRoute><RegisterMerchant /></PrivateRoute>} />
          <Route path="/merchant/invoices" element={<PrivateRoute requiredRole="merchant"><Invoices /></PrivateRoute>} />
          <Route path="/merchants" element={<PrivateRoute><MerchantDashboard /></PrivateRoute>} />
          
          {/* Back Office - Admin Routes */}
          <Route path="/admin" element={<PrivateRoute requiredRole="admin"><AdminDashboard /></PrivateRoute>} />
          <Route path="/admin/users" element={<PrivateRoute requiredRole="admin"><AdminUsers /></PrivateRoute>} />
          <Route path="/admin/transactions" element={<PrivateRoute requiredRole="admin"><AdminTransactions /></PrivateRoute>} />
          <Route path="/admin/payments" element={<PrivateRoute requiredRole="admin"><AdminPayments /></PrivateRoute>} />
          <Route path="/admin/merchants" element={<PrivateRoute requiredRole="admin"><AdminMerchants /></PrivateRoute>} />
          <Route path="/admin/security" element={<PrivateRoute requiredRole="admin"><AdminSecurity /></PrivateRoute>} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;