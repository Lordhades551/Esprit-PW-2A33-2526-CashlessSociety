import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getWallet, getTransactions, getSpendingAnalytics } from '../../services/api';

function Dashboard() {
  const [wallet, setWallet] = useState({ balance: 0 });
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [walletRes, transRes, analyticsRes] = await Promise.all([
        getWallet(),
        getTransactions({ limit: 5 }),
        getSpendingAnalytics('week')
      ]);
      setWallet(walletRes.data);
      setRecentTransactions(transRes.data);
      setAnalytics(analyticsRes.data);
    } catch (err) {
      console.error('Error fetching dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: { padding: '20px' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px', color: '#333' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '20px' },
    card: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    balanceCard: { background: 'linear-gradient(135deg, #1976d2, #0d47a1)', color: 'white' },
    balance: { fontSize: '36px', fontWeight: 'bold', marginTop: '10px' },
    button: { background: '#ff9800', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer', marginRight: '10px' },
    transaction: { padding: '10px 0', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between' }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Dashboard</h1>
      
      <div style={styles.grid}>
        <div style={{...styles.card, ...styles.balanceCard}}>
          <h3>Wallet Balance</h3>
          <div style={styles.balance}>${wallet.balance?.toLocaleString() || '0.00'}</div>
          <Link to="/wallet"><button style={{...styles.button, marginTop: '15px'}}>View Wallet</button></Link>
        </div>
        
        <div style={styles.card}>
          <h3>Quick Actions</h3>
          <Link to="/send-money"><button style={styles.button}>Send Money</button></Link>
          <Link to="/qr-payment"><button style={styles.button}>Scan QR</button></Link>
        </div>
      </div>
      
      <div style={styles.card}>
        <h3>Recent Transactions</h3>
        {recentTransactions.length === 0 ? (
          <p>No transactions yet</p>
        ) : (
          recentTransactions.map(tx => (
            <div key={tx.id} style={styles.transaction}>
              <span>{tx.type === 'transfer' ? (tx.sender_id === localStorage.getItem('userId') ? 'Sent to' : 'Received from') : tx.type}</span>
              <span style={{ fontWeight: 'bold', color: tx.sender_id === localStorage.getItem('userId') ? '#f44336' : '#4caf50' }}>
                {tx.sender_id === localStorage.getItem('userId') ? '-' : '+'}${tx.amount}
              </span>
            </div>
          ))
        )}
        <Link to="/transactions"><button style={{ marginTop: '15px' }}>View All</button></Link>
      </div>
      
      {analytics && (
        <div style={styles.card}>
          <h3>Spending Analytics (This Week)</h3>
          {/* TODO: Add chart component */}
          <p>Total spent: ${analytics.totalSpent}</p>
          <p>Average transaction: ${analytics.averageAmount}</p>
        </div>
      )}
    </div>
  );
}

export default Dashboard;