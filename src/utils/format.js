/**
 * Formats a numeric monthly rent in Rs. without decimal places.
 */
export function formatCurrency(amount) {
  return `Rs. ${new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(amount)}`;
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
