import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminGetUsers, adminGetTransactions, adminGetMerchants, adminGetSecurityLogs } from '../../services/api';

function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    transactions: 0,
    merchants: 0,
    pendingMerchants: 0,
    suspiciousTransactions: 0,
    securityAlerts: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [users, transactions, merchants, security] = await Promise.all([
        adminGetUsers(),
        adminGetTransactions(),
        adminGetMerchants(),
        adminGetSecurityLogs()
      ]);
      
      setStats({
        users: users.data.length,
        transactions: transactions.data.length,
        merchants: merchants.data.filter(m => m.status === 'active').length,
        pendingMerchants: merchants.data.filter(m => m.status === 'pending').length,
        suspiciousTransactions: transactions.data.filter(t => t.status === 'suspicious').length,
        securityAlerts: security.data.filter(l => l.severity === 'critical').length
      });
    } catch (err) {
      console.error('Error fetching stats:', err);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: { padding: '20px' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px', color: '#333' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '30px' },
    statCard: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', textAlign: 'center', cursor: 'pointer', transition: 'transform 0.2s' },
    statNumber: { fontSize: '36px', fontWeight: 'bold', color: '#1976d2', marginTop: '10px' },
    warning: { color: '#ff9800' },
    critical: { color: '#f44336' },
    card: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' },
    sectionTitle: { fontSize: '20px', fontWeight: 'bold', marginBottom: '15px' }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading dashboard...</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Admin Dashboard</h1>
      
      <div style={styles.grid}>
        <Link to="/admin/users" style={{ textDecoration: 'none' }}>
          <div style={styles.statCard}>
            <h3>Total Users</h3>
            <div style={styles.statNumber}>{stats.users}</div>
          </div>
        </Link>
        
        <Link to="/admin/transactions" style={{ textDecoration: 'none' }}>
          <div style={styles.statCard}>
            <h3>Total Transactions</h3>
            <div style={styles.statNumber}>{stats.transactions}</div>
            {stats.suspiciousTransactions > 0 && (
              <div style={{ color: '#f44336', fontSize: '14px', marginTop: '5px' }}>
                ⚠️ {stats.suspiciousTransactions} suspicious
              </div>
            )}
          </div>
        </Link>
        
        <Link to="/admin/merchants" style={{ textDecoration: 'none' }}>
          <div style={styles.statCard}>
            <h3>Active Merchants</h3>
            <div style={styles.statNumber}>{stats.merchants}</div>
            {stats.pendingMerchants > 0 && (
              <div style={{ color: '#ff9800', fontSize: '14px', marginTop: '5px' }}>
                ⏳ {stats.pendingMerchants} pending approval
              </div>
            )}
          </div>
        </Link>
        
        <Link to="/admin/security" style={{ textDecoration: 'none' }}>
          <div style={styles.statCard}>
            <h3>Security Alerts</h3>
            <div style={{...styles.statNumber, ...(stats.securityAlerts > 0 ? styles.critical : {})}}>
              {stats.securityAlerts}
            </div>
          </div>
        </Link>
      </div>
      
      <div style={styles.card}>
        <h3 style={styles.sectionTitle}>Quick Actions</h3>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <Link to="/admin/users"><button>Manage Users</button></Link>
          <Link to="/admin/transactions"><button>Review Transactions</button></Link>
          <Link to="/admin/merchants"><button>Approve Merchants</button></Link>
          <Link to="/admin/security"><button>View Security Logs</button></Link>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;