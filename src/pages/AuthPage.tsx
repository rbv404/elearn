import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Accessibility,
  Award,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Globe,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { useApp } from '../context/AppContext';

function computePasswordStrength(pw: string): { label: string; color: string; score: number } {
  if (!pw) return { label: 'Enter password', color: 'var(--text-muted)', score: 0 };
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw)) score += 1;
  if (/[0-9]/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  if (score <= 1) return { label: 'Weak', color: 'var(--text-danger)', score: 25 };
  if (score === 2) return { label: 'Fair', color: 'var(--text-warning)', score: 50 };
  if (score === 3) return { label: 'Good', color: '#38bdf8', score: 75 };
  return { label: 'Strong', color: 'var(--text-success)', score: 100 };
}

export const AuthPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') === 'signup' ? 'signup' : 'signin';

  const {
    currentUser,
    isAuthenticated,
    rememberedEmail,
    users,
    loginWithCredentials,
    signUpUser,
    recoverPassword,
    switchUser,
    logout,
  } = useApp();
  const { settings, updateSetting } = useAccessibility();

  const [mode, setMode] = useState<'signin' | 'signup' | 'forgot'>(initialMode);
  const [simplifiedLogin, setSimplifiedLogin] = useState(false);

  // Sign In fields
  const [email, setEmail] = useState(rememberedEmail || 'alex.rivera@learnable.edu');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showSignInPw, setShowSignInPw] = useState(false);

  // Sign Up fields
  const [fullName, setFullName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showSignUpPw, setShowSignUpPw] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [prefScreenReader, setPrefScreenReader] = useState(false);
  const [prefLargeText, setPrefLargeText] = useState(false);
  const [prefHighContrast, setPrefHighContrast] = useState(false);
  const [prefDyslexia, setPrefDyslexia] = useState(false);

  // Forgot Password fields
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotNewPw, setForgotNewPw] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const pwStrength = useMemo(() => computePasswordStrength(signUpPassword), [signUpPassword]);

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    if (!email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setErrorMsg('Please enter your password.');
      return;
    }
    const res = loginWithCredentials(email, password, rememberMe);
    if (!res.ok) {
      setErrorMsg(res.error || 'Sign in failed.');
      return;
    }
    setSuccessMsg('Signed in! Redirecting to your Student Dashboard...');
    navigate('/dashboard');
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    if (!fullName.trim()) {
      setErrorMsg('Full Name is required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signUpEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (signUpPassword.length < 8) {
      setErrorMsg('Password must be at least 8 characters long.');
      return;
    }
    if (signUpPassword !== confirmPassword) {
      setErrorMsg('Password and Confirm Password do not match.');
      return;
    }
    if (!acceptedTerms) {
      setErrorMsg('Please accept the Terms and Conditions to create an account.');
      return;
    }

    const res = signUpUser({
      name: fullName,
      email: signUpEmail,
      password: signUpPassword,
    });
    if (!res.ok) {
      setErrorMsg(res.error || 'Registration failed.');
      return;
    }

    if (prefScreenReader) updateSetting('enhancedFocus', true);
    if (prefLargeText) updateSetting('fontScale', 130);
    if (prefHighContrast) updateSetting('theme', 'high-contrast');
    if (prefDyslexia) updateSetting('dyslexiaFont', true);

    navigate('/dashboard');
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    const res = recoverPassword(forgotEmail, forgotNewPw);
    if (!res.ok) {
      setErrorMsg(res.error || 'Unable to reset password.');
      return;
    }
    setSuccessMsg('Password reset complete. You can now sign in with your new password.');
    setEmail(forgotEmail);
    setPassword('');
    setMode('signin');
  };

  return (
    <div className="auth-split-shell">
      {/* LEFT SECTION — Real Student Photography Split-Screen Showcase */}
      <section className="auth-left-panel" aria-label="LearnAble platform highlights">
        {!settings.lowBandwidthMode && (
          <img
            src="/images/auth-student.jpg"
            alt="Students learning software development together at a workstation"
            className="auth-left-photo"
          />
        )}
        <div className="auth-left-scrim" aria-hidden="true" />

        <div style={{ position: 'relative', zIndex: 2 }}>
          <Link to="/" className="brand-logo" style={{ color: '#ffffff', marginBottom: '2.25rem' }}>
            <span className="brand-mark" aria-hidden="true">L</span>
            <span>LearnAble</span>
          </Link>

          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.95rem, 3.2vw, 2.65rem)',
              margin: '0 0 0.65rem',
              lineHeight: 1.15,
              color: '#ffffff',
            }}
          >
            Learn Without Limits
          </h1>
          <p style={{ fontSize: '1.05rem', color: '#d1d7dc', margin: '0 0 2rem', maxWidth: 450, lineHeight: 1.55 }}>
            Quality education should be accessible to everyone—engineered with WCAG 2.2 AA readability, curated lectures, and verified credentials.
          </p>

          {/* 5 Highlighted Pillars */}
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'grid',
              gap: '0.75rem',
              fontSize: '0.94rem',
            }}
          >
            {[
              { icon: <BookOpen size={17} color="#f3ca8c" />, text: '1. Expert-Led Courses' },
              { icon: <Accessibility size={17} color="#4ade80" />, text: '2. Fully Accessible Learning' },
              { icon: <Award size={17} color="#f3ca8c" />, text: '3. Certificates on Completion' },
              { icon: <Layers size={17} color="#7dd3fc" />, text: '4. Multiple Learning Formats' },
              { icon: <Globe size={17} color="#c084fc" />, text: '5. Learn Anytime, Anywhere' },
            ].map((item) => (
              <li key={item.text} style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', fontWeight: 600, color: '#f7f9fa' }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '4px',
                    background: 'rgba(255, 255, 255, 0.12)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {item.icon}
                </span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div style={{ position: 'relative', zIndex: 2, marginTop: '2rem', fontSize: '0.82rem', color: '#d1d7dc' }}>
          <ShieldCheck size={15} style={{ display: 'inline', marginRight: 5 }} aria-hidden="true" />
          WCAG 2.2 AA Accessible Authentication • Persistent Local Demo Storage
        </div>
      </section>

      {/* RIGHT SECTION — Unique Auth Card */}
      <section className="auth-right-panel" aria-label="Authentication form">
        <div
          className="auth-card"
          style={
            simplifiedLogin
              ? { maxWidth: 540, padding: '2.25rem', fontSize: '1.08rem' }
              : undefined
          }
        >
          {/* Accessibility-Friendly Simplified Login Toggle */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '1rem',
              paddingBottom: '0.85rem',
              borderBottom: '1px solid var(--border-subtle)',
            }}
          >
            <span className="badge badge-a11y">
              <Accessibility size={12} aria-hidden="true" />
              Accessible Auth
            </span>
            <button
              type="button"
              className={`btn btn-sm ${simplifiedLogin ? 'btn-primary' : 'btn-ghost'}`}
              aria-pressed={simplifiedLogin}
              onClick={() => setSimplifiedLogin((prev) => !prev)}
            >
              {simplifiedLogin ? 'Simplified View: ON' : 'Simplified Accessible View'}
            </button>
          </div>

          {/* Active Session Notice if Logged In */}
          {isAuthenticated && currentUser && (
            <div
              style={{
                background: 'var(--bg-accent-soft)',
                border: '1px solid var(--brand-primary)',
                borderRadius: '10px',
                padding: '0.85rem 1rem',
                marginBottom: '1.15rem',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.65rem',
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                  Signed in as {currentUser.name} ({currentUser.roleType})
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{currentUser.email}</div>
              </div>
              <div style={{ display: 'flex', gap: '0.45rem' }}>
                <Link to="/dashboard" className="btn btn-primary btn-sm">
                  Dashboard
                </Link>
                <button type="button" className="btn btn-secondary btn-sm" onClick={logout}>
                  Logout
                </button>
              </div>
            </div>
          )}

          {/* Mode Tabs */}
          <div className="tabs-bar" role="tablist" aria-label="Authentication mode" style={{ marginBottom: '1.25rem' }}>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signin'}
              className="tab-btn"
              onClick={() => {
                setMode('signin');
                setErrorMsg('');
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              className="tab-btn"
              onClick={() => {
                setMode('signup');
                setErrorMsg('');
              }}
            >
              Sign Up
            </button>
          </div>

          {errorMsg && (
            <div
              role="alert"
              style={{
                background: 'var(--bg-danger-soft)',
                color: 'var(--text-danger)',
                padding: '0.75rem 0.9rem',
                borderRadius: '8px',
                marginBottom: '1rem',
                fontWeight: 600,
                fontSize: '0.88rem',
              }}
            >
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div
              role="status"
              style={{
                background: 'var(--bg-success-soft)',
                color: 'var(--text-success)',
                padding: '0.75rem 0.9rem',
                borderRadius: '8px',
                marginBottom: '1rem',
                fontWeight: 600,
                fontSize: '0.88rem',
              }}
            >
              {successMsg}
            </div>
          )}

          {/* SIGN IN */}
          {mode === 'signin' && (
            <form onSubmit={handleSignInSubmit} style={{ display: 'grid', gap: '1rem' }} noValidate>
              <div>
                <h2 style={{ margin: '0 0 0.25rem', fontSize: '1.5rem', fontFamily: 'var(--font-display)' }}>
                  Welcome Back
                </h2>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  Sign in to continue your lessons, streaks, and certificates.
                </p>
              </div>

              <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.88rem', fontWeight: 700 }}>
                Email Address
                <input
                  type="email"
                  className="field-input"
                  style={simplifiedLogin ? { minHeight: 52, fontSize: '1.05rem' } : undefined}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </label>

              <div>
                <label htmlFor="signin-password" style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="signin-password"
                    type={showSignInPw ? 'text' : 'password'}
                    className="field-input"
                    style={
                      simplifiedLogin
                        ? { minHeight: 52, fontSize: '1.05rem', paddingRight: '3rem' }
                        : { paddingRight: '3rem' }
                    }
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={showSignInPw ? 'Hide password' : 'Show password'}
                    onClick={() => setShowSignInPw((p) => !p)}
                    style={{ position: 'absolute', right: 4, top: '50%', transform: 'translateY(-50%)', width: 34, height: 34 }}
                  >
                    {showSignInPw ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Remember Me</span>
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setForgotEmail(email);
                    setErrorMsg('');
                    setMode('forgot');
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--brand-vibrant)',
                    fontWeight: 700,
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  Forgot Password?
                </button>
              </div>

              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                <Lock size={17} aria-hidden="true" />
                Sign In
              </button>

              <div style={{ textAlign: 'center', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                New to LearnAble?{' '}
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--brand-vibrant)',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Create Account
                </button>
              </div>
            </form>
          )}

          {/* SIGN UP */}
          {mode === 'signup' && (
            <form onSubmit={handleSignUpSubmit} style={{ display: 'grid', gap: '0.9rem' }} noValidate>
              <div>
                <h2 style={{ margin: '0 0 0.2rem', fontSize: '1.45rem', fontFamily: 'var(--font-display)' }}>
                  Create Your LearnAble Account
                </h2>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Personalize your accessibility preferences right from registration.
                </p>
              </div>

              <label style={{ display: 'grid', gap: '0.3rem', fontSize: '0.86rem', fontWeight: 700 }}>
                Full Name
                <input
                  type="text"
                  className="field-input"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Priya Nair"
                  required
                />
              </label>

              <label style={{ display: 'grid', gap: '0.3rem', fontSize: '0.86rem', fontWeight: 700 }}>
                Email Address
                <input
                  type="email"
                  className="field-input"
                  value={signUpEmail}
                  onChange={(e) => setSignUpEmail(e.target.value)}
                  placeholder="priya@example.com"
                  required
                />
              </label>

              <div>
                <label htmlFor="signup-password" style={{ display: 'block', fontSize: '0.86rem', fontWeight: 700, marginBottom: '0.3rem' }}>
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="signup-password"
                    type={showSignUpPw ? 'text' : 'password'}
                    className="field-input"
                    style={{ paddingRight: '3rem' }}
                    value={signUpPassword}
                    onChange={(e) => setSignUpPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    required
                  />
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={showSignUpPw ? 'Hide signup password' : 'Show signup password'}
                    onClick={() => setShowSignUpPw((p) => !p)}
                    style={{ position: 'absolute', right: 4, top: '50%', transform: 'translateY(-50%)', width: 34, height: 34 }}
                  >
                    {showSignUpPw ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginTop: '0.35rem' }}>
                  <div className="progress-track" style={{ flex: 1, height: 6 }}>
                    <div
                      className="progress-fill"
                      style={{ width: `${pwStrength.score}%`, background: pwStrength.color }}
                    />
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: pwStrength.color }}>
                    {pwStrength.label}
                  </span>
                </div>
              </div>

              <label style={{ display: 'grid', gap: '0.3rem', fontSize: '0.86rem', fontWeight: 700 }}>
                Confirm Password
                <input
                  type={showSignUpPw ? 'text' : 'password'}
                  className="field-input"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  required
                />
              </label>

              {/* Optional Accessibility Preferences */}
              <fieldset
                style={{
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '8px',
                  padding: '0.75rem',
                  margin: 0,
                  background: 'var(--bg-subtle)',
                }}
              >
                <legend style={{ fontSize: '0.82rem', fontWeight: 700, paddingInline: '0.35rem' }}>
                  Optional Accessibility Preferences
                </legend>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.45rem', fontSize: '0.82rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
                    <input type="checkbox" checked={prefScreenReader} onChange={(e) => setPrefScreenReader(e.target.checked)} />
                    Screen Reader Support
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
                    <input type="checkbox" checked={prefLargeText} onChange={(e) => setPrefLargeText(e.target.checked)} />
                    Large Text
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
                    <input type="checkbox" checked={prefHighContrast} onChange={(e) => setPrefHighContrast(e.target.checked)} />
                    High Contrast
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
                    <input type="checkbox" checked={prefDyslexia} onChange={(e) => setPrefDyslexia(e.target.checked)} />
                    Dyslexia-Friendly Font
                  </label>
                </div>
              </fieldset>

              <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.82rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  style={{ marginTop: 3 }}
                />
                <span>
                  I agree to the <Link to="/terms" style={{ color: 'var(--brand-vibrant)', textDecoration: 'underline' }}>Terms and Conditions</Link> and <Link to="/privacy" style={{ color: 'var(--brand-vibrant)', textDecoration: 'underline' }}>Privacy Policy</Link>.
                </span>
              </label>

              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                <Sparkles size={17} aria-hidden="true" />
                Create Account
              </button>
            </form>
          )}

          {/* FORGOT PASSWORD */}
          {mode === 'forgot' && (
            <form onSubmit={handleForgotSubmit} style={{ display: 'grid', gap: '1rem' }}>
              <div>
                <h2 style={{ margin: '0 0 0.25rem', fontSize: '1.35rem' }}>Reset Your Password</h2>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Enter your registered LearnAble email and choose a new password.
                </p>
              </div>
              <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.86rem', fontWeight: 700 }}>
                Account Email
                <input
                  type="email"
                  className="field-input"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  required
                />
              </label>
              <label style={{ display: 'grid', gap: '0.35rem', fontSize: '0.86rem', fontWeight: 700 }}>
                New Password (8+ characters)
                <input
                  type="password"
                  className="field-input"
                  value={forgotNewPw}
                  onChange={(e) => setForgotNewPw(e.target.value)}
                  required
                />
              </label>
              <div style={{ display: 'flex', gap: '0.6rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  Update Password
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => setMode('signin')}>
                  Back
                </button>
              </div>
            </form>
          )}

          {/* Persistent Demo Quick-Switch Accounts */}
          <div
            style={{
              marginTop: '1.5rem',
              paddingTop: '1.15rem',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.55rem', textTransform: 'uppercase' }}>
              Demo Role Accounts (1-Click Sign-In)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.45rem' }}>
              {users.map((u) => {
                const active = currentUser?.id === u.id;
                return (
                  <button
                    key={u.id}
                    type="button"
                    className={`btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ justifyContent: 'space-between', fontSize: '0.78rem', paddingInline: '0.6rem' }}
                    onClick={() => switchUser(u.id)}
                  >
                    <span>
                      {u.name.split(' ')[0]} ({u.roleType})
                    </span>
                    {active ? <CheckCircle2 size={14} /> : <UserCheck size={14} />}
                  </button>
                );
              })}
            </div>
            <p style={{ margin: '0.65rem 0 0', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              Privacy note: Demo authentication stores profiles locally in browser storage; OAuth social providers are omitted until configured.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
