// TanStack Query, level 2 (intermediate): 3 sets of 18 questions, two ideas in each snippet (one file of React code per question, with the real library; the fake requests use timers).
// Written with Codex, then checked: every hidden `check` was run on the rendered component (jsdom, React 19, TanStack Query 5, not in Strict Mode, twice on a fresh page)
// and equals one of the accepted answers; the answer options were balanced so that neither their length nor their wording gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const TANSTACK_QUERY_LEVEL_2: QuestionBank = {
  skillId: "tanstack-query",
  level: 2,
  questions: [
      {
        "id": "tq-server-vs-client-l2-s1-q01",
        "topicId": "tq-server-vs-client",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readRecipes() {\n  console.log(\"read\");\n  await new Promise(resolve => setTimeout(resolve, 80));\n  return \"soup\";\n}\nfunction RecipeCard({ label }) {\n  const recipe = useQuery({ queryKey: [\"recipes\"], queryFn: readRecipes, staleTime: Infinity });\n  const [stars, setStars] = useState(0);\n  return <section><p id={label}>{recipe.isPending ? \"waiting\" : recipe.data}/{stars}</p><button onClick={() => setStars(stars + 1)}>Star {label}</button></section>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><RecipeCard label=\"left\"/><RecipeCard label=\"right\"/></QueryClientProvider>;\n}",
        "check": "(async () => { const start = text(\"#left\") + \",\" + text(\"#right\"); await click(\"Star left\"); await wait(160); return start + \" -> \" + text(\"#left\") + \",\" + text(\"#right\") + \";\" + logs().split(\",\").filter(Boolean).length; })()",
        "partA": {
          "ask": "On the first render, record both card texts. Click Star left, then wait 160 ms. Give the initial pair, final pair, and request count as initial-left,initial-right -> final-left,final-right;count.",
          "accepted": [
            "waiting/0,waiting/0 -> soup/1,soup/0;1"
          ]
        },
        "partB": {
          "ask": "Which description best explains what makes server state different from local interface state?",
          "options": [
            "Server state stores component event handlers, while local state tracks remote resource freshness in the cache.",
            "Server state describes DOM layout snapshots, while local state stores cached request responses for reuse.",
            "Server state has a remote source of truth, while local state can represent a temporary UI choice.",
            "Server state holds compiled render output, while local state coordinates shared request retries on failure."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-queryclient-provider-l2-s1-q02",
        "topicId": "tq-queryclient-provider",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readPlaylist() {\n  console.log(\"playlist\");\n  await new Promise(resolve => setTimeout(resolve, 80));\n  return \"jazz\";\n}\nfunction Playlist({ label }) {\n  const playlist = useQuery({ queryKey: [\"playlist\"], queryFn: readPlaylist, staleTime: Infinity });\n  return <p id={label}>{playlist.data ?? \"waiting\"}</p>;\n}\nexport default function App() {\n  const [shared] = useState(() => new QueryClient());\n  const [separate] = useState(() => new QueryClient());\n  const [open, setOpen] = useState(false);\n  return <><QueryClientProvider client={shared}><Playlist label=\"one\"/><Playlist label=\"two\"/></QueryClientProvider><button onClick={() => setOpen(true)}>Open booth</button>{open && <QueryClientProvider client={separate}><Playlist label=\"booth\"/></QueryClientProvider>}</>;\n}",
        "check": "(async () => { await wait(160); await click(\"Open booth\"); const booth = text(\"#booth\"); await wait(160); return text(\"#one\") + \",\" + text(\"#two\") + \";\" + booth + \" -> \" + text(\"#booth\") + \";\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 160 ms, click Open booth, record its first text, then wait 160 ms. Answer shared-one,shared-two;booth-start -> booth-end;total-request-count.",
          "accepted": [
            "jazz,jazz;waiting -> jazz;2"
          ]
        },
        "partB": {
          "ask": "What does a query client own besides the React context used to reach it?",
          "options": [
            "A query client owns query and mutation caches and exposes methods for managing their stored state.",
            "A query client owns component state hooks and exposes methods for rerunning their initialization.",
            "A query client owns browser navigation entries and exposes methods for restoring route history.",
            "A query client owns JavaScript module exports and exposes methods for replacing imported hooks."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-usequery-l2-s1-q03",
        "topicId": "tq-usequery",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function inspectTicket(strict) {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  const response = { ok: false, message: \"denied\" };\n  if (strict && !response.ok) throw new Error(response.message);\n  return response.message;\n}\nfunction Ticket({ strict }) {\n  const ticket = useQuery({ queryKey: [\"ticket\", strict], queryFn: () => inspectTicket(strict), retry: false });\n  return <p id={strict ? \"strict\" : \"loose\"}>{String(ticket.isPending)}/{String(ticket.isSuccess)}/{ticket.data ?? ticket.error?.message ?? \"empty\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Ticket strict={false}/><Ticket strict={true}/></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); return text(\"#loose\") + \";\" + text(\"#strict\"); })()",
        "partA": {
          "ask": "After 100 ms, what are the texts of `loose` and `strict`? Answer loose-text;strict-text, preserving the slash separators.",
          "accepted": [
            "false/true/denied;false/false/denied"
          ]
        },
        "partB": {
          "ask": "Which description correctly explains the purpose of the `select` option on a query observer?",
          "options": [
            "The `select` option changes the cached response so sibling observers receive its transformed value.",
            "The `select` option supplies a query key so matching responses can be grouped by field names.",
            "The `select` option defines a retry predicate so failed requests can be filtered by response shape.",
            "The `select` option transforms the observer result while leaving the cached query value unchanged."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step why `loose` and `strict` end with different `isSuccess` values despite the same response message.",
          "keyPoints": [
            "`inspectTicket(false)` fulfills with the message.",
            "`inspectTicket(true)` throws an error.",
            "`retry: false` prevents another failed attempt.",
            "`isPending` becomes false for either settled outcome."
          ],
          "modelAnswer": "`inspectTicket(false)` returns the message, so its promise fulfills and the query succeeds. Its `data` becomes the message and its `isSuccess` becomes true. `inspectTicket(true)` throws, so its query enters the error state with the same message in `error`. With `retry: false`, it makes no further attempt, and `isPending` is false for either settled query."
        }
      },
      {
        "id": "tq-query-keys-l2-s1-q04",
        "topicId": "tq-query-keys",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readShelf(room) {\n  console.log(\"shelf\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return room;\n}\nfunction Shelf({ reverse, room }) {\n  const filters = reverse ? { floor: 2, kind: \"book\" } : { kind: \"book\", floor: 2 };\n  const shelf = useQuery({ queryKey: [\"shelf\", filters], queryFn: () => readShelf(room), staleTime: Infinity });\n  return <p id={reverse ? \"back\" : \"front\"}>{shelf.data ?? \"waiting\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  const [room, setRoom] = useState(\"east\");\n  return <QueryClientProvider client={client}><button onClick={() => setRoom(\"west\")}>Change room</button><Shelf room={room} reverse={false}/><Shelf room={room} reverse={true}/></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"Change room\"); await wait(100); return text(\"#front\") + \",\" + text(\"#back\") + \";\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 100 ms, click Change room, then wait 100 ms. Give the two shelf texts and total request count as front,back;count.",
          "accepted": [
            "east,east;1"
          ]
        },
        "partB": {
          "ask": "How does a query key prefix help with cache maintenance?",
          "options": [
            "A prefix filter matches stored result fields so related responses can be rewritten by field value locally.",
            "A prefix filter matches key beginnings so related queries can be invalidated with one client call.",
            "A prefix filter matches component paths so related views can be moved to a separate cache.",
            "A prefix filter matches request URLs so related functions can be grouped without their query keys."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-stale-gc-l2-s1-q05",
        "topicId": "tq-stale-gc",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readForecast(zone) {\n  console.log(zone);\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"clear\";\n}\nfunction Forecast({ zone }) {\n  const forecast = useQuery({ queryKey: [\"forecast\", zone], queryFn: () => readForecast(zone), staleTime: zone === \"hill\" ? 0 : Infinity, gcTime: Infinity });\n  return <p>{forecast.data ?? \"waiting\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  const [extra, setExtra] = useState(false);\n  const [coast, setCoast] = useState(true);\n  return <QueryClientProvider client={client}><Forecast zone=\"hill\"/>{extra && <Forecast zone=\"hill\"/>}{coast && <Forecast zone=\"coast\"/>}<button onClick={() => setExtra(true)}>Add hill</button><button onClick={() => setCoast(!coast)}>Toggle coast</button></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"Add hill\"); await wait(100); await click(\"Toggle coast\"); await wait(100); await click(\"Toggle coast\"); await wait(100); const calls = logs().split(\",\"); return \"hill=\" + calls.filter(x => x === \"hill\").length + \",coast=\" + calls.filter(x => x === \"coast\").length; })()",
        "partA": {
          "ask": "Wait 100 ms, click Add hill, wait 100 ms, click Toggle coast, wait 100 ms, click Toggle coast again, then wait 100 ms. Give request totals as hill=count,coast=count.",
          "accepted": [
            "hill=2,coast=1"
          ]
        },
        "partB": {
          "ask": "What is the role of `gcTime` for a query that no component currently observes?",
          "options": [
            "It sets how long an inactive query can remain cached before it is eligible for garbage collection.",
            "It sets how long an active query can remain fresh before a polling timer schedules another request.",
            "It sets how long a failed query can remain pending before a retry timer starts its next attempt.",
            "It sets how long a mutation callback can remain queued before observers receive its success result."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-refetching-l2-s1-q06",
        "topicId": "tq-refetching",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nlet departures = 0;\nasync function readTrain() {\n  console.log(\"train\");\n  const departure = ++departures;\n  await new Promise(resolve => setTimeout(resolve, 80));\n  return departure;\n}\nfunction Station() {\n  const [enabled, setEnabled] = useState(false);\n  const train = useQuery({ queryKey: [\"train\"], queryFn: readTrain, enabled });\n  return <><p>{train.status}/{train.fetchStatus}/{train.data ?? \"empty\"}</p><button onClick={() => setEnabled(true)}>Enable</button><button onClick={() => train.refetch()}>Refresh</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Station/></QueryClientProvider>;\n}",
        "check": "(async () => { const before = text(\"p\"); await click(\"Enable\"); const during = text(\"p\"); await wait(160); await click(\"Refresh\"); await wait(160); await click(\"Refresh\"); await wait(160); return before + \" -> \" + during + \" -> \" + text(\"p\") + \";\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Record the initial paragraph, click Enable and record it again. Wait 160 ms, click Refresh, wait 160 ms, click Refresh again, then wait 160 ms. Answer initial -> enabled-start -> final;request-count.",
          "accepted": [
            "pending/idle/empty -> pending/fetching/empty -> success/idle/3;3"
          ]
        },
        "partB": {
          "ask": "What does the `refetchInterval` query option describe?",
          "options": [
            "It describes a cache removal delay measured from the moment the final observer leaves the query.",
            "It describes a retry backoff delay measured from the moment a query attempt rejects its promise.",
            "It describes a polling cadence that can request fresh results independently of the freshness timer.",
            "It describes a rendering delay measured from the moment a query observer receives a cached result."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-loading-error-states-l2-s1-q07",
        "topicId": "tq-loading-error-states",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readLocker() {\n  await new Promise(resolve => setTimeout(resolve, 100));\n  return \"open\";\n}\nasync function readAlarm() {\n  console.log(\"alarm\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  throw new Error(\"offline\");\n}\nfunction Security() {\n  const locker = useQuery({ queryKey: [\"locker\"], queryFn: readLocker });\n  const alarm = useQuery({ queryKey: [\"alarm\"], queryFn: readAlarm, retry: false });\n  return <><p id=\"locker\">{String(locker.isPending)}/{String(locker.isFetching)}/{locker.data ?? \"empty\"}</p><p id=\"alarm\">{alarm.status}/{alarm.error?.message ?? \"empty\"}</p><button onClick={() => locker.refetch()}>Check locker</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Security/></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(160); await click(\"Check locker\"); await wait(40); const during = text(\"#locker\"); await wait(160); return during + \";\" + text(\"#alarm\") + \";\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 160 ms, click Check locker, wait 40 ms, and record `locker`. Wait another 160 ms. Answer locker-during-refetch;alarm-final;alarm-attempt-count.",
          "accepted": [
            "false/true/open;error/offline;1"
          ]
        },
        "partB": {
          "ask": "In version 5, what relationship defines `isLoading` for a query?",
          "options": [
            "The `isLoading` flag means `isPending` is true and `isFetching` is false for the observed query.",
            "The `isLoading` flag means `isPending` is true and `isFetching` is true for the observed query.",
            "The `isLoading` flag means `isSuccess` is true and `isFetching` is true for the observed query.",
            "The `isLoading` flag means `isError` is true and `isFetching` is false for the observed query."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-usemutation-l2-s1-q08",
        "topicId": "tq-usemutation",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useMutation } from \"@tanstack/react-query\";\nasync function saveBadge() {\n  await new Promise(resolve => setTimeout(resolve, 100));\n  return \"silver\";\n}\nfunction Badge() {\n  const badge = useMutation({ mutationFn: saveBadge, onSuccess: () => { console.log(\"hook-success\"); }, onSettled: () => { console.log(\"hook-settled\"); } });\n  return <><p>{badge.status}/{badge.data ?? \"empty\"}</p><button onClick={() => badge.mutate(undefined, { onSuccess: () => { console.log(\"call-success\"); } })}>Save badge</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Badge/></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Save badge\"); await wait(40); const during = text(\"p\"); await wait(160); return during + \" -> \" + text(\"p\") + \";\" + logs(); })()",
        "partA": {
          "ask": "Click Save badge, wait 40 ms and record the paragraph, then wait 160 ms. Answer during -> final;console-lines, with console lines separated by commas and no spaces.",
          "accepted": [
            "pending/empty -> success/silver;hook-success,hook-settled,call-success"
          ]
        },
        "partB": {
          "ask": "Which statement describes mutation retries in a version 5 client without mutation defaults?",
          "options": [
            "Mutation retries start with three additional browser attempts, matching the browser query retry default.",
            "Mutation retries start with the nearest query retry setting, sharing its current failure counter.",
            "Mutation retries start with a delay from `gcTime`, using the inactive mutation retention setting.",
            "Mutation retries are disabled by default, and a mutation can opt in through its `retry` option."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step how `badge.mutate` changes the displayed status and orders the three logged callbacks.",
          "keyPoints": [
            "`mutate` starts the write and exposes a pending status.",
            "`saveBadge` fulfills with the saved badge.",
            "Hook `onSuccess` runs before hook `onSettled`.",
            "The call `onSuccess` runs after those hook callbacks."
          ],
          "modelAnswer": "`badge.mutate` starts `saveBadge`, so the paragraph first shows a pending status without a result. When `saveBadge` fulfills, the hook `onSuccess` logs its line. The hook `onSettled` then logs before the call `onSuccess`. The mounted observer receives the success result and displays the saved badge."
        }
      },
      {
        "id": "tq-cache-updates-l2-s1-q09",
        "topicId": "tq-cache-updates",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from \"@tanstack/react-query\";\nlet queue = [\"draft\"];\nasync function readQueue() {\n  console.log(\"read\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return queue;\n}\nfunction PrintQueue() {\n  const client = useQueryClient();\n  const jobs = useQuery({ queryKey: [\"print-queue\"], queryFn: readQueue, staleTime: Infinity });\n  const publish = useMutation({ mutationFn: async () => { await new Promise(resolve => setTimeout(resolve, 20)); queue = [\"ready\"]; return queue; }, onSuccess: () => client.invalidateQueries({ queryKey: [\"print-queue\"] }) });\n  return <><p>{jobs.data?.join(\",\") ?? \"waiting\"}</p><button onClick={() => publish.mutate()}>Publish</button><button onClick={() => client.setQueryData([\"print-queue\"], [\"local\"])}>Patch cache</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><PrintQueue/></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"Publish\"); await wait(100); await wait(100); const published = text(\"p\") + \"/\" + logs().split(\",\").length; await click(\"Patch cache\"); await wait(0); return published + \" -> \" + text(\"p\") + \"/\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 100 ms, click Publish, then wait 100 ms twice. Record the paragraph and read count. Click Patch cache and let queued observer notifications finish with a 0 ms wait. Answer published-text/reads -> patched-text/reads.",
          "accepted": [
            "ready/2 -> local/2"
          ]
        },
        "partB": {
          "ask": "Which practice is appropriate when an updater function changes an existing cached array?",
          "options": [
            "Change the existing array with `push` and return its length so observers can detect the insertion.",
            "Change the existing array with `splice` and return the array so observers can compare the cached contents.",
            "Create a new array with the intended changes and return it so the cached value is updated immutably.",
            "Create a new query key with the array contents and return it so the cached value can be removed."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step how Publish and Patch cache affect `jobs`, the cached value, and the read count.",
          "keyPoints": [
            "Publish changes `queue` through a successful mutation.",
            "`invalidateQueries` refetches the active query despite its infinite `staleTime`.",
            "The refetch stores the updated server value and raises the read count.",
            "`setQueryData` writes the cache without calling `readQueue`."
          ],
          "modelAnswer": "The initial `readQueue` stores the draft queue in the cache. Publish changes `queue`, then `invalidateQueries` marks the active query stale and starts another read despite `staleTime: Infinity`. That read supplies the ready queue and brings the read count to two. Patch cache uses `setQueryData` to replace the cached value, so `jobs` changes without another read."
        }
      },
      {
        "id": "tq-optimistic-l2-s1-q10",
        "topicId": "tq-optimistic",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from \"@tanstack/react-query\";\nasync function readSeat() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"free\";\n}\nfunction Reservation({ reconcile }) {\n  const client = useQueryClient();\n  const key = [\"seat\", reconcile];\n  const seat = useQuery({ queryKey: key, queryFn: readSeat, staleTime: Infinity });\n  const booking = useMutation({\n    mutationFn: async () => { await new Promise(resolve => setTimeout(resolve, 80)); throw new Error(\"full\"); },\n    onMutate: async () => { await client.cancelQueries({ queryKey: key }); const previous = client.getQueryData(key); client.setQueryData(key, \"held\"); return { previous }; },\n    onError: (_error, _choice, snapshot) => { client.setQueryData(key, snapshot.previous); },\n    onSettled: () => reconcile ? client.invalidateQueries({ queryKey: key }) : undefined\n  });\n  return <section><p id={reconcile ? \"sync\" : \"local\"}>{seat.data ?? \"waiting\"}</p><button onClick={() => booking.mutate()}>Book {reconcile ? \"sync\" : \"local\"}</button></section>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Reservation reconcile={true}/><Reservation reconcile={false}/></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"Book sync\"); await wait(0); const optimistic = text(\"#sync\"); await wait(160); await wait(100); const rolled = text(\"#sync\"); await click(\"Book local\"); await wait(0); const local = text(\"#local\"); await wait(160); return optimistic + \" -> \" + rolled + \";\" + local + \" -> \" + text(\"#local\"); })()",
        "partA": {
          "ask": "Wait 100 ms. Click Book sync, wait 0 ms for notifications and record `sync`, then wait 160 ms and 100 ms. Click Book local, wait 0 ms and record `local`, then wait 160 ms. Answer sync-optimistic -> sync-final;local-optimistic -> local-final.",
          "accepted": [
            "held -> free;held -> free"
          ]
        },
        "partB": {
          "ask": "Why is cancelling relevant in-flight reads useful before an optimistic cache write?",
          "options": [
            "It reduces the risk that a resolving older read overwrites the optimistic value before reconciliation.",
            "It turns a failed optimistic write into a successful read by reusing the cancelled promise result.",
            "It removes the need to keep a rollback snapshot because cancellation restores the last saved value.",
            "It changes the mutation retry policy to use the query failure count before the write is submitted."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-pagination-prefetch-select-l2-s1-q11",
        "topicId": "tq-pagination-prefetch-select",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient, keepPreviousData } from \"@tanstack/react-query\";\nfunction chapterOptions(page) {\n  return { queryKey: [\"chapters\", page], staleTime: Infinity, queryFn: async () => { console.log(\"page\" + page); await new Promise(resolve => setTimeout(resolve, 80)); return \"chapter\" + page; } };\n}\nfunction Reader() {\n  const client = useQueryClient();\n  const [page, setPage] = useState(1);\n  const chapter = useQuery({ ...chapterOptions(page), placeholderData: keepPreviousData });\n  return <><p>{chapter.data ?? \"waiting\"}/{String(chapter.isPlaceholderData)}</p><button onMouseEnter={() => client.prefetchQuery(chapterOptions(page + 1))} onClick={() => setPage(page + 1)}>Next</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Reader/></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(160); await click(\"Next\"); const during = text(\"p\"); await wait(160); await hover(\"Next\"); await wait(160); await click(\"Next\"); await wait(0); return during + \" -> \" + text(\"p\") + \";\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 160 ms, click Next without hovering, and record the paragraph at once. Wait 160 ms, hover Next, wait 160 ms, then click Next and wait 0 ms for notifications. Answer first-transition-text -> final-text;total-request-count.",
          "accepted": [
            "chapter1/true -> chapter3/false;3"
          ]
        },
        "partB": {
          "ask": "How does `select` differ from the pagination placeholder used in `Reader`?",
          "options": [
            "The `select` option chooses a retry delay from responses, while the placeholder chooses a key prefix.",
            "The `select` option merges query pages into the cache, while the placeholder removes inactive pages.",
            "The `select` option writes a server response on mount, while the placeholder writes the previous page.",
            "The `select` option projects an observer result, while the placeholder provides a temporary result."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-typing-organising-l2-s1-q12",
        "topicId": "tq-typing-organising",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient, queryOptions } from \"@tanstack/react-query\";\nconst menuOptions = () => queryOptions({ queryKey: [\"menu\"], staleTime: Infinity, queryFn: async () => { console.log(\"menu\"); await new Promise(resolve => setTimeout(resolve, 20)); return \"tea\"; } });\nfunction useMenu() {\n  return useQuery(menuOptions());\n}\nfunction MenuPanel() {\n  const menu = useMenu();\n  return <p>{menu.data ?? \"waiting\"}</p>;\n}\nfunction Cafe() {\n  const client = useQueryClient();\n  const [open, setOpen] = useState(false);\n  return <><button onClick={() => client.prefetchQuery(menuOptions())}>Warm menu</button><button onClick={() => setOpen(true)}>Open menus</button>{open && <><MenuPanel/><MenuPanel/></>}</>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Cafe/></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Warm menu\"); await wait(100); const warmed = logs().split(\",\").length; await click(\"Open menus\"); await wait(100); return warmed + \" -> \" + logs().split(\",\").length + \";\" + text(\"p\") + \";\" + count(\"p\"); })()",
        "partA": {
          "ask": "Click Warm menu, wait 100 ms, and record the request count. Click Open menus and wait 100 ms. Answer prefetch-count -> final-count;first-menu-text;number-of-menu-paragraphs.",
          "accepted": [
            "1 -> 1;tea;2"
          ]
        },
        "partB": {
          "ask": "What benefit does the `queryOptions` helper provide when a codebase later uses TypeScript?",
          "options": [
            "It derives runtime response validators from a result shape so invalid responses are rejected before caching.",
            "It preserves inferred types between a query function and its key so shared definitions retain useful types.",
            "It generates declaration files from shared query keys so cached responses can be imported as module types.",
            "It converts JavaScript query functions into typed reducers so mutations can share their generated action types."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-infinite-queries-l2-s1-q13",
        "topicId": "tq-infinite-queries",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useInfiniteQuery } from \"@tanstack/react-query\";\nasync function readTrail({ pageParam }) {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return { stop: pageParam === 0 ? \"gate\" : \"lake\", next: pageParam === 0 ? 1 : undefined };\n}\nfunction Trail() {\n  const trail = useInfiniteQuery({ queryKey: [\"trail\"], queryFn: readTrail, initialPageParam: 0, getNextPageParam: last => last.next });\n  return <><p>{trail.data?.pages.map(page => page.stop).join(\",\") ?? \"waiting\"}</p><button disabled={!trail.hasNextPage || trail.isFetchingNextPage} onClick={() => trail.fetchNextPage()}>{trail.hasNextPage ? \"Load more\" : \"Trail complete\"}</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Trail/></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"Load more\"); await wait(100); return text(\"p\") + \";\" + text(\"button\"); })()",
        "partA": {
          "ask": "Wait 100 ms, click Load more once, then wait 100 ms. Give the paragraph and button label as paragraph;label.",
          "accepted": [
            "gate,lake;Trail complete"
          ]
        },
        "partB": {
          "ask": "What does `maxPages` control when it is configured for an infinite query?",
          "options": [
            "It limits the number of query observers that can share the cached page collection for a given key.",
            "It limits the number of retry attempts allowed for a page request before the query reports an error.",
            "It limits the number of pages retained in the query result when more pages are fetched into it.",
            "It limits the number of records returned by a page function before the client requests another page."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-error-handling-l2-s1-q14",
        "topicId": "tq-error-handling",
        "set": 1,
        "environment": "react",
        "code": "import { Component, useState } from \"react\";\nimport { QueryClient, QueryClientProvider, QueryCache, useQuery } from \"@tanstack/react-query\";\nclass FaultBox extends Component {\n  state = { broken: false };\n  static getDerivedStateFromError() { return { broken: true }; }\n  render() { return this.state.broken ? <p id=\"fallback\">Cabinet unavailable</p> : this.props.children; }\n}\nasync function readCabinet() {\n  console.log(\"request\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  throw new Error(\"locked\");\n}\nfunction Cabinet({ label }) {\n  const cabinet = useQuery({ queryKey: [\"cabinet\"], queryFn: readCabinet, retry: false, throwOnError: true });\n  return <p>{label}/{cabinet.status}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient({ queryCache: new QueryCache({ onError: () => { console.log(\"cache-error\"); } }) }));\n  return <QueryClientProvider client={client}><FaultBox><Cabinet label=\"upper\"/><Cabinet label=\"lower\"/></FaultBox></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); return text(\"p\") + \";\" + logs(); })()",
        "partA": {
          "ask": "After 100 ms, give the visible paragraph and the console lines as paragraph;line,line, with no spaces between console lines.",
          "accepted": [
            "Cabinet unavailable;request,cache-error"
          ]
        },
        "partB": {
          "ask": "What does `QueryErrorResetBoundary` provide when combined with a resettable React error boundary?",
          "options": [
            "It supplies a retry interval for failed mutations so query observers can share the mutation attempts.",
            "It supplies a cache eviction policy for errors so new observers can skip their pending state.",
            "It supplies a fallback result for failed requests so a thrown error can be stored as successful data.",
            "It supplies a reset mechanism for query error state so a boundary reset can permit another attempt."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step how the shared failing query reaches `FaultBox` and how the two console lines arise.",
          "keyPoints": [
            "The observers share one in-flight `readCabinet` request.",
            "`retry: false` lets the first failure settle as an error.",
            "`QueryCache` calls its `onError` once for the shared query failure.",
            "`throwOnError` propagates the render error to `FaultBox`."
          ],
          "modelAnswer": "The two `Cabinet` observers use one key and share the same `readCabinet` request, which logs its start. That request rejects, and `retry: false` prevents another attempt. The `QueryCache` callback logs the shared query failure once. With `throwOnError: true`, the query error is thrown during rendering and `FaultBox` replaces its children with the fallback paragraph."
        }
      },
      {
        "id": "tq-suspense-ssr-l2-s1-q15",
        "topicId": "tq-suspense-ssr",
        "set": 1,
        "environment": "react",
        "code": "import { Suspense, useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useSuspenseQuery } from \"@tanstack/react-query\";\nasync function readExhibit(name) {\n  console.log(name);\n  await new Promise(resolve => setTimeout(resolve, 80));\n  return name;\n}\nfunction Gallery() {\n  const painting = useSuspenseQuery({ queryKey: [\"painting\"], queryFn: () => readExhibit(\"painting\"), staleTime: Infinity });\n  const sculpture = useSuspenseQuery({ queryKey: [\"sculpture\"], queryFn: () => readExhibit(\"sculpture\"), staleTime: Infinity });\n  return <p>{painting.data}/{sculpture.data}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Suspense fallback={<p>Opening gallery</p>}><Gallery/></Suspense></QueryClientProvider>;\n}",
        "check": "(async () => { const start = text(\"p\"); await wait(160); const first = logs(); await wait(160); return start + \" -> \" + text(\"p\") + \";\" + first + \";\" + logs() + \";\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Record the first paragraph, wait 160 ms and record the console lines, then wait another 160 ms. Answer initial -> final;lines-after-first-wait;final-lines;request-count. Allow roughly two 80 ms request delays plus rendering before results can appear.",
          "accepted": [
            "Opening gallery -> painting/sculpture;painting,sculpture;painting,sculpture;2"
          ]
        },
        "partB": {
          "ask": "What is the purpose of dehydrating a query cache during server rendering?",
          "options": [
            "It produces transferable cache state that the browser can hydrate to reuse prefetched query results.",
            "It produces executable request closures that the browser can hydrate to restore server connections.",
            "It produces serialized React event handlers that the browser can hydrate to replay query callbacks.",
            "It produces shared server client identifiers that the browser can hydrate to access remote cache state."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-testing-l2-s1-q16",
        "topicId": "tq-testing",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readParcel(broken) {\n  console.log(broken ? \"failed-read\" : \"parcel-read\");\n  await new Promise(resolve => setTimeout(resolve, 10));\n  if (broken) throw new Error(\"lost\");\n  return \"boxed\";\n}\nfunction Parcel({ broken = false }) {\n  const parcel = useQuery({ queryKey: [\"parcel\", broken], queryFn: () => readParcel(broken), staleTime: Infinity });\n  return <p>{parcel.status}/{parcel.data ?? parcel.error?.message ?? \"empty\"}</p>;\n}\nfunction ParcelRun({ isolated }) {\n  const [client] = useState(() => new QueryClient(isolated ? { defaultOptions: { queries: { retry: false } } } : {}));\n  return <QueryClientProvider client={client}><Parcel/><Parcel broken/></QueryClientProvider>;\n}\nexport default function App() {\n  const [round, setRound] = useState(1);\n  return <><button onClick={() => setRound(round + 1)}>New run</button><section id=\"isolated\"><ParcelRun key={round} isolated/></section><section id=\"defaults\"><ParcelRun isolated={false}/></section></>;\n}",
        "check": "(async () => { await wait(50); const first = text(\"#isolated\") + \";\" + text(\"#defaults\"); await click(\"New run\"); const second = text(\"#isolated p\"); await wait(50); return first + \";\" + second + \" -> \" + text(\"#isolated p\") + \";\" + logs().split(\",\").filter(x => x === \"parcel-read\").length; })()",
        "partA": {
          "ask": "Wait 50 ms and record the entire `isolated` section and entire `defaults` section. Click New run, record the first `isolated` paragraph at once, then wait 50 ms. Answer isolated-section;defaults-section;second-run-start -> second-run-first-paragraph;successful-read-count. Adjacent paragraph texts have no separator in section text.",
          "accepted": [
            "success/boxederror/lost;success/boxedpending/empty;pending/empty -> success/boxed;3"
          ]
        },
        "partB": {
          "ask": "Why should a query client usually be isolated between independent component tests?",
          "options": [
            "Shared clients can preserve DOM nodes, which can change which component receives a click.",
            "Shared clients can preserve cached query results, which can change a later test's starting state.",
            "Shared clients can preserve imported module bindings, which can change how JSX names are resolved.",
            "Shared clients can preserve component hook ordering, which can change the order of useState calls."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-stale-gc-l2-s1-q17",
        "topicId": "tq-stale-gc",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readBadgeCount() {\n  console.log(\"count\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return 7;\n}\nfunction Scoreboard() {\n  const score = useQuery({ queryKey: [\"scoreboard\"], queryFn: readBadgeCount, staleTime: 500, gcTime: 80 });\n  return <p>{score.data ?? \"waiting\"}/{String(score.isStale)}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  const [visible, setVisible] = useState(true);\n  return <QueryClientProvider client={client}><button onClick={() => setVisible(!visible)}>Toggle scoreboard</button>{visible && <Scoreboard/>}</QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); const fresh = text(\"p\"); await wait(550); const stale = text(\"p\"); await click(\"Toggle scoreboard\"); await wait(160); await click(\"Toggle scoreboard\"); const remount = text(\"p\"); await wait(100); return fresh + \" -> \" + stale + \";\" + remount + \" -> \" + text(\"p\") + \";\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 100 ms and record the paragraph, then wait 550 ms and record it again. Hide with Toggle scoreboard, wait 160 ms, show with the same button and record at once, then wait 100 ms. Answer fresh -> later;remount-start -> remount-final;request-count.",
          "accepted": [
            "7/false -> 7/true;waiting/true -> 7/false;2"
          ]
        },
        "partB": {
          "ask": "What does assigning `staleTime: Infinity` mean for ordinary query freshness?",
          "options": [
            "The query is removed from the cache when its final observer unmounts, even with a longer retention.",
            "The query is excluded from explicit invalidation filters, even when its query key matches a prefix.",
            "The query gets a background polling timer, even without a refresh interval set in options.",
            "The query does not become stale through elapsed time, though explicit invalidation can mark it stale."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-usemutation-l2-s1-q18",
        "topicId": "tq-usemutation",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useMutation } from \"@tanstack/react-query\";\nasync function sendEnvelope() {\n  console.log(\"write\");\n  await new Promise(resolve => setTimeout(resolve, 80));\n  throw new Error(\"rejected\");\n}\nfunction Outbox() {\n  const [notice, setNotice] = useState(\"ready\");\n  const envelope = useMutation({ mutationFn: sendEnvelope, retry: false });\n  async function send() {\n    try { await envelope.mutateAsync(); setNotice(\"sent\"); }\n    catch (error) { setNotice(\"caught:\" + error.message); }\n  }\n  return <><p>{notice}/{envelope.status}</p><button disabled={envelope.isPending} onClick={send}>Send envelope</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Outbox/></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Send envelope\"); await wait(0); const disabled = attr(\"button\", \"disabled\") !== null; await click(\"Send envelope\"); await wait(160); return text(\"p\") + \";\" + disabled + \";\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Click Send envelope, wait 0 ms for notifications, record whether its button is disabled, then click it a second time while disabled. Wait 160 ms. Answer final-paragraph;disabled-after-first-click;write-count, using true or false for the flag.",
          "accepted": [
            "caught:rejected/error;true;1"
          ]
        },
        "partB": {
          "ask": "What does the `reset` method returned by a mutation hook do?",
          "options": [
            "It restores query cache values from a stored snapshot so an optimistic update can be rolled back.",
            "It cancels the active write through an abort signal so the server can discard its pending change.",
            "It clears the mutation observer state back to idle so its displayed result and error can be cleared.",
            "It reruns the last mutation with its previous variables so a failed write can be attempted again."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-server-vs-client-l2-s2-q01",
        "topicId": "tq-server-vs-client",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readRecipe() {\n  console.log(\"recipe\");\n  await new Promise(r => setTimeout(r, 80));\n  return \"Soup\";\n}\nfunction Recipe() {\n  const [count, setCount] = useState(0);\n  const recipe = useQuery({ queryKey: [\"recipe\"], queryFn: readRecipe, staleTime: Infinity });\n  return <><p>{recipe.data ?? \"Loading\"}/{count}</p><button onClick={() => setCount(count + 1)}>Add</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  const [shown, setShown] = useState(true);\n  return <QueryClientProvider client={client}><button onClick={() => setShown(!shown)}>Toggle</button>{shown && <Recipe />}</QueryClientProvider>;\n}",
        "check": "(async () => { const first = text(\"p\"); await wait(140); await click(\"Add\"); const second = text(\"p\"); await click(\"Toggle\"); await click(\"Toggle\"); return first + \" > \" + second + \" > \" + text(\"p\") + \"; reads=\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Read the paragraph on mount. Wait 140 ms, click Add, and read it again. Click Toggle twice and read it once more. Give the three texts separated by > with spaces, followed by ; reads=N for the number of recipe requests.",
          "accepted": [
            "Loading/0 > Soup/1 > Soup/0; reads=1"
          ]
        },
        "partB": {
          "ask": "Which description fits server state managed by `useQuery`?",
          "options": [
            "It is a component-owned snapshot whose lifetime is tied to the mounted React component.",
            "It is a browser storage snapshot whose lifetime is tied to the saved local storage value.",
            "It is a cached server snapshot whose freshness can be managed independently of the view.",
            "It is a form-owned snapshot whose lifetime is tied to the current input control values."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-queryclient-provider-l2-s2-q02",
        "topicId": "tq-queryclient-provider",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readSong() {\n  console.log(\"song\");\n  await new Promise(r => setTimeout(r, 80));\n  return \"Waltz\";\n}\nfunction Song() {\n  const song = useQuery({ queryKey: [\"song\"], queryFn: readSong, staleTime: Infinity });\n  return <p>{song.data ?? \"Loading\"}</p>;\n}\nfunction Stage() {\n  const [tick, setTick] = useState(0);\n  const separate = new QueryClient();\n  return <QueryClientProvider client={separate}><button onClick={() => setTick(tick + 1)}>Beat</button><Song key={tick} /></QueryClientProvider>;\n}\nexport default function App() {\n  const [client] = useState(() => {\n    const seeded = new QueryClient();\n    seeded.setQueryData([\"song\"], \"March\");\n    return seeded;\n  });\n  return <QueryClientProvider client={client}><Stage /></QueryClientProvider>;\n}",
        "check": "(async () => { const a = text(\"p\"); await wait(140); const b = text(\"p\"); await click(\"Beat\"); const c = text(\"p\"); await wait(140); return [a,b,c,text(\"p\")].join(\" > \") + \"; reads=\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Read the paragraph on mount and after 140 ms. Click Beat, which also remounts `Song` through its key. Read the paragraph before waiting and after another 140 ms. Give the four texts separated by > with spaces, followed by ; reads=N.",
          "accepted": [
            "Loading > Waltz > Loading > Waltz; reads=2"
          ]
        },
        "partB": {
          "ask": "What is the purpose of `QueryClientProvider` in a React tree?",
          "options": [
            "It exposes a client through context so descendants access its query cache and settings.",
            "It sends cache updates into component props so descendants can access query state directly.",
            "It stores query results in React state so descendants can replace their cache through props.",
            "It links query keys to DOM nodes so descendants can locate matching query results by markup."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-usequery-l2-s2-q03",
        "topicId": "tq-usequery",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nlet checks = 0;\nasync function readBadge() {\n  await new Promise(r => setTimeout(r, 20));\n  return { ok: false, label: \"Denied\" };\n}\nasync function readPermit() {\n  const attempt = ++checks;\n  await new Promise(r => setTimeout(r, 100));\n  if (attempt > 1) throw new Error(\"Expired\");\n  return \"Ready\";\n}\nfunction Gate() {\n  const badge = useQuery({ queryKey: [\"badge\"], queryFn: readBadge });\n  const permit = useQuery({ queryKey: [\"permit\"], queryFn: readPermit, retry: false });\n  return <><p>{badge.status}:{badge.data?.label} | {permit.status}:{String(permit.isFetching)}:{permit.data}</p><button onClick={() => permit.refetch()}>Refresh</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Gate /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(160); await click(\"Refresh\"); await wait(40); const during = text(\"p\"); await wait(160); return during + \" > \" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 160 ms, click Refresh, wait 40 ms, and record the paragraph. Wait another 160 ms and record it again. Give the two texts separated by > with spaces.",
          "accepted": [
            "success:Denied | success:true:Ready > success:Denied | error:false:Ready"
          ]
        },
        "partB": {
          "ask": "Which version 5 option describes the age of a cached result before it is considered stale?",
          "options": [
            "`gcTime` describes how long a successful result stays fresh while its observers are mounted.",
            "`retryDelay` describes how long a successful result stays fresh before a background refresh.",
            "`refetchInterval` describes how long a cached result stays fresh between new observer mounts.",
            "`staleTime` describes how long a successful result stays fresh after its data was last updated."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step why the two paragraphs differ, including the result of `readBadge` and the failed background request in `readPermit`.",
          "keyPoints": [
            "`readBadge` resolves normally despite its `ok` value being false.",
            "`permit.status` stays success while its background request is running.",
            "`permit.isFetching` becomes false after the rejection.",
            "`permit.data` retains Ready when the background request fails."
          ],
          "modelAnswer": "`readBadge` resolves with an object, so `badge.status` becomes success even though `ok` is false. The first `readPermit` request succeeds with Ready. Refresh starts a background request, so `permit.status` remains success and `permit.isFetching` becomes true. The second request throws, making `permit.status` error and `permit.isFetching` false while `permit.data` retains Ready."
        }
      },
      {
        "id": "tq-query-keys-l2-s2-q04",
        "topicId": "tq-query-keys",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nfunction TicketBoard() {\n  const [filter, setFilter] = useState(\"open\");\n  const tickets = useQuery({ queryKey: [\"todos\"], staleTime: Infinity, queryFn: async () => {\n    console.log(\"board\");\n    await new Promise(r => setTimeout(r, 20));\n    return filter;\n  } });\n  const ticket = useQuery({ queryKey: [\"todos\", 1], staleTime: Infinity, queryFn: async () => {\n    console.log(\"detail\");\n    await new Promise(r => setTimeout(r, 20));\n    return \"Detail\";\n  } });\n  return <><p>{tickets.data}/{ticket.data}</p><button onClick={() => setFilter(\"closed\")}>Closed</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><TicketBoard /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Closed\"); await wait(80); return text(\"p\") + \"; reads=\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 80 ms, click Closed, and wait another 80 ms. Give the paragraph followed by ; reads=N, counting the board and detail requests together.",
          "accepted": [
            "open/Detail; reads=2"
          ]
        },
        "partB": {
          "ask": "Which statement describes hashing of query keys that contain objects?",
          "options": [
            "Object property insertion order determines whether two otherwise equal query keys match.",
            "Object property order leaves the hash unaffected when key object values are equivalent.",
            "Object property reference identity determines whether two equivalent query keys match.",
            "Object property display order determines whether two stringified query keys can match."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-stale-gc-l2-s2-q05",
        "topicId": "tq-stale-gc",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readForecast() {\n  console.log(\"forecast\");\n  await new Promise(r => setTimeout(r, 80));\n  return \"Clear\";\n}\nfunction Forecast() {\n  const forecast = useQuery({ queryKey: [\"forecast\"], queryFn: readForecast, staleTime: 60000, gcTime: 80 });\n  return <p>{forecast.data ?? \"Loading\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  const [shown, setShown] = useState(true);\n  return <QueryClientProvider client={client}><button onClick={() => setShown(!shown)}>Forecast</button>{shown && <Forecast />}</QueryClientProvider>;\n}",
        "check": "(async () => { await wait(140); await click(\"Forecast\"); await click(\"Forecast\"); const quick = text(\"p\") + \"/\" + logs().split(\",\").length; await click(\"Forecast\"); await wait(140); await click(\"Forecast\"); const late = text(\"p\"); await wait(140); return quick + \" > \" + late + \" > \" + text(\"p\") + \"/\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 140 ms, hide and show Forecast with consecutive clicks, and record paragraph/request-count. Hide it again, wait 140 ms, show it, and record the paragraph before waiting. Wait 140 ms and record paragraph/request-count. Join the three records with > with spaces.",
          "accepted": [
            "Clear/1 > Loading > Clear/2"
          ]
        },
        "partB": {
          "ask": "Which statement describes the version 5 name for inactive cache retention?",
          "options": [
            "`cacheTime` configures inactive query retention and remains the documented version 5 name.",
            "`staleTime` configures inactive query retention and replaces the former garbage timer.",
            "`gcTime` configures inactive query retention and replaces the earlier `cacheTime` name.",
            "`refetchInterval` configures inactive query retention and replaces the former cache timer."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-refetching-l2-s2-q06",
        "topicId": "tq-refetching",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readScore() {\n  console.log(\"score\");\n  await new Promise(r => setTimeout(r, 10));\n  return \"7\";\n}\nfunction Scoreboard() {\n  const [poll, setPoll] = useState(false);\n  const score = useQuery({ queryKey: [\"score\"], queryFn: readScore, staleTime: Infinity, refetchInterval: poll ? 100 : false });\n  return <><p>{score.data}</p><button onClick={() => score.refetch()}>Refresh</button><button onClick={() => setPoll(true)}>Poll</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Scoreboard /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(70); await click(\"Refresh\"); await wait(70); await click(\"Refresh\"); await wait(70); const manual = logs().split(\",\").length; await click(\"Poll\"); await wait(260); return manual + \" > \" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 70 ms. Click Refresh, wait 70 ms, click Refresh again, and wait 70 ms. Count the requests so far. Click Poll and wait 260 ms (about 280 ms), then count again. Give the totals as first > second.",
          "accepted": [
            "3 > 5"
          ]
        },
        "partB": {
          "ask": "What does `refetchOnWindowFocus` configure for a query?",
          "options": [
            "It configures whether stale queries refetch when their component receives keyboard focus.",
            "It configures whether stale queries refetch when their input control loses keyboard focus.",
            "It configures whether stale queries refetch when their observer changes its query function.",
            "It configures whether stale queries refetch when the application window regains focus."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-loading-error-states-l2-s2-q07",
        "topicId": "tq-loading-error-states",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nlet soloAttempts = 0, seatAttempts = 0;\nasync function readSolo() {\n  ++soloAttempts;\n  await new Promise(r => setTimeout(r, 10));\n  throw new Error(\"Full\");\n}\nasync function readSeat() {\n  const attempt = ++seatAttempts;\n  await new Promise(r => setTimeout(r, 10));\n  if (attempt === 1) throw new Error(\"Busy\");\n  return \"Seat\";\n}\nfunction Booking() {\n  const solo = useQuery({ queryKey: [\"solo\"], queryFn: readSolo, retry: false });\n  const seat = useQuery({ queryKey: [\"seat\"], queryFn: readSeat, retry: 1, retryDelay: 10 });\n  return <p>{solo.status}:{soloAttempts} | {seat.status}:{seatAttempts}:{seat.data}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Booking /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); return text(\"p\"); })()",
        "partA": {
          "ask": "After 100 ms, what is the complete paragraph? Include both statuses, attempt counts, and the successful value.",
          "accepted": [
            "error:1 | success:2:Seat"
          ]
        },
        "partB": {
          "ask": "How do `isPending` and `isLoading` relate for a version 5 query?",
          "options": [
            "`isLoading` means the query is pending and fetching, while `isPending` means no result yet.",
            "`isLoading` means the query has no cached result, while `isPending` means a request is running.",
            "`isLoading` means a background request is running, while `isPending` means cached data is stale.",
            "`isLoading` means a retry is scheduled, while `isPending` means the preceding request failed."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-usemutation-l2-s2-q08",
        "topicId": "tq-usemutation",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useMutation } from \"@tanstack/react-query\";\nfunction Parcel() {\n  const [message, setMessage] = useState(\"Idle\");\n  const reserve = useMutation({ mutationFn: async () => {\n    await new Promise(r => setTimeout(r, 20));\n    return \"Booked\";\n  }, onSuccess: () => console.log(\"hook-success\"), onSettled: () => console.log(\"hook-settled\") });\n  const cancel = useMutation({ mutationFn: async () => {\n    await new Promise(r => setTimeout(r, 20));\n    throw new Error(\"Locked\");\n  } });\n  async function fail() {\n    try { await cancel.mutateAsync(); setMessage(\"resolved\"); }\n    catch { setMessage(\"caught\"); }\n  }\n  return <><p>{message}</p><button onClick={() => reserve.mutate(null, { onSuccess: () => console.log(\"call-success\") })}>Reserve</button><button onClick={fail}>Cancel</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Parcel /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Reserve\"); await wait(80); await click(\"Cancel\"); await wait(80); return logs() + \"; \" + text(\"p\"); })()",
        "partA": {
          "ask": "Click Reserve and wait 80 ms. Click Cancel and wait 80 ms. Give the logged words in order, separated by commas without spaces, then ; and a space followed by the paragraph.",
          "accepted": [
            "hook-success,hook-settled,call-success; caught"
          ]
        },
        "partB": {
          "ask": "Which statement describes the default retry behavior of `useMutation`?",
          "options": [
            "Failed mutations use three retries by default, with `retry` controlling the query cache timer.",
            "Failed mutations use one retry by default, with `retry` controlling the mutation cache timer.",
            "Failed mutations have no retries by default, with `retry` available to configure more attempts.",
            "Failed mutations inherit query retries, with `retry` setting the time until cache removal."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step the callback log order for Reserve and the paragraph after Cancel, referring to `mutate` and `mutateAsync`.",
          "keyPoints": [
            "The hook-level `onSuccess` runs before hook-level `onSettled`.",
            "The call-level `onSuccess` runs after the hook callbacks.",
            "`mutateAsync` returns a promise that rejects on failure.",
            "The catch block sets `message` to caught."
          ],
          "modelAnswer": "Reserve succeeds and runs the hook-level `onSuccess`, then the hook-level `onSettled`. The `onSuccess` supplied to `mutate` runs after those hook callbacks. Cancel awaits the promise returned by `mutateAsync`, which rejects when the request throws. The catch block sets `message` to caught."
        }
      },
      {
        "id": "tq-cache-updates-l2-s2-q09",
        "topicId": "tq-cache-updates",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from \"@tanstack/react-query\";\nasync function readShelf(label) {\n  console.log(label);\n  await new Promise(r => setTimeout(r, 20));\n  return label === \"shelf\" ? \"Original\" : \"Detail\";\n}\nfunction Library() {\n  const cache = useQueryClient();\n  const shelf = useQuery({ queryKey: [\"shelf\"], queryFn: () => readShelf(\"shelf\"), staleTime: Infinity });\n  const volume = useQuery({ queryKey: [\"shelf\", 1], queryFn: () => readShelf(\"volume\"), staleTime: Infinity });\n  return <><p>{shelf.data}/{volume.data}</p>\n    <button onClick={() => cache.setQueryData([\"shelf\"], \"Patched\")}>Patch</button>\n    <button onClick={() => cache.invalidateQueries({ queryKey: [\"shelf\"], exact: true })}>Exact</button>\n    <button onClick={() => cache.invalidateQueries({ queryKey: [\"shelf\"] })}>Prefix</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Library /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Patch\"); await wait(40); const patched = text(\"p\") + \"; reads=\" + logs().split(\",\").length; await click(\"Exact\"); await wait(80); await click(\"Prefix\"); await wait(80); return patched + \"; \" + logs(); })()",
        "partA": {
          "ask": "Wait 80 ms, click Patch, and wait 40 ms. Record the paragraph and total read count as paragraph; reads=N. Click Exact and wait 80 ms, then click Prefix and wait 80 ms. Append ; and the full comma-separated console log without spaces between words.",
          "accepted": [
            "Patched/Detail; reads=2; shelf,volume,shelf,shelf,volume"
          ]
        },
        "partB": {
          "ask": "Which update style is recommended when changing an object through `setQueryData`?",
          "options": [
            "Mutate the cached object in place so observers can compare its reference with their snapshot.",
            "Return a new object with the changed fields so observers can detect the updated cache value.",
            "Replace the query function in place so observers can copy the result into the cached object.",
            "Modify the query key in place so observers can merge changed fields into the cached object."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-optimistic-l2-s2-q10",
        "topicId": "tq-optimistic",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useMutation } from \"@tanstack/react-query\";\nlet storedNote = \"Draft\";\nasync function readNote() {\n  await new Promise(r => setTimeout(r, 10));\n  return storedNote;\n}\nfunction Notebook() {\n  const note = useQuery({ queryKey: [\"note\"], queryFn: readNote, staleTime: Infinity });\n  const save = useMutation({ mutationFn: async next => {\n    await new Promise(r => setTimeout(r, 100));\n    storedNote = next;\n    return next;\n  } });\n  return <><p>{save.isPending ? save.variables : note.data}</p><button onClick={() => save.mutate(\"Published\")}>Publish</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Notebook /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(70); await click(\"Publish\"); await wait(40); const optimistic = text(\"p\"); await wait(160); return optimistic + \" > \" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 70 ms, click Publish, and wait 40 ms. Record the paragraph. Wait another 160 ms and record it again. Give the texts separated by > with spaces.",
          "accepted": [
            "Published > Draft"
          ]
        },
        "partB": {
          "ask": "What does `cancelQueries` help prevent before an optimistic cache update?",
          "options": [
            "An in-flight query result overwriting the value that an optimistic cache update wrote.",
            "A completed mutation result being written into a query with a matching mutation key.",
            "A cached success value being marked stale when a component changes its local state.",
            "A scheduled cache removal being applied to a query while its observer is mounted."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step what `save.variables` displays during the request and why `note.data` supplies the final text.",
          "keyPoints": [
            "`save.variables` holds Published for the pending mutation.",
            "The optimistic display does not call `setQueryData`.",
            "The mutation updates `storedNote` without changing the query cache.",
            "Without invalidation or a cache write, `note.data` remains Draft."
          ],
          "modelAnswer": "While `save.isPending` is true, the paragraph reads Published from `save.variables`. This changes the rendered text without writing to the query cache. The mutation updates `storedNote`, but its returned value does not replace `note.data`. When the mutation settles, the paragraph uses the cached Draft because no invalidation or cache write occurred."
        }
      },
      {
        "id": "tq-pagination-prefetch-select-l2-s2-q11",
        "topicId": "tq-pagination-prefetch-select",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from \"@tanstack/react-query\";\nlet revision = 0;\nconst countChapters = result => result.chapters.length;\nconst chapterOptions = page => ({ queryKey: [\"chapters\", page], staleTime: Infinity, queryFn: async () => {\n  console.log(\"read\");\n  await new Promise(r => setTimeout(r, 20));\n  return { chapters: [\"Intro\", \"Practice\"], revision: ++revision };\n} });\nfunction Book() {\n  const [page, setPage] = useState(1);\n  const cache = useQueryClient();\n  const chapters = useQuery({ ...chapterOptions(page), select: countChapters, notifyOnChangeProps: [\"data\"] });\n  console.log(\"render\");\n  return <><p>{chapters.data ?? \"Loading\"}</p><button onMouseEnter={() => cache.prefetchQuery(chapterOptions(2))} onClick={() => setPage(2)}>Next</button><button onClick={() => chapters.refetch()}>Refresh</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Book /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await hover(\"Next\"); await wait(80); await click(\"Next\"); await wait(40); const countLogs = word => logs().split(\",\").filter(x => x === word).length; const next = text(\"p\") + \"; reads=\" + countLogs(\"read\"); await click(\"Refresh\"); await wait(80); return next + \" > \" + text(\"p\") + \"; reads=\" + countLogs(\"read\") + \"; renders=\" + countLogs(\"render\"); })()",
        "partA": {
          "ask": "Wait 80 ms, hover Next, wait 80 ms, click Next, and wait 40 ms. Record the paragraph and read count. Click Refresh and wait 80 ms. Give first-text; reads=N > final-text; reads=N; renders=N, counting render logs across the full run.",
          "accepted": [
            "2; reads=2 > 2; reads=3; renders=3"
          ]
        },
        "partB": {
          "ask": "Which statement describes `placeholderData` for a query observer in version 5?",
          "options": [
            "It writes a temporary result into the shared cache while the current query is still pending.",
            "It transforms the fetched result before the current query stores its value in the shared cache.",
            "It extends the freshness duration of a cached result while the current observer stays mounted.",
            "It supplies an interim observer value without persisting that value in the shared query cache."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-typing-organising-l2-s2-q12",
        "topicId": "tq-typing-organising",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient, queryOptions } from \"@tanstack/react-query\";\nconst lodgeKeys = { detail: id => [\"lodges\", \"detail\", id] };\nconst lodgeOptions = id => queryOptions({ queryKey: lodgeKeys.detail(id), staleTime: Infinity, queryFn: async () => {\n  console.log(\"lodge\");\n  await new Promise(r => setTimeout(r, 20));\n  return \"Cabin\" + id;\n} });\nfunction Lodges() {\n  const first = useQuery(lodgeOptions(7));\n  const second = useQuery(lodgeOptions(8));\n  return <p>{first.data ?? \"Loading\"}/{second.data ?? \"Loading\"}</p>;\n}\nfunction Desk() {\n  const cache = useQueryClient();\n  const [ready, setReady] = useState(false);\n  async function prepare() {\n    await Promise.all([cache.prefetchQuery(lodgeOptions(7)), cache.prefetchQuery(lodgeOptions(7)), cache.prefetchQuery(lodgeOptions(8))]);\n    setReady(true);\n  }\n  return <><button onClick={prepare}>Prepare</button>{ready && <Lodges />}</>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Desk /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Prepare\"); await wait(100); return text(\"p\") + \"; reads=\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Click Prepare and wait 100 ms for prefetching and mounting. Give the paragraph followed by ; reads=N, counting the requests across prefetching and mounted queries.",
          "accepted": [
            "Cabin7/Cabin8; reads=2"
          ]
        },
        "partB": {
          "ask": "What does `queryOptions` provide when shared query definitions are used in TypeScript?",
          "options": [
            "It generates server response types from the runtime values returned by a query function.",
            "It preserves type inference when query configuration is extracted into a small function.",
            "It validates server response shapes against the runtime values stored in the query cache.",
            "It converts JavaScript query functions into runtime schema checks for cached responses."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-infinite-queries-l2-s2-q13",
        "topicId": "tq-infinite-queries",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useInfiniteQuery } from \"@tanstack/react-query\";\nfunction Trail() {\n  const trail = useInfiniteQuery({ queryKey: [\"trail\"], initialPageParam: 1, queryFn: async ({ pageParam }) => {\n    await new Promise(r => setTimeout(r, 20));\n    return { number: pageParam };\n  }, getNextPageParam: last => last.number < 2 ? last.number + 1 : undefined });\n  return <><p>{trail.data?.pages.length ?? 0}/{trail.data?.pageParams.join(\",\")}</p><button disabled={!trail.hasNextPage || trail.isFetchingNextPage} onClick={() => trail.fetchNextPage()}>{trail.hasNextPage ? \"More\" : \"End\"}</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Trail /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"More\"); await wait(80); return text(\"p\") + \"; \" + text(\"button\"); })()",
        "partA": {
          "ask": "Wait 80 ms for the first load. Click More and wait another 80 ms for the second load. Give the paragraph followed by ; and a space and the button text.",
          "accepted": [
            "2/1,2; End"
          ]
        },
        "partB": {
          "ask": "What does `maxPages` configure for an infinite query in version 5?",
          "options": [
            "It limits the number of retries attempted for a failed page request during pagination.",
            "It limits the number of records returned from the server in a single page request.",
            "It limits the number of pages retained in the query result as more pages are fetched.",
            "It limits the number of page buttons that the query creates in a pagination control."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-error-handling-l2-s2-q14",
        "topicId": "tq-error-handling",
        "set": 2,
        "environment": "react",
        "code": "import { Component, useState } from \"react\";\nimport { QueryClient, QueryCache, QueryClientProvider, QueryErrorResetBoundary, useQuery } from \"@tanstack/react-query\";\nlet attempts = 0;\nasync function readLocker() {\n  const attempt = ++attempts;\n  await new Promise(r => setTimeout(r, 20));\n  if (attempt === 1) throw new Error(\"Jammed\");\n  return \"Open\";\n}\nclass Guard extends Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  render() {\n    if (this.state.failed) return <><p>Blocked</p><button onClick={() => { this.props.reset(); this.setState({ failed: false }); }}>Try again</button></>;\n    return this.props.children;\n  }\n}\nfunction Locker() {\n  const locker = useQuery({ queryKey: [\"locker\"], queryFn: readLocker, retry: false, throwOnError: true });\n  return <p>{locker.data ?? \"Loading\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient({ queryCache: new QueryCache({ onError: () => console.log(\"cache-error\") }) }));\n  return <QueryClientProvider client={client}><QueryErrorResetBoundary>{({ reset }) => <Guard reset={reset}><Locker /></Guard>}</QueryErrorResetBoundary></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); const failed = text(\"p\"); await click(\"Try again\"); await wait(80); return failed + \" > \" + text(\"p\") + \"; \" + logs(); })()",
        "partA": {
          "ask": "Wait 80 ms and record the paragraph. Click Try again and wait another 80 ms. Give the two paragraph texts separated by > with spaces, followed by ; and a space and the comma-separated console log.",
          "accepted": [
            "Blocked > Open; cache-error"
          ]
        },
        "partB": {
          "ask": "Which option controls whether query failures propagate to a React error boundary in version 5?",
          "options": [
            "`throwOnError` configures whether failures reach a surrounding React error boundary.",
            "`useErrorBoundary` configures whether query failures reach a surrounding React error boundary.",
            "`onError` on `useQuery` configures whether failures reach a surrounding React error boundary.",
            "`retryOnMount` configures whether query failures reach a surrounding React error boundary."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-suspense-ssr-l2-s2-q15",
        "topicId": "tq-suspense-ssr",
        "set": 2,
        "environment": "react",
        "code": "import { Suspense, useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useSuspenseQuery, dehydrate } from \"@tanstack/react-query\";\nconst museumOptions = name => ({ queryKey: [\"museum\", name], staleTime: Infinity, queryFn: async () => {\n  console.log(name);\n  await new Promise(r => setTimeout(r, 80));\n  return name;\n} });\nfunction Rooms() {\n  const map = useSuspenseQuery(museumOptions(\"map\"));\n  const audio = useSuspenseQuery(museumOptions(\"audio\"));\n  return <p>{map.data}/{audio.data}</p>;\n}\nfunction Entrance({ client }) {\n  const [ready, setReady] = useState(false);\n  const [saved, setSaved] = useState(0);\n  async function prepare() {\n    await client.prefetchQuery(museumOptions(\"ticket\"));\n    setSaved(dehydrate(client).queries.length);\n    setReady(true);\n  }\n  return <><button onClick={prepare}>Enter</button><aside>{saved}</aside>{ready && <Suspense fallback={<p>Waiting</p>}><Rooms /></Suspense>}</>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Entrance client={client} /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Enter\"); await wait(140); const first = text(\"p\"); await wait(140); const second = text(\"p\"); await wait(140); return first + \" > \" + second + \" > \" + text(\"p\") + \"; saved=\" + text(\"aside\") + \"; \" + logs(); })()",
        "partA": {
          "ask": "Click Enter. Record the paragraph after 140 ms, then after another 140 ms, then after another 140 ms. Give these texts separated by > with spaces, then ; saved=N from the aside, then ; and the logged request names separated by commas without spaces.",
          "accepted": [
            "Waiting > Waiting > map/audio; saved=1; ticket,map,audio"
          ]
        },
        "partB": {
          "ask": "What is the role of `HydrationBoundary` in a version 5 server-rendered application?",
          "options": [
            "It serializes mounted query observers into HTML so the browser can restore component state.",
            "It restores dehydrated query state into a client cache so the browser can reuse server results.",
            "It prefetches missing query results during hydration so the browser can omit server markup.",
            "It sends client mutation results to the server so the server can update dehydrated snapshots."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step the request order, the waiting period, and the saved query count from `dehydrate`.",
          "keyPoints": [
            "The ticket prefetch completes before the saved snapshot is taken.",
            "`dehydrate` includes one successful query at that point.",
            "The two `useSuspenseQuery` calls start serial requests in `Rooms`.",
            "The two room requests need roughly 160 ms of request time after mounting."
          ],
          "modelAnswer": "The ticket request finishes first, and `dehydrate` captures one successful query before `Rooms` mounts. The first `useSuspenseQuery` call starts the map request and suspends rendering. After map resolves, the retry of `Rooms` reaches the second hook and starts audio. The room requests therefore need roughly 160 ms after mounting, and React may delay committing the content further; the saved count remains one because it records the earlier snapshot."
        }
      },
      {
        "id": "tq-testing-l2-s2-q16",
        "topicId": "tq-testing",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readReceipt() {\n  await new Promise(r => setTimeout(r, 10));\n  throw new Error(\"Missing\");\n}\nfunction Receipt({ name }) {\n  const receipt = useQuery({ queryKey: [\"receipt\", name], queryFn: readReceipt });\n  return <span>{receipt.status}</span>;\n}\nexport default function App() {\n  const [testClient] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false } } }));\n  const [regularClient] = useState(() => new QueryClient());\n  return <p><QueryClientProvider client={testClient}><Receipt name=\"test\" /></QueryClientProvider> / <QueryClientProvider client={regularClient}><Receipt name=\"regular\" /></QueryClientProvider></p>;\n}",
        "check": "(async () => { const first = text(\"p\"); await wait(50); return first + \" > \" + text(\"p\"); })()",
        "partA": {
          "ask": "Record the paragraph on mount and again after waiting 50 ms. Give the texts separated by > with spaces. The left query uses the test client; the right query uses default retries.",
          "accepted": [
            "pending / pending > error / pending"
          ]
        },
        "partB": {
          "ask": "Why use a fresh `QueryClient` for a test that exercises a query?",
          "options": [
            "It lets the test preserve query history across cases so later cases can rely on earlier fetches.",
            "It lets the test run async query functions as sync callbacks during the first render.",
            "It lets the test skip query loading states by turning pending requests into cached success results.",
            "It helps isolate cached results and query defaults from earlier cases in the same test suite."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-usequery-l2-s2-q17",
        "topicId": "tq-usequery",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst stampOptions = { queryKey: [\"stamp\"], staleTime: Infinity, queryFn: async () => {\n  console.log(\"stamp\");\n  await new Promise(r => setTimeout(r, 80));\n  return \"Oak\";\n} };\nfunction Stamp({ id }) {\n  const stamp = useQuery(stampOptions);\n  return <p id={id}>{stamp.data === undefined ? \"undefined/Loading\" : stamp.data + \"/Ready\"}</p>;\n}\nfunction Album() {\n  const [second, setSecond] = useState(false);\n  return <><Stamp id=\"first\" /><button onClick={() => setSecond(true)}>Compare</button>{second && <Stamp id=\"second\" />}</>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Album /></QueryClientProvider>;\n}",
        "check": "(async () => { const first = text(\"#first\"); await wait(140); const loaded = text(\"#first\"); await click(\"Compare\"); return first + \" > \" + loaded + \" > \" + text(\"#second\") + \"; reads=\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Record the first paragraph on mount and after 140 ms. Click Compare and record the second paragraph before waiting. Give the three texts separated by > with spaces, followed by ; reads=N.",
          "accepted": [
            "undefined/Loading > Oak/Ready > Oak/Ready; reads=1"
          ]
        },
        "partB": {
          "ask": "What does `enabled: false` let a `useQuery` observer do?",
          "options": [
            "It subscribes to component state while treating query cache updates as form changes.",
            "It subscribes to shared mutation results while treating the query function as a success callback.",
            "It subscribes to cached query state while deferring the usual automatic fetching behavior.",
            "It subscribes to browser storage while treating query keys as saved local storage entries."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-cache-updates-l2-s2-q18",
        "topicId": "tq-cache-updates",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from \"@tanstack/react-query\";\nasync function readMenu() {\n  console.log(\"menu\");\n  await new Promise(r => setTimeout(r, 80));\n  return \"Server\";\n}\nfunction Menu() {\n  const menu = useQuery({ queryKey: [\"menu\"], queryFn: readMenu, staleTime: Infinity });\n  return <p>{menu.data ?? \"Loading\"}</p>;\n}\nfunction Cafe() {\n  const cache = useQueryClient();\n  const [mounted, setMounted] = useState(false);\n  function seed() {\n    cache.setQueryData([\"menu\"], \"Seeded\");\n    cache.setQueryData([\"menu\"], () => undefined);\n  }\n  return <><button onClick={seed}>Seed</button><button onClick={() => setMounted(true)}>Menu</button>{mounted && <Menu />}</>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Cafe /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Seed\"); await click(\"Menu\"); const first = text(\"p\"); await wait(140); return first + \" > \" + text(\"p\") + \"; reads=\" + (logs() ? logs().split(\",\").length : 0); })()",
        "partA": {
          "ask": "Click Seed before Menu is mounted, then click Menu. Record the paragraph before waiting and after 140 ms. Give the texts separated by > with spaces, followed by ; reads=N.",
          "accepted": [
            "Seeded > Seeded; reads=0"
          ]
        },
        "partB": {
          "ask": "How does `setQueriesData` differ from `setQueryData`?",
          "options": [
            "`setQueriesData` creates a group of missing query entries based on matching key prefixes.",
            "`setQueriesData` updates a group of existing query entries selected by query filters.",
            "`setQueriesData` runs a group of query functions to refresh matching cached entries.",
            "`setQueriesData` removes a group of inactive query entries selected by query filters."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-server-vs-client-l2-s3-q01",
        "topicId": "tq-server-vs-client",
        "set": 3,
        "environment": "react",
        "code": "import { useState, useEffect } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nfunction Recipe() {\n  const [scoops, setScoops] = useState(0);\n  const [flavor, setFlavor] = useState(\"none\");\n  const [choice, setChoice] = useState(\"old\");\n  const recipe = useQuery({ queryKey: [\"recipe\"], staleTime: Infinity,\n    queryFn: () => new Promise(r => setTimeout(() => r(\"soup\"), 20)) });\n  useEffect(() => {\n    new Promise(r => setTimeout(() => r(choice), choice === \"old\" ? 100 : 20)).then(setFlavor);\n  }, [choice]);\n  return <><button onClick={() => setScoops(scoops + 1)}>Scoop</button>\n    <button onClick={() => setChoice(\"new\")}>Choose</button>\n    <p>{scoops}/{recipe.data ?? \"empty\"}/{flavor}</p></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  const [visible, setVisible] = useState(true);\n  return <QueryClientProvider client={client}><button onClick={() => setVisible(!visible)}>Toggle</button>{visible && <Recipe />}</QueryClientProvider>;\n}",
        "check": "(async () => { await wait(40); await click(\"Choose\"); await wait(160); const a = text(\"p\"); await click(\"Scoop\"); await click(\"Toggle\"); await click(\"Toggle\"); return a + \" -> \" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 40 ms, click `Choose`, wait 160 ms, and record the paragraph. Click `Scoop`, then `Toggle` twice without waiting. What are the two paragraph texts, joined by \" -> \"?",
          "accepted": [
            "0/soup/old -> 0/soup/none"
          ]
        },
        "partB": {
          "ask": "Which description fits ownership of server state in this example?",
          "options": [
            "The component owns remote freshness through its local `useState` values.",
            "The effect owns cached snapshots through its dependency array entries.",
            "The cache owns remote snapshots and tracks their freshness separately.",
            "The provider owns local counters through its query default settings."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-queryclient-provider-l2-s3-q02",
        "topicId": "tq-queryclient-provider",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nfunction Board() {\n  const ticket = useQuery({ queryKey: [\"ticket\"], queryFn: () => {\n    console.log(\"read\");\n    return new Promise((r, reject) => setTimeout(() => reject(new Error(\"closed\")), 20));\n  }});\n  return <p>{ticket.status}/{ticket.error?.message ?? \"waiting\"}</p>;\n}\nexport default function App() {\n  const [revision, setRevision] = useState(0);\n  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });\n  return <><button onClick={() => setRevision(revision + 1)}>Rebuild</button>\n    <QueryClientProvider client={client}><Board key={revision} /></QueryClientProvider></>;\n}",
        "check": "(async () => { await wait(80); await click(\"Rebuild\"); await wait(80); return logs().split(\",\").length + \"/\" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 80 ms, click `Rebuild`, then wait 80 ms. Give the number of logged requests and the paragraph as \"count/status/message\".",
          "accepted": [
            "2/error/closed"
          ]
        },
        "partB": {
          "ask": "Why is a stable `QueryClient` useful across parent renders?",
          "options": [
            "It carries query records and defaults across the parent renders.",
            "It copies component state into fresh query records during renders.",
            "It connects query records to the counter value during renders.",
            "It stores rendered elements as query records between parent renders."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-usequery-l2-s3-q03",
        "topicId": "tq-usequery",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nlet chapterReads = 0;\nfunction Reader() {\n  const chapter = useQuery({ queryKey: [\"chapter\"], queryFn: () => {\n    const version = ++chapterReads;\n    return new Promise(r => setTimeout(() => r(\"draft\" + version), 100));\n  }});\n  return <><p>{String(chapter.data)}/{chapter.status}/{String(chapter.isFetching)}</p>\n    <button onClick={() => chapter.refetch()}>Refresh</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Reader /></QueryClientProvider>;\n}",
        "check": "(async () => { const a = text(\"p\"); await wait(160); await click(\"Refresh\"); await wait(40); return a + \" -> \" + text(\"p\"); })()",
        "partA": {
          "ask": "Record the paragraph on mount, wait 160 ms, then click `Refresh`, wait 40 ms, and record it again. Join the texts with \" -> \".",
          "accepted": [
            "undefined/pending/true -> draft1/success/true"
          ]
        },
        "partB": {
          "ask": "What does `fetchStatus` describe for a query?",
          "options": [
            "It describes whether the cached result passed schema validation.",
            "It describes whether the cached result contains a selected value.",
            "It describes whether the observer has mounted a result view.",
            "It describes whether fetching is running, paused, or idle."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-query-keys-l2-s3-q04",
        "topicId": "tq-query-keys",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nfunction fetchPage(label) {\n  console.log(label);\n  return new Promise(r => setTimeout(() => r(label), 20));\n}\nfunction TaskPages() {\n  const [page, setPage] = useState(1);\n  useQuery({ queryKey: [\"todos\"], staleTime: Infinity, queryFn: () => fetchPage(\"summary\") });\n  const tasks = useQuery({ queryKey: [\"todos\", page], staleTime: Infinity, queryFn: () => fetchPage(\"page\" + page) });\n  return <><button onClick={() => setPage(page + 1)}>Next</button><p>{tasks.data ?? \"loading\"}</p></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><TaskPages /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Next\"); await wait(80); await click(\"Next\"); await wait(80); return logs().split(\",\").length + \"/\" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 80 ms, click `Next`, wait 80 ms, click `Next` again, and wait 80 ms. Give the total logged request count and paragraph as \"count/text\".",
          "accepted": [
            "4/page3"
          ]
        },
        "partB": {
          "ask": "How does object property order affect hashing within a query key?",
          "options": [
            "Reordered object properties create separate records when the values match.",
            "Reordered object properties preserve the query hash when their values match.",
            "Reordered object properties select records through their original insertion positions.",
            "Reordered object properties require a key factory to match cache records."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step how the cache entries and the two `Next` clicks produce the final result.",
          "keyPoints": [
            "`[\"todos\"]` and `[\"todos\", 1]` identify distinct entries.",
            "The first mount starts two requests.",
            "Changing `page` to 2 and then 3 starts two more requests.",
            "The final `tasks.data` is `page3`."
          ],
          "modelAnswer": "The initial mount creates separate cache entries for `[\"todos\"]` and `[\"todos\", 1]`, so two requests run. The first `Next` click changes `page` to 2 and starts a request for that key. The second click changes it to 3 and starts another request. After the waits, four requests have run and `tasks.data` displays page3."
        }
      },
      {
        "id": "tq-stale-gc-l2-s3-q05",
        "topicId": "tq-stale-gc",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nfunction Plant() {\n  const plant = useQuery({ queryKey: [\"fern\"], staleTime: 100, gcTime: 100,\n    queryFn: () => new Promise(r => setTimeout(() => r(\"watered\"), 20)) });\n  return <p>{plant.data ?? \"empty\"}/{String(plant.isStale)}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  const [shown, setShown] = useState(true);\n  return <QueryClientProvider client={client}><button onClick={() => setShown(!shown)}>Toggle</button>{shown && <Plant />}</QueryClientProvider>;\n}",
        "check": "(async () => { await wait(60); const a = text(\"p\"); await wait(160); const b = text(\"p\"); await click(\"Toggle\"); await wait(160); await click(\"Toggle\"); return a + \" -> \" + b + \" -> \" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 60 ms and record the paragraph, wait another 160 ms and record it, then click `Toggle`, wait 160 ms, and click `Toggle` again. Record the paragraph without another wait. Join the three texts with \" -> \".",
          "accepted": [
            "watered/false -> watered/true -> empty/true"
          ]
        },
        "partB": {
          "ask": "How does `staleTime: Infinity` relate to explicit invalidation?",
          "options": [
            "Explicit invalidation changes such a query into a disabled observer.",
            "Explicit invalidation removes such a query before its next mount.",
            "Explicit invalidation converts such a query into a fresh initial value.",
            "Explicit invalidation can mark such a query stale and schedule a refetch."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-refetching-l2-s3-q06",
        "topicId": "tq-refetching",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nfunction Departures() {\n  const station = useQuery({ queryKey: [\"station\"], refetchInterval: 100, refetchIntervalInBackground: true,\n    queryFn: () => { console.log(\"station\"); return new Promise(r => setTimeout(() => r(\"east\"), 10)); } });\n  const train = useQuery({ queryKey: [\"train\", station.data], enabled: !!station.data,\n    queryFn: () => new Promise(r => setTimeout(() => r(\"ready\"), 20)) });\n  return <p>{station.data ?? \"waiting\"}/{train.data ?? \"waiting\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Departures /></QueryClientProvider>;\n}",
        "check": "(async () => { const a = text(\"p\"); await wait(80); await wait(60); const b = text(\"p\"); await wait(140); return a + \" -> \" + b + \"; \" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Record the paragraph on mount. Wait 80 ms, then another 60 ms, and record it again. Wait another 140 ms (about 280 ms total) and count logged station requests. Answer \"first -> second; count\".",
          "accepted": [
            "waiting/waiting -> east/ready; 3"
          ]
        },
        "partB": {
          "ask": "How does `refetchInterval` relate to freshness?",
          "options": [
            "Its schedule can poll while the cached result remains fresh.",
            "Its schedule uses the remaining `staleTime` as the polling delay.",
            "Its schedule uses the inactive `gcTime` as the polling delay.",
            "Its schedule can replace the key used to store cached results."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-loading-error-states-l2-s3-q07",
        "topicId": "tq-loading-error-states",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nlet parcelAttempts = 0;\nfunction Parcels() {\n  const parcel = useQuery({ queryKey: [\"parcel\"], retry: 1, retryDelay: 20, queryFn: () => {\n    const attempt = ++parcelAttempts; console.log(\"attempt\");\n    return new Promise((r, reject) => setTimeout(() => attempt === 1 ? reject(new Error(\"busy\")) : r(\"arrived\"), 20));\n  }});\n  const label = useQuery({ queryKey: [\"label\"], enabled: false,\n    queryFn: () => new Promise(r => setTimeout(() => r(\"printed\"), 20)) });\n  return <p>{parcel.data ?? parcel.status}/{String(label.isLoading)}/{label.status}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Parcels /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(160); return logs().split(\",\").length + \"/\" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 160 ms. Give the logged attempt count followed by the paragraph, separated by \"/\".",
          "accepted": [
            "2/arrived/false/pending"
          ]
        },
        "partB": {
          "ask": "What role does `failureReason` have while query retries remain?",
          "options": [
            "It contains the delay selected for the next retry attempt.",
            "It contains the old cached result retained during retry attempts.",
            "It exposes the most recent error during the ongoing retry process.",
            "It contains the key assigned to the next retry attempt."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-usemutation-l2-s3-q08",
        "topicId": "tq-usemutation",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useMutation } from \"@tanstack/react-query\";\nfunction Reservation() {\n  const [notice, setNotice] = useState(\"idle\");\n  const booking = useMutation({ mutationFn: () => {\n    console.log(\"write\");\n    return new Promise((r, reject) => setTimeout(() => reject(new Error(\"full\")), 100));\n  }});\n  async function reserve() {\n    try { await booking.mutateAsync(); setNotice(\"booked\"); }\n    catch { setNotice(\"caught\"); }\n  }\n  return <><button disabled={booking.isPending} onClick={reserve}>Reserve</button><p>{notice}/{booking.status}</p></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Reservation /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Reserve\"); await wait(40); await click(\"Reserve\"); await wait(160); return text(\"p\") + \"/\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Click `Reserve`, wait 40 ms, click `Reserve` again, then wait 160 ms. Give the paragraph followed by the logged write count, separated by \"/\".",
          "accepted": [
            "caught/error/1"
          ]
        },
        "partB": {
          "ask": "How do query and mutation retry defaults differ in a browser?",
          "options": [
            "Failed queries and mutations use three retries under their default settings.",
            "Failed queries retry three times; mutations default to zero retries.",
            "Failed queries and mutations use zero retries under their default settings.",
            "Failed mutations retry three times; queries default to zero retry attempts."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step how `isPending` and the `try`/`catch` control this pair of clicks.",
          "keyPoints": [
            "The first `Reserve` click starts one mutation.",
            "`isPending` disables the button before the next click.",
            "The rejection from `mutateAsync` reaches `catch`.",
            "The final status is error and `notice` is caught."
          ],
          "modelAnswer": "The first `Reserve` click starts a mutation and makes `isPending` true. The disabled button prevents the second click from starting another write. When the timer rejects the promise returned by `mutateAsync`, the handler enters `catch` and sets `notice` to caught. The mutation finishes with an error status and one logged write."
        }
      },
      {
        "id": "tq-cache-updates-l2-s3-q09",
        "topicId": "tq-cache-updates",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from \"@tanstack/react-query\";\nfunction readShelf(label) { console.log(label); return new Promise(r => setTimeout(() => r(label), 20)); }\nfunction Shelves() {\n  const client = useQueryClient();\n  const shelf = useQuery({ queryKey: [\"shelves\"], queryFn: () => readShelf(\"root\") });\n  useQuery({ queryKey: [\"shelves\", 7], queryFn: () => readShelf(\"detail\") });\n  return <><button onClick={() => client.invalidateQueries({ queryKey: [\"shelves\"], exact: true })}>Exact</button>\n    <button onClick={() => client.invalidateQueries({ queryKey: [\"shelves\"] })}>Prefix</button>\n    <button onClick={() => client.setQueryData([\"shelves\"], () => undefined)}>Skip</button><p>{shelf.data ?? \"empty\"}</p></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Shelves /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Exact\"); await wait(80); await click(\"Prefix\"); await wait(80); await click(\"Skip\"); return logs() + \";\" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 80 ms, click `Exact`, wait 80 ms, click `Prefix`, wait 80 ms, and click `Skip`. Give the complete log as comma-separated words with no spaces, then \";\" and the paragraph.",
          "accepted": [
            "root,detail,root,root,detail;root"
          ]
        },
        "partB": {
          "ask": "What does the promise from `invalidateQueries` let a handler coordinate?",
          "options": [
            "The completion of the refetch work scheduled by that invalidation.",
            "The persistence of matching cache entries to browser storage.",
            "The removal of matching cache entries from observer results.",
            "The replacement of matching query keys with updated variables."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-optimistic-l2-s3-q10",
        "topicId": "tq-optimistic",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient, useMutation } from \"@tanstack/react-query\";\nfunction Profile() {\n  const client = useQueryClient();\n  const profile = useQuery({ queryKey: [\"profile\"], initialData: \"saved\", staleTime: Infinity,\n    queryFn: () => new Promise(r => setTimeout(() => r(\"remote\"), 100)) });\n  const rename = useMutation({ mutationFn: name => new Promise(r => setTimeout(() => r(name), 100)),\n    onMutate: () => client.cancelQueries({ queryKey: [\"profile\"] }) });\n  return <><button onClick={() => profile.refetch()}>Reload</button>\n    <button onClick={() => rename.mutate(\"local\")}>Rename</button>\n    <p>{rename.isPending ? rename.variables : profile.data}/{profile.data}</p></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Profile /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Reload\"); await click(\"Rename\"); await wait(40); const a = text(\"p\"); await wait(160); return a + \" -> \" + text(\"p\"); })()",
        "partA": {
          "ask": "Click `Reload`, then `Rename` without waiting. Wait 40 ms and record the paragraph, wait 160 ms, and record it again. Join the texts with \" -> \".",
          "accepted": [
            "local/saved -> saved/saved"
          ]
        },
        "partB": {
          "ask": "What purpose does a mutation key serve in an optimistic interface?",
          "options": [
            "It names the query record replaced by the mutation response.",
            "It selects the query function used to verify mutation results.",
            "It specifies the rollback value applied after mutation failure.",
            "It groups mutations for defaults and mutation state filtering."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step why `local` appears temporarily and why the pending refetch does not leave `remote` in the cache.",
          "keyPoints": [
            "`Reload` starts a background refetch with saved data retained.",
            "`onMutate` cancels that refetch and restores its prior query state.",
            "The optimistic text comes from `rename.variables` during `isPending`.",
            "No mutation callback writes a result to the query cache."
          ],
          "modelAnswer": "The `Reload` click starts a refetch while `profile.data` remains saved. The `Rename` click calls `onMutate`, which cancels the running refetch and restores its prior state. While `isPending` is true, the first part of the paragraph uses `rename.variables` to display local without writing the cache. Once the mutation succeeds, that branch stops displaying the variables, and the cached value is still saved."
        }
      },
      {
        "id": "tq-pagination-prefetch-select-l2-s3-q11",
        "topicId": "tq-pagination-prefetch-select",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, keepPreviousData } from \"@tanstack/react-query\";\nconst countSongs = songs => songs.length;\nfunction Playlist() {\n  const [page, setPage] = useState(1);\n  const songs = useQuery({ queryKey: [\"songs\", page], placeholderData: keepPreviousData, select: countSongs,\n    queryFn: () => new Promise(r => setTimeout(() => r(page === 1 ? [\"jazz\", \"folk\"] : [\"blues\"]), 100)) });\n  console.log(\"render\");\n  return <><button onClick={() => setPage(page + 1)}>Next</button><p>{songs.data ?? \"empty\"}/{String(songs.isPlaceholderData)}</p></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Playlist /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(160); const a = text(\"p\"); await click(\"Next\"); await wait(40); return a + \" -> \" + text(\"p\") + \"; \" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 160 ms and record the paragraph. Click `Next`, wait 40 ms, and record it again. Give \"first -> second; count\", where count is the total number of `render` log lines so far.",
          "accepted": [
            "2/false -> 2/true; 3"
          ]
        },
        "partB": {
          "ask": "Where is the result of `select` stored relative to the raw query result?",
          "options": [
            "The transformed value replaces the raw result in the shared cache entry.",
            "The transformed value belongs to the observer; the cache retains the raw result.",
            "The transformed value becomes the next request payload for that query key.",
            "The transformed value is stored as a new query key beside the raw result."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-typing-organising-l2-s3-q12",
        "topicId": "tq-typing-organising",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst badgeKeys = { detail: id => [\"badge\", id] };\nfunction useBadge(id) {\n  return useQuery({ queryKey: badgeKeys.detail(id), staleTime: Infinity,\n    queryFn: () => { console.log(\"badge\"); return new Promise(r => setTimeout(() => r({ title: \"helper\" }), 20)); },\n    select: badge => badge.title.toUpperCase() });\n}\nfunction Badges() {\n  const left = useBadge(4);\n  const right = useBadge(4);\n  return <p>{left.data ?? \"empty\"}/{right.data ?? \"empty\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Badges /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); return text(\"p\") + \"/\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 80 ms. Give the paragraph followed by the logged request count, separated by \"/\".",
          "accepted": [
            "HELPER/HELPER/1"
          ]
        },
        "partB": {
          "ask": "Why centralize key construction in a factory such as `badgeKeys`?",
          "options": [
            "It turns query responses into checked interface definitions at runtime.",
            "It supplies local component state to queries through the provider context.",
            "It makes query key shapes consistent across queries and cache operations.",
            "It moves transformed observer results into a separate normalized database."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-infinite-queries-l2-s3-q13",
        "topicId": "tq-infinite-queries",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useInfiniteQuery } from \"@tanstack/react-query\";\nfunction Archive() {\n  const archive = useInfiniteQuery({ queryKey: [\"archive\"], initialPageParam: 5,\n    queryFn: ({ pageParam }) => { console.log(pageParam); return new Promise(r => setTimeout(() => r({ cursor: pageParam }), 20)); },\n    getNextPageParam: last => last.cursor + 1 });\n  return <><button onClick={() => archive.fetchNextPage()}>More</button><p>{archive.data?.pages.length ?? 0}</p></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Archive /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"More\"); await wait(80); return logs() + \";\" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 80 ms, click `More` once, and wait 80 ms. Give the logged page parameters, comma-separated with no spaces, then \";\" and the paragraph page count.",
          "accepted": [
            "5,6;2"
          ]
        },
        "partB": {
          "ask": "What does returning `undefined` from `getNextPageParam` indicate?",
          "options": [
            "Cached pages should replace the page result again.",
            "The next request should reuse its previous page parameter.",
            "No further page is available via a `fetchNextPage` call.",
            "The next request should restart at `initialPageParam` again."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-error-handling-l2-s3-q14",
        "topicId": "tq-error-handling",
        "set": 3,
        "environment": "react",
        "code": "import { useState, Component } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, QueryErrorResetBoundary, MutationCache, useMutation } from \"@tanstack/react-query\";\nlet reportReads = 0;\nclass Guard extends Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  render() { return this.state.failed ? <button onClick={() => { this.props.reset(); this.setState({ failed: false }); }}>Try again</button> : this.props.children; }\n}\nfunction Report() {\n  const report = useQuery({ queryKey: [\"report\"], retry: false, throwOnError: true, queryFn: () => {\n    const attempt = ++reportReads;\n    return new Promise((r, reject) => setTimeout(() => attempt === 1 ? reject(new Error(\"offline\")) : r(\"ready\"), 20));\n  }});\n  return <p>{report.data ?? \"loading\"}</p>;\n}\nfunction Exporter() {\n  const exportJob = useMutation({ mutationFn: () => new Promise((r, reject) => setTimeout(() => reject(new Error(\"locked\")), 20)), onError: () => console.log(\"local\") });\n  return <button onClick={() => exportJob.mutate()}>Export</button>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient({ mutationCache: new MutationCache({ onError: () => console.log(\"global\") }) }));\n  return <QueryClientProvider client={client}><QueryErrorResetBoundary>{({ reset }) => <Guard reset={reset}><Report /></Guard>}</QueryErrorResetBoundary><Exporter /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Try again\"); await wait(80); await click(\"Export\"); await wait(80); return text(\"p\") + \";\" + logs(); })()",
        "partA": {
          "ask": "Wait 80 ms, click `Try again`, wait 80 ms, click `Export`, and wait 80 ms. Give the paragraph followed by \";\" and the comma-separated log lines with no spaces.",
          "accepted": [
            "ready;global,local"
          ]
        },
        "partB": {
          "ask": "What distinguishes a background refetch error from an initial query failure?",
          "options": [
            "A background error can coexist with a previously successful cached result.",
            "A background error supplies the rejected promise as the next successful result.",
            "A background error changes the query key to represent the failed result.",
            "A background error stores a mutation entry beside the previous query result."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step how the reset path restores `Report` and how the mutation error callbacks produce the log order.",
          "keyPoints": [
            "The first query attempt throws into `Guard`.",
            "`Try again` resets query error handling and the React boundary state.",
            "The remounted query succeeds on its second attempt.",
            "`MutationCache.onError` logs global before the mutation option logs local."
          ],
          "modelAnswer": "The first request fails and `throwOnError` sends the error to `Guard`. Clicking `Try again` calls the reset function from `QueryErrorResetBoundary` and clears the boundary state, allowing a new query attempt. That attempt succeeds and `Report` displays ready. The later mutation fails, so `MutationCache.onError` logs global before its own `onError` callback logs local."
        }
      },
      {
        "id": "tq-suspense-ssr-l2-s3-q15",
        "topicId": "tq-suspense-ssr",
        "set": 3,
        "environment": "react",
        "code": "import { useState, useEffect } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, dehydrate, HydrationBoundary } from \"@tanstack/react-query\";\nconst menuOptions = { queryKey: [\"menu\"], staleTime: Infinity,\n  queryFn: () => new Promise(r => setTimeout(() => r(\"noodles\"), 20)) };\nfunction Menu() {\n  const menu = useQuery(menuOptions);\n  console.log(menu.data ?? \"empty\");\n  return <p>{menu.data ?? \"loading\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  const [source] = useState(() => new QueryClient());\n  const [snapshot, setSnapshot] = useState(null);\n  useEffect(() => { source.prefetchQuery(menuOptions).then(() => setSnapshot(dehydrate(source))); }, [source]);\n  return <QueryClientProvider client={client}>{snapshot && <><span>{snapshot.queries.length}</span>\n    <HydrationBoundary state={snapshot}><Menu /></HydrationBoundary></>}</QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); return text(\"span\") + \"/\" + logs().split(\",\")[0] + \"/\" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 80 ms. Give the dehydrated query count, the first render log from `Menu`, and its current paragraph, separated by \"/\".",
          "accepted": [
            "1/noodles/noodles"
          ]
        },
        "partB": {
          "ask": "Why use separate source and browser clients in a server hydration flow?",
          "options": [
            "They encode component effects into the transferred query state.",
            "They isolate request caches while transferring serializable query state.",
            "They replace serializable query results with browser request handles.",
            "They share live observer subscriptions across the rendering environments."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-testing-l2-s3-q16",
        "topicId": "tq-testing",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nfunction Forecast() {\n  const forecast = useQuery({ queryKey: [\"forecast\"], staleTime: Infinity,\n    queryFn: () => { console.log(\"forecast\"); return new Promise(r => setTimeout(() => r(\"sunny\"), 100)); } });\n  return <p>{forecast.data ?? \"loading\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  const [shown, setShown] = useState(true);\n  return <QueryClientProvider client={client}><button onClick={() => setShown(!shown)}>Toggle</button>{shown && <Forecast />}</QueryClientProvider>;\n}",
        "check": "(async () => { const a = text(\"p\"); await wait(160); const b = text(\"p\"); await click(\"Toggle\"); await click(\"Toggle\"); return a + \" -> \" + b + \" -> \" + text(\"p\") + \"; \" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Record the paragraph on mount and after waiting 160 ms. Click `Toggle` twice and record the remounted paragraph without another wait. Give \"first -> second -> third; count\", where count is the total logged requests.",
          "accepted": [
            "loading -> sunny -> sunny; 1"
          ]
        },
        "partB": {
          "ask": "Why create a fresh `QueryClient` for independent component tests?",
          "options": [
            "To connect fake timers to query observers through their keys.",
            "To make query functions resolve before queued test assertions run.",
            "To turn async query results into plain synchronous return values.",
            "To keep cached results from one test out of another test."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-query-keys-l2-s3-q17",
        "topicId": "tq-query-keys",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nfunction readRoute(label) { console.log(label); return new Promise(r => setTimeout(() => r(label), 20)); }\nfunction Routes() {\n  const opts = (queryKey, label) => ({ queryKey, staleTime: Infinity, queryFn: () => readRoute(label) });\n  const a = useQuery(opts([\"route\", [1, 2]], \"forward\"));\n  const b = useQuery(opts([\"route\", [2, 1]], \"reverse\"));\n  const c = useQuery(opts([\"route\", undefined], \"blank\"));\n  const d = useQuery(opts([\"route\", () => 7], \"function\"));\n  return <p>{a.data ?? \"empty\"}/{b.data ?? \"empty\"}/{c.data ?? \"empty\"}/{d.data ?? \"empty\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Routes /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); return logs().split(\",\").length + \"/\" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 80 ms. Give the total logged request count, then \"/\" and the paragraph.",
          "accepted": [
            "3/forward/reverse/blank/blank"
          ]
        },
        "partB": {
          "ask": "Which design makes a query key suitable for durable cache identity?",
          "options": [
            "Use serializable values that describe the inputs affecting the result.",
            "Use callback identities so closures distinguish equivalent request inputs.",
            "Use component instances so mounts distinguish equivalent request inputs.",
            "Use observer objects so subscriptions distinguish equivalent request inputs."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-optimistic-l2-s3-q18",
        "topicId": "tq-optimistic",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from \"@tanstack/react-query\";\nfunction Draft() {\n  const client = useQueryClient();\n  const draft = useQuery({ queryKey: [\"draft\"], initialData: \"original\", staleTime: Infinity,\n    queryFn: () => { console.log(\"read\"); return new Promise(r => setTimeout(() => r(\"server\"), 20)); } });\n  const save = useMutation({ mutationFn: () => new Promise((r, reject) => setTimeout(() => reject(new Error(\"denied\")), 100)),\n    onMutate: async title => {\n      await client.cancelQueries({ queryKey: [\"draft\"] });\n      const previous = client.getQueryData([\"draft\"]);\n      client.setQueryData([\"draft\"], title);\n      return { previous };\n    },\n    onError: (error, title, context) => client.setQueryData([\"draft\"], context.previous) });\n  return <><button onClick={() => save.mutate(\"edited\")}>Save</button><p>{draft.data}</p></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Draft /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Save\"); await wait(40); const a = text(\"p\"); await wait(160); return a + \" -> \" + text(\"p\") + \"; \" + (logs() === \"\" ? 0 : logs().split(\",\").length); })()",
        "partA": {
          "ask": "Click `Save`, wait 40 ms for the optimistic paragraph, and record it. Wait 160 ms and record it again. Give \"first -> second; count\", where count is the total logged query reads.",
          "accepted": [
            "edited -> original; 0"
          ]
        },
        "partB": {
          "ask": "What is the purpose of the value returned from `onMutate`?",
          "options": [
            "It supplies the variables passed into the mutation function.",
            "It chooses the query key used to store mutation results.",
            "It can carry rollback context to later mutation callbacks.",
            "It replaces the successful value returned by the mutation function."
          ],
          "correct": 2
        }
      }
  ],
};
