import React from 'react';
import { Link } from 'react-router-dom';

interface InfoPageProps {
  page: 'about' | 'help' | 'privacy' | 'terms';
}

const INFO_CONTENT: Record<InfoPageProps['page'], { title: string; subtitle: string; sections: Array<{ h: string; p: string }> }> = {
  about: {
    title: 'About LearnAble — Learn Without Limits',
    subtitle: 'Case Study 3: Developing an Accessible E-Learning Platform designed to WCAG 2.2 Level AA.',
    sections: [
      {
        h: 'Our Mission',
        p: 'LearnAble makes quality technical, design, and professional education inclusive by design—pairing structured curricula and individual YouTube video tutorials with transcripts, audio alternatives, contrast themes, and verifiable certificates.',
      },
      {
        h: 'Accessible Engineering Identity',
        p: 'Built with dark-mode-first visual ergonomics, semantic landmarks, keyboard shortcuts, dyslexia-friendly typography, and simplified learning modes.',
      },
    ],
  },
  help: {
    title: 'Help & Learner Support',
    subtitle: 'Quick answers on course enrollment, YouTube lessons, certificates, and accessibility.',
    sections: [
      {
        h: 'How do I earn a certificate?',
        p: 'Enroll in a course and mark every required lesson complete in the Course Studio. At 100% progress, LearnAble unlocks your personalized PDF and PNG Certificate with a unique verification code.',
      },
      {
        h: 'Can I watch lessons directly on YouTube?',
        p: 'Yes! Every lecture includes a Watch on YouTube button opening in a new tab with rel="noopener noreferrer", while preserving your LearnAble progress and transcript access.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy (Demonstration Platform)',
    subtitle: 'Transparent local-first storage for LearnAble Case Study 3.',
    sections: [
      {
        h: 'Local Storage Demonstration',
        p: 'All accounts, course enrollments, lesson completions, personal notes, feedback reports, and accessibility settings are stored locally inside your browser via localStorage. No external payment or personal telemetry servers are connected.',
      },
      {
        h: 'Authentication Notice',
        p: 'Demo accounts and newly registered profiles operate locally for evaluation purposes. Third-party OAuth providers are omitted until production authentication is configured.',
      },
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    subtitle: 'Guidelines for using the LearnAble demonstration academy.',
    sections: [
      {
        h: 'Educational Use & Demo Billing',
        p: 'All subscription prices in INR, coupon codes (LEARNABLE100, ACCESS2026), and course checkout screens are simulated demonstrations and do not process real financial transactions.',
      },
      {
        h: 'External Video Content',
        p: 'Embedded and linked YouTube educational videos belong to their respective creators and platforms and remain subject to YouTube terms.',
      },
    ],
  },
};

export const InfoPage: React.FC<InfoPageProps> = ({ page }) => {
  const data = INFO_CONTENT[page];

  return (
    <div className="container page-shell" style={{ paddingBlock: '3rem', maxWidth: 820 }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', margin: '0 0 0.5rem' }}>{data.title}</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', margin: '0 0 2rem' }}>{data.subtitle}</p>

      <div style={{ display: 'grid', gap: '1.25rem', marginBottom: '2rem' }}>
        {data.sections.map((sec) => (
          <section key={sec.h} className="card-box">
            <h2 style={{ margin: '0 0 0.45rem', fontSize: '1.2rem' }}>{sec.h}</h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{sec.p}</p>
          </section>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <Link to="/courses" className="btn btn-primary">Explore Courses</Link>
        <Link to="/feedback" className="btn btn-secondary">Contact &amp; Feedback</Link>
      </div>
    </div>
  );
};
