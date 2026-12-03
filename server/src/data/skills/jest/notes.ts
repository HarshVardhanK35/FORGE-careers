// The Jest topic notes (18 topics, in the order of data/roadmap.ts; Jest 30 on Node 22): 12 deep notes (4 of them extra deep, one with a "How to decide" section) and 6 light notes; 33 syntax forms.
// Written with Codex, then checked: every example was run with Jest (twice) and printed exactly the Tests line of its note, every syntax form was parsed, and every link was opened. One table inside a note was
// rewritten as plain sentences. A correction is made here, in the data, with no change to the code.

import type { TopicNotes } from "../../content/types";

export const JEST_NOTES: TopicNotes[] = [
    {
      "topicId": "jest-basics",
      "summary": "A test is code that checks whether other code gives the expected result. Jest runs these checks and reports problems.",
      "syntax": [
        {
          "title": "Write a named check",
          "language": "javascript",
          "code": "test('describes the expected result', () => {\n  const result = fn(input);\n  expect(result).toBe(expected);\n});",
          "parts": [
            {
              "part": "test",
              "meaning": "Registers a named check for Jest to run."
            },
            {
              "part": "fn(input)",
              "meaning": "Calls the function with the chosen input."
            },
            {
              "part": "expect(result)",
              "meaning": "Selects the actual result to check."
            },
            {
              "part": "toBe(expected)",
              "meaning": "Checks that the actual value matches the expected value."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "The idea",
          "points": [
            "Think of a test as a kitchen scale checking a measured ingredient. The expected weight gives you something clear to compare.",
            "In code, you choose an input and write the result you expect. Jest runs your check whenever you ask it to.",
            "A passing check gives evidence about that chosen input. It cannot prove that every possible input works or every requirement is covered.",
            "A pure function returns the same result for the same input and changes nothing outside itself. Start there for predictable checks."
          ]
        },
        {
          "heading": "Write the check",
          "points": [
            "Save test code in a file named x.test.js. Jest finds files with this naming pattern when it searches your project.",
            "The test function registers a named check and a function containing its steps. The it function does exactly the same job.",
            "Call expect(value) with the actual result. A matcher is the method after expect that states the check, such as toBe(4).",
            "An assertion is a statement checking an expected condition. Here, expect(add(2, 2)).toBe(4) compares the measured result with your chosen target."
          ]
        },
        {
          "heading": "Use three small steps",
          "points": [
            "Arrange means preparing the input and anything the function needs. Keep these values small enough that you can predict the answer yourself.",
            "Act means calling the function you want to check. Store its answer when a named variable makes the next step clearer.",
            "Assert means checking the answer against your expectation. Like the kitchen scale, this comparison tells you whether the measurement matches the target.",
            "Keep the expected answer independent of the implementation. Copying the same calculation into the expectation can repeat the same mistake twice."
          ]
        },
        {
          "heading": "Run and read",
          "points": [
            "Install Jest with npm install --save-dev jest, then run npx jest. Run from the project folder containing your package.json file.",
            "For a synchronous test, meaning one that finishes immediately, success means no error escapes. A failed matcher throws an error for Jest.",
            "Tests: 2 passed, 2 total counts individual checks. Test Suites counts test files, so two checks can belong to one suite.",
            "The Time line reports how long execution took. Read the failure message and named check first when a result differs from your expectation."
          ]
        },
        {
          "heading": "Build confidence gradually",
          "points": [
            "A test with no useful assertion can pass while checking nothing important. Always connect the expected result to a behaviour you need.",
            "Add an ordinary case and a boundary case, such as an empty list. These show where a small function should keep working.",
            "Run the checks after changing working code. They catch a break early and give you evidence that the change preserved expected behaviour."
          ]
        }
      ],
      "terms": [
        {
          "term": "test",
          "meaning": "Code that checks whether other code gives an expected result."
        },
        {
          "term": "pure function",
          "meaning": "A function returning the same result for the same input without changing anything outside itself."
        },
        {
          "term": "matcher",
          "meaning": "The method after expect that states what must be true."
        },
        {
          "term": "assertion",
          "meaning": "A statement that checks an expected condition."
        },
        {
          "term": "synchronous",
          "meaning": "Work that finishes immediately without waiting for a later result."
        },
        {
          "term": "test suite",
          "meaning": "A test file containing individual checks."
        }
      ],
      "examples": [
        {
          "title": "Add two numbers",
          "language": "javascript",
          "environment": "node",
          "code": "const { test, expect } = require('@jest/globals');\nfunction add(a, b) { return a + b; }\ntest('adds two positive numbers', () => {\n  const left = 2;\n  const result = add(left, 3);\n  expect(result).toBe(5);\n});",
          "walkthrough": [
            "Step 1: Loads the Jest functions through CommonJS so the checks can use them.",
            "Step 2: Defines a pure addition function with an easy result to predict.",
            "Step 3: Registers a check whose name describes the expected behaviour.",
            "Step 4: Arranges the first input as a known number.",
            "Step 5: Acts by calling add with the prepared inputs.",
            "Step 6: Asserts that the actual answer equals the independently chosen answer.",
            "Step 7: The output is Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Calculate a basket total",
          "language": "javascript",
          "environment": "node",
          "code": "const { describe, test, it, expect } = require('@jest/globals');\nfunction total(prices) {\n  return prices.reduce((sum, price) => sum + price, 0);\n}\ndescribe('total', () => {\n  test('adds every price', () => {\n    const prices = [4, 6, 2];\n    const result = total(prices);\n    expect(result).toBe(12);\n  });\n  it('returns zero for an empty basket', () => {\n    expect(total([])).toBe(0);\n  });\n});",
          "walkthrough": [
            "Step 1: Loads the group, test names, and checking function through CommonJS.",
            "Step 2: Defines a function that accepts a list of prices.",
            "Step 3: Adds the prices from zero, which also handles an empty list.",
            "Step 4: Groups both checks under the function name.",
            "Step 5: Registers the ordinary basket case.",
            "Step 6: Arranges three fixed prices with a predictable total.",
            "Step 7: Acts by calculating their total.",
            "Step 8: Asserts that every price contributed to the answer.",
            "Step 9: Uses it to register the boundary case exactly as test would.",
            "Step 10: Checks that a basket without prices has a zero total.",
            "Step 11: The output is Tests: 2 passed, 2 total."
          ],
          "output": "Tests: 2 passed, 2 total"
        }
      ],
      "keyPoints": [
        "A test checks a specific expected behaviour.",
        "test and it do the same job.",
        "Use arrange, act, assert to keep checks readable.",
        "expect needs a matcher to perform a check.",
        "Run npx jest and read individual test counts.",
        "Passing tests give evidence about the cases you wrote."
      ],
      "commonMistakes": [
        "Calling a function without checking its result can produce a useless passing test.",
        "Calculating the expected answer with the same code can repeat the original mistake.",
        "Counting test files as individual tests confuses the summary."
      ],
      "links": [
        {
          "title": "Getting Started · Jest",
          "url": "https://jestjs.io/docs/getting-started",
          "kind": "article",
          "language": "English",
          "why": "Shows installation and a first small passing test."
        }
      ]
    },
    {
      "topicId": "jest-matchers",
      "summary": "Choose a matcher that checks the exact promise your function makes. Different checks suit numbers, text, lists, and objects.",
      "syntax": [
        {
          "title": "Compare values or contents",
          "language": "javascript",
          "code": "expect(actual).toBe(expected);\nexpect(actual).toEqual(expected);\nexpect(actual).toStrictEqual(expected);",
          "parts": [
            {
              "part": "toBe(expected)",
              "meaning": "Uses Object.is to compare values or object references."
            },
            {
              "part": "toEqual(expected)",
              "meaning": "Compares object and array contents recursively."
            },
            {
              "part": "toStrictEqual(expected)",
              "meaning": "Also checks undefined fields, array gaps, and object types."
            }
          ]
        },
        {
          "title": "Check part of a result",
          "language": "javascript",
          "code": "expect(result).toMatchObject({ active: true });\nexpect(result).toEqual(expect.objectContaining({ active: true }));\nexpect(label).not.toContain(forbidden);",
          "parts": [
            {
              "part": "toMatchObject({ active: true })",
              "meaning": "Requires the selected object fields while allowing extra fields."
            },
            {
              "part": "expect.objectContaining({ active: true })",
              "meaning": "Builds a partial object expectation that can sit inside a larger expectation."
            },
            {
              "part": "not",
              "meaning": "Reverses the condition of the following matcher."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Choose the right comparison",
          "points": [
            "Think of checking lunch boxes: sometimes you need the very same box, and sometimes matching contents are enough. Your matcher makes that choice.",
            "A reference identifies one particular object in memory. Two separately created objects have different references, even when their visible fields match.",
            "toBe uses Object.is, the JavaScript comparison function. It checks the same value for simple values, or the same reference for objects.",
            "toEqual checks object and array contents recursively, meaning it checks inside nested values too. Use it when matching contents is the requirement."
          ]
        },
        {
          "heading": "Avoid the object trap",
          "points": [
            "Writing expect({ count: 1 }).toBe({ count: 1 }) fails because those are separate objects. Replace toBe with toEqual to compare their contents.",
            "This is the lunch box distinction again: matching contents do not make two boxes the same box. Choose identity only when identity matters.",
            "toStrictEqual also checks undefined fields, array gaps, and class types. It distinguishes { x: undefined } from {}, unlike toEqual.",
            "Choose strict comparison when the exact returned shape matters. A class instance, meaning an object created from a class, differs from a plain object."
          ]
        },
        {
          "heading": "Check missing values and numbers",
          "points": [
            "Truthiness means how JavaScript treats a value inside an if condition. toBeTruthy and toBeFalsy check those broad groups, not exact booleans.",
            "toBeNull checks only null; toBeUndefined checks only undefined. toBeDefined excludes undefined but still accepts null, false, zero, and empty strings.",
            "Use toBeGreaterThan for a numerical lower bound. When the contract requires exactly true, prefer toBe(true) over a broad truthiness check.",
            "Floating point arithmetic stores approximate numbers, so 0.1 + 0.2 is not exactly 0.3. Use toBeCloseTo(0.3) for this decimal comparison."
          ]
        },
        {
          "heading": "Check text and lists",
          "points": [
            "A regular expression is a pattern describing text. toMatch(/^ready/) checks text beginning with ready; toContain checks a literal piece of text.",
            "For arrays, toContain checks membership using strict equality. A separately created object will not match an existing object just because its fields match.",
            "Use toContainEqual to find an object by its contents. Use toHaveLength to check an array or string length."
          ]
        },
        {
          "heading": "Check selected fields",
          "points": [
            "toHaveProperty checks a field or path, such as profile.name. Add a second argument when you also need to check its value.",
            "toMatchObject checks selected fields while allowing extra fields. expect.objectContaining creates a partial object expectation you can place inside a larger expected structure.",
            "Put not before a matcher to reverse its condition. Prefer a positive, precise check when it explains the requirement more clearly."
          ]
        }
      ],
      "terms": [
        {
          "term": "reference",
          "meaning": "An identity pointing to one particular object in memory."
        },
        {
          "term": "recursively",
          "meaning": "Checking inside nested values as well as the outer value."
        },
        {
          "term": "truthiness",
          "meaning": "How JavaScript treats a value in an if condition."
        },
        {
          "term": "floating point",
          "meaning": "A number representation that stores many decimal values approximately."
        },
        {
          "term": "regular expression",
          "meaning": "A pattern used to describe matching text."
        },
        {
          "term": "class instance",
          "meaning": "An object created from a class."
        }
      ],
      "examples": [
        {
          "title": "Check a returned object",
          "language": "javascript",
          "environment": "node",
          "code": "const { test, expect } = require('@jest/globals');\nfunction makeCount() { return { count: 1 }; }\ntest('returns the expected count fields', () => {\n  const result = makeCount();\n  expect(result).not.toBe({ count: 1 });\n  expect(result).toEqual({ count: 1 });\n});",
          "walkthrough": [
            "Step 1: Loads Jest checks through CommonJS.",
            "Step 2: Returns a new object on each call, so separate calls have different references.",
            "Step 3: Registers a check about the returned contents.",
            "Step 4: Stores one returned object for comparison.",
            "Step 5: Confirms the separate literal has a different reference; using toBe here without not is the typical bug.",
            "Step 6: Shows the fix: compare contents with toEqual.",
            "Step 7: The output is Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Check a product search result",
          "language": "javascript",
          "environment": "node",
          "code": "const { test, expect } = require('@jest/globals');\nfunction search() {\n  return { label: 'ready: pen', price: 0.1 + 0.2, items: [{ id: 7 }], active: true, note: null };\n}\ntest('returns the requested product details', () => {\n  const result = search();\n  expect(result.label).toMatch(/^ready:/);\n  expect(result.label).toContain('pen');\n  expect(result.price).toBeGreaterThan(0);\n  expect(result.price).toBeCloseTo(0.3);\n  expect(result.items).toHaveLength(1);\n  expect(result.items).toContainEqual({ id: 7 });\n  expect(result).toHaveProperty('items.0.id', 7);\n  expect(result).toMatchObject({ active: true });\n  expect(result).toEqual(expect.objectContaining({ note: null }));\n  expect(result.note).toBeNull();\n  expect(result.missing).toBeUndefined();\n  expect(result.items).toBeDefined();\n  expect(result.active).toBeTruthy();\n  expect('').toBeFalsy();\n  expect([7, 8]).toContain(7);\n  expect({ x: undefined }).not.toStrictEqual({});\n});",
          "walkthrough": [
            "Step 1: Loads the functions needed for these checks.",
            "Step 2: Defines a small search function with fixed data.",
            "Step 3: Returns text, an approximate decimal, and an object list to inspect.",
            "Step 4: Registers one behaviour: the returned search details meet their contract.",
            "Step 5: Calls search once and keeps its result.",
            "Step 6: Checks the required prefix using a text pattern.",
            "Step 7: Checks that the label includes the literal product word.",
            "Step 8: Checks that the price is positive.",
            "Step 9: Checks the decimal using a suitable approximate comparison.",
            "Step 10: Checks that exactly one item was returned.",
            "Step 11: Finds the item by its fields rather than its reference.",
            "Step 12: Checks the nested item identifier through its field path.",
            "Step 13: Checks the selected field while allowing other fields.",
            "Step 14: Uses a partial object expectation to require the note field.",
            "Step 15: Checks exact null rather than a broad false condition.",
            "Step 16: Checks that reading an absent field produces undefined.",
            "Step 17: Checks that the item list is not undefined.",
            "Step 18: Checks that active would enter a true if branch.",
            "Step 19: Shows that an empty string belongs to the false group.",
            "Step 20: Checks simple array membership.",
            "Step 21: Shows that strict comparison preserves undefined fields.",
            "Step 22: The output is Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "toBe uses Object.is and checks object identity.",
        "toEqual compares nested contents.",
        "toStrictEqual also checks undefined fields and class types.",
        "Use toBeCloseTo for approximate decimal results.",
        "Use toContainEqual for objects inside arrays.",
        "Choose partial checks only when extra fields are allowed."
      ],
      "commonMistakes": [
        "Using toBe for two separately created objects checks their references instead of their contents.",
        "Using toBeTruthy when only true is valid accepts unrelated truthy values.",
        "Using exact decimal equality can fail because of floating point arithmetic.",
        "Using toContain with a fresh object literal does not compare its fields."
      ],
      "links": [
        {
          "title": "Using Matchers · Jest",
          "url": "https://jestjs.io/docs/using-matchers",
          "kind": "article",
          "language": "English",
          "why": "Introduces comparisons with small examples and plain categories."
        }
      ]
    },
    {
      "topicId": "jest-structure",
      "summary": "Group related checks and give each one a clear behaviour name. Use tables to repeat the same check with different inputs.",
      "syntax": [
        {
          "title": "Group related checks",
          "language": "javascript",
          "code": "describe('feature', () => {\n  describe('condition', () => {\n    test('returns the expected result', () => {\n      expect(fn(input)).toEqual(expected);\n    });\n  });\n});",
          "parts": [
            {
              "part": "describe('feature'",
              "meaning": "Adds a group name to the checks inside it."
            },
            {
              "part": "describe('condition'",
              "meaning": "Adds a more specific group inside the outer group."
            },
            {
              "part": "test('returns the expected result'",
              "meaning": "Names one expected behaviour."
            }
          ]
        },
        {
          "title": "Repeat a check with rows",
          "language": "javascript",
          "code": "test.each([\n  ['empty', 0],\n  ['full', 3],\n])('%s has %i items', (label, count) => {\n  expect(fn(label)).toBe(count);\n});",
          "parts": [
            {
              "part": "test.each",
              "meaning": "Creates a separate test from each row."
            },
            {
              "part": "%s",
              "meaning": "Displays the corresponding row value as text in the test name."
            },
            {
              "part": "%i",
              "meaning": "Displays the corresponding row value as an integer in the test name."
            }
          ]
        },
        {
          "title": "Control which checks run",
          "language": "javascript",
          "code": "test.skip('temporarily paused check', () => {\n  expect(fn(input)).toBe(expected);\n});\ntest.only('temporary focused check', () => {\n  expect(fn(input)).toBe(expected);\n});\ntest.todo('behaviour still to implement');",
          "parts": [
            {
              "part": "test.skip",
              "meaning": "Registers a check but does not run its body."
            },
            {
              "part": "test.only",
              "meaning": "Restricts execution to focused checks in this file; remove before committing."
            },
            {
              "part": "test.todo",
              "meaning": "Records a future check without a test body."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Give checks a home",
          "points": [
            "Think of describe groups as labelled drawers in a toolbox. A clear drawer label helps you find the check that needs attention.",
            "describe groups related tests under one name. It does not check a result by itself, so place actual checks inside test calls.",
            "The full test name includes its describe names followed by its own name. This gives a failed check useful context without repeated wording.",
            "Combine a filter group with returns an empty list when there is no data. The resulting name gives both feature and behaviour."
          ]
        },
        {
          "heading": "Nest only when useful",
          "points": [
            "Nesting means putting one describe block inside another. Use an outer group for a feature and an inner group for a meaningful condition.",
            "An inner group adds another part to the full test name. Keep each level useful, so the final name still reads naturally.",
            "Avoid a deep chain of groups for a tiny function. Like labelled drawers, groups help only when finding a check becomes easier.",
            "Keep one idea per test. Several expectations can support that idea, but unrelated behaviours deserve separate names and separate failure messages."
          ]
        },
        {
          "heading": "Repeat with a table",
          "points": [
            "A table is a list of input rows and expected answers. test.each runs the same test body once for each row.",
            "With an array of arrays, each inner array supplies arguments in order. Put the expected result in a consistent column across rows.",
            "A placeholder is a marker replaced in the test title. Use %s for text and %i for an integer from the row.",
            "A template table uses backticks, column names, and values written as ${value}. Its test body receives named fields; titles can use $field."
          ]
        },
        {
          "heading": "Pause and focus carefully",
          "points": [
            "test.skip keeps a check registered but does not run its body. Give a concrete reason whenever you temporarily pause useful coverage.",
            "test.only runs only focused checks within its file. It can help while investigating one failure, but the other checks then provide no evidence.",
            "Never commit only because skipped neighbours can hide broken behaviour. Remove it and run the full set before treating a change as checked.",
            "test.todo records a future test name without a body. It is a reminder, so it does not prove that any behaviour works."
          ]
        },
        {
          "heading": "Read the resulting names",
          "points": [
            "Choose names describing results and conditions, such as returns zero for an empty basket. Avoid names that merely say works or test number two.",
            "Each table row counts as an individual test in the summary. Give rows distinct values so their generated names identify the failing input.",
            "Keep table rows for the same behaviour together. If each row needs different setup or branching, separate tests will usually read more clearly."
          ]
        }
      ],
      "terms": [
        {
          "term": "nesting",
          "meaning": "Placing one describe block inside another describe block."
        },
        {
          "term": "table",
          "meaning": "A list of input rows and expected answers for repeated checks."
        },
        {
          "term": "placeholder",
          "meaning": "A title marker replaced with a value from a test row."
        },
        {
          "term": "template table",
          "meaning": "A backtick table with named columns and JavaScript values."
        },
        {
          "term": "focused test",
          "meaning": "A test selected with only while other tests in its file are left out."
        }
      ],
      "examples": [
        {
          "title": "Name related empty cases",
          "language": "javascript",
          "environment": "node",
          "code": "const { describe, test, expect } = require('@jest/globals');\nfunction keepPositive(values) { return values.filter(value => value > 0); }\ndescribe('keepPositive', () => {\n  describe('without positive values', () => {\n    test('returns an empty list when there is no data', () => {\n      expect(keepPositive([])).toEqual([]);\n    });\n  });\n});",
          "walkthrough": [
            "Step 1: Loads grouping and checking functions through CommonJS.",
            "Step 2: Defines a function that keeps only positive numbers.",
            "Step 3: Adds the feature name to each enclosed test name.",
            "Step 4: Adds the condition to the full test name.",
            "Step 5: Names the specific empty-input behaviour.",
            "Step 6: Checks the empty result by its contents.",
            "Step 7: The output is Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Check several basket sizes",
          "language": "javascript",
          "environment": "node",
          "code": "const { describe, test, expect } = require('@jest/globals');\nfunction total(prices) { return prices.reduce((sum, price) => sum + price, 0); }\ndescribe('total', () => {\n  test.each([\n    ['empty', 0, []],\n    ['single', 4, [4]],\n    ['several', 10, [4, 6]],\n  ])('%s basket returns %i', (label, expected, prices) => {\n    expect(total(prices)).toBe(expected);\n  });\n});",
          "walkthrough": [
            "Step 1: Loads the Jest functions used below.",
            "Step 2: Defines a total function that also accepts an empty list.",
            "Step 3: Groups all generated cases under the total feature.",
            "Step 4: Starts an array table that will generate separate tests.",
            "Step 5: Supplies a label, the expected answer, and an empty basket.",
            "Step 6: Supplies the single-item boundary case.",
            "Step 7: Supplies the ordinary multiple-item case.",
            "Step 8: Builds each title using the text label and expected integer from the first two columns.",
            "Step 9: Checks the independently supplied total for each row.",
            "Step 10: The output is Tests: 3 passed, 3 total."
          ],
          "output": "Tests: 3 passed, 3 total"
        }
      ],
      "keyPoints": [
        "describe names become part of each full test name.",
        "Nesting should add useful conditions.",
        "test.each creates one test per table row.",
        "%s formats text and %i formats an integer.",
        "Remove only before committing.",
        "skip and todo do not verify their named behaviours."
      ],
      "commonMistakes": [
        "Leaving test.only behind hides other checks in that file.",
        "Combining unrelated behaviours makes a failed test name less useful.",
        "Mismatching table columns and title placeholders gives confusing names.",
        "Treating todo as a passing check overstates what has been verified."
      ],
      "links": [
        {
          "title": "Globals · Jest",
          "url": "https://jestjs.io/docs/api#testeachtablename-fn-timeout",
          "kind": "article",
          "language": "English",
          "why": "Gives table examples and the nearby test control methods."
        }
      ]
    },
    {
      "topicId": "jest-setup-teardown",
      "summary": "Prepare a clean starting state for each test and clean up resources afterward. Independent tests remain reliable when run alone or together.",
      "syntax": [
        {
          "title": "Prepare and clear each test",
          "language": "javascript",
          "code": "let items;\nbeforeEach(() => {\n  items = [];\n});\nafterEach(() => {\n  items.length = 0;\n});",
          "parts": [
            {
              "part": "beforeEach",
              "meaning": "Runs preparation before every test in its scope."
            },
            {
              "part": "items = []",
              "meaning": "Gives each test a fresh array."
            },
            {
              "part": "afterEach",
              "meaning": "Runs cleanup after every test in its scope."
            }
          ]
        },
        {
          "title": "Wait for shared resources",
          "language": "javascript",
          "code": "beforeAll(async () => {\n  await openResource();\n});\nafterAll(async () => {\n  await closeResource();\n});",
          "parts": [
            {
              "part": "beforeAll",
              "meaning": "Prepares a shared resource once for this file or describe group."
            },
            {
              "part": "async",
              "meaning": "Makes the function return a promise that Jest can wait for."
            },
            {
              "part": "await",
              "meaning": "Waits until this asynchronous operation finishes."
            },
            {
              "part": "afterAll",
              "meaning": "Closes a shared resource once after the tests in scope finish."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Start with a clean desk",
          "points": [
            "Think of each test as a person using a shared desk. Clear the previous work so everyone starts with the same supplies.",
            "State means data that can change while code runs. A shared array is state because one test can add something another test later sees.",
            "Test isolation means each test works without depending on another test. Running a check alone should not change the answer it expects.",
            "A hook is a function Jest runs at a chosen stage around tests. Put repeated preparation and cleanup in these hooks."
          ]
        },
        {
          "heading": "Prepare each test",
          "points": [
            "beforeEach runs before every test in its scope. Use it to create fresh arrays or reset values that the next test may change.",
            "afterEach runs after every test in its scope. Use it to undo changes and release resources that were created for that test.",
            "A common bug starts with one shared array outside the tests. The first test adds an entry, so a later empty-array check fails.",
            "Fix that bug by assigning a new empty array in beforeEach. Like clearing the shared desk, this removes leftovers before each person starts."
          ]
        },
        {
          "heading": "Share only what is safe",
          "points": [
            "beforeAll runs once before tests in its file or describe group. afterAll runs once after those tests finish.",
            "Use these hooks for a resource that can safely be shared. Creating a connection once does not reset the records changed through it.",
            "Keep changing test data separate from shared resource lifetime. Reset that data before each test even when the underlying connection stays open.",
            "Never depend on test order to prepare required data. Each test should arrange what it needs through its own steps or applicable hooks."
          ]
        },
        {
          "heading": "Follow nested order",
          "points": [
            "Top-level hooks apply throughout the file. Hooks inside describe apply only to tests in that group, including tests in its inner groups.",
            "For an inner test, outer beforeAll runs before inner beforeAll. Then outer beforeEach runs before inner beforeEach, followed by the test body.",
            "After that body, inner afterEach runs before outer afterEach. Inner afterAll follows its final test, and outer afterAll follows the outer group.",
            "Within the same scope, hooks of the same kind run in declaration order. Keep related setup close enough that this order stays obvious."
          ]
        },
        {
          "heading": "Wait and clean up",
          "points": [
            "Asynchronous work finishes later; a promise represents its eventual result. Return that promise from a hook, or use async with await.",
            "Jest waits for returned promises before moving on. Forgetting to return or await setup can let a test run before its data is ready.",
            "Clear changed arrays, restore mocks, and close opened servers or connections. A mock is a test replacement; restoring returns the replaced behaviour.",
            "Wait for asynchronous cleanup too, so resources finish closing. Open resources can keep the process alive even after the test results are printed."
          ]
        }
      ],
      "terms": [
        {
          "term": "state",
          "meaning": "Data that can change while code runs."
        },
        {
          "term": "test isolation",
          "meaning": "Each test works without relying on another test or its order."
        },
        {
          "term": "hook",
          "meaning": "A function Jest runs at a chosen stage around tests."
        },
        {
          "term": "asynchronous",
          "meaning": "Work that finishes later rather than immediately."
        },
        {
          "term": "promise",
          "meaning": "A JavaScript value representing an eventual result."
        },
        {
          "term": "mock",
          "meaning": "A replacement used in a test instead of the original behaviour."
        }
      ],
      "examples": [
        {
          "title": "Give each check a fresh list",
          "language": "javascript",
          "environment": "node",
          "code": "const { beforeEach, test, expect } = require('@jest/globals');\nfunction add(items, item) { items.push(item); }\nlet items;\nbeforeEach(() => { items = []; });\ntest('adds one item', () => {\n  add(items, 'pen');\n  expect(items).toEqual(['pen']);\n});\ntest('starts empty', () => {\n  expect(items).toEqual([]);\n});",
          "walkthrough": [
            "Step 1: Loads the preparation hook and checking functions.",
            "Step 2: Defines a function that changes the supplied array.",
            "Step 3: Reserves a variable for the array each test will receive.",
            "Step 4: Creates a fresh array before every test, preventing shared-state leftovers.",
            "Step 5: Registers the case that changes the list.",
            "Step 6: Adds an item to this test's fresh array.",
            "Step 7: Checks that the change happened.",
            "Step 8: Registers a check that must work independently of the earlier change.",
            "Step 9: Confirms the reset removed any earlier test's state.",
            "Step 10: The output is Tests: 2 passed, 2 total."
          ],
          "output": "Tests: 2 passed, 2 total"
        },
        {
          "title": "Wait for nested setup and cleanup",
          "language": "javascript",
          "environment": "node",
          "code": "const { describe, beforeAll, afterAll, beforeEach, afterEach, test, expect } = require('@jest/globals');\nfunction createStore() { return Promise.resolve({ open: true }); }\nfunction closeStore(store) { store.open = false; return Promise.resolve(); }\nlet store;\nlet items;\nbeforeAll(async () => { store = await createStore(); });\nafterAll(async () => { await closeStore(store); expect(store.open).toBe(false); });\nbeforeEach(() => { items = []; });\nafterEach(() => { expect(items).toEqual([]); });\ndescribe('seeded items', () => {\n  beforeEach(() => { items.push('seed'); });\n  afterEach(() => { items.length = 0; });\n  test('has ready data for the first reader', () => {\n    expect(store.open).toBe(true);\n    expect(items).toEqual(['seed']);\n  });\n  test('has fresh data for the next reader', () => {\n    expect(items).toEqual(['seed']);\n  });\n});",
          "walkthrough": [
            "Step 1: Loads the grouping functions, all four hooks, and checks.",
            "Step 2: Defines asynchronous setup using an already resolved promise without opening external resources.",
            "Step 3: Defines cleanup that changes the store state and returns a promise.",
            "Step 4: Reserves the shared store reference.",
            "Step 5: Reserves the array reset before each check.",
            "Step 6: Waits once for the outer shared resource to become ready.",
            "Step 7: Waits once for final cleanup and checks that the resource is marked closed.",
            "Step 8: Runs outer preparation first and creates an empty array.",
            "Step 9: Checks after inner cleanup that the outer scope sees no leftover entries.",
            "Step 10: Creates a group with its own preparation and cleanup.",
            "Step 11: Runs inner preparation after the outer reset and adds one fixed entry.",
            "Step 12: Runs inner cleanup before the outer cleanup check and empties the array.",
            "Step 13: Registers the first independent reader.",
            "Step 14: Checks that asynchronous shared setup finished before the test.",
            "Step 15: Checks that outer and inner preparation ran in the intended order.",
            "Step 16: Registers another reader to exercise repeated preparation.",
            "Step 17: Confirms the earlier test left no extra data for this reader.",
            "Step 18: The output is Tests: 2 passed, 2 total."
          ],
          "output": "Tests: 2 passed, 2 total"
        }
      ],
      "keyPoints": [
        "beforeEach prepares a clean start for every test.",
        "afterEach cleans up after each test.",
        "beforeAll and afterAll run once per applicable scope.",
        "Nested setup runs outside inward; nested cleanup runs inside outward.",
        "Return or await promises in asynchronous hooks.",
        "Close resources and keep tests independent of execution order."
      ],
      "commonMistakes": [
        "Resetting changed data only in beforeAll lets later tests inherit leftovers.",
        "Forgetting to await asynchronous setup lets checks run too early.",
        "Leaving connections open can prevent the process from ending.",
        "Expecting one test to prepare another makes isolated runs unreliable."
      ],
      "links": [
        {
          "title": "Setup and Teardown · Jest",
          "url": "https://jestjs.io/docs/setup-teardown",
          "kind": "article",
          "language": "English",
          "why": "Explains repeated setup, shared setup, and nested hook order."
        }
      ]
    },
    {
      "topicId": "jest-async",
      "summary": "Async tests check work that finishes later. Tell Jest when that work finishes so it checks the real result.",
      "syntax": [
        {
          "title": "Wait for a result",
          "language": "javascript",
          "code": "test('loads a value', async () => {\n  const value = await loadValue();\n  expect(value).toBe('ready');\n});",
          "parts": [
            {
              "part": "async",
              "meaning": "Makes the test function return a promise."
            },
            {
              "part": "await loadValue()",
              "meaning": "Waits for the value before the next line runs."
            },
            {
              "part": "expect(value).toBe('ready')",
              "meaning": "Checks the value after the wait."
            }
          ]
        },
        {
          "title": "Return a promise check",
          "language": "javascript",
          "code": "test('loads a value', () => {\n  return expect(loadValue()).resolves.toBe('ready');\n});",
          "parts": [
            {
              "part": "return",
              "meaning": "Gives Jest the promise so it waits."
            },
            {
              "part": ".resolves",
              "meaning": "Checks the fulfilled value and fails if the promise rejects."
            }
          ]
        },
        {
          "title": "Check a rejection",
          "language": "javascript",
          "code": "test('rejects missing data', async () => {\n  await expect(loadMissing()).rejects.toThrow('Missing');\n});",
          "parts": [
            {
              "part": "await",
              "meaning": "Waits for the entire check to finish."
            },
            {
              "part": ".rejects",
              "meaning": "Checks the rejection reason and fails if the promise fulfills."
            },
            {
              "part": ".toThrow('Missing')",
              "meaning": "Checks that the rejected error message contains this text."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Work that finishes later",
          "points": [
            "Async means work can finish after the current function returns. Think of ordering food and waiting for your order number.",
            "A promise represents a later result. To fulfill means finishing successfully with a value; to reject means finishing with a failure reason.",
            "Calling a function that returns a promise only starts the work. Jest needs a waiting signal before it can judge the result and move safely to the next test.",
            "Our examples use setTimeout to deliver results after five milliseconds. That small delay makes the waiting visible without depending on another service."
          ]
        },
        {
          "heading": "Give Jest the promise",
          "points": [
            "Return the promise from the test function, including any following .then checks. Jest waits until that returned chain finishes successfully or fails.",
            "The async keyword makes a function return a promise. Inside it, await pauses that function until the given promise settles, meaning it either fulfills or rejects.",
            "Use await before the operation, then check its value. A rejection without a handler makes the async test fail, which catches unexpected failures.",
            "Awaiting work resembles waiting for your order number before checking your meal. An immediate check cannot prove what the later work produced."
          ]
        },
        {
          "heading": "Check success and failure",
          "points": [
            "Use .resolves before a matcher to check the fulfilled value. For example, .resolves.toBe(2) checks that the successful result is exactly two.",
            "Use .rejects to check the rejection reason instead of reading a successful value that should never arrive for this input. Combine it with .toThrow for an Error, then check a useful message or error class.",
            "Both forms produce promise checks that need await or return. Writing .resolves or .rejects alone does not make Jest wait for the check.",
            "expect.assertions(n) requires exactly n assertions during that test. It helps detect a skipped failure check when an expected rejection never actually happens."
          ]
        },
        {
          "heading": "Older callback code",
          "points": [
            "A callback is a function given to other code to call later. Some older functions report results through callbacks instead of promises, often supplying an error first and the result second.",
            "Give the test a done parameter when testing that style. Jest waits for done(), and done(error) tells it the operation failed.",
            "Put callback checks inside try/catch and pass caught errors to done. Otherwise a thrown callback error can leave Jest waiting for completion instead of receiving a clear signal about the failure.",
            "The done style is older and needs more careful error handling. Prefer returned promises or async/await when the function already supports promises."
          ]
        },
        {
          "heading": "A pass can hide missing checks",
          "points": [
            "A test that starts async work without returning or awaiting it can finish before its checks. An early pass proves nothing about that work, even if the test name claims the returned value is correct.",
            "If that later work throws, Jest may report an error after the test finished. Such a file can still fail overall despite the early pass.",
            "The third example forgets await on a promise check, then shows the awaited fix. Its buggy body returns early, although Jest can still report the later rejected check as a failure.",
            "expect.assertions helps when a catch branch might never run. It supports correct waiting; it cannot replace returning or awaiting the promise being tested."
          ]
        },
        {
          "heading": "When waiting never ends",
          "points": [
            "A timeout is the limit on how long a test may wait. The default limit for a Jest test is five seconds, measured while waiting for its completion signal.",
            "A promise that never settles or a missing done() call can reach that limit. Jest then fails the test because completion never arrived.",
            "Check missing returns, unresolved promises, and callback error handling before raising the limit. Extra waiting will not repair work that can never finish.",
            "Do not return a promise from a done test. Choose one completion signal so Jest can clearly decide when the test has finished and which failures belong to it."
          ]
        }
      ],
      "terms": [
        {
          "term": "async",
          "meaning": "Work may finish after the current function returns."
        },
        {
          "term": "promise",
          "meaning": "An object represents a later value or failure."
        },
        {
          "term": "fulfill",
          "meaning": "A promise finishes successfully with a value."
        },
        {
          "term": "reject",
          "meaning": "A promise finishes with a failure reason."
        },
        {
          "term": "callback",
          "meaning": "A function is passed to other code to be called later."
        },
        {
          "term": "timeout",
          "meaning": "A time limit stops a test that waits too long."
        }
      ],
      "examples": [
        {
          "title": "Wait for one small value",
          "language": "javascript",
          "environment": "node",
          "code": "function loadLabel() {\n  return new Promise(resolve => setTimeout(() => resolve('ready'), 5));\n}\nconst { test, expect } = require('@jest/globals');\ntest('loads the label', async () => {\n  const label = await loadLabel();\n  expect(label).toBe('ready');\n});",
          "walkthrough": [
            "Step 1: Define the small operation that will finish later.",
            "Step 2: Create a promise and fulfill it after five milliseconds.",
            "Step 3: Load the test and expect helpers through CommonJS.",
            "Step 4: Start an async test so Jest receives its completion promise.",
            "Step 5: Wait for the label before using it.",
            "Step 6: Check the label returned by the finished operation.",
            "Step 7: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Check promise and callback results",
          "language": "javascript",
          "environment": "node",
          "code": "function loadUser(id) {\n  return new Promise((resolve, reject) => setTimeout(() => {\n    if (!id) return reject(new Error('Missing user'));\n    resolve({ id, name: 'Mira' });\n  }, 5));\n}\nfunction readLabel(callback) {\n  setTimeout(() => callback(null, 'ready'), 5);\n}\nconst { test, expect } = require('@jest/globals');\ntest('returns a successful promise check', () => {\n  return expect(loadUser(7)).resolves.toEqual({ id: 7, name: 'Mira' });\n});\ntest('rejects missing data', async () => {\n  expect.assertions(1);\n  await expect(loadUser()).rejects.toThrow('Missing user');\n});\ntest('waits for a callback', done => {\n  readLabel((error, value) => {\n    if (error) return done(error);\n    try {\n      expect(value).toBe('ready');\n      done();\n    } catch (failure) { done(failure); }\n  });\n});",
          "walkthrough": [
            "Step 1: Define a user lookup with a success and failure path.",
            "Step 2: Start a promise whose work happens after a short timer.",
            "Step 3: Reject missing input with a clear error.",
            "Step 4: Fulfill valid input with a fixed user object.",
            "Step 5: End the timer call with a five millisecond delay.",
            "Step 6: Define an older operation that accepts a callback.",
            "Step 7: Call the callback with no error and a fixed label after five milliseconds.",
            "Step 8: Load the test and expect helpers through CommonJS.",
            "Step 9: Start a test that uses return instead of async.",
            "Step 10: Return the entire fulfilled-value check so Jest waits.",
            "Step 11: Start a test for the rejected result.",
            "Step 12: Require exactly one expectation to run.",
            "Step 13: Await the rejected-error check so success cannot pass unnoticed.",
            "Step 14: Start a callback test and ask Jest to wait for done.",
            "Step 15: Give the operation a callback that checks its result.",
            "Step 16: Report an operation error immediately through done.",
            "Step 17: Catch errors thrown by the following expectation.",
            "Step 18: Check the value received by the callback.",
            "Step 19: Tell Jest that the callback checks finished.",
            "Step 20: Send an expectation failure to Jest instead of leaving it waiting.",
            "Step 21: Jest reports Tests: 3 passed, 3 total."
          ],
          "output": "Tests: 3 passed, 3 total"
        },
        {
          "title": "Bug: finishing before checking the value",
          "language": "javascript",
          "environment": "node",
          "code": "function loadCount() {\n  return new Promise(resolve => setTimeout(() => resolve(2), 5));\n}\nconst { test, expect } = require('@jest/globals');\ntest('BUG: does not wait for the value check', () => {\n  expect(loadCount()).resolves.toBe(2);\n});\ntest('FIX: waits and checks the real value', async () => {\n  await expect(loadCount()).resolves.toBe(2);\n});",
          "walkthrough": [
            "Step 1: Define a count operation with a later result.",
            "Step 2: Fulfill with two after five milliseconds.",
            "Step 3: Load the test and expect helpers through CommonJS.",
            "Step 4: Keep a buggy test that does not tell Jest to wait.",
            "Step 5: Start a promise check but forget await or return, so the test body returns before that check finishes.",
            "Step 6: Start the corrected test that waits for the actual value.",
            "Step 7: Await the value check; changing the returned count to three makes this corrected test fail.",
            "Step 8: Jest reports Tests: 2 passed, 2 total; only the fixed version waits for its check. When the returned count was changed to three, Jest reported Tests: 2 failed, 2 total, including the buggy version’s later rejection."
          ],
          "output": "Tests: 2 passed, 2 total"
        }
      ],
      "keyPoints": [
        "Return or await the full promise check.",
        "Use .resolves for fulfillment and .rejects for rejection.",
        "expect.assertions checks the number of expectations.",
        "Callback tests must call done, including on failures.",
        "The default test timeout is five seconds."
      ],
      "commonMistakes": [
        "Starting a promise without returning or awaiting its checks can let the test finish early.",
        "Returning a promise and accepting done in one test mixes completion signals.",
        "Increasing the timeout does not fix a callback that never calls done."
      ],
      "links": [
        {
          "title": "Testing Asynchronous Code",
          "url": "https://jestjs.io/docs/asynchronous",
          "kind": "article",
          "language": "English",
          "why": "Introduces returned promises, async/await, and callback completion in small steps."
        }
      ]
    },
    {
      "topicId": "jest-errors",
      "summary": "Error tests check how code responds to bad input and missing data. They make failure behavior as clear as success behavior.",
      "syntax": [
        {
          "title": "Check a synchronous error",
          "language": "javascript",
          "code": "test('rejects invalid input', () => {\n  expect(() => validate(input)).toThrow(TypeError);\n  expect(() => validate(input)).toThrow(/required/i);\n});",
          "parts": [
            {
              "part": "() => validate(input)",
              "meaning": "Delays the call so Jest can catch its error."
            },
            {
              "part": ".toThrow(TypeError)",
              "meaning": "Checks that the thrown error belongs to this class."
            },
            {
              "part": ".toThrow(/required/i)",
              "meaning": "Checks the message against this case-insensitive pattern."
            }
          ]
        },
        {
          "title": "Check an async error",
          "language": "javascript",
          "code": "test('reports missing data', async () => {\n  await expect(loadMissing()).rejects.toThrow('Missing');\n});",
          "parts": [
            {
              "part": "loadMissing()",
              "meaning": "Calls the operation to obtain its promise."
            },
            {
              "part": ".rejects.toThrow",
              "meaning": "Checks the error used to reject the promise."
            },
            {
              "part": "await",
              "meaning": "Waits for the error check to complete."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Check the guard rail",
          "points": [
            "An error path is the part of code used when something goes wrong. Think of a guard rail that stops an unsafe turn.",
            "Invalid input and missing data should have clear outcomes. A useful test checks those outcomes, including whether the error tells the caller what needs correcting.",
            "A synchronous function finishes its call before the next statement runs. When it throws, JavaScript stops that call and looks for error handling instead of returning its usual value."
          ]
        },
        {
          "heading": "Let Jest make the call",
          "points": [
            "Write expect(() => fn()).toThrow() when any thrown error is enough. The wrapper is a small function that delays calling fn until Jest checks it, giving the matcher something safe to call.",
            "Writing expect(fn()).toThrow() calls fn too early. Its error escapes before the matcher runs, so the test fails without checking your intended condition.",
            "Fix that bug by adding the arrow wrapper around the call without changing the production function or swallowing its error. The wrapper gives Jest control, like arranging a safe guard-rail check before driving."
          ]
        },
        {
          "heading": "Check useful error details",
          "points": [
            "Pass a string to toThrow to check that the message contains it. Choose stable words that explain the invalid input or missing data.",
            "With toThrow, a regular expression such as /required/i checks the error message. Here i makes letter case irrelevant, allowing Required and required.",
            "An error class groups related failures, such as TypeError. Passing that class to toThrow checks whether the thrown object belongs to that class rather than merely having similar words.",
            "Check both the class and meaningful message when both matter. Separate expectations call the function twice, so keep those calls safe to repeat."
          ]
        },
        {
          "heading": "Wait for rejected promises",
          "points": [
            "A promise rejection reports an async failure rather than a synchronous throw. Use await expect(operation()).rejects.toThrow with the message or class you need.",
            "Call the promise-returning operation directly inside expect for this pattern. Do not copy the synchronous wrapper into an ordinary rejected-promise check; Jest needs the promise itself here.",
            "The happy path is a successful call; the unhappy path is a failing call. Test both, including valid input, invalid input, and missing records.",
            "Avoid checking the stack, which lists where calls happened. File paths and line numbers can change without changing the error behavior you promised."
          ]
        }
      ],
      "terms": [
        {
          "term": "error path",
          "meaning": "The code follows this path when an operation fails."
        },
        {
          "term": "synchronous",
          "meaning": "A call finishes or throws before the next statement runs."
        },
        {
          "term": "wrapper",
          "meaning": "A small surrounding function delays another function call."
        },
        {
          "term": "happy path",
          "meaning": "Valid input lets an operation complete successfully."
        },
        {
          "term": "error class",
          "meaning": "A constructor such as TypeError identifies a category of failures."
        },
        {
          "term": "stack",
          "meaning": "An error records the chain of calls leading to the failure."
        }
      ],
      "examples": [
        {
          "title": "Wrap a throwing function",
          "language": "javascript",
          "environment": "node",
          "code": "function requireName(name) {\n  if (!name) throw new TypeError('Name required');\n  return name.trim();\n}\nconst { test, expect } = require('@jest/globals');\ntest('requires a name', () => {\n  expect(() => requireName('')).toThrow();\n  expect(() => requireName('')).toThrow(TypeError);\n  expect(() => requireName('')).toThrow('Name required');\n  expect(() => requireName('')).toThrow(/required/i);\n});",
          "walkthrough": [
            "Step 1: Define a function that accepts or rejects a name.",
            "Step 2: Throw a TypeError when the name is empty.",
            "Step 3: Return the trimmed name for valid input.",
            "Step 4: Load the test and expect helpers through CommonJS.",
            "Step 5: Start one test for the invalid-input path.",
            "Step 6: Delay the call and check that it throws.",
            "Step 7: Repeat the safe call and check the error class.",
            "Step 8: Check that the message contains the expected words.",
            "Step 9: Check the message with a case-insensitive text pattern.",
            "Step 10: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Test valid input and missing records",
          "language": "javascript",
          "environment": "node",
          "code": "function requireId(id) {\n  if (!Number.isInteger(id) || id < 1) throw new TypeError('Positive id required');\n  return id;\n}\nasync function findUser(id) {\n  requireId(id);\n  if (id !== 7) throw new Error('User missing');\n  return { id, name: 'Mira' };\n}\nconst { test, expect } = require('@jest/globals');\ntest('accepts a valid id', async () => {\n  expect(requireId(7)).toBe(7);\n  await expect(findUser(7)).resolves.toEqual({ id: 7, name: 'Mira' });\n});\ntest('rejects invalid input', () => {\n  expect(() => requireId(0)).toThrow(TypeError);\n  expect(() => requireId(0)).toThrow('Positive id required');\n});\ntest('rejects missing data', async () => {\n  await expect(findUser(8)).rejects.toThrow('User missing');\n});",
          "walkthrough": [
            "Step 1: Define validation for a record identifier.",
            "Step 2: Reject non-integers and numbers below one with a clear TypeError.",
            "Step 3: Return the accepted identifier.",
            "Step 4: Define an async lookup whose thrown errors become rejections.",
            "Step 5: Validate the identifier before looking for a record.",
            "Step 6: Reject identifiers without a matching record.",
            "Step 7: Return the fixed record for identifier seven.",
            "Step 8: Load the test and expect helpers through CommonJS.",
            "Step 9: Start a test of successful validation and lookup.",
            "Step 10: Check that validation returns the accepted identifier.",
            "Step 11: Wait for the successful record check.",
            "Step 12: Start the invalid-input test.",
            "Step 13: Wrap validation so Jest can catch and check its error class.",
            "Step 14: Check the same invalid-input message with another safe call.",
            "Step 15: Start the missing-record test.",
            "Step 16: Await the rejected-promise check for the missing-record message.",
            "Step 17: Jest reports Tests: 3 passed, 3 total."
          ],
          "output": "Tests: 3 passed, 3 total"
        }
      ],
      "keyPoints": [
        "Wrap synchronous throwing calls in a function.",
        "A string checks message inclusion; a regular expression checks a pattern.",
        "An error class checks the kind of failure.",
        "Await rejected-promise checks.",
        "Cover successful calls and expected failures."
      ],
      "commonMistakes": [
        "Calling a throwing function directly inside expect lets the error escape before toThrow runs.",
        "Using a synchronous toThrow check for a rejected promise misses its later failure.",
        "Checking stack text makes tests depend on paths and line numbers."
      ],
      "links": [
        {
          "title": "Expect: toThrow",
          "url": "https://jestjs.io/docs/expect#tothrowerror",
          "kind": "article",
          "language": "English",
          "why": "Shows the wrapper and each supported way to check a thrown error."
        }
      ]
    },
    {
      "topicId": "jest-timers",
      "summary": "Fake timers let you move time forward yourself. Tests check delayed work without waiting for real seconds.",
      "syntax": [
        {
          "title": "Move the test clock",
          "language": "javascript",
          "code": "jest.useFakeTimers();\nsetTimeout(work, delay);\njest.advanceTimersByTime(delay);\njest.useRealTimers();",
          "parts": [
            {
              "part": "jest.useFakeTimers()",
              "meaning": "Replace real timers with timers controlled by the test."
            },
            {
              "part": "setTimeout(work, delay)",
              "meaning": "Schedule work after delay milliseconds."
            },
            {
              "part": "jest.advanceTimersByTime(delay)",
              "meaning": "Run timer work due within that many milliseconds."
            },
            {
              "part": "jest.useRealTimers()",
              "meaning": "Restore the normal timer functions."
            }
          ]
        },
        {
          "title": "Check repeated work",
          "language": "javascript",
          "code": "jest.useFakeTimers();\nconst timer = setInterval(work, 100);\njest.advanceTimersByTime(300);\nexpect(work).toHaveBeenCalledTimes(3);\nclearInterval(timer);\njest.useRealTimers();",
          "parts": [
            {
              "part": "setInterval(work, 100)",
              "meaning": "Schedule work every 100 milliseconds."
            },
            {
              "part": "jest.advanceTimersByTime(300)",
              "meaning": "Move through three intervals."
            },
            {
              "part": "clearInterval(timer)",
              "meaning": "Stop the repeating timer so it cannot keep scheduling work."
            }
          ]
        },
        {
          "title": "Wait for promise work too",
          "language": "javascript",
          "code": "jest.useFakeTimers();\ntest(\"delayed result\", async () => {\n  const result = delayedWork();\n  await jest.advanceTimersByTimeAsync(100);\n  expect(await result).toBe(expected);\n});\nafterEach(() => jest.useRealTimers());",
          "parts": [
            {
              "part": "await jest.advanceTimersByTimeAsync(100)",
              "meaning": "Advance timers while allowing promise callbacks to run."
            },
            {
              "part": "expect(await result).toBe(expected)",
              "meaning": "Wait for the result and check its value."
            },
            {
              "part": "afterEach(() => jest.useRealTimers())",
              "meaning": "Restore real timers after each test, including failed tests."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Move time yourself",
          "points": [
            "Fake timers replace real waiting with a clock you control, like moving the hands of a kitchen timer during a practice drill.",
            "Real delays slow tests, and busy machines can finish work later than expected. Call jest.useFakeTimers() before scheduling work to control those delays.",
            "For setTimeout, check nothing happened, advance its delay with jest.advanceTimersByTime(ms), then check the result. For setInterval, advance several intervals and check each call.",
            "A debounce delays work until calls stop arriving. Its function clears the previous timeout; call it twice and check only the latest work runs."
          ]
        },
        {
          "heading": "Finish and clean up",
          "points": [
            "The kitchen timer comparison applies directly: moving the fake clock runs due work immediately. No real seconds need to pass during the example.",
            "jest.runAllTimers() drains timers, including newly scheduled ones, so endless repetition can abort. jest.runOnlyPendingTimers() runs currently pending timers without following newly scheduled timers.",
            "When timer callbacks use promises, await the result after advancing. For combined promise and timer work, await jest.advanceTimersByTimeAsync(ms) instead of guessing the order.",
            "Forgetting cleanup can leave another test waiting forever on fake time. Restore jest.useRealTimers() in afterEach; clear repeating timers before finishing the test."
          ]
        }
      ],
      "terms": [
        {
          "term": "fake timers",
          "meaning": "Fake timers let a test control when scheduled work runs."
        },
        {
          "term": "debounce",
          "meaning": "A debounce waits for a quiet period before running the latest requested work."
        }
      ],
      "examples": [
        {
          "title": "Only the latest delayed save runs",
          "language": "javascript",
          "environment": "node",
          "code": "function debounce(fn) { let timer; return () => { clearTimeout(timer); timer = setTimeout(fn, 100); }; }\nconst { test, expect, afterEach } = require('@jest/globals');\nafterEach(() => jest.useRealTimers());\ntest('saves once after calls stop', () => {\n  jest.useFakeTimers();\n  const save = jest.fn();\n  const requestSave = debounce(save);\n  requestSave();\n  requestSave();\n  expect(save).not.toHaveBeenCalled();\n  jest.advanceTimersByTime(100);\n  expect(save).toHaveBeenCalledTimes(1);\n});",
          "walkthrough": [
            "Step 1: Define a debounce that cancels its earlier timeout before scheduling the next one.",
            "Step 2: Load the test helpers through CommonJS so the file runs in Node.",
            "Step 3: Restore real timers after every test so later tests can wait normally.",
            "Step 4: Start a test that checks repeated save requests.",
            "Step 5: Replace real timers before the function schedules anything.",
            "Step 6: Create a mock to record how many saves happen.",
            "Step 7: Wrap the save function with the debounce.",
            "Step 8: Request a save and schedule its timeout.",
            "Step 9: Request another save, replacing the earlier timeout.",
            "Step 10: Check that saving has not happened before the delay.",
            "Step 11: Advance the clock by the full quiet period.",
            "Step 12: Check that only the latest scheduled save ran.",
            "Step 13: The output is Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "Enable fake timers before scheduling work.",
        "Advance time and check the resulting behavior.",
        "Clear intervals instead of draining endless repetition.",
        "Use async timer helpers when promises and timers interact.",
        "Restore real timers after every test."
      ],
      "commonMistakes": [
        "Forgetting to restore real timers can leave a later test hanging.",
        "Running all timers on an endless interval can hit the timer limit.",
        "Advancing timers without awaiting promise work can check a result too early."
      ],
      "links": [
        {
          "title": "Timer Mocks",
          "url": "https://jestjs.io/docs/timer-mocks",
          "kind": "article",
          "language": "English",
          "why": "Small examples explain timer control and cleanup."
        }
      ]
    },
    {
      "topicId": "jest-mock-fn",
      "summary": "Mock functions replace small pieces of behavior and record their calls. They help you check what your code asks another function to do.",
      "syntax": [
        {
          "title": "Create and check a mock",
          "language": "javascript",
          "code": "const send = jest.fn().mockReturnValue('sent');\nsend('hello');\nexpect(send).toHaveBeenCalledWith('hello');",
          "parts": [
            {
              "part": "jest.fn()",
              "meaning": "Creates a recording function that initially returns undefined."
            },
            {
              "part": ".mockReturnValue('sent')",
              "meaning": "Makes later calls return this fixed value."
            },
            {
              "part": ".toHaveBeenCalledWith('hello')",
              "meaning": "Checks that at least one call received this argument."
            }
          ]
        },
        {
          "title": "Choose async outcomes",
          "language": "javascript",
          "code": "const load = jest.fn().mockResolvedValue({ id: 7 });\nconst save = jest.fn().mockRejectedValue(new Error('Unavailable'));",
          "parts": [
            {
              "part": "mockResolvedValue({ id: 7 })",
              "meaning": "Returns a fulfilled promise holding this object on each call."
            },
            {
              "part": "mockRejectedValue(new Error('Unavailable'))",
              "meaning": "Returns a rejected promise holding this error on each call."
            }
          ]
        },
        {
          "title": "Clear calls before each test",
          "language": "javascript",
          "code": "beforeEach(() => {\n  jest.clearAllMocks();\n});",
          "parts": [
            {
              "part": "beforeEach",
              "meaning": "Registers work to run before each test in its scope."
            },
            {
              "part": "jest.clearAllMocks()",
              "meaning": "Clears recorded mock calls and results while keeping their chosen behavior."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A function with a notebook",
          "points": [
            "A mock function is a fake function that records how it was called. Think of a receptionist writing each request in a notebook.",
            "Create one with jest.fn(), then pass it where your code expects a function. Without chosen behavior, it records calls and returns undefined, so choose a result if your function needs one.",
            "This is useful for a callback that sends a message or receives a saved record. You can check the request without performing the outside action.",
            "Keep your own function real and replace the function it calls. That lets the test check your decisions rather than simply exercising the fake."
          ]
        },
        {
          "heading": "Read the recorded requests",
          "points": [
            "An argument is a value supplied when calling a function. mock.calls stores one argument array per call, in the order those calls occurred.",
            "Use mock.calls[0] for the first call and mock.lastCall for the newest argument array. With no calls, mock.lastCall is undefined, so first make sure your own function actually ran the callback.",
            "mock.results records how each call finished, with type and value fields. Types include return, throw, and incomplete when a call has not finished.",
            "For a returned promise, the recorded result value is that promise. A later rejection does not change its recorded type from return to throw."
          ]
        },
        {
          "heading": "Prefer checks that explain intent",
          "points": [
            "toHaveBeenCalled checks that at least one call happened. toHaveBeenCalledTimes(n) checks the exact count, which catches accidental repeats or missing work.",
            "toHaveBeenCalledWith checks whether any recorded call received the listed arguments. toHaveBeenLastCalledWith checks only the most recent call and its arguments.",
            "Return to the receptionist notebook comparison: call count checks the number of requests. Argument checks inspect what each request actually asked the code to do.",
            "Pass the mock into your function, run that function, then check its calls. Also check a real returned value when that belongs to your function, such as the final total after a fee."
          ]
        },
        {
          "heading": "Choose what the fake does",
          "points": [
            "mockReturnValue(value) sets the usual returned value. mockReturnValueOnce(value) queues a value for one call; later calls use the usual behavior after queued values finish.",
            "mockResolvedValue(value) returns a fulfilled promise holding that value. mockRejectedValue(error) returns a rejected promise, useful for checking how your code handles failures.",
            "An implementation is the body that does a function’s work. mockImplementation(fn) installs a chosen body, which can calculate results from the supplied arguments.",
            "Use simple fixed returns unless input-dependent behavior matters for the branch you want to check. A large fake can hide mistakes by copying the same complicated decisions as the real function."
          ]
        },
        {
          "heading": "Clear, reset, or restore",
          "points": [
            "A spy is a recording wrapper placed on an existing object method. Restoring means putting that original method back after the test finishes.",
            "mockClear removes recorded calls and results but keeps the behavior you set. mockReset also removes the behavior, so the mock returns undefined.",
            "Use mockRestore for functions created with jest.spyOn; a standalone jest.fn has no original object method to reinstall. The next topic covers creating those spies.",
            "Clearing replaces the mock history object, so read send.mock.calls after clearing. Keeping an old reference to send.mock can leave you inspecting yesterday’s notebook rather than the calls made in this test."
          ]
        },
        {
          "heading": "Keep tests independent",
          "points": [
            "Use the beforeEach hook for shared cleanup. It runs its callback before every test in the surrounding scope, keeping preparation close to the tests.",
            "A shared mock can keep calls from an earlier test, because defining another test does not create that mock again. A later expectation of one call can then see two and fail for the wrong reason.",
            "Run jest.clearAllMocks() in beforeEach to start each test with empty histories. It preserves return values and implementations, including any unconsumed one-call behavior.",
            "Create a new mock inside each test when behavior should also start fresh, including the queue of one-call returned values. Choose reset only when you also want to erase configured behavior."
          ]
        }
      ],
      "terms": [
        {
          "term": "mock function",
          "meaning": "A fake function records calls and can provide chosen results."
        },
        {
          "term": "argument",
          "meaning": "A value is supplied to a function when it is called."
        },
        {
          "term": "implementation",
          "meaning": "The body of a function performs its work."
        },
        {
          "term": "spy",
          "meaning": "A recording wrapper watches an existing object method."
        },
        {
          "term": "restoring",
          "meaning": "The original object method is put back after a replacement."
        },
        {
          "term": "hook",
          "meaning": "A registered function runs before or after tests."
        }
      ],
      "examples": [
        {
          "title": "Record a callback call",
          "language": "javascript",
          "environment": "node",
          "code": "function greet(name, send) {\n  return send('Hello ' + name);\n}\nconst { test, expect } = require('@jest/globals');\ntest('sends one greeting', () => {\n  const send = jest.fn().mockReturnValue('sent');\n  expect(greet('Mira', send)).toBe('sent');\n  expect(send).toHaveBeenCalled();\n  expect(send).toHaveBeenCalledTimes(1);\n  expect(send).toHaveBeenCalledWith('Hello Mira');\n});",
          "walkthrough": [
            "Step 1: Define a function that receives a sending callback.",
            "Step 2: Build the greeting and return the callback result.",
            "Step 3: Load the test and expect helpers through CommonJS.",
            "Step 4: Start a test for one greeting.",
            "Step 5: Create a recording callback that returns sent.",
            "Step 6: Run the real greeting function and check its returned value.",
            "Step 7: Check that the callback ran at least once.",
            "Step 8: Require exactly one callback call.",
            "Step 9: Check that the call contained the expected greeting.",
            "Step 10: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Control returns and inspect call history",
          "language": "javascript",
          "environment": "node",
          "code": "function makeTotal(price, fee) {\n  return price + fee(price);\n}\nasync function readName(load) {\n  const user = await load(7);\n  return user.name;\n}\nconst { test, expect } = require('@jest/globals');\ntest('records changing fee results', () => {\n  const fee = jest.fn().mockReturnValue(2).mockReturnValueOnce(0);\n  expect(makeTotal(10, fee)).toBe(10);\n  expect(makeTotal(20, fee)).toBe(22);\n  expect(fee.mock.calls).toEqual([[10], [20]]);\n  expect(fee.mock.lastCall).toEqual([20]);\n  expect(fee.mock.results[0]).toEqual({ type: 'return', value: 0 });\n  expect(fee).toHaveBeenLastCalledWith(20);\n  fee.mockImplementation(price => price / 10);\n  expect(makeTotal(30, fee)).toBe(33);\n});\ntest('handles chosen promise outcomes', async () => {\n  const load = jest.fn().mockResolvedValue({ name: 'Mira' });\n  await expect(readName(load)).resolves.toBe('Mira');\n  expect(load).toHaveBeenCalledWith(7);\n  load.mockRejectedValue(new Error('Unavailable'));\n  await expect(readName(load)).rejects.toThrow('Unavailable');\n});",
          "walkthrough": [
            "Step 1: Define the real function that adds a fee.",
            "Step 2: Ask the supplied fee function for a charge and add it.",
            "Step 3: Define a real async function that reads a user name.",
            "Step 4: Wait for the supplied loader to return user seven.",
            "Step 5: Return the user name from the loaded object.",
            "Step 6: Load the test and expect helpers through CommonJS.",
            "Step 7: Start a test of changing callback results.",
            "Step 8: Choose a usual fee of two and a first fee of zero.",
            "Step 9: Check that the first calculation uses the one-call zero.",
            "Step 10: Check that the next calculation uses the usual fee.",
            "Step 11: Inspect both argument arrays in their original order.",
            "Step 12: Check the newest argument array.",
            "Step 13: Inspect the first call’s normal returned value.",
            "Step 14: Check the latest call using a direct call matcher.",
            "Step 15: Replace fixed returns with a calculation from the supplied price.",
            "Step 16: Check the total produced by the new calculation.",
            "Step 17: Start a test for fulfilled and rejected loader promises.",
            "Step 18: Create a loader that returns a fulfilled promise containing a name.",
            "Step 19: Await the real reader and check the returned name.",
            "Step 20: Check that the reader asked for identifier seven.",
            "Step 21: Change the loader to return a rejected promise.",
            "Step 22: Await the real reader’s failure and check the error message.",
            "Step 23: Jest reports Tests: 2 passed, 2 total."
          ],
          "output": "Tests: 2 passed, 2 total"
        },
        {
          "title": "Fix calls left over from an earlier test",
          "language": "javascript",
          "environment": "node",
          "code": "function notify(send) {\n  send('saved');\n}\nconst send = jest.fn();\nbeforeEach(() => {\n  jest.clearAllMocks();\n});\nconst { test, expect } = require('@jest/globals');\ntest('first save sends once', () => {\n  notify(send);\n  expect(send).toHaveBeenCalledTimes(1);\n});\ntest('second save also sends once', () => {\n  notify(send);\n  expect(send).toHaveBeenCalledTimes(1);\n});",
          "walkthrough": [
            "Step 1: Define a real function that requests one notification.",
            "Step 2: Call the supplied sender with the saved message.",
            "Step 3: Create a shared recording sender for both tests.",
            "Step 4: Register cleanup before each test.",
            "Step 5: Clear recorded calls while keeping the sender behavior.",
            "Step 6: Load the test and expect helpers through CommonJS.",
            "Step 7: Start the first save test.",
            "Step 8: Run the real notifier with the shared sender.",
            "Step 9: Check exactly one call for this test.",
            "Step 10: Start the second independent save test.",
            "Step 11: Run the same notifier after cleanup has emptied earlier calls.",
            "Step 12: Check one call again; removing beforeEach leaves two calls and fails this test.",
            "Step 13: Jest reports Tests: 2 passed, 2 total; the version without beforeEach fails the second test with two recorded calls."
          ],
          "output": "Tests: 2 passed, 2 total"
        }
      ],
      "keyPoints": [
        "jest.fn records calls and starts by returning undefined.",
        "Check call arguments and counts to describe required behavior.",
        "One-call returns are used before the usual return behavior.",
        "Promise helpers choose fulfilled or rejected results.",
        "Clear keeps behavior, reset removes it, and restore reinstalls a spied method.",
        "Clear shared histories before each test or create fresh mocks."
      ],
      "commonMistakes": [
        "Sharing a mock without clearing history makes call counts include earlier tests.",
        "Using mockReset when only call cleanup was needed also removes configured behavior.",
        "Treating a rejected promise as a recorded synchronous throw misreads mock.results."
      ],
      "links": [
        {
          "title": "Mock Functions",
          "url": "https://jestjs.io/docs/mock-functions",
          "kind": "article",
          "language": "English",
          "why": "Introduces callback recording and chosen return values with small examples."
        }
      ]
    },
    {
      "topicId": "jest-mock-modules",
      "summary": "Module mocks replace functions loaded from another file or package. Spies watch existing methods and can temporarily replace their behavior.",
      "syntax": [
        {
          "title": "Automatically replace a local module",
          "language": "javascript",
          "code": "jest.mock('./module');\nconst service = require('./module');",
          "parts": [
            {
              "part": "jest.mock('./module')",
              "meaning": "Requests generated fake exports when this module is loaded."
            },
            {
              "part": "require('./module')",
              "meaning": "Loads the mocked CommonJS exports."
            }
          ]
        },
        {
          "title": "Choose exports with a factory",
          "language": "javascript",
          "code": "jest.mock('./module', () => ({\n  load: jest.fn().mockResolvedValue({ id: 7 })\n}));\nconst service = require('./module');",
          "parts": [
            {
              "part": "() => ({",
              "meaning": "Starts a factory that builds the replacement exports object."
            },
            {
              "part": "load",
              "meaning": "Names the exported function that callers will receive."
            },
            {
              "part": "jest.fn().mockResolvedValue({ id: 7 })",
              "meaning": "Creates a recording loader that returns a fixed fulfilled promise."
            }
          ]
        },
        {
          "title": "Watch a method and clean up",
          "language": "javascript",
          "code": "afterEach(() => {\n  jest.restoreAllMocks();\n});\ntest('watches a method', () => {\n  const spy = jest.spyOn(service, 'load');\n  service.load();\n  expect(spy).toHaveBeenCalledTimes(1);\n});",
          "parts": [
            {
              "part": "afterEach",
              "meaning": "Registers cleanup after every test in this scope."
            },
            {
              "part": "jest.restoreAllMocks()",
              "meaning": "Restores methods replaced by spyOn and properties replaced by replaceProperty."
            },
            {
              "part": "jest.spyOn(service, 'load')",
              "meaning": "Records calls to the existing method and initially runs its real body."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Replace the connection you cannot control",
          "points": [
            "A module is code loaded from a file or package. A dependency is another piece of code your function relies on to finish its work.",
            "Think of practicing a delivery with a pretend receiving desk. Replacing a database or network module lets you test your delivery decisions in a controlled setting.",
            "Module mocks can cut off databases, network requests, clocks, and outside services. Your own code stays real while the chosen connection supplies predictable behavior.",
            "A focused test checks what your code does with a response or failure. It cannot prove that the real database or outside service works correctly."
          ]
        },
        {
          "heading": "Load replacement exports",
          "points": [
            "CommonJS is the module style that loads code with require and shares values through module.exports. These examples use that style throughout each test file.",
            "Calling jest.mock('./module') requests an automatic mock for that module. Its exported functions become recording functions that normally return undefined until you choose behavior.",
            "A factory is a function that builds the replacement exports. Pass one as the second jest.mock argument to choose exactly which functions and values callers receive during the test.",
            "Configure replacement behavior before running your own function. Like the pretend receiving desk, a module mock must provide the response your delivery code expects."
          ]
        },
        {
          "heading": "Watch a method with a spy",
          "points": [
            "Use jest.spyOn(object, 'method') to record calls to an existing method. By default it still runs the real method, so watching alone does not prevent outside work.",
            "Call mockImplementation or mockReturnValue on the spy when the real method should not run. Set that replacement before calling the function you want to test.",
            "Call spy.mockRestore() afterward to reinstall that method, or use jest.restoreAllMocks() in afterEach. Cleanup then runs even when an expectation fails.",
            "restoreAllMocks handles spies and properties changed with jest.replaceProperty. It does not undo module factories or reinstall methods assigned by hand with jest.fn."
          ]
        },
        {
          "heading": "Keep some real exports",
          "points": [
            "A partial mock replaces only selected exports while keeping others real. Use jest.requireActual to obtain the real module even when a replacement is registered for ordinary require calls.",
            "Inside the factory, copy its real exports into a new object, then overwrite one function. Placing the replacement last makes it win over the copied value.",
            "The realistic example replaces a folder lookup and keeps a path-building helper real. No folder is read, and the returned path stays the same on each system.",
            "Keep in mind that requireActual runs the real module’s loading code. Avoid partial mocks when loading that module would itself start unwanted outside work, such as opening a real connection."
          ]
        },
        {
          "heading": "Understand when factories can run",
          "points": [
            "Hoisting here means moving jest.mock registrations before require calls during Jest’s usual Babel-based code processing. It helps replacements exist before the tested code loads them.",
            "The transform is the code-processing step before execution. Disabling it or using a different setup can change this behavior, so place registrations before require explicitly.",
            "A factory may run when require loads its module, before a later variable assignment happens. Build needed values inside the factory instead of reading later variables.",
            "A variable name beginning with mock may bypass a factory scope check. That name does not initialize the value earlier or make later access automatically safe."
          ]
        },
        {
          "heading": "Fix behavior that leaks between tests",
          "points": [
            "A leak means one test leaves a change that affects another. An unrestored spy can make a later test receive yesterday’s replacement instead of real behavior, hiding bugs or causing misleading failures.",
            "Clearing call history does not restore an original method. Choose restoration for a spy that changed behavior; choose fresh behavior settings for a module mock.",
            "The third example restores a method after each test, then checks its original response. Without cleanup, the second test receives the replacement and fails.",
            "Prefer passing a callback when that keeps the code simple. Use a module mock when controlling a loaded dependency requires replacing its exports before the code runs."
          ]
        }
      ],
      "terms": [
        {
          "term": "module",
          "meaning": "Code loaded from a file or package supplies shared values."
        },
        {
          "term": "dependency",
          "meaning": "Other code is needed by the function being tested."
        },
        {
          "term": "CommonJS",
          "meaning": "This module style uses require to load values and module.exports to share them."
        },
        {
          "term": "factory",
          "meaning": "A function builds the replacement exports for a mocked module."
        },
        {
          "term": "partial mock",
          "meaning": "Selected exports are replaced while other exports remain real."
        },
        {
          "term": "hoisting",
          "meaning": "Code processing moves mock registrations before module loading statements."
        }
      ],
      "examples": [
        {
          "title": "Automatically mock a built-in module",
          "language": "javascript",
          "environment": "node",
          "code": "function hostLabel() {\n  return require('node:os').hostname();\n}\njest.mock('node:os');\nconst os = require('node:os');\ntest('uses a chosen host label', () => {\n  os.hostname.mockReturnValue('test-host');\n  expect(hostLabel()).toBe('test-host');\n  expect(os.hostname).toHaveBeenCalledTimes(1);\n});",
          "walkthrough": [
            "Step 1: Define a real helper that reads a host label through a module.",
            "Step 2: Load the module and call its hostname function when the helper runs.",
            "Step 3: Request automatic replacement of this built-in module.",
            "Step 4: Load its generated exports through CommonJS.",
            "Step 5: Start a test of the real helper.",
            "Step 6: Give the generated hostname mock a fixed result.",
            "Step 7: Run the real helper and check the chosen label.",
            "Step 8: Check that the helper called the replaced export once.",
            "Step 9: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Keep a real helper in a partial module mock",
          "language": "javascript",
          "environment": "node",
          "code": "function reportPath(name) {\n  const path = require('node:path');\n  const os = require('node:os');\n  return path.posix.join(os.homedir(), name);\n}\njest.mock('node:os', () => ({\n  ...jest.requireActual('node:os'),\n  homedir: jest.fn().mockReturnValue('/home/tester')\n}));\nconst os = require('node:os');\nconst path = require('node:path');\nafterEach(() => {\n  jest.restoreAllMocks();\n});\ntest('builds a report path without reading the real home', () => {\n  const join = jest.spyOn(path.posix, 'join');\n  expect(reportPath('report.txt')).toBe('/home/tester/report.txt');\n  expect(os.homedir).toHaveBeenCalledTimes(1);\n  expect(join).toHaveBeenCalledWith('/home/tester', 'report.txt');\n});",
          "walkthrough": [
            "Step 1: Define a real helper that builds a report location without writing files.",
            "Step 2: Load the real path utilities when the helper runs.",
            "Step 3: Load the module whose home-folder function will be replaced.",
            "Step 4: Build a path using forward-slash rules on every operating system.",
            "Step 5: Register a factory for the home-folder module.",
            "Step 6: Copy its real exports so other helpers stay available.",
            "Step 7: Replace only homedir with a fixed recording function.",
            "Step 8: Load the partially replaced module.",
            "Step 9: Load the real path utilities for observing their use.",
            "Step 10: Register cleanup after each test.",
            "Step 11: Restore the spied path method; the module factory remains registered.",
            "Step 12: Start a test of the real report helper.",
            "Step 13: Watch join while allowing its real implementation to run.",
            "Step 14: Check the deterministic path returned by the helper.",
            "Step 15: Check that the home-folder replacement was called once.",
            "Step 16: Check the arguments sent to the real path-building method.",
            "Step 17: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Fix a spy that changes the next test",
          "language": "javascript",
          "environment": "node",
          "code": "function statusLabel(service) {\n  return service.read();\n}\nconst service = { read() { return 'ready'; } };\nafterEach(() => {\n  jest.restoreAllMocks();\n});\nconst { test, expect } = require('@jest/globals');\ntest('simulates an unavailable service', () => {\n  jest.spyOn(service, 'read').mockReturnValue('offline');\n  expect(statusLabel(service)).toBe('offline');\n});\ntest('uses the original service again', () => {\n  expect(statusLabel(service)).toBe('ready');\n});",
          "walkthrough": [
            "Step 1: Define a real helper that asks a service for its status.",
            "Step 2: Return the supplied service method result.",
            "Step 3: Create a small service with an original ready response.",
            "Step 4: Register cleanup after each test, including failing tests.",
            "Step 5: Restore the original read method after any spy replacement.",
            "Step 6: Load the test and expect helpers through CommonJS.",
            "Step 7: Start a test that needs a temporary failure response.",
            "Step 8: Record read calls and replace its returned value with offline.",
            "Step 9: Check the real helper with the temporary replacement.",
            "Step 10: Start a test that requires the original service behavior.",
            "Step 11: Check ready again; removing afterEach leaves offline here and fails this test.",
            "Step 12: Jest reports Tests: 2 passed, 2 total; without afterEach, the second test receives offline and fails."
          ],
          "output": "Tests: 2 passed, 2 total"
        }
      ],
      "keyPoints": [
        "Register module mocks before requiring dependent code.",
        "Automatic mocks generate fake functions; factories choose exports.",
        "spyOn calls the real method until you replace its behavior.",
        "Restore spies after each test to prevent leaked replacements.",
        "requireActual supports partial mocks and executes real loading code.",
        "Build factory values inside the factory to avoid later-variable timing bugs."
      ],
      "commonMistakes": [
        "Assuming spyOn blocks the real method can allow unwanted outside work.",
        "Calling clearAllMocks does not restore the real method replaced by a spy.",
        "Reading a later variable inside a mock factory can fail when require runs too early.",
        "Expecting restoreAllMocks to undo a module factory leaves the module replacement in place."
      ],
      "links": [
        {
          "title": "The Jest Object: module mocks and spies",
          "url": "https://jestjs.io/docs/jest-object",
          "kind": "article",
          "language": "English",
          "why": "Provides runnable patterns for factories, partial replacements, spies, and restoration."
        }
      ]
    },
    {
      "topicId": "jest-mock-fetch",
      "summary": "Replace outgoing requests with planned replies to check your own request code. Check successful replies, error statuses, and broken connections separately.",
      "syntax": [
        {
          "title": "Replace fetch and restore it",
          "language": "javascript",
          "code": "const fetchSpy = jest.spyOn(global, 'fetch').mockResolvedValue({\n  ok: true, status: 200, json: async () => data,\n});\nafterEach(() => jest.restoreAllMocks());",
          "parts": [
            {
              "part": "jest.spyOn(global, 'fetch')",
              "meaning": "Watches the global fetch function and lets you replace its behavior."
            },
            {
              "part": "mockResolvedValue",
              "meaning": "Makes fetch return a promise containing the planned reply."
            },
            {
              "part": "json: async () => data",
              "meaning": "Returns the planned body through a promise."
            },
            {
              "part": "afterEach(() => jest.restoreAllMocks())",
              "meaning": "Restores replaced methods after each test."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A planned reply",
          "points": [
            "Your request code needs checking even when the remote service is unavailable. Replace its reply so the result stays under your control.",
            "Think of rehearsing a phone order with a friend reading prepared replies. Your code practices handling answers without calling the real shop.",
            "Node 22 already provides global fetch, so these tests need no extra request package. Replace fetch before calling your own function.",
            "A response is the object describing an HTTP reply. Give the replacement an ok value, a status number, and a json method."
          ]
        },
        {
          "heading": "Keep both waiting steps",
          "points": [
            "The first await gets the response object. Calling json reads the response body and returns another promise, so await that result too.",
            "The json replacement can be an async function returning a small object. Include the fields your code reads rather than copying everything.",
            "A successful reply uses ok: true and status: 200. Check the returned data so the test proves your function reads the body.",
            "Restore the spy after every test with restoreAllMocks. Otherwise, one prepared reply can silently affect another test and hide its actual setup."
          ]
        },
        {
          "heading": "Separate two kinds of failure",
          "points": [
            "A 404 or 500 response still resolves the fetch promise. Set ok: false and the chosen status to test your status check.",
            "A network failure means no usable HTTP reply arrived. Use mockRejectedValue with an Error, then await rejects.toThrow on your own function.",
            "Check ok before reading successful data. In the examples, an error status becomes an Error containing that status, making the failure clear.",
            "The prepared phone replies now represent success and refusal. A rejected promise represents the call failing before anyone can give an answer."
          ]
        },
        {
          "heading": "Check the request and its limits",
          "points": [
            "Use toHaveBeenCalledWith to check the URL and options. A correct returned value alone could hide a request sent to the wrong address.",
            "A spy calls the original method unless you replace its behavior. Set its planned reply immediately so these tests never reach external services.",
            "For axios, replace its request method with a mock returning the expected data shape. Its usual default rejects unsuccessful statuses, unlike fetch.",
            "These tests prove your handling of planned replies only. Also use an integration test, which checks connected pieces together, against a controlled service."
          ]
        }
      ],
      "terms": [
        {
          "term": "response",
          "meaning": "The object describing an HTTP reply, including its status and body-reading methods."
        },
        {
          "term": "network failure",
          "meaning": "A failed connection that prevents fetch from receiving a usable HTTP reply."
        },
        {
          "term": "integration test",
          "meaning": "A test that checks whether connected pieces work together."
        }
      ],
      "examples": [
        {
          "title": "Read a successful reply",
          "language": "javascript",
          "environment": "node",
          "code": "const { test, expect, afterEach } = require('@jest/globals');\nasync function readName() {\n  const reply = await fetch('https://example.invalid/user', { method: 'GET' });\n  if (!reply.ok) throw new Error(`HTTP ${reply.status}`);\n  return (await reply.json()).name;\n}\nafterEach(() => jest.restoreAllMocks());\ntest('returns the name from a successful reply', async () => {\n  const spy = jest.spyOn(global, 'fetch').mockResolvedValue({ ok: true, status: 200, json: async () => ({ name: 'Mira' }) });\n  await expect(readName()).resolves.toBe('Mira');\n  expect(spy).toHaveBeenCalledWith('https://example.invalid/user', { method: 'GET' });\n});",
          "walkthrough": [
            "Step 1: Loads the test helpers through CommonJS for a Node test.",
            "Step 2: Defines the request function before testing it.",
            "Step 3: Requests a user; the test replaces fetch before this line runs.",
            "Step 4: Turns an unsuccessful status into an error for callers.",
            "Step 5: Reads the body and returns its name field.",
            "Step 6: Restores the original fetch even if a test fails.",
            "Step 7: Starts a test that waits for the request result.",
            "Step 8: Replaces fetch with a successful reply whose body contains a name.",
            "Step 9: Checks the returned name rather than merely running the function.",
            "Step 10: Checks both the destination and request options.",
            "Step 11: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Check status errors and a broken connection",
          "language": "javascript",
          "environment": "node",
          "code": "const { test, expect, afterEach } = require('@jest/globals');\nasync function loadItem() {\n  const reply = await fetch('https://example.invalid/items/7', { method: 'GET' });\n  if (!reply.ok) throw new Error(`HTTP ${reply.status}`);\n  return reply.json();\n}\nafterEach(() => jest.restoreAllMocks());\ntest.each([404, 500])('rejects an HTTP %i reply', async status => {\n  const spy = jest.spyOn(global, 'fetch').mockResolvedValue({ ok: false, status, json: async () => ({}) });\n  await expect(loadItem()).rejects.toThrow(`HTTP ${status}`);\n  expect(spy).toHaveBeenCalledWith('https://example.invalid/items/7', { method: 'GET' });\n});\ntest('preserves a network failure', async () => {\n  const spy = jest.spyOn(global, 'fetch').mockRejectedValue(new Error('offline'));\n  await expect(loadItem()).rejects.toThrow('offline');\n  expect(spy).toHaveBeenCalledWith('https://example.invalid/items/7', { method: 'GET' });\n});",
          "walkthrough": [
            "Step 1: Loads CommonJS test helpers for the complete example.",
            "Step 2: Defines the request function independently of the replacement replies.",
            "Step 3: Calls fetch with a fixed URL and explicit request method.",
            "Step 4: Rejects unsuccessful HTTP replies with a useful status message.",
            "Step 5: Returns the body promise when the status permits success.",
            "Step 6: Restores fetch after each case to prevent shared replacement state.",
            "Step 7: Runs separate tests for missing data and a server error.",
            "Step 8: Provides a resolved reply rather than confusing HTTP errors with connection failures.",
            "Step 9: Waits for the function to reject with the chosen status.",
            "Step 10: Checks that error handling still used the intended request.",
            "Step 11: Checks the separate case where no response arrives.",
            "Step 12: Makes fetch reject immediately without attempting any connection.",
            "Step 13: Checks that the caller receives the connection error.",
            "Step 14: Confirms the failed attempt had the correct URL and options.",
            "Step 15: Jest reports Tests: 3 passed, 3 total."
          ],
          "output": "Tests: 3 passed, 3 total"
        }
      ],
      "keyPoints": [
        "Replace fetch before running request code.",
        "HTTP error statuses resolve; network failures reject.",
        "Provide ok, status, and a promise-returning json method.",
        "Check request options as well as returned data.",
        "Restore spies and keep integration checks for real connections."
      ],
      "commonMistakes": [
        "Using mockRejectedValue for a 404 confuses HTTP status handling with a network failure.",
        "Creating a spy without replacing its behavior can send a real request.",
        "Returning plain data instead of a response object skips the body-reading behavior."
      ],
      "links": [
        {
          "title": "Mock Functions · Jest",
          "url": "https://jestjs.io/docs/mock-functions",
          "kind": "article",
          "language": "English",
          "why": "Shows planned async replies and checking how request methods were called."
        }
      ]
    },
    {
      "topicId": "jest-mock-time",
      "summary": "Fix the clock and random values when a test needs predictable results. Restore replacements so later tests keep their normal behavior.",
      "syntax": [
        {
          "title": "Freeze dates and replace randomness",
          "language": "javascript",
          "code": "jest.useFakeTimers();\njest.setSystemTime(new Date('2026-01-01T00:00:00Z'));\nconst random = jest.spyOn(Math, 'random').mockReturnValue(0.5);\n// Run code and check its result.\nrandom.mockRestore();\njest.useRealTimers();",
          "parts": [
            {
              "part": "jest.setSystemTime(new Date('2026-01-01T00:00:00Z'))",
              "meaning": "Set the fake clock to a known instant."
            },
            {
              "part": "jest.spyOn(Math, 'random').mockReturnValue(0.5)",
              "meaning": "Replace random draws with the number 0.5."
            },
            {
              "part": "random.mockRestore()",
              "meaning": "Restore the original random function."
            }
          ]
        },
        {
          "title": "Pass changing inputs into the function",
          "language": "javascript",
          "code": "function makeRecord(clock = Date.now, random = Math.random) {\n  return { createdAt: clock(), score: random() };\n}",
          "parts": [
            {
              "part": "clock = Date.now",
              "meaning": "Use the real clock unless the caller supplies another function."
            },
            {
              "part": "random = Math.random",
              "meaning": "Use real randomness unless the caller supplies another function."
            },
            {
              "part": "clock()",
              "meaning": "Read the time through the supplied function."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Choose known inputs",
          "points": [
            "Checking changing dates is like checking a receipt against yesterday's timestamp. Choose a known clock value before comparing the result with an expected value.",
            "Date.now() and new Date() depend on when code runs; Math.random() supplies changing numbers. Fixed comparisons against them can fail unpredictably across repeated runs.",
            "After jest.useFakeTimers(), call jest.setSystemTime(new Date('2026-01-01T00:00:00Z')). Both date calls now use that instant until fake time advances; existing timers do not fire automatically.",
            "Fake timers do not fix Math.random(). Use jest.spyOn(Math, 'random').mockReturnValue(0.5), then restore the spy after the test finishes, even if a check fails."
          ]
        },
        {
          "heading": "Keep the change local",
          "points": [
            "The receipt comparison becomes dependable when the example creates its record under the chosen clock. The expected date now describes a controlled input.",
            "Dependency injection means passing a needed function into your code. Accept clock = Date.now or random = Math.random, then supply fixed functions in tests.",
            "This approach avoids replacing shared functions and makes changing inputs visible. It helps small calculation tests that do not need to change global time.",
            "A leftover random spy makes later tests receive 0.5 unexpectedly. Use jest.restoreAllMocks() and jest.useRealTimers() in afterEach to restore both kinds of shared behavior."
          ]
        }
      ],
      "terms": [
        {
          "term": "dependency injection",
          "meaning": "Dependency injection passes needed values or functions into code instead of choosing them inside it."
        },
        {
          "term": "system time",
          "meaning": "System time is the current date and time reported by the clock."
        }
      ],
      "examples": [
        {
          "title": "A record with a fixed date and score",
          "language": "javascript",
          "environment": "node",
          "code": "function record() { return { date: new Date().toISOString(), score: Math.random() }; }\nconst { test, expect, afterEach } = require('@jest/globals');\nafterEach(() => { jest.restoreAllMocks(); jest.useRealTimers(); });\ntest('uses known changing inputs', () => {\n  jest.useFakeTimers();\n  jest.setSystemTime(new Date('2026-01-01T00:00:00Z'));\n  jest.spyOn(Math, 'random').mockReturnValue(0.5);\n  const result = record();\n  expect(result.date).toBe('2026-01-01T00:00:00.000Z');\n  expect(result.score).toBe(0.5);\n});",
          "walkthrough": [
            "Step 1: Define a function that reads the current date and draws a random score.",
            "Step 2: Load the test helpers with CommonJS.",
            "Step 3: Restore spies and real timers after each test to prevent shared changes from leaking.",
            "Step 4: Start a test using a known date and number.",
            "Step 5: Enable the controllable clock before fixing its date.",
            "Step 6: Set the clock to midnight in UTC on the chosen date.",
            "Step 7: Replace random draws with 0.5 so the result is predictable.",
            "Step 8: Create the record while both replacements are active.",
            "Step 9: Check the complete date text, including milliseconds.",
            "Step 10: Check that the score uses the chosen number.",
            "Step 11: The output is Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "Fixed inputs make time and random checks repeatable.",
        "setSystemTime needs fake timers and does not run due timers itself.",
        "Fake timers leave Math.random unchanged.",
        "Restore spies and real timers after each test.",
        "Passing a clock or random function avoids shared replacements."
      ],
      "commonMistakes": [
        "Comparing a real current date with fixed text makes the check depend on the run time.",
        "Expecting fake timers to fix random values leaves an uncontrolled input.",
        "Leaving a random spy active changes later tests."
      ],
      "links": [
        {
          "title": "The Jest Object",
          "url": "https://jestjs.io/docs/jest-object",
          "kind": "article",
          "language": "English",
          "why": "The setSystemTime section shows how to choose a known date."
        }
      ]
    },
    {
      "topicId": "jest-supertest",
      "summary": "Use supertest to send requests through Express routes and check their replies. This checks routing, middleware, and response handling together.",
      "syntax": [
        {
          "title": "Send and inspect requests",
          "language": "javascript",
          "code": "const supertest = require('supertest');\ntest('returns the requested record', async () => {\n  const res = await supertest(app).get('/items/7').expect(200);\n  expect(res.body).toEqual(expected);\n});",
          "parts": [
            {
              "part": "supertest(app)",
              "meaning": "Builds a request against the Express request handler."
            },
            {
              "part": ".get('/items/7')",
              "meaning": "Chooses the HTTP method and path."
            },
            {
              "part": ".expect(200)",
              "meaning": "Checks the HTTP status through supertest."
            },
            {
              "part": "res.body",
              "meaning": "Contains the parsed JSON response body."
            }
          ]
        },
        {
          "title": "Send JSON and authorization",
          "language": "javascript",
          "code": "test('creates a record', async () => {\n  const res = await supertest(app).post('/items')\n    .set('Authorization', 'Bearer test-token')\n    .send({ name: 'Pen' })\n    .expect(201);\n});",
          "parts": [
            {
              "part": ".set('Authorization', 'Bearer test-token')",
              "meaning": "Adds a fixed test token to the request header."
            },
            {
              "part": ".send({ name: 'Pen' })",
              "meaning": "Sends the object as a JSON request body."
            },
            {
              "part": ".expect(201)",
              "meaning": "Checks that creating a record reports success."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Send a request through the routes",
          "points": [
            "A route can return the right value alone but fail when middleware runs before it during a complete request. Send a request through those connected pieces together, starting with a small route whose failures remain easy to understand.",
            "Think of checking a parcel through a sorting desk. You check its label, permission, and contents together rather than checking one worker alone.",
            "Supertest is a library that sends test requests to an HTTP handler and checks replies. Give it the Express object containing your routes.",
            "This is an integration check because the request crosses routing and middleware before reaching your assertions. It does not require a deployed service."
          ]
        },
        {
          "heading": "Separate setup from listening",
          "points": [
            "In a real project, export the Express object with module.exports = app after registering middleware and routes. Keep app.listen in a separate startup file.",
            "Require that exported object in tests and call supertest(app).get with a path. You do not call listen yourself or choose a fixed port.",
            "Supertest internally opens a temporary local listener and closes it after the request finishes, so you manage no permanent server. These requests stay local and contact no external API, unlike requests aimed at a remote service on the internet.",
            "The examples define small setup functions to keep each test file independent. In larger projects, the same setup belongs in the exported server module."
          ]
        },
        {
          "heading": "Read the whole reply",
          "points": [
            "Await the request before reading res.status, res.headers, or res.body. Supertest also provides expect(200), which checks the status within its request chain.",
            "A response header is a named value describing the reply. Check res.headers['content-type'] for JSON when the route promises a JSON body.",
            "Check meaningful body fields alongside the status, choosing values your callers depend on rather than every incidental detail in the reply. A 200 reply containing another record would pass a status-only test while breaking the caller.",
            "Like the parcel desk, inspect both the label and contents. Here, the status and headers describe delivery, while res.body contains the requested data."
          ]
        },
        {
          "heading": "Create records and check permission",
          "points": [
            "Call post with the route path and send an object using .send(). Add express.json before routes so Express reads the incoming JSON body.",
            "Check 201 and the returned record after valid input. Check 400 for invalid input, including the error body your caller expects to display.",
            "Authorization is the request header carrying access credentials. Send a fixed test token with .set('Authorization', 'Bearer test-token') for a protected route.",
            "Check 401 when credentials are missing or invalid, then check success with accepted credentials. Check 404 for an unknown path or missing record separately."
          ]
        },
        {
          "heading": "Exercise error handling",
          "points": [
            "An error handler should produce a predictable status and safe body. Trigger a controlled failure so the test checks that response without external services.",
            "Express 5 forwards rejected promises returned by route handlers into error handling without an extra catch around the returned promise. An async handler that throws therefore reaches the error middleware automatically, which you can check with an ordinary awaited request.",
            "Register error middleware after routes with all four parameters: err, req, res, next. Keep that signature even when next is unused in the body.",
            "Check the error status and public message rather than depending on an internal stack trace. The third example returns a fixed, safe failure message."
          ]
        },
        {
          "heading": "Wait and let requests finish",
          "points": [
            "Every request must be awaited or returned from the test, even when the request chain contains its own status expectation. Otherwise, Jest may finish before the response check runs and miss a broken expectation that should have failed the test.",
            "The third example includes an unused broken test body as a comment, followed by the working awaited version. Its reported result belongs to the fix.",
            "Starting a permanent server inside a test can keep Jest running after checks finish. Import the exported handler instead of importing the startup file.",
            "If a test deliberately creates a server itself, close it during cleanup and wait for closure. Do not force Jest to exit and hide unfinished work."
          ]
        }
      ],
      "terms": [
        {
          "term": "supertest",
          "meaning": "A library for sending local HTTP test requests and checking their responses."
        },
        {
          "term": "response header",
          "meaning": "A named value describing an HTTP reply, such as its content type."
        },
        {
          "term": "Authorization",
          "meaning": "The HTTP request header commonly used to carry access credentials."
        },
        {
          "term": "temporary listener",
          "meaning": "A local server socket opened for the request and closed when its work finishes."
        }
      ],
      "examples": [
        {
          "title": "Check status, headers, and JSON",
          "language": "javascript",
          "environment": "node",
          "code": "const express = require('express');\nconst supertest = require('supertest');\nfunction makeApp() {\n  const app = express();\n  app.get('/health', (req, res) => res.json({ ready: true }));\n  return app;\n}\ntest('health replies with ready JSON', async () => {\n  const res = await supertest(makeApp()).get('/health').expect(200);\n  expect(res.headers['content-type']).toMatch(/json/);\n  expect(res.status).toBe(200);\n  expect(res.body).toEqual({ ready: true });\n});",
          "walkthrough": [
            "Step 1: Loads Express through CommonJS.",
            "Step 2: Loads the request testing library.",
            "Step 3: Defines a reusable handler setup without starting a permanent server.",
            "Step 4: Creates the Express object that holds the routes.",
            "Step 5: Adds a small route with a predictable JSON reply.",
            "Step 6: Returns the handler for supertest to use.",
            "Step 7: Starts a test that waits for the complete response.",
            "Step 8: Sends a local request and checks the success status.",
            "Step 9: Checks that the reply declares a JSON content type.",
            "Step 10: Shows where the returned response stores its status.",
            "Step 11: Checks the actual JSON data returned by the route.",
            "Step 12: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Create a protected record and reject invalid requests",
          "language": "javascript",
          "environment": "node",
          "code": "const express = require('express'); const supertest = require('supertest');\nfunction makeApp() {\n  const app = express();\n  app.use(express.json());\n  app.post('/items', (req, res) => {\n    if (req.get('Authorization') !== 'Bearer test-token') return res.status(401).json({ error: 'Unauthorized' });\n    if (typeof req.body?.name !== 'string' || !req.body.name.trim()) return res.status(400).json({ error: 'Name required' });\n    return res.status(201).json({ id: 1, name: req.body.name });\n  });\n  return app;\n}\ntest('creates an item for an accepted token', async () => {\n  const res = await supertest(makeApp()).post('/items').set('Authorization', 'Bearer test-token').send({ name: 'Pen' }).expect(201);\n  expect(res.body).toEqual({ id: 1, name: 'Pen' });\n});\ntest('rejects a missing name', async () => {\n  const res = await supertest(makeApp()).post('/items').set('Authorization', 'Bearer test-token').send({}).expect(400);\n  expect(res.body).toEqual({ error: 'Name required' });\n});\ntest.each([undefined, 'Bearer wrong'])('rejects credentials: %s', async token => {\n  const request = supertest(makeApp()).post('/items').send({ name: 'Pen' });\n  if (token) request.set('Authorization', token);\n  await request.expect(401);\n});\ntest('rejects an unknown path', async () => {\n  await supertest(makeApp()).get('/missing').expect(404);\n});",
          "walkthrough": [
            "Step 1: Loads Express and supertest through CommonJS for the local request checks.",
            "Step 2: Defines a fresh handler setup for each test.",
            "Step 3: Creates an independent Express object.",
            "Step 4: Reads JSON bodies before the create route runs.",
            "Step 5: Registers the protected create route.",
            "Step 6: Rejects missing or incorrect credentials using a fixed demonstration token.",
            "Step 7: Rejects missing, incorrectly typed, or blank names before creating anything.",
            "Step 8: Returns a predictable created record without a database dependency.",
            "Step 9: Returns the routes without calling listen.",
            "Step 10: Checks the successful create behavior.",
            "Step 11: Sends authorized JSON and waits for the created status.",
            "Step 12: Checks the created record rather than only the status.",
            "Step 13: Checks validation independently of permission.",
            "Step 14: Sends authorized but invalid input and checks its rejection.",
            "Step 15: Checks the public validation message.",
            "Step 16: Runs separate missing-token and invalid-token cases.",
            "Step 17: Prepares valid input so permission is the reason for rejection.",
            "Step 18: Adds the bad token only for the invalid-token case.",
            "Step 19: Waits for the unauthorized status check in both cases.",
            "Step 20: Checks routing for an unknown resource path.",
            "Step 21: Waits for the not-found response.",
            "Step 22: Jest reports Tests: 5 passed, 5 total."
          ],
          "output": "Tests: 5 passed, 5 total"
        },
        {
          "title": "Fix a forgotten await in an error response test",
          "language": "javascript",
          "environment": "node",
          "code": "const express = require('express');\nconst supertest = require('supertest');\nfunction makeApp() {\n  const app = express();\n  app.get('/broken', async () => { throw new Error('storage unavailable'); });\n  app.use((err, req, res, next) => res.status(500).json({ error: 'Request failed' }));\n  return app;\n}\n// Bug: test('handles errors', () => { supertest(makeApp()).get('/broken').expect(200); });\ntest('returns a safe 500 reply after a route rejects', async () => {\n  const res = await supertest(makeApp()).get('/broken').expect(500);\n  expect(res.body).toEqual({ error: 'Request failed' });\n});",
          "walkthrough": [
            "Step 1: Loads Express 5, which forwards errors from returned route promises.",
            "Step 2: Loads the request helper.",
            "Step 3: Defines a handler with a controlled failure.",
            "Step 4: Creates a fresh Express object.",
            "Step 5: Throws inside an async route to exercise error handling.",
            "Step 6: Uses all four middleware parameters and returns a safe error body.",
            "Step 7: Returns the handler without leaving a permanent server running.",
            "Step 8: Shows the unexecuted bug: the request is neither awaited nor returned, so its wrong expectation can be missed.",
            "Step 9: Runs the corrected version and waits for its work.",
            "Step 10: Awaits the request so a wrong status would fail this test.",
            "Step 11: Checks the public error body without exposing internal details.",
            "Step 12: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "Export the Express handler separately from the listen call.",
        "Supertest manages a temporary local listener; no fixed port is needed.",
        "Await or return every request.",
        "Check status, headers, and meaningful body fields.",
        "Check valid input, invalid input, permission, missing resources, and errors.",
        "Register four-parameter error middleware after routes."
      ],
      "commonMistakes": [
        "Importing the startup file can leave a server running after the tests finish.",
        "Forgetting await or return can leave response checks outside the test lifetime.",
        "Adding express.json after routes prevents those routes from reading JSON bodies.",
        "Treating a fixed demonstration token as production authentication skips real token verification."
      ],
      "links": [
        {
          "title": "supertest README",
          "url": "https://github.com/forwardemail/supertest#readme",
          "kind": "article",
          "language": "English",
          "why": "Shows short requests, JSON checks, headers, and promise-based tests."
        }
      ]
    },
    {
      "topicId": "jest-database",
      "summary": "Database tests need disposable data and their own database. A temporary local database checks real queries without changing valuable records.",
      "syntax": [
        {
          "title": "Open, clean, and close a test database",
          "language": "javascript",
          "code": "beforeAll(async () => {\n  server = await MongoMemoryServer.create();\n  await mongoose.connect(server.getUri());\n}, 60000);\nbeforeEach(async () => { await Item.deleteMany({}); });\nafterAll(async () => {\n  await mongoose.disconnect();\n  if (server) await server.stop();\n});",
          "parts": [
            {
              "part": "MongoMemoryServer.create()",
              "meaning": "Start a disposable local database on an available port."
            },
            {
              "part": "mongoose.connect(server.getUri())",
              "meaning": "Connect only to the temporary server address."
            },
            {
              "part": "await Item.deleteMany({})",
              "meaning": "Remove every record from this collection before each test."
            },
            {
              "part": "await mongoose.disconnect()",
              "meaning": "Close database connections before stopping the server."
            },
            {
              "part": "await server.stop()",
              "meaning": "Stop the database process and clean up its temporary storage."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Use disposable records",
          "points": [
            "A test database is like a practice notebook: mistakes must not erase useful work. Never point destructive test cleanup at your real database connection.",
            "Isolation means each test owns its starting data. Create required records inside each test, so it runs alone without relying on earlier tests.",
            "mongodb-memory-server starts a real, temporary local database. It chooses an available port and needs a database binary, sometimes downloaded during setup.",
            "Start the server in beforeAll and connect using its generated address. In afterAll, disconnect first, then stop the server to release resources."
          ]
        },
        {
          "heading": "Start each test clean",
          "points": [
            "The practice notebook needs fresh pages: use beforeEach to clear every collection your tests use. Await cleanup before creating the records for a test.",
            "A common bug leaves an earlier record behind, making a later count too high. Clear collections before each test instead of depending on execution order.",
            "The example clears its single collection, creates one record, and checks its count. A second test proves the next starting count is zero again.",
            "Starting a database costs time compared with testing calculations alone. Mock the model for pure logic tests; keep real database tests for queries and storage behavior."
          ]
        }
      ],
      "terms": [
        {
          "term": "isolation",
          "meaning": "Isolation gives each test its own starting conditions without leftovers from another test."
        },
        {
          "term": "in-memory database",
          "meaning": "An in-memory test database provides disposable storage and may still use temporary files."
        },
        {
          "term": "database binary",
          "meaning": "A database binary is the executable program that runs the database server."
        }
      ],
      "examples": [
        {
          "title": "Records do not leak between tests",
          "language": "javascript",
          "environment": "node",
          "code": "function countItems() { return Item.countDocuments({}); }\nconst mongoose = require('mongoose');\nconst { MongoMemoryServer } = require('mongodb-memory-server');\nconst { test, expect, beforeAll, beforeEach, afterAll } = require('@jest/globals');\nconst Item = mongoose.model('Item', new mongoose.Schema({ name: String }));\nlet server;\nbeforeAll(async () => { server = await MongoMemoryServer.create(); await mongoose.connect(server.getUri()); }, 60000);\nbeforeEach(async () => { await Item.deleteMany({}); });\nafterAll(async () => { await mongoose.disconnect(); if (server) await server.stop(); });\ntest('counts its own record', async () => { await Item.create({ name: 'pen' }); expect(await countItems()).toBe(1); });\ntest('starts empty again', async () => { expect(await countItems()).toBe(0); });",
          "walkthrough": [
            "Step 1: Define a small query function; it will use the model after setup finishes.",
            "Step 2: Load the database connection library with CommonJS.",
            "Step 3: Load the temporary database server helper.",
            "Step 4: Load test helpers and the hooks used for setup and cleanup.",
            "Step 5: Define one collection model with a name field.",
            "Step 6: Keep the server reference so cleanup can stop it.",
            "Step 7: Start a temporary server and connect before tests, allowing up to 60 seconds for setup.",
            "Step 8: Remove all records from this collection before each test.",
            "Step 9: Close the connection and stop the server after all tests finish.",
            "Step 10: Create this test's record and check that the query counts exactly one.",
            "Step 11: Check that cleanup gives the next test an empty collection.",
            "Step 12: The output is Tests: 2 passed, 2 total."
          ],
          "output": "Tests: 2 passed, 2 total"
        }
      ],
      "keyPoints": [
        "Use a disposable database address for every destructive test.",
        "Start once in beforeAll and stop in afterAll.",
        "Clear every used collection in beforeEach and await it.",
        "Create the required data inside each test.",
        "Mock models for pure logic and use database tests for real queries."
      ],
      "commonMistakes": [
        "Using a real database connection lets cleanup erase valuable records.",
        "Leaving records behind makes later counts depend on earlier tests.",
        "Skipping disconnect or server cleanup can keep the test process alive."
      ],
      "links": [
        {
          "title": "Integration with Test Runners",
          "url": "https://typegoose.github.io/mongodb-memory-server/docs/guides/integration-examples/test-runners/",
          "kind": "article",
          "language": "English",
          "why": "Shows database setup, cleanup, and test runner integration."
        }
      ]
    },
    {
      "topicId": "jest-what-to-test",
      "summary": "Check the behavior callers depend on, starting with costly mistakes. Give each test a name that explains the situation and expected result.",
      "explanation": [
        {
          "heading": "Start with an observable result",
          "points": [
            "Ask what a caller should receive or what action should happen. Write the expected result before thinking about loops, helper names, or local variables.",
            "Think of checking a vending machine by inserting money and choosing a drink. You care about the drink and change, not each internal lever.",
            "Behavior is an observable result for a given situation. For a shipping function, that might mean returning zero when an order reaches the free-delivery limit.",
            "A private function is an internal helper that callers do not use directly. Renaming it should leave tests of the public behavior working unchanged."
          ]
        },
        {
          "heading": "Build a useful mix",
          "points": [
            "A unit test checks a small piece of code on its own. Use many of these for calculations, validation rules, and clear input boundaries.",
            "Keep fewer integration tests to check connected pieces, such as a route using validation and error middleware. They catch mismatches that isolated checks miss.",
            "An end-to-end test checks a complete user journey through the running system. Keep a few for important flows because setup and failures cost more.",
            "The test pyramid describes this balance: many small checks, fewer checks across connected parts, and a few complete journeys. Treat it as guidance, not arithmetic."
          ]
        },
        {
          "heading": "Choose valuable cases first",
          "points": [
            "Start with business rules, which are decisions the software must enforce. Examples include discount limits, payment totals, permissions, and whether stock can become negative.",
            "An edge case sits at a rule boundary, such as zero stock or the exact order amount that starts free delivery. Check just below and at important limits, using small inputs that make the rule easy for another reader to understand.",
            "Include error paths and bugs that happened before. A regression test preserves a fixed behavior so the same mistake becomes easier to catch later.",
            "Do not test the library itself, trivial getters, or a copied version of your implementation. Choose checks that could reveal your own incorrect decisions."
          ]
        },
        {
          "heading": "Give each test a clear job",
          "points": [
            "Arrange means preparing inputs, act means calling the code, and assert means checking the result. Keep these steps visible so another reader can follow them.",
            "Aim for one reason to fail per test rather than exactly one expect call, keeping unrelated outcomes in separately named tests. Related checks can describe one returned record or one rejected request, so the failing name still points toward one clear problem.",
            "Name the situation and expected behavior, such as rejects a withdrawal larger than the balance. Avoid names like works, test one, or handles everything.",
            "Use concrete expected values chosen from the rule. The vending-machine check should expect known change, rather than calculating change with the machine's own formula."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Choose a unit test for a self-contained rule and an integration test when the risk lies between pieces. Ask which boundary could actually break.",
            "Use a mock for an external service that would make a focused check slow or unpredictable. Use real local pieces when their connection is the concern.",
            "Test a private helper through the public function whenever possible. If setup becomes awkward, consider extracting an independent rule with its own clear public input.",
            "An interview rule of thumb is: check important behavior at the smallest useful boundary, then add checks where real pieces meet. Avoid mocking every neighbor."
          ]
        },
        {
          "heading": "Use failures as clues",
          "points": [
            "Read the failing test name first to understand the promised behavior. Then compare expected and received values before looking at the reported source line.",
            "Reproduce the failure with that test alone. Check its inputs and setup, then inspect the implementation instead of immediately changing the expected value to match.",
            "Too many mocks can make tests describe an invented system whose pieces always agree. Keep integration checks that would reveal wrong field names or missing middleware.",
            "The bug example uses a truthy check that accepts a wrong price. Its fix checks an exact rule-based amount, making the hidden mistake visible."
          ]
        }
      ],
      "terms": [
        {
          "term": "behavior",
          "meaning": "The result or action a caller can observe for a given situation."
        },
        {
          "term": "private function",
          "meaning": "An internal helper that callers do not use directly."
        },
        {
          "term": "unit test",
          "meaning": "A focused check of a small piece of code on its own."
        },
        {
          "term": "end-to-end test",
          "meaning": "A check of a complete user journey through the running system."
        },
        {
          "term": "edge case",
          "meaning": "An input at or near a boundary where a rule changes."
        },
        {
          "term": "regression test",
          "meaning": "A test that preserves corrected behavior against the same bug returning."
        }
      ],
      "examples": [
        {
          "title": "Name the free-delivery boundary",
          "language": "javascript",
          "environment": "node",
          "code": "const { test, expect } = require('@jest/globals');\nfunction shipping(total) {\n  return total >= 50 ? 0 : 5;\n}\ntest('charges five below the free-delivery limit', () => {\n  const total = 49;\n  const fee = shipping(total);\n  expect(fee).toBe(5);\n});\ntest('gives free delivery at the limit', () => {\n  expect(shipping(50)).toBe(0);\n});",
          "walkthrough": [
            "Step 1: Loads the CommonJS test helpers.",
            "Step 2: Defines the public rule that a caller uses.",
            "Step 3: Makes delivery free at fifty and charges five below it.",
            "Step 4: Names the situation and expected behavior clearly.",
            "Step 5: Arranges an input just below the boundary.",
            "Step 6: Acts by calling the public function.",
            "Step 7: Asserts the fee directly from the stated rule.",
            "Step 8: Names the exact boundary as a separate reason to fail.",
            "Step 9: Checks the boundary without depending on internal helper names.",
            "Step 10: Jest reports Tests: 2 passed, 2 total."
          ],
          "output": "Tests: 2 passed, 2 total"
        },
        {
          "title": "Protect a withdrawal rule",
          "language": "javascript",
          "environment": "node",
          "code": "const { test, expect } = require('@jest/globals');\nfunction withdraw(balance, amount) {\n  if (amount <= 0) throw new Error('Amount must be positive');\n  if (amount > balance) throw new Error('Insufficient funds');\n  return balance - amount;\n}\ntest('subtracts an allowed withdrawal from the balance', () => {\n  const balance = 20;\n  const remaining = withdraw(balance, 7);\n  expect(remaining).toBe(13);\n});\ntest('allows withdrawing the entire balance', () => {\n  expect(withdraw(20, 20)).toBe(0);\n});\ntest('rejects a withdrawal above the balance', () => {\n  expect(() => withdraw(20, 21)).toThrow('Insufficient funds');\n});\ntest.each([0, -1])('rejects a nonpositive amount: %i', amount => {\n  expect(() => withdraw(20, amount)).toThrow('Amount must be positive');\n});",
          "walkthrough": [
            "Step 1: Loads the test helpers with CommonJS.",
            "Step 2: Defines the public operation in whole currency units.",
            "Step 3: Rejects zero and negative withdrawals.",
            "Step 4: Prevents a withdrawal from making the balance negative.",
            "Step 5: Returns the remaining balance for a valid withdrawal.",
            "Step 6: Names the normal behavior.",
            "Step 7: Arranges a known starting balance.",
            "Step 8: Acts with an allowed amount.",
            "Step 9: Checks a concrete result rather than copying a formula into the expectation.",
            "Step 10: Names an allowed boundary separately from the normal case.",
            "Step 11: Checks that exactly emptying the balance is permitted.",
            "Step 12: Names the error path and its cause.",
            "Step 13: Checks the public rejection without testing internal helpers.",
            "Step 14: Runs separate checks for zero and a negative input.",
            "Step 15: Checks the validation rule for each boundary input.",
            "Step 16: Jest reports Tests: 5 passed, 5 total."
          ],
          "output": "Tests: 5 passed, 5 total"
        },
        {
          "title": "Replace a weak check with an exact rule",
          "language": "javascript",
          "environment": "node",
          "code": "const { test, expect } = require('@jest/globals');\nfunction brokenTotal(price, quantity) {\n  return price + quantity;\n}\nfunction total(price, quantity) {\n  return price * quantity;\n}\ntest('weak check accepts an incorrect positive total', () => {\n  expect(brokenTotal(10, 3)).toBeTruthy();\n});\ntest('exact check exposes the bug and accepts the fix', () => {\n  expect(brokenTotal(10, 3)).not.toBe(30);\n  expect(total(10, 3)).toBe(30);\n});",
          "walkthrough": [
            "Step 1: Loads test helpers through CommonJS.",
            "Step 2: Defines an intentionally incorrect calculation for comparison.",
            "Step 3: Adds instead of multiplying, creating a realistic arithmetic bug.",
            "Step 4: Defines the corrected public calculation.",
            "Step 5: Multiplies price by quantity according to the rule.",
            "Step 6: Demonstrates a test that passes wrongly despite the known bug.",
            "Step 7: Passes for thirteen because a truthy check does not establish the correct amount.",
            "Step 8: Runs the useful check while keeping the demonstration passing.",
            "Step 9: Confirms that the broken function violates the known expected amount.",
            "Step 10: Checks the fixed calculation with an independently chosen expected amount.",
            "Step 11: Jest reports Tests: 2 passed, 2 total."
          ],
          "output": "Tests: 2 passed, 2 total"
        }
      ],
      "keyPoints": [
        "Test public behavior instead of private names or call order.",
        "Prioritize business rules, boundaries, error paths, and past bugs.",
        "Keep many unit checks, fewer integration checks, and a few complete journeys.",
        "Arrange inputs, act once, and check one clear behavior.",
        "Use names that state the situation and expected result.",
        "Read the failure before changing either code or expectations."
      ],
      "commonMistakes": [
        "Copying the implementation into the expected calculation can repeat the same bug.",
        "Mocking every connected piece can hide mismatches between real pieces.",
        "A truthy result does not prove that a calculation produced the correct number.",
        "Changing expected values to match a failure without checking the rule can preserve a bug."
      ],
      "links": [
        {
          "title": "Guiding Principles | Testing Library",
          "url": "https://testing-library.com/docs/guiding-principles/",
          "kind": "article",
          "language": "English",
          "why": "Explains why checks should resemble how callers actually use software."
        }
      ]
    },
    {
      "topicId": "jest-coverage",
      "summary": "Coverage reports which parts of your code ran during tests. Use missing areas to find useful checks, then judge whether those checks prove the behavior.",
      "syntax": [
        {
          "title": "Set a starting coverage target",
          "language": "javascript",
          "code": "module.exports = {\n  collectCoverageFrom: ['src/**/*.js'],\n  coverageThreshold: {\n    global: { statements: 80, branches: 80, functions: 80, lines: 80 },\n  },\n};",
          "parts": [
            {
              "part": "collectCoverageFrom",
              "meaning": "Selects source files to count, including matching files that tests never load."
            },
            {
              "part": "'src/**/*.js'",
              "meaning": "Selects JavaScript files inside the source folder and its nested folders."
            },
            {
              "part": "coverageThreshold",
              "meaning": "Sets required coverage levels that make Jest fail when missed."
            },
            {
              "part": "global",
              "meaning": "Applies these requirements across the measured code."
            },
            {
              "part": "branches: 80",
              "meaning": "Requires at least eighty percent of counted branch paths to run."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A map of visited code",
          "points": [
            "Coverage measures which parts of the source ran while tests executed. It helps you find missing checks, but does not judge your expected results.",
            "Think of footprints in rooms during a building inspection. Footprints prove someone entered each room, but they do not prove anyone checked the windows.",
            "Run npx jest --coverage to collect the report. The Tests line still describes passing tests; the separate table describes the code those tests reached.",
            "For ordinary source files, use collectCoverageFrom to include matching files even when no test loads them. Otherwise, untouched files can be absent from measurement."
          ]
        },
        {
          "heading": "Read four different numbers",
          "points": [
            "Statement coverage counts executable instructions that ran. A statement is an instruction such as assigning a value, calling a function, or returning a result.",
            "Branch coverage counts decision paths that ran. A branch is a possible path, such as each side of an if or each outcome of a ternary.",
            "Function coverage counts functions that were called. Calling a function once does not mean its different inputs or failure paths were checked by the tests.",
            "Line coverage counts executable source lines that ran. Several statements can share one line, so line and statement percentages need not be identical."
          ]
        },
        {
          "heading": "Turn gaps into cases",
          "points": [
            "Read each file row under % Stmts, % Branch, % Funcs, and % Lines. Uncovered Line #s points to source lines the tests missed.",
            "Open the source around those numbers and identify the missing situation. An unvisited return after an if often suggests a missing input or error case.",
            "A visited line can still contain an untested branch. Check both sides of a decision even when the line percentage already looks complete.",
            "Treat an eighty percent target as one possible starting agreement, not a universal rule. Raise expectations for important rules and review gaps by their consequences."
          ]
        },
        {
          "heading": "Checks matter more than footprints",
          "points": [
            "A coverageThreshold config can fail the run when required percentages are missed. Set statements, branches, functions, and lines separately to make the agreement explicit.",
            "One hundred percent coverage can still contain wrong calculations. A test that calls a function without an assertion may visit every line and prove nothing.",
            "The first example deliberately includes that weak check; the second fixes it with expected results for both decisions. Its output reports passing checks, not correctness percentages.",
            "Return to the inspection comparison: assertions check the windows after entering the room. Add meaningful expectations before treating a coverage increase as evidence of safer code."
          ]
        }
      ],
      "terms": [
        {
          "term": "coverage",
          "meaning": "A measurement of which source code parts ran during tests."
        },
        {
          "term": "statement",
          "meaning": "An executable instruction such as an assignment, call, or return."
        },
        {
          "term": "branch",
          "meaning": "One possible path through a decision in the code."
        },
        {
          "term": "line coverage",
          "meaning": "The share of executable source lines reached during tests."
        },
        {
          "term": "function coverage",
          "meaning": "The share of counted functions called during tests."
        },
        {
          "term": "coverage threshold",
          "meaning": "A required coverage level that makes the run fail when it is missed."
        }
      ],
      "examples": [
        {
          "title": "Running code without checking its result",
          "language": "javascript",
          "environment": "node",
          "code": "const { test } = require('@jest/globals');\nfunction delivery(total) {\n  return total >= 50 ? 0 : 5;\n}\ntest('weak check only visits the fee calculation', () => {\n  delivery(10);\n});",
          "walkthrough": [
            "Step 1: Loads the CommonJS test helper without any result-checking helper.",
            "Step 2: Defines a fee rule with two possible results.",
            "Step 3: Chooses free delivery or a fee based on the total.",
            "Step 4: Deliberately demonstrates the missing-assertion bug.",
            "Step 5: Runs the fee path but ignores its returned value, so even an incorrect fee could pass.",
            "Step 6: Jest reports Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        },
        {
          "title": "Fix the check and exercise both decisions",
          "language": "javascript",
          "environment": "node",
          "code": "const { test, expect } = require('@jest/globals');\nfunction delivery(total) {\n  return total >= 50 ? 0 : 5;\n}\ntest('charges five below the free-delivery limit', () => {\n  expect(delivery(10)).toBe(5);\n});\ntest('removes the fee at the free-delivery limit', () => {\n  expect(delivery(50)).toBe(0);\n});",
          "walkthrough": [
            "Step 1: Loads the test helper and the helper needed to check results.",
            "Step 2: Defines the same public fee rule.",
            "Step 3: Contains the free-delivery and paid-delivery decisions.",
            "Step 4: Gives the paid path a clear behavior-based name.",
            "Step 5: Fixes the weak check by requiring the actual fee to match the rule.",
            "Step 6: Adds a separate boundary check for the other decision.",
            "Step 7: Checks the free-delivery result rather than merely visiting its line.",
            "Step 8: Jest reports Tests: 2 passed, 2 total."
          ],
          "output": "Tests: 2 passed, 2 total"
        }
      ],
      "keyPoints": [
        "Run npx jest --coverage to see the report.",
        "Statements, branches, functions, and lines measure different kinds of execution.",
        "Use uncovered line numbers to choose missing behavior checks.",
        "Include untouched source files with collectCoverageFrom.",
        "A threshold enforces a target but cannot prove correct expectations.",
        "A test without assertions can pass and still raise coverage."
      ],
      "commonMistakes": [
        "Treating one hundred percent coverage as proof of correctness ignores the quality of assertions.",
        "Checking only line coverage can hide missing decision paths.",
        "Choosing easy checks only to raise a percentage can leave important business rules untested."
      ],
      "links": [
        {
          "title": "Configuring Jest: coverageThreshold",
          "url": "https://jestjs.io/docs/configuration#coveragethreshold-object",
          "kind": "article",
          "language": "English",
          "why": "Shows the four named limits with a concrete configuration example."
        }
      ]
    },
    {
      "topicId": "jest-config",
      "summary": "Configuration tells Jest which tests to find and how to run their code. Extra language syntax may need translation before execution.",
      "syntax": [
        {
          "title": "CommonJS configuration",
          "language": "javascript",
          "code": "module.exports = {\n  testEnvironment: 'node',\n  testMatch: ['**/*.test.js'],\n  roots: ['<rootDir>/src'],\n  setupFilesAfterEnv: ['<rootDir>/test/setup.js'],\n  moduleNameMapper: { '^@/(.*)$': '<rootDir>/src/$1' },\n};",
          "parts": [
            {
              "part": "testEnvironment: 'node'",
              "meaning": "Run tests with Node globals rather than browser globals."
            },
            {
              "part": "testMatch: ['**/*.test.js']",
              "meaning": "Find files whose paths match this test filename pattern."
            },
            {
              "part": "roots: ['<rootDir>/src']",
              "meaning": "Search for source and tests under this directory."
            },
            {
              "part": "setupFilesAfterEnv: ['<rootDir>/test/setup.js']",
              "meaning": "Run this existing setup file after test helpers are installed."
            },
            {
              "part": "moduleNameMapper: { '^@/(.*)$': '<rootDir>/src/$1' }",
              "meaning": "Map matching module paths to source files."
            }
          ]
        },
        {
          "title": "Translate TypeScript with a transformer",
          "language": "javascript",
          "code": "module.exports = {\n  testEnvironment: 'node',\n  transform: { '^.+\\\\.tsx?$': 'ts-jest' },\n};",
          "parts": [
            {
              "part": "transform: { '^.+\\\\.tsx?$': 'ts-jest' }",
              "meaning": "Choose the installed TypeScript transformer for matching files."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Tell the runner what to use",
          "points": [
            "Configuration is a set of instructions, like an address card for a delivery. It tells the test runner where files belong and what they need.",
            "Use jest.config.js with module.exports in CommonJS, or a jest object in package.json. Set its scripts.test value to jest so npm test runs your checks.",
            "testEnvironment selects node or jsdom, a browser simulation installed through jest-environment-jsdom. testMatch chooses filename patterns; roots limits searched folders, like the delivery area.",
            "setupFilesAfterEnv runs setup after test helpers exist. moduleNameMapper rewrites module paths; an alias is a shortcut name for a location, such as @/math."
          ]
        },
        {
          "heading": "Translate extra syntax",
          "points": [
            "A transform translates source code before execution. TypeScript needs supported translation; ES modules need matching settings or translation into CommonJS, which uses require.",
            "ts-jest translates TypeScript and can check types; babel-jest uses configured language presets. @swc/jest uses a fast compiler; neither latter option checks TypeScript types.",
            "@types/jest supplies TypeScript descriptions for global helpers such as test and expect. Install it for those globals; it does not translate or execute tests.",
            "Cannot use import statement outside a module means module handling is mismatched. Cannot find module suggests checking installation, path spelling, or moduleNameMapper settings first."
          ]
        }
      ],
      "terms": [
        {
          "term": "test environment",
          "meaning": "A test environment supplies the globals available while a test runs."
        },
        {
          "term": "transform",
          "meaning": "A transform translates source code into a form the runner can execute."
        },
        {
          "term": "alias",
          "meaning": "An alias is a shortcut name for a module location."
        }
      ],
      "examples": [
        {
          "title": "Check the Node environment",
          "language": "javascript",
          "environment": "node",
          "code": "function hasBrowserWindow() { return typeof window !== 'undefined'; }\nconst { test, expect } = require('@jest/globals');\ntest('runs without a browser window', () => {\n  expect(hasBrowserWindow()).toBe(false);\n});",
          "walkthrough": [
            "Step 1: Define a function that safely checks whether a browser window exists.",
            "Step 2: Load test helpers using CommonJS.",
            "Step 3: Start a test intended for testEnvironment set to node.",
            "Step 4: Check that the Node environment does not provide a browser window.",
            "Step 5: The output is Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "Use one configuration location and an npm test script.",
        "Choose node for server tests or install jsdom for browser globals.",
        "testMatch and roots control which files Jest finds.",
        "setupFilesAfterEnv installs shared test setup.",
        "Match the transform and module settings to the source language.",
        "@types/jest describes helpers but does not compile TypeScript."
      ],
      "commonMistakes": [
        "Choosing jsdom without installing jest-environment-jsdom prevents environment setup.",
        "Installing @types/jest alone does not make TypeScript tests runnable.",
        "Copying roots or setup paths without creating those locations breaks discovery or setup.",
        "Using an alias without a matching path mapping can cause Cannot find module."
      ],
      "links": [
        {
          "title": "Configuring Jest",
          "url": "https://jestjs.io/docs/configuration",
          "kind": "article",
          "language": "English",
          "why": "Lists settings with small configuration examples."
        }
      ]
    },
    {
      "topicId": "jest-snapshots",
      "summary": "A snapshot stores an approved result and compares future results against it. Small, stable results make changes easy to review.",
      "syntax": [
        {
          "title": "Store output beside the test",
          "language": "javascript",
          "code": "test(\"stable message\", () => {\n  expect(message()).toMatchInlineSnapshot(`\"Ready\"`);\n});",
          "parts": [
            {
              "part": "toMatchInlineSnapshot",
              "meaning": "Compare against a saved result written directly inside the test file."
            },
            {
              "part": "`\"Ready\"`",
              "meaning": "Store the expected printed representation of the string."
            }
          ]
        },
        {
          "title": "Allow one changing property",
          "language": "javascript",
          "code": "test(\"record shape\", () => {\n  expect(record()).toMatchSnapshot({\n    createdAt: expect.any(Date),\n  });\n});",
          "parts": [
            {
              "part": "toMatchSnapshot",
              "meaning": "Compare against a saved snapshot file."
            },
            {
              "part": "createdAt: expect.any(Date)",
              "meaning": "Require a Date value while allowing its exact time to change."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Save a readable reference",
          "points": [
            "A snapshot is a saved representation of output, like keeping a sample receipt. Future tests compare new output with that approved reference for unexpected changes.",
            "toMatchSnapshot saves a reference in a __snapshots__ folder beside the test. toMatchInlineSnapshot saves it inside the test file, as in the example.",
            "On an ordinary first run, a missing snapshot is written; later runs compare against it. A mismatch means reviewing whether the changed behavior is intended.",
            "Run npx jest -u to update references after review. A careless update accepts current output, so it can hide a bug."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Choose snapshots for a small stable result or a short error message. Like the sample receipt, the reference should be quick for someone to inspect.",
            "Avoid huge output, current dates, and random identifiers because changes become noisy. Prefer direct checks for important values or behavior that needs an explicit requirement.",
            "Property matchers check selected fields by a rule before saving the rest. For example, createdAt: expect.any(Date) accepts changing dates while checking their kind.",
            "My interview rule: keep snapshots small and read each change as carefully as code. A passing comparison alone does not prove the saved result is correct."
          ]
        }
      ],
      "terms": [
        {
          "term": "snapshot",
          "meaning": "A snapshot is a saved representation of output used for later comparisons."
        },
        {
          "term": "inline snapshot",
          "meaning": "An inline snapshot stores the expected representation inside the test file."
        },
        {
          "term": "property matcher",
          "meaning": "A property matcher checks one field with a rule instead of requiring its exact value."
        }
      ],
      "examples": [
        {
          "title": "A small stable message",
          "language": "javascript",
          "environment": "node",
          "code": "function message() { return 'Ready'; }\nconst { test, expect } = require('@jest/globals');\ntest('keeps its approved message', () => {\n  expect(message()).toMatchInlineSnapshot(`\"Ready\"`);\n});",
          "walkthrough": [
            "Step 1: Define a function with a small stable result that is easy to review.",
            "Step 2: Load test helpers through CommonJS.",
            "Step 3: Start a test comparing the current message with its approved reference.",
            "Step 4: Compare the returned string with the inline snapshot, including its string representation quotes.",
            "Step 5: The output is Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "Snapshots compare current output with an approved reference.",
        "File snapshots live beside tests in __snapshots__.",
        "Inline snapshots live directly in test source.",
        "Use -u only after approving the changed behavior.",
        "Use property matchers for selected changing fields.",
        "Review snapshot changes with the same care as code."
      ],
      "commonMistakes": [
        "Updating every mismatch without reading it can accept a bug.",
        "Saving huge output makes meaningful changes difficult to review.",
        "Saving real dates or random identifiers as exact values creates unnecessary failures."
      ],
      "links": [
        {
          "title": "Snapshot Testing",
          "url": "https://jestjs.io/docs/snapshot-testing",
          "kind": "article",
          "language": "English",
          "why": "Explains inline references, updates, and readable snapshots."
        }
      ]
    },
    {
      "topicId": "jest-ci-and-flaky",
      "summary": "Run tests automatically when code changes. Fix tests that pass inconsistently so a failure remains useful evidence.",
      "explanation": [
        {
          "heading": "Run checks automatically",
          "points": [
            "CI, or continuous integration, automatically checks changes through pipeline steps. Think of a smoke alarm: it should give a dependable signal.",
            "After installing dependencies, a pipeline runs npm test or npx jest --ci. With --ci, a missing snapshot fails instead of being written automatically during that run.",
            "A GitHub Actions step uses two lines: - name: Run tests, then an indented run: npm test. Earlier steps install Node and dependencies.",
            "Run fewer tests with --onlyChanged for tests related to changed files, a filename, or -t with a test name. --onlyChanged needs version control history."
          ]
        },
        {
          "heading": "Make failures dependable",
          "points": [
            "Workers are separate processes running test files concurrently by default. --runInBand uses one process; choose based on available resources, since extra workers have startup costs.",
            "A flaky test sometimes passes and sometimes fails without code changes. Like a faulty smoke alarm, it makes people distrust failures and overlook problems.",
            "Reset shared state; replace real time with controlled time; replace external network calls with mocks. Fix random inputs, and await asynchronous work instead of assuming completion order.",
            "Never retry until a flaky test turns green. Find changing inputs or missing cleanup; the example uses fixed inputs for repeatable checks."
          ]
        }
      ],
      "terms": [
        {
          "term": "continuous integration",
          "meaning": "Continuous integration automatically checks code changes through a repeatable set of steps."
        },
        {
          "term": "worker",
          "meaning": "A worker runs assigned test files separately so multiple files can run at once."
        },
        {
          "term": "flaky test",
          "meaning": "A flaky test passes or fails inconsistently even when the code has not changed."
        }
      ],
      "examples": [
        {
          "title": "Use fixed inputs in an automatic check",
          "language": "javascript",
          "environment": "node",
          "code": "function chooseIndex(size, random) { return Math.floor(random() * size); }\nconst { test, expect } = require('@jest/globals');\ntest('chooses the middle index predictably', () => {\n  expect(chooseIndex(4, () => 0.5)).toBe(2);\n});",
          "walkthrough": [
            "Step 1: Define a calculation that receives its random function as an input.",
            "Step 2: Load test helpers through CommonJS.",
            "Step 3: Start a repeatable test suitable for an automatic pipeline.",
            "Step 4: Supply 0.5 directly and check that a size of four produces index two.",
            "Step 5: The output is Tests: 1 passed, 1 total."
          ],
          "output": "Tests: 1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "Run checks automatically after installing dependencies.",
        "--ci rejects missing snapshots instead of creating them automatically.",
        "Use a filename, -t, or --onlyChanged for focused runs.",
        "Compare worker costs with --runInBand on the available machine.",
        "Control time, randomness, network calls, shared state, and async completion.",
        "Repair inconsistent tests instead of accepting a lucky retry."
      ],
      "commonMistakes": [
        "Retrying until a flaky test passes leaves its cause unfixed.",
        "Forgetting await can let a test finish before its checks run.",
        "Sharing mutable data makes tests depend on which test ran first.",
        "Using --onlyChanged without version control history cannot identify affected tests."
      ],
      "links": [
        {
          "title": "Jest CLI Options",
          "url": "https://jestjs.io/docs/cli",
          "kind": "article",
          "language": "English",
          "why": "Shows CI mode, focused runs, and process options."
        }
      ]
    }
  ];
