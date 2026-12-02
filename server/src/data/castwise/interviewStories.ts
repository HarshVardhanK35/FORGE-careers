// The four STAR stories of CastWise (stay signed in, old TV browsers, offline playback, the session warning on screens). They are drafts
// to say aloud in his own words: they are not marked and have no score. Every fact comes from his daily logs and decision notes.

import type { CastwiseBlock, CastwiseSection } from "./types";

interface Story {
  id: string;
  short: string;
  heading: string;
  level: "core" | "deeper";
  noticed: string[];
  tested: string[];
  sent: string[];
  found: string[];
  changed: string[];
  retested: string[];
  ended: string[];
  logic: string;
  star: string[]; // Situation, Task, Action, Result
  limits?: string; // what he should say only if asked
}

function storyPage(s: Story): CastwiseSection {
  const blocks: CastwiseBlock[] = [
    { type: "p", text: "A STAR story answers \"tell me about a problem you solved\". Say it in your own words in about two minutes: the situation, the task, what you did and the result. The AI wrote and fixed the code; your part is what you saw, tested, decided and verified." },
    { type: "h4", text: "How I noticed it" },
    { type: "list", items: s.noticed },
    { type: "h4", text: "How I tested it" },
    { type: "list", items: s.tested },
    { type: "h4", text: "What I sent to the AI" },
    { type: "list", items: s.sent },
    { type: "h4", text: "What the AI found" },
    { type: "list", items: s.found },
    { type: "h4", text: "What was changed in the code" },
    { type: "list", items: s.changed },
    { type: "h4", text: "How I re-tested" },
    { type: "list", items: s.retested },
    { type: "h4", text: "How it ended" },
    { type: "list", items: s.ended },
    { type: "h4", text: "The logic in one sentence" },
    { type: "say", text: s.logic },
    { type: "h4", text: "The short STAR version, to say aloud" },
    { type: "table", head: ["Part", "What to say"], rows: [["Situation", s.star[0]], ["Task", s.star[1]], ["Action", s.star[2]], ["Result", s.star[3]]] },
  ];
  if (s.limits) blocks.push({ type: "note", label: "Say it only if asked", text: s.limits });
  return { id: s.id, group: "2. STAR stories", level: s.level, short: s.short, heading: s.heading, blocks };
}

export const STORY_1 = storyPage({
  id: "star-1-signed-in",
  short: "Story 1: stay signed in",
  heading: "Story 1: \"Stay signed in\" failed on the deployed site",
  level: "core",
  noticed: [
    "I was testing the session warning on staging. I had shortened the token's life so that the warning opened quickly.",
    "The warning opens 5 minutes before the end, with \"Stay signed in\" or \"Sign out now\". On staging, clicking \"Stay signed in\" did not renew the session and I was logged out anyway.",
    "On my own computer it worked.",
  ],
  tested: [
    "I repeated it on staging with the short token and opened the browser's Network tab with \"Preserve log\" on, so that the requests were not cleared when the page changed.",
    "The refresh call answered {\"message\":\"No refresh token\"}.",
  ],
  sent: ["That response, and the observation \"works on localhost, fails on staging\"."],
  found: [
    "The refresh token lives in a SameSite=Strict cookie, which the browser sends only to the same site.",
    "The website (staging.castwise.site) and the API (on onrender.com) are different sites, so the cookie was never sent. Locally both are localhost, so it worked.",
    "The same cause also broke staying signed in after a reload.",
    "Options weighed: (1) SameSite=None; Secure, which is quick but breaks in browsers that block third-party cookies; (2) a custom domain for the API; (3) serve the API through the frontend, so the browser talks to one site. I chose option 3.",
  ],
  changed: [
    "No cookie code. In Render, on the frontend, a rewrite rule /api/* to the backend, placed above the catch-all /* to /index.html, and the variable VITE_API_BASE set to the site's own /api address, then a rebuild.",
    "Side effects found while re-testing: Render had cached the answer from before the rule existed; while editing, the catch-all rule was lost and every page except / showed \"Not Found\", so I restored exactly two rules in that order.",
    "The rate limiters saw the proxy and not the user, so my requests were counted in someone else's bucket. The AI set trust proxy from an environment variable, a temporary log of req.ip and X-Forwarded-For showed the whole chain, 2 hops was wrong and 5 hops gave the real client address. The temporary log was removed.",
  ],
  retested: [
    "I signed in, reloaded and used \"Stay signed in\" again on staging, and it worked.",
    "I checked the pairing counter from two networks, and the same two rules again on production after the release.",
  ],
  ended: ["The session survives reloads and the silent renewal works on the deployed sites, with the cookie settings unchanged."],
  logic: "A cookie set with SameSite=Strict is sent only to the same site, so I made the API look like part of the website.",
  star: [
    "On the deployed site, \"Stay signed in\" logged me out, although it worked on my computer.",
    "Find why it failed only when deployed, and fix it without weakening security.",
    "I reproduced it with a short token, read the network log (the refresh call said \"No refresh token\"), worked out the cross-site cookie cause with the AI, chose to serve the API through the frontend instead of loosening the cookie, and re-tested every step, including the rate limit side effect.",
    "Sessions now survive reloads and renewals on staging and production.",
  ],
});

