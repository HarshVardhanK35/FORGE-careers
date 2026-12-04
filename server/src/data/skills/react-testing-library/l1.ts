// React Testing Library, level 1 (basics): 3 sets of 21 questions.
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const REACT_TESTING_LIBRARY_LEVEL_1: QuestionBank = {
  skillId: "react-testing-library",
  level: 1,
  questions: [
    {
      "id": "rtl-philosophy-l1-s1-q01",
      "topicId": "rtl-philosophy",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction LibraryDesk() { return <button>Borrow atlas</button>; }\ntest('reader finds the borrowing action', () => {\n  render(<LibraryDesk />);\n  expect(screen.getByRole('button', { name: 'Borrow atlas' })).toBeVisible();\n});\ntest('reader sees a return action', () => {\n  render(<LibraryDesk />);\n  expect(screen.queryByRole('button', { name: 'Return atlas' })).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Which statement describes the testing approach encouraged by React Testing Library?",
        "options": [
          "Tests focus on private component methods as evidence of successful user tasks.",
          "Tests focus on state variable names as evidence of successful user tasks.",
          "Tests focus on user interactions and visible UI outcomes when checking a feature.",
          "Tests focus on component render counts as evidence of successful user tasks."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `LibraryDesk` is tested and why the summary has that result.",
        "keyPoints": [
          "`LibraryDesk` renders a button with the visible name `Borrow atlas`.",
          "`getByRole` finds that button, so the visibility assertion passes.",
          "`queryByRole` returns null for the missing `Return atlas` button.",
          "`toBeInTheDocument` fails on null, leaving one passing and one failing test."
        ],
        "modelAnswer": "The first test renders `LibraryDesk` and finds the button named `Borrow atlas`. Its visibility assertion passes because that button is visible. The second test renders a fresh component, but `queryByRole` cannot find a button named `Return atlas` and returns null. The positive `toBeInTheDocument` assertion fails, so the summary contains one failed test and one passed test."
      }
    },
    {
      "id": "rtl-render-screen-l1-s1-q02",
      "topicId": "rtl-render-screen",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction Planetarium() { return <h1>Evening sky show</h1>; }\ntest('shows the exhibition heading', () => {\n  render(<Planetarium />);\n  expect(screen.getByText('Evening sky show')).toHaveTextContent('Evening sky show');\n});\ntest('heading has the expected level', () => {\n  render(<Planetarium />);\n  expect(screen.getByText('Evening sky show').tagName).toBe('H2');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is `screen` in React Testing Library?",
        "options": [
          "A collection of query functions bound to the document body for test assertions.",
          "A collection of render options that set the simulated browser viewport size for tests.",
          "A collection of component instances exposing their current state during tests.",
          "A collection of captured screenshots used to compare visual layouts in tests."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-queries-l1-s1-q03",
      "topicId": "rtl-queries",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction TicketDesk() {\n  return <><button>Reserve balcony</button><button>Cancel balcony</button></>;\n}\ntest('finds the reservation control', () => {\n  render(<TicketDesk />);\n  expect(screen.getByRole('button', { name: 'Reserve balcony' })).toHaveTextContent('Reserve');\n});\ntest('finds the cancellation control', () => {\n  render(<TicketDesk />);\n  expect(screen.getByRole('button', { name: 'Cancel balcony' })).toHaveTextContent('Cancel');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "How does `getByRole` differ from `queryByRole` when neither finds a matching element?",
        "options": [
          "`getByRole` returns an empty array, while `queryByRole` returns a null value.",
          "`getByRole` returns a null value, while `queryByRole` throws a clear query error.",
          "`getByRole` returns a rejected promise, while `queryByRole` returns an array.",
          "`getByRole` throws a query error, while `queryByRole` returns a null value."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-user-event-l1-s1-q04",
      "topicId": "rtl-user-event",
      "set": 1,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction KnitCounter() {\n  const [rows, setRows] = useState(2);\n  return <button onClick={() => setRows(rows + 1)}>Rows: {rows}</button>;\n}\ntest('records a completed row', async () => {\n  const user = userEvent.setup();\n  render(<KnitCounter />);\n  await user.click(screen.getByRole('button', { name: 'Rows: 2' }));\n  expect(screen.getByText('Rows: 3')).toBeVisible();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why create a `user` instance with `userEvent.setup()` in an interaction test?",
        "options": [
          "It creates a renderer that replaces the DOM with a component state object.",
          "It creates an interaction session that tracks input device state during tests.",
          "It creates a snapshot serializer that records the rendered DOM after input changes.",
          "It creates a mock event handler that records the callbacks of a component."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-forms-l1-s1-q05",
      "topicId": "rtl-forms",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction BakeryOrder({ onSubmit }) {\n  return <form onSubmit={e => {\n    e.preventDefault();\n    const fields = e.currentTarget.elements;\n    onSubmit({ loaf: fields.loaf.value, note: fields.note.value });\n  }}>\n    <label>Loaf<input name=\"loaf\" /></label>\n    <label>Note<input name=\"note\" /></label><button>Place order</button>\n  </form>;\n}\ntest('submits the entered bakery details', async () => {\n  const user = userEvent.setup();\n  const onSubmit = jest.fn();\n  render(<BakeryOrder onSubmit={onSubmit} />);\n  await user.type(screen.getByLabelText('Loaf'), 'Rye');\n  await user.type(screen.getByLabelText('Note'), 'Sliced');\n  await user.click(screen.getByRole('button', { name: 'Place order' }));\n  expect(onSubmit).toHaveBeenCalledWith({ loaf: 'Rye', note: 'Sliced' });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does `e.preventDefault()` do inside the `BakeryOrder` submit handler?",
        "options": [
          "It clears the entered field values before the handler reads their contents.",
          "It stops the submit event from reaching ancestor handlers through bubbling.",
          "It marks the form fields invalid before the handler checks their contents.",
          "It cancels the browser submission while the handler processes the form data."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-jest-dom-l1-s1-q06",
      "topicId": "rtl-jest-dom",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction HarborNotice() { return <p>Ferry boarding</p>; }\ntest('boarding notice exists', () => {\n  render(<HarborNotice />);\n  expect(screen.getByText('Ferry boarding')).toBeInTheDocument();\n});\ntest('delay notice is absent', () => {\n  render(<HarborNotice />);\n  expect(screen.queryByText('Sailing delayed')).not.toBeInTheDocument();\n});\ntest('boarding notice is absent', () => {\n  render(<HarborNotice />);\n  expect(screen.queryByText('Ferry boarding')).not.toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "What does the jest-dom extension contribute to a Jest test environment?",
        "options": [
          "It adds DOM assertions that describe element properties in readable expectations.",
          "It adds a DOM renderer that mounts React components into a simulated document.",
          "It adds a DOM event driver that simulates keyboard and pointer interactions.",
          "It adds a DOM snapshot viewer that displays rendered components as screenshots."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the three `HarborNotice` tests produce the summary.",
        "keyPoints": [
          "`HarborNotice` renders `Ferry boarding` in the document.",
          "The positive `toBeInTheDocument` assertion passes for that notice.",
          "`queryByText` returns null for `Sailing delayed`, so the negative assertion passes.",
          "The negative assertion fails for the present `Ferry boarding` notice."
        ],
        "modelAnswer": "The first test renders `HarborNotice` and confirms that `Ferry boarding` is in the document. The second test cannot find `Sailing delayed`, so `queryByText` returns null and the negative assertion passes. The third test does find `Ferry boarding`, making its negative `toBeInTheDocument` assertion fail. The summary therefore reports one failed test and two passed tests."
      }
    },
    {
      "id": "rtl-async-l1-s1-q07",
      "topicId": "rtl-async",
      "set": 1,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction Greenhouse() {\n  const [message, setMessage] = useState('Reading sensor');\n  useEffect(() => {\n    const timer = setTimeout(() => setMessage('Orchid watered'), 10);\n    return () => clearTimeout(timer);\n  }, []);\n  return <p>{message}</p>;\n}\ntest('shows the completed watering message', async () => {\n  render(<Greenhouse />);\n  expect(await screen.findByText('Orchid watered')).toBeVisible();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does `findByText` return to its caller?",
        "options": [
          "An element reference returned synchronously after it checks the rendered DOM.",
          "An array of matching text nodes returned after it checks the current document.",
          "A promise that resolves to a matching element or rejects when waiting fails.",
          "A boolean value returned after it checks whether a text match can be located."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-mock-api-l1-s1-q08",
      "topicId": "rtl-mock-api",
      "set": 1,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction MuseumCard() {\n  const [title, setTitle] = useState('Loading exhibit');\n  useEffect(() => {\n    fetch('/exhibit').then(r => r.json()).then(data => setTitle(data.title));\n  }, []);\n  return <h2>{title}</h2>;\n}\ntest('shows the mocked exhibit', async () => {\n  const originalFetch = globalThis.fetch;\n  globalThis.fetch = jest.fn().mockResolvedValue({\n    json: async () => ({ title: 'Bronze compass' })\n  });\n  try {\n    render(<MuseumCard />);\n    expect(await screen.findByText('Bronze compass')).toBeVisible();\n    expect(globalThis.fetch).toHaveBeenCalledWith('/exhibit');\n  } finally { globalThis.fetch = originalFetch; }\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does `mockResolvedValue` configure on a Jest mock function?",
        "options": [
          "The next call receives the supplied value as an extra argument to the mock.",
          "The mock returns a promise that resolves to the supplied value when invoked.",
          "The mock throws the supplied value as a synchronous error when it is called.",
          "The next call replaces the recorded call history with the supplied value."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-props-callbacks-l1-s1-q09",
      "topicId": "rtl-props-callbacks",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction ParcelDesk({ onClick }) { return <button onClick={onClick}>Collect parcel</button>; }\ntest('notifies the collection handler', async () => {\n  const user = userEvent.setup();\n  const onClick = jest.fn();\n  render(<ParcelDesk onClick={onClick} />);\n  await user.click(screen.getByRole('button', { name: 'Collect parcel' }));\n  expect(onClick).toHaveBeenCalledTimes(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What is a callback prop such as `onClick`?",
        "options": [
          "A function a parent passes so a child can report an interaction or outcome.",
          "A stored DOM attribute that a child reads to recover its earlier event data.",
          "A component state value that a child changes through a setter from React.",
          "A rendered child element that a parent inserts into the component output."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-lists-conditional-l1-s1-q10",
      "topicId": "rtl-lists-conditional",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction TrailPack() {\n  return <ul>{['Lantern', 'Canteen', 'Map case'].map(item => <li key={item}>{item}</li>)}</ul>;\n}\ntest('counts packed supplies', () => {\n  render(<TrailPack />);\n  expect(screen.getAllByRole('listitem')).toHaveLength(3);\n});\ntest('checks the second supply', () => {\n  render(<TrailPack />);\n  expect(screen.getAllByRole('listitem')[1]).toHaveTextContent('Map case');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is the purpose of `key` on the elements created by `map` in `TrailPack`?",
        "options": [
          "It gives the browser a selector for finding elements through the DOM id API.",
          "It gives assistive tools a readable label for announcing the list contents.",
          "It gives the query engine a filter for selecting a specific element role.",
          "It gives React a stable identity for matching siblings when a list changes."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `TrailPack` is rendered and why one test fails.",
        "keyPoints": [
          "`TrailPack` renders three `li` elements inside a `ul`.",
          "`getAllByRole` returns the list items in document order.",
          "`toHaveLength(3)` passes because three items match.",
          "Index 1 contains `Canteen`, so expecting `Map case` fails."
        ],
        "modelAnswer": "`TrailPack` maps its three supplies into three `li` elements. The first test uses `getAllByRole` and passes because the returned array has length three. The second test selects index 1, which is the second item, `Canteen`. That item does not contain `Map case`, so the summary reports one failed test and one passed test."
      }
    },
    {
      "id": "rtl-router-context-l1-s1-q11",
      "topicId": "rtl-router-context",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nimport { MemoryRouter, Routes, Route, Link } from 'react-router';\nfunction ObservatoryRoutes() {\n  return <Routes>\n    <Route path=\"/\" element={<Link to=\"/telescope\">Visit telescope</Link>} />\n    <Route path=\"/telescope\" element={<h1>Telescope gallery</h1>} />\n  </Routes>;\n}\ntest('opens the telescope route', async () => {\n  const user = userEvent.setup();\n  render(<MemoryRouter initialEntries={['/']}><ObservatoryRoutes /></MemoryRouter>);\n  await user.click(screen.getByRole('link', { name: 'Visit telescope' }));\n  expect(await screen.findByText('Telescope gallery')).toBeVisible();\n  expect(screen.queryByRole('link', { name: 'Visit telescope' })).not.toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why is `MemoryRouter` useful in a component test?",
        "options": [
          "It creates a shared cache of server responses that route components can read later.",
          "It supplies router context with navigation history held in memory during tests.",
          "It replaces link elements with buttons so tests can simulate route actions.",
          "It stores navigation history in a database that test workers can share."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-what-to-test-l1-s1-q12",
      "topicId": "rtl-what-to-test",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction CafeMenu({ restyled = false }) {\n  return <button className={restyled ? 'cafe-fresh' : 'cafe-classic'}>Order cocoa</button>;\n}\ntest('visible behavior survives a restyle', () => {\n  const { rerender } = render(<CafeMenu />);\n  rerender(<CafeMenu restyled />);\n  expect(screen.getByRole('button', { name: 'Order cocoa' })).toBeVisible();\n});\ntest('old styling class survives a restyle', () => {\n  const { rerender } = render(<CafeMenu />);\n  rerender(<CafeMenu restyled />);\n  expect(screen.getByRole('button', { name: 'Order cocoa' })).toHaveClass('cafe-classic');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Which description best fits an implementation detail in a component test?",
        "options": [
          "A customer requirement describing the outcome that a feature must support.",
          "An accessibility requirement describing how a control should be announced.",
          "An internal design choice that can change while user behavior stays stable.",
          "A user interaction describing how someone completes a task through the UI."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-accessibility-l1-s1-q13",
      "topicId": "rtl-accessibility",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction AudioGuide() { return <button aria-label=\"Play narration\">▶</button>; }\ntest('locates the named audio control', () => {\n  render(<AudioGuide />);\n  expect(screen.getByRole('button', { name: 'Play narration' })).toBeVisible();\n});\ntest('locates it by a different accessible name', () => {\n  render(<AudioGuide />);\n  expect(screen.queryByRole('button', { name: 'Pause narration' })).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does the `button` role communicate about `AudioGuide` to assistive technology?",
        "options": [
          "It communicates that the element is an interactive control for an action.",
          "It communicates the current icon artwork used to decorate the control area.",
          "It communicates the CSS layout used to position the control on the page.",
          "It communicates the callback function name used by the component handler."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-hooks-l1-s1-q14",
      "topicId": "rtl-hooks",
      "set": 1,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { renderHook, act } from '@testing-library/react';\nfunction useStitchCount() {\n  const [count, setCount] = useState(4);\n  return { count, addStitch: () => setCount(value => value + 1) };\n}\nfunction StitchBadge() { return <output>{useStitchCount().count}</output>; }\ntest('increments the hook count', () => {\n  const { result } = renderHook(() => useStitchCount());\n  act(() => result.current.addStitch());\n  expect(result.current.count).toBe(5);\n});\ntest('a new hook starts at the initial count', () => {\n  const { result } = renderHook(() => useStitchCount());\n  expect(result.current.count).toBe(5);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is the purpose of `act` around a state update in a hook test?",
        "options": [
          "It replaces state setters with mocks so assertions can inspect their recorded call data.",
          "It blocks component rendering so assertions can inspect an earlier stored state value.",
          "It flushes pending React updates so assertions can inspect the resulting state.",
          "It creates another hook instance so assertions can compare separate state values."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-debugging-l1-s1-q15",
      "topicId": "rtl-debugging",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction StudioDoor() { return <button>Enter rehearsal</button>; }\ntest('uses the wrong control name', () => {\n  render(<StudioDoor />);\n  expect(screen.getByRole('button', { name: 'Leave rehearsal' })).toBeVisible();\n});\ntest('uses the corrected control name', () => {\n  render(<StudioDoor />);\n  expect(screen.getByRole('button', { name: 'Enter rehearsal' })).toBeVisible();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does `screen.debug()` help a developer inspect while diagnosing a test?",
        "options": [
          "A list of component state transitions collected from the React update queue.",
          "A list of HTTP response bodies collected from the browser networking layer.",
          "A coverage report listing branches that the current test has not executed.",
          "A readable representation of the current DOM that the test can query."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-snapshots-mistakes-l1-s1-q16",
      "topicId": "rtl-snapshots-mistakes",
      "set": 1,
      "environment": "node",
      "code": "import { render } from '@testing-library/react';\nfunction PotteryTag() { return <p>Glazed bowl</p>; }\ntest('matches the saved tag markup', () => {\n  const { container } = render(<PotteryTag />);\n  expect(container.firstChild).toMatchInlineSnapshot(`\n<p>\n  Glazed bowl\n</p>\n`);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "How should a developer handle a changed snapshot during review?",
        "options": [
          "Confirm the Jest process completed, then replace the saved output as routine.",
          "Review whether the changed output is intended before approving an updated saved value.",
          "Compare the test file sizes, then keep whichever saved output is more compact.",
          "Check whether coverage increased, then accept the output with the higher score."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-queries-l1-s1-q17",
      "topicId": "rtl-queries",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction RepairForm() {\n  return <><label htmlFor=\"repair-bike\">Bicycle model</label><input id=\"repair-bike\" defaultValue=\"Roadster\" /></>;\n}\ntest('finds the labelled repair field', () => {\n  render(<RepairForm />);\n  expect(screen.getByLabelText('Bicycle model')).toHaveValue('Roadster');\n});\ntest('checks whether that field is blank', () => {\n  render(<RepairForm />);\n  expect(screen.getByLabelText('Bicycle model')).toHaveValue('');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Why is a visible label useful beyond making `getByLabelText` available in a test?",
        "options": [
          "It specifies the submitted field value before a person enters their response.",
          "It applies browser validation rules before a person submits the form data.",
          "It sets the field placeholder before a person focuses the associated input.",
          "It helps people understand what information belongs in the associated field."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-user-event-l1-s1-q18",
      "topicId": "rtl-user-event",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction CourierSpeed() {\n  return <label>Delivery speed<select defaultValue=\"economy\">\n    <option value=\"economy\">Economy parcel</option>\n    <option value=\"express\">Express parcel</option>\n  </select></label>;\n}\ntest('selects express delivery', async () => {\n  const user = userEvent.setup();\n  render(<CourierSpeed />);\n  await user.selectOptions(screen.getByRole('combobox', { name: 'Delivery speed' }), 'express');\n  expect(screen.getByRole('combobox')).toHaveValue('express');\n  expect(screen.getByRole('option', { name: 'Economy parcel' }).selected).toBe(true);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "Which statement describes the `value` of an `option` in a native `select`?",
        "options": [
          "It supplies the data value represented by that choice in the select control.",
          "It supplies the accessible role used to identify that choice in the document.",
          "It supplies the current CSS class used to highlight that choice when it is selected.",
          "It supplies the visible label used to describe that choice above the control."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-async-l1-s1-q19",
      "topicId": "rtl-async",
      "set": 1,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction AquariumPanel() {\n  const [ready, setReady] = useState(false);\n  useEffect(() => {\n    const timer = setTimeout(() => setReady(true), 10);\n    return () => clearTimeout(timer);\n  }, []);\n  return <p>{ready ? 'Coral tank ready' : 'Checking tank'}</p>;\n}\ntest('has no leak warning after the check completes', async () => {\n  render(<AquariumPanel />);\n  await screen.findByText('Coral tank ready');\n  expect(screen.queryByText('Leak warning')).not.toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What is a limitation of the final absence assertion after `findByText` resolves?",
        "options": [
          "It confirms that the warning element had existed before the awaited update.",
          "It confirms absence at that check, without proving absence at earlier times.",
          "It confirms that the warning would be absent after a later unrelated action.",
          "It confirms that the warning was hidden by styling during the awaited update."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-forms-l1-s1-q20",
      "topicId": "rtl-forms",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction LodgeExtras() { return <label><input type=\"checkbox\" />Add breakfast</label>; }\ntest('enables breakfast', async () => {\n  const user = userEvent.setup();\n  render(<LodgeExtras />);\n  await user.click(screen.getByRole('checkbox', { name: 'Add breakfast' }));\n  expect(screen.getByRole('checkbox')).toBeChecked();\n});\ntest('turns breakfast off again', async () => {\n  const user = userEvent.setup();\n  render(<LodgeExtras />);\n  await user.click(screen.getByRole('checkbox'));\n  await user.click(screen.getByRole('checkbox'));\n  expect(screen.getByRole('checkbox')).not.toBeChecked();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does `defaultChecked` represent for an uncontrolled checkbox?",
        "options": [
          "The current selection that React must enforce after the user changes the field.",
          "The submitted string value that the browser includes when the field is checked.",
          "The initial selection that the browser can later change through user input events.",
          "The initial accessible name that the browser announces when the field receives focus."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-mock-api-l1-s1-q21",
      "topicId": "rtl-mock-api",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nfunction ApiaryStock({ load }) {\n  const { data } = useQuery({ queryKey: ['apiary-stock'], queryFn: load });\n  return <p>{data ?? 'Loading honey stock'}</p>;\n}\ntest('shows the isolated query result', async () => {\n  const load = jest.fn().mockResolvedValue('Clover honey available');\n  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } });\n  try {\n    render(<QueryClientProvider client={client}><ApiaryStock load={load} /></QueryClientProvider>);\n    expect(await screen.findByText('Clover honey available')).toBeVisible();\n    expect(load).toHaveBeenCalledTimes(1);\n  } finally { client.clear(); }\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What is the role of `QueryClientProvider` around `ApiaryStock`?",
        "options": [
          "It supplies URL routing context so the component can read navigation history.",
          "It supplies a query client so descendant hooks can use its query cache services.",
          "It supplies a mock server so the component can resolve its network requests.",
          "It supplies DOM query helpers so the component can locate rendered accessible elements."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-philosophy-l1-s2-q01",
      "topicId": "rtl-philosophy",
      "set": 2,
      "environment": "node",
      "code": "import { Component } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nclass LibraryCard extends Component {\n  state = { reserved: false };\n  render() {\n    // An internal test: expect(instance.state.reserved).toBe(true).\n    // Renaming reserved to booked breaks that test, despite identical UI.\n    return <button onClick={() => this.setState({ reserved: true })}>{this.state.reserved ? 'Reserved' : 'Reserve atlas'}</button>;\n  }\n}\ntest('a reader reserves an atlas', async () => {\n  const user = userEvent.setup();\n  render(<LibraryCard />);\n  await user.click(screen.getByRole('button', { name: 'Reserve atlas' }));\n  expect(screen.getByRole('button', { name: 'Reserved' })).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Which statement describes the purpose of a user-focused component test?",
        "options": [
          "It checks component quality by counting the state variables declared during rendering.",
          "It treats private field names as the public contract exposed to consumers.",
          "It checks observable behavior through interactions and output available to users.",
          "It replaces interaction checks with assertions about the component function source text."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what this test does, why it gets this result, and why renaming `reserved` need not break it.",
        "keyPoints": [
          "`LibraryCard` initially exposes a button named `Reserve atlas`.",
          "`user.click` is awaited and changes the visible button name to `Reserved`.",
          "The assertion finds the updated button, so the test passes.",
          "The comment describes a brittle internal-state test; the executed test does not read `reserved` directly."
        ],
        "modelAnswer": "The test renders `LibraryCard` and locates its `Reserve atlas` button. It awaits `user.click`, which updates the state and changes the button name to `Reserved`. The final assertion finds that button, so the summary reports one passing test. The comment describes an internal-state test that would break on a rename, while this test depends on visible behavior rather than the name `reserved`."
      }
    },
    {
      "id": "rtl-render-screen-l1-s2-q02",
      "topicId": "rtl-render-screen",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction TicketDesk({ destination, seats }) {\n  return <p>{seats} seats to {destination}</p>;\n}\ntest('shows the supplied journey', () => {\n  render(<TicketDesk destination=\"Oslo\" seats={3} />);\n  expect(screen.getByText('3 seats to Oslo')).toBeInTheDocument();\n});\ntest('checks a different seat count', () => {\n  render(<TicketDesk destination=\"Oslo\" seats={3} />);\n  expect(screen.getByText('3 seats to Oslo')).toHaveTextContent('4 seats');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is the role of `screen` when testing rendered components?",
        "options": [
          "It provides convenient document-bound queries for finding elements in the rendered page during tests.",
          "It stores component props for reading them back without examining the rendered page.",
          "It renders component functions when a query receives their names as text arguments.",
          "It records browser screenshots for comparing pixel colors against previously stored image files."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-queries-l1-s2-q03",
      "topicId": "rtl-queries",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction BakeryShelf() {\n  return <p>Rye loaf available</p>;\n}\ntest('sold-out pastry is absent', () => {\n  render(<BakeryShelf />);\n  const pastry = screen.queryByText('Apricot tart');\n  expect(pastry).toBeNull();\n  expect(pastry).not.toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "How does `findByText` differ from a synchronous text query?",
        "options": [
          "It returns a snapshot string containing matching text from the rendered markup.",
          "It creates a text node when the requested content has not appeared.",
          "It reads text directly from component props before rendering the component tree.",
          "It returns a promise that can resolve when matching text appears later."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-user-event-l1-s2-q04",
      "topicId": "rtl-user-event",
      "set": 2,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction ParcelNote() {\n  const [note, setNote] = useState('');\n  return <><input aria-label=\"Delivery note\" value={note} onChange={e => setNote(e.target.value)} /><p>Note: {note}</p></>;\n}\ntest('shows the typed delivery note', async () => {\n  const user = userEvent.setup();\n  render(<ParcelNote />);\n  await user.type(screen.getByRole('textbox', { name: 'Delivery note' }), 'Porch');\n  expect(screen.getByText('Note: Porch')).toBeInTheDocument();\n  expect(screen.getByRole('textbox')).toHaveValue('Porch');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does creating a session with `userEvent.setup()` provide?",
        "options": [
          "It replaces component event handlers with spies before the component gets rendered.",
          "It creates interaction methods sharing simulated input device state within that session.",
          "It turns asynchronous interaction methods into synchronous functions that return DOM elements.",
          "It starts a browser server that receives keyboard input from physical devices."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-forms-l1-s2-q05",
      "topicId": "rtl-forms",
      "set": 2,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction WorkshopSignup() {\n  const [error, setError] = useState('');\n  return <form onSubmit={e => { e.preventDefault(); setError(e.currentTarget.elements.attendee.value ? '' : 'Enter attendee'); }}>\n    <label>Attendee<input name=\"attendee\" /></label>\n    <button>Join pottery</button>{error && <p role=\"alert\">{error}</p>}\n  </form>;\n}\ntest('reports an empty attendee', async () => {\n  const user = userEvent.setup();\n  render(<WorkshopSignup />);\n  await user.click(screen.getByRole('button', { name: 'Join pottery' }));\n  expect(screen.getByRole('alert')).toHaveTextContent('Enter attendee');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does `preventDefault` do in this form submission handler?",
        "options": [
          "It clears the form fields before the handler reads their current values.",
          "It prevents React from rendering validation feedback produced by the submission handler.",
          "It cancels default submission behavior while the handler updates application state.",
          "It stops the event from reaching parent handlers through normal event bubbling."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-jest-dom-l1-s2-q06",
      "topicId": "rtl-jest-dom",
      "set": 2,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction MuseumPass() {\n  const [agreed, setAgreed] = useState(false);\n  return <><label><input type=\"checkbox\" checked={agreed} onChange={e => setAgreed(e.target.checked)} />Accept museum rules</label>\n    <button disabled={!agreed}>Issue pass</button></>;\n}\ntest('agreement enables the pass button', async () => {\n  const user = userEvent.setup();\n  render(<MuseumPass />);\n  const issue = screen.getByRole('button', { name: 'Issue pass' });\n  expect(issue).toBeDisabled();\n  await user.click(screen.getByRole('checkbox', { name: 'Accept museum rules' }));\n  expect(issue).not.toBeDisabled();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does importing `@testing-library/jest-dom` in Jest setup contribute?",
        "options": [
          "It creates the DOM environment used by Jest to render React components.",
          "It supplies methods that simulate typing and clicking inside rendered components.",
          "It transforms JSX source into JavaScript that the Jest runtime can execute.",
          "It extends Jest assertions with extra matchers that describe DOM element properties."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `agreed` controls the button and why the assertions produce this summary.",
        "keyPoints": [
          "`agreed` starts as `false`, so `disabled={!agreed}` disables the button.",
          "`toBeDisabled` confirms the initial disabled state.",
          "Awaiting `user.click` checks the checkbox and updates `agreed` to `true`.",
          "The final assertion confirms the button is enabled; one test passes."
        ],
        "modelAnswer": "`MuseumPass` starts with `agreed` set to `false`, which disables the `Issue pass` button. The first assertion verifies that disabled state. The awaited checkbox click sets `agreed` to `true`, so React enables the same button. The second assertion succeeds, giving one passing test."
      }
    },
    {
      "id": "rtl-async-l1-s2-q07",
      "topicId": "rtl-async",
      "set": 2,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen, waitFor } from '@testing-library/react';\nfunction GreenhouseSensor() {\n  const [status, setStatus] = useState('Calibrating');\n  useEffect(() => {\n    const timer = setTimeout(() => setStatus('Humidity ready'), 10);\n    return () => clearTimeout(timer);\n  }, []);\n  return <p>{status}</p>;\n}\ntest('waits for the sensor reading', async () => {\n  render(<GreenhouseSensor />);\n  await waitFor(() => expect(screen.getByText('Humidity ready')).toBeInTheDocument(), { interval: 5 });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why should a `waitFor` callback generally contain assertions rather than clicks?",
        "options": [
          "Its callback can run repeatedly, so placing interactions there may repeat actions.",
          "Its callback runs outside jsdom, so interaction methods cannot access DOM elements.",
          "Its callback replaces event handlers, so interactions would overwrite the component behavior.",
          "Its callback captures screenshots, so interaction effects become image data for assertions."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-mock-api-l1-s2-q08",
      "topicId": "rtl-mock-api",
      "set": 2,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport { jest } from '@jest/globals';\nfunction FerryBoard() {\n  const [message, setMessage] = useState('Loading sailings');\n  useEffect(() => {\n    fetch('/ferry').then(response => {\n      if (!response.ok) throw new Error('Sailings unavailable');\n      setMessage('Sailings ready');\n    }).catch(error => setMessage(error.message));\n  }, []);\n  return <p>{message}</p>;\n}\ntest('shows a response error', async () => {\n  const originalFetch = globalThis.fetch;\n  globalThis.fetch = jest.fn().mockResolvedValue({ ok: false });\n  try {\n    render(<FerryBoard />);\n    expect(await screen.findByText('Sailings unavailable')).toBeInTheDocument();\n  } finally { globalThis.fetch = originalFetch; }\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does `mockResolvedValue` configure on a Jest mock function?",
        "options": [
          "It makes mock calls throw the supplied value as a synchronous exception.",
          "Mock calls return a promise fulfilled with the supplied response value.",
          "It compares recorded mock arguments against the supplied value in later assertions.",
          "It installs the supplied function as the component rendering the mocked response."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-props-callbacks-l1-s2-q09",
      "topicId": "rtl-props-callbacks",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nimport { jest } from '@jest/globals';\nfunction TrailSearch({ onChange }) {\n  return <label>Trail keyword<input onChange={e => onChange(e.target.value)} /></label>;\n}\ntest('passes typed text to its parent', async () => {\n  const user = userEvent.setup();\n  const changed = jest.fn();\n  render(<TrailSearch onChange={changed} />);\n  await user.type(screen.getByRole('textbox', { name: 'Trail keyword' }), 'Pine');\n  expect(changed).toHaveBeenLastCalledWith('Pine');\n  expect(changed).toHaveBeenCalledTimes(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "What role does the `onChange` prop have in `TrailSearch`?",
        "options": [
          "It stores the input text in parent state without a parent handler.",
          "It supplies the accessible label that queries use to locate the input.",
          "It configures a network request that sends the input text during rendering.",
          "It lets the component send input information to a caller-provided callback function."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-lists-conditional-l1-s2-q10",
      "topicId": "rtl-lists-conditional",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen, within } from '@testing-library/react';\nfunction MarketBaskets() {\n  return <><ul aria-label=\"Orchard basket\"><li>Pear</li><li>Plum</li></ul>\n    <ul aria-label=\"Picnic basket\"><li>Pear</li></ul></>;\n}\ntest('checks fruit inside the orchard basket', () => {\n  render(<MarketBaskets />);\n  const orchard = screen.getByRole('list', { name: 'Orchard basket' });\n  expect(within(orchard).getByText('Pear')).toBeInTheDocument();\n  expect(within(orchard).getAllByRole('listitem')).toHaveLength(2);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Which statement describes the singular `getByText` query with duplicate matching text?",
        "options": [
          "It throws an error when multiple elements match the supplied text query argument.",
          "It returns the first matching element according to the current document order.",
          "It returns an array containing the matching elements from the rendered document.",
          "It returns a promise resolving after duplicate matching elements disappear from view."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why `within(orchard)` lets this test find `Pear` and why the test passes.",
        "keyPoints": [
          "`MarketBaskets` renders two lists that contain `Pear`.",
          "`getByRole` locates the list named `Orchard basket`.",
          "`within(orchard)` binds the subsequent queries to that list.",
          "That list has one matching `Pear` and two list items, so one test passes."
        ],
        "modelAnswer": "The component renders two lists, and the text `Pear` appears in both. The test first selects the list named `Orchard basket`. It uses `within(orchard)` to search inside that list, where there is one `Pear` and two list items. Both assertions succeed, so the summary reports one passing test."
      }
    },
    {
      "id": "rtl-router-context-l1-s2-q11",
      "topicId": "rtl-router-context",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport { MemoryRouter, useLocation } from 'react-router';\nfunction ObservatoryRoute() {\n  const location = useLocation();\n  return <p>Viewing {location.pathname}</p>;\n}\ntest('starts at the supplied observatory address', () => {\n  render(<MemoryRouter initialEntries={['/telescopes']}><ObservatoryRoute /></MemoryRouter>);\n  expect(screen.getByText('Viewing /telescopes')).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why is `MemoryRouter` useful for a component that calls `useLocation`?",
        "options": [
          "It mocks the component props with address strings taken from browser cookies.",
          "It downloads route markup from a development server before the component renders.",
          "It supplies router context backed by an in-memory history for component tests.",
          "It stores component state snapshots so navigation assertions can compare previous renders."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-what-to-test-l1-s2-q12",
      "topicId": "rtl-what-to-test",
      "set": 2,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction CinemaBooking() {\n  const [confirmed, setConfirmed] = useState(false);\n  return <><h1>Matinee booking</h1><button onClick={() => setConfirmed(true)}>Book matinee</button>\n    {confirmed && <p>Matinee confirmed</p>}</>;\n}\ntest('shows the booking heading', () => {\n  render(<CinemaBooking />);\n  expect(screen.getByRole('heading')).toHaveTextContent('Matinee booking');\n});\ntest('confirms a booking', async () => {\n  const user = userEvent.setup();\n  render(<CinemaBooking />);\n  await user.click(screen.getByRole('button', { name: 'Book matinee' }));\n  expect(screen.getByText('Matinee confirmed')).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Which statement describes a useful unit of behavior for a component test?",
        "options": [
          "One state variable should receive a test named after its private implementation.",
          "One user-visible outcome can be supported by several assertions describing that outcome.",
          "One source line should define a test boundary for the component suite.",
          "One component suite should combine unrelated user journeys into a shared test."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-accessibility-l1-s2-q13",
      "topicId": "rtl-accessibility",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction StationMap() {\n  return <button><svg aria-hidden=\"true\"><path d=\"M0 0h8v8H0z\" /></svg></button>;\n}\ntest('checks whether the map action is named', () => {\n  render(<StationMap />);\n  expect(screen.getByRole('button')).toBeInTheDocument();\n  expect(screen.queryByRole('button', { name: 'Open station map' })).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "Which change would give the icon button in `StationMap` an accessible name?",
        "options": [
          "Add an `aria-label` describing its action to the button element for users.",
          "Add a CSS class describing its action to the button element instead.",
          "Add an element ID describing its action to the hidden SVG element.",
          "Add a React key describing its action to the button element instead."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-hooks-l1-s2-q14",
      "topicId": "rtl-hooks",
      "set": 2,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { act, render, screen } from '@testing-library/react';\nfunction SeedCounter() {\n  const [seeds, setSeeds] = useState(2);\n  return <button onClick={() => setSeeds(value => value + 1)}>Seeds: {seeds}</button>;\n}\ntest('increments the seed counter inside act', async () => {\n  render(<SeedCounter />);\n  await act(async () => { screen.getByRole('button').click(); });\n  expect(screen.getByRole('button')).toHaveTextContent('Seeds: 3');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why do React hooks such as `useState` belong inside components or custom hooks?",
        "options": [
          "React converts hook calls into DOM event listeners attached to rendered elements.",
          "React serializes hook calls into component props before passing them to children.",
          "React executes hook calls as separate test cases registered in the runner.",
          "React associates hook calls with component instances during their rendering lifecycle."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-debugging-l1-s2-q15",
      "topicId": "rtl-debugging",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction AquariumActions() {\n  return <><button>Feed rays</button><button>Clean tank</button></>;\n}\ntest('an ambiguous button query fails', () => {\n  render(<AquariumActions />);\n  expect(screen.getByRole('button')).toHaveTextContent('Feed rays');\n});\ntest('a named query targets the intended action', () => {\n  render(<AquariumActions />);\n  expect(screen.getByRole('button', { name: 'Feed rays' })).toHaveTextContent('Feed rays');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "When investigating a query failure, what can `screen.debug()` help you inspect?",
        "options": [
          "It lists React state setter calls to help inspect private component transitions.",
          "It prints the current DOM markup to help investigate the rendered structure.",
          "It rewrites the failed query to help select a matching rendered element.",
          "It pauses JavaScript execution to help step through event handlers in jsdom."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-snapshots-mistakes-l1-s2-q16",
      "topicId": "rtl-snapshots-mistakes",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction GalleryCheckout() {\n  return <button className=\"gallery-pay\">Purchase print</button>;\n}\ntest('finds the checkout action by CSS', () => {\n  const { container } = render(<GalleryCheckout />);\n  expect(container.querySelector('.gallery-pay')).toHaveTextContent('Purchase print');\n});\ntest('finds the checkout action by role', () => {\n  render(<GalleryCheckout />);\n  expect(screen.getByRole('button', { name: 'Purchase print' })).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Why generally prefer `getByRole` over the class selector used for `GalleryCheckout`?",
        "options": [
          "It prevents the component stylesheet from loading while the test renders the button.",
          "It compares the rendered pixels against a snapshot before selecting the button element.",
          "It expresses the accessible control users encounter and reduces coupling to component styling details.",
          "It reads the button handler source to confirm the intended purchase logic exists."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-queries-l1-s2-q17",
      "topicId": "rtl-queries",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction HotelGuest() {\n  return <><label htmlFor=\"guest-alias\">Guest alias</label><input id=\"guest-alias\" defaultValue=\"Mira\" /></>;\n}\ntest('finds the input through its label', () => {\n  render(<HotelGuest />);\n  expect(screen.getByLabelText('Guest alias')).toHaveValue('Mira');\n});\ntest('checks a different initial alias', () => {\n  render(<HotelGuest />);\n  expect(screen.getByLabelText('Guest alias')).toHaveValue('Leon');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Why use a visible label rather than placeholder text to identify a form field?",
        "options": [
          "A visible label provides field identification that remains after entering text.",
          "A visible label performs input validation before the form submits entered text.",
          "A visible label supplies a default input value when the field renders.",
          "A visible label prevents the field from accepting unsupported characters during typing."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-user-event-l1-s2-q18",
      "topicId": "rtl-user-event",
      "set": 2,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction KayakRental() {\n  const [length, setLength] = useState('short');\n  return <><label>Trip length<select value={length} onChange={e => setLength(e.target.value)}>\n    <option value=\"short\">One hour</option><option value=\"long\">Half day</option>\n  </select></label><p>Plan: {length}</p></>;\n}\ntest('selects the longer rental', async () => {\n  const user = userEvent.setup();\n  render(<KayakRental />);\n  await user.selectOptions(screen.getByRole('combobox', { name: 'Trip length' }), 'long');\n  expect(screen.getByRole('combobox')).toHaveValue('long');\n  expect(screen.getByText('Plan: long')).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "How do an HTML option element's text and `value` serve different purposes?",
        "options": [
          "Its text defines the field name; its value defines the accessible label.",
          "Its text stores the selected index; its value stores the visible position.",
          "Its text labels the choice; its value represents the selected form data.",
          "Its text handles selection events; its value registers the change callback function."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-async-l1-s2-q19",
      "topicId": "rtl-async",
      "set": 2,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen, waitFor } from '@testing-library/react';\nfunction CompostMonitor() {\n  const [settled, setSettled] = useState(false);\n  useEffect(() => {\n    const timer = setTimeout(() => setSettled(true), 10);\n    return () => clearTimeout(timer);\n  }, []);\n  return <p>{settled ? 'Compost stable' : 'Checking compost'}</p>;\n}\ntest('has no overheating warning after the check', async () => {\n  render(<CompostMonitor />);\n  await waitFor(() => expect(screen.getByText('Compost stable')).toBeInTheDocument(), { interval: 5 });\n  expect(screen.queryByText('Compost overheating')).not.toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What is a limitation of checking absence once after asynchronous work completes?",
        "options": [
          "It records earlier renders and reports a failure for text displayed before completion.",
          "It confirms absence then but cannot exclude a brief appearance before that particular check.",
          "It blocks component effects from changing the document during subsequent asynchronous update cycles.",
          "It converts the queried text into a watched condition for later component renders."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-forms-l1-s2-q20",
      "topicId": "rtl-forms",
      "set": 2,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction ArchiveDelivery() {\n  const [digest, setDigest] = useState(false);\n  return <label><input type=\"checkbox\" checked={digest} onChange={e => setDigest(e.target.checked)} />Weekly archive digest</label>;\n}\ntest('toggles the archive digest preference', async () => {\n  const user = userEvent.setup();\n  render(<ArchiveDelivery />);\n  const digestBox = screen.getByRole('checkbox', { name: 'Weekly archive digest' });\n  expect(digestBox).not.toBeChecked();\n  await user.click(digestBox);\n  expect(digestBox).toBeChecked();\n  await user.click(digestBox);\n  expect(digestBox).not.toBeChecked();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Which statement describes a controlled checkbox such as the one in `ArchiveDelivery`?",
        "options": [
          "Its value property supplies its checked state, and its label tracks later changes.",
          "The browser supplies its checked state, and React reads it during form submission.",
          "Its DOM identifier supplies its checked state, and its input name updates it.",
          "React state supplies its checked property, and its change handler updates that state."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-mock-api-l1-s2-q21",
      "topicId": "rtl-mock-api",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nimport { jest } from '@jest/globals';\nfunction SkiReport({ loadReport }) {\n  const report = useQuery({ queryKey: ['summit-report'], queryFn: loadReport });\n  return <p>{report.isError ? 'Summit report unavailable' : 'Loading summit report'}</p>;\n}\ntest('reports a rejected query without retrying', async () => {\n  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } });\n  const loadReport = jest.fn().mockRejectedValue(new Error('Offline'));\n  render(<QueryClientProvider client={client}><SkiReport loadReport={loadReport} /></QueryClientProvider>);\n  expect(await screen.findByText('Summit report unavailable')).toBeInTheDocument();\n  expect(loadReport).toHaveBeenCalledTimes(1);\n  client.clear();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why create a fresh `QueryClient` for a test using `QueryClientProvider`?",
        "options": [
          "It gives the test an isolated query cache rather than sharing cached results.",
          "It transforms rejected query promises into successful responses containing a default data object.",
          "It replaces asynchronous query functions with synchronous callbacks during rendering.",
          "It generates server endpoints from query keys so tests can request remote fixture data."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-philosophy-l1-s3-q01",
      "topicId": "rtl-philosophy",
      "set": 3,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction LibraryDesk() {\n  const [reserved, setReserved] = useState(false);\n  return <><button onClick={() => setReserved(true)}>Reserve atlas</button><p>{reserved ? 'Atlas reserved' : 'Atlas available'}</p></>;\n}\ntest('reserve a book', async () => {\n  const reader = userEvent.setup();\n  render(<LibraryDesk />);\n  await reader.click(screen.getByRole('button', { name: 'Reserve atlas' }));\n  expect(screen.getByText('Atlas reserved')).toBeVisible();\n});\ntest('initial shelf', () => {\n  render(<LibraryDesk />);\n  expect(screen.queryByText('Atlas reserved')).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Why does React Testing Library encourage tests based on visible behavior?",
        "options": [
          "They measure rendering speed through interaction counts.",
          "They connect assertions to what a person can observe.",
          "They replace browser rendering with component inspection.",
          "They expose private component state for direct assertions."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what `LibraryDesk` and its tests do and why the summary has this result.",
        "keyPoints": [
          "`LibraryDesk` initially shows `Atlas available`.",
          "The awaited click changes the visible reservation text.",
          "The second test renders a fresh component.",
          "The second assertion receives `null` and fails."
        ],
        "modelAnswer": "`LibraryDesk` starts with `reserved` set to false and displays `Atlas available`. In the first test, the awaited click changes the state and reveals `Atlas reserved`, so that test passes. The second test gets a fresh render with the original state. Its `queryByText` returns `null`, so the presence assertion fails and the summary reports one passed and one failed test."
      }
    },
    {
      "id": "rtl-render-screen-l1-s3-q02",
      "topicId": "rtl-render-screen",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction TicketPrice({ amount }) { return <p>Fare: {amount}</p>; }\ntest('update fare', () => {\n  const { rerender } = render(<TicketPrice amount={12} />);\n  rerender(<TicketPrice amount={18} />);\n  expect(screen.getByText('Fare: 18')).toBeVisible();\n});\ntest('old fare', () => {\n  const { rerender } = render(<TicketPrice amount={12} />);\n  rerender(<TicketPrice amount={18} />);\n  expect(screen.queryByText('Fare: 12')).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is `screen` used for in a component test?",
        "options": [
          "It stores the initial props supplied to the rendered component.",
          "It reports the dimensions of the rendered browser window.",
          "It controls the lifecycle of the component under test.",
          "It provides useful DOM queries bound to the document body."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-queries-l1-s3-q03",
      "topicId": "rtl-queries",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction OrchardList() { return <ul><li>Quince</li><li>Fig</li><li>Plum</li></ul>; }\ntest('count fruit entries', () => {\n  render(<OrchardList />);\n  expect(screen.getAllByRole('listitem')).toHaveLength(3);\n});\ntest('count list containers', () => {\n  render(<OrchardList />);\n  expect(screen.getAllByRole('list')).toHaveLength(3);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does `within` help with when querying a page?",
        "options": [
          "It scopes DOM queries to a specified element.",
          "It supplies accessible names to matching nodes.",
          "It expands queries into hidden browser frames.",
          "It converts query results into DOM snapshots."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-user-event-l1-s3-q04",
      "topicId": "rtl-user-event",
      "set": 3,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction BakeryOrder() {\n  const [sent, setSent] = useState(false);\n  return <form onSubmit={e => { e.preventDefault(); setSent(true); }}>\n    <label>Pastry<input name=\"pastry\" /></label><button type=\"submit\">Order</button>\n    {sent && <p>Bun order sent</p>}\n  </form>;\n}\ntest('submit from the input', async () => {\n  const baker = userEvent.setup();\n  render(<BakeryOrder />);\n  await baker.click(screen.getByRole('textbox', { name: 'Pastry' }));\n  await baker.keyboard('{Enter}');\n  expect(screen.getByText('Bun order sent')).toBeVisible();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does `userEvent.setup()` provide for a test?",
        "options": [
          "A renderer that mounts JSX inside a browser document.",
          "A matcher collection for validating rendered DOM elements.",
          "An interaction session with methods for simulating user input.",
          "A fixture loader that supplies reusable component properties."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-forms-l1-s3-q05",
      "topicId": "rtl-forms",
      "set": 3,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction ParcelForm() {\n  const [code, setCode] = useState('');\n  return <><label>Depot code<input value={code} onChange={e => setCode(e.target.value)} /></label>\n    {!code && <p role=\"alert\">Depot code required</p>}</>;\n}\ntest('correct the missing field', async () => {\n  const clerk = userEvent.setup();\n  render(<ParcelForm />);\n  expect(screen.getByRole('alert')).toHaveTextContent('Depot code required');\n  await clerk.type(screen.getByLabelText('Depot code'), 'D7');\n  expect(screen.queryByRole('alert')).not.toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What makes the input in `ParcelForm` a controlled input?",
        "options": [
          "Its displayed value is supplied by React state.",
          "Its entered text is stored by the label element.",
          "Its validation message is generated by the browser.",
          "Its submitted value is assigned by the test runner."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-jest-dom-l1-s3-q06",
      "topicId": "rtl-jest-dom",
      "set": 3,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction Engraving() {\n  const [name, setName] = useState('');\n  return <label>Inscription<input value={name} onChange={e => setName(e.target.value)} /></label>;\n}\ntest('engrave a name', async () => {\n  const artist = userEvent.setup();\n  render(<Engraving />);\n  const field = screen.getByLabelText('Inscription');\n  await artist.type(field, 'Mira');\n  expect(field).toHaveValue('Mira');\n});\ntest('read text content', async () => {\n  const artist = userEvent.setup();\n  render(<Engraving />);\n  const field = screen.getByLabelText('Inscription');\n  await artist.type(field, 'Mira');\n  expect(field).toHaveTextContent('Mira');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does importing `@testing-library/jest-dom` add to a Jest test?",
        "options": [
          "A browser session for exercising real pointer interactions.",
          "A transform for compiling JSX into executable JavaScript.",
          "A component renderer that provides document query helpers.",
          "DOM-specific matchers that extend the available `expect` assertions."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the `Engraving` tests type text and why their assertions give different results.",
        "keyPoints": [
          "`Engraving` stores input text in React state.",
          "Awaiting `type` finishes the simulated typing.",
          "`toHaveValue` checks the input value.",
          "`toHaveTextContent` checks text content instead of input value."
        ],
        "modelAnswer": "`Engraving` renders a controlled input whose value starts empty. Each test types `Mira` and waits for the interaction to finish. The first test passes because `toHaveValue` reads the input value. The second test fails because the input has no text content containing `Mira`, even though its value contains that string."
      }
    },
    {
      "id": "rtl-async-l1-s3-q07",
      "topicId": "rtl-async",
      "set": 3,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen, waitForElementToBeRemoved } from '@testing-library/react';\nfunction MuseumGuide() {\n  const [loading, setLoading] = useState(true);\n  useEffect(() => { const id = setTimeout(() => setLoading(false), 10); return () => clearTimeout(id); }, []);\n  return loading ? <p>Preparing gallery guide</p> : <h1>Gallery open</h1>;\n}\ntest('finish preparing the guide', async () => {\n  render(<MuseumGuide />);\n  await waitForElementToBeRemoved(() => screen.queryByText('Preparing gallery guide'));\n  expect(screen.getByRole('heading')).toHaveTextContent('Gallery open');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What is a useful purpose of a `findByRole` query?",
        "options": [
          "It reads DOM elements from an earlier DOM snapshot.",
          "It retrieves component props from a matching DOM node.",
          "It waits for a matching element to become available.",
          "It selects an element by its assigned CSS class name."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-mock-api-l1-s3-q08",
      "topicId": "rtl-mock-api",
      "set": 3,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction FerryBoard({ load }) {\n  const [routes, setRoutes] = useState(null);\n  useEffect(() => { load().then(setRoutes); }, [load]);\n  if (routes === null) return <p>Checking departures</p>;\n  return routes.length ? <ul>{routes.map(r => <li key={r}>{r}</li>)}</ul> : <p>No ferries scheduled</p>;\n}\ntest('empty response', async () => {\n  const load = jest.fn().mockResolvedValue([]);\n  render(<FerryBoard load={load} />);\n  expect(await screen.findByText('No ferries scheduled')).toBeVisible();\n  expect(screen.queryByRole('list')).not.toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does `mockResolvedValue` configure on a Jest mock?",
        "options": [
          "The mock returns a promise that rejects with the supplied value.",
          "The mock returns a promise that resolves with the supplied value.",
          "The mock reads a response body from a local fixture directory.",
          "The mock tracks a response without changing its returned value."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-props-callbacks-l1-s3-q09",
      "topicId": "rtl-props-callbacks",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction LockerLabel({ occupied }) { return <button>{occupied ? 'Release locker' : 'Claim locker'}</button>; }\ntest('occupied locker', () => {\n  render(<LockerLabel occupied={true} />);\n  expect(screen.getByRole('button')).toHaveTextContent('Release locker');\n});\ntest('free locker', () => {\n  render(<LockerLabel occupied={false} />);\n  expect(screen.getByRole('button')).toHaveTextContent('Release locker');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "How can a callback prop help a child component communicate?",
        "options": [
          "It writes a new value into the parent component props.",
          "It shares the child DOM node through browser storage.",
          "It replaces the parent component state with child state.",
          "It lets the child invoke behavior supplied by its parent."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-lists-conditional-l1-s3-q10",
      "topicId": "rtl-lists-conditional",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction SeedShelf({ packets }) {\n  return packets.length === 0 ? <p>No seed packets</p> : <ul>{packets.map(p => <li key={p}>{p}</li>)}</ul>;\n}\ntest('empty shelf', () => {\n  render(<SeedShelf packets={[]} />);\n  expect(screen.getByText('No seed packets')).toBeVisible();\n});\ntest('stocked shelf', () => {\n  render(<SeedShelf packets={['Marigold']} />);\n  expect(screen.queryByText('No seed packets')).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Why do rendered list entries often include a `key` prop?",
        "options": [
          "It helps React track item identity between rerenders.",
          "It assigns the accessible name used by role queries.",
          "It determines the display order using lexical sorting.",
          "It exposes the entry as a named browser form control."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `SeedShelf` chooses its output and why the two tests produce this summary.",
        "keyPoints": [
          "An empty `packets` array selects the message branch.",
          "A nonempty `packets` array selects the list branch.",
          "The first test finds the empty message.",
          "The second presence assertion fails because the message is absent."
        ],
        "modelAnswer": "`SeedShelf` uses the length of `packets` to choose between a message and a list. The first test passes an empty array and finds `No seed packets`, so it passes. The second test passes an array containing `Marigold` and renders a list instead. Its `queryByText` returns `null`, causing the presence assertion to fail."
      }
    },
    {
      "id": "rtl-router-context-l1-s3-q11",
      "topicId": "rtl-router-context",
      "set": 3,
      "environment": "node",
      "code": "import { createContext, useContext } from 'react';\nimport { render, screen } from '@testing-library/react';\nconst StudioContext = createContext('Unassigned studio');\nfunction StudioSign() { return <h1>{useContext(StudioContext)}</h1>; }\nfunction StudioWrapper({ children }) {\n  return <StudioContext.Provider value=\"Ceramics room\">{children}</StudioContext.Provider>;\n}\ntest('provided room', () => {\n  render(<StudioSign />, { wrapper: StudioWrapper });\n  expect(screen.getByRole('heading')).toHaveTextContent('Ceramics room');\n});\ntest('room without provider', () => {\n  render(<StudioSign />);\n  expect(screen.getByRole('heading')).toHaveTextContent('Ceramics room');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does the `wrapper` option of `render` help a test supply?",
        "options": [
          "A replacement document body for storing serialized snapshots.",
          "A collection of matchers for checking rendered element values.",
          "A surrounding component such as a shared context provider.",
          "A sequence of interactions to fill rendered form fields."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-what-to-test-l1-s3-q12",
      "topicId": "rtl-what-to-test",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nconst fetchReceipt = jest.fn().mockResolvedValue({ total: 27 });\nconst ReceiptPanel = jest.fn(() => <p>Receipt fixture</p>);\nfunction CheckoutPreview() { return <ReceiptPanel />; }\ntest('mocked panel text', () => {\n  render(<CheckoutPreview />);\n  expect(screen.getByText('Receipt fixture')).toBeVisible();\n});\ntest('mocked receipt total', async () => {\n  expect(await fetchReceipt()).toEqual({ total: 27 });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is the main limitation of replacing the behavior under test with mocks?",
        "options": [
          "The test stops rendering JSX expressions inside the simulated browser DOM.",
          "The test may confirm fixture data without exercising product behavior.",
          "The test starts measuring the speed of the production implementation.",
          "The test shares its mock return values with the production database."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-accessibility-l1-s3-q13",
      "topicId": "rtl-accessibility",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction AquariumEntry() {\n  return <><label htmlFor=\"visitor-code\">Visitor code</label><input id=\"visitor-code\" defaultValue=\"REEF\" /></>;\n}\ntest('associated label', () => {\n  render(<AquariumEntry />);\n  expect(screen.getByLabelText('Visitor code')).toHaveValue('REEF');\n});\ntest('visible label is not a placeholder', () => {\n  render(<AquariumEntry />);\n  expect(screen.getByLabelText('Visitor code')).toHaveAttribute('placeholder', 'Visitor code');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Why is an accessible name useful for a form control?",
        "options": [
          "It supplies the control value when a form is submitted.",
          "It helps assistive technology identify the form control.",
          "It specifies the control width when the browser lays it out.",
          "It determines the control type when text is entered."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-hooks-l1-s3-q14",
      "topicId": "rtl-hooks",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen, renderHook } from '@testing-library/react';\nfunction useCrateWeight({ crates }) { return crates * 4; }\nfunction CrateLabel({ crates }) { return <p>{useCrateWeight({ crates })} kg</p>; }\ntest('new crate count', () => {\n  render(<CrateLabel crates={3} />);\n  expect(screen.getByText('12 kg')).toBeVisible();\n  const { result, rerender } = renderHook(useCrateWeight, { initialProps: { crates: 2 } });\n  expect(result.current).toBe(8);\n  rerender({ crates: 5 });\n  expect(result.current).toBe(20);\n});\ntest('retaining the initial calculation', () => {\n  const { result, rerender } = renderHook(useCrateWeight, { initialProps: { crates: 2 } });\n  rerender({ crates: 5 });\n  expect(result.current).toBe(8);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does `result.current` represent when using `renderHook`?",
        "options": [
          "The DOM node created by the latest hook callback execution.",
          "The initial props object passed into the hook callback.",
          "The number of completed renders of the hook callback.",
          "The latest value returned by the tested hook callback."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-debugging-l1-s3-q15",
      "topicId": "rtl-debugging",
      "set": 3,
      "environment": "node",
      "code": "import { createContext, useContext } from 'react';\nimport { render, screen } from '@testing-library/react';\nconst TrailContext = createContext(null);\nfunction TrailBadge() {\n  const trail = useContext(TrailContext);\n  if (trail === null) throw new Error('Trail provider missing');\n  return <p>{trail}</p>;\n}\ntest('detect missing provider', () => {\n  expect(() => render(<TrailBadge />)).toThrow('Trail provider missing');\n});\ntest('supply required provider', () => {\n  function TrailWrapper({ children }) {\n    return <TrailContext.Provider value=\"Cedar loop\">{children}</TrailContext.Provider>;\n  }\n  render(<TrailBadge />, { wrapper: TrailWrapper });\n  expect(screen.getByText('Cedar loop')).toBeVisible();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "How can `screen.debug()` help investigate a failing query?",
        "options": [
          "It prints the current DOM so the rendered markup can be inspected.",
          "It displays the props supplied to the component being queried.",
          "It lists the state changes scheduled for the next component render.",
          "It returns a replacement query that can find the missing element."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-snapshots-mistakes-l1-s3-q16",
      "topicId": "rtl-snapshots-mistakes",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen, waitFor } from '@testing-library/react';\nfunction ObservatoryStatus() { return <p>Dome secured</p>; }\ntest('wait around synchronous content', async () => {\n  render(<ObservatoryStatus />);\n  await waitFor(() => expect(screen.getByText('Dome secured')).toBeVisible());\n});\ntest('direct assertion', () => {\n  render(<ObservatoryStatus />);\n  expect(screen.getByText('Dome secured')).toBeVisible();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does a snapshot assertion primarily compare?",
        "options": [
          "The timing of the current render against a recorded duration.",
          "The coverage of the current test against a recorded percentage.",
          "The serialized output of a value against its recorded baseline.",
          "The order of the current test against a recorded execution list."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-queries-l1-s3-q17",
      "topicId": "rtl-queries",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction ArchiveSearch() { return <label>Collection title<input defaultValue=\"Maps\" /></label>; }\ntest('find the labelled input', () => {\n  render(<ArchiveSearch />);\n  expect(screen.getByLabelText('Collection title')).toHaveValue('Maps');\n});\ntest('label lookup by input value', () => {\n  render(<ArchiveSearch />);\n  expect(screen.getByLabelText('Maps')).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "When is a `getByPlaceholderText` query relevant?",
        "options": [
          "When locating a button through its associated label element.",
          "When locating a textbox through its current entered value.",
          "When locating a heading through its browser document title.",
          "When locating an input through its placeholder attribute."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-user-event-l1-s3-q18",
      "topicId": "rtl-user-event",
      "set": 3,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction KayakRental() {\n  const [size, setSize] = useState('solo');\n  return <label>Hull<select value={size} onChange={e => setSize(e.target.value)}>\n    <option value=\"solo\">Single seat</option><option value=\"duo\">Double seat</option>\n  </select></label>;\n}\ntest('choose a larger hull', async () => {\n  const paddler = userEvent.setup();\n  render(<KayakRental />);\n  await paddler.selectOptions(screen.getByRole('combobox', { name: 'Hull' }), 'duo');\n  expect(screen.getByRole('combobox')).toHaveValue('duo');\n  expect(screen.getByRole('option', { name: 'Single seat' }).selected).toBe(false);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What distinguishes a native select option value from its visible text?",
        "options": [
          "The value determines its color while the text specifies its position.",
          "The value represents submitted data while the text supplies its displayed label.",
          "The value identifies its parent while the text supplies its form name.",
          "The value labels its control while the text defines its keyboard shortcut."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-async-l1-s3-q19",
      "topicId": "rtl-async",
      "set": 3,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction WeatherNotice() {\n  const [ready, setReady] = useState(false);\n  useEffect(() => { const id = setTimeout(() => setReady(true), 10); return () => clearTimeout(id); }, []);\n  return <p>{ready ? 'Forecast ready' : 'Reading sensors'}</p>;\n}\ntest('no warning after completion', async () => {\n  render(<WeatherNotice />);\n  await screen.findByText('Forecast ready');\n  expect(screen.queryByText('Storm warning')).not.toBeInTheDocument();\n});\ntest('warning after completion', async () => {\n  render(<WeatherNotice />);\n  await screen.findByText('Forecast ready');\n  expect(screen.queryByText('Storm warning')).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is a limitation of checking for absence after an async completion signal?",
        "options": [
          "It checks that moment without proving absence during earlier renders.",
          "It establishes that the text was absent during earlier renders.",
          "It cancels pending component updates that might render the text later.",
          "It records intermediate renders so their text can be inspected later."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-forms-l1-s3-q20",
      "topicId": "rtl-forms",
      "set": 3,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction CompostSignup() {\n  const [joined, setJoined] = useState(false);\n  return <label><input type=\"checkbox\" checked={joined} onChange={e => setJoined(e.target.checked)} />Join compost round</label>;\n}\ntest('join then leave', async () => {\n  const gardener = userEvent.setup();\n  render(<CompostSignup />);\n  const box = screen.getByRole('checkbox', { name: 'Join compost round' });\n  await gardener.click(box);\n  expect(box).toBeChecked();\n  await gardener.click(box);\n  expect(box).not.toBeChecked();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Which event property represents the selection state of a checkbox?",
        "options": [
          "`event.target.value` contains the current boolean selection state.",
          "`event.target.name` contains the boolean selection state.",
          "`event.target.checked` stores the boolean selection state.",
          "`event.target.type` contains the boolean selection state."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-mock-api-l1-s3-q21",
      "topicId": "rtl-mock-api",
      "set": 3,
      "environment": "node",
      "code": "import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nimport { render, screen } from '@testing-library/react';\nconst loadCabins = jest.fn().mockRejectedValue(new Error('Cabin service offline'));\nfunction CabinBoard() {\n  const { isError, data } = useQuery({ queryKey: ['cabins'], queryFn: loadCabins });\n  if (isError) return <p>Cabins unavailable</p>;\n  return <p>{data ? data.length : 'Checking cabins'}</p>;\n}\ntest('failed cabin request', async () => {\n  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });\n  const view = render(<QueryClientProvider client={client}><CabinBoard /></QueryClientProvider>);\n  expect(await screen.findByText('Cabins unavailable')).toBeVisible();\n  expect(loadCabins).toHaveBeenCalledTimes(1);\n  view.unmount();\n  client.clear();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why use a fresh `QueryClient` for an independent query test?",
        "options": [
          "It gives the test a separate query cache.",
          "It converts request errors into successes.",
          "It provides a different query key to use.",
          "It replaces the query function with a mock."
        ],
        "correct": 0
      }
    }
  ],
};
