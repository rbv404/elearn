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
            borderBottom: '1px solid #3e4143',
            marginBottom: '2rem',
          }}
        >
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#ffffff' }}>
              LearnAble — Learn Without Limits
            </div>
            <div style={{ color: '#d1d7dc', fontSize: '0.88rem', marginTop: '0.25rem' }}>
              Accessible education engineered for WCAG 2.2 AA with curated video lessons, transcripts, and verified certificates.
            </div>
          </div>
          <button type="button" className="btn btn-primary" onClick={openDrawer}>
            <Accessibility size={17} aria-hidden="true" />
            Accessibility Centre (Alt + A)
          </button>
        </div>

        <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
          <div>
            <div style={{ fontWeight: 700, marginBottom: '0.75rem', color: '#ffffff' }}>LearnAble</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.45rem', fontSize: '0.86rem', color: '#d1d7dc' }}>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/courses">Explore Courses</Link></li>
              <li><Link to="/pricing">Subscription Plans</Link></li>
              <li><Link to="/instructor">Teach on LearnAble</Link></li>
            </ul>
          </div>
          <div>
            <div style={{ fontWeight: 700, marginBottom: '0.75rem', color: '#ffffff' }}>Learning Workspace</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.45rem', fontSize: '0.86rem', color: '#d1d7dc' }}>
              <li><Link to="/dashboard">Student Dashboard</Link></li>
              <li><Link to="/my-learning">My Learning</Link></li>
              <li><Link to="/certificates">Certificates &amp; Verification</Link></li>
              <li><Link to="/paths">Career Learning Paths</Link></li>
            </ul>
          </div>
          <div>
            <div style={{ fontWeight: 700, marginBottom: '0.75rem', color: '#ffffff' }}>Support &amp; Governance</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.45rem', fontSize: '0.86rem', color: '#d1d7dc' }}>
              <li><Link to="/accessibility">Accessibility Statement</Link></li>
              <li><Link to="/help">Help and Support</Link></li>
              <li><Link to="/feedback">Contact Us &amp; Feedback</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms and Conditions</Link></li>
            </ul>
          </div>
          <div>
            <div style={{ fontWeight: 700, marginBottom: '0.75rem', color: '#ffffff' }}>Standards &amp; Community</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.84rem', color: '#d1d7dc', marginBottom: '0.9rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={16} color="#4ade80" aria-hidden="true" />
                WCAG 2.2 AA Inclusive Design
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Award size={16} color="#f3ca8c" aria-hidden="true" />
                Printable &amp; PDF Certificates
              </span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="LearnAble on YouTube" className="icon-btn" style={{ border: '1px solid #3e4143', color: '#ffffff' }}>
                <Youtube size={16} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="LearnAble on GitHub" className="icon-btn" style={{ border: '1px solid #3e4143', color: '#ffffff' }}>
                <Github size={16} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LearnAble on LinkedIn" className="icon-btn" style={{ border: '1px solid #3e4143', color: '#ffffff' }}>
                <Linkedin size={16} />
              </a>
              <Link to="/accessibility" aria-label="Global Accessibility Hub" className="icon-btn" style={{ border: '1px solid #3e4143', color: '#ffffff' }}>
                <Globe size={16} />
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
            color: '#9da3a7',
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
            <span className="brand-mark" style={{ width: 26, height: 26, fontSize: '0.85rem' }} aria-hidden="true">
              L
            </span>
            <strong style={{ color: '#ffffff' }}>LearnAble</strong>
            <span>© 2026 LearnAble Case Study 3</span>
          </div>
          <span>Accessible E-Learning Marketplace</span>
        </div>
      </div>
    </footer>
  );
};
