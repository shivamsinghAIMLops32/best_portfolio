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
}

export const siteMeta: SiteMeta = {
  title: "Shivam Singh — Full-Stack & AI Engineer",
  description:
    "Full-Stack and AI Application Engineer building Go and TypeScript backend services, desktop developer tools, and retrieval-backed AI systems.",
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
    "I build backend services, desktop developer tools, and AI applications in Go and TypeScript. Most of my work sits around HTTP/WebSocket transport, Postgres and Redis workers, and document retrieval.",
  deepSummary:
    "I'm a Full-Stack and AI Application Engineer based in Noida, India. I build Go and TypeScript services backed by PostgreSQL, Redis, and S3-compatible object storage, adding OCR pipelines, embeddings, and LLM orchestration where they solve a concrete problem. Away from web services, I spend time writing smaller TCP servers, storage prototypes, and CLI tools in Rust and Go.",
  stats: [
    { label: "Location", value: "Noida, India", note: "IST (UTC+05:30)" },
    { label: "Focus", value: "Go · TS · AI", note: "Backend & applied ML" },
    { label: "Education", value: "B.Tech AI & ML", note: "GNIOT, 2025" },
    { label: "Published", value: "Vol. 13, 2025", note: "Journal of Technology" },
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
    summary:
      "Published research paper on analyzing web anonymity and confidentiality with machine learning.",
    type: "publication",
  },
  {
    id: "sih-college-2024",
    index: "02",
    title: "1st Place — Smart India Hackathon (College Level)",
    venue: "Greater Noida Institute of Technology",
    date: "2024",
    summary:
      "Won first place at the college level with an AI-driven web application.",
    type: "hackathon",
  },
];

