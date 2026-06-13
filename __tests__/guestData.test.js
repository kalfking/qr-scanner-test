const fs = require("fs");
const path = require("path");
const { isValidGuest } = require("../src/guestUtils");

const guestsPath = path.join(__dirname, "..", "data", "guests.json");

describe("data/guests.json", () => {
  let guests;

  beforeAll(() => {
    const raw = fs.readFileSync(guestsPath, "utf-8");
    guests = JSON.parse(raw);
  });

  it("is valid JSON and parses to an array", () => {
    expect(Array.isArray(guests)).toBe(true);
  });

  it("contains at least one guest", () => {
    expect(guests.length).toBeGreaterThan(0);
  });

  it("every guest has a unique id", () => {
    const ids = guests.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("every guest passes the isValidGuest check", () => {
    guests.forEach((guest) => {
      expect(isValidGuest(guest)).toBe(true);
    });
  });

  it("every guest has a non-empty name", () => {
    guests.forEach((guest) => {
      expect(typeof guest.name).toBe("string");
      expect(guest.name.trim().length).toBeGreaterThan(0);
    });
  });

  it("every guest URL starts with http", () => {
    guests.forEach((guest) => {
      expect(guest.url).toMatch(/^https?:\/\//);
    });
  });

  it("every guest logo ends with an image extension", () => {
    guests.forEach((guest) => {
      expect(guest.logo).toMatch(/\.(png|jpg|jpeg|svg|gif|webp)$/i);
    });
  });
});
