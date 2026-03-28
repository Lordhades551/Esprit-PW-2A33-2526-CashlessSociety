import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { sendMoney, getWallet } from '../../services/api';

function SendMoney() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ receiver_email: '', amount: '', description: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await sendMoney(formData);
      setSuccess('Money sent successfully!');
      setTimeout(() => navigate('/wallet'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Transaction failed');
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: { maxWidth: '500px', margin: '50px auto', padding: '30px', background: 'white', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px', textAlign: 'center' },
    input: { width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '5px', fontSize: '16px' },
    button: { width: '100%', padding: '12px', background: '#1976d2', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', cursor: 'pointer', marginTop: '10px' },
    error: { background: '#ffebee', color: '#f44336', padding: '10px', borderRadius: '5px', marginBottom: '15px', textAlign: 'center' },
    success: { background: '#e8f5e9', color: '#4caf50', padding: '10px', borderRadius: '5px', marginBottom: '15px', textAlign: 'center' }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Send Money</h1>
      {error && <div style={styles.error}>{error}</div>}
      {success && <div style={styles.success}>{success}</div>}
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Receiver's Email" style={styles.input} value={formData.receiver_email} onChange={(e) => setFormData({...formData, receiver_email: e.target.value})} required />
        <input type="number" placeholder="Amount" style={styles.input} value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} required />
        <input type="text" placeholder="Description (optional)" style={styles.input} value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
        <button type="submit" style={styles.button} disabled={loading}>{loading ? 'Processing...' : 'Send Money'}</button>
      </form>
    </div>
  );
}

export default SendMoney;