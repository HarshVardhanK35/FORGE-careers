// System design and decisions, module 1: real time and data flow. Decisions 1 (MQTT and retained messages), 2 (the manifest composer),
// 5 (pairing with a short code) and 7 (expiry by the database). The facts come from the real code and from chapters 2, 3, 5 and 7 of
// "How CastWise works"; the numbers at 100 times the size are back-of-envelope estimates and say so.

import { decisionLesson } from "./designHelpers";

const G1 = "1. Real time and data flow";

export const DECISION_1 = decisionLesson({
  id: "d1-mqtt",
  group: G1,
  level: "core",
  short: "Decision 1: MQTT",
  heading: "Decision 1: how a screen receives changes (MQTT with retained messages)",
  problem: [
    "When the owner publishes a playlist, the screen must change **at once**. A screen that connects late, or restarts, must still get the **current** playlist. And the screens are small devices on bad networks that come and go.",
  ],
  options: [
    ["Polling: the screen asks the server every few seconds", "Simplest, no extra service, works on every old browser", "Wasteful: 50 screens asking every 5 seconds is about 864,000 requests a day, nearly all \"nothing new\", and a change can be up to 5 seconds late"],
    ["A WebSocket server inside the app", "Instant, no extra service", "You must build reconnection, one channel per screen and the \"last message\" memory yourself, and your server must hold a connection for every screen"],
    ["A publish and subscribe broker (MQTT), one topic per screen", "Topics, retained messages, delivery levels and keepalive already exist; a hosted broker is free", "One more service to run, a protocol to learn, and a login to protect"],
  ],
  choice: [
    "**MQTT** through a hosted broker (EMQX Cloud). The server publishes the manifest to `devices/<id>/manifest` as a **retained** message, so the broker keeps the last one and hands it to any screen that subscribes later.",
    "Orders (take over, release, refresh, pull logs) go on `devices/<id>/control` and are **not** retained, because an old order must never run again.",
    "Each screen sends a **heartbeat** every 10 seconds on `devices/<id>/heartbeat`. The server subscribes with a wildcard (`devices/+/heartbeat`) and marks a screen offline after 20 seconds of silence.",
    "The server connects over `mqtts` (TLS on TCP); the player page connects over `wss` (MQTT inside a WebSocket), because a browser cannot open a raw TCP connection (chapter 5).",
  ],
  tradeoffs: [
    "A broker is one more thing that can fail, and the free plan has limits (about 1 GB of traffic and 1 million session minutes a month, which covers roughly 23 screens that are online all month).",
    "The broker login is shared and sits in the browser build, so its safety depends on the broker's access rules.",
    "The default delivery level (QoS 0) can lose a message, so an order sent while a screen is away is never repeated.",
    "The retained manifest contains whole content documents, so every subscriber can read them.",
  ],
  scale: [
    "**Connections:** 10,000 screens means 10,000 permanent connections. The free plan cannot hold that, so you need a paid, clustered broker.",
    "**Heartbeats:** 10,000 screens at one heartbeat every 10 seconds is **about 1,000 messages a second**. If each one is a database write (as it is today), that is about 1,000 writes a second, which is the first thing that hurts. Keep \"last seen\" in memory or a cache and write to the database rarely, or use MQTT's **Last Will** and a retained status message so the broker itself announces a screen that vanished.",
    "**The listener:** one server process subscribed to every heartbeat becomes a bottleneck. MQTT 5 **shared subscriptions** let several server instances split that work.",
    "**Security:** one login for all screens must become **per-screen credentials or short-lived tokens** with access rules that allow only a screen's own topics.",
    "**Reliability of orders:** use QoS 1 for control messages and an acknowledgement from the screen for take over.",
  ],
  asked: [
    "\"How do your screens get updates in real time?\"",
    "\"Why MQTT and not WebSockets or polling?\"",
    "\"What happens if the screen is offline when you publish?\"",
    "\"How would you scale the real-time part to ten thousand screens?\"",
  ],
  strong: [
    "State the need in one sentence: push, with late joiners, on unreliable networks.",
    "Name the three options with one honest line each, including polling.",
    "Give two reasons for MQTT: one topic per screen, and retained messages for a screen that reconnects.",
    "State the cost: a broker to run and a login to protect.",
    "Say what breaks at scale (heartbeat writes, connections) and the fix.",
  ],
  traps: [
    "\"MQTT is faster than WebSockets.\" In the browser, MQTT runs **inside** a WebSocket. They are different layers, not rivals.",
    "Claiming exactly-once delivery. The app mostly uses QoS 0, at most once.",
    "Forgetting that a retained message is what makes late joiners work. That is the heart of the decision.",
    "Saying the broker is secure without being able to say who can publish to which topic.",
  ],
  followUps: [
    [
      "What is a retained message?",
      "A message that the broker keeps as the **last** one of a topic and gives at once to every new subscriber. A screen that reconnects, or starts late, receives the current playlist without waiting for the next change. I do not retain the heartbeat, because a new subscriber would see the last heartbeat of a dead screen and think it was alive.",
    ],
    [
      "What delivery level did you use and why?",
      "Mostly QoS 0, at most once, for the manifest, the orders and the heartbeat, because the manifest is retained and repeated on every reconnect, and the heartbeat is repeated every 10 seconds anyway. The status report and the pull-logs answers use QoS 1, because they should arrive. The weak point is that a lost order is never repeated.",
    ],
    [
      "What happens if the broker goes down?",
      "The screens keep playing the playlist they saved, and the server cannot push anything. Both sides reconnect when the broker returns, and the retained manifest is delivered again. That is why offline playback exists.",
    ],
    [
      "How would you handle ten thousand screens?",
      "I would move to a clustered broker, stop writing every heartbeat to the database (keep last-seen in memory or use the Last Will and a retained status), split the heartbeat listener with shared subscriptions, and give each screen its own credentials limited to its own topics.",
    ],
  ],
  say: "Screens are small devices that come and go. MQTT gives me one topic per screen and retained messages, so a screen that reconnects gets the latest playlist at once without me building that. The cost is a broker to run and a login to protect, and at ten thousand screens the first thing to break would be the heartbeat writes.",
});

