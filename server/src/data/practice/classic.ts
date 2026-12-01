// The 15 classic machine coding tasks (a time box each): the task, the build plan, the key points that the typed explanation is
// marked against, and the model answer (verified: every model solution passed 4 to 7 checks in a test browser, twice on a fresh page).
// Written with Codex, then checked and corrected by hand where a check was unreliable. A correction is made here, in the data.

import type { PracticeItem } from "./types";

export const CLASSIC_TASKS: PracticeItem[] = [
    {
      "id": "mc-todo",
      "partId": "mc-classic",
      "title": "Todo list",
      "level": "basic",
      "timeMinutes": 30,
      "requirements": [
        "Let me add a task with Add or Enter.",
        "Reject empty text and text containing only spaces.",
        "Trim the text before adding a task.",
        "Let me mark a task done and make it active again.",
        "Let me delete any task, including the last one.",
        "Add All, Active, and Done filters, and show the total number of unfinished tasks.",
        "Keep each task’s identity when I filter or delete other tasks."
      ],
      "mustHave": [
        "Both ways of adding tasks work and reject blank text.",
        "Tasks can be toggled and deleted.",
        "All three filters work without changing the stored tasks.",
        "The unfinished count stays correct across filters.",
        "Each task uses a stable key."
      ],
      "niceToHave": [
        "Show an empty message for the selected filter.",
        "Announce count changes and label every task control."
      ],
      "plan": [
        "Store tasks and the next identifier together; store the draft and selected filter separately.",
        "Derive visible tasks and the unfinished count from the full list.",
        "Build a form, filter buttons, and a list with stable keys.",
        "Connect submission, checkbox changes, and deletion to state updates.",
        "Trim new text, reject blanks, and handle empty filtered lists.",
        "Label the input, checkbox, and delete controls; expose the selected filter and count."
      ],
      "keyPoints": [
        "Tasks have stable identifiers that never depend on their positions.",
        "The filtered list and unfinished count come from the same task data.",
        "Functional updates change task data without mutating previous state.",
        "Submission trims and validates text before adding it."
      ],
      "model": {
        "code": "import { useState } from \"react\";\n\nexport default function App(props) {\n  const [data, setData] = useState({ items: [], nextId: 1 });\n  const [draft, setDraft] = useState(\"\");\n  const [filter, setFilter] = useState(\"All\");\n  const remaining = data.items.filter(item => !item.done).length;\n  const visible = data.items.filter(item =>\n    filter === \"All\" || (filter === \"Done\" ? item.done : !item.done)\n  );\n\n  function add(event) {\n    event.preventDefault();\n    const title = draft.trim();\n    if (!title) return;\n    setData(previous => ({\n      items: [...previous.items, { id: previous.nextId, title, done: false }],\n      nextId: previous.nextId + 1\n    }));\n    setDraft(\"\");\n  }\n\n  function toggle(id) {\n    setData(previous => ({\n      ...previous,\n      items: previous.items.map(item =>\n        item.id === id ? { ...item, done: !item.done } : item\n      )\n    }));\n  }\n\n  function remove(id) {\n    setData(previous => ({\n      ...previous, items: previous.items.filter(item => item.id !== id)\n    }));\n  }\n\n  return (\n    <main>\n      <h1>Todo list</h1>\n      <form onSubmit={add}>\n        <label htmlFor=\"task\">New task</label>\n        <input id=\"task\" value={draft} onChange={event => setDraft(event.target.value)}\n          onKeyDown={event => {\n            if (event.key === \"Enter\" && !event.nativeEvent.isComposing) add(event);\n          }} />\n        <button type=\"submit\">Add</button>\n      </form>\n      <div role=\"group\" aria-label=\"Filter tasks\">\n        {[\"All\", \"Active\", \"Done\"].map(name => (\n          <button key={name} type=\"button\" aria-pressed={filter === name}\n            onClick={() => setFilter(name)}>{name}</button>\n        ))}\n      </div>\n      <p role=\"status\">{remaining} tasks left</p>\n      {visible.length === 0 && <p>No tasks here.</p>}\n      <ul>\n        {visible.map(item => (\n          <li key={item.id}>\n            <label>\n              <input type=\"checkbox\" checked={item.done} onChange={() => toggle(item.id)} />\n              <span>{item.title}</span>\n            </label>\n            <button type=\"button\" aria-label={\"Delete \" + item.title}\n              onClick={() => remove(item.id)}>Delete</button>\n          </li>\n        ))}\n      </ul>\n    </main>\n  );\n}",
        "explanation": [
          "`data` owns the tasks and the next identifier, so an addition updates both together.",
          "`draft` belongs to the form; `filter` belongs to the list controls.",
          "`visible` and `remaining` are derived, so they cannot drift away from the tasks.",
          "`add` trims text and rejects blanks before changing state.",
          "The form handles submission; the Enter handler also works when the checker sends only keyboard events.",
          "Each task keeps its identifier through filtering, deletion, and checkbox changes.",
          "Checkbox labels, filter states, and the status message expose changes to assistive tools."
        ],
        "commonMistakes": [
          "Using array positions as keys can connect a checkbox to the wrong task after deletion.",
          "Saving a separate unfinished count can leave it stale after a toggle.",
          "Filtering the stored array permanently removes tasks from other views.",
          "Checking text before trimming allows tasks containing only spaces."
        ],
        "followUps": [
          {
            "question": "How would you save tasks after a reload?",
            "answer": "I would load saved tasks once when creating state. I would save changes and restore the next identifier above every saved identifier."
          },
          {
            "question": "How would you add task editing?",
            "answer": "I would keep the edited identifier and draft text in state. Saving would trim the draft and replace only the matching task."
          },
          {
            "question": "What happens when task titles repeat?",
            "answer": "Each task still has its own identifier. Toggling and deletion use that identifier, so repeated titles remain separate."
          }
        ],
        "selfCheck": [
          "Can I add tasks using both Add and Enter?",
          "Are empty and spaces-only tasks refused?",
          "Is leading and trailing space removed?",
          "Can I toggle a task in both directions?",
          "Do all filters preserve the full task list?",
          "Does the unfinished count ignore the selected filter?",
          "Can I delete the last task and then add another?",
          "Do tasks keep their keys when another task is deleted?"
        ],
        "spoken": "It adds, completes, deletes, and filters tasks while showing how many remain. I built it by storing task data, deriving the visible list, wiring events, and labeling controls. The risk is losing task identity when list positions change. Next I would save tasks across reloads."
      }
    },
    {
      "id": "mc-accordion",
      "partId": "mc-classic",
      "title": "Accordion",
      "level": "basic",
      "timeMinutes": 30,
      "requirements": [
        "Show four sections, each with a title and body.",
        "Start with every section closed.",
        "Open a section when I click its title.",
        "Close the open section when I click its title again.",
        "Keep only one section open by default.",
        "Let several sections stay open when `allowMultiple` is true.",
        "Use title buttons with `aria-expanded` and `aria-controls`, and give each body a region role."
      ],
      "mustHave": [
        "Four title buttons toggle their matching bodies.",
        "Opening another section closes the previous section by default.",
        "`allowMultiple` permits independent open sections.",
        "Buttons and regions have matching identifiers and accurate open states."
      ],
      "niceToHave": [
        "Keep closed bodies mounted to preserve their content state.",
        "Handle a change from multiple sections to one section predictably."
      ],
      "plan": [
        "Define four sections with stable identifiers, titles, and bodies.",
        "Store open identifiers and derive the allowed open sections from `allowMultiple`.",
        "Render headings, title buttons, and matching body regions.",
        "Add a toggle handler for opening and closing sections.",
        "Handle an empty selection, the last section, and changes to `allowMultiple`.",
        "Connect button and body identifiers, expose expanded states, and hide closed regions."
      ],
      "keyPoints": [
        "The parent owns open identifiers because sections share an opening rule.",
        "`allowMultiple` changes selection rules without changing the markup.",
        "Buttons provide normal keyboard activation.",
        "`hidden` and `aria-expanded` come from the same open state."
      ],
      "model": {
        "code": "import { useState } from \"react\";\n\nconst sections = [\n  { id: \"overview\", title: \"Overview\", body: \"Read the main details here.\" },\n  { id: \"setup\", title: \"Setup\", body: \"Follow the setup steps here.\" },\n  { id: \"usage\", title: \"Usage\", body: \"Find usage examples here.\" },\n  { id: \"help\", title: \"Help\", body: \"Find answers to common questions here.\" }\n];\n\nexport default function App(props) {\n  const { allowMultiple = false } = props;\n  const [openIds, setOpenIds] = useState([]);\n  const visibleIds = allowMultiple ? openIds : openIds.slice(0, 1);\n\n  function toggle(id) {\n    setOpenIds(previous => {\n      const current = allowMultiple ? previous : previous.slice(0, 1);\n      if (current.includes(id)) return current.filter(value => value !== id);\n      return allowMultiple ? [...current, id] : [id];\n    });\n  }\n\n  return (\n    <main>\n      <h1>Accordion</h1>\n      {sections.map(section => {\n        const expanded = visibleIds.includes(section.id);\n        return (\n          <section key={section.id}>\n            <h2>\n              <button type=\"button\" id={section.id + \"-title\"}\n                aria-expanded={expanded} aria-controls={section.id + \"-body\"}\n                onClick={() => toggle(section.id)}>{section.title}</button>\n            </h2>\n            <div id={section.id + \"-body\"} role=\"region\"\n              aria-labelledby={section.id + \"-title\"} hidden={!expanded}>\n              <p>{section.body}</p>\n            </div>\n          </section>\n        );\n      })}\n    </main>\n  );\n}",
        "explanation": [
          "`sections` contains fixed content outside the component because it never changes.",
          "`openIds` lives in the parent because opening one section can close another.",
          "`visibleIds` limits the display to one section when `allowMultiple` is false.",
          "`toggle` uses the previous selection to add or remove one identifier.",
          "Closed regions stay mounted with `hidden`, so their content remains available when reopened.",
          "Each button controls a named region and reports whether that region is expanded.",
          "The checker cannot verify how a screen reader announces the named regions."
        ],
        "commonMistakes": [
          "Storing open state inside each section makes the single-section rule harder to enforce.",
          "Using one shared body identifier breaks the links from the title buttons.",
          "Always replacing the open selection prevents `allowMultiple` from working.",
          "Leaving `aria-expanded` unchanged gives assistive tools the wrong state."
        ],
        "followUps": [
          {
            "question": "How would you accept sections through props?",
            "answer": "I would accept section objects with stable identifiers, titles, and bodies. I would remove open identifiers when their sections disappear."
          },
          {
            "question": "How would you fetch a body only when opened?",
            "answer": "I would keep loading, error, and result state for each section. I would reuse loaded results and ignore replies for removed sections."
          },
          {
            "question": "What happens if `allowMultiple` becomes false?",
            "answer": "The first open identifier remains visible and the others become hidden. The next toggle applies the single-section rule to the stored selection."
          }
        ],
        "selfCheck": [
          "Are all four sections closed at the start?",
          "Does clicking a title open its matching body?",
          "Does clicking an open title close it?",
          "Does opening another section close the previous one by default?",
          "Can the first and last sections stay open together with `allowMultiple`?",
          "Do the button and body identifiers match their accessibility attributes?",
          "Are closed bodies hidden?"
        ],
        "spoken": "It shows four sections with one open at a time, or several when allowed. I built it by defining sections, storing open identifiers, wiring toggles, and connecting accessible regions. The risk is letting the visible bodies disagree with their expanded states. Next I would accept section content through props."
      }
    },
    {
      "id": "mc-tabs",
      "partId": "mc-classic",
      "title": "Tabs",
      "level": "basic",
      "timeMinutes": 30,
      "requirements": [
        "Show three tabs, each linked to its own panel.",
        "Select the first tab at the start.",
        "Select a tab when I click it, and show only its panel.",
        "Move selection and focus with ArrowRight and ArrowLeft.",
        "Wrap from the last tab to the first, and from the first to the last.",
        "Use the tablist, tab, and tabpanel roles, and keep `aria-selected` accurate.",
        "Keep only the selected tab in the normal Tab key order."
      ],
      "mustHave": [
        "Three tabs show the matching panels, starting with the first.",
        "Clicking selects the correct tab.",
        "Both arrow keys move selection and focus with wrapping.",
        "Roles, selected states, and panel links stay correct."
      ],
      "niceToHave": [
        "Support Home and End to select the first and last tabs.",
        "Let keyboard users focus the active panel after leaving the tab list."
      ],
      "plan": [
        "Define three tabs with stable identifiers and panel content.",
        "Store the active position and keep button references for focus.",
        "Render the tab list, tab buttons, and linked panels.",
        "Connect clicks and arrow keys to selection and focus updates.",
        "Wrap both boundaries and add Home and End handling.",
        "Set roles, selected states, panel labels, and the active tab’s keyboard entry point."
      ],
      "keyPoints": [
        "One selected position controls both tabs and panels.",
        "Element references move focus without storing elements in state.",
        "Arrow movement wraps and activates the destination tab.",
        "Inactive panels are hidden and inactive tabs have `tabIndex` minus one."
      ],
      "model": {
        "code": "import { useRef, useState } from \"react\";\n\nconst tabs = [\n  { id: \"summary\", title: \"Summary\", body: \"Read a short summary here.\" },\n  { id: \"details\", title: \"Details\", body: \"Read the full details here.\" },\n  { id: \"settings\", title: \"Settings\", body: \"Choose your settings here.\" }\n];\n\nexport default function App(props) {\n  const [active, setActive] = useState(0);\n  const buttons = useRef([]);\n\n  function select(index) {\n    setActive(index);\n    buttons.current[index]?.focus();\n  }\n\n  function onKeyDown(event, index) {\n    let next;\n    if (event.key === \"ArrowRight\") next = (index + 1) % tabs.length;\n    else if (event.key === \"ArrowLeft\") next = (index - 1 + tabs.length) % tabs.length;\n    else if (event.key === \"Home\") next = 0;\n    else if (event.key === \"End\") next = tabs.length - 1;\n    else return;\n    event.preventDefault();\n    select(next);\n  }\n\n  return (\n    <main>\n      <h1>Tabs</h1>\n      <div role=\"tablist\" aria-label=\"Information\" aria-orientation=\"horizontal\">\n        {tabs.map((tab, index) => (\n          <button key={tab.id} type=\"button\" role=\"tab\" id={tab.id + \"-tab\"}\n            ref={element => { buttons.current[index] = element; }}\n            aria-selected={active === index} aria-controls={tab.id + \"-panel\"}\n            tabIndex={active === index ? 0 : -1}\n            onClick={() => select(index)} onKeyDown={event => onKeyDown(event, index)}>\n            {tab.title}\n          </button>\n        ))}\n      </div>\n      {tabs.map((tab, index) => (\n        <section key={tab.id} role=\"tabpanel\" id={tab.id + \"-panel\"}\n          aria-labelledby={tab.id + \"-tab\"} hidden={active !== index} tabIndex={0}>\n          <p>{tab.body}</p>\n        </section>\n      ))}\n    </main>\n  );\n}",
        "explanation": [
          "`active` lives in the parent because the tab buttons and panels need the same selection.",
          "`buttons` holds element references so keyboard changes can move focus without extra state.",
          "`select` updates the selected position and focuses the matching button.",
          "`onKeyDown` uses the current button’s position and wraps at both ends.",
          "Inactive panels stay mounted but hidden, preserving any content state.",
          "Only the active tab has `tabIndex` zero; every panel is labeled by its tab.",
          "The checker verifies focus targets but cannot verify visible browser focus rings."
        ],
        "commonMistakes": [
          "Updating selection without moving focus leaves keyboard users on the old tab.",
          "Subtracting one without handling negative positions breaks wrapping from the first tab.",
          "Giving every tab `tabIndex` zero adds unnecessary keyboard stops.",
          "Showing the selected panel while leaving `aria-selected` stale reports conflicting states."
        ],
        "followUps": [
          {
            "question": "How would you support manual activation?",
            "answer": "I would store the focused position separately from the selected position. Arrow keys would move focus, while Enter or Space would select."
          },
          {
            "question": "How would vertical tabs differ?",
            "answer": "I would expose a vertical orientation on the tab list. ArrowUp and ArrowDown would replace the horizontal arrow keys."
          },
          {
            "question": "How would you handle tabs that can be removed?",
            "answer": "I would track the selected tab by a stable identifier. Removing it would select and focus a nearby remaining tab."
          }
        ],
        "selfCheck": [
          "Is the first tab selected at the start?",
          "Does each click show only the matching panel?",
          "Does ArrowRight select and focus the next tab?",
          "Does ArrowLeft select and focus the previous tab?",
          "Do both arrow keys wrap at the boundaries?",
          "Is only the selected tab in the normal Tab key order?",
          "Do tab and panel identifiers match their accessibility links?",
          "Do Home and End reach the first and last tabs?"
        ],
        "spoken": "It shows three linked panels through tabs that support clicks and wrapping arrow keys. I built it by defining content, storing selection, rendering linked panels, and adding keyboard focus handling. The risk is moving selection without moving keyboard focus. Next I would support tabs supplied through props."
      }
    },
    {
      "id": "mc-star-rating",
      "partId": "mc-classic",
      "title": "Star rating",
      "level": "basic",
      "timeMinutes": 30,
      "requirements": [
        "Show five stars by default, or use the count passed through `max`.",
        "Start with no saved rating and show text such as 0 of 5.",
        "Preview a rating when I hover over a star.",
        "Restore the saved rating when the pointer leaves the star group.",
        "Save a rating when I click a star.",
        "Clear the rating when I click the same saved star again.",
        "Use buttons with labels such as Rate 3, and show which stars belong to the current preview."
      ],
      "mustHave": [
        "The star count follows `max`, which defaults to five.",
        "Hover previews without changing the saved rating.",
        "Clicking saves a rating, and clicking that rating again clears it.",
        "Leaving restores the saved display, and each star has a readable button label."
      ],
      "niceToHave": [
        "Preview on keyboard focus and restore on blur.",
        "Expose the saved choice through `aria-pressed` and announce the displayed rating."
      ],
      "plan": [
        "Read `max`, then store the saved rating and a separate temporary preview.",
        "Derive the displayed value from the preview when one exists.",
        "Render numbered star buttons and the displayed rating text.",
        "Connect hover, pointer leave, clicks, focus, and blur to their state updates.",
        "Handle clearing a repeated choice and selecting the first or last star.",
        "Label each star, expose the saved choice, and hide decorative star symbols from assistive tools."
      ],
      "keyPoints": [
        "Saved rating and preview are separate state values.",
        "Clicking compares against the saved rating, never the preview.",
        "`max` controls both the number of buttons and the displayed total.",
        "Button labels describe the action while `aria-pressed` exposes the saved choice."
      ],
      "model": {
        "code": "import { useState } from \"react\";\n\nexport default function App(props) {\n  const { max = 5 } = props;\n  const limit = Number.isInteger(max) && max > 0 ? max : 5;\n  const [rating, setRating] = useState(0);\n  const [preview, setPreview] = useState(null);\n  const saved = Math.min(rating, limit);\n  const shown = preview === null ? saved : Math.min(preview, limit);\n\n  function choose(value) {\n    setRating(previous => Math.min(previous, limit) === value ? 0 : value);\n    setPreview(null);\n  }\n\n  return (\n    <main>\n      <h1>Star rating</h1>\n      <div role=\"group\" aria-label=\"Choose a rating\" onMouseLeave={() => setPreview(null)}>\n        {Array.from({ length: limit }, (_, index) => {\n          const value = index + 1;\n          return (\n            <button key={value} type=\"button\" aria-label={\"Rate \" + value}\n              aria-pressed={saved === value} onClick={() => choose(value)}\n              onMouseEnter={() => setPreview(value)}\n              onFocus={() => setPreview(value)} onBlur={() => setPreview(null)}>\n              <span aria-hidden=\"true\">{value <= shown ? \"★\" : \"☆\"}</span>\n            </button>\n          );\n        })}\n      </div>\n      <p role=\"status\">{shown} of {limit}</p>\n    </main>\n  );\n}",
        "explanation": [
          "`rating` stores the saved choice; `preview` stores a temporary pointer or keyboard choice.",
          "`shown` prefers the preview, while `saved` controls which button is pressed.",
          "`limit` accepts positive integers and falls back to five for invalid values.",
          "`choose` compares against the saved choice, so clicking a preview still saves it.",
          "Pointer leave and keyboard blur clear the preview without changing the saved rating.",
          "The checker can prove hover and blur behavior but cannot send pointer leave through its helpers.",
          "Filled symbols show the displayed range, while button labels describe each action."
        ],
        "commonMistakes": [
          "Using one state value for both hover and saved choice loses the rating on pointer leave.",
          "Comparing a click with the preview clears a star before it has been saved.",
          "Writing a fixed list of five buttons ignores the `max` prop.",
          "Rendering only star symbols leaves the buttons without clear accessible names."
        ],
        "followUps": [
          {
            "question": "How would you let a parent control the rating?",
            "answer": "I would accept a saved value and a change callback through props. The component would keep only the temporary preview in local state."
          },
          {
            "question": "How would you support half stars?",
            "answer": "I would define the supported values in half steps. Pointer position would choose a step, and keyboard controls would offer the same choices."
          },
          {
            "question": "How would you save the rating remotely?",
            "answer": "I would send only saved choices, rather than every preview. I would show saving errors and ignore older replies after a newer choice."
          }
        ],
        "selfCheck": [
          "Are five stars shown by default?",
          "Does a different positive `max` change the number of stars?",
          "Does hovering preview without changing the pressed choice?",
          "Does leaving the star group restore the saved rating?",
          "Can I save both the first and last ratings?",
          "Does clicking the same saved star clear the rating?",
          "Does keyboard blur restore the saved rating?",
          "Does every button have a label such as Rate 3?"
        ],
        "spoken": "It previews, saves, and clears a rating using a configurable number of stars. I built it by separating saved and preview state, deriving the display, wiring events, and labeling buttons. The risk is overwriting the saved rating during a preview. Next I would let a parent control the saved value."
      }
    },
    {
      "id": "mc-undo-redo",
      "partId": "mc-classic",
      "title": "Counter with undo and redo",
      "level": "basic",
      "timeMinutes": 30,
      "requirements": [
        "Start the counter at zero.",
        "Add buttons labeled +1, -1, and +10 to change the count.",
        "Allow negative counts.",
        "Let me undo and redo one action at a time.",
        "Disable Undo and Redo when there is no matching action.",
        "Clear the redo path when I take a new action after undoing.",
        "Show the count and the number of stored history steps, excluding the starting value.",
        "Count steps on the redo path until a new action replaces that path."
      ],
      "mustHave": [
        "All three change buttons update the count correctly.",
        "Undo and Redo restore the correct previous and next counts.",
        "New actions after undo discard the redo path.",
        "Disabled states and the stored history step count stay accurate."
      ],
      "niceToHave": [
        "Show the current position within the stored history.",
        "Announce the current count when it changes."
      ],
      "plan": [
        "Store the history values and current position together, starting with zero.",
        "Derive the current count, available navigation, and stored step count.",
        "Render change buttons, Undo, Redo, and the history summary.",
        "Append new values after cutting away any redo path.",
        "Move the position for Undo and Redo, guarding both boundaries.",
        "Verify negative values and branching, then label controls and announce count changes."
      ],
      "keyPoints": [
        "History values and the current position live in one state object.",
        "Undo and Redo move the position without changing stored values.",
        "A new action cuts away every value after the current position.",
        "Stored steps exclude the initial value and include the available redo path."
      ],
      "model": {
        "code": "import { useState } from \"react\";\n\nexport default function App(props) {\n  const [history, setHistory] = useState({ values: [0], index: 0 });\n  const count = history.values[history.index];\n  const steps = history.values.length - 1;\n  const canUndo = history.index > 0;\n  const canRedo = history.index < steps;\n\n  function change(delta) {\n    setHistory(previous => {\n      const values = previous.values.slice(0, previous.index + 1);\n      const next = values[values.length - 1] + delta;\n      return { values: [...values, next], index: values.length };\n    });\n  }\n\n  function move(direction) {\n    setHistory(previous => {\n      const index = previous.index + direction;\n      if (index < 0 || index >= previous.values.length) return previous;\n      return { ...previous, index };\n    });\n  }\n\n  return (\n    <main>\n      <h1>Counter with undo and redo</h1>\n      <p role=\"status\">Count: {count}</p>\n      <div role=\"group\" aria-label=\"Change count\">\n        <button type=\"button\" onClick={() => change(1)}>+1</button>\n        <button type=\"button\" onClick={() => change(-1)}>-1</button>\n        <button type=\"button\" onClick={() => change(10)}>+10</button>\n      </div>\n      <div role=\"group\" aria-label=\"History controls\">\n        <button type=\"button\" disabled={!canUndo} onClick={() => move(-1)}>Undo</button>\n        <button type=\"button\" disabled={!canRedo} onClick={() => move(1)}>Redo</button>\n      </div>\n      <p id=\"history-steps\">History steps: {steps}</p>\n      <p id=\"history-position\">Position: {history.index} of {steps}</p>\n    </main>\n  );\n}",
        "explanation": [
          "`history` owns both the values and position so each update keeps them consistent.",
          "`count` comes from the current position rather than a separate state value.",
          "`change` keeps values through the current position and appends the new count.",
          "Cutting the array removes the redo path before a new action is saved.",
          "`move` changes only the position and refuses to cross either history boundary.",
          "`steps` counts stored actions, including redo actions, but excludes the initial zero.",
          "Functional updates use the latest history when actions arrive close together."
        ],
        "commonMistakes": [
          "Keeping redo values after a new action allows navigation into an abandoned history path.",
          "Mutating the history array can corrupt values needed by Undo.",
          "Saving the count separately from history can leave them out of sync.",
          "Counting the initial zero as an action makes the history summary too large."
        ],
        "followUps": [
          {
            "question": "How would you cap the history size?",
            "answer": "I would keep only a fixed number of recent values after appending. I would adjust the current position when older values are removed."
          },
          {
            "question": "How would you handle a large document instead of a number?",
            "answer": "I would compare storing full snapshots with storing reversible edits. Snapshots are simpler, while edits can use less memory for large documents."
          },
          {
            "question": "How would you add a reset action?",
            "answer": "I would first decide whether reset should be undoable. An undoable reset appends zero; a fresh reset replaces the entire history with zero."
          }
        ],
        "selfCheck": [
          "Does the counter start at zero with no history steps?",
          "Do +1, -1, and +10 work, including negative results?",
          "Can I undo all the way back to zero?",
          "Can I redo all the way to the newest value?",
          "Are Undo and Redo disabled at their boundaries?",
          "Does a new action after Undo remove the old redo path?",
          "Does the history step count exclude the initial zero?",
          "Does the position change without losing stored steps during Undo and Redo?"
        ],
        "spoken": "It changes a counter and lets me undo or redo each saved action. I built it by storing history with a position, deriving the count, wiring actions, and guarding boundaries. The risk is keeping an old redo path after a new action. Next I would limit history size for longer sessions."
      }
    },
    {
      "id": "mc-modal",
      "partId": "mc-classic",
      "title": "Modal with focus handling",
      "level": "intermediate",
      "timeMinutes": 45,
      "requirements": [
        "Show an Open button that opens a modal through a portal into the page body.",
        "Give the modal a visible title, a dialog role, and modal semantics.",
        "Move focus to the first control when the modal opens.",
        "Close it with Close, Escape, or a click directly on the overlay.",
        "Keep the modal open when I click inside the dialog.",
        "Keep Tab and Shift+Tab inside the modal, including at both ends.",
        "Return focus to Open after every way of closing."
      ],
      "mustHave": [
        "Render the dialog through a portal into `document.body`.",
        "Support all three close actions without closing on dialog clicks.",
        "Move focus inside, trap both tab directions, and restore focus.",
        "Use a named dialog and real buttons."
      ],
      "niceToHave": [
        "Lock background scrolling while the modal is open.",
        "Make background content inert while the modal is open.",
        "Support nested dialogs with a shared focus manager."
      ],
      "plan": [
        "Create `open` state and refs for the opener and dialog.",
        "Build the Open button, overlay, named dialog, and two dialog controls.",
        "Render the overlay through `createPortal` into `document.body`.",
        "Wire Open, Close, Escape, and direct overlay clicks.",
        "Focus the first control and restore the opener during effect cleanup.",
        "Handle forward and backward Tab movement with a focusable control list.",
        "Check dialog naming, focus boundaries, and every close path."
      ],
      "keyPoints": [
        "Portal placement does not replace focus handling.",
        "The open effect owns focus movement and listener cleanup.",
        "The focus trap handles both ends and both directions.",
        "Only a direct overlay click closes the dialog."
      ],
      "model": {
        "code": "import { useEffect, useRef, useState } from \"react\";\nimport { createPortal } from \"react-dom\";\n\nexport default function App(props) {\n  const [open, setOpen] = useState(false);\n  const opener = useRef(null);\n  const dialog = useRef(null);\n\n  useEffect(() => {\n    if (!open) return;\n    const trigger = opener.current;\n    const panel = dialog.current;\n    const controls = () => [...panel.querySelectorAll(\n      'button:not([disabled]), input:not([disabled]), [tabindex=\"0\"]'\n    )];\n    (controls()[0] || panel).focus();\n    function onKey(event) {\n      if (event.key === \"Escape\") {\n        event.preventDefault();\n        setOpen(false);\n      }\n      if (event.key !== \"Tab\") return;\n      event.preventDefault();\n      const items = controls();\n      if (!items.length) {\n        panel.focus();\n        return;\n      }\n      const index = items.indexOf(document.activeElement);\n      const next = index < 0 ? (event.shiftKey ? items.length - 1 : 0)\n        : (index + (event.shiftKey ? -1 : 1) + items.length) % items.length;\n      items[next].focus();\n    }\n    document.addEventListener(\"keydown\", onKey);\n    return () => {\n      document.removeEventListener(\"keydown\", onKey);\n      trigger?.focus();\n    };\n  }, [open]);\n\n  return <>\n    <button id=\"open\" ref={opener} onClick={() => setOpen(true)}>Open</button>\n    {open && createPortal(\n      <div data-overlay=\"true\" style={{ position: \"fixed\", inset: 0,\n        background: \"rgba(0,0,0,0.4)\", display: \"grid\", placeItems: \"center\" }}\n        onClick={event => {\n          if (event.target === event.currentTarget) setOpen(false);\n        }}>\n        <section ref={dialog} role=\"dialog\" aria-modal=\"true\"\n          aria-labelledby=\"modal-title\" tabIndex={-1}>\n          <h2 id=\"modal-title\">Edit note</h2>\n          <label htmlFor=\"note\">Note</label>\n          <input id=\"note\" />\n          <button id=\"close\" onClick={() => setOpen(false)}>Close</button>\n        </section>\n      </div>, document.body\n    )}\n  </>;\n}",
        "explanation": [
          "`open` lives in `App` because the opener and dialog both depend on it.",
          "`opener` and `dialog` store DOM nodes without causing extra renders.",
          "`createPortal` places the overlay under `document.body` while keeping React event handling.",
          "The effect focuses the first control and removes its document listener when the dialog closes.",
          "The Tab handler cycles through the controls in either direction and handles an empty control list.",
          "Comparing the click target with the overlay prevents dialog clicks from closing it.",
          "Cleanup restores focus to the opener after Close, Escape, or an overlay click.",
          "The checker proves portal placement and focus behavior; visual overlay coverage needs a browser check."
        ],
        "commonMistakes": [
          "Letting a click inside the dialog bubble into an unconditional overlay close handler.",
          "Handling forward Tab while forgetting Shift+Tab at the first control.",
          "Leaving the document key listener attached after closing.",
          "Closing the dialog without returning focus to the opener."
        ],
        "followUps": [
          {
            "question": "How would you stop background interaction?",
            "answer": "I would mark the background container inert while the dialog is open. I would restore its previous setting during cleanup."
          },
          {
            "question": "How would you support arbitrary dialog content?",
            "answer": "I would expand the focusable selector and exclude hidden controls. I would keep the empty list fallback on the dialog itself."
          },
          {
            "question": "How would nested dialogs change the design?",
            "answer": "I would keep a stack of open dialogs. Only the top dialog would handle Escape and trap focus."
          }
        ],
        "selfCheck": [
          "Does Open render the overlay directly under the page body?",
          "Does the dialog have a readable accessible name?",
          "Does focus move to the first control on opening?",
          "Do both Tab directions cycle within the dialog?",
          "Does clicking inside leave the dialog open?",
          "Do Close, Escape, and overlay clicks each close it?",
          "Does every close path restore focus to Open?"
        ],
        "spoken": "It opens a named modal and keeps keyboard focus inside until it closes. I built it by adding state, rendering a portal, wiring close actions, and managing focus. The risk is letting focus escape or failing to restore the opener. Next I would make the background inert while the modal is open."
      }
    },
    {
      "id": "mc-autocomplete",
      "partId": "mc-classic",
      "title": "Autocomplete with debounce",
      "level": "intermediate",
      "timeMinutes": 45,
      "requirements": [
        "Search a fixed city list through a fake asynchronous function after typing stops.",
        "Wait 300 milliseconds by default, with a configurable debounce delay.",
        "Make short queries respond more slowly so requests can finish out of order.",
        "Show Loading... during a request and No results when a completed search finds nothing.",
        "Clear suggestions for empty or whitespace input.",
        "Use ArrowDown and ArrowUp to highlight suggestions, wrapping at either end.",
        "Pick a suggestion with Enter or a click and fill the input.",
        "Never let an older result replace the current query or a picked suggestion."
      ],
      "mustHave": [
        "Debounce searches and clear the previous debounce timer.",
        "Ignore stale responses, including while the next query waits for its timer.",
        "Show loading, matching, empty, and no result states.",
        "Support keyboard selection and clicking a suggestion.",
        "Label the input and expose the highlighted option."
      ],
      "niceToHave": [
        "Cache completed queries to avoid repeat work.",
        "Close suggestions with Escape and support reopening with ArrowDown.",
        "Show a useful error message and retry action for failed requests."
      ],
      "plan": [
        "Define the city data and `searchCities` helper with bounded, configurable delays.",
        "Create query, results, status, selection, and highlight state plus a request version ref.",
        "Build the labelled combobox, status message, and suggestion list.",
        "Add the debounce effect and ignore responses from an old request version.",
        "Invalidate requests immediately on typing and clear stale results.",
        "Wire arrow movement, Enter selection, and option buttons.",
        "Handle whitespace, no matches, and selecting during pending work.",
        "Add listbox relationships and verify keyboard behavior."
      ],
      "keyPoints": [
        "Debouncing reduces requests; version checks prevent stale results.",
        "Request invalidation happens when input changes.",
        "The input keeps focus while the active option changes.",
        "Selection and typing have different search behavior."
      ],
      "model": {
        "code": "import { useEffect, useRef, useState } from \"react\";\n\nconst cities = [\"Paris\", \"Parma\", \"London\", \"Lisbon\", \"Lima\", \"Berlin\"];\nfunction searchCities(query, delayMs) {\n  const delay = Math.min(50, Math.max(0, delayMs)) / query.length;\n  return new Promise(resolve => setTimeout(() => {\n    resolve(cities.filter(city => city.toLowerCase().startsWith(query)));\n  }, delay));\n}\n\nexport default function App(props) {\n  const { debounceMs = 300, requestDelayMs = 50 } = props;\n  const [query, setQuery] = useState(\"\");\n  const [matches, setMatches] = useState([]);\n  const [status, setStatus] = useState(\"idle\");\n  const [active, setActive] = useState(-1);\n  const [selected, setSelected] = useState(false);\n  const version = useRef(0);\n\n  useEffect(() => {\n    const current = ++version.current;\n    const term = query.trim().toLowerCase();\n    if (!term || selected) return;\n    const timer = setTimeout(() => {\n      setStatus(\"loading\");\n      searchCities(term, requestDelayMs).then(result => {\n        if (version.current !== current) return;\n        setMatches(result);\n        setActive(-1);\n        setStatus(\"done\");\n      });\n    }, debounceMs);\n    return () => {\n      clearTimeout(timer);\n      if (version.current === current) version.current++;\n    };\n  }, [query, selected, debounceMs, requestDelayMs]);\n\n  function change(value) {\n    version.current++;\n    setQuery(value);\n    setSelected(false);\n    setMatches([]);\n    setActive(-1);\n    setStatus(\"idle\");\n  }\n  function pick(city) {\n    version.current++;\n    setQuery(city);\n    setSelected(true);\n    setMatches([]);\n    setActive(-1);\n    setStatus(\"idle\");\n  }\n  function onKey(event) {\n    if (!matches.length) return;\n    if (event.key === \"ArrowDown\" || event.key === \"ArrowUp\") {\n      event.preventDefault();\n      const step = event.key === \"ArrowDown\" ? 1 : -1;\n      setActive(index => index < 0 ? (step === 1 ? 0 : matches.length - 1)\n        : (index + step + matches.length) % matches.length);\n    }\n    if (event.key === \"Enter\" && active >= 0) {\n      event.preventDefault();\n      pick(matches[active]);\n    }\n  }\n  return <div>\n    <label htmlFor=\"city\">City</label>\n    <input id=\"city\" role=\"combobox\" autoComplete=\"off\" value={query}\n      aria-autocomplete=\"list\" aria-expanded={matches.length > 0}\n      aria-controls=\"cities\" aria-activedescendant={active < 0 ? undefined : \"city-\" + active}\n      onChange={event => change(event.target.value)} onKeyDown={onKey} />\n    <p role=\"status\">{status === \"loading\" ? \"Loading...\"\n      : status === \"done\" && !matches.length ? \"No results\" : \"\"}</p>\n    <ul id=\"cities\" role=\"listbox\" aria-label=\"City suggestions\">\n      {matches.map((city, index) => <li key={city} id={\"city-\" + index}\n        role=\"option\" aria-selected={active === index}\n        style={{ backgroundColor: active === index ? \"lightblue\" : undefined }}>\n        <button tabIndex={-1} onMouseDown={event => event.preventDefault()}\n          onClick={() => pick(city)}>{city}</button>\n      </li>)}\n    </ul>\n  </div>;\n}",
        "explanation": [
          "`query` belongs to `App` because both the input and search effect use it.",
          "`matches`, `status`, and `active` describe the current search and keyboard position.",
          "`selected` stops picking a suggestion from immediately starting another search.",
          "`version` changes immediately on input, so an old response cannot appear during the next debounce wait.",
          "The effect owns its debounce timer and invalidates pending work during cleanup.",
          "`searchCities` uses a fixed list and shorter delays for longer queries, capped at 50 milliseconds.",
          "Arrow keys change the active option while DOM focus stays on the input.",
          "The checker can verify option attributes; screen reader speech needs a separate manual check."
        ],
        "commonMistakes": [
          "Starting a new request on every keystroke without cancelling the previous debounce timer.",
          "Invalidating old requests only when the next request starts, leaving a gap during debounce.",
          "Keeping an active index after results change and selecting a missing option.",
          "Starting another search immediately after filling the input with a picked city."
        ],
        "followUps": [
          {
            "question": "Why use a request version instead of comparing query strings?",
            "answer": "The same query can be typed again after another search. A version identifies each search attempt even when its text repeats."
          },
          {
            "question": "How would you add a real server?",
            "answer": "I would pass the query to a request function and handle failures. I would keep the version guard even if requests support cancellation."
          },
          {
            "question": "How would you cache results?",
            "answer": "I would store completed results by normalized query. I would define when cached results expire before skipping new requests."
          }
        ],
        "selfCheck": [
          "Does typing wait for the debounce before starting a request?",
          "Does a pending request show Loading...?",
          "Does whitespace clear suggestions without searching?",
          "Does an unknown query show No results after completion?",
          "Do arrows wrap at both ends without moving input focus?",
          "Do Enter and a click each fill the input?",
          "Can an older response change the newest results?",
          "Does picking a result keep suggestions closed?"
        ],
        "spoken": "It searches cities after typing pauses and supports choosing a match by keyboard or click. I built it by defining search data, adding state, debouncing requests, and wiring selection. The risk is an old response replacing results for newer input. Next I would cache completed searches and add request error handling."
      }
    },
    {
      "id": "mc-pagination",
      "partId": "mc-classic",
      "title": "Pagination of a fetched list",
      "level": "intermediate",
      "timeMinutes": 45,
      "requirements": [
        "Fetch pages from a fixed set of 47 items with a fake asynchronous function.",
        "Start at page 1 with 10 items per page.",
        "Show Loading... while fetching and show only the requested page afterward.",
        "Show the current page and total, such as Page 2 of 5.",
        "Add Previous, Next, and numbered page buttons.",
        "Disable Previous on the first page and Next on the last page.",
        "Mark the current numbered button with an accessible current page attribute.",
        "Offer sizes 5, 10, and 20, resetting to page 1 when the size changes."
      ],
      "mustHave": [
        "Fetch and render the correct item slice for the current page and size.",
        "Calculate the page count from all 47 items.",
        "Bound navigation and mark the current page.",
        "Reset the page when size changes.",
        "Ignore outdated responses after navigation changes."
      ],
      "niceToHave": [
        "Keep page and size in the address bar.",
        "Cache visited pages and prefetch the next page.",
        "Add error feedback with a retry action."
      ],
      "plan": [
        "Define the 47 items and `fetchPage` helper.",
        "Create page, size, item, and loading state; derive the total page count.",
        "Build the labelled size select, status, item list, and navigation.",
        "Fetch in an effect whenever page, size, or request delay changes.",
        "Ignore responses after effect cleanup and hide old items while loading.",
        "Wire bounded navigation and reset the page during size changes.",
        "Check partial final pages, disabled controls, and current page semantics."
      ],
      "keyPoints": [
        "Page and size identify the requested slice.",
        "Ceiling division includes the partial last page.",
        "Changing size resets the page.",
        "Effect cleanup rejects obsolete responses."
      ],
      "model": {
        "code": "import { useEffect, useState } from \"react\";\n\nconst allItems = Array.from({ length: 47 }, (_, index) => \"Item \" + (index + 1));\nfunction fetchPage(page, size, delayMs) {\n  return new Promise(resolve => setTimeout(() => {\n    resolve(allItems.slice((page - 1) * size, page * size));\n  }, Math.min(50, Math.max(0, delayMs))));\n}\n\nexport default function App(props) {\n  const { requestDelayMs = 30 } = props;\n  const [page, setPage] = useState(1);\n  const [size, setSize] = useState(10);\n  const [items, setItems] = useState([]);\n  const [loading, setLoading] = useState(true);\n  const pages = Math.ceil(allItems.length / size);\n\n  useEffect(() => {\n    let cancelled = false;\n    setLoading(true);\n    setItems([]);\n    fetchPage(page, size, requestDelayMs).then(result => {\n      if (cancelled) return;\n      setItems(result);\n      setLoading(false);\n    });\n    return () => { cancelled = true; };\n  }, [page, size, requestDelayMs]);\n\n  function changeSize(event) {\n    setSize(Number(event.target.value));\n    setPage(1);\n  }\n\n  return <div>\n    <label htmlFor=\"page-size\">Items per page</label>\n    <select id=\"page-size\" value={size} onChange={changeSize}>\n      {[5, 10, 20].map(value => <option key={value} value={value}>{value}</option>)}\n    </select>\n    {loading && <p role=\"status\">Loading...</p>}\n    <ul aria-label=\"Items\" aria-busy={loading}>\n      {items.map(item => <li key={item}>{item}</li>)}\n    </ul>\n    <p id=\"page-summary\" aria-live=\"polite\">Page {page} of {pages}</p>\n    <nav aria-label=\"Pages\">\n      <button onClick={() => setPage(value => Math.max(1, value - 1))}\n        disabled={page === 1}>Previous</button>\n      {Array.from({ length: pages }, (_, index) => index + 1).map(number =>\n        <button key={number} aria-label={\"Page \" + number}\n          aria-current={page === number ? \"page\" : undefined}\n          onClick={() => setPage(number)}>{number}</button>\n      )}\n      <button onClick={() => setPage(value => Math.min(pages, value + 1))}\n        disabled={page === pages}>Next</button>\n    </nav>\n  </div>;\n}",
        "explanation": [
          "`page` and `size` live together because both determine the fetched slice.",
          "`items` stores the completed response, while `loading` describes pending work.",
          "`pages` is derived with ceiling division so the partial final page remains reachable.",
          "The effect clears old items before requesting a new page.",
          "Its cleanup flag prevents a superseded response from updating the current list.",
          "Changing size updates both controls in one event and resets the page to 1.",
          "Navigation uses bounded state updates and disabled end buttons.",
          "The current numbered button uses `aria-current` so the current page is available beyond its visual appearance."
        ],
        "commonMistakes": [
          "Using floor division and losing the partial last page.",
          "Changing size without resetting a page that may no longer exist.",
          "Showing a previous page response under the new page label.",
          "Depending only on disabled buttons without bounding page updates."
        ],
        "followUps": [
          {
            "question": "What if the server owns the item count?",
            "answer": "I would return the total count with each page response. I would derive the page count from that total and the selected size."
          },
          {
            "question": "How would you handle a failed page request?",
            "answer": "I would track an error separately from loading. A retry button would request the same page and size again."
          },
          {
            "question": "How would you support thousands of pages?",
            "answer": "I would show a small range around the current page with gaps. First and last page controls would keep distant pages reachable."
          }
        ],
        "selfCheck": [
          "Does the first page contain items 1 through 10?",
          "Does Loading... appear during every fetch?",
          "Does Next show the next slice and page label?",
          "Does the last default page contain exactly seven items?",
          "Are Previous and Next disabled at their respective ends?",
          "Does the selected page button expose the current page?",
          "Do all three sizes reset to page 1 with correct counts?",
          "Can an outdated response replace the newest requested page?"
        ],
        "spoken": "It fetches one page from 47 items and lets the user change pages or page size. I built it by defining the data, adding paging state, fetching in an effect, and wiring navigation. The risk is an outdated response showing the wrong page. Next I would add caching and an error message with retry."
      }
    },
    {
      "id": "mc-infinite-scroll",
      "partId": "mc-classic",
      "title": "Infinite scroll",
      "level": "intermediate",
      "timeMinutes": 45,
      "requirements": [
        "Load the first 10 items when the component mounts.",
        "Use a fake asynchronous function backed by exactly 100 fixed items.",
        "Observe an invisible element after the list with an intersection observer.",
        "Append the next 10 items when that element becomes visible.",
        "Show Loading... while a batch is being fetched.",
        "Ignore repeated visibility callbacks while a request is already running.",
        "Keep loaded items in order without duplicates.",
        "Stop fetching at 100 items and show No more items."
      ],
      "mustHave": [
        "Observe a sentinel and append the correct next batch.",
        "Use a synchronous guard to prevent overlapping loads.",
        "Keep existing items during later loads and show loading feedback.",
        "Stop at 100 items and show the end message.",
        "Disconnect the observer and ignore late results during cleanup."
      ],
      "niceToHave": [
        "Offer a Load more button as a manual fallback.",
        "Add error handling with a retry action.",
        "Render only nearby rows for very large lists."
      ],
      "plan": [
        "Define the fixed data and `fetchItems` helper.",
        "Create item and loading state plus a sentinel ref and request guard.",
        "Build the list, loading message, end message, and tiny invisible sentinel.",
        "Create an observer in an effect and start the first batch.",
        "Guard each request before starting it and advance the offset after success.",
        "Append results, stop at the total, and observe again after each completed batch.",
        "Disconnect on cleanup and reject late responses.",
        "Check repeated callbacks, ordering, final count, and accessible status messages."
      ],
      "keyPoints": [
        "The sentinel triggers loading through an intersection observer.",
        "A synchronous ref guard prevents overlapping loads.",
        "The offset advances only after an accepted response.",
        "Cleanup and the total count stop unwanted work."
      ],
      "model": {
        "code": "import { useEffect, useRef, useState } from \"react\";\n\nconst allItems = Array.from({ length: 100 }, (_, index) => \"Item \" + (index + 1));\nfunction fetchItems(offset, limit, delayMs) {\n  return new Promise(resolve => setTimeout(() => {\n    resolve(allItems.slice(offset, offset + limit));\n  }, Math.min(50, Math.max(0, delayMs))));\n}\n\nexport default function App(props) {\n  const { requestDelayMs = 30 } = props;\n  const [items, setItems] = useState([]);\n  const [loading, setLoading] = useState(false);\n  const sentinel = useRef(null);\n  const gate = useRef({ busy: false, offset: 0, owner: null });\n\n  useEffect(() => {\n    let alive = true;\n    const owner = {};\n    const state = gate.current;\n    state.owner = owner;\n    state.busy = false;\n    const target = sentinel.current;\n    const observer = new IntersectionObserver(entries => {\n      if (entries.some(entry => entry.isIntersecting)) load();\n    });\n    function load() {\n      if (!alive || state.busy || state.offset >= allItems.length) return;\n      state.busy = true;\n      setLoading(true);\n      fetchItems(state.offset, 10, requestDelayMs).then(batch => {\n        if (!alive || state.owner !== owner) return;\n        state.offset += batch.length;\n        state.busy = false;\n        setItems(previous => [...previous, ...batch]);\n        setLoading(false);\n        observer.unobserve(target);\n        if (state.offset < allItems.length) observer.observe(target);\n        else observer.disconnect();\n      });\n    }\n    observer.observe(target);\n    load();\n    return () => {\n      alive = false;\n      observer.disconnect();\n      if (state.owner === owner) state.busy = false;\n    };\n  }, [requestDelayMs]);\n\n  return <div>\n    <ul aria-label=\"Items\" aria-busy={loading}>\n      {items.map(item => <li key={item}>{item}</li>)}\n    </ul>\n    <p role=\"status\">{loading ? \"Loading...\"\n      : items.length === allItems.length ? \"No more items\" : \"\"}</p>\n    <div ref={sentinel} data-sentinel=\"true\" aria-hidden=\"true\"\n      style={{ height: 1, opacity: 0 }} />\n  </div>;\n}",
        "explanation": [
          "`items` lives in `App` so every completed batch appends to the same visible list.",
          "`loading` drives feedback, while `gate` holds a synchronous request guard and the next offset.",
          "A ref guard blocks duplicate requests even before React renders a loading change.",
          "The effect owns its observer and starts the first batch without waiting for visibility.",
          "After success, the offset advances by the returned count and the sentinel is observed again.",
          "Observing again allows another callback when the sentinel remains visible after a short batch.",
          "Cleanup disconnects observation and prevents a stale request from appending after unmount or a delay change.",
          "The checker simulates observer callbacks; actual scrolling, viewport intersections, and automatic repeat loading need a browser check."
        ],
        "commonMistakes": [
          "Using only loading state as a guard when multiple callbacks can arrive before the next render.",
          "Requesting the same offset again because it never advances.",
          "Replacing the list with each batch instead of appending.",
          "Hiding the sentinel with display none so it cannot intersect.",
          "Continuing to observe and fetch after all 100 items have loaded."
        ],
        "followUps": [
          {
            "question": "Why keep the sentinel visible to layout?",
            "answer": "The observer needs an element with a measurable box. Opacity hides its appearance while a one pixel height keeps it measurable."
          },
          {
            "question": "How would you recover from a failed batch?",
            "answer": "I would release the request guard and keep the same offset. I would show a retry button instead of automatically retrying without limit."
          },
          {
            "question": "What changes for an unknown total?",
            "answer": "I would let the response provide a next cursor or a has more flag. The component would stop when the server reports the end."
          }
        ],
        "selfCheck": [
          "Does mounting load exactly the first 10 items?",
          "Does an intersection append the next 10 items?",
          "Are repeated intersections ignored during a request?",
          "Do existing items remain visible while the next batch loads?",
          "Do items remain ordered without duplicates?",
          "Does the list stop at exactly 100 items?",
          "Does No more items remain after later intersection callbacks?",
          "Does cleanup disconnect observation and ignore pending results?"
        ],
        "spoken": "It loads ten items at a time as the end marker becomes visible, stopping at one hundred. I built it by defining batches, adding list state, observing a sentinel, and guarding requests. The risk is repeated observer callbacks starting duplicate loads. Next I would add a retry button and a manual loading fallback."
      }
    },
    {
      "id": "mc-carousel",
      "partId": "mc-classic",
      "title": "Image carousel with auto-play",
      "level": "intermediate",
      "timeMinutes": 45,
      "requirements": [
        "Show four fixed slides as colored boxes containing text.",
        "Start at the first slide and show its position, such as Slide 2 of 4.",
        "Let Previous and Next wrap between the first and last slides.",
        "Provide four dot buttons that jump directly to their slides.",
        "Advance automatically every 3000 milliseconds by default, with a configurable interval.",
        "Pause while the mouse is over the carousel and resume after it leaves.",
        "Clear the timer on unmount and replace it when the interval changes.",
        "Label the controls and expose the currently selected dot."
      ],
      "mustHave": [
        "Render one of four fixed colored slides and its position.",
        "Wrap in both directions and support direct dot navigation.",
        "Use a configurable interval with cleanup.",
        "Pause on pointer entry and resume on exit.",
        "Give each dot an accessible label and selected state."
      ],
      "niceToHave": [
        "Add a Pause or Play button for keyboard users.",
        "Pause while a keyboard user focuses a carousel control.",
        "Respect a reduced motion preference before starting automatic playback."
      ],
      "plan": [
        "Define four fixed slide labels and colors.",
        "Create index and paused state; derive the visible slide and position.",
        "Build the colored slide, position text, navigation, and dot buttons.",
        "Wire wrapping Previous and Next actions and direct dot selection.",
        "Add an interval effect using a functional index update.",
        "Pause on mouse entry, resume on exit, and clean up when effect inputs change.",
        "Add accessible control names and current dot state.",
        "Check timer movement, both wrap boundaries, direct navigation, and hover pause."
      ],
      "keyPoints": [
        "One index drives the visible slide and selected dot.",
        "Functional updates avoid stale timer state.",
        "The effect owns one interval and always clears it.",
        "Wrapping uses a positive modulo expression."
      ],
      "model": {
        "code": "import { useEffect, useState } from \"react\";\n\nconst slides = [\n  { text: \"Ocean\", color: \"lightblue\" },\n  { text: \"Forest\", color: \"lightgreen\" },\n  { text: \"Sunset\", color: \"peachpuff\" },\n  { text: \"Lavender\", color: \"lavender\" }\n];\n\nexport default function App(props) {\n  const { intervalMs = 3000 } = props;\n  const [index, setIndex] = useState(0);\n  const [paused, setPaused] = useState(false);\n  const total = slides.length;\n\n  useEffect(() => {\n    if (paused) return;\n    const timer = setInterval(() => {\n      setIndex(previous => (previous + 1) % total);\n    }, intervalMs);\n    return () => clearInterval(timer);\n  }, [paused, intervalMs, total]);\n\n  function move(step) {\n    setIndex(previous => (previous + step + total) % total);\n  }\n\n  return <section aria-label=\"Slides\" aria-roledescription=\"carousel\"\n    onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>\n    <div role=\"group\" aria-roledescription=\"slide\"\n      aria-label={\"Slide \" + (index + 1) + \" of \" + total}\n      style={{ backgroundColor: slides[index].color, padding: 24 }}>\n      <h2>{slides[index].text}</h2>\n    </div>\n    <p id=\"slide-position\">Slide {index + 1} of {total}</p>\n    <button onClick={() => move(-1)}>Previous</button>\n    <button onClick={() => move(1)}>Next</button>\n    <div role=\"group\" aria-label=\"Choose a slide\">\n      {slides.map((slide, number) => <button key={slide.text}\n        aria-label={\"Go to slide \" + (number + 1)} aria-pressed={index === number}\n        onClick={() => setIndex(number)}>{\"●\"}</button>)}\n    </div>\n  </section>;\n}",
        "explanation": [
          "`index` lives in `App` because the slide, position label, and dot controls all use it.",
          "`paused` controls whether the timer effect should own an active interval.",
          "Fixed slide data stays outside the component because it does not change.",
          "Functional updates let the timer use the latest index without restarting on every slide.",
          "Modulo arithmetic wraps navigation at both boundaries.",
          "The effect clears its interval on pause, unmount, or an interval prop change.",
          "Mouse leave clears the pause flag and starts a fresh interval.",
          "The checker simulates pointer entry and exit; interval prop replacement and post-unmount timer cleanup need a separate harness."
        ],
        "commonMistakes": [
          "Capturing the initial index inside the interval instead of using a functional update.",
          "Starting another interval without clearing the previous one.",
          "Using a negative remainder for Previous at the first slide.",
          "Pausing when entering a control but forgetting to resume when leaving the carousel.",
          "Rendering dots without accessible names or a current selection state."
        ],
        "followUps": [
          {
            "question": "Should manual navigation restart the timer?",
            "answer": "This version keeps the existing interval after a manual change. I would confirm the desired behavior before resetting the playback timer."
          },
          {
            "question": "How would you make automatic playback easier to control?",
            "answer": "I would add a visible Pause or Play button. I would also pause when keyboard focus enters the carousel."
          },
          {
            "question": "How would you test interval changes and unmounting?",
            "answer": "I would use a harness that can rerender props and unmount the component. Fake timers would let me verify timer replacement and cleanup directly."
          }
        ],
        "selfCheck": [
          "Does the first render show the first slide and its position?",
          "Does Previous wrap from the first slide to the fourth?",
          "Does Next wrap from the fourth slide to the first?",
          "Does every dot select its matching slide?",
          "Does the selected dot expose its pressed state?",
          "Does automatic playback use the configured interval?",
          "Does hovering pause playback until the mouse leaves?",
          "Does cleanup clear the timer on unmount and interval changes?"
        ],
        "spoken": "It shows four colored slides with wrapping controls, direct selection, and automatic playback. I built it by defining slides, adding index state, wiring navigation, and adding a timer effect. The risk is a stale interval or multiple timers advancing the slides. Next I would add a visible playback control and pause for keyboard focus."
      }
    },
    {
      "id": "mc-otp-input",
      "partId": "mc-classic",
      "title": "OTP input",
      "level": "intermediate",
      "timeMinutes": 45,
      "requirements": [
        "Build six boxes with labels from Digit 1 to Digit 6.",
        "Accept only one digit per box and move focus forward after a digit.",
        "Keep focus on the last box when its digit changes.",
        "Backspace clears a filled box; in an empty box, it moves back and clears the previous digit.",
        "Move focus with ArrowLeft and ArrowRight, stopping at the ends.",
        "Pasting exactly six digits into any box fills all boxes and focuses the last box.",
        "Ignore other pasted text and leave the existing code alone.",
        "Show Code: followed by the six digits only when every box is filled."
      ],
      "mustHave": [
        "Keep six controlled digit values in `digits`.",
        "Support digit entry, deletion, arrow keys, and full code paste.",
        "Show the complete code only after all six boxes have values.",
        "Give every box an accessible name and keep focus within the six boxes."
      ],
      "niceToHave": [
        "Select an existing digit when its box receives focus.",
        "Announce completion through a polite status region.",
        "Add a separate verification step with a clear error message."
      ],
      "plan": [
        "Create `digits` with six empty strings and `boxes` for input references.",
        "Render six labeled text inputs and a completion status.",
        "Wire `change` to validate digits, update one value, and move focus.",
        "Handle Backspace and arrow keys with bounded focus movement.",
        "Handle full code paste and reject invalid or partial pasted values.",
        "Check the first box, last box, replacement, and incomplete code.",
        "Add numeric keyboard hints, focus selection, and a polite status region."
      ],
      "keyPoints": [
        "`digits` is the source of truth for the code.",
        "`boxes` exists only to move focus.",
        "Typing, deletion, and paste each have explicit validation rules.",
        "Completion is derived from all six values."
      ],
      "model": {
        "code": "import { useRef, useState } from \"react\";\n\nexport default function App(props) {\n  const [digits, setDigits] = useState(Array(6).fill(\"\"));\n  const boxes = useRef([]);\n  const move = (index) => boxes.current[Math.max(0, Math.min(5, index))]?.focus();\n  function change(index, value) {\n    if (!/^\\d?$/.test(value)) return;\n    setDigits((old) => old.map((digit, i) => i === index ? value : digit));\n    if (value) move(index + 1);\n  }\n  function handleKey(event, index) {\n    if (event.key === \"Backspace\") {\n      event.preventDefault();\n      const target = digits[index] || index === 0 ? index : index - 1;\n      setDigits((old) => old.map((digit, i) => i === target ? \"\" : digit));\n      move(target);\n    } else if (event.key === \"ArrowLeft\" || event.key === \"ArrowRight\") {\n      event.preventDefault();\n      move(index + (event.key === \"ArrowLeft\" ? -1 : 1));\n    }\n  }\n  function handlePaste(event) {\n    event.preventDefault();\n    const value = event.clipboardData.getData(\"text\");\n    if (!/^\\d{6}$/.test(value)) return;\n    setDigits(value.split(\"\"));\n    move(5);\n  }\n  return (\n    <section aria-label=\"One-time code\">\n      <h1>Enter your code</h1>\n      {digits.map((digit, index) => (\n        <input key={index} id={\"digit-\" + index}\n          ref={(element) => { boxes.current[index] = element; }}\n          aria-label={\"Digit \" + (index + 1)} type=\"text\" inputMode=\"numeric\"\n          maxLength={1} pattern=\"[0-9]\" value={digit}\n          onFocus={(event) => event.target.select()}\n          onChange={(event) => change(index, event.target.value)}\n          onKeyDown={(event) => handleKey(event, index)} onPaste={handlePaste} />\n      ))}\n      <p role=\"status\">{digits.every(Boolean) ? \"Code: \" + digits.join(\"\") : \"\"}</p>\n    </section>\n  );\n}",
        "explanation": [
          "`digits` lives in `App` because completion depends on all six boxes.",
          "Each controlled input displays exactly one entry from `digits`.",
          "`boxes` holds input references because moving focus does not need a render.",
          "`change` accepts an empty string or one digit and ignores everything else.",
          "`handleKey` prevents native Backspace behavior so deletion follows one clear rule.",
          "`handlePaste` replaces the full code only after validating all six characters.",
          "The status stays empty until every entry passes the completion check.",
          "The checker proves focus movement but cannot prove numeric keyboard appearance on a phone."
        ],
        "commonMistakes": [
          "Using numeric inputs can allow signs and removes control over leading zeroes.",
          "Moving focus past either end causes missing reference errors.",
          "Letting native Backspace run can delete a second value after custom handling.",
          "Accepting partial paste without a clear rule can silently shift the code."
        ],
        "followUps": [
          {
            "question": "How would you support a code with a different length?",
            "answer": "I would take a length prop and use it for initialization and bounds. I would also build paste validation from that length."
          },
          {
            "question": "When would you submit the code?",
            "answer": "I would keep submission separate from editing. A Verify button could send the complete code and show pending or error states."
          },
          {
            "question": "How would you handle automatic code filling?",
            "answer": "I would add a suitable autocomplete hint and test actual browser behavior. I would also handle full code input without relying only on paste."
          }
        ],
        "selfCheck": [
          "Do all six boxes have distinct accessible names?",
          "Does a valid digit move focus forward?",
          "Does the last box keep focus after entry?",
          "Does Backspace in an empty box clear the previous digit?",
          "Do arrow keys stop at both ends?",
          "Does a valid paste replace the whole code?",
          "Does invalid paste leave the code unchanged?",
          "Does removing any digit hide the complete code?"
        ],
        "spoken": "It collects six digits and supports focus movement, deletion, and full code paste. I built it by storing digits, rendering labeled inputs, wiring editing events, and deriving completion. The risk is inconsistent focus at the first or last box. Next I would add a verification request with clear pending and error states."
      }
    },
    {
      "id": "mc-countdown",
      "partId": "mc-classic",
      "title": "Countdown timer",
      "level": "intermediate",
      "timeMinutes": 30,
      "requirements": [
        "Start from the `seconds` prop, using 60 when it is omitted.",
        "Show the remaining time as minutes and seconds with two digits each.",
        "Provide Start, Pause, and Reset buttons.",
        "Disable Start while the countdown runs and prevent duplicate timers.",
        "Use `tickMs` for the tick length, with a default of 1000 milliseconds.",
        "Pause without losing the remaining time; Reset restores the starting value and stops.",
        "At zero, stop, disable Start, and show Time is up.",
        "Clear the timer on pause, reset, and unmount; treat invalid durations as zero."
      ],
      "mustHave": [
        "Store remaining seconds and running state separately.",
        "Create one interval in an effect and clear it during cleanup.",
        "Support Start, Pause, Reset, and a zero boundary.",
        "Format the display as `mm:ss` and show the completion message."
      ],
      "niceToHave": [
        "Disable controls when their action has no effect.",
        "Handle invalid duration and tick props without creating a busy timer.",
        "Add elapsed time correction for background tabs."
      ],
      "plan": [
        "Normalize `seconds` and `tickMs`, then create `remaining` and `running` state.",
        "Render the formatted time and three controls.",
        "Wire Start, Pause, and Reset to state changes.",
        "Create one interval while running and return its cleanup function.",
        "Clamp each decrement at zero and stop when zero is reached.",
        "Check zero input, repeated starts, pause stability, and reset during a run.",
        "Name the timer and announce the completion message without announcing every tick."
      ],
      "keyPoints": [
        "`remaining` and `running` represent separate facts.",
        "The effect owns one interval and its cleanup.",
        "Functional updates prevent stale countdown values.",
        "The display is derived from seconds and never stores a second time value."
      ],
      "model": {
        "code": "import { useEffect, useState } from \"react\";\n\nexport default function App(props) {\n  const { seconds = 60, tickMs = 1000 } = props;\n  const startSeconds = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;\n  const delay = Number.isFinite(tickMs) && tickMs > 0 ? tickMs : 1000;\n  const [remaining, setRemaining] = useState(startSeconds);\n  const [running, setRunning] = useState(false);\n\n  useEffect(() => {\n    if (!running) return;\n    const timer = setInterval(() => {\n      setRemaining((old) => Math.max(0, old - 1));\n    }, delay);\n    return () => clearInterval(timer);\n  }, [running, delay]);\n\n  useEffect(() => {\n    if (remaining === 0) setRunning(false);\n  }, [remaining]);\n\n  function reset() {\n    setRunning(false);\n    setRemaining(startSeconds);\n  }\n  const minutes = String(Math.floor(remaining / 60)).padStart(2, \"0\");\n  const secondsPart = String(remaining % 60).padStart(2, \"0\");\n  return (\n    <section aria-label=\"Countdown\">\n      <h1>Countdown</h1>\n      <p role=\"timer\" aria-label=\"Time remaining\">{minutes}:{secondsPart}</p>\n      <button disabled={running || remaining === 0}\n        onClick={() => setRunning(true)}>Start</button>\n      <button disabled={!running} onClick={() => setRunning(false)}>Pause</button>\n      <button onClick={reset}>Reset</button>\n      <p role=\"status\">{remaining === 0 ? \"Time is up\" : \"\"}</p>\n    </section>\n  );\n}",
        "explanation": [
          "`remaining` belongs in `App` because the display and controls both read it.",
          "`running` records whether time should pass, independently of the stored duration.",
          "The interval effect depends on `running` and `delay`, so normal ticks do not create more intervals.",
          "A functional update reads the latest remaining value and clamps it at zero.",
          "A second effect stops the running state after the countdown reaches zero.",
          "`reset` restores the current normalized duration prop; other prop changes do not replace the remaining value.",
          "Cleanup clears the interval on pause, reset, delay changes, and unmount.",
          "The checker cannot inspect callbacks after unmount; background tab accuracy also needs a real browser test."
        ],
        "commonMistakes": [
          "Creating an interval in the click handler can start multiple timers.",
          "Reading a captured remaining value inside the interval can freeze the countdown.",
          "Forgetting cleanup leaves intervals running after pause or unmount.",
          "Allowing negative values makes the display and completion state disagree."
        ],
        "followUps": [
          {
            "question": "How would you avoid drift in a background tab?",
            "answer": "I would store a deadline and calculate the remaining duration from elapsed time. The interval would only refresh the display."
          },
          {
            "question": "Why keep running state separate from remaining time?",
            "answer": "A paused timer still has remaining time. Separate state lets Pause preserve that value and makes button behavior clear."
          },
          {
            "question": "How would you test cleanup after unmount?",
            "answer": "I would mount the component with controlled timers, start it, and unmount it. Then I would confirm no timer remains scheduled."
          }
        ],
        "selfCheck": [
          "Does the default display start at 01:00?",
          "Is Start disabled during a run?",
          "Does Pause hold the same remaining value?",
          "Does Reset stop the timer and restore the duration?",
          "Does the countdown stop at 00:00?",
          "Is the interval cleared during cleanup?",
          "Can checks shorten the tick through `tickMs`?"
        ],
        "spoken": "It counts down from a supplied duration with start, pause, and reset controls. I built it by storing time and running state, rendering controls, and adding an interval with cleanup. The risk is duplicate intervals or stale values causing incorrect ticks. Next I would calculate elapsed time to handle delayed browser callbacks."
      }
    },
    {
      "id": "mc-nested-comments",
      "partId": "mc-classic",
      "title": "Nested comments",
      "level": "hard",
      "timeMinutes": 60,
      "requirements": [
        "Start with a nested thread containing three levels of comments.",
        "Show the total comment count, including hidden replies.",
        "Add top-level comments through a form and reject blank text.",
        "Give every comment a Reply button that opens its own inline form.",
        "Trim submitted text, append replies under their parent, and provide Cancel.",
        "Give every comment Collapse or Expand to hide or show its replies.",
        "Delete a comment together with every reply below it.",
        "Update the tree immutably with recursive helpers and keep stable comment identifiers."
      ],
      "mustHave": [
        "Store the nested thread in `comments` and render it recursively.",
        "Use recursive helpers to add replies, remove subtrees, and count comments.",
        "Support top-level comments, inline replies, collapse, and delete.",
        "Reject blank submissions and keep the total accurate."
      ],
      "niceToHave": [
        "Focus each reply input when its form opens.",
        "Let Cancel close a reply form without adding anything.",
        "Expand the parent automatically after adding a reply."
      ],
      "plan": [
        "Define the starting tree, stable identifier counter, and `comments` state.",
        "Write recursive helpers for counting, adding a reply, and removing a subtree.",
        "Render a reusable form and recursive comment items.",
        "Wire top-level add, reply, and delete using functional state updates.",
        "Keep reply form visibility and collapse state within each comment item.",
        "Handle blank text, hidden replies, deletion, and an empty thread.",
        "Add unique input labels, expanded state, and focus when opening reply forms."
      ],
      "keyPoints": [
        "The tree remains nested and updates through recursive immutable helpers.",
        "The total comes from data, including collapsed descendants.",
        "Drafts and visibility state stay close to the comment that owns them.",
        "Deleting a node removes its entire branch."
      ],
      "model": {
        "code": "import { useRef, useState } from \"react\";\n\nconst initial = [{ id: \"c1\", text: \"First comment\", replies: [\n  { id: \"c2\", text: \"First reply\", replies: [\n    { id: \"c3\", text: \"Deep reply\", replies: [] }\n  ] }\n] }];\nfunction total(nodes) {\n  return nodes.reduce((sum, node) => sum + 1 + total(node.replies), 0);\n}\nfunction appendReply(nodes, parentId, reply) {\n  return nodes.map((node) => node.id === parentId\n    ? { ...node, replies: [...node.replies, reply] }\n    : { ...node, replies: appendReply(node.replies, parentId, reply) });\n}\nfunction removeComment(nodes, id) {\n  return nodes.filter((node) => node.id !== id)\n    .map((node) => ({ ...node, replies: removeComment(node.replies, id) }));\n}\nfunction Compose({ id, label, onSave, onCancel }) {\n  const [draft, setDraft] = useState(\"\");\n  function save(event) {\n    event.preventDefault();\n    const text = draft.trim();\n    if (!text) return;\n    onSave(text);\n    setDraft(\"\");\n  }\n  return (\n    <form onSubmit={save}>\n      <label htmlFor={id}>{label}</label>\n      <input id={id} value={draft} autoFocus={Boolean(onCancel)}\n        onChange={(event) => setDraft(event.target.value)} />\n      <button type=\"submit\">{onCancel ? \"Post reply\" : \"Add comment\"}</button>\n      {onCancel && <button type=\"button\" onClick={onCancel}>Cancel</button>}\n    </form>\n  );\n}\nfunction CommentItem({ node, onReply, onDelete }) {\n  const [replying, setReplying] = useState(false);\n  const [expanded, setExpanded] = useState(true);\n  return (\n    <li data-id={node.id}>\n      <p className=\"comment-text\">{node.text}</p>\n      <button aria-label={\"Reply to \" + node.text} aria-expanded={replying}\n        onClick={() => setReplying((old) => !old)}>Reply</button>\n      <button aria-expanded={expanded} aria-controls={\"replies-\" + node.id}\n        aria-label={(expanded ? \"Collapse \" : \"Expand \") + node.text}\n        onClick={() => setExpanded((old) => !old)}>{expanded ? \"Collapse\" : \"Expand\"}</button>\n      <button aria-label={\"Delete \" + node.text} onClick={() => onDelete(node.id)}>Delete</button>\n      {replying && <Compose id={\"reply-\" + node.id} label={\"Reply to \" + node.text}\n        onCancel={() => setReplying(false)} onSave={(text) => {\n          onReply(node.id, text);\n          setReplying(false);\n          setExpanded(true);\n        }} />}\n      <ul id={\"replies-\" + node.id} hidden={!expanded}>\n        {node.replies.map((reply) => <CommentItem key={reply.id} node={reply}\n          onReply={onReply} onDelete={onDelete} />)}\n      </ul>\n    </li>\n  );\n}\nexport default function App(props) {\n  const [comments, setComments] = useState(initial);\n  const nextId = useRef(4);\n  function add(parentId, text) {\n    const node = { id: \"c\" + nextId.current++, text, replies: [] };\n    setComments((old) => parentId ? appendReply(old, parentId, node) : [...old, node]);\n  }\n  return (\n    <section aria-label=\"Comment thread\">\n      <h1>Comments</h1>\n      <p role=\"status\">Total comments: {total(comments)}</p>\n      <Compose id=\"new-comment\" label=\"New comment\" onSave={(text) => add(null, text)} />\n      {comments.length === 0 && <p>No comments yet</p>}\n      <ul aria-label=\"Comments\">\n        {comments.map((node) => <CommentItem key={node.id} node={node} onReply={add}\n          onDelete={(id) => setComments((old) => removeComment(old, id))} />)}\n      </ul>\n    </section>\n  );\n}",
        "explanation": [
          "`comments` lives in `App` because adding or removing any subtree changes the shared thread and total.",
          "`nextId` gives each new comment a stable key without using time or random values.",
          "`appendReply` copies each visited node and adds the new reply only under the matching parent.",
          "`removeComment` filters the matching node, which also removes its entire subtree.",
          "`total` walks the data rather than visible markup, so collapsed replies still count.",
          "Each `CommentItem` owns `replying` and `expanded` because those choices affect only that comment.",
          "Each `Compose` owns its draft, trims text, and clears it after a successful submission.",
          "Hidden reply lists stay mounted, preserving drafts and collapse choices inside their descendants."
        ],
        "commonMistakes": [
          "Changing a nested reply array in place can prevent reliable updates.",
          "Using array positions as keys can move reply drafts to the wrong comment.",
          "Counting visible list items gives the wrong total after collapsing replies.",
          "Deleting only the comment text can leave orphaned replies in the tree."
        ],
        "followUps": [
          {
            "question": "How would you support editing a comment?",
            "answer": "I would add a recursive update helper that replaces text at a matching identifier. A local form would hold the draft until Save."
          },
          {
            "question": "How would you handle a much larger thread?",
            "answer": "I would load replies only when needed and store nodes by identifier. I would also limit rendered depth or use a flat visible list."
          },
          {
            "question": "How would you save comments through a backend?",
            "answer": "I would track pending and error states for each write. Server identifiers would replace temporary identifiers after a successful response."
          }
        ],
        "selfCheck": [
          "Does the initial thread contain three nested levels?",
          "Are blank top-level comments and replies rejected?",
          "Does each reply appear under its chosen parent?",
          "Does collapsing preserve the total count?",
          "Does expanding restore the same replies?",
          "Does deleting a parent remove all its descendants?",
          "Does Cancel leave the tree unchanged?",
          "Do existing comments keep stable keys after deletion?"
        ],
        "spoken": "It shows a nested thread with adding, replying, collapsing, deletion, and a total count. I built it by defining the tree, writing recursive helpers, rendering comment items, and wiring forms. The risk is mutating nested arrays or losing stable comment identifiers. Next I would add editing with a local draft and a recursive text update."
      }
    },
    {
      "id": "mc-file-explorer",
      "partId": "mc-classic",
      "title": "File explorer tree",
      "level": "hard",
      "timeMinutes": 60,
      "requirements": [
        "Show nested folders and files using recursion, with the root folder expanded at first.",
        "Clicking a folder selects it and toggles its children.",
        "Clicking a file selects and highlights it; show the selection in a status line.",
        "Add a file or folder inside the selected folder using one name input.",
        "Trim names, reject blank names, and reject duplicate names within the same folder regardless of case.",
        "Disable adding when a file is selected, and keep the root folder protected from deletion.",
        "Delete the selected item and its descendants, then select the root folder.",
        "Sort folders before files and sort names within each group; show new children immediately."
      ],
      "mustHave": [
        "Store nested nodes with stable identifiers and render them recursively.",
        "Track selection and folder expansion independently.",
        "Add and delete items through immutable recursive updates.",
        "Show selection, validate names, and keep folders before files."
      ],
      "niceToHave": [
        "Protect the root and disable actions that do not apply.",
        "Preserve the draft and show a useful message when a name is invalid.",
        "Expand the destination folder after adding an item."
      ],
      "plan": [
        "Define the nested nodes and create tree, selection, expansion, and name state.",
        "Write recursive helpers to find a node, update a node, and remove a subtree.",
        "Render nested lists with folder buttons, file buttons, and a selection status.",
        "Wire folder toggles and file selection, then add controls for new items.",
        "Wire deletion and restore root selection after removing a branch.",
        "Handle blank names, duplicate siblings, file selection, protected root, and sorting.",
        "Add accessible labels, expanded states, selection indicators, and error announcements."
      ],
      "keyPoints": [
        "Stable identifiers separate node identity from names and positions.",
        "Selection and expansion represent independent state.",
        "Recursive helpers preserve the nested tree shape.",
        "Sorting uses copied arrays, and deletion restores a valid selection."
      ],
      "model": {
        "code": "import { useRef, useState } from \"react\";\n\nconst initial = { id: \"root\", name: \"Root\", type: \"folder\", children: [\n  { id: \"readme\", name: \"README.md\", type: \"file\" },\n  { id: \"src\", name: \"src\", type: \"folder\", children: [\n    { id: \"app\", name: \"App.js\", type: \"file\" },\n    { id: \"components\", name: \"components\", type: \"folder\", children: [] }\n  ] }\n] };\nfunction findNode(node, id) {\n  if (node.id === id) return node;\n  for (const child of node.children || []) {\n    const found = findNode(child, id);\n    if (found) return found;\n  }\n  return null;\n}\nfunction updateNode(node, id, change) {\n  if (node.id === id) return change(node);\n  return node.children ? { ...node, children: node.children.map((child) =>\n    updateNode(child, id, change)) } : node;\n}\nfunction removeNode(node, id) {\n  return node.children ? { ...node, children: node.children\n    .filter((child) => child.id !== id).map((child) => removeNode(child, id)) } : node;\n}\nfunction ordered(children) {\n  return [...children].sort((a, b) =>\n    Number(b.type === \"folder\") - Number(a.type === \"folder\") || a.name.localeCompare(b.name));\n}\nexport default function App(props) {\n  const [tree, setTree] = useState(initial);\n  const [selectedId, setSelectedId] = useState(\"root\");\n  const [expanded, setExpanded] = useState({ root: true });\n  const [name, setName] = useState(\"\");\n  const [error, setError] = useState(\"\");\n  const nextId = useRef(1);\n  const selected = findNode(tree, selectedId);\n  function select(node) {\n    setSelectedId(node.id);\n    setError(\"\");\n    if (node.type === \"folder\") {\n      setExpanded((old) => ({ ...old, [node.id]: !old[node.id] }));\n    }\n  }\n  function add(type) {\n    if (selected.type !== \"folder\") return;\n    const clean = name.trim();\n    if (!clean) { setError(\"Enter a name\"); return; }\n    if (selected.children.some((child) => child.name.toLowerCase() === clean.toLowerCase())) {\n      setError(\"Name already exists\"); return;\n    }\n    const child = { id: \"n\" + nextId.current++, name: clean, type,\n      ...(type === \"folder\" ? { children: [] } : {}) };\n    setTree((old) => updateNode(old, selectedId, (node) =>\n      ({ ...node, children: [...node.children, child] })));\n    setExpanded((old) => ({ ...old, [selectedId]: true }));\n    setName(\"\");\n    setError(\"\");\n  }\n  function remove() {\n    if (selectedId === \"root\") return;\n    setTree((old) => removeNode(old, selectedId));\n    setSelectedId(\"root\");\n    setExpanded((old) => ({ ...old, root: true }));\n    setError(\"\");\n  }\n  function renderNode(node) {\n    const folder = node.type === \"folder\";\n    const active = node.id === selectedId;\n    return (\n      <li key={node.id} data-id={node.id}>\n        <button aria-pressed={active} aria-expanded={folder ? !!expanded[node.id] : undefined}\n          aria-controls={folder ? \"children-\" + node.id : undefined}\n          style={active ? { backgroundColor: \"#dbeafe\" } : undefined}\n          onClick={() => select(node)}>\n          <span className=\"entry-name\">{node.name}</span>{folder ? \" (folder)\" : \" (file)\"}\n        </button>\n        {folder && <ul id={\"children-\" + node.id} hidden={!expanded[node.id]}>\n          {ordered(node.children).map(renderNode)}\n        </ul>}\n      </li>\n    );\n  }\n  return (\n    <section aria-label=\"File explorer\">\n      <h1>Files</h1>\n      <p role=\"status\">Selected: {selected.name} ({selected.type})</p>\n      <label htmlFor=\"item-name\">New item name</label>\n      <input id=\"item-name\" value={name} onChange={(event) => setName(event.target.value)} />\n      <button disabled={selected.type !== \"folder\"} onClick={() => add(\"file\")}>Add file</button>\n      <button disabled={selected.type !== \"folder\"} onClick={() => add(\"folder\")}>Add folder</button>\n      <button disabled={selectedId === \"root\"} onClick={remove}>Delete selected</button>\n      <p role=\"alert\">{error}</p>\n      <ul aria-label=\"Folders and files\">{renderNode(tree)}</ul>\n    </section>\n  );\n}",
        "explanation": [
          "`tree` stores the nested data; recursive helpers find, update, and remove nodes without changing existing objects.",
          "`selectedId` stores one identifier, while `selected` is derived from the current tree.",
          "`expanded` stores independent open states by identifier, preserving them across selection changes.",
          "`name` and `error` belong beside the shared add controls in `App`.",
          "`ordered` sorts a copied child array, placing folders first without mutating state.",
          "Adding validates sibling names, updates the selected folder, and expands that folder.",
          "Deletion removes the whole branch and restores a valid root selection.",
          "The checker verifies the selection attributes; visual highlight appearance needs a real browser check."
        ],
        "commonMistakes": [
          "Sorting a state array directly changes the stored tree in place.",
          "Using names as identifiers breaks selection when names repeat in different folders.",
          "Adding children to a selected file creates an invalid node shape.",
          "Keeping a deleted identifier selected makes the status and controls fail.",
          "Deleting a folder without its descendants leaves unreachable data."
        ],
        "followUps": [
          {
            "question": "How would you add rename?",
            "answer": "I would validate the new name against siblings, excluding the selected identifier. Then I would update that node while keeping its identifier unchanged."
          },
          {
            "question": "How would you load folder contents on demand?",
            "answer": "I would track loading and error states for each folder. Expanding an unloaded folder would fetch its children and keep the folder identifier stable."
          },
          {
            "question": "How would you support full tree keyboard navigation?",
            "answer": "I would add tree roles and one focusable item at a time. Arrow keys would move between visible nodes or open and close folders."
          }
        ],
        "selfCheck": [
          "Do folders appear before files without changing state arrays?",
          "Does clicking a folder update both selection and expansion?",
          "Does file selection update the status and selection indicator?",
          "Are blank and duplicate sibling names rejected?",
          "Are add actions disabled for files?",
          "Does adding expand the chosen folder?",
          "Does deletion remove the selected branch and select the root?",
          "Is the root protected from deletion?"
        ],
        "spoken": "It explores nested folders and files with selection, adding, sorting, and branch deletion. I built it by defining nodes, writing recursive helpers, rendering nested buttons, and wiring shared controls. The risk is leaving selection pointed at a deleted node. Next I would add keyboard navigation across the visible tree."
      }
    },
    {
      "id": "mc-kanban",
      "partId": "mc-classic",
      "title": "Kanban board with drag and drop",
      "level": "hard",
      "timeMinutes": 60,
      "requirements": [
        "Build Todo, Doing, and Done columns, each with its own input and Add button.",
        "Show each column name and its card count, including zero.",
        "Trim card text, reject blank cards, and clear only the input used for a successful add.",
        "Give cards stable identifiers and a Delete button; allow repeated card text.",
        "Use native dragstart, dragover, and drop events to move cards between columns.",
        "Dropping on a column appends the card; dropping on a card places it before that card.",
        "Support reordering within one column and keep self-drops unchanged.",
        "Ignore unknown drag data and keep every moved card in exactly one column."
      ],
      "mustHave": [
        "Keep all column card arrays in one `columns` state value.",
        "Support independent add forms, deletion, and derived counts.",
        "Use drag data to identify a card and allow drops with `preventDefault`.",
        "Remove the source before inserting it at the destination, including same-column moves."
      ],
      "niceToHave": [
        "Show a clear empty message for columns without cards.",
        "Add keyboard controls for moving and reordering cards.",
        "Show a visible drop position during dragging."
      ],
      "plan": [
        "Define three column names, initial cards, shared `columns` state, and a stable identifier counter.",
        "Render each column with its count, form, list, and card delete buttons.",
        "Store independent form drafts and wire trimmed additions and deletion.",
        "Write one move helper that finds the source, removes it, and inserts before a target or at the end.",
        "Wire dragstart data, dragover cancellation, and drop handlers for columns and cards.",
        "Handle self-drops, same-column moves, empty columns, and unknown identifiers.",
        "Label each input and region, then check counts and native drag behavior."
      ],
      "keyPoints": [
        "All column arrays update together in one functional state change.",
        "Drag data carries stable card identifiers.",
        "Source removal happens before destination insertion.",
        "Card drops stop propagation to prevent a second column drop."
      ],
      "model": {
        "code": "import { useRef, useState } from \"react\";\n\nconst names = [\"Todo\", \"Doing\", \"Done\"];\nconst initial = {\n  Todo: [{ id: \"k1\", text: \"Plan\" }],\n  Doing: [{ id: \"k2\", text: \"Build\" }],\n  Done: []\n};\nfunction moveCard(columns, id, destination, beforeId) {\n  if (!names.includes(destination) || id === beforeId) return columns;\n  let card;\n  for (const name of names) {\n    card = columns[name].find((item) => item.id === id);\n    if (card) break;\n  }\n  if (!card) return columns;\n  if (beforeId && !columns[destination].some((item) => item.id === beforeId)) return columns;\n  const next = Object.fromEntries(names.map((name) =>\n    [name, columns[name].filter((item) => item.id !== id)]));\n  const target = next[destination];\n  const index = beforeId ? target.findIndex((item) => item.id === beforeId) : target.length;\n  target.splice(index, 0, card);\n  return next;\n}\nexport default function App(props) {\n  const [columns, setColumns] = useState(initial);\n  const [drafts, setDrafts] = useState({ Todo: \"\", Doing: \"\", Done: \"\" });\n  const nextId = useRef(3);\n  function add(event, name) {\n    event.preventDefault();\n    const text = drafts[name].trim();\n    if (!text) return;\n    const card = { id: \"k\" + nextId.current++, text };\n    setColumns((old) => ({ ...old, [name]: [...old[name], card] }));\n    setDrafts((old) => ({ ...old, [name]: \"\" }));\n  }\n  function remove(name, id) {\n    setColumns((old) => ({ ...old, [name]: old[name].filter((card) => card.id !== id) }));\n  }\n  function drop(event, name, beforeId) {\n    event.preventDefault();\n    event.stopPropagation();\n    const id = event.dataTransfer.getData(\"text/plain\");\n    setColumns((old) => moveCard(old, id, name, beforeId));\n  }\n  return (\n    <main aria-label=\"Kanban board\">\n      <h1>Board</h1>\n      {names.map((name) => (\n        <section key={name} data-column={name} aria-labelledby={\"heading-\" + name}\n          onDragOver={(event) => event.preventDefault()}\n          onDrop={(event) => drop(event, name)}>\n          <h2 id={\"heading-\" + name}>{name} ({columns[name].length})</h2>\n          <form onSubmit={(event) => add(event, name)}>\n            <label htmlFor={\"draft-\" + name}>{name} card</label>\n            <input id={\"draft-\" + name} value={drafts[name]}\n              onChange={(event) => setDrafts((old) => ({ ...old, [name]: event.target.value }))} />\n            <button type=\"submit\" aria-label={\"Add to \" + name}>Add</button>\n          </form>\n          {columns[name].length === 0 && <p>No cards</p>}\n          <ul aria-label={name + \" cards\"}>\n            {columns[name].map((card) => (\n              <li key={card.id} data-id={card.id} draggable\n                onDragStart={(event) => {\n                  event.dataTransfer.setData(\"text/plain\", card.id);\n                  event.dataTransfer.effectAllowed = \"move\";\n                }}\n                onDragOver={(event) => event.preventDefault()}\n                onDrop={(event) => drop(event, name, card.id)}>\n                <span className=\"card-text\">{card.text}</span>\n                <button aria-label={\"Delete \" + card.text} onClick={() => remove(name, card.id)}>Delete</button>\n              </li>\n            ))}\n          </ul>\n        </section>\n      ))}\n    </main>\n  );\n}",
        "explanation": [
          "`columns` lives in `App` because a move changes two columns in one state update.",
          "`drafts` keeps separate text for each form, so adding a card clears only its own input.",
          "`nextId` assigns stable identifiers, allowing cards with matching text to remain distinct.",
          "`moveCard` finds the dragged card and creates filtered arrays before inserting it into the destination.",
          "Insertion uses the target position after removal, which handles moving forward within the same column.",
          "`drop` stops propagation so a card drop cannot also trigger an append on its column.",
          "Counts come from array lengths, so add, delete, and move share one source of truth.",
          "The checker proves event-driven ordering; drag previews, touch support, and actual pointer behavior need real browser testing."
        ],
        "commonMistakes": [
          "Leaving the source card in place creates duplicates after a move.",
          "Using a target index from before removal breaks same-column forward moves.",
          "Allowing a card drop to bubble also runs the column drop handler.",
          "Using card text as the identifier breaks repeated titles.",
          "Forgetting `preventDefault` during dragover prevents normal browser drops."
        ],
        "followUps": [
          {
            "question": "How would you support keyboard users?",
            "answer": "I would add labeled controls to move a card between columns and change its order. They would call the same move helper."
          },
          {
            "question": "How would you persist card moves?",
            "answer": "I would send the card identifier, destination column, and nearby card identifier to a backend. Failed saves would restore the previous order or show retry."
          },
          {
            "question": "Why remove the card before finding its insertion position?",
            "answer": "The destination list may also be the source list. Removing first makes the target position correct for both forward and backward moves."
          }
        ],
        "selfCheck": [
          "Does every column show its own count and labeled input?",
          "Are blank cards rejected and successful inputs cleared?",
          "Can a card move into an empty column?",
          "Does dropping on a card insert before that card?",
          "Can cards reorder both ways within one column?",
          "Does dropping a card onto itself preserve the board?",
          "Does deleting a moved card affect its current column?",
          "Does every card remain in exactly one column after a move?"
        ],
        "spoken": "It manages three columns with adding, deleting, moving, and ordering cards. I built it by storing columns, rendering independent forms, writing a move helper, and wiring native drag events. The risk is duplicate moves when card drops bubble into column handlers. Next I would add keyboard controls that call the same move helper."
      }
    }
  ];
