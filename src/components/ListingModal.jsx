import { useEffect, useState } from 'react';
import { Heart, MapPin, X } from 'lucide-react';
import { formatBeds, formatCurrency, getInitials } from '../utils/format';

const TOUR_SLOTS = [
  'Thu · 10:00 AM',
  'Fri · 1:30 PM',
  'Sat · 11:00 AM',
  'Mon · 4:30 PM',
];

/**
 * Detailed listing modal with photo gallery, lease facts, and tour/message inquiry form.
 */
export function ListingModal({ listing, isSaved, onToggleSave, onClose }) {
  const [activePhoto, setActivePhoto] = useState(0);
  const [inquiryMode, setInquiryMode] = useState('tour');
  const [selectedSlot, setSelectedSlot] = useState(TOUR_SLOTS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [moveIn, setMoveIn] = useState('2027-01-01');
  const [message, setMessage] = useState('');
  const [submittedNote, setSubmittedNote] = useState(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const summary =
      inquiryMode === 'tour'
        ? `Tour requested for ${selectedSlot}. ${listing.ownerName} will confirm by email.`
        : `Message sent to ${listing.ownerName} regarding a ${moveIn || 'flexible'} move-in.`;
    setSubmittedNote(summary);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-listing-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div className="modal-header-meta">
            <MapPin size={14} aria-hidden="true" />
            <span>
              {listing.address} &middot; {listing.neighborhood}, {listing.city}
            </span>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close listing details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-gallery">
          <div className="gallery-main">
            <img
              src={listing.photos[activePhoto] || listing.photos[0]}
              alt={`${listing.title} photo ${activePhoto + 1}`}
            />
          </div>
          <div className="gallery-thumbs">
            {listing.photos.map((src, index) => (
              <button
                key={`${src}-${index}`}
                type="button"
                className={`gallery-thumb ${activePhoto === index ? 'is-active' : ''}`}
                onClick={() => setActivePhoto(index)}
                aria-label={`View photo ${index + 1}`}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="modal-content">
          <div>
            <div className="detail-price-row">
              <div className="detail-price">
                {formatCurrency(listing.rent)}
                <span>/mo</span>
              </div>
              <span className="results-count">{listing.availableLabel}</span>
            </div>

            <h2 id="modal-listing-title" className="detail-title">
              {listing.title}
            </h2>
            <div className="detail-address">
              {listing.neighborhood}, {listing.city} &middot; {listing.type}
            </div>

            <div className="detail-facts-strip">
              <span>{formatBeds(listing.beds)}</span>
              <span>{listing.baths} baths</span>
              <span>{listing.sqft.toLocaleString()} sq ft</span>
              <span>{listing.petsAllowed ? 'Pets allowed' : 'No pets'}</span>
            </div>

            <div className="detail-section">
              <h3>About this home</h3>
              <p className="detail-description">{listing.description}</p>
            </div>

            <div className="detail-section">
              <h3>Lease &amp; building details</h3>
              <dl className="facts-table">
                <div className="fact-item">
                  <dt>Lease term</dt>
                  <dd>{listing.leaseTerm}</dd>
                </div>
                <div className="fact-item">
                  <dt>Security deposit</dt>
                  <dd>{formatCurrency(listing.deposit)}</dd>
                </div>
                <div className="fact-item">
                  <dt>Utilities included</dt>
                  <dd>{listing.utilities}</dd>
                </div>
                <div className="fact-item">
                  <dt>Laundry</dt>
                  <dd>{listing.laundry}</dd>
                </div>
                <div className="fact-item">
                  <dt>Parking</dt>
                  <dd>{listing.parking}</dd>
                </div>
                <div className="fact-item">
                  <dt>Pet policy</dt>
                  <dd>{listing.petPolicy}</dd>
                </div>
              </dl>
            </div>

            {listing.neighborhoodNote && (
              <div className="detail-section">
                <h3>Neighborhood notes</h3>
                <p className="detail-description">{listing.neighborhoodNote}</p>
              </div>
            )}
          </div>

          <aside className="inquiry-card">
            <div className="owner-row">
              <div className="owner-avatar" aria-hidden="true">
                {getInitials(listing.ownerName)}
              </div>
              <div>
                <div className="owner-name">{listing.ownerName}</div>
                <div className="owner-meta">
                  {listing.ownerRole} &middot; Replies within a day
                </div>
              </div>
            </div>

            <div className="segmented-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={inquiryMode === 'tour'}
                className={`segmented-tab ${inquiryMode === 'tour' ? 'is-active' : ''}`}
                onClick={() => {
                  setInquiryMode('tour');
                  setSubmittedNote(null);
                }}
              >
                Schedule a tour
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={inquiryMode === 'message'}
                className={`segmented-tab ${inquiryMode === 'message' ? 'is-active' : ''}`}
                onClick={() => {
                  setInquiryMode('message');
                  setSubmittedNote(null);
                }}
              >
                Send a message
              </button>
            </div>

            {submittedNote ? (
              <div className="form-stack">
                <div className="confirmation-box">
                  <strong>Request sent</strong>
                  {submittedNote}
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-block"
                  onClick={() => setSubmittedNote(null)}
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form className="form-stack" onSubmit={handleSubmit}>
                {inquiryMode === 'tour' ? (
                  <div>
                    <span className="field-label">Preferred viewing time</span>
                    <div className="slot-grid">
                      {TOUR_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          className={`slot-btn ${selectedSlot === slot ? 'is-selected' : ''}`}
                          onClick={() => setSelectedSlot(slot)}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="field-label" htmlFor="inquiry-movein">
                      Target move-in date
                    </label>
                    <input
                      id="inquiry-movein"
                      type="date"
                      className="input"
                      value={moveIn}
                      onChange={(e) => setMoveIn(e.target.value)}
                    />
                  </div>
                )}

                <div>
                  <label className="field-label" htmlFor="inquiry-name">
                    Your name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    className="input"
                    placeholder="Alex Rivera"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="field-label" htmlFor="inquiry-email">
                    Email address
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    className="input"
                    placeholder="alex@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div>
                  <label className="field-label" htmlFor="inquiry-note">
                    {inquiryMode === 'tour' ? 'Note (optional)' : 'Message'}
                  </label>
                  <textarea
                    id="inquiry-note"
                    rows={3}
                    className="textarea"
                    placeholder={
                      inquiryMode === 'tour'
                        ? 'Looking for a 12-month lease starting next month...'
                        : 'Ask about lease terms, utilities, or parking...'
                    }
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                  {inquiryMode === 'tour' ? 'Request tour' : 'Send message'}
                </button>
              </form>
            )}

            <button
              type="button"
              className="btn btn-secondary btn-block"
              style={{ marginTop: '10px' }}
              onClick={() => onToggleSave(listing.id)}
            >
              <Heart
                size={15}
                fill={isSaved ? 'currentColor' : 'none'}
                color={isSaved ? '#9e3b2e' : 'currentColor'}
              />
              <span>{isSaved ? 'Saved to shortlist' : 'Save to shortlist'}</span>
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
}
