// How CastWise works, chapter 9: the small apps, how they talk to the player, and Ignition. Written from the real code (client:
// apps/shared/playback/AppRenderer, loadAppBundle, apps/resolveAppUrl, appsRegistry.json, AppPreviewFrame; server: appBundleController,
// feedController, index.js; the Ignition runtime source and tests; the shared conventions of the app projects).

import type { CastwiseSection } from "./types";

export const HOW_APPS: CastwiseSection = {
  id: "apps",
  heading: "9. The small apps, how they talk to the player, and Ignition",
  short: "9. Apps and Ignition",
  blocks: [
    {
      type: "p",
      text: "Besides pictures and videos, a playlist can hold **apps**: small widgets such as a clock, the weather, a news ticker or announcements. Each app is a separate project, loaded into the player inside a frame, and it talks to the player by messages. A small shared library called **Ignition** sits inside every app and handles the conversation and the data. This chapter has three parts: **9.1** the apps themselves, **9.2** how an app and the player talk, and **9.3** Ignition.",
    },

    { type: "h4", text: "9.1 The apps: what they are and how they are built and released" },
    {
      type: "table",
      head: ["App", "Category", "What it shows", "Needs data from outside?"],
      rows: [
        ["Clock", "Utility", "The time and date", "No"],
        ["Weather", "Live Data", "The weather for a place", "Yes (a weather service)"],
        ["RSS", "News", "Headlines from a news feed", "Yes (the feed, through the CastWise server)"],
        ["Announcements", "Utility", "Notices in three templates: status list, rotating notices and event cards", "No (its content is its settings)"],
      ],
    },
    {
      type: "list",
      items: [
        "**One project for each app,** each with its own repository and version. They are written with **Vue 3, TypeScript and Vite**, and built with `vite-plugin-singlefile`, which puts the JavaScript and CSS **inside one `index.html`**. So an app is a single file, zipped as `<app>.zip`.",
        "**An app in a playlist is a Content item** of type `app`. Its `configBlob` (chapter 2) holds `appType` (for example `weather`) and every setting the owner chose. The player finds the zip address from `appType` in a registry (`appsRegistry.json`).",
        "**A settings screen for each app lives in CastWise** (`apps/appModals/*.jsx`), built on one shared hook, `useAppSettingsForm`. The owner edits the settings, and a **live preview** frame shows the app change as they type.",
        "**Three addresses for each app** (`resolveAppUrl`): a local development address when running `npm run dev`, a **staging** zip, and a **prod** zip. The build variable `VITE_APP_ENV` chooses between staging and prod.",
        "**The apps are sized in container units** (`cqw`, `cqh`) on their own root, so they look the same in a small preview and on a 4K TV. Older TV browsers need extra CSS fallbacks and small shims, which each app carries as copies.",
      ],
    },
    {
      type: "steps",
      title: "How an app is released (build once, promote the same file)",
      items: [
        "A push to `master` of the app's repository builds it, zips it and publishes it as a **GitHub Release** with the tag `staging` (the same release is recreated each time).",
        "Staging versions of CastWise load the `staging` zip. The owner checks it.",
        "To go live, the developer bumps the app's version and pushes a tag like `v1.0.2`. A second workflow **copies the same zip** to the release tagged `prod`. Nothing is rebuilt, so what was tested is exactly what ships.",
        "Production CastWise loads the `prod` zip. Because the player saves the bundle for offline use (chapter 6), a screen picks up the new version the next time it loads the app online.",
      ],
    },
    {
      type: "steps",
      title: "How the player gets an app's bundle",
      items: [
        "The player asks **its own server** (`GET /apps/fetch-bundle?url=...`) instead of GitHub. GitHub release downloads send no **CORS** headers, so a browser may not read them from another site; a server can.",
        "The server accepts only addresses that match a pattern: `https://github.com/<the project's own account>/<repo>/releases/download/<tag>/<file>`. This is an **allow-list**, so the route cannot become an open proxy to any address.",
        "The browser receives the zip, unzips it with JSZip and takes `index.html` as a string. It keeps that string in memory, and, on a real screen, saves it for offline use.",
        "It puts the string into an **iframe** with `srcDoc`.",
      ],
    },
    {
      type: "p",
      text: "**RSS and feeds.** News feeds also send no CORS headers and are XML, so the RSS app does not fetch them itself. It calls `GET /apps/fetch-feed` on the CastWise server (`apiBase` tells it the address). The server downloads the feed, **checks the address is safe** (it resolves the name and refuses private network addresses, pins the checked address for the request, re-checks every redirect, and caps the size at 5 MB and the time), parses the XML and returns JSON. Those checks defend against **SSRF** (server-side request forgery), where an attacker makes the server call something inside its own network.",
    },

    { type: "h4", text: "9.2 How an app and the player talk to each other" },
    {
      type: "p",
      text: "The app runs in an **iframe**, a separate page inside the player page. The two cannot call each other's functions in a clean way, so they send **messages** with `window.postMessage`, which delivers a small object to another window. CastWise uses a short vocabulary:",
    },
    {
      type: "table",
      head: ["Message", "From", "To", "Meaning"],
      rows: [
        ["`APP_READY`", "App", "Player", "\"I am running and waiting for my settings.\" Sent once"],
        ["`DFM_CONFIG`", "Player", "App", "\"Here are your settings.\" The settings plus `apiBase` (the server's address). In the preview it is sent **again at every edit**"],
        ["`APP_LOADING`", "App", "Player", "\"I am fetching new data.\" Shows a spinner in the preview"],
        ["`APP_LOAD`", "App", "Player", "\"I am showing something real now.\" Hides the spinner"],
        ["`APP_ASSETS`", "App", "Player", "\"These are the picture links I show\" (up to 20), so the player saves them for offline play"],
      ],
    },
    {
      type: "lifelines",
      label: "Loading an app on a screen, from the bundle to the first picture",
      actors: ["Player page", "App (iframe)", "Server"],
      steps: [
        { from: "Player page", to: "Server", text: "fetch the app bundle" },
        { from: "Server", to: "Player page", text: "the zip", reply: true },
        { from: "Player page", to: "Player page", text: "unzip, open in an iframe" },
        { from: "App (iframe)", to: "Player page", text: "APP_READY" },
        { from: "Player page", to: "App (iframe)", text: "DFM_CONFIG + apiBase" },
        { from: "App (iframe)", to: "App (iframe)", text: "Ignition: get the data" },
        { from: "App (iframe)", to: "Player page", text: "APP_ASSETS (pictures)" },
        { from: "App (iframe)", to: "Player page", text: "APP_LOAD (showing)" },
      ],
    },
    {
      type: "list",
      items: [
        "**The handshake exists because of timing:** the app cannot know when its page is ready to receive, and the player cannot know when the app has started listening. So the app says `APP_READY` first, and the player answers only then.",
        "**On a screen, the next app waits hidden.** The player loads the next item **behind** the current one (`active` is false: the frame is hidden, loaded, and says `APP_READY`, but its settings are held back). When its turn comes, the settings are sent and it appears, so there is no empty frame.",
        "**The frame ignores touches** (`pointer-events: none`), so a long press to leave the screen still reaches the player.",
        "**Console lines from the app reach the screen's log:** the player adds a small script to the top of the app's page that forwards `console` output, uncaught errors and rejected promises to the parent (chapter 8). They appear tagged `[app:weather]`.",
        "**The player checks who is speaking:** it handles a message only if `event.source` is its own iframe window.",
        "**The preview** (`AppPreviewFrame`) uses the same handshake, with a size toggle (phone, tablet, desktop) and a re-send of `DFM_CONFIG` on every edit.",
      ],
    },
    {
      type: "table",
      head: ["The iframe's `sandbox` word", "What it allows"],
      rows: [
        ["`allow-scripts`", "The app may run JavaScript"],
        ["`allow-same-origin`", "The framed page is treated as being from the **same origin** as the player, not an isolated one"],
        ["(not given) `allow-forms`, `allow-popups`, `allow-top-navigation`", "Forms, popups and changing the parent page stay blocked"],
      ],
    },
    {
      type: "note",
      label: "The sandbox is weaker than it looks",
      text: "CastWise gives the frame **both** `allow-scripts` and `allow-same-origin`, and the page comes from `srcDoc`, which inherits the player's origin. With that pair, the framed page can reach the player's `localStorage` and `window.parent`, and can even remove its own sandbox. So the sandbox here is a safety habit, not a wall. The real protection is that the code comes only from the project's own GitHub account.",
    },

    { type: "h4", text: "9.3 Ignition: the small library inside every app" },
    {
      type: "p",
      text: "**Ignition** (`@castwise/ignition`, version 1.4.0) is a tiny, framework-free JavaScript package, about 280 lines, that every app uses. It stands **between the app's own code and CastWise**: the app calls `init()` and gets back what it needs, and Ignition deals with the messages, the saved copy of the data and the network. It never draws anything. So it is a **mediator** in the sense of a facade or adapter: the app does not know the message names, and CastWise does not know how the app is written. (It is a library bundled into each app, not a server or a service running in the middle.)",
    },
    {
      type: "table",
      head: ["Function", "What it does"],
      rows: [
        ["`watchHostConfig(onConfig)`", "Not inside a frame? Does nothing, so the app keeps its demo settings. Inside one: sends `APP_READY` to the parent once, then calls `onConfig` for **every** `DFM_CONFIG` that arrives, now and later (live edits). Returns a function to stop listening"],
        ["`init({ appName, api, fallbackData, logging })`", "Fetches the app's data (if `api` is given), builds the result `{ appName, config, data }` and adds the lifecycle functions and a logger"],
        ["`updateConfig(newConfig)`", "The same as `init`, for a settings change or a periodic refresh, without the lifecycle functions"],
        ["`onPlay`, `onPause`, `onMute`, `onUnmute`, `onTimeout`", "A tiny publish-and-subscribe for the states of the player; `trigger(name)` calls the listeners"],
        ["`createLogger`", "Prefixed console lines that an app's own log can recognise"],
      ],
    },
    {
      type: "lifelines",
      label: "How Ignition gets an app's data, and what happens when the network fails",
      actors: ["App", "Ignition", "Data source"],
      steps: [
        { from: "App", to: "Ignition", text: "init({ api: { url, ... } })" },
        { from: "Ignition", to: "Ignition", text: "saved copy fresh? use it, stop" },
        { from: "Ignition", to: "Data source", text: "fetch (gives up after 10 s)" },
        { from: "Data source", to: "Ignition", text: "JSON", reply: true },
        { from: "Ignition", to: "Ignition", text: "save a copy in localStorage" },
        { from: "Ignition", to: "App", text: "config + data", reply: true },
      ],
    },
    {
      type: "steps",
      title: "The data rules of fetchData (the same as the offline chapter, one level lower)",
      items: [
        "**A saved copy younger than `maxAgeMs` is used with no network call.** The copy is `{ data, cachedAt }` in `localStorage`, under the app's `cacheKey`.",
        "**Otherwise it fetches the URL,** giving up after `timeoutMs` (10 seconds by default) through an `AbortController`, so a dead connection cannot freeze the app.",
        "**On success it saves the new copy** and returns it.",
        "**On any failure it returns the last saved copy, however old,** and only if nothing was ever saved, the `fallbackData`. It never throws, so an app needs no `try/catch`.",
      ],
    },
    {
      type: "list",
      items: [
        "**Why a separate package:** four apps would otherwise each repeat the handshake, the cache and the timeout, and drift apart. One tested copy fixes a bug once. Ignition has its own **Jest tests** (cache, config, fetch, host config, and the whole `init`), unlike the apps.",
        "**Design rules:** plain functions and closures (no classes), the browser only, and \"fail soft\": a failed call falls back to older data instead of an empty screen.",
        "**Version:** the package version and the exported `VERSION` are bumped together, and each app logs which Ignition it runs on.",
        "**What Ignition does not do:** it does not save the app bundle or the pictures (the player does, chapter 6), it does not draw, and the lifecycle functions are **not fed by the player yet** (see the issues).",
      ],
    },

    { type: "h4", text: "Why it is built this way" },
    {
      type: "table",
      head: ["Choice", "The reason", "What it costs"],
      rows: [
        ["Apps as separate projects in an iframe", "A new app needs no change to the player; an app's bug stays in its frame; each app is released alone", "A message protocol to keep, and a heavier page per app"],
        ["One `index.html` per app (single file)", "One download, one thing to save for offline, no paths to fix after unzipping", "No sharing of code between apps at run time, so every bundle carries its own Vue"],
        ["GitHub Releases as the host", "Free, versioned and tied to the build pipeline", "No CORS, so a proxy is needed; the project depends on GitHub's availability"],
        ["Build once and promote the same zip", "What was tested is what ships", "A staging and a prod tag to manage"],
        ["Ignition as a package", "One tested place for the handshake, data and fallback", "A change in it must be released in every app"],
        ["The player proxies feeds and bundles", "Works around CORS and keeps feed parsing out of the apps", "Public routes on the server (see the issues)"],
      ],
    },

    { type: "h4", text: "Questions you will have, answered" },
    {
      type: "list",
      items: [
        "**Why an iframe, not a React component?** The apps use Vue and are made by separate builds. An iframe lets any technology run, and keeps its CSS and JavaScript away from the player.",
        "**How does the app know its size?** It sizes itself in container units against its own box, so the player only has to make the frame full screen.",
        "**What does `apiBase` do?** The player adds the CastWise server's address to the settings, so an app that needs the server (the RSS app) can call it without a setting of its own.",
        "**Where does the app's cache live?** In the same `localStorage` as the player, because the frame shares its origin (see the note above). Ignition keys it by the app's `cacheKey`.",
        "**What if the app's bundle cannot be downloaded?** The player uses the copy it saved earlier; if there is none, the item cannot start and is skipped (chapters 6 and 8).",
        "**Do apps get the `play` and `pause` events?** Not now. The hidden preloading and the settings being sent only when the app becomes active do part of that job.",
      ],
    },

    { type: "h4", text: "What you can learn from this chapter (the basics of each idea)" },
    {
      type: "list",
      items: [
        "**Same-origin policy and CORS:** a page may read responses only from its own origin (scheme, host and port) unless the other server allows it with CORS headers. A browser enforces this; a server calling a server is not affected, which is why the proxy works.",
        "**`postMessage`:** the safe way for windows of different origins to talk. Always check `event.origin` or `event.source`, and give a **target origin**, not `\"*\"`. A **`MessageChannel`** gives two ends of a private channel after a first handshake.",
        "**iframes and `sandbox`:** every flag opens a permission. `allow-scripts` plus `allow-same-origin` on same-origin content removes the isolation. Real isolation means a **different origin** (another domain) and no `allow-same-origin`.",
        "**Plugin and micro-frontend architectures:** ways to add features without changing the host: iframes, web components, module federation, and server-composed pages. Each trades isolation, speed and effort.",
        "**SSRF:** a server fetching a user-supplied address can be turned against its own network (cloud metadata, internal admin pages). Defences: allow-lists, refusing private addresses, **pinning** the resolved address against DNS rebinding, limits on redirects, size and time.",
        "**Supply-chain security:** your app runs code you did not just write. Pin versions, verify a **hash or signature** of what you download (like Subresource Integrity), and protect the release account (two-factor authentication).",
        "**Facade and adapter patterns:** a small interface that hides a messy or changing one. Ignition is a facade over `postMessage`, caching and timeouts.",
        "**Library versioning:** semantic versioning (major, minor, patch), a published package, and a tested contract between the library and its users.",
        "**Single-file builds:** inlining everything into one HTML file makes distribution simple, at the cost of caching and shared code.",
      ],
    },

    { type: "h4", text: "Issues I can find in the apps and Ignition (state them only if you are asked)" },
    {
      type: "list",
      items: [
        "**The iframe has no real isolation.** `sandbox=\"allow-scripts allow-same-origin\"` with `srcDoc` means an app runs with the player's origin: it can read the screen's token and saved manifest from `localStorage`, and in the owner's **preview** it runs inside a signed-in page. If a release were replaced (a stolen GitHub account, a bad dependency), that code would run on every screen and in every owner's session. Nothing verifies a bundle (no hash, no signature).",
        "**The allow-list is loose:** any repository and any tag of the one account pass the pattern. A mistaken or malicious release anywhere in that account can be loaded.",
        "**`/apps/fetch-bundle` and `/apps/fetch-feed` are public** (no sign-in, `cors()` open to every site) and have no rate limit. Anyone can use the server to download that account's releases or to fetch public feeds, using the free host's bandwidth.",
        "**Messages use `\"*\"` as the target, and Ignition accepts a `DFM_CONFIG` from any sender.** `watchHostConfig` checks only the message type, not `event.source` or `event.origin`. The player side does check the source.",
        "**The lifecycle functions are never triggered.** Ignition offers `onPlay`, `onPause`, `onMute`, `onUnmute` and `onTimeout`, but the player sends no such message. An app cannot stop its timers when it is hidden, and a hidden preloaded app keeps running on a weak TV.",
        "**The message protocol is not versioned.** A change to the player's messages or to Ignition can break every app at once, and an app cannot ask which player it is in.",
        "**Stale data has no flag.** After a failed fetch an app shows old weather or news with no sign that it is old; `fetchData` has no retry or backoff either.",
        "**The cache lives in the shared `localStorage`** with no size limit, and keys are chosen by each app, so two apps can collide.",
        "**Boilerplate is copied between apps** (`ignition.d.ts`, the legacy shims, the PostCSS plugin, the CI files), so the copies drift.",
        "**The apps have no automated tests;** only Ignition does.",
      ],
    },

    { type: "h4", text: "How I would improve it (this is the answer to \"what would you change?\")" },
    {
      type: "list",
      items: [
        "**Isolate the apps for real:** serve the bundles from a **separate domain** and use `sandbox=\"allow-scripts\"` without `allow-same-origin`. The frame then has an opaque origin and cannot touch the player's storage or cookies.",
        "**Make the host the data broker.** With that isolation, an app can no longer use `localStorage` or call APIs freely, so the player fetches and caches data for it and answers over the message channel. Ignition becomes a thin client of that broker, which is also what a true \"mediator\" would be.",
        "**Verify what is loaded:** store a SHA-256 of each bundle in the registry (or a signed manifest) and check it before use; tighten the allow-list to known repositories and tags.",
        "**Use a `MessageChannel` after the handshake,** a specific target origin, and checks of `event.source` on both sides; add a `protocol` number to every message.",
        "**Wire the lifecycle:** the player sends `play`, `pause` and `timeout` messages as items change, and Ignition calls the listeners, so apps stop work when hidden.",
        "**Protect the public routes:** require a screen token or a sign-in, rate-limit them, and send cache headers (`ETag`, `Cache-Control`) so bundles are not downloaded again and again.",
        "**Share the boilerplate** as a package or a template repository, and add component and contract tests (the player and Ignition agree on the messages).",
        "**Mark stale data** (a `stale: true` field and the age) so an app can show \"updated 2 hours ago\".",
      ],
    },

    { type: "h4", text: "Questions the interviewer may ask about the apps and Ignition, with answers of 5 to 7 lines" },
    { type: "h4", text: "1. What are the apps, and how are they built and released?" },
    {
      type: "say",
      text: "The apps are small widgets (clock, weather, RSS, announcements), each a separate Vue and TypeScript project built into one `index.html` with a single-file plugin and zipped. A push to master publishes a staging release on GitHub; a version tag copies the same zip to the prod release, with no rebuild. In a playlist an app is a content item whose settings are stored in a free-form field. The player fetches the zip through its own server, unzips it and shows it in an iframe.",
    },
    { type: "h4", text: "2. How do the player and an app communicate?" },
    {
      type: "say",
      text: "Through `postMessage` between the player page and the iframe. The app sends `APP_READY` when it is listening, and the player answers with `DFM_CONFIG`, the settings plus the server's address. In the preview the player sends the config again on every edit. The app tells the player when it is loading and when it shows something real, and lists the pictures it displays so they can be saved for offline. The player accepts a message only if it comes from its own iframe window.",
    },
    { type: "h4", text: "3. What is Ignition, and why a separate library?" },
    {
      type: "say",
      text: "Ignition is a small framework-free package that every app uses. It does the handshake with the player, fetches the app's data with a cache and a timeout, and offers lifecycle callbacks. It acts as a facade: the app calls `init()` and never deals with message names. Without it, four apps would each repeat the same code and drift apart. It has its own Jest tests, so one tested fix reaches all apps.",
    },
    { type: "h4", text: "4. How does an app get its data, and what if the network fails?" },
    {
      type: "say",
      text: "`fetchData` first uses a saved copy if it is younger than the allowed age, with no network call. Otherwise it fetches the URL with a 10-second limit and saves the result in `localStorage`. If the fetch fails for any reason, it returns the last saved copy, however old, and only if there is none, the fallback data. It never throws, so a screen with no internet still shows the last weather or news. The gap is that the app is not told the data is old.",
    },
    { type: "h4", text: "5. Why do you proxy bundles and feeds through your own server?" },
    {
      type: "say",
      text: "GitHub release downloads and most news feeds do not send CORS headers, so a browser cannot read them from another site. A server can fetch them, so the player asks my server. The bundle route allows only addresses that match my own account's release pattern, and the feed route resolves the host, refuses private addresses, pins the checked address, re-checks every redirect and limits size and time, to prevent SSRF. The routes are public and unlimited, which I would fix.",
    },
    { type: "h4", text: "6. Is it safe to run the apps inside an iframe?" },
    {
      type: "say",
      text: "Less than it looks. The frame has `allow-scripts` and `allow-same-origin` and its page comes from `srcDoc`, so it has the player's origin and can reach the player's storage and parent window. The sandbox therefore does not isolate it. What protects me is that the code comes only from my own GitHub account. For real isolation I would serve bundles from another domain, drop `allow-same-origin`, verify a hash of each bundle, and let the player fetch and cache data for the apps.",
    },
    { type: "h4", text: "7. How do you version and release the apps?" },
    {
      type: "say",
      text: "Each app has its own repository and version. A push to master builds and publishes a `staging` release; a `v*` tag runs a second workflow that copies that same zip to the `prod` release. The player picks the address for the environment from a registry and a build variable. Because the zip is promoted and not rebuilt, what I tested is what ships. The weakness is that nothing checks the file's hash and the message protocol has no version number.",
    },
    { type: "h4", text: "8. What would you improve?" },
    {
      type: "say",
      text: "First, real isolation: bundles on a separate domain, no `allow-same-origin`, and a hash check before loading. Second, make the player the data broker and move Ignition's fetching and caching behind a message channel. Third, version the protocol, check origins and use a `MessageChannel`. Fourth, send the `play` and `pause` events that Ignition already supports, so hidden apps stop working. Last, protect the public routes, share the boilerplate, mark stale data and add tests.",
    },

    { type: "h4", text: "Where the code is" },
    {
      type: "table",
      head: ["What", "Where"],
      rows: [
        ["The registry of apps and their addresses", "`client/src/apps/appsRegistry.json`, `client/src/apps/resolveAppUrl.js`"],
        ["Loading and unzipping a bundle, saving it for offline", "`client/src/apps/shared/playback/loadAppBundle.js`"],
        ["The app on a real screen (iframe, handshake, hidden preloading, log hook)", "`client/src/apps/shared/playback/AppRenderer.jsx`"],
        ["The app in the settings preview", "`client/src/apps/shared/preview/AppPreviewFrame.jsx`"],
        ["The settings screens and the shared hook", "`client/src/apps/appModals/`, `client/src/apps/shared/settings/useAppSettingsForm.js`"],
        ["The bundle proxy and the feed proxy", "`server/controllers/appBundleController.js`, `server/controllers/feedController.js`"],
        ["Ignition: handshake, data, cache, lifecycle", "The `ignition` project: `src/hostConfig.js`, `fetchData.js`, `cache.js`, `lifecycle.js`, `index.js` and its tests"],
        ["An app's own handshake code and shared conventions", "The `castwise-apps` projects: each app's `src/App.vue`, `ignition.d.ts` and the shared notes"],
      ],
    },
  ],
};
