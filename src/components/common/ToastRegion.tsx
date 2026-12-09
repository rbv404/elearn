import React from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ToastRegion: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-stack no-print" role="region" aria-label="Notifications">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast-item toast-${toast.variant}`}
          role="status"
          aria-live="polite"
        >
          <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
            <span aria-hidden="true" style={{ marginTop: '2px', flexShrink: 0 }}>
              {toast.variant === 'success' && <CheckCircle2 size={18} color="#20c997" />}
              {toast.variant === 'info' && <Info size={18} color="#80d8ff" />}
              {toast.variant === 'warning' && <AlertTriangle size={18} color="#ffc107" />}
            </span>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{toast.title}</div>
              {toast.description && (
                <div style={{ fontSize: '0.8rem', color: '#d1d7dc', marginTop: '0.15rem' }}>
                  {toast.description}
                </div>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label={`Dismiss notification: ${toast.title}`}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#d1d7dc',
              cursor: 'pointer',
              padding: '2px',
            }}
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
};
