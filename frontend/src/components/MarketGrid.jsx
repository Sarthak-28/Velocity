import React from 'react';
import TradingCard from './TradingCard';

const mockPairs = [
  { symbol: 'EUR/USD', name: 'Euro / US Dollar', price: '1.0924', change: '+0.12%' },
  { symbol: 'GBP/JPY', name: 'British Pound / Yen', price: '188.45', change: '-0.34%' },
  { symbol: 'BTC/USD', name: 'Bitcoin / US Dollar', price: '64,230.00', change: '+2.10%' },
  { symbol: 'USD/CAD', name: 'US Dollar / Canadian Dollar', price: '1.3450', change: '+0.05%' },
  { symbol: 'AUD/USD', name: 'Australian Dollar / US Dollar', price: '0.6540', change: '-0.15%' }
];

const MarketGrid = () => {
  return (
    <div style={{ flex: 1, padding: 'var(--spacing-8)' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: 'var(--spacing-4)' }}>Market Overview</h2>
      <p style={{ color: 'var(--on-surface-variant)', marginBottom: 'var(--spacing-8)' }}>Live signals from kinetic observatory engines</p>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: 'var(--spacing-8)'
      }}>
        {mockPairs.map(pair => (
          <TradingCard key={pair.symbol} pair={pair} />
        ))}
        
        {/* Add Pair Card */}
        <div className="surface-base ghost-border flex items-center justify-center p-8 flex-col" style={{ borderRadius: 'var(--radius-md)', cursor: 'pointer' }}>
           <h3 className="text-on-surface" style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>+ Add Pair</h3>
           <p style={{ fontSize: '0.875rem' }}>Expand your observatory</p>
        </div>
      </div>
    </div>
  );
};

export default MarketGrid;