export const STORY_3 = storyPage({
  id: "star-3-old-tvs",
  short: "Story 3: old TV browsers",
  heading: "Story 3: the screens did not render on an old TV",
  level: "core",
  noticed: [
    "My own TV is an old one, so I opened the deployed pairing page on it to see how a real screen behaves, not only a laptop.",
    "The pairing page, \"Tap to start\", \"Playback stopped\" and the player messages came out tiny and unstyled, as if the CSS had barely applied. That was all I could see on the screen.",
    "I had seen the same thing once before on a Samsung TV and had logged it and put it off. This time I tested on the TV and followed it through.",
  ],
  tested: [
    "I tried the pages on the real TV first. A TV has no developer tools, so the TV was judged by eye and later by the logs I pulled from it.",
    "To find the exact causes I downloaded old Chrome builds (versions 85 and 79) and the AI ran them headless and measured the computed values, instead of me checking by eye.",
  ],
  sent: ["What I saw on the TV, and the old Chrome builds to measure in."],
  found: [
    "Each cause was a feature missing from the old Chromium.",
    "The page was sized with container-query units (Chromium 105). Inside clamp() and calc(), an unknown unit makes the whole property invalid, so padding fell to 0 and text to the default size.",
    "Tailwind CSS v4 does not apply before Chromium 99, so the page looked like raw HTML. Flex gap (84), buttons as flex boxes (83), aspect-ratio, inset, color-mix and subgrid were each missing in older versions.",
    "In the four widget apps, a var() with a bad value falls back to 16 px (the \"var() trap\"), a list used subgrid and the clock hands needed their measure on the child elements.",
  ],
  changed: [
    "I decided to support a browser level, not one TV: device pages should reach about Chromium 63, widgets need 79, and I test on 85 and 79. 2015 TVs are impossible, because Vue 3 needs Proxy.",
    "The pairing page's sizes are computed in JavaScript, with no Tailwind, container units, clamp, color-mix, inset or aspect-ratio on device pages; a flex-gap fallback in JavaScript; polyfills; an ES2018 build target; a start-up message if the page is still empty after 12 seconds.",
    "For the four widget apps: a PostCSS plugin and a small shims file in each. For video: a WebM fallback where MP4 will not play, video served network-first by the service worker, and preloading the next item.",
  ],
  retested: [
    "Round 1: the fixes, then I confirmed the TV and Chrome 79 and 85 pages looked right.",
    "Round 2: the four widget apps measured in headless Chrome 85 and 79. Each failed first (half-size text, the list view, the clock hands) and passed after its fix.",
    "Round 3: the apps on staging, tested on the TV and a phone: every app ran with the right styles.",
    "Round 4: an offline test on the TV failed, which led to the next story.",
  ],
  ended: [
    "The pairing and player pages work on Chromium 85 and 79, the four widgets work on 85 and 79, and the TV and a phone were confirmed.",
    "Still not supported: 2015 TVs, 2018 TVs and widgets below Chromium 79.",
  ],
  logic: "I found what the oldest browser I wanted to support could not do, proved each missing feature by measuring it in old Chrome builds, and replaced each one with a plain fallback, so the same code runs on old and new screens.",
  star: [
    "On my old TV, the pairing page and the player messages came out tiny and unstyled.",
    "Make the screens work on older TV browsers.",
    "I decided to support a browser level instead of one TV, tested in old Chrome builds that the AI measured headless, and with the AI replaced each unsupported feature with a fallback. I re-tested in four rounds on the TV, a phone and Chrome 79 and 85.",
    "The screens and the four widgets work on those browsers, and I know exactly which older ones are out of reach.",
  ],
  limits: "Two Chrome builds once unzipped into the same folder and got mixed up (fixed with separate folders). vite dev cannot test Chromium before 80, so old browsers must be tested on a production build. A bulk search-and-replace once made a helper call itself, so I re-read a helper after any bulk replace.",
});

