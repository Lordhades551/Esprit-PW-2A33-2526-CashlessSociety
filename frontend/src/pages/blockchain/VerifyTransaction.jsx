import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { verifyTransaction } from '../../services/api';

function VerifyTransaction() {
  const { hash } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (hash) {
      fetchVerification();
    }
  }, [hash]);

  const fetchVerification = async () => {
    try {
      const res = await verifyTransaction(hash);
      setResult(res.data);
    } catch (err) {
      console.error('Error verifying transaction:', err);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: { maxWidth: '600px', margin: '50px auto', padding: '30px', background: 'white', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px', textAlign: 'center' },
    verified: { background: '#e8f5e9', color: '#4caf50', padding: '15px', borderRadius: '8px', textAlign: 'center', marginBottom: '20px' },
    invalid: { background: '#ffebee', color: '#f44336', padding: '15px', borderRadius: '8px', textAlign: 'center', marginBottom: '20px' },
    hash: { fontFamily: 'monospace', wordBreak: 'break-all', background: '#f5f5f5', padding: '10px', borderRadius: '5px' }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Verifying...</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Transaction Verification</h1>
      
      {result?.verified ? (
        <div style={styles.verified}>
          <strong>✓ Transaction Verified</strong>
          <p>This transaction is recorded on the blockchain</p>
        </div>
      ) : (
        <div style={styles.invalid}>
          <strong>✗ Transaction Not Found</strong>
          <p>This transaction hash could not be verified</p>
        </div>
      )}
      
      <div style={styles.hash}>
        <strong>Transaction Hash:</strong><br />
        {hash}
      </div>
      
      {result?.block && (
        <div style={{ marginTop: '20px' }}>
          <p><strong>Block:</strong> #{result.block.block_index}</p>
          <p><strong>Timestamp:</strong> {new Date(result.block.timestamp * 1000).toLocaleString()}</p>
          <p><strong>Amount:</strong> ${result.transaction?.amount}</p>
        </div>
      )}
    </div>
  );
}

export default VerifyTransaction;