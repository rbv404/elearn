import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Accessibility, BookOpen, ShieldAlert, ShieldCheck, Trash2, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FeedbackReport, UserRoleType } from '../types/lms';

export const AdminDashboardPage: React.FC = () => {
  const {
    currentUser,
    users,
    allCoursesIncludingDrafts,
    categories,
    feedbackReports,
    totalEnrollmentsCount,
    subscription,
    switchUser,
    adminUpdateUserRole,
    adminToggleUserStatus,
    adminAddCategory,
    adminDeleteCategory,
    adminUpdateFeedbackStatus,
    toggleCoursePublished,
  } = useApp();

  const [newCategory, setNewCategory] = useState('');

  if (currentUser?.roleType !== 'admin') {
    const demoAdmin = users.find((u) => u.roleType === 'admin');
    return (
      <div className="container page-shell" style={{ paddingBlock: '4rem', maxWidth: 680 }}>
        <div className="card-box" style={{ textAlign: 'center', padding: '2.5rem 1.75rem', borderColor: '#f87171' }}>
          <ShieldAlert size={44} color="#f87171" style={{ margin: '0 auto 0.85rem' }} aria-hidden="true" />
          <h1 style={{ margin: '0 0 0.5rem' }}>403 — Administrator Access Denied</h1>
          <p style={{ margin: '0 0 1.5rem', color: 'var(--text-secondary)' }}>
            This Admin Console is strictly protected by role-based access control. Your active account ({currentUser?.name || 'Guest'} • {currentUser?.roleType || 'unauthenticated'}) does not hold administrator privileges.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            {demoAdmin && (
              <button type="button" className="btn btn-primary" onClick={() => switchUser(demoAdmin.id)}>
                Demo Switch to Admin ({demoAdmin.name})
              </button>
            )}
            <Link to="/" className="btn btn-secondary">
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const totalStudents = users.filter((u) => u.roleType === 'student').length;
  const totalInstructors = users.filter((u) => u.roleType === 'instructor').length;

  const handleAddCat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory.trim()) return;
    adminAddCategory(newCategory);
    setNewCategory('');
  };

  return (
    <div className="container page-shell" style={{ paddingBlock: '2.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <span className="badge badge-a11y" style={{ marginBottom: '0.6rem' }}>
          <ShieldCheck size={13} aria-hidden="true" />
          Role-Verified Admin Console ({currentUser.name})
        </span>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', margin: '0 0 0.4rem' }}>
          Platform Administration &amp; Accessibility Governance
        </h1>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>
          Manage users, courses, categories, subscription stats, feedback, and reported accessibility issues.
        </p>
      </div>

      {/* KPI Metrics */}
      <div className="grid-4" style={{ marginBottom: '2rem' }}>
        {[
          { label: 'Total Students', value: totalStudents, icon: <Users size={18} color="#38bdf8" /> },
          { label: 'Total Instructors', value: totalInstructors, icon: <BookOpen size={18} color="var(--brand-primary)" /> },
          { label: 'Total Courses', value: allCoursesIncludingDrafts.length, icon: <BookOpen size={18} color="#4ade80" /> },
          { label: 'Total Enrollments', value: totalEnrollmentsCount, icon: <Accessibility size={18} color="#fbbf24" /> },
        ].map((stat) => (
          <div key={stat.label} className="card-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 700 }}>
              <span>{stat.label}</span>
              <span aria-hidden="true">{stat.icon}</span>
            </div>
            <div style={{ fontSize: '1.85rem', fontWeight: 800, marginTop: '0.35rem' }}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Subscription Stat Banner */}
      <div className="card-box" style={{ marginBottom: '2rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem' }}>
        <div>
          <strong>Subscription Overview (Demo Metrics):</strong> Active Plan Distribution across Free, Student Plus, Premium, and Institution tiers.
        </div>
        <span className="badge badge-brand">Current Admin Session Plan: {subscription.planId.toUpperCase()}</span>
      </div>

      {/* Manage Users & Categories */}
      <div className="grid-2" style={{ marginBottom: '2rem', alignItems: 'start' }}>
        <section className="card-box" aria-labelledby="admin-users-heading">
          <h2 id="admin-users-heading" style={{ margin: '0 0 1rem', fontSize: '1.2rem' }}>
            Manage Users ({users.length})
          </h2>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {users.map((u) => (
              <div
                key={u.id}
                style={{
                  padding: '0.8rem',
                  borderRadius: '8px',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.6rem',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{u.name}</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    {u.email} • <strong>{u.status}</strong>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                  <select
                    value={u.roleType}
                    aria-label={`Role for ${u.name}`}
                    onChange={(e) => adminUpdateUserRole(u.id, e.target.value as UserRoleType)}
                    className="field-select"
                    style={{ width: 'auto', padding: '0.35rem 0.6rem', fontSize: '0.82rem' }}
                  >
                    <option value="student">student</option>
                    <option value="instructor">instructor</option>
                    <option value="admin">admin</option>
                  </select>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={u.id === currentUser.id}
                    onClick={() => adminToggleUserStatus(u.id)}
                  >
                    {u.status === 'active' ? 'Suspend' : 'Activate'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card-box" aria-labelledby="admin-categories-heading">
          <h2 id="admin-categories-heading" style={{ margin: '0 0 1rem', fontSize: '1.2rem' }}>
            Manage Categories ({categories.length})
          </h2>
          <form onSubmit={handleAddCat} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
            <input
              type="text"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="New category name..."
              aria-label="New category name"
              className="field-input"
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              Add
            </button>
          </form>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {categories.map((cat) => (
              <span
                key={cat}
                className="badge badge-neutral"
                style={{ padding: '0.35rem 0.6rem', gap: '0.45rem' }}
              >
                {cat}
                <button
                  type="button"
                  onClick={() => adminDeleteCategory(cat)}
                  aria-label={`Remove category ${cat}`}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'inline-flex' }}
                >
                  <Trash2 size={12} />
                </button>
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* Feedback & Reported Accessibility Issues */}
      <section className="card-box" style={{ marginBottom: '2rem' }} aria-labelledby="admin-feedback-heading">
        <h2 id="admin-feedback-heading" style={{ margin: '0 0 1rem', fontSize: '1.2rem' }}>
          Review Feedback &amp; Reported Accessibility Issues ({feedbackReports.length})
        </h2>

        <div style={{ display: 'grid', gap: '0.8rem' }}>
          {feedbackReports.map((fb) => (
            <div
              key={fb.id}
              style={{
                padding: '0.9rem',
                borderRadius: '8px',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.85rem',
              }}
            >
              <div style={{ flex: '1 1 300px' }}>
                <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center', marginBottom: '0.3rem' }}>
                  <span className={`badge ${fb.category === 'accessibility-issue' ? 'badge-bestseller' : 'badge-brand'}`}>
                    {fb.category}
                  </span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>By {fb.authorName}</span>
                </div>
                <div style={{ fontWeight: 700 }}>{fb.title}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{fb.description}</div>
              </div>

              <select
                value={fb.status}
                aria-label={`Resolution status for ${fb.title}`}
                onChange={(e) => adminUpdateFeedbackStatus(fb.id, e.target.value as FeedbackReport['status'])}
                className="field-select"
                style={{ width: 'auto' }}
              >
                <option value="open">Open</option>
                <option value="in-review">In Review</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
          ))}
        </div>
      </section>

      {/* Course Moderation */}
      <section className="card-box" aria-labelledby="admin-courses-heading">
        <h2 id="admin-courses-heading" style={{ margin: '0 0 1rem', fontSize: '1.2rem' }}>
          Course Moderation ({allCoursesIncludingDrafts.length})
        </h2>
        <div className="grid-2">
          {allCoursesIncludingDrafts.map((c) => (
            <div
              key={c.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.7rem 0.9rem',
                borderRadius: '8px',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-subtle)',
                gap: '0.6rem',
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{c.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {c.instructor.name} • {c.isPublished !== false ? 'Published' : 'Unpublished'}
                </div>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => toggleCoursePublished(c.id)}
              >
                {c.isPublished !== false ? 'Unpublish' : 'Publish'}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
