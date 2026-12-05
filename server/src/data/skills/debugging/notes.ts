// The Debugging topic notes (21 topics, in the order of data/roadmap.ts): 15 deep notes and 6 light notes; 40 syntax forms.
// Written with Codex, then checked: every example was run twice and printed exactly the text of its note, every syntax form was parsed and every link was opened.
// A correction is made here, in the data, with no change to the code.

import type { TopicNotes } from "../../content/types";

export const DEBUGGING_NOTES: TopicNotes[] = [
    {
      "topicId": "dbg-method",
      "summary": "Debugging means finding why code behaves differently from what you expected. A repeatable method turns guesses into checks.",
      "explanation": [
        {
          "heading": "Start with something repeatable",
          "points": [
            "Debugging is like finding a leaking pipe: the wet floor shows the problem, but the leak may be elsewhere. Trace backward carefully.",
            "Reproduce means make the same failure happen again. Write the exact actions, input, expected result, actual result, and environment, meaning runtime and settings.",
            "Read the complete error before editing anything. Ask what changed since the last working version, including input, installed dependencies, settings, and code."
          ]
        },
        {
          "heading": "Shrink the search",
          "points": [
            "Isolate means shrink the failing case until only the necessary pieces remain. Remove unrelated steps, replace outside data, and test one function alone.",
            "Keep a working comparison beside the failing case. A difference between those cases often suggests a better next check than another broad rewrite.",
            "A hypothesis is a possible explanation you can test. Write what you expected, what happened, and which observation would support that explanation."
          ]
        },
        {
          "heading": "Test one explanation",
          "points": [
            "A log is a printed observation. A breakpoint pauses running code; an assertion checks whether a condition holds, helping test your hypothesis directly.",
            "Change one thing at a time and record each attempt. Otherwise, a passing result cannot tell you which change actually mattered.",
            "Explain the steps aloud to a rubber duck or friend. Saying why each value should exist often reveals an assumption you skipped silently."
          ]
        },
        {
          "heading": "Fix and verify",
          "points": [
            "Repair the cause rather than hide the visible failure. Like repairing the pipe, converting input correctly beats replacing an incorrect total with a constant.",
            "Repeat the original actions after the fix. Check nearby inputs too, because a narrow fix can accidentally break behavior that previously worked.",
            "Add a regression test, a saved check for the old failure. The examples compare broken and corrected calculations using fixed input and explicit expectations."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Add a log when one value can settle your question. Use a breakpoint when you need several nearby values or the calling path.",
            "Use bisect, which searches saved versions by halving the range, when a repeatable failure started between known working and failing versions.",
            "Take a break when repeated guesses produce no evidence. Ask for help when you cannot choose a useful next check after shrinking the case.",
            "An interview rule: choose the cheapest check that separates explanations. A good question includes a small failing case, expected behavior, actual behavior, and attempts."
          ]
        }
      ],
      "terms": [
        {
          "term": "reproduce",
          "meaning": "Make the same failure happen again using recorded steps and input."
        },
        {
          "term": "isolate",
          "meaning": "Reduce a failure to the smallest useful case."
        },
        {
          "term": "hypothesis",
          "meaning": "A possible explanation that an observation can support or reject."
        },
        {
          "term": "breakpoint",
          "meaning": "A chosen place where a debugger pauses running code."
        },
        {
          "term": "assertion",
          "meaning": "A check that reports when an expected condition is false."
        },
        {
          "term": "regression test",
          "meaning": "A saved check that catches an old failure if it returns."
        }
      ],
      "examples": [
        {
          "title": "Find the input mismatch",
          "language": "javascript",
          "environment": "node",
          "code": "const input = \"4\";\nconst expected = 5;\nconst broken = input + 1;\nconsole.log(\"before:\", broken, \"expected:\", expected);\nconst fixed = Number(input) + 1;\nconsole.log(\"after:\", fixed, \"passes:\", fixed === expected);",
          "walkthrough": [
            "Step 1: Keep the failing input as text so the problem repeats.",
            "Step 2: State the intended numeric result before changing code.",
            "Step 3: Reproduce the error because addition joins text here.",
            "Step 4: Compare the symptom with the intended result.",
            "Step 5: Convert the input before adding to repair the cause.",
            "Step 6: Verify the corrected result with an explicit comparison.",
            "Step 7: The output is exactly \"before: 41 expected: 5\\nafter: 5 passes: true\"."
          ],
          "output": "before: 41 expected: 5\nafter: 5 passes: true"
        },
        {
          "title": "Isolate a cart total",
          "language": "javascript",
          "environment": "node",
          "code": "const rows = [{ price: \"12\", quantity: 2 }, { price: \"3\", quantity: 1 }];\nconst brokenTotal = items => items.reduce((sum, row) => sum + row.price, 0);\nconst fixedTotal = items => items.reduce((sum, row) => sum + Number(row.price) * row.quantity, 0);\nconsole.log(\"before:\", brokenTotal(rows));\nconsole.log(\"after:\", fixedTotal(rows));\nconst cases = [[rows, 27], [[], 0], [[{ price: \"5\", quantity: 0 }], 0]];\nfor (const [input, expected] of cases) {\n  console.log(\"passes:\", fixedTotal(input) === expected);\n}",
          "walkthrough": [
            "Step 1: Use fixed cart data with text prices to reproduce the mismatch.",
            "Step 2: Isolate the faulty calculation, which joins prices and ignores quantities.",
            "Step 3: Convert each price and multiply by quantity before adding.",
            "Step 4: Show the old result for the original failing input.",
            "Step 5: Repeat that input with the corrected calculation.",
            "Step 6: Save the original case and two nearby edge cases.",
            "Step 7: Visit each saved case to check the repair beyond one input.",
            "Step 8: Print whether each result matches its expectation.",
            "Step 9: The output is exactly \"before: 0123\\nafter: 27\\npasses: true\\npasses: true\\npasses: true\"."
          ],
          "output": "before: 0123\nafter: 27\npasses: true\npasses: true\npasses: true"
        }
      ],
      "keyPoints": [
        "Read the error before editing code.",
        "Record exact steps, input, environment, and expectations.",
        "Shrink the case and test one explanation at a time.",
        "Repair the cause and repeat the original steps.",
        "Save a test for the old failure."
      ],
      "commonMistakes": [
        "Changing several things together makes the cause of improvement unclear.",
        "Hiding the symptom can leave the broken calculation untouched.",
        "Asking for help without a reproducible case forces others to guess."
      ],
      "links": [
        {
          "title": "Debug JavaScript",
          "url": "https://developer.chrome.com/docs/devtools/javascript",
          "kind": "article",
          "language": "English",
          "why": "A written walkthrough connects reproduction, inspection, and a verified fix."
        }
      ]
    },
    {
      "topicId": "dbg-errors",
      "summary": "An error message describes a failure, while its stack shows the calling path. Read both to choose where to investigate.",
      "syntax": [
        {
          "title": "Create an error while preserving its cause",
          "language": "javascript",
          "code": "const original = new TypeError(\"Missing item\");\nconst failure = new Error(\"Checkout failed\", { cause: original });",
          "parts": [
            {
              "part": "new TypeError(\"Missing item\")",
              "meaning": "Create an error describing an invalid operation."
            },
            {
              "part": "{ cause: original }",
              "meaning": "Keep the original error available on the new error."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Read the label first",
          "points": [
            "An error object carries a name describing its kind, a message describing the failure, and usually a stack describing the calling path.",
            "Think of the message as a broken parcel label and the stack as its delivery route. Read the label before following the route.",
            "Copy the first error line when searching, alongside the relevant library name. Remove private values and compare the explanation with your actual input."
          ]
        },
        {
          "heading": "Follow the calling path",
          "points": [
            "A stack trace lists calls active when an error was created, newest first in ordinary synchronous traces. Each listed call is a frame.",
            "A typical frame looks like at functionName (file:line:column). The first frame usually marks creation; the first frame in your code usually deserves inspection.",
            "Frames containing node_modules or node:internal often show supporting calls rather than the cause. Keep them as context instead of deleting them immediately.",
            "Stacks are runtime features whose formatting can differ. Asynchronous work may show extra context or omit earlier calls, so avoid assuming a complete history."
          ]
        },
        {
          "heading": "Recognize common labels",
          "points": [
            "SyntaxError means text could not be parsed as valid code. A source syntax mistake prevents that code running; parsing JSON can fail during execution.",
            "ReferenceError commonly means a name is unavailable. TypeError means an operation received an unsuitable value, such as reading a property from undefined.",
            "For Cannot read properties of undefined (reading 'name'), inspect the expression before .name. The message identifies the requested property, not the missing object.",
            "RangeError means a value falls outside an allowed range, such as an invalid array length. A custom error is a type you define yourself."
          ]
        },
        {
          "heading": "Keep the original evidence",
          "points": [
            "The cause property links a new error to its original error. Add useful context without replacing the evidence needed to understand the underlying failure.",
            "In the examples, a fixed stack is the parcel route. Its first useful project frame guides inspection without depending on changing machine paths.",
            "When wrapping an error, inspect both messages. A broad outer message may explain the failed task while the cause explains the specific broken input."
          ]
        },
        {
          "heading": "Recognize browser and promise reports",
          "points": [
            "A browser may prefix an uncaught error with Uncaught and provide a clickable file location. Open that location before changing unrelated code.",
            "An unhandled rejection means a Promise failed without a rejection handler in time. Await it inside appropriate error handling or attach a rejection handler.",
            "A minified stack comes from compressed generated code. The later source map topic explains how location mappings reconnect it to your original source."
          ]
        }
      ],
      "terms": [
        {
          "term": "stack trace",
          "meaning": "A runtime report of the calling path associated with an error."
        },
        {
          "term": "frame",
          "meaning": "One call entry in a stack trace."
        },
        {
          "term": "SyntaxError",
          "meaning": "An error indicating text could not be parsed as valid syntax."
        },
        {
          "term": "ReferenceError",
          "meaning": "An error commonly indicating an unavailable variable name."
        },
        {
          "term": "TypeError",
          "meaning": "An error indicating an operation cannot use the supplied value."
        },
        {
          "term": "cause",
          "meaning": "A property preserving the original reason for a newer error."
        }
      ],
      "examples": [
        {
          "title": "Read a fixed stack",
          "language": "javascript",
          "environment": "node",
          "code": "const stack = \"TypeError: Missing item\\n    at total (cart.mjs:8:3)\\n    at checkout (screen.mjs:15:2)\";\nconst [message, firstFrame] = stack.split(\"\\n\");\nconsole.log(message);\nconsole.log(firstFrame.trim());",
          "walkthrough": [
            "Step 1: Keep a fixed stack so paths and printed locations stay predictable.",
            "Step 2: Separate the label from the newest listed call.",
            "Step 3: Print the kind and message before inspecting a location.",
            "Step 4: Print the first frame without leading indentation.",
            "Step 5: The output is exactly \"TypeError: Missing item\\nat total (cart.mjs:8:3)\"."
          ],
          "output": "TypeError: Missing item\nat total (cart.mjs:8:3)"
        },
        {
          "title": "Keep the cause and find your frame",
          "language": "javascript",
          "environment": "node",
          "code": "const root = new TypeError(\"Missing item\");\nconst wrapped = new Error(\"Checkout failed\", { cause: root });\nconsole.log(wrapped.message);\nconsole.log(wrapped.cause.name + \": \" + wrapped.cause.message);\n// Supports fixed one-line frames; does not parse every runtime stack format.\nfunction firstProjectFrame(stack) {\n  return stack.split(\"\\n\").find(line => line.trim().startsWith(\"at \") && !line.includes(\"node_modules/\") && !line.includes(\"node:internal\"))?.trim();\n}\nconst stack = \"TypeError: Missing item\\n    at check (node_modules/tool/index.mjs:2:1)\\n    at checkout (src/cart.mjs:9:4)\";\nconsole.log(firstProjectFrame(stack));",
          "walkthrough": [
            "Step 1: Create the specific underlying failure.",
            "Step 2: Add task context while preserving the original failure.",
            "Step 3: Print the task that failed.",
            "Step 4: Print the original kind and message to keep useful evidence.",
            "Step 5: Limit the helper to the supplied simple stack format.",
            "Step 6: Define a helper that searches a fixed stack for project code.",
            "Step 7: Skip known supporting paths and return the first remaining frame.",
            "Step 8: Supply a fixed stack with a library call followed by project code.",
            "Step 9: Print the project location that provides a useful starting point.",
            "Step 10: The output is exactly \"Checkout failed\\nTypeError: Missing item\\nat checkout (src/cart.mjs:9:4)\"."
          ],
          "output": "Checkout failed\nTypeError: Missing item\nat checkout (src/cart.mjs:9:4)"
        }
      ],
      "keyPoints": [
        "Read the name and message before the frames.",
        "Inspect the first useful frame in your code.",
        "A stack usually starts where the error was created.",
        "Keep supporting frames as context.",
        "Preserve the original error with cause."
      ],
      "commonMistakes": [
        "Treating every SyntaxError as a startup failure ignores errors from parsing data during execution.",
        "Assuming the final frame caused the failure reverses the usual reading order.",
        "Replacing an error message without preserving its cause discards evidence."
      ],
      "links": [
        {
          "title": "Errors | Node.js Documentation",
          "url": "https://nodejs.org/api/errors.html",
          "kind": "article",
          "language": "English",
          "why": "Explains error types, stack frames, and cause with concrete examples."
        }
      ]
    },
    {
      "topicId": "dbg-console",
      "summary": "Console methods expose values and the path code takes. Choose a method that answers a specific debugging question.",
      "syntax": [
        {
          "title": "Label values and use a format string",
          "language": "javascript",
          "code": "const value = 7;\nconsole.log(\"value:\", value);\nconsole.log(\"count=%d\", value);",
          "parts": [
            {
              "part": "\"value:\"",
              "meaning": "Label the value so the output has context."
            },
            {
              "part": "\"count=%d\"",
              "meaning": "Substitute the numeric argument into the format string."
            }
          ]
        },
        {
          "title": "Group and inspect related values",
          "language": "javascript",
          "code": "console.group(\"cart\");\nconsole.table([{ quantity: 2 }]);\nconsole.dir({ item: { quantity: 2 } }, { depth: 1 });\nconsole.groupEnd();",
          "parts": [
            {
              "part": "console.group(\"cart\")",
              "meaning": "Start a labeled group of related output."
            },
            {
              "part": "{ depth: 1 }",
              "meaning": "Limit how far nested objects are inspected."
            },
            {
              "part": "console.groupEnd()",
              "meaning": "Return to the surrounding output indentation."
            }
          ]
        },
        {
          "title": "Measure a labeled operation",
          "language": "javascript",
          "code": "console.time(\"work\");\nconst result = 2 + 3;\nconsole.timeEnd(\"work\");",
          "parts": [
            {
              "part": "\"work\"",
              "meaning": "Use the same label to identify the timer at both ends."
            },
            {
              "part": "console.timeEnd(\"work\")",
              "meaning": "End the timer and print elapsed time, which varies between runs."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Give each observation a label",
          "points": [
            "Treat logs like labels on storage boxes: a value without a name is hard to find later. Print one observation that tests your hypothesis.",
            "In Node, console.log writes to standard output, the normal output stream. console.error and console.warn write to standard error, the separate diagnostic stream.",
            "Write console.log({ user }) or console.log('user:', user) when using fake user data. Labels make repeated output easier to connect with its source."
          ]
        },
        {
          "heading": "Choose readable formatting",
          "points": [
            "A format specifier is a placeholder inside a message. In Node, %s formats a string, %d a number, and %i an integer.",
            "Use %j for JSON, %o for detailed object inspection, and %O for ordinary object inspection. Write %% for a percent sign within a substitution format.",
            "JSON means structured text for storing data. console.table(rows) presents an array of objects as rows and columns, making differences easier to spot.",
            "console.dir(object, { depth }) controls nested object inspection. console.group opens an indented group; console.groupEnd closes it, keeping related observations together."
          ]
        },
        {
          "heading": "Check conditions and call paths",
          "points": [
            "console.assert(condition, message) prints a failure message only for a false condition. In Node it does not throw, so execution continues afterward.",
            "console.count(label) increments and prints that label's counter. console.countReset(label) resets it, helping distinguish repeated calls from repeated values.",
            "console.trace prints the current stack without requiring an error. Use it when the value seems valid but you need to identify its caller."
          ]
        },
        {
          "heading": "Understand time and object changes",
          "points": [
            "console.time(label) starts a timer and console.timeEnd(label) ends it and prints elapsed time. Match labels; never expect identical durations across runs.",
            "For ordinary data objects, Node formats values during the console call. Browser consoles can retain object references that you expand after later changes.",
            "Expanding a browser object may therefore show newer property values. The mutation example prints primitive values immediately, keeping each labeled observation unambiguous."
          ]
        },
        {
          "heading": "Leave useful evidence",
          "points": [
            "The examples use labeled output like the storage boxes. The second groups one fake order and checks a condition without exposing real personal details.",
            "Mixed output streams may appear in surprising order when collected separately. Keep a deterministic sequence when comparing a saved output with an expectation.",
            "Remove temporary debug logs before committing code. Never print secrets, tokens, or personal data; deliberate operational logs need safe fields and a clear purpose.",
            "Large logs can hide the one useful difference. Prefer the smallest relevant field and remove a logging attempt once its question has been answered."
          ]
        }
      ],
      "terms": [
        {
          "term": "standard output",
          "meaning": "The normal stream used for program output."
        },
        {
          "term": "standard error",
          "meaning": "A separate stream used for diagnostic messages."
        },
        {
          "term": "format specifier",
          "meaning": "A placeholder replaced by a formatted value in a message."
        },
        {
          "term": "JSON",
          "meaning": "A text format representing structured data such as objects and arrays."
        },
        {
          "term": "depth",
          "meaning": "How many levels of nested object inspection are shown."
        },
        {
          "term": "timer",
          "meaning": "A labeled measurement of elapsed time between two calls."
        }
      ],
      "examples": [
        {
          "title": "Label before and after mutation",
          "language": "javascript",
          "environment": "node",
          "code": "const item = { quantity: 1 };\nconsole.log(\"before quantity:\", item.quantity);\nitem.quantity = 3;\nconsole.log(\"after quantity:\", item.quantity);\nconsole.log(\"quantity=%i; checked=%s; progress=100%%\", item.quantity, \"yes\");",
          "walkthrough": [
            "Step 1: Create a small ordinary object with a known starting value.",
            "Step 2: Print a primitive value now so later mutation cannot change this observation.",
            "Step 3: Change the object after the first observation.",
            "Step 4: Print the changed value with a distinct label.",
            "Step 5: Use integer, string, and percent formatting in one deterministic message.",
            "Step 6: The output is exactly \"before quantity: 1\\nafter quantity: 3\\nquantity=3; checked=yes; progress=100%\"."
          ],
          "output": "before quantity: 1\nafter quantity: 3\nquantity=3; checked=yes; progress=100%"
        },
        {
          "title": "Group one fake order",
          "language": "javascript",
          "environment": "node",
          "code": "const order = { id: \"FAKE-ORDER\", quantity: 2 };\nconsole.group(\"order\");\nconsole.log(\"id:\", order.id);\nconsole.log(\"quantity=%d\", order.quantity);\nconsole.assert(order.quantity > 0, \"quantity must be positive\");\nconsole.groupEnd();\nconsole.log(\"valid:\", order.quantity > 0);",
          "walkthrough": [
            "Step 1: Use an obviously fake identifier with a fixed quantity.",
            "Step 2: Open a labeled group so related observations stay together.",
            "Step 3: Print the fake identifier inside the group.",
            "Step 4: Format the quantity as a number inside the same group.",
            "Step 5: Check a true condition, which prints nothing and lets execution continue.",
            "Step 6: End the indentation before printing the final status.",
            "Step 7: Print the successful check explicitly with normal indentation.",
            "Step 8: The output is exactly \"order\\n  id: FAKE-ORDER\\n  quantity=2\\nvalid: true\"."
          ],
          "output": "order\n  id: FAKE-ORDER\n  quantity=2\nvalid: true"
        }
      ],
      "keyPoints": [
        "Label each value and test a clear hypothesis.",
        "log uses standard output; error and warn use standard error.",
        "A false console.assert reports without throwing in Node.",
        "Browser object expansion can show later mutations.",
        "Timer output varies between runs.",
        "Remove temporary logs and keep sensitive values out."
      ],
      "commonMistakes": [
        "Logging an unlabeled value makes repeated lines hard to identify.",
        "Expecting a browser object view to be an immutable snapshot can mislead an investigation.",
        "Assuming console.assert stops Node execution confuses reporting with throwing."
      ],
      "links": [
        {
          "title": "Console API reference",
          "url": "https://developer.chrome.com/docs/devtools/console/api",
          "kind": "article",
          "language": "English",
          "why": "Gives short descriptions and examples of the console methods."
        }
      ]
    },
    {
      "topicId": "dbg-sources",
      "summary": "The Sources panel lets you pause code and inspect values while the failure happens. Stepping helps you follow the path between observations.",
      "syntax": [
        {
          "title": "Pause with a debugger statement",
          "language": "javascript",
          "code": "const quantity = 2;\ndebugger;\nconst total = quantity * 5;",
          "parts": [
            {
              "part": "debugger;",
              "meaning": "Ask an attached debugger to pause at this statement."
            },
            {
              "part": "quantity * 5",
              "meaning": "Calculate after execution resumes."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Open the code",
          "points": [
            "Pausing code is like stopping a recipe before adding an ingredient. You can inspect what is ready before the next step changes it.",
            "On Windows or Linux, press F12 to open DevTools and select Sources. Press Ctrl+P, type a file name, and open the matching file.",
            "Click an executable line number to set a breakpoint, or add a debugger statement. Execution pauses before that statement runs when debugging is active."
          ]
        },
        {
          "heading": "Inspect a paused moment",
          "points": [
            "The Scope pane shows available variables. Local variables belong to the current function; closure variables come from surrounding functions kept available to it.",
            "Hover over a variable to inspect its value. The Call Stack pane shows active callers; select a frame to inspect that call's available values.",
            "In the Watch pane, click Add Expression and enter an expression. Watch values refresh when execution pauses and while you step through code.",
            "Keep watched expressions free of changes to program state. Calling a function from Watch can run real code and affect what you are investigating."
          ]
        },
        {
          "heading": "Choose the next movement",
          "points": [
            "Press F8 to resume until the next pause. Press F10 to step over a call, running it without entering its function body.",
            "Press F11 to step into a call and inspect its body. Press Shift+F11 to step out, continuing until the current function returns.",
            "Compare values before and after the suspicious operation. Like the recipe check, the examples inspect ingredients before adding them and reveal text joining."
          ]
        },
        {
          "heading": "Pause only where useful",
          "points": [
            "A conditional breakpoint pauses only when its expression is true. Right-click a line number, choose Add conditional breakpoint, enter the condition, and press Enter.",
            "A logpoint prints without pausing or editing source. Right-click a line number, choose Add logpoint, enter a message expression, and press Enter.",
            "Enable Pause on uncaught exceptions to stop where unhandled errors arise. Also enable Pause on caught exceptions when a handler hides useful failure details.",
            "Expand Event Listener Breakpoints and select an event to pause in its listener. Under XHR/fetch Breakpoints, click Add breakpoint, enter matching URL text, and press Enter."
          ]
        },
        {
          "heading": "Reduce distracting stops",
          "points": [
            "XHR/fetch breakpoints pause where a matching request is sent. They locate the sending code; they do not diagnose every server failure automatically.",
            "Blackboxing means skipping trusted library code while stepping. Current DevTools calls this the Ignore List; right-click a script and select Add script to ignore list.",
            "Do not ignore code merely because it is unfamiliar. The later editor debugger topic connects these same pausing and stepping ideas to editor controls."
          ]
        }
      ],
      "terms": [
        {
          "term": "Scope",
          "meaning": "The pane showing variables available to the selected paused call."
        },
        {
          "term": "closure",
          "meaning": "Access to surrounding function variables retained by a function."
        },
        {
          "term": "Watch",
          "meaning": "A pane that reevaluates chosen expressions during debugging pauses."
        },
        {
          "term": "conditional breakpoint",
          "meaning": "A breakpoint that pauses only when its expression is true."
        },
        {
          "term": "logpoint",
          "meaning": "A debugger location that prints a message without pausing."
        },
        {
          "term": "Ignore List",
          "meaning": "A debugger setting for skipping selected scripts while stepping."
        }
      ],
      "examples": [
        {
          "title": "Model a condition before an operation",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports one fixed condition check; does not pause or emulate a debugger.\nfunction shouldPause(quantity) {\n  return quantity < 0;\n}\nconst quantity = -1;\nconsole.log(\"pause before calculation:\", shouldPause(quantity));\nconsole.log(\"quantity:\", quantity);",
          "walkthrough": [
            "Step 1: State that this helper models a decision rather than a real browser pause.",
            "Step 2: Define the fixed condition used to select an interesting value.",
            "Step 3: Select negative quantities as the suspicious case.",
            "Step 4: Supply a fixed invalid quantity.",
            "Step 5: Show that the condition would select this input before calculation.",
            "Step 6: Print the value that would be inspected while paused.",
            "Step 7: The output is exactly \"pause before calculation: true\\nquantity: -1\"."
          ],
          "output": "pause before calculation: true\nquantity: -1"
        },
        {
          "title": "Compare watched values around a fix",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports explicit snapshots of fixed locals; does not model scopes or execution controls.\nfunction inspect(left, right) {\n  return { leftType: typeof left, rightType: typeof right, result: left + right };\n}\nconst input = { left: \"4\", right: \"2\" };\nconst before = inspect(input.left, input.right);\nconsole.log(\"before:\", before.leftType, before.rightType, before.result);\nconst after = inspect(Number(input.left), Number(input.right));\nconsole.log(\"after:\", after.leftType, after.rightType, after.result);\nconsole.log(\"expected result:\", after.result === 6);",
          "walkthrough": [
            "Step 1: Limit the helper to simple observations supplied by this example.",
            "Step 2: Accept the local values that a debugger could inspect.",
            "Step 3: Calculate types and the same addition expression for each observation.",
            "Step 4: Use text inputs that would cause unexpected joining.",
            "Step 5: Observe the original values before correcting their types.",
            "Step 6: Expose two text operands and their joined result.",
            "Step 7: Observe numeric operands after converting at the input boundary.",
            "Step 8: Show that the same expression now adds numbers.",
            "Step 9: Verify the expected calculation with a fixed comparison.",
            "Step 10: The output is exactly \"before: string string 42\\nafter: number number 6\\nexpected result: true\"."
          ],
          "output": "before: string string 42\nafter: number number 6\nexpected result: true"
        }
      ],
      "keyPoints": [
        "Pause before the suspicious operation and inspect inputs.",
        "Scope shows variables; Call Stack shows callers.",
        "F8 resumes; F10 steps over; F11 steps into; Shift+F11 steps out.",
        "Conditional breakpoints select interesting inputs.",
        "Logpoints print without editing source.",
        "Ignore trusted code only when evidence supports skipping it."
      ],
      "commonMistakes": [
        "Stepping into every library call can bury the useful transition.",
        "A Watch expression with side effects can change the state under investigation.",
        "Confusing step over with skipping execution hides what actually ran."
      ],
      "links": [
        {
          "title": "JavaScript debugging reference",
          "url": "https://developer.chrome.com/docs/devtools/javascript/reference",
          "kind": "article",
          "language": "English",
          "why": "Explains paused values, stepping controls, callers, and watched expressions."
        }
      ]
    },
    {
      "topicId": "dbg-network",
      "summary": "The Network panel records requests and responses so you can find where communication fails. Inspect the actual exchange before changing request code.",
      "syntax": [
        {
          "title": "Example request and response header text",
          "language": "javascript",
          "code": "const requestHeader = \"Content-Type: application/json\";\nconst responseHeader = \"Content-Type: application/json\";",
          "parts": [
            {
              "part": "Content-Type",
              "meaning": "Name the header describing the format of a message body."
            },
            {
              "part": "application/json",
              "meaning": "Identify the body as JSON data."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Find the exchange",
          "points": [
            "Think of a request as an outgoing parcel and its response as the reply. A row records an exchange, not a JavaScript function.",
            "Open DevTools, select Network, and repeat the failing action. Click Fetch/XHR to filter script requests, then select the row matching your action.",
            "A status code describes the HTTP result: 2xx means success, 3xx means redirection, including 304 for reusing a cached representation after validation.",
            "4xx indicates a client error response; 5xx indicates a server error response. Those groups describe the response category, not proof of root cause."
          ]
        },
        {
          "heading": "Read what went out and returned",
          "points": [
            "Headers are named metadata fields. Select Headers to inspect request and response headers, including Content-Type, cookies, and Authorization when present.",
            "Content-Type describes body format; Authorization carries credentials, and cookies carry stored site values. Inspect fake data only, and keep real credentials private.",
            "Payload shows submitted data. Preview presents a structured view of supported responses; Response shows response content, helping detect unexpected text instead of JSON."
          ]
        },
        {
          "heading": "Read timing without guessing",
          "points": [
            "Select Timing to inspect stages. Queueing means waiting before connection work; Stalled means another wait after connection work begins, sometimes for similar browser reasons.",
            "DNS Lookup finds a network address from a host name. Initial connection establishes the connection, including TLS setup that protects communication when used.",
            "Waiting (TTFB) means time to first byte. It includes server preparation and network travel, so it does not measure server processing alone.",
            "Content Download covers receiving the body. Pending means the exchange has not finished; it may await connection, server response, or an ongoing body."
          ]
        },
        {
          "heading": "Check browser conditions",
          "points": [
            "A blocked or failed exchange may have no HTTP status. Inspect Console for network errors or CORS, the rules controlling cross-origin response access.",
            "A CORS failure can hide a response from JavaScript even when the server replied. Do not assume every such failure lacks a status.",
            "Choose Slow 4G in the Throttling menu to emulate a slower connection. Check Disable cache to bypass browser cache while DevTools remains open."
          ]
        },
        {
          "heading": "Keep evidence and repeat carefully",
          "points": [
            "Check Preserve log to keep rows across page loads. Like parcel records, the fixed examples compare outcomes without sending any real request.",
            "Right-click a row and select Copy, then Copy as cURL, a command-line request tool. Review sensitive fields before using the command.",
            "Click Export HAR (sanitized) to save a JSON request record. HAR means HTTP Archive; inspect even sanitized exports for private URLs and body data."
          ]
        }
      ],
      "terms": [
        {
          "term": "status code",
          "meaning": "An HTTP response number describing the result category."
        },
        {
          "term": "header",
          "meaning": "A named metadata field in a request or response."
        },
        {
          "term": "payload",
          "meaning": "Data submitted with a request."
        },
        {
          "term": "TTFB",
          "meaning": "Time spent waiting for the first response byte, including network travel and server preparation."
        },
        {
          "term": "CORS",
          "meaning": "Browser rules controlling whether code can access responses from another origin."
        },
        {
          "term": "HAR",
          "meaning": "A JSON archive describing recorded network exchanges."
        }
      ],
      "examples": [
        {
          "title": "Classify fixed response codes",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports final HTTP status groups; does not model transport or CORS failures.\nfunction classify(status) {\n  return { 2: \"success\", 3: \"redirection\", 4: \"client error\", 5: \"server error\" }[Math.floor(status / 100)];\n}\nconsole.log(\"204:\", classify(204));\nconsole.log(\"404:\", classify(404));",
          "walkthrough": [
            "Step 1: Limit the helper to already recorded final HTTP statuses.",
            "Step 2: Accept a numeric response status.",
            "Step 3: Map the status category to a plain label.",
            "Step 4: Show the successful response category using fixed data.",
            "Step 5: Show the client error category without making a request.",
            "Step 6: The output is exactly \"204: success\\n404: client error\"."
          ],
          "output": "204: success\n404: client error"
        },
        {
          "title": "Inspect a fixed HAR-like record",
          "language": "javascript",
          "environment": "node",
          "code": "const record = {\n  request: { method: \"POST\", url: \"https://example.invalid/cart\", postData: { mimeType: \"application/json\", text: '{\"quantity\":-1}' } },\n  response: { status: 400, content: { mimeType: \"application/json\", text: '{\"error\":\"quantity must be positive\"}' } },\n  timings: { wait: 80, receive: 5 }\n};\n// Reads only these supplied fields; does not model a browser or full HAR timing.\nfunction inspect(entry) {\n  const payload = JSON.parse(entry.request.postData.text);\n  const body = JSON.parse(entry.response.content.text);\n  return { quantity: payload.quantity, error: body.error };\n}\nconst details = inspect(record);\nconsole.log(\"status:\", record.response.status);\nconsole.log(\"sent quantity:\", details.quantity);\nconsole.log(\"response:\", details.error);\nconsole.log(\"fixed wait:\", record.timings.wait, \"fixed receive:\", record.timings.receive);",
          "walkthrough": [
            "Step 1: Start a small fixed record shaped like selected HAR fields.",
            "Step 2: Describe an unsent request with a deliberately invalid example host.",
            "Step 3: Store the fixed response category and diagnostic body.",
            "Step 4: Store illustrative fixed durations rather than measure real time.",
            "Step 5: Limit the helper to inspecting this small fixed record.",
            "Step 6: Define a reader for the supplied fields.",
            "Step 7: Read the submitted quantity from the stored JSON text.",
            "Step 8: Read the returned diagnostic from stored JSON text.",
            "Step 9: Return the two facts needed to compare submission and response.",
            "Step 10: Inspect the fixed exchange without performing network work.",
            "Step 11: Print the recorded response status.",
            "Step 12: Show the submitted value that explains the rejection.",
            "Step 13: Show the matching response explanation.",
            "Step 14: Print the fixed illustrative timing fields without claiming server-only duration.",
            "Step 15: The output is exactly \"status: 400\\nsent quantity: -1\\nresponse: quantity must be positive\\nfixed wait: 80 fixed receive: 5\"."
          ],
          "output": "status: 400\nsent quantity: -1\nresponse: quantity must be positive\nfixed wait: 80 fixed receive: 5"
        }
      ],
      "keyPoints": [
        "Match the failing action to the correct request row.",
        "Compare headers, submitted payload, and response content.",
        "Status groups describe responses, not the entire cause.",
        "TTFB includes network travel as well as server preparation.",
        "Pending does not identify a single waiting stage.",
        "Review copied commands and exports for private data."
      ],
      "commonMistakes": [
        "Calling all waiting time server time ignores network delay.",
        "Assuming every CORS failure has no status overlooks responses hidden from JavaScript.",
        "Sharing a sanitized HAR without reviewing bodies can still expose private data."
      ],
      "links": [
        {
          "title": "Inspect network activity",
          "url": "https://developer.chrome.com/docs/devtools/network",
          "kind": "article",
          "language": "English",
          "why": "A written beginner walkthrough shows how to find and inspect requests."
        }
      ]
    },
    {
      "topicId": "dbg-elements",
      "summary": "Use the Elements panel to inspect the page as it is now. Test small changes to find why something looks wrong.",
      "syntax": [
        {
          "title": "A CSS declaration written as a JavaScript string",
          "language": "javascript",
          "code": "const rule = \".card { width: 200px; padding: 12px; box-sizing: border-box; }\";\nconst stateRule = \".card:hover { opacity: 1; }\";",
          "parts": [
            {
              "part": ".card",
              "meaning": "This selector matches elements whose class includes card."
            },
            {
              "part": "width: 200px",
              "meaning": "This sets the declared width."
            },
            {
              "part": "box-sizing: border-box",
              "meaning": "The declared width includes padding and border."
            },
            {
              "part": ":hover",
              "meaning": "This matches the element while the pointer hovers over it."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Look at the current page",
          "points": [
            "Think of a page as boxes inside boxes, like parcels on a shelf. The Elements panel lets you inspect each box.",
            "The DOM, or document object model, is the browser’s current tree of elements. Scripts can change it after HTML arrives.",
            "Right-click the wrong-looking element and choose Inspect. The selected entry shows the live DOM, which can differ from the original HTML source.",
            "Double-click its text to edit it, then press Enter. Treat this as a temporary experiment; save the real fix in your source."
          ]
        },
        {
          "heading": "Find the winning style",
          "points": [
            "CSS rules describe appearance. The Styles pane shows matching rules; overridden declarations have a line through them, so check the winner first.",
            "A declaration is a property and value, such as color: red. Toggle its checkbox or edit its value to test one change.",
            "The Computed pane shows resolved values, often called final values. Expand a property to trace the rule that supplied its value.",
            "The cascade chooses among competing declarations. For ordinary rules in one origin and layer, compare !important, specificity, then later source order."
          ]
        },
        {
          "heading": "Read the box measurements",
          "points": [
            "Specificity measures selector strength: IDs beat classes, which beat element types. Normal inline styles beat normal selector rules within this simplified comparison.",
            "Origins, cascade layers, animations, and transitions also affect precedence. An origin identifies where styles come from; a layer groups rules with ordered priority.",
            "The box model measures content, padding, border, and margin. Padding is inside the border; margin separates the box from nearby boxes.",
            "With content-box, padding and border add to width. With border-box, width includes them; margin remains outside, like space between our parcels."
          ]
        },
        {
          "heading": "Track missing elements",
          "points": [
            "Check display: none when a box disappears completely. Check visibility: hidden when it keeps its layout space but cannot be seen.",
            "Opacity: 0 makes content transparent while it may still receive pointer input. Also inspect zero width or height before changing colors.",
            "A parent with overflow: hidden can clip content outside its bounds. Inspect parents when the child’s own dimensions look correct.",
            "Another box can cover it. A stacking context groups painting order; z-index orders eligible boxes within that context, not across every context."
          ]
        },
        {
          "heading": "Inspect layout and meaning",
          "points": [
            "In Elements > Styles, click :hov and check :hover to hold that pointer state. Compare the matching rules before editing them.",
            "Click a flex or grid badge beside an element to toggle its overlay. These guides reveal layout lines and help locate spacing mistakes.",
            "Open the Accessibility pane for the selected element. Its name identifies it to assistive tools, and its role describes its purpose.",
            "The width example counts our parcel’s border and padding. Use Computed for the complete cascade result."
          ]
        }
      ],
      "terms": [
        {
          "term": "DOM",
          "meaning": "The browser’s current tree of page elements."
        },
        {
          "term": "cascade",
          "meaning": "The rules the browser uses to choose among competing style declarations."
        },
        {
          "term": "specificity",
          "meaning": "The strength assigned to a selector when competing rules reach that comparison."
        },
        {
          "term": "box model",
          "meaning": "The content, padding, border, and margin measurements around an element."
        },
        {
          "term": "stacking context",
          "meaning": "A group whose contents are painted together within its parent’s painting order."
        },
        {
          "term": "declaration",
          "meaning": "A CSS property paired with a value."
        }
      ],
      "examples": [
        {
          "title": "Count the box width",
          "language": "javascript",
          "environment": "node",
          "code": "// Models positive pixel widths only; excludes margins and layout constraints.\nfunction outerWidth(width, padding, border, sizing) {\n  return sizing === \"border-box\" ? width : width + 2 * padding + 2 * border;\n}\nconsole.log(outerWidth(200, 12, 2, \"content-box\"));\nconsole.log(outerWidth(200, 12, 2, \"border-box\"));",
          "walkthrough": [
            "Step 1: Read the limit: this helper counts simple widths without doing browser layout.",
            "Step 2: Define a helper that receives the declared width and both side measurements.",
            "Step 3: Include padding and borders only when they sit outside the declared content width.",
            "Step 4: Print the total width for a content box to reveal its extra space.",
            "Step 5: Print the total width when padding and borders are already included.",
            "Step 6: The output is \"228\\n200\"."
          ],
          "output": "228\n200"
        },
        {
          "title": "Compare ordinary style declarations",
          "language": "javascript",
          "environment": "node",
          "code": "// Models matching normal rules in one origin and layer; excludes inline styles and special cascade stages.\nconst rules = [\n  { value: \"gray\", score: [0, 0, 1] },\n  { value: \"blue\", score: [0, 1, 0] },\n  { value: \"green\", score: [0, 1, 0] }\n];\nfunction compare(a, b) {\n  for (let i = 0; i < a.score.length; i++) {\n    if (a.score[i] !== b.score[i]) return a.score[i] - b.score[i];\n  }\n  return 0;\n}\nconst winner = rules.reduce((best, rule) => compare(rule, best) >= 0 ? rule : best);\nconsole.log(winner.value);",
          "walkthrough": [
            "Step 1: Limit the comparison to matching normal rules with equal origin and layer.",
            "Step 2: Start the declarations in their source order so later ties can win.",
            "Step 3: Give a type selector its ID, class, and type counts.",
            "Step 4: Give a class selector more strength than the type selector.",
            "Step 5: Add a later class declaration with the same strength.",
            "Step 6: Define a comparison that respects the order of specificity columns.",
            "Step 7: Check IDs before classes and classes before element types.",
            "Step 8: Return the first difference because later columns cannot outweigh it.",
            "Step 9: Report equal specificity so source order can decide the tie.",
            "Step 10: Keep the stronger declaration, replacing it on a tie to preserve later source order.",
            "Step 11: Print the winning value to connect specificity with the Styles pane.",
            "Step 12: The output is \"green\"."
          ],
          "output": "green"
        }
      ],
      "keyPoints": [
        "Inspect the live DOM before assuming the HTML source is wrong.",
        "Use Styles to test and Computed to trace the winning value.",
        "Check the box model before adjusting widths.",
        "Inspect parents for clipping and stacking problems.",
        "Temporary panel edits still need a source change."
      ],
      "commonMistakes": [
        "Adding !important repeatedly can hide the actual competing rule.",
        "Raising z-index cannot escape a parent stacking context.",
        "Treating border-box width as including margin gives wrong measurements."
      ],
      "links": [
        {
          "title": "CSS features reference",
          "url": "https://developer.chrome.com/docs/devtools/css/reference",
          "kind": "article",
          "language": "English",
          "why": "Shows the actual panes and controls used to inspect styles."
        }
      ]
    },
    {
      "topicId": "dbg-application",
      "summary": "The Application panel shows what a website saves in your browser. Inspect saved values when an old state survives a reload.",
      "syntax": [
        {
          "title": "Browser storage calls, written as JavaScript text",
          "language": "javascript",
          "code": "const save = \"localStorage.setItem('settings', JSON.stringify({theme: 'dark'}))\";\nconst load = \"JSON.parse(localStorage.getItem('settings'))\";",
          "parts": [
            {
              "part": "localStorage.setItem",
              "meaning": "Stores a text value under a key."
            },
            {
              "part": "JSON.stringify",
              "meaning": "Turns an object into JSON text."
            },
            {
              "part": "localStorage.getItem",
              "meaning": "Returns saved text, or null when the key is missing."
            },
            {
              "part": "JSON.parse",
              "meaning": "Turns valid JSON text back into a value."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Look in the cupboards",
          "points": [
            "Browser storage is like a cupboard that keeps things after you leave. Open DevTools, click Application, then expand a storage list.",
            "Local storage and Session storage hold text pairs; IndexedDB holds structured records. Cookies hold small values; Cache storage holds saved request responses.",
            "Local storage needs JSON.stringify for objects and JSON.parse when reading them. A missing key gives null; the example models this cupboard.",
            "Under Cookies, choose the site to inspect attributes, which are rules attached to each cookie. HttpOnly entries remain visible here but document.cookie cannot read them."
          ]
        },
        {
          "heading": "Test a clean state",
          "points": [
            "Secure restricts sending cookies to secure connections, with a localhost exception. SameSite controls cross-site sending; Path limits matching paths; Expires sets expiry.",
            "Edit or delete a stored value to test a state. Under Storage, choose data types and click Clear site data for a first-visit test.",
            "A service worker handles requests in the background and can serve old code after deployment. Select Service workers to inspect registration and Status.",
            "Use Update on reload or Unregister while investigating. Manifest describes installation details; Storage shows usage and quota, the allowed storage space."
          ]
        }
      ],
      "terms": [
        {
          "term": "browser storage",
          "meaning": "Browser storage is data a website keeps in the browser."
        },
        {
          "term": "attributes",
          "meaning": "Attributes are rules attached to a cookie."
        },
        {
          "term": "service worker",
          "meaning": "A service worker is a background script that can handle website requests."
        },
        {
          "term": "quota",
          "meaning": "A quota is the allowed amount of storage."
        }
      ],
      "examples": [
        {
          "title": "Save text and read a missing key",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from \"node:assert/strict\";\nconst saved = new Map();\n// Models text values and missing keys only; not browser persistence or quotas.\nconst storage = { setItem: (key, value) => saved.set(String(key), String(value)), getItem: key => saved.get(String(key)) ?? null };\nstorage.setItem(\"settings\", JSON.stringify({ theme: \"dark\" }));\nconsole.log(JSON.parse(storage.getItem(\"settings\")).theme);\nassert.equal(storage.getItem(\"missing\"), null);\nconsole.log(storage.getItem(\"missing\"));",
          "walkthrough": [
            "Step 1: Import a built-in check to verify the missing-key rule.",
            "Step 2: Create an empty cupboard of saved values.",
            "Step 3: State which browser storage rules the helper supports.",
            "Step 4: Convert keys and values to text, and return null for missing entries.",
            "Step 5: Save the object as JSON text so it can be read later.",
            "Step 6: Read the text back as an object and print its theme.",
            "Step 7: Check that an absent entry follows the missing-key rule.",
            "Step 8: Print the missing value so the rule is visible.",
            "Step 9: The output is \"dark\\nnull\"."
          ],
          "output": "dark\nnull"
        }
      ],
      "keyPoints": [
        "Select Local storage, Session storage, IndexedDB, Cookies or Cache storage according to the saved value.",
        "Session storage belongs to a tab session; local storage can survive browser restarts.",
        "HttpOnly hides cookies from document.cookie, while the panel can still show them.",
        "Check the registered worker and its status when deployed code looks old.",
        "Clear selected site data to reproduce a first visit; inspect manifest details and storage quota."
      ],
      "commonMistakes": [
        "Saving an object directly stores a text conversion instead of the intended JSON.",
        "Deleting local storage alone may leave an old service-worker response in Cache storage.",
        "Treating Path as a security boundary can expose cookie data to other same-site scripts."
      ],
      "links": [
        {
          "title": "Application panel overview",
          "url": "https://developer.chrome.com/docs/devtools/application",
          "kind": "article",
          "language": "English",
          "why": "Shows which storage area to inspect and where each panel section lives."
        }
      ]
    },
    {
      "topicId": "dbg-react",
      "summary": "Inspect component values and record renders to narrow a React bug. Then match the symptom to state, dependencies, identity, or cleanup.",
      "syntax": [
        {
          "title": "State update and effect forms represented as strings",
          "language": "javascript",
          "code": "const update = \"setCount(previous => previous + 1)\";\nconst effect = \"useEffect(() => { const stop = subscribe(roomId); return () => stop(); }, [roomId])\";",
          "parts": [
            {
              "part": "previous => previous + 1",
              "meaning": "An updater computes the next value from the latest pending value."
            },
            {
              "part": "return () => stop()",
              "meaning": "An effect returns cleanup that undoes its subscription."
            },
            {
              "part": "[roomId]",
              "meaning": "List the reactive room identifier so the effect reruns when it changes."
            }
          ]
        },
        {
          "title": "Stable key as a JSX string",
          "language": "javascript",
          "code": "const row = \"<Row key={item.id} item={item} />\";\nconst id = \"demo-row\";",
          "parts": [
            {
              "part": "key={item.id}",
              "meaning": "Use a stable identifier from the data to keep a row’s identity across reorders."
            },
            {
              "part": "\"demo-row\"",
              "meaning": "This is an obviously fake example identifier."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "See the component behind the screen",
          "points": [
            "Think of each render as a photograph of your values. A render is a component call that calculates what the screen should show.",
            "Install the React DevTools browser extension and open browser developer tools on a React page. It adds the Components and Profiler tabs.",
            "In Components, select a component in the tree and inspect props, state, and hooks. Edit supported values temporarily, then save the actual fix in source.",
            "Props are inputs from parents; state is component memory; hooks connect components to React features. Compare the failing interaction with a working one, and watch which inspected value first differs from what you expected."
          ]
        },
        {
          "heading": "Connect updates to their cause",
          "points": [
            "In DevTools settings, enable Highlight updates when components render. Reproduce one interaction and watch which component borders flash during updates.",
            "The Profiler records component work over an interaction. Enable Record why each component rendered while profiling in its settings before starting a recording.",
            "Open Profiler, start recording, perform the failing interaction, and stop recording. Select recorded work and a component to inspect available render reasons.",
            "A render does not guarantee a visible DOM change. Compare the recording with the visible symptom, then inspect suspicious values instead of assuming every render needs fixing."
          ]
        },
        {
          "heading": "Old values and queued changes",
          "points": [
            "A closure is a function that keeps access to surrounding values. A stale closure uses an older render’s values, so delayed callbacks can repeat an outdated calculation instead of advancing.",
            "A timer may keep adding to its captured count instead of the latest count. Use a functional update when the result depends on previous state.",
            "A functional update passes a function to the setter instead of a replacement value. React applies it to the pending state, including earlier queued updates, as the first example models with two sequential increments.",
            "Setting state schedules another render; it does not rewrite the current photograph. Batching groups updates, so reading immediately still gives this render’s value."
          ]
        },
        {
          "heading": "Stop repeating effects",
          "points": [
            "An effect synchronizes with something outside rendering; its dependencies are reactive values it reads. React compares each listed value using Object.is.",
            "An effect loop repeats because the effect changes state and that change changes a dependency. Remove unnecessary effects before adding guards or caches.",
            "A new object or array is a different dependency on every render. Move its creation inside the effect when possible, and list necessary primitives.",
            "For stale effect reads, include the missing dependency instead of hiding the warning. The second example contrasts fresh objects with unchanged simple values to explain why a loop can begin."
          ]
        },
        {
          "heading": "Keep identity and updates correct",
          "points": [
            "A key identifies a sibling across renders without depending on its current position in the list. With missing or index keys, edited state can appear beside the wrong row after a reorder.",
            "Use a stable data ID for each row and keep it unchanged during reorders. The third example shows a draft following its ID while a position retains the wrong draft.",
            "Mutation changes an existing object. React can skip a same-value state update using Object.is, so replace changed objects and arrays with new references.",
            "A reference identifies an object in memory; equal references point to the same object. Changing one property does not create a different reference."
          ]
        },
        {
          "heading": "Check hook order and cleanup",
          "points": [
            "Call ordinary hooks at the top level before early returns. A conditional call can trigger: Rendered more hooks than during the previous render.",
            "Cleanup is an effect’s returned undo function. Remove listeners and clear timers there before another setup or unmounting, when React removes the component from the screen.",
            "StrictMode enables extra development checks; a root StrictMode can run setup, cleanup, and setup during initial mounting. This extra cycle does not happen in production.",
            "Treat duplicate development subscriptions as evidence to check cleanup. Return to the photograph comparison: inspect which render created the work before changing state logic."
          ]
        }
      ],
      "terms": [
        {
          "term": "render",
          "meaning": "A component call that calculates the next screen description."
        },
        {
          "term": "stale closure",
          "meaning": "A function using captured values from an older render than the work requires."
        },
        {
          "term": "batching",
          "meaning": "Grouping state updates before processing a render."
        },
        {
          "term": "dependency",
          "meaning": "A reactive value an effect reads and lists so React can detect changes."
        },
        {
          "term": "key",
          "meaning": "A stable identifier that lets React match a sibling across renders."
        },
        {
          "term": "cleanup",
          "meaning": "The function returned by an effect to undo its setup."
        }
      ],
      "examples": [
        {
          "title": "Captured count versus functional updates",
          "language": "javascript",
          "environment": "node",
          "code": "// Models captured render values and a queue of updaters; does not render React.\nconst count = 0;\nlet pending = count;\nconst stale = () => { pending = count + 1; };\nstale();\nstale();\nconsole.log(\"captured\", pending);\npending = count;\nconst queue = [previous => previous + 1, previous => previous + 1];\nfor (const update of queue) pending = update(pending);\nconsole.log(\"functional\", pending);",
          "walkthrough": [
            "Step 1: Explain that this is a small state queue model without React rendering.",
            "Step 2: Capture the value from a single pretend render.",
            "Step 3: Keep a separate pending value so updates cannot alter the captured value.",
            "Step 4: Create a callback that always replaces pending state using the captured count.",
            "Step 5: Queue the first replacement to show the old value being used.",
            "Step 6: Repeat it to show why adding again still produces the same replacement.",
            "Step 7: Print the result of repeatedly using the captured value.",
            "Step 8: Reset the pending value for a fair comparison.",
            "Step 9: Create two updater functions that receive the latest pending value.",
            "Step 10: Apply the updaters in order so each sees the earlier update.",
            "Step 11: Print the result when both increments are preserved.",
            "Step 12: The output is \"captured 1\\nfunctional 2\"."
          ],
          "output": "captured 1\nfunctional 2"
        },
        {
          "title": "Compare dependencies and state references",
          "language": "javascript",
          "environment": "node",
          "code": "// Models equal-length dependency lists and state identity; excludes effect scheduling.\nconst changed = (before, after) => after.some((value, i) => !Object.is(value, before[i]));\nconsole.log(\"new object\", changed([{ room: \"demo\" }], [{ room: \"demo\" }]));\nconsole.log(\"same value\", changed([\"demo\"], [\"demo\"]));\nconst previous = { count: 0 };\nconst mutated = previous;\nmutated.count = 1;\nconsole.log(\"same reference\", Object.is(previous, mutated));\nconst replaced = { ...previous, count: 2 };\nconsole.log(\"new reference\", Object.is(previous, replaced));",
          "walkthrough": [
            "Step 1: Limit this helper to identity comparisons without running effects.",
            "Step 2: Model comparison of corresponding dependency values with Object.is.",
            "Step 3: Show that equal-looking new objects still change a dependency.",
            "Step 4: Show that an unchanged primitive dependency does not change.",
            "Step 5: Create an object representing state from an earlier render.",
            "Step 6: Keep the same reference to model a direct mutation bug.",
            "Step 7: Change the property without creating a new object.",
            "Step 8: Print why the identity check can miss this mutation.",
            "Step 9: Create a new object to represent an immutable state update.",
            "Step 10: Print the changed identity that allows React to recognize a new value.",
            "Step 11: The output is \"new object true\\nsame value false\\nsame reference true\\nnew reference false\"."
          ],
          "output": "new object true\nsame value false\nsame reference true\nnew reference false"
        },
        {
          "title": "Fix draft state after a reorder",
          "language": "javascript",
          "environment": "node",
          "code": "// Models sibling state lookup by key; excludes reconciliation details and rendering.\nconst before = [{ id: \"a\", label: \"Alpha\" }, { id: \"b\", label: \"Beta\" }];\nconst after = [before[1], before[0]];\nconst byIndex = new Map([[0, \"draft Alpha\"], [1, \"draft Beta\"]]);\nconst byId = new Map([[\"a\", \"draft Alpha\"], [\"b\", \"draft Beta\"]]);\nfunction describe(rows, drafts, keyOf) {\n  return rows.map((row, index) => `${row.label}: ${drafts.get(keyOf(row, index))}`).join(\"; \");\n}\nconsole.log(\"bug\", describe(after, byIndex, (row, index) => index));\nconsole.log(\"fix\", describe(after, byId, row => row.id));",
          "walkthrough": [
            "Step 1: Explain that a map represents retained row state without simulating a renderer.",
            "Step 2: Create two rows with stable identifiers.",
            "Step 3: Reverse their positions to reproduce a reorder.",
            "Step 4: Store drafts under positions to model index keys.",
            "Step 5: Store the same drafts under stable data identifiers.",
            "Step 6: Define a helper that matches each visible row to retained draft state.",
            "Step 7: Look up each draft with the selected key and build a readable result.",
            "Step 8: Print the mismatch caused by retaining state at each old position.",
            "Step 9: Print the corrected association when each draft follows its row ID.",
            "Step 10: The output is \"bug Beta: draft Alpha; Alpha: draft Beta\\nfix Beta: draft Beta; Alpha: draft Alpha\"."
          ],
          "output": "bug Beta: draft Alpha; Alpha: draft Beta\nfix Beta: draft Beta; Alpha: draft Alpha"
        }
      ],
      "keyPoints": [
        "Each render has its own captured values.",
        "Use functional updates for changes based on pending state.",
        "Effect dependencies are compared with Object.is.",
        "Use stable data keys and new references for changed state.",
        "Keep ordinary hook calls unconditional and undo effect setup.",
        "Development StrictMode checks should expose missing cleanup."
      ],
      "commonMistakes": [
        "Removing an effect dependency to silence a warning can create stale reads.",
        "Using array indexes as keys can attach state to the wrong row.",
        "Mutating state and passing back the same object can skip an update.",
        "Disabling StrictMode can hide missing cleanup."
      ],
      "links": [
        {
          "title": "React Developer Tools",
          "url": "https://react.dev/learn/react-developer-tools",
          "kind": "article",
          "language": "English",
          "why": "Introduces the extension and its component inspection panels."
        }
      ]
    },
    {
      "topicId": "dbg-query-devtools",
      "summary": "Query devtools show saved fetched data and why it changes. Compare them with Network to separate cache behavior from server responses.",
      "syntax": [
        {
          "title": "Query options for a component",
          "language": "javascript",
          "code": "const id = \"fake-item\";\nconst options = { queryKey: [\"item\", id], enabled: false, staleTime: 0, gcTime: 5 * 60 * 1000, retry: 3 };",
          "parts": [
            {
              "part": "queryKey",
              "meaning": "Names the saved data and includes variables that change the response."
            },
            {
              "part": "enabled: false",
              "meaning": "Prevents automatic fetching, but an explicit refetch can still fetch."
            },
            {
              "part": "staleTime: 0",
              "meaning": "Makes data eligible for stale-data refetching immediately."
            },
            {
              "part": "gcTime: 5 * 60 * 1000",
              "meaning": "Keeps inactive browser cache data for five minutes by default."
            },
            {
              "part": "retry: 3",
              "meaning": "Allows three retries after the initial failed browser attempt."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Read the saved entry",
          "points": [
            "A query key labels fetched data like a cupboard label. Different keys select different cache entries; include every changing input, such as id.",
            "Mount ReactQueryDevtools inside QueryClientProvider, then click its corner toggle. Select a query to inspect its key, data and state.",
            "Fresh means within its freshness window; stale means eligible for refreshing. Fetching means work is running; inactive means no active observer uses it.",
            "The example checks separate labels using fixed data. Compare Network requests with these entries before deciding whether the response or the saved value is wrong."
          ]
        },
        {
          "heading": "Explain requests and old values",
          "points": [
            "Use refetch to fetch again, invalidate to mark stale, or reset to restore initial state. Invalidation normally refetches active queries.",
            "Normally fresh cached data needs no request on mount. Explicit refetching can still request; enabled: false blocks automatic requests, not manual refetch.",
            "Browser defaults allow three retries, making four failed attempts. staleTime defaults to zero: data becomes stale immediately and normally refetches on mount or window focus.",
            "gcTime keeps inactive browser data for five minutes by default. After a mutation, a server-side change, invalidate affected keys; also check response shape."
          ]
        }
      ],
      "terms": [
        {
          "term": "query key",
          "meaning": "A query key labels one saved fetched result."
        },
        {
          "term": "fresh",
          "meaning": "Fresh data remains inside its configured freshness window."
        },
        {
          "term": "stale",
          "meaning": "Stale data is eligible for refreshing under the configured rules."
        },
        {
          "term": "mutation",
          "meaning": "A mutation is an operation that changes server-side data."
        }
      ],
      "examples": [
        {
          "title": "Keep different item keys separate",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from \"node:assert/strict\";\nconst entries = new Map([[JSON.stringify([\"item\", \"fake-a\"]), \"blue\"]]);\n// Models JSON keys containing strings only; not full key hashing, fetching or timers.\nconst read = key => entries.get(JSON.stringify(key)) ?? \"missing\";\nassert.equal(read([\"item\", \"fake-a\"]), \"blue\");\nconsole.log(read([\"item\", \"fake-a\"]));\nconsole.log(read([\"item\", \"fake-b\"]));",
          "walkthrough": [
            "Step 1: Import a built-in check for the selected saved value.",
            "Step 2: Save one fixed response under an item-specific label.",
            "Step 3: Limit this model to simple labels rather than real query behavior.",
            "Step 4: Look up a simple label without making a request.",
            "Step 5: Verify that the exact label finds its saved result.",
            "Step 6: Print the result for the matching item label.",
            "Step 7: Show that a different item label has no saved result.",
            "Step 8: The output is \"blue\\nmissing\"."
          ],
          "output": "blue\nmissing"
        }
      ],
      "keyPoints": [
        "Fresh, fetching, stale and inactive describe freshness, activity or observation; they are not all useQuery status values.",
        "A missing id in a key can make different items share the wrong data.",
        "A failed browser query normally makes one initial attempt plus three retries; custom settings change this.",
        "staleTime controls freshness; gcTime controls how long unused data stays saved.",
        "A response shaped as data.items cannot be read as data.rows without a matching transformation.",
        "Refetch, invalidate and reset serve different purposes; inspect Network alongside saved query data."
      ],
      "commonMistakes": [
        "Expecting enabled: false to prevent an explicit manual refetch misreads the option.",
        "Changing server data without invalidating related keys can leave an old result visible.",
        "Counting every retry as a separate component bug can send the investigation in the wrong direction."
      ],
      "links": [
        {
          "title": "TanStack Query Devtools",
          "url": "https://tanstack.com/query/latest/docs/framework/react/devtools",
          "kind": "article",
          "language": "English",
          "why": "Shows the provider placement and toggle used to open the query inspector."
        }
      ]
    },
    {
      "topicId": "dbg-node-inspector",
      "summary": "Attach a debugger to pause a running Node program and inspect its values. A saved launch configuration makes the same investigation repeatable.",
      "syntax": [
        {
          "title": "Node and test debugging commands as strings",
          "language": "javascript",
          "code": "const start = \"node --inspect app.js\";\nconst pause = \"node --inspect-brk app.js\";\nconst tests = \"node --inspect-brk node_modules/jest/bin/jest.js --runInBand\";",
          "parts": [
            {
              "part": "--inspect",
              "meaning": "Start the inspector so a debugger can connect."
            },
            {
              "part": "--inspect-brk",
              "meaning": "Start the inspector and pause before user code runs."
            },
            {
              "part": "--runInBand",
              "meaning": "Run tests serially in the current process instead of worker processes."
            }
          ]
        },
        {
          "title": "A launch.json file represented as a string",
          "language": "javascript",
          "code": "const launchJson = JSON.stringify({ version: \"0.2.0\", configurations: [{\n  type: \"node\", request: \"launch\", name: \"Debug server\",\n  program: \"${workspaceFolder}/app.js\", cwd: \"${workspaceFolder}\",\n  runtimeArgs: [\"--enable-source-maps\"], env: { MODE: \"demo\" },\n  skipFiles: [\"<node_internals>/**\"]\n}] }, null, 2);",
          "parts": [
            {
              "part": "request: \"launch\"",
              "meaning": "Start a new process; attach connects to an existing inspected process."
            },
            {
              "part": "program",
              "meaning": "The entry script that the debugger starts."
            },
            {
              "part": "cwd",
              "meaning": "The working directory used to resolve relative paths."
            },
            {
              "part": "runtimeArgs",
              "meaning": "Options passed to the Node runtime before the program path."
            },
            {
              "part": "env",
              "meaning": "Environment variables supplied to the debugged program."
            },
            {
              "part": "skipFiles",
              "meaning": "Files the debugger normally skips while stepping."
            }
          ]
        },
        {
          "title": "An attach configuration represented as a string",
          "language": "javascript",
          "code": "const attachJson = JSON.stringify({ version: \"0.2.0\", configurations: [{\n  type: \"node\", request: \"attach\", name: \"Attach locally\",\n  address: \"127.0.0.1\", port: 9229, skipFiles: [\"<node_internals>/**\"]\n}] });",
          "parts": [
            {
              "part": "request: \"attach\"",
              "meaning": "Connect to an already running process with its inspector enabled."
            },
            {
              "part": "address: \"127.0.0.1\"",
              "meaning": "Use the local loopback address for this connection."
            },
            {
              "part": "port: 9229",
              "meaning": "Connect to the default inspector port."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Pause where the value changes",
          "points": [
            "Think of a debugger as a pause button with a window into your program. You can inspect values before letting execution continue.",
            "The inspector is Node’s control interface for a debugger. The command node --inspect app.js starts the program and enables that interface.",
            "Its default address is 127.0.0.1:9229, meaning this machine on port 9229. A port identifies which local service receives the connection.",
            "Use node --inspect-brk app.js to pause before user code starts. This helps when the bug happens during startup, before manual attachment finishes."
          ]
        },
        {
          "heading": "Connect through a browser or editor",
          "points": [
            "Open chrome://inspect and choose inspect under the Node target. This opens a debugger for that process, where you can inspect scripts and values.",
            "In VS Code, open Run and Debug. For a repeatable setup, choose create a launch.json file and select Node.js when prompted.",
            "Alternatively, open the Command Palette and run Debug: Create JavaScript Debug Terminal. Node processes started in that terminal attach automatically.",
            "A breakpoint marks where execution should pause. Set one beside the relevant line, then reproduce the failing input and inspect local values."
          ]
        },
        {
          "heading": "Read the launch configuration",
          "points": [
            "A configuration saves debugger settings. Set type to node, choose request launch or attach, and provide a name.",
            "Launch starts program; attach connects to an existing inspected process. Set runtimeArgs for Node options and cwd for the working directory.",
            "Use env for environment values or envFile for a file containing them. Supply fake local values when sharing configurations with another developer.",
            "Use skipFiles to step past internals. The configuration example reads these settings without opening an inspector port."
          ]
        },
        {
          "heading": "Follow delayed work and generated code",
          "points": [
            "Async code completes work later instead of blocking the current call. Breakpoints also pause inside its callbacks and resumed async functions.",
            "The async call stack can show where delayed work began. A call stack lists active calls; async history adds available scheduling context.",
            "For serial test debugging, use node --inspect-brk node_modules/jest/bin/jest.js --runInBand. Keeping tests in one process makes the attachment easier to follow.",
            "TypeScript debugging uses source maps, which connect generated JavaScript to source locations. Check generated files and map paths if a breakpoint stays unbound."
          ]
        },
        {
          "heading": "Keep the control interface private",
          "points": [
            "An attached debugger can execute code with the process’s permissions. Never bind the inspector to a public address or leave it open on a server.",
            "The option --inspect=0.0.0.0 exposes all local network interfaces. Do not use it as a shortcut for making remote attachment easier.",
            "If remote debugging is necessary, use an SSH tunnel, an encrypted connection forwarding a private port. Coordinate access and close it afterward.",
            "Like a pause button, attachment targets one process. The examples inspect fixed settings without enabling control."
          ]
        }
      ],
      "terms": [
        {
          "term": "inspector",
          "meaning": "The control interface through which a debugger inspects and controls a Node process."
        },
        {
          "term": "attach",
          "meaning": "Connect a debugger to an already running process."
        },
        {
          "term": "configuration",
          "meaning": "A saved collection of settings for starting or attaching a debugger."
        },
        {
          "term": "async call stack",
          "meaning": "Available debugger history connecting delayed work to where it was scheduled."
        },
        {
          "term": "source map",
          "meaning": "A mapping from generated code locations back to source code locations."
        },
        {
          "term": "SSH tunnel",
          "meaning": "An encrypted connection that forwards a port between machines."
        }
      ],
      "examples": [
        {
          "title": "Read fixed inspector options",
          "language": "javascript",
          "environment": "node",
          "code": "// Models only the bare inspector flags; does not parse every Node option or open a port.\nfunction describe(flag) {\n  if (![\"--inspect\", \"--inspect-brk\"].includes(flag)) throw new Error(\"unsupported flag\");\n  return `127.0.0.1:9229 pause=${flag === \"--inspect-brk\"}`;\n}\nconsole.log(describe(\"--inspect\"));\nconsole.log(describe(\"--inspect-brk\"));",
          "walkthrough": [
            "Step 1: Limit the helper to two bare flags without starting an inspector.",
            "Step 2: Define how the fixed flags should be explained.",
            "Step 3: Reject other options so this small model cannot claim to parse all Node flags.",
            "Step 4: Describe the documented default endpoint and whether startup pauses.",
            "Step 5: Print the endpoint for an inspector that allows startup to continue.",
            "Step 6: Print the endpoint for an inspector that pauses before user code.",
            "Step 7: The output is \"127.0.0.1:9229 pause=false\\n127.0.0.1:9229 pause=true\"."
          ],
          "output": "127.0.0.1:9229 pause=false\n127.0.0.1:9229 pause=true"
        },
        {
          "title": "Compare launch and attach settings",
          "language": "javascript",
          "environment": "node",
          "code": "// Reads fixed configuration fields only; does not validate all launch.json options or launch a process.\nconst launch = {\n  type: \"node\", request: \"launch\", name: \"Local server\",\n  program: \"${workspaceFolder}/app.js\", cwd: \"${workspaceFolder}\",\n  runtimeArgs: [\"--enable-source-maps\"], env: { MODE: \"demo\" },\n  skipFiles: [\"<node_internals>/**\"]\n};\nconst attach = { type: \"node\", request: \"attach\", name: \"Existing process\", port: 9229 };\nfunction describe(config) {\n  return config.request === \"launch\" ? `start ${config.program}` : `connect port ${config.port}`;\n}\nconsole.log(describe(launch));\nconsole.log(describe(attach));\nconsole.log(\"skip\", launch.skipFiles[0]);",
          "walkthrough": [
            "Step 1: Explain that configuration inspection does not execute a debug session.",
            "Step 2: Start a configuration that creates a new Node process.",
            "Step 3: Name the configuration and choose its runtime and launch mode.",
            "Step 4: Set the entry file and its working directory.",
            "Step 5: Provide a Node option and an obviously fake environment setting.",
            "Step 6: Ask the debugger to skip internal files during normal stepping.",
            "Step 7: Describe a separate connection to a process already running with the inspector.",
            "Step 8: Define a reader for the two supported configuration modes.",
            "Step 9: Distinguish starting an entry file from connecting to an existing endpoint.",
            "Step 10: Print the launch action without creating a process.",
            "Step 11: Print the attach action without opening a socket.",
            "Step 12: Print the skip pattern to show how stepping preferences are stored.",
            "Step 13: The output is \"start ${workspaceFolder}/app.js\\nconnect port 9229\\nskip <node_internals>/**\"."
          ],
          "output": "start ${workspaceFolder}/app.js\nconnect port 9229\nskip <node_internals>/**"
        }
      ],
      "keyPoints": [
        "Use --inspect-brk for bugs that happen during startup.",
        "Launch starts a process; attach connects to one already running.",
        "The JavaScript Debug Terminal attaches automatically.",
        "Source maps connect generated code to the source you edit.",
        "The inspector permits code execution and needs private access."
      ],
      "commonMistakes": [
        "Attaching after startup can miss the failure before breakpoints are installed.",
        "Using a public inspector address exposes control of the process.",
        "Pointing program or source maps at old build files can show misleading locations."
      ],
      "links": [
        {
          "title": "Debugging Node.js",
          "url": "https://nodejs.org/learn/getting-started/debugging",
          "kind": "article",
          "language": "English",
          "why": "Explains inspector attachment and its security boundaries."
        }
      ]
    },
    {
      "topicId": "dbg-express",
      "summary": "Trace a request through middleware in registration order. Check what arrived, which handler responded, and where failures were passed.",
      "syntax": [
        {
          "title": "Request logging, body parsing, and a final error handler",
          "language": "javascript",
          "code": "const setup = server => {\n  server.use((req, res, next) => {\n    res.on(\"finish\", () => console.log(req.method, req.originalUrl, res.statusCode));\n    next();\n  });\n  server.use((err, req, res, next) => {\n    if (res.headersSent) return next(err);\n    res.status(500).send(\"Demo failure\");\n  });\n};",
          "parts": [
            {
              "part": "res.on(\"finish\"",
              "meaning": "Listen for response completion to record the final status."
            },
            {
              "part": "next()",
              "meaning": "Continue to the next matching middleware."
            },
            {
              "part": "(err, req, res, next)",
              "meaning": "Four parameters identify error middleware."
            },
            {
              "part": "res.headersSent",
              "meaning": "Check whether response headers have already been sent."
            }
          ]
        },
        {
          "title": "Express parser and debug settings as strings",
          "language": "javascript",
          "code": "const parser = \"server.use(express.json());\";\nconst debugSetting = \"DEBUG=express:*,router,router:*\";",
          "parts": [
            {
              "part": "express.json()",
              "meaning": "Place this parser before routes that read JSON request bodies."
            },
            {
              "part": "DEBUG=express:*,router,router:*",
              "meaning": "This environment setting enables framework internals and separate router logs."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Follow the request path",
          "points": [
            "Think of middleware as desks in a service queue. Each desk either answers, passes the request onward, or reports a problem.",
            "Middleware is a function receiving req, res, and next. Express runs matching middleware in the order you register it, so order changes behavior.",
            "The req object holds request details, while res controls the reply. Calling next passes control onward; ending the response normally stops that path.",
            "A route after a responding catch-all or not-found handler cannot run. Put specific routes first and a responding not-found handler after them."
          ]
        },
        {
          "heading": "Check what actually arrived",
          "points": [
            "A route is a handler selected by method and path. Inspect req.params for path values, req.query for query values, and req.headers for headers.",
            "A header is request or response metadata, such as Content-Type. That header tells a body parser how the submitted content is represented.",
            "A body parser turns submitted bytes into usable values. Put express.json() before routes reading req.body; otherwise it remains undefined without another parser.",
            "In Express 5, a body that was not parsed leaves req.body undefined. Confirm the incoming content type before blaming the field-reading code."
          ]
        },
        {
          "heading": "Finish once or continue",
          "points": [
            "A handler that neither finishes the response nor calls next leaves the request hanging. Check every branch, especially early validation failures.",
            "Use return res.send(...) when later code would otherwise continue. Sending a response does not itself return from your JavaScript function.",
            "Sending twice can cause ERR_HTTP_HEADERS_SENT with Cannot set headers after they are sent to the client. Trace both branches that tried to reply.",
            "The queue example stops when a handler answers. It models control flow, excluding routing and parsing."
          ]
        },
        {
          "heading": "Put failures on the error path",
          "points": [
            "Error middleware has four parameters: err, req, res, next. Keep all four and register it after routes so earlier failures can reach it.",
            "In Express 5, a rejected returned promise or a thrown error inside an async handler reaches error middleware automatically. Separate callbacks still need error forwarding.",
            "If res.headersSent is true, forward the error with next(err). Trying to replace an already started response can produce another failure.",
            "The error example forwards a returned async failure to the final error handler. It opens no server."
          ]
        },
        {
          "heading": "Collect useful evidence",
          "points": [
            "Add logging middleware early and register res.on(\"finish\", ...). Record method, URL, and final status when the response finishes, rather than guessing its outcome.",
            "Finish means the response was handed off for sending; it does not prove the client received it. Avoid recording sensitive URLs or headers.",
            "DEBUG=express:* enables framework internals; current routing logs use router and router:*. Set DEBUG to express:*,router,router:* when you need both groups.",
            "Return to the service desks: find the last desk reached. Compare expected and observed flow for one request."
          ]
        }
      ],
      "terms": [
        {
          "term": "middleware",
          "meaning": "A request-handling function that responds, continues, or forwards a failure."
        },
        {
          "term": "route",
          "meaning": "A handler selected by an incoming method and path."
        },
        {
          "term": "body parser",
          "meaning": "Middleware that turns a supported request body into usable values."
        },
        {
          "term": "header",
          "meaning": "Metadata accompanying an HTTP request or response."
        },
        {
          "term": "error middleware",
          "meaning": "A four-parameter handler that receives failures from earlier request handling."
        }
      ],
      "examples": [
        {
          "title": "Stop after the first reply",
          "language": "javascript",
          "environment": "node",
          "code": "// Models a synchronous matching middleware chain; excludes routing, errors, and HTTP transport.\nconst seen = [];\nconst req = { method: \"GET\", url: \"/demo\" };\nconst res = { send: value => seen.push(`reply ${value}`) };\nconst chain = [(req, res, next) => { seen.push(req.method); next(); },\n  (req, res, next) => { res.send(\"missing\"); },\n  (req, res, next) => { seen.push(\"route\"); res.send(\"ok\"); }];\nlet index = 0;\nfunction next() { const handler = chain[index++]; if (handler) handler(req, res, next); }\nnext();\nconsole.log(seen.join(\" -> \"));",
          "walkthrough": [
            "Step 1: Limit the helper to the order of already matching middleware.",
            "Step 2: Collect which handlers ran so ordering becomes visible.",
            "Step 3: Supply one fixed fake request without sending it anywhere.",
            "Step 4: Represent a reply by recording it rather than sending bytes.",
            "Step 5: Register a logger that passes control to the next handler.",
            "Step 6: Register a responding handler that deliberately does not continue.",
            "Step 7: Place a route after that handler to reproduce unreachable code.",
            "Step 8: Start the chain at its first entry.",
            "Step 9: Advance only when next is called, matching this simple synchronous path.",
            "Step 10: Run the fixed request through the desks in registration order.",
            "Step 11: Print the handlers reached to expose the missing route execution.",
            "Step 12: The output is \"GET -> reply missing\"."
          ],
          "output": "GET -> reply missing"
        },
        {
          "title": "Forward an async handler failure",
          "language": "javascript",
          "environment": "node",
          "code": "// Models a returned async rejection reaching one error handler; excludes routing and streaming.\nconst req = { method: \"POST\", url: \"/demo\", body: undefined };\nconst lines = [];\nconst res = {\n  statusCode: 200,\n  status(code) { this.statusCode = code; return this; },\n  send(value) { lines.push(`${this.statusCode} ${value}`); }\n};\nasync function route(req, res) {\n  if (req.body === undefined) throw new Error(\"demo body missing\");\n  return res.send(\"ok\");\n}\nfunction onError(err, req, res, next) {\n  res.status(500).send(err.message);\n}\ntry {\n  await route(req, res);\n} catch (err) {\n  onError(err, req, res, () => {});\n}\nconsole.log(lines.join(\"\\n\"));",
          "walkthrough": [
            "Step 1: Describe the narrow async error path modeled here.",
            "Step 2: Create a fixed request whose body has not been parsed.",
            "Step 3: Collect output in a fixed order while the async handler runs.",
            "Step 4: Start a minimal response object with no network behavior.",
            "Step 5: Choose the normal initial status before an error changes it.",
            "Step 6: Allow status calls to chain into send, like the real response API.",
            "Step 7: Record a completed reply instead of sending it.",
            "Step 8: Define an async handler so a throw becomes a rejected promise.",
            "Step 9: Raise the fixed failure before trying to read a missing body.",
            "Step 10: Represent the successful branch while returning to prevent later work.",
            "Step 11: Keep four parameters to show the real error middleware signature.",
            "Step 12: Record a server error response containing only the fake demonstration message.",
            "Step 13: Begin the small dispatcher that awaits the returned handler promise.",
            "Step 14: Wait for the handler so its rejection reaches the catch branch.",
            "Step 15: Catch the failure to represent automatic promise forwarding.",
            "Step 16: Deliver the error to the four-parameter error handler.",
            "Step 17: Print the single completed error response.",
            "Step 18: The output is \"500 demo body missing\"."
          ],
          "output": "500 demo body missing"
        }
      ],
      "keyPoints": [
        "Middleware order determines which handler receives a request.",
        "Parse supported JSON before reading req.body.",
        "Every request path must respond or continue.",
        "Return after sending when later code could send again.",
        "Register four-parameter error middleware after routes.",
        "Returned async failures are forwarded automatically in Express 5."
      ],
      "commonMistakes": [
        "Putting a responding not-found handler before routes makes those routes unreachable.",
        "Calling res.send without returning can leave a second send reachable.",
        "A three-parameter function is not recognized as error middleware.",
        "Logging an entire authorization header can expose a secret."
      ],
      "links": [
        {
          "title": "Using middleware",
          "url": "https://expressjs.com/en/guide/using-middleware/",
          "kind": "article",
          "language": "English",
          "why": "Explains request flow and the next function with small examples."
        }
      ]
    },
    {
      "topicId": "dbg-api-tools",
      "summary": "Reproduce a request outside the page to compare client and server behavior. Inspect the method, headers, body, and response before changing code.",
      "syntax": [
        {
          "title": "Git Bash curl command represented as strings",
          "language": "javascript",
          "code": "const command = `curl -i -X POST -H \"Content-Type: application/json\" -d '{\"name\":\"demo\"}' https://example.invalid/items`;\nconst jsonCommand = `curl --json '{\"name\":\"demo\"}' https://example.invalid/items`;",
          "parts": [
            {
              "part": "-i",
              "meaning": "Include response headers in the output."
            },
            {
              "part": "-X POST",
              "meaning": "Set the HTTP method explicitly."
            },
            {
              "part": "-H \"Content-Type: application/json\"",
              "meaning": "Label the request body as JSON."
            },
            {
              "part": "-d",
              "meaning": "Supply request body data."
            },
            {
              "part": "--json",
              "meaning": "Send JSON data and add JSON Content-Type and Accept headers."
            }
          ]
        },
        {
          "title": "Cookie and status inspection commands represented as strings",
          "language": "javascript",
          "code": "const cookies = \"curl -b demo-cookies.txt -c demo-cookies.txt -L https://example.invalid/items\";\nconst status = \"curl -s -o demo-body.txt -w '%{http_code}' https://example.invalid/items\";\nconst verbose = \"curl -v https://example.invalid/items\";",
          "parts": [
            {
              "part": "-b demo-cookies.txt",
              "meaning": "Read cookies from the named cookie file."
            },
            {
              "part": "-c demo-cookies.txt",
              "meaning": "Write received cookies to the named cookie file."
            },
            {
              "part": "-L",
              "meaning": "Follow redirects to their target locations."
            },
            {
              "part": "-s",
              "meaning": "Hide progress and curl error messages."
            },
            {
              "part": "-o demo-body.txt",
              "meaning": "Write the response body to this file."
            },
            {
              "part": "-w '%{http_code}'",
              "meaning": "Print the response status using this write-out placeholder."
            },
            {
              "part": "-v",
              "meaning": "Print request headers, response headers, and connection information."
            }
          ]
        },
        {
          "title": "Post-response test and request URL represented as strings",
          "language": "javascript",
          "code": "const requestUrl = \"{{baseUrl}}/items\";\nconst test = 'pm.test(\"status is ok\", () => pm.response.to.have.status(200));';",
          "parts": [
            {
              "part": "{{baseUrl}}",
              "meaning": "Resolve this variable from the selected request context, such as the active environment."
            },
            {
              "part": "pm.test",
              "meaning": "Register a named test in the post-response script."
            },
            {
              "part": "pm.response.to.have.status(200)",
              "meaning": "Assert that the response has the expected status code."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Separate the page from the request",
          "points": [
            "Think of an API request as an order slip. Compare the page’s slip with one prepared outside the page.",
            "An API is a program’s interface for requests and responses. Direct testing helps locate client or server differences.",
            "Match method, URL, headers, body, and credentials. Different credentials can explain different results.",
            "Curl is a command-line request tool. The examples inspect fixed request data and diagnostic text locally without contacting any address."
          ]
        },
        {
          "heading": "Choose what curl shows",
          "points": [
            "Use -i for response headers and -v for verbose details. In verbose output, > marks request headers, < response headers, and * information.",
            "Use -X METHOD to set a method, -H for a header, and -d for data. JSON data needs Content-Type: application/json.",
            "The --json option sends data with JSON Content-Type and Accept headers; it does not validate JSON. Use -b to read cookies and -c to save them.",
            "A cookie is stored request state. Use -L to follow redirects, -s for silence, -o file for the body, and -w '%{http_code}' for status."
          ]
        },
        {
          "heading": "Avoid quoting surprises",
          "points": [
            "A shell interprets quotes before curl receives arguments. Git Bash preserves JSON inside single quotes; cmd needs double quotes with escaped inner double quotes.",
            "PowerShell also has single-quoted strings, but native argument passing varies by version. Use curl.exe to avoid a legacy alias invoking another command.",
            "To avoid shell-specific JSON escaping, use --json @demo-body.json with an existing UTF-8 JSON file. A 400 response may mean quoting damaged your body.",
            "Silent mode hides errors; add -S to show failures. Verbose output can expose credentials; redact before sharing."
          ]
        },
        {
          "heading": "Keep repeatable requests",
          "points": [
            "In Postman, a collection groups saved requests; an environment groups variable values. Set baseUrl there, select that environment, and use {{baseUrl}}.",
            "Open a request and enter its method and URL. Use Authorization for credentials and Cookies for the cookie jar, its stored cookies.",
            "Choose Body > raw and JSON for a JSON request. Older instructions say Tests tab; current versions use Scripts > Post-response for pm.test checks.",
            "Open Console from the footer for sent requests and script messages. Compare outgoing values with your intended order slip."
          ]
        },
        {
          "heading": "Read the response carefully",
          "points": [
            "Common meanings: 400 means bad request, including malformed JSON; 401 means missing valid authentication; 403 means refused access, often insufficient permission.",
            "A 404 means the route or resource was not found; 415 means unsupported content format. A 429 means rate limiting; 500 means server failure.",
            "Authentication establishes identity; authorization controls allowed actions. A 403 does not prove successful sign-in; inspect response details.",
            "CORS is the browser’s cross-origin reading policy; curl and desktop Postman do not enforce it. For browser-only failures, follow the security notes on CORS and cookies."
          ]
        }
      ],
      "terms": [
        {
          "term": "API",
          "meaning": "An interface through which programs exchange requests and responses."
        },
        {
          "term": "verbose output",
          "meaning": "Extra diagnostic output describing what a request tool sends and receives."
        },
        {
          "term": "collection",
          "meaning": "A named group of saved requests."
        },
        {
          "term": "environment",
          "meaning": "A named set of variable values used by saved requests."
        },
        {
          "term": "cookie jar",
          "meaning": "The store of cookies a request tool can send with matching requests."
        },
        {
          "term": "CORS",
          "meaning": "The browser policy controlling whether scripts can read responses from another origin."
        }
      ],
      "examples": [
        {
          "title": "Check a fixed JSON request",
          "language": "javascript",
          "environment": "node",
          "code": "// Models a local JSON body check only; does not send a request or implement server validation.\nconst request = { headers: { \"content-type\": \"application/json\" }, body: '{\"name\":\"demo\"}' };\nfunction inspect(request) {\n  if (request.headers[\"content-type\"] !== \"application/json\") return \"check Content-Type\";\n  return `JSON name=${JSON.parse(request.body).name}`;\n}\nconsole.log(inspect(request));",
          "walkthrough": [
            "Step 1: Limit the helper to parsing fixed local text.",
            "Step 2: Provide a JSON header and an obviously fake body.",
            "Step 3: Define a reader for this fixed request shape.",
            "Step 4: Check the expected content label before parsing the body.",
            "Step 5: Parse locally and report the fake field so quoting mistakes are visible.",
            "Step 6: Print the value a JSON parser receives from the fixed text.",
            "Step 7: The output is \"JSON name=demo\"."
          ],
          "output": "JSON name=demo"
        },
        {
          "title": "Read verbose headers without making a request",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports curl-style header and information prefixes; excludes bodies and continuation lines.\nconst transcript = [\n  \"* Connected to demo.invalid\",\n  \"> POST /items HTTP/1.1\",\n  \"> Content-Type: application/json\",\n  \"< HTTP/1.1 415 Unsupported Media Type\",\n  \"< Content-Type: application/json\"\n].join(\"\\n\");\nfunction classify(line) {\n  if (line.startsWith(\"> \")) return `request ${line.slice(2)}`;\n  if (line.startsWith(\"< \")) return `response ${line.slice(2)}`;\n  if (line.startsWith(\"* \")) return `info ${line.slice(2)}`;\n  return \"unsupported line\";\n}\nfor (const line of transcript.split(\"\\n\")) console.log(classify(line));",
          "walkthrough": [
            "Step 1: Describe the narrow text format this reader supports.",
            "Step 2: Begin a fixed transcript rather than running curl.",
            "Step 3: Add an informational line with an obviously fake destination.",
            "Step 4: Represent the outgoing request line.",
            "Step 5: Represent the outgoing JSON header.",
            "Step 6: Represent a server rejecting the submitted content format.",
            "Step 7: Represent a response header without confusing it with a request header.",
            "Step 8: Join the lines to model captured verbose text.",
            "Step 9: Define how supported prefixes identify a line’s direction.",
            "Step 10: Strip the request marker and label outgoing headers.",
            "Step 11: Strip the response marker and label incoming headers.",
            "Step 12: Label connection information so it is not mistaken for a header.",
            "Step 13: Explicitly reject formats the small reader does not model.",
            "Step 14: Print the classified transcript in its original order.",
            "Step 15: The output is \"info Connected to demo.invalid\\nrequest POST /items HTTP/1.1\\nrequest Content-Type: application/json\\nresponse HTTP/1.1 415 Unsupported Media Type\\nresponse Content-Type: application/json\"."
          ],
          "output": "info Connected to demo.invalid\nrequest POST /items HTTP/1.1\nrequest Content-Type: application/json\nresponse HTTP/1.1 415 Unsupported Media Type\nresponse Content-Type: application/json"
        }
      ],
      "keyPoints": [
        "Compare equivalent requests before blaming the client or server.",
        "JSON bodies need the correct header and valid JSON text.",
        "Shell quoting affects what curl actually receives.",
        "Verbose output separates outgoing and incoming headers.",
        "Saved variables and tests make requests repeatable.",
        "Browser-only failures can involve CORS, cookies, or another client difference."
      ],
      "commonMistakes": [
        "Assuming --json validates the body can hide malformed data.",
        "Copying Git Bash quoting into cmd can corrupt JSON.",
        "Treating a successful desktop request as proof that browser access is allowed overlooks CORS.",
        "Sharing verbose output without redacting credentials can expose secrets."
      ],
      "links": [
        {
          "title": "Send API requests and get response data in Postman",
          "url": "https://learning.postman.com/docs/use/send-requests/requests/",
          "kind": "article",
          "language": "English",
          "why": "Introduces the request builder and how to inspect a response."
        }
      ]
    },
    {
      "topicId": "dbg-database",
      "summary": "Inspect the database operation that actually runs, then check how much data it reads. This separates wrong results from slow searches.",
      "syntax": [
        {
          "title": "Enable operation logs and inspect a filter",
          "language": "javascript",
          "code": "function inspectQuery(mongoose, query) {\n  mongoose.set('debug', true);\n  console.log(query.getFilter());\n}",
          "parts": [
            {
              "part": "mongoose.set('debug', true)",
              "meaning": "Print collection operations and their arguments when they run."
            },
            {
              "part": "query.getFilter()",
              "meaning": "Read the current filter, which may change when casting happens."
            }
          ]
        },
        {
          "title": "Read execution statistics or plain results",
          "language": "javascript",
          "code": "async function inspectPlan(query) {\n  return await query.explain('executionStats');\n}\nasync function readPlain(query) {\n  return await query.lean();\n}",
          "parts": [
            {
              "part": "query.explain('executionStats')",
              "meaning": "Return the query plan and execution counts instead of matching records."
            },
            {
              "part": "query.lean()",
              "meaning": "Return plain objects without document methods."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Start with the actual search",
          "points": [
            "A query asks the database for matching stored records. Think of finding a book: both the shelf and the written label must be correct.",
            "A filter is the object describing which records should match. Write the expected filter beside the actual logged filter before changing code.",
            "Enable mongoose.set('debug', true) during diagnosis. It prints the collection, method, and arguments for operations sent to the database.",
            "A collection is a named group of records. The first example uses a saved operation object to inspect its collection and filter safely."
          ]
        },
        {
          "heading": "Check names and types",
          "points": [
            "For an empty result, check spelling, stored types, collection, and database first. A successful operation can still search the wrong place while returning no matching records and reporting no error.",
            "ObjectId is a special identifier type. A string and an ObjectId differ in direct database comparisons, although declared field types can trigger conversion of valid strings.",
            "Casting means converting a value to the declared field type. A CastError reports a failed conversion, including the field and supplied value.",
            "Default model naming normally lowercases and pluralizes the name: User uses users. Explicit collection settings can override this, so inspect the actual collection."
          ]
        },
        {
          "heading": "Inspect what survived",
          "points": [
            "Check the database name in the connection string and any dbName override. Without either, the usual default database is test.",
            "strictQuery controls unknown filter fields. When true, it removes them; when false, it keeps them; the throw setting rejects them.",
            "Removing every condition leaves an empty filter, which can match all records. Missing conditions can therefore widen results rather than empty them.",
            "Log query.getFilter(), then compare it with operation debug output after casting. Inspect stored records using a database viewer or shell, such as Compass or mongosh."
          ]
        },
        {
          "heading": "Read the amount of work",
          "points": [
            "An execution plan describes how records are found. query.explain('executionStats') returns this plan and counts, rather than the usual matching records.",
            "COLLSCAN scans collection records; IXSCAN scans an index, a separate lookup structure. Inspect nested stages because the winning plan can wrap either stage.",
            "totalKeysExamined counts index entries read; totalDocsExamined counts records inspected; nReturned counts results. A large gap suggests checking index suitability and how narrowly the filter matches.",
            "The second example compares fixed counts, like counting shelves searched per book found. Using lean() returns plain objects; it cannot repair a wrong filter."
          ]
        }
      ],
      "terms": [
        {
          "term": "query",
          "meaning": "A query asks the database to find or change records."
        },
        {
          "term": "filter",
          "meaning": "A filter describes which records should match."
        },
        {
          "term": "collection",
          "meaning": "A collection is a named group of stored records."
        },
        {
          "term": "ObjectId",
          "meaning": "ObjectId is a database identifier type distinct from a string."
        },
        {
          "term": "casting",
          "meaning": "Casting converts an input value to the type declared for its field."
        },
        {
          "term": "execution plan",
          "meaning": "An execution plan describes how the database finds matching records."
        }
      ],
      "examples": [
        {
          "title": "Inspect a saved operation",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports saved operation fields; does not connect, cast, or execute queries.\nconst operation = { collection: \"users\", method: \"find\", filter: { active: true } };\nfunction showOperation(entry) {\n  return `${entry.collection}.${entry.method} ${JSON.stringify(entry.filter)}`;\n}\nconsole.log(showOperation(operation));",
          "walkthrough": [
            "Step 1: Read the limits: this inspects saved data without running a database.",
            "Step 2: Store a fake operation with its actual collection and filter.",
            "Step 3: Create a helper to inspect those fields together.",
            "Step 4: Build a readable description so the filter can be compared with expectations.",
            "Step 5: Print the saved operation without claiming this is the exact library log format.",
            "Step 6: The output is \"users.find {\\\"active\\\":true}\"."
          ],
          "output": "users.find {\"active\":true}"
        },
        {
          "title": "Compare saved execution statistics",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports these flat plan fixtures; does not traverse real plans or recommend an index.\nfunction describe(report) {\n  const stats = report.executionStats;\n  const stage = report.queryPlanner.winningPlan.stage;\n  return `${stage}: keys=${stats.totalKeysExamined}, docs=${stats.totalDocsExamined}, returned=${stats.nReturned}`;\n}\nconst scan = { queryPlanner: { winningPlan: { stage: \"COLLSCAN\" } },\n  executionStats: { totalKeysExamined: 0, totalDocsExamined: 120, nReturned: 2 } };\nconst indexed = { queryPlanner: { winningPlan: { stage: \"IXSCAN\" } },\n  executionStats: { totalKeysExamined: 2, totalDocsExamined: 0, nReturned: 2 } };\nconsole.log(describe(scan));\nconsole.log(describe(indexed));",
          "walkthrough": [
            "Step 1: Read the limits: the helper compares fixed statistics only.",
            "Step 2: Create a helper for the two prepared plan reports.",
            "Step 3: Read the execution counts from the report.",
            "Step 4: Read the winning stage from this deliberately flat fixture.",
            "Step 5: Keep all counts visible instead of treating a ratio as a diagnosis.",
            "Step 6: Create a fixture representing a collection scan.",
            "Step 7: Give the scan fixed counts showing many inspections for few matches.",
            "Step 8: Create a simplified index scan fixture for comparison.",
            "Step 9: Represent a covered search that returns results without fetching records.",
            "Step 10: Print the collection scan counts first.",
            "Step 11: Print the index scan counts for the same result count.",
            "Step 12: The output is \"COLLSCAN: keys=0, docs=120, returned=2\\nIXSCAN: keys=2, docs=0, returned=2\"."
          ],
          "output": "COLLSCAN: keys=0, docs=120, returned=2\nIXSCAN: keys=2, docs=0, returned=2"
        }
      ],
      "keyPoints": [
        "Compare the intended filter with the final operation.",
        "Check field types, collection, and database before changing indexes.",
        "Unknown filter fields depend on strictQuery.",
        "Inspect nested winning plan stages and examined counts.",
        "lean() changes returned objects, not matching rules."
      ],
      "commonMistakes": [
        "Assuming every ID string reaches the database unchanged ignores schema casting.",
        "Treating a removed condition as harmless can turn a narrow query into a broad one.",
        "Assuming IXSCAN always means an efficient query ignores the examined counts."
      ],
      "links": [
        {
          "title": "Query Casting",
          "url": "https://mongoosejs.com/docs/tutorials/query_casting.html",
          "kind": "article",
          "language": "English",
          "why": "Small examples explain changing filters, failed conversions, and strictQuery."
        }
      ]
    },
    {
      "topicId": "dbg-async",
      "summary": "Async bugs happen when work finishes later than the code expects, or cannot run yet. Track promises, errors, and execution order separately.",
      "syntax": [
        {
          "title": "Await work inside its error boundary",
          "language": "javascript",
          "code": "async function read(load) {\n  try {\n    return await load();\n  } catch (error) {\n    console.log(error.message);\n    throw error;\n  }\n}",
          "parts": [
            {
              "part": "await load()",
              "meaning": "Wait for fulfillment or throw the rejection inside this try block."
            },
            {
              "part": "throw error",
              "meaning": "Pass the failure onward after recording its message."
            }
          ]
        },
        {
          "title": "Choose ordered or concurrent work",
          "language": "javascript",
          "code": "async function ordered(items, work) {\n  for (const item of items) await work(item);\n}\nasync function concurrent(items, work) {\n  return await Promise.all(items.map(work));\n}",
          "parts": [
            {
              "part": "for (const item of items)",
              "meaning": "Visit each item before moving to the next."
            },
            {
              "part": "Promise.all(items.map(work))",
              "meaning": "Start each operation and collect results in input order."
            }
          ]
        },
        {
          "title": "Race work against a timeout",
          "language": "javascript",
          "code": "async function bounded(work) {\n  let timer;\n  const timeout = new Promise((_, reject) => {\n    timer = setTimeout(() => reject(new Error(\"Timed out\")), 10);\n  });\n  try { return await Promise.race([work, timeout]); }\n  finally { clearTimeout(timer); }\n}",
          "parts": [
            {
              "part": "Promise.race([work, timeout])",
              "meaning": "Settle according to the first input promise that settles."
            },
            {
              "part": "clearTimeout(timer)",
              "meaning": "Remove the pending timeout when the race finishes."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A receipt is not the meal",
          "points": [
            "A promise represents a future result or failure. It resembles a meal receipt: receiving the receipt does not mean dinner is ready for you to eat.",
            "An async function returns a promise, even when its body returns an ordinary value. Await obtains that value after the promise fulfills, allowing dependent statements to use the actual result.",
            "Forgotten await leaves later code holding the receipt. Logging a still-unsettled promise can show Promise { <pending> } instead of the expected value.",
            "Pending means the promise has not settled yet, rather than that the operation has failed. In the first example, a timer keeps the promise pending until its callback supplies dinner."
          ]
        },
        {
          "heading": "Keep failures connected",
          "points": [
            "A rejection is a promise failure. Await the promise inside try so its rejection becomes an error that the matching catch can handle.",
            "Calling an async function inside try without awaiting it does not catch its later rejection. Attach a catch or await the result there.",
            "An unhandled rejection has no timely rejection handler. With the default Node behavior, it becomes an uncaught error and normally exits with code 1.",
            "An unhandledRejection listener changes that default handling; flags can change it too. Handle failures near their cause; an empty catch hides evidence."
          ]
        },
        {
          "heading": "Choose how tasks depend on each other",
          "points": [
            "forEach calls its callback but ignores the returned promise. Awaiting forEach itself does not wait for those async callbacks to finish their work.",
            "Use for...of with await when the next step needs the previous result. This also lets one surrounding try catch a failed step before any later step begins.",
            "Use map with Promise.all when operations can start independently. The returned results follow input order, even when operations finish in another order.",
            "Concurrent means work overlaps while waiting; it does not make ordinary JavaScript execute on separate threads. Promise.all rejects when an input rejects, while other inputs may continue their work."
          ]
        },
        {
          "heading": "Know which queue you are observing",
          "points": [
            "The event loop schedules callbacks when JavaScript can run them. A callback is a function called later for a timer or completed operation, after the current synchronous work finishes.",
            "Microtasks are queued promise callbacks and similar small jobs. After an ordinary Node callback, synchronous work finishes, then nextTick callbacks, then promise microtasks.",
            "Timers run in a later event loop phase, sometimes called macrotasks. This is a useful local ordering, not a universal sequence for everything.",
            "Top-level ES module code already runs through microtask processing, so promise callbacks can precede process.nextTick there. The second example starts inside a timer."
          ]
        },
        {
          "heading": "Separate waiting from blocking",
          "points": [
            "A long synchronous loop blocks the event loop: other callbacks cannot run until it ends. Due timers and incoming requests must keep waiting.",
            "The second example completes a fixed counting loop before any queued callback runs. Its output shows ordering without measuring speed or promising exact timing.",
            "Awaiting a resolved promise does not necessarily give timers a turn. Move heavy computation to worker threads, or split it with suitable scheduling.",
            "A timeout using Promise.race stops waiting for a result when its timer wins. It does not cancel the losing operation or interrupt blocking code, so clear unused timers and consider supported cancellation separately."
          ]
        },
        {
          "heading": "Prevent stale results",
          "points": [
            "A race condition means the result depends on completion order rather than the intended order of user actions. An older search may finish after a newer search and replace the newer answer.",
            "Track a sequence number for each search, and accept only the latest number. The third example forces reversed completion with explicitly controlled promises, making the failure repeatable without timing guesses.",
            "The broken update accepts both answers, leaving the stale value visible. The guarded update checks its number before changing the visible value.",
            "Reproduce async failures with controlled completion and clear ownership of each promise. Keep error handling, cancellation, and result selection as separate decisions."
          ]
        }
      ],
      "terms": [
        {
          "term": "promise",
          "meaning": "A promise represents a future value or failure."
        },
        {
          "term": "pending",
          "meaning": "Pending means a promise has not fulfilled or rejected yet."
        },
        {
          "term": "rejection",
          "meaning": "A rejection is the failure result of a promise."
        },
        {
          "term": "unhandled rejection",
          "meaning": "An unhandled rejection has no rejection handler attached in time."
        },
        {
          "term": "event loop",
          "meaning": "The event loop schedules callbacks when JavaScript can run them."
        },
        {
          "term": "race condition",
          "meaning": "A race condition makes a result depend on the order competing operations finish."
        }
      ],
      "examples": [
        {
          "title": "See the receipt before dinner",
          "language": "javascript",
          "environment": "node",
          "code": "const dinner = new Promise(resolve => {\n  setTimeout(() => resolve(\"dinner\"), 1);\n});\nconsole.log(dinner);\nconsole.log(await dinner);",
          "walkthrough": [
            "Step 1: Create real asynchronous work whose result is not available yet.",
            "Step 2: Resolve on a later timer turn so the first log sees a pending promise.",
            "Step 3: Print the promise itself to expose the forgotten-await symptom.",
            "Step 4: Await the same promise and print its fulfilled value.",
            "Step 5: The output is \"Promise { <pending> }\\ndinner\"."
          ],
          "output": "Promise { <pending> }\ndinner"
        },
        {
          "title": "Observe queues after an ordinary callback",
          "language": "javascript",
          "environment": "node",
          "code": "import process from \"node:process\";\nawait new Promise(resolve => {\n  setTimeout(() => {\n    console.log(\"sync\");\n    process.nextTick(() => console.log(\"nextTick\"));\n    Promise.resolve().then(() => console.log(\"promise\"));\n    setTimeout(() => {\n      console.log(\"timer\");\n      resolve();\n    }, 1);\n    let count = 0;\n    for (let index = 0; index < 3; index++) count++;\n    console.log(`loop ${count}`);\n  }, 1);\n});",
          "walkthrough": [
            "Step 1: Import the process API explicitly for nextTick.",
            "Step 2: Keep the module alive until the ordering demonstration finishes.",
            "Step 3: Start inside an ordinary timer callback to avoid top-level module ordering differences.",
            "Step 4: Show that synchronous code runs first inside this callback.",
            "Step 5: Queue a nextTick callback for after this callback returns.",
            "Step 6: Queue a promise microtask for the same checkpoint.",
            "Step 7: Schedule a later timer rather than racing two independent timer delays.",
            "Step 8: Print only after queued nextTick and promise callbacks have run.",
            "Step 9: Allow the outer await to finish after the final log.",
            "Step 10: Use a fixed small delay without relying on its measured duration.",
            "Step 11: Prepare a deterministic amount of synchronous work.",
            "Step 12: Complete the entire loop before any queued callback can run.",
            "Step 13: Print proof that synchronous work finished before queued work.",
            "Step 14: Schedule the starting callback with a fixed delay.",
            "Step 15: The output is \"sync\\nloop 3\\nnextTick\\npromise\\ntimer\"."
          ],
          "output": "sync\nloop 3\nnextTick\npromise\ntimer"
        },
        {
          "title": "Fix an older answer replacing a newer one",
          "language": "javascript",
          "environment": "node",
          "code": "// Controls two completions; does not send requests or model cancellation.\nlet completeOld, completeNew;\nconst oldAnswer = new Promise(resolve => { completeOld = resolve; });\nconst newAnswer = new Promise(resolve => { completeNew = resolve; });\nlet broken = \"\", fixed = \"\", latest = 0;\nfunction watch(answer) {\n  const sequence = ++latest;\n  return answer.then(value => {\n    broken = value;\n    if (sequence === latest) fixed = value;\n  });\n}\nconst oldDone = watch(oldAnswer);\nconst newDone = watch(newAnswer);\ncompleteNew(\"new\");\nawait newDone;\ncompleteOld(\"old\");\nawait oldDone;\nconsole.log(`broken=${broken}; fixed=${fixed}`);",
          "walkthrough": [
            "Step 1: Read the limits: manually completed promises represent two overlapping searches.",
            "Step 2: Keep controls that will settle each promise in a chosen order.",
            "Step 3: Create the first search with an externally controlled completion.",
            "Step 4: Create the newer search with its own completion control.",
            "Step 5: Track the unguarded value, guarded value, and latest sequence number.",
            "Step 6: Register handlers when a search begins.",
            "Step 7: Assign the next number so newer searches have larger numbers.",
            "Step 8: Run the update only when this answer arrives.",
            "Step 9: Demonstrate the bug by accepting every answer.",
            "Step 10: Apply the fix by accepting only the latest search.",
            "Step 11: Start tracking the older search first.",
            "Step 12: Start tracking the newer search second.",
            "Step 13: Force the newer answer to arrive first.",
            "Step 14: Wait for its handlers before completing the older search.",
            "Step 15: Force the older answer to arrive late.",
            "Step 16: Wait until both update strategies have seen the late answer.",
            "Step 17: Compare the stale result with the protected result.",
            "Step 18: The output is \"broken=old; fixed=new\"."
          ],
          "output": "broken=old; fixed=new"
        }
      ],
      "keyPoints": [
        "Await a promise inside the try that should catch its rejection.",
        "forEach does not wait for async callback results.",
        "Choose ordered awaits for dependencies and Promise.all for independent work.",
        "Distinguish ordinary callback ordering from top-level ES module ordering.",
        "Synchronous work blocks timers; Promise.race does not cancel work.",
        "Guard state updates against stale answers."
      ],
      "commonMistakes": [
        "An empty catch makes a failed operation look successful.",
        "Adding await to forEach does not collect callback promises.",
        "Treating a timeout as cancellation leaves the underlying operation running.",
        "Assuming nextTick always precedes promises ignores ES module evaluation."
      ],
      "links": [
        {
          "title": "The Node.js Event Loop",
          "url": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
          "kind": "article",
          "language": "English",
          "why": "Explains callbacks, timer phases, and nextTick with small examples."
        }
      ]
    },
    {
      "topicId": "dbg-sourcemaps",
      "summary": "Source maps connect positions in built code to the original files. They let error locations lead back to code you can understand.",
      "syntax": [
        {
          "title": "Source map JSON represented as an object",
          "language": "javascript",
          "code": "const map = {\n  version: 3, file: \"bundle.js\",\n  sources: [\"source.js\"], sourcesContent: [\"throw Error();\"],\n  names: [], mappings: \"AAAA\"\n};",
          "parts": [
            {
              "part": "version: 3",
              "meaning": "Declare the source map format version."
            },
            {
              "part": "sources",
              "meaning": "List the original source file paths."
            },
            {
              "part": "mappings",
              "meaning": "Store the encoded connections between generated and original positions."
            }
          ]
        },
        {
          "title": "Build settings and the generated-file comment as a string",
          "language": "javascript",
          "code": "const config = { build: { sourcemap: true } };\nconst hiddenConfig = { build: { sourcemap: \"hidden\" } };\nconst mappingComment = \"//# sourceMappingURL=bundle.js.map\";",
          "parts": [
            {
              "part": "sourcemap: true",
              "meaning": "Produce a separate map during a Vite build."
            },
            {
              "part": "sourcemap: \"hidden\"",
              "meaning": "Produce the map while omitting its reference comment from generated code."
            },
            {
              "part": "//# sourceMappingURL=bundle.js.map",
              "meaning": "Point debugging tools to the map beside the generated script."
            }
          ]
        },
        {
          "title": "Node command represented as a string",
          "language": "javascript",
          "code": "const command = \"node --enable-source-maps bundle.mjs\";\nconst purpose = \"Use available maps in error stack traces\";",
          "parts": [
            {
              "part": "--enable-source-maps",
              "meaning": "Ask Node to use available source maps when reporting stack locations."
            },
            {
              "part": "bundle.mjs",
              "meaning": "Name the generated entry file being executed."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Find the original page",
          "points": [
            "Built code can look like a book squeezed onto one long line. A source map works like an address book for its original pages, helping you find familiar text again.",
            "A build tool prepares files for delivery to a browser or another runtime. It can join several files and minify code, meaning shorten names and remove unnecessary spacing.",
            "This often reduces download size, but makes errors harder to read. The generated code still runs; the original source is a debugging view that helps you locate the statement needing investigation.",
            "A stack trace lists where calls led to an error. at e (app.min.js:1:2345) identifies generated line 1 and column 2345."
          ]
        },
        {
          "heading": "Understand what the map stores",
          "points": [
            "A source map is JSON describing connections between generated positions and original positions. It can identify an original file, line, column, and name.",
            "The version field identifies the format, normally 3. The optional file field names the generated file; sources lists paths to the original files.",
            "sourcesContent can embed original text, while names lists original identifiers used by mappings. An identifier is a code name, such as a variable name.",
            "mappings stores the position connections compactly. The first example reads map metadata; the second decodes a deliberately limited mapping to locate original text without fetching any file."
          ]
        },
        {
          "heading": "Read the compact address list",
          "points": [
            "A segment is one mapping entry. Commas separate segments on the same generated line; semicolons separate generated lines, including lines without entries.",
            "Each segment holds one, four, or five integer values. A one-value segment marks a generated position without an original source location attached, so not every position has a source answer.",
            "Four values describe generated column, source index, original line, and original column. A fifth value gives the name index when a name is supplied, allowing a tool to recover an original identifier.",
            "Base64 VLQ stores signed whole numbers using text characters and flags saying more characters follow. VLQ means variable-length quantity: larger values can need more characters."
          ]
        },
        {
          "heading": "Track changes rather than full addresses",
          "points": [
            "These values generally store changes from earlier values, called deltas. Add each delta to its previous value to recover the actual position or index before looking up the source file.",
            "Generated columns reset at each generated line. Source index, original line, original column, and name index continue from their previous occurrences across lines.",
            "Map line and column values start at zero, while displayed stack locations commonly start at one. Convert carefully before comparing a stack with a map.",
            "The second example supports one four-value segment with single-character integers. It rejects larger encodings rather than pretending to implement the whole format."
          ]
        },
        {
          "heading": "Use the real debugging view",
          "points": [
            "A generated script can end with //# sourceMappingURL=app.js.map. This comment tells debugging tools where the matching map can be found.",
            "Open DevTools Settings > Preferences > Sources and check JavaScript source maps. In Sources, open the original file shown through the loaded map.",
            "The address-book connection also makes stack links point back to original lines. The runtime continues executing generated code while you inspect those original locations.",
            "Vite generates production maps with build.sourcemap set to true. Node uses available maps for stack traces when started with --enable-source-maps."
          ]
        },
        {
          "heading": "Check matching files and visibility",
          "points": [
            "A map must belong to the exact generated build, even when two builds use the same output filename. A stale map resembles an address book from a previous edition and can identify the wrong line.",
            "The third example compares fake build labels before choosing a map. Real deployments should keep their generated files and corresponding maps together by release.",
            "Public maps may reveal source text through sourcesContent or reachable source paths. Hidden maps omit the reference comment, but remain readable if publicly served.",
            "An error tracker is a service that collects failures and resolves stack positions. Upload matching maps privately there and exclude them from public hosting, including old deployment folders that might remain reachable."
          ]
        }
      ],
      "terms": [
        {
          "term": "minify",
          "meaning": "To minify code is to shorten it while keeping its intended behavior."
        },
        {
          "term": "source map",
          "meaning": "A source map connects generated code positions to original source positions."
        },
        {
          "term": "stack trace",
          "meaning": "A stack trace lists the call locations leading to an error."
        },
        {
          "term": "segment",
          "meaning": "A segment is one entry in a source map mappings string."
        },
        {
          "term": "Base64 VLQ",
          "meaning": "Base64 VLQ stores signed integer values in a variable number of text characters."
        },
        {
          "term": "delta",
          "meaning": "A delta is the change from a previously stored value."
        }
      ],
      "examples": [
        {
          "title": "Read the original file list",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports map metadata; does not decode positions or load external files.\nconst map = { version: 3, file: \"bundle.js\", sources: [\"source.js\"],\n  sourcesContent: [\"const total = 4;\"], names: [\"total\"], mappings: \"AAAAA\" };\nconsole.log(`${map.file} -> ${map.sources[0]}`);\nconsole.log(map.sourcesContent[0]);",
          "walkthrough": [
            "Step 1: Read the limits: this inspects a fixed map object only.",
            "Step 2: Describe one generated file and its original file.",
            "Step 3: Embed original text, one name, and a mapping entry.",
            "Step 4: Print which original file belongs to the generated file.",
            "Step 5: Print the embedded source text to show what a public map can expose.",
            "Step 6: The output is \"bundle.js -> source.js\\nconst total = 4;\"."
          ],
          "output": "bundle.js -> source.js\nconst total = 4;"
        },
        {
          "title": "Decode one restricted mapping",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports one four-field segment with single-character VLQs; no multi-segment or multi-character decoding.\nconst alphabet = \"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/\";\nfunction decodeFour(segment) {\n  if (segment.length !== 4) throw new Error(\"Four digits required\");\n  return [...segment].map(character => {\n    const digit = alphabet.indexOf(character);\n    if (digit < 0 || digit >= 32 || digit === 1) throw new Error(\"Unsupported digit\");\n    const magnitude = digit >> 1;\n    return digit & 1 ? -magnitude : magnitude;\n  });\n}\nconst map = { version: 3, sources: [\"source.js\"],\n  sourcesContent: [\"const total = 4;\\nthrow Error(total);\"], names: [], mappings: \"AACA\" };\nconst [generatedColumn, source, line, column] = decodeFour(map.mappings);\nconsole.log(`generated 1:${generatedColumn + 1} -> ${map.sources[source]}:${line + 1}:${column + 1}`);\nconsole.log(map.sourcesContent[source].split(\"\\n\")[line]);",
          "walkthrough": [
            "Step 1: Read the restricted scope before using the decoder.",
            "Step 2: Store the Base64 digit alphabet used by mapping values.",
            "Step 3: Create a decoder for this single, initial segment only.",
            "Step 4: Reject input outside the supported four-value shape.",
            "Step 5: Decode each independent single-character value.",
            "Step 6: Find the integer encoded by the current Base64 character.",
            "Step 7: Reject invalid digits, continuation digits, and the special negative-zero encoding.",
            "Step 8: Remove the low sign bit to recover the magnitude.",
            "Step 9: Apply the sign bit to produce a signed delta.",
            "Step 10: Create a map containing exactly one supported mapping segment.",
            "Step 11: Map the generated start to the second original line using an original-line delta.",
            "Step 12: Decode initial deltas, whose previous values are all zero.",
            "Step 13: Convert zero-based values into a readable location with one-based line and column.",
            "Step 14: Print the original line selected by the decoded position.",
            "Step 15: The output is \"generated 1:1 -> source.js:2:1\\nthrow Error(total);\"."
          ],
          "output": "generated 1:1 -> source.js:2:1\nthrow Error(total);"
        },
        {
          "title": "Reject a stale map before using its location",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports fake release labels and predecoded exact entries; does not decode mappings or parse arbitrary stacks.\nconst deployed = { release: \"fake-new\", file: \"bundle.js\" };\nconst stale = { release: \"fake-old\", generatedFile: \"bundle.js\", source: \"old.js\", line: 7 };\nfunction chooseLocation(build, entry) {\n  if (build.release !== entry.release || build.file !== entry.generatedFile) return \"map mismatch\";\n  return `${entry.source}:${entry.line}`;\n}\nconsole.log(chooseLocation(deployed, stale));\nconst matching = { release: \"fake-new\", generatedFile: \"bundle.js\", source: \"source.js\", line: 2 };\nconsole.log(chooseLocation(deployed, matching));",
          "walkthrough": [
            "Step 1: Read the limits: release labels are deployment metadata, outside the map format.",
            "Step 2: Identify the generated file and its fake release label.",
            "Step 3: Create a stale predecoded mapping that happens to share the filename.",
            "Step 4: Create a lookup that checks build identity before trusting a location.",
            "Step 5: Reject a mapping from a different release or generated file.",
            "Step 6: Return the original location only after identity checks pass.",
            "Step 7: Show that matching filenames alone do not make an old map valid.",
            "Step 8: Use the mapping metadata belonging to the deployed release.",
            "Step 9: Print the accepted original location after correcting the map choice.",
            "Step 10: The output is \"map mismatch\\nsource.js:2\"."
          ],
          "output": "map mismatch\nsource.js:2"
        }
      ],
      "keyPoints": [
        "Generated code runs while maps provide original debugging locations.",
        "Keep generated files and maps from the same release together.",
        "Mappings use segments, signed deltas, and Base64 VLQ.",
        "Only generated columns reset at each generated line.",
        "Enable source maps in DevTools or use the Node flag.",
        "Hidden comments do not make publicly served maps private."
      ],
      "commonMistakes": [
        "Using a map from another build can produce a convincing but wrong location.",
        "Treating zero-based map positions as one-based shifts the location.",
        "Assuming hidden maps are inaccessible confuses missing comments with private hosting."
      ],
      "links": [
        {
          "title": "Debug your original code instead of deployed with source maps",
          "url": "https://developer.chrome.com/docs/devtools/javascript/source-maps/",
          "kind": "article",
          "language": "English",
          "why": "Shows how to enable maps and open original source files."
        }
      ]
    },
    {
      "topicId": "dbg-logs",
      "summary": "Structured logs make failures searchable. A request ID connects the lines produced while one request moves through several parts of a system.",
      "syntax": [
        {
          "title": "Write one structured record per line",
          "language": "javascript",
          "code": "const entry = { time: \"2000-01-01T00:00:00Z\", level: \"info\",\n  message: \"request in\", requestId: \"fake-request-A\" };\nconsole.log(JSON.stringify(entry));",
          "parts": [
            {
              "part": "JSON.stringify(entry)",
              "meaning": "Turn the record into one JSON string for one log line."
            },
            {
              "part": "requestId",
              "meaning": "Connect this record to other records for the same request."
            }
          ]
        },
        {
          "title": "Keep request context across awaits",
          "language": "javascript",
          "code": "import { AsyncLocalStorage } from \"node:async_hooks\";\nconst context = new AsyncLocalStorage();\nawait context.run({ requestId: \"fake-request-A\" }, async () => {\n  await Promise.resolve();\n  console.log(context.getStore().requestId);\n});",
          "parts": [
            {
              "part": "context.run",
              "meaning": "Start work with a store available to async operations created inside it."
            },
            {
              "part": "context.getStore()",
              "meaning": "Read the store belonging to the current async context."
            }
          ]
        },
        {
          "title": "Request ID header and level setting represented as strings",
          "language": "javascript",
          "code": "const header = \"x-request-id: fake-request-A\";\nconst setting = \"LOG_LEVEL=info\";",
          "parts": [
            {
              "part": "x-request-id",
              "meaning": "Name a conventional header carrying a request identifier."
            },
            {
              "part": "LOG_LEVEL=info",
              "meaning": "Configure a logger to retain info and higher severity records when it supports this setting."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Give each journey a label",
          "points": [
            "Reading mixed logs resembles sorting parcels without tracking labels. A request ID, also called a correlation ID, uniquely labels one request as it moves through functions.",
            "A structured log is a record with named fields, usually one JSON object per line. Consistent fields let tools filter instead of guessing from sentences.",
            "Useful fields include time, level, message, and requestId. A userId field needs a privacy reason; leave personal data out of diagnostic records.",
            "The first example filters fixed records by severity. The second carries the same tracking label through awaits, connecting the parcel comparison to real code."
          ]
        },
        {
          "heading": "Choose signal over noise",
          "points": [
            "A log level marks importance. error records failure, warn records concern, info records normal milestones, and debug records detailed diagnostic evidence.",
            "A threshold is the lowest retained importance. A logger configured through LOG_LEVEL can suppress debug while keeping info, warn, and error.",
            "LOG_LEVEL is a convention understood by configured logging code, not an automatic Node switch. Confirm the logger actually reads it before trusting silence.",
            "Log boundaries: request in, request out, calls to other services, and errors with their stack trace. Avoid logging every statement or entire payloads."
          ]
        },
        {
          "heading": "Carry context with the work",
          "points": [
            "The edge is where a request first enters your system. Create its ID there, or accept a validated x-request-id from a trusted sender.",
            "Forward the ID to downstream services and include it on response headers. A user can then report the identifier without sharing sensitive request content.",
            "AsyncLocalStorage keeps a store for related async operations. Start each request with run, then read its ID using getStore after awaits.",
            "The store follows async work created inside run; it is not a global current-request variable. Separate stores prevent overlapping requests from sharing one mutable identifier."
          ]
        },
        {
          "heading": "Follow the recorded trail",
          "points": [
            "In your hosting dashboard, open the service and its Logs page. Use its search and filters to narrow the stream to relevant records.",
            "Filter by one requestId, then order records by time. Follow route, service, and database boundaries to find the last successful step.",
            "Clocks on separate machines can disagree, so timestamps alone do not prove cause. Use the ID, operation names, and error details together.",
            "Keep secrets, tokens, and personal data out of logs. Use explicit allowed fields; removing a password field alone can miss sensitive nested values."
          ]
        }
      ],
      "terms": [
        {
          "term": "request ID",
          "meaning": "A request ID is a unique label connecting records produced for one request."
        },
        {
          "term": "structured log",
          "meaning": "A structured log stores an event in named fields that tools can search."
        },
        {
          "term": "log level",
          "meaning": "A log level describes the importance of a recorded event."
        },
        {
          "term": "threshold",
          "meaning": "A threshold is the lowest importance a logger keeps."
        },
        {
          "term": "edge",
          "meaning": "The edge is the entry point where a request first reaches your system."
        },
        {
          "term": "AsyncLocalStorage",
          "meaning": "AsyncLocalStorage keeps a store available to async work created within its context."
        }
      ],
      "examples": [
        {
          "title": "Keep important structured records",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports these fixed levels; does not read environment variables or implement a full logger.\nconst rank = { debug: 10, info: 20, warn: 30, error: 40 };\nconst minimum = \"info\";\nconst entries = [{ level: \"debug\", message: \"filter built\" }, { level: \"error\", message: \"lookup failed\" }];\nfor (const entry of entries) {\n  if (rank[entry.level] >= rank[minimum]) console.log(JSON.stringify(entry));\n}",
          "walkthrough": [
            "Step 1: Read the limits: this is a small severity filter.",
            "Step 2: Assign ordered ranks so higher severity has a larger value.",
            "Step 3: Choose the threshold explicitly for deterministic output.",
            "Step 4: Prepare one detailed event and one failure without personal data.",
            "Step 5: Inspect each prepared record in order.",
            "Step 6: Print one JSON line only when the record meets the threshold.",
            "Step 7: The output is \"{\\\"level\\\":\\\"error\\\",\\\"message\\\":\\\"lookup failed\\\"}\"."
          ],
          "output": "{\"level\":\"error\",\"message\":\"lookup failed\"}"
        },
        {
          "title": "Keep one ID through the request path",
          "language": "javascript",
          "environment": "node",
          "code": "import { AsyncLocalStorage } from \"node:async_hooks\";\nconst context = new AsyncLocalStorage();\nfunction log(message) {\n  const requestId = context.getStore().requestId;\n  console.log(JSON.stringify({ time: \"2000-01-01T00:00:00Z\", level: \"info\", message, requestId }));\n}\nasync function service() {\n  await Promise.resolve();\n  log(\"service\");\n  await Promise.resolve();\n  log(\"database boundary\");\n}\nawait context.run({ requestId: \"fake-request-A\" }, async () => {\n  log(\"request in\");\n  await service();\n  log(\"request out\");\n});",
          "walkthrough": [
            "Step 1: Import real async context storage from Node.",
            "Step 2: Create storage that keeps related work connected.",
            "Step 3: Create a logging function without a requestId argument.",
            "Step 4: Read the identifier from the current request context.",
            "Step 5: Print a structured record with a fixed timestamp and the inherited ID.",
            "Step 6: Represent a service called by a route without making external calls.",
            "Step 7: Cross an async boundary to exercise context propagation.",
            "Step 8: Record the service boundary with the same inherited ID.",
            "Step 9: Cross another async boundary before the database boundary record.",
            "Step 10: Record where database work would begin without opening a connection.",
            "Step 11: Start request work with an obviously fake fixed ID instead of generating one.",
            "Step 12: Record entry into the request path.",
            "Step 13: Wait for all service records before logging the response.",
            "Step 14: Record request completion with the same tracking label.",
            "Step 15: The output is \"{\\\"time\\\":\\\"2000-01-01T00:00:00Z\\\",\\\"level\\\":\\\"info\\\",\\\"message\\\":\\\"request in\\\",\\\"requestId\\\":\\\"fake-request-A\\\"}\\n{\\\"time\\\":\\\"2000-01-01T00:00:00Z\\\",\\\"level\\\":\\\"info\\\",\\\"message\\\":\\\"service\\\",\\\"requestId\\\":\\\"fake-request-A\\\"}\\n{\\\"time\\\":\\\"2000-01-01T00:00:00Z\\\",\\\"level\\\":\\\"info\\\",\\\"message\\\":\\\"database boundary\\\",\\\"requestId\\\":\\\"fake-request-A\\\"}\\n{\\\"time\\\":\\\"2000-01-01T00:00:00Z\\\",\\\"level\\\":\\\"info\\\",\\\"message\\\":\\\"request out\\\",\\\"requestId\\\":\\\"fake-request-A\\\"}\"."
          ],
          "output": "{\"time\":\"2000-01-01T00:00:00Z\",\"level\":\"info\",\"message\":\"request in\",\"requestId\":\"fake-request-A\"}\n{\"time\":\"2000-01-01T00:00:00Z\",\"level\":\"info\",\"message\":\"service\",\"requestId\":\"fake-request-A\"}\n{\"time\":\"2000-01-01T00:00:00Z\",\"level\":\"info\",\"message\":\"database boundary\",\"requestId\":\"fake-request-A\"}\n{\"time\":\"2000-01-01T00:00:00Z\",\"level\":\"info\",\"message\":\"request out\",\"requestId\":\"fake-request-A\"}"
        }
      ],
      "keyPoints": [
        "Use one JSON object per log line with stable field names.",
        "Set and verify a severity threshold in your logger.",
        "Create or validate a request ID at entry, then return and forward it.",
        "Use AsyncLocalStorage to preserve context across related awaits.",
        "Filter by ID and inspect boundaries to locate the failing step.",
        "Record only allowed diagnostic fields."
      ],
      "commonMistakes": [
        "One global requestId variable mixes overlapping requests.",
        "Logging every line hides useful boundaries in noise.",
        "Assuming LOG_LEVEL changes console.log automatically leaves unwanted logs visible."
      ],
      "links": [
        {
          "title": "Logs in the Render Dashboard",
          "url": "https://render.com/docs/logging",
          "kind": "article",
          "language": "English",
          "why": "Explains where service logs appear and how to search and filter them."
        }
      ]
    },
    {
      "topicId": "dbg-cors-auth",
      "summary": "A failed signed-in request can involve browser permissions, cookie rules, or server decisions. Inspect each layer before choosing a fix.",
      "syntax": [
        {
          "title": "Credentialed response headers represented as strings",
          "language": "javascript",
          "code": "const allowOrigin = \"Access-Control-Allow-Origin: https://client.invalid\";\nconst allowCredentials = \"Access-Control-Allow-Credentials: true\";\nconst vary = \"Vary: Origin\";",
          "parts": [
            {
              "part": "https://client.invalid",
              "meaning": "Match the trusted requesting origin exactly, including its scheme and any port."
            },
            {
              "part": "Access-Control-Allow-Credentials: true",
              "meaning": "Allow the browser to share this response for a credentialed request."
            },
            {
              "part": "Vary: Origin",
              "meaning": "Keep origin-dependent responses distinct in shared caches."
            }
          ]
        },
        {
          "title": "Fetch settings and a cookie header represented without a request",
          "language": "javascript",
          "code": "const options = { credentials: \"include\" };\nconst cookie = \"Set-Cookie: fake_session=FAKE_ONLY; Path=/api/auth; Secure; HttpOnly; SameSite=None\";",
          "parts": [
            {
              "part": "credentials: \"include\"",
              "meaning": "Allow eligible cookies on a cross-origin fetch request."
            },
            {
              "part": "Path=/api/auth",
              "meaning": "Limit cookie sending to this matching path and its subpaths."
            },
            {
              "part": "SameSite=None",
              "meaning": "Permit cross-site cookie use, subject to Secure and other browser policies."
            }
          ]
        },
        {
          "title": "Diagnostic curl command represented as a string",
          "language": "javascript",
          "code": "const command = \"curl -i https://api.invalid/account\";\nconst purpose = \"Inspect a test response outside browser CORS enforcement\";",
          "parts": [
            {
              "part": "curl -i",
              "meaning": "Include response headers when inspecting an authorized test endpoint."
            },
            {
              "part": "https://api.invalid/account",
              "meaning": "Stand for your own test endpoint; this example sends no request."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Separate the doors",
          "points": [
            "Think of a building with several doors. Browser permission, cookie delivery, and server permission are separate checks; passing one does not pass all.",
            "An origin combines scheme, host, and port. CORS, or cross-origin resource sharing, controls whether browser code may read a response from another origin.",
            "For No 'Access-Control-Allow-Origin' header, inspect Network status first. A server failure, such as 500, or proxy error page may lack that header and hide the underlying cause.",
            "A preflight is an OPTIONS permission check before certain cross-origin requests. A 404 or 401 response fails it; inspect that request separately."
          ]
        },
        {
          "heading": "Check browser permission",
          "points": [
            "Credentials include cookies or authentication information. For credentialed reads, Access-Control-Allow-Origin must match the requesting origin exactly, and Access-Control-Allow-Credentials must be true.",
            "A wildcard origin is refused with credentials included. The first example models just this header check, not every CORS rule or preflight requirement.",
            "A development proxy forwards local requests through the development server, allowing same-origin browser calls. Use the configuration guide for your existing build setup."
          ]
        },
        {
          "heading": "Check cookie delivery",
          "points": [
            "A cookie is browser-stored data sent with eligible requests. SameSite limits cross-site sending; a site differs from an origin, so inspect both.",
            "Secure normally requires HTTPS, with browser exceptions for local development. Domain and path must match; Path=/api/auth matches that path and its subpaths.",
            "Cross-origin fetch needs credentials: include for eligible cookies. Mixing localhost with 127.0.0.1 changes the host and site; browser cookie restrictions still apply.",
            "Open DevTools, click Network, select the request, and open Cookies. Hover its information icon for a blocked response cookie reason; check request cookies too."
          ]
        },
        {
          "heading": "Read server evidence",
          "points": [
            "Authentication checks identity; authorization checks permission. A 401 usually means missing, expired, or invalid credentials; a 403 indicates refusal, often insufficient permission.",
            "Read response messages such as Token expired or Invalid token. A JWT is a compact token; its payload uses base64url, a URL-safe text encoding, and can contain exp.",
            "exp gives expiry in seconds since the Unix epoch, a standard clock starting point. Decoding does not verify the signature, a proof of authenticity; the second example only inspects an obviously fake payload.",
            "Compare an authorized test using curl with the browser result. The curl tool does not enforce browser CORS; compare equivalent credentials before blaming browser rules."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "If Network shows a server failure, investigate server logs first. If OPTIONS fails, check its route and permission headers before debugging the later request.",
            "If a cookie is absent, inspect its blocked reason and fetch settings. If credentials arrived, use the response message to investigate identity or permission.",
            "Interview rule: follow status, headers, cookies, then identity evidence. Change the door that failed, and repeat the same request to confirm the result."
          ]
        }
      ],
      "terms": [
        {
          "term": "origin",
          "meaning": "An origin is the combination of a scheme, host, and port."
        },
        {
          "term": "CORS",
          "meaning": "CORS is the browser protocol controlling script access to responses from another origin."
        },
        {
          "term": "preflight",
          "meaning": "A preflight is an OPTIONS request checking permission before certain cross-origin requests."
        },
        {
          "term": "cookie",
          "meaning": "A cookie is browser-stored data sent with requests that meet its rules."
        },
        {
          "term": "authentication",
          "meaning": "Authentication checks the identity represented by supplied credentials."
        },
        {
          "term": "authorization",
          "meaning": "Authorization checks whether an identity may perform an action."
        }
      ],
      "examples": [
        {
          "title": "Check credentialed sharing headers",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports a credentialed origin/header check only; not preflight, cookies, redirects, or full CORS.\nfunction canShare(origin, headers) {\n  return headers[\"access-control-allow-origin\"] === origin && headers[\"access-control-allow-credentials\"] === \"true\";\n}\nconst headers = { \"access-control-allow-origin\": \"*\", \"access-control-allow-credentials\": \"true\" };\nconsole.log(canShare(\"https://client.invalid\", headers));\nheaders[\"access-control-allow-origin\"] = \"https://client.invalid\";\nconsole.log(canShare(\"https://client.invalid\", headers));",
          "walkthrough": [
            "Step 1: Read the limits: this helper checks two response headers only.",
            "Step 2: Create a restricted check for a request whose credentials mode is include.",
            "Step 3: Require an exact origin and the exact lowercase string true.",
            "Step 4: Prepare the invalid wildcard combination for a credentialed request.",
            "Step 5: Show that credentials cannot use the wildcard origin.",
            "Step 6: Replace the wildcard with the fixed allowed origin.",
            "Step 7: Show that the two supported header checks now pass.",
            "Step 8: The output is \"false\\ntrue\"."
          ],
          "output": "false\ntrue"
        },
        {
          "title": "Inspect a cookie path and a fake token expiry",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports RFC cookie path matching and fake payload decoding; no signature, domain, Secure, or SameSite validation.\nfunction pathMatches(cookiePath, requestPath) {\n  return requestPath === cookiePath || (requestPath.startsWith(cookiePath) &&\n    (cookiePath.endsWith(\"/\") || requestPath[cookiePath.length] === \"/\"));\n}\nconsole.log(`auth child: ${pathMatches(\"/api/auth\", \"/api/auth/me\")}`);\nconsole.log(`lookalike: ${pathMatches(\"/api/auth\", \"/api/authors\")}`);\nconst payload = Buffer.from(JSON.stringify({ sub: \"FAKE_USER\", exp: 100 }), \"utf8\").toString(\"base64url\");\nconst fakeToken = `FAKE_HEADER.${payload}.FAKE_SIGNATURE`;\nconst decoded = JSON.parse(Buffer.from(fakeToken.split(\".\")[1], \"base64url\").toString(\"utf8\"));\nconst fakeNowSeconds = 101;\nconsole.log(`expired: ${fakeNowSeconds >= decoded.exp}`);\nconsole.log(\"decoded only; signature not verified\");",
          "walkthrough": [
            "Step 1: Read the limits: these helpers inspect two clues without authenticating anyone.",
            "Step 2: Create a helper for the cookie path-match rule only.",
            "Step 3: Accept equality or a prefix that also passes the boundary rule.",
            "Step 4: Require a slash boundary so similarly named paths do not accidentally match.",
            "Step 5: Check a real subpath of the cookie path.",
            "Step 6: Check a similar prefix that is not a matching path.",
            "Step 7: Encode an obviously fake payload with a fixed expiry value.",
            "Step 8: Build deliberately invalid token text for inspection only.",
            "Step 9: Decode the payload as UTF-8 JSON without claiming the token is valid.",
            "Step 10: Use a fixed pretend time rather than reading the current clock.",
            "Step 11: Check whether the pretend time has reached or passed expiry.",
            "Step 12: State the limit so decoding is not confused with authentication.",
            "Step 13: The output is \"auth child: true\\nlookalike: false\\nexpired: true\\ndecoded only; signature not verified\"."
          ],
          "output": "auth child: true\nlookalike: false\nexpired: true\ndecoded only; signature not verified"
        }
      ],
      "keyPoints": [
        "Inspect Network status before treating every browser message as a CORS configuration bug.",
        "Inspect OPTIONS separately from the intended request.",
        "Credentialed sharing requires an exact origin and an explicit true credential header.",
        "Cookie rules and fetch credentials control whether cookies travel.",
        "Read 401 and 403 response details alongside server evidence.",
        "JWT decoding reveals claims but does not verify authenticity."
      ],
      "commonMistakes": [
        "Adding a wildcard origin does not fix credentialed response sharing.",
        "Changing CORS headers does not repair a cookie path mismatch.",
        "Decoding a token without verifying it does not prove the token is trustworthy."
      ],
      "links": [
        {
          "title": "Network features reference",
          "url": "https://developer.chrome.com/docs/devtools/network/reference/",
          "kind": "article",
          "language": "English",
          "why": "Shows where to inspect request status, headers, cookies, and blocked cookie reasons."
        }
      ]
    },
    {
      "topicId": "dbg-memory",
      "summary": "Memory tools find values that stay alive unnecessarily. CPU tools show where execution time goes.",
      "syntax": [
        {
          "title": "Node inspection and CPU recording commands as text",
          "language": "javascript",
          "code": "const inspect = \"node --inspect server.mjs\";\nconst profile = \"node --cpu-prof server.mjs\";",
          "parts": [
            {
              "part": "--inspect",
              "meaning": "Enables the debugger so local developer tools can connect."
            },
            {
              "part": "--cpu-prof",
              "meaning": "Writes a CPU profile when the process exits."
            },
            {
              "part": "server.mjs",
              "meaning": "Names the program you want to inspect."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Find what stays alive",
          "points": [
            "A memory leak resembles a cupboard you never empty: unused objects stay referenced, so the garbage collector cannot free them.",
            "The garbage collector frees unreachable objects. Repeated actions or requests that keep increasing memory suggest a leak; the example compares invented sizes.",
            "Check unremoved event listeners, uncleared timers, growing global arrays or caches, closures holding large objects, and detached DOM nodes kept by JavaScript.",
            "In DevTools, open Memory, select Heap snapshot and a JavaScript VM instance, then click Take snapshot. Compare snapshots before and after repeated work."
          ]
        },
        {
          "heading": "Read size and time",
          "points": [
            "A heap snapshot lists live objects. Shallow size covers an object itself; retained size includes dependents that become unreachable when it disappears.",
            "Allocation instrumentation on timeline records allocations over time. Node --inspect allows the same Memory tools; snapshots pause execution and may require substantial memory.",
            "In Performance, click Record, repeat the action, then click Stop. A flame chart shows timed frames; wider frames cover more time.",
            "Stack depth runs vertically; direction depends on the viewer. Self time excludes child calls; inspect wide frames, or record Node with --cpu-prof."
          ]
        }
      ],
      "terms": [
        {
          "term": "memory leak",
          "meaning": "A memory leak keeps references to objects that are no longer needed."
        },
        {
          "term": "garbage collector",
          "meaning": "The garbage collector reclaims memory occupied by unreachable objects."
        },
        {
          "term": "heap snapshot",
          "meaning": "A heap snapshot records live objects and their memory relationships."
        },
        {
          "term": "self time",
          "meaning": "Self time is execution time in a frame excluding its child calls."
        }
      ],
      "examples": [
        {
          "title": "Compare invented retained sizes",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from \"node:assert/strict\";\nconst before = { retained: 40 };\nconst after = { retained: 100 };\n// Subtracts invented snapshot totals only; does not model reachability or real memory.\nconst growth = (start, end) => end.retained - start.retained;\nassert.equal(growth(before, after), 60);\nconsole.log(\"retained growth:\", growth(before, after));",
          "walkthrough": [
            "Step 1: Import a built-in check for the comparison arithmetic.",
            "Step 2: Set a small invented retained size before an action.",
            "Step 3: Set a larger invented retained size after the same action.",
            "Step 4: Explain why the helper cannot prove a real leak.",
            "Step 5: Calculate how much the saved totals increased.",
            "Step 6: Verify the arithmetic using the fixed inputs.",
            "Step 7: Print the invented growth without measuring process memory.",
            "Step 8: The output is \"retained growth: 60\"."
          ],
          "output": "retained growth: 60"
        }
      ],
      "keyPoints": [
        "Rising memory after repeated work is evidence to investigate, rather than proof from one reading.",
        "Retained size depends on reachability; shared dependents may remain alive through another reference.",
        "Remove event listeners and clear timers when their owner is finished.",
        "A closure can keep values from its surrounding function alive after that function returns.",
        "Detached DOM nodes are page elements removed from the document but still referenced.",
        "By default, more than ten listeners for one event on one EventEmitter triggers MaxListenersExceededWarning; this is a warning, not a hard limit."
      ],
      "commonMistakes": [
        "Raising the listener warning threshold without finding retained listeners can hide a leak.",
        "Treating a wide parent frame as self time ignores work done by its children.",
        "Comparing snapshots from different workloads can make normal growth look like a leak."
      ],
      "links": [
        {
          "title": "Fix memory problems",
          "url": "https://developer.chrome.com/docs/devtools/memory-problems",
          "kind": "article",
          "language": "English",
          "why": "Explains memory growth, detached elements and recordings with practical pictures."
        }
      ]
    },
    {
      "topicId": "dbg-env",
      "summary": "A bug that appears in one place points to a difference in inputs or setup. Compare those differences before changing working code.",
      "syntax": [
        {
          "title": "Environment access and explicit date formatting",
          "language": "javascript",
          "code": "const mode = process.env.NODE_ENV;\nconst date = new Date(\"2024-01-01T00:00:00Z\");\nconst format = new Intl.DateTimeFormat(\"en-GB\", { timeZone: \"UTC\", dateStyle: \"short\" });",
          "parts": [
            {
              "part": "process.env.NODE_ENV",
              "meaning": "Reads the selected runtime mode; missing values are undefined."
            },
            {
              "part": "\"en-GB\"",
              "meaning": "Chooses a specific locale instead of the machine default."
            },
            {
              "part": "timeZone: \"UTC\"",
              "meaning": "Chooses one time zone so formatting does not depend on the machine."
            }
          ]
        },
        {
          "title": "Comparison commands as JavaScript text",
          "language": "javascript",
          "code": "const version = \"node -v\";\nconst install = \"npm ci\";\nconst build = \"npm run build\";\nconst preview = \"npm run preview\";",
          "parts": [
            {
              "part": "node -v",
              "meaning": "Prints the Node version for comparison."
            },
            {
              "part": "npm ci",
              "meaning": "Installs from a matching lockfile without rewriting it."
            },
            {
              "part": "npm run build",
              "meaning": "Runs the production build script defined by the project."
            },
            {
              "part": "npm run preview",
              "meaning": "Runs a preview script when the project defines one."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Compare the ingredients",
          "points": [
            "Different environments resemble kitchens with different ingredients. An environment is the runtime setup; a matching recipe can still produce different results.",
            "Compare Node versions, operating systems and environment variables, named setup values. Missing variables are undefined; an empty string is present but empty.",
            "Compare NODE_ENV and builds: production often minifies code, making it smaller. StrictMode can run effect setup twice, with cleanup between runs, during development only.",
            "Compare filename casing: typical Linux filesystems distinguish Home.jsx from home.jsx; typical Windows filesystems do not. The example compares fixed setup values."
          ]
        },
        {
          "heading": "Reproduce the other setup",
          "points": [
            "Check line endings, CRLF versus LF, plus time zones and locale, the regional formatting rules. Format dates with an explicit zone and locale.",
            "Compare ports and hosts: localhost addresses this machine; 0.0.0.0 binds all IPv4 interfaces. Check database contents, saved caches and old builds too.",
            "Print node -v and selected nonsecret variables; compare configuration files using a diff, which shows changed lines. Read exact versions from CI logs.",
            "CI means automated checks. Use npm ci with the lockfile, build and preview locally, then reproduce inside Docker; keep fake placeholders in .env.example."
          ]
        }
      ],
      "terms": [
        {
          "term": "environment",
          "meaning": "An environment is the setup in which a program runs."
        },
        {
          "term": "environment variable",
          "meaning": "An environment variable is a named setup value available to a process."
        },
        {
          "term": "locale",
          "meaning": "A locale selects regional rules for formatting values."
        },
        {
          "term": "CI",
          "meaning": "CI runs automated checks when code changes."
        }
      ],
      "examples": [
        {
          "title": "Find empty and absent settings",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from \"node:assert/strict\";\nconst local = { NODE_ENV: \"development\", FAKE_LABEL: \"\" };\nconst production = { NODE_ENV: \"production\" };\n// Compares own string-valued settings only; does not read real variables or secrets.\nconst describe = value => value === undefined ? \"missing\" : JSON.stringify(value);\nassert.notEqual(local.FAKE_LABEL, production.FAKE_LABEL);\nconsole.log(\"local:\", describe(local.FAKE_LABEL));\nconsole.log(\"production:\", describe(production.FAKE_LABEL));",
          "walkthrough": [
            "Step 1: Import a built-in check so empty and absent values stay distinct.",
            "Step 2: Define fixed local settings containing one empty string.",
            "Step 3: Define fixed production settings without the label.",
            "Step 4: Limit the helper to fake configuration records.",
            "Step 5: Show absent values differently from empty strings.",
            "Step 6: Verify that the empty label differs from the missing one.",
            "Step 7: Print the empty local value with visible quotes.",
            "Step 8: Print the missing production value.",
            "Step 9: The output is \"local: \\\"\\\"\\nproduction: missing\"."
          ],
          "output": "local: \"\"\nproduction: missing"
        }
      ],
      "keyPoints": [
        "Check exact Node and dependency versions in local output and CI logs.",
        "A lockfile records dependency selections; npm ci requires consistency with package.json.",
        "With a bundler that resolves JSX extensions, import ./home may find Home.jsx on typical Windows but fail on Linux.",
        "Match filename case everywhere; filesystem settings can change the usual operating-system behavior.",
        "Use the project build script, then its preview command if available; NODE_ENV alone does not create a production bundle.",
        "Reproduce with the same Docker image, configuration and database fixtures, meaning fixed test records."
      ],
      "commonMistakes": [
        "Logging every environment variable can reveal secrets; print only selected safe values.",
        "Using a truthiness check treats an empty string and a missing value as the same case.",
        "Assuming a container has the same database contents or network setup as the host can hide the difference."
      ],
      "links": [
        {
          "title": "How to read environment variables from Node.js",
          "url": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
          "kind": "article",
          "language": "English",
          "why": "Introduces process.env with small examples before you compare configurations."
        }
      ]
    },
    {
      "topicId": "dbg-bisect",
      "summary": "Bisect searches history for the change that introduced a reproducible bug. A small reproduction and clear report help others verify the same failure.",
      "syntax": [
        {
          "title": "Manual bisect commands as JavaScript text",
          "language": "javascript",
          "code": "const start = \"git bisect start\";\nconst bad = \"git bisect bad\";\nconst good = \"git bisect good <commit>\";\nconst finish = \"git bisect reset\";",
          "parts": [
            {
              "part": "git bisect start",
              "meaning": "Begins the search from a clean working tree."
            },
            {
              "part": "git bisect bad",
              "meaning": "Marks the current commit as having the bug."
            },
            {
              "part": "git bisect good <commit>",
              "meaning": "Marks a known working commit; replace the placeholder with its identifier."
            },
            {
              "part": "git bisect reset",
              "meaning": "Ends the search and restores the original checkout."
            }
          ]
        },
        {
          "title": "Automated bisect command as JavaScript text",
          "language": "javascript",
          "code": "const automate = \"git bisect run node check.mjs\";\nconst goodExit = 0;\nconst badExit = 1;",
          "parts": [
            {
              "part": "git bisect run",
              "meaning": "Repeatedly runs a checker while selecting commits."
            },
            {
              "part": "node check.mjs",
              "meaning": "Runs a checker that must be available at each selected commit."
            },
            {
              "part": "goodExit = 0",
              "meaning": "Represents a working revision."
            },
            {
              "part": "badExit = 1",
              "meaning": "Represents a revision with the bug."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Search the changing history",
          "points": [
            "Bisect resembles opening a book near the middle to find where a story changes. A commit is one saved version of the code.",
            "Binary search repeatedly cuts the remaining range roughly in half. With a linear history and one good-to-bad transition, it takes about log2(n) tests.",
            "Start with a clean working tree, meaning no uncommitted edits. Run git bisect start, mark the current commit bad, then mark a known commit good.",
            "Git selects a middle commit; test it and mark good or bad until the first bad commit appears. The example uses this book-search idea."
          ]
        },
        {
          "heading": "Make the failure shareable",
          "points": [
            "Run git bisect reset when finished. git bisect run automates testing: exit zero means good; use exit one for a detected bug.",
            "A minimal reproduction is the smallest snippet or project that still fails. Remove unrelated pieces, keep testing, then share the remaining case.",
            "Write a clear report title and exact reproduction steps. Include expected and actual results, environment versions, browser, operating system, and exact error text.",
            "Add a link to the minimal case when possible. A forum question needs these same facts so another reader can reproduce the failure."
          ]
        }
      ],
      "terms": [
        {
          "term": "commit",
          "meaning": "A commit is a saved version in the repository history."
        },
        {
          "term": "binary search",
          "meaning": "Binary search narrows a search by repeatedly dividing its remaining range."
        },
        {
          "term": "working tree",
          "meaning": "The working tree is the checked-out files, including any uncommitted edits."
        },
        {
          "term": "minimal reproduction",
          "meaning": "A minimal reproduction is the smallest case that still shows the bug."
        }
      ],
      "examples": [
        {
          "title": "Find a bad commit in a temporary repository",
          "language": "javascript",
          "environment": "node",
          "code": "import { mkdtempSync, writeFileSync, rmSync } from \"node:fs\";\nimport { tmpdir } from \"node:os\";\nimport { join } from \"node:path\";\nimport { execFileSync } from \"node:child_process\";\nconst dir = mkdtempSync(join(tmpdir(), \"bisect-light-\"));\nconst env = { ...process.env, GIT_CONFIG_NOSYSTEM: \"1\", GIT_CONFIG_GLOBAL: join(dir, \"no-config\"), GIT_AUTHOR_NAME: \"Fake Author\", GIT_AUTHOR_EMAIL: \"fake@example.invalid\", GIT_COMMITTER_NAME: \"Fake Author\", GIT_COMMITTER_EMAIL: \"fake@example.invalid\", GIT_AUTHOR_DATE: \"2024-01-01T00:00:00Z\", GIT_COMMITTER_DATE: \"2024-01-01T00:00:00Z\" };\n// Runs real Git only in this temporary repository; does not simulate history.\nconst git = (...args) => execFileSync(\"git\", [\"-c\", \"core.autocrlf=false\", \"-c\", \"commit.gpgsign=false\", ...args], { cwd: dir, env, encoding: \"utf8\", stdio: [\"ignore\", \"pipe\", \"pipe\"] }).trim();\ngit(\"init\", \"-q\", \"--template=\");\nfor (const state of [\"good\", \"bad\", \"later\"]) { writeFileSync(join(dir, \"state.txt\"), state); git(\"add\", \"state.txt\"); git(\"commit\", \"-qm\", state); }\ngit(\"bisect\", \"start\", \"HEAD\", \"HEAD~2\");\ngit(\"bisect\", \"bad\");\nconsole.log(git(\"show\", \"-s\", \"--format=%s\", \"HEAD\"));\ngit(\"bisect\", \"reset\");\nrmSync(dir, { recursive: true, force: true });",
          "walkthrough": [
            "Step 1: Import temporary file operations for the isolated history.",
            "Step 2: Import the operating system temporary-folder location.",
            "Step 3: Import safe path joining for the temporary repository.",
            "Step 4: Import direct Git execution without starting a shell.",
            "Step 5: Create a fresh repository directory inside the temporary folder.",
            "Step 6: Fix the fake author and dates and avoid personal Git configuration.",
            "Step 7: State that the helper uses real Git in the isolated temporary folder.",
            "Step 8: Run Git inside the temporary folder and capture unstable progress output.",
            "Step 9: Initialize a repository without template hooks.",
            "Step 10: Create a working version, the first bad version, and a later version in order.",
            "Step 11: Mark the latest version bad and the earliest good so Git selects the middle.",
            "Step 12: Mark the middle version bad because its fixed state is bad.",
            "Step 13: Print only the stable subject of the first bad commit.",
            "Step 14: End bisect and restore the original checkout.",
            "Step 15: Remove only the temporary repository created by this example.",
            "Step 16: The output is \"bad\"."
          ],
          "output": "bad"
        }
      ],
      "keyPoints": [
        "Bisect needs a repeatable good-or-bad check and a known working boundary.",
        "For n candidates in a linear range, about log2(n) checks narrow the search; merges and skipped commits complicate this.",
        "Automatic checks use zero for good and one for bad; special exit codes can skip a commit or abort.",
        "A minimal case keeps the bug while removing unrelated code and dependencies.",
        "Reports and forum questions need steps, expected behavior, actual behavior, environment, error text and a reproduction link when available."
      ],
      "commonMistakes": [
        "Marking an unbuildable commit bad can identify a build problem instead of the target bug.",
        "Using a flaky checker makes good-or-bad decisions unreliable.",
        "Sharing a large repository without reproduction steps makes the failure harder to verify."
      ],
      "links": [
        {
          "title": "Debugging with Git",
          "url": "https://git-scm.com/book/en/v2/Git-Tools-Debugging-with-Git",
          "kind": "article",
          "language": "English",
          "why": "Walks through marking good and bad commits and ending the search."
        }
      ]
    },
    {
      "topicId": "dbg-tests",
      "summary": "A failing test is a small reproduction with an expected result. Read its evidence, isolate it, and check what state or unfinished work changes the result.",
      "syntax": [
        {
          "title": "Focused test and debugger commands as text",
          "language": "javascript",
          "code": "const named = \"jest -t 'adds item'\";\nconst file = \"jest tests/cart.test.js\";\nconst serial = \"jest --runInBand\";\nconst handles = \"jest --detectOpenHandles\";",
          "parts": [
            {
              "part": "-t",
              "meaning": "Selects tests whose full names match the pattern."
            },
            {
              "part": "tests/cart.test.js",
              "meaning": "Restricts the run to a matching test file path."
            },
            {
              "part": "--runInBand",
              "meaning": "Runs tests serially in one process, which helps debugger attachment."
            },
            {
              "part": "--detectOpenHandles",
              "meaning": "Investigates unfinished resources that keep the test process alive."
            }
          ]
        },
        {
          "title": "Test isolation and awaited work",
          "language": "javascript",
          "code": "const focused = \"test.only('adds item', async () => { await checkItem(); })\";\nconst reset = \"beforeEach(() => { items = []; })\";",
          "parts": [
            {
              "part": "test.only",
              "meaning": "Temporarily selects a test inside the file."
            },
            {
              "part": "await checkItem()",
              "meaning": "Waits for asynchronous checks before the test completes."
            },
            {
              "part": "beforeEach",
              "meaning": "Runs setup before every test to provide fresh state."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Read the failure like a receipt",
          "points": [
            "A failure is like a receipt showing what you ordered and received. Read the test name, Expected and Received values, and diff, the highlighted differences.",
            "A stack frame identifies a function and source location; find the frame in your test file. A snapshot diff shows how saved expected output changed.",
            "Run one file, test.only, or jest -t with the name. For debugger attachment, use --runInBand so tests stay in one process.",
            "console.log inside a test prints in the terminal. The example uses the receipt idea to report expected and received values for plain functions."
          ]
        },
        {
          "heading": "Control state and unfinished work",
          "points": [
            "Return or await asynchronous promises so checks finish before the test ends. Missing await can allow success before any meaningful check runs.",
            "A test passing alone but failing with others suggests shared state. Reset it in beforeEach, which runs setup before each test.",
            "A flaky test changes result without a code change. Fix time and random inputs, replace network dependencies, and control timers with fake timers.",
            "Use --detectOpenHandles when execution will not end. For DOM inspection through screen.debug and logRoles, see the React Testing Library skill."
          ]
        }
      ],
      "terms": [
        {
          "term": "diff",
          "meaning": "A diff highlights differences between two values or texts."
        },
        {
          "term": "stack frame",
          "meaning": "A stack frame identifies one function call and its source location."
        },
        {
          "term": "flaky test",
          "meaning": "A flaky test changes its result without a relevant code change."
        },
        {
          "term": "fake timers",
          "meaning": "Fake timers let tests control scheduled callbacks without waiting for real time."
        }
      ],
      "examples": [
        {
          "title": "Read expected and received values",
          "language": "javascript",
          "environment": "node",
          "code": "import { isDeepStrictEqual } from \"node:util\";\n// Models awaited function checks only; not a test runner, hooks, snapshots or timers.\nconst check = async (name, work, expected) => {\n  const received = await work();\n  console.log(`${name}: ${isDeepStrictEqual(received, expected) ? \"PASS\" : \"FAIL\"}; expected=${expected}; received=${received}`);\n};\nawait check(\"broken sum\", async () => 2 - 1, 3);\nawait check(\"fixed sum\", async () => 2 + 1, 3);",
          "walkthrough": [
            "Step 1: Import strict value comparison for this tiny test model.",
            "Step 2: State which test behavior the helper supports.",
            "Step 3: Define a helper accepting a test name, function and expected value.",
            "Step 4: Wait for the function result before comparing it.",
            "Step 5: Print the comparison and both values so the mismatch is visible.",
            "Step 6: Run a wrong calculation and wait for its failure report.",
            "Step 7: Run the corrected calculation afterward so output order stays fixed.",
            "Step 8: The output is \"broken sum: FAIL; expected=3; received=1\\nfixed sum: PASS; expected=3; received=3\"."
          ],
          "output": "broken sum: FAIL; expected=3; received=1\nfixed sum: PASS; expected=3; received=3"
        }
      ],
      "keyPoints": [
        "Read the name, Expected, Received, diff and test-file stack frame before changing code.",
        "Run one test first, then the relevant group to check for order dependence.",
        "Await or return promises; otherwise asynchronous assertions may run after the test finishes.",
        "Reset shared state with beforeEach and restore mocks or timers when needed.",
        "Control time, randomness, network dependencies and scheduled work to reduce flaky results.",
        "Remove test.only before committing, and investigate open handles when the runner does not exit."
      ],
      "commonMistakes": [
        "Updating a snapshot without understanding its diff can approve a bug.",
        "Assuming a test that passes alone is independent ignores state left by other tests.",
        "Adding delays instead of awaiting the actual operation makes tests slower and less reliable."
      ],
      "links": [
        {
          "title": "Jest troubleshooting",
          "url": "https://jestjs.io/docs/troubleshooting",
          "kind": "article",
          "language": "English",
          "why": "Explains focused runs, debugger use and common causes of test failures."
        }
      ]
    }
  ];