export const DECISION_2 = decisionLesson({
  id: "d2-manifest",
  group: G1,
  level: "core",
  short: "Decision 2: Manifest composer",
  heading: "Decision 2: the manifest composer (the server decides what a screen may play)",
  problem: [
    "A screen needs **one clear answer** to \"what may I play, and when?\". The data is spread over playlists, content items, assignments and time windows in several collections.",
  ],
  options: [
    ["The player fetches playlists and content and works it out itself", "The server stays simple", "The player needs many requests, knows the database's shape, needs a sign-in, and cannot work offline from one saved answer"],
    ["The server builds one JSON document for each screen (a manifest)", "The player stays simple; the join logic is in one place; one document can be saved for offline", "The server does more work on every change; the document can grow large"],
    ["A flexible query language (GraphQL) for the player", "The player asks for exactly the fields it needs", "A new technology and a new server layer, for one reader"],
  ],
  choice: [
    "`buildManifestForDevice` reads **all** the assignments of a screen, fills in each playlist and its content items (a nested populate), **leaves out the skipped slots**, and returns `{ deviceId, deviceName, generatedAt, playlists: [ ... ] }`.",
    "It is built and published (retained) after every change that touches the screen: a new, changed or deleted assignment, an edited playlist (for each screen that uses it), a screen connecting, and a refresh.",
    "**The screen decides by its own clock** which assignment is active (`begin <= now <= end`), so it keeps switching on time with no internet.",
  ],
  tradeoffs: [
    "The server rebuilds and republishes on every change. A playlist used by many screens makes many builds.",
    "The manifest contains **whole content documents** (owner id, every field), more than a screen needs.",
    "The screen trusts its own clock; a wrong clock means a wrong playlist.",
    "Rules such as \"no overlap\" live in the browser, not in the composer.",
  ],
  scale: [
    "**Fan-out:** a playlist shown on 1,000 screens means 1,000 builds and 1,000 publishes when it is edited. Build the playlist part once, keep a small wrapper for each screen, and push through a queue so a burst does not block the API.",
    "**Size:** send only the fields a screen needs, and a **version number**, so a screen ignores an older message.",
    "**Skip unchanged work:** compare a hash of the new manifest with the last one and publish only if it changed.",
    "**Clock:** put the server's time in the manifest so a screen can correct its offset.",
    "**Validation:** move the date and overlap rules into the server, in one transactional publish call.",
  ],
  asked: [
    "\"What is a manifest and why do you need it?\"",
    "\"Why not let the player query the API itself?\"",
    "\"Who decides what plays right now, the server or the screen?\"",
    "\"What happens when someone edits a playlist that is already playing?\"",
  ],
  strong: [
    "Define the manifest as a read model made for one reader, the screen.",
    "Say why: one answer, one place for the join logic, and one file that can be saved for offline.",
    "Say who decides: the screen, by its own clock, so offline switching works.",
    "State the cost: rebuilds on every change, and a manifest that is bigger than needed.",
    "Say how it scales: build once, send less, send versions.",
  ],
  traps: [
    "Saying the server tells the screen \"play now\" and \"stop now\". It does not; the screen compares the time windows with its own clock.",
    "Forgetting the offline reason. It is the strongest argument.",
    "Not knowing what is in the manifest. Be ready to name the fields.",
  ],
  followUps: [
    [
      "Who decides what plays now?",
      "The screen. The server sends everything that may play and when, and the screen picks the assignment whose window covers its own time. That is why a screen with no internet still changes playlist on time. The risk is a wrong clock, which I would fix by sending the server's time.",
    ],
    [
      "What happens when a playlist is edited?",
      "The server finds every assignment that uses it, collects the distinct screens, and builds and pushes a new manifest for each. The screen compares it with the old one and ignores it if it is the same. For the same assignment, it stays on the item it shows.",
    ],
    [
      "Is it safe to send the same manifest twice?",
      "Yes. It is idempotent: the screen compares it with the one it has and does nothing if they are equal. That matters because the broker hands over the retained manifest on every reconnect.",
    ],
    [
      "What would you change in it?",
      "Send only the fields a screen needs, add a version and the server's time, and validate dates and overlaps on the server. Today the manifest carries whole content documents and the rules are in the browser.",
    ],
  ],
  say: "The player only plays a manifest. All the joining logic lives in one server function, so there is one place to fix a bug, and the same manifest can be saved and played offline. The cost is that the server rebuilds it on every change, and at scale I would build the shared part once and send only what each screen needs.",
});

