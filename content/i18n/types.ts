/**
 * The translation contract.
 *
 * Every locale file implements `Dictionary` exactly, so a missing or renamed
 * key fails `bun run build` rather than rendering a blank. Only *translatable
 * prose* lives here — dates, URLs, repository names, tech stacks and star counts
 * stay in `content/profile.ts` so a fact is never stored three times.
 *
 * The `Record` keys below are the ids declared in `content/profile.ts`.
 */

export type RoleText = {
  title: string
  /** Role-specific job title, distinct from the department or team name. */
  position?: string
  summary: string
  /** Highlights under short labels, rendered above `highlights`. */
  groups?: HighlightGroup[]
  highlights: string[]
}

export type HighlightGroup = {
  label: string
  items: string[]
}

export type JobText = {
  /**
   * Company name as it should read in this language — legal forms differ
   * (`freee K.K.` / `freee株式会社`, `LIFULL Co., Ltd.` / `株式会社LIFULL`).
   */
  company: string
  /** Résumé job title. Empty string hides the line. */
  position: string
  /**
   * Where the job was, translated — e.g. "Tokyo, Japan" / "도쿄, 일본".
   * Empty string hides the line.
   */
  location: string
  /** One-line description, for a job that is not broken down into roles. */
  summary?: string
  roles?: Record<string, RoleText>
}

export type EducationText = {
  school: string
  /** Empty string hides it. */
  degree: string
  note: string
}

export type CommunityText = {
  name: string
  role: string
  description: string
}

export type SkillGroup = {
  group: string
  items: string[]
}

export type Dictionary = {
  site: {
    title: string
    description: string
  }
  nav: {
    about: string
    blog: string
  }
  sections: {
    experience: string
    openSource: string
    skills: string
    education: string
    writing: string
    publications: string
    talks: string
    community: string
    codingActivity: string
  }
  ui: {
    allPosts: string
    allRepositories: string
    allDecks: string
    /**
     * Rendered as `{readingTimePrefix}{n}{minRead}` with no added spacing, so
     * each language controls its own: English needs a leading space
     * (`5 min read`), Korean and Japanese do not (`5분 읽기`, `約5分`).
     */
    minRead: string
    readingTimePrefix: string
    noPosts: string
    backHome: string
    notFoundTitle: string
    draft: string
    language: string
    present: string
  }
  profile: {
    headline: string
    org: string
    /**
     * Where you are and where you are from, as one line. Deliberately not
     * assembled from parts: "Tokyo — from Daegu" only works in English word
     * order, while Korean and Japanese put the origin before the marker.
     */
    locationLine: string
    about: string[]
  }
  experience: Record<string, JobText>
  /** Project id → one-line description. */
  projects: Record<string, string>
  /**
   * Publication id → its title in this language. The original-language title
   * is always kept alongside the translation at render time, so a reader can
   * still find the source article.
   */
  publications: Record<string, string>
  /** Talk id → its title in this language. */
  talks: Record<string, string>
  education: Record<string, EducationText>
  /** Community id → name, role and one-line description. */
  community: Record<string, CommunityText>
  skills: SkillGroup[]
}