export const STORY_4 = storyPage({
  id: "star-4-offline",
  short: "Story 4: offline playback",
  heading: "Story 4: offline playback and Pull logs",
  level: "core",
  noticed: [
    "I switched off the internet while a playlist was playing on the TV, by turning off the power of the physical router.",
    "Images and apps stopped playing, and the screen stayed stuck on an app. A second round on staging still failed.",
  ],
  tested: [
    "I could not debug a TV that I was not holding, so I asked for a feature that lets me pull a screen's log from the dashboard (\"Pull logs\").",
    "I brought the TV back online and pulled its log for the first time.",
    "The test playlist had 8 items: image, app, image, app, video, app, image, app.",
  ],
  sent: ["The zip that Pull logs produced: a log of 387 lines and a snapshot of the device."],
  found: [
    "The snapshot showed the TV's browser (Chromium 94, 1 GB memory, a storage quota of only 80 MB).",
    "The log showed that the player asked to save 7 files, printed \"0 already saved, 7 to download\", and then no download ever started for 3 minutes.",
    "The code waited for navigator.storage.persist() before starting the downloads, and the TV never answers it.",
  ],
  changed: [
    "Start the downloads first and call persist() without waiting, with a 3-second limit. App bundles count as saved when they load.",
    "More problems came from later logs, fixed one at a time: with an 80 MB quota the fixed 50 MB safety margin left room only for small files, so the margin became 10 percent of the quota; a low-storage mode below 300 MB asks for 480p video; the TV's video player bypasses the service worker, so a saved video is read from storage and played from memory; pictures that some sites refuse are not retried every minute.",
    "A 3-second wifi blip left the screen stuck on the OFFLINE strip, because the browser said \"offline\" and then \"online\" while the message link never dropped. The screen is now marked online when the browser is back and the link is still up.",
  ],
  retested: [
    "Several rounds on the real TV with images, an app and a video: I cut the internet by switching off the router's power, watched the screen, restored it, and pulled the log again.",
    "Each log led to one fix and a new test. I watched the blip fix work on the TV myself.",
  ],
  ended: ["Downloads start, saved images, videos and apps play with the internet off, small TVs use 480p video, and the screen recovers from a short blip."],
  logic: "Save the playing playlist's files while online, smallest first and whole files only; offline, play the saved copy until that playlist's end time and never guess the next one.",
  star: [
    "Screens stopped playing when a TV lost its internet.",
    "Make them keep playing, and find the cause on a TV that I could not debug from my desk.",
    "I set the offline rules, added a way to pull a screen's log, and sent the first log to the AI, which found that no download ever started because of one browser call that the TV never answers. Then I ran several rounds of fix, redeploy and re-test with images, videos and apps, cutting the router's power each time.",
    "Screens keep playing saved content offline, with a low-storage mode for small TVs.",
  ],
});

export const STORY_6 = storyPage({
  id: "star-6-session-warning",
  short: "Story 6: session warning",
  heading: "Story 6: the session warning appeared on TV screens",
  level: "core",
  noticed: [
    "I saw the \"Stay signed in\" box (the session warning) on a screen page, opened from a tab that was already signed in as a person. If screens ask for it, the screens are broken.",
    "The pages were /screens and /player/<token>.",
  ],
  tested: [
    "I used a short token life while testing (10 minutes, then back to 15; it became 30 minutes later), so that the warning, which opens 5 minutes before the end, appeared quickly.",
  ],
  sent: ["The observation that the warning opens on a TV screen page."],
  found: [
    "The warning was mounted for the whole app, and a signed-in tab keeps its token when it opens /screens, so the countdown ran there too.",
    "On a real TV it would have sent the screen to the sign-in page.",
  ],
  changed: ["The warning is off on /screens and /player/<token>. The owner's /player management page keeps it."],
  retested: ["I opened the screen pages from a signed-in tab with the short token and waited past the warning time: the warning no longer appeared, and the management page still showed it."],
  ended: ["Screens are never interrupted, and owners still get the warning."],
  logic: "A screen is not a signed-in person, so it must never be asked to sign in.",
  star: [
    "I added a session warning, and I noticed that it also popped up on TV screen pages.",
    "Make sure a screen never asks anyone to sign in.",
    "I reproduced it from a signed-in tab with a short token, we found that the warning was mounted for the whole app, and switched it off on the two screen routes.",
    "TVs are never interrupted, and owners still get the warning.",
  ],
});

export const STORY_SECTIONS = [STORY_1, STORY_3, STORY_4, STORY_6];
