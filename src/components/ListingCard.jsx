import { Heart } from 'lucide-react';
import { formatBeds, formatCurrency } from '../utils/format';

/**
 * Compact property card displaying primary photo, rent, specs, neighborhood, and save button.
 */
export function ListingCard({ listing, isSaved, onToggleSave, onSelect }) {
  const handleSaveClick = (event) => {
    event.stopPropagation();
    onToggleSave(listing.id);
  };

  return (
    <article className="listing-card">
      <div className="card-media" onClick={() => onSelect(listing)}>
        <img
          src={listing.photos[0]}
          alt={listing.title}
          loading="lazy"
        />
        <span className="card-status">{listing.availableLabel}</span>
        <button
          type="button"
          className={`save-icon-btn ${isSaved ? 'is-saved' : ''}`}
          onClick={handleSaveClick}
          aria-label={isSaved ? `Remove ${listing.title} from saved` : `Save ${listing.title}`}
          aria-pressed={isSaved}
        >
          <Heart
            size={16}
            strokeWidth={1.8}
            fill={isSaved ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <div
        className="card-body"
        onClick={() => onSelect(listing)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(listing);
          }
        }}
      >
        <div className="card-top-row">
          <div className="card-price">
            {formatCurrency(listing.rent)}
            <span>/mo</span>
          </div>
          <div className="card-specs">
            {formatBeds(listing.beds)} &middot; {listing.baths} ba &middot;{' '}
            {listing.sqft.toLocaleString()} sq ft
          </div>
        </div>

        <h2 className="card-title">{listing.title}</h2>
        <div className="card-location">
          {listing.neighborhood}, {listing.city}
        </div>

        <div className="card-highlights">{listing.highlights.join(' · ')}</div>
      </div>
    </article>
  );
}
