// The system design items: 6 common designs (URL shortener, news feed, chat, file upload, autocomplete, and the
// digital signage system of his own CastWise app). The answer framework is a hint on top of their page (framework.ts). The Task tab holds what the interviewer asks, the Plan tab the 7 framework steps with this design's
// content, and the model answer holds a text diagram, the deep dive, mistakes, follow-ups and the four-sentence opening.
// Written with Codex, then checked: every estimate was recalculated, and the signage design was corrected so that every first-person line is true
// of the real app (its weak points are only in the follow-ups and the "state if asked" list). A correction is made here, in the data.

import type { PracticeItem } from "./types";

export const SYSTEM_DESIGN_ITEMS: PracticeItem[] = [
    {
      "id": "sd-url-shortener",
      "partId": "sd-designs",
      "title": "Design a URL shortener",
      "level": "basic",
      "timeMinutes": 45,
      "requirements": [
        "Let users submit a long `URL`, a web address, and receive a short link.",
        "When someone opens a short link, send their browser to its saved address.",
        "Allow an optional custom `alias`, a user-chosen short code, and reject names already taken.",
        "Allow an optional expiry time and stop sending visitors to expired links.",
        "Let creators see a click count for their links, allowing that count to update later.",
        "Show creation progress, a usable error, and a copy button on the screen.",
        "Limit excessive requests and reject unsafe address formats."
      ],
      "mustHave": [
        "Use the given about 100 million new links monthly and 100 reads per write to calculate traffic and five-year storage.",
        "Keep redirects available during a `cache` failure; a cache is a fast temporary copy of saved records.",
        "Explain code capacity, duplicate codes, custom alias ownership, and expiry checks.",
        "Compare code generation choices and permanent versus temporary redirects.",
        "Explain how hot links, delayed click counts, and failed requests affect the user's screen."
      ],
      "niceToHave": [
        "Explain how a new code generator continues safely after a restart.",
        "Describe `edge` redirects, which happen on servers near visitors, and their expiry and revocation limits.",
        "Track redirect failures, slow requests, and duplicate-code attempts."
      ],
      "plan": [
        "1. Clarify: Confirm creators and visitors, aliases, expiry, and delayed click counts; exclude detailed visitor reports. Ask whether destinations may change and which addresses must be blocked.",
        "2. Estimate: Assume 30-day months: 100,000,000 / (30 * 86,400) = about 38.58 writes per second. Assume 100 reads per write: 100,000,000 * 100 / (30 * 86,400) = about 3,858.02 reads per second.",
        "3. APIs: An `API` is the set of client-to-server calls. `POST /links` accepts `url`, optional `alias`, and `expiresAt`; `GET /:code` returns a redirect. `GET /links/:code/stats` returns the creator's click count.",
        "4. Data model: Store `links` with unique `code`, `url`, `creatorId`, `createdAt`, and `expiresAt` in a `database`, a durable record store. Keep `link_counts` keyed by `code`; use a `unique constraint`, a store rule rejecting duplicate codes.",
        "5. High-level design: An entry server sends creation and redirect requests to separate services sharing storage. Redirects check the cache before storage; a `queue`, a waiting list for background work, carries click events to a counting worker.",
        "6. Deep dive: Encode a counter in `base 62`, which uses 62 letter and digit symbols. Prefer counter values over `hashing`, mapping addresses to fixed codes, because hashes need collision checks and retries when codes match.",
        "7. Trade-offs and failures: Prefer temporary redirects for expiry checks; permanent browser copies can bypass later checks and click counting. Track failures, restore missing cache entries from storage, and spread records across stores at ten times the load."
      ],
      "keyPoints": [
        "Encode a counter in `base 62` to avoid generated duplicates; random codes hide the sequence but need a duplicate check.",
        "Prefer `302` over `301` because browsers may reuse permanent redirects without checking expiry or recording another click.",
        "Keep hot links in a `cache` to reduce database reads, and check expiry before redirecting.",
        "Reserve each unique alias with one `atomic insert`, an indivisible store action, so simultaneous requests cannot claim the same code."
      ],
      "model": {
        "code": "                  [Creator / visitor client]\n                             | create / code / stats\n                             v\n                       [Entry server]\n       +---------------------+\n       v create              v resolve\n [Link service]       [Redirect service] -> clicks -> [Queue]\n       |                    |                          |\n       | codes/save         | lookup                   | events\n       |                    |                          v\n       |                    |                    [Count worker]\n       |                    v                          | add\n       |                 [Cache]                       |\n       |                    | miss                     |\n       +-----------+        |                          |\n       | allocate  | save   |                          |\n       v           v        v                          v\n[Counter store] [Links database]                 [Counts store]",
        "codeLabel": "Text diagram of the design",
        "explanation": [
          "Allocate counter ranges with durable ownership; different creation servers use different ranges and skip unused values after a crash.",
          "Do not promise secret links: counter codes are guessable; random codes hide sequence better but need duplicate checks.",
          "Reserve custom aliases with one atomic insert, meaning one indivisible store action; a separate existence check can race with another writer.",
          "Prefer `302`, a temporary redirect response, over `301`, a permanent response, because browsers may reuse permanent destinations without contacting us.",
          "Give temporary responses `Cache-Control: no-store`, an instruction against saving the response; service caches still check expiry on every lookup.",
          "Start with the database and cache over a `key-value store`, which reads records by key, because alias reservation needs clear uniqueness rules.",
          "Prefer `read replicas`, read-only database copies, over immediate store partitioning because they require fewer routing changes. Delayed copies can briefly miss new links.",
          "Disable repeated form submission while creating; show errors and a copy button after success, enforce per-user request limits, and count clicks asynchronously."
        ],
        "commonMistakes": [
          "Using a shortened hash without a duplicate-code check can send visitors to the wrong address.",
          "Checking alias availability before a separate unprotected insert allows two creators to claim the same alias.",
          "Returning an expired cached link breaks the expiry requirement.",
          "Writing click counts before every redirect makes counting failures delay visitors.",
          "Treating raw record bytes as total disk usage ignores additional copies and lookup structures."
        ],
        "followUps": [
          {
            "question": "What happens when one link suddenly becomes very popular?",
            "answer": "Keep its destination in the shared cache and combine simultaneous cache misses into one storage read. Edge redirects can reduce central traffic, but their saved copies need bounded lifetimes and a revocation plan."
          },
          {
            "question": "What if the cache or counting queue fails?",
            "answer": "Read destinations from storage with request limits that prevent overload. If the queue fails, keep redirects available and report incomplete counts unless durable event recording preserves those clicks."
          },
          {
            "question": "How do you prevent link abuse?",
            "answer": "Accept only supported web address schemes, limit creation requests, and allow known harmful destinations to be blocked. Check a blocked link's status during resolution and remove its cached copy."
          }
        ],
        "selfCheck": [
          "Did I separate creation traffic from redirect traffic?",
          "Did I show monthly traffic and five-year storage arithmetic?",
          "Did I explain base 62, code capacity, and duplicate checks?",
          "Did I reserve custom aliases with an indivisible unique insert?",
          "Did I justify temporary redirects and enforce expiry for cached records?",
          "Did I keep counting failures from blocking redirects?",
          "Did I cover the form, creation progress, errors, and copying?",
          "Did I explain failure detection, recovery, and growth at ten times the load?"
        ],
        "spoken": "It creates short web links and handles about 3,858 reads per second under the stated monthly traffic assumption. The design is creation and redirect services with a database, cache, and counter-generated codes. The risk is returning the wrong or expired destination through a duplicate code or stale saved copy. At ten times the load I would spread stored links by code and move hot redirects closer to visitors."
      }
    },
    {
      "id": "sd-news-feed",
      "partId": "sd-designs",
      "title": "Design a news feed",
      "level": "intermediate",
      "timeMinutes": 45,
      "requirements": [
        "Let users follow others and see their posts in a personal `feed`, a list of posts.",
        "Let users create text posts and show followed authors' posts newest first.",
        "Load more older posts as the user scrolls.",
        "Let the screen offer new posts without moving the reader away from their current position.",
        "Support an optional like button that shows immediate feedback and corrects itself if saving fails.",
        "Handle authors with millions of followers without making post creation wait for every follower.",
        "Allow a short delay before a new post appears in another user's feed."
      ],
      "mustHave": [
        "Calculate posts and feed opens using about 10 million daily users, five posts per active author, and 20 daily feed opens.",
        "Compare `fan-out on write`, copying post references to followers when posting, with `fan-out on read`, assembling the feed when opened.",
        "Use a mixed approach for very popular authors and explain how their posts join ordinary feed entries.",
        "Explain stable page boundaries, delayed updates, failures, and first-page availability.",
        "Cover screen scrolling, new-post prompts, and optional like recovery."
      ],
      "niceToHave": [
        "Keep background work safe to repeat so retries do not add the same feed entry twice.",
        "Explain how to rebuild missing feed entries from saved posts and follow relationships.",
        "Define whether following someone includes their earlier posts before choosing a rebuild policy."
      ],
      "plan": [
        "1. Clarify: Confirm readers, authors, following, text posts, newest-first order, and acceptable delays. Keep recommendations and media processing outside scope; confirm whether the optional like action is required.",
        "2. Estimate: Assume about 10,000,000 daily users: 10,000,000 * 0.01 * 5 = about 500,000 posts daily. At 20 opens each, 10,000,000 * 20 = about 200,000,000 feed opens daily.",
        "3. APIs: An `API` defines client-to-server calls. `POST /posts` accepts `text`; `GET /feed?cursor=` returns `items` and `nextCursor`, a marker for the next page. `POST /follows` accepts `followeeId`; optional `PUT /posts/:id/like` sets the liked state.",
        "4. Data model: In a `database`, a durable record store, keep `posts(postId, authorId, createdAt, text)` and `follows(followerId, followeeId)`. Keep `feed(userId, createdAt, postId)` as references, with a lookup structure grouping each user's entries by newest time.",
        "5. High-level design: Entry servers route writes to a post service and reads to a feed service. A `queue`, a waiting list for background work, feeds workers that copy post references into ordinary followers' feed tables.",
        "6. Deep dive: Use fan-out on write for ordinary authors and fan-out on read for very popular authors. Merge both sources by server time and post identifier before returning a page.",
        "7. Trade-offs and failures: Background copying permits delayed feeds but avoids waiting for every follower during post creation. Track queue age and failed reads, retry missing copies, and split workers and feed storage by reader at ten times the load."
      ],
      "keyPoints": [
        "Compare `fan-out on write` with `fan-out on read`; use a hybrid that copies ordinary authors and merges very popular authors when reading.",
        "Use `cursor pagination` with time and post identifier boundaries so new inserts do not shift older pages.",
        "Cache the first page for frequent opens, accepting a short delay before newly copied posts appear."
      ],
      "model": {
        "code": "                         [Client]\n                            | calls / pages\n                            v\n                      [Entry server]\n            +---------------+---------+\n            v write                   v page\n [Post / follow services]       [Feed service]\n      |         | events             | read / first page\n      |         v                    |\n      |      [Queue]                 |\n      |         | jobs               |\n      |         v                    |\n      |   [Feed workers]             |\n      |      ^       |               |\n save |      | read  | copy          |\n      v      |       v               v\n+------------------------------------------------------------+\n| Posts database | Follows database | Feed table | Cache      |\n+------------------------------------------------------------+",
        "codeLabel": "Text diagram of the design",
        "explanation": [
          "Choose mixed fan-out over copying every author's posts; popular authors create too much write work, while ordinary authors benefit from cheap reads.",
          "Save posts before announcing work; use an `outbox`, a pending-event record saved alongside the post, so crashes cannot silently lose announcements.",
          "Workers retry jobs and enforce a unique `(userId, postId)` pair; repeating a job then leaves one feed entry.",
          "A `cursor` carries the last `(createdAt, postId)` pair and the first page's upper boundary; server-assigned times avoid device clock differences.",
          "Prefer cursor pages over `offset` pages, which skip a numbered count, because new inserts shift those numbered positions.",
          "A `cache`, a fast temporary copy, holds first pages; short lifetimes limit stale results, while uncached reads cost more storage work.",
          "`Ranking`, sorting by predicted interest, would change the order; keep newest-first here and check current follow relationships before returning posts.",
          "Keep loaded posts steady, offer a new-posts button, and append older pages; an optional like updates immediately and rolls back on failure."
        ],
        "commonMistakes": [
          "Copying each popular author's post to every follower without a separate policy creates large background delays.",
          "Using only timestamps for page boundaries can skip posts that share the same timestamp.",
          "Replacing the visible list whenever new posts arrive makes readers lose their place.",
          "Retrying feed jobs without unique entries produces duplicate posts.",
          "Treating feed opens as all read traffic ignores scrolling, post details, and internal storage reads."
        ],
        "followUps": [
          {
            "question": "How do you decide which authors use fan-out on read?",
            "answer": "Measure copying cost, follower activity, and feed-read delay before setting a threshold. Choose read-time merging when copying an author's posts causes more work than the resulting reads justify."
          },
          {
            "question": "What if a worker stops halfway through copying a post?",
            "answer": "Track progress and retry unfinished follower batches from the queue. Unique feed entries make repeated batches safe, while queue age reveals a growing delay."
          },
          {
            "question": "Can cursor pages guarantee that every delayed post appears during scrolling?",
            "answer": "No; delayed copies can arrive behind a page boundary after that page was read. Refresh from the top to include them, or pay for saved page snapshots if strict completeness is required."
          }
        ],
        "selfCheck": [
          "Did I calculate active authors, daily posts, feed opens, request rates, and raw post storage?",
          "Did I distinguish screen requests from internal feed-copy work?",
          "Did I compare write-time copying, read-time assembly, and the mixed approach?",
          "Did I explain the posts, follows, and per-user feed records?",
          "Did I explain cursor boundaries, equal timestamps, and delayed arrivals?",
          "Did I explain first-page caching, repeatable work, and recovery?",
          "Did I preserve scroll position and explain optional like failures?",
          "Did I explain the limit that appears at ten times the load?"
        ],
        "spoken": "It shows followed authors' newest posts and serves about 2,315 feed opens per second under the daily-use assumption. The design is post and feed services with saved feeds, mixing ordinary-author copying with read-time merging for popular authors. The risk is delayed background copying or too much work from a very popular author. At ten times the load I would split feed storage by reader and expand background workers."
      }
    },
    {
      "id": "sd-chat",
      "partId": "sd-designs",
      "title": "Design a chat application",
      "level": "intermediate",
      "timeMinutes": 45,
      "requirements": [
        "Let users send text messages in one-to-one and group chats.",
        "Let chat members read saved message history.",
        "Show whether a message is saved, delivered to another member's device, or read by that member.",
        "Show whether users appear online, allowing a short delay when their connection disappears.",
        "Keep messages for offline members and send a push notification, a device alert, when possible.",
        "Show sending, sent, and failed states, and let users retry failed messages.",
        "Reconnect after connection loss and recover messages missed while offline."
      ],
      "mustHave": [
        "Calculate average messages, an assumed busy-period rate, and raw storage from about five million daily users sending 40 messages each.",
        "Compare connection methods and explain why `WebSocket`, a lasting two-way connection, fits active chat.",
        "Explain message ordering, durable acceptance, duplicate removal, and the path between users connected to different servers.",
        "Keep history available after connection failures and distinguish saving from delivery and reading.",
        "Cover the screen's unsent messages, reconnect delays, status ticks, and offline recovery."
      ],
      "niceToHave": [
        "Track each member's last delivered and last read position instead of rewriting every message for every receipt.",
        "Handle several devices for one user by routing to all current connections.",
        "Detect slow devices and stop buffering without limit; let them recover from saved history."
      ],
      "plan": [
        "1. Clarify: Confirm members, text-only chats, group size, history retention, receipt meaning, and acceptable online-status delay. Exclude calls and attachments; require membership checks before sending or reading.",
        "2. Estimate: Assume about 5,000,000 daily users sending 40 messages each: 5,000,000 * 40 = about 200,000,000 messages daily. Average: 200,000,000 / 86,400 = about 2,314.81 messages per second.",
        "3. APIs: An `API` defines client-to-server calls. `POST /chats` accepts `memberIds`; `GET /chats/:id/messages?before=` reads history. Connection events include `send(chatId, clientMessageId, text)` and `receipt(chatId, lastDeliveredSequence, lastReadSequence)`.",
        "4. Data model: Use a `database`, a durable record store, for `chats(chatId, nextSequence)` and `members(chatId, userId, deliveredSequence, readSequence)`. Store `messages(chatId, sequence, serverTime, senderId, clientMessageId, text)` grouped by chat and ordered by sequence.",
        "5. High-level design: A `gateway`, a server holding live connections, sends messages to the chat service for saving. A `pub/sub` layer, which distributes published events to subscribed servers, routes saved messages to recipients' gateways.",
        "6. Deep dive: Assign a growing sequence number within each chat and acknowledge only after durable saving. Use `at-least-once delivery`, meaning retries may repeat a message, and remove repeats by stable identifiers.",
        "7. Trade-offs and failures: Prefer durable saving before delivery over faster unsaved forwarding because accepted messages must survive connection loss. Track save failures and delivery delay; recover through history and split chats across stores at ten times the load."
      ],
      "keyPoints": [
        "Choose `WebSocket` for frequent two-way messages over one lasting connection instead of repeated requests.",
        "Use the `pub/sub` layer to route recipient events to the right `gateway`, including connections on different servers.",
        "Order messages by a per-chat sequence and use stable message identifiers to remove duplicates after retries.",
        "Keep unsent messages in the client `outbox`; reconnect with `backoff` and retry with the same identifiers."
      ],
      "model": {
        "code": "                  [Sender / recipient clients]\n                              | connections\n                              v\n                        [Entry point]\n                              | route\n                              v\n                   [Gateway A / Gateway B] --heartbeat--+\n                        |               ^              |\n                   send v               | delivery     |\n                 [Chat service] -> [Pub/sub layer]      |\n                   |       |       saved events        |\n                   |       | offline                   |\n                   |       v                           |\n                   |  [Push queue]                     |\n                   |       | jobs                      |\n                   |       v                           |\n                   |  [Push worker] -> alert -> [Offline device]\n                   | save                              |\n                   v                                   v\n             [Chat database]                    [Presence cache]",
        "codeLabel": "Text diagram of the design",
        "explanation": [
          "`Polling` repeatedly asks for updates; `long polling` holds each request until an update or timeout, adding repeated request setup.",
          "`Server-sent events` stream updates toward the screen; sending still needs separate requests, so choose WebSocket for frequent two-way events.",
          "Gateways subscribe to user-specific pub/sub channels while connections exist; events reach every relevant gateway, which forwards them to local devices.",
          "Save each message and an `outbox`, a pending delivery event, together; retry publishing after crashes, and use history after pub/sub loss.",
          "One owner orders each chat; save sequence changes and messages atomically, meaning together or not at all, rather than trusting device clocks. Keep a `(chatId, serverTime, sequence)` lookup for time-based history; sequence breaks ties and defines delivery order.",
          "Enforce unique `(chatId, senderId, clientMessageId)` values; retrying returns the same saved message, and clients remove repeated server identifiers.",
          "Use `heartbeats`, periodic signs of a live connection, with expiry in a `presence cache`, a temporary store of online connections.",
          "Keep an `outbox` of unsent client messages; reconnect with `backoff`, increasing delays with random variation, and fetch gaps before showing recovered history."
        ],
        "commonMistakes": [
          "Acknowledging before durable saving can lose a message that the screen already calls sent.",
          "Retrying with a new message identifier creates duplicate messages after a lost acknowledgment.",
          "Using device timestamps alone can show different message orders on different screens.",
          "Treating a successful socket write as a read receipt confuses network progress with user action.",
          "Assuming daily users equal simultaneous connections gives an unsupported gateway capacity estimate."
        ],
        "followUps": [
          {
            "question": "What happens when a gateway fails while a message is being sent?",
            "answer": "The client reconnects and retries its unsent message with the same identifier. If saving already succeeded, the server returns that saved message, and history fills any delivery gaps."
          },
          {
            "question": "How do the ticks and failed state work?",
            "answer": "Sending means awaiting acceptance; sent means saved; delivered needs a device acknowledgment; read needs the screen's explicit receipt. A failed attempt stays retryable, and group ticks use each member's recorded position under the agreed display rule."
          },
          {
            "question": "What happens when a user is offline or pub/sub delivery fails?",
            "answer": "Keep the message in history and use push notifications as best-effort alerts, never as proof of delivery. On reconnect, fetch messages after the last saved sequence; missed online status expires when heartbeats stop."
          }
        ],
        "selfCheck": [
          "Did I state daily traffic, average rate, peak assumption, storage size, and retention?",
          "Did I explain that group delivery and connection counts need separate estimates?",
          "Did I compare polling, long polling, server-sent events, and WebSocket?",
          "Did I explain how a saved message reaches a user on another gateway?",
          "Did I cover membership, per-chat order, stable identifiers, and repeated delivery?",
          "Did I distinguish sending, sent, delivered, read, and failed?",
          "Did I cover offline history, alerts, heartbeats, reconnect delays, and the client outbox?",
          "Did I explain failure detection, recovery, and growth at ten times the load?"
        ],
        "spoken": "It supports private and group messages at about 2,315 saved messages per second under the daily-use assumption. The design is connection gateways, a chat service, durable storage, and pub/sub routing, with saving before acceptance. The risk is losing or repeating messages when connections fail during delivery. At ten times the load I would add gateways and split chat ownership and storage by chat identifier."
      }
    },
    {
      "id": "sd-file-upload",
      "partId": "sd-designs",
      "title": "Design a file and image upload service",
      "level": "intermediate",
      "timeMinutes": 45,
      "requirements": [
        "Let signed-in users upload images and videos up to 150 `MB`, meaning million-byte units.",
        "Give users a link they can share after the file passes checks.",
        "Let users choose who can open their files.",
        "Let users resume interrupted uploads of large files.",
        "Create small image previews and resized images after upload.",
        "Let users delete a file and remove its stored copies.",
        "Show upload progress, cancellation, errors, and retry controls."
      ],
      "mustHave": [
        "Estimate upload traffic and yearly storage using an explicit average file size.",
        "Compare sending file bytes through application servers with sending them straight to storage.",
        "Keep files private until size, type, and harmful-file checks pass.",
        "Keep uploads and downloads available when background processing is delayed.",
        "Explain interrupted uploads, access checks, and deletion across stored copies."
      ],
      "niceToHave": [
        "Use a `checksum`, a value calculated from bytes, to detect damaged chunks.",
        "Show separate uploading, checking, and ready states on the screen.",
        "Clean up abandoned chunks and unfinished uploads after an agreed waiting period."
      ],
      "plan": [
        "1. Clarify: Ask who uploads, who may open shared links, and which image and video types are allowed. Confirm previews and resumable uploads. Exclude video editing and live streaming.",
        "2. Estimate: Assume about 1,000,000 daily users, each uploading once. About 1,000,000 / 86,400 = 11.57 uploads per second. Assume 10 MB per upload and calculate byte traffic and storage below.",
        "3. APIs: An `API` is a set of calls between programs; `POST`, `GET`, and `DELETE` create, read, and remove things. Use `POST /uploads` with name, type, size, and visibility; `POST /uploads/{id}/complete` with chunk receipts. Use `GET /files/{id}` for state and link, and `DELETE /files/{id}` for removal.",
        "4. Data model: Store file id, owner, storage key, size, type, visibility, state, and expiry in a `relational database`, which stores related rows. Use `object storage`, a service holding file bytes by key, for originals and previews. Prefer related rows over document records because ownership and deletion state need coordinated changes.",
        "5. High-level design: The browser asks an entry server for permission and uploads straight to storage. A `signed URL` is a temporary link granting one allowed storage operation. A `queue` holds background jobs; a `worker` scans files and makes previews.",
        "6. Deep dive: Keep uploads private until checks finish, and resume missing chunks after interruptions. A `CDN`, meaning content delivery network, keeps copies near viewers. A `cache` is a saved copy used to avoid fetching the original again.",
        "7. Trade-offs and failures: Prefer direct storage uploads over server uploads because application servers avoid carrying file bytes. Track failures, unfinished uploads, and queue age; retry safely and alert on growing delays. At ten times the load, add workers and storage capacity, and spread database rows across separate groups."
      ],
      "keyPoints": [
        "Direct uploads use a `signed URL` so file bytes bypass application servers.",
        "Resumable chunks let the client retry missing pieces instead of restarting the whole upload.",
        "Keep files private while a `queue` sends them through checks and processing before sharing.",
        "A `CDN` delivers permitted files from nearby cached copies."
      ],
      "model": {
        "code": "+------------------------------------------------------------------+\n| [Upload browser]                         [Viewer]                |\n|  |         |                                  |                  |\n|  | permission / completion                    | link             |\n|  |         |                                  |                  |\n|  |+-> [Entry + upload service]     +-> [CDN cache]               |\n|  |         |                                  |                  |\n|  |         | scan / resize / delete jobs      |                  |\n|  |         |                                  |                  |\n|  |+-> [Queue]                                 |                  |\n|  |         |                                  |                  |\n|  |         | jobs                             |                  |\n|  |         |                                  |                  |\n|  |+-> [Workers] +----------------------+      |                  |\n|  |              | state                |      |                  |\n|  | signed chunks|                      |      |                  |\n|  |              |                      | file operations         |\n|  |              |                      |      |                  |\n|  |              |                      +------+                  |\n|  +-------------------------------------+                         |\n| +-> [Metadata database] +-> [Private object storage]             |\n+------------------------------------------------------------------+",
        "codeLabel": "Text diagram of the design",
        "explanation": [
          "Assume about 10 MB per upload: 1,000,000 * 10 = 10,000,000 MB daily; 10,000,000 / 86,400 = 115.74 MB per second. These decimal units count file bytes only, excluding previews, extra copies, and transfer overhead.",
          "Assume about 365 days without deletion: 10,000,000 * 365 = 3,650,000,000 MB yearly. One `PB`, meaning petabyte, holds 1,000,000,000 MB; 3,650,000,000 / 1,000,000,000 = about 3.65 PB.",
          "Assume about five downloads per upload: 1,000,000 * 5 = 5,000,000 downloads daily. About 5,000,000 / 86,400 = 57.87 downloads per second; 5,000,000 / 1,000,000 = 5:1 reads to writes.",
          "Choose direct uploads over server uploads to keep file traffic away from application servers. Bind short-lived upload permission to the owner, storage key, and supported size rules. Verify the stored size and actual file contents before marking ready; browser checks alone are easy to bypass.",
          "Use a `multipart upload`, which stores separate chunks before joining them into one file. Add `GET /uploads/{id}/parts` for saved chunk receipts and `POST /uploads/{id}/parts` for fresh chunk permissions. Prefer chunk retries over restarting the whole file; cancellation stops transfers and asks the server to remove unfinished chunks.",
          "Prefer queued scanning and resizing over doing them inside the upload request, since processing may take longer than a request allows. Repeated jobs must produce the same stored result without duplicate previews. Keep rejected originals private and remove them; processing errors remain visible and retryable.",
          "For private files, check the viewer before granting a short-lived download link, and make the delivery layer enforce permission. Choose nearby cached delivery over direct storage delivery to reduce repeated storage reads. Mark deleted first, deny new links, then retry removal of originals, previews, and cached copies; existing links need expiry or delivery-side revocation.",
          "The client checks type and size before upload, but the server repeats both checks. Track sent bytes for progress, preserve upload identity for retries, and show cancel and resume controls. Alert on failed completion calls and deletion backlogs; periodically compare stored objects with database records to find leftovers."
        ],
        "commonMistakes": [
          "Using the 150 MB limit as the average size silently changes the capacity estimate.",
          "Trusting a filename or browser type lets harmful or unsupported files become public.",
          "Sending every file through the application server makes that server carry all upload traffic.",
          "Deleting only the database row leaves originals, previews, and cached copies behind.",
          "Treating bytes sent as upload success hides unfinished checks and failed completion calls."
        ],
        "followUps": [
          {
            "question": "What happens when upload permission expires halfway through?",
            "answer": "Keep the upload id and accepted chunk receipts. After checking ownership again, issue fresh permissions for missing chunks and resume."
          },
          {
            "question": "What happens if the scanning worker is down?",
            "answer": "Keep uploaded files private and show a checking state. Queue jobs until workers recover, and alert when their waiting time grows."
          },
          {
            "question": "Can deletion remove a file someone already downloaded?",
            "answer": "No, a saved copy on another person's device cannot be recalled. Stop future access and remove controlled storage and delivery copies."
          }
        ],
        "selfCheck": [
          "Did I separate the maximum file size from my assumed average?",
          "Did I show traffic and yearly storage arithmetic?",
          "Did I explain why direct uploads protect application servers?",
          "Did I keep files private until validation and scanning finish?",
          "Did I cover chunks, resume, progress, cancel, and retry?",
          "Did I explain who may open a shared link?",
          "Did I remove originals, previews, and cached copies after deletion?"
        ],
        "spoken": "It accepts about 1,000,000 uploads daily, assuming one upload per daily user, and shares checked images and videos. The design is an entry server, database, object storage, workers, and delivery cache, with direct uploads through temporary signed links. The risk is sharing unsafe files before checks finish. At ten times the load I would add workers and storage capacity, then spread ownership records across database groups."
      }
    },
    {
      "id": "sd-autocomplete",
      "partId": "sd-designs",
      "title": "Design autocomplete (typeahead search)",
      "level": "intermediate",
      "timeMinutes": 45,
      "requirements": [
        "Show the top five suggestions while a user types a search.",
        "Show suggestions in under 100 milliseconds, meaning one tenth of a second.",
        "Use popular past searches to choose and order suggestions.",
        "Refresh suggestions daily, or hourly if fresher results are needed.",
        "Support choosing a suggestion with the keyboard or pointer.",
        "Keep suggestions usable with screen readers, which read screen content aloud.",
        "Avoid showing suggestions from an older query after the user has typed more."
      ],
      "mustHave": [
        "Estimate traffic from daily users, searches, and assumed keystrokes per search.",
        "Show how waiting briefly between requests and reusing answers reduce server traffic.",
        "Compare a prefix tree with sorted suggestions, and explain how top results are stored.",
        "Separate building suggestions from serving them, so slow rebuilding does not stop search.",
        "Cover browser behavior, stale answers, refresh failures, and a tenfold traffic increase."
      ],
      "niceToHave": [
        "Keep the previous working suggestion set if a new build fails checks.",
        "Measure the time from typing to seeing results, including travel over the network.",
        "Use a small set of corrected spellings when exact prefix matches are missing."
      ],
      "plan": [
        "1. Clarify: Ask which languages and search terms are supported, and whether everyone receives the same popular suggestions. Confirm five results and the under-100-millisecond target. Exclude personal rankings and full search results.",
        "2. Estimate: Assume about 10,000,000 daily users, each making ten searches: 10,000,000 * 10 = 100,000,000 searches daily. Assume eight requests per search: 100,000,000 * 8 = 800,000,000 requests daily. About 800,000,000 / 86,400 = 9,259.26 requests per second before request reduction.",
        "3. APIs: An `API` is a set of calls between programs; `GET` reads data. Use `GET /suggest?q=` with the typed text and return an ordered suggestions list plus a dataset version. Empty input returns an empty list.",
        "4. Data model: A `prefix` is the beginning of a word or phrase. Store each normalized prefix, its five highest-ranked suggestions, and a dataset version in a `key-value store`, which retrieves records by key. Keep search text and occurrence counts in a separate build store.",
        "5. High-level design: The browser passes through an entry point and a `CDN`, a content delivery network holding answers near users. A `cache` saves answers for reuse; a suggestion service reads the current prefix table when those copies are missing. A separate builder reads past-search records and prepares new tables.",
        "6. Deep dive: `Debouncing` means waiting for a brief typing pause before requesting suggestions. A `trie` is a tree whose paths spell prefixes, with top suggestions stored at each node. Choose a prefix table over a trie here because it maps each request directly to a ready answer.",
        "7. Trade-offs and failures: Prefer scheduled builds over live per-keystroke ranking updates because shared answers can be served cheaply. Measure response time, cache reuse, failed requests, and dataset age; keep the last good dataset after build failure. At ten times the load, spread prefix records across servers and expand nearby caches."
      ],
      "keyPoints": [
        "A `prefix` store holds the top suggestions prepared ahead of requests.",
        "Use `debouncing` and browser and nearby caching to reduce repeated requests.",
        "Ignore a late answer when its query or request number no longer matches current input.",
        "The time budget includes browser work, network travel, and server work."
      ],
      "model": {
        "code": "+------------------------------------------------------------------+\n|       [Browser input]                                            |\n|              |                                                   |\n|              | pause / local lookup                              |\n|              |                                                   |\n|   +-> [Browser cache]                                            |\n|              |                                                   |\n|              | missing prefix                                    |\n|              |                                                   |\n|   +-> [CDN entry + cache]          [Build scheduler]             |\n|              |                               |                   |\n|              | cache miss; answers return upward                 |\n|              |                               | build             |\n|   [Suggestion service]            [Offline builder] <------+     |\n|              |                               |             |     |\n|              | prefix + version              | publish     |     |\n|              |                               |       counts|     |\n|              |                  [Search service]           |     |\n|              |                   | completed queries       |     |\n|              +-------------------------------+             |     |\n| +-> [Prefix store]           +-> [Search log store]              |\n+------------------------------------------------------------------+",
        "codeLabel": "Text diagram of the design",
        "explanation": [
          "Assume debouncing reduces about eight requests per search to three: 100,000,000 * 3 = 300,000,000 requests daily. About 300,000,000 / 86,400 = 3,472.22 requests per second. About (800,000,000 - 300,000,000) / 800,000,000 * 100 = 62.5% fewer requests.",
          "Assume browser and nearby caches together answer about 80% of remaining requests: 300,000,000 * 0.20 = 60,000,000 origin requests daily. The `origin` is the suggestion service behind those caches. About 60,000,000 / 86,400 = 694.44 requests per second reach it; measure actual cache reuse before trusting this assumption.",
          "Assume about 1,000,000 stored prefixes averaging 200 bytes each: 1,000,000 * 200 = 200,000,000 bytes. With 1,000,000 bytes per decimal `MB`, about 200,000,000 / 1,000,000 = 200 MB before storage overhead. Assuming one daily rebuild, about 60,000,000 / 1,000,000 = 60:1 origin reads to prefix writes.",
          "A sorted list groups popular queries by prefix; the builder can scan groups and save their best five suggestions. A trie avoids repeating prefix characters but needs a specialized traversal structure. Choose saved prefix answers over request-time sorted-list scans because reads have a tight time target, accepting repeated stored text.",
          "Build rankings from completed-search counts, with a fixed alphabetical rule for tied counts. An `offline build` runs separately from user requests; check it before switching all readers to its version. Prefer daily refresh over hourly refresh initially because the agreed workload does not require fresher rankings.",
          "Normalize text consistently, meaning apply the same agreed case and spacing rules before lookup. Use normalized prefix, language when supported, and dataset version as the cache key; give cached responses a bounded lifetime. Prefer shared caching over personal rankings for this scope; version changes or expiry replace old answers without clearing everything at once.",
          "If an exact prefix has no results, try a limited nearby spelling only if time remains. This fallback trades additional work for better typo handling. Slow or failed lookups return an empty state or a matching cached answer; they must not block typing.",
          "The client waits for a typing pause, reuses matching answers, and cancels obsolete requests when possible. A `race condition` occurs when replies arrive out of order; compare each reply's query and request number with current input. Support arrow keys, selection, escape, visible focus, and announced suggestions; preserve typed text when results fail."
        ],
        "commonMistakes": [
          "Counting searches instead of keystrokes badly understates request traffic.",
          "Scanning every past query for each keystroke makes response time grow with the dataset.",
          "Debouncing alone does not prevent an older reply from replacing newer suggestions.",
          "Caching only by raw prefix mixes answers when language or dataset versions differ.",
          "Measuring only server work ignores the user's network delay and browser rendering time."
        ],
        "followUps": [
          {
            "question": "What if a popular query changes during the day?",
            "answer": "Switch to hourly builds if the freshness requirement changes. Keep serving the current checked version until its replacement is ready."
          },
          {
            "question": "Why store five suggestions for every prefix?",
            "answer": "Each request can read a ready list without scanning all matching queries. This uses more storage, so measure prefix count before choosing the layout."
          },
          {
            "question": "Can every user always receive suggestions within 100 milliseconds?",
            "answer": "Network delays make a universal promise unrealistic. Measure the agreed target across real users, and show matching cached answers immediately when available."
          }
        ],
        "selfCheck": [
          "Did I calculate requests from users, searches, and keystrokes?",
          "Did I state assumptions for debouncing and cache reuse?",
          "Did I explain a trie and compare it with a prefix table?",
          "Did I separate building rankings from serving suggestions?",
          "Did I define the cache key and replacement behavior?",
          "Did I prevent late replies from overwriting current results?",
          "Did I include keyboard use, screen readers, and network delay?"
        ],
        "spoken": "It returns five suggestions within 100 milliseconds, targeting about 10,000,000 daily users under the stated workload assumptions. The design is browser and nearby caches, a suggestion service, and a prefix store, with top suggestions prepared ahead of requests. The risk is slow or stale replies replacing suggestions for the current input. At ten times the load I would expand nearby caches and spread prefix records across more servers."
      }
    },
    {
      "id": "sd-signage",
      "partId": "sd-designs",
      "title": "Design a digital signage system (screens that update in real time)",
      "level": "intermediate",
      "timeMinutes": 45,
      "requirements": [
        "I let owners upload images and videos and build ordered playlists.",
        "I pair a television or browser using an eight-character code valid for fifteen minutes, with rate-limited code requests.",
        "I limit each account to three screens, thirty images, and 150 `MB`, meaning million-byte units, of video.",
        "I publish playlists for begin and end times and send one retained manifest per screen to reconnecting screens.",
        "I receive a heartbeat every ten seconds and mark a screen offline after twenty seconds without one.",
        "I keep offline playback on the saved current playlist until its end time, then stop.",
        "I expire assignments and pairing codes through TTL indexes.",
        "I use thirty-minute access tokens and one-day refresh tokens, with API calls served through the frontend to keep cookies same-site."
      ],
      "mustHave": [
        "I explain pairing, account limits, timed assignments, sign-in lifetimes, and offline playback.",
        "I publish one retained manifest per screen, with distinct staging and production topic prefixes.",
        "I estimate heartbeat traffic at 10,000 screens and explain how memory tracking and batched writes would reduce last-seen updates.",
        "I distinguish TTL cleanup from playback windows and explain offline whole-file caching.",
        "I compare MQTT with polling and WebSockets, then explain broker recovery and scaling at ten times the load."
      ],
      "niceToHave": [
        "I would add: a growing manifest version so screens can ignore older messages.",
        "I would add: dashboard details showing manifest receipt and last-seen times.",
        "I would add: tests for lost connections, late arrivals, expired assignments, and partly downloaded files."
      ],
      "plan": [
        "1. Clarify: I support owners uploading content, ordering playlists, pairing screens, and publishing timed assignments. I clarify how overlapping assignments are resolved before explaining schedule selection. I exclude offline guessing of future playlists and live video broadcasting.",
        "2. Estimate: Assuming about 10,000 connected screens, 10,000 / 10 = 1,000 heartbeats per second. Each heartbeat updates the screen's last-seen record, which is 1,000 writes per second at 10,000 screens. To reduce it I would keep last-seen in memory and write in batches.",
        "3. APIs: An `API` is a set of calls between programs; `POST`, `PUT`, and `GET` create, replace, and read data. I use `POST /pairing-codes`, `POST /screens` with code, `POST /content` with file details, and `PUT /playlists/{id}` with ordered content ids. I use assignment, heartbeat, screen-list, pairing-status, and refresh routes.",
        "4. Data model: I store content, playlist, assignment, screen, and pairing-code records in a document database, which stores field-based records. I use a `TTL index`, which schedules expiry cleanup, for assignments and pairing codes. I use these records instead of related tables to group the fields used to build each screen schedule.",
        "5. High-level design: I build one `manifest`, a message listing a screen's assigned playlists, files, and time windows. I use `MQTT`, a publish-and-subscribe protocol; its `broker` routes messages to named `topics`, or channels. I publish a `retained message`, the latest saved topic message sent to new subscribers, for each screen.",
        "6. Deep dive: I receive heartbeats every ten seconds and mark screens offline after twenty seconds without one. I use a `service worker`, browser code intercepting file requests, to save whole playing-playlist files, smallest first. I stop offline playback at the current playlist's end time without guessing the next assignment.",
        "7. Trade-offs and failures: I use MQTT instead of polling, which repeatedly asks for updates, because retained messages reach reconnecting screens. I would add: publication retries and connection monitoring to recover from broker outages. At ten times the load I would add: distributed brokers, memory-based last-seen tracking, and batched writes."
      ],
      "keyPoints": [
        "I publish one retained manifest per screen and separate staging and production topics with distinct prefixes.",
        "I pair screens with eight-character, fifteen-minute codes and expire pairing codes and assignments through TTL indexes.",
        "I receive heartbeats every ten seconds and mark screens offline after twenty seconds. At 10,000 screens I would add: memory-based last-seen tracking and batched writes.",
        "I play complete cached files from the current playlist offline until its end time. I use thirty-minute access tokens and one-day refresh tokens."
      ],
      "model": {
        "code": " [Owner dashboard]               [Screen browser + service worker]\n        |                              |  ^                |\n        | account calls                |  | manifest       | files\n        |                   pairing,   |  | (retained)     |\n        |                   heartbeat  v  |                |\n        +--------------> [Frontend entry, same-site API]   |\n                                 |                         |\n              +------------------+------------------+      |\n              v                  v                  v      |\n          [API]         [Heartbeat handler]   [Manifest builder]\n              |                  |                  |      |\n              v                  v                  v      |\n   [Document database] <--- last-seen        [MQTT broker]  |\n     (TTL indexes)                          one retained    |\n                                            topic per screen|\n   [Object storage] ----------------------------------------+",
        "codeLabel": "Text diagram of the design",
        "explanation": [
          "I store owner and file details in content, ordered content ids in playlists, and screen, playlist, begin, end, and expiry in assignments. I store screen ownership, its long random token, and last-seen details separately from pairing codes and their expiry. I use `object storage` for file bytes and enforce account limits of three screens, thirty images, and 150 MB of video.",
          "I issue an eight-character pairing code valid for fifteen minutes; `rate limiting` restricts how often codes can be requested. I create the screen and give it a long random token when the owner claims the code.",
          "I publish each manifest to its screen topic, with distinct staging and production prefixes on the same broker. I retain the latest manifest so a screen connecting late receives its current schedule.",
          "I use TTL indexes to expire assignments and pairing codes; cleanup timing does not define the playlist playback window. I use MQTT instead of polling for retained delivery; a `WebSocket` is a lasting two-way connection without built-in retained topic messages. I use MQTT instead of WebSockets because retained messages give late-connecting screens the latest manifest.",
          "I use the service worker and browser cache, a local store of saved responses, for the playing playlist. I save the smallest files first and keep only whole files. I play that same playlist offline until its end time, then stop; I never guess the next assignment.",
          "I use a thirty-minute `access token`, a short-lived sign-in credential, kept in memory. I renew it with a one-day `refresh token` in an `httpOnly cookie`, browser-held data unavailable to page scripts. I serve API calls through the frontend so the cookie stays same-site, meaning within the same site.",
          "A `heartbeat` is a regular message showing a screen is alive. Assuming about 10,000 connected screens, 10,000 / 10 = 1,000 heartbeats per second. Each heartbeat updates last-seen, giving about 1,000 writes per second at 10,000 screens. At 10,000 screens I would add: memory tracking with sixty-second saves; 10,000 / 60 = about 166.67 updates per second. I would add: 1,000-update batches; 10,000 / 1,000 / 60 = about 0.167 batch submissions per second, while rows still require updates.",
          "I assume 10,000 owners each reading once per minute: 10,000 / 60 = about 166.67 reads per second. I would add: minute-based saved updates, making 10,000 / 10,000 = 1:1 dashboard reads to saved updates in that assumed window. I assume 1,000 bytes per screen: 10,000 * 1,000 = 10,000,000 bytes, about 10 MB before other records."
        ],
        "commonMistakes": [
          "Honest limits to state if the interviewer asks: I use one shared broker username and password readable by browsers.",
          "Honest limits to state if the interviewer asks: Pairing status returns the screen token to anyone holding a claimed code.",
          "Honest limits to state if the interviewer asks: Each heartbeat makes one database write."
        ],
        "followUps": [
          {
            "question": "How would you secure the MQTT broker?",
            "answer": "I use one shared broker username and password in the browser today. I would add: a broker user for each screen with rules allowing only its own topics."
          },
          {
            "question": "Can anyone holding a claimed pairing code retrieve the screen token today?",
            "answer": "I return the token through pairing status to anyone holding the claimed code, without a separate secret. I use a fifteen-minute code and rate-limit requests. I would add: a one-time token read to prevent repeated retrieval."
          },
          {
            "question": "What changes when the fleet grows tenfold?",
            "answer": "I estimate about 10,000 * 10 = 100,000 screens; 100,000 / 10 = 10,000 heartbeats per second under the same interval assumption. I save one database write per heartbeat today. I would add: distributed broker connections, memory-based heartbeat tracking, and batched latest-value writes."
          }
        ],
        "selfCheck": [
          "Did I explain uploads, ordered playlists, timed assignments, and account limits?",
          "Did I explain my eight-character pairing code, fifteen-minute lifetime, and rate-limited requests?",
          "Did I explain my retained manifest per screen and separate environment topic prefixes?",
          "Did I state the ten-second heartbeat interval and twenty-second offline threshold?",
          "Did I explain TTL indexes for assignments and pairing codes without assuming immediate cleanup?",
          "Did I explain whole-file caching, smallest files first, and the offline playback end-time cutoff?",
          "Did I explain thirty-minute access tokens, one-day refresh tokens, and same-site API calls through the frontend?",
          "Did I show heartbeat arithmetic and distinguish current last-seen updates from proposed memory tracking and batched writes?"
        ],
        "spoken": "It publishes timed playlists to about 10,000 screens, with heartbeats every ten seconds. The design is a frontend entry, API, manifest builder, MQTT broker, heartbeat handler, and stores, with one retained manifest per screen. The risk is a screen losing its broker connection, so offline playback stops at the current playlist's end time. At ten times the load I would distribute broker connections, keep last-seen in memory, and write updates in batches."
      }
    }
  ];
