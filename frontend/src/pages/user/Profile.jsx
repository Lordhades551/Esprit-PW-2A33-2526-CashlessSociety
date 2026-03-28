import React, { useState, useEffect } from 'react';
import { getProfile, updateProfile, changePassword, setup2FA, verify2FASetup } from '../../services/api';

function Profile() {
  const [profile, setProfile] = useState({ username: '', email: '', phone: '', full_name: '', address: '' });
  const [editing, setEditing] = useState(false);
  const [show2FA, setShow2FA] = useState(false);
  const [qrCode, setQrCode] = useState('');
  const [twoFACode, setTwoFACode] = useState('');
  const [passwordData, setPasswordData] = useState({ current: '', new: '', confirm: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await getProfile();
      setProfile(res.data);
    } catch (err) {
      console.error('Error fetching profile:', err);
    }
  };

  const handleUpdateProfile = async () => {
    try {
      await updateProfile(profile);
      setEditing(false);
      setMessage('Profile updated successfully');
    } catch (err) {
      setError('Failed to update profile');
    }
  };

  const handleChangePassword = async () => {
    if (passwordData.new !== passwordData.confirm) {
      setError('New passwords do not match');
      return;
    }
    try {
      await changePassword({ current: passwordData.current, new: passwordData.new });
      setMessage('Password changed successfully');
      setPasswordData({ current: '', new: '', confirm: '' });
    } catch (err) {
      setError('Failed to change password');
    }
  };

  const handleSetup2FA = async () => {
    try {
      const res = await setup2FA();
      setQrCode(res.data.qrCode);
      setShow2FA(true);
    } catch (err) {
      setError('Failed to setup 2FA');
    }
  };

  const handleVerify2FA = async () => {
    try {
      await verify2FASetup(twoFACode);
      setShow2FA(false);
      setMessage('2FA enabled successfully');
    } catch (err) {
      setError('Invalid 2FA code');
    }
  };

  const styles = {
    container: { padding: '20px' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' },
    card: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' },
    input: { width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '5px' },
    button: { padding: '10px 20px', background: '#1976d2', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginRight: '10px' },
    success: { background: '#e8f5e9', color: '#4caf50', padding: '10px', borderRadius: '5px', marginBottom: '15px' },
    error: { background: '#ffebee', color: '#f44336', padding: '10px', borderRadius: '5px', marginBottom: '15px' }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>My Profile</h1>
      
      {message && <div style={styles.success}>{message}</div>}
      {error && <div style={styles.error}>{error}</div>}
      
      <div style={styles.card}>
        <h3>Personal Information</h3>
        {editing ? (
          <>
            <input type="text" placeholder="Full Name" style={styles.input} value={profile.full_name || ''} onChange={(e) => setProfile({...profile, full_name: e.target.value})} />
            <input type="text" placeholder="Phone Number" style={styles.input} value={profile.phone || ''} onChange={(e) => setProfile({...profile, phone: e.target.value})} />
            <textarea placeholder="Address" style={styles.input} value={profile.address || ''} onChange={(e) => setProfile({...profile, address: e.target.value})} />
            <button style={styles.button} onClick={handleUpdateProfile}>Save</button>
            <button style={{...styles.button, background: '#999'}} onClick={() => setEditing(false)}>Cancel</button>
          </>
        ) : (
          <>
            <p><strong>Username:</strong> {profile.username}</p>
            <p><strong>Email:</strong> {profile.email}</p>
            <p><strong>Phone:</strong> {profile.phone || 'Not set'}</p>
            <p><strong>Full Name:</strong> {profile.full_name || 'Not set'}</p>
            <p><strong>Address:</strong> {profile.address || 'Not set'}</p>
            <button style={styles.button} onClick={() => setEditing(true)}>Edit Profile</button>
          </>
        )}
      </div>
      
      <div style={styles.card}>
        <h3>Security</h3>
        <h4>Change Password</h4>
        <input type="password" placeholder="Current Password" style={styles.input} value={passwordData.current} onChange={(e) => setPasswordData({...passwordData, current: e.target.value})} />
        <input type="password" placeholder="New Password" style={styles.input} value={passwordData.new} onChange={(e) => setPasswordData({...passwordData, new: e.target.value})} />
        <input type="password" placeholder="Confirm New Password" style={styles.input} value={passwordData.confirm} onChange={(e) => setPasswordData({...passwordData, confirm: e.target.value})} />
        <button style={styles.button} onClick={handleChangePassword}>Change Password</button>
        
        <h4 style={{ marginTop: '20px' }}>Two-Factor Authentication</h4>
        {show2FA ? (
          <>
            <img src={qrCode} alt="2FA QR Code" style={{ width: '200px', margin: '10px 0' }} />
            <input type="text" placeholder="Enter 6-digit code" style={styles.input} value={twoFACode} onChange={(e) => setTwoFACode(e.target.value)} />
            <button style={styles.button} onClick={handleVerify2FA}>Verify & Enable 2FA</button>
          </>
        ) : (
          <button style={styles.button} onClick={handleSetup2FA}>Enable 2FA</button>
        )}
      </div>
    </div>
  );
}

export default Profile;