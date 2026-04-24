import React, { useState } from 'react';
import { User, Mail, Phone, Shield, Camera, Save, Scan } from 'lucide-react';
import { authService } from '../api';

const Profile = ({ user, setUser }) => {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phoneNumber || '');
  const [income, setIncome] = useState(user.monthlyIncome || '');
  const [currency, setCurrency] = useState(user.preferredCurrency || 'USD');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [showQR, setShowQR] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await authService.updateProfile({
        name,
        email,
        phoneNumber: phone,
        monthlyIncome: parseFloat(income),
        preferredCurrency: currency
      });
      setUser(response.data);
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Your Profile</h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage your personal information and security settings.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
        <div className="glass-card" style={{ padding: '30px', textAlign: 'center', height: 'fit-content' }}>
          <div style={{ position: 'relative', width: '120px', height: '120px', margin: '0 auto 20px' }}>
            <div style={{ 
              width: '100%', 
              height: '100%', 
              borderRadius: '50%', 
              background: 'var(--primary)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              color: 'white',
              fontSize: '48px',
              fontWeight: '700',
              overflow: 'hidden'
            }}>
              {user.profileImage ? <img src={user.profileImage} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : user.name[0]}
            </div>
            <button style={{ 
              position: 'absolute', 
              bottom: '0', 
              right: '0', 
              width: '36px', 
              height: '36px', 
              borderRadius: '50%', 
              background: 'white', 
              border: '1px solid var(--border-light)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--text-main)'
            }}>
              <Camera size={18} />
            </button>
          </div>
          <h2 style={{ fontSize: '20px', marginBottom: '4px' }}>{user.name}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>{user.email}</p>
          
          <div style={{ textAlign: 'left', borderTop: '1px solid var(--border-light)', paddingTop: '20px' }}>
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>ACCOUNT TYPE</div>
              <div style={{ fontSize: '14px', fontWeight: '600' }}>Premium Personal</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>MEMBER SINCE</div>
              <div style={{ fontSize: '14px', fontWeight: '600' }}>{new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</div>
            </div>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '30px' }}>
          <form onSubmit={handleUpdate}>
            <h3 style={{ fontSize: '18px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Shield size={20} color="var(--primary)" /> Personal Information
            </h3>

            {message.text && (
              <div style={{ 
                padding: '12px', 
                borderRadius: '8px', 
                marginBottom: '20px', 
                fontSize: '14px',
                background: message.type === 'success' ? '#10b98120' : '#ef444420',
                color: message.type === 'success' ? '#10b981' : '#ef4444',
                textAlign: 'center'
              }}>
                {message.text}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>Full Name</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input 
                    type="text" 
                    className="input-field" 
                    style={{ paddingLeft: '40px' }}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>Email Address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input 
                    type="email" 
                    className="input-field" 
                    style={{ paddingLeft: '40px' }}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '32px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>Monthly Income</label>
                <input 
                  type="number" 
                  className="input-field" 
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>Preferred Currency</label>
                <select 
                  className="input-field" 
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  style={{ appearance: 'none' }}
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="INR">INR</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '15px' }}>
              <button 
                type="submit" 
                className="btn-primary" 
                style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 24px' }}
                disabled={loading}
              >
                <Save size={18} /> {loading ? "Saving Changes..." : "Save Changes"}
              </button>
              
              <button 
                type="button"
                onClick={() => setShowQR(!showQR)}
                className="btn-primary" 
                style={{ 
                  background: 'white', 
                  color: 'var(--primary)', 
                  border: '1px solid var(--primary)',
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  padding: '12px 24px' 
                }}
              >
                <Scan size={18} /> {showQR ? "Hide QR" : "My Payment QR"}
              </button>
            </div>
          </form>

          {showQR && (
            <div style={{ marginTop: '30px', textAlign: 'center', padding: '20px', background: '#f8fafc', borderRadius: '16px', border: '1px dashed var(--border-light)' }}>
              <h4 style={{ marginBottom: '15px' }}>Your Personal Payment QR</h4>
              <div style={{ 
                width: '180px', 
                height: '180px', 
                background: 'white', 
                margin: '0 auto 15px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                padding: '10px',
                borderRadius: '12px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.05)'
              }}>
                {/* Mock QR implementation - in real app use qrcode.react */}
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${JSON.stringify({ account: user.email, name: user.name })}`} 
                  alt="Payment QR" 
                  style={{ width: '100%', height: '100%' }}
                />
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Others can scan this to pay you instantly</p>
            </div>
          )}

          <div style={{ marginTop: '40px', borderTop: '1px solid var(--border-light)', paddingTop: '30px' }}>
            <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Account Security</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px' }}>
              Two-factor authentication is currently disabled. We recommend enabling it to keep your account secure.
            </p>
            <button style={{ 
              padding: '10px 20px', 
              borderRadius: '10px', 
              border: '1px solid var(--primary)', 
              color: 'var(--primary)', 
              background: 'transparent',
              fontWeight: '600',
              cursor: 'pointer'
            }}>
              Enable 2FA
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
