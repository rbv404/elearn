import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Award, BookOpen, LogOut, RotateCcw, Settings, Shield } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { useApp } from '../context/AppContext';

export const ProfileSettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    courses,
    currentUser,
    enrollments,
    certificates,
    subscription,
    getCourseProgressPercent,
    updateCurrentUserProfile,
    changePassword,
    logout,
    resetDemoWorkspace,
  } = useApp();
  const { settings, toggleDarkLightMode, openDrawer } = useAccessibility();

  const [name, setName] = useState(currentUser?.name || '');
  const [role, setRole] = useState(currentUser?.role || '');
  const [currPw, setCurrPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [pwMsg, setPwMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
      setRole(currentUser.role);
    }
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="container page-shell" style={{ paddingBlock: '4rem', textAlign: 'center' }}>
        <h1>Sign in to view Profile &amp; Settings</h1>
        <p style={{ color: 'var(--text-muted)' }}>Access your certificates, password settings, and accessibility preferences.</p>
        <Link to="/auth" className="btn btn-primary">Go to Login</Link>
      </div>
    );
  }

  const enrolledCount = Object.keys(enrollments).length;
  const completedCount = courses.filter((c) => enrollments[c.id] && getCourseProgressPercent(c.id) === 100).length;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUserProfile(name, role);
  };

  const handleChangePw = (e: React.FormEvent) => {
    e.preventDefault();
    const res = changePassword(currPw, newPw);
    if (!res.ok) {
      setPwMsg({ ok: false, text: res.error || 'Could not update password.' });
    } else {
      setPwMsg({ ok: true, text: 'Password updated successfully.' });
      setCurrPw('');
      setNewPw('');
    }
  };

  return (
    <div className="container page-shell" style={{ paddingBlock: '2.5rem' }}>
      {/* Profile Hero */}
      <div className="card-box" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.25rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              background: 'var(--brand-gradient)',
              color: '#ffffff',
              fontSize: '1.6rem',
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {currentUser.avatarInitials}
          </div>
          <div>
            <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.7rem' }}>{currentUser.name}</h1>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{currentUser.email} • {currentUser.role}</div>
            <div style={{ display: 'flex', gap: '0.45rem', marginTop: '0.4rem' }}>
              <span className="badge badge-brand" style={{ textTransform: 'capitalize' }}>{currentUser.roleType}</span>
              <span className="badge badge-a11y">Plan: {subscription.planId}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            logout();
            navigate('/auth');
          }}
        >
          <LogOut size={16} aria-hidden="true" />
          Logout
        </button>
      </div>

      {/* Stats */}
      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        <div className="card-box">
          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 700 }}><BookOpen size={14} style={{ display: 'inline', marginRight: 4 }} /> Enrolled Courses</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: '0.25rem' }}>{enrolledCount}</div>
        </div>
        <div className="card-box">
          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 700 }}><Settings size={14} style={{ display: 'inline', marginRight: 4 }} /> Completed Courses</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: '0.25rem' }}>{completedCount}</div>
        </div>
        <div className="card-box">
          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 700 }}><Award size={14} style={{ display: 'inline', marginRight: 4 }} /> Certificates</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: '0.25rem' }}>{certificates.length}</div>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Edit Profile */}
        <section className="card-box" aria-labelledby="edit-profile-heading">
          <h2 id="edit-profile-heading" style={{ margin: '0 0 1rem', fontSize: '1.2rem' }}>Edit Profile</h2>
          <form onSubmit={handleSaveProfile} style={{ display: 'grid', gap: '0.9rem' }}>
            <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.86rem', fontWeight: 700 }}>
              Full Name (Printed on Certificates)
              <input type="text" className="field-input" value={name} onChange={(e) => setName(e.target.value)} required />
            </label>
            <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.86rem', fontWeight: 700 }}>
              Headline / Role
              <input type="text" className="field-input" value={role} onChange={(e) => setRole(e.target.value)} />
            </label>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <button type="submit" className="btn btn-primary">Save Profile</button>
              <button type="button" className="btn btn-secondary" onClick={resetDemoWorkspace}>
                <RotateCcw size={15} aria-hidden="true" /> Reset Demo Data
              </button>
            </div>
          </form>
        </section>

        {/* Change Password */}
        <section className="card-box" aria-labelledby="change-pw-heading">
          <h2 id="change-pw-heading" style={{ margin: '0 0 1rem', fontSize: '1.2rem' }}>Change Password</h2>
          {pwMsg && (
            <div
              role="status"
              style={{
                padding: '0.65rem 0.85rem',
                borderRadius: '6px',
                marginBottom: '0.85rem',
                background: pwMsg.ok ? 'var(--bg-success-soft)' : 'var(--bg-danger-soft)',
                color: pwMsg.ok ? 'var(--text-success)' : 'var(--text-danger)',
                fontWeight: 600,
                fontSize: '0.85rem',
              }}
            >
              {pwMsg.text}
            </div>
          )}
          <form onSubmit={handleChangePw} style={{ display: 'grid', gap: '0.9rem' }}>
            <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.86rem', fontWeight: 700 }}>
              Current Password
              <input type="password" className="field-input" value={currPw} onChange={(e) => setCurrPw(e.target.value)} required />
            </label>
            <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.86rem', fontWeight: 700 }}>
              New Password (8+ characters)
              <input type="password" className="field-input" value={newPw} onChange={(e) => setNewPw(e.target.value)} required />
            </label>
            <button type="submit" className="btn btn-primary">Update Password</button>
          </form>
        </section>
      </div>

      {/* Theme & Accessibility Preferences */}
      <section className="card-box" style={{ marginTop: '1.5rem' }} aria-labelledby="profile-theme-heading">
        <h2 id="profile-theme-heading" style={{ margin: '0 0 0.5rem', fontSize: '1.2rem' }}>
          Theme &amp; Accessibility Preferences
        </h2>
        <p style={{ margin: '0 0 1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Active Theme: <strong style={{ textTransform: 'capitalize' }}>{settings.theme}</strong> • Font Scale: <strong>{settings.fontScale}%</strong> • Line Spacing: <strong>{settings.lineSpacing}</strong>
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <button type="button" className="btn btn-secondary" onClick={toggleDarkLightMode}>
            Toggle Dark / Light Mode
          </button>
          <button type="button" className="btn btn-primary" onClick={openDrawer}>
            Open Full Accessibility Centre
          </button>
          <Link to="/pricing" className="btn btn-outline-brand">
            Manage Subscription
          </Link>
          {currentUser.roleType === 'admin' && (
            <Link to="/admin" className="btn btn-secondary">
              <Shield size={15} aria-hidden="true" /> Open Admin Console
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};
