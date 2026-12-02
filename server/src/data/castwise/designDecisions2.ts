// System design and decisions, module 2: identity and security. Decisions 3 (sign-in), 6 (screen identity) and 9 (the upload check).
// The facts come from the real code and from chapters 1, 3, 4, 9 and 10 of "How CastWise works".

import { decisionLesson } from "./designHelpers";

const G2 = "2. Identity and security";

export const DECISION_3 = decisionLesson({
  id: "d3-signin",
  group: G2,
  level: "core",
  short: "Decision 3: Sign-in, tokens",
  heading: "Decision 3: sign-in (an access token in memory, an httpOnly refresh cookie, the API behind the front end)",
  problem: [
    "Keep a user **signed in** without exposing the token to a **cross-site scripting (XSS)** bug, and without asking for the password every few minutes.",
  ],
  options: [
    ["The token in `localStorage`", "Easy; survives a reload", "Any script that gets injected into the page can read it, so one XSS bug steals the session"],
    ["A short access token in memory plus a long refresh token in an httpOnly cookie", "A stolen access token works for at most 30 minutes; scripts cannot read the cookie", "A reload loses the token, so one extra request is needed at start"],
    ["A server session and a cookie only", "Easy to revoke; no token handling in the browser", "A session store on the server, and CSRF protection becomes essential"],
  ],
  choice: [
    "A **30-minute access token** in a JavaScript variable (never `localStorage`) and a **1-day refresh token** in an `httpOnly`, `secure`, `sameSite: strict` cookie. Two different secrets sign them.",
    "A 401 makes the client call `/auth/refresh` once and retry the request. A page reload starts by calling `/auth/refresh`. A \"your session ends\" window appears 5 minutes before the end for an idle user.",
    "**The API is served through each front end** (a Render rewrite from `/api/*`), so the browser sees one address and the `strict` cookie is same-site. The alternative, `SameSite=None`, breaks in browsers that block third-party cookies.",
    "The passwords are hashed with `bcrypt`; sign-in has a rate limit (10 in 15 minutes) and a lock after five failures.",
  ],
  tradeoffs: [
    "One extra request on reload, and a proxy hop that needs `trust proxy` set to the right number (`TRUST_PROXY_HOPS`) so the rate limits see real addresses.",
    "The refresh token is not stored on the server, so a logout cannot cancel it, and it is not rotated.",
    "`protect` trusts the token and never looks at the database, so a deleted user works until the token expires.",
    "The lock lets anyone lock a victim's account with five wrong passwords.",
  ],
  scale: [
    "**Stateless tokens scale well:** any server instance can verify a request. That is the advantage of a token over a server session.",
    "**Rate limits:** the default store is **in the memory of one process**. With several instances each counts alone, so the limit is multiplied. Use a shared store such as Redis.",
    "**Revocation:** store a hashed refresh token per device, rotate it on every use and detect reuse. That gives a real logout and \"sign out everywhere\".",
    "**Stronger sign-in:** a second factor, passkeys, or \"Sign in with Google\", and a check against leaked passwords.",
  ],
  asked: [
    "\"How do you keep a user signed in, and where do you store the token?\"",
    "\"How does your design handle XSS and CSRF?\"",
    "\"Why is the API served through the front end?\"",
    "\"What happens when the access token expires?\"",
  ],
  strong: [
    "Name the threat first: XSS reading a stored token.",
    "Describe the two tokens and where each lives, and why.",
    "Describe the refresh flow: a 401, one refresh, one retry, and the reload.",
    "Explain the same-site problem and the rewrite.",
    "Say the weak points and the fix (rotate and store the refresh token).",
  ],
  traps: [
    "\"JWT in localStorage is fine.\" Be ready to explain why it is the weaker choice.",
    "Mixing up XSS (a script runs in your page) and CSRF (another site makes the browser send your cookie).",
    "Saying the design is perfectly secure. Name what it does not solve.",
  ],
  followUps: [
    [
      "How does your choice handle XSS and CSRF?",
      "For XSS, the access token is in a variable that an injected script cannot easily reach, and the refresh token is in an httpOnly cookie that scripts cannot read, so a stolen token is short-lived. For CSRF, the cookie is `sameSite: strict` so another site cannot make the browser send it, and data routes need the Bearer header, which another site cannot add.",
    ],
    [
      "What if the refresh cookie is stolen?",
      "It is valid for a day and cannot be cancelled, because the server does not store it. The fix is to store a hashed refresh token for each device, rotate it on every use, and treat reuse of an old one as theft.",
    ],
    [
      "Why serve the API through the front end?",
      "With two addresses, the browser sees two sites and never sends a `strict` cookie, so \"stay signed in\" failed in production while it worked locally. A Render rewrite gives the browser one address. The alternative, `SameSite=None`, fails in browsers that block third-party cookies.",
    ],
    [
      "Why 30 minutes?",
      "It is a balance. Shorter means more refreshes and less damage from a stolen token; longer means fewer requests and more risk. Because the refresh is silent, a short life costs the user nothing, so I would even shorten it if `protect` does not check the database.",
    ],
  ],
  say: "A script injected into the page cannot read an httpOnly cookie, or a variable it cannot reach, so a stolen token is short-lived. I paid for that with one refresh request on reload. The weak point is that the refresh token is not stored or rotated, and I know how to fix that.",
});

