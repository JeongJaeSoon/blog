/**
 * Locale-invariant facts: dates, URLs, repository names, tech stacks, star counts.
 *
 * Anything translatable — job titles, summaries, descriptions, skills — lives
 * in `content/i18n/<locale>.ts`, keyed by the `id` fields declared here. That
 * way a date or a repository name is stored exactly once and cannot drift
 * between languages.
 *
 * Editing rule: only put things here that are verifiable from a public source
 * (GitHub, a talk, a published post) or that you are happy to show a recruiter.
 * Nothing internal, nothing about compensation.
 */

export type Link = {
  label: string
  href: string
  /** Shown next to the link when the page is printed. Keep it to a handle. */
  handle?: string
}

export type Role = {
  /** Key into `dictionary.experience[jobId].roles`. */
  id: string
  /** `YYYY-MM`. Omit `end` for the current role. */
  start: string
  end?: string
}

export type Job = {
  /** Key into `dictionary.experience` — the display name lives there. */
  id: string
  href?: string
  start: string
  end?: string
  roles?: Role[]
}

export type Project = {
  /** Key into `dictionary.projects`. Also the displayed repository name. */
  id: string
  href: string
  stack: string[]
  /**
   * Fallback star count, shown only when the live count from GitHub cannot be
   * fetched (see `lib/github.ts`). Omit rather than guess.
   */
  stars?: number
}

export type Education = {
  /** Key into `dictionary.education`. */
  id: string
  /** Omit when only the graduation is known. */
  start?: string
  end?: string
}

