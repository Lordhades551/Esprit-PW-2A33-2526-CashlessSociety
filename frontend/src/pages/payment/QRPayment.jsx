import React, { useState } from 'react';
import { generateQR, scanQR } from '../../services/api';

function QRPayment() {
  const [amount, setAmount] = useState('');
  const [qrCode, setQrCode] = useState('');
  const [scanning, setScanning] = useState(false);
  const [scannedData, setScannedData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerateQR = async () => {
    setLoading(true);
    try {
      const res = await generateQR(amount);
      setQrCode(res.data.qrCode);
    } catch (err) {
      console.error('Error generating QR:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleScanQR = async () => {
    setScanning(true);
    // Simulate scanning (in real app, use camera)
    setTimeout(async () => {
      try {
        const res = await scanQR('sample-qr-data');
        setScannedData(res.data);
      } catch (err) {
        console.error('Error scanning QR:', err);
      } finally {
        setScanning(false);
      }
    }, 2000);
  };

  const styles = {
    container: { padding: '20px' },
    title: { fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' },
    grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' },
    card: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    qrPlaceholder: { width: '200px', height: '200px', background: '#f0f0f0', margin: '20px auto', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px dashed #ccc' },
    input: { width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '5px' },
    button: { background: '#1976d2', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer', width: '100%', marginTop: '10px' }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>QR Payment</h1>
      
      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>Scan QR to Pay</h3>
          <div style={styles.qrPlaceholder}>
            {scanning ? <p>Scanning...</p> : <p>Camera Preview</p>}
          </div>
          <button style={styles.button} onClick={handleScanQR} disabled={scanning}>
            {scanning ? 'Scanning...' : 'Open Camera'}
          </button>
          {scannedData && (
            <div style={{ marginTop: '15px', padding: '10px', background: '#e8f5e9', borderRadius: '5px' }}>
              <p>Amount: ${scannedData.amount}</p>
              <p>Merchant: {scannedData.merchant}</p>
              <button style={{...styles.button, background: '#4caf50'}}>Confirm Payment</button>
            </div>
          )}
        </div>
        
        <div style={styles.card}>
          <h3>Generate QR Code</h3>
          <input type="number" placeholder="Enter amount" style={styles.input} value={amount} onChange={(e) => setAmount(e.target.value)} />
          <div style={styles.qrPlaceholder}>
            {qrCode ? <img src={qrCode} alt="QR Code" style={{ width: '100%', height: '100%', objectFit: 'contain' }} /> : <p>QR Code Preview</p>}
          </div>
          <button style={styles.button} onClick={handleGenerateQR} disabled={loading || !amount}>
            {loading ? 'Generating...' : 'Generate QR Code'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default QRPayment;