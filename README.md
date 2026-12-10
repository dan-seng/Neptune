# Neptune

**Repository Intelligence** — paste any public GitHub URL and get a structural, technological, and AI-powered analysis in seconds.

Neptune (formerly DevLaunch) is a Next.js app for exploring codebases: it scans a public repository, maps its structure and dependencies, and layers in AI summaries, chat, and README generation. Signed-in users can save scan history, build a profile, compare scans, and share score cards.

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, MongoDB/Mongoose, Auth.js, and Google Gemini.

---

## Features

- **Anonymous repo analysis** — analyze any public GitHub repository without signing in
- **GitHub sign-in (optional)** — Auth.js GitHub OAuth (`read:user`) for identity and saved data
- **Scan history** — signed-in scans are stored and can be reopened without re-running Gemini
- **Profile & dashboard** — profile page, personal dashboard, leaderboard, and community feed/posts
- **Share cards** — shareable scan cards and downloadable card images
- **Repo comparison** — compare saved scans for the same repository over time
- **Automated repo analysis** — downloads a commit-pinned snapshot, records incomplete downloads, and counts files/folders/lines of code
- **Tech stack detection** — deterministic framework & language identification from config files (`package.json`, `Dockerfile`, etc.)
- **Interactive structure viewer** — resizable 3-pane explorer with syntax-highlighted code viewer, file search, and inspector sidebar
- **Architecture Map** — interactive TS/JS dependency graph with folder grouping, cycle inspection, and explorer jump
- **AI summary** — project overview via Google Gemini (with graceful fallback behavior when quota is exhausted)
- **AI chat** — RAG-style Q&A across your codebase (keyword index → relevant files → Gemini)
- **README generator** — one-click generation of professional project READMEs
- **Health insights** — computed scores for health, maintainability, documentation, and architecture
- **Dark/light theme** — full dual-theme support persisted to localStorage
- **Cleanup** — local server sessions are pruned after 1 hour; hosted storage lifecycle requires separate configuration

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19, TypeScript, Tailwind CSS 4 |
| Animation | Motion (Framer Motion v12) |
| Auth | Auth.js (NextAuth v5, GitHub provider) |
| Database | MongoDB + Mongoose |
| AI | Google Gemini (`@google/genai`) |
| Repository ingestion | GitHub metadata/tree APIs and commit-pinned raw file downloads |
| Markdown | `react-markdown`, `rehype-highlight`, `remark-gfm` |
| Icons | Lucide React |
| Code highlighting | highlight.js / PrismJS |

---

## Getting Started

### Prerequisites

