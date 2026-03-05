import React from 'react';
import { DATA } from '../data/mindmapData';
import './Panel.css';

export function Panel({ 
  selectedBranch, 
  selectedNode, 
  onClose, 
  onNodeClick, 
  progress, 
  onToggleProgress,
  showHints,
  onToggleHints 
}) {
  if (!selectedBranch) return null;

  const branchData = DATA[selectedBranch];
  if (!branchData) return null;

  const isNodeView = selectedNode !== null;
  const nodeData = isNodeView ? branchData.nodes[selectedNode] : null;

  return (
    <div className={`panel ${isNodeView ? 'panel-node' : 'panel-branch'}`}>
      <div className="panel-header">
        <button className="close-btn" onClick={onClose} title="Go Back (Esc)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back
        </button>
        <div className="panel-title-section">
          <h2 className="panel-title">
            {isNodeView ? nodeData.label : branchData.label}
          </h2>
          {isNodeView && (
            <span className="difficulty-badge" data-level={nodeData.level}>
              {nodeData.level}
            </span>
          )}
        </div>
        <div style={{ width: '80px' }}></div>
      </div>

      <div className="panel-body">
        {!isNodeView ? (
          // Branch Overview
          <div className="branch-overview">
            <p className="branch-description">{branchData.overview}</p>
            <div className="nodes-grid">
              {branchData.nodes.map((node, idx) => (
                <button
                  key={idx}
                  className="node-card"
                  onClick={() => onNodeClick(selectedBranch, idx)}
                >
                  <div className="node-card-header">
                    <span className="node-card-title">{node.label}</span>
                    <span className="difficulty-badge small" data-level={node.level}>
                      {node.level}
                    </span>
                  </div>
                  <p className="node-card-desc">{node.concept.substring(0, 80)}...</p>
                </button>
              ))}
            </div>
          </div>
        ) : (
          // Node Detail View
          <div className="node-detail">
            <div className="concept-section">
              <h3 className="section-title">📚 Concept</h3>
              <p className="concept-text">{nodeData.concept}</p>
              
              {nodeData.code && (
                <div className="code-section">
                  <h4 className="code-title">Code Example:</h4>
                  <pre className="code-block">
                    <code>{nodeData.code}</code>
                  </pre>
                </div>
              )}

              <div className="links-section">
                {nodeData.docsLink && (
                  <a href={nodeData.docsLink} target="_blank" rel="noopener noreferrer" className="link-btn docs">
                    📖 Documentation
                  </a>
                )}
                {nodeData.videoLink && (
                  <a href={nodeData.videoLink} target="_blank" rel="noopener noreferrer" className="link-btn video">
                    🎥 Video Tutorial
                  </a>
                )}
                {nodeData.practiceLinks && nodeData.practiceLinks.map((link, idx) => {
                  // Handle both object {title, url} or {t, c} and string formats
                  const linkUrl = typeof link === 'string' ? link : (link.url || link.c || link);
                  const linkTitle = typeof link === 'string' ? `Practice ${idx + 1}` : (link.title || link.t || `Practice ${idx + 1}`);
                  return (
                    <a key={idx} href={linkUrl} target="_blank" rel="noopener noreferrer" className="link-btn practice">
                      💻 {linkTitle}
                    </a>
                  );
                })}
              </div>
            </div>

            {nodeData.questions && nodeData.questions.length > 0 && (
              <div className="questions-section">
                <div className="section-header">
                  <h3 className="section-title">❓ Interview Questions ({nodeData.questions.length})</h3>
                  <button 
                    className={`hint-toggle ${showHints ? 'active' : ''}`}
                    onClick={onToggleHints}
                  >
                    {showHints ? '👁️ Hide Hints' : `👁️‍🗨️ Show Hints (${nodeData.questions.filter(q => q.hint).length}/${nodeData.questions.length})`}
                  </button>
                </div>

                <div className="questions-list">
                  {nodeData.questions.map((q, qIdx) => {
                    const isChecked = progress[`${selectedBranch}-${selectedNode}-${qIdx}`] || false;
                    
                    return (
                      <div key={qIdx} className={`question-item ${isChecked ? 'checked' : ''}`}>
                        <div className="question-header">
                          <label className="checkbox-label">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => onToggleProgress(selectedBranch, selectedNode, qIdx)}
                            />
                            <span className="checkbox-custom"></span>
                          </label>
                          <span className="question-number">Q{qIdx + 1}</span>
                          <span className={`difficulty-tag ${q.l}`}>
                            {q.l}
                          </span>
                        </div>
                        <p className="question-text">{q.q}</p>
                        {showHints && (
                          <div className="hint-box">
                            {q.hint ? (
                              <><strong>💡 Hint:</strong> {q.hint}</>
                            ) : (
                              <span className="no-hint">💭 No hint available for this question</span>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
