import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  // TODO: Get user role from auth context
  const userRole = localStorage.getItem('role') || 'guest';
  const isAdmin = userRole === 'admin';
  const isMerchant = userRole === 'merchant';

  const styles = {
    nav: { background: '#1976d2', padding: '15px 20px', color: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    container: { maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' },
    link: { color: 'white', textDecoration: 'none', padding: '8px 12px', borderRadius: '4px' },
    adminLink: { background: '#ff9800', color: 'white', padding: '8px 12px', borderRadius: '4px', textDecoration: 'none' },
    right: { marginLeft: 'auto', display: 'flex', gap: '15px' },
    logoutBtn: { background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '8px 12px' }
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.link}>Dashboard</Link>
        <Link to="/wallet" style={styles.link}>Wallet</Link>
        <Link to="/transactions" style={styles.link}>Transactions</Link>
        <Link to="/qr-payment" style={styles.link}>QR Pay</Link>
        <Link to="/merchants" style={styles.link}>Merchants</Link>
        <Link to="/blockchain" style={styles.link}>Blockchain</Link>
        
        {isMerchant && (
          <Link to="/merchant/dashboard" style={styles.link}>Merchant Panel</Link>
        )}
        
        {isAdmin && (
          <Link to="/admin" style={styles.adminLink}>Admin Panel</Link>
        )}
        
        <div style={styles.right}>
          {localStorage.getItem('token') ? (
            <>
              <Link to="/profile" style={styles.link}>Profile</Link>
              <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.link}>Login</Link>
              <Link to="/register" style={styles.link}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;