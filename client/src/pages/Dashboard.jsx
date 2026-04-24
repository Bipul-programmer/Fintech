import React from 'react';
import { ArrowUpRight, ArrowDownRight, TrendingUp, DollarSign, Briefcase } from 'lucide-react';

const Dashboard = ({ user, transactions }) => {
  const recentTransactions = transactions.slice(0, 5);
  
  const StatsCard = ({ title, value, icon: Icon, color, trend }) => (
    <div className="glass-card stat-card" style={{ padding: '24px', flex: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{ 
          background: `${color}20`, 
          color: color, 
          padding: '10px', 
          borderRadius: '12px' 
        }}>
          <Icon size={24} />
        </div>
        <div style={{ 
          color: trend > 0 ? 'var(--secondary)' : 'var(--danger)', 
          fontSize: '12px', 
          fontWeight: '700',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          {trend > 0 ? <TrendingUp size={14} /> : null}
          {trend}%
        </div>
      </div>
      <div style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '4px' }}>{title}</div>
      <div style={{ fontSize: '28px', fontWeight: '800' }}>{user.preferredCurrency}{value.toLocaleString()}</div>
    </div>
  );

  return (
    <div className="dashboard-container">
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Welcome back, {user.name ? user.name.split(' ')[0] : 'User'}! 👋</h1>
        <p style={{ color: 'var(--text-muted)' }}>Here's what's happening with your finances today.</p>
      </header>

      <div style={{ display: 'flex', gap: '24px', marginBottom: '40px' }}>
        <StatsCard 
          title="Total Balance" 
          value={user.currentBalance} 
          icon={DollarSign} 
          color="#8b5cf6" 
          trend={+2.4} 
        />
        <StatsCard 
          title="Monthly Income" 
          value={user.monthlyIncome} 
          icon={Briefcase} 
          color="#10b981" 
          trend={+0.0} 
        />
        <StatsCard 
          title="Expenses (March)" 
          value={transactions.filter(t => t.type === 'EXPENSE').reduce((acc, t) => acc + t.amount, 0)} 
          icon={ArrowDownRight} 
          color="#ef4444" 
          trend={-1.2} 
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div className="glass-card" style={{ padding: '30px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '20px' }}>Recent Transactions</h3>
            <button style={{ 
              background: 'transparent', 
              border: 'none', 
              color: 'var(--primary)', 
              fontWeight: '600', 
              cursor: 'pointer' 
            }}>View All</button>
          </div>
          
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ color: 'var(--text-muted)', fontSize: '12px', textAlign: 'left' }}>
                <th style={{ padding: '12px 0' }}>DESCRIPTION</th>
                <th style={{ padding: '12px 0' }}>CATEGORY</th>
                <th style={{ padding: '12px 0' }}>DATE</th>
                <th style={{ padding: '12px 0' }}>AMOUNT</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((tx) => (
                <tr key={tx._id} style={{ borderTop: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '16px 0', fontSize: '14px', fontWeight: '600' }}>{tx.description}</td>
                  <td style={{ padding: '16px 0' }}>
                    <span style={{ 
                      padding: '4px 10px', 
                      borderRadius: '8px', 
                      fontSize: '12px', 
                      background: '#f1f5f9',
                      color: 'var(--text-muted)'
                    }}>{tx.category}</span>
                  </td>
                  <td style={{ padding: '16px 0', color: 'var(--text-muted)', fontSize: '13px' }}>{new Date(tx.createdAt).toLocaleDateString()}</td>
                  <td style={{ 
                    padding: '16px 0', 
                    fontWeight: '700', 
                    color: tx.type === 'INCOME' ? 'var(--secondary)' : 'var(--text-main)' 
                  }}>
                    {tx.type === 'INCOME' ? '+' : '-'}{user.preferredCurrency}{tx.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="glass-card" style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ fontSize: '20px' }}>Quick Actions</h3>
          <button className="btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <ArrowUpRight size={18} /> Send Money
          </button>
          <button style={{ 
            width: '100%', 
            padding: '12px', 
            borderRadius: '12px', 
            border: '1px solid var(--border-light)', 
            background: 'white', 
            color: 'var(--text-main)',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            Request Payment
          </button>
          
          <div style={{ marginTop: 'auto', background: 'var(--primary)', padding: '20px', borderRadius: '20px', color: 'white' }}>
            <div style={{ fontSize: '14px', opacity: 0.8, marginBottom: '4px' }}>Savings Goal</div>
            <div style={{ fontSize: '20px', fontWeight: '700', marginBottom: '12px' }}>New MacBook Pro</div>
            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.2)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ width: '65%', height: '100%', background: 'white' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginTop: '8px' }}>
              <span>65% complete</span>
              <span>{user.preferredCurrency}1,20,000 / {user.preferredCurrency}1,80,000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
