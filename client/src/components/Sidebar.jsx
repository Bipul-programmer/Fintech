import React from 'react';
import { LayoutDashboard, CreditCard, History, Lightbulb, LogOut, Wallet, User as UserIcon, Scan } from 'lucide-react';

const Sidebar = ({ activePage, setActivePage, user, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'history', label: 'History', icon: History },
    { id: 'advisor', label: 'Advisor', icon: Lightbulb },
    { id: 'profile', label: 'Profile', icon: UserIcon },
  ];

  return (
    <aside className="glass-card sidebar" style={{ 
      margin: '20px', 
      height: 'calc(100vh - 40px)', 
      display: 'flex', 
      flexDirection: 'column', 
      padding: '30px 20px',
      position: 'sticky',
      top: '20px'
    }}>
      <div className="logo" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '12px', 
        marginBottom: '50px',
        fontSize: '24px',
        fontWeight: '800',
        color: 'var(--primary)'
      }}>
        <Wallet size={32} />
        <span>FinPay</span>
      </div>

      <nav style={{ flex: 1 }}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 18px',
                marginBottom: '8px',
                borderRadius: '14px',
                border: 'none',
                background: isActive ? 'var(--primary)' : 'transparent',
                color: isActive ? 'white' : 'var(--text-muted)',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.background = '#f1f5f9';
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.background = 'transparent';
              }}
            >
              <Icon size={20} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={() => setActivePage('scan')}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            padding: '16px',
            borderRadius: '16px',
            border: '2px dashed var(--primary)',
            background: 'var(--primary-light)',
            color: 'var(--primary)',
            fontSize: '14px',
            fontWeight: '700',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
          }}
        >
          <Scan size={20} />
          Scan to Pay
        </button>
      </div>

      <div className="user-profile" style={{ 
        borderTop: '1px solid var(--border-light)',
        paddingTop: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <div 
          onClick={() => setActivePage('profile')}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'linear-gradient(45deg, var(--primary), var(--secondary))',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: '700'
          }}
        >
          {user?.profileImage ? <img src={user.profileImage} style={{ width: '100%', height: '100%', borderRadius: '50%' }} alt="Profile" /> : user?.name[0]}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '14px', fontWeight: '700' }}>{user?.name || 'User'}</div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Pro Member</div>
        </div>
        <LogOut onClick={onLogout} size={18} style={{ cursor: 'pointer', color: 'var(--text-muted)' }} />
      </div>
    </aside>
  );
};

export default Sidebar;
