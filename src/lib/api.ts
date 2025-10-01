// src/lib/api.ts
export const fetchOverview = async () => {
  const r = await fetch('/data/overview.json', { cache: 'no-store' });
  if (!r.ok) throw new Error('overview failed');
  return r.json();
};