export const DECISION_5 = decisionLesson({
  id: "d5-pairing",
  group: G1,
  level: "core",
  short: "Decision 5: Pairing code",
  heading: "Decision 5: pairing a screen with a short code",
  problem: [
    "A TV has **no keyboard** and nobody is signed in on it, yet it must end up belonging to **one account**. Typing an email and a password with a remote is slow and unsafe on a shared screen.",
  ],
  options: [
    ["Sign in on the TV", "No new mechanism", "A remote is a poor keyboard, and a shared TV should not hold a user session"],
    ["Show a QR code that the owner scans", "Fast for the owner; no typing", "Needs a phone with a camera and an app or page that reads it; the TV browser must draw it"],
    ["Show a short code that the owner types in the dashboard", "Works with any browser and any device; very simple", "The owner needs a second device; a short code is a shared secret for a while"],
  ],
  choice: [
    "The TV asks the server for an **8-character code** (32 symbols without confusing letters, about 1.1 trillion possibilities), valid **15 minutes**, rate-limited to **20 an hour** per address, and removed by a TTL index.",
    "The owner claims it while signed in. That **creates the screen** (limit 3 per account) and marks the code claimed. **No screen exists before the claim**, so abandoned codes cost nothing.",
    "The TV polls the status every 2 seconds and, once claimed, receives the screen's **token** and saves it in its browser (chapter 3).",
  ],
  tradeoffs: [
    "The code is a shared secret for 15 minutes, and the status route hands the token to anyone who holds a claimed code, and has no rate limit.",
    "The code comes from `Math.random`, and the claim is not atomic, so two claims at once could make two screens.",
    "Polling is simple but constant, and the countdown uses the TV's own clock.",
  ],
  scale: [
    "**Polling load:** pairing is rare, so polling is fine. If many screens were paired together (an installation day), use **backoff** or Server-Sent Events.",
    "**Shared addresses:** a hotel or an office with many TVs shares the limit of 20 codes an hour. Key the limit by something finer, or raise it for known sites.",
    "**Stronger design:** the **device authorization flow** (RFC 8628): a short code to type and a separate long secret for the TV to poll with, so guessing the status route is impossible.",
    "**Atomic claim:** `findOneAndUpdate` with the pending status in the filter, so only one request wins.",
  ],
  asked: [
    "\"How does a TV get signed in?\"",
    "\"How is the code made, and is it secure?\"",
    "\"What if two people claim the same code at once?\"",
    "\"Would you use a QR code instead?\"",
  ],
  strong: [
    "State the constraint: no keyboard, no session on a shared TV.",
    "Name the options (sign in, QR, code) with one line each.",
    "Describe the flow: code, claim while signed in, the TV learns its token.",
    "Say how abuse is limited: expiry, rate limit, 3-screen cap, the screen created only on claim.",
    "Name the known weaknesses and the fix (a long polling secret, an atomic claim).",
  ],
  traps: [
    "Calling the code a password. It only says \"this TV and this signed-in owner meet here\".",
    "Not knowing about the OAuth device flow, which is the standard answer.",
    "Hiding the weak points. Say them with their fixes.",
  ],
  followUps: [
    [
      "Why 8 characters from 32 symbols?",
      "32 symbols without confusing characters (no 0, O, 1 or I) so that people can read it from a screen. Thirty-two to the power of eight is about 1.1 trillion, which is plenty for a code that lives 15 minutes and is rate-limited. The generator should be `crypto.randomInt`, not `Math.random`.",
    ],
    [
      "What if two owners claim at once?",
      "In the current code both could pass the pending check and create two screens. The fix is an atomic update, `findOneAndUpdate` with the status pending in the filter, so only the request that gets the document continues.",
    ],
    [
      "Why not a QR code?",
      "A QR code needs the TV to draw it and a phone that scans it, and it carries the same code anyway. It is a good addition for the owner's convenience, but typing the code works on any device, so I started there.",
    ],
    [
      "What is the standard way to do this?",
      "The OAuth 2.0 device authorization grant, RFC 8628, used by smart-TV apps: a short user code to type, and a separate secret device code that the TV polls with. My design is a simple version that uses one code for both.",
    ],
  ],
  say: "The owner is the one who signs in; the TV only proves it saw the code. No screen exists until the owner claims it, so abandoned codes cost nothing. The weak points are that one code does both jobs and the claim is not atomic, and I know the standard fix, the device flow.",
});

