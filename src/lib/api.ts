// 예: src/lib/api.ts
export const fetchOverview = async () => {
  const r = await fetch('/data/overview.json');
  return r.json();
};
