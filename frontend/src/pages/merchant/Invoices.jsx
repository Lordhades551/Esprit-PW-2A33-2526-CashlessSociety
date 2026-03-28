import React, { useState, useEffect } from 'react';
import { getMerchantTransactions, generateInvoice } from '../../services/api';

function Invoices() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const res = await getMerchantTransactions();
      setTransactions(res.data);
    } catch (err) {
      console.error('Error fetching transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateInvoice = async (transactionId) => {
    try {
      const res = await generateInvoice(transactionId);
      const blob = new Blob([res.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      window.open(url);
    } catch (err) {
      console.error('Error generating invoice:', err);
    }
  };

  const styles = {
    container: { padding: '20px' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' },
    card: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    table: { width: '100%', borderCollapse: 'collapse' },
    th: { textAlign: 'left', padding: '12px', borderBottom: '2px solid #ddd', background: '#f5f5f5' },
    td: { padding: '12px', borderBottom: '1px solid #ddd' },
    button: { background: '#1976d2', color: 'white', padding: '5px 10px', border: 'none', borderRadius: '4px', cursor: 'pointer' }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Invoices</h1>
      
      <div style={styles.card}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Transaction ID</th>
              <th style={styles.th}>Amount</th>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Invoice</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(tx => (
              <tr key={tx.id}>
                <td style={styles.td}>{tx.transaction_id}</td>
                <td style={styles.td}>${tx.amount}</td>
                <td style={styles.td}>{new Date(tx.created_at).toLocaleDateString()}</td>
                <td style={styles.td}>{tx.status}</td>
                <td style={styles.td}>
                  {tx.status === 'settled' && (
                    <button style={styles.button} onClick={() => handleGenerateInvoice(tx.transaction_id)}>Download Invoice</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Invoices;