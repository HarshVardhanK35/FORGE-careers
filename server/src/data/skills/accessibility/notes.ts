// Accessibility notes in roadmap order, reviewed with browser-tested examples.
import type { TopicNotes } from "../../content/types";

export const ACCESSIBILITY_NOTES: TopicNotes[] = [
  {
    "topicId": "a11y-foundations",
    "summary": "Accessibility lets people with different abilities perceive, understand and operate web content. Semantic HTML, usable interactions and human evaluation work together.",
    "explanation": [
      {
        "heading": "People and barriers",
        "points": [
          "Disability can affect vision, hearing, movement, speech or cognition. Barriers arise when a design assumes everyone senses and operates information identically. Context matters too.",
          "Some conditions are permanent, while an injury can temporarily limit movement. Sunlight, noise or carrying a child can create similar situational difficulties.",
          "Assistive technology means tools supporting a person's access, including screen readers, magnification, speech input and alternative switches. Needs often overlap.",
          "The Save button below resembles a clearly marked door handle. Its familiar purpose and built-in operation reduce discovery work for different users."
        ]
      },
      {
        "heading": "What a screen reader receives",
        "points": [
          "A screen reader conveys interface information through speech or Braille. The DOM, or document object model, represents elements, including currently imperceptible material.",
          "The accessibility tree is a browser representation of exposed semantics, including roles, names and states. It is related to the DOM, not identical.",
          "A role identifies an element's kind, such as button. Its name identifies its purpose; a state describes a condition such as checked.",
          "Many desktop screen readers offer browsing commands for reading headings and text. Forms or focus mode routes relevant keys into interactive controls."
        ]
      },
      {
        "heading": "Principles and standards",
        "points": [
          "Perceivable means information has usable sensory alternatives. Operable means people can control the interface, including through a keyboard without pointer movement.",
          "Understandable means language and operation make sense. Robust means content communicates reliably through supported browsers and assistive technologies using appropriate semantics.",
          "WCAG means Web Content Accessibility Guidelines. WCAG 2.2 organizes testable success criteria under these principles, with levels A, AA and AAA.",
          "AA includes applicable A and AA criteria; AAA adds further criteria. These levels describe conformance requirements, not a person's disability severity."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Start with the user's task, then choose native HTML that expresses its purpose. Add alternatives when an essential message depends on one sense.",
          "For Save, use a button with readable text and preserve keyboard operation. ARIA, an accessibility semantics vocabulary, adds no focusability, events or styling.",
          "Inspecting a named button establishes a semantic observation. Deciding whether someone understands the saving workflow requires task evaluation with people and assistive technology.",
          "Combine automated checks, keyboard testing and manual screen-reader review. Automated success cannot establish full WCAG conformance, and this reference provides no legal advice."
        ]
      }
    ],
    "terms": [
      {
        "term": "assistive technology",
        "meaning": "Software or hardware helping a person access or operate content."
      },
      {
        "term": "DOM",
        "meaning": "The browser object representation of a document."
      },
      {
        "term": "accessibility tree",
        "meaning": "Browser information about exposed roles, names, states and relationships."
      },
      {
        "term": "WCAG",
        "meaning": "Web Content Accessibility Guidelines, containing testable accessibility success criteria."
      }
    ],
    "examples": [
      {
        "title": "Small page with a native action",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Save example</title>\n</head>\n<body>\n<main>\n<h1>Draft</h1>\n<button type=\"button\" id=\"save\">Save</button>\n<p id=\"result\">Not saved</p>\n<script>\ndocument.getElementById('save').addEventListener('click', () => {\n  document.getElementById('result').textContent = 'Saved';\n});\n</script>\n</main>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so the browser parses a modern HTML document.",
          "2. Declare English so language information is available to assistive technology.",
          "3. Start document metadata, keeping it separate from page content.",
          "4. Choose UTF-8 so text characters decode consistently.",
          "5. Set the browser document title to Save example for orientation.",
          "6. Start the visible document content.",
          "7. Identify the central page content without adding a redundant role.",
          "8. Provide a real heading for the current task.",
          "9. Create a named native action that supports keyboard activation.",
          "10. Keep the visible initial result in the page.",
          "11. Start the local interaction script; it sends no network requests.",
          "12. Handle native button activation from keyboard or pointer through its click event.",
          "13. Update visible confirmation without moving focus away from Save.",
          "14. Initially: Draft, Save, Not saved. Tab focuses Save; Enter changes Not saved to Saved. Focus remains on Save."
        ],
        "output": "Initially: Draft, Save, Not saved. Tab focuses Save; Enter changes Not saved to Saved. Focus remains on Save."
      },
      {
        "title": "Practical reading and checkbox task",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Reading preferences</title>\n</head>\n<body>\n<header><p>Reading tools</p></header>\n<main>\n<h1>Reading preferences</h1>\n<p>Choose whether to include a text transcript.</p>\n<label><input type=\"checkbox\" id=\"transcript\"> Include transcript</label>\n<h2>Why transcripts help</h2>\n<p>A transcript provides the spoken information as text.</p>\n</main>\n<footer><p>Preferences stay in this demonstration.</p></footer>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so the browser parses a modern HTML document.",
          "2. Declare English so language information is available to assistive technology.",
          "3. Start document metadata, keeping it separate from page content.",
          "4. Choose UTF-8 so text characters decode consistently.",
          "5. Set the browser document title to Reading preferences for orientation.",
          "6. Start the visible document content.",
          "7. Keep the site identity separate from the central task.",
          "8. Expose the main content for structural navigation.",
          "9. Name the task using a navigable heading.",
          "10. Explain the choice in visible text before the control.",
          "11. Associate a persistent visible label with the native checkbox.",
          "12. Identify supporting information as a subsection of the task.",
          "13. Explain an alternative that does not require hearing the recording.",
          "14. Explain that this example has no persistence or external submission.",
          "15. Visible: Reading tools; Reading preferences; Choose whether to include a text transcript.; Include transcript; Why transcripts help; A transcript provides the spoken information as text.; Preferences stay in this demonstration. The checkbox starts unchecked. Tab focuses Include transcript; Space checks it; Space unchecks it."
        ],
        "output": "Visible: Reading tools; Reading preferences; Choose whether to include a text transcript.; Include transcript; Why transcripts help; A transcript provides the spoken information as text.; Preferences stay in this demonstration. The checkbox starts unchecked. Tab focuses Include transcript; Space checks it; Space unchecks it."
      }
    ],
    "keyPoints": [
      "Accessibility includes sensory, motor and cognitive access.",
      "The accessibility tree differs from the DOM.",
      "Screen-reader browsing and control interaction use different command contexts.",
      "WCAG criteria are testable requirements; principles organize them.",
      "Automation and human evaluation answer different questions."
    ],
    "commonMistakes": [
      "Treating a passing automated scan as full conformance leaves interaction and understanding barriers undiscovered.",
      "Adding a button role to a div without keyboard behavior misrepresents its capabilities.",
      "Assuming every screen reader speaks identical wording creates unsupported testing claims."
    ],
    "links": [
      {
        "title": "WAI: Introduction to Web Accessibility",
        "url": "https://www.w3.org/WAI/fundamentals/accessibility-intro/",
        "kind": "article",
        "language": "English",
        "why": "Introduces people, barriers and the purpose of accessible web design."
      }
    ]
  },
  {
    "topicId": "a11y-semantics",
    "summary": "Semantic HTML communicates page organization and relationships beyond visual styling. Meaningful headings, landmarks and table headers make information easier to locate.",
    "syntax": [
      {
        "title": "Named navigation and central content",
        "language": "html",
        "code": "<nav aria-label=\"Primary\"><a href=\"#news\">News</a></nav>\n<main id=\"news\"><h1>News</h1></main>",
        "parts": [
          {
            "part": "aria-label=\"Primary\"",
            "meaning": "Distinguishes this navigation region from differently purposed navigation."
          },
          {
            "part": "<main id=\"news\">",
            "meaning": "Identifies the central content and an in-page link target."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Structure beyond appearance",
        "points": [
          "Semantic HTML uses elements whose meaning matches their content. A visually bold paragraph does not automatically become a heading in browser accessibility information.",
          "Think of headings as a book's contents list and landmarks as its major rooms. The examples provide both shortcuts without decorative markup.",
          "Landmarks are recognizable page regions, such as navigation and main content. They support navigation without requiring people to inspect every preceding element.",
          "Use a useful document title to identify the page among tabs. Declare its language so tools can choose appropriate language processing and pronunciation."
        ]
      },
      {
        "heading": "Headings and regions",
        "points": [
          "Choose heading levels to communicate actual hierarchy, then style them with CSS. Readers should understand sections when examining just the heading sequence.",
          "Avoid confusing heading-level jumps where possible. A skipped level alone does not automatically establish a WCAG failure; inspect the actual conveyed relationships.",
          "Use main for central content, nav for major navigation, and appropriate header, footer or aside elements. Context affects their exposed landmark roles.",
          "Different navigation purposes need distinguishable names, such as Primary and On this page. A section is not automatically a landmark without naming."
        ]
      },
      {
        "heading": "Relationships and order",
        "points": [
          "For data tables, use caption for the table's topic and th for headers. Scope associates simple column or row headers with cells.",
          "The schedule example has column labels Day and Time plus row labels Monday and Tuesday. These relationships survive changes to visual decoration.",
          "Complex tables may need explicit headers relationships or simplification. Do not assume every header association can be expressed correctly by a single scope.",
          "Source order is the sequence in the document. CSS positioning can change visual placement without changing reading order or the normal keyboard sequence."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Choose elements by purpose before appearance. Use headings for section titles, lists for related items, and tables for data.",
          "Keep source and visual sequences coherent when sequence affects meaning. In the navigation example, both link order and destinations follow the content organization.",
          "Role locators verify that navigation, headings and headers are discoverable in this fixture. They do not prove that labels describe content usefully.",
          "Review the page without its styling and inspect its heading list. Then manually check landmark navigation and table reading with supported screen readers."
        ]
      }
    ],
    "terms": [
      {
        "term": "semantic HTML",
        "meaning": "HTML whose elements express the purpose and relationships of content."
      },
      {
        "term": "landmark",
        "meaning": "A recognizable page region available for structural navigation."
      },
      {
        "term": "heading level",
        "meaning": "The rank used to express a heading's position in a hierarchy."
      },
      {
        "term": "source order",
        "meaning": "The sequence of content in the document rather than its visual placement."
      },
      {
        "term": "scope",
        "meaning": "A table header attribute identifying the cells it heads in a simple table."
      }
    ],
    "examples": [
      {
        "title": "Small structured article",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Park guide</title>\n</head>\n<body>\n<header><p>Local guides</p></header>\n<main>\n<h1>Park guide</h1>\n<h2>Opening hours</h2>\n<p>The park opens at sunrise.</p>\n</main>\n<footer><p>Guide updated today.</p></footer>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so the browser parses a modern HTML document.",
          "2. Declare English so language information is available to assistive technology.",
          "3. Start document metadata, keeping it separate from page content.",
          "4. Choose UTF-8 so text characters decode consistently.",
          "5. Set the browser document title to Park guide for orientation.",
          "6. Start the visible document content.",
          "7. Provide site context in a top-level header.",
          "8. Identify the unique central content region.",
          "9. Make the article topic its main heading.",
          "10. Start a subsection below the main heading.",
          "11. Place the supporting detail after its heading in source order.",
          "12. Place the closing site information outside the article region.",
          "13. Visible: Local guides; Park guide; Opening hours; The park opens at sunrise.; Guide updated today. One main region and headings Park guide (level 1) and Opening hours (level 2) are discoverable."
        ],
        "output": "Visible: Local guides; Park guide; Opening hours; The park opens at sunrise.; Guide updated today. One main region and headings Park guide (level 1) and Opening hours (level 2) are discoverable."
      },
      {
        "title": "Practical navigation and schedule table",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Visit schedule</title>\n<style>nav a { display: inline-block; padding: 8px; }</style>\n</head>\n<body>\n<header><p>Visitor information</p></header>\n<nav aria-label=\"Primary\">\n<a href=\"#schedule\">Schedule</a>\n</nav>\n<nav aria-label=\"On this page\">\n<a href=\"#contact\">Contact</a>\n</nav>\n<main id=\"schedule\">\n<h1>Visit schedule</h1>\n<table>\n<caption>Guided walks</caption>\n<thead>\n<tr><th scope=\"col\">Day</th><th scope=\"col\">Time</th></tr>\n</thead>\n<tbody>\n<tr><th scope=\"row\">Monday</th><td>10:00</td></tr>\n<tr><th scope=\"row\">Tuesday</th><td>14:00</td></tr>\n</tbody>\n</table>\n<h2 id=\"contact\">Contact</h2>\n<p>Ask at the entrance desk.</p>\n</main>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so the browser parses a modern HTML document.",
          "2. Declare English so language information is available to assistive technology.",
          "3. Start document metadata, keeping it separate from page content.",
          "4. Choose UTF-8 so text characters decode consistently.",
          "5. Set the browser document title to Visit schedule for orientation.",
          "6. Give the stacked navigation links padding so their pointer targets remain separated and usable.",
          "7. Start the visible document content.",
          "8. Identify the site area before its navigation.",
          "9. Distinguish the main navigation from the page navigation below.",
          "10. Link directly to the central schedule content without an external request.",
          "11. Give the second navigation a name describing its different purpose.",
          "12. Provide a local shortcut to contact details after the schedule.",
          "13. Identify the main region and the Schedule link destination.",
          "14. Provide the central page heading before its data.",
          "15. Use a data table so relationships can be represented structurally.",
          "16. Name the table using its visible caption.",
          "17. Group column headers separately from the data rows.",
          "18. Associate the Day and Time headers with their respective columns.",
          "19. Group the schedule data in the table body.",
          "20. Associate Monday with the first time value through a row header.",
          "21. Associate Tuesday with the second time value through a row header.",
          "22. Provide the second local destination as a heading below the page topic.",
          "23. Keep contact instructions adjacent to their heading.",
          "24. Visible: Visitor information; Schedule; Contact; Visit schedule; Guided walks; Day; Time; Monday; 10:00; Tuesday; 14:00; Contact; Ask at the entrance desk. Navigation names are Primary and On this page. Tab focuses Schedule, Tab focuses Contact, and Shift+Tab returns to Schedule. Enter updates the fragment to #schedule."
        ],
        "output": "Visible: Visitor information; Schedule; Contact; Visit schedule; Guided walks; Day; Time; Monday; 10:00; Tuesday; 14:00; Contact; Ask at the entrance desk. Navigation names are Primary and On this page. Tab focuses Schedule, Tab focuses Contact, and Shift+Tab returns to Schedule. Enter updates the fragment to #schedule."
      }
    ],
    "keyPoints": [
      "Choose semantic elements by purpose.",
      "Heading levels communicate hierarchy independently of font size.",
      "Name multiple navigation regions when their purposes differ.",
      "Use table headers and relationships for data.",
      "Keep meaningful source order coherent with visual order."
    ],
    "commonMistakes": [
      "Using bold paragraphs as headings removes heading navigation.",
      "Naming every small section as a landmark creates excessive navigation noise.",
      "Reordering content visually can leave a confusing reading or focus sequence.",
      "Using td for all table cells removes structural header relationships."
    ],
    "links": [
      {
        "title": "WAI: Page Structure Tutorial",
        "url": "https://www.w3.org/WAI/tutorials/page-structure/",
        "kind": "article",
        "language": "English",
        "why": "Explains page regions, headings and structural organization with linked examples."
      }
    ]
  },
  {
    "topicId": "a11y-names",
    "summary": "An accessible name identifies an element; a description adds supporting information. Prefer visible native labels and verify the resulting names for each control.",
    "syntax": [
      {
        "title": "Visible label with supporting description",
        "language": "html",
        "code": "<label for=\"email\">Email</label>\n<input id=\"email\" type=\"email\" aria-describedby=\"hint\">\n<p id=\"hint\">Use your usual address.</p>",
        "parts": [
          {
            "part": "for=\"email\"",
            "meaning": "Associates this visible label with the input whose id is email."
          },
          {
            "part": "aria-describedby=\"hint\"",
            "meaning": "Uses the referenced text as supporting description, separately from the name."
          }
        ]
      },
      {
        "title": "Name composed in reference order",
        "language": "html",
        "code": "<span id=\"action\">Save</span>\n<span id=\"object\">draft</span>\n<button type=\"button\" aria-labelledby=\"action object\">Save draft</button>",
        "parts": [
          {
            "part": "aria-labelledby=\"action object\"",
            "meaning": "References action before object, producing Save draft in this fixture."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Name, role and value",
        "points": [
          "An accessible name is the short identifier exposed for an element. A role communicates its kind, and a value represents current input or selection.",
          "For the Name textbox below, Name identifies the field and textbox identifies its role. Entered text is its value, not a replacement label.",
          "A description provides extra guidance beyond identity. Think of a parcel: its address identifies the destination, while delivery instructions explain handling.",
          "Likewise, the Email field needs Email as its stable name. Its instruction about an address belongs in supporting text, not a lengthy label.",
          "A checkbox also exposes whether it is checked. Its name should identify the choice rather than repeat its current state."
        ]
      },
      {
        "heading": "Native visible labels",
        "points": [
          "An explicit HTML label uses for matching a labelable control's unique id. This creates a programmatic relationship independent of nearby visual placement.",
          "An implicit label wraps the input and its text. Both approaches can provide names for native inputs; select the clearer structure for your layout.",
          "Activating an associated label also helps operate its control. ARIA naming references do not automatically reproduce this native pointer interaction or enlarge its target.",
          "Keep visible labels persistent, even after typing. Placeholder text disappears when users enter values and is unsuitable as the only identification or instruction.",
          "Unique IDs matter because explicit labels resolve references within the document. Duplicate values can associate text with an unintended control."
        ]
      },
      {
        "heading": "ARIA naming choices",
        "points": [
          "ARIA naming properties supplement permitted elements when native naming cannot express the needed relationship. They do not implement focus, events or keyboard behavior.",
          "Use aria-label for a concise name when appropriate visible naming text is unavailable. An icon-only Close button can use this technique deliberately.",
          "Use aria-labelledby when existing text should supply the name. For applicable controls, valid references take precedence over aria-label and native naming sources.",
          "Referenced IDs are processed in their listed order, which can differ from document order. The practical example deliberately names its button Send message.",
          "Avoid layering several competing naming techniques without a reason. A stale override can conceal an otherwise correct visible native label."
        ]
      },
      {
        "heading": "Descriptions and hidden references",
        "points": [
          "Use aria-describedby for instructions or errors that supplement a name. Multiple referenced IDs compose a description, while the control's name remains separate.",
          "Ordinarily, hidden content is excluded from accessibility exposure. Directly referenced hidden naming or description text is a special calculation case, demonstrated below.",
          "The hidden draft reference contributes to Save draft without becoming visible text. This does not make arbitrary hidden elements available for normal reading.",
          "Naming depends on the element and role; some roles prohibit author naming. Do not add aria-label indiscriminately to paragraphs, spans or every container.",
          "Keep critical instructions visible even when a programmatic description exists. People using magnification or ordinary visual reading also need that information."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Prefer native visible labels for form fields and meaningful text inside buttons. This usually keeps visual identification, programmatic naming and maintenance aligned.",
          "When composing a name, include the visible text label under WCAG Label in Name. Starting with that text is a recommended practice.",
          "The bug example visibly says Save but initially exposes Remove. That mismatch can obstruct speech input, even though automation finds a nonempty name.",
          "Repair it by removing the unnecessary aria-label so button text supplies Save. If context must distinguish duplicates, preserve visible wording in any extension."
        ]
      },
      {
        "heading": "Verify each layer separately",
        "points": [
          "Reading an aria-label attribute establishes only its literal value. Established semantic locators check calculated roles and names without writing a universal naming algorithm.",
          "Browser accessibility data supplies another observation of exposed semantics. These results still cannot establish exact screen-reader wording, reading order choices or announcement timing.",
          "The practical fixture verifies an explicit label, ordered references, an icon button and a hidden reference. Its description is tested separately from its name.",
          "Manual review should confirm useful identification, speech activation and understandable instructions. Recheck after translation because labels, references and supplementary wording can drift apart."
        ]
      }
    ],
    "terms": [
      {
        "term": "accessible name",
        "meaning": "The computed identifier associated with an element for accessibility."
      },
      {
        "term": "accessible description",
        "meaning": "Supporting information separate from the element's name."
      },
      {
        "term": "labelable control",
        "meaning": "A native HTML control that can be associated with a label element."
      },
      {
        "term": "ID reference",
        "meaning": "An attribute value pointing to an element by its unique id."
      },
      {
        "term": "ARIA",
        "meaning": "Attributes expressing accessibility roles, states, properties and relationships."
      },
      {
        "term": "Label in Name",
        "meaning": "The WCAG requirement that a control's name contain its visible text label."
      }
    ],
    "examples": [
      {
        "title": "Small explicit and implicit labels",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Name and consent</title>\n</head>\n<body>\n<main>\n<h1>Name and consent</h1>\n<label for=\"name\">Name</label>\n<input id=\"name\" autocomplete=\"name\">\n<label><input id=\"consent\" type=\"checkbox\"> Send reminders</label>\n</main>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so the browser parses a modern HTML document.",
          "2. Declare English so language information is available to assistive technology.",
          "3. Start document metadata, keeping it separate from page content.",
          "4. Choose UTF-8 so text characters decode consistently.",
          "5. Set the browser document title to Name and consent for orientation.",
          "6. Start the visible document content.",
          "7. Group the demonstration in the page's main content.",
          "8. Identify the purpose of the two controls.",
          "9. Provide a visible explicit label using the control's id.",
          "10. Expose a named textbox with a suitable autofill purpose.",
          "11. Use an implicit label to name and operate the native checkbox.",
          "12. Visible: Name and consent; Name; Send reminders. The textbox name is Name and the checkbox name is Send reminders. Tab focuses Name; entering Ada sets its value to Ada. Tab focuses Send reminders; Space checks it; Shift+Tab returns to Name."
        ],
        "output": "Visible: Name and consent; Name; Send reminders. The textbox name is Name and the checkbox name is Send reminders. Tab focuses Name; entering Ada sets its value to Ada. Tab focuses Send reminders; Space checks it; Shift+Tab returns to Name."
      },
      {
        "title": "Practical names and descriptions",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Message controls</title>\n</head>\n<body>\n<main>\n<h1>Message controls</h1>\n<label for=\"email\">Email</label>\n<input id=\"email\" type=\"email\" aria-describedby=\"hint\" autocomplete=\"email\">\n<p id=\"hint\">Use your usual address.</p>\n<p id=\"object\">message</p>\n<p id=\"action\">Send</p>\n<button type=\"button\" id=\"send\" aria-labelledby=\"action object\">Send message</button>\n<p id=\"target\" hidden>draft</p>\n<button type=\"button\" id=\"draft\" aria-labelledby=\"save target\"><span id=\"save\">Save</span></button>\n<button type=\"button\" id=\"close\" aria-label=\"Close\"><span aria-hidden=\"true\">X</span></button>\n<p id=\"result\">Ready</p>\n<script>\nfor (const id of ['send', 'draft', 'close']) {\n  document.getElementById(id).addEventListener('click', () => {\n    document.getElementById('result').textContent = id === 'send' ? 'Message prepared' : id === 'draft' ? 'Draft saved' : 'Close requested';\n  });\n}\n</script>\n</main>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so the browser parses a modern HTML document.",
          "2. Declare English so language information is available to assistive technology.",
          "3. Start document metadata, keeping it separate from page content.",
          "4. Choose UTF-8 so text characters decode consistently.",
          "5. Set the browser document title to Message controls for orientation.",
          "6. Start the visible document content.",
          "7. Place the named controls in the main content.",
          "8. Identify this collection of examples.",
          "9. Give the email input a persistent explicit label.",
          "10. Associate the hint as a description and identify the autofill purpose.",
          "11. Keep supplemental guidance visible for everyone.",
          "12. Supply the second portion of a composed button name.",
          "13. Supply the first portion even though it appears later in the document.",
          "14. Compose Send message in ID reference order, matching its visible label.",
          "15. Keep the referenced context hidden while allowing the naming calculation to use it.",
          "16. Combine visible Save and directly referenced hidden draft into Save draft.",
          "17. Name the icon-like button Close and exclude the decorative X from its name.",
          "18. Show an initial visible interaction result.",
          "19. Start a local demonstration script without sending a message.",
          "20. Attach behavior only to this known set of demonstration buttons.",
          "21. Respond to native click activation, including keyboard activation.",
          "22. Display the chosen action while leaving all controls present for inspection.",
          "23. Visible initially: Message controls; Email; Use your usual address.; message; Send; Send message; Save; X; Ready. Names: Email, Send message, Save draft, Close. Email description: Use your usual address. The word draft is hidden. Tab order is Email, Send message, Save draft, Close. Enter on Send message shows Message prepared; Space on Save draft shows Draft saved; Enter on Close shows Close requested. Shift+Tab returns to Save draft."
        ],
        "output": "Visible initially: Message controls; Email; Use your usual address.; message; Send; Send message; Save; X; Ready. Names: Email, Send message, Save draft, Close. Email description: Use your usual address. The word draft is hidden. Tab order is Email, Send message, Save draft, Close. Enter on Send message shows Message prepared; Space on Save draft shows Draft saved; Enter on Close shows Close requested. Shift+Tab returns to Save draft."
      },
      {
        "title": "Bug and fix: name contradicts the visible label",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Repair a button name</title>\n</head>\n<body>\n<main>\n<h1>Repair a button name</h1>\n<p>Bug: Save is incorrectly named Remove. Apply the repair before using this pattern.</p>\n<button type=\"button\" id=\"save\" aria-label=\"Remove\">Save</button>\n<button type=\"button\" id=\"repair\">Repair name</button>\n<p id=\"result\">Not saved</p>\n<script>\nconst save = document.getElementById('save');\ndocument.getElementById('repair').addEventListener('click', () => {\n  save.removeAttribute('aria-label');\n  document.getElementById('repair').textContent = 'Name repaired';\n});\nsave.addEventListener('click', () => {\n  document.getElementById('result').textContent = 'Saved';\n});\n</script>\n</main>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so the browser parses a modern HTML document.",
          "2. Declare English so language information is available to assistive technology.",
          "3. Start document metadata, keeping it separate from page content.",
          "4. Choose UTF-8 so text characters decode consistently.",
          "5. Set the browser document title to Repair a button name for orientation.",
          "6. Start the visible document content.",
          "7. Contain the deliberately incorrect example and its repair controls.",
          "8. State the educational purpose of this demonstration.",
          "9. Explicitly mark the inaccessible naming mismatch as a bug.",
          "10. Demonstrate the bug: the ARIA name overrides the visible Save text.",
          "11. Offer a separate native control that applies the specific repair.",
          "12. Provide a visible action result without claiming screen-reader speech.",
          "13. Start the repair and action handlers.",
          "14. Keep a reference to the exact control being repaired.",
          "15. Run the repair only when its native button is activated.",
          "16. Remove the conflicting override so visible button text supplies its name.",
          "17. Keep persistent visible confirmation that the repair has run.",
          "18. Give the demonstration Save button a simple local action.",
          "19. Show the action result independently from the naming repair.",
          "20. Initially: Repair a button name; Bug: Save is incorrectly named Remove. Apply the repair before using this pattern.; Save; Repair name; Not saved. The visible Save button initially has name Remove. Tab, Tab, Enter repairs it; Repair name becomes Name repaired. Shift+Tab focuses the button now named Save; Enter changes Not saved to Saved."
        ],
        "output": "Initially: Repair a button name; Bug: Save is incorrectly named Remove. Apply the repair before using this pattern.; Save; Repair name; Not saved. The visible Save button initially has name Remove. Tab, Tab, Enter repairs it; Repair name becomes Name repaired. Shift+Tab focuses the button now named Save; Enter changes Not saved to Saved."
      }
    ],
    "keyPoints": [
      "Names identify; descriptions supplement; values represent current input.",
      "Use native visible labels whenever suitable.",
      "Valid aria-labelledby references compose names in listed ID order for these controls.",
      "Directly referenced hidden text is a special naming case.",
      "Keep the visible text label within the accessible name.",
      "Check literal attributes, computed semantics and human experience separately."
    ],
    "commonMistakes": [
      "Replacing Save with aria-label=\"Remove\" breaks the visible label relationship and can obstruct speech input.",
      "Using aria-describedby as the only label leaves the control without its intended name.",
      "Repeating an id can associate a label or reference with the wrong element.",
      "Assuming all elements accept author-provided names ignores role-specific restrictions."
    ],
    "links": [
      {
        "title": "APG: Providing Accessible Names and Descriptions",
        "url": "https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/",
        "kind": "article",
        "language": "English",
        "why": "Explains native labels, ARIA naming, descriptions and role-specific rules with examples."
      }
    ]
  },
  {
    "topicId": "a11y-images",
    "summary": "Write text alternatives for an image's purpose in its current context. Decorative images need empty alt text; informative and functional images need useful equivalents.",
    "syntax": [
      {
        "title": "Informative and decorative alternatives",
        "language": "html",
        "code": "<img src=\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2280%22%20height%3D%2240%22%20viewBox%3D%220%200%2080%2040%22%3E%3Cpath%20d%3D%22M5%2020H65M50%205L65%2020L50%2035%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%224%22%2F%3E%3C%2Fsvg%3E\" alt=\"Follow the arrow to the right\">\n<img src=\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2280%22%20height%3D%2240%22%20viewBox%3D%220%200%2080%2040%22%3E%3Cpath%20d%3D%22M5%2020H65M50%205L65%2020L50%2035%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%224%22%2F%3E%3C%2Fsvg%3E\" alt=\"\">",
        "parts": [
          {
            "part": "alt=\"Follow the arrow to the right\"",
            "meaning": "Conveys the instructional meaning when the arrow supplies essential information."
          },
          {
            "part": "alt=\"\"",
            "meaning": "Explicitly marks an image as decorative when surrounding content already conveys its meaning."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Purpose determines the alternative",
        "points": [
          "A text alternative conveys information or function when an image cannot be perceived. Its wording depends on the image's purpose in context.",
          "Informative images communicate relevant content, such as a diagram's direction. Write the information readers need, rather than cataloguing every visible shape or color.",
          "The arrow example works like spoken directions at a junction. Follow the arrow to the right communicates the instruction without requiring the picture.",
          "The same arrow beside complete written directions may be decorative. Changing its context can change whether its information needs a separate text alternative."
        ]
      },
      {
        "heading": "Decorative and missing alternatives",
        "points": [
          "An empty alt attribute explicitly marks an image as decorative for accessibility purposes. This differs from omitting the attribute and leaving its purpose unspecified.",
          "Missing alt can result in unhelpful fallback information, including filenames in some combinations. Do not predict identical fallback speech across browsers and screen readers.",
          "Avoid duplicating nearby wording when an image only reinforces it. In the practical example, the linked arrow adds decoration beside the complete Directions text.",
          "The title attribute is not a universal replacement for alt. Hover-dependent hints also fail to provide persistent information to many touch and keyboard users."
        ]
      },
      {
        "heading": "Functional and complex images",
        "points": [
          "A functional image is part of an action or link. Its alternative should communicate the action or destination rather than merely describing its appearance.",
          "For an image-only link to directions, Directions is more useful than Black arrow. If visible link text already names that destination, use empty alt.",
          "Complex graphics communicate relationships or detailed data that cannot fit a short phrase. Provide a brief identifier plus an available fuller text equivalent.",
          "The visits chart identifies its subject in alt and provides the complete values in a visible table. Readers can obtain the data without interpreting bars."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Ask what a reader would lose if this image disappeared. Supply that information, its function, or an explicit empty alternative when nothing essential disappears.",
          "For linked images, inspect the complete link name after combining its contents. Avoid accidentally repeating the destination or omitting it while hiding decorative imagery.",
          "An image locator finding the intended name verifies calculated semantics. It does not establish that the alternative accurately describes the graphic or satisfies readers' needs.",
          "Review alternatives alongside surrounding text and actual images. Manually check chart comprehension, image loading failures and relevant screen-reader navigation before judging overall usability."
        ]
      }
    ],
    "terms": [
      {
        "term": "text alternative",
        "meaning": "Text conveying an image's relevant information or function."
      },
      {
        "term": "decorative image",
        "meaning": "An image adding presentation without essential information in its current context."
      },
      {
        "term": "functional image",
        "meaning": "An image used to communicate an action or destination."
      },
      {
        "term": "complex graphic",
        "meaning": "A chart or diagram needing more detail than a short alternative can convey."
      }
    ],
    "examples": [
      {
        "title": "Small informative and decorative arrows",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Arrow instructions</title>\n</head>\n<body>\n<main>\n<h1>Arrow instructions</h1>\n<img src=\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2280%22%20height%3D%2240%22%20viewBox%3D%220%200%2080%2040%22%3E%3Cpath%20d%3D%22M5%2020H65M50%205L65%2020L50%2035%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%224%22%2F%3E%3C%2Fsvg%3E\" width=\"80\" height=\"40\" alt=\"Follow the arrow to the right\">\n<p>Turn right at the desk.</p>\n<img src=\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2280%22%20height%3D%2240%22%20viewBox%3D%220%200%2080%2040%22%3E%3Cpath%20d%3D%22M5%2020H65M50%205L65%2020L50%2035%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%224%22%2F%3E%3C%2Fsvg%3E\" width=\"80\" height=\"40\" alt=\"\">\n</main>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so the browser parses a modern HTML document.",
          "2. Declare English so language information is available to assistive technology.",
          "3. Start document metadata, keeping it separate from page content.",
          "4. Choose UTF-8 so text characters decode consistently.",
          "5. Set the browser document title to Arrow instructions for orientation.",
          "6. Start the visible document content.",
          "7. Keep the directions and their images together in the main content.",
          "8. Identify the purpose of the small example.",
          "9. Describe the first arrow's essential directional instruction.",
          "10. Give a complete instruction that makes the following arrow redundant.",
          "11. Mark the repeated arrow as decoration with an explicit empty alternative.",
          "12. Visible: Arrow instructions; two black right-pointing arrows; Turn right at the desk. Both inline images load. The informative image name is Follow the arrow to the right; the decorative image is absent from the image role locator."
        ],
        "output": "Visible: Arrow instructions; two black right-pointing arrows; Turn right at the desk. Both inline images load. The informative image name is Follow the arrow to the right; the decorative image is absent from the image role locator."
      },
      {
        "title": "Practical linked image and chart equivalent",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Visit information</title>\n</head>\n<body>\n<main>\n<h1>Visit information</h1>\n<a href=\"#directions\">\n<img src=\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2280%22%20height%3D%2240%22%20viewBox%3D%220%200%2080%2040%22%3E%3Cpath%20d%3D%22M5%2020H65M50%205L65%2020L50%2035%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%224%22%2F%3E%3C%2Fsvg%3E\" width=\"80\" height=\"40\" alt=\"\">\nDirections</a>\n<h2 id=\"directions\">Directions</h2>\n<p>Turn right at the entrance desk.</p>\n<figure>\n<img src=\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22180%22%20height%3D%22120%22%20viewBox%3D%220%200%20180%20120%22%3E%3Crect%20x%3D%2220%22%20y%3D%2260%22%20width%3D%2240%22%20height%3D%2240%22%20fill%3D%22black%22%2F%3E%3Crect%20x%3D%22100%22%20y%3D%2220%22%20width%3D%2240%22%20height%3D%2280%22%20fill%3D%22black%22%2F%3E%3Ctext%20x%3D%2220%22%20y%3D%22115%22%20font-size%3D%2212%22%3EMon%2010%3C%2Ftext%3E%3Ctext%20x%3D%22100%22%20y%3D%22115%22%20font-size%3D%2212%22%3ETue%2020%3C%2Ftext%3E%3C%2Fsvg%3E\" width=\"180\" height=\"120\" alt=\"Visits on Monday and Tuesday; values in the table below\">\n<figcaption>Visits doubled from Monday to Tuesday.</figcaption>\n</figure>\n<table>\n<caption>Daily visits</caption>\n<thead><tr><th scope=\"col\">Day</th><th scope=\"col\">Visits</th></tr></thead>\n<tbody>\n<tr><th scope=\"row\">Monday</th><td>10</td></tr>\n<tr><th scope=\"row\">Tuesday</th><td>20</td></tr>\n</tbody>\n</table>\n</main>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so the browser parses a modern HTML document.",
          "2. Declare English so language information is available to assistive technology.",
          "3. Start document metadata, keeping it separate from page content.",
          "4. Choose UTF-8 so text characters decode consistently.",
          "5. Set the browser document title to Visit information for orientation.",
          "6. Start the visible document content.",
          "7. Group directions and chart information in the main content.",
          "8. Name the overall page topic.",
          "9. Create a local link whose text supplies the destination name.",
          "10. Avoid repeating the destination because the adjacent link text already provides it.",
          "11. Finish the link with visible naming text.",
          "12. Provide the link destination as a meaningful subsection heading.",
          "13. Express the actual direction in text independent of the icon.",
          "14. Group the chart with its caption.",
          "15. Identify the chart and point readers to its complete textual equivalent.",
          "16. State the chart's main relationship in visible text.",
          "17. Make exact chart values available as structured text.",
          "18. Name the table so its purpose is clear separately from the picture.",
          "19. Associate the two column headings with their data.",
          "20. Start the data rows representing all chart values.",
          "21. Provide the first chart value with a row label.",
          "22. Provide the second chart value with a row label.",
          "23. Visible: Visit information; a right-pointing arrow beside Directions; Directions; Turn right at the entrance desk.; a bar chart labelled Mon 10 and Tue 20; Visits doubled from Monday to Tuesday.; Daily visits; Day; Visits; Monday; 10; Tuesday; 20. Both inline images load. Link name: Directions. Chart name: Visits on Monday and Tuesday; values in the table below. Tab focuses Directions; Enter updates the fragment to #directions."
        ],
        "output": "Visible: Visit information; a right-pointing arrow beside Directions; Directions; Turn right at the entrance desk.; a bar chart labelled Mon 10 and Tue 20; Visits doubled from Monday to Tuesday.; Daily visits; Day; Visits; Monday; 10; Tuesday; 20. Both inline images load. Link name: Directions. Chart name: Visits on Monday and Tuesday; values in the table below. Tab focuses Directions; Enter updates the fragment to #directions."
      }
    ],
    "keyPoints": [
      "Purpose and context determine alternative text.",
      "Empty alt and missing alt have different meanings.",
      "Functional image alternatives identify actions or destinations.",
      "Avoid duplicating complete surrounding information.",
      "Pair complex graphics with complete available text equivalents."
    ],
    "commonMistakes": [
      "Omitting alt for decoration leaves an unspecified alternative and possible unhelpful fallback.",
      "Writing Black arrow for an image-only Directions link describes appearance while hiding its purpose.",
      "Putting every chart value into an enormous alt string makes the alternative difficult to use.",
      "Relying on title alone leaves alternatives inconsistent and often unavailable."
    ],
    "links": [
      {
        "title": "WAI: Images Tutorial",
        "url": "https://www.w3.org/WAI/tutorials/images/",
        "kind": "article",
        "language": "English",
        "why": "Introduces image categories and choosing alternatives by context and purpose."
      }
    ]
  },
  {
    "topicId": "a11y-forms",
    "summary": "Accessible forms pair persistent labels and instructions with clear feedback. When submission fails, identify errors in text and give users a predictable recovery path.",
    "syntax": [
      {
        "title": "Label, instruction and invalid state",
        "language": "html",
        "code": "<label for=\"email\">Email (required)</label>\n<input id=\"email\" type=\"email\" required autocomplete=\"email\" aria-invalid=\"true\" aria-describedby=\"hint error\">\n<p id=\"hint\">Use a complete email address.</p>\n<p id=\"error\">Email: Enter an address such as learner@example.test.</p>",
        "parts": [
          {
            "part": "required",
            "meaning": "Activates the native required constraint; it does not itself create persistent custom error text."
          },
          {
            "part": "aria-invalid=\"true\"",
            "meaning": "Exposes a detected invalid state without implementing validation."
          },
          {
            "part": "aria-describedby=\"hint error\"",
            "meaning": "Associates both the instruction and the error with this field."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Labels, groups and instructions",
        "points": [
          "A form should explain what information is needed before users submit. Keep visible labels and instructions available after typing, building on the naming techniques.",
          "Use fieldset to group related controls and legend to name that group. Each individual field still needs its own clear label and purpose.",
          "The contact form resembles a paper form with a titled box and written correction notes. Its group, labels and errors communicate complementary information.",
          "Use required for required native fields and explain the requirement visibly. Supply suitable autocomplete tokens for recognized personal-information purposes rather than guessing unrelated tokens."
        ]
      },
      {
        "heading": "Detect and describe errors",
        "points": [
          "Validation checks whether submitted values meet constraints. Native constraints such as required and type=email provide a starting point, but feedback still needs evaluation.",
          "Browser validation messages and focus behavior vary. Test supported combinations instead of assuming built-in popups provide persistent, complete or equally understandable error guidance.",
          "After detecting an error, use aria-invalid to expose invalidity and persistent text to explain the repair. Associate that text with the affected control.",
          "A red border alone cannot identify the problem for everyone. Avoid using placeholders as the only instruction or announcing errors continuously while someone types."
        ]
      },
      {
        "heading": "Failed submission and recovery",
        "points": [
          "An error summary collects problems before the form fields. Include meaningful links to affected controls so users can move directly to the required repair.",
          "Choose a failed-submit focus policy appropriate to the form. The practical example focuses its summary heading, then lets its link focus the invalid field.",
          "For a single short form, focusing the first invalid field can also work when the error remains understandable. Preserve all valid entries during correction.",
          "Clear stale error text and invalid states after successful revalidation. Give a persistent success result without claiming that a local demonstration actually saved server data."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Prefer native validation when its actual feedback meets the workflow's needs. Use custom feedback when persistent explanations, grouped errors or recovery navigation require it.",
          "With novalidate, automatic submission blocking is disabled; custom code assumes responsibility. The example still reads native validity and prevents submission without network requests.",
          "A visible error and focused heading are observable states. Whether a person understands the correction and hears useful context requires manual usability and screen-reader checks.",
          "Client validation improves feedback but does not secure data. A real application must validate on the server and handle server errors with equally usable recovery."
        ]
      }
    ],
    "terms": [
      {
        "term": "fieldset and legend",
        "meaning": "Native elements grouping related controls and naming that group."
      },
      {
        "term": "constraint validation",
        "meaning": "Browser checks against input rules such as required and email type."
      },
      {
        "term": "error summary",
        "meaning": "A persistent collection of form errors with paths to affected controls."
      },
      {
        "term": "failed-submit focus policy",
        "meaning": "The deliberate destination for focus after unsuccessful submission."
      },
      {
        "term": "autocomplete token",
        "meaning": "A standardized hint describing a field's autofill purpose."
      }
    ],
    "examples": [
      {
        "title": "Small form using native required validation",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Subscribe</title>\n</head>\n<body>\n<main>\n<h1>Subscribe</h1>\n<form id=\"signup\">\n<label for=\"email\">Email (required)</label>\n<input id=\"email\" type=\"email\" required autocomplete=\"email\">\n<button type=\"submit\">Subscribe</button>\n</form>\n<p id=\"result\">Not submitted</p>\n<script>\ndocument.getElementById('signup').addEventListener('submit', event => {\n  event.preventDefault();\n  document.getElementById('result').textContent = 'Subscription prepared';\n});\n</script>\n</main>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so the browser parses a modern HTML document.",
          "2. Declare English so language information is available to assistive technology.",
          "3. Start document metadata, keeping it separate from page content.",
          "4. Choose UTF-8 so text characters decode consistently.",
          "5. Set the browser document title to Subscribe for orientation.",
          "6. Start the visible document content.",
          "7. Place the form inside the central page content.",
          "8. Identify the form's purpose before its controls.",
          "9. Use native form submission and constraint validation.",
          "10. Keep the required field's label and requirement visible.",
          "11. Require an email-shaped value and identify its autofill purpose.",
          "12. Provide a native submit action supporting keyboard use.",
          "13. Keep a persistent result separate from native validation popups.",
          "14. Start the local submit handler.",
          "15. Handle submission only after native constraints permit it.",
          "16. Keep this demonstration local instead of submitting a real request.",
          "17. Confirm that validation allowed the local action without claiming a server save.",
          "18. Initially: Subscribe; Email (required); Subscribe; Not submitted. Tab focuses Email (required); Tab focuses Subscribe. Enter with an empty value keeps Not submitted and focuses the invalid email input. After entering learner@example.test, Tab then Enter shows Subscription prepared."
        ],
        "output": "Initially: Subscribe; Email (required); Subscribe; Not submitted. Tab focuses Email (required); Tab focuses Subscribe. Enter with an empty value keeps Not submitted and focuses the invalid email input. After entering learner@example.test, Tab then Enter shows Subscription prepared."
      },
      {
        "title": "Practical persistent error summary and recovery",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Contact details</title>\n</head>\n<body>\n<main>\n<h1>Contact details</h1>\n<section id=\"errors\" hidden aria-labelledby=\"error-title\">\n<h2 id=\"error-title\" tabindex=\"-1\">Check your email</h2>\n<a href=\"#email\" id=\"error-link\">Email: Enter a complete email address.</a>\n</section>\n<form id=\"contact\" novalidate>\n<fieldset>\n<legend>Contact method</legend>\n<label for=\"email\">Email (required)</label>\n<input id=\"email\" type=\"email\" required autocomplete=\"email\" aria-describedby=\"hint error\">\n<p id=\"hint\">Use a complete email address.</p>\n<p id=\"error\"></p>\n</fieldset>\n<button type=\"submit\">Continue</button>\n</form>\n<p id=\"result\">Not submitted</p>\n<script>\nconst form = document.getElementById('contact'), email = document.getElementById('email');\nconst errors = document.getElementById('errors'), error = document.getElementById('error');\nform.addEventListener('submit', event => {\n  event.preventDefault();\n  const invalid = !email.validity.valid;\n  email.removeAttribute('aria-invalid');\n  if (invalid) email.setAttribute('aria-invalid', 'true');\n  error.textContent = invalid ? 'Email: Enter a complete email address.' : '';\n  errors.hidden = !invalid;\n  document.getElementById('result').textContent = invalid ? 'Not submitted' : 'Contact details prepared';\n  if (invalid) document.getElementById('error-title').focus();\n});\ndocument.getElementById('error-link').addEventListener('click', event => {\n  event.preventDefault(); email.focus();\n});\n</script>\n</main>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so the browser parses a modern HTML document.",
          "2. Declare English so language information is available to assistive technology.",
          "3. Start document metadata, keeping it separate from page content.",
          "4. Choose UTF-8 so text characters decode consistently.",
          "5. Set the browser document title to Contact details for orientation.",
          "6. Start the visible document content.",
          "7. Contain the task, summary and form in the main content.",
          "8. Identify the form's overall task.",
          "9. Hide the named error region until validation actually fails.",
          "10. Make the error heading programmatically focusable without adding a normal Tab stop.",
          "11. Provide an error summary link that identifies the field and repair.",
          "12. Use custom persistent feedback while retaining native validity information.",
          "13. Group the contact field with its group heading.",
          "14. Name the contact details group.",
          "15. Keep both the field name and its required status visible.",
          "16. Associate the field with persistent guidance and its initially empty error container.",
          "17. Give the format instruction before submission.",
          "18. Reserve a persistent field error location without repeated live announcements.",
          "19. Provide the single form submission action.",
          "20. Show the initial local processing result.",
          "21. Start the local validation and recovery behavior.",
          "22. Reference the exact form and input rather than relying on implicit global variables.",
          "23. Reference the summary and persistent field error for synchronized updates.",
          "24. Revalidate when the user deliberately submits the form.",
          "25. Prevent all actual submission in this standalone fixture.",
          "26. Read native required and email constraints without showing a browser validation popup.",
          "27. Remove any stale invalid state before applying the new validation result.",
          "28. Expose invalidity only after a failing validation attempt.",
          "29. Keep the repair text present until the next successful validation.",
          "30. Show the summary on failure and remove it on success.",
          "31. Distinguish a failed attempt from successfully prepared local data.",
          "32. Move focus to the failure summary heading according to this form's policy.",
          "33. Support native link activation from keyboard or pointer for error recovery.",
          "34. Focus the affected field directly instead of relying on fragment focus differences.",
          "35. Initially: Contact details; Contact method; Email (required); Use a complete email address.; Continue; Not submitted. Empty submission shows Check your email and two copies of Email: Enter a complete email address. Focus moves to Check your email; Email has aria-invalid=\"true\". Tab then Enter on the summary link focuses Email. After entering learner@example.test, Tab then Enter hides the summary, clears the field error, removes aria-invalid and shows Contact details prepared. Focus remains on Continue."
        ],
        "output": "Initially: Contact details; Contact method; Email (required); Use a complete email address.; Continue; Not submitted. Empty submission shows Check your email and two copies of Email: Enter a complete email address. Focus moves to Check your email; Email has aria-invalid=\"true\". Tab then Enter on the summary link focuses Email. After entering learner@example.test, Tab then Enter hides the summary, clears the field error, removes aria-invalid and shows Contact details prepared. Focus remains on Continue."
      }
    ],
    "keyPoints": [
      "Keep labels and instructions visible throughout entry.",
      "Group related controls with fieldset and legend.",
      "Pair detected invalidity with persistent repair instructions.",
      "Make failed submission and recovery focus predictable.",
      "Validate on the server as well as the client in real applications."
    ],
    "commonMistakes": [
      "Using a placeholder as the only label loses context during entry.",
      "Using only a red border gives no textual explanation of the repair.",
      "Setting novalidate without custom feedback removes native blocking without a usable replacement.",
      "Leaving aria-invalid after successful correction communicates a stale failure."
    ],
    "links": [
      {
        "title": "WAI: Forms Tutorial",
        "url": "https://www.w3.org/WAI/tutorials/forms/",
        "kind": "article",
        "language": "English",
        "why": "Introduces labels, grouping, instructions, validation and user notifications."
      }
    ]
  },
  {
    "topicId": "a11y-keyboard",
    "summary": "Native controls provide familiar keyboard operation. Choose elements by purpose, then test the whole task without a pointer.",
    "syntax": [
      {
        "title": "Action and destination",
        "language": "html",
        "code": "<button type=\"button\">Save</button>\n<a href=\"#help\">Help</a>",
        "parts": [
          {
            "part": "type=\"button\"",
            "meaning": "Runs an action without submitting a surrounding form."
          },
          {
            "part": "href=\"#help\"",
            "meaning": "Creates a link to the element whose ID is help."
          }
        ]
      },
      {
        "title": "Two different disabled mechanisms",
        "language": "html",
        "code": "<button type=\"button\" disabled>Send</button>\n<button type=\"button\" aria-disabled=\"true\">Export</button>",
        "parts": [
          {
            "part": "disabled",
            "meaning": "Disables native button activation and removes this button from sequential focus."
          },
          {
            "part": "aria-disabled=\"true\"",
            "meaning": "Communicates unavailability; authors must prevent activation themselves."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Native behavior is a useful starting point",
        "points": [
          "Keyboard operation means completing a task using keys, including reaching controls, activating them, and leaving them without a pointer.",
          "Use a button for an action such as saving, and an anchor with href for navigation to another location.",
          "A native button supplies focusability and activation behavior, while a clickable div requires additional implementation that beginners can easily miss. Styling can change its appearance while retaining the dependable native interaction contract.",
          "Think of the first example as a doorbell beside a signpost: Save performs work, while Help points to a destination."
        ]
      },
      {
        "heading": "Movement and activation",
        "points": [
          "Tab usually moves between interactive controls in document order, and Shift+Tab moves backward through that same predictable sequence.",
          "Composite widgets group related controls into one keyboard stop; their documented arrow keys usually move within that group.",
          "Enter activates a focused link, while Enter and Space activate a focused native button without custom keyboard handlers. Space on an ordinary link usually scrolls instead, so do not describe links and buttons as interchangeable.",
          "Do not add button activation handlers for both keydown and click unnecessarily, because native activation can make the action run twice."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Use disabled when an unavailable native control should stop accepting activation and leave the sequential keyboard path.",
          "Use aria-disabled when unavailability must remain discoverable through focus, then guard every activation path and provide a visible explanation.",
          "The second example keeps Export reachable but blocks its action until Enable export is activated, demonstrating this deliberate tradeoff.",
          "Prefer an established component when a genuine composite widget is necessary; adding an ARIA role does not supply its keyboard contract."
        ]
      },
      {
        "heading": "Test the task and its escape path",
        "points": [
          "A keyboard trap prevents users from leaving a component using the expected keyboard method; ordinary page controls should not capture Tab.",
          "WCAG keyboard requirements concern functionality, while APG keyboard conventions explain recommended interaction patterns for particular widget types.",
          "A focused DOM element proves where browser input goes, but users must also understand its purpose and see the focus indicator. Check the return path after activation as carefully as the initial approach.",
          "Synthetic KeyboardEvent dispatch in jsdom tests explicit handlers only; verify native actions with real browser key presses and review usability separately."
        ]
      }
    ],
    "terms": [
      {
        "term": "Sequential focus",
        "meaning": "The ordered path followed by Tab and Shift+Tab."
      },
      {
        "term": "Composite widget",
        "meaning": "A widget containing related interactive parts with an internal keyboard navigation pattern."
      },
      {
        "term": "Activation",
        "meaning": "Invoking the action associated with a control."
      },
      {
        "term": "Keyboard trap",
        "meaning": "A component users cannot leave through an expected keyboard method."
      }
    ],
    "examples": [
      {
        "title": "Actions and navigation",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Actions and navigation</title>\n</head>\n<body>\n<h1>Editor</h1>\n<button id=\"save\" type=\"button\">Save</button>\n<a href=\"#help\">Help</a>\n<p id=\"result\">Not saved</p>\n<h2 id=\"help\" tabindex=\"-1\">Help section</h2>\n<script>\ndocument.querySelector('#save').addEventListener('click', () => {\n  document.querySelector('#result').textContent = 'Saved';\n});\n</script>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so browser layout and native behavior follow modern HTML rules.",
          "2. Declare English so language-aware tools can interpret this page.",
          "3. Start document metadata rather than visible content.",
          "4. Decode the page as UTF-8 consistently.",
          "5. Give the browser tab a descriptive page title.",
          "6. Start the visible page and its interactive controls.",
          "7. Identify the small editing page with a visible heading.",
          "8. Provide a native action that supports Enter and Space.",
          "9. Provide native fragment navigation rather than a simulated clickable label.",
          "10. Show the initial save state as ordinary text.",
          "11. Make the fragment target focusable without adding another Tab stop.",
          "12. Start the script after its controls exist, avoiding premature element lookup.",
          "13. Listen to native activation through click so keyboard and pointer share one action.",
          "14. Replace the visible result after activation.",
          "15. Initially: Editor, Save, Help, Not saved, Help section. Tab focuses Save; Enter changes Not saved to Saved. Space also activates Save. Tab then Enter on Help focuses Help section and sets the fragment to #help; Shift+Tab returns to Help."
        ],
        "output": "Initially: Editor, Save, Help, Not saved, Help section. Tab focuses Save; Enter changes Not saved to Saved. Space also activates Save. Tab then Enter on Help focuses Help section and sets the fragment to #help; Shift+Tab returns to Help."
      },
      {
        "title": "Discoverable unavailable action",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Discoverable unavailable action</title>\n</head>\n<body>\n<h1>Export controls</h1>\n<button type=\"button\" disabled>Send</button>\n<button id=\"export\" type=\"button\" aria-disabled=\"true\" aria-describedby=\"reason\">Export</button>\n<p id=\"reason\">Enable export first.</p>\n<button id=\"enable\" type=\"button\">Enable export</button>\n<p id=\"result\">No export</p>\n<script>\nconst action = document.querySelector('#export');\ndocument.querySelector('#enable').addEventListener('click', () => {\n  action.setAttribute('aria-disabled', 'false');\n  document.querySelector('#reason').textContent = 'Export is ready.';\n});\naction.addEventListener('click', () => {\n  if (action.getAttribute('aria-disabled') === 'true') return;\n  document.querySelector('#result').textContent = 'Exported';\n});\n</script>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so browser layout and native behavior follow modern HTML rules.",
          "2. Declare English so language-aware tools can interpret this page.",
          "3. Start document metadata rather than visible content.",
          "4. Decode the page as UTF-8 consistently.",
          "5. Give the browser tab a descriptive page title.",
          "6. Start the visible page and its interactive controls.",
          "7. Identify the controls and their shared purpose.",
          "8. Demonstrate native disabled behavior without custom event prevention.",
          "9. Keep Export focusable and associate its unavailability explanation.",
          "10. Explain why Export is initially unavailable using visible text.",
          "11. Provide a reachable action that changes availability.",
          "12. Keep a visible result for deterministic action checking.",
          "13. Start the script after its controls exist, avoiding premature element lookup.",
          "14. Store the actual button so its state and behavior use the same element.",
          "15. Respond to the separate enabling action.",
          "16. Expose the newly available state without changing keyboard order.",
          "17. Update the visible explanation alongside the state.",
          "18. Handle native keyboard and pointer activation through one click handler.",
          "19. Block unavailable activation because ARIA alone cannot block it.",
          "20. Display the result only after the guard permits the action.",
          "21. Initially: Export controls, Send, Export, Enable export first., Enable export, No export. Tab skips Send and focuses Export. Enter and Space leave No export unchanged. Enable export changes the explanation to Export is ready.; Export then changes No export to Exported."
        ],
        "output": "Initially: Export controls, Send, Export, Enable export first., Enable export, No export. Tab skips Send and focuses Export. Enter and Space leave No export unchanged. Enable export changes the explanation to Export is ready.; Export then changes No export to Exported."
      }
    ],
    "keyPoints": [
      "Use buttons for actions and href links for navigation.",
      "Tab moves between controls; composite arrow keys follow the chosen pattern.",
      "Native buttons support Enter and Space.",
      "aria-disabled needs a behavior guard.",
      "Verify keyboard tasks in a real browser."
    ],
    "commonMistakes": [
      "Using a div with only a click listener creates a pointer-only action.",
      "Adding role=\"button\" without keyboard behavior makes an unfulfilled interaction promise.",
      "Applying aria-disabled without blocking actions lets an unavailable operation execute."
    ],
    "links": [
      {
        "title": "Developing a Keyboard Interface",
        "url": "https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/",
        "kind": "article",
        "language": "English",
        "why": "Explains movement between controls, composite widget keys, and disabled focus choices."
      }
    ]
  },
  {
    "topicId": "a11y-focus",
    "summary": "Focus marks the element receiving keyboard input. Keep its movement predictable, its indicator visible, and its destination useful after interface changes.",
    "syntax": [
      {
        "title": "Sequential and programmatic destinations",
        "language": "html",
        "code": "<div tabindex=\"0\">Scrollable reference</div>\n<h1 tabindex=\"-1\">Results</h1>",
        "parts": [
          {
            "part": "tabindex=\"0\"",
            "meaning": "Adds this element to the normal sequential focus order."
          },
          {
            "part": "tabindex=\"-1\"",
            "meaning": "Allows deliberate focus without adding a sequential stop."
          }
        ]
      },
      {
        "title": "A skip destination",
        "language": "html",
        "code": "<a href=\"#main\">Skip to content</a>\n<main id=\"main\" tabindex=\"-1\">Content</main>",
        "parts": [
          {
            "part": "href=\"#main\"",
            "meaning": "Targets the main content through native fragment navigation."
          },
          {
            "part": "id=\"main\"",
            "meaning": "Supplies the exact destination referenced by the link."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Follow the reading and task order",
        "points": [
          "Focus is the element receiving keyboard input, whereas selection identifies chosen content or a chosen option that may remain selected elsewhere.",
          "The DOM is the document structure created from HTML; its order normally provides the starting sequence for keyboard navigation.",
          "Place controls in a meaningful source order so moving between them follows the task people can already see and understand.",
          "CSS positioning can move controls visually without changing that sequence, making keyboard movement appear to jump unpredictably across the page.",
          "WCAG Focus Order requires a sequence preserving meaning and operation when order matters; every visual difference is not automatically a failure."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Native interactive elements generally need no tabindex; adding zero to every paragraph creates unnecessary stops and makes ordinary navigation slower.",
          "Use tabindex=\"0\" when a justified custom focus destination belongs in sequential navigation, such as a keyboard-scrollable region needing direct access.",
          "Use tabindex=\"-1\" for an intentional programmatic destination, such as a results heading reached after a user changes the displayed view.",
          "Programmatic focus means a script calls focus(), which differs from the browser choosing the next destination after a Tab press.",
          "Avoid positive tabindex values because they reorder sequential navigation ahead of ordinary controls and create dependencies that become fragile during maintenance."
        ]
      },
      {
        "heading": "Make the indicator useful",
        "points": [
          "A focus indicator shows sighted keyboard users where their next key press will act, much like a bookmark marks their current place.",
          "The first example uses a clear outline as that bookmark, while the skip link offers a shortcut past repeated navigation.",
          "The focus-visible selector matches focus when the browser determines an indicator is appropriate, including typical keyboard navigation and text input situations.",
          "Keep the native outline unless a tested replacement remains visible against adjacent colors, at zoom, and in relevant high contrast settings.",
          "Checking outline width in browser styles establishes a rendering fact; deciding whether users can notice it also requires visual and usability review."
        ]
      },
      {
        "heading": "Bypass repeated content without hiding destinations",
        "points": [
          "A skip link lets keyboard users bypass repeated navigation and continue at main content instead of repeatedly traversing the same links.",
          "Give its fragment target a stable ID and make that destination focusable when focus must move there reliably in your supported browsers.",
          "A skip link hidden until focused must become clearly visible on keyboard focus; an always visible link is also a valid design.",
          "WCAG Focus Not Obscured Minimum requires the focused component not to be entirely hidden by content created by the author.",
          "Sticky headers, consent banners, and overlays can cover focused controls; review scrolling and layout rather than assuming stacking values solve everything."
        ]
      },
      {
        "heading": "Manage transitions and disappearing controls",
        "points": [
          "When client navigation replaces a view without loading another document, update the document title and choose a useful focus destination.",
          "Moving focus to the new heading can orient readers after navigation, but minor background updates usually should preserve their current working position.",
          "When a focused delete button disappears, deliberately focus a remaining nearby control or an explanatory heading instead of leaving focus without context.",
          "The third example labels a removal bug, then repairs it by focusing the remaining item or the heading when no items remain.",
          "Choose the fallback from the task flow, ensuring it exists and accepts focus; a detached or disabled destination cannot provide reliable recovery."
        ]
      },
      {
        "heading": "Verify movement and meaning separately",
        "points": [
          "Test Tab and Shift+Tab from a fresh page, then activate skip links and navigation controls to confirm actual destinations after each change.",
          "Inspect document.activeElement for a DOM observation, and separately judge whether its location explains what changed and what users can do next.",
          "A short selector helper cannot model complete browser tabbability, which depends on element type, hidden ancestors, disabled state, and other browser rules.",
          "Pin rendering conditions before measuring geometry, and check that the focused target intersects the viewport without an author overlay covering it.",
          "Automation can check these fixtures, but human screen-reader orientation and focus visibility across other browsers remain separate checks requiring honest reporting."
        ]
      }
    ],
    "terms": [
      {
        "term": "Focus",
        "meaning": "The element currently receiving keyboard input."
      },
      {
        "term": "Selection",
        "meaning": "Content or an option marked as chosen, independent of the current keyboard destination."
      },
      {
        "term": "DOM order",
        "meaning": "The sequence of elements in the document tree."
      },
      {
        "term": "Programmatic focus",
        "meaning": "Focus assigned deliberately through an API such as element.focus()."
      },
      {
        "term": "Skip link",
        "meaning": "A link that bypasses repeated content to reach a useful page region."
      },
      {
        "term": "Focus indicator",
        "meaning": "The visible marking identifying the focused element."
      }
    ],
    "examples": [
      {
        "title": "Skip to the working area",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Skip to the working area</title>\n<style>\nbody { font-family: Arial, sans-serif; background: white; color: black; }\n:focus-visible { outline: 3px solid #000; outline-offset: 3px; }\n</style>\n</head>\n<body>\n<a href=\"#main\">Skip to content</a>\n<nav aria-label=\"Primary\"><a href=\"#main\">Overview</a></nav>\n<main id=\"main\" tabindex=\"-1\"><h1>Working area</h1></main>\n<button type=\"button\">Continue</button>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so browser layout and native behavior follow modern HTML rules.",
          "2. Declare English so language-aware tools can interpret this page.",
          "3. Start document metadata rather than visible content.",
          "4. Decode the page as UTF-8 consistently.",
          "5. Give the browser tab a descriptive page title.",
          "6. Start local styles so the example needs no external resources.",
          "7. Use a fixed local font and explicit colors for predictable inspection.",
          "8. Keep a visible keyboard focus outline instead of removing focus feedback.",
          "9. Start the visible page and its interactive controls.",
          "10. Put the bypass link before repeated navigation in source order.",
          "11. Name the navigation region and provide a repeated navigation link.",
          "12. Provide a main destination that accepts fragment focus without becoming a Tab stop.",
          "13. Supply the next sequential action after the destination.",
          "14. Visible text: Skip to content, Overview, Working area, Continue. First Tab focuses Skip to content with a 3px solid black outline and 3px offset. Enter focuses main and sets #main. Tab reaches Continue; Shift+Tab reaches Overview."
        ],
        "output": "Visible text: Skip to content, Overview, Working area, Continue. First Tab focuses Skip to content with a 3px solid black outline and 3px offset. Enter focuses main and sets #main. Tab reaches Continue; Shift+Tab reaches Overview."
      },
      {
        "title": "Focus after a local view change",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Focus after a local view change</title>\n</head>\n<body>\n<h1>Catalog</h1>\n<button id=\"open\" type=\"button\">Open details</button>\n<section id=\"details\" hidden aria-labelledby=\"heading\">\n<h2 id=\"heading\" tabindex=\"-1\">Item details</h2>\n<p>One item is available.</p>\n<button id=\"back\" type=\"button\">Back to catalog</button>\n</section>\n<script>\nconst details = document.querySelector('#details');\nconst open = document.querySelector('#open');\nopen.addEventListener('click', () => {\n  details.hidden = false;\n  document.title = 'Item details';\n  document.querySelector('#heading').focus();\n});\ndocument.querySelector('#back').addEventListener('click', () => {\n  open.focus();\n  details.hidden = true;\n  document.title = 'Focus after a local view change';\n});\n</script>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so browser layout and native behavior follow modern HTML rules.",
          "2. Declare English so language-aware tools can interpret this page.",
          "3. Start document metadata rather than visible content.",
          "4. Decode the page as UTF-8 consistently.",
          "5. Give the browser tab a descriptive page title.",
          "6. Start the visible page and its interactive controls.",
          "7. Identify the initial view before any local navigation.",
          "8. Use an action for this local view demonstration rather than pretending it is a complete router.",
          "9. Keep the destination out of rendering until requested and reference its heading.",
          "10. Provide a descriptive programmatic focus destination for the new view.",
          "11. Supply content that explains the destination.",
          "12. Offer a local return action with a predictable focus destination.",
          "13. Start the script after its controls exist, avoiding premature element lookup.",
          "14. Store the destination container for consistent visibility updates.",
          "15. Store the opener as the return focus destination.",
          "16. Start the user-requested view change on native activation.",
          "17. Reveal the destination before trying to focus its heading.",
          "18. Update the browser title to describe the displayed view.",
          "19. Move focus to the new heading so the transition has a useful destination.",
          "20. Handle the explicit return action rather than a background update.",
          "21. Return focus to the persistent opener before hiding the old destination.",
          "22. Remove the detail content and its control from sequential navigation.",
          "23. Restore the initial descriptive title together with the initial view.",
          "24. Initially: Catalog and Open details; details is hidden. Enter on Open details reveals Item details, One item is available., Back to catalog; title becomes Item details and focus is on its heading. Tab reaches Back to catalog; Enter hides details, restores the original title, and focuses Open details."
        ],
        "output": "Initially: Catalog and Open details; details is hidden. Enter on Open details reveals Item details, One item is available., Back to catalog; title becomes Item details and focus is on its heading. Tab reaches Back to catalog; Enter hides details, restores the original title, and focuses Open details."
      },
      {
        "title": "Bug and fix: deleting the focused action",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Bug and fix: deleting the focused action</title>\n</head>\n<body>\n<h1>Removal recovery</h1>\n<h2 id=\"listHeading\" tabindex=\"-1\">Items</h2>\n<p>Bug: removing a focused control without recovery loses its task context.</p>\n<label><input id=\"repair\" type=\"checkbox\"> Apply focus repair</label>\n<ul id=\"items\">\n<li><button type=\"button\">Remove Alpha</button></li>\n<li><button type=\"button\">Remove Beta</button></li>\n</ul>\n<p id=\"result\">Two items</p>\n<script>\nconst items = document.querySelector('#items');\nitems.addEventListener('click', event => {\n  if (!(event.target instanceof HTMLButtonElement)) return;\n  event.target.closest('li').remove();\n  const next = items.querySelector('button');\n  document.querySelector('#result').textContent = next ? 'One item' : 'No items';\n  if (document.querySelector('#repair').checked) {\n    (next || document.querySelector('#listHeading')).focus();\n  }\n});\n</script>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so browser layout and native behavior follow modern HTML rules.",
          "2. Declare English so language-aware tools can interpret this page.",
          "3. Start document metadata rather than visible content.",
          "4. Decode the page as UTF-8 consistently.",
          "5. Give the browser tab a descriptive page title.",
          "6. Start the visible page and its interactive controls.",
          "7. Identify the recovery demonstration as a local task.",
          "8. Supply a persistent fallback when no item actions remain.",
          "9. Explicitly label the inaccessible behavior rather than presenting it as a finished solution.",
          "10. Let the learner compare the bug with the corrected behavior.",
          "11. Group the removable items in their natural document order.",
          "12. Provide the first removable action with a distinct accessible name.",
          "13. Provide the next nearby action as the first recovery destination.",
          "14. Display a count that remains after the actions disappear.",
          "15. Start the script after its controls exist, avoiding premature element lookup.",
          "16. Store this specific list rather than attempting universal tabbability detection.",
          "17. Use one activation listener for the known native buttons.",
          "18. Ignore any event not activated on an item button.",
          "19. Remove the activated item, including the button that held focus.",
          "20. Find the remaining action in this deliberately simple list.",
          "21. Keep the visible count synchronized with the remaining fixture items.",
          "22. Apply the corrected focus policy only when the repair option is selected.",
          "23. Focus the remaining action or the persistent list heading after deletion.",
          "24. Initially: Removal recovery, Items, the Bug explanation, Apply focus repair, Remove Alpha, Remove Beta, Two items. With repair unchecked, removing Alpha leaves focus on body and shows One item. Fresh with repair checked: removing Alpha focuses Remove Beta; removing Beta focuses Items and shows No items."
        ],
        "output": "Initially: Removal recovery, Items, the Bug explanation, Apply focus repair, Remove Alpha, Remove Beta, Two items. With repair unchecked, removing Alpha leaves focus on body and shows One item. Fresh with repair checked: removing Alpha focuses Remove Beta; removing Beta focuses Items and shows No items."
      }
    ],
    "keyPoints": [
      "Focus and selection describe different states.",
      "Prefer meaningful DOM order and avoid positive tabindex.",
      "Use minus one for deliberate destinations outside sequential navigation.",
      "Keep a visible focus indicator and check author overlays.",
      "Provide a useful skip destination before repeated navigation.",
      "Recover focus after navigation or removal using the task context."
    ],
    "commonMistakes": [
      "Using positive tabindex to patch a visual reorder creates a fragile navigation sequence.",
      "Removing outlines without a visible replacement hides the current keyboard location.",
      "Focusing a hidden destination fails to orient users after a view change.",
      "Deleting the focused action without recovery leaves users without a useful task location."
    ],
    "links": [
      {
        "title": "Developing a Keyboard Interface",
        "url": "https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/",
        "kind": "article",
        "language": "English",
        "why": "Introduces predictable focus movement and distinguishes focus from selection."
      }
    ]
  },
  {
    "topicId": "a11y-hidden",
    "summary": "Different hiding techniques affect layout, keyboard interaction, and accessibility exposure differently. Match the technique to the content purpose.",
    "syntax": [
      {
        "title": "Remove or deactivate a region",
        "language": "html",
        "code": "<section hidden>Collapsed content</section>\n<section inert>Inactive content</section>",
        "parts": [
          {
            "part": "hidden",
            "meaning": "Ordinarily prevents rendering; avoid CSS that overrides this hiding."
          },
          {
            "part": "inert",
            "meaning": "Makes this subtree inactive without necessarily hiding it visually."
          }
        ]
      },
      {
        "title": "Hide only a decorative symbol",
        "language": "html",
        "code": "<button type=\"button\"><span aria-hidden=\"true\">+</span> Add item</button>",
        "parts": [
          {
            "part": "aria-hidden=\"true\"",
            "meaning": "Excludes the decorative symbol from accessibility exposure while preserving its visual rendering."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Visibility is more than appearance",
        "points": [
          "Accessibility exposure means the information browsers make available to assistive technology, which differs from pixels drawn on the screen.",
          "The hidden attribute ordinarily removes content from rendering and keyboard navigation; display:none similarly removes its rendered box and accessibility exposure.",
          "Opacity zero makes content transparent without automatically preventing focus or activation, so an invisible button can still interrupt keyboard navigation. Reserve transparency for visual effects whose interaction remains intentional and understandable throughout the transition. Check intermediate states during transitions too.",
          "Moving content offscreen also does not inherently remove its semantics or keyboard behavior; position alone is not a reliable interaction control."
        ]
      },
      {
        "heading": "Hide decoration without hiding the task",
        "points": [
          "Visually hidden text remains available to assistive technology while a clipping technique removes it from ordinary visual presentation without using display:none.",
          "Use that technique for supplementary wording when appropriate, while keeping important instructions visible for people who do not use a screen reader.",
          "aria-hidden=\"true\" excludes an element and its descendants from accessibility exposure but does not disable controls or prevent them receiving keyboard focus.",
          "Do not place focusable controls inside an aria-hidden subtree; aria-hidden=\"false\" on a descendant cannot override an ancestor hiding that subtree."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Use hidden for a collapsed panel that nobody should currently read or operate, and reveal it when its disclosure control is activated.",
          "Use aria-hidden for decorative icons when surrounding text already communicates the action, as the plus symbol does in the first example.",
          "Use inert for a displayed region that must temporarily stop accepting interaction; its descendants are also excluded from ordinary accessibility exposure.",
          "Think of the second example as a shop window behind a barrier: the preview remains visible, but its purchase button cannot operate."
        ]
      },
      {
        "heading": "Check restoration as well as exclusion",
        "points": [
          "Inertness is not visual styling, so explain an inactive region visibly and restore its availability when the temporary restriction ends.",
          "A native modal dialog opened with showModal makes surrounding content inert; an aria-modal attribute alone cannot implement that interaction boundary.",
          "Inspect hidden state, focus attempts, and semantic locator results separately, because an attribute value alone does not prove browser behavior.",
          "Then review whether users understand the inactive content and can resume their task; automated exposure checks cannot predict exact screen-reader speech."
        ]
      }
    ],
    "terms": [
      {
        "term": "Accessibility exposure",
        "meaning": "Information browsers make available to assistive technology."
      },
      {
        "term": "Visually hidden",
        "meaning": "A visual hiding technique that preserves content for assistive technology."
      },
      {
        "term": "Subtree",
        "meaning": "An element and all elements contained beneath it."
      },
      {
        "term": "Inert",
        "meaning": "Inactive content that cannot receive ordinary user interaction or focus."
      }
    ],
    "examples": [
      {
        "title": "Decorative icon with hidden help",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Decorative icon with hidden help</title>\n</head>\n<body>\n<h1>Item editor</h1>\n<button id=\"add\" type=\"button\"><span aria-hidden=\"true\">+</span> Add item</button>\n<p id=\"help\" hidden>Choose a name before saving.</p>\n<p id=\"result\">No items</p>\n<script>\ndocument.querySelector('#add').addEventListener('click', () => {\n  document.querySelector('#result').textContent = 'Item added';\n});\n</script>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so browser layout and native behavior follow modern HTML rules.",
          "2. Declare English so language-aware tools can interpret this page.",
          "3. Start document metadata rather than visible content.",
          "4. Decode the page as UTF-8 consistently.",
          "5. Give the browser tab a descriptive page title.",
          "6. Start the visible page and its interactive controls.",
          "7. Identify the editing context with visible text.",
          "8. Hide the redundant symbol from the button name while preserving the action text.",
          "9. Keep the unused help text out of the rendered and exposed content.",
          "10. Display the initial action result.",
          "11. Start the script after its controls exist, avoiding premature element lookup.",
          "12. Use native activation without manufacturing keyboard behavior.",
          "13. Update the visible task result.",
          "14. Initially visible: Item editor, + Add item, No items. The computed button name is Add item; Choose a name before saving. is hidden. Enter on Add item changes No items to Item added."
        ],
        "output": "Initially visible: Item editor, + Add item, No items. The computed button name is Add item; Choose a name before saving. is hidden. Enter on Add item changes No items to Item added."
      },
      {
        "title": "Inactive preview that can be enabled",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Inactive preview that can be enabled</title>\n</head>\n<body>\n<h1>Preview access</h1>\n<p id=\"reason\">Preview inactive. Activate preview to use Purchase.</p>\n<button id=\"activate\" type=\"button\">Activate preview</button>\n<section id=\"preview\" inert aria-labelledby=\"previewTitle\">\n<h2 id=\"previewTitle\">Preview</h2>\n<button id=\"purchase\" type=\"button\">Purchase</button>\n</section>\n<button type=\"button\">Continue</button>\n<p id=\"result\">No purchase</p>\n<script>\nconst preview = document.querySelector('#preview');\ndocument.querySelector('#activate').addEventListener('click', () => {\n  preview.inert = false;\n  document.querySelector('#reason').textContent = 'Preview active.';\n});\ndocument.querySelector('#purchase').addEventListener('click', () => {\n  document.querySelector('#result').textContent = 'Purchased';\n});\n</script>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so browser layout and native behavior follow modern HTML rules.",
          "2. Declare English so language-aware tools can interpret this page.",
          "3. Start document metadata rather than visible content.",
          "4. Decode the page as UTF-8 consistently.",
          "5. Give the browser tab a descriptive page title.",
          "6. Start the visible page and its interactive controls.",
          "7. Introduce the temporary interaction restriction.",
          "8. Explain the visible inactive content outside the excluded subtree.",
          "9. Keep the recovery control outside the inert region.",
          "10. Deactivate the displayed preview and its descendants.",
          "11. Label the preview region without duplicating visible content.",
          "12. Include a native action whose interaction is temporarily blocked by inertness.",
          "13. Provide a sequential destination beyond the inert region.",
          "14. Expose a deterministic visible result outside the inactive preview.",
          "15. Start the script after its controls exist, avoiding premature element lookup.",
          "16. Store the region whose interaction policy changes.",
          "17. Handle the user-requested activation of the preview.",
          "18. Restore the native controls and their accessibility exposure together.",
          "19. Update the visible explanation of availability.",
          "20. Listen for an actual purchase activation after the region is enabled.",
          "21. Show that the previously inactive button can now perform its action.",
          "22. Initially visible: Preview access, Preview inactive. Activate preview to use Purchase., Activate preview, Preview, Purchase, Continue, No purchase. Purchase is not exposed as an available button and cannot receive focus. Tab goes from Activate preview to Continue. Activating the preview shows Preview active.; Tab reaches Purchase and Enter changes No purchase to Purchased."
        ],
        "output": "Initially visible: Preview access, Preview inactive. Activate preview to use Purchase., Activate preview, Preview, Purchase, Continue, No purchase. Purchase is not exposed as an available button and cannot receive focus. Tab goes from Activate preview to Continue. Activating the preview shows Preview active.; Tab reaches Purchase and Enter changes No purchase to Purchased."
      }
    ],
    "keyPoints": [
      "Visual appearance, accessibility exposure, and interaction are separate observations.",
      "Use hidden for content that should currently disappear.",
      "Keep focusable controls outside aria-hidden subtrees.",
      "Use inert for temporary interaction exclusion with a visible explanation.",
      "Verify restoration when content becomes available again."
    ],
    "commonMistakes": [
      "Hiding a button with opacity alone leaves an invisible keyboard stop.",
      "Putting aria-hidden on a container of controls can leave focus on content excluded from accessibility exposure.",
      "Expecting inert to hide content visually leaves unexplained inactive controls on screen."
    ],
    "links": [
      {
        "title": "The inert attribute",
        "url": "https://web.dev/articles/inert",
        "kind": "article",
        "language": "English",
        "why": "Explains inert content and contrasts interaction exclusion with aria-hidden."
      }
    ]
  },
  {
    "topicId": "a11y-aria",
    "summary": "Use native HTML for behavior and meaning whenever it fits. Add ARIA only to describe supported semantics that HTML does not already express.",
    "syntax": [
      {
        "title": "Add state to a native control",
        "language": "html",
        "code": "<button type=\"button\" aria-pressed=\"false\">Mute</button>",
        "parts": [
          {
            "part": "aria-pressed=\"false\"",
            "meaning": "Exposes an unpressed toggle state without replacing native button behavior."
          }
        ]
      },
      {
        "title": "Reference existing content",
        "language": "html",
        "code": "<button type=\"button\" aria-describedby=\"help\">Save</button>\n<p id=\"help\">Saves locally in this example.</p>",
        "parts": [
          {
            "part": "aria-describedby=\"help\"",
            "meaning": "Associates supplementary help through the exact ID reference."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Start with a working element",
        "points": [
          "ARIA is a vocabulary of accessibility roles, states, and properties that supplements how browsers describe a user interface to assistive technology.",
          "A role identifies a component type, a state describes its current condition, and a property can describe a label or relationship.",
          "Native HTML supplies established behavior for familiar tasks, so a real button is usually safer and smaller than a recreated button. Preserve that behavior while adding the smallest necessary semantic enhancement. Test the resulting interaction.",
          "Think of ARIA as a label on equipment: labeling a box as a doorbell does not install wiring or make it ring."
        ]
      },
      {
        "heading": "Roles create expectations",
        "points": [
          "Assigning role=\"button\" communicates a button concept, but it does not add focusability, keyboard activation, click handlers, or a visible focus style.",
          "The first example uses a real button and adds only its pressed state; the second associates instructions without replacing native semantics.",
          "Only use states and properties supported by the chosen role, and keep any required relationships valid as the interface changes.",
          "An ID reference names another document element; a missing or duplicate target can break the intended association even when the attribute exists."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Choose the native element that matches the task first, then add only the missing state, name, or relationship that users actually need.",
          "Consult the ARIA specification and ARIA in HTML for permitted combinations rather than guessing which attributes belong on every element.",
          "Use role=\"none\" or presentation only when removing eligible structural semantics is intentional; these roles do not hide text or disable interaction.",
          "Presentational roles have conflict rules, including focusable elements and global ARIA properties; avoid treating them as universal tools for erasing controls."
        ]
      },
      {
        "heading": "Verify semantics and usability separately",
        "points": [
          "A literal role attribute is source text, while a computed role is the effective semantic interpretation produced by browser or library rules.",
          "A native button can compute to button without any role attribute; contextual mappings make simplistic tag-name lookup tables an unreliable substitute.",
          "Semantic locators check roles and names in these fixtures, but browser accessibility exposure and assistive technology support still require broader verification.",
          "APG provides informative pattern guidance, while specifications define requirements; passing locator checks does not establish usable interaction or complete accessibility conformance."
        ]
      }
    ],
    "terms": [
      {
        "term": "Role",
        "meaning": "The semantic type of an interface element."
      },
      {
        "term": "State",
        "meaning": "A current condition such as whether a toggle is pressed."
      },
      {
        "term": "Property",
        "meaning": "An accessibility characteristic such as a descriptive relationship."
      },
      {
        "term": "Computed role",
        "meaning": "The effective role determined from applicable semantic rules."
      },
      {
        "term": "ID reference",
        "meaning": "An attribute value pointing to an element identified by its id."
      }
    ],
    "examples": [
      {
        "title": "Native toggle with ARIA state",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Native toggle with ARIA state</title>\n</head>\n<body>\n<h1>Sound control</h1>\n<button id=\"mute\" type=\"button\" aria-pressed=\"false\">Mute</button>\n<p id=\"result\">Sound on</p>\n<script>\nconst mute = document.querySelector('#mute');\nmute.addEventListener('click', () => {\n  const pressed = mute.getAttribute('aria-pressed') !== 'true';\n  mute.setAttribute('aria-pressed', String(pressed));\n  document.querySelector('#result').textContent = pressed ? 'Sound off' : 'Sound on';\n});\n</script>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so browser layout and native behavior follow modern HTML rules.",
          "2. Declare English so language-aware tools can interpret this page.",
          "3. Start document metadata rather than visible content.",
          "4. Decode the page as UTF-8 consistently.",
          "5. Give the browser tab a descriptive page title.",
          "6. Start the visible page and its interactive controls.",
          "7. Identify the toggle context without custom widget structure.",
          "8. Keep native button behavior and expose the initial toggle state.",
          "9. Provide visible feedback alongside the programmatic state.",
          "10. Start the script after its controls exist, avoiding premature element lookup.",
          "11. Store the same control that exposes and changes the state.",
          "12. Rely on the native button click generated by pointer or keyboard activation.",
          "13. Calculate the next boolean state from the current exposed state.",
          "14. Synchronize the programmatic toggle state with the action.",
          "15. Display the same state using understandable text.",
          "16. Initially: Sound control, Mute, Sound on; Mute has button semantics and pressed=false despite having no role attribute. Enter sets pressed=true and Sound off. Space restores pressed=false and Sound on. Focus remains on Mute."
        ],
        "output": "Initially: Sound control, Mute, Sound on; Mute has button semantics and pressed=false despite having no role attribute. Enter sets pressed=true and Sound off. Space restores pressed=false and Sound on. Focus remains on Mute."
      },
      {
        "title": "Native save with related instructions",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Native save with related instructions</title>\n</head>\n<body>\n<h1>Local editor</h1>\n<label for=\"draft\">Draft</label>\n<input id=\"draft\" value=\"Sample\">\n<p id=\"help\">Saves locally in this example.</p>\n<button id=\"save\" type=\"button\" aria-describedby=\"help\">Save</button>\n<p id=\"result\">Not saved</p>\n<script>\ndocument.querySelector('#save').addEventListener('click', () => {\n  const value = document.querySelector('#draft').value;\n  document.querySelector('#result').textContent = 'Saved: ' + value;\n});\n</script>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so browser layout and native behavior follow modern HTML rules.",
          "2. Declare English so language-aware tools can interpret this page.",
          "3. Start document metadata rather than visible content.",
          "4. Decode the page as UTF-8 consistently.",
          "5. Give the browser tab a descriptive page title.",
          "6. Start the visible page and its interactive controls.",
          "7. Identify the example without implying a real network save.",
          "8. Associate a visible name with the editable control.",
          "9. Use the native textbox behavior rather than a custom editable region.",
          "10. Keep the supplementary action instruction visible to everyone.",
          "11. Add a description reference without replacing the button name or behavior.",
          "12. Show an initial result independent of the instruction.",
          "13. Start the script after its controls exist, avoiding premature element lookup.",
          "14. Respond to the native action using one handler.",
          "15. Read the current value from the native input.",
          "16. Display the local result as text without generating markup.",
          "17. Initially: Local editor, Draft, input value Sample, Saves locally in this example., Save, Not saved. The textbox name is Draft; the button name is Save and its description is Saves locally in this example. Typing Revised then activating Save shows Saved: Revised and keeps focus on Save."
        ],
        "output": "Initially: Local editor, Draft, input value Sample, Saves locally in this example., Save, Not saved. The textbox name is Draft; the button name is Save and its description is Saves locally in this example. Typing Revised then activating Save shows Saved: Revised and keeps focus on Save."
      }
    ],
    "keyPoints": [
      "Native behavior reduces custom implementation responsibilities.",
      "ARIA describes semantics; it does not implement keyboard operation.",
      "Use supported attributes and valid reference targets.",
      "Literal attributes and computed roles are different evidence.",
      "Presentational roles do not hide text or deactivate controls."
    ],
    "commonMistakes": [
      "Replacing a native button with role=\"button\" adds responsibilities that are easy to omit.",
      "Using unsupported ARIA states can produce misleading or ignored semantics.",
      "Treating a role attribute assertion as a usability test misses missing keyboard behavior."
    ],
    "links": [
      {
        "title": "Read Me First",
        "url": "https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/",
        "kind": "article",
        "language": "English",
        "why": "Explains the responsibilities created by ARIA roles and the need to test assistive technology support."
      }
    ]
  },
  {
    "topicId": "a11y-states",
    "summary": "Choose the state that matches the interaction and keep it synchronized with visible results. Relationships describe connections but do not implement behavior.",
    "syntax": [
      {
        "title": "Disclosure relationship",
        "language": "html",
        "code": "<button type=\"button\" aria-expanded=\"false\" aria-controls=\"details\">Details</button>\n<div id=\"details\" hidden>Extra information</div>",
        "parts": [
          {
            "part": "aria-expanded=\"false\"",
            "meaning": "Communicates that the controlled content is currently collapsed."
          },
          {
            "part": "aria-controls=\"details\"",
            "meaning": "Identifies the controlled element without implementing show or hide behavior."
          }
        ]
      },
      {
        "title": "Toggle versus current location",
        "language": "html",
        "code": "<button type=\"button\" aria-pressed=\"false\">Mute</button>\n<a href=\"#overview\" aria-current=\"page\">Overview</a>",
        "parts": [
          {
            "part": "aria-pressed=\"false\"",
            "meaning": "Makes this button an initially unpressed toggle."
          },
          {
            "part": "aria-current=\"page\"",
            "meaning": "Marks the current page within a navigation set."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "A state must match its meaning",
        "points": [
          "Expanded describes whether associated content is open, while pressed describes whether a toggle button is currently switched on or off.",
          "Selected describes a chosen item in a suitable widget, such as a tab or option; it is not a universal active-style attribute.",
          "Checked describes a checkbox, radio, or another role supporting that state; a native checkbox usually expresses a form choice most directly.",
          "Current identifies the present item within a set, such as the current page in navigation, without turning ordinary links into selectable tabs."
        ]
      },
      {
        "heading": "Relationships require working behavior",
        "points": [
          "aria-controls references the ID of the controlled element; the relationship alone neither reveals the target nor installs an activation handler.",
          "The disclosure example changes hidden and aria-expanded together, so visual availability and exposed state describe the same interaction result.",
          "An existing valid target establishes a document relationship, but does not guarantee that every screen reader offers a navigation command for it.",
          "Think of the disclosure as a labeled cupboard: its indicator should agree with the door. Showing open while contents remain inaccessible misleads users."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Use expanded for a control revealing content, pressed for a stable-label toggle action, and checked for a genuine checkable choice.",
          "Use selected with a supporting widget role and its complete interaction pattern; keep current for location within a navigation or process set.",
          "A toggle named Mute keeps that name while pressed changes; alternatively, use changing action labels without presenting the control as a toggle.",
          "False and absence are attribute-specific: aria-pressed=\"false\" identifies an unpressed toggle, while omitting aria-pressed usually describes an ordinary action button."
        ]
      },
      {
        "heading": "Synchronize and verify the full result",
        "points": [
          "For an expandable control, false means collapsed; omitting expanded does not generally communicate the same explicit expandable relationship to assistive technology.",
          "Update visible feedback, supported state attributes, and actual availability together, including after repeated activation rather than only the first successful click. Check reverse transitions too, because stale state often survives reopening or cancellation.",
          "A computed pressed state and a visible message are separate observations; neither proves the exact announcement heard by a screen-reader user.",
          "Use native keyboard activation in browser tests, verify ID targets and semantic states, then manually review whether labels remain understandable throughout changes. Review state changes in both directions."
        ]
      }
    ],
    "terms": [
      {
        "term": "Expanded",
        "meaning": "The state indicating whether associated expandable content is open."
      },
      {
        "term": "Pressed",
        "meaning": "The on or off state of a toggle button."
      },
      {
        "term": "Selected",
        "meaning": "The chosen state of an item within a supporting widget."
      },
      {
        "term": "Current",
        "meaning": "The item representing the present location within a set."
      },
      {
        "term": "Controlled relationship",
        "meaning": "A reference connecting a control to the element it affects."
      }
    ],
    "examples": [
      {
        "title": "Disclosure state and visibility",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Disclosure state and visibility</title>\n</head>\n<body>\n<h1>Delivery</h1>\n<button id=\"toggle\" type=\"button\" aria-expanded=\"false\" aria-controls=\"details\">Delivery details</button>\n<div id=\"details\" hidden>Arrives Friday.</div>\n<script>\nconst toggle = document.querySelector('#toggle');\nconst details = document.querySelector('#details');\ntoggle.addEventListener('click', () => {\n  const expanded = toggle.getAttribute('aria-expanded') !== 'true';\n  toggle.setAttribute('aria-expanded', String(expanded));\n  details.hidden = !expanded;\n});\n</script>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so browser layout and native behavior follow modern HTML rules.",
          "2. Declare English so language-aware tools can interpret this page.",
          "3. Start document metadata rather than visible content.",
          "4. Decode the page as UTF-8 consistently.",
          "5. Give the browser tab a descriptive page title.",
          "6. Start the visible page and its interactive controls.",
          "7. Identify the content controlled by this disclosure.",
          "8. Expose the initial collapsed state and the exact controlled target.",
          "9. Keep the collapsed content unavailable until requested.",
          "10. Start the script after its controls exist, avoiding premature element lookup.",
          "11. Store the button responsible for state and activation.",
          "12. Resolve the controlled element directly from its known ID.",
          "13. Handle native activation without custom Enter or Space code.",
          "14. Compute the next state from the current disclosure state.",
          "15. Expose the new expanded state on the controlling button.",
          "16. Make the content availability agree with the expanded state.",
          "17. Initially: Delivery and Delivery details; expanded=false and Arrives Friday. is hidden. Enter reveals Arrives Friday. and sets expanded=true. Space hides it and restores expanded=false. Focus stays on Delivery details; aria-controls resolves to the same details element."
        ],
        "output": "Initially: Delivery and Delivery details; expanded=false and Arrives Friday. is hidden. Enter reveals Arrives Friday. and sets expanded=true. Space hides it and restores expanded=false. Focus stays on Delivery details; aria-controls resolves to the same details element."
      },
      {
        "title": "Toggle action beside a form choice",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<title>Toggle action beside a form choice</title>\n</head>\n<body>\n<h1>Player preferences</h1>\n<nav aria-label=\"Player\"><a href=\"#overview\" aria-current=\"page\">Overview</a></nav>\n<h2 id=\"overview\" tabindex=\"-1\">Overview settings</h2>\n<button id=\"mute\" type=\"button\" aria-pressed=\"false\">Mute</button>\n<p id=\"sound\">Sound on</p>\n<label><input id=\"captions\" type=\"checkbox\"> Captions</label>\n<p id=\"captionState\">Captions off</p>\n<script>\nconst mute = document.querySelector('#mute');\nmute.addEventListener('click', () => {\n  const pressed = mute.getAttribute('aria-pressed') !== 'true';\n  mute.setAttribute('aria-pressed', String(pressed));\n  document.querySelector('#sound').textContent = pressed ? 'Sound off' : 'Sound on';\n});\nconst captions = document.querySelector('#captions');\ncaptions.addEventListener('change', () => {\n  document.querySelector('#captionState').textContent = captions.checked ? 'Captions on' : 'Captions off';\n});\n</script>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode so browser layout and native behavior follow modern HTML rules.",
          "2. Declare English so language-aware tools can interpret this page.",
          "3. Start document metadata rather than visible content.",
          "4. Decode the page as UTF-8 consistently.",
          "5. Give the browser tab a descriptive page title.",
          "6. Start the visible page and its interactive controls.",
          "7. Introduce the distinct action and choice without inventing a custom composite.",
          "8. Mark the current navigation link with location semantics.",
          "9. Provide a real fragment target for the navigation link.",
          "10. Use a stable-label native toggle action.",
          "11. Show the sound state in visible text.",
          "12. Use a native checked state for an independent form choice.",
          "13. Display the checkbox choice separately from the toggle state.",
          "14. Start the script after its controls exist, avoiding premature element lookup.",
          "15. Store the toggle control that owns the pressed state.",
          "16. Listen to native activation so Enter and Space work consistently.",
          "17. Calculate the next sound toggle state.",
          "18. Update the exposed state without renaming Mute.",
          "19. Keep the visible sound result aligned with the pressed state.",
          "20. Store the independent native checkbox.",
          "21. Respond when the native checked state changes.",
          "22. Reflect the checkbox choice using text without unnecessary aria-checked.",
          "23. Initially: Player preferences, Overview, Overview settings, Mute, Sound on, Captions, Captions off. Overview has current=page; Mute has pressed=false; Captions is unchecked. Space on Mute sets pressed=true and Sound off without changing its name. Tab then Space checks Captions and shows Captions on; repeating both actions restores the initial states."
        ],
        "output": "Initially: Player preferences, Overview, Overview settings, Mute, Sound on, Captions, Captions off. Overview has current=page; Mute has pressed=false; Captions is unchecked. Space on Mute sets pressed=true and Sound off without changing its name. Tab then Space checks Captions and shows Captions on; repeating both actions restores the initial states."
      }
    ],
    "keyPoints": [
      "Expanded, pressed, selected, checked, and current express different meanings.",
      "aria-controls requires an existing ID target and separate behavior.",
      "Keep disclosure visibility and expanded state synchronized.",
      "Keep toggle labels stable when using pressed.",
      "Compare false with absence using the specific attribute and role."
    ],
    "commonMistakes": [
      "Using aria-selected on ordinary navigation links invents an unsupported selection pattern.",
      "Updating expanded without revealing the target gives conflicting information.",
      "Changing a pressed toggle label between Mute and Unmute makes the state meaning ambiguous.",
      "Assuming aria-controls creates behavior leaves the disclosure inoperative."
    ],
    "links": [
      {
        "title": "Button Pattern",
        "url": "https://www.w3.org/WAI/ARIA/apg/patterns/button/",
        "kind": "article",
        "language": "English",
        "why": "Explains ordinary buttons, toggle states, stable labels, and expected activation keys."
      }
    ]
  },
  {
    "topicId": "a11y-live",
    "summary": "Live regions expose changing feedback without moving keyboard focus. Choose the least disruptive announcement priority that fits the message.",
    "syntax": [
      {
        "title": "Persistent feedback regions",
        "language": "html",
        "code": "<p role=\"status\" aria-atomic=\"true\"></p>\n<p role=\"alert\"></p>\n<section aria-busy=\"true\" aria-label=\"Results\"></section>",
        "parts": [
          {
            "part": "role=\"status\"",
            "meaning": "Provides implicit polite live behavior and atomic updates."
          },
          {
            "part": "role=\"alert\"",
            "meaning": "Provides implicit assertive live behavior for urgent messages."
          },
          {
            "part": "aria-busy=\"true\"",
            "meaning": "Signals that updates in this region are unfinished."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Feedback without a focus jump",
        "points": [
          "A live region is content marked so assistive technology can notice updates while the user continues elsewhere. It supplements visible feedback rather than replacing it.",
          "Think of the save status as a quiet receipt appearing beside a checkout button. The first example changes that receipt while keeping the button focused.",
          "Status messages include completion, progress, waiting, and error feedback that does not change context. A newly displayed results list is different from its short count."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Use role=\"status\" for ordinary completion or progress information; its implicit aria-live value is polite. Polite updates generally wait for a suitable opportunity to speak.",
          "Use role=\"alert\" for urgent information that warrants interruption; its implicit live priority is assertive. Avoid promoting routine confirmations or every validation keystroke into alerts.",
          "Preserve focus for noninteractive feedback, including the loading example. When a decision requires interaction, consider an appropriately managed dialog instead of adding buttons inside an alert."
        ]
      },
      {
        "heading": "Control the update boundary",
        "points": [
          "Create the region before updating its text, as both examples do. Inserting a populated live region and expecting reliable announcements is a fragile approach.",
          "aria-atomic controls whether an update is presented as the whole region. Status and alert have implicit true values; keep their contents short enough for that behavior.",
          "aria-relevant identifies additions, removals, or text changes considered relevant; its default is additions text. It does not filter business events or implement announcement scheduling.",
          "aria-busy marks a region as undergoing updates and can defer their presentation until false. Put immediate loading feedback outside that region, then clear busy after completion."
        ]
      },
      {
        "heading": "Verify information and restraint",
        "points": [
          "Update a concise count after a completed search instead of making an entire list live. Avoid replacing long result sets on every keystroke without considering interruption.",
          "The controlled promise in the loading example separates pending and completed states without network timing. It makes visible text, busy values, and focus deterministic to test.",
          "A DOM assertion proves text or attributes changed, while a semantic query checks an exposed role. Neither proves actual spoken wording, announcement order, timing, or usefulness.",
          "Test repeated updates with the intended browser and screen reader, including interruption and duplicate messages. Record that manual review separately from automated results and user feedback."
        ]
      }
    ],
    "terms": [
      {
        "term": "live region",
        "meaning": "A region whose updates can be presented without receiving focus."
      },
      {
        "term": "polite",
        "meaning": "An announcement priority that generally waits rather than interrupts."
      },
      {
        "term": "assertive",
        "meaning": "An announcement priority intended for urgent interruption."
      },
      {
        "term": "atomic update",
        "meaning": "Presentation of the whole region rather than only the changed fragment."
      },
      {
        "term": "busy state",
        "meaning": "A signal that a region has not finished updating."
      }
    ],
    "examples": [
      {
        "title": "Small: persistent save status",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Save status</title></head>\n<body><main>\n<h1>Draft</h1>\n<button type=\"button\" id=\"save\">Save draft</button>\n<p id=\"status\" role=\"status\"></p>\n<script>\nconst save = document.querySelector(\"#save\");\nconst status = document.querySelector(\"#status\");\nsave.addEventListener(\"click\", () => {\n  status.textContent = \"Draft saved.\";\n});\n</script>\n</main></body></html>",
        "walkthrough": [
          "1. Select standards mode for predictable browser rendering.",
          "2. Declare English so language-aware tools can interpret this page.",
          "3. Set the character encoding and a descriptive browser-tab title.",
          "4. Place the example inside the main content landmark.",
          "5. Provide the visible page heading.",
          "6. Use a native button with a visible accessible name.",
          "7. Create the empty polite status region before its content changes.",
          "8. Start the script after its elements exist.",
          "9. Keep a reference to the action button.",
          "10. Keep a reference to the persistent status region.",
          "11. Handle native keyboard and pointer activation through the click event.",
          "12. Update concise feedback without moving focus.",
          "13. Verified result: Initially: Draft and Save draft; the status is empty. Activating Save draft shows Draft saved. Focus stays on Save draft."
        ],
        "output": "Initially: Draft and Save draft; the status is empty. Activating Save draft shows Draft saved. Focus stays on Save draft."
      },
      {
        "title": "Practical: controlled loading and urgent failure",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Load records</title></head>\n<body><main>\n<h1>Records</h1>\n<button type=\"button\" id=\"load\">Load records</button>\n<button type=\"button\" id=\"finish\" disabled>Complete demo</button>\n<button type=\"button\" id=\"fail\">Simulate failure</button>\n<p id=\"status\" role=\"status\" aria-atomic=\"true\" aria-relevant=\"additions text\"></p>\n<p id=\"alert\" role=\"alert\"></p>\n<section id=\"records\" aria-label=\"Loaded records\" aria-busy=\"false\"></section>\n<script>\nconst load = document.querySelector(\"#load\"), finish = document.querySelector(\"#finish\");\nconst status = document.querySelector(\"#status\"), alertBox = document.querySelector(\"#alert\");\nconst records = document.querySelector(\"#records\");\nlet resolveLoad;\nload.addEventListener(\"click\", async () => {\n  if (resolveLoad) return;\n  alertBox.textContent = \"\"; records.setAttribute(\"aria-busy\", \"true\");\n  status.textContent = \"Loading records...\"; finish.disabled = false;\n  const completed = await new Promise(resolve => { resolveLoad = resolve; });\n  resolveLoad = null; records.setAttribute(\"aria-busy\", \"false\");\n  if (!completed) { finish.disabled = true; status.textContent = \"Loading failed.\"; return; }\n  records.textContent = \"Record A; Record B\";\n  status.textContent = \"2 records loaded.\";\n});\nfinish.addEventListener(\"click\", () => { resolveLoad?.(true); });\ndocument.querySelector(\"#fail\").addEventListener(\"click\", () => {\n  alertBox.textContent = \"Connection lost. Retry when ready.\";\n  resolveLoad?.(false);\n});\n</script>\n</main></body></html>",
        "walkthrough": [
          "1. Select standards mode for predictable browser rendering.",
          "2. Declare English so language-aware tools can interpret this page.",
          "3. Set the character encoding and a descriptive browser-tab title.",
          "4. Place the example inside the main content landmark.",
          "5. Identify the content being loaded.",
          "6. Provide the operation that starts loading.",
          "7. Expose a disabled completion control for the controlled demonstration.",
          "8. Provide a separate control for testing an urgent failure message.",
          "9. Keep concise polite updates separate from the results.",
          "10. Create the assertive region before an urgent update occurs.",
          "11. Name the results region and expose its initial busy state.",
          "12. Start a local simulation that makes no network requests.",
          "13. Find the loading and completion controls.",
          "14. Find the persistent feedback regions.",
          "15. Find the region whose updates will be batched.",
          "16. Store a resolver for one controlled pending operation.",
          "17. Start an asynchronous handler for the load action.",
          "18. Ignore repeated requests while the demonstration is pending.",
          "19. Clear the previous failure and mark results as updating.",
          "20. Show visible progress outside the busy region and enable completion.",
          "21. Wait for the controlled operation to report success or failure.",
          "22. Release the pending operation and clear busy after either outcome.",
          "23. Keep failed work from publishing results and allow another load attempt.",
          "24. Insert results only after successful completion.",
          "25. Publish a short count instead of announcing every record.",
          "26. Report success without removing the focused completion control.",
          "27. Handle the separate urgent failure demonstration.",
          "28. Update the existing alert without moving focus.",
          "29. Report failure to release the pending load instead of leaving retries blocked.",
          "30. Verified result: Initially: Records, Load records, disabled Complete demo, and Simulate failure. Load records shows Loading records... and busy=true. Complete demo shows Record A; Record B and 2 records loaded., with busy=false and focus on Complete demo. Start another load, then Simulate failure: Loading failed. and Connection lost. Retry when ready. appear; busy=false, Complete demo is disabled, and focus stays on Simulate failure. Load records clears the alert and starts a new pending operation; Complete demo then succeeds."
        ],
        "output": "Initially: Records, Load records, disabled Complete demo, and Simulate failure. Load records shows Loading records... and busy=true. Complete demo shows Record A; Record B and 2 records loaded., with busy=false and focus on Complete demo. Start another load, then Simulate failure: Loading failed. and Connection lost. Retry when ready. appear; busy=false, Complete demo is disabled, and focus stays on Simulate failure. Load records clears the alert and starts a new pending operation; Complete demo then succeeds."
      }
    ],
    "keyPoints": [
      "Keep regions present before updates.",
      "Use concise polite feedback for routine status.",
      "Reserve assertive alerts for urgent information.",
      "Clear busy after the update finishes.",
      "Preserve focus and verify actual announcements manually."
    ],
    "commonMistakes": [
      "Creating a populated status only after completion can make announcements unreliable.",
      "Making a large results list atomic can produce excessive repeated feedback.",
      "Moving focus to every status interrupts the ongoing task."
    ],
    "links": [
      {
        "title": "WAI: Understanding Status Messages",
        "url": "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html",
        "kind": "article",
        "language": "English",
        "why": "Explains when changing feedback is a status message and why it should work without taking focus."
      }
    ]
  },
  {
    "topicId": "a11y-dialogs",
    "summary": "A modal dialog temporarily limits interaction to a focused task. Native dialog handles important mechanics, while authors still choose names, focus destinations, and recovery behavior.",
    "syntax": [
      {
        "title": "Native modal opening",
        "language": "html",
        "code": "<dialog id=\"help\" aria-labelledby=\"help-title\">\n  <h2 id=\"help-title\">Help</h2>\n  <form method=\"dialog\"><button autofocus>Close</button></form>\n</dialog>\n<script>\n  document.querySelector(\"#help\").showModal();\n</script>",
        "parts": [
          {
            "part": "aria-labelledby=\"help-title\"",
            "meaning": "Derives the dialog name from its visible heading."
          },
          {
            "part": "method=\"dialog\"",
            "meaning": "Closes the containing dialog when the form submits."
          },
          {
            "part": ".showModal()",
            "meaning": "Opens the dialog modally with native background inertness."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "A temporary interaction boundary",
        "points": [
          "A modal dialog is a temporary window that blocks interaction with the surrounding page. Its accessible name tells users which task or decision is active.",
          "Think of entering a small meeting room before returning to your desk. The help example provides a clear door in and a visible door out.",
          "Use a heading referenced by aria-labelledby to name the dialog from visible content. Check the computed dialog name rather than merely checking that the attribute exists.",
          "Do not place a dialog beneath an aria-hidden ancestor. Hidden accessibility content and active keyboard interaction conflict, even when a visible overlay appears correctly positioned."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Prefer native dialog.showModal() when its interaction model fits the task and supported browsers. Opening with show() or the open attribute alone does not establish modality.",
          "Use an inline disclosure when users need nearby information without interrupting the page. Use a nonmodal window only when switching between tasks is intentionally supported.",
          "A custom modal needs implemented focus entry, containment, closure, background inertness, and restoration. Adding role=\"dialog\" and aria-modal=\"true\" supplies semantics without those behaviors.",
          "The Authoring Practices Guide (APG) describes recommended interaction patterns rather than adding normative WCAG success criteria. Treat its focus advice as a usability starting point, then test the actual task."
        ]
      },
      {
        "heading": "Choose the initial focus destination",
        "points": [
          "Initial focus belongs inside the newly opened dialog, but not necessarily on its first field. Choose a destination that helps users understand the content and consequences.",
          "For a short help message, focusing its close button can be reasonable. The small example uses autofocus because there is only one available action to understand.",
          "For substantial structured content, focus a heading or introductory block with tabindex=\"-1\". The review example starts at its heading without adding another ordinary Tab stop.",
          "For consequential confirmation, consider the least destructive action such as Cancel. Avoid describing lengthy structured content as one flattened aria-describedby string that obscures its organization."
        ]
      },
      {
        "heading": "Contain interaction and keep an exit",
        "points": [
          "Native modal opening makes the rest of the document inert, meaning unavailable for ordinary interaction. An inert background need not have a literal inert attribute.",
          "Tab and Shift+Tab must keep page controls outside the active modal unavailable. Test both directions at boundaries rather than assuming a single successful Tab proves containment.",
          "Provide a visible close or cancel button as well as Escape. The examples retain native cancellation instead of preventing the cancel event and silently trapping users.",
          "Removed and disabled controls change navigation while the dialog remains open. Native behavior adapts without a cached list; custom implementations must handle such changes deliberately."
        ]
      },
      {
        "heading": "Close and restore a useful position",
        "points": [
          "Restore focus to the opener when it still exists and remains usable. Restoration is part of the workflow, because closing an overlay should leave users oriented.",
          "When confirmation removes the opener, select a logical surviving destination. The bug/fix example focuses Create draft after removal instead of depending on a detached button.",
          "A disabled opener also needs another destination. The repair checks two known native buttons; this narrow decision is not a general algorithm for determining browser focusability.",
          "Nested modals require separate names and a clear return path through each layer. Close the top dialog first and verify the underlying modal remains active before returning outward."
        ]
      },
      {
        "heading": "Evidence and usability limits",
        "points": [
          "The practical example tests changed controls, a nested confirmation, and blocked background activation. These observations establish specific Chromium behavior for the supplied fixtures and actions.",
          "A computed dialog role or name is a semantic observation; retained focus and blocked interaction are behavioral observations. Neither establishes whether instructions are understandable to a person.",
          "Review focus visibility, reading order, content comprehension, and announcement behavior with a screen reader. Check long content and small screens rather than assuming short fixtures cover them.",
          "Test Escape, visible closure, removed or disabled openers, and both Tab directions after changes. Record browser versions and manual omissions so readers can assess the evidence honestly."
        ]
      }
    ],
    "terms": [
      {
        "term": "modal dialog",
        "meaning": "A temporary window that blocks interaction outside its active task."
      },
      {
        "term": "accessible name",
        "meaning": "The programmatically determined label identifying a control or dialog."
      },
      {
        "term": "initial focus",
        "meaning": "The element receiving focus when the dialog opens."
      },
      {
        "term": "containment",
        "meaning": "Keeping navigation within the active modal interaction boundary."
      },
      {
        "term": "inert background",
        "meaning": "Surrounding content unavailable for ordinary interaction while the modal is active."
      },
      {
        "term": "focus restoration",
        "meaning": "Returning focus to a useful destination when the dialog closes."
      }
    ],
    "examples": [
      {
        "title": "Small: named native modal",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Help dialog</title></head>\n<body><main>\n<h1>Help</h1>\n<button type=\"button\" id=\"open\">Open help</button>\n<dialog id=\"help\" aria-labelledby=\"title\">\n<h2 id=\"title\">Help details</h2>\n<p>Changes are saved locally.</p>\n<form method=\"dialog\"><button autofocus>Close help</button></form>\n</dialog>\n<script>\nconst help = document.querySelector(\"#help\");\ndocument.querySelector(\"#open\").addEventListener(\"click\", () => help.showModal());\n</script>\n</main></body></html>",
        "walkthrough": [
          "1. Select standards mode for predictable browser rendering.",
          "2. Declare English so language-aware tools can interpret this page.",
          "3. Set the character encoding and a descriptive browser-tab title.",
          "4. Place the example inside the main content landmark.",
          "5. Provide a page heading outside the dialog.",
          "6. Provide the opener and normal focus restoration destination.",
          "7. Use a native dialog with a name derived from its heading.",
          "8. Supply the visible dialog name.",
          "9. Provide short explanatory content.",
          "10. Initially focus the close control and use native dialog-form closure.",
          "11. Start the modal-opening behavior.",
          "12. Find the native dialog.",
          "13. Open modally so the browser manages the background and focus boundaries.",
          "14. Verified result: Initially: Help and Open help. Open help displays Help details, Changes are saved locally., and Close help; focus starts on Close help. Tab and Shift+Tab never focus Open help while modal. Escape or Close help hides the dialog and returns focus to Open help."
        ],
        "output": "Initially: Help and Open help. Open help displays Help details, Changes are saved locally., and Close help; focus starts on Close help. Tab and Shift+Tab never focus Open help while modal. Escape or Close help hides the dialog and returns focus to Open help."
      },
      {
        "title": "Practical: reading focus, changed controls and nested confirmation",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Review dialog</title></head>\n<body><main>\n<h1>Review workspace</h1>\n<button type=\"button\" id=\"open\">Review changes</button>\n<button type=\"button\" id=\"background\">Background action</button>\n<p id=\"count\">Background count: 0</p>\n<dialog id=\"review\" aria-labelledby=\"review-title\">\n<h2 id=\"review-title\" tabindex=\"-1\">Review changes</h2>\n<p>Read the summary before confirming.</p>\n<button type=\"button\" id=\"temporary\">Temporary action</button>\n<button type=\"button\" id=\"update\">Update controls</button>\n<button type=\"button\" id=\"confirm\">Open confirmation</button>\n<button type=\"button\" id=\"close\">Close review</button>\n</dialog>\n<dialog id=\"confirmation\" aria-labelledby=\"confirm-title\">\n<h2 id=\"confirm-title\">Confirm changes</h2>\n<form method=\"dialog\"><button autofocus>Back to review</button></form>\n</dialog>\n<script>\nconst review = document.querySelector(\"#review\"), confirmation = document.querySelector(\"#confirmation\");\ndocument.querySelector(\"#open\").addEventListener(\"click\", () => {\n  review.showModal(); document.querySelector(\"#review-title\").focus();\n});\ndocument.querySelector(\"#background\").addEventListener(\"click\", () => {\n  document.querySelector(\"#count\").textContent = \"Background count: 1\";\n});\ndocument.querySelector(\"#update\").addEventListener(\"click\", () => {\n  document.querySelector(\"#temporary\")?.remove(); document.querySelector(\"#confirm\").disabled = true;\n});\ndocument.querySelector(\"#confirm\").addEventListener(\"click\", () => confirmation.showModal());\ndocument.querySelector(\"#close\").addEventListener(\"click\", () => review.close());\n</script>\n</main></body></html>",
        "walkthrough": [
          "1. Select standards mode for predictable browser rendering.",
          "2. Declare English so language-aware tools can interpret this page.",
          "3. Set the character encoding and a descriptive browser-tab title.",
          "4. Place the example inside the main content landmark.",
          "5. Name the surrounding page.",
          "6. Supply the outer dialog opener.",
          "7. Provide an outside action for checking background inertness.",
          "8. Expose the background action result for deterministic testing.",
          "9. Create the outer named native dialog.",
          "10. Allow initial focus on the heading without adding it to ordinary Tab order.",
          "11. Keep introductory content available before the actions.",
          "12. Include a control that the demonstration later removes.",
          "13. Provide a stable action for changing the available controls.",
          "14. Open a second dialog from the outer dialog.",
          "15. Provide a visible close control that remains available.",
          "16. Place the inner modal beside the outer dialog without hidden ancestors.",
          "17. Name the inner dialog from visible content.",
          "18. Offer a clear way back with native closure and initial focus.",
          "19. Start behavior without implementing a custom focus trap.",
          "20. Find the two native dialogs.",
          "21. Handle the outer opener.",
          "22. Open modally and focus the reading start rather than the first button.",
          "23. Handle the background action when it is available.",
          "24. Make an unintended background activation detectable.",
          "25. Change the set of controls while keeping focus on a stable button.",
          "26. Remove one control and disable another so native traversal must adapt.",
          "27. Open the inner modal above the outer dialog.",
          "28. Close the outer modal through its visible close action.",
          "29. Verified result: Review changes opens the outer dialog with focus on its Review changes heading. Background count: 0 remains unchanged while modal. Open confirmation shows Confirm changes and focuses Back to review. Escape closes only the inner dialog and restores Open confirmation. Update controls removes Temporary action and disables Open confirmation; Tab reaches Close review and Shift+Tab returns to Update controls. Close review or Escape returns focus to the page opener."
        ],
        "output": "Review changes opens the outer dialog with focus on its Review changes heading. Background count: 0 remains unchanged while modal. Open confirmation shows Confirm changes and focuses Back to review. Escape closes only the inner dialog and restores Open confirmation. Update controls removes Temporary action and disables Open confirmation; Tab reaches Close review and Shift+Tab returns to Update controls. Close review or Escape returns focus to the page opener."
      },
      {
        "title": "Bug/fix: removed or disabled opener needs a logical fallback",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Removal dialog repair</title></head>\n<body><main>\n<h1>Draft list</h1>\n<button type=\"button\" id=\"open\">Remove draft</button>\n<button type=\"button\" id=\"next\">Create draft</button>\n<p id=\"result\" role=\"status\"></p>\n<dialog id=\"confirm\" aria-labelledby=\"title\">\n<h2 id=\"title\">Remove this draft?</h2>\n<button type=\"button\" id=\"cancel\" autofocus>Cancel</button>\n<button type=\"button\" id=\"remove\">Confirm removal</button>\n</dialog>\n<script>\nconst modal = document.querySelector(\"#confirm\"), opener = document.querySelector(\"#open\");\nconst next = document.querySelector(\"#next\");\nopener.addEventListener(\"click\", () => modal.showModal());\ndocument.querySelector(\"#cancel\").addEventListener(\"click\", () => modal.close());\ndocument.querySelector(\"#remove\").addEventListener(\"click\", () => {\n  opener.remove(); document.querySelector(\"#result\").textContent = \"Draft removed.\";\n  modal.close();\n});\n// BUG: relying only on a removed opener leaves no useful restoration target.\nmodal.addEventListener(\"close\", () => {\n  const target = opener.isConnected && !opener.disabled ? opener : next;\n  target.focus();\n});\n</script>\n</main></body></html>",
        "walkthrough": [
          "1. Select standards mode for predictable browser rendering.",
          "2. Declare English so language-aware tools can interpret this page.",
          "3. Set the character encoding and a descriptive browser-tab title.",
          "4. Place the example inside the main content landmark.",
          "5. Identify the workflow that remains after the draft disappears.",
          "6. Provide the opener that will be removed on confirmation.",
          "7. Provide a logical focus destination when the opener cannot be used.",
          "8. Keep a persistent region for the removal result.",
          "9. Create a named native confirmation dialog.",
          "10. State the decision in the dialog name.",
          "11. Initially focus the safer action.",
          "12. Expose the simulated destructive action with explicit wording.",
          "13. Start the repaired workflow.",
          "14. Keep references even if the opener later leaves the document.",
          "15. Keep the stable fallback for this specific workflow.",
          "16. Open the modal with native background inertness.",
          "17. Allow cancellation without changing the draft.",
          "18. Handle confirmation while focus is still inside the dialog.",
          "19. Remove the draft opener and display the resulting state.",
          "20. Close before sending focus back to the page.",
          "21. Identify the broken assumption; the running example contains its repair below.",
          "22. Repair restoration for every way this dialog closes.",
          "23. Choose between these known native buttons without inventing a universal focusability algorithm.",
          "24. Move focus to the surviving workflow control.",
          "25. Verified result: Initially: Draft list, Remove draft, and Create draft. Remove draft opens Remove this draft? with Cancel focused. Cancel or Escape restores Remove draft when enabled. Confirm removal shows Draft removed., removes Remove draft, closes the dialog, and focuses Create draft. If the opener is disabled before cancellation, closure also focuses Create draft."
        ],
        "output": "Initially: Draft list, Remove draft, and Create draft. Remove draft opens Remove this draft? with Cancel focused. Cancel or Escape restores Remove draft when enabled. Confirm removal shows Draft removed., removes Remove draft, closes the dialog, and focuses Create draft. If the opener is disabled before cancellation, closure also focuses Create draft."
      }
    ],
    "keyPoints": [
      "Prefer native showModal() when appropriate.",
      "Name each dialog from visible content.",
      "Choose initial focus to fit content and risk.",
      "Keep a visible exit and verify Escape.",
      "Test both Tab directions after controls change.",
      "Restore the opener or a logical surviving destination."
    ],
    "commonMistakes": [
      "Adding aria-modal without behavioral modality leaves the background operable.",
      "Focusing the first field in long content can skip necessary introductory information.",
      "Restoring a removed or disabled opener leaves the user without a useful focus destination.",
      "Putting the dialog inside aria-hidden content hides its semantics from assistive technology."
    ],
    "links": [
      {
        "title": "WAI APG: Modal Dialog Pattern",
        "url": "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",
        "kind": "article",
        "language": "English",
        "why": "Explains focus entry, keyboard containment, closure, naming, and restoration choices."
      }
    ]
  },
  {
    "topicId": "a11y-tabs-accordion",
    "summary": "Accordions reveal sections independently; tabs switch between related panels. Their keyboard patterns differ.",
    "syntax": [
      {
        "title": "Accordion header and panel",
        "language": "html",
        "code": "<h2><button type=\"button\" aria-expanded=\"false\" aria-controls=\"answer\">Delivery</button></h2>\n<div id=\"answer\" hidden>Delivery takes two days.</div>",
        "parts": [
          {
            "part": "aria-expanded=\"false\"",
            "meaning": "Reports the collapsed state; the handler must update it."
          },
          {
            "part": "aria-controls=\"answer\"",
            "meaning": "References the panel ID without adding behavior."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Accordion behavior",
        "points": [
          "An accordion groups expandable sections; each header contains a button with aria-expanded and aria-controls referencing its panel.",
          "Enter and Space activate header buttons; Tab and Shift+Tab visit controls in document order, including controls inside expanded panels.",
          "Accordion arrow shortcuts are optional enhancements; they never replace ordinary button activation or sequential keyboard access.",
          "The example works like opening a labeled drawer: Delivery reveals its answer while the button keeps keyboard focus."
        ]
      },
      {
        "heading": "Tabs and selection",
        "points": [
          "Tabs use tablist, tab and tabpanel roles, with each tab controlling its associated panel and exposing selection through aria-selected.",
          "Roving tabindex keeps one tab at zero and others at minus one; horizontal arrows move focus and wrap between tabs.",
          "Manual activation separates focus from selection until Enter or Space; automatic activation selects on focus when panels appear without noticeable delay.",
          "Home and End optionally jump to boundary tabs in APG guidance; vertical tablists use Up and Down instead of horizontal arrows."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Choose expandable sections for independent answers and tabs for alternative views; a disclosure button does not become an ARIA tab.",
          "APG patterns guide implementation rather than define WCAG conformance; matching attributes alone cannot establish usability with assistive technology."
        ]
      }
    ],
    "terms": [
      {
        "term": "Roving tabindex",
        "meaning": "A composite widget strategy that gives one child a sequential Tab stop and moves that stop as focus changes."
      },
      {
        "term": "Selection",
        "meaning": "The chosen tab whose associated panel is displayed, which can differ from the tab currently holding focus."
      },
      {
        "term": "Disclosure",
        "meaning": "A control that reveals or hides content without necessarily switching among alternative panels."
      }
    ],
    "examples": [
      {
        "title": "One accordion section",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Keyboard example</title></head>\n<body>\n<h1>Delivery help</h1>\n<h2><button type=\"button\" id=\"toggle\" aria-expanded=\"false\" aria-controls=\"panel\">Delivery</button></h2>\n<div id=\"panel\" hidden>Delivery takes two days.</div>\n<button type=\"button\">Continue</button>\n<script>\nconst toggle = document.querySelector(\"#toggle\");\nconst panel = document.querySelector(\"#panel\");\ntoggle.addEventListener(\"click\", () => {\n  const expanded = toggle.getAttribute(\"aria-expanded\") === \"true\";\n  toggle.setAttribute(\"aria-expanded\", String(!expanded));\n  panel.hidden = expanded;\n});\n</script>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode for predictable browser behavior.",
          "2. Declare English so language metadata is available.",
          "3. Set the encoding and a document title.",
          "4. Start the visible page content.",
          "5. Provide the main heading for this help page.",
          "6. Place a native button inside a heading and connect its initial collapsed state to the panel.",
          "7. Hide the answer initially while keeping a stable relationship target.",
          "8. Provide another control for testing forward and backward focus movement.",
          "9. Begin the script that synchronizes the state and visibility.",
          "10. Find the button whose native activation will trigger the handler.",
          "11. Find the associated panel whose visibility must match the state.",
          "12. Handle clicks, including clicks generated by native Enter and Space activation.",
          "13. Read the previous expanded state to determine the next state.",
          "14. Expose the new expanded state as a string attribute.",
          "15. Apply matching visibility so a collapsed answer is hidden.",
          "16. Confirm the visible text, keyboard behavior and state described in the output."
        ],
        "output": "Initially: Delivery help; Delivery; Continue. The answer is hidden and aria-expanded is false. Tab focuses Delivery; Enter reveals Delivery takes two days. and sets aria-expanded to true. Focus stays on Delivery. Space hides the answer and restores false. Tab focuses Continue; Shift+Tab returns to Delivery."
      }
    ],
    "keyPoints": [
      "Use native buttons for accordion headers.",
      "Synchronize expanded state with panel visibility.",
      "Keep tab focus and tab selection conceptually separate.",
      "Implement the keyboard contract promised by widget roles."
    ],
    "commonMistakes": [
      "Adding tab roles to disclosure buttons is a bug: retain button semantics unless implementing the complete tabs pattern.",
      "Updating aria-expanded without hiding the collapsed panel is a bug: synchronize both in the activation handler.",
      "Making every tab a sequential Tab stop breaks the expected composite navigation: use roving tabindex."
    ],
    "links": [
      {
        "title": "WAI APG: Tabs Pattern",
        "url": "https://www.w3.org/WAI/ARIA/apg/patterns/tabs/",
        "kind": "article",
        "language": "English",
        "why": "Explains panel relationships, manual versus automatic activation, and required versus optional pattern keys."
      }
    ]
  },
  {
    "topicId": "a11y-dropdowns",
    "summary": "Choose a widget by its purpose: navigation, commands or selecting a value. A native select handles ordinary choices compactly.",
    "syntax": [
      {
        "title": "Labeled native choice",
        "language": "html",
        "code": "<label for=\"speed\">Delivery speed</label>\n<select id=\"speed\" name=\"speed\">\n  <option value=\"standard\">Standard</option>\n  <option value=\"express\">Express</option>\n</select>",
        "parts": [
          {
            "part": "for=\"speed\"",
            "meaning": "Associates the visible label with the select ID."
          },
          {
            "part": "name=\"speed\"",
            "meaning": "Names this value when included in a submitted form."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "How to decide",
        "points": [
          "Dropdown describes appearance, not an ARIA role; first determine whether people navigate, invoke commands or choose a value.",
          "Use links for destinations and disclosure buttons for simple navigation groups; action menus need their established menu keyboard behavior.",
          "Prefer a labeled native select for ordinary choices, like choosing a delivery speed from a short paper order form.",
          "Choose a listbox for visible options or a combobox for a value with a popup, including editable suggestions when needed."
        ]
      },
      {
        "heading": "Keyboard contracts",
        "points": [
          "Listbox arrows move the active option; selection may follow focus in single selection, while multiple selection needs explicit selection controls.",
          "Menus support arrow navigation, Enter activation and Escape closure; a menu button opens with Enter or Space.",
          "Comboboxes support popup navigation, Enter acceptance and Escape dismissal; editable variants must preserve native text editing keys.",
          "With aria-activedescendant, DOM focus stays on the owning control; reference an existing eligible option, including controlled popup relationships when applicable."
        ]
      },
      {
        "heading": "State and verification",
        "points": [
          "An active option is the current navigation target; a selected option is committed, so update both according to the chosen pattern.",
          "The example verifies native selection and keyboard focus; these observations cannot establish screen-reader usability, so evaluate established widgets with users."
        ]
      }
    ],
    "terms": [
      {
        "term": "Listbox",
        "meaning": "A widget containing selectable options, with a defined single or multiple selection keyboard model."
      },
      {
        "term": "Combobox",
        "meaning": "An input widget with an associated popup that helps users choose a value."
      },
      {
        "term": "Active descendant",
        "meaning": "The eligible element identified by aria-activedescendant as the current navigation target while DOM focus remains on its owner."
      }
    ],
    "examples": [
      {
        "title": "Choose a delivery speed",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Keyboard example</title></head>\n<body>\n<h1>Delivery preference</h1>\n<label for=\"speed\">Delivery speed</label>\n<select id=\"speed\" name=\"speed\">\n  <option value=\"standard\">Standard</option>\n  <option value=\"express\">Express</option>\n</select>\n<button type=\"button\">Continue</button>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode for predictable browser behavior.",
          "2. Declare English so language metadata is available.",
          "3. Set the encoding and a document title.",
          "4. Start the visible page content.",
          "5. Provide a heading identifying the choice being made.",
          "6. Associate a visible label with the select so its accessible name describes the choice.",
          "7. Use a native single-choice select instead of rebuilding its keyboard behavior.",
          "8. Make Standard the initial option and give it a stable form value.",
          "9. Provide Express as the alternative value.",
          "10. Add the next focusable control so keyboard users can leave the select.",
          "11. Confirm the visible text, keyboard behavior and state described in the output."
        ],
        "output": "Visible text: Delivery preference; Delivery speed; Standard; Continue. Express is available in the native option list. Tab focuses the combobox named Delivery speed. ArrowDown selects Express in the tested browser; ArrowUp restores Standard. End selects Express; Home restores Standard. Tab focuses Continue; Shift+Tab returns to Delivery speed. Native popup presentation and shortcuts vary by platform."
      }
    ],
    "keyPoints": [
      "Choose semantics from the task rather than the visual shape.",
      "Prefer native select for ordinary value selection.",
      "Keep active and selected states distinct where the pattern requires it.",
      "ARIA adds no keyboard handlers, focusability or styling."
    ],
    "commonMistakes": [
      "Using role=\"dropdown\" is a bug: no such ARIA role exists; choose native HTML or a defined pattern.",
      "Using menu roles for an ordinary form choice adds the wrong contract: use select or an appropriate selection widget.",
      "Leaving aria-activedescendant pointing to a removed option is a bug: update or clear it when options change."
    ],
    "links": [
      {
        "title": "WAI APG: Combobox Pattern",
        "url": "https://www.w3.org/WAI/ARIA/apg/patterns/combobox/",
        "kind": "article",
        "language": "English",
        "why": "Explains combobox variants, popup interaction, and how they differ from listboxes and menu buttons."
      }
    ]
  },
  {
    "topicId": "a11y-presentation",
    "summary": "Readable presentation combines adequate contrast, independent meaning cues, and layouts that survive user adjustments. Check each WCAG requirement separately rather than using one visual rule everywhere.",
    "syntax": [
      {
        "title": "Preserve zoom and flexible actions",
        "language": "html",
        "code": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<style>\n  .actions { display: flex; flex-wrap: wrap; gap: 1rem; }\n</style>",
        "parts": [
          {
            "part": "initial-scale=1",
            "meaning": "Sets the initial scale without prohibiting user zoom."
          },
          {
            "part": "flex-wrap: wrap",
            "meaning": "Allows actions to move onto additional lines."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Text and non-text contrast",
        "points": [
          "Contrast ratio compares relative luminance, a measure of lightness calculated from colours. WCAG 2.2 AA requires normal text contrast of at least 4.5:1 against its background.",
          "Large text needs 3:1: at least 18 points, or 14 points when bold. These correspond approximately to 24 and 18.67 CSS pixels; compare without rounding ratios.",
          "Text exceptions include incidental text, inactive controls, and logotypes. Non-text contrast separately requires 3:1 for visual information needed to identify active controls, states, and meaningful graphics.",
          "Non-text exceptions include inactive components and unmodified user-agent appearance; essential graphical presentation also has an exception. Do not apply text-size thresholds to control boundaries."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Choose words, shapes, or patterns when colour carries meaning; then use colour as reinforcement. In the order example, Paid works like a written label on a coloured folder.",
          "Keep links recognizable through cues such as underlining instead of colour alone. Check the actual foreground and adjacent background, including overlays and all interactive states.",
          "For pointer targets, AA generally requires at least 24 by 24 CSS pixels. Exceptions cover spacing, equivalent controls, inline targets, user-agent control, and essential presentation.",
          "The spacing exception checks centered 24 CSS pixel circles around undersized targets. These must not intersect another target or another undersized target's circle. A blanket 44 pixel mandate misstates AA; 44 relates to the separate AAA criterion."
        ]
      },
      {
        "heading": "Resize, reflow, and spacing",
        "points": [
          "Support text resizing to 200 percent without lost content or functionality, except captions and images of text. Preserve browser zoom rather than restricting viewport scaling.",
          "Reflow means content adapts to the available reading direction. At 320 CSS pixels wide, ordinary vertical-reading content should avoid requiring scrolling in two dimensions.",
          "The corresponding horizontal-reading height is 256 CSS pixels; genuinely two-dimensional content has exceptions. Maps and data tables may need two-dimensional layout, but surrounding content still needs consideration.",
          "Text spacing must tolerate line height 1.5 times font size and paragraph spacing twice font size. Letter spacing 0.12em and word spacing 0.16em must also work without loss."
        ]
      },
      {
        "heading": "Measure and review the result",
        "points": [
          "The settings example wraps actions and avoids fixed content heights. Test at a fixed CSS viewport, with known fonts and media settings, before comparing measurements.",
          "Apply all specified spacing overrides together where applicable to the language and writing system. These are tolerance requirements, not mandatory default typography values for every design.",
          "No horizontal overflow is a layout observation, not proof that every label remains understandable or usable. Inspect clipping, overlap, focus visibility, and operation after each adjustment."
        ]
      }
    ],
    "terms": [
      {
        "term": "contrast ratio",
        "meaning": "A comparison of foreground and background relative luminance."
      },
      {
        "term": "CSS pixel",
        "meaning": "The layout reference unit used for these viewport and target measurements."
      },
      {
        "term": "reflow",
        "meaning": "Layout adaptation that preserves reading and operation at reduced viewport dimensions."
      },
      {
        "term": "non-text contrast",
        "meaning": "Contrast of necessary control, state, and graphical information against adjacent colours."
      }
    ],
    "examples": [
      {
        "title": "Small: meaning beyond colour",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Order state</title>\n<style>\nbody { font: 16px Arial, sans-serif; color: #222; background: #fff; }\n.state { color: #005a30; }\n</style></head>\n<body><main>\n<h1>Order</h1>\n<p class=\"state\"><strong>Paid:</strong> Receipt available.</p>\n<p><a href=\"#receipt\">View receipt</a></p>\n<h2 id=\"receipt\">Receipt</h2>\n</main></body></html>",
        "walkthrough": [
          "1. Select standards mode.",
          "2. Declare the document language.",
          "3. Set the encoding and browser-tab title before the page styles.",
          "4. Define a fixed, reproducible text presentation.",
          "5. Use explicit contrasting foreground and background colours.",
          "6. Use green as an additional cue rather than the only message.",
          "7. Place the example content in the main landmark after its global styles.",
          "8. Name the page.",
          "9. Include the state in words so colour is not required to understand it.",
          "10. Use a visibly underlined native link to reach the receipt.",
          "11. Provide the in-page link destination.",
          "12. Verified result: Visible text: Order; Paid: Receipt available.; View receipt; Receipt. Paid: Receipt available. is dark green on white. View receipt is underlined and reaches #receipt. The unrounded #005a30-on-white contrast exceeds 4.5:1."
        ],
        "output": "Visible text: Order; Paid: Receipt available.; View receipt; Receipt. Paid: Receipt available. is dark green on white. View receipt is underlined and reaches #receipt. The unrounded #005a30-on-white contrast exceeds 4.5:1."
      },
      {
        "title": "Practical: responsive card with adjustable text",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Settings layout</title>\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<style>\n* { box-sizing: border-box; }\nbody { margin: 0; font: 16px/1.5 Arial, sans-serif; color: #222; background: #fff; }\nmain { max-width: 48rem; margin: auto; padding: 1rem; overflow-wrap: anywhere; }\n.card { border: 2px solid #555; padding: 1rem; overflow-wrap: anywhere; }\n.actions { display: flex; flex-wrap: wrap; gap: 1rem; }\nbutton { font: inherit; min-width: 2.75rem; min-height: 2.75rem; padding: .5rem; color: #222; background: #fff; border: 2px solid #555; }\nbutton:focus-visible { outline: 3px solid #005fcc; outline-offset: 3px; }\n@media (max-width: 30rem) { .actions { flex-direction: column; } }\n</style></head>\n<body><main>\n<h1>Notification settings</h1>\n<section class=\"card\" aria-labelledby=\"delivery\">\n<h2 id=\"delivery\">Delivery</h2>\n<p>Choose whether to receive a weekly summary of saved items.</p>\n<div class=\"actions\">\n<button type=\"button\" id=\"enable\">Enable summary</button>\n<button type=\"button\" id=\"later\">Decide later</button>\n</div>\n<p id=\"status\" role=\"status\"></p>\n</section>\n<script>\nconst status = document.querySelector(\"#status\");\ndocument.querySelector(\"#enable\").addEventListener(\"click\", () => { status.textContent = \"Weekly summary enabled.\"; });\ndocument.querySelector(\"#later\").addEventListener(\"click\", () => { status.textContent = \"Decision postponed.\"; });\n</script>\n</main></body></html>",
        "walkthrough": [
          "1. Select standards mode.",
          "2. Declare the document language.",
          "3. Set the encoding and browser-tab title.",
          "4. Use the device viewport while preserving user zoom.",
          "5. Start the responsive styles.",
          "6. Include padding and borders in declared widths.",
          "7. Pin the base font, line height, and colours for reproducible checks.",
          "8. Limit reading width and wrap long headings on narrow screens.",
          "9. Use a visible boundary and wrap unusually long content.",
          "10. Allow actions to move to another line instead of overflowing.",
          "11. Make readable native controls with deliberately generous targets.",
          "12. Provide a visible keyboard focus indicator.",
          "13. Stack the actions when the available CSS viewport is narrow.",
          "14. Place the settings in the main landmark.",
          "15. Name the task.",
          "16. Name the settings region from its heading.",
          "17. Provide the visible region name.",
          "18. Use text that can wrap and accept user spacing overrides.",
          "19. Group the actions for responsive wrapping.",
          "20. Provide the primary action as a native button.",
          "21. Provide an alternative without relying on colour.",
          "22. Reserve feedback space without a fixed height.",
          "23. Start the local interaction.",
          "24. Find the persistent feedback region.",
          "25. Show the enabled state after activation.",
          "26. Show the postponed state after the alternative action.",
          "27. Verified result: Initially: Notification settings; Delivery; Choose whether to receive a weekly summary of saved items.; Enable summary; Decide later. Enable summary shows Weekly summary enabled.; Decide later shows Decision postponed. At a 320 CSS px viewport the actions stack without horizontal page overflow. With 200 percent text enlargement and the documented spacing overrides, text remains visible and controls remain operable."
        ],
        "output": "Initially: Notification settings; Delivery; Choose whether to receive a weekly summary of saved items.; Enable summary; Decide later. Enable summary shows Weekly summary enabled.; Decide later shows Decision postponed. At a 320 CSS px viewport the actions stack without horizontal page overflow. With 200 percent text enlargement and the documented spacing overrides, text remains visible and controls remain operable."
      }
    ],
    "keyPoints": [
      "Compare unrounded contrast ratios.",
      "Large text has a precise size definition.",
      "Provide meaning independently of colour.",
      "Preserve zoom and test text enlargement.",
      "Test reflow and combined text spacing overrides.",
      "Check target-size exceptions before reporting a failure."
    ],
    "commonMistakes": [
      "Rounding 4.499 to 4.5 incorrectly changes a failed normal-text comparison into a pass.",
      "Using green alone for paid status excludes users who cannot distinguish that colour.",
      "Fixed heights can clip enlarged or spaced text even when page width remains correct.",
      "Treating every target as requiring 44 pixels confuses separate WCAG criteria."
    ],
    "links": [
      {
        "title": "WAI: How to Meet WCAG Quick Reference",
        "url": "https://www.w3.org/WAI/WCAG22/quickref/",
        "kind": "article",
        "language": "English",
        "why": "Use its contrast, resizing, reflow, spacing, and target-size entries to distinguish requirements and exceptions."
      }
    ]
  },
  {
    "topicId": "a11y-motion-media",
    "summary": "Respect motion preferences while preserving useful information. Accessible media also needs suitable text alternatives, descriptions and usable controls.",
    "syntax": [
      {
        "title": "Opt into optional motion",
        "language": "css",
        "code": "@media (prefers-reduced-motion: no-preference) {\n  #parcel { animation: move 800ms linear 1; }\n}",
        "parts": [
          {
            "part": "prefers-reduced-motion: no-preference",
            "meaning": "Enables this optional effect only when the user has not requested reduced motion."
          },
          {
            "part": "800ms linear 1",
            "meaning": "Runs one short animation cycle with constant timing."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "How to decide",
        "points": [
          "The prefers-reduced-motion media query detects a user preference; reduce optional movement while retaining information through static text or another meaningful alternative.",
          "The example keeps the delivery message like a printed receipt, whether its decorative parcel moves briefly or remains still.",
          "Reduced motion does not require removing every animation; assess purpose, intensity and whether people can avoid nonessential movement.",
          "WCAG 2.2.2 requires pause, stop or hide for nonessential automatic movement lasting over five seconds alongside other content; auto-updating rules differ."
        ]
      },
      {
        "heading": "Media alternatives",
        "points": [
          "Captions synchronize speech and meaningful sounds with video; transcripts provide readable text, while audio description conveys important visual information.",
          "Prerecorded synchronized media needs captions at Level A; live synchronized media needs captions at Level AA, with criterion-specific exceptions.",
          "Prerecorded video in synchronized media needs audio description at Level AA when essential visuals are otherwise missing from the audio.",
          "Muted video is not automatically accessible; use a player with labeled keyboard controls, visible focus and usable caption settings."
        ]
      },
      {
        "heading": "Verify experience",
        "points": [
          "Check both motion modes, keyboard playback and alternative accuracy; a matched media query alone does not establish comfortable or understandable media.",
          "Avoid harmful flashing; review transcripts and captions manually because automated state checks cannot establish their quality or assistive technology usability."
        ]
      }
    ],
    "terms": [
      {
        "term": "Reduced motion",
        "meaning": "A user preference for minimizing movement that can cause discomfort or distraction."
      },
      {
        "term": "Captions",
        "meaning": "Synchronized text conveying speech and meaningful non-speech audio."
      },
      {
        "term": "Transcript",
        "meaning": "A readable text alternative to media; a descriptive transcript also conveys important visual information."
      },
      {
        "term": "Audio description",
        "meaning": "Spoken description of essential visual information not already conveyed by the main audio."
      }
    ],
    "examples": [
      {
        "title": "Optional movement with a static alternative",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Motion preference</title>\n<style>\nbody { font-family: Arial, sans-serif; }\n#parcel { display: inline-block; }\n@media (prefers-reduced-motion: no-preference) {\n  #parcel { animation: move 800ms linear 1; }\n}\n@keyframes move { from { transform: translateX(0); } to { transform: translateX(40px); } }\n</style></head>\n<body>\n<h1>Delivery status</h1>\n<p><span id=\"parcel\" aria-hidden=\"true\">[parcel]</span></p>\n<p>Your parcel is ready.</p>\n</body>\n</html>",
        "walkthrough": [
          "1. Use standards mode for predictable rendering.",
          "2. Declare English for language metadata.",
          "3. Set encoding and identify the page in its title.",
          "4. Start local styles without requesting external assets.",
          "5. Use a fixed font family for repeatable rendering.",
          "6. Allow the decorative parcel marker to transform as a single box.",
          "7. Apply movement only when reduced motion has not been requested.",
          "8. Run one short decorative movement rather than an indefinite animation.",
          "9. Define a small horizontal translation without flashing.",
          "10. End the stylesheet and document head.",
          "11. Start the visible page content.",
          "12. Provide a heading explaining the page purpose.",
          "13. Show a decorative marker while excluding its redundant text from accessibility exposure.",
          "14. Keep the meaningful status available as static text under either motion preference.",
          "15. Confirm the visible text, keyboard behavior and state described in the output."
        ],
        "output": "Visible text under both preferences: Delivery status; [parcel]; Your parcel is ready. With reduce, the marker has no CSS animation. With no-preference, move runs once for 800ms from 0px to 40px, then returns to its original position. The status text remains visible throughout. There are no interactive controls or media playback."
      }
    ],
    "keyPoints": [
      "Retain meaningful information when reducing motion.",
      "Check prerecorded and live media requirements separately.",
      "Muted playback does not replace alternatives.",
      "Use keyboard-operable media controls."
    ],
    "commonMistakes": [
      "Disabling all transitions without checking feedback can remove useful information: preserve meaningful static states.",
      "Treating a transcript as a universal replacement for synchronized captions is a bug: provide the alternative each criterion requires.",
      "Assuming muted video needs no alternatives overlooks important visuals: assess descriptions and descriptive transcripts."
    ],
    "links": [
      {
        "title": "WAI: Making Audio and Video Media Accessible",
        "url": "https://www.w3.org/WAI/media/av/",
        "kind": "article",
        "language": "English",
        "why": "Introduces captions, transcripts, descriptions and accessible media players with links to detailed guidance."
      }
    ]
  },
  {
    "topicId": "a11y-testing",
    "summary": "Accessibility testing combines semantic checks, real keyboard interaction, visual review, and human assistive-technology testing. Each method finds different failures and has clear limits.",
    "explanation": [
      {
        "heading": "Build several kinds of evidence",
        "points": [
          "A keyboard walkthrough operates the interface without a pointer. Check focus visibility, meaningful order, every action, and escape from temporary interaction boundaries such as modal dialogs.",
          "Think of testing a door: its label, handle, and opening mechanism need separate checks. The Preview example tests its name, pressed state, and real keyboard activation.",
          "An accessibility tree is the browser representation exposed to accessibility APIs. Inspect it for names, roles, relationships, and states, while recognizing differences between browsers and assistive technologies.",
          "A screen reader is assistive technology that presents interfaces nonvisually. Reading navigation and form interaction can behave differently, so inspect the task in appropriate interaction modes."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Use raw selectors for setup or literal DOM facts, such as locating a known fixture. Attribute existence alone does not establish a valid relationship or usable computed name.",
          "Use semantic role and name queries to check how established algorithms identify controls. An unnamed button can still match a tag selector while failing an exact name assertion.",
          "Use axe to identify supported automated rule violations, then inspect incomplete results and manual concerns. A clean scan cannot establish complete accessibility, WCAG conformance, or practical ease of use.",
          "Use human screen-reader testing for actual announcements, reading order, and task comprehension. Never turn an accessibility snapshot or live-region text assertion into a claimed spoken observation."
        ]
      },
      {
        "heading": "Test states as well as pages",
        "points": [
          "Include initial routes, navigation transitions, invalid forms, corrected submissions, loading, empty results, and failures. A successful initial render says little about later keyboard or announcement behavior.",
          "The contact example tests failed submission before success and then a local route transition. Verify errors clear, hidden controls leave navigation, and the new heading receives intentional focus.",
          "For modal lifecycles, test entry, both Tab directions, Escape, visible closure, and restoration after controls disappear. Retest nested layers and background interaction when those behaviors are present.",
          "Drive native keys with browser keyboard APIs rather than dispatching synthetic KeyboardEvent objects. Controlled promises make asynchronous states reproducible without depending on arbitrary delays or remote services."
        ]
      },
      {
        "heading": "Report findings and limitations",
        "points": [
          "An issue report needs a concise impact statement, reproducible steps, expected behavior, and observed behavior. Include the relevant browser, assistive technology, route, state, and input method.",
          "For example, report that closing after removal loses a useful focus destination. Explain the resulting navigation burden and the expected surviving control instead of merely listing an attribute.",
          "Record exactly which checks ran and which manual reviews remain unperformed. Reproduce and retest the repair, then involve users with disabilities for evidence beyond scripted assertions."
        ]
      }
    ],
    "terms": [
      {
        "term": "semantic locator",
        "meaning": "A query using computed roles, accessible names, or states rather than only markup selectors."
      },
      {
        "term": "accessibility tree",
        "meaning": "The browser representation of interface semantics exposed through accessibility APIs."
      },
      {
        "term": "axe",
        "meaning": "An automated accessibility rule engine that reports detected violations and review items."
      },
      {
        "term": "manual observation",
        "meaning": "A result actually experienced and recorded by a human tester."
      },
      {
        "term": "regression",
        "meaning": "Previously working behavior that breaks after a change."
      }
    ],
    "examples": [
      {
        "title": "Small: observe keyboard behavior and computed state",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Toggle test</title></head>\n<body><main>\n<h1>Preview settings</h1>\n<button type=\"button\" id=\"preview\" aria-pressed=\"false\">Preview</button>\n<p id=\"state\">Preview off.</p>\n<script>\nconst preview = document.querySelector(\"#preview\");\npreview.addEventListener(\"click\", () => {\n  const pressed = preview.getAttribute(\"aria-pressed\") !== \"true\";\n  preview.setAttribute(\"aria-pressed\", String(pressed));\n  document.querySelector(\"#state\").textContent = pressed ? \"Preview on.\" : \"Preview off.\";\n});\n</script>\n</main></body></html>",
        "walkthrough": [
          "1. Select standards mode for predictable browser rendering.",
          "2. Declare English so language-aware tools can interpret this page.",
          "3. Set the character encoding and a descriptive browser-tab title.",
          "4. Place the example inside the main content landmark.",
          "5. Identify the page under test.",
          "6. Expose a stable name and an initial toggle state.",
          "7. Show the same state in visible text.",
          "8. Start the toggle behavior.",
          "9. Find the native toggle button.",
          "10. Handle native keyboard and pointer activation.",
          "11. Compute the next state from the current value.",
          "12. Synchronize the exposed pressed state.",
          "13. Synchronize the visible result for independent assertions.",
          "14. Verified result: Initially: Preview settings, Preview, and Preview off.; Preview has pressed=false. Tab focuses Preview. Space changes to Preview on. and pressed=true. Enter changes back to Preview off. and pressed=false, with focus retained."
        ],
        "output": "Initially: Preview settings, Preview, and Preview off.; Preview has pressed=false. Tab focuses Preview. Space changes to Preview on. and pressed=true. Enter changes back to Preview off. and pressed=false, with focus retained."
      },
      {
        "title": "Practical: failed submission, successful state and local route",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Contact test</title></head>\n<body><main>\n<h1 id=\"heading\" tabindex=\"-1\">Contact preferences</h1>\n<form id=\"form\" novalidate>\n<label for=\"email\">Email address</label>\n<input id=\"email\" type=\"email\" required autocomplete=\"email\" aria-describedby=\"error\">\n<p id=\"error\"></p>\n<button type=\"submit\">Save preference</button>\n</form>\n<p id=\"status\" role=\"status\"></p>\n<button type=\"button\" id=\"route\">Open summary</button>\n<script>\nconst form = document.querySelector(\"#form\"), email = document.querySelector(\"#email\");\nconst error = document.querySelector(\"#error\"), status = document.querySelector(\"#status\");\nform.addEventListener(\"submit\", event => {\n  event.preventDefault(); status.textContent = \"\";\n  if (!email.validity.valid) {\n    email.setAttribute(\"aria-invalid\", \"true\"); error.textContent = \"Enter a valid email address.\";\n    email.focus(); return;\n  }\n  email.removeAttribute(\"aria-invalid\"); error.textContent = \"\"; status.textContent = \"Preference saved.\";\n});\ndocument.querySelector(\"#route\").addEventListener(\"click\", () => {\n  const heading = document.querySelector(\"#heading\");\n  document.title = \"Preference summary\"; heading.textContent = \"Preference summary\";\n  form.hidden = true; heading.focus();\n});\n</script>\n</main></body></html>",
        "walkthrough": [
          "1. Select standards mode for predictable browser rendering.",
          "2. Declare English so language-aware tools can interpret this page.",
          "3. Set the character encoding and a descriptive browser-tab title.",
          "4. Place the example inside the main content landmark.",
          "5. Provide a focusable heading for the later route transition.",
          "6. Use explicit demonstration validation so error states are deterministic.",
          "7. Give the email field a visible associated name.",
          "8. Use native email semantics and associate persistent error text.",
          "9. Create a stable error location before submission.",
          "10. Allow native form submission from the keyboard.",
          "11. Reserve a polite feedback region for success.",
          "12. Provide a local route simulation without a network request.",
          "13. Start validation and local navigation behavior.",
          "14. Find the form and its native validity API.",
          "15. Find the persistent error and success regions.",
          "16. Handle the submit event from the native control.",
          "17. Keep the fixture local and clear stale success feedback.",
          "18. Branch on native required and email constraints.",
          "19. Expose invalid state and a specific visible repair instruction.",
          "20. Focus the only invalid field and stop the save action.",
          "21. Clear stale errors and display successful completion.",
          "22. Start a minimal local route transition for testing title and focus.",
          "23. Find the stable destination heading.",
          "24. Update both the browser title and visible route heading.",
          "25. Hide the previous form and move focus to the new reading start.",
          "26. Verified result: Initially: Contact preferences, Email address, Save preference, and Open summary. Empty submission shows Enter a valid email address., marks Email address invalid, and focuses it. Saving reader@example.test clears the error and shows Preference saved. Open summary changes the title and heading to Preference summary, hides the form, and focuses the heading."
        ],
        "output": "Initially: Contact preferences, Email address, Save preference, and Open summary. Empty submission shows Enter a valid email address., marks Email address invalid, and focuses it. Saving reader@example.test clears the error and shows Preference saved. Open summary changes the title and heading to Preference summary, hides the form, and focuses the heading."
      }
    ],
    "keyPoints": [
      "Test behavior, semantics, and usability separately.",
      "Use real keyboard actions for native behavior.",
      "Cover errors, asynchronous states, routes, and modal closure.",
      "Treat automated scans as one layer of evidence.",
      "Record manual observations only when performed."
    ],
    "commonMistakes": [
      "Asserting role attributes alone misses computed names and actual behavior.",
      "Scanning only the first page misses dynamic errors and focus failures.",
      "Claiming screen-reader speech from DOM text fabricates evidence.",
      "Calling a clean axe result conformance overstates what automation proves."
    ],
    "links": [
      {
        "title": "WAI: Evaluating Web Accessibility Overview",
        "url": "https://www.w3.org/WAI/test-evaluate/",
        "kind": "article",
        "language": "English",
        "why": "Introduces layered evaluation, tools, reporting, and involvement of people with disabilities."
      }
    ]
  }
];
