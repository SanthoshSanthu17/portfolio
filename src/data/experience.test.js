import { strict as assert } from "node:assert";
import { test } from "node:test";
import { formatExperience, getExperience } from "./experience.js";

test("matches the supplied experience and advances each day", () => {
  assert.deepEqual(getExperience(new Date("2026-12-07T06:00:00Z")), {
    years: 4, months: 11, days: 16,
  });
  assert.deepEqual(getExperience(new Date("2026-12-08T06:00:00Z")), {
    years: 4, months: 11, days: 17,
  });
});

test("uses the India calendar date at midnight and rolls over anniversaries", () => {
  assert.equal(formatExperience(getExperience(new Date("2026-12-20T18:29:59Z"))).short, "4y 11m 29d");
  assert.equal(formatExperience(getExperience(new Date("2026-12-20T18:30:00Z"))).short, "5y 0m 0d");
  assert.equal(formatExperience(getExperience(new Date("2027-01-01T06:00:00Z"))).long, "5 years, 0 months, 11 days");
});

test("handles leap-year month lengths", () => {
  assert.equal(formatExperience(getExperience(new Date("2024-03-20T06:00:00Z"))).short, "2y 2m 28d");
  assert.equal(formatExperience(getExperience(new Date("2024-03-21T06:00:00Z"))).short, "2y 3m 0d");
});
