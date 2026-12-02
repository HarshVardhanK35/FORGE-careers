// How CastWise works, chapter 1: authentication and tokens. Written from the real code (server: authController, User model,
// middleware/auth, authRoutes; client: apiClient, AuthContext, ProtectedRoute, SessionExpiryWarning, sessionExpiry, sessionHint).

import type { CastwiseSection } from "./types";

export const HOW_AUTH: CastwiseSection = {
  id: "auth",
  heading: "1. Authentication and tokens: how a user signs in and stays signed in",
  short: "1. Authentication",
  blocks: [
    {
      type: "p",
      text: "This chapter explains the whole sign-in system of CastWise in order: what is stored where, how sign-up and login work, how a request proves who sent it, how the session is renewed without asking again, and why each choice was made. Read it top to bottom once. After that, use the sections as a reference whenever you have a doubt.",
    },

    { type: "h4", text: "The big picture" },
    {
      type: "p",
      text: "A user proves who they are once, with an email and a password. After that, the browser proves it on every request with a **token**: a small signed piece of text that the server created. Because a token expires quickly (30 minutes), a second, longer-lived token (the **refresh token**, 1 day) is used to get a new short one without asking for the password again.",
    },
    {
      type: "diagram",
      label: "The pieces of the sign-in system",
      text: [
        "Browser (React)                 Express server",
        "---------------                 --------------",
        "access token                    /auth/register, /auth/login",
        " (variable in memory)           /auth/refresh,  /auth/logout",
        "refresh token                   /auth/me, /auth/verify-email",
        " (httpOnly cookie, hidden       middleware: protect, requireAdmin",
        "  from JavaScript)                      |",
        "session hint                            v",
        " (a flag in localStorage,       MongoDB: User",
        "  no secret in it)                 password: bcrypt hash",
        "                                   tokens: SHA-256 hash",
      ].join("\n"),
    },

    { type: "h4", text: "What is stored where, and why" },
    {
      type: "table",
      head: ["Thing", "Where it lives", "How long", "Why there"],
      rows: [
        ["Access token", "A JavaScript variable in `apiClient.js` (memory only)", "30 minutes", "Much harder for an injected script to reach than `localStorage`, which any script on the page can read; it also vanishes when the tab closes"],
        ["Refresh token", "An httpOnly cookie named `refreshToken`", "1 day", "JavaScript cannot read an httpOnly cookie; the browser sends it by itself to the API only"],
        ["Session hint", "`localStorage`, key `castwise-had-session`, value `1`", "Until sign-out", "A harmless flag that says this browser had a session, so the app does not wake a sleeping server for a visitor who never signed in; it holds no token and no user data"],
        ["Return address", "`sessionStorage`, key `castwise:return-to`", "Until the next sign-in", "After a session ends, the user comes back to the page they were on; only in-app paths are accepted"],
        ["Password", "MongoDB, as a `bcrypt` hash (`select: false`)", "For ever", "A hash cannot be turned back into the password; a database leak does not reveal passwords"],
        ["Verification and reset tokens", "MongoDB, as a SHA-256 hash (`select: false`) with an expiry", "24 hours and 1 hour", "The raw token goes only in the email link; the database holds a hash, so a leak does not give working links"],
      ],
    },

    { type: "h4", text: "Sign-up" },
    {
      type: "steps",
      title: "What happens on POST /auth/register",
      items: [
        "A rate limit allows 5 sign-ups an hour from one address (`registerLimiter`).",
        "The server checks the password rule: at least 8 characters, one digit and one uppercase letter (`isPasswordStrong`). The client checks the same rule live, but the server never trusts the client.",
        "It creates the `User` with a generated username. A `pre('save')` hook in the model hashes the password with `bcrypt` (cost 10) before it is written, and only when the password changed (`isModified`).",
        "It makes a verification token: 32 random bytes written as hex. Only the SHA-256 hash of the token and a 24-hour expiry are stored on the user.",
        "It emails a link `CLIENT_URL/verify-email?token=<raw token>`. If the email cannot be sent, the answer is 500 with a message that the account exists and the user can use \"Resend verification\".",
        "It answers 201 with the user, with the password removed. A duplicate email gives 409 (the unique index on `email` is the real guard).",
      ],
    },
    {
      type: "steps",
      title: "What happens on GET /auth/verify-email?token=...",
      items: [
        "The server hashes the token from the link with SHA-256 and looks for a user with that hash whose expiry is still in the future.",
        "If found, it sets `emailVerified` to true and clears the token and its expiry. If not, the answer is 400 \"Invalid or expired verification link\".",
        "`POST /auth/resend-verification` (5 an hour) makes a fresh token for an unverified account.",
      ],
    },

    { type: "h4", text: "Login" },
    {
      type: "lifelines",
      label: "The login as a picture: who talks to whom, from top to bottom",
      actors: ["Browser", "Server", "MongoDB"],
      steps: [
        { from: "Browser", to: "Server", text: "email + password" },
        { from: "Server", to: "Server", text: "rate limit: 10 tries / 15 min" },
        { from: "Server", to: "MongoDB", text: "find the user" },
        { from: "MongoDB", to: "Server", text: "the user", reply: true },
        { from: "Server", to: "Server", text: "no user: 401 | 5+ fails: 423" },
        { from: "Server", to: "Server", text: "bcrypt.compare(password, hash)" },
        { from: "Server", to: "MongoDB", text: "wrong: attempts + 1" },
        { from: "Server", to: "MongoDB", text: "right: attempts = 0" },
        { from: "Server", to: "Server", text: "email not verified: 403" },
        { from: "Server", to: "Server", text: "sign access + refresh token" },
        { from: "Server", to: "Browser", text: "token + user + cookie", reply: true },
      ],
    },
    {
      type: "p",
      text: "The same login, step by step with every detail:",
    },
    {
      type: "sequence",
      label: "POST /auth/login, from the click to the tokens",
      steps: [
        { from: "Browser", to: "Server", text: "Sends the email and the password." },
        { from: "Server", to: "Server", text: "Rate limit: 10 tries in 15 minutes." },
        { from: "Server", to: "MongoDB", text: "Finds the user, with the `password` and `failedLoginAttempts` fields." },
        { from: "MongoDB", to: "Server", text: "Returns the user." },
        { from: "Server", to: "Server", text: "No user: answers **401** \"Invalid credentials\". Five or more failed attempts already: answers **423** (locked)." },
        { from: "Server", to: "Server", text: "Compares the password with the hash: `bcrypt.compare(password, hash)`." },
        { from: "Server", to: "MongoDB", text: "Wrong password: adds 1 to the attempts. On the 5th wrong try it also sends the reset email and answers **423**; otherwise **401**." },
        { from: "Server", to: "MongoDB", text: "Right password: sets the attempts back to 0." },
        { from: "Server", to: "Server", text: "Email not verified: answers **403**." },
        { from: "Server", to: "Server", text: "Signs the access token (30 minutes) and the refresh token (1 day)." },
        { from: "Server", to: "Browser", text: "Body: the access token and the user. Cookie: the refresh token." },
      ],
    },
    {
      type: "list",
      items: [
        "**Same answer for a wrong email and a wrong password:** both give 401 \"Invalid credentials\", so an attacker cannot learn which emails have accounts.",
        "**The lock:** five wrong passwords lock the account (423). On the fifth, the server also makes a reset token (valid 1 hour) and emails an \"account locked\" message with a reset link. A successful password reset clears the counter.",
        "**The email check comes after the password check:** an unverified user with the right password gets 403 \"Please verify your email\".",
        "**The access token** is a JWT signed with `JWT_SECRET`. Its payload holds `{ id, role }` and it expires in 30 minutes.",
        "**The refresh token** is a JWT signed with a different secret, `REFRESH_TOKEN_SECRET`. Its payload holds only `{ id }` and it expires in 1 day. Two secrets mean a token of one kind cannot be used as the other.",
        "**The cookie:** `httpOnly` (no JavaScript access), `secure` in production (HTTPS only), `sameSite: strict` (sent only from the same site), and `maxAge` of 1 day.",
        "**The answer body** has the access token and a few safe user fields (`id`, `firstName`, `lastName`, `role`, `emailVerified`). The refresh token is never in the body, only in the cookie.",
      ],
    },

    { type: "h4", text: "Using the access token on every request" },
    {
      type: "steps",
      title: "How a protected route knows who you are",
      items: [
        "The client's `apiClient.js` adds the header `Authorization: Bearer <access token>` to every request, taking the token from its memory variable.",
        "The `protect` middleware reads the header, takes the part after \"Bearer\", and verifies the signature and the expiry with `JWT_SECRET`.",
        "If it is valid, the decoded payload (`{ id, role }`) is put on `req.user` and the route runs. If the header is missing or the token is bad or expired, the answer is 401.",
        "`requireAdmin` runs after `protect` on admin routes and answers 403 when `req.user.role` is not `admin`.",
        "Every controller then compares `req.user.id` with the owner of the record it touches (this is how a user cannot read another user's playlists).",
      ],
    },
    {
      type: "note",
      label: "401 and 403 are different",
      text: "**401** means \"I do not know who you are\" (no token, a bad token, an expired token). **403** means \"I know who you are, and you are not allowed\" (a record of someone else, or an admin route). The client reacts to a 401 by trying a refresh; it never does that for a 403.",
    },

    { type: "h4", text: "Renewing the session without asking again (silent refresh)" },
    {
      type: "diagram",
      label: "What apiClient does when the access token has expired",
      text: [
        "request(url)",
        "    |",
        "    v",
        "send it with  Authorization: Bearer <access token>",
        "    |",
        "    +-- answer is not 401 --------------> return the answer",
        "    |",
        "    +-- answer is 401 and not yet retried",
        "            |",
        "            v",
        "   POST /auth/refresh  (the browser sends the refresh cookie)",
        "            |",
        "            +-- new access token --> keep it in memory,",
        "            |                        repeat the ORIGINAL request once",
        "            |",
        "            +-- no token (cookie missing or expired)",
        "                    |",
        "                    v",
        "   forget the token, remember the page (return-to),",
        "   go to  /login?expired=1",
      ].join("\n"),
    },
    {
      type: "list",
      items: [
        "**The refresh route** reads the cookie, verifies it with `REFRESH_TOKEN_SECRET`, loads the user, and signs a new 30-minute access token. It never needs the password.",
        "**Why only one retry:** a second 401 after a successful refresh means something else is wrong; looping would never end.",
        "**The login page** reads `?expired=1` and shows a message that the session ended, and after the next sign-in `takeReturnTo` sends the user back to the page they were on (only an in-app path is accepted, never another site).",
      ],
    },

    { type: "h4", text: "Staying signed in after a page reload" },
    {
      type: "p",
      text: "A reload wipes JavaScript memory, so the access token is gone. The refresh cookie is still in the browser, so the app uses it first, before showing anything private.",
    },
    {
      type: "diagram",
      label: "AuthContext when the app starts",
      text: [
        "app starts  (loading = true only if the session hint exists)",
        "    |",
        "    +-- no hint ---------------> not signed in, show the landing page",
        "    |                            at once (the server may be asleep)",
        "    v",
        "POST /auth/refresh  (cookie sent automatically)",
        "    |",
        "    +-- failed or server down --> clear the hint, not signed in",
        "    |",
        "    +-- new access token --> keep it in memory",
        "            |",
        "            v",
        "        GET /auth/me  (Bearer token) --> user saved in the context",
        "            |",
        "            v",
        "        loading = false, ProtectedRoute shows the page",
      ].join("\n"),
    },
    {
      type: "list",
      items: [
        "**`ProtectedRoute`** shows a loading screen while `loading` is true (after 4 seconds it adds \"Waking up the server, this can take a minute\"), redirects to `/login` when there is no token (remembering where the user was), and otherwise shows the page. Without the loading state, a signed-in user would flash the login page on every reload.",
        "**The try/catch around the refresh matters:** if the server is unreachable, the code must still set `loading` to false, or the app would stay blank for ever.",
        "**The session hint** is only a speed-up. A visitor who never signed in has no hint, so the app skips the call to a sleeping server and shows the landing page immediately.",
      ],
    },

    { type: "h4", text: "The \"Your session ends in m:ss\" warning" },
    {
      type: "steps",
      title: "How `SessionExpiryWarning` behaves",
      items: [
        "It reads the expiry time from the access token itself (the browser decodes the payload; the signature is not needed for that, because it only reads `exp`).",
        "Every second, and again when a hidden tab comes back, it checks how many seconds are left.",
        "With more than 5 minutes left, nothing happens.",
        "Within the last 5 minutes, **an active user** (a click, a key, a scroll or a touch in the last 2 minutes) is renewed quietly with the refresh cookie and never sees a message.",
        "An **idle user**, or one whose quiet renewal failed, sees the window \"Your session ends in m:ss\" with **Stay signed in** (renews with the refresh cookie) and **Sign out now**. Escape and a click outside do not close it.",
        "At 0:00 the user is sent to `/login?expired=1` with the current page remembered.",
        "The warning is **switched off on the device pages** (`/screens` and `/player/<token>`), because a TV is not a signed-in person and must never be sent to the sign-in page. The owner's `/player` management page keeps it.",
      ],
    },

    { type: "h4", text: "Logout, and the forgotten password" },
    {
      type: "list",
      items: [
        "**Logout:** the client calls `POST /auth/logout`, which clears the `refreshToken` cookie, then forgets the access token, the user and the session hint.",
        "**Forgot password:** `POST /auth/forgot-password` (5 an hour) makes a random token, stores only its SHA-256 hash and a 1-hour expiry, and emails the link `CLIENT_URL/reset-password?token=...`.",
        "**Reset password:** `POST /auth/reset-password` checks the new password rule, hashes the link's token and finds a user whose hash matches and whose expiry is in the future, sets the new password (the model hashes it), clears the token, and resets the failed-login counter to 0.",
        "**Admin:** `GET /auth/users` and `DELETE /auth/users/:id` need `protect` and `requireAdmin`. An admin cannot delete their own account. Deleting a user also removes their screens, assignments, feedback, playlists and content, and the uploaded files of that content.",
      ],
    },

    { type: "h4", text: "Why it is built this way" },
    {
      type: "table",
      head: ["Choice", "The reason", "What it costs"],
      rows: [
        ["Short access token, long refresh token", "A stolen access token works for at most 30 minutes; the long-lived secret is the cookie that scripts cannot read", "One extra request when the token expires or the page reloads"],
        ["Access token in memory, not `localStorage`", "A cross-site scripting bug can read everything in `localStorage` but cannot reach a closed-over variable", "A reload loses it, so the app must refresh at start"],
        ["httpOnly + `sameSite: strict` cookie", "JavaScript cannot read it, and the browser sends it only from the same site, which blocks cross-site request forgery", "It is not sent between different sites, so the API is served through the frontend (the \"Stay signed in\" fix)"],
        ["Two different secrets", "A token of one kind cannot pass as the other", "Two secrets to keep safe"],
        ["Hash tokens and passwords", "A database leak does not give working links or passwords", "A reset link cannot be shown again; a new one is made"],
        ["Same 401 for wrong email and wrong password", "An attacker learns nothing about which emails exist", "A real user gets a less specific message"],
        ["Lock after 5 failures + rate limits", "Slows guessing a password by trial", "A real user can lock themselves out and must reset the password"],
      ],
    },

    { type: "h4", text: "Questions you will have, answered" },
    {
      type: "list",
      items: [
        "**Why do I need two tokens?** One token cannot be both short-lived and convenient: if it lives long, a theft is dangerous; if it lives short, the user would sign in every 30 minutes. The short one is used on every request, the long one only to get a new short one.",
        "**What can a thief do with a stolen access token?** Act as the user for at most 30 minutes. With a stolen refresh cookie, they could renew until it expires (1 day); that is why it is httpOnly and same-site.",
        "**Can the client read the access token?** Yes, it is in memory and the client decodes `exp` to know when it ends. It can read it; a page script that was *injected* has a hard time finding a closed-over variable, which is the difference from `localStorage`.",
        "**Why bcrypt for passwords but SHA-256 for the email tokens?** A password is chosen by a human, so it can be guessed, and `bcrypt` is deliberately slow to make guessing costly. A token is 32 random bytes, which cannot be guessed, so a fast hash is enough.",
        "**What does status 423 mean?** \"Locked\": the account has five failed attempts and cannot log in until the password is reset.",
        "**What happens with two tabs?** They share the same cookie, so either tab can refresh; each tab has its own memory token, and each renews when it needs to.",
        "**Where does the user's role come from on each request?** From the access token payload (`role`). A role changed in the database applies only when a new access token is made.",
        "**Why is the refresh route not behind `protect`?** Because it is used exactly when the access token is no longer valid; it is protected by the refresh cookie instead.",
      ],
    },

    { type: "h4", text: "Where the code is" },
    {
      type: "table",
      head: ["What", "File"],
      rows: [
        ["Sign-up, login, refresh, logout, reset, verify", "`server/controllers/authController.js`"],
        ["Routes and rate limits", "`server/routes/authRoutes.js`"],
        ["Password hashing and the compare method", "`server/models/User.js`"],
        ["`protect` and `requireAdmin`", "`server/middleware/auth.js`"],
        ["The access token variable, Bearer header, silent refresh", "`client/src/api/apiClient.js`"],
        ["Restoring the session on reload", "`client/src/context/AuthContext.jsx`"],
        ["The route guard", "`client/src/components/auth/ProtectedRoute.jsx`"],
        ["The session warning window", "`client/src/components/auth/SessionExpiryWarning.jsx`"],
        ["Token expiry reading and the return address", "`client/src/utils/session/sessionExpiry.js`"],
        ["The session hint", "`client/src/utils/session/sessionHint.js`"],
      ],
    },

    { type: "h4", text: "What you can learn from this chapter (the basics of each idea)" },
    {
      type: "list",
      items: [
        "**Authentication and authorization:** authentication answers \"who are you?\" (a password, a token); authorization answers \"what may you do?\" (a role, owning the record). A wrong or missing identity gives 401; a known identity without permission gives 403.",
        "**Server session or token:** with a server session, the server keeps the user's state and gives the browser only an id; it can end a session at any time. With a JWT, the state travels inside the token and the server keeps nothing, so it scales easily, but it cannot cancel one token before it expires unless you add a server-side list.",
        "**What a JWT is:** three parts joined by dots, `header.payload.signature`, each written in base64url. It is **signed, not encrypted**: anyone can read the payload, nobody can change it without the secret. So never put a password or a private detail in it.",
        "**Hashing, encryption and signing are different:** a hash (`bcrypt`, SHA-256) goes one way and cannot be reversed; encryption goes both ways with a key; a signature proves who made the data and that nobody changed it. `bcrypt` adds a random salt and is slow on purpose (the cost number), so guessing millions of passwords is expensive.",
        "**XSS and CSRF:** in cross-site scripting (XSS) an attacker's script runs inside your page and can read `localStorage` and every variable it can reach. In cross-site request forgery (CSRF) another site makes the browser send your cookie along with a request. `httpOnly` stops scripts from reading a cookie; `sameSite` stops the browser from sending it from another site.",
        "**Cookie flags:** `httpOnly` (hidden from JavaScript), `secure` (HTTPS only), `sameSite` (`strict` never from another site, `lax` only for top-level links, `none` always, and then `secure` is required), `maxAge`, `path`. Know what each one defends against.",
        "**Rate limiting and lockout:** a rate limit counts requests per client over a time window (CastWise uses the address); a lockout counts failures per account. They defend against password guessing in different ways.",
        "**Other ways to sign in, one line each:** OAuth 2.0 and OpenID Connect (\"Sign in with Google\": another service proves who you are), single sign-on, magic links (a one-time link by email), passkeys (WebAuthn: a key pair on your device, no password), and multi-factor authentication (a second proof such as a code from an app).",
      ],
    },

    { type: "h4", text: "Issues I can find in the CastWise sign-in (state them only if you are asked)" },
    {
      type: "note",
      label: "How to use this list",
      text: "Every point below is taken from how the code behaves in this chapter. In an interview, say the issue and the fix in one breath. Naming a weakness together with its fix shows judgement; naming it without a fix sounds like a surprise.",
    },
    {
      type: "list",
      items: [
        "**The refresh token is not stored on the server.** A logout clears the cookie but cannot cancel a copy of the token; it stays valid for the rest of its day. The server also cannot notice a stolen refresh token being used.",
        "**`protect` trusts the token without looking at the database.** It only verifies the signature and the expiry. A user who is deleted, or whose role is changed, keeps working with the old token for up to 30 minutes.",
        "**Anyone can lock someone else's account.** Five wrong passwords for an email lock that account, and the owner receives a \"locked\" email each time. An attacker needs only the email address.",
        "**Forgot-password and resend-verification say \"No account found\"** and sign-up says 409 for a used email, so an attacker can find out which emails have accounts. Login itself is careful (the same 401 for both cases).",
        "**The password rule is weak:** 8 characters, one digit, one uppercase letter. \"Password1\" passes. There is no check against common or leaked passwords.",
        "**The rate limits count by address.** They work only if the proxy setting is right: behind Render the setting `TRUST_PROXY_HOPS` must match the real number of proxies, or every user shares one counter (too strict) or an attacker can fake the address (too weak).",
        "**Several requests that get a 401 together each start their own refresh call.** `apiClient.js` shares identical GET requests that are in flight, but it does not share the refresh itself. It still works; it just sends extra refresh calls.",
        "**There are no automated tests for the server** (`npm test` is a placeholder), so a change in the sign-in code is checked only by hand.",
        "**There is no second factor** and no \"sign out of every device\".",
      ],
    },

    { type: "h4", text: "How I would improve the sign-in (this is the answer to \"what would you change?\")" },
    {
      type: "list",
      items: [
        "**Store the refresh token, hashed, in the database** with the device and an expiry, and **rotate it on every use** (each refresh gives a new refresh token and invalidates the old one). If an old one is ever used again, treat it as stolen and end all sessions of that user. This also gives \"sign out of every device\" and a real logout.",
        "**Let `protect` check the user cheaply** (a short cache of \"is this user still active and what is the role\"), or make the access token shorter (5 to 10 minutes), so a deleted user or a changed role takes effect quickly.",
        "**Replace the hard lock with progressive delay:** the wait doubles after each failure, per account and per address together, and the email is sent once, not on every lock. A real user is then never locked out for good, and an attacker cannot lock a victim.",
        "**Give the same answer for every email** on forgot-password and resend-verification (\"if an account exists, we sent an email\"), and make registration for a used email look the same.",
        "**Check passwords against a list of leaked passwords** and prefer length over rules (a 12-character phrase is better than \"Password1\").",
        "**Add a second factor or a passkey** for the owner accounts, and optionally \"Sign in with Google\" to avoid keeping passwords at all.",
        "**Add security headers** (`helmet`, a Content-Security-Policy) to make XSS harder, since the access token is in memory and the main risk is a script in the page.",
        "**Write tests with `jest` and `supertest`** for register, login, lock, refresh, logout and reset; and **share one refresh call** between requests that fail together.",
      ],
    },

    { type: "h4", text: "Questions the interviewer may ask about sign-in, with answers of 5 to 7 lines" },
    { type: "h4", text: "1. Walk me through what happens when a user logs in." },
    {
      type: "say",
      text: "The browser sends the email and the password to `POST /auth/login`, which is rate-limited to 10 tries in 15 minutes. The server finds the user and checks that the account is not locked, then compares the password with the `bcrypt` hash. A wrong password adds one to a failure counter; five failures lock the account and send a reset email. A right password clears the counter, and an unverified email is refused with 403. The server then signs a 30-minute access token and a 1-day refresh token with two different secrets. The access token goes in the response body, and the refresh token goes only in an `httpOnly`, `secure`, `sameSite: strict` cookie.",
    },
    { type: "h4", text: "2. Why is the access token in memory and the refresh token in a cookie?" },
    {
      type: "say",
      text: "The two tokens face two different attacks. The access token is sent by JavaScript on every request, so it must be readable by my code; I keep it in a variable, not in `localStorage`, because any script that gets injected into the page can read `localStorage` but cannot easily reach a closed-over variable. The refresh token is the long-lived secret, so I keep it where no script can read it: an `httpOnly` cookie. `sameSite: strict` also stops other sites from making the browser send it. The cost is that a page reload loses the access token, so the app calls the refresh route at start to get a new one.",
    },
    { type: "h4", text: "3. Why JWT and not server sessions?" },
    {
      type: "say",
      text: "A JWT carries the user's id and role inside a signed token, so the server needs no session store and any server instance can verify a request. That suits a small app on a free host that may restart. The price is that I cannot cancel a token before it expires, so I made the access token short, 30 minutes. A server session is simpler to revoke, because I just delete it. For a bigger system I would keep a hashed refresh token in the database, which gives the revocation that a pure JWT lacks.",
    },
    { type: "h4", text: "4. How would you log a user out of every device?" },
    {
      type: "say",
      text: "Today I cannot, because the refresh token is not stored; logout only clears the cookie of that browser. To do it, I would save a hashed refresh token per device in the database. Logging out everywhere would delete all of that user's rows, so no refresh call would succeed any more. The access tokens already issued would work for up to 30 minutes, so I would keep them short, or check a \"valid from\" time on the user. Rotating the refresh token on each use would also tell me when a token was stolen.",
    },
    { type: "h4", text: "5. What are XSS and CSRF, and how does your app handle each?" },
    {
      type: "say",
      text: "XSS is when an attacker's script runs inside my page; it could read `localStorage` and send requests as the user. I reduce the damage by keeping the access token in memory and the refresh token in an `httpOnly` cookie that scripts cannot read; React also escapes values by default. CSRF is when another site makes the browser send my cookie with a forged request. The refresh cookie has `sameSite: strict`, so the browser does not send it from another site, and the data routes need the Bearer header, which another site cannot add. I would add a Content-Security-Policy to make XSS harder still.",
    },
    { type: "h4", text: "6. How do you store passwords, and why bcrypt?" },
    {
      type: "say",
      text: "I never store the password, only a `bcrypt` hash made in a `pre('save')` hook when the password changes. `bcrypt` adds a random salt, so two equal passwords give different hashes, and it is slow on purpose (cost 10), so a thief with the database cannot try billions of guesses quickly. The field has `select: false`, so a normal query never returns it. For reset and verification tokens I use a fast SHA-256 hash instead, because those are 32 random bytes that cannot be guessed. If I started again, I would also check new passwords against a leaked-password list.",
    },
    { type: "h4", text: "7. What happens when the access token expires while the user is working?" },
    {
      type: "say",
      text: "The server answers 401, and `apiClient.js` catches it, calls `POST /auth/refresh` (the browser sends the cookie), saves the new access token and repeats the original request once. The user sees nothing. If the refresh fails, the app forgets the token, remembers the page and goes to `/login?expired=1`. Five minutes before the end, an idle user also gets a \"your session ends\" window, and an active user is renewed quietly. One limit: requests that fail together each start their own refresh; I would make them share one.",
    },
    { type: "h4", text: "8. What would you improve in the authentication?" },
    {
      type: "say",
      text: "First, I would store and rotate a hashed refresh token, which gives a true logout, \"sign out everywhere\" and theft detection. Second, I would replace the hard lock with a growing delay, so nobody can lock a victim's account by guessing. Third, forgot-password and sign-up would give the same answer for every email, so accounts cannot be found out. Fourth, I would add tests with `supertest` for the whole flow, which does not exist yet, and a second factor for the owner. These are the changes I would plan first, in that order, because each one closes a real gap.",
    },
  ],
};