export const identity = {
  name: 'JaeSoon Jeong',
  /** Shown after the name, e.g. how people actually address you. */
  alias: 'jason',
  avatar: '/avatar.jpg',
  links: [
    { label: 'GitHub', href: 'https://github.com/JeongJaeSoon', handle: '@JeongJaeSoon' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/JeongJaeSoon/', handle: '/in/JeongJaeSoon' },
    { label: 'X', href: 'https://x.com/dev_soon0_0', handle: '@dev_soon0_0' },
    { label: 'Threads', href: 'https://www.threads.com/@dev_soon.0_0', handle: '@dev_soon.0_0' },
    { label: 'Speaker Deck', href: 'https://speakerdeck.com/jeongjaesoon', handle: '/jeongjaesoon' },
    { label: 'Email', href: 'mailto:94jaesoon.jeong@gmail.com', handle: '94jaesoon.jeong@gmail.com' },
  ] satisfies Link[],
  /** Repository listing linked from the open-source section. */
  repositories: 'https://github.com/JeongJaeSoon?tab=repositories',
  /** Slide listing linked from the talks section. */
  decks: 'https://speakerdeck.com/jeongjaesoon',
} as const

export const experience: Job[] = [
  {
    id: 'freee',
    href: 'https://corp.freee.co.jp/',
    start: '2023-11',
    roles: [
      { id: 'core-ai-platform', start: '2027-01' },
      { id: 'ai-platform', start: '2026-01', end: '2026-12' },
      { id: 'ai-driven-dev', start: '2025-07', end: '2025-12' },
      { id: 'accounting-db', start: '2024-07', end: '2025-06' },
      { id: 'invoicing', start: '2023-11', end: '2025-06' },
    ],
  },
  { id: 'xenia', start: '2026-11' },
  {
    id: 'lifull',
    href: 'https://lifull.com/',
    start: '2022-04',
    end: '2023-10',
    roles: [
      { id: 'generative-ai', start: '2023-05', end: '2023-10' },
      { id: 'product-engineering', start: '2022-04', end: '2023-09' },
    ],
  },
]

export const education: Education[] = [
  { id: 'koreacu', start: '2025-03', end: '2026-08' },
  { id: 'yeungjin', start: '2013-03', end: '2022-02' },
]

/** Public repositories worth showing. Star counts are fetched live from GitHub. */
export const projects: Project[] = [
  {
    id: 'agent-guard',
    href: 'https://github.com/94soon/agent-guard',
    stack: ['Shell', 'gitleaks', 'GitHub Actions'],
    stars: 24,
  },
  {
    id: 'freee-mcp',
    href: 'https://github.com/freee/freee-mcp',
    stack: ['TypeScript', 'MCP', 'OAuth 2.0', 'Bun'],
  },
  {
    id: 'werft',
    href: 'https://github.com/JeongJaeSoon/werft',
    stack: ['TypeScript', 'Bun', 'Claude Agent SDK', 'PostgreSQL', 'Kubernetes'],
  },
  {
    id: 'terraform-provider-claude-enterprise',
    href: 'https://github.com/JeongJaeSoon/terraform-provider-claude-enterprise',
    stack: ['Go', 'Terraform'],
  },
]

export type Publication = {
  /** Key into `dictionary.publications`, where the title is translated. */
  id: string
  /** Title in the language it was published in — shown alongside translations. */
  originalTitle: string
  href: string
  /** Where it was published — shown verbatim, not translated. */
  outlet: string
  /**
   * `YYYY-MM-DD` when the exact day is known, `YYYY-MM` when only the month
   * is. Month precision is deliberate: freee's URLs carry no date and the
   * site is unreachable from the build environment, so the day would be a
   * guess. Rendering follows whichever precision is given.
   */
  date: string
  /** Language the article itself is written in. */
  lang: 'en' | 'ko' | 'ja'
}

export type Talk = {
  /** Key into `dictionary.talks`, where the title is translated. */
  id: string
  /** Title in the language it was delivered in. */
  originalTitle: string
  /** Slide deck. Omit when no public deck exists; the title then shows unlinked. */
  href?: string
  /** Event it was given at — shown verbatim, not translated. */
  event: string
  /** `YYYY-MM-DD` or `YYYY-MM`, same precision rule as publications. */
  date: string
  lang: 'en' | 'ko' | 'ja'
}

/**
 * Conference and meetup talks.
 *
 * Speaker Deck hosts the slides (see `identity.decks`). Individual entries link
 * directly to the verified deck whenever one is available.
 */
export const talks: Talk[] = [
  {
    id: 'freee-ai-native-engineering-career',
    originalTitle:
      'AI時代を生き抜くエンジニアキャリアの築き方 (AI-Native 時代、エンジニアという道は 「最大の挑戦の場」となる) / Building an Engineering Career to Thrive in the Age of AI (In the AI-Native Era, the Path of Engineering Becomes the Ultimate Arena of Challenge)',
    href: 'https://speakerdeck.com/jeongjaesoon/aishi-dai-wosheng-kiba-kuenziniakiyarianozhu-kifang',
    event: 'recursion',
    date: '2025-09-10',
    lang: 'ja',
  },
  {
    id: 'freee-opensearch-full-indexing',
    originalTitle:
      'OpenSearch Full-Indexing : 予期せぬ挑戦とその解決策 / OpenSearch Full-Indexing : Unexpected Challenges and Solutions',
    href: 'https://speakerdeck.com/jeongjaesoon/opensearch-full-indexing-unexpected-challenges-and-solutions',
    event: 'freee 技術の日 2024',
    // The presentation date is printed on the first slide.
    date: '2024-05-31',
    lang: 'ja',
  },
  {
    id: 'qiita-bash-claude-code',
    originalTitle: 'Qiita Bash「キミたちはClaude Codeをどう使いこなす？」LT 登壇資料',
    href:
      'https://speakerdeck.com/jeongjaesoon/freee-no-aiqu-dong-kai-fa-noquan-she-zhan-kai-wozhi-eru-claude-code-huo-yong-noli-ce-how-freee-uses-claude-code-to-drive-and-scale-ai-driven-development-across-the-entire-organization',
    event: 'Qiita Bash',
    // The date is in the event itself, not inferred.
    date: '2025-11-14',
    lang: 'ja',
  },
  {
    id: 'stech-fes-2025',
    // No public deck, so this entry is listed by name only.
    originalTitle: 'STECH FES 2025',
    event: 'STECH FES 2025',
    date: '2025-11-15',
    lang: 'ja',
  },
]

/**
 * Articles written for someone else's publication — company engineering
 * blogs, guest posts. Ordered newest first at render time.
 *
 * Rule: a publication only goes in here once its real date is known. An
 * approximate date on a résumé is worse than no entry.
 */
export const publications: Publication[] = [
  {
    id: 'freee-ai-platform-2026',
    originalTitle: 'freee の AIプラットフォーム、この1年を振り返る',
    href: 'https://developers.freee.co.jp/entry/freee-ai-platform-2026',
    outlet: 'freee Developers Hub',
    date: '2026-12-25',
    lang: 'ja',
  },
  {
    id: 'freee-claude-enterprise-scim',
    originalTitle:
      'Claude Enterprise を全社に安全に展開するために、SCIM × IaC で権限運用を整備した話',
    href: 'https://developers.freee.co.jp/entry/freee-claude-enterprise-scim',
    outlet: 'freee Developers Hub',
    date: '2026-05',
    lang: 'ja',
  },
  {
    id: 'freee-ai-driven-development-report',
    originalTitle: '数字で振り返る freee の AI 駆動開発 - 後編',
    href: 'https://developers.freee.co.jp/entry/ai-driven-development-2025-report',
    outlet: 'freee Developers Hub',
    date: '2025-12',
    lang: 'ja',
  },
  {
    id: 'freee-ai-driven-development-01',
    originalTitle: 'AI駆動開発へ。freee は開発環境をどう進化させているか？- 前編',
    href: 'https://developers.freee.co.jp/entry/ai-driven-development-01',
    outlet: 'freee Developers Hub',
    date: '2025-09',
    lang: 'ja',
  },
  {
    id: 'freee-invoice-email-abuse',
    originalTitle:
      'より良いプロダクトを目指して、freee 請求書のメール送付機能不正利用防止対策の話',
    href: 'https://developers.freee.co.jp/entry/freee-invoice-enhance-email-delivery',
    outlet: 'freee Developers Hub',
    date: '2024-12',
    lang: 'ja',
  },
  {
    id: 'freee-desk-2023',
    originalTitle: '大崎に引越ししてきたので、デスク環境をアップグレード',
    href: 'https://developers.freee.co.jp/entry/jason-desk-2023',
    outlet: 'freee Developers Hub',
    date: '2023-12',
    lang: 'ja',
  },
  {
    id: 'lifull-info-power',
    originalTitle: 'エンジニアの情報力を向上するためのLIFULLの活動',
    href: 'https://www.lifull.blog/entry/2023/02/13/090000',
    outlet: 'LIFULL Creators Blog',
    date: '2023-02-13',
    lang: 'ja',
  },
  {
    id: 'lifull-remote-abroad',
    originalTitle: '新卒韓国人エンジニアの外国生活×リモートワーク',
    href: 'https://www.lifull.blog/entry/2022/08/24/100949',
    outlet: 'LIFULL Creators Blog',
    date: '2022-08-24',
    lang: 'ja',
  },
]


/**
 * WakaTime coding stats.
 *
 * The dashboard itself is private, so nothing is rendered until you paste in
 * a *share* embed. Create one at wakatime.com → Settings → Embeddable Charts,
 * then drop the `.svg` URLs here. Leave the array empty to hide the section.
 */
export type Community = {
  /** Key into `dictionary.community`, where the name and role are translated. */
  id: string
  href?: string
}

/** Communities you help run. Member counts must match a public source. */
export const community: Community[] = [{ id: 'jtcl' }]

export const codingStats: { title: string; svg: string }[] = [
  // { title: 'Languages · last 30 days', svg: 'https://wakatime.com/share/@you/xxxx.svg' },
]
