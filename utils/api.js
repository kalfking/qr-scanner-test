/**
 * Shared data-fetching utilities.
 */

const GUESTS_URL =
    "https://raw.githubusercontent.com/kalfking-qr-scanner/main/guests.json";

export function fetchGuests() {
    return fetch(GUESTS_URL).then(function (response) {
        return response.json();
    });
}

export function findGuest(guests, id) {
    return guests.find(function (g) {
        return g.id === id;
    });
}
