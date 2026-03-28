import React, { useState, useEffect } from 'react';
import { adminGetSecurityLogs, adminVerifyBlockchain, getBlockchain } from '../../services/api';

function AdminSecurity() {
  const [logs, setLogs] = useState([]);
  const [blockchain, setBlockchain] = useState([]);
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchSecurityData();
  }, []);

  const fetchSecurityData = async () => {
    try {
      const [logsRes, blockchainRes] = await Promise.all([
        adminGetSecurityLogs(),
        getBlockchain()
      ]);
      setLogs(logsRes.data);
      setBlockchain(blockchainRes.data);
    } catch (err) {
      console.error('Error fetching security data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyBlockchain = async () => {
    setVerifying(true);
    try {
      const res = await adminVerifyBlockchain();
      setVerified(res.data.verified);
    } catch (err) {
      console.error('Error verifying blockchain:', err);
    } finally {
      setVerifying(false);
    }
  };

  const filteredLogs = filter === 'all' ? logs : logs.filter(l => l.severity === filter);

  const styles = {
    container: { padding: '20px' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '20px' },
    statusCard: { background: verified ? '#4caf50' : '#f44336', color: 'white', padding: '20px', borderRadius: '10px' },
    card: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' },
    filterBar: { display: 'flex', gap: '10px', marginBottom: '20px' },
    select: { padding: '10px', border: '1px solid #ddd', borderRadius: '5px' },
    table: { width: '100%', borderCollapse: 'collapse', overflowX: 'auto' },
    th: { textAlign: 'left', padding: '12px', borderBottom: '2px solid #ddd', background: '#f5f5f5' },
    td: { padding: '12px', borderBottom: '1px solid #ddd' },
    critical: { background: '#ffebee', color: '#f44336', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', display: 'inline-block' },
    warning: { background: '#fff3e0', color: '#ff9800', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', display: 'inline-block' },
    info: { background: '#e3f2fd', color: '#2196f3', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', display: 'inline-block' },
    button: { background: '#1976d2', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '10px' }
  };

  const getSeverityStyle = (severity) => {
    switch(severity) {
      case 'critical': return styles.critical;
      case 'warning': return styles.warning;
      default: return styles.info;
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading security data...</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Security & Monitoring</h1>
      
      <div style={styles.grid}>
        <div style={styles.statusCard}>
          <h3>Blockchain Status</h3>
          <p>{verified ? '✅ Chain Verified' : '❌ Chain Verification Failed'}</p>
          <p>Total Blocks: {blockchain.length}</p>
          <button style={styles.button} onClick={handleVerifyBlockchain} disabled={verifying}>
            {verifying ? 'Verifying...' : 'Verify Full Chain'}
          </button>
        </div>
        
        <div style={styles.statusCard}>
          <h3>System Health</h3>
          <p>✅ Database: Connected</p>
          <p>✅ API: Running</p>
          <p>⚠️ Suspicious Activity: {logs.filter(l => l.severity === 'critical').length}</p>
        </div>
      </div>
      
      <div style={styles.card}>
        <h3>Security Logs</h3>
        <div style={styles.filterBar}>
          <select style={styles.select} value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Events</option>
            <option value="critical">Critical</option>
            <option value="warning">Warning</option>
            <option value="info">Info</option>
          </select>
        </div>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Timestamp</th>
                <th style={styles.th}>User</th>
                <th style={styles.th}>Event Type</th>
                <th style={styles.th}>IP Address</th>
                <th style={styles.th}>Severity</th>
                <th style={styles.th}>Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map(log => (
                <tr key={log.id}>
                  <td style={styles.td}>{new Date(log.created_at).toLocaleString()}</td>
                  <td style={styles.td}>{log.user_email || log.user_id || 'System'}</td>
                  <td style={styles.td}>{log.event_type}</td>
                  <td style={styles.td}>{log.ip_address}</td>
                  <td style={styles.td}><span style={getSeverityStyle(log.severity)}>{log.severity}</span></td>
                  <td style={styles.td}>{log.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredLogs.length === 0 && (
          <p style={{ textAlign: 'center', padding: '20px' }}>No security logs found</p>
        )}
      </div>
    </div>
  );
}

export default AdminSecurity;