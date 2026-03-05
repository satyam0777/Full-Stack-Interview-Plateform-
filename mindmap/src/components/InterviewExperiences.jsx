import React, { useState, useEffect } from 'react';
import { DATA } from '../data/mindmapData';
import './InterviewExperiences.css';

export function InterviewExperiences({ onClose, onNavigateToTopic }) {
  const [experiences, setExperiences] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  
  // Form state
  const [formData, setFormData] = useState({
    companyName: '',
    date: '',
    role: '',
    round: '',
    topicsAsked: '',
    questionsAsked: '',
    doubts: '',
    notes: '',
    difficulty: 3
  });

  // Load experiences from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('interviewExperiences');
    if (stored) {
      setExperiences(JSON.parse(stored));
    }
  }, []);

  // ESC key handler
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        if (showForm) {
          setShowForm(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose, showForm]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Add new interview experience
  const handleSubmit = (e) => {
    e.preventDefault();
    const newExperience = {
      id: Date.now(),
      ...formData,
      topicsAsked: formData.topicsAsked.split(',').map(t => t.trim()).filter(Boolean)
    };
    
    const updated = [newExperience, ...experiences];
    setExperiences(updated);
    localStorage.setItem('interviewExperiences', JSON.stringify(updated));
    
    // Reset form
    setFormData({
      companyName: '',
      date: '',
      role: '',
      round: '',
      topicsAsked: '',
      questionsAsked: '',
      doubts: '',
      notes: '',
      difficulty: 3
    });
    setShowForm(false);
  };

  // Delete experience
  const handleDelete = (id) => {
    const updated = experiences.filter(exp => exp.id !== id);
    setExperiences(updated);
    localStorage.setItem('interviewExperiences', JSON.stringify(updated));
  };

  // Search mindmap for topics/concepts
  const handleSearch = (query) => {
    setSearchQuery(query);
    
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    const results = [];
    const searchLower = query.toLowerCase();

    Object.entries(DATA).forEach(([branchKey, branch]) => {
      // Search in branch label
      if (branch.label.toLowerCase().includes(searchLower)) {
        results.push({
          type: 'branch',
          branchKey,
          branchLabel: branch.label,
          match: `Topic: ${branch.label}`,
          icon: branch.icon
        });
      }

      // Search in nodes
      branch.nodes.forEach((node, nodeIdx) => {
        const searchIn = [
          node.label,
          node.concept,
          ...(node.questions || []).map(q => q.q)
        ].join(' ').toLowerCase();

        if (searchIn.includes(searchLower)) {
          results.push({
            type: 'node',
            branchKey,
            nodeIdx,
            branchLabel: branch.label,
            nodeLabel: node.label,
            match: node.label,
            icon: branch.icon,
            level: node.level
          });
        }
      });
    });

    setSearchResults(results);
  };

  // Navigate to topic in mindmap
  const handleNavigate = (result) => {
    onNavigateToTopic(result.branchKey, result.nodeIdx);
    onClose();
  };

  // Calculate stats
  const topicsCount = {};
  const doubtsCount = {};
  
  experiences.forEach(exp => {
    exp.topicsAsked.forEach(topic => {
      topicsCount[topic] = (topicsCount[topic] || 0) + 1;
    });
    
    if (exp.doubts) {
      const doubtKeywords = exp.doubts.toLowerCase().split(/[,\s]+/);
      doubtKeywords.forEach(keyword => {
        if (keyword.length > 3) {
          doubtsCount[keyword] = (doubtsCount[keyword] || 0) + 1;
        }
      });
    }
  });

  const topTopics = Object.entries(topicsCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  
  const commonDoubts = Object.entries(doubtsCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div className="interview-experiences-overlay">
      <div className="interview-experiences-page">
        {/* Header */}
        <div className="interview-experiences-header">
          <button className="back-btn" onClick={onClose}>
            ← Back
          </button>
          <h1>📝 Interview Experiences</h1>
          <button className="add-btn" onClick={() => setShowForm(true)}>
            + Add Interview
          </button>
        </div>

        {/* Content */}
        <div className="interview-experiences-content">
          {/* Stats Section */}
          {experiences.length > 0 && (
            <div className="stats-section">
              <div className="stat-card">
                <h3>📊 Total Interviews</h3>
                <p className="stat-number">{experiences.length}</p>
              </div>
              
              {topTopics.length > 0 && (
                <div className="stat-card">
                  <h3>🔥 Most Asked Topics</h3>
                  <div className="tag-list">
                    {topTopics.map(([topic, count]) => (
                      <span key={topic} className="stat-tag">
                        {topic} <span className="count">({count})</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {commonDoubts.length > 0 && (
                <div className="stat-card">
                  <h3>⚠️ Areas to Improve</h3>
                  <div className="tag-list">
                    {commonDoubts.map(([doubt, count]) => (
                      <span key={doubt} className="stat-tag weakness">
                        {doubt} <span className="count">({count})</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Search Mindmap Section */}
          <div className="search-section">
            <h2>🔍 Search Concepts in Mindmap</h2>
            <p className="search-hint">Search for topics, concepts, or doubts to find related questions in your mindmap</p>
            
            <input
              type="text"
              className="search-input"
              placeholder="Search concepts (e.g., hooks, promises, indexing)..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
            />

            {searchResults.length > 0 && (
              <div className="search-results">
                <p className="results-count">{searchResults.length} results found</p>
                {searchResults.map((result, idx) => (
                  <div 
                    key={idx} 
                    className="search-result-card"
                    onClick={() => handleNavigate(result)}
                  >
                    <span className="result-icon">{result.icon}</span>
                    <div className="result-info">
                      <h4>{result.match}</h4>
                      <p className="result-path">
                        {result.branchLabel} {result.nodeLabel && `→ ${result.nodeLabel}`}
                      </p>
                    </div>
                    {result.level && (
                      <span className={`level-badge ${result.level.toLowerCase()}`}>
                        {result.level}
                      </span>
                    )}
                    <span className="navigate-icon">→</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add Interview Form */}
          {showForm && (
            <div className="form-modal">
              <div className="form-container">
                <div className="form-header">
                  <h2>Add Interview Experience</h2>
                  <button className="close-form-btn" onClick={() => setShowForm(false)}>×</button>
                </div>
                
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Company Name *</label>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        required
                        placeholder="e.g., Google, Amazon"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Interview Date *</label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Role/Position</label>
                      <input
                        type="text"
                        name="role"
                        value={formData.role}
                        onChange={handleInputChange}
                        placeholder="e.g., Full Stack Developer"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Interview Round</label>
                      <select name="round" value={formData.round} onChange={handleInputChange}>
                        <option value="">Select Round</option>
                        <option value="Screening">Screening</option>
                        <option value="Technical Round 1">Technical Round 1</option>
                        <option value="Technical Round 2">Technical Round 2</option>
                        <option value="Technical Round 3">Technical Round 3</option>
                        <option value="Coding Round">Coding Round</option>
                        <option value="System Design">System Design</option>
                        <option value="HR Round">HR Round</option>
                        <option value="Final Round">Final Round</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Topics Asked (comma-separated)</label>
                    <input
                      type="text"
                      name="topicsAsked"
                      value={formData.topicsAsked}
                      onChange={handleInputChange}
                      placeholder="e.g., React Hooks, MongoDB Aggregation, Express Middleware"
                    />
                  </div>

                  <div className="form-group">
                    <label>Questions Asked</label>
                    <textarea
                      name="questionsAsked"
                      value={formData.questionsAsked}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="List the specific questions they asked..."
                    />
                  </div>

                  <div className="form-group">
                    <label>What did you struggle with?</label>
                    <textarea
                      name="doubts"
                      value={formData.doubts}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="Concepts or questions you found difficult..."
                    />
                  </div>

                  <div className="form-group">
                    <label>Overall Notes</label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      rows="2"
                      placeholder="Any additional notes about the interview..."
                    />
                  </div>

                  <div className="form-group">
                    <label>Difficulty Rating: {formData.difficulty}/5</label>
                    <input
                      type="range"
                      name="difficulty"
                      min="1"
                      max="5"
                      value={formData.difficulty}
                      onChange={handleInputChange}
                      className="difficulty-slider"
                    />
                    <div className="difficulty-labels">
                      <span>Easy</span>
                      <span>Hard</span>
                    </div>
                  </div>

                  <div className="form-actions">
                    <button type="button" onClick={() => setShowForm(false)} className="cancel-btn">
                      Cancel
                    </button>
                    <button type="submit" className="submit-btn">
                      Save Interview
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Experiences List */}
          <div className="experiences-list">
            <h2>Your Interview History</h2>
            
            {experiences.length === 0 ? (
              <div className="empty-state">
                <p>📝 No interview experiences recorded yet.</p>
                <p>Click "Add Interview" to start tracking your interviews!</p>
              </div>
            ) : (
              experiences.map(exp => (
                <div key={exp.id} className="experience-card">
                  <div className="exp-header">
                    <div className="exp-title">
                      <h3>{exp.companyName}</h3>
                      <span className="exp-date">{new Date(exp.date).toLocaleDateString()}</span>
                    </div>
                    <button className="delete-btn" onClick={() => handleDelete(exp.id)}>
                      🗑️
                    </button>
                  </div>
                  
                  {exp.role && (
                    <p className="exp-role">
                      <strong>Role:</strong> {exp.role}
                    </p>
                  )}
                  
                  {exp.round && (
                    <p className="exp-round">
                      <strong>Round:</strong> {exp.round}
                    </p>
                  )}
                  
                  {exp.topicsAsked.length > 0 && (
                    <div className="exp-topics">
                      <strong>Topics Asked:</strong>
                      <div className="tag-list">
                        {exp.topicsAsked.map((topic, idx) => (
                          <span key={idx} className="topic-tag">{topic}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {exp.questionsAsked && (
                    <div className="exp-section">
                      <strong>Questions:</strong>
                      <p>{exp.questionsAsked}</p>
                    </div>
                  )}
                  
                  {exp.doubts && (
                    <div className="exp-section doubts">
                      <strong>⚠️ Struggled With:</strong>
                      <p>{exp.doubts}</p>
                    </div>
                  )}
                  
                  {exp.notes && (
                    <div className="exp-section">
                      <strong>Notes:</strong>
                      <p>{exp.notes}</p>
                    </div>
                  )}
                  
                  <div className="exp-footer">
                    <span className="difficulty-badge">
                      Difficulty: {'⭐'.repeat(exp.difficulty)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
