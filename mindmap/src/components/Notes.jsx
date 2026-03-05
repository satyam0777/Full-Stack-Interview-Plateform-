import React, { useState, useEffect } from 'react';
import './Notes.css';

export function Notes({ onClose }) {
  const [notes, setNotes] = useState([]);
  const [showEditor, setShowEditor] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  
  // Editor state
  const [noteData, setNoteData] = useState({
    title: '',
    content: '',
    category: 'general'
  });

  const categories = [
    { id: 'general', label: 'General', icon: '📝', color: '#667eea' },
    { id: 'code', label: 'Code Snippet', icon: '💻', color: '#00ff88' },
    { id: 'concept', label: 'Concept', icon: '💡', color: '#ffc107' },
    { id: 'interview', label: 'Interview Tip', icon: '🎯', color: '#ff6b6b' },
    { id: 'todo', label: 'To-Do', icon: '✅', color: '#2196f3' },
    { id: 'important', label: 'Important', icon: '⭐', color: '#ff4444' }
  ];

  // Load notes from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('personalNotes');
    if (stored) {
      setNotes(JSON.parse(stored));
    }
  }, []);

  // ESC key handler
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        if (showEditor) {
          handleCloseEditor();
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose, showEditor]);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNoteData(prev => ({ ...prev, [name]: value }));
  };

  // Open editor for new note
  const handleNewNote = () => {
    setEditingNote(null);
    setNoteData({ title: '', content: '', category: 'general' });
    setShowEditor(true);
  };

  // Open editor for editing existing note
  const handleEditNote = (note) => {
    setEditingNote(note.id);
    setNoteData({
      title: note.title,
      content: note.content,
      category: note.category
    });
    setShowEditor(true);
  };

  // Close editor
  const handleCloseEditor = () => {
    setShowEditor(false);
    setEditingNote(null);
    setNoteData({ title: '', content: '', category: 'general' });
  };

  // Save note
  const handleSaveNote = (e) => {
    e.preventDefault();
    
    if (!noteData.title.trim() || !noteData.content.trim()) {
      return;
    }

    let updated;
    
    if (editingNote) {
      // Update existing note
      updated = notes.map(note => 
        note.id === editingNote 
          ? { ...note, ...noteData, updatedAt: new Date().toISOString() }
          : note
      );
    } else {
      // Create new note
      const newNote = {
        id: Date.now(),
        ...noteData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      updated = [newNote, ...notes];
    }
    
    setNotes(updated);
    localStorage.setItem('personalNotes', JSON.stringify(updated));
    handleCloseEditor();
  };

  // Delete note
  const handleDeleteNote = (id) => {
    if (!confirm('Delete this note?')) return;
    
    const updated = notes.filter(note => note.id !== id);
    setNotes(updated);
    localStorage.setItem('personalNotes', JSON.stringify(updated));
  };

  // Duplicate note
  const handleDuplicateNote = (note) => {
    const duplicated = {
      id: Date.now(),
      title: `${note.title} (Copy)`,
      content: note.content,
      category: note.category,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const updated = [duplicated, ...notes];
    setNotes(updated);
    localStorage.setItem('personalNotes', JSON.stringify(updated));
  };

  // Filter and search notes
  const filteredNotes = notes.filter(note => {
    const matchesSearch = 
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = filterCategory === 'all' || note.category === filterCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Get category info
  const getCategoryInfo = (categoryId) => {
    return categories.find(cat => cat.id === categoryId) || categories[0];
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString();
  };

  // Calculate stats
  const stats = {
    total: notes.length,
    byCategory: categories.map(cat => ({
      ...cat,
      count: notes.filter(n => n.category === cat.id).length
    })).filter(cat => cat.count > 0)
  };

  return (
    <div className="notes-overlay">
      <div className="notes-page">
        {/* Header */}
        <div className="notes-header">
          <button className="back-btn" onClick={onClose}>
            ← Back
          </button>
          <h1>📝 Personal Notes</h1>
          <button className="add-note-btn" onClick={handleNewNote}>
            + New Note
          </button>
        </div>

        {/* Content */}
        <div className="notes-content">
          {/* Stats & Controls */}
          <div className="notes-controls">
            <div className="stats-bar">
              <span className="total-count">{stats.total} Notes</span>
              {stats.byCategory.map(cat => (
                <span key={cat.id} className="category-count" style={{ color: cat.color }}>
                  {cat.icon} {cat.count}
                </span>
              ))}
            </div>

            <div className="controls-row">
              <input
                type="text"
                className="search-input"
                placeholder="🔍 Search notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              <select 
                className="category-filter"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="all">All Categories</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.icon} {cat.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Editor Modal */}
          {showEditor && (
            <div className="editor-modal">
              <div className="editor-container">
                <div className="editor-header">
                  <h2>{editingNote ? 'Edit Note' : 'New Note'}</h2>
                  <button className="close-editor-btn" onClick={handleCloseEditor}>×</button>
                </div>
                
                <form onSubmit={handleSaveNote}>
                  <div className="form-group">
                    <label>Title *</label>
                    <input
                      type="text"
                      name="title"
                      value={noteData.title}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter note title..."
                      autoFocus
                    />
                  </div>

                  <div className="form-group">
                    <label>Category</label>
                    <div className="category-selector">
                      {categories.map(cat => (
                        <button
                          key={cat.id}
                          type="button"
                          className={`category-btn ${noteData.category === cat.id ? 'active' : ''}`}
                          style={{ 
                            borderColor: noteData.category === cat.id ? cat.color : 'rgba(255,255,255,0.2)',
                            background: noteData.category === cat.id ? `${cat.color}20` : 'transparent'
                          }}
                          onClick={() => setNoteData(prev => ({ ...prev, category: cat.id }))}
                        >
                          {cat.icon} {cat.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Content *</label>
                    <textarea
                      name="content"
                      value={noteData.content}
                      onChange={handleInputChange}
                      required
                      rows="12"
                      placeholder="Write anything here... code snippets, concepts, ideas, reminders..."
                    />
                  </div>

                  <div className="editor-actions">
                    <button type="button" onClick={handleCloseEditor} className="cancel-btn">
                      Cancel
                    </button>
                    <button type="submit" className="save-btn">
                      {editingNote ? 'Update' : 'Save'} Note
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Notes Grid */}
          <div className="notes-grid">
            {filteredNotes.length === 0 ? (
              <div className="empty-state">
                {searchQuery || filterCategory !== 'all' ? (
                  <>
                    <p>🔍 No notes found</p>
                    <p>Try different search terms or category</p>
                  </>
                ) : (
                  <>
                    <p>📝 No notes yet</p>
                    <p>Click "New Note" to start writing!</p>
                  </>
                )}
              </div>
            ) : (
              filteredNotes.map(note => {
                const category = getCategoryInfo(note.category);
                
                return (
                  <div key={note.id} className="note-card">
                    <div className="note-header">
                      <span 
                        className="note-category"
                        style={{ 
                          background: `${category.color}20`,
                          color: category.color,
                          borderColor: `${category.color}40`
                        }}
                      >
                        {category.icon} {category.label}
                      </span>
                      <div className="note-actions">
                        <button 
                          className="action-btn duplicate"
                          onClick={() => handleDuplicateNote(note)}
                          title="Duplicate"
                        >
                          📋
                        </button>
                        <button 
                          className="action-btn edit"
                          onClick={() => handleEditNote(note)}
                          title="Edit"
                        >
                          ✏️
                        </button>
                        <button 
                          className="action-btn delete"
                          onClick={() => handleDeleteNote(note.id)}
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>

                    <h3 className="note-title">{note.title}</h3>
                    
                    <div className="note-content">
                      {note.content}
                    </div>

                    <div className="note-footer">
                      <span className="note-date" title={new Date(note.updatedAt).toLocaleString()}>
                        🕒 {formatDate(note.updatedAt)}
                      </span>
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