export const DECISION_7 = decisionLesson({
  id: "d7-ttl",
  group: G1,
  level: "deeper",
  short: "Decision 7: TTL expiry",
  heading: "Decision 7: expiry handled by the database (TTL indexes)",
  problem: [
    "Old assignments and unclaimed pairing codes must **disappear** without anybody writing a clean-up job.",
  ],
  options: [
    ["A scheduled job that deletes old records", "Full control, can archive first", "Another thing to write, run and keep alive, especially on a server that sleeps"],
    ["Delete when read", "No job", "Records that nobody reads stay for ever"],
    ["A MongoDB TTL index on a date field", "One line in the schema; the database does it", "Not exact in time, deletes the whole document, and you lose the history"],
  ],
  choice: [
    "`PairingCode.expiresAt` has a TTL of 0 seconds: the code is deleted when its time comes (15 minutes after it was made).",
    "`Assignment.endDT` has a TTL of 86,400 seconds: an assignment is deleted **one day after it ended**.",
    "The code still checks `expiresAt` itself when a code is claimed, because the deletion can be late.",
  ],
  tradeoffs: [
    "MongoDB's TTL task runs about **once a minute**, so a document can outlive its time slightly. Never rely on it for correctness.",
    "It deletes the **whole document**. A TTL on the user's verification date also deletes an account that is not verified within 24 hours, a surprising side effect (chapter 2).",
    "**No history:** an ended assignment is gone a day later, so there is no record of what played (\"proof of play\").",
  ],
  scale: [
    "**Delete load:** many documents expiring together cause a burst of deletes. The cost is small at this size and worth watching at a large one.",
    "**History:** if advertisers or customers need proof of play, copy the assignment to a log or an archive collection before it expires.",
    "**Other stores:** for short-lived data with very high volume (sessions, rate limits), a store built for expiry such as Redis fits better.",
  ],
  asked: [
    "\"How do you clean up old data?\"",
    "\"What is a TTL index and what is its catch?\"",
    "\"Would you use it for sessions?\"",
  ],
  strong: [
    "Say the need: boring clean-up with no job to maintain.",
    "Name the alternatives (a job, delete on read).",
    "Say how the TTL index works, and its two limits: about a minute late, and the whole document.",
    "Say that the code still checks the time itself.",
    "Mention history and what you would keep.",
  ],
  traps: [
    "Saying the TTL is exact. It is not.",
    "Not knowing that it removes the whole document.",
    "Using TTL for data that you may need later without saying where it would be kept.",
  ],
  followUps: [
    [
      "What does a TTL index do?",
      "It is an index on a date field with a number of seconds. A background task in MongoDB finds documents whose date plus those seconds has passed and deletes them. It runs about once a minute, so deletion is late, not exact.",
    ],
    [
      "What is the catch?",
      "It deletes the whole document, it is not exact, and it leaves no history. So I still check the expiry in code, and I would archive anything I might need later.",
    ],
    [
      "Would you use it for sessions?",
      "Yes, with care: the session document can expire by itself. For a very busy system I would use a store made for expiry, such as Redis.",
    ],
  ],
  say: "Let the database do the boring clean-up, but never trust it for correctness: the sweep is about a minute late, and it removes the whole document, so I check expiry in code and archive what I might need.",
});
