import React from 'react';
import { Award, ShieldCheck } from 'lucide-react';
import { Certificate } from '../../types/lms';

interface CertificateTemplateProps {
  certificate: Certificate;
}

export const CertificateTemplate: React.FC<CertificateTemplateProps> = ({ certificate }) => {
  const formattedDate = new Date(certificate.issuedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="printable-certificate-area">
      <article
        className="certificate-paper"
        aria-label={`Certificate of Completion for ${certificate.studentName}`}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '2.25rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <span className="brand-mark" aria-hidden="true">
              L
            </span>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '1.25rem',
                  color: '#1c1d1f',
                }}
              >
                LearnAble
              </div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#595e63', letterSpacing: '0.08em' }}>
                ACCESSIBLE ONLINE ACADEMY
              </div>
            </div>
          </div>

          <div
            style={{
              background: '#f3ecfc',
              border: '1px solid #a435f0',
              borderRadius: '6px',
              padding: '0.45rem 0.85rem',
              textAlign: 'right',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.72rem',
                fontWeight: 800,
                color: '#5624d0',
                letterSpacing: '0.05em',
              }}
            >
              <ShieldCheck size={14} aria-hidden="true" />
              VERIFIED CREDENTIAL
            </div>
            <div style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.86rem', color: '#1c1d1f' }}>
              {certificate.verificationCode}
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', maxWidth: 820, marginInline: 'auto' }}>
          <div
            style={{
              fontSize: '0.85rem',
              fontWeight: 800,
              letterSpacing: '0.18em',
              color: '#595e63',
              marginBottom: '0.9rem',
            }}
          >
            CERTIFICATE OF COMPLETION
          </div>

          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: '1.15rem',
              color: '#3e4145',
              margin: '0 0 0.75rem',
            }}
          >
            This is to proudly certify that
          </p>

          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.9rem, 4vw, 3rem)',
              fontWeight: 700,
              color: '#1c1d1f',
              margin: '0 auto 0.65rem',
              paddingBottom: '0.45rem',
              borderBottom: '3px solid #c99a3b',
              display: 'inline-block',
              minWidth: 'min(420px, 90%)',
            }}
          >
            {certificate.studentName}
          </h2>

          <p style={{ fontSize: '1rem', color: '#3e4145', margin: '0.85rem 0 0.5rem' }}>
            has successfully completed 100% of the curriculum and assessments for
          </p>

          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.25rem, 2.5vw, 1.85rem)',
              fontWeight: 800,
              color: '#5624d0',
              margin: '0 0 1rem',
              lineHeight: 1.3,
            }}
          >
            {certificate.courseTitle}
          </h3>

          <p style={{ fontSize: '0.9rem', fontWeight: 600, color: '#595e63', margin: '0 0 2.25rem' }}>
            {certificate.lessonCount} Lessons Completed • {certificate.totalHours} Total Hours • WCAG 2.2 AA Accessible Curriculum
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.5rem',
            paddingTop: '1rem',
          }}
        >
          <div style={{ minWidth: 200 }}>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '1.35rem',
                color: '#1c1d1f',
                paddingBottom: '0.35rem',
                borderBottom: '1.5px solid #1c1d1f',
              }}
            >
              {certificate.instructorName}
            </div>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#595e63', marginTop: '0.35rem' }}>
              Lead Course Instructor
            </div>
          </div>

          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: '50%',
              background: '#f6e7c1',
              border: '3px solid #c99a3b',
              outline: '1.5px solid #8f6b1f',
              outlineOffset: '-7px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#6b4d10',
              marginInline: 'auto',
            }}
            aria-hidden="true"
          >
            <Award size={26} />
            <span style={{ fontSize: '0.62rem', fontWeight: 800, letterSpacing: '0.06em', marginTop: 2 }}>
              VERIFIED
            </span>
          </div>

          <div style={{ minWidth: 200, textAlign: 'right' }}>
            <div
              style={{
                fontWeight: 700,
                fontSize: '1.05rem',
                color: '#1c1d1f',
                paddingBottom: '0.35rem',
                borderBottom: '1.5px solid #1c1d1f',
              }}
            >
              {formattedDate}
            </div>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#595e63', marginTop: '0.35rem' }}>
              Date of Completion
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};
