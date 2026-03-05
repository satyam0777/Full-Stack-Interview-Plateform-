import { useState, useRef, useEffect, useCallback } from 'react';

export function useZoom(svgRef) {
  const [viewBox, setViewBox] = useState({ x: 0, y: 0, w: 1400, h: 720 });
  const [isPanning, setIsPanning] = useState(false);
  const startPoint = useRef({ x: 0, y: 0 });

  const updateViewBox = useCallback((newViewBox) => {
    if (svgRef.current) {
      svgRef.current.setAttribute('viewBox', `${newViewBox.x} ${newViewBox.y} ${newViewBox.w} ${newViewBox.h}`);
      setViewBox(newViewBox);
    }
  }, [svgRef]);

  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const zoomIntensity = 0.1;
    const direction = e.deltaY > 0 ? 1 : -1;
    const factor = 1 + direction * zoomIntensity;

    if (!svgRef.current) return;

    setViewBox(prev => {
      const rect = svgRef.current.getBoundingClientRect();
      const mouseX = ((e.clientX - rect.left) / rect.width) * prev.w + prev.x;
      const mouseY = ((e.clientY - rect.top) / rect.height) * prev.h + prev.y;

      const newW = prev.w * factor;
      const newH = prev.h * factor;

      if (newW > 800 && newW < 4000) {
        const newViewBox = {
          x: prev.x + (mouseX - prev.x) * (1 - factor),
          y: prev.y + (mouseY - prev.y) * (1 - factor),
          w: newW,
          h: newH
        };
        if (svgRef.current) {
          svgRef.current.setAttribute('viewBox', `${newViewBox.x} ${newViewBox.y} ${newViewBox.w} ${newViewBox.h}`);
        }
        return newViewBox;
      }
      return prev;
    });
  }, [svgRef]);

  const handleMouseDown = useCallback((e) => {
    if (e.target.tagName === 'svg' || e.target.classList.contains('branch-line')) {
      setIsPanning(true);
      startPoint.current = { x: e.clientX, y: e.clientY };
      if (svgRef.current) {
        svgRef.current.style.cursor = 'grabbing';
      }
    }
  }, [svgRef]);

  const zoomIn = useCallback(() => {
    setViewBox(prev => {
      const factor = 0.8;
      const centerX = prev.x + prev.w / 2;
      const centerY = prev.y + prev.h / 2;
      const newViewBox = {
        x: centerX - (prev.w * factor) / 2,
        y: centerY - (prev.h * factor) / 2,
        w: prev.w * factor,
        h: prev.h * factor
      };
      if (svgRef.current) {
        svgRef.current.setAttribute('viewBox', `${newViewBox.x} ${newViewBox.y} ${newViewBox.w} ${newViewBox.h}`);
      }
      return newViewBox;
    });
  }, [svgRef]);

  const zoomOut = useCallback(() => {
    setViewBox(prev => {
      const factor = 1.25;
      const newW = prev.w * factor;
      if (newW <= 4000) {
        const centerX = prev.x + prev.w / 2;
        const centerY = prev.y + prev.h / 2;
        const newViewBox = {
          x: centerX - newW / 2,
          y: centerY - (prev.h * factor) / 2,
          w: newW,
          h: prev.h * factor
        };
        if (svgRef.current) {
          svgRef.current.setAttribute('viewBox', `${newViewBox.x} ${newViewBox.y} ${newViewBox.w} ${newViewBox.h}`);
        }
        return newViewBox;
      }
      return prev;
    });
  }, [svgRef]);

  const resetZoom = useCallback(() => {
    const newViewBox = { x: 0, y: 0, w: 1400, h: 720 };
    if (svgRef.current) {
      svgRef.current.setAttribute('viewBox', `${newViewBox.x} ${newViewBox.y} ${newViewBox.w} ${newViewBox.h}`);
    }
    setViewBox(newViewBox);
  }, [svgRef]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '0' && e.ctrlKey) {
        e.preventDefault();
        resetZoom();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        zoomIn();
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        zoomOut();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [resetZoom, zoomIn, zoomOut]);

  useEffect(() => {
    const handleMouseMoveGlobal = (e) => {
      if (!isPanning || !svgRef.current) return;

      const rect = svgRef.current.getBoundingClientRect();
      const dx = (e.clientX - startPoint.current.x) * (viewBox.w / rect.width);
      const dy = (e.clientY - startPoint.current.y) * (viewBox.h / rect.height);

      const newViewBox = {
        ...viewBox,
        x: viewBox.x - dx,
        y: viewBox.y - dy
      };

      startPoint.current = { x: e.clientX, y: e.clientY };
      if (svgRef.current) {
        svgRef.current.setAttribute('viewBox', `${newViewBox.x} ${newViewBox.y} ${newViewBox.w} ${newViewBox.h}`);
      }
      setViewBox(newViewBox);
    };

    const handleMouseUpGlobal = () => {
      setIsPanning(false);
      if (svgRef.current) {
        svgRef.current.style.cursor = 'default';
      }
    };

    if (isPanning) {
      document.addEventListener('mousemove', handleMouseMoveGlobal);
      document.addEventListener('mouseup', handleMouseUpGlobal);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMoveGlobal);
      document.removeEventListener('mouseup', handleMouseUpGlobal);
    };
  }, [isPanning, viewBox, svgRef]);

  return {
    viewBox,
    handleWheel,
    handleMouseDown,
    zoomIn,
    zoomOut,
    resetZoom
  };
}
