// How CastWise works, chapter 4: the screen's connection, the one-page rule, take over and release. Written from the real code (server:
// deviceController connect / disconnect / takeOver / release, offlineChecker, heartbeatListener, mqttService; client:
// useScreenConnection, DevicePlayback, Player, Screens, useScreenSlots, TakeOverModal, PlayerStandinModal).

import type { CastwiseSection } from "./types";

export const HOW_SCREENS: CastwiseSection = {
  id: "screens",
  heading: "4. The Screens page: staying connected, one page per screen, take over and release",
  short: "4. Screens and take over",
  blocks: [
    {
      type: "p",
      text: "Chapter 3 ended with a TV that holds a screen token. This chapter explains what the TV does with it: how it \"connects\", how the server knows that it is alive, why a second page on the same screen is refused, and how the owner can take a screen over and give it back. It also answers two questions: how does the TV remember who it belongs to, and how does the server know whether a request comes from a person or from a TV?",
    },

    { type: "h4", text: "Two kinds of pages, two kinds of identity" },
    {
      type: "table",
      head: ["", "Owner's pages (the app)", "Device pages (the TV)"],
      rows: [
        ["Examples", "`/player` (the Player tab, with the screen list), Playlists, Publish", "`/screens` (pairing and playing) and `/player/<token>` (playing)"],
        ["Who is using it", "A person, signed in", "A TV browser, nobody signed in"],
        ["The proof it sends", "The access token of chapter 1 (the Bearer header)", "The screen token in the address (`/devices/<token>/connect`)"],
        ["Which id it uses", "The database id (`/devices/<id>/take-over`)", "Only the token; it learns the database id from the connect answer, to name its MQTT topics"],
        ["Session warning", "Yes, the \"your session ends\" window", "Off, because a TV is not a person and must never be sent to the sign-in page"],
      ],
    },
    {
      type: "list",
      items: [
        "**The TV does not remember a user.** It remembers its own screen token (`localStorage`, key `dfm.screen.pairing`). The link \"this screen belongs to this user\" lives only on the server, in `Device.userId`.",
        "**The server cannot tell a person from a TV by looking at the page.** It tells them apart by the credential in the request: a signed-in Bearer token and a database id mean the owner's app; a screen token in the address means a device. The two sets of routes are separate on purpose.",
      ],
    },

    { type: "h4", text: "Connecting: claiming the one slot of a screen" },
    {
      type: "steps",
      title: "What a device page does first (POST /devices/<token>/connect)",
      items: [
        "The page calls `connect` with a 10-second timeout, before it subscribes to anything.",
        "The server finds the device by its token. No device gives 404.",
        "**The gate:** if the device is `online` **and** its `lastSeenAt` is less than 20 seconds old, the screen counts as taken and the answer is **409** \"Screen already connected\".",
        "Otherwise the server sets `status = online`, `lastSeenAt = now` and `takenOver = false` (\"the physical screen is connected again\"), builds the manifest and publishes it (retained) over MQTT, and answers `{ connected: true, deviceId }`.",
        "The page opens an MQTT connection and subscribes to two topics of this screen: `devices/<id>/manifest` and `devices/<id>/control`.",
        "It publishes a **heartbeat** to `devices/<id>/heartbeat` **every 10 seconds**.",
      ],
    },
    {
      type: "graph",
      label: "The states of a device page's connection (the page keeps this in `connection`)",
      width: 360,
      height: 170,
      nodes: [
        { id: "connecting", label: "connecting", x: 76, y: 36, w: 88 },
        { id: "rejected", label: "rejected", x: 290, y: 36, w: 88 },
        { id: "connected", label: "connected", x: 76, y: 134, w: 88 },
        { id: "taken", label: "taken-over", x: 290, y: 134, w: 88 },
      ],
      edges: [
        { from: "connecting", to: "rejected", label: "409 after 30 s" },
        { from: "connecting", to: "connected", label: "accepted" },
        { from: "connected", to: "taken", label: "disconnect" },
      ],
    },
    {
      type: "p",
      text: "A release (below) moves the page from `taken-over` back to `connected`. While `rejected`, the page shows \"This screen is already connected elsewhere\" and never subscribes or sends a heartbeat.",
    },

    { type: "h4", text: "How the server knows a screen is alive" },
    {
      type: "list",
      items: [
        "**Heartbeat:** the TV publishes a small message every 10 seconds. The server subscribes to `devices/+/heartbeat` (the `+` matches any screen id) and, for each message, sets `status = online` and `lastSeenAt = now`.",
        "**The offline checker:** every 15 seconds the server loads all `online` screens and sets `offline` on each one whose `lastSeenAt` is older than 20 seconds. The 20 seconds are two missed heartbeats.",
        "**So a closed tab takes up to about 35 seconds to show as offline** (up to 20 seconds of silence plus up to 15 seconds until the next check).",
        "**The same 20 seconds drive the gate:** a screen is \"held\" while its heartbeat is fresh. This is a **lease**: the right to be the one connection lasts only as long as the heartbeats keep renewing it.",
      ],
    },

    { type: "h4", text: "Why a second page on the same screen is refused" },
    {
      type: "table",
      head: ["What the user does", "What happens"],
      rows: [
        ["Opens the same screen in a second tab or browser", "Its `connect` finds an `online` screen with a fresh heartbeat and gets 409. The page waits 3 seconds and tries again, up to 10 times (about 30 seconds), in case the first page was only a leftover. Then it shows \"already connected elsewhere\" and stays quiet"],
        ["Reloads the TV page", "The old page is gone, but the server still counts its last heartbeat for up to 20 seconds, so the new page's first tries get 409. The retry loop waits that out and connects"],
        ["Closes the tab, then opens it again after a minute", "The heartbeat stopped, the checker marked the screen offline, so the gate is open and the connect succeeds at once"],
        ["Pairs a second TV with a different screen", "Different token, so a different slot; no conflict"],
        ["Pairs two TVs to the same screen (copying the token)", "Same slot, so the second is refused the same way"],
      ],
    },
    {
      type: "p",
      text: "The gate does not look at who is asking. It only asks \"is this screen's lease fresh?\". That is why it works the same for a TV, a second tab on the same machine and a second machine.",
    },

    { type: "h4", text: "Take over and release" },
    {
      type: "p",
      text: "**Take over** is for an owner who needs the physical screen to let go (to look at it from the app or to work on it). The owner confirms in a window that has a checkbox, \"I understand the screen will be disconnected right now\". **Release** gives the screen back.",
    },
    {
      type: "lifelines",
      label: "Take over, from the owner's confirmation to the TV letting go",
      actors: ["Owner's app", "Server", "TV screen"],
      steps: [
        { from: "Owner's app", to: "Server", text: "take over (signed in)" },
        { from: "Server", to: "Server", text: "checks the owner, takenOver = true" },
        { from: "Server", to: "TV screen", text: "control: disconnect (MQTT)" },
        { from: "TV screen", to: "TV screen", text: "stops heartbeat, shows a message" },
        { from: "TV screen", to: "Server", text: "disconnect: now offline" },
        { from: "Server", to: "Owner's app", text: "signal sent", reply: true },
      ],
    },
    {
      type: "lifelines",
      label: "Release, from the owner's click to the TV playing again",
      actors: ["Owner's app", "Server", "TV screen"],
      steps: [
        { from: "Owner's app", to: "Server", text: "release (signed in)" },
        { from: "Server", to: "Server", text: "takenOver = false" },
        { from: "Server", to: "TV screen", text: "control: reconnect (MQTT)" },
        { from: "TV screen", to: "Server", text: "connect (retries up to 10 times)" },
        { from: "Server", to: "Server", text: "online, pushes the manifest" },
        { from: "TV screen", to: "TV screen", text: "starts its heartbeat again" },
      ],
    },
    {
      type: "list",
      items: [
        "**Take over uses two channels:** an HTTP call from the app to the server (authenticated, owner only: \"Not your screen\" otherwise) and an MQTT control message from the server to the TV. The TV listens on `devices/<id>/control` the whole time, even while it is taken over, so that a later release can reach it.",
        "**The TV tells the server at once** that it is offline (`POST /devices/<token>/disconnect`). Without that, the server would keep counting the screen as connected for up to 20 more seconds, and a quick release would be refused as \"already connected\".",
        "**The `takenOver` flag is stored on the device,** so the Player page can still show \"Release screen\" after the owner left the page and came back. It is cleared by a release, and also when the physical screen connects again.",
        "**Release is not instant:** the TV receives the message, calls `connect` (with the same retries as above, because its own old connection may still be inside the 20-second window) and then restarts its heartbeat. The app shows \"Released, waiting to reconnect\" until then.",
        "**Other control messages use the same channel:** `refresh` (start the playlist again, at most once a minute per screen) and `pullLogs` (a later chapter).",
        "**What take over shows today:** after a take over, the app shows a **stand-in window** with a still picture of what the screen was playing and a Release button. A real in-app player is not built yet, so take over currently means \"make the physical screen let go\", and the window is a placeholder.",
      ],
    },

    { type: "h4", text: "Why it is built this way" },
    {
      type: "table",
      head: ["Choice", "The reason", "What it costs"],
      rows: [
        ["One connection per screen, checked on connect", "Two pages playing the same screen would fight over the content and double the downloads", "A legitimate reload waits up to 20 seconds, which the retry loop hides"],
        ["A lease from heartbeats, not a stored owner of the slot", "If a TV loses power it cannot say goodbye; the silence itself frees the slot after 20 seconds", "Up to about 35 seconds of wrong \"online\" after a crash"],
        ["Two different identities (JWT for people, token for devices)", "A TV cannot sign in, and a person's token must never be left on a TV", "Two sets of routes to keep apart and protect"],
        ["Control messages over MQTT", "The server can reach a screen behind a router without opening a port on the TV", "Not delivered if the TV is not connected at that moment (see the issues)"],
        ["`takenOver` stored in the database", "The state survives a page change or a reload of the owner's app", "One more field to keep in step with the real connection"],
      ],
    },

    { type: "h4", text: "Questions you will have, answered" },
    {
      type: "list",
      items: [
        "**How does the TV know it is still allowed to play?** It does not ask again. It keeps its MQTT connection and heartbeat; only a `disconnect` message or a lost connection changes that.",
        "**Why 10 seconds for the heartbeat and 20 for the limit?** The limit is two heartbeats, so one lost message does not mark a healthy screen offline, while a dead one is found within seconds.",
        "**What if the owner takes over a screen that is offline?** The flag is set, but no message reaches the TV (control messages are not stored), so the next time the TV connects, the connect call clears the flag.",
        "**Does a take over delete anything?** No. The playlist, the assignments and the saved offline files stay; only the live connection stops.",
        "**Can an owner take over someone else's screen?** No. Each route compares `device.userId` with the signed-in user and answers 403.",
        "**Why does the heartbeat go over MQTT and not HTTP?** The page already holds an MQTT connection for the manifest, so one more small message is cheap, and it needs no sign-in or token handling. The next chapter explains MQTT.",
      ],
    },

    { type: "h4", text: "What you can learn from this chapter (the basics of each idea)" },
    {
      type: "list",
      items: [
        "**Presence and heartbeats:** a system learns that something is alive by receiving a regular small signal. Silence for a set time means it is gone. The set time must be longer than the signal interval, or healthy things look dead.",
        "**Leases and locks:** a lock that expires by itself is a **lease**. It solves the problem of a holder that crashes without releasing. The price is a short delay before someone else can take over. Distributed systems use leases for leader election and for \"only one worker\" rules.",
        "**Mutual exclusion and races:** \"check, then act\" is unsafe when two clients check at the same moment. The safe form is one atomic step that checks and changes together.",
        "**Control plane and data plane:** the manifest and the media are the data; take over, release, refresh and pull logs are control messages. Keeping them on separate topics makes each easier to secure and reason about.",
        "**Delivery guarantees in messaging (an overview):** a message can be delivered at most once, at least once or exactly once (MQTT calls these QoS 0, 1 and 2), and a broker can keep the last message of a topic for late subscribers (retained). Chapter 5 goes deep.",
        "**One tab per app in a browser:** two tabs of one browser can coordinate without the server by using `localStorage` events, `BroadcastChannel` or the Web Locks API (`navigator.locks`), which gives a real lock per origin.",
        "**Device identity and user identity:** a user proves who they are with a short-lived token; a device holds a long-lived secret and a narrow set of routes. Giving each its own credential keeps a lost TV from exposing an account.",
      ],
    },

    { type: "h4", text: "Issues I can find in the screen connection (state them only if you are asked)" },
    {
      type: "list",
      items: [
        "**The gate is a check, then a save, not one atomic step.** Two pages that connect at the same moment can both read \"offline\" and both be accepted, so two connections hold one screen.",
        "**The lease has no owner.** A heartbeat carries no connection id, so the server cannot tell which page is sending it, and a second page that got in is invisible.",
        "**The MQTT credentials are in the browser build** (the broker user and password are Vite variables), and the heartbeat and control topics have no per-screen protection in the code. Whoever has the broker details and a screen's id could send a fake heartbeat or a `disconnect`. (Chapter 5 looks at the broker side.)",
        "**A take over is a message that can be lost.** Control messages are sent without retention and with the default delivery level, and the server sets `takenOver = true` without waiting for the TV to confirm. A TV that missed the message keeps playing while the app says \"taken over\".",
        "**The offline checker reads every online screen every 15 seconds and updates them one at a time.** One `updateMany` with a time filter would do the same in one call.",
        "**Every heartbeat is a database write** (one per screen every 10 seconds). Fine for a few screens, heavy for many.",
        "**A closed tab shows as online for up to about 35 seconds,** and the page does not tell the server when it closes (it only does so on stop and take over).",
        "**The \"player\" shown after a take over is a stand-in,** not a live player, so the feature stops at disconnecting the TV.",
        "**There are no automated tests** for the gate, the retry loop, take over or release.",
      ],
    },

    { type: "h4", text: "How I would improve it (this is the answer to \"what would you change?\")" },
    {
      type: "list",
      items: [
        "**Make the gate atomic:** `findOneAndUpdate({ _id, $or: [{ status: \"offline\" }, { lastSeenAt: { $lt: now - 20 s } }] }, { status: \"online\", lastSeenAt: now, connectionId })`. If nothing comes back, answer 409.",
        "**Give each connection an id:** `connect` returns a `connectionId`, the heartbeat carries it, and the server ignores heartbeats with another id. Then the holder of the lease is known.",
        "**Confirm a take over:** wait for an acknowledgement from the TV (or the \"offline\" call that follows) before the app says \"taken over\", and send the control message with QoS 1.",
        "**Use `updateMany` in the offline checker,** and consider keeping the \"last seen\" time in memory or a small cache and writing to the database less often.",
        "**Tell the server when the page closes** (`pagehide` with `navigator.sendBeacon`), so the screen turns offline in seconds, not 35.",
        "**Lock down the broker:** one login per environment is not enough; use per-device credentials or access rules (a topic ACL) so a client can touch only its own topics, and keep secrets out of the browser build.",
        "**Build the real player for a take over** (the same playback component, run inside the app), then the stand-in can go.",
        "**Add tests** for connect (two at once), the retry after a release, and the 20-second lease.",
      ],
    },

    { type: "h4", text: "Questions the interviewer may ask about this, with answers of 5 to 7 lines" },
    { type: "h4", text: "1. How do you make sure only one page plays a screen?" },
    {
      type: "say",
      text: "Before a device page starts, it calls `connect` with its screen token. The server accepts it only if the screen is not online with a heartbeat from the last 20 seconds; otherwise it answers 409. When accepted, the server marks the screen online and the page starts a heartbeat every 10 seconds over MQTT, which keeps the screen's slot taken. A second page gets 409, retries for about 30 seconds in case the first one was a leftover, and then shows that the screen is connected elsewhere. It is a lease, so a TV that loses power frees the slot by itself.",
    },
    { type: "h4", text: "2. What happens if I reload the TV page or open it in two tabs?" },
    {
      type: "say",
      text: "A reload leaves the old page's last heartbeat for up to 20 seconds, so the new page's first connect attempts get 409. The page retries every 3 seconds, up to 10 times, and succeeds when the old lease runs out, so a reload just takes a few seconds. A true second tab keeps getting 409 for the whole 30 seconds, because the first tab keeps sending heartbeats, and then it shows \"already connected elsewhere\". Closing the first tab frees the screen after the heartbeat stops.",
    },
    { type: "h4", text: "3. How does the server know a screen is online?" },
    {
      type: "say",
      text: "The screen publishes a heartbeat to an MQTT topic every 10 seconds. The server subscribes to `devices/+/heartbeat` and updates `status` and `lastSeenAt` for that screen on every message. A checker runs every 15 seconds and marks any online screen offline if its last heartbeat is older than 20 seconds, which is two missed beats. So a dead screen shows as offline within about 35 seconds. The price is one database write per heartbeat, which I would reduce at a larger scale.",
    },
    { type: "h4", text: "4. How do take over and release work?" },
    {
      type: "say",
      text: "The owner confirms in the app, which calls an authenticated route. The server checks that the screen belongs to that user, sets `takenOver` to true and publishes a `disconnect` control message over MQTT. The TV stops its heartbeat, shows a message and tells the server it is offline. A release sets the flag to false and publishes `reconnect`; the TV connects again with retries and restarts its heartbeat. The flag is stored, so the app can still show \"Release\" after a reload. Today the window shown after a take over is a stand-in, not a real player.",
    },
    { type: "h4", text: "5. Is the one-connection check safe when two pages start together?" },
    {
      type: "say",
      text: "No. The code reads the screen, checks the status and the heartbeat age, and then saves, so two requests at the same moment can both pass the check and both connect. For one TV that is rare, but it is a real gap. The fix is one atomic update, `findOneAndUpdate`, with the \"free or expired\" condition in the filter; only the request that gets the document back is accepted. I would also give each connection an id and make the heartbeat carry it.",
    },
    { type: "h4", text: "6. How does the server tell a person from a TV?" },
    {
      type: "say",
      text: "It does not look at the page; it looks at the credential. A person sends the Bearer access token and uses routes with the database id, such as take over, and the server checks the owner. A TV has no login; it sends only its long random screen token in the address, and its routes (connect, exists, unpair) accept nothing else. The TV pages also turn off the session warning, because a TV is not a signed-in person. The cost is that whoever holds the screen token controls that screen.",
    },
    { type: "h4", text: "7. Why are heartbeats and control messages sent over MQTT?" },
    {
      type: "say",
      text: "The page already keeps an MQTT connection open to receive the manifest, so a heartbeat is a small extra message with no new connection and no token handling. The server can also push a control message to a TV behind a home router, without opening a port on the TV. The weak points are that control messages are not stored, so a TV that is offline misses them, and that the broker login sits in the browser build. I would add per-device access rules on the broker.",
    },
    { type: "h4", text: "8. What would you improve in this part?" },
    {
      type: "say",
      text: "First, make the connect gate atomic and give every connection an id that its heartbeats carry. Second, confirm a take over with an acknowledgement and a higher delivery level, because today the app says \"taken over\" before the TV confirms. Third, send a message when the page closes so a screen goes offline in seconds. Fourth, restrict each device to its own topics on the broker. Last, build the real player for a take over and add tests for the connect and release cases.",
    },

    { type: "h4", text: "Where the code is" },
    {
      type: "table",
      head: ["What", "File"],
      rows: [
        ["Connect, disconnect, take over, release, refresh, exists, unpair", "`server/controllers/deviceController.js`"],
        ["Heartbeat listener", "`server/services/heartbeatListener.js`"],
        ["The offline checker", "`server/services/offlineChecker.js`"],
        ["Publishing the manifest and control messages", "`server/services/mqttService.js`"],
        ["The device's connection (connect, retry, MQTT, heartbeat, control messages)", "`client/src/hooks/useScreenConnection.js`"],
        ["The playing page shared by `/screens` and `/player/<token>`", "`client/src/components/screens/DevicePlayback.jsx`, `client/src/pages/Player.jsx`, `client/src/pages/Screens.jsx`"],
        ["Take over and release in the owner's app", "`client/src/hooks/useScreenSlots.js`, `client/src/components/screens/TakeOverModal.jsx`, `PlayerStandinModal.jsx`"],
      ],
    },
  ],
};
