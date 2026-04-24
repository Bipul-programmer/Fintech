import React, { useEffect, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { X, Camera, AlertCircle } from 'lucide-react';

const QRScanner = ({ onScan, onClose }) => {
  const [error, setError] = useState(null);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner("reader", { 
      fps: 10, 
      qrbox: { width: 250, height: 250 },
      rememberLastUsedCamera: true,
      aspectRatio: 1.0
    });

    scanner.render(onScanSuccess, onScanFailure);

    function onScanSuccess(decodedText, decodedResult) {
      // Assuming the QR code contains the recipient account or a JSON object
      try {
        const data = JSON.parse(decodedText);
        onScan(data);
      } catch (e) {
        onScan(decodedText); // Just the text if not JSON
      }
      scanner.clear();
      onClose();
    }

    function onScanFailure(error) {
      // Noisy, so we don't log every failure
    }

    return () => {
      scanner.clear().catch(error => console.error("Failed to clear scanner", error));
    };
  }, [onScan, onClose]);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.85)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      backdropFilter: 'blur(10px)',
      padding: '20px'
    }}>
      <div className="glass-card" style={{ 
        maxWidth: '500px', 
        width: '100%', 
        padding: '30px', 
        background: 'white',
        position: 'relative'
      }}>
        <button 
          onClick={onClose}
          style={{ 
            position: 'absolute', 
            top: '15px', 
            right: '15px', 
            background: '#f1f5f9', 
            border: 'none', 
            borderRadius: '50%', 
            width: '36px', 
            height: '36px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{ 
            display: 'inline-flex', 
            padding: '12px', 
            background: 'var(--primary-light)', 
            color: 'var(--primary)', 
            borderRadius: '12px',
            marginBottom: '12px'
          }}>
            <Camera size={24} />
          </div>
          <h2 style={{ fontSize: '20px' }}>Scan QR Code</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Place the code inside the frame to pay</p>
        </div>

        <div id="reader" style={{ 
          borderRadius: '16px', 
          overflow: 'hidden',
          border: 'none !important'
        }}></div>

        <div style={{ 
          marginTop: '24px', 
          padding: '16px', 
          background: '#fff9eb', 
          borderRadius: '12px', 
          display: 'flex', 
          gap: '12px',
          color: '#b45309',
          fontSize: '13px'
        }}>
          <AlertCircle size={18} style={{ flexShrink: 0 }} />
          <p>Only scan codes from trusted sources. Never share your private keys or passwords.</p>
        </div>
      </div>
    </div>
  );
};

export default QRScanner;
