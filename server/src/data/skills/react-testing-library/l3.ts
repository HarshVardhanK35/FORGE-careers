// React Testing Library, level 3 (production level): 3 sets of 15 questions.
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const REACT_TESTING_LIBRARY_LEVEL_3: QuestionBank = {
  skillId: "react-testing-library",
  level: 3,
  questions: [
    {
      "id": "rtl-philosophy-l3-s1-q01",
      "topicId": "rtl-philosophy",
      "set": 1,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction TicketDesk() {\n  const [issued, setIssued] = useState(0);\n  return <section><button onClick={() => setIssued(n => n + 1)}>Issue ticket</button>\n    <output aria-label=\"Tickets issued\">{issued}</output></section>;\n}\ntest('issuing a ticket updates the desk total', async () => {\n  render(<TicketDesk />);\n  await userEvent.setup().click(screen.getByRole('button', { name: 'Issue ticket' }));\n  expect(screen.getByLabelText('Tickets issued')).toHaveTextContent('1');\n});\ntest('issuing a ticket updates the desk total through a probe', () => {\n  render(<TicketDesk />);\n  const probe = document.createElement('output');\n  probe.textContent = '1';\n  document.body.appendChild(probe);\n  expect(probe).toHaveTextContent('1');\n  probe.remove();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "The second test is proposed as a regression check for the desk. Which review comment best improves its value?",
        "options": [
          "Keep the probe, but use a snapshot so the generated markup becomes the agreed regression contract.",
          "Keep the probe, but move its creation into setup so the fixture resembles shared application state.",
          "Exercise `TicketDesk` and assert its visible output so a broken issue action can be detected.",
          "Render the probe through a wrapper so React manages the expected value during the regression check."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-render-screen-l3-s1-q02",
      "topicId": "rtl-render-screen",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen, within } from '@testing-library/react';\nfunction DispatchBoard({ depot }) {\n  return <section aria-label={depot}><h2>Ready to dispatch</h2></section>;\n}\ntest('closing one depot leaves the other board available', () => {\n  const north = render(<DispatchBoard depot=\"North depot\" />);\n  render(<DispatchBoard depot=\"South depot\" />);\n  expect(screen.getAllByRole('heading')).toHaveLength(2);\n  north.unmount();\n  expect(screen.queryByRole('region', { name: 'North depot' })).toBeNull();\n  const south = screen.getByRole('region', { name: 'South depot' });\n  expect(within(south).getByRole('heading')).toHaveTextContent('Ready to dispatch');\n});\ntest('a render result query isolates its depot', () => {\n  const west = render(<DispatchBoard depot=\"West depot\" />);\n  render(<DispatchBoard depot=\"East depot\" />);\n  expect(west.getByRole('heading')).toHaveTextContent('Ready to dispatch');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A new dispatch overlay will render into a portal attached to the page body. Which statement best describes the default portal integration?",
        "options": [
          "A portal keeps its React context even though its DOM is placed outside the parent container.",
          "A portal copies its context from the receiving DOM node that contains the newly rendered overlay content.",
          "A portal needs another React root to deliver context values to its rendered overlay content.",
          "A portal converts provider values to attributes so the receiving DOM node can supply context."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-queries-l3-s1-q03",
      "topicId": "rtl-queries",
      "set": 1,
      "environment": "node",
      "code": "import { render, screen, within } from '@testing-library/react';\nfunction LibraryRenewals() {\n  return <main><section aria-label=\"Adult loans\"><label htmlFor=\"adult\">Card number</label>\n    <input id=\"adult\" defaultValue=\"Alder-42\" /></section>\n    <section aria-label=\"Junior loans\"><label htmlFor=\"junior\">Card number</label>\n    <input id=\"junior\" defaultValue=\"Birch-17\" /></section></main>;\n}\ntest('adult card is prefilled using the first matching label', () => {\n  render(<LibraryRenewals />);\n  expect(screen.getAllByLabelText('Card number')[0]).toHaveValue('Alder-42');\n});\ntest('junior card is prefilled within its panel', () => {\n  render(<LibraryRenewals />);\n  const panel = screen.getByRole('region', { name: 'Junior loans' });\n  expect(within(panel).getByLabelText('Card number')).toHaveValue('Birch-17');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "The panels may swap display order. Which revision best addresses the review flaw in the adult-card test?",
        "options": [
          "Use `querySelector` with the first input selector to keep the selection when the sections are rearranged.",
          "Use a whole-page snapshot to infer the adult card value from the serialized ordering of the sections.",
          "Use `getAllByRole` with the first textbox index to select the adult input after the sections are rearranged.",
          "Use `within` on the adult region to express which panel owns the expected card value, whatever the order."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the library tests do, why this summary occurs, and where the review risk lies.",
        "keyPoints": [
          "`LibraryRenewals` renders two inputs with the same label.",
          "`getAllByLabelText` returns inputs in DOM order.",
          "`within` scopes the junior lookup to its region.",
          "Both tests pass; the adult lookup depends on panel order."
        ],
        "modelAnswer": "`LibraryRenewals` renders the adult panel before the junior panel. The adult test takes the first labelled input, whose current value matches its assertion. The junior test finds its named region and checks the input inside it, so it also passes. Reordering the panels could break the adult test without changing the adult value."
      }
    },
    {
      "id": "rtl-user-event-l3-s1-q04",
      "topicId": "rtl-user-event",
      "set": 1,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction BakeryPickup() {\n  const [slot, setSlot] = useState('morning');\n  return <form><label>Pickup window<select value={slot} onChange={e => setSlot(e.target.value)}>\n    <option value=\"morning\">Before noon</option><option value=\"evening\">After work</option>\n  </select></label><button type=\"button\" disabled={slot !== 'evening'}>Reserve brioche</button></form>;\n}\ntest('keyboard focus can reach an enabled reservation', async () => {\n  render(<BakeryPickup />);\n  const user = userEvent.setup();\n  await user.tab();\n  expect(screen.getByRole('combobox')).toHaveFocus();\n  await user.selectOptions(screen.getByRole('combobox'), 'evening');\n  await user.tab();\n  expect(screen.getByRole('button', { name: 'Reserve brioche' })).toHaveFocus();\n  expect(screen.getByRole('combobox')).toHaveValue('evening');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "The bakery also needs confidence that its custom calendar supports keyboard navigation and visible focus in Chrome. Which test choice best meets that need?",
        "options": [
          "Add a DOM snapshot of the calendar because its markup captures browser focus rendering and keyboard movement.",
          "Add a browser interaction test because browser focus behavior and visible styling need a rendering engine.",
          "Add a handler spy for the calendar because its call count establishes focus rendering and keyboard movement.",
          "Add a jsdom style assertion because computed styles establish browser focus rendering and keyboard movement."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-forms-l3-s1-q05",
      "topicId": "rtl-forms",
      "set": 1,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction FreightConsent({ onBook }) {\n  const [agreed, setAgreed] = useState(false);\n  return <form onSubmit={e => { e.preventDefault(); onBook({ agreed }); }}>\n    <label><input type=\"checkbox\" checked={agreed}\n      onChange={e => setAgreed(Boolean(e.target.value))} />Accept freight terms</label>\n    <button disabled={!agreed}>Book pallet</button></form>;\n}\ntest('revoking consent blocks a freight booking', async () => {\n  render(<FreightConsent onBook={() => {}} />);\n  const user = userEvent.setup();\n  const consent = screen.getByRole('checkbox');\n  await user.click(consent);\n  expect(consent).toBeChecked();\n  await user.click(consent);\n  expect(screen.getByRole('button', { name: 'Book pallet' })).toBeDisabled();\n});\ntest('booking forwards accepted consent', async () => {\n  const booked = jest.fn();\n  render(<FreightConsent onBook={booked} />);\n  const user = userEvent.setup();\n  await user.click(screen.getByRole('checkbox'));\n  await user.click(screen.getByRole('button', { name: 'Book pallet' }));\n  expect(booked).toHaveBeenCalledWith({ agreed: true });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Another review asks whether the callback assertion proves that bookings are persisted. Which interpretation is justified?",
        "options": [
          "The assertion checks browser form serialization, so it proves the submitted payload reaches persistent storage.",
          "The assertion checks transport delivery, so it proves the submitted payload reaches the booking service.",
          "The assertion checks React state persistence, so it proves the booking survives a later page navigation.",
          "The assertion checks a callback boundary, so persistence needs coverage where the real storage path is exercised."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-jest-dom-l3-s1-q06",
      "topicId": "rtl-jest-dom",
      "set": 1,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction PermitReceipt() {\n  const [ready, setReady] = useState(false);\n  return <article><button onClick={() => setReady(true)}>Generate permit</button>\n    <p role=\"status\">{ready ? 'Permit ready: R-63' : 'Draft permit'}</p>\n    {ready && <a href=\"/permits/R-63?download=1\">Download permit</a>}</article>;\n}\ntest('receipt exposes the permit code and relative download target', async () => {\n  render(<PermitReceipt />);\n  await userEvent.setup().click(screen.getByRole('button'));\n  expect(screen.getByRole('status')).toHaveTextContent('ready');\n  expect(screen.getByRole('link')).toHaveAttribute('href', '/permits/R-63?download=1');\n});\ntest('receipt status is precisely the short success label', async () => {\n  render(<PermitReceipt />);\n  await userEvent.setup().click(screen.getByRole('button'));\n  expect(screen.getByRole('status')).toHaveTextContent(/^Permit ready$/);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "The download link may later be visually hidden with CSS while it is being prepared. Which assertion best checks visibility rather than DOM membership?",
        "options": [
          "Use `toHaveAttribute` to infer the current visibility from the link destination and its stored query parameters.",
          "Use `toBeInTheDocument` to check the supported visibility conditions on the link and its ancestors.",
          "Use `toBeVisible` to check the supported CSS visibility conditions on the link and its ancestors.",
          "Use `toHaveAccessibleName` to infer current visibility from the link text and its labelling attributes."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the permit clicks, text matchers and link assertion produce this summary.",
        "keyPoints": [
          "Awaited clicks update `PermitReceipt`.",
          "`toHaveTextContent` with a string accepts a substring.",
          "The raw `href` attribute matches the relative target.",
          "The anchored regular expression excludes the code suffix."
        ],
        "modelAnswer": "The awaited clicks switch each rendered receipt to its ready state. The first test accepts the substring in the status and the relative value stored in the link attribute. The second test requires the entire status to end after the short success label. Its actual text includes the permit code, so that test fails while the first passes."
      }
    },
    {
      "id": "rtl-async-l3-s1-q07",
      "topicId": "rtl-async",
      "set": 1,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { act, render, screen } from '@testing-library/react';\nfunction GalleryQuota({ loadQuota }) {\n  const [quota, setQuota] = useState(null);\n  useEffect(() => { let active = true;\n    loadQuota().then(value => { if (active) setQuota(value); });\n    return () => { active = false; };\n  }, [loadQuota]);\n  return <p role=\"status\">{quota === null ? 'Loading gallery quota' : quota + ' frames available'}</p>;\n}\ntest('a successful request displays available frames', async () => {\n  let finish;\n  const pending = new Promise(resolve => { finish = resolve; });\n  render(<GalleryQuota loadQuota={() => pending} />);\n  try {\n    expect(screen.getByRole('status')).toHaveTextContent('8 frames available');\n  } finally {\n    await act(async () => { finish(8); await pending; });\n  }\n});\ntest('a completed request displays available frames', async () => {\n  render(<GalleryQuota loadQuota={() => Promise.resolve(8)} />);\n  expect(await screen.findByText('8 frames available')).toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A proposed rewrite puts a refresh click inside a `waitFor` callback. Which review comment identifies a separate reliability risk?",
        "options": [
          "The callback may run repeatedly, so refresh should happen before the retried DOM observation is started.",
          "The callback changes the query scope, so refresh should be targeted through a saved container reference.",
          "The callback suppresses rejected requests, so refresh should be moved into the promise rejection handler.",
          "The callback creates a separate component root, so refresh should be moved into a shared provider wrapper."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-mock-api-l3-s1-q08",
      "topicId": "rtl-mock-api",
      "set": 1,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction VineyardStock({ request }) {\n  const [bottles, setBottles] = useState(null);\n  useEffect(() => { let live = true;\n    request('/api/cellar?lot=cedar').then(result => { if (live) setBottles(result.bottles); });\n    return () => { live = false; };\n  }, [request]);\n  return <p role=\"status\">{bottles === null ? 'Checking cellar' : bottles + ' bottles in cellar'}</p>;\n}\ntest('cellar stock is requested and rendered', async () => {\n  const request = jest.fn().mockResolvedValue({ bottles: 24 });\n  render(<VineyardStock request={request} />);\n  expect(await screen.findByText('24 bottles in cellar')).toBeInTheDocument();\n  expect(request).toHaveBeenCalledWith('/api/cellar?lot=cedar');\n  expect(request).toHaveBeenCalledTimes(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "The team now wants to verify that the production request adapter rejects a malformed stock response. Which additional test best covers that need?",
        "options": [
          "Keep the injected mock returning valid stock and assert that the component contains the expected status.",
          "Run the real adapter against a stubbed transport response and assert its expected malformed-response behavior.",
          "Mock the adapter rejection in the component test and infer that its response parser rejected the payload.",
          "Snapshot the stock component with a valid fixture and infer that the adapter validates incoming payloads."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-props-callbacks-l3-s1-q09",
      "topicId": "rtl-props-callbacks",
      "set": 1,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction MarinaAlias({ value, onChange }) {\n  return <label>Berth alias<input value={value} onChange={e => onChange(e.target.value)} /></label>;\n}\nfunction BerthEditor() {\n  const [alias, setAlias] = useState('Pier');\n  return <MarinaAlias value={alias} onChange={setAlias} />;\n}\ntest('a callback spy lets the controlled alias retain new text', async () => {\n  const changed = jest.fn();\n  render(<MarinaAlias value=\"Pier\" onChange={changed} />);\n  await userEvent.setup().type(screen.getByRole('textbox'), 'X');\n  expect(changed).toHaveBeenLastCalledWith('PierX');\n  expect(screen.getByRole('textbox')).toHaveValue('PierX');\n});\ntest('the editor retains an updated alias', async () => {\n  render(<BerthEditor />);\n  await userEvent.setup().type(screen.getByLabelText('Berth alias'), 'X');\n  expect(screen.getByRole('textbox')).toHaveValue('PierX');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A separate requirement changes the initial berth when navigation selects another record. Which contract fits that requirement?",
        "options": [
          "Use `defaultValue` for the selected record because subsequent defaults synchronize the displayed input value directly.",
          "Use a callback spy for the selected record because recorded changes synchronize the displayed input value.",
          "Use a controlled `value` from the selected record so the parent can supply later record changes explicitly.",
          "Use `placeholder` for the selected record because placeholder changes synchronize the displayed input value directly."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the marina tests handle the callback, the controlled value and the parent state.",
        "keyPoints": [
          "`MarinaAlias` receives its displayed text from `value`.",
          "`changed` records the proposed value without updating the prop.",
          "The first callback assertion passes but its value assertion fails.",
          "`BerthEditor` stores the change through `setAlias`, so the second test passes."
        ],
        "modelAnswer": "The first test supplies a fixed value and a callback spy to `MarinaAlias`. Typing proposes the new alias and records it in the spy, but the parent has not supplied a changed value. The input therefore retains its original value and the first test fails at its final assertion. `BerthEditor` updates state through `setAlias`, so the second test retains the typed text and passes."
      }
    },
    {
      "id": "rtl-lists-conditional-l3-s1-q10",
      "topicId": "rtl-lists-conditional",
      "set": 1,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen, within } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction TrailPacking() {\n  const [gear, setGear] = useState(['Compass', 'Canteen']);\n  return <section><ul aria-label=\"Trail gear\">{gear.map(name => <li key={name}>\n    {name}<button aria-label={'Remove ' + name}\n      onClick={() => setGear(items => items.filter(item => item !== name))}>Remove</button>\n  </li>)}</ul>{gear.length === 0 && <p>Pack is empty</p>}</section>;\n}\ntest('removing supplies empties the trail pack', async () => {\n  render(<TrailPacking />);\n  const user = userEvent.setup();\n  const originalRows = screen.getAllByRole('listitem');\n  await user.click(screen.getByRole('button', { name: 'Remove Compass' }));\n  expect(originalRows).toHaveLength(2);\n  expect(originalRows[0]).not.toBeInTheDocument();\n  expect(within(screen.getByRole('list')).getAllByRole('listitem')).toHaveLength(1);\n  await user.click(screen.getByRole('button', { name: 'Remove Canteen' }));\n  expect(screen.queryAllByRole('listitem')).toHaveLength(0);\n  expect(screen.getByText('Pack is empty')).toBeVisible();\n});\ntest('saved row collections track the remaining supplies', async () => {\n  render(<TrailPacking />);\n  const rows = screen.getAllByRole('listitem');\n  await userEvent.setup().click(screen.getByRole('button', { name: 'Remove Compass' }));\n  expect(rows).toHaveLength(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "The trail list may support drag reordering next. What is the main reason to keep stable item identities as React keys?",
        "options": [
          "Stable keys provide accessible row names, allowing assistive technology to announce the reordered item positions.",
          "Stable keys preserve component identity during reordering, helping local row state stay attached to its item.",
          "Stable keys determine visual list order, allowing React to sort rows without changing the supplied data array.",
          "Stable keys synchronize saved query results, allowing previously returned arrays to reflect the reordered rows."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-router-context-l3-s1-q11",
      "topicId": "rtl-router-context",
      "set": 1,
      "environment": "node",
      "code": "import { createContext, useContext } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport { MemoryRouter, Navigate, Route, Routes } from 'react-router';\nconst StaffContext = createContext(null);\nfunction PayrollGate() {\n  const staff = useContext(StaffContext);\n  return staff ? <h1>Payroll workspace</h1> : <Navigate to=\"/staff-signin\" replace />;\n}\nfunction renderPayroll(staff = null) {\n  return render(<StaffContext.Provider value={staff}><MemoryRouter initialEntries={['/payroll']}>\n    <Routes><Route path=\"/payroll\" element={<PayrollGate />} />\n      <Route path=\"/staff-signin\" element={<h1>Staff sign in</h1>} /></Routes>\n  </MemoryRouter></StaffContext.Provider>);\n}\ntest('an authenticated accountant reaches payroll', async () => {\n  renderPayroll();\n  expect(await screen.findByRole('heading', { name: 'Staff sign in' })).toBeVisible();\n});\ntest('a guest is redirected to sign in', async () => {\n  renderPayroll();\n  expect(await screen.findByRole('heading', { name: 'Staff sign in' })).toBeVisible();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Which review correction would make the authenticated-accountant test cover the behavior promised by its name?",
        "options": [
          "Pass a staff fixture to `renderPayroll` and assert the protected heading so authenticated access is exercised.",
          "Keep the guest setup and rename the sign-in heading so the authenticated expectation matches the rendered page.",
          "Pass a staff fixture to `renderPayroll` and assert the sign-in heading so the authenticated redirect is preserved.",
          "Keep the guest setup and assert the router wrapper exists so authenticated access is inferred from its presence."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-what-to-test-l3-s1-q12",
      "topicId": "rtl-what-to-test",
      "set": 1,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction DonationCheckout({ saveGift }) {\n  const [note, setNote] = useState('');\n  const [message, setMessage] = useState('Not recorded');\n  function submit(e) { e.preventDefault(); setMessage('Gift recorded'); }\n  return <form onSubmit={submit}><label>Gift note<input value={note}\n    onChange={e => setNote(e.target.value)} /></label><button>Record gift</button>\n    <p role=\"status\">{message}</p></form>;\n}\ntest('records the donor gift', async () => {\n  const saveGift = jest.fn();\n  render(<DonationCheckout saveGift={saveGift} />);\n  const user = userEvent.setup();\n  await user.type(screen.getByLabelText('Gift note'), 'For the orchard');\n  await user.click(screen.getByRole('button', { name: 'Record gift' }));\n  expect(screen.getByRole('status')).toHaveTextContent('Gift recorded');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "The stated requirement is to submit the note to the supplied persistence callback. Which review addition best tests that contract?",
        "options": [
          "Assert the form has a working submit handler so the persistence callback can be inferred from the event wiring.",
          "Assert the button remains visible after submission so the persistence callback can be inferred from form stability.",
          "Assert the note input retains its text so the persistence callback can be inferred from the controlled value.",
          "Assert `saveGift` receives the entered note so a success message without a save cannot satisfy the submission contract."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, the donation test arrangement, interaction and assertion, and why its passing result leaves a gap.",
        "keyPoints": [
          "`saveGift` is a mock supplied as a prop.",
          "The test types a note and submits the form.",
          "`submit` changes the status but does not call `saveGift`.",
          "The status assertion passes without establishing the persistence contract."
        ],
        "modelAnswer": "The test arranges a checkout with a mock persistence callback. It types the note and clicks the submit button. `submit` changes the status to the expected message, so the test passes. Because the handler does not call `saveGift`, an assertion on the callback payload is needed to catch the missing save."
      }
    },
    {
      "id": "rtl-accessibility-l3-s1-q13",
      "topicId": "rtl-accessibility",
      "set": 1,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction MuseumAudio() {\n  const [muted, setMuted] = useState(false);\n  return <section><h2>Fossil audio guide</h2><button data-testid=\"sound-toggle\"\n    aria-label={muted ? 'Unmute fossil guide' : 'Mute fossil guide'}\n    aria-pressed={muted} onClick={() => setMuted(value => !value)}>\n    <span aria-hidden=\"true\">♫</span></button></section>;\n}\ntest('audio control exposes its updated action and state', async () => {\n  render(<MuseumAudio />);\n  const toggle = screen.getByTestId('sound-toggle');\n  expect(toggle).toHaveAccessibleName('Mute fossil guide');\n  await userEvent.setup().click(toggle);\n  expect(toggle).toHaveAccessibleName('Unmute fossil guide');\n  expect(toggle).toHaveAttribute('aria-pressed', 'true');\n  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Fossil audio guide');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "The museum wants a regression test that also detects removal of button semantics. Which selection approach best serves that stated need?",
        "options": [
          "Use `getByRole` with the action name because it checks discoverable button semantics alongside the intended accessible label.",
          "Use `getByText` on the music symbol because decorative content establishes the control type for assistive technology.",
          "Use a class selector because the control styling establishes button semantics independently of the rendered element.",
          "Use `getByTestId` because a stable test identifier establishes button semantics independently of the rendered element."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-hooks-l3-s1-q14",
      "topicId": "rtl-hooks",
      "set": 1,
      "environment": "node",
      "code": "import { createContext, useContext, useEffect, useState } from 'react';\nimport { act, renderHook } from '@testing-library/react';\nconst SensorBus = createContext(null);\nfunction useGreenhouseAlert() {\n  const subscribe = useContext(SensorBus);\n  const [alert, setAlert] = useState('Stable');\n  useEffect(() => { subscribe(setAlert); }, [subscribe]);\n  return alert;\n}\ntest('the alert releases its subscription on unmount', () => {\n  const release = jest.fn();\n  let deliver;\n  const subscribe = jest.fn(listener => { deliver = listener; return release; });\n  const wrapper = ({ children }) => <SensorBus.Provider value={subscribe}>{children}</SensorBus.Provider>;\n  const { result, unmount } = renderHook(() => useGreenhouseAlert(), { wrapper });\n  expect(subscribe).toHaveBeenCalledTimes(1);\n  act(() => deliver('Vent needed'));\n  expect(result.current).toBe('Vent needed');\n  unmount();\n  expect(release).toHaveBeenCalledTimes(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "A second suite must exercise a new greenhouse bus instance per test. Which setup best prevents shared provider fixture state?",
        "options": [
          "Create the bus once at module scope and use fresh query results to keep provider event history isolated.",
          "Reuse the wrapper and clear rendered DOM containers to keep the bus instance event history isolated between separate tests.",
          "Construct a bus inside the test and close the wrapper over it so provider instance state is isolated.",
          "Reuse the bus and reset the hook result reference to keep provider event history isolated between tests."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-snapshots-mistakes-l3-s1-q15",
      "topicId": "rtl-snapshots-mistakes",
      "set": 1,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction ObservatorySession({ actionTag = 'button' }) {\n  const [reserved, setReserved] = useState(false);\n  const Action = actionTag;\n  return <section><Action data-testid=\"reserve-dome\" onClick={() => setReserved(true)}>\n    Reserve dome</Action><p role=\"status\">{reserved ? 'Dome reserved' : 'Dome available'}</p></section>;\n}\ntest('reservation survives the action markup refactor', async () => {\n  render(<ObservatorySession actionTag=\"div\" />);\n  await userEvent.setup().click(screen.getByTestId('reserve-dome'));\n  expect(screen.getByRole('status')).toHaveTextContent('Dome reserved');\n});\ntest('reservation remains available to keyboard users', async () => {\n  render(<ObservatorySession actionTag=\"div\" />);\n  const user = userEvent.setup();\n  await user.tab();\n  await user.keyboard('{Enter}');\n  expect(screen.getByRole('status')).toHaveTextContent('Dome reserved');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "The observatory also keeps a snapshot of the default control. When a deliberate copy edit changes that snapshot, which review practice is appropriate?",
        "options": [
          "Accept the generated diff after the component renders because successful rendering establishes the intended interface copy.",
          "Inspect the diff against the intended copy and behavior before accepting the updated snapshot as the reviewed baseline.",
          "Replace the behavior assertion with the snapshot because the serialized component markup establishes the reservation outcome.",
          "Remove the changed text from the snapshot because text differences are unrelated to the reviewed user interface."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the observatory markup change affects these two interaction paths and the resulting summary.",
        "keyPoints": [
          "`actionTag` renders a `div` in both tests.",
          "`getByTestId` still locates the clickable element.",
          "A plain `div` is not in the normal tab order and lacks native Enter activation.",
          "The pointer test passes but the keyboard test leaves the status unchanged."
        ],
        "modelAnswer": "Both tests replace the default button with a plain `div`. The test identifier still locates that element, and a pointer click runs its handler, so the first test passes. The second test cannot tab to the plain `div`, and pressing Enter does not invoke its click handler. Its status remains available, making the keyboard assertion fail."
      }
    },
    {
      "id": "rtl-philosophy-l3-s2-q01",
      "topicId": "rtl-philosophy",
      "set": 2,
      "environment": "node",
      "code": "import { useReducer } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction ParcelDesk() {\n  const [count, add] = useReducer(n => n + 1, 4);\n  return <button onClick={add} aria-label={count + ' parcels queued'}>\n    <strong>{count}</strong><span> parcels queued</span>\n  </button>;\n}\ntest('clerk queues another parcel', async () => {\n  const clerk = userEvent.setup();\n  render(<ParcelDesk />);\n  await clerk.click(screen.getByRole('button', { name: '4 parcels queued' }));\n  expect(screen.getByRole('button', { name: '5 parcels queued' })).toBeEnabled();\n});\ntest('legacy badge markup contract', () => {\n  const { container } = render(<ParcelDesk />);\n  expect(container.querySelector('button > span')).toHaveTextContent('4 parcels queued');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A future requirement adds a maximum queue size. Which additional test best follows the user-focused testing philosophy?",
        "options": [
          "Assert the reducer returns its input when receiving an internal capacity action.",
          "Assert a component instance stores the capacity in its private state field.",
          "Assert the queue control becomes disabled when the capacity is reached.",
          "Assert a render spy records fewer invocations after the capacity is configured."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-render-screen-l3-s2-q02",
      "topicId": "rtl-render-screen",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen, within } from '@testing-library/react';\nfunction ShiftPanel({ depot, waiting }) {\n  return <section aria-label={depot}>\n    <h2>{depot}</h2><button>Dispatch</button><p>{waiting} waiting</p>\n  </section>;\n}\ntest('compare two depots during a handover', () => {\n  const north = render(<ShiftPanel depot=\"North depot\" waiting={2} />);\n  render(<ShiftPanel depot=\"South depot\" waiting={7} />);\n  expect(within(north.container).getByRole('button', { name: 'Dispatch' })).toBeEnabled();\n  expect(screen.getByRole('button', { name: 'Dispatch' })).toBeEnabled();\n});\ntest('new handover starts with one depot', () => {\n  render(<ShiftPanel depot=\"West depot\" waiting={0} />);\n  expect(screen.getAllByRole('button', { name: 'Dispatch' })).toHaveLength(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A reviewer also flags the literal `7 waiting` as fragile when the wording changes. Which refactor improves that separate weakness?",
        "options": [
          "Give the count an accessible status role, then assert its relevant numeric content.",
          "Read the component function source, then assert its numeric initialization expression.",
          "Capture the complete document snapshot, then approve its generated formatting changes.",
          "Select the seventh paragraph by position, then assert its numeric text value."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-queries-l3-s2-q03",
      "topicId": "rtl-queries",
      "set": 2,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction ArchiveLookup() {\n  const [title, setTitle] = useState('Searching archive');\n  useEffect(() => {\n    const timer = setTimeout(() => setTitle('Atlas record ready'), 5);\n    return () => clearTimeout(timer);\n  }, []);\n  return <section aria-label=\"Archive results\"><h2>{title}</h2></section>;\n}\ntest('archivist receives the matching record', async () => {\n  render(<ArchiveLookup />);\n  expect(screen.getByText('Searching archive')).toBeVisible();\n  expect(await screen.findByText('Atlas record ready')).toBeVisible();\n  expect(screen.queryByText('Searching archive')).not.toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "The archive now has a sidebar repeating the ready text. Which query best targets the result title while checking its semantics?",
        "options": [
          "Use `getByTestId` on a wrapper because test identifiers describe heading semantics.",
          "Use `getAllByText` and select index zero because document order establishes semantics.",
          "Use `getByText` with a substring because partial text distinguishes heading semantics.",
          "Use `getByRole` with heading level and name because these describe title semantics."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what `ArchiveLookup` and its test do and why the reported result occurs.",
        "keyPoints": [
          "`ArchiveLookup` starts with the searching title.",
          "`useEffect` schedules a five-millisecond update and returns cleanup.",
          "`findByText` waits for the ready title.",
          "The final `queryByText` checks that the searching title is absent."
        ],
        "modelAnswer": "`ArchiveLookup` first renders its searching title. Its effect schedules the ready title after five milliseconds and provides timer cleanup. The test awaits `findByText`, so it reaches the final assertion after the update. The searching title has disappeared, and the single test passes."
      }
    },
    {
      "id": "rtl-user-event-l3-s2-q04",
      "topicId": "rtl-user-event",
      "set": 2,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction PrintOrder() {\n  const [finish, setFinish] = useState('matte');\n  return <><label>Paper finish<select value={finish} onChange={e => setFinish(e.target.value)}>\n    <option value=\"matte\">Matte stock</option><option value=\"gloss\">Gloss stock</option>\n  </select></label><output>Selected: {finish}</output></>;\n}\ntest('buyer requests gloss stock', async () => {\n  const buyer = userEvent.setup();\n  render(<PrintOrder />);\n  await buyer.selectOptions(screen.getByRole('combobox', { name: 'Paper finish' }), 'gloss');\n  expect(screen.getByRole('combobox')).toHaveValue('Gloss stock');\n});\ntest('receipt uses the stored finish code', async () => {\n  const buyer = userEvent.setup();\n  render(<PrintOrder />);\n  await buyer.selectOptions(screen.getByRole('combobox'), 'gloss');\n  expect(screen.getByText('Selected: gloss')).toBeVisible();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A separate keyboard test fails to await `buyer.tab()`. What change makes that test sequence reliable?",
        "options": [
          "Switch to `fireEvent` because its keyboard helper models a complete focus traversal.",
          "Await `buyer.tab()` before checking focus because the interaction exposes asynchronous completion.",
          "Wrap the focus assertion in `act` because assertions dispatch the keyboard interaction.",
          "Read `document.activeElement` earlier because early reads synchronize pending keyboard interaction."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-forms-l3-s2-q05",
      "topicId": "rtl-forms",
      "set": 2,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction WorkshopBooking() {\n  const [contact, setContact] = useState('');\n  const [session, setSession] = useState('');\n  return <form aria-label=\"Workshop booking\">\n    <label>Contact<input value={contact} onChange={e => setContact(e.target.value)} /></label>\n    <label><input type=\"radio\" name=\"session\" value=\"ceramics\"\n      checked={session === 'ceramics'} onChange={e => setSession(e.target.value)} />Ceramics</label>\n    <button disabled={!contact.trim() || !session}>Reserve seat</button>\n  </form>;\n}\ntest('spaces do not qualify as a booking contact', async () => {\n  const attendee = userEvent.setup();\n  render(<WorkshopBooking />);\n  await attendee.type(screen.getByRole('textbox', { name: 'Contact' }), '   ');\n  await attendee.click(screen.getByRole('radio', { name: 'Ceramics' }));\n  expect(screen.getByRole('radio', { name: 'Ceramics' })).toBeChecked();\n  expect(screen.getByRole('button', { name: 'Reserve seat' })).toBeDisabled();\n  await attendee.type(screen.getByRole('textbox'), 'Mira');\n  expect(screen.getByRole('button', { name: 'Reserve seat' })).toBeEnabled();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "The booking adds an inline contact error. What extra check best connects form testing with accessible error feedback?",
        "options": [
          "Check `aria-describedby` references the error element because assistive tools use that relationship.",
          "Check the input border color because visual error styling supplies its accessible description.",
          "Check the state variable name because descriptive identifiers supply the accessible error relationship.",
          "Check a sibling text node exists because adjacency supplies the accessible error relationship."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-jest-dom-l3-s2-q06",
      "topicId": "rtl-jest-dom",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction InvoiceTools() {\n  return <nav aria-label=\"Invoice actions\">\n    <a href=\"/invoices/export?format=csv\">Download ledger</a>\n    <button disabled>Approve ledger</button><button>Close ledger</button>\n  </nav>;\n}\ntest('download destination matches the export route', () => {\n  render(<InvoiceTools />);\n  expect(screen.getByRole('link', { name: 'Download ledger' }))\n    .toHaveAttribute('href', '/invoices/export');\n});\ntest('keyboard skips the unavailable approval action', async () => {\n  const accountant = userEvent.setup();\n  render(<InvoiceTools />);\n  await accountant.tab();\n  expect(screen.getByRole('link')).toHaveFocus();\n  await accountant.tab();\n  expect(screen.getByRole('button', { name: 'Close ledger' })).toHaveFocus();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A follow-up component replaces the disabled button with `aria-disabled=\"true\"`. What does that change require in interaction code?",
        "options": [
          "Remove its label because `aria-disabled` supplies the control with a computed accessible name.",
          "Add `required` because `aria-disabled` delegates click prevention to native form validation.",
          "Add a click guard because `aria-disabled` communicates state without native event blocking.",
          "Change its role because `aria-disabled` converts button semantics into different static text semantics."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the link assertion and keyboard test for `InvoiceTools` produce the reported result.",
        "keyPoints": [
          "`href` includes the query string `?format=csv`.",
          "`toHaveAttribute` compares the supplied attribute value exactly.",
          "The first `tab` focuses the link; the second skips the disabled button.",
          "One test fails and the separate keyboard test passes."
        ],
        "modelAnswer": "`InvoiceTools` renders a link whose `href` includes the export format query string. The destination assertion supplies a shorter value, so that test fails. In the separate test, the first tab focuses the link and the second skips the native disabled button. The enabled close button receives focus, giving one failed test and one passed test."
      }
    },
    {
      "id": "rtl-async-l3-s2-q07",
      "topicId": "rtl-async",
      "set": 2,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { act, render, screen } from '@testing-library/react';\nimport { jest } from '@jest/globals';\nfunction FraudReview() {\n  const [phase, setPhase] = useState('Checking transfer');\n  useEffect(() => {\n    const timer = setTimeout(() => setPhase('Transfer blocked'), 10);\n    return () => clearTimeout(timer);\n  }, []);\n  return <p role=\"status\">{phase}</p>;\n}\nbeforeEach(() => jest.useFakeTimers());\nafterEach(() => jest.useRealTimers());\ntest('review banner shows no rejection at mount', () => {\n  render(<FraudReview />);\n  expect(screen.queryByText('Transfer blocked')).not.toBeInTheDocument();\n});\ntest('review reaches its settled state', async () => {\n  render(<FraudReview />);\n  await act(async () => { jest.advanceTimersByTime(10); });\n  expect(screen.getByRole('status')).toHaveTextContent('Transfer blocked');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "For a later success-path test, what flaw remains if the first test is used as evidence that rejection cannot appear after review?",
        "options": [
          "It uses a status element whose implicit role prevents observation of subsequent changes.",
          "It checks absence before completion, leaving the later settled review outcome unverified.",
          "It uses fake timers whose callbacks cannot update components inside a React test.",
          "It uses a negative matcher whose assertion schedules the component to remove rejection."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-mock-api-l3-s2-q08",
      "topicId": "rtl-mock-api",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nimport { jest } from '@jest/globals';\nfunction FreightQuote({ fetchQuote }) {\n  const quote = useQuery({ queryKey: ['freight-quote'], queryFn: fetchQuote });\n  if (quote.isPending) return <p>Pricing shipment</p>;\n  if (quote.isError) return <p role=\"alert\">Quote unavailable</p>;\n  return <p>Freight: {quote.data}</p>;\n}\ntest('carrier failure reaches the error banner without retries', async () => {\n  const fetchQuote = jest.fn().mockRejectedValue(new Error('Carrier offline'));\n  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } });\n  try {\n    render(<QueryClientProvider client={client}><FreightQuote fetchQuote={fetchQuote} /></QueryClientProvider>);\n    expect(await screen.findByRole('alert')).toHaveTextContent('Quote unavailable');\n    expect(fetchQuote).toHaveBeenCalledTimes(1);\n  } finally {\n    client.clear();\n  }\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "The team must verify that production query options reach the provider. Which broader test design best serves that need?",
        "options": [
          "Mock `useQuery` and assert a handwritten error object because that exercises provider configuration.",
          "Render the banner without a provider because error text demonstrates query configuration propagation.",
          "Snapshot the mocked hook result because serialized values demonstrate provider configuration propagation.",
          "Render the production provider around a stubbed transport because that exercises its query configuration."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-props-callbacks-l3-s2-q09",
      "topicId": "rtl-props-callbacks",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nimport { jest } from '@jest/globals';\nfunction RefundRequest({ onRefund, currency = 'GBP' }) {\n  return <button onClick={() => onRefund({ receiptId: 'R-81', currency })}>\n    Refund in {currency}\n  </button>;\n}\ntest('refund forwards a receipt payload', async () => {\n  const customer = userEvent.setup();\n  const onRefund = jest.fn();\n  render(<RefundRequest onRefund={onRefund} />);\n  await customer.click(screen.getByRole('button', { name: 'Refund in GBP' }));\n  expect(onRefund).toHaveBeenCalledWith('R-81', 'GBP');\n});\ntest('an explicit null currency is preserved', () => {\n  const onRefund = jest.fn();\n  render(<RefundRequest onRefund={onRefund} currency={null} />);\n  expect(screen.getByRole('button')).toHaveTextContent('Refund in GBP');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 failed, 2 total"
        ]
      },
      "partB": {
        "ask": "A separate review finds the tests can tolerate a second accidental refund callback. Which assertion addresses that weakness?",
        "options": [
          "Assert `onRefund` is truthy because defined callback functions represent successful single submissions.",
          "Assert `onRefund.mock.results` contains a return value because return values establish single submissions.",
          "Assert `onRefund` has one recorded call because duplicate refund dispatches violate the interaction contract.",
          "Assert `onRefund.mockName` matches the prop because matching callback names establish single submissions."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `RefundRequest` uses its props and why the two test expectations produce this result.",
        "keyPoints": [
          "The omitted `currency` prop defaults to `GBP` in the first test.",
          "`onRefund` receives one object with `receiptId` and `currency`.",
          "Passing `null` does not activate the default parameter.",
          "The argument assertion and the null-currency text assertion fail in separate tests."
        ],
        "modelAnswer": "The first render omits `currency`, so the button uses the default value `GBP`. Clicking calls `onRefund` with one object, whereas the assertion expects two separate arguments. The second render explicitly supplies `null`, which does not use the default, and React renders no currency text for it. Consequently, the expected pound-currency label is absent and the second test also fails."
      }
    },
    {
      "id": "rtl-lists-conditional-l3-s2-q10",
      "topicId": "rtl-lists-conditional",
      "set": 2,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen, within } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction PlantOrders() {\n  const [plants, setPlants] = useState(['Fern', 'Aloe']);\n  return <><ul aria-label=\"Plant orders\">{plants.map(plant =>\n    <li key={plant}><span>{plant}</span><span>Awaiting pickup</span>\n      <button onClick={() => setPlants(xs => xs.filter(x => x !== plant))}>Remove {plant}</button>\n    </li>)}</ul>{plants.length === 0 && <p>No plants reserved</p>}</>;\n}\ntest('nursery removes one reservation without showing an empty state', async () => {\n  const gardener = userEvent.setup();\n  render(<PlantOrders />);\n  expect(screen.getAllByText('Awaiting pickup')).toHaveLength(2);\n  const list = screen.getByRole('list', { name: 'Plant orders' });\n  await gardener.click(within(list).getByRole('button', { name: 'Remove Fern' }));\n  expect(screen.queryByText('Fern')).not.toBeInTheDocument();\n  expect(screen.getAllByText('Awaiting pickup')).toHaveLength(1);\n  expect(screen.queryByText('No plants reserved')).not.toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "If rows later contain editable pickup notes and can be reordered, why retain the stable plant identity as the React key?",
        "options": [
          "Stable keys provide accessible names that screen readers announce during list navigation.",
          "Stable keys associate existing row state with its plant when sibling positions change.",
          "Stable keys make `getByRole` return rows ordered by their identifier instead of DOM position.",
          "Stable keys make `userEvent` preserve typed notes by copying values between matching sibling elements."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-router-context-l3-s2-q11",
      "topicId": "rtl-router-context",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport { MemoryRouter, Routes, Route, Navigate, useParams } from 'react-router';\nfunction ExhibitGate({ curator }) {\n  const { exhibitId } = useParams();\n  return curator ? <h1>Exhibit {exhibitId}</h1> : <Navigate to=\"/curator-login\" replace />;\n}\nfunction ExhibitHarness({ curator }) {\n  return <MemoryRouter initialEntries={['/exhibits/E-24']}><Routes>\n    <Route path=\"/exhibits/:exhibitId\" element={<ExhibitGate curator={curator} />} />\n    <Route path=\"/curator-login\" element={<h1>Curator sign in</h1>} />\n  </Routes></MemoryRouter>;\n}\ntest('anonymous visitor is treated as an admitted curator', async () => {\n  render(<ExhibitHarness />);\n  expect(await screen.findByRole('heading')).toHaveTextContent('Exhibit E-24');\n});\ntest('admitted curator receives the route parameter', () => {\n  render(<ExhibitHarness curator={{ name: 'Inez' }} />);\n  expect(screen.getByRole('heading')).toHaveTextContent('Exhibit E-24');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A sibling navigation test asserts only the destination heading and misses a history-stack regression. Which check addresses that separate gap?",
        "options": [
          "Assert `useParams` returns the identifier because path parameters describe history entry replacement.",
          "Assert the heading has one match because unique content proves history entry replacement.",
          "Assert the route element type because component identity records the previous browser history destination.",
          "Exercise back navigation after redirect because rendered content does not establish history replacement."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-what-to-test-l3-s2-q12",
      "topicId": "rtl-what-to-test",
      "set": 2,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction SupportDraft() {\n  const [message, setMessage] = useState('');\n  const [sent, setSent] = useState(false);\n  return <><label>Support message<textarea value={message} onChange={e => setMessage(e.target.value)} /></label>\n    <button disabled={!message.trim()} onClick={() => setSent(true)}>Send request</button>\n    {sent && <p role=\"status\">Support received your request</p>}</>;\n}\ntest('customer can submit a nonblank support request', async () => {\n  const requester = userEvent.setup();\n  render(<SupportDraft />);\n  await requester.type(screen.getByRole('textbox'), '   ');\n  await requester.click(screen.getByRole('button', { name: 'Send request' }));\n  expect(screen.getByRole('status')).toHaveTextContent('Support received your request');\n});\ntest('the query library returns an element with the requested role', () => {\n  render(<SupportDraft />);\n  expect(screen.getByRole('button')).toBeInstanceOf(HTMLElement);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "The second test consumes maintenance time. Which replacement adds the strongest independent product coverage?",
        "options": [
          "Assert a typed draft remains visible after a parent rerender to protect the editing workflow.",
          "Assert `getByRole` throws for an invented role to document the underlying query library contract.",
          "Assert the rendered button has a `tagName` matching its expected role to document browser element mapping.",
          "Assert `userEvent.setup` returns an object containing `click` to document the interaction library interface."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the two `SupportDraft` tests actually exercise and why the summary has this result.",
        "keyPoints": [
          "The first test supplies whitespace rather than a nonblank message.",
          "`message.trim()` leaves the send button disabled, so clicking does not set `sent`.",
          "`getByRole` cannot find a status element, causing the first failure.",
          "The second test passes but mainly checks library and DOM behavior."
        ],
        "modelAnswer": "The first test types spaces, so `message.trim()` remains empty and the send button stays disabled. Clicking it does not set `sent`, leaving no status element for `getByRole` to find. The second test finds a real button element and passes its instance check. That passing assertion mostly checks the query library and DOM rather than a useful support workflow, so the summary contains one failure and one pass."
      }
    },
    {
      "id": "rtl-debugging-l3-s2-q13",
      "topicId": "rtl-debugging",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction RenewalNotice() {\n  return <section aria-label=\"Membership renewal\">\n    <h2>Renewal <strong>declined</strong></h2>\n    <p>Renewal requests normally finish within a minute.</p>\n  </section>;\n}\ntest('legacy smoke check accepts the renewal message', () => {\n  render(<RenewalNotice />);\n  expect(screen.getByText(/normally finish/)).toBeVisible();\n});\ntest('support verifies the complete decline heading', () => {\n  render(<RenewalNotice />);\n  expect(screen.getByText('Renewal declined')).toBeVisible();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "The smoke check was intended to prove renewal succeeded. What review finding addresses its weakness independently of the heading lookup?",
        "options": [
          "A visible paragraph proves completion because shared explanatory copy reflects the transaction state.",
          "A regex match validates the workflow because partial text matching includes hidden internal transaction state.",
          "Shared explanatory copy can survive failure, so the test needs a success-specific observable assertion.",
          "A section label proves success because accessible region names are derived from transaction outcomes."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-accessibility-l3-s2-q14",
      "topicId": "rtl-accessibility",
      "set": 2,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction ClinicPortal() {\n  return <><h1>Clinic portal</h1><section aria-labelledby=\"visit-title\">\n    <h2 id=\"visit-title\">Upcoming visit</h2>\n    <a href=\"/visits/V-9\">View appointment</a>\n    <button disabled>Check in</button><button>Reschedule visit</button>\n  </section></>;\n}\ntest('patient reaches the section title and available controls', async () => {\n  const patient = userEvent.setup();\n  render(<ClinicPortal />);\n  expect(screen.getByRole('heading', { level: 2, name: 'Upcoming visit' })).toBeVisible();\n  await patient.tab();\n  expect(screen.getByRole('link', { name: 'View appointment' })).toHaveFocus();\n  await patient.tab();\n  expect(screen.getByRole('button', { name: 'Reschedule visit' })).toHaveFocus();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "The team wants evidence that a renamed section remains programmatically associated with its heading. Which assertion best fits that need?",
        "options": [
          "Query the section by test identifier because that verifies its heading association through element identity.",
          "Query the heading by text because matching visible words verifies the surrounding section label reference.",
          "Query the document by tag count because matching heading totals verifies the surrounding section label reference.",
          "Query the region by accessible name because that verifies its heading association through `aria-labelledby`."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-hooks-l3-s2-q15",
      "topicId": "rtl-hooks",
      "set": 2,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { act, render, renderHook, screen } from '@testing-library/react';\nfunction useDispatchCount() {\n  const [count, setCount] = useState(0);\n  useEffect(() => {\n    const tick = () => setCount(n => n + 1);\n    window.addEventListener('dispatch-confirmed', tick);\n    return () => window.removeEventListener('dispatch-confirmed', tick);\n  }, []);\n  return count;\n}\nfunction DispatchMeter() {\n  return <output aria-label=\"Dispatch count\">{useDispatchCount()}</output>;\n}\ntest('cached hook value tracks a confirmed dispatch', () => {\n  const { result } = renderHook(() => useDispatchCount());\n  const cached = result.current;\n  act(() => { window.dispatchEvent(new Event('dispatch-confirmed')); });\n  expect(cached).toBe(1);\n});\ntest('visible meter tracks a confirmed dispatch', () => {\n  render(<DispatchMeter />);\n  act(() => { window.dispatchEvent(new Event('dispatch-confirmed')); });\n  expect(screen.getByRole('status', { name: 'Dispatch count' })).toHaveTextContent('1');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A reviewer wants separate evidence that the effect releases its subscription after unmount. Which test design directly checks that cleanup?",
        "options": [
          "Spy on listener removal during unmount because matching event and callback identities demonstrate correct subscription disposal.",
          "Read the cached count after unmount because a stable primitive demonstrates that the listener was removed.",
          "Rerender with unchanged props because stable input values demonstrate that the subscription cleanup has executed.",
          "Check the initial output is zero because initial state demonstrates that no active window listeners remain registered."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `useDispatchCount` updates and why its hook test and component test have different outcomes.",
        "keyPoints": [
          "`useDispatchCount` subscribes in an effect and removes that same listener during cleanup.",
          "`cached` copies the initial numeric value from `result.current`.",
          "`act` flushes the event update, but the copied primitive remains zero.",
          "`DispatchMeter` rerenders with one, so the component assertion passes."
        ],
        "modelAnswer": "`useDispatchCount` starts at zero and registers a window event listener with matching cleanup. The hook test copies its initial number into `cached`, then dispatches an event inside `act`. The hook updates, but the copied primitive stays zero, so that assertion fails; reading `result.current` after `act` would observe one. The component test renders the updated count in `DispatchMeter`, so its assertion passes."
      }
    },
    {
      "id": "rtl-philosophy-l3-s3-q01",
      "topicId": "rtl-philosophy",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction ParcelDesk({ ship }) {\n  return <section aria-label=\"Dispatch\">\n    <p>Parcel ready</p>\n    <button onClick={() => {}}>Ship parcel</button>\n  </section>;\n}\ntest('dispatch control is available', () => {\n  render(<ParcelDesk ship={jest.fn()} />);\n  expect(screen.getByRole('button', { name: 'Ship parcel' })).toBeEnabled();\n});\ntest('dispatch sends the parcel', async () => {\n  const ship = jest.fn();\n  render(<ParcelDesk ship={ship} />);\n  await userEvent.setup().click(screen.getByRole('button', { name: 'Ship parcel' }));\n  expect(ship).toHaveBeenCalledTimes(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A dispatch-panel refactor replaces a wrapper element while preserving the accessible controls. Which testing boundary best supports that refactor?",
        "options": [
          "Assert the wrapper element type because it represents the public dispatch contract.",
          "Assert the component function name because it identifies the displayed dispatch action.",
          "Assert accessible controls because they describe the public interface the dispatch operator uses.",
          "Assert the internal handler name because it describes the dispatch event wiring."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-render-screen-l3-s3-q02",
      "topicId": "rtl-render-screen",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction OrchardStock({ crates }) {\n  return <main><h1>Orchard inventory</h1>\n    <p>{crates} crates available</p>\n    <button disabled={crates === 0}>Reserve crates</button>\n  </main>;\n}\ntest('empty stock prevents reservations', () => {\n  render(<OrchardStock crates={0} />);\n  expect(screen.getByText('Orchard inventory')).toBeInTheDocument();\n});\ntest('fresh delivery has its own display', () => {\n  render(<OrchardStock crates={6} />);\n  expect(screen.queryByText('0 crates available')).not.toBeInTheDocument();\n  expect(screen.getByRole('button', { name: 'Reserve crates' })).toBeEnabled();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is the review flaw in the test named `empty stock prevents reservations`?",
        "options": [
          "Its title promises blocked reservations, but its assertion checks an unrelated heading.",
          "Its heading query needs a regular expression to represent current inventory availability properly.",
          "Its zero value needs a string prop to represent an empty inventory consistently.",
          "Its render call needs a second container to represent the inventory reservation area separately."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-queries-l3-s3-q03",
      "topicId": "rtl-queries",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen, within } from '@testing-library/react';\nfunction MuseumBookings() {\n  return <main>\n    <section aria-label=\"Morning tour\"><button>Reserve seat</button></section>\n    <section aria-label=\"Evening tour\"><button>Reserve seat</button></section>\n  </main>;\n}\ntest('reserve without selecting a tour', () => {\n  render(<MuseumBookings />);\n  expect(screen.getByRole('button', { name: 'Reserve seat' })).toBeEnabled();\n});\ntest('reserve the evening tour', () => {\n  render(<MuseumBookings />);\n  const tour = screen.getByRole('region', { name: 'Evening tour' });\n  expect(within(tour).getByRole('button', { name: 'Reserve seat' })).toBeEnabled();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "For a future localization test that verifies the translated label of the evening reservation control, which assertion approach is most useful?",
        "options": [
          "Check its test ID and enabled state, treating translated wording as a styling detail.",
          "Check its class and enabled state, treating the class as the translated label contract.",
          "Check its array position and text length, treating ordering as the locale selection.",
          "Check its role and translated accessible name, expressing the localized user interface."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the two tests query `MuseumBookings` and why their results differ.",
        "keyPoints": [
          "`MuseumBookings` renders two buttons named `Reserve seat`.",
          "`getByRole` throws when a single-element query has multiple matches.",
          "`within(tour)` limits the second query to the evening region."
        ],
        "modelAnswer": "`MuseumBookings` renders two tour regions with identically named buttons. The first test searches the document for a single matching button, so `getByRole` throws before the assertion can succeed. The second test selects the evening region and uses `within(tour)` to narrow the search. That region contains one enabled reservation button, so the second test passes."
      }
    },
    {
      "id": "rtl-user-event-l3-s3-q04",
      "topicId": "rtl-user-event",
      "set": 3,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction BakeryQueue() {\n  const [tickets, setTickets] = useState(0);\n  return <button onClick={() => setTickets(n => n + 1)}>Tickets: {tickets}</button>;\n}\ntest('records a walk-in ticket', () => {\n  render(<BakeryQueue />);\n  const user = userEvent.setup();\n  user.click(screen.getByRole('button', { name: 'Tickets: 0' }));\n  expect(screen.getByRole('button')).toHaveTextContent('Tickets: 1');\n});\ntest('records a ticket after interaction completes', async () => {\n  render(<BakeryQueue />);\n  await userEvent.setup().click(screen.getByRole('button', { name: 'Tickets: 0' }));\n  expect(screen.getByRole('button')).toHaveTextContent('Tickets: 1');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A later `BakeryQueue` feature lets keyboard users reach the ticket button. Which interaction best tests normal focus navigation?",
        "options": [
          "Call the button handler directly, then inspect the active element in the document.",
          "Use `user.tab()` to navigate and assert that the ticket button has current document focus.",
          "Dispatch a click on the document, then inspect the active element near the button.",
          "Set a focus class on the button and assert that its visible style has changed."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-forms-l3-s3-q05",
      "topicId": "rtl-forms",
      "set": 3,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction FerryOrder({ confirm }) {\n  const [fare, setFare] = useState('standard');\n  return <form onSubmit={e => { e.preventDefault(); confirm({ fare }); }}>\n    <fieldset><legend>Crossing fare</legend>\n      <label><input type=\"radio\" name=\"fare\" checked={fare === 'standard'}\n        onChange={() => setFare('standard')} />Standard crossing</label>\n      <label><input type=\"radio\" name=\"fare\" checked={fare === 'flexible'}\n        onChange={() => setFare('flexible')} />Flexible crossing</label>\n    </fieldset><button>Confirm crossing</button>\n  </form>;\n}\ntest('sends the selected fare and replaces the default', async () => {\n  const confirm = jest.fn();\n  render(<FerryOrder confirm={confirm} />);\n  const user = userEvent.setup();\n  await user.click(screen.getByRole('radio', { name: 'Flexible crossing' }));\n  await user.click(screen.getByRole('button', { name: 'Confirm crossing' }));\n  expect(confirm).toHaveBeenCalledWith({ fare: 'flexible' });\n  expect(screen.getByRole('radio', { name: 'Standard crossing' })).not.toBeChecked();\n});\ntest('default fare is available before input', () => {\n  render(<FerryOrder confirm={jest.fn()} />);\n  expect(screen.getByRole('radio', { name: 'Standard crossing' })).toBeChecked();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "The ferry team wants a validation test for a required passenger name. Which behavior is best asserted through the form?",
        "options": [
          "The input state variable has the desired identifier after an invalid form submission.",
          "The passenger error is visible and confirmation is withheld after an invalid form submission.",
          "The form wrapper contains the desired child count after an invalid form submission.",
          "The submit handler has the desired source length after an invalid form submission."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-jest-dom-l3-s3-q06",
      "topicId": "rtl-jest-dom",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction ClinicNotice() {\n  return <aside>\n    <h2>Clinic reminders</h2>\n    <p hidden>Booster overdue</p>\n    <button>Review appointments</button>\n  </aside>;\n}\ntest('suppressed reminder is removed', () => {\n  render(<ClinicNotice />);\n  expect(screen.queryByText('Booster overdue')).not.toBeInTheDocument();\n});\ntest('suppressed reminder is not visible', () => {\n  render(<ClinicNotice />);\n  expect(screen.getByText('Booster overdue')).not.toBeVisible();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "For a keyboard accessibility check of `Review appointments`, what does `toHaveFocus` establish?",
        "options": [
          "The control has the earliest position in its tab order.",
          "The control displays a focus outline in its computed styles.",
          "The control receives the form submission when Enter is pressed.",
          "The control is the active element in its document."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `ClinicNotice` causes the two matcher assertions to have different outcomes.",
        "keyPoints": [
          "The reminder paragraph remains attached with the `hidden` attribute.",
          "`queryByText` still finds the hidden paragraph.",
          "`toBeInTheDocument` checks presence, while `toBeVisible` considers visibility."
        ],
        "modelAnswer": "`ClinicNotice` renders the overdue reminder as a paragraph with the `hidden` attribute. The paragraph still belongs to the document, and the text query can find it. The first test incorrectly expects document absence and fails. The second test checks visibility, so its negated `toBeVisible` assertion passes."
      }
    },
    {
      "id": "rtl-async-l3-s3-q07",
      "topicId": "rtl-async",
      "set": 3,
      "environment": "node",
      "code": "import { useEffect, useState } from 'react';\nimport { render, screen, waitFor } from '@testing-library/react';\nfunction ArchiveSync({ load }) {\n  const [phase, setPhase] = useState('Checking archive');\n  useEffect(() => {\n    let active = true;\n    load().then(() => { if (active) setPhase('Archive synchronized'); });\n    return () => { active = false; };\n  }, [load]);\n  return <p role=\"status\">{phase}</p>;\n}\ntest('checks the completed synchronization', async () => {\n  let finish;\n  const load = jest.fn(() => new Promise(resolve => { finish = resolve; }));\n  render(<ArchiveSync load={load} />);\n  expect(screen.queryByText('Archive synchronized')).not.toBeInTheDocument();\n  finish();\n  await screen.findByText('Archive synchronized');\n  expect(load).toHaveBeenCalledTimes(1);\n});\ntest('a nonthrowing retry callback is not a completion assertion', async () => {\n  const load = jest.fn(() => new Promise(() => {}));\n  render(<ArchiveSync load={load} />);\n  await waitFor(() => screen.queryByText('Archive synchronized'));\n  expect(screen.getByRole('status')).toHaveTextContent('Archive synchronized');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "If archive synchronization also starts a subscription, which effect cleanup should a component provide for unmounting?",
        "options": [
          "Return a function that unsubscribes so the subscription releases the mounted screen.",
          "Replace its status with loading text so the subscription can retain the previous screen.",
          "Move its subscribe call into rendering so the subscription tracks the displayed screen.",
          "Retain its listener in module scope so the subscription survives the mounted screen."
        ],
        "correct": 0
      }
    },
    {
      "id": "rtl-mock-api-l3-s3-q08",
      "topicId": "rtl-mock-api",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nconst cargoApi = { quote: () => Promise.resolve({ total: 70 }) };\nfunction CargoQuote({ display }) {\n  return <button onClick={async () => display(await cargoApi.quote())}>Quote freight</button>;\n}\nafterAll(() => jest.restoreAllMocks());\ntest('temporary tariff experiment', async () => {\n  jest.spyOn(cargoApi, 'quote').mockResolvedValue({ total: 45 });\n  const display = jest.fn();\n  render(<CargoQuote display={display} />);\n  await userEvent.setup().click(screen.getByRole('button', { name: 'Quote freight' }));\n  expect(display).toHaveBeenCalledWith({ total: 45 });\n});\ntest('standard freight tariff', async () => {\n  const display = jest.fn();\n  render(<CargoQuote display={display} />);\n  await userEvent.setup().click(screen.getByRole('button', { name: 'Quote freight' }));\n  expect(display).toHaveBeenCalledWith({ total: 70 });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A separate `CargoQuote` test will simulate a rejected API request. Which assertion would add meaningful error-path coverage?",
        "options": [
          "Assert that the mock function has a name describing the rejected freight request.",
          "Assert that the button retains its class describing the rejected freight request.",
          "Assert an actionable error is shown and a successful quote is not displayed.",
          "Assert the rejected promise object has the expected method names for a freight request."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-props-callbacks-l3-s3-q09",
      "topicId": "rtl-props-callbacks",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction LockerPickup({ lockerId, collect }) {\n  return <button onClick={() => collect({ lockerId, source: 'desk' })}>\n    Collect equipment\n  </button>;\n}\ntest('reports the selected locker through its public callback', async () => {\n  const collect = jest.fn();\n  const { rerender } = render(<LockerPickup lockerId=\"L-8\" collect={collect} />);\n  rerender(<LockerPickup lockerId=\"L-9\" collect={collect} />);\n  await userEvent.setup().click(screen.getByRole('button', { name: 'Collect equipment' }));\n  expect(collect).toHaveBeenCalledTimes(1);\n  expect(collect).toHaveBeenCalledWith({ lockerId: 'L-9', source: 'desk' });\n});\ntest('does not collect equipment during rendering', () => {\n  const collect = jest.fn();\n  render(<LockerPickup lockerId=\"L-7\" collect={collect} />);\n  expect(collect).not.toHaveBeenCalled();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "The equipment team also needs confidence that a completed pickup appears in the parent history panel. Which additional test best meets that need?",
        "options": [
          "Snapshot the callback mock after clicking and compare the serialized argument history.",
          "Check the child button class after clicking and compare its collected-state styling.",
          "Read the child handler source after clicking and compare the callback invocation text.",
          "Render the parent with its child, click pickup, and assert the visible history entry."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `rerender` and the callback assertions determine the results for `LockerPickup`.",
        "keyPoints": [
          "`rerender` updates `lockerId` from `L-8` to `L-9`.",
          "The click invokes `collect` once with the updated identifier and `source`.",
          "Rendering without a click does not invoke `collect`."
        ],
        "modelAnswer": "The first test mounts `LockerPickup` and then updates its props using `rerender`. Clicking the button invokes `collect` with the current `lockerId`, which is `L-9`, and the desk source. The call count and object argument assertions therefore pass. The second test performs no interaction, so its independent callback mock remains uncalled and that test also passes."
      }
    },
    {
      "id": "rtl-lists-conditional-l3-s3-q10",
      "topicId": "rtl-lists-conditional",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen, within } from '@testing-library/react';\nfunction FestivalRoster({ showClosed }) {\n  const stalls = [{ id: 'tea', open: true }, { id: 'bread', open: false }];\n  return <ul aria-label=\"Market stalls\">\n    {stalls.filter(stall => showClosed || stall.open).map(stall =>\n      <li key={stall.id}>{stall.id}<button>Inspect stall</button></li>)}\n  </ul>;\n}\ntest('inspect a stall in the complete roster', () => {\n  render(<FestivalRoster showClosed />);\n  expect(screen.getByRole('button', { name: 'Inspect stall' })).toBeEnabled();\n});\ntest('filter closed stalls on the same screen', () => {\n  const { rerender } = render(<FestivalRoster showClosed />);\n  const roster = screen.getByRole('list', { name: 'Market stalls' });\n  expect(within(roster).getAllByRole('listitem')).toHaveLength(2);\n  rerender(<FestivalRoster showClosed={false} />);\n  expect(within(roster).getAllByRole('listitem')).toHaveLength(1);\n  expect(within(roster).queryByText('bread')).not.toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "When festival stalls are reordered, why are stable data IDs suitable React keys?",
        "options": [
          "They give list items their accessible names for role queries across sibling reordering.",
          "They help React preserve the identity of an individual stall across sibling reordering.",
          "They sort the displayed festival stall records into the data order across sibling reordering.",
          "They expose DOM ID attributes on the stall elements across sibling reordering."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-router-context-l3-s3-q11",
      "topicId": "rtl-router-context",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nimport { MemoryRouter, Routes, Route, Link, useParams } from 'react-router';\nfunction RepairTicket() {\n  const { ticketId } = useParams();\n  return <main><h1>Repair {ticketId}</h1><Link to=\"/repairs/R-42\">Next repair</Link></main>;\n}\nfunction RepairApp() {\n  return <MemoryRouter initialEntries={['/repairs/R-41']}>\n    <Routes><Route path=\"/repairs/:ticketId\" element={<RepairTicket />} /></Routes>\n  </MemoryRouter>;\n}\ntest('navigation replaces the route parameter', async () => {\n  render(<RepairApp />);\n  expect(screen.getByRole('heading')).toHaveTextContent('Repair R-41');\n  await userEvent.setup().click(screen.getByRole('link', { name: 'Next repair' }));\n  expect(await screen.findByRole('heading', { name: 'Repair R-42' })).toBeVisible();\n  expect(screen.queryByRole('heading', { name: 'Repair R-41' })).not.toBeInTheDocument();\n});\ntest('a new application starts at its configured entry', () => {\n  render(<RepairApp />);\n  expect(screen.getByRole('heading', { name: 'Repair R-42' })).toBeVisible();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A repair-screen unit test mocks `useParams`. What coverage does a real router integration test add?",
        "options": [
          "It verifies server fallback configuration for direct requests to a repair URL.",
          "It verifies browser stylesheet loading when the repair route changes its content.",
          "It verifies route matching and navigation together with the rendered repair ticket screen.",
          "It verifies database authorization for the identifier supplied by the repair URL."
        ],
        "correct": 2
      }
    },
    {
      "id": "rtl-what-to-test-l3-s3-q12",
      "topicId": "rtl-what-to-test",
      "set": 3,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction StudioAccess() {\n  const [approved, setApproved] = useState(false);\n  return <section className=\"access-card-v2\">\n    <button onClick={() => setApproved(true)}>Approve recording</button>\n    {approved && <p role=\"status\">Recording approved</p>}\n  </section>;\n}\ntest('access card follows the previous stylesheet contract', () => {\n  const { container } = render(<StudioAccess />);\n  expect(container.firstChild).toHaveClass('access-card-v1');\n});\ntest('operator sees approval confirmation', async () => {\n  render(<StudioAccess />);\n  await userEvent.setup().click(screen.getByRole('button', { name: 'Approve recording' }));\n  expect(screen.getByRole('status')).toHaveTextContent('Recording approved');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Suppose `StudioAccess` later delegates billing to another service. Which test belongs in this component suite?",
        "options": [
          "Verify that a billing rejection produces the promised error message on this screen.",
          "Verify that the billing service computes tax brackets for recording charges correctly.",
          "Verify that React schedules the billing state update using its internal update queue correctly.",
          "Verify that the remote billing service stores invoice rows using its database schema."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the restyled `StudioAccess` affects the two tests and what their assertions cover.",
        "keyPoints": [
          "The rendered class is `access-card-v2`, while the first test expects `access-card-v1`.",
          "The click updates `approved` and displays the status.",
          "The behavior assertion survives this class-name change."
        ],
        "modelAnswer": "`StudioAccess` renders a section with the updated class `access-card-v2`. The first test expects the previous class and fails even though the approval flow still works. The second test clicks the approval button and then checks the displayed status message. Its assertions cover the operator-visible result and pass after this restyle."
      }
    },
    {
      "id": "rtl-snapshots-mistakes-l3-s3-q13",
      "topicId": "rtl-snapshots-mistakes",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nfunction HarborBanner({ delayed }) {\n  return <div role=\"status\">{delayed ? 'Departure delayed' : 'Boarding open'}</div>;\n}\ntest('delay banner matches the reviewed markup', () => {\n  const { container } = render(<HarborBanner delayed />);\n  expect(container.innerHTML).toMatchInlineSnapshot(\n    `\"<div role=\\\"status\\\">Departure delayed</div>\"`\n  );\n});\ntest('boarding announcement is available without a delay', () => {\n  render(<HarborBanner delayed={false} />);\n  expect(screen.getByRole('status')).toHaveTextContent('Boarding open');\n  expect(screen.queryByText('Departure delayed')).not.toBeInTheDocument();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "For frequent layout changes where the contract is a delay announcement, which ongoing test approach fits best?",
        "options": [
          "Keep a full-page snapshot because detailed markup diffs represent the expected announcement contract precisely.",
          "Check the status role and message because these express the intended announcement contract.",
          "Check the banner class because stylesheet selectors represent the announcement contract directly.",
          "Snapshot the component source because its expression represents the announcement contract compactly."
        ],
        "correct": 1
      }
    },
    {
      "id": "rtl-debugging-l3-s3-q14",
      "topicId": "rtl-debugging",
      "set": 3,
      "environment": "node",
      "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction ObservatoryAlert({ acknowledge }) {\n  return <section>\n    <h2>Acknowledge storm warning</h2>\n    <button aria-label=\"Acknowledge weather alert\" onClick={acknowledge}>Acknowledge</button>\n  </section>;\n}\ntest('warning can be acknowledged', async () => {\n  const acknowledge = jest.fn();\n  render(<ObservatoryAlert acknowledge={acknowledge} />);\n  await userEvent.setup().click(screen.getByText(/Acknowledge storm/));\n  expect(screen.getByRole('button')).toBeEnabled();\n});\ntest('acknowledgement reaches the handler', async () => {\n  const acknowledge = jest.fn();\n  render(<ObservatoryAlert acknowledge={acknowledge} />);\n  await userEvent.setup().click(screen.getByRole('button', { name: 'Acknowledge weather alert' }));\n  expect(acknowledge).toHaveBeenCalledTimes(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "While investigating a failing query in `ObservatoryAlert`, what is a useful role for `screen.debug()`?",
        "options": [
          "Inspect the component state history to compare prior updates with the query assumptions.",
          "Inspect the browser accessibility audit to compare violations with the query assumptions.",
          "Inspect the Jest mock call history to compare event arguments with the query assumptions.",
          "Inspect the current rendered DOM to compare the fixture with the query assumptions."
        ],
        "correct": 3
      }
    },
    {
      "id": "rtl-hooks-l3-s3-q15",
      "topicId": "rtl-hooks",
      "set": 3,
      "environment": "node",
      "code": "import { useState } from 'react';\nimport { renderHook, act } from '@testing-library/react';\nfunction useSupplyLimit(initialLimit) {\n  const [limit, setLimit] = useState(initialLimit);\n  const expand = () => { setLimit(n => n + 1); setLimit(n => n + 1); };\n  return { limit, expand };\n}\ntest('two expansions are reflected in the current hook value', () => {\n  const { result, rerender } = renderHook(({ start }) => useSupplyLimit(start), {\n    initialProps: { start: 4 }\n  });\n  const captured = result.current;\n  act(() => result.current.expand());\n  rerender({ start: 12 });\n  expect(result.current.limit).toBe(6);\n  expect(captured.limit).toBe(4);\n});\ntest('a captured return object is expected to track updates', () => {\n  const { result } = renderHook(() => useSupplyLimit(7));\n  const captured = result.current;\n  act(() => captured.expand());\n  expect(captured.limit).toBe(9);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "For a supply settings screen that consumes `useSupplyLimit`, when is a component test particularly valuable alongside these hook tests?",
        "options": [
          "When checking that a control changes the supply limit displayed to the settings user.",
          "When checking the hook declaration order used to calculate the current supply limit.",
          "When checking the names of state variables used to represent the current supply limit.",
          "When checking the total number of render calls used to calculate the displayed supply limit."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `act`, the captured objects, and `rerender` produce the results for `useSupplyLimit`.",
        "keyPoints": [
          "Two functional updates increase the current `limit` by two inside `act`.",
          "The captured object keeps its earlier numeric `limit`.",
          "Changing `start` with `rerender` does not reinitialize existing `useState` state.",
          "The first test passes; the second expects a stale captured value to change."
        ],
        "modelAnswer": "In the first test, `act` flushes two functional state updates, taking the current limit from four to six. The captured return object still contains four because a later render supplies a new object through `result.current`. Updating the starting prop with `rerender` does not reset the existing state, so the first test passes. In the second test, the current state reaches nine but `captured.limit` remains seven, so its assertion fails."
      }
    }
  ],
};
