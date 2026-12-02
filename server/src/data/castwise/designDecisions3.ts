// System design and decisions, module 3: reliability and operations. Decisions 4 (offline playback), 8 (one broker for two environments),
// 10 (shipping the server) and 11 (a decision that changed). The facts come from the real code, the deployment notes and chapters 4,
// 5, 6, 7 and 10 of "How CastWise works".

import { decisionLesson } from "./designHelpers";

const G3 = "3. Reliability and operations";

export const DECISION_4 = decisionLesson({
  id: "d4-offline",
  group: G3,
  level: "core",
  short: "Decision 4: Offline playback",
  heading: "Decision 4: offline playback (a service worker and the Cache API)",
  problem: [
    "A TV's internet will drop: a router restarts, the Wi-Fi fails. A sign that goes **black** is a failure, so the screen must keep playing with no connection.",
  ],
  options: [
    ["Do nothing", "No work", "The screen goes blank every time the network drops"],
    ["A native app on the TV", "Full control of storage and playback", "A different app for every TV make, store approval, far larger"],
    ["The browser's own storage with a service worker", "Works on any browser; one code base; free", "The browser decides how much a site may store, and old TV browsers support less"],
  ],
  choice: [
    "A **service worker** serves the player page, and the page saves the last **manifest** (in `localStorage`) and the **files of the playing playlist** (in the Cache API): smallest first, a file saved only when whole, space checked, low-storage mode below 300 MB (videos at 480p).",
    "Offline, the screen plays **the playlist that was playing, until that playlist's end time, and never the next one**, and skips items whose file is not saved. It shows an OFFLINE strip after a minute and a green ONLINE strip when it is back.",
    "Different rules for different requests: built files cache first, images saved copy first, video network first, fonts stale-while-revalidate (chapter 6).",
  ],
  tradeoffs: [
    "The screen needs **one online run first**, and only the playing playlist is saved, so a changeover that happens offline can show \"nothing scheduled\".",
    "The browser decides the storage quota, and `persist()` gets no answer on a TV, so files can be deleted under pressure.",
    "The saved manifest lives in `localStorage`, which is small and fails silently when full.",
  ],
  scale: [
    "**Download bandwidth:** if each screen downloads a 50 MB playlist (an assumption), 10,000 screens mean about **500 GB** on the first sync. Serve the media from a CDN (a media service already does) and **stagger** the downloads.",
    "**Pre-download the next playlist** so changeovers also work offline, and make downloads **resumable** with range requests, and verified by size or a hash.",
    "**Move the manifest to IndexedDB** and report per screen how much is saved, so the owner can see \"4 of 5 items ready\".",
    "**Use Workbox** and an update flow that waits for a quiet moment, so a bad worker does not reach every screen at once.",
  ],
  asked: [
    "\"What happens when a screen loses its internet?\"",
    "\"How does offline playback work technically?\"",
    "\"What is a service worker?\"",
    "\"What did you do about small storage?\"",
  ],
  strong: [
    "State the requirement: never go blank.",
    "Name the options (nothing, native, service worker).",
    "Describe the rules, because that is the design: save only what plays, play what you have until the window ends, never guess the next playlist.",
    "Describe the mechanism: a service worker, the Cache API, the saved manifest.",
    "State the limits and what you would improve.",
  ],
  traps: [
    "Describing only the mechanism and not the rules.",
    "Saying it works with no preparation. It needs one online run first.",
    "Not knowing the video detail: a stream cannot switch source half way, so video is network first.",
  ],
  followUps: [
    [
      "What is a service worker?",
      "A script that the browser runs in the background, separate from the page. It sits between the page and the network and receives a fetch event for every request, so it can answer from the network, from a saved copy, or with something it makes. It needs HTTPS and has a lifecycle of install, activate and fetch.",
    ],
    [
      "What plays after the playlist's end time, offline?",
      "Nothing: the screen shows \"nothing scheduled\" until the connection returns. I chose never to guess the next playlist, because playing the wrong content is worse than showing nothing. A better design pre-downloads the next playlist.",
    ],
    [
      "What if the TV has 80 MB of storage?",
      "A quota under 300 MB switches the screen to low-storage mode: videos are asked for at 480p, images are saved at screen size, a file is saved only when it fits with a margin, and the owner's page can read a status report.",
    ],
    [
      "Why is video network first?",
      "A video that started from the network cannot be switched to another source half way; it freezes. So the network is used while it works and the saved copy only when it fails. The cost is that a slow network can stall a video.",
    ],
  ],
  say: "I treated offline playback as a rule set: save only what plays, play what you have until the window ends, never guess the next playlist. The service worker and the cache are only the mechanism for those rules.",
});

