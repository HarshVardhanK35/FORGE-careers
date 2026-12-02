// How CastWise works, chapter 2: the data models. Written from the real code (server/models: User, Device, Content, Playlist,
// Assignment, PairingCode, Feedback; services/manifestService; the controllers that create, update and delete them).

import type { CastwiseSection } from "./types";

export const HOW_DATA: CastwiseSection = {
  id: "data",
  heading: "2. The data models: what is stored, how it is connected and how it flows",
  short: "2. Data models",
  blocks: [
    {
      type: "p",
      text: "This chapter explains every collection of the CastWise database: what each field is for, how the collections point to each other, which indexes exist and what they do, and how one piece of data travels from the owner's click to a TV. There are seven models. Read the big picture first, then use the field tables as a reference.",
    },

    { type: "h4", text: "The big picture" },
    {
      type: "p",
      text: "Everything belongs to a **User**. A user uploads **Content** (an image, a video or an app), puts content into a **Playlist** (an ordered list), pairs a **Device** (a screen), and joins a playlist to a screen for a time window with an **Assignment**. A **PairingCode** exists only while a new screen is being paired, and **Feedback** is a message from a user to the admin.",
    },
    {
      type: "graph",
      label: "Picture 1, ownership: every box in the lower row holds the id of its User in the field userId",
      width: 360,
      height: 150,
      nodes: [
        { id: "user", label: "User", sub: "owns everything", x: 180, y: 32, w: 120 },
        { id: "content", label: "Content", x: 46, y: 120, w: 80 },
        { id: "playlist", label: "Playlist", x: 136, y: 120, w: 80 },
        { id: "device", label: "Device", x: 226, y: 120, w: 80 },
        { id: "feedback", label: "Feedback", x: 316, y: 120, w: 80 },
      ],
      edges: [
        { from: "content", to: "user", label: "userId", lx: 214, ly: 72, elbow: true },
        { from: "playlist", to: "user", elbow: true },
        { from: "device", to: "user", elbow: true },
        { from: "feedback", to: "user", elbow: true },
      ],
    },
    {
      type: "graph",
      label: "Picture 2, the links that make a screen play: an arrow points to the document whose id is stored",
      width: 360,
      height: 280,
      nodes: [
        { id: "assignment", label: "Assignment", sub: "beginDT, endDT", x: 76, y: 36, w: 120 },
        { id: "playlist", label: "Playlist", sub: "skippedSlots", x: 76, y: 140, w: 120 },
        { id: "content", label: "Content", sub: "mediaUrl or configBlob", x: 76, y: 244, w: 120 },
        { id: "device", label: "Device", sub: "accessToken", x: 292, y: 36, w: 120 },
        { id: "code", label: "PairingCode", sub: "code, expiresAt", x: 292, y: 140, w: 120 },
      ],
      edges: [
        { from: "assignment", to: "playlist", label: "playlistId" },
        { from: "playlist", to: "content", label: "contentItems[ ]" },
        { from: "assignment", to: "device", label: "deviceId" },
        { from: "code", to: "device", label: "deviceId" },
      ],
    },
    {
      type: "p",
      text: "Picture 1 shows ownership; picture 2 shows how a screen gets its playlist: an assignment joins a screen and a playlist, and the playlist lists its content. The pairing code points to the screen only once it is claimed. The same links, in words, with a note on each:",
    },
    {
      type: "relations",
      label: "Who holds whose id. Read each row as: the first collection stores the id of the second, in the field shown on the arrow.",
      rows: [
        { from: "Content", field: "userId", to: "User", note: "the owner of the file" },
        { from: "Playlist", field: "userId", to: "User", note: "the owner of the playlist" },
        { from: "Device", field: "userId", to: "User", note: "the owner of the screen" },
        { from: "Feedback", field: "userId", to: "User", note: "who sent the message" },
        { from: "Playlist", field: "contentItems[]", to: "Content", note: "a list of ids: the items in play order, and one id may repeat" },
        { from: "Assignment", field: "deviceId", to: "Device", note: "which screen plays it" },
        { from: "Assignment", field: "playlistId", to: "Playlist", note: "which playlist plays (plus beginDT and endDT, the time window)" },
        { from: "PairingCode", field: "deviceId", to: "Device", note: "set only when the owner claims the code" },
      ],
    },
    {
      type: "p",
      text: "Mongoose calls an id that points to another collection a **reference** (`ref`). The database stores only the id; when the app needs the real document, it asks Mongoose to **populate** it, which is a second lookup done for you.",
    },

    { type: "h4", text: "User" },
    {
      type: "table",
      head: ["Field", "Type and rules", "What it is for"],
      rows: [
        ["`firstName`", "String, required, trimmed, max 20 characters", "Shown in the app"],
        ["`lastName`", "String, optional, trimmed, max 20", "Shown in the app"],
        ["`username`", "String, unique, **sparse**, lowercase", "A short handle made at sign-up for the admin list; sparse means old accounts without one do not collide on a missing value"],
        ["`email`", "String, required, **unique**", "The login name; the unique index is the real guard against two accounts with one email"],
        ["`password`", "String, required, `select: false`", "The `bcrypt` hash, never returned by a normal query"],
        ["`role`", "`admin` or `user`, default `user`", "Decides access to the admin routes"],
        ["`emailVerified`", "Boolean, default false", "Login is refused until it is true"],
        ["`verificationToken`, `verificationTokenExpiry`", "String and Date, `select: false`; the date has `expires: 0` (a TTL index)", "The hash of the email link token and its 24-hour end; see the TTL section"],
        ["`resetPasswordToken`, `resetPasswordExpiry`", "String and Date, `select: false`", "The hash of the reset link token and its 1-hour end"],
        ["`failedLoginAttempts`", "Number, default 0, `select: false`", "The counter behind the 5-failure lock"],
        ["`feedbackCount`", "Number, default 0, `select: false`", "How many feedback messages were ever sent; kept on the user so deleting a message does not give the slot back"],
        ["`createdAt`, `updatedAt`", "Added by `timestamps: true`", "Automatic dates on every model"],
      ],
    },
    {
      type: "p",
      text: "A `pre('save')` hook hashes the password with `bcrypt` (cost 10) only when the password changed, and `comparePassword` is a method on every user. `select: false` is a safety default: a field with it is left out of every query unless the code asks for it with `.select('+field')`, so a controller cannot leak a hash by accident.",
    },

    { type: "h4", text: "Content" },
    {
      type: "table",
      head: ["Field", "Type and rules", "What it is for"],
      rows: [
        ["`userId`", "ObjectId, ref `User`, required", "The owner; every route compares it with the signed-in user"],
        ["`name`", "String, required, trimmed, max 60", "The title shown in the library"],
        ["`type`", "`image`, `video` or `app`", "Decides how it is shown and played"],
        ["`folder`", "String, default empty", "A simple label for grouping in the library"],
        ["`mediaUrl`, `thumbnailUrl`", "String", "The Cloudinary addresses of the file and its small picture (images and videos)"],
        ["`configBlob`", "**Mixed** (any JSON)", "The settings of an app (weather city, clock style, feed address); an app has no fixed shape, so the schema does not force one"],
        ["`durationInMillis`", "Number", "How long an item stays on screen (a video uses its own length)"],
        ["`tags`", "Array of String", "Labels for searching"],
        ["`fit`", "`cover` or `contain`", "Fill the screen and crop the edges, or show the whole frame with bars; unset means images cover and videos contain"],
        ["`sizeBytes`", "Number, default 0", "Used for the upload limits and the offline storage check"],
      ],
    },

    { type: "h4", text: "Playlist" },
    {
      type: "table",
      head: ["Field", "Type and rules", "What it is for"],
      rows: [
        ["`userId`", "ObjectId, ref `User`, required", "The owner"],
        ["`name`", "String, required, trimmed, max 60", "Unique per account; the controller checks this, ignoring capitals and extra spaces"],
        ["`description`", "String, default empty, max 200", "Optional text"],
        ["`contentItems`", "Array of ObjectId, ref `Content`", "The ordered list. **The same id may appear more than once**: an image can be added up to 3 times, any other content once (a rule in the controller)"],
        ["`skippedSlots`", "Array of Number", "Positions (0, 1, 2 ...) in `contentItems` that stay in the playlist but are not played. By position, not by content id, so one copy of an image can be skipped while another copy still plays"],
      ],
    },

    { type: "h4", text: "Device (a screen)" },
    {
      type: "table",
      head: ["Field", "Type and rules", "What it is for"],
      rows: [
        ["`name`, `type`", "String, name required, max 30 and 20", "What the owner calls the screen and its kind"],
        ["`userId`", "ObjectId, ref `User`", "The owner; set when the pairing code is claimed"],
        ["`accessToken`", "String, **unique**, `select: false`, default 32 random bytes as hex", "The screen's secret address. Device pages use it instead of the database id, so the id is never exposed to an unauthenticated page"],
        ["`status`", "`online` or `offline`, default offline", "Set from the heartbeat"],
        ["`lastSeenAt`", "Date, default now", "The time of the last heartbeat; a screen silent for 20 seconds is marked offline"],
        ["`takenOver`", "Boolean, default false", "True from \"Take over\" until \"Release\" (or until the physical screen connects again), so the Player page still shows \"Release screen\" after the owner left and came back"],
        ["`lastRefreshAt`", "Date", "When the owner last pressed \"Refresh screen\" (one per minute per screen)"],
      ],
    },

    { type: "h4", text: "Assignment" },
    {
      type: "table",
      head: ["Field", "Type and rules", "What it is for"],
      rows: [
        ["`deviceId`", "ObjectId, ref `Device`, required", "Which screen"],
        ["`playlistId`", "ObjectId, ref `Playlist`, required", "Which playlist"],
        ["`beginDT`", "Date, optional", "The start of the window"],
        ["`endDT`", "Date, required, **TTL index of 86400 seconds**", "The end of the window; the document is deleted one day after it"],
      ],
    },

    { type: "h4", text: "PairingCode and Feedback" },
    {
      type: "table",
      head: ["Model and field", "Type and rules", "What it is for"],
      rows: [
        ["PairingCode `code`", "String, required, **unique**", "The short code a TV shows; the owner types it to claim the screen"],
        ["PairingCode `expiresAt`", "Date, required, **TTL index of 0 seconds**", "Set 15 minutes after the code is made; the document is deleted at that time"],
        ["PairingCode `status`", "`pending` or `claimed`", "A claimed code has a `deviceId`"],
        ["PairingCode `deviceId`", "ObjectId, ref `Device`", "Set when the owner claims it; no real `Device` exists before that"],
        ["Feedback `userId`", "ObjectId, ref `User`, required, **indexed**", "Who sent it"],
        ["Feedback `type`", "`issue`, `suggestion` or `other`, required", "The kind of message"],
        ["Feedback `message`", "String, required, trimmed, max 500", "The text"],
        ["Feedback `status`, `reply`", "`sent`, `seen`, `noted`, `not-planned`; reply max 300", "The admin decides once and answers once"],
        ["Feedback `userUnread`", "Boolean, default false", "Lights the red dot on the user's side until they open the page"],
      ],
    },

    { type: "h4", text: "The relations and what happens when something is deleted" },
    {
      type: "table",
      head: ["Relation", "How it is stored", "When the parent is deleted"],
      rows: [
        ["User has many Content, Playlists, Devices, Feedback", "`userId` on each child", "Deleting a user (admin only) deletes their assignments, devices, feedback, playlists and content, and the uploaded files, **in separate steps**, not in one transaction"],
        ["Playlist has many Content", "`contentItems`, an array of ids on the playlist", "Deleting a content item removes the file and the document, **but not its id from the playlists**"],
        ["Device has many Assignments", "`deviceId` on the assignment", "Deleting a device deletes its assignments"],
        ["Playlist has many Assignments", "`playlistId` on the assignment", "Deleting a playlist does **not** delete its assignments"],
        ["PairingCode points to a Device", "`deviceId` on the code", "Both vanish by themselves (the code by its TTL, the device by the owner)"],
      ],
    },

    { type: "h4", text: "The indexes, and what each one does" },
    {
      type: "table",
      head: ["Index", "Kind", "What it does"],
      rows: [
        ["`User.email`, `User.username`", "Unique (username also sparse)", "The database refuses a second document with the same value; this is the real duplicate guard, not the code that checks first"],
        ["`Device.accessToken`", "Unique", "No two screens can share a secret address, and a lookup by token is fast"],
        ["`PairingCode.code`", "Unique", "No two active codes are equal"],
        ["`PairingCode.expiresAt`", "TTL, 0 seconds", "MongoDB deletes the code when its time has come"],
        ["`Assignment.endDT`", "TTL, 86400 seconds", "MongoDB deletes the assignment one day after its end"],
        ["`User.verificationTokenExpiry`", "TTL, 0 seconds", "**Deletes the whole user document** when the verification time passes (see below)"],
        ["`Feedback.userId`", "Ordinary", "Fast lookup of one user's messages"],
        ["`Feedback.status` + `createdAt` (newest first)", "Compound", "The admin inbox filters by status and lists newest first, so one index serves both"],
      ],
    },
    {
      type: "note",
      label: "A TTL index deletes the whole document, not just a field",
      text: "A TTL (time to live) index watches a date field. A background task in MongoDB runs about **once a minute** and deletes every document whose date plus the given seconds has passed. So deletion is **late by up to a minute or more**, never exact. Because it deletes the *whole document*, putting `expires: 0` on `verificationTokenExpiry` means an account that is never verified within 24 hours **disappears from the database**. That works as a clean-up of unverified sign-ups, and verifying clears the date so the account is safe. Know this behaviour, because it is easy to add a TTL index to a field by accident.",
    },

    { type: "h4", text: "How data flows: from the owner's click to the TV" },
    {
      type: "diagram",
      label: "Publish: the models in the order they are used",
      text: [
        "1. Owner uploads a file         -> Content {userId, mediaUrl, ...}",
        "2. Owner builds a playlist      -> Playlist {userId, contentItems[]}",
        "3. Owner pairs a screen         -> PairingCode -> Device {userId,",
        "                                   accessToken}",
        "4. Owner presses Publish        -> Assignment {deviceId,",
        "                                   playlistId, beginDT, endDT}",
        "5. The server builds a manifest (one JSON for the screen):",
        "     Assignments of the device",
        "       + populate playlistId, then populate its contentItems",
        "       - leave out the items in skippedSlots",
        "6. The manifest is published over MQTT to that screen",
        "7. The screen plays the playlist inside beginDT to endDT",
      ].join("\n"),
    },
    {
      type: "list",
      items: [
        "**The manifest** is built by `manifestService.js` and has this shape: `{ deviceId, deviceName, generatedAt, playlists: [ { assignmentId, beginDT, endDT, playlistName, content: [ ...items ] } ] }`. A screen can hold several assignments, so `playlists` is a list.",
        "**Populate runs twice:** once for the playlist of each assignment, and once for the content items of that playlist (a nested populate). That is three kinds of documents joined in one go for one screen.",
        "**A manifest is pushed again** after every change that touches the screen: a new, edited or deleted assignment, and an edited playlist (for every screen that uses it).",
        "**Skipped slots are applied here**, by position, so a skipped item is simply missing from the manifest and the screen never knows it existed.",
        "**The device authenticates by its token, not by a user:** the screen page calls the server with `accessToken` in the address; the owner's pages use the JWT of chapter 1.",
      ],
    },

    { type: "h4", text: "How the code checks that data belongs to the user" },
    {
      type: "list",
      items: [
        "**Every controller loads the record, then compares its owner with `req.user.id`** and answers 403 on a mismatch (\"Not your playlist\", \"Not your screen\"). Content and playlists have no admin bypass.",
        "**An assignment is checked twice:** the screen must belong to the user and the playlist must belong to the user, so nobody can publish to someone else's screen or with someone else's playlist.",
        "**Caps** are checked in the controller before saving: 3 screens per user, 30 images, videos up to 150 MB (the client mirrors them in `limits.js` for a friendly message, but the server is the authority).",
        "**Text limits** use one helper, `maxLengthWhenChanged`: it checks a field only when the document is new or that field changed, so an old document with a long name can still be saved when something else changes (for example a screen connecting).",
      ],
    },

    { type: "h4", text: "Why the models are built this way" },
    {
      type: "table",
      head: ["Choice", "The reason", "What it costs"],
      rows: [
        ["References, not embedded copies", "A content item is used in many playlists; one copy is edited in one place", "A read needs a populate (an extra lookup)"],
        ["`contentItems` is an array of ids on the playlist", "The order of the array is the play order, and one id can repeat", "A deleted content id can stay behind in the array"],
        ["`configBlob` is Mixed", "Each app has its own settings and apps are added over time, so a fixed schema would need a change for each", "Mongoose cannot check the shape; the app's own settings screen must"],
        ["A random token for the screen, not its id", "An unauthenticated page cannot guess or reuse a database id", "The token is stored as it is (see the issues)"],
        ["TTL indexes for codes and ended assignments", "The database cleans itself; no cleanup job to write", "Deletion is late by about a minute and cannot be switched off for one document"],
        ["`select: false` on secrets", "A forgotten `.select()` cannot leak a hash or a token", "Code that needs the field must ask for it"],
        ["Unique indexes for email, token and code", "Only the database can stop two requests that arrive together", "A duplicate gives an error code to translate into a message"],
      ],
    },

    { type: "h4", text: "Questions you will have, answered" },
    {
      type: "list",
      items: [
        "**What is the difference between a model and a schema?** The schema describes the shape and rules of a document. The model is the tool made from it (`mongoose.model('User', schema)`) with the methods `find`, `create` and so on, and it decides the collection name (`users`).",
        "**What does `populate` really do?** It reads the ids in a reference field and runs another query to fetch those documents, then puts them in place of the ids in the result. It is a join done by Mongoose, not by MongoDB.",
        "**Why is `endDT` required but `beginDT` not?** An assignment must end (the screen plays it until its end time and the TTL cleans it up), but it may start at once.",
        "**Why does a Device exist only after the code is claimed?** An abandoned code must not count against the 3-screen limit. The code lives alone for 15 minutes and then deletes itself.",
        "**Can two playlists contain the same content?** Yes, because they hold only ids. Changing the content changes it everywhere.",
        "**What does `timestamps: true` add?** `createdAt` and `updatedAt`, set by Mongoose on create and on every save.",
        "**Does `unique: true` check my data?** It creates a unique index. The check happens inside MongoDB, so it also works for two requests at the same moment.",
      ],
    },

    { type: "h4", text: "What you can learn from this chapter (the basics of each idea)" },
    {
      type: "list",
      items: [
        "**Document database or relational:** MongoDB stores JSON-like documents that can nest and differ in shape; SQL stores rows in tables with a fixed shape and joins them. CastWise data is a set of lists and settings that change shape (the app settings), which suits documents; money or strict accounting would favour SQL with transactions.",
        "**Embed or reference:** embed data that is always read together and owned by one parent (a comment inside a post); reference data that is shared or large or changes alone (a content item used by many playlists). The rule of thumb: embed for \"has\", reference for \"uses\".",
        "**Indexes:** without an index, a query that filters by a field reads every document (a collection scan). An index is a sorted structure on a field so the database can jump to the match. It speeds reads and slows writes a little. Compound indexes follow the order of the fields: filter first, then sort.",
        "**TTL indexes:** a date field plus a number of seconds. MongoDB removes the documents by itself (about once a minute). Good for sessions, codes, caches and logs.",
        "**Schema design for access patterns:** you design the collections around the questions the app asks (\"all assignments of this screen\"), not around the data in the abstract. Then you add the index that serves each question.",
        "**Validation at three levels:** the browser (friendly), the Mongoose schema (shape and limits) and the database (unique indexes). Only the last one is safe against two requests at once.",
        "**Transactions:** several writes that must all succeed or all fail. MongoDB supports them on a replica set (Atlas does). CastWise does not use them.",
        "**Mass assignment:** copying a whole request body into a document lets a client set fields the code never meant to expose (see the issues).",
      ],
    },

    { type: "h4", text: "Issues I can find in the CastWise data layer (state them only if you are asked)" },
    {
      type: "note",
      label: "How to use this list",
      text: "Each point comes from reading the models and controllers. One thing to check yourself before you quote it: I did not find a guard on the server against deleting a playlist that has assignments, but I did not read the Playlists page for one.",
    },
    {
      type: "list",
      items: [
        "**`Object.assign(document, req.body)` is used in the update routes of playlists, content, devices and assignments.** After the owner check passes, the body can change any field: a playlist's `userId`, a device's `userId`, `accessToken`, `status` and `takenOver`, or an assignment's `deviceId`. Moving an assignment to a screen of another user is possible because only the playlist is re-checked, not the new `deviceId`.",
        "**Deleting a playlist does not delete its assignments.** The assignment then points at nothing, and the manifest builder reads `assignment.playlistId.skippedSlots`, which fails on a missing playlist and stops the manifest for that screen.",
        "**Deleting content does not remove its id from the playlists.** Mongoose leaves a missing document out when it populates an array, so the later items move up one place, and a skipped position can then point at the wrong item.",
        "**The manifest contains whole content documents,** including `userId`, `configBlob` and every other field, and it is published over MQTT. A screen needs the address, type, duration and fit; the rest is extra data in transit.",
        "**The screen's `accessToken` is stored in plain text,** while the user's reset and verification tokens are hashed. A database leak would reveal every screen's secret address.",
        "**There is no lowercase on `email`.** `Name@x.com` and `name@x.com` are two different values, so one person can register twice and a login can fail on a capital letter. `username` is lowercased; `email` is not.",
        "**The unique playlist name and the 3-screen cap are checked in code, not by the database.** Two requests that arrive at the same moment can both pass the check and both be saved.",
        "**Only a few indexes exist.** `Content.userId`, `Playlist.userId`, `Device.userId`, `Assignment.deviceId` and `Assignment.playlistId` have none, although the app filters by them all the time. It is invisible with a few documents and slow with many.",
        "**Deleting a user runs several deletes one after the other without a transaction.** If the server stops halfway, some data stays behind with no owner.",
        "**A TTL index on `verificationTokenExpiry` deletes the whole account** after 24 hours without verification. It works as a clean-up, but it is a surprising side effect to find by accident.",
      ],
    },

    { type: "h4", text: "How I would improve the data layer (this is the answer to \"what would you change?\")" },
    {
      type: "list",
      items: [
        "**Pick the allowed fields in every update** (`const { name, description, contentItems } = req.body`) or use a Zod schema, instead of copying the whole body. This closes the mass-assignment gap in one pass.",
        "**Clean up on delete:** when a playlist is deleted, delete its assignments and push a manifest; when content is deleted, pull its id from the playlists (`updateMany` with `$pull`) and shift the skipped positions, or store skip by item id with a copy number.",
        "**Add the missing indexes:** `{ userId: 1 }` on content, playlists and devices, `{ deviceId: 1 }` on assignments, and a compound unique index for a playlist name per user (with a case-insensitive collation) so the database enforces the rule.",
        "**Send a smaller manifest:** a version of the content with only what the screen needs (`select` or a mapping function), and a version number so the screen can ignore an old one.",
        "**Hash the device token** (store a SHA-256 of it and compare), like the tokens of chapter 1, and lowercase the email on save.",
        "**Wrap the user deletion in a transaction,** or make it a background job that can be repeated safely.",
        "**Write model tests** with an in-memory MongoDB (`mongodb-memory-server`) for the rules: unique email, the playlist copy rule, the cascade, the manifest builder with a skipped slot.",
      ],
    },

    { type: "h4", text: "Questions the interviewer may ask about the data, with answers of 5 to 7 lines" },
    { type: "h4", text: "1. Why MongoDB for this app, and not a SQL database?" },
    {
      type: "say",
      text: "The data is a set of documents that are read as a whole: a playlist is an ordered list of ids, an app's content has its own settings, and a manifest is one JSON that goes to a screen. Each app has a different settings shape, so a flexible document (`configBlob`) fits better than many columns. MongoDB Atlas also has a free tier, which suits a small project. The relations are simple, one owner and a few references, so I do not need heavy joins. For billing or strict reports I would choose SQL with transactions.",
    },
    { type: "h4", text: "2. Why are the playlist items references, not embedded?" },
    {
      type: "say",
      text: "One content item can be used in many playlists, and the owner edits it in one place, the library. If I embedded copies, every edit would have to be repeated in each playlist and they would drift apart. A reference stores only the id, so there is one source of truth. The play order is the order of the array, and the same image can appear up to 3 times. The cost is that a read needs a populate, and a deleted item can leave its id behind, which I would clean with a `$pull`.",
    },
    { type: "h4", text: "3. How does a screen get its playlist from these models?" },
    {
      type: "say",
      text: "The owner publishes, which creates an Assignment with the device, the playlist and a begin and end time. The server then builds a manifest: it finds the assignments of that device, populates each playlist and its content items, and removes the skipped positions. That JSON is published over MQTT to the screen, which plays it inside the time window. The manifest is rebuilt and pushed again after every assignment or playlist change. The manifest is published as a retained MQTT message, so a screen that was off receives the latest one as soon as it connects.",
    },
    { type: "h4", text: "4. What is a TTL index, and where do you use one?" },
    {
      type: "say",
      text: "A TTL index is set on a date field with a number of seconds; MongoDB deletes the document by itself once that time has passed. I use it for pairing codes (deleted at their expiry after 15 minutes) and for assignments (deleted one day after they end), so there is no clean-up job to write. The deletion runs about once a minute, so it is late, not exact; the screen therefore decides by the end time itself. One more point: it deletes the whole document, which is why a TTL on the verification date also removes unverified accounts.",
    },
    { type: "h4", text: "5. How do you make the queries fast, and what indexes would you add?" },
    {
      type: "say",
      text: "Today the app has unique indexes (email, username, screen token, pairing code), the TTL indexes and two on feedback, one of them a compound index for the admin inbox. The app filters by `userId` on content, playlists and devices, and by `deviceId` on assignments, but those have no index, so each query reads the whole collection. That is fine for a few hundred documents and slow for many. I would add those indexes and check with `explain()` that a query uses them (an IXSCAN, not a COLLSCAN). I would also paginate lists, as the admin users list already does.",
    },
    { type: "h4", text: "6. How do you stop one user from reading another user's data?" },
    {
      type: "say",
      text: "Every controller loads the record and compares its `userId` with the id in the verified token, and answers 403 if it differs. Content and playlists have no admin bypass, so even an admin cannot read them. An assignment is checked twice, for the screen and for the playlist, so nobody can publish to a foreign screen. A device page uses a random 32-byte token instead of a database id. The weak point is that update routes copy the whole body; I would allow only named fields.",
    },
    { type: "h4", text: "7. What happens when you delete a user, a playlist or a content item?" },
    {
      type: "say",
      text: "Deleting a user, which only an admin can do, removes their assignments, screens, feedback, playlists, content and the uploaded files, in several steps one after another. Deleting a device removes its assignments. Deleting a content item removes the file and the document, but not its id in the playlists, and deleting a playlist leaves its assignments. Those two are gaps I know about. I would fix them with `deleteMany` and a `$pull`, and wrap the user deletion in a transaction so a crash cannot leave half of it.",
    },
    { type: "h4", text: "8. What would you improve in the data layer?" },
    {
      type: "say",
      text: "First, I would allow only named fields in every update, because copying the whole body lets a client change an owner or a screen token. Second, I would clean up on delete so no playlist keeps a dead id and no assignment points at a deleted playlist. Third, I would add the missing indexes and a database-level unique rule for playlist names, and lowercase the email. Fourth, I would send a smaller manifest and hash the screen token. Last, I would add model tests with an in-memory database for these rules.",
    },

    { type: "h4", text: "Where the code is" },
    {
      type: "table",
      head: ["What", "File"],
      rows: [
        ["The seven schemas", "`server/models/User.js`, `Device.js`, `Content.js`, `Playlist.js`, `Assignment.js`, `PairingCode.js`, `Feedback.js`"],
        ["Text limits and the validator", "`server/utils/fieldLimits.js`"],
        ["Building the manifest", "`server/services/manifestService.js`"],
        ["Playlist rules (3 copies, unique name) and the manifest push", "`server/controllers/playlistController.js`"],
        ["Assignments (owner checks, push)", "`server/controllers/assignmentController.js`"],
        ["The 3-screen cap, take over, refresh", "`server/controllers/deviceController.js`"],
        ["Deleting content and its file", "`server/controllers/contentController.js`, `server/utils/cloudinaryFiles.js`"],
        ["Deleting a user and everything they own", "`server/controllers/authController.js`"],
      ],
    },
  ],
};
