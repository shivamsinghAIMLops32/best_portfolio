export type NodeKind =
  | "client"
  | "gateway"
  | "service"
  | "queue"
  | "cache"
  | "database"
  | "storage"
  | "worker"
  | "external";

export interface DiagramPoint {
  x: number;
  y: number;
}

export interface DiagramSnippet {
  filename: string;
  language: string;
  code: string;
}

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  kind: NodeKind;
  x: number;
  y: number;
  width: number;
  height: number;
  role: string;
  tradeOff: string;
  snippet: DiagramSnippet;
}

export interface DiagramEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
  points: DiagramPoint[];
  bidirectional?: boolean;
  dashed?: boolean;
  labelPosition?: DiagramPoint;
}

export interface DiagramFlow {
  id: string;
  label: string;
  summary: string;
  nodeIds: string[];
  edgeIds: string[];
}

export interface ArchitectureDiagramSpec {
  id: string;
  title: string;
  subtitle: string;
  viewBox: { width: number; height: number };
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  flows: DiagramFlow[];
}

export interface MarginNote {
  id: string;
  index: string;
  anchor: string;
  title: string;
  body: string;
  href?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface SiteMeta {
  title: string;
  description: string;
  edition: string;
  updatedAt: string;
  copyright: string;
}

export interface Profile {
  name: string;
  monogram: string;
  role: string;
  location: string;
  email: string;
  githubUrl: string;
  resumeUrl: string;
  briefSummary: string;
  deepSummary: string;
  stats: Array<{ label: string; value: string; note?: string }>;
  socialLinks: SocialLink[];
}

export interface SkillGroup {
  id: string;
  index: string;
  category: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  index: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  venue: string;
  date: string;
  summary: string;
  type: "publication" | "hackathon";
}

export interface FeaturedProject {
  id: string;
  index: string;
  title: string;
  repoName: string;
  tagline: string;
  year: string;
  status: string;
  briefSummary: string;
  deepSummary: string;
  problem: string;
  architectureNarrative: string;
  hardestEdgeCase: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  sourceNote?: string;
  marginNotes: MarginNote[];
  diagram: ArchitectureDiagramSpec;
}

export type WorkshopCategory =
  | "Systems"
  | "Backend"
  | "AI / Search"
  | "Real-Time"
  | "CLI"
  | "Bots";

export interface WorkshopProject {
  id: string;
  index: string;
  title: string;
  repoName: string;
  summary: string;
  stack: string[];
  category: WorkshopCategory;
  year: string;
  repoUrl: string;
  liveUrl?: string;
  note?: string;
}

export interface SkippedRepoGroup {
  reason: string;
  examples: string[];
}

export interface CurationNotes {
  totalPublicRepos: number;
  inspectedAt: string;
  skipped: SkippedRepoGroup[];
  resumeGaps: string[];
}

export const siteMeta: SiteMeta = {
  title: "Shivam Singh — Full-Stack & AI Application Engineer",
  description:
    "Technical monograph documenting Go, TypeScript, and AI systems built by Shivam Singh: hybrid vector/OCR memory vaults, local-first API tooling, multi-agent diagramming, and media pipelines.",
  edition: "Monograph Ed. 2026.12",
  updatedAt: "Dec 2026",
  copyright: "Shivam Singh",
};

export const profile: Profile = {
  name: "Shivam Singh",
  monogram: "SS",
  role: "Full-Stack & AI Application Engineer",
  location: "Noida, India",
  email: "shivamsinghcse19@gmail.com",
  githubUrl: "https://github.com/shivamsinghAIMLops32",
  resumeUrl: "/Resume_Dec2026.pdf",
  briefSummary:
    "Engineer building Go and TypeScript backend services, desktop developer tools, and retrieval-grounded AI systems.",
  deepSummary:
    "Full-Stack and AI Application Engineer working across Golang, TypeScript, PostgreSQL, Redis, and object storage. Recent builds pair explicit network/protocol instrumentation and queue-backed workers with embeddings, pgvector retrieval, OCR pipelines, and multi-stage LLM orchestration.",
  stats: [
    { label: "Location", value: "Noida, IN", note: "IST (UTC+05:30)" },
    { label: "Degree", value: "B.Tech AI/ML", note: "GNIOT · 2021–2025" },
    { label: "Public Repos", value: "114", note: "Audited Dec 2026" },
    { label: "Featured Systems", value: "04", note: "Interactive schematics" },
  ],
  socialLinks: [
    {
      label: "GitHub",
      href: "https://github.com/shivamsinghAIMLops32",
      handle: "@shivamsinghAIMLops32",
    },
    {
      label: "Email",
      href: "mailto:shivamsinghcse19@gmail.com",
      handle: "shivamsinghcse19@gmail.com",
    },
    {
      label: "Resume PDF",
      href: "/Resume_Dec2026.pdf",
      handle: "Resume_Dec2026.pdf",
    },
  ],
};

export const skills: SkillGroup[] = [
  {
    id: "languages",
    index: "01",
    category: "Languages",
    items: ["Golang", "TypeScript", "JavaScript", "SQL"],
  },
  {
    id: "ai-engineering",
    index: "02",
    category: "AI Engineering",
    items: [
      "LLM Integration",
      "Prompt Engineering",
      "Embeddings",
      "Vector Search",
      "RAG",
      "OCR Pipelines",
      "Semantic Search",
      "Conversational Memory",
      "Tool Calling",
      "Agent Workflows",
    ],
  },
  {
    id: "backend-systems",
    index: "03",
    category: "Backend & Systems",
    items: [
      "Golang (Chi / Gin)",
      "Node.js",
      "Bun",
      "Hono",
      "REST APIs",
      "WebSockets",
      "WebRTC",
      "TCP/IP",
      "Goroutines",
      "Channels",
      "Worker Pools",
    ],
  },
  {
    id: "frontend-desktop",
    index: "04",
    category: "Frontend & Desktop",
    items: [
      "React",
      "Next.js",
      "Tauri v2",
      "Tailwind CSS",
      "Zustand",
      "CodeMirror 6",
    ],
  },
  {
    id: "data-infra",
    index: "05",
    category: "Data & Infrastructure",
    items: [
      "PostgreSQL",
      "Redis",
      "MinIO / S3",
      "Drizzle ORM",
      "Prisma",
      "SQL Indexing",
      "Query Optimization",
      "Docker",
      "Docker Compose",
      "Linux",
      "Nginx / Caddy",
      "Git",
    ],
  },
  {
    id: "ai-dev",
    index: "06",
    category: "AI-Assisted Development",
    items: [
      "Coding Agents",
      "Context Engineering",
      "Agent Harnesses",
      "Agent Orchestration",
      "Generated-Code Review",
      "AI-Assisted Testing",
    ],
  },
];

// Resume_Dec2026.pdf lists no formal industry employment history.
// Kept intentionally empty rather than fabricating roles.
export const experience: ExperienceItem[] = [];

export const education: EducationItem[] = [
  {
    id: "gniot-btech",
    index: "01",
    degree: "Bachelor of Technology in Artificial Intelligence & Machine Learning",
    institution: "Greater Noida Institute of Technology",
    location: "Greater Noida, India",
    period: "Jul 2021 – Jul 2025",
  },
];

export const achievements: AchievementItem[] = [
  {
    id: "research-paper-2025",
    index: "01",
    title: "Anonymity and Confidentiality in Website using Machine Learning",
    venue: "Journal of Technology (UGC-CARE Approved, Vol. 13)",
    date: "Apr 2025",
    summary: "Published research paper on web anonymity and confidentiality analysis using machine learning.",
    type: "publication",
  },
  {
    id: "sih-college-2024",
    index: "02",
    title: "1st Place — Smart India Hackathon (College Level)",
    venue: "Greater Noida Institute of Technology",
    date: "2024",
    summary: "Awarded first place at the college level for building an AI-driven web solution.",
    type: "hackathon",
  },
];

export const marginNotes: MarginNote[] = [
  {
    id: "mn-source-policy",
    index: "N.01",
    anchor: "hero",
    title: "Evidence Policy",
    body: "Every project link, file path, API route, and snippet in this monograph maps directly to Resume_Dec2026.pdf and inspected public GitHub repositories.",
  },
  {
    id: "mn-systems-breadth",
    index: "N.02",
    anchor: "workshop",
    title: "Additional Languages",
    body: "While the resume centers on Go and TypeScript, the public GitHub profile also includes standalone Rust and C systems exercises.",
  },
  {
    id: "mn-resume-alignment",
    index: "N.03",
    anchor: "featured",
    title: "Repo Alignment",
    body: "Two resume entries differ from their public repository implementations (HLS pipeline language and pairing queue data structure). Each discrepancy is noted beside its entry.",
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    id: "personal-os",
    index: "01",
    title: "Personal OS (Remember This)",
    repoName: "peronal-os",
    tagline: "Self-hosted memory vault with hybrid lexical/vector search, OCR, and Gemini RAG",
    year: "2026",
    status: "Public Repo · Go + React",
    briefSummary:
      "Private memory platform combining Go (Chi, pgx), PostgreSQL pgvector, Redis/Asynq jobs, MinIO S3, and a Python Tesseract OCR service.",
    deepSummary:
      "Built as a self-hostable personal memory vault for policies, receipts, notes, and deadlines. Document uploads are stored in MinIO S3, queued over Redis/Asynq for asynchronous extraction by a FastAPI Tesseract OCR container, embedded via Gemini text-embedding-004, and queried through hybrid PostgreSQL tsvector + pgvector Reciprocal Rank Fusion (RRF). Includes scheduled reminders routed through Mailpit SMTP and extractive fallback when GEMINI_API_KEY is omitted.",
    problem:
      "Personal records scatter across PDFs, screenshots, and notes where keyword search misses paraphrases and pure vector search misses exact identifiers like policy numbers or invoice IDs.",
    architectureNarrative:
      "A Go 1.22+ Chi API owns JWT auth, memory CRUD, hybrid search, and RAG orchestration over a pgx PostgreSQL 16 pool. Binary uploads land in MinIO S3 while Redis/Asynq decouples OCR extraction (Python FastAPI + Tesseract on port 8884) and reminder SMTP dispatch (Mailpit on port 1025) from HTTP request latency.",
    hardestEdgeCase:
      "Keeping search and question answering usable across both exact tokens (policy IDs, dates) and natural-language queries—and degrading cleanly via extractive fallback when Gemini credentials are unset or unavailable.",
    stack: [
      "Go 1.22+",
      "Chi",
      "pgx",
      "React 19",
      "PostgreSQL 16",
      "pgvector",
      "Redis / Asynq",
      "MinIO S3",
      "FastAPI + Tesseract",
      "Gemini",
      "Docker Compose",
    ],
    repoUrl: "https://github.com/shivamsinghAIMLops32/peronal-os",
    sourceNote:
      "Repository slug is spelled peronal-os on GitHub. Grounded in its 118-file repository tree (including Go unit tests across auth, search, OCR, embedding, memory, attachment, reminder, and assistant packages) and README configuration.",
    marginNotes: [
      {
        id: "pos-mn-1",
        index: "01.a",
        anchor: "personal-os",
        title: "Hybrid RRF",
        body: "Fuses PostgreSQL tsvector prefix search with pgvector cosine ranking via Reciprocal Rank Fusion.",
      },
      {
        id: "pos-mn-2",
        index: "01.b",
        anchor: "personal-os",
        title: "Extractive Fallback",
        body: "README notes an extractive fallback path when GEMINI_API_KEY is omitted in local setups.",
      },
    ],
    diagram: {
      id: "diagram-personal-os",
      title: "Fig. 01 — Personal OS Retrieval & Async OCR Topology",
      subtitle: "8 components · 9 orthogonal links · 3 traceable flows",
      viewBox: { width: 920, height: 472 },
      nodes: [
        {
          id: "web-client",
          label: "Web Client",
          sublabel: "React 19 · Vite",
          kind: "client",
          x: 52,
          y: 56,
          width: 168,
          height: 64,
          role: "Provides the memory capture composer, command palette (Ctrl+K), assistant launcher (Ctrl+J), attachment upload zone, and reminder views via TanStack Query.",
          tradeOff: "Ships as a separate Vite SPA served behind Nginx instead of SSR, simplifying API isolation and Docker builds at the cost of no server-rendered initial HTML.",
          snippet: {
            filename: "README.md (repo layout)",
            language: "text",
            code: `apps/web/src/
  components/  # assistant, attachments, layout, reminders, search
  features/    # TanStack Query API hooks per domain
  pages/       # Dashboard, Memories, Detail, Search, Auth`,
          },
        },
        {
          id: "go-api",
          label: "Go REST API",
          sublabel: "Chi :8080 · JWT",
          kind: "service",
          x: 356,
          y: 56,
          width: 180,
          height: 64,
          role: "Handles JWT authentication, memory CRUD, attachment orchestration, hybrid lexical/vector RRF search, reminder scheduling, and grounded assistant responses.",
          tradeOff: "Consolidates all domain handlers into one modular Go binary (internal/* packages) rather than microservices, trading independent per-endpoint scaling for straightforward deployment and shared pgx pooling.",
          snippet: {
            filename: "README.md (repo layout)",
            language: "text",
            code: `apps/api/internal/
  assistant/   # Context-aware AI assistant (Gemini)
  attachment/  # MinIO upload & retrieval
  auth/        # JWT authentication & hashing
  embedding/   # Gemini pgvector embeddings
  search/      # Hybrid Lexical & Vector RRF Search`,
          },
        },
        {
          id: "gemini-api",
          label: "Gemini API",
          sublabel: "Embedding · RAG",
          kind: "external",
          x: 684,
          y: 56,
          width: 184,
          height: 64,
          role: "Generates text-embedding-004 vectors for memory indexing and synthesizes multi-turn grounded answers with source citations from retrieved vault records.",
          tradeOff: "Delegates embeddings and generation to a hosted API for model quality and zero local GPU requirement, mitigated by an extractive fallback when GEMINI_API_KEY is omitted.",
          snippet: {
            filename: "README.md (.env config)",
            language: "ini",
            code: `# Gemini AI (Optional - Extractive fallback enabled when omitted)
GEMINI_API_KEY=your-gemini-api-key-here`,
          },
        },
        {
          id: "minio",
          label: "MinIO S3",
          sublabel: "Bucket :9000",
          kind: "storage",
          x: 52,
          y: 208,
          width: 168,
          height: 64,
          role: "Stores raw uploaded PDFs, JPGs, and PNGs in an S3-compatible attachments bucket, keeping large binary blobs out of PostgreSQL rows.",
          tradeOff: "Adds a stateful object-store container to Docker Compose instead of writing files to local disk, preserving S3 API parity for production migration.",
          snippet: {
            filename: "README.md (.env config)",
            language: "ini",
            code: `MINIO_ENDPOINT=minio:9000
MINIO_PUBLIC_URL=http://localhost:9000
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin
MINIO_BUCKET=attachments`,
          },
        },
        {
          id: "postgres",
          label: "PostgreSQL 16",
          sublabel: "pgvector · tsvector",
          kind: "database",
          x: 356,
          y: 208,
          width: 180,
          height: 64,
          role: "Single system of record storing users, memories, attachment extracted text, reminders, full-text tsvector indexes, and pgvector embeddings.",
          tradeOff: "Keeps relational records, lexical search, and vector similarity inside one PostgreSQL instance instead of running a separate vector DB, avoiding cross-store sync lag at personal-vault scale.",
          snippet: {
            filename: "README.md (.env config)",
            language: "ini",
            code: `DB_HOST=postgres
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=remember_this
DB_SSLMODE=disable`,
          },
        },
        {
          id: "redis-queue",
          label: "Redis + Asynq",
          sublabel: "Async Job Bus :6379",
          kind: "queue",
          x: 684,
          y: 208,
          width: 184,
          height: 64,
          role: "Buffers asynchronous background jobs for document OCR extraction and scheduled reminder dispatch outside the synchronous HTTP request path.",
          tradeOff: "Introduces Redis as an additional broker rather than in-process goroutines so queued jobs survive API restarts and stay decoupled from slow OCR execution.",
          snippet: {
            filename: "README.md (.env config)",
            language: "ini",
            code: `# Redis & Background Workers
REDIS_ADDR=redis:6379`,
          },
        },
        {
          id: "mailpit",
          label: "Mailpit SMTP",
          sublabel: "Alerts :1025 / :8025",
          kind: "external",
          x: 356,
          y: 350,
          width: 180,
          height: 64,
          role: "Captures outbound reminder emails via SMTP for policy renewals, bills, and scheduled vault deadlines during local and staging runs.",
          tradeOff: "Uses a local SMTP sink (Mailpit) in the default compose stack rather than coupling development builds to an external transactional mail provider.",
          snippet: {
            filename: "README.md (.env config)",
            language: "ini",
            code: `# Mail / Notifications (Mailpit)
SMTP_HOST=mailpit
SMTP_PORT=1025
SMTP_FROM=no-reply@rememberthis.local`,
          },
        },
        {
          id: "tesseract",
          label: "Tesseract OCR",
          sublabel: "FastAPI Py3 :8884",
          kind: "worker",
          x: 684,
          y: 350,
          width: 184,
          height: 64,
          role: "Isolated Python FastAPI microservice executing Tesseract OCR against uploaded PDFs and scanned images, returning extracted text for indexing.",
          tradeOff: "Isolates native Tesseract binaries in a Python container over HTTP instead of using CGO bindings inside Go, keeping Go builds static and crash-isolated.",
          snippet: {
            filename: "README.md (.env config)",
            language: "ini",
            code: `# Tesseract OCR Service
OCR_SERVICE_URL=http://tesseract:8884`,
          },
        },
      ],
      edges: [
        {
          id: "pos-e-web-api",
          from: "web-client",
          to: "go-api",
          label: "HTTP / JSON",
          points: [
            { x: 220, y: 88 },
            { x: 356, y: 88 },
          ],
          labelPosition: { x: 288, y: 74 },
        },
        {
          id: "pos-e-api-gemini",
          from: "go-api",
          to: "gemini-api",
          label: "embed / RAG",
          points: [
            { x: 536, y: 88 },
            { x: 684, y: 88 },
          ],
          labelPosition: { x: 610, y: 74 },
        },
        {
          id: "pos-e-api-minio",
          from: "go-api",
          to: "minio",
          label: "S3 PUT / GET",
          points: [
            { x: 356, y: 106 },
            { x: 288, y: 106 },
            { x: 288, y: 240 },
            { x: 220, y: 240 },
          ],
          labelPosition: { x: 288, y: 173 },
        },
        {
          id: "pos-e-api-pg",
          from: "go-api",
          to: "postgres",
          label: "pgx / RRF SQL",
          points: [
            { x: 446, y: 120 },
            { x: 446, y: 208 },
          ],
          labelPosition: { x: 446, y: 164 },
        },
        {
          id: "pos-e-api-redis",
          from: "go-api",
          to: "redis-queue",
          label: "enqueue job",
          dashed: true,
          points: [
            { x: 536, y: 106 },
            { x: 612, y: 106 },
            { x: 612, y: 240 },
            { x: 684, y: 240 },
          ],
          labelPosition: { x: 612, y: 173 },
        },
        {
          id: "pos-e-redis-ocr",
          from: "redis-queue",
          to: "tesseract",
          label: "OCR task",
          dashed: true,
          points: [
            { x: 776, y: 272 },
            { x: 776, y: 350 },
          ],
          labelPosition: { x: 776, y: 311 },
        },
        {
          id: "pos-e-ocr-pg",
          from: "tesseract",
          to: "postgres",
          label: "save OCR text",
          points: [
            { x: 684, y: 372 },
            { x: 590, y: 372 },
            { x: 590, y: 260 },
            { x: 536, y: 260 },
          ],
          labelPosition: { x: 634, y: 372 },
        },
        {
          id: "pos-e-redis-mail",
          from: "redis-queue",
          to: "mailpit",
          label: "SMTP alert",
          dashed: true,
          points: [
            { x: 726, y: 272 },
            { x: 726, y: 312 },
            { x: 446, y: 312 },
            { x: 446, y: 350 },
          ],
          labelPosition: { x: 504, y: 312 },
        },
        {
          id: "pos-e-ocr-minio",
          from: "tesseract",
          to: "minio",
          label: "fetch scan bytes",
          points: [
            { x: 776, y: 414 },
            { x: 776, y: 440 },
            { x: 136, y: 440 },
            { x: 136, y: 272 },
          ],
          labelPosition: { x: 350, y: 440 },
        },
      ],
      flows: [
        {
          id: "pos-flow-ocr",
          label: "Document Upload → OCR",
          summary: "Uploads hit MinIO S3 first, then Asynq triggers the FastAPI Tesseract worker to extract text into PostgreSQL.",
          nodeIds: ["web-client", "go-api", "minio", "redis-queue", "tesseract", "postgres"],
          edgeIds: ["pos-e-web-api", "pos-e-api-minio", "pos-e-api-redis", "pos-e-redis-ocr", "pos-e-ocr-minio", "pos-e-ocr-pg"],
        },
        {
          id: "pos-flow-rag",
          label: "Hybrid RRF Search & RAG",
          summary: "Queries combine PostgreSQL tsvector prefix search and pgvector similarity via RRF, then ground Gemini responses.",
          nodeIds: ["web-client", "go-api", "postgres", "gemini-api"],
          edgeIds: ["pos-e-web-api", "pos-e-api-pg", "pos-e-api-gemini"],
        },
        {
          id: "pos-flow-reminder",
          label: "Reminder Dispatch",
          summary: "Scheduled memory alerts enqueue onto Redis/Asynq and deliver outbound SMTP messages to Mailpit.",
          nodeIds: ["go-api", "redis-queue", "mailpit"],
          edgeIds: ["pos-e-api-redis", "pos-e-redis-mail"],
        },
      ],
    },
  },
  {
    id: "httply",
    index: "02",
    title: "Httply",
    repoName: "httply",
    tagline: "Local-first API workbench with Go socket timing, WebSocket inspection, and Tauri v2 sidecar",
    year: "2026",
    status: "Public Repo · Go + Tauri v2",
    briefSummary:
      "Desktop and web API workbench pairing a React/CodeMirror 6 UI with a Go Chi execution engine bundled as a Tauri v2 sidecar.",
    deepSummary:
      "Engineered to inspect real HTTP and WebSocket traffic without mandatory cloud sync or accounts. A Go 1.22+ Chi engine wraps custom http.Transport hooks to record DNS, TCP, TLS handshake, TTFB, download timings, redirect chains, and TLS certificates alongside a dynamic mock server. The frontend embeds CodeMirror 6 for JSON bodies and Postman-compatible JS scripting (pm.test, pm.expect, pm.environment.set) and packages the Go binary as a Tauri v2 sidecar.",
    problem:
      "Browser-based API clients cannot expose socket-level DNS/TCP/TLS timing, inspect raw peer certificates, or bypass CORS cleanly—while heavyweight Electron tools require cloud accounts and high memory footprints.",
    architectureNarrative:
      "A Bun monorepo coordinates the Vite + React workbench (apps/web), the Go execution and mock engine (apps/api), the Rust Tauri v2 desktop wrapper (apps/desktop) managing the Go binary via tauri-plugin-shell, and a Next.js landing app (apps/www). Request/response bodies are capped at 10MB via io.LimitReader and bound to localhost by default.",
    hardestEdgeCase:
      "Preventing unbounded response bodies from exhausting local memory while accurately capturing per-hop 3xx redirect timings and TLS metadata through custom Go http.Transport hooks.",
    stack: [
      "Go 1.22+",
      "Chi v5",
      "http.Transport",
      "React 18",
      "TypeScript",
      "Zustand",
      "CodeMirror 6",
      "WebSockets",
      "Tauri v2 (Rust)",
      "Bun Monorepo",
      "Nginx / Docker",
    ],
    repoUrl: "https://github.com/shivamsinghAIMLops32/httply",
    sourceNote:
      "Grounded in its 152-file monorepo tree (Go executor/mock tests, integration harness, and 6 TypeScript service unit test suites) plus README specifications.",
    marginNotes: [
      {
        id: "htp-mn-1",
        index: "02.a",
        anchor: "httply",
        title: "Sidecar Model",
        body: "Tauri v2 launches the compiled Go binary locally, avoiding Node/Electron bundling overhead.",
      },
      {
        id: "htp-mn-2",
        index: "02.b",
        anchor: "httply",
        title: "10MB Cap",
        body: "README security model caps request and response bodies at 10MB using io.LimitReader.",
      },
    ],
    diagram: {
      id: "diagram-httply",
      title: "Fig. 02 — Httply Desktop Sidecar & Execution Topology",
      subtitle: "9 components · 10 orthogonal links · 3 traceable flows",
      viewBox: { width: 920, height: 472 },
      nodes: [
        {
          id: "tauri-shell",
          label: "Tauri v2 Shell",
          sublabel: "Rust · plugin-shell",
          kind: "client",
          x: 52,
          y: 58,
          width: 176,
          height: 64,
          role: "Packages the web workbench as a native Windows/macOS binary and spawns the compiled Go API executable as a managed local sidecar process.",
          tradeOff: "Requires building platform-specific Go sidecar binaries alongside Rust compilation, in exchange for far smaller footprint than Electron and full local socket access.",
          snippet: {
            filename: "README.md (sidecar build)",
            language: "bash",
            code: `cd apps/api
go build -o ../desktop/src-tauri/binaries/api-sidecar-x86_64-pc-windows-msvc.exe ./cmd/server
cd ../desktop
bunx tauri dev`,
          },
        },
        {
          id: "web-ui",
          label: "React Workbench",
          sublabel: "Vite · Zustand · CM6",
          kind: "client",
          x: 356,
          y: 58,
          width: 196,
          height: 64,
          role: "Hosts the request builder, key-value editors, CodeMirror 6 editors, collection runner, response timing waterfall, cert viewer, and redirect chain inspector.",
          tradeOff: "Runs entirely as a client-side SPA with modular Zustand stores instead of relying on a remote workspace database, keeping startup immediate and offline-first.",
          snippet: {
            filename: "apps/web/src (module layout)",
            language: "text",
            code: `stores/    # app, collection, environment, history, log, mock, workspace
services/  # dual-engine-executor, script-sandbox, curl-parser, code-generators`,
          },
        },
        {
          id: "js-sandbox",
          label: "Script Sandbox",
          sublabel: "pm.test · env vars",
          kind: "worker",
          x: 680,
          y: 58,
          width: 188,
          height: 64,
          role: "Executes Postman-compatible pre-request and post-response JavaScript assertions (pm.test, pm.expect, pm.response) and environment variable mutations.",
          tradeOff: "Evaluates user scripts client-side next to the active Zustand environment store, avoiding backend round-trips while relying on sandbox scoping for isolation.",
          snippet: {
            filename: "apps/web/src/services",
            language: "text",
            code: `script-sandbox.ts
variable-resolver.ts
__tests__/script-sandbox.test.ts
__tests__/variable-resolver.test.ts`,
          },
        },
        {
          id: "local-store",
          label: "Local Persistence",
          sublabel: "db.ts · Workspaces",
          kind: "storage",
          x: 52,
          y: 204,
          width: 176,
          height: 64,
          role: "Stores saved collections, request history, mock route configs, and environment variables locally without requiring user accounts or cloud sync.",
          tradeOff: "Eliminates hosted auth/sync infrastructure and keeps secrets on the developer machine, trading automatic cross-device sync for explicit import/export.",
          snippet: {
            filename: "apps/web/src/storage",
            language: "text",
            code: `apps/web/src/storage/db.ts
apps/web/src/services/workspace-sync.ts`,
          },
        },
        {
          id: "go-engine",
          label: "Go Exec Engine",
          sublabel: "Chi :8080 · 10MB cap",
          kind: "service",
          x: 356,
          y: 204,
          width: 196,
          height: 64,
          role: "Binds localhost by default, routes API execution requests via go-chi/chi/v5, enforces 10MB io.LimitReader caps, and handles multipart/binary streaming.",
          tradeOff: "Routes outbound developer requests through a local Go proxy instead of browser fetch(), unlocking CORS-free inspection and raw TLS telemetry at the cost of a local process dependency.",
          snippet: {
            filename: "README.md (production routing)",
            language: "text",
            code: `# Production reverse-proxy layout (nginx.prod.conf)
/api/  -> Go Backend container (:8080)
/ws/   -> Go Backend container (:8080)
/app/  -> Vite Web App container
/      -> Next.js Marketing container (:3000)`,
          },
        },
        {
          id: "mock-engine",
          label: "Dynamic Mock",
          sublabel: "mock_engine.go",
          kind: "service",
          x: 680,
          y: 204,
          width: 188,
          height: 64,
          role: "Serves configurable dynamic mock routes (status codes, latency delays, raw JSON bodies) directly inside the Go engine for frontend testing.",
          tradeOff: "Co-locates mock serving inside apps/api instead of spawning a separate mock server binary, minimizing port coordination during local development.",
          snippet: {
            filename: "apps/api/internal/mock",
            language: "text",
            code: `apps/api/internal/mock/mock_engine.go
apps/api/internal/mock/mock_engine_test.go`,
          },
        },
        {
          id: "ws-inspector",
          label: "WebSocket Client",
          sublabel: "ws:// · wss:// frames",
          kind: "client",
          x: 140,
          y: 348,
          width: 196,
          height: 64,
          role: "Maintains full-duplex ws:// and wss:// connections with an IN/OUT directional frame timeline, byte sizes, JSON formatting, and message composer.",
          tradeOff: "Streams live frames directly into the inspector view with explicit directional tagging rather than persisting unbounded socket transcripts to disk.",
          snippet: {
            filename: "apps/web/src/components/websocket",
            language: "text",
            code: `apps/web/src/components/websocket/WebSocketClient.tsx`,
          },
        },
        {
          id: "timing-probe",
          label: "http.Transport",
          sublabel: "DNS · TCP · TLS · TTFB",
          kind: "worker",
          x: 396,
          y: 348,
          width: 196,
          height: 64,
          role: "Instruments Go net/http client hooks to measure DNS lookup, TCP connect, TLS handshake, TTFB, content download, 3xx redirect hops, and peer certs.",
          tradeOff: "Uses Go's standard http.Transport instrumentation instead of libcurl bindings to keep cross-platform builds clean and dependency-free.",
          snippet: {
            filename: "apps/api/internal/executor",
            language: "text",
            code: `apps/api/internal/executor/executor.go
apps/api/internal/executor/registry.go
apps/api/internal/executor/timing.go
apps/api/internal/executor/executor_test.go`,
          },
        },
        {
          id: "target-api",
          label: "Upstream Target",
          sublabel: "HTTP / TLS / WS",
          kind: "external",
          x: 680,
          y: 348,
          width: 188,
          height: 64,
          role: "Any external or local HTTP/HTTPS/WebSocket server under test, returning status codes, headers, TLS certificates, redirect chains, or duplex frames.",
          tradeOff: "Requests originate from the user's machine/sidecar rather than cloud relay nodes, enabling localhost and private-VPC endpoint testing.",
          snippet: {
            filename: "tests/testserver",
            language: "text",
            code: `tests/testserver/main.go
tests/integration/harness_test.go`,
          },
        },
      ],
      edges: [
        {
          id: "htp-e-tauri-ui",
          from: "tauri-shell",
          to: "web-ui",
          label: "hosts SPA",
          points: [
            { x: 228, y: 90 },
            { x: 356, y: 90 },
          ],
          labelPosition: { x: 292, y: 76 },
        },
        {
          id: "htp-e-ui-sandbox",
          from: "web-ui",
          to: "js-sandbox",
          label: "pre/post JS",
          points: [
            { x: 552, y: 90 },
            { x: 680, y: 90 },
          ],
          labelPosition: { x: 616, y: 76 },
        },
        {
          id: "htp-e-tauri-go",
          from: "tauri-shell",
          to: "go-engine",
          label: "sidecar proc",
          dashed: true,
          points: [
            { x: 140, y: 122 },
            { x: 140, y: 158 },
            { x: 406, y: 158 },
            { x: 406, y: 204 },
          ],
          labelPosition: { x: 248, y: 158 },
        },
        {
          id: "htp-e-ui-store",
          from: "web-ui",
          to: "local-store",
          label: "persist state",
          points: [
            { x: 356, y: 108 },
            { x: 288, y: 108 },
            { x: 288, y: 236 },
            { x: 228, y: 236 },
          ],
          labelPosition: { x: 288, y: 192 },
        },
        {
          id: "htp-e-ui-go",
          from: "web-ui",
          to: "go-engine",
          label: "localhost HTTP",
          points: [
            { x: 472, y: 122 },
            { x: 472, y: 204 },
          ],
          labelPosition: { x: 526, y: 164 },
        },
        {
          id: "htp-e-go-mock",
          from: "go-engine",
          to: "mock-engine",
          label: "match mock",
          points: [
            { x: 552, y: 236 },
            { x: 680, y: 236 },
          ],
          labelPosition: { x: 616, y: 222 },
        },
        {
          id: "htp-e-go-ws",
          from: "go-engine",
          to: "ws-inspector",
          label: "/ws/ proxy",
          points: [
            { x: 356, y: 252 },
            { x: 316, y: 252 },
            { x: 316, y: 306 },
            { x: 238, y: 306 },
            { x: 238, y: 348 },
          ],
          labelPosition: { x: 278, y: 306 },
        },
        {
          id: "htp-e-go-probe",
          from: "go-engine",
          to: "timing-probe",
          label: "trace hooks",
          points: [
            { x: 494, y: 268 },
            { x: 494, y: 348 },
          ],
          labelPosition: { x: 540, y: 308 },
        },
        {
          id: "htp-e-probe-target",
          from: "timing-probe",
          to: "target-api",
          label: "HTTP / TLS",
          points: [
            { x: 592, y: 380 },
            { x: 680, y: 380 },
          ],
          labelPosition: { x: 636, y: 366 },
        },
        {
          id: "htp-e-ws-target",
          from: "ws-inspector",
          to: "target-api",
          label: "duplex WS frames",
          bidirectional: true,
          points: [
            { x: 238, y: 412 },
            { x: 238, y: 440 },
            { x: 774, y: 440 },
            { x: 774, y: 412 },
          ],
          labelPosition: { x: 506, y: 440 },
        },
      ],
      flows: [
        {
          id: "htp-flow-http",
          label: "HTTP Timing & Assertions",
          summary: "Pre-request JS resolves env vars, Go executes via instrumented http.Transport, and post-response scripts run pm.test assertions.",
          nodeIds: ["web-ui", "js-sandbox", "go-engine", "timing-probe", "target-api"],
          edgeIds: ["htp-e-ui-sandbox", "htp-e-ui-go", "htp-e-go-probe", "htp-e-probe-target"],
        },
        {
          id: "htp-flow-ws",
          label: "Duplex WebSocket Session",
          summary: "Full-duplex ws:// / wss:// connection streams IN/OUT frames with byte counts and formatted JSON payloads.",
          nodeIds: ["web-ui", "go-engine", "ws-inspector", "target-api"],
          edgeIds: ["htp-e-ui-go", "htp-e-go-ws", "htp-e-ws-target"],
        },
        {
          id: "htp-flow-mock",
          label: "Local Mock Route",
          summary: "Requests match dynamic routes inside the Go sidecar mock engine without touching external networks.",
          nodeIds: ["tauri-shell", "web-ui", "go-engine", "mock-engine", "local-store"],
          edgeIds: ["htp-e-tauri-ui", "htp-e-tauri-go", "htp-e-ui-go", "htp-e-go-mock", "htp-e-ui-store"],
        },
      ],
    },
  },
  {
    id: "architect-ai",
    index: "03",
    title: "Architect AI",
    repoName: "architect-ai-workspace",
    tagline: "Collaborative React Flow canvas with two-stage NVIDIA NIM agent orchestration",
    year: "2026",
    status: "Public Repo · Bun + Next.js 15",
    briefSummary:
      "Multi-user architecture design tool pairing a two-stage Llama 3.3 70B + Qwen 2.5 Coder 32B pipeline with live WebSocket canvas sync.",
    deepSummary:
      "Turns natural-language system requirements into tier-aware React Flow diagrams (Client → Gateway → Service → Data → External) with ports, scaling hints, API routes, and protocol edges. Built as a monorepo with a Bun/Hono API, Neon PostgreSQL via Drizzle ORM, Better Auth sessions, native WebSockets for live cursor and drag sync, and public read-only share links.",
    problem:
      "Generating a readable distributed-system diagram and matching infrastructure starter code in a single LLM call couples layout validity to slow config generation and blocks interactive editing.",
    architectureNarrative:
      "The Bun/Hono backend splits generation into two stages via NVIDIA NIM: Stage 1 (meta/llama-3.3-70b-instruct) streams a structured JSON node/edge graph using current canvas state; Stage 2 (qwen/qwen2.5-coder-32b-instruct) executes asynchronously in the background to synthesize docker-compose.yml and starter config. Native WebSockets fan out live cursor coordinates and node drags across authenticated workspace participants.",
    hardestEdgeCase:
      "Keeping automated tier-aware layout deterministic as users drag nodes concurrently over WebSockets while the asynchronous Coder agent consumes the completed graph snapshot.",
    stack: [
      "Bun",
      "Hono",
      "Next.js 15",
      "React Flow",
      "Zustand",
      "WebSockets",
      "Drizzle ORM",
      "Neon PostgreSQL",
      "Better Auth",
      "NVIDIA NIM",
      "Llama 3.3 70B",
      "Qwen 2.5 Coder 32B",
    ],
    repoUrl: "https://github.com/shivamsinghAIMLops32/architect-ai-workspace",
    sourceNote:
      "High-complexity original public repository (76 files, May 2026) selected alongside resume projects. Grounded in its repository tree and README orchestration specification.",
    marginNotes: [
      {
        id: "arch-mn-1",
        index: "03.a",
        anchor: "architect-ai",
        title: "Two-Stage NIM",
        body: "Separates structured topology generation (Llama 3.3 70B) from background Compose/infra codegen (Qwen 2.5 Coder 32B).",
      },
      {
        id: "arch-mn-2",
        index: "03.b",
        anchor: "architect-ai",
        title: "Tiered Auto-Layout",
        body: "Orders generated graphs along Client → Gateway → Service → Data → External tiers.",
      },
    ],
    diagram: {
      id: "diagram-architect-ai",
      title: "Fig. 03 — Architect AI Two-Stage Orchestration & Live Sync",
      subtitle: "8 components · 9 orthogonal links · 3 traceable flows",
      viewBox: { width: 920, height: 468 },
      nodes: [
        {
          id: "next-canvas",
          label: "Next.js 15 Canvas",
          sublabel: "React Flow · Zustand",
          kind: "client",
          x: 52,
          y: 78,
          width: 184,
          height: 64,
          role: "Renders interactive tier-aware architecture diagrams with @xyflow/react custom nodes/edges, node editor drawer, and Zustand project state.",
          tradeOff: "Uses React Flow with custom tier layout helpers (lib/layout.ts) rather than raw SVG primitives, accelerating pan/zoom/drag ergonomics at the cost of library bundle weight.",
          snippet: {
            filename: "nvidia_frontend/src (layout)",
            language: "text",
            code: `components/canvas/
  CanvasEditor.tsx   CustomEdge.tsx   CustomNode.tsx
  NodeEditorPanel.tsx  ProjectSidebar.tsx  ShareButton.tsx
hooks/useProjectWebSocket.ts`,
          },
        },
        {
          id: "hono-api",
          label: "Bun / Hono API",
          sublabel: "Better Auth · REST",
          kind: "service",
          x: 356,
          y: 78,
          width: 188,
          height: 64,
          role: "Exposes authenticated REST routes for projects, canvas persistence, AI generation triggers, and public share token issuance.",
          tradeOff: "Runs Hono on Bun rather than Node.js/Express for fast cold starts and native TypeScript execution while sharing Drizzle schema types directly.",
          snippet: {
            filename: "nvidia_backend/src (routes)",
            language: "text",
            code: `nvidia_backend/src/routes/
  ai.ts   canvas.ts   projects.ts   share.ts   ws.ts`,
          },
        },
        {
          id: "ws-hub",
          label: "WebSocket Hub",
          sublabel: "routes/ws.ts · Sync",
          kind: "gateway",
          x: 680,
          y: 78,
          width: 188,
          height: 64,
          role: "Broadcasts real-time cursor movements and node drag events to collaborators joined to the same project canvas room.",
          tradeOff: "Uses native WebSockets integrated directly in the Bun/Hono server instead of a hosted CRDT relay, keeping deployment self-contained with simpler horizontal scaling limits.",
          snippet: {
            filename: "README.md (.env config)",
            language: "ini",
            code: `NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_WS_URL=ws://localhost:3000/ws`,
          },
        },
        {
          id: "share-view",
          label: "Read-Only Share",
          sublabel: "/share/[token]",
          kind: "client",
          x: 52,
          y: 212,
          width: 184,
          height: 64,
          role: "Serves unauthenticated, read-only architecture views using tokenized share links generated from an authenticated workspace.",
          tradeOff: "Grants capability access via share token URLs rather than forcing viewer sign-ups, separating public read routes from write-authenticated canvas mutations.",
          snippet: {
            filename: "nvidia_frontend/src/app/share",
            language: "text",
            code: `nvidia_frontend/src/app/share/[token]/page.tsx
nvidia_backend/src/routes/share.ts`,
          },
        },
        {
          id: "orchestrator",
          label: "AI Orchestrator",
          sublabel: "ai-orchestrator.ts",
          kind: "worker",
          x: 356,
          y: 212,
          width: 188,
          height: 64,
          role: "Coordinates the two-stage pipeline: passes prompt + current canvas state to Stage 1, then triggers Stage 2 asynchronously with the resulting JSON graph.",
          tradeOff: "Splits planning and config synthesis across two specialized models instead of one monolithic prompt, lowering time-to-canvas at the cost of two inference calls.",
          snippet: {
            filename: "nvidia_backend/src/services",
            language: "text",
            code: `nvidia_backend/src/services/ai-orchestrator.ts
nvidia_backend/src/lib/nvidia.ts
nvidia_backend/src/config/model.ts`,
          },
        },
        {
          id: "neon-pg",
          label: "Neon PostgreSQL",
          sublabel: "Drizzle ORM Schema",
          kind: "database",
          x: 680,
          y: 212,
          width: 188,
          height: 64,
          role: "Persists authenticated users, project metadata, serialized canvas graphs, share tokens, and generated infrastructure artifacts via Drizzle ORM.",
          tradeOff: "Targets serverless Neon PostgreSQL instead of a local-only DB container so development and hosted deployments share identical SQL schemas.",
          snippet: {
            filename: "README.md (.env config)",
            language: "ini",
            code: `DATABASE_URL=postgresql://user:password@hostname/db
NVIDIA_API_KEY=your_nvidia_nim_api_key
BETTER_AUTH_SECRET=generate_a_random_secret_string`,
          },
        },
        {
          id: "llama-agent",
          label: "Architect Agent",
          sublabel: "Llama 3.3 70B · NIM",
          kind: "external",
          x: 208,
          y: 356,
          width: 196,
          height: 64,
          role: "Stage 1 model converting natural-language requirements and existing canvas context into structured JSON nodes (tiers, stacks, ports, routes) and edges.",
          tradeOff: "Relies on NVIDIA NIM hosted inference (OpenAI SDK wrapper) for 70B-class structured reasoning rather than local quantised weights.",
          snippet: {
            filename: "README.md (Stage 1)",
            language: "text",
            code: `Stage 1 (Architect Agent):
  model: meta/llama-3.3-70b-instruct
  output: structured JSON graph (nodes + edges)`,
          },
        },
        {
          id: "qwen-agent",
          label: "Coder Agent",
          sublabel: "Qwen 2.5 Coder 32B",
          kind: "external",
          x: 512,
          y: 356,
          width: 196,
          height: 64,
          role: "Stage 2 background agent consuming the finalized architecture JSON to generate starter configuration files such as docker-compose.yml.",
          tradeOff: "Runs asynchronously behind graph rendering so code generation latency never blocks the user from inspecting or editing the diagram.",
          snippet: {
            filename: "README.md (Stage 2)",
            language: "text",
            code: `Stage 2 (Coder Agent):
  model: qwen/qwen2.5-coder-32b-instruct
  output: docker-compose.yml / infra config`,
          },
        },
      ],
      edges: [
        {
          id: "arch-e-canvas-api",
          from: "next-canvas",
          to: "hono-api",
          label: "REST / JSON",
          points: [
            { x: 236, y: 110 },
            { x: 356, y: 110 },
          ],
          labelPosition: { x: 296, y: 96 },
        },
        {
          id: "arch-e-canvas-ws",
          from: "next-canvas",
          to: "ws-hub",
          label: "live cursors & drag sync",
          bidirectional: true,
          points: [
            { x: 144, y: 78 },
            { x: 144, y: 34 },
            { x: 774, y: 34 },
            { x: 774, y: 78 },
          ],
          labelPosition: { x: 459, y: 34 },
        },
        {
          id: "arch-e-api-ws",
          from: "hono-api",
          to: "ws-hub",
          label: "broadcast",
          points: [
            { x: 544, y: 110 },
            { x: 680, y: 110 },
          ],
          labelPosition: { x: 612, y: 96 },
        },
        {
          id: "arch-e-share-api",
          from: "share-view",
          to: "hono-api",
          label: "token GET",
          points: [
            { x: 236, y: 244 },
            { x: 296, y: 244 },
            { x: 296, y: 128 },
            { x: 356, y: 128 },
          ],
          labelPosition: { x: 296, y: 186 },
        },
        {
          id: "arch-e-api-orch",
          from: "hono-api",
          to: "orchestrator",
          label: "prompt + state",
          points: [
            { x: 450, y: 142 },
            { x: 450, y: 212 },
          ],
          labelPosition: { x: 500, y: 177 },
        },
        {
          id: "arch-e-api-db",
          from: "hono-api",
          to: "neon-pg",
          label: "Drizzle SQL",
          points: [
            { x: 544, y: 128 },
            { x: 612, y: 128 },
            { x: 612, y: 244 },
            { x: 680, y: 244 },
          ],
          labelPosition: { x: 612, y: 186 },
        },
        {
          id: "arch-e-ws-db",
          from: "ws-hub",
          to: "neon-pg",
          label: "persist graph",
          dashed: true,
          points: [
            { x: 774, y: 142 },
            { x: 774, y: 212 },
          ],
          labelPosition: { x: 822, y: 177 },
        },
        {
          id: "arch-e-orch-llama",
          from: "orchestrator",
          to: "llama-agent",
          label: "Stage 1: graph",
          points: [
            { x: 412, y: 276 },
            { x: 412, y: 316 },
            { x: 306, y: 316 },
            { x: 306, y: 356 },
          ],
          labelPosition: { x: 306, y: 316 },
        },
        {
          id: "arch-e-orch-qwen",
          from: "orchestrator",
          to: "qwen-agent",
          label: "Stage 2: config",
          dashed: true,
          points: [
            { x: 488, y: 276 },
            { x: 488, y: 316 },
            { x: 610, y: 316 },
            { x: 610, y: 356 },
          ],
          labelPosition: { x: 610, y: 316 },
        },
      ],
      flows: [
        {
          id: "arch-flow-ai",
          label: "Two-Stage AI Generation",
          summary: "Prompt + existing canvas flow through Llama 3.3 70B for structured topology JSON, then Qwen 2.5 Coder 32B asynchronously writes infra config.",
          nodeIds: ["next-canvas", "hono-api", "orchestrator", "llama-agent", "qwen-agent", "neon-pg"],
          edgeIds: ["arch-e-canvas-api", "arch-e-api-orch", "arch-e-orch-llama", "arch-e-orch-qwen", "arch-e-api-db"],
        },
        {
          id: "arch-flow-collab",
          label: "Live WebSocket Sync",
          summary: "Collaborators exchange cursor coordinates and node drags directly through the WebSocket hub with graph persistence.",
          nodeIds: ["next-canvas", "ws-hub", "hono-api", "neon-pg"],
          edgeIds: ["arch-e-canvas-ws", "arch-e-api-ws", "arch-e-ws-db"],
        },
        {
          id: "arch-flow-share",
          label: "Public Share Token",
          summary: "Read-only /share/[token] viewers fetch persisted graphs from the Hono API without workspace login.",
          nodeIds: ["share-view", "hono-api", "neon-pg"],
          edgeIds: ["arch-e-share-api", "arch-e-api-db"],
        },
      ],
    },
  },
  {
    id: "hls-pipeline",
    index: "04",
    title: "HLS Video Transcoding Pipeline",
    repoName: "hls-ffmpeg",
    tagline: "Queue-backed adaptive bitrate transcoding with presigned R2 uploads and FFmpeg workers",
    year: "2025",
    status: "Public Repo · Bun + Node Worker",
    briefSummary:
      "Decoupled API and worker transcoding system using presigned S3/R2 uploads, BullMQ/Redis job queuing, and multi-bitrate HLS FFmpeg output.",
    deepSummary:
      "Separates video upload orchestration from CPU-heavy transcoding. Clients request a presigned S3/R2 upload URL from the Bun/Hono API, upload raw video directly to object storage, and notify the webhook endpoint to enqueue a BullMQ job on Redis. Scalable Node.js workers pull jobs with configurable WORKER_CONCURRENCY, run Fluent-FFmpeg to produce 1080p/720p/360p HLS playlists plus thumbnails, upload segments back to R2, and report job progress.",
    problem:
      "Routing large MP4 uploads and blocking FFmpeg transcoding through a web API server saturates HTTP workers, causes timeouts, and prevents independent horizontal scaling of media compute.",
    architectureNarrative:
      "The public repository splits into api/ (Bun, Hono, BetterAuth, Drizzle ORM on PostgreSQL) and worker/ (Node.js, Fluent-FFmpeg, BullMQ, AWS SDK for Cloudflare R2). Presigned URLs keep raw video bytes off the API server while Redis/BullMQ queues isolate encoding failures and concurrency limits. A separate companion repo (video-streaming-ffmpeg) explores spawning ephemeral one-shot Docker FFmpeg containers against RustFS.",
    hardestEdgeCase:
      "Coordinating upload webhooks, worker concurrency limits (WORKER_CONCURRENCY), and progress tracking between decoupled object storage, Redis queues, and PostgreSQL job rows without stalling the API.",
    stack: [
      "Bun",
      "Hono",
      "Node.js",
      "Fluent-FFmpeg",
      "BullMQ",
      "Redis",
      "Cloudflare R2 / S3",
      "PostgreSQL",
      "Drizzle ORM",
      "BetterAuth",
      "Docker Compose",
    ],
    repoUrl: "https://github.com/shivamsinghAIMLops32/hls-ffmpeg",
    sourceNote:
      "Transparency note: Resume_Dec2026.pdf describes a Go channel-based worker pool version using MinIO. On public GitHub, the matching repos are hls-ffmpeg (Bun/Hono + Node.js/BullMQ/R2, diagrammed here) and video-streaming-ffmpeg (Bun/Hono + RustFS + ephemeral Docker FFmpeg container). No public Go HLS repo was found.",
    marginNotes: [
      {
        id: "hls-mn-1",
        index: "04.a",
        anchor: "hls-pipeline",
        title: "Language Delta",
        body: "Public repo implements the API/worker in TypeScript (Bun + Node.js/BullMQ) rather than the Go channel pool described on the resume.",
      },
      {
        id: "hls-mn-2",
        index: "04.b",
        anchor: "hls-pipeline",
        title: "Companion Repo",
        body: "See video-streaming-ffmpeg for an alternate RustFS + one-shot Docker container transcoder.",
        href: "https://github.com/shivamsinghAIMLops32/video-streaming-ffmpeg",
      },
    ],
    diagram: {
      id: "diagram-hls-pipeline",
      title: "Fig. 04 — HLS Video Transcoding & Queue Topology (hls-ffmpeg)",
      subtitle: "7 components · 8 orthogonal links · 3 traceable flows",
      viewBox: { width: 920, height: 452 },
      nodes: [
        {
          id: "upload-client",
          label: "Client / Player",
          sublabel: "Upload + HLS.js",
          kind: "client",
          x: 52,
          y: 78,
          width: 176,
          height: 64,
          role: "Requests presigned upload URLs, sends raw video bytes straight to R2/S3, notifies the upload webhook, and polls job status for HLS playlist playback.",
          tradeOff: "Requires two client round-trips (presign + direct PUT + webhook) instead of a single multipart POST, keeping multi-gigabyte video streams completely off the API server.",
          snippet: {
            filename: "README.md (API endpoints)",
            language: "text",
            code: `POST /upload/presigned  # Get S3/R2 presigned URL
POST /upload/webhook    # Notify system of new upload
GET  /jobs              # List status, progress, and URLs`,
          },
        },
        {
          id: "hono-api",
          label: "Bun / Hono API",
          sublabel: "BetterAuth · Presign",
          kind: "service",
          x: 356,
          y: 78,
          width: 188,
          height: 64,
          role: "Handles BetterAuth sessions, mints signed S3/R2 upload URLs, accepts upload webhooks, enqueues BullMQ jobs, and serves job status queries.",
          tradeOff: "Keeps the control plane on lightweight Bun/Hono while pushing CPU-bound FFmpeg work to Node.js workers so API response latency stays flat under encoding load.",
          snippet: {
            filename: "api/src (structure)",
            language: "text",
            code: `api/src/index.ts      # /upload/presigned, /upload/webhook, /jobs
api/src/auth.ts       # BetterAuth config
api/src/queue.ts      # BullMQ enqueue producer
api/src/storage.ts    # Presigned R2/S3 URLs`,
          },
        },
        {
          id: "r2-storage",
          label: "Cloudflare R2 / S3",
          sublabel: "Raw MP4 · HLS Out",
          kind: "storage",
          x: 680,
          y: 78,
          width: 188,
          height: 64,
          role: "Stores source uploaded videos and serves finalized adaptive bitrate HLS playlists, .ts segments, and generated thumbnails via public bucket URL.",
          tradeOff: "Uses S3-compatible R2 object storage for direct uploads and CDN egress instead of local container volumes, allowing stateless horizontal worker scaling.",
          snippet: {
            filename: "README.md (.env config)",
            language: "ini",
            code: `R2_ACCOUNT_ID=your_account_id
R2_ACCESS_KEY_ID=your_access_key
R2_SECRET_ACCESS_KEY=your_secret_key
R2_BUCKET_NAME=your_bucket_name
R2_PUBLIC_URL=https://pub-xxx.r2.dev`,
          },
        },
        {
          id: "postgres",
          label: "PostgreSQL",
          sublabel: "Drizzle · Jobs DB",
          kind: "database",
          x: 160,
          y: 222,
          width: 184,
          height: 64,
          role: "Stores persistent transcoding job records, current status, progress percentages, auth state, and output HLS URLs queried by GET /jobs.",
          tradeOff: "Tracks durable job state in PostgreSQL alongside BullMQ's transient Redis state so completed job metadata and user history remain queryable.",
          snippet: {
            filename: "README.md (.env config)",
            language: "ini",
            code: `DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=video_saas
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/video_saas`,
          },
        },
        {
          id: "bullmq-redis",
          label: "Redis + BullMQ",
          sublabel: "Job Queue :6379",
          kind: "queue",
          x: 424,
          y: 222,
          width: 188,
          height: 64,
          role: "Buffers video transcoding jobs between the Bun/Hono webhook handler and scalable Node.js worker instances.",
          tradeOff: "Adds a Redis queue dependency rather than spawning child FFmpeg processes inline, preventing OOM bursts when many videos finish uploading concurrently.",
          snippet: {
            filename: "README.md (.env config)",
            language: "ini",
            code: `# --- Redis ---
REDIS_HOST=localhost
REDIS_PORT=6379`,
          },
        },
        {
          id: "ffmpeg-worker",
          label: "Node.js Worker",
          sublabel: "Fluent-FFmpeg Pool",
          kind: "worker",
          x: 680,
          y: 222,
          width: 188,
          height: 64,
          role: "Consumes BullMQ tasks with configurable concurrency: downloads raw video from R2, transcodes HLS bitrates, captures thumbnails, and uploads outputs.",
          tradeOff: "Runs the worker on Node.js (separate from Bun API) for mature Fluent-FFmpeg and AWS SDK stream compatibility at the cost of maintaining two JS runtimes.",
          snippet: {
            filename: "worker/src (structure)",
            language: "text",
            code: `worker/src/index.ts        # BullMQ listener & concurrency
worker/src/processor.ts    # Download -> Transcode -> Thumbnail -> Upload
worker/src/storage.ts      # R2 helpers
WORKER_CONCURRENCY=2`,
          },
        },
        {
          id: "hls-variants",
          label: "HLS Output Ladder",
          sublabel: "1080p · 720p · 360p · Thumb",
          kind: "storage",
          x: 536,
          y: 356,
          width: 332,
          height: 62,
          role: "Adaptive bitrate output bundle consisting of master .m3u8 playlist, 1080p/720p/360p variant segments, and preview thumbnail uploaded back to R2.",
          tradeOff: "Transcodes all three resolution rungs eagerly per upload rather than lazily on demand, trading higher compute per video for instant adaptive switching.",
          snippet: {
            filename: "README.md (features)",
            language: "text",
            code: `Transcoding: HLS (.m3u8) multi-bitrate ladder
Profiles:    1080p · 720p · 360p + thumbnail
Tracking:    Real-time progress updates via /jobs`,
          },
        },
      ],
      edges: [
        {
          id: "hls-e-client-api",
          from: "upload-client",
          to: "hono-api",
          label: "presign / webhook",
          points: [
            { x: 228, y: 110 },
            { x: 356, y: 110 },
          ],
          labelPosition: { x: 292, y: 96 },
        },
        {
          id: "hls-e-client-r2",
          from: "upload-client",
          to: "r2-storage",
          label: "direct signed PUT / HLS GET",
          bidirectional: true,
          points: [
            { x: 140, y: 78 },
            { x: 140, y: 34 },
            { x: 774, y: 34 },
            { x: 774, y: 78 },
          ],
          labelPosition: { x: 457, y: 34 },
        },
        {
          id: "hls-e-api-pg",
          from: "hono-api",
          to: "postgres",
          label: "job metadata",
          points: [
            { x: 404, y: 142 },
            { x: 404, y: 182 },
            { x: 252, y: 182 },
            { x: 252, y: 222 },
          ],
          labelPosition: { x: 328, y: 182 },
        },
        {
          id: "hls-e-api-queue",
          from: "hono-api",
          to: "bullmq-redis",
          label: "enqueue",
          dashed: true,
          points: [
            { x: 496, y: 142 },
            { x: 496, y: 182 },
            { x: 518, y: 182 },
            { x: 518, y: 222 },
          ],
          labelPosition: { x: 544, y: 182 },
        },
        {
          id: "hls-e-queue-worker",
          from: "bullmq-redis",
          to: "ffmpeg-worker",
          label: "pop job",
          points: [
            { x: 612, y: 254 },
            { x: 680, y: 254 },
          ],
          labelPosition: { x: 646, y: 240 },
        },
        {
          id: "hls-e-worker-r2",
          from: "ffmpeg-worker",
          to: "r2-storage",
          label: "raw GET / HLS PUT",
          bidirectional: true,
          points: [
            { x: 774, y: 222 },
            { x: 774, y: 142 },
          ],
          labelPosition: { x: 830, y: 182 },
        },
        {
          id: "hls-e-worker-hls",
          from: "ffmpeg-worker",
          to: "hls-variants",
          label: "encode ladder",
          points: [
            { x: 774, y: 286 },
            { x: 774, y: 356 },
          ],
          labelPosition: { x: 828, y: 321 },
        },
        {
          id: "hls-e-worker-pg",
          from: "ffmpeg-worker",
          to: "postgres",
          label: "progress status",
          dashed: true,
          points: [
            { x: 716, y: 286 },
            { x: 716, y: 320 },
            { x: 252, y: 320 },
            { x: 252, y: 286 },
          ],
          labelPosition: { x: 454, y: 320 },
        },
      ],
      flows: [
        {
          id: "hls-flow-upload",
          label: "Direct Signed Upload",
          summary: "Client requests a presigned URL from Hono, PUTs raw video straight into R2, then triggers /upload/webhook.",
          nodeIds: ["upload-client", "hono-api", "r2-storage", "postgres"],
          edgeIds: ["hls-e-client-api", "hls-e-client-r2", "hls-e-api-pg"],
        },
        {
          id: "hls-flow-transcode",
          label: "Queue → FFmpeg Transcode",
          summary: "Webhook enqueues onto Redis/BullMQ; Node.js workers pull raw MP4s, emit 1080p/720p/360p HLS + thumbnails, and upload to R2.",
          nodeIds: ["hono-api", "bullmq-redis", "ffmpeg-worker", "r2-storage", "hls-variants", "postgres"],
          edgeIds: ["hls-e-api-queue", "hls-e-queue-worker", "hls-e-worker-r2", "hls-e-worker-hls", "hls-e-worker-pg"],
        },
        {
          id: "hls-flow-playback",
          label: "Status Poll & Playback",
          summary: "Client reads job status from PostgreSQL via GET /jobs and streams adaptive HLS playlists directly from R2.",
          nodeIds: ["upload-client", "hono-api", "postgres", "r2-storage"],
          edgeIds: ["hls-e-client-api", "hls-e-api-pg", "hls-e-client-r2"],
        },
      ],
    },
  },
];

export const workshopProjects: WorkshopProject[] = [
  {
    id: "tele-bot",
    index: "01",
    title: "Serverless Telegram Weather Bot",
    repoName: "tele-bot",
    summary:
      "Runs a dual-mode grammY + Hono weather bot on Bun supporting webhook or local polling, Open-Meteo multi-city inline disambiguation, and 100/day UTC rate limiting in Redis with automatic in-memory fallback.",
    stack: ["Bun", "Hono", "TypeScript", "grammY", "Open-Meteo", "Redis"],
    category: "Bots",
    year: "2026",
    repoUrl: "https://github.com/shivamsinghAIMLops32/tele-bot",
  },
  {
    id: "redis-server-rust",
    index: "02",
    title: "Mini-Redis Server (Rust)",
    repoName: "redis_server",
    summary:
      "Multi-threaded TCP key-value store built from scratch in Rust with Arc<Mutex> shared maps, lazy-expiration SETEX TTLs, Pub/Sub dead-subscriber pruning via retain_mut, and a Tokio benchmark binary.",
    stack: ["Rust", "TCP", "Concurrency", "Pub/Sub", "Tokio"],
    category: "Systems",
    year: "2026",
    repoUrl: "https://github.com/shivamsinghAIMLops32/redis_server",
  },
  {
    id: "redis-kvstore-go",
    index: "03",
    title: "Redis KV Store (Go)",
    repoName: "redis_kvstore",
    summary:
      "Implements a Redis-style key-value server directly on Go's net package with decoupled network handler, in-memory storage engine interface, and storage unit tests.",
    stack: ["Go", "net/TCP", "In-Memory Engine"],
    category: "Systems",
    year: "2026",
    repoUrl: "https://github.com/shivamsinghAIMLops32/redis_kvstore",
  },
  {
    id: "destructo-notes",
    index: "04",
    title: "Destructo Notes",
    repoName: "destructo-notes",
    summary:
      "Go API for encrypted self-destructing notes pairing AES encryption (internal/crypto/aes.go) with Redis-backed storage behind Caddy and Docker Compose.",
    stack: ["Go", "AES Crypto", "Redis", "Caddy", "Docker"],
    category: "Backend",
    year: "2026",
    repoUrl: "https://github.com/shivamsinghAIMLops32/destructo-notes",
  },
  {
    id: "hono-semantic-search",
    index: "05",
    title: "Hono Semantic Search",
    repoName: "hono-semantic-search",
    summary:
      "Zero-API-cost vector search service pairing Bun, Hono, Drizzle ORM, and PostgreSQL pgvector with local LM Studio embedding generation (nomic-embed-text-v1.5).",
    stack: ["Bun", "Hono", "Drizzle ORM", "pgvector", "LM Studio"],
    category: "AI / Search",
    year: "2026",
    repoUrl: "https://github.com/shivamsinghAIMLops32/hono-semantic-search",
  },
  {
    id: "rust-module-cleaner",
    index: "06",
    title: "Rust Module Cleaner",
    repoName: "rust_module_cleaner",
    summary:
      "Safe-by-default Rust CLI that scans directories (skipping .git and nested node_modules) and flags dormant node_modules whose sibling package.json exceeds a 40-day age threshold; requires --force to delete.",
    stack: ["Rust", "CLI", "Filesystem"],
    category: "CLI",
    year: "2026",
    repoUrl: "https://github.com/shivamsinghAIMLops32/rust_module_cleaner",
  },
  {
    id: "stranger-connect",
    index: "07",
    title: "StrangerConnect (DevConnect Pairing)",
    repoName: "omegle-cloning",
    summary:
      "Anonymous WebRTC video and Socket.IO text chat platform built with Next.js, custom server.ts, Redis LPUSH/RPOP interest queues, Prisma/PostgreSQL moderation, SHA-256 IP hashing, and Docker/Caddy.",
    stack: ["Next.js", "Socket.IO", "WebRTC", "Redis", "Prisma", "Docker"],
    category: "Real-Time",
    year: "2025",
    repoUrl: "https://github.com/shivamsinghAIMLops32/omegle-cloning",
    note: "Closely mirrors the resume's DevConnect entry; public repo documents Redis LPUSH/RPOP tag queues and does not document the Bloom filter listed on the resume.",
  },
  {
    id: "collab-draw",
    index: "08",
    title: "Collab Draw",
    repoName: "collab-draw",
    summary:
      "Multi-room collaborative whiteboard using Next.js, Yjs CRDTs over y-websocket, Redis Pub/Sub fan-out, and PostgreSQL/Prisma room persistence.",
    stack: ["Next.js", "Yjs", "WebSockets", "Redis Pub/Sub", "Prisma"],
    category: "Real-Time",
    year: "2025",
    repoUrl: "https://github.com/shivamsinghAIMLops32/collab-draw",
  },
];

export const curationNotes: CurationNotes = {
  totalPublicRepos: 114,
  inspectedAt: "Dec 2026",
  skipped: [
    {
      reason: "Forks without verified original commits",
      examples: ["kana-dojo", "Hacktoberfest", "pattern-craft", "devdocs", "ratecompany"],
    },
    {
      reason: "Empty or zero-content placeholders",
      examples: ["cProgramming", "image_Processing", "go_dsa", "pdf-parser", "3DPortfolio", "awwardWebsite"],
    },
    {
      reason: "Learning drills, chapter exercises, and DSA archives",
      examples: [
        "go_system_engg",
        "go_unix_cmds",
        "unix_os",
        "go_all",
        "DSA_PRACTISE",
        "java_leetcode",
        "rust_basics",
        "rust_advance",
        "rust_guess_game",
        "golang_basics",
        "typescript_basics",
        "advanceNodejs",
      ],
    },
    {
      reason: "Tutorial clones, starter apps, and single-purpose UI/practice repos",
      examples: [
        "traininfo",
        "react-todo-app",
        "react-counter_app",
        "stopwatch",
        "gifMania",
        "reactScrimba",
        "CSS_PROJECTS",
        "HTML_JSpractise",
        "nextjsSample",
        "draw-app",
        "draw-sync-app",
      ],
    },
  ],
  resumeGaps: [
    "Video Processing & HLS Pipeline: Resume_Dec2026.pdf describes a Go channel-based worker pool with MinIO. No public Go HLS repo exists; hls-ffmpeg (Bun/Hono + Node.js/BullMQ/R2) is featured with explicit disclosure, and video-streaming-ffmpeg (Bun/Hono + RustFS + Docker transcoder) is a companion public repo.",
    "DevConnect: Resume_Dec2026.pdf cites Redis Pub/Sub matchmaking and a Bloom filter. The closest public repo (omegle-cloning / StrangerConnect) documents Redis LPUSH/RPOP interest queues, Socket.IO signaling, WebRTC, and Prisma moderation without a Bloom filter.",
    "Social URLs: Resume_Dec2026.pdf includes email and link labels ('GitHub', 'Portfolio') without printed LinkedIn/X URLs; only verified GitHub, email, and local PDF paths are included.",
  ],
};