- Node.js 20+ (Node 22 recommended for local MongoDB workflows)
- A [Google Gemini API key](https://aistudio.google.com/apikey) (free tier works; the app should degrade gracefully when quota is exhausted)
- MongoDB connection (local replica set or MongoDB Atlas) for sign-in, scan history, profiles, and social features
- A GitHub OAuth App for local development (`/api/auth/callback/github` callback)

### Installation

```bash
git clone https://github.com/dan-seng/DevLaunch.git
cd DevLaunch
npm install
```

### Environment

Copy `.env.example` to `.env.local` and set the required values:

```bash
cp .env.example .env.local
```

```env
GEMINI_API_KEY=your_gemini_api_key_here
AUTH_SECRET=your_auth_secret
AUTH_GITHUB_ID=your_github_oauth_client_id
AUTH_GITHUB_SECRET=your_github_oauth_client_secret
MONGODB_URI=your_mongodb_connection_string
# Optional: override database name
# MONGODB_DATABASE=neptune
```

Notes:
- `GEMINI_API_KEY` powers AI summary/chat/README features. Repository scans still work without it.
- GitHub sign-in uses Auth.js with the GitHub provider and an initial `read:user` scope.
- Signed-in features (scan history, profile, dashboard data) require a working MongoDB connection.
- Never expose server secrets with `NEXT_PUBLIC_`.

### Database (Phase 1 foundation)

For local MongoDB setup, migration, readiness checks, and isolated DB tests, see [Phase 1 MongoDB setup](docs/phase-1-mongodb.md).

Quick local flow:

```bash
docker compose -p devlaunch-db -f compose.mongo.yaml up -d
docker compose -p devlaunch-db -f compose.mongo.yaml wait mongo-init
export MONGODB_URI='mongodb://127.0.0.1:27018/?replicaSet=rs0&directConnection=true'
export MONGODB_DATABASE='reporbit_dev'
npm run db:migrate -- --apply
npm run db:check
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Paste a GitHub URL and click **Analyze**.

### Production

```bash
npm run build
npm start
```

---

## Usage

1. **Landing page** — enter any public GitHub URL (or pick a sample repo). Signing in is optional.
2. **Analysis** — the server downloads a snapshot, scans structure/tech, computes insights, and builds a search index.
3. **Dashboard** — explore the result:
   - **Overview** — score, file stats, language distribution, quick navigation
   - **Architecture Map** — interactive dependency graph with folder grouping, cycle inspection, and explorer jump
   - **Tech Stack** — languages, frameworks, dependencies, entry points
   - **Project Structure** — interactive file tree with code viewer and inspector
   - **AI Summary** — project summary (requires Gemini)
   - **AI Chat** — ask questions about the codebase (requires Gemini)
   - **README Generator** — generate a formatted README (requires Gemini)
   - **Insights** — health scores, dependency analysis, structural metrics
4. **Signed-in features** (when configured):
   - **Scan history** — reopen saved scans from `/history`
   - **Profile** — view your Neptune profile at `/profile`
   - **Compare** — compare scans at `/compare`
   - **Leaderboard / dashboard** — community and personal views at `/leaderboard` and `/dashboard`
   - **Share cards** — public scan cards at `/card/:id`

---

## API

All routes are under `/api/v1/`:

| Method | Route | Description |
|---|---|---|
| POST | `/analyze` | Start analysis (NDJSON stream) |
| GET | `/analysis/:id` | Get stored analysis result |
| DELETE | `/analysis/:id` | Delete analysis + cloned repo |
| GET | `/analysis/:id/architecture?revision=` | Get or poll architecture graph |
| POST | `/analysis/:id/architecture?revision=` | Start or reuse architecture analysis |
| POST | `/analysis/:id/summary` | Generate AI summary |
| POST | `/analysis/:id/chat` | Ask a question |
| POST | `/analysis/:id/readme` | Generate README |
| GET | `/analysis/:id/file?path=` | Read file contents |
| GET | `/scans` | List signed-in user's saved scans |
| GET | `/scans/:id` | Get a saved scan (owner only) |
| GET/POST | `/posts` | Community feed posts |
| DELETE | `/posts/:id` | Delete own post |
| GET | `/profile` | Get current profile |
| PATCH | `/profile` | Update current profile |
| POST | `/profile/sync` | Sync profile from GitHub |
| GET | `/cards/:id/image` | Render share-card image |

> Routes that read/write user data require an authenticated session and enforce server-side ownership checks.

---

## Project Structure

```text
app/
  page.tsx                  # Landing page
  dashboard/                # Signed-in dashboard
  scan/                     # Scan flow
  history/                  # Saved scan history
  profile/                  # User profile
  compare/                  # Scan comparison
  leaderboard/              # Leaderboard view
  card/[id]/                # Public share card
  api/v1/                   # API routes (analysis, scans, profile, posts, cards)
components/                 # UI components (landing, dashboard, profile, views)
services/                   # Backend services (analysis, GitHub, AI, indexing, etc.)
lib/                        # Shared server/client utilities (db, auth helpers, scan persistence)
models/                     # Mongoose models (User, Scan, Post, etc.)
docs/                       # Deployment, phase, and architecture docs
```

---

## Development & Verification

```bash
npm run lint
npm test
npm run test:e2e   # requires: npx playwright install chromium
npm run build
```

Useful checks:

```bash
npm run db:migrate -- --apply
npm run db:check
npm run smoke:db
npm run evaluate
```

Deployment status, Docker instructions, release blockers, and verification commands: [Deployment Readiness](docs/deployment.md).

The [feature roadmap](docs/feature-implementation-plan.md) is implemented one phase at a time. [Phase 0 verification](docs/phase-0-verification.md) records patched dependencies, tests, Docker smoke results, and remaining limitations.

[Phase 1 MongoDB setup](docs/phase-1-mongodb.md) covers local replica-set startup, validated metadata, migrations, readiness, and isolated database tests.

---

## Repository snapshots

New analyses include optional `snapshot` metadata: repository identity, commit SHA,
downloaded-file manifest (path, blob SHA, byte size), skipped entries, warnings, and
`partial` status. All source requests use the resolved commit, even if the default
branch moves during analysis. A truncated GitHub tree or skipped file marks the
snapshot partial. The Architecture Map evaluates graph completeness separately:
skipped TypeScript/JavaScript source or resolution configuration keeps the graph
partial, while skipped non-code assets remain visible in findings without
downgrading the code dependency map. A truncated tree always keeps the map partial.

Source lives in `temp/<analysisId>/source/`, with generated `context.json` and
`.analysis.json` beside that directory. On Vercel the base is `/tmp/devlaunch`.
Older analyses without snapshot metadata remain readable through their stored
file tree; they require a rescan for future revision-backed architecture analysis.
File access is restricted to listed files within the source root. Public
repositories only are supported; repository code and build scripts are not executed.

Default ingestion limits are 5,000 file download attempts, 200 MiB of streamed
source data, 1 MiB per file, eight concurrent raw-file downloads, and a 120-second
ingestion deadline. Snapshot manifests are sorted after downloads complete.
Oversized responses are cancelled while reading. GitHub JSON responses are
separately capped at 16 MiB.
These are application bounds, not a guarantee that a hosting platform permits
that execution duration. Process memory and temporary disk remain non-durable;
Architecture Map is available on a local Node server; hosted job execution and
shared snapshot storage are not configured. The chat index remains process-local.
Snapshot completeness concerns downloads; the existing explorer still filters
generated directories, asset types, and deeply nested files.

Run `npm test` for mocked ingestion and analysis integration tests (no network or
AI key needed). The test runner uses the installed TypeScript compiler and Node's
built-in test APIs, compiling to a temporary directory removed after the run.

## TS/JS dependency engine

The reusable engine is provided by the private npm workspace package
`@devlaunch/architecture-core`. Its public `analyzeSnapshot(sourceRoot, snapshot,
optionalLimits)` API reads the existing downloaded source;
it does not fetch files, execute code, install packages, or load Neptune's
host dependencies to resolve repository imports. Each analyzed file must match
its manifest's Git blob hash and byte count.

It supports `.ts`, `.tsx`, `.js`, `.jsx`, `.mts`, `.cts`, `.mjs`, and `.cjs`,
including declaration files. The TypeScript Compiler API extracts imports,
reexports, type-only references, literal dynamic imports, import-equals, and
literal `require()` calls. A locally bound `require` is conservatively reported
as unsupported. Nearest tsconfig/jsconfig options, local config inheritance,
aliases, directory indexes, extension substitution, and supported package
imports are resolved against a virtual filesystem containing only snapshot files.
Without a config, the default is Bundler/ESNext resolution; with a config, its
settings and TypeScript defaults apply. Project references and unsupported
workspace mappings are not invented. Missing/invalid configs produce findings.

Graph output contains deterministic repository/revision-scoped file and edge
IDs, source line/column ranges, explicit external/unresolved/unsupported import
records, cycle groups, analyzer/compiler versions, input fingerprint, statistics,
and diagnostics. Explicitly declared package dependencies, Node built-ins, and
exact relative snapshot-backed asset imports can be external; unknown bare
imports stay unresolved. Other imports resolving outside TS/JS source remain
unsupported findings. Syntax-damaged files produce no outgoing edges. Cycles
include type-only flags and describe dependency structure,
not definite runtime failures. Results distinguish ready, partial, empty, and
unsupported-language snapshots.

Defaults bound loaded source/config files to 5,000, individual files to 1 MiB,
combined source/config bytes to 32 MiB, import references to 50,000, stored
diagnostics to 200, AST traversal to 2,000,000 nodes per file, resolver filesystem
operations to 1,000,000, and elapsed work to 10 seconds. The elapsed-time check
is cooperative: it cannot interrupt a synchronous compiler operation. This
module runs in a bounded worker behind the Architecture Map API. Local workers
have a hard deadline; hosted use still requires shared snapshot and job storage.
Partial results retain partial status and are not returned as ready results.
Actual read failures can change analysis completeness without changing the
manifest.

`npm test` checks hand-verified TS/JS fixture graphs, aliases and nested
configs, module conventions, parse errors, type-only cycles, snapshot containment,
resource bounds, and a spot-check of this project's source imports. Fixture
source is stored in JSON under `tests/fixtures/architecture` so it is not compiled
as application code.

## Architecture Map and Worker Execution

The interactive **Architecture Map** is in the dashboard sidebar. React Flow
renders a paged folder and file graph; Dagre lays out each displayed page.
Expanding a folder reveals the next level. Search, import/reexport and type-only
filters, cycle selection, zoom/pan/fit, and a source inspector help navigate
verified import relationships. The inspector shows incoming/outgoing edges and
source lines, with a path into Project Structure. Type-only edges use dashed
lines and an explicit label. This graph describes imports, not runtime calls.

Workers run in `worker_threads`, with two active slots, a local queue of up to
eight jobs, a 256 MiB worker heap, a 20-second hard timeout, and a 24 MiB graph
result limit. The local in-memory cache keeps up to 16 expiring results. Local
process restarts lose those jobs and cached results.

## Architecture Map jobs

Architecture Map runs through `/api/v1/analysis/:id/architecture` on a Node.js
server. A bounded worker queue limits execution to two active jobs and eight
queued jobs, caps the worker heap at 256 MiB, stops a worker after 20 seconds,
and keeps at most 16 small, expiring results in process memory. Results are
scoped to analysis ID and keyed by repository commit, snapshot completeness,
analyzer version, and TypeScript version. Deleted sessions cancel associated
jobs. A process restart loses these cached maps; requests can rebuild them while
the corresponding repository snapshot still exists.

No shared database, durable queue, or snapshot object storage is configured in
this repository. The API returns a clear 503 on Vercel instead of pretending a
process-local worker and `/tmp` snapshot are shared between serverless functions.
A hosted rollout needs shared snapshot storage, job/result persistence, tenant
scoping where private repositories are introduced, and a separately bounded
worker service. Local development uses the compiled trusted worker in
`.architecture-worker/`; `npm run predev` and `npm run prebuild` compile it. The
build traces that worker and TypeScript compiler into the architecture route.

The current UI has folder expansion, a 60-item page cap, path search, import / reexport
and type-only filters, cycle selection, incoming/outgoing evidence, and an
explorer handoff. Dagre lays out each displayed page. Client rendering is capped
to 60 nodes and 180 grouped edges; controls expose zoom, pan, and fit. Display
limits show a count of relationships outside the current view. The map is an
interactive dependency view, not a source/runtime execution trace.

## License

MIT
