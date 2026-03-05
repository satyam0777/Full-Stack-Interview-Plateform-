import React from 'react';
import './Legend.css';

const LEGEND_ITEMS = [
  { color: '#47a248', label: 'MongoDB', icon: '🍃' },
  { color: '#000', label: 'Express', icon: '⚡' },
  { color: '#61dafb', label: 'React', icon: '⚛️' },
  { color: '#68a063', label: 'Node.js', icon: '🟢' },
  { color: '#ff8c00', label: 'SQL', icon: '🗄️' },
  { color: '#667eea', label: 'Full-Stack', icon: '🔧' }
];

export function Legend() {
  return (
    <div className="legend">
      <div className="legend-content">
        {LEGEND_ITEMS.map((item, idx) => (
          <div key={idx} className="legend-item">
            <div className="legend-circle" style={{ background: item.color }}></div>
            <span className="legend-icon">{item.icon}</span>
            <span className="legend-label">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
