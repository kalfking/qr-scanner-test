/**
 * Utility functions for QR scanner logic.
 */

/**
 * Parse a jsQR result object and return the decoded data string.
 * Returns null if the result is invalid.
 * @param {Object|null} jsQRResult
 * @returns {string|null}
 */
function extractQrData(jsQRResult) {
  if (
    jsQRResult &&
    typeof jsQRResult === "object" &&
    typeof jsQRResult.data === "string" &&
    jsQRResult.data.length > 0
  ) {
    return jsQRResult.data;
  }
  return null;
}

/**
 * Determine the camera constraints for getUserMedia.
 * @param {"environment"|"user"} facingMode
 * @returns {Object}
 */
function buildCameraConstraints(facingMode) {
  const mode =
    facingMode === "user" || facingMode === "environment"
      ? facingMode
      : "environment";
  return { video: { facingMode: mode } };
}

/**
 * Stop all tracks on a MediaStream.
 * @param {MediaStream|null} stream
 */
function stopAllTracks(stream) {
  if (stream && typeof stream.getTracks === "function") {
    stream.getTracks().forEach((track) => {
      if (typeof track.stop === "function") {
        track.stop();
      }
    });
  }
}

/**
 * Create the scanning options object passed to jsQR.
 * @param {boolean} invert
 * @returns {Object}
 */
function buildScanOptions(invert) {
  return {
    inversionAttempts: invert ? "attemptBoth" : "dontInvert",
  };
}

module.exports = {
  extractQrData,
  buildCameraConstraints,
  stopAllTracks,
  buildScanOptions,
};
