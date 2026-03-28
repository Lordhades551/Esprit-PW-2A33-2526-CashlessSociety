import React from 'react';

function Blockchain() {
  const styles = {
    container: {
      padding: '20px'
    },
    title: {
      fontSize: '28px',
      fontWeight: 'bold',
      marginBottom: '20px',
      color: '#333'
    },
    statusCard: {
      background: '#4caf50',
      color: 'white',
      padding: '20px',
      borderRadius: '10px',
      marginBottom: '20px'
    },
    card: {
      background: 'white',
      padding: '20px',
      borderRadius: '10px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      marginBottom: '20px'
    },
    block: {
      padding: '15px',
      border: '1px solid #eee',
      borderRadius: '8px',
      marginBottom: '10px',
      fontFamily: 'monospace'
    },
    hash: {
      fontSize: '12px',
      color: '#666',
      wordBreak: 'break-all'
    },
    button: {
      background: '#1976d2',
      color: 'white',
      padding: '10px 20px',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer'
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Blockchain Explorer</h1>
      
      <div style={styles.statusCard}>
        <strong>✅ Blockchain Status: Verified</strong>
        <p>Last Block: #000000</p>
        <p>Total Blocks: 0</p>
      </div>
      
      <div style={styles.card}>
        <h3>Transaction Verification</h3>
        <input type="text" placeholder="Enter transaction hash to verify" style={{width: '100%', padding: '10px', margin: '10px 0'}} />
        <button style={styles.button}>Verify Transaction</button>
        {/* TODO: Add transaction verification tool */}
      </div>
      
      <div style={styles.card}>
        <h3>Blockchain Ledger</h3>
        <div style={styles.block}>
          <strong>Genesis Block</strong>
          <div style={styles.hash}>Hash: 0000000000000000...</div>
        </div>
        {/* TODO: Display list of blocks with hashes */}
        {/* TODO: Show blockchain integrity status */}
        {/* TODO: Display security logs */}
        {/* TODO: Add suspicious activity alerts */}
      </div>
    </div>
  );
}

export default Blockchain;