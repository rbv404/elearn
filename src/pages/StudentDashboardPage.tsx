import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  PlayCircle,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import { CourseCard } from '../components/common/CourseCard';
import { useApp } from '../context/AppContext';
import { getAllLessonsForCourse } from '../data/courses';

export const StudentDashboardPage: React.FC = () => {
  const {
    courses,
    currentUser,
    enrollments,
    certificates,
    studyPlanner,
    subscription,
    getCourseProgressPercent,
  } = useApp();

  const enrolledCourses = useMemo(
    () => courses.filter((c) => Boolean(enrollments[c.id])),
    [courses, enrollments]
  );

  const completedCourses = useMemo(
    () => enrolledCourses.filter((c) => getCourseProgressPercent(c.id) === 100),
    [enrolledCourses, getCourseProgressPercent]
  );

  const inProgressCourses = useMemo(
    () => enrolledCourses.filter((c) => getCourseProgressPercent(c.id) < 100),
    [enrolledCourses, getCourseProgressPercent]
  );

  const totalCompletedLessons = useMemo(
    () => Object.values(enrollments).reduce((sum, item) => sum + item.completedLessonIds.length, 0),
    [enrollments]
  );

  const totalLearningHours = useMemo(() => {
    let minutes = 0;
    for (const course of enrolledCourses) {
      const doneIds = enrollments[course.id]?.completedLessonIds || [];
      for (const lesson of getAllLessonsForCourse(course)) {
        if (doneIds.includes(lesson.id)) minutes += lesson.durationMinutes;
      }
    }
    return (minutes / 60).toFixed(1);
  }, [enrolledCourses, enrollments]);

  const avgCompletion = useMemo(() => {
    if (enrolledCourses.length === 0) return 0;
    const sum = enrolledCourses.reduce((acc, c) => acc + getCourseProgressPercent(c.id), 0);
    return Math.round(sum / enrolledCourses.length);
  }, [enrolledCourses, getCourseProgressPercent]);

  const days: Array<'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun'> = [
    'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun',
  ];
  const maxMin = Math.max(studyPlanner.dailyGoalMinutes, ...days.map((d) => studyPlanner.weeklyMinutes[d] || 0), 60);

  const achievements = [
    {
      title: 'First Lesson Complete',
      unlocked: totalCompletedLessons >= 1,
      desc: 'Completed at least 1 lesson',
    },
    {
      title: '7-Day Streak Flame',
      unlocked: studyPlanner.streakDays >= 7,
      desc: 'Maintained a 7-day learning streak',
    },
    {
      title: 'Certified Graduate',
      unlocked: certificates.length >= 1,
      desc: 'Earned a verified PDF/PNG certificate',
    },
    {
      title: 'Multi-Track Explorer',
      unlocked: enrolledCourses.length >= 3,
      desc: 'Enrolled in 3 or more courses',
    },
  ];

  const recommendedCourses = useMemo(
    () => courses.filter((c) => !enrollments[c.id]).slice(0, 3),
    [courses, enrollments]
  );

  return (
    <div className="container page-shell" style={{ paddingBlock: '2.25rem' }}>
      {/* Welcome & Student Profile Header */}
      <div
        className="card-box"
        style={{
          background: 'linear-gradient(135deg, #19142f 0%, #2d1b5e 100%)',
          color: '#ffffff',
          borderColor: '#534685',
          marginBottom: '2rem',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1.25rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: 'var(--brand-gradient)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.4rem',
              fontWeight: 800,
              flexShrink: 0,
            }}
          >
            {currentUser?.avatarInitials || 'GL'}
          </div>
          <div>
            <span className="badge badge-a11y" style={{ marginBottom: '0.35rem' }}>
              Plan: {subscription.planId.toUpperCase()}
            </span>
            <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.7rem' }}>
              Welcome back, {currentUser?.name || 'Guest Learner'}
            </h1>
            <p style={{ margin: '0.2rem 0 0', color: '#c5b9dc', fontSize: '0.9rem' }}>
              {currentUser?.role || 'Sign in to sync your courses, streaks, and certificates'}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          <Link to="/planner" className="btn btn-secondary">
            <Calendar size={16} aria-hidden="true" />
            Study Planner
          </Link>
          <Link to="/my-learning" className="btn btn-primary">
            <PlayCircle size={16} aria-hidden="true" />
            My Learning
          </Link>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid-4" style={{ marginBottom: '2rem' }}>
        {[
          { label: 'Enrolled Courses', value: enrolledCourses.length, sub: `${inProgressCourses.length} in progress`, icon: <BookOpen size={19} color="#9d55ff" /> },
          { label: 'Completed Courses', value: completedCourses.length, sub: `${avgCompletion}% avg completion`, icon: <CheckCircle2 size={19} color="#4ade80" /> },
          { label: 'Learning Hours', value: `${totalLearningHours}h`, sub: `${totalCompletedLessons} lessons done`, icon: <Clock size={19} color="#38bdf8" /> },
          { label: 'Learning Streak', value: `${studyPlanner.streakDays} Days`, sub: `Goal: ${studyPlanner.dailyGoalMinutes} min/day`, icon: <Flame size={19} color="#fbbf24" /> },
        ].map((card) => (
          <div key={card.label} className="card-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
              <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-muted)' }}>{card.label}</span>
              <span aria-hidden="true">{card.icon}</span>
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{card.value}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>{card.sub}</div>
          </div>
        ))}
      </div>

      {/* Weekly Activity Chart + Goals & Motivation */}
      <div className="grid-2" style={{ marginBottom: '2.25rem' }}>
        <section className="card-box" aria-labelledby="weekly-chart-heading">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2 id="weekly-chart-heading" style={{ margin: 0, fontSize: '1.15rem' }}>
              Weekly Learning Activity (Minutes)
            </h2>
            <span className="badge badge-brand">
              <Target size={12} aria-hidden="true" /> Goal: {studyPlanner.dailyGoalMinutes}m/day
            </span>
          </div>

          <div
            role="img"
            aria-label={`Weekly learning minutes chart: ${days.map((d) => `${d} ${studyPlanner.weeklyMinutes[d] || 0} minutes`).join(', ')}`}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: '0.65rem',
              alignItems: 'end',
              height: 170,
              paddingTop: '1rem',
            }}
          >
            {days.map((day) => {
              const mins = studyPlanner.weeklyMinutes[day] || 0;
              const hPct = Math.max(8, Math.round((mins / maxMin) * 100));
              const metGoal = mins >= studyPlanner.dailyGoalMinutes;
              return (
                <div key={day} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem', height: '100%', justifyContent: 'flex-end' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)' }}>{mins}m</span>
                  <div
                    style={{
                      width: '100%',
                      maxWidth: 36,
                      height: `${hPct}%`,
                      borderRadius: '6px 6px 2px 2px',
                      background: metGoal ? '#22c55e' : 'var(--brand-gradient)',
                    }}
                  />
                  <span style={{ fontSize: '0.78rem', fontWeight: 700 }}>{day}</span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="card-box" aria-labelledby="achievements-heading">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2 id="achievements-heading" style={{ margin: 0, fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Trophy size={19} color="#fbbf24" aria-hidden="true" />
              Achievement Badges &amp; Milestones
            </h2>
            <Link to="/certificates" style={{ fontSize: '0.84rem', color: 'var(--brand-vibrant)', fontWeight: 700 }}>
              Certificates ({certificates.length}) →
            </Link>
          </div>

          <div className="grid-2" style={{ gap: '0.75rem' }}>
            {achievements.map((badge) => (
              <div
                key={badge.title}
                style={{
                  padding: '0.75rem',
                  borderRadius: '8px',
                  border: badge.unlocked ? '1px solid #22c55e' : '1px solid var(--border-subtle)',
                  background: badge.unlocked ? 'var(--bg-success-soft)' : 'var(--bg-subtle)',
                  opacity: badge.unlocked ? 1 : 0.72,
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.86rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Sparkles size={14} color={badge.unlocked ? '#4ade80' : 'var(--text-muted)'} aria-hidden="true" />
                  {badge.title}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>{badge.desc}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Recent Activity & Certificates */}
      <div className="grid-2" style={{ marginBottom: '2.5rem' }}>
        <section className="card-box" aria-labelledby="recent-activity-heading">
          <h2 id="recent-activity-heading" style={{ margin: '0 0 0.9rem', fontSize: '1.15rem' }}>
            Recent Course Progress
          </h2>
          {enrolledCourses.length === 0 ? (
            <p style={{ margin: 0, color: 'var(--text-muted)' }}>
              No active enrollments yet. Explore courses below to start!
            </p>
          ) : (
            <div style={{ display: 'grid', gap: '0.8rem' }}>
              {enrolledCourses.map((c) => {
                const pct = getCourseProgressPercent(c.id);
                return (
                  <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', paddingBottom: '0.7rem', borderBottom: '1px solid var(--border-subtle)' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{c.title}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{pct}% completed</div>
                    </div>
                    <Link to={`/learn/${c.slug}`} className="btn btn-primary btn-sm">
                      Open
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="card-box" aria-labelledby="dash-certs-heading">
          <h2 id="dash-certs-heading" style={{ margin: '0 0 0.9rem', fontSize: '1.15rem' }}>
            Earned Certificates ({certificates.length})
          </h2>
          {certificates.length === 0 ? (
            <p style={{ margin: 0, color: 'var(--text-muted)' }}>
              Complete 100% of any course to generate your printable PDF certificate.
            </p>
          ) : (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {certificates.map((cert) => (
                <div key={cert.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', padding: '0.65rem', background: 'var(--bg-subtle)', borderRadius: '8px' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{cert.courseTitle}</div>
                    <code style={{ fontSize: '0.76rem', color: 'var(--brand-vibrant)' }}>{cert.verificationCode}</code>
                  </div>
                  <Link to={`/certificates/${cert.id}`} className="btn btn-success btn-sm">
                    <Award size={14} aria-hidden="true" /> View PDF
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Recommended Courses */}
      <section aria-labelledby="dash-recommended-heading">
        <h2 id="dash-recommended-heading" style={{ margin: '0 0 1rem', fontSize: '1.35rem', fontFamily: 'var(--font-display)' }}>
          Recommended For You
        </h2>
        <div className="courses-grid">
          {recommendedCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </div>
  );
};
