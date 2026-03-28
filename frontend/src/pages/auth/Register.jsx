import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register } from '../../services/api';

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    setError('');
    
    try {
      await register(formData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: { maxWidth: '400px', margin: '50px auto', padding: '30px', background: 'white', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px', textAlign: 'center' },
    input: { width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '5px', fontSize: '16px' },
    button: { width: '100%', padding: '12px', background: '#1976d2', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', cursor: 'pointer', marginTop: '10px' },
    error: { background: '#ffebee', color: '#f44336', padding: '10px', borderRadius: '5px', marginBottom: '15px', textAlign: 'center' }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Register</h1>
      {error && <div style={styles.error}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Username" style={styles.input} value={formData.username} onChange={(e) => setFormData({...formData, username: e.target.value})} required />
        <input type="email" placeholder="Email" style={styles.input} value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
        <input type="tel" placeholder="Phone Number" style={styles.input} value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
        <input type="password" placeholder="Password" style={styles.input} value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required />
        <input type="password" placeholder="Confirm Password" style={styles.input} value={formData.confirmPassword} onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} required />
        <button type="submit" style={styles.button} disabled={loading}>{loading ? 'Creating account...' : 'Register'}</button>
      </form>
      <a href="/login" style={{ display: 'block', textAlign: 'center', marginTop: '15px' }}>Already have an account? Login</a>
      {/* TODO: Add email verification step */}
      {/* TODO: Add terms and conditions checkbox */}
    </div>
  );
}

export default Register;