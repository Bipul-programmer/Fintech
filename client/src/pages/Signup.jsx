import React, { useState } from 'react';
import { Wallet } from 'lucide-react';

import { authService } from '../api';

const Signup = ({ onSignup, navigateToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (name && email && password) {
      setLoading(true);
      setError(null);
      try {
        const response = await authService.register({ name, email, password });
        localStorage.setItem('token', response.data.token);
        onSignup(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px', color: 'var(--primary)' }}>
          <Wallet size={48} />
        </div>
        <h2 style={{ textAlign: 'center', marginBottom: '8px', fontSize: '24px' }}>Create an account</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '32px', fontSize: '14px' }}>
          Start managing your finances today.
        </p>

        <form onSubmit={handleSubmit}>
          {error && <div style={{ color: 'red', fontSize: '13px', marginBottom: '16px', textAlign: 'center' }}>{error}</div>}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px', color: 'var(--text-main)' }}>Full Name</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="e.g. Bipul Kumar" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={loading}
            />
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px', color: 'var(--text-main)' }}>Email Address</label>
            <input 
              type="email" 
              className="input-field" 
              placeholder="you@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px', color: 'var(--text-main)' }}>Password</label>
            <input 
              type="password" 
              className="input-field" 
              placeholder="Create a strong password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength="6"
              required
              disabled={loading}
            />
          </div>
          
          <button type="submit" className="btn-primary" style={{ width: '100%', marginBottom: '20px' }} disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: '14px', color: 'var(--text-muted)' }}>
          Already have an account?{' '}
          <button 
            onClick={navigateToLogin}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: '600', cursor: 'pointer', fontSize: '14px' }}
          >
            Log in
          </button>
        </p>
      </div>
    </div>
  );
};

export default Signup;
