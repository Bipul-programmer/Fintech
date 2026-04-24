import React, { useState } from 'react';
import { Rocket, Wallet, TrendingUp, ArrowRight } from 'lucide-react';
import { authService } from '../api';

const Onboarding = ({ user, onComplete }) => {
  const [balance, setBalance] = useState('');
  const [income, setIncome] = useState('');
  const [currency, setCurrency] = useState('INR');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (balance === '' || income === '') return;

    setLoading(true);
    setError(null);

    try {
      const response = await authService.updateProfile({
        currentBalance: parseFloat(balance),
        monthlyIncome: parseFloat(income),
        preferredCurrency: currency,
        hasCompletedOnboarding: true
      });
      
      if (response.success) {
        onComplete(response.data);
      } else {
        setError(response.message || "Failed to update profile");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="onboarding-container" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'var(--bg-main)',
      padding: '20px'
    }}>
      <div className="glass-card" style={{ 
        maxWidth: '500px', 
        width: '100%', 
        padding: '40px',
        textAlign: 'center'
      }}>
        <div style={{ 
          width: '80px', 
          height: '80px', 
          background: 'var(--primary)', 
          borderRadius: '24px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          margin: '0 auto 24px',
          color: 'white',
          boxShadow: '0 20px 40px rgba(139, 92, 246, 0.3)'
        }}>
          <Rocket size={40} />
        </div>

        <h1 style={{ fontSize: '32px', marginBottom: '12px' }}>Welcome, {user?.name?.split(' ')[0] || 'User'}!</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>
          Let's set up your account so you can start managing your finances.
        </p>

        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          {error && <div style={{ color: 'red', marginBottom: '20px', textAlign: 'center' }}>{error}</div>}
          
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>
              <Wallet size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
              Current Balance
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', fontWeight: '700' }}>{currency}</span>
              <input 
                type="number" 
                className="input-field" 
                style={{ paddingLeft: '50px' }}
                placeholder="0.00"
                value={balance}
                onChange={(e) => setBalance(e.target.value)}
                required
              />
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>
              <TrendingUp size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
              Monthly Income
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', fontWeight: '700' }}>{currency}</span>
              <input 
                type="number" 
                className="input-field" 
                style={{ paddingLeft: '50px' }}
                placeholder="0.00"
                value={income}
                onChange={(e) => setIncome(e.target.value)}
                required
              />
            </div>
          </div>

          <div style={{ marginBottom: '40px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Currency</label>
            <select 
              className="input-field" 
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              style={{ appearance: 'none' }}
            >
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="INR">INR - Indian Rupee</option>
            </select>
          </div>

          <button 
            type="submit" 
            className="btn-primary" 
            style={{ width: '100%', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
            disabled={loading}
          >
            {loading ? "Saving..." : "Start Managing Finances"} <ArrowRight size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Onboarding;
