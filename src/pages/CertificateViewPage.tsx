import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Copy, Download, FileDown, Printer, UserCheck } from 'lucide-react';
import { CertificateTemplate } from '../components/certificate/CertificateTemplate';
import { useApp } from '../context/AppContext';
import { downloadCertificateAsPdf, downloadCertificateAsPng } from '../utils/certificateCanvas';

export const CertificateViewPage: React.FC = () => {
  const { certificateId } = useParams<{ certificateId: string }>();
  const { getCertificateById, currentUser, updateCurrentUserProfile, pushToast } = useApp();

  const certificate = getCertificateById(certificateId || '');
  const [copied, setCopied] = useState(false);
  const [customName, setCustomName] = useState(currentUser?.name || certificate?.studentName || '');

  if (!certificate) {
    return (
      <div className="container page-shell" style={{ paddingBlock: '4rem', textAlign: 'center' }}>
        <h1>Certificate Not Found</h1>
        <p style={{ color: 'var(--text-muted)' }}>
          The requested certificate ID does not exist or belongs to another learner account.
        </p>
        <Link to="/certificates" className="btn btn-primary">
          Back to Certificates
        </Link>
      </div>
    );
  }

  const handleDownloadPdf = () => {
    const ok = downloadCertificateAsPdf(certificate);
    if (ok) {
      pushToast('Certificate PDF Downloaded', `${certificate.verificationCode}.pdf saved to your downloads.`);
    }
  };

  const handleDownloadPng = () => {
    const ok = downloadCertificateAsPng(certificate);
    if (ok) {
      pushToast('Certificate PNG Downloaded', `${certificate.verificationCode}.png saved to your downloads.`);
    }
  };

  const handleCopyLink = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      pushToast('Verification Link Copied', 'Ready to share on LinkedIn or your portfolio.');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      pushToast('Certificate Code', certificate.verificationCode, 'info');
    }
  };

  const handleUpdateName = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim() || !currentUser) return;
    updateCurrentUserProfile(customName, currentUser.role);
  };

  return (
    <div className="container page-shell" style={{ paddingBlock: '2rem' }}>
      <div
        className="no-print"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <Link to="/certificates" className="btn btn-secondary btn-sm">
          <ArrowLeft size={16} aria-hidden="true" />
          All Certificates
        </Link>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          <button type="button" className="btn btn-outline-brand btn-sm" onClick={handleCopyLink}>
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            {copied ? 'Link Copied' : 'Copy Verification Link'}
          </button>

          <button type="button" className="btn btn-secondary btn-sm" onClick={() => window.print()}>
            <Printer size={15} aria-hidden="true" />
            Print Certificate
          </button>

          <button type="button" className="btn btn-secondary btn-sm" onClick={handleDownloadPng}>
            <Download size={15} aria-hidden="true" />
            Download PNG
          </button>

          <button type="button" className="btn btn-primary btn-sm" onClick={handleDownloadPdf}>
            <FileDown size={15} aria-hidden="true" />
            Download PDF
          </button>
        </div>
      </div>

      <CertificateTemplate certificate={certificate} />

      {currentUser && (
        <div className="card-box no-print" style={{ marginTop: '1.75rem', maxWidth: 640 }}>
          <h2 style={{ margin: '0 0 0.4rem', fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <UserCheck size={18} color="var(--brand-vibrant)" aria-hidden="true" />
            Update Name on Certificate
          </h2>
          <p style={{ margin: '0 0 0.8rem', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
            Need your legal or preferred full name shown on your credentials? Update it below before downloading.
          </p>
          <form onSubmit={handleUpdateName} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <input
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              aria-label="Full name displayed on certificate"
              className="field-input"
              style={{ flex: '1 1 220px' }}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              Apply Name
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
