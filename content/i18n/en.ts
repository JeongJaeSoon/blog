import type { Dictionary } from './types'

export const en: Dictionary = {
  site: {
    title: 'JaeSoon Jeong — AI Platform Engineer',
    description:
      'AI Platform Engineer in Tokyo. Notes on LLM platforms, agent tooling, and the operational side of shipping AI.',
  },
  nav: {
    about: 'About',
    blog: 'Blog',
  },
  sections: {
    experience: 'Experience',
    openSource: 'Open source',
    skills: 'Skills',
    education: 'Education',
    writing: 'Writing',
    publications: 'Published elsewhere',
    talks: 'Talks',
    community: 'Community',
    codingActivity: 'Coding activity',
  },
  ui: {
    allPosts: 'All posts',
    allRepositories: 'All repositories',
    allDecks: 'All decks',
    minRead: ' min read',
    readingTimePrefix: '',
    noPosts: 'No posts yet.',
    backHome: 'Back home',
    notFoundTitle: 'This page does not exist.',
    draft: 'draft',
    language: 'Language',
    present: 'Present',
  },
  profile: {
    headline: 'Senior AI Platform Engineer',
    org: 'CAIO Office, freee K.K.',
    locationLine: 'Tokyo, Japan — from Daegu, Korea',
    about: [
      'I am a tech lead building the company-wide AI platform at freee, a company of more than 2,300 employees. I work on the platform, infrastructure, governance, and security that let anyone, from engineering to sales, customer support, and HR, hand work to AI agents with confidence. I also work on enablement, helping each team improve its work.',
      'I now work on the Core AI Platform team, designing the agent runtime, policies and guardrails, and observability so that AI agents can work side by side with people, and evaluating new AI technology and bringing it into use across the company. I also maintain freee’s official open-source MCP server, freee-mcp.',
      'In 2026, on the AI Platform Engineering team, I designed, built, and operated the company-wide LLM gateway and remote MCP gateway, and led the company-wide adoption and governance of generative AI tools. I also set up the internal AI workflow automation platform (n8n) and context pipelines for RAG/MCP, and worked with each department from designing AI workflows and agents to spreading what worked through hands-on sessions and documentation.',
      'Before that, I delivered the receivables and invoicing product at freee end to end. Earlier at LIFULL, I built and operated a web application for searching and viewing archived real-estate listing data, then led PoCs and MVPs applying generative AI and LLMs to improve B2B real-estate operations. That experience of operating real products and validating AI against business value is the foundation I bring to platform work. A feature is not done until it is operable.',
    ],
  },
  experience: {
    freee: {
      company: 'freee K.K.',
      position: 'Senior AI Platform Engineer, Tech Lead — CAIO Office',
      location: 'Tokyo, Japan',
      roles: {
        'core-ai-platform': {
          title: 'Core AI Platform',
          position: 'Senior AI Platform Engineer, Tech Lead',
          summary:
            'I lead the development of core technologies for our AI platform and the exploration of new technology, working toward an environment where AI agents work side by side with people.',
          highlights: [
            'Agent platform: Design and validation of an agent runtime that people can trust with their work',
            'Policy and guardrails: Design of access control, security, and observability',
            'Exploration: Hands-on evaluation of new AI technology, from PoC to production level',
            'Enablement: Guides and sharing practices that bring proven technology to the whole company',
          ],
        },
        'ai-platform': {
          title: 'AI Platform Engineering',
          position: 'Senior AI Platform Engineer, Tech Lead',
          summary:
            'Designed, built, and operated the shared foundation that let every employee and every development team use generative AI safely, and led tool adoption, governance, and education.',
          groups: [
            {
              label: 'Platform',
              items: [
                'Company-wide LLM gateway (Claude, OpenAI, Amazon Bedrock): Claude Code and Codex pass-through, per-user rate limits and monthly caps, and usage and cost dashboards',
                'Remote MCP gateway, with wider MCP integration with external services',
                'Maintainer of freee’s official open-source freee-mcp: worked through legal and IP steps to turn a tool built by an in-house developer into company OSS, then added Streamable HTTP remote MCP and stateless multi-pod support, and hardened OAuth security and observability',
                'Built and operated the internal AI workflow automation platform (n8n), plus context data pipelines with vector databases for RAG and MCP',
              ],
            },
            {
              label: 'Infrastructure & Reliability',
              items: [
                'Infrastructure operations on AWS, Kubernetes, and Terraform',
                'Observability with OpenTelemetry and Datadog',
                'Product SRE work such as SLOs and incident prevention',
              ],
            },
            {
              label: 'Governance',
              items: [
                'Usage standards: policies and guidelines for generative AI and LLMs, approval criteria for each tool, and technical guardrails',
                'Data access: permissions, PII filtering, and audit logs when company data is connected to AI and MCP',
                'AI tool management: company-wide rollout of tools such as Claude Enterprise, account and permission management through infrastructure as code (IaC), and usage management',
              ],
            },
            {
              label: 'Security',
              items: [
                'Remote MCP gateway authentication and authorization: OAuth 2.1 and delegated authorization to external services',
                'DevSecOps: software supply-chain security, vulnerability triage and response, and security point of contact within the team',
              ],
            },
            {
              label: 'Enablement',
              items: [
                'Department discovery, AI workflow and agent design, and leadership from showcase through validation and company-wide rollout',
                'Office Hours, hands-on sessions, and guidelines for engineers and non-engineers; outside the company, talks and event organising, and a cross-company AI study group',
              ],
            },
          ],
          highlights: ['Special Award, 1st freee AI AWARDS'],
        },
        'ai-driven-dev': {
          title: 'AI-Driven Development (AI駆動開発)',
          position: 'Software Engineer, Tech Lead',
          summary:
            'Built the foundation and enablement for more than 600 engineers and roughly 400 product managers and applied product developers to use AI tooling in their work.',
          highlights: [
            'Tool evaluation and company-wide rollout, from sandbox pilot to enterprise operation',
            'Built and ran the company’s first MCP server, launched the Python LLM gateway, and built a RAG service over internal knowledge with vector embeddings',
            'Local and remote MCP in Go, with the remote MCP pilot, documentation, and the rollout decision',
            'Rules on which AI tools may be used, approval of agent tool execution, and the operating design for AI code review',
            '1:1 support, hands-on sessions, and rollout follow-up',
            'Continued Product SRE work after moving teams, covering monitoring and stable operation of the AI development platform',
          ],
        },
        'accounting-db': {
          title: 'Accounting Database Infrastructure',
          position: 'Software Engineer',
          summary:
            'Improved accounting-application performance from a database perspective.',
          highlights: [
            'Improved query performance and optimized indexing strategy',
            'Improved and optimized replica-database performance',
          ],
        },
        invoicing: {
          title: 'Receivables & Invoicing (債権・請求書)',
          position: 'Software Engineer, Tech Lead',
          summary:
            'Built and ran the invoice creation and delivery service, owning features from release through monitoring and incident response; project owner and TL on some projects.',
          highlights: [
            'Feature delivery end to end, from requirements through QA and operational readiness: email delivery history, Public API extensions, plan-based feature gating, custom import, and asynchronous bulk cancellation',
            'Countermeasures against abuse of email delivery (rate limits, logging and alerts, authentication and authorization, monitoring), and introducing OpenSearch',
            'Product SRE work: monitoring with Datadog and Bugsnag, incident prevention, and reducing DB load',
            'Large-volume data and DB performance work: query, indexing, and replica-DB optimization, migrating ID columns to bigint, and handling OOM, DB load, and online schema changes',
            'Improved Pub/Sub event latency and ordering, infrastructure migration including Cloud Functions 2nd gen, and CI/CD improvements',
            'Deployment runbooks, review practices, audit evidence, onboarding, and runbooks so the team could run what it shipped',
            'Agreed responsibilities and specs with the shared platform team, designers, and the accounting and sales teams',
          ],
        },
      },
    },
    xenia: {
      company: 'Xenia',
      position: 'AI Transformation Engineer (Freelance)',
      location: '',
      summary: 'I identify business problems in corporate functions, standardize workflows, and then implement and improve AI and system solutions that make the work more efficient.',
    },
    lifull: {
      company: 'LIFULL Co., Ltd.',
      position: 'Application Engineer',
      location: 'Tokyo, Japan',
      roles: {
        'generative-ai': {
          title: 'Generative AI Product Development Office · Product Development Unit',
          position: 'Application Engineer',
          summary:
            'As a concurrent assignment, planned and built PoCs and MVPs for a new product that applied LLMs and generative AI to real-estate B2B workflows.',
          highlights: [
            'Led technical experiments through practical product validation',
            'Improved features and product quality based on user feedback',
          ],
        },
        'product-engineering': {
          title: 'Product Engineering Department 3 Unit · Development 1 Group',
          position: 'Application Engineer',
          summary:
            'Developed and operated the web application for searching and viewing archived property-listing data in the real-estate archive area of LIFULL HOME’S.',
          highlights: [
            'Features on building detail pages covering about 2.65 million buildings: image listings, nearby-property reviews, prioritising listings that are on the market, and syndicated third-party reviews (including the import batch and DB design)',
            'Redis EOL upgrade from 2.x to 6.2 (four ElastiCache clusters with no downtime) and a zero-downtime fix for an image-server vulnerability',
            'Expanded unit tests (coverage from 3% to 30%) and introduced CI to an internal tool',
            'Technical validation for a new platform and the rebuild of the real-estate archive (Ruby on Rails, Kubernetes, OpenTelemetry, Prometheus)',
            'Engineering blog posts, launching and running an internal YouTube channel, and developer-productivity work such as PR automation',
          ],
        },
      },
    },
  },
  publications: {
    'freee-ai-platform-2026':
      'freee\'s AI platform: looking back on the past year',
    'freee-claude-enterprise-scim':
      'Rolling out Claude Enterprise company-wide: permission operations with SCIM and IaC',
    'freee-ai-driven-development-report':
      'freee\'s AI-driven development in numbers — part 2',
    'freee-ai-driven-development-01':
      'Toward AI-driven development: how freee is evolving its dev environment — part 1',
    'freee-invoice-email-abuse':
      'Preventing abuse of freee Invoice\'s email delivery feature',
    'freee-desk-2023':
      'Upgrading my desk setup after moving to Osaki',
    'lifull-info-power':
      'How LIFULL helps its engineers stay informed',
    'lifull-remote-abroad':
      'A new-grad Korean engineer abroad, working remotely',
  },
  talks: {
    'freee-ai-native-engineering-career':
      'Building an engineering career to thrive in the age of AI',
    'freee-opensearch-full-indexing':
      'OpenSearch Full-Indexing — unexpected challenges and solutions',
    'qiita-bash-claude-code':
      'Qiita Bash lightning talk — how we actually use Claude Code',
  },
  projects: {
    'agent-guard':
      'Real-time secret-leak guardrails for AI coding agents, Git hooks, and CI.',
    'freee-mcp':
      'freee’s official MCP server and Agent Skills for using freee APIs such as accounting, HR and payroll, and invoicing from AI agents (maintainer).',
    werft:
      'Platform for defining and running AI agents on your own infrastructure: runs Claude Agent SDK sessions in isolated workers and controls them through an HTTP API, approvals, and checkpoint recovery (source-available).',
    'terraform-provider-claude-enterprise':
      'Community Terraform provider for Claude Enterprise per-member spend limits.',
  },
  education: {
    yeungjin: {
      school: 'Yeungjin University (영진전문대학교)',
      degree: 'Associate’s Degree in Computer Information · School of Computer Information',
      note: 'Graduated',
    },
    koreacu: {
      school: 'Korea Cyber University (고려사이버대학교)',
      degree: 'Bachelor’s degree · Computer Engineering',
      note: 'Graduated',
    },
  },
  community: {
    jtcl: {
      name: 'Japan Tech Career Lab (JTCL)',
      role: 'Co-organizer',
      description: 'Community of Korean tech professionals working in Japan (1,100+ members). Runs the Slack community and offline meetups.',
    },
  },
  skills: [
    {
      group: 'AI Platform',
      items: [
        'MCP (Model Context Protocol)',
        'LLM gateway & proxy',
        'RAG',
        'Vector DB',
        'OpenSearch',
        'Agent governance',
        'LiteLLM',
        'Claude Agent SDK',
        'n8n',
        'Claude Enterprise operations',
      ],
    },
    {
      group: 'Languages',
      items: ['TypeScript', 'Python', 'Go', 'Ruby', 'PHP', 'Shell'],
    },
    {
      group: 'Security',
      items: ['DevSecOps', 'Supply-chain security', 'Vulnerability triage & response', 'Secret-leak prevention (gitleaks)', 'OAuth 2.1', 'Access management (SCIM, IaC)'],
    },
    {
      group: 'Infrastructure',
      items: ['AWS', 'Google Cloud', 'Kubernetes', 'Terraform', 'Datadog', 'OpenTelemetry', 'GitHub Actions', 'CI/CD'],
    },
    {
      group: 'Spoken',
      items: ['Korean (native)', 'Japanese (business)', 'English'],
    },
  ],
}
