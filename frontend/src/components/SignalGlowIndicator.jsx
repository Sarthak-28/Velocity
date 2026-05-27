import React, { useState, useEffect, memo } from 'react';

const SignalGlowIndicator = memo(({ symbol }) => {
  const [signal, setSignal] = useState(null); // 'buy', 'sell', or null

  // Mocking the Phase 2 WebSocket connection for UI generation
  useEffect(() => {
    // We are deliberately keeping this localized state decoupled from the parent
    // to avoid full page re-renders during high-frequency tick ingestion.
    const interval = setInterval(() => {
      // randomly set a signal for demonstration
      const rand = Math.random();
      if (rand > 0.8) setSignal('buy');
      else if (rand > 0.6) setSignal('sell');
      else setSignal(null);
    }, 3000 + Math.random() * 5000);

    return () => clearInterval(interval);
  }, [symbol]);

  if (!signal) return <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--surface-container-high)', opacity: 0.5 }} />;

  const isBuy = signal === 'buy';
  const color = isBuy ? 'var(--primary)' : 'var(--secondary)';
  const shadowColor = isBuy ? 'var(--primary)' : 'var(--secondary)';

  return (
    <div style={{
      width: '12px',
      height: '12px',
      borderRadius: '50%',
      backgroundColor: color,
      boxShadow: `0 0 10px 2px ${shadowColor}`,
      transition: 'all 0.3s ease-in-out'
    }} title={`${signal.toUpperCase()} Signal Active`} />
  );
});

// Setting display name for memoized component
SignalGlowIndicator.displayName = 'SignalGlowIndicator';

export default SignalGlowIndicator;