export const marginNotes: MarginNote[] = [
  {
    id: "note-side-systems",
    index: "1",
    anchor: "hero",
    title: "More builds",
    body: "Smaller Rust and Go TCP, storage, and CLI builds live in the More Work section below.",
    href: "#workshop",
  },
  {
    id: "note-workshop",
    index: "2",
    anchor: "workshop",
    title: "Why these",
    body: "Focused repos where I built one protocol, data structure, or workflow end-to-end without framework boilerplate.",
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    id: "personal-os",
    index: "01",
    title: "Personal OS (Remember This)",
    repoName: "peronal-os",
    tagline: "Self-hosted memory vault with hybrid vector/keyword search, OCR, and Gemini RAG",
    year: "2026",
    status: "Go + React",
    briefSummary:
      "Private personal memory app built with Go (Chi, pgx), PostgreSQL pgvector, Redis/Asynq workers, MinIO S3, and a Python Tesseract OCR service.",
    deepSummary:
      "A self-hostable vault for documents, policies, receipts, notes, and upcoming deadlines. Uploads go to MinIO S3 and trigger async OCR through Redis/Asynq and a FastAPI Tesseract container. Extracted text gets embedded with Gemini text-embedding-004, so queries combine PostgreSQL tsvector prefix matching with pgvector similarity using Reciprocal Rank Fusion (RRF). It also schedules email reminders through Mailpit SMTP and drops into an extractive fallback when no Gemini key is configured.",
    problem:
      "Important personal records end up split across PDFs, screenshots, and loose notes. Plain keyword search misses paraphrases, while pure vector search misses exact strings like policy numbers and dates.",
    architectureNarrative:
      "The Go 1.22+ Chi API owns auth, memory CRUD, hybrid search, and RAG responses over a pgx pool connected to PostgreSQL 16. MinIO S3 keeps binary files out of Postgres rows, and Redis/Asynq pushes slow OCR extraction (FastAPI + Tesseract on port 8884) and SMTP reminder delivery (Mailpit on port 1025) off the request path.",
    hardestEdgeCase:
      "Making search behave well for both exact identifiers (invoice IDs, expiry dates) and conversational questions, while returning matching document excerpts directly when no Gemini key is set.",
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
    marginNotes: [
      {
        id: "pos-mn-1",
        index: "1",
        anchor: "personal-os",
        title: "Hybrid RRF",
        body: "Combines PostgreSQL tsvector prefix matches with pgvector ranking using Reciprocal Rank Fusion.",
      },
      {
        id: "pos-mn-2",
        index: "2",
        anchor: "personal-os",
        title: "Local fallback",
        body: "Falls back to extractive answers when GEMINI_API_KEY isn't set, so local setups stay usable.",
      },
    ],
    diagram: {
      id: "diagram-personal-os",
      title: "Personal OS — Retrieval & OCR Architecture",
      subtitle: "8 components · 9 links · 3 flows",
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
          role: "Memory composer, command palette (Ctrl+K), assistant modal (Ctrl+J), upload zone, and reminder views backed by TanStack Query.",
          tradeOff: "Ships as a Vite SPA behind Nginx instead of SSR. That keeps API isolation and Docker builds simple, with no server-rendered initial HTML.",
          snippet: {
            filename: "apps/web layout",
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
          role: "Owns JWT auth, memory CRUD, attachment orchestration, hybrid lexical/vector RRF search, reminders, and cited assistant replies.",
          tradeOff: "One modular Go binary with internal packages instead of separate microservices. Easier to deploy and share one pgx pool, though endpoints scale together.",
          snippet: {
            filename: "apps/api layout",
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
          role: "Produces text-embedding-004 vectors on ingest and writes multi-turn answers citing matched vault records.",
          tradeOff: "Uses a hosted API instead of running local weights so there's no GPU requirement. Local setups fall back to extractive answers when the key is omitted.",
          snippet: {
            filename: ".env.example",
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
          role: "Stores raw PDFs, JPGs, and PNGs in an S3-compatible bucket so binary blobs stay out of PostgreSQL.",
          tradeOff: "Runs an extra container in Docker Compose instead of writing to local disk, keeping S3 API parity if moved to cloud storage later.",
          snippet: {
            filename: ".env.example",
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
          role: "Stores users, memories, extracted OCR text, reminders, full-text tsvector indexes, and pgvector embeddings.",
          tradeOff: "Keeps relational rows, keyword search, and vectors in one Postgres instance. Avoids dual-write sync issues at personal-vault scale.",
          snippet: {
            filename: ".env.example",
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
          role: "Queues background OCR extraction jobs and scheduled reminder emails outside HTTP request handling.",
          tradeOff: "Adds Redis instead of bare in-process goroutines so queued jobs survive API restarts and slow OCR runs don't pile up on the server.",
          snippet: {
            filename: ".env.example",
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
          role: "Captures outbound SMTP reminder alerts for renewals, bills, and deadlines in local and staging environments.",
          tradeOff: "Defaults to a local SMTP sink in Docker Compose so testing reminder delivery never depends on an external mail vendor.",
          snippet: {
            filename: ".env.example",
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
          role: "Python FastAPI container running Tesseract OCR on uploaded PDFs and images, returning extracted text for indexing.",
          tradeOff: "Runs Tesseract over HTTP in its own container instead of CGO bindings in Go, keeping Go builds static and crashes isolated.",
          snippet: {
            filename: ".env.example",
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
          label: "Upload → OCR",
          summary: "Files land in MinIO S3, then Asynq runs the FastAPI Tesseract worker and writes extracted text to Postgres.",
          nodeIds: ["web-client", "go-api", "minio", "redis-queue", "tesseract", "postgres"],
          edgeIds: ["pos-e-web-api", "pos-e-api-minio", "pos-e-api-redis", "pos-e-redis-ocr", "pos-e-ocr-minio", "pos-e-ocr-pg"],
        },
        {
          id: "pos-flow-rag",
          label: "Hybrid Search & RAG",
          summary: "Queries fuse Postgres tsvector prefix matching with pgvector similarity via RRF before sending context to Gemini.",
          nodeIds: ["web-client", "go-api", "postgres", "gemini-api"],
          edgeIds: ["pos-e-web-api", "pos-e-api-pg", "pos-e-api-gemini"],
        },
        {
          id: "pos-flow-reminder",
          label: "Reminders",
          summary: "Due alerts queue on Redis/Asynq and deliver SMTP emails to Mailpit.",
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
    status: "Go + Tauri v2",
    briefSummary:
      "API client pairing a React and CodeMirror 6 frontend with a Go Chi execution engine shipped as a Tauri v2 desktop sidecar.",
    deepSummary:
      "Built for fast local API debugging without forced accounts or cloud sync. The Go 1.22+ backend hooks into http.Transport to report DNS, TCP, TLS handshake, TTFB, download timings, redirect hops, and peer TLS certificates, plus a built-in mock route engine. On the frontend, CodeMirror 6 handles JSON bodies and Postman-style JS scripts (pm.test, pm.expect, pm.environment.set), and Tauri v2 wraps the Go binary as a local sidecar.",
    problem:
      "Browser-based API clients can't see socket-level DNS/TCP/TLS timings, inspect peer certificates, or dodge CORS cleanly. On the other hand, Electron tools come with heavy memory use and account walls.",
    architectureNarrative:
      "A Bun monorepo coordinates the Vite + React UI (apps/web), the Go HTTP and mock engine (apps/api), the Rust Tauri v2 desktop wrapper (apps/desktop) running the Go binary through tauri-plugin-shell, and a Next.js landing site (apps/www). Bodies are capped at 10MB via io.LimitReader and the engine binds to localhost by default.",
    hardestEdgeCase:
      "Stopping large responses from chewing through local memory while recording accurate per-hop timings and TLS certificate details across 3xx redirect chains.",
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
    marginNotes: [
      {
        id: "htp-mn-1",
        index: "1",
        anchor: "httply",
        title: "Sidecar setup",
        body: "Tauri v2 manages the compiled Go executable locally instead of bundling a Node/Electron runtime.",
      },
      {
        id: "htp-mn-2",
        index: "2",
        anchor: "httply",
        title: "10MB cap",
        body: "Caps request and response bodies at 10MB with io.LimitReader.",
      },
    ],
    diagram: {
      id: "diagram-httply",
      title: "Httply — Desktop Sidecar & Execution Flow",
      subtitle: "9 components · 10 links · 3 flows",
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
          role: "Packages the UI for Windows/macOS and spawns the compiled Go API binary as a managed sidecar process.",
          tradeOff: "Means compiling platform-specific Go sidecar binaries alongside Rust, which pays off in much lower memory usage than Electron and direct local socket access.",
          snippet: {
            filename: "sidecar build",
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
          role: "Request builder, key-value editors, CodeMirror 6 panes, collection runner, timing waterfall, TLS cert view, and redirect chain inspector.",
          tradeOff: "Runs as a client-side SPA with Zustand stores so startup stays instant and offline-first with no backend workspace DB.",
          snippet: {
            filename: "apps/web modules",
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
          role: "Runs Postman-style pre-request and post-response JS assertions (pm.test, pm.expect, pm.response) and updates environment variables.",
          tradeOff: "Executes scripts right next to the browser Zustand store to avoid backend round-trips, relying on sandbox scoping for isolation.",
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
          role: "Keeps collections, request history, mock configs, and environment variables on the user's machine with no accounts required.",
          tradeOff: "Avoids auth and sync infrastructure and keeps secrets local, using explicit import/export instead of automatic cloud sync.",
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
          role: "Binds to localhost by default, routes execution via Chi v5, caps bodies at 10MB with io.LimitReader, and streams multipart uploads.",
          tradeOff: "Proxies outbound calls through local Go instead of browser fetch(). Requires a local process, but removes CORS limits and exposes real TLS data.",
          snippet: {
            filename: "nginx.prod.conf",
            language: "text",
            code: `/api/  -> Go Backend container (:8080)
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
          role: "Serves configurable mock routes with custom status codes, simulated latency, and raw JSON bodies directly from the Go engine.",
          tradeOff: "Lives inside apps/api rather than as a second binary, cutting down port management during local work.",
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
          role: "Full-duplex ws:// and wss:// client with IN/OUT frame badges, byte sizes, formatted JSON payloads, and a composer.",
          tradeOff: "Streams frames straight into the live inspector instead of persisting huge socket logs to disk.",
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
          role: "Hooks Go net/http transport events to measure DNS lookup, TCP connect, TLS handshake, TTFB, download time, redirects, and peer certs.",
          tradeOff: "Uses Go's standard http.Transport hooks instead of libcurl bindings to keep cross-platform builds clean and dependency-free.",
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
          role: "Any external or localhost HTTP/HTTPS/WebSocket server returning responses, headers, TLS certificates, redirects, or duplex frames.",
          tradeOff: "Sends requests straight from the developer's machine instead of cloud relays, so private VPC and localhost APIs work out of the box.",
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
          label: "HTTP Timing & Tests",
          summary: "Pre-request JS resolves env vars, Go runs the call through http.Transport hooks, and post-response scripts execute pm.test assertions.",
          nodeIds: ["web-ui", "js-sandbox", "go-engine", "timing-probe", "target-api"],
          edgeIds: ["htp-e-ui-sandbox", "htp-e-ui-go", "htp-e-go-probe", "htp-e-probe-target"],
        },
        {
          id: "htp-flow-ws",
          label: "WebSocket Session",
          summary: "Full-duplex ws:// and wss:// connections stream IN/OUT frames with byte sizes and formatted JSON.",
          nodeIds: ["web-ui", "go-engine", "ws-inspector", "target-api"],
          edgeIds: ["htp-e-ui-go", "htp-e-go-ws", "htp-e-ws-target"],
        },
        {
          id: "htp-flow-mock",
          label: "Local Mock",
          summary: "Requests match dynamic routes inside the Go sidecar mock engine with zero external traffic.",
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
    tagline: "Collaborative React Flow canvas with two-stage NVIDIA NIM generation",
    year: "2026",
    status: "Bun + Next.js 15",
    briefSummary:
      "System design canvas combining a Llama 3.3 70B topology generator, background Qwen 2.5 Coder 32B config writer, and live WebSocket sync.",
    deepSummary:
      "Describe a distributed system in plain English and get a tier-ordered React Flow diagram (Client → Gateway → Service → Data → External) with ports, scaling hints, API routes, and protocol labels. The monorepo pairs a Next.js 15 frontend with a Bun/Hono API, Neon PostgreSQL via Drizzle ORM, Better Auth sessions, live cursor/drag sync over native WebSockets, and read-only share links.",
    problem:
      "Generating both a clean system diagram and starter Docker/infra config in one LLM call makes users wait on slow code output before they can even inspect or edit the graph.",
    architectureNarrative:
      "The Bun/Hono backend runs two NVIDIA NIM models in sequence: Llama 3.3 70B streams a structured JSON node/edge graph using the current canvas state, and once that finishes, Qwen 2.5 Coder 32B runs in the background to emit starter docker-compose.yml and infra files. Native WebSockets fan out live cursors and node drags inside authenticated workspaces.",
    hardestEdgeCase:
      "Keeping tier-aware auto-layout predictable when collaborators drag nodes over WebSockets while the background Coder agent works off the latest graph snapshot.",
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
    marginNotes: [
      {
        id: "arch-mn-1",
        index: "1",
        anchor: "architect-ai",
        title: "Two models",
        body: "Splits graph JSON generation (Llama 3.3 70B) from background Compose/config generation (Qwen 2.5 Coder 32B).",
      },
      {
        id: "arch-mn-2",
        index: "2",
        anchor: "architect-ai",
        title: "Tiered layout",
        body: "Places generated nodes into Client → Gateway → Service → Data → External tiers automatically.",
      },
    ],
    diagram: {
      id: "diagram-architect-ai",
      title: "Architect AI — Two-Stage Pipeline & Live Sync",
      subtitle: "8 components · 9 links · 3 flows",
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
          role: "Interactive canvas built with @xyflow/react custom nodes and edges, node editor drawer, and Zustand workspace state.",
          tradeOff: "Uses React Flow plus custom tier layout helpers (lib/layout.ts) instead of hand-rolled SVG dragging. Heavier bundle, much faster pan/zoom/edit UX.",
          snippet: {
            filename: "nvidia_frontend layout",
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
          role: "Authenticated REST API for project CRUD, canvas saves, AI generation triggers, and public share tokens.",
          tradeOff: "Runs Hono on Bun for fast cold starts, native TS execution, and direct Drizzle schema sharing with the frontend types.",
          snippet: {
            filename: "nvidia_backend routes",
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
          role: "Broadcasts cursor positions and node drag events to collaborators inside the same project room.",
          tradeOff: "Uses native WebSockets inside the Bun/Hono server instead of a third-party CRDT relay, keeping self-hosting simple.",
          snippet: {
            filename: ".env.example",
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
          role: "Unauthenticated read-only view served through tokenized URLs created inside an authenticated project.",
          tradeOff: "Lets reviewers open diagrams without signing up, separating public read access from write-protected workspace routes.",
          snippet: {
            filename: "nvidia_frontend share",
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
          role: "Runs the two-stage pipeline: sends prompt and canvas state to Stage 1, then kicks off Stage 2 with the completed JSON graph.",
          tradeOff: "Makes two targeted model calls instead of one huge prompt. Lower time-to-canvas because users don't wait on config files.",
          snippet: {
            filename: "nvidia_backend services",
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
          role: "Stores users, projects, serialized canvas graphs, share tokens, and generated config files with Drizzle ORM.",
          tradeOff: "Targets Neon serverless Postgres so local and deployed environments run against the same SQL schema.",
          snippet: {
            filename: ".env.example",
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
          role: "Stage 1 model turning requirements and existing canvas context into structured JSON nodes (tiers, stacks, ports, routes) and edges.",
          tradeOff: "Uses NVIDIA NIM hosted inference through the OpenAI SDK for 70B-scale structured JSON output.",
          snippet: {
            filename: "stage-1-architect.txt",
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
          role: "Stage 2 background agent taking the completed graph JSON and generating starter files like docker-compose.yml.",
          tradeOff: "Runs after the diagram is already rendered so slow codegen never blocks interactive editing.",
          snippet: {
            filename: "stage-2-coder.txt",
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
          label: "AI Generation",
          summary: "Prompt and canvas state go to Llama 3.3 70B for topology JSON, then Qwen 2.5 Coder 32B writes starter config asynchronously.",
          nodeIds: ["next-canvas", "hono-api", "orchestrator", "llama-agent", "qwen-agent", "neon-pg"],
          edgeIds: ["arch-e-canvas-api", "arch-e-api-orch", "arch-e-orch-llama", "arch-e-orch-qwen", "arch-e-api-db"],
        },
        {
          id: "arch-flow-collab",
          label: "Live Sync",
          summary: "Collaborators share cursor movement and node drags through the WebSocket hub with Postgres persistence.",
          nodeIds: ["next-canvas", "ws-hub", "hono-api", "neon-pg"],
          edgeIds: ["arch-e-canvas-ws", "arch-e-api-ws", "arch-e-ws-db"],
        },
        {
          id: "arch-flow-share",
          label: "Share Link",
          summary: "Read-only /share/[token] routes load saved graphs from the Hono API without login.",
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
    status: "Bun + Node Worker",
    briefSummary:
      "Decoupled video API and worker pipeline using presigned S3/R2 uploads, BullMQ/Redis queuing, and multi-bitrate FFmpeg HLS output.",
    deepSummary:
      "Keeps large video uploads and heavy FFmpeg encoding completely off the web server. Clients fetch a presigned S3/R2 URL from the Bun/Hono API, upload directly to object storage, and hit the webhook route to push a job onto Redis/BullMQ. Separate Node.js workers pull jobs under WORKER_CONCURRENCY, transcode 1080p, 720p, and 360p HLS playlists plus thumbnails via Fluent-FFmpeg, upload outputs back to R2, and update job progress in Postgres.",
    problem:
      "Streaming large MP4 uploads and running FFmpeg inline inside an API server ties up HTTP workers, triggers timeouts, and stops you from scaling media compute independently.",
    architectureNarrative:
      "The repo splits into api/ (Bun, Hono, BetterAuth, Drizzle ORM on PostgreSQL) and worker/ (Node.js, Fluent-FFmpeg, BullMQ, AWS SDK for Cloudflare R2). Presigned URLs keep raw bytes off the API, and Redis/BullMQ isolates encoding retries and concurrency limits. A companion repo (video-streaming-ffmpeg) tries an alternative pattern spawning one-shot Docker FFmpeg containers against RustFS.",
    hardestEdgeCase:
      "Keeping upload webhooks, WORKER_CONCURRENCY limits, and progress updates consistent across object storage, Redis queues, and PostgreSQL job rows without stalling API responses.",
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
    marginNotes: [
      {
        id: "hls-mn-1",
        index: "1",
        anchor: "hls-pipeline",
        title: "Split runtimes",
        body: "API runs on Bun/Hono; encoding workers run on Node.js for Fluent-FFmpeg and AWS SDK stream compatibility.",
      },
      {
        id: "hls-mn-2",
        index: "2",
        anchor: "hls-pipeline",
        title: "Related repo",
        body: "video-streaming-ffmpeg explores one-shot Docker FFmpeg containers against RustFS.",
        href: "https://github.com/shivamsinghAIMLops32/video-streaming-ffmpeg",
      },
    ],
    diagram: {
      id: "diagram-hls-pipeline",
      title: "HLS Pipeline — Upload, Queue & Transcoding",
      subtitle: "7 components · 8 links · 3 flows",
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
          role: "Requests presigned URLs, uploads raw video straight to R2/S3, notifies the webhook, and polls job progress for HLS playback.",
          tradeOff: "Takes an extra presign + webhook step compared to a single multipart POST, keeping gigabyte-scale uploads completely off the API server.",
          snippet: {
            filename: "api routes",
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
          role: "Handles BetterAuth sessions, signs S3/R2 upload URLs, receives upload webhooks, queues BullMQ jobs, and serves GET /jobs.",
          tradeOff: "Stays lightweight on Bun/Hono while offloading CPU-heavy FFmpeg work to Node.js workers so API latency stays flat.",
          snippet: {
            filename: "api/src layout",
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
          role: "Holds raw MP4 uploads plus transcoded HLS playlists, .ts segments, and thumbnails served via public bucket URL.",
          tradeOff: "Uses S3-compatible R2 instead of shared local volumes so workers remain stateless and horizontally scalable.",
          snippet: {
            filename: ".env.example",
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
          role: "Persists auth records, transcoding job status, progress percentages, and final HLS URLs returned by GET /jobs.",
          tradeOff: "Stores durable job rows in Postgres alongside transient BullMQ state in Redis so job history stays queryable.",
          snippet: {
            filename: ".env.example",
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
          role: "Decouples upload webhooks from Node.js worker instances and manages job queueing and retries.",
          tradeOff: "Adds a Redis broker rather than spawning FFmpeg inside the API, avoiding OOM spikes during concurrent uploads.",
          snippet: {
            filename: ".env.example",
            language: "ini",
            code: `REDIS_HOST=localhost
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
          role: "Pulls BullMQ jobs up to WORKER_CONCURRENCY: downloads raw video from R2, transcodes HLS rungs, creates thumbnails, and uploads results.",
          tradeOff: "Uses Node.js for the worker instead of Bun for smoother Fluent-FFmpeg and AWS SDK stream behavior, at the cost of two JS runtimes.",
          snippet: {
            filename: "worker/src layout",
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
          role: "Master .m3u8 playlist, 1080p/720p/360p variant segments, and preview thumbnail uploaded back to R2.",
          tradeOff: "Transcodes all three bitrates upfront per upload instead of lazily on play: higher compute upfront, instant adaptive switching for viewers.",
          snippet: {
            filename: "hls profiles",
            language: "text",
            code: `Transcoding: HLS (.m3u8) multi-bitrate ladder
Profiles:    1080p · 720p · 360p + thumbnail
Tracking:    Progress updates via GET /jobs`,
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
          label: "Signed Upload",
          summary: "Client grabs a presigned URL from Hono, PUTs raw video straight to R2, then triggers /upload/webhook.",
          nodeIds: ["upload-client", "hono-api", "r2-storage", "postgres"],
          edgeIds: ["hls-e-client-api", "hls-e-client-r2", "hls-e-api-pg"],
        },
        {
          id: "hls-flow-transcode",
          label: "FFmpeg Worker",
          summary: "BullMQ dispatches queued jobs to Node.js workers that emit 1080p/720p/360p HLS segments and thumbnails to R2.",
          nodeIds: ["hono-api", "bullmq-redis", "ffmpeg-worker", "r2-storage", "hls-variants", "postgres"],
          edgeIds: ["hls-e-api-queue", "hls-e-queue-worker", "hls-e-worker-r2", "hls-e-worker-hls", "hls-e-worker-pg"],
        },
        {
          id: "hls-flow-playback",
          label: "Poll & Playback",
          summary: "Client polls GET /jobs for status and streams adaptive HLS playlists directly from R2.",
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
    title: "Telegram Weather Bot",
    repoName: "tele-bot",
    summary:
      "Dual-mode grammY + Hono bot on Bun supporting webhooks or polling, Open-Meteo multi-city buttons, and 100/day UTC rate limiting in Redis with automatic in-memory fallback.",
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
      "Multi-threaded TCP key-value store in Rust using Arc<Mutex> maps, lazy-expiration SETEX TTLs, Pub/Sub subscriber pruning via retain_mut, and a Tokio benchmark binary.",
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
      "Redis-style key-value server built directly on Go's net package with a clean network handler, in-memory storage interface, and unit tests.",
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
      "Go API for encrypted self-destructing notes combining AES encryption with Redis storage behind Caddy and Docker Compose.",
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
      "Zero-API-cost vector search service built with Bun, Hono, Drizzle ORM, pgvector, and local LM Studio embeddings (nomic-embed-text-v1.5).",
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
      "Dry-run-by-default Rust CLI that walks project folders, skips .git and nested node_modules, and flags directories whose package.json hasn't changed in over 40 days.",
    stack: ["Rust", "CLI", "Filesystem"],
    category: "CLI",
    year: "2026",
    repoUrl: "https://github.com/shivamsinghAIMLops32/rust_module_cleaner",
  },
  {
    id: "stranger-connect",
    index: "07",
    title: "StrangerConnect",
    repoName: "omegle-cloning",
    summary:
      "Real-time WebRTC video and Socket.IO text chat platform built with Next.js, custom server.ts, Redis LPUSH/RPOP interest queues, Prisma moderation, SHA-256 IP hashing, and Docker/Caddy.",
    stack: ["Next.js", "Socket.IO", "WebRTC", "Redis", "Prisma", "Docker"],
    category: "Real-Time",
    year: "2025",
    repoUrl: "https://github.com/shivamsinghAIMLops32/omegle-cloning",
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
