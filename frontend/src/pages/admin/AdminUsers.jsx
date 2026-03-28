import React, { useState, useEffect } from 'react';
import { adminGetUsers, adminBanUser, adminActivateUser } from '../../services/api';

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await adminGetUsers();
      setUsers(res.data);
    } catch (err) {
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBanUser = async (id) => {
    if (window.confirm('Are you sure you want to ban this user?')) {
      try {
        await adminBanUser(id);
        fetchUsers();
      } catch (err) {
        console.error('Error banning user:', err);
      }
    }
  };

  const handleActivateUser = async (id) => {
    try {
      await adminActivateUser(id);
      fetchUsers();
    } catch (err) {
      console.error('Error activating user:', err);
    }
  };

  const filteredUsers = users.filter(user => 
    user.username?.toLowerCase().includes(search.toLowerCase()) ||
    user.email?.toLowerCase().includes(search.toLowerCase())
  );

  const styles = {
    container: { padding: '20px' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' },
    card: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    searchBar: { marginBottom: '20px', display: 'flex', gap: '10px' },
    input: { flex: 1, padding: '10px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '16px' },
    table: { width: '100%', borderCollapse: 'collapse', overflowX: 'auto' },
    th: { textAlign: 'left', padding: '12px', borderBottom: '2px solid #ddd', background: '#f5f5f5' },
    td: { padding: '12px', borderBottom: '1px solid #ddd' },
    active: { background: '#4caf50', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', display: 'inline-block' },
    banned: { background: '#f44336', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', display: 'inline-block' },
    pending: { background: '#ff9800', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', display: 'inline-block' },
    button: { padding: '5px 10px', margin: '0 5px', border: 'none', borderRadius: '4px', cursor: 'pointer' },
    banBtn: { background: '#f44336', color: 'white' },
    activateBtn: { background: '#4caf50', color: 'white' }
  };

  const getStatusStyle = (status) => {
    switch(status) {
      case 'active': return styles.active;
      case 'banned': return styles.banned;
      default: return styles.pending;
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading users...</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>User Management</h1>
      
      <div style={styles.card}>
        <div style={styles.searchBar}>
          <input 
            type="text" 
            placeholder="Search by username or email..." 
            style={styles.input}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Username</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Role</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>2FA</th>
                <th style={styles.th}>Joined</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.id}>
                  <td style={styles.td}>{user.id}</td>
                  <td style={styles.td}>{user.username}</td>
                  <td style={styles.td}>{user.email}</td>
                  <td style={styles.td}>{user.role}</td>
                  <td style={styles.td}>
                    <span style={getStatusStyle(user.status)}>{user.status}</span>
                  </td>
                  <td style={styles.td}>{user.two_factor_enabled ? '✅' : '❌'}</td>
                  <td style={styles.td}>{new Date(user.created_at).toLocaleDateString()}</td>
                  <td style={styles.td}>
                    {user.status === 'active' ? (
                      <button style={{...styles.button, ...styles.banBtn}} onClick={() => handleBanUser(user.id)}>Ban</button>
                    ) : user.status === 'banned' ? (
                      <button style={{...styles.button, ...styles.activateBtn}} onClick={() => handleActivateUser(user.id)}>Activate</button>
                    ) : (
                      <button style={{...styles.button, ...styles.activateBtn}} onClick={() => handleActivateUser(user.id)}>Approve</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredUsers.length === 0 && (
          <p style={{ textAlign: 'center', padding: '20px' }}>No users found</p>
        )}
      </div>
    </div>
  );
}

export default AdminUsers;