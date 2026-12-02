// How CastWise works, chapter 6: offline playback and service workers. Written from the real code (client: public/player-sw.js,
// offline/registerOffline, mediaCache, downloadManager, playlistItems, savedManifest, storageMode, forgetScreen; components/screens/
// playbackRules, DevicePlayback, PlaybackLayers; hooks/useScreenConnection). The general parts are standard web knowledge.

import type { CastwiseSection } from "./types";

export const HOW_OFFLINE: CastwiseSection = {
  id: "offline",
  heading: "6. Offline playback: how a screen keeps playing with no internet, and what a service worker is",
  short: "6. Offline and service workers",
  blocks: [
    {
      type: "p",
      text: "A TV in a shop or a hall will lose its internet sometimes: a router restarts, the Wi-Fi drops, a power cut ends. A sign that goes black is a failure, so CastWise screens are built **offline first**: the page, the pictures and the videos are saved on the TV, and the screen keeps playing from what it saved. The tool that makes this possible is the **service worker**, so this chapter teaches it from the basics and then shows exactly how CastWise uses it.",
    },

    { type: "h4", text: "What a service worker is" },
    {
      type: "p",
      text: "A **service worker** is a JavaScript file that the browser runs in the background, separate from the page. Once registered, it sits **between the page and the network**: every request the page makes goes through it first, and it decides what to answer. It can answer from the network, from a saved copy, or with something it makes up. That one idea is the basis of offline web apps, and of **PWAs** (progressive web apps).",
    },
    {
      type: "graph",
      label: "A service worker stands between the page and the network",
      width: 360,
      height: 220,
      nodes: [
        { id: "page", label: "The page", sub: "asks for files", x: 180, y: 36, w: 130 },
        { id: "sw", label: "Service worker", sub: "decides the answer", x: 180, y: 118, w: 130 },
        { id: "cache", label: "Saved copies", sub: "the Cache API", x: 76, y: 192, w: 110 },
        { id: "net", label: "The network", sub: "the internet", x: 284, y: 192, w: 110 },
      ],
      edges: [
        { from: "page", to: "sw", label: "every request" },
        { from: "sw", to: "cache", label: "saved?", lx: 100, ly: 156 },
        { from: "sw", to: "net", label: "or fetch", lx: 262, ly: 156 },
      ],
    },
    {
      type: "list",
      items: [
        "**It has no access to the page.** It runs in its own thread with no `window` and no DOM. It talks to pages by `postMessage` (CastWise sends log lines this way).",
        "**It is not always running.** The browser starts it when there is an event (a request, a message) and stops it when idle. So its variables are not safe storage: anything it must remember goes into a cache or a database.",
        "**It needs a secure context:** `https://` (or `localhost`). A service worker can read every request, so the browser will not allow one over a plain connection.",
        "**Its scope is the folder it is served from.** A worker at `/player-sw.js` can control the whole site, so CastWise serves it from the root, and registers it with `scope: \"/\"`.",
        "**It works with the Cache API,** a store of request and response pairs (`caches.open(name)`, `cache.put(request, response)`, `cache.match(request)`). It holds big files, unlike `localStorage`.",
      ],
    },
    {
      type: "steps",
      title: "The life of a service worker (the lifecycle)",
      items: [
        "**Register:** the page calls `navigator.serviceWorker.register(\"/player-sw.js\")`. CastWise does this in `registerOffline.js` on the `/screens` and `/player/<token>` pages only.",
        "**Install:** the browser downloads the file and fires `install`. A worker usually saves the files it needs here. CastWise's worker just announces itself and calls `skipWaiting()`.",
        "**Waiting:** normally a new version waits until every page that uses the old version is closed. `skipWaiting()` skips the wait.",
        "**Activate:** the `activate` event is the time to clean up. CastWise deletes every cache that starts with `cw-` and is not one of the three it still uses, then calls `clients.claim()` so the worker controls the page that is already open, with no reload.",
        "**Fetch:** from now on the `fetch` event fires for every request of the pages it controls, and `event.respondWith(...)` supplies the answer.",
        "**Update:** the browser compares the worker file with the installed one whenever the page opens (and at least once a day). If a single byte differs, it installs the new version and the cycle repeats.",
      ],
    },

    { type: "h4", text: "The caching strategies, and what CastWise chooses for each request" },
    {
      type: "p",
      text: "A **strategy** is the rule for choosing between the network and the saved copy. The common ones are: **cache first** (the saved copy, the network only if there is none), **network first** (the network, the saved copy only if it fails), **stale while revalidate** (the saved copy at once, and refresh it from the network for next time), **network only** and **cache only**. CastWise uses a different one for each kind of request, for a reason.",
    },
    {
      type: "table",
      head: ["Request", "Strategy", "Why"],
      rows: [
        ["The player page (`/screens`, `/player/<token>`)", "Network first, but it gives up after **4 seconds** and uses the saved copy", "A new deploy should show, but a slow connection must not leave the TV waiting; a copy of the page is saved under `/__shell` on every success"],
        ["Built files (`/assets/...`)", "Cache first", "Their names contain a hash of their content, so a saved file can never be out of date"],
        ["Images", "Saved copy first, the network for anything that was not saved", "The player decided which images to save; a saved one is always right and instant"],
        ["Video and audio", "**Network first**, the saved copy only when the network fails (with range support)", "A `<video>` that started from the network cannot be switched to another source half way; it would freeze with a read error"],
        ["Google Fonts used by the apps", "Stale while revalidate", "Show the saved font at once, refresh it when online"],
        ["Anything that is not a GET", "Not touched", "Only reads can be answered from a copy"],
      ],
    },
    {
      type: "p",
      text: "**Range requests.** A video player does not ask for a whole file; it asks for slices (`Range: bytes=0-999999`) so it can start quickly and jump around. The server answers `206 Partial Content` with a `Content-Range` header. When the worker serves a video from the saved copy, it must do the same: `rangeResponse()` cuts the saved file to the asked bytes and answers 206, so that playing and seeking work offline.",
    },

    { type: "h4", text: "The storage: three places, three jobs" },
    {
      type: "table",
      head: ["Place", "What CastWise keeps there", "Good for", "Limits"],
      rows: [
        ["Cache API, `cw-shell-v1`", "The player page and its `/assets` files", "Whole responses, offline start", "Shares the site's storage quota"],
        ["Cache API, `cw-media-v1`", "The saved pictures, videos and app bundles, each under its exact web address", "Big files", "Quota: a TV browser may allow very little (80 MB was measured on one)"],
        ["Cache API, `cw-fonts-v1`", "Google Fonts used by the apps", "Small files", "Same quota"],
        ["`localStorage`", "The last manifest, the playing playlist, the screen token, small flags", "Small text, simple to read", "Usually about 5 MB; it holds only strings"],
        ["IndexedDB", "Not used", "Large structured data", "Needs more code"],
      ],
    },

    { type: "h4", text: "What the screen saves, and how" },
    {
      type: "steps",
      title: "From a new manifest to files on the TV (downloadManager.js)",
      items: [
        "A manifest arrives and the playing playlist is known. `downloadItems()` lists the files it needs: a **screen-sized copy** of each image (1920 px wide, not the original), each video, each app's bundle, and the pictures named inside an app's settings.",
        "`syncDownloads()` first **deletes every saved file that the playing playlist does not use**, so the storage never grows without end.",
        "It checks which files are already saved and queues the others, **smallest first** (so an app and the small images are ready before a big video).",
        "It downloads up to **3 small files in parallel**. A file over **5 MB** downloads **alone**.",
        "Before a file is stored, `hasRoom()` checks the space: the file size times 1.1 plus a margin of 10 percent of the quota (at most 50 MB) must be free. If not, the file is skipped with a log line.",
        "A file is saved **only when it arrived whole** (`res.blob()` either gives the full file or fails), so a dropped connection never leaves half a file.",
        "A failed file is tried again after **60 seconds**, up to **5 tries**. If the server refuses the download twice while the browser is online (no permission for downloads from another site), the address is left alone.",
        "On a **low-storage** TV (a quota under 300 MB), videos are asked for at **480p** from Cloudinary, so far more of a playlist fits. A browser that cannot play MP4 gets a **WebM** copy.",
        "The page also asks the browser to **keep** the files when space runs low (`navigator.storage.persist()`), but it never waits for the answer, because a TV browser never answered it and blocked every download.",
      ],
    },

    { type: "h4", text: "What plays when the internet is gone" },
    {
      type: "steps",
      title: "The rules of offline playback (playbackRules.js and DevicePlayback)",
      items: [
        "The page notices the loss: the browser's `offline` event, or the MQTT link closing. It logs it once, and the OFFLINE strip appears a minute later and then for 10 seconds every minute.",
        "**It keeps playing the playlist that was playing**, not the next one, and **only until that playlist's own end time**.",
        "An item plays offline **only if its file was saved**. Anything else is skipped. If only one item can play, it repeats (the log says so).",
        "A saved **video** is read from the saved copy into memory (up to 30 MB) and played from a blob address, because a TV's video player asks for the file itself and never goes through the service worker. An item that cannot load or play is skipped and remembered until the connection changes.",
        "After the end time, the screen shows \"nothing scheduled\" until the connection returns.",
        "When it comes back online, the page marks itself online, shows a green ONLINE strip once, and the manifest is re-checked; the downloads start again for any missing file.",
      ],
    },
    {
      type: "lifelines",
      label: "A TV page that is reloaded with no internet",
      actors: ["TV page", "Service worker", "Saved copies"],
      steps: [
        { from: "TV page", to: "Service worker", text: "open /player/<token>" },
        { from: "Service worker", to: "Service worker", text: "network fails or takes 4 s" },
        { from: "Service worker", to: "Saved copies", text: "the saved page" },
        { from: "Saved copies", to: "Service worker", text: "the page", reply: true },
        { from: "Service worker", to: "TV page", text: "the page opens", reply: true },
        { from: "TV page", to: "TV page", text: "reads the saved manifest" },
        { from: "TV page", to: "TV page", text: "plays the saved items only" },
      ],
    },
    {
      type: "list",
      items: [
        "**The last manifest and the playing playlist** are saved in `localStorage` (`cw.manifest.<token>`, `cw.playing.<token>`), so a screen that restarts with no internet still knows what to play.",
        "**Offline reload works only on a production build** (or staging), where the service worker is registered with the built files. It does not work on the Vite dev server.",
        "**Unpairing erases it all:** `forgetScreen()` removes the saved manifest and the whole media cache, so a screen that moves to a new owner holds nothing from the old one.",
        "**The service worker writes a log:** it posts short lines to the page (`CW_LOG`), which end up in the screen's log and in \"Pull logs\" (a later chapter).",
      ],
    },

    { type: "h4", text: "Why it is built this way" },
    {
      type: "table",
      head: ["Choice", "The reason", "What it costs"],
      rows: [
        ["Save only the playing playlist", "TV browsers have little space; old files must go", "Offline, the next playlist is not ready until it has been played once online"],
        ["Screen-sized images, 480p on small TVs", "A multi-MB original wastes space and download time", "A small loss of quality"],
        ["Smallest files first, whole files only", "The screen becomes useful quickly, and nothing half-saved ever plays", "A big video that keeps failing may never be saved"],
        ["Network-first for video", "A stream cannot change source in the middle", "On a slow but not dead network, a video may stall instead of using its saved copy"],
        ["A service worker, not only the browser's HTTP cache", "The HTTP cache can be cleared at any time and offers no control, no range answers and no clean-up", "More code and a lifecycle to understand"],
        ["`skipWaiting` and `clients.claim`", "A new version takes control at once, with no reload", "A new worker can take over a page that is already playing"],
      ],
    },

    { type: "h4", text: "Questions you will have, answered" },
    {
      type: "list",
      items: [
        "**Why not store the videos in `localStorage`?** It holds only strings, it is small (about 5 MB), and it blocks the page while it reads. The Cache API is made for big binary files.",
        "**What happens on the very first visit?** The worker is registered and installed, but it may not control the page until the next load, so the first session is online only. The files are downloaded during it.",
        "**What if the saved copy is old?** Built files are never old (their names change with their content). A playlist's files follow the manifest: when it changes, the sync saves the new files and deletes the others.",
        "**Does the service worker work on an old TV browser?** Not always. Where it is missing, the log says that saved files cannot be served and that the page will not open without internet.",
        "**Is the saved data private?** It sits in the TV's browser storage for that site and is not sent anywhere. Unpairing deletes it.",
        "**Who decides what to save?** The page. The worker only serves what the page saved (\"the page decides WHAT to save; the worker only serves it\").",
      ],
    },

    { type: "h4", text: "What you can learn from this chapter (the basics of each idea)" },
    {
      type: "list",
      items: [
        "**Offline first and progressive web apps:** design for no connection as the normal case and treat the network as an upgrade. A PWA adds a web app manifest (name, icons), a service worker and HTTPS, so a site can be installed and work offline.",
        "**Caching strategies:** cache first, network first, stale while revalidate. Knowing when each fits is the core skill. **Workbox** is Google's library that packages these strategies.",
        "**The browser's own caches:** the **HTTP cache** (controlled by headers such as `Cache-Control`, `ETag`) is automatic; the **Cache API** is manual and scriptable. They are different things.",
        "**Storage in the browser:** `localStorage` and `sessionStorage` (small, strings, synchronous), **IndexedDB** (large, structured, asynchronous), **Cache API** (responses). They all share a quota, can be cleared by the browser under pressure, and `navigator.storage.estimate()` and `persist()` are the tools to ask about it.",
        "**HTTP range requests:** `206 Partial Content`, `Content-Range`, `Accept-Ranges`. They explain how video seeking and resumable downloads work.",
        "**Blobs and object URLs:** a `Blob` is a file-like object in memory; `URL.createObjectURL(blob)` makes an address that a `<video>` can play.",
        "**Cache busting:** putting a hash in a file name (`index-4f2a9c.js`) so that a changed file has a new address and an unchanged one is cached for ever. Build tools like Vite do this.",
        "**Other service worker features, not used here:** push notifications, background sync (retry a request when online again), and the Background Fetch API for large downloads.",
        "**Testing offline:** browser developer tools can switch the network off, and Playwright can run a test with `context.setOffline(true)`.",
      ],
    },

    { type: "h4", text: "Issues I can find in the CastWise offline playback (state them only if you are asked)" },
    {
      type: "list",
      items: [
        "**The saved manifest lives in `localStorage`,** which is small and holds the whole manifest with every content document. If it is full, the write fails silently (the code catches the error) and the screen cannot restart offline.",
        "**Only the playing playlist's files are kept.** The next scheduled playlist is not downloaded in advance, so when the playing one ends offline, the screen shows \"nothing scheduled\" even if the next one was assigned.",
        "**Video is network first with no timeout.** On a connection that is slow but not dead, the video can stall instead of falling back to the saved copy (the page has a 4-second limit, the video has none).",
        "**`persist()` gets no answer on a TV,** so the browser may delete the saved files under storage pressure without notice, and an offline-only screen loses them.",
        "**Saved files are matched by the exact address.** If the address changes (a different Cloudinary transformation, the 480p switch, a WebM copy), the saved file no longer matches and the item is skipped offline until it is downloaded again.",
        "**The space check is an estimate.** It depends on the browser's quota figure, which some TV browsers report badly.",
        "**A large video that fails starts again from zero.** There is no resume (a ranged download could continue where it stopped).",
        "**`skipWaiting` and `clients.claim` let a new worker take over a playing page at once,** so a bug in a new worker reaches every screen immediately.",
        "**The page cache holds one copy (`/__shell`),** and a TV browser without service worker support cannot open the page offline at all.",
        "**The service worker, the downloads and the offline rules have no automated tests;** they were tested by hand on real TVs.",
      ],
    },

    { type: "h4", text: "How I would improve it (this is the answer to \"what would you change?\")" },
    {
      type: "list",
      items: [
        "**Move the saved manifest to IndexedDB** (large, structured) and keep only a small flag in `localStorage`.",
        "**Pre-download the next playlist** that the manifest schedules, and keep its files until its window ends, so changeovers also work offline.",
        "**Add a timeout to video:** use the network if the first bytes arrive within a few seconds, otherwise the saved copy; or prefer the saved copy whenever it exists.",
        "**Make downloads resumable** with range requests, and verify each saved file by size or a hash that the server provides.",
        "**Use Workbox** for the strategies and versioned caches, and an update flow that waits until the screen is idle (or the playlist boundary) before a new worker takes over.",
        "**Show the owner what is saved:** the status report already sends the browser, the quota and the saved files; add \"3 of 5 items ready for offline\" to the Player page.",
        "**Add end-to-end tests** with Playwright using `setOffline(true)` and a fake clock, for the reload, the end-time rule and the skipped items.",
      ],
    },

    { type: "h4", text: "Questions the interviewer may ask about offline playback, with answers of 5 to 7 lines" },
    { type: "h4", text: "1. What is a service worker, and how does it work?" },
    {
      type: "say",
      text: "A service worker is a script that the browser runs in the background, separate from the page, with no access to the DOM. Once registered over HTTPS, it sits between the page and the network and receives a `fetch` event for every request of the pages it controls. It can answer from the network, from the Cache API, or with its own response. It has a lifecycle of install, waiting, activate and fetch, and the browser updates it when its file changes. I use one in CastWise so that a TV keeps playing without internet.",
    },
    { type: "h4", text: "2. How does your app keep playing when the internet is lost?" },
    {
      type: "say",
      text: "While online, the page downloads the files of the playing playlist into the Cache API and keeps the last manifest in `localStorage`. When the connection drops, the screen keeps playing the playlist that was playing, until that playlist's end time, and plays only the items whose files were saved. Saved videos are read from the cache and played from memory. If the page is reloaded offline, the service worker serves the saved page, and the page reads the saved manifest. When the connection returns, it resumes and fills in any missing files.",
    },
    { type: "h4", text: "3. Which caching strategies did you use and why?" },
    {
      type: "say",
      text: "It depends on the request. The page itself is network first with a 4-second limit, so a deploy shows but a slow network does not block it. Built files are cache first, because their names change with their content. Images are served from the saved copy first. Videos are network first, because a video that started from the network cannot switch source in the middle without freezing. Fonts use stale while revalidate. Each rule follows what that file needs.",
    },
    { type: "h4", text: "4. How do videos play and seek offline?" },
    {
      type: "say",
      text: "A video element asks for byte ranges, not the whole file, and expects `206 Partial Content` with a `Content-Range` header. When the worker serves a saved video, it reads the saved file, cuts the asked range with `blob.slice` and answers 206, so that playing and seeking work. On TV browsers, the video player does not go through the service worker at all, so the page reads the saved file from the cache, copies it into memory (up to 30 MB) and plays it from a blob address. A file that cannot play is skipped.",
    },
    { type: "h4", text: "5. How do you handle the limited storage of a TV?" },
    {
      type: "say",
      text: "I keep only the files of the playing playlist and delete the rest each time the manifest changes. Images are saved at screen size, not the original. Before each download, the code checks the quota with `navigator.storage.estimate()` and keeps a margin of 10 percent, at most 50 MB. A TV with a quota under 300 MB switches to low-storage mode, where videos are saved at 480p. Files are saved whole or not at all, and small files go first, so the screen becomes useful quickly.",
    },
    { type: "h4", text: "6. What happens when you deploy a new version?" },
    {
      type: "say",
      text: "The built files have a hash in their names, so a new deploy creates new files and the old ones stop being used. The page, when it can reach the network, fetches the new page, and the worker saves it; the code also removes saved files from an older deploy. The browser checks the service worker file on each page open, and a changed file installs a new worker, which takes over at once because of `skipWaiting` and `clients.claim`, and deletes old caches in `activate`. The risk is that a bad worker reaches every screen immediately.",
    },
    { type: "h4", text: "7. Why a service worker and the Cache API, and not localStorage, IndexedDB or the HTTP cache?" },
    {
      type: "say",
      text: "`localStorage` holds only strings, is about 5 MB and is synchronous, so it cannot hold videos. The HTTP cache is automatic and can be cleared by the browser at any time, and it gives me no control. The Cache API stores real responses of any size, and a service worker lets me decide how each request is answered, including range requests. IndexedDB would also work for big data, but I would then have to build the serving of files myself. I do keep the small manifest in `localStorage`, and I would move it to IndexedDB.",
    },
    { type: "h4", text: "8. What would you improve in the offline playback?" },
    {
      type: "say",
      text: "First, I would download the next scheduled playlist in advance, because today a changeover offline shows nothing. Second, I would move the saved manifest from `localStorage` to IndexedDB, since `localStorage` is small and fails silently. Third, I would add a timeout to video playback, make downloads resumable and verify saved files by size or hash. Fourth, I would use Workbox and an update flow that waits for a quiet moment. Last, I would add Playwright tests that switch the network off.",
    },

    { type: "h4", text: "Where the code is" },
    {
      type: "table",
      head: ["What", "File"],
      rows: [
        ["The service worker (page, assets, media, fonts, range answers)", "`client/public/player-sw.js`"],
        ["Registering it and saving the player page", "`client/src/offline/registerOffline.js`"],
        ["The saved files (Cache API), the space check, `persist`", "`client/src/offline/mediaCache.js`"],
        ["Downloading: queue, parallel, retries, deleting what is not used", "`client/src/offline/downloadManager.js`"],
        ["What to save for a playlist, WebM and 480p addresses", "`client/src/offline/playlistItems.js`"],
        ["The saved manifest and the playing playlist", "`client/src/offline/savedManifest.js`"],
        ["Low-storage mode and the storage report", "`client/src/offline/storageMode.js`, `storageReport.js`"],
        ["Erasing everything when unpaired", "`client/src/offline/forgetScreen.js`"],
        ["Which item plays when offline", "`client/src/components/screens/playbackRules.js`, `DevicePlayback.jsx`, `PlaybackLayers.jsx`"],
        ["Going offline and online, the strips", "`client/src/hooks/useScreenConnection.js`"],
      ],
    },
  ],
};
