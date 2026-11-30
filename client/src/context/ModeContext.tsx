import React, { createContext, useContext, useState, useEffect } from 'react';
import type { AppViewMode } from '../data/ecosystemData';

interface ModeContextValue {
  mode: AppViewMode;
  setMode: (mode: AppViewMode) => void;
  toggleMode: () => void;
  isFullscreen: boolean;
  toggleFullscreen: () => void;
}

const ModeContext = createContext<ModeContextValue | null>(null);
const STORAGE_KEY = 'haiphong_salekit_mode_v1';

export const ModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<AppViewMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'academy' ? 'academy' : 'pitch';
    } catch {
      return 'pitch';
    }
  });

  const [isFullscreen, setIsFullscreen] = useState(false);

  const setMode = (next: AppViewMode) => {
    setModeState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const toggleMode = () => setMode(mode === 'pitch' ? 'academy' : 'pitch');

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <ModeContext.Provider value={{ mode, setMode, toggleMode, isFullscreen, toggleFullscreen }}>
      {children}
    </ModeContext.Provider>
  );
};

export const useAppMode = (): ModeContextValue => {
  const ctx = useContext(ModeContext);
  if (!ctx) throw new Error('useAppMode must be used within ModeProvider');
  return ctx;
};
