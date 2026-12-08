import { Heart, Home, Plus } from 'lucide-react';

/**
 * Top navigation bar for switching between rental browse, saved shortlist, and listing creation.
 */
export function Header({ activeView, onNavigate, savedCount }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          type="button"
          className="brand"
          onClick={() => onNavigate('browse')}
        >
          <span className="brand-mark" aria-hidden="true">
            <Home size={16} strokeWidth={2} />
          </span>
          <span className="brand-name">Porchlight</span>
          <span className="brand-region">Portland &amp; Seattle</span>
        </button>

        <nav className="header-nav" aria-label="Main navigation">
          <button
            type="button"
            className={`nav-btn ${activeView === 'browse' ? 'is-active' : ''}`}
            onClick={() => onNavigate('browse')}
          >
            Rentals
          </button>

          <button
            type="button"
            className={`nav-btn ${activeView === 'saved' ? 'is-active' : ''}`}
            onClick={() => onNavigate('saved')}
          >
            <Heart size={15} strokeWidth={1.8} />
            <span>Saved</span>
            {savedCount > 0 && <span className="count-pill">{savedCount}</span>}
          </button>

          <button
            type="button"
            className={`nav-btn nav-btn-primary ${
              activeView === 'post' ? 'is-active' : ''
            }`}
            onClick={() => onNavigate('post')}
          >
            <Plus size={15} strokeWidth={2} />
            <span>List a home</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
