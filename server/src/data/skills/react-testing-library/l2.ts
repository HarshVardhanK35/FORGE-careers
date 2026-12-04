// React Testing Library, level 2 (intermediate): 3 sets of 18 questions.
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const REACT_TESTING_LIBRARY_LEVEL_2: QuestionBank = {
  skillId: "react-testing-library",
  level: 2,
  questions: [
    {
      "id": "rtl-philosophy-l2-s1-q01",
      "topicId": "rtl-philosophy",
      "set": 1,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction MuseumCounter({ start = 0 }) {\n  const [visitors, setVisitors] = useState(start);\n  return <button data-start={start} onClick={() => setVisitors(v => v + 1)}>Visitors: {visitors}</button>;\n}\ntest('a curator can count a visitor', async () => {\n  const user = userEvent.setup();\n  render(<MuseumCounter />);\n  await user.click(screen.getByRole('button'));\n  expect(document.body).toHaveTextContent('Visitors: 1');\n});\ntest('an implementation attribute tracks the live count', async () => {\n  const user = userEvent.setup();\n  const { container } = render(<MuseumCounter />);\n  await user.click(screen.getByRole('button'));\n  expect(container.querySelector('button').dataset.start).toBe('1');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Which statement describes a limitation of testing a component in jsdom?",
        "options": [
          "Its DOM layout engine provides pixel measurements suitable for checking visual spacing.",
          "Its event simulation verifies browser paint timing suitable for checking frame delivery.",
          "Its simulated DOM supports interactions but does not provide real browser layout.",
          "Its navigation model provides full page loading suitable for checking external journeys."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the test file does and why it produces that Tests line.",
        "keyPoints": [
          "jsdom provides the simulated `document.body` used by the first test.",
          "Awaiting `user.click` updates `visitors` and the rendered button text.",
          "`data-start` reflects `start`, which remains zero after the click.",
          "The behaviour test passes; the implementation assertion fails."
        ],
        "modelAnswer": "The first test renders `MuseumCounter` in the simulated page provided by jsdom. After `user.click`, `visitors` becomes one, so the assertion on `document.body` passes. The second test clicks a fresh counter, but `data-start` still comes from the unchanged `start` prop. Its expectation fails, producing one passed test and one failed test."
      }
    },
    {
      "id": "rtl-render-screen-l2-s1-q02",
      "topicId": "rtl-render-screen",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction Notice({ message }) { return <p>{message}</p>; }\ntest('a dismissed library notice leaves the page', () => {\n  const first = render(<Notice message=\"Atlas returned\" />);\n  render(<Notice message=\"Comet overdue\" />);\n  first.unmount();\n  expect(screen.queryByText('Atlas returned')).not.toBeInTheDocument();\n  expect(screen.getByText('Comet overdue')).toBeInTheDocument();\n});\ntest('the latest render replaces earlier roots', () => {\n  render(<Notice message=\"Maple reserved\" />);\n  render(<Notice message=\"Cedar available\" />);\n  expect(screen.getAllByText(/reserved|available/)).toHaveLength(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does the object returned by `render` provide to a test?",
        "options": [
          "It exposes utilities for inspecting and controlling a rendered component test root.",
          "It exposes component methods for updating private state without DOM interaction.",
          "It exposes browser screenshots for comparing the component against visual baselines.",
          "It exposes module exports for replacing the component dependencies during rendering."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-queries-l2-s1-q03",
      "topicId": "rtl-queries",
      "set": 1,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction BakeryOrder() {\n  const [ready, setReady] = useState(false);\n  useEffect(() => {\n    const timer = setTimeout(() => setReady(true), 10);\n    return () => clearTimeout(timer);\n  }, []);\n  return <><label htmlFor=\"loaf\">Loaf code</label><input id=\"loaf\" defaultValue=\"RYE\" />{ready && <p>Rye packed</p>}</>;\n}\ntest('a baker sees the code and packing message', async () => {\n  render(<BakeryOrder />);\n  const field = screen.getByLabelText('Loaf code');\n  expect(await screen.findByText('Rye packed')).toBeInTheDocument();\n  expect(field).toHaveValue('RYE');\n});\ntest('an input identifier is its label text', async () => {\n  render(<BakeryOrder />);\n  await screen.findByText('Rye packed');\n  expect(screen.getByLabelText('loaf')).toHaveValue('RYE');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is a useful distinction between a placeholder and a visible form label?",
        "options": [
          "A placeholder creates an explicit label association through the input identifier.",
          "A placeholder supplies persistent guidance beside a field after its value changes.",
          "A placeholder exposes validation errors through the field accessibility description.",
          "A visible label supplies persistent context while a placeholder can disappear."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-user-event-l2-s1-q04",
      "topicId": "rtl-user-event",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction RailDesk() {\n  return <><label>Origin<input /></label><label>Destination<input /></label><label>Carriage<select defaultValue=\"quiet\"><option value=\"quiet\">Quiet</option><option value=\"family\">Family</option></select></label></>;\n}\ntest('a traveller chooses a carriage after entering the desk', async () => {\n  const user = userEvent.setup();\n  render(<RailDesk />);\n  await user.tab();\n  expect(screen.getByLabelText('Origin')).toHaveFocus();\n  await user.tab();\n  expect(screen.getByLabelText('Destination')).toHaveFocus();\n  await user.selectOptions(screen.getByRole('combobox'), 'family');\n  expect(screen.getByRole('option', { name: 'Family' })).toHaveProperty('selected', true);\n  expect(screen.getByLabelText('Destination')).toHaveFocus();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why create a `userEvent.setup()` instance for a test?",
        "options": [
          "It converts synthetic events into browser events delivered through a live browser tab.",
          "It shares interaction state such as held keyboard keys across calls made by that test user.",
          "It supplies fixture state such as component props across separately rendered roots.",
          "It collects assertion state such as matcher results across calls made by that test."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-forms-l2-s1-q05",
      "topicId": "rtl-forms",
      "set": 1,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction TrailPermit() {\n  const [name, setName] = useState('');\n  const [agreed, setAgreed] = useState(false);\n  return <form><label>Hiker<input value={name} onChange={e => setName(e.target.value)} /></label><label><input type=\"checkbox\" checked={agreed} onChange={e => setAgreed(e.target.checked)} />Accept trail rules</label><button disabled={!name.trim() || !agreed}>Issue permit</button></form>;\n}\ntest('a permit needs a name and agreement', async () => {\n  const user = userEvent.setup();\n  render(<TrailPermit />);\n  const submit = screen.getByRole('button');\n  await user.click(screen.getByRole('checkbox'));\n  expect(screen.getByRole('checkbox')).toBeChecked();\n  await user.type(screen.getByLabelText('Hiker'), '   ');\n  expect(submit).toBeDisabled();\n  await user.type(screen.getByLabelText('Hiker'), 'Indira');\n  expect(submit).toBeEnabled();\n  await user.click(screen.getByRole('checkbox'));\n  expect(submit).toBeDisabled();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Which practice checks form validation from the user’s perspective?",
        "options": [
          "Inspecting hook values and comparing the current internal validation flags with fixture data.",
          "Entering field values and checking the visible feedback and available submit actions.",
          "Replacing field handlers and comparing the replacement callbacks with fixture data.",
          "Reading input selectors and comparing the generated identifier strings with fixtures."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-jest-dom-l2-s1-q06",
      "topicId": "rtl-jest-dom",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction PlanetariumPass() {\n  return <article><p role=\"status\">Booking confirmed: Lunar show</p><a href=\"/passes/lunar?seat=4\">Open pass</a></article>;\n}\ntest('the booking has a confirmation and a pass target', () => {\n  render(<PlanetariumPass />);\n  expect(screen.getByRole('status')).toHaveTextContent('confirmed');\n  expect(screen.getByRole('link')).toHaveAttribute('href', '/passes/lunar?seat=4');\n});\ntest('the link has a shorter target attribute', () => {\n  render(<PlanetariumPass />);\n  expect(screen.getByRole('link')).toHaveAttribute('href', '/passes/lunar');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is the purpose of loading `@testing-library/jest-dom` in Jest setup?",
        "options": [
          "It adds component mounting helpers for building a DOM tree before assertions run.",
          "It adds browser navigation helpers for following page links while assertions are running.",
          "It adds mock request handlers for resolving fetch calls before assertions are made.",
          "It adds DOM matchers for expressing assertions about page elements in readable terms."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the test file does and why it produces that Tests line.",
        "keyPoints": [
          "`toHaveTextContent` accepts the partial string `confirmed` within the status text.",
          "`toHaveAttribute` compares the supplied string with the complete `href` attribute.",
          "The link attribute includes the query string `?seat=4`.",
          "The first test passes and the second test fails."
        ],
        "modelAnswer": "The first test renders `PlanetariumPass` and finds its status and link by role. The partial string `confirmed` matches the status text, and the full `href` matches the expected target. The second test renders a fresh copy and expects a target without the query string. That attribute comparison fails, so one test passes and one fails."
      }
    },
    {
      "id": "rtl-async-l2-s1-q07",
      "topicId": "rtl-async",
      "set": 1,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { act, render, screen } from '@testing-library/react';\nfunction AquariumFeed({ load }) {\n  const [species, setSpecies] = useState(null);\n  useEffect(() => { load().then(setSpecies); }, [load]);\n  return <p>{species ?? 'Loading tank'}</p>;\n}\ntest('a tank name is available without waiting', async () => {\n  let release;\n  const pending = new Promise(resolve => { release = resolve; });\n  render(<AquariumFeed load={() => pending} />);\n  expect(screen.getByText('Loading tank')).toBeInTheDocument();\n  try {\n    expect(screen.queryByText('Manta')).toBeInTheDocument();\n  } finally {\n    await act(async () => { release('Manta'); await pending; });\n  }\n});\ntest('a resolved tank replaces the loading message', async () => {\n  render(<AquariumFeed load={() => Promise.resolve('Nautilus')} />);\n  expect(screen.getByText('Loading tank')).toBeInTheDocument();\n  expect(await screen.findByText('Nautilus')).toBeInTheDocument();\n  expect(screen.queryByText('Loading tank')).not.toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "When does a `waitFor` callback request another attempt?",
        "options": [
          "When its callback throws while the configured retry window is still open.",
          "When its callback returns false while the configured retry window is still open.",
          "When its callback returns null after finding a missing element in the document.",
          "When its callback returns undefined after making a successful DOM assertion."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-mock-api-l2-s1-q08",
      "topicId": "rtl-mock-api",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nimport { jest } from '@jest/globals';\nfunction WeatherPanel({ request }) {\n  const result = useQuery({ queryKey: ['harbor-weather'], queryFn: () => request('/api/harbor') });\n  return <p>{result.isPending ? 'Checking harbor' : result.data.forecast}</p>;\n}\ntest('the harbor forecast uses its endpoint', async () => {\n  const request = jest.fn().mockResolvedValue({ forecast: 'Clear harbor' });\n  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } });\n  const view = render(<QueryClientProvider client={client}><WeatherPanel request={request} /></QueryClientProvider>);\n  try {\n    expect(await screen.findByText('Clear harbor')).toBeInTheDocument();\n    expect(request).toHaveBeenCalledWith('/api/harbor');\n    expect(request).toHaveBeenCalledTimes(1);\n  } finally {\n    view.unmount();\n    client.clear();\n  }\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why give independent TanStack Query tests separate `QueryClient` instances?",
        "options": [
          "To make query keys unnecessary when components request different response shapes.",
          "To make request mocks restore their original implementations after query completion.",
          "To keep cached query data from influencing the starting state of an independent test.",
          "To keep component props from changing when a provider rerenders its descendants."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-props-callbacks-l2-s1-q09",
      "topicId": "rtl-props-callbacks",
      "set": 1,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction BadgeEditor({ value = 'Guest', onChange = () => {} }) {\n  return <label>Badge title<input value={value} onChange={e => onChange(e.target.value)} /></label>;\n}\nfunction BadgeHost() {\n  const [title, setTitle] = useState('Host');\n  return <BadgeEditor value={title} onChange={setTitle} />;\n}\ntest('a host can edit the controlled badge', async () => {\n  const user = userEvent.setup();\n  render(<BadgeHost />);\n  await user.type(screen.getByLabelText('Badge title'), '!');\n  expect(screen.getByLabelText('Badge title')).toHaveValue('Host!');\n});\ntest('a default badge stores edits without a parent', async () => {\n  const user = userEvent.setup();\n  render(<BadgeEditor />);\n  await user.type(screen.getByLabelText('Badge title'), '!');\n  expect(screen.getByLabelText('Badge title')).toHaveValue('Guest!');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does a callback prop allow a child component to do?",
        "options": [
          "Report an interaction to its parent without choosing how the parent should handle it.",
          "Write a value into its parent state by directly assigning a new value to the received prop.",
          "Read a value from its sibling state by invoking the sibling component function.",
          "Persist an interaction across remounts by storing the handler in a local variable."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-lists-conditional-l2-s1-q10",
      "topicId": "rtl-lists-conditional",
      "set": 1,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction ToolShelf() {\n  const [tools, setTools] = useState(['Auger']);\n  return <><button onClick={() => setTools(t => [...t, 'Chisel'])}>Add chisel</button><ul>{tools.map(tool => <li key={tool}><span>{tool}</span><button aria-label={'Remove ' + tool} onClick={() => setTools(t => t.filter(x => x !== tool))}>Remove</button></li>)}</ul>{tools.length === 0 && <p>Shelf empty</p>}</>;\n}\ntest('a woodworker adds a tool then removes the original', async () => {\n  const user = userEvent.setup();\n  render(<ToolShelf />);\n  await user.click(screen.getByRole('button', { name: 'Add chisel' }));\n  expect(screen.getAllByRole('listitem')).toHaveLength(2);\n  await user.click(screen.getByRole('button', { name: 'Remove Auger' }));\n  expect(screen.queryByText('Auger')).not.toBeInTheDocument();\n  expect(screen.getAllByRole('listitem')).toHaveLength(1);\n  expect(screen.queryByText('Shelf empty')).not.toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why use a stable item identifier as a React list key?",
        "options": [
          "It supplies the accessible name that role queries use to locate a list item.",
          "It selects the sorting order that React uses when displaying the list items.",
          "It exposes a testable DOM attribute that tests can read to identify the original item.",
          "It preserves list item identity during reconciliation when list positions change."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-router-context-l2-s1-q11",
      "topicId": "rtl-router-context",
      "set": 1,
      "environment": "node",
      "code": "import { createContext, useContext } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport { MemoryRouter, Routes, Route, Navigate } from 'react-router';\nconst MemberContext = createContext(null);\nfunction MemberGate() {\n  const member = useContext(MemberContext);\n  return member ? <h1>Archive vault</h1> : <Navigate to=\"/entry\" replace />;\n}\nfunction renderArchive(member = null) {\n  return render(<MemberContext.Provider value={member}><MemoryRouter initialEntries={['/vault']}><Routes><Route path=\"/vault\" element={<MemberGate />} /><Route path=\"/entry\" element={<h1>Archive entry</h1>} /></Routes></MemoryRouter></MemberContext.Provider>);\n}\ntest('a visitor is redirected to the archive entry', async () => {\n  renderArchive();\n  expect(await screen.findByRole('heading', { name: 'Archive entry' })).toBeInTheDocument();\n  expect(screen.queryByRole('heading', { name: 'Archive vault' })).not.toBeInTheDocument();\n});\ntest('a member can open the archive vault', () => {\n  renderArchive({ name: 'Selene' });\n  expect(screen.getByRole('heading', { name: 'Archive vault' })).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is the purpose of `initialEntries` on a `MemoryRouter` in a test?",
        "options": [
          "It creates browser history records that survive after the Jest environment closes.",
          "It seeds an in-memory history so a test can begin at a chosen starting route location.",
          "It creates route declarations that match components by their named exported function names.",
          "It seeds context providers so a route can read its authenticated member details."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the test file does and why it produces that Tests line.",
        "keyPoints": [
          "`renderArchive` wraps the routes in `MemberContext.Provider` and `MemoryRouter`.",
          "`initialEntries` starts the test at `/vault`.",
          "With no member, `MemberGate` renders `Navigate` and the entry heading appears.",
          "With a member, the vault heading appears; the two tests pass."
        ],
        "modelAnswer": "`renderArchive` supplies membership context and an in-memory router starting at `/vault`. The first test provides no member, so `MemberGate` redirects to `/entry`. The awaited heading query confirms the entry page, and the vault heading is absent. The second test supplies a member and sees the vault heading, so the two tests pass."
      }
    },
    {
      "id": "rtl-what-to-test-l2-s1-q12",
      "topicId": "rtl-what-to-test",
      "set": 1,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction ParcelHold() {\n  const [held, setHeld] = useState(false);\n  return <><button onClick={() => setHeld(h => !h)}>{held ? 'Release parcel' : 'Hold parcel'}</button><p role=\"status\">{held ? 'At depot' : 'In transit'}</p></>;\n}\ntest('holding then releasing a parcel resumes transit', async () => {\n  const user = userEvent.setup();\n  render(<ParcelHold />);\n  const action = screen.getByRole('button', { name: 'Hold parcel' });\n  await user.click(action);\n  await user.click(action);\n  expect(screen.getByRole('status')).toHaveTextContent('In transit');\n  expect(action).toHaveAccessibleName('Hold parcel');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Which description best captures the arrange, act, assert structure?",
        "options": [
          "Choose a selector, inspect implementation details, then record a component snapshot.",
          "Create component state, compare internal fields, then invoke the state update callback.",
          "Prepare the test scenario, perform an interaction, then check the observable outcome.",
          "Mount a component, compare its initial markup, then configure the interaction fixture."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-accessibility-l2-s1-q13",
      "topicId": "rtl-accessibility",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction OrchardPanel() {\n  return <section><h1>Orchard</h1><h2>Harvest plan</h2><button aria-label=\"Store harvest\"><span aria-hidden=\"true\">Save</span></button></section>;\n}\ntest('the orchard tools have meaningful semantics', () => {\n  render(<OrchardPanel />);\n  expect(screen.getByRole('button')).toHaveAccessibleName('Store harvest');\n  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Harvest plan');\n});\ntest('heading levels count position in the section', () => {\n  render(<OrchardPanel />);\n  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Harvest plan');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does an accessible description usually contribute to a form control?",
        "options": [
          "It defines the HTML element type used to infer the control role in the document.",
          "It defines the browser focus order used to move between controls with a keyboard.",
          "It replaces the visible control label with a generated name from validation state.",
          "It supplies extra guidance, such as instructions associated with the named control."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-hooks-l2-s1-q14",
      "topicId": "rtl-hooks",
      "set": 1,
      "environment": "node",
      "code": "import { createContext, useContext, useEffect } from 'react';\nimport { renderHook } from '@testing-library/react';\nimport { jest } from '@jest/globals';\nconst ChannelContext = createContext(null);\nfunction ChannelProvider({ children, channel }) {\n  return <ChannelContext.Provider value={channel}>{children}</ChannelContext.Provider>;\n}\nfunction useDockChannel() {\n  const channel = useContext(ChannelContext);\n  useEffect(() => {\n    channel.open();\n    return () => channel.close();\n  }, [channel]);\n  return channel.label;\n}\ntest('the dock channel closes when its hook unmounts', () => {\n  const channel = { label: 'Dock seven', open: jest.fn(), close: jest.fn() };\n  const wrapper = ({ children }) => <ChannelProvider channel={channel}>{children}</ChannelProvider>;\n  const { result, rerender, unmount } = renderHook(() => useDockChannel(), { wrapper });\n  expect(result.current).toBe('Dock seven');\n  rerender();\n  expect(channel.open).toHaveBeenCalledTimes(1);\n  expect(channel.close).toHaveBeenCalledTimes(0);\n  unmount();\n  expect(channel.close).toHaveBeenCalledTimes(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does the `wrapper` option of `renderHook` provide?",
        "options": [
          "It supplies surrounding components, such as providers, to the hook under test.",
          "It supplies replacement hook results, such as mock values, to component assertions.",
          "It supplies a rendered DOM container, such as a form, to the hook return value.",
          "It supplies transformed hook source, such as compiled JSX, to the Jest runtime."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-debugging-l2-s1-q15",
      "topicId": "rtl-debugging",
      "set": 1,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction ObservatoryReport() {\n  const [ready, setReady] = useState(false);\n  useEffect(() => {\n    const timer = setTimeout(() => setReady(true), 10);\n    return () => clearTimeout(timer);\n  }, []);\n  return <><h2>Solar <span>report</span></h2>{ready && <p>Lens calibrated</p>}</>;\n}\ntest('the report exposes its title and delayed calibration', async () => {\n  render(<ObservatoryReport />);\n  expect(screen.queryByText('Lens calibrated')).toBeNull();\n  expect(screen.queryByText('Solar report')).toBeNull();\n  expect(screen.getByRole('heading', { name: 'Solar report' })).toBeInTheDocument();\n  expect(await screen.findByText('Lens calibrated')).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does a React `act` warning usually suggest when diagnosing a test?",
        "options": [
          "A component has two matching accessible names and needs a more specific role query.",
          "A component has invalid JSX syntax and needs a different transform configuration.",
          "An update escaped the interaction or waiting boundary being observed by the test.",
          "An assertion has mismatched expected text and needs a different fixture string."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-snapshots-mistakes-l2-s1-q16",
      "topicId": "rtl-snapshots-mistakes",
      "set": 1,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction StudioUpload() {\n  const [sent, setSent] = useState(false);\n  return <button data-testid=\"upload-action\" onClick={() => setSent(true)}>{sent ? 'Uploaded' : 'Upload sketch'}</button>;\n}\ntest('an artist uploads a sketch', async () => {\n  const user = userEvent.setup();\n  render(<StudioUpload />);\n  await user.click(screen.getByTestId('upload-action'));\n  expect(screen.getByRole('button', { name: 'Uploaded' })).toBeInTheDocument();\n});\ntest('the stored label snapshot survives the upload', async () => {\n  const user = userEvent.setup();\n  render(<StudioUpload />);\n  const button = screen.getByTestId('upload-action');\n  expect(button.textContent).toMatchInlineSnapshot('\"Upload sketch\"');\n  await user.click(button);\n  expect(button.textContent).toMatchInlineSnapshot('\"Upload sketch\"');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is a responsible reason to accept an updated snapshot?",
        "options": [
          "The new snapshot was generated after changing the test selector to a shorter query.",
          "The diff was reviewed and matches an intended change in the rendered component output.",
          "The new snapshot was generated after increasing the test timeout for slow machines.",
          "The diff was generated while the assertion was disabled during active component refactoring."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the test file does and why it produces that Tests line.",
        "keyPoints": [
          "`getByTestId` locates the button, although an accessible button role is available.",
          "The behaviour test clicks and successfully finds the `Uploaded` button.",
          "The first inline snapshot matches the initial `Upload sketch` text.",
          "The second inline snapshot keeps the old text after the click, so that test fails."
        ],
        "modelAnswer": "The first test finds the button with `getByTestId`, clicks it, and verifies the new accessible name with `getByRole`. A role query could also have located the initial button, making the test identifier unnecessary here. The snapshot test first matches `Upload sketch`, then clicks the button and receives `Uploaded`. Its second inline snapshot still expects the original label, so that test fails while the behaviour test passes."
      }
    },
    {
      "id": "rtl-queries-l2-s1-q17",
      "topicId": "rtl-queries",
      "set": 1,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction FestivalPickup() {\n  const [loaded, setLoaded] = useState(false);\n  useEffect(() => {\n    const timer = setTimeout(() => setLoaded(true), 10);\n    return () => clearTimeout(timer);\n  }, []);\n  return <><p>Pickup pending</p>{loaded && <><label htmlFor=\"wristband\">Wristband</label><input id=\"wristband\" disabled defaultValue=\"AMBER\" /><p>Pickup ready</p></>}</>;\n}\ntest('a festival pickup reveals its disabled code field', async () => {\n  render(<FestivalPickup />);\n  expect(await screen.findByText('Pickup ready', { exact: true })).toBeInTheDocument();\n  expect(screen.getByLabelText('Wristband')).toHaveValue('AMBER');\n  expect(screen.getByLabelText('Wristband')).toBeDisabled();\n});\ntest('a partial pickup query identifies one message', async () => {\n  render(<FestivalPickup />);\n  await screen.findByText('Pickup ready');\n  expect(screen.getByLabelText('Wristband')).toBeDisabled();\n  expect(screen.getByText('Pickup', { exact: false })).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is the purpose of `within` when testing repeated groups of controls?",
        "options": [
          "It shares an accessible label between controls that appear in different containers.",
          "It changes a component prop so matching controls display different accessible names.",
          "It scopes queries to a chosen container when several separate groups have similar controls.",
          "It postpones DOM queries until the chosen container receives an interaction event."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-async-l2-s1-q18",
      "topicId": "rtl-async",
      "set": 1,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { act, render, screen } from '@testing-library/react';\nimport { jest } from '@jest/globals';\nfunction RepairQueue() {\n  const [ticket, setTicket] = useState(null);\n  useEffect(() => {\n    const timer = setTimeout(() => setTicket('Violin repaired'), 10);\n    return () => clearTimeout(timer);\n  }, []);\n  return <p role=\"status\">{ticket ?? 'Loading repairs'}</p>;\n}\nafterEach(() => { jest.useRealTimers(); });\ntest('scheduled repair data is present before timers advance', () => {\n  jest.useFakeTimers();\n  render(<RepairQueue />);\n  expect(screen.getByRole('status')).toHaveTextContent('Loading repairs');\n  expect(screen.getByRole('status')).toHaveTextContent('Violin repaired');\n});\ntest('advancing the repair timer reveals the ticket', async () => {\n  jest.useFakeTimers();\n  render(<RepairQueue />);\n  expect(screen.queryByText('Violin repaired')).toBeNull();\n  await act(async () => { jest.advanceTimersByTime(10); });\n  expect(screen.getByRole('status')).toHaveTextContent('Violin repaired');\n  expect(screen.queryByText('Loading repairs')).not.toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is the purpose of an effect cleanup that clears a pending timer?",
        "options": [
          "It cancels scheduled work that is no longer needed after the component has unmounted.",
          "It commits pending scheduled state updates before the component is removed from its parent.",
          "It converts scheduled callbacks into promises that can be awaited by event handlers.",
          "It saves scheduled callback results so a replacement component can reuse the data."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-philosophy-l2-s2-q01",
      "topicId": "rtl-philosophy",
      "set": 2,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\n// Before refactoring: button had data-count={count}; its label was unchanged.\nfunction MuseumCounter() {\n  const [visitors, setVisitors] = useState(0);\n  return <button onClick={() => setVisitors(n => n + 1)}>Visitors: {visitors}</button>;\n}\ntest('a museum attendant can count a visitor', async () => {\n  render(<MuseumCounter />);\n  await userEvent.setup().click(screen.getByRole('button', { name: 'Visitors: 0' }));\n  expect(screen.getByRole('button', { name: 'Visitors: 1' })).toBeVisible();\n});\ntest('the museum counter stores its number in a data attribute', async () => {\n  render(<MuseumCounter />);\n  await userEvent.setup().click(screen.getByRole('button'));\n  expect(screen.getByRole('button')).toHaveAttribute('data-count', '1');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does arranging a component test around a user task help a developer express?",
        "options": [
          "The component branch coverage required to validate its internal state transitions.",
          "The private component fields required to preserve its internal storage structure.",
          "The observable contract that matters to someone using the rendered interface.",
          "The DOM serialization format required to preserve its generated markup structure."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the two tests do and why the refactored `MuseumCounter` produces this result.",
        "keyPoints": [
          "`MuseumCounter` still increments its visible button label.",
          "`userEvent` clicks are awaited before assertions.",
          "The refactor removes `data-count` while preserving the user interaction.",
          "The behaviour test passes; the attribute test fails."
        ],
        "modelAnswer": "The first test renders `MuseumCounter` and awaits a click on the button labelled `Visitors: 0`. The visible label becomes `Visitors: 1`, so that test passes. The second test also clicks successfully, but then expects `data-count` to contain the new number. The refactor removed that internal attribute, so the second test fails despite the preserved visible behaviour."
      }
    },
    {
      "id": "rtl-render-screen-l2-s2-q02",
      "topicId": "rtl-render-screen",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen, within } from '@testing-library/react';\nfunction TicketDesk({ route }) {\n  return <section><button>Book {route}</button></section>;\n}\ntest('two ticket desks can coexist', () => {\n  const first = render(<TicketDesk route=\"Harbor\" />);\n  render(<TicketDesk route=\"Summit\" />);\n  expect(within(first.container).getAllByRole('button')).toHaveLength(1);\n  expect(screen.getAllByRole('button')).toHaveLength(2);\n});\ntest('a later test starts with its own desk', () => {\n  render(<TicketDesk route=\"Meadow\" />);\n  expect(screen.queryByRole('button', { name: 'Book Harbor' })).toBeNull();\n  expect(screen.getAllByRole('button')).toHaveLength(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Which description fits `rerender` returned by `render`?",
        "options": [
          "It updates an existing rendered root with another React element.",
          "It creates a separate document body for another React component.",
          "It resets the mounted component state before applying changed props.",
          "It scopes the global query helpers to the latest React element."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-queries-l2-s2-q03",
      "topicId": "rtl-queries",
      "set": 2,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction LibraryHold() {\n  const [ready, setReady] = useState(false);\n  useEffect(() => {\n    const timer = setTimeout(() => setReady(true), 5);\n    return () => clearTimeout(timer);\n  }, []);\n  return <p>{ready ? 'Atlas ready for collection' : 'Locating atlas'}</p>;\n}\ntest('a short exact string finds the hold notice', async () => {\n  render(<LibraryHold />);\n  await screen.findByText('Atlas ready for collection');\n  expect(screen.getByText('Atlas ready')).toBeVisible();\n});\ntest('a regular expression finds the hold notice', async () => {\n  render(<LibraryHold />);\n  await screen.findByText('Atlas ready for collection');\n  expect(screen.getByText(/Atlas ready/)).toBeVisible();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "When would `getByRole` with an accessible name be useful in a component test?",
        "options": [
          "When the test needs to inspect a component hook without mounting its DOM output.",
          "When the test needs to retrieve a CSS class without examining its DOM structure.",
          "When the test needs to identify a callback without triggering its event handler.",
          "When the test needs to identify a control by its semantic purpose and user label."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-user-event-l2-s2-q04",
      "topicId": "rtl-user-event",
      "set": 2,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction BakeryDelivery() {\n  const [speed, setSpeed] = useState('Standard');\n  return <><select aria-label=\"Delivery speed\" value={speed} onChange={e => setSpeed(e.target.value)}>\n    <option>Standard</option><option>Express</option>\n  </select><p role=\"status\">{speed}</p></>;\n}\ntest('reads the bakery status without first awaiting selection', async () => {\n  render(<BakeryDelivery />);\n  const user = userEvent.setup();\n  const pending = user.selectOptions(screen.getByRole('combobox'), 'Express');\n  const early = screen.getByRole('status').textContent;\n  await pending;\n  expect(early).toBe('Express');\n});\ntest('reads the bakery status after awaiting selection', async () => {\n  render(<BakeryDelivery />);\n  await userEvent.setup().selectOptions(screen.getByRole('combobox'), 'Express');\n  expect(screen.getByRole('status')).toHaveTextContent('Express');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "How does `userEvent` differ conceptually from a single `fireEvent` call?",
        "options": [
          "It replaces component handlers with spies to record the requested interaction.",
          "It models an interaction through browser events and checks user interactability.",
          "It derives expected component output by reading the requested interaction label.",
          "It validates component business rules before dispatching the requested interaction."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-forms-l2-s2-q05",
      "topicId": "rtl-forms",
      "set": 2,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nimport { jest } from '@jest/globals';\nfunction WorkshopForm({ onReserve }) {\n  const [name, setName] = useState('');\n  const [slot, setSlot] = useState('');\n  return <form onSubmit={e => { e.preventDefault(); onReserve({ name, slot }); }}>\n    <label>Attendee<input value={name} onChange={e => setName(e.target.value)} /></label>\n    {['Morning', 'Evening'].map(s => <label key={s}><input type=\"radio\" name=\"slot\"\n      value={s} checked={slot === s} onChange={e => setSlot(e.target.value)} />{s}</label>)}\n    <button disabled={!name.trim() || !slot}>Reserve workshop</button>\n  </form>;\n}\ntest('a name is enough to reserve', async () => {\n  render(<WorkshopForm onReserve={jest.fn()} />);\n  await userEvent.setup().type(screen.getByRole('textbox', { name: 'Attendee' }), 'Mina');\n  expect(screen.getByRole('button')).toBeEnabled();\n});\ntest('a named attendee can choose an evening slot', async () => {\n  const reserve = jest.fn();\n  const user = userEvent.setup();\n  render(<WorkshopForm onReserve={reserve} />);\n  expect(screen.getByRole('button')).toBeDisabled();\n  await user.type(screen.getByRole('textbox'), 'Tariq');\n  await user.click(screen.getByRole('radio', { name: 'Evening' }));\n  expect(screen.getByRole('radio', { name: 'Evening' })).toBeChecked();\n  await user.click(screen.getByRole('button'));\n  expect(reserve).toHaveBeenCalledWith({ name: 'Tariq', slot: 'Evening' });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Why is an associated `label` useful for a form control?",
        "options": [
          "It copies its displayed text into the input value used during submission.",
          "It supplies validation rules that React applies while the user enters data.",
          "It creates a submission field whose key comes from the displayed text.",
          "It gives the control an accessible name that queries and assistive tools can use."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-jest-dom-l2-s2-q06",
      "topicId": "rtl-jest-dom",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction TrailGuide() {\n  return <nav><a href=\"/trails/cedar\">Cedar map</a>\n    <button disabled>Print unavailable</button><button>Save trail</button></nav>;\n}\ntest('the cedar map has an absolute href attribute', () => {\n  render(<TrailGuide />);\n  expect(screen.getByRole('link')).toHaveAttribute('href', 'http://localhost/trails/cedar');\n});\ntest('keyboard navigation reaches the available action', async () => {\n  render(<TrailGuide />);\n  const user = userEvent.setup();\n  await user.tab();\n  expect(screen.getByRole('link')).toHaveFocus();\n  await user.tab();\n  expect(screen.getByRole('button', { name: 'Save trail' })).toHaveFocus();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does the `toBeVisible` matcher assess?",
        "options": [
          "Whether an attached element is hidden by supported DOM and style conditions.",
          "Whether an element fits inside the viewport at the current scroll position.",
          "Whether an element appears above nearby elements in the browser visual paint order.",
          "Whether an element can receive keyboard input at the current tab position."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `TrailGuide` is checked and why the attribute and focus tests have these results.",
        "keyPoints": [
          "`href` stores `/trails/cedar` as its attribute value.",
          "`toHaveAttribute` checks the attribute rather than the resolved `href` property.",
          "The first `user.tab` focuses the link.",
          "The disabled button is skipped, so the next `user.tab` focuses `Save trail`."
        ],
        "modelAnswer": "The first test renders `TrailGuide` and compares the literal `href` attribute with an absolute URL. Its actual value is `/trails/cedar`, so that test fails even though the DOM property could resolve the URL. In the second test, the first awaited `user.tab` focuses the link. The next tab skips the disabled button and focuses `Save trail`, so the focus test passes."
      }
    },
    {
      "id": "rtl-async-l2-s2-q07",
      "topicId": "rtl-async",
      "set": 2,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction AquariumFeed() {\n  const [ready, setReady] = useState(false);\n  useEffect(() => {\n    const timer = setTimeout(() => setReady(true), 5);\n    return () => clearTimeout(timer);\n  }, []);\n  return ready ? <section><p>Otter feeding at noon</p><p>Feed service unavailable</p></section>\n    : <p>Loading aquarium schedule</p>;\n}\ntest('the feed has no service warning when ready', async () => {\n  render(<AquariumFeed />);\n  expect(screen.getByText('Loading aquarium schedule')).toBeVisible();\n  await screen.findByText('Otter feeding at noon');\n  expect(screen.queryByText('Feed service unavailable')).not.toBeInTheDocument();\n});\ntest('the loading message is removed when ready', async () => {\n  render(<AquariumFeed />);\n  await screen.findByText('Otter feeding at noon');\n  expect(screen.queryByText('Loading aquarium schedule')).toBeNull();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What makes a `waitFor` assertion retry while its timeout has not expired?",
        "options": [
          "The callback returns a false boolean from its latest synchronous invocation.",
          "The component declares a state variable used by the callback assertion.",
          "The callback throws an error or returns a promise that rejects its result.",
          "The test has a pending user interaction created outside the callback body."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-mock-api-l2-s2-q08",
      "topicId": "rtl-mock-api",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nimport { afterAll, jest } from '@jest/globals';\nconst floristApi = { load: async () => 'Peony delivery' };\nfunction FloristBoard() {\n  const query = useQuery({ queryKey: ['florist'], queryFn: () => floristApi.load() });\n  return <p>{query.isPending ? 'Loading bouquets' : query.isError ? 'Bouquet error' : query.data}</p>;\n}\nfunction mountFlorist() {\n  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } });\n  render(<QueryClientProvider client={client}><FloristBoard /></QueryClientProvider>);\n}\nafterAll(() => jest.restoreAllMocks());\ntest('the florist displays a failed delivery lookup', async () => {\n  jest.spyOn(floristApi, 'load').mockRejectedValue(new Error('Delivery lookup failed'));\n  mountFlorist();\n  expect(await screen.findByText('Bouquet error')).toBeVisible();\n});\ntest('the florist uses its original delivery service', async () => {\n  mountFlorist();\n  await screen.findByText('Bouquet error');\n  expect(screen.getByText('Peony delivery')).toBeVisible();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does `jest.clearAllMocks` do for Jest mock functions?",
        "options": [
          "It reinstalls original spied methods and preserves the recorded mock call history.",
          "It clears recorded mock call history while preserving the configured mock implementations.",
          "It replaces configured mock implementations with empty functions returning undefined values.",
          "It removes cached module exports so future imports construct fresh mock functions."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-props-callbacks-l2-s2-q09",
      "topicId": "rtl-props-callbacks",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nimport { jest } from '@jest/globals';\nfunction DonationCard({ amount = 15, currency = 'GBP', onDonate = () => {} }) {\n  return <button onClick={() => onDonate({ amount, currency })}>Donate {amount} {currency}</button>;\n}\ntest('the donation card provides a starter amount', () => {\n  render(<DonationCard />);\n  expect(screen.getByRole('button', { name: 'Donate 15 GBP' })).toBeVisible();\n});\ntest('a custom donation uses the default currency', async () => {\n  const donate = jest.fn();\n  render(<DonationCard amount={25} onDonate={donate} />);\n  await userEvent.setup().click(screen.getByRole('button'));\n  expect(donate).toHaveBeenCalledWith(25, 'GBP');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does `expect.objectContaining` express inside a callback argument assertion?",
        "options": [
          "A partial object match requiring the given fields and permitting extra fields.",
          "A reference identity match requiring the supplied object to be the recorded argument.",
          "A key order match requiring the listed fields to occupy their original object positions.",
          "A serialization match requiring the argument text to contain the supplied JSON fragment."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-lists-conditional-l2-s2-q10",
      "topicId": "rtl-lists-conditional",
      "set": 2,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen, within } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction SeedCart() {\n  const [seeds, setSeeds] = useState(['Basil', 'Dill']);\n  return <ul>{seeds.map(seed => <li key={seed}>{seed}<span>In stock</span>\n    <button onClick={() => setSeeds(current => current.filter(s => s !== seed))}>Remove {seed}</button>\n  </li>)}</ul>;\n}\ntest('stock notices require a plural query before removal', () => {\n  render(<SeedCart />);\n  expect(() => screen.getByText('In stock')).toThrow();\n  expect(screen.getAllByText('In stock')).toHaveLength(2);\n});\ntest('removing a seed leaves the other stock notice', async () => {\n  render(<SeedCart />);\n  await userEvent.setup().click(screen.getByRole('button', { name: 'Remove Basil' }));\n  expect(screen.queryByText('Basil')).toBeNull();\n  expect(screen.getAllByText('In stock')).toHaveLength(1);\n  expect(within(screen.getByRole('list')).getByText('Dill')).toBeVisible();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What purpose does a stable React `key` serve when a list changes?",
        "options": [
          "It supplies a DOM identifier that text queries use to select a matching row.",
          "It specifies a sort position that React uses when arranging the displayed rows.",
          "It supplies an accessible name that screen readers use to announce a list row.",
          "It helps React associate sibling element identity with the same logical list item."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-router-context-l2-s2-q11",
      "topicId": "rtl-router-context",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport { MemoryRouter, Routes, Route, Navigate, useParams } from 'react-router';\nfunction MemberPass({ user }) {\n  const { passId } = useParams();\n  return user ? <h1>Pass {passId}</h1> : <Navigate to=\"/signin\" replace />;\n}\nfunction PassPortal({ user }) {\n  return <MemoryRouter initialEntries={['/passes/R42']}><Routes>\n    <Route path=\"/passes/:passId\" element={<MemberPass user={user} />} />\n    <Route path=\"/signin\" element={<h1>Member sign in</h1>} />\n  </Routes></MemoryRouter>;\n}\ntest('an anonymous visitor can read the pass identifier', async () => {\n  render(<PassPortal />);\n  await screen.findByRole('heading', { name: 'Member sign in' });\n  expect(screen.getByRole('heading')).toHaveTextContent('Pass R42');\n});\ntest('a member sees the path parameter', async () => {\n  render(<PassPortal user={{ name: 'Nora' }} />);\n  expect(await screen.findByRole('heading', { name: 'Pass R42' })).toBeVisible();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is a practical reason to use `MemoryRouter` in component tests?",
        "options": [
          "It downloads route content from a local development server during test navigation.",
          "It keeps navigation history in memory and accepts a chosen initial location.",
          "It provides authenticated user data through the browser session during test navigation.",
          "It derives route parameters from the component props supplied at the initial render."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `PassPortal` handles the initial path for each test and why the assertions have these results.",
        "keyPoints": [
          "`MemoryRouter` starts at `/passes/R42` in either test.",
          "`useParams` reads `passId` as `R42` from the matching route.",
          "Without `user`, `Navigate` redirects to `/signin`.",
          "The anonymous test fails its final assertion; the member test passes."
        ],
        "modelAnswer": "In each test, `PassPortal` starts at `/passes/R42`, so `useParams` supplies `R42` as `passId`. Without `user`, `MemberPass` returns `Navigate`, and the router displays `Member sign in`. The first test waits for that heading but then expects pass text, so it fails. With `user` supplied, `MemberPass` renders `Pass R42`, and the second test passes."
      }
    },
    {
      "id": "rtl-what-to-test-l2-s2-q12",
      "topicId": "rtl-what-to-test",
      "set": 2,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction LockerRental() {\n  const [rented, setRented] = useState(false);\n  return <button onClick={() => setRented(true)}>{rented ? 'Locker rented' : 'Rent locker'}</button>;\n}\ntest('a customer can rent a locker', async () => {\n  render(<LockerRental />);\n  await userEvent.setup().click(screen.getByRole('button', { name: 'Rent locker' }));\n  expect(screen.getByRole('button', { name: 'Locker rented' })).toBeVisible();\n});\ntest('the query library returns an HTML button', () => {\n  render(<LockerRental />);\n  expect(screen.getByRole('button')).toBeInstanceOf(HTMLButtonElement);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Why is a behaviour description a useful test name?",
        "options": [
          "It establishes the execution order required for related component tests to pass.",
          "It provides the expected assertion values that Jest substitutes during execution.",
          "It identifies the user outcome being tested and helps explain relevant failures.",
          "It selects the React implementation details that Jest records during execution."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-accessibility-l2-s2-q13",
      "topicId": "rtl-accessibility",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction StudioBooking() {\n  return <main><h1>Studio booking</h1><h2>Equipment</h2>\n    <button disabled>Unavailable mixer</button>\n    <a href=\"#calendar\">View calendar</a><button>Confirm session</button></main>;\n}\ntest('the equipment section has the expected level', () => {\n  render(<StudioBooking />);\n  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Equipment');\n});\ntest('the first keyboard stop is the confirmation action', async () => {\n  render(<StudioBooking />);\n  await userEvent.setup().tab();\n  expect(screen.getByRole('button', { name: 'Confirm session' })).toHaveFocus();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does an accessible name contribute to a role query?",
        "options": [
          "It distinguishes controls sharing a role using their user facing labels.",
          "It determines the heading level through the size of the displayed font.",
          "It assigns keyboard navigation order through the length of the label text.",
          "It determines whether the queried control has an event handler attached."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-hooks-l2-s2-q14",
      "topicId": "rtl-hooks",
      "set": 2,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { act, render, renderHook, screen } from '@testing-library/react';\nimport { jest } from '@jest/globals';\nfunction useMileage(onLeave) {\n  const [miles, setMiles] = useState(4);\n  useEffect(() => () => onLeave('trip closed'), [onLeave]);\n  return { miles, add: () => setMiles(n => n + 3) };\n}\nfunction TripMeter({ onLeave }) {\n  const meter = useMileage(onLeave);\n  return <output>{meter.miles} miles</output>;\n}\ntest('a captured hook value follows a later update', () => {\n  const leave = jest.fn();\n  const { result, unmount } = renderHook(() => useMileage(leave));\n  const before = result.current;\n  act(() => result.current.add());\n  const after = result.current.miles;\n  unmount();\n  expect(before.miles).toBe(after);\n});\ntest('closing a trip runs the cleanup', () => {\n  const leave = jest.fn();\n  const { unmount } = render(<TripMeter onLeave={leave} />);\n  expect(screen.getByText('4 miles')).toBeVisible();\n  expect(leave).not.toHaveBeenCalled();\n  unmount();\n  expect(leave).toHaveBeenCalledWith('trip closed');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is the purpose of `act` around a direct hook state update in a test?",
        "options": [
          "It restores the previous hook state after the callback has finished its execution.",
          "It converts the hook into a mock whose return values follow the supplied callback.",
          "It lets React process updates and their effects before the test makes its assertions.",
          "It forces the hook to retain the object identity returned before the state update."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-debugging-l2-s2-q15",
      "topicId": "rtl-debugging",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction FerryNotice() {\n  return <section><h2>Ferry <strong>delayed</strong></h2><p>Ferry tickets available</p></section>;\n}\ntest('finds the complete notice with a plain text query', () => {\n  render(<FerryNotice />);\n  expect(screen.getByText('Ferry delayed')).toBeVisible();\n});\ntest('finds the complete notice through its heading name', () => {\n  render(<FerryNotice />);\n  expect(screen.getByRole('heading', { name: 'Ferry delayed' })).toBeVisible();\n});\ntest('claims the delay is shown but matches unrelated ticket text', () => {\n  render(<FerryNotice />);\n  expect(screen.getByText(/Ferry tickets/)).toBeVisible();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "Which debugging step helps explain an unexpected query match?",
        "options": [
          "Use `screen.debug` to replace the rendered DOM with markup inferred from the query.",
          "Use `screen.debug` to advance pending state updates until the failing query can succeed.",
          "Use `screen.debug` to change the accessible name computed for the selected DOM element.",
          "Use `screen.debug` to inspect the rendered DOM around the relevant query and assertion."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-snapshots-mistakes-l2-s2-q16",
      "topicId": "rtl-snapshots-mistakes",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\n// Before the refactor, the badge used a span with the same text.\nlet stampCount = 0;\nfunction PassportBadge() {\n  return <strong>Stamps: {stampCount}</strong>;\n}\ntest('the first passport stamp matches the saved markup', () => {\n  stampCount += 1;\n  const { container } = render(<PassportBadge />);\n  expect(container.innerHTML).toMatchInlineSnapshot('\"<span>Stamps: 1</span>\"');\n});\ntest('a new passport begins without stamps', () => {\n  render(<PassportBadge />);\n  expect(screen.getByText('Stamps: 0')).toBeVisible();\n});\ntest('the module still contains the earlier stamp', () => {\n  render(<PassportBadge />);\n  expect(screen.getByText('Stamps: 1')).toBeVisible();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 failed, 1 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "When is updating a stored snapshot justified?",
        "options": [
          "When the snapshot assertion fails and the test suite needs a passing baseline.",
          "When a reviewer confirms the changed output reflects the intended component behaviour.",
          "When repeated executions reproduce the changed output across the local test environment.",
          "When another component test passes and the snapshot contains the same visible text."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why `PassportBadge` produces these snapshot and shared state results.",
        "keyPoints": [
          "The first test increments module variable `stampCount` to `1`.",
          "The saved snapshot expects `span`, while `PassportBadge` now renders `strong`.",
          "A failed assertion does not undo the mutation to `stampCount`.",
          "DOM cleanup leaves module state intact, so the second test fails and the third passes."
        ],
        "modelAnswer": "The first test increments `stampCount` to `1` and renders `PassportBadge`. Its snapshot expects a `span`, but the refactored component renders `strong`, so the snapshot fails. That failure does not undo the increment, and DOM cleanup does not reset the module variable. The second test therefore fails to find `Stamps: 0`, while the third test finds `Stamps: 1` and passes."
      }
    },
    {
      "id": "rtl-queries-l2-s2-q17",
      "topicId": "rtl-queries",
      "set": 2,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction ParcelTracker() {\n  const [scanned, setScanned] = useState(false);\n  useEffect(() => {\n    const timer = setTimeout(() => setScanned(true), 5);\n    return () => clearTimeout(timer);\n  }, []);\n  return <p>{scanned ? 'Parcel   scanned' : 'Awaiting scanner'}</p>;\n}\ntest('checks case matching after the parcel scan', async () => {\n  render(<ParcelTracker />);\n  await screen.findByText('Parcel scanned');\n  expect(screen.getByText('parcel scanned', { exact: false })).toBeVisible();\n  expect(() => screen.getByText(/^parcel scanned$/, { exact: false })).toThrow();\n});\ntest('uses the raw spaces as an exact string', async () => {\n  render(<ParcelTracker />);\n  await screen.findByText(/^Parcel scanned$/);\n  expect(screen.getByText('Parcel   scanned')).toBeVisible();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does `within` add to the query helpers?",
        "options": [
          "It binds queries to a specified DOM subtree so related elements can be located there.",
          "It combines matching text nodes into a single string before applying the text matcher.",
          "It converts synchronous DOM queries into promises that resolve when matching elements appear.",
          "It mounts a separate React root that inherits providers from the selected DOM element."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-async-l2-s2-q18",
      "topicId": "rtl-async",
      "set": 2,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { act, render, screen } from '@testing-library/react';\nimport { afterEach, beforeEach, jest } from '@jest/globals';\nfunction ObservatoryReport() {\n  const [phase, setPhase] = useState('loading');\n  useEffect(() => {\n    const dataTimer = setTimeout(() => setPhase('ready'), 5);\n    const warningTimer = setTimeout(() => setPhase('warning'), 10);\n    return () => { clearTimeout(dataTimer); clearTimeout(warningTimer); };\n  }, []);\n  return <><p>{phase === 'loading' ? 'Loading sky report' : 'Comet visible'}</p>\n    {phase === 'warning' && <p>Calibration warning</p>}</>;\n}\nbeforeEach(() => jest.useFakeTimers());\nafterEach(() => jest.useRealTimers());\ntest('checks the report at its first ready checkpoint', async () => {\n  render(<ObservatoryReport />);\n  expect(screen.getByText('Loading sky report')).toBeVisible();\n  await act(async () => { jest.advanceTimersByTime(5); });\n  expect(screen.getByText('Comet visible')).toBeVisible();\n  expect(screen.queryByText('Calibration warning')).toBeNull();\n});\ntest('checks forbidden text after the complete observation window', async () => {\n  render(<ObservatoryReport />);\n  await act(async () => { jest.advanceTimersByTime(10); });\n  expect(screen.getByText('Comet visible')).toBeVisible();\n  expect(screen.queryByText('Calibration warning')).not.toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Why wrap advancement of fake timers in `act` when timers update React state?",
        "options": [
          "It turns scheduled timer callbacks into synchronous DOM queries for the component.",
          "It resets the fake clock to its starting value after running scheduled callbacks.",
          "It lets React finish processing the triggered state updates before the next assertions.",
          "It extends the timer deadlines so asynchronous assertions have more time to finish."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-philosophy-l2-s3-q01",
      "topicId": "rtl-philosophy",
      "set": 3,
      "environment": "node",
      "code": "import { render } from '@testing-library/react';\nfunction LibraryNotice({ revised = false }) {\n  return revised ? <section><strong>Juniper library open</strong></section>\n    : <p>Juniper library open</p>;\n}\ntest('notice survives a markup refactor', () => {\n  const { rerender } = render(<LibraryNotice />);\n  expect(document.body).toHaveTextContent('Juniper library open');\n  rerender(<LibraryNotice revised />);\n  expect(document.body).toHaveTextContent('Juniper library open');\n});\ntest('a paragraph is still present', () => {\n  render(<LibraryNotice revised />);\n  expect(document.body.querySelector('p')).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Which limitation matters when deciding whether to add a browser test for `LibraryNotice`?",
        "options": [
          "The simulated DOM records pixel positions using a browser layout engine.",
          "The simulated DOM provides no document tree for ordinary text assertions.",
          "The simulated DOM supports DOM APIs without implementing browser layouts.",
          "The simulated DOM converts React components into stored screenshot images."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `document.body` is used and why the markup refactor produces this summary.",
        "keyPoints": [
          "jsdom supplies `document.body` without a real browser layout.",
          "`rerender` replaces the markup while preserving the displayed wording.",
          "The text assertions pass for the paragraph and section variants.",
          "The second test fails because the revised markup contains no `p`."
        ],
        "modelAnswer": "jsdom supplies a simulated document, so the tests can read `document.body`. The first test renders `LibraryNotice` and then uses `rerender` to switch its markup. The wording stays the same, so its text assertions pass. The second test requests a `p`, but the revised component renders a section, so that test fails."
      }
    },
    {
      "id": "rtl-render-screen-l2-s3-q02",
      "topicId": "rtl-render-screen",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction TicketDesk() { return <h1>Orchid tickets</h1>; }\ntest('closing the desk removes its sign', () => {\n  const { unmount } = render(<TicketDesk />);\n  expect(screen.getByText('Orchid tickets')).toBeInTheDocument();\n  unmount();\n  expect(screen.queryByText('Orchid tickets')).toBeNull();\n});\ntest('a desk can be left mounted', () => {\n  render(<TicketDesk />);\n  expect(screen.getAllByText('Orchid tickets')).toHaveLength(1);\n});\ntest('the next desk starts in an empty document', () => {\n  expect(screen.queryByText('Orchid tickets')).toBeNull();\n  render(<TicketDesk />);\n  expect(screen.getAllByText('Orchid tickets')).toHaveLength(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 3 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "What does `screen` provide when these tests query the rendered desk?",
        "options": [
          "It exposes DOM queries bound to `document.body`.",
          "It provides queries bound to a detached fragment.",
          "It provides queries bound to the component instance.",
          "It provides queries bound to the latest snapshot."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-queries-l2-s3-q03",
      "topicId": "rtl-queries",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction BakeryOrder() {\n  return <><label htmlFor=\"loaves\">Loaf count</label>\n    <input id=\"loaves\" defaultValue=\"3\" /><p>Sourdough reserved</p></>;\n}\ntest('the field and the full message', () => {\n  render(<BakeryOrder />);\n  expect(screen.getByLabelText('Loaf count')).toHaveValue('3');\n  expect(screen.getByText('Sourdough reserved')).toBeInTheDocument();\n});\ntest('short string versus pattern', () => {\n  render(<BakeryOrder />);\n  expect(screen.getByText(/Sourdough/)).toBeInTheDocument();\n  expect(screen.getByText('Sourdough')).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Which markup change would preserve the accessible label for the bakery input?",
        "options": [
          "Replace the label with a paragraph positioned beside the input.",
          "Replace the label with a title placed on the surrounding section.",
          "Replace the label with a placeholder placed inside the input.",
          "Replace the label with a wrapping label containing that input."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-user-event-l2-s3-q04",
      "topicId": "rtl-user-event",
      "set": 3,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction ParcelForm() {\n  const [recipient, setRecipient] = useState('');\n  return <><input aria-label=\"Recipient\" value={recipient}\n    onChange={e => setRecipient(e.target.value)} />\n    <input aria-label=\"Locker\" /><p>To: {recipient || 'unset'}</p></>;\n}\ntest('tab moves through the parcel fields', async () => {\n  const user = userEvent.setup();\n  render(<ParcelForm />);\n  await user.tab();\n  expect(screen.getByRole('textbox', { name: 'Recipient' })).toHaveFocus();\n  await user.tab();\n  expect(screen.getByRole('textbox', { name: 'Locker' })).toHaveFocus();\n});\ntest('typing without waiting leaves an early check', async () => {\n  const user = userEvent.setup();\n  render(<ParcelForm />);\n  const typing = user.type(screen.getByLabelText('Recipient'), 'Mira');\n  try {\n    expect(screen.getByText('To: Mira')).toBeInTheDocument();\n  } finally {\n    await typing;\n  }\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Why is `userEvent` suitable for exercising the parcel form as a user would?",
        "options": [
          "It updates component state through direct calls to React state setters.",
          "It models interaction sequences such as focus, keyboard, and input events.",
          "It replaces browser events with calls to component lifecycle methods.",
          "It checks rendered markup by comparing it with a stored event snapshot."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-forms-l2-s3-q05",
      "topicId": "rtl-forms",
      "set": 3,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction CampsiteBooking() {\n  const [map, setMap] = useState(true);\n  const [pitch, setPitch] = useState('Pine');\n  return <><label><input type=\"checkbox\" checked={map}\n    onChange={e => setMap(e.target.checked)} />Trail map</label>\n    {['Pine', 'Cedar'].map(name => <label key={name}>\n      <input type=\"radio\" name=\"pitch\" checked={pitch === name}\n        onChange={() => setPitch(name)} />{name}</label>)}</>;\n}\ntest('changing the pitch does not recheck the map', async () => {\n  const user = userEvent.setup();\n  render(<CampsiteBooking />);\n  const map = screen.getByRole('checkbox', { name: 'Trail map' });\n  await user.click(map);\n  await user.click(screen.getByRole('radio', { name: 'Cedar' }));\n  expect(map).not.toBeChecked();\n  expect(screen.getByRole('radio', { name: 'Cedar' })).toBeChecked();\n  expect(screen.getByRole('radio', { name: 'Pine' })).not.toBeChecked();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does `getByRole` use for the `name` filter on a campsite choice?",
        "options": [
          "It matches the accessible name computed from labels and related markup.",
          "It matches the form submission name assigned by the input attribute.",
          "It matches the React state variable used by the input change handler.",
          "It matches the component function name declared around the input markup."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-jest-dom-l2-s3-q06",
      "topicId": "rtl-jest-dom",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction ObservatoryPanel() {\n  return <><p role=\"status\">Dome ready for twilight</p>\n    <button disabled>Calibrate lens</button><button>Open shutter</button></>;\n}\ntest('a partial status and the first focusable control', async () => {\n  const user = userEvent.setup();\n  render(<ObservatoryPanel />);\n  expect(screen.getByRole('status')).toHaveTextContent('ready');\n  await user.tab();\n  expect(screen.getByRole('button', { name: 'Open shutter' })).toHaveFocus();\n});\ntest('exact status expression', () => {\n  render(<ObservatoryPanel />);\n  expect(screen.getByRole('status')).toHaveTextContent(/^ready$/);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does `toBeInTheDocument` mean when checking an observatory control?",
        "options": [
          "It checks that the element occupies a visible rectangle on the page.",
          "It checks that the element can receive keyboard focus from the page.",
          "It checks that the element permits a user interaction on the page.",
          "It checks that the element belongs to the current document tree."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the status assertions and `user.tab` lead to the test summary.",
        "keyPoints": [
          "`toHaveTextContent` with the string `ready` accepts a substring.",
          "`user.tab` skips the disabled button.",
          "The enabled `Open shutter` button receives focus.",
          "The anchored expression `/^ready$/` rejects the longer status text."
        ],
        "modelAnswer": "The first test renders `ObservatoryPanel` and checks the status with `toHaveTextContent`. Its string argument accepts the word `ready` within the longer message. After `user.tab`, the disabled button is skipped and `Open shutter` has focus. The second test fails because `/^ready$/` requires the whole status text to be exactly that word."
      }
    },
    {
      "id": "rtl-async-l2-s3-q07",
      "topicId": "rtl-async",
      "set": 3,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction MuseumReceipt() {\n  const [ready, setReady] = useState(false);\n  useEffect(() => {\n    const timer = setTimeout(() => setReady(true), 10);\n    return () => clearTimeout(timer);\n  }, []);\n  return <p>{ready ? 'Gallery receipt issued' : 'Issuing receipt'}</p>;\n}\ntest('checking before the receipt arrives', async () => {\n  render(<MuseumReceipt />);\n  try {\n    expect(screen.queryByText('Gallery receipt issued')).toBeInTheDocument();\n  } finally {\n    await screen.findByText('Gallery receipt issued');\n  }\n});\ntest('a completed receipt has no rejection', async () => {\n  render(<MuseumReceipt />);\n  await screen.findByText('Gallery receipt issued');\n  expect(screen.queryByText('Receipt rejected')).toBeNull();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "How should a callback passed to `waitFor` communicate that a condition is still unmet?",
        "options": [
          "Return a falsy value so the callback is scheduled for another attempt.",
          "Return a pending element so the callback is scheduled for another attempt.",
          "Throw an assertion error so the callback can run on a subsequent attempt.",
          "Return a status string so the callback is scheduled for another attempt."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-mock-api-l2-s3-q08",
      "topicId": "rtl-mock-api",
      "set": 3,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport { jest } from '@jest/globals';\nconst harborApi = { get: async () => ({ berth: 'West quay' }) };\nfunction HarborBoard() {\n  const [berth, setBerth] = useState(null);\n  useEffect(() => { harborApi.get('/api/berths/8').then(x => setBerth(x.berth)); }, []);\n  return berth ? <h2>{berth}</h2> : <p>Checking harbor</p>;\n}\ntest('a substituted berth uses the requested URL', async () => {\n  jest.spyOn(harborApi, 'get').mockResolvedValue({ berth: 'East pier' });\n  render(<HarborBoard />);\n  await screen.findByRole('heading');\n  expect(harborApi.get).toHaveBeenCalledWith('/api/berths/8');\n  expect(screen.getByRole('heading')).toHaveTextContent('East pier');\n});\ntest('the original berth is expected next', async () => {\n  render(<HarborBoard />);\n  const heading = await screen.findByRole('heading');\n  expect(heading).toHaveTextContent('West quay');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does `mockResolvedValue` configure for the asynchronous harbor service?",
        "options": [
          "It makes the mock return a promise rejected with the supplied value.",
          "It makes the mock return a promise fulfilled with the supplied value.",
          "It makes the mock return a callback invoked with the supplied value.",
          "It makes the mock return an iterator yielding the supplied value."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-props-callbacks-l2-s3-q09",
      "topicId": "rtl-props-callbacks",
      "set": 3,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nimport { jest } from '@jest/globals';\nfunction FloristNote({ value, onEdit }) {\n  return <label>Bouquet note<input value={value}\n    onChange={e => onEdit({ message: e.target.value, gift: true })} /></label>;\n}\nfunction FloristParent({ record }) {\n  const [note, setNote] = useState('');\n  return <FloristNote value={note} onEdit={entry => {\n    record(entry); setNote(entry.message);\n  }} />;\n}\ntest('a controlled note and structured callback', async () => {\n  const user = userEvent.setup();\n  const record = jest.fn();\n  render(<FloristParent record={record} />);\n  await user.type(screen.getByLabelText('Bouquet note'), 'Joy');\n  expect(screen.getByLabelText('Bouquet note')).toHaveValue('Joy');\n  expect(record).toHaveBeenLastCalledWith({ message: 'Joy', gift: true });\n  expect(record).toHaveBeenCalledTimes(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "What responsibility does the `value` prop give the parent of a controlled input?",
        "options": [
          "The parent supplies a starting value that subsequent edits store in the DOM.",
          "The parent supplies a callback whose return value becomes the displayed value.",
          "The parent supplies an input reference that stores the displayed value externally.",
          "The parent supplies the displayed value through React state and updates it."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-lists-conditional-l2-s3-q10",
      "topicId": "rtl-lists-conditional",
      "set": 3,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction WorkshopQueue() {\n  const [tools, setTools] = useState(['Lathe']);\n  return <><button onClick={() => setTools([...tools, 'Lathe'])}>Queue tool</button>\n    <ul>{tools.map((tool, index) => <li key={index}>{tool}</li>)}</ul></>;\n}\ntest('duplicate tool labels need a plural query', async () => {\n  const user = userEvent.setup();\n  render(<WorkshopQueue />);\n  expect(screen.getAllByRole('listitem')).toHaveLength(1);\n  await user.click(screen.getByRole('button', { name: 'Queue tool' }));\n  expect(screen.getAllByRole('listitem')).toHaveLength(2);\n  expect(() => screen.getByText('Lathe')).toThrow();\n  expect(screen.getAllByText('Lathe')).toHaveLength(2);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why are stable item identifiers preferable to array indexes as React list keys?",
        "options": [
          "They preserve item identity during reordering.",
          "They preserve item ordering during dynamic sorting.",
          "They preserve item counts during refiltering.",
          "They preserve item text during language translation."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-router-context-l2-s3-q11",
      "topicId": "rtl-router-context",
      "set": 3,
      "environment": "node",
      "code": "import { createContext, useContext } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport { MemoryRouter, Routes, Route, useParams } from 'react-router';\nconst StudioContext = createContext('Guest');\nfunction StudioBooking() {\n  const { bookingId } = useParams();\n  const studio = useContext(StudioContext);\n  return <h1>{studio}: booking {bookingId}</h1>;\n}\nfunction renderStudio(path) {\n  return render(<StudioContext.Provider value=\"Indigo\">\n    <MemoryRouter initialEntries={[path]}><Routes>\n      <Route path=\"/bookings/:bookingId\" element={<StudioBooking />} />\n    </Routes></MemoryRouter>\n  </StudioContext.Provider>);\n}\ntest('route and studio providers supply the booking', () => {\n  const { rerender } = renderStudio('/bookings/42');\n  expect(screen.getByRole('heading')).toHaveTextContent('Indigo: booking 42');\n  rerender(<StudioContext.Provider value=\"Indigo\">\n    <MemoryRouter initialEntries={['/bookings/99']}><Routes>\n      <Route path=\"/bookings/:bookingId\" element={<StudioBooking />} />\n    </Routes></MemoryRouter>\n  </StudioContext.Provider>);\n  expect(screen.getByRole('heading')).toHaveTextContent('Indigo: booking 42');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What is a benefit of a custom render helper such as `renderStudio`?",
        "options": [
          "It replaces context consumption with direct assignments to component props.",
          "It converts provider values into mock implementations of React hooks.",
          "It centralizes provider setup and exposes standard rendering utility functions.",
          "It stores rendered component state for reuse across independent Jest test files."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `renderStudio`, `useParams`, and `rerender` produce the observed result.",
        "keyPoints": [
          "`renderStudio` wraps the component in a context provider and router.",
          "`useParams` reads `bookingId` as the string `42` from the matched path.",
          "`MemoryRouter` uses `initialEntries` to initialize its history on mount.",
          "`rerender` preserves that router instance, so new initial entries do not navigate."
        ],
        "modelAnswer": "`renderStudio` supplies the studio context and a memory router before rendering `StudioBooking`. The matched path gives `useParams` the string `42`, so the first heading assertion passes. The later `rerender` preserves the existing `MemoryRouter` instance because its type and position stay the same. Changing `initialEntries` does not navigate that existing router, so the heading still contains booking `42` and the test passes."
      }
    },
    {
      "id": "rtl-what-to-test-l2-s3-q12",
      "topicId": "rtl-what-to-test",
      "set": 3,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction DonationCounter() {\n  const [crates, setCrates] = useState(4);\n  return <><p>Crates: {crates}</p>\n    <button onClick={() => setCrates(crates + 2)}>Donate pair</button></>;\n}\ntest('a donation changes the public count', async () => {\n  const user = userEvent.setup();\n  render(<DonationCounter />);\n  await user.click(screen.getByRole('button', { name: 'Donate pair' }));\n  expect(screen.getByText('Crates: 5')).toBeInTheDocument();\n});\ntest('the query result contains the requested text', () => {\n  render(<DonationCounter />);\n  const button = screen.getByText('Donate pair');\n  expect(button.textContent).toBe('Donate pair');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Which additional assertion would best express a user-facing donation requirement?",
        "options": [
          "Assert that React returns a function from the imported state hook.",
          "Assert that the rendered button uses a JavaScript function as its handler.",
          "Assert that the query utility returns an object with a text property.",
          "Assert that a confirmation appears when the donor submits a donation."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-accessibility-l2-s3-q13",
      "topicId": "rtl-accessibility",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction AudioGuide() {\n  return <><a href=\"#chapters\">Browse chapters</a>\n    <button aria-label=\"Play narration\"><span aria-hidden=\"true\">▶</span></button>\n    <button tabIndex={-1}>Guide settings</button></>;\n}\ntest('named controls follow the keyboard route', async () => {\n  const user = userEvent.setup();\n  render(<AudioGuide />);\n  const play = screen.getByRole('button', { name: 'Play narration' });\n  expect(play).toHaveAccessibleName('Play narration');\n  await user.tab();\n  expect(screen.getByRole('link', { name: 'Browse chapters' })).toHaveFocus();\n  await user.tab();\n  expect(play).toHaveFocus();\n  await user.tab();\n  expect(screen.getByRole('button', { name: 'Guide settings' })).toHaveFocus();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does `aria-hidden=\"true\"` on the play icon communicate to assistive technology?",
        "options": [
          "The icon supplies a fallback label for its nearest interactive ancestor.",
          "The icon is excluded from the accessibility tree exposed to assistive technology.",
          "The icon prevents pointer events from reaching its nearest interactive ancestor.",
          "The icon is visually removed from the layout presented by the browser."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-hooks-l2-s3-q14",
      "topicId": "rtl-hooks",
      "set": 3,
      "environment": "node",
      "code": "import { createContext, useContext, useState } from 'react';\nimport { renderHook, act } from '@testing-library/react';\nconst RinkContext = createContext(0);\nfunction RinkProvider({ children }) {\n  return <RinkContext.Provider value={6}>{children}</RinkContext.Provider>;\n}\nfunction useRinkSeats() {\n  const start = useContext(RinkContext);\n  const [seats, setSeats] = useState(start);\n  return { seats, reserve: () => setSeats(n => n - 1) };\n}\ntest('reading a hook result before reserving', () => {\n  const { result } = renderHook(() => useRinkSeats(), { wrapper: RinkProvider });\n  const before = result.current;\n  act(() => result.current.reserve());\n  expect(result.current.seats).toBe(5);\n  expect(before.seats).toBe(5);\n});\ntest('a new hook render receives the provider value', () => {\n  const { result } = renderHook(() => useRinkSeats(), { wrapper: RinkProvider });\n  expect(result.current.seats).toBe(6);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is the purpose of `act` when a test directly triggers a React state update?",
        "options": [
          "It processes React updates before assertions.",
          "It restores imported React mocks before assertions.",
          "It remounts React roots before verification.",
          "It freezes returned React values before assertions."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-debugging-l2-s3-q15",
      "topicId": "rtl-debugging",
      "set": 3,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction FerryManifest() {\n  const [ready, setReady] = useState(false);\n  useEffect(() => {\n    const timer = setTimeout(() => setReady(true), 10);\n    return () => clearTimeout(timer);\n  }, []);\n  return <><p>Cabin cancellation unavailable</p>\n    <p>{ready ? 'Manifest ready' : 'Building manifest'}</p></>;\n}\ntest('the manifest appears after preparation', async () => {\n  render(<FerryManifest />);\n  expect(screen.queryByText('Manifest ready')).toBeNull();\n  expect(await screen.findByText('Manifest ready')).toBeInTheDocument();\n});\ntest('claiming cabin cancellation is available', async () => {\n  render(<FerryManifest />);\n  await screen.findByText('Manifest ready');\n  expect(screen.getByText(/available/)).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Which debugging step helps inspect what the manifest test actually rendered?",
        "options": [
          "Call `screen.debug` to display the DOM currently visible to the queries.",
          "Call `screen.debug` to advance the pending effects until the DOM is settled.",
          "Call `screen.debug` to repair inaccessible names found in the current DOM.",
          "Call `screen.debug` to compare the current DOM against a stored snapshot."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-snapshots-mistakes-l2-s3-q16",
      "topicId": "rtl-snapshots-mistakes",
      "set": 3,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nlet storedJars = 0;\nfunction PreserveShelf() {\n  const [jars, setJars] = useState(storedJars);\n  return <><button data-testid=\"jar-add\" onClick={() => {\n    storedJars += 1; setJars(storedJars);\n  }}>Store jar</button><p>Jars: {jars}</p></>;\n}\ntest('store a jar through a test identifier', async () => {\n  const user = userEvent.setup();\n  render(<PreserveShelf />);\n  await user.click(screen.getByTestId('jar-add'));\n  expect(screen.getByText('Jars: 1')).toBeInTheDocument();\n});\ntest('a new shelf is assumed empty', () => {\n  render(<PreserveShelf />);\n  expect(screen.getByText('Jars: 0')).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Why prefer a role-and-name query over `getByTestId` for the shelf button?",
        "options": [
          "It identifies the control using the variable holding its internal state.",
          "It identifies the control using the position assigned by its parent list.",
          "It identifies the control using its exposed semantics and accessible name.",
          "It identifies the control using the function registered as its click handler."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why `getByTestId` works here and why the second test fails despite DOM cleanup.",
        "keyPoints": [
          "`getByTestId` locates the button through its `data-testid` attribute.",
          "The first click updates local state and the module variable `storedJars`.",
          "DOM cleanup unmounts the component but does not reset `storedJars`.",
          "The second component initializes its state to one, so `Jars: 0` is absent."
        ],
        "modelAnswer": "The first test finds the button through its `data-testid` and clicks it. That handler updates `storedJars` and the component state to one, so the first test passes. DOM cleanup removes the rendered shelf, but the module variable retains its value. The second render initializes from `storedJars`, so its request for `Jars: 0` fails."
      }
    },
    {
      "id": "rtl-queries-l2-s3-q17",
      "topicId": "rtl-queries",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction ArchiveSearch() {\n  return <><label htmlFor=\"archive-code\">Archive code</label>\n    <input id=\"archive-code\" defaultValue=\"A17\" />\n    <label htmlFor=\"archive-copy\">Archive code copy</label>\n    <input id=\"archive-copy\" defaultValue=\"B28\" />\n    <p>Map room</p><p>Map room annex</p></>;\n}\ntest('exact strings select the shorter label and text', () => {\n  render(<ArchiveSearch />);\n  expect(screen.getByLabelText('Archive code')).toHaveValue('A17');\n  expect(screen.getByText('Map room')).toHaveTextContent(/^Map room$/);\n});\ntest('an unanchored pattern has more than one candidate', () => {\n  render(<ArchiveSearch />);\n  expect(screen.getByLabelText(/^Archive code$/)).toHaveValue('A17');\n  expect(screen.getByText(/Map room/)).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does the `selector` option of `getByLabelText` help specify?",
        "options": [
          "It restricts label lookup to a named React provider enclosing the control.",
          "It restricts matching controls to elements satisfying a supplied CSS selector.",
          "It restricts label lookup to a serialized snapshot containing the control.",
          "It restricts matching controls to elements sharing a supplied form value."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-async-l2-s3-q18",
      "topicId": "rtl-async",
      "set": 3,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen, act } from '@testing-library/react';\nimport { jest, afterEach } from '@jest/globals';\nfunction SeedDispatch() {\n  const [phase, setPhase] = useState('Packing seed trays');\n  useEffect(() => {\n    const timer = setTimeout(() => setPhase('Seed trays dispatched'), 15);\n    return () => clearTimeout(timer);\n  }, []);\n  return <p>{phase}</p>;\n}\nafterEach(() => jest.useRealTimers());\ntest('absence is checked after the dispatch finishes', async () => {\n  jest.useFakeTimers();\n  render(<SeedDispatch />);\n  await act(async () => { await jest.advanceTimersByTimeAsync(15); });\n  expect(screen.getByText('Seed trays dispatched')).toBeInTheDocument();\n  expect(screen.queryByText('Seed trays lost')).toBeNull();\n});\ntest('an early dispatch assertion is not rescued by later completion', async () => {\n  jest.useFakeTimers();\n  render(<SeedDispatch />);\n  try {\n    expect(screen.queryByText('Seed trays dispatched')).toBeInTheDocument();\n  } finally {\n    await act(async () => { await jest.advanceTimersByTimeAsync(15); });\n  }\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Why advance fake timers inside `act` when their callbacks update React state?",
        "options": [
          "It converts simulated clock ticks into elapsed wall-clock time during testing.",
          "It replaces scheduled state setters with synchronous mock functions during testing.",
          "It restores the native browser timer implementation after clock advancement.",
          "It lets React process updates triggered by timer callbacks before assertions."
        ],
        "correct": 3
      }
    }
  ],
};
