// This calculation anchor reproduces the supplied total on December 7, 2026;
// it is not presented as an employment start date.
const EXPERIENCE_ANCHOR = { year: 2021, month: 12, day: 21 };
const indiaDateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

export function getExperience(now = new Date()) {
  const parts = Object.fromEntries(
    indiaDateFormatter.formatToParts(now).map(({ type, value }) => [type, value]),
  );
  const year = Number(parts.year);
  const month = Number(parts.month);
  const day = Number(parts.day);
  let years = year - EXPERIENCE_ANCHOR.year;
  let months = month - EXPERIENCE_ANCHOR.month;
  let days = day - EXPERIENCE_ANCHOR.day;

  if (days < 0) {
    months -= 1;
    days += new Date(Date.UTC(year, month - 1, 0)).getUTCDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { years, months, days };
}

export function formatExperience({ years, months, days }) {
  const label = (value, unit) => `${value} ${unit}${value === 1 ? "" : "s"}`;
  return {
    short: `${years}y ${months}m ${days}d`,
    long: [label(years, "year"), label(months, "month"), label(days, "day")].join(", "),
  };
}
