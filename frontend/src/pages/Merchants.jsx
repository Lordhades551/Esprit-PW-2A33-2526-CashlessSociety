import React from 'react';

function Merchants() {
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
    card: {
      background: 'white',
      padding: '20px',
      borderRadius: '10px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      marginBottom: '20px'
    },
    merchantCard: {
      padding: '15px',
      border: '1px solid #eee',
      borderRadius: '8px',
      marginBottom: '10px',
      cursor: 'pointer'
    },
    merchantName: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '5px'
    },
    searchBar: {
      display: 'flex',
      gap: '10px',
      marginBottom: '20px'
    },
    input: {
      flex: 1,
      padding: '10px',
      border: '1px solid #ddd',
      borderRadius: '5px',
      fontSize: '16px'
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Merchants</h1>
      
      <div style={styles.card}>
        <div style={styles.searchBar}>
          <input 
            type="text" 
            placeholder="Search merchants..." 
            style={styles.input}
          />
          <button>Search</button>
        </div>
        
        <div style={styles.merchantCard}>
          <div style={styles.merchantName}>Coffee Shop</div>
          <div>📍 123 Main St</div>
          <div>📞 (555) 123-4567</div>
        </div>
        
        <div style={styles.merchantCard}>
          <div style={styles.merchantName}>Book Store</div>
          <div>📍 456 Oak Ave</div>
          <div>📞 (555) 987-6543</div>
        </div>
        {/* TODO: Display list of merchants from API */}
        {/* TODO: Add merchant registration form */}
        {/* TODO: Show merchant dashboard if user is merchant */}
        {/* TODO: Display sales analytics for merchants */}
      </div>
    </div>
  );
}

export default Merchants;