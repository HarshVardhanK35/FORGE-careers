// Project pitch and architecture: who wrote what, the pitches, the architecture, the seven data models and three flows.
// Written from the real code (device-fleet-manager) and the project notes. No previous employer or its systems are named.

import type { CastwisePart } from "./types";

export const PITCH_PART: CastwisePart = {
  id: "castwise-pitch",
  title: "Project pitch and architecture",
  intro:
    "Read this once, slowly, then answer the five questions at the bottom. Say only what you can explain in your own words. The next part, How CastWise works, explains every piece in detail.",
  sections: [
    {
      id: "who-wrote-what",
      heading: "Who wrote what: say it exactly like this",
      short: "Who wrote what",
      blocks: [
        {
          type: "say",
          text: "I designed the product and decided every feature. An AI assistant wrote the code from my instructions. I reviewed it, ran and tested it, deployed it to staging and production, and released it.",
        },
        {
          type: "say",
          text: "I also built some parts of it on my own, from a blank file, in a practice project: on the client, the sign-in session and protected routes, the API client with silent token refresh, the toast messages, the password checklist and multi-select; on the server, sign-up and login, the access and refresh tokens, the auth middleware, ownership checks, uploads, pairing codes, the manifest composer, the MQTT publisher and heartbeat listener, and the RSS proxy with its safety checks.",
        },
        {
          type: "list",
          items: [
            'Never say "I wrote the backend" or "I coded it by hand". The first sentence above stays true for CastWise itself.',
            'Say the second sentence above ("I also built some parts of it on my own") only AFTER you have rebuilt those parts and explained them back without looking. Until then say: "I am rebuilding the core parts myself from a blank file, to understand them properly." Name only the parts you have really finished.',
            'A technology goes on the resume as "built by me" only for a part you rebuilt from a blank file and explained back. Everything else is "designed and directed an AI assistant, reviewed, tested and deployed".',
            "**The parts you are rebuilding (5 on the client, 10 on the server):** client: the password rules checklist, the toast provider, the auth context and protected route, the fetch wrapper, and multi-select with select-all; server: the auth middleware, register and login, the access and refresh tokens, ownership checks, uploads, pairing codes, the manifest composer, the MQTT publisher, the heartbeat listener with the offline checker, and the RSS proxy with the SSRF guard.",
          ],
        },
        {
          type: "p",
          text: 'If you are asked why you used AI, say: "It let me ship a complete product alone. The cost is that I must understand and review what it writes, so I am rebuilding the core parts myself to learn them." After you have finished some parts, say: "I rebuilt these parts myself: ..." and name them.',
        },
      ],
    },
    {
      id: "one-line",
      heading: "The one-line pitch",
      short: "One-line pitch",
      blocks: [
        {
          type: "say",
          text: "CastWise is a free digital signage web app: you upload images and videos, build small apps (weather, clock, news, announcements), arrange them in playlists, and publish them to TVs or any screen with a browser, on a schedule.",
        },
      ],
    },
    {
      id: "thirty-seconds",
      heading: "The 30-second pitch",
      short: "30-second pitch",
      blocks: [
        {
          type: "say",
          text: "CastWise is a free digital signage manager that I designed and released at castwise.site. A user uploads images and videos, builds playlists, pairs a TV or any browser with a short code, and publishes a playlist to that screen for a time window. Screens get changes in real time and keep playing when the internet drops. It is a MERN app with MQTT for the real-time part. An AI assistant wrote the code from my instructions; I directed, reviewed, tested and deployed it.",
        },
      ],
    },
    {
      id: "two-minutes",
      heading: "The 2-minute pitch: add these points after the 30 seconds",
      short: "2-minute pitch",
      blocks: [
        {
          type: "list",
          items: [
            "**The problem:** small businesses need to show content on screens, and most tools are paid or need special hardware. Here any device with a browser can be a screen.",
            '**The flow:** content, then playlist, then assignment (a playlist for a screen in a time window). The server builds one JSON "manifest" for each screen and publishes it over MQTT, so the player page updates at once.',
            "**Offline:** a service worker saves the player page and the files of the playing playlist, so the screen keeps playing without internet.",
            "**Safety and limits:** 3 screens per account, 30 images, 150 MB of video, and uploads checked for inappropriate content in the browser before they leave the device.",
            "**Quality:** staging and production on Render, GitHub Actions for builds and releases, version 1.7.0.",
            "**What I learned:** real-time messaging, JWT with a refresh cookie, offline-first design, and reviewing AI-written code.",
          ],
        },
      ],
    },
    {
      id: "architecture",
      heading: "The architecture in one picture",
      short: "Architecture",
      blocks: [
        {
          type: "diagram",
          label: "The parts and how they talk",
          text: [
            "Browser (React 19, Vite) <-- REST, HTTPS, JWT --> Express server",
            "        |                                          |          |",
            "        |                                Mongoose  |          |",
            "        |                                          |          |",
            "        |                                   MongoDB Atlas     |",
            "        |                                                     |",
            "        | MQTT over WebSocket                   MQTT over TLS |",
            "        +---> cloud MQTT broker <-----------------------------+",
            "                        |",
            "              Player page on a TV",
            "            (service worker + cache)",
            "",
            "Media: Cloudinary (uploads go through the server).",
            "Apps: Vue widgets built to one HTML file, shown in an iframe.",
          ].join("\n"),
        },
        {
          type: "list",
          items: [
            "**Client:** React 19, Vite, React Router with lazy pages, Context for auth and toasts, Tailwind, Radix UI.",
            "**Server:** Express, Mongoose, JWT, bcrypt, helmet, rate limits, multer and an MQTT client.",
            "**Real time:** one topic per screen: `devices/<id>/manifest` (retained, so a screen that connects late still gets it), `control` and `heartbeat`. A topic prefix keeps staging and production apart on one broker.",
            "**Deploy:** a Docker image of the server, Render for staging and production, GitHub Actions that builds on every merge and promotes on a version tag.",
          ],
        },
      ],
    },
    {
      id: "data-models",
      heading: "The seven data models",
      short: "Data models",
      blocks: [
        {
          type: "table",
          head: ["Model", "What it holds"],
          rows: [
            ["`User`", "name, email, hashed password (`select: false`), role (user or admin), email verified, tokens for verification and reset (stored hashed)"],
            ["`Content`", "an image, a video or an app: name, media URL, duration, `configBlob` (any JSON for apps) and size"],
            ["`Playlist`", "owner, name, ordered `contentItems` (references to Content) and `skippedSlots` (positions that stay but do not play)"],
            ["`Device` (a screen)", "name, status online or offline, `lastSeenAt`, owner and a long random `accessToken` (`select: false`)"],
            ["`Assignment`", "a playlist for a screen between `beginDT` and `endDT`; a TTL index removes it a day after it ends"],
            ["`PairingCode`", "an 8-character code, an expiry (TTL index), a status (pending or claimed) and the device it created"],
            ["`Feedback`", "a user message to the admin with a status and one reply"],
          ],
        },
      ],
    },
    {
      id: "flows",
      heading: "Three flows, step by step",
      short: "Three flows",
      blocks: [
        {
          type: "steps",
          title: "A. Publish a playlist to a screen",
          items: [
            "The owner picks a screen and a playlist and sends `POST /assignments`.",
            "The server checks that the screen belongs to the user, and so does the playlist (403 if not).",
            "It saves the `Assignment`.",
            "It builds the screen's manifest (`buildManifestForDevice`): all its assignments, each with the playlist's content minus the skipped slots.",
            "It publishes the manifest to `devices/<id>/manifest` as a retained message.",
            "The player page, subscribed to that topic, receives it and plays the item whose time window covers the current time.",
          ],
        },
        {
          type: "steps",
          title: "B. Pair a screen",
          items: [
            "The TV opens the player page and calls `POST /pairing/generate` (rate limited, no login). The server returns an 8-character code that expires in 15 minutes.",
            "The owner types the code in the dashboard: `POST /pairing/:code/claim` (login needed). The server checks the code and the 3-screen limit, creates a `Device` and marks the code claimed.",
            "The TV polls `GET /pairing/:code/status`. When the code is claimed, it receives the screen's long `accessToken`.",
            "From then on the screen uses that token (never the Mongo id) for its player calls and sends a heartbeat every 10 seconds. The server marks it offline after 20 seconds without one.",
          ],
        },
        {
          type: "steps",
          title: "C. Sign in and refresh",
          items: [
            "`POST /auth/login` checks the password with bcrypt, locks the account after repeated failures, answers with a 30-minute access token (kept in memory only) and sets a 1-day refresh token in an httpOnly, `sameSite: strict` cookie.",
            "The client keeps the access token in a variable, never in `localStorage`, so a cross-site scripting bug cannot read it.",
            "When a request answers 401, `apiClient` calls `/auth/refresh` once, then repeats the original request. If that fails, it sends the user to `/login?expired=1`.",
            "On a page reload `AuthContext` asks `/auth/refresh` first, so the user stays signed in. A session warning opens 5 minutes before the end.",
          ],
        },
      ],
    },
  ],
};
