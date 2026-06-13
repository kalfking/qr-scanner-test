const {
  extractQrData,
  buildCameraConstraints,
  stopAllTracks,
  buildScanOptions,
} = require("../src/scannerUtils");

// --------------- extractQrData ---------------

describe("extractQrData", () => {
  it("returns the data string from a valid jsQR result", () => {
    expect(extractQrData({ data: "abc123" })).toBe("abc123");
  });

  it("returns null when the result is null", () => {
    expect(extractQrData(null)).toBeNull();
  });

  it("returns null when the result is undefined", () => {
    expect(extractQrData(undefined)).toBeNull();
  });

  it("returns null when data is an empty string", () => {
    expect(extractQrData({ data: "" })).toBeNull();
  });

  it("returns null when data is missing", () => {
    expect(extractQrData({})).toBeNull();
  });

  it("returns null when data is not a string", () => {
    expect(extractQrData({ data: 42 })).toBeNull();
    expect(extractQrData({ data: null })).toBeNull();
  });

  it("returns null for a primitive argument", () => {
    expect(extractQrData("string")).toBeNull();
    expect(extractQrData(0)).toBeNull();
    expect(extractQrData(false)).toBeNull();
  });
});

// --------------- buildCameraConstraints ---------------

describe("buildCameraConstraints", () => {
  it('defaults to "environment" facing mode', () => {
    const c = buildCameraConstraints("environment");
    expect(c).toEqual({ video: { facingMode: "environment" } });
  });

  it('accepts "user" facing mode', () => {
    const c = buildCameraConstraints("user");
    expect(c).toEqual({ video: { facingMode: "user" } });
  });

  it('falls back to "environment" for unknown modes', () => {
    expect(buildCameraConstraints("rear")).toEqual({
      video: { facingMode: "environment" },
    });
    expect(buildCameraConstraints(undefined)).toEqual({
      video: { facingMode: "environment" },
    });
    expect(buildCameraConstraints(null)).toEqual({
      video: { facingMode: "environment" },
    });
  });
});

// --------------- stopAllTracks ---------------

describe("stopAllTracks", () => {
  it("calls stop on every track", () => {
    const track1 = { stop: jest.fn() };
    const track2 = { stop: jest.fn() };
    const stream = { getTracks: () => [track1, track2] };

    stopAllTracks(stream);
    expect(track1.stop).toHaveBeenCalledTimes(1);
    expect(track2.stop).toHaveBeenCalledTimes(1);
  });

  it("does nothing when stream is null", () => {
    expect(() => stopAllTracks(null)).not.toThrow();
  });

  it("does nothing when stream is undefined", () => {
    expect(() => stopAllTracks(undefined)).not.toThrow();
  });

  it("handles a stream with no tracks", () => {
    const stream = { getTracks: () => [] };
    expect(() => stopAllTracks(stream)).not.toThrow();
  });

  it("skips tracks without a stop method", () => {
    const track = {};
    const stream = { getTracks: () => [track] };
    expect(() => stopAllTracks(stream)).not.toThrow();
  });
});

// --------------- buildScanOptions ---------------

describe("buildScanOptions", () => {
  it('returns dontInvert when invert is false', () => {
    expect(buildScanOptions(false)).toEqual({
      inversionAttempts: "dontInvert",
    });
  });

  it('returns attemptBoth when invert is true', () => {
    expect(buildScanOptions(true)).toEqual({
      inversionAttempts: "attemptBoth",
    });
  });

  it('returns dontInvert for falsy values', () => {
    expect(buildScanOptions(0)).toEqual({ inversionAttempts: "dontInvert" });
    expect(buildScanOptions(null)).toEqual({
      inversionAttempts: "dontInvert",
    });
    expect(buildScanOptions(undefined)).toEqual({
      inversionAttempts: "dontInvert",
    });
  });

  it('returns attemptBoth for truthy values', () => {
    expect(buildScanOptions(1)).toEqual({ inversionAttempts: "attemptBoth" });
    expect(buildScanOptions("yes")).toEqual({
      inversionAttempts: "attemptBoth",
    });
  });
});
