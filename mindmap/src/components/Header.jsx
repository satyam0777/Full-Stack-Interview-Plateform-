import React, { useState, useEffect } from 'react';
import './Header.css';

export function Header({ onReferencesClick, onInterviewExpClick, onStudyPlanClick, onNotesClick }) {
  const [visitCount, setVisitCount] = useState(0);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    // Get total visits
    const totalVisits = parseInt(localStorage.getItem('totalVisits') || '0');
    const newVisitCount = totalVisits + 1;
    localStorage.setItem('totalVisits', newVisitCount.toString());
    setVisitCount(newVisitCount);

    // Track active user session
    const sessionStart = Date.now();
    localStorage.setItem('lastActivity', sessionStart.toString());

    // Check for activity every 30 seconds
    const activityInterval = setInterval(() => {
      const lastActivity = parseInt(localStorage.getItem('lastActivity') || '0');
      const timeSinceActivity = Date.now() - lastActivity;
      
      // Consider inactive after 5 minutes
      if (timeSinceActivity > 5 * 60 * 1000) {
        setIsActive(false);
      } else {
        setIsActive(true);
      }
    }, 30000);

    // Update last activity on user interactions
    const updateActivity = () => {
      localStorage.setItem('lastActivity', Date.now().toString());
      setIsActive(true);
    };

    window.addEventListener('mousemove', updateActivity);
    window.addEventListener('keydown', updateActivity);
    window.addEventListener('click', updateActivity);
    window.addEventListener('scroll', updateActivity);

    return () => {
      clearInterval(activityInterval);
      window.removeEventListener('mousemove', updateActivity);
      window.removeEventListener('keydown', updateActivity);
      window.removeEventListener('click', updateActivity);
      window.removeEventListener('scroll', updateActivity);
    };
  }, []);
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="left">
            <div className="logo">
              <svg width="40" height="40" viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="18" fill="#667eea" opacity="0.2"/>
                <circle cx="20" cy="20" r="12" fill="#667eea" opacity="0.3"/>
                <circle cx="20" cy="20" r="6" fill="#667eea"/>
              </svg>
            </div>
            <div className="title-block">
              <h1>MERN + SQL Interview Prep</h1>
              <p className="subtitle">Interactive Mind Map - 320+ Questions</p>
            </div>
          </div>
          <div className="tech-pills">
            <span className="pill mongo">MongoDB</span>
            <span className="pill express">Express</span>
            <span className="pill react">React</span>
            <span className="pill node">Node.js</span>
            <span className="pill sql">SQL</span>
            <span className="pill full">Full-Stack</span>
            <button onClick={onReferencesClick} className="pill references-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
              </svg>
              References
            </button>
            <button onClick={onInterviewExpClick} className="pill interview-exp-btn">
              📝 Interview Exp
            </button>
            <button onClick={onStudyPlanClick} className="pill study-plan-btn">
              📅 Study Plan
            </button>
            <button onClick={onNotesClick} className="pill notes-btn">
              📝 Notes
            </button>
          </div>
          <div className="shortcuts">
            <span className="shortcut-hint">
              🔍 Zoom: <kbd>+</kbd> / <kbd>-</kbd> | Reset: <kbd>Ctrl+0</kbd>
            </span>
          </div>
          <div className="visitor-counter">
            <span className={`status-indicator ${isActive ? 'active' : 'inactive'}`}></span>
            <span className="visit-number">{visitCount.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
