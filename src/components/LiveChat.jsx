import React, { useState, useEffect, useRef } from 'react';
import { Send, Smile } from 'lucide-react';

const DUMMY_MESSAGES = [
  { id: 1, user: 'Siswa01', text: 'Gooooolllll!!!', time: '19:42' },
  { id: 2, user: 'Admin', text: 'Ayo semangat dukung tim kita!', time: '19:43' },
  { id: 3, user: 'Budi99', text: 'Kipernya ngeri euy', time: '19:44' },
];

const RANDOM_CHATS = [
  "Mantap kali serangannya",
  "Pelanggaran itu woy",
  "Awas serangan balik",
  "Gila mainnya rapi banget",
  "Messi messi messi",
  "Hampir aja masuk",
  "GG Gaming",
];

export default function LiveChat() {
  const [messages, setMessages] = useState(DUMMY_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [cheers, setCheers] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Simulate random incoming chats
  useEffect(() => {
    const interval = setInterval(() => {
      const randomUser = `User${Math.floor(Math.random() * 900) + 100}`;
      const randomText = RANDOM_CHATS[Math.floor(Math.random() * RANDOM_CHATS.length)];
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      setMessages(prev => [...prev, { id: Date.now(), user: randomUser, text: randomText, time: timeStr }]);
    }, 4500); // Add a new chat every 4.5 seconds

    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    setMessages(prev => [...prev, { id: Date.now(), user: 'Me (You)', text: inputValue, time: timeStr }]);
    setInputValue('');
  };

  const spawnCheer = (emoji) => {
    const newCheer = { id: Date.now(), emoji, left: Math.random() * 80 + 10 };
    setCheers(prev => [...prev, newCheer]);
    setTimeout(() => {
      setCheers(prev => prev.filter(c => c.id !== newCheer.id));
    }, 1000);
  };

  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%', width: '350px', marginLeft: '1rem', position: 'relative', overflow: 'hidden' }}>
      <div style={{ padding: '1rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>School Fan Zone</h2>
        <span className="glow-text-red pulse-red" style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>• LIVE CHAT</span>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {messages.map(msg => (
          <div key={msg.id} style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
              <span style={{ fontWeight: 'bold', color: msg.user.includes('You') ? 'var(--electric-yellow)' : 'var(--neon-cyan)', fontSize: '0.9rem' }}>
                {msg.user}
              </span>
              <span style={{ fontSize: '0.7rem', color: '#888' }}>{msg.time}</span>
            </div>
            <p style={{ fontSize: '0.95rem', wordBreak: 'break-word', marginTop: '0.2rem' }}>{msg.text}</p>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Cheer Animations Overlay */}
      {cheers.map(cheer => (
        <div key={cheer.id} className="cheer-animation" style={{ bottom: '80px', left: `${cheer.left}%` }}>
          {cheer.emoji}
        </div>
      ))}

      <div style={{ padding: '1rem', borderTop: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
          <button onClick={() => spawnCheer('👏')} style={{ background: 'transparent', border: '1px solid var(--neon-cyan)', color: 'white', borderRadius: '50%', width: '40px', height: '40px', cursor: 'pointer', transition: 'all 0.2s', fontSize: '1.2rem' }} onMouseOver={e => e.currentTarget.style.background='rgba(0, 243, 255, 0.2)'} onMouseOut={e => e.currentTarget.style.background='transparent'}>👏</button>
          <button onClick={() => spawnCheer('⚽')} style={{ background: 'transparent', border: '1px solid var(--neon-cyan)', color: 'white', borderRadius: '50%', width: '40px', height: '40px', cursor: 'pointer', transition: 'all 0.2s', fontSize: '1.2rem' }} onMouseOver={e => e.currentTarget.style.background='rgba(0, 243, 255, 0.2)'} onMouseOut={e => e.currentTarget.style.background='transparent'}>⚽</button>
          <button onClick={() => spawnCheer('🔥')} style={{ background: 'transparent', border: '1px solid var(--crimson-red)', color: 'white', borderRadius: '50%', width: '40px', height: '40px', cursor: 'pointer', transition: 'all 0.2s', fontSize: '1.2rem' }} onMouseOver={e => e.currentTarget.style.background='rgba(255, 0, 60, 0.2)'} onMouseOut={e => e.currentTarget.style.background='transparent'}>🔥</button>
        </div>
        
        <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '0.5rem' }}>
          <input 
            type="text" 
            placeholder="Ketik pesan..." 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            style={{ 
              flex: 1, 
              background: 'rgba(255, 255, 255, 0.1)', 
              border: '1px solid var(--glass-border)', 
              borderRadius: '20px', 
              padding: '0.5rem 1rem',
              color: 'white',
              outline: 'none'
            }} 
          />
          <button type="submit" style={{ 
            background: 'var(--neon-cyan)', 
            color: 'black', 
            border: 'none', 
            borderRadius: '50%', 
            width: '40px', 
            height: '40px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            cursor: 'pointer'
          }}>
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
