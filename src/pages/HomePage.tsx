import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Accessibility,
  ArrowRight,
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Coffee,
  Cpu,
  Database,
  Headphones,
  Megaphone,
  MessageCircle,
  Network,
  Palette,
  PlayCircle,
  Search,
  Shield,
  Sparkles,
  Terminal,
  Youtube,
} from 'lucide-react';
import { CourseCard } from '../components/common/CourseCard';
import { StarRating } from '../components/common/StarRating';
import { useAccessibility } from '../context/AccessibilityContext';
import { useApp } from '../context/AppContext';
import { getAllLessonsForCourse } from '../data/courses';
import { EXPLORE_CATEGORIES } from '../data/plansAndPaths';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    badge: 'Inclusive Online Academy',
    heading: 'Learn Without Limits',
    description: 'Discover thousands of learning opportunities across engineering, AI, design, and accessibility.',
    image: '/images/hero-1.svg',
    alt: 'Student learning platform interface showing accessible video player and certificates',
    ctaLabel: 'Explore Courses',
    ctaTo: '/courses',
  },
  {
    id: 'slide-2',
    badge: 'Career & Tech Mastery',
    heading: 'Upgrade Your Skills',
    description: 'Learn programming, AI, design and technology with hands-on projects and structured modules.',
    image: '/images/hero-2.svg',
    alt: 'Visual dashboard illustrating programming, AI, and design career learning tracks',
    ctaLabel: 'Browse Learning Paths',
    ctaTo: '/paths',
  },
  {
    id: 'slide-3',
    badge: 'WCAG 2.2 AA First',
    heading: 'Learning for Everyone',
    description: 'An inclusive learning experience designed around your needs—dark mode, transcripts, captions, and audio summaries.',
    image: '/images/hero-3.svg',
    alt: 'Accessible learning suite showing high contrast, font scaling, and screen-reader support',
    ctaLabel: 'Open Accessibility Centre',
    ctaTo: '/accessibility',
  },
];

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
  { id: 'popular', label: 'Most Popular Courses' },
  { id: 'top-rated', label: 'Top-Rated Courses' },
  { id: 'recommended', label: 'Recommended For You' },
  { id: 'recent', label: 'Recently Added Courses' },
  { id: 'beginner', label: 'Beginner-Friendly Courses' },
  { id: 'premium', label: 'Premium Courses' },
];

