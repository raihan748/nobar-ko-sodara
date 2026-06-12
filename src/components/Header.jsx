import React from 'react';
import { Users, Tv } from 'lucide-react';

export default function Header() {
  return (
    <header className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', marginBottom: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Tv className="glow-text-cyan" size={32} />
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>
          NOBAR AKBAR <span className="glow-text-cyan">PIALA DUNIA SEKOLAH</span>
        </h1>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(0,0,0,0.5)', padding: '0.5rem 1rem', borderRadius: '20px', border: '1px solid var(--neon-cyan)' }}>
        <span className="pulse-red" style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--crimson-red)', display: 'inline-block' }}></span>
        <span style={{ fontWeight: 'bold' }}>LIVE</span>
        <div style={{ width: '1px', height: '16px', background: 'var(--glass-border)', margin: '0 0.5rem' }}></div>
        <Users size={16} className="glow-text-cyan" />
        <span style={{ fontFamily: 'monospace', color: 'var(--neon-cyan)' }}>1,402</span>
      </div>
    </header>
  );
}
