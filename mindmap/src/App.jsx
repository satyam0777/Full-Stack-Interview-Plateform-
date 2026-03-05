import { useState, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { Tabs } from './components/Tabs';
import { MindMapSVG } from './components/MindMapSVG';
import { Panel } from './components/Panel';
import { References } from './components/References';
import { InterviewExperiences } from './components/InterviewExperiences';
import { StudyPlanner } from './components/StudyPlanner';
import { Notes } from './components/Notes';
import { Ticker } from './components/Ticker';
import { Legend } from './components/Legend';
import { Footer } from './components/Footer';
import { ZoomControls } from './components/ZoomControls';
import { useProgress } from './hooks/useProgress';
import { useZoom } from './hooks/useZoom';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [showHints, setShowHints] = useState(false);
  const [showReferences, setShowReferences] = useState(false);
  const [showInterviewExp, setShowInterviewExp] = useState(false);
  const [showStudyPlan, setShowStudyPlan] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  
  const svgRef = useRef(null);
  const { progress, toggleProgress, clearProgress } = useProgress();
  const zoomControls = useZoom(svgRef);

  // Handle branch click
  const handleBranchClick = (branchKey) => {
    setSelectedBranch(branchKey);
    setSelectedNode(null);
  };

  // Handle node click
  const handleNodeClick = (branchKey, nodeIdx) => {
    setSelectedBranch(branchKey);
    setSelectedNode(nodeIdx);
    setShowHints(false);
  };

  // Close panel
  const handleClosePanel = () => {
    setSelectedBranch(null);
    setSelectedNode(null);
  };

  // Toggle references
  const handleReferencesClick = () => {
    setShowReferences(true);
  };

  const handleCloseReferences = () => {
    setShowReferences(false);
  };

  // Toggle interview experiences
  const handleInterviewExpClick = () => {
    setShowInterviewExp(true);
  };

  const handleCloseInterviewExp = () => {
    setShowInterviewExp(false);
  };

  // Toggle study planner
  const handleStudyPlanClick = () => {
    setShowStudyPlan(true);
  };

  const handleCloseStudyPlan = () => {
    setShowStudyPlan(false);
  };

  // Toggle notes
  const handleNotesClick = () => {
    setShowNotes(true);
  };

  const handleCloseNotes = () => {
    setShowNotes(false);
  };

  // Navigate to topic from interview experience search
  const handleNavigateToTopic = (branchKey, nodeIdx) => {
    setSelectedBranch(branchKey);
    setSelectedNode(nodeIdx || null);
    setShowHints(false);
  };

  // Toggle hints
  const handleToggleHints = () => {
    setShowHints(prev => !prev);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (showReferences) {
          handleCloseReferences();
        } else if (showInterviewExp) {
          handleCloseInterviewExp();
        } else if (showStudyPlan) {
          handleCloseStudyPlan();
        } else if (showNotes) {
          handleCloseNotes();
        } else {
          handleClosePanel();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showReferences, showInterviewExp, showStudyPlan, showNotes]);

  return (
    <div className="app">
      <Header 
        onReferencesClick={handleReferencesClick}
        onInterviewExpClick={handleInterviewExpClick}
        onStudyPlanClick={handleStudyPlanClick}
        onNotesClick={handleNotesClick}
      />
      <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="main-content">
        <div className="mindmap-container">
          <MindMapSVG
            activeTab={activeTab}
            onBranchClick={handleBranchClick}
            onNodeClick={handleNodeClick}
            selectedBranch={selectedBranch}
            svgRef={svgRef}
            zoomControls={zoomControls}
          />
        </div>
        
        <ZoomControls
          onZoomIn={zoomControls.zoomIn}
          onZoomOut={zoomControls.zoomOut}
          onReset={zoomControls.resetZoom}
        />

        {selectedBranch && (
          <Panel
            selectedBranch={selectedBranch}
            selectedNode={selectedNode}
            onClose={handleClosePanel}
            onNodeClick={handleNodeClick}
            progress={progress}
            onToggleProgress={toggleProgress}
            showHints={showHints}
            onToggleHints={handleToggleHints}
          />
        )}
      </main>

      {showReferences && <References onClose={handleCloseReferences} />}
      {showInterviewExp && (
        <InterviewExperiences 
          onClose={handleCloseInterviewExp}
          onNavigateToTopic={handleNavigateToTopic}
        />
      )}
      {showStudyPlan && <StudyPlanner onClose={handleCloseStudyPlan} />}
      {showNotes && <Notes onClose={handleCloseNotes} />}

      <Ticker />
      <Legend />
      <Footer progress={progress} />
    </div>
  );
}

export default App;