export const DECISION_6 = decisionLesson({
  id: "d6-screen-identity",
  group: G2,
  level: "deeper",
  short: "Decision 6: Screen identity",
  heading: "Decision 6: screen identity (a long random token, not the database id)",
  problem: [
    "The player page calls the server **without a user login**, so something must prove which screen is calling.",
  ],
  options: [
    ["The MongoDB `_id`", "Already exists", "It is guessable in shape, appears in other responses, and is an identifier, not a proof"],
    ["A long random token", "Unguessable; separate from the record id; can be replaced", "It is a permanent secret and must be protected"],
    ["A signed token (a JWT) per screen", "Can carry claims and an expiry", "More machinery; a permanent screen then needs renewal"],
  ],
  choice: [
    "Each screen gets a 32-byte random `accessToken` (64 hex characters) from `crypto.randomBytes`, stored with `select: false` so a normal query never returns it.",
    "The token is used on every unauthenticated player call (`/connect`, `/exists`, `/unpair`, `/disconnect`) and in the page address `/player/<token>`.",
    "The database id is still used inside the app for the owner's routes, and for the screen's MQTT topics after the connect call returns it.",
  ],
  tradeoffs: [
    "A leaked token lets someone act as that screen, and it **never changes**.",
    "The token is in a URL, which ends up in logs and history, and the unpair route needs only the token.",
    "The token is stored in plain text, while the user's reset tokens are hashed.",
  ],
  scale: [
    "**Hash the token** in the database and compare hashes, like a password.",
    "**Rotate it**, so a leaked token stops working, and let the owner replace it.",
    "**Move it to a header** and keep it out of logs.",
    "**Narrow its power:** a screen token should connect and report, not delete the screen.",
    "**Per-screen broker credentials** so the same identity protects the messaging too.",
  ],
  asked: [
    "\"How does a screen prove who it is?\"",
    "\"Why not use the database id?\"",
    "\"What if the token leaks?\"",
  ],
  strong: [
    "Separate the ideas: an id **names** a record; a token **proves** who is calling.",
    "Say how the token is made (32 random bytes) and kept (`select: false`).",
    "Say where it is used.",
    "Say the weak points and the fixes.",
  ],
  traps: [
    "Saying the id is secret. It is not.",
    "Forgetting that a token in a URL leaks.",
    "Not mentioning hashing and rotation.",
  ],
  followUps: [
    [
      "Why not use the id?",
      "An id is an identifier. It shows up in responses, in links and on screens, and nobody promises it is unguessable. A token made from 32 random bytes is unguessable, and it can be replaced without touching the record. Ids identify records; tokens prove who you are, and they should not be the same thing.",
    ],
    [
      "What if the token leaks?",
      "Today someone could act as that screen, and the only remedy is to delete the screen and pair a new one. I would store a hash of the token, let the owner rotate it, and make the screen token unable to delete the screen.",
    ],
    [
      "Is it fine to have it in the URL?",
      "No. URLs are logged and kept in history. A header is better.",
    ],
  ],
  say: "Ids identify records; tokens prove who you are. They must not be the same thing. My screen token is 32 random bytes, hidden from normal queries; its weaknesses are that it never changes and is in a URL, and I would hash it, rotate it and move it to a header.",
});

