import type { Dictionary } from './types'

export const ja: Dictionary = {
  site: {
    title: 'JaeSoon Jeong — AIプラットフォームエンジニア',
    description:
      '東京在住のAIプラットフォームエンジニア。LLMプラットフォーム、エージェントツール、そしてAIを実運用に乗せるための運用面についての記録。',
  },
  nav: {
    about: 'プロフィール',
    blog: 'ブログ',
  },
  sections: {
    experience: '職務経歴',
    openSource: 'オープンソース',
    skills: 'スキル',
    education: '学歴',
    writing: '記事',
    publications: '寄稿記事',
    talks: '登壇',
    community: 'コミュニティ',
    codingActivity: 'コーディング活動',
  },
  ui: {
    allPosts: '記事一覧',
    allRepositories: 'リポジトリ一覧',
    allDecks: 'スライド一覧',
    minRead: '分',
    readingTimePrefix: '約',
    noPosts: 'まだ記事がありません。',
    backHome: 'ホームに戻る',
    notFoundTitle: 'このページは存在しません。',
    draft: '下書き',
    language: '言語',
    present: '現在',
  },
  profile: {
    headline: 'シニアAIプラットフォームエンジニア',
    org: 'freee株式会社 CAIO Office',
    locationLine: '東京 — 韓国・大邱出身',
    about: [
      '従業員2,300名を超えるfreeeで、全社AIプラットフォームを開発するテックリードです。エンジニアから営業、カスタマーサポート、人事まで、誰もがAIエージェントに安心して仕事を任せられるよう、プラットフォーム、インフラ、ガバナンス、セキュリティを担当し、各チームの業務改善を支援するイネーブリングにも取り組んでいます。',
      '現在はCore AI Platformチームで、AIエージェントが人と並んで働く環境を目指し、エージェントの実行基盤、ポリシーとガードレール、オブザーバビリティを設計するとともに、新しいAI技術を検証して全社での活用へ広げています。freee公式OSS「freee-mcp」のメンテナーも務めています。',
      '2026年はAI Platform Engineeringチームで、全社向けLLMゲートウェイとリモートMCPゲートウェイを設計・開発・運用し、生成AIツールの全社導入とガバナンスを主導しました。社内AIワークフロー自動化基盤（n8n）やRAG・MCP向けのコンテキストパイプラインを整備し、各部門の業務に合わせたAIワークフローやAgentの設計から、ハンズオンやドキュメントを通じた社内展開までをリードしました。',
      'それ以前はfreeeで債権・請求書プロダクトを要件から運用まで一気通貫で開発し、その前はLIFULLで不動産情報のアーカイブデータを検索・閲覧するWebアプリケーションを開発・運用しました。さらに、生成AI・LLMを活用した不動産B2B業務効率化のPoC・MVPも企画・開発しました。プロダクトを実際に運用し、AI技術をビジネス価値として検証してきた経験が、現在のプラットフォーム業務の基盤です。機能は運用できる状態になって初めて完成する。',
    ],
  },
  experience: {
    freee: {
      company: 'freee株式会社',
      position: 'シニアAIプラットフォームエンジニア、テックリード — CAIO Office',
      location: '東京',
      roles: {
        'core-ai-platform': {
          title: 'Core AI Platform',
          position: 'シニアAIプラットフォームエンジニア、テックリード',
          summary:
            'AIエージェントが人と並んで働く環境を目指し、AIプラットフォームの中核となる基盤技術の開発と新技術の探索をリードしています。',
          highlights: [
            'Agent Platform: AIエージェントに安心して仕事を任せられる実行基盤の設計と検証',
            'Policy & Guardrail: アクセス権限の制御、セキュリティ、オブザーバビリティの設計',
            'Exploration: 新しいAI技術を自ら実装し、PoCから運用レベルまで検証',
            'Enabling: 検証した技術の利用ガイドと共有の仕組みを整え、全社での活用へ展開',
          ],
        },
        'ai-platform': {
          title: 'AI Platform Engineering',
          position: 'シニアAIプラットフォームエンジニア、テックリード',
          summary:
            '全社員・全開発組織が生成AIを安全に使えるようにするための共通基盤の設計・開発・運用と、生成AIツールの導入・ガバナンス・教育を担当。',
          groups: [
            {
              label: 'Platform',
              items: [
                '全社向けLLMゲートウェイ（Claude・OpenAI・Amazon Bedrock）の開発・運用: Claude Code・Codexのパススルー、ユーザー別のレート制限と月次利用上限、利用量・コストの可視化',
                'リモートMCPゲートウェイの設計・開発・運用と、外部サービスとのMCP連携の拡大',
                'freee公式OSS「freee-mcp」のメンテナー: 社内の開発者が作ったツールを会社のOSSにするための法務・知的財産の調整、Streamable HTTPによるリモートMCP化、ステートレス化によるマルチPod対応、OAuthのセキュリティ強化と可観測性の改善',
                '社内AIワークフロー自動化基盤（n8n）の構築・運用、Vector DBを活用したRAG・MCP向けコンテキストデータパイプラインの整備',
              ],
            },
            {
              label: 'Infrastructure & Reliability',
              items: [
                'AWS・Kubernetes・Terraformによるインフラ運用',
                'OpenTelemetry・Datadogによるオブザーバビリティの整備',
                'SLO運用や障害の予防などのProduct SRE活動',
              ],
            },
            {
              label: 'Governance',
              items: [
                '利用基準: 生成AI・LLMの利用ポリシーとガイドライン、ツールごとの利用承認基準、技術的ガードレール',
                'データ連携: 社内データをAIやMCPにつなぐ際のアクセス権限、個人情報フィルタ、監査ログ',
                'AIツールの管理: Claude EnterpriseなどAIツールの全社導入、IaCによるアカウント・権限の管理と利用量の管理',
              ],
            },
            {
              label: 'Security',
              items: [
                'リモートMCPゲートウェイの認証・認可: OAuth 2.1と外部サービスへの委任認可',
                'DevSecOpsの推進: ソフトウェアサプライチェーンセキュリティ、脆弱性のトリアージと対応、チーム内のセキュリティ窓口',
              ],
            },
            {
              label: 'Enabling',
              items: [
                '各部門の業務分析、AIワークフロー・Agentの設計、ショーケースから検証・全社展開までのリード',
                'Office Hours、ハンズオン、ガイドラインを通じたエンジニア・非エンジニアの生成AI活用支援。社外では技術イベントでの登壇・運営、他社合同のAI活用勉強会の企画・モデレーション',
              ],
            },
          ],
          highlights: ['第1回 freee AI AWARDS 特別賞'],
        },
        'ai-driven-dev': {
          title: 'AI駆動開発',
          position: 'Software Engineer, Tech Lead',
          summary:
            '600名以上のエンジニアと約400名規模のPdM・ApDがAI開発ツールを実務で活用できるよう、基盤と支援体制を整備。',
          highlights: [
            'ツール評価と全社展開 — サンドボックスでの試験導入からエンタープライズ運用まで',
            '社内初のMCPサーバーの開発・運用、Python製LLMゲートウェイの立ち上げ、社内ナレッジを検索するRAG基盤（Vector Embeddings）の構築',
            'GoによるローカルMCP・リモートMCPの開発と、リモートMCPのパイロット運用・文書化・展開判断',
            'AIツールの利用可否の線引きとガイドライン、エージェントのツール実行承認の仕組み、AIコードレビューの運用設計',
            '1on1・ハンズオン・導入後のフォローによる定着支援',
            'Product SREの活動を異動後も継続し、AI開発基盤の監視と安定運用を担当',
          ],
        },
        'accounting-db': {
          title: 'Accounting Database Infrastructure',
          position: 'Software Engineer',
          summary:
            'データベースの観点から会計アプリケーションのパフォーマンス改善を担当。',
          highlights: [
            'クエリパフォーマンスの改善とインデックス戦略の最適化',
            'Replica DBのパフォーマンス改善と最適化',
          ],
        },
        invoicing: {
          title: '債権・請求書',
          position: 'Software Engineer, Tech Lead',
          summary:
            '請求書の作成・送付サービスの機能開発と運用。機能開発と運用を分けず、リリース後の監視・障害対応まで一連で担当し、一部プロジェクトではオーナー・TLを担当。',
          highlights: [
            '要件定義からQA・運用準備まで一気通貫の機能開発: メール送付履歴、Public APIの拡張、プラン別の機能制御、カスタムインポート、一括取消の非同期化など',
            'メール送付機能の不正利用対策（レート制限、ログ・アラート、認証・認可、監視）、OpenSearchの導入',
            'Product SRE活動: Datadog・Bugsnagによる監視、障害の予防、DB負荷の軽減',
            '大量データとDBパフォーマンスへの対応: クエリ・インデックス・Replica DBの最適化、ID列のbigint移行、OOM・DB負荷・オンラインスキーマ変更への対応',
            'Pub/Subのイベント配信遅延と順序保証の改善、Cloud Functions第2世代への移行を含むインフラ移行、CI/CDの改善',
            'デプロイ手順書、レビュー運用、監査向けエビデンス、オンボーディングとRunbookの整備',
            '共通基盤チーム、デザイナー、会計・販売チームとの責任範囲や仕様の調整',
          ],
        },
      },
    },
    xenia: {
      company: 'Xenia',
      position: 'AI Transformation Engineer（フリーランス）',
      location: '',
      summary: 'コーポレート部門の業務課題を見つけ、業務フローを標準化したうえで、AIやシステムの導入と改善を自ら手がけ、業務を効率化しています。',
    },
    lifull: {
      company: '株式会社LIFULL',
      position: 'アプリケーションエンジニア',
      location: '東京',
      roles: {
        'generative-ai': {
          title: 'Generative AIプロダクト開発室 · プロダクト開発ユニット',
          position: 'Application Engineer',
          summary:
            '兼務として、LLMと生成AIを活用し不動産B2B業務を効率化する新規プロダクトのPoC・MVPを企画・開発しました。',
          highlights: [
            '技術検証から実プロダクトでの価値検証までをリード',
            'ユーザーフィードバックをもとに機能とプロダクトを改善',
          ],
        },
        'product-engineering': {
          title: 'プロダクトエンジニアリング3部 · 開発1グループ',
          position: 'Application Engineer',
          summary:
            '「LIFULL HOME\'S」の不動産アーカイブ領域で、物件のアーカイブデータを検索・閲覧できるWebアプリケーションを開発・運用しました。',
          highlights: [
            '約265万棟の物件詳細ページの機能開発: 画像一覧、周辺物件の口コミ、募集中物件の優先表示、他社口コミのアライアンス掲載（取込バッチとDB設計を含む）',
            'Redis 2.xから6.2へのEOL対応（ElastiCache 4クラスタの無停止更新）、画像サーバーの脆弱性への無停止対応',
            'Unit Testの拡充（カバレッジ3%→30%）と社内ツールへのCI導入',
            '新システム移行の技術検証と不動産アーカイブ刷新（Ruby on Rails、Kubernetes、OpenTelemetry、Prometheus）',
            '技術ブログ執筆、社内YouTubeチャンネルの立ち上げ・運営、PR自動化などの開発効率化',
          ],
        },
      },
    },
  },
  publications: {
    'freee-ai-platform-2026':
      'freee の AIプラットフォーム、この1年を振り返る',
    'freee-claude-enterprise-scim':
      'Claude Enterprise を全社に安全に展開するために、SCIM × IaC で権限運用を整備した話',
    'freee-ai-driven-development-report':
      '数字で振り返る freee の AI 駆動開発 - 後編',
    'freee-ai-driven-development-01':
      'AI駆動開発へ。freee は開発環境をどう進化させているか？- 前編',
    'freee-invoice-email-abuse':
      'より良いプロダクトを目指して、freee 請求書のメール送付機能不正利用防止対策の話',
    'freee-desk-2023':
      '大崎に引越ししてきたので、デスク環境をアップグレード',
    'lifull-info-power':
      'エンジニアの情報力を向上するためのLIFULLの活動',
    'lifull-remote-abroad':
      '新卒韓国人エンジニアの外国生活×リモートワーク',
  },
  talks: {
    'freee-ai-native-engineering-career':
      'AI時代を生き抜くエンジニアキャリアの築き方',
    'freee-opensearch-full-indexing':
      'OpenSearch Full-Indexing：予期せぬ挑戦とその解決策',
    'qiita-bash-claude-code':
      'Qiita Bash「キミたちはClaude Codeをどう使いこなす？」LT 登壇資料',
  },
  projects: {
    'agent-guard':
      'AIコーディングエージェント、Gitフック、CIに対応したシークレット漏洩のリアルタイムガードレール。',
    'freee-mcp':
      'freee会計・人事労務・請求書などのfreee APIをAIエージェントから操作できる、freee公式のMCPサーバーとAgent Skills（メンテナー）。',
    werft:
      'AIエージェントを自社インフラで定義・実行するためのプラットフォーム。Claude Agent SDKのセッションを隔離されたworkerで動かし、HTTP API・承認・チェックポイント復旧で制御する（source-available）。',
    'terraform-provider-claude-enterprise':
      'Claude Enterpriseのメンバー単位の利用上限を管理するコミュニティ製Terraform Provider。',
  },
  education: {
    yeungjin: {
      school: 'Yeungjin University（영진전문대학교）',
      degree: 'コンピュータ情報系列 · コンピュータ情報専門学士',
      note: '卒業',
    },
    koreacu: {
      school: '高麗サイバー大学校',
      degree: '学士 · コンピュータ工学',
      note: '卒業',
    },
  },
  community: {
    jtcl: {
      name: 'Japan Tech Career Lab（JTCL）',
      role: '副運営者',
      description: '日本のIT企業で働く韓国人のコミュニティ（メンバー1,100人以上）。Slackコミュニティとオフラインミートアップを運営',
    },
  },
  skills: [
    {
      group: 'AIプラットフォーム',
      items: [
        'MCP (Model Context Protocol)',
        'LLMゲートウェイ・プロキシ',
        'RAG',
        'Vector DB',
        'OpenSearch',
        'エージェントのガバナンス',
        'LiteLLM',
        'Claude Agent SDK',
        'n8n',
        'Claude Enterpriseの運用',
      ],
    },
    {
      group: 'プログラミング言語',
      items: ['TypeScript', 'Python', 'Go', 'Ruby', 'PHP', 'Shell'],
    },
    {
      group: 'セキュリティ',
      items: ['DevSecOps', 'サプライチェーンセキュリティ', '脆弱性のトリアージと対応', 'シークレット漏洩対策（gitleaks）', 'OAuth 2.1', '権限管理（SCIM・IaC）'],
    },
    {
      group: 'インフラ',
      items: ['AWS', 'Google Cloud', 'Kubernetes', 'Terraform', 'Datadog', 'OpenTelemetry', 'GitHub Actions', 'CI/CD'],
    },
    {
      group: '語学',
      items: ['韓国語（ネイティブ）', '日本語（ビジネスレベル）', '英語'],
    },
  ],
}
