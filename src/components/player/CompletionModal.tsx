import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, CheckCircle2, Sparkles, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const CompletionModal: React.FC = () => {
  const navigate = useNavigate();
  const { newlyEarnedCertificate, clearNewCertificateModal } = useApp();

  if (!newlyEarnedCertificate) return null;

  return (
    <div
      className="modal-backdrop no-print"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) clearNewCertificateModal();
      }}
    >
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="completion-modal-title"
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <span className="badge badge-a11y">
            <CheckCircle2 size={14} aria-hidden="true" />
            100% Course Completion
          </span>
          <button
            type="button"
            className="icon-btn"
            onClick={clearNewCertificateModal}
            aria-label="Close completion celebration dialog"
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ textAlign: 'center', padding: '1.25rem 0.5rem 0.5rem' }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              background: 'var(--bg-accent-soft)',
              color: 'var(--brand-primary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem',
            }}
          >
            <Award size={38} aria-hidden="true" />
          </div>

          <h2 id="completion-modal-title" style={{ margin: '0 0 0.5rem', fontSize: '1.6rem' }}>
            Congratulations, {newlyEarnedCertificate.studentName}!
          </h2>
          <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)' }}>
            You completed every lesson in{' '}
            <strong>{newlyEarnedCertificate.courseTitle}</strong>. Your verified Certificate of
            Completion has been issued.
          </p>

          <div
            style={{
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '8px',
              padding: '0.85rem 1rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontSize: '0.88rem',
              marginBottom: '1.5rem',
            }}
          >
            <Sparkles size={16} color="var(--brand-primary)" aria-hidden="true" />
            <span>Verification Code:</span>
            <code style={{ fontWeight: 800 }}>{newlyEarnedCertificate.verificationCode}</code>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => {
                const certId = newlyEarnedCertificate.id;
                clearNewCertificateModal();
                navigate(`/certificates/${certId}`);
              }}
            >
              <Award size={18} aria-hidden="true" />
              View & Download Certificate
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-lg"
              onClick={clearNewCertificateModal}
            >
              Stay in Course Studio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
