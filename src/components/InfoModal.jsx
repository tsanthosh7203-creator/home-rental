import { useEffect } from 'react';
import { X } from 'lucide-react';

/**
 * Lightweight modal for displaying Porchlight listing guidelines or fair housing notice.
 */
export function InfoModal({ topic, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!topic) return null;

  const isGuidelines = topic === 'guidelines';

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel" style={{ maxWidth: '540px' }}>
        <div className="modal-header">
          <strong id="info-modal-title" style={{ fontSize: '15px' }}>
            {isGuidelines ? 'Listing guidelines' : 'Fair housing commitment'}
          </strong>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>
        <div style={{ padding: '20px', color: 'var(--ink-muted)', fontSize: '14.5px', lineHeight: 1.65 }}>
          {isGuidelines ? (
            <>
              <p style={{ marginTop: 0 }}>
                Porchlight lists long-term residential leases (minimum 6 months) directly from owners and local property managers in Portland and Seattle.
              </p>
              <p style={{ marginBottom: 0 }}>
                Every listing must include accurate monthly rent, security deposit, utility responsibilities, and real photos of the unit being offered. Duplicate posts and short-term vacation rentals are removed.
              </p>
            </>
          ) : (
            <>
              <p style={{ marginTop: 0 }}>
                All housing advertised on Porchlight is subject to the Federal Fair Housing Act as well as Oregon and Washington state and local fair housing protections.
              </p>
              <p style={{ marginBottom: 0 }}>
                Owners and managers using Porchlight may not discriminate based on race, color, religion, national origin, sex, familial status, disability, sexual orientation, gender identity, or source of income.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
