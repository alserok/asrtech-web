/**
 * Build-time GitHub lookups for the static site.
 *
 * Astro runs this while generating pages, so the numbers are baked into the
 * HTML — no client-side fetch, no rate limits at runtime. Every failure
 * (offline build, API rate limit) degrades to `null` / `[]` so the site
 * still builds without network access.
 */

export interface Release {
  tag: string;
  name: string;
  url: string;
  /** Published date as YYYY-MM-DD, or null for drafts/undated tags. */
  date: string | null;
  prerelease: boolean;
}

const cache = new Map<string, Promise<unknown>>();

function cached<T>(key: string, load: () => Promise<T>): Promise<T> {
  let pending = cache.get(key) as Promise<T> | undefined;
  if (!pending) {
    pending = load().catch(() => null as unknown as T);
    cache.set(key, pending);
  }
  return pending;
}

function apiPath(repoUrl: string, endpoint: string): string | null {
  try {
    const path = new URL(repoUrl).pathname.replace(/\/$/, '');
    return `https://api.github.com/repos${path}${endpoint}`;
  } catch {
    return null;
  }
}

function headers(): Record<string, string> {
  const h: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'asrtech-web-build',
  };
  // CI provides GITHUB_TOKEN, which raises the API quota from 60 to 5000/h.
  const token = process.env.GITHUB_TOKEN;
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

/** Star count for a repository URL, or null if it could not be fetched. */
export function fetchStars(repoUrl: string): Promise<number | null> {
  return cached(`stars:${repoUrl}`, async () => {
    const url = apiPath(repoUrl, '');
    if (!url) return null;
    const res = await fetch(url, { headers: headers() });
    if (!res.ok) return null;
    const data = (await res.json()) as { stargazers_count?: number };
    return typeof data.stargazers_count === 'number'
      ? data.stargazers_count
      : null;
  });
}

/** Newest published releases for a repository URL (empty on failure/none). */
export function fetchReleases(repoUrl: string): Promise<Release[]> {
  return cached(`releases:${repoUrl}`, async () => {
    const url = apiPath(repoUrl, '/releases?per_page=10');
    if (!url) return [];
    const res = await fetch(url, { headers: headers() });
    if (!res.ok) return [];
    const data = (await res.json()) as Array<{
      tag_name?: string;
      name?: string;
      html_url?: string;
      published_at?: string | null;
      draft?: boolean;
      prerelease?: boolean;
    }>;
    if (!Array.isArray(data)) return [];
    return data
      .filter((r) => !r.draft && r.tag_name)
      .map((r) => ({
        tag: r.tag_name as string,
        name: r.name || (r.tag_name as string),
        url: r.html_url || '',
        date: r.published_at ? r.published_at.slice(0, 10) : null,
        prerelease: Boolean(r.prerelease),
      }));
  });
}
