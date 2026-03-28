import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getWallet, getTransactions } from '../../services/api';

function Wallet() {
  const [wallet, setWallet] = useState({ balance: 0, currency: 'USD' });
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWalletData();
  }, [filter]);

  const fetchWalletData = async () => {
    try {
      const [walletRes, transRes] = await Promise.all([
        getWallet(),
        getTransactions({ type: filter !== 'all' ? filter : null })
      ]);
      setWallet(walletRes.data);
      setTransactions(transRes.data);
    } catch (err) {
      console.error('Error fetching wallet:', err);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: { padding: '20px' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' },
    balanceCard: { background: 'linear-gradient(135deg, #1976d2, #0d47a1)', color: 'white', padding: '30px', borderRadius: '15px', marginBottom: '30px', textAlign: 'center' },
    balance: { fontSize: '48px', fontWeight: 'bold', marginTop: '10px' },
    card: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    filterBar: { display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' },
    filterBtn: { padding: '8px 16px', background: '#f0f0f0', border: 'none', borderRadius: '5px', cursor: 'pointer' },
    activeFilter: { background: '#1976d2', color: 'white' },
    transaction: { padding: '15px 0', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    sendBtn: { background: '#ff9800', color: 'white', padding: '12px 24px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px' }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>My Wallet</h1>
      
      <div style={styles.balanceCard}>
        <h3>Current Balance</h3>
        <div style={styles.balance}>{wallet.currency} {wallet.balance?.toLocaleString()}</div>
        <Link to="/send-money"><button style={styles.sendBtn}>Send Money</button></Link>
      </div>
      
      <div style={styles.card}>
        <h3>Transaction History</h3>
        <div style={styles.filterBar}>
          <button style={{...styles.filterBtn, ...(filter === 'all' && styles.activeFilter)}} onClick={() => setFilter('all')}>All</button>
          <button style={{...styles.filterBtn, ...(filter === 'transfer' && styles.activeFilter)}} onClick={() => setFilter('transfer')}>Transfers</button>
          <button style={{...styles.filterBtn, ...(filter === 'payment' && styles.activeFilter)}} onClick={() => setFilter('payment')}>Payments</button>
          <button style={{...styles.filterBtn, ...(filter === 'received' && styles.activeFilter)}} onClick={() => setFilter('received')}>Received</button>
        </div>
        
        {transactions.length === 0 ? (
          <p>No transactions found</p>
        ) : (
          transactions.map(tx => (
            <div key={tx.id} style={styles.transaction}>
              <div>
                <strong>{tx.type === 'transfer' ? (tx.sender_id === localStorage.getItem('userId') ? 'Sent to' : 'Received from') : tx.type}</strong>
                <div style={{ fontSize: '12px', color: '#666' }}>{new Date(tx.created_at).toLocaleString()}</div>
                {tx.description && <div style={{ fontSize: '12px' }}>{tx.description}</div>}
              </div>
              <div style={{ fontWeight: 'bold', color: tx.sender_id === localStorage.getItem('userId') ? '#f44336' : '#4caf50', fontSize: '18px' }}>
                {tx.sender_id === localStorage.getItem('userId') ? '-' : '+'}{wallet.currency} {tx.amount}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Wallet;