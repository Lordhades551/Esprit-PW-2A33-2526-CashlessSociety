import React, { useState, useEffect } from 'react';
import { getMerchantProfile, getMerchantTransactions, getSalesAnalytics } from '../../services/api';

function MerchantDashboard() {
  const [profile, setProfile] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMerchantData();
  }, []);

  const fetchMerchantData = async () => {
    try {
      const [profileRes, transRes, analyticsRes] = await Promise.all([
        getMerchantProfile(),
        getMerchantTransactions(),
        getSalesAnalytics('week')
      ]);
      setProfile(profileRes.data);
      setTransactions(transRes.data);
      setAnalytics(analyticsRes.data);
    } catch (err) {
      console.error('Error fetching merchant data:', err);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: { padding: '20px' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '20px' },
    statCard: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', textAlign: 'center' },
    statNumber: { fontSize: '32px', fontWeight: 'bold', color: '#1976d2', marginTop: '10px' },
    card: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' },
    transaction: { padding: '10px 0', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between' }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>;
  if (!profile) return <div style={{ textAlign: 'center', padding: '50px' }}>Not a merchant. <a href="/merchant/register">Register as merchant</a></div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Merchant Dashboard</h1>
      <h3>{profile.business_name}</h3>
      
      <div style={styles.grid}>
        <div style={styles.statCard}>
          <h3>Today's Sales</h3>
          <div style={styles.statNumber}>${analytics?.todaySales || 0}</div>
        </div>
        <div style={styles.statCard}>
          <h3>This Week</h3>
          <div style={styles.statNumber}>${analytics?.weeklySales || 0}</div>
        </div>
        <div style={styles.statCard}>
          <h3>Total Transactions</h3>
          <div style={styles.statNumber}>{analytics?.totalTransactions || 0}</div>
        </div>
      </div>
      
      <div style={styles.card}>
        <h3>Recent Transactions</h3>
        {transactions.length === 0 ? (
          <p>No transactions yet</p>
        ) : (
          transactions.slice(0, 5).map(tx => (
            <div key={tx.id} style={styles.transaction}>
              <span>${tx.amount}</span>
              <span>{new Date(tx.created_at).toLocaleString()}</span>
              <span style={{ color: tx.status === 'settled' ? '#4caf50' : '#ff9800' }}>{tx.status}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MerchantDashboard;