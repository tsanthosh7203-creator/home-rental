/**
 * Formats a numeric monthly rent as USD without decimal places.
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats bedroom counts, showing "Studio" for 0 bedrooms.
 */
export function formatBeds(beds) {
  return beds === 0 ? 'Studio' : `${beds} bd`;
}

/**
 * Computes two-letter initials for an owner name.
 */
export function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}
