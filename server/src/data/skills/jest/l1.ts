// Jest, level 1 (basics): 3 sets of 21 questions (one Jest test file per question, run with Jest 30 on Node 22; the answer is the Tests line of the summary).
// Written with Codex, then checked: every file was run twice with Jest and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const JEST_LEVEL_1: QuestionBank = {
  skillId: "jest",
  level: 1,
  questions: [
    {
      "id": "jest-basics-l1-s1-q01",
      "topicId": "jest-basics",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst bakeryTotal = (loaves) => loaves * 4;\ntest('two loaves cost eight', () => {\n  expect(bakeryTotal(2)).toBe(8);\n});\ntest('three loaves cost ten', () => {\n  expect(bakeryTotal(3)).toBe(10);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What role does an assertion such as `expect(...).toBe(...)` have in a test?",
        "options": [
          "It registers a reusable fixture for later test cases.",
          "It replaces a production function with a test double.",
          "It checks a value against a stated test expectation.",
          "It reports how much source code the test has executed."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the test file does and why it produces this Tests line.",
        "keyPoints": [
          "`bakeryTotal` multiplies the loaf count by four.",
          "`bakeryTotal(2)` equals the expected value of eight.",
          "`bakeryTotal(3)` returns twelve, which differs from ten.",
          "The summary contains one passing test and one failing test."
        ],
        "modelAnswer": "`bakeryTotal` calculates the price by multiplying the number of loaves by four. The first test gets eight and passes its `toBe` assertion. The second test gets twelve but expects ten, so it fails. Jest reports one failed test, one passed test, and two tests in total."
      }
    },
    {
      "id": "jest-matchers-l1-s1-q02",
      "topicId": "jest-matchers",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst libraryCard = () => ({ tier: 'reader' });\ntest('compare card references', () => {\n  expect(libraryCard()).toBe({ tier: 'reader' });\n});\ntest('compare card fields', () => {\n  expect(libraryCard()).toEqual({ tier: 'reader' });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Which statement describes `toStrictEqual`, another object matcher?",
        "options": [
          "It compares values while checking object types and sparse arrays.",
          "It compares objects after converting their object properties to strings.",
          "It checks object references without examining their property values.",
          "It compares the property names while skipping their stored values."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-structure-l1-s1-q03",
      "topicId": "jest-structure",
      "set": 1,
      "environment": "node",
      "code": "const { describe, test, expect } = require('@jest/globals');\nconst ticketPrice = (age) => age < 12 ? 5 : 9;\ndescribe('junior tickets', () => {\n  test('age eight', () => expect(ticketPrice(8)).toBe(5));\n  test('age eleven', () => expect(ticketPrice(11)).toBe(5));\n});\ndescribe('standard tickets', () => {\n  test('age twelve', () => expect(ticketPrice(12)).toBe(9));\n  test('age thirty', () => expect(ticketPrice(30)).toBe(9));\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ... Include the tests in both `describe` blocks.",
        "accepted": [
          "Tests: 4 passed, 4 total"
        ]
      },
      "partB": {
        "ask": "What does a `describe` block provide in a Jest test file?",
        "options": [
          "A separate process for tests sharing a common label.",
          "A retry queue for tests failing in an earlier run.",
          "A replacement body for tests declared in another file.",
          "A named group for related tests and their shared hooks."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-setup-teardown-l1-s1-q04",
      "topicId": "jest-setup-teardown",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect, beforeEach } = require('@jest/globals');\nlet flowerBasket;\nconst addStem = (stem) => flowerBasket.push(stem);\nbeforeEach(() => { flowerBasket = []; });\ntest('rose basket starts fresh', () => {\n  addStem('rose');\n  expect(flowerBasket).toEqual(['rose']);\n});\ntest('tulip basket starts fresh', () => {\n  addStem('tulip');\n  expect(flowerBasket).toEqual(['tulip']);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "How does `beforeAll` differ in purpose from `beforeEach`?",
        "options": [
          "It registers a cleanup function that runs after its test group finishes.",
          "It registers a setup function that runs once before its group starts.",
          "It registers a setup function that runs before a matcher evaluates.",
          "It registers a setup function that runs before a failed test retries."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-async-l1-s1-q05",
      "topicId": "jest-async",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst loadParcel = () => Promise.resolve({ status: 'packed' });\ntest('parcel becomes ready', async () => {\n  const parcel = await loadParcel();\n  expect(parcel.status).toBe('packed');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What is the purpose of the `.rejects` modifier in a promise assertion?",
        "options": [
          "It checks the fulfilled value produced by a successful promise.",
          "It checks a rejection reason produced by a failed promise.",
          "It changes a rejected promise into a fulfilled test fixture.",
          "It schedules another attempt at running a failed assertion."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-errors-l1-s1-q06",
      "topicId": "jest-errors",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction openVault(pin) {\n  if (pin !== '2468') throw new Error('Access denied');\n  return 'open';\n}\ntest('wrong vault pin throws', () => {\n  expect(() => openVault('0000')).toThrow('Access denied');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does `.not` express when used before a Jest matcher?",
        "options": [
          "It delays evaluation until another assertion in the test runs.",
          "It marks failed assertions for review in the test report.",
          "It replaces the expected value with an undefined input.",
          "It negates the condition checked by the following matcher."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the test file does and why it produces this Tests line.",
        "keyPoints": [
          "`openVault` throws an `Error` for the supplied incorrect pin.",
          "The arrow function defers the call until `toThrow` executes it.",
          "`toThrow` checks that the error message contains the expected text."
        ],
        "modelAnswer": "The test supplies an incorrect pin to `openVault` through an arrow function. The wrapper lets `toThrow` execute the call and inspect the thrown error. The error message contains the expected text, so the assertion succeeds. Jest reports one passed test out of one total."
      }
    },
    {
      "id": "jest-timers-l1-s1-q07",
      "topicId": "jest-timers",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect, afterEach } = require('@jest/globals');\nconst ringBell = (ring) => setTimeout(ring, 500);\nafterEach(() => jest.useRealTimers());\ntest('tea bell rings after advancing time', () => {\n  jest.useFakeTimers();\n  const ring = jest.fn();\n  ringBell(ring);\n  jest.advanceTimersByTime(1000);\n  expect(ring).toHaveBeenCalledTimes(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why is `jest.useRealTimers()` useful during test cleanup?",
        "options": [
          "It restores native timer functions after fake timers were installed.",
          "It executes queued fake callbacks before the next test can begin.",
          "It preserves the fake clock while clearing recorded callback calls.",
          "It changes pending timer delays to match the elapsed system time."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-mock-fn-l1-s1-q08",
      "topicId": "jest-mock-fn",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst quoteTaxi = (quote) => quote('airport');\ntest('taxi quote uses a mock', () => {\n  const quote = jest.fn().mockReturnValue(25);\n  expect(quoteTaxi(quote)).toBe(25);\n  expect(quote).toHaveBeenCalledTimes(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What information does a mock function expose through `mock.calls`?",
        "options": [
          "The return values collected from earlier finished mock invocations.",
          "The source locations collected from declared mock matchers.",
          "The argument lists collected from recorded mock invocations.",
          "The property names collected from mocked module exports."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-mock-modules-l1-s1-q09",
      "topicId": "jest-mock-modules",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect, afterAll } = require('@jest/globals');\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst cabinDir = fs.mkdtempSync(path.join(os.tmpdir(), 'jest-cabin-'));\nconst cabinPath = path.join(cabinDir, 'cabin.cjs');\nfs.writeFileSync(cabinPath, 'module.exports = { cabinRate: () => 80 };');\njest.mock(cabinPath);\nconst cabin = require(cabinPath);\nafterAll(() => fs.rmSync(cabinDir, { recursive: true, force: true }));\ntest('automatic cabin module mock', () => {\n  expect(jest.isMockFunction(cabin.cabinRate)).toBe(true);\n  expect(cabin.cabinRate()).toBeUndefined();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What is the purpose of `jest.requireActual` when constructing a module mock?",
        "options": [
          "It loads recorded return values from a prior mocked export.",
          "It loads the original module implementation for selective reuse.",
          "It loads the mock factory arguments for a subsequent assertion.",
          "It loads the test configuration used for module name matching."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-mock-fetch-l1-s1-q10",
      "topicId": "jest-mock-fetch",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect, afterEach } = require('@jest/globals');\nconst originalFetch = global.fetch;\nasync function getMuseumTitle() {\n  const response = await fetch('https://museum.example/title');\n  if (!response.ok) throw new Error('Museum unavailable');\n  return (await response.json()).title;\n}\nafterEach(() => { global.fetch = originalFetch; });\ntest('museum title from a fake response', async () => {\n  global.fetch = jest.fn().mockResolvedValue({\n    ok: true,\n    json: async () => ({ title: 'Glass Gallery' })\n  });\n  expect(await getMuseumTitle()).toBe('Glass Gallery');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why restore `global.fetch` after a test replaces it?",
        "options": [
          "To prevent the replacement from affecting subsequent tests.",
          "To force validation of requests before subsequent tests execute.",
          "To preserve fake responses for reuse during unrelated tests.",
          "To convert pending requests into completed response objects."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the test file does and why it produces this Tests line.",
        "keyPoints": [
          "`global.fetch` is replaced with a resolved mock response.",
          "The true `ok` value lets `getMuseumTitle` continue to `json()`.",
          "The awaited title matches the expected gallery name.",
          "`afterEach` restores the saved `global.fetch` function."
        ],
        "modelAnswer": "The test replaces `global.fetch` with a mock, so the request does not use the network. Its response has `ok` set to true, and `json()` resolves to an object containing the title. `getMuseumTitle` returns that title, which matches the expectation, giving one passed test. After the test, `afterEach` restores the saved fetch function."
      }
    },
    {
      "id": "jest-mock-time-l1-s1-q11",
      "topicId": "jest-mock-time",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect, afterEach } = require('@jest/globals');\nconst festivalYear = () => new Date().getFullYear();\nafterEach(() => jest.useRealTimers());\ntest('festival year uses a frozen clock', () => {\n  jest.useFakeTimers();\n  jest.setSystemTime(new Date('2032-06-15T12:00:00Z'));\n  expect(festivalYear()).toBe(2032);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Which testing problem is a fixed clock intended to reduce?",
        "options": [
          "Results that depend on the order of object property names.",
          "Results that depend on the naming style of local variables.",
          "Results that depend on the number of installed dependencies.",
          "Results that depend on the calendar date of test execution."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-supertest-l1-s1-q12",
      "topicId": "jest-supertest",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst express = require('express');\nconst request = require('supertest');\nconst clinicApp = express();\nclinicApp.get('/health', (req, res) => res.status(200).json({ ready: true }));\ntest('clinic health endpoint', async () => {\n  const response = await request(clinicApp).get('/health').expect(200);\n  expect(response.body).toEqual({ ready: true });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What is `supertest` commonly used to check in an Express application?",
        "options": [
          "The visual layout of components within rendered web pages.",
          "The dependency versions chosen during a package installation.",
          "The HTTP responses produced by application request handlers.",
          "The query execution plans generated by a database connection."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-database-l1-s1-q13",
      "topicId": "jest-database",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect, beforeEach } = require('@jest/globals');\nconst seedStore = [];\nconst saveSeed = (label) => seedStore.push({ label });\nbeforeEach(() => { seedStore.length = 0; });\ntest('save a basil packet', () => {\n  saveSeed('basil');\n  expect(seedStore).toEqual([{ label: 'basil' }]);\n});\ntest('save a thyme packet', () => {\n  saveSeed('thyme');\n  expect(seedStore).toHaveLength(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What limitation does an array used as a fake database have?",
        "options": [
          "It cannot confirm the behaviour of the production database engine.",
          "It prevents tests from examining records saved in working memory.",
          "It requires a database server to perform insertion operations.",
          "It changes stored records into HTTP responses during retrieval."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-what-to-test-l1-s1-q14",
      "topicId": "jest-what-to-test",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect, afterEach } = require('@jest/globals');\nconst cinemaMath = { double: (cost) => cost * 2 };\n// Before refactoring, pairPrice returned cinemaMath.double(cost).\nconst pairPrice = (cost) => cost + cost;\nafterEach(() => jest.restoreAllMocks());\ntest('cinema pair price behaviour', () => {\n  expect(pairPrice(7)).toBe(14);\n});\ntest('cinema implementation after refactor', () => {\n  const helperSpy = jest.spyOn(cinemaMath, 'double');\n  pairPrice(7);\n  expect(helperSpy).toHaveBeenCalledTimes(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "When choosing additional tests, which target usually represents observable behaviour?",
        "options": [
          "The name of a private helper selected during implementation.",
          "The number of local variables declared within a formula.",
          "The error message a caller receives for an invalid argument.",
          "The order of assignments used to compute an intermediate sum."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-coverage-l1-s1-q15",
      "topicId": "jest-coverage",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction coatAdvice(degrees) {\n  if (degrees < 10) return 'heavy coat';\n  return 'light jacket';\n}\ntest('cold mountain walk', () => {\n  expect(coatAdvice(3)).toBe('heavy coat');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does branch coverage measure for a conditional function?",
        "options": [
          "The proportion of assertions that complete without a failure.",
          "The proportion of test files imported by the tested function.",
          "The proportion of input values declared inside the test file.",
          "The proportion of conditional outcomes exercised by the tests."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-config-l1-s1-q16",
      "topicId": "jest-config",
      "set": 1,
      "environment": "node",
      "code": "/** @jest-environment node */\nconst { test, expect } = require('@jest/globals');\n// The node environment has no browser window; jsdom supplies one.\nconst weatherWindowType = () => typeof window;\ntest('weather worker has no browser window', () => {\n  expect(weatherWindowType()).toBe('undefined');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What is `testMatch` used to configure in Jest?",
        "options": [
          "The environment globals made available inside the discovered tests.",
          "The file path patterns used to discover matching test scripts.",
          "The timeout duration permitted for the pending asynchronous work.",
          "The comparison rule applied to the values inside assertions."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-snapshots-l1-s1-q17",
      "topicId": "jest-snapshots",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst badgeText = (name) => 'Welcome, ' + name;\ntest('conference greeting snapshot', () => {\n  expect(badgeText('Mira')).toMatchInlineSnapshot(`\"Welcome, Mira\"`);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What is a good reason to review a snapshot update before accepting it?",
        "options": [
          "The update can include an unintended change in rendered output.",
          "The update can replace assertions in unrelated test files.",
          "The update can install dependencies needed for the new output.",
          "The update can execute the application against production records."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-ci-and-flaky-l1-s1-q18",
      "topicId": "jest-ci-and-flaky",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst arcadeScores = [];\nconst recordScore = (score) => arcadeScores.push(score);\ntest('first arcade visitor', () => {\n  recordScore(40);\n  expect(arcadeScores).toHaveLength(1);\n});\ntest('second arcade visitor expects a fresh list', () => {\n  recordScore(60);\n  expect(arcadeScores).toHaveLength(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does the term flaky test describe?",
        "options": [
          "A test whose assertions inspect the internal implementation details.",
          "A test whose setup creates substitute objects for dependencies.",
          "A test whose execution produces reports containing coverage metrics.",
          "A test whose result varies without relevant source code changes."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-mock-fn-l1-s1-q19",
      "topicId": "jest-mock-fn",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\ntest('clear and reset a ferry fare mock', () => {\n  const ferryFare = jest.fn().mockReturnValue(6);\n  ferryFare();\n  ferryFare.mockClear();\n  expect(ferryFare).toHaveBeenCalledTimes(0);\n  expect(ferryFare()).toBe(6);\n  ferryFare.mockReset();\n  expect(ferryFare).toHaveBeenCalledTimes(0);\n  expect(ferryFare()).toBeUndefined();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does `mockReturnValueOnce` configure on a mock function?",
        "options": [
          "A replacement value for the earliest call recorded in its history.",
          "A global return value for functions declared in its containing file.",
          "A queued return value for an upcoming invocation of that mock.",
          "A default return value retained when the mock implementation resets."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-async-l1-s1-q20",
      "topicId": "jest-async",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst loadHarborFlag = () => Promise.resolve('green');\ntest('harbor callback reports completion', (done) => {\n  // Finish through promise handlers instead of leaving done unused.\n  loadHarborFlag()\n    .then((flag) => { expect(flag).toBe('green'); })\n    .then(done, done);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why should a test avoid combining an `async` function with a `done` parameter?",
        "options": [
          "Jest requires the returned promise to resolve to the callback value.",
          "Jest expects one completion mechanism for an asynchronous test run.",
          "Jest treats the callback argument as the resolved promise payload.",
          "Jest uses the callback parameter to replace the promise rejection handler."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-mock-modules-l1-s1-q21",
      "topicId": "jest-mock-modules",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect, afterAll } = require('@jest/globals');\nconst os = require('node:os');\nconst readSensorByteOrder = () => os.endianness();\nafterAll(() => jest.restoreAllMocks());\ntest('sensor module substitutes a byte order', () => {\n  jest.spyOn(os, 'endianness').mockReturnValue('simulated');\n  expect(readSensorByteOrder()).toBe('simulated');\n});\ntest('sensor module expects a native byte order', () => {\n  expect(['LE', 'BE']).toContain(readSensorByteOrder());\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "How does `jest.spyOn` behave before a replacement implementation is configured?",
        "options": [
          "It records calls while forwarding them to the original method.",
          "It records calls while substituting an empty function body.",
          "It records calls while returning method source as a string.",
          "It records calls while queuing the original method for teardown."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-basics-l1-s2-q01",
      "topicId": "jest-basics",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst libraryFee = days => days * 2;\ntest('one overdue day', () => {\n  expect(libraryFee(1)).toBe(2);\n});\ntest('three overdue days', () => {\n  expect(libraryFee(3)).toBe(5);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does a Jest `test` block represent?",
        "options": [
          "A configuration entry that chooses the runtime for a file.",
          "A fixture declaration that supplies values to later assertions.",
          "A named behavior check that Jest can execute and report.",
          "A coverage record that lists the statements in a function."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what `libraryFee` and the two `test` blocks do and why the Tests line has those counts.",
        "keyPoints": [
          "`libraryFee` multiplies the day count by two.",
          "`libraryFee(1)` is `2`, matching the first expectation.",
          "`libraryFee(3)` is `6`, which differs from `5`.",
          "The two tests produce one pass and one failure."
        ],
        "modelAnswer": "`libraryFee` calculates a fee by multiplying the number of days by two. The first test receives `2` and expects `2`, so it passes. The second test receives `6` but expects `5`, so it fails. Jest reports one failed test, one passed test, and two total."
      }
    },
    {
      "id": "jest-matchers-l1-s2-q02",
      "topicId": "jest-matchers",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst parcelWeight = () => 0.1 + 0.2;\ntest('approximate parcel weight', () => {\n  expect(parcelWeight()).toBeCloseTo(0.3);\n});\ntest('exact parcel weight', () => {\n  expect(parcelWeight()).toBe(0.3);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Which matcher suits checking the structure of an object containing a parcel label?",
        "options": [
          "`toEqual` compares the properties and values inside the object.",
          "`toBe` compares the properties and values inside the object.",
          "`toContain` compares the properties and values inside the object.",
          "`toHaveLength` compares properties and values inside the object."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-structure-l1-s2-q03",
      "topicId": "jest-structure",
      "set": 2,
      "environment": "node",
      "code": "const { describe, test, expect } = require('@jest/globals');\nconst ticketCost = seats => seats * 4;\ndescribe('ticket desk prices', () => {\ntest.each([[1, 4], [2, 8], [3, 10]])(\n  '%i seats cost %i',\n  (seats, expected) => {\n    expect(ticketCost(seats)).toBe(expected);\n  }\n);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "What is the purpose of a `describe` block around related ticket tests?",
        "options": [
          "It supplies a separate JavaScript runtime for the related tests.",
          "It substitutes a shared return value for the related tests.",
          "It records the elapsed execution time as a test assertion.",
          "It groups related tests under a descriptive suite name."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-setup-teardown-l1-s2-q04",
      "topicId": "jest-setup-teardown",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst bakeryOrders = [];\ntest('add a bun', () => {\n  bakeryOrders.push('bun');\n  expect(bakeryOrders).toHaveLength(1);\n});\ntest('add a tart', () => {\n  bakeryOrders.push('tart');\n  expect(bakeryOrders).toHaveLength(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is a typical purpose of an `afterAll` hook in a test suite?",
        "options": [
          "Prepare a fresh fixture before a test in the suite starts.",
          "Release a shared resource after the suite finishes running.",
          "Replace a failed assertion while the suite continues running.",
          "Declare a reusable assertion for tests in the same suite."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-async-l1-s2-q05",
      "topicId": "jest-async",
      "set": 2,
      "environment": "node",
      "code": "const { test } = require('@jest/globals');\nconst reserveBerth = () => Promise.resolve(false);\ntest('berth reservation should succeed', () => {\n  reserveBerth();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does the `.rejects` modifier let an asynchronous assertion inspect?",
        "options": [
          "The rejection reason of a promise supplied to `expect`.",
          "The return value of a callback supplied to a timer.",
          "The call history of a function supplied to a spy.",
          "The stack depth of a function supplied to `expect`."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-errors-l1-s2-q06",
      "topicId": "jest-errors",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction openVault() {\n  throw new Error('wrong code');\n}\ntest('vault rejects the code', () => {\n  expect(openVault()).toThrow('wrong code');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why might a test check an error message as well as the error type?",
        "options": [
          "To make the exception available as a shared fixture value.",
          "To make the function resume execution after the exception.",
          "To distinguish failure cases that share the same error type.",
          "To convert the thrown exception into a resolved promise."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `openVault()` is evaluated and why the test fails before `toThrow` can check the error.",
        "keyPoints": [
          "`openVault` throws an `Error` with the message `wrong code`.",
          "`openVault()` runs while JavaScript evaluates the argument to `expect`.",
          "The thrown error escapes before the matcher can run.",
          "`expect(() => openVault()).toThrow(...)` would let the matcher invoke the function."
        ],
        "modelAnswer": "`openVault` throws an error with the message `wrong code`. JavaScript calls `openVault()` before it can pass an argument to `expect`. The error escapes from the test, so `toThrow` does not run and Jest reports one failure. Passing `() => openVault()` to `expect` would let `toThrow` invoke the function and inspect the error."
      }
    },
    {
      "id": "jest-timers-l1-s2-q07",
      "topicId": "jest-timers",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect, jest: clock } = require('@jest/globals');\nfunction startKiln(report) {\n  setTimeout(() => {\n    report('warm');\n    setTimeout(() => report('ready'), 200);\n  }, 100);\n}\ntest('kiln completes its timer chain', () => {\n  clock.useFakeTimers();\n  try {\n    const report = clock.fn();\n    startKiln(report);\n    clock.runAllTimers();\n    expect(report.mock.calls).toEqual([['warm'], ['ready']]);\n  } finally {\n    clock.useRealTimers();\n  }\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why restore real timers after a test that uses fake timers?",
        "options": [
          "To preserve simulated callbacks for a later unrelated test.",
          "To return subsequent code to the normal timer functions.",
          "To store simulated delays in the test coverage report.",
          "To replace pending callbacks with new assertion functions."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-mock-fn-l1-s2-q08",
      "topicId": "jest-mock-fn",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect, jest: mocks } = require('@jest/globals');\nconst nextBadge = mocks.fn().mockReturnValue('visitor');\nnextBadge.mockReturnValueOnce('speaker');\ntest('conference badge sequence', () => {\n  expect(nextBadge()).toBe('speaker');\n  expect(nextBadge()).toBe('visitor');\n  expect(nextBadge()).toBe('speaker');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "What information does a mock function keep in its `mock.calls` property?",
        "options": [
          "A sequence of return values produced by completed invocations.",
          "A sequence of source locations containing related test assertions.",
          "A sequence of timestamps describing scheduled callback execution.",
          "A sequence of argument lists supplied during recorded invocations."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-mock-modules-l1-s2-q09",
      "topicId": "jest-mock-modules",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect, jest: modules } = require('@jest/globals');\nmodules.mock('node:os', () => ({ hostname: () => 'studio-box' }));\nconst { hostname } = require('node:os');\nconst studioLabel = () => 'Studio: ' + hostname();\ntest('studio label uses the substituted module', () => {\n  expect(studioLabel()).toBe('Studio: studio-box');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does a module mock help a unit test control?",
        "options": [
          "The names Jest assigns to assertions inside the tested unit.",
          "The number of source branches defined inside the tested unit.",
          "The dependency behavior observed by code within the tested unit.",
          "The JavaScript syntax accepted when parsing the tested unit."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-mock-fetch-l1-s2-q10",
      "topicId": "jest-mock-fetch",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect, jest: mocks } = require('@jest/globals');\nasync function loadTrail(fetcher) {\n  const response = await fetcher('/trails/fern');\n  if (!response.ok) return 'Unavailable: ' + response.status;\n  return response.json();\n}\ntest('missing trail is handled', async () => {\n  const fetcher = mocks.fn().mockResolvedValue({ ok: false, status: 404 });\n  await expect(loadTrail(fetcher)).resolves.toBe('Unavailable: 404');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why pass `fetcher` into `loadTrail` as a function argument?",
        "options": [
          "It lets the test supply a controllable dependency to the function.",
          "It makes HTTP failures appear as syntax errors in the function.",
          "It makes JSON parsing happen before the response reaches the function.",
          "It lets the function infer request headers from the test title."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `loadTrail` uses `fetcher` and why the test passes for the missing trail.",
        "keyPoints": [
          "`fetcher` resolves to a response with `ok: false` and `status: 404`.",
          "`loadTrail` awaits the supplied fetch function.",
          "The unsuccessful response returns `Unavailable: 404` without calling `json`.",
          "The returned promise resolves to the expected string, so the test passes."
        ],
        "modelAnswer": "The mock `fetcher` resolves to a response with `ok: false` and `status: 404`. `loadTrail` awaits that response and takes its unsuccessful-response branch. It returns `Unavailable: 404` without calling `json`. The awaited `.resolves.toBe` assertion checks that string, so Jest reports one passed test."
      }
    },
    {
      "id": "jest-mock-time-l1-s2-q11",
      "topicId": "jest-mock-time",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect, jest: mocks } = require('@jest/globals');\nconst raffleSlot = () => Math.floor(Math.random() * 10);\ntest('raffle uses a controlled random value', () => {\n  const randomSpy = mocks.spyOn(Math, 'random').mockReturnValue(0.42);\n  try {\n    expect(raffleSlot()).toBe(4);\n    expect(raffleSlot()).toBe(5);\n  } finally {\n    randomSpy.mockRestore();\n  }\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does `mockRestore` do for a method replaced with `spyOn`?",
        "options": [
          "It turns the recorded return values into a new mock implementation.",
          "It copies the recorded arguments into the original method body.",
          "It converts the installed spy into a promise returning method.",
          "It puts the original method back on the object being spied on."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-supertest-l1-s2-q12",
      "topicId": "jest-supertest",
      "set": 2,
      "environment": "node",
      "code": "const { test } = require('@jest/globals');\nconst express = require('express');\nconst request = require('supertest');\nconst gallery = express();\ngallery.use(express.json());\ngallery.post('/exhibits', (req, res) => {\n  res.status(201).json({ title: req.body.title });\n});\ntest('create an exhibit', async () => {\n  await request(gallery).post('/exhibits')\n    .send({ title: 'Moonrise' })\n    .expect(201)\n    .expect({ title: 'Moonrise' });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What is the role of `express.json()` in this gallery application?",
        "options": [
          "It formats outgoing response objects as named route path parameters.",
          "It parses incoming JSON request bodies for use by route handlers.",
          "It stores incoming JSON request bodies as test snapshot files.",
          "It maps outgoing response objects to HTTP status code checks."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-database-l1-s2-q13",
      "topicId": "jest-database",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect, jest: mocks } = require('@jest/globals');\nasync function enrollSwimmer(repository, name) {\n  if (await repository.find(name)) return 'duplicate';\n  await repository.save({ name });\n  return 'enrolled';\n}\ntest('enroll a new swimmer', async () => {\n  const repository = {\n    find: mocks.fn().mockResolvedValue(null),\n    save: mocks.fn().mockResolvedValue(undefined)\n  };\n  await expect(enrollSwimmer(repository, 'Mira')).resolves.toBe('enrolled');\n  expect(repository.save).toHaveBeenCalledWith({ name: 'Mira' });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What is a limitation of testing `enrollSwimmer` with this fake repository?",
        "options": [
          "It cannot inspect the arguments passed to a repository method.",
          "It cannot arrange a return value for a repository record lookup method.",
          "It does not verify how a real database persists the saved record.",
          "It does not support waiting for a repository method to resolve."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-what-to-test-l1-s2-q14",
      "topicId": "jest-what-to-test",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst highestBid = bids => bids.length ? Math.max(...bids) : 0;\ntest('auction without bids', () => {\n  expect(highestBid([])).toBe(0);\n});\ntest('auction with bids', () => {\n  expect(highestBid([12, 19, 15])).toBe(19);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Why include empty input when testing a collection processing function?",
        "options": [
          "It measures the runtime cost of processing a large collection.",
          "It checks the naming conventions used for local loop variables.",
          "It establishes the execution order of separate collection tests.",
          "It checks behavior at a boundary of the accepted input domain."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-coverage-l1-s2-q15",
      "topicId": "jest-coverage",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction repairQuote(hours) {\n  return hours * 30;\n}\nmodule.exports = repairQuote;\nconst importedQuote = require(__filename);\ntest('repair quote export is available', () => {\n  expect(typeof importedQuote).toBe('function');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does function coverage measure when coverage collection is enabled?",
        "options": [
          "The proportion of measured functions invoked during a test run.",
          "The proportion of measured assertions that passed in a test run.",
          "The proportion of measured modules loaded during a test run.",
          "The proportion of measured lines parsed during a test run."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-config-l1-s2-q16",
      "topicId": "jest-config",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst path = require('node:path');\nconst formatHarbor = name => 'Harbor: ' + name;\nmodule.exports = { formatHarbor };\nconst harborTools = require('./' + path.basename(__filename));\ntest('relative import reaches the exported helper', () => {\n  expect(harborTools.formatHarbor('East')).toBe('Harbor: East');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "This uses a relative `require`; what would `moduleNameMapper` configure for an alias?",
        "options": [
          "A pattern that converts test titles into selected matcher names.",
          "A pattern that maps module identifiers to replacement module paths.",
          "A pattern that converts exported values into inline snapshot text.",
          "A pattern that maps assertion failures to replacement return values."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-snapshots-l1-s2-q17",
      "topicId": "jest-snapshots",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst menuCard = () => ({ drink: 'tea', price: 4 });\ntest('menu card matches its recorded snapshot', () => {\n  expect(menuCard()).toMatchInlineSnapshot(`\n{\n  \"drink\": \"tea\",\n  \"price\": 3,\n}\n`);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "When should a developer update a stored snapshot?",
        "options": [
          "When a mismatch appears before the changed output is reviewed.",
          "When a matcher reports a mismatch caused by an unexplained bug.",
          "When a failing test should be omitted from the coverage report.",
          "When reviewed output changes reflect the intended new behavior."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-ci-and-flaky-l1-s2-q18",
      "topicId": "jest-ci-and-flaky",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect, jest: clock } = require('@jest/globals');\nconst passExpired = cutoff => Date.now() >= cutoff;\ntest('museum pass expires at its cutoff', () => {\n  clock.useFakeTimers();\n  try {\n    clock.setSystemTime(new Date('2030-05-10T12:00:00Z'));\n    const cutoff = Date.parse('2030-05-10T12:00:00Z');\n    expect(passExpired(cutoff)).toBe(true);\n  } finally {\n    clock.useRealTimers();\n  }\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What describes a flaky test in continuous integration?",
        "options": [
          "A test whose assertions cover several related input examples.",
          "A test whose dependencies are replaced with controlled doubles.",
          "A test whose outcome varies between runs of unchanged code.",
          "A test whose execution includes deliberately simulated delays."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-mock-fn-l1-s2-q19",
      "topicId": "jest-mock-fn",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect, jest: mocks } = require('@jest/globals');\nconst elevatorFloor = mocks.fn().mockReturnValue(7);\ntest('clear then reset the floor mock', () => {\n  elevatorFloor();\n  elevatorFloor.mockClear();\n  expect(elevatorFloor).toHaveBeenCalledTimes(0);\n  expect(elevatorFloor()).toBe(7);\n  elevatorFloor.mockReset();\n  expect(elevatorFloor()).toBe(7);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "What is the purpose of `toHaveBeenCalledWith` for a mock function?",
        "options": [
          "To check that an invocation returned a specified result value.",
          "To check that an invocation received a specified argument list.",
          "To check that an invocation occurred at a specified clock time.",
          "To check that an invocation completed in a specified test file."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-async-l1-s2-q20",
      "topicId": "jest-async",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction readBeacon(callback) {\n  callback(new Error('beacon offline'));\n}\ntest('beacon callback reports a reading', done => {\n  readBeacon((error, reading) => {\n    if (error) throw error;\n    expect(reading).toBe('green');\n    done();\n  });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why return or await a promise used by an asynchronous Jest test?",
        "options": [
          "To make completion of the test depend on the promise settling.",
          "To make rejection of the promise become a successful assertion.",
          "To make the promise execute its callbacks in a separate process.",
          "To make the promise result available as a shared fixture value."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-mock-modules-l1-s2-q21",
      "topicId": "jest-mock-modules",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect, jest: mocks } = require('@jest/globals');\nconst os = require('node:os');\nconst weatherStation = () => os.hostname();\ntest('substitute the station host', () => {\n  mocks.spyOn(os, 'hostname').mockReturnValue('ridge-host');\n  expect(weatherStation()).toBe('ridge-host');\n});\ntest('expect another station host', () => {\n  expect(weatherStation()).toBe('valley-host');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "How does a spy differ from a replacement module factory?",
        "options": [
          "A spy chooses test filenames; a factory chooses assertion messages.",
          "A spy measures source coverage; a factory measures execution time.",
          "A spy targets an object method; a factory supplies module exports.",
          "A spy defines snapshot text; a factory defines test suite names."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-basics-l1-s3-q01",
      "topicId": "jest-basics",
      "set": 3,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction libraryFine(days) { return days * 2; }\ntest('calculate a library fine', () => {\n  libraryFine(3);\n});\ntest('check the library rate', () => {\n  expect(libraryFine(2)).toBe(5);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does a Jest assertion express?",
        "options": [
          "It registers a setup routine that the test runner should schedule.",
          "It provides a replacement that the tested function should execute.",
          "It describes a condition that the tested behavior should satisfy.",
          "It supplies a source transformation that the test runner should apply."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the tests do and why this Tests line results.",
        "keyPoints": [
          "`libraryFine(3)` returns `6` without an assertion.",
          "A test can pass without making an assertion.",
          "`libraryFine(2)` returns `4`, so `toBe(5)` fails."
        ],
        "modelAnswer": "The first test calls `libraryFine(3)` and makes no assertion. It finishes without throwing, so it passes. The second test receives `4` from `libraryFine(2)`, but `toBe(5)` expects `5`. That assertion fails, giving one passed test and one failed test."
      }
    },
    {
      "id": "jest-matchers-l1-s3-q02",
      "topicId": "jest-matchers",
      "set": 3,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst bakeryQueue = ['rye', 'brioche'];\nconst bakeryOrders = [{ loaf: 'rye', count: 2 }];\ntest('find a bread name', () => {\n  expect(bakeryQueue).toContain('rye');\n});\ntest('find a matching order', () => {\n  expect(bakeryOrders).toContainEqual({ loaf: 'rye', count: 2 });\n});\ntest('find a separate order reference', () => {\n  expect(bakeryOrders).toContain({ loaf: 'rye', count: 2 });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "What does `expect.arrayContaining(...)` describe?",
        "options": [
          "An array with the supplied entries plus extra entries permitted.",
          "An array whose length matches the supplied list of entries.",
          "An array whose entries occupy the stated positions in sequence.",
          "An array converted into a string before its entries are compared."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-structure-l1-s3-q03",
      "topicId": "jest-structure",
      "set": 3,
      "environment": "node",
      "code": "const { describe, test, expect } = require('@jest/globals');\nfunction ticketPrice() { return 12; }\ndescribe('museum ticket desk', () => {\n  test('standard ticket', () => {\n    expect(ticketPrice()).toBe(12);\n  });\n  test.skip('student ticket', () => {\n    expect(ticketPrice()).toBe(8);\n  });\n  test.todo('add a family ticket');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 skipped, 1 todo, 1 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "What is the purpose of `describe`?",
        "options": [
          "It supplies a shared return value to the tests declared inside.",
          "It resets the module cache before the tests declared inside.",
          "It assigns a shared timeout to the tests declared inside.",
          "It groups related tests under a named suite in the report."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-setup-teardown-l1-s3-q04",
      "topicId": "jest-setup-teardown",
      "set": 3,
      "environment": "node",
      "code": "const { test, expect, beforeAll, beforeEach } = require('@jest/globals');\nlet aquariumStarts = 0;\nlet aquariumChecks = 0;\nbeforeAll(() => { aquariumStarts += 1; });\nbeforeEach(() => { aquariumChecks += 1; });\ntest('first aquarium check', () => {\n  expect([aquariumStarts, aquariumChecks]).toEqual([1, 1]);\n});\ntest('second aquarium check', () => {\n  expect([aquariumStarts, aquariumChecks]).toEqual([2, 2]);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Why might a setup hook return a promise?",
        "options": [
          "To provide an expected value for assertions in later tests.",
          "To let Jest wait until the asynchronous preparation has finished.",
          "To provide an implementation for mocked functions in tests.",
          "To let Jest convert later test callbacks into promise values."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-async-l1-s3-q05",
      "topicId": "jest-async",
      "set": 3,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction ferrySeat(open) {\n  return open ? Promise.resolve('reserved') : Promise.reject(new Error('full'));\n}\ntest('reserve a ferry seat', async () => {\n  await expect(ferrySeat(true)).resolves.toBe('reserved');\n});\ntest('reject a full ferry', async () => {\n  await expect(ferrySeat(false)).rejects.toThrow('full');\n});\ntest('check another reservation', async () => {\n  await expect(ferrySeat(true)).resolves.toBe('waiting');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "What does returning a promise from a Jest test communicate?",
        "options": [
          "Jest should wait for the promise to settle before finishing.",
          "Jest should record the promise as a mock invocation result.",
          "Jest should use the fulfilled value as the expected assertion.",
          "Jest should convert a rejection into a fulfilled test result."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-errors-l1-s3-q06",
      "topicId": "jest-errors",
      "set": 3,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction openLocker() { throw new Error('Locker key missing'); }\ntest('match part of the message', () => {\n  expect(() => openLocker()).toThrow('key');\n});\ntest('match the complete pattern', () => {\n  expect(() => openLocker()).toThrow(/^Locker key missing$/);\n});\ntest('match a different capitalization', () => {\n  expect(() => openLocker()).toThrow(/^locker/);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "Why pass a function to `expect` when testing a synchronous exception?",
        "options": [
          "It lets the matcher suppress exceptions during later test execution.",
          "It lets the matcher change the operation into a rejected promise.",
          "It lets the exception matcher invoke the operation and inspect its exception.",
          "It lets the matcher compare the operation with its expected output."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the three `toThrow` checks produce this Tests line.",
        "keyPoints": [
          "`openLocker` throws an error with message `Locker key missing`.",
          "`toThrow` with a string accepts a matching substring.",
          "The anchored expression matches the complete message.",
          "The lowercase regular expression is case sensitive and fails."
        ],
        "modelAnswer": "The wrapper in each test calls `openLocker`, which throws an error. The string passed to the first `toThrow` matches a substring of the message, so that test passes. The second regular expression matches the complete message, so it also passes. The last regular expression begins with lowercase text and has no case insensitive flag, so that test fails."
      }
    },
    {
      "id": "jest-timers-l1-s3-q07",
      "topicId": "jest-timers",
      "set": 3,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction debounceSearch(send, wait) {\n  let pending;\n  return term => {\n    clearTimeout(pending);\n    pending = setTimeout(() => send(term), wait);\n  };\n}\ntest('send the final atlas search', () => {\n  jest.useFakeTimers();\n  try {\n    const send = jest.fn();\n    const search = debounceSearch(send, 100);\n    search('river');\n    search('mountain');\n    jest.advanceTimersByTime(100);\n    expect(send).toHaveBeenCalledTimes(1);\n    expect(send).toHaveBeenCalledWith('river');\n  } finally { jest.useRealTimers(); }\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does using fake timers provide to a test?",
        "options": [
          "A replacement clock that completes pending promises during module loading.",
          "A replacement clock that lets tests control scheduled timer work.",
          "A replacement clock that runs callbacks on separate worker threads.",
          "A replacement clock that measures the performance of production callbacks."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-mock-fn-l1-s3-q08",
      "topicId": "jest-mock-fn",
      "set": 3,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction dispatchFloristOrder(deliver) {\n  deliver({ bouquet: 'tulips', stems: 6 });\n}\ntest('record florist delivery details', () => {\n  const deliver = jest.fn();\n  dispatchFloristOrder(deliver);\n  expect(deliver).toHaveBeenCalledWith({ bouquet: 'tulips', stems: 6 });\n});\ntest('check a larger bouquet', () => {\n  const deliver = jest.fn();\n  dispatchFloristOrder(deliver);\n  expect(deliver).toHaveBeenCalledWith({ bouquet: 'tulips', stems: 8 });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is recorded in a mock function’s `mock.calls`?",
        "options": [
          "The expected arguments declared by assertions for the mock.",
          "The source locations containing declarations of the mock.",
          "The return values produced during invocations of the mock.",
          "The argument lists supplied during invocations of the mock."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-mock-modules-l1-s3-q09",
      "topicId": "jest-mock-modules",
      "set": 3,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst observatory = { visits: 0, enter() { this.visits += 1; return 'admitted'; } };\ntest('observe the observatory entrance', () => {\n  const entrance = jest.spyOn(observatory, 'enter');\n  try {\n    expect(observatory.enter()).toBe('admitted');\n    expect(entrance).toHaveBeenCalledTimes(1);\n    expect(observatory.visits).toBe(0);\n  } finally { entrance.mockRestore(); }\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does `mockRestore()` do to a method wrapped by `jest.spyOn`?",
        "options": [
          "It puts the original method back on the spied object.",
          "It replays prior calls by invoking the spied method again.",
          "It replaces the spied method with a fresh empty mock function.",
          "It saves recorded invocations as a snapshot of the method."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-mock-fetch-l1-s3-q10",
      "topicId": "jest-mock-fetch",
      "set": 3,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nasync function readTrailStatus() {\n  try {\n    const response = await fetch('https://trails.example/status');\n    return await response.json();\n  } catch { return { trail: 'unknown' }; }\n}\ntest('use a fallback when the request rejects', async () => {\n  const request = jest.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));\n  try {\n    await expect(readTrailStatus()).resolves.toEqual({ trail: 'unknown' });\n    expect(request).toHaveBeenCalledTimes(1);\n  } finally { request.mockRestore(); }\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does `mockRejectedValue(error)` configure?",
        "options": [
          "A mock invocation throws the supplied error before returning a value.",
          "A mock invocation returns a promise rejected using the supplied error object.",
          "A mock invocation returns the supplied error as a plain object value.",
          "A mock invocation returns a promise fulfilled with the supplied error."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why the rejected `fetch` call leads to this Tests line.",
        "keyPoints": [
          "The `fetch` spy returns a rejected promise without making a network request.",
          "The `await` transfers control to the `catch` block.",
          "`readTrailStatus` resolves to the fallback object.",
          "`mockRestore()` restores the original `fetch` method."
        ],
        "modelAnswer": "The test replaces `fetch` with a spy that returns a rejected promise. Inside `readTrailStatus`, the `await` encounters that rejection and enters the `catch` block. The function returns the fallback object, so its promise fulfills and the `resolves.toEqual` assertion passes. The call count assertion also passes, and the test restores `fetch` in the `finally` block."
      }
    },
    {
      "id": "jest-mock-time-l1-s3-q11",
      "topicId": "jest-mock-time",
      "set": 3,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst stationClock = Date.now;\nfunction stampedDeparture() { return Date.now(); }\ntest('stamp and restore the station clock', () => {\n  const clock = jest.spyOn(Date, 'now').mockReturnValue(1700000000000);\n  try {\n    expect(stampedDeparture()).toBe(1700000000000);\n  } finally { clock.mockRestore(); }\n  expect(Date.now).toBe(stationClock);\n  expect(Date.now).toBe(clock);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "How does `jest.setSystemTime(...)` relate to fake timers?",
        "options": [
          "It changes the time zone used when the test formats dates.",
          "It moves pending timer callbacks into a separate task queue.",
          "It sets the current time used by Jest’s modern fake clock.",
          "It adjusts the process clock used by other running programs."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-supertest-l1-s3-q12",
      "topicId": "jest-supertest",
      "set": 3,
      "environment": "node",
      "code": "const { test } = require('@jest/globals');\nconst express = require('express');\nconst request = require('supertest');\nconst galleryApp = express();\ngalleryApp.get('/exhibits', (req, res) => res.json({ exhibit: 'glass' }));\ngalleryApp.use((req, res) => res.status(404).json({ error: 'Gallery route missing' }));\ntest('request an unknown gallery route', async () => {\n  await request(galleryApp).get('/storage')\n    .expect(404).expect({ error: 'Gallery route missing' });\n});\ntest('expect a successful unknown route', async () => {\n  await request(galleryApp).get('/storage').expect(200);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What makes passing an Express app to `supertest` convenient?",
        "options": [
          "It converts the route handlers into mocks with recorded calls.",
          "It replaces route responses with JSON objects from a fixture.",
          "It evaluates the route handlers without the use of HTTP requests.",
          "It manages a temporary listener for requests made by the test."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-database-l1-s3-q13",
      "topicId": "jest-database",
      "set": 3,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst orchardRepo = { baskets: [],\n  add(fruit) { this.baskets.push(fruit); },\n  count() { return this.baskets.length; }\n};\ntest('store an apple basket', () => {\n  orchardRepo.add('apple');\n  expect(orchardRepo.count()).toBe(1);\n});\ntest('store a pear basket', () => {\n  orchardRepo.add('pear');\n  expect(orchardRepo.count()).toBe(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is a fake repository useful for in a unit test?",
        "options": [
          "It proves that production database indexes support the query.",
          "It supplies controllable storage behavior without a database.",
          "It checks that deployed database credentials permit the query.",
          "It measures database connection latency under production load."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-what-to-test-l1-s3-q14",
      "topicId": "jest-what-to-test",
      "set": 3,
      "environment": "node",
      "code": "const { test } = require('@jest/globals');\nfunction posterTotal(copies) {\n  return copies * 4;\n}\ntest('exercise the poster calculation', () => {\n  posterTotal(3);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why can 100 percent line coverage coexist with a weak test?",
        "options": [
          "Executed lines count as assertions when a test has no matchers.",
          "Executed lines establish that the stated business requirements were met.",
          "Executed lines do not establish that the output was checked.",
          "Executed lines prove that the alternative branches were also checked."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-coverage-l1-s3-q15",
      "topicId": "jest-coverage",
      "set": 3,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction skiPass(member) {\n  return member ? 18 : 25;\n}\ntest('price a member ski pass', () => {\n  expect(skiPass(true)).toBe(18);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "For the ternary inside `skiPass`, what does branch coverage measure?",
        "options": [
          "Whether execution has taken the distinct alternative result paths.",
          "Whether the test has executed the function with distinct types.",
          "Whether the test names describe the intended pricing behavior.",
          "Whether the returned prices satisfy the stated product requirements."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-config-l1-s3-q16",
      "topicId": "jest-config",
      "set": 3,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst path = require('node:path');\nmodule.exports = function podcastSuffix(filename) {\n  return path.extname(filename);\n};\ntest('read the podcast suffix', () => {\n  expect(module.exports('episode.mp3')).toBe('.mp3');\n});\ntest('check an extensionless episode', () => {\n  expect(module.exports('trailer')).toBe('.mp3');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does the `.cjs` extension communicate to Node?",
        "options": [
          "The file uses CommonJS module semantics when Node loads its code.",
          "The file uses TypeScript syntax that Node should first compile.",
          "The file uses JSON syntax that Node should parse as configuration.",
          "The file uses ECMAScript module semantics when Node loads it."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-snapshots-l1-s3-q17",
      "topicId": "jest-snapshots",
      "set": 3,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nlet parcelSequence = 40;\nfunction nextParcel() { return { parcelId: ++parcelSequence, state: 'packed' }; }\ntest('snapshot parcel details', () => {\n  nextParcel();\n  expect(nextParcel()).toMatchInlineSnapshot(\n    { parcelId: expect.any(Number) },\n    `\n{\n  \"parcelId\": Any<Number>,\n  \"state\": \"packed\",\n}\n`\n  );\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does an inline snapshot store?",
        "options": [
          "An active reference to the received value throughout execution.",
          "A saved mock implementation embedded inside the tested module.",
          "A browser screenshot embedded inside the test results report.",
          "A serialized expected value embedded inside the test source."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-ci-and-flaky-l1-s3-q18",
      "topicId": "jest-ci-and-flaky",
      "set": 3,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction raffleAward() { return Math.random() < 0.5 ? 'pin' : 'sticker'; }\ntest('control the raffle draw', () => {\n  const draw = jest.spyOn(Math, 'random').mockReturnValue(0.75);\n  try {\n    expect(raffleAward()).toBe('pin');\n  } finally { draw.mockRestore(); }\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "What makes a test flaky?",
        "options": [
          "Its result stays failed because the assertion disagrees with the code.",
          "Its result stays passed because the fixture covers a supported case.",
          "Its result varies between repeated runs despite unchanged code and expectations.",
          "Its result is skipped because the suite marks the case as unfinished."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-mock-fn-l1-s3-q19",
      "topicId": "jest-mock-fn",
      "set": 3,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\ntest('clear and reset a cafe quote', () => {\n  const quote = jest.fn().mockReturnValue(7);\n  quote('latte');\n  quote.mockClear();\n  expect(quote).toHaveBeenCalledTimes(0);\n  expect(quote('mocha')).toBe(7);\n  quote.mockReset();\n  expect(quote).toHaveBeenCalledTimes(0);\n  expect(quote('espresso')).toBe(7);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "What does `mockReturnValueOnce(...)` configure?",
        "options": [
          "A return value shared by mock functions created in the same suite.",
          "A queued return value consumed by a single invocation of the mock.",
          "A return value used after the mock records its first failed assertion.",
          "A return value that replaces the argument list stored by the mock."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-async-l1-s3-q20",
      "topicId": "jest-async",
      "set": 3,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction readTheaterCue(callback) {\n  setImmediate(() => callback('curtain'));\n}\ntest('finish the callback-based cue test', done => {\n  readTheaterCue(cue => {\n    try {\n      expect(cue).toBe('curtain');\n      done();\n    } catch (error) { done(error); }\n  });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 passed, 1 total"
        ]
      },
      "partB": {
        "ask": "Why should a callback-style test forward assertion errors to `done(error)`?",
        "options": [
          "It lets Jest turn the error into an expected callback argument.",
          "It lets Jest retry the callback using the previous return value.",
          "It lets Jest keep the error as a successful promise result.",
          "It lets Jest report the asynchronous error as a test failure."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-mock-modules-l1-s3-q21",
      "topicId": "jest-mock-modules",
      "set": 3,
      "environment": "node",
      "code": "const { test, expect, afterAll } = require('@jest/globals');\nconst harborBoard = { status() { return 'sailing'; } };\nafterAll(() => { jest.restoreAllMocks(); });\ntest('replace the harbor status', () => {\n  jest.spyOn(harborBoard, 'status').mockReturnValue('docked');\n  expect(harborBoard.status()).toBe('docked');\n});\ntest('read the original harbor status', () => {\n  expect(harborBoard.status()).toBe('sailing');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is `jest.restoreAllMocks()` designed to restore?",
        "options": [
          "Original methods and object properties replaced through Jest restoration APIs.",
          "Original values of local variables assigned during earlier test execution.",
          "Original contents of arrays modified by functions during test execution.",
          "Original module exports overwritten through direct assignment in tests."
        ],
        "correct": 0
      }
    }
  ],
};
