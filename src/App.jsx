import React from 'react';
import Header from './components/Header';
import TheaterPlayer from './components/TheaterPlayer';
import LiveChat from './components/LiveChat';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', padding: '1rem', overflow: 'hidden' }}>
      <Header />
      
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <div style={{ flex: 1 }}>
          <TheaterPlayer />
        </div>
        
        <LiveChat />
      </div>
    </div>
  );
}

export default App;
