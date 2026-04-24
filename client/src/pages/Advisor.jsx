import React from 'react';
import { Lightbulb, AlertTriangle, TrendingUp, ShieldCheck, HeartPulse } from 'lucide-react';

const Advisor = ({ user, transactions }) => {
  const totalExpenses = transactions
    .filter(t => t.type === 'EXPENSE')
    .reduce((acc, t) => acc + t.amount, 0);
  
  const savingsRate = ((user.currentBalance / user.monthlyIncome) * 100).toFixed(1);
  const burnRate = ((totalExpenses / user.monthlyIncome) * 100).toFixed(1);

  const getSuggestions = () => {
    const suggestions = [];

    // Financial Health Check
    if (user.currentBalance < user.monthlyIncome * 0.5) {
      suggestions.push({
        title: 'Emergency Fund Alert',
        desc: 'Your current balance is less than 50% of your monthly income. Focus on building an emergency fund of at least 3-6 months of expenses.',
        icon: AlertTriangle,
        color: '#ef4444',
        status: 'Priority'
      });
    } else if (user.currentBalance > user.monthlyIncome * 3) {
      suggestions.push({
        title: 'Investment Opportunity',
        desc: 'You have a significant surplus in your bank account. Consider diversifying into low-risk investments or index funds to beat inflation.',
        icon: TrendingUp,
        color: '#8b5cf6',
        status: 'Insight'
      });
    }

    // Category Specific Insights
    const shoppingExp = transactions
      .filter(t => t.category === 'Shopping')
      .reduce((acc, t) => acc + t.amount, 0);
    
    if (shoppingExp > user.monthlyIncome * 0.2) {
      suggestions.push({
        title: 'Shopping Burn Rate High',
        desc: 'You have spent over 20% of your monthly income on shopping. Consider implementing a "wait 48 hours" rule for non-essential purchases.',
        icon: AlertTriangle,
        color: '#f59e0b',
        status: 'Warning'
      });
    }

    // Positive Reinforcement
    if (burnRate < 50) {
      suggestions.push({
        title: 'Excellent Savings Habit',
        desc: "You're spending less than 50% of your income. You are on track to reach your long-term financial goals much faster!",
        icon: ShieldCheck,
        color: '#10b981',
        status: 'Good'
      });
    }

    return suggestions;
  };

  const suggestions = getSuggestions();

  return (
    <div className="advisor-container">
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Financial Advisor</h1>
        <p style={{ color: 'var(--text-muted)' }}>AI-driven insights to help you manage your wealth better.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '40px' }}>
        <div className="glass-card" style={{ padding: '24px', textAlign: 'center' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '10px' }}>Burn Rate</div>
          <div style={{ fontSize: '32px', fontWeight: '800', color: burnRate > 70 ? 'var(--danger)' : 'var(--text-main)' }}>{burnRate}%</div>
          <div style={{ fontSize: '12px', marginTop: '4px', opacity: 0.7 }}>of monthly income spent</div>
        </div>
        <div className="glass-card" style={{ padding: '24px', textAlign: 'center' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '10px' }}>Savings Multiplier</div>
          <div style={{ fontSize: '32px', fontWeight: '800', color: 'var(--secondary)' }}>{savingsRate}%</div>
          <div style={{ fontSize: '12px', marginTop: '4px', opacity: 0.7 }}>of income in reserve</div>
        </div>
        <div className="glass-card" style={{ padding: '24px', textAlign: 'center' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '10px' }}>Financial Score</div>
          <div style={{ fontSize: '32px', fontWeight: '800', color: '#3b82f6' }}>82/100</div>
          <div style={{ fontSize: '12px', marginTop: '4px', opacity: 0.7 }}>Healthy</div>
        </div>
      </div>

      <h3 style={{ fontSize: '20px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Lightbulb color="var(--primary)" /> Personalized Suggestions
      </h3>

      <div style={{ display: 'grid', gap: '20px' }}>
        {suggestions.map((s, i) => (
          <div key={i} className="glass-card" style={{ 
            padding: '24px', 
            display: 'flex', 
            gap: '24px', 
            alignItems: 'center',
            borderLeft: `4px solid ${s.color}`
          }}>
            <div style={{ 
              background: `${s.color}15`, 
              color: s.color, 
              padding: '16px', 
              borderRadius: '50%' 
            }}>
              <s.icon size={32} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                <h4 style={{ fontSize: '18px' }}>{s.title}</h4>
                <span style={{ 
                  fontSize: '10px', 
                  padding: '2px 8px', 
                  borderRadius: '10px', 
                  background: '#f1f5f9', 
                  textTransform: 'uppercase', 
                  fontWeight: '800',
                  color: s.color 
                }}>{s.status}</span>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.5' }}>{s.desc}</p>
            </div>
            <button className="btn-primary" style={{ 
              background: '#f8fafc', 
              border: '1px solid var(--border-light)', 
              color: 'var(--text-main)',
              fontSize: '12px' 
            }}>Take Action</button>
          </div>
        ))}
      </div>

      <div className="glass-card" style={{ marginTop: '40px', padding: '30px', background: 'rgba(34, 197, 94, 0.05)', border: '1px solid rgba(34, 197, 94, 0.2)' }}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <HeartPulse size={48} color="var(--secondary)" />
          <div>
            <h4 style={{ fontSize: '18px', marginBottom: '4px' }}>Smart Budgeting Tip</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>The 50/30/20 rule suggests spending 50% on needs, 30% on wants, and 20% on savings. You're currently following a 42/28/30 pattern which is excellent!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Advisor;
