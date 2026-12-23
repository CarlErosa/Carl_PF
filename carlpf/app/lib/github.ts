export const GITHUB_USER = 'CarlErosa';

export interface Contributions {
  total: string;
  /** Activity level 0-4 per day, oldest first, starting on a Sunday. */
  levels: number[];
}

export function parseContributions(html: string): Contributions | null {
  const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1];
  const days = [...html.matchAll(/<td\b[^>]*\bdata-date=[^>]*>/g)]
    .map(([tag]) => ({
      date: tag.match(/data-date="([^"]+)"/)?.[1] ?? '',
      level: Number(tag.match(/data-level="([0-4])"/)?.[1] ?? 0),
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  return total && days.length > 0 ? { total, levels: days.map((day) => day.level) } : null;
}

// shortcut: reads GitHub's public calendar HTML, switch to the GraphQL API (needs a token) if the markup changes.
export async function getContributions(): Promise<Contributions | null> {
  try {
    const response = await fetch(`https://github.com/users/${GITHUB_USER}/contributions`, {
      next: { revalidate: 21600 },
      signal: AbortSignal.timeout(5000),
    });
    return response.ok ? parseContributions(await response.text()) : null;
  } catch {
    return null;
  }
}
