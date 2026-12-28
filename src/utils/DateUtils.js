const picnicDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function formatPicnicDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return picnicDateFormatter.format(new Date(Date.UTC(year, month - 1, day)));
}

const picnicTimeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "UTC",
});

export function formatPicnicTime(value) {
  return picnicTimeFormatter.format(new Date(`1970-01-01T${value}:00Z`));
}
