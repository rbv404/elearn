import React from 'react';
import { Accessibility, CheckCircle2, Keyboard, Volume2 } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

export const AccessibilityPage: React.FC = () => {
  const { settings, updateSetting, openDrawer, resetSettings } = useAccessibility();

  return (
    <div className="container page-shell" style={{ paddingBlock: '2.5rem' }}>
      <div style={{ maxWidth: 920 }}>
        <span className="badge badge-a11y" style={{ marginBottom: '0.75rem' }}>
          <Accessibility size={14} aria-hidden="true" />
          WCAG 2.2 Level AA Accessibility Centre
        </span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', margin: '0 0 0.65rem' }}>
          LearnAble Accessibility Centre &amp; Inclusion Statement
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', margin: '0 0 1.75rem' }}>
          Every page, video studio, quiz, and certificate in LearnAble is built for visual, auditory, motor, and cognitive inclusion. All preferences persist automatically in your browser.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2.5rem' }}>
          <button type="button" className="btn btn-primary" onClick={openDrawer}>
            <Accessibility size={17} aria-hidden="true" />
            Open Quick Accessibility Drawer (Alt + A)
          </button>
          <button type="button" className="btn btn-secondary" onClick={resetSettings}>
            Reset Preferences to Dark Mode Default
          </button>
        </div>

        {/* Live Interactive Controls */}
        <section className="card-box" style={{ marginBottom: '2rem' }} aria-labelledby="a11y-quick-controls">
          <h2 id="a11y-quick-controls" style={{ margin: '0 0 1.15rem', fontSize: '1.25rem' }}>
            Customize Display, Reading &amp; Bandwidth
          </h2>

          <div className="grid-2" style={{ gap: '1.5rem' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem' }}>Visual Theme</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {(['dark', 'light', 'high-contrast', 'dyslexia-warm'] as const).map((theme) => (
                  <button
                    key={theme}
                    type="button"
                    className={`btn btn-sm ${settings.theme === theme ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => updateSetting('theme', theme)}
                  >
                    {theme}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem' }}>Text Size (Smaller to Large)</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {([90, 100, 115, 130, 145] as const).map((scale) => (
                  <button
                    key={scale}
                    type="button"
                    className={`btn btn-sm ${settings.fontScale === scale ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => updateSetting('fontScale', scale)}
                  >
                    {scale}%
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem' }}>Line Spacing</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {(['compact', 'normal', 'relaxed', 'spacious'] as const).map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    className={`btn btn-sm ${settings.lineSpacing === sp ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => updateSetting('lineSpacing', sp)}
                  >
                    {sp}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem' }}>Cognitive &amp; Connection Modes</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                <button
                  type="button"
                  className={`btn btn-sm ${settings.dyslexiaFont ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => updateSetting('dyslexiaFont', !settings.dyslexiaFont)}
                >
                  Dyslexia Font
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${settings.simplifiedMode ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => updateSetting('simplifiedMode', !settings.simplifiedMode)}
                >
                  Simplified Mode
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${settings.lowBandwidthMode ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => updateSetting('lowBandwidthMode', !settings.lowBandwidthMode)}
                >
                  Low-Bandwidth Mode
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${settings.reducedMotion ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => updateSetting('reducedMotion', !settings.reducedMotion)}
                >
                  Reduced Motion
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="grid-2" style={{ marginBottom: '2rem' }}>
          <section className="card-box" aria-labelledby="a11y-features-list">
            <h2 id="a11y-features-list" style={{ margin: '0 0 0.85rem', fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Volume2 size={19} color="var(--brand-vibrant)" aria-hidden="true" />
              WCAG 2.2 AA Platform Pillars
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.6rem', fontSize: '0.92rem' }}>
              {[
                'Semantic HTML5 landmarks (<header>, <nav>, <main>, <footer>) and Skip-to-Main-Content link',
                'Polite aria-live region announcing enrollments, completions, and preference changes',
                'Individual YouTube lessons configured with closed captions and descriptive iframe titles',
                'Full searchable plain-text transcripts (.txt downloadable) + Web Speech API Read-Aloud audio',
                'Simplified Learning Mode and Low-Bandwidth Mode for cognitive clarity and slow connections',
              ].map((feat) => (
                <li key={feat} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                  <CheckCircle2 size={16} color="var(--text-success)" style={{ flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="card-box" aria-labelledby="a11y-keyboard-map">
            <h2 id="a11y-keyboard-map" style={{ margin: '0 0 0.85rem', fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Keyboard size={19} color="var(--brand-vibrant)" aria-hidden="true" />
              Keyboard Navigation Guide
            </h2>
            <dl style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.5rem 1rem', margin: 0, fontSize: '0.9rem' }}>
              <dt style={{ fontWeight: 800 }}>Tab / Shift+Tab</dt>
              <dd style={{ margin: 0 }}>Move linearly through links, buttons, and lesson checkboxes</dd>
              <dt style={{ fontWeight: 800 }}>/</dt>
              <dd style={{ margin: 0 }}>Focus the global course search bar</dd>
              <dt style={{ fontWeight: 800 }}>Alt + A</dt>
              <dd style={{ margin: 0 }}>Toggle the Accessibility Centre drawer</dd>
              <dt style={{ fontWeight: 800 }}>Alt + N / Alt + P</dt>
              <dd style={{ margin: 0 }}>Jump to Next or Previous lesson in the Course Studio</dd>
              <dt style={{ fontWeight: 800 }}>Alt + C</dt>
              <dd style={{ margin: 0 }}>Mark or unmark the active lesson as complete</dd>
              <dt style={{ fontWeight: 800 }}>Alt + T</dt>
              <dd style={{ margin: 0 }}>Open the searchable Lesson Transcript tab</dd>
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
};
