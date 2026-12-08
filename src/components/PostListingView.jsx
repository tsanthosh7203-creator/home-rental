import { useState } from 'react';

/**
 * Simple landlord form to publish a new rental listing directly into local app state.
 */
export function PostListingView({ photoChoices, onCreate, onCancel }) {
  const [form, setForm] = useState({
    title: '',
    address: '',
    neighborhood: '',
    city: 'Portland',
    type: 'Apartment',
    rent: '',
    beds: '2',
    baths: '1',
    sqft: '',
    availableLabel: 'Available now',
    laundry: 'In-unit washer/dryer',
    parking: 'Street parking',
    petsAllowed: true,
    petPolicy: 'Cats and small dogs ok (Rs. 35/mo)',
    utilities: 'Water and trash included',
    ownerName: '',
    description: '',
    photo: photoChoices[0],
  });

  const update = (field) => (event) => {
    const value =
      event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const rentNum = Number(form.rent);
    const sqftNum = Number(form.sqft);
    if (!form.title.trim() || !rentNum || !sqftNum) return;

    const newListing = {
      id: `user-${Date.now()}`,
      title: form.title.trim(),
      address: form.address.trim() || `${form.neighborhood.trim()} area`,
      neighborhood: form.neighborhood.trim() || 'Central',
      city: form.city,
      type: form.type,
      rent: rentNum,
      deposit: rentNum,
      beds: Number(form.beds),
      baths: Number(form.baths),
      sqft: sqftNum,
      availableLabel: form.availableLabel.trim() || 'Available now',
      availableRank: 0,
      leaseTerm: '12 months',
      utilities: form.utilities.trim() || 'Tenant pays electric & gas',
      laundry: form.laundry,
      parking: form.parking,
      petsAllowed: form.petsAllowed,
      petPolicy: form.petsAllowed
        ? form.petPolicy.trim() || 'Pets welcome'
        : 'No pets',
      highlights: [
        form.laundry,
        form.parking,
        form.petsAllowed ? 'Pets ok' : 'No pets',
      ],
      ownerName: form.ownerName.trim() || 'Property Owner',
      ownerRole: 'Owner',
      description:
        form.description.trim() ||
        'Clean, well-maintained long-term rental in a quiet residential block.',
      neighborhoodNote: `Located in ${form.neighborhood.trim() || form.city}.`,
      photos: [
        form.photo,
        ...photoChoices.filter((p) => p !== form.photo).slice(0, 2),
      ],
    };

    onCreate(newListing);
  };

  return (
    <section className="post-form-wrap">
      <div className="intro-block">
        <h1 className="intro-title">List a home for rent</h1>
        <p className="intro-subtitle">
          Post directly for long-term tenants. No broker fees or automated lead reselling.
        </p>
      </div>

      <form className="post-form-card form-stack" onSubmit={handleSubmit}>
        <div>
          <label className="field-label" htmlFor="post-title">
            Listing headline
          </label>
          <input
            id="post-title"
            type="text"
            required
            className="input"
            placeholder="e.g., Bright 2BR upper flat near Laurelhurst Park"
            value={form.title}
            onChange={update('title')}
          />
        </div>

        <div className="form-grid-2">
          <div>
            <label className="field-label" htmlFor="post-city">
              City
            </label>
            <select
              id="post-city"
              className="select"
              value={form.city}
              onChange={update('city')}
            >
              <option value="Portland">Portland</option>
              <option value="Seattle">Seattle</option>
            </select>
          </div>

          <div>
            <label className="field-label" htmlFor="post-neighborhood">
              Neighborhood
            </label>
            <input
              id="post-neighborhood"
              type="text"
              required
              className="input"
              placeholder="e.g., Buckman or Ballard"
              value={form.neighborhood}
              onChange={update('neighborhood')}
            />
          </div>
        </div>

        <div className="form-grid-2">
          <div>
            <label className="field-label" htmlFor="post-address">
              Street / cross-streets
            </label>
            <input
              id="post-address"
              type="text"
              className="input"
              placeholder="e.g., SE 34th & Stark"
              value={form.address}
              onChange={update('address')}
            />
          </div>

          <div>
            <label className="field-label" htmlFor="post-type">
              Home type
            </label>
            <select
              id="post-type"
              className="select"
              value={form.type}
              onChange={update('type')}
            >
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
              <option value="Duplex">Duplex</option>
              <option value="Loft">Loft</option>
            </select>
          </div>
        </div>

        <div className="form-grid-3">
          <div>
            <label className="field-label" htmlFor="post-rent">
              Monthly rent (Rs.)
            </label>
            <input
              id="post-rent"
              type="number"
              min="600"
              step="25"
              required
              className="input"
              placeholder="2250"
              value={form.rent}
              onChange={update('rent')}
            />
          </div>

          <div>
            <label className="field-label" htmlFor="post-beds">
              Bedrooms
            </label>
            <select
              id="post-beds"
              className="select"
              value={form.beds}
              onChange={update('beds')}
            >
              <option value="0">Studio</option>
              <option value="1">1 bedroom</option>
              <option value="2">2 bedrooms</option>
              <option value="3">3 bedrooms</option>
              <option value="4">4 bedrooms</option>
            </select>
          </div>

          <div>
            <label className="field-label" htmlFor="post-sqft">
              Approx. sq ft
            </label>
            <input
              id="post-sqft"
              type="number"
              min="250"
              required
              className="input"
              placeholder="940"
              value={form.sqft}
              onChange={update('sqft')}
            />
          </div>
        </div>

        <div className="form-grid-2">
          <div>
            <label className="field-label" htmlFor="post-laundry">
              Laundry
            </label>
            <select
              id="post-laundry"
              className="select"
              value={form.laundry}
              onChange={update('laundry')}
            >
              <option value="In-unit washer/dryer">In-unit washer/dryer</option>
              <option value="Shared basement laundry">Shared basement laundry</option>
              <option value="Hookups available">Hookups available</option>
            </select>
          </div>

          <div>
            <label className="field-label" htmlFor="post-available">
              Availability
            </label>
            <input
              id="post-available"
              type="text"
              className="input"
              placeholder="Available now"
              value={form.availableLabel}
              onChange={update('availableLabel')}
            />
          </div>
        </div>

        <div className="form-grid-2">
          <div>
            <label className="field-label" htmlFor="post-owner">
              Your name
            </label>
            <input
              id="post-owner"
              type="text"
              required
              className="input"
              placeholder="Samira Patel"
              value={form.ownerName}
              onChange={update('ownerName')}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <label
              className={`pet-toggle ${form.petsAllowed ? 'is-checked' : ''}`}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <input
                type="checkbox"
                checked={form.petsAllowed}
                onChange={update('petsAllowed')}
              />
              <span>Pets allowed</span>
            </label>
          </div>
        </div>

        <div>
          <span className="field-label">Cover photo</span>
          <div className="photo-picker">
            {photoChoices.map((src, idx) => (
              <button
                key={src}
                type="button"
                className={`photo-option ${form.photo === src ? 'is-selected' : ''}`}
                onClick={() => setForm((prev) => ({ ...prev, photo: src }))}
                aria-label={`Select cover photo ${idx + 1}`}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="field-label" htmlFor="post-description">
            Description
          </label>
          <textarea
            id="post-description"
            rows={4}
            className="textarea"
            placeholder="Describe natural light, heating/cooling, recent updates, and what's nearby..."
            value={form.description}
            onChange={update('description')}
          />
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Publish listing
          </button>
        </div>
      </form>
    </section>
  );
}
