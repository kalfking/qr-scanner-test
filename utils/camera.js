/**
 * Shared camera stream utilities.
 */

export function startCamera(video) {
    return navigator.mediaDevices
        .getUserMedia({ video: { facingMode: "environment" } })
        .then(function (stream) {
            video.srcObject = stream;
            video.setAttribute("playsinline", true);
            video.play();
        });
}

export function stopCamera(video) {
    if (video.srcObject) {
        video.srcObject.getTracks().forEach(function (track) {
            track.stop();
        });
    }
}
