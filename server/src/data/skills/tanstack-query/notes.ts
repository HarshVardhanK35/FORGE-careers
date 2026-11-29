// The TanStack Query topic notes (16 topics, in the order of data/roadmap.ts, TanStack Query version 5 with React 19): 12 deep notes (4 of them extra deep, 3 with a "How to decide" section) and 4 light notes; 21 syntax forms.
// Written with Codex, then checked: every example was rendered in jsdom with the real library and its clicks, hovers and timers were run, every syntax form was parsed, every link was opened and every fact was read
// against the version 5 documentation. One broken link was removed and one missing package (react-error-boundary) was named by hand. A correction is made here, in the data, with no change to the code.

import type { TopicNotes } from "../../content/types";

export const TANSTACK_QUERY_NOTES: TopicNotes[] = [
    {
      "topicId": "tq-server-vs-client",
      "summary": "Server state belongs to a server; client state belongs to the current screen. Query handles reading and remembering server data.",
      "explanation": [
        {
          "heading": "Two kinds of information",
          "points": [
            "Server state is data kept on a server, such as a saved todo list. Other readers can change it without telling you.",
            "Think of a shared noticeboard: your photograph may stop matching the board. A fetched list is also a copy, not the original.",
            "Client state is information controlled by the current interface, such as an open dialog or an unfinished form. Keep that information nearby.",
            "A cache is a saved copy that can be reused without fetching again. Stale means that copy may be out of date."
          ]
        },
        {
          "heading": "What an effect needs",
          "points": [
            "Fetching means asking for data and waiting for the answer. With useEffect and useState, you must record loading, success, and failure yourself.",
            "A race condition happens when answers arrive in an unexpected order. An older search answer could replace the newest search results.",
            "An effect cleanup can ignore an answer after its request becomes unwanted. That guard alone does not share saved results between components.",
            "Refetching means fetching the same data again to refresh its saved copy. Effects need extra code for that behavior and cache reuse."
          ]
        },
        {
          "heading": "What Query owns",
          "points": [
            "Query manages the saved server copies, request progress, and failures. It can share results and refresh them when configured conditions occur.",
            "In the examples, both fake requests return the same title. The Query version delegates request bookkeeping while the effect version writes it explicitly.",
            "The noticeboard comparison explains why saved data needs refreshing. A successful request tells you what existed then, without promising it stays unchanged.",
            "Query is not a general state store, meaning a place for all shared interface values. Form drafts still belong in React state."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Use Query when screens read shared server data and need reuse or refreshing. Its saved copies reduce repeated request management code.",
            "Use useState for nearby interface values; Context can share them across components. Neither adds server data freshness rules by itself.",
            "Use Redux Toolkit for complex shared client state. RTK Query is its separate fetching tool; consider it when already using that setup.",
            "An interview rule: ask who owns the value before choosing its home. Server copies suit Query; interface choices usually suit React state."
          ]
        },
        {
          "heading": "Follow one value",
          "points": [
            "A saved todo title stays server state after you read it. Its temporary text while editing can be separate client state until saving finishes.",
            "Decide how fresh each server copy needs to be. A frequently changing list may need different refreshing rules from a rarely changing reference list."
          ]
        }
      ],
      "terms": [
        {
          "term": "server state",
          "meaning": "Data stored remotely that other readers can change."
        },
        {
          "term": "client state",
          "meaning": "Information controlled by the current interface."
        },
        {
          "term": "cache",
          "meaning": "A saved copy of data that can be reused."
        },
        {
          "term": "stale",
          "meaning": "Saved data may be out of date and may need refreshing."
        },
        {
          "term": "race condition",
          "meaning": "The result depends on which competing operation finishes first."
        },
        {
          "term": "refetching",
          "meaning": "Fetching the same data again to refresh its saved copy."
        }
      ],
      "examples": [
        {
          "title": "Read a title with an effect",
          "language": "jsx",
          "environment": "browser",
          "code": "import { useEffect, useState } from 'react';\nimport { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nconst client = new QueryClient();\nasync function fetchTitle() { await new Promise(r => setTimeout(r, 80)); return 'Learn Query'; }\nfunction Title() {\n  const [text, setText] = useState('Loading...');\n  useEffect(() => { let ignore = false; fetchTitle().then(value => { if (!ignore) setText(value); }).catch(() => { if (!ignore) setText('Error'); }); return () => { ignore = true; }; }, []);\n  return <p>{text}</p>;\n}\nfunction App() {\n  return <QueryClientProvider client={client}><Title /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import the React hooks for starting work and storing its result.",
            "Step 2: Import the Query setup; useQuery is unused in this effect comparison.",
            "Step 3: Create one client for the surrounding provider.",
            "Step 4: Simulate a title request that finishes after 80 ms.",
            "Step 5: Define the component that reads the title.",
            "Step 6: Store the loading message until the request finishes.",
            "Step 7: Start once, handle success and failure, and ignore answers after cleanup.",
            "Step 8: Show the message stored in React state.",
            "Step 9: Define the runnable App component.",
            "Step 10: Wrap Title in the provider; the effect still manages its own request.",
            "Step 11: At first the page shows \"Loading...\". After the 80 ms timer finishes, it shows \"Learn Query\"."
          ],
          "output": "At first the page shows \"Loading...\". After the 80 ms timer finishes, it shows \"Learn Query\"."
        },
        {
          "title": "Read the same title with Query",
          "language": "jsx",
          "environment": "browser",
          "code": "import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nconst client = new QueryClient();\nasync function fetchTitle() {\n  await new Promise(resolve => setTimeout(resolve, 80));\n  return 'Learn Query';\n}\nfunction Title() {\n  const query = useQuery({ queryKey: ['title'], queryFn: fetchTitle });\n  if (query.isPending) return <p>Loading...</p>;\n  if (query.isError) return <p>Error</p>;\n  return <p>{query.data}</p>;\n}\nfunction App() {\n  return <QueryClientProvider client={client}><Title /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import the Query hook and its required setup.",
            "Step 2: Keep one client available for saved results.",
            "Step 3: Define the same fake title request as before.",
            "Step 4: Wait 80 ms without contacting a server.",
            "Step 5: Return the title as the successful answer.",
            "Step 6: Define the component that reads the title.",
            "Step 7: Ask Query to manage the named title request.",
            "Step 8: Show the loading message before data arrives.",
            "Step 9: Show a failure message if the request fails.",
            "Step 10: Show the returned title after success.",
            "Step 11: Define the runnable App component.",
            "Step 12: Provide the shared client to Title.",
            "Step 13: At first the page shows \"Loading...\". After the 80 ms timer finishes, it shows \"Learn Query\"."
          ],
          "output": "At first the page shows \"Loading...\". After the 80 ms timer finishes, it shows \"Learn Query\"."
        }
      ],
      "keyPoints": [
        "Server data can change without the current screen doing anything.",
        "Query manages copies of server data, including loading, errors, and refreshing.",
        "Query does not replace useState or Context for interface values.",
        "Fetching in an effect requires manual request bookkeeping.",
        "Redux Toolkit manages shared client state; RTK Query handles server data within that ecosystem."
      ],
      "commonMistakes": [
        "Putting every form draft in the Query cache mixes interface ownership with server ownership.",
        "Assuming an effect cleanup also provides caching leaves repeated requests unmanaged.",
        "Treating Redux Toolkit and RTK Query as identical hides their different responsibilities."
      ],
      "links": [
        {
          "title": "Does TanStack Query replace Redux, MobX or other global state managers?",
          "url": "https://tanstack.com/query/latest/docs/framework/react/guides/does-this-replace-client-state",
          "kind": "article",
          "language": "English",
          "why": "Explains where server data management ends and local state begins."
        }
      ]
    },
    {
      "topicId": "tq-queryclient-provider",
      "summary": "QueryClient keeps shared Query data and settings. QueryClientProvider makes that client available to components below it.",
      "syntax": [
        {
          "title": "Create and provide one client",
          "language": "jsx",
          "code": "const queryClient = new QueryClient();\nfunction App() {\n  return <QueryClientProvider client={queryClient}><Todos /></QueryClientProvider>;\n}",
          "parts": [
            {
              "part": "new QueryClient()",
              "meaning": "Creates the object that owns saved queries and their settings."
            },
            {
              "part": "client={queryClient}",
              "meaning": "Makes this same client available to children."
            },
            {
              "part": "<Todos />",
              "meaning": "Places a querying component inside the provider."
            }
          ]
        },
        {
          "title": "Set defaults and override one query",
          "language": "jsx",
          "code": "const queryClient = new QueryClient({\n  defaultOptions: { queries: { staleTime: 60000, gcTime: 300000, retry: 1 } },\n});\nfunction Todos() {\n  const query = useQuery({ queryKey: ['todos'], queryFn: fetchTodos, staleTime: 10000 });\n  return null;\n}",
          "parts": [
            {
              "part": "defaultOptions",
              "meaning": "Holds settings inherited by queries unless a query overrides them."
            },
            {
              "part": "staleTime: 60000",
              "meaning": "Keeps successful data fresh for sixty seconds."
            },
            {
              "part": "gcTime: 300000",
              "meaning": "Allows unused queries to remain for five minutes before removal."
            },
            {
              "part": "retry: 1",
              "meaning": "Tries a failed request one additional time."
            },
            {
              "part": "staleTime: 10000",
              "meaning": "Overrides the client freshness default for this query."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "One shared keeper",
          "points": [
            "QueryClient is the object that owns saved queries and their settings. Think of one library desk keeping the records for every reader.",
            "QueryClientProvider is the wrapper that gives child components access to that client. Put components that read queries somewhere inside this wrapper.",
            "In code, client={queryClient} connects the wrapper to that library desk. Components under different clients do not automatically share their saved records.",
            "Create the client outside the component for a simple browser setup. Rendering again should keep using the same desk and saved records."
          ]
        },
        {
          "heading": "Keep the client stable",
          "points": [
            "A stable client is the same object across renders. Creating new QueryClient() directly during each render replaces the owner of saved results.",
            "Another option is useState(() => new QueryClient()) inside App. The initializer creates the client once for that mounted component.",
            "The component calling a Query hook must itself sit below the provider. Returning a provider does not wrap hooks already called above it.",
            "useQueryClient() returns the nearest provided client. Call it inside a child when a button needs to inspect or change saved queries."
          ]
        },
        {
          "heading": "Choose shared defaults",
          "points": [
            "defaultOptions.queries holds starting settings for queries using this client. An option written on one useQuery call overrides that corresponding client default.",
            "staleTime is how long successful data stays fresh, meaning it is not stale. The browser default is zero, so freshness ends immediately.",
            "gcTime controls removal after a query becomes unused; the browser default is five minutes. It does not set how long data stays fresh.",
            "retry controls additional attempts after failure; browser queries default to three retries. retry: false disables them, useful for immediately seeing a failure."
          ]
        },
        {
          "heading": "Inspect and write v5 calls",
          "points": [
            "Devtools are an inspection panel for queries. Install @tanstack/react-query-devtools separately; place ReactQueryDevtools under the provider during development; its standard export excludes production.",
            "V5 hooks that accept query options use one options object, including useQuery. Do not pass the key and request function as separate arguments.",
            "That object rule does not mean every hook needs an argument. useQueryClient() works without one because it reads the already provided client.",
            "Start with one client near the top of your browser component tree. Add individual overrides only when particular data needs different behavior."
          ]
        },
        {
          "heading": "Read settings separately",
          "points": [
            "A sixty-second staleTime and five-minute gcTime answer different questions. One controls freshness while the other controls removal after nobody uses the query.",
            "The second example reads saved data through useQueryClient without fetching. Its button reaches the same client that originally handled the title request."
          ]
        }
      ],
      "terms": [
        {
          "term": "QueryClient",
          "meaning": "The object that owns saved Query data and shared settings."
        },
        {
          "term": "QueryClientProvider",
          "meaning": "The wrapper that gives its child components access to a QueryClient."
        },
        {
          "term": "staleTime",
          "meaning": "The duration for which successful data stays fresh."
        },
        {
          "term": "gcTime",
          "meaning": "The waiting time before an unused query can be removed."
        },
        {
          "term": "retry",
          "meaning": "An extra attempt after a request fails."
        },
        {
          "term": "devtools",
          "meaning": "A development panel that shows saved queries and their current condition."
        }
      ],
      "examples": [
        {
          "title": "Provide a stable client",
          "language": "jsx",
          "environment": "browser",
          "code": "import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nconst client = new QueryClient();\nasync function fetchTitle() { await new Promise(r => setTimeout(r, 80)); return 'Shared client'; }\nfunction Title() {\n  const query = useQuery({ queryKey: ['title'], queryFn: fetchTitle });\n  return <p>{query.isPending ? 'Loading...' : query.data}</p>;\n}\nfunction App() {\n  return <QueryClientProvider client={client}><Title /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import the client, provider, and reading hook.",
            "Step 2: Create the client outside React rendering so it stays stable.",
            "Step 3: Return a title after an 80 ms fake request.",
            "Step 4: Define a child that will receive the provided client.",
            "Step 5: Read the title through that shared client.",
            "Step 6: Show loading first and the title after success.",
            "Step 7: Define App as the provider boundary.",
            "Step 8: Pass the stable client to every descendant under this wrapper.",
            "Step 9: At first the page shows \"Loading...\". After the 80 ms timer finishes, it shows \"Shared client\"."
          ],
          "output": "At first the page shows \"Loading...\". After the 80 ms timer finishes, it shows \"Shared client\"."
        },
        {
          "title": "Reach the client and override a default",
          "language": "jsx",
          "environment": "browser",
          "code": "import { useState } from 'react';\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from '@tanstack/react-query';\nasync function fetchTitle() {\n  await new Promise(resolve => setTimeout(resolve, 80));\n  return 'Learn Query';\n}\nfunction Title() {\n  const client = useQueryClient();\n  const [saved, setSaved] = useState('Not checked');\n  const query = useQuery({ queryKey: ['title'], queryFn: fetchTitle, staleTime: 10000 });\n  if (query.isPending) return <p>Loading...</p>;\n  return <><p>{query.data}</p><button onClick={() => setSaved(client.getQueryData(['title']))}>Read saved title</button><p>{saved}</p></>;\n}\nfunction App() {\n  const [client] = useState(() => new QueryClient({\n    defaultOptions: { queries: { staleTime: 60000, gcTime: 300000, retry: false } },\n  }));\n  return <QueryClientProvider client={client}><Title /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import useState for the stable client and button message.",
            "Step 2: Import useQueryClient to reach the provider client.",
            "Step 3: Define the title request.",
            "Step 4: Wait 80 ms before returning.",
            "Step 5: Return the saved title.",
            "Step 6: Define the descendant that can read the client.",
            "Step 7: Get the exact client supplied by App.",
            "Step 8: Keep the button result in local state.",
            "Step 9: Override only staleTime; gcTime and retry still come from the client.",
            "Step 10: Wait for data before offering the inspection button.",
            "Step 11: Read the saved title on click; getQueryData reads synchronously without fetching.",
            "Step 12: Define App to own this mounted client.",
            "Step 13: Use the lazy state initializer to avoid creating clients on later renders.",
            "Step 14: Set shared freshness, unused retention, and retry defaults.",
            "Step 15: Provide this stable state value to Title.",
            "Step 16: At first the page shows \"Loading...\". After the 80 ms timer, it shows \"Learn Query\", \"Read saved title\", and \"Not checked\" in order. Clicking \"Read saved title\" changes \"Not checked\" to \"Learn Query\"."
          ],
          "output": "At first the page shows \"Loading...\". After the 80 ms timer, it shows \"Learn Query\", \"Read saved title\", and \"Not checked\" in order. Clicking \"Read saved title\" changes \"Not checked\" to \"Learn Query\"."
        }
      ],
      "keyPoints": [
        "Keep one stable QueryClient for the browser component tree.",
        "Query hooks must run in descendants of QueryClientProvider.",
        "useQueryClient() reaches the nearest provided client.",
        "Per-query settings override the corresponding client defaults.",
        "staleTime controls freshness; gcTime controls unused query removal.",
        "Install the devtools separately for development inspection."
      ],
      "commonMistakes": [
        "Creating a client directly inside every render loses the shared cache owner.",
        "Calling useQuery in the same component above its returned provider leaves that hook outside the provider.",
        "Treating gcTime as freshness time confuses two independent settings."
      ],
      "links": [
        {
          "title": "Important Defaults",
          "url": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults",
          "kind": "article",
          "language": "English",
          "why": "Explains freshness, unused query removal, and retry defaults in short lists."
        }
      ]
    },
    {
      "topicId": "tq-usequery",
      "summary": "useQuery connects a component to saved data and the function that reads it. Its result tells you what to show while that work happens.",
      "syntax": [
        {
          "title": "Read data and its condition",
          "language": "jsx",
          "code": "const { data, error, status, isPending, isError, isSuccess, isFetching, fetchStatus } = useQuery({\n  queryKey: ['todos'],\n  queryFn: fetchTodos,\n  retry: false,\n});",
          "parts": [
            {
              "part": "queryKey: ['todos']",
              "meaning": "Names the data that this component wants to read."
            },
            {
              "part": "queryFn: fetchTodos",
              "meaning": "Supplies the promise-returning function that reads those todos."
            },
            {
              "part": "data",
              "meaning": "Contains the successful answer when available."
            },
            {
              "part": "error",
              "meaning": "Contains the reported failure when one exists."
            },
            {
              "part": "isPending",
              "meaning": "Tells you the query is pending, usually because it has no data yet."
            },
            {
              "part": "isFetching",
              "meaning": "Tells you a request is currently running, including a refresh."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Ask for one named answer",
          "points": [
            "A query is a named request to read data. useQuery connects a React component to that request and updates the component as results change.",
            "Think of ordering soup with a numbered ticket at a busy counter. The ticket identifies your order; the kitchen works while you watch for its answer.",
            "queryKey is the array naming the requested data. queryFn is the function that reads it, like the kitchen preparing the ticketed order.",
            "Write useQuery({ queryKey, queryFn }) with one options object. The provider supplies the client, so your component can concentrate on showing the answer."
          ]
        },
        {
          "heading": "Return data or report failure",
          "points": [
            "The queryFn returns a promise that resolves with data. Return the answer itself, rather than starting work without returning the promise that represents it.",
            "A successful answer cannot be undefined, even when the request itself completed without a connection problem. Use null for valid missing data, and decide which message represents that result.",
            "For failure, throw an Error or return a rejected promise. Query cannot recognize a failure if your function returns an ordinary error-shaped object.",
            "A caught error needs to be thrown again if the request failed. Logging it and returning fallback data makes Query treat that return as success."
          ]
        },
        {
          "heading": "Choose a screen from the result",
          "points": [
            "status describes the query result: pending, error, or success. These are mutually exclusive labels, so one query has only one status at a time.",
            "data holds the successful answer; error holds the reported failure. Before the first answer, data is normally undefined, so avoid reading its properties early.",
            "isPending, isError, and isSuccess are boolean checks for those three labels, rather than separate states you must update yourself. Check pending first, then error, then show data in a simple screen.",
            "V5 uses isPending for the older no-data loading meaning. isLoading still exists, but means isPending and isFetching together; it is a narrower condition."
          ]
        },
        {
          "heading": "Separate results from activity",
          "points": [
            "fetchStatus describes request activity, using fetching, paused, or idle. Fetching means a request is running; idle means no request is currently running or waiting.",
            "Paused means Query wants to fetch but cannot proceed yet. Under the default network behavior, being offline can pause a request before its first answer.",
            "isFetching is true when fetchStatus is fetching, including later refreshes. A query can therefore have status success while a new request runs beside existing data.",
            "A background refresh means fetching again while keeping existing data visible and available for the reader to use. Show a small refreshing message instead of hiding an already useful list completely."
          ]
        },
        {
          "heading": "Reuse one shared answer",
          "points": [
            "An ordinary component rerender, such as changing an unrelated counter, does not automatically mean another request. Query keeps watching the same named data instead of fetching just because JSX ran again.",
            "Two components using the same key and client share the saved data. When they mount during one running request, they share that request too.",
            "A later component can receive saved data immediately. If that data is stale, its mount can also start a refresh with the default settings.",
            "In the shared-reader example, a positive staleTime keeps later rerenders quiet. Both readers show the same answer, like two people checking the same ticket."
          ]
        },
        {
          "heading": "Recognize the common error bug",
          "points": [
            "A response status such as 500 signals a server failure, but browser fetch does not automatically reject for that status. Check response.ok and throw.",
            "The third example compares an unchecked fake response with a checked one, using separate keys to keep their results independent. Only the checked version reports an error, because it rejects the failed response.",
            "queryFn receives a context object containing queryKey and signal. The signal is an AbortSignal, an object that tells compatible request code to stop unwanted work.",
            "V5 removed useQuery callbacks onSuccess, onError, and onSettled. Show request state through the returned fields; retry settings determine when repeated failures finally become errors."
          ]
        }
      ],
      "terms": [
        {
          "term": "query",
          "meaning": "A named read operation that Query manages."
        },
        {
          "term": "queryKey",
          "meaning": "The array naming the saved data a query reads."
        },
        {
          "term": "queryFn",
          "meaning": "The function returning the promise for the requested data."
        },
        {
          "term": "status",
          "meaning": "The result label: pending, error, or success."
        },
        {
          "term": "fetchStatus",
          "meaning": "The activity label: fetching, paused, or idle."
        },
        {
          "term": "AbortSignal",
          "meaning": "An object that tells compatible request code when its work should stop."
        }
      ],
      "examples": [
        {
          "title": "See the result and activity together",
          "language": "jsx",
          "environment": "browser",
          "code": "import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nconst client = new QueryClient();\nasync function fetchTitle() { await new Promise(r => setTimeout(r, 80)); return 'Learn Query'; }\nfunction Title() {\n  const q = useQuery({ queryKey: ['title'], queryFn: fetchTitle });\n  return <p>{q.status}/{q.fetchStatus}: {q.isPending ? 'Loading...' : q.data}</p>;\n}\nfunction App() {\n  return <QueryClientProvider client={client}><Title /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import the reading hook with its setup.",
            "Step 2: Keep the client shared across Title renders.",
            "Step 3: Resolve a title after the fake 80 ms request.",
            "Step 4: Define the component observing the request.",
            "Step 5: Associate the title key with the promise-returning function.",
            "Step 6: Show both result status and request activity before the data message.",
            "Step 7: Define the runnable App component.",
            "Step 8: Make the client available to Title.",
            "Step 9: At first the page shows \"pending/fetching: Loading...\". After the 80 ms timer, it shows \"success/idle: Learn Query\"."
          ],
          "output": "At first the page shows \"pending/fetching: Loading...\". After the 80 ms timer, it shows \"success/idle: Learn Query\"."
        },
        {
          "title": "Two readers share requests and refreshes",
          "language": "jsx",
          "environment": "browser",
          "code": "import { useState } from 'react';\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from '@tanstack/react-query';\nconst client = new QueryClient();\nlet calls = 0;\nasync function fetchTitle() {\n  const number = ++calls;\n  console.log('request', number);\n  await new Promise(resolve => setTimeout(resolve, 80));\n  return 'Title ' + number;\n}\nfunction Reader({ label }) {\n  const q = useQuery({ queryKey: ['title'], queryFn: fetchTitle, staleTime: 60000 });\n  return <p>{label}: {q.isPending ? 'Loading...' : q.data} ({q.status}/{q.fetchStatus})</p>;\n}\nfunction Panel() {\n  const client = useQueryClient();\n  const [count, setCount] = useState(0);\n  return <><Reader label=\"A\" /><Reader label=\"B\" /><button onClick={() => setCount(count + 1)}>Rerender {count}</button><button onClick={() => client.refetchQueries({ queryKey: ['title'] })}>Refresh</button></>;\n}\nfunction App() {\n  return <QueryClientProvider client={client}><Panel /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import local state to force an ordinary rerender.",
            "Step 2: Import the hook that reaches the client for the refresh button.",
            "Step 3: Create the shared client.",
            "Step 4: Count actual request starts separately from component renders.",
            "Step 5: Define the shared request function.",
            "Step 6: Capture this request number before waiting.",
            "Step 7: Log once for each request, making sharing visible.",
            "Step 8: Wait 80 ms so the loading and refreshing screens are visible.",
            "Step 9: Return the title containing this request number.",
            "Step 10: Define one reader that can be used twice.",
            "Step 11: Use the identical key and keep its successful answer fresh for sixty seconds.",
            "Step 12: Show each reader label with the result and request activity.",
            "Step 13: Define the controls around the two readers.",
            "Step 14: Reach their shared client.",
            "Step 15: Track the unrelated rerender count.",
            "Step 16: Render both readers and buttons for an ordinary rerender and an explicit refresh.",
            "Step 17: Define the runnable App component.",
            "Step 18: Provide one client for both readers and controls.",
            "Step 19: Initially, the paragraphs show \"A: Loading... (pending/fetching)\" and \"B: Loading... (pending/fetching)\"; buttons show \"Rerender 0\" and \"Refresh\". Console: \"request 1\". After 80 ms, paragraphs show \"A: Title 1 (success/idle)\" and \"B: Title 1 (success/idle)\". Clicking \"Rerender 0\" changes its text to \"Rerender 1\" without another request. Clicking \"Refresh\" keeps Title 1 visible in both paragraphs with \"(success/fetching)\" and logs \"request 2\". After 80 ms, both show Title 2 with \"(success/idle)\"."
          ],
          "output": "Initially, the paragraphs show \"A: Loading... (pending/fetching)\" and \"B: Loading... (pending/fetching)\"; buttons show \"Rerender 0\" and \"Refresh\". Console: \"request 1\". After 80 ms, paragraphs show \"A: Title 1 (success/idle)\" and \"B: Title 1 (success/idle)\". Clicking \"Rerender 0\" changes its text to \"Rerender 1\" without another request. Clicking \"Refresh\" keeps Title 1 visible in both paragraphs with \"(success/fetching)\" and logs \"request 2\". After 80 ms, both show Title 2 with \"(success/idle)\"."
        },
        {
          "title": "Bug and fix: reject a failed response",
          "language": "jsx",
          "environment": "browser",
          "code": "import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nconst client = new QueryClient({ defaultOptions: { queries: { retry: false } } });\nasync function fetchTitle({ queryKey }) {\n  await new Promise(resolve => setTimeout(resolve, 80));\n  const response = { ok: false, body: 'Unavailable' };\n  if (queryKey[1] && !response.ok) throw new Error(response.body);\n  return response.body;\n}\nfunction Reader({ fixed }) {\n  const q = useQuery({ queryKey: ['title', fixed], queryFn: fetchTitle });\n  const message = q.isPending ? 'Loading...' : q.isError ? q.error.message : q.data;\n  return <p>{fixed ? 'Fix' : 'Bug'}: {q.status} {message}</p>;\n}\nfunction App() {\n  return <QueryClientProvider client={client}><Reader fixed={false} /><Reader fixed={true} /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import the reading hook and setup.",
            "Step 2: Disable retries so the failure appears after one attempt.",
            "Step 3: Read the fixed flag from the query function context key.",
            "Step 4: Simulate an 80 ms response delay.",
            "Step 5: Create a failed response without using the network.",
            "Step 6: Reject the failed response only for the fixed reader.",
            "Step 7: Demonstrate the bug: returning a failed response body counts as success.",
            "Step 8: Define a reader for either behavior.",
            "Step 9: Keep the bug and fix in separate entries using their flags.",
            "Step 10: Choose loading text, the reported error, or successful data.",
            "Step 11: Show the result status so the mistaken success is visible.",
            "Step 12: Define the runnable App component.",
            "Step 13: Run the unchecked and checked readers side by side.",
            "Step 14: At first the page shows \"Bug: pending Loading...\" and \"Fix: pending Loading...\". After the 80 ms timers, it shows \"Bug: success Unavailable\" and \"Fix: error Unavailable\"."
          ],
          "output": "At first the page shows \"Bug: pending Loading...\" and \"Fix: pending Loading...\". After the 80 ms timers, it shows \"Bug: success Unavailable\" and \"Fix: error Unavailable\"."
        }
      ],
      "keyPoints": [
        "useQuery takes one options object containing queryKey and queryFn.",
        "A query function must return data or reject; undefined is not successful data.",
        "status describes the result; fetchStatus describes request activity.",
        "isPending means pending; isFetching also covers background refreshes.",
        "Matching keys under one client share data and a currently running request.",
        "Check failed response statuses and throw so Query can report errors."
      ],
      "commonMistakes": [
        "Returning an error message from queryFn records a successful string instead of a failed request.",
        "Using isFetching to replace all data with loading text hides useful data during refreshes.",
        "Assuming every later mount avoids fetching ignores the default staleTime of zero.",
        "Using removed useQuery callbacks copies an older API into v5."
      ],
      "links": [
        {
          "title": "Queries",
          "url": "https://tanstack.com/query/latest/docs/framework/react/guides/queries",
          "kind": "article",
          "language": "English",
          "why": "Introduces the request shape and explains result status versus fetch activity."
        }
      ]
    },
    {
      "topicId": "tq-query-keys",
      "summary": "Query keys decide which saved answer a component reads. Include every changing input that affects that answer so different requests cannot borrow the wrong data.",
      "syntax": [
        {
          "title": "Include every changing request input",
          "language": "jsx",
          "code": "const query = useQuery({\n  queryKey: ['todos', { status, page }],\n  queryFn: () => fetchTodos({ status, page }),\n});",
          "parts": [
            {
              "part": "['todos', { status, page }]",
              "meaning": "Identifies one todo result for this status and page."
            },
            {
              "part": "status",
              "meaning": "Distinguishes lists filtered by completion status."
            },
            {
              "part": "page",
              "meaning": "Distinguishes separate result pages."
            },
            {
              "part": "queryFn: () => fetchTodos({ status, page })",
              "meaning": "Reads the same inputs that the key describes."
            }
          ]
        },
        {
          "title": "Group list and detail keys",
          "language": "jsx",
          "code": "const listKey = ['todos', 'list', { status, page }];\nconst detailKey = ['todos', 'detail', todoId];\nqueryClient.invalidateQueries({ queryKey: ['todos'] });\nqueryClient.invalidateQueries({ queryKey: listKey, exact: true });",
          "parts": [
            {
              "part": "['todos', 'list', { status, page }]",
              "meaning": "Groups lists while separating each filter and page."
            },
            {
              "part": "['todos', 'detail', todoId]",
              "meaning": "Gives each individual todo its own entry."
            },
            {
              "part": "queryKey: ['todos']",
              "meaning": "Matches the whole todo group by its shared beginning."
            },
            {
              "part": "exact: true",
              "meaning": "Matches only the complete supplied key."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Give each answer the right address",
          "points": [
            "A name must distinguish the answer you want from every different answer. Two todo pages need different names even when they use one request function.",
            "Think of labeled filing drawers: putting two customers under one label mixes their papers. A missing query input can similarly mix saved answers.",
            "Use an array such as ['todos', 1] for one todo. The first item names the subject; later items explain which answer belongs there.",
            "Different keys create separate saved entries under the same client, allowing each page to keep its own answer and freshness information. Two components using an equal key intentionally read the same entry, regardless of component names."
          ]
        },
        {
          "heading": "Understand value comparison",
          "points": [
            "Stable hashing means turning key values into a consistent identifying string. For ordinary JSON-safe values, equal contents identify the same entry without identical object references.",
            "Creating ['todos', { page: 1 }] during every render is fine, even when unrelated local state changes repeatedly. A new array or plain object does not automatically create different saved data.",
            "Plain object property order does not matter: { status, page } and { page, status } identify the same options. Their property values still matter.",
            "Array item order does matter: ['todos', 1, 'open'] differs from ['todos', 'open', 1]. Also, the number 1 differs from the string '1'."
          ]
        },
        {
          "heading": "Use values that can become JSON",
          "points": [
            "Serializable means a value can be represented as JSON text. Choose strings, numbers, booleans, null, arrays, and plain objects that clearly describe the request.",
            "Avoid functions, circular objects, and browser elements in keys. They cannot serve as clear JSON descriptions, and some cannot be converted to JSON at all.",
            "Do not use undefined as an important distinction inside an object when another caller leaves the property out entirely. JSON leaves that property out, so it may identify the same saved entry.",
            "Keep key values consistent across callers. If one caller uses a numeric identifier and another uses its string form, they will read different entries."
          ]
        },
        {
          "heading": "Let changing inputs choose the request",
          "points": [
            "A dependency is an input that affects a result. Put every changing request dependency in the key, including filters, page numbers, and selected item identifiers.",
            "For fetchTodos({ status, page }), use ['todos', { status, page }]. Both values affect which list returns, so both belong on its drawer label.",
            "Changing a key makes useQuery watch the newly named entry. An enabled query fetches when needed; fresh saved data can satisfy it without another request.",
            "Changing only the queryFn function does not give data a new identity or automatically request a newly selected filter. That function can read another filter while the unchanged key still points at yesterday's selection."
          ]
        },
        {
          "heading": "Group related answers",
          "points": [
            "Hierarchical keys arrange broad groups before specific details. For example, ['todos', 'list', { status, page }] and ['todos', 'detail', todoId] keep different shapes apart.",
            "A prefix is the beginning of a key. Matching ['todos'] can select both list and detail entries, including a simple key such as ['todos', 1].",
            "Invalidation marks matching entries stale, meaning they may need refreshing. invalidateQueries normally also refreshes matching active queries; unused matches wait until needed again.",
            "Filters are conditions selecting entries for client operations. Add exact: true when you want only the complete supplied key, instead of all matching longer keys."
          ]
        },
        {
          "heading": "Spot and fix the missing input",
          "points": [
            "The third example deliberately omits status from one reader's key. Changing the selected status leaves that reader showing the previous list under an unchanged name.",
            "The fixed reader includes status, so selecting done watches a different entry. It shows loading for that missing entry, then the matching done list.",
            "In the paging example, returning to a fresh earlier page uses its saved answer immediately. Refreshing the list prefix requests current data for the active page.",
            "An interview check is to compare every changing queryFn input with the key. If two answers could differ, their names must preserve that difference too."
          ]
        }
      ],
      "terms": [
        {
          "term": "stable hashing",
          "meaning": "Converting key values into a consistent string used to identify an entry."
        },
        {
          "term": "serializable",
          "meaning": "Representable as JSON text without losing distinctions needed by the request."
        },
        {
          "term": "dependency",
          "meaning": "An input that affects which result a request returns."
        },
        {
          "term": "hierarchical key",
          "meaning": "A key arranged from a broad group to more specific details."
        },
        {
          "term": "invalidation",
          "meaning": "Marking matching saved data stale so it may need refreshing."
        },
        {
          "term": "prefix",
          "meaning": "The beginning of a key used to match a related group of entries."
        }
      ],
      "examples": [
        {
          "title": "Identify one todo",
          "language": "jsx",
          "environment": "browser",
          "code": "import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nconst client = new QueryClient();\nasync function fetchTodo({ queryKey }) { await new Promise(r => setTimeout(r, 80)); return 'Todo ' + queryKey[1]; }\nfunction Todo() {\n  const q = useQuery({ queryKey: ['todos', 1], queryFn: fetchTodo });\n  return <p>{q.isPending ? 'Loading...' : q.data}</p>;\n}\nfunction App() {\n  return <QueryClientProvider client={client}><Todo /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import the reading hook and setup.",
            "Step 2: Create the shared client.",
            "Step 3: Read the identifier from the context key and return its title after 80 ms.",
            "Step 4: Define the component for one todo.",
            "Step 5: Use an array whose subject and identifier name one answer.",
            "Step 6: Show loading before the specifically named todo arrives.",
            "Step 7: Define the runnable App component.",
            "Step 8: Provide the client to Todo.",
            "Step 9: At first the page shows \"Loading...\". After the 80 ms timer, it shows \"Todo 1\"."
          ],
          "output": "At first the page shows \"Loading...\". After the 80 ms timer, it shows \"Todo 1\"."
        },
        {
          "title": "Separate pages and refresh their group",
          "language": "jsx",
          "environment": "browser",
          "code": "import { useState } from 'react';\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from '@tanstack/react-query';\nconst client = new QueryClient();\nasync function fetchTodos({ queryKey }) {\n  const page = queryKey[2].page;\n  console.log('page request', page);\n  await new Promise(resolve => setTimeout(resolve, 80));\n  return 'Task ' + page;\n}\nfunction Todos() {\n  const [page, setPage] = useState(1);\n  const client = useQueryClient();\n  const q = useQuery({ queryKey: ['todos', 'list', { page }], queryFn: fetchTodos, staleTime: 60000 });\n  return <><p>Page {page}: {q.isPending ? 'Loading...' : q.data}{q.isFetching && !q.isPending ? ' (refreshing)' : ''}</p><button onClick={() => setPage(2)}>Next</button><button onClick={() => setPage(1)}>Back</button><button onClick={() => client.invalidateQueries({ queryKey: ['todos', 'list'] })}>Refresh lists</button></>;\n}\nfunction App() {\n  return <QueryClientProvider client={client}><Todos /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import local state to choose a page.",
            "Step 2: Import client access for the invalidation button.",
            "Step 3: Create one client holding both page entries.",
            "Step 4: Define the request function using its key context.",
            "Step 5: Extract the page from the third key item.",
            "Step 6: Log the page whose data is actually requested.",
            "Step 7: Wait 80 ms for the fake page request.",
            "Step 8: Return a different task for each page.",
            "Step 9: Define the page selector and list.",
            "Step 10: Start on page one.",
            "Step 11: Reach the shared client for grouped operations.",
            "Step 12: Include the page in a hierarchical key and keep each answer fresh for sixty seconds.",
            "Step 13: Show page data and controls; the list prefix matches every saved list page.",
            "Step 14: Define the runnable App component.",
            "Step 15: Provide the client to Todos.",
            "Step 16: Initially, the page shows \"Page 1: Loading...\" and buttons \"Next\", \"Back\", \"Refresh lists\"; console logs \"page request 1\". After 80 ms, it shows \"Page 1: Task 1\". Clicking \"Next\" shows \"Page 2: Loading...\" and logs \"page request 2\"; after 80 ms it shows \"Page 2: Task 2\". Clicking \"Back\" immediately shows \"Page 1: Task 1\" without another request. Clicking \"Refresh lists\" shows \"Page 1: Task 1 (refreshing)\" and logs \"page request 1\"; after 80 ms it returns to \"Page 1: Task 1\". Button labels stay unchanged."
          ],
          "output": "Initially, the page shows \"Page 1: Loading...\" and buttons \"Next\", \"Back\", \"Refresh lists\"; console logs \"page request 1\". After 80 ms, it shows \"Page 1: Task 1\". Clicking \"Next\" shows \"Page 2: Loading...\" and logs \"page request 2\"; after 80 ms it shows \"Page 2: Task 2\". Clicking \"Back\" immediately shows \"Page 1: Task 1\" without another request. Clicking \"Refresh lists\" shows \"Page 1: Task 1 (refreshing)\" and logs \"page request 1\"; after 80 ms it returns to \"Page 1: Task 1\". Button labels stay unchanged."
        },
        {
          "title": "Bug and fix: include the selected filter",
          "language": "jsx",
          "environment": "browser",
          "code": "import { useState } from 'react';\nimport { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nconst client = new QueryClient();\nasync function fetchTodos(status) {\n  await new Promise(resolve => setTimeout(resolve, 80));\n  return status === 'open' ? 'Open todo' : 'Done todo';\n}\nfunction Reader({ status, fixed }) {\n  const queryKey = fixed ? ['todos', 'fix', status] : ['todos', 'bug'];\n  const q = useQuery({ queryKey, queryFn: () => fetchTodos(status), staleTime: 60000 });\n  return <p>{fixed ? 'Fix' : 'Bug'}: {q.isPending ? 'Loading...' : q.data}</p>;\n}\nfunction Panel() {\n  const [status, setStatus] = useState('open');\n  return <><p>Selected: {status}</p><Reader status={status} fixed={false} /><Reader status={status} fixed={true} /><button onClick={() => setStatus('done')}>Show done</button></>;\n}\nfunction App() {\n  return <QueryClientProvider client={client}><Panel /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import local state to change the selected filter.",
            "Step 2: Import Query setup and the reading hook.",
            "Step 3: Create the client for both readers.",
            "Step 4: Define a request whose answer depends on status.",
            "Step 5: Delay each fake answer by 80 ms.",
            "Step 6: Return the todo matching the requested status.",
            "Step 7: Define a reader with either the bug or its fix.",
            "Step 8: Include status only in the fixed key; the buggy key never changes with status.",
            "Step 9: Both request functions use status, so omitting it gives the buggy reader the wrong identity.",
            "Step 10: Show each reader label and its currently saved answer.",
            "Step 11: Define the shared filter controls.",
            "Step 12: Start with the open filter.",
            "Step 13: Update both reader props when the done button is clicked.",
            "Step 14: Define the runnable App component.",
            "Step 15: Provide one client around both readers.",
            "Step 16: At first the page shows \"Selected: open\", \"Bug: Loading...\", \"Fix: Loading...\", and \"Show done\". After 80 ms it shows \"Bug: Open todo\" and \"Fix: Open todo\". Clicking \"Show done\" changes the selection to \"Selected: done\"; the buggy reader keeps \"Bug: Open todo\" while the fixed reader shows \"Fix: Loading...\". After 80 ms, the fixed reader shows \"Fix: Done todo\"; the buggy reader still shows \"Bug: Open todo\". The button stays \"Show done\"."
          ],
          "output": "At first the page shows \"Selected: open\", \"Bug: Loading...\", \"Fix: Loading...\", and \"Show done\". After 80 ms it shows \"Bug: Open todo\" and \"Fix: Open todo\". Clicking \"Show done\" changes the selection to \"Selected: done\"; the buggy reader keeps \"Bug: Open todo\" while the fixed reader shows \"Fix: Loading...\". After 80 ms, the fixed reader shows \"Fix: Done todo\"; the buggy reader still shows \"Bug: Open todo\". The button stays \"Show done\"."
        }
      ],
      "keyPoints": [
        "Keys are arrays identifying data within one client.",
        "For JSON-safe plain values, equal key contents share an entry without equal object references.",
        "Object property order does not matter; array item order does.",
        "Include every changing input that affects the returned data.",
        "Changing keys selects different data and fetches when needed.",
        "Hierarchical prefixes support grouped operations; exact: true narrows matching."
      ],
      "commonMistakes": [
        "Leaving a filter out of the key can show a previous filter's saved answer.",
        "Using a string key instead of an array breaks the required top-level key shape.",
        "Mixing numeric and string identifiers creates separate entries for what you intended as one item.",
        "Using functions or undefined properties as meaningful key distinctions can lose the intended identity."
      ],
      "links": [
        {
          "title": "Query Keys",
          "url": "https://tanstack.com/query/latest/docs/framework/react/guides/query-keys",
          "kind": "article",
          "language": "English",
          "why": "Shows small array keys, object ordering rules, and request dependencies."
        }
      ]
    },
    {
      "topicId": "tq-stale-gc",
      "summary": "staleTime controls how long a result stays fresh. gcTime controls how long an unused result stays available for reuse.",
      "syntax": [
        {
          "title": "Choose freshness and unused storage time",
          "language": "jsx",
          "code": "const todos = useQuery({\n  queryKey: ['todos'],\n  queryFn: fetchTodos,\n  staleTime: 60 * 1000,\n  gcTime: 5 * 60 * 1000,\n});",
          "parts": [
            {
              "part": "staleTime: 60 * 1000",
              "meaning": "Treat successfully fetched data as fresh for one minute."
            },
            {
              "part": "gcTime: 5 * 60 * 1000",
              "meaning": "Keep an unused entry for five minutes before removing it."
            },
            {
              "part": "queryKey: ['todos']",
              "meaning": "Apply these settings to the todos query."
            }
          ]
        },
        {
          "title": "Keep data fresh but allow manual invalidation",
          "language": "jsx",
          "code": "const todos = useQuery({\n  queryKey: ['todos'], queryFn: fetchTodos, staleTime: Infinity,\n});\nqueryClient.invalidateQueries({ queryKey: ['todos'] });",
          "parts": [
            {
              "part": "staleTime: Infinity",
              "meaning": "Do not mark data stale merely because time passes."
            },
            {
              "part": "queryClient.invalidateQueries({ queryKey: ['todos'] })",
              "meaning": "Mark matching entries stale and normally refetch active enabled queries."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Two separate questions",
          "points": [
            "Think of a newspaper kept on a shelf: its news can become old while the paper remains available to read. Query separates those questions too.",
            "Fresh means Query still trusts the saved result for normal automatic fetching decisions. staleTime sets this freshness period in milliseconds after a successful update.",
            "Stale means the saved result may need checking again when a suitable trigger occurs. The result can still be shown immediately while that check happens.",
            "Inactive means no component is currently using the entry. Garbage collection means removing that unused entry from memory after its gcTime period expires."
          ]
        },
        {
          "heading": "Follow one entry",
          "points": [
            "On the first visit, fetching begins because there is no saved result to show. The successful response creates available data under the query key.",
            "That data stays fresh until its staleTime ends, unless you mark it stale earlier. Expiring this period alone does not start another request.",
            "With the browser default staleTime of zero, data becomes stale immediately after success. This does not mean every render starts another request automatically.",
            "When the last reader unmounts, the unused storage timer begins. The browser default gcTime is five minutes; v4 called this option cacheTime instead."
          ]
        },
        {
          "heading": "Read a simple timeline",
          "points": [
            "Suppose a result arrives at second zero with staleTime set to sixty seconds. Another reader mounting at second twenty can use that fresh result directly.",
            "At second sixty, the saved result becomes stale but remains available. If no fetching trigger happens, the screen can continue showing exactly that result.",
            "If the last reader leaves at second ninety, five minutes of default unused storage begin. Deletion is expected around second three hundred ninety.",
            "A reader returning before deletion can reuse the saved result. Returning after deletion requires loading again because the previous entry is no longer available."
          ]
        },
        {
          "heading": "When checking happens",
          "points": [
            "By default, stale enabled queries can refetch when another reader mounts, the window becomes visible again, or the connection returns. These triggers are configurable.",
            "During a background refetch, a later request runs while the previous successful value stays visible. This keeps useful information on screen during the wait.",
            "This approach is called stale-while-revalidate: show an existing result while checking for a newer one. In the examples, Updating identifies that extra request.",
            "Freshness prevents normal staleness-based checks from these triggers. Explicit refetch calls and configured polling can still request data even while it remains fresh."
          ]
        },
        {
          "heading": "Choose deliberate freshness",
          "points": [
            "Set staleTime to Infinity when elapsed time should never make data stale. It does not promise the server value will actually remain unchanged forever.",
            "Invalidation means deliberately marking a saved result stale before its freshness time ends. invalidateQueries normally also starts background fetching for matching active enabled queries.",
            "Invalidation still works with staleTime set to Infinity. An unused matching entry is normally marked stale without fetching immediately, ready for its next reader.",
            "Like replacing an old newspaper when you know news changed, Reload requests a newer note. It changes freshness without first throwing the saved note away."
          ]
        },
        {
          "heading": "Fix the timer mix-up",
          "points": [
            "Increasing gcTime does not reduce repeated checks when readers return to stale data that was saved during an earlier visit. Set staleTime according to how long the result can reasonably be trusted before another automatic check should become possible.",
            "Conversely, Infinity freshness can keep old information through normal return visits even when the underlying server has changed several times. Choose a finite staleTime or invalidate after a known change when updates matter to the person reading that information.",
            "A short gcTime can remove unused data while it would otherwise still be fresh according to the chosen freshness period. Set unused storage long enough for the return visits you expect when people move between related screens during a task.",
            "The examples shorten unused storage to demonstrate removal quickly without waiting several minutes between leaving the note and returning again. Real settings usually use seconds or minutes, chosen separately for acceptable age and expected reuse."
          ]
        }
      ],
      "terms": [
        {
          "term": "fresh",
          "meaning": "A saved result is still trusted for normal staleness-based refetch decisions."
        },
        {
          "term": "stale",
          "meaning": "A saved result is eligible for another check when an appropriate trigger happens."
        },
        {
          "term": "inactive",
          "meaning": "An entry has no current component readers."
        },
        {
          "term": "garbage collection",
          "meaning": "Query removes an unused entry after its configured storage time."
        },
        {
          "term": "invalidation",
          "meaning": "You deliberately mark a saved result stale."
        },
        {
          "term": "stale-while-revalidate",
          "meaning": "You show saved data while requesting a newer result."
        }
      ],
      "examples": [
        {
          "title": "Fresh until you ask again",
          "language": "jsx",
          "environment": "browser",
          "code": "import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nconst client = new QueryClient();\nlet calls = 0;\nconst fetchNote = async () => { await new Promise(r => setTimeout(r, 80)); return `Note ${++calls}`; };\nfunction Note() {\n  const q = useQuery({ queryKey: ['note'], queryFn: fetchNote, staleTime: Infinity });\n  return <div><p>{q.data ?? 'Loading...'}</p><button onClick={() => q.refetch()}>Refresh</button></div>;\n}\nexport default function App() {\n  return <QueryClientProvider client={client}><Note /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import the tools used to give this query an unlimited freshness time.",
            "Step 2: Keep one client so its stored result survives component renders.",
            "Step 3: Count successful requests so a manual refresh visibly changes the result.",
            "Step 4: Wait 80 milliseconds, then return a numbered note without contacting a server.",
            "Step 5: Put the freshness example in its own component.",
            "Step 6: Keep this result fresh until it is manually invalidated.",
            "Step 7: Keep the note visible and let Refresh request another value even while it is fresh.",
            "Step 8: Define the component that contains this example.",
            "Step 9: Connect the note to the same client throughout the example.",
            "Step 10: The screen shows Note 1 after loading, keeps it during Refresh, and then shows Note 2."
          ],
          "output": "At first the paragraph shows \"Loading...\" and the button says \"Refresh\". After the 80 ms request, the paragraph shows \"Note 1\". Click \"Refresh\": \"Note 1\" remains during the request. After another 80 ms, it becomes \"Note 2\". The button always says \"Refresh\"."
        },
        {
          "title": "Hide, reuse, refresh, and forget",
          "language": "jsx",
          "environment": "browser",
          "code": "import { useState } from 'react';\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient } from '@tanstack/react-query';\nconst client = new QueryClient();\nlet calls = 0;\nconst fetchNote = async () => { await new Promise(r => setTimeout(r, 80)); return `Note ${++calls}`; };\nfunction Note() {\n  const cache = useQueryClient();\n  const q = useQuery({ queryKey: ['note'], queryFn: fetchNote, staleTime: Infinity, gcTime: 100 });\n  return <div><p>{q.data ?? 'Loading...'}{q.isFetching && !q.isPending ? ' Updating' : ''}</p>\n    <button onClick={() => cache.invalidateQueries({ queryKey: ['note'] })}>Reload</button></div>;\n}\nfunction Page() {\n  const [show, setShow] = useState(true);\n  return <><button onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>{show && <Note />}</>;\n}\nexport default function App() {\n  return <QueryClientProvider client={client}><Page /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import state for showing and hiding the component that uses the query.",
            "Step 2: Import the client access hook for manual invalidation.",
            "Step 3: Keep the same stored entries while the note is hidden.",
            "Step 4: Count requests to distinguish reuse from fetching again.",
            "Step 5: Return the next note after an 80 millisecond wait.",
            "Step 6: Define the component whose presence keeps the entry in use.",
            "Step 7: Reach the client that will mark the note stale.",
            "Step 8: Keep data fresh indefinitely but remove the unused entry after 100 milliseconds.",
            "Step 9: Keep stored data visible and add Updating during a later request.",
            "Step 10: Reload marks the active note stale and starts another request despite Infinity.",
            "Step 11: Keep the visibility control outside the component that reads the note.",
            "Step 12: Start with the note in use.",
            "Step 13: Hide unmounts the reader, while Show mounts it again.",
            "Step 14: Define the example entry component.",
            "Step 15: Keep the provider mounted while the note reader comes and goes.",
            "Step 16: The screen reuses Note 1, refreshes to Note 2, then loads Note 3 after the unused entry is removed."
          ],
          "output": "Initially: button \"Hide\", paragraph \"Loading...\", button \"Reload\". After the 80 ms request: \"Hide\", \"Note 1\", \"Reload\". Click \"Hide\": only \"Show\" remains. Click \"Show\" immediately, before 100 ms: \"Hide\", \"Note 1\", \"Reload\" return without loading. Click \"Reload\": the paragraph becomes \"Note 1 Updating\", then \"Note 2\" after the 80 ms request. Click \"Hide\", wait at least 160 ms, then click \"Show\": the paragraph shows \"Loading...\", then \"Note 3\" after the 80 ms request. While visible, the buttons say \"Hide\" and \"Reload\"."
        },
        {
          "title": "Bug: keeping data does not keep it fresh",
          "language": "jsx",
          "environment": "browser",
          "code": "import { useState } from 'react';\nimport { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nconst client = new QueryClient();\nconst calls = { Bug: 0, Fix: 0 };\nasync function fetchNote(label) {\n  await new Promise(r => setTimeout(r, 80));\n  return `${label} ${++calls[label]}`;\n}\nfunction Note({ label, staleTime }) {\n  const q = useQuery({\n    queryKey: [label], queryFn: () => fetchNote(label), gcTime: Infinity,\n    staleTime, // Bug: 0; Fix: Infinity.\n  });\n  return <p>{q.data ?? `${label} Loading...`}{q.isFetching && !q.isPending ? ' Updating' : ''}</p>;\n}\nfunction Page() {\n  const [show, setShow] = useState(true);\n  return <><button onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>\n    {show && <><Note label=\"Bug\" staleTime={0} /><Note label=\"Fix\" staleTime={Infinity} /></>}</>;\n}\nexport default function App() {\n  return <QueryClientProvider client={client}><Page /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import a visibility switch so both query readers can mount again.",
            "Step 2: Import the tools for comparing two freshness settings.",
            "Step 3: Keep both stored results across the visibility changes.",
            "Step 4: Count requests separately for the broken setting and its correction.",
            "Step 5: Use one fake request function for both readers.",
            "Step 6: Leave enough time to see a background request.",
            "Step 7: Return the label and its request count.",
            "Step 8: Receive the freshness setting being demonstrated.",
            "Step 9: Keep each reader configured through one options object.",
            "Step 10: Keep both unused entries indefinitely; this does not control whether their data is fresh.",
            "Step 11: The correction changes freshness rather than the unused storage timer.",
            "Step 12: Show stored data during an extra request so the mistaken setting is visible.",
            "Step 13: Mount or unmount both readers together.",
            "Step 14: Begin with both readers visible.",
            "Step 15: Use Hide and Show to trigger the normal mount behavior.",
            "Step 16: Compare immediately stale data with data that stays fresh.",
            "Step 17: Define the example entry component.",
            "Step 18: Preserve both entries while their readers are hidden.",
            "Step 19: After remounting, only Bug fetches again; Fix keeps its first result without a loading message."
          ],
          "output": "Initially the button says \"Hide\" and the paragraphs show \"Bug Loading...\" and \"Fix Loading...\". After the 80 ms requests, they show \"Bug 1\" and \"Fix 1\". Click \"Hide\": only \"Show\" remains. Click \"Show\": the paragraphs show \"Bug 1 Updating\" and \"Fix 1\". After the 80 ms background request, they show \"Bug 2\" and \"Fix 1\". The visible button says \"Hide\"."
        }
      ],
      "keyPoints": [
        "staleTime measures freshness after an update; its default is 0.",
        "gcTime measures unused storage; its browser default is five minutes.",
        "Becoming stale does not itself start a request.",
        "Normal mount, visibility, and reconnect checks refetch stale enabled queries.",
        "Infinity freshness still allows manual refetch and invalidation.",
        "Background refetching can keep the previous successful data visible."
      ],
      "commonMistakes": [
        "Increasing gcTime to stop automatic refetches instead of choosing a suitable staleTime.",
        "Expecting staleTime expiry to start a request immediately.",
        "Assuming stale data has already been deleted.",
        "Using Infinity freshness without a plan for known data changes."
      ],
      "links": [
        {
          "title": "Caching Examples",
          "url": "https://tanstack.com/query/latest/docs/framework/react/guides/caching",
          "kind": "article",
          "language": "English",
          "why": "Follows one stored result from first loading through reuse and removal."
        }
      ]
    },
    {
      "topicId": "tq-refetching",
      "summary": "Refetching checks a query again. The enabled option lets a query wait until its required input is ready.",
      "syntax": [
        {
          "title": "Control triggers and refresh manually",
          "language": "jsx",
          "code": "const todos = useQuery({\n  queryKey: ['todos'], queryFn: fetchTodos, enabled: true,\n  refetchOnMount: true, refetchOnWindowFocus: true,\n  refetchOnReconnect: true, refetchInterval: 30 * 1000,\n});\ntodos.refetch();",
          "parts": [
            {
              "part": "enabled: true",
              "meaning": "Allow automatic fetching when the query is ready."
            },
            {
              "part": "refetchOnMount: true",
              "meaning": "Check stale data when a query reader mounts."
            },
            {
              "part": "refetchOnWindowFocus: true",
              "meaning": "Check stale data when the page becomes visible again."
            },
            {
              "part": "refetchOnReconnect: true",
              "meaning": "Check stale data when the connection returns."
            },
            {
              "part": "refetchInterval: 30 * 1000",
              "meaning": "Request an update every thirty seconds while polling is active."
            },
            {
              "part": "todos.refetch()",
              "meaning": "Request another result for this query now."
            }
          ]
        },
        {
          "title": "Wait for required input",
          "language": "jsx",
          "code": "const user = useQuery({ queryKey: ['user'], queryFn: fetchUser });\nconst userId = user.data?.id;\nconst todos = useQuery({\n  queryKey: ['todos', userId],\n  queryFn: () => fetchTodos(userId),\n  enabled: userId != null,\n});",
          "parts": [
            {
              "part": "user.data?.id",
              "meaning": "Read the identifier only when the first query has data."
            },
            {
              "part": "enabled: userId != null",
              "meaning": "Wait until an identifier exists, allowing zero as a valid identifier."
            },
            {
              "part": "queryKey: ['todos', userId]",
              "meaning": "Keep results for different users in separate entries."
            }
          ]
        },
        {
          "title": "Set shared defaults once",
          "language": "jsx",
          "code": "const queryClient = new QueryClient({\n  defaultOptions: { queries: {\n    refetchOnMount: true, refetchOnWindowFocus: true,\n    refetchOnReconnect: true, refetchInterval: false,\n  } },\n});",
          "parts": [
            {
              "part": "defaultOptions",
              "meaning": "Choose shared starting settings for this client."
            },
            {
              "part": "refetchInterval: false",
              "meaning": "Leave polling disabled unless a query enables it."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Check again when needed",
          "points": [
            "Think of asking a waiter for an updated order total after another dish arrives. Refetching similarly requests the current value for an existing query.",
            "For enabled stale queries, refetchOnMount, refetchOnWindowFocus, and refetchOnReconnect default to true. Fresh results normally avoid these automatic checks when the same events happen.",
            "In browsers, returning to a visible page provides the window focus check. You can disable a trigger per query when that behavior is unsuitable."
          ]
        },
        {
          "heading": "Choose a clock or a button",
          "points": [
            "Polling means asking again at a regular interval. Set refetchInterval to milliseconds, such as thirty thousand for thirty seconds, or false to disable it.",
            "Polling runs independently of staleTime, so even fresh data can be requested again on that schedule. By default, polling pauses in an unfocused tab.",
            "Call the hook result’s refetch() for an immediate manual request. Like asking the waiter directly, the Refresh todos button requests another total on demand.",
            "Set shared trigger options inside QueryClient defaultOptions.queries. An individual query can override those defaults, so only unusual queries need their own extra settings."
          ]
        },
        {
          "heading": "Wait without pretending to load",
          "points": [
            "enabled: false stops automatic fetching for that reader. It also opts that reader out of background refetches normally caused by invalidation and client refetch requests.",
            "Without saved data, a disabled query has status pending and fetchStatus idle. isLoading is false because the first request has not actually started yet.",
            "Saved data can still appear while enabled is false, with success status. Disabling one reader does not prevent another enabled reader sharing its key from fetching.",
            "Manual refetch() still works with enabled: false. skipToken is a TypeScript-friendly way to omit a query function, but manual refetch cannot run that missing function."
          ]
        },
        {
          "heading": "Let required data arrive first",
          "points": [
            "A dependent query needs another query’s result before it can run. For example, fetching a user first supplies the identifier needed to fetch their todos.",
            "Call both hooks on every render, then gate the second with enabled: userId != null. Include that identifier in its key to separate each user’s results.",
            "Show Waiting while the identifier is missing, then Loading when the second request starts. This avoids telling readers that an idle request is already running.",
            "Each required request adds waiting time when they run one after another. If two requests need no shared input, let them start together instead."
          ]
        }
      ],
      "terms": [
        {
          "term": "refetching",
          "meaning": "Query requests another result for an existing query."
        },
        {
          "term": "polling",
          "meaning": "Query requests data repeatedly on a configured timer."
        },
        {
          "term": "enabled",
          "meaning": "This option controls whether a query reader can fetch automatically."
        },
        {
          "term": "dependent query",
          "meaning": "A query waits for input supplied by another query."
        },
        {
          "term": "skipToken",
          "meaning": "A special value lets TypeScript code leave out a query function until required input exists."
        }
      ],
      "examples": [
        {
          "title": "Enable a waiting query",
          "language": "jsx",
          "environment": "browser",
          "code": "import { useState } from 'react';\nimport { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nconst client = new QueryClient();\nconst fetchNote = async () => { await new Promise(r => setTimeout(r, 80)); return 'Ready'; };\nfunction Note() {\n  const [enabled, setEnabled] = useState(false);\n  const q = useQuery({ queryKey: ['note'], queryFn: fetchNote, enabled });\n  return <><p>{q.data ?? `${q.status}/${q.fetchStatus}/loading:${q.isLoading}`}</p><button onClick={() => setEnabled(true)}>Enable</button></>;\n}\nexport default function App() {\n  return <QueryClientProvider client={client}><Note /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import a switch that can let a waiting query start.",
            "Step 2: Import the query tools used for the enabled option.",
            "Step 3: Keep one client for the waiting and running states.",
            "Step 4: Return Ready after 80 milliseconds when the query is allowed to run.",
            "Step 5: Define the component with a controlled start.",
            "Step 6: Start with automatic fetching disabled.",
            "Step 7: Pass the switch into enabled so changing it can start the query.",
            "Step 8: Display the waiting state accurately and provide the Enable action.",
            "Step 9: Define the example entry component.",
            "Step 10: Keep the waiting query connected while its enabled setting changes.",
            "Step 11: The screen changes from waiting without loading, to fetching, to Ready after Enable is clicked."
          ],
          "output": "At first the paragraph shows \"pending/idle/loading:false\" and the button says \"Enable\". Click \"Enable\": the paragraph shows \"pending/fetching/loading:true\". After the 80 ms request, it shows \"Ready\". The button still says \"Enable\"."
        },
        {
          "title": "Load a user before their todos",
          "language": "jsx",
          "environment": "browser",
          "code": "import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nconst client = new QueryClient({ defaultOptions: { queries: {\n  refetchOnMount: true, refetchOnWindowFocus: true, refetchOnReconnect: true,\n  refetchInterval: false, retry: false,\n} } });\nasync function fetchUser() {\n  await new Promise(r => setTimeout(r, 80));\n  return { id: 7, label: 'Reader' };\n}\nasync function fetchTodos(id) {\n  await new Promise(r => setTimeout(r, 80));\n  return id === 7 ? ['Read', 'Practice'] : [];\n}\nfunction Todos() {\n  const user = useQuery({ queryKey: ['user'], queryFn: fetchUser });\n  const id = user.data?.id;\n  const todos = useQuery({ queryKey: ['todos', id], queryFn: () => fetchTodos(id), enabled: id != null });\n  if (user.isPending) return <p>Loading user... Waiting for todos</p>;\n  if (user.isError || todos.isError) return <p>Request failed</p>;\n  if (todos.isPending) return <p>Loading todos...</p>;\n  return <><p>{user.data.label}: {todos.data.length} todos{todos.isFetching ? ' Updating' : ''}</p><button onClick={() => todos.refetch()}>Refresh todos</button></>;\n}\nexport default function App() {\n  return <QueryClientProvider client={client}><Todos /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import the tools for two queries connected by a required user identifier.",
            "Step 2: Choose shared request behavior once on the client.",
            "Step 3: Allow the three normal automatic triggers for stale enabled queries.",
            "Step 4: Leave polling off and avoid repeated failures obscuring this sequence.",
            "Step 5: Define the first request in the dependency chain.",
            "Step 6: Make the first waiting stage visible.",
            "Step 7: Return the identifier required by the second request.",
            "Step 8: Accept the user identifier instead of assuming it already exists.",
            "Step 9: Make the second request visible as a separate stage.",
            "Step 10: Return two todo titles for this user.",
            "Step 11: Keep both hook calls unconditional inside the same component.",
            "Step 12: Start the user request immediately.",
            "Step 13: Read the identifier only after the user data exists.",
            "Step 14: Wait for the identifier and include it in the second query key.",
            "Step 15: Describe the second query as waiting while the first request is running.",
            "Step 16: Stop the waiting messages if either request fails.",
            "Step 17: Show the second loading message after its dependency becomes available.",
            "Step 18: Refresh only the todos on demand while keeping their count visible.",
            "Step 19: Define the example entry component.",
            "Step 20: Give both dependent queries the shared defaults.",
            "Step 21: The screen loads the user first, then the todos, and keeps the count visible during a manual refresh."
          ],
          "output": "Initially the paragraph shows \"Loading user... Waiting for todos\". After the first 80 ms request, it shows \"Loading todos...\". After the second 80 ms request, it shows \"Reader: 2 todos\" and the button \"Refresh todos\". Click \"Refresh todos\": the paragraph shows \"Reader: 2 todos Updating\". After another 80 ms request, it returns to \"Reader: 2 todos\". The button remains \"Refresh todos\"."
        }
      ],
      "keyPoints": [
        "Mount, visibility, and reconnect refetch options default to true for stale enabled queries.",
        "refetchInterval polls independently of freshness.",
        "enabled: false prevents automatic fetching for that reader.",
        "A disabled query without data is pending and idle, with isLoading false.",
        "Keep dependent hooks unconditional and put required inputs in their keys.",
        "Manual refetch works with enabled: false, but cannot run a skipToken query function."
      ],
      "commonMistakes": [
        "Calling the second hook conditionally instead of using enabled.",
        "Showing a loading message for every pending query even while it is disabled.",
        "Using a truthiness check when zero is a valid identifier.",
        "Expecting refetch() to accept a new user identifier instead of changing the query key."
      ],
      "links": [
        {
          "title": "Disabling/Pausing Queries",
          "url": "https://tanstack.com/query/latest/docs/framework/react/guides/disabling-queries",
          "kind": "article",
          "language": "English",
          "why": "Shows waiting states, enabled, manual requests, and skipToken together."
        }
      ]
    },
    {
      "topicId": "tq-loading-error-states",
      "summary": "Query exposes separate flags for missing data, running requests, and failed requests. Use them to keep helpful data visible while showing clear progress or errors.",
      "explanation": [
        {
          "heading": "Separate an empty plate from a refill",
          "points": [
            "Think of waiting for your first meal versus keeping food while a refill arrives. Those waits deserve different messages because one still leaves something useful.",
            "isPending means the query has not reached success or final error yet. Usually no data exists, but it can also be waiting without fetching.",
            "isFetching means a request is running, whether first loading or background refetching. Reading it alone cannot tell you whether useful data already exists.",
            "isLoading equals isPending && isFetching, so it identifies the first active load. A disabled query without data can be pending while isLoading remains false."
          ]
        },
        {
          "heading": "Keep the useful screen",
          "points": [
            "Use isLoading for the large first loading message or spinner. Once usable data exists, keep rendering it when another request begins in the background.",
            "isRefetching equals isFetching && !isPending. Use it for a small Updating mark, like the refill notice beside the plate that already has food.",
            "isPlaceholderData marks temporary display data supplied by placeholderData, rather than the fetched result. Placeholder data puts the observer in success status, not pending status."
          ]
        },
        {
          "heading": "Treat failures as information",
          "points": [
            "isError means the query has reached an error result. The error object contains the reported failure; when you throw Error, error.message supplies readable text.",
            "If the initial request fails after its retries, no successful data exists. Show an error message and a retry button instead of an endless spinner.",
            "A failed background refetch can leave both data and error available. Prefer the useful data with a refresh warning rather than replacing everything with an error."
          ]
        },
        {
          "heading": "Give retries a clear limit",
          "points": [
            "A retry is another attempt after a failed request. Browser queries default to three retries after the initial attempt; server rendering defaults to zero.",
            "Exponential backoff means waiting longer between attempts: default delays start at one second, then double, capped at thirty seconds. retryDelay changes that waiting rule.",
            "retry controls how many extra attempts are allowed; retry: false permits none. During an initial retry sequence, the final error screen has not appeared yet.",
            "Use retry: false in tests and for permanent 404 responses, which mean the requested resource was not found. For mixed failures, inspect a status property supplied by your request function before deciding whether another attempt could help."
          ]
        }
      ],
      "terms": [
        {
          "term": "isPending",
          "meaning": "The query result is pending rather than successful or finally failed."
        },
        {
          "term": "isLoading",
          "meaning": "The query is pending and actively fetching its first result."
        },
        {
          "term": "isRefetching",
          "meaning": "The query is fetching while its result is not pending."
        },
        {
          "term": "isPlaceholderData",
          "meaning": "The currently displayed data is temporary data supplied through placeholderData."
        },
        {
          "term": "retry",
          "meaning": "Query makes another attempt after a failed request."
        },
        {
          "term": "exponential backoff",
          "meaning": "The wait between retry attempts grows by multiplication until reaching a limit."
        }
      ],
      "examples": [
        {
          "title": "A failed attempt can still finish successfully",
          "language": "jsx",
          "environment": "browser",
          "code": "import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nconst client = new QueryClient();\nlet attempts = 0;\nasync function fetchNote() {\n  await new Promise(r => setTimeout(r, 60));\n  if (++attempts === 1) throw new Error('Try again');\n  return 'Ready';\n}\nfunction Note() {\n  const q = useQuery({ queryKey: ['note'], queryFn: fetchNote, retry: 1, retryDelay: 80 });\n  return <p>{q.isPending ? 'Loading...' : q.isError ? `Error: ${q.error.message}` : q.data}</p>;\n}\nexport default function App() { return <QueryClientProvider client={client}><Note /></QueryClientProvider>; }",
          "walkthrough": [
            "Step 1: Import the query tools for observing a retry without replacing the first loading message.",
            "Step 2: Use one client for both attempts at the same query.",
            "Step 3: Track whether this fake request should fail or succeed.",
            "Step 4: Define a request that fails only on its first attempt.",
            "Step 5: Wait 60 milliseconds before each attempt finishes.",
            "Step 6: Reject the first attempt so the configured retry is exercised.",
            "Step 7: Let the second attempt return the final screen text.",
            "Step 8: Read the final error state separately from a temporary failed attempt.",
            "Step 9: Allow one extra attempt after an 80 millisecond delay.",
            "Step 10: Keep Loading during the retry and show an error only if all allowed attempts fail.",
            "Step 11: The screen uses the same query result through the initial attempt and its retry.",
            "Step 12: The screen stays on Loading through the temporary failure, then shows Ready after the retry succeeds."
          ],
          "output": "Initially the paragraph shows \"Loading...\". After the first 60 ms attempt fails, it still shows \"Loading...\". It also keeps \"Loading...\" during the 80 ms retry delay and the second 60 ms attempt. After roughly 200 ms plus rendering time, it shows \"Ready\". \"Error: Try again\" never appears."
        },
        {
          "title": "Keep useful data after a refresh error",
          "language": "jsx",
          "environment": "browser",
          "code": "import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nconst client = new QueryClient();\nlet attempts = 0;\nasync function fetchNote() {\n  await new Promise(r => setTimeout(r, 80));\n  if (++attempts > 1) throw new Error('Offline');\n  return 'Learn Query';\n}\nfunction Note() {\n  const q = useQuery({ queryKey: ['note'], queryFn: fetchNote, retry: false });\n  if (q.isLoading) return <p>Loading...</p>;\n  if (q.data === undefined) return <p>{q.isError ? `Error: ${q.error.message}` : 'Waiting'}</p>;\n  return <><p>{q.data}</p>{q.isRefetching && <p>Updating...</p>}\n    {q.isError && <p>Refresh failed: {q.error.message}</p>}\n    <button disabled={q.isFetching} onClick={() => q.refetch()}>Refresh</button></>;\n}\nexport default function App() {\n  return <QueryClientProvider client={client}><Note /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import the query tools for showing a background error beside existing data.",
            "Step 2: Keep the successful result available for the later request.",
            "Step 3: Arrange for the initial request to succeed and the next one to fail.",
            "Step 4: Define the fake request used for both first loading and refresh.",
            "Step 5: Make each fetching stage last 80 milliseconds.",
            "Step 6: Reject later attempts so the last successful data can remain visible.",
            "Step 7: Supply useful data on the first successful request.",
            "Step 8: Choose different screen messages for first loading and later fetching.",
            "Step 9: Disable retries so the refresh error appears after its first failed attempt.",
            "Step 10: Use the full loading message only while the initial request is actually running.",
            "Step 11: Show a blocking error only when no useful result is available.",
            "Step 12: Keep the successful note visible and add a smaller message during a background request.",
            "Step 13: Show the last refresh error beside the retained data.",
            "Step 14: Allow another attempt while preventing repeated clicks during the current request.",
            "Step 15: Define the example entry component.",
            "Step 16: Keep the same query entry before and after the refresh fails.",
            "Step 17: The screen keeps Learn Query visible during Updating and after Refresh failed: Offline appears."
          ],
          "output": "Initially the paragraph shows \"Loading...\". After the 80 ms request, it shows \"Learn Query\" and an enabled \"Refresh\" button. Click \"Refresh\": \"Learn Query\" remains, another paragraph shows \"Updating...\", and \"Refresh\" is disabled. After the next 80 ms request fails, \"Updating...\" disappears, \"Learn Query\" remains, and another paragraph shows \"Refresh failed: Offline\". \"Refresh\" is enabled again."
        }
      ],
      "keyPoints": [
        "isPending describes result status; isFetching describes an active request.",
        "isLoading is isPending && isFetching.",
        "isRefetching is isFetching && !isPending.",
        "Keep existing data visible when a background request fails.",
        "Browser queries default to three retries with increasing delays.",
        "Use retry: false when another attempt would not help or when testing errors."
      ],
      "commonMistakes": [
        "Replacing all existing data with a full loading screen whenever isFetching becomes true.",
        "Assuming pending always means a request is running.",
        "Discarding useful data because the last background request failed.",
        "Expecting automatic 404 detection when retry logic has not been given a response status."
      ],
      "links": [
        {
          "title": "Queries",
          "url": "https://tanstack.com/query/latest/docs/framework/react/guides/queries",
          "kind": "article",
          "language": "English",
          "why": "Explains result states and fetching flags with small rendering examples."
        }
      ]
    },
    {
      "topicId": "tq-usemutation",
      "summary": "useMutation runs a create, update, or delete operation when you ask. It gives you the write result, progress, and callbacks.",
      "syntax": [
        {
          "title": "Configure a write",
          "language": "jsx",
          "code": "const mutation = useMutation({\n  mutationFn: addTodo,\n  onMutate: variables => { /* prepare */ },\n  onSuccess: data => { /* use result */ },\n  onError: error => { /* show failure */ },\n  onSettled: () => { /* finish */ }\n});",
          "parts": [
            {
              "part": "mutationFn: addTodo",
              "meaning": "Choose the function that performs the write."
            },
            {
              "part": "onMutate",
              "meaning": "Prepare before the write starts."
            },
            {
              "part": "onSuccess",
              "meaning": "Handle a successful result."
            },
            {
              "part": "onError",
              "meaning": "Handle a failed result."
            },
            {
              "part": "onSettled",
              "meaning": "Handle either final outcome."
            }
          ]
        },
        {
          "title": "Start one write",
          "language": "jsx",
          "code": "mutation.mutate({ text: 'Read' }, {\n  onSuccess: () => { /* show confirmation */ },\n  onError: error => { /* show failure */ },\n  onSettled: () => { /* finish */ }\n});",
          "parts": [
            {
              "part": "{ text: 'Read' }",
              "meaning": "Supply the variables for this write."
            },
            {
              "part": "mutation.mutate",
              "meaning": "Start a write without returning a promise."
            }
          ]
        },
        {
          "title": "Wait for one write",
          "language": "jsx",
          "code": "async function save() {\n  try {\n    const todo = await mutation.mutateAsync({ text: 'Read' });\n  } catch (error) {\n    console.log(error.message);\n  }\n}",
          "parts": [
            {
              "part": "mutation.mutateAsync",
              "meaning": "Return a promise for the write result."
            },
            {
              "part": "catch (error)",
              "meaning": "Handle the rejected promise."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Ask for a change",
          "points": [
            "A mutation is an operation that changes server data, such as adding a task, editing a title, or deleting an item. Queries read data; mutations request changes.",
            "Think of reading a menu and placing an order. Reading can happen again safely; placing another order may create another meal you must pay for.",
            "Call useMutation with one options object containing mutationFn, the function that performs the write. Return a promise, an object representing a later result, containing the saved value.",
            "Creating the hook does not start the write or silently send anything to the server during the first render. The first example starts it only when the Save button calls mutate, like deliberately placing that order."
          ]
        },
        {
          "heading": "Two ways to start",
          "points": [
            "Variables are the input supplied for one write, such as a title or an object containing several fields. Query passes them into mutationFn together.",
            "mutate accepts those variables and starts the operation without returning a promise. Use its state or callbacks for the result instead of awaiting mutate.",
            "mutateAsync returns that promise for this specific write. Await it when another step needs the saved value before it can continue.",
            "Use try/catch around awaited mutateAsync because a failed write rejects its promise. Reading isError alone does not catch that rejection in your handler."
          ]
        },
        {
          "heading": "Read the current result",
          "points": [
            "isPending is true while the operation is running. Disable the submit button during that time when repeated clicks would create unwanted duplicate writes.",
            "isError reports a failed operation, and error holds its failure details. isSuccess reports a successful operation, and data holds the value returned by mutationFn.",
            "variables also remains available on the returned object after a failed request, so the original input can still be shown. Use it to identify the submitted value, especially when explaining which attempted change failed to save.",
            "reset clears the displayed mutation state back to its starting state. It does not undo a completed server change or cancel a write already running."
          ]
        },
        {
          "heading": "Choose the right callback",
          "points": [
            "A callback is a function Query calls at a chosen stage. Hook options support onMutate before writing, onSuccess after success, and onError after failure.",
            "onSettled runs after either outcome. Put shared finishing work there, such as refreshing related data whether the write succeeded or failed on the server.",
            "onMutate may return a value for later callbacks to use. This is useful for remembering earlier data before showing an expected change on screen.",
            "Hook callbacks can return promises that Query waits for before continuing. Keep required data work there so each write gets the same finishing behavior."
          ]
        },
        {
          "heading": "Callbacks for one click",
          "points": [
            "The second argument to mutate supports onSuccess, onError, and onSettled for that call. It does not support onMutate; put preparation on the hook.",
            "Unmount means React removes the component. These additional call callbacks do not run if removal happens before the write finishes, so avoid essential work there.",
            "For repeated mutate calls, hook callbacks run for each write. Additional call callbacks belong only to the latest call while the component remains mounted.",
            "Keep shared data refreshes on the hook and optional local messages on the call. This separates required completion work from feedback tied to visible controls."
          ]
        },
        {
          "heading": "Finish the whole change",
          "points": [
            "Mutations have no automatic retries by default. A retry means repeating a failed request; adding retries requires care because some writes can create duplicate changes.",
            "Mutation records exist internally, but their results are not shared like query data by matching keys. Two hooks do not automatically reuse one saved result.",
            "Invalidation marks matching query data stale and normally refreshes active reads. After saving, invalidate the related list when it needs the latest server result.",
            "The third example returns that refresh promise from onSuccess. Without the callback, the write succeeds but the visible list still shows its earlier contents."
          ]
        }
      ],
      "terms": [
        {
          "term": "mutation",
          "meaning": "An operation that creates, updates, or deletes server data."
        },
        {
          "term": "variables",
          "meaning": "The input supplied for a particular mutation call."
        },
        {
          "term": "promise",
          "meaning": "An object representing a result that arrives later."
        },
        {
          "term": "callback",
          "meaning": "A function called at a chosen stage of an operation."
        },
        {
          "term": "unmount",
          "meaning": "React removing a component from the screen."
        },
        {
          "term": "invalidation",
          "meaning": "Marking matching query data stale so it can be refreshed."
        }
      ],
      "examples": [
        {
          "title": "Start a write with mutate",
          "language": "jsx",
          "environment": "browser",
          "code": "import { QueryClient, QueryClientProvider, useQuery, useMutation } from '@tanstack/react-query';\nconst client = new QueryClient();\nconst wait = () => new Promise(resolve => setTimeout(resolve, 80));\nfunction Panel() {\n  const m = useMutation({ mutationFn: async text => { await wait(); return text; } });\n  return <><button disabled={m.isPending} onClick={() => m.mutate('Saved')}>Save</button><p>{m.isPending ? 'Saving...' : m.data ?? 'Ready'}</p></>;\n}\nexport function App() { return <QueryClientProvider client={client}><Panel /></QueryClientProvider>; }",
          "walkthrough": [
            "Step 1: Import the tools used by this example.",
            "Step 2: Keep one client for this file.",
            "Step 3: Delay each fake request by 80 milliseconds.",
            "Step 4: Define the controls for a write.",
            "Step 5: Return the supplied text after the fake write finishes.",
            "Step 6: Start the write on click and show its pending state or result.",
            "Step 7: Provide the client to the component that uses the hooks.",
            "Step 8: Initially the button says \"Save\" and the message says \"Ready\". Click \"Save\": the message becomes \"Saving...\". After the fake request finishes, it says \"Saved\"."
          ],
          "output": "Initially the button says \"Save\" and the message says \"Ready\". Click \"Save\": the message becomes \"Saving...\". After the fake request finishes, it says \"Saved\"."
        },
        {
          "title": "Await success and catch failure",
          "language": "jsx",
          "environment": "browser",
          "code": "import { useState } from 'react';\nimport { QueryClient, QueryClientProvider, useQuery, useMutation } from '@tanstack/react-query';\nconst client = new QueryClient();\nconst wait = () => new Promise(resolve => setTimeout(resolve, 80));\nfunction Panel() {\n  const [message, setMessage] = useState('Ready');\n  const m = useMutation({\n    mutationFn: async text => { await wait(); if (text === 'bad') throw new Error('Rejected'); return text; },\n    onMutate: () => console.log('before'),\n    onSuccess: () => console.log('success'),\n    onError: () => console.log('error'),\n    onSettled: () => console.log('settled')\n  });\n  async function save(text) {\n    try { const result = await m.mutateAsync(text); setMessage(result); }\n    catch (error) { setMessage(error.message); }\n  }\n  return <><button disabled={m.isPending} onClick={() => save('Saved')}>Save</button><button disabled={m.isPending} onClick={() => save('bad')}>Fail</button><button onClick={() => { m.reset(); setMessage('Ready'); }}>Reset</button><p>{m.isPending ? 'Saving...' : message}</p></>;\n}\nexport function App() { return <QueryClientProvider client={client}><Panel /></QueryClientProvider>; }",
          "walkthrough": [
            "Step 1: Import state for the message.",
            "Step 2: Import the tools used by this example.",
            "Step 3: Keep one client for this file.",
            "Step 4: Delay each fake request by 80 milliseconds.",
            "Step 5: Define the write controls.",
            "Step 6: Keep the message from the awaited result.",
            "Step 7: Configure the mutation callbacks.",
            "Step 8: Resolve good input and reject bad input after the delay.",
            "Step 9: Log before the write starts.",
            "Step 10: Log a successful write.",
            "Step 11: Log a failed write.",
            "Step 12: Log either outcome.",
            "Step 13: Define the handler that waits for the result.",
            "Step 14: Await the promise and show the returned text.",
            "Step 15: Catch the rejection and show its message.",
            "Step 16: Connect success, failure, and reset buttons to their handlers.",
            "Step 17: Provide the client to the component that uses the hooks.",
            "Step 18: Initially the buttons say \"Save\", \"Fail\", and \"Reset\", with \"Ready\" below. Click \"Save\": \"Saving...\" becomes \"Saved\". Click \"Fail\": \"Saving...\" becomes \"Rejected\". Click \"Reset\": \"Ready\" returns. Console lines are \"before\", \"success\", \"settled\", then \"before\", \"error\", \"settled\"."
          ],
          "output": "Initially the buttons say \"Save\", \"Fail\", and \"Reset\", with \"Ready\" below. Click \"Save\": \"Saving...\" becomes \"Saved\". Click \"Fail\": \"Saving...\" becomes \"Rejected\". Click \"Reset\": \"Ready\" returns. Console lines are \"before\", \"success\", \"settled\", then \"before\", \"error\", \"settled\"."
        },
        {
          "title": "A saved item needs a list refresh",
          "language": "jsx",
          "environment": "browser",
          "code": "import { QueryClient, QueryClientProvider, useQuery, useMutation } from '@tanstack/react-query';\nconst client = new QueryClient();\nconst wait = () => new Promise(resolve => setTimeout(resolve, 80));\nlet todos = ['Read'];\nfunction Panel() {\n  const q = useQuery({ queryKey: ['todos'], queryFn: async () => { await wait(); return [...todos]; } });\n  const m = useMutation({\n    mutationFn: async () => { await wait(); todos = [...todos, 'Write']; return 'Saved'; },\n    onSuccess: () => client.invalidateQueries({ queryKey: ['todos'] })\n  });\n  if (q.isPending) return <p>Loading...</p>;\n  return <><p>{q.data.join(', ')}</p><button disabled={m.isPending} onClick={() => m.mutate()}>Add</button><p>{m.isPending ? 'Saving...' : m.data ?? 'Ready'}</p></>;\n}\nexport function App() { return <QueryClientProvider client={client}><Panel /></QueryClientProvider>; }",
          "walkthrough": [
            "Step 1: Import the tools used by this example.",
            "Step 2: Keep one client for this file.",
            "Step 3: Delay each fake request by 80 milliseconds.",
            "Step 4: Keep fake server data separate from the query result.",
            "Step 5: Define the list and its write control.",
            "Step 6: Read a copy of the fake server list.",
            "Step 7: Configure the write and its refresh.",
            "Step 8: Add an item on the fake server after the delay.",
            "Step 9: Fix the stale list bug by returning the refresh promise.",
            "Step 10: Show the first read waiting.",
            "Step 11: Keep the old list visible while saving and refreshing.",
            "Step 12: Provide the client to the component that uses the hooks.",
            "Step 13: First \"Loading...\" appears. After the read, the list says \"Read\", with \"Add\" and \"Ready\". Click \"Add\": \"Read\" remains and \"Saving...\" appears. After the write and refresh, the list says \"Read, Write\" and the message says \"Saved\". Removing onSuccess causes the bug: the same click ends with \"Read\" and \"Saved\"."
          ],
          "output": "First \"Loading...\" appears. After the read, the list says \"Read\", with \"Add\" and \"Ready\". Click \"Add\": \"Read\" remains and \"Saving...\" appears. After the write and refresh, the list says \"Read, Write\" and the message says \"Saved\". Removing onSuccess causes the bug: the same click ends with \"Read\" and \"Saved\"."
        }
      ],
      "keyPoints": [
        "Queries read; mutations create, update, or delete.",
        "mutate returns no promise; mutateAsync returns one.",
        "Use isPending, isError, isSuccess, data, error, variables, and reset.",
        "onMutate is a hook option, not a per-call option.",
        "Per-call callbacks require a mounted component and belong to the latest call.",
        "Writes need explicit query updates or invalidation; retries default to zero."
      ],
      "commonMistakes": [
        "Awaiting mutate does not wait for the write result.",
        "Putting writes in a query can repeat them during automatic refetches.",
        "Saving without updating related queries leaves old data visible.",
        "Treating reset as an undo leaves the server change in place."
      ],
      "links": [
        {
          "title": "Mutations",
          "url": "https://tanstack.com/query/latest/docs/framework/react/guides/mutations",
          "kind": "article",
          "language": "English",
          "why": "Shows write states, callbacks, promises, and reset with small examples."
        }
      ]
    },
    {
      "topicId": "tq-cache-updates",
      "summary": "After a write, refresh related queries or write the returned data into their cache. Choose based on how much you know about the final server result.",
      "syntax": [
        {
          "title": "Refresh matching queries",
          "language": "jsx",
          "code": "await queryClient.invalidateQueries({ queryKey: ['todos'] });\nawait queryClient.invalidateQueries({ queryKey: ['todos'], exact: true });",
          "parts": [
            {
              "part": "queryKey: ['todos']",
              "meaning": "Match queries whose keys start with this prefix."
            },
            {
              "part": "exact: true",
              "meaning": "Match only the whole supplied query key."
            }
          ]
        },
        {
          "title": "Write a new cached value",
          "language": "jsx",
          "code": "queryClient.setQueryData(['todo', saved.id], old => ({\n  ...old,\n  ...saved\n}));",
          "parts": [
            {
              "part": "['todo', saved.id]",
              "meaning": "Choose the exact cache entry to update."
            },
            {
              "part": "old",
              "meaning": "Read the previous data without changing it."
            },
            {
              "part": "...saved",
              "meaning": "Copy the returned fields into a new object."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Bring the shelf up to date",
          "points": [
            "Think of a noticeboard listing available tasks. Saving a new task elsewhere does not update that board; someone must refresh or replace its information.",
            "A query result works like that board. A successful mutation changes server data, but related query entries need an explicit update to show that change.",
            "Choose invalidateQueries when the server should provide the whole answer. Choose setQueryData when you already have enough confirmed data to write the right result."
          ]
        },
        {
          "heading": "Ask for another read",
          "points": [
            "invalidateQueries marks matching queries stale. By default, active queries, meaning queries with mounted readers, refetch in the background while their old data stays visible.",
            "Inactive matches normally stay stale until needed again. Disabled queries and queries configured with static staleTime do not automatically refetch through this normal invalidation flow.",
            "Matching uses the key prefix: [\"todos\"] includes [\"todos\", { page: 1 }]. Add exact: true to match only [\"todos\"], leaving those longer keys alone."
          ]
        },
        {
          "heading": "Write a known answer",
          "points": [
            "setQueryData changes one exact cache entry immediately without requesting data. The updater is a function that receives old data and returns the next value.",
            "Immutable means leaving the old value unchanged. Return a new array or object instead of pushing into the previous list or assigning its fields directly.",
            "The old value can be undefined when nothing is stored yet. Handle that case intentionally; returning undefined skips the update rather than creating useful data."
          ]
        },
        {
          "heading": "Connect the write and read",
          "points": [
            "A mutation response may include a complete saved object. In onSuccess, write it under the matching detail key, as the second example does after Finish.",
            "Updating a detail entry does not automatically repair every list containing that item. Update those lists carefully or invalidate their keys to ask for correct ordering.",
            "Return or await invalidateQueries inside onSuccess to keep isPending true through the refresh. Without that promise, success feedback can appear before refreshed data arrives."
          ]
        },
        {
          "heading": "Choose the smaller job",
          "points": [
            "Use invalidation for server rules you cannot reproduce confidently, such as filtering or calculated totals. It asks the server to rebuild the noticeboard correctly.",
            "Use setQueryData when the saved response already answers the exact query. The first example demonstrates a local write; the second uses a confirmed response.",
            "getQueryData reads a cached value without requesting it; removeQueries deletes matching entries. Neither is the usual replacement for refreshing a visible list after saving."
          ]
        }
      ],
      "terms": [
        {
          "term": "active query",
          "meaning": "A query with at least one mounted reader."
        },
        {
          "term": "updater",
          "meaning": "A function that receives old cached data and returns the next value."
        },
        {
          "term": "immutable",
          "meaning": "Leaving the old value unchanged while producing the next value."
        },
        {
          "term": "prefix match",
          "meaning": "Matching the starting parts of a query key."
        }
      ],
      "examples": [
        {
          "title": "Write a new cached value",
          "language": "jsx",
          "environment": "browser",
          "code": "import { QueryClient, QueryClientProvider, useQuery, useMutation } from '@tanstack/react-query';\nconst client = new QueryClient();\nconst wait = () => new Promise(resolve => setTimeout(resolve, 80));\nfunction Panel() {\n  const q = useQuery({ queryKey: ['count'], queryFn: async () => { await wait(); console.log('read'); return 1; }, staleTime: Infinity });\n  if (q.isPending) return <p>Loading...</p>;\n  return <><p>Count: {q.data}</p><button onClick={() => client.setQueryData(['count'], old => old + 1)}>Add locally</button></>;\n}\nexport function App() { return <QueryClientProvider client={client}><Panel /></QueryClientProvider>; }",
          "walkthrough": [
            "Step 1: Import the tools used by this example.",
            "Step 2: Keep one client for this file.",
            "Step 3: Delay each fake request by 80 milliseconds.",
            "Step 4: Define the cached counter controls.",
            "Step 5: Read once and keep the result fresh to isolate the local write.",
            "Step 6: Show the first read waiting.",
            "Step 7: Return a new number directly without starting a request.",
            "Step 8: Provide the client to the component that uses the hooks.",
            "Step 9: First \"Loading...\" appears. Then the page shows \"Count: 1\" and \"Add locally\". Click \"Add locally\": it shows \"Count: 2\" immediately. The console logs \"read\" once; clicking adds no console line."
          ],
          "output": "First \"Loading...\" appears. Then the page shows \"Count: 1\" and \"Add locally\". Click \"Add locally\": it shows \"Count: 2\" immediately. The console logs \"read\" once; clicking adds no console line."
        },
        {
          "title": "Use the returned object",
          "language": "jsx",
          "environment": "browser",
          "code": "import { QueryClient, QueryClientProvider, useQuery, useMutation } from '@tanstack/react-query';\nconst client = new QueryClient();\nconst wait = () => new Promise(resolve => setTimeout(resolve, 80));\nlet todo = { id: 1, text: 'Read' };\nfunction Panel() {\n  const q = useQuery({ queryKey: ['todo', 1], queryFn: async () => { await wait(); console.log('read'); return { ...todo }; } });\n  const m = useMutation({\n    mutationFn: async () => { await wait(); todo = { ...todo, text: 'Done' }; return { ...todo }; },\n    onSuccess: saved => client.setQueryData(['todo', saved.id], old => ({ ...old, ...saved }))\n  });\n  if (q.isPending) return <p>Loading...</p>;\n  return <><p>{q.data.text}</p><button disabled={m.isPending} onClick={() => m.mutate()}>Finish</button><p>{m.isPending ? 'Saving...' : m.isSuccess ? 'Saved' : 'Ready'}</p></>;\n}\nexport function App() { return <QueryClientProvider client={client}><Panel /></QueryClientProvider>; }",
          "walkthrough": [
            "Step 1: Import the tools used by this example.",
            "Step 2: Keep one client for this file.",
            "Step 3: Delay each fake request by 80 milliseconds.",
            "Step 4: Keep the object returned by the fake server.",
            "Step 5: Define a detail view with a save control.",
            "Step 6: Read a separate object for the detail query.",
            "Step 7: Configure the write and the direct cache update.",
            "Step 8: Return the complete saved object from the write.",
            "Step 9: Merge into a new object using the exact detail key.",
            "Step 10: Show the initial read waiting.",
            "Step 11: Show the cached text with the write status.",
            "Step 12: Provide the client to the component that uses the hooks.",
            "Step 13: First \"Loading...\" appears. Then the text is \"Read\", with \"Finish\" and \"Ready\". Click \"Finish\": \"Read\" remains with \"Saving...\". After the write finishes, the text becomes \"Done\" and the message says \"Saved\". The console logs \"read\" only once."
          ],
          "output": "First \"Loading...\" appears. Then the text is \"Read\", with \"Finish\" and \"Ready\". Click \"Finish\": \"Read\" remains with \"Saving...\". After the write finishes, the text becomes \"Done\" and the message says \"Saved\". The console logs \"read\" only once."
        }
      ],
      "keyPoints": [
        "invalidateQueries normally refreshes active matches and marks inactive matches stale.",
        "queryKey matching includes longer keys unless exact is true.",
        "setQueryData writes one entry without a request.",
        "Return new data without changing old objects or arrays.",
        "Await invalidation in onSuccess to keep the mutation pending through refresh."
      ],
      "commonMistakes": [
        "Changing old data in place can break reliable updates.",
        "Updating one detail entry does not automatically update related lists.",
        "Calling invalidateQueries without returning its promise ends mutation pending feedback too early."
      ],
      "links": [
        {
          "title": "Query Invalidation",
          "url": "https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation",
          "kind": "article",
          "language": "English",
          "why": "Explains refresh behavior and prefix matching with concrete keys."
        }
      ]
    },
    {
      "topicId": "tq-optimistic",
      "summary": "An optimistic update shows the expected result before the server answers. A rollback restores earlier data if the write fails.",
      "syntax": [
        {
          "title": "Prepare, restore, and refresh",
          "language": "jsx",
          "code": "useMutation({\n  mutationFn: addTodo,\n  onMutate: async text => {\n    await queryClient.cancelQueries({ queryKey: ['todos'] });\n    const previous = queryClient.getQueryData(['todos']);\n    queryClient.setQueryData(['todos'], old => [...(old ?? []), text]);\n    return { previous };\n  },\n  onError: (error, text, context) => { if (context?.previous !== undefined) queryClient.setQueryData(['todos'], context.previous); },\n  onSettled: () => queryClient.invalidateQueries({ queryKey: ['todos'] }) });",
          "parts": [
            {
              "part": "onMutate",
              "meaning": "Prepare the temporary change before the write."
            },
            {
              "part": "cancelQueries",
              "meaning": "Stop matching reads from replacing the temporary result."
            },
            {
              "part": "previous",
              "meaning": "Remember the previous list for recovery."
            },
            {
              "part": "return { previous }",
              "meaning": "Pass the saved list to later callbacks."
            },
            {
              "part": "context?.previous",
              "meaning": "Read the earlier list returned by onMutate, when present."
            },
            {
              "part": "onSettled",
              "meaning": "Ask for server data after either outcome."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Show the expected result",
          "points": [
            "An optimistic update shows the result you expect before the server confirms it. It makes a slow response feel quicker while confirmation is still pending.",
            "Think of penciling a task onto a shared noticeboard before permission arrives. The pencil mark helps immediately, but you must erase it if permission fails.",
            "A rollback restores the previous data after failure. Show clear pending feedback so the temporary pencil mark does not look like a fully confirmed server change."
          ]
        },
        {
          "heading": "Prepare before writing",
          "points": [
            "Inside onMutate, await cancelQueries for the affected key. Cancellation stops an older read from replacing your temporary result while you prepare the expected change.",
            "Next, read previous data with getQueryData. This saved copy is a snapshot, meaning the value before your change; preserve it by avoiding changes in place.",
            "Write the expected value with setQueryData, then return { previous }. This returned context is recovery data passed into later callbacks, not React provider context."
          ]
        },
        {
          "heading": "Recover and confirm",
          "points": [
            "In onError, use the third argument to restore context.previous. In current v5 signatures, this returned onMutate result comes before the separate mutation function context.",
            "In onSettled, return invalidateQueries for the same key after success or failure. That refresh replaces your temporary guess with what the server actually holds.",
            "The rollback example loads a list before enabling writes, so its saved value exists. With no earlier entry, plan recovery explicitly; writing undefined does not erase data."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Use optimistic updates for quick actions that rarely fail, such as a like or simple toggle. They work best when the expected result is easy to predict.",
            "Wait for confirmation for payments or actions with complicated server rules. A temporary success can mislead someone when the server may reject or change the result.",
            "For one visible place, show variables while isPending instead of changing the cache. The first example removes temporary feedback naturally when the write finishes.",
            "An interview rule of thumb is: predict only changes you can safely reverse. Use cache updates when several readers need the same temporary value together."
          ]
        },
        {
          "heading": "Keep recovery dependable",
          "points": [
            "Disable repeated writes in the rollback example to avoid overlapping snapshots. Otherwise, restoring an earlier snapshot could erase another temporary change that arrived later.",
            "Handle a failed write visibly after restoring the list. Without an explanation, the disappearing item can feel like lost input instead of a rejected server change.",
            "The second example erases its pencil mark when the fake server rejects the addition. It then refreshes the list, keeping server data as the final answer."
          ]
        }
      ],
      "terms": [
        {
          "term": "optimistic update",
          "meaning": "Showing the expected result before the server confirms it."
        },
        {
          "term": "rollback",
          "meaning": "Restoring the earlier data after a failed change."
        },
        {
          "term": "snapshot",
          "meaning": "The saved data from before a temporary change."
        },
        {
          "term": "cancellation",
          "meaning": "Stopping a running query from applying its result."
        },
        {
          "term": "returned context",
          "meaning": "The recovery value returned by onMutate for later callbacks."
        }
      ],
      "examples": [
        {
          "title": "Show a pending value without a cache write",
          "language": "jsx",
          "environment": "browser",
          "code": "import { QueryClient, QueryClientProvider, useQuery, useMutation } from '@tanstack/react-query';\nconst client = new QueryClient();\nconst wait = () => new Promise(resolve => setTimeout(resolve, 80));\nfunction Panel() {\n  const m = useMutation({ mutationFn: async text => { await wait(); return text; } });\n  return <><button disabled={m.isPending} onClick={() => m.mutate('Liked')}>Like</button><p>{m.isPending ? `${m.variables} (sending...)` : m.data ?? 'Not liked'}</p></>;\n}\nexport function App() { return <QueryClientProvider client={client}><Panel /></QueryClientProvider>; }",
          "walkthrough": [
            "Step 1: Import the tools used by this example.",
            "Step 2: Keep one client for this file.",
            "Step 3: Delay each fake request by 80 milliseconds.",
            "Step 4: Define the controls for a temporary expected result.",
            "Step 5: Return the confirmed value after the fake write.",
            "Step 6: Show variables immediately while pending, then show confirmed data.",
            "Step 7: Provide the client to the component that uses the hooks.",
            "Step 8: Initially the page shows \"Like\" and \"Not liked\". Click \"Like\": the message immediately says \"Liked (sending...)\". After the fake write finishes, it says \"Liked\"."
          ],
          "output": "Initially the page shows \"Like\" and \"Not liked\". Click \"Like\": the message immediately says \"Liked (sending...)\". After the fake write finishes, it says \"Liked\"."
        },
        {
          "title": "Restore the list after a rejected write",
          "language": "jsx",
          "environment": "browser",
          "code": "import { QueryClient, QueryClientProvider, useQuery, useMutation } from '@tanstack/react-query';\nconst client = new QueryClient();\nconst wait = () => new Promise(resolve => setTimeout(resolve, 80));\nconst todos = ['Read'];\nfunction Panel() {\n  const q = useQuery({ queryKey: ['todos'], queryFn: async () => { await wait(); return [...todos]; } });\n  const m = useMutation({\n    mutationFn: async () => { await wait(); throw new Error('Rejected'); },\n    onMutate: async text => {\n      await client.cancelQueries({ queryKey: ['todos'] });\n      const previous = client.getQueryData(['todos']);\n      client.setQueryData(['todos'], old => [...old, text]);\n      return { previous };\n    },\n    onError: (error, text, context) => client.setQueryData(['todos'], context.previous),\n    onSettled: () => client.invalidateQueries({ queryKey: ['todos'] })\n  });\n  if (q.isPending) return <p>Loading...</p>;\n  return <><p>{q.data.join(', ')}</p><button disabled={m.isPending} onClick={() => m.mutate('Write')}>Add</button><p>{m.isError ? m.error.message : m.isPending ? 'Saving...' : 'Ready'}</p></>;\n}\nexport function App() { return <QueryClientProvider client={client}><Panel /></QueryClientProvider>; }",
          "walkthrough": [
            "Step 1: Import the tools used by this example.",
            "Step 2: Keep one client for this file.",
            "Step 3: Delay each fake request by 80 milliseconds.",
            "Step 4: Keep the unchanged fake server list.",
            "Step 5: Define the list and its temporary update.",
            "Step 6: Load a copy before allowing a write.",
            "Step 7: Configure the optimistic write lifecycle.",
            "Step 8: Reject the write after the delay to demonstrate recovery.",
            "Step 9: Prepare the temporary change before the write.",
            "Step 10: Stop older reads from overwriting the temporary list.",
            "Step 11: Remember the currently loaded list.",
            "Step 12: Append to a new array immediately.",
            "Step 13: Pass the previous list to later callbacks.",
            "Step 14: Restore the saved list when the write fails.",
            "Step 15: Refresh after either outcome and wait for that refresh.",
            "Step 16: Show the initial read waiting.",
            "Step 17: Show the temporary list, disable repeated clicks, and show the outcome.",
            "Step 18: Provide the client to the component that uses the hooks.",
            "Step 19: First \"Loading...\" appears. Then the page shows \"Read\", \"Add\", and \"Ready\". Click \"Add\": the list immediately becomes \"Read, Write\" with \"Saving...\". When the write rejects, the list returns to \"Read\" while \"Saving...\" remains during refresh. After refresh, the message becomes \"Rejected\"."
          ],
          "output": "First \"Loading...\" appears. Then the page shows \"Read\", \"Add\", and \"Ready\". Click \"Add\": the list immediately becomes \"Read, Write\" with \"Saving...\". When the write rejects, the list returns to \"Read\" while \"Saving...\" remains during refresh. After refresh, the message becomes \"Rejected\"."
        }
      ],
      "keyPoints": [
        "An optimistic result is temporary until the server confirms it.",
        "Cancel reads, save previous data, write expected data, and return recovery context.",
        "Restore previous data in onError.",
        "Invalidate in onSettled so server data provides the final answer.",
        "Prefer variables and isPending for one local display.",
        "Choose predictable, reversible actions and handle overlapping writes carefully."
      ],
      "commonMistakes": [
        "Skipping cancellation lets an older read overwrite the temporary change.",
        "Changing the saved array in place destroys the rollback snapshot.",
        "Treating a payment as confirmed before the server answers can mislead the reader.",
        "Restoring old snapshots during overlapping writes can erase newer changes."
      ],
      "links": [
        {
          "title": "Optimistic Updates",
          "url": "https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates",
          "kind": "article",
          "language": "English",
          "why": "Compares temporary screen values with cache updates and rollback."
        }
      ]
    },
    {
      "topicId": "tq-pagination-prefetch-select",
      "summary": "Show one page at a time, prepare likely next requests, and pick only the data a component needs.",
      "syntax": [
        {
          "title": "Keep the old page visible",
          "language": "jsx",
          "code": "import { keepPreviousData, useQuery } from '@tanstack/react-query';\nconst todos = useQuery({\n  queryKey: ['todos', page],\n  queryFn: () => fetchTodos(page),\n  placeholderData: keepPreviousData,\n});",
          "parts": [
            {
              "part": "['todos', page]",
              "meaning": "Give each page its own entry."
            },
            {
              "part": "() => fetchTodos(page)",
              "meaning": "Fetch the same page named in the key."
            },
            {
              "part": "placeholderData: keepPreviousData",
              "meaning": "Show the previous successful data while the new page loads."
            }
          ]
        },
        {
          "title": "Prepare a page",
          "language": "jsx",
          "code": "await queryClient.prefetchQuery({\n  queryKey: ['todos', page + 1],\n  queryFn: () => fetchTodos(page + 1),\n  staleTime: 30_000,\n});",
          "parts": [
            {
              "part": "queryClient.prefetchQuery",
              "meaning": "Prepare data in advance without mounting another component."
            },
            {
              "part": "['todos', page + 1]",
              "meaning": "Store the next page under its own key."
            },
            {
              "part": "staleTime: 30_000",
              "meaning": "Treat that result as fresh for thirty seconds during this prefetch."
            }
          ]
        },
        {
          "title": "Pick a smaller result",
          "language": "jsx",
          "code": "const selectCount = todos => todos.length;\nconst todos = useQuery({\n  queryKey: ['todos'],\n  queryFn: fetchTodos,\n  select: selectCount,\n});",
          "parts": [
            {
              "part": "selectCount",
              "meaning": "Keep this selector outside the component so its function identity stays stable."
            },
            {
              "part": "select: selectCount",
              "meaning": "Expose the count as data while keeping the full list in the cache."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Turn one page at a time",
          "points": [
            "Pagination means splitting a long list into numbered pages. Think of keeping one book open while someone brings the next volume.",
            "Put the page number in the query key, such as [\"todos\", page]. Also pass that number into the query function.",
            "Each page then has its own cache entry. Changing page asks for different data instead of replacing every page under one shared key.",
            "Without saved data for the new key, the screen normally returns to its pending state. Keeping earlier content visible can make navigation easier."
          ]
        },
        {
          "heading": "Keep earlier content visible",
          "points": [
            "Placeholder data means temporary content shown while the requested data loads. It belongs to this query result and does not populate its cache entry.",
            "In v5, import keepPreviousData and use placeholderData: keepPreviousData. The older keepPreviousData: true option was removed, so copying that option will not work.",
            "Like the open book, the old page stays readable until the requested page arrives. isPlaceholderData tells you those visible rows are temporary.",
            "Disable Next while isPlaceholderData is true, and label the pending change. initialData seeds the cache; placeholderData only supplies temporary display data."
          ]
        },
        {
          "heading": "Prepare the likely next page",
          "points": [
            "Prefetching means fetching before the reader asks to see the result. Call queryClient.prefetchQuery when Next receives a hover or keyboard focus.",
            "Use exactly the key and query function that navigation will use. A successful prefetch stores the result in that page's cache entry.",
            "Set a suitable staleTime both when prefetching and when reading. Otherwise, navigation may show cached rows immediately but also start another request.",
            "Prefetching does not move the page or display its data by itself. Its promise returns no data and does not throw request errors."
          ]
        },
        {
          "heading": "Pick what this component needs",
          "points": [
            "The select option transforms successfully cached data for one component, for example selecting titles or counting rows. The original cached value stays unchanged.",
            "When only selected data is used, changes outside that selection do not trigger a Query notification. Other read fields can still cause updates.",
            "Keep the select function stable, meaning reuse the same function between renders. Declare it outside the component, or use useCallback when dependencies are needed.",
            "A stable selector runs again when its input data changes. Put checks that should reject incorrect responses in queryFn, before returning successful data."
          ]
        }
      ],
      "terms": [
        {
          "term": "pagination",
          "meaning": "Splitting a list into separate pages requested with different keys."
        },
        {
          "term": "placeholder data",
          "meaning": "Temporary displayed data that does not populate the requested query's cache entry."
        },
        {
          "term": "initialData",
          "meaning": "Starting data that populates an empty cache entry."
        },
        {
          "term": "prefetching",
          "meaning": "Fetching likely needed data before someone opens its screen."
        },
        {
          "term": "select",
          "meaning": "An option that picks or transforms cached data for one query consumer."
        },
        {
          "term": "stable function",
          "meaning": "A function whose identity stays the same between renders."
        }
      ],
      "examples": [
        {
          "title": "Select one title",
          "language": "jsx",
          "environment": "browser",
          "code": "import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nconst client = new QueryClient();\nconst fetchTodos = async () => { await new Promise(r => setTimeout(r, 60)); return [{ title: 'Learn Query' }]; };\nconst selectTitle = todos => todos[0].title;\nfunction Title() {\n  const q = useQuery({ queryKey: ['todos'], queryFn: fetchTodos, select: selectTitle });\n  if (q.isPending) return <p>Loading...</p>;\n  if (q.isError) return <p>Error</p>;\n  return <p>{q.data}</p>;\n}\nexport function App() {\n  return <QueryClientProvider client={client}><Title /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import the client, provider, and query hook used by this file.",
            "Step 2: Keep one client for the example.",
            "Step 3: Return a full list after a 60 ms delay.",
            "Step 4: Keep the title selector outside rendering so its identity stays stable.",
            "Step 5: Define the component that needs only a title.",
            "Step 6: Apply the stable selector to the cached list.",
            "Step 7: Show the first request waiting state.",
            "Step 8: Handle a failed request before reading successful data.",
            "Step 9: Render the selected string, rather than mapping the cached list.",
            "Step 10: Export the component that provides this example.",
            "Step 11: Give Title access to the client.",
            "Step 12: At first the page shows \"Loading...\". After the 60 ms request completes, it shows \"Learn Query\"."
          ],
          "output": "At first the page shows \"Loading...\". After the 60 ms request completes, it shows \"Learn Query\"."
        },
        {
          "title": "Navigate and prepare the next page",
          "language": "jsx",
          "environment": "browser",
          "code": "import { useState } from 'react';\nimport { QueryClient, QueryClientProvider, useQuery, useQueryClient, keepPreviousData } from '@tanstack/react-query';\nconst client = new QueryClient();\nconst fetchPage = async page => {\n  console.log('fetch page ' + page);\n  await new Promise(r => setTimeout(r, 80));\n  return { title: 'Todo ' + page };\n};\nconst pageOptions = page => ({ queryKey: ['todos', page], queryFn: () => fetchPage(page), staleTime: 30_000 });\nfunction Pages() {\n  const [page, setPage] = useState(1);\n  const queryClient = useQueryClient();\n  const q = useQuery({ ...pageOptions(page), placeholderData: keepPreviousData });\n  const prepare = () => { if (page < 3) void queryClient.prefetchQuery(pageOptions(page + 1)); };\n  if (q.isPending) return <p>Loading...</p>;\n  if (q.isError) return <p>Error</p>;\n  return <div>{q.data.title}{q.isPlaceholderData ? ' (loading next)' : ''}{' '}<button disabled={q.isPlaceholderData || page === 3} onMouseEnter={prepare} onFocus={prepare} onClick={() => setPage(p => p + 1)}>Next</button></div>;\n}\nexport function App() {\n  return <QueryClientProvider client={client}><Pages /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import local state for the requested page number.",
            "Step 2: Import the previous data helper and client access hook.",
            "Step 3: Keep a single client.",
            "Step 4: Define the fake page request.",
            "Step 5: Log each request so a prefetched page can be recognized.",
            "Step 6: Wait 80 ms before completing the request.",
            "Step 7: Return a title tied to the requested page.",
            "Step 8: Share the exact key, function, and freshness setting between reading and preparing.",
            "Step 9: Define the page reader.",
            "Step 10: Start with page one.",
            "Step 11: Access the provided client for prefetching.",
            "Step 12: Keep the previous page visible when the key changes.",
            "Step 13: Prepare the next page without navigating, stopping at page three.",
            "Step 14: Show waiting text when no page has loaded.",
            "Step 15: Handle request failure.",
            "Step 16: Label temporary rows, block repeated clicks, and prepare data on hover or focus.",
            "Step 17: Export the complete example.",
            "Step 18: Provide the client to Pages.",
            "Step 19: Initially: \"Loading...\". After page one loads: \"Todo 1 Next\". Click Next without hovering: \"Todo 1 (loading next) Next\", with Next disabled. After page two loads: \"Todo 2 Next\". Hover Next and wait for its 80 ms request: the text stays \"Todo 2 Next\". Click Next: \"Todo 3 Next\" immediately, with Next disabled. The console logs \"fetch page 1\", \"fetch page 2\", and \"fetch page 3\" once each."
          ],
          "output": "Initially: \"Loading...\". After page one loads: \"Todo 1 Next\". Click Next without hovering: \"Todo 1 (loading next) Next\", with Next disabled. After page two loads: \"Todo 2 Next\". Hover Next and wait for its 80 ms request: the text stays \"Todo 2 Next\". Click Next: \"Todo 3 Next\" immediately, with Next disabled. The console logs \"fetch page 1\", \"fetch page 2\", and \"fetch page 3\" once each."
        }
      ],
      "keyPoints": [
        "Include every requested page number in its query key.",
        "Use placeholderData: keepPreviousData in v5.",
        "isPlaceholderData identifies temporary previous rows.",
        "Prefetching stores data without navigating.",
        "Match freshness settings when preparing and reading data.",
        "select changes the consumer result, while the cached source stays complete."
      ],
      "commonMistakes": [
        "Leaving page out of the key makes separate pages share one entry.",
        "Using keepPreviousData: true copies an obsolete option.",
        "Treating placeholder rows as the newly requested page can enable incorrect navigation.",
        "Creating a fresh select function every render causes unnecessary selector work."
      ],
      "links": [
        {
          "title": "Paginated / Lagged Queries",
          "url": "https://tanstack.com/query/latest/docs/framework/react/guides/paginated-queries",
          "kind": "article",
          "language": "English",
          "why": "Shows page keys and keeping previous rows visible with the v5 helper."
        }
      ]
    },
    {
      "topicId": "tq-typing-organising",
      "summary": "Let request functions supply useful types, and share query definitions through key factories and custom hooks. Check outside data before trusting those types.",
      "syntax": [
        {
          "title": "Share typed keys and options",
          "language": "tsx",
          "code": "const todoKeys = {\n  all: () => ['todos'] as const,\n  detail: (id: number) => ['todos', id] as const,\n};\nconst todosOptions = () => queryOptions({\n  queryKey: todoKeys.all(), queryFn: fetchTodos,\n});\nconst useTodos = () => useQuery(todosOptions());\nvoid queryClient.prefetchQuery(todosOptions());\nconst todos = queryClient.getQueryData(todosOptions().queryKey);",
          "parts": [
            {
              "part": "as const",
              "meaning": "Keep the exact key values and readonly tuple shape."
            },
            {
              "part": "queryOptions",
              "meaning": "Carry the request result type with the shared options and key."
            },
            {
              "part": "useTodos",
              "meaning": "Hide the shared key and query definition behind a custom hook."
            },
            {
              "part": "queryClient.getQueryData(todosOptions().queryKey)",
              "meaning": "Infer the cached result type from the options key."
            }
          ]
        },
        {
          "title": "Write an explicit query type",
          "language": "tsx",
          "code": "const todos = useQuery<Todo[], Error>({\n  queryKey: ['todos'],\n  queryFn: fetchTodos,\n});",
          "parts": [
            {
              "part": "Todo[]",
              "meaning": "Describe the data returned by the query function."
            },
            {
              "part": "Error",
              "meaning": "Describe the expected error type; this is already the default."
            }
          ]
        },
        {
          "title": "Type mutation input and saved context",
          "language": "tsx",
          "code": "const add = useMutation<Todo, Error, { title: string }, { previousCount: number }>({\n  mutationFn: addTodo,\n  onMutate: () => ({ previousCount: 0 }),\n  onError: (error, variables, saved) => {\n    console.log(error.message, variables.title, saved?.previousCount);\n  },\n});",
          "parts": [
            {
              "part": "Todo",
              "meaning": "The successful mutation result type."
            },
            {
              "part": "Error",
              "meaning": "The mutation error type."
            },
            {
              "part": "{ title: string }",
              "meaning": "The variables accepted by mutate."
            },
            {
              "part": "{ previousCount: number }",
              "meaning": "The saved result returned by onMutate, traditionally called mutation context."
            },
            {
              "part": "saved?.previousCount",
              "meaning": "Handle the possibility that onMutate supplied no saved result."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Let the function describe the result",
          "points": [
            "Think of a labeled lunchbox: its label helps you choose without opening it. A typed request function gives later code that useful label.",
            "Inference means the compiler works out a type from existing code. A queryFn returning Promise<Todo[]> lets useQuery infer data as Todo[] | undefined.",
            "Check pending and error states before using successful data. The default error type is Error, and error can be null when nothing failed.",
            "A generic is a type argument supplied between angle brackets. useQuery<Todo[], Error> writes the result and error types explicitly; inference usually needs less repetition."
          ]
        },
        {
          "heading": "Type writes and saved values",
          "points": [
            "For useMutation, the four type arguments describe successful data, error, variables, and the onMutate return value. Variables are the input passed to mutate.",
            "The fourth type describes saved context, meaning information kept for later mutation callbacks. It does not describe React Context or the request input.",
            "Later callbacks may receive undefined instead of that saved value, so check it before reading fields. Current v5 also passes separate mutation function context.",
            "Give mutationFn a typed input and return value first. Like the lunchbox label, those types help callers understand what goes in and comes out."
          ]
        },
        {
          "heading": "Keep related definitions together",
          "points": [
            "A query key factory is an object of functions that produce keys consistently. Use as const to preserve exact values in readonly tuples.",
            "The queryOptions helper keeps a key and query function together while preserving their type relationship. Reuse its result with useQuery and prefetchQuery.",
            "Pass its queryKey into getQueryData to infer the cached result type too. The result can still be undefined when that entry contains no data.",
            "A custom hook wraps reusable hook logic, such as useTodos or useTodo(id). Build it from shared options so components never spell keys themselves."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Use inline useQuery for a small, unique screen query. Prefer one custom hook per reusable query when several components need the same behavior.",
            "Keep key factories, request functions, and options near their feature. Separate files when size makes them harder to read, rather than creating universal wrappers.",
            "Runtime validation checks real values while code runs; types alone cannot check incoming JSON. Validate inside the request function before returning data.",
            "Interview rule: infer from checked request functions, share repeated definitions, and hide repeated keys in hooks. Zod, covered in the TypeScript skill, is one way to check that data."
          ]
        }
      ],
      "terms": [
        {
          "term": "inference",
          "meaning": "The compiler working out a type from existing code."
        },
        {
          "term": "generic",
          "meaning": "A type argument that specializes a reusable function or type."
        },
        {
          "term": "query key factory",
          "meaning": "An object of functions that produce query keys consistently."
        },
        {
          "term": "queryOptions",
          "meaning": "A helper that preserves types when sharing a key and query function."
        },
        {
          "term": "custom hook",
          "meaning": "A function named with use that wraps reusable React hook logic."
        },
        {
          "term": "runtime validation",
          "meaning": "Checking real incoming values during execution before treating them as trusted data."
        }
      ],
      "examples": [
        {
          "title": "Infer a typed query result",
          "language": "tsx",
          "environment": "browser",
          "code": "import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\ntype Todo = { id: number; title: string };\nconst client = new QueryClient();\nconst fetchTodos = async (): Promise<Todo[]> => { await new Promise(r => setTimeout(r, 60)); return [{ id: 1, title: 'Learn Query' }]; };\nfunction Todos() {\n  const q = useQuery({ queryKey: ['todos'], queryFn: fetchTodos });\n  if (q.isPending) return <p>Loading...</p>;\n  if (q.isError) return <p>{q.error.message}</p>;\n  return <p>{q.data[0].title}</p>;\n}\nexport function App() {\n  return <QueryClientProvider client={client}><Todos /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import the Query tools used in this typed file.",
            "Step 2: Describe each returned todo with two required fields.",
            "Step 3: Create the shared client.",
            "Step 4: Declare the return type once and resolve a matching list after 60 ms.",
            "Step 5: Define the typed list reader.",
            "Step 6: Let the query function supply the data type automatically.",
            "Step 7: Handle the pending branch before reading data.",
            "Step 8: Use the default Error type to read its message in the error branch.",
            "Step 9: Read the inferred Todo array after the status checks.",
            "Step 10: Export the complete example component.",
            "Step 11: Provide the client to the list reader.",
            "Step 12: At first the page shows \"Loading...\". After the 60 ms request completes, it shows \"Learn Query\"."
          ],
          "output": "At first the page shows \"Loading...\". After the 60 ms request completes, it shows \"Learn Query\"."
        },
        {
          "title": "Share options and type a mutation",
          "language": "tsx",
          "environment": "browser",
          "code": "import { QueryClient, QueryClientProvider, queryOptions, useQuery, useMutation, useQueryClient } from '@tanstack/react-query';\ntype Todo = { id: number; title: string };\nconst client = new QueryClient();\nconst todoKeys = { all: () => ['todos'] as const, detail: (id: number) => ['todos', id] as const };\nconst fetchTodos = async (): Promise<Todo[]> => { await new Promise(r => setTimeout(r, 60)); return [{ id: 1, title: 'Learn Query' }]; };\nconst addTodo = async (input: { title: string }): Promise<Todo> => { await new Promise(r => setTimeout(r, 80)); return { id: 2, ...input }; };\nconst todosOptions = () => queryOptions({ queryKey: todoKeys.all(), queryFn: fetchTodos, staleTime: 30_000 });\nconst useTodos = () => useQuery(todosOptions());\nfunction Todos() {\n  const q = useTodos();\n  const queryClient = useQueryClient();\n  const add = useMutation<Todo, Error, { title: string }, { previousCount: number }>({\n    mutationFn: addTodo,\n    onMutate: () => ({ previousCount: queryClient.getQueryData(todosOptions().queryKey)?.length ?? 0 }),\n    onSuccess: (todo, _variables, saved) => {\n      console.log('previous count ' + saved?.previousCount);\n      queryClient.setQueryData(todosOptions().queryKey, old => [...(old ?? []), todo]);\n    },\n  });\n  if (q.isPending) return <p>Loading...</p>;\n  if (q.isError) return <p>{q.error.message}</p>;\n  return <div>{q.data.map(todo => todo.title).join(', ')}{' '}<button disabled={add.isPending || add.isSuccess} onClick={() => add.mutate({ title: 'Practice types' })}>{add.isPending ? 'Saving...' : 'Add'}</button></div>;\n}\nexport function App() {\n  return <QueryClientProvider client={client}><Todos /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import typed options and mutation helpers alongside the query tools.",
            "Step 2: Define the data shape returned by both request functions.",
            "Step 3: Create one client.",
            "Step 4: Produce consistent readonly list and detail keys in one factory.",
            "Step 5: Return a typed list after 60 ms.",
            "Step 6: Accept typed variables and return one typed todo after 80 ms.",
            "Step 7: Keep the typed list key, function, and freshness setting together.",
            "Step 8: Hide the list definition behind useTodos.",
            "Step 9: Define the component using the shared hook.",
            "Step 10: Read the list without writing a key in this component.",
            "Step 11: Access the same client for typed reads and writes.",
            "Step 12: Supply successful data, error, variables, and saved result types in that order.",
            "Step 13: Use the function with a matching typed input and result.",
            "Step 14: Read the inferred cached list and save its count for later callbacks.",
            "Step 15: Receive the saved result after a successful write.",
            "Step 16: Log the saved count, allowing for an absent saved result.",
            "Step 17: Append the returned todo using an inferred Todo array updater.",
            "Step 18: Handle the first request waiting state.",
            "Step 19: Read the typed error message only in its error branch.",
            "Step 20: Send valid variables, show the pending write, and prevent duplicate additions.",
            "Step 21: Export the complete example.",
            "Step 22: Provide the client used by the shared hook and mutation.",
            "Step 23: Initially: \"Loading...\". After the 60 ms list request: \"Learn Query Add\". Click Add: \"Learn Query Saving...\", with the button disabled. After the 80 ms write: \"Learn Query, Practice types Add\", with the button disabled. The console logs \"previous count 1\"."
          ],
          "output": "Initially: \"Loading...\". After the 60 ms list request: \"Learn Query Add\". Click Add: \"Learn Query Saving...\", with the button disabled. After the 80 ms write: \"Learn Query, Practice types Add\", with the button disabled. The console logs \"previous count 1\"."
        }
      ],
      "keyPoints": [
        "A typed queryFn usually supplies the data type automatically.",
        "Query errors default to Error; successful data still needs status checks.",
        "Mutation type arguments describe data, error, variables, and the onMutate result.",
        "queryOptions preserves types across queries, prefetching, and cache reads.",
        "Key factories and custom hooks keep keys consistent.",
        "Validate outside data before returning it from a request function."
      ],
      "commonMistakes": [
        "Writing a return type or type assertion does not validate an actual server response.",
        "Using any in a request function removes useful inferred checks downstream.",
        "Confusing mutation variables with the saved onMutate result gives callbacks the wrong types.",
        "Building a universal wrapper too early can hide useful options and complicate inference."
      ],
      "links": [
        {
          "title": "TypeScript",
          "url": "https://tanstack.com/query/latest/docs/framework/react/typescript",
          "kind": "article",
          "language": "English",
          "why": "Shows inference, error types, and typed shared options in small steps."
        }
      ]
    },
    {
      "topicId": "tq-infinite-queries",
      "summary": "useInfiniteQuery keeps several pages together. It helps you add more rows without replacing the rows already shown.",
      "syntax": [
        {
          "title": "Keep pages under one key",
          "language": "jsx",
          "code": "const todos = useInfiniteQuery({\n  queryKey: ['todos'],\n  queryFn: ({ pageParam }) => fetchTodos(pageParam),\n  initialPageParam: 1,\n  getNextPageParam: (lastPage) => lastPage.next,\n});",
          "parts": [
            {
              "part": "queryKey: ['todos']",
              "meaning": "All pages belong to this infinite query key."
            },
            {
              "part": "({ pageParam })",
              "meaning": "Query passes the page value into the fetching function."
            },
            {
              "part": "initialPageParam: 1",
              "meaning": "The first request uses page value 1; v5 requires this option."
            },
            {
              "part": "getNextPageParam: (lastPage) => lastPage.next",
              "meaning": "Return the next page value, or undefined when no page remains."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Add another page",
          "points": [
            "Think of a growing stack of trays: each new tray joins the ones already there. An infinite query keeps fetched pages together.",
            "A page parameter is the value identifying which group to fetch. The queryFn receives it as pageParam, inside its argument object.",
            "Pass one options object to useInfiniteQuery, including queryKey, queryFn, initialPageParam, and getNextPageParam. Version 5 requires initialPageParam for the first request.",
            "data.pages holds each returned page, while data.pageParams holds the corresponding page parameters. Their matching positions tell you which request produced each page."
          ]
        },
        {
          "heading": "Control the next request",
          "points": [
            "getNextPageParam reads the last returned page and returns the next page parameter. Return undefined when there are no more pages to fetch.",
            "hasNextPage tells you whether another page exists. fetchNextPage requests it, while isFetchingNextPage tells you that this extra request is running.",
            "The example adds numbered pages like the trays, then joins their labels for display. Its Load more button keeps earlier labels visible.",
            "Disable Load more while fetching, and when hasNextPage is false. Show the first loading state and handle errors before reading data.pages."
          ]
        }
      ],
      "terms": [
        {
          "term": "infinite query",
          "meaning": "A query that keeps fetched pages together and can request another page."
        },
        {
          "term": "page parameter",
          "meaning": "A value telling the fetching function which page to return."
        }
      ],
      "examples": [
        {
          "title": "Load two pages",
          "language": "jsx",
          "environment": "browser",
          "code": "import { useState } from 'react';\nimport { QueryClient, QueryClientProvider, useInfiniteQuery } from '@tanstack/react-query';\nasync function fetchPage({ pageParam }) {\n  await new Promise(resolve => setTimeout(resolve, 80));\n  return { label: `Page ${pageParam}`, next: pageParam < 2 ? pageParam + 1 : undefined };\n}\nfunction Pages() {\n  const q = useInfiniteQuery({ queryKey: ['pages'], queryFn: fetchPage, initialPageParam: 1, getNextPageParam: last => last.next });\n  if (q.isPending) return <p>Loading...</p>;\n  if (q.isError) return <p>Could not load pages.</p>;\n  return <><p>{q.data.pages.map(page => page.label).join(', ')}</p><button disabled={!q.hasNextPage || q.isFetchingNextPage} onClick={() => q.fetchNextPage()}>{q.isFetchingNextPage ? 'Loading more...' : q.hasNextPage ? 'Load more' : 'All loaded'}</button></>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Pages /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import useState to keep the client stable across renders.",
            "Step 2: Import the infinite query hook and the provider tools it needs.",
            "Step 3: Define fetchPage with pageParam supplied by Query, so each request selects a page.",
            "Step 4: Wait 80 milliseconds to make the loading states visible.",
            "Step 5: Return a label and the next page number; page 2 returns undefined to stop.",
            "Step 6: Define Pages to show all fetched pages together.",
            "Step 7: Start at page 1 and read each page's next value to choose another request.",
            "Step 8: Show Loading... before the first page arrives.",
            "Step 9: Show a message if fetching fails, before accessing pages.",
            "Step 10: Join page labels and request another page on click; disable the button during fetching and after completion.",
            "Step 11: Define App as the example's entry component.",
            "Step 12: Create one client for this mounted component.",
            "Step 13: Provide that client to Pages.",
            "Step 14: The screen starts with Loading..., then shows Page 1 and Load more; clicking eventually shows Page 1, Page 2 and All loaded."
          ],
          "output": "At first: Loading.... After about 80 ms: Page 1 and a Load more button. Click Load more: Page 1 stays visible and the disabled button says Loading more.... After about 80 ms: Page 1, Page 2 and a disabled All loaded button."
        }
      ],
      "keyPoints": [
        "Version 5 requires initialPageParam.",
        "queryFn receives pageParam in its argument object.",
        "data.pages and data.pageParams are matching arrays.",
        "Return undefined from getNextPageParam to stop.",
        "Guard Load more with hasNextPage and isFetchingNextPage."
      ],
      "commonMistakes": [
        "Reading data as a flat array instead of reading data.pages.",
        "Returning the same next page value forever.",
        "Using the same key for an ordinary query and an infinite query."
      ],
      "links": [
        {
          "title": "Infinite Queries",
          "url": "https://tanstack.com/query/latest/docs/framework/react/guides/infinite-queries",
          "kind": "article",
          "language": "English",
          "why": "Explains the page arrays and a Load more button together."
        }
      ]
    },
    {
      "topicId": "tq-error-handling",
      "summary": "Show failures where the reader can recover. Use an error boundary for a failed region and cache callbacks for shared reporting.",
      "syntax": [
        {
          "title": "Send a query error to a boundary",
          "language": "jsx",
          "code": "const todos = useQuery({\n  queryKey: ['todos'],\n  queryFn: fetchTodos,\n  throwOnError: true,\n});",
          "parts": [
            {
              "part": "throwOnError: true",
              "meaning": "Query throws a fetching failure during rendering so an enclosing error boundary can catch it."
            }
          ]
        },
        {
          "title": "Report failures across the client",
          "language": "jsx",
          "code": "const client = new QueryClient({\n  queryCache: new QueryCache({ onError: error => reportError(error) }),\n  mutationCache: new MutationCache({ onError: error => reportError(error) }),\n});",
          "parts": [
            {
              "part": "queryCache",
              "meaning": "Attach shared query failure reporting here."
            },
            {
              "part": "mutationCache",
              "meaning": "Attach shared mutation failure reporting here."
            },
            {
              "part": "reportError(error)",
              "meaning": "Your function can show a short notification or record the failure."
            }
          ]
        },
        {
          "title": "Allow recovery after a failure",
          "language": "jsx",
          "code": "const content = (\n  <QueryErrorResetBoundary>\n    {({ reset }) => (\n      <ErrorBoundary onReset={reset} fallbackRender={({ resetErrorBoundary }) => (\n        <button onClick={() => resetErrorBoundary()}>Try again</button>\n      )}>\n        <Todos />\n      </ErrorBoundary>\n    )}\n  </QueryErrorResetBoundary>);",
          "parts": [
            {
              "part": "onReset={reset}",
              "meaning": "Tell Query to allow another attempt when the error boundary resets."
            },
            {
              "part": "resetErrorBoundary()",
              "meaning": "Clear the error screen so the query component can mount and try again."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Keep recovery nearby",
          "points": [
            "An error boundary replaces a broken screen region with recovery controls. Think of a tripped room fuse that leaves other rooms working.",
            "Set throwOnError: true so Query throws a fetching failure during rendering for a boundary to catch. Its former name was useErrorBoundary.",
            "Place recovery near the affected list or form, where someone can act. Keep useful existing data visible when a background refresh fails.",
            "QueryErrorResetBoundary provides reset, which allows another query attempt. Connect it to the error boundary's onReset, then offer a Try again button. The examples use ErrorBoundary from the react-error-boundary package, because React has no built-in boundary for function components."
          ]
        },
        {
          "heading": "Share reporting",
          "points": [
            "Global handling means one shared place reports failures. Configure QueryCache and MutationCache onError callbacks on QueryClient for query and mutation failures.",
            "A toast is a brief notification, such as Could not save. Shared callbacks can show one, while nearby controls explain recovery actions.",
            "Version 5 removes onSuccess, onError, and onSettled from useQuery. Use cache callbacks or effects for side effects; mutation callbacks remain available.",
            "The example's boundary isolates the failed region like the room fuse. Resetting it retries the query; the shared callback logs the failure."
          ]
        }
      ],
      "terms": [
        {
          "term": "error boundary",
          "meaning": "A component that catches rendering errors below it and shows recovery content."
        },
        {
          "term": "reset",
          "meaning": "Allowing the failed query to try again when the error boundary clears."
        },
        {
          "term": "global handling",
          "meaning": "Shared failure reporting configured once for a client."
        },
        {
          "term": "toast",
          "meaning": "A short notification shown without replacing the current content."
        }
      ],
      "examples": [
        {
          "title": "Fail once, then retry",
          "language": "jsx",
          "environment": "browser",
          "code": "import { useState } from 'react';\nimport { ErrorBoundary } from 'react-error-boundary';\nimport { QueryClient, QueryClientProvider, QueryCache, MutationCache, QueryErrorResetBoundary, useQuery } from '@tanstack/react-query';\nlet attempts = 0;\nasync function fetchTitle() {\n  const attempt = ++attempts; await new Promise(resolve => setTimeout(resolve, 80));\n  if (attempt === 1) throw new Error('Try again');\n  return 'Recovered';\n}\nfunction Title() {\n  const q = useQuery({ queryKey: ['title'], queryFn: fetchTitle, retry: false, throwOnError: true });\n  return <p>{q.isPending ? 'Loading...' : q.data}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient({ queryCache: new QueryCache({ onError: e => console.log(e.message) }), mutationCache: new MutationCache({ onError: e => console.log(e.message) }) }));\n  return <QueryClientProvider client={client}><QueryErrorResetBoundary>{({ reset }) => <ErrorBoundary onReset={reset} fallbackRender={({ resetErrorBoundary }) => <button onClick={() => resetErrorBoundary()}>Try again</button>}><Title /></ErrorBoundary>}</QueryErrorResetBoundary></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import useState to retain one client.",
            "Step 2: Import ErrorBoundary from react-error-boundary; install that package to use this function component wrapper.",
            "Step 3: Import the query tools, reset boundary, and shared reporting classes.",
            "Step 4: Count requests so the first one can fail deliberately.",
            "Step 5: Define the fake fetching function.",
            "Step 6: Remember this attempt and wait 80 milliseconds before settling it.",
            "Step 7: Reject only the first request with the message Try again.",
            "Step 8: Return Recovered for later requests.",
            "Step 9: Define the component inside the error boundary.",
            "Step 10: Disable automatic retries and send failures to the boundary during rendering.",
            "Step 11: Show Loading... until data arrives; the boundary handles thrown errors.",
            "Step 12: Define App to connect reporting and recovery.",
            "Step 13: Create a client with query and mutation failure callbacks that log their messages.",
            "Step 14: Wrap Title with both boundaries; clicking Try again clears the error screen and calls Query's reset.",
            "Step 15: The screen shows Loading..., then Try again, then Loading... after the click, and finally Recovered."
          ],
          "output": "On a fresh run: Loading.... After about 80 ms: a Try again button; console.log prints Try again once. React also reports the deliberately caught error in the developer console. Click Try again: Loading.... After about 80 ms: Recovered."
        }
      ],
      "keyPoints": [
        "throwOnError is the v5 name for useErrorBoundary.",
        "Connect QueryErrorResetBoundary's reset to the error boundary's onReset.",
        "QueryCache and MutationCache support shared onError callbacks.",
        "useQuery has no onSuccess, onError, or onSettled callbacks in v5.",
        "Put useful recovery controls near the failure."
      ],
      "commonMistakes": [
        "Adding a removed onError option to useQuery.",
        "Clearing only the error boundary without allowing Query to retry.",
        "Replacing a useful list with an error screen after every background failure."
      ],
      "links": [
        {
          "title": "React Query Error Handling",
          "url": "https://tkdodo.eu/blog/react-query-error-handling",
          "kind": "article",
          "language": "English",
          "why": "Explains nearby recovery and shared reporting, with notes about v5 changes."
        }
      ]
    },
    {
      "topicId": "tq-suspense-ssr",
      "summary": "useSuspenseQuery lets a surrounding Suspense component show the initial loading screen. Server rendering can send ready data so the browser starts with useful content.",
      "syntax": [
        {
          "title": "Read data beneath Suspense",
          "language": "jsx",
          "code": "function Todos() {\n  const { data } = useSuspenseQuery({ queryKey: ['todos'], queryFn: fetchTodos });\n  return <p>{data.title}</p>;\n}\nconst content = <Suspense fallback={<p>Loading...</p>}><Todos /></Suspense>;",
          "parts": [
            {
              "part": "useSuspenseQuery",
              "meaning": "Pause rendering until data exists, or send an initial failure to an error boundary."
            },
            {
              "part": "fallback={<p>Loading...</p>}",
              "meaning": "Show this content while the child waits for its first data."
            }
          ]
        },
        {
          "title": "Transfer prefetched data",
          "language": "jsx",
          "code": "async function prepareState() {\n  const serverClient = new QueryClient();\n  await serverClient.prefetchQuery({ queryKey: ['todos'], queryFn: fetchTodos });\n  return dehydrate(serverClient);\n}\nconst content = <HydrationBoundary state={state}><Todos /></HydrationBoundary>;",
          "parts": [
            {
              "part": "new QueryClient()",
              "meaning": "Create a separate server client for each request."
            },
            {
              "part": "prefetchQuery",
              "meaning": "Fetch the query before rendering the page."
            },
            {
              "part": "dehydrate(serverClient)",
              "meaning": "Produce query state that the server can pass to the browser."
            },
            {
              "part": "<HydrationBoundary state={state}>",
              "meaning": "Restore the transferred query state beneath an existing QueryClientProvider."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Wait outside the component",
          "points": [
            "Suspense is a waiting area around unfinished content, like a waiting room. Its fallback is the temporary content shown while children wait.",
            "useSuspenseQuery returns defined data whenever its component renders successfully. Initial loading reaches the nearest Suspense fallback; initial errors reach an error boundary.",
            "A background failure can leave existing data visible instead of reaching the boundary. You can throw that error yourself when recovery requires it.",
            "A waterfall means requests wait for earlier requests unnecessarily. Start independent work together through prefetching or useSuspenseQueries, because same-component suspense queries run sequentially."
          ]
        },
        {
          "heading": "Bring ready data from the server",
          "points": [
            "Server rendering builds the first page on the server. Prefetch means fetch before rendering; dehydrate means turn stored query data into transferable state.",
            "Pass that state to the browser; hydrate means restore it into Query's stored data. HydrationBoundary or hydrate performs this restoration before children need data.",
            "This supports Next.js server rendering so the first render already has data. Use separate server clients per request and an appropriate staleTime.",
            "The example shows only the browser waiting room: Loading... is the fallback until the title arrives. Server prefetching can avoid that initial wait."
          ]
        }
      ],
      "terms": [
        {
          "term": "Suspense fallback",
          "meaning": "Temporary content React shows while a child waits for data."
        },
        {
          "term": "waterfall",
          "meaning": "Requests waiting for earlier requests even when they could start together."
        },
        {
          "term": "prefetch and dehydrate",
          "meaning": "Fetch data early, then turn its stored query state into a form that can be transferred."
        },
        {
          "term": "hydrate",
          "meaning": "Restore transferred query state into the browser's Query client."
        }
      ],
      "examples": [
        {
          "title": "Show a waiting fallback",
          "language": "jsx",
          "environment": "browser",
          "code": "import { Suspense, useState } from 'react';\nimport { QueryClient, QueryClientProvider, useSuspenseQuery } from '@tanstack/react-query';\nasync function fetchTitle() {\n  await new Promise(resolve => setTimeout(resolve, 80));\n  return 'Ready title';\n}\nfunction Title() {\n  const { data } = useSuspenseQuery({ queryKey: ['title'], queryFn: fetchTitle });\n  return <p>{data}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient());\n  return <QueryClientProvider client={client}><Suspense fallback={<p>Loading...</p>}><Title /></Suspense></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import Suspense for the waiting screen and useState for the stable client.",
            "Step 2: Import useSuspenseQuery and the provider tools.",
            "Step 3: Define a fake successful fetching function.",
            "Step 4: Wait 80 milliseconds so the Suspense fallback appears.",
            "Step 5: Return Ready title as the resolved data.",
            "Step 6: Define the component that needs the title.",
            "Step 7: Read defined data after Query finishes; the component suspends before that.",
            "Step 8: Show the title without an initial pending branch.",
            "Step 9: Define App to place the waiting screen outside Title.",
            "Step 10: Keep the client above the Suspense boundary so suspended children do not recreate it.",
            "Step 11: Supply the client and show Loading... while Title waits; add an error boundary for failing queries.",
            "Step 12: The screen first shows Loading..., then Ready title when the request finishes."
          ],
          "output": "At first the page shows Loading.... Once the 80 ms request completes and React commits the content, it shows Ready title."
        }
      ],
      "keyPoints": [
        "useSuspenseQuery returns defined data on successful renders.",
        "Initial loading uses Suspense; initial failures use an error boundary.",
        "Fetch independent queries together to avoid waterfalls.",
        "Prefetch, dehydrate, transfer, then hydrate for server rendering.",
        "Use a separate server QueryClient for each request."
      ],
      "commonMistakes": [
        "Expecting Suspense itself to catch errors.",
        "Putting several useSuspenseQuery calls in one component and assuming they fetch together.",
        "Sharing a server client between different users' requests.",
        "Forgetting to transfer prefetched state to the browser."
      ],
      "links": [
        {
          "title": "Suspense",
          "url": "https://tanstack.com/query/latest/docs/framework/react/guides/suspense",
          "kind": "article",
          "language": "English",
          "why": "Introduces the dedicated hooks, fallback behavior, and error recovery."
        }
      ]
    },
    {
      "topicId": "tq-testing",
      "summary": "Test what your component shows while Query handles a controlled request. Give each test its own client so earlier results cannot affect later tests.",
      "explanation": [
        {
          "heading": "Give each test a clean start",
          "points": [
            "Think of each test as cooking with a clean bowl. Create a new QueryClient for every test so stored results cannot leak between tests.",
            "Wrap the component in QueryClientProvider using that test's client. The example creates its client inside App, so each fresh mount starts separately.",
            "Set retry: false in the test client's query defaults to avoid repeated failed requests. An explicit query retry setting overrides those defaults.",
            "Set gcTime: Infinity if cleanup timers keep the test process open. Unmount after each test, and clear any client you keep outside components."
          ]
        },
        {
          "heading": "Check visible behavior",
          "points": [
            "A mock is a controlled replacement for a dependency. Replace fetch or the queryFn's module with predictable success and failure responses, keeping Query real.",
            "Render the example and check Loading... immediately. Then await findByText('Learn Query'); findBy waits until the requested visible result appears or times out.",
            "Use waitFor for another changing condition; it repeats a check until it passes. Avoid fixed delays, which depend on computer speed.",
            "The fake fetcher supplies a known title, like measured ingredients in the clean bowl. Assert your component's output rather than Query's internal behavior."
          ]
        }
      ],
      "terms": [
        {
          "term": "mock",
          "meaning": "A controlled replacement for a dependency that makes test outcomes predictable."
        },
        {
          "term": "findBy",
          "meaning": "A testing helper that waits for a matching visible element before returning it."
        },
        {
          "term": "waitFor",
          "meaning": "A testing helper that repeats an assertion until it passes or times out."
        }
      ],
      "examples": [
        {
          "title": "A component with a fresh client",
          "language": "jsx",
          "environment": "browser",
          "code": "import { useState } from 'react';\nimport { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nasync function fetchTitle() {\n  await new Promise(resolve => setTimeout(resolve, 80));\n  return 'Learn Query';\n}\nfunction Title() {\n  const q = useQuery({ queryKey: ['title'], queryFn: fetchTitle });\n  if (q.isPending) return <p>Loading...</p>;\n  if (q.isError) return <p>Could not load title.</p>;\n  return <p>{q.data}</p>;\n}\nexport default function App() {\n  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } }));\n  return <QueryClientProvider client={client}><Title /></QueryClientProvider>;\n}",
          "walkthrough": [
            "Step 1: Import useState to keep a test's client stable while its component remains mounted.",
            "Step 2: Import the real Query tools so the test exercises their integration with the component.",
            "Step 3: Define a controlled fetching function instead of using a real service.",
            "Step 4: Delay its answer by 80 milliseconds so the loading screen is visible.",
            "Step 5: Return Learn Query as the known successful response.",
            "Step 6: Define the component whose visible behavior matters to the test.",
            "Step 7: Keep useQuery real and supply the fake queryFn.",
            "Step 8: Show Loading... for the immediate assertion after rendering.",
            "Step 9: Provide an error message that a separate rejection test could check.",
            "Step 10: Display the result that findByText('Learn Query') should await.",
            "Step 11: Define App as a fresh wrapper for each test mount.",
            "Step 12: Create this mount's client with retries disabled and cleanup timers removed.",
            "Step 13: Supply the client to Title; render App, assert loading, await the title, then unmount during test cleanup.",
            "Step 14: The screen initially shows Loading... and later shows Learn Query."
          ],
          "output": "Immediately after rendering: Loading.... After the fake request resolves: Learn Query. In a test, await findByText('Learn Query') instead of waiting a fixed number of milliseconds."
        }
      ],
      "keyPoints": [
        "Create a fresh QueryClient for every test.",
        "Disable retries in the test client and use gcTime: Infinity when needed.",
        "Wrap the tested component in QueryClientProvider.",
        "Await findBy or waitFor instead of using fixed delays.",
        "Mock the request dependency and test your own visible behavior."
      ],
      "commonMistakes": [
        "Sharing one client's stored results between tests.",
        "Mocking useQuery so completely that the real provider setup is never exercised.",
        "Using a fixed sleep before every assertion.",
        "Keeping an explicit query retry option that overrides the test client's defaults."
      ],
      "links": [
        {
          "title": "Testing",
          "url": "https://tanstack.com/query/latest/docs/framework/react/guides/testing",
          "kind": "article",
          "language": "English",
          "why": "Shows fresh providers, disabled retries, and waiting for results."
        }
      ]
    }
  ];
