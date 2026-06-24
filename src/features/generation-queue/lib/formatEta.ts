export function formatDuration(ms: number): string {
  const s = Math.floor(ms / 1000);
  if (s < 60) return `${s}с`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}м ${s % 60}с`;
  return `${Math.floor(m / 60)}ч ${m % 60}м`;
}

export function formatRelativeTime(ts: number): string {
  const diff = Date.now() - ts;
  return formatDuration(diff) + ' назад';
}

export function formatCredits(n: number): string {
  return `${n} кр.`;
}

export function formatProgress(p: number): string {
  return `${Math.round(p)}%`;
}
