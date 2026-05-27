import React from 'react';
import SignalGlowIndicator from './SignalGlowIndicator';

const TradingCard = ({ pair }) => {
  return (
    <div className="surface-highest ambient-shadow p-8 flex flex-col justify-between" style={{ borderRadius: 'var(--radius-md)' }}>
      <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-4)' }}>
        <div>
           <h3 className="text-on-surface" style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em' }}>{pair.symbol}</h3>
           <p style={{ fontSize: '0.875rem' }}>{pair.name}</p>
        </div>
        <SignalGlowIndicator symbol={pair.symbol} />
      </div>
      
      <div style={{ marginBottom: 'var(--spacing-8)', marginTop: 'var(--spacing-4)' }}>
        <div className="text-on-surface" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', fontWeight: 600 }}>{pair.price}</div>
        <div style={{ color: pair.change.startsWith('+') ? 'var(--primary)' : 'var(--secondary)', fontWeight: 600 }}>{pair.change}</div>
      </div>

      <div className="flex gap-4">
         <button className="btn-primary" style={{ flex: 1 }}>Buy</button>
         <button className="btn-secondary" style={{ flex: 1 }}>Sell</button>
      </div>
    </div>
  );
};

export default TradingCard;
