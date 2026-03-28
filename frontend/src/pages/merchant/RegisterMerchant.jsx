import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerMerchant } from '../../services/api';

function RegisterMerchant() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    business_name: '',
    business_type: '',
    tax_id: '',
    address: '',
    phone: '',
    website: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await registerMerchant(formData);
      setSuccess('Application submitted! Waiting for admin approval.');
      setTimeout(() => navigate('/merchant/dashboard'), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: { maxWidth: '600px', margin: '50px auto', padding: '30px', background: 'white', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px', textAlign: 'center' },
    input: { width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '5px' },
    button: { width: '100%', padding: '12px', background: '#1976d2', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '10px' },
    error: { background: '#ffebee', color: '#f44336', padding: '10px', borderRadius: '5px', marginBottom: '15px' },
    success: { background: '#e8f5e9', color: '#4caf50', padding: '10px', borderRadius: '5px', marginBottom: '15px' }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Register as Merchant</h1>
      {error && <div style={styles.error}>{error}</div>}
      {success && <div style={styles.success}>{success}</div>}
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Business Name" style={styles.input} value={formData.business_name} onChange={(e) => setFormData({...formData, business_name: e.target.value})} required />
        <input type="text" placeholder="Business Type" style={styles.input} value={formData.business_type} onChange={(e) => setFormData({...formData, business_type: e.target.value})} required />
        <input type="text" placeholder="Tax ID" style={styles.input} value={formData.tax_id} onChange={(e) => setFormData({...formData, tax_id: e.target.value})} required />
        <textarea placeholder="Business Address" style={styles.input} value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} required />
        <input type="tel" placeholder="Phone Number" style={styles.input} value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} required />
        <input type="url" placeholder="Website (optional)" style={styles.input} value={formData.website} onChange={(e) => setFormData({...formData, website: e.target.value})} />
        <button type="submit" style={styles.button} disabled={loading}>{loading ? 'Submitting...' : 'Submit Application'}</button>
      </form>
    </div>
  );
}

export default RegisterMerchant;