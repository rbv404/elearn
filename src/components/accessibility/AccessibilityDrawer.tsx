import React from 'react';
import { Link } from 'react-router-dom';
import {
  Accessibility,
  Contrast,
  Eye,
  Keyboard,
  RotateCcw,
  Type,
  Volume2,
  Wifi,
  X,
} from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { AccessibilityTheme } from '../../types/lms';

const THEME_OPTIONS: Array<{ id: AccessibilityTheme; label: string; desc: string }> = [
  { id: 'dark', label: 'Dark Mode (Default)', desc: 'Midnight navy & violet' },
  { id: 'light', label: 'Light Mode', desc: 'Crisp studio daylight' },
  { id: 'high-contrast', label: 'High Contrast (AAA)', desc: 'Pitch black & bright yellow' },
  { id: 'dyslexia-warm', label: 'Warm Low-Glare', desc: 'Soft cream paper tint' },
];

export const AccessibilityDrawer: React.FC = () => {
  const { settings, updateSetting, resetSettings, isDrawerOpen, closeDrawer } = useAccessibility();

  if (!isDrawerOpen) return null;

  return (
    <div
      className="drawer-backdrop no-print"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeDrawer();
      }}
    >
      <div
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="a11y-drawer-title"
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span
              style={{
                width: 36,
                height: 36,
                borderRadius: '8px',
                background: 'var(--bg-accent-soft)',
                color: 'var(--brand-vibrant)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Accessibility size={20} />
            </span>
            <div>
              <h2 id="a11y-drawer-title" style={{ margin: 0, fontSize: '1.12rem' }}>
                Accessibility Centre
              </h2>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                WCAG 2.2 Level AA • Shortcut: Alt + A
              </p>
            </div>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={closeDrawer}
            aria-label="Close accessibility settings drawer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Visual Theme */}
        <section aria-labelledby="a11y-theme-heading">
          <h3
            id="a11y-theme-heading"
            style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.9rem', margin: '0 0 0.55rem' }}
          >
            <Contrast size={16} aria-hidden="true" />
            Color &amp; Contrast Theme
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            {THEME_OPTIONS.map((opt) => {
              const active = settings.theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateSetting('theme', opt.id)}
                  aria-pressed={active}
                  style={{
                    textAlign: 'left',
                    padding: '0.6rem 0.75rem',
                    borderRadius: '8px',
                    border: active ? '2px solid var(--brand-vibrant)' : '1px solid var(--border-subtle)',
                    background: active ? 'var(--bg-accent-soft)' : 'var(--bg-subtle)',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: '0.83rem' }}>{opt.label}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{opt.desc}</div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Font Scaling */}
        <section aria-labelledby="a11y-font-heading">
          <h3
            id="a11y-font-heading"
            style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.9rem', margin: '0 0 0.55rem' }}
          >
            <Type size={16} aria-hidden="true" />
            Text Size ({settings.fontScale}%)
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.35rem' }}>
            {([90, 100, 115, 130, 145] as const).map((scale) => (
              <button
                key={scale}
                type="button"
                className={`btn btn-sm ${settings.fontScale === scale ? 'btn-primary' : 'btn-secondary'}`}
                style={{ paddingInline: '0.35rem' }}
                aria-pressed={settings.fontScale === scale}
                onClick={() => updateSetting('fontScale', scale)}
              >
                {scale}%
              </button>
            ))}
          </div>
        </section>

        {/* Line Spacing */}
        <section aria-labelledby="a11y-spacing-heading">
          <h3 id="a11y-spacing-heading" style={{ fontSize: '0.9rem', margin: '0 0 0.55rem' }}>
            Adjustable Line Spacing ({settings.lineSpacing})
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.4rem' }}>
            {(['compact', 'normal', 'relaxed', 'spacious'] as const).map((spacing) => (
              <button
                key={spacing}
                type="button"
                className={`btn btn-sm ${settings.lineSpacing === spacing ? 'btn-primary' : 'btn-secondary'}`}
                style={{ textTransform: 'capitalize', paddingInline: '0.4rem' }}
                aria-pressed={settings.lineSpacing === spacing}
                onClick={() => updateSetting('lineSpacing', spacing)}
              >
                {spacing}
              </button>
            ))}
          </div>
        </section>

        {/* Toggles */}
        <section aria-labelledby="a11y-toggles-heading">
          <h3
            id="a11y-toggles-heading"
            style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.9rem', margin: '0 0 0.55rem' }}
          >
            <Eye size={16} aria-hidden="true" />
            Cognitive, Visual &amp; Bandwidth Controls
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {[
              {
                key: 'dyslexiaFont' as const,
                label: 'Dyslexia-Friendly Typography',
                desc: 'Atkinson Hyperlegible font + wider letter spacing',
              },
              {
                key: 'enhancedFocus' as const,
                label: 'Enhanced Keyboard Focus Rings',
                desc: 'Bold high-visibility outline around focused controls',
              },
              {
                key: 'reducedMotion' as const,
                label: 'Reduced Motion & Animations',
                desc: 'Turns off transitions and hover movement',
              },
              {
                key: 'simplifiedMode' as const,
                label: 'Simplified Learning Mode',
                desc: 'Reduces card clutter for calm cognitive focus',
              },
              {
                key: 'lowBandwidthMode' as const,
                label: 'Low-Bandwidth Text-First Mode',
                desc: 'Hides heavy decorative artwork to speed up loading',
              },
              {
                key: 'autoOpenTranscript' as const,
                label: 'Show Lesson Transcript Automatically',
                desc: 'Opens transcript panel in Course Studio',
              },
              {
                key: 'autoCompleteOnVideoEnd' as const,
                label: 'Auto-Complete Lesson on Video Finish',
                desc: 'Marks lesson done when YouTube player ends',
              },
            ].map((item) => {
              const checked = settings[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  role="switch"
                  aria-checked={checked}
                  onClick={() => updateSetting(item.key, !checked)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    width: '100%',
                    textAlign: 'left',
                    padding: '0.65rem 0.8rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-subtle)',
                    cursor: 'pointer',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>{item.label}</div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>{item.desc}</div>
                  </div>
                  <span
                    style={{
                      flexShrink: 0,
                      width: 42,
                      height: 22,
                      borderRadius: '999px',
                      padding: '2px',
                      background: checked ? 'var(--brand-primary)' : 'var(--border-strong)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: checked ? 'flex-end' : 'flex-start',
                    }}
                    aria-hidden="true"
                  >
                    <span style={{ width: 18, height: 18, borderRadius: '50%', background: '#ffffff' }} />
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Read-Aloud Speed */}
        <section aria-labelledby="a11y-speech-heading">
          <h3
            id="a11y-speech-heading"
            style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.9rem', margin: '0 0 0.5rem' }}
          >
            <Volume2 size={16} aria-hidden="true" />
            Read-Aloud Speech Speed ({settings.speechRate}x)
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.45rem' }}>
            {([0.85, 1, 1.25] as const).map((rate) => (
              <button
                key={rate}
                type="button"
                className={`btn btn-sm ${settings.speechRate === rate ? 'btn-primary' : 'btn-secondary'}`}
                aria-pressed={settings.speechRate === rate}
                onClick={() => updateSetting('speechRate', rate)}
              >
                {rate}x
              </button>
            ))}
          </div>
        </section>

        {/* Keyboard Shortcuts */}
        <section
          aria-labelledby="a11y-shortcuts-heading"
          style={{
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '8px',
            padding: '0.85rem',
          }}
        >
          <h3
            id="a11y-shortcuts-heading"
            style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.88rem', margin: '0 0 0.45rem' }}
          >
            <Keyboard size={16} aria-hidden="true" />
            Keyboard Shortcuts
          </h3>
          <dl style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.25rem 0.85rem', margin: 0, fontSize: '0.78rem' }}>
            <dt style={{ fontWeight: 700 }}>/</dt>
            <dd style={{ margin: 0 }}>Focus course search</dd>
            <dt style={{ fontWeight: 700 }}>Alt + A</dt>
            <dd style={{ margin: 0 }}>Toggle Accessibility Centre</dd>
            <dt style={{ fontWeight: 700 }}>Alt + N / P</dt>
            <dd style={{ margin: 0 }}>Next / Previous lesson</dd>
            <dt style={{ fontWeight: 700 }}>Alt + C</dt>
            <dd style={{ margin: 0 }}>Toggle Lesson Complete</dd>
            <dt style={{ fontWeight: 700 }}>Alt + T</dt>
            <dd style={{ margin: 0 }}>Open Transcript Tab</dd>
          </dl>
        </section>

        <div style={{ display: 'flex', gap: '0.6rem', marginTop: 'auto', paddingTop: '0.35rem' }}>
          <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={resetSettings}>
            <RotateCcw size={15} aria-hidden="true" />
            Reset
          </button>
          <Link to="/accessibility" className="btn btn-primary" style={{ flex: 1 }} onClick={closeDrawer}>
            <Wifi size={15} aria-hidden="true" />
            Full Centre
          </Link>
        </div>
      </div>
    </div>
  );
};