export const DECISION_8 = decisionLesson({
  id: "d8-one-broker",
  group: G3,
  level: "deeper",
  short: "Decision 8: Shared broker",
  heading: "Decision 8: one broker for staging and production (a topic prefix)",
  problem: [
    "The free broker plan allows **one deployment**, but staging and production must **not hear each other**: each server listens to every screen's heartbeat.",
  ],
  options: [
    ["A second account", "Real separation", "Against the terms and a hassle to manage"],
    ["A paid plan", "Two deployments", "Money the project does not have"],
    ["A self-hosted broker for production", "Full control", "It used the free hosting's bandwidth quota and needs running"],
    ["One broker, a topic prefix, and a login for each environment", "Free, simple", "Isolation depends on a naming rule and on the broker's access rules"],
  ],
  choice: [
    "One cloud broker. `MQTT_TOPIC_PREFIX` on the server and `VITE_MQTT_TOPIC_PREFIX` on the client put `stg/` in front of every topic on staging, and nothing on production.",
    "Each environment has its own broker login.",
    "The earlier self-hosted broker on the free web host was removed after it used up the free bandwidth, which was caused by the host's own health checks probing an always-on service.",
  ],
  tradeoffs: [
    "The two prefixes must match on both sides, or a screen hears nothing.",
    "It is **one shared point of failure** and one shared quota.",
    "Unless each login is limited to its own prefix, a staging login could touch production topics.",
  ],
  scale: [
    "**Separate deployments** for staging and production, and a cluster for production.",
    "**Access rules (ACLs)** that limit each login to its own prefix, and each screen to its own topics.",
    "**Monitoring** of connections, message rates and the quota.",
    "**A broker per region** if screens are spread over the world, to cut the delay.",
  ],
  asked: [
    "\"How do two environments share one broker?\"",
    "\"What is the risk?\"",
    "\"What would you do with a budget?\"",
  ],
  strong: [
    "State the limit: one free deployment, two environments.",
    "Name the options, including the ones you rejected and why.",
    "Describe the prefix and the matching rule on both sides.",
    "Name the risk: a shared failure and weak isolation.",
    "Say what you would change with a budget.",
  ],
  traps: [
    "Saying the prefix is a security boundary. It is a namespace; access rules make it a boundary.",
    "Forgetting that the client has its own prefix variable.",
    "Not mentioning why the first broker was removed.",
  ],
  followUps: [
    [
      "How do you keep them from hearing each other?",
      "Every topic starts with the prefix of its environment, so staging publishes and listens under `stg/` and production under nothing. A server only subscribes to topics under its own prefix. That separates the traffic, but it is a naming rule, so the broker's access rules should enforce it too.",
    ],
    [
      "What is the risk?",
      "One broker is a shared failure point and a shared quota, and if the logins can reach any topic, a mistake in staging could touch production. I would limit each login to its own prefix.",
    ],
    [
      "What would you do with a budget?",
      "Two separate deployments, a clustered one for production, access rules for each screen, and alerts on connections and the quota.",
    ],
  ],
  say: "Same broker, different address book: the prefix is a namespace. It was the free choice that worked, and with a budget I would separate the deployments and add access rules.",
});

export const DECISION_10 = decisionLesson({
  id: "d10-ship",
  group: G3,
  level: "core",
  short: "Decision 10: Shipping",
  heading: "Decision 10: shipping the server (Docker, staging to production without a rebuild)",
  problem: [
    "Production must run **exactly what staging tested**, and a release should be one small action, not a series of manual steps.",
  ],
  options: [
    ["Build separately for each environment", "Simple", "Two builds can differ: a package may resolve to a newer version, or a build may fail oddly"],
    ["Build once and promote the same artifact", "Production runs what was tested", "A registry and a second workflow"],
    ["Deploy by hand", "No automation", "Mistakes, and nobody can repeat it"],
  ],
  choice: [
    "A five-line `Dockerfile` (`node:22-alpine`, copy the package files first for layer caching, install production packages, copy the code, run `node index.js`).",
    "**GitHub Actions** builds the image on every push to `master` and pushes it to the registry as `:staging`. A **version tag** (`v1.0.2`) runs a second workflow that gives the same image the tag `:prod` with **no rebuild**, then calls the Render deploy hooks (chapter 10).",
    "The static client cannot use an image, so it rebuilds from source for each environment (it needs different `VITE_` values anyway). The broker, the database and the media service are outside Docker.",
  ],
  tradeoffs: [
    "Two deployments to watch, and the client is the exception to \"build once\".",
    "The pipeline never runs tests and has no approval step, and `:staging` and `:prod` tags move, so a rollback is hard.",
    "The Dockerfile has no `.dockerignore`, runs as root, and uses `npm install`.",
  ],
  scale: [
    "**Many instances** behind a load balancer, with health checks and rolling or blue-green releases.",
    "**Jobs that must run once** (the offline checker scans all online screens every 15 seconds) would run on every instance. Use a lock or a leader, or move them into a worker.",
    "**Immutable tags** by commit and version, deployment by tag or digest, and a rollback by deploying the previous tag.",
    "**A CI workflow** that lints, tests and builds on every pull request, and an approval for production.",
    "**Run-time configuration** for the client, so it is built once as well.",
  ],
  asked: [
    "\"How do you deploy?\"",
    "\"What does build once, promote the same artifact mean, and why?\"",
    "\"How do you roll back?\"",
    "\"What is in your Dockerfile and what would you improve?\"",
  ],
  strong: [
    "State the goal: production runs what staging tested.",
    "Describe the two workflows in two sentences.",
    "Explain why not rebuild: dependencies and builds can differ.",
    "Name the exception (the client) and the reason.",
    "Name the gaps (tests, approval, rollback) and the fixes.",
  ],
  traps: [
    "Saying the whole system is built once. The front end is not.",
    "Not being able to explain how you would roll back.",
    "Claiming CI runs tests when it does not.",
  ],
  followUps: [
    [
      "Why not rebuild for production?",
      "Two builds from the same source can still differ, for example a dependency can resolve to a newer version, so production could run something nobody tested. I give the tested image a second tag instead, so what passed staging is byte for byte what runs in production.",
    ],
    [
      "How do you roll back?",
      "Weakly today: the `prod` tag is overwritten, so the previous image has no name. I would tag images by commit and version and deploy by that tag, so a rollback means deploying the previous tag, and I would add a post-deploy health check.",
    ],
    [
      "Why is the client not promoted the same way?",
      "A static site cannot run an image, and the client bakes in environment values (the API address and the broker) at build time, so it must be built for each environment. I would fix it with run-time configuration.",
    ],
    [
      "What would you improve in the Dockerfile?",
      "A `.dockerignore`, `npm ci`, a non-root user, a pinned base image, a health check and a clean shutdown on SIGTERM.",
    ],
  ],
  say: "The thing that passed staging is byte for byte the thing that runs in production. The client is the exception, because it bakes its settings in at build time, and I know the gaps in the pipeline: no tests, no approval and no easy rollback.",
});

