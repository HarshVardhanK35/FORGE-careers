// The five typed questions of the Project pitch and architecture part. Their key points come from the notes of that part
// (data/castwise/pitch.ts), so nothing is asked that the notes do not teach. He answers aloud in his own words, in the text box;
// one AI call marks it against the key points (the same rule as every practice item).

import type { PracticeItem } from "./types";

export const CASTWISE_PITCH_QUESTIONS: PracticeItem[] = [
  {
    id: "cw-pitch-30s",
    partId: "castwise-pitch",
    title: "Give your 30-second pitch",
    level: "basic",
    requirements: [
      "Tell me about CastWise in about 30 seconds.",
      "Say what it is, who it is for and how it works, in one breath.",
      "Be honest about what the AI did and what you did.",
    ],
    mustHave: [
      "Say what it does: a free digital signage manager.",
      "Say the flow: upload content, build a playlist, pair a screen, publish for a time window.",
      "Say that screens update in real time and keep playing offline.",
      "Say that an AI wrote the code and that you designed, directed, reviewed, tested and deployed it.",
    ],
    niceToHave: ["Name the stack: a MERN app with MQTT.", "Say that it is live at castwise.site."],
    plan: [
      "What it is: a free digital signage manager that you designed and released.",
      "The flow: upload content, build playlists, pair a screen with a short code, publish for a time window.",
      "The strength: real-time changes over MQTT, and offline playback.",
      "Who did what: the AI wrote the code from your instructions; you directed, reviewed, tested and deployed it.",
    ],
    keyPoints: [
      "It is a free digital signage manager that publishes content to TVs or any browser screen on a schedule.",
      "The flow is to upload content, build a playlist, pair a screen with a short code and publish for a time window.",
      "Screens get changes in real time over MQTT and keep playing when the internet drops.",
      "An AI assistant wrote the code from my instructions; I designed, directed, reviewed, tested and deployed it.",
    ],
    model: {
      explanation: [
        "Start with what it does, not with the technology.",
        "One sentence for the flow: content, playlist, pairing, publishing with a time window.",
        "One sentence for what makes it good: real time and offline.",
        "One sentence for the truth about the AI, said calmly and without apology.",
        "Stop at 30 seconds; the interviewer will ask for more.",
      ],
      commonMistakes: [
        "Saying \"I built it\" or \"I wrote the backend\" without the AI line.",
        "Listing technologies before saying what the app does.",
        "Talking for two minutes and losing the flow.",
      ],
      followUps: [
        {
          question: "Why did you build it?",
          answer: "I wanted to build a complete product end to end that anyone can use for free: any device with a browser can be a screen, so no special hardware is needed.",
        },
        {
          question: "What was the hardest part?",
          answer: "Keeping a screen playing when its internet drops. I set the rules myself, tested on a real TV, and used a log that I could pull from the screen to find what failed.",
        },
        {
          question: "What does the AI do for you, and what do you do?",
          answer: "The AI writes the code from my instructions. I decide what the product does, review and test what it writes, deploy it and release it.",
        },
      ],
      selfCheck: [
        "Did I say what it does before how it is built?",
        "Did I mention upload, playlist, pairing and a time window?",
        "Did I say real time and offline?",
        "Did I say who wrote the code and what I did?",
        "Was I done in about 30 seconds?",
      ],
      spoken:
        "CastWise is a free digital signage manager that I designed and released at castwise.site. A user uploads images and videos, builds playlists, pairs a TV or any browser with a short code, and publishes a playlist to that screen for a time window. Screens get changes in real time and keep playing when the internet drops. It is a MERN app with MQTT for the real-time part. An AI assistant wrote the code from my instructions; I directed, reviewed, tested and deployed it.",
    },
  },
  {
    id: "cw-pitch-2min",
    partId: "castwise-pitch",
    title: "Give your 2-minute pitch",
    level: "basic",
    requirements: [
      "Tell me about CastWise in about two minutes.",
      "Start with the problem, then how it works, then what you are proud of.",
      "Finish with what you learned.",
    ],
    mustHave: [
      "Say the problem: signage tools are paid or need special hardware, and here any browser can be a screen.",
      "Say the flow: content, playlist, assignment, and one manifest for each screen published over MQTT.",
      "Say how offline works: a service worker saves the player page and the files of the playing playlist.",
      "Say the limits and the quality: 3 screens, 30 images, 150 MB of video, staging and production, GitHub Actions.",
    ],
    niceToHave: ["Say that uploads are checked in the browser.", "Say the version, 1.7.0, and what you learned."],
    plan: [
      "The 30-second pitch, in short.",
      "The problem it solves and why a browser is enough.",
      "The flow from content to a manifest on the screen.",
      "Offline playback.",
      "The limits and the checks.",
      "How it is shipped, and what you learned.",
    ],
    keyPoints: [
      "The problem is that signage tools are paid or need special hardware; here any device with a browser can be a screen.",
      "Content goes into a playlist, an assignment gives it to a screen for a time window, and the server publishes one manifest per screen over MQTT.",
      "A service worker saves the player page and the files of the playing playlist, so a screen plays offline.",
      "It has limits and checks (3 screens, 30 images, 150 MB of video) and ships through staging and production with GitHub Actions.",
    ],
    model: {
      explanation: [
        "Give the 30-second pitch first, then add the points in the same order every time.",
        "The manifest is the key idea: one JSON document per screen, published to that screen's own topic.",
        "Offline is the second key idea: the screen plays what it saved until the playlist ends.",
        "Numbers make it real: 3 screens, 30 images, 150 MB, a 10-second heartbeat.",
        "End with what you learned, so it sounds like growth and not a list.",
      ],
      commonMistakes: [
        "Reading the list of features instead of telling the flow.",
        "Forgetting the problem, so the app sounds like a toy.",
        "Not saying what you learned.",
      ],
      followUps: [
        {
          question: "Why MQTT and not polling or WebSockets?",
          answer: "MQTT gives me one topic per screen and retained messages, so a screen that connects late still gets its latest manifest. Polling wastes requests, and a WebSocket server would need me to build the last-message memory myself.",
        },
        {
          question: "How many screens can it handle?",
          answer: "Each account is limited to 3 screens today. At 10,000 screens the heartbeats alone would be about 1,000 a second, so I would keep last-seen in memory and write in batches.",
        },
        {
          question: "How do you deploy it?",
          answer: "A Docker image of the server is built on every merge and run on Render for staging. A version tag promotes the same image to production without a rebuild, and the client is a static site.",
        },
      ],
      selfCheck: [
        "Did I start with the problem?",
        "Did I explain the flow and the manifest?",
        "Did I explain offline playback?",
        "Did I give numbers and the way it is shipped?",
        "Did I end with what I learned?",
      ],
      spoken:
        "CastWise is a free digital signage manager that I designed and released. Small businesses need to show content on screens, and most tools are paid or need special hardware, so I made it work on any device with a browser. A user uploads content, builds a playlist, and assigns it to a screen for a time window. The server builds one manifest for each screen and publishes it over MQTT, so the screen updates at once. A service worker saves the files of the playing playlist, so the screen keeps playing without internet. Each account has 3 screens, 30 images and 150 MB of video, and it ships through staging and production with GitHub Actions. An AI wrote the code from my instructions, and I directed, reviewed, tested and deployed it. I learned real-time messaging, JWT with a refresh cookie, offline-first design, and how to review AI-written code.",
    },
  },
  {
    id: "cw-pitch-publish",
    partId: "castwise-pitch",
    title: "Walk me through what happens when you press Publish",
    level: "basic",
    requirements: [
      "An owner presses Publish for a playlist on a screen.",
      "Walk me through everything that happens, from the click to the screen changing.",
      "Say what the server checks and what the screen does.",
    ],
    mustHave: [
      "The client sends POST /assignments with the screen, the playlist and the time window.",
      "The server checks that the screen and the playlist belong to the user (403 if not).",
      "The server builds the manifest and publishes it as a retained MQTT message.",
      "The player is subscribed and plays the item whose time window covers now.",
    ],
    niceToHave: ["Mention the skipped slots.", "Mention why the message is retained."],
    plan: [
      "The click: POST /assignments.",
      "The checks: the screen and the playlist belong to the user.",
      "The save: the Assignment is stored.",
      "The manifest: all assignments of the screen, each with its playlist content minus the skipped slots.",
      "The publish: a retained message on the screen's own topic.",
      "The screen: the player plays the item whose time window covers now.",
    ],
    keyPoints: [
      "The client sends POST /assignments, and the server checks that the screen and the playlist belong to the user.",
      "The server saves the Assignment and builds the screen's manifest from its assignments, with each playlist's content minus the skipped slots.",
      "The manifest is published to the screen's own topic as a retained MQTT message.",
      "The player page is subscribed, receives it and plays the item whose time window covers the current time.",
    ],
    model: {
      explanation: [
        "The ownership check is what keeps one user from publishing to another user's screen.",
        "The manifest is built on the server, so the player only has to play what it is given.",
        "Retained means the broker keeps the last message, so a screen that connects late still gets the manifest.",
        "The same push happens when a playlist is edited, so every screen that uses it updates.",
        "The player decides what plays now from the time windows in the manifest.",
      ],
      commonMistakes: [
        "Skipping the checks and going straight to MQTT.",
        "Forgetting why the message is retained.",
        "Saying the player asks the server on a timer; it is pushed.",
      ],
      followUps: [
        {
          question: "What if the screen is offline when you publish?",
          answer: "The broker keeps the retained manifest. When the screen connects again it receives the latest one at once, and an updated playlist restarts from its first item.",
        },
        {
          question: "What if one screen's manifest fails to build?",
          answer: "A problem with one screen never fails the edit that triggered it. If the screen was deleted its assignments are cleaned up; any other problem is only logged.",
        },
        {
          question: "How does the server know which assignment is playing now?",
          answer: "It does not decide; it sends all assignments with their begin and end times. The player picks the one whose window covers the current time.",
        },
      ],
      selfCheck: [
        "Did I start with POST /assignments?",
        "Did I say what the server checks?",
        "Did I say the manifest is built on the server?",
        "Did I say retained, and why?",
        "Did I say what the player does at the end?",
      ],
      spoken:
        "The owner presses Publish and the client sends POST /assignments with the screen, the playlist and the time window. The server checks that the screen and the playlist both belong to the user, and refuses with a 403 otherwise. It saves the assignment, builds the screen's manifest from all its assignments, with each playlist's content minus the skipped slots, and publishes it to the screen's own MQTT topic as a retained message. The player page is subscribed to that topic, receives the manifest and plays the item whose time window covers the current time.",
    },
  },
  {
    id: "cw-pitch-pairing",
    partId: "castwise-pitch",
    title: "How does pairing a screen work?",
    level: "basic",
    requirements: [
      "A TV has no keyboard, so nobody can sign in on it.",
      "How does a TV become one of the owner's screens?",
      "Say what limits and protections you added.",
    ],
    mustHave: [
      "The TV asks the server for an 8-character code that expires in 15 minutes.",
      "The owner types the code in the dashboard while signed in, and the server creates the screen.",
      "The TV polls the status and receives the screen's own long token.",
      "The code is rate limited, and an account is limited to 3 screens.",
    ],
    niceToHave: ["Say that expired codes disappear by a TTL index.", "Say that the screen uses its token, not the database id."],
    plan: [
      "The TV opens the player page and asks for a code.",
      "The server creates the code: 8 characters, 15 minutes, rate limited.",
      "The owner types the code in the dashboard (signed in).",
      "The server checks the code and the 3-screen limit, creates the screen and marks the code claimed.",
      "The TV polls the status and receives its token.",
      "From then on the screen uses the token and sends a heartbeat.",
    ],
    keyPoints: [
      "The TV asks for an 8-character code that is valid for 15 minutes and is rate limited.",
      "The signed-in owner enters the code, and the server checks it and the 3-screen limit, creates the screen and marks the code claimed.",
      "The TV polls the code status and, once it is claimed, receives the screen's own long random token.",
      "The screen then uses that token, not the database id, for its calls and sends a heartbeat every 10 seconds.",
    ],
    model: {
      explanation: [
        "The owner is the one who signs in; the TV only proves that it saw the code.",
        "The code is made from letters and digits without look-alikes, and a unique index prevents duplicates.",
        "A TTL index removes codes that were never claimed.",
        "The token is long and random, and it is never sent anywhere except to the paired screen.",
        "The heartbeat every 10 seconds keeps the screen marked online; 20 seconds without one marks it offline.",
      ],
      commonMistakes: [
        "Saying the TV signs in with a password.",
        "Forgetting the limits: 15 minutes, 3 screens, rate limiting.",
        "Saying the screen is identified by its database id.",
      ],
      followUps: [
        {
          question: "Why a code and not a QR code?",
          answer: "A code works on any browser and any TV, including old ones, with no camera needed. A QR code could be added later for phones.",
        },
        {
          question: "What if two codes are the same?",
          answer: "The code has a unique index. If a duplicate is generated, the server catches the duplicate error and creates another one.",
        },
        {
          question: "Can anyone who sees the code take over the screen?",
          answer: "The code lasts 15 minutes, can be claimed once and is rate limited. The token is returned to the TV through the status call, which is the part I would tighten with a one-time read.",
        },
      ],
      selfCheck: [
        "Did I say the TV asks for the code?",
        "Did I say who types it, and that they are signed in?",
        "Did I say how the TV gets its token?",
        "Did I name the limits: 15 minutes, 3 screens, rate limit?",
        "Did I say what the screen does afterwards?",
      ],
      spoken:
        "The TV opens the player page and asks the server for a code: 8 characters, valid for 15 minutes, and rate limited. The owner types the code in the dashboard while signed in, and the server checks the code and the limit of 3 screens, creates the screen and marks the code as claimed. The TV keeps asking for the status of the code, and when it is claimed it receives the screen's own long random token. From then on the screen uses that token for its calls and sends a heartbeat every 10 seconds, and the server marks it offline after 20 seconds without one.",
    },
  },
  {
    id: "cw-pitch-signin",
    partId: "castwise-pitch",
    title: "How do sign-in and refresh work?",
    level: "basic",
    requirements: [
      "Explain how a user signs in and stays signed in.",
      "Say where each token lives and why.",
      "Say what happens when the access token expires and when the page reloads.",
    ],
    mustHave: [
      "Login checks the password with bcrypt and locks the account after repeated failures.",
      "A 30-minute access token is kept in memory only; a 1-day refresh token is in an httpOnly, sameSite strict cookie.",
      "On a 401 the client refreshes once and repeats the request.",
      "On a reload the auth context asks for a refresh first, so the user stays signed in.",
    ],
    niceToHave: ["Mention the warning 5 minutes before the end.", "Mention why the API is served through the frontend."],
    plan: [
      "Login: the password is checked with bcrypt; repeated failures lock the account.",
      "The tokens: a short access token in memory, a long refresh token in an httpOnly cookie.",
      "A request with an expired token answers 401.",
      "The client refreshes once and repeats the request; if that fails it goes to the login page.",
      "A reload starts by asking for a refresh.",
      "The session warning appears 5 minutes before the end.",
    ],
    keyPoints: [
      "Login checks the password with bcrypt and locks the account after repeated failures.",
      "The access token lasts 30 minutes and lives only in memory, and the refresh token lasts a day in an httpOnly, sameSite strict cookie.",
      "When a request answers 401 the client calls refresh once and repeats the request; if that fails it sends the user to the login page.",
      "On a reload the auth context asks for a refresh first, so the user stays signed in, and a warning opens 5 minutes before the end.",
    ],
    model: {
      explanation: [
        "A script injected into the page cannot read a variable it cannot reach or an httpOnly cookie, so a stolen token is short-lived.",
        "The cost is one extra request when the page reloads.",
        "The API is served through the frontend, so the cookie is same-site and is sent with the refresh call.",
        "The refresh route reads the cookie and issues a new access token.",
        "The warning gives an active user the choice to stay signed in or sign out.",
      ],
      commonMistakes: [
        "Saying the token is kept in localStorage.",
        "Forgetting that the client retries once after the refresh.",
        "Forgetting why the cookie is httpOnly.",
      ],
      followUps: [
        {
          question: "Why not keep the token in localStorage?",
          answer: "Any script on the page can read localStorage, so one cross-site scripting bug would steal the token. A variable and an httpOnly cookie are out of reach of injected scripts.",
        },
        {
          question: "Why is the API served through the frontend?",
          answer: "The refresh cookie is sameSite strict, and the website and the API were on different sites, so the browser did not send it. Serving the API through the frontend made it same-site, with no change to the cookie.",
        },
        {
          question: "What happens at logout?",
          answer: "The cookie is cleared and the client forgets its token. Today the server does not store the refresh token, so a copy would stay valid until it expires; storing a hash and rotating it is the improvement.",
        },
      ],
      selfCheck: [
        "Did I say how the password is checked?",
        "Did I say where each token lives?",
        "Did I say what happens on a 401?",
        "Did I say what happens on a reload?",
        "Did I say why the access token is not in localStorage?",
      ],
      spoken:
        "Login checks the password with bcrypt and locks the account after repeated failures. It answers with a 30-minute access token that the client keeps only in memory, and sets a one-day refresh token in an httpOnly, sameSite strict cookie. When a request answers 401, the client calls the refresh route once and repeats the original request, and if that fails it sends the user to the login page. On a page reload the auth context asks for a refresh first, so the user stays signed in, and a warning opens five minutes before the session ends.",
    },
  },
];
