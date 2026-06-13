/**
 * Utility functions for guest lookup and rendering.
 */

const GUEST_IMAGE_BASE_URL =
  "https://raw.githubusercontent.com/kalfking-qr-scanner/main/public/";

/**
 * Find a guest in the list by their QR code ID.
 * @param {Array} guests
 * @param {string} qrCode
 * @returns {Object|undefined}
 */
function findGuestByQrCode(guests, qrCode) {
  if (!Array.isArray(guests) || typeof qrCode !== "string") {
    return undefined;
  }
  return guests.find((g) => g.id === qrCode);
}

/**
 * Build the HTML string shown when a guest is found.
 * @param {Object} guest
 * @returns {string}
 */
function renderGuestHTML(guest) {
  if (!guest || !guest.name) {
    return renderNotFoundHTML();
  }
  return `
    <h3>Guest Details:</h3>
    <p><strong>Name:</strong> ${guest.name}</p>
    <p><strong>Phone:</strong> ${guest.tel}</p>
    <p><strong>Website:</strong> <a href="${guest.url}" target="_blank">${guest.url}</a></p>
    <img src="${GUEST_IMAGE_BASE_URL}${guest.logo}" width="100">
  `;
}

/**
 * HTML shown when the scanned QR code does not match any guest.
 * @returns {string}
 */
function renderNotFoundHTML() {
  return '<p style="color: red;">Guest not found!</p>';
}

/**
 * HTML shown when the fetch request fails.
 * @returns {string}
 */
function renderErrorHTML() {
  return '<p style="color: red;">Error fetching guest details.</p>';
}

/**
 * Validate that a QR code value looks reasonable (non-empty string).
 * @param {*} value
 * @returns {boolean}
 */
function isValidQrCode(value) {
  return typeof value === "string" && value.trim().length > 0;
}

/**
 * Validate that a guest object has the required fields.
 * @param {Object} guest
 * @returns {boolean}
 */
function isValidGuest(guest) {
  if (typeof guest !== "object" || guest === null) return false;
  const requiredFields = ["id", "name", "tel", "url", "logo"];
  return requiredFields.every(
    (field) => typeof guest[field] === "string" && guest[field].length > 0
  );
}

/**
 * Build the image URL for a guest logo.
 * @param {string} logo
 * @returns {string}
 */
function buildLogoUrl(logo) {
  if (typeof logo !== "string" || logo.trim().length === 0) {
    return "";
  }
  return `${GUEST_IMAGE_BASE_URL}${logo}`;
}

module.exports = {
  GUEST_IMAGE_BASE_URL,
  findGuestByQrCode,
  renderGuestHTML,
  renderNotFoundHTML,
  renderErrorHTML,
  isValidQrCode,
  isValidGuest,
  buildLogoUrl,
};
