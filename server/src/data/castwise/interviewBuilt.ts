// "The parts I built": the answers about the parts of the practice project (the Components Lab) that he built on his own from a blank file.
// Every answer has the same shape: what it does, how I built it, what can go wrong and what I would improve. Names, numbers and limits
// are from the CastWise code.

import type { CastwiseBlock, CastwiseSection } from "./types";

type Item = [title: string, what: string, how: string, wrong: string, improve: string];

function page(id: string, short: string, heading: string, intro: string, items: Item[]): CastwiseSection {
  const blocks: CastwiseBlock[] = [{ type: "p", text: intro }];
  for (const [title, what, how, wrong, improve] of items) {
    blocks.push(
      { type: "h4", text: title },
      { type: "list", items: [`**What it does:** ${what}`, `**How I built it:** ${how}`, `**What can go wrong:** ${wrong}`, `**What I would improve:** ${improve}`] }
    );
  }
  return { id, group: "3. The parts I built", level: "deeper", short, heading, blocks };
}

const INTRO = "Each answer has the same four parts, so you can say any of them in a minute: what it does, how you built it, what can go wrong and what you would improve. ";

export const BUILT_AUTH = page(
  "built-auth",
  "Server: sign-in and access",
  "The parts I built: sign-in, tokens and access checks (server)",
  INTRO + "These four parts keep the wrong people out.",
  [
    [
      "The auth middleware (protect and requireAdmin)",
      "It stops requests from people who are not signed in (401) and from signed-in people who are not admins (403).",
      "I read the Authorization header, split off the token after \"Bearer\", verify it with jwt.verify and the secret, put the payload (id and role) on req.user and call next(). A second middleware checks that req.user.role is admin. Both end the request with a JSON message when they refuse.",
      "Using jwt.decode instead of verify accepts a forged token. Calling next() after sending a response sends two answers.",
      "Pass the algorithms option to verify, and tell an expired token apart from a bad one so the client knows to refresh.",
    ],
    [
      "Register, login, verification and reset",
      "It creates accounts safely and signs users in.",
      "I check the password strength, create the user (bcrypt hashes the password in the model) and send an email with a random token whose hash and expiry are stored. verifyEmail compares the hash. Login finds the user with +password, counts failed attempts, locks the account at 5 and emails a reset link, and refuses an unverified email. Reset and verification tokens are stored hashed.",
      "\"No such email\" and \"wrong password\" must give the same message. Tokens stored in plain text turn a database leak into account takeover.",
      "Rate limit login and reset requests, and unlock the account after a time as well as through the email.",
    ],
    [
      "The access token and the refresh cookie",
      "It keeps a user signed in without giving scripts a long-lived token.",
      "I sign a 30-minute access token (id and role) and a one-day refresh token with different secrets. The refresh token goes in an httpOnly cookie (secure in production, sameSite strict, maxAge one day). The refresh route verifies the cookie and issues a new access token, and logout clears the cookie.",
      "The refresh token is not stored or rotated, so logout does not revoke it on the server, and a stolen cookie works until it expires.",
      "Store a hash of the current refresh token, rotate it on every use and delete it at logout.",
    ],
    [
      "Ownership checks on assignments",
      "A user can publish only their own playlist to their own screen.",
      "I load the device and compare device.userId with req.user.id (403 otherwise), load the playlist and compare its owner (403), and on update load the assignment's device first and then check any new playlist id. After each change the manifest is pushed to the screen.",
      "The update copied the whole body, so deviceId could be pointed at someone else's screen. A route that checks login but not the owner exposes everything.",
      "An allow-list of body fields, and the same ownership check on the manifest route.",
    ],
  ]
);

export const BUILT_DEVICES = page(
  "built-devices",
  "Server: uploads, pairing, manifest",
  "The parts I built: uploads, pairing codes and the manifest (server)",
  INTRO + "These three parts take a file from the owner to a screen.",
  [
    [
      "Uploads (multer and Cloudinary)",
      "It accepts an image or a video, stores it and returns its URL and size.",
      "multer.memoryStorage() keeps the file in memory. A fileFilter accepts only image/ and video/ MIME types. The controller sends the buffer to Cloudinary with upload_stream wrapped in a promise. For a video the thumbnail is the video URL with a .jpg extension. The response is { url, thumbnailUrl, bytes }.",
      "The MIME type comes from the browser and can be faked, and a large file in memory can use up the RAM.",
      "A limits.fileSize on multer, a check of the real file type, and deleting the Cloudinary file when its record is deleted.",
    ],
    [
      "Pairing codes",
      "It links a TV that has no keyboard to an account.",
      "I generate an 8-character code from a 32-character alphabet without look-alike letters, save it with a 15-minute expiry and a unique index (retrying on error 11000), and a TTL index removes expired codes. The owner's claim route checks that the code is pending and not expired and that the user has fewer than 3 screens, creates the screen and marks the code claimed. The TV polls the status and receives the screen token.",
      "Math.random is not unpredictable. The status route has no rate limit and returns the token to anyone with the code.",
      "crypto.randomInt, a rate limit on the status route, and return the token once and then delete the code.",
    ],
    [
      "The manifest composer",
      "It answers \"what does this screen play?\" with one JSON document.",
      "I find the device (throwing \"Device not found!\" if missing), find its assignments, populate each playlist and its content items, and map each to { assignmentId, beginDT, endDT, playlistName, content } with the content filtered by a Set of the skipped positions. It returns { deviceId, deviceName, generatedAt, playlists }.",
      "A deleted playlist leaves an assignment with a null playlist and the map throws. A large populate is slow for many items.",
      "Skip assignments with a missing playlist, and test the function with a handful of fixtures.",
    ],
  ]
);

