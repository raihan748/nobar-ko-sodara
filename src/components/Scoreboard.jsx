import React from 'react';

export default function Scoreboard() {
  return (
    <div className="glass-panel glow-border-cyan" style={{ 
      position: 'absolute', 
      top: '20px', 
      left: '50%', 
      transform: 'translateX(-50%)', 
      zIndex: 10,
      display: 'flex',
      alignItems: 'center',
      padding: '0.5rem 1.5rem',
      gap: '2rem',
      backgroundColor: 'rgba(5, 5, 5, 0.85)'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>ARG</h3>
        <span style={{ fontSize: '0.8rem', color: '#aaa' }}>Messi 23'</span>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--electric-yellow)' }}>1</span>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--crimson-red)' }} className="pulse-red">74:12</span>
          <span style={{ fontSize: '0.7rem', color: '#666' }}>2nd Half</span>
        </div>
        <span style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--electric-yellow)' }}>0</span>
      </div>

      <div style={{ textAlign: 'center' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>FRA</h3>
        <span style={{ fontSize: '0.8rem', color: '#aaa' }}>-</span>
      </div>
    </div>
  );
}
