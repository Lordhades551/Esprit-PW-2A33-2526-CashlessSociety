import React from 'react';
import Navbar from './Navbar';  // ← Change from "../Navbar" to "./Navbar"

function Layout({ children }) {
  return (
    <div>
      <Navbar />
      <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto', minHeight: 'calc(100vh - 140px)' }}>
        {children}
      </main>
      <footer style={{ textAlign: 'center', padding: '20px', background: '#f5f5f5', marginTop: '40px' }}>
        <p>Cashless Society System &copy; 2024</p>
      </footer>
    </div>
  );
}

export default Layout;