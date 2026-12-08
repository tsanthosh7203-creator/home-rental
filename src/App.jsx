import { useEffect, useMemo, useState } from 'react';
import { INITIAL_LISTINGS, PHOTO_PRESETS } from './data/listings';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { ListingCard } from './components/ListingCard';
import { ListingModal } from './components/ListingModal';
import { SavedView } from './components/SavedView';
import { PostListingView } from './components/PostListingView';
import { InfoModal } from './components/InfoModal';

const DEFAULT_FILTERS = {
  query: '',
  city: 'all',
  minBeds: 'any',
  type: 'all',
  maxRent: 'any',
  petsOnly: false,
};

const SAVED_STORAGE_KEY = 'porchlight_saved_ids_v1';
const CUSTOM_STORAGE_KEY = 'porchlight_custom_listings_v1';

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Root application component managing directory filtering, shortlist persistence,
 * listing detail modal, and owner listing creation.
 */
export default function App() {
  const [activeView, setActiveView] = useState('browse');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState('available');
  const [selectedListing, setSelectedListing] = useState(null);
  const [infoTopic, setInfoTopic] = useState(null);
  const [bannerMessage, setBannerMessage] = useState('');

  const [savedIds, setSavedIds] = useState(() =>
    readStorage(SAVED_STORAGE_KEY, [])
  );
  const [customListings, setCustomListings] = useState(() =>
    readStorage(CUSTOM_STORAGE_KEY, [])
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors in restricted browsing modes.
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CUSTOM_STORAGE_KEY,
        JSON.stringify(customListings)
      );
    } catch {
      // Ignore storage quota errors in restricted browsing modes.
    }
  }, [customListings]);

  const allListings = useMemo(
    () => [...customListings, ...INITIAL_LISTINGS],
    [customListings]
  );

  const hasActiveFilters =
    filters.query.trim() !== '' ||
    filters.city !== 'all' ||
    filters.minBeds !== 'any' ||
    filters.type !== 'all' ||
    filters.maxRent !== 'any' ||
    filters.petsOnly;

  const filteredListings = useMemo(() => {
    const q = filters.query.trim().toLowerCase();

    const matched = allListings.filter((item) => {
      if (filters.city !== 'all' && item.city !== filters.city) return false;
      if (filters.type !== 'all' && item.type !== filters.type) return false;
      if (filters.petsOnly && !item.petsAllowed) return false;

      if (filters.minBeds !== 'any') {
        const bedsTarget = Number(filters.minBeds);
        if (bedsTarget === 0 && item.beds !== 0) return false;
        if (bedsTarget > 0 && item.beds < bedsTarget) return false;
      }

      if (filters.maxRent !== 'any' && item.rent > Number(filters.maxRent)) {
        return false;
      }

      if (q) {
        const haystack = [
          item.title,
          item.neighborhood,
          item.city,
          item.address,
          item.type,
          ...item.highlights,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'rent-asc') return a.rent - b.rent;
      if (sortBy === 'rent-desc') return b.rent - a.rent;
      return a.availableRank - b.availableRank;
    });
  }, [allListings, filters, sortBy]);

  const savedListings = useMemo(
    () => allListings.filter((item) => savedIds.includes(item.id)),
    [allListings, savedIds]
  );

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCreateListing = (newListing) => {
    setCustomListings((prev) => [newListing, ...prev]);
    setFilters(DEFAULT_FILTERS);
    setActiveView('browse');
    setBannerMessage(`Published "${newListing.title}" to the directory.`);
  };

  const handleNavigate = (view) => {
    setActiveView(view);
    setBannerMessage('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Header
        activeView={activeView}
        onNavigate={handleNavigate}
        savedCount={savedIds.length}
      />

      <main className="page-main">
        {activeView === 'browse' && (
          <>
            <div className="intro-block">
              <h1 className="intro-title">Homes for long-term rent</h1>
              <p className="intro-subtitle">
                Verified 6- to 12-month leases directly from local owners and small landlords.
              </p>
            </div>

            {bannerMessage && (
              <div className="notice-banner" role="status">
                <span>{bannerMessage}</span>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => setBannerMessage('')}
                >
                  Dismiss
                </button>
              </div>
            )}

            <FilterBar filters={filters} onChange={setFilters} />

            <div className="results-bar">
              <div className="results-meta">
                <span className="results-count">
                  {filteredListings.length}{' '}
                  {filteredListings.length === 1 ? 'home' : 'homes'} available
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => setFilters(DEFAULT_FILTERS)}
                  >
                    Clear filters
                  </button>
                )}
              </div>

              <label className="sort-wrap">
                <span>Sort:</span>
                <select
                  className="select sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort rentals"
                >
                  <option value="available">Available soonest</option>
                  <option value="rent-asc">Rent: low to high</option>
                  <option value="rent-desc">Rent: high to low</option>
                </select>
              </label>
            </div>

            {filteredListings.length === 0 ? (
              <div className="empty-state">
                <h2>No matching homes found</h2>
                <p>
                  Try loosening your rent cap or clearing one of the neighborhood filters.
                </p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setFilters(DEFAULT_FILTERS)}
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className="listings-grid">
                {filteredListings.map((listing) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    isSaved={savedIds.includes(listing.id)}
                    onToggleSave={toggleSave}
                    onSelect={setSelectedListing}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {activeView === 'saved' && (
          <SavedView
            savedListings={savedListings}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onSelect={setSelectedListing}
            onBrowse={() => handleNavigate('browse')}
          />
        )}

        {activeView === 'post' && (
          <PostListingView
            photoChoices={PHOTO_PRESETS}
            onCreate={handleCreateListing}
            onCancel={() => handleNavigate('browse')}
          />
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>Porchlight &middot; Long-term rentals in Portland &amp; Seattle &middot; 2026</span>
          <div className="footer-links">
            <button type="button" onClick={() => setInfoTopic('guidelines')}>
              Listing guidelines
            </button>
            <button type="button" onClick={() => setInfoTopic('fair-housing')}>
              Fair housing
            </button>
          </div>
        </div>
      </footer>

      {selectedListing && (
        <ListingModal
          key={selectedListing.id}
          listing={selectedListing}
          isSaved={savedIds.includes(selectedListing.id)}
          onToggleSave={toggleSave}
          onClose={() => setSelectedListing(null)}
        />
      )}

      <InfoModal topic={infoTopic} onClose={() => setInfoTopic(null)} />
    </>
  );
}
