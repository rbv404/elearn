import React from 'react';
import { Link } from 'react-router-dom';
import { Accessibility, Award, Github, Globe, Linkedin, ShieldCheck, Youtube } from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';

export const Footer: React.FC = () => {
  const { openDrawer } = useAccessibility();

  return (
    <footer className="site-footer no-print">
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            paddingBottom: '2rem',
            borderBottom: '1px solid #322a54',
            marginBottom: '2rem',
          }}
        >
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.12rem' }}>
              LearnAble — Learn Without Limits
            </div>
            <div style={{ color: '#c5b9dc', fontSize: '0.9rem', marginTop: '0.25rem' }}>
              Accessible education engineered to WCAG 2.2 Level AA with curated YouTube lessons, transcripts, and verified certificates.
            </div>
          </div>
          <button type="button" className="btn btn-primary" onClick={openDrawer}>
            <Accessibility size={18} aria-hidden="true" />
            Accessibility Centre (Alt + A)
          </button>
        </div>

        <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
          <div>
            <div style={{ fontWeight: 700, marginBottom: '0.75rem' }}>LearnAble Platform</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.45rem', fontSize: '0.88rem', color: '#c5b9dc' }}>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/courses">Explore Courses</Link></li>
              <li><Link to="/pricing">Subscription Plans</Link></li>
              <li><Link to="/instructor">Become an Instructor</Link></li>
            </ul>
          </div>
          <div>
            <div style={{ fontWeight: 700, marginBottom: '0.75rem' }}>Learner Workspace</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.45rem', fontSize: '0.88rem', color: '#c5b9dc' }}>
              <li><Link to="/dashboard">Student Dashboard</Link></li>
              <li><Link to="/my-learning">My Learning</Link></li>
              <li><Link to="/certificates">Certificates &amp; Verification</Link></li>
              <li><Link to="/paths">Career Learning Paths</Link></li>
            </ul>
          </div>
          <div>
            <div style={{ fontWeight: 700, marginBottom: '0.75rem' }}>Support &amp; Trust</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.45rem', fontSize: '0.88rem', color: '#c5b9dc' }}>
              <li><Link to="/accessibility">Accessibility Statement</Link></li>
              <li><Link to="/help">Help and Support</Link></li>
              <li><Link to="/feedback">Contact Us &amp; Feedback</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms and Conditions</Link></li>
            </ul>
          </div>
          <div>
            <div style={{ fontWeight: 700, marginBottom: '0.75rem' }}>Connect &amp; Compliance</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.84rem', color: '#c5b9dc', marginBottom: '0.9rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={16} color="#4ade80" aria-hidden="true" />
                WCAG 2.2 AA Target Compliance
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Award size={16} color="#fbbf24" aria-hidden="true" />
                Printable &amp; PDF Certificates
              </span>
            </div>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="LearnAble on YouTube" className="icon-btn" style={{ border: '1px solid #322a54', color: '#ffffff' }}>
                <Youtube size={17} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="LearnAble on GitHub" className="icon-btn" style={{ border: '1px solid #322a54', color: '#ffffff' }}>
                <Github size={17} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LearnAble on LinkedIn" className="icon-btn" style={{ border: '1px solid #322a54', color: '#ffffff' }}>
                <Linkedin size={17} />
              </a>
              <Link to="/accessibility" aria-label="Global Accessibility Hub" className="icon-btn" style={{ border: '1px solid #322a54', color: '#ffffff' }}>
                <Globe size={17} />
              </Link>
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            fontSize: '0.84rem',
            color: '#a699c6',
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
            <span className="brand-mark" style={{ width: 28, height: 28, fontSize: '0.9rem' }} aria-hidden="true">
              L
            </span>
            <strong style={{ color: '#ffffff' }}>LearnAble – Learn Without Limits</strong>
            <span>© 2026 LearnAble Case Study 3</span>
          </div>
          <span>Dark-Mode First • Accessible Education Platform</span>
        </div>
      </div>
    </footer>
  );
};
