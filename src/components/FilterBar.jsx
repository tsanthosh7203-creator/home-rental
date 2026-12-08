import { Search } from 'lucide-react';

/**
 * Filter bar for narrowing rentals by search query, city, bedrooms, home type, price, and pets.
 */
export function FilterBar({ filters, onChange }) {
  const update = (field) => (event) => {
    const value =
      event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    onChange({ ...filters, [field]: value });
  };

  return (
    <section className="filter-panel" aria-label="Filter rentals">
      <label className="search-field">
        <Search size={15} className="search-icon" aria-hidden="true" />
        <input
          type="search"
          className="input input-with-icon"
          placeholder="Search neighborhood, street, or feature..."
          value={filters.query}
          onChange={update('query')}
          aria-label="Search rentals"
        />
      </label>

      <select
        className="select"
        value={filters.city}
        onChange={update('city')}
        aria-label="Filter by city"
      >
        <option value="all">All cities</option>
        <option value="Portland">Portland</option>
        <option value="Seattle">Seattle</option>
      </select>

      <select
        className="select"
        value={filters.minBeds}
        onChange={update('minBeds')}
        aria-label="Filter by bedrooms"
      >
        <option value="any">Any beds</option>
        <option value="0">Studio</option>
        <option value="1">1+ bd</option>
        <option value="2">2+ bd</option>
        <option value="3">3+ bd</option>
      </select>

      <select
        className="select"
        value={filters.type}
        onChange={update('type')}
        aria-label="Filter by property type"
      >
        <option value="all">All types</option>
        <option value="Apartment">Apartment</option>
        <option value="House">House</option>
        <option value="Duplex">Duplex</option>
        <option value="Loft">Loft</option>
      </select>

      <select
        className="select"
        value={filters.maxRent}
        onChange={update('maxRent')}
        aria-label="Filter by maximum monthly rent"
      >
        <option value="any">Any price</option>
        <option value="1800">Up to Rs. 1,800</option>
        <option value="2400">Up to Rs. 2,400</option>
        <option value="3000">Up to Rs. 3,000</option>
        <option value="3800">Up to Rs. 3,800</option>
      </select>

      <label className={`pet-toggle ${filters.petsOnly ? 'is-checked' : ''}`}>
        <input
          type="checkbox"
          checked={filters.petsOnly}
          onChange={update('petsOnly')}
        />
        <span>Pets ok</span>
      </label>
    </section>
  );
}
