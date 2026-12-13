/**
 * Live GitHub star counts for the open-source section.
 *
 * Fetched from the public REST API and cached by Next's data cache, so the
 * home page is regenerated with fresh counts at most every
 * `STARS_REVALIDATE_SECONDS` without a redeploy. If the request fails — no
 * network at build time, or the unauthenticated rate limit (60 requests an
 * hour per IP) — the hand-set `stars` in `content/profile.ts` is shown
 * instead, so a GitHub outage never breaks the build.
 *
 * Set `GITHUB_TOKEN` (any read-only token) in the Vercel project to lift the
 * rate limit; it is optional.
 */

export const STARS_REVALIDATE_SECONDS = 60 * 60 * 6

const REPO_URL = /^https:\/\/github\.com\/([^/]+)\/([^/#?]+)\/?$/

export async function getStars(href: string, fallback?: number): Promise<number | undefined> {
  const match = REPO_URL.exec(href)
  if (!match) return fallback
  const [, owner, repo] = match

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  }
  const token = process.env.GITHUB_TOKEN
  if (token) headers.Authorization = `Bearer ${token}`

  try {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
      headers,
      next: { revalidate: STARS_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) return fallback
    const data = (await res.json()) as { stargazers_count?: unknown }
    return typeof data.stargazers_count === 'number' ? data.stargazers_count : fallback
  } catch {
    return fallback
  }
}
