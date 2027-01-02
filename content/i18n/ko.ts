import type { Dictionary } from './types'

export const ko: Dictionary = {
  site: {
    title: '정재순 — Senior AI Platform Engineer',
    description:
      '도쿄에서 일하는 Senior AI Platform Engineer. LLM Platform, AI Agent 도구, 그리고 AI를 실제로 운영하는 일에 대한 기록.',
  },
  nav: {
    about: '소개',
    blog: '블로그',
  },
  sections: {
    experience: '경력',
    openSource: '오픈소스',
    skills: '기술',
    education: '학력',
    writing: '글',
    publications: '기고',
    talks: '발표',
    community: '커뮤니티',
    codingActivity: '코딩 활동',
  },
  ui: {
    allPosts: '전체 글',
    allRepositories: '전체 저장소',
    allDecks: '전체 슬라이드',
    minRead: '분 읽기',
    readingTimePrefix: '',
    noPosts: '아직 작성된 글이 없습니다.',
    backHome: '홈으로',
    notFoundTitle: '존재하지 않는 페이지입니다.',
    draft: '초안',
    language: '언어',
    present: '현재',
  },
  profile: {
    headline: 'Senior AI Platform Engineer',
    org: 'CAIO Office, freee K.K.',
    locationLine: '일본 도쿄 — 대구 출신',
    about: [
      '2,300명이 넘는 규모의 기업 freee에서 전사 AI Platform을 만드는 Tech Lead입니다. 엔지니어부터 영업, 고객 지원, 인사까지 누구나 AI Agent에 안심하고 일을 맡길 수 있도록 Platform, Infrastructure, Governance, Security를 맡고, 각 팀의 업무 개선을 돕는 Enabling도 하고 있습니다.',
      '지금은 Core AI Platform 팀에서 AI Agent가 사람과 나란히 일하는 환경을 목표로, Agent Runtime과 Policy·Guardrail, Observability를 설계하고 새 AI 기술을 검증해 전사 활용으로 넓히고 있습니다. freee 공식 OSS「freee-mcp」의 Maintainer도 맡고 있습니다.',
      '2026년에는 AI Platform Engineering 팀에서 전사 LLM Gateway와 Remote MCP Gateway를 설계·개발·운영하고, 생성 AI 도구의 전사 도입과 Governance를 이끌었습니다. 사내 AI Workflow Automation 기반(n8n)과 RAG/MCP용 Context Pipeline을 정비하고, 각 부문의 업무에 맞춘 AI Workflow·Agent 설계부터 Hands-on·문서화를 통한 사내 확산까지 리드했습니다.',
      '그전에는 freee에서 채권·청구서 프로덕트를 End-to-End로 개발했고, 그보다 앞서 LIFULL에서는 부동산 데이터 검색·열람 웹 애플리케이션을 개발·운영하며 Generative AI·LLM을 활용한 B2B 업무 효율화 PoC와 MVP까지 기획·개발했습니다. 제품을 실제로 운영하고 AI 기술을 비즈니스 가치로 검증해 온 경험이 Platform 업무의 기반입니다. 운영할 수 없는 기능은 완성된 것이 아닙니다.',
    ],
  },
  experience: {
    freee: {
      company: 'freee 주식회사',
      position: 'Senior AI Platform Engineer, Tech Lead — CAIO Office',
      location: '일본 도쿄',
      roles: {
        'core-ai-platform': {
          title: 'Core AI Platform',
          position: 'Senior AI Platform Engineer, Tech Lead',
          summary:
            'AI Agent가 사람과 나란히 일하는 환경을 목표로, AI Platform의 핵심 기반 기술 개발과 신기술 탐색을 리드하고 있습니다.',
          highlights: [
            'Agent Platform: AI Agent에 일을 안심하고 맡길 수 있는 Agent Runtime 설계와 검증',
            'Policy & Guardrail: 접근 권한 제어, 보안, Observability 설계',
            'Exploration: 새 AI 기술을 직접 구현해 PoC부터 운영 수준까지 검증',
            'Enabling: 검증한 기술의 사용 안내와 공유 체계를 마련해 전사 활용으로 확산',
          ],
        },
        'ai-platform': {
          title: 'AI Platform Engineering',
          position: 'Senior AI Platform Engineer, Tech Lead',
          summary:
            '전 직원과 모든 개발 조직이 생성 AI를 안전하게 쓸 수 있도록 공통 기반을 설계·개발·운영하고, 생성 AI 도구의 도입·Governance·교육을 맡았습니다.',
          groups: [
            {
              label: 'Platform',
              items: [
                '전사 LLM Gateway(Claude·OpenAI·Amazon Bedrock) 개발·운영: Claude Code·Codex Pass-through, 사용자별 Rate Limit과 월간 사용 한도, 사용량·비용 가시화',
                'Remote MCP Gateway 설계·개발·운영과 외부 서비스 MCP 연동 확대',
                'freee 공식 OSS「freee-mcp」Maintainer: 사내 개발자가 만든 도구를 회사 OSS로 전환하기 위한 법무·지식재산 조율, Streamable HTTP 기반 Remote MCP화, Stateless화를 통한 Multi-Pod 대응, OAuth 보안 강화와 Observability 개선',
                '사내 AI Workflow Automation 기반(n8n) 구축·운영, Vector DB를 활용한 RAG/MCP용 Context Data Pipeline 정비',
              ],
            },
            {
              label: 'Infrastructure & Reliability',
              items: [
                'AWS·Kubernetes·Terraform 기반 인프라 운영',
                'OpenTelemetry·Datadog 기반 Observability 정비',
                'SLO 운영과 장애 예방 등 Product SRE 활동',
              ],
            },
            {
              label: 'Governance',
              items: [
                '이용 기준: 생성 AI·LLM 이용 정책과 가이드라인, 도구별 사용 승인 기준, 기술적 Guardrail',
                '데이터 연계: 사내 데이터를 AI와 MCP에 연결할 때의 접근 권한, 개인정보 필터, Audit Log',
                'AI 도구 관리: Claude Enterprise 등 AI 도구의 전사 도입, IaC 기반 계정·권한 관리와 사용량 관리',
              ],
            },
            {
              label: 'Security',
              items: [
                'Remote MCP Gateway의 인증·인가: OAuth 2.1과 외부 서비스 위임 인가',
                'DevSecOps 추진: Software Supply Chain Security, 취약점 분류와 대응, 팀 내 보안 창구 담당',
              ],
            },
            {
              label: 'Enabling',
              items: [
                '각 부문 업무 분석, AI Workflow·Agent 설계, Showcase부터 검증·전사 확산까지 리드',
                'Office Hours·Hands-on·가이드라인으로 엔지니어와 비엔지니어의 생성 AI 활용 지원. 사외에서는 기술 행사 발표·운영, 타사 합동 AI 활용 스터디 기획·모더레이션',
              ],
            },
          ],
          highlights: ['제1회 freee AI AWARDS 특별상'],
        },
        'ai-driven-dev': {
          title: 'AI 구동 개발 (AI駆動開発)',
          position: 'Software Engineer, Tech Lead',
          summary:
            '600명 이상의 엔지니어와 약 400명 규모의 PdM·ApD가 AI 개발 도구를 실제 업무에 활용할 수 있도록 기반과 지원 체계를 만들었습니다.',
          highlights: [
            '도구 평가부터 전사 도입까지 — Sandbox Pilot에서 Enterprise 운영으로',
            '사내 첫 MCP 서버 개발·운영, Python 기반 LLM Gateway 구축, 사내 지식을 검색하는 RAG 기반(Vector Embeddings) 구축',
            'Go 기반 Local·Remote MCP 개발과 Remote MCP Pilot 운영·문서화·확산 판단',
            'AI 도구 사용 가능 범위와 가이드라인, AI Agent의 도구 실행 승인 구조, AI Code Review 운영 설계',
            '1on1·Hands-on·도입 후 Follow-up을 통한 정착 지원',
            'Product SRE 활동을 팀 이동 후에도 이어가며 AI 개발 기반의 모니터링과 안정 운영 담당',
          ],
        },
        'accounting-db': {
          title: '회계 데이터베이스 인프라 (Accounting Database Infrastructure)',
          position: 'Software Engineer',
          summary:
            '데이터베이스 관점에서 회계 애플리케이션의 성능 개선을 담당했습니다.',
          highlights: [
            'Query 성능 개선 및 Indexing 전략 최적화',
            'Replica DB 성능 개선 및 최적화',
          ],
        },
        invoicing: {
          title: '채권·청구서 (債権・請求書)',
          position: 'Software Engineer, Tech Lead',
          summary:
            '청구서 작성·발송 서비스의 기능 개발과 운영을 맡았습니다. 기능 개발과 운영을 나누지 않고 출시 후 모니터링·장애 대응까지 담당했고, 일부 프로젝트에서는 Owner·TL을 맡았습니다.',
          highlights: [
            '요건 정의부터 QA·운영 준비까지 End-to-End 기능 개발: 메일 발송 이력, Public API 확장, 플랜별 기능 제어, Custom Import, 일괄 취소 비동기화 등',
            '메일 발송 기능 부정 이용 대책(Rate Limit, 로그·알림, 인증·인가, 모니터링), OpenSearch 도입',
            'Product SRE 활동: Datadog·Bugsnag 모니터링, 장애 예방, DB 부하 개선',
            '대용량 데이터와 DB 성능 개선: Query·Index·Replica DB 최적화, ID Column bigint Migration, OOM·DB 부하·Online Schema Change 대응',
            'Pub/Sub 이벤트 전달 지연과 순서 보장 개선, Cloud Functions 2세대 이전을 포함한 인프라 Migration, CI/CD 개선',
            '배포 절차서, 리뷰 운영, 감사용 증적, Onboarding과 Runbook 정비',
            '공통 기반 팀, 디자이너, 회계·판매 팀과 책임 범위·사양 조율',
          ],
        },
      },
    },
    xenia: {
      company: 'Xenia',
      position: 'AI Transformation Engineer (프리랜서)',
      location: '',
      summary: '경영지원 부문의 업무 과제를 발굴하고 업무 흐름을 정형화한 뒤, AI와 시스템을 직접 도입하고 개선해 업무를 효율화합니다.',
    },
    lifull: {
      company: 'LIFULL 주식회사',
      position: 'Application Engineer',
      location: '일본 도쿄',
      roles: {
        'generative-ai': {
          title: '생성 AI 프로덕트 개발실 · 프로덕트 개발 유닛',
          position: 'Application Engineer',
          summary:
            '겸무로 LLM과 생성 AI를 활용해 부동산 B2B 업무를 효율화하는 신규 프로덕트의 PoC와 MVP를 기획·개발했습니다.',
          highlights: [
            '기술 검증부터 실제 제품 가치 검증까지 주도',
            '사용자 피드백을 바탕으로 기능 개선과 제품 고도화',
          ],
        },
        'product-engineering': {
          title: '프로덕트 엔지니어링 3부 · 개발 1그룹',
          position: 'Application Engineer',
          summary:
            '「LIFULL HOME\'S」의 부동산 아카이브 영역에서 매물 아카이브 데이터를 검색·열람하는 웹 애플리케이션을 개발·운영했습니다.',
          highlights: [
            '약 265만 동의 건물 상세 페이지 기능 개발: 이미지 목록, 주변 매물 리뷰, 모집 중 매물 우선 표시, 타사 리뷰 제휴 게재(수집 배치와 DB 설계 포함)',
            'Redis 2.x→6.2 EOL 대응(ElastiCache 4개 Cluster 무중단 업데이트), 이미지 서버 취약점 무중단 대응',
            'Unit Test 확충(Coverage 3%→30%)과 사내 도구 CI 도입',
            '신규 시스템 이전 기술 검증과 부동산 아카이브 개편(Ruby on Rails, Kubernetes, OpenTelemetry, Prometheus)',
            '기술 블로그 집필, 사내 YouTube 채널 개설·운영, PR 자동화 등 개발 효율화',
          ],
        },
      },
    },
  },
  publications: {
    'freee-ai-platform-2026':
      'freee의 AI 플랫폼, 지난 1년을 돌아보며',
    'freee-claude-enterprise-scim':
      'Claude Enterprise를 전사에 안전하게 배포하기 위해 SCIM × IaC로 권한 운영을 정비한 이야기',
    'freee-ai-driven-development-report':
      '숫자로 돌아보는 freee의 AI 구동 개발 — 후편',
    'freee-ai-driven-development-01':
      'AI 구동 개발로. freee는 개발 환경을 어떻게 진화시키고 있는가 — 전편',
    'freee-invoice-email-abuse':
      'freee 청구서 메일 발송 기능의 부정 이용 방지 대책',
    'freee-desk-2023':
      '오사키로 이사하며 데스크 환경 업그레이드',
    'lifull-info-power':
      '엔지니어의 정보력을 높이기 위한 LIFULL의 활동',
    'lifull-remote-abroad':
      '신입 한국인 엔지니어의 해외 생활과 리모트 워크',
  },
  talks: {
    'freee-ai-native-engineering-career':
      'AI 시대를 살아가는 엔지니어 커리어를 만드는 방법',
    'freee-opensearch-full-indexing':
      'OpenSearch Full-Indexing — 예상치 못한 도전과 해결책',
    'qiita-bash-claude-code':
      'Qiita Bash LT — Claude Code를 어떻게 쓰고 있는가',
  },
  projects: {
    'agent-guard':
      'AI Coding Agent, Git Hook, CI를 위한 실시간 Secret 유출 방지 Guardrail.',
    'freee-mcp':
      'freee 회계·인사노무·청구서 등 freee API를 AI Agent에서 다룰 수 있게 하는 freee 공식 MCP 서버와 Agent Skills(Maintainer).',
    werft:
      'AI Agent를 자사 인프라에서 정의하고 실행하는 Platform. Claude Agent SDK Session을 격리된 Worker에서 실행하고 HTTP API·승인·Checkpoint 복구로 제어한다(source-available).',
    'terraform-provider-claude-enterprise':
      'Claude Enterprise의 멤버별 지출 한도를 관리하는 커뮤니티 Terraform Provider.',
  },
  education: {
    yeungjin: {
      school: '영진전문대학교',
      degree: '컴퓨터정보계열 · 컴퓨터정보 전문학사',
      note: '졸업',
    },
    koreacu: {
      school: '고려사이버대학교',
      degree: '학사 · 컴퓨터 공학',
      note: '졸업',
    },
  },
  community: {
    jtcl: {
      name: 'Japan Tech Career Lab (JTCL)',
      role: '부운영자',
      description: '일본 IT 기업에서 일하는 한국인 커뮤니티 (멤버 1,100명 이상). Slack 커뮤니티와 오프라인 밋업 운영',
    },
  },
  skills: [
    {
      group: 'AI Platform',
      items: [
        'MCP (Model Context Protocol)',
        'LLM Gateway·Proxy',
        'RAG',
        'Vector DB',
        'OpenSearch',
        'Agent Governance',
        'LiteLLM',
        'Claude Agent SDK',
        'n8n',
        'Claude Enterprise 운영',
      ],
    },
    {
      group: '프로그래밍 언어',
      items: ['TypeScript', 'Python', 'Go', 'Ruby', 'PHP', 'Shell'],
    },
    {
      group: 'Security',
      items: ['DevSecOps', 'Software Supply Chain Security', '취약점 분류와 대응', 'Secret 유출 방지 (gitleaks)', 'OAuth 2.1', '권한 관리 (SCIM·IaC)'],
    },
    {
      group: 'Infrastructure',
      items: ['AWS', 'Google Cloud', 'Kubernetes', 'Terraform', 'Datadog', 'OpenTelemetry', 'GitHub Actions', 'CI/CD'],
    },
    {
      group: '사용 언어',
      items: ['한국어 (모국어)', '일본어 (비즈니스)', '영어'],
    },
  ],
}
