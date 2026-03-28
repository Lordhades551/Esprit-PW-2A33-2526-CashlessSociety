import React, { useState, useEffect } from 'react';
import { adminGetTransactions, adminFlagTransaction } from '../../services/api';

function AdminTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ status: 'all', type: 'all' });

  useEffect(() => {
    fetchTransactions();
  }, [filters]);

  const fetchTransactions = async () => {
    try {
      const res = await adminGetTransactions();
      let filtered = res.data;
      if (filters.status !== 'all') {
        filtered = filtered.filter(t => t.status === filters.status);
      }
      if (filters.type !== 'all') {
        filtered = filtered.filter(t => t.type === filters.type);
      }
      setTransactions(filtered);
    } catch (err) {
      console.error('Error fetching transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFlagTransaction = async (id) => {
    try {
      await adminFlagTransaction(id);
      fetchTransactions();
    } catch (err) {
      console.error('Error flagging transaction:', err);
    }
  };

  const styles = {
    container: { padding: '20px' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' },
    card: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    filterBar: { display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' },
    select: { padding: '10px', border: '1px solid #ddd', borderRadius: '5px' },
    table: { width: '100%', borderCollapse: 'collapse', overflowX: 'auto' },
    th: { textAlign: 'left', padding: '12px', borderBottom: '2px solid #ddd', background: '#f5f5f5' },
    td: { padding: '12px', borderBottom: '1px solid #ddd' },
    suspicious: { background: '#ffebee' },
    completed: { background: '#e8f5e9', color: '#4caf50', padding: '4px 8px', borderRadius: '4px', display: 'inline-block' },
    pending: { background: '#fff3e0', color: '#ff9800', padding: '4px 8px', borderRadius: '4px', display: 'inline-block' },
    failed: { background: '#ffebee', color: '#f44336', padding: '4px 8px', borderRadius: '4px', display: 'inline-block' },
    flagBtn: { background: '#ff9800', color: 'white', padding: '5px 10px', border: 'none', borderRadius: '4px', cursor: 'pointer' },
    hash: { fontFamily: 'monospace', fontSize: '12px' }
  };

  const getStatusStyle = (status) => {
    switch(status) {
      case 'completed': return styles.completed;
      case 'pending': return styles.pending;
      case 'failed': return styles.failed;
      default: return {};
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading transactions...</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Transaction Monitor</h1>
      
      <div style={styles.card}>
        <div style={styles.filterBar}>
          <select style={styles.select} value={filters.status} onChange={(e) => setFilters({...filters, status: e.target.value})}>
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="suspicious">Suspicious</option>
          </select>
          <select style={styles.select} value={filters.type} onChange={(e) => setFilters({...filters, type: e.target.value})}>
            <option value="all">All Types</option>
            <option value="transfer">Transfers</option>
            <option value="payment">Payments</option>
          </select>
        </div>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Hash</th>
                <th style={styles.th}>Sender</th>
                <th style={styles.th}>Receiver</th>
                <th style={styles.th}>Amount</th>
                <th style={styles.th}>Type</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(tx => (
                <tr key={tx.id} style={tx.status === 'suspicious' ? styles.suspicious : {}}>
                  <td style={styles.td}><div style={styles.hash}>{tx.transaction_hash?.substring(0, 16)}...</div></td>
                  <td style={styles.td}>{tx.sender_email || tx.sender_id}</td>
                  <td style={styles.td}>{tx.receiver_email || tx.receiver_id}</td>
                  <td style={styles.td}>${tx.amount}</td>
                  <td style={styles.td}>{tx.type}</td>
                  <td style={styles.td}><span style={getStatusStyle(tx.status)}>{tx.status}</span></td>
                  <td style={styles.td}>{new Date(tx.created_at).toLocaleString()}</td>
                  <td style={styles.td}>
                    {tx.status !== 'suspicious' && (
                      <button style={styles.flagBtn} onClick={() => handleFlagTransaction(tx.id)}>Flag</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {transactions.length === 0 && (
          <p style={{ textAlign: 'center', padding: '20px' }}>No transactions found</p>
        )}
      </div>
    </div>
  );
}

export default AdminTransactions;