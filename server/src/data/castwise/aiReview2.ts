// AI-written code review, a course. Module 3: security review. Four lessons, each with a short piece of real CastWise code.
// Public cases were checked against their sources on 2 December 2026 (GitHub's own post of 4 March 2012, the NVD entry of
// CVE-2025-48757, and the Wiz Research report of July 2025); each is described with what its sources agree on, and no more.

import type { CastwiseSection } from "./types";

// ---------------------------------------------------------------------------------------------------------------------------
// 3.1 Mass assignment
// ---------------------------------------------------------------------------------------------------------------------------
export const LESSON_3_1: CastwiseSection = {
  id: "m3-mass-assignment",
  group: "3. Security review",
  level: "core",
  heading: "3.1 Mass assignment: copying the whole request into a record",
  short: "3.1 Mass assignment",
  blocks: [
    {
      type: "p",
      text: "**Mass assignment** means taking everything the client sent and writing it into a record. It is short code, so an AI writes it often: `Object.assign(record, req.body)` or `Model.create(req.body)`. The problem is that the client decides which fields are in the body, not you. Any field of the model can then be set by anybody who is allowed to call the route.",
    },
    { type: "h4", text: "A classic, real incident" },
    {
      type: "p",
      text: "In March 2012, a researcher showed this on **GitHub itself**. A form that let a user update their own public key accepted every field that was sent. He sent his key's update with a different `user_id`, the id of a member of the Rails organization, and the change was accepted, so his key then belonged to that member. GitHub's own post of 4 March 2012 names the cause: the incoming form parameters were not properly checked, a problem known as the **mass-assignment vulnerability**. This was not AI-written code; it is a classic that every developer should know. AI assistants repeat it because the short version is the most common one in the code they learned from.",
    },

    { type: "h4", text: "The code in CastWise" },
    {
      type: "code",
      label: "server/controllers/deviceController.js (updateDevice, shortened)",
      text: [
        "export const updateDevice = async (req, res) => {",
        "  try {",
        "    const device = await Device.findById(req.params.id);",
        '    if (!device) return res.status(404).json({ message: "Screen not found" });',
        "",
        "    if (device.userId.toString() !== req.user.id) {",
        '      return res.status(403).json({ message: "Not your screen" });',
        "    }",
        "",
        "    Object.assign(device, req.body);",
        "    await device.save();",
        "    res.status(200).json(device);",
        "  } catch (error) {",
        "    res.status(400).json({ message: validationMessage(error) });",
        "  }",
        "};",
      ].join("\n"),
    },
    {
      type: "p",
      text: "The owner check is there, and it is correct. The model, in chapter 2 of \"How CastWise works\", has these fields: `name`, `type`, `status`, `lastSeenAt`, `takenOver`, `lastRefreshAt`, `userId` and `accessToken`.",
    },
    {
      type: "note",
      label: "Try first",
      text: "The owner calls `PUT /devices/:id` with a body of their choice. **Which fields could they set that the screen form never offers, and what would each one do?** Think about at least three.",
    },
    {
      type: "reveal",
      summary: "Which fields can the caller set, and what would they do?",
      blocks: [
        {
          type: "table",
          head: ["Field in the body", "What it would do"],
          rows: [
            ["`userId`", "Gives the screen to **another user**, or removes the owner, so the real owner loses access"],
            ["`accessToken`", "Replaces the screen's secret token with a value the caller chose, which breaks the screen that holds the old one, or lets the caller predict the token"],
            ["`status`, `lastSeenAt`, `takenOver`", "Fakes \"online\" and \"taken over\", and can unlock the one-connection rule of chapter 4"],
            ["`lastRefreshAt`", "Resets the \"one refresh a minute\" limit"],
          ],
        },
        {
          type: "p",
          text: "The same line, `Object.assign(x, req.body)`, is in the update routes of **playlists, content and assignments** too. For assignments it matters more: the code re-checks the new `playlistId` but not a new `deviceId`, so an owner could move an assignment onto **someone else's screen**.",
        },
        {
          type: "p",
          text: "**How to fix it: an allow-list.** Name the fields that may change, and validate them. Never copy the body.",
        },
        {
          type: "code",
          label: "A safer version",
          text: [
            "const updateDeviceSchema = z.object({",
            "  name: z.string().trim().min(1).max(30),",
            "  type: z.string().trim().max(20).optional(),",
            "}).strict(); // an extra field is an error, not silently kept",
            "",
            "const data = updateDeviceSchema.parse(req.body);",
            "device.set(data); // only name and type can change",
            "await device.save();",
          ].join("\n"),
        },
        {
          type: "say",
          text: "The update route checks the owner but then copies the whole request body into the record, so a caller can change the owner, the token, the status and the limits. I would allow only the fields the form offers and validate them with a schema, and I would do the same in the playlist, content and assignment updates.",
        },
      ],
    },

    { type: "h4", text: "How to spot it in review" },
    {
      type: "list",
      items: [
        "**Search for the pattern:** `Object.assign(`, `...req.body`, `Model.create(req.body)`, `findByIdAndUpdate(id, req.body)`, `new Model(req.body)`.",
        "**Ask:** \"Which fields of this model must a client never set?\" Compare that list with the model.",
        "**A deny-list is weak.** \"Remove `userId` from the body\" fails when a new sensitive field is added next month. An **allow-list** stays safe.",
        "**Mongoose `strict` mode is not the answer.** It drops fields that are not in the schema, but `userId` **is** in the schema, so it passes.",
        "**Operator injection is a close relative.** With MongoDB, a body such as `{ \"email\": { \"$ne\": null } }` used inside a query changes its meaning. Validate the **type** of each field, not only its presence.",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------------
// 3.2 A missing owner check
// ---------------------------------------------------------------------------------------------------------------------------
export const LESSON_3_2: CastwiseSection = {
  id: "m3-owner-check",
  group: "3. Security review",
  level: "core",
  heading: "3.2 The missing owner check: broken object-level authorization",
  short: "3.2 The missing owner check",
  blocks: [
    {
      type: "p",
      text: "**Authentication** asks \"who are you?\". **Authorization** asks \"may you do this to **this** record?\". The most common serious flaw in web APIs is a route that checks the first and forgets the second: any signed-in user can read or change any record whose id they know or can guess. It is called **broken object-level authorization** (BOLA, also IDOR, \"insecure direct object reference\"), and it is **number one on the OWASP API Security Top 10** (2023 edition).",
    },
    {
      type: "p",
      text: "It is also the flaw that is hardest to see, because nothing breaks. The route works for the owner, and the tests, which use the owner, pass.",
    },

    { type: "h4", text: "Real cases in apps built by AI platforms" },
    {
      type: "table",
      head: ["Case", "What the sources agree on", "What it teaches"],
      rows: [
        [
          "Lovable, CVE-2025-48757 (2025)",
          "The US National Vulnerability Database describes insufficient database row-level security in sites generated by the Lovable platform, which let an **unauthenticated** attacker read or write rows of arbitrary tables. One researcher scanned 1,645 Lovable apps and reported that 170 had exposed data. The record is marked as **disputed**, and the 170 figure is from that researcher's own sample, not a count of all apps",
          "A generated app can look finished and still lack the access rules on its data. Nobody asked the AI for them",
        ],
        [
          "Base44, found by Wiz Research (9 July 2025)",
          "Two undocumented, unauthenticated endpoints (`/auth/register` and `/auth/verify-otp`) on the platform let anyone create a verified account on a **private** app, knowing only the app's id, which is visible in its address. The flaw bypassed single sign-on. The vendor fixed it within a day, and said it found no sign of past abuse",
          "An access check that is missing in one place cancels the strong checks everywhere else",
        ],
      ],
    },
    {
      type: "note",
      label: "Careful with the word \"AI\"",
      text: "In both cases, the **platform** that generates or hosts the apps had the flaw. They show how a missing access rule goes unnoticed in software that was produced quickly. They do not show that every AI-written route has it. In an interview, say what the source says and nothing more.",
    },

    { type: "h4", text: "The code in CastWise" },
    {
      type: "code",
      label: "server/controllers/manifestController.js and server/routes/manifestRoutes.js (shortened)",
      text: [
        "export const getManifestForDevice = async (req, res) => {",
        "  try {",
        "    const manifest = await buildManifestForDevice(req.params.deviceId);",
        "    publishManifestToDevice(req.params.deviceId, manifest);",
        "    res.status(200).json(manifest);",
        "  } catch (err) {",
        '    if (err.message === "Device not found!") {',
        "      return res.status(404).json({ message: err.message });",
        "    }",
        "    res.status(500).json({ message: err.message });",
        "  }",
        "};",
        "",
        'router.get("/:deviceId", protect, getManifestForDevice);',
      ].join("\n"),
    },
    {
      type: "note",
      label: "Try first",
      text: "Compare this route with the update route in lesson 3.1. **What is missing here?** Then find a **second** problem that has nothing to do with permissions.",
    },
    {
      type: "reveal",
      summary: "What is missing, and what is the second problem?",
      blocks: [
        {
          type: "list",
          items: [
            "**There is no owner check.** `protect` only proves that the caller is signed in. Any signed-in user who knows a screen's id gets that screen's manifest: the content addresses and the app settings of someone else's account.",
            "**The second problem: a `GET` that changes the world.** A read request also **publishes** the manifest over MQTT. Requests that only read must have no side effects (browsers, prefetchers and crawlers may repeat them), and here every call also makes the server send a message to the screen.",
            "**Consistency was the clue.** The other routes all do `device.userId.toString() !== req.user.id`. When one route differs from its siblings, ask why. That comparison is one of the fastest review tools there is.",
          ],
        },
        {
          type: "code",
          label: "A safer version",
          text: [
            "export const getManifestForDevice = async (req, res) => {",
            "  const device = await Device.findById(req.params.deviceId).select(\"userId\");",
            "  if (!device) return res.status(404).json({ message: \"Screen not found\" });",
            "  if (device.userId.toString() !== req.user.id) {",
            '    return res.status(403).json({ message: "Not your screen" });',
            "  }",
            "  res.status(200).json(await buildManifestForDevice(device._id)); // read only",
            "};",
            "// a separate POST /devices/:id/send-again does the publishing, with the same owner check",
          ].join("\n"),
        },
        {
          type: "p",
          text: "The deeper fix is to make the check **impossible to forget**: one helper (`loadOwnedDevice(req)`) or one middleware that every route uses, so a new route cannot skip it by accident. A rule that depends on every developer, and every AI, remembering it will be broken sooner or later.",
        },
        {
          type: "say",
          text: "The manifest route checks that the caller is signed in but not that the screen is theirs, so anyone signed in who knows a screen's id can read its manifest. It also publishes on a GET. I would add the owner check, the same as every other route, move the publishing to a separate POST, and put the check in one shared helper so it cannot be forgotten.",
        },
      ],
    },

    { type: "h4", text: "How to find a missing check" },
    {
      type: "steps",
      title: "The review routine for object-level authorization",
      items: [
        "**List every route that takes an id** (`/:id`, `/:deviceId`, a body field such as `playlistId`).",
        "**For each one, find the line that proves the record belongs to the caller.** If you cannot find it, mark the route.",
        "**Compare siblings.** A route that differs from the others of the same kind is a suspect.",
        "**Test it as the wrong user:** sign in as user B and call user A's id. A 403 or 404 is right; a 200 is a finding.",
        "**Check the quiet ways in:** ids inside a body, `populate` that returns another user's records, lists that forget to filter by owner, and admin-only fields.",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------------
// 3.3 Secrets and randomness
// ---------------------------------------------------------------------------------------------------------------------------
export const LESSON_3_3: CastwiseSection = {
  id: "m3-secrets",
  group: "3. Security review",
  level: "core",
  heading: "3.3 Secrets in the browser, and randomness that is not random",
  short: "3.3 Secrets and randomness",
  blocks: [
    {
      type: "p",
      text: "Two quiet mistakes appear again and again in AI-written code. A **secret ends up in code that ships to the browser**, and a value that must be **unguessable is made with an ordinary random function**. Both work perfectly in a demo.",
    },

    { type: "h4", text: "Part 1: the secret that is not secret" },
    {
      type: "code",
      label: "client/src/utils/screens/brokerClient.js",
      text: [
        "export function connectBroker() {",
        '  return mqtt.connect(import.meta.env.VITE_MQTT_WS_URL || "ws://localhost:9001", {',
        "    username: import.meta.env.VITE_MQTT_USERNAME,",
        "    password: import.meta.env.VITE_MQTT_PASSWORD,",
        "    reconnectPeriod: 0,",
        "    connectTimeout: 10000,",
        "  });",
        "}",
      ].join("\n"),
    },
    {
      type: "note",
      label: "Try first",
      text: "This is the code that connects the owner's browser to the message broker. **Where does the password come from when the app is built, and who can read it afterwards?**",
    },
    {
      type: "reveal",
      summary: "Where does the password end up, and who can read it?",
      blocks: [
        {
          type: "list",
          items: [
            "**Vite replaces `import.meta.env.VITE_...` with the real value when it builds.** The password is written into the JavaScript file that every visitor downloads. Anyone can open the developer tools and read it.",
            "**The prefix is the warning.** In Vite, only names that start with `VITE_` reach the browser (`NEXT_PUBLIC_` in Next.js, `REACT_APP_` in older React setups). They exist precisely to be public.",
            "**So the broker login is a shared key, not a secret.** Whoever holds it can connect to the broker, and what they can do depends on the broker's access rules (chapter 5 of \"How CastWise works\").",
            "**The rule:** a secret must never be in anything that is shipped to a browser or an app. If the browser needs something to be protected, the **server** must do it, or give the browser a **short-lived, narrow token** instead of a permanent password.",
          ],
        },
        {
          type: "table",
          head: ["Search for", "Why"],
          rows: [
            ["`VITE_`, `NEXT_PUBLIC_`, `REACT_APP_` followed by `KEY`, `SECRET`, `PASSWORD`, `TOKEN`", "These values are public by design"],
            ["A long string assigned to a variable named `key`, `secret` or `token`", "A **hard-coded** secret. AI assistants sometimes put the example key from their documentation straight into the code"],
            ["A `.env` file in git (`git ls-files | grep env`)", "Secrets committed to the history stay there, even after the file is deleted"],
          ],
        },
        {
          type: "say",
          text: "The broker password is a Vite variable, so it is written into the JavaScript that every visitor downloads. It is a shared key, not a secret. I would keep real secrets on the server only, and give each screen or owner a short-lived token that allows only their own topics.",
        },
      ],
    },

    { type: "h4", text: "Part 2: the code that can be guessed" },
    {
      type: "code",
      label: "server/controllers/pairingController.js",
      text: [
        'const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";',
        "",
        "function generateRandomCode() {",
        '  let code = "";',
        "  for (let i = 0; i < 8; i++) {",
        "    code += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];",
        "  }",
        "  return code;",
        "}",
      ].join("\n"),
    },
    {
      type: "note",
      label: "Try first",
      text: "This makes the pairing code that a TV shows (chapter 3). It is eight characters from a 32-symbol alphabet, which gives about a trillion codes. **Is that function good enough for a value that grants access? What would you change?**",
    },
    {
      type: "reveal",
      summary: "Is `Math.random` good enough?",
      blocks: [
        {
          type: "list",
          items: [
            "**No.** `Math.random()` is made for games and animation. It is **not designed to be unpredictable**: it is a fast formula, and a person who sees enough of its outputs can work out the following ones. A value that grants access must come from a **cryptographically secure** generator.",
            "**The large number is not the protection.** A trillion possible codes means little if the next code can be predicted.",
            "**The fix is one line:** in Node, `crypto.randomInt(0, ALPHABET.length)` for each character, or `crypto.randomBytes` for a long token. In the browser, `crypto.getRandomValues`.",
            "**Where the rule applies:** reset links, verification tokens, session ids, pairing codes, API keys and anything an attacker would benefit from guessing. CastWise already uses `crypto.randomBytes(32)` for the screen's token. This one function was missed.",
          ],
        },
        {
          type: "code",
          label: "The fix",
          text: [
            'import { randomInt } from "crypto";',
            "",
            "function generateRandomCode() {",
            '  let code = "";',
            "  for (let i = 0; i < 8; i++) code += ALPHABET[randomInt(ALPHABET.length)];",
            "  return code;",
            "}",
          ].join("\n"),
        },
        {
          type: "p",
          text: "Pairing also has a weakness that no random function fixes: the status route gives out the screen token to anyone who knows the code, and it has no rate limit (chapter 3). Randomness is one of **three** protections, together with a long secret for the polling and a limit on guesses.",
        },
        {
          type: "say",
          text: "The pairing code comes from `Math.random`, which is not meant for secrets, so someone who sees enough codes could predict the next. I would use `crypto.randomInt`, which is a one-line change, and add a rate limit on the status route, because randomness is only one of the protections.",
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------------
// 3.4 Tokens and sandboxes
// ---------------------------------------------------------------------------------------------------------------------------
export const LESSON_3_4: CastwiseSection = {
  id: "m3-tokens-sandbox",
  group: "3. Security review",
  level: "deeper",
  heading: "3.4 Tokens in URLs, and a sandbox that is not a sandbox",
  short: "3.4 Tokens and sandboxes",
  blocks: [
    {
      type: "p",
      text: "This lesson has two more things that AI-written code gets wrong while looking careful: a **secret placed where it leaks**, and a **safety feature that does not protect**.",
    },

    { type: "h4", text: "Part 1: a token in the address" },
    {
      type: "code",
      label: "server/routes/deviceRoutes.js (two of the screen routes)",
      text: [
        'router.get("/:token/exists", deviceExists);',
        'router.delete("/:token/unpair", unpairDevice);',
      ].join("\n"),
    },
    {
      type: "note",
      label: "Try first",
      text: "`:token` is the screen's permanent secret (chapter 3). It is in the **address** of two routes, and the second one **deletes the screen**. **What can go wrong because the secret is in a URL, and what else is risky here?**",
    },
    {
      type: "reveal",
      summary: "What is wrong with a secret in a URL?",
      blocks: [
        {
          type: "list",
          items: [
            "**URLs are written down in many places:** the browser history, server and proxy logs (Render's and the CDN's), error reports, analytics and the `Referer` header sent to other sites. A secret in a URL is copied into all of them.",
            "**The token is also a password for a destructive action.** Anyone who has it can delete the screen, with no sign-in. A **narrow** credential (one that can only do what a screen needs) would be safer than one that can also unpair.",
            "**It never changes.** There is no rotation, no expiry and no way to cancel it other than deleting the screen. A leaked token is good for ever.",
            "**The better design:** put the credential in a header (`Authorization`), keep it out of logs, let the server **rotate** it, and give destructive actions a stronger proof (the signed-in owner, not the screen).",
          ],
        },
        {
          type: "p",
          text: "A related finding is in sign-in (chapter 1): **logout only clears the cookie** and the server never stores the refresh token, so it cannot cancel a copy of it. A \"sign out\" button that does not end the session on the server is a feature that looks finished and is not. **Ask of every logout, \"what happens on the server?\"**",
        },
        {
          type: "say",
          text: "The screen's permanent token is in the URL path of its routes, including a delete route, so it is copied into logs, histories and referrers, and anyone who holds it can unpair the screen. I would move it to a header, use a narrower credential for a screen, require the signed-in owner for deletion, and make tokens rotatable.",
        },
      ],
    },

    { type: "h4", text: "Part 2: a sandbox that is not a sandbox" },
    {
      type: "code",
      label: "client/src/apps/shared/playback/AppRenderer.jsx (the frame that runs an app, shortened)",
      text: [
        "<iframe",
        '  ref={iframeRef}',
        '  title="App"',
        "  {...(isBundle ? { srcDoc: hookedHtml } : { src })}",
        '  style={{ border: "none", width: "100vw", height: "100vh", pointerEvents: "none" }}',
        '  sandbox="allow-scripts allow-same-origin"',
        "/>",
      ].join("\n"),
    },
    {
      type: "note",
      label: "Try first",
      text: "The `sandbox` attribute is meant to limit what the code inside the frame may do. The code in the frame comes from a zip that was downloaded from the project's GitHub account. **What does this particular `sandbox` value really protect?**",
    },
    {
      type: "reveal",
      summary: "What does this sandbox protect?",
      blocks: [
        {
          type: "list",
          items: [
            "**Almost nothing.** `allow-scripts` lets the code run. `allow-same-origin` tells the browser to treat the frame as coming from the **same origin as the player**. The page is also built from `srcDoc`, which inherits the player's origin.",
            "**With both flags and a same-origin page, the code in the frame can reach the player's `localStorage` (the screen token and the saved manifest), reach `window.parent`, and even remove its own `sandbox` attribute.** The MDN documentation warns about exactly this combination.",
            "**In the owner's preview, the frame sits inside a signed-in page.** Code in it would run with the owner's session.",
            "**What protects CastWise is the source of the code, not the sandbox:** the bundles come only from the project's own GitHub account. If a release were replaced (a stolen account, a bad dependency), that code would run on every screen. Nothing checks a hash or a signature.",
            "**Real isolation** needs a **different origin** (the bundles served from another domain), no `allow-same-origin`, and a check of each bundle's hash before it is loaded. Then the app must get its data through messages (chapter 9).",
          ],
        },
        {
          type: "table",
          head: ["When you see", "Ask"],
          rows: [
            ["`sandbox=\"allow-scripts allow-same-origin\"`", "Is the content from another origin? If not, it is not isolated"],
            ["`dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function`", "Where does the string come from? Is it ever user input?"],
            ["`postMessage(..., \"*\")` and handlers with no `event.origin` check", "Who else can send or receive this?"],
          ],
        },
        {
          type: "say",
          text: "The apps run in a frame with `allow-scripts` and `allow-same-origin`, built from `srcDoc`, so it has the player's origin and the sandbox does not isolate it. What protects it is that the code comes from my own GitHub account. For real isolation I would serve the bundles from another domain, drop `allow-same-origin` and check a hash before loading.",
        },
      ],
    },
  ],
};
