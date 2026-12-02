// How CastWise works, chapter 7: publishing and the manifest. Written from the real code (server: assignmentController,
// manifestService, manifestController, mqttService; client: PublishModal, Assignments page, publishConflicts, assignmentStatus,
// DevicePlayback, useScreenConnection).

import type { CastwiseSection } from "./types";

export const HOW_PUBLISH: CastwiseSection = {
  id: "publish",
  heading: "7. Publishing and the manifest: how a playlist reaches a screen at the right time",
  short: "7. Publishing and the manifest",
  blocks: [
    {
      type: "p",
      text: "Publishing is the heart of CastWise: the owner chooses a playlist, one or more screens, and a time window, and the screens play it by themselves at the right moment. This chapter follows the whole path: what the owner's click creates, how the server turns it into one JSON file for each screen (the **manifest**), how it is pushed, how the screen decides what to play and when, and how overlapping schedules are handled.",
    },

    { type: "h4", text: "The big picture" },
    {
      type: "lifelines",
      label: "Publish, from the owner's click to the screen",
      actors: ["Owner's app", "Server", "TV screen"],
      steps: [
        { from: "Owner's app", to: "Server", text: "publish: screen, playlist, window" },
        { from: "Server", to: "Server", text: "checks the screen and the playlist" },
        { from: "Server", to: "Server", text: "saves the Assignment" },
        { from: "Server", to: "Server", text: "builds the manifest" },
        { from: "Server", to: "TV screen", text: "manifest (MQTT, retained)" },
        { from: "TV screen", to: "TV screen", text: "saves it, picks what plays now" },
        { from: "Server", to: "Owner's app", text: "201 created", reply: true },
      ],
    },
    {
      type: "p",
      text: "A **desired state** goes to the screen, and the screen works out the rest by itself. The server does not say \"play this now\" and \"stop now\". It says \"here is everything you may play and when\", and the screen compares it with its own clock. That is why a screen with no internet still switches playlists on time.",
    },

    { type: "h4", text: "Step 1: what the owner's click creates" },
    {
      type: "p",
      text: "The Publish window (`PublishModal.jsx`) lets the owner pick a playlist, one or more screens (up to the owner's own three) and a **start** and an **end**. For each chosen screen it creates one **Assignment**: `{ deviceId, playlistId, beginDT, endDT }`, the model of chapter 2. Several screens mean several assignments, made one after the other.",
    },
    {
      type: "table",
      head: ["Check", "Where it is made", "Rule"],
      rows: [
        ["The start must be in the future", "The browser only", "\"This time has already passed\""],
        ["The end must be after the start", "The browser only", "\"End time must be after the start time\""],
        ["Both times within 3 months", "The browser only", "\"Please pick a date within the next 3 months\""],
        ["No overlap on a screen", "The browser only, unless the owner overrides it", "A screen plays one thing at a time"],
        ["The screen is yours; the playlist is yours", "**The server**", "403 \"You don't have permission to publish to this screen\" or \"to use this playlist\""],
      ],
    },
    {
      type: "p",
      text: "The times are sent as **ISO strings in UTC** (`2026-12-05T09:00:00.000Z`). The owner types a local time, the browser turns it into one exact moment, and the database stores that moment. A TV in any country reads the same moment and compares it with its own clock.",
    },

    { type: "h4", text: "Step 2: overlapping schedules and the override" },
    {
      type: "p",
      text: "A screen can play only one playlist at a time, so two assignments of one screen must not overlap. The browser looks for an overlap (`findConflict`: the new start is before the other's end **and** the new end is after the other's start). If there is one, the owner must **override** it or deselect that screen. An override changes the old assignment so that it makes room:",
    },
    {
      type: "table",
      head: ["The old assignment compared with the new window", "What the app does"],
      rows: [
        ["It starts before the window and ends after it (the new one is inside it)", "The old one is **cut short** to end where the new one begins, and a **new copy** of it is created to resume where the new one ends"],
        ["It starts before the window and ends inside it", "Its end is cut to the start of the new window"],
        ["It starts inside the window and ends after it", "Its start is moved to the end of the new window"],
        ["It is entirely inside the window", "It is deleted"],
      ],
    },
    {
      type: "p",
      text: "Then the new assignment is created. Each of these is a **separate request** (an update, a create or a delete), made one after another from the browser, and each one makes the server rebuild and push the manifest.",
    },

    { type: "h4", text: "Step 3: building the manifest" },
    {
      type: "steps",
      title: "What buildManifestForDevice(deviceId) does",
      items: [
        "It loads the device. If it does not exist, it throws \"Device not found!\".",
        "It finds **all** assignments of that device and **populates** each one's playlist, and each playlist's content items (the double populate of chapter 2). That includes upcoming, live and recently ended ones, because the screen decides by the clock.",
        "For each assignment it takes the playlist's `contentItems` in order and **leaves out the skipped positions** (`skippedSlots`).",
        "It returns one object for the screen, shown below.",
      ],
    },
    {
      type: "diagram",
      label: "The shape of a manifest (shortened)",
      text: [
        "{",
        '  "deviceId": "64f1...",',
        '  "deviceName": "Lobby",',
        '  "generatedAt": "2026-12-02T09:00:00.000Z",',
        '  "playlists": [',
        "    {",
        '      "assignmentId": "65a0...",',
        '      "beginDT": "2026-12-05T09:00:00.000Z",',
        '      "endDT":   "2026-12-05T17:00:00.000Z",',
        '      "playlistName": "Morning offers",',
        '      "content": [',
        '        { "type": "image", "mediaUrl": "https://...",',
        '          "durationInMillis": 8000, "fit": "cover" },',
        '        { "type": "video", "mediaUrl": "https://..." },',
        '        { "type": "app", "configBlob": { "appType": "..." } }',
        "      ]",
        "    }",
        "  ]",
        "}",
      ].join("\n"),
    },
    {
      type: "list",
      items: [
        "**Why one file for a screen:** the TV needs a single answer to \"what am I supposed to show?\". It does not need to know about users, playlists, assignments or the database. The manifest is a **DTO** (data transfer object): a view made for one reader.",
        "**Content items are full documents,** so the screen has the address, the type, the duration, the fit and the app's settings without another request.",
        "**The manifest is published retained** to `devices/<id>/manifest` (chapter 5), so a screen that connects later receives the latest one at once.",
      ],
    },

    { type: "h4", text: "When the manifest is pushed" },
    {
      type: "table",
      head: ["Event", "What the server does"],
      rows: [
        ["An assignment is created, changed or deleted", "Rebuilds and pushes the manifest of that one screen"],
        ["A playlist is edited (items, order, skipped slots)", "Finds every assignment that uses the playlist and pushes the manifest of each of those screens (once per screen)"],
        ["A screen connects (`/connect`)", "Builds and pushes its manifest"],
        ["The owner presses \"Refresh screen\"", "Pushes the manifest, then a `refresh` control message"],
        ["Someone opens `GET /manifest/<deviceId>`", "Builds the manifest, **publishes it** and returns it"],
        ["An assignment ends", "Nothing. The TTL index deletes it a day later, and the screen already stopped showing it by its own clock"],
      ],
    },

    { type: "h4", text: "Step 4: what the screen does with it" },
    {
      type: "steps",
      title: "From a message to a picture on the TV (DevicePlayback and useScreenConnection)",
      items: [
        "The message arrives on `devices/<id>/manifest`. The page compares the playlists part with the one it already has. **If it is identical, nothing happens** (the broker hands over the last manifest on every reconnect, and this stops the playlist from restarting).",
        "A new manifest is **saved** in `localStorage` (for offline restarts) and the clock is refreshed, so a restart is timed from this moment.",
        "`findActiveAssignment` picks the assignment whose window covers the TV's own time: `begin <= now <= end`.",
        "The page plays that playlist's items in order. Each item stays for its `durationInMillis` (8 seconds if the item has none), then the next playable item starts, and the list loops. Videos use their own length.",
        "A timer wakes the page at the **next boundary** (the nearest start or end time of any assignment), never sooner than 1 second and never later than 60 seconds (30 seconds if there is no boundary at all), and the choice is made again.",
        "When the active assignment **changes** (a new playlist begins), playback goes back to the first item. When a **new manifest for the same assignment** arrives, the screen stays on the item it shows.",
        "The page keeps the next item ready **behind** the current one, so back-to-back items and back-to-back assignments cut without a gap.",
        "If no assignment covers the time, the screen shows \"nothing scheduled\".",
      ],
    },

    { type: "h4", text: "How the owner sees the state of an assignment" },
    {
      type: "table",
      head: ["State", "Meaning", "How it is worked out"],
      rows: [
        ["Upcoming", "Starts in the future", "now is before `beginDT`"],
        ["Live now", "The window is open and the screen is online", "between begin and end, and the screen is `online`"],
        ["Scheduled, screen offline", "The window is open but the screen is not connected", "the same, with the screen `offline`"],
        ["Ended", "The window has passed; it is deleted a day later", "now is after `endDT`"],
      ],
    },
    {
      type: "p",
      text: "These states are computed **in the browser** from the dates and the screen's status; the server stores only the dates. \"Stop now\" is not a separate action: the app updates the assignment's `endDT` to the current time.",
    },

    { type: "h4", text: "Why it is built this way" },
    {
      type: "table",
      head: ["Choice", "The reason", "What it costs"],
      rows: [
        ["The screen decides by its own clock", "It keeps switching on time with no internet, and the server needs no timers", "A wrong clock on a TV means a wrong playlist"],
        ["The server sends everything that may play, not a command", "Simple and safe to repeat: the same manifest twice changes nothing", "A bigger message, with some data the screen does not need"],
        ["A retained manifest on MQTT", "A screen that was off gets the latest state the moment it connects", "Any subscriber of the topic can read it"],
        ["Overlap handling in the browser", "A rich interface (the owner sees the conflict and its fix)", "The server accepts overlaps and bad dates if someone skips the browser"],
        ["Times stored in UTC", "One exact moment for every screen in every time zone", "The owner must remember that the TV follows the same moment, not the TV's local clock time"],
        ["Ended assignments stay a day (TTL)", "The owner can still see what ran, and the cleanup is automatic", "The manifest carries ended assignments too"],
      ],
    },

    { type: "h4", text: "Questions you will have, answered" },
    {
      type: "list",
      items: [
        "**What if I publish to three screens and the second request fails?** The first assignment exists and the others do not. The app shows an error, and the owner can publish again. There is no all-or-nothing step (see the issues).",
        "**What if two assignments overlap on the server?** The manifest has both, and `findActiveAssignment` takes the first match in the list, whichever the database returned first.",
        "**Does editing a playlist change a running assignment?** Yes. The server pushes a new manifest to every screen that uses it. The screen stays on the item it shows when the assignment is the same.",
        "**Why does a screen sometimes show \"nothing scheduled\" right after midnight?** Its assignment ended and no other covers the time.",
        "**Can the owner schedule a daily repeat?** Not yet; every assignment is one window. Recurring schedules are a possible feature.",
        "**Where is the \"time zone\" handled?** The browser converts the owner's local time to UTC when sending, and to local time when showing. The TV compares moments, not clock faces.",
      ],
    },

    { type: "h4", text: "What you can learn from this chapter (the basics of each idea)" },
    {
      type: "list",
      items: [
        "**Desired state and reconciliation:** instead of sending commands (\"play now\"), send the state you want and let the receiver work out what to do. Kubernetes, configuration tools and many systems that manage devices work this way. It is easy to repeat and easy to recover.",
        "**DTOs and view models:** an object built for one reader, hiding the database. A \"backend for frontend\" or a read model is the same idea at a larger size.",
        "**Time done right:** store instants in UTC (ISO 8601 strings, `Date`), convert to local time only to show it. Never store \"9:00\" without a zone. Watch for daylight saving changes, which make some local times appear twice or not at all.",
        "**Interval overlap:** two ranges overlap when `startA < endB` and `endA > startB`. This one line is a common interview question and appears in booking and calendar systems.",
        "**Idempotency:** an operation that can be repeated with the same result. A manifest push is idempotent; a \"create assignment\" request is not (it makes a second one).",
        "**Transactions and sagas:** a publish with an override is several steps that should all happen or none. A database transaction does that inside one database; a **saga** (steps with compensations) does it across calls.",
        "**Concurrency control:** two owners editing the same screen at once. **Optimistic concurrency** adds a version to the record and rejects a write that used an old version. HTTP has `ETag` and `If-Match` for this.",
        "**Push, pull and eventual consistency:** the screen is correct a moment after the server, not at the same instant. Designing for \"eventually correct\" is normal for devices.",
        "**Recurring schedules:** standards like iCalendar's `RRULE` and cron describe repeats (\"every weekday at 9\").",
      ],
    },

    { type: "h4", text: "Issues I can find in the publishing flow (state them only if you are asked)" },
    {
      type: "list",
      items: [
        "**`GET /manifest/<deviceId>` has no owner check** (it needs only a signed-in user) **and it publishes as a side effect.** Anyone signed in who knows a screen's id can read its manifest, with the content addresses and the app settings, and make the server push it again. A read request that changes the world is also bad design.",
        "**The rules live in the browser.** The server accepts a start in the past, an end before the start, no start at all, a date years away, and overlapping assignments. `createAssignment` even saves `req.body` as it comes.",
        "**An override is several requests,** each one a separate update, create or delete, with no transaction. If one fails in the middle, the screen can end up with a gap or a duplicate. Each request also pushes a manifest, so one publish can send several in a row.",
        "**The server does not wait for the publish to succeed.** The assignment is saved and then the manifest is built and published. If building it fails (for example a deleted playlist, chapter 2), the request answers an error although the assignment is saved. The MQTT publish itself is not confirmed either.",
        "**The overlap check uses only what the page has loaded,** so two people (or two tabs) can publish overlapping windows to one screen at the same time.",
        "**The screen trusts its own clock.** There is no server time in the manifest to correct a TV whose clock is wrong.",
        "**The manifest includes ended assignments and whole content documents,** and it is retained on the broker.",
        "**Which assignment wins an overlap is accidental** (the first match in a list ordered by the database).",
        "**There are no automated tests** for publishing, the override rules or the manifest builder.",
      ],
    },

    { type: "h4", text: "How I would improve it (this is the answer to \"what would you change?\")" },
    {
      type: "list",
      items: [
        "**Add the owner check to `GET /manifest/:deviceId` and remove the publish from it;** make a separate `POST` for \"send again\".",
        "**Validate on the server with Zod:** the owner of the screen and the playlist, `endDT` after `beginDT`, both inside the allowed range, and **reject overlaps** in the database query itself.",
        "**Make publishing one call:** `POST /assignments/publish` with the screens, the playlist, the window and an `override` flag. The server does the cut, the split and the create inside **one transaction**, then pushes **one** manifest per screen.",
        "**Put a version number and the server's time in the manifest** (`version`, `serverNow`). The screen ignores an older version and can correct a wrong clock.",
        "**Send a smaller manifest:** only the fields a screen needs, and only the assignments that are live or upcoming.",
        "**Add optimistic concurrency** (a version or `updatedAt` check) so two editors cannot overwrite each other.",
        "**Support recurring schedules** with an `RRULE`-style field, and show a preview of what will play when.",
        "**Write tests** for the overlap and override cases (the four rows of the table), the manifest builder with skipped slots, and the validation.",
      ],
    },

    { type: "h4", text: "Questions the interviewer may ask about publishing and the manifest, with answers of 5 to 7 lines" },
    { type: "h4", text: "1. What happens when the owner clicks Publish?" },
    {
      type: "say",
      text: "For each chosen screen, the app creates an Assignment with the screen, the playlist and a start and end time in UTC. The server checks that the screen and the playlist belong to the user, saves the assignment, and builds the manifest for that screen: all its assignments, with each playlist and its content, minus the skipped items. It publishes the manifest to the screen's MQTT topic as a retained message. The screen saves it and plays whatever its own clock says is active. If the screen is offline, it gets the manifest as soon as it reconnects.",
    },
    { type: "h4", text: "2. What is in the manifest, and why one JSON per screen?" },
    {
      type: "say",
      text: "The manifest holds the screen's id and name, the time it was generated, and a list of playlists, each with its assignment id, start, end, name and the full content items. A TV needs a single answer to \"what may I show, and when?\", and it should not know about users or the database. So the server flattens the relations into one object for one reader, which is a DTO. It is idempotent: sending the same manifest twice changes nothing. The downside is that it carries more data than the screen needs.",
    },
    { type: "h4", text: "3. How does the screen decide what to play and when to switch?" },
    {
      type: "say",
      text: "The screen finds the assignment whose window contains its own current time, and plays that playlist's items one after another, each for its duration, looping. A timer wakes the page at the next start or end time among all assignments, between 1 and 60 seconds away, and the choice is made again. When the active assignment changes, playback restarts from the first item; when only the manifest changes, the screen stays on its current item. Because the decision is local, it works with no internet. The weakness is that it trusts the TV's clock.",
    },
    { type: "h4", text: "4. How do you handle overlapping schedules?" },
    {
      type: "say",
      text: "The browser detects an overlap with the rule that the new start is before the other's end and the new end is after the other's start. The owner must override it or skip that screen. An override cuts the old assignment, moves its edge, splits it in two or deletes it, depending on how the windows relate, and then creates the new one. The weakness is that this is done in the browser as several requests, and the server accepts overlaps anyway. I would do it in one server call inside a transaction.",
    },
    { type: "h4", text: "5. How do you deal with time zones and clocks?" },
    {
      type: "say",
      text: "Times are stored as exact moments in UTC. The owner picks a local time, the browser converts it to an ISO string, and the app converts back to local time only to display it. The TV compares moments, so a screen in another country still switches at the same instant. The risk is a TV with a wrong clock, which would switch at the wrong time. I would add the server's time to the manifest so that the screen can correct its offset.",
    },
    { type: "h4", text: "6. How do you keep screens in sync when a playlist is edited?" },
    {
      type: "say",
      text: "When a playlist changes, the server finds all assignments that use it, collects the distinct screens and builds and pushes a new manifest for each one. Retained messages mean a screen that is off gets the newest one on reconnect. The screen compares the new manifest with the old one and ignores it if it is the same. For the same assignment, it stays on the item it shows, so editing a playlist does not make the screen jump to the start.",
    },
    { type: "h4", text: "7. What are the weak points of the publishing design?" },
    {
      type: "say",
      text: "The manifest route has no owner check and it publishes on a GET. The rules for dates and overlaps are enforced only in the browser, so the server accepts a bad window. An override is a series of separate requests with no transaction, so a failure can leave a gap, and each request pushes a manifest. The screen trusts its own clock, and the manifest carries whole content documents. There are no tests. All of these are fixable with server validation, a single publish endpoint and a versioned manifest.",
    },
    { type: "h4", text: "8. What would you improve?" },
    {
      type: "say",
      text: "First, I would add the owner check to the manifest route and remove the publish from the GET. Second, I would validate dates and owners on the server and reject overlaps there. Third, I would make publishing one transactional call that does the override and pushes one manifest per screen. Fourth, I would add a version and the server's time to the manifest and send only what a screen needs. Last, I would add recurring schedules and tests for the overlap cases.",
    },

    { type: "h4", text: "Where the code is" },
    {
      type: "table",
      head: ["What", "File"],
      rows: [
        ["Create, read, update and delete assignments, and the push", "`server/controllers/assignmentController.js`"],
        ["Building the manifest", "`server/services/manifestService.js`"],
        ["Reading a manifest (and re-publishing it)", "`server/controllers/manifestController.js`, `server/routes/manifestRoutes.js`"],
        ["Publishing it over MQTT", "`server/services/mqttService.js`"],
        ["The Publish window, the override and the checks", "`client/src/components/assignments/PublishModal.jsx`"],
        ["Finding and fixing overlaps", "`client/src/utils/assignments/publishConflicts.js`"],
        ["Upcoming, live, paused, ended", "`client/src/utils/assignments/assignmentStatus.js`"],
        ["Choosing what plays and when to switch", "`client/src/components/screens/DevicePlayback.jsx`, `playbackRules.js`"],
        ["Receiving the manifest on the screen", "`client/src/hooks/useScreenConnection.js`"],
      ],
    },
  ],
};
