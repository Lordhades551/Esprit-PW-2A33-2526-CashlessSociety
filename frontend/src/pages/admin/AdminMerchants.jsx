import React, { useState, useEffect } from 'react';
import { adminGetMerchants, adminApproveMerchant, adminSuspendMerchant } from '../../services/api';

function AdminMerchants() {
  const [merchants, setMerchants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchMerchants();
  }, []);

  const fetchMerchants = async () => {
    try {
      const res = await adminGetMerchants();
      setMerchants(res.data);
    } catch (err) {
      console.error('Error fetching merchants:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await adminApproveMerchant(id);
      fetchMerchants();
    } catch (err) {
      console.error('Error approving merchant:', err);
    }
  };

  const handleSuspend = async (id) => {
    if (window.confirm('Suspend this merchant?')) {
      try {
        await adminSuspendMerchant(id);
        fetchMerchants();
      } catch (err) {
        console.error('Error suspending merchant:', err);
      }
    }
  };

  const filteredMerchants = filter === 'all' ? merchants : merchants.filter(m => m.status === filter);

  const styles = {
    container: { padding: '20px' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' },
    card: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    filterBar: { display: 'flex', gap: '10px', marginBottom: '20px' },
    select: { padding: '10px', border: '1px solid #ddd', borderRadius: '5px' },
    merchantCard: { border: '1px solid #eee', borderRadius: '8px', padding: '15px', marginBottom: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' },
    pending: { background: '#ff9800', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', display: 'inline-block' },
    active: { background: '#4caf50', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', display: 'inline-block' },
    suspended: { background: '#f44336', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', display: 'inline-block' },
    approveBtn: { background: '#4caf50', color: 'white', padding: '5px 15px', border: 'none', borderRadius: '4px', cursor: 'pointer', margin: '0 5px' },
    suspendBtn: { background: '#f44336', color: 'white', padding: '5px 15px', border: 'none', borderRadius: '4px', cursor: 'pointer', margin: '0 5px' }
  };

  const getStatusStyle = (status) => {
    switch(status) {
      case 'active': return styles.active;
      case 'suspended': return styles.suspended;
      default: return styles.pending;
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading merchants...</div>;

  const pendingMerchants = filteredMerchants.filter(m => m.status === 'pending');
  const activeMerchants = filteredMerchants.filter(m => m.status === 'active');

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Merchant Management</h1>
      
      <div style={styles.card}>
        <div style={styles.filterBar}>
          <select style={styles.select} value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Merchants</option>
            <option value="pending">Pending Approval</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
        
        {pendingMerchants.length > 0 && (
          <>
            <h3>Pending Approvals ({pendingMerchants.length})</h3>
            {pendingMerchants.map(merchant => (
              <div key={merchant.id} style={styles.merchantCard}>
                <div>
                  <strong>{merchant.business_name}</strong>
                  <p>Owner: {merchant.owner_email || merchant.user_id}</p>
                  <p>Type: {merchant.business_type}</p>
                  <span style={getStatusStyle(merchant.status)}>{merchant.status}</span>
                </div>
                <div>
                  <button style={styles.approveBtn} onClick={() => handleApprove(merchant.id)}>Approve</button>
                  <button style={styles.suspendBtn} onClick={() => handleSuspend(merchant.id)}>Reject</button>
                </div>
              </div>
            ))}
          </>
        )}
        
        {activeMerchants.length > 0 && (
          <>
            <h3 style={{ marginTop: '30px' }}>Active Merchants ({activeMerchants.length})</h3>
            {activeMerchants.map(merchant => (
              <div key={merchant.id} style={styles.merchantCard}>
                <div>
                  <strong>{merchant.business_name}</strong>
                  <p>Owner: {merchant.owner_email || merchant.user_id}</p>
                  <p>Total Sales: ${merchant.total_sales || 0}</p>
                  <span style={getStatusStyle(merchant.status)}>{merchant.status}</span>
                </div>
                <div>
                  <button style={styles.suspendBtn} onClick={() => handleSuspend(merchant.id)}>Suspend</button>
                </div>
              </div>
            ))}
          </>
        )}
        
        {filteredMerchants.length === 0 && (
          <p style={{ textAlign: 'center', padding: '20px' }}>No merchants found</p>
        )}
      </div>
    </div>
  );
}

export default AdminMerchants;