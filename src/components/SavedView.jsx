import { ListingCard } from './ListingCard';
import { formatBeds, formatCurrency } from '../utils/format';

/**
 * Shortlist view showing saved homes and a side-by-side comparison table when 2+ are saved.
 */
export function SavedView({
  savedListings,
  savedIds,
  onToggleSave,
  onSelect,
  onBrowse,
}) {
  if (savedListings.length === 0) {
    return (
      <section>
        <div className="intro-block">
          <h1 className="intro-title">Saved homes</h1>
          <p className="intro-subtitle">
            Keep a shortlist of places you want to tour or compare.
          </p>
        </div>

        <div className="empty-state">
          <h2>No saved homes yet</h2>
          <p>
            Use the heart icon on any listing to save it here for quick comparison.
          </p>
          <button type="button" className="btn btn-primary" onClick={onBrowse}>
            Browse rentals
          </button>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="intro-block">
        <h1 className="intro-title">Saved homes ({savedListings.length})</h1>
        <p className="intro-subtitle">
          Compare monthly cost, space, and lease terms across your shortlist.
        </p>
      </div>

      <div className="listings-grid">
        {savedListings.map((listing) => (
          <ListingCard
            key={listing.id}
            listing={listing}
            isSaved={savedIds.includes(listing.id)}
            onToggleSave={onToggleSave}
            onSelect={onSelect}
          />
        ))}
      </div>

      {savedListings.length >= 2 && (
        <div className="compare-section">
          <h2>Side-by-side comparison</h2>
          <div className="table-scroll">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Detail</th>
                  {savedListings.map((item) => (
                    <th key={item.id} style={{ color: 'var(--ink)', fontWeight: 600 }}>
                      {item.neighborhood} ({formatBeds(item.beds)})
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Monthly rent</th>
                  {savedListings.map((item) => (
                    <td key={item.id}>{formatCurrency(item.rent)}/mo</td>
                  ))}
                </tr>
                <tr>
                  <th>Deposit</th>
                  {savedListings.map((item) => (
                    <td key={item.id}>{formatCurrency(item.deposit)}</td>
                  ))}
                </tr>
                <tr>
                  <th>Size</th>
                  {savedListings.map((item) => (
                    <td key={item.id}>{item.sqft.toLocaleString()} sq ft</td>
                  ))}
                </tr>
                <tr>
                  <th>Rent / sq ft</th>
                  {savedListings.map((item) => (
                    <td key={item.id}>Rs. {(item.rent / item.sqft).toFixed(2)}</td>
                  ))}
                </tr>
                <tr>
                  <th>Laundry</th>
                  {savedListings.map((item) => (
                    <td key={item.id}>{item.laundry}</td>
                  ))}
                </tr>
                <tr>
                  <th>Parking</th>
                  {savedListings.map((item) => (
                    <td key={item.id}>{item.parking}</td>
                  ))}
                </tr>
                <tr>
                  <th>Pets</th>
                  {savedListings.map((item) => (
                    <td key={item.id}>{item.petPolicy}</td>
                  ))}
                </tr>
                <tr>
                  <th>Available</th>
                  {savedListings.map((item) => (
                    <td key={item.id}>{item.availableLabel}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
