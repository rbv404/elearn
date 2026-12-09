import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AccessibilitySettings } from '../types/lms';
import {
  DEFAULT_ACCESSIBILITY_SETTINGS,
  loadAccessibilitySettings,
  saveAccessibilitySettings,
} from '../utils/storage';

interface AccessibilityContextValue {
  settings: AccessibilitySettings;
  updateSetting: <K extends keyof AccessibilitySettings>(
    key: K,
    value: AccessibilitySettings[K]
  ) => void;
  toggleDarkLightMode: () => void;
  resetSettings: () => void;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  announcement: string;
  announce: (message: string) => void;
  isSpeaking: boolean;
  speechSupported: boolean;
  speakText: (text: string) => void;
  stopSpeaking: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => loadAccessibilitySettings());
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined';

  useEffect(() => {
    saveAccessibilitySettings(settings);
    const root = document.documentElement;
    root.setAttribute('data-theme', settings.theme);
    root.setAttribute('data-font-scale', String(settings.fontScale));
    root.setAttribute('data-line-spacing', settings.lineSpacing);
    root.setAttribute('data-dyslexia', settings.dyslexiaFont ? 'true' : 'false');
    root.setAttribute('data-focus-ring', settings.enhancedFocus ? 'true' : 'false');
    root.setAttribute('data-reduced-motion', settings.reducedMotion ? 'true' : 'false');
    root.setAttribute('data-simplified', settings.simplifiedMode ? 'true' : 'false');
    root.setAttribute('data-low-bandwidth', settings.lowBandwidthMode ? 'true' : 'false');
  }, [settings]);

  const announce = useCallback((message: string) => {
    setAnnouncement('');
    window.setTimeout(() => {
      setAnnouncement(message);
    }, 30);
  }, []);

  const updateSetting = useCallback(
    <K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => {
      setSettings((prev) => ({ ...prev, [key]: value }));
      announce(`Accessibility preference updated: ${String(key)} set to ${String(value)}.`);
    },
    [announce]
  );

  const toggleDarkLightMode = useCallback(() => {
    setSettings((prev) => {
      const nextTheme = prev.theme === 'light' ? 'dark' : 'light';
      announce(`Switched to ${nextTheme} mode.`);
      return { ...prev, theme: nextTheme };
    });
  }, [announce]);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_ACCESSIBILITY_SETTINGS);
    announce('Accessibility settings restored to Dark Mode defaults.');
  }, [announce]);

  const stopSpeaking = useCallback(() => {
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, [speechSupported]);

  const speakText = useCallback(
    (text: string) => {
      if (!speechSupported) {
        announce('Read-aloud speech synthesis is not supported in this browser.');
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new window.SpeechSynthesisUtterance(text);
      utterance.rate = settings.speechRate;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
      announce('Started reading content aloud.');
    },
    [announce, settings.speechRate, speechSupported]
  );

  useEffect(() => {
    return () => {
      if (speechSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [speechSupported]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey && event.key.toLowerCase() === 'a') {
        event.preventDefault();
        setIsDrawerOpen((prev) => {
          const next = !prev;
          announce(next ? 'Accessibility Centre drawer opened.' : 'Accessibility Centre drawer closed.');
          return next;
        });
      } else if (event.key === 'Escape' && isDrawerOpen) {
        setIsDrawerOpen(false);
        announce('Accessibility Centre drawer closed.');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [announce, isDrawerOpen]);

  return (
    <AccessibilityContext.Provider
      value={{
        settings,
        updateSetting,
        toggleDarkLightMode,
        resetSettings,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        toggleDrawer: () => setIsDrawerOpen((prev) => !prev),
        announcement,
        announce,
        isSpeaking,
        speechSupported,
        speakText,
        stopSpeaking,
      }}
    >
      {children}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </AccessibilityContext.Provider>
  );
};

export function useAccessibility(): AccessibilityContextValue {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return ctx;
}
