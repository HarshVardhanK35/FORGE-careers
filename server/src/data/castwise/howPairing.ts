// How CastWise works, chapter 3: pairing a screen. Written from the real code (server: pairingController, pairingRoutes, PairingCode and
// Device models, deviceController exists / unpair; client: usePairing, api/pairing, screenStorage, useScreenSlots.handlePair).

import type { CastwiseSection } from "./types";

export const HOW_PAIRING: CastwiseSection = {
  id: "pairing",
  heading: "3. Pairing: how a TV becomes the screen of one user",
  short: "3. Pairing",
  blocks: [
    {
      type: "p",
      text: "A TV has no keyboard and nobody is signed in on it, but it must end up belonging to one account. CastWise solves this with a short **pairing code**: the TV shows a code, and the owner, who is signed in on a phone or laptop, types it in the app. The server joins the two. This chapter explains every step, what each side stores, and what can go wrong.",
    },

    { type: "h4", text: "The big picture" },
    {
      type: "lifelines",
      label: "Pairing as a picture: the TV, the server and the owner's app, from top to bottom",
      actors: ["TV screen", "Server", "Owner's app"],
      steps: [
        { from: "TV screen", to: "Server", text: "ask for a code" },
        { from: "Server", to: "Server", text: "make a code, valid 15 min" },
        { from: "Server", to: "TV screen", text: "code + end time", reply: true },
        { from: "TV screen", to: "TV screen", text: "shows the code" },
        { from: "Owner's app", to: "Server", text: "claim: code + name" },
        { from: "Server", to: "Server", text: "create Device, code = claimed" },
        { from: "Server", to: "Owner's app", text: "the new screen", reply: true },
        { from: "TV screen", to: "Server", text: "status? (every 2 s)" },
        { from: "Server", to: "TV screen", text: "claimed + screen token", reply: true },
        { from: "TV screen", to: "TV screen", text: "saves the token in the browser" },
      ],
    },
    {
      type: "p",
      text: "The code is not a password for the account. It only says \"this TV and this signed-in owner meet here\". The real credential that the TV receives at the end is the **screen token**, a long random secret that identifies that screen from then on.",
    },

    { type: "h4", text: "The TV side: the states of the /screens page" },
    {
      type: "graph",
      label: "The states of the /screens page. A box is a state; an arrow is what moves the page to the next one.",
      width: 360,
      height: 170,
      nodes: [
        { id: "loading", label: "loading", x: 60, y: 36, w: 66 },
        { id: "code", label: "code", x: 180, y: 36, w: 66 },
        { id: "paired", label: "paired", x: 300, y: 36, w: 66 },
        { id: "tap", label: "tap", x: 300, y: 130, w: 66 },
        { id: "playing", label: "playing", x: 180, y: 130, w: 66 },
        { id: "stopped", label: "stopped", x: 60, y: 130, w: 66 },
      ],
      edges: [
        { from: "loading", to: "code", label: "code" },
        { from: "code", to: "paired", label: "claimed" },
        { from: "paired", to: "tap", label: "1.5 s", lx: 330, ly: 88 },
        { from: "tap", to: "playing", label: "tap" },
        { from: "playing", to: "stopped", label: "stop" },
        { from: "loading", to: "tap", label: "this browser remembers a screen", lx: 150, ly: 79, elbow: true },
      ],
    },
    {
      type: "list",
      items: [
        "**loading:** the page decides what to do. If the browser remembers a pairing it goes to `tap`; otherwise it asks the server for a code.",
        "**code:** the code and a 15-minute countdown are shown. When the countdown reaches 0, the page goes back to `loading`, which makes a fresh code by itself.",
        "**paired:** a short \"paired\" message for 1.5 seconds, then `tap`.",
        "**tap:** a \"tap to start\" screen. a browser allows full screen only after one tap, so the page waits for it before it starts playing (the next chapter covers playing).",
        "**playing and stopped:** playback is covered in the chapters on the Screens page and on offline playback.",
      ],
    },

    { type: "h4", text: "Step 1: making a code" },
    {
      type: "steps",
      title: "What happens on POST /pairing/generate (no sign-in needed)",
      items: [
        "A rate limit allows **20 codes an hour** from one address. Over the limit, the server answers 429 with a `retryAt` time (when the limit resets). The TV stores that time in `localStorage` (`dfm.screen.codes-retry-at`), shows a countdown, and tries again at that time, even after a reload.",
        "The server sets the end time to **15 minutes from now**.",
        "It builds a code of **8 characters** from the alphabet `ABCDEFGHJKLMNPQRSTUVWXYZ23456789`: the letters without I and O, and the digits without 0 and 1, so that a person reading a TV from the sofa cannot confuse them. That is 32 symbols, so 32 to the power of 8 is about 1.1 trillion possible codes (40 bits).",
        "It saves a `PairingCode` with the code, the end time and the status `pending`. The code field has a unique index, so if the random code happens to exist already, the database refuses it (error 11000) and the loop makes another one.",
        "It answers 201 with `{ code, expiresAt }`. No `Device` exists yet.",
      ],
    },
    {
      type: "p",
      text: "The code lives in its own collection with a TTL index (chapter 2): MongoDB deletes it at its end time, so abandoned codes disappear by themselves and do not count against the owner's limit of 3 screens.",
    },

    { type: "h4", text: "Step 2: the TV waits and asks" },
    {
      type: "list",
      items: [
        "**The countdown** is calculated from `expiresAt` minus the TV's own clock, then ticks down every second in the browser.",
        "**Polling:** every **2 seconds** the TV calls `GET /pairing/:code/status`. While the code is pending the answer is `{ status: \"pending\" }`. A network error is ignored and the next tick tries again.",
        "**Why polling:** the TV only needs to learn one fact, once. Polling is the simplest thing that works on every old TV browser; the cost is a small request every 2 seconds for up to 15 minutes.",
        "**The TV never gives up:** a failed request to make a code is retried after 3 seconds, because nobody is standing at the TV to press a button.",
      ],
    },

    { type: "h4", text: "Step 3: the owner claims the code" },
    {
      type: "steps",
      title: "What happens on POST /pairing/:code/claim (sign-in needed)",
      items: [
        "On the Player page, the owner opens a free screen slot, types the code (the box changes letters to capitals, keeps only letters and digits, and stops at 8 characters) and presses the pair button.",
        "The client sends `{ name, type }` with the Bearer token of chapter 1.",
        "The server looks up the code. If it does not exist or its status is not `pending`, the answer is 400 \"Invalid or already-claimed code\". If its end time has passed, 400 \"Code has expired\" (the check is needed because the TTL deletion can be up to a minute late).",
        "It counts the user's devices. At 3 or more, the answer is 403 \"Screen limit reached (3 max)\".",
        "It creates the `Device` with the name, the type and the owner `req.user.id`. The model gives the device its random `accessToken` (32 bytes as hex).",
        "It marks the code `claimed` and stores the new `deviceId` on it, then answers 201 with the device.",
      ],
    },

    { type: "h4", text: "Step 4: the TV learns who it is" },
    {
      type: "steps",
      title: "The next status call after the claim",
      items: [
        "`GET /pairing/:code/status` finds the code and populates its `deviceId`, asking explicitly for the `accessToken` field (it is `select: false` and is normally never returned).",
        "A claimed code answers `{ status: \"claimed\", screenToken, screenName }`.",
        "The TV stores `{ screenToken, screenName }` in `localStorage` under `dfm.screen.pairing` (this is how the browser \"remembers\" the screen), and moves to `paired`, then `tap`.",
        "From now on every call from this screen uses the token in the address (`/player/<token>`, `/connect`, `/exists`, `/unpair`, `/disconnect`), never the database id.",
      ],
    },

    { type: "h4", text: "Coming back: how the TV remembers its pairing" },
    {
      type: "steps",
      title: "What /screens does when it opens and finds a stored pairing",
      items: [
        "It reads `dfm.screen.pairing` from `localStorage`. If there is no token, it makes a new code (step 1).",
        "If there is a token, it calls `GET /devices/:token/exists`. The server looks the token up and answers `{ exists: true, name }`; the name is sent so a rename in the app shows on the TV.",
        "**Exists:** the page goes straight to `tap`. No new code, no sign-in.",
        "**404, the owner deleted the screen:** the page clears the stored pairing, erases the offline files of that screen (`forgetScreen`), and starts a new pairing with a fresh code.",
        "**The server cannot be reached (no internet):** the screen still knows who it is, so it goes on to `tap` and plays from the files and manifest saved earlier (the offline chapter).",
      ],
    },
    {
      type: "list",
      items: [
        "**Unpair on the TV:** the \"unpair\" link calls `DELETE /devices/:token/unpair`, which deletes the device and its assignments, then the page clears its memory and shows a new code. The token alone is enough for this call; no sign-in is needed.",
        "**Delete in the app:** the owner can delete the screen from the Player page. The TV finds out the next time it opens, by the 404 above.",
      ],
    },

    { type: "h4", text: "Why it is built this way" },
    {
      type: "table",
      head: ["Choice", "The reason", "What it costs"],
      rows: [
        ["A short code typed on another device", "A TV has no keyboard; typing an email and password with a remote is slow and unsafe", "The owner needs a second device and must read the code correctly"],
        ["No `Device` until the code is claimed", "An abandoned code must not use one of the user's 3 screens", "Two collections and a small hand-over step"],
        ["A 15-minute code with a TTL index", "A short life means a seen code is useless soon, and the database cleans itself", "The TV must make a new code every 15 minutes while it waits"],
        ["An alphabet without 0, 1, I and O", "People read the code from a screen", "32 symbols instead of 36 (a little less randomness)"],
        ["Polling every 2 seconds", "Works on every TV browser and needs no extra connection", "Many small requests, and up to 2 seconds of delay"],
        ["A separate screen token, not the code and not the id", "The code is short and temporary; the token is long and permanent and is the only thing a device page needs", "Whoever holds the token controls that screen"],
        ["Rate limit on code creation", "Stops one address from filling the database with codes", "Screens behind one shared address share the limit"],
      ],
    },

    { type: "h4", text: "Questions you will have, answered" },
    {
      type: "list",
      items: [
        "**Why does the TV not just log in?** It has no keyboard, and a signed-in session on a shared TV would be a risk. The code proves that someone who can see the TV is the one who claims it.",
        "**What if two TVs show the same code?** The unique index on `code` makes that impossible: the second insert fails and a new random code is made.",
        "**What if I type the code after 15 minutes?** The claim answers \"Code has expired\" (or \"Invalid\", if the TTL already deleted it), and the TV has already made a new one.",
        "**What happens to the code after the claim?** It stays as `claimed` until its end time, then the TTL deletes it.",
        "**Is the screen token the same as the access token of chapter 1?** No. The access token belongs to a signed-in user and lasts 30 minutes; the screen token belongs to a device and does not expire.",
        "**What if the TV browser clears its storage?** It forgets the token, shows a new code, and the owner pairs again. The old device stays in the account until the owner deletes it.",
      ],
    },

    { type: "h4", text: "What you can learn from this chapter (the basics of each idea)" },
    {
      type: "list",
      items: [
        "**The device authorization pattern:** signing in on a device with no keyboard is a known problem. The standard answer is the **OAuth 2.0 Device Authorization Grant** (RFC 8628): the TV shows a short *user code* and the user enters it on another device; the TV meanwhile polls with a separate, secret *device code*. CastWise is a simple version of the same idea. Netflix, YouTube and smart-TV apps pair this way.",
        "**Polling, long polling, Server-Sent Events and WebSockets:** polling asks again and again at an interval; long polling keeps one request open until there is news; Server-Sent Events let the server push over one HTTP connection; WebSockets give a two-way channel. For one fact needed once, polling is enough.",
        "**Randomness:** a normal random function (`Math.random`) is predictable if someone knows its state. A secret must come from a cryptographically secure generator (`crypto.randomInt`, `crypto.randomBytes`). \"Entropy\" is the number of bits of unpredictability: 8 characters from 32 symbols is 40 bits.",
        "**Race conditions and atomic operations:** when two requests read the same state and both act on it, you get two results where there should be one. The fix is an operation that checks and changes in one step, such as `findOneAndUpdate` with the condition in the filter.",
        "**Rate limiting:** counting requests per client in a time window (a fixed window here; also sliding window and token bucket). Know what happens when many users share one address.",
        "**State machines:** the /screens page is a small state machine (`loading`, `code`, `paired`, `tap`, `playing`, `stopped`). Naming the states makes a screen easy to reason about and to log.",
        "**Credentials in URLs:** the screen token sits in the address (`/player/<token>`). Addresses end up in browser history and server logs, so a token there should be treated as exposed to anyone who can read those.",
      ],
    },

    { type: "h4", text: "Issues I can find in the CastWise pairing (state them only if you are asked)" },
    {
      type: "list",
      items: [
        "**The code comes from `Math.random`,** which is not meant for secrets. The space is large (about 1.1 trillion), but the generator should be a secure one.",
        "**The status route is public, has no rate limit, and hands out the screen token.** Anyone who knows or guesses a claimed code, during the rest of its 15 minutes, gets the permanent token of that screen. A guess is unlikely, but nothing slows down someone who tries.",
        "**The token is returned again on every status call** until the code is deleted, not once.",
        "**The claim is not atomic.** Two requests with the same code can both pass the \"pending\" check and create two devices, and the 3-screen count has the same gap.",
        "**The countdown uses the TV's own clock.** The code is shown for `expiresAt` minus the browser's time, so a TV with a wrong clock shows a wrong countdown.",
        "**Screens behind one shared address share the 20 codes an hour,** and one noisy client can use them all.",
        "**The screen token never changes and is stored in plain `localStorage`;** the unpair route needs only that token, so anyone who holds it can delete the screen.",
        "**There is no check that the person claiming is looking at the TV** beyond knowing the code (for example, no name or preview of the screen shown before the claim is confirmed).",
        "**There are no automated tests for pairing.**",
      ],
    },

    { type: "h4", text: "How I would improve the pairing (this is the answer to \"what would you change?\")" },
    {
      type: "list",
      items: [
        "**Follow the device-flow design:** give the TV a long secret `deviceCode` for polling, and show only the short `userCode` on screen. Guessing the status route then needs the long secret, not the short code.",
        "**Make the claim atomic:** `findOneAndUpdate({ code, status: \"pending\", expiresAt: { $gt: now } }, { status: \"claimed\" })`; the one request that gets a result continues, the others get \"already claimed\".",
        "**Create the code with `crypto.randomInt`,** and rate-limit the status route by address.",
        "**Give the token once:** after the TV has read it, delete the code (or clear the `deviceId`), so a second poll finds nothing.",
        "**Send `expiresInSeconds` from the server** so the countdown does not depend on the TV's clock.",
        "**Show a confirmation** (the screen name and a small preview) before the claim completes, and put a hash of the screen token in the database, as with the other tokens.",
        "**Test the flow** with `supertest`: generate, claim, status, the expired code, the 4th screen, and two claims at once.",
      ],
    },

    { type: "h4", text: "Questions the interviewer may ask about pairing, with answers of 5 to 7 lines" },
    { type: "h4", text: "1. How does a TV get paired to a user in your app?" },
    {
      type: "say",
      text: "The TV opens a public page that asks the server for a short code. The server makes an 8-character code valid for 15 minutes, stores it as pending and returns it, and the TV shows it. The owner, who is signed in on another device, types the code in the app, and the server creates a Device for that user and marks the code as claimed. The TV polls the status every 2 seconds, receives the screen token once it is claimed, and saves it in the browser. From then on the TV identifies itself with that token, so it never needs a login.",
    },
    { type: "h4", text: "2. Why a pairing code, and not a login on the TV?" },
    {
      type: "say",
      text: "A TV has a remote, not a keyboard, so typing an email and a password is slow and easy to get wrong. A shared screen should also not hold a user session. The code moves the typing to a device the owner already trusts and keeps the TV unauthenticated until the claim. This is the same idea as the OAuth device flow that smart-TV apps use. The price is that the owner needs a second device.",
    },
    { type: "h4", text: "3. How is the code generated, and is it secure?" },
    {
      type: "say",
      text: "It is 8 random characters from a 32-symbol alphabet without confusing characters like 0, O, 1 and I, so there are about 1.1 trillion codes. A unique index guarantees that two live codes are never equal, and the code expires after 15 minutes. One weakness is that it uses `Math.random`, which is not cryptographically secure; I would switch to `crypto.randomInt`. A second is that a longer secret should be used for polling, with the short code only for typing.",
    },
    { type: "h4", text: "4. What stops someone from abusing the pairing endpoints?" },
    {
      type: "say",
      text: "Creating codes is limited to 20 an hour per address, and the TV waits for the reset time that the server returns. Codes live only 15 minutes, a TTL index deletes them, and a screen is created only when a signed-in owner claims one, with a cap of 3 screens per user. The gap is the status route: it is public and not rate-limited, and it returns the screen token for a claimed code. I would add a rate limit there and make the token readable only once.",
    },
    { type: "h4", text: "5. What happens if two people claim the same code at once?" },
    {
      type: "say",
      text: "In the current code, both requests can pass the \"pending\" check before either one saves, so two devices could be created and the code would point to the last one. The fix is an atomic update: `findOneAndUpdate` with the status `pending` in the filter, which changes it to `claimed` in one step. Only one request gets the document back and continues. The same applies to the 3-screen count, which I would make part of the same atomic step or enforce in the database.",
    },
    { type: "h4", text: "6. How does the TV remember that it is paired, and what if the owner deletes it?" },
    {
      type: "say",
      text: "After the claim, the TV saves the screen token and name in `localStorage`. When the page opens, it calls the `exists` route with the token. If the screen exists, it goes straight to \"tap to start\" with no code and no login. If the server answers 404, the page clears its memory and its saved files and shows a new code. If the server cannot be reached, it keeps the remembered identity and plays from the saved files, so a network problem never turns a working TV into a pairing screen.",
    },
    { type: "h4", text: "7. Why polling and not WebSockets for the pairing status?" },
    {
      type: "say",
      text: "The TV needs to learn one fact, once, within about 15 minutes. A request every 2 seconds is simple, works on every old TV browser, and needs no extra connection or server state. A WebSocket or Server-Sent Events would give an instant answer, but they add connection handling for something that happens once per screen. After pairing, the app does use a push connection, MQTT, because there the updates keep coming.",
    },
    { type: "h4", text: "8. What would you improve in the pairing?" },
    {
      type: "say",
      text: "First, I would split the code in two as the device flow does: a short code for typing and a long secret for polling. Second, I would make the claim atomic and rate-limit the status route. Third, I would create the code with `crypto.randomInt`, return the token once, and take the countdown from the server instead of the TV's clock. Fourth, I would show the owner a confirmation with the screen name before the claim completes. Last, I would add tests for these cases, because pairing has none today.",
    },

    { type: "h4", text: "Where the code is" },
    {
      type: "table",
      head: ["What", "File"],
      rows: [
        ["Make, check and claim a code", "`server/controllers/pairingController.js`"],
        ["The routes and the 20-an-hour limit", "`server/routes/pairingRoutes.js`"],
        ["The code and its TTL index", "`server/models/PairingCode.js`"],
        ["The screen token and the `exists` and `unpair` routes", "`server/models/Device.js`, `server/controllers/deviceController.js`"],
        ["The states, the polling and the remembered pairing", "`client/src/hooks/usePairing.js`"],
        ["What the browser stores", "`client/src/utils/screens/screenStorage.js`"],
        ["The calls to the server", "`client/src/api/pairing.js`"],
        ["The owner types the code", "`client/src/hooks/useScreenSlots.js` (`handlePair`)"],
        ["The page that shows each state", "`client/src/pages/Screens.jsx`, `client/src/components/screens/stage/`"],
      ],
    },
  ],
};
