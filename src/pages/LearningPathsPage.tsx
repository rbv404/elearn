import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, GraduationCap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LEARNING_PATHS } from '../data/plansAndPaths';

export const LearningPathsPage: React.FC = () => {
  const { courses, isEnrolled, getCourseProgressPercent } = useApp();

  return (
    <div className="container page-shell" style={{ paddingBlock: '2.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <span className="badge badge-brand" style={{ marginBottom: '0.6rem' }}>
          <GraduationCap size={13} aria-hidden="true" />
          Career Roadmaps
        </span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', margin: '0 0 0.4rem' }}>
          Structured Learning Paths
        </h1>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>
          Follow curated step-by-step course sequences designed for industry career outcomes.
        </p>
      </div>

      <div className="grid-2">
        {LEARNING_PATHS.map((path) => {
          const pathCourses = path.courseIds
            .map((id) => courses.find((c) => c.id === id))
            .filter(Boolean);

          return (
            <article key={path.id} className="card-box" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: 0, overflow: 'hidden' }}>
              {pathCourses[0] && (
                <div style={{ aspectRatio: '16 / 9', maxHeight: 165, overflow: 'hidden', background: 'var(--bg-subtle)' }}>
                  <img
                    src={pathCourses[0].thumbnailUrl}
                    alt={`${path.title} track`}
                    loading="lazy"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/images/fallback-course.jpg';
                    }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              )}
              <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.9rem', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="badge badge-a11y">{path.targetRole}</span>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Clock size={14} aria-hidden="true" /> ~{path.estimatedWeeks} weeks
                  </span>
                </div>

                <div>
                  <h2 style={{ margin: '0 0 0.35rem', fontSize: '1.22rem', fontFamily: 'var(--font-display)' }}>
                    {path.title}
                  </h2>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{path.description}</p>
                </div>

                <ol style={{ margin: 0, paddingLeft: '1.25rem', display: 'grid', gap: '0.5rem' }}>
                  {pathCourses.map((c) => {
                    if (!c) return null;
                    const enrolled = isEnrolled(c.id);
                    const pct = getCourseProgressPercent(c.id);
                    return (
                      <li key={c.id} style={{ fontSize: '0.86rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                          <Link to={`/course/${c.slug}`} style={{ fontWeight: 700, color: 'var(--brand-primary)' }}>
                            {c.title}
                          </Link>
                          {enrolled && <span className="badge badge-neutral">{pct}%</span>}
                        </div>
                      </li>
                    );
                  })}
                </ol>

                {pathCourses[0] && (
                  <Link
                    to={`/course/${pathCourses[0]!.slug}`}
                    className="btn btn-primary btn-sm"
                    style={{ alignSelf: 'flex-start', marginTop: 'auto' }}
                  >
                    Start Step 1
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
