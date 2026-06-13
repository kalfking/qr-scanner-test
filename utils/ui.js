/**
 * Shared UI rendering utilities.
 */

export function showError(element, message) {
    element.innerHTML = `<p class="error-message">${message}</p>`;
}

export function showGuestCard(element, guest) {
    element.innerHTML = `
        <h3>Guest Details:</h3>
        <p><strong>Name:</strong> ${guest.name}</p>
        <p><strong>Phone:</strong> ${guest.tel}</p>
        <p><strong>Website:</strong> <a href="${guest.url}" target="_blank">${guest.url}</a></p>
        <img src="https://raw.githubusercontent.com/kalfking-qr-scanner/main/public/${guest.logo}" width="100">
    `;
}
