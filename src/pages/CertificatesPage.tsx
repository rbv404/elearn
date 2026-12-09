import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Lock, PlayCircle, Search, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getAllLessonsForCourse } from '../data/courses';
import { Certificate } from '../types/lms';

export const CertificatesPage: React.FC = () => {
  const {
    courses,
    currentUser,
    enrollments,
    certificates,
    getCourseProgressPercent,
    verifyCertificateCode,
  } = useApp();

  const [lookupCode, setLookupCode] = useState('');
  const [lookupAttempted, setLookupAttempted] = useState(false);
  const [verifiedResult, setVerifiedResult] = useState<Certificate | undefined>(undefined);

  const enrolledInProgress = courses.filter(
    (c) => enrollments[c.id] && getCourseProgressPercent(c.id) < 100
  );

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLookupAttempted(true);
    setVerifiedResult(verifyCertificateCode(lookupCode));
  };

  return (
    <div className="container page-shell" style={{ paddingBlock: '2.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', margin: '0 0 0.4rem' }}>
          Certificates &amp; Credential Verification
        </h1>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>
          Complete 100% of any enrolled course to earn an official certificate issued to <strong>{currentUser?.name || 'your learner profile'}</strong>.
        </p>
      </div>

      {/* Earned Certificates */}
      <section aria-labelledby="earned-certs-heading" style={{ marginBottom: '2.75rem' }}>
        <h2 id="earned-certs-heading" style={{ fontSize: '1.35rem', fontFamily: 'var(--font-display)', margin: '0 0 1rem' }}>
          Earned Certificates ({certificates.length})
        </h2>

        {certificates.length === 0 ? (
          <div className="card-box" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
            <Award size={38} color="var(--brand-primary)" style={{ margin: '0 auto 0.75rem' }} aria-hidden="true" />
            <h3 style={{ margin: '0 0 0.45rem' }}>No certificates unlocked yet</h3>
            <p style={{ margin: '0 0 1.25rem', color: 'var(--text-muted)' }}>
              Finish all lessons in an enrolled course to automatically unlock your printable &amp; downloadable PNG certificate.
            </p>
            <Link to="/my-learning" className="btn btn-primary">
              Go to My Learning
            </Link>
          </div>
        ) : (
          <div className="grid-2">
            {certificates.map((cert) => (
              <article
                key={cert.id}
                className="card-box"
                style={{
                  borderLeft: '5px solid var(--brand-primary)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.8rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="badge badge-a11y">
                    <CheckCircle2 size={13} aria-hidden="true" />
                    Verified Credential
                  </span>
                  <code style={{ fontSize: '0.82rem', fontWeight: 700 }}>{cert.verificationCode}</code>
                </div>

                <div>
                  <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.15rem', fontFamily: 'var(--font-display)' }}>
                    {cert.courseTitle}
                  </h3>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                    Awarded to <strong>{cert.studentName}</strong> • Issued{' '}
                    {new Date(cert.issuedAt).toLocaleDateString()}
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: 'auto' }}>
                  <Link to={`/certificates/${cert.id}`} className="btn btn-primary btn-sm">
                    <Award size={15} aria-hidden="true" />
                    Open &amp; Download Certificate
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* In Progress Towards Certificate */}
      {enrolledInProgress.length > 0 && (
        <section aria-labelledby="progress-certs-heading" style={{ marginBottom: '2.75rem' }}>
          <h2 id="progress-certs-heading" style={{ fontSize: '1.35rem', fontFamily: 'var(--font-display)', margin: '0 0 1rem' }}>
            In Progress — Unlock Next
          </h2>
          <div className="grid-2">
            {enrolledInProgress.map((course) => {
              const pct = getCourseProgressPercent(course.id);
              const totalLessons = getAllLessonsForCourse(course).length;
              const completed = enrollments[course.id]?.completedLessonIds.length || 0;
              const remaining = totalLessons - completed;

              return (
                <div key={course.id} className="card-box">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                    <span className="badge badge-neutral">
                      <Lock size={12} aria-hidden="true" />
                      {remaining} {remaining === 1 ? 'lesson' : 'lessons'} remaining
                    </span>
                    <span style={{ fontWeight: 800, fontSize: '0.88rem' }}>{pct}%</span>
                  </div>
                  <h3 style={{ margin: '0 0 0.65rem', fontSize: '1.05rem' }}>{course.title}</h3>
                  <div className="progress-track" style={{ marginBottom: '0.85rem' }}>
                    <div className="progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <Link to={`/learn/${course.slug}`} className="btn btn-outline-brand btn-sm">
                    <PlayCircle size={15} aria-hidden="true" />
                    Continue Course
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Certificate Verification Lookup */}
      <section className="card-box" aria-labelledby="verify-heading">
        <h2 id="verify-heading" style={{ margin: '0 0 0.4rem', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShieldCheck size={22} color="var(--brand-primary)" aria-hidden="true" />
          Verify a LearnAble Certificate
        </h2>
        <p style={{ margin: '0 0 1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Enter a certificate verification code (for example, <code>LA-2026-A11Y-4910</code>) to confirm credential authenticity.
        </p>

        <form onSubmit={handleVerifySubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', maxWidth: 560 }}>
          <div style={{ position: 'relative', flex: '1 1 240px' }}>
            <Search
              size={16}
              style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
              aria-hidden="true"
            />
            <input
              type="text"
              value={lookupCode}
              onChange={(e) => setLookupCode(e.target.value)}
              placeholder="Enter verification code (e.g. LA-2026-A11Y-4910)"
              aria-label="Certificate verification code"
              style={{
                width: '100%',
                height: 44,
                padding: '0 0.9rem 0 2.4rem',
                borderRadius: '6px',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-subtle)',
              }}
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Verify Credential
          </button>
        </form>

        {lookupAttempted && (
          <div
            role="status"
            style={{
              marginTop: '1rem',
              padding: '0.9rem 1rem',
              borderRadius: '8px',
              background: verifiedResult ? 'var(--bg-success-soft)' : 'var(--bg-warning-soft)',
            }}
          >
            {verifiedResult ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
                <div>
                  <strong>Valid Certificate Found:</strong> {verifiedResult.studentName} completed{' '}
                  <strong>{verifiedResult.courseTitle}</strong> on{' '}
                  {new Date(verifiedResult.issuedAt).toLocaleDateString()}.
                </div>
                <Link to={`/certificates/${verifiedResult.id}`} className="btn btn-sm btn-success">
                  View Certificate
                </Link>
              </div>
            ) : (
              <div>
                No certificate matched code <code>{lookupCode || '(empty)'}</code>. Check the code spelling and try again.
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
