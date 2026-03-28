import React, { useState, useEffect } from 'react';
import { adminGetPayments, refundPayment } from '../../services/api';

function AdminPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const res = await adminGetPayments();
      setPayments(res.data);
    } catch (err) {
      console.error('Error fetching payments:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefund = async (id) => {
    if (window.confirm('Refund this payment?')) {
      try {
        await refundPayment(id);
        fetchPayments();
      } catch (err) {
        console.error('Error refunding payment:', err);
      }
    }
  };

  const filteredPayments = filter === 'all' ? payments : payments.filter(p => p.status === filter);

  const styles = {
    container: { padding: '20px' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' },
    card: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    filterBar: { display: 'flex', gap: '10px', marginBottom: '20px' },
    select: { padding: '10px', border: '1px solid #ddd', borderRadius: '5px' },
    table: { width: '100%', borderCollapse: 'collapse', overflowX: 'auto' },
    th: { textAlign: 'left', padding: '12px', borderBottom: '2px solid #ddd', background: '#f5f5f5' },
    td: { padding: '12px', borderBottom: '1px solid #ddd' },
    refundBtn: { background: '#ff9800', color: 'white', padding: '5px 10px', border: 'none', borderRadius: '4px', cursor: 'pointer' }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading payments...</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Payment Management</h1>
      
      <div style={styles.card}>
        <div style={styles.filterBar}>
          <select style={styles.select} value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Payments</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="refunded">Refunded</option>
            <option value="failed">Failed</option>
          </select>
        </div>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Reference</th>
                <th style={styles.th}>User</th>
                <th style={styles.th}>Merchant</th>
                <th style={styles.th}>Amount</th>
                <th style={styles.th}>Method</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map(payment => (
                <tr key={payment.id}>
                  <td style={styles.td}>{payment.reference}</td>
                  <td style={styles.td}>{payment.user_email || payment.user_id}</td>
                  <td style={styles.td}>{payment.merchant_name || 'N/A'}</td>
                  <td style={styles.td}>${payment.amount}</td>
                  <td style={styles.td}>{payment.payment_type}</td>
                  <td style={styles.td}>{payment.status}</td>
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
    </div>
  );
}

export default AdminPayments;