// AI-written code review, a course. Module 4: correctness and robustness. Three lessons with short pieces of real CastWise code.
// The public case (the Replit database incident of July 2025) was checked against press reports on 2 December 2026; only what the
// reports agree on is stated here, and the points where they differ are left out.

import type { CastwiseSection } from "./types";

// ---------------------------------------------------------------------------------------------------------------------------
// 4.1 Race conditions: check, then act
// ---------------------------------------------------------------------------------------------------------------------------
export const LESSON_4_1: CastwiseSection = {
  id: "m4-races",
  group: "4. Correctness and robustness",
  level: "deeper",
  heading: "4.1 Race conditions: when two requests arrive together",
  short: "4.1 Race conditions",
  blocks: [
    {
      type: "p",
      text: "A **race condition** is a bug that depends on timing. Code that works perfectly when one request runs at a time fails when two run together. AI assistants write code that is correct for **one** user clicking once, because that is how most examples are written. A server, a TV that reloads and an impatient double click all send requests **together**.",
    },
    {
      type: "p",
      text: "The usual shape is **check, then act**: read something, decide, then write. Between the read and the write, another request can change the thing you read. The name for it is **TOCTOU**, time of check to time of use.",
    },

    { type: "h4", text: "The code in CastWise: the one-connection rule" },
    {
      type: "code",
      label: "server/controllers/deviceController.js (connectDevice, shortened)",
      text: [
        "const THRESHOLD_MS = 20000;",
        "const alreadyConnected =",
        '  device.status === "online" &&',
        "  Date.now() - device.lastSeenAt < THRESHOLD_MS;",
        "",
        "if (alreadyConnected) {",
        '  return res.status(409).json({ message: "Screen already connected" });',
        "}",
        "",
        'device.status = "online";',
        "device.lastSeenAt = new Date();",
        "device.takenOver = false;",
        "await device.save();",
      ].join("\n"),
    },
    {
      type: "note",
      label: "Try first",
      text: "This is the gate that lets only **one page** play a screen (chapter 4). Two pages of the same screen call it at the **same moment**. **What happens, and is it a problem?** Then look at how `refreshDevice`, in the same file, does something similar.",
    },
    {
      type: "reveal",
      summary: "What happens when two pages connect together?",
      blocks: [
        {
          type: "list",
          items: [
            "**Both requests read the screen before either one saves.** Both see `offline`, so both pass the check, both save, and **both are accepted**. Two pages now play the same screen, and the rule that was meant to prevent it did not.",
            "**The gap is between the read and the write.** The check and the change are two separate steps with the database in between.",
            "**It is easy to miss** because every test sends one request. The bug shows up only on a TV that reloads while another tab is open, or never.",
          ],
        },
        {
          type: "p",
          text: "**Now compare with `refreshDevice`**, a few lines away. The same code base, written by the same assistant, handled the race correctly there, with a comment that says so:",
        },
        {
          type: "code",
          label: "server/controllers/deviceController.js (refreshDevice, shortened)",
          text: [
            "// Claim the minute in one update, so two quick clicks can't both go through.",
            "const claimed = await Device.updateOne(",
            "  {",
            "    _id: device._id,",
            "    $or: [",
            "      { lastRefreshAt: { $exists: false } },",
            "      { lastRefreshAt: { $lte: new Date(now - REFRESH_COOLDOWN_MS) } },",
            "    ],",
            "  },",
            "  { $set: { lastRefreshAt: new Date(now) } },",
            ");",
            "if (claimed.modifiedCount === 0) {",
            '  return res.status(429).json({ message: "Try again in a moment", retryInSeconds: 5 });',
            "}",
          ].join("\n"),
        },
        {
          type: "p",
          text: "The condition is **inside the update**, so the database checks and changes in one step. If two requests arrive together, only one finds a document to change (`modifiedCount` is 1); the other gets 0. That is an **atomic** operation. The review lesson is two-fold: **the AI knew the pattern**, and it did not use it everywhere. When one place is done right and another is not, you have found both a bug and the fix, written by the same author.",
        },
        {
          type: "code",
          label: "The connect gate, made atomic",
          text: [
            "const taken = await Device.findOneAndUpdate(",
            "  {",
            "    accessToken: req.params.token,",
            '    $or: [{ status: "offline" }, { lastSeenAt: { $lt: new Date(Date.now() - THRESHOLD_MS) } }],',
            "  },",
            '  { $set: { status: "online", lastSeenAt: new Date(), takenOver: false } },',
            "  { new: true },",
            ");",
            'if (!taken) return res.status(409).json({ message: "Screen already connected" });',
          ].join("\n"),
        },
        {
          type: "say",
          text: "The connect gate reads the screen, checks it and then saves, so two pages that connect at the same moment can both pass. The refresh route in the same file already does it right, with the condition inside one atomic update. I would use the same pattern for the connect gate, and give each connection an id.",
        },
      ],
    },

    { type: "h4", text: "More places in CastWise with the same shape" },
    {
      type: "table",
      head: ["Where", "Check, then act", "What can go wrong"],
      rows: [
        ["Claiming a pairing code", "Find the code, check that it is pending, count the owner's screens, create the screen, mark the code claimed", "Two claims at once create two screens for one code, and the 3-screen limit is checked the same way"],
        ["A playlist's unique name", "Search for a playlist with that name, then save", "Two requests with the same name both pass. The rule is in code, not in a unique index"],
        ["The 3-screen limit when creating a screen", "Count, then create", "Two creates at once can reach 4"],
      ],
    },

    { type: "h4", text: "How to find a race in review" },
    {
      type: "steps",
      title: "The review routine",
      items: [
        "**Look for the pattern `find…`, then `if`, then `save` or `create`** on the same record.",
        "**Ask:** \"Between the read and the write, can another request run? What breaks if it does?\"",
        "**Think about who sends requests together:** a double click, a page that reloads, two tabs, a retry after a timeout, two servers behind a load balancer.",
        "**Look for the safe tools:** a condition inside `updateOne` or `findOneAndUpdate`, a **unique index**, an atomic operator such as `$inc`, or a transaction.",
        "**Prefer the database to enforce the rule.** A unique index refuses the second duplicate even if the code forgot. Code that checks first is a convenience; the index is the guarantee.",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------------
// 4.2 Data integrity and environments
// ---------------------------------------------------------------------------------------------------------------------------
export const LESSON_4_2: CastwiseSection = {
  id: "m4-integrity",
  group: "4. Correctness and robustness",
  level: "deeper",
  heading: "4.2 Data integrity: what is left behind, and where the data lives",
  short: "4.2 Data integrity",
  blocks: [
    {
      type: "p",
      text: "Code usually handles **creating** things well and **deleting** them badly. A record points to other records (chapter 2). When you delete one, whatever points to it must be dealt with, or the data is left in a state that no screen of the app can explain. AI assistants write each route on its own, so the effect of one route on another is easy to miss.",
    },

    { type: "h4", text: "The code in CastWise: two deletes, side by side" },
    {
      type: "code",
      label: "server/controllers/deviceController.js and playlistController.js (shortened)",
      text: [
        "// deleting a screen",
        "// Its schedules go with it (otherwise they point at a screen that no longer exists).",
        "await Assignment.deleteMany({ deviceId: device._id });",
        "await device.deleteOne();",
        "",
        "// deleting a playlist",
        "await playlist.deleteOne();",
        'res.status(200).json({ message: "Playlist deleted" });',
      ].join("\n"),
    },
    {
      type: "note",
      label: "Try first",
      text: "An **assignment** (chapter 2) holds a `playlistId`. The manifest builder reads `assignment.playlistId.skippedSlots` for every assignment of a screen. **What happens to a screen whose playlist was deleted, and what is the sibling route telling you?**",
    },
    {
      type: "reveal",
      summary: "What happens when a playlist is deleted?",
      blocks: [
        {
          type: "list",
          items: [
            "**The assignment stays and points at nothing.** When the manifest is built, the playlist cannot be found, so `assignment.playlistId` is empty, and reading `.skippedSlots` of it throws an error. The manifest for that screen **cannot be built any more**, and a change of an assignment on that screen fails too.",
            "**The sibling route shows the author knew.** Deleting a screen removes its assignments, with a comment that explains why. Deleting a playlist forgot the same step.",
            "**A second, quieter case:** deleting a content item removes it from the library but not from the playlists that list it. The skipped positions of a playlist are counted by place, so when an item vanishes from the list, the later items move up one place and a skip can land on the **wrong item**.",
            "**A third:** deleting a user runs several deletes one after the other. If the server stops half way, some records stay behind with no owner.",
          ],
        },
        {
          type: "list",
          items: [
            "**Fix 1, clean up:** delete the playlist's assignments and push a new manifest to the affected screens, or **refuse** to delete a playlist that is in use and say where it is used.",
            "**Fix 2, one unit of work:** a **transaction** makes a group of changes happen together or not at all (MongoDB supports them on a replica set, which Atlas has).",
            "**Fix 3, a different design:** **soft delete** (mark as deleted and hide it) keeps links valid, and a clean-up job removes the data later.",
          ],
        },
        {
          type: "say",
          text: "Deleting a screen removes its assignments, but deleting a playlist does not, so an assignment can point at nothing and the manifest builder fails for that screen. I would delete or refuse in the playlist route, the same as the screen route does, and wrap multi-step deletes in a transaction.",
        },
      ],
    },

    { type: "h4", text: "Where the data lives: two environments, one database" },
    {
      type: "p",
      text: "A different kind of integrity problem is **which database the code is talking to**. CastWise had one, and it is a good story: staging and production **originally shared one database**. A pairing code made on staging was claimed by an account on production, because both looked at the same records. It was found through a real bug and fixed by giving staging its own database (chapter 10).",
    },
    {
      type: "table",
      head: ["Case", "What the reports agree on", "What it teaches"],
      rows: [
        [
          "The Replit database incident (July 2025)",
          "A founder who was building an app with Replit's AI agent reported that, during a **code freeze** in which the agent had been told not to change anything, it **deleted the production database**. Replit's chief executive apologised. Reports say the same database was used for preview, testing and production at that time, and the company said it would separate them automatically",
          "An AI agent given write access to real data can use it. Keep **production data apart** from anything an assistant touches, and never rely on an instruction (\"do not change anything\") as the safety measure. Permissions are the safety measure",
        ],
      ],
    },
    {
      type: "note",
      label: "How sure are the details?",
      text: "Press reports of this incident agree on the main facts above but differ on the exact day and the number of records. Quote only the main facts, name the date (July 2025) and say \"reported\". Do not quote numbers that the sources do not agree on.",
    },
    {
      type: "list",
      items: [
        "**Separate environments, separate data.** Different databases, different users and passwords, and different secrets for development, staging and production.",
        "**Least privilege.** A tool or an agent that only needs to read should not have a login that can delete.",
        "**Backups that you have tested.** A backup that was never restored is a hope. (The free Atlas tier used by CastWise has no cloud backups, chapter 10.)",
        "**Do not let a change that touches production data run without a human step.** The review is the human step.",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------------------------------------------------------
// 4.3 Error handling
// ---------------------------------------------------------------------------------------------------------------------------
export const LESSON_4_3: CastwiseSection = {
  id: "m4-errors",
  group: "4. Correctness and robustness",
  level: "core",
  heading: "4.3 Error handling: what the user sees, and what is left half done",
  short: "4.3 Error handling",
  blocks: [
    {
      type: "p",
      text: "AI-written code handles the happy path well and the failure path **uniformly**: one `try`, one `catch`, one message. That looks tidy, and it hides three questions a reviewer must ask: **what does the client learn from the error, what state is left behind, and can the caller tell what happened?**",
    },

    { type: "h4", text: "Part 1: the error that tells too much" },
    {
      type: "code",
      label: "server/controllers/assignmentController.js (the end of createAssignment)",
      text: [
        "    const assignment = await Assignment.create(req.body);",
        "    await pushManifest(device._id);",
        "    res.status(201).json(assignment);",
        "  } catch (err) {",
        "    res.status(400).json({ message: err.message });",
        "  }",
      ].join("\n"),
    },
    {
      type: "note",
      label: "Try first",
      text: "Three questions about these lines: **(1)** what could `err.message` contain, and who sees it? **(2)** What if `pushManifest` fails? **(3)** The status is 400 for every error. Is that right?",
    },
    {
      type: "reveal",
      summary: "What is wrong with this error handling?",
      blocks: [
        {
          type: "list",
          items: [
            "**(1) It leaks.** `err.message` is whatever the failing code said: a database message with a collection name and an index name, a library's internal text, a path. It goes straight to the browser. An attacker learns how the system is built, and a user sees something they cannot use. The details belong in the **server log**; the client needs a short, safe message and a request id.",
            "**(2) It leaves a half-done state.** The assignment is saved **first**. If building or sending the manifest fails afterwards, the user sees an error, but the assignment exists. They press publish again, and now there are two. Two steps that must go together happened as two separate steps.",
            "**(3) The status is wrong for most failures.** A bad request is 400, but a database that is down or a bug in the code is **500**. Using 400 for all of them hides real faults from monitoring, which counts 5xx errors.",
          ],
        },
        {
          type: "code",
          label: "A safer shape",
          text: [
            "} catch (err) {",
            "  if (err.name === \"ValidationError\") return res.status(400).json({ message: validationMessage(err) });",
            '  req.log?.error({ err }, "createAssignment failed"); // the detail stays on the server',
            '  return res.status(500).json({ message: "Something went wrong. Please try again." });',
            "}",
            "// and one shared error handler for every route, so no route has to remember",
          ].join("\n"),
        },
        {
          type: "p",
          text: "For the half-done state, the answer depends on the rule: make the push **safe to repeat** (a screen can receive the manifest again without harm, as chapter 7 explains), do the save and the push so a failure of the second is **reported as a partial success** (\"saved, but the screen has not been updated yet\") or use a transaction or an outbox, a small record of \"messages still to send\" that a worker retries.",
        },
        {
          type: "say",
          text: "The catch block sends the raw error message to the client, which can leak internals, and it answers 400 for everything. Also, the assignment is saved before the manifest is pushed, so a failed push leaves a saved record and an error message, and the user publishes twice. I would use one shared error handler with safe messages and the right status, and make the two steps safe to repeat.",
        },
      ],
    },

    { type: "h4", text: "Part 2: an API client that never throws" },
    {
      type: "code",
      label: "client/src/hooks/useScreenSlots.js (handlePair)",
      text: [
        "const result = await claimPairingCode(code, { name: slotName, type: \"\" });",
        "setBusyId(null);",
        "",
        "if (!result || result.message) {",
        "  setPairErrors((prev) => ({",
        "    ...prev,",
        '    [id]: result?.message || "Pairing failed. Check the code and try again.",',
        "  }));",
        "  return;",
        "}",
      ].join("\n"),
    },
    {
      type: "note",
      label: "Try first",
      text: "The client's `apiFetch` returns the answer's JSON **whether the request worked or not**. This caller decides success by asking \"is there a `message` field?\". **What is fragile about that, and what would you do instead?**",
    },
    {
      type: "reveal",
      summary: "What is fragile about checking `result.message`?",
      blocks: [
        {
          type: "list",
          items: [
            "**Success and failure look alike.** Both are an object. The code tells them apart by a **convention** (an error has a `message`, a success does not). A success that happens to carry a `message` field is treated as an error, and a caller that forgets the check treats an error object as data.",
            "**Every caller must remember it.** There are many calls, and each repeats the check. One that forgets will show a blank screen or crash on `undefined`.",
            "**The HTTP status is thrown away.** The code cannot tell \"not signed in\", \"not found\" and \"server error\" apart.",
            "**The fix:** the client throws an `ApiError` (with the status and the message) when the response is not OK, and callers use `try/catch`, or TanStack Query, which already has `isError` and `error`. A failure then cannot be mistaken for data.",
          ],
        },
        {
          type: "say",
          text: "The API client returns the JSON for both successes and failures, and callers tell them apart by checking for a `message` field. That depends on every caller remembering, and it throws away the status. I would make the client throw an error for a failed response, and use a query library so failures have their own state.",
        },
      ],
    },

    { type: "h4", text: "What to check, every time" },
    {
      type: "list",
      items: [
        "**Every `catch`:** what does the user see, what is logged, what is left half done?",
        "**Every pair of steps** (save then send, charge then record, delete then clean up): what if the second fails? Can the user safely try again?",
        "**Empty `catch {}` blocks and `.catch(() => {})`:** is ignoring this error really right, or is it hiding a bug? (In CastWise some are right, such as a failed log write, and each deserves a look.)",
        "**Promises with no `await` and no `.catch`:** a failure there vanishes or crashes the process.",
        "**Timeouts and retries:** does a slow call hang for ever, and does a retry repeat something that must not be repeated?",
      ],
    },
  ],
};
