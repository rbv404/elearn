import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Heart,
  PlayCircle,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { CourseCard } from '../components/common/CourseCard';
import { useApp } from '../context/AppContext';
import { getAllLessonsForCourse } from '../data/courses';

type LearningTab = 'all' | 'in-progress' | 'completed' | 'not-started' | 'wishlist';

export const MyLearningPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as LearningTab) || 'all';
  const [activeTab, setActiveTab] = useState<LearningTab>(initialTab);

  const {
    courses,
    currentUser,
    enrollments,
    wishlist,
    certificates,
    getCourseProgressPercent,
    getCertificateForCourse,
    resetCourseProgress,
    unenrollCourse,
  } = useApp();

  const enrolledCourses = useMemo(
    () => courses.filter((c) => Boolean(enrollments[c.id])),
    [courses, enrollments]
  );

  const inProgressCourses = useMemo(
    () =>
      enrolledCourses.filter((c) => {
        const pct = getCourseProgressPercent(c.id);
        return pct > 0 && pct < 100;
      }),
    [enrolledCourses, getCourseProgressPercent]
  );

  const notStartedCourses = useMemo(
    () => enrolledCourses.filter((c) => getCourseProgressPercent(c.id) === 0),
    [enrolledCourses, getCourseProgressPercent]
  );

  const completedCourses = useMemo(
    () => enrolledCourses.filter((c) => getCourseProgressPercent(c.id) === 100),
    [enrolledCourses, getCourseProgressPercent]
  );

  const wishlistCourses = useMemo(
    () => courses.filter((c) => wishlist.includes(c.id)),
    [courses, wishlist]
  );

  const totalCompletedLessons = useMemo(() => {
    return Object.values(enrollments).reduce(
      (sum, item) => sum + item.completedLessonIds.length,
      0
    );
  }, [enrollments]);

  const changeTab = (tab: LearningTab) => {
    setActiveTab(tab);
    setSearchParams(tab === 'all' ? {} : { tab });
  };

  const displayedEnrolled =
    activeTab === 'in-progress'
      ? inProgressCourses
      : activeTab === 'completed'
        ? completedCourses
        : activeTab === 'not-started'
          ? notStartedCourses
          : enrolledCourses;

  return (
    <div className="page-shell">
      <section className="course-hero-dark" style={{ paddingBlock: '2rem' }}>
        <div className="container">
          <h1 style={{ fontFamily: 'var(--font-display)', margin: '0 0 0.4rem', fontSize: '2rem' }}>
            My Learning
          </h1>
          <p style={{ margin: '0 0 1.5rem', color: '#c5b9dc' }}>
            Welcome back, <strong>{currentUser?.name || 'Guest Learner'}</strong>. Track lesson completion, resume tutorials, and unlock certificates.
          </p>

          <div className="grid-4">
            {[
              { label: 'Enrolled Courses', value: enrolledCourses.length, icon: <BookOpen size={18} /> },
              { label: 'Lessons Completed', value: totalCompletedLessons, icon: <CheckCircle2 size={18} /> },
              { label: 'Completed Courses', value: completedCourses.length, icon: <PlayCircle size={18} /> },
              { label: 'Certificates Earned', value: certificates.length, icon: <Award size={18} /> },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(197,185,220,0.2)',
                  borderRadius: '10px',
                  padding: '0.9rem 1rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#fbbf24', fontSize: '0.82rem', fontWeight: 700 }}>
                  <span aria-hidden="true">{stat.icon}</span>
                  {stat.label}
                </div>
                <div style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: '0.2rem' }}>{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingBlock: '2rem' }}>
        <div className="tabs-bar" role="tablist" aria-label="My learning sections" style={{ marginBottom: '1.75rem' }}>
          {[
            { id: 'all' as const, label: `All Courses (${enrolledCourses.length})` },
            { id: 'in-progress' as const, label: `In Progress (${inProgressCourses.length})` },
            { id: 'completed' as const, label: `Completed (${completedCourses.length})` },
            { id: 'not-started' as const, label: `Not Started (${notStartedCourses.length})` },
            { id: 'wishlist' as const, label: `Wishlist (${wishlistCourses.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className="tab-btn"
              onClick={() => changeTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'wishlist' ? (
          wishlistCourses.length === 0 ? (
            <div className="card-box" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
              <Heart size={36} color="var(--brand-vibrant)" style={{ margin: '0 auto 0.75rem' }} aria-hidden="true" />
              <h2 style={{ margin: '0 0 0.5rem' }}>Your wishlist is empty</h2>
              <p style={{ margin: '0 0 1.25rem', color: 'var(--text-muted)' }}>
                Save courses you want to study next while browsing the catalogue.
              </p>
              <Link to="/courses" className="btn btn-primary">
                Browse Courses
              </Link>
            </div>
          ) : (
            <div className="courses-grid">
              {wishlistCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )
        ) : displayedEnrolled.length === 0 ? (
          <div className="card-box" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
            <BookOpen size={36} color="var(--brand-vibrant)" style={{ margin: '0 auto 0.75rem' }} aria-hidden="true" />
            <h2 style={{ margin: '0 0 0.5rem' }}>
              {activeTab === 'completed'
                ? 'No completed courses yet'
                : activeTab === 'not-started'
                  ? 'All enrolled courses have been started!'
                  : activeTab === 'in-progress'
                    ? 'No courses currently in progress'
                    : 'You have not enrolled in any courses yet'}
            </h2>
            <p style={{ margin: '0 0 1.25rem', color: 'var(--text-muted)' }}>
              Enroll in a course from the catalogue to start watching YouTube lessons and tracking completion.
            </p>
            <Link to="/courses" className="btn btn-primary">
              Explore Course Catalogue
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            {displayedEnrolled.map((course) => {
              const progress = enrollments[course.id];
              const lessons = getAllLessonsForCourse(course);
              const completedCount = progress?.completedLessonIds.length || 0;
              const pct = getCourseProgressPercent(course.id);
              const cert = getCertificateForCourse(course.id);
              const resumeLesson =
                lessons.find((l) => l.id === progress?.lastLessonId) || lessons[0];

              return (
                <article
                  key={course.id}
                  className="card-box"
                  style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center', justifyContent: 'space-between' }}
                >
                  <img
                    src={course.thumbnailUrl}
                    alt={`${course.title} thumbnail`}
                    style={{ width: 168, height: 96, objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/images/fallback-course.svg';
                    }}
                  />

                  <div style={{ flex: '1 1 280px' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center', marginBottom: '0.35rem' }}>
                      <span className="badge badge-neutral">{course.category}</span>
                      {pct === 100 && <span className="badge badge-a11y">100% Completed</span>}
                      {pct === 0 && <span className="badge badge-bestseller">Not Started</span>}
                    </div>

                    <h2 style={{ margin: '0 0 0.25rem', fontSize: '1.15rem', fontFamily: 'var(--font-display)' }}>
                      <Link to={`/course/${course.slug}`}>{course.title}</Link>
                    </h2>

                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '0.65rem' }}>
                      Instructor: {course.instructor.name} • {completedCount} / {lessons.length} lessons completed
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', maxWidth: 460 }}>
                      <div className="progress-track" style={{ flex: 1 }}>
                        <div
                          className={`progress-fill ${pct === 100 ? 'progress-fill-complete' : ''}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span style={{ fontWeight: 800, fontSize: '0.86rem' }}>{pct}%</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
                    <Link
                      to={`/learn/${course.slug}${resumeLesson ? `/lesson/${resumeLesson.id}` : ''}`}
                      className="btn btn-primary"
                    >
                      <PlayCircle size={17} aria-hidden="true" />
                      {pct === 100 ? 'Review Lessons' : completedCount === 0 ? 'Start Course' : 'Continue Learning'}
                    </Link>

                    {cert && (
                      <Link to={`/certificates/${cert.id}`} className="btn btn-success">
                        <Award size={17} aria-hidden="true" />
                        Certificate
                      </Link>
                    )}

                    <button
                      type="button"
                      className="icon-btn"
                      title="Reset course progress"
                      aria-label={`Reset progress for ${course.title}`}
                      onClick={() => resetCourseProgress(course.id)}
                    >
                      <RotateCcw size={17} />
                    </button>

                    <button
                      type="button"
                      className="icon-btn"
                      title="Unenroll from course"
                      aria-label={`Unenroll from ${course.title}`}
                      onClick={() => unenrollCourse(course.id)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
