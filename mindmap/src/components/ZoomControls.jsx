import React from 'react';
import './ZoomControls.css';

export function ZoomControls({ onZoomIn, onZoomOut, onReset }) {
  return (
    <div className="zoom-controls">
      <button 
        className="zoom-btn" 
        onClick={onZoomIn}
        title="Zoom In (+)"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </button>
      <button 
        className="zoom-btn" 
        onClick={onReset}
        title="Reset (Ctrl+0)"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
          <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="2" fill="none"/>
          <circle cx="10" cy="10" r="2" fill="currentColor"/>
        </svg>
      </button>
      <button 
        className="zoom-btn" 
        onClick={onZoomOut}
        title="Zoom Out (-)"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
          <path d="M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </button>
    </div>
  );
}
