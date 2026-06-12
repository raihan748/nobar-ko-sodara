import React from 'react';
import Scoreboard from './Scoreboard';
import { ExternalLink } from 'lucide-react';

export default function TheaterPlayer() {
  // Using a sample free YouTube live stream or generic placeholder. 
  // Let's use a generic FIFA world cup highlight placeholder for now.
  const videoId = 'd-LDe8w62eA'; // Replace with actual official stream ID
  
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Scoreboard />
      
      <div className="glass-panel glow-border-cyan" style={{ 
        flex: 1, 
        overflow: 'hidden', 
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#000'
      }}>
        <iframe 
          width="100%" 
          height="100%" 
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`} 
          title="Official Broadcaster Stream" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          allowFullScreen
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
        ></iframe>
      </div>

      <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
        <button className="glass-panel" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.5rem', 
          padding: '0.5rem 1rem', 
          background: 'var(--glass-bg)',
          color: 'var(--neon-cyan)',
          border: '1px solid var(--neon-cyan)',
          cursor: 'pointer',
          borderRadius: '8px',
          fontWeight: 'bold',
          transition: 'all 0.2s ease'
        }}
        onMouseOver={(e) => e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 243, 255, 0.5)'}
        onMouseOut={(e) => e.currentTarget.style.boxShadow = 'none'}
        >
          <ExternalLink size={16} /> Buka Player Eksternal (Jika Error)
        </button>
      </div>
    </div>
  );
}
