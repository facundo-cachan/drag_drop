const DATE_UNITS: { unit: Intl.RelativeTimeFormatUnit; seconds: number }[] = [
  { unit: "year", seconds: 31536000 },
  { unit: "month", seconds: 2592000 },
  { unit: "day", seconds: 86400 },
  { unit: "hour", seconds: 3600 },
  { unit: "minute", seconds: 60 },
];

export const timeAgo = (date: Date): string => {
  const diffInSeconds = Math.floor(
    (new Date().getTime() - date.getTime()) / 1000,
  );
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

  for (const { unit, seconds } of DATE_UNITS) {
    if (Math.abs(diffInSeconds) >= seconds) {
      return rtf.format(-Math.floor(diffInSeconds / seconds), unit);
    }
  }

  return rtf.format(-diffInSeconds, "second");
};