export const DECISION_9 = decisionLesson({
  id: "d9-upload-check",
  group: G2,
  level: "deeper",
  short: "Decision 9: Upload check",
  heading: "Decision 9: checking uploads in the browser (free)",
  problem: [
    "Stop inappropriate pictures and videos from being uploaded, with **no money** for a paid scanning service.",
  ],
  options: [
    ["A paid scan on the server (a moderation service)", "Strong, central, cannot be skipped", "Costs money for every file"],
    ["No check at all", "Nothing to build", "Anything can be uploaded to a public screen"],
    ["An open-source image model that runs in the user's browser", "Free; the file never leaves the device before it is checked", "A user can skip it by calling the upload route directly"],
  ],
  choice: [
    "The browser runs an open-source image model (`nsfwjs` with TensorFlow.js, loaded **lazily** as its own chunk of about 5 MB) before the upload. An image is checked once, an animated image or a video on up to **12 frames**.",
    "The block level comes from the owner's own tests (two thresholds at the top of the file).",
    "It **fails open**: if the check cannot run, the file goes through, so a broken model never stops a legitimate upload.",
    "The second layer is **policy**: the Terms of Use, an acceptable-use rule, a report address and deletion of an account on request.",
  ],
  tradeoffs: [
    "It is a **first filter, not a guarantee**: nothing is checked on the server.",
    "Any model has false positives and false negatives.",
    "It costs the visitor CPU and a 5 MB download on first use.",
  ],
  scale: [
    "**Upload straight to the media service** with a signed request, and moderate **after** the upload through a webhook, keeping a file hidden (quarantined) until approved.",
    "**A server-side model or a moderation API** for the cases that matter, with a queue and workers.",
    "**A report and review flow** for the owner and for the operator, with an audit log.",
    "**Rate limits and size caps** on uploads, and storage cost control.",
  ],
  asked: [
    "\"How do you stop inappropriate uploads?\"",
    "\"Can that be bypassed?\"",
    "\"What would you do with a budget?\"",
  ],
  strong: [
    "State the constraint: no money.",
    "Name the options with their cost.",
    "Describe what runs where, and the thresholds that were tuned.",
    "Say plainly that it is a first filter, and name the second layer.",
    "Say what you would build with a budget.",
  ],
  traps: [
    "Calling a client-side check a security control. It can be skipped.",
    "Not saying what \"fails open\" means and why it was chosen.",
    "Forgetting the policy and the process around it.",
  ],
  followUps: [
    [
      "Can a user bypass it?",
      "Yes. The check runs in the browser, so someone who calls the upload route directly skips it. That is why it is a first filter and why there is a second layer: the Terms, a report address and account deletion.",
    ],
    [
      "What does fail open mean, and why?",
      "If the check itself fails (the model cannot load, an unsupported browser), the upload is allowed. The alternative, failing closed, would block every upload when the check breaks. For a small app a broken check should not stop legitimate use, but I record that choice.",
    ],
    [
      "What would you do with a budget?",
      "Upload directly to the media service, moderate after the upload with a service or a server-side model through a webhook, hide the file until it is approved, and add a report-and-review flow with an audit log.",
    ],
  ],
  say: "It is a first filter, not a guarantee, and I documented the second layer. It is free and private, and with a budget I would moderate on the server, after the upload, and hide a file until it is approved.",
});
