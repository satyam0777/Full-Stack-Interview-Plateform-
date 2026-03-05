import React, { useState, useEffect } from 'react';
import './StudyPlanner.css';

export function StudyPlanner({ onClose }) {
  const [plans, setPlans] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [activeView, setActiveView] = useState('all'); // all, day, week, month, custom
  
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    planType: 'day', // day, week, month, custom
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    tasks: ['']
  });

  // Load plans from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('studyPlans');
    if (stored) {
      setPlans(JSON.parse(stored));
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

  // Calculate end date based on plan type
  const calculateEndDate = (startDate, planType) => {
    const start = new Date(startDate);
    let end = new Date(startDate);
    
    switch(planType) {
      case 'day':
        end = new Date(start);
        break;
      case 'week':
        end.setDate(start.getDate() + 6);
        break;
      case 'month':
        end.setMonth(start.getMonth() + 1);
        end.setDate(end.getDate() - 1);
        break;
      default:
        return formData.endDate;
    }
    
    return end.toISOString().split('T')[0];
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'planType' || name === 'startDate') {
      const newPlanType = name === 'planType' ? value : formData.planType;
      const newStartDate = name === 'startDate' ? value : formData.startDate;
      const newEndDate = calculateEndDate(newStartDate, newPlanType);
      
      setFormData(prev => ({
        ...prev,
        [name]: value,
        endDate: newPlanType === 'custom' ? prev.endDate : newEndDate
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  // Handle task input
  const handleTaskChange = (index, value) => {
    const newTasks = [...formData.tasks];
    newTasks[index] = value;
    setFormData(prev => ({ ...prev, tasks: newTasks }));
  };

  // Add new task input
  const addTaskInput = () => {
    setFormData(prev => ({ ...prev, tasks: [...prev.tasks, ''] }));
  };

  // Remove task input
  const removeTaskInput = (index) => {
    const newTasks = formData.tasks.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, tasks: newTasks }));
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newPlan = {
      id: Date.now(),
      ...formData,
      tasks: formData.tasks.filter(t => t.trim()).map(task => ({
        id: Date.now() + Math.random(),
        text: task,
        completed: false,
        completedAt: null
      })),
      createdAt: new Date().toISOString()
    };
    
    const updated = [newPlan, ...plans];
    setPlans(updated);
    localStorage.setItem('studyPlans', JSON.stringify(updated));
    
    // Reset form
    setFormData({
      title: '',
      description: '',
      planType: 'day',
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      tasks: ['']
    });
    setShowForm(false);
  };

  // Toggle task completion
  const toggleTask = (planId, taskId) => {
    const updated = plans.map(plan => {
      if (plan.id === planId) {
        return {
          ...plan,
          tasks: plan.tasks.map(task => {
            if (task.id === taskId) {
              return {
                ...task,
                completed: !task.completed,
                completedAt: !task.completed ? new Date().toISOString() : null
              };
            }
            return task;
          })
        };
      }
      return plan;
    });
    
    setPlans(updated);
    localStorage.setItem('studyPlans', JSON.stringify(updated));
  };

  // Delete plan
  const deletePlan = (id) => {
    const updated = plans.filter(plan => plan.id !== id);
    setPlans(updated);
    localStorage.setItem('studyPlans', JSON.stringify(updated));
  };

  // Calculate plan progress
  const calculateProgress = (plan) => {
    if (plan.tasks.length === 0) return 0;
    const completed = plan.tasks.filter(t => t.completed).length;
    return Math.round((completed / plan.tasks.length) * 100);
  };

  // Check if plan is active, upcoming, or expired
  const getPlanStatus = (plan) => {
    const today = new Date().toISOString().split('T')[0];
    if (today < plan.startDate) return 'upcoming';
    if (today > plan.endDate) return 'expired';
    return 'active';
  };

  // Filter plans by view
  const filteredPlans = plans.filter(plan => {
    if (activeView === 'all') return true;
    if (activeView === 'custom') return plan.planType === 'custom';
    return plan.planType === activeView;
  });

  // Calculate overall statistics
  const calculateStats = () => {
    const totalPlans = plans.length;
    const totalTasks = plans.reduce((sum, plan) => sum + plan.tasks.length, 0);
    const completedTasks = plans.reduce((sum, plan) => 
      sum + plan.tasks.filter(t => t.completed).length, 0);
    const activePlans = plans.filter(p => getPlanStatus(p) === 'active').length;
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    
    // Calculate effort needed
    const incompletePlans = plans.filter(p => calculateProgress(p) < 100).length;
    const incompleteTasks = totalTasks - completedTasks;
    
    return {
      totalPlans,
      totalTasks,
      completedTasks,
      incompleteTasks,
      activePlans,
      completionRate,
      incompletePlans
    };
  };

  const stats = calculateStats();

  // Get plan type label
  const getPlanTypeLabel = (type) => {
    const labels = {
      day: 'Daily',
      week: 'Weekly',
      month: 'Monthly',
      custom: 'Custom'
    };
    return labels[type] || type;
  };

  return (
    <div className="study-planner-overlay">
      <div className="study-planner-page">
        {/* Header */}
        <div className="study-planner-header">
          <button className="back-btn" onClick={onClose}>
            ← Back
          </button>
          <h1>📅 Study Planner</h1>
          <button className="add-plan-btn" onClick={() => setShowForm(true)}>
            + New Plan
          </button>
        </div>

        {/* Content */}
        <div className="study-planner-content">
          {/* Statistics Dashboard */}
          <div className="stats-dashboard">
            <div className="stat-card primary">
              <div className="stat-icon">📊</div>
              <div className="stat-info">
                <h3>Overall Progress</h3>
                <div className="progress-ring">
                  <span className="progress-value">{stats.completionRate}%</span>
                </div>
                <p className="stat-detail">{stats.completedTasks} / {stats.totalTasks} tasks done</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">📝</div>
              <div className="stat-info">
                <h3>Total Plans</h3>
                <p className="stat-number">{stats.totalPlans}</p>
                <p className="stat-detail">{stats.activePlans} active now</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">⏳</div>
              <div className="stat-info">
                <h3>Pending Tasks</h3>
                <p className="stat-number">{stats.incompleteTasks}</p>
                <p className="stat-detail">{stats.incompletePlans} incomplete plans</p>
              </div>
            </div>

            {stats.incompleteTasks > 0 && (
              <div className="stat-card warning">
                <div className="stat-icon">⚠️</div>
                <div className="stat-info">
                  <h3>Effort Needed</h3>
                  <p className="stat-message">
                    {stats.incompleteTasks < 10 
                      ? '✅ Almost there! Stay focused.' 
                      : stats.incompleteTasks < 25
                      ? '💪 Good progress! Keep pushing.'
                      : '🎯 Plan more efficiently. Break down big tasks.'}
                  </p>
                </div>
              </div>
            )}

            {stats.completionRate === 100 && stats.totalTasks > 0 && (
              <div className="stat-card success">
                <div className="stat-icon">🎉</div>
                <div className="stat-info">
                  <h3>Congratulations!</h3>
                  <p className="stat-message">All tasks completed! Create new plans to continue.</p>
                </div>
              </div>
            )}
          </div>

          {/* Filter Tabs */}
          <div className="filter-tabs">
            <button 
              className={activeView === 'all' ? 'active' : ''}
              onClick={() => setActiveView('all')}
            >
              All Plans
            </button>
            <button 
              className={activeView === 'day' ? 'active' : ''}
              onClick={() => setActiveView('day')}
            >
              Daily
            </button>
            <button 
              className={activeView === 'week' ? 'active' : ''}
              onClick={() => setActiveView('week')}
            >
              Weekly
            </button>
            <button 
              className={activeView === 'month' ? 'active' : ''}
              onClick={() => setActiveView('month')}
            >
              Monthly
            </button>
            <button 
              className={activeView === 'custom' ? 'active' : ''}
              onClick={() => setActiveView('custom')}
            >
              Custom
            </button>
          </div>

          {/* Add Plan Form */}
          {showForm && (
            <div className="form-modal">
              <div className="form-container">
                <div className="form-header">
                  <h2>Create Study Plan</h2>
                  <button className="close-form-btn" onClick={() => setShowForm(false)}>×</button>
                </div>
                
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Plan Title *</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g., React Hooks Deep Dive"
                    />
                  </div>

                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows="2"
                      placeholder="Brief description of what you'll study..."
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Plan Type *</label>
                      <select name="planType" value={formData.planType} onChange={handleInputChange}>
                        <option value="day">Day (Today)</option>
                        <option value="week">Week (7 days)</option>
                        <option value="month">Month</option>
                        <option value="custom">Custom Date Range</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Start Date *</label>
                      <input
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  {formData.planType === 'custom' && (
                    <div className="form-group">
                      <label>End Date *</label>
                      <input
                        type="date"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleInputChange}
                        min={formData.startDate}
                        required
                      />
                    </div>
                  )}

                  <div className="form-group">
                    <label>Tasks to Complete *</label>
                    <div className="tasks-list">
                      {formData.tasks.map((task, index) => (
                        <div key={index} className="task-input-row">
                          <input
                            type="text"
                            value={task}
                            onChange={(e) => handleTaskChange(index, e.target.value)}
                            placeholder={`Task ${index + 1}`}
                          />
                          {formData.tasks.length > 1 && (
                            <button 
                              type="button" 
                              className="remove-task-btn"
                              onClick={() => removeTaskInput(index)}
                            >
                              ×
                            </button>
                          )}
                        </div>
                      ))}
                      <button type="button" className="add-task-btn" onClick={addTaskInput}>
                        + Add Another Task
                      </button>
                    </div>
                  </div>

                  <div className="form-actions">
                    <button type="button" onClick={() => setShowForm(false)} className="cancel-btn">
                      Cancel
                    </button>
                    <button type="submit" className="submit-btn">
                      Create Plan
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Plans List */}
          <div className="plans-list">
            {filteredPlans.length === 0 ? (
              <div className="empty-state">
                <p>📅 No {activeView !== 'all' ? getPlanTypeLabel(activeView).toLowerCase() : ''} plans yet.</p>
                <p>Click "New Plan" to create your study schedule!</p>
              </div>
            ) : (
              filteredPlans.map(plan => {
                const progress = calculateProgress(plan);
                const status = getPlanStatus(plan);
                
                return (
                  <div key={plan.id} className={`plan-card ${status}`}>
                    <div className="plan-header">
                      <div className="plan-title-section">
                        <h3>{plan.title}</h3>
                        <span className={`plan-type-badge ${plan.planType}`}>
                          {getPlanTypeLabel(plan.planType)}
                        </span>
                        <span className={`status-badge ${status}`}>
                          {status === 'active' ? '🟢 Active' : status === 'upcoming' ? '🔵 Upcoming' : '⚪ Expired'}
                        </span>
                      </div>
                      <button className="delete-plan-btn" onClick={() => deletePlan(plan.id)}>
                        🗑️
                      </button>
                    </div>

                    {plan.description && (
                      <p className="plan-description">{plan.description}</p>
                    )}

                    <div className="plan-dates">
                      <span>📅 {new Date(plan.startDate).toLocaleDateString()}</span>
                      {plan.startDate !== plan.endDate && (
                        <span> → {new Date(plan.endDate).toLocaleDateString()}</span>
                      )}
                    </div>

                    <div className="progress-section">
                      <div className="progress-header">
                        <span>Progress</span>
                        <span className="progress-percentage">{progress}%</span>
                      </div>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                      <p className="progress-text">
                        {plan.tasks.filter(t => t.completed).length} / {plan.tasks.length} tasks completed
                      </p>
                    </div>

                    <div className="tasks-section">
                      {plan.tasks.map(task => (
                        <div key={task.id} className="task-item">
                          <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => toggleTask(plan.id, task.id)}
                            id={`task-${task.id}`}
                          />
                          <label htmlFor={`task-${task.id}`} className={task.completed ? 'completed' : ''}>
                            {task.text}
                          </label>
                          {task.completed && task.completedAt && (
                            <span className="completed-time">
                              ✓ {new Date(task.completedAt).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
