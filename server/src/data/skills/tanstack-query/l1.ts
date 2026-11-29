// TanStack Query, level 1 (basics): 3 sets of 21 questions (one file of React code per question, with the real library; the fake requests use timers).
// Written with Codex, then checked: every hidden `check` was run on the rendered component (jsdom, React 19, TanStack Query 5, not in Strict Mode, twice on a fresh page)
// and equals one of the accepted answers; the answer options were balanced so that neither their length nor their wording gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const TANSTACK_QUERY_LEVEL_1: QuestionBank = {
  skillId: "tanstack-query",
  level: 1,
  questions: [
      {
        "id": "tq-server-vs-client-l1-s1-q01",
        "topicId": "tq-server-vs-client",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readRecipes() {\n  console.log(\"recipes\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Soup\";\n}\nfunction RecipeCard() {\n  const recipe = useQuery({ queryKey: [\"recipes\"], queryFn: readRecipes, staleTime: Infinity });\n  return <p>{recipe.data ?? \"Waiting\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><RecipeCard /><RecipeCard /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); return logs().split(\",\").filter(Boolean).length; })()",
        "partA": {
          "ask": "After mounting and waiting 100 ms, how many times has `readRecipes` run across the two `RecipeCard` components? Answer with a number.",
          "accepted": [
            "1",
            "1 request"
          ]
        },
        "partB": {
          "ask": "Which description best fits the server state managed by `useQuery`?",
          "options": [
            "It stores unsent input edits before users submit the form.",
            "It holds navigation choices that determine the visible screen.",
            "It represents remote records that the interface reads and refreshes.",
            "It describes visual preferences that control the current theme."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-queryclient-provider-l1-s1-q02",
        "topicId": "tq-queryclient-provider",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readPlaylist() {\n  console.log(\"playlist\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Quiet tracks\";\n}\nfunction PlaylistPanel() {\n  const playlist = useQuery({ queryKey: [\"playlist\"], queryFn: readPlaylist, staleTime: Infinity });\n  return <p>{playlist.data ?? \"Waiting\"}</p>;\n}\nexport default function App() {\n  const [morning] = useState(() => new QueryClient());\n  const [evening] = useState(() => new QueryClient());\n  return <>\n    <QueryClientProvider client={morning}><PlaylistPanel /></QueryClientProvider>\n    <QueryClientProvider client={evening}><PlaylistPanel /></QueryClientProvider>\n  </>;\n}",
        "check": "(async () => { await wait(100); return logs().split(\",\").filter(Boolean).length; })()",
        "partA": {
          "ask": "Mount the page and wait 100 ms. How many `readPlaylist` calls have started across the two `PlaylistPanel` components? Answer with a number.",
          "accepted": [
            "2",
            "2 requests"
          ]
        },
        "partB": {
          "ask": "What role does `QueryClientProvider` serve in a React application?",
          "options": [
            "It exposes a query client to descendant hooks through context.",
            "It converts query responses into markup before browser rendering.",
            "It defines a request address for descendant query functions.",
            "It supplies a route table to screens displaying query results."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-usequery-l1-s1-q03",
        "topicId": "tq-usequery",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readTickets() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Open: 3\";\n}\nfunction TicketBoard() {\n  const ticket = useQuery({ queryKey: [\"tickets\"], queryFn: readTickets });\n  return <p>{String(ticket.isPending)}|{String(ticket.isSuccess)}|{ticket.data ?? \"empty\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><TicketBoard /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); return text(\"p\"); })()",
        "partA": {
          "ask": "After mounting and waiting 100 ms, what does the paragraph show? Answer as pending|success|result, with no spaces around the vertical bars.",
          "accepted": [
            "false|true|Open: 3"
          ]
        },
        "partB": {
          "ask": "Which responsibility belongs to the `queryFn` passed to `useQuery`?",
          "options": [
            "It declares the visual layout for the successful query result.",
            "It chooses the context provider that owns the query client.",
            "It assigns the component a route for displaying query results.",
            "It returns a promise resolving with the fetched query result."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how `TicketBoard` changes from its first render until `readTickets` resolves.",
          "keyPoints": [
            "Before a result, `isPending` is true and `isSuccess` is false.",
            "The first paragraph ends with empty because `data` is undefined.",
            "After resolution, `isPending` is false and `isSuccess` is true.",
            "`data` becomes Open: 3 and the paragraph updates."
          ],
          "modelAnswer": "On the first render, `isPending` is true and `isSuccess` is false. Because `data` is undefined, the paragraph ends with empty. After the timer, `readTickets` resolves with Open: 3. The component renders again with `isPending` false, `isSuccess` true, and that result in `data`."
        }
      },
      {
        "id": "tq-query-keys-l1-s1-q04",
        "topicId": "tq-query-keys",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readShelves() {\n  console.log(\"shelves\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Shelf A\";\n}\nfunction Shelf({ filter }) {\n  const shelf = useQuery({ queryKey: [\"shelves\", filter], queryFn: readShelves, staleTime: Infinity });\n  return <p>{shelf.data ?? \"Waiting\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Shelf filter={{ room: \"east\", open: true }} /><Shelf filter={{ open: true, room: \"east\" }} /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); return logs().split(\",\").filter(Boolean).length; })()",
        "partA": {
          "ask": "After mounting and waiting 100 ms, how many times has `readShelves` run? Consider the two `filter` objects. Answer with a number.",
          "accepted": [
            "1",
            "1 request"
          ]
        },
        "partB": {
          "ask": "What is the main purpose of a `queryKey`?",
          "options": [
            "It provides a readable label for requests shown in the rendered page.",
            "It identifies the cached query content and its input dependencies.",
            "It specifies an HTTP method for sending a request to a server.",
            "It sets a retry delay for a request that returned an error."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-stale-gc-l1-s1-q05",
        "topicId": "tq-stale-gc",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readForecast() {\n  console.log(\"forecast\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Clear\";\n}\nfunction ForecastCard() {\n  const forecast = useQuery({ queryKey: [\"forecast\"], queryFn: readForecast, staleTime: 0 });\n  return <p>{forecast.data ?? \"Waiting\"}</p>;\n}\nfunction ForecastScreen() {\n  const [second, setSecond] = useState(false);\n  return <><ForecastCard /><button onClick={() => setSecond(true)}>Show second</button>{second && <ForecastCard />}</>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><ForecastScreen /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"Show second\"); await wait(100); return logs().split(\",\").filter(Boolean).length; })()",
        "partA": {
          "ask": "Wait 100 ms after mounting, click Show second, then wait another 100 ms. How many `readForecast` calls have started in total? Answer with a number.",
          "accepted": [
            "2",
            "2 requests"
          ]
        },
        "partB": {
          "ask": "What does `gcTime` control for an inactive query?",
          "options": [
            "It sets the freshness period before a query becomes stale.",
            "It sets the delay before a failed query can retry fetching.",
            "It sets how often a query repeats its background requests.",
            "It sets the retention period before unused cache is removed."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, what happens before and after Show second is clicked. Include why `readForecast` runs again.",
          "keyPoints": [
            "The first `ForecastCard` fetches and displays Clear.",
            "`staleTime: 0` makes the resolved query stale.",
            "The second `ForecastCard` initially shares the cached result.",
            "Mounting a new observer for the stale query triggers a background fetch."
          ],
          "modelAnswer": "The first `ForecastCard` starts `readForecast` and then displays Clear. With `staleTime` set to zero, the cached result is stale as soon as it is available. Clicking Show second mounts another `ForecastCard`, which can display the cached result. That new observer triggers a background fetch because the query is stale, bringing the total to two calls."
        }
      },
      {
        "id": "tq-refetching-l1-s1-q06",
        "topicId": "tq-refetching",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readTrain() {\n  await new Promise(resolve => setTimeout(resolve, 100));\n  return \"Platform 4\";\n}\nfunction TrainScreen() {\n  const [ready, setReady] = useState(false);\n  const train = useQuery({ queryKey: [\"train\"], queryFn: readTrain, enabled: ready });\n  return <><p>{train.fetchStatus}|{train.data ?? \"empty\"}</p><button onClick={() => setReady(true)}>Start</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><TrainScreen /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(50); const before = text(\"p\"); await click(\"Start\"); await wait(50); const during = text(\"p\"); await wait(150); return [before, during, text(\"p\")].join(\" / \"); })()",
        "partA": {
          "ask": "Wait 50 ms, record the paragraph, click Start, wait 50 ms and record it again, then wait 150 ms and record it once more. Give the three texts separated by space/slash/space.",
          "accepted": [
            "idle|empty / fetching|empty / idle|Platform 4"
          ]
        },
        "partB": {
          "ask": "What does calling the `refetch` function returned by `useQuery` request?",
          "options": [
            "It removes the matching query from the cache.",
            "It replaces the query client used by the hook.",
            "It starts a manual fetch for that query.",
            "It changes the key associated with that query."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-loading-error-states-l1-s1-q07",
        "topicId": "tq-loading-error-states",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readStock() {\n  await new Promise(resolve => setTimeout(resolve, 100));\n  return \"Stock: 8\";\n}\nfunction StockPanel() {\n  const stock = useQuery({ queryKey: [\"stock\"], queryFn: readStock });\n  return <><p>{String(stock.isPending)}|{String(stock.isFetching)}|{stock.data ?? \"empty\"}</p><button onClick={() => stock.refetch()}>Refresh stock</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><StockPanel /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(160); await click(\"Refresh stock\"); await wait(50); return text(\"p\"); })()",
        "partA": {
          "ask": "Wait 160 ms for the first result, click Refresh stock, then wait 50 ms. What does the paragraph show? Use pending|fetching|result.",
          "accepted": [
            "false|true|Stock: 8"
          ]
        },
        "partB": {
          "ask": "In TanStack Query v5, what does `isLoading` describe?",
          "options": [
            "It indicates that a query is pending and is currently fetching.",
            "It indicates that a cached result has passed its freshness period.",
            "It indicates that cached query content has a background refresh.",
            "It indicates that an observer has mounted in the provider."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-usemutation-l1-s1-q08",
        "topicId": "tq-usemutation",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useMutation } from \"@tanstack/react-query\";\nasync function sendNote() {\n  await new Promise(resolve => setTimeout(resolve, 100));\n  return \"Sent\";\n}\nfunction NoteForm() {\n  const note = useMutation({ mutationFn: sendNote });\n  return <><p>{note.status}</p><button onClick={() => note.mutate()}>Send note</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><NoteForm /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Send note\"); await wait(50); const during = text(\"p\"); await wait(150); return during + \" / \" + text(\"p\"); })()",
        "partA": {
          "ask": "Click Send note, wait 50 ms and record the paragraph, then wait 150 ms and record it again. Give the two status texts separated by space/slash/space.",
          "accepted": [
            "pending / success"
          ]
        },
        "partB": {
          "ask": "What is the usual role of `useMutation`?",
          "options": [
            "It reads cached records for a key when a screen mounts.",
            "It manages an operation that creates or changes server records.",
            "It controls the retention period of an unused query entry.",
            "It renders a fallback while a query suspends a component."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how clicking Send note changes `note.status` and what makes it change again.",
          "keyPoints": [
            "Before the click, `note.status` is idle.",
            "The click calls `note.mutate` and starts `sendNote`.",
            "While the promise is unresolved, `note.status` is pending.",
            "When `sendNote` resolves, `note.status` becomes success."
          ],
          "modelAnswer": "Before the click, `note.status` is idle. Clicking Send note calls `note.mutate`, which starts `sendNote`. While the timer is running, the paragraph shows pending. Once the promise resolves, `note.status` becomes success and the paragraph updates."
        }
      },
      {
        "id": "tq-cache-updates-l1-s1-q09",
        "topicId": "tq-cache-updates",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from \"@tanstack/react-query\";\nlet basketCount = 1;\nasync function readBasket() {\n  console.log(\"read\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Basket: \" + basketCount;\n}\nasync function addPear() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  basketCount = 2;\n  return basketCount;\n}\nfunction BasketPanel() {\n  const client = useQueryClient();\n  const basket = useQuery({ queryKey: [\"basket\"], queryFn: readBasket });\n  const addition = useMutation({ mutationFn: addPear, onSuccess: () => client.invalidateQueries({ queryKey: [\"basket\"] }) });\n  return <><p>{basket.data ?? \"Waiting\"}</p><button onClick={() => addition.mutate()}>Add pear</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><BasketPanel /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"Add pear\"); await wait(100); await wait(100); return text(\"p\") + \" / \" + logs().split(\",\").filter(Boolean).length; })()",
        "partA": {
          "ask": "Wait 100 ms, click Add pear, then wait 100 ms twice so the write and following read can finish. Give the paragraph text and total `readBasket` call count, separated by space/slash/space.",
          "accepted": [
            "Basket: 2 / 2"
          ]
        },
        "partB": {
          "ask": "Where can a successful mutation trigger related query invalidation?",
          "options": [
            "In its `mutationKey` value, which schedules later query reads.",
            "In its `gcTime` value, which refreshes related cache entries.",
            "In its `onSuccess` callback, which runs after the write succeeds.",
            "In its `retryDelay` callback, which handles new accepted writes."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-optimistic-l1-s1-q10",
        "topicId": "tq-optimistic",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from \"@tanstack/react-query\";\nasync function readSeat() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Available\";\n}\nasync function reserveSeat() {\n  await new Promise(resolve => setTimeout(resolve, 100));\n  throw new Error(\"Reservation failed\");\n}\nfunction SeatPanel() {\n  const client = useQueryClient();\n  const seat = useQuery({ queryKey: [\"seat\"], queryFn: readSeat, staleTime: Infinity });\n  const booking = useMutation({ mutationFn: reserveSeat,\n    onMutate: async () => { await client.cancelQueries({ queryKey: [\"seat\"] }); const previous = client.getQueryData([\"seat\"]); client.setQueryData([\"seat\"], \"Reserved\"); return { previous }; },\n    onError: (_error, _variables, snapshot) => client.setQueryData([\"seat\"], snapshot.previous)\n  });\n  return <><p>{seat.data ?? \"Waiting\"}</p><button onClick={() => booking.mutate()}>Reserve</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><SeatPanel /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"Reserve\"); await wait(50); const optimistic = text(\"p\"); await wait(150); return optimistic + \" / \" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 100 ms, click Reserve, and read the paragraph after 50 ms, while the write is pending. Wait another 150 ms and read it again. Give both texts separated by space/slash/space.",
          "accepted": [
            "Reserved / Available"
          ]
        },
        "partB": {
          "ask": "What makes an update optimistic?",
          "options": [
            "It waits for a successful response before changing the display.",
            "It displays an expected result before the server confirms it.",
            "It fetches a record on hover before opening its detail screen.",
            "It retains an unused result until the cache retention ends."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-pagination-prefetch-select-l1-s1-q11",
        "topicId": "tq-pagination-prefetch-select",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, keepPreviousData } from \"@tanstack/react-query\";\nasync function readMenu(page) {\n  await new Promise(resolve => setTimeout(resolve, 100));\n  return page === 1 ? \"Breakfast\" : \"Lunch\";\n}\nfunction MenuPanel() {\n  const [page, setPage] = useState(1);\n  const menu = useQuery({ queryKey: [\"menu\", page], queryFn: () => readMenu(page), placeholderData: keepPreviousData });\n  return <><p>{page}|{menu.data ?? \"Waiting\"}|{String(menu.isPlaceholderData)}</p><button onClick={() => setPage(2)}>Next menu</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><MenuPanel /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(160); await click(\"Next menu\"); await wait(50); return text(\"p\"); })()",
        "partA": {
          "ask": "Wait 160 ms, click Next menu, then wait 50 ms while the next request runs. What does the paragraph show? Use page|menu|placeholder.",
          "accepted": [
            "2|Breakfast|true"
          ]
        },
        "partB": {
          "ask": "What is the purpose of the `select` option on `useQuery`?",
          "options": [
            "It decides the retention time for the underlying cache entry.",
            "It specifies a server filter without changing the query key.",
            "It replaces the query function used by other query observers.",
            "It transforms the result exposed to this query observer."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-typing-organising-l1-s1-q12",
        "topicId": "tq-typing-organising",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readTrail() {\n  console.log(\"trail\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"River path\";\n}\nfunction useTrail() {\n  return useQuery({ queryKey: [\"trail\"], queryFn: readTrail, staleTime: Infinity });\n}\nfunction TrailName() { const trail = useTrail(); return <p>{trail.data ?? \"Waiting\"}</p>; }\nfunction TrailBadge() { const trail = useTrail(); return <span>{trail.data ?? \"Waiting\"}</span>; }\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><TrailName /><TrailBadge /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); return logs().split(\",\").filter(Boolean).length; })()",
        "partA": {
          "ask": "Mount both components and wait 100 ms. How many times has `readTrail` run through the two calls to `useTrail`? Answer with a number.",
          "accepted": [
            "1",
            "1 request"
          ]
        },
        "partB": {
          "ask": "Why extract query configuration into a custom hook such as `useTrail`?",
          "options": [
            "It keeps the related query options reusable across consuming components.",
            "It gives the server a route for handling this query request.",
            "It turns pending query results into synchronous function return values.",
            "It moves the query cache from the provider into component state."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-infinite-queries-l1-s1-q13",
        "topicId": "tq-infinite-queries",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useInfiniteQuery } from \"@tanstack/react-query\";\nasync function readFlowers({ pageParam }) {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return { label: pageParam === 1 ? \"Rose\" : \"Lily\", next: pageParam === 1 ? 2 : undefined };\n}\nfunction FlowerList() {\n  const flowers = useInfiniteQuery({ queryKey: [\"flowers\"], queryFn: readFlowers, initialPageParam: 1, getNextPageParam: last => last.next });\n  return <><p>{flowers.data?.pages.map(page => page.label).join(\", \") ?? \"Waiting\"}</p><button onClick={() => flowers.fetchNextPage()} disabled={!flowers.hasNextPage}>Load more</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><FlowerList /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"Load more\"); await wait(100); return text(\"p\"); })()",
        "partA": {
          "ask": "Wait 100 ms, click Load more once, then wait another 100 ms. What flower names appear in the paragraph? Preserve the comma and following space.",
          "accepted": [
            "Rose, Lily"
          ]
        },
        "partB": {
          "ask": "What does `getNextPageParam` supply to an infinite query?",
          "options": [
            "The retention time for an unused page inside the cache.",
            "The text label displayed on the next load more button.",
            "The request input used to fetch the following page.",
            "The retry count used after a failed request for pages."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-error-handling-l1-s1-q14",
        "topicId": "tq-error-handling",
        "set": 1,
        "environment": "react",
        "code": "import { useState, Component } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readParcel() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  throw new Error(\"Parcel unavailable\");\n}\nclass ParcelBoundary extends Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  render() { return this.state.failed ? <p>Could not load parcel</p> : this.props.children; }\n}\nfunction ParcelPanel() {\n  const parcel = useQuery({ queryKey: [\"parcel\"], queryFn: readParcel, retry: false, throwOnError: true });\n  return <p>{parcel.data ?? \"Waiting\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><ParcelBoundary><ParcelPanel /></ParcelBoundary></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); return text(\"p\"); })()",
        "partA": {
          "ask": "After mounting and waiting 100 ms, what text is visible in the paragraph?",
          "accepted": [
            "Could not load parcel"
          ]
        },
        "partB": {
          "ask": "What does `retry: false` mean for a failed query request?",
          "options": [
            "The rejected promise is converted into a successful empty result.",
            "The nearest error boundary is reset after a failed request.",
            "The query removes its cached result before reporting failure.",
            "The query stops retrying the failed request on its own."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-suspense-ssr-l1-s1-q15",
        "topicId": "tq-suspense-ssr",
        "set": 1,
        "environment": "react",
        "code": "import { useState, Suspense } from \"react\";\nimport { QueryClient, QueryClientProvider, useSuspenseQuery } from \"@tanstack/react-query\";\nasync function readGallery() {\n  await new Promise(resolve => setTimeout(resolve, 100));\n  return \"Sunset painting\";\n}\nfunction GalleryPanel() {\n  const gallery = useSuspenseQuery({ queryKey: [\"gallery\"], queryFn: readGallery });\n  return <p>{gallery.data}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Suspense fallback={<p>Opening gallery</p>}><GalleryPanel /></Suspense></QueryClientProvider>;\n}",
        "check": "(async () => { const start = text(\"p\"); await wait(160); return start + \" / \" + text(\"p\"); })()",
        "partA": {
          "ask": "Read the paragraph as soon as the page mounts, then wait 160 ms and read it again. Give the two texts separated by space/slash/space.",
          "accepted": [
            "Opening gallery / Sunset painting"
          ]
        },
        "partB": {
          "ask": "What is hydration in a server rendered TanStack Query application?",
          "options": [
            "It transforms query results into the text of a loading fallback.",
            "It restores saved query cache state for rendering in browsers.",
            "It moves query execution from the browser into an error boundary.",
            "It creates a mutation to submit the first server response."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-testing-l1-s1-q16",
        "topicId": "tq-testing",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readBadge() {\n  console.log(\"badge\");\n  await new Promise(resolve => setTimeout(resolve, 100));\n  return \"Gold badge\";\n}\nfunction BadgePanel() {\n  const badge = useQuery({ queryKey: [\"badge\"], queryFn: readBadge, staleTime: Infinity });\n  return <p>{badge.data ?? \"No cached badge\"}</p>;\n}\nfunction TestMount() {\n  const [testClient] = useState(() => new QueryClient());\n  return <QueryClientProvider client={testClient}><BadgePanel /></QueryClientProvider>;\n}\nexport default function App() {\n  const [mount, setMount] = useState(1);\n  return <><TestMount key={mount} /><button onClick={() => setMount(n => n + 1)}>Mount again</button></>;\n}",
        "check": "(async () => { await wait(160); await click(\"Mount again\"); await wait(50); return text(\"p\") === \"Gold badge\" ? \"yes\" : \"no\"; })()",
        "partA": {
          "ask": "Wait 160 ms for the first mount to finish, click Mount again, then wait 50 ms while the second request runs. Does the second `TestMount` already display the first mount's Gold badge result? Answer yes or no.",
          "accepted": [
            "no",
            "false"
          ]
        },
        "partB": {
          "ask": "Why give separate query tests a fresh `QueryClient`?",
          "options": [
            "It isolates their caches so one test does not supply another test's state.",
            "It makes fake request timers resolve before their configured waiting periods.",
            "It adds query success callbacks to hooks that omit callback configuration.",
            "It enables React Strict Mode to repeat mounts while the test is running."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-usequery-l1-s1-q17",
        "topicId": "tq-usequery",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readLesson() {\n  await new Promise(resolve => setTimeout(resolve, 100));\n  return \"Lesson ready\";\n}\nfunction LessonPanel() {\n  const lesson = useQuery({ queryKey: [\"lesson\"], queryFn: readLesson });\n  return <p>{String(lesson.data)}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><LessonPanel /></QueryClientProvider>;\n}",
        "check": "(async () => { const before = text(\"p\"); await wait(160); return before + \" / \" + text(\"p\"); })()",
        "partA": {
          "ask": "Read the paragraph just after mounting, then wait 160 ms and read it again. Give both texts separated by space/slash/space.",
          "accepted": [
            "undefined / Lesson ready"
          ]
        },
        "partB": {
          "ask": "What does the `initialData` option provide to a query?",
          "options": [
            "A temporary display value that stays outside the query cache.",
            "A callback that runs after a successful query request.",
            "A result value used to recover from failed query requests.",
            "A starting cached value before its first request completes."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-query-keys-l1-s1-q18",
        "topicId": "tq-query-keys",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readChapter(page) {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Chapter \" + page;\n}\nfunction ChapterReader() {\n  const [page, setPage] = useState(1);\n  const chapter = useQuery({ queryKey: [\"chapters\", page], queryFn: () => readChapter(page) });\n  return <><p>{chapter.data ?? \"Waiting\"}</p><button onClick={() => setPage(n => n + 1)}>Next</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><ChapterReader /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"Next\"); await wait(100); await click(\"Next\"); await wait(100); return text(\"p\"); })()",
        "partA": {
          "ask": "Wait 100 ms, click Next, wait 100 ms, click Next again, then wait 100 ms. What does the paragraph show?",
          "accepted": [
            "Chapter 3"
          ]
        },
        "partB": {
          "ask": "Why include a request input such as `page` in a `queryKey`?",
          "options": [
            "It serializes the returned response before the server sends a page.",
            "It prevents a query from becoming stale after a page loads.",
            "It stores different requested pages separately in the query cache.",
            "It sets the order of paragraphs rendered for a page result."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-stale-gc-l1-s1-q19",
        "topicId": "tq-stale-gc",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readClock() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Clock checked\";\n}\nfunction ClockPanel() {\n  const clock = useQuery({ queryKey: [\"clock\"], queryFn: readClock, staleTime: 500 });\n  return <p>{String(clock.isStale)}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><ClockPanel /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); const fresh = text(\"p\"); await wait(600); return fresh + \" / \" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 100 ms after mounting and record the paragraph. Wait another 600 ms and record it again. Give the two `isStale` texts separated by space/slash/space.",
          "accepted": [
            "false / true"
          ]
        },
        "partB": {
          "ask": "What does the `refetchInterval` option configure for a query?",
          "options": [
            "The retention period for unused query cache entries.",
            "The interval between repeated requests for a query.",
            "The retry delay applied after failed query requests.",
            "The freshness period before a cached result is stale."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-usemutation-l1-s1-q20",
        "topicId": "tq-usemutation",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useMutation } from \"@tanstack/react-query\";\nasync function saveVote() {\n  console.log(\"write\");\n  await new Promise(resolve => setTimeout(resolve, 100));\n  return \"Recorded\";\n}\nfunction VotePanel() {\n  const vote = useMutation({ mutationFn: saveVote });\n  return <button disabled={vote.isPending} onClick={() => vote.mutate()}>Vote</button>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><VotePanel /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Vote\"); await wait(50); await click(\"Vote\"); await wait(150); return logs().split(\",\").filter(Boolean).length; })()",
        "partA": {
          "ask": "Click Vote, wait 50 ms, attempt to click Vote again while it is disabled, then wait 150 ms. How many `saveVote` calls have started? Answer with a number.",
          "accepted": [
            "1",
            "1 write"
          ]
        },
        "partB": {
          "ask": "How do `mutate` and `mutateAsync` differ?",
          "options": [
            "`mutateAsync` returns a promise; `mutate` returns no result promise.",
            "`mutateAsync` supplies cached reads; `mutate` supplies server writes.",
            "`mutateAsync` runs on mounting; `mutate` runs after invalidation.",
            "`mutateAsync` rolls back errors; `mutate` retries failed updates."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-cache-updates-l1-s1-q21",
        "topicId": "tq-cache-updates",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from \"@tanstack/react-query\";\nasync function readLocker() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Locker 7\";\n}\nfunction LockerPanel() {\n  const client = useQueryClient();\n  const locker = useQuery({ queryKey: [\"locker\"], queryFn: readLocker, staleTime: Infinity });\n  return <><p>{locker.data ?? \"empty\"}</p><button onClick={() => client.setQueryData([\"locker\"], () => undefined)}>Skip update</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><LockerPanel /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); await click(\"Skip update\"); await wait(50); return text(\"p\"); })()",
        "partA": {
          "ask": "Wait 100 ms, click Skip update, then wait 50 ms. What value does the paragraph still display from the cache?",
          "accepted": [
            "Locker 7"
          ]
        },
        "partB": {
          "ask": "How does `setQueryData` differ from `invalidateQueries`?",
          "options": [
            "`setQueryData` awaits a response; `invalidateQueries` replaces local content.",
            "`setQueryData` removes query observers; `invalidateQueries` attaches new observers.",
            "`setQueryData` changes cached content; `invalidateQueries` marks queries stale.",
            "`setQueryData` chooses a request key; `invalidateQueries` builds request functions."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-server-vs-client-l1-s2-q01",
        "topicId": "tq-server-vs-client",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readRecipe() {\n  await new Promise(resolve => setTimeout(resolve, 100));\n  return \"Soup\";\n}\nfunction View() {\n  const [servings, setServings] = useState(0);\n  const recipe = useQuery({ queryKey: [\"recipe\"], queryFn: readRecipe });\n  return <><p>{recipe.isPending ? \"Loading\" : recipe.data} | {servings}</p><button onClick={() => setServings(n => n + 1)}>Add serving</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><View /></QueryClientProvider>;\n}",
        "check": "(async () => { const first = text(\"p\"); await click(\"Add serving\"); await wait(160); return first + \" / \" + text(\"p\"); })()",
        "partA": {
          "ask": "Read the paragraph just after mounting. Click Add serving, then wait 160 ms and read it again. What are the two texts, separated by  / ?",
          "accepted": [
            "Loading | 0 / Soup | 1"
          ]
        },
        "partB": {
          "ask": "Which description best separates the roles of `useQuery` and `useState` here?",
          "options": [
            "`useQuery` manages input state; `useState` manages remote request state.",
            "`useQuery` stores rendered markup; `useState` stores the remote request cache.",
            "`useQuery` manages server state; `useState` manages local component state.",
            "`useQuery` replaces event handlers; `useState` configures remote request keys."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-queryclient-provider-l1-s2-q02",
        "topicId": "tq-queryclient-provider",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readPlaylist() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Jazz\";\n}\nfunction Playlist() {\n  const playlist = useQuery({ queryKey: [\"playlist\"], queryFn: readPlaylist, staleTime: Infinity });\n  return <p>{playlist.data ?? \"Loading\"}</p>;\n}\nexport default function App() {\n  const [outer] = useState(() => {\n    const cache = new QueryClient();\n    cache.setQueryData([\"playlist\"], \"Rock\");\n    return cache;\n  });\n  const [inner] = useState(() => new QueryClient());\n  return <QueryClientProvider client={outer}><QueryClientProvider client={inner}><Playlist /></QueryClientProvider></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); return text(\"p\"); })()",
        "partA": {
          "ask": "Wait 80 ms after mounting. What single music label does the paragraph show?",
          "accepted": [
            "Jazz"
          ]
        },
        "partB": {
          "ask": "What is the purpose of `QueryClientProvider` in a React tree?",
          "options": [
            "It makes a chosen `QueryClient` available to descendant query hooks.",
            "It makes a chosen query result available as a component input prop.",
            "It makes a chosen query function available as a native browser API.",
            "It makes a chosen React state value available as a URL parameter."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-usequery-l1-s2-q03",
        "topicId": "tq-usequery",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readTicket(shouldThrow) {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  const response = { ok: false, message: \"Denied\" };\n  if (shouldThrow && !response.ok) throw new Error(response.message);\n  return response;\n}\nfunction View() {\n  const returned = useQuery({ queryKey: [\"ticket-return\"], queryFn: () => readTicket(false), retry: false });\n  const thrown = useQuery({ queryKey: [\"ticket-throw\"], queryFn: () => readTicket(true), retry: false });\n  return <p>{returned.status} / {thrown.status}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><View /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); return text(\"p\"); })()",
        "partA": {
          "ask": "Wait 80 ms after mounting. What two status words appear in the paragraph, including the slash?",
          "accepted": [
            "success / error"
          ]
        },
        "partB": {
          "ask": "What does the `queryFn` option describe?",
          "options": [
            "It supplies the function that chooses the label for a query key.",
            "It supplies the function that draws the markup for a query panel.",
            "It supplies the function that handles the clicks for a query row.",
            "It supplies the function that obtains the value for a query entry."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-query-keys-l1-s2-q04",
        "topicId": "tq-query-keys",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readShelf(section) {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return section === \"north\" ? \"Maps\" : \"Poems\";\n}\nfunction View() {\n  const [section, setSection] = useState(\"north\");\n  const shelf = useQuery({ queryKey: [\"shelf\"], queryFn: () => readShelf(section), staleTime: Infinity });\n  return <><p>{section}: {shelf.data ?? \"Loading\"}</p><button onClick={() => setSection(\"south\")}>South</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><View /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"South\"); await wait(80); return text(\"p\"); })()",
        "partA": {
          "ask": "Wait 80 ms, click South, then wait another 80 ms. What is the complete paragraph text?",
          "accepted": [
            "south: Maps"
          ]
        },
        "partB": {
          "ask": "Which form does a TanStack Query v5 `queryKey` use?",
          "options": [
            "It is a top-level string containing executable source for an API request.",
            "It is a top-level array containing serializable parts of an identity.",
            "It is a top-level function containing shared state for a component.",
            "It is a top-level symbol containing stored results for a provider."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step what the page shows before and after South is clicked, and why. Use your own words.",
          "keyPoints": [
            "The first `readShelf` call uses `section` equal to north.",
            "The key `[\"shelf\"]` does not include `section`.",
            "Changing `section` leaves the fresh cache entry selected.",
            "The paragraph combines south with the cached Maps value."
          ],
          "modelAnswer": "The first request runs with `section` set to north and returns Maps. Clicking South changes `section` to south. The `queryKey` stays the same, and `staleTime` keeps the result fresh. The paragraph therefore shows south: Maps; including `section` in the key would give the two sections separate entries."
        }
      },
      {
        "id": "tq-stale-gc-l1-s2-q05",
        "topicId": "tq-stale-gc",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readWeather() {\n  console.log(\"forecast\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Sunny\";\n}\nfunction Forecast() {\n  const weather = useQuery({ queryKey: [\"forecast\"], queryFn: readWeather, staleTime: 60000, gcTime: 60000 });\n  return <p>{weather.data ?? \"Loading\"}</p>;\n}\nfunction View() {\n  const [visible, setVisible] = useState(true);\n  return <><button onClick={() => setVisible(v => !v)}>Toggle forecast</button>{visible && <Forecast />}</>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><View /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Toggle forecast\"); await wait(80); await click(\"Toggle forecast\"); await wait(80); return logs().split(\",\").filter(Boolean).length; })()",
        "partA": {
          "ask": "Wait 80 ms, click Toggle forecast to hide it, wait 80 ms, click it to show it, and wait 80 ms. How many read requests ran? Answer with a number.",
          "accepted": [
            "1",
            "1 request"
          ]
        },
        "partB": {
          "ask": "What does `gcTime` measure for a cached query?",
          "options": [
            "The time an active query function can run before it is cancelled.",
            "The time an inactive cache entry can remain before it is removed.",
            "The time a failed query function must then wait before it is retried.",
            "The time a pending query result must wait before it is rendered."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-refetching-l1-s2-q06",
        "topicId": "tq-refetching",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readScore() {\n  console.log(\"score\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return 7;\n}\nfunction View() {\n  const score = useQuery({ queryKey: [\"score\"], queryFn: readScore, staleTime: Infinity });\n  return <><p>{score.data ?? \"Loading\"}</p><button onClick={() => score.refetch()}>Refresh score</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><View /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Refresh score\"); await wait(80); await click(\"Refresh score\"); await wait(80); return logs().split(\",\").filter(Boolean).length; })()",
        "partA": {
          "ask": "Wait 80 ms for the first load. Click Refresh score twice, waiting 80 ms after each click. How many requests ran in total? Answer with a number.",
          "accepted": [
            "3",
            "3 requests"
          ]
        },
        "partB": {
          "ask": "What does the `isFetching` flag describe?",
          "options": [
            "It indicates that a query result is missing, including a disabled query.",
            "It indicates that a query entry is inactive, including a retained result.",
            "It indicates that a query request has failed, including a retry delay.",
            "It indicates that a query request is running, including a background refetch."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-loading-error-states-l1-s2-q07",
        "topicId": "tq-loading-error-states",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readParcel() {\n  console.log(\"parcel\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  throw new Error(\"Depot closed\");\n}\nfunction View() {\n  const parcel = useQuery({ queryKey: [\"parcel\"], queryFn: readParcel, retry: false });\n  return <p>{parcel.isError ? parcel.error.message : \"Loading\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><View /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); return text(\"p\") + \" | \" + logs().split(\",\").filter(Boolean).length; })()",
        "partA": {
          "ask": "Wait 80 ms. What is the paragraph text and how many attempts ran? Use the format message | number.",
          "accepted": [
            "Depot closed | 1"
          ]
        },
        "partB": {
          "ask": "What does `isPending` describe for a query?",
          "options": [
            "It means the query has not yet obtained a successful result.",
            "It means the query has begun a background refresh request.",
            "It means the query has reached its configured cache garbage timer.",
            "It means the query has completed a successful write request."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-usemutation-l1-s2-q08",
        "topicId": "tq-usemutation",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useMutation } from \"@tanstack/react-query\";\nasync function saveNote() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Saved\";\n}\nfunction View() {\n  const note = useMutation({ mutationFn: saveNote, onSuccess: () => console.log(\"hook-success\"), onSettled: () => console.log(\"hook-settled\") });\n  return <button onClick={() => note.mutate(undefined, { onSuccess: () => console.log(\"call-success\") })}>Save note</button>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><View /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Save note\"); await wait(80); return logs(); })()",
        "partA": {
          "ask": "Click Save note and wait 80 ms. What is the order of the logged words? Separate them with commas and no spaces.",
          "accepted": [
            "hook-success,hook-settled,call-success"
          ]
        },
        "partB": {
          "ask": "What kind of operation is `useMutation` intended to represent?",
          "options": [
            "It represents a cached read operation tied to component mounting.",
            "It represents a local render operation tied to a stylesheet selector.",
            "It represents an explicit operation that may change server state.",
            "It represents a route matching operation tied to a browser path."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-cache-updates-l1-s2-q09",
        "topicId": "tq-cache-updates",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from \"@tanstack/react-query\";\nasync function readBadge() {\n  console.log(\"badge-read\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Bronze\";\n}\nfunction View() {\n  const cache = useQueryClient();\n  const badge = useQuery({ queryKey: [\"badge\"], queryFn: readBadge, staleTime: Infinity });\n  return <><p>{badge.data ?? \"Loading\"}</p><button onClick={() => cache.setQueryData([\"badge\"], \"Gold\")}>Award gold</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><View /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Award gold\"); await wait(40); return text(\"p\") + \" | \" + logs().split(\",\").filter(Boolean).length; })()",
        "partA": {
          "ask": "Wait 80 ms, click Award gold, then wait 40 ms for rendering. What is the paragraph text and the total number of read requests? Use text | number.",
          "accepted": [
            "Gold | 1"
          ]
        },
        "partB": {
          "ask": "How should an updater passed to `setQueryData` treat an existing object?",
          "options": [
            "It should attach event handlers rather than return the cached object.",
            "It should store a pending promise rather than return the next object.",
            "It should change the query key rather than return the updated object.",
            "It should return a new object rather than mutate the cached object."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step how the paragraph changes when Award gold is clicked and what happens to read requests. Use your own words.",
          "keyPoints": [
            "The initial `readBadge` request returns Bronze.",
            "`setQueryData` writes Gold to `[\"badge\"]` synchronously.",
            "The mounted `badge` observer displays the updated value.",
            "This cache write does not call `readBadge` again."
          ],
          "modelAnswer": "The first `readBadge` request puts Bronze into the cache and the paragraph displays it. Clicking Award gold calls `setQueryData` for the same key. The cache changes synchronously, and the mounted observer renders Gold. No new read request is started, so the total stays at one."
        }
      },
      {
        "id": "tq-optimistic-l1-s2-q10",
        "topicId": "tq-optimistic",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from \"@tanstack/react-query\";\nasync function readSeat() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Free\";\n}\nasync function reserveSeat() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Confirmed\";\n}\nfunction View() {\n  const cache = useQueryClient();\n  const seat = useQuery({ queryKey: [\"seat\"], queryFn: readSeat, staleTime: Infinity });\n  const reservation = useMutation({ mutationFn: reserveSeat,\n    onMutate: async () => { await cache.cancelQueries({ queryKey: [\"seat\"] }); const before = cache.getQueryData([\"seat\"]); cache.setQueryData([\"seat\"], \"Reserving\"); return { before }; },\n    onError: (_error, _variables, context) => cache.setQueryData([\"seat\"], context.before)\n  });\n  return <><p>{seat.data ?? \"Loading\"}</p><button onClick={() => reservation.mutate()}>Reserve seat</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><View /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Reserve seat\"); await wait(80); return text(\"p\"); })()",
        "partA": {
          "ask": "Wait 80 ms, click Reserve seat, and wait another 80 ms. What word remains in the paragraph after the mutation succeeds?",
          "accepted": [
            "Reserving"
          ]
        },
        "partB": {
          "ask": "What is the purpose of returning a snapshot from `onMutate`?",
          "options": [
            "It provides earlier cache state that an error handler can restore.",
            "It provides a new query key that a success handler can subscribe to.",
            "It provides a pending request that a render handler can display.",
            "It provides a retry interval that a mounted cache observer can configure."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step what the paragraph shows during and after Reserve seat. Explain why the final word stays there, using your own words.",
          "keyPoints": [
            "The initial `readSeat` request returns Free.",
            "`onMutate` stores the previous value and writes Reserving.",
            "The successful `reserveSeat` call returns Confirmed.",
            "No success cache update or settlement invalidation replaces Reserving."
          ],
          "modelAnswer": "The paragraph first shows Free after `readSeat` finishes. Clicking Reserve seat runs `onMutate`, which saves the previous value and writes Reserving into the cache. The mutation succeeds and returns Confirmed, so `onError` does not run. There is no success cache write or invalidation in `onSettled`, so the query paragraph keeps showing Reserving."
        }
      },
      {
        "id": "tq-pagination-prefetch-select-l1-s2-q11",
        "topicId": "tq-pagination-prefetch-select",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from \"@tanstack/react-query\";\nasync function readGallery(page) {\n  console.log(\"gallery-\" + page);\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return page === 1 ? \"Dunes\" : \"Waves\";\n}\nfunction View() {\n  const cache = useQueryClient();\n  const [page, setPage] = useState(1);\n  const gallery = useQuery({ queryKey: [\"gallery\", page], queryFn: () => readGallery(page), staleTime: 60000 });\n  const warmNext = () => cache.prefetchQuery({ queryKey: [\"gallery\", 2], queryFn: () => readGallery(2), staleTime: 60000 });\n  return <><p>{gallery.data ?? \"Loading\"}</p><button onMouseEnter={warmNext} onClick={() => setPage(2)}>Next</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><View /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await hover(\"Next\"); await wait(80); await click(\"Next\"); await wait(80); return logs().split(\",\").filter(Boolean).length; })()",
        "partA": {
          "ask": "Wait 80 ms, hover over Next, wait 80 ms, click Next, and wait 80 ms. How many read requests ran in total? Answer with a number.",
          "accepted": [
            "2",
            "2 requests"
          ]
        },
        "partB": {
          "ask": "What is the role of the `select` option in `useQuery`?",
          "options": [
            "It transforms the query key while leaving the rendered result value intact.",
            "It transforms the retry delay while leaving the query error value intact.",
            "It transforms an observer result while leaving the stored cache value intact.",
            "It transforms the cache lifetime while keeping the fetched status value intact."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-typing-organising-l1-s2-q12",
        "topicId": "tq-typing-organising",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, queryOptions, useQueryClient } from \"@tanstack/react-query\";\nasync function readTrail() {\n  console.log(\"trail\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Ridge\";\n}\nconst trailOptions = queryOptions({ queryKey: [\"trail\"], queryFn: readTrail, staleTime: 60000 });\nfunction Trail() {\n  const trail = useQuery(trailOptions);\n  return <p>{trail.data ?? \"Loading\"}</p>;\n}\nfunction View() {\n  const cache = useQueryClient();\n  const [open, setOpen] = useState(false);\n  return <><button onClick={() => cache.prefetchQuery(trailOptions)}>Prepare trail</button><button onClick={() => setOpen(true)}>Show trail</button>{open && <Trail />}</>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><View /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Prepare trail\"); await wait(80); await click(\"Show trail\"); await wait(80); return logs().split(\",\").filter(Boolean).length; })()",
        "partA": {
          "ask": "Click Prepare trail, wait 80 ms, click Show trail, then wait 80 ms. How many requests ran? Answer with a number.",
          "accepted": [
            "1",
            "1 request"
          ]
        },
        "partB": {
          "ask": "Why organize query configuration with `queryOptions`?",
          "options": [
            "It preloads a cached result for later reuse across shared query APIs.",
            "It groups a key and function for reuse across shared query APIs.",
            "It creates an isolated cache for later reuse across shared query APIs.",
            "It starts a shared subscription for later reuse across shared query APIs."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-infinite-queries-l1-s2-q13",
        "topicId": "tq-infinite-queries",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useInfiniteQuery } from \"@tanstack/react-query\";\nasync function readChapter({ pageParam }) {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return { title: \"Chapter \" + pageParam, next: undefined };\n}\nfunction View() {\n  const chapters = useInfiniteQuery({ queryKey: [\"chapters\"], queryFn: readChapter, initialPageParam: 1, getNextPageParam: last => last.next });\n  return <button disabled={!chapters.hasNextPage} onClick={() => chapters.fetchNextPage()}>{chapters.isPending ? \"Loading\" : chapters.hasNextPage ? \"More chapters\" : \"End of book\"}</button>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><View /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); return text(\"button\"); })()",
        "partA": {
          "ask": "Wait 80 ms after mounting. What is the button text?",
          "accepted": [
            "End of book"
          ]
        },
        "partB": {
          "ask": "What shape does the result of `useInfiniteQuery` use?",
          "options": [
            "It holds a `results` array and a matching `queryKeys` array.",
            "It holds a `records` array and a matching `staleTimes` array.",
            "It holds a `chunks` array and a matching `retryDelays` array.",
            "It holds a `pages` array and a matching `pageParams` array."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-error-handling-l1-s2-q14",
        "topicId": "tq-error-handling",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, QueryCache, useQuery } from \"@tanstack/react-query\";\nasync function readInvoice() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  throw new Error(\"Invoice unavailable\");\n}\nfunction Invoice() {\n  const invoice = useQuery({ queryKey: [\"invoice\"], queryFn: readInvoice });\n  return <p>{invoice.isError ? \"Failed\" : \"Loading\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient({\n    queryCache: new QueryCache({ onError: error => console.log(\"cache:\" + error.message) }),\n    defaultOptions: { queries: { retry: false } }\n  }));\n  return <QueryClientProvider client={client}><Invoice /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); return logs(); })()",
        "partA": {
          "ask": "Wait 80 ms after mounting. What is the complete console log? Write the text without adding spaces around the colon.",
          "accepted": [
            "cache:Invoice unavailable"
          ]
        },
        "partB": {
          "ask": "What does `throwOnError: true` let a failed query do?",
          "options": [
            "It converts a failed query into a pending result before the next retry.",
            "It sends a failed query to the nearest provider for a cache reset.",
            "It forwards a query error during rendering to a React error boundary.",
            "It turns a failed query into a rejected promise from the hook call."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-suspense-ssr-l1-s2-q15",
        "topicId": "tq-suspense-ssr",
        "set": 2,
        "environment": "react",
        "code": "import { useState, Suspense } from \"react\";\nimport { QueryClient, QueryClientProvider, useSuspenseQuery } from \"@tanstack/react-query\";\nasync function readMenu() {\n  console.log(\"menu-start\");\n  await new Promise(resolve => setTimeout(resolve, 80));\n  console.log(\"menu-end\");\n  return \"Curry\";\n}\nasync function readPrice() {\n  console.log(\"price-start\");\n  await new Promise(resolve => setTimeout(resolve, 80));\n  console.log(\"price-end\");\n  return 8;\n}\nfunction View() {\n  const menu = useSuspenseQuery({ queryKey: [\"menu\"], queryFn: readMenu, staleTime: Infinity });\n  const price = useSuspenseQuery({ queryKey: [\"price\"], queryFn: readPrice, staleTime: Infinity });\n  return <p>{menu.data} {price.data}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Suspense fallback={<p>Preparing</p>}><View /></Suspense></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(140); const early = text(\"p\"); await wait(140); await wait(400); return early + \" / \" + text(\"p\") + \" | \" + logs(); })()",
        "partA": {
          "ask": "The reads take 80 ms apiece. Wait 140 ms and read the paragraph. Wait another 140 ms, then 400 ms for the Suspense reveal, and read it again. Give the two texts separated by /, then | and the logged words separated by commas without spaces. Use spaces around / and |.",
          "accepted": [
            "Preparing / Curry 8 | menu-start,menu-end,price-start,price-end"
          ]
        },
        "partB": {
          "ask": "What does hydration of a server-dehydrated query cache provide?",
          "options": [
            "It seeds the client query cache with results prepared on the server.",
            "It restores the serialized query functions into the client cache.",
            "It shares the same cache instance between server and browser code.",
            "It applies an infinite `staleTime` to queries restored in the browser."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-testing-l1-s2-q16",
        "topicId": "tq-testing",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readAlarm() {\n  await new Promise(resolve => setTimeout(resolve, 10));\n  throw new Error(\"Alarm offline\");\n}\nfunction Alarm({ label }) {\n  const alarm = useQuery({ queryKey: [\"alarm\"], queryFn: readAlarm });\n  return <span>{label}: {alarm.isError ? \"Error\" : \"Pending\"}</span>;\n}\nexport default function App() {\n  const [testClient] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false } } }));\n  const [defaultClient] = useState(() => new QueryClient());\n  return <p><QueryClientProvider client={testClient}><Alarm label=\"Test\" /></QueryClientProvider> / <QueryClientProvider client={defaultClient}><Alarm label=\"Default\" /></QueryClientProvider></p>;\n}",
        "check": "(async () => { await wait(60); return text(\"p\"); })()",
        "partA": {
          "ask": "The request fails after 10 ms. Wait 60 ms after mounting, which is 50 ms after that failure and before the default retry delay ends. What is the full paragraph text?",
          "accepted": [
            "Test: Error / Default: Pending"
          ]
        },
        "partB": {
          "ask": "Why create a fresh `QueryClient` for an independent test?",
          "options": [
            "It makes pending request timers finish before test assertion code is run.",
            "It sends query errors to the React error boundary during test rendering.",
            "It runs query functions before the testing framework mounts components.",
            "It isolates cached values and query state between separate test cases."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-usequery-l1-s2-q17",
        "topicId": "tq-usequery",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readMuseum() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Open\";\n}\nfunction Museum({ name }) {\n  const museum = useQuery({ queryKey: [\"museum\"], queryFn: readMuseum, staleTime: Infinity });\n  return <p id={name}>{museum.isPending ? \"Loading\" : museum.data}</p>;\n}\nfunction View() {\n  const [second, setSecond] = useState(false);\n  return <><Museum name=\"first\" /><button onClick={() => setSecond(true)}>Add panel</button>{second && <Museum name=\"second\" />}</>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><View /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Add panel\"); return text(\"#second\"); })()",
        "partA": {
          "ask": "Wait 80 ms, then click Add panel. As soon as the click finishes, what does the second paragraph show?",
          "accepted": [
            "Open"
          ]
        },
        "partB": {
          "ask": "What does the `enabled` option control in `useQuery`?",
          "options": [
            "It controls whether the provider may retain its cache after an unmount.",
            "It controls whether the observer may start its query without a manual call.",
            "It controls whether the result may include a transformed display value.",
            "It controls whether the key may contain an object with nested properties."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-query-keys-l1-s2-q18",
        "topicId": "tq-query-keys",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nasync function readRoute(stops) {\n  console.log(\"route\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return stops.join(\"-\");\n}\nfunction View() {\n  const [stops, setStops] = useState([1, 2]);\n  const route = useQuery({ queryKey: [\"route\", stops], queryFn: () => readRoute(stops), staleTime: Infinity });\n  return <><p>{route.data ?? \"Loading\"}</p><button onClick={() => setStops([2, 1])}>Reverse route</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><View /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Reverse route\"); await wait(80); return logs().split(\",\").filter(Boolean).length; })()",
        "partA": {
          "ask": "Wait 80 ms, click Reverse route, then wait 80 ms. How many requests ran in total? Answer with a number.",
          "accepted": [
            "2",
            "2 requests"
          ]
        },
        "partB": {
          "ask": "How are object properties inside a `queryKey` hashed?",
          "options": [
            "Their order is normalized when deciding the cache identity.",
            "Their insertion order determines identity for the stored cache entry.",
            "Their values are omitted when computing the cache entry identity.",
            "Their object reference decides the identity of the cache entry."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-stale-gc-l1-s2-q19",
        "topicId": "tq-stale-gc",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from \"@tanstack/react-query\";\nasync function readGarden() {\n  console.log(\"garden\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Tulips\";\n}\nfunction View() {\n  const cache = useQueryClient();\n  const garden = useQuery({ queryKey: [\"garden\"], queryFn: readGarden, staleTime: Infinity });\n  return <><p>{garden.data ?? \"Loading\"}</p><button onClick={() => cache.invalidateQueries({ queryKey: [\"garden\"] })}>Invalidate garden</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><View /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Invalidate garden\"); await wait(80); return logs().split(\",\").filter(Boolean).length; })()",
        "partA": {
          "ask": "Wait 80 ms, click Invalidate garden, then wait 80 ms. How many read requests ran in total? Answer with a number.",
          "accepted": [
            "2",
            "2 requests"
          ]
        },
        "partB": {
          "ask": "What does it mean for a cached query to be stale?",
          "options": [
            "Its value has been removed while its UI panel remains mounted.",
            "Its value has become an error while its network request remains pending.",
            "Its value remains available for display and is eligible for a refresh.",
            "Its value can be mutated while its mounted observer stops subscribing."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-usemutation-l1-s2-q20",
        "topicId": "tq-usemutation",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useMutation } from \"@tanstack/react-query\";\nasync function engrave(sign) {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return sign.toUpperCase();\n}\nfunction View() {\n  const plaque = useMutation({ mutationFn: engrave });\n  return <><p>{plaque.isSuccess ? plaque.variables + \" / \" + plaque.data : \"Ready\"}</p><button onClick={() => plaque.mutate(\"cedar\")}>Engrave</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><View /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Engrave\"); await wait(80); return text(\"p\"); })()",
        "partA": {
          "ask": "Click Engrave, then wait 80 ms. What does the paragraph show, including capitalization and the slash?",
          "accepted": [
            "cedar / CEDAR"
          ]
        },
        "partB": {
          "ask": "What is the return value of `mutateAsync` useful for?",
          "options": [
            "It is a query key that lets a caller subscribe to a shared result.",
            "It is a promise that lets a caller await success or catch a failure.",
            "It is a cleanup hook that lets a caller remove an inactive result.",
            "It is a React node that lets a caller render a pending indicator."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-cache-updates-l1-s2-q21",
        "topicId": "tq-cache-updates",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from \"@tanstack/react-query\";\nasync function readLocker() {\n  console.log(\"locker-read\");\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return \"Fetched\";\n}\nfunction Locker() {\n  const locker = useQuery({ queryKey: [\"locker\"], queryFn: readLocker, staleTime: 60000 });\n  return <p>{locker.data ?? \"Loading\"}</p>;\n}\nfunction View() {\n  const cache = useQueryClient();\n  const [open, setOpen] = useState(false);\n  return <><button onClick={() => cache.setQueryData([\"locker\"], \"Seeded\")}>Seed locker</button><button onClick={() => setOpen(true)}>Open locker</button>{open && <Locker />}</>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><View /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Seed locker\"); await wait(80); await click(\"Open locker\"); await wait(80); return logs() === \"\" ? \"no\" : \"yes\"; })()",
        "partA": {
          "ask": "Click Seed locker, wait 80 ms, click Open locker, then wait 80 ms. Did a read request run? Answer yes or no.",
          "accepted": [
            "no",
            "false"
          ]
        },
        "partB": {
          "ask": "What does `getQueryData` do when a matching cached value exists?",
          "options": [
            "It fetches the latest server value asynchronously before returning it.",
            "It subscribes to the cached result and rerenders when that result changes.",
            "It marks the cached value stale and starts a background refresh request.",
            "It reads the current cached value synchronously without starting a fetch."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-server-vs-client-l1-s3-q01",
        "topicId": "tq-server-vs-client",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readRecipe() { console.log(\"recipe\"); await pause(10); return \"Soup\"; }\nfunction Recipe() {\n  const [servings, setServings] = useState(0);\n  const recipe = useQuery({ queryKey: [\"recipe\"], queryFn: readRecipe, staleTime: Infinity });\n  return <><p>{servings}:{recipe.data ?? \"Loading\"}</p><button onClick={() => setServings(n => n + 1)}>Add serving</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  const [visible, setVisible] = useState(true);\n  return <QueryClientProvider client={client}><button onClick={() => setVisible(v => !v)}>Toggle recipe</button>{visible && <Recipe />}</QueryClientProvider>;\n}",
        "check": "(async () => { await wait(70); await click(\"Add serving\"); await click(\"Toggle recipe\"); await wait(60); await click(\"Toggle recipe\"); await wait(60); return text(\"p\") + \";\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 70 ms, click Add serving, click Toggle recipe to hide it, wait 60 ms, click Toggle recipe to show it, then wait 60 ms. Give the paragraph text and total request count, separated by a semicolon with no spaces.",
          "accepted": [
            "0:Soup;1"
          ]
        },
        "partB": {
          "ask": "Which responsibility belongs to a query cache in a recipe screen?",
          "options": [
            "It stores component event handlers for reuse across component mounts.",
            "It converts component counters into values saved by the remote service.",
            "It stores fetched results for reuse by components with matching keys.",
            "It records component markup for reuse when the layout changes."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step, in your own words, what happens to `servings` and `recipe` when the recipe is hidden and shown.",
          "keyPoints": [
            "`servings` belongs to the mounted `Recipe` component.",
            "Hiding unmounts `Recipe`, so showing it creates fresh local state.",
            "`client` remains mounted and retains the recipe result.",
            "`staleTime` keeps the cached result fresh, so remounting needs no new request."
          ],
          "modelAnswer": "The first request loads the recipe, and Add serving changes `servings` to one. Hiding the recipe unmounts `Recipe` and discards its local state. The same `client` remains alive and keeps the fetched recipe. Showing `Recipe` starts `servings` at zero and reuses the fresh cached result."
        }
      },
      {
        "id": "tq-queryclient-provider-l1-s3-q02",
        "topicId": "tq-queryclient-provider",
        "set": 3,
        "environment": "react",
        "code": "import { useEffect, useState } from \"react\";\nimport { QueryClient, QueryClientProvider } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readPlaylist() { console.log(\"playlist\"); await pause(10); return \"Jazz\"; }\nexport default function App() {\n  const [beats, setBeats] = useState(0);\n  const client = new QueryClient();\n  useEffect(() => {\n    client.prefetchQuery({ queryKey: [\"playlist\"], queryFn: readPlaylist, staleTime: Infinity });\n  }, [client]);\n  return <QueryClientProvider client={client}><p>Playlist warmup</p><button onClick={() => setBeats(n => n + 1)}>Beat {beats}</button></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(70); await click(\"Beat 0\"); await wait(70); return logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 70 ms, click Beat 0 once, then wait 70 ms. How many times has `readPlaylist` run? Answer with a number.",
          "accepted": [
            "2",
            "2 requests"
          ]
        },
        "partB": {
          "ask": "What is the role of `QueryClientProvider`?",
          "options": [
            "It supplies a query client to descendant hooks through React context.",
            "It supplies a remote endpoint to descendant hooks through browser storage.",
            "It supplies a retry callback to descendant hooks through component props.",
            "It supplies a loading boundary to descendant hooks through cached markup."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-usequery-l1-s3-q03",
        "topicId": "tq-usequery",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readTickets() { await pause(100); return \"Open\"; }\nfunction Tickets() {\n  const tickets = useQuery({ queryKey: [\"tickets\"], queryFn: readTickets });\n  return <><p>{tickets.status}:{String(tickets.isFetching)}</p><button onClick={() => tickets.refetch()}>Refresh tickets</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Tickets /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(160); await click(\"Refresh tickets\"); await wait(40); return text(\"p\"); })()",
        "partA": {
          "ask": "Wait 160 ms, click Refresh tickets, then wait 40 ms while the new request is running. What is the paragraph text? Use the displayed colon separator.",
          "accepted": [
            "success:true"
          ]
        },
        "partB": {
          "ask": "What does `queryFn` supply to `useQuery`?",
          "options": [
            "A callback that formats the query key for use as a route.",
            "A callback that creates the query client for use by children.",
            "A callback that stores the component state for use after navigation.",
            "A callback that fetches the result for use as the query data."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-query-keys-l1-s3-q04",
        "topicId": "tq-query-keys",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readChores() { console.log(\"chores\"); await pause(10); return \"Sweep\"; }\nfunction Chores() {\n  useQuery({ queryKey: [\"todos\"], queryFn: readChores, staleTime: Infinity });\n  useQuery({ queryKey: [\"todos\", 1], queryFn: readChores, staleTime: Infinity });\n  return <p>Chore board</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Chores /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(70); return logs().split(\",\").length; })()",
        "partA": {
          "ask": "After 70 ms, how many times has `readChores` run across the two queries? Answer with a number.",
          "accepted": [
            "2",
            "2 requests"
          ]
        },
        "partB": {
          "ask": "Which information belongs in a query key for a filtered chore list?",
          "options": [
            "The loading message that the page displays while a request is pending.",
            "The filter values that the request uses to choose its result.",
            "The retry delay that the page uses after a request has failed.",
            "The button label that the page displays to refresh the result."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-stale-gc-l1-s3-q05",
        "topicId": "tq-stale-gc",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readMenu() { await pause(100); return \"Lunch\"; }\nfunction Menu() {\n  const menu = useQuery({ queryKey: [\"menu\"], queryFn: readMenu, staleTime: Infinity, gcTime: 30 });\n  return <p>{menu.data ?? \"Loading\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  const [visible, setVisible] = useState(true);\n  return <QueryClientProvider client={client}><button onClick={() => setVisible(v => !v)}>Toggle menu</button>{visible && <Menu />}</QueryClientProvider>;\n}",
        "check": "(async () => { await wait(160); await click(\"Toggle menu\"); await wait(100); await click(\"Toggle menu\"); await wait(40); return text(\"p\"); })()",
        "partA": {
          "ask": "Wait 160 ms, hide the menu with Toggle menu, wait 100 ms, show it with Toggle menu, then wait 40 ms. What does the paragraph show?",
          "accepted": [
            "Loading"
          ]
        },
        "partB": {
          "ask": "What does `staleTime` describe?",
          "options": [
            "The delay before a failed request can be tried again by the query.",
            "The duration before an inactive entry can be removed from the cache.",
            "The duration for which a fetched result is treated as fresh.",
            "The delay before a loading message can be displayed by the component."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-refetching-l1-s3-q06",
        "topicId": "tq-refetching",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readPlatform() { console.log(\"platform\"); await pause(10); return \"Track 2\"; }\nfunction Platform() {\n  const platform = useQuery({ queryKey: [\"platform\"], queryFn: readPlatform, refetchInterval: 100, refetchIntervalInBackground: true });\n  return <p>{platform.data ?? \"Loading\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Platform /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(280); return logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 280 ms after mounting, without clicking anything. How many times has `readPlatform` run, including the initial request? Answer with a number.",
          "accepted": [
            "3",
            "3 requests"
          ]
        },
        "partB": {
          "ask": "What does `refetchOnWindowFocus` configure?",
          "options": [
            "Whether a query may refresh its result when its window becomes focused.",
            "Whether a query may pause when its refresh button receives focus.",
            "Whether a query may reset when its text input receives focus.",
            "Whether a query may retry when its error message receives focus."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step, in your own words, why `readPlatform` runs several times before the 280 ms check.",
          "keyPoints": [
            "Mounting starts the first request.",
            "`refetchInterval` schedules further reads while the query is observed.",
            "The 10 ms request duration leaves time for two more starts before 280 ms.",
            "`refetchIntervalInBackground` permits polling when the window is in the background."
          ],
          "modelAnswer": "Mounting `Platform` starts the first request. After it finishes, `refetchInterval` keeps scheduling new reads at the configured interval. The short requests allow two further reads to start before the 280 ms check, making three starts in total. `refetchIntervalInBackground` lets polling continue even if the window is in the background."
        }
      },
      {
        "id": "tq-loading-error-states-l1-s3-q07",
        "topicId": "tq-loading-error-states",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nlet lockerAttempts = 0;\nasync function readLocker() {\n  console.log(\"locker\"); await pause(10);\n  if (++lockerAttempts === 1) throw new Error(\"Locked\");\n  return \"Unlocked\";\n}\nfunction Locker() {\n  const locker = useQuery({ queryKey: [\"locker\"], queryFn: readLocker, retry: 1, retryDelay: 10 });\n  return <p>{locker.data ?? locker.status}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Locker /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(100); return logs().split(\",\").length + \":\" + text(\"p\"); })()",
        "partA": {
          "ask": "After 100 ms, give the total attempt count and the paragraph text, separated by a colon with no spaces.",
          "accepted": [
            "2:Unlocked"
          ]
        },
        "partB": {
          "ask": "Which field holds the error object when a query has failed?",
          "options": [
            "`failureCount` holds the exception from the unsuccessful query request.",
            "`fetchStatus` holds the exception from the unsuccessful query request.",
            "`status` holds the exception from the unsuccessful query request.",
            "`error` holds the exception from the unsuccessful query request."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-usemutation-l1-s3-q08",
        "topicId": "tq-usemutation",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useMutation } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function reserveSeat() { await pause(10); throw new Error(\"Full\"); }\nfunction Seat() {\n  const [notice, setNotice] = useState(\"Ready\");\n  const reservation = useMutation({ mutationFn: reserveSeat, retry: false });\n  async function book() {\n    try { await reservation.mutateAsync(); setNotice(\"Booked\"); }\n    catch (error) { setNotice(error.message); }\n  }\n  return <><p>{notice}</p><button onClick={book}>Reserve seat</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Seat /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Reserve seat\"); await wait(70); return text(\"p\"); })()",
        "partA": {
          "ask": "Click Reserve seat and wait 70 ms. What is the paragraph text?",
          "accepted": [
            "Full"
          ]
        },
        "partB": {
          "ask": "What is a common purpose of `useMutation`?",
          "options": [
            "To read shared remote values using stable key-based cache subscriptions.",
            "To perform requests that change remote application state on the server.",
            "To derive displayed values using a query result selection function.",
            "To restore dehydrated query entries using a client hydration boundary wrapper."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-cache-updates-l1-s3-q09",
        "topicId": "tq-cache-updates",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readShelf(label) { console.log(label); await pause(10); return label; }\nfunction Shelves() {\n  const client = useQueryClient();\n  useQuery({ queryKey: [\"shelves\"], queryFn: () => readShelf(\"root\"), staleTime: Infinity });\n  useQuery({ queryKey: [\"shelves\", 1], queryFn: () => readShelf(\"detail\"), staleTime: Infinity });\n  return <><button onClick={() => client.invalidateQueries({ queryKey: [\"shelves\"], exact: true })}>Exact</button><button onClick={() => client.invalidateQueries({ queryKey: [\"shelves\"] })}>Prefix</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Shelves /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(70); await click(\"Exact\"); await wait(70); await click(\"Prefix\"); await wait(70); return logs(); })()",
        "partA": {
          "ask": "Wait 70 ms, click Exact, wait 70 ms, click Prefix, then wait 70 ms. Give the complete console log sequence, as words separated by commas with no spaces.",
          "accepted": [
            "root,detail,root,root,detail"
          ]
        },
        "partB": {
          "ask": "What does the active query filter refer to?",
          "options": [
            "Queries that have a successful result stored in their cache entries.",
            "Queries that have a network request running in their fetch functions.",
            "Queries that have an enabled observer currently mounted in the component tree.",
            "Queries that have a result marked fresh by their configured freshness duration."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-optimistic-l1-s3-q10",
        "topicId": "tq-optimistic",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useMutation } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function sendNote(note) { await pause(100); return note; }\nfunction Notebook() {\n  const note = useMutation({ mutationFn: sendNote });\n  return <><p>{note.isPending ? note.variables : \"No draft\"}</p><button onClick={() => note.mutate(\"Buy paper\")}>Send note</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Notebook /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Send note\"); await wait(40); return text(\"p\"); })()",
        "partA": {
          "ask": "Click Send note, then wait 40 ms while the request is pending. What text does the paragraph show?",
          "accepted": [
            "Buy paper"
          ]
        },
        "partB": {
          "ask": "When is a mutation considered successful?",
          "options": [
            "When its mutation function resolves a result without throwing an error.",
            "When its component renders a pending message near the submit button.",
            "When its mutation function receives the input for the request.",
            "When its component creates a new mutation observer during rendering."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-pagination-prefetch-select-l1-s3-q11",
        "topicId": "tq-pagination-prefetch-select",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nlet basketReads = 0;\nasync function readBasket() { await pause(10); return ++basketReads === 1 ? [\"Pear\", \"Plum\"] : [\"Lime\", \"Fig\"]; }\nfunction Basket() {\n  const basket = useQuery({ queryKey: [\"basket\"], queryFn: readBasket, select: fruit => fruit.length });\n  console.log(\"basket-render\");\n  return <><p>{basket.data ?? \"Loading\"}</p><button onClick={() => basket.refetch()}>Refresh basket</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Basket /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(70); await click(\"Refresh basket\"); await wait(70); return text(\"p\") + \";\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 70 ms, click Refresh basket, then wait 70 ms. Give the paragraph text and the total number of `Basket` render logs, separated by a semicolon with no spaces. Strict Mode is off.",
          "accepted": [
            "2;2"
          ]
        },
        "partB": {
          "ask": "How does `select` affect the shared query cache?",
          "options": [
            "It replaces the shared cached result with the selected value.",
            "It stores the selected value under a generated query key.",
            "It copies the selected value into a separate query client.",
            "It leaves the original result stored in the query cache."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-typing-organising-l1-s3-q12",
        "topicId": "tq-typing-organising",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nconst badgeKeys = { detail: id => [\"badge\", id] };\nasync function readBadge() { console.log(\"badge\"); await pause(10); return \"Visitor\"; }\nfunction Badges() {\n  const first = useQuery({ queryKey: badgeKeys.detail(7), queryFn: readBadge, staleTime: Infinity });\n  const second = useQuery({ queryKey: badgeKeys.detail(7), queryFn: readBadge, staleTime: Infinity });\n  return <p>{first.data ?? \"Loading\"}/{second.data ?? \"Loading\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Badges /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(70); return logs().split(\",\").length; })()",
        "partA": {
          "ask": "After 70 ms, how many times has `readBadge` run for the two calls to `badgeKeys.detail(7)`? Answer with a number.",
          "accepted": [
            "1",
            "1 request"
          ]
        },
        "partB": {
          "ask": "What is the purpose of a query key factory?",
          "options": [
            "It centralizes query key construction for consistent reuse.",
            "It centralizes request execution for sequential mutation processing.",
            "It centralizes result rendering for shared component layout.",
            "It centralizes error display for shared boundary recovery."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-infinite-queries-l1-s3-q13",
        "topicId": "tq-infinite-queries",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useInfiniteQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readChapter({ pageParam }) { await pause(10); return { chapter: pageParam }; }\nfunction Chapters() {\n  const chapters = useInfiniteQuery({ queryKey: [\"chapters\"], queryFn: readChapter, initialPageParam: 1, getNextPageParam: last => last.chapter < 2 ? last.chapter + 1 : undefined });\n  return <><p>{chapters.data?.pages.length ?? 0}</p><button disabled={!chapters.hasNextPage} onClick={() => chapters.fetchNextPage()}>Next chapter</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Chapters /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(70); await click(\"Next chapter\"); await wait(70); return text(\"p\"); })()",
        "partA": {
          "ask": "Wait 70 ms for the first load, click Next chapter once, then wait 70 ms. What number does the paragraph show for `chapters.data.pages.length`?",
          "accepted": [
            "2",
            "2 pages"
          ]
        },
        "partB": {
          "ask": "What does `getNextPageParam` provide?",
          "options": [
            "The query key used to store the next page as a separate entry.",
            "The loading label used to describe the next page in the interface.",
            "The cursor or parameter used to request the next page of results.",
            "The selection function used to format the next page for the component."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-error-handling-l1-s3-q14",
        "topicId": "tq-error-handling",
        "set": 3,
        "environment": "react",
        "code": "import { Component, useState } from \"react\";\nimport { QueryClient, QueryClientProvider, QueryErrorResetBoundary, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nlet parcelAttempts = 0;\nasync function readParcel() {\n  await pause(10);\n  if (++parcelAttempts === 1) throw new Error(\"Offline\");\n  return \"Delivered\";\n}\nclass Boundary extends Component {\n  state = { failed: false };\n  static getDerivedStateFromError() { return { failed: true }; }\n  render() {\n    return this.state.failed ? <button onClick={() => { this.props.reset(); this.setState({ failed: false }); }}>Try again</button> : this.props.children;\n  }\n}\nfunction Parcel() {\n  const parcel = useQuery({ queryKey: [\"parcel\"], queryFn: readParcel, retry: false, throwOnError: true });\n  return <p>{parcel.data ?? \"Loading\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><QueryErrorResetBoundary>{({ reset }) => <Boundary reset={reset}><Parcel /></Boundary>}</QueryErrorResetBoundary></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(80); await click(\"Try again\"); await wait(80); return text(\"p\"); })()",
        "partA": {
          "ask": "Wait 80 ms for the error fallback, click Try again, then wait 80 ms. What does the paragraph show?",
          "accepted": [
            "Delivered"
          ]
        },
        "partB": {
          "ask": "What is the role of `throwOnError` in a query?",
          "options": [
            "It turns a failed query into a successful result for display.",
            "It forwards a query error during rendering to an error boundary.",
            "It turns a failed query into a cancelled request for cleanup.",
            "It forwards a query error during fetching to a mutation callback."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how Try again lets `Parcel` recover from the query error.",
          "keyPoints": [
            "The first `readParcel` call rejects and `throwOnError` sends its error to `Boundary`.",
            "`Boundary` displays Try again instead of `Parcel`.",
            "The click calls the query error `reset` and clears the local boundary state.",
            "Remounting permits another request, which resolves to Delivered."
          ],
          "modelAnswer": "The first `readParcel` request fails, and `throwOnError` makes `Boundary` catch the error during rendering. The boundary replaces `Parcel` with Try again. Clicking it calls the query error `reset` and clears the boundary state so `Parcel` can mount again. The second request succeeds, and the paragraph shows Delivered."
        }
      },
      {
        "id": "tq-suspense-ssr-l1-s3-q15",
        "topicId": "tq-suspense-ssr",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, dehydrate } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readForecast() { await pause(10); return \"Clear\"; }\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  const [snapshotSize, setSnapshotSize] = useState(\"Ready\");\n  async function prepare() {\n    await client.prefetchQuery({ queryKey: [\"forecast\"], queryFn: readForecast });\n    setSnapshotSize(dehydrate(client).queries.length);\n  }\n  return <QueryClientProvider client={client}><p>{snapshotSize}</p><button onClick={prepare}>Prepare forecast</button></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Prepare forecast\"); await wait(70); return text(\"p\"); })()",
        "partA": {
          "ask": "Click Prepare forecast and wait 70 ms. What number does the paragraph show for the dehydrated query count?",
          "accepted": [
            "1",
            "1 query"
          ]
        },
        "partB": {
          "ask": "What does hydration do with a dehydrated query snapshot?",
          "options": [
            "It converts cached query results into markup for a server response.",
            "It converts cached query results into arguments for a mutation.",
            "It restores saved query entries into the receiving client cache.",
            "It restores saved component state into a React error boundary."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-testing-l1-s3-q16",
        "topicId": "tq-testing",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readCertificate() { await pause(100); return \"Approved\"; }\nfunction Certificate() {\n  const certificate = useQuery({ queryKey: [\"certificate\"], queryFn: readCertificate, retry: false });\n  return <p>{certificate.data ?? \"Checking\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Certificate /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(40); const first = text(\"p\"); await wait(120); return first + \",\" + text(\"p\"); })()",
        "partA": {
          "ask": "Wait 40 ms and read the paragraph, then wait another 120 ms and read it again. Give the two texts in order, separated by a comma with no spaces.",
          "accepted": [
            "Checking,Approved"
          ]
        },
        "partB": {
          "ask": "Why use a fresh `QueryClient` for separate query tests?",
          "options": [
            "To share successful query results between unrelated test cases.",
            "To preserve failed request retries between unrelated test cases.",
            "To reuse mounted query observers between unrelated test cases.",
            "To prevent cached query results from influencing other test cases."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-usequery-l1-s3-q17",
        "topicId": "tq-usequery",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readPermit() { await pause(10); return \"Granted\"; }\nfunction Permit() {\n  const permit = useQuery({ queryKey: [\"permit\"], queryFn: readPermit, enabled: false });\n  return <p>{permit.status}:{permit.fetchStatus}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Permit /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(70); return text(\"p\"); })()",
        "partA": {
          "ask": "After 70 ms with no cached permit, what is the paragraph text? Use the displayed colon separator.",
          "accepted": [
            "pending:idle"
          ]
        },
        "partB": {
          "ask": "What does `isLoading` mean in TanStack Query v5?",
          "options": [
            "The query is pending and fetching its initial result via `queryFn`.",
            "The query is successful and is currently refreshing its cached result.",
            "The query is paused and is waiting for restored connectivity.",
            "The query is inactive and is waiting for cache garbage collection."
          ],
          "correct": 0
        }
      },
      {
        "id": "tq-query-keys-l1-s3-q18",
        "topicId": "tq-query-keys",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readGallery() { console.log(\"gallery\"); await pause(10); return \"Landscape\"; }\nfunction Gallery() {\n  useQuery({ queryKey: [\"gallery\", undefined], queryFn: readGallery, staleTime: Infinity });\n  useQuery({ queryKey: [\"gallery\", null], queryFn: readGallery, staleTime: Infinity });\n  return <p>Gallery wall</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Gallery /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(70); return logs().split(\",\").length; })()",
        "partA": {
          "ask": "After 70 ms, how many times has `readGallery` run across the two queries? Answer with a number.",
          "accepted": [
            "1",
            "1 request"
          ]
        },
        "partB": {
          "ask": "Which kind of value is suitable for representing a gallery filter in a query key?",
          "options": [
            "A function closure that reads the filter from an external variable.",
            "A serializable value that describes the gallery filter used by the request.",
            "A component reference that renders the filter inside a dropdown.",
            "A DOM element reference that holds the filter input on the page."
          ],
          "correct": 1
        }
      },
      {
        "id": "tq-stale-gc-l1-s3-q19",
        "topicId": "tq-stale-gc",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readTrail() { console.log(\"trail\"); await pause(10); return \"Ridge\"; }\nfunction Trail() {\n  const trail = useQuery({ queryKey: [\"trail\"], queryFn: readTrail, staleTime: Infinity, gcTime: 1000 });\n  return <p>{trail.data ?? \"Loading\"}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  const [visible, setVisible] = useState(true);\n  return <QueryClientProvider client={client}><button onClick={() => setVisible(v => !v)}>Toggle trail</button>{visible && <Trail />}</QueryClientProvider>;\n}",
        "check": "(async () => { await wait(70); await click(\"Toggle trail\"); await wait(100); await click(\"Toggle trail\"); await wait(70); return text(\"p\") + \";\" + logs().split(\",\").length; })()",
        "partA": {
          "ask": "Wait 70 ms, hide the trail with Toggle trail, wait 100 ms, show it with Toggle trail, then wait 70 ms. Give the paragraph text and total request count, separated by a semicolon with no spaces.",
          "accepted": [
            "Ridge;1"
          ]
        },
        "partB": {
          "ask": "When is a query considered inactive for cache collection?",
          "options": [
            "When it has completed its latest request and has a successful cached result.",
            "When it has exceeded its freshness duration and has stale results.",
            "When it has stopped retrying and has a recorded query request error.",
            "When it has no mounted observers remaining attached to its cache entry."
          ],
          "correct": 3
        }
      },
      {
        "id": "tq-usemutation-l1-s3-q20",
        "topicId": "tq-usemutation",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useMutation } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function redeemCoupon() { await pause(10); throw new Error(\"Expired\"); }\nfunction Coupon() {\n  const coupon = useMutation({ mutationFn: redeemCoupon, retry: false });\n  return <><p>{coupon.status}:{coupon.error?.message ?? \"none\"}</p><button onClick={() => coupon.mutate()}>Redeem</button><button onClick={() => coupon.reset()}>Clear coupon</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Coupon /></QueryClientProvider>;\n}",
        "check": "(async () => { await click(\"Redeem\"); await wait(70); await click(\"Clear coupon\"); await wait(60); return text(\"p\"); })()",
        "partA": {
          "ask": "Click Redeem, wait 70 ms for the error, click Clear coupon, then wait 60 ms. What is the paragraph text? Use the displayed colon separator.",
          "accepted": [
            "idle:none"
          ]
        },
        "partB": {
          "ask": "What does `mutationKey` provide?",
          "options": [
            "A cache address for storing mutation results as shared query data.",
            "A callback that turns mutation request errors into fallback results.",
            "A label for grouping related mutations and applying matching defaults.",
            "A duration for keeping mutation results before they become stale."
          ],
          "correct": 2
        }
      },
      {
        "id": "tq-cache-updates-l1-s3-q21",
        "topicId": "tq-cache-updates",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from \"react\";\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from \"@tanstack/react-query\";\nconst pause = ms => new Promise(resolve => setTimeout(resolve, ms));\nasync function readTools() { await pause(10); return [\"Hammer\"]; }\nfunction Toolbox() {\n  const client = useQueryClient();\n  const tools = useQuery({ queryKey: [\"tools\"], queryFn: readTools, staleTime: Infinity });\n  function addTool() {\n    client.setQueryData([\"tools\"], old => { old.push(\"Saw\"); return old; });\n  }\n  return <><p>{tools.data?.length ?? 0}</p><button onClick={addTool}>Add tool</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Toolbox /></QueryClientProvider>;\n}",
        "check": "(async () => { await wait(70); await click(\"Add tool\"); await wait(70); return text(\"p\"); })()",
        "partA": {
          "ask": "Wait 70 ms, click Add tool once, then wait 70 ms. With no other state changes, what number remains visible in the paragraph?",
          "accepted": [
            "1",
            "1 tool"
          ]
        },
        "partB": {
          "ask": "What input does a functional `setQueryData` updater receive?",
          "options": [
            "The current cached value for the specified query key.",
            "The current query function for the specified query key.",
            "The current observer count for the specified query key.",
            "The current retry delay for the specified query key."
          ],
          "correct": 0
        }
      }
  ],
};
