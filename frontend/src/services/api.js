import axios from 'axios';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const login = (email, password) => api.post('/auth/login', { email, password });
export const register = (userData) => api.post('/auth/register', userData);
export const verify2FA = (code) => api.post('/auth/verify-2fa', { code });

// User APIs
export const getProfile = () => api.get('/users/profile');
export const updateProfile = (data) => api.put('/users/profile', data);
export const changePassword = (data) => api.post('/users/change-password', data);
export const setup2FA = () => api.post('/users/2fa/setup');
export const verify2FASetup = (code) => api.post('/users/2fa/verify', { code });

// Wallet APIs
export const getWallet = () => api.get('/wallet');
export const getTransactions = (params) => api.get('/transactions', { params });
export const sendMoney = (data) => api.post('/transactions/send', data);
export const getSpendingAnalytics = (period) => api.get('/transactions/analytics', { params: { period } });

// Payment APIs
export const generateQR = (amount) => api.post('/payments/qr/generate', { amount });
export const scanQR = (qrData) => api.post('/payments/qr/scan', { qrData });
export const getPayments = () => api.get('/payments');
export const refundPayment = (id) => api.post(`/payments/${id}/refund`);

// Merchant APIs
export const registerMerchant = (data) => api.post('/merchants/register', data);
export const getMerchantProfile = () => api.get('/merchants/profile');
export const getMerchantTransactions = () => api.get('/merchants/transactions');
export const generateInvoice = (transactionId) => api.get(`/merchants/invoice/${transactionId}`);
export const getSalesAnalytics = (period) => api.get('/merchants/analytics', { params: { period } });

// Blockchain APIs
export const getBlockchain = () => api.get('/blockchain');
export const verifyTransaction = (hash) => api.get(`/blockchain/verify/${hash}`);
export const getSecurityLogs = () => api.get('/security/logs');

// Admin APIs
export const adminGetUsers = () => api.get('/admin/users');
export const adminBanUser = (id) => api.put(`/admin/users/${id}/ban`);
export const adminActivateUser = (id) => api.put(`/admin/users/${id}/activate`);
export const adminGetTransactions = () => api.get('/admin/transactions');
export const adminFlagTransaction = (id) => api.put(`/admin/transactions/${id}/flag`);
export const adminGetPayments = () => api.get('/admin/payments');
export const adminGetMerchants = () => api.get('/admin/merchants');
export const adminApproveMerchant = (id) => api.put(`/admin/merchants/${id}/approve`);
export const adminSuspendMerchant = (id) => api.put(`/admin/merchants/${id}/suspend`);
export const adminGetSecurityLogs = () => api.get('/admin/security/logs');
export const adminVerifyBlockchain = () => api.post('/admin/blockchain/verify');

export default api;