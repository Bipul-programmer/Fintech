import React, { useState } from 'react';
import { CheckCircle2, ReceiptText, Send } from 'lucide-react';
import { transactionService } from '../api';

const Payments = ({ setTransactions, user, setUser, scannedData }) => {
  const [amount, setAmount] = useState(scannedData?.amount || '');
  const [description, setDescription] = useState(scannedData?.description || (scannedData?.account ? `Payment to ${scannedData.account}` : ''));
  const [category, setCategory] = useState(scannedData?.category || 'Other');
  const [recipient, setRecipient] = useState(scannedData?.account || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastBill, setLastBill] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || !description) return;

    setLoading(true);
    setError(null);

    try {
      const response = await transactionService.create({
        type: 'EXPENSE',
        amount: parseFloat(amount),
        category: category,
        description: description,
      });

      const newTx = response.data;

      setTransactions(prev => [newTx, ...prev]);
      
      // Update local user state - better to refetch but this is immediate
      setUser(prev => ({
        ...prev,
        currentBalance: prev.currentBalance - parseFloat(amount)
      }));

      // Generate Mock Bill
      setLastBill({
        billNo: `INV-${newTx._id.slice(-4).toUpperCase()}`,
        amount: amount,
        date: new Date(newTx.createdAt).toISOString().split('T')[0],
        category: category,
        description: description,
        tax: (amount * 0.05).toFixed(2)
      });

      setShowSuccess(true);
      setAmount('');
      setDescription('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (showSuccess && lastBill) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
        <div className="glass-card" style={{ padding: '40px', maxWidth: '450px', width: '100%', textAlign: 'center' }}>
          <div style={{ color: 'var(--secondary)', marginBottom: '20px' }}>
            <CheckCircle2 size={64} style={{ margin: '0 auto' }} />
          </div>
          <h2 style={{ fontSize: '28px', marginBottom: '10px' }}>Payment Successful</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Your transaction has been processed and your bill is ready.</p>
          
          <div style={{ 
            background: '#f8fafc', 
            borderRadius: '16px', 
            padding: '24px', 
            textAlign: 'left',
            marginBottom: '30px',
            border: '1px dashed var(--border-light)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '12px', color: 'var(--text-muted)' }}>
              <span>Transaction Receipt</span>
              <span>{lastBill.billNo}</span>
            </div>
            <div style={{ fontSize: '14px', marginBottom: '8px' }}><strong>Description:</strong> {lastBill.description}</div>
            <div style={{ fontSize: '14px', marginBottom: '8px' }}><strong>Category:</strong> {lastBill.category}</div>
            <div style={{ fontSize: '14px', marginBottom: '20px' }}><strong>Date:</strong> {lastBill.date}</div>
            <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '10px', display: 'flex', justifyContent: 'space-between' }}>
              <span>Subtotal:</span>
              <span>{user.preferredCurrency}{lastBill.amount}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
              <span>Tax (5%):</span>
              <span>{user.preferredCurrency}{lastBill.tax}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontWeight: '800', fontSize: '18px' }}>
              <span>Total:</span>
              <span>{user.preferredCurrency}{(parseFloat(lastBill.amount) + parseFloat(lastBill.tax)).toFixed(2)}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={() => setShowSuccess(false)} className="btn-primary" style={{ flex: 1 }}>New Payment</button>
            <button className="btn-primary" style={{ flex: 1, background: '#f1f5f9', border: '1px solid var(--border-light)', color: 'var(--text-main)' }}>
              <ReceiptText size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} /> Download Bill
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Make a Payment</h1>
        <p style={{ color: 'var(--text-muted)' }}>Send money or record a new expense quickly.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        <div className="glass-card" style={{ padding: '30px' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '24px' }}>
              {error && <div style={{ color: 'red', fontSize: '13px', marginBottom: '16px', textAlign: 'center' }}>{error}</div>}
              <label style={{ display: 'block', fontSize: '14px', color: 'var(--text-muted)', marginBottom: '8px' }}>Recipient Account / Email</label>
              <input 
                type="text" 
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Enter recipient details"
                className="input-field"
                disabled={loading}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '14px', color: 'var(--text-muted)', marginBottom: '8px' }}>Amount</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', fontWeight: '700' }}>{user.preferredCurrency}</span>
                <input 
                  type="number" 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="input-field"
                  disabled={loading}
                  style={{ 
                    paddingLeft: '40px',
                    fontSize: '18px',
                    fontWeight: '700'
                  }} 
                />
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '14px', color: 'var(--text-muted)', marginBottom: '8px' }}>Description</label>
              <input 
                type="text" 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What is this for?"
                className="input-field"
                disabled={loading}
              />
            </div>

            <div style={{ marginBottom: '32px' }}>
              <label style={{ display: 'block', fontSize: '14px', color: 'var(--text-muted)', marginBottom: '8px' }}>Category</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="input-field"
                style={{ appearance: 'none' }}
                disabled={loading}
              >
                <option value="Food">Food & Dining</option>
                <option value="Shopping">Shopping</option>
                <option value="Bills">Bills & Utilities</option>
                <option value="Travel">Travel</option>
                <option value="Health">Health</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', padding: '16px', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
              <Send size={20} /> {loading ? "Processing..." : "Process Payment"}
            </button>
          </form>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass-card" style={{ padding: '24px', background: 'linear-gradient(135deg, var(--primary), var(--primary-hover))', color: 'white' }}>
            <h3 style={{ marginBottom: '16px', color: 'rgba(255,255,255,0.9)' }}>Available Balance</h3>
            <div style={{ fontSize: '36px', fontWeight: '800', marginBottom: '8px' }}>{user.preferredCurrency}{user.currentBalance.toLocaleString()}</div>
            <div style={{ fontSize: '13px', opacity: 0.8 }}>Standard Checking Account (...4492)</div>
          </div>

          <div className="glass-card" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Payment Tips</h3>
            <ul style={{ paddingLeft: '20px', color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.6' }}>
              <li style={{ marginBottom: '8px' }}>Always double-check the recipient's details.</li>
              <li style={{ marginBottom: '8px' }}>Bills are automatically categorized for your insights.</li>
              <li>You can download the official bill as soon as the payment hits successful.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payments;
