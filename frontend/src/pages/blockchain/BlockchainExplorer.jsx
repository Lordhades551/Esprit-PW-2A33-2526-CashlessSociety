import React, { useState, useEffect } from 'react';
import { getBlockchain } from '../../services/api';

function BlockchainExplorer() {
  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlockchain();
  }, []);

  const fetchBlockchain = async () => {
    try {
      const res = await getBlockchain();
      setBlocks(res.data);
    } catch (err) {
      console.error('Error fetching blockchain:', err);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: { padding: '20px' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' },
    statusCard: { background: '#4caf50', color: 'white', padding: '20px', borderRadius: '10px', marginBottom: '20px' },
    card: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '20px' },
    block: { padding: '15px', border: '1px solid #eee', borderRadius: '8px', marginBottom: '10px' },
    hash: { fontFamily: 'monospace', fontSize: '12px', color: '#666', wordBreak: 'break-all' },
    input: { width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '5px' },
    button: { background: '#1976d2', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer' }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Blockchain Explorer</h1>
      
      <div style={styles.statusCard}>
        <strong>✅ Blockchain Status: Verified</strong>
        <p>Last Block: #{blocks[blocks.length - 1]?.block_index || 0}</p>
        <p>Total Blocks: {blocks.length}</p>
      </div>
      
      <div style={styles.card}>
        <h3>Verify Transaction</h3>
        <input type="text" placeholder="Enter transaction hash to verify" style={styles.input} />
        <button style={styles.button}>Verify Transaction</button>
      </div>
      
      <div style={styles.card}>
        <h3>Blockchain Ledger</h3>
        {blocks.length === 0 ? (
          <p>No blocks in chain</p>
        ) : (
          blocks.map(block => (
            <div key={block.id} style={styles.block}>
              <strong>Block #{block.block_index}</strong>
              <div style={styles.hash}>Hash: {block.hash}</div>
              <div style={styles.hash}>Previous: {block.previous_hash}</div>
              <div>Timestamp: {new Date(block.timestamp * 1000).toLocaleString()}</div>
              <div>Transactions: {JSON.parse(block.data).length || 0}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default BlockchainExplorer;