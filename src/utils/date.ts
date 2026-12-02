export function getYear(value: string): number {
  return new Date(value).getUTCFullYear();
}
