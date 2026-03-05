import React from 'react';
import { TICKS } from '../data/mindmapData';
import './Ticker.css';

export function Ticker() {
  // Duplicate the ticks array to create seamless loop
  const allTicks = [...TICKS, ...TICKS];

  return (
    <div className="ticker-wrapper">
      <div className="ticker-title">💡 Quick Recap:</div>
      <div className="ticker-container">
        <div className="ticker-content">
          {allTicks.map((tick, idx) => (
            <span 
              key={idx} 
              className="ticker-item"
              style={{ color: tick.c || 'white' }}
            >
              {tick.t || tick}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
