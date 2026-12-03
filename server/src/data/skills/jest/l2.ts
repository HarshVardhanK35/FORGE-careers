// Jest, level 2 (intermediate): 3 sets of 18 questions (one Jest test file per question, run with Jest 30 on Node 22; the answer is the Tests line of the summary).
// Written with Codex, then checked: every file was run twice with Jest and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const JEST_LEVEL_2: QuestionBank = {
  skillId: "jest",
  level: 2,
  questions: [
    {
      "id": "jest-basics-l2-s1-q01",
      "topicId": "jest-basics",
      "set": 1,
      "environment": "node",
      "code": "const { test, it, expect } = require('@jest/globals');\nfunction borrowNovel(available) {\n  if (!available) throw new Error('Shelf empty');\n  return 'loan approved';\n}\nexpect(borrowNovel(true)).toBe('loan approved');\ntest('approves an available novel', () => {\n  expect(borrowNovel(true)).toBe('loan approved');\n});\nit('returns a refusal for an unavailable novel', () => {\n  const decision = borrowNovel(false);\n  expect(decision).toBe('loan refused');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does the `expect` API contribute to a Jest test?",
        "options": [
          "It registers a separate test case for supplied values.",
          "It replaces a supplied function with a tracked substitute.",
          "It supplies matchers for checking a supplied value.",
          "It groups related test cases under a supplied label."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what this file does and why Jest reports this Tests line. Include `test`, `it`, and the top-level `expect`.",
        "keyPoints": [
          "The top-level `expect` passes during file evaluation without registering a test.",
          "`test` and `it` register equivalent test cases.",
          "`borrowNovel(false)` throws before its following `expect` runs.",
          "One registered test passes and one fails."
        ],
        "modelAnswer": "The top-level `expect` runs while Jest evaluates the file and passes, but it adds no test to the total. `test` and `it` register the same kind of test case. The first case passes because `borrowNovel(true)` returns the expected string. In the second case, `borrowNovel(false)` throws before the next `expect`, so Jest reports one failed test and one passed test."
      }
    },
    {
      "id": "jest-matchers-l2-s1-q02",
      "topicId": "jest-matchers",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction bakeryReceipt() {\n  return { pastry: 'tart', note: undefined, bill: { cents: 450, paid: true } };\n}\ntest('compares a receipt without a note', () => {\n  expect(bakeryReceipt()).toEqual({ pastry: 'tart', bill: { cents: 450, paid: true } });\n});\ntest('strictly compares a receipt without a note', () => {\n  expect(bakeryReceipt()).toStrictEqual({ pastry: 'tart', bill: { cents: 450, paid: true } });\n});\ntest('checks selected receipt details', () => {\n  expect(bakeryReceipt()).toMatchObject({ bill: { cents: 450 } });\n  expect(bakeryReceipt()).toEqual(expect.objectContaining({ pastry: 'tart' }));\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "Which statement describes `toBe` when comparing two objects?",
        "options": [
          "It checks object identity through the `Object.is` comparison.",
          "It compares enumerable properties through a recursive content check.",
          "It checks supplied properties through a partial object comparison.",
          "It compares object representations through a JSON string comparison."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-structure-l2-s1-q03",
      "topicId": "jest-structure",
      "set": 1,
      "environment": "node",
      "code": "const { describe, test, expect } = require('@jest/globals');\nconst ticketPrice = seats => seats * 12;\ndescribe('balcony counter', () => {\n  test.only('prices two balcony seats', () => {\n    expect(ticketPrice(2)).toBe(24);\n  });\n  test.each`\n    seats | expected\n    ${1}  | ${12}\n    ${3}  | ${30}\n  `('prices $seats balcony seats', ({ seats, expected }) => {\n    expect(ticketPrice(seats)).toBe(expected);\n  });\n});\ndescribe('stalls counter', () => {\n  test('prices one stalls seat', () => expect(ticketPrice(1)).toBe(99));\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 3 skipped, 1 passed, 4 total"
        ]
      },
      "partB": {
        "ask": "Why use `describe` for a collection of related checks?",
        "options": [
          "It pools their assertion counts into a shared assertion target.",
          "It converts their failures into a single suite-level assertion.",
          "It moves their execution into separate concurrent worker threads.",
          "It groups test names and provides scope for shared hooks."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-setup-teardown-l2-s1-q04",
      "topicId": "jest-setup-teardown",
      "set": 1,
      "environment": "node",
      "code": "const { describe, test, expect, beforeEach, afterEach } = require('@jest/globals');\nconst workshop = { mode: 'open' };\nlet hookTrail;\nbeforeEach(() => { hookTrail = ['outer']; });\nafterEach(() => { workshop.mode = 'open'; });\ndescribe('repair bench', () => {\n  beforeEach(() => { hookTrail.push('inner'); });\n  test('closes the bench temporarily', () => {\n    expect(hookTrail).toEqual(['outer', 'inner']);\n    workshop.mode = 'closed';\n    expect(workshop.mode).toBe('closed');\n  });\n  test('starts with a reopened bench', () => {\n    expect(workshop.mode).toBe('open');\n    expect(hookTrail).toEqual(['inner', 'outer']);\n  });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "When is `beforeAll` useful for a suite?",
        "options": [
          "When test counters need resetting before individual cases begin running.",
          "When shared fixtures need preparation once before this suite starts.",
          "When asynchronous assertions need waiting after a case completes.",
          "When resource cleanup needs running after the suite has finished."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-async-l2-s1-q05",
      "topicId": "jest-async",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst readExhibit = () => Promise.resolve(null);\ntest('asserts the exhibit label when present', async () => {\n  expect.assertions(1);\n  const exhibit = await readExhibit();\n  if (exhibit) expect(exhibit.label).toBe('Fossils');\n});\ntest('mixes a callback contract with a returned promise', done => {\n  return readExhibit();\n});\ntest('reads an absent exhibit', async () => {\n  await expect(readExhibit()).resolves.toBeNull();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 failed, 1 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "What does `.resolves` provide when used with `expect`?",
        "options": [
          "It converts a rejection reason into a fulfilled assertion value.",
          "It unwraps a fulfilled promise for a chained matcher assertion.",
          "It schedules a callback to run after the test suite finishes.",
          "It replaces a promise result with a tracked mock return value."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-errors-l2-s1-q06",
      "topicId": "jest-errors",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nclass AccessCardError extends Error {}\nfunction openArchive(valid) {\n  if (!valid) throw new AccessCardError('Card expired');\n  return 'unlocked';\n}\nasync function openVault() { return openArchive(false); }\ntest('identifies the archive error class', () => {\n  expect(() => openArchive(false)).toThrow(AccessCardError);\n});\ntest('treats the archive error as a type error', () => {\n  expect(() => openArchive(false)).toThrow(TypeError);\n});\ntest('checks the asynchronous vault failure', async () => {\n  await expect(openVault()).rejects.toThrow('Card expired');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "Why can an error class extend `Error` in application code?",
        "options": [
          "It converts asynchronous failures into synchronous exceptions in the caller.",
          "It turns thrown failures into ordinary successful function return values.",
          "It routes thrown failures to a suite cleanup hook for later handling.",
          "It gives failures a distinct runtime type alongside standard error features."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `AccessCardError`, `toThrow`, and `rejects.toThrow` lead to the reported test results.",
        "keyPoints": [
          "`AccessCardError` extends `Error`, rather than `TypeError`.",
          "The function passed to `toThrow` throws when the matcher invokes it.",
          "`openVault()` returns a rejected promise because an error escapes its async body.",
          "The awaited `rejects.toThrow` checks the rejection message successfully."
        ],
        "modelAnswer": "`openArchive(false)` throws an instance of `AccessCardError`. The first test passes because its `toThrow` matcher receives that error class, while the second fails because the error is not a `TypeError`. The error escaping `openVault` becomes a promise rejection because `openVault` is async. The third test awaits `rejects.toThrow` and passes because the rejection message matches, leaving two passed tests and one failed test."
      }
    },
    {
      "id": "jest-timers-l2-s1-q07",
      "topicId": "jest-timers",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect, jest: timerJest, afterEach } = require('@jest/globals');\nfunction startBeacon(pulse) { return setInterval(pulse, 1000); }\nafterEach(() => timerJest.useRealTimers());\ntest('counts beacon pulses', () => {\n  timerJest.useFakeTimers();\n  const pulse = timerJest.fn();\n  const beacon = startBeacon(pulse);\n  timerJest.advanceTimersByTime(3500);\n  clearInterval(beacon);\n  expect(pulse).toHaveBeenCalledTimes(4);\n});\ntest('drains a bounded recursive beacon', () => {\n  timerJest.useFakeTimers();\n  let flashes = 0;\n  function flash() {\n    flashes++;\n    if (flashes < 3) setTimeout(flash, 100);\n  }\n  setTimeout(flash, 100);\n  timerJest.runOnlyPendingTimers();\n  expect(flashes).toBe(1);\n  timerJest.runAllTimers();\n  expect(flashes).toBe(3);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does `clearInterval` do with an interval handle?",
        "options": [
          "It cancels future scheduled callbacks for that interval handle.",
          "It resets the fake clock to the interval registration timestamp.",
          "It removes recorded mock calls made by the interval callback.",
          "It runs the interval callback once before releasing its handle."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-mock-fn-l2-s1-q08",
      "topicId": "jest-mock-fn",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect, jest: mockJest } = require('@jest/globals');\nconst quoteBouquet = mockJest.fn().mockReturnValue(18);\ntest('clears and resets the florist quote', () => {\n  quoteBouquet('rose');\n  quoteBouquet.mockClear();\n  expect(quoteBouquet()).toBe(18);\n  quoteBouquet.mockReset();\n  expect(quoteBouquet()).toBeUndefined();\n  quoteBouquet.mockImplementation(stems => stems * 3);\n  expect(quoteBouquet(4)).toBe(12);\n  expect(quoteBouquet.mock.calls).toHaveLength(2);\n});\ntest('continues tracking florist quotes', () => {\n  expect(quoteBouquet(5)).toBe(15);\n  expect(quoteBouquet.mock.calls).toHaveLength(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does `mock.results` record for a Jest mock?",
        "options": [
          "The argument lists supplied during recorded mock invocations.",
          "The assertion messages produced while checking mock invocations.",
          "The outcomes returned or thrown during recorded mock invocations.",
          "The original function source used before replacing mock behavior."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-mock-modules-l2-s1-q09",
      "topicId": "jest-mock-modules",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\njest.mock('node:path', () => ({\n  ...jest.requireActual('node:path'),\n  basename: jest.fn(() => 'redacted.csv')\n}));\nconst reportPaths = require('node:path');\nconst actualPaths = jest.requireActual('node:path');\ntest('restores a report extension spy', () => {\n  const extensionSpy = jest.spyOn(reportPaths, 'extname').mockImplementation(() => '.safe');\n  expect(reportPaths.extname('sales.csv')).toBe('.safe');\n  extensionSpy.mockRestore();\n  expect(reportPaths.extname('sales.csv')).toBe('.csv');\n  expect(reportPaths.basename('sales.csv')).toBe('sales.csv');\n});\ntest('retains the actual report path implementation', () => {\n  expect(actualPaths.basename('sales.csv')).toBe('sales.csv');\n  expect(reportPaths.basename('sales.csv')).toBe('redacted.csv');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What makes a module mock a partial mock?",
        "options": [
          "It replaces selected exports while retaining other real exports.",
          "It replaces module loading with a chosen test execution order.",
          "It records selected assertions while retaining their failure messages.",
          "It delays module evaluation until the suite has finished running."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-mock-fetch-l2-s1-q10",
      "topicId": "jest-mock-fetch",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect, jest: fetchJest } = require('@jest/globals');\nasync function reserveKayak(fetcher) {\n  const listing = await fetcher('/kayaks');\n  const kayak = await listing.json();\n  const reservation = await fetcher('/reservations', {\n    method: 'POST', body: JSON.stringify({ kayakId: kayak.id })\n  });\n  return reservation.json();\n}\ntest('reserves the listed kayak', async () => {\n  const fetcher = fetchJest.fn()\n    .mockResolvedValueOnce({ json: async () => ({ id: 'K7' }) })\n    .mockResolvedValueOnce({ json: async () => ({ confirmed: true }) });\n  expect(await reserveKayak(fetcher)).toEqual({ confirmed: true });\n  expect(fetcher).toHaveBeenCalledWith('/reservations', {\n    method: 'POST', body: JSON.stringify({ kayakId: 'K7' })\n  });\n});\ntest('expects a different reservation method', async () => {\n  const fetcher = fetchJest.fn()\n    .mockResolvedValueOnce({ json: async () => ({ id: 'K8' }) })\n    .mockResolvedValueOnce({ json: async () => ({ confirmed: false }) });\n  await reserveKayak(fetcher);\n  expect(fetcher).toHaveBeenCalledWith('/reservations', {\n    method: 'GET', body: JSON.stringify({ kayakId: 'K8' })\n  });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does `mockRejectedValue` model for a fetch-like function?",
        "options": [
          "A fulfilled response whose status indicates an HTTP failure.",
          "A successful response whose JSON payload contains an error.",
          "A synchronous exception raised before a promise is returned.",
          "A promise rejection representing failure to obtain a response."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-mock-time-l2-s1-q11",
      "topicId": "jest-mock-time",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect, jest: clockJest, afterEach } = require('@jest/globals');\nconst elapsedWithClock = (start, clock) => clock() - start;\nconst elapsedWithDate = start => Date.now() - start;\nafterEach(() => clockJest.useRealTimers());\ntest('compares injected and system clocks for a parking meter', () => {\n  clockJest.useFakeTimers();\n  clockJest.setSystemTime(10000);\n  const fixedClock = () => 12000;\n  const first = [elapsedWithClock(10000, fixedClock), elapsedWithDate(10000)];\n  clockJest.setSystemTime(15000);\n  const second = [elapsedWithClock(10000, fixedClock), elapsedWithDate(10000)];\n  expect(first).toEqual([2000, 0]);\n  expect(second).toEqual([5000, 5000]);\n});\ntest('moves the meter clock without triggering its alarm', () => {\n  clockJest.useFakeTimers();\n  clockJest.setSystemTime(20000);\n  const alarm = clockJest.fn();\n  setTimeout(alarm, 1000);\n  clockJest.setSystemTime(25000);\n  expect(alarm).not.toHaveBeenCalled();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Why accept a clock function such as `clock` as an argument?",
        "options": [
          "It couples elapsed-time calculations to timezone settings on the machine.",
          "It converts elapsed-time calculations into callbacks on a timer schedule.",
          "It lets callers control the underlying time source used for calculations.",
          "It stores elapsed-time calculations in the supplied function argument history."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why the parking meter assertions pass or fail. Include the injected `fixedClock`, `Date.now`, and `setSystemTime`.",
        "keyPoints": [
          "`fixedClock` returns `12000` before and after the system clock changes.",
          "`first` is `[2000, 0]` and `second` is `[2000, 5000]`.",
          "The assertion for `second` fails because it expects the injected clock to move.",
          "`setSystemTime` changes the clock without executing the scheduled `alarm`."
        ],
        "modelAnswer": "The injected `fixedClock` returns the same value on both calls, so its elapsed result stays at 2000. `Date.now` follows the fake system time, making its elapsed result change from 0 to 5000. The first test fails when it expects `second` to contain 5000 in both positions. The second test passes because `setSystemTime` moves the clock without running the scheduled `alarm`, giving one failure and one pass."
      }
    },
    {
      "id": "jest-supertest-l2-s1-q12",
      "topicId": "jest-supertest",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst express = require('express');\nconst request = require('supertest');\nconst cinema = express();\ncinema.use(express.json());\ncinema.post('/screenings', (req, res) => {\n  if (req.get('Authorization') !== 'Bearer usher') return res.status(401).json({ error: 'sign in' });\n  if (!req.body.title) return res.status(400).json({ error: 'title required' });\n  res.status(201).json({ title: req.body.title });\n});\ntest('requires an usher credential', async () => {\n  const res = await request(cinema).post('/screenings').send({ title: 'Orbit' });\n  expect(res.status).toBe(401);\n});\ntest('validates an authenticated screening', async () => {\n  const res = await request(cinema).post('/screenings')\n    .set('Authorization', 'Bearer usher').send({});\n  expect(res.status).toBe(400);\n  expect(res.body).toEqual({ error: 'sign in' });\n});\ntest('creates a screening with credentials and a title', async () => {\n  const res = await request(cinema).post('/screenings')\n    .set('Authorization', 'Bearer usher').send({ title: 'Orbit' });\n  expect(res.status).toBe(201);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "What does `express.json()` contribute to this request pipeline?",
        "options": [
          "It serializes response objects into a stored request history.",
          "It parses matching JSON request payloads into `req.body`.",
          "It signs request credentials into an authenticated session cookie.",
          "It translates route exceptions into successful JSON responses."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-database-l2-s1-q13",
      "topicId": "jest-database",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect, beforeEach, afterEach, afterAll } = require('@jest/globals');\nconst seedCrates = [];\nlet leftoverCrates;\nbeforeEach(async () => {\n  await Promise.resolve();\n  seedCrates.push({ crop: 'rye' }, { crop: 'oats' });\n});\nafterEach(() => {\n  seedCrates.length = 0;\n  leftoverCrates = seedCrates.length;\n});\nafterAll(() => { expect(leftoverCrates).toBe(0); });\ntest('dispatches one seed crate', () => {\n  seedCrates.pop();\n  expect(seedCrates).toHaveLength(1);\n});\ntest('starts the next dispatch with its seed stock', () => {\n  expect(leftoverCrates).toBe(0);\n  expect(seedCrates).toHaveLength(3);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Why use a fake repository in a unit test?",
        "options": [
          "It proves the production database enforces its configured constraints.",
          "It measures the production database latency under concurrent requests.",
          "It reproduces the production database query planner for sample records.",
          "It provides controlled persistence behavior without a running database service."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-what-to-test-l2-s1-q14",
      "topicId": "jest-what-to-test",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst express = require('express');\nconst request = require('supertest');\nconst parcelCharge = weight => weight > 2 ? 9 : 4;\nconst courier = express();\ncourier.get('/charge/:weight', (req, res) => {\n  res.json({ amount: parcelCharge(Number(req.params.weight)) });\n});\n// Unit: direct calculation. Integration: Express routing plus the calculation.\ntest('charges the base rate for a two-kilogram parcel', () => {\n  expect(parcelCharge(2)).toBe(9);\n});\ntest('returns the heavy-parcel charge through the route', async () => {\n  const res = await request(courier).get('/charge/3');\n  expect(res.status).toBe(200);\n  expect(res.body).toEqual({ amount: 9 });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Which description distinguishes a unit test from an integration test?",
        "options": [
          "A unit test checks successful outcomes; an integration test checks failure outcomes.",
          "A unit test checks synchronous work; an integration test checks asynchronous work.",
          "A unit test targets a focused piece; an integration test checks several collaborating pieces.",
          "A unit test checks return values; an integration test checks recorded function calls."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-coverage-l2-s1-q15",
      "topicId": "jest-coverage",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction galleryFee(member) {\n  let cents = 800;\n  if (member) {\n    cents = 0;\n  }\n  return cents;\n}\n// For galleryFee: 4/4 statements, 1/2 branches with the calls below.\n// The true path executes every statement; the false path is not exercised.\ntest('executes the member fee path without checking its result', () => {\n  galleryFee(true);\n});\ntest('expects members to pay the standard fee', () => {\n  expect(galleryFee(true)).toBe(800);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does function coverage measure?",
        "options": [
          "The proportion of instrumented functions invoked during test execution.",
          "The proportion of branch outcomes exercised during test execution.",
          "The proportion of assertions that compare the expected output correctly.",
          "The proportion of input combinations represented by test fixtures."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-config-l2-s1-q16",
      "topicId": "jest-config",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect, beforeAll, afterAll } = require('@jest/globals');\nconst convertTokens = count => count * globalThis.arcadeRate;\n// Stand-in for shared setup registered through setupFilesAfterEnv.\nbeforeAll(() => { globalThis.arcadeRate = 4; });\nafterAll(() => { delete globalThis.arcadeRate; });\n/** @type {Array<{tokens: number, credits: number}>} */\nconst tokenCases = [\n  { tokens: 2, credits: 8 },\n  { tokens: 3, credits: 9 },\n  { tokens: 0, credits: 0 }\n];\ntest.each(tokenCases)('converts $tokens arcade tokens', ({ tokens, credits }) => {\n  expect(convertTokens(tokens)).toBe(credits);\n});\ntest('uses the shared arcade conversion rate', () => {\n  expect(globalThis.arcadeRate).toBe(4);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 3 passed, 4 total"
        ]
      },
      "partB": {
        "ask": "What is the role of Jest configuration `testMatch`?",
        "options": [
          "It selects the matcher methods available inside individual test bodies.",
          "It sets the expected assertion count for parameterized test cases.",
          "It specifies the filename patterns used when discovering test files.",
          "It defines the table column types used when generating test cases."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `beforeAll`, the JSDoc-typed `tokenCases`, and `test.each` produce this Tests line.",
        "keyPoints": [
          "`beforeAll` sets `globalThis.arcadeRate` before the test bodies execute.",
          "`test.each` registers three tests from `tokenCases`.",
          "JSDoc describes table types without changing runtime values.",
          "The row with three tokens fails; the other rows and the separate test pass."
        ],
        "modelAnswer": "`beforeAll` assigns 4 to `globalThis.arcadeRate` before the tests run, modeling shared test setup. The JSDoc annotation describes `tokenCases` for tooling and does not validate or convert its values at runtime. `test.each` creates three tests, and the row with three tokens fails because the calculation gives 12 instead of 9. The other two rows and the separate rate test pass, so Jest reports one failed test and three passed tests."
      }
    },
    {
      "id": "jest-snapshots-l2-s1-q17",
      "topicId": "jest-snapshots",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction festivalProgram() {\n  return { venue: 'Meadow', stage: 'West', acts: ['Choir', 'Quartet'],\n    gates: '17:00', amenities: ['water', 'seating'], accessible: true };\n}\nfunction buyFestivalPass() { throw new Error('Passes sold out'); }\ntest('snapshots the full festival program', () => {\n  expect(JSON.stringify(festivalProgram())).toMatchInlineSnapshot(\n    `\"{\\\"venue\\\":\\\"Meadow\\\",\\\"stage\\\":\\\"West\\\",\\\"acts\\\":[\\\"Choir\\\",\\\"Quartet\\\"],\\\"gates\\\":\\\"17:00\\\",\\\"amenities\\\":[\\\"water\\\",\\\"seating\\\"],\\\"accessible\\\":true}\"`\n  );\n});\ntest('checks a focused venue requirement', () => {\n  expect(festivalProgram().venue).toBe('Riverside');\n});\ntest('snapshots the sold-out error message', () => {\n  expect(buyFestivalPass).toThrowErrorMatchingInlineSnapshot(`\"Passes sold out\"`);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "What should guide a decision to update a failing snapshot?",
        "options": [
          "Whether the new output makes the stored snapshot substantially shorter.",
          "Whether review confirms that the changed output is intended behavior.",
          "Whether the stored snapshot was generated during a previous release.",
          "Whether the test has been retried successfully on another machine."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-ci-and-flaky-l2-s1-q18",
      "topicId": "jest-ci-and-flaky",
      "set": 1,
      "environment": "node",
      "code": "const { test, expect, beforeAll, afterAll, jest: ciJest } = require('@jest/globals');\nlet greenhouseReady = false;\nlet irrigationFinished = false;\nasync function irrigate() {\n  await new Promise(resolve => setTimeout(resolve, 100));\n  irrigationFinished = true;\n}\nbeforeAll(() => ciJest.useFakeTimers());\nafterAll(() => ciJest.useRealTimers());\ntest('prepares the greenhouse shared by later checks', () => {\n  greenhouseReady = true;\n  expect(greenhouseReady).toBe(true);\n});\ntest('starts irrigation in the prepared greenhouse', () => {\n  expect(greenhouseReady).toBe(true);\n  irrigate();\n  expect(irrigationFinished).toBe(false);\n});\ntest('checks completion after controlled timer advancement', async () => {\n  await ciJest.advanceTimersByTimeAsync(100);\n  expect(irrigationFinished).toBe(false);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "How can CI retries affect interpretation of a flaky failure?",
        "options": [
          "A passing retry reduces reported failures but leaves the underlying defect unresolved.",
          "A passing retry establishes that the failing assertion describes the wrong behavior.",
          "A passing retry establishes that the original failure arose from application code.",
          "A passing retry demonstrates that independent tests require a shared execution order."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-basics-l2-s2-q01",
      "topicId": "jest-basics",
      "set": 2,
      "environment": "node",
      "code": "const { strictEqual } = require('node:assert');\nconst libraryFee = days => days * 2;\nexpect(libraryFee(2)).toBe(4);\ntest('closed library skips the fee check', () => {\n  const libraryClosed = true;\n  if (libraryClosed) return;\n  expect(libraryFee(3)).toBe(99);\n});\ntest('three overdue days cost five', () => {\n  strictEqual(libraryFee(3), 5);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does the matcher `toBe` compare?",
        "options": [
          "It compares the enumerable properties of two object values.",
          "It compares two values after converting their types to strings.",
          "It compares two values with the semantics of `Object.is`.",
          "It compares the JSON representations produced for two values."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step in your own words when the outer `expect` runs, why the early return matters, and how Jest gets the Tests line.",
        "keyPoints": [
          "The outer `expect` runs while the test file is evaluated.",
          "A successful outer `expect` does not register a test.",
          "The early return prevents the first test from reaching its `expect`.",
          "`strictEqual` throws in the second test because the fee is 6."
        ],
        "modelAnswer": "The outer `expect` runs during file evaluation and succeeds because `libraryFee(2)` is 4. It does not add a test to the summary. The first test returns before its assertion, so it passes without checking the fee. The second test calls `strictEqual` with 6 and 5, so it fails and the summary counts one passed test and one failed test."
      }
    },
    {
      "id": "jest-matchers-l2-s2-q02",
      "topicId": "jest-matchers",
      "set": 2,
      "environment": "node",
      "code": "const { strictEqual } = require('node:assert');\nconst bakeryReceipt = () => ({ order: { loaf: 'rye', count: 2 }, code: 'RYE-24' });\ntest('receipt includes the requested loaf', () => {\n  expect(bakeryReceipt()).toMatchObject({ order: { loaf: 'rye' } });\n  expect(bakeryReceipt()).toEqual(expect.objectContaining({ code: 'RYE-24' }));\n});\ntest('receipt code has the expected shape', () => {\n  const { code } = bakeryReceipt();\n  expect(code).toHaveLength(6);\n  expect(code).toMatch(/^RYE-\\d{2}$/);\n});\ntest('receipt code ends in twenty-five', () => {\n  strictEqual(bakeryReceipt().code.slice(-2), '25');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "Which matcher is intended for checking properties on a mocked function?",
        "options": [
          "`toHaveBeenCalledWith` checks arguments recorded by a mock function.",
          "`toHaveProperty` checks arguments supplied to a mock function call.",
          "`toContainEqual` checks arguments recorded in a mock function result.",
          "`toBeInstanceOf` checks arguments passed through a mock function."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-structure-l2-s2-q03",
      "topicId": "jest-structure",
      "set": 2,
      "environment": "node",
      "code": "const { strictEqual } = require('node:assert');\nlet deskCredit;\nconst ticketCost = seats => seats * 4;\ndescribe('planetarium ticket desk', () => {\n  beforeEach(() => { deskCredit = 1; });\n  describe('members', () => {\n    beforeEach(() => { deskCredit += 1; });\n    test.each`\n      seats | due\n      ${1}  | ${2}\n      ${2}  | ${6}\n      ${3}  | ${11}\n    `('charges $due for $seats seats', ({ seats, due }) => {\n      strictEqual(ticketCost(seats) - deskCredit, due);\n    });\n  });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "What purpose does `describe` serve in a Jest test file?",
        "options": [
          "It supplies fixture values as arguments to the grouped callbacks.",
          "It runs grouped test callbacks in separate worker processes.",
          "It turns grouped test callbacks into one summary test entry.",
          "It groups related tests under a shared suite name in the test report."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-setup-teardown-l2-s2-q04",
      "topicId": "jest-setup-teardown",
      "set": 2,
      "environment": "node",
      "code": "const { strictEqual } = require('node:assert');\nlet kilnMode = 'idle';\nasync function warmKiln() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  kilnMode = 'ready';\n}\nbeforeAll(() => jest.useFakeTimers());\nbeforeEach(async () => {\n  warmKiln(); // The hook does not await the preparation promise.\n});\nafterEach(() => {\n  jest.clearAllTimers();\n  kilnMode = 'idle';\n});\nafterAll(() => jest.useRealTimers());\ntest('operator changes the kiln mode', () => {\n  kilnMode = 'busy';\n  strictEqual(kilnMode, 'busy');\n});\ntest('next operator starts from idle', () => {\n  strictEqual(kilnMode, 'idle');\n});\ntest('preparation has finished before inspection', () => {\n  strictEqual(kilnMode, 'ready');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "When is `beforeAll` useful for a group of tests?",
        "options": [
          "When a fixture should be rebuilt before a test callback starts.",
          "When a fixture needs one first setup for a related test suite.",
          "When a fixture should be released after a test callback ends.",
          "When a fixture needs its properties copied into test arguments."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-async-l2-s2-q05",
      "topicId": "jest-async",
      "set": 2,
      "environment": "node",
      "code": "const { strictEqual } = require('node:assert');\nasync function reserveKayak() {\n  throw new Error('river closed');\n}\n// Intentionally skipped: enabling this callback would leave done uncalled.\ntest.skip('old kayak callback check', done => {\n  strictEqual(2 + 2, 4);\n});\ntest('reservation reports the closure', async () => {\n  await expect(reserveKayak()).rejects.toThrow('river closed');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 skipped, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does `jest.setTimeout` configure?",
        "options": [
          "The time limit Jest allows for an asynchronous test or hook.",
          "The delay Jest uses before scheduling an asynchronous test.",
          "The virtual clock interval Jest uses for a pending timer.",
          "The retry delay Jest uses after a rejected test promise."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-errors-l2-s2-q06",
      "topicId": "jest-errors",
      "set": 2,
      "environment": "node",
      "code": "const { strictEqual } = require('node:assert');\nasync function openLocker(pin) {\n  if (pin !== '2468') throw new Error('invalid locker PIN');\n  return 'unlocked';\n}\nfunction lockerLabel() { return 'B-7'; }\ntest('bad PIN rejects', async () => {\n  await expect(openLocker('0000')).rejects.toThrow('invalid locker PIN');\n});\ntest('reading a label is safe', () => {\n  expect(() => lockerLabel()).not.toThrow();\n  strictEqual(lockerLabel(), 'B-8');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is the purpose of `expect.assertions(2)`?",
        "options": [
          "It limits the test callback to two successful matcher invocations.",
          "It repeats the test callback until two matcher invocations succeed.",
          "It checks that the test executes two Jest assertion invocations.",
          "It adds two passing test entries after the test callback completes."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step in your own words how `openLocker` fails, what `not.toThrow` checks, and why the tests have different outcomes.",
        "keyPoints": [
          "Throwing inside async `openLocker` creates a rejected promise.",
          "`rejects.toThrow` checks the rejection message and is awaited.",
          "`not.toThrow` calls the supplied wrapper and observes no synchronous exception.",
          "The later `strictEqual` fails because `lockerLabel()` returns B-7."
        ],
        "modelAnswer": "The bad PIN makes the async `openLocker` return a rejected promise. The first test awaits `rejects.toThrow`, which matches the rejection message, so it passes. In the second test, the wrapper calls `lockerLabel` without a synchronous exception, so `not.toThrow` succeeds. The later `strictEqual` compares B-7 with B-8 and fails, giving one passed test and one failed test."
      }
    },
    {
      "id": "jest-timers-l2-s2-q07",
      "topicId": "jest-timers",
      "set": 2,
      "environment": "node",
      "code": "const { strictEqual } = require('node:assert');\nlet beaconPulses;\nfunction pulseBeacon() {\n  beaconPulses++;\n  if (beaconPulses < 3) setTimeout(pulseBeacon, 10);\n}\nbeforeEach(() => {\n  jest.useFakeTimers();\n  beaconPulses = 0;\n  setTimeout(pulseBeacon, 10);\n});\nafterEach(() => jest.useRealTimers());\ntest('one pending generation', () => {\n  jest.runOnlyPendingTimers();\n  strictEqual(beaconPulses, 1);\n});\ntest('drain the finite recursive chain', () => {\n  jest.runAllTimers();\n  strictEqual(beaconPulses, 2);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does `jest.clearAllTimers()` do when fake timers are active?",
        "options": [
          "It runs queued timer callbacks before setting the timer count to zero.",
          "It removes queued timer callbacks from the active fake timer scheduler.",
          "It replaces fake timer functions with the original real timer functions.",
          "It resets the recorded call history of mocked timer callback functions."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-mock-fn-l2-s2-q08",
      "topicId": "jest-mock-fn",
      "set": 2,
      "environment": "node",
      "code": "const { strictEqual } = require('node:assert');\nconst quoteCourier = jest.fn().mockImplementation(weight => weight * 3);\nconst courierStatus = jest.fn().mockResolvedValue('packed');\ntest('first parcel gets a quote', () => {\n  strictEqual(quoteCourier(2), 6);\n  expect(quoteCourier).toHaveBeenCalledTimes(1);\n});\ntest('second parcel keeps its call history', async () => {\n  strictEqual(await courierStatus(), 'packed');\n  strictEqual(quoteCourier(3), 9);\n  expect(quoteCourier.mock.calls).toHaveLength(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does a Jest mock function record in `mock.results`?",
        "options": [
          "Argument lists supplied by code that invoked the mock function.",
          "Object instances created by invoking the mock with a constructor.",
          "Context values used as the receiver when invoking the mock function.",
          "Outcome records describing returned values or throws from mock invocations."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-mock-modules-l2-s2-q09",
      "topicId": "jest-mock-modules",
      "set": 2,
      "environment": "node",
      "code": "const { strictEqual } = require('node:assert');\nconst archivePath = jest.requireActual('node:path');\nconst archiveLeaf = target => archivePath.basename(target);\nafterAll(() => jest.restoreAllMocks());\ntest('archive substitutes a safe leaf name', () => {\n  jest.spyOn(archivePath, 'basename').mockReturnValue('masked.txt');\n  strictEqual(archiveLeaf('report.txt'), 'masked.txt');\n  strictEqual(archivePath.extname('report.txt'), '.txt');\n});\ntest('next archive expects the real leaf name', () => {\n  strictEqual(archiveLeaf('report.txt'), 'report.txt');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is the main purpose of `jest.resetModules()`?",
        "options": [
          "It clears recorded invocation histories from registered mock functions.",
          "It restores original implementations of properties replaced by spies.",
          "It clears the module registry used when loading required modules.",
          "It removes pending callbacks from the active fake timer scheduler."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-mock-fetch-l2-s2-q10",
      "topicId": "jest-mock-fetch",
      "set": 2,
      "environment": "node",
      "code": "const { strictEqual } = require('node:assert');\nasync function aquariumTotal() {\n  const first = await fetch('https://aquarium.invalid/morning');\n  const second = await fetch('https://aquarium.invalid/afternoon');\n  return (await first.json()).tickets + (await second.json()).tickets;\n}\nconst aquariumFetch = global.fetch;\nafterEach(() => { global.fetch = aquariumFetch; });\ntest('two aquarium sessions are added', async () => {\n  global.fetch = jest.fn()\n    .mockResolvedValueOnce({ json: async () => ({ tickets: 3 }) })\n    .mockResolvedValueOnce({ json: async () => ({ tickets: 4 }) });\n  strictEqual(await aquariumTotal(), 8);\n});\ntest('the original fetch reference is back', () => {\n  expect(global.fetch).toBe(aquariumFetch);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What should a fetch stub provide when production code awaits `response.json()`?",
        "options": [
          "A response object with a `json` method that resolves to parsed content.",
          "A response object with a `body` property that contains parsed content.",
          "A response object with a `text` method that resolves to parsed content.",
          "A response object with a `status` property that contains parsed content."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-mock-time-l2-s2-q11",
      "topicId": "jest-mock-time",
      "set": 2,
      "environment": "node",
      "code": "const { strictEqual } = require('node:assert');\nconst mintBadge = () => ({ stamp: Date.now(), salt: Math.random() });\nbeforeAll(() => jest.useFakeTimers());\nafterAll(() => {\n  jest.useRealTimers();\n  jest.restoreAllMocks();\n});\ntest('badge clock advances', () => {\n  jest.spyOn(Math, 'random').mockReturnValue(0.25);\n  jest.setSystemTime(new Date('2030-01-01T00:00:00Z'));\n  const earlyBadge = mintBadge();\n  jest.setSystemTime(new Date('2030-01-01T00:00:03Z'));\n  const lateBadge = mintBadge();\n  strictEqual(lateBadge.stamp - earlyBadge.stamp, 3000);\n  strictEqual(lateBadge.salt, 0.25);\n});\ntest('next badge assumes the random spy was restored', () => {\n  expect(jest.isMockFunction(Math.random)).toBe(false);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does `jest.spyOn` do before a replacement implementation is supplied?",
        "options": [
          "It records invocations and returns an undefined result to the caller.",
          "It records invocations and wraps the result in a resolved promise.",
          "It records invocations and constructs a new instance for the caller.",
          "It records invocations and calls through to the actual method body."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step in your own words how `mintBadge` uses the clock and why the later test still detects the random spy.",
        "keyPoints": [
          "Fake timers make `Date.now()` follow the configured system time.",
          "`setSystemTime` moves the clock forward by 3000 milliseconds.",
          "The `Math.random` spy supplies the fixed salt 0.25.",
          "`afterAll` restores the spy after the second test has already run."
        ],
        "modelAnswer": "Fake timers make the two `mintBadge` timestamps follow the dates supplied to `setSystemTime`. The difference is 3000 milliseconds, and the spy makes the salt 0.25, so the first test passes. The spy remains installed when the next test calls `jest.isMockFunction`. That check returns true instead of false, so the second test fails before `afterAll` performs restoration."
      }
    },
    {
      "id": "jest-supertest-l2-s2-q12",
      "topicId": "jest-supertest",
      "set": 2,
      "environment": "node",
      "code": "const express = require('express');\nconst request = require('supertest');\nconst galleryApp = express();\ngalleryApp.use(express.json());\ngalleryApp.post('/exhibits', (req, res) => {\n  if (!req.body.title) return res.status(400).json({ error: 'title required' });\n  res.status(201).json({ title: req.body.title });\n});\ntest('rejects a missing exhibit title', async () => {\n  const res = await request(galleryApp).post('/exhibits').send({});\n  expect(res.status).toBe(400);\n  expect(res.body).toEqual({ error: 'title required' });\n});\ntest('mistakenly expects an empty exhibit to succeed', () => {\n  request(galleryApp).post('/exhibits').send({}).expect(201);\n  // No await, return, then, or end: this request is not executed.\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What role does `express.json()` play in this application?",
        "options": [
          "It serializes outgoing response objects into JSON response bodies.",
          "It parses incoming JSON request bodies into the `req.body` value.",
          "It validates incoming JSON properties against route field schemas.",
          "It converts incoming URL query strings into JSON request bodies."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-database-l2-s2-q13",
      "topicId": "jest-database",
      "set": 2,
      "environment": "node",
      "code": "const { strictEqual } = require('node:assert');\nconst seedCatalog = [];\nconst seedModel = { find: jest.fn() };\nconst listSeeds = () => seedModel.find();\nafterEach(() => {\n  seedCatalog.length = 0;\n  seedModel.find.mockReset();\n});\ntest('imports a seed packet', () => {\n  seedCatalog.push({ cultivar: 'cress' });\n  strictEqual(seedCatalog.length, 1);\n});\ntest('reads a mocked catalogue after cleanup', async () => {\n  strictEqual(seedCatalog.length, 0);\n  seedModel.find.mockResolvedValue([{ cultivar: 'pea' }, { cultivar: 'bean' }]);\n  expect(await listSeeds()).toHaveLength(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is a limitation of testing a repository through a fake model?",
        "options": [
          "It can check application decisions while leaving real query behavior unverified.",
          "It can check database indexes while leaving application decisions unverified.",
          "It can check connection recovery while leaving returned records unverified.",
          "It can check transaction isolation while leaving callback arguments unverified."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-what-to-test-l2-s2-q14",
      "topicId": "jest-what-to-test",
      "set": 2,
      "environment": "node",
      "code": "const { strictEqual } = require('node:assert');\nfunction cinemaCharge(age) { return age < 12 ? 5 : 10; }\ntest('a child ticket costs five', () => {\n  strictEqual(cinemaCharge(11), 6);\n});\ntest('a booking produces the configured receipt', () => {\n  const fakeCharge = jest.fn().mockReturnValue(5);\n  const fakeBooking = jest.fn().mockReturnValue({ paid: fakeCharge() });\n  expect(fakeBooking()).toEqual({ paid: 5 });\n  // The real cinemaCharge is not exercised by this test.\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Which boundary is a reasonable candidate for mocking in a unit test?",
        "options": [
          "A deterministic arithmetic helper whose output defines the behavior being checked.",
          "A returned receipt object whose contents define the behavior being checked.",
          "A remote payment gateway whose availability is outside the application process.",
          "A local validation branch whose decision defines the behavior being checked."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-coverage-l2-s2-q15",
      "topicId": "jest-coverage",
      "set": 2,
      "environment": "node",
      "code": "const { strictEqual } = require('node:assert');\nfunction orchardPrice(crateCount) {\n  if (crateCount >= 5) return 8;\n  return 10;\n}\n// With coverage collection enabled, a coverageThreshold for branches can\n// fail the run even when its Tests line reports passing assertions.\n// This file does not configure or enable that threshold.\ntest('visits the bulk-price branch without an assertion', () => {\n  orchardPrice(5);\n});\ntest('single crate uses the advertised price', () => {\n  strictEqual(orchardPrice(1), 8);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is branch coverage intended to measure?",
        "options": [
          "The proportion of source statements whose outcomes match test expectations.",
          "The proportion of decision paths that execution reaches during the test run.",
          "The proportion of test callbacks that contain explicit matcher invocations.",
          "The proportion of function invocations that produce successful assertions."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-config-l2-s2-q16",
      "topicId": "jest-config",
      "set": 2,
      "environment": "node",
      "code": "const { strictEqual } = require('node:assert');\nconst tramFare = zones => zones * 2;\n/** @type {Array<[number, number]>} */\nconst tramCases = [[1, 2], [2, 5], [3, 6]];\n// JSDoc types are comments: Node can execute this JavaScript directly.\n// Jest transform can compile TypeScript syntax; this file needs no transform.\ntest.each(tramCases)('%i zones costs %i', (zones, fare) => {\n  strictEqual(tramFare(zones), fare);\n});\ntest('fare helper is callable', () => {\n  expect(typeof tramFare).toBe('function');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 3 passed, 4 total"
        ]
      },
      "partB": {
        "ask": "What is the role of `testEnvironment` in Jest configuration?",
        "options": [
          "It chooses the syntax transformer used before executing the test files.",
          "It chooses the source patterns included when collecting coverage results.",
          "It chooses the filename patterns used when discovering runnable test files.",
          "It chooses the runtime context and globals provided to test files."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step in your own words how the typed `tramCases` table runs, how transformation relates to this file, and how the summary is counted.",
        "keyPoints": [
          "The JSDoc type documents `tramCases` without changing runtime behavior.",
          "`test.each` registers three tests, one per table row.",
          "The second row expects 5 but `tramFare(2)` returns 4.",
          "The simple fourth test passes; the comment does not configure a transform."
        ],
        "modelAnswer": "The JSDoc annotation documents `tramCases` as pairs of numbers, but Node treats it as a comment. The transform comment describes compiling syntax and does not change how this JavaScript file runs. The three table rows become three tests; the middle row fails because `tramFare(2)` returns 4 instead of 5. The other rows and the callable check pass, giving three passed tests and one failed test."
      }
    },
    {
      "id": "jest-snapshots-l2-s2-q17",
      "topicId": "jest-snapshots",
      "set": 2,
      "environment": "node",
      "code": "const { strictEqual } = require('node:assert');\nfunction launchDrone() { throw new Error('battery low'); }\ntest('drone error message is stable', () => {\n  expect(launchDrone).toThrowErrorMatchingInlineSnapshot(`\"battery low\"`);\n  let droneMessage;\n  try { launchDrone(); } catch (droneError) { droneMessage = droneError.message; }\n  expect(droneMessage).toMatchInlineSnapshot(`\"battery low\"`);\n  strictEqual(droneMessage.length, 11);\n});\ntest('drone state snapshot has uneven indentation', () => {\n  expect({ armed: false }).toMatchInlineSnapshot(`\n    {\n     \"armed\": false,\n    }\n  `);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "When should an existing snapshot be updated?",
        "options": [
          "When the received output differs, treating the new rendering as the baseline.",
          "When a test command fails, treating regenerated snapshots as the repair.",
          "When review confirms the changed output represents the intended behavior.",
          "When the serializer changes, treating its new representation as approved."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-ci-and-flaky-l2-s2-q18",
      "topicId": "jest-ci-and-flaky",
      "set": 2,
      "environment": "node",
      "code": "const { strictEqual } = require('node:assert');\nlet ferryBoardings = 0;\nconst boardFerry = () => ++ferryBoardings;\nbeforeAll(() => jest.useFakeTimers());\nafterEach(() => jest.clearAllTimers());\nafterAll(() => jest.useRealTimers());\ntest('delayed boarding check lacks an await', () => {\n  new Promise(resolve => setTimeout(resolve, 10)).then(() => {\n    expect(boardFerry()).toBe(99);\n  });\n  // No await or return; cleanup removes the pending timer.\n});\ntest('first passenger gets boarding number one', () => {\n  strictEqual(boardFerry(), 1);\n});\ntest('next independent boarding also starts at one', () => {\n  strictEqual(boardFerry(), 1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "What is a useful role for `--runInBand` when investigating CI failures?",
        "options": [
          "It runs test files in a single process to help investigate worker interactions.",
          "It retries failed test files in new processes to help identify transient errors.",
          "It shuffles test files between processes to help identify ordering assumptions.",
          "It compiles test files before execution to help identify unsupported syntax."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-basics-l2-s3-q01",
      "topicId": "jest-basics",
      "set": 3,
      "environment": "node",
      "code": "const {test, it, expect} = require('@jest/globals');\nfunction issuePass(open) {\n  if (!open) throw new Error('Desk closed');\n  return 'balcony';\n}\ntest('ticket desk closes', () => {\n  const pass = issuePass(false);\n  expect(pass).toBe('balcony');\n});\nit('guest leaves the queue', () => {\n  const leftQueue = true;\n  if (leftQueue) return;\n  expect(issuePass(false)).toBe('balcony');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does `test.skip` do when a test file is collected?",
        "options": [
          "It registers a test and treats its assertions as successful.",
          "It registers a test and runs its body during collection.",
          "It registers a test but leaves its body unexecuted.",
          "It registers a test but delays its body until teardown."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what `issuePass`, `test`, and `it` do and why this summary results.",
        "keyPoints": [
          "`test` and `it` register equivalent tests.",
          "`issuePass(false)` throws before the first assertion.",
          "The early `return` skips the second assertion.",
          "Without an assertion count requirement, the second test passes."
        ],
        "modelAnswer": "`test` and `it` register the same kind of test. In the first test, `issuePass(false)` throws before `expect` can run, so that test fails. In the second test, the early `return` ends the body without throwing. No assertion count is required, so that test passes."
      }
    },
    {
      "id": "jest-matchers-l2-s3-q02",
      "topicId": "jest-matchers",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\nfunction libraryLabel() { return 'READ-42'; }\ntest('optional library note', () => {\n  const volume = {title: 'Maps', note: undefined};\n  expect(volume).toEqual({title: 'Maps'});\n  expect(volume).toStrictEqual({title: 'Maps'});\n});\ntest('library shelf label', () => {\n  const label = libraryLabel();\n  expect(label).toHaveLength(7);\n  expect(label).toMatch(/^READ-\\d{2}$/);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is `expect.objectContaining` useful for?",
        "options": [
          "Checking selected properties while permitting additional properties.",
          "Checking object identity while permitting additional properties.",
          "Checking property order while permitting additional properties.",
          "Checking property types while permitting additional properties."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-structure-l2-s3-q03",
      "topicId": "jest-structure",
      "set": 3,
      "environment": "node",
      "code": "const {describe, test, beforeEach, expect} = require('@jest/globals');\ndescribe('greenhouse', () => {\n  let watering;\n  beforeEach(() => { watering = ['fill']; });\n  test('ordinary bed', () => { expect(false).toBe(true); });\n  describe('orchid room', () => {\n    beforeEach(() => { watering.push('mist'); });\n    test.only('selected bed', () => {\n      expect(watering).toEqual(['fill', 'mist']);\n    });\n  });\n});\ntest('outdoor bed', () => { expect(false).toBe(true); });",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 skipped, 1 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "When does a `describe` callback execute?",
        "options": [
          "During test execution, as a setup callback for its first test.",
          "During test execution, after its setup hooks have completed.",
          "During file teardown, after its nested tests have completed.",
          "During file collection, to register its nested hooks and tests."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-setup-teardown-l2-s3-q04",
      "topicId": "jest-setup-teardown",
      "set": 3,
      "environment": "node",
      "code": "const {describe, test, beforeEach, afterAll, expect} = require('@jest/globals');\nlet bakerySteps;\nasync function warmOven() {\n  await new Promise(resolve => setTimeout(resolve, 50));\n  bakerySteps.push('warm');\n}\njest.useFakeTimers();\nafterAll(() => jest.useRealTimers());\ndescribe('bakery', () => {\n  beforeEach(async () => {\n    bakerySteps = ['outer'];\n    warmOven();\n  });\n  describe('morning batch', () => {\n    beforeEach(() => { bakerySteps.push('inner'); });\n    test('oven preparation', () => {\n      expect(bakerySteps).toEqual(['outer', 'inner']);\n      expect(bakerySteps).toContain('warm');\n    });\n  });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 total"
        ]
      },
      "partB": {
        "ask": "How does `beforeAll` differ from `beforeEach` in a suite?",
        "options": [
          "`beforeAll` runs before collection; `beforeEach` runs before test bodies.",
          "`beforeAll` runs once per scope; `beforeEach` runs before test bodies.",
          "`beforeAll` runs after collection; `beforeEach` runs after test bodies.",
          "`beforeAll` runs once per test; `beforeEach` runs once per scope."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-async-l2-s3-q05",
      "topicId": "jest-async",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\nasync function sendParcel(valid) {\n  if (!valid) throw new Error('Missing postcode');\n  return 'sent';\n}\ntest('parcel callback guard', () => {\n  expect.assertions(1);\n  return Promise.resolve(false).then(ready => {\n    if (ready) expect('sent').toBe('sent');\n  });\n});\ntest('parcel validation', async () => {\n  await expect(sendParcel(false)).rejects.toThrow('Missing postcode');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does the `done` callback provide in a Jest test?",
        "options": [
          "A mechanism to convert callback arguments into promise values.",
          "A mechanism to signal completion of callback based asynchronous work.",
          "A mechanism to record callback errors as successful assertions.",
          "A mechanism to schedule callback execution before setup hooks."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-errors-l2-s3-q06",
      "topicId": "jest-errors",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\nclass VaultLocked extends Error {}\nfunction unlockVault(key) {\n  if (key !== 'brass') throw new VaultLocked('Locked');\n  return 'open';\n}\ntest('vault error family', () => {\n  expect(() => unlockVault('tin')).toThrow(Error);\n  expect(() => unlockVault('tin')).toThrow(TypeError);\n});\ntest('vault accepted key', () => {\n  expect(() => unlockVault('brass')).not.toThrow();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Why pass a function to `toThrow` instead of calling it before `expect`?",
        "options": [
          "The matcher needs a callable so it can convert errors into promises.",
          "The matcher needs a callable so it can replace the thrown error class.",
          "The matcher needs a callable so it can retry until execution succeeds.",
          "The matcher needs a callable so it can observe a synchronous throw."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `VaultLocked`, `toThrow`, and `not.toThrow` lead to the summary.",
        "keyPoints": [
          "`VaultLocked` extends `Error`.",
          "The first `toThrow(Error)` succeeds.",
          "`VaultLocked` is not a `TypeError`, so the first test fails.",
          "The valid key returns without throwing, so the second test passes."
        ],
        "modelAnswer": "`unlockVault` throws a `VaultLocked` instance for the tin key. Because `VaultLocked` extends `Error`, the first assertion succeeds. It does not extend `TypeError`, so the next assertion fails that test. The brass key returns successfully, which satisfies `not.toThrow` in the second test."
      }
    },
    {
      "id": "jest-timers-l2-s3-q07",
      "topicId": "jest-timers",
      "set": 3,
      "environment": "node",
      "code": "const {test, afterEach, expect} = require('@jest/globals');\nfunction startBeacon(pulse) { return setInterval(pulse, 1000); }\nafterEach(() => jest.useRealTimers());\ntest('harbor beacon', () => {\n  jest.useFakeTimers();\n  const pulse = jest.fn();\n  const beacon = startBeacon(pulse);\n  jest.advanceTimersByTime(3500);\n  expect(pulse).toHaveBeenCalledTimes(3);\n  clearInterval(beacon);\n  jest.useRealTimers();\n  const liveBeacon = startBeacon(() => {});\n  expect(typeof liveBeacon.ref).toBe('function');\n  clearInterval(liveBeacon);\n});\ntest('beacon cadence check', () => {\n  jest.useFakeTimers();\n  const tick = jest.fn();\n  const beacon = startBeacon(tick);\n  jest.advanceTimersByTime(3500);\n  clearInterval(beacon);\n  expect(tick).toHaveBeenCalledTimes(4);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is `jest.runOnlyPendingTimers()` intended to do?",
        "options": [
          "Execute pending timers without recursively draining newly scheduled timers.",
          "Execute callbacks scheduled by pending timers, including their new timers.",
          "Discard pending timer callbacks while retaining their timer handles.",
          "Replace pending timer delays with the real elapsed wall clock time."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-mock-fn-l2-s3-q08",
      "topicId": "jest-mock-fn",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\ntest('cinema pricing stub', () => {\n  const quoteSeat = jest.fn().mockReturnValue(12);\n  quoteSeat();\n  quoteSeat.mockClear();\n  expect(quoteSeat).not.toHaveBeenCalled();\n  expect(quoteSeat()).toBe(12);\n  quoteSeat.mockReset();\n  expect(quoteSeat()).toBe(12);\n});\ntest('cinema reservation stub', async () => {\n  const reserveSeat = jest.fn().mockResolvedValue('C8');\n  expect(await reserveSeat()).toBe('C8');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What information does a mock function’s `mock.results` record?",
        "options": [
          "The argument lists supplied to recorded calls of the mock function.",
          "The receiver objects supplied to recorded calls of the mock function.",
          "The return or throw outcome recorded for calls of the mock function.",
          "The implementation source text recorded for calls of the mock function."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-mock-modules-l2-s3-q09",
      "topicId": "jest-mock-modules",
      "set": 3,
      "environment": "node",
      "code": "const {test, afterAll, expect} = require('@jest/globals');\nconst path = require('node:path');\nafterAll(() => jest.restoreAllMocks());\ntest('museum catalog temporary title', () => {\n  const titleSpy = jest.spyOn(path, 'basename').mockImplementation(() => 'Replica');\n  expect(path.basename('/archive/Original')).toBe('Replica');\n  titleSpy.mockRestore();\n  expect(path.basename('/archive/Original')).toBe('Original');\n});\ntest('museum catalog replacement', () => {\n  jest.spyOn(path, 'basename').mockImplementation(() => 'Loan');\n  expect(path.basename('/archive/Original')).toBe('Loan');\n});\ntest('museum catalog later reader', () => {\n  expect(path.basename('/archive/Original')).toBe('Original');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "What does `jest.requireActual` provide inside a module mock factory?",
        "options": [
          "A fresh mock implementation derived from the exported property names.",
          "The real module exports, bypassing the mock for that module request.",
          "A cached collection of recorded calls for the module’s mocked exports.",
          "The module’s dependency graph, replacing its exports with metadata."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-mock-fetch-l2-s3-q10",
      "topicId": "jest-mock-fetch",
      "set": 3,
      "environment": "node",
      "code": "const {test, afterEach, expect} = require('@jest/globals');\nconst savedFetch = global.fetch;\nasync function submitBallot() {\n  return fetch('https://ballot.example/votes', {\n    method: 'POST', headers: {'X-Event': 'choir'}\n  });\n}\nafterEach(() => { global.fetch = savedFetch; });\ntest('choir ballot transport', async () => {\n  global.fetch = jest.fn().mockResolvedValue({ok: true});\n  await submitBallot();\n  expect(fetch).toHaveBeenCalledWith('https://ballot.example/votes', {\n    method: 'POST'\n  });\n});\ntest('choir transport restored', () => {\n  expect(global.fetch).toBe(savedFetch);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What distinguishes a fulfilled `fetch` response with status 404 from a network failure?",
        "options": [
          "A 404 fulfills with a response; a network failure rejects that promise.",
          "A 404 rejects with a response; a network failure fulfills the promise.",
          "A 404 fulfills with parsed JSON; a network failure fulfills with null.",
          "A 404 rejects with parsed JSON; a network failure rejects with null data."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-mock-time-l2-s3-q11",
      "topicId": "jest-mock-time",
      "set": 3,
      "environment": "node",
      "code": "const {test, afterAll, expect} = require('@jest/globals');\nfunction auctionStamp(clock = Date.now) { return clock(); }\nfunction auctionLane() { return Math.random() < 0.5 ? 'east' : 'west'; }\nafterAll(() => jest.restoreAllMocks());\ntest('auction clock sources', () => {\n  jest.spyOn(Date, 'now').mockReturnValue(9000);\n  expect(auctionStamp(() => 1200)).toBe(1200);\n  expect(auctionStamp()).toBe(9000);\n  Date.now.mockRestore();\n  jest.spyOn(Math, 'random').mockReturnValue(0.2);\n  expect(auctionLane()).toBe('east');\n});\ntest('auction later lane assumption', () => {\n  expect(auctionLane()).toBe('west');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Why can supplying a clock function make a helper easier to test?",
        "options": [
          "It couples time reading to global state shared by unrelated helpers.",
          "It makes time reading depend on the duration of the test process.",
          "It moves time reading into the assertion matcher used by the caller.",
          "It makes the source of time an explicit dependency chosen by the caller."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, the clock checks and the effect of leaving `Math.random` mocked.",
        "keyPoints": [
          "The injected clock returns `1200` independently of `Date.now`.",
          "The default clock reads the mocked `Date.now` value `9000`.",
          "`Date.now.mockRestore()` restores the clock but not `Math.random`.",
          "The later test still selects the east lane and fails."
        ],
        "modelAnswer": "`auctionStamp` uses the supplied clock when one is passed, so the injected value is 1200. Its default clock reads the mocked `Date.now`, yielding 9000. The first test restores `Date.now` but leaves `Math.random` returning 0.2. The later test therefore receives the east lane instead of the expected west lane and fails. The cleanup in `afterAll` happens after that failure."
      }
    },
    {
      "id": "jest-supertest-l2-s3-q12",
      "topicId": "jest-supertest",
      "set": 3,
      "environment": "node",
      "code": "const {test} = require('@jest/globals');\nconst express = require('express');\nconst request = require('supertest');\nconst app = express();\napp.get('/roster', (req, res) => {\n  if (req.get('Authorization') !== 'Bearer stage') return res.sendStatus(401);\n  res.json({role: 'director'});\n});\ntest('theater authorized roster', async () => {\n  await request(app).get('/roster').set('Authorization', 'Bearer stage').expect(200);\n});\ntest('theater anonymous roster', async () => {\n  await request(app).get('/roster').expect(200);\n});\ntest('theater unfinished check', () => {\n  request(app).get('/roster').expect(200);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "What does `.send({name: \"Mira\"})` normally do in a Supertest request?",
        "options": [
          "It adds the supplied object as URL query parameters for the request.",
          "It registers the supplied object as the expected parsed response body.",
          "It serializes the supplied object as a JSON request body for transport.",
          "It attaches the supplied object as request headers for the route handler."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-database-l2-s3-q13",
      "topicId": "jest-database",
      "set": 3,
      "environment": "node",
      "code": "const {test, beforeEach, expect} = require('@jest/globals');\nconst orchardStore = [];\nconst OrchardModel = {find: jest.fn()};\nasync function loadHarvest() { return OrchardModel.find({ripe: true}); }\nbeforeEach(async () => {\n  const harvest = await Promise.resolve([{fruit: 'pear'}, {fruit: 'plum'}]);\n  orchardStore.splice(0, orchardStore.length, ...harvest);\n  OrchardModel.find.mockReset().mockResolvedValue(orchardStore.slice());\n});\ntest('orchard selected harvest', async () => {\n  expect(await loadHarvest()).toHaveLength(2);\n  orchardStore.pop();\n  expect(await loadHarvest()).toHaveLength(1);\n});\ntest('orchard seeded again', async () => {\n  expect(orchardStore).toHaveLength(2);\n  expect(await loadHarvest()).toEqual([{fruit: 'pear'}, {fruit: 'plum'}]);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is a limitation of replacing a repository with a fake in memory?",
        "options": [
          "It may miss constraints and query behavior of the production database.",
          "It requires database connection credentials to construct fixture records.",
          "It exercises storage index selection through the production query planner.",
          "It measures remote database latency as part of repository assertions."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-what-to-test-l2-s3-q14",
      "topicId": "jest-what-to-test",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\nfunction fare(zones) { return zones * 3; }\nfunction buyRide(zones, wallet) { return wallet.debit(fare(zones)); }\n// Unit: arithmetic in isolation. Integration: real helpers working together.\ntest('tram fare unit', () => { expect(fare(2)).toBe(6); });\ntest('tram purchase integration', () => {\n  const wallet = {balance: 10, debit(amount) { this.balance -= amount; return this.balance; }};\n  expect(buyRide(2, wallet)).toBe(5);\n});\n// This test replaces the subject too; it checks its own stub arrangement.\ntest('tram pretend purchase', () => {\n  const pretendBuy = jest.fn().mockReturnValue('paid');\n  const pretendWallet = {debit: jest.fn()};\n  expect(pretendBuy(2, pretendWallet)).toBe('paid');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "Which assertion best checks observable behavior of `buyRide`?",
        "options": [
          "Check the number of local variable declarations in the helper.",
          "Check the resulting wallet balance after purchasing a ride.",
          "Check the spelling of the helper’s internal parameter names.",
          "Check the formatting of the helper’s function source string."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-coverage-l2-s3-q15",
      "topicId": "jest-coverage",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\nfunction campsiteFee(group) { return group ? 8 : 10; }\n// In campsiteFee: return statement 1/1 covered; ternary branches 1/2 covered.\n// A configured coverageThreshold of 100% branches can fail the overall run\n// even with a passing Tests line. No threshold is configured by this file.\ntest('scout group rate', () => {\n  expect(campsiteFee(true)).toBe(8);\n});\ntest('scout repeated group rate', () => {\n  expect(campsiteFee(true)).toBe(10);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does function coverage measure?",
        "options": [
          "The proportion of conditional outcomes exercised during execution.",
          "The proportion of assertion matchers satisfied during execution.",
          "The proportion of instrumented functions invoked during a run.",
          "The proportion of source statements reached during execution."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-config-l2-s3-q16",
      "topicId": "jest-config",
      "set": 3,
      "environment": "node",
      "code": "const {test, beforeAll, afterAll, expect} = require('@jest/globals');\nfunction hotelCurrency() { return global.hotelSettings.currency; }\n// Models setupFilesAfterEnv: a setup module can register a beforeAll hook.\nbeforeAll(() => { global.hotelSettings = {currency: 'EUR'}; });\nafterAll(() => { delete global.hotelSettings; });\n// transform can compile TypeScript or JSX before execution; this file is plain JS.\ntest('hotel setup default', () => {\n  expect(hotelCurrency()).toBe('USD');\n});\ntest('hotel plain arithmetic', () => {\n  expect(3 * 4).toBe(12);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What is the purpose of Jest’s `testMatch` configuration?",
        "options": [
          "It selects assertion matchers that are available inside discovered tests.",
          "It selects setup hooks by matching their names against glob patterns.",
          "It selects mock factories that are available inside discovered tests.",
          "It selects test files by matching their paths against glob patterns."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `beforeAll` supplies the setting and what the `transform` comment means.",
        "keyPoints": [
          "`beforeAll` assigns `global.hotelSettings` before test bodies run.",
          "`hotelCurrency` returns `EUR`, so the `USD` expectation fails.",
          "The arithmetic test passes and `afterAll` removes the global.",
          "`transform` compiles source syntax; the comment configures nothing."
        ],
        "modelAnswer": "`beforeAll` creates `global.hotelSettings` before either test body runs. `hotelCurrency` therefore returns EUR, and the USD assertion fails. The arithmetic assertion passes, and `afterAll` removes the setting. The comment explains that `transform` can compile syntax such as TypeScript or JSX before execution; this plain JavaScript file does not need that compilation."
      }
    },
    {
      "id": "jest-snapshots-l2-s3-q17",
      "topicId": "jest-snapshots",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\nfunction exhibitPanel() {\n  return ['Gallery: Fossils', 'Period: Jurassic', 'Hall: North', 'Audio: Available'].join('\\n');\n}\ntest('dinosaur panel snapshot', () => {\n  expect(exhibitPanel()).toMatchInlineSnapshot(`\n\"Gallery: Fossils\nPeriod: Jurassic\n  Hall: North\nAudio: Available\"\n`);\n});\ntest('dinosaur panel focused check', () => {\n  expect(exhibitPanel()).toContain('Period: Jurassic');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does updating a snapshot with Jest’s update option do?",
        "options": [
          "It rewrites the implementation until it produces the stored output.",
          "It converts the stored output into independent semantic assertions.",
          "It records current output as an expected snapshot for later comparisons.",
          "It reviews the output for product correctness before saving the snapshot."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-ci-and-flaky-l2-s3-q18",
      "topicId": "jest-ci-and-flaky",
      "set": 3,
      "environment": "node",
      "code": "const {test, afterEach, expect} = require('@jest/globals');\nconst climbingRoster = [];\nlet ascentCounter = 0;\nfunction recordAscent() { return ++ascentCounter; }\nafterEach(() => { ascentCounter = 0; });\ntest('climbing roster preparation', () => {\n  climbingRoster.push('Nila');\n  expect(recordAscent()).toBe(1);\n});\ntest('climbing roster dependent reader', () => {\n  expect(climbingRoster).toContain('Nila');\n  expect(recordAscent()).toBe(1);\n});\ntest('climbing counter fresh expectation', () => {\n  expect(recordAscent()).toBe(2);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "What does `--runInBand` change in a Jest run?",
        "options": [
          "It runs test files serially within the current process.",
          "It shuffles test files according to a supplied random seed.",
          "It retries failed tests within their existing worker processes.",
          "It isolates test assertions in separate worker processes."
        ],
        "correct": 0
      }
    }
  ],
};
