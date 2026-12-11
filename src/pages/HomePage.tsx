import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Accessibility,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Headphones,
  PlayCircle,
  Search,
  Youtube,
} from 'lucide-react';
import { CourseCard } from '../components/common/CourseCard';
import { StarRating } from '../components/common/StarRating';
import { useAccessibility } from '../context/AccessibilityContext';
import { useApp } from '../context/AppContext';
import { getAllLessonsForCourse } from '../data/courses';
import { EXPLORE_CATEGORIES, SUBSCRIPTION_PLANS } from '../data/plansAndPaths';
import { CourseCategory } from '../types/lms';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    eyebrow: 'Accessible Online Learning',
    heading: 'Skills that move you forward',
    description:
      'Build real skills in web engineering, Python, AI, and design with structured lessons, curated YouTube lectures, searchable transcripts, and verified certificates.',
    image: '/images/hero-banner.jpg',
    alt: 'Students smiling while collaborating together on laptops in a sunny university library',
    ctaLabel: 'Explore Courses',
    ctaTo: '/courses',
  },
  {
    id: 'slide-2',
    eyebrow: 'Career & Tech Mastery',
    heading: 'Upgrade your technical edge',
    description:
      'Follow expert-curated roadmaps across programming, cloud, security, and UI/UX with quizzes and personal lesson notes.',
    image: '/images/auth-student.jpg',
    alt: 'Software learners working side by side at a coding workstation with monitors',
    ctaLabel: 'Browse Learning Paths',
    ctaTo: '/paths',
  },
  {
    id: 'slide-3',
    eyebrow: 'WCAG 2.2 AA Standards',
    heading: 'Education designed for everyone',
    description:
      'Switch effortlessly between Light, Dark, High-Contrast, or Dyslexia-Friendly modes with keyboard controls and screen-reader support.',
    image: '/images/instructor-hero.jpg',
    alt: 'Educator smiling beside a studio microphone and laptop while recording an accessible online course',
    ctaLabel: 'Open Accessibility Centre',
    ctaTo: '/accessibility',
  },
];

const CATEGORY_IMAGES: Record<CourseCategory, string> = {
  'Web Development': '/images/courses/web-dev.jpg',
  'Java Programming': '/images/courses/java.jpg',
  'Python Programming': '/images/courses/python-ds.jpg',
  'Data Structures and Algorithms': '/images/courses/dsa.jpg',
  'Artificial Intelligence': '/images/courses/ai.jpg',
  'Machine Learning': '/images/courses/ml.jpg',
  'Database Management': '/images/courses/dbms.jpg',
  'Cyber Security': '/images/courses/cyber.jpg',
  'Cloud Computing': '/images/courses/cloud.jpg',
  'UI/UX Design': '/images/courses/ux-figma.jpg',
  'Digital Marketing': '/images/courses/marketing.jpg',
  'Communication Skills': '/images/courses/communication.jpg',
  'Accessibility & Inclusive Design': '/images/courses/accessibility.jpg',
};

type CourseCollectionKey =
  | 'trending'
  | 'popular'
  | 'top-rated'
  | 'recommended'
  | 'recent'
  | 'beginner'
  | 'premium';