export const BUILT_REALTIME = page(
  "built-realtime",
  "Server: MQTT, proxy, shipping",
  "The parts I built: MQTT, the RSS proxy and shipping (server)",
  INTRO + "These four parts connect the server to the screens and to the outside world.",
  [
    [
      "Publishing over MQTT",
      "It pushes manifests and control messages to screens in real time.",
      "One mqtt.connect with the URL, username and password from environment variables. publishManifestToDevice sends JSON to the screen's manifest topic with retain: true, and publishControlMessage sends to the control topic without retain. The topic prefix keeps staging and production apart.",
      "A publish before the connection is up is lost. Credentials shared with browsers let anyone publish.",
      "Per-screen credentials and topic rules, and check the publish result.",
    ],
    [
      "The heartbeat listener and the offline checker",
      "It keeps each screen's online or offline status right.",
      "I subscribe to devices/+/heartbeat (with the prefix). On each message I take the id from the topic and update status online and lastSeenAt. A timer runs every 15 seconds, finds the online screens and sets offline those whose last heartbeat is more than 20 seconds old.",
      "One database write per heartbeat per screen does not scale, and an unhandled rejection in the message handler can crash the process.",
      "Batch or cache the last seen value, and wrap the handler in try and catch.",
    ],
    [
      "The RSS proxy with SSRF protection",
      "It fetches a feed for an app without letting a user make the server call internal addresses.",
      "I parse the URL and allow only http and https, resolve the host and refuse private, loopback and link-local addresses, make the request to the resolved address (pinned), follow at most 5 redirects and check every hop again, cap the size and the time, and parse RSS and Atom with fast-xml-parser into a normalised list.",
      "Checking the name but not the resolved address, or following redirects without checking again, defeats the guard.",
      "An allow-list of known hosts where possible, and a cache of the results.",
    ],
    [
      "Docker and the release workflow",
      "It ships the same tested server image to staging and then to production.",
      "A Dockerfile from node:22-alpine copies package*.json, runs npm install --omit=dev, copies the code and starts node index.js. A GitHub Actions workflow builds and pushes the image with the tag staging on every push to master. A second workflow, triggered by a v* tag, gives the same image the tag prod without rebuilding and calls the Render deploy hooks.",
      "Without a .dockerignore, local files can end up in the image. A failed deploy hook leaves production on the old image.",
      "Add the .dockerignore, a health check and a smoke test before promoting.",
    ],
  ]
);

export const BUILT_CLIENT = page(
  "built-client",
  "Client: five parts",
  "The parts I built: the five client parts",
  INTRO + "These five parts are the client side of sign-in and the small interface pieces.",
  [
    [
      "The password rules checklist",
      "It shows, while you type, which password rules are met.",
      "A function getPasswordRules(password) returns a list of { text, ok } for 8 or more characters, one number and one uppercase letter. A component maps the list to a green tick or a grey empty circle, in two layouts (a row of chips under the field, or a boxed panel). A second hint compares the confirm field.",
      "The client rules and the server rules drifting apart, and colour alone is not accessible.",
      "Share one rules module, and announce changes with aria-live.",
    ],
    [
      "Multi-select with select-all",
      "It lets you pick several tiles, select all, and shows a dash when only some are picked.",
      "A useToggleSet hook keeps a Set of ids with toggle, toggleAll(ids) (clear if all are selected, otherwise select all) and clear, always copying the set before changing it. A checkbox component shows a check, empty or a dash (indeterminate).",
      "Changing the same Set in place does not re-render, and stale ids stay selected after items are deleted.",
      "Prune the selection when the list changes, and give the checkbox a real aria-checked.",
    ],
    [
      "The toast provider",
      "It shows short messages at the bottom that go away by themselves.",
      "A context with showToast(message, tone, shortMessage). The provider keeps an array in state, adds an object with an incrementing id (a counter in a ref), keeps at most 3 and removes each after 4 seconds with setTimeout. Each toast is a role=\"status\" button that closes on click, and the tone picks the icon and colour.",
      "Timers that fire after the provider unmounts, and a toast covering a bottom action bar on a phone.",
      "Clear the timers on unmount and keep error toasts until they are closed.",
    ],
    [
      "The auth context and the protected route",
      "It keeps the user signed in across reloads and guards private pages.",
      "The context keeps user, token and loading. On mount, if a \"had a session\" flag exists, it calls /auth/refresh, stores the new access token in memory, fetches /me and always ends loading, even when the server cannot be reached. ProtectedRoute shows a loading view while loading, redirects to /login with the path to return to when there is no token, and renders the page otherwise.",
      "An unreachable server leaves loading true for ever if the error is not caught. Without the loading state a signed-in user sees the login page flash on every reload.",
      "A retry button when the server is down.",
    ],
    [
      "The fetch wrapper",
      "One place for API calls, tokens and the refresh.",
      "The access token lives in a module variable. Every request adds the bearer header. On a 401 it calls /auth/refresh once and repeats the request, and if that fails it clears the token and sends the user to /login?expired=1. Identical GETs in flight share one promise, and a 30-second cache for list URLs is cleared by every non-GET request and every token change.",
      "It returns res.json() for errors too, so callers must check the message. Several 401s at once each start a refresh.",
      "Throw on a non-2xx answer and share one pending refresh promise.",
    ],
  ]
);

export const BUILT_SECTIONS = [BUILT_AUTH, BUILT_DEVICES, BUILT_REALTIME, BUILT_CLIENT];
