import React from 'react';
import './Tabs.css';

const TAB_OPTIONS = [
  { id: 'all', label: 'All Topics', icon: '🌐' },
  { id: 'mongo', label: 'MongoDB', icon: '🍃' },
  { id: 'express', label: 'Express', icon: '⚡' },
  { id: 'react', label: 'React', icon: '⚛️' },
  { id: 'node', label: 'Node.js', icon: '🟢' },
  { id: 'sql', label: 'SQL', icon: '🗄️' },
  { id: 'full', label: 'Full-Stack', icon: '🔧' }
];

export function Tabs({ activeTab, onTabChange }) {
  return (
    <div className="tabs-container">
      <div className="tabs">
        {TAB_OPTIONS.map(tab => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
