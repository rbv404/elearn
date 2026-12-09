import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  HelpCircle,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Pencil,
  Search,
  SquarePen,
  ThumbsUp,
  Trash2,
  VideoOff,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LessonQuizPanel } from '../components/player/LessonQuizPanel';
import { YouTubeLessonPlayer } from '../components/player/YouTubeLessonPlayer';
import { useAccessibility } from '../context/AccessibilityContext';
import { useApp } from '../context/AppContext';
import { getAllLessonsForCourse, getCourseBySlug } from '../data/courses';

type StudioTab = 'overview' | 'transcript' | 'notes' | 'resources' | 'quiz' | 'qna';

export const CoursePlayerPage: React.FC = () => {
  const { slug, lessonId } = useParams<{ slug: string; lessonId?: string }>();
  const navigate = useNavigate();

  const {
    courses,
    currentUser,
    enrollments,
    notes,
    qnaPosts,
    isEnrolled,
    getCourseProgressPercent,
    getCertificateForCourse,
    enrollCourse,
    toggleLessonComplete,
    setLastAccessedLesson,
    addNote,
    editNote,
    deleteNote,
    addQnaPost,
    addQnaReply,
    toggleLikeQnaPost,
    toggleLikeQnaReply,
  } = useApp();

  const {
    settings,
    isSpeaking,
    speechSupported,
    speakText,
    stopSpeaking,
  } = useAccessibility();

  const course = getCourseBySlug(slug || '', courses);
  const allLessons = useMemo(() => (course ? getAllLessonsForCourse(course) : []), [course]);

  const activeLesson = useMemo(() => {
    if (!course || allLessons.length === 0) return undefined;
    if (lessonId) {
      const found = allLessons.find((l) => l.id === lessonId);
      if (found) return found;
    }
    const lastId = enrollments[course.id]?.lastLessonId;
    return allLessons.find((l) => l.id === lastId) || allLessons[0];
  }, [allLessons, course, enrollments, lessonId]);

  const [activeTab, setActiveTab] = useState<StudioTab>(
    settings.autoOpenTranscript ? 'transcript' : 'overview'
  );
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarFilter, setSidebarFilter] = useState('');
  const [transcriptFilter, setTranscriptFilter] = useState('');
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [noteText, setNoteText] = useState('');
  const [noteTime, setNoteTime] = useState('00:00');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingNoteTime, setEditingNoteTime] = useState('');
  const [editingNoteContent, setEditingNoteContent] = useState('');
  const [qnaTitle, setQnaTitle] = useState('');
  const [qnaBody, setQnaBody] = useState('');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    if (course && activeLesson && isEnrolled(course.id)) {
      setLastAccessedLesson(course.id, activeLesson.id);
    }
  }, [activeLesson, course, isEnrolled, setLastAccessedLesson]);

  const activeIndex = activeLesson ? allLessons.findIndex((l) => l.id === activeLesson.id) : -1;
  const prevLesson = activeIndex > 0 ? allLessons[activeIndex - 1] : undefined;
  const nextLesson =
    activeIndex >= 0 && activeIndex < allLessons.length - 1 ? allLessons[activeIndex + 1] : undefined;

  useEffect(() => {
    const handleStudioKeys = (e: KeyboardEvent) => {
      if (!e.altKey || !course || !activeLesson) return;
      const key = e.key.toLowerCase();
      if (key === 'n' && nextLesson) {
        e.preventDefault();
        navigate(`/learn/${course.slug}/lesson/${nextLesson.id}`);
      } else if (key === 'p' && prevLesson) {
        e.preventDefault();
        navigate(`/learn/${course.slug}/lesson/${prevLesson.id}`);
      } else if (key === 'c') {
        e.preventDefault();
        toggleLessonComplete(course.id, activeLesson.id);
      } else if (key === 't') {
        e.preventDefault();
        setActiveTab('transcript');
      }
    };
    window.addEventListener('keydown', handleStudioKeys);
    return () => window.removeEventListener('keydown', handleStudioKeys);
  }, [activeLesson, course, navigate, nextLesson, prevLesson, toggleLessonComplete]);

  if (!course || !activeLesson) {
    return (
      <div className="container page-shell" style={{ paddingBlock: '4rem', textAlign: 'center' }}>
        <h1>Course Studio Unavailable</h1>
        <p style={{ color: 'var(--text-muted)' }}>We couldn&apos;t locate that course or lesson.</p>
        <Link to="/courses" className="btn btn-primary">
          Explore Courses
        </Link>
      </div>
    );
  }

  const enrolled = isEnrolled(course.id);
  const progress = enrollments[course.id];
  const completedIds = progress?.completedLessonIds || [];
  const progressPercent = getCourseProgressPercent(course.id);
  const certificate = getCertificateForCourse(course.id);
  const isLessonComplete = completedIds.includes(activeLesson.id);

  const lessonNotes = notes.filter(
    (n) => n.courseId === course.id && n.lessonId === activeLesson.id
  );
  const lessonQna = qnaPosts.filter(
    (p) => p.courseId === course.id && p.lessonId === activeLesson.id
  );

  const filteredTranscript = activeLesson.transcript.filter((seg) =>
    transcriptFilter.trim()
      ? seg.text.toLowerCase().includes(transcriptFilter.toLowerCase()) ||
        seg.time.includes(transcriptFilter)
      : true
  );

  const downloadTextFile = (filename: string, body: string) => {
    const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadTranscript = () => {
    const content = [
      `LearnAble Lesson Transcript`,
      `Course: ${course.title}`,
      `Lesson: ${activeLesson.title}`,
      `YouTube Video: ${activeLesson.youtubeUrl || 'Video coming soon'}`,
      `Creator: ${activeLesson.creator}`,
      `Captions: ${activeLesson.captionStatus || 'English CC'}`,
      ``,
      ...activeLesson.transcript.map((s) => `[${s.time}] ${s.speaker}: ${s.text}`),
    ].join('\n');
    downloadTextFile(`${activeLesson.id}-transcript.txt`, content);
  };

  const handleReadAloudLesson = (source: 'overview' | 'transcript') => {
    if (isSpeaking) {
      stopSpeaking();
      return;
    }
    const text =
      source === 'overview'
        ? `${activeLesson.title}. ${activeLesson.summary} Learning objectives: ${activeLesson.objectives.join('. ')}`
        : activeLesson.transcript.map((seg) => seg.text).join(' ');
    speakText(text);
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    addNote(course.id, activeLesson.id, noteTime, noteText);
    setNoteText('');
  };

  const handlePostQna = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qnaTitle.trim() || !qnaBody.trim()) return;
    addQnaPost(course.id, activeLesson.id, qnaTitle, qnaBody);
    setQnaTitle('');
    setQnaBody('');
  };

  return (
    <div>
      {/* Top Studio Progress Header */}
      <div
        style={{
          background: '#140f28',
          color: '#ffffff',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '0.75rem 1.25rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              aria-expanded={sidebarOpen}
              onClick={() => setSidebarOpen((prev) => !prev)}
            >
              {sidebarOpen ? <PanelLeftClose size={16} aria-hidden="true" /> : <PanelLeftOpen size={16} aria-hidden="true" />}
              <span className="desktop-only">{sidebarOpen ? 'Hide Sidebar' : 'Modules'}</span>
            </button>

            <Link to={`/course/${course.slug}`} className="btn btn-sm btn-ghost" style={{ color: '#c5b9dc' }}>
              <ArrowLeft size={15} aria-hidden="true" />
              Course Page
            </Link>

            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{course.title}</div>
              <div style={{ fontSize: '0.78rem', color: '#c5b9dc' }}>
                Lesson {activeIndex + 1} of {allLessons.length}: {activeLesson.title}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.85rem' }}>
            {enrolled ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div style={{ width: 120 }}>
                  <div className="progress-track">
                    <div
                      className={`progress-fill ${progressPercent === 100 ? 'progress-fill-complete' : ''}`}
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
                <span style={{ fontSize: '0.84rem', fontWeight: 700 }}>
                  {completedIds.length}/{allLessons.length} ({progressPercent}%)
                </span>
              </div>
            ) : (
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={() => enrollCourse(course.id)}
              >
                Enroll Now to Track Progress
              </button>
            )}

            {certificate ? (
              <Link to={`/certificates/${certificate.id}`} className="btn btn-sm btn-success">
                <Award size={15} aria-hidden="true" />
                Certificate Unlocked
              </Link>
            ) : (
              <Link
                to="/certificates"
                className="btn btn-sm btn-secondary"
                title="Complete all lessons to unlock your certificate"
              >
                <Award size={15} aria-hidden="true" />
                {allLessons.length - completedIds.length} left
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Studio Split Shell — LEFT Sidebar + MAIN Stage */}
      <div className={`player-studio-shell ${sidebarOpen ? '' : 'sidebar-collapsed'}`}>
        {sidebarOpen && (
          <aside className="player-curriculum-sidebar" aria-label="Course curriculum sidebar">
            <div style={{ padding: '1rem', borderBottom: '1px solid var(--border-subtle)' }}>
              <h2 style={{ margin: '0 0 0.25rem', fontSize: '1.02rem' }}>{course.title}</h2>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.65rem' }}>
                {completedIds.length} of {allLessons.length} lessons completed
              </div>
              <input
                type="search"
                value={sidebarFilter}
                onChange={(e) => setSidebarFilter(e.target.value)}
                placeholder="Filter modules or lessons..."
                aria-label="Filter curriculum lessons"
                className="field-input"
                style={{ padding: '0.45rem 0.75rem', fontSize: '0.85rem' }}
              />
            </div>

            <div>
              {course.sections.map((section) => {
                const sectionLessons = section.lessons.filter((l) =>
                  sidebarFilter.trim()
                    ? l.title.toLowerCase().includes(sidebarFilter.toLowerCase())
                    : true
                );
                if (sectionLessons.length === 0) return null;

                const isCollapsed = Boolean(collapsedSections[section.id]);
                const doneInSection = section.lessons.filter((l) => completedIds.includes(l.id)).length;

                return (
                  <div key={section.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <button
                      type="button"
                      className="accordion-trigger"
                      style={{ padding: '0.85rem 1rem', fontSize: '0.88rem' }}
                      aria-expanded={!isCollapsed}
                      onClick={() =>
                        setCollapsedSections((prev) => ({
                          ...prev,
                          [section.id]: !prev[section.id],
                        }))
                      }
                    >
                      <span>{section.title}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                        {doneInSection}/{section.lessons.length}
                        {isCollapsed ? <ChevronDown size={15} /> : <ChevronUp size={15} />}
                      </span>
                    </button>

                    {!isCollapsed && (
                      <div>
                        {sectionLessons.map((lesson) => {
                          const isCurrent = lesson.id === activeLesson.id;
                          const isDone = completedIds.includes(lesson.id);

                          return (
                            <div
                              key={lesson.id}
                              style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '0.65rem',
                                padding: '0.75rem 1rem',
                                background: isCurrent ? 'var(--bg-accent-soft)' : 'transparent',
                                borderLeft: isCurrent ? '4px solid var(--brand-vibrant)' : '4px solid transparent',
                              }}
                            >
                              <input
                                type="checkbox"
                                checked={isDone}
                                aria-label={`Mark ${lesson.title} as complete`}
                                onChange={() => toggleLessonComplete(course.id, lesson.id)}
                                style={{ marginTop: '0.25rem', width: 17, height: 17, cursor: 'pointer' }}
                              />
                              <button
                                type="button"
                                onClick={() => navigate(`/learn/${course.slug}/lesson/${lesson.id}`)}
                                style={{
                                  flex: 1,
                                  textAlign: 'left',
                                  background: 'transparent',
                                  border: 'none',
                                  padding: 0,
                                  cursor: 'pointer',
                                }}
                              >
                                <div style={{ fontWeight: isCurrent ? 700 : 500, fontSize: '0.86rem' }}>
                                  {lesson.title}
                                </div>
                                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                                  {lesson.duration} • {lesson.creator}
                                </div>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>
        )}

        {/* MAIN LEARNING STAGE */}
        <div className="player-main-stage">
          {!enrolled && !activeLesson.isFreePreview ? (
            <div style={{ padding: '4rem 1.5rem', textAlign: 'center', background: '#140f28', color: '#ffffff' }}>
              <h2 style={{ margin: '0 0 0.6rem' }}>Enroll to unlock full access to this lesson</h2>
              <p style={{ margin: '0 0 1.25rem', color: '#c5b9dc' }}>
                Enroll in <strong>{course.title}</strong> to access all {allLessons.length} individual YouTube lessons, notes, quizzes, and certificates.
              </p>
              <button type="button" className="btn btn-primary btn-lg" onClick={() => enrollCourse(course.id)}>
                Enroll Now &amp; Start Learning
              </button>
            </div>
          ) : activeLesson.youtubeId ? (
            <YouTubeLessonPlayer
              lesson={activeLesson}
              courseTitle={course.title}
              onVideoEnded={() => {
                if (!isLessonComplete) {
                  toggleLessonComplete(course.id, activeLesson.id, true);
                }
              }}
              onOpenTranscript={() => setActiveTab('transcript')}
            />
          ) : (
            <div style={{ padding: '3.5rem 1.5rem', textAlign: 'center', background: '#140f28', color: '#ffffff' }}>
              <VideoOff size={38} color="#fbbf24" style={{ margin: '0 auto 0.75rem' }} aria-hidden="true" />
              <h2 style={{ margin: '0 0 0.4rem' }}>Video coming soon</h2>
              <p style={{ margin: 0, color: '#c5b9dc' }}>
                This newly added lesson video link is pending. Use the written summary, transcript, and study resources below, then mark complete!
              </p>
            </div>
          )}

          {/* Lesson Navigation & Mark Complete Bar */}
          <div
            style={{
              borderBottom: '1px solid var(--border-subtle)',
              background: 'var(--bg-subtle)',
              padding: '0.85rem 1.5rem',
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={!prevLesson}
                  onClick={() => prevLesson && navigate(`/learn/${course.slug}/lesson/${prevLesson.id}`)}
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  Previous Lesson
                </button>

                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={!nextLesson}
                  onClick={() => nextLesson && navigate(`/learn/${course.slug}/lesson/${nextLesson.id}`)}
                >
                  Next Lesson
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                className={`btn ${isLessonComplete ? 'btn-success' : 'btn-primary'}`}
                aria-pressed={isLessonComplete}
                onClick={() => toggleLessonComplete(course.id, activeLesson.id)}
              >
                <CheckCircle2 size={17} aria-hidden="true" />
                {isLessonComplete ? 'Completed ✓ (Revisit / Undo)' : 'Mark as Complete'}
              </button>
            </div>
          </div>

          {/* Multi-Format Workspace Tabs */}
          <div className="container" style={{ maxWidth: 1080, paddingBlock: '1.5rem' }}>
            <div className="tabs-bar" role="tablist" aria-label="Lesson formats and tools" style={{ marginBottom: '1.5rem' }}>
              {[
                { id: 'overview' as const, label: 'Overview', icon: <FileText size={15} /> },
                { id: 'transcript' as const, label: 'Transcript', icon: <Volume2 size={15} /> },
                { id: 'notes' as const, label: `Personal Notes (${lessonNotes.length})`, icon: <SquarePen size={15} /> },
                { id: 'resources' as const, label: 'Resources', icon: <Download size={15} /> },
                {
                  id: 'quiz' as const,
                  label: `Quiz${activeLesson.quiz ? ` (${activeLesson.quiz.length})` : ''}`,
                  icon: <HelpCircle size={15} />,
                },
                { id: 'qna' as const, label: `Discussion (${lessonQna.length})`, icon: <MessageSquare size={15} /> },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  className="tab-btn"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                  onClick={() => setActiveTab(t.id)}
                >
                  <span aria-hidden="true">{t.icon}</span>
                  {t.label}
                </button>
              ))}
            </div>

            {/* Tab 1: Overview */}
            {activeTab === 'overview' && (
              <div role="tabpanel" aria-label="Lesson Overview" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                  <div>
                    <h1 style={{ margin: '0 0 0.35rem', fontSize: '1.45rem', fontFamily: 'var(--font-display)' }}>
                      {activeLesson.title}
                    </h1>
                    <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                      Creator: <strong>{activeLesson.creator}</strong> • Duration: {activeLesson.duration} •{' '}
                      <span className="badge badge-a11y">{activeLesson.captionStatus || 'Captions Available'}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn btn-outline-brand btn-sm"
                    disabled={!speechSupported && !isSpeaking}
                    onClick={() => handleReadAloudLesson('overview')}
                  >
                    {isSpeaking ? <VolumeX size={16} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
                    {isSpeaking ? 'Stop Audio Lesson' : 'Listen to Audio Summary'}
                  </button>
                </div>

                {!speechSupported && (
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-warning)' }}>
                    Note: Audio Read-Aloud synthesis is unavailable in this browser environment; full text transcripts and study guides remain available.
                  </p>
                )}

                <p style={{ margin: 0, fontSize: '1rem', color: 'var(--text-secondary)' }}>{activeLesson.summary}</p>

                <div className="card-box">
                  <h2 style={{ margin: '0 0 0.7rem', fontSize: '1.05rem' }}>Learning Objectives</h2>
                  <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'grid', gap: '0.45rem' }}>
                    {activeLesson.objectives.map((obj) => (
                      <li key={obj}>{obj}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Tab 2: Searchable Transcript */}
            {activeTab === 'transcript' && (
              <div role="tabpanel" aria-label="Lesson Transcript" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                  <div style={{ position: 'relative', flex: '1 1 260px' }}>
                    <Search
                      size={16}
                      style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={transcriptFilter}
                      onChange={(e) => setTranscriptFilter(e.target.value)}
                      placeholder="Search inside lesson transcript..."
                      aria-label="Search lesson transcript"
                      className="field-input"
                      style={{ paddingLeft: '2.35rem' }}
                    />
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <button
                      type="button"
                      className="btn btn-outline-brand btn-sm"
                      disabled={!speechSupported && !isSpeaking}
                      onClick={() => handleReadAloudLesson('transcript')}
                    >
                      {isSpeaking ? <VolumeX size={15} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
                      {isSpeaking ? 'Stop Audio' : 'Read Transcript Aloud'}
                    </button>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={handleDownloadTranscript}>
                      <Download size={15} aria-hidden="true" />
                      Download Transcript (.txt)
                    </button>
                  </div>
                </div>

                <div className="card-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                  {filteredTranscript.length === 0 ? (
                    <p style={{ margin: 0, color: 'var(--text-muted)' }}>No transcript lines matched your search.</p>
                  ) : (
                    filteredTranscript.map((seg, i) => (
                      <div
                        key={`${seg.time}-${i}`}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '72px 1fr',
                          gap: '0.85rem',
                          paddingBottom: '0.75rem',
                          borderBottom: i < filteredTranscript.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                        }}
                      >
                        <span
                          className="badge badge-brand"
                          style={{ height: 'fit-content', justifyContent: 'center', fontFamily: 'monospace' }}
                        >
                          {seg.time}
                        </span>
                        <div>
                          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                            {seg.speaker}
                          </div>
                          <p style={{ margin: 0, fontSize: '0.96rem' }}>{seg.text}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Tab 3: Personal Timestamped Notes (Add + Edit + Delete) */}
            {activeTab === 'notes' && (
              <div role="tabpanel" aria-label="Lesson Notes" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <form onSubmit={handleSaveNote} className="card-box">
                  <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.05rem' }}>Add a Lesson Note</h2>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                      Timestamp:
                      <input
                        type="text"
                        value={noteTime}
                        onChange={(e) => setNoteTime(e.target.value)}
                        placeholder="04:15"
                        className="field-input"
                        style={{ width: 96, padding: '0.4rem 0.6rem' }}
                      />
                    </label>
                  </div>
                  <textarea
                    rows={3}
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Capture key concepts, timestamps, or accessibility insights..."
                    aria-label="Lesson note content"
                    className="field-textarea"
                    style={{ marginBottom: '0.75rem' }}
                  />
                  <button type="submit" className="btn btn-primary btn-sm" disabled={!noteText.trim()}>
                    Save Note
                  </button>
                </form>

                {lessonNotes.length === 0 ? (
                  <div className="card-box" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    No personal notes yet for this lesson. Save your first note above!
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {lessonNotes.map((note) => (
                      <article key={note.id} className="card-box">
                        {editingNoteId === note.id ? (
                          <div style={{ display: 'grid', gap: '0.6rem' }}>
                            <input
                              type="text"
                              value={editingNoteTime}
                              onChange={(e) => setEditingNoteTime(e.target.value)}
                              aria-label="Edit note timestamp"
                              className="field-input"
                              style={{ width: 100 }}
                            />
                            <textarea
                              rows={3}
                              value={editingNoteContent}
                              onChange={(e) => setEditingNoteContent(e.target.value)}
                              aria-label="Edit note text"
                              className="field-textarea"
                            />
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                              <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                onClick={() => {
                                  editNote(note.id, editingNoteTime, editingNoteContent);
                                  setEditingNoteId(null);
                                }}
                              >
                                <Check size={14} aria-hidden="true" /> Save Edit
                              </button>
                              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setEditingNoteId(null)}>
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'flex-start' }}>
                            <div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                                <span className="badge badge-brand" style={{ fontFamily: 'monospace' }}>
                                  {note.timestampLabel}
                                </span>
                                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                  {new Date(note.createdAt).toLocaleDateString()}
                                </span>
                              </div>
                              <p style={{ margin: 0 }}>{note.content}</p>
                            </div>
                            <div style={{ display: 'flex', gap: '0.25rem' }}>
                              <button
                                type="button"
                                className="icon-btn"
                                aria-label="Edit note"
                                onClick={() => {
                                  setEditingNoteId(note.id);
                                  setEditingNoteTime(note.timestampLabel);
                                  setEditingNoteContent(note.content);
                                }}
                              >
                                <Pencil size={15} />
                              </button>
                              <button
                                type="button"
                                className="icon-btn"
                                aria-label="Delete note"
                                onClick={() => deleteNote(note.id)}
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tab 4: Downloadable Resources */}
            {activeTab === 'resources' && (
              <div role="tabpanel" aria-label="Lesson Study Resources" style={{ display: 'grid', gap: '1rem' }}>
                {activeLesson.resources && activeLesson.resources.length > 0 ? (
                  activeLesson.resources.map((res) => (
                    <article key={res.title} className="card-box" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                      <div style={{ flex: '1 1 280px' }}>
                        <span className="badge badge-brand" style={{ marginBottom: '0.35rem' }}>{res.type}</span>
                        <h3 style={{ margin: '0 0 0.35rem', fontSize: '1.05rem' }}>{res.title}</h3>
                        <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', whiteSpace: 'pre-line' }}>
                          {res.content}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => downloadTextFile(`${activeLesson.id}-study-notes.txt`, `${res.title}\n\n${res.content}`)}
                      >
                        <Download size={15} aria-hidden="true" />
                        Download Notes
                      </button>
                    </article>
                  ))
                ) : (
                  <div className="card-box" style={{ color: 'var(--text-muted)' }}>
                    No supplementary study guides uploaded for this lecture.
                  </div>
                )}
              </div>
            )}

            {/* Tab 5: Knowledge Check Quiz */}
            {activeTab === 'quiz' && (
              <div role="tabpanel" aria-label="Lesson Quiz">
                {activeLesson.quiz && activeLesson.quiz.length > 0 ? (
                  <LessonQuizPanel
                    courseId={course.id}
                    lessonId={activeLesson.id}
                    questions={activeLesson.quiz}
                    previousResult={progress?.quizScores?.[activeLesson.id]}
                  />
                ) : (
                  <div className="card-box">
                    <h2 style={{ margin: '0 0 0.45rem', fontSize: '1.1rem' }}>No graded quiz on this lecture</h2>
                    <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)' }}>
                      Watch the YouTube tutorial or read the summary/transcript, then press <strong>Mark as Complete</strong>. Module knowledge checks are available on these lessons:
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {allLessons
                        .filter((l) => l.quiz && l.quiz.length > 0)
                        .map((quizLesson) => (
                          <button
                            key={quizLesson.id}
                            type="button"
                            className="btn btn-outline-brand btn-sm"
                            onClick={() => {
                              navigate(`/learn/${course.slug}/lesson/${quizLesson.id}`);
                              setActiveTab('quiz');
                            }}
                          >
                            Jump to Quiz: {quizLesson.title}
                          </button>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab 6: Student Discussion Forum with Likes */}
            {activeTab === 'qna' && (
              <div role="tabpanel" aria-label="Lesson Discussion Forum" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <form onSubmit={handlePostQna} className="card-box">
                  <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.05rem' }}>Ask a Question in Lesson Discussion</h2>
                  <input
                    type="text"
                    value={qnaTitle}
                    onChange={(e) => setQnaTitle(e.target.value)}
                    placeholder="Question summary..."
                    aria-label="Question title"
                    className="field-input"
                    style={{ marginBottom: '0.65rem' }}
                  />
                  <textarea
                    rows={3}
                    value={qnaBody}
                    onChange={(e) => setQnaBody(e.target.value)}
                    placeholder="Share your question or code snippet..."
                    aria-label="Question details"
                    className="field-textarea"
                    style={{ marginBottom: '0.75rem' }}
                  />
                  <button type="submit" className="btn btn-primary btn-sm" disabled={!qnaTitle.trim() || !qnaBody.trim()}>
                    Post Question
                  </button>
                </form>

                {lessonQna.length === 0 ? (
                  <div className="card-box" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    No discussions on this lesson yet. Ask the first question above!
                  </div>
                ) : (
                  lessonQna.map((post) => {
                    const postLikes = post.likedByUserIds?.length || 0;
                    const postLiked = currentUser ? post.likedByUserIds?.includes(currentUser.id) : false;

                    return (
                      <article key={post.id} className="card-box">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
                          <div>
                            <h3 style={{ margin: '0 0 0.3rem', fontSize: '1.02rem' }}>{post.title}</h3>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                              {post.authorName} ({post.authorRole})
                            </div>
                          </div>
                          <button
                            type="button"
                            className={`btn btn-sm ${postLiked ? 'btn-primary' : 'btn-secondary'}`}
                            aria-pressed={Boolean(postLiked)}
                            onClick={() => toggleLikeQnaPost(post.id)}
                          >
                            <ThumbsUp size={14} aria-hidden="true" />
                            {postLikes}
                          </button>
                        </div>
                        <p style={{ margin: '0 0 0.9rem' }}>{post.body}</p>

                        {post.replies.length > 0 && (
                          <div style={{ borderLeft: '3px solid var(--brand-primary)', paddingLeft: '0.9rem', display: 'grid', gap: '0.65rem', marginBottom: '0.9rem' }}>
                            {post.replies.map((rep) => {
                              const repLikes = rep.likedByUserIds?.length || 0;
                              const repLiked = currentUser ? rep.likedByUserIds?.includes(currentUser.id) : false;
                              return (
                                <div key={rep.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                                  <div>
                                    <div style={{ fontSize: '0.78rem', fontWeight: 700 }}>
                                      {rep.authorName} <span className="badge badge-neutral">{rep.authorRole}</span>
                                    </div>
                                    <p style={{ margin: '0.15rem 0 0', fontSize: '0.9rem' }}>{rep.body}</p>
                                  </div>
                                  <button
                                    type="button"
                                    className={`btn btn-sm ${repLiked ? 'btn-primary' : 'btn-ghost'}`}
                                    aria-label={`Like helpful reply (${repLikes})`}
                                    onClick={() => toggleLikeQnaReply(post.id, rep.id)}
                                  >
                                    <ThumbsUp size={13} aria-hidden="true" />
                                    {repLikes}
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            const draft = replyDrafts[post.id] || '';
                            if (!draft.trim()) return;
                            addQnaReply(post.id, draft);
                            setReplyDrafts((prev) => ({ ...prev, [post.id]: '' }));
                          }}
                          style={{ display: 'flex', gap: '0.5rem' }}
                        >
                          <input
                            type="text"
                            value={replyDrafts[post.id] || ''}
                            onChange={(e) => setReplyDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))}
                            placeholder="Write a helpful reply..."
                            aria-label={`Reply to ${post.title}`}
                            className="field-input"
                            style={{ flex: 1 }}
                          />
                          <button type="submit" className="btn btn-secondary btn-sm">
                            Reply
                          </button>
                        </form>
                      </article>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
