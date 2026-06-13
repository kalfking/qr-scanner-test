import { showError, showGuestCard } from "./utils/ui.js";
import { startCamera, stopCamera } from "./utils/camera.js";
import { scanFrame } from "./utils/scanner.js";
import { fetchGuests, findGuest } from "./utils/api.js";

const video = document.createElement("video");
const canvasElement = document.getElementById("canvas");
const canvasCtx = canvasElement.getContext("2d");
const scanResult = document.getElementById("scan-result");
const scanAgainBtn = document.getElementById("scan-again");
let scanning = false;

function tick() {
    if (!scanning) return;

    const code = scanFrame(canvasCtx, canvasElement, video);
    if (code) {
        scanning = false;
        stopCamera(video);
        handleScan(code.data);
    } else {
        requestAnimationFrame(tick);
    }
}

function handleScan(qrCode) {
    fetchGuests()
        .then(function (guests) {
            const guest = findGuest(guests, qrCode);
            if (guest) {
                showGuestCard(scanResult, guest);
            } else {
                showError(scanResult, "Guest not found!");
            }
            scanAgainBtn.style.display = "block";
        })
        .catch(function () {
            showError(scanResult, "Error fetching guest details.");
        });
}

startCamera(video).then(function () {
    scanning = true;
    requestAnimationFrame(tick);
});

scanAgainBtn.addEventListener("click", function () {
    window.location.reload();
});
