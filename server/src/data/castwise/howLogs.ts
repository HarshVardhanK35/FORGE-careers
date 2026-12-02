// How CastWise works, chapter 8: the screen's log and "Pull logs". Written from the real code (client: utils/screenLog/screenLog,
// screenSnapshot, screenLogPull, zip; utils/screens/brokerClient; hooks/usePlaybackLog, useScreenConnection, useScreenSlots;
// components/screens/playbackLog, PullLogsModal).

import type { CastwiseSection } from "./types";

export const HOW_LOGS: CastwiseSection = {
  id: "logs",
  heading: "8. Logs and \"Pull logs\": seeing what a screen did, when you cannot see the screen",
  short: "8. Pull logs",
  blocks: [
    {
      type: "p",
      text: "A TV on a wall in another city cannot be debugged with the browser's developer tools. When something goes wrong (a video that stops, a screen that shows the wrong playlist), the owner needs to know **what the screen did and why**. CastWise solves this in two parts: every screen writes a **log** of its own life, and the owner can press **Pull logs** to fetch that log, plus a snapshot of the TV's browser, as a `.zip` file. This chapter explains both, and the ideas behind them (observability).",
    },

    { type: "h4", text: "The log on the screen" },
    {
      type: "p",
      text: "Every important thing the player does is written as one line with a time, a level and an **area** in square brackets: `2026-11-09 21:40:12.345 WARN  [offline] Could not save https://... : HTTP 404. Try 2 of 5`. The lines say **what** happened and **why**, in plain English with real numbers (\"skipped because the file is not saved\"), so that a person can read them with no code in front of them.",
    },
    {
      type: "table",
      head: ["Area", "What it records"],
      rows: [
        ["`play`", "Which playlist plays and why, each item shown, \"nothing to play\", a refresh"],
        ["`connect`", "The connection to the server: connect accepted or refused, going offline and online, reconnects"],
        ["`manifest`", "A new manifest arrived, or the same one again"],
        ["`offline`", "Downloads, saved files, skipped files, the storage check, low-storage mode"],
        ["`sw`", "What the service worker served (it sends its lines to the page)"],
        ["`pairing`", "The state of the pairing page, the code, the remembered screen"],
        ["`control`, `logs`", "Control messages received, and pull-logs requests answered"],
        ["`network`, `page`", "The browser's online and offline events, the page becoming hidden or visible, a restart"],
        ["`image`, `app`", "Pictures that failed to load, and what the apps (in their frames) printed"],
      ],
    },
    {
      type: "steps",
      title: "How the log is kept (screenLog.js)",
      items: [
        "`logEvent(area, message, details)` adds a line. `logWarn` and `logError` are the same with a louder level.",
        "**It also records the console.** On the player pages, `installScreenLog()` replaces `console.log`, `console.warn` and `console.error` with versions that write to the log and then call the original, so even a library's messages are caught. This trick is called **monkey patching**.",
        "**It records the crashes nobody caught:** a `window` `error` event (an uncaught exception) and an `unhandledrejection` event (a promise that failed with nobody to catch it).",
        "**It is a ring buffer:** it keeps only the **last 60 minutes**, at most about **2 MB**. When it is full, the oldest lines go first. A line is cut after 1,500 characters.",
        "**The same line again is counted, not repeated:** `(x37, last at 21:41:03)`.",
        "**A copy survives a restart:** about 4 seconds after a new line, and at once when the page is hidden or closed (`pagehide`), the newest **1 MB** is written to `localStorage`. When the page starts again, it reads that copy back, so a reload or a power cut loses only the last few seconds.",
        "**Secrets are removed on the way in** (`redact`): a screen token in an address like `/player/<token>` becomes `/player/…ab12cd`, and a query value for `token`, `key`, `password`, `secret` or `auth` becomes `…`.",
      ],
    },

    { type: "h4", text: "Pull logs: how the owner gets the log" },
    {
      type: "lifelines",
      label: "Pull logs, from the owner's button to the zip file",
      actors: ["Owner's app", "Broker", "TV screen"],
      steps: [
        { from: "Owner's app", to: "Broker", text: "listen: logs/<requestId>" },
        { from: "Owner's app", to: "Broker", text: "control: pullLogs" },
        { from: "Broker", to: "TV screen", text: "the order arrives", reply: true },
        { from: "TV screen", to: "TV screen", text: "snapshot + log text" },
        { from: "TV screen", to: "Broker", text: "the answer, in parts" },
        { from: "Broker", to: "Owner's app", text: "the parts arrive", reply: true },
        { from: "Owner's app", to: "Owner's app", text: "joins the parts, makes a zip" },
      ],
    },
    {
      type: "steps",
      title: "The same, step by step",
      items: [
        "The owner opens the screen's \"⋯\" menu and chooses Pull logs; a window asks for confirmation (`PullLogsModal`).",
        "The owner's page makes a **request id** (8 random characters) and opens its own short connection to the MQTT broker, with the same address and login that the screens use (`connectBroker`).",
        "It **subscribes first** to `devices/<id>/logs/<requestId>` (QoS 1) and only then publishes `{ action: \"pullLogs\", requestId }` to `devices/<id>/control`. Subscribing first means the answer cannot arrive before anyone is listening.",
        "The TV page, which listens on the control topic all the time (chapter 5), receives the order and calls `answerPullLogs`.",
        "It builds the **snapshot** (see below), reads the whole log text and makes one JSON text of both.",
        "It cuts that text into pieces of **150,000 characters** and publishes each piece to the answer topic as `{ requestId, part, parts, data }` with **QoS 1**, waiting for the broker to confirm each piece before it sends the next. One MQTT message may not be bigger than about 1 MB, so a 2 MB log goes in about 14 messages.",
        "The owner's page collects the pieces by their `part` number. When it has all `parts`, it joins them, parses the JSON and closes the connection. If nothing complete arrives in **25 seconds**, it gives up with \"The screen didn't answer. Is it online?\".",
        "`downloadLogsZip` writes the result into a file called `castwise-logs-<screen>-<date>-<time>.zip` that holds `logs.txt` and `snapshot.json`, and starts the download.",
      ],
    },
    {
      type: "p",
      text: "This is a **request and response over publish and subscribe**. MQTT has no \"reply\" built in (version 5 adds a response topic and correlation data), so the page invents it: a **unique topic for each request** and a **request id** that ties the answer to the question.",
    },

    { type: "h4", text: "The snapshot: what the TV's browser can tell you" },
    {
      type: "table",
      head: ["Part", "What it holds", "Why it helps"],
      rows: [
        ["`browser`", "Name, version, Chromium version, Tizen or webOS, the full user agent", "Tells you which old engine you are dealing with"],
        ["`features`", "Whether the browser has service workers, the Cache API, IndexedDB, container units, `aspect-ratio`, `color-mix`, subgrid, and whether it plays MP4 and WebM", "Explains layout or video problems on one TV model"],
        ["`storage`, `savedFiles`", "Quota and use in MB, whether storage is kept, and the list of saved files", "Shows why a file was not saved"],
        ["`serviceWorker`", "Whether the worker controls the page and its state", "Shows why offline did not work"],
        ["`network`, `display`, `hardware`", "Online flag, connection type, screen size, pixel ratio, CPU cores, memory", "Hardware limits"],
        ["`deviceClockISO`, `timeZone`", "The TV's own clock and zone", "Reveals a wrong clock (chapter 7)"],
        ["`player`", "The playlist, the item and the saved files as the player sees them right now", "The state at the moment of the pull"],
      ],
    },
    {
      type: "p",
      text: "Each part of the snapshot is wrapped in a `safe` call, so one thing the browser cannot answer (a TV that has no `navigator.storage`) shows as \"unavailable\" and never stops the rest.",
    },
    {
      type: "p",
      text: "**The zip file is written by hand.** `zip.js` builds a `.zip` with no library: for each file it writes a local header (name, size and a **CRC-32** checksum), the bytes (stored without compression), and at the end a central directory that lists every file and an end record. That is the whole format for a simple zip, and it keeps the app free of a dependency for a task that needs two small text files.",
    },

    { type: "h4", text: "How to read a pulled log (a practical guide)" },
    {
      type: "list",
      items: [
        "**Start with the level:** search for `ERROR` and then `WARN`. Most problems have a line there.",
        "**Follow one area:** read all `[offline]` lines for a download problem, `[connect]` for a connection problem, `[play]` for \"why this item and not that\".",
        "**Read the times:** they come from the TV's clock. A gap of seconds before a failure tells you where the time went. Compare with `deviceClockISO` in the snapshot.",
        "**Open the snapshot next:** check `features` for what this browser lacks, `storage` for free space, and `savedFiles` for what is really saved.",
        "**Look at the counts:** `(x120, last at ...)` means the same thing happened 120 times, which is often the real bug (a retry loop).",
        "**The log starts at \"Page started\":** the line says how many lines were restored from before a reload.",
      ],
    },

    { type: "h4", text: "Why it is built this way" },
    {
      type: "table",
      head: ["Choice", "The reason", "What it costs"],
      rows: [
        ["Pull on demand, not a logging service", "No account, no cost, no log data leaves the screen unless the owner asks; it fits a free project", "The log must still exist when the owner pulls it, and nobody is told about an error that happens at night"],
        ["Plain-English lines with the reason and the numbers", "A person can read a log without the code, and a bug is found in minutes", "Longer lines; not easy for a machine to search"],
        ["A ring buffer of 60 minutes and 2 MB", "A TV has little memory and storage; the newest lines are the useful ones", "An old incident is gone"],
        ["A copy in `localStorage` every few seconds", "A crash or power cut does not erase the story", "Writing up to 1 MB each time; a few lines can still be lost"],
        ["The answer in parts over MQTT", "The channel already exists and needs no new server route", "Message size limits, a total timeout, and no resend of a missing part"],
        ["A hand-made zip", "No dependency, little code", "No compression"],
      ],
    },

    { type: "h4", text: "Questions you will have, answered" },
    {
      type: "list",
      items: [
        "**Does Pull logs work for an offline screen?** No. The order travels over MQTT, so the TV must be connected to the broker. The log on the TV stays and can be pulled once it is back.",
        "**Can the owner read other users' logs?** The Pull logs button appears only for the owner's own screens. But see the issues: the order does not go through the server, so the real protection is only the secrecy of the screen's id.",
        "**What if the TV restarts while a pull is running?** The pieces stop, the owner's page times out after 25 seconds and shows an error. A new try works.",
        "**What does `client.end(true)` do?** It closes the owner page's temporary broker connection at once, without waiting for pending messages.",
        "**Why not send the whole log in one message?** The broker limits one message to about 1 MB, and a weak TV would need to build and hold one huge string.",
        "**Why are timestamps in the TV's local time?** They are produced from the device clock (`new Date()`), which is also why a wrong TV clock makes a confusing log.",
      ],
    },

    { type: "h4", text: "What you can learn from this chapter (the basics of each idea)" },
    {
      type: "list",
      items: [
        "**Observability:** knowing what a system is doing from the outside. Its three pillars are **logs** (events with details), **metrics** (numbers over time, such as errors per minute) and **traces** (the path of one request through many services).",
        "**Log levels:** `debug`, `info`, `warn`, `error`. A level lets you keep the loud lines and silence the rest. **Structured logging** writes each line as JSON (`{ level, area, time, message, ...fields }`) so tools can filter and count.",
        "**Where logs go in real systems:** push them to a service (Sentry for errors, Datadog, Grafana Loki, the ELK stack), or pull them on demand as here. Push gives history and alerts; pull gives privacy and no cost.",
        "**Error monitoring in the browser:** `window.onerror` and the `unhandledrejection` event catch what no `try/catch` caught; React adds **error boundaries** for render errors. Tools like Sentry do the same and send the result to a dashboard.",
        "**Ring buffers:** a fixed-size store that overwrites its oldest data. Used in aircraft recorders, kernel logs and browsers' developer consoles.",
        "**Monkey patching:** replacing a built-in function at run time (here `console.log`). Powerful, but it affects everything and can hide bugs, so it is done once and with care.",
        "**PII and redaction:** logs can hold personal or secret data (tokens, emails). Remove or mask it **before** it is written, and prefer an allow-list over a deny-list.",
        "**Chunking and reassembly:** when a channel limits the message size, cut the data into numbered parts and join them on the other side. It is the same idea as TCP segments and HTTP chunked transfer.",
        "**Correlation ids:** a unique id that ties a request to its answer, or all the log lines of one operation to each other. Also called request id or trace id.",
        "**File formats:** a zip is a header per file, the data, and a central directory at the end; CRC-32 is a checksum that detects damage. A `Blob` plus `URL.createObjectURL` is how a browser creates a file download from memory.",
      ],
    },

    { type: "h4", text: "Issues I can find in the logging and Pull logs (state them only if you are asked)" },
    {
      type: "list",
      items: [
        "**The owner's page publishes the order straight to the broker, not through the server.** The server never checks that the screen belongs to the signed-in user, and there is no limit on how often it is asked. Take over, by contrast, goes through the server (chapter 4). The only protection is that the broker login and the screen's database id must be known.",
        "**The broker login is in the front-end build** (chapter 5), so whoever reads the build can connect, send `pullLogs` to any screen whose id they know, and read the answer. The answer topic uses a request id from `Math.random`, and a client with wide access could subscribe to `devices/+/logs/+` and read every answer.",
        "**The log can hold business or personal details:** the names of playlists and items, file addresses, the browser's user agent and time zone, and the lines the apps print (a feed's address or a city). The redaction covers only screen tokens in paths and a few query names.",
        "**The answer has no resend.** The order is not retained, so a TV that misses it never answers; the parts are not numbered for resend, so a lost part makes the whole pull fail after the 25-second wait; a slow TV with a 2 MB log may not finish in time.",
        "**There is no history.** The log keeps only the last 60 minutes, and a night-time failure is gone by morning. Nobody is told that an error happened; the owner has to think of pulling the log.",
        "**Writing a 1 MB log to `localStorage` every few seconds is heavy for a weak TV:** turning the array into a string on the main thread can cause a visible stutter, and a crash within the 4-second delay loses lines.",
        "**The log uses the TV's clock,** which may be wrong, and the lines of different screens cannot be lined up.",
        "**Console monkey patching** changes every library's output path in production, and a bug inside the patch would break all logging.",
        "**There are no automated tests** for the log trimming, the redaction, the chunking or the zip writer.",
      ],
    },

    { type: "h4", text: "How I would improve it (this is the answer to \"what would you change?\")" },
    {
      type: "list",
      items: [
        "**Send the order through the server:** `POST /devices/:id/logs/request` with the sign-in check, an owner check and a rate limit; the server makes the request id with `crypto.randomUUID()` and publishes the order.",
        "**Send the answer over HTTPS, not MQTT:** the TV `POST`s the log to the server with its screen token and the request id, the server keeps it briefly (a TTL index of an hour) and the owner downloads it with an authenticated `GET`. That removes the message-size limit, the 25-second guess, and the broker's exposure.",
        "**Compress before sending** with the browser's `CompressionStream('gzip')`, which cuts a text log to a fraction.",
        "**Write the log as structured lines (JSON)** with `level`, `area`, `time` and fields, and mask values by an **allow-list** of what may be logged.",
        "**Keep the buffer in IndexedDB** with smaller, append-only writes, instead of rewriting one big string in `localStorage`.",
        "**Report errors automatically:** send `error` lines (rate-limited and redacted) to the server or to a free error-monitoring plan, so the owner learns about a problem without asking.",
        "**Add the server time to every answer** to show the clock error of the TV, and tests for the buffer, the redaction, the chunking and the zip.",
      ],
    },

    { type: "h4", text: "Questions the interviewer may ask about logging and Pull logs, with answers of 5 to 7 lines" },
    { type: "h4", text: "1. Why did you build Pull logs, and not use a logging service?" },
    {
      type: "say",
      text: "The screens run on TVs in other places, and I cannot open their developer tools. A logging service would need an account, would cost money at scale, and would send every line of every screen out all the time. Pull logs keeps the log on the screen and fetches it only when the owner asks, so it is free and private. The price is that there is no history and no alert. For a larger system I would add automatic error reports to a monitoring service and keep pull for deep detail.",
    },
    { type: "h4", text: "2. How does it work from end to end?" },
    {
      type: "say",
      text: "The owner's page creates a request id, connects to the MQTT broker and subscribes to a topic for the answer. Then it publishes a `pullLogs` control message to the screen. The screen builds a snapshot of its browser and its state, adds the log text and sends it back in pieces on the answer topic. The owner's page joins the pieces by their numbers and builds a zip with `logs.txt` and `snapshot.json`. If no complete answer comes in 25 seconds, it reports that the screen did not answer.",
    },
    { type: "h4", text: "3. How do you send a large log over MQTT?" },
    {
      type: "say",
      text: "A broker limits one message to about 1 MB, so I cut the text into pieces of 150,000 characters. Each piece is a JSON object with the request id, its number, the total number of parts and the data. I publish each one with QoS 1 and wait for the confirmation before sending the next. The receiver stores each piece at its index, so a repeated piece does no harm, and joins them when all have arrived. The weakness is that a lost part is never asked for again.",
    },
    { type: "h4", text: "4. How do you stop the log from growing, and from being lost?" },
    {
      type: "say",
      text: "The log is a ring buffer: it keeps the last 60 minutes and about 2 MB, and the oldest lines go first. A repeated line is counted instead of stored again, and a line is cut at 1,500 characters. Because a crash or a power cut would erase memory, the newest 1 MB is saved to `localStorage` a few seconds after a change and when the page is hidden, and it is restored at the next start. So at most a few seconds are lost. A better store would be IndexedDB.",
    },
    { type: "h4", text: "5. How do you keep secrets out of the logs?" },
    {
      type: "say",
      text: "Every line passes through a `redact` function before it is stored. It turns a screen token in an address into only its last six characters and replaces the values of query parameters named token, key, password, secret or auth. The snapshot also redacts the list of saved files. This is a deny-list, so it catches only patterns I thought of. A stronger design is to log only allowed fields, and to avoid putting addresses and names in the log at all.",
    },
    { type: "h4", text: "6. How do you capture errors on a TV you cannot see?" },
    {
      type: "say",
      text: "I replace `console.log`, `console.warn` and `console.error` with versions that write to the log and then call the originals, so even library messages are kept. I also listen for the window `error` event and the `unhandledrejection` event, which catch exceptions and rejected promises that no code handled. Service worker and app-frame messages are forwarded to the page. Everything ends up in one timeline with areas and levels, which a person can read like a story.",
    },
    { type: "h4", text: "7. What are the security weaknesses of this feature?" },
    {
      type: "say",
      text: "The pull order goes from the owner's browser straight to the broker, not through my server, so the server never checks ownership and cannot rate-limit it. The broker login is in the front-end build, so anyone who finds it and a screen's id could request that screen's log and read the answer. The log can contain playlist names and addresses, and the redaction is a deny-list. I would move the request through the server with an owner check and send the log over HTTPS.",
    },
    { type: "h4", text: "8. What would you improve?" },
    {
      type: "say",
      text: "First, route the request through the server with an owner check and a rate limit, using a random id from `crypto`. Second, have the screen upload the compressed log over HTTPS to the server, which keeps it for an hour for the owner to download, so there is no message size limit or broker exposure. Third, write structured JSON lines with an allow-list of fields, stored in IndexedDB. Fourth, report errors automatically so nobody has to ask. Last, add tests for the buffer, the redaction, the chunking and the zip writer.",
    },

    { type: "h4", text: "Where the code is" },
    {
      type: "table",
      head: ["What", "File"],
      rows: [
        ["The log: lines, levels, ring buffer, saving, redaction, console and error capture", "`client/src/utils/screenLog/screenLog.js`"],
        ["The snapshot of the browser and the saved files", "`client/src/utils/screenLog/screenSnapshot.js`"],
        ["Pull logs: the screen's answer and the owner's request", "`client/src/utils/screenLog/screenLogPull.js`"],
        ["The zip writer", "`client/src/utils/screenLog/zip.js`"],
        ["The short connection to the broker", "`client/src/utils/screens/brokerClient.js`"],
        ["What the player writes about its own playback", "`client/src/hooks/usePlaybackLog.js`, `client/src/components/screens/playbackLog.js`"],
        ["Receiving the order on the screen", "`client/src/hooks/useScreenConnection.js`"],
        ["The button, the window and the download", "`client/src/hooks/useScreenSlots.js`, `client/src/components/screens/PullLogsModal.jsx`"],
      ],
    },
  ],
};
