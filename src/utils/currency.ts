export function formatFRW(amount: number): string {
  if (isNaN(amount)) return '0 FRW';
  return `${Math.round(amount).toLocaleString('en-US')} FRW`;
}
