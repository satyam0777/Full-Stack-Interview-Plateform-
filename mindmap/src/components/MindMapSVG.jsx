import React, { useRef } from 'react';
import { DATA } from '../data/mindmapData';
import { useZoom } from '../hooks/useZoom';
import './MindMapSVG.css';

const ICONS = {
  mongo: '🍃',
  express: '⚡',
  react: '⚛️',
  node: '🟢',
  sql: '🗄️',
  full: '🔧'
};

export function MindMapSVG({ 
  activeTab, 
  onBranchClick, 
  onNodeClick, 
  selectedBranch, 
  svgRef,
  zoomControls 
}) {
  // Get the viewBox from parent's zoom controls
  const { 
    viewBox, 
    handleWheel, 
    handleMouseDown 
  } = zoomControls;

  // Filter branches based on active tab
  const visibleBranches = activeTab === 'all' 
    ? Object.keys(DATA) 
    : [activeTab];

  // Center hub coordinates
  const centerX = 700;
  const centerY = 360;
  const centerRadius = 80;

  return (
    <svg
      ref={svgRef}
      className="mindmap-svg"
      viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
    >
      <defs>
        {/* Gradients for branches */}
        {Object.entries(DATA).map(([key, branch]) => (
          <linearGradient key={key} id={`grad-${key}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={branch.color} stopOpacity="0.8"/>
            <stop offset="100%" stopColor={branch.color} stopOpacity="0.4"/>
          </linearGradient>
        ))}

        {/* Drop shadow filter */}
        <filter id="drop-shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
          <feOffset dx="0" dy="2" result="offsetblur"/>
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.3"/>
          </feComponentTransfer>
          <feMerge>
            <feMergeNode/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Draw branch lines */}
      {visibleBranches.map(key => {
        const branch = DATA[key];
        return (
          <g key={`branch-${key}`}>
            <line
              className="branch-line"
              x1={centerX}
              y1={centerY}
              x2={branch.x}
              y2={branch.y}
              stroke={branch.color}
              strokeWidth="4"
              opacity="0.5"
            />
          </g>
        );
      })}

      {/* Draw branch hubs and nodes */}
      {visibleBranches.map(key => {
        const branch = DATA[key];
        const isSelected = selectedBranch === key;

        return (
          <g key={`hub-${key}`}>
            {/* Branch Hub Circle */}
            <circle
              className={`branch-hub ${isSelected ? 'selected' : ''}`}
              cx={branch.x}
              cy={branch.y}
              r="60"
              fill={`url(#grad-${key})`}
              stroke={branch.color}
              strokeWidth="3"
              filter="url(#drop-shadow)"
              onClick={() => onBranchClick(key)}
            />
            
            {/* Branch Label */}
            <text
              className="branch-label"
              x={branch.x}
              y={branch.y - 5}
              textAnchor="middle"
              fill="white"
              fontSize="16"
              fontWeight="700"
              pointerEvents="none"
            >
              {ICONS[key]} {branch.label}
            </text>
            
            {/* Node count */}
            <text
              className="node-count"
              x={branch.x}
              y={branch.y + 15}
              textAnchor="middle"
              fill="white"
              fontSize="12"
              fontWeight="600"
              opacity="0.95"
              pointerEvents="none"
            >
              {branch.nodes.length} topics
            </text>

            {/* Draw nodes around the branch */}
            {branch.nodes.map((node, idx) => {
              const angle = (idx / branch.nodes.length) * 2 * Math.PI - Math.PI / 2;
              const distance = 140;
              const nodeX = branch.x + Math.cos(angle) * distance;
              const nodeY = branch.y + Math.sin(angle) * distance;

              return (
                <g key={`node-${key}-${idx}`}>
                  {/* Line from branch to node */}
                  <line
                    x1={branch.x}
                    y1={branch.y}
                    x2={nodeX}
                    y2={nodeY}
                    stroke={branch.color}
                    strokeWidth="2"
                    opacity="0.3"
                    pointerEvents="none"
                  />
                  
                  {/* Node Circle */}
                  <circle
                    className="node-circle"
                    cx={nodeX}
                    cy={nodeY}
                    r="35"
                    fill="white"
                    stroke={branch.color}
                    strokeWidth="3"
                    filter="url(#drop-shadow)"
                    onClick={() => onNodeClick(key, idx)}
                  />
                  
                  {/* Node Label */}
                  <text
                    className="node-label"
                    x={nodeX}
                    y={nodeY + 5}
                    textAnchor="middle"
                    fill="#333"
                    fontSize="10"
                    fontWeight="600"
                    pointerEvents="none"
                  >
                    {node.label.split(' ').map((word, i) => (
                      <tspan
                        key={i}
                        x={nodeX}
                        dy={i === 0 ? 0 : 12}
                      >
                        {word}
                      </tspan>
                    ))}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Center Hub */}
      <g>
        <circle
          className="center-hub"
          cx={centerX}
          cy={centerY}
          r={centerRadius}
          fill="url(#grad-full)"
          stroke="#667eea"
          strokeWidth="5"
          filter="url(#drop-shadow)"
        />
        
        <text
          className="center-text"
          x={centerX}
          y={centerY - 10}
          textAnchor="middle"
          fill="white"
          fontSize="22"
          fontWeight="700"
        >
          MERN
        </text>
        
        <text
          className="center-text"
          x={centerX}
          y={centerY + 15}
          textAnchor="middle"
          fill="white"
          fontSize="18"
          fontWeight="600"
        >
          + SQL
        </text>

        <text
          className="center-subtext"
          x={centerX}
          y={centerY + 35}
          textAnchor="middle"
          fill="white"
          fontSize="11"
          fontWeight="500"
          opacity="0.9"
        >
          Interview Prep
        </text>
      </g>

      {/* Instructions text */}
      {activeTab === 'all' && (
        <text
          x={centerX}
          y={650}
          textAnchor="middle"
          fill="#666"
          fontSize="14"
          fontStyle="italic"
        >
          Click on any branch or topic to explore • Use mouse wheel to zoom
        </text>
      )}
    </svg>
  );
}
