import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Eye, EyeOff, Plus, Star, Trash2, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CourseCategory, CourseLevel } from '../types/lms';
import { getYouTubeWatchUrl } from '../utils/youtube';

export const InstructorDashboardPage: React.FC = () => {
  const {
    allCoursesIncludingDrafts,
    categories,
    currentUser,
    users,
    switchUser,
    createInstructorCourse,
    toggleCoursePublished,
    deleteInstructorCourse,
  } = useApp();

  const hasAccess =
    currentUser?.roleType === 'instructor' || currentUser?.roleType === 'admin';

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<CourseCategory>('Web Development');
  const [level, setLevel] = useState<CourseLevel>('Beginner');
  const [price, setPrice] = useState(0);
  const [moduleTitle, setModuleTitle] = useState('Module 1: Core Foundations');
  const [lessonTitle, setLessonTitle] = useState('');
  const [youtubeUrlInput, setYoutubeUrlInput] = useState('');
  const [lessonSummary, setLessonSummary] = useState('');
  const [lessonTranscript, setLessonTranscript] = useState('');
  const [resourceNote, setResourceNote] = useState('');

  if (!hasAccess) {
    const demoInstructor = users.find((u) => u.roleType === 'instructor');
    return (
      <div className="container page-shell" style={{ paddingBlock: '4rem', maxWidth: 680 }}>
        <div className="card-box" style={{ textAlign: 'center', padding: '2.5rem 1.75rem' }}>
          <BookOpen size={42} color="var(--brand-vibrant)" style={{ margin: '0 auto 0.85rem' }} aria-hidden="true" />
          <h1 style={{ margin: '0 0 0.5rem' }}>Instructor Studio Access Required</h1>
          <p style={{ margin: '0 0 1.5rem', color: 'var(--text-secondary)' }}>
            Creating, editing, and publishing courses requires an <strong>Instructor</strong> or <strong>Administrator</strong> role.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            {demoInstructor && (
              <button type="button" className="btn btn-primary" onClick={() => switchUser(demoInstructor.id)}>
                Switch to Demo Instructor ({demoInstructor.name})
              </button>
            )}
            <Link to="/courses" className="btn btn-secondary">
              Back to Catalogue
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const extractYoutubeId = (raw: string): string => {
    const trimmed = raw.trim();
    if (!trimmed) return '';
    const match = trimmed.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
    if (match) return match[1];
    return /^[A-Za-z0-9_-]{11}$/.test(trimmed) ? trimmed : '';
  };

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !lessonTitle.trim()) return;
    const ytId = extractYoutubeId(youtubeUrlInput);
    const created = createInstructorCourse({
      title,
      subtitle: subtitle || `Hands-on accessible training for ${title}`,
      description: description || `Structured multi-format curriculum for ${title}.`,
      category,
      level,
      price,
      sections: [
        {
          id: `sec-${Date.now()}`,
          title: moduleTitle || 'Module 1: Core Foundations',
          lessons: [
            {
              id: `les-${Date.now()}`,
              title: lessonTitle.trim(),
              duration: '20:00',
              durationMinutes: 20,
              youtubeId: ytId,
              youtubeUrl: ytId ? getYouTubeWatchUrl(ytId) : '',
              creator: currentUser?.name || 'Instructor',
              captionStatus: 'English Closed Captions & Transcript Included',
              isFreePreview: true,
              summary: lessonSummary.trim() || `Introductory walkthrough for ${lessonTitle}.`,
              objectives: [`Master core concepts in ${lessonTitle}`],
              transcript: [
                {
                  time: '00:00',
                  seconds: 0,
                  speaker: currentUser?.name || 'Instructor',
                  text: lessonTranscript.trim() || `Welcome to ${lessonTitle}.`,
                },
              ],
              resources: resourceNote.trim()
                ? [{ title: `${lessonTitle} Study Notes`, type: 'PDF Guide', content: resourceNote.trim() }]
                : [],
            },
          ],
        },
      ],
    });
    if (created) {
      setTitle('');
      setSubtitle('');
      setDescription('');
      setLessonTitle('');
      setYoutubeUrlInput('');
      setLessonSummary('');
      setLessonTranscript('');
      setResourceNote('');
    }
  };

  const totalStudents = allCoursesIncludingDrafts.reduce((s, c) => s + c.studentsEnrolled, 0);

  return (
    <div className="container page-shell" style={{ paddingBlock: '2.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <span className="badge badge-brand" style={{ marginBottom: '0.6rem' }}>
          Instructor Studio ({currentUser?.name})
        </span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', margin: '0 0 0.4rem' }}>
          Instructor Dashboard &amp; Course Builder
        </h1>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>
          Publish accessible courses with modules, individual YouTube links, transcripts, and study resources.
        </p>
      </div>

      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        <div className="card-box">
          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 700 }}>Managed Courses</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '0.25rem' }}>{allCoursesIncludingDrafts.length}</div>
        </div>
        <div className="card-box">
          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Users size={15} /> Total Course Enrollments
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '0.25rem' }}>{totalStudents.toLocaleString()}</div>
        </div>
        <div className="card-box">
          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Star size={15} color="#fbbf24" /> Avg Instructor Rating
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '0.25rem' }}>4.9 ★</div>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Create Course Form */}
        <section className="card-box" aria-labelledby="create-course-heading">
          <h2 id="create-course-heading" style={{ margin: '0 0 1rem', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Plus size={19} color="var(--brand-vibrant)" aria-hidden="true" />
            Create New Course
          </h2>

          <form onSubmit={handleCreateCourse} style={{ display: 'grid', gap: '0.85rem' }}>
            <label style={{ display: 'grid', gap: '0.3rem', fontSize: '0.85rem', fontWeight: 700 }}>
              Course Title
              <input type="text" className="field-input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Accessible TypeScript Patterns" required />
            </label>

            <label style={{ display: 'grid', gap: '0.3rem', fontSize: '0.85rem', fontWeight: 700 }}>
              Subtitle
              <input type="text" className="field-input" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder="Short outcome-focused tagline" />
            </label>

            <div className="grid-3" style={{ gap: '0.65rem' }}>
              <label style={{ display: 'grid', gap: '0.3rem', fontSize: '0.82rem', fontWeight: 700 }}>
                Category
                <select value={category} onChange={(e) => setCategory(e.target.value as CourseCategory)} className="field-select">
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </label>

              <label style={{ display: 'grid', gap: '0.3rem', fontSize: '0.82rem', fontWeight: 700 }}>
                Difficulty
                <select value={level} onChange={(e) => setLevel(e.target.value as CourseLevel)} className="field-select">
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="All Levels">All Levels</option>
                </select>
              </label>

              <label style={{ display: 'grid', gap: '0.3rem', fontSize: '0.82rem', fontWeight: 700 }}>
                Price (₹)
                <input type="number" min={0} className="field-input" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
              </label>
            </div>

            <label style={{ display: 'grid', gap: '0.3rem', fontSize: '0.85rem', fontWeight: 700 }}>
              Module 1 Title
              <input type="text" className="field-input" value={moduleTitle} onChange={(e) => setModuleTitle(e.target.value)} />
            </label>

            <label style={{ display: 'grid', gap: '0.3rem', fontSize: '0.85rem', fontWeight: 700 }}>
              First Lesson Title
              <input type="text" className="field-input" value={lessonTitle} onChange={(e) => setLessonTitle(e.target.value)} placeholder="e.g. Introduction & Setup" required />
            </label>

            <label style={{ display: 'grid', gap: '0.3rem', fontSize: '0.85rem', fontWeight: 700 }}>
              YouTube Video URL (optional — leaves &ldquo;Video coming soon&rdquo; if blank)
              <input type="url" className="field-input" value={youtubeUrlInput} onChange={(e) => setYoutubeUrlInput(e.target.value)} placeholder="https://www.youtube.com/watch?v=..." />
            </label>

            <label style={{ display: 'grid', gap: '0.3rem', fontSize: '0.85rem', fontWeight: 700 }}>
              Lesson Summary
              <textarea rows={2} className="field-textarea" value={lessonSummary} onChange={(e) => setLessonSummary(e.target.value)} placeholder="Written summary for learners" />
            </label>

            <label style={{ display: 'grid', gap: '0.3rem', fontSize: '0.85rem', fontWeight: 700 }}>
              Transcript Text
              <textarea rows={2} className="field-textarea" value={lessonTranscript} onChange={(e) => setLessonTranscript(e.target.value)} placeholder="Full spoken transcript for auditory accessibility" />
            </label>

            <label style={{ display: 'grid', gap: '0.3rem', fontSize: '0.85rem', fontWeight: 700 }}>
              Downloadable Study Notes
              <input type="text" className="field-input" value={resourceNote} onChange={(e) => setResourceNote(e.target.value)} placeholder="Key takeaways for downloadable .txt guide" />
            </label>

            <button type="submit" className="btn btn-primary btn-lg">
              Publish Course to Catalogue
            </button>
          </form>
        </section>

        {/* Existing Course Management List */}
        <section className="card-box" aria-labelledby="manage-courses-heading">
          <h2 id="manage-courses-heading" style={{ margin: '0 0 1rem', fontSize: '1.25rem' }}>
            Manage Courses ({allCoursesIncludingDrafts.length})
          </h2>

          <div style={{ display: 'grid', gap: '0.8rem', maxHeight: 720, overflowY: 'auto' }}>
            {allCoursesIncludingDrafts.map((c) => {
              const published = c.isPublished !== false;
              return (
                <div
                  key={c.id}
                  style={{
                    padding: '0.85rem',
                    borderRadius: '8px',
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.75rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ flex: '1 1 200px' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{c.title}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      {c.category} • {c.studentsEnrolled.toLocaleString()} enrolled • {c.rating} ★ •{' '}
                      <strong>{published ? 'Published' : 'Draft'}</strong>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.45rem' }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => toggleCoursePublished(c.id)}
                    >
                      {published ? <EyeOff size={14} aria-hidden="true" /> : <Eye size={14} aria-hidden="true" />}
                      {published ? 'Unpublish' : 'Publish'}
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={`Delete ${c.title}`}
                      onClick={() => deleteInstructorCourse(c.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
