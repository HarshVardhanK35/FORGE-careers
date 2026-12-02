// The typed questions of the part "System design and decisions" (data/castwise/design.ts): three at the end of each module. Their key
// points come from the lessons, so nothing is asked that the lessons do not teach. He answers aloud in his own words, types it, and one
// AI call marks it against the key points (85 percent passes). Every question is one that an interviewer may really ask.

import type { PracticeItem } from "./types";

const G1 = "1. Real time and data flow";
const G2 = "2. Identity and security";
const G3 = "3. Reliability and operations";
const G4 = "4. Scale and the design round";

export const CASTWISE_DESIGN_QUESTIONS: PracticeItem[] = [
  {
    id: "cw-design-publish-flow",
    partId: "castwise-design",
    group: G1,
    title: "Walk me through what happens between pressing Publish and the screen changing",
    level: "basic",
    requirements: [
      "The owner presses Publish for a playlist on one screen.",
      "Walk through everything that happens until the TV shows it.",
      "Say who decides what plays.",
    ],
    mustHave: [
      "The server checks that the screen and the playlist belong to the user, and saves the assignment.",
      "The manifest composer builds one document for the screen from its assignments and playlists, without the skipped items.",
      "The manifest is published as a retained message on the screen's topic, so even a screen that was off receives it.",
      "The screen saves it and decides by its own clock which assignment is active.",
    ],
    niceToHave: ["Mention that overlaps and dates are checked in the browser.", "Mention that an identical manifest is ignored."],
    plan: [
      "The request and the owner checks.",
      "The assignment and the manifest.",
      "The push over MQTT, retained.",
      "The screen: save, compare, play.",
    ],
    keyPoints: [
      "The server checks that the screen and the playlist belong to the user and saves the assignment.",
      "The manifest composer builds one document for the screen from its assignments and playlists, leaving out skipped items.",
      "The manifest is published retained on the screen's own MQTT topic, so a screen that connects later gets it at once.",
      "The screen saves it and decides by its own clock which assignment is active, which is why it works offline too.",
    ],
    model: {
      explanation: [
        "Tell it as a flow in five short steps, not as a list of technologies.",
        "Say who decides at the end, because it shows that you understand the design.",
        "Add the retained message, which answers the \"what if the screen is off\" follow-up before it is asked.",
      ],
      commonMistakes: [
        "Saying the server tells the screen to switch. The screen decides.",
        "Forgetting the owner checks and the manifest.",
        "Not saying why the message is retained.",
      ],
      followUps: [
        {
          question: "What if the screen is offline when you publish?",
          answer: "The retained message waits on the broker, and the screen receives it when it reconnects. Meanwhile it plays the playlist it saved.",
        },
        {
          question: "What if the same manifest arrives twice?",
          answer: "The screen compares it with the one it has and ignores it if it is identical, so a reconnect does not restart playback.",
        },
        {
          question: "What if two assignments overlap?",
          answer: "The browser checks for overlaps and asks the owner to override. The server accepts both, and the screen takes the first match, which is a weak point I would move to the server.",
        },
      ],
      selfCheck: [
        "Did I name the owner checks?",
        "Did I say the manifest is retained?",
        "Did I say that the screen decides?",
        "Did I keep it as a flow?",
      ],
      spoken:
        "The server checks that the screen and the playlist both belong to the user and saves an assignment with a start and an end time. Then the manifest composer builds one JSON document for that screen from all its assignments and playlists, leaving out skipped items, and publishes it as a retained message on the screen's own MQTT topic. The screen receives it, or gets it as soon as it reconnects, saves it, and decides by its own clock which assignment is active. That is why a screen with no internet still changes on time.",
    },
  },
  {
    id: "cw-design-mqtt-scale",
    partId: "castwise-design",
    group: G1,
    title: "Why MQTT and not polling or WebSockets, and what breaks at ten thousand screens?",
    level: "intermediate",
    requirements: [
      "Explain the real-time choice.",
      "Name the options, the reason and the cost.",
      "Say what breaks first when the number of screens grows.",
    ],
    mustHave: [
      "Name the options: polling, a WebSocket server in the app, and an MQTT broker.",
      "Give the reasons for MQTT: one topic per screen and retained messages for late joiners.",
      "State the cost: a broker to run and a login to protect.",
      "Say what breaks at scale: about a thousand heartbeats a second written to the database, and the connection limits, with the fixes.",
    ],
    niceToHave: ["Mention the polling arithmetic.", "Mention shared subscriptions and the Last Will."],
    plan: [
      "The need: push, late joiners, unreliable devices.",
      "The three options in one line each.",
      "The choice with two reasons and the cost.",
      "The numbers at ten thousand screens and the fix.",
    ],
    keyPoints: [
      "The options were polling, a WebSocket server written in the app, and an MQTT broker.",
      "I chose MQTT for one topic per screen and retained messages, so a screen that reconnects gets the current playlist at once.",
      "The cost is a broker to run and a login to protect, and the free plan has limits.",
      "At ten thousand screens there are about a thousand heartbeats a second, so I would stop writing each to the database, use the Last Will, cluster the broker and split the listener.",
    ],
    model: {
      explanation: [
        "Give the polling arithmetic as the opening: it makes the case in one number.",
        "Say that in the browser MQTT runs inside a WebSocket, so they are not rivals.",
        "End with the first bottleneck, which shows that you know the system's real numbers.",
      ],
      commonMistakes: [
        "Saying MQTT is faster than WebSockets.",
        "Not saying what the retained message is for.",
        "Answering the scale question with \"add more servers\".",
      ],
      followUps: [
        {
          question: "What is a retained message?",
          answer: "The broker keeps the last retained message of a topic and gives it to every new subscriber, so a screen that starts late gets the current playlist without waiting.",
        },
        {
          question: "Which delivery level do you use?",
          answer: "Mostly QoS 0 for the manifest, the orders and the heartbeat, and QoS 1 for the status report and the logs. A lost order is not repeated, so I would raise it for take over.",
        },
        {
          question: "What does the free plan allow?",
          answer: "About 1 GB of traffic and a million session minutes a month, which covers roughly 23 screens that are online all month.",
        },
      ],
      selfCheck: [
        "Did I name three options?",
        "Did I give two reasons?",
        "Did I give the cost?",
        "Did I give a number for the scale?",
      ],
      spoken:
        "Polling would mean fifty screens asking every five seconds, about eight hundred and sixty thousand requests a day, almost all empty, and a delay of up to five seconds. A WebSocket server would mean building reconnection, a channel for each screen and the last-message memory myself. I chose an MQTT broker for one topic per screen and retained messages, so a screen that reconnects gets the current playlist at once. It costs a broker to run and a login to protect. At ten thousand screens there would be about a thousand heartbeats a second, so I would stop writing each to the database, use the Last Will, cluster the broker and split the listener.",
    },
  },
  {
    id: "cw-design-pairing",
    partId: "castwise-design",
    group: G1,
    title: "How does a TV get signed in, and how would you make it safer?",
    level: "intermediate",
    requirements: [
      "A TV has no keyboard.",
      "Describe how it ends up belonging to one account.",
      "Name the weak points and the standard way to improve them.",
    ],
    mustHave: [
      "Describe the flow: the TV asks for a code, shows it, the owner claims it while signed in, and the TV receives its own token.",
      "Say how abuse is limited: expiry, a rate limit, the three-screen cap, and the screen created only on claim.",
      "Name the weak points: the status route gives out the token to whoever holds the code, the claim is not atomic, and the code comes from Math.random.",
      "Name the standard design: the OAuth device flow with a separate secret for polling, and an atomic claim.",
    ],
    niceToHave: ["Say why not a QR code.", "Mention that the countdown uses the TV's clock."],
    plan: [
      "The constraint and the options.",
      "The flow.",
      "The limits against abuse.",
      "The weak points and the standard fix.",
    ],
    keyPoints: [
      "The TV shows a short code, the owner claims it while signed in, and the TV polls and receives its own screen token.",
      "Abuse is limited by a 15-minute expiry, a rate limit of 20 codes an hour, the three-screen cap, and no screen existing until it is claimed.",
      "The weak points are that the status route hands the token to anyone with the code, the claim is not atomic, and the code uses Math.random.",
      "The standard improvement is the device authorization flow with a separate secret for polling, plus an atomic claim and a secure random generator.",
    ],
    model: {
      explanation: [
        "Start with the constraint, which explains the whole design.",
        "Describe the flow in four steps, then the protections.",
        "Say the weak points yourself, with the standard fix, before the interviewer finds them.",
      ],
      commonMistakes: [
        "Calling the code a password.",
        "Not knowing the device flow.",
        "Hiding the weak points.",
      ],
      followUps: [
        {
          question: "Why eight characters from thirty-two symbols?",
          answer: "The alphabet has no confusing characters, and thirty-two to the power of eight is about 1.1 trillion, which is enough for a code that lives 15 minutes and is rate-limited.",
        },
        {
          question: "What if two owners claim at once?",
          answer: "Both could pass the pending check today. An atomic findOneAndUpdate with the pending status in the filter lets only one win.",
        },
        {
          question: "Why not a QR code?",
          answer: "It needs a phone with a camera and a page that reads it, and it carries the same code. Typing works on any device, so I started there.",
        },
      ],
      selfCheck: [
        "Did I describe the flow?",
        "Did I give the protections?",
        "Did I name the weak points?",
        "Did I name the device flow?",
      ],
      spoken:
        "A TV has no keyboard, so it asks the server for a short code and shows it. The owner, who is signed in on another device, types the code, and the server creates the screen and marks the code claimed. The TV polls and receives its own long token. The code expires after fifteen minutes, is rate-limited, and no screen exists before the claim. The weak points are that the status route hands the token to anyone who holds the code, and the claim is not atomic. The standard fix is the OAuth device flow, with a separate secret for polling and an atomic claim.",
    },
  },
  {
    id: "cw-design-token-storage",
    partId: "castwise-design",
    group: G2,
    title: "Where do you keep the access token, and how does the design handle XSS and CSRF?",
    level: "intermediate",
    requirements: [
      "Describe the sign-in design.",
      "Explain the threats it protects against.",
      "Explain why the API is served through the front end.",
    ],
    mustHave: [
      "Describe two tokens: a short access token in memory and a long refresh token in an httpOnly cookie.",
      "Explain XSS: an injected script cannot read an httpOnly cookie, and the token in memory is short-lived.",
      "Explain CSRF: the cookie is sameSite strict, and data routes need the Bearer header.",
      "Explain the rewrite: with two addresses the strict cookie is not sent, so the API is served through the front end.",
    ],
    niceToHave: ["Mention the weak point: the refresh token is not stored or rotated.", "Mention the idle warning before the session ends."],
    plan: [
      "The two tokens and where each lives.",
      "XSS and CSRF, one sentence each.",
      "The refresh flow.",
      "The rewrite and the weak point.",
    ],
    keyPoints: [
      "The access token lives in memory for 30 minutes and the refresh token in an httpOnly, secure, sameSite strict cookie for a day.",
      "For XSS, an injected script cannot read the httpOnly cookie, and a stolen access token is short-lived.",
      "For CSRF, the strict cookie is not sent from another site and data routes need the Bearer header.",
      "The API is served through each front end so the strict cookie is same-site, and the weak point is that the refresh token is not stored or rotated.",
    ],
    model: {
      explanation: [
        "Name the threat first, then the design.",
        "Say XSS and CSRF separately, so the interviewer sees you know the difference.",
        "Explain the rewrite as a real bug that you hit, not as theory.",
      ],
      commonMistakes: [
        "Storing the token in localStorage and calling it fine.",
        "Mixing XSS and CSRF.",
        "Saying the design is fully secure.",
      ],
      followUps: [
        {
          question: "What if the refresh cookie is stolen?",
          answer: "It is valid for a day and cannot be cancelled, because the server does not store it. I would store a hashed token per device and rotate it on every use.",
        },
        {
          question: "What happens when the access token expires?",
          answer: "The server answers 401, the client refreshes once through the cookie and repeats the request. If the refresh fails, the user goes to the sign-in page.",
        },
        {
          question: "Why 30 minutes?",
          answer: "A balance: a stolen token works for at most that long, and the silent refresh makes the short life invisible to the user.",
        },
      ],
      selfCheck: [
        "Did I say where each token lives?",
        "Did I separate XSS and CSRF?",
        "Did I explain the rewrite?",
        "Did I name a weak point?",
      ],
      spoken:
        "I use two tokens. A short access token, thirty minutes, lives in a JavaScript variable, never in localStorage, and a refresh token, one day, lives in an httpOnly, secure, sameSite strict cookie. A script injected into the page cannot read the cookie, so cross-site scripting can steal only a short-lived token. For CSRF, the strict cookie is not sent from another site and data routes need the Bearer header. In production, two addresses would make the browser drop the cookie, so the API is served through the front end with a rewrite. The weak point is that the refresh token is not stored or rotated.",
    },
  },
  {
    id: "cw-design-screen-identity",
    partId: "castwise-design",
    group: G2,
    title: "How does a screen prove who it is, and what if its token leaks?",
    level: "intermediate",
    requirements: [
      "The player page calls the server with no user login.",
      "Explain how the server knows which screen is calling.",
      "Explain the risk and the fixes.",
    ],
    mustHave: [
      "Say that an id names a record and a token proves who is calling, so they must not be the same thing.",
      "Say how the token is made and kept: 32 random bytes, hidden from normal queries.",
      "Say where it is used and the weak points: it never changes, it sits in a URL, and it is stored in plain text.",
      "Give the fixes: hash it, rotate it, move it to a header, narrow its power and use per-screen broker credentials.",
    ],
    niceToHave: ["Mention that the unpair route needs only the token.", "Mention that the id is used for MQTT topics."],
    plan: [
      "Id against token.",
      "How the token is made and used.",
      "The weak points.",
      "The fixes.",
    ],
    keyPoints: [
      "An id names a record, but a token proves who is calling, so a screen uses a long random token and not the database id.",
      "The token is 32 random bytes, hidden from normal queries, and used on every unauthenticated player call.",
      "The weak points are that it never changes, it sits in a URL which is logged, and it is stored in plain text.",
      "I would hash it, rotate it, move it to a header, narrow what it can do and give each screen its own broker credentials.",
    ],
    model: {
      explanation: [
        "Open with the sentence about ids and tokens, which is the core idea.",
        "Then the mechanism, then the honest weaknesses and fixes.",
        "Keep each part short.",
      ],
      commonMistakes: [
        "Saying the id is a secret.",
        "Not mentioning the URL.",
        "Not knowing how to replace a leaked token.",
      ],
      followUps: [
        {
          question: "What can someone do with a leaked token?",
          answer: "Act as that screen, including unpairing it, because the unpair route needs only the token. The only remedy today is to delete the screen and pair a new one.",
        },
        {
          question: "Why not a signed token with an expiry?",
          answer: "A permanent screen would then need renewal. It is a valid option, but the random token is simpler, and I would add rotation instead.",
        },
        {
          question: "Why is the token not returned by a normal query?",
          answer: "It has select false in the schema, so a forgotten select cannot leak it. Code that needs it must ask for it.",
        },
      ],
      selfCheck: [
        "Did I say id against token?",
        "Did I give the mechanism?",
        "Did I name the weak points?",
        "Did I give fixes?",
      ],
      spoken:
        "Ids identify records, and tokens prove who is calling, so they must not be the same thing. Each screen has a token of thirty-two random bytes, hidden from normal queries, that it sends on every call it makes without a user login. Its weak points are that it never changes, it sits in a URL that gets logged, and it is stored in plain text. I would hash it, make it rotatable, move it to a header, narrow what it can do so it cannot delete the screen, and give each screen its own broker credentials.",
    },
  },
  {
    id: "cw-design-upload-check",
    partId: "castwise-design",
    group: G2,
    title: "How do you stop inappropriate uploads with no budget, and can it be bypassed?",
    level: "intermediate",
    requirements: [
      "You cannot pay for a moderation service.",
      "Explain what you built and its limits.",
      "Say what you would do with a budget.",
    ],
    mustHave: [
      "Describe the choice: an open-source image model that runs in the browser before the upload, on an image or on up to twelve frames of a video.",
      "Say that it fails open, and why.",
      "Say plainly that it can be bypassed, so it is a first filter, with policy as the second layer.",
      "Say what you would do with a budget: moderate after the upload on the server, quarantine a file until approved, and add a report-and-review flow.",
    ],
    niceToHave: ["Mention that the model is loaded lazily.", "Mention that the thresholds were tuned from his own tests."],
    plan: [
      "The constraint and the options.",
      "What runs where.",
      "The limit and the second layer.",
      "The budget version.",
    ],
    keyPoints: [
      "I used an open-source image model in the browser, loaded lazily, to check an image or up to twelve frames of a video before the upload.",
      "It fails open, so a broken check never blocks a legitimate upload, and the thresholds came from my own tests.",
      "It can be bypassed by calling the upload route directly, so it is a first filter and the Terms, a report address and account deletion are the second layer.",
      "With a budget I would moderate on the server after the upload, hide a file until approved, and add a report-and-review flow.",
    ],
    model: {
      explanation: [
        "Be direct about the limit; it is what makes the answer believable.",
        "Describe fail open as a choice, with its reason.",
        "Finish with the budget version, which shows you know what a real system needs.",
      ],
      commonMistakes: [
        "Calling a client-side check a security control.",
        "Not saying what fail open means.",
        "Forgetting the policy layer.",
      ],
      followUps: [
        {
          question: "Can a user bypass it?",
          answer: "Yes, by calling the upload route directly. Nothing is checked on the server, which is why it is a first filter.",
        },
        {
          question: "What does it cost the visitor?",
          answer: "A download of about five megabytes the first time and some CPU while it checks, which is why it loads lazily.",
        },
        {
          question: "How would you do it on the server?",
          answer: "Upload straight to the media service with a signed request, moderate after the upload through a webhook with a service or a model, and keep the file hidden until it is approved.",
        },
      ],
      selfCheck: [
        "Did I say what runs in the browser?",
        "Did I say fail open and why?",
        "Did I admit that it can be bypassed?",
        "Did I give the budget version?",
      ],
      spoken:
        "I had no budget for a moderation service, so an open-source image model runs in the browser before the upload, on an image or on up to twelve frames of a video, and it is loaded lazily because it is about five megabytes. It fails open, so a broken check never stops a legitimate upload. It is a first filter, not a guarantee, because someone can call the upload route directly, so the Terms, a report address and account deletion are the second layer. With a budget I would moderate on the server after the upload, hide a file until it is approved, and add a report and review flow.",
    },
  },
  {
    id: "cw-design-offline",
    partId: "castwise-design",
    group: G3,
    title: "What happens when a screen loses its internet?",
    level: "basic",
    requirements: [
      "A TV is playing a playlist and its network drops.",
      "Describe what it does, and how it was designed.",
      "Say the limits.",
    ],
    mustHave: [
      "It keeps playing the playlist that was playing until that playlist's end time, and never the next one.",
      "It plays only items whose files were saved, using a service worker, the Cache API and a saved manifest.",
      "It shows an OFFLINE strip, and when the connection returns it resumes and downloads what is missing.",
      "State the limits: it needs one online run first, only the playing playlist is saved, and small storage is handled by a low-storage mode.",
    ],
    niceToHave: ["Explain why video is network first.", "Mention that the manifest is in localStorage."],
    plan: [
      "The rule set: what plays and what does not.",
      "The mechanism.",
      "The signals the owner sees.",
      "The limits and the improvement.",
    ],
    keyPoints: [
      "It keeps playing the playlist that was playing, until that playlist's end time, and never guesses the next one.",
      "It plays only items whose files are saved, using a service worker, the Cache API for files and a saved manifest.",
      "It shows an OFFLINE strip, and when the connection returns it resumes and downloads missing files.",
      "It needs one online run first and saves only the playing playlist, so I would pre-download the next one.",
    ],
    model: {
      explanation: [
        "Lead with the rules, since they are the design, and say the mechanism second.",
        "Be exact about \"never the next playlist\" and give the reason: wrong content is worse than none.",
        "Say the limit and the improvement.",
      ],
      commonMistakes: [
        "Describing only a service worker.",
        "Saying it works with no preparation.",
        "Not knowing what plays after the window ends.",
      ],
      followUps: [
        {
          question: "What is a service worker?",
          answer: "A script the browser runs in the background that sits between the page and the network and answers each request, from the network or from a saved copy.",
        },
        {
          question: "What if the TV has very little storage?",
          answer: "Below 300 MB the screen enters low-storage mode: videos at 480p, images at screen size, files saved only when they fit with a margin.",
        },
        {
          question: "What plays after the end time, offline?",
          answer: "Nothing: it shows nothing scheduled. A better design pre-downloads the next playlist.",
        },
      ],
      selfCheck: [
        "Did I give the rules first?",
        "Did I say never the next playlist?",
        "Did I name the mechanism?",
        "Did I say a limit?",
      ],
      spoken:
        "The screen keeps playing the playlist that was playing, until that playlist's own end time, and it never guesses the next one, because showing the wrong content is worse than showing nothing. It plays only items whose files were saved, using a service worker, the Cache API for the files and a saved manifest. It shows an offline strip, and when the connection returns it resumes and downloads what is missing. The limits are that it needs one online run first and saves only the playing playlist, so I would pre-download the next one.",
    },
  },
  {
    id: "cw-design-release",
    partId: "castwise-design",
    group: G3,
    title: "How do you promote staging to production, and how do you roll back?",
    level: "intermediate",
    requirements: [
      "Describe your release process.",
      "Say why it is built this way.",
      "Be honest about the gaps.",
    ],
    mustHave: [
      "A push to master builds the image and tags it staging; a version tag copies the same image to prod with no rebuild and calls the deploy hooks.",
      "The reason: production runs exactly what staging tested.",
      "The exception: the static client is rebuilt for each environment, because it bakes in settings at build time.",
      "The gaps: no tests and no approval in the pipeline, and moving tags make a rollback weak, so I would tag by commit and version.",
    ],
    niceToHave: ["Mention a post-deploy health check.", "Mention the Dockerfile improvements."],
    plan: [
      "The two workflows.",
      "Why not rebuild.",
      "The client exception.",
      "The gaps and the fixes.",
    ],
    keyPoints: [
      "A push to master builds the image and tags it staging, and a version tag gives the same image the tag prod with no rebuild and calls the deploy hooks.",
      "Building once means production runs exactly what staging tested, since two builds can differ.",
      "The static client is rebuilt for each environment because it bakes in settings at build time and cannot use an image.",
      "The gaps are no tests or approval and moving tags, so I would add CI checks, an approval and tags by commit so a rollback is deploying the previous tag.",
    ],
    model: {
      explanation: [
        "Describe the two workflows in two sentences.",
        "Explain why not rebuild with the dependency example.",
        "State the exception and the gaps without being asked.",
      ],
      commonMistakes: [
        "Claiming the whole system is built once.",
        "Claiming CI runs tests when it does not.",
        "Having no answer for the rollback.",
      ],
      followUps: [
        {
          question: "Why not rebuild for production?",
          answer: "Two builds from the same source can differ, for example a dependency may resolve to a newer version, so production could run something nobody tested.",
        },
        {
          question: "How do you roll back today?",
          answer: "Weakly, because the prod tag is overwritten and the previous image has no name. With tags by commit and version, a rollback is deploying the previous tag.",
        },
        {
          question: "What would you add to the pipeline?",
          answer: "Lint, tests and the build on every pull request, an approval for production, a health check after the deploy and a version route that shows the commit.",
        },
      ],
      selfCheck: [
        "Did I describe both workflows?",
        "Did I say why build once?",
        "Did I name the exception?",
        "Did I name the gaps?",
      ],
      spoken:
        "A push to master builds the server image and tags it staging. When I push a version tag, a second workflow gives the same image the tag prod, with no rebuild, and calls the deploy hooks, so production runs exactly what staging tested. The static client is the exception, because it bakes its settings in at build time. The gaps are that the pipeline runs no tests and has no approval, and the tags move, so I would add checks and an approval and tag images by commit so a rollback means deploying the previous tag.",
    },
  },
  {
    id: "cw-design-changed-decision",
    partId: "castwise-design",
    group: G3,
    title: "Tell me about a design decision you changed",
    level: "intermediate",
    requirements: [
      "Pick a real decision that turned out wrong.",
      "Say what proved it wrong, what you changed and what it cost.",
      "Say what you learned.",
    ],
    mustHave: [
      "The first design skipped a playlist item by content id, which looked simple.",
      "A real case, the same image added up to three times, showed it skipped every copy.",
      "The final design stores skipped positions, and the old skips were lost in the change.",
      "The lesson: test a design against the awkward case, and choose identifiers that survive change, since positions still shift when items are removed.",
    ],
    niceToHave: ["Mention a stable id for each entry as the next step.", "Mention a migration for old data."],
    plan: [
      "The first design and why it looked fine.",
      "The case that broke it.",
      "The new design and its cost.",
      "The remaining weakness and the lesson.",
    ],
    keyPoints: [
      "The first design skipped an item by its content id, which looked simple.",
      "It failed on a real case: the same image can be in a playlist up to three times, and the id skipped every copy.",
      "The final design stores the skipped positions, and the old skips were lost in the change.",
      "The lesson is to test a design on the awkward case and choose identifiers that survive change, since positions still shift when items are removed.",
    ],
    model: {
      explanation: [
        "Tell it as a short story with a real trigger, not as an opinion.",
        "Say the cost of the change, because it shows that you faced the consequences.",
        "Admit the remaining weakness; that is what makes it a good answer.",
      ],
      commonMistakes: [
        "Choosing a decision that was never wrong.",
        "Blaming the requirements or the AI.",
        "Not saying what happened to the existing data.",
      ],
      followUps: [
        {
          question: "What is still wrong with positions?",
          answer: "They shift when an item is removed. If a content item is deleted and its id stays in the list, the later items move up and a skip can land on the wrong item.",
        },
        {
          question: "How would you migrate old data?",
          answer: "With a script that converts the old field, can be run twice safely and is tested on a copy first.",
        },
        {
          question: "What did you learn?",
          answer: "To test a design against the awkward case before building on it, and to give each entry its own stable id.",
        },
      ],
      selfCheck: [
        "Did I name the real case?",
        "Did I say the cost?",
        "Did I say the remaining weakness?",
        "Did I say what I learned?",
      ],
      spoken:
        "My first design skipped a playlist item by its content id, which looked simple. Then a real case, the same image added up to three times, showed that it skipped every copy. I changed it to store the skipped positions, so one copy can be skipped while another plays, and the old skips were lost in the change. It still has a weakness, because positions shift when an item is removed, so the next step is a stable id for each entry. I learned to test a design on the awkward case before building on it.",
    },
  },
  {
    id: "cw-design-ten-thousand",
    partId: "castwise-design",
    group: G4,
    title: "How would you scale CastWise to ten thousand screens?",
    level: "intermediate",
    requirements: [
      "Give numbers, then what breaks first, then the changes.",
      "Say which numbers are assumptions.",
      "Say where the single points of failure are.",
    ],
    mustHave: [
      "Give the numbers: 10,000 connections, about 1,000 heartbeats a second, and about 500 GB for a first sync on an assumed 50 MB a screen.",
      "Say what breaks first: the free broker plan and the heartbeat writes to the database, then the offline checker, the manifest fan-out and media delivery.",
      "Give the changes: a clustered broker, last-seen kept in memory or the Last Will, one worker for jobs, a CDN with staggered downloads, a shared store for rate limits.",
      "Say the design strength: a screen keeps playing what it saved whatever fails.",
    ],
    niceToHave: ["Name the single points of failure.", "Name what you would monitor."],
    plan: [
      "The numbers, with the assumption said aloud.",
      "The order in which things break.",
      "The changes.",
      "The design strength.",
    ],
    keyPoints: [
      "The numbers are 10,000 connections, about 1,000 heartbeats a second and, on an assumed 50 MB a screen, about 500 GB for a first sync.",
      "The first things to break are the free broker plan and the heartbeat writes to the database, then the offline checker, the manifest fan-out and the media delivery.",
      "The changes are a clustered broker, last-seen in memory or the Last Will, one worker for jobs, a CDN with staggered downloads and a shared store for rate limits.",
      "The design strength is that a screen keeps playing what it has saved, whichever part fails.",
    ],
    model: {
      explanation: [
        "Start with the numbers; they show that you can reason, not only list tools.",
        "Say which are assumptions.",
        "End with the strength of the design, which turns every failure question into a short answer.",
      ],
      commonMistakes: [
        "Saying \"add more servers\".",
        "Giving numbers with no way to work them out.",
        "Forgetting that jobs inside the API run on every instance.",
      ],
      followUps: [
        {
          question: "Where is the single point of failure?",
          answer: "The API instance, the broker and the database, and the media service. If any one stops, screens keep playing what they saved, but new changes do not arrive.",
        },
        {
          question: "What would you monitor?",
          answer: "Connections, messages a second, the age of the last heartbeat, deploy health, the broker quota, storage reports from screens and error rates.",
        },
        {
          question: "What would you not change?",
          answer: "The manifest idea, the screen deciding by its own clock and the offline rules, because they are why the system keeps working when parts fail.",
        },
      ],
      selfCheck: [
        "Did I give numbers and say what is assumed?",
        "Did I give the order of breaking?",
        "Did I give the changes?",
        "Did I say the design strength?",
      ],
      spoken:
        "Ten thousand screens means ten thousand permanent connections and about a thousand heartbeats a second, and, if I assume fifty megabytes for each playlist, about five hundred gigabytes for a first sync. The free broker plan and the heartbeat writes to the database break first, then the offline checker, the manifest fan-out and the media delivery. I would move to a clustered broker, keep last-seen in memory or use the Last Will, run the jobs in one worker, serve media through a CDN with staggered downloads and use a shared store for rate limits. The design already helps: a screen keeps playing what it saved, whatever fails.",
    },
  },
  {
    id: "cw-design-round",
    partId: "castwise-design",
    group: G4,
    title: "Design a digital signage platform: how do you start, and what do you go deep on?",
    level: "hard",
    requirements: [
      "An interviewer says: design a platform that shows content on many screens.",
      "Say how you use the first ten minutes.",
      "Say which two parts you go deep on and why.",
    ],
    mustHave: [
      "Begin by clarifying what must be true: changes reach screens in seconds and a screen never goes blank when its network fails.",
      "Estimate: 10,000 screens, about 1,000 heartbeats a second and the media bandwidth, saying the assumptions.",
      "Draw the architecture: the dashboard, an API with a database, a message broker, a media service and the screens.",
      "Go deep on real-time delivery and offline behaviour, because they are where this system differs from a normal website.",
    ],
    niceToHave: ["Mention the seven steps with their times.", "Tie each choice back to a requirement."],
    plan: [
      "Clarify the requirements.",
      "Estimate.",
      "Data and API, then the architecture.",
      "Two deep dives, then bottlenecks and trade-offs.",
    ],
    keyPoints: [
      "I begin by clarifying what must be true: changes reach screens in seconds and a screen never goes blank when its network fails.",
      "I estimate about 10,000 screens, about 1,000 heartbeats a second and the media bandwidth, and say which numbers are assumptions.",
      "I draw the dashboard, the API with its database, a message broker, a media service and the screens, and walk one publish through it.",
      "I go deep on real-time delivery and offline behaviour, then say what breaks first and what each choice costs.",
    ],
    model: {
      explanation: [
        "Show the order of your thinking: ask, estimate, draw, deepen, trade off.",
        "Tie each decision back to a requirement you wrote at the start.",
        "Use CastWise as your example in every step; it is your advantage.",
      ],
      commonMistakes: [
        "Drawing before asking.",
        "Giving no numbers.",
        "Going equally deep everywhere.",
      ],
      followUps: [
        {
          question: "Why those two deep dives?",
          answer: "Real-time delivery and offline behaviour are where this system differs from an ordinary website. Users, uploads and sign-in are standard and I can say them in a line each.",
        },
        {
          question: "How do you split the time in 45 minutes?",
          answer: "About five to clarify, five to estimate, eight for the data and the API, ten for the architecture, twelve for the deep dive, five for bottlenecks and trade-offs.",
        },
        {
          question: "What do you say if you do not know something?",
          answer: "I say what I would check and what I would assume, and I give the trade-off I see. Guessing with confidence is worse than saying how I would find out.",
        },
      ],
      selfCheck: [
        "Did I clarify first?",
        "Did I estimate?",
        "Did I draw the architecture?",
        "Did I choose two deep dives with a reason?",
      ],
      spoken:
        "I would start by asking what must be true, and I would write down two things: changes reach screens within seconds, and a screen never goes blank when its network fails. Then I would estimate ten thousand screens, about a thousand heartbeats a second and the media bandwidth, and say which numbers are assumptions. I would draw the dashboard, an API with a database, a message broker, a media service and the screens, and walk one publish through it. I would go deep on real-time delivery and offline behaviour, then say what breaks first and what each choice costs.",
    },
  },
  {
    id: "cw-design-weakest-parts",
    partId: "castwise-design",
    group: G4,
    title: "What are the weakest parts of your design, and what would you change first?",
    level: "intermediate",
    requirements: [
      "An interviewer asks you to criticise your own design.",
      "Name the weakest parts honestly.",
      "Say what you would change first and why.",
    ],
    mustHave: [
      "Name real weaknesses: the broker login in the browser build, the refresh token that is not stored, rules enforced only in the browser, and a manifest with whole documents.",
      "Name the operational weaknesses: no tests, no approval and moving tags in the pipeline, and a sleeping server on the free plan.",
      "Say what you would change first and why: the shared broker login, because a stranger could use it today.",
      "Say how you know: from reading the real code and reviewing it, not from guessing.",
    ],
    niceToHave: ["Say which weaknesses are costs of the free tier.", "Offer an order of fixes."],
    plan: [
      "Security weaknesses.",
      "Data and rules weaknesses.",
      "Operations weaknesses.",
      "The first change, with the reason.",
    ],
    keyPoints: [
      "The security weaknesses are the shared broker login in the browser build, a refresh token that is not stored or rotated, and a screen token in a URL.",
      "The data weaknesses are rules enforced only in the browser, a manifest with whole documents, and deletes that leave records behind.",
      "The operations weaknesses are no tests, no approval and moving tags in the pipeline, and a free server that sleeps.",
      "I would change the shared broker login first, because a stranger who finds it could use it today, then the owner checks and the update routes.",
    ],
    model: {
      explanation: [
        "Group the weaknesses so that the answer is easy to follow.",
        "Say which are costs of the free tier and which are mistakes.",
        "Choose one thing to fix first and give a reason based on risk.",
      ],
      commonMistakes: [
        "Saying there are no weaknesses.",
        "Listing small style points and no real risks.",
        "Giving no order.",
      ],
      followUps: [
        {
          question: "How do you know these weaknesses exist?",
          answer: "From reading the real code and reviewing it with the questions of who may do this, what happens if two requests arrive together and what is left half done, not from guessing.",
        },
        {
          question: "Which are costs of the free tier?",
          answer: "The sleeping server, the shared broker deployment and the lack of database backups. The others are gaps I would fix at any size.",
        },
        {
          question: "What would you do after the first change?",
          answer: "Add the owner check to the manifest route and an allow-list to the update routes, then tests for sign-in and permissions, then a CI workflow with an approval for production.",
        },
      ],
      selfCheck: [
        "Did I name real risks?",
        "Did I cover security, data and operations?",
        "Did I say what comes first and why?",
        "Did I say how I know?",
      ],
      spoken:
        "The weakest parts I know from reading the code are these. For security, the broker login is in the browser build, the refresh token is not stored or rotated, and the screen token is in a URL. For data, some rules are only enforced in the browser, the manifest carries whole documents, and some deletes leave records behind. For operations, the pipeline has no tests or approval, tags move, and the free server sleeps. I would change the shared broker login first, because a stranger who finds it could use it today, then the owner checks and the update routes.",
    },
  },
];
