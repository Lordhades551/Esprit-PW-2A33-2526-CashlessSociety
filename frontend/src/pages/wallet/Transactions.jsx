import React, { useState, useEffect } from 'react';
import { getTransactions } from '../../services/api';

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ type: 'all', startDate: '', endDate: '' });
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchTransactions();
  }, [filters, page]);

  const fetchTransactions = async () => {
    try {
      const res = await getTransactions({ ...filters, page, limit: 20 });
      setTransactions(res.data);
    } catch (err) {
      console.error('Error fetching transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: { padding: '20px' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' },
    card: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    filterBar: { display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' },
    select: { padding: '10px', border: '1px solid #ddd', borderRadius: '5px' },
    input: { padding: '10px', border: '1px solid #ddd', borderRadius: '5px' },
    table: { width: '100%', borderCollapse: 'collapse' },
    th: { textAlign: 'left', padding: '12px', borderBottom: '2px solid #ddd', background: '#f5f5f5' },
    td: { padding: '12px', borderBottom: '1px solid #ddd' },
    hash: { fontFamily: 'monospace', fontSize: '12px', color: '#666' }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Transaction History</h1>
      
      <div style={styles.card}>
        <div style={styles.filterBar}>
          <select style={styles.select} value={filters.type} onChange={(e) => setFilters({...filters, type: e.target.value})}>
            <option value="all">All Types</option>
            <option value="transfer">Transfers</option>
            <option value="payment">Payments</option>
          </select>
          <input type="date" style={styles.input} value={filters.startDate} onChange={(e) => setFilters({...filters, startDate: e.target.value})} />
          <input type="date" style={styles.input} value={filters.endDate} onChange={(e) => setFilters({...filters, endDate: e.target.value})} />
          <button onClick={() => setFilters({...filters})}>Apply Filters</button>
        </div>
        
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Hash</th>
              <th style={styles.th}>Type</th>
              <th style={styles.th}>Amount</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Date</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(tx => (
              <tr key={tx.id}>
                <td style={styles.td}><div style={styles.hash}>{tx.transaction_hash?.substring(0, 16)}...</div></td>
                <td style={styles.td}>{tx.type}</td>
                <td style={styles.td}>${tx.amount}</td>
                <td style={styles.td}>
                  <span style={{ padding: '4px 8px', borderRadius: '4px', background: tx.status === 'completed' ? '#e8f5e9' : '#fff3e0', color: tx.status === 'completed' ? '#4caf50' : '#ff9800' }}>
                    {tx.status}
                  </span>
                </td>
                <td style={styles.td}>{new Date(tx.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Transactions;