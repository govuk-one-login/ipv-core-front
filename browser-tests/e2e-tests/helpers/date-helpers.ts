const MILLISECONDS_IN_A_DAY = 24 * 60 * 60 * 1000;

const padToTwoDigits = (value: number): string =>
  String(value).padStart(2, "0");

export const getIsoDateOffsetByDays = (days: number): string => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + days);
  return `${date.getUTCFullYear()}-${padToTwoDigits(date.getUTCMonth() + 1)}-${padToTwoDigits(date.getUTCDate())}`;
};

export const getUnixTimestampOffsetByDays = (days: number): number =>
  Math.floor((Date.now() + days * MILLISECONDS_IN_A_DAY) / 1000);
