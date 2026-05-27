import React from 'react';
import Sidebar from './components/Sidebar';
import MarketGrid from './components/MarketGrid';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <div className="flex justify-end items-center" style={{ marginBottom: 'var(--spacing-8)' }}>
           <div className="flex gap-4">
              <button className="chip-unselected">Trade</button>
              <button className="chip-selected">Watchlist</button>
              <button className="chip-unselected">Orders</button>
           </div>
        </div>
        <MarketGrid />
      </div>
    </div>
  );
}

export default App;
