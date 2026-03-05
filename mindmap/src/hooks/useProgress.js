import { useState, useEffect } from 'react';

export function useProgress() {
  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem('mernProgress');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('mernProgress', JSON.stringify(progress));
  }, [progress]);

  const toggleProgress = (key, nodeIdx, qIdx) => {
    const progressKey = `${key}-${nodeIdx}-${qIdx}`;
    setProgress(prev => {
      const newProgress = { ...prev };
      if (newProgress[progressKey]) {
        delete newProgress[progressKey];
      } else {
        newProgress[progressKey] = true;
      }
      return newProgress;
    });
  };

  const clearProgress = () => {
    if (confirm('Are you sure you want to clear all progress? This cannot be undone.')) {
      setProgress({});
      localStorage.removeItem('mernProgress');
    }
  };

  const isChecked = (key, nodeIdx, qIdx) => {
    const progressKey = `${key}-${nodeIdx}-${qIdx}`;
    return !!progress[progressKey];
  };

  return { progress, toggleProgress, clearProgress, isChecked };
}
