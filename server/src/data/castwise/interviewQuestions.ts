// The 23 interview questions about CastWise. One list feeds two places: the notes pages (the model answer, what a strong answer
// contains, the follow-ups) and the typed questions (data/practice/castwiseInterview.ts), so the notes and the tests never disagree.

import type { PracticeLevel } from "../practice/types";

export interface InterviewQa {
  id: string;
  group: string; // "A. The project" and so on
  title: string;
  level: PracticeLevel;
  key: [string, string, string, string]; // what a strong answer contains (the marking points)
  spoken: string; // the answer to say aloud
  followUps: [string, string][]; // three follow-up questions with answers
  trap: string; // the most common mistake
}

export const QA_GROUPS = {
  A: "A. The project",
  B: "B. Real time and MQTT",
  C: "C. Authentication and security",
  D: "D. Data, server and client",
  E: "E. Quality, scale and honesty",
} as const;

export const INTERVIEW_QA: InterviewQa[] = [
  {
    id: "cw-int-tell-me",
    group: QA_GROUPS.A,
    title: "Tell me about CastWise",
    level: "basic",
    key: [
      "It is a free digital signage manager: a user uploads images and videos, builds playlists and small apps, and publishes them to screens.",
      "The flow is content, then playlist, then assignment, then screen, and a TV or any browser can be a screen after pairing with a short code.",
      "Screens update in real time over MQTT and keep playing offline.",
      "It is honest about the AI: the AI wrote the code from my instructions, and I designed, reviewed, tested and deployed it.",
    ],
    spoken:
      "CastWise is a free digital signage manager, live at castwise.site. A user uploads images and videos, builds playlists and small apps like weather or news, pairs a TV or any browser with a short code, and publishes a playlist to that screen for a time window. Screens update in real time over MQTT and keep playing offline. I designed the features and directed an AI assistant that wrote the code; I reviewed, tested and deployed it.",
    followUps: [
      ["Who is it for?", "Small businesses that need screens without special hardware: any browser can be a screen, so an old TV with a browser is enough."],
      ["What was the hardest part?", "Keeping screens correct in the real world: old TV browsers that render pages wrongly, and screens that lose the internet while playing."],
      ["Is it live?", "Yes. It runs on a staging and a production environment, and I release production with a version tag."],
    ],
    trap: "Listing technologies before saying what the product does.",
  },
  {
    id: "cw-int-role",
    group: QA_GROUPS.A,
    title: "What was your role and what did the AI do?",
    level: "basic",
    key: [
      "The product and every feature and limit were my decisions.",
      "The AI wrote the code from my instructions.",
      "I reviewed, ran and tested the code, and set up staging and production and released it.",
      "I rebuilt the main parts from a blank file myself, to be able to explain them without help.",
    ],
    spoken:
      "I decided what the product does and every feature and limit, and I wrote the instructions. The AI wrote the code. I reviewed, ran and tested what it produced, then set up staging and production and released it. To be sure I understand the core, I rebuilt the main parts from a blank file myself in a practice project, so I can explain them without help.",
    followUps: [
      ["Could you write it without AI?", "The core parts, yes: I rebuilt the sign-in, the access checks, the manifest and the broker connection myself. The AI made the whole product possible for one person in the time I had."],
      ["How do you review code the AI wrote?", "In seven steps: intent, read, run, edges, access, failure, explain. The access and failure steps found most of the real issues."],
      ["What would you never trust the AI with?", "Access checks and secrets. I check every route for who may call it and where each secret lives."],
    ],
    trap: "Saying \"I wrote the backend\", or hiding the AI. Both fail the next question.",
  },
  {
    id: "cw-int-why",
    group: QA_GROUPS.A,
    title: "Why did you build it, and who is it for?",
    level: "basic",
    key: [
      "It is a free tool for small businesses that need screens without special hardware.",
      "Any browser can be a screen, so an old TV is enough.",
      "I wanted to build a complete product end to end: client, server, real time, deployment.",
      "Building it taught me the hard parts: real time, offline playback and reviewing AI code.",
    ],
    spoken:
      "I wanted to build a complete product end to end, and digital signage has real engineering in it: real time updates, offline playback and old TV browsers. It is free and made for small businesses that need screens without special hardware, because any browser can be a screen. It taught me real time messaging, how to keep a screen playing without internet, and how to review code that an AI wrote.",
    followUps: [
      ["What did you learn most?", "How a real time system behaves when the network is unreliable, and how to review AI-written code with a method."],
      ["Would you build it the same way now?", "I would add automated tests for the ownership rules first, and give each screen its own broker credentials."],
      ["Who would use it first?", "A small shop or office with one to three screens, which is also the limit of the free account: three screens."],
    ],
    trap: "Naming a previous employer or making the origin of the project the story.",
  },
  {
    id: "cw-int-architecture",
    group: QA_GROUPS.A,
    title: "Walk me through the architecture",
    level: "basic",
    key: [
      "A React client talks to an Express server over REST with JWT.",
      "The server uses MongoDB through Mongoose, stores media in Cloudinary and publishes to a cloud MQTT broker.",
      "The player page subscribes to its own topic over a WebSocket and receives a ready-made manifest.",
      "A service worker saves the page and the files for offline play, and the small apps run in an iframe.",
    ],
    spoken:
      "A React client talks to an Express server over REST with JWT. The server uses MongoDB through Mongoose, stores media in Cloudinary and publishes to a cloud MQTT broker. The player page on a TV subscribes to its own topic over a WebSocket and receives a ready-made manifest. A service worker saves the page and the files so it works offline. The small apps are Vue widgets loaded in an iframe.",
    followUps: [
      ["Why is the manifest built on the server?", "So there is one place that joins content, playlists and skipped items, and the screen only plays what it receives. The same manifest can be saved for offline play."],
      ["Where is the state stored?", "Accounts, content, playlists, screens and assignments in MongoDB; files in Cloudinary; the last manifest on the broker as a retained message and on the screen itself."],
      ["What is outside your control?", "The broker, the database and the media service are hosted services, so their free plan limits are my limits."],
    ],
    trap: "Drawing every box without saying how one request travels through them.",
  },
  {
    id: "cw-int-publish",
    group: QA_GROUPS.B,
    title: "What happens between pressing Publish and the screen changing?",
    level: "intermediate",
    key: [
      "The server checks that the screen and the playlist belong to the user and saves the assignment.",
      "The manifest composer builds one document for the screen, without the skipped slots.",
      "The manifest is published retained on the screen's own topic.",
      "The screen saves it and plays the item whose time window covers the current time.",
    ],
    spoken:
      "The browser sends the assignment, and the server checks that the screen and the playlist both belong to the user, then saves it. The manifest composer builds one JSON document for that screen from its assignments and playlists, leaving out skipped items, and publishes it as a retained message on the screen's own topic. The screen, subscribed to that topic, saves the manifest and plays the item whose time window covers now, using its own clock.",
    followUps: [
      ["What if the screen is offline at that moment?", "The retained message waits on the broker, and the screen gets it when it reconnects. Meanwhile it plays what it saved."],
      ["What if the same manifest arrives twice?", "The screen compares it with the one it has and ignores an identical one, so a reconnect does not restart playback."],
      ["Who decides what plays?", "The screen, by its own clock. That is why it keeps working without the server."],
    ],
    trap: "Saying the server tells the screen to switch. The screen decides.",
  },
  {
    id: "cw-int-why-mqtt",
    group: QA_GROUPS.B,
    title: "Why MQTT and not polling or WebSockets?",
    level: "intermediate",
    key: [
      "Push is instant, while polling wastes requests and still has a delay.",
      "One topic per screen keeps the messages separate.",
      "Retained messages give a late or restarted screen the latest manifest, which a custom WebSocket server would need extra code for.",
      "The cost is running a broker and protecting its login.",
    ],
    spoken:
      "I needed the server to push a change to one specific screen at once. Polling wastes requests with many screens and always has a delay. A WebSocket server would mean writing rooms, reconnects and a memory of the last message myself. MQTT gives one topic per screen and retained messages, so a screen that starts late still gets the current playlist. The cost is that I have to run and protect a broker.",
    followUps: [
      ["When would polling be fine?", "With a few screens and updates that are not urgent, polling every minute is simpler and has no broker to protect."],
      ["What does the broker cost?", "A free cloud plan with limits, which is why staging and production share one broker with a topic prefix."],
      ["What is the weak point?", "The broker login sits in the browser build, so anyone can read it. Per-screen credentials and topic rules would fix it."],
    ],
    trap: "Saying MQTT is simply better. State what it costs.",
  },
  {
    id: "cw-int-retained",
    group: QA_GROUPS.B,
    title: "What is a retained message and why does it matter here?",
    level: "basic",
    key: [
      "The broker keeps the last message of a topic and gives it to every new subscriber.",
      "A screen that powers on later still gets the current playlist.",
      "Control messages such as refresh are not retained, so they are not replayed.",
      "A retained manifest is how the screen gets the latest state without asking the server.",
    ],
    spoken:
      "A retained message is the last message of a topic that the broker stores and hands to every new subscriber. In CastWise the manifest is retained, so a screen that was switched off and starts later still receives its current playlist at once. Control messages, like refresh, are not retained, because a screen that connects later must not replay an old command.",
    followUps: [
      ["How do you remove a retained message?", "Publish an empty retained message on the same topic."],
      ["Why is the refresh command not retained?", "Every new connection would replay it and the screen would refresh again and again."],
      ["Does it replace the screen's own copy?", "No. The screen also saves the manifest, so it plays even if the broker is unreachable."],
    ],
    trap: "Mixing it up with the session or with the database. It lives in the broker.",
  },
  {
    id: "cw-int-online",
    group: QA_GROUPS.B,
    title: "How do you know a screen is online?",
    level: "intermediate",
    key: [
      "The player publishes a heartbeat every 10 seconds.",
      "The server's listener marks it online and stores the last seen time.",
      "A checker running every 15 seconds marks a screen offline after 20 seconds without a heartbeat.",
      "The player also uses a 10-second MQTT keepalive.",
    ],
    spoken:
      "Every screen publishes a heartbeat every 10 seconds on its own topic. The server subscribes to all heartbeats, marks the screen online and stores the last seen time. A checker that runs every 15 seconds marks a screen offline when 20 seconds have passed without a heartbeat, which is two missed beats. The player also uses a 10-second MQTT keepalive for the connection itself.",
    followUps: [
      ["Why 10 and 20 seconds?", "Twenty seconds is two missed heartbeats, so one lost message does not flip the status."],
      ["What happens if the broker is down?", "Every screen looks offline, though they keep playing. The server cannot tell the difference."],
      ["What breaks at scale?", "At 10,000 screens it is about 1,000 database writes a second. I would keep last seen in memory and write in batches."],
    ],
    trap: "Forgetting to say that offline means \"no heartbeat\", not \"not playing\".",
  },
  {
    id: "cw-int-environments",
    group: QA_GROUPS.B,
    title: "How do you keep staging and production apart on one broker?",
    level: "intermediate",
    key: [
      "A topic prefix, stg/, is set on the server and on the client.",
      "Each environment has its own broker user.",
      "The prefixes must match on both sides, or the screen and the server do not meet.",
      "One broker is a shared point of failure, which I accepted because the free plan allows one deployment.",
    ],
    spoken:
      "The free cloud plan allows one broker, so staging and production share it. I separate them with a topic prefix: staging uses stg/ and production uses none, set as a variable on the server and on the client, and each environment has its own broker user. The two sides must use the same prefix. The cost is a shared point of failure, which I accepted for a free setup.",
    followUps: [
      ["What goes wrong with a wrong prefix?", "The server and the screen listen on different topics, so nothing arrives."],
      ["Why not a second broker?", "The free plan allows one deployment, and a paid one is outside the budget."],
      ["How would you do it properly?", "Separate brokers, or access rules per user that allow only that environment's topics."],
    ],
    trap: "Claiming the environments are fully isolated. They share a broker.",
  },
  {
    id: "cw-int-signin",
    group: QA_GROUPS.C,
    title: "How does sign-in work?",
    level: "basic",
    key: [
      "Login checks the password with bcrypt and returns a 30-minute access token that the client keeps in memory.",
      "A one-day refresh token is set in an httpOnly, sameSite strict cookie.",
      "On a 401 the client calls the refresh route once and repeats the request; on a reload it asks the refresh route first.",
      "Failed logins lock the account.",
    ],
    spoken:
      "Login checks the password with bcrypt and returns a 30-minute access token, which the client keeps in memory, and sets a one-day refresh token in an httpOnly, sameSite strict cookie. When a request gets a 401, the client calls the refresh route once and repeats the request. On a page reload it asks the refresh route first. After repeated failed logins the account is locked.",
    followUps: [
      ["Why is the access token so short?", "If it leaks, it is useful for 30 minutes only."],
      ["Is the refresh token rotated?", "No. It is not stored or rotated, so logout does not revoke it on the server. I would store a hash and rotate it on every use."],
      ["Why sameSite strict caused a problem?", "On staging the site and the API were different sites, so the cookie was not sent. I fixed it by serving the API through the frontend address."],
    ],
    trap: "Describing JWT in general and never saying where each token lives.",
  },
  {
    id: "cw-int-localstorage",
    group: QA_GROUPS.C,
    title: "Why not store the token in localStorage?",
    level: "basic",
    key: [
      "Any script on the page can read localStorage, so one XSS bug steals the token.",
      "A variable in memory and an httpOnly cookie are out of reach of injected scripts.",
      "The price is one refresh request after a reload.",
      "The cookie is sameSite strict, which also limits CSRF.",
    ],
    spoken:
      "Anything stored in localStorage can be read by any script on the page, so a single cross-site scripting bug would hand over the token. I keep the access token in a variable in memory and the refresh token in an httpOnly cookie, which scripts cannot read. The price is one extra refresh request after a reload, and the cookie is sameSite strict, which also limits cross-site request forgery.",
    followUps: [
      ["Is an httpOnly cookie perfect?", "No. A script can still make requests as the user while the page is open. It only cannot steal the token."],
      ["What about CSRF?", "sameSite strict stops the cookie being sent from another site."],
      ["What does a reload cost?", "One call to the refresh route to get a new access token before the page can load its data."],
    ],
    trap: "Saying cookies are always safer. State the trade-off.",
  },
  {
    id: "cw-int-tv-signin",
    group: QA_GROUPS.C,
    title: "How does a TV without a keyboard sign in?",
    level: "intermediate",
    key: [
      "The TV asks for an 8-character code, valid 15 minutes and rate limited to 20 an hour.",
      "The owner enters the code in the dashboard (claim, login needed, a limit of 3 screens).",
      "The TV polls the status and receives the screen's long random token.",
      "Later calls use that token and not the database id.",
    ],
    spoken:
      "The TV shows an 8-character pairing code that is valid for 15 minutes and rate limited. The owner types it in the dashboard, which needs a login, and claims it; each account can have 3 screens. Meanwhile the TV polls the status, and when the code is claimed it receives the screen's long random token. All later calls use that token instead of the database id.",
    followUps: [
      ["Why is the alphabet without look-alike letters?", "People read the code from a TV and type it on a phone, so letters like O and 0 are removed."],
      ["What is the weakness?", "The status route has no rate limit and returns the token to anyone with the code, and the code uses Math.random. I would use crypto.randomInt, a rate limit and return the token once."],
      ["Why do codes disappear?", "A TTL index removes expired codes by itself."],
    ],
    trap: "Forgetting that the TV itself has no user, only a token.",
  },
  {
    id: "cw-int-security-found",
    group: QA_GROUPS.C,
    title: "What security problems did you find in the code the AI wrote?",
    level: "hard",
    key: [
      "The MQTT broker credentials are in the public browser bundle.",
      "Mass assignment in the update routes, and no ownership check on the manifest route.",
      "The pairing status route gives the token to anyone with the code, and the code comes from Math.random.",
      "I know the fix for each: per-screen credentials, an allow-list of fields, an owner check, a rate limit and crypto.randomInt.",
    ],
    spoken:
      "I reviewed it as I would a colleague's code and found real issues. The broker credentials are in the public browser build. The update routes copy the whole request body, which is mass assignment, and the manifest route has no ownership check. The pairing status route returns the screen token to anyone with the code, and the code comes from Math.random. For each I know the fix: per-screen credentials with topic rules, an allow-list of fields, an owner check, a rate limit and crypto.randomInt.",
    followUps: [
      ["Which one is most serious?", "The missing ownership check, because it exposes another user's data with no attack at all."],
      ["How did you find them?", "By following the access step of my review: for every route I ask who may call it and whose data it touches."],
      ["Why are they still there?", "I listed them as the first fixes. Finding them is the review; fixing them is the next task."],
    ],
    trap: "Hiding the findings. Showing them is what proves the review.",
  },
  {
    id: "cw-int-ssrf",
    group: QA_GROUPS.C,
    title: "What does your RSS proxy protect against?",
    level: "hard",
    key: [
      "Server-side request forgery: a user could make the server call internal addresses.",
      "It allows only http and https, and refuses private, loopback and link-local addresses.",
      "It pins the resolved address for the request and checks every redirect again, with at most 5.",
      "It limits the size and the time of the response.",
    ],
    spoken:
      "The proxy fetches feeds for the news app, so without protection a user could make my server call internal services: that is server-side request forgery. It allows only http and https, resolves the host and refuses private, loopback and link-local addresses, and then makes the request to that resolved address so a second lookup cannot change it. It follows at most 5 redirects, checking each one again, and it limits the size and the time.",
    followUps: [
      ["Why pin the address?", "Otherwise a second DNS lookup could return a different, internal address after the check passed."],
      ["Why check every redirect?", "A public address can redirect to an internal one."],
      ["What else would you add?", "An allow-list of known feed hosts and a cache of the results."],
    ],
    trap: "Checking the name but not the address it resolves to.",
  },
  {
    id: "cw-int-data-model",
    group: QA_GROUPS.D,
    title: "Describe your data model",
    level: "basic",
    key: [
      "User, Content, Playlist, Device, Assignment, PairingCode and Feedback.",
      "A playlist holds ordered content ids plus skipped slots; an assignment joins a playlist, a screen and a time window.",
      "Ids are references, and secrets use select false.",
      "TTL indexes on Assignment endDT and PairingCode expiresAt remove old documents.",
    ],
    spoken:
      "There are seven models: User, Content, Playlist, Device, Assignment, PairingCode and Feedback. A playlist holds an ordered list of content ids and the positions that are skipped, and an assignment joins a playlist, a screen and a begin and end time. Relations are ids, not copies, and secrets are hidden with select false. Two TTL indexes, on the assignment end time and the pairing code expiry, remove old documents without a cleanup job.",
    followUps: [
      ["Why skipped slots and not skipped ids?", "A playlist can hold the same image up to 3 times, and I wanted to skip one copy. Positions say which copy."],
      ["Why a TTL index?", "MongoDB deletes the document by itself, with no cleanup job. It sweeps about once a minute, so the check in code stays."],
      ["Which indexes are missing?", "There are few indexes. Assignment by device is the first one I would add."],
    ],
    trap: "Reading out the field names without the relations.",
  },
  {
    id: "cw-int-ownership",
    group: QA_GROUPS.D,
    title: "How do you stop a user changing someone else's data?",
    level: "intermediate",
    key: [
      "The protect middleware proves who you are.",
      "Each controller loads the record and compares its owner with the user id, and answers 403 otherwise.",
      "A playlist may contain only the user's own content.",
      "I know the gaps: the manifest route and the update bodies, and how to fix them.",
    ],
    spoken:
      "Login only proves who you are, so every controller also loads the record and compares its owner with the user id from the token, answering 403 if they differ. A playlist can contain only the user's own content, and a user can publish only their own playlist to their own screen. I also found gaps in the code the AI wrote: the manifest route has no owner check, and the update routes copy the whole body. Both have a simple fix.",
    followUps: [
      ["401 or 403?", "401 means I do not know who you are; 403 means I know, and you may not do this."],
      ["How would you test it?", "Integration tests with two users: the second one tries to read and change the first one's screen and expects 403."],
      ["Where do you take userId from?", "Always from the token, never from the request body."],
    ],
    trap: "Saying the middleware handles it. It handles who you are, not what you own.",
  },
  {
    id: "cw-int-race",
    group: QA_GROUPS.D,
    title: "Tell me about a race condition you handled",
    level: "hard",
    key: [
      "Refresh screen is limited to once a minute.",
      "The server claims the minute with one conditional update, so two quick clicks cannot both pass.",
      "A read followed by a write would let both requests through.",
      "The database makes the check and the write one atomic step.",
    ],
    spoken:
      "The refresh screen button is limited to once a minute. If the server first read the last refresh time and then wrote a new one, two quick clicks could both read the old value and both pass. Instead the server claims the minute with a single conditional update that only matches when the last refresh is old enough. The database does the check and the write in one atomic step, so only one request wins.",
    followUps: [
      ["Why is a conditional update atomic?", "MongoDB applies one update to one document at a time, and the filter and the change happen together."],
      ["Where else could a race happen?", "The three-screen limit is a count and then a create, so two claims at the same moment could both pass. A unique rule or an atomic counter would fix it."],
      ["Would a lock in the app work?", "Not with more than one server instance, because each has its own memory."],
    ],
    trap: "Describing a race in general words without the exact step that was unsafe.",
  },
  {
    id: "cw-int-client",
    group: QA_GROUPS.D,
    title: "How is the React client organised?",
    level: "intermediate",
    key: [
      "Pages, hooks for state and actions, and small components.",
      "Context for authentication and toasts, and lazy-loaded routes with a fallback.",
      "A shared API client with a silent refresh, identical GETs sharing one request and a short list cache cleared by every change.",
      "The large hooks are the weak spot.",
    ],
    spoken:
      "The client has pages, hooks that hold state and actions, and small components. Context holds authentication and the toast messages, and routes are loaded lazily with a fallback. A shared API client adds the token, refreshes it once on a 401, shares identical GET requests in flight and keeps a 30-second list cache that every change clears. The weak spot is the very large hooks, which I would split.",
    followUps: [
      ["Why a cache of 30 seconds?", "Lists open often, and a short cache saves requests without showing old data for long, because every change clears it."],
      ["Why lazy routes?", "The first load stays small, and a screen page does not load the dashboard code."],
      ["What would you split first?", "The screen connection hook of about 250 lines: connection, heartbeat and offline logic in separate hooks."],
    ],
    trap: "Listing folders without saying why they are separate.",
  },
  {
    id: "cw-int-offline",
    group: QA_GROUPS.D,
    title: "How does offline playback work, and what are its limits?",
    level: "hard",
    key: [
      "A service worker saves the player page and the files of the playing playlist, smallest first, each file only when whole and after a space check.",
      "Offline it keeps playing the current playlist until its end time, never the next, and skips unsaved items.",
      "The browser decides the storage size, and a screen needs one online run first.",
      "I tuned it on a real TV by pulling its logs.",
    ],
    spoken:
      "A service worker saves the player page and the files of the playing playlist while online: smallest first, a file only when it is whole, and only after checking the space. Offline, the screen keeps playing the saved copy until the playlist's end time, never guesses the next playlist, and skips items that are not saved. The limits are that the browser decides the storage size and that a screen needs one online run first. I tuned it on a real TV by pulling its log.",
    followUps: [
      ["Why smallest first?", "More items become playable sooner, and a small storage quota is not wasted on one big file."],
      ["What if the quota is tiny?", "The safety margin is 10 percent of the quota and small TVs get a low-storage mode that asks for 480p video."],
      ["Why not play the next playlist offline?", "The screen cannot know it is correct without the server, so it prefers stopping to guessing."],
    ],
    trap: "Saying a service worker makes it work offline without saying what is saved and when.",
  },
  {
    id: "cw-int-testing",
    group: QA_GROUPS.E,
    title: "How did you test it?",
    level: "intermediate",
    key: [
      "Manual testing on staging with real screens and a device simulator.",
      "The Ignition library has Jest tests.",
      "The server and client have no automated tests, which I name as the main gap.",
      "I know how to add them: Jest, supertest and an in-memory MongoDB.",
    ],
    spoken:
      "I tested mostly by hand on staging with real screens and a device simulator, which found the old TV and offline problems. The Ignition library has Jest tests. The server and the client have no automated tests, and I name that as the main gap. I would add them with Jest, supertest and an in-memory MongoDB, starting with the ownership rules and the manifest composer.",
    followUps: [
      ["What would you test first?", "The ownership rules and the manifest composer, because they are pure logic with high risk."],
      ["Why no tests so far?", "I built fast with an AI and tested by hand on real devices. It was a trade-off I would now reverse."],
      ["How do you test the real TV behaviour?", "By hand, and by pulling the screen's log from the dashboard to see what it did."],
    ],
    trap: "Claiming tests that do not exist.",
  },
  {
    id: "cw-int-scale",
    group: QA_GROUPS.E,
    title: "How would you scale it to 10,000 screens?",
    level: "hard",
    key: [
      "Every screen sends a heartbeat every 10 seconds, which is about 1,000 database writes a second.",
      "Keep last seen in memory or a cache and write in batches.",
      "Use broker access rules and a bigger broker plan, and cache manifests.",
      "Add an index on Assignment device, and use shared subscriptions or workers for the listener.",
    ],
    spoken:
      "The first thing to break is the heartbeat: 10,000 screens every 10 seconds is about 1,000 database writes a second. I would keep last seen in memory or a cache and write in batches. Then I would move to a bigger broker plan with access rules, cache the manifests, add an index on the assignment's device, and use shared subscriptions so that several workers can share the heartbeat listener. These are estimates by reasoning, not measured results.",
    followUps: [
      ["What breaks second?", "Editing a popular playlist rebuilds many manifests. I would build the shared part once and send each screen only what it needs."],
      ["How big is the first sync?", "About 50 MB of media per screen is my assumption, so about 500 GB for 10,000 screens: it needs staggering."],
      ["What would you measure first?", "Heartbeat writes per second, broker connections and manifest build time."],
    ],
    trap: "Quoting measured numbers you do not have.",
  },
  {
    id: "cw-int-improve",
    group: QA_GROUPS.E,
    title: "What would you do differently, or improve first?",
    level: "intermediate",
    key: [
      "Per-screen broker credentials and topic rules.",
      "An allow-list of fields on every update route.",
      "Automated tests for the ownership rules and the manifest composer.",
      "A central error handler and request validation, and a separate origin for the app iframes.",
    ],
    spoken:
      "I would start with security and tests. First, per-screen broker credentials with topic rules, because today the login is in the browser build. Second, an allow-list of fields on every update route. Third, automated tests for the ownership rules and the manifest composer. Then a central error handler with request validation, and a separate origin for the app iframes so that they are really isolated.",
    followUps: [
      ["Why that order?", "The first two close real holes. The tests protect them from coming back."],
      ["What about performance?", "I would measure first. The heartbeat writes are the first thing I expect to matter."],
      ["What would you leave as it is?", "The manifest design and the retained message: they work and make offline play simple."],
    ],
    trap: "A wish list with no order and no reason.",
  },
  {
    id: "cw-int-ai-code",
    group: QA_GROUPS.E,
    title: "How do you feel about shipping AI-written code?",
    level: "intermediate",
    key: [
      "It let me ship a whole product alone, and it works.",
      "The risk is code that nobody understands.",
      "I review it as I would a colleague's and list what I find.",
      "I rebuilt the core parts myself to understand them, and never claim I wrote what the AI wrote.",
    ],
    spoken:
      "It let me ship a whole product alone, and it works. The risk is code that nobody understands, so I review it as I would a colleague's, and I list what I find. That review found real security issues, which I can walk you through. I also rebuilt the core parts myself from a blank file, so I understand them, and I never say I wrote what the AI wrote.",
    followUps: [
      ["What did the AI do well?", "Consistent structure, hashed passwords, ownership checks on most routes and a careful SSRF guard."],
      ["Would you use it again?", "Yes, with the same review method, and with tests written before trusting it."],
      ["What is your review method?", "Intent, read, run, edges, access, failure, explain: seven steps in that order."],
    ],
    trap: "Being defensive. A calm list of findings is the strongest answer.",
  },
];