function renderCategoryIcon(iconKey: string) {
  const props = { size: 22, color: 'var(--brand-vibrant)', 'aria-hidden': true as const };
  switch (iconKey) {
    case 'code': return <Code2 {...props} />;
    case 'coffee': return <Coffee {...props} />;
    case 'terminal': return <Terminal {...props} />;
    case 'network': return <Network {...props} />;
    case 'cpu': return <Cpu {...props} />;
    case 'sparkles': return <Sparkles {...props} />;
    case 'database': return <Database {...props} />;
    case 'shield': return <Shield {...props} />;
    case 'cloud': return <Cloud {...props} />;
    case 'palette': return <Palette {...props} />;
    case 'megaphone': return <Megaphone {...props} />;
    case 'message': return <MessageCircle {...props} />;
    default: return <BookOpen {...props} />;
  }
}

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { courses, currentUser, enrollments, getCourseProgressPercent } = useApp();
  const { settings, openDrawer } = useAccessibility();

  const [slideIndex, setSlideIndex] = useState(0);
  const [heroSearch, setHeroSearch] = useState('');
  const [activeCollection, setActiveCollection] = useState<CourseCollectionKey>('trending');

  const activeSlide = HERO_SLIDES[slideIndex];

  const enrolledCourses = useMemo(
    () => courses.filter((c) => Boolean(enrollments[c.id])),
    [courses, enrollments]
  );

  const collectionCourses = useMemo(() => {
    switch (activeCollection) {
      case 'trending':
        return courses.filter((c) => c.isTrending || c.isBestseller);
      case 'popular':
        return [...courses].sort((a, b) => b.studentsEnrolled - a.studentsEnrolled).slice(0, 8);
      case 'top-rated':
        return [...courses].sort((a, b) => b.rating - a.rating).slice(0, 8);
      case 'recommended':
        return courses.filter((c) => !enrollments[c.id]).slice(0, 8);
      case 'recent':
        return courses.filter((c) => c.isNew || c.lastUpdated.includes('December'));
      case 'beginner':
        return courses.filter((c) => c.level === 'Beginner');
      case 'premium':
        return courses.filter((c) => !c.isFree && c.price > 0);
      default:
        return courses;
    }
  }, [activeCollection, courses, enrollments]);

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
      {/* A. Promotional Hero Carousel */}
      <section className="hero-banner" aria-labelledby="home-hero-heading">
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="badge badge-brand" style={{ marginBottom: '0.9rem' }}>
                <Sparkles size={13} aria-hidden="true" />
                {activeSlide.badge}
              </span>

              <h1
                id="home-hero-heading"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 4vw, 3.05rem)',
                  lineHeight: 1.12,
                  margin: '0 0 0.85rem',
                }}
              >
                {activeSlide.heading}
              </h1>

              <p style={{ fontSize: '1.08rem', color: '#e6dff5', maxWidth: 560, margin: '0 0 1.45rem' }}>
                {activeSlide.description}
              </p>

              <form
                onSubmit={handleHeroSearch}
                style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', maxWidth: 540, marginBottom: '1.35rem' }}
                role="search"
                aria-label="Hero course search"
              >
                <div style={{ position: 'relative', flex: '1 1 240px' }}>
                  <Search
                    size={18}
                    style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: '#a699c6' }}
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    placeholder="What skill do you want to learn?"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    aria-label="Search courses on LearnAble"
                    style={{
                      width: '100%',
                      height: 48,
                      borderRadius: '8px',
                      border: '1px solid #534685',
                      padding: '0 1rem 0 2.65rem',
                      background: '#19142f',
                      color: '#ffffff',
                    }}
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-lg">
                  Search
                </button>
              </form>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', marginBottom: '1.35rem' }}>
                <Link to={activeSlide.ctaTo} className="btn btn-primary">
                  {activeSlide.ctaLabel}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <button type="button" className="btn btn-secondary" onClick={openDrawer}>
                  <Accessibility size={16} aria-hidden="true" />
                  Accessibility Suite
                </button>
              </div>

              {/* Carousel Prev / Next & Dots */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <button
                  type="button"
                  className="icon-btn"
                  style={{ border: '1px solid rgba(197,185,220,0.35)', color: '#ffffff' }}
                  aria-label="Previous promotional banner"
                  onClick={() => setSlideIndex((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                >
                  <ChevronLeft size={18} />
                </button>
                <div style={{ display: 'flex', gap: '0.45rem' }} role="group" aria-label="Banner slides">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={`Show slide ${idx + 1}: ${s.heading}`}
                      aria-current={idx === slideIndex}
                      onClick={() => setSlideIndex(idx)}
                      style={{
                        width: idx === slideIndex ? 28 : 10,
                        height: 10,
                        borderRadius: '999px',
                        border: 'none',
                        cursor: 'pointer',
                        background: idx === slideIndex ? '#9d55ff' : 'rgba(255,255,255,0.35)',
                      }}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  style={{ border: '1px solid rgba(197,185,220,0.35)', color: '#ffffff' }}
                  aria-label="Next promotional banner"
                  onClick={() => setSlideIndex((i) => (i + 1) % HERO_SLIDES.length)}
                >
                  <ChevronRight size={18} />
                </button>
                <span style={{ fontSize: '0.82rem', color: '#c5b9dc', marginLeft: '0.35rem' }}>
                  {courses.length} Courses • {totalLessonsCount} YouTube Lessons
                </span>
              </div>
            </div>

            {!settings.lowBandwidthMode && (
              <div className="decorative-media">
                <img
                  src={activeSlide.image}
                  alt={activeSlide.alt}
                  style={{ width: '100%', borderRadius: '18px', boxShadow: 'var(--shadow-lg)' }}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Continue Learning Bar (Logged In Students) */}
      {enrolledCourses.length > 0 && (
        <section
          style={{ background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border-subtle)', padding: '2rem 0' }}
          aria-labelledby="continue-learning-heading"
        >
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h2 id="continue-learning-heading" style={{ margin: 0, fontSize: '1.35rem', fontFamily: 'var(--font-display)' }}>
                Let&apos;s start learning, {currentUser?.name.split(' ')[0]}
              </h2>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Link to="/dashboard" style={{ color: 'var(--brand-vibrant)', fontWeight: 700 }}>
                  Student Dashboard →
                </Link>
                <Link to="/my-learning" style={{ color: 'var(--brand-vibrant)', fontWeight: 700 }}>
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
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}
                  >
                    <div style={{ flex: '1 1 240px' }}>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--brand-vibrant)', textTransform: 'uppercase' }}>
                        {course.category}
                      </div>
                      <h3 style={{ margin: '0.2rem 0 0.3rem', fontSize: '1.05rem' }}>{course.title}</h3>
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '0.55rem' }}>
                        Up next: <strong>{resumeLesson?.title}</strong>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div className="progress-track" style={{ flex: 1 }}>
                          <div
                            className={`progress-fill ${progress === 100 ? 'progress-fill-complete' : ''}`}
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>{progress}%</span>
                      </div>
                    </div>

                    <Link
                      to={`/learn/${course.slug}${resumeLesson ? `/lesson/${resumeLesson.id}` : ''}`}
                      className="btn btn-primary"
                    >
                      <PlayCircle size={17} aria-hidden="true" />
                      {progress === 100 ? 'Review' : 'Resume'}
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* B. Explore 12 Categories */}
      <section className="container" style={{ paddingTop: '2.75rem' }} aria-labelledby="explore-categories-heading">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.35rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <h2 id="explore-categories-heading" style={{ margin: '0 0 0.3rem', fontFamily: 'var(--font-display)', fontSize: '1.65rem' }}>
              Explore Categories
            </h2>
            <p style={{ margin: 0, color: 'var(--text-muted)' }}>
              Pick a specialization across programming, AI, security, design, and professional communication.
            </p>
          </div>
          <Link to="/paths" className="btn btn-outline-brand btn-sm">
            View Structured Learning Paths
          </Link>
        </div>

        <div className="grid-4">
          {EXPLORE_CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              to={`/courses?category=${encodeURIComponent(cat.name)}`}
              className="card-box"
              style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', padding: '1rem 1.1rem' }}
            >
              <span
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '10px',
                  background: 'var(--bg-accent-soft)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {renderCategoryIcon(cat.iconKey)}
              </span>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{cat.name}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{cat.shortDesc}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* C. Course Sections (Trending, Popular, Top-Rated, Recommended, Recent, Beginner, Premium) */}
      <section className="container" style={{ paddingBlock: '3rem' }} aria-labelledby="collections-heading">
        <div style={{ marginBottom: '1.25rem' }}>
          <h2 id="collections-heading" style={{ margin: '0 0 0.35rem', fontFamily: 'var(--font-display)', fontSize: '1.75rem' }}>
            Curated Course Collections
          </h2>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>
            Scroll horizontally or switch collections—every course includes individual YouTube video lessons and WCAG transcripts.
          </p>
        </div>

        <div className="tabs-bar" role="tablist" aria-label="Course collection sections" style={{ marginBottom: '1.5rem' }}>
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

        <div className="horizontal-carousel" role="region" aria-label="Scrollable course carousel">
          {collectionCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '1.75rem' }}>
          <Link to="/courses" className="btn btn-secondary btn-lg">
            Browse All {courses.length} Courses &amp; Filters
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* D1. Why Choose LearnAble + Accessibility Spotlight */}
      <section
        style={{ background: 'var(--bg-subtle)', paddingBlock: '3rem', borderTop: '1px solid var(--border-subtle)' }}
        aria-labelledby="why-learnable-heading"
      >
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <h2 id="why-learnable-heading" style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.6rem' }}>
              Why Choose LearnAble?
            </h2>
            <Link to="/accessibility" className="btn btn-outline-brand btn-sm">
              Explore Accessibility Features →
            </Link>
          </div>

          <div className="grid-4">
            {[
              {
                icon: <Youtube size={24} color="var(--brand-vibrant)" />,
                title: 'Individual YouTube Lessons',
                body: 'Every lecture links to its own genuine educational YouTube video with captions and seamless progress tracking.',
              },
              {
                icon: <Headphones size={24} color="var(--brand-vibrant)" />,
                title: 'Transcripts & Audio Summaries',
                body: 'Read searchable transcripts, download study guides, or listen via built-in Read-Aloud speech synthesis.',
              },
              {
                icon: <Accessibility size={24} color="var(--brand-vibrant)" />,
                title: 'Dark First + WCAG 2.2 AA',
                body: 'High-contrast mode, Light mode, dyslexia font, adjustable line spacing, and full keyboard navigation.',
              },
              {
                icon: <Award size={24} color="var(--brand-vibrant)" />,
                title: 'Verified PDF Certificates',
                body: 'Unlock personalized certificates with unique verification IDs once all required course lessons finish.',
              },
            ].map((item) => (
              <div key={item.title} className="card-box">
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '10px',
                    background: 'var(--bg-accent-soft)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '0.8rem',
                  }}
                  aria-hidden="true"
                >
                  {item.icon}
                </div>
                <h3 style={{ margin: '0 0 0.45rem', fontSize: '1.05rem' }}>{item.title}</h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D2. Top Instructors */}
      <section className="container" style={{ paddingBlock: '3rem' }} aria-labelledby="instructors-heading">
        <h2 id="instructors-heading" style={{ margin: '0 0 1.35rem', fontFamily: 'var(--font-display)', fontSize: '1.55rem' }}>
          Top Instructors (Demo Faculty)
        </h2>
        <div className="grid-4">
          {topInstructors.map((inst) => (
            <div key={inst.name} className="card-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div
                  style={{
                    width: 52,
                    height: 52,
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
                <div>
                  <div style={{ fontWeight: 700 }}>{inst.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{inst.title}</div>
                </div>
              </div>
              <StarRating rating={inst.rating} />
              <p style={{ margin: '0.6rem 0 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{inst.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* D3. Trusted Learning Partners & Demo Testimonials */}
      <section
        style={{ background: 'var(--bg-subtle)', paddingBlock: '3rem', borderTop: '1px solid var(--border-subtle)' }}
        aria-labelledby="testimonials-heading"
      >
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <span className="badge badge-neutral" style={{ marginBottom: '0.6rem' }}>
              Demonstration Showcase Partners &amp; Feedback
            </span>
            <h2 id="testimonials-heading" style={{ margin: '0 0 0.4rem', fontFamily: 'var(--font-display)', fontSize: '1.55rem' }}>
              Trusted Learning Partners &amp; Student Stories (Demo Data)
            </h2>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Illustrative showcase organizations and sample student testimonials prepared for Case Study 3.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
              gap: '0.9rem',
              marginBottom: '2.25rem',
            }}
          >
            {[
              'OpenEdu Lab (Demo)',
              'AccessTech Alliance (Demo)',
              'CodeBridge Campus (Demo)',
              'InclusiveUX Guild (Demo)',
              'CloudFoundry Uni (Demo)',
            ].map((partner) => (
              <div
                key={partner}
                className="card-box"
                style={{ textAlign: 'center', fontWeight: 700, fontSize: '0.9rem', padding: '0.9rem' }}
              >
                {partner}
              </div>
            ))}
          </div>

          <div className="grid-3">
            {[
              {
                name: 'Ananya Sharma (Demo)',
                role: 'Computer Science Student',
                quote: 'Switching to High Contrast mode and using searchable video transcripts let me study late into the night without eye strain.',
              },
              {
                name: 'David Morales (Demo)',
                role: 'Career Switcher',
                quote: 'Every lesson opening cleanly to a curated YouTube tutorial while keeping my module completion checkboxes in sync made learning effortless.',
              },
              {
                name: 'Rhea Kapoor (Demo)',
                role: 'UI Engineering Intern',
                quote: 'Downloading my verified WCAG Masterclass certificate PDF right after finishing the final quiz felt super rewarding.',
              },
            ].map((t) => (
              <blockquote key={t.name} className="card-box" style={{ margin: 0 }}>
                <StarRating rating={5} />
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', margin: '0.7rem 0' }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer style={{ fontWeight: 700, fontSize: '0.85rem' }}>
                  {t.name} • <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{t.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* D4. Subscription Promotion & Become an Instructor Split CTAs */}
      <section className="container" style={{ paddingTop: '3rem' }} aria-label="Plans and instructor invitations">
        <div className="grid-2">
          <div
            className="card-box"
            style={{
              background: 'linear-gradient(135deg, #1d153b 0%, #371c77 100%)',
              color: '#ffffff',
              border: '1px solid #783bfa',
            }}
          >
            <span className="badge badge-bestseller" style={{ marginBottom: '0.75rem' }}>
              Subscription Plans
            </span>
            <h2 style={{ margin: '0 0 0.5rem', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
              Unlock All Career Paths with Student Plus &amp; Premium
            </h2>
            <p style={{ margin: '0 0 1.25rem', color: '#e6dff5', fontSize: '0.94rem' }}>
              Compare Free, Student Plus, Premium, and Institution plans in INR with monthly or yearly billing.
            </p>
            <Link to="/pricing" className="btn btn-primary">
              View Subscription Plans
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="card-box">
            <span className="badge badge-a11y" style={{ marginBottom: '0.75rem' }}>
              Instructor Studio
            </span>
            <h2 style={{ margin: '0 0 0.5rem', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
              Become an Instructor on LearnAble
            </h2>
            <p style={{ margin: '0 0 1.25rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
              Publish accessible courses with custom modules, YouTube lessons, transcripts, and learner analytics.
            </p>
            <Link to="/instructor" className="btn btn-secondary">
              Open Instructor Dashboard
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
