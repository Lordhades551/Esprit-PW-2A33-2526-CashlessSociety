import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, verify2FA } from '../../services/api';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [show2FA, setShow2FA] = useState(false);
  const [code2FA, setCode2FA] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await login(formData.email, formData.password);
      if (response.data.requires2FA) {
        setShow2FA(true);
      } else {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('role', response.data.role);
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify2FA = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await verify2FA(code2FA);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('role', response.data.role);
      navigate('/');
    } catch (err) {
      setError('Invalid 2FA code');
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: { maxWidth: '400px', margin: '50px auto', padding: '30px', background: 'white', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px', textAlign: 'center', color: '#333' },
    input: { width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '5px', fontSize: '16px' },
    button: { width: '100%', padding: '12px', background: '#1976d2', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', cursor: 'pointer', marginTop: '10px' },
    error: { background: '#ffebee', color: '#f44336', padding: '10px', borderRadius: '5px', marginBottom: '15px', textAlign: 'center' }
  };

  if (show2FA) {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>2FA Verification</h1>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleVerify2FA}>
          <input type="text" placeholder="Enter 6-digit code" style={styles.input} value={code2FA} onChange={(e) => setCode2FA(e.target.value)} required />
          <button type="submit" style={styles.button} disabled={loading}>{loading ? 'Verifying...' : 'Verify'}</button>
        </form>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Login</h1>
      {error && <div style={styles.error}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" style={styles.input} value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
        <input type="password" placeholder="Password" style={styles.input} value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required />
        <button type="submit" style={styles.button} disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
      </form>
      <a href="/register" style={{ display: 'block', textAlign: 'center', marginTop: '15px', color: '#1976d2' }}>Don't have an account? Register</a>
      {/* TODO: Add "Forgot Password" link */}
    </div>
  );
}

export default Login;