const COLLECTION_TABS: Array<{ id: CourseCollectionKey; label: string }> = [
  { id: 'trending', label: 'Trending Courses' },
  { id: 'popular', label: 'Most Popular' },
  { id: 'top-rated', label: 'Top-Rated' },
  { id: 'recommended', label: 'Recommended' },
  { id: 'recent', label: 'Recently Added' },
  { id: 'beginner', label: 'Beginner-Friendly' },
  { id: 'premium', label: 'Premium' },
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { courses, currentUser, enrollments, getCourseProgressPercent } = useApp();
  const { settings, openDrawer } = useAccessibility();

  const [slideIndex, setSlideIndex] = useState(0);
  const [heroSearch, setHeroSearch] = useState('');
  const [activeCollection, setActiveCollection] = useState<CourseCollectionKey>('popular');

  const activeSlide = HERO_SLIDES[slideIndex];

  const enrolledCourses = useMemo(
    () => courses.filter((c) => Boolean(enrollments[c.id])),
    [courses, enrollments]
  );

  const popularCourses = useMemo(
    () => [...courses].sort((a, b) => b.studentsEnrolled - a.studentsEnrolled).slice(0, 8),
    [courses]
  );

  const topRatedCourses = useMemo(
    () => [...courses].sort((a, b) => b.rating - a.rating).slice(0, 6),
    [courses]
  );

  const recommendedCourses = useMemo(
    () => courses.filter((c) => !enrollments[c.id]).slice(0, 6),
    [courses, enrollments]
  );

  const collectionCourses = useMemo(() => {
    switch (activeCollection) {
      case 'trending':
        return courses.filter((c) => c.isTrending || c.isBestseller);
      case 'popular':
        return popularCourses;
      case 'top-rated':
        return topRatedCourses;
      case 'recommended':
        return recommendedCourses;
      case 'recent':
        return courses.filter((c) => c.isNew || c.lastUpdated.includes('December'));
      case 'beginner':
        return courses.filter((c) => c.level === 'Beginner');
      case 'premium':
        return courses.filter((c) => !c.isFree && c.price > 0);
      default:
        return courses;
    }
  }, [activeCollection, courses, popularCourses, topRatedCourses, recommendedCourses]);

  const topInstructors = useMemo(() => {
    const map = new Map<string, (typeof courses)[number]['instructor']>();
    for (const c of courses) {
      if (!map.has(c.instructor.name)) {
        map.set(c.instructor.name, c.instructor);
      }
    }
    return Array.from(map.values()).slice(0, 4);
  }, [courses]);

  const totalLessonsCount = useMemo(
    () => courses.reduce((sum, c) => sum + getAllLessonsForCourse(c).length, 0),
    [courses]
  );

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/courses${heroSearch.trim() ? `?q=${encodeURIComponent(heroSearch.trim())}` : ''}`);
  };

  return (
    <div className="page-shell">
      {/* A. Commercial Marketplace Hero Banner */}
      <section className="hero-banner" aria-labelledby="home-hero-heading">
        <div className="container">
          <div className="hero-stage">
            <div className="hero-copy-box">
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  color: 'var(--brand-primary)',
                  marginBottom: '0.55rem',
                }}
              >
                {activeSlide.eyebrow}
              </span>

              <h1
                id="home-hero-heading"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.95rem, 3.3vw, 2.75rem)',
                  lineHeight: 1.12,
                  margin: '0 0 0.8rem',
                  color: 'var(--text-primary)',
                }}
              >
                {activeSlide.heading}
              </h1>

              <p
                style={{
                  fontSize: '1rem',
                  color: 'var(--text-secondary)',
                  margin: '0 0 1.25rem',
                  lineHeight: 1.55,
                }}
              >
                {activeSlide.description}
              </p>

              <form
                onSubmit={handleHeroSearch}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  marginBottom: '1.15rem',
                }}
                role="search"
                aria-label="Hero course search"
              >
                <div style={{ position: 'relative', flex: '1 1 200px', minWidth: 0 }}>
                  <Search
                    size={17}
                    style={{
                      position: 'absolute',
                      left: '0.85rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--text-muted)',
                    }}
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    placeholder="What skill do you want to learn?"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    aria-label="Search courses on LearnAble"
                    className="field-input"
                    style={{ paddingLeft: '2.5rem', height: 46 }}
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ height: 46 }}>
                  Search Courses
                </button>
              </form>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '0.65rem',
                  marginBottom: '1.25rem',
                }}
              >
                <Link to={activeSlide.ctaTo} className="btn btn-primary btn-sm">
                  {activeSlide.ctaLabel}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <button type="button" className="btn btn-secondary btn-sm" onClick={openDrawer}>
                  <Accessibility size={15} aria-hidden="true" />
                  Accessibility Centre
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="icon-btn"
                  style={{ border: '1px solid var(--border-subtle)', width: 34, height: 34 }}
                  aria-label="Previous promotional banner"
                  onClick={() => setSlideIndex((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                >
                  <ChevronLeft size={16} />
                </button>
                <div style={{ display: 'flex', gap: '0.4rem' }} role="group" aria-label="Banner slides">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={`Show slide ${idx + 1}: ${s.heading}`}
                      aria-current={idx === slideIndex}
                      onClick={() => setSlideIndex(idx)}
                      style={{
                        width: idx === slideIndex ? 24 : 9,
                        height: 9,
                        borderRadius: '999px',
                        border: 'none',
                        cursor: 'pointer',
                        background: idx === slideIndex ? 'var(--brand-primary)' : 'var(--border-subtle)',
                      }}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  style={{ border: '1px solid var(--border-subtle)', width: 34, height: 34 }}
                  aria-label="Next promotional banner"
                  onClick={() => setSlideIndex((i) => (i + 1) % HERO_SLIDES.length)}
                >
                  <ChevronRight size={16} />
                </button>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {courses.length} Courses · {totalLessonsCount} Curated Video Lectures
                </span>
              </div>
            </div>

            {!settings.lowBandwidthMode && (
              <div className="hero-media-box decorative-media">
                <img
                  src={activeSlide.image}
                  alt={activeSlide.alt}
                  className="hero-media-img"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* B. Trusted Learning Showcase (Demonstration Only) */}
      <section
        style={{
          background: 'var(--bg-subtle)',
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
          paddingBlock: '1.35rem',
        }}
        aria-label="Demonstration learning organizations"
      >
        <div className="container" style={{ textAlign: 'center' }}>
          <p
            style={{
              margin: '0 0 0.85rem',
              fontSize: '0.84rem',
              color: 'var(--text-muted)',
              fontWeight: 600,
            }}
          >
            Designed around curriculum practices modeled on showcase partners (Demonstration Data)
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '2.25rem',
              color: 'var(--text-muted)',
              fontWeight: 700,
              fontSize: '0.96rem',
            }}
          >
            <span>OpenEdu Lab (Demo)</span>
            <span>AccessTech Alliance (Demo)</span>
            <span>CodeBridge Campus (Demo)</span>
            <span>InclusiveUX Guild (Demo)</span>
            <span>CloudFoundry Uni (Demo)</span>
          </div>
        </div>
      </section>

      {/* Continue Learning Bar (Logged In Students with Enrolments) */}
      {enrolledCourses.length > 0 && (
        <section className="container" style={{ paddingTop: '2.25rem' }} aria-labelledby="continue-learning-heading">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1rem',
              flexWrap: 'wrap',
              gap: '0.5rem',
            }}
          >
            <h2 id="continue-learning-heading" style={{ margin: 0, fontSize: '1.4rem', fontFamily: 'var(--font-display)' }}>
              Let&apos;s start learning, {currentUser?.name.split(' ')[0]}
            </h2>
            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.88rem' }}>
              <Link to="/dashboard" style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
                Student Dashboard →
              </Link>
              <Link to="/my-learning" style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>
                My Learning →
              </Link>
            </div>
          </div>

          <div className="grid-2">
            {enrolledCourses.slice(0, 2).map((course) => {
              const progress = getCourseProgressPercent(course.id);
              const lastLessonId = enrollments[course.id]?.lastLessonId;
              const lessons = getAllLessonsForCourse(course);
              const resumeLesson = lessons.find((l) => l.id === lastLessonId) || lessons[0];

              return (
                <div
                  key={course.id}
                  className="card-box"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '0.85rem',
                    flexWrap: 'wrap',
                  }}
                >
                  {!settings.lowBandwidthMode && (
                    <img
                      src={course.thumbnailUrl}
                      alt={`${course.title} preview`}
                      loading="lazy"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = '/images/fallback-course.jpg';
                      }}
                      style={{
                        width: 112,
                        height: 68,
                        objectFit: 'cover',
                        borderRadius: '4px',
                        flexShrink: 0,
                      }}
                    />
                  )}
                  <div style={{ flex: '1 1 200px' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--brand-primary)', textTransform: 'uppercase' }}>
                      {course.category}
                    </div>
                    <h3 style={{ margin: '0.15rem 0 0.2rem', fontSize: '0.96rem' }}>{course.title}</h3>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.45rem' }}>
                      Next: {resumeLesson?.title}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <div className="progress-track" style={{ flex: 1 }}>
                        <div
                          className={`progress-fill ${progress === 100 ? 'progress-fill-complete' : ''}`}
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <span style={{ fontSize: '0.78rem', fontWeight: 700 }}>{progress}%</span>
                    </div>
                  </div>

                  <Link
                    to={`/learn/${course.slug}${resumeLesson ? `/lesson/${resumeLesson.id}` : ''}`}
                    className="btn btn-primary btn-sm"
                  >
                    <PlayCircle size={15} aria-hidden="true" />
                    {progress === 100 ? 'Review' : 'Continue'}
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* C. Explore Categories with Photography */}
      <section className="container" style={{ paddingTop: '2.75rem' }} aria-labelledby="explore-categories-heading">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '1.2rem',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          <div>
            <h2
              id="explore-categories-heading"
              style={{ margin: '0 0 0.25rem', fontFamily: 'var(--font-display)', fontSize: '1.55rem' }}
            >
              Top Categories
            </h2>
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.92rem' }}>
              Select a domain to browse targeted technical, design, and professional skill courses.
            </p>
          </div>
          <Link to="/paths" className="btn btn-secondary btn-sm">
            Structured Learning Paths
          </Link>
        </div>

        <div className="grid-4">
          {EXPLORE_CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              to={`/courses?category=${encodeURIComponent(cat.name)}`}
              className="category-photo-card"
            >
              {!settings.lowBandwidthMode && (
                <div className="category-thumb-box">
                  <img
                    src={CATEGORY_IMAGES[cat.name] || '/images/fallback-course.jpg'}
                    alt={`${cat.name} category`}
                    loading="lazy"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/images/fallback-course.jpg';
                    }}
                  />
                </div>
              )}
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                  {cat.name}
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{cat.shortDesc}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* D. Popular Courses (Interactive Marketplace Tabs) */}
      <section className="container" style={{ paddingTop: '3rem' }} aria-labelledby="collections-heading">
        <div style={{ marginBottom: '1rem' }}>
          <h2 id="collections-heading" style={{ margin: '0 0 0.25rem', fontFamily: 'var(--font-display)', fontSize: '1.65rem' }}>
            Learners are viewing
          </h2>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            Switch collections or hover any course card to preview details before opening the syllabus.
          </p>
        </div>

        <div className="tabs-bar" role="tablist" aria-label="Course collection sections" style={{ marginBottom: '1.35rem' }}>
          {COLLECTION_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeCollection === tab.id}
              className="tab-btn"
              onClick={() => setActiveCollection(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="horizontal-carousel" role="region" aria-label="Popular and trending courses carousel">
          {collectionCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* E. Top-Rated Courses Shelf */}
      <section className="container" style={{ paddingTop: '2.5rem' }} aria-labelledby="top-rated-heading">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.1rem',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}
        >
          <h2 id="top-rated-heading" style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
            Top-Rated Courses
          </h2>
          <Link to="/courses?sort=rating" style={{ color: 'var(--brand-primary)', fontWeight: 700, fontSize: '0.88rem' }}>
            See all top-rated →
          </Link>
        </div>
        <div className="horizontal-carousel" role="region" aria-label="Top-rated courses showcase">
          {topRatedCourses.map((course) => (
            <CourseCard key={`top-${course.id}`} course={course} />
          ))}
        </div>
      </section>

      {/* F. Recommended Courses Shelf */}
      <section className="container" style={{ paddingTop: '2.25rem', paddingBottom: '2.75rem' }} aria-labelledby="recommended-heading">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.1rem',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}
        >
          <h2 id="recommended-heading" style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
            Recommended for Your Career Goals
          </h2>
          <Link to="/courses" style={{ color: 'var(--brand-primary)', fontWeight: 700, fontSize: '0.88rem' }}>
            Explore full catalog ({courses.length}) →
          </Link>
        </div>
        <div className="horizontal-carousel" role="region" aria-label="Recommended courses showcase">
          {recommendedCourses.map((course) => (
            <CourseCard key={`rec-${course.id}`} course={course} />
          ))}
        </div>
      </section>

      {/* G. Accessible Formats & Standards */}
      <section
        style={{
          background: 'var(--bg-subtle)',
          paddingBlock: '2.75rem',
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
        aria-labelledby="why-learnable-heading"
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1.35rem',
            }}
          >
            <div>
              <h2 id="why-learnable-heading" style={{ margin: '0 0 0.25rem', fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
                Built for Accessible, Multi-Format Learning
              </h2>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                WCAG 2.2 AA accessibility controls woven directly into every classroom and dashboard.
              </p>
            </div>
            <Link to="/accessibility" className="btn btn-secondary btn-sm">
              Open Accessibility Centre →
            </Link>
          </div>

          <div className="grid-4">
            {[
              {
                icon: <Youtube size={22} color="var(--brand-primary)" />,
                title: 'Individual Video Lectures',
                body: 'Every lecture links to a curated, distinct educational YouTube video while retaining in-app progress tracking.',
              },
              {
                icon: <Headphones size={22} color="var(--brand-primary)" />,
                title: 'Transcripts & Audio Read-Aloud',
                body: 'Follow timestamped transcripts, read structured lesson summaries, or trigger built-in speech narration.',
              },
              {
                icon: <Accessibility size={22} color="var(--brand-primary)" />,
                title: 'WCAG Display Themes',
                body: 'Switch seamlessly across Light, Charcoal Dark, High Contrast AAA, and Dyslexia-Friendly typography.',
              },
              {
                icon: <Award size={22} color="var(--brand-primary)" />,
                title: 'Verified Completion Certificates',
                body: 'Download printable & verifiable course credentials automatically upon finishing every required module.',
              },
            ].map((item) => (
              <div key={item.title} className="card-box">
                <div style={{ marginBottom: '0.65rem' }} aria-hidden="true">
                  {item.icon}
                </div>
                <h3 style={{ margin: '0 0 0.35rem', fontSize: '0.98rem' }}>{item.title}</h3>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. Student Testimonials (With Portraits — Demo Data) */}
      <section className="container" style={{ paddingTop: '2.75rem' }} aria-labelledby="testimonials-heading">
        <div style={{ marginBottom: '1.25rem' }}>
          <h2 id="testimonials-heading" style={{ margin: '0 0 0.25rem', fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
            How learners use LearnAble (Demo Testimonials)
          </h2>
          <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
            Sample student feedback profiles illustrating Case Study 3 accessibility workflows.
          </p>
        </div>

        <div className="grid-3">
          {[
            {
              name: 'Siddharth Nair (Demo)',
              role: 'Final-Year CS Undergraduate',
              avatar: '/images/avatars/student-1.jpg',
              quote:
                'Switching between the readable transcript tab and YouTube lectures made revisiting algorithms before exams much faster without losing my module checkmarks.',
            },
            {
              name: 'Nisha Kapoor (Demo)',
              role: 'Frontend Engineering Intern',
              avatar: '/images/avatars/student-2.jpg',
              quote:
                'Having Large Text, Dyslexia-friendly spacing, and crisp contrast presets across every single course page feels completely natural.',
            },
            {
              name: 'Elena Georgiou (Demo)',
              role: 'UI/UX Designer',
              avatar: '/images/avatars/student-3.jpg',
              quote:
                'The structured course roadmaps, quick hover previews, and PDF completion certificates look and function like a true commercial academy.',
            },
          ].map((t) => (
            <blockquote key={t.name} className="card-box" style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StarRating rating={5} />
              <p style={{ fontSize: '0.89rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.55, flex: 1 }}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border-subtle)' }}>
                {!settings.lowBandwidthMode && (
                  <img
                    src={t.avatar}
                    alt={t.name}
                    loading="lazy"
                    style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
                  />
                )}
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{t.name}</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{t.role}</div>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* I. Subscription Plans Preview */}
      <section className="container" style={{ paddingTop: '2.75rem' }} aria-labelledby="home-plans-heading">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '1.25rem',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          <div>
            <h2 id="home-plans-heading" style={{ margin: '0 0 0.25rem', fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
              Accelerate growth with Flexible Plans
            </h2>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Choose individual course purchases or unlimited platform access billed monthly or annually in INR.
            </p>
          </div>
          <Link to="/pricing" className="btn btn-primary btn-sm">
            Compare All Plans
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid-4">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <div key={plan.id} className={`pricing-card ${plan.featured ? 'pricing-card-featured' : ''}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <h3 style={{ margin: 0, fontSize: '1.05rem', fontFamily: 'var(--font-display)' }}>{plan.name}</h3>
                {plan.badge && <span className="badge badge-brand">{plan.badge}</span>}
              </div>
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>{plan.tagline}</p>
              <div style={{ fontSize: '1.55rem', fontWeight: 800, fontFamily: 'var(--font-display)' }}>
                {plan.monthlyInr === 0 ? '₹0' : `₹${plan.monthlyInr.toLocaleString()}`}
                <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-muted)' }}>/month</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.4rem', fontSize: '0.82rem', color: 'var(--text-secondary)', flex: 1 }}>
                {plan.features.slice(0, 3).map((feat) => (
                  <li key={feat} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.4rem' }}>
                    <CheckCircle2 size={14} color="var(--brand-primary)" style={{ marginTop: '0.18rem', flexShrink: 0 }} aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <Link to="/pricing" className={`btn btn-sm ${plan.featured ? 'btn-primary' : 'btn-secondary'}`} style={{ width: '100%' }}>
                {plan.monthlyInr === 0 ? 'Start Free' : 'Choose Plan'}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Top Instructors Row */}
      <section className="container" style={{ paddingTop: '2.75rem' }} aria-labelledby="instructors-heading">
        <h2 id="instructors-heading" style={{ margin: '0 0 1.2rem', fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
          Featured Instructors (Demo Faculty)
        </h2>
        <div className="grid-4">
          {topInstructors.map((inst) => (
            <div key={inst.name} className="card-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.65rem' }}>
                {!settings.lowBandwidthMode && inst.avatarUrl ? (
                  <img
                    src={inst.avatarUrl}
                    alt={inst.name}
                    loading="lazy"
                    style={{ width: 50, height: 50, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
                  />
                ) : (
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: '50%',
                      background: inst.avatarColor,
                      color: '#ffffff',
                      fontWeight: 800,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                    aria-hidden="true"
                  >
                    {inst.avatarInitials}
                  </div>
                )}
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{inst.name}</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{inst.title}</div>
                </div>
              </div>
              <StarRating rating={inst.rating} />
              <p style={{ margin: '0.55rem 0 0', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>{inst.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* J. Become an Instructor Promotional Split */}
      <section className="container" style={{ paddingTop: '3rem' }} aria-labelledby="become-instructor-heading">
        <div
          className="card-box"
          style={{
            padding: 0,
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
            alignItems: 'center',
          }}
        >
          {!settings.lowBandwidthMode && (
            <div style={{ height: '100%', minHeight: 280 }}>
              <img
                src="/images/instructor-hero.jpg"
                alt="An instructor recording a video lesson with laptop and studio microphone"
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', maxHeight: 340 }}
              />
            </div>
          )}
          <div style={{ padding: '2.25rem 2.5rem' }}>
            <span className="badge badge-neutral" style={{ marginBottom: '0.65rem' }}>
              Instructor Studio
            </span>
            <h2 id="become-instructor-heading" style={{ margin: '0 0 0.6rem', fontFamily: 'var(--font-serif)', fontSize: '1.75rem' }}>
              Become an instructor
            </h2>
            <p style={{ margin: '0 0 1.35rem', color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.6 }}>
              Share structured programming, AI, or design curricula on LearnAble. Add YouTube lectures, written transcripts, resource checklists, and publish courses with built-in accessibility analytics.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Link to="/instructor" className="btn btn-primary">
                Start Teaching Today
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/about" className="btn btn-secondary">
                Learn About Our Standards
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
