// How CastWise works, chapter 10: deployment. Written for someone new to deployment, from the real files (server/Dockerfile, the two
// GitHub Actions workflows, the deployment notes of the project: environments, Render, Atlas, Cloudinary, Resend, EMQX, DNS, the
// free-tier limits, the API rewrite) and standard deployment knowledge. No secret values appear here, only the names of settings.

import type { CastwiseSection } from "./types";

export const HOW_DEPLOY: CastwiseSection = {
  id: "deploy",
  heading: "10. Deployment: how the code gets onto the internet, and what you can learn from it",
  short: "10. Deployment",
  blocks: [
    {
      type: "p",
      text: "Writing a program that works on your laptop is half the job. **Deployment** is the other half: putting it on a computer that is always on, giving it a public address, giving it its settings and secrets, connecting it to a database, and updating it safely. This chapter explains how CastWise does each of these, starting from the basics, because deployment is a topic that interviews ask about and that many developers learn late.",
    },

    { type: "h4", text: "The big picture: the pieces of CastWise on the internet" },
    {
      type: "graph",
      label: "The running system (one environment). Each arrow points to the service that is called.",
      width: 360,
      height: 250,
      nodes: [
        { id: "browser", label: "Browser", sub: "TV or phone", x: 70, y: 36, w: 100 },
        { id: "site", label: "Static Site", sub: "Render: the React build", x: 285, y: 36, w: 130 },
        { id: "mqtt", label: "MQTT broker", sub: "EMQX Cloud", x: 70, y: 130, w: 100 },
        { id: "api", label: "API server", sub: "Render: a Docker image", x: 285, y: 130, w: 130 },
        { id: "db", label: "Database", sub: "MongoDB Atlas", x: 285, y: 218, w: 130 },
      ],
      edges: [
        { from: "browser", to: "site", label: "the page" },
        { from: "site", to: "api", label: "/api rewrite" },
        { from: "api", to: "mqtt", label: "mqtts" },
        { from: "browser", to: "mqtt", label: "wss" },
        { from: "api", to: "db", label: "data" },
      ],
    },
    {
      type: "table",
      head: ["Piece", "Service", "What it does", "Why this one"],
      rows: [
        ["Front end (React)", "Render **Static Site**", "Serves the built files (HTML, JS, CSS) from a fast network", "A free tier and a custom domain; static files need no server code"],
        ["API (Express)", "Render **Web Service**, from a Docker image", "Runs the Node server 24 hours a day", "A free tier that runs a container; deploys on a hook"],
        ["Database", "**MongoDB Atlas** (free M0 cluster)", "Stores the data of chapter 2", "The makers of MongoDB run it for you; free"],
        ["Message broker", "**EMQX Cloud** (serverless, free)", "The MQTT broker of chapter 5", "A hosted broker; running one on Render used up the free bandwidth"],
        ["Images and videos", "**Cloudinary**", "Stores uploads and serves resized copies by URL", "A server's disk is wiped on each deploy, and a database is a poor place for big files"],
        ["Email", "**Resend**", "Sends verification and reset emails over HTTPS", "Render blocks the normal email protocol (SMTP) on free services"],
        ["Image registry", "**ghcr.io** (GitHub's container registry)", "Keeps the built Docker images", "Free, next to the code"],
        ["Automation", "**GitHub Actions**", "Builds the image and promotes it", "Free for this use, next to the code"],
        ["Domain and DNS", "A registrar (Namecheap)", "Turns the public name into the address of the Render site", "The domain is owned there"],
      ],
    },
    {
      type: "p",
      text: "There are **two copies** of this whole picture: **staging** (a rehearsal, where changes are tested) and **production** (what real users use). Each has its own front end, its own API and its own database. They share the free MQTT deployment, kept apart by a topic prefix (`stg/`), and one Cloudinary account.",
    },

    { type: "h4", text: "Environments and settings: the same code in different places" },
    {
      type: "p",
      text: "The code must not contain anything that changes between a laptop, staging and production: a database address, a secret key, the front end's own address. These are **environment variables**, values that the platform gives the program when it starts. The program reads them with `process.env.NAME`. This is rule number three of the **twelve-factor app**, a famous checklist for deployable apps: \"store config in the environment\".",
    },
    {
      type: "table",
      head: ["Where", "Settings (names only)", "What they are for"],
      rows: [
        ["The API (read when it starts)", "`MONGO_URI`, `JWT_SECRET`, `REFRESH_TOKEN_SECRET`, `CLIENT_URL`, `MQTT_URL`, `MQTT_USERNAME`, `MQTT_PASSWORD`, `MQTT_TOPIC_PREFIX`, `TRUST_PROXY_HOPS`, the keys of Cloudinary and Resend", "The database, the token secrets (chapter 1), the front end's address for CORS and email links, the broker, the proxy count"],
        ["The front end (fixed **when it is built**)", "`VITE_API_BASE`, `VITE_MQTT_WS_URL`, `VITE_MQTT_USERNAME`, `VITE_MQTT_PASSWORD`, `VITE_MQTT_TOPIC_PREFIX`, `VITE_APP_ENV`", "Where the API and the broker are, and which environment's app bundles to load"],
        ["GitHub (secrets of the pipeline)", "The two Render deploy hook addresses", "Let the workflow ask Render to redeploy"],
      ],
    },
    {
      type: "list",
      items: [
        "**Secrets stay out of the code and out of git.** The local `.env` files are git-ignored; on Render the values are typed into the service's settings; on GitHub they are stored as encrypted **secrets**.",
        "**A big difference between the two sides:** the API reads its settings **at run time**, so the same image works in staging and in prod. The browser has no environment. Vite replaces `import.meta.env.VITE_...` with the value **when it builds**, so a front end must be built once for each environment, and **everything with a `VITE_` name ends up visible in the downloaded code**. That is why the MQTT login in the front end is not a secret (chapter 5).",
        "**Two different front-end builds** exist for the same reason: staging's build points to the staging API, prod's to the prod API.",
      ],
    },

    { type: "h4", text: "Docker: packaging the API so it runs the same everywhere" },
    {
      type: "p",
      text: "A server that runs on one machine often fails on another because of a different Node version or a missing package. **Docker** fixes this by packaging the program **with its exact environment** into an **image**. A running copy of an image is a **container**. The image is built from a recipe, the **Dockerfile**:",
    },
    {
      type: "table",
      head: ["Line", "What it does", "Why it matters"],
      rows: [
        ["`FROM node:22-alpine`", "Starts from an image that has Node 22 on a very small Linux (Alpine)", "A small base means a fast download and fewer parts to attack"],
        ["`WORKDIR /app`", "Sets the folder inside the image where the next commands run", "Keeps the app in one known place"],
        ["`COPY package*.json ./`", "Copies only the package files", "**Layer caching:** Docker saves each step. If these files did not change, the next step is reused, so a code change does not reinstall every package"],
        ["`RUN npm install --omit=dev`", "Installs only the packages needed to run (no test or build tools)", "A smaller image"],
        ["`COPY . .`", "Copies the rest of the code", "Placed after the install so that code edits reuse the cached install"],
        ["`CMD [\"node\", \"index.js\"]`", "The command that starts the container", "Runs the server"],
      ],
    },
    {
      type: "list",
      items: [
        "**Image or container?** An image is the frozen package, like a class or an installer. A container is one running instance of it, like an object or a running program. Many containers can start from one image.",
        "**A registry** is a store of images. CastWise keeps them in GitHub's `ghcr.io`, named `<account>/dfm-api` with a **tag** after a colon: `:staging` and `:prod`. A tag is a movable label on an image.",
        "**Only the API is a container.** The Static Site is not: Render builds it from source with a build command and cannot run a pre-built image.",
      ],
    },

    { type: "h4", text: "CI and CD: the pipeline that builds and ships the image" },
    {
      type: "p",
      text: "**CI** (continuous integration) means that every change is built and checked automatically. **CD** (continuous delivery or deployment) means that a good build is released automatically. CastWise uses **GitHub Actions**, which runs the steps written in `.github/workflows/*.yml` on GitHub's own machines when something happens.",
    },
    {
      type: "lifelines",
      label: "The two workflows: from a push to production",
      actors: ["Developer", "GitHub", "Render"],
      steps: [
        { from: "Developer", to: "GitHub", text: "push to master" },
        { from: "GitHub", to: "GitHub", text: "build the image" },
        { from: "GitHub", to: "GitHub", text: "push it as :staging" },
        { from: "Developer", to: "GitHub", text: "tag v1.0.2 (after testing)" },
        { from: "GitHub", to: "GitHub", text: "copy :staging to :prod, no rebuild" },
        { from: "GitHub", to: "Render", text: "deploy hooks (API and site)" },
        { from: "Render", to: "Render", text: "API pulls :prod; site rebuilds" },
      ],
    },
    {
      type: "steps",
      title: "What each workflow does",
      items: [
        "**`build-and-push.yml`** runs on every push to `master`. It checks out the code, logs in to the registry with the automatic `GITHUB_TOKEN`, builds the image from the `server` folder and pushes it as `:staging`.",
        "**`promote-to-prod.yml`** runs when a tag that starts with `v` is pushed (for example `v1.0.2`). It runs `docker buildx imagetools create` to give the **same image** a second tag, `:prod`, **with no rebuild**.",
        "It then calls the two **deploy hooks** (secret addresses that tell Render \"redeploy now\") with `curl`: one for the API, which pulls the `:prod` image, and one for the front end, which **rebuilds from source** because a Static Site cannot use an image.",
      ],
    },
    {
      type: "note",
      label: "Build once, promote the same artifact",
      text: "If staging and prod were each built from the source, they could differ: a package could resolve to a newer version between the two builds, or a build could fail in a strange way. Promoting **the very image that staging tested** guarantees that prod runs exactly what was verified. This is a standard pattern. In CastWise it holds for the API; the front end is rebuilt (it needs different `VITE_` values for each environment anyway).",
    },

    { type: "h4", text: "The address: domain, DNS and certificates" },
    {
      type: "list",
      items: [
        "**DNS** is the phone book of the internet: it turns a name (`castwise.site`) into an address. You keep **records** at the company that holds the domain.",
        "**Record types:** an **A** record points a name to an IPv4 address; a **CNAME** points a name to another name (`staging` points to the staging site's Render address); a **TXT** record holds text (used to prove ownership and for email checks); an **MX** record says which server receives the email of the domain.",
        "**Email records:** Resend needs a few CNAME and TXT records (SPF and DKIM) so that other mail servers believe a message really came from your domain.",
        "**TLS certificate (the padlock):** Render creates and renews it for each custom domain by itself once the DNS records are correct, and the site shows \"Verified\".",
        "**Waiting:** a DNS change can take minutes to hours, because answers are cached (the **TTL**). A computer can keep an old answer; flushing the cache or testing on a phone tells you whether the problem is DNS or your own machine.",
        "**Only the front end has a custom domain.** The API and the broker keep their default addresses, because only code calls them, and the free plan has a small number of custom domains.",
      ],
    },

    { type: "h4", text: "Making the browser and the API work together in production" },
    {
      type: "steps",
      title: "The API served through the front end (the \"Stay signed in\" fix)",
      items: [
        "The refresh token is in a `sameSite: strict` cookie (chapter 1). When the front end and the API had different addresses, the browser treated them as different **sites** and never sent the cookie, so silent refresh and \"stay signed in\" failed in production (they worked on a laptop, where everything is `localhost`).",
        "The fix is to give the browser one address: the front end forwards `/api/*` to the API with a Render **rewrite rule**, and the app is built with `VITE_API_BASE=https://<site>/api`. The cookie is now same-site.",
        "**Rule order matters:** the `/api/*` rewrite must sit **above** the catch-all rule that sends every other path to `index.html` (needed because a React app handles its own routes). Rules are applied from the top, so the other order would send `/api/...` to the app.",
        "Now several proxies stand in front of the API (the CDN twice and two Render addresses). Express is told how many with `trust proxy` (`TRUST_PROXY_HOPS`) so that the rate limits (chapter 1 and 3) see the real visitor, not the proxy.",
        "The API allows only the front end's own address in **CORS** (`CLIENT_URL`), with credentials, while the two small public routes of chapter 9 use an open CORS.",
      ],
    },

    { type: "h4", text: "Free-tier life: what broke, and what was learned" },
    {
      type: "table",
      head: ["What happened", "The cause", "What was done"],
      rows: [
        ["A pairing code made on staging was claimed by an account on prod", "Both environments used **one database**", "Staging got its own database (a different name on the same cluster)"],
        ["Render's monthly bandwidth was nearly used up in a week", "The broker ran as an always-on service there, and Render's own health check probed it every few seconds", "The broker moved to a free hosted service (EMQX Cloud)"],
        ["Verification emails worked on a laptop and silently failed on Render", "Render blocks outgoing SMTP on free services", "Email moved to Resend, which sends over HTTPS"],
        ["\"Stay signed in\" worked locally but not online", "Cookie `sameSite` across two different addresses", "The API is served through the front end (above)"],
        ["The whole site stopped answering after a DNS change", "The nameservers were set to \"Custom DNS\", which hid the records editor", "Back to the registrar's own DNS and the records restored"],
        ["The first request after a quiet time took up to a minute", "A free service **sleeps** after about 15 idle minutes (a **cold start**)", "A \"waking up the server\" message, a flag so that signed-out visitors do not wake it, and a scheduled ping on prod only"],
        ["The free hours could run out", "Render gives about 750 free instance hours a month for the whole account", "Only prod is pinged; staging is left asleep"],
      ],
    },

    { type: "h4", text: "Why it is built this way" },
    {
      type: "table",
      head: ["Choice", "The reason", "What it costs"],
      rows: [
        ["Free managed services for everything", "The project is a portfolio with no budget", "Limits: sleeping services, small quotas, one shared broker"],
        ["A Docker image for the API", "The same package runs on a laptop, in CI and on Render", "A Dockerfile and a registry to maintain"],
        ["Build once, promote", "Prod runs what staging tested", "A second workflow, and the front end is the exception"],
        ["Two environments", "A change is tried before real users see it", "Twice the services and settings to keep in step"],
        ["Deploy hooks", "A tag is enough to release; no manual clicking", "The hook address is a secret; no check that the deploy succeeded"],
        ["The API behind the front end's address", "Cookies and CORS become simple", "One more rule, and a proxy count to keep correct"],
      ],
    },

    { type: "h4", text: "What you can learn from this chapter (the basics of each idea)" },
    {
      type: "list",
      items: [
        "**The kinds of hosting:** **static hosting** (files only, such as Netlify, Vercel, Render Static Sites, GitHub Pages), **platform as a service** (you give code or a container, they run it: Render, Railway, Fly.io, Heroku), **virtual machines** (a whole computer you manage: AWS EC2, DigitalOcean), **containers and orchestrators** (Kubernetes, AWS ECS) and **serverless functions** (code that runs per request: AWS Lambda). More control means more work.",
        "**The twelve-factor app:** a checklist for deployable apps: config in the environment, logs as a stream, stateless processes, disposable (fast start and stop), dev and prod as similar as possible, one codebase.",
        "**Docker in practice:** layers and caching, the `.dockerignore` file, multi-stage builds (build in one stage, copy only the result into a small final image), running as a non-root user, health checks, and why you pin versions.",
        "**CI/CD ideas:** run lint, tests and build on every pull request; deploy only from a green build; use **environments with approvals** for production; keep the pipeline in git. Know the words: pipeline, job, step, runner, artifact, secret, trigger.",
        "**Release strategies:** **rolling** (replace gradually), **blue-green** (run old and new side by side, switch), **canary** (send a few users to the new one first) and **rollback** (go back to the last good version). A rollback needs the old artifact to still exist.",
        "**Immutable artifacts and tags:** a tag like `:prod` moves, so it is a label, not a version. A **digest** (`sha256:...`) names exactly one image. Production should be deployed by a version or a digest.",
        "**Health checks and monitoring:** a `/health` endpoint, an **uptime monitor** that calls it, **error tracking** (Sentry), **logs** and **metrics**, and **alerts**. A deployment is not finished until you can tell that it works.",
        "**Networking basics:** DNS records, TLS certificates, reverse proxies, CDNs and their caches, `X-Forwarded-For` and why `trust proxy` must be correct.",
        "**Databases in production:** allow-listing IP addresses in Atlas, connection strings, **backups** (the free M0 tier has no cloud backups), separate databases per environment, and least-privilege users.",
        "**Infrastructure as code:** describing services in files (Render's `render.yaml`, Terraform) so an environment can be recreated, reviewed and versioned, instead of clicking in a dashboard.",
        "**Versioning and git tags:** semantic versions (`v1.4.1`), a tag marks a commit, and a tag push can start a release.",
      ],
    },

    { type: "h4", text: "Issues I can find in the CastWise deployment (state them only if you are asked)" },
    {
      type: "list",
      items: [
        "**The pipeline builds and ships but never tests.** Neither workflow runs lint or tests, and there are no tests. A tag promotes whatever staging has, with no approval step and no check that it works.",
        "**The Dockerfile has gaps:** there is **no `.dockerignore`**, so `COPY . .` would copy a local `.env` and `node_modules` into an image built on a laptop (the clean CI checkout does not have them); the container runs as **root**; it uses `npm install` (not `npm ci`, which installs exactly the lockfile); the base tag `node:22-alpine` moves over time; there is no `HEALTHCHECK` or graceful stop.",
        "**Tags move.** `:staging` and `:prod` are overwritten, so the previous prod image has no name. A rollback means rebuilding or finding an old digest.",
        "**The front end is not \"build once\":** it is rebuilt for prod from source, so the production front end is not the file that was tested on staging.",
        "**Nobody checks the deploy.** The workflow calls the hooks and stops. The API and the front end are redeployed separately, so for a short time they can be different versions.",
        "**A sleeping server is blind.** The heartbeat listener and the offline checker run in the API process (chapter 4). While it sleeps, screens look \"online\" from stale data and nothing can be pushed. The free plan trades that against cost.",
        "**Environments share more than they should:** one broker deployment (separated only by a prefix) and one Cloudinary account across local, staging and prod, so a mistake in one can touch the other.",
        "**`TRUST_PROXY_HOPS=5` is a magic number** that depends on how many proxies the provider uses. If the chain changes, rate limits see the wrong address; if the number is too large, a visitor can fake it.",
        "**No backups on the free database tier,** and no restore test. Data loss means data gone.",
        "**Little monitoring:** a `/health` route and a scheduled ping, no error tracking, no alerts, no log search.",
        "**Settings live in dashboards,** not in code, so rebuilding an environment from nothing depends on memory.",
      ],
    },

    { type: "h4", text: "How I would improve the deployment (this is the answer to \"what would you change?\")" },
    {
      type: "list",
      items: [
        "**Add a CI workflow on every pull request:** install, lint, test and build the server and the client. Make promotion depend on it, and add a **required approval** for the production environment in GitHub.",
        "**Harden the Dockerfile:** add `.dockerignore` (`node_modules`, `.env`, `.git`), use `npm ci`, add `USER node`, pin the base image by version (or digest), add a `HEALTHCHECK` and handle `SIGTERM` for a clean shutdown.",
        "**Tag images by commit and version** (`:sha-abc1234`, `:v1.4.2`) and deploy by that tag, keeping `:staging` and `:prod` only as pointers. Then a rollback is \"deploy the previous tag\".",
        "**Check each deploy:** after the hook, call `/health` and a `/version` route that returns the build's commit, and fail the workflow if the answer is wrong. Deploy the API before the front end and wait for it.",
        "**Make the front end configurable at run time** (a `config.json` fetched at start) so it is built once and promoted like the API, and take the broker password out of the build.",
        "**Describe the services in a `render.yaml`** so that staging and prod can be recreated from the repository, and keep secrets in the platform's secret store.",
        "**Add monitoring:** an uptime monitor with alerts, error tracking in the API and the player, and logs that can be searched.",
        "**Back up the database** on a schedule (`mongodump` to storage, or a paid tier) and practise a restore; give staging its own broker and Cloudinary account when the project grows.",
        "**Turn on dependency updates and `npm audit`** (Dependabot) so that old packages are noticed.",
      ],
    },

    { type: "h4", text: "Questions the interviewer may ask about deployment, with answers of 5 to 7 lines" },
    { type: "h4", text: "1. How is CastWise deployed?" },
    {
      type: "say",
      text: "There are two environments, staging and production. The React front end is a Static Site on Render, the Express API is a Docker image running as a Web Service on Render, the data is in MongoDB Atlas, the MQTT broker is EMQX Cloud, media is in Cloudinary, and email goes through Resend. A push to master builds the API image and tags it `staging`; a version tag copies that same image to `prod` and calls Render's deploy hooks. The front end is served on the custom domain, and it forwards `/api` to the API, so cookies work.",
    },
    { type: "h4", text: "2. What does \"build once, promote the same artifact\" mean, and why do it?" },
    {
      type: "say",
      text: "It means the image that staging tested is the very image that goes to production, with no rebuild. If I rebuilt for prod, a dependency could resolve to a newer version, or a build could behave differently, so prod could run something nobody tested. In my pipeline, a `v*` tag runs `docker buildx imagetools create` to put a `prod` tag on the `staging` image. The exception is the front end: it is rebuilt, because it bakes in different `VITE_` settings for each environment, and a Static Site cannot use an image.",
    },
    { type: "h4", text: "3. Walk me through your Dockerfile, and how would you improve it?" },
    {
      type: "say",
      text: "It starts from `node:22-alpine`, sets a working folder, copies only the package files and installs production dependencies, then copies the code and runs `node index.js`. Copying the package files first uses Docker's layer cache, so a code change does not reinstall packages. I would add a `.dockerignore` so that `.env` and `node_modules` never enter the image, use `npm ci`, run as a non-root user, pin the base version, and add a health check. For a TypeScript project I would use a multi-stage build.",
    },
    { type: "h4", text: "4. How do you manage configuration and secrets?" },
    {
      type: "say",
      text: "The API reads its settings from environment variables at run time: the database address, the two token secrets, the front end's address and the broker login. Locally they are in a git-ignored `.env`, on Render in the service settings, and on GitHub in encrypted secrets. The browser is different: Vite bakes `VITE_` values in at build time, so they are public, and that is why the broker login in the front end is not a real secret. I would fix that with per-device tokens.",
    },
    { type: "h4", text: "5. How do you handle staging and production?" },
    {
      type: "say",
      text: "Each has its own front end, API and database, so a test cannot touch real data. I learned this when staging and prod shared one database and a pairing code made on staging was claimed by a prod account; I then gave staging its own database. They still share the free MQTT deployment, kept apart by a topic prefix, and one Cloudinary account, which I would separate as the project grows. A change goes to staging first and to prod only after a version tag.",
    },
    { type: "h4", text: "6. What problems did free hosting cause, and how did you solve them?" },
    {
      type: "say",
      text: "A free Render service sleeps after about 15 idle minutes, so I show a \"waking up\" message, skip the session check for signed-out visitors and ping only prod on a schedule. Running the broker on Render used up the free bandwidth, so I moved it to a hosted free broker. Email over SMTP is blocked there, so I used Resend over HTTPS. Cookies failed across two addresses, so I served the API through the front end with a rewrite rule and set the proxy count. Each fix came from a real failure and a diagnosis.",
    },
    { type: "h4", text: "7. How do you roll back and monitor?" },
    {
      type: "say",
      text: "Today a rollback is weak: the `prod` tag is overwritten by each release, so the previous image has no name, and I would have to find its digest or rebuild. Monitoring is a `/health` route and a scheduled ping, with no error tracking or alerts. I would tag images by commit and version so that a rollback is deploying the previous tag, add a post-deploy check of `/health` and a `/version` route, and add an uptime monitor with an alert and Sentry for errors.",
    },
    { type: "h4", text: "8. What would you improve in the deployment?" },
    {
      type: "say",
      text: "First, a CI workflow that lints, tests and builds on every pull request, with a required approval before production. Second, a safer Dockerfile and immutable tags by version so rollbacks are easy. Third, a post-deploy health check, and run-time configuration for the front end so it is built once too. Fourth, infrastructure as code with a `render.yaml`, database backups, and separate broker and media accounts for staging. Last, monitoring and alerts so I find out about a problem before a user does.",
    },

    { type: "h4", text: "Where the code is" },
    {
      type: "table",
      head: ["What", "Where"],
      rows: [
        ["The API image recipe", "`server/Dockerfile`"],
        ["Build and push `:staging` on every push to master", "`.github/workflows/build-and-push.yml`"],
        ["Promote to `:prod` on a version tag and call the deploy hooks", "`.github/workflows/promote-to-prod.yml`"],
        ["Where each service runs, the DNS records and the free-tier notes", "The project's `PLATFORMS.md` notes"],
        ["Settings of the API (names listed above)", "`server/.env` (git-ignored) and the Render service settings"],
        ["Settings of the front end (names listed above)", "`client/.env` (git-ignored) and the Render build settings"],
        ["Trusting the proxies, CORS and the routes", "`server/index.js`"],
        ["The health route used by the pings", "`/health` on the API"],
      ],
    },
  ],
};
