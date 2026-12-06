/** Cifras vivas de GitHub: las genera `scripts/update-stats.sh` (action programada) en data/stats.json. */
export async function loadLiveStats() {
  try {
    const res = await fetch('data/stats.json', { cache: 'no-cache' });
    if (!res.ok) return null;
    const data = await res.json();
    const prs = data?.prs;
    const counts = [prs?.merged, prs?.open, prs?.closed];
    if (!/^[\w-]+$/.test(data?.login ?? '') ||
        !/^\d{4}-\d{2}-\d{2}$/.test(data.updated ?? '') ||
        !counts.every((count) => Number.isSafeInteger(count) && count >= 0) ||
        prs.total !== counts.reduce((sum, count) => sum + count, 0) ||
        !Array.isArray(prs.items) || prs.items.length !== prs.total ||
        !prs.items.every((item) => typeof item?.url === 'string' &&
          typeof item.title === 'string' && ['merged', 'open', 'closed'].includes(item.status))) return null;
    return data;
  } catch {
    return null;
  }
}

export function buildStats({ live, writeups }) {
  const reports = {
    value: String(writeups.length),
    label: { es: 'informes técnicos', en: 'technical write-ups' },
  };
  if (!live) return [reports];
  const query = `author:${live.login} is:pr is:merged is:public -user:${live.login}`;
  return [
    {
      value: String(live.prs.merged),
      label: { es: 'pull requests públicos fusionados en proyectos ajenos', en: 'public pull requests merged into other people’s projects' },
      href: `https://github.com/search?q=${encodeURIComponent(query)}&type=pullrequests`,
    },
    reports,
  ];
}

/** Actualiza estado y título de las contribuciones destacadas con lo que dice GitHub. */
export function mergeContributions(curated, live) {
  if (!live) return curated;
  const byUrl = new Map(live.prs.items.map((p) => [p.url, p]));
  return curated.map((c) => {
    const p = byUrl.get(c.url);
    return p ? { ...c, title: p.title, status: c.keep ? c.status : p.status } : c;
  });
}
