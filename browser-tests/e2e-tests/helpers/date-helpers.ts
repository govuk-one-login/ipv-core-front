const MILLISECONDS_IN_A_DAY = 24 * 60 * 60 * 1000;

export const getIsoDateOffsetByDays = (days: number): string => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().split("T")[0];
};

export const getUnixTimestampOffsetByDays = (days: number): number =>
  Math.floor((Date.now() + days * MILLISECONDS_IN_A_DAY) / 1000);
