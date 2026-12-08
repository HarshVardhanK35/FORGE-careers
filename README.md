# FORGE Careers

**Future Opportunity & Readiness Growth Engine**

A private, single-user workspace for organizing a developer job search and preparing for interviews. FORGE brings applications, resume versions, learning notes, coding practice and daily work tracking into one responsive application.

[Live application](https://forge-careers.netlify.app/) - an account is required. This deployment is a personal workspace, not a public demo with shared credentials.

Developed with AI assistance, with requirements, code review, debugging, validation and deployment handled throughout development.

## Features

| Area | What it provides |
| --- | --- |
| Home | Daily learning tasks, application-goal progress, work/break totals, recent applications and follow-ups. |
| Jobs and applications | Save job descriptions, track application stages and interview rounds, and manage follow-up dates. |
| Resumes | Store pasted-text versions, select the current version and run structured AI-assisted resume checks. |
| Job matching | Generate a prompt to use in an external AI chat, paste its answer back, validate it and calculate the match score in application code. |
| Skills | Required, Moderate and Skippable sections with topic notes, progress, default study estimates and available three-level assessments. |
| Learning guides | A five-page skill roadmap, Daily plan and a separate three-page study/note-taking guide opened with the fixed upper-right `?` button. |
| Practice | CastWise explanations and Components Lab instructions, machine coding, DSA, system design, Behavioural and HR, job-search tips and career growth notes. |
| Time log | Automatic device-activity tracking where supported, daily work/break history and correction of completed connection gaps when work happened offline. |
| Profile and settings | Career profile, application goals, matching preferences and AI usage/model settings. |

Practice instructions are learning material: the app does not automatically rebuild projects or execute arbitrary submitted code.

### Learning content status

- Vue 3: 24 topics, notes only; questions are deferred.
- Accessibility: 17 topics with notes; question banks are pending. Unavailable assessments remain locked.
- Building with AI APIs: 12 topics and 21 runnable teaching examples. This skill has no question sets or skill tests; it completes through topic progress.
- The AI skill expands the former Reviewing AI-written code entry while retaining its stored identifier, `reviewing-ai-code`, for existing references.
- Redux Toolkit, Playwright and Next.js remain placeholders without notes. Other skills have their own available content and assessment state.

The proposed RAG interview assistant is a **separate future practice project**. It is not an implemented FORGE feature. AI lesson examples use offline fixtures; their presence does not mean FORGE calls OpenAI or runs a vector database.

## Technology and architecture

- **Client:** React, TypeScript, Vite, React Router, TanStack Query, Tailwind CSS and Lucide icons.
- **Server:** Node.js, Express, TypeScript, MongoDB/Mongoose and Zod.
- **Authentication:** bcrypt password hashes and access/refresh JWTs in HttpOnly cookies, with refresh-token rotation.
- **AI integration:** a server-side Groq adapter, runtime output validation, model fallback and an application-level daily call cap.
- **Delivery:** GitHub Actions checks and Netlify static hosting plus Express-backed serverless functions.
- **Verification:** Jest/SWC server tests and TypeScript/production builds for the client and server.

```text
Browser: React application
  |
  +-- /api/* --> Express routes --> MongoDB
                      |
                      +--> Groq for supported AI operations

Netlify: client/dist + api function + hourly cleanup function
Development: Vite on 5173 proxies /api to Express on 5000
```

The browser uses same-origin `/api` addresses. A reusable Express app supports both the Netlify adapter and the standalone Node entry point. Warm function invocations reuse database connections; this does not eliminate cold starts.

## Repository layout

```text
client/
  src/components/     Shared UI and feature components
  src/context/        Authentication, header, toast and work-time state
  src/lib/            API client, types and shared helpers
  src/pages/          Application screens
server/
  src/config/         Environment validation and MongoDB connection
  src/data/           Skill notes, question banks and practice content
  src/middleware/     Authentication and request limits
  src/models/         Mongoose models
  src/routes/         Express API routes
  src/services/       AI, progression, tasks, tracking and deployment logic
  netlify/functions/  API adapter and scheduled cleanup
  tests/              Server tests
.github/workflows/    CI configuration
netlify.toml          Hosting, build, redirects and security headers
```

## Run locally

### Prerequisites

- Node.js 22 and npm, matching CI and the deployment configuration.
- A MongoDB instance, such as an Atlas database, reachable from the backend.
- A Groq API key for AI-backed features. The server currently requires `GROQ_API_KEY` at startup, even if you only intend to explore non-AI features.

From the repository root, install both packages:

```sh
npm ci --prefix server
npm ci --prefix client
```

There is no root npm package or combined development command.

### Server environment

Create `server/.env` with your own values. It is ignored by Git. The values below are placeholders, not usable credentials:

```dotenv
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/forge-careers
SETUP_SECRET=replace-with-an-independent-random-secret
JWT_ACCESS_SECRET=replace-with-a-random-access-signing-secret
JWT_REFRESH_SECRET=replace-with-a-different-refresh-signing-secret
GROQ_API_KEY=replace-with-your-groq-api-key
```

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | Database connection string. |
| `SETUP_SECRET` | Required when creating the initial account. |
| `JWT_ACCESS_SECRET` | Signs short-lived access tokens. |
| `JWT_REFRESH_SECRET` | Signs refresh tokens; must differ from the access secret. |
| `GROQ_API_KEY` | Server-only key used by the Groq provider. |
| `NODE_ENV` | Defaults to development; must be production on hosted servers. |
| `PORT` | Standalone Express port, default 5000. Not a Netlify function port. |

Production setup and JWT secrets must each contain at least 32 characters. Generate independent random values and never put them in frontend configuration, commits or screenshots.

### Start the application

In one terminal, from the repository root:

```sh
cd server
npm run dev
```

In a second terminal, also starting from the repository root:

```sh
cd client
npm run dev
```

Open `http://localhost:5173`. The backend health endpoint is `http://localhost:5000/api/health`. If you change the backend port, update the target in `client/vite.config.ts` too.

Run the backend from its `server` directory so dotenv loads `server/.env`. No frontend environment file or provider key is needed.

### Create the initial account

Visit `/signup` and enter an email, a password and the configured setup secret. Passwords require at least eight characters, a letter, a number and a symbol. Registration closes after an account exists; subsequent visits use `/login`.

This is designed as a personal workspace, not an open multi-user signup service.

## Checks and production builds

Run from the repository root:

```sh
npm test --prefix server -- --runInBand
npm run check:netlify --prefix server
npm run build --prefix server
npm run build --prefix client
```

GitHub Actions runs server type checks, Netlify-function type checks, server build/tests and the client type check/build on pull requests and pushes to `master`.

The client build currently reports a large-bundle warning, and mocked-timer server tests can emit a Mongoose warning. Neither warning alone means the checks failed. Read the exit status and actual failures.

For a standalone production server, build both packages and run `npm start` **inside `server`**. Set `NODE_ENV=production` and place it behind HTTPS; production authentication cookies require a secure connection. That entry point serves `client/dist` and starts its own retention maintenance. Netlify uses the functions below instead.

## Netlify deployment

Import this repository and use its root `netlify.toml` as the configuration source:

| Setting | Configured value |
| --- | --- |
| Base directory | `server` |
| Node version | `22` |
| Publish directory | `../client/dist` |
| Functions directory | `netlify/functions` relative to the base |
| API function | `server/netlify/functions/api.ts` |
| Cleanup function | `server/netlify/functions/cleanup.ts` |

The configured build command is:

```sh
npm ci --include=dev --prefix ../client && npm run check:netlify && npm run build && npm run build --prefix ../client
```

Client dev dependencies are explicitly included because TypeScript and Vite are required during production builds. Netlify installs the base package dependencies using the configured npm flags.

Configure the database, setup, JWT and Groq values in Netlify's environment settings for Functions, including whichever production/preview contexts you intend to use. Set `NODE_ENV=production` as non-secret configuration for builds and Functions. Do not upload the local `.env` file. A deploy preview sharing production database credentials also shares the same data; choose its configuration deliberately.

`/api/*` is routed to the Express function before the React SPA fallback. Static security headers are defined in `netlify.toml`; API responses also use Express security headers and `Cache-Control: no-store`.

The cleanup function runs at `0 * * * *` UTC, approximately every hour at `:30` in India. It prepares retention indexes/backfills, deletes expired work records and trims retained history. MongoDB TTL handles expired daily-task records asynchronously. No persistent in-process timer or external keep-alive cron is required for this deployment.

After deployment, verify login, direct links such as `/skills`, API calls, task/application updates and the scheduled cleanup invocation. Hosting and API allowances depend on the accounts in use; this repository does not guarantee unlimited free hosting or inference.

If Netlify flags the public value of `NODE_ENV` as a secret, first ensure it is configured as non-secret. If the false positive persists, the narrow build setting `SECRETS_SCAN_OMIT_KEYS=NODE_ENV` can exclude that key. Keep actual credentials secret and do not disable secret scanning globally.

## Work tracking and retention

- Dates use `Asia/Kolkata`, with sessions split at midnight and multiple tabs combined without double counting.
- Device inactivity detection requires browser support, a secure context and native permission. The Home modal explains it; the app cannot grant permission or control how long the browser remembers it.
- Current idle threshold: **five minutes**, retained for testing. Last-tab sign-off grace: **ten minutes**. Heartbeats run every 30 seconds, with a 90-second missing-signal threshold.
- Reading without device activity can count as a break. Unverified time is excluded from work. Tracking does not record typed content, screenshots or application contents.
- Completed connection gaps can be corrected to work when work actually happened offline. Ordinary idle and closed-tab breaks have no manual work override.
- Time log retains today and the preceding six India dates. Ordinary breaks are displayed only when longer than five minutes; connection gaps appear at every duration. Display filtering does not change totals.
- Tasks can be viewed for two days ago, yesterday, today and tomorrow. New tasks are allowed only today/tomorrow. Their expiry is the task date plus three India midnights, recalculated when moved.
- The application goal defaults to ten and completes from saved application records, not a manual checkbox. Application records are independent of short-lived task/time retention.

## AI and data handling

Resume checks and supported written-answer feedback use the backend's Groq integration. Job matching uses the separate copy-prompt/paste-answer workflow. AI output is validated before use, but schema validation does not establish factual accuracy or fair assessment.

Before a resume is used in AI prompts, the server removes common email, phone and link patterns and limits text length. This is heuristic redaction, not complete anonymization. Necessary remaining content is still sent to the chosen provider. Check provider terms and account settings before using sensitive information.

AI request logs are designed to record task/model/status/usage metadata rather than raw prompts or responses. The daily AI cap controls logical AI operations; fallback and retries can make multiple provider requests. Provider limits and billing are separate.

Learning notes and coding exercises do not guarantee interview success. Use them alongside independent coding, spoken explanations, project practice and suitable applications.
