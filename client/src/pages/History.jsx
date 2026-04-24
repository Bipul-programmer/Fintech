import React, { useState } from 'react';
import { Search, Filter, Download, ExternalLink } from 'lucide-react';

const History = ({ transactions, user }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = (tx.description ? tx.description.toLowerCase().includes(searchTerm.toLowerCase()) : false) || 
                         tx.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'All' || tx.type === filter.toUpperCase();
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="history-container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
        <div>
          <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Transaction History</h1>
          <p style={{ color: 'var(--text-muted)' }}>Detailed record of all your financial movements.</p>
        </div>
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'white', border: '1px solid var(--border-light)', color: 'var(--text-main)' }}>
          <Download size={18} /> Export CSV
        </button>
      </header>

      <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              placeholder="Search by description or category..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field"
              style={{ 
                paddingLeft: '48px',
              }} 
            />
          </div>
          <div style={{ display: 'flex', background: '#f8fafc', borderRadius: '12px', padding: '4px', border: '1px solid var(--border-light)' }}>
            {['All', 'Income', 'Expense'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: '8px 20px',
                  borderRadius: '10px',
                  border: 'none',
                  background: filter === f ? 'var(--primary)' : 'transparent',
                  color: filter === f ? 'white' : 'var(--text-muted)',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >{f}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'rgba(255,255,255,0.02)', color: 'var(--text-muted)', fontSize: '12px', textAlign: 'left' }}>
              <th style={{ padding: '16px 24px' }}>TRANSACTION</th>
              <th style={{ padding: '16px 24px' }}>CATEGORY</th>
              <th style={{ padding: '16px 24px' }}>DATE</th>
              <th style={{ padding: '16px 24px' }}>AMOUNT</th>
              <th style={{ padding: '16px 24px' }}>STATUS</th>
              <th style={{ padding: '16px 24px' }}>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((tx) => (
              <tr key={tx._id} style={{ borderTop: '1px solid var(--border-light)', transition: 'background 0.2s' }}>
                <td style={{ padding: '18px 24px' }}>
                  <div style={{ fontWeight: '600' }}>{tx.description || 'No description'}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>TX-{tx._id ? tx._id.slice(-6).toUpperCase() : tx.id}</div>
                </td>
                <td style={{ padding: '18px 24px' }}>
                  <span style={{ 
                    padding: '6px 12px', 
                    borderRadius: '8px', 
                    fontSize: '12px', 
                    background: '#f1f5f9',
                    color: 'var(--text-muted)',
                    border: '1px solid var(--border-light)'
                  }}>{tx.category}</span>
                </td>
                <td style={{ padding: '18px 24px', color: 'var(--text-muted)', fontSize: '14px' }}>{new Date(tx.createdAt || tx.date).toLocaleDateString()}</td>
                <td style={{ 
                  padding: '18px 24px', 
                  fontWeight: '700', 
                  fontSize: '16px',
                  color: tx.type === 'INCOME' ? 'var(--secondary)' : 'var(--text-main)' 
                }}>
                  {tx.type === 'INCOME' ? '+' : '-'}{user.preferredCurrency}{tx.amount.toLocaleString()}
                </td>
                <td style={{ padding: '18px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--secondary)' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--secondary)' }} />
                    {tx.status}
                  </div>
                </td>
                <td style={{ padding: '18px 24px' }}>
                  <button style={{ 
                    background: 'transparent', 
                    border: 'none', 
                    color: 'var(--text-muted)', 
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}><ExternalLink size={14} /> Receipt</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredTransactions.length === 0 && (
          <div style={{ padding: '60px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No transactions found matching your search.
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
