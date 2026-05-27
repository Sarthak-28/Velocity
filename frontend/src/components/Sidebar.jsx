import React from 'react';

const Sidebar = () => {
  return (
    <div className="surface-lowest text-on-surface-variant flex-col p-8 flex" style={{ width: '260px', justifyContent: 'space-between', borderRight: '1px solid rgba(69, 70, 77, 0.15)' }}>
      <div>
        <h1 className="text-on-surface" style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-8)', letterSpacing: '2px' }}>VELOCITY</h1>
        
        <div className="flex-col gap-4 flex mt-8">
          <div className="flex items-center gap-4 text-on-surface p-4 surface-highest" style={{borderRadius: 'var(--radius-md)', cursor: 'pointer', fontWeight: 600}}>
             Dashboard
          </div>
          <div className="flex items-center gap-4 p-4" style={{cursor: 'pointer'}}>
             Markets
          </div>
          <div className="flex items-center gap-4 p-4" style={{cursor: 'pointer'}}>
             Portfolio
          </div>
          <div className="flex items-center gap-4 p-4" style={{cursor: 'pointer'}}>
             Analysis
          </div>
          <div className="flex items-center gap-4 p-4" style={{cursor: 'pointer'}}>
             History
          </div>
        </div>
      </div>
      
      <div className="flex-col gap-4 flex mt-8">
         <div className="flex items-center gap-4 p-4" style={{cursor: 'pointer'}}>
             Support
          </div>
          <div className="flex items-center gap-4 p-4" style={{cursor: 'pointer'}}>
             Logout
          </div>
      </div>
    </div>
  );
};

export default Sidebar;
