const {
  GUEST_IMAGE_BASE_URL,
  findGuestByQrCode,
  renderGuestHTML,
  renderNotFoundHTML,
  renderErrorHTML,
  isValidQrCode,
  isValidGuest,
  buildLogoUrl,
} = require("../src/guestUtils");

const sampleGuests = [
  {
    id: "hgn32ght455jkkkf23vb",
    name: "DINA KIDS FOUNDATION",
    url: "https://uganda.dinafoundation.com",
    tel: "0741934897",
    logo: "Dina.png",
  },
  {
    id: "2378c7d6e5f4g3h2",
    name: "John Doe",
    url: "https://example.com",
    tel: "0701234567",
    logo: "johndoe.png",
  },
  {
    id: "fb78c7d6e5f4g3h2",
    name: "katamba Doe",
    url: "https://example.com",
    tel: "0701234524",
    logo: "johndoe.png",
  },
];

// --------------- findGuestByQrCode ---------------

describe("findGuestByQrCode", () => {
  it("returns the correct guest when given a matching QR code", () => {
    const guest = findGuestByQrCode(sampleGuests, "hgn32ght455jkkkf23vb");
    expect(guest).toBeDefined();
    expect(guest.name).toBe("DINA KIDS FOUNDATION");
  });

  it("returns the second guest for a different QR code", () => {
    const guest = findGuestByQrCode(sampleGuests, "2378c7d6e5f4g3h2");
    expect(guest).toBeDefined();
    expect(guest.name).toBe("John Doe");
  });

  it("returns undefined when no guest matches", () => {
    expect(findGuestByQrCode(sampleGuests, "nonexistent")).toBeUndefined();
  });

  it("returns undefined for an empty string QR code", () => {
    expect(findGuestByQrCode(sampleGuests, "")).toBeUndefined();
  });

  it("returns undefined when guests array is empty", () => {
    expect(findGuestByQrCode([], "hgn32ght455jkkkf23vb")).toBeUndefined();
  });

  it("returns undefined when guests is not an array", () => {
    expect(findGuestByQrCode(null, "abc")).toBeUndefined();
    expect(findGuestByQrCode(undefined, "abc")).toBeUndefined();
    expect(findGuestByQrCode("string", "abc")).toBeUndefined();
  });

  it("returns undefined when qrCode is not a string", () => {
    expect(findGuestByQrCode(sampleGuests, null)).toBeUndefined();
    expect(findGuestByQrCode(sampleGuests, 123)).toBeUndefined();
    expect(findGuestByQrCode(sampleGuests, undefined)).toBeUndefined();
  });

  it("is case-sensitive", () => {
    expect(
      findGuestByQrCode(sampleGuests, "HGN32GHT455JKKKF23VB")
    ).toBeUndefined();
  });
});

// --------------- renderGuestHTML ---------------

describe("renderGuestHTML", () => {
  it("renders guest name, phone, url, and logo", () => {
    const html = renderGuestHTML(sampleGuests[0]);
    expect(html).toContain("DINA KIDS FOUNDATION");
    expect(html).toContain("0741934897");
    expect(html).toContain("https://uganda.dinafoundation.com");
    expect(html).toContain("Dina.png");
  });

  it("includes an anchor tag with target=_blank for the URL", () => {
    const html = renderGuestHTML(sampleGuests[1]);
    expect(html).toContain('target="_blank"');
    expect(html).toContain('href="https://example.com"');
  });

  it("includes an img tag with width 100", () => {
    const html = renderGuestHTML(sampleGuests[0]);
    expect(html).toContain('width="100"');
    expect(html).toContain(`${GUEST_IMAGE_BASE_URL}Dina.png`);
  });

  it("returns not-found HTML when guest is null", () => {
    const html = renderGuestHTML(null);
    expect(html).toContain("Guest not found!");
  });

  it("returns not-found HTML when guest is undefined", () => {
    const html = renderGuestHTML(undefined);
    expect(html).toContain("Guest not found!");
  });

  it("returns not-found HTML when guest has no name", () => {
    const html = renderGuestHTML({ id: "abc" });
    expect(html).toContain("Guest not found!");
  });
});

// --------------- renderNotFoundHTML ---------------

describe("renderNotFoundHTML", () => {
  it("returns HTML containing the not-found message", () => {
    const html = renderNotFoundHTML();
    expect(html).toContain("Guest not found!");
  });

  it("applies red colour styling", () => {
    expect(renderNotFoundHTML()).toContain('color: red');
  });
});

// --------------- renderErrorHTML ---------------

describe("renderErrorHTML", () => {
  it("returns HTML containing the error message", () => {
    const html = renderErrorHTML();
    expect(html).toContain("Error fetching guest details.");
  });

  it("applies red colour styling", () => {
    expect(renderErrorHTML()).toContain('color: red');
  });
});

// --------------- isValidQrCode ---------------

describe("isValidQrCode", () => {
  it("returns true for a non-empty string", () => {
    expect(isValidQrCode("abc123")).toBe(true);
  });

  it("returns false for an empty string", () => {
    expect(isValidQrCode("")).toBe(false);
  });

  it("returns false for a whitespace-only string", () => {
    expect(isValidQrCode("   ")).toBe(false);
  });

  it("returns false for null", () => {
    expect(isValidQrCode(null)).toBe(false);
  });

  it("returns false for a number", () => {
    expect(isValidQrCode(42)).toBe(false);
  });

  it("returns false for undefined", () => {
    expect(isValidQrCode(undefined)).toBe(false);
  });

  it("returns false for an object", () => {
    expect(isValidQrCode({})).toBe(false);
  });
});

// --------------- isValidGuest ---------------

describe("isValidGuest", () => {
  it("returns true for a valid guest object", () => {
    expect(isValidGuest(sampleGuests[0])).toBe(true);
  });

  it("returns false when a required field is missing", () => {
    expect(isValidGuest({ id: "x", name: "y", tel: "z", url: "u" })).toBe(
      false
    );
  });

  it("returns false when a field is empty string", () => {
    expect(
      isValidGuest({ id: "", name: "A", tel: "1", url: "u", logo: "l" })
    ).toBe(false);
  });

  it("returns false for null", () => {
    expect(isValidGuest(null)).toBe(false);
  });

  it("returns false for non-object types", () => {
    expect(isValidGuest("string")).toBe(false);
    expect(isValidGuest(123)).toBe(false);
    expect(isValidGuest(undefined)).toBe(false);
  });

  it("returns false when a field is a number instead of string", () => {
    expect(
      isValidGuest({ id: "x", name: "y", tel: 12345, url: "u", logo: "l" })
    ).toBe(false);
  });
});

// --------------- buildLogoUrl ---------------

describe("buildLogoUrl", () => {
  it("prepends the base URL to a logo filename", () => {
    expect(buildLogoUrl("Dina.png")).toBe(`${GUEST_IMAGE_BASE_URL}Dina.png`);
  });

  it("returns empty string for an empty logo", () => {
    expect(buildLogoUrl("")).toBe("");
  });

  it("returns empty string for whitespace-only logo", () => {
    expect(buildLogoUrl("   ")).toBe("");
  });

  it("returns empty string for null", () => {
    expect(buildLogoUrl(null)).toBe("");
  });

  it("returns empty string for non-string input", () => {
    expect(buildLogoUrl(42)).toBe("");
    expect(buildLogoUrl(undefined)).toBe("");
  });
});