export const DECISION_11 = decisionLesson({
  id: "d11-skip-by-position",
  group: G3,
  level: "deeper",
  short: "Decision 11: A changed decision",
  heading: "Decision 11: a decision that changed (skip an item by position, not by id)",
  problem: [
    "The owner can **skip** an item in a playlist without removing it. A playlist may hold the same image up to **three times**, and the owner may want to skip one copy and keep the others.",
  ],
  options: [
    ["Skip by the content id", "Simple: a list of ids", "It skips **every copy** of an image that appears more than once"],
    ["Skip by position in the list (`skippedSlots`)", "One copy can be skipped while another plays; the flag moves with its tile", "Positions shift when items are added or removed"],
    ["Give each list entry its own id and skip by that", "Survives reordering and removal", "A bigger change to the data model"],
  ],
  choice: [
    "The first design stored skipped **content ids** on the playlist. A real case, the same image twice, showed that it was wrong.",
    "The final design is `Playlist.skippedSlots`, an array of **positions** (0, 1, 2, ...). The manifest builder leaves out the items at those positions.",
    "The old skips saved under the first field were **lost** in the change.",
  ],
  tradeoffs: [
    "Positions are fragile: deleting a content item from the library leaves its id in the playlists, the later items move up one place, and a skip can land on the **wrong item** (lesson 4.2 of the code review course).",
    "The screen and the owner's page must count positions the same way, and the flag must move with its tile when the order changes.",
  ],
  scale: [
    "**Identifiers that survive change:** give each playlist entry its **own id** (a slot id), and store skips by slot id. Then reordering, removing and repeating are all safe.",
    "**Migrate** the old position data once, with a script that can be repeated safely.",
    "**Rule to remember:** choose an identifier that stays the same when the thing around it changes. A position and a name are weak identifiers.",
  ],
  asked: [
    "\"Tell me about a design decision you changed.\"",
    "\"What did you learn from a mistake in your design?\"",
    "\"How do you deal with data that has already been saved when a design changes?\"",
  ],
  strong: [
    "Start with the first design and why it looked reasonable.",
    "Say the **real case** that proved it wrong, not an opinion.",
    "Say the new design and what it cost (the lost skips).",
    "Say the weakness that the new design still has, and the next step.",
    "Say what you learned in one sentence.",
  ],
  traps: [
    "Choosing a decision that was never wrong. A good answer admits a real mistake.",
    "Blaming the AI or the requirements. Say what you decided and what you learned.",
    "Not saying what happened to the existing data.",
  ],
  followUps: [
    [
      "What is wrong with skipping by position?",
      "Positions shift when an item is removed. If a content item is deleted from the library and its id stays in the playlist list, the later items move up and a skip can hit the wrong item. A stable id for each entry would fix it.",
    ],
    [
      "What happened to the data that was already saved?",
      "The skips saved under the first field were lost in the change. For a bigger system I would write a migration that converts the old data, can be run twice safely, and is tested on a copy first.",
    ],
    [
      "What did you learn?",
      "To test a design against the awkward case, here the same item twice, before building on it, and to choose identifiers that survive change.",
    ],
  ],
  say: "I changed my mind when a real case, the same image twice, showed that the first design was wrong. The new design cost me the old skips, and it still has a weakness, because positions shift, so the next step is an id for each entry.",
});
