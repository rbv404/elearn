import React, { useEffect, useId, useState } from 'react';
import { Check, Copy, ExternalLink, HelpCircle, Youtube } from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { Lesson } from '../../types/lms';
import { getYouTubeEmbedUrl, loadYouTubeIframeApi } from '../../utils/youtube';

interface YouTubeLessonPlayerProps {
  lesson: Lesson;
  courseTitle: string;
  onVideoEnded?: () => void;
  onOpenTranscript?: () => void;
}

export const YouTubeLessonPlayer: React.FC<YouTubeLessonPlayerProps> = ({
  lesson,
  courseTitle,
  onVideoEnded,
  onOpenTranscript,
}) => {
  const { settings, announce } = useAccessibility();
  const [copied, setCopied] = useState(false);
  const [showHelpTip, setShowHelpTip] = useState(false);
  const iframeId = useId().replace(/:/g, '');

  const embedUrl = getYouTubeEmbedUrl(lesson.youtubeId, false);

  useEffect(() => {
    let active = true;
    let playerInstance: { destroy: () => void } | null = null;

    if (!onVideoEnded || !settings.autoCompleteOnVideoEnd) {
      return;
    }

    loadYouTubeIframeApi().then((YT) => {
      if (!active || !YT || !YT.Player) return;
      try {
        const el = document.getElementById(iframeId);
        if (!el) return;
        playerInstance = new YT.Player(iframeId, {
          videoId: lesson.youtubeId,
          events: {
            onStateChange: (event) => {
              if (event.data === 0) {
                onVideoEnded();
              }
            },
          },
        });
      } catch {
        // Fallback smoothly to standard iframe controls + manual Complete button
      }
    });

    return () => {
      active = false;
      try {
        playerInstance?.destroy();
      } catch {
        // Ignore teardown issues
      }
    };
  }, [iframeId, lesson.youtubeId, onVideoEnded, settings.autoCompleteOnVideoEnd]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(lesson.youtubeUrl);
      setCopied(true);
      announce(`Copied YouTube link for ${lesson.title}`);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      announce(`YouTube URL: ${lesson.youtubeUrl}`);
    }
  };

  return (
    <div>
      <div className="video-stage-wrap">
        <div className="video-aspect-box">
          <iframe
            id={iframeId}
            key={lesson.youtubeId}
            src={embedUrl}
            title={`${lesson.title} — ${courseTitle} (${lesson.creator} on YouTube)`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>

      {/* Individual YouTube Link & Accessibility Bar */}
      <div
        style={{
          background: '#1c1d1f',
          color: '#ffffff',
          borderTop: '1px solid #30343a',
          padding: '0.75rem 1.5rem',
        }}
      >
        <div
          style={{
            maxWidth: 1060,
            marginInline: 'auto',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.82rem',
                fontWeight: 700,
                background: '#2d2f31',
                padding: '0.3rem 0.65rem',
                borderRadius: '4px',
                color: '#f3ca8c',
              }}
            >
              <Youtube size={15} aria-hidden="true" />
              Video by {lesson.creator}
            </span>
            <code
              style={{
                fontSize: '0.78rem',
                color: '#d1d7dc',
                background: 'rgba(255,255,255,0.08)',
                padding: '0.2rem 0.5rem',
                borderRadius: '4px',
              }}
            >
              {lesson.youtubeUrl}
            </code>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
            <button
              type="button"
              className="btn btn-sm"
              style={{ background: '#2d2f31', color: '#ffffff', border: '1px solid #494d54' }}
              onClick={handleCopyUrl}
            >
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              {copied ? 'Link Copied' : 'Copy YouTube Link'}
            </button>

            <a
              href={lesson.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm"
              style={{ background: '#5624d0', color: '#ffffff' }}
            >
              Watch on YouTube
              <ExternalLink size={14} aria-hidden="true" />
            </a>

            {onOpenTranscript && (
              <button
                type="button"
                className="btn btn-sm"
                style={{ background: 'transparent', color: '#d1d7dc', border: '1px solid #494d54' }}
                onClick={onOpenTranscript}
              >
                Transcript (Alt+T)
              </button>
            )}

            <button
              type="button"
              className="icon-btn"
              style={{ color: '#d1d7dc', width: 34, height: 34 }}
              aria-expanded={showHelpTip}
              aria-label="Playback and accessibility tips"
              onClick={() => setShowHelpTip((prev) => !prev)}
            >
              <HelpCircle size={17} />
            </button>
          </div>
        </div>

        {showHelpTip && (
          <div
            style={{
              maxWidth: 1060,
              margin: '0.75rem auto 0',
              padding: '0.75rem 1rem',
              borderRadius: '6px',
              background: '#2d2f31',
              fontSize: '0.84rem',
              color: '#e6e9ec',
            }}
          >
            Closed captions (<kbd>cc_load_policy=1</kbd>) are enabled automatically in the player. If your network blocks embedded YouTube iframes, click <strong>Watch on YouTube</strong> above or switch to the <strong>Transcript</strong> tab to read or listen via Read-Aloud audio, then press <strong>Mark as Complete</strong> (<kbd>Alt+C</kbd>) when finished.
          </div>
        )}
      </div>
    </div>
  );
};
