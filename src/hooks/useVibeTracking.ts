'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { detectVibe, type VibeState, type TypingMetrics } from '@/lib/vibeDetector';

interface VibeEntry {
  state: VibeState;
  timestamp: number;
  duration: number;
}

export function useVibeTracking() {
  const [currentVibe, setCurrentVibe] = useState<VibeState>('thinking');
  const [sessionDuration, setSessionDuration] = useState(0);
  const [history, setHistory] = useState<VibeEntry[]>([]);
  const [stuckDuration, setStuckDuration] = useState(0);
  
  const metricsRef = useRef({
    keystrokes: 0,
    backspaces: 0,
    pauses: 0,
    errors: 0,
    lastKeystroke: Date.now(),
    windowStart: Date.now(),
    currentStateStart: Date.now(),
  });

  // Track session duration
  useEffect(() => {
    const interval = setInterval(() => {
      const mins = Math.floor((Date.now() - metricsRef.current.windowStart) / 60000);
      setSessionDuration(mins);
      
      // Track stuck duration
      if (currentVibe === 'stuck' || currentVibe === 'frustrated') {
        const stuckMins = Math.floor((Date.now() - metricsRef.current.currentStateStart) / 60000);
        setStuckDuration(stuckMins);
      } else {
        setStuckDuration(0);
      }
    }, 10000); // Update every 10 seconds
    
    return () => clearInterval(interval);
  }, [currentVibe]);

  const recordKeystroke = useCallback((hasBackspace: boolean = false, hasError: boolean = false) => {
    const now = Date.now();
    const timeSinceLast = (now - metricsRef.current.lastKeystroke) / 1000;
    
    metricsRef.current.keystrokes++;
    if (hasBackspace) metricsRef.current.backspaces++;
    if (timeSinceLast > 2) metricsRef.current.pauses++;
    if (hasError) metricsRef.current.errors++;
    
    metricsRef.current.lastKeystroke = now;
    
    // Analyze every 15 seconds or 20 keystrokes
    const windowDuration = (now - metricsRef.current.windowStart) / 1000;
    if (windowDuration > 15 || metricsRef.current.keystrokes > 20) {
      const { state } = detectVibe({
        keystrokes: metricsRef.current.keystrokes,
        backspaces: metricsRef.current.backspaces,
        pauses: metricsRef.current.pauses,
        errors: metricsRef.current.errors,
        duration: windowDuration,
      });
      
      // Add to history if state changed
      if (state !== currentVibe) {
        const duration = (now - metricsRef.current.currentStateStart) / 1000;
        setHistory(prev => [...prev, {
          state: currentVibe,
          timestamp: metricsRef.current.currentStateStart,
          duration
        }]);
        metricsRef.current.currentStateStart = now;
        setCurrentVibe(state);
      }
      
      // Reset window
      metricsRef.current = {
        ...metricsRef.current,
        keystrokes: 0,
        backspaces: 0,
        pauses: 0,
        errors: 0,
        windowStart: now,
      };
    }
  }, [currentVibe]);

  return {
    currentVibe,
    sessionDuration,
    stuckDuration,
    history,
    recordKeystroke,
  };
}