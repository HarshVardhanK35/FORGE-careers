// TanStack Query, level 3 (hard, production level): 3 sets of 15 questions: find the bug, predict the result, review a flaw, design choice (one file of React code per question, with the real library; the fake requests use timers).
// Written with Codex, then checked: every hidden `check` was run on the rendered component (jsdom, React 19, TanStack Query 5, not in Strict Mode, twice on a fresh page)
// and equals one of the accepted answers; the answer options were balanced so that neither their length nor their wording gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const TANSTACK_QUERY_LEVEL_3: QuestionBank = {
  skillId: "tanstack-query",
  level: 3,
  questions: [
      {
        "id": "tq-query-keys-l3-s1-q01",
        "topicId": "tq-query-keys",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = () => new Promise(r => setTimeout(r, 20));\nfunction Locker() {\n  const [owner, setOwner] = useState(\"east\");\n  const locker = useQuery({ queryKey: [\"locker\"], staleTime: Infinity,\n    queryFn: async () => { await pause(); return owner === \"east\" ? \"Umbrella\" : \"Helmet\"; } });\n  return <><button onClick={() => setOwner(\"west\")}>West wing</button>\n    <p>{owner}: {locker.data ?? \"Waiting\"}</p></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Locker /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"West wing\"); await wait(100); return text(\"p\"); })()",
        "partA": {
          "ask": "The locker screen loads. Wait 100 ms, click West wing, then wait 100 ms. What exact text is in the paragraph?",
          "accepted": [
            "west: Umbrella"
          ]
        },
        "partB": {
          "ask": "Which repair also lets the two wings retain separate cached results?",
          "options": [
            "Pass a new function to `queryFn` after changing the wing.",
            "Set `gcTime` to zero while leaving the current key intact.",
            "Add `owner` to the array passed as the `queryKey`.",
            "Move `owner` into a ref read by the current function."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step why the paragraph still shows `Umbrella` after `owner` becomes `west`, and how adding `owner` to the key changes what Query does.",
          "keyPoints": [
            "The key `[\"locker\"]` does not change when `owner` changes, so both wings use one cache entry.",
            "`staleTime: Infinity` keeps that entry fresh, so no new request starts.",
            "The `queryFn` reads `owner`, but Query decides what to fetch from the key, not from variables inside the function.",
            "With `owner` in the key, each wing gets its own entry and `west` starts its own request."
          ],
          "modelAnswer": "The key stays `[\"locker\"]` when `owner` changes, so Query finds the same fresh cache entry and shows `Umbrella`. Because of `staleTime: Infinity` it never starts another request. The `queryFn` does read `owner`, but Query does not look inside the function to decide when to fetch. Putting `owner` in the key gives `east` and `west` separate entries, so changing to `west` starts a new request for `Helmet` and keeps `Umbrella` cached for `east`."
        }
      },
      {
        "id": "tq-usequery-l3-s1-q02",
        "topicId": "tq-usequery",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readPermit() {\n  await new Promise(r => setTimeout(r, 20));\n  const response = { ok: false, status: 403, body: { message: \"Access denied\" } };\n  return response.body;\n}\nfunction Permit() {\n  const permit = useQuery({ queryKey: [\"permit\"], queryFn: readPermit, retry: false });\n  return <p>{permit.status}: {permit.data?.message ?? \"Waiting\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Permit /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); return text(\"p\"); })()",
        "partA": {
          "ask": "A permit request receives the fake 403 response. After 100 ms, what exact status and message does the paragraph show?",
          "accepted": [
            "success: Access denied"
          ]
        },
        "partB": {
          "ask": "Which change makes this adapter suitable for an error boundary configured with `throwOnError`?",
          "options": [
            "Check `response.ok` and throw an error before returning the body.",
            "Return `response.status` beside the response body to configure error handling.",
            "Add an `onError` option to `useQuery` to convert the returned body.",
            "Set `retry` to two so the response status controls boundary handling."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-stale-gc-l3-s1-q03",
        "topicId": "tq-stale-gc",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nlet warehouse = \"4 crates\";\nfunction Stock() {\n  const stock = useQuery({ queryKey: [\"warehouse\"], staleTime: 600000,\n    queryFn: async () => { await new Promise(r => setTimeout(r, 20)); return warehouse; } });\n  return <p>{stock.data ?? \"Waiting\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  const [visible, setVisible] = useState(true);\n  return <QueryClientProvider client={client}>\n    <button onClick={() => setVisible(v => !v)}>Toggle stock</button>\n    <button onClick={() => { warehouse = \"9 crates\"; }}>Receive delivery</button>\n    {visible && <Stock />}\n  </QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"Toggle stock\"); await click(\"Receive delivery\"); await click(\"Toggle stock\"); await wait(100); return text(\"p\"); })()",
        "partA": {
          "ask": "Wait 100 ms. Click Toggle stock to hide the panel, Receive delivery, and Toggle stock to show it again. After another 100 ms, what exact paragraph text appears?",
          "accepted": [
            "4 crates"
          ]
        },
        "partB": {
          "ask": "Which repair keeps a shared cache while making delivery events update mounted stock views too?",
          "options": [
            "Increase the warehouse query's `gcTime` after deliveries to extend its cache lifetime.",
            "Set `refetchOnWindowFocus` to false when receiving a new warehouse stock delivery.",
            "Store the delivery timestamp in a ref beside the existing shared warehouse query.",
            "Invalidate the warehouse query key after a real delivery has changed server stock."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-cache-updates-l3-s1-q04",
        "topicId": "tq-cache-updates",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from \"@tanstack/react-query\";\nfunction Queue() {\n  const client = useQueryClient();\n  const queue = useQuery({ queryKey: [\"print-queue\"], staleTime: Infinity,\n    queryFn: async () => { await new Promise(r => setTimeout(r, 20)); return [\"Poster\"]; } });\n  function append() {\n    client.setQueryData([\"print-queue\"], old => { old.push(\"Flyer\"); return old; });\n  }\n  return <><p>{queue.data?.join(\" / \") ?? \"Waiting\"}</p>\n    <button onClick={append}>Add flyer</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Queue /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"Add flyer\"); await wait(100); return text(\"p\"); })()",
        "partA": {
          "ask": "Wait 100 ms for the print queue, click Add flyer, then wait 100 ms without other actions. What exact text remains in the paragraph?",
          "accepted": [
            "Poster"
          ]
        },
        "partB": {
          "ask": "Which replacement for the updater also preserves a previously saved array snapshot for undo?",
          "options": [
            "Append with `old.splice` and return the same array from the updater.",
            "Return `[...old, \"Flyer\"]` from the cache updater for the print queue.",
            "Push into `old` and pass that array directly into `setQueryData`.",
            "Trim the cached array before calling `setQueryData` again with `old`."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-usemutation-l3-s1-q05",
        "topicId": "tq-usemutation",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useMutation } from \"@tanstack/react-query\";\nlet bookings = [\"Morning\"];\nconst delay = () => new Promise(r => setTimeout(r, 20));\nfunction Desk() {\n  const roster = useQuery({ queryKey: [\"bookings\"], staleTime: Infinity,\n    queryFn: async () => { await delay(); return [...bookings]; } });\n  const reserve = useMutation({ mutationFn: async () => {\n    await delay(); bookings = [...bookings, \"Evening\"]; return \"Reserved\";\n  } });\n  return <><button onClick={() => reserve.mutate()}>Reserve evening</button>\n    <p>{roster.data?.join(\" / \") ?? \"Waiting\"} | {reserve.status}</p></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Desk /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"Reserve evening\"); await wait(100); return text(\"p\"); })()",
        "partA": {
          "ask": "Wait 100 ms, click Reserve evening once, and wait 100 ms. What exact paragraph text does the booking desk display?",
          "accepted": [
            "Morning | success"
          ]
        },
        "partB": {
          "ask": "Which repair also keeps `reserve.isPending` true until a refreshed booking list has arrived?",
          "options": [
            "Await `mutateAsync` in the click handler without refreshing the booking query.",
            "Return booking invalidation from the `onSuccess` callback of the mutation.",
            "Give the mutation a `mutationKey` matching the current booking query key.",
            "Increase the booking query's `gcTime` to retain the server response longer."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-refetching-l3-s1-q06",
        "topicId": "tq-refetching",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst delay = () => new Promise(r => setTimeout(r, 20));\nfunction Dispatch() {\n  const depot = useQuery({ queryKey: [\"depot\"], staleTime: Infinity,\n    queryFn: async () => { console.log(\"depot\"); await delay(); return \"north\"; } });\n  const route = useQuery({ queryKey: [\"route\", depot.data], enabled: !!depot.data,\n    staleTime: Infinity,\n    queryFn: async () => { console.log(\"route\"); await delay(); return \"R7\"; } });\n  return <><p>{route.data ?? \"Waiting\"}</p>\n    <button disabled={!route.data} onClick={() => route.refetch()}>Reload route</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Dispatch /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await wait(100); await click(\"Reload route\"); await wait(100); return logs() + \" | \" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 100 ms twice, click Reload route, then wait 100 ms. Give the request log words separated by commas without spaces, then a space, a vertical bar, and a space and the route paragraph text.",
          "accepted": [
            "depot,route,route | R7"
          ]
        },
        "partB": {
          "ask": "For a dependent query with `enabled: false` and no cached result, which pair describes its initial state?",
          "options": [
            "Its `status` is `success` and its `fetchStatus` is `idle`.",
            "Its `status` is `pending` and its `fetchStatus` is `paused`.",
            "Its `status` is `error` and its `fetchStatus` is `fetching`.",
            "Its `status` is `pending` and its `fetchStatus` is `idle`."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-loading-error-states-l3-s1-q07",
        "topicId": "tq-loading-error-states",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nlet attempts = 0;\nasync function readExport() {\n  await new Promise(r => setTimeout(r, 20));\n  attempts += 1;\n  if (attempts < 3) throw new Error(\"Export busy\");\n  return \"Ready\";\n}\nfunction ExportPanel() {\n  const report = useQuery({ queryKey: [\"export\"], queryFn: readExport,\n    retry: 2, retryDelay: 100 });\n  return <p>{String(report.isPending)}/{String(report.isFetching)}/{String(report.isError)}: {report.data ?? \"Waiting\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><ExportPanel /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(60); const first = text(\"p\"); await wait(400); return first + \" | \" + text(\"p\"); })()",
        "partA": {
          "ask": "Read the export paragraph after 60 ms, then again after a further 400 ms. Join the two exact texts with a space, a vertical bar, and a space.",
          "accepted": [
            "true/true/false: Waiting | false/false/false: Ready"
          ]
        },
        "partB": {
          "ask": "A separate refresh fails after this screen has cached a successful result. Which field can identify that background failure?",
          "options": [
            "Use `isRefetchError` to identify a failed refresh with cached content.",
            "Use `isLoadingError` to identify a failed refresh with cached content.",
            "Use `isPending` to identify a failed refresh with cached content.",
            "Use `isPlaceholderData` to identify a failed refresh with cached content."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-pagination-prefetch-select-l3-s1-q08",
        "topicId": "tq-pagination-prefetch-select",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from \"@tanstack/react-query\";\nfunction chapterOptions(page) {\n  return { queryKey: [\"chapters\", page], staleTime: Infinity,\n    queryFn: async () => { console.log(\"chapter\"); await new Promise(r => setTimeout(r, 20));\n      return { titles: [\"Section \" + page] }; } };\n}\nfunction Reader() {\n  const client = useQueryClient();\n  const [page, setPage] = useState(1);\n  const chapter = useQuery({ ...chapterOptions(page), select: result => result.titles.join(\" / \") });\n  return <><p>{chapter.data ?? \"Waiting\"}</p>\n    <button onMouseEnter={() => client.prefetchQuery(chapterOptions(page + 1))}\n      onClick={() => setPage(p => p + 1)}>Next</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Reader /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await hover(\"Next\"); await wait(100); await click(\"Next\"); await wait(100); await click(\"Next\"); await wait(100); return logs().split(\",\").length + \" | \" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 100 ms, hover Next, wait 100 ms, click Next, wait 100 ms, click Next again without another hover, and wait 100 ms. Give the request count, then a space, a vertical bar, and a space and the paragraph text.",
          "accepted": [
            "3 | Section 3"
          ]
        },
        "partB": {
          "ask": "If a sidebar reads the same chapter key without `select`, which value shape is available to it?",
          "options": [
            "It receives the title string because `select` updates shared storage.",
            "It receives an array because `select` unwraps nested fields for storage.",
            "It receives the original object because `select` shapes observer output.",
            "It receives a promise because `select` defers storage until rendering."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-suspense-ssr-l3-s1-q09",
        "topicId": "tq-suspense-ssr",
        "set": 1,
        "environment": "react",
        "code": "import { Suspense, useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useSuspenseQuery } from \"@tanstack/react-query\";\nfunction panelOptions(name) {\n  return { queryKey: [\"monitor\", name], staleTime: Infinity,\n    queryFn: async () => { console.log(name + \"-start\");\n      await new Promise(r => setTimeout(r, 20)); console.log(name + \"-end\"); return name; } };\n}\nfunction Combined() {\n  const heat = useSuspenseQuery(panelOptions(\"heat\"));\n  const power = useSuspenseQuery(panelOptions(\"power\"));\n  return <p>{heat.data}/{power.data}</p>;\n}\nfunction Single({ name }) {\n  const sensor = useSuspenseQuery(panelOptions(name));\n  return <p>{sensor.data}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  const [split, setSplit] = useState(false);\n  return <QueryClientProvider client={client}>\n    <button onClick={() => setSplit(true)}>Split panels</button>\n    {split ? <><Suspense fallback={<p>Wind pending</p>}><Single name=\"wind\" /></Suspense>\n      <Suspense fallback={<p>Rain pending</p>}><Single name=\"rain\" /></Suspense></>\n      : <Suspense fallback={<p>Monitor pending</p>}><Combined /></Suspense>}\n  </QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await wait(100); await wait(100); await wait(100); await click(\"Split panels\"); await wait(100); await wait(100); await wait(100); await wait(100); return logs(); })()",
        "partA": {
          "ask": "Wait 100 ms four times, click Split panels, then wait 100 ms four more times. What is the exact order of request start and end log words? Use commas without spaces.",
          "accepted": [
            "heat-start,heat-end,power-start,power-end,wind-start,rain-start,wind-end,rain-end"
          ]
        },
        "partB": {
          "ask": "For a server-rendered version, what is the purpose of passing dehydrated query state to a client `HydrationBoundary`?",
          "options": [
            "It moves the server query functions into the client component bundle.",
            "It restores server query results into the client cache for rendering.",
            "It persists server cache entries across unrelated users on the host.",
            "It turns server query keys into client mutation identifiers for reuse."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step why `Combined` and the split panels start requests differently. Then describe one way to avoid the first arrangement's waterfall.",
          "keyPoints": [
            "The first unresolved `useSuspenseQuery` suspends `Combined`.",
            "`power` is reached on a later render after `heat` resolves.",
            "Separate sibling boundaries let `wind` and `rain` start independently.",
            "`useSuspenseQueries` or prefetching can start independent work together."
          ],
          "modelAnswer": "The first unresolved `useSuspenseQuery` suspends `Combined` before its second hook is reached. Once `heat` resolves, a render reaches `power` and starts that request. The split panels have separate boundaries, so rendering can start `wind` and `rain` before either finishes. For independent queries in one component, use `useSuspenseQueries` or prefetch the results before rendering."
        }
      },
      {
        "id": "tq-typing-organising-l3-s1-q10",
        "topicId": "tq-typing-organising",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from \"@tanstack/react-query\";\nconst recipeKey = cuisine => [\"recipes\", { cuisine }];\nasync function readRecipes() {\n  console.log(\"recipes\"); await new Promise(r => setTimeout(r, 20)); return [\"Stew\"];\n}\nfunction useRecipes(cuisine) {\n  return useQuery({ queryKey: [\"recipes\", cuisine], queryFn: readRecipes, staleTime: Infinity });\n}\nfunction RecipeList() {\n  const recipes = useRecipes(\"winter\");\n  return <p>{recipes.data?.join(\" / \") ?? \"Waiting\"}</p>;\n}\nfunction Cookbook() {\n  const client = useQueryClient();\n  const [open, setOpen] = useState(false);\n  return <><button onMouseEnter={() => client.prefetchQuery({ queryKey: recipeKey(\"winter\"),\n    queryFn: readRecipes, staleTime: Infinity })} onClick={() => setOpen(true)}>Open recipes</button>\n    {open && <RecipeList />}</>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Cookbook /></QueryClientProvider>;\n}",
        "check": "(async () => { await hover(\"Open recipes\"); await wait(100); await click(\"Open recipes\"); await wait(100); return logs().split(\",\").length; })()",
        "partA": {
          "ask": "Hover Open recipes, wait 100 ms, click Open recipes, then wait 100 ms. How many calls to `readRecipes` ran? Answer with a number.",
          "accepted": [
            "2",
            "2 requests"
          ]
        },
        "partB": {
          "ask": "In a typed rewrite, which shared abstraction reduces drift between prefetching and a custom query hook?",
          "options": [
            "A `queryOptions` factory shared by the hook and prefetch call.",
            "A context boolean that records whether recipe prefetching has completed.",
            "A `useMutation` wrapper that returns the fetched recipe query response.",
            "A type assertion casting recipe key arrays into a common type."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-error-handling-l3-s1-q11",
        "topicId": "tq-error-handling",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, QueryCache, useQuery } from \"@tanstack/react-query\";\nfunction Audit() {\n  const audit = useQuery({ queryKey: [\"audit\"], retry: false,\n    queryFn: async () => { await new Promise(r => setTimeout(r, 20)); throw new Error(\"Audit offline\"); } });\n  return <p>{audit.isPending ? \"Waiting\" : audit.isError ? \"Audit failed\" : \"Entries: \" + audit.data.length}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => {\n    const cache = new QueryCache({ onError: (error, query) => {\n      clientRef.setQueryData(query.queryKey, []);\n    } });\n    const clientRef = new QueryClient({ queryCache: cache });\n    return clientRef;\n  });\n  return <QueryClientProvider client={client}><Audit /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); return text(\"p\"); })()",
        "partA": {
          "ask": "The audit service fails and the global callback runs. After 100 ms, what exact text appears in the paragraph?",
          "accepted": [
            "Entries: 0"
          ]
        },
        "partB": {
          "ask": "After removing the fallback cache write, which configuration sends an unhandled query failure to a React error boundary?",
          "options": [
            "Return the query error from the global callback and enable `suspense`.",
            "Set `retry` to zero and return the received error from the query function.",
            "Set `throwOnError: true` and wrap the query view in a UI error boundary.",
            "Add a query-level `onError` callback that returns a cached empty array."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-queryclient-provider-l3-s1-q12",
        "topicId": "tq-queryclient-provider",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nfunction Jobs() {\n  const jobs = useQuery({ queryKey: [\"jobs\"], staleTime: Infinity,\n    queryFn: async () => { console.log(\"jobs\"); await new Promise(r => setTimeout(r, 20)); return \"Assembler\"; } });\n  return <p>{jobs.data ?? \"Waiting\"}</p>;\n}\nfunction Workspace({ revision }) {\n  const client = new QueryClient();\n  return <QueryClientProvider client={client}><Jobs key={revision} /></QueryClientProvider>;\n}\nexport default function App() {\n  const [revision, setRevision] = useState(0);\n  return <><button onClick={() => setRevision(r => r + 1)}>Change layout</button>\n    <Workspace revision={revision} /></>;\n}",
        "check": "(async () => { await wait(100); await click(\"Change layout\"); await wait(100); return logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 100 ms, click Change layout once, then wait 100 ms. How many job requests ran? Answer with a number.",
          "accepted": [
            "2",
            "2 requests"
          ]
        },
        "partB": {
          "ask": "The layout remount is intentional. Which placement preserves the job cache across these layout changes?",
          "options": [
            "Construct a client with `useMemo` using the layout revision as dependency.",
            "Construct the client in `Jobs` and pass it to the local query hook.",
            "Increase the new workspace client's `gcTime` to retain its cached results.",
            "Keep the query client in `App` state above the keyed layout subtree."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-server-vs-client-l3-s1-q13",
        "topicId": "tq-server-vs-client",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nfunction Gallery() {\n  const [medium, setMedium] = useState(\"ink\");\n  const prints = useQuery({ queryKey: [\"prints\", medium], staleTime: Infinity,\n    queryFn: async () => { console.log(\"prints\"); await new Promise(r => setTimeout(r, 20));\n      return medium === \"ink\" ? [\"Harbor\"] : [\"Dunes\"]; } });\n  return <><button onClick={() => setMedium(\"oil\")}>Oil</button>\n    <button onClick={() => setMedium(\"ink\")}>Ink</button>\n    <p>{medium}: {prints.data?.join(\" / \") ?? \"Waiting\"}</p></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Gallery /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"Oil\"); await wait(100); await click(\"Ink\"); await wait(100); return logs().split(\",\").length + \" | \" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 100 ms, click Oil, wait 100 ms, click Ink, and wait 100 ms. Give the request count, then a space, a vertical bar, and a space and the paragraph text.",
          "accepted": [
            "2 | ink: Harbor"
          ]
        },
        "partB": {
          "ask": "Two nearby controls now need the selected medium. Which ownership plan fits this gallery?",
          "options": [
            "Lift the medium into shared React state and retain prints in the shared cache.",
            "Copy the fetched prints into Context and use effects to refresh copies.",
            "Store the medium as query data and duplicate the prints in local state.",
            "Put the fetched prints in a ref and put the medium in mutation state."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain when a Redux Toolkit store or Context would be better for client state than local `medium` state, and when a small `useEffect` fetch might be enough.",
          "keyPoints": [
            "Lift `medium` or share it through Context when several controls need it.",
            "A Redux Toolkit store can coordinate complex client workflows.",
            "Keep remote prints in a server cache instead of copying them into client state.",
            "A small effect fetch requires explicit race, error, and cleanup handling."
          ],
          "modelAnswer": "Local `medium` state suits a filter owned by one gallery. Context can share that choice across distant controls, while a Redux Toolkit store can coordinate larger client workflows. The remote prints still benefit from a server cache; RTK Query is another server cache option. A small isolated fetch in `useEffect` can be enough when shared caching is unnecessary, provided it handles races, errors, and cleanup."
        }
      },
      {
        "id": "tq-optimistic-l3-s1-q14",
        "topicId": "tq-optimistic",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from \"@tanstack/react-query\";\nfunction Article() {\n  const client = useQueryClient();\n  const hearts = useQuery({ queryKey: [\"hearts\"], staleTime: Infinity,\n    queryFn: async () => { await new Promise(r => setTimeout(r, 20)); return 7; } });\n  const like = useMutation({\n    mutationFn: async () => { await new Promise(r => setTimeout(r, 100)); throw new Error(\"Rejected\"); },\n    onMutate: async () => {\n      await client.cancelQueries({ queryKey: [\"hearts\"] });\n      const before = client.getQueryData([\"hearts\"]);\n      client.setQueryData([\"hearts\"], before + 1);\n      return { before };\n    },\n    onError: (error, variables, snapshot) => client.setQueryData([\"hearts\"], snapshot.before),\n    onSettled: () => client.invalidateQueries({ queryKey: [\"hearts\"] })\n  });\n  return <><p>{hearts.data ?? \"Waiting\"}</p>\n    <button disabled={like.isPending || hearts.isPending} onClick={() => like.mutate()}>Like</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Article /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"Like\"); await wait(40); const early = text(\"p\"); await wait(200); await wait(100); return early + \" | \" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 100 ms and click Like. Read the paragraph after 40 ms, then wait a further 200 ms and 100 ms before reading again. Join the two values with a space, a vertical bar, and a space.",
          "accepted": [
            "8 | 7"
          ]
        },
        "partB": {
          "ask": "A payment button is being added beside this low-risk like interaction. Which confirmation policy fits the two actions?",
          "options": [
            "Preview the payment balance; use the same cache rollback as likes.",
            "Queue payment confirmation locally; submit it when the view unmounts.",
            "Allow a reversible like preview; show payment success after confirmation.",
            "Treat the payment click as successful; check settlement on the next visit."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain when waiting for the server is better than this optimistic approach, using the payment action as the comparison.",
          "keyPoints": [
            "An optimistic like provides quick feedback for a reversible action.",
            "Cancel reads, save a snapshot, and restore it after failure.",
            "Reconcile server state after mutation settlement.",
            "A payment needs confirmed server success before a success message."
          ],
          "modelAnswer": "The like preview is useful because the action is low risk and reversible. This implementation cancels reads, saves a snapshot, and rolls back a rejected change before reconciling with the server. For a payment, show a pending state and wait for confirmed server success. A cache rollback cannot undo an external charge, so optimistic payment success would mislead the user."
        }
      },
      {
        "id": "tq-infinite-queries-l3-s1-q15",
        "topicId": "tq-infinite-queries",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useInfiniteQuery } from \"@tanstack/react-query\";\nfunction Trail() {\n  const trail = useInfiniteQuery({ queryKey: [\"trail\"], initialPageParam: 0,\n    queryFn: async ({ pageParam }) => {\n      await new Promise(r => setTimeout(r, 20));\n      return pageParam === 0 ? { names: [\"Pine\", \"Creek\"], next: 1 }\n        : { names: [\"Ridge\"], next: null };\n    },\n    getNextPageParam: last => last.next ?? undefined\n  });\n  return <><p>{trail.data?.pages.flatMap(page => page.names).join(\" / \") ?? \"Waiting\"}</p>\n    <button disabled={!trail.hasNextPage || trail.isFetchingNextPage}\n      onClick={() => trail.fetchNextPage()}>Load more</button>\n    <span>{trail.hasNextPage ? \"More available\" : \"End\"}</span></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Trail /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"Load more\"); await wait(100); return text(\"p\") + \" | \" + text(\"span\"); })()",
        "partA": {
          "ask": "Wait 100 ms, click Load more once, then wait 100 ms. Give the paragraph text, then a space, a vertical bar, and a space and the final status text.",
          "accepted": [
            "Pine / Creek / Ridge | End"
          ]
        },
        "partB": {
          "ask": "For a long trail directory mainly browsed forward on a phone, which approach best fits the interaction?",
          "options": [
            "Use numbered queries and append their results into a separate state list.",
            "Use an infinite query that retains page groups and follows server cursors.",
            "Use an infinite query with a distinct cache key for the current cursor.",
            "Use one large query and slice the downloaded directory when a button is pressed."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain when numbered pages would be better than Load more, and describe the v5 API for keeping the previous page visible during a page change.",
          "keyPoints": [
            "Numbered pages suit direct jumps, shared URLs, and stable page navigation.",
            "Include the page number in the numbered query key.",
            "In v5 pass `keepPreviousData` as `placeholderData`, rather than as a boolean option.",
            "Use `isPlaceholderData` to distinguish the retained view while fetching."
          ],
          "modelAnswer": "Numbered pages are better when readers need direct jumps or shareable page URLs. Put the page number in the query key so page results have separate cache entries. In v5, import `keepPreviousData` and pass it as `placeholderData` to keep the previous view visible during a change. Use `isPlaceholderData` to distinguish that temporary view from the requested page."
        }
      },
      {
        "id": "tq-usemutation-l3-s2-q01",
        "topicId": "tq-usemutation",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useMutation } from \"@tanstack/react-query\";\nfunction AddressForm() {\n  const [notice, setNotice] = useState(\"Editing\");\n  const saveAddress = useMutation({ mutationFn: async () => {\n    await new Promise(resolve => setTimeout(resolve, 100));\n    console.log(\"stored\");\n    return \"Oak Road\";\n  }});\n  async function save() {\n    await saveAddress.mutate();\n    console.log(\"continued\");\n    setNotice(\"Closed\");\n  }\n  return <><button onClick={save}>Save address</button><p>{notice}</p></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><AddressForm /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Save address\"); await wait(150); return logs(); })()",
        "partA": {
          "ask": "Click Save address, then wait 150 ms. What is the order of the console lines? Answer with words separated by commas, without spaces.",
          "accepted": [
            "continued,stored"
          ]
        },
        "partB": {
          "ask": "Which change lets the form close after a successful write while also handling a rejected write?",
          "options": [
            "Keep `mutate`, put `setNotice` after it, and catch errors around the call.",
            "Use `mutateAsync`, catch rejection, and put `setNotice` after the awaited call.",
            "Keep `mutate`, put `setNotice` in `onSettled`, and catch errors around the call.",
            "Use `mutateAsync`, put `setNotice` in `finally`, and display the caught error."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step why `continued` is logged before `stored`, and how `mutateAsync` would change the order.",
          "keyPoints": [
            "`mutate` starts the write and returns `undefined`, not a promise.",
            "`await saveAddress.mutate()` therefore does not wait for the 100 ms request.",
            "The lines after it run first, so `continued` is logged before `stored`.",
            "`mutateAsync` returns a promise that settles with the write, so awaiting it waits and a failure can be caught."
          ],
          "modelAnswer": "`mutate` begins the write but returns `undefined`, so `await` has nothing to wait for. The code after it runs at once and logs `continued`, and the notice closes before the request ends. About 100 ms later the `mutationFn` logs `stored`. With `mutateAsync` the call returns a promise, so `await` waits for the write and a failure can be caught with try and catch."
        }
      },
      {
        "id": "tq-optimistic-l3-s2-q02",
        "topicId": "tq-optimistic",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from \"@tanstack/react-query\";\nfunction RecipeShelf() {\n  const shelfClient = useQueryClient();\n  const recipes = useQuery({ queryKey: [\"recipes\"], initialData: [\"Soup\"], staleTime: Infinity,\n    queryFn: async () => {\n      await new Promise(resolve => setTimeout(resolve, 100));\n      return [\"Soup\"];\n    }\n  });\n  const addRecipe = useMutation({\n    mutationFn: async () => { await new Promise(resolve => setTimeout(resolve, 100)); return \"Pie\"; },\n    onMutate: () => {\n      const before = shelfClient.getQueryData([\"recipes\"]);\n      shelfClient.setQueryData([\"recipes\"], [...before, \"Pie\"]);\n      return before;\n    },\n    onError: (_error, _recipe, before) => shelfClient.setQueryData([\"recipes\"], before)\n  });\n  return <><button onClick={() => recipes.refetch()}>Sync shelf</button>\n    <button onClick={() => addRecipe.mutate()}>Add pie</button><p>{recipes.data.join(\",\")}</p></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><RecipeShelf /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Sync shelf\"); await click(\"Add pie\"); await wait(150); return text(\"p\"); })()",
        "partA": {
          "ask": "Click Sync shelf and then Add pie without waiting between them. Wait 150 ms. What exact text does the recipe paragraph show?",
          "accepted": [
            "Soup"
          ]
        },
        "partB": {
          "ask": "Which change makes the optimistic write safe from an already running shelf read?",
          "options": [
            "Snapshot the cache, append the recipe, and raise the query retry count.",
            "Append the recipe, shorten `gcTime`, and keep the snapshot for rollback.",
            "Move the append into `onError` and restore the snapshot in `onSuccess`.",
            "Await `cancelQueries` before taking the snapshot and appending the recipe."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step why the paragraph ends as `Soup` and what awaiting `cancelQueries` in `onMutate` would change.",
          "keyPoints": [
            "Sync shelf starts a read that is still running when Add pie is clicked.",
            "`onMutate` writes `Soup,Pie` into the cache, but the earlier read is still pending.",
            "When that read finishes it writes its older result `Soup` into the cache and replaces the temporary pie.",
            "Awaiting `cancelQueries` in `onMutate` stops the running read, so the temporary item stays until the mutation settles."
          ],
          "modelAnswer": "Clicking Sync shelf starts a read of the cache entry that returns `Soup`. Clicking Add pie then writes `Soup,Pie` into the cache, but the earlier read is still running. When it finishes it stores its older result and replaces the temporary pie, and the mutation succeeds without anything restoring it, so the page ends on `Soup`. Calling `await shelfClient.cancelQueries` in `onMutate` before the snapshot stops that read, so the optimistic item stays on screen."
        }
      },
      {
        "id": "tq-queryclient-provider-l3-s2-q03",
        "topicId": "tq-queryclient-provider",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nfunction DispatchPanel() {\n  const routes = useQuery({ queryKey: [\"dispatchRoutes\"], staleTime: Infinity,\n    queryFn: async () => {\n      console.log(\"route-read\");\n      await new Promise(resolve => setTimeout(resolve, 20));\n      return \"North\";\n    }\n  });\n  return <p>{routes.data ?? \"Loading routes\"}</p>;\n}\nexport default function App() {\n  const [panelVersion, setPanelVersion] = useState(0);\n  const client = new QueryClient();\n  return <QueryClientProvider client={client}>\n    <button onClick={() => setPanelVersion(version => version + 1)}>Reopen panel</button>\n    <DispatchPanel key={panelVersion} />\n  </QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"Reopen panel\"); await wait(100); await click(\"Reopen panel\"); await wait(100); return logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 100 ms, click Reopen panel, wait 100 ms, click Reopen panel again, and wait 100 ms. How many route requests ran, including the first mount? Answer with a number. Reopening deliberately remounts `DispatchPanel`.",
          "accepted": [
            "3",
            "3 requests"
          ]
        },
        "partB": {
          "ask": "Which change preserves the cache across reopening the dispatch panel?",
          "options": [
            "Create `client` with lazy `useState` inside `App`.",
            "Give `DispatchPanel` a longer `gcTime` in its query.",
            "Move `staleTime` into the provider client defaults.",
            "Use a shared constant for the `dispatchRoutes` key."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-refetching-l3-s2-q04",
        "topicId": "tq-refetching",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nfunction LockerCard() {\n  const [lockerId, setLockerId] = useState(null);\n  const locker = useQuery({\n    queryKey: [\"locker\", lockerId], enabled: !!lockerId,\n    queryFn: async () => {\n      console.log(\"locker-read\");\n      await new Promise(resolve => setTimeout(resolve, 20));\n      return \"Ground floor\";\n    }\n  });\n  return <><button onClick={() => setLockerId(0)}>Ground locker</button>\n    <p>{locker.data ?? \"Waiting\"} / {locker.fetchStatus}</p></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><LockerCard /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Ground locker\"); await wait(100); return text(\"p\"); })()",
        "partA": {
          "ask": "Locker number zero is valid. Click Ground locker and wait 100 ms. What exact text is in the paragraph?",
          "accepted": [
            "Waiting / idle"
          ]
        },
        "partB": {
          "ask": "Which condition lets this dependent lookup run for valid locker identifiers?",
          "options": [
            "Use `enabled: lockerId > 0` after the user picks a locker.",
            "Use `enabled: Boolean(lockerId)` when the selection changes.",
            "Use `enabled: lockerId !== null` for the current selection.",
            "Use `enabled: lockerId === null` before the selection exists."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-cache-updates-l3-s2-q05",
        "topicId": "tq-cache-updates",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from \"@tanstack/react-query\";\nlet stockCount = 2;\nfunction StockDesk() {\n  const stockClient = useQueryClient();\n  const stock = useQuery({ queryKey: [\"stock\"], initialData: 2, staleTime: Infinity,\n    queryFn: async () => {\n      await new Promise(resolve => setTimeout(resolve, 100));\n      return stockCount;\n    }\n  });\n  const receiveStock = useMutation({\n    mutationFn: async () => { await new Promise(resolve => setTimeout(resolve, 20)); stockCount = 3; return 3; },\n    onSuccess: () => { stockClient.invalidateQueries({ queryKey: [\"stock\"] }); }\n  });\n  return <><button onClick={() => receiveStock.mutate()} disabled={receiveStock.isPending}>\n    {receiveStock.isPending ? \"Receiving\" : \"Receive\"}</button>\n    <p>{receiveStock.status} / {stock.data}</p></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><StockDesk /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Receive\"); await wait(70); return text(\"p\"); })()",
        "partA": {
          "ask": "Click Receive and wait 70 ms. What exact text does the stock paragraph show at that moment?",
          "accepted": [
            "success / 2"
          ]
        },
        "partB": {
          "ask": "The receiving action must stay pending until the stock refresh finishes. Which change meets that requirement?",
          "options": [
            "Return the `invalidateQueries` promise from the mutation `onSuccess` handler.",
            "Move the `invalidateQueries` call into the mutation `onSettled` handler.",
            "Increase the stock query `staleTime` while leaving the mutation handler intact.",
            "Read the stock query `isPending` flag when disabling the receiving button."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-query-keys-l3-s2-q06",
        "topicId": "tq-query-keys",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readFare() {\n  console.log(\"fare-read\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Economy\";\n}\nfunction FareTile({ fareKey }) {\n  const fare = useQuery({ queryKey: fareKey, queryFn: readFare, staleTime: Infinity });\n  return <p>{fare.data ?? \"Loading fare\"}</p>;\n}\nfunction FareWall() {\n  return <><FareTile fareKey={[\"fare\", { zone: 4, cabin: \"E\" }]} />\n    <FareTile fareKey={[\"fare\", { cabin: \"E\", zone: 4 }]} />\n    <FareTile fareKey={[\"fare\", 4, \"E\"]} /><FareTile fareKey={[\"fare\", \"E\", 4]} />\n    <FareTile fareKey={[\"fare\", \"4\", \"E\"]} /></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><FareWall /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); return logs().split(\",\").length; })()",
        "partA": {
          "ask": "The five fare tiles mount together. After 100 ms, how many fare requests have started? Answer with a number.",
          "accepted": [
            "4",
            "4 requests"
          ]
        },
        "partB": {
          "ask": "A fare request later gains a currency parameter. How should that parameter be represented?",
          "options": [
            "Read currency from a closure and retain the existing fare key for caching.",
            "Add currency to the mutation key that accompanies the fare query reader.",
            "Pass currency through `select` so that the request uses the selected value.",
            "Include currency in the query key and use it in the request arguments."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-stale-gc-l3-s2-q07",
        "topicId": "tq-stale-gc",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nfunction WeatherBadge() {\n  const forecast = useQuery({ queryKey: [\"harborForecast\"], staleTime: 100, gcTime: 100,\n    queryFn: async () => {\n      console.log(\"forecast-read\");\n      await new Promise(resolve => setTimeout(resolve, 20));\n      return \"Calm\";\n    }\n  });\n  return <p>{forecast.data ?? \"Loading forecast\"}</p>;\n}\nfunction HarborView() {\n  const [visible, setVisible] = useState(true);\n  return <><button onClick={() => setVisible(showing => !showing)}>Toggle forecast</button>\n    {visible && <WeatherBadge />}</>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><HarborView /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(60); await click(\"Toggle forecast\"); await click(\"Toggle forecast\"); await wait(100); await click(\"Toggle forecast\"); await wait(160); await click(\"Toggle forecast\"); await wait(100); return logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 60 ms after mounting. Hide the forecast and show it again without a wait between clicks. Wait 100 ms, hide it, wait 160 ms, show it, and wait 100 ms. How many forecast requests ran? Answer with a number.",
          "accepted": [
            "2",
            "2 requests"
          ]
        },
        "partB": {
          "ask": "With the default refetch interval setting, what does becoming stale mean for a visible query?",
          "options": [
            "It schedules removal of the visible result when the freshness timer expires.",
            "It permits refetching on configured triggers such as a later browser focus.",
            "It starts a polling cycle using the duration supplied through `staleTime`.",
            "It clears the successful status while retaining the previous result value."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-loading-error-states-l3-s2-q08",
        "topicId": "tq-loading-error-states",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nfunction SensorStrip() {\n  const reading = useQuery({ queryKey: [\"sensorReading\"], staleTime: Infinity,\n    queryFn: async () => {\n      await new Promise(resolve => setTimeout(resolve, 80));\n      return 18;\n    }\n  });\n  return <><button onClick={() => reading.refetch()}>Refresh sensor</button>\n    <p>{String(reading.isPending)}/{String(reading.isFetching)}/{String(reading.isRefetching)}</p></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><SensorStrip /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(150); const before = text(\"p\"); await click(\"Refresh sensor\"); await wait(40); const during = text(\"p\"); await wait(150); return [before, during, text(\"p\")].join(\";\"); })()",
        "partA": {
          "ask": "Wait 150 ms, record the paragraph, click Refresh sensor, wait 40 ms, and record it again. Wait another 150 ms and record it once more. What are the three texts, separated by semicolons without spaces? The flag order is `isPending`/`isFetching`/`isRefetching`.",
          "accepted": [
            "false/false/false;false/true/true;false/false/false"
          ]
        },
        "partB": {
          "ask": "How is the v5 `isLoading` flag defined for a query?",
          "options": [
            "It combines `isPending` with `isFetching` to denote an initial fetch.",
            "It combines `isSuccess` with `isFetching` to identify a cache refresh.",
            "It combines `isError` with `isFetching` to identify an active retry.",
            "It combines `isPending` with `isPaused` to identify an offline request."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-infinite-queries-l3-s2-q09",
        "topicId": "tq-infinite-queries",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useInfiniteQuery } from \"@tanstack/react-query\";\nfunction VacancyFeed() {\n  const vacancies = useInfiniteQuery({\n    queryKey: [\"vacancies\"], initialPageParam: 1,\n    queryFn: async ({ pageParam }) => {\n      await new Promise(resolve => setTimeout(resolve, 20));\n      return { titles: [pageParam === 1 ? \"Baker\" : \"Driver\"], next: pageParam === 1 ? 2 : undefined };\n    },\n    getNextPageParam: lastPage => lastPage.next\n  });\n  return <><p>{vacancies.data?.pages.length ?? 0} pages</p>\n    <button disabled={vacancies.isFetchingNextPage} onClick={() => vacancies.fetchNextPage()}>\n      {vacancies.hasNextPage ? \"More jobs\" : \"End\"}</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><VacancyFeed /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"More jobs\"); await wait(100); await click(\"End\"); await wait(100); return text(\"p\") + \" / \" + text(\"button\"); })()",
        "partA": {
          "ask": "Wait 100 ms, click More jobs, wait 100 ms, click the button now labelled End, and wait 100 ms. Give the paragraph text and button text joined by a spaced slash.",
          "accepted": [
            "2 pages / End"
          ]
        },
        "partB": {
          "ask": "A vacancy feed needs a stable row identifier across fetched pages. Which rendering approach fits the result structure?",
          "options": [
            "Map `data.pages` into rows and use `pageParams` as the vacancy identifiers.",
            "Read `data` as a flat array and use vacancy identifiers for the row keys.",
            "Flatten `data.pages` into rows and use vacancy identifiers for the row keys.",
            "Flatten `data.pageParams` into rows and use the cursor values as row keys."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-usequery-l3-s2-q10",
        "topicId": "tq-usequery",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nfunction useInvoiceSummary() {\n  const invoice = useQuery({ queryKey: [\"invoiceSummary\"], retry: false,\n    queryFn: async () => {\n      await new Promise(resolve => setTimeout(resolve, 20));\n      throw new Error(\"Invoice unavailable\");\n    }\n  });\n  return invoice.data;\n}\nfunction InvoicePanel() {\n  const summary = useInvoiceSummary();\n  return <p>{summary ? summary.total : \"Loading invoice\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><InvoicePanel /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); return text(\"p\"); })()",
        "partA": {
          "ask": "The initial invoice request fails. After 100 ms, what exact text does the paragraph show?",
          "accepted": [
            "Loading invoice"
          ]
        },
        "partB": {
          "ask": "Which hook contract supports a panel that distinguishes pending, failed, and successful invoice requests?",
          "options": [
            "Return `invoice.data ?? null`, exposing one fallback for missing results.",
            "Return the full query result, exposing its status, error, and successful value.",
            "Return the query key, letting the panel infer whether the request failed.",
            "Return `invoice.refetch`, letting the panel inspect the function for status."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-suspense-ssr-l3-s2-q11",
        "topicId": "tq-suspense-ssr",
        "set": 2,
        "environment": "react",
        "code": "import { Suspense, useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useSuspenseQuery } from \"@tanstack/react-query\";\nasync function readLedger(label) {\n  console.log(label + \"-start\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  console.log(label + \"-end\");\n  return label;\n}\nfunction LedgerRegion() {\n  const balances = useSuspenseQuery({ queryKey: [\"balances\"], queryFn: () => readLedger(\"balances\"), staleTime: Infinity });\n  const receipts = useSuspenseQuery({ queryKey: [\"receipts\"], queryFn: () => readLedger(\"receipts\"), staleTime: Infinity });\n  return <p>{balances.data} / {receipts.data}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}>\n    <Suspense fallback={<p>Opening ledger</p>}><LedgerRegion /></Suspense>\n  </QueryClientProvider>;\n}",
        "check": "(async () => { await wait(150); await wait(150); return logs(); })()",
        "partA": {
          "ask": "This client-rendered ledger has no prefetched cache. Wait 150 ms, then wait another 150 ms so suspended rendering can retry. What is the request log order? Use comma-separated words without spaces.",
          "accepted": [
            "balances-start,balances-end,receipts-start,receipts-end"
          ]
        },
        "partB": {
          "ask": "A server-rendered ledger must hand prefetched query results to the browser. Which setup supports that handoff?",
          "options": [
            "Share one server `QueryClient` across requests and serialize its observer subscriptions.",
            "Set browser `initialPageParam` from the HTML and let it restore standard query entries.",
            "Serialize the query functions into HTML and restore their closures inside the browser.",
            "Create a client per server request, dehydrate results, later hydrate the browser cache."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-pagination-prefetch-select-l3-s2-q12",
        "topicId": "tq-pagination-prefetch-select",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from \"@tanstack/react-query\";\nasync function readAlbums(page) {\n  console.log(\"album-read\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return [page === 1 ? \"Dawn\" : \"Dusk\"];\n}\nfunction AlbumBrowser() {\n  const [page, setPage] = useState(1);\n  const albumClient = useQueryClient();\n  const albums = useQuery({ queryKey: [\"albums\", page], queryFn: () => readAlbums(page),\n    staleTime: Infinity, select: names => names.join(\",\") });\n  function warmNext() {\n    albumClient.prefetchQuery({ queryKey: [\"albums\", String(page + 1)],\n      queryFn: () => readAlbums(page + 1), staleTime: Infinity });\n  }\n  return <><p>{albums.data ?? \"Loading albums\"}</p>\n    <button onMouseEnter={warmNext} onClick={() => setPage(current => current + 1)}>Next album page</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><AlbumBrowser /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await hover(\"Next album page\"); await wait(100); await click(\"Next album page\"); await wait(100); return logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 100 ms, hover Next album page, wait 100 ms for prefetching, click it, then wait 100 ms. How many album requests ran, including the initial page? Answer with a number.",
          "accepted": [
            "3",
            "3 requests"
          ]
        },
        "partB": {
          "ask": "What is the role of `select` in the album reader?",
          "options": [
            "It transforms the observer result while leaving the cached server response representation intact.",
            "It changes the request arguments before the query function starts reading the album page.",
            "It rewrites the cached server response into the selected representation for other readers.",
            "It chooses the cache key by applying the transformation to the returned album names."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-error-handling-l3-s2-q13",
        "topicId": "tq-error-handling",
        "set": 2,
        "environment": "react",
        "code": "import { Component, useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nclass RegionBoundary extends Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  render() { return this.state.failed ? <p role=\"alert\">Shipments unavailable</p> : this.props.children; }\n}\nfunction ShipmentRegion() {\n  const shipments = useQuery({ queryKey: [\"shipments\"], retry: false, throwOnError: true,\n    queryFn: async () => {\n      await new Promise(resolve => setTimeout(resolve, 20));\n      throw new Error(\"Service down\");\n    }\n  });\n  return <p>{shipments.data ?? \"Loading shipments\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}>\n    <h1>Warehouse dashboard</h1>{\" \"}<p>Capacity ready</p>{\" \"}\n    <RegionBoundary><ShipmentRegion /></RegionBoundary>\n  </QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); return text(); })()",
        "partA": {
          "ask": "Wait 100 ms after the dashboard mounts and the shipment request fails. What is the whole page text, with spaces between the displayed phrases?",
          "accepted": [
            "Warehouse dashboard Capacity ready Shipments unavailable"
          ]
        },
        "partB": {
          "ask": "For an independent dashboard region that cannot render useful content after an initial failure, which approach best fits?",
          "options": [
            "Use a global toast and keep the region pending so the dashboard remains interactive.",
            "Wrap the whole dashboard in a boundary so the region shares the page fallback.",
            "Place a boundary around the region so its fallback preserves the outer dashboard.",
            "Retry the request without a limit so the region can avoid choosing a failure view."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "When would an inline error message or a global toast be better than replacing `ShipmentRegion` with a boundary fallback? Explain the choices step by step.",
          "keyPoints": [
            "Use inline errors for local recovery controls or partial content.",
            "A failed background refresh can retain previously successful query results.",
            "Use a global toast for cross-cutting notifications rather than the region failure view.",
            "`QueryErrorResetBoundary` can coordinate query reset with boundary recovery."
          ],
          "modelAnswer": "Use an inline message when the region can still show useful content or offer a local retry control. After a failed background refresh, keep previously successful results visible and explain that they may be stale. A global toast suits a brief notification shared across the application, while the region still needs a clear failure state. For boundary-based retry, coordinate the boundary reset with `QueryErrorResetBoundary` so the query can try again."
        }
      },
      {
        "id": "tq-typing-organising-l3-s2-q14",
        "topicId": "tq-typing-organising",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, queryOptions } from \"@tanstack/react-query\";\nconst checklistKeys = { team: teamId => [\"checklist\", teamId] };\nconst checklistOptions = teamId => queryOptions({\n  queryKey: checklistKeys.team(teamId), staleTime: Infinity,\n  queryFn: async () => {\n    console.log(\"checklist-read\");\n    await new Promise(resolve => setTimeout(resolve, 20));\n    return [\"Inspect gate\", \"Lock shed\"];\n  }\n});\nfunction useChecklist(teamId) { return useQuery(checklistOptions(teamId)); }\nfunction ChecklistCount() {\n  const checklist = useChecklist(7);\n  return <p>{checklist.data?.length ?? 0} tasks</p>;\n}\nfunction ChecklistPreview() {\n  const checklist = useChecklist(7);\n  return <p>{checklist.data?.[0] ?? \"Loading checklist\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><ChecklistCount /><ChecklistPreview /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); return logs().split(\",\").length; })()",
        "partA": {
          "ask": "The count and preview mount together for team seven. After 100 ms, how many checklist requests ran? Answer with a number.",
          "accepted": [
            "1",
            "1 request"
          ]
        },
        "partB": {
          "ask": "Many screens need the same checklist contract, and route loaders need prefetching. Which organization fits?",
          "options": [
            "Store fetched checklists in component context, replacing the query contract with a shared local state.",
            "Copy query options into screens and loaders, maintaining the request contract at usage sites.",
            "Wrap the hook but write separate loader options, maintaining two versions of the request contract.",
            "Share `checklistOptions` for hooks and prefetching, keeping the request contract together."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "When would inline `useQuery` options be a better choice than `useChecklist`? Explain the tradeoff step by step, including what changes in a TypeScript application.",
          "keyPoints": [
            "Inline options suit a small feature with a single consumer.",
            "Shared options reduce drift between readers and prefetching.",
            "`queryOptions` supports inference when options are extracted in TypeScript.",
            "Shared hooks can expose observer options such as `select` when needed."
          ],
          "modelAnswer": "Use inline `useQuery` options for a small feature with one consumer and no shared prefetching needs. That keeps the request next to its rendering code without adding a wrapper. Extract shared options when multiple consumers need a consistent key and request contract. In TypeScript, `queryOptions` helps preserve inference across extraction, and a shared hook can expose options such as `select` for different views."
        }
      },
      {
        "id": "tq-testing-l3-s2-q15",
        "topicId": "tq-testing",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function productionReadPermit() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return { name: \"Standard permit\" };\n}\nfunction PermitCard({ readPermit = productionReadPermit }) {\n  const permit = useQuery({ queryKey: [\"permit\"], queryFn: readPermit });\n  if (permit.isPending) return <p>Loading permit</p>;\n  if (permit.isError) return <p>Permit unavailable</p>;\n  return <p>{permit.data.name}</p>;\n}\nasync function rejectedPermit() {\n  console.log(\"permit-attempt\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  throw new Error(\"Offline fixture\");\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false } } }));\n  return <QueryClientProvider client={client}><PermitCard readPermit={rejectedPermit} /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); return text(\"p\") + \" / \" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "This test harness supplies `rejectedPermit` to the real query hook. After 100 ms, give the paragraph text and request-attempt count, joined by a spaced slash.",
          "accepted": [
            "Permit unavailable / 1"
          ]
        },
        "partB": {
          "ask": "A component integration test should verify loading and failure behavior through Query. Which test seam fits?",
          "options": [
            "Mock `useQuery` with selected flags and render the component without exercising the cache.",
            "Replace the request function and render through Query with a fresh client for the test.",
            "Share a warm client across tests and return cached fixtures before starting the request.",
            "Replace the provider with static context and assert snapshots of the chosen query flags."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "When would mocking `useQuery` be a better choice than replacing the request function? Explain the tradeoff step by step and identify what a hook mock cannot verify.",
          "keyPoints": [
            "A hook mock can isolate a small presentation branch.",
            "Mocked hook results must match the relevant v5 result shape.",
            "Hook mocks bypass cache, observer transitions, and retry behavior.",
            "Request-level tests with fresh clients exercise the actual Query integration."
          ],
          "modelAnswer": "Mock `useQuery` when a narrow unit test needs to isolate a presentation branch with a deliberately chosen result. Supply a coherent v5 result shape so the test does not invent an impossible state. This approach cannot verify cache sharing, real observer transitions, or retry behavior. Keep request-level tests with fresh clients for those integration guarantees."
        }
      },
      {
        "id": "tq-infinite-queries-l3-s3-q01",
        "topicId": "tq-infinite-queries",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useInfiniteQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readTrail({ pageParam }) {\n  console.log(\"page\" + pageParam);\n  await pause(20);\n  return pageParam === 0 ? [\"Bridge\"] : pageParam === 1 ? [\"Summit\"] : [];\n}\nfunction Trail() {\n  const trail = useInfiniteQuery({ queryKey: [\"trail\"], queryFn: readTrail,\n    initialPageParam: 0, getNextPageParam: (_, pages) => pages.length, retry: false });\n  if (trail.isPending) return <p>Loading trail</p>;\n  return <><p>{trail.data.pages.flat().join(\"/\")}</p>\n    <button disabled={!trail.hasNextPage || trail.isFetchingNextPage}\n      onClick={() => trail.fetchNextPage()}>Load more</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Trail /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Load more\"); await wait(80); await click(\"Load more\"); await wait(80); return text(\"p\") + \";\" + logs() + \";\" + (attr(\"button\", \"disabled\") === null ? \"enabled\" : \"disabled\"); })()",
        "partA": {
          "ask": "A hiking feed has two nonempty pages. Wait 80 ms, click Load more, wait 80 ms, click Load more again, and wait 80 ms. Give the paragraph, request log, and button state as paragraph;comma-separated-log;enabled-or-disabled, without spaces.",
          "accepted": [
            "Bridge/Summit;page0,page1,page2;enabled"
          ]
        },
        "partB": {
          "ask": "Which change prevents the hiking feed from offering pages beyond the end?",
          "options": [
            "Set `initialPageParam` to the number of rows in the currently visible page.",
            "Set `gcTime` to zero when the returned page contains no trail entries.",
            "Return an absent cursor from `getNextPageParam` when the response signals the end.",
            "Use the flattened response row count as a cursor to fetch another page."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-error-handling-l3-s3-q02",
        "topicId": "tq-error-handling",
        "set": 3,
        "environment": "react",
        "code": "import { Component, useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nlet gateCalls = 0;\nasync function readGate() {\n  console.log(\"gate\");\n  await pause(20);\n  if (++gateCalls === 1) throw new Error(\"Gate unavailable\");\n  return \"Gate open\";\n}\nclass GateBoundary extends Component {\n  state = { broken: false };\n  static getDerivedStateFromError() { return { broken: true }; }\n  render() {\n    return this.state.broken ? <><p>Gate error</p><button onClick={() => this.setState({ broken: false })}>Try again</button></> : this.props.children;\n  }\n}\nfunction Gate() {\n  const gate = useQuery({ queryKey: [\"gate\"], queryFn: readGate, retry: false, throwOnError: true });\n  return <p>{gate.data ?? \"Loading gate\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><GateBoundary><Gate /></GateBoundary></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Try again\"); await wait(80); return text(\"p\") + \";\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "The access panel has a fake service that would succeed on its second request. Wait 80 ms, click Try again, then wait 80 ms. Give the paragraph and total request count, separated by a semicolon.",
          "accepted": [
            "Gate error;1"
          ]
        },
        "partB": {
          "ask": "Which change makes the access panel support retrying through its boundary?",
          "options": [
            "Use `QueryErrorResetBoundary` and call its reset function as part of resetting `GateBoundary`.",
            "Give `GateBoundary` a new key while retaining cached query errors and retry settings.",
            "Replace `throwOnError` with the removed `useQuery` error callback to reset React state.",
            "Increase `staleTime` on the failed query while retaining the existing boundary reset."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step why the page still shows `Gate error` after Try again is clicked and only one request ran.",
          "keyPoints": [
            "`throwOnError: true` makes `Gate` throw the query error during rendering, so `GateBoundary` shows its fallback.",
            "Try again only resets the state of `GateBoundary` and renders `Gate` again.",
            "The failed query still holds its error, so `Gate` throws the same error again before a new request starts.",
            "`QueryErrorResetBoundary` gives a `reset` function that clears the error state so the query can fetch again."
          ],
          "modelAnswer": "`throwOnError: true` sends the query error to `GateBoundary`, which shows `Gate error`. Try again clears only the boundary's own state and renders `Gate` again. The query still holds its error, so the component throws the same error at once and no second request starts. Wrapping the boundary in `QueryErrorResetBoundary` and calling its `reset` clears the query error, and then the query can fetch again and show `Gate open`."
        }
      },
      {
        "id": "tq-loading-error-states-l3-s3-q03",
        "topicId": "tq-loading-error-states",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nlet rosterVersion = 0;\nasync function readRoster() {\n  await pause(100);\n  return ++rosterVersion === 1 ? [\"Desk A\"] : [\"Desk A\", \"Desk B\"];\n}\nfunction Roster() {\n  const roster = useQuery({ queryKey: [\"roster\"], queryFn: readRoster, retry: false });\n  return <><button onClick={() => roster.refetch()}>Refresh roster</button>\n    {roster.isFetching ? <p>Loading roster</p> : <p>{roster.data?.join(\"/\")}</p>}</>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Roster /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(160); await click(\"Refresh roster\"); await wait(40); return text(\"p\"); })()",
        "partA": {
          "ask": "Wait 160 ms for the desk roster, click Refresh roster, then wait 40 ms while its 100 ms request is still pending. What exact paragraph text replaces the roster?",
          "accepted": [
            "Loading roster"
          ]
        },
        "partB": {
          "ask": "Which change preserves the desk roster while still communicating background activity?",
          "options": [
            "Use `isLoading` as a marker for cached rows and clear those rows on refresh.",
            "Move the loading condition to `isError` and use `isPending` for retry counts.",
            "Read `isFetching` from `QueryClientProvider` and hide cached rows during its query updates.",
            "Use `isPending` for the initial screen and `isFetching` for a small refresh indicator."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-pagination-prefetch-select-l3-s3-q04",
        "topicId": "tq-pagination-prefetch-select",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readInvoices(page) {\n  console.log(\"invoice\" + page);\n  await pause(20);\n  return { invoices: [page === 1 ? \"March\" : \"April\"] };\n}\nfunction Ledger() {\n  const [page, setPage] = useState(1);\n  const ledger = useQuery({ queryKey: [\"ledger\"], queryFn: () => readInvoices(page),\n    select: response => response.invoices.join(\"/\"), staleTime: Infinity });\n  return <><p>{page}:{ledger.data ?? \"Loading\"}</p>\n    <button onClick={() => setPage(p => p + 1)}>Next</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Ledger /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Next\"); await wait(80); return text(\"p\") + \";\" + logs(); })()",
        "partA": {
          "ask": "Wait 80 ms, click Next in the invoice ledger, and wait 80 ms. Give the paragraph and comma-separated request log, separated by a semicolon.",
          "accepted": [
            "2:March;invoice1"
          ]
        },
        "partB": {
          "ask": "Which change gives the invoice pages independent cache entries?",
          "options": [
            "Move `page` into the `select` callback and keep the existing key.",
            "Include `page` in the resource `queryKey` alongside the ledger name.",
            "Replace `staleTime` with query `gcTime` while preserving the same key.",
            "Store `page` in the query result and retain the current key."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-usequery-l3-s3-q05",
        "topicId": "tq-usequery",
        "set": 3,
        "environment": "react",
        "code": "import { Component, useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readBadges() {\n  await pause(20);\n  return [\"Visitor\", \"Staff\"];\n}\nclass BadgeBoundary extends Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  render() { return this.state.failed ? <p>Badge panel crashed</p> : this.props.children; }\n}\nfunction Badges() {\n  const badges = useQuery({ queryKey: [\"badges\"], queryFn: readBadges, retry: false });\n  const total = badges.data.length;\n  if (badges.isPending) return <p>Loading badges</p>;\n  return <p>{total} badges</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><BadgeBoundary><Badges /></BadgeBoundary></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); return text(\"p\"); })()",
        "partA": {
          "ask": "The badge service resolves after 20 ms. After mounting and waiting 80 ms, what exact paragraph does the badge panel show?",
          "accepted": [
            "Badge panel crashed"
          ]
        },
        "partB": {
          "ask": "Which change makes the badge count safe during the initial query render?",
          "options": [
            "Enable `throwOnError` so the pending result is handled as a request failure.",
            "Move `total` into `queryKey` so the initial rendering can use a cached count.",
            "Check `isPending` and errors before using the array length of `badges.data`.",
            "Add `onSuccess` to `useQuery` so the count is assigned before rendering safely."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-usemutation-l3-s3-q06",
        "topicId": "tq-usemutation",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useMutation } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nfunction Dispatch() {\n  const dispatch = useMutation({\n    mutationFn: async route => { await pause(20); if (route === \"bad\") throw new Error(\"Closed\"); return route; },\n    onMutate: route => console.log(\"start-\" + route),\n    onSuccess: () => console.log(\"hook-success\"),\n    onError: () => console.log(\"hook-error\"),\n    onSettled: () => console.log(\"hook-settled\")\n  });\n  const send = route => dispatch.mutate(route, {\n    onSuccess: () => console.log(\"call-success\"),\n    onError: () => console.log(\"call-error\"),\n    onSettled: () => console.log(\"call-settled\")\n  });\n  return <><p>{dispatch.status}</p><button onClick={() => send(\"good\")}>Send east</button>\n    <button onClick={() => send(\"bad\")}>Send west</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Dispatch /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Send east\"); await wait(80); await click(\"Send west\"); await wait(80); return logs(); })()",
        "partA": {
          "ask": "Click Send east, wait 80 ms, click Send west, and wait 80 ms. Give the dispatch callback log in order, separated by commas with no spaces.",
          "accepted": [
            "start-good,hook-success,hook-settled,call-success,call-settled,start-bad,hook-error,hook-settled,call-error,call-settled"
          ]
        },
        "partB": {
          "ask": "A submit handler also needs to await a returned dispatch value. Which statement describes the appropriate mutation API?",
          "options": [
            "`mutateAsync` returns a promise that resolves with the result or rejects with the error.",
            "`mutate` returns a promise whose settlement is controlled by the per-call callbacks.",
            "`mutateAsync` returns an observer whose current result is read through a subscription.",
            "`mutate` returns the cached response while `onSettled` provides a separate completion promise."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-optimistic-l3-s3-q07",
        "topicId": "tq-optimistic",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readParcel() { await pause(100); return \"Queued\"; }\nfunction Parcel() {\n  const store = useQueryClient();\n  const parcel = useQuery({ queryKey: [\"parcel\"], queryFn: readParcel, staleTime: Infinity });\n  const pack = useMutation({\n    mutationFn: async () => { await pause(100); throw new Error(\"No box\"); },\n    onMutate: async () => {\n      await store.cancelQueries({ queryKey: [\"parcel\"] });\n      const previous = store.getQueryData([\"parcel\"]);\n      store.setQueryData([\"parcel\"], \"Packing\");\n      return { previous };\n    },\n    onError: (_error, _variables, snapshot) => store.setQueryData([\"parcel\"], snapshot.previous)\n  });\n  return <><p>{parcel.data ?? \"Loading\"}{parcel.isFetching ? \":refreshing\" : \"\"}</p>\n    <button onClick={() => pack.mutate()}>Pack</button>\n    <button onClick={() => parcel.refetch()}>Refresh parcel</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Parcel /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(160); await click(\"Pack\"); await wait(40); const a = text(\"p\"); await wait(160); const b = text(\"p\"); await click(\"Refresh parcel\"); await wait(40); const c = text(\"p\"); await wait(160); return [a, b, c, text(\"p\")].join(\"|\"); })()",
        "partA": {
          "ask": "Wait 160 ms, click Pack, wait 40 ms, and record the paragraph while the mutation is pending. Wait 160 ms and record it again. Click Refresh parcel, wait 40 ms, and record it during the read. Wait 160 ms and record it once more. Give the four texts separated by | with no extra spaces.",
          "accepted": [
            "Packing|Queued|Queued:refreshing|Queued"
          ]
        },
        "partB": {
          "ask": "Several packing actions may overlap in a later version. Which limitation should the cache update design account for?",
          "options": [
            "A mutation key merges overlapping writes into one server transaction with a shared result.",
            "The rollback snapshot reserves a cache version until the corresponding mutation completes.",
            "Cancellation of queries provides a write lock shared by mutations with matching resource keys.",
            "A snapshot rollback can overwrite newer optimistic work unless overlapping writes are coordinated."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step how the parcel screen reaches the four observed states. Include why cancelling a read helps and what the later refresh confirms.",
          "keyPoints": [
            "`onMutate` saves the previous value before writing Packing.",
            "`cancelQueries` prevents a pending read from overwriting optimistic work.",
            "`onError` restores the snapshot after the failed mutation.",
            "`refetch` retains cached content while fetching the server value."
          ],
          "modelAnswer": "First, `onMutate` cancels a pending read, saves Queued, and writes Packing into the cache. When the mutation fails, `onError` restores the saved value. Clicking Refresh parcel calls `refetch`, so the cached value remains visible beside the refresh indicator. The completed read confirms that the server still reports Queued."
        }
      },
      {
        "id": "tq-cache-updates-l3-s3-q08",
        "topicId": "tq-cache-updates",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nlet shelfTitle = \"Draft\";\nasync function readShelf() { console.log(\"list\"); await pause(20); return [shelfTitle]; }\nasync function readVolume() { console.log(\"detail\"); await pause(20); return shelfTitle; }\nfunction Library() {\n  const cache = useQueryClient();\n  const shelf = useQuery({ queryKey: [\"shelf\"], queryFn: readShelf, staleTime: Infinity });\n  const volume = useQuery({ queryKey: [\"volume\", 6], queryFn: readVolume, staleTime: Infinity });\n  const publish = useMutation({\n    mutationFn: async () => { await pause(20); shelfTitle = \"Published\"; return shelfTitle; },\n    onSuccess: title => {\n      cache.setQueryData([\"volume\", 6], title);\n      return cache.invalidateQueries({ queryKey: [\"shelf\"] });\n    }\n  });\n  return <><p>{shelf.data?.join(\"/\") ?? \"Loading\"}:{volume.data ?? \"Loading\"}</p>\n    <button onClick={() => publish.mutate()}>Publish</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Library /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Publish\"); await wait(160); return logs().split(\",\").length + \";\" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 80 ms for the library views, click Publish, then wait 160 ms. Give the total read-request count and the paragraph, separated by a semicolon. The mutation is not a read request.",
          "accepted": [
            "3;Published:Published"
          ]
        },
        "partB": {
          "ask": "If a later shelf update changes an array of objects, which cache-writing technique is appropriate?",
          "options": [
            "Edit the stored object and return the original array so cache observers can compare its identity.",
            "Return a new array with new objects for changed entries to preserve immutable cache updates.",
            "Assign the updater function to `queryFn` so the shared cache can infer the changed array entries.",
            "Write the array into `select` so that the shared cache receives the projected replacements."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-queryclient-provider-l3-s3-q09",
        "topicId": "tq-queryclient-provider",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nconst attempts = { map: 0, notice: 0 };\nasync function readPanel(name) {\n  console.log(name);\n  await pause(20);\n  if (++attempts[name] === 1) throw new Error(\"Temporary\");\n  return name;\n}\nfunction Panels() {\n  const map = useQuery({ queryKey: [\"map\"], queryFn: () => readPanel(\"map\") });\n  const notice = useQuery({ queryKey: [\"notice\"], queryFn: () => readPanel(\"notice\"), staleTime: 0 });\n  return <p>{map.data ?? \"Waiting\"}/{notice.data ?? \"Waiting\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: {\n    retry: 1, retryDelay: 10, staleTime: Infinity\n  } } }));\n  const [shown, setShown] = useState(true);\n  return <QueryClientProvider client={client}><button onClick={() => setShown(s => !s)}>Toggle panels</button>\n    {shown && <Panels />}</QueryClientProvider>;\n}",
        "check": "(async () => { await wait(160); await click(\"Toggle panels\"); await wait(60); await click(\"Toggle panels\"); await wait(100); return logs().split(\",\").length; })()",
        "partA": {
          "ask": "The map and notice requests each fail once. Wait 160 ms, click Toggle panels to hide them, wait 60 ms, click Toggle panels to show them, and wait 100 ms. How many total read attempts ran? Answer with a number.",
          "accepted": [
            "5",
            "5 requests"
          ]
        },
        "partB": {
          "ask": "A separate support widget should inspect the same cache through query devtools. Which provider arrangement is appropriate?",
          "options": [
            "Create a fresh client for the devtools so inspecting entries does not affect the application cache.",
            "Put the devtools outside the application provider so query keys select the application cache by name.",
            "Render the devtools under the same provider so its client context identifies the application cache.",
            "Pass `defaultOptions` to the devtools so it can reconstruct the provider cache for inspection."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-stale-gc-l3-s3-q10",
        "topicId": "tq-stale-gc",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readMenu() { console.log(\"menu\"); await pause(20); return \"Lunch\"; }\nfunction Menu() {\n  const menu = useQuery({ queryKey: [\"cafe-menu\"], queryFn: readMenu,\n    staleTime: Infinity, gcTime: 40 });\n  return <p>{menu.data ?? \"Loading menu\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  const [open, setOpen] = useState(true);\n  return <QueryClientProvider client={client}><button onClick={() => setOpen(o => !o)}>Toggle menu</button>\n    {open && <Menu />}</QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Toggle menu\"); await wait(120); await click(\"Toggle menu\"); await wait(80); return logs().split(\",\").length; })()",
        "partA": {
          "ask": "A cafe expects its fresh menu to survive a short visit to another screen. Wait 80 ms, hide it with Toggle menu, wait 120 ms, show it again, and wait 80 ms. How many menu requests ran? Answer with a number.",
          "accepted": [
            "2",
            "2 requests"
          ]
        },
        "partB": {
          "ask": "Which configuration change better matches keeping the menu available across longer navigation gaps?",
          "options": [
            "Increase `gcTime` to cover the expected inactive menu period while choosing freshness separately.",
            "Increase `staleTime` beyond the expected navigation gap while keeping the current retention setting.",
            "Replace `gcTime` with the version 4 `cacheTime` property to enable the query inactive retention.",
            "Set `refetchOnMount` to false so an absent menu entry can be recovered without a request."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-refetching-l3-s3-q11",
        "topicId": "tq-refetching",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readJob(jobId) {\n  console.log(jobId === undefined ? \"missing\" : \"job-\" + jobId);\n  await pause(10);\n  return jobId === undefined ? \"No selection\" : \"Running\";\n}\nfunction JobMonitor() {\n  const [jobId, setJobId] = useState(undefined);\n  const job = useQuery({ queryKey: [\"job-monitor\", jobId], queryFn: () => readJob(jobId),\n    enabled: jobId !== null, refetchInterval: 100, retry: false });\n  return <><p>{job.data ?? \"Waiting\"}</p>\n    <button onClick={() => setJobId(8)}>Select job</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><JobMonitor /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(60); await click(\"Select job\"); await wait(60); return logs(); })()",
        "partA": {
          "ask": "The monitor starts without a selected job. Wait 60 ms, click Select job, then wait 60 ms. Give the request log as comma-separated words with no spaces. The first 100 ms polling interval after selection has not elapsed.",
          "accepted": [
            "missing,job-8"
          ]
        },
        "partB": {
          "ask": "Which change gates scheduled job reads correctly when both null and undefined mean no selection?",
          "options": [
            "Use `refetchInterval: false` while leaving the first job request enabled without a selection.",
            "Remove `jobId` from the key and return an empty result from the job query function.",
            "Enable the query after its first successful response so the timer can establish a selection.",
            "Use `enabled: jobId != null` and retain `jobId` in the resource query key here."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-testing-l3-s3-q12",
        "topicId": "tq-testing",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readCoupon(fixture) { await pause(20); return fixture; }\nfunction CouponTest({ fixture }) {\n  const coupon = useQuery({ queryKey: [\"coupon-preview\"], queryFn: () => readCoupon(fixture),\n    staleTime: 0, refetchOnMount: false });\n  return <p>{coupon.data ?? \"Loading coupon\"}</p>;\n}\nexport default function App() {\n  const [sharedClient] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false } } }));\n  const [phase, setPhase] = useState(1);\n  return <QueryClientProvider client={sharedClient}>\n    <button onClick={() => setPhase(0)}>End first test</button>\n    <button onClick={() => setPhase(2)}>Start second test</button>\n    {phase > 0 && <CouponTest key={phase} fixture={phase === 1 ? \"SAVE10\" : \"SAVE20\"} />}\n  </QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"End first test\"); await wait(60); await click(\"Start second test\"); await wait(80); return text(\"p\"); })()",
        "partA": {
          "ask": "This harness models two coupon tests sharing a client. Wait 80 ms, click End first test, wait 60 ms, click Start second test, and wait 80 ms. What exact paragraph appears in the second test?",
          "accepted": [
            "SAVE10"
          ]
        },
        "partB": {
          "ask": "Which test setup prevents results from earlier coupon tests from affecting later ones?",
          "options": [
            "Increase `gcTime` in the shared client so fixtures stay available until the suite finishes.",
            "Use a fresh `QueryClient` per test and unmount the rendered tree during cleanup.",
            "Change React component keys per test while preserving the shared client and resource key.",
            "Enable retries in the shared client so mismatched fixtures trigger another query attempt."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-server-vs-client-l3-s3-q13",
        "topicId": "tq-server-vs-client",
        "set": 3,
        "environment": "react",
        "code": "import { useEffect, useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readRecipeCard() { console.log(\"recipe-card\"); await pause(20); return \"Stew\"; }\nfunction RecipeCard({ placement }) {\n  const [recipe, setRecipe] = useState(null);\n  useEffect(() => {\n    let active = true;\n    readRecipeCard().then(result => { if (active) setRecipe(result); });\n    return () => { active = false; };\n  }, []);\n  return <p>{placement}:{recipe ?? \"Loading\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><RecipeCard placement=\"Sidebar\" /><RecipeCard placement=\"Preview\" /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); return logs().split(\",\").length; })()",
        "partA": {
          "ask": "A recipe editor renders the same server recipe in its sidebar and preview using the effect-based approach shown. After 80 ms, how many recipe read requests ran? Answer with a number.",
          "accepted": [
            "2",
            "2 requests"
          ]
        },
        "partB": {
          "ask": "The editor needs shared freshness and retry controls as well as local unsaved serving edits. Which approach fits these responsibilities?",
          "options": [
            "Keep server recipes in `useQuery` and unsaved serving edits in component state or a client store.",
            "Keep server recipes in component state and use query keys to synchronize unsaved serving edits.",
            "Keep server recipes in `useEffect` and use a mutation cache as the shared draft editing store.",
            "Keep server recipes in a plain Redux slice and use `staleTime` there to schedule query retries."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "When would the effect-based recipe approach be preferable to adding a shared query abstraction? Explain the decision step by step and include its responsibilities.",
          "keyPoints": [
            "A small isolated read may not need shared caching.",
            "`useEffect` cleanup must guard against obsolete results.",
            "Effect-based reads need explicit loading and failure handling.",
            "Local unsaved edits remain client state."
          ],
          "modelAnswer": "First, check whether the recipe read is isolated and has no shared caching or refresh requirements. In a small widget with those constraints, `useEffect` and component state can be sufficient. The effect still needs loading and failure handling, plus cleanup that prevents obsolete results from updating the screen. Unsaved serving edits can remain in local state whichever fetching approach is chosen."
        }
      },
      {
        "id": "tq-suspense-ssr-l3-s3-q14",
        "topicId": "tq-suspense-ssr",
        "set": 3,
        "environment": "react",
        "code": "import { Suspense, useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useSuspenseQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readForecast() {\n  await pause(100);\n  return \"Clear\";\n}\nfunction Forecast() {\n  const forecast = useSuspenseQuery({ queryKey: [\"forecast\"], queryFn: readForecast, staleTime: Infinity });\n  return <p>Forecast:{forecast.data}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}>\n    <h1>Trip planner</h1>\n    <Suspense fallback={<p>Preparing forecast</p>}><Forecast /></Suspense>\n  </QueryClientProvider>;\n}",
        "check": "(async () => { const first = text(\"p\"); await wait(400); return first + \"|\" + text(\"p\"); })()",
        "partA": {
          "ask": "This trip planner is mounted on the client without hydrated query entries. Record the paragraph before waiting, then wait 400 ms and record it again. Give the two texts separated by |.",
          "accepted": [
            "Preparing forecast|Forecast:Clear"
          ]
        },
        "partB": {
          "ask": "The trip planner will also be server rendered. Which preparation supports reusing server-fetched query results on the client?",
          "options": [
            "Share a server client across requests and use its retry setting to transfer cached responses.",
            "Render a client provider around server markup and derive cached responses from the fallback text.",
            "Prefetch into a request-scoped client, dehydrate it, and hydrate beneath the client provider.",
            "Call `setQueryDefaults` on the browser client and let matching keys reconstruct server responses."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "When would a regular query with explicit pending checks be better than this Suspense approach? Explain the choice step by step, including the loading scope and an SSR consideration.",
          "keyPoints": [
            "`useQuery` supports explicit pending rendering inside a component.",
            "Explicit states suit independently loading or disabled panels.",
            "`Suspense` provides a shared fallback boundary.",
            "SSR cache reuse still needs prefetching and hydration."
          ],
          "modelAnswer": "First, decide whether the forecast should wait with its surrounding region or show loading inside its own panel. Use `useQuery` with explicit pending checks when panels need independent placeholders or conditional enabling. `Suspense` is useful when a boundary should coordinate a larger region. With either approach, server cache reuse needs deliberate prefetching and hydration."
        }
      },
      {
        "id": "tq-query-keys-l3-s3-q15",
        "topicId": "tq-query-keys",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nlet lockerLabel = \"Empty\";\nasync function readLockers() { await pause(20); return [lockerLabel]; }\nasync function readLocker() { await pause(20); return lockerLabel; }\nfunction Lockers() {\n  const cache = useQueryClient();\n  const overview = useQuery({ queryKey: [\"lockers\", \"list\"], queryFn: readLockers, staleTime: Infinity });\n  const selected = useQuery({ queryKey: [\"lockers\", \"detail\", 4], queryFn: readLocker, staleTime: Infinity });\n  const reserve = useMutation({\n    mutationFn: async () => { await pause(20); lockerLabel = \"Reserved\"; return lockerLabel; },\n    onSuccess: () => cache.invalidateQueries({ queryKey: [\"lockers\"] })\n  });\n  return <><p>{overview.data?.join(\"/\") ?? \"Loading\"}:{selected.data ?? \"Loading\"}</p>\n    <button onClick={() => reserve.mutate()}>Reserve locker</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Lockers /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Reserve locker\"); await wait(160); return text(\"p\"); })()",
        "partA": {
          "ask": "The locker screen uses inline array keys containing resource strings. Wait 80 ms, click Reserve locker, and wait 160 ms. What exact paragraph is shown after the list and detail settle?",
          "accepted": [
            "Reserved:Reserved"
          ]
        },
        "partB": {
          "ask": "Many screens will build locker list and detail keys. Which approach helps keep their naming consistent as parameters grow?",
          "options": [
            "Share one string across list and detail entries, with response shape determined by the latest observer.",
            "Use `select` functions as key factories so response projections can identify the matching cache entries.",
            "Use new object references as keys so observer identity sets the resource query cache ownership.",
            "Use a key factory for list and detail arrays so callers reuse the same structure and parameters."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "When would the inline key approach shown be better than adding a key factory? Explain the tradeoff step by step and describe what must remain consistent.",
          "keyPoints": [
            "Inline keys can be enough for a small local feature.",
            "List and detail entries must have distinct key structures.",
            "Resource parameters belong in the identifying key.",
            "A factory helps when key construction is repeated across screens."
          ],
          "modelAnswer": "First, consider how many places construct the locker keys. Inline keys can be clearer in a small feature where the list, detail, and invalidation code stay together. The inline arrays must still distinguish list and detail entries and include the parameters that identify the resource. Introduce a key factory when repeated construction makes consistent naming harder to maintain."
        }
      }
  ],
};
