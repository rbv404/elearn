import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Accessibility,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  FileText,
  Globe,
  Heart,
  Play,
  PlayCircle,
  ShoppingCart,
  Users,
  X,
  Youtube,
} from 'lucide-react';
import { StarRating } from '../components/common/StarRating';
import { YouTubeLessonPlayer } from '../components/player/YouTubeLessonPlayer';
import { useApp } from '../context/AppContext';
import { getAllLessonsForCourse, getCourseBySlug } from '../data/courses';

export const CourseDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const {
    courses,
    isEnrolled,
    isInWishlist,
    isInCart,
    enrollments,
    getCourseProgressPercent,
    getCourseReviews,
    enrollCourse,
    toggleWishlist,
    addToCart,
    addCourseReview,
  } = useApp();

  const course = getCourseBySlug(slug || '', courses);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [previewLessonId, setPreviewLessonId] = useState<string | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [imgSrc, setImgSrc] = useState(course?.thumbnailUrl || '/images/fallback-course.jpg');

  const allLessons = useMemo(() => (course ? getAllLessonsForCourse(course) : []), [course]);

  if (!course) {
    return (
      <div className="container page-shell" style={{ paddingBlock: '4rem', textAlign: 'center' }}>
        <h1>Course not found</h1>
        <p style={{ color: 'var(--text-muted)' }}>
          The course you requested could not be found in the LearnAble catalogue.
        </p>
        <Link to="/courses" className="btn btn-primary">
          Browse All Courses
        </Link>
      </div>
    );
  }

  const enrolled = isEnrolled(course.id);
  const wishlisted = isInWishlist(course.id);
  const inCart = isInCart(course.id);
  const progressPercent = getCourseProgressPercent(course.id);
  const completedIds = enrollments[course.id]?.completedLessonIds || [];
  const reviews = getCourseReviews(course);

  const previewLesson = allLessons.find((l) => l.id === previewLessonId) || allLessons[0];

  const isSectionOpen = (sectionId: string, index: number) =>
    expandedSections[sectionId] !== undefined ? expandedSections[sectionId] : index === 0;

  const toggleSection = (sectionId: string, index: number) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !isSectionOpen(sectionId, index),
    }));
  };

  const expandAllSections = (open: boolean) => {
    const map: Record<string, boolean> = {};
    course.sections.forEach((s) => {
      map[s.id] = open;
    });
    setExpandedSections(map);
  };

  const handleInstantEnroll = () => {
    enrollCourse(course.id);
    navigate(`/learn/${course.slug}`);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    addCourseReview(course.id, reviewRating, reviewComment);
    setReviewComment('');
    setReviewRating(5);
  };

  return (
    <div className="page-shell">
      <section className="course-hero-dark">
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ marginBottom: '1rem', fontSize: '0.86rem', color: '#d1d7dc' }}>
            <Link to="/courses" style={{ textDecoration: 'underline' }}>
              Courses
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to={`/courses?category=${encodeURIComponent(course.category)}`} style={{ textDecoration: 'underline' }}>
              {course.category}
            </Link>
          </nav>

          <div style={{ maxWidth: 780 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
              {course.isBestseller && <span className="badge badge-bestseller">Bestseller</span>}
              {course.isNew && <span className="badge badge-brand">New Course</span>}
              {course.isAccessibilityCertified && (
                <span className="badge badge-a11y">
                  <Accessibility size={13} aria-hidden="true" />
                  WCAG 2.2 AA Certified
                </span>
              )}
              <span className="badge" style={{ background: 'rgba(255,255,255,0.14)', color: '#ffffff' }}>
                {course.level}
              </span>
            </div>

            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', margin: '0 0 0.75rem', lineHeight: 1.2 }}>
              {course.title}
            </h1>
            <p style={{ fontSize: '1.08rem', color: '#e5e7eb', margin: '0 0 1rem' }}>{course.subtitle}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem', fontSize: '0.9rem', marginBottom: '0.85rem' }}>
              <StarRating rating={course.rating} reviewCount={course.reviewCount} lightText />
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#d1d7dc' }}>
                <Users size={15} aria-hidden="true" />
                {course.studentsEnrolled.toLocaleString()} students
              </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.86rem', color: '#d1d7dc' }}>
              <span>
                Created by <strong style={{ color: '#ffffff' }}>{course.instructor.name}</strong>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Clock size={14} aria-hidden="true" />
                Last updated {course.lastUpdated}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Globe size={14} aria-hidden="true" />
                {course.language}
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="container course-detail-layout" style={{ paddingBlock: '2.25rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <section className="card-box" aria-labelledby="what-learn-heading">
            <h2 id="what-learn-heading" style={{ margin: '0 0 1rem', fontSize: '1.35rem', fontFamily: 'var(--font-display)' }}>
              Learning Outcomes
            </h2>
            <div className="grid-2" style={{ gap: '0.85rem 1.5rem' }}>
              {course.whatYouWillLearn.map((point) => (
                <div key={point} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.92rem' }}>
                  <Check size={17} color="var(--text-success)" style={{ flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </section>

          <section
            className="card-box"
            style={{ background: 'var(--bg-success-soft)', borderColor: '#22c55e' }}
            aria-labelledby="course-a11y-heading"
          >
            <h2 id="course-a11y-heading" style={{ margin: '0 0 0.5rem', fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Accessibility size={20} color="var(--text-success)" aria-hidden="true" />
              LearnAble Accessibility &amp; Multi-Format Readiness
            </h2>
            <p style={{ margin: '0 0 0.85rem', fontSize: '0.9rem' }}>
              Every lecture supports keyboard navigation, caption metadata, full transcripts, and audio summaries:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {course.accessibilityFeatures.map((feat) => (
                <span key={feat} className="badge badge-a11y" style={{ padding: '0.35rem 0.7rem', fontSize: '0.82rem' }}>
                  <CheckCircle2 size={13} aria-hidden="true" />
                  {feat}
                </span>
              ))}
            </div>
          </section>

          <section aria-labelledby="curriculum-heading">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div>
                <h2 id="curriculum-heading" style={{ margin: 0, fontSize: '1.35rem', fontFamily: 'var(--font-display)' }}>
                  Course Curriculum
                </h2>
                <p style={{ margin: '0.2rem 0 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  {course.sections.length} modules • {allLessons.length} individual YouTube lessons • {course.totalHours}h total duration
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => expandAllSections(true)}>
                  Expand all
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => expandAllSections(false)}>
                  Collapse all
                </button>
              </div>
            </div>

            {course.sections.map((section, idx) => {
              const open = isSectionOpen(section.id, idx);
              return (
                <div key={section.id} className="accordion-section">
                  <button
                    type="button"
                    className="accordion-trigger"
                    aria-expanded={open}
                    onClick={() => toggleSection(section.id, idx)}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {open ? <ChevronUp size={18} aria-hidden="true" /> : <ChevronDown size={18} aria-hidden="true" />}
                      {section.title}
                    </span>
                    <span style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--text-muted)' }}>
                      {section.lessons.length} lessons
                    </span>
                  </button>

                  {open && (
                    <div>
                      {section.lessons.map((lesson) => {
                        const isDone = completedIds.includes(lesson.id);
                        return (
                          <div key={lesson.id} className="accordion-lesson-row">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', minWidth: 0 }}>
                              {isDone ? (
                                <CheckCircle2 size={18} color="var(--text-success)" aria-label="Completed lesson" />
                              ) : (
                                <Youtube size={18} color="var(--brand-vibrant)" aria-hidden="true" />
                              )}
                              <div>
                                <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{lesson.title}</div>
                                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                  {lesson.creator} • {lesson.youtubeUrl ? `YouTube ID: ${lesson.youtubeId}` : 'Video coming soon'}
                                </div>
                              </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexShrink: 0 }}>
                              {(lesson.isFreePreview || enrolled) && (
                                <button
                                  type="button"
                                  className="btn btn-ghost btn-sm"
                                  style={{ color: 'var(--brand-vibrant)' }}
                                  onClick={() => {
                                    if (enrolled) {
                                      navigate(`/learn/${course.slug}/lesson/${lesson.id}`);
                                    } else {
                                      setPreviewLessonId(lesson.id);
                                    }
                                  }}
                                >
                                  <Play size={14} aria-hidden="true" />
                                  {enrolled ? 'Watch' : 'Preview'}
                                </button>
                              )}
                              {lesson.youtubeUrl && (
                                <a
                                  href={lesson.youtubeUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`Open ${lesson.title} directly on YouTube`}
                                  className="icon-btn"
                                  style={{ width: 32, height: 32 }}
                                >
                                  <ExternalLink size={15} />
                                </a>
                              )}
                              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', minWidth: 42, textAlign: 'right' }}>
                                {lesson.duration}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </section>

          <section className="card-box" aria-labelledby="requirements-heading">
            <h2 id="requirements-heading" style={{ margin: '0 0 0.75rem', fontSize: '1.25rem', fontFamily: 'var(--font-display)' }}>
              Prerequisites &amp; Course Description
            </h2>
            <ul style={{ margin: '0 0 1.15rem', paddingLeft: '1.25rem', display: 'grid', gap: '0.4rem' }}>
              {course.requirements.map((req) => (
                <li key={req}>{req}</li>
              ))}
            </ul>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{course.description}</p>
          </section>

          <section className="card-box" aria-labelledby="instructor-heading">
            <h2 id="instructor-heading" style={{ margin: '0 0 0.9rem', fontSize: '1.25rem', fontFamily: 'var(--font-display)' }}>
              Instructor Profile
            </h2>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
              {course.instructor.avatarUrl ? (
                <img
                  src={course.instructor.avatarUrl}
                  alt={course.instructor.name}
                  style={{ width: 68, height: 68, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
                />
              ) : (
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: '50%',
                    background: course.instructor.avatarColor,
                    color: '#ffffff',
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                  aria-hidden="true"
                >
                  {course.instructor.avatarInitials}
                </div>
              )}
              <div style={{ flex: 1, minWidth: 220 }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--brand-vibrant)' }}>{course.instructor.name}</h3>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  {course.instructor.title}
                </div>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.55rem' }}>
                  {course.instructor.rating} Instructor Rating • {course.instructor.studentsCount.toLocaleString()} Students • {course.instructor.coursesCount} Courses
                </div>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>{course.instructor.bio}</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="reviews-heading">
            <h2 id="reviews-heading" style={{ margin: '0 0 1rem', fontSize: '1.35rem', fontFamily: 'var(--font-display)' }}>
              Student Reviews ({reviews.length})
            </h2>

            {enrolled && (
              <form onSubmit={handleSubmitReview} className="card-box" style={{ marginBottom: '1.25rem' }}>
                <h3 style={{ margin: '0 0 0.75rem', fontSize: '1rem' }}>Leave a review</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem', alignItems: 'center' }}>
                  <label style={{ fontSize: '0.88rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    Rating:
                    <select
                      value={reviewRating}
                      onChange={(e) => setReviewRating(Number(e.target.value))}
                      className="field-select"
                      style={{ width: 'auto' }}
                    >
                      <option value={5}>5 Stars — Outstanding</option>
                      <option value={4}>4 Stars — Very Good</option>
                      <option value={3}>3 Stars — Solid</option>
                      <option value={2}>2 Stars — Needs Work</option>
                      <option value={1}>1 Star — Poor</option>
                    </select>
                  </label>
                </div>
                <textarea
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share how this course and its accessibility tools helped you..."
                  aria-label="Course review comment"
                  className="field-textarea"
                  style={{ marginBottom: '0.75rem' }}
                />
                <button type="submit" className="btn btn-primary btn-sm" disabled={!reviewComment.trim()}>
                  Publish Review
                </button>
              </form>
            )}

            <div className="grid-2">
              {reviews.map((rev) => (
                <article key={rev.id} className="card-box">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <div>
                      <div style={{ fontWeight: 700 }}>{rev.authorName}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {rev.authorRole || 'Student'} • {rev.createdAt}
                      </div>
                    </div>
                    <StarRating rating={rev.rating} />
                  </div>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{rev.comment}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky Enrollment Card */}
        <aside className="sticky-enroll-card" aria-label="Course enrollment panel">
          <div style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden' }}>
            <img
              src={imgSrc}
              alt={`${course.title} banner`}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={() => setImgSrc('/images/fallback-course.jpg')}
            />
            <button
              type="button"
              onClick={() => setPreviewLessonId(allLessons[0]?.id || null)}
              aria-label={`Preview first lesson of ${course.title}`}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                border: 'none',
                background: 'rgba(16,13,32,0.45)',
                color: '#ffffff',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
              }}
            >
              <span
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  background: 'rgba(120,59,250,0.9)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Play size={26} fill="#ffffff" aria-hidden="true" />
              </span>
              <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Preview Course</span>
            </button>
          </div>

          <div style={{ padding: '1.35rem' }}>
            {enrolled ? (
              <div>
                <div className="badge badge-a11y" style={{ marginBottom: '0.75rem' }}>
                  <CheckCircle2 size={14} aria-hidden="true" />
                  Enrolled • {progressPercent}% Completed
                </div>
                <div className="progress-track" style={{ marginBottom: '1rem' }}>
                  <div
                    className={`progress-fill ${progressPercent === 100 ? 'progress-fill-complete' : ''}`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <Link to={`/learn/${course.slug}`} className="btn btn-primary btn-lg" style={{ width: '100%', marginBottom: '0.65rem' }}>
                  <PlayCircle size={19} aria-hidden="true" />
                  {progressPercent === 100 ? 'Review Course Studio' : 'Go to Course Studio'}
                </Link>
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.65rem', marginBottom: '1rem' }}>
                  {course.isFree || course.price === 0 ? (
                    <span style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--text-success)' }}>Free</span>
                  ) : (
                    <>
                      <span style={{ fontSize: '1.85rem', fontWeight: 800 }}>₹{course.price}</span>
                      <span style={{ fontSize: '1rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                        ₹{course.originalPrice}
                      </span>
                    </>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '0.9rem' }}>
                  {course.isFree || course.price === 0 ? (
                    <button type="button" className="btn btn-primary btn-lg" onClick={handleInstantEnroll}>
                      Enroll Now — Free Access
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="btn btn-primary btn-lg"
                        onClick={() => (inCart ? navigate('/cart') : addToCart(course.id))}
                      >
                        <ShoppingCart size={18} aria-hidden="true" />
                        {inCart ? 'Go to Cart' : 'Add to Cart'}
                      </button>
                      <button type="button" className="btn btn-secondary btn-lg" onClick={handleInstantEnroll}>
                        Enroll Now (Demo Instant Access)
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    className="btn btn-outline-brand"
                    aria-pressed={wishlisted}
                    onClick={() => toggleWishlist(course.id)}
                  >
                    <Heart size={17} fill={wishlisted ? 'var(--brand-vibrant)' : 'none'} aria-hidden="true" />
                    {wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
                  </button>
                </div>
              </div>
            )}

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem', marginTop: '0.5rem' }}>
              <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: '0.6rem' }}>This course includes:</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.5rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Youtube size={16} aria-hidden="true" />
                  {allLessons.length} individual YouTube lessons ({course.totalHours}h)
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FileText size={16} aria-hidden="true" />
                  Searchable transcripts &amp; Read-Aloud audio
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Award size={16} aria-hidden="true" />
                  Verified PDF &amp; PNG Certificate
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Accessibility size={16} aria-hidden="true" />
                  WCAG 2.2 AA Keyboard &amp; Contrast support
                </li>
              </ul>
            </div>
          </div>
        </aside>
      </div>

      {previewLessonId && previewLesson && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewLessonId(null);
          }}
        >
          <div
            className="modal-card"
            style={{ maxWidth: 880, padding: '1.25rem' }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-modal-title"
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem' }}>
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--brand-vibrant)' }}>
                  FREE COURSE PREVIEW
                </div>
                <h2 id="preview-modal-title" style={{ margin: 0, fontSize: '1.2rem' }}>
                  {previewLesson.title}
                </h2>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close course preview"
                onClick={() => setPreviewLessonId(null)}
              >
                <X size={20} />
              </button>
            </div>

            <YouTubeLessonPlayer lesson={previewLesson} courseTitle={course.title} />

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setPreviewLessonId(null)}>
                Close Preview
              </button>
              <button type="button" className="btn btn-primary" onClick={handleInstantEnroll}>
                Enroll Now to Track Progress
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
