// The React Testing Library topic notes (16 topics, in the order of data/roadmap.ts): 12 deep notes and 4 light notes; 26 syntax forms.
// Written with Codex, then checked: every example was run twice and printed exactly the text of its note, every syntax form was parsed and every link was opened.
// A correction is made here, in the data, with no change to the code.

import type { TopicNotes } from "../../content/types";

export const REACT_TESTING_LIBRARY_NOTES: TopicNotes[] = [
    {
      "topicId": "rtl-philosophy",
      "summary": "React Testing Library helps you check what people see and do with React components. These checks protect useful behavior when the code changes.",
      "explanation": [
        {
          "heading": "Start outside the component",
          "points": [
            "Think of a customer checking a shop counter. They care whether the order arrives, rather than where the shopkeeper stores it.",
            "Treat your component the same way: give it input, use its controls, and check the result that a person can notice.",
            "A useful test might check that a greeting contains a supplied name. It does not need to inspect the component itself.",
            "Choose a clear promise before writing the test. For example, a closed help panel should reveal instructions when someone opens it."
          ]
        },
        {
          "heading": "Tools that show the page",
          "points": [
            "React Testing Library renders components, meaning it puts their output onto a test page. You can then inspect that page.",
            "In these Jest tests, jsdom provides a simulated browser document inside Node. It supports page elements without opening a browser window.",
            "A query is a function that finds an element on the page. Queries let tests locate text and controls people can recognize.",
            "A role describes an element’s purpose, such as button or heading. An accessible name is its identifying label for assistive tools."
          ]
        },
        {
          "heading": "Check results people notice",
          "points": [
            "Find a button through its role and accessible name, then use it. Check the text that appears after that action finishes.",
            "In the counter comparison, the click places an order and the visible message confirms delivery. Internal storage is behind the counter.",
            "Supply props to create a situation, then check their visible effect. Avoid checking a prop name merely because the component uses it.",
            "For a counter, check the displayed number after clicking. Reading internal state directly could miss a broken connection to the page."
          ]
        },
        {
          "heading": "Keep tests useful through changes",
          "points": [
            "A refactor changes code structure while preserving behavior. Renaming an internal function should leave a useful behavior test passing.",
            "A test that calls that internal function by name can fail after the rename. The customer would still see working behavior.",
            "Avoid tying tests to state variable names or private helper calls. Those choices can change without changing the component’s public promise.",
            "The guiding principle is: “The more your tests resemble the way your software is used, the more confidence they can give you.”"
          ]
        },
        {
          "heading": "Know what confidence means",
          "points": [
            "Start with one ordinary success path, then add important visible failures. A helpful error message deserves a check when it matters.",
            "The examples check a greeting and an opened help panel. Both describe outcomes that someone could confirm by using the page.",
            "These tests cannot prove real browser layout or appearance. Use browser checks when your concern depends on actual drawing or positioning."
          ]
        }
      ],
      "terms": [
        {
          "term": "render",
          "meaning": "To render is to put a component’s output onto the test page."
        },
        {
          "term": "jsdom",
          "meaning": "jsdom supplies a simulated browser document inside Node."
        },
        {
          "term": "query",
          "meaning": "A query finds an element on the test page."
        },
        {
          "term": "role",
          "meaning": "A role describes an element’s purpose."
        },
        {
          "term": "accessible name",
          "meaning": "An accessible name identifies an element for assistive tools."
        },
        {
          "term": "refactor",
          "meaning": "A refactor changes code structure while preserving behavior."
        }
      ],
      "examples": [
        {
          "title": "Check a visible greeting",
          "language": "jsx",
          "environment": "node",
          "code": "import { render, screen } from '@testing-library/react';\nfunction Greeting() {\n  return <h1>Hello, visitor</h1>;\n}\ntest('shows a greeting', () => {\n  render(<Greeting />);\n  expect(screen.getByRole('heading', { name: 'Hello, visitor' })).toBeInTheDocument();\n});",
          "walkthrough": [
            "Step 1: Import tools that put the component on the page and find its output.",
            "Step 2: Define a component with a visible greeting.",
            "Step 3: Return a heading that someone can read.",
            "Step 4: Start a test describing the greeting’s visible promise.",
            "Step 5: Put the greeting onto the test page.",
            "Step 6: Find the named heading and check that it exists in the document.",
            "Step 7: Output: Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Open a help panel",
          "language": "jsx",
          "environment": "node",
          "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction Help() {\n  const [open, setOpen] = useState(false);\n  return <><button onClick={() => setOpen(true)}>Show help</button>{open && <p>Choose a delivery address.</p>}</>;\n}\ntest('reveals useful instructions', async () => {\n  const user = userEvent.setup();\n  render(<Help />);\n  expect(screen.queryByText('Choose a delivery address.')).not.toBeInTheDocument();\n  await user.click(screen.getByRole('button', { name: 'Show help' }));\n  expect(screen.getByText('Choose a delivery address.')).toBeInTheDocument();\n});",
          "walkthrough": [
            "Step 1: Import state so the panel can remember whether it is open.",
            "Step 2: Import the rendering and page lookup tools.",
            "Step 3: Import userEvent, which simulates a person’s interactions.",
            "Step 4: Define a help panel component.",
            "Step 5: Start with the instructions closed.",
            "Step 6: Return a button that opens the instructions and text that appears when open.",
            "Step 7: Start an async test because the simulated click needs awaiting.",
            "Step 8: Create a userEvent session for this test.",
            "Step 9: Put the help panel on the page.",
            "Step 10: Use queryByText, which returns null when absent, to check the instructions start absent.",
            "Step 11: Click the named button and wait for the interaction to finish.",
            "Step 12: Check the visible instructions, without reading internal state.",
            "Step 13: Output: Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "Test visible behavior and user actions.",
        "Supply props and check their visible effects.",
        "Avoid inspecting private state and functions.",
        "Behavior tests can survive harmless refactors.",
        "jsdom does not replace real browser layout checks."
      ],
      "commonMistakes": [
        "Checking an internal state value can miss a broken visible result.",
        "Calling a private helper ties the test to code structure.",
        "Testing only that rendering succeeds leaves important behavior unchecked."
      ],
      "links": [
        {
          "title": "Guiding Principles",
          "url": "https://testing-library.com/docs/guiding-principles/",
          "kind": "article",
          "language": "English",
          "why": "A short explanation of why tests should follow user behavior."
        }
      ]
    },
    {
      "topicId": "rtl-render-screen",
      "summary": "Use render to put a component onto the test page, then use screen to find its output. Finish with an assertion about that output.",
      "syntax": [
        {
          "title": "Render and check a heading",
          "language": "jsx",
          "code": "import { render, screen } from '@testing-library/react';\nrender(<Greeting name=\"Sam\" />);\nexpect(screen.getByRole('heading', { name: 'Hello, Sam' })).toBeInTheDocument();",
          "parts": [
            {
              "part": "render",
              "meaning": "Puts a component onto the test page."
            },
            {
              "part": "<Greeting name=\"Sam\" />",
              "meaning": "Supplies the name prop to the component."
            },
            {
              "part": "screen",
              "meaning": "Provides queries that search document.body."
            },
            {
              "part": "toBeInTheDocument()",
              "meaning": "Checks that the found element belongs to the document."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Build a small test page",
          "points": [
            "Imagine placing a sample product on a shop counter before inspecting it. Calling render gives your component that place to appear.",
            "By default, render(<Greeting />) creates a container inside document.body. A container is the surrounding element holding your component’s rendered output.",
            "document.body is the document’s main content element. The DOM is the tree of page elements that JavaScript can read and change.",
            "screen provides queries already connected to document.body. This means screen.getByRole can search the page without receiving a container argument."
          ]
        },
        {
          "heading": "Read the imports and assertion",
          "points": [
            "Import render and screen from @testing-library/react at the top of the test file. These names provide the two main starting tools.",
            "The shared setup imports @testing-library/jest-dom, which adds assertions for page elements. toBeInTheDocument checks that an element belongs to the document.",
            "With the automatic JSX runtime configured, these files do not need a default React import. Import individual hooks when components use them.",
            "Keep the first test small: render the component, find one meaningful element, and check it. Each step has a clear purpose."
          ]
        },
        {
          "heading": "Use the right environment",
          "points": [
            "Node runs the test process, but it does not supply a browser document by default. Jest needs its jsdom environment for these examples.",
            "Set testEnvironment to jsdom in the Jest configuration and install jest-environment-jsdom. The example files can then use render and screen normally.",
            "The JSX transform converts component markup into JavaScript Jest can run. Here, @swc/jest performs that conversion before the tests execute.",
            "Keep this configuration outside individual examples. If document is missing, check the environment before changing the component or its assertions."
          ]
        },
        {
          "heading": "Give props and inspect results",
          "points": [
            "Render <Greeting name=\"Sam\" /> to check a specific input. Find the resulting greeting instead of reading the component’s received props directly.",
            "Like the sample on the counter, the rendered heading is what you inspect. screen finds the heading by its purpose and name.",
            "Use rerender to update props on the existing component; use unmount to remove it. Both functions come from render’s returned object.",
            "With the standard import, cleanup after each test is automatic in Jest. Cleanup removes rendered trees so later tests start fresh."
          ]
        },
        {
          "heading": "Read a failure carefully",
          "points": [
            "When an expected heading is missing, first check the supplied props and rendered text. Then check the query’s role and name.",
            "A focused assertion tells you which visible promise failed. Give each test a name that explains that promise in ordinary words."
          ]
        }
      ],
      "terms": [
        {
          "term": "container",
          "meaning": "A container is the surrounding element holding rendered output."
        },
        {
          "term": "document.body",
          "meaning": "document.body is the document’s main content element."
        },
        {
          "term": "DOM",
          "meaning": "The DOM is the tree of page elements JavaScript can inspect and change."
        },
        {
          "term": "screen",
          "meaning": "screen supplies queries connected to document.body."
        },
        {
          "term": "cleanup",
          "meaning": "Cleanup removes rendered component trees after a test."
        }
      ],
      "examples": [
        {
          "title": "Render a heading",
          "language": "jsx",
          "environment": "node",
          "code": "import { render, screen } from '@testing-library/react';\nfunction Welcome() {\n  return <h1>Welcome</h1>;\n}\ntest('renders the heading', () => {\n  render(<Welcome />);\n  expect(screen.getByRole('heading', { name: 'Welcome' })).toBeInTheDocument();\n});",
          "walkthrough": [
            "Step 1: Import the tools for rendering and searching the page.",
            "Step 2: Define the small component this test will render.",
            "Step 3: Return a heading with a readable name.",
            "Step 4: Start a test for the visible heading.",
            "Step 5: Render the component in the default container inside document.body.",
            "Step 6: Find the named heading through screen and check its presence.",
            "Step 7: Output: Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Update props and remove the component",
          "language": "jsx",
          "environment": "node",
          "code": "import { render, screen } from '@testing-library/react';\nfunction Greeting({ name }) {\n  return <h1>Hello, {name}</h1>;\n}\ntest('shows new props and can be removed', () => {\n  const { rerender, unmount } = render(<Greeting name=\"Sam\" />);\n  expect(screen.getByRole('heading', { name: 'Hello, Sam' })).toBeInTheDocument();\n  rerender(<Greeting name=\"Lee\" />);\n  expect(screen.getByRole('heading', { name: 'Hello, Lee' })).toBeInTheDocument();\n  expect(screen.queryByRole('heading', { name: 'Hello, Sam' })).not.toBeInTheDocument();\n  unmount();\n  expect(screen.queryByRole('heading')).not.toBeInTheDocument();\n});",
          "walkthrough": [
            "Step 1: Import render and screen for the test.",
            "Step 2: Define a component that receives a name prop.",
            "Step 3: Show that name as part of the visible heading.",
            "Step 4: Start a test that checks changing input and removal.",
            "Step 5: Render the initial greeting and keep the update and removal functions.",
            "Step 6: Check that the initial name appears in the heading.",
            "Step 7: Update the existing component with another name.",
            "Step 8: Check that the new name appears.",
            "Step 9: Check that the old heading is gone using a query that permits absence.",
            "Step 10: Remove the rendered component.",
            "Step 11: Check that no heading remains in the document.",
            "Step 12: Output: Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "render creates a container in document.body by default.",
        "screen searches document.body without a container argument.",
        "Use render, find an element, then assert.",
        "Configure Jest with the jsdom environment.",
        "Standard Jest imports provide automatic cleanup.",
        "rerender updates props; unmount removes the component."
      ],
      "commonMistakes": [
        "Using the default Node environment leaves document unavailable.",
        "Forgetting the shared jest-dom import leaves its assertions unavailable.",
        "Calling render twice to change props creates separate rendered trees."
      ],
      "links": [
        {
          "title": "React Testing Library API",
          "url": "https://testing-library.com/docs/react-testing-library/api/",
          "kind": "article",
          "language": "English",
          "why": "Small examples explain render, rerender, unmount, and cleanup."
        }
      ]
    },
    {
      "topicId": "rtl-queries",
      "summary": "Choose queries by what you expect to exist and when it should appear. Start with a role and name that describe the control.",
      "syntax": [
        {
          "title": "Find a named control",
          "language": "javascript",
          "code": "const button = screen.getByRole('button', { name: 'Save' });\nexpect(button).toBeInTheDocument();",
          "parts": [
            {
              "part": "screen.getByRole",
              "meaning": "Finds one currently matching element or throws."
            },
            {
              "part": "'button'",
              "meaning": "Selects the element’s purpose."
            },
            {
              "part": "{ name: 'Save' }",
              "meaning": "Narrows the match to this accessible name."
            }
          ]
        },
        {
          "title": "Check absence or wait for appearance",
          "language": "javascript",
          "code": "expect(screen.queryByText('Error')).not.toBeInTheDocument();\nconst message = await screen.findByText('Ready');",
          "parts": [
            {
              "part": "screen.queryByText",
              "meaning": "Returns null when no text matches, allowing an absence check."
            },
            {
              "part": "await screen.findByText",
              "meaning": "Waits until exactly one matching element is found or the wait fails."
            }
          ]
        },
        {
          "title": "Choose text matching rules",
          "language": "javascript",
          "code": "const exact = screen.getByText('Ready', { exact: true });\nconst flexible = screen.getByText(/ready/i);",
          "parts": [
            {
              "part": "{ exact: true }",
              "meaning": "Requires the complete normalized text to match the string with the same case."
            },
            {
              "part": "/ready/i",
              "meaning": "Matches text containing ready without caring about letter case."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Choose the question first",
          "points": [
            "Think of checking a shop counter for an order. You might expect it now, expect an empty counter, or wait for delivery.",
            "Queries express those different expectations in code. Choose the family before writing the assertion, because each family treats a missing element differently.",
            "Use getByRole when exactly one element should already exist on the page, such as the heading shown immediately after rendering. It returns that element without waiting, but throws when nothing matches or several elements match, making an unexpected page fail clearly.",
            "Use queryByRole for one element that may be absent. It returns null when nothing matches, but still throws when several elements match."
          ]
        },
        {
          "heading": "Wait or collect several elements",
          "points": [
            "Use findByRole when one element should appear later, such as a saved message produced after a local promise finishes its work. It returns a promise rather than the element itself, so await its result before checking the message or clicking the control.",
            "findBy retries until exactly one match appears or waiting fails. Persistent missing or multiple matches reject the promise rather than returning null.",
            "The All variants return arrays of elements, letting you check how many controls exist rather than selecting one arbitrary matching control. getAllByRole requires at least one match, while queryAllByRole returns an empty array when there are none, allowing an empty collection check.",
            "findAllByRole waits for at least one match and resolves to an array. It does not automatically wait for your desired number of matches."
          ]
        },
        {
          "heading": "Start with purpose and name",
          "points": [
            "Prefer getByRole with the name option, such as button and Save. This describes a control in terms someone can recognize while using it.",
            "A real button element has the button role without an added role attribute. Its text commonly supplies its accessible name for this lookup.",
            "The name option separates controls sharing a role, such as Save and Cancel, and makes the intended action clear when reading failures. Labels and naming attributes can also supply accessible names, so the identifying name need not always come from visible text inside elements.",
            "By default, role queries exclude elements normally hidden from assistive tools. A failed lookup can reveal missing naming or unsuitable page markup."
          ]
        },
        {
          "heading": "Follow the query priority",
          "points": [
            "After a named role, prefer getByLabelText for a field’s label. Then consider getByPlaceholderText, though hint text should never replace a proper label.",
            "Next consider getByText for readable content, then getByDisplayValue for a form field’s current value. Choose the clue relevant to your expected behavior.",
            "Then consider getByAltText for supported alternative text, followed by getByTitle for the title attribute. A title is not always available to users.",
            "Use getByTestId last; it reads data-testid, a testing label people do not encounter when they read or interact with the page. Prefer improving missing labels before adding testing labels, because a test ID can find a control that people still cannot identify."
          ]
        },
        {
          "heading": "Control how text matches",
          "points": [
            "String text matches are exact and case sensitive by default. For getByText, exact: false allows a partial string match without requiring matching case.",
            "A regular expression is a pattern for matching text. /save/i matches text containing save in any letter case; /^Save$/ requires exactly Save.",
            "The exact option does not change a regular expression. Choose pattern boundaries deliberately, because /save/i can match Save draft as well as Save.",
            "Text matching normally trims surrounding whitespace and collapses repeated whitespace. Start with simple text rather than copying indentation from component markup into assertions."
          ]
        },
        {
          "heading": "Read failures and repair the question",
          "points": [
            "“Unable to find an accessible element with the role” means the requested role lookup failed. Check rendering, spelling, naming, and whether the element appears later.",
            "When several elements match, narrow the name or use an All query if several are expected. Do not choose an arbitrary match to silence failure.",
            "For an absent error, getByText throws before a negative assertion runs. Replace it with queryByText so the assertion receives null and checks absence.",
            "Return to the counter comparison: queryBy checks an empty counter, while getBy checks the displayed order. findBy waits for an order to arrive."
          ]
        }
      ],
      "terms": [
        {
          "term": "getBy",
          "meaning": "getBy queries immediately require exactly one matching element."
        },
        {
          "term": "queryBy",
          "meaning": "queryBy queries allow no match by returning null."
        },
        {
          "term": "findBy",
          "meaning": "findBy queries return promises that wait for exactly one matching element."
        },
        {
          "term": "All variants",
          "meaning": "All variants return arrays instead of a single element."
        },
        {
          "term": "regular expression",
          "meaning": "A regular expression is a pattern for matching text."
        },
        {
          "term": "data-testid",
          "meaning": "data-testid is an element attribute used as a testing label."
        }
      ],
      "examples": [
        {
          "title": "Find one named button",
          "language": "jsx",
          "environment": "node",
          "code": "import { render, screen } from '@testing-library/react';\nfunction Actions() {\n  return <><button>Save</button><button>Cancel</button></>;\n}\ntest('finds the save action', () => {\n  render(<Actions />);\n  expect(screen.getByRole('button', { name: /^Save$/ })).toBeInTheDocument();\n  expect(screen.getAllByRole('button')).toHaveLength(2);\n});",
          "walkthrough": [
            "Step 1: Import tools for rendering and looking up elements.",
            "Step 2: Define a component containing two actions.",
            "Step 3: Return two buttons with different names.",
            "Step 4: Start a test for a specific action and the button collection.",
            "Step 5: Render both controls onto the page.",
            "Step 6: Find the button whose name is exactly Save and check its presence.",
            "Step 7: Collect all buttons and check there are two.",
            "Step 8: Output: Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Wait for a local result",
          "language": "jsx",
          "environment": "node",
          "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction OrderStatus() {\n  const [ready, setReady] = useState(false);\n  useEffect(() => { Promise.resolve().then(() => setReady(true)); }, []);\n  return <><h1>Order</h1>{ready && <p>Ready for pickup</p>}</>;\n}\ntest('waits for the ready message', async () => {\n  render(<OrderStatus />);\n  expect(screen.getByRole('heading', { name: 'Order' })).toBeInTheDocument();\n  expect(screen.queryByText('Payment failed')).not.toBeInTheDocument();\n  const message = await screen.findByText(/^ready for pickup$/i);\n  expect(message).toBeInTheDocument();\n});",
          "walkthrough": [
            "Step 1: Import hooks for a local result that arrives after rendering.",
            "Step 2: Import rendering and page query tools.",
            "Step 3: Define the order status component.",
            "Step 4: Start with the result not ready.",
            "Step 5: Schedule a state update through a resolved promise without network access.",
            "Step 6: Return an immediate heading and a message that appears when ready.",
            "Step 7: Start an async test so it can await the message.",
            "Step 8: Render the initial order status.",
            "Step 9: Check the heading that should exist immediately.",
            "Step 10: Check that an unrelated failure message is absent.",
            "Step 11: Wait for the complete ready message, ignoring letter case.",
            "Step 12: Check that the returned message belongs to the document.",
            "Step 13: Output: Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Fix a query that throws for absence",
          "language": "jsx",
          "environment": "node",
          "code": "import { render, screen } from '@testing-library/react';\nfunction Notice() {\n  return <p>All changes saved</p>;\n}\ntest('demonstrates the wrong absence query', () => {\n  render(<Notice />);\n  expect(() => screen.getByRole('alert')).toThrow();\n});\ntest('checks absence with the correct query', () => {\n  render(<Notice />);\n  expect(screen.queryByRole('alert')).not.toBeInTheDocument();\n});",
          "walkthrough": [
            "Step 1: Import the tools for rendering and searching.",
            "Step 2: Define a component that has no alert.",
            "Step 3: Return an ordinary success message.",
            "Step 4: Start a demonstration of the bug; expecting the thrown error keeps this demonstration passing.",
            "Step 5: Render the message without an alert.",
            "Step 6: Confirm getByRole throws, which would interrupt a direct negative presence assertion.",
            "Step 7: Start the repaired absence test.",
            "Step 8: Render a fresh copy of the message.",
            "Step 9: Use queryByRole so null reaches the negative assertion and absence is checked.",
            "Step 10: Output: Tests: 2 passed, 2 total."
          ],
          "output": "Tests: 2 passed, 2 total"
        }
      ],
      "keyPoints": [
        "getBy requires one match immediately.",
        "queryBy permits absence but rejects multiple matches.",
        "findBy returns a promise and waits for one match.",
        "All variants return arrays; queryAllBy allows an empty array.",
        "Prefer a role and accessible name, with test IDs last.",
        "Use queryBy for immediate absence assertions."
      ],
      "commonMistakes": [
        "Using getBy in a negative presence assertion throws before the assertion can check absence.",
        "Forgetting await on findBy leaves a promise instead of an element.",
        "Using a broad text pattern can accidentally match several elements.",
        "Replacing a missing accessible name with a test ID can hide a usability problem."
      ],
      "links": [
        {
          "title": "About Queries",
          "url": "https://testing-library.com/docs/queries/about/",
          "kind": "article",
          "language": "English",
          "why": "Explains query families, matching, and the recommended priority in one place."
        }
      ]
    },
    {
      "topicId": "rtl-user-event",
      "summary": "userEvent simulates actions such as clicking, typing, and moving through fields. Await each action before checking its visible result.",
      "syntax": [
        {
          "title": "Start a session and interact",
          "language": "javascript",
          "code": "const user = userEvent.setup();\nawait user.click(button);\nawait user.type(input, 'Sam{Enter}');",
          "parts": [
            {
              "part": "userEvent.setup()",
              "meaning": "Creates a session that tracks interaction state for this test."
            },
            {
              "part": "await user.click(button)",
              "meaning": "Clicks the target and waits for the interaction to finish."
            },
            {
              "part": "'Sam{Enter}'",
              "meaning": "Types Sam and presses Enter."
            }
          ]
        },
        {
          "title": "Edit and move through controls",
          "language": "javascript",
          "code": "await user.clear(input);\nawait user.keyboard('{Enter}');\nawait user.tab();\nawait user.selectOptions(select, 'express');",
          "parts": [
            {
              "part": "user.clear(input)",
              "meaning": "Removes the current text from an editable control."
            },
            {
              "part": "user.keyboard('{Enter}')",
              "meaning": "Presses Enter at the current keyboard target."
            },
            {
              "part": "user.tab()",
              "meaning": "Moves focus forward through controls."
            },
            {
              "part": "user.selectOptions(select, 'express')",
              "meaning": "Chooses an option whose value is express."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Describe a person’s action",
          "points": [
            "Imagine a customer filling out an order slip. They move to a field, type details, and press a button to submit it.",
            "userEvent describes those actions in your test. Create a fresh session with userEvent.setup() inside each test, preferably before rendering the component.",
            "A session keeps interaction state, such as held keys, across calls. Keep the returned user object and use it for that test’s actions.",
            "Import userEvent from @testing-library/user-event. Import render and screen separately, because they create the page and find the controls you will use."
          ]
        },
        {
          "heading": "Click and type in order",
          "points": [
            "await user.click(button) performs a click interaction. A normal click can include hovering, focusing, and clicking, matching more of a person’s actions.",
            "Focus means the element currently receives keyboard input. await user.type(input, \"Sam\") normally clicks the field first, then types characters into it.",
            "await user.clear(input) removes existing text from an editable field. Clear before typing replacement text when the old value should disappear completely.",
            "Like the customer’s order slip, inspect what the field contains after editing. toHaveValue checks that displayed control value against your expected value."
          ]
        },
        {
          "heading": "Use keys and other controls",
          "points": [
            "await user.keyboard(\"{Enter}\") sends Enter to the current keyboard target. Braces mark special keys, rather than the literal letters of their names.",
            "You can also write user.type(input, \"Sam{Enter}\") to type text and then press Enter. Which behavior follows depends on the component.",
            "await user.tab() moves focus forward through controls. Use toHaveFocus to check which control now receives keyboard input after that movement.",
            "await user.selectOptions(select, \"express\") chooses an option by value in a select element. Check its value or the resulting visible behavior afterward."
          ]
        },
        {
          "heading": "Wait before checking the result",
          "points": [
            "The user interaction methods return promises. Make the test async and await each call, so later assertions follow the completed interaction.",
            "A typical bug omits await before user.click and immediately checks changed text. That check can run before the click updates the component.",
            "Fix the sequence with await user.click, followed by the assertion. If another asynchronous task later produces content, await a findBy query for it.",
            "fireEvent is a low-level tool that dispatches a chosen event directly. Prefer userEvent for supported interactions because it models their fuller sequence."
          ]
        },
        {
          "heading": "Choose useful checks",
          "points": [
            "Check the visible result of each important action. A completed click alone does not prove that the component did the right thing.",
            "Use a small sequence when several controls work together. The delivery example checks edited values, keyboard focus, and the final confirmation."
          ]
        }
      ],
      "terms": [
        {
          "term": "userEvent",
          "meaning": "userEvent simulates interactions with page controls."
        },
        {
          "term": "session",
          "meaning": "A session keeps interaction state across calls in one test."
        },
        {
          "term": "focus",
          "meaning": "Focus identifies the element currently receiving keyboard input."
        },
        {
          "term": "special key",
          "meaning": "A special key is a named keyboard action such as Enter or Tab."
        },
        {
          "term": "fireEvent",
          "meaning": "fireEvent directly dispatches a chosen event on an element."
        }
      ],
      "examples": [
        {
          "title": "Await a click",
          "language": "jsx",
          "environment": "node",
          "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>Count {count}</button>;\n}\ntest('increments after clicking', async () => {\n  const user = userEvent.setup();\n  render(<Counter />);\n  await user.click(screen.getByRole('button', { name: 'Count 0' }));\n  expect(screen.getByRole('button', { name: 'Count 1' })).toBeInTheDocument();\n});",
          "walkthrough": [
            "Step 1: Import state for the counter component.",
            "Step 2: Import rendering and query tools.",
            "Step 3: Import the interaction library.",
            "Step 4: Define a button component that counts clicks.",
            "Step 5: Start the count at zero.",
            "Step 6: Display the count and increase it when clicked.",
            "Step 7: Start an async test so the click can be awaited.",
            "Step 8: Create a session for this test.",
            "Step 9: Render the counter.",
            "Step 10: Await the click; omitting await here causes the timing bug described in the notes.",
            "Step 11: Check the new visible count after the awaited interaction.",
            "Step 12: Output: Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Edit a delivery form with the keyboard",
          "language": "jsx",
          "environment": "node",
          "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction DeliveryForm() {\n  const [saved, setSaved] = useState(false);\n  return <form onSubmit={event => { event.preventDefault(); setSaved(true); }}>\n    <label>Name<input defaultValue=\"Guest\" /></label>\n    <label>Delivery<select defaultValue=\"standard\"><option value=\"standard\">Standard</option><option value=\"express\">Express</option></select></label>\n    <button>Save</button>{saved && <p>Delivery saved</p>}\n  </form>;\n}\ntest('edits fields and submits with Enter', async () => {\n  const user = userEvent.setup();\n  render(<DeliveryForm />);\n  const name = screen.getByRole('textbox', { name: 'Name' });\n  await user.clear(name);\n  await user.type(name, 'Sam');\n  expect(name).toHaveValue('Sam');\n  await user.tab();\n  const delivery = screen.getByRole('combobox', { name: 'Delivery' });\n  expect(delivery).toHaveFocus();\n  await user.selectOptions(delivery, 'express');\n  expect(delivery).toHaveValue('express');\n  await user.tab();\n  expect(screen.getByRole('button', { name: 'Save' })).toHaveFocus();\n  await user.keyboard('{Enter}');\n  expect(screen.getByText('Delivery saved')).toBeInTheDocument();\n});",
          "walkthrough": [
            "Step 1: Import state for remembering successful submission.",
            "Step 2: Import rendering and query helpers.",
            "Step 3: Import the interaction library.",
            "Step 4: Define a small delivery form.",
            "Step 5: Start with no saved confirmation.",
            "Step 6: Return a form that prevents page navigation and records submission.",
            "Step 7: Add a labeled text field with an initial value.",
            "Step 8: Add a labeled select containing two delivery choices.",
            "Step 9: Add a submit button and a conditional confirmation.",
            "Step 10: Finish the form markup.",
            "Step 11: Start an async test for the editing and submission steps.",
            "Step 12: Create an interaction session before rendering.",
            "Step 13: Render the delivery form.",
            "Step 14: Find the name field by role and label.",
            "Step 15: Remove its initial text and wait for completion.",
            "Step 16: Type the replacement name and wait for completion.",
            "Step 17: Check the field’s new value.",
            "Step 18: Move focus to the next control.",
            "Step 19: Find the delivery select through its combobox role and label.",
            "Step 20: Check that keyboard focus reached the select.",
            "Step 21: Choose the express option and wait.",
            "Step 22: Check the selected value.",
            "Step 23: Move focus forward to the submit button.",
            "Step 24: Check that the save button receives keyboard input.",
            "Step 25: Press Enter to activate the focused button.",
            "Step 26: Check the visible submission confirmation.",
            "Step 27: Output: Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "Create a fresh userEvent.setup session per test.",
        "Await clicks, typing, clearing, keys, tabs, and selections.",
        "user.type normally clicks the target before typing.",
        "user.keyboard uses the current keyboard target.",
        "Braces describe special keys such as {Enter}.",
        "Use fireEvent for specific low-level events when needed."
      ],
      "commonMistakes": [
        "Omitting await can make an assertion run before the interaction updates the component.",
        "Typing replacement text without clearing can append to the existing value.",
        "Sending keyboard input before focusing the intended control can affect the wrong target."
      ],
      "links": [
        {
          "title": "Introduction to user-event",
          "url": "https://testing-library.com/docs/user-event/intro/",
          "kind": "article",
          "language": "English",
          "why": "Introduces setup and explains why interactions include more than one event."
        }
      ]
    },
    {
      "topicId": "rtl-forms",
      "summary": "Test a form by filling its fields and submitting it. Check both the values sent and the help shown after mistakes.",
      "syntax": [
        {
          "title": "Fill and submit",
          "language": "javascript",
          "code": "const user = userEvent.setup();\nconst field = screen.getByLabelText('Name');\nawait user.type(field, 'Mira');\nawait user.click(screen.getByRole('button', { name: 'Save' }));",
          "parts": [
            {
              "part": "userEvent.setup()",
              "meaning": "Creates the user interaction helper."
            },
            {
              "part": "screen.getByLabelText('Name')",
              "meaning": "Finds the field connected to the Name label."
            },
            {
              "part": "await user.type(field, 'Mira')",
              "meaning": "Types text and waits for the interaction."
            },
            {
              "part": "await user.click(screen.getByRole('button', { name: 'Save' }))",
              "meaning": "Clicks the submit button and waits for the interaction."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Start at the field",
          "points": [
            "Treat a form like a paper order slip at a counter. Fill the named boxes before handing it over for checking.",
            "A label is text connected to a form field. Use getByLabelText to find the field through that connection.",
            "Connect a label with htmlFor and the matching input id, or place the input inside the label. Plain nearby text is insufficient.",
            "A placeholder is a hint inside an empty field. Prefer its label because hints can change or disappear while someone types, even though the field still serves the same purpose."
          ]
        },
        {
          "heading": "Fill and send",
          "points": [
            "Create userEvent.setup inside the test, then await user.type for each text field. Awaiting keeps subsequent checks behind the interaction.",
            "Click a submit button with user.click, or press Enter from a suitable focused input with user.keyboard. Check the same submission result.",
            "Pass jest.fn as onSubmit and check toHaveBeenCalledWith against the expected values. This checks what leaves the form, like the completed slip.",
            "Controlled inputs receive values from React state; uncontrolled inputs keep values in their elements. Fill and submit either through the same user actions."
          ]
        },
        {
          "heading": "Check helpful errors",
          "points": [
            "Validation means checking whether entered values meet a rule. First submit wrong or empty values and check the visible explanation.",
            "Also check that onSubmit was not called after the wrong submission. An error message alone cannot prove the form blocked sending.",
            "Fix the value and check that the message disappears when the component promises. Some forms clear errors while typing; others require another submit, so match the intended behavior rather than assuming either pattern.",
            "The larger example clears its custom error during typing and uses noValidate to bypass browser validation. This keeps its message under component control."
          ]
        },
        {
          "heading": "Choose values clearly",
          "points": [
            "Click a checkbox to switch its selection, then use toBeChecked. A checkbox represents an independent yes or no choice in the form.",
            "Click a radio button to choose one option from a group sharing a name. Check the new selection and the previous option.",
            "A typical test bug finds Name through its placeholder. Replace getByPlaceholderText with getByLabelText, preserving a test focused on the field purpose.",
            "Check important submitted choices alongside text values, using the callback arguments. Avoid reading internal state because users can only change the visible controls."
          ]
        }
      ],
      "terms": [
        {
          "term": "label",
          "meaning": "Text connected to a field identifies what someone should enter."
        },
        {
          "term": "placeholder",
          "meaning": "A hint appears inside an empty field."
        },
        {
          "term": "validation",
          "meaning": "Rules decide whether entered values can be accepted."
        },
        {
          "term": "controlled input",
          "meaning": "React state supplies the displayed input value."
        },
        {
          "term": "uncontrolled input",
          "meaning": "The input element keeps its current value."
        },
        {
          "term": "radio group",
          "meaning": "Radio buttons sharing a name allow one selected choice."
        }
      ],
      "examples": [
        {
          "title": "Submit with Enter",
          "language": "jsx",
          "environment": "node",
          "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction NameForm({ onSubmit }) {\n  return <form onSubmit={e => { e.preventDefault(); onSubmit(e.currentTarget.elements.person.value); }}>\n    <label>Name<input name=\"person\" placeholder=\"Your name\" /></label><button>Save</button></form>;\n}\ntest('sends the named value', async () => {\n  const user = userEvent.setup();\n  const onSubmit = jest.fn();\n  render(<NameForm onSubmit={onSubmit} />);\n  await user.type(screen.getByLabelText('Name'), 'Mira');\n  await user.keyboard('{Enter}');\n  expect(onSubmit).toHaveBeenCalledWith('Mira');\n});",
          "walkthrough": [
            "Step 1: Import rendering and page lookup helpers.",
            "Step 2: Import realistic user interactions.",
            "Step 3: Define a form accepting a submission callback.",
            "Step 4: Prevent navigation and send the current named input value.",
            "Step 5: Connect Name to the input and provide a submit button.",
            "Step 6: Start an asynchronous submission test.",
            "Step 7: Create a fresh user helper.",
            "Step 8: Record submitted values with a mock callback.",
            "Step 9: Render the form with the recording callback.",
            "Step 10: Find the input by its label and type a name.",
            "Step 11: Press Enter while the text input has focus to submit.",
            "Step 12: Check that submission delivered the entered name.",
            "Step 13: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Validate and submit preferences",
          "language": "jsx",
          "environment": "node",
          "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction Preferences({ onSubmit }) {\n  const [name, setName] = useState(''), [error, setError] = useState(false);\n  function submit(e) { e.preventDefault(); const fields = e.currentTarget.elements;\n    if (!name.trim()) return setError(true);\n    onSubmit({ name, news: fields.news.checked, plan: fields.plan.value }); }\n  return <form noValidate onSubmit={submit}>\n    <label>Name<input value={name} onChange={e => { setName(e.target.value); setError(false); }} /></label>\n    <label>News<input name=\"news\" type=\"checkbox\" /></label>\n    <label>Basic<input name=\"plan\" type=\"radio\" value=\"basic\" defaultChecked /></label>\n    <label>Plus<input name=\"plan\" type=\"radio\" value=\"plus\" /></label>\n    {error && <p role=\"alert\">Name required</p>}<button>Save</button></form>;\n}\ntest('fixes an error and sends choices', async () => {\n  const user = userEvent.setup(), onSubmit = jest.fn(); render(<Preferences onSubmit={onSubmit} />);\n  await user.click(screen.getByRole('button', { name: 'Save' }));\n  expect(screen.getByRole('alert')).toHaveTextContent('Name required'); expect(onSubmit).not.toHaveBeenCalled();\n  await user.type(screen.getByLabelText('Name'), 'Mira');\n  expect(screen.queryByRole('alert')).not.toBeInTheDocument();\n  await user.click(screen.getByLabelText('News')); await user.click(screen.getByLabelText('Plus'));\n  expect(screen.getByLabelText('News')).toBeChecked(); expect(screen.getByLabelText('Plus')).toBeChecked();\n  expect(screen.getByLabelText('Basic')).not.toBeChecked();\n  await user.click(screen.getByRole('button', { name: 'Save' }));\n  expect(onSubmit).toHaveBeenCalledWith({ name: 'Mira', news: true, plan: 'plus' });\n});",
          "walkthrough": [
            "Step 1: Import state for the name and error.",
            "Step 2: Import rendering and page lookup helpers.",
            "Step 3: Import user interactions.",
            "Step 4: Define a preferences form with a callback.",
            "Step 5: Keep the name and validation error in state.",
            "Step 6: Prevent navigation and read the submitted controls.",
            "Step 7: Block an empty name and show an error.",
            "Step 8: Send the name, checkbox value, and selected radio value.",
            "Step 9: Use custom validation through the submit handler.",
            "Step 10: Connect the controlled name input and clear errors during editing.",
            "Step 11: Add an independent news checkbox.",
            "Step 12: Add the initially selected Basic radio choice.",
            "Step 13: Add the alternate Plus choice in the same group.",
            "Step 14: Show the error when needed and provide submission.",
            "Step 15: Start a test covering correction and successful submission.",
            "Step 16: Create the user and recording callback, then render the form.",
            "Step 17: Submit before entering a name.",
            "Step 18: Check the error text and confirm sending was blocked.",
            "Step 19: Correct the name through its label.",
            "Step 20: Check that editing removed the error.",
            "Step 21: Select news and switch the plan to Plus.",
            "Step 22: Check both selected controls.",
            "Step 23: Check that switching plans deselected Basic.",
            "Step 24: Submit the corrected form.",
            "Step 25: Check every submitted value.",
            "Step 26: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "Find fields through connected labels.",
        "Await typing, clicking, and keyboard interactions.",
        "Check callback arguments after submission.",
        "Test rejected values and correction.",
        "Use clicks and toBeChecked for selection controls."
      ],
      "commonMistakes": [
        "Using a placeholder lookup when a connected label identifies the field better.",
        "Checking an error without proving submission was blocked.",
        "Changing input values directly instead of using user interactions."
      ],
      "links": [
        {
          "title": "ByLabelText",
          "url": "https://testing-library.com/docs/queries/bylabeltext/",
          "kind": "article",
          "language": "English",
          "why": "Shows small examples of labels connected to inputs."
        }
      ]
    },
    {
      "topicId": "rtl-jest-dom",
      "summary": "jest-dom adds assertions that describe page elements directly. They make checks and failures easier to understand.",
      "syntax": [
        {
          "title": "Load and use page assertions",
          "language": "javascript",
          "code": "import '@testing-library/jest-dom';\nexpect(screen.getByRole('button', { name: 'Save' })).toBeEnabled();\nexpect(screen.queryByText('Error')).not.toBeInTheDocument();",
          "parts": [
            {
              "part": "import '@testing-library/jest-dom'",
              "meaning": "Adds page element assertions, usually through a shared setup file."
            },
            {
              "part": "toBeEnabled()",
              "meaning": "Checks that the control is not disabled under supported HTML rules."
            },
            {
              "part": "screen.queryByText('Error')",
              "meaning": "Returns null when the error text is absent."
            },
            {
              "part": "not.toBeInTheDocument()",
              "meaning": "Checks that the element is absent from the document."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Say what you check",
          "points": [
            "Think of an inspector with a clear checklist for a shop window. Each assertion should name one thing the inspector can check.",
            "jest-dom supplies extra element matchers for Jest. Import @testing-library/jest-dom once in setupFilesAfterEnv, the setup file Jest runs before each test file.",
            "You can also import it directly in a test file when only that file needs these assertions. If the import never runs, Jest does not know these extra assertions.",
            "The DOM is the page represented as connected elements. toBeInTheDocument checks that an element belongs to that document, including visually hidden elements."
          ]
        },
        {
          "heading": "Presence and visibility",
          "points": [
            "Use toBeVisible when the requirement concerns visibility under supported element and style rules. A present element can still be hidden with display: none.",
            "Use queryByText with not.toBeInTheDocument for absence. getByText throws for missing text before the absence assertion can explain your intended check.",
            "toBeDisabled checks supported HTML disabled behavior, including disabled fieldsets. toBeEnabled checks its opposite; neither treats aria-disabled alone as native disabling.",
            "These checks describe separate facts, like the window checklist. A visible button can still be disabled, so select the fact your requirement needs."
          ]
        },
        {
          "heading": "Values and identity",
          "points": [
            "toHaveTextContent checks text within an element, including descendants. Its default string check allows matching part of the text rather than requiring exact equality.",
            "toHaveValue checks the current value of supported controls. For checkboxes and radio buttons, use toBeChecked to express their selected state instead.",
            "An attribute is a named setting written on an element. toHaveAttribute checks settings such as href, while toHaveClass checks class names.",
            "Focus identifies the element currently receiving keyboard input. toHaveFocus checks it; toHaveAccessibleName checks the readable name exposed to assistive tools."
          ]
        },
        {
          "heading": "Useful failure messages",
          "points": [
            "toHaveTextContent reports the expected text alongside the received content. Reading element.textContent with toBe often loses this clearer expression of intent.",
            "A typical weak check is expect(queryByText(...)).toBeTruthy(). It checks only whether something was returned and gives little explanation when nothing matches.",
            "Replace that check with expect(screen.queryByText(...)).toBeInTheDocument(). For content inside a known element, choose toHaveTextContent so the failure identifies the changed text.",
            "Class assertions suit styling contracts, but avoid checking every class automatically. Prefer visible behavior unless a particular class is itself part of the requirement, such as a selected navigation item."
          ]
        }
      ],
      "terms": [
        {
          "term": "jest-dom",
          "meaning": "A library adds assertions written for page elements."
        },
        {
          "term": "DOM",
          "meaning": "The page is represented as connected elements."
        },
        {
          "term": "setupFilesAfterEnv",
          "meaning": "Jest loads these setup files before running each test file."
        },
        {
          "term": "attribute",
          "meaning": "A named setting on an element supplies extra information."
        },
        {
          "term": "focus",
          "meaning": "The focused element currently receives keyboard input."
        }
      ],
      "examples": [
        {
          "title": "Present does not mean visible",
          "language": "jsx",
          "environment": "node",
          "code": "import { render, screen } from '@testing-library/react';\nfunction Notice() {\n  return <><p hidden>Saved</p><button disabled>Save</button></>;\n}\ntest('checks separate page facts', () => {\n  render(<Notice />);\n  expect(screen.getByText('Saved')).toBeInTheDocument();\n  expect(screen.getByText('Saved')).not.toBeVisible();\n  expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();\n  expect(screen.queryByText('Error')).not.toBeInTheDocument();\n});",
          "walkthrough": [
            "Step 1: Import the rendering and lookup helpers.",
            "Step 2: Define a notice component.",
            "Step 3: Return a hidden message and a disabled button.",
            "Step 4: Start a test of independent element facts.",
            "Step 5: Render the notice.",
            "Step 6: Check that the hidden message still belongs to the document.",
            "Step 7: Check that the same message is hidden.",
            "Step 8: Check that the Save button is disabled.",
            "Step 9: Use a nullable lookup to check absence.",
            "Step 10: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Check a completed settings panel",
          "language": "jsx",
          "environment": "node",
          "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction Settings() {\n  return <section aria-label=\"Settings\"><h2>Profile saved</h2>\n    <label>Name<input defaultValue=\"Mira\" /></label>\n    <label>News<input type=\"checkbox\" defaultChecked /></label>\n    <a href=\"/profile\" className=\"primary\">Open profile</a><button>Save</button></section>;\n}\ntest('describes the settings elements', async () => {\n  const user = userEvent.setup(); render(<Settings />);\n  expect(screen.getByRole('heading')).toHaveTextContent('Profile saved');\n  const field = screen.getByLabelText('Name');\n  expect(field).toHaveValue('Mira');\n  await user.click(field); expect(field).toHaveFocus();\n  expect(field).toHaveAccessibleName('Name');\n  expect(screen.getByLabelText('News')).toBeChecked();\n  const link = screen.getByRole('link', { name: 'Open profile' });\n  expect(link).toHaveAttribute('href', '/profile'); expect(link).toHaveClass('primary');\n  expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled();\n  // Weak: expect(screen.queryByText('Profile saved')).toBeTruthy();\n  expect(screen.queryByText('Profile saved')).toBeInTheDocument();\n});",
          "walkthrough": [
            "Step 1: Import rendering and page lookups.",
            "Step 2: Import user interactions for checking focus.",
            "Step 3: Define a settings panel.",
            "Step 4: Start a named section and include its heading.",
            "Step 5: Provide an uncontrolled name input.",
            "Step 6: Provide an initially checked news option.",
            "Step 7: Add a profile link and an enabled save button.",
            "Step 8: Start an asynchronous test for the panel.",
            "Step 9: Create a user helper and render the panel.",
            "Step 10: Check heading text with a descriptive matcher.",
            "Step 11: Find the name field once for later checks.",
            "Step 12: Check its current value.",
            "Step 13: Click the field and check keyboard focus.",
            "Step 14: Check the readable field name.",
            "Step 15: Check the initial checkbox state.",
            "Step 16: Find the profile link through its name.",
            "Step 17: Check the destination and required styling class.",
            "Step 18: Check that saving is enabled.",
            "Step 19: Show the weaker truthiness assertion as a comment.",
            "Step 20: Replace the weak check with a descriptive presence assertion.",
            "Step 21: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "Import jest-dom before using its assertions.",
        "Presence, visibility, and enabled state are different checks.",
        "Use nullable lookups when checking absence.",
        "Prefer an assertion that names the expected element property.",
        "Use toBeChecked for checkbox and radio selection."
      ],
      "commonMistakes": [
        "Treating toBeInTheDocument as proof of visibility.",
        "Using getByText to check missing content.",
        "Using toBeTruthy when a descriptive element assertion explains the requirement."
      ],
      "links": [
        {
          "title": "jest-dom",
          "url": "https://testing-library.com/docs/ecosystem-jest-dom/",
          "kind": "article",
          "language": "English",
          "why": "Introduces element assertions with a short readable example."
        }
      ]
    },
    {
      "topicId": "rtl-async",
      "summary": "Some page changes finish after an interaction ends. Wait for the expected change before checking the final screen.",
      "syntax": [
        {
          "title": "Wait for content",
          "language": "javascript",
          "code": "const message = await screen.findByText('Saved');\nexpect(message).toBeVisible();",
          "parts": [
            {
              "part": "await screen.findByText('Saved')",
              "meaning": "Waits for matching text and returns its element."
            },
            {
              "part": "toBeVisible()",
              "meaning": "Checks the returned message is visible."
            }
          ]
        },
        {
          "title": "Wait for an assertion",
          "language": "javascript",
          "code": "await waitFor(() => {\n  expect(onSaved).toHaveBeenCalledTimes(1);\n});",
          "parts": [
            {
              "part": "waitFor",
              "meaning": "Retries the callback until it stops throwing or reaches its timeout."
            },
            {
              "part": "expect(onSaved).toHaveBeenCalledTimes(1)",
              "meaning": "Fails until the recording callback has received exactly one call."
            }
          ]
        },
        {
          "title": "Wait for removal",
          "language": "javascript",
          "code": "const spinner = screen.getByRole('status');\nawait waitForElementToBeRemoved(spinner);",
          "parts": [
            {
              "part": "screen.getByRole('status')",
              "meaning": "Finds the loading indicator while it still exists."
            },
            {
              "part": "await waitForElementToBeRemoved(spinner)",
              "meaning": "Waits until that existing element leaves the page."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Changes take time",
          "points": [
            "Think of ordering a meal at a counter and receiving a receipt before the kitchen finishes preparing your food. Paying finishes before the food arrives, so checking your tray immediately proves very little about whether your order will arrive.",
            "An asynchronous change finishes later instead of during the current call. A delayed message or request result can change the screen after clicking finishes.",
            "Await user.click so the interaction completes, then wait for its result separately when needed before examining the final message. The click cannot promise every later task has finished, particularly work scheduled for a later timer or request reply.",
            "In these examples, a short timer represents waiting for work. Promise.resolve supplies an already fulfilled promise without contacting any outside service."
          ]
        },
        {
          "heading": "Wait for something to appear",
          "points": [
            "findBy combines a getBy lookup with waitFor waiting. It returns a promise that provides the matching element once the lookup succeeds.",
            "Use await screen.findByText when a message should appear later. Then make a focused assertion about that message, such as its visibility or content.",
            "Use getBy for an element expected right now, such as the initial loading indicator. That check proves the intermediate screen actually appeared.",
            "findBy expects one matching element, just like getBy, and rejects if no unique match appears before its waiting period ends. Waiting cannot fix an ambiguous label or two buttons with the same requested name, so make the lookup specific enough."
          ]
        },
        {
          "heading": "Wait for a condition",
          "points": [
            "waitFor retries your callback until it stops throwing or times out. The default timeout is 1000 milliseconds, which is about one second.",
            "Put assertions only inside the waitFor callback, with lookups needed by those assertions. A failing expect throws, which tells waitFor to retry.",
            "Returning false does not request another attempt because waitFor treats any normal return as a successful completion of its callback. Use expect to describe the condition so the callback throws while the desired result is missing.",
            "Keep clicks, typing, and other actions outside waitFor. Retrying an action could submit twice, hiding a bug or causing an entirely different failure."
          ]
        },
        {
          "heading": "Loading should finish",
          "points": [
            "A loading indicator tells someone that work has started but the result is unavailable. Check it before waiting for the completed screen.",
            "waitForElementToBeRemoved waits for an existing element to leave the document. Pass a spinner element captured while it is still on the page.",
            "The removal helper rejects if its starting element is already absent. When removal may already have happened, use waitFor with an absence assertion.",
            "After loading disappears, also check the expected result instead of ending the test as soon as the busy message leaves. Like the empty counter, missing loading text alone cannot prove the requested meal arrived correctly."
          ]
        },
        {
          "heading": "Understand unfinished updates",
          "points": [
            "act is a React testing helper that processes pending updates before checks. Testing Library wraps many helpers with it so routine tests need less setup.",
            "A not wrapped in act warning means React updated state outside the test’s awareness. Often the test stopped waiting before a delayed result arrived.",
            "Await the expected change with findBy or waitFor and check the finished screen. If warnings remain, inspect unfinished effects or timers instead of suppressing them.",
            "Fake timers replace clock delays: configure userEvent.setup({ advanceTimers: jest.advanceTimersByTime }), advance updates within awaited act, flush pending timers, and restore real timers. Use them when controlling elapsed time matters; these tiny examples use real timers to keep attention on waiting for results."
          ]
        },
        {
          "heading": "Fix an early check",
          "points": [
            "A common bug calls getByText immediately after a click starts delayed work. It fails because the finished message does not yet exist.",
            "The third example comments out that premature assertion and uses findByText instead. Its output belongs to the corrected version, whose test waits for completion.",
            "Choose findBy for one appearing element, waitFor for another eventual assertion, and the removal helper for an element that exists before disappearing.",
            "Avoid arbitrary sleeps as a substitute for observing the page. Waiting for the actual result states the requirement clearly and tolerates normal scheduling differences."
          ]
        }
      ],
      "terms": [
        {
          "term": "asynchronous change",
          "meaning": "A change finishes after the current call completes."
        },
        {
          "term": "findBy",
          "meaning": "A waiting lookup returns the matching element through a promise."
        },
        {
          "term": "waitFor",
          "meaning": "A helper retries a callback until it stops throwing or times out."
        },
        {
          "term": "waitForElementToBeRemoved",
          "meaning": "A helper waits for an existing element to leave the document."
        },
        {
          "term": "act",
          "meaning": "A React testing helper processes pending updates before assertions."
        },
        {
          "term": "fake timers",
          "meaning": "Replacement timers let a test control when scheduled delays finish."
        }
      ],
      "examples": [
        {
          "title": "Wait for delayed text",
          "language": "jsx",
          "environment": "node",
          "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction Greeting() {\n  const [text, setText] = useState('Loading');\n  useEffect(() => { const id = setTimeout(() => setText('Hello'), 5); return () => clearTimeout(id); }, []);\n  return <p>{text}</p>;\n}\ntest('shows the greeting later', async () => {\n  render(<Greeting />);\n  expect(screen.getByText('Loading')).toBeVisible();\n  expect(await screen.findByText('Hello')).toBeVisible();\n});",
          "walkthrough": [
            "Step 1: Import effect and state hooks.",
            "Step 2: Import rendering and page lookups.",
            "Step 3: Define a delayed greeting.",
            "Step 4: Start with a loading message.",
            "Step 5: Schedule Hello after five milliseconds and cancel the timer on unmount.",
            "Step 6: Display the current message.",
            "Step 7: Start an asynchronous test.",
            "Step 8: Render the greeting to start its effect.",
            "Step 9: Check the initial loading state immediately.",
            "Step 10: Wait for Hello, then check visibility.",
            "Step 11: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Wait for loading and a saved callback",
          "language": "jsx",
          "environment": "node",
          "code": "import { useEffect, useState } from 'react';\nimport { render, screen, waitFor, waitForElementToBeRemoved } from '@testing-library/react';\nfunction Receipt({ onReady }) {\n  const [ready, setReady] = useState(false);\n  useEffect(() => { const id = setTimeout(() => { setReady(true); Promise.resolve().then(() => onReady('Ready')); }, 5);\n    return () => clearTimeout(id); }, [onReady]);\n  return ready ? <h2>Receipt ready</h2> : <p role=\"status\">Loading receipt</p>;\n}\ntest('finishes loading and notifies its parent', async () => {\n  const onReady = jest.fn(); render(<Receipt onReady={onReady} />);\n  const spinner = screen.getByRole('status'); expect(spinner).toHaveTextContent('Loading receipt');\n  await waitForElementToBeRemoved(spinner);\n  expect(screen.getByRole('heading')).toHaveTextContent('Receipt ready');\n  await waitFor(() => expect(onReady).toHaveBeenCalledWith('Ready'));\n});",
          "walkthrough": [
            "Step 1: Import the hooks needed for delayed state.",
            "Step 2: Import rendering, lookups, and both waiting helpers.",
            "Step 3: Define a receipt component accepting a notification callback.",
            "Step 4: Start with the receipt unavailable.",
            "Step 5: Schedule completion and a promise-based callback after five milliseconds.",
            "Step 6: Cancel the timer during cleanup and track the callback dependency.",
            "Step 7: Display either the result heading or the loading status.",
            "Step 8: Start an asynchronous loading test.",
            "Step 9: Create the recording callback and render the receipt.",
            "Step 10: Capture the existing spinner and check its loading text.",
            "Step 11: Wait until that spinner leaves the page.",
            "Step 12: Check the completed receipt heading.",
            "Step 13: Retry only the callback assertion until notification is observed.",
            "Step 14: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Fix a premature success check",
          "language": "jsx",
          "environment": "node",
          "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction SaveButton() {\n  const [saved, setSaved] = useState(false);\n  function save() { setTimeout(() => Promise.resolve().then(() => setSaved(true)), 5); }\n  return <><button onClick={save}>Save</button>{saved && <p>Saved</p>}</>;\n}\ntest('waits for the result after clicking', async () => {\n  const user = userEvent.setup(); render(<SaveButton />);\n  await user.click(screen.getByRole('button', { name: 'Save' }));\n  // Bug: expect(screen.getByText('Saved')).toBeVisible();\n  expect(await screen.findByText('Saved')).toBeVisible();\n});",
          "walkthrough": [
            "Step 1: Import state for the saved message.",
            "Step 2: Import rendering and lookups.",
            "Step 3: Import user interactions.",
            "Step 4: Define a save button.",
            "Step 5: Start without a success message.",
            "Step 6: Delay a promise-based state update by five milliseconds.",
            "Step 7: Display the button and the conditional success message.",
            "Step 8: Start the corrected asynchronous test.",
            "Step 9: Create the user helper and render the button.",
            "Step 10: Click Save and await the interaction.",
            "Step 11: Show the premature lookup as a comment because delayed work may still be pending.",
            "Step 12: Fix the check by waiting for Saved before checking visibility.",
            "Step 13: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "Awaiting a click may still leave delayed work pending.",
        "findBy waits for an element to appear.",
        "waitFor retries when its callback throws.",
        "Keep actions outside retry callbacks.",
        "Observe loading before waiting for its removal.",
        "Investigate act warnings by checking unfinished updates."
      ],
      "commonMistakes": [
        "Calling getBy immediately for a delayed result.",
        "Placing a click inside waitFor and accidentally repeating the action.",
        "Returning false from waitFor instead of making an assertion.",
        "Starting a removal wait after the target has already disappeared."
      ],
      "links": [
        {
          "title": "Async Methods",
          "url": "https://testing-library.com/docs/dom-testing-library/api-async/",
          "kind": "article",
          "language": "English",
          "why": "Explains appearance, retrying assertions, and removal with short examples."
        }
      ]
    },
    {
      "topicId": "rtl-mock-api",
      "summary": "Replace requests with predictable replies while keeping the real component. Test what people see during loading, success, failure, and an empty result.",
      "syntax": [
        {
          "title": "Replace fetch and restore it",
          "language": "javascript",
          "code": "const originalFetch = global.fetch;\nbeforeEach(() => {\n  global.fetch = jest.fn().mockResolvedValue({ ok: true, status: 200, json: () => Promise.resolve([]) });\n});\nafterEach(() => {\n  global.fetch = originalFetch;\n  jest.restoreAllMocks();\n});",
          "parts": [
            {
              "part": "originalFetch",
              "meaning": "Keeps the previous fetch value for cleanup."
            },
            {
              "part": "beforeEach",
              "meaning": "Creates a fresh request mock before every test."
            },
            {
              "part": "mockResolvedValue",
              "meaning": "Makes each mock call return a promise containing the supplied reply."
            },
            {
              "part": "json: () => Promise.resolve([])",
              "meaning": "Supplies the response body through an asynchronous method."
            },
            {
              "part": "global.fetch = originalFetch",
              "meaning": "Restores direct assignment because restoreAllMocks cannot undo it."
            }
          ]
        },
        {
          "title": "Provide a fresh request client",
          "language": "jsx",
          "code": "const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });\nrender(<QueryClientProvider client={client}><Results /></QueryClientProvider>);",
          "parts": [
            {
              "part": "new QueryClient",
              "meaning": "Creates a separate cache for this test."
            },
            {
              "part": "retry: false",
              "meaning": "Disables automatic retries for queries using these defaults."
            },
            {
              "part": "QueryClientProvider",
              "meaning": "Makes this client available to components below it."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Control the reply",
          "points": [
            "Imagine checking a shop counter with prepared delivery boxes. You choose which box arrives, while the staff still opens it and serves the customer.",
            "An API is a way for code to request data from another system. The fetch function starts such a request and returns a promise for its response.",
            "Replace global.fetch with jest.fn so no real request leaves the test. The actual component still handles the reply and decides what to display.",
            "This is the fetch boundary, the point where component code asks the outside world for data. Replacing the component would skip that important behavior."
          ]
        },
        {
          "heading": "Build a useful response",
          "points": [
            "mockResolvedValue makes the mock return a fulfilled promise containing your chosen response. Include ok, status, and json to match what the component reads.",
            "The ok property tells whether the response represents success; status is its numeric response code. The json method returns a promise for the decoded body.",
            "A rejected request promise represents a request failure. A response with ok: false still resolves, so the component must check it and throw deliberately.",
            "Supply only the response features this component needs, and keep their shapes realistic. Returning a raw array skips the response reading step and misrepresents fetch."
          ]
        },
        {
          "heading": "Cover the visible states",
          "points": [
            "Check loading immediately after rendering, before awaiting a result. In the first example, the mocked promise finishes later while the initial message remains observable.",
            "For success, wait for returned content and check the request URL with toHaveBeenCalledWith. Include options in that assertion when the component supplies them.",
            "For error, supply a rejected promise or unsuccessful response and wait for a helpful message. Check that loading ends rather than remaining stuck forever.",
            "For empty results, supply an empty array and check the empty message instead of expecting a missing element to prove everything. Empty means the request succeeded without records, which differs from a request failure."
          ]
        },
        {
          "heading": "Keep tests independent",
          "points": [
            "Create a fresh fetch mock in beforeEach, which runs before every test. Previous call counts and response choices should never determine the next test.",
            "Remember the original global.fetch value and restore it after each test. Direct assignment needs direct restoration because restoreAllMocks does not undo plain assignments.",
            "Alternatively, jest.spyOn replaces an existing method while tracking calls. Set a mock response before rendering, and use restoreAllMocks afterward to restore spied methods.",
            "Some test environments lack fetch even when Node provides it, because their available globals can differ from the host process. Assignment works there; spying requires an existing method, so check the environment before choosing."
          ]
        },
        {
          "heading": "Give request caching a home",
          "points": [
            "TanStack Query manages request results for components. A QueryClient holds its cache, which means saved results that can be reused without starting another request.",
            "QueryClientProvider shares one client with the components inside it. Wrap the tested component in this provider so its useQuery call can find the client.",
            "Create a new client for every test and set default query retry to false. Individual query options can override defaults, so avoid explicit retries here.",
            "A retry is another request attempt after failure. Turning retries off makes error tests finish promptly and keeps request counts easier to explain and check."
          ]
        },
        {
          "heading": "Fix replies that leak",
          "points": [
            "A typical bug shares one client between tests, so cached success can appear during an empty-result test. The third example creates its client inside each test.",
            "Each table row becomes a separate test with a new client and fresh fetch mock. The two replies prove the same key does not share saved results.",
            "Clear the client after each test to remove leftover cache work. Component cleanup removes rendered elements, but it does not restore your manually assigned globals.",
            "Like the prepared delivery boxes, controlled replies exercise the real handling code. Keep assertions centered on visible outcomes and the request that triggered them."
          ]
        }
      ],
      "terms": [
        {
          "term": "API",
          "meaning": "Code uses this interface to request data or actions from another system."
        },
        {
          "term": "fetch boundary",
          "meaning": "This is where component code asks an outside system for data."
        },
        {
          "term": "response",
          "meaning": "A request reply contains a status and methods for reading its body."
        },
        {
          "term": "cache",
          "meaning": "Saved results can be reused without requesting them again."
        },
        {
          "term": "QueryClient",
          "meaning": "This object manages request results and their cache."
        },
        {
          "term": "retry",
          "meaning": "Another request attempt follows a failure."
        }
      ],
      "examples": [
        {
          "title": "Load one profile through fetch",
          "language": "jsx",
          "environment": "node",
          "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction Profile() {\n  const [name, setName] = useState('Loading');\n  useEffect(() => { fetch('/profile').then(r => r.json()).then(data => setName(data.name)); }, []);\n  return <p>{name}</p>;\n}\nconst originalFetch = global.fetch;\nbeforeEach(() => { global.fetch = jest.fn().mockResolvedValue({ ok: true, status: 200, json: () => Promise.resolve({ name: 'Mira' }) }); });\nafterEach(() => { global.fetch = originalFetch; jest.restoreAllMocks(); });\ntest('shows loading and the profile name', async () => {\n  render(<Profile />); expect(screen.getByText('Loading')).toBeVisible();\n  expect(await screen.findByText('Mira')).toBeVisible(); expect(global.fetch).toHaveBeenCalledWith('/profile');\n});",
          "walkthrough": [
            "Step 1: Import hooks for loading a profile.",
            "Step 2: Import rendering and page lookups.",
            "Step 3: Define a profile component.",
            "Step 4: Start with a loading message.",
            "Step 5: Fetch the profile, read its body, and store its name.",
            "Step 6: Display loading or the loaded name.",
            "Step 7: Save the original fetch value for cleanup.",
            "Step 8: Create a fresh successful fetch mock before each test.",
            "Step 9: Restore the assigned global and any spied methods afterward.",
            "Step 10: Start an asynchronous request test.",
            "Step 11: Render and verify the initial loading message.",
            "Step 12: Wait for the supplied name and check the requested URL.",
            "Step 13: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Show success, empty, and error replies",
          "language": "jsx",
          "environment": "node",
          "code": "import { useEffect, useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nfunction Names() {\n  const [text, setText] = useState('Loading');\n  useEffect(() => { fetch('/names').then(r => { if (!r.ok) throw Error('Request failed'); return r.json(); })\n    .then(rows => setText(rows.length ? rows.join(', ') : 'No names')).catch(() => setText('Could not load')); }, []);\n  return <p>{text}</p>;\n}\nconst originalFetch = global.fetch;\nbeforeEach(() => { global.fetch = jest.fn(); });\nafterEach(() => { global.fetch = originalFetch; jest.restoreAllMocks(); });\ntest.each([\n  ['success', { ok: true, status: 200, json: () => Promise.resolve(['Mira']) }, 'Mira'],\n  ['empty', { ok: true, status: 200, json: () => Promise.resolve([]) }, 'No names'],\n  ['error', { ok: false, status: 500, json: () => Promise.resolve({}) }, 'Could not load'],\n])('%s response', async (_state, response, expected) => {\n  global.fetch.mockResolvedValue(response);\n  render(<Names />); expect(screen.getByText('Loading')).toBeVisible();\n  expect(await screen.findByText(expected)).toBeVisible();\n  expect(screen.queryByText('Loading')).not.toBeInTheDocument();\n  expect(global.fetch).toHaveBeenCalledWith('/names');\n});",
          "walkthrough": [
            "Step 1: Import hooks for request-driven state.",
            "Step 2: Import rendering and lookup helpers.",
            "Step 3: Define the names component.",
            "Step 4: Begin in the loading state.",
            "Step 5: Request names and reject unsuccessful response codes before reading the body.",
            "Step 6: Show names, an empty message, or a caught failure message.",
            "Step 7: Display the current request state as text.",
            "Step 8: Keep the original global for restoration.",
            "Step 9: Install a fresh mock before each test.",
            "Step 10: Restore fetch and any spies after each test.",
            "Step 11: Start a table that runs one test per response.",
            "Step 12: Supply one successful result.",
            "Step 13: Supply a successful empty result.",
            "Step 14: Supply an unsuccessful server response.",
            "Step 15: Use each row to start a separate asynchronous test.",
            "Step 16: Configure the response for this test.",
            "Step 17: Render and check its initial loading state.",
            "Step 18: Wait for the message expected for this response.",
            "Step 19: Check that loading finished.",
            "Step 20: Check that the component requested the names endpoint.",
            "Step 21: Jest reports Tests: 3 passed, 3 total."
          ],
          "output": "Tests: 3 passed, 3 total"
        },
        {
          "title": "Fix a shared request cache",
          "language": "jsx",
          "environment": "node",
          "code": "import { render, screen } from '@testing-library/react';\nimport { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';\nfunction Names() {\n  const result = useQuery({ queryKey: ['names'], queryFn: async () => {\n    const response = await fetch('/names'); if (!response.ok) throw Error('Request failed'); return response.json(); } });\n  if (result.isPending) return <p>Loading</p>;\n  if (result.isError) return <p>Could not load</p>;\n  return <p>{result.data.length ? result.data.join(', ') : 'No names'}</p>;\n}\nconst originalFetch = global.fetch; let client;\nbeforeEach(() => { global.fetch = jest.fn(); });\nafterEach(() => { client?.clear(); global.fetch = originalFetch; jest.restoreAllMocks(); });\n// Bug: a client created outside these tests could reuse cached names.\ntest.each([[['Mira'], 'Mira'], [[], 'No names']])('isolates reply %#', async (rows, expected) => {\n  global.fetch.mockResolvedValue({ ok: true, status: 200, json: () => Promise.resolve(rows) });\n  client = new QueryClient({ defaultOptions: { queries: { retry: false } } });\n  render(<QueryClientProvider client={client}><Names /></QueryClientProvider>);\n  expect(screen.getByText('Loading')).toBeVisible();\n  expect(await screen.findByText(expected)).toBeVisible();\n  expect(global.fetch).toHaveBeenCalledTimes(1); expect(global.fetch).toHaveBeenCalledWith('/names');\n});",
          "walkthrough": [
            "Step 1: Import rendering and page lookups.",
            "Step 2: Import the request client, its provider, and the query hook.",
            "Step 3: Define the component that loads names.",
            "Step 4: Use one stable query key and begin its request function.",
            "Step 5: Request names, reject errors, and return the body promise.",
            "Step 6: Display loading while the initial request is pending.",
            "Step 7: Display a message when that request fails.",
            "Step 8: Display returned names or a successful empty result.",
            "Step 9: Keep the original fetch value and a handle for client cleanup.",
            "Step 10: Create a new request mock for each test.",
            "Step 11: Clear the cache and restore fetch and spies after each test.",
            "Step 12: Identify the shared-client bug in a comment.",
            "Step 13: Run separate tests for populated and empty replies.",
            "Step 14: Configure this test’s response body.",
            "Step 15: Fix the bug by creating a fresh client here with retries disabled.",
            "Step 16: Provide that client to the real component.",
            "Step 17: Check the initial loading state.",
            "Step 18: Wait for this test’s expected reply message.",
            "Step 19: Check that this test made exactly one request to the expected URL.",
            "Step 20: Jest reports Tests: 2 passed, 2 total."
          ],
          "output": "Tests: 2 passed, 2 total"
        }
      ],
      "keyPoints": [
        "Mock fetch while keeping the real component.",
        "Match the response features the component actually reads.",
        "Test loading, success, error, and empty states.",
        "Create a fresh mock for each test and restore assigned globals.",
        "Use a new QueryClient for every test.",
        "Disable default query retries for predictable failure tests."
      ],
      "commonMistakes": [
        "Returning an array directly when the component expects a response with json().",
        "Expecting a 500 response to reject fetch automatically.",
        "Assuming restoreAllMocks undoes a direct global.fetch assignment.",
        "Sharing a request client and accidentally reusing cached results."
      ],
      "links": [
        {
          "title": "Mock Functions",
          "url": "https://jestjs.io/docs/mock-functions",
          "kind": "article",
          "language": "English",
          "why": "Explains recording calls and supplying predictable asynchronous replies."
        }
      ]
    },
    {
      "topicId": "rtl-props-callbacks",
      "summary": "Pass different props and check what a component shows. After a user action, check the values it sends back through callbacks.",
      "syntax": [
        {
          "title": "Change input props",
          "language": "jsx",
          "code": "const { rerender } = render(<Greeting />);\nrerender(<Greeting name=\"Sam\" />);",
          "parts": [
            {
              "part": "render(<Greeting />)",
              "meaning": "Show the component with its default inputs."
            },
            {
              "part": "rerender",
              "meaning": "Update the component in the same rendered tree."
            }
          ]
        },
        {
          "title": "Check a callback after a click",
          "language": "jsx",
          "code": "const user = userEvent.setup();\nconst onSave = jest.fn();\nrender(<Editor onSave={onSave} />);\nawait user.click(screen.getByRole('button', { name: 'Save' }));\nexpect(onSave).toHaveBeenCalledTimes(1);\nexpect(onSave).toHaveBeenCalledWith('Tea');",
          "parts": [
            {
              "part": "userEvent.setup()",
              "meaning": "Create a user interaction session."
            },
            {
              "part": "jest.fn()",
              "meaning": "Create a callback whose calls can be checked."
            },
            {
              "part": "await user.click",
              "meaning": "Wait for the click before checking its result."
            },
            {
              "part": "toHaveBeenCalledWith('Tea')",
              "meaning": "Check that at least one call received this value."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Start with what changes",
          "points": [
            "Think of props like an order slip at a counter: changing the order should change what the customer receives.",
            "Start with one prop that changes visible text, such as a name or price. Pass a clear value and check that text.",
            "The render function puts a component into the test page; screen provides functions that find elements on that page.",
            "A query is a function that finds an element. A role describes its purpose, and an accessible name is its readable label."
          ]
        },
        {
          "heading": "Check defaults and new values",
          "points": [
            "A default prop supplies a value when an input is missing or undefined. Check that case before passing an explicit replacement.",
            "Use a function parameter default in React 19 function components. Passing null does not activate that default, so choose that case deliberately.",
            "The rerender helper updates the existing rendered tree with new props. Check the changed output without mounting another copy beside it.",
            "Like the order slip, the name prop should change the greeting. Check the greeting itself rather than inspecting the component function."
          ]
        },
        {
          "heading": "Check messages sent upward",
          "points": [
            "A callback prop is a function the component calls to tell its parent something happened. Pass jest.fn() when recording that message matters.",
            "The userEvent helper performs user actions; setup creates an interaction session. Await its click before checking callback calls or changed text.",
            "Use toHaveBeenCalledTimes to check the number of calls. Use toHaveBeenCalledWith to check the actual values supplied by a call.",
            "A typical bug checks the callback immediately after starting a click without awaiting it. Fix the order by awaiting the click first."
          ]
        },
        {
          "heading": "Let a parent own the value",
          "points": [
            "A controlled component receives its current value from its parent. Its onChange callback asks that parent to provide a new value.",
            "A wrapper is a small surrounding component used for setup. Give it state, pass value and onChange, then type and check the field.",
            "A recording callback alone cannot update a controlled field. Use the stateful wrapper when the test needs the value to change after typing.",
            "Children are nested content; a render prop is a function returning content. Supply either input and check the content users receive."
          ]
        },
        {
          "heading": "Choose meaningful inputs",
          "points": [
            "Choose prop values that would produce visibly different results if the component ignored them. This makes a passing assertion useful evidence.",
            "Keep unrelated props at simple values so a failure points toward the behavior being checked."
          ]
        }
      ],
      "terms": [
        {
          "term": "query",
          "meaning": "A query finds an element on the test page."
        },
        {
          "term": "role",
          "meaning": "A role describes an element’s purpose, such as button."
        },
        {
          "term": "accessible name",
          "meaning": "An accessible name is the label assistive tools use for an element."
        },
        {
          "term": "callback prop",
          "meaning": "A callback prop is a function a child calls to communicate with its parent."
        },
        {
          "term": "controlled component",
          "meaning": "A controlled component receives its current value from its parent."
        },
        {
          "term": "wrapper",
          "meaning": "A wrapper surrounds a component with the setup it needs."
        }
      ],
      "examples": [
        {
          "title": "A default greeting changes with a prop",
          "language": "jsx",
          "environment": "node",
          "code": "import { render, screen } from '@testing-library/react';\nfunction Greeting({ name = \"Guest\" }) {\n  return <h1>Hello {name}</h1>;\n}\ntest('shows the default name and accepts a new name', () => {\n  const { rerender } = render(<Greeting />);\n  expect(screen.getByRole('heading')).toHaveTextContent('Hello Guest');\n  rerender(<Greeting name=\"Sam\" />);\n  expect(screen.getByRole('heading')).toHaveTextContent('Hello Sam');\n});",
          "walkthrough": [
            "Step 1: Import render to mount the component and screen to find its output.",
            "Step 2: Define a greeting with a default name when name is missing.",
            "Step 3: Show the supplied name in a heading.",
            "Step 4: Start a test for the greeting’s input contract.",
            "Step 5: Render without a name and keep the update helper.",
            "Step 6: Check that the missing prop produces the default greeting.",
            "Step 7: Update the same component with an explicit name.",
            "Step 8: Check that the visible greeting follows the new prop.",
            "Step 9: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "A parent updates the field and receives Save",
          "language": "jsx",
          "environment": "node",
          "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction Editor({ value, onChange, onSave }) {\n  return <><input aria-label=\"Item\" value={value} onChange={e => onChange(e.target.value)} /><button onClick={() => onSave(value)}>Save</button></>;\n}\nfunction Parent({ onSave }) {\n  const [value, setValue] = useState('');\n  return <Editor value={value} onChange={setValue} onSave={onSave} />;\n}\ntest('saves the value typed by the user', async () => {\n  const user = userEvent.setup();\n  const onSave = jest.fn();\n  render(<Parent onSave={onSave} />);\n  await user.type(screen.getByRole('textbox', { name: 'Item' }), 'Tea');\n  expect(screen.getByRole('textbox')).toHaveValue('Tea');\n  // Bug: checking onSave before awaiting this click can run too early.\n  await user.click(screen.getByRole('button', { name: 'Save' }));\n  expect(onSave).toHaveBeenCalledTimes(1);\n  expect(onSave).toHaveBeenCalledWith('Tea');\n});",
          "walkthrough": [
            "Step 1: Import state for the small parent wrapper.",
            "Step 2: Import render to mount the component and screen to find its output.",
            "Step 3: Import userEvent to perform browser-like actions.",
            "Step 4: Define a controlled editor with change and save callbacks.",
            "Step 5: Show a named input and send the current value when Save is clicked.",
            "Step 6: Define a parent that receives the recording save callback.",
            "Step 7: Start the controlled value as an empty string.",
            "Step 8: Give the editor its value and a real state update function.",
            "Step 9: Start an async test for typing and saving.",
            "Step 10: Create the interaction session.",
            "Step 11: Record the values sent through the save callback.",
            "Step 12: Render the editor with a parent that can update its value.",
            "Step 13: Type Tea and wait for the controlled updates.",
            "Step 14: Confirm the parent supplied the new value back to the editor.",
            "Step 15: Identify the incorrect ordering without leaving an unfinished click running.",
            "Step 16: Fix the ordering by waiting for Save before checking the callback.",
            "Step 17: Check that one save action produced exactly one callback call.",
            "Step 18: Check that the callback received the field’s current value.",
            "Step 19: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "Check visible output for important prop values.",
        "Test omitted defaults and explicit values.",
        "Await user actions before checking callbacks.",
        "Check callback call counts and arguments.",
        "Use a stateful parent for controlled input updates."
      ],
      "commonMistakes": [
        "Checking a callback before awaiting the user action can check too early.",
        "Passing only jest.fn() as onChange does not update a controlled value.",
        "Expecting null to activate a parameter default gives the wrong expectation."
      ],
      "links": [
        {
          "title": "Update Props",
          "url": "https://testing-library.com/docs/example-update-props/",
          "kind": "article",
          "language": "English",
          "why": "A short example shows how rerender changes component inputs."
        }
      ]
    },
    {
      "topicId": "rtl-lists-conditional",
      "summary": "Check the rows people can see and the messages shown when rows are missing or loading. Recheck the page after adding or removing items.",
      "syntax": [
        {
          "title": "Find rows inside one list",
          "language": "javascript",
          "code": "const list = screen.getByRole('list', { name: 'Items' });\nconst rows = within(list).getAllByRole('listitem');\nexpect(rows).toHaveLength(2);",
          "parts": [
            {
              "part": "within(list)",
              "meaning": "Limit searches to descendants of this list."
            },
            {
              "part": "getAllByRole('listitem')",
              "meaning": "Return all matching rows, throwing when there are none."
            },
            {
              "part": "toHaveLength(2)",
              "meaning": "Check that the returned array contains exactly two elements."
            }
          ]
        },
        {
          "title": "Check a missing message",
          "language": "javascript",
          "code": "expect(screen.queryByText('Loading')).not.toBeInTheDocument();\nexpect(screen.queryAllByRole('listitem')).toHaveLength(0);",
          "parts": [
            {
              "part": "queryByText('Loading')",
              "meaning": "Return null when this single message is absent."
            },
            {
              "part": "queryAllByRole('listitem')",
              "meaning": "Return an empty array when there are no matching rows."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Count what people receive",
          "points": [
            "Think of a shopping basket: customers care which items are inside and whether it is empty. Tests should check those same outcomes.",
            "Start by rendering a short list with known values. Find its rows and check both their number and their important text.",
            "The getAllByRole function returns an array of matching elements. For ordinary list rows, use the listitem role and check toHaveLength.",
            "Use actual list elements, such as ul and li, when the content is a list. Their built-in roles make these checks direct."
          ]
        },
        {
          "heading": "Search inside the right place",
          "points": [
            "The within helper limits queries to descendants of one element. Find a named list first, then look for rows inside that list.",
            "This is like checking one basket instead of counting items across the entire shop. Other lists should not affect this list’s expected count.",
            "A typical bug uses getByText when two rows contain the same text. It throws a multiple-elements error because one match was expected.",
            "Fix the search with within when only one section matters. Use getAllByText when several matches are expected, then check their number."
          ]
        },
        {
          "heading": "Check each visible branch",
          "points": [
            "Conditional rendering chooses content from a condition. An empty state is the message shown when there are no items to display.",
            "Check that the empty message appears and the list is absent. With items present, check the list and the empty message’s absence.",
            "A loading state means content is not ready yet. Test its message separately from an empty result, because waiting and finding nothing differ.",
            "Use queryBy for absence because it returns null when nothing matches. A getBy query throws before an absence assertion can run."
          ]
        },
        {
          "heading": "Check changes after actions",
          "points": [
            "Start an add-and-remove test from a known empty basket. Await Add, find the new list, and check its rows and the hidden empty message.",
            "Await Remove and query the page again. An array returned by an earlier query does not grow or shrink when the component changes.",
            "If the final removal deletes the whole list, check that it is absent. Use queryAllByRole when zero matching rows is the expected outcome.",
            "Keys help React keep track of rows during updates. Do not assert key values; check that the correct visible items remain after changes."
          ]
        }
      ],
      "terms": [
        {
          "term": "within",
          "meaning": "Within limits queries to descendants of a chosen element."
        },
        {
          "term": "conditional rendering",
          "meaning": "Conditional rendering chooses which content to show from a condition."
        },
        {
          "term": "empty state",
          "meaning": "An empty state explains that there are no items to display."
        },
        {
          "term": "loading state",
          "meaning": "A loading state shows that content is not ready yet."
        }
      ],
      "examples": [
        {
          "title": "Loading, empty, and populated branches",
          "language": "jsx",
          "environment": "node",
          "code": "import { render, screen } from '@testing-library/react';\nfunction Items({ loading = false, items = [] }) {\n  if (loading) return <p>Loading</p>;\n  return items.length ? <ul>{items.map(item => <li key={item}>{item}</li>)}</ul> : <p>No items</p>;\n}\ntest('shows the message appropriate to its inputs', () => {\n  const { rerender } = render(<Items loading />);\n  expect(screen.getByText('Loading')).toBeInTheDocument();\n  rerender(<Items />);\n  expect(screen.getByText('No items')).toBeInTheDocument();\n  rerender(<Items items={[\"Tea\", \"Rice\"]} />);\n  expect(screen.getAllByRole('listitem')).toHaveLength(2);\n  expect(screen.queryByText('Loading')).not.toBeInTheDocument();\n});",
          "walkthrough": [
            "Step 1: Import render to mount the component and screen to find its output.",
            "Step 2: Define a list that accepts loading and item inputs.",
            "Step 3: Show the waiting message before considering the items.",
            "Step 4: Choose between keyed list rows and the empty message.",
            "Step 5: Start a test for the three visible branches.",
            "Step 6: Start with content still loading.",
            "Step 7: Check that the waiting message is present.",
            "Step 8: Finish loading with no items.",
            "Step 9: Check the empty result message.",
            "Step 10: Provide two items to show the content branch.",
            "Step 11: Count the two visible rows.",
            "Step 12: Check that the loading message is absent from the content branch.",
            "Step 13: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Add and remove inside one named list",
          "language": "jsx",
          "environment": "node",
          "code": "import { useState } from 'react';\nimport { render, screen, within } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction Basket() {\n  const [items, setItems] = useState([]);\n  return <><button onClick={() => setItems([\"Tea\", \"Tea\"])}>Add</button>{items.length ? <ul aria-label=\"Basket\">{items.map((item, i) => <li key={i}>{item}<button onClick={() => setItems([])}>Remove</button></li>)}</ul> : <p>Basket empty</p>}</>;\n}\ntest('adds rows and returns to the empty basket', async () => {\n  const user = userEvent.setup();\n  render(<Basket />);\n  expect(screen.getByText('Basket empty')).toBeInTheDocument();\n  await user.click(screen.getByRole('button', { name: 'Add' }));\n  const list = screen.getByRole('list', { name: 'Basket' });\n  expect(within(list).getAllByRole('listitem')).toHaveLength(2);\n  // Bug: screen.getByText('Tea') throws because two rows match.\n  expect(within(list).getAllByText('Tea')).toHaveLength(2);\n  expect(screen.queryByText('Basket empty')).not.toBeInTheDocument();\n  await user.click(within(list).getAllByRole('button', { name: 'Remove' })[0]);\n  expect(screen.queryByRole('list', { name: 'Basket' })).not.toBeInTheDocument();\n  expect(screen.queryAllByRole('listitem')).toHaveLength(0);\n  expect(screen.getByText('Basket empty')).toBeInTheDocument();\n});",
          "walkthrough": [
            "Step 1: Import state to hold the basket items.",
            "Step 2: Import page queries and searches scoped to one list.",
            "Step 3: Import userEvent to perform browser-like actions.",
            "Step 4: Define a basket with add and remove actions.",
            "Step 5: Begin with no basket items.",
            "Step 6: Add two fixed rows, or clear this demonstration basket through either Remove button.",
            "Step 7: Start an async test for the basket’s visible changes.",
            "Step 8: Create an interaction session.",
            "Step 9: Show the empty basket.",
            "Step 10: Check the initial empty message.",
            "Step 11: Add the two fixed items and wait for the update.",
            "Step 12: Select the basket list by its accessible name.",
            "Step 13: Count only rows belonging to this basket.",
            "Step 14: Explain why a single-result text query would be incorrect.",
            "Step 15: Fix the duplicate-text search by explicitly expecting two matches.",
            "Step 16: Check that adding items removed the empty message.",
            "Step 17: Activate the first Remove action, which clears this sample basket.",
            "Step 18: Search again and confirm the cleared basket has no list.",
            "Step 19: Confirm that a fresh row query returns an empty array.",
            "Step 20: Check that the empty message returns after removal.",
            "Step 21: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "Count rows with getAllByRole and toHaveLength.",
        "Use within to search one list.",
        "Use queryBy or queryAllBy for absence.",
        "Treat loading and empty results as separate cases.",
        "Query again after adding or removing rows.",
        "Check visible row behavior rather than keys."
      ],
      "commonMistakes": [
        "Using getByText for repeated row text causes a multiple-elements error.",
        "Using getAllByRole to expect zero rows throws instead of returning an empty array.",
        "Reusing an earlier array of rows does not measure the updated list."
      ],
      "links": [
        {
          "title": "Querying Within Elements",
          "url": "https://testing-library.com/docs/dom-testing-library/api-within/",
          "kind": "article",
          "language": "English",
          "why": "Shows how to restrict a search to one part of a page."
        }
      ]
    },
    {
      "topicId": "rtl-router-context",
      "summary": "Give components the router and context values they need. Check navigation and route access through the page that appears.",
      "syntax": [
        {
          "title": "Start at a chosen route",
          "language": "jsx",
          "code": "render(\n  <MemoryRouter initialEntries={['/items/7']}>\n    <Routes><Route path=\"/items/:id\" element={<Details />} /></Routes>\n  </MemoryRouter>\n);",
          "parts": [
            {
              "part": "MemoryRouter",
              "meaning": "Provide routing with history stored in memory."
            },
            {
              "part": "initialEntries={['/items/7']}",
              "meaning": "Start the test at this route."
            },
            {
              "part": "path=\"/items/:id\"",
              "meaning": "Declare a route with a variable id segment."
            }
          ]
        },
        {
          "title": "Supply context with a wrapper",
          "language": "jsx",
          "code": "function Wrapper({ children }) {\n  return <UserContext.Provider value={{ name: 'Sam' }}>{children}</UserContext.Provider>;\n}\nrender(<Account />, { wrapper: Wrapper });",
          "parts": [
            {
              "part": "UserContext.Provider",
              "meaning": "Supply the shared value to descendants."
            },
            {
              "part": "children",
              "meaning": "Place the component under test inside the provider."
            },
            {
              "part": "wrapper: Wrapper",
              "meaning": "Ask render to surround the component with this wrapper."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Supply the surroundings",
          "points": [
            "Think of testing a doorbell: it needs power before pressing it can produce a sound. Some components also need their normal surroundings.",
            "A router connects addresses to page content and provides navigation tools. A component using Link, useNavigate, or useParams needs that surrounding router.",
            "MemoryRouter keeps its history in memory instead of the browser address bar. Its initialEntries prop sets the addresses available when the test starts.",
            "Use one initial entry for a simple starting address. Render Routes and Route when the test must match an address to particular content."
          ]
        },
        {
          "heading": "Follow the destination",
          "points": [
            "Link provides a clickable navigation link. The useNavigate hook provides a navigation function, while useParams reads variable parts of the matched route.",
            "For a parameter such as /items/:id, start at /items/7 and render the matching Route. Check that the details page shows item 7.",
            "Await a click on the actual link or button. Then check the next page’s text, which proves the navigation produced the expected destination.",
            "Use findBy when destination content appears later; it waits for a match. MemoryRouter navigation does not require checking the browser address bar."
          ]
        },
        {
          "heading": "Supply shared values",
          "points": [
            "A provider makes a context value available to descendants. Pass a realistic value when testing a component that reads that shared context.",
            "Use render(ui, { wrapper }) to apply a provider around the component. The wrapper must render children so the component stays inside it.",
            "A small custom render helper can repeat the same setup across tests. Allow callers to choose values instead of hiding one fixed signed-in user.",
            "Like supplying power to the doorbell, supplying a provider makes the scenario possible. Check the displayed account details rather than the context machinery."
          ]
        },
        {
          "heading": "Check access and missing setup",
          "points": [
            "A protected route shows private content only when the user meets an access rule. Test both a permitted user and a missing user.",
            "For a missing user, render a redirect to the login route. Check the login heading and confirm that private content is absent afterward.",
            "The error “useNavigate() may be used only in the context of a <Router>” usually means the test omitted the router. Wrap the component in MemoryRouter.",
            "The examples import routing tools from react-router version 7. Keep the real router and provider so the checks include their connection to the component."
          ]
        }
      ],
      "terms": [
        {
          "term": "router",
          "meaning": "A router connects addresses with page content and navigation."
        },
        {
          "term": "MemoryRouter",
          "meaning": "MemoryRouter provides routing with history kept in memory."
        },
        {
          "term": "provider",
          "meaning": "A provider supplies a context value to its descendants."
        },
        {
          "term": "protected route",
          "meaning": "A protected route checks an access rule before showing private content."
        },
        {
          "term": "redirect",
          "meaning": "A redirect sends navigation to another address."
        }
      ],
      "examples": [
        {
          "title": "A real router fixes useNavigate setup",
          "language": "jsx",
          "environment": "node",
          "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nimport { MemoryRouter, Routes, Route, useNavigate } from 'react-router';\nfunction Home() {\n  const navigate = useNavigate();\n  return <button onClick={() => navigate(\"/done\")}>Continue</button>;\n}\ntest('opens the next page after Continue', async () => {\n  const user = userEvent.setup();\n  // Bug: render(<Home />) omits the router required by useNavigate.\n  render(<MemoryRouter initialEntries={[\"/\"]}><Routes><Route path=\"/\" element={<Home />} /><Route path=\"/done\" element={<h1>Done</h1>} /></Routes></MemoryRouter>);\n  await user.click(screen.getByRole('button', { name: 'Continue' }));\n  expect(await screen.findByRole('heading', { name: 'Done' })).toBeInTheDocument();\n});",
          "walkthrough": [
            "Step 1: Import render to mount the component and screen to find its output.",
            "Step 2: Import userEvent to perform browser-like actions.",
            "Step 3: Import the real version 7 router and navigation tools.",
            "Step 4: Define a page that needs the surrounding router.",
            "Step 5: Read the navigation function supplied by that router.",
            "Step 6: Navigate to the destination when Continue is clicked.",
            "Step 7: Start an async navigation test.",
            "Step 8: Create the interaction session.",
            "Step 9: Identify the missing-router setup that would throw an error.",
            "Step 10: Fix the setup with a real router, starting route, and destination route.",
            "Step 11: Click Continue and wait for navigation.",
            "Step 12: Check the destination heading instead of a navigation mock.",
            "Step 13: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Context protects a route and supplies account data",
          "language": "jsx",
          "environment": "node",
          "code": "import { createContext, useContext } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport { MemoryRouter, Routes, Route, Navigate, useParams } from 'react-router';\nconst UserContext = createContext(null);\nfunction Account() {\n  const user = useContext(UserContext);\n  const { id } = useParams();\n  return user ? <h1>{user.name}: account {id}</h1> : <Navigate to=\"/login\" replace />;\n}\nfunction Wrapper({ children, user = null }) {\n  return <UserContext.Provider value={user}><MemoryRouter initialEntries={[\"/accounts/7\"]}>{children}</MemoryRouter></UserContext.Provider>;\n}\nfunction Pages() {\n  return <Routes><Route path=\"/accounts/:id\" element={<Account />} /><Route path=\"/login\" element={<h1>Sign in</h1>} /></Routes>;\n}\ntest('redirects a guest and lets a signed-in user see account details', async () => {\n  const { unmount } = render(<Pages />, { wrapper: Wrapper });\n  expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument();\n  expect(screen.queryByText('Sam: account 7')).not.toBeInTheDocument();\n  unmount();\n  render(<Wrapper user={{ name: \"Sam\" }}><Pages /></Wrapper>);\n  expect(screen.getByRole('heading', { name: 'Sam: account 7' })).toBeInTheDocument();\n});",
          "walkthrough": [
            "Step 1: Import context creation and reading tools.",
            "Step 2: Import render to mount the component and screen to find its output.",
            "Step 3: Import the real router, redirect, and route parameter tools.",
            "Step 4: Use null as the context value when nobody is signed in.",
            "Step 5: Define the private account page.",
            "Step 6: Read the signed-in user supplied by the provider.",
            "Step 7: Read the account id from the matched route.",
            "Step 8: Show account details for a user or redirect a missing user.",
            "Step 9: Define the provider and router surroundings with a missing-user default.",
            "Step 10: Provide the chosen user and start the router at account 7.",
            "Step 11: Define both pages involved in the access check.",
            "Step 12: Connect the private address and redirect destination to their content.",
            "Step 13: Check both sides of the route’s access contract.",
            "Step 14: Render the private address without a user.",
            "Step 15: Wait for the redirect and check the login heading.",
            "Step 16: Confirm private details are absent for the guest.",
            "Step 17: Remove the guest tree before creating an independent signed-in scenario.",
            "Step 18: Start again at the private address with a permitted user.",
            "Step 19: Check that context data and the route parameter reach the page.",
            "Step 20: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "Router hooks and links need a router ancestor.",
        "Use MemoryRouter initialEntries to choose a starting address.",
        "Match a Route before reading its useParams values.",
        "Supply context through a provider or wrapper.",
        "Check destination content after navigation.",
        "Test both permitted and redirected access."
      ],
      "commonMistakes": [
        "Rendering useNavigate without a router causes a setup error.",
        "A wrapper that omits children prevents the tested component from rendering.",
        "Checking window.location with MemoryRouter does not check its in-memory navigation.",
        "With Jest and jsdom, react-router can fail with 'TextEncoder is not defined' until the setup file adds it."
      ],
      "links": [
        {
          "title": "React Context",
          "url": "https://testing-library.com/docs/example-react-context/",
          "kind": "article",
          "language": "English",
          "why": "Small examples show providers, default values, and reusable render setup."
        }
      ]
    },
    {
      "topicId": "rtl-what-to-test",
      "summary": "Choose checks that protect useful behavior and important rules. Let internal code change without breaking tests when the user experience stays correct.",
      "explanation": [
        {
          "heading": "Begin with a useful promise",
          "points": [
            "Imagine a customer trying a door marked Push. A useful check asks whether pushing opens it, rather than inspecting its hidden springs.",
            "A component test should protect a similarly clear promise: clicking Save stores the entered value, or an unavailable action stays disabled. Write the promise before choosing the query or the assertion.",
            "Start by writing what a person should see or achieve. Include the starting condition, the action, and the result that makes the feature useful.",
            "A business rule is a product requirement, such as rejecting an order with zero items. Give important rules direct checks with clear inputs."
          ]
        },
        {
          "heading": "Choose evidence people can use",
          "points": [
            "Check visible text, meaningful roles, field values, disabled controls, and useful messages. Pick the evidence that proves the chosen promise was kept.",
            "A disabled button check is useful when availability matters. Combine it with an interaction check when the rule also requires blocking an attempted action.",
            "Do not assert an internal state variable’s name or the number of hook calls. Renaming internal fields should leave useful tests passing when the same inputs still produce the same visible results.",
            "Avoid checking exact markup or styling details in behavior tests. Move visual appearance checks to tools suited to real browser layout and images."
          ]
        },
        {
          "heading": "Give each test a clear job",
          "points": [
            "Arrange, act, assert describes three steps: prepare the situation, perform the action, and check the result. Keep setup near the action so another reader can understand the starting conditions without searching through unrelated helpers.",
            "Name the test as a sentence of behavior, such as “shows an error when quantity is zero.” Its name should explain the practical consequence of a failure to someone who has never read the component’s source code.",
            "Aim for one clear reason to fail per test. Several related assertions can support one behavior, including a warning with no save call.",
            "Do not retest the library by proving an ordinary button always fires a click. Test what your component does with that click and its data."
          ]
        },
        {
          "heading": "Choose the size of the check",
          "points": [
            "A unit test focuses on one small part. A component unit test fits a local rule with simple inputs and a clear visible result.",
            "An integration test checks several real parts working together. A page test can cover form inputs, context, routing, and the resulting confirmation message.",
            "An end-to-end test follows a complete journey in a real browser through the running system. Use it for important paths across several system boundaries.",
            "jsdom provides a simulated browser document inside Node. Component tests using it cannot prove real layout, browser navigation behavior, or successful communication with a deployed server."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Choose a component test for local rules and feedback. Choose end-to-end testing when confidence depends on the complete browser journey and connected services.",
            "Keep simple components and providers real; mock slow or unavailable outside services. A mock is a controlled replacement, so excessive mocks can hide broken connections.",
            "Prefer a role with an accessible name when it identifies the user’s control. A test id is a dedicated identifier for otherwise hard-to-select elements.",
            "An interview rule of thumb: test the smallest realistic path that proves the user’s goal. Add broader coverage where parts must communicate correctly."
          ]
        },
        {
          "heading": "Use difficulty and failures as feedback",
          "points": [
            "A difficult test can reveal a design problem, such as one component managing unrelated jobs. Consider clearer inputs and smaller responsibilities before adding more setup, special cases, or workarounds that make future tests harder to understand.",
            "Return to the door comparison: inspecting a spring cannot prove the door opens. Likewise, a CSS class check cannot prove an empty order is rejected.",
            "The bug example first accepts a styled button as evidence that submission is blocked. That weak test passes even though clicking still sends the order.",
            "Its fixed test clicks the same control and checks the warning and callback. Changing internal markup should preserve that check while breaking validation should fail it."
          ]
        }
      ],
      "terms": [
        {
          "term": "business rule",
          "meaning": "A business rule states a requirement the product must enforce."
        },
        {
          "term": "unit test",
          "meaning": "A unit test checks one small part in a controlled situation."
        },
        {
          "term": "integration test",
          "meaning": "An integration test checks real parts working together."
        },
        {
          "term": "end-to-end test",
          "meaning": "An end-to-end test checks a complete journey through the running system in a real browser."
        },
        {
          "term": "jsdom",
          "meaning": "jsdom supplies a simulated browser document for tests running in Node."
        },
        {
          "term": "test id",
          "meaning": "A test id is a dedicated element identifier used by tests."
        }
      ],
      "examples": [
        {
          "title": "Check a visible availability rule",
          "language": "jsx",
          "environment": "node",
          "code": "import { render, screen } from '@testing-library/react';\nfunction Checkout({ count }) {\n  return <button disabled={count === 0}>Checkout</button>;\n}\ntest('disables checkout for an empty basket', () => {\n  render(<Checkout count={0} />);\n  expect(screen.getByRole('button', { name: 'Checkout' })).toBeDisabled();\n});",
          "walkthrough": [
            "Step 1: Import render to mount the component and screen to find its output.",
            "Step 2: Define a checkout control whose availability depends on item count.",
            "Step 3: Disable checkout when the basket contains zero items.",
            "Step 4: Name the test after the rule a person experiences.",
            "Step 5: Arrange the empty-basket condition.",
            "Step 6: Check the control’s unavailable state without inspecting state variables.",
            "Step 7: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Reject an empty name without saving",
          "language": "jsx",
          "environment": "node",
          "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction NameForm({ onSave }) {\n  const [name, setName] = useState('');\n  const [error, setError] = useState('');\n  function submit(event) {\n    event.preventDefault();\n    if (!name.trim()) return setError('Enter a name');\n    onSave(name);\n  }\n  return <form onSubmit={submit}><label>Name<input value={name} onChange={e => setName(e.target.value)} /></label><button>Save</button>{error && <p role=\"alert\">{error}</p>}</form>;\n}\ntest('shows an error without saving an empty name', async () => {\n  const user = userEvent.setup();\n  const onSave = jest.fn();\n  render(<NameForm onSave={onSave} />);\n  await user.click(screen.getByRole('button', { name: 'Save' }));\n  expect(screen.getByRole('alert')).toHaveTextContent('Enter a name');\n  expect(onSave).not.toHaveBeenCalled();\n});",
          "walkthrough": [
            "Step 1: Import state for the entered name and warning.",
            "Step 2: Import render to mount the component and screen to find its output.",
            "Step 3: Import userEvent to perform browser-like actions.",
            "Step 4: Define a form with a save callback.",
            "Step 5: Hold the current field value.",
            "Step 6: Hold the validation message.",
            "Step 7: Define the submission behavior.",
            "Step 8: Keep the form submission inside this page.",
            "Step 9: Reject empty or whitespace-only names with useful feedback.",
            "Step 10: Send a valid name to the parent.",
            "Step 11: Show a labeled field, submit button, and error when validation rejects submission.",
            "Step 12: Give the test one job: protect empty-name rejection.",
            "Step 13: Prepare interactions for the action step.",
            "Step 14: Record whether invalid data escapes through the save callback.",
            "Step 15: Arrange the form with its initially empty name.",
            "Step 16: Act by submitting the empty form and wait for feedback.",
            "Step 17: Assert that the person receives a useful validation message.",
            "Step 18: Assert that the same rejection rule prevented saving.",
            "Step 19: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "A styling check misses broken validation",
          "language": "jsx",
          "environment": "node",
          "code": "import { useState } from 'react';\nimport { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction BrokenOrder({ onSend }) {\n  return <button className=\"blocked\" onClick={() => onSend(0)}>Send</button>;\n}\nfunction FixedOrder({ onSend }) {\n  const [error, setError] = useState(false);\n  return <><button onClick={() => setError(true)}>Send</button>{error && <p role=\"alert\">Add an item</p>}</>;\n}\ntest('rejects an empty order instead of relying on a class', async () => {\n  const user = userEvent.setup();\n  const onSend = jest.fn();\n  const { unmount } = render(<BrokenOrder onSend={onSend} />);\n  expect(screen.getByRole('button', { name: 'Send' })).toHaveClass('blocked');\n  await user.click(screen.getByRole('button', { name: 'Send' }));\n  expect(onSend).toHaveBeenCalledWith(0);\n  unmount();\n  onSend.mockClear();\n  render(<FixedOrder onSend={onSend} />);\n  await user.click(screen.getByRole('button', { name: 'Send' }));\n  expect(screen.getByRole('alert')).toHaveTextContent('Add an item');\n  expect(onSend).not.toHaveBeenCalled();\n});",
          "walkthrough": [
            "Step 1: Import state for the fixed component’s warning.",
            "Step 2: Import render to mount the component and screen to find its output.",
            "Step 3: Import userEvent to perform browser-like actions.",
            "Step 4: Define a broken order control with misleading styling.",
            "Step 5: Send an invalid zero quantity despite the blocked class.",
            "Step 6: Define the corrected empty-order behavior.",
            "Step 7: Start without a rejection warning.",
            "Step 8: Reject the fixed zero-item case with feedback and no send call.",
            "Step 9: Check a weak assertion against the bug, then verify the corrected behavior.",
            "Step 10: Prepare awaited clicks.",
            "Step 11: Record invalid sends so the bug can be observed.",
            "Step 12: Arrange the broken control first.",
            "Step 13: Show the weak test passing even though the component is broken.",
            "Step 14: Try the real user action to reveal the hidden defect.",
            "Step 15: Confirm that the broken version actually sends the invalid quantity.",
            "Step 16: Remove the broken version before checking the fix.",
            "Step 17: Clear calls from the deliberately broken demonstration.",
            "Step 18: Arrange the corrected zero-item scenario.",
            "Step 19: Try the same action against the corrected behavior.",
            "Step 20: Check the user-visible rejection instead of styling.",
            "Step 21: Check that rejecting an empty order prevents the outgoing call.",
            "Step 22: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "Protect visible behavior and important business rules.",
        "Use arrange, act, assert with a behavioral test name.",
        "Give each test one clear reason to fail.",
        "Keep implementation details out of behavior checks.",
        "Choose test scope based on the confidence needed.",
        "Keep enough real parts to check their connections."
      ],
      "commonMistakes": [
        "A class assertion can pass while the intended business rule is broken.",
        "Mocking every child and provider can hide failures between real parts.",
        "Testing state names or hook call counts makes harmless changes break tests.",
        "Treating jsdom checks as proof of real browser layout leaves visual behavior unchecked."
      ],
      "links": [
        {
          "title": "React Testing Library introduction",
          "url": "https://testing-library.com/docs/react-testing-library/intro/",
          "kind": "article",
          "language": "English",
          "why": "Explains why user-facing checks survive internal component changes."
        }
      ]
    },
    {
      "topicId": "rtl-accessibility",
      "summary": "Accessibility means people with different needs can use a page. Tests can catch missing names and check keyboard access.",
      "syntax": [
        {
          "title": "Find controls through their names",
          "language": "javascript",
          "code": "const button = screen.getByRole('button', { name: 'Save' });\nconst input = screen.getByLabelText('Email');",
          "parts": [
            {
              "part": "screen.getByRole('button', { name: 'Save' })",
              "meaning": "Finds one button whose accessible name is Save."
            },
            {
              "part": "screen.getByLabelText('Email')",
              "meaning": "Finds one control connected to the Email label."
            }
          ]
        },
        {
          "title": "Check a name and extra help",
          "language": "javascript",
          "code": "expect(button).toHaveAccessibleName('Save');\nexpect(button).toHaveAccessibleDescription('Stores your changes');",
          "parts": [
            {
              "part": "toHaveAccessibleName('Save')",
              "meaning": "Checks the name exposed to assistive tools."
            },
            {
              "part": "toHaveAccessibleDescription('Stores your changes')",
              "meaning": "Checks extra help exposed to assistive tools."
            }
          ]
        },
        {
          "title": "Move with the keyboard",
          "language": "javascript",
          "code": "const user = userEvent.setup();\nawait user.tab();\nexpect(button).toHaveFocus();",
          "parts": [
            {
              "part": "userEvent.setup()",
              "meaning": "Creates a user interaction helper for this test."
            },
            {
              "part": "await user.tab()",
              "meaning": "Presses Tab and waits for the interaction to finish."
            },
            {
              "part": "toHaveFocus()",
              "meaning": "Checks which element receives keyboard input."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Find what people can use",
          "points": [
            "Think of controls as shop counters with signs. A role describes an element’s purpose; an accessible name identifies that particular element.",
            "A query is a function that finds an element. render places components on the test page; screen provides queries for that page.",
            "getByRole with a name checks purpose and naming together. getByLabelText checks label connections; it does not require a role.",
            "An empty button without aria-label cannot match a nonempty name. A role-only search can still find that unnamed button."
          ]
        },
        {
          "heading": "Check names and keyboard access",
          "points": [
            "aria-label supplies a name directly; aria-labelledby points to text using element IDs. Prefer visible labels when people need instructions.",
            "Headings organize sections, buttons perform actions, and links navigate. The textbox role identifies text entry; the checkbox role identifies an on/off choice.",
            "An accessible description is extra help, often connected through aria-describedby. toHaveAccessibleName and toHaveAccessibleDescription check these values with jest-dom’s added assertions.",
            "Like reading the counter sign, the example finds Save by name. user.tab moves keyboard focus; jest-axe checks common accessibility problems automatically."
          ]
        }
      ],
      "terms": [
        {
          "term": "role",
          "meaning": "An element’s role describes its purpose, such as button or heading."
        },
        {
          "term": "accessible name",
          "meaning": "An accessible name identifies an element to assistive tools."
        },
        {
          "term": "query",
          "meaning": "A query is a function that finds an element on the test page."
        },
        {
          "term": "accessible description",
          "meaning": "An accessible description provides extra help beyond an element’s name."
        }
      ],
      "examples": [
        {
          "title": "Find and focus a named button",
          "language": "jsx",
          "environment": "node",
          "code": "import { render, screen } from '@testing-library/react';\nimport userEvent from '@testing-library/user-event';\nfunction SaveButton() {\n  return <button aria-label=\"Save\">✓</button>;\n}\ntest('finds Save and reaches it with Tab', async () => {\n  const user = userEvent.setup();\n  render(<SaveButton />);\n  const button = screen.getByRole('button', { name: 'Save' });\n  expect(button).toHaveAccessibleName('Save');\n  await user.tab();\n  expect(button).toHaveFocus();\n});",
          "walkthrough": [
            "Step 1: Import the helpers that show the component and find its elements.",
            "Step 2: Import the helper that imitates keyboard use.",
            "Step 3: Define the small button component used by this test.",
            "Step 4: Give the symbol button the accessible name Save.",
            "Step 5: Start an async test so keyboard actions can finish before checks.",
            "Step 6: Create a fresh user helper for this test.",
            "Step 7: Show the button on the test page.",
            "Step 8: Find a button by its purpose and accessible name.",
            "Step 9: Check that assistive tools receive the name Save.",
            "Step 10: Press Tab and wait for keyboard focus to move.",
            "Step 11: Check that the button receives keyboard input.",
            "Step 12: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "A role plus a name checks more than a role alone.",
        "getByLabelText checks naming through labels, without requiring a role.",
        "Use real headings, buttons, links, text inputs, and checkboxes for their intended purposes.",
        "Check names, descriptions, and keyboard focus separately.",
        "Automated checks, including jest-axe, cannot prove complete accessibility."
      ],
      "commonMistakes": [
        "Finding an unnamed button by role alone misses its naming problem.",
        "Adding aria-label without considering visible instructions can confuse sighted users.",
        "Passing automated checks does not replace keyboard and assistive tool checks."
      ],
      "links": [
        {
          "title": "ByRole | Testing Library",
          "url": "https://testing-library.com/docs/queries/byrole/",
          "kind": "article",
          "language": "English",
          "why": "Shows how roles and names help find useful controls."
        }
      ]
    },
    {
      "topicId": "rtl-hooks",
      "summary": "renderHook lets you check a custom hook’s returned values. Use it when reusable logic deserves a focused test.",
      "syntax": [
        {
          "title": "Read and update a hook",
          "language": "javascript",
          "code": "const { result } = renderHook(() => useCounter());\nact(() => result.current.increment());\nexpect(result.current.count).toBe(1);",
          "parts": [
            {
              "part": "renderHook(() => useCounter())",
              "meaning": "Runs the hook inside a small test component."
            },
            {
              "part": "result.current",
              "meaning": "Holds the latest committed value returned by the hook."
            },
            {
              "part": "act(() => result.current.increment())",
              "meaning": "Applies the simple counter update before the next check."
            }
          ]
        },
        {
          "title": "Change hook inputs",
          "language": "javascript",
          "code": "const { result, rerender } = renderHook(({ step }) => useCounter(step), {\n  initialProps: { step: 1 }\n});\nrerender({ step: 2 });",
          "parts": [
            {
              "part": "initialProps: { step: 1 }",
              "meaning": "Supplies the first inputs to the callback."
            },
            {
              "part": "rerender({ step: 2 })",
              "meaning": "Runs the callback again with new inputs while keeping hook state."
            }
          ]
        },
        {
          "title": "Supply context",
          "language": "jsx",
          "code": "function Wrapper({ children }) {\n  return <CounterContext.Provider value={2}>{children}</CounterContext.Provider>;\n}\nconst { result } = renderHook(() => useCounter(), { wrapper: Wrapper });",
          "parts": [
            {
              "part": "wrapper: Wrapper",
              "meaning": "Places the hook’s test component inside the provider."
            },
            {
              "part": "value={2}",
              "meaning": "Supplies the context value the hook needs."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Read the latest hook result",
          "points": [
            "Testing a hook directly is like checking a kitchen timer before using it while cooking. You check its logic separately from controls.",
            "renderHook runs your hook inside a small test component. Its returned result.current holds the latest committed return value from that hook.",
            "act is a helper that applies pending React updates before checks. Wrap direct hook updates so assertions read the updated state.",
            "The example checks the timer’s equivalent: a counter increases correctly. Reading result.current after act avoids checking an old count accidentally."
          ]
        },
        {
          "heading": "Choose the right test boundary",
          "points": [
            "initialProps supplies the callback’s starting inputs. rerender receives new inputs and runs that callback again while preserving the hook’s existing state.",
            "The wrapper option adds surrounding components, such as a provider supplying context. initialProps does not automatically pass those inputs into the wrapper.",
            "Test reusable hooks with meaningful logic directly. For most behavior, test through a component so clicks and visible results stay connected.",
            "The synchronous act call works for this simple update. Prefer awaited async act for broader updates, especially when work continues after awaiting."
          ]
        }
      ],
      "terms": [
        {
          "term": "renderHook",
          "meaning": "renderHook runs a hook inside a test component and exposes its returned value."
        },
        {
          "term": "act",
          "meaning": "act applies pending React updates before assertions."
        },
        {
          "term": "initialProps",
          "meaning": "initialProps supplies the first inputs to the hook’s render callback."
        },
        {
          "term": "wrapper",
          "meaning": "A wrapper surrounds the tested component or hook with components it needs."
        }
      ],
      "examples": [
        {
          "title": "Update a counter hook",
          "language": "jsx",
          "environment": "node",
          "code": "import { useState } from 'react';\nimport { act, renderHook } from '@testing-library/react';\nfunction Counter() {\n  return <span>{useCounter().count}</span>;\n}\nfunction useCounter() {\n  const [count, setCount] = useState(0);\n  return { count, increment: () => setCount(n => n + 1) };\n}\ntest('increments the hook value', () => {\n  const { result } = renderHook(() => useCounter());\n  act(() => result.current.increment());\n  expect(result.current.count).toBe(1);\n});",
          "walkthrough": [
            "Step 1: Import state so the hook can keep a count.",
            "Step 2: Import the hook runner and the helper that applies updates.",
            "Step 3: Define a small component showing one way to use the hook.",
            "Step 4: Read the hook inside a component and show its count.",
            "Step 5: Define the reusable hook that this test checks directly.",
            "Step 6: Start each mounted counter at zero.",
            "Step 7: Return the count and a function that adds one using the previous value.",
            "Step 8: Start the test of the hook’s returned value.",
            "Step 9: Mount the hook in a test component and keep its result holder.",
            "Step 10: Call increment inside act so the state update finishes.",
            "Step 11: Read the latest result and check that it increased to one.",
            "Step 12: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "Prefer component tests for most user behavior.",
        "Direct tests suit reusable hooks with meaningful logic.",
        "Read result.current after the update finishes.",
        "Use initialProps followed by rerender(newProps) to change inputs.",
        "Supply required providers through wrapper; its props are separate from initialProps.",
        "Use act for direct state updates; prefer awaited async act for general cases."
      ],
      "commonMistakes": [
        "Saving result.current before an update leaves you checking an old value; read it again afterward.",
        "Calling increment outside act can leave pending updates and warnings; wrap the direct call.",
        "Expecting initialProps to reach a provider wrapper gives that provider the wrong inputs."
      ],
      "links": [
        {
          "title": "API: renderHook | Testing Library",
          "url": "https://testing-library.com/docs/react-testing-library/api/#renderhook",
          "kind": "article",
          "language": "English",
          "why": "Explains results, changing inputs, and surrounding providers together."
        }
      ]
    },
    {
      "topicId": "rtl-debugging",
      "summary": "Debugging starts with comparing what the test expects with what the page actually contains. Error messages and inspection helpers reveal that difference.",
      "syntax": [
        {
          "title": "Inspect the page while investigating",
          "language": "javascript",
          "code": "screen.debug();\nscreen.debug(screen.getByRole('button', { name: 'Save' }));\nlogRoles(container);",
          "parts": [
            {
              "part": "screen.debug()",
              "meaning": "Prints the current page structure during an investigation."
            },
            {
              "part": "screen.debug(screen.getByRole('button', { name: 'Save' }))",
              "meaning": "Prints only the selected button."
            },
            {
              "part": "logRoles(container)",
              "meaning": "Prints the roles inside the element returned as container by render."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Read the evidence first",
          "points": [
            "Debugging resembles checking a shop directory before asking for another counter. First compare the requested item with the signs that actually exist.",
            "The DOM is the page’s tree of elements. screen.debug() prints that tree; screen.debug(element) prints only the element you pass.",
            "render returns container, the element holding the rendered component. logRoles(container) lists its available roles, helping you choose a useful search.",
            "A failed getByRole query usually includes available accessible roles and names. In the example, Submit is missing because the button says Save."
          ]
        },
        {
          "heading": "Follow a small checklist",
          "points": [
            "First read the message, then print the DOM, then compare role and name. This follows the directory comparison instead of guessing blindly.",
            "Unable to find means no match appeared at that moment. Found multiple elements means a single-element query matched more than one element.",
            "Next check timing: findBy queries wait for elements that appear later. Finally check whether a required provider or other wrapper is missing.",
            "Testing Playground is a browser tool suggesting queries from page elements. The example catches the wrong query’s error without printing debugging output."
          ]
        }
      ],
      "terms": [
        {
          "term": "DOM",
          "meaning": "The DOM is the page’s tree of elements."
        },
        {
          "term": "container",
          "meaning": "The container is the element holding the component rendered for a test."
        },
        {
          "term": "logRoles",
          "meaning": "logRoles prints the roles available within an element."
        },
        {
          "term": "Testing Playground",
          "meaning": "Testing Playground is a browser tool that suggests queries for page elements."
        }
      ],
      "examples": [
        {
          "title": "Catch the wrong name and check the right one",
          "language": "jsx",
          "environment": "node",
          "code": "import { render, screen } from '@testing-library/react';\nfunction SaveButton() {\n  return <button>Save</button>;\n}\ntest('uses the name that exists', () => {\n  render(<SaveButton />);\n  expect(() => screen.getByRole('button', { name: 'Submit' })).toThrow(/Unable to find/);\n  expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();\n});",
          "walkthrough": [
            "Step 1: Import the helpers for rendering and finding the button.",
            "Step 2: Define the small component whose name the test must inspect.",
            "Step 3: Show a real button with the accessible name Save.",
            "Step 4: Start a test that compares an incorrect name with the correct one.",
            "Step 5: Place the button on the test page.",
            "Step 6: Run the failing query inside a function and check its error without printing it.",
            "Step 7: Find Save successfully and check that it is present.",
            "Step 8: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "Read the error before changing the test.",
        "Inspect the DOM, then compare role and accessible name.",
        "No match and multiple matches require different fixes.",
        "Check asynchronous appearance before adding delays.",
        "Check required wrappers after checking timing.",
        "Remove temporary debug calls when the investigation finishes."
      ],
      "commonMistakes": [
        "Adding a fixed delay can hide the wrong role or name.",
        "Replacing every single-element query with an all-elements query can hide an ambiguous test.",
        "Leaving debug printing in finished tests makes later failures harder to read."
      ],
      "links": [
        {
          "title": "Debugging | Testing Library",
          "url": "https://testing-library.com/docs/dom-testing-library/api-debugging/",
          "kind": "article",
          "language": "English",
          "why": "Shows page inspection, role listings, and query suggestions."
        }
      ]
    },
    {
      "topicId": "rtl-snapshots-mistakes",
      "summary": "A snapshot stores expected output for comparison. Keep component snapshots small and use direct checks for important behavior.",
      "explanation": [
        {
          "heading": "Keep the comparison small",
          "points": [
            "A snapshot is a saved description of output, like a packing list. It checks whether today’s contents match the version you previously approved.",
            "toMatchInlineSnapshot keeps that description inside the test. For a component, it compares the DOM structure rather than taking a picture of pixels.",
            "The example stores one button’s structure beside its assertion. Like checking one package, reviewing this short list makes unexpected changes easier to spot.",
            "Large component snapshots break after harmless structure changes. People may approve huge updates without reading them, allowing real mistakes into the expected output."
          ]
        },
        {
          "heading": "Prefer checks that explain behavior",
          "points": [
            "Use a few explicit assertions for names, visible messages, and completed actions. These explain what matters more clearly than a large saved structure.",
            "Use queryBy for absence because getBy throws when nothing matches. Use findBy when an element should appear after work finishes.",
            "Await userEvent actions before checking their results. Avoid an unnecessary waitFor, a helper that retries checks, around one immediate synchronous assertion.",
            "Use fresh state for each test and check behavior through controls. Let rendering and interaction helpers handle act unless updates happen outside them."
          ]
        }
      ],
      "terms": [
        {
          "term": "snapshot",
          "meaning": "A snapshot is a saved description of expected output."
        },
        {
          "term": "inline snapshot",
          "meaning": "An inline snapshot stores expected output inside the test code."
        },
        {
          "term": "waitFor",
          "meaning": "waitFor retries a check until it passes or its time limit ends."
        }
      ],
      "examples": [
        {
          "title": "Review a tiny button snapshot",
          "language": "jsx",
          "environment": "node",
          "code": "import { render, screen } from '@testing-library/react';\nfunction SaveButton() {\n  return <button>Save</button>;\n}\ntest('keeps a small button snapshot', () => {\n  render(<SaveButton />);\n  const button = screen.getByRole('button', { name: 'Save' });\n  expect(button).toHaveTextContent(/^Save$/);\n  expect(button).toMatchInlineSnapshot(`\n<button>\n  Save\n</button>\n`);\n});",
          "walkthrough": [
            "Step 1: Import rendering and page queries for this component test.",
            "Step 2: Define the small component whose output is easy to review.",
            "Step 3: Return one button with the text Save.",
            "Step 4: Start the test of the button’s small saved structure.",
            "Step 5: Show the component on the test page.",
            "Step 6: Find the button through its role and accessible name.",
            "Step 7: Check the exact text directly so the important expectation is clear.",
            "Step 8: Compare the button with the inline snapshot starting here.",
            "Step 9: Expect the saved structure to begin with a button element.",
            "Step 10: Expect Save as the text inside that element.",
            "Step 11: Expect the saved button element to end here.",
            "Step 12: Finish the expected snapshot text and the comparison call.",
            "Step 13: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "A DOM snapshot compares structure, not visual appearance.",
        "Keep snapshots short enough to review every changed line.",
        "Prefer direct assertions for important user behavior.",
        "Use queryBy for absence and findBy for delayed appearance.",
        "Await interactions and give each test fresh state."
      ],
      "commonMistakes": [
        "Using getByTestId everywhere, querying by class, or using container.querySelector ties checks to markup instead of meaningful controls.",
        "Wrapping ordinary helper calls in act by hand and adding waitFor around one synchronous assertion makes tests harder to read.",
        "Forgetting await on userEvent and asserting too early can check unfinished work.",
        "Testing implementation details, sharing state between tests, or using getBy for absence produces fragile or misleading tests."
      ],
      "links": [
        {
          "title": "Snapshot Testing | Jest",
          "url": "https://jestjs.io/docs/snapshot-testing",
          "kind": "article",
          "language": "English",
          "why": "Explains inline snapshots and why every update needs review."
        }
      ]
    }
  ];
