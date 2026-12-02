// System design and decisions: the page "start here" (how to answer a design question about your own project), and module 4, "scale
// and the design round": CastWise at 10,000 screens, and designing a digital signage platform from scratch in an interview.
// The numbers are back-of-envelope estimates, and the page says which are assumptions.

import type { CastwiseSection } from "./types";

// ---------------------------------------------------------------------------------------------------------------------------
// Start here
// ---------------------------------------------------------------------------------------------------------------------------
export const DESIGN_START: CastwiseSection = {
  id: "d0-start",
  group: "Start here",
  level: "core",
  heading: "Start here: how to answer a design question about your own project",
  short: "How to answer",
  blocks: [
    {
      type: "p",
      text: "In an interview about a project, the interviewer is not testing what the project does. They are testing **how you decide**. A design question about your project is always a version of four questions: **Why this? What else did you consider? What did it cost? What would you change at ten times, or a hundred times, the size?** This part prepares you to answer all four for each of the 11 decisions of CastWise, and to design a system like it from a blank page.",
    },

    { type: "h4", text: "The shape of every decision page" },
    {
      type: "table",
      head: ["Section", "What it gives you", "The interview question it answers"],
      rows: [
        ["The problem", "The need, in one or two sentences", "\"What was the problem?\""],
        ["The options", "At least three, with one honest line for and against", "\"What else did you consider?\""],
        ["What was chosen", "The facts of the real design", "\"How does it work?\""],
        ["The trade-offs", "What it costs, said without hiding", "\"What are the downsides?\""],
        ["At 100 times the size", "What breaks first and the fix", "\"How would it scale?\""],
        ["In the interview", "How the question is asked, what a strong answer contains, the traps, the follow-ups with answers, and a sentence to say", "\"Explain it in a minute.\""],
      ],
    },

    { type: "h4", text: "The one-minute answer" },
    {
      type: "say",
      text: "The problem was [the need]. I looked at [option A], [option B] and [option C]. I chose [C] because [two reasons]. It costs [the main trade-off]. And at ten thousand screens the first thing to break would be [the bottleneck], which I would fix by [the change].",
    },
    {
      type: "p",
      text: "Practise this sentence on each decision until it takes about a minute. It has the four parts that interviewers listen for, in the order they expect them.",
    },

    { type: "h4", text: "Say honestly who decided" },
    {
      type: "p",
      text: "CastWise's code was written by an AI assistant from your instructions, and the decisions were weighed in the project's decision notes. When the interviewer asks \"why did **you** choose this?\", the true answer is different for each decision. Use the row that is true:",
    },
    {
      type: "table",
      head: ["The truth", "What to say"],
      rows: [
        ["You picked between options that were laid out", "\"I chose X over Y because...\""],
        ["The assistant proposed it and you checked it", "\"The assistant proposed X. I checked it against Y and kept it because...\""],
        ["You specified the behaviour and the assistant wrote the code", "\"I specified what it must do, and the assistant wrote it. I reviewed and tested it.\""],
        ["You do not remember why", "\"I would have to look at my notes, but here is what the code does and the trade-off I see in it.\""],
      ],
    },
    {
      type: "note",
      label: "Never",
      text: "Never say \"I built it from scratch\" about code you directed and reviewed, and never invent a reason that your notes do not give. An interviewer who asks one more \"why\" will find the gap, and a gap in honesty costs more than a gap in knowledge.",
    },

    { type: "h4", text: "Common traps in design answers" },
    {
      type: "list",
      items: [
        "**Naming a technology and stopping.** \"We used MQTT\" is not an answer. The reason, the alternative and the cost are.",
        "**Presenting the design as perfect.** Every design has trade-offs. Saying them first shows judgement.",
        "**Not knowing the numbers.** \"It scales\" means nothing. \"About a thousand heartbeats a second at ten thousand screens\" means something.",
        "**Answering a different question.** Listen for \"why\", \"what else\" and \"what would you change\", and answer that one.",
        "**Going on for five minutes.** Say the one-minute version, then wait for the follow-up.",
      ],
    },

    { type: "h4", text: "The 11 decisions at a glance" },
    {
      type: "table",
      head: ["#", "Decision", "One line"],
      rows: [
        ["1", "MQTT with retained messages", "Push to screens that come and go, and a late screen gets the current playlist"],
        ["2", "The manifest composer", "The server builds one answer for each screen; the screen decides by its own clock"],
        ["3", "Sign-in and tokens", "A short token in memory and a long one in an httpOnly cookie, the API behind the front end"],
        ["4", "Offline playback", "A service worker and the Cache API, with clear rules about what plays"],
        ["5", "Pairing with a short code", "The owner signs in; the TV only proves that it saw the code"],
        ["6", "Screen identity", "A long random token, not the database id"],
        ["7", "Expiry by the database", "TTL indexes do the clean-up, but never for correctness"],
        ["8", "One broker, two environments", "A topic prefix as a namespace"],
        ["9", "Checking uploads in the browser", "A free first filter with a second layer of policy"],
        ["10", "Shipping the server", "Build once, promote the same image"],
        ["11", "A decision that changed", "Skip by position, after a real case broke skip by id"],
      ],
    },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------------
// CastWise at 10,000 screens
// ---------------------------------------------------------------------------------------------------------------------------
export const DESIGN_SCALE: CastwiseSection = {
  id: "d12-scale",
  group: "4. Scale and the design round",
  level: "deeper",
  heading: "CastWise at 10,000 screens: what breaks first",
  short: "CastWise at 10,000 screens",
  blocks: [
    {
      type: "p",
      text: "\"How would this scale?\" is the question that ends many design interviews. A good answer is not \"add more servers\". It is a **short list of numbers**, then **what breaks first**, then **what you change**. This page does that for CastWise, from today's size (a few users, up to 3 screens each) to **10,000 screens**.",
    },

    { type: "h4", text: "Back-of-envelope numbers, to say aloud" },
    {
      type: "table",
      head: ["Quantity", "How it is worked out", "Result"],
      rows: [
        ["Permanent connections to the broker", "One for each screen, all day", "**10,000**"],
        ["Heartbeats", "10,000 screens, one message every 10 seconds", "**about 1,000 messages a second**"],
        ["Database writes from heartbeats", "Each heartbeat updates a record (as it does today)", "**about 1,000 writes a second**"],
        ["Online time on the free broker plan", "A screen online for a month is 43,200 minutes; the plan gives 1,000,000 session minutes", "**about 23 screens** online all month"],
        ["First sync of media", "An **assumption** of 50 MB for each screen's playlist, times 10,000", "**about 500 GB**"],
        ["Manifest builds after an edit", "A playlist used by 1,000 screens", "**1,000 builds and 1,000 publishes**"],
        ["The \"is this screen still online?\" scan", "Every 15 seconds the server loads all online screens and updates them one by one", "**10,000 records every 15 seconds**"],
      ],
    },
    {
      type: "note",
      label: "Say which numbers are assumptions",
      text: "The 50 MB playlist is an **assumption** (a mix of images and a few videos). Say so in the interview. An interviewer likes \"I assumed 50 MB, and I would measure it\" more than a number that sounds sure and has no source.",
    },

    { type: "h4", text: "What breaks first, in order" },
    {
      type: "steps",
      items: [
        "**The free broker plan.** It cannot hold 10,000 connections or the session minutes. Move to a clustered, paid broker.",
        "**Heartbeat writes to the database.** About 1,000 a second is a steady load for a small database. Keep \"last seen\" in memory or a cache, write rarely, or use the broker's Last Will and a retained status, so the broker announces a screen that vanished.",
        "**The offline checker.** It runs inside every API instance and scans all online screens every 15 seconds. With several instances it would run several times. Make it a single worker, or use a lock, and change it to one `updateMany` with a time filter.",
        "**Manifest fan-out.** Editing a popular playlist rebuilds 1,000 manifests. Build the shared part once, send only the fields a screen needs, and push through a queue.",
        "**Media delivery.** 500 GB at the first sync from one place. Serve through a CDN and stagger the downloads, and let screens resume.",
        "**The in-memory rate limits.** Each instance counts alone, so the limits are multiplied. Use a shared store.",
        "**One region.** Screens far away see the delay. Put brokers and media close to them.",
      ],
    },

    { type: "h4", text: "Single points of failure" },
    {
      type: "table",
      head: ["Part", "What happens if it stops", "How to protect it"],
      rows: [
        ["The API server (one instance, which sleeps on the free plan)", "No new publishes, no sign-in. Screens keep playing what they saved. Statuses go stale, because the checker stops", "Several instances, health checks, a worker for the jobs"],
        ["The broker", "No pushes, no heartbeats. Screens keep playing", "A cluster, and alerts"],
        ["The database", "The API cannot read or save. Screens keep playing", "A replica set, backups that are tested"],
        ["The media service", "New files do not download. Saved files keep playing", "A CDN with fallbacks"],
      ],
    },
    {
      type: "p",
      text: "The pattern is the same in every row, and it is the design's best feature: **a screen keeps playing what it has saved, whatever fails**. Say that sentence in the interview. It is the reason for the offline design, and it turns every \"what if X goes down?\" into a short, confident answer.",
    },

    { type: "h4", text: "In the interview" },
    {
      type: "list",
      items: [
        "\"How would you scale it to ten thousand screens?\"",
        "\"Where is the single point of failure?\"",
        "\"What would you monitor?\" (connections, messages a second, heartbeat age, deploy health, quota, storage reports, error rates)",
        "\"What would you not change?\" (the manifest idea, the screen deciding by its own clock, the offline rules)",
      ],
    },
    {
      type: "reveal",
      summary: "Try first: answer \"How would you scale it to ten thousand screens?\" in four sentences",
      blocks: [
        {
          type: "say",
          text: "Ten thousand screens means ten thousand permanent connections and about a thousand heartbeats a second, so the free broker and the heartbeat writes to the database break first. I would move to a clustered broker, keep last-seen in memory or use the Last Will, and run the offline checker as one worker. Media would go through a CDN with staggered downloads, since a first sync could be around 500 gigabytes on my assumption of 50 megabytes a screen. And I would keep the design idea that already helps: a screen plays what it has saved, whatever fails.",
        },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------------
// Designing it from scratch
// ---------------------------------------------------------------------------------------------------------------------------
export const DESIGN_SCRATCH: CastwiseSection = {
  id: "d13-scratch",
  group: "4. Scale and the design round",
  level: "core",
  heading: "The design round: design a digital signage platform in 45 minutes",
  short: "Design it from scratch",
  blocks: [
    {
      type: "p",
      text: "Some interviews skip your project and ask: **\"Design a platform that shows content on many screens.\"** You have already built one, so you have an advantage: you know where the hard parts are. This page is the walk-through, with CastWise as your anchor, in the usual order of a design round.",
    },
    {
      type: "graph",
      label: "The architecture you would draw on the board",
      width: 360,
      height: 250,
      nodes: [
        { id: "browser", label: "Owner's browser", sub: "dashboard", x: 76, y: 36, w: 124 },
        { id: "api", label: "API server", sub: "saves in the database", x: 284, y: 36, w: 124 },
        { id: "cdn", label: "Media / CDN", sub: "images and videos", x: 76, y: 128, w: 124 },
        { id: "broker", label: "Message broker", sub: "pushes to screens", x: 284, y: 128, w: 124 },
        { id: "tv", label: "Screen (TV)", sub: "plays, saves offline", x: 76, y: 216, w: 124 },
      ],
      edges: [
        { from: "browser", to: "api", label: "HTTPS" },
        { from: "api", to: "broker", label: "publish" },
        { from: "tv", to: "broker", label: "subscribe" },
        { from: "browser", to: "cdn", label: "upload" },
        { from: "tv", to: "cdn", label: "download" },
      ],
    },

    { type: "h4", text: "The seven steps, with the time to spend and what to say" },
    {
      type: "table",
      head: ["Step", "Time", "What to do", "CastWise as the anchor"],
      rows: [
        ["1. Clarify", "5 min", "Ask what the system must do and what matters most. Write down functional and non-functional needs", "Upload, playlists, schedules, many screens, **changes arrive fast**, **screens must not go blank**, a free tier, safe sign-in"],
        ["2. Estimate", "5 min", "A few numbers: screens, messages, storage, bandwidth", "10,000 screens, 1,000 heartbeats a second, about 500 GB for a first sync (an assumption, said aloud)"],
        ["3. The data and the API", "8 min", "The entities and the main calls", "User, Content, Playlist, Device, Assignment; publish, list, pair; the manifest as the one answer for a screen"],
        ["4. The architecture", "10 min", "Draw the picture above and walk one request through it", "Publish: the dashboard calls the API, the API saves and builds the manifest, publishes it, the screen receives it"],
        ["5. The deep dive", "12 min", "Choose the two hardest parts and go deep", "**Real-time delivery** (push, retained, heartbeats) and **offline** (what plays when the network is gone)"],
        ["6. Bottlenecks and trade-offs", "5 min", "Say what breaks first and what it costs", "The broker and the heartbeat writes, the manifest fan-out, the media bandwidth, one single worker for jobs"],
        ["7. Wrap up", "Remaining", "Summarise, and name what you would add", "Security (per-screen credentials), monitoring, tests"],
      ],
    },
    {
      type: "p",
      text: "This follows the same framework as the answer framework of the System design section (requirements, estimates, API, data model, scaling, trade-offs). If you practise it on CastWise, you can then use it on any design question.",
    },

    { type: "h4", text: "The requirements that make this system special" },
    {
      type: "list",
      items: [
        "**Push, not pull:** a change must reach a screen in seconds, so a broker or a long-lived connection is needed.",
        "**Unreliable endpoints:** screens go offline, reload and restart. The design must keep working, so a screen saves what it needs and decides by its own clock.",
        "**Scheduling:** time windows, overlaps and time zones (stored in UTC).",
        "**A tiny device:** little storage and old browsers, so files are small and saved carefully.",
        "**Cost:** the whole system runs on free tiers, which shapes the choices.",
      ],
    },

    { type: "h4", text: "Mistakes that lose points in the round" },
    {
      type: "list",
      items: [
        "**Starting to draw before you ask anything.** Ten minutes of clarifying saves twenty of wrong design.",
        "**Skipping the numbers.** A design with no estimates cannot say what breaks first.",
        "**Drawing everything at the same depth.** Pick two parts and go deep; mention the rest in a line.",
        "**Not saying the trade-off.** Every box on the board has a cost. Say it before you are asked.",
        "**Not tying the answer to the requirements.** Return to \"screens must not go blank\" whenever you choose something.",
      ],
    },
    {
      type: "reveal",
      summary: "Try first: what are the two deep dives you would choose, and why?",
      blocks: [
        {
          type: "p",
          text: "**Real-time delivery** and **offline behaviour**, because they are where this system differs from an ordinary website, and where most of the hard decisions are. For real time: push with a broker, one topic for each screen, retained messages for late joiners, heartbeats and a Last Will for presence, and what happens when the broker is down. For offline: what a screen saves, the rule \"play the current playlist until its end, never guess the next\", and how it learns the time. Everything else (users, uploads, sign-in) is a standard web application and can be said in a line each.",
        },
        {
          type: "say",
          text: "I would start by asking what must be true: changes reach screens within seconds, and a screen never goes blank when its network fails. Those two requirements lead to push through a broker with retained messages, and to a screen that saves what it needs and decides by its own clock. Then I would estimate ten thousand screens and say that the heartbeats and the media delivery break first.",
        },
      ],
    },
  ],
};
