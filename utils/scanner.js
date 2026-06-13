/**
 * Shared QR-code scanning utilities.
 *
 * Depends on the global `jsQR` function loaded via CDN.
 */

export function scanFrame(canvasCtx, canvasEl, video) {
    const { width, height } = canvasEl;
    canvasCtx.drawImage(video, 0, 0, width, height);
    const imageData = canvasCtx.getImageData(0, 0, width, height);
    return jsQR(imageData.data, imageData.width, imageData.height, {
        inversionAttempts: "dontInvert",
    });
}
