import React, { useState, useEffect } from 'react';
import { getPayments, refundPayment } from '../../services/api';

function PaymentHistory() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const res = await getPayments();
      setPayments(res.data);
    } catch (err) {
      console.error('Error fetching payments:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefund = async (id) => {
    if (window.confirm('Are you sure you want to refund this payment?')) {
      try {
        await refundPayment(id);
        fetchPayments();
      } catch (err) {
        console.error('Error refunding payment:', err);
      }
    }
  };

  const styles = {
    container: { padding: '20px' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' },
    card: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    table: { width: '100%', borderCollapse: 'collapse' },
    th: { textAlign: 'left', padding: '12px', borderBottom: '2px solid #ddd', background: '#f5f5f5' },
    td: { padding: '12px', borderBottom: '1px solid #ddd' },
    refundBtn: { background: '#ff9800', color: 'white', padding: '5px 10px', border: 'none', borderRadius: '4px', cursor: 'pointer' }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Payment History</h1>
      
      <div style={styles.card}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Reference</th>
              <th style={styles.th}>Amount</th>
              <th style={styles.th}>Method</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.map(payment => (
              <tr key={payment.id}>
                <td style={styles.td}>{payment.reference}</td>
                <td style={styles.td}>${payment.amount}</td>
                <td style={styles.td}>{payment.payment_type}</td>
                <td style={styles.td}>
                  <span style={{ padding: '4px 8px', borderRadius: '4px', background: payment.status === 'completed' ? '#e8f5e9' : '#fff3e0', color: payment.status === 'completed' ? '#4caf50' : '#ff9800' }}>
                    {payment.status}
                  </span>
                </td>
                <td style={styles.td}>{new Date(payment.created_at).toLocaleString()}</td>
                <td style={styles.td}>
                  {payment.status === 'completed' && (
                    <button style={styles.refundBtn} onClick={() => handleRefund(payment.id)}>Refund</button>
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

export default PaymentHistory;