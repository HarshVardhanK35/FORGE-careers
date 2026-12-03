// Jest, level 3 (production level): 3 sets of 15 questions (one Jest test file per question, run with Jest 30 on Node 22; the answer is the Tests line of the summary).
// Written with Codex, then checked: every file was run twice with Jest and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const JEST_LEVEL_3: QuestionBank = {
  skillId: "jest",
  level: 3,
  questions: [
    {
      "id": "jest-basics-l3-s1-q01",
      "topicId": "jest-basics",
      "set": 1,
      "environment": "node",
      "code": "const {test, it, expect} = require('@jest/globals');\nfunction reserveSeat(show, requested) {\n  if (requested > show.remaining) throw new RangeError('Sold out');\n  return {...show, remaining: show.remaining - requested};\n}\ntest('cinema rejects an oversized reservation', () => {\n  const screening = {remaining: 2};\n  const receipt = reserveSeat(screening, 3);\n  expect(() => receipt).toThrow('Sold out');\n});\nit('cinema preserves availability after rejection', () => {\n  const matinee = {remaining: 1};\n  expect(() => reserveSeat(matinee, 2)).toThrow(RangeError);\n  expect(matinee.remaining).toBe(1);\n});\ntest('cinema returns a reduced allocation', () => {\n  expect(reserveSeat({remaining: 4}, 2)).toEqual({remaining: 2});\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "A teammate prefers `it` for cinema scenarios. How does it relate to `test`?",
        "options": [
          "It registers a setup callback that runs before the scenario.",
          "It registers a scenario whose title supplies its expected value.",
          "It registers the same kind of test using a different name.",
          "It registers a suite that groups the scenario assertions together."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-matchers-l3-s1-q02",
      "topicId": "jest-matchers",
      "set": 1,
      "environment": "node",
      "code": "const {test, expect, beforeEach} = require('@jest/globals');\nfunction shipmentView(parcel) {\n  return {tracking: parcel.tracking, note: undefined, carrier: {code: 'OWL'}};\n}\nlet manifest;\nbeforeEach(() => {\n  manifest = shipmentView({tracking: 'PK-7'});\n});\ntest('shipping compact payload comparison', () => {\n  expect(manifest).toEqual({tracking: 'PK-7', carrier: {code: 'OWL'}});\n  expect(manifest).toStrictEqual({tracking: 'PK-7', carrier: {code: 'OWL'}});\n});\ntest('shipping routing projection', () => {\n  expect(manifest).toMatchObject({carrier: {code: 'OWL'}});\n});\ntest('shipping batch contract', () => {\n  expect([manifest]).toEqual([\n    expect.objectContaining({tracking: 'PK-7'})\n  ]);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "A separate shipment cache test needs to prove reference identity. What does `toBe` check for objects?",
        "options": [
          "It compares whether the received and expected values share a reference.",
          "It compares whether their enumerable properties have matching nested values.",
          "It compares whether their constructors describe the same object category.",
          "It compares whether their serialized forms contain matching property entries."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-structure-l3-s1-q03",
      "topicId": "jest-structure",
      "set": 1,
      "environment": "node",
      "code": "const {describe, test, expect} = require('@jest/globals');\nfunction badgeFee(member) {\n  return member ? 0 : 12;\n}\ndescribe('museum admission desk', () => {\n  test.only('member badge is complimentary', () => {\n    expect(badgeFee(true)).toBe(0);\n  });\n  test('visitor badge has the advertised fee', () => {\n    expect(badgeFee(false)).toBe(10);\n  });\n});\ndescribe('museum group booking', () => {\n  test('two visitor badges cost twenty', () => {\n    expect(badgeFee(false) * 2).toBe(20);\n  });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 skipped, 1 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "The admission team wants to prevent focused tests reaching CI. Which review safeguard addresses that risk?",
        "options": [
          "Configure retries so omitted admission cases receive another execution attempt.",
          "Enable coverage so omitted admission cases become executed test cases.",
          "Shuffle suite execution so focused admission cases lose their selection priority.",
          "Reject focused test declarations with a lint rule before merging code changes."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the two museum suites are collected and why this Tests line results.",
        "keyPoints": [
          "`test.only` focuses the member case across this test file.",
          "The member assertion checks that `badgeFee(true)` returns zero.",
          "The two unfocused cases are registered but skipped.",
          "The skipped visitor assertions would fail if executed."
        ],
        "modelAnswer": "Jest collects the cases in the two `describe` blocks. The `test.only` declaration selects the member case for execution. Its assertion passes because `badgeFee(true)` returns zero. The visitor cases are skipped, so their incorrect expectations do not fail this run."
      }
    },
    {
      "id": "jest-setup-teardown-l3-s1-q04",
      "topicId": "jest-setup-teardown",
      "set": 1,
      "environment": "node",
      "code": "const {describe, test, expect, beforeEach, afterEach} = require('@jest/globals');\nfunction openWorkspace(trail) {\n  trail.push('workspace');\n  return {role: 'reader'};\n}\nlet auditTrail;\nlet workspace;\nbeforeEach(() => {\n  auditTrail = [];\n  workspace = openWorkspace(auditTrail);\n});\nafterEach(() => { workspace = undefined; });\ndescribe('editor workspace', () => {\n  beforeEach(() => {\n    auditTrail.push('editor');\n    workspace.role = 'editor';\n  });\n  test('editor setup extends the base setup', () => {\n    expect(auditTrail).toEqual(['workspace', 'editor']);\n    expect(workspace.role).toBe('editor');\n  });\n});\ntest('reader workspace starts clean', () => {\n  expect(auditTrail).toEqual(['workspace']);\n  expect(workspace.role).toBe('reader');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "For reusable workspace fixtures with several roles, which design best keeps case inputs understandable?",
        "options": [
          "Use a shared mutable fixture so earlier cases prepare later role scenarios.",
          "Use a fixture factory with explicit overrides so cases describe their needs.",
          "Use the production tenant service so fixture roles follow deployed account settings.",
          "Use snapshots of fixture internals so role setup follows saved object layouts."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-async-l3-s1-q05",
      "topicId": "jest-async",
      "set": 1,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\nasync function refundVoucher(reference) {\n  if (reference === 'expired') return {status: 'declined'};\n  return {status: 'refunded'};\n}\ntest('expired voucher reports an error', async () => {\n  expect.assertions(1);\n  try {\n    await refundVoucher('expired');\n  } catch (failure) {\n    expect(failure.message).toBe('Voucher expired');\n  }\n});\ntest('valid voucher completes', async () => {\n  const refund = await refundVoucher('valid');\n  expect(refund.status).toBe('refunded');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A later refund case uses a Node-style callback API. What is the purpose of its Jest `done` parameter?",
        "options": [
          "It converts the callback return value into a promise for the test runner.",
          "It signals test completion, with an error argument reporting a test failure.",
          "It supplies a mock callback whose recorded arguments become test assertions.",
          "It schedules callback execution after the test runner finishes its setup hooks."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-errors-l3-s1-q06",
      "topicId": "jest-errors",
      "set": 1,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\nclass LockerFault extends Error {\n  constructor(code) {\n    super('Locker unavailable');\n    this.code = code;\n  }\n}\nasync function unlockLocker(checkAccess) {\n  if (!(await checkAccess())) throw new LockerFault('DENIED');\n  return 'unlocked';\n}\ntest('locker rejection has the domain error type', async () => {\n  const checkAccess = jest.fn().mockResolvedValue(false);\n  await expect(unlockLocker(checkAccess)).rejects.toThrow(LockerFault);\n  expect(checkAccess).toHaveBeenCalledTimes(1);\n});\ntest('locker rejection has a permission message', async () => {\n  await expect(unlockLocker(async () => false)).rejects.toThrow('Permission denied');\n});\ntest('locker permits an approved visitor', async () => {\n  await expect(unlockLocker(async () => true)).resolves.toBe('unlocked');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "An API maps locker failures to HTTP responses. Why expose a stable `code` alongside an error message?",
        "options": [
          "A stable code makes retried operations resume from the failed permission check.",
          "A stable code chooses the HTTP response status through built-in Error behavior.",
          "A stable code records the original stack trace when the error crosses JSON.",
          "A stable code provides a machine-readable category independent of message wording."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `unlockLocker` settles and how the three tests produce this summary.",
        "keyPoints": [
          "`unlockLocker` awaits the supplied access check.",
          "A false result rejects with `LockerFault` and message `Locker unavailable`.",
          "The error-class assertion passes; the different message assertion fails.",
          "A true result resolves to `unlocked`, so the final test passes."
        ],
        "modelAnswer": "`unlockLocker` awaits the access check before choosing a result. A false result throws `LockerFault`, which becomes a rejected promise with the message `Locker unavailable`. The first test matches the class and confirms one check, while the second expects a different message and fails. A true result resolves to `unlocked`, so the final test passes."
      }
    },
    {
      "id": "jest-mock-fn-l3-s1-q07",
      "topicId": "jest-mock-fn",
      "set": 1,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\nfunction dispatchBouquet(deliver, address) {\n  return deliver(address);\n}\nconst flowerCourier = jest.fn().mockReturnValue({tracking: 'ROSE-8'});\ntest('florist dispatch records one delivery', () => {\n  const slip = dispatchBouquet(flowerCourier, 'North lane');\n  expect(slip.tracking).toBe('ROSE-8');\n  expect(flowerCourier).toHaveBeenCalledTimes(1);\n});\ntest('florist second dispatch records one delivery', () => {\n  dispatchBouquet(flowerCourier, 'South lane');\n  expect(flowerCourier).toHaveBeenCalledTimes(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "For a different florist case, what would `flowerCourier.mockReset()` remove beyond `mockClear()`?",
        "options": [
          "It removes the configured implementation, including the canned delivery result.",
          "It removes the saved module exports that reference the delivery mock.",
          "It removes the production courier function wrapped by the delivery mock.",
          "It removes the test declarations that previously invoked the delivery mock."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-mock-modules-l3-s1-q08",
      "topicId": "jest-mock-modules",
      "set": 1,
      "environment": "node",
      "code": "const {test, expect, afterEach} = require('@jest/globals');\nconst path = require('node:path');\nfunction archiveCaption(storageKey) {\n  return 'Archive: ' + path.basename(storageKey);\n}\nafterEach(() => { jest.restoreAllMocks(); });\ntest('archive caption decorates the selected filename', () => {\n  const basenameSpy = jest.spyOn(path, 'basename').mockReturnValue('folio.pdf');\n  expect(archiveCaption('vault/folio.pdf')).toBe('Archive: folio.pdf');\n  expect(basenameSpy).toHaveBeenCalledWith('vault/folio.pdf');\n});\ntest('archive caption integrates with path parsing', () => {\n  expect(archiveCaption('vault/ledger.pdf')).toBe('Archive: ledger.pdf');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "The archive must support platform-specific paths. Which additional test best checks that requirement?",
        "options": [
          "Mock the path parser with more filenames to verify its configured return values.",
          "Snapshot the path spy call history to verify the recorded storage arguments.",
          "Exercise the real path parser on supported platforms to check filename behavior.",
          "Stub the caption function in a route test to check the response payload format."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-mock-fetch-l3-s1-q09",
      "topicId": "jest-mock-fetch",
      "set": 1,
      "environment": "node",
      "code": "const {test, expect, afterEach} = require('@jest/globals');\nasync function loadHarborRate() {\n  const sessionReply = await fetch('https://harbor.invalid/session');\n  const session = await sessionReply.json();\n  const rateReply = await fetch('https://harbor.invalid/rate', {\n    headers: {Authorization: session.token}\n  });\n  return rateReply.json();\n}\nafterEach(() => { jest.restoreAllMocks(); });\ntest('harbor rate includes the bearer credential', async () => {\n  const harborFetch = jest.spyOn(globalThis, 'fetch')\n    .mockResolvedValueOnce({json: async () => ({token: 'pier-9'})})\n    .mockResolvedValueOnce({json: async () => ({cents: 420})});\n  await expect(loadHarborRate()).resolves.toEqual({cents: 420});\n  expect(harborFetch).toHaveBeenNthCalledWith(2,\n    'https://harbor.invalid/rate',\n    {headers: {Authorization: 'Bearer pier-9'}});\n});\ntest('harbor rate returns a parsed amount', async () => {\n  jest.spyOn(globalThis, 'fetch')\n    .mockResolvedValueOnce({json: async () => ({token: 'dock-2'})})\n    .mockResolvedValueOnce({json: async () => ({cents: 680})});\n  expect((await loadHarborRate()).cents).toBe(680);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "For a separate harbor outage test, which mock setup represents a transport failure before an HTTP response exists?",
        "options": [
          "Resolve a response with status 503 and a JSON body describing the outage.",
          "Resolve a response with an empty body and a JSON method returning null.",
          "Resolve a response whose JSON method rejects while decoding its body text.",
          "Reject the fetch promise with a TypeError describing the failed connection."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the queued fetch replies and authorization check determine this summary.",
        "keyPoints": [
          "The first queued reply supplies the token; the second supplies the rate.",
          "`loadHarborRate` sends the raw token in `Authorization`.",
          "The first test fails because the expected `Bearer ` prefix is absent.",
          "`jest.restoreAllMocks()` restores `fetch` before the next test creates its spy."
        ],
        "modelAnswer": "The first queued fetch reply supplies a session token, and the second supplies the rate. In the first test, the returned amount matches, but `loadHarborRate` sends the raw token in `Authorization`. The call assertion expects the `Bearer ` prefix, so that test fails. After `jest.restoreAllMocks()` restores `fetch`, the second test installs fresh replies and passes its amount check."
      }
    },
    {
      "id": "jest-supertest-l3-s1-q10",
      "topicId": "jest-supertest",
      "set": 1,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\nconst express = require('express');\nconst request = require('supertest');\nfunction makePermitApp() {\n  const permitApp = express();\n  permitApp.use(express.json());\n  permitApp.post('/permits', (req, res) => {\n    if (req.get('Authorization') !== 'Bearer inspector') {\n      return res.status(401).json({error: 'unauthorized'});\n    }\n    if (!req.body.zone) return res.status(400).json({error: 'zone required'});\n    return res.status(201).json({zone: req.body.zone, approved: false});\n  });\n  return permitApp;\n}\ntest('permit desk requires credentials before validation', async () => {\n  const permitReply = await request(makePermitApp()).post('/permits').send({});\n  expect(permitReply.status).toBe(401);\n  expect(permitReply.body).toEqual({error: 'unauthorized'});\n});\ntest('permit desk rejects an empty authenticated request', async () => {\n  await request(makePermitApp()).post('/permits')\n    .set('Authorization', 'Bearer inspector').send({}).expect(400);\n});\ntest('permit desk creates an approved permit', async () => {\n  const createdPermit = await request(makePermitApp()).post('/permits')\n    .set('Authorization', 'Bearer inspector').send({zone: 'east'}).expect(201);\n  expect(createdPermit.body.approved).toBe(true);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "When the permit API gains a login cookie, what does `request.agent` add compared with separate `request` calls?",
        "options": [
          "It configures server authentication middleware using the supplied client identity.",
          "It preserves cookies across requests to model a continuing client session.",
          "It wraps route handlers in database transactions to isolate client mutations.",
          "It carries JSON payload fields into later requests as inherited body defaults."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-what-to-test-l3-s1-q11",
      "topicId": "jest-what-to-test",
      "set": 1,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\nconst express = require('express');\nconst request = require('supertest');\nfunction bakePrice(loaves) {\n  return loaves * 300;\n}\nfunction makeBakeryApp() {\n  const bakeryApp = express();\n  bakeryApp.get('/quote/:loaves', (req, res) => {\n    res.json({cents: bakePrice(Number(req.params.loaves)) + 50});\n  });\n  return bakeryApp;\n}\n// Unit: pricing rule in isolation. Integration: route plus pricing rule.\ntest('bakery unit quote includes the advertised total', () => {\n  const quoteCents = bakePrice(2);\n  expect(quoteCents).toBe(bakePrice(2));\n});\ntest('bakery integration quote charges six hundred cents', async () => {\n  const bakeryReply = await request(makeBakeryApp()).get('/quote/2');\n  expect(bakeryReply.body.cents).toBe(600);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "For a pricing boundary case, why pair a focused unit test with an HTTP integration test?",
        "options": [
          "The unit test isolates the pricing rule; the integration test checks request wiring.",
          "The unit test checks deployment wiring; the integration test verifies compiler output.",
          "The unit test documents route names; the integration test verifies database indexing.",
          "The unit test measures request latency; the integration test verifies calculation cost."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-coverage-l3-s1-q12",
      "topicId": "jest-coverage",
      "set": 1,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\nfunction renewalCharge(contract) {\n  let charge = contract.base;\n  if (contract.loyal) charge -= 500;\n  return charge;\n}\ntest('studio loyal renewal smoke check', () => {\n  const renewal = {base: 2000, loyal: true};\n  renewalCharge(renewal);\n});\ntest('studio standard renewal retains the base fee', () => {\n  const standardCharge = renewalCharge({base: 2000, loyal: false});\n  expect(standardCharge).toBe(1500);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A report shows full statement coverage for `renewalCharge`. Which interpretation is justified?",
        "options": [
          "Statement coverage establishes that expected business outcomes were checked during execution.",
          "Statement coverage establishes that combinations of contract fields received distinct assertions.",
          "Statement coverage records executed statements without establishing correctness of business outcomes.",
          "Statement coverage records successful assertions as a proportion of reachable business outcomes."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the renewal tests execute, what they check, and why the Tests line results.",
        "keyPoints": [
          "`renewalCharge` subtracts 500 for a loyal contract.",
          "The loyal smoke case executes the discount path without checking its result.",
          "The standard case returns 2000, which fails the expectation of 1500.",
          "Executing statements does not demonstrate that the tested behavior is correct."
        ],
        "modelAnswer": "The loyal case calls `renewalCharge` and executes the discount path, returning 1500. It contains no assertion, so this case passes even though it does not verify the discount. The standard case returns 2000 and fails its expectation of 1500. The function statements are exercised, but that execution does not establish correct business behavior."
      }
    },
    {
      "id": "jest-timers-l3-s1-q13",
      "topicId": "jest-timers",
      "set": 1,
      "environment": "node",
      "code": "const {test, expect, beforeEach, afterEach} = require('@jest/globals');\nfunction startColdRoomProbe(record) {\n  const probeTimer = setInterval(() => record('sample'), 1000);\n  return () => clearInterval(probeTimer);\n}\nbeforeEach(() => { jest.useFakeTimers(); });\nafterEach(() => { jest.clearAllTimers(); jest.useRealTimers(); });\ntest('cold room samples until the probe stops', () => {\n  const recordSample = jest.fn();\n  const stopProbe = startColdRoomProbe(recordSample);\n  jest.advanceTimersByTime(3500);\n  stopProbe();\n  jest.advanceTimersByTime(2000);\n  expect(recordSample).toHaveBeenCalledTimes(3);\n  expect(recordSample).toHaveBeenLastCalledWith('sample');\n});\ntest('cold room cancellation before the first sample', () => {\n  const unusedRecorder = jest.fn();\n  const cancelProbe = startColdRoomProbe(unusedRecorder);\n  jest.advanceTimersByTime(999);\n  cancelProbe();\n  jest.advanceTimersByTime(1);\n  expect(unusedRecorder).not.toHaveBeenCalled();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "For a unit test of cold room cancellation, why prefer a fake clock to waiting several wall-clock seconds?",
        "options": [
          "It advances simulated time deterministically while keeping the test fast.",
          "It measures production timer latency while retaining the actual sampling callbacks.",
          "It checks the host scheduler under load while keeping sampling intervals precise.",
          "It validates operating system clock settings while reducing callback scheduling cost."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-database-l3-s1-q14",
      "topicId": "jest-database",
      "set": 1,
      "environment": "node",
      "code": "const {test, expect, beforeEach, afterEach} = require('@jest/globals');\nconst repairStore = {\n  rows: [],\n  async seed() { this.rows.push({job: 'hinge', closed: false}); },\n  async add(job) { this.rows.push({job, closed: true}); },\n  async clean() { this.rows = this.rows.filter(row => !row.closed); },\n  async count() { return this.rows.length; }\n};\nbeforeEach(async () => {\n  await repairStore.seed();\n});\nafterEach(async () => {\n  await repairStore.clean();\n});\ntest('repair bench stores a completed job', async () => {\n  await repairStore.add('latch');\n  expect(await repairStore.count()).toBe(2);\n});\ntest('repair bench starts with one seeded job', async () => {\n  expect(await repairStore.count()).toBe(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "The repair service later uses a SQL repository. What can this in-memory fake establish about that service?",
        "options": [
          "It checks query plan performance by measuring access to the stored JavaScript rows.",
          "It checks migration compatibility by exercising the row shapes held in memory.",
          "It checks transaction isolation by ordering the asynchronous repository method invocations.",
          "It checks service decisions against the fake contract without proving SQL constraints."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-snapshots-l3-s1-q15",
      "topicId": "jest-snapshots",
      "set": 1,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\nfunction validatePressEdition(edition) {\n  if (!edition.slug) throw new Error('Edition slug required');\n  return {slug: edition.slug, state: 'draft'};\n}\ntest('press rejection message stays recognizable', () => {\n  expect(() => validatePressEdition({})).toThrowErrorMatchingInlineSnapshot(\n    '\"Edition slug required\"'\n  );\n});\ntest('press draft matches the editor preview', () => {\n  const editionClock = jest.fn().mockReturnValue('09:00');\n  const previewText = () => {\n    const edition = validatePressEdition({slug: 'evening'});\n    return edition.slug + ' / ' + edition.state + ' / ' + editionClock();\n  };\n  expect(previewText()).toMatchInlineSnapshot('\"evening / published / 09:00\"');\n  expect(editionClock).toHaveBeenCalledTimes(1);\n});\ntest('press accepts an explicit edition slug', () => {\n  expect(validatePressEdition({slug: 'morning'})).toMatchObject({state: 'draft'});\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "During review, an intended press copy change alters a saved snapshot. What is a sound update process?",
        "options": [
          "Regenerate snapshots when tests fail so current output becomes the approved baseline.",
          "Remove changed snapshots from version control so local runs establish suitable baselines.",
          "Inspect the diff against intended behavior, then commit the reviewed snapshot update.",
          "Replace changed snapshots with existence checks so copy revisions require fewer reviews."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the press snapshots compare and why the three tests produce this summary.",
        "keyPoints": [
          "The error snapshot matches the message thrown for a missing `slug`.",
          "`validatePressEdition` returns `state` set to `draft` for a valid edition.",
          "The preview differs from its snapshot at `published`, so that test fails.",
          "The failing snapshot prevents the later `editionClock` call-count assertion from running."
        ],
        "modelAnswer": "The first test throws for a missing `slug`, and its message matches the inline error snapshot. The preview test builds `evening / draft / 09:00` using the fixed clock result. Its snapshot expects `published`, so the comparison fails before the `editionClock` call-count assertion runs. The final test checks the returned `state` directly and passes."
      }
    },
    {
      "id": "jest-basics-l3-s2-q01",
      "topicId": "jest-basics",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst kiosk = { enabled: false, printer: jest.fn() };\nfunction issuePass() {\n  if (!kiosk.enabled) return null;\n  kiosk.printer('visitor');\n  return { printed: true };\n}\ntest('visitor receives a printed pass', () => {\n  const pass = issuePass();\n  if (!pass) return;\n  expect(pass.printed).toBe(true);\n});\ntest('disabled kiosk keeps the printer idle', () => {\n  issuePass();\n  expect(kiosk.printer).not.toHaveBeenCalled();\n});\ntest('disabled kiosk reports a reason', () => {\n  expect(issuePass()).toEqual({ reason: 'disabled' });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "A separate kiosk test must execute two assertions along a required path. Which assertion guard best expresses that requirement?",
        "options": [
          "Use `expect.hasAssertions()` to require the two checks to compare equal values.",
          "Use `expect.assertions(2)` to require exactly two assertion calls in that test.",
          "Use `expect.any(Number)` to require the test to execute two numeric checks.",
          "Use `expect.extend()` to require two built-in matchers during that test."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-matchers-l3-s2-q02",
      "topicId": "jest-matchers",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction libraryReceipt() {\n  return { loan: { book: 'Atlas', days: 14 }, debugToken: 'secret' };\n}\ntest('public loan receipt has the expected fields', () => {\n  expect(libraryReceipt()).toMatchObject({\n    loan: { book: 'Atlas' }\n  });\n});\ntest('receipt supports the required loan duration', () => {\n  expect(libraryReceipt()).toEqual(expect.objectContaining({\n    loan: expect.objectContaining({ days: 14 })\n  }));\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "The public receipt contract forbids a debug credential. Which additional review change checks that security requirement directly?",
        "options": [
          "Compare `loan.book` with `toBe` so receipt credentials receive an identity check.",
          "Match `loan.days` with `expect.any(Number)` so debug credentials receive a type check.",
          "Snapshot `loan` with `toMatchSnapshot` so receipt credentials receive a baseline check.",
          "Check the receipt with `not.toHaveProperty('debugToken')` to reject that field."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-structure-l3-s2-q03",
      "topicId": "jest-structure",
      "set": 2,
      "environment": "node",
      "code": "const { describe, test, expect, beforeEach } = require('@jest/globals');\nconst parcelRates = { base: 4, remote: 7 };\nlet parcelQuote;\ndescribe('parcel desk', () => {\n  beforeEach(() => {\n    parcelQuote = { ...parcelRates };\n  });\n  describe('remote surcharge', () => {\n    beforeEach(() => { parcelQuote.remote += 1; });\n    test.each`\n      weight | expected\n      ${1}   | ${12}\n      ${2}   | ${16}\n      ${3}   | ${19}\n    `('quotes $weight kilograms', ({ weight, expected }) => {\n      expect(parcelQuote.base * weight + parcelQuote.remote).toBe(expected);\n    });\n  });\n  test('local quote starts from the base rate', () => {\n    expect(parcelQuote.remote).toBe(7);\n  });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 3 passed, 4 total"
        ]
      },
      "partB": {
        "ask": "The parcel team needs boundary examples for one pricing rule. Which organization makes those examples easiest to extend?",
        "options": [
          "Keep inputs and expected prices in a table so new boundaries become focused cases.",
          "Combine boundary checks in one callback so later inputs depend on earlier assertions.",
          "Split boundaries across ordered files so earlier files prepare later pricing scenarios.",
          "Store expected prices inside the calculator so test cases read the computed answers."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the parcel suites run and why the Tests line has that result.",
        "keyPoints": [
          "The outer `beforeEach` creates a fresh `parcelQuote` for each test.",
          "The nested `beforeEach` makes `parcelQuote.remote` equal to 8 for the table.",
          "The table calculates 12, 16 and 20; the third expectation is 19.",
          "The local test uses the outer hook and expects 7."
        ],
        "modelAnswer": "The outer `beforeEach` copies `parcelRates` before each test. For the three nested cases, the inner `beforeEach` then raises `parcelQuote.remote` to 8. Their calculated prices are 12, 16 and 20, so the third case fails against 19. The local test has no inner hook and passes with a surcharge of 7, leaving three passes and one failure."
      }
    },
    {
      "id": "jest-setup-teardown-l3-s2-q04",
      "topicId": "jest-setup-teardown",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect, afterEach } = require('@jest/globals');\nconst salonDefaults = { currency: 'INR' };\nconst salonSettings = { ...salonDefaults };\nfunction salonTotal(rupees) {\n  return salonSettings.halfPrice ? rupees / 2 : rupees;\n}\nafterEach(() => {\n  Object.assign(salonSettings, salonDefaults);\n});\ntest('promotion charges half the listed price', () => {\n  salonSettings.halfPrice = true;\n  expect(salonTotal(80)).toBe(40);\n});\ntest('regular booking charges the listed price', () => {\n  expect(salonTotal(80)).toBe(80);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A future salon fixture opens an asynchronous temporary resource. Which lifecycle design ensures the test uses a ready fixture?",
        "options": [
          "Start acquisition inside `beforeEach` and publish the handle before its promise settles.",
          "Start acquisition inside `afterEach` and retain the handle for the following test callback.",
          "Await acquisition inside `beforeEach` and await asynchronous resource disposal inside `afterEach`.",
          "Return the resource factory from `beforeEach` and let matchers invoke its initialization."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-async-l3-s2-q05",
      "topicId": "jest-async",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect, beforeEach } = require('@jest/globals');\nconst reserveSeat = jest.fn();\nasync function confirmFerry() {\n  try {\n    return await reserveSeat();\n  } catch (cause) {\n    throw new Error('ferry unavailable', { cause });\n  }\n}\nbeforeEach(() => reserveSeat.mockReset());\ntest('booking exposes a useful public error', async () => {\n  reserveSeat.mockRejectedValue(new Error('quota'));\n  await expect(confirmFerry()).rejects.toThrow('ferry unavailable');\n});\ntest('booking exposes the provider wording', async () => {\n  reserveSeat.mockRejectedValue(new Error('quota'));\n  await expect(confirmFerry()).rejects.toThrow('quota');\n});\ntest('booking returns a reserved seat', async () => {\n  reserveSeat.mockResolvedValue('deck-4');\n  await expect(confirmFerry()).resolves.toBe('deck-4');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "A parallel ferry operation returns several promises. Which statement correctly describes collecting them with `Promise.all`?",
        "options": [
          "Its result lists fulfilled values by completion time rather than by input position.",
          "Its result cancels pending operations when a rejected input settles the combined promise.",
          "Its result preserves input order, and a rejected input can reject the combined promise.",
          "Its result converts rejected inputs into fulfilled error values in the returned array."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-errors-l3-s2-q06",
      "topicId": "jest-errors",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nasync function publishBulletin(title) {\n  if (!title.trim()) {\n    const failure = new TypeError('headline required');\n    failure.code = 'EMPTY_HEADLINE';\n    throw failure;\n  }\n  return { title: title.trim() };\n}\ntest('blank headline uses the domain wording', async () => {\n  await expect(publishBulletin(' ')).rejects.toThrow('missing headline');\n});\ntest('a valid headline publishes cleanly', async () => {\n  await expect(publishBulletin(' Town fair ')).resolves.toEqual({ title: 'Town fair' });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Clients branch on the bulletin error code while editors may revise wording. Which change improves the long-term error contract test?",
        "options": [
          "Assert `code` with `rejects.toMatchObject` because the stable code represents the client contract.",
          "Assert the error stack text because source locations describe the client-facing contract.",
          "Assert the serialized error because JSON serialization preserves standard error fields.",
          "Assert the rejected object identity because fresh errors share the same domain identity."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `publishBulletin` settles for the two inputs and why the tests get this result.",
        "keyPoints": [
          "A blank trimmed title makes `publishBulletin` reject with a `TypeError`.",
          "The actual message is `headline required`, unlike `missing headline`.",
          "The valid input resolves to a trimmed title object."
        ],
        "modelAnswer": "The blank input trims to an empty string, so `publishBulletin` throws inside the async function and returns a rejected promise. The first test awaits that rejection but expects wording that is absent from the actual error, so it fails. The valid input resolves with the title `Town fair`, matching the second assertion. The summary therefore contains one failed test and one passed test."
      }
    },
    {
      "id": "jest-mock-fn-l3-s2-q07",
      "topicId": "jest-mock-fn",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nconst sendReminder = jest.fn().mockImplementation(address => ({ queued: address }));\nfunction remindMember(address) {\n  return sendReminder(address);\n}\ntest('gym reminder is queued for the first member', () => {\n  expect(remindMember('ava@gym.test')).toEqual({ queued: 'ava@gym.test' });\n  expect(sendReminder.mock.calls).toHaveLength(1);\n});\ntest('gym reminder is queued for the second member', () => {\n  expect(remindMember('bo@gym.test')).toEqual({ queued: 'bo@gym.test' });\n  expect(sendReminder.mock.calls).toHaveLength(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Beyond checking gym reminder call counts, what additional boundary check would catch a wrong delivery destination?",
        "options": [
          "Check `toBeDefined` against the mock function created before the reminder scenario.",
          "Check `typeof` against the wrapper function invoked during the reminder scenario.",
          "Check `toBeInstanceOf(Function)` against the notifier used by the reminder scenario.",
          "Check `toHaveBeenCalledWith` against the delivery address the reminder needs."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-mock-modules-l3-s2-q08",
      "topicId": "jest-mock-modules",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\njest.mock('node:path', () => {\n  const originalPath = jest.requireActual('node:path');\n  return { ...originalPath, resolve: jest.fn(() => '/vault/fixed.pdf') };\n});\nconst archivePath = require('node:path');\nfunction archiveEntry(name) {\n  return {\n    location: archivePath.resolve('vault', name),\n    label: archivePath.basename(name)\n  };\n}\ntest('archive keeps the supplied display label', () => {\n  expect(archiveEntry('report.pdf')).toEqual({\n    location: '/vault/fixed.pdf', label: 'report.pdf'\n  });\n});\ntest('another archive name receives a distinct location', () => {\n  expect(archiveEntry('map.pdf').location).toContain('map.pdf');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "The archive must prove its paths obey the deployment platform conventions. Which approach best meets that need?",
        "options": [
          "Replace the path module exports with fixed constants and compare the resulting archive object.",
          "Use the real path module in an integration test and assert the platform path properties.",
          "Keep the partial path mock and increase the number of mocked filenames in the table.",
          "Snapshot the mocked resolver call count and use that snapshot as the platform contract."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-mock-fetch-l3-s2-q09",
      "topicId": "jest-mock-fetch",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect, afterEach } = require('@jest/globals');\nconst originalFetch = global.fetch;\nafterEach(() => { global.fetch = originalFetch; });\nasync function loadTrailBadge() {\n  const badgeResponse = await fetch('https://trail.invalid/badge');\n  const badge = await badgeResponse.json();\n  const levelResponse = await fetch('https://trail.invalid/level/' + badge.levelId);\n  return { badge: badge.name, level: (await levelResponse.json()).label };\n}\ntest('trail badge includes its level label', async () => {\n  global.fetch = jest.fn()\n    .mockResolvedValueOnce({ json: async () => ({ label: 'Summit' }) })\n    .mockResolvedValueOnce({ json: async () => ({ name: 'Pine', levelId: 7 }) });\n  await expect(loadTrailBadge()).resolves.toEqual({ badge: 'Pine', level: 'Summit' });\n});\ntest('trail badge asks for the linked level', async () => {\n  global.fetch = jest.fn()\n    .mockResolvedValueOnce({ json: async () => ({ name: 'Pine', levelId: 7 }) })\n    .mockResolvedValueOnce({ json: async () => ({ label: 'Summit' }) });\n  await loadTrailBadge();\n  expect(global.fetch).toHaveBeenNthCalledWith(2, 'https://trail.invalid/level/7');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A production trail endpoint may return HTTP 503 with a JSON body. Which extra client behavior should a regression test require?",
        "options": [
          "Read `response.ok` before accepting the body because HTTP failure can fulfill `fetch`.",
          "Treat a fulfilled `fetch` promise as success because HTTP failure rejects that promise.",
          "Treat a successful `json()` call as success because JSON parsing validates HTTP status.",
          "Read the JSON payload size before accepting the body because size identifies HTTP failure."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the two `fetch` mock sequences affect the trail tests and how cleanup works.",
        "keyPoints": [
          "The first sequence supplies the level payload before the badge payload.",
          "The first result has undefined `badge` and `level` properties.",
          "The second sequence supplies `levelId` 7 and verifies the second URL.",
          "`afterEach` restores `global.fetch` after either outcome."
        ],
        "modelAnswer": "The first test gives `loadTrailBadge` a level payload where it expects badge details. It then gives the function a badge payload where it expects a level label, producing undefined values for the returned fields and failing the assertion. The second test supplies the payloads in the expected order and verifies the URL ending in 7, so it passes. After either test, `afterEach` restores `global.fetch` to its saved value."
      }
    },
    {
      "id": "jest-supertest-l3-s2-q10",
      "topicId": "jest-supertest",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect, beforeEach } = require('@jest/globals');\nconst express = require('express');\nconst request = require('supertest');\nconst scheduleRepair = jest.fn();\nconst repairApp = express();\nrepairApp.use(express.json());\nrepairApp.post('/repairs', (req, res) => {\n  if (!req.body.serial) return res.status(400).json({ error: 'serial required' });\n  scheduleRepair(req.body.serial);\n  return res.status(201).json({ accepted: true });\n});\nbeforeEach(() => scheduleRepair.mockClear());\ntest('invalid repair request has no side effect', async () => {\n  const reply = await request(repairApp).post('/repairs').send({});\n  expect(reply.status).toBe(400);\n  expect(reply.body).toEqual({ error: 'serial required' });\n  expect(scheduleRepair).not.toHaveBeenCalled();\n});\ntest('valid repair request is accepted without content', async () => {\n  await request(repairApp).post('/repairs').send({ serial: 'R-8' }).expect(204);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does the repair endpoint test leave unverified when `scheduleRepair` remains a mock?",
        "options": [
          "Whether Express parses request JSON before executing the registered repair route handler.",
          "Whether the invalid repair request receives a JSON response from the route handler.",
          "Whether the real scheduling adapter persists accepted repair requests in its backing store.",
          "Whether the successful repair response uses the status chosen by the route handler."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-what-to-test-l3-s2-q11",
      "topicId": "jest-what-to-test",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction settleBakeryOrder(order, capture) {\n  const charged = order.loaves * 30;\n  capture(charged);\n  return { charged };\n}\ntest('bakery charges for three loaves', () => {\n  const capturePayment = jest.fn();\n  const checkout = jest.fn().mockReturnValue({ charged: 90 });\n  expect(checkout({ loaves: 3 }, capturePayment)).toEqual({ charged: 90 });\n});\ntest('bakery charges the discounted pair price', () => {\n  const capturePayment = jest.fn();\n  settleBakeryOrder({ loaves: 2 }, capturePayment);\n  expect(capturePayment).toHaveBeenCalledWith(50);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "The bakery also needs confidence that payment retries cannot double-charge a customer. Which test boundary best addresses that need?",
        "options": [
          "Exercise a mocked retry coordinator with a fixed successful payment return value.",
          "Exercise the real retry coordinator with an idempotency-aware fake payment gateway.",
          "Exercise the price calculator with several extra loaf quantities in a parameter table.",
          "Exercise the response serializer with snapshots of successful bakery checkout totals."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-coverage-l3-s2-q12",
      "topicId": "jest-coverage",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\nfunction airportFee(zone, audit) {\n  if (zone === 'priority') {\n    audit('priority');\n    return 99;\n  }\n  audit('standard');\n  return 10;\n}\ntest('priority fee follows the published tariff of 25', () => {\n  airportFee('priority', jest.fn());\n});\ntest('standard fee is ten', () => {\n  expect(airportFee('standard', jest.fn())).toBe(10);\n});\ntest('priority fee records the premium audit category', () => {\n  const recordFeeAudit = jest.fn();\n  airportFee('priority', recordFeeAudit);\n  expect(recordFeeAudit).toHaveBeenCalledWith('premium');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "A coverage report shows the airport fee code is executed. What distinct assurance can mutation testing add?",
        "options": [
          "It measures execution duration to identify tariff branches that need faster assertions.",
          "It records function invocation counts to identify tariff scenarios that need more calls.",
          "It records source formatting differences to identify tariff changes that need review.",
          "It deliberately changes program behavior to check whether the tests detect those introduced faults."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why executing both branches of `airportFee` does not make this suite fully reliable.",
        "keyPoints": [
          "The first test executes the priority branch without checking its return value.",
          "The standard branch returns 10 and its assertion passes.",
          "The final test expects `premium` but the audit argument is `priority`.",
          "Executing code does not establish that its results satisfy a contract."
        ],
        "modelAnswer": "The first test calls the priority branch, but it has no assertion to catch the returned fee of 99 instead of the advertised 25. The second test executes the standard branch and successfully checks 10. The third test fails because the audit receives `priority` instead of the expected `premium`. Thus two tests pass and one fails, even though the suite executes both branches and leaves a price defect unchecked."
      }
    },
    {
      "id": "jest-mock-time-l3-s2-q13",
      "topicId": "jest-mock-time",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect, beforeEach, afterEach } = require('@jest/globals');\nconst auctionOrigin = new Date('2030-06-01T12:00:00Z');\nfunction auctionOpen() {\n  return Date.now() < auctionOrigin.getTime() + 60000;\n}\nbeforeEach(() => {\n  jest.useFakeTimers();\n  jest.setSystemTime(auctionOrigin);\n});\nafterEach(() => jest.useRealTimers());\ntest('auction closes after a minute', () => {\n  expect(auctionOpen()).toBe(true);\n  jest.setSystemTime(new Date('2030-06-01T12:01:00Z'));\n  expect(auctionOpen()).toBe(false);\n});\ntest('closing also runs the bidder notification', () => {\n  const notifyBidder = jest.fn();\n  setTimeout(notifyBidder, 60000);\n  jest.setSystemTime(new Date('2030-06-01T12:01:00Z'));\n  expect(notifyBidder).toHaveBeenCalledTimes(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Reviewing the auction coverage, what remaining business-rule gap should the team address?",
        "options": [
          "It lacks a real current-date comparison to replace the fixed auction starting instant.",
          "It lacks a shared fake clock across files to preserve elapsed time between auction suites.",
          "It lacks an assertion one millisecond before the closing boundary to catch early closure.",
          "It lacks a wall-clock pause after the auction closes to confirm the deadline is realistic."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-config-l3-s2-q14",
      "topicId": "jest-config",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect } = require('@jest/globals');\n// A production build may strip types; this fixture is plain CommonJS JavaScript.\n/** @param {{ retries: number, delay: number }} policy */\nfunction webhookBudget(policy) {\n  return policy.retries * policy.delay;\n}\ntest.each([\n  [{ retries: 2, delay: 50 }, 100],\n  [{ retries: 0, delay: 50 }, 0],\n  [{ retries: 3, delay: 25 }, 75]\n])('webhook budget for %j', (policy, expected) => {\n  expect(webhookBudget(policy)).toBe(expected);\n});\ntest('webhook accepts a serialized retry count', () => {\n  expect(webhookBudget({ retries: '2', delay: 50 })).toBe('100');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 3 passed, 4 total"
        ]
      },
      "partB": {
        "ask": "The webhook source is moving to TypeScript. Which setup supports testing it while also checking type errors in CI?",
        "options": [
          "Configure a TypeScript source transform and run a separate compiler type-check command in CI.",
          "Configure source coverage collection and treat covered TypeScript lines as fully type-checked code.",
          "Configure a Node test environment and treat successful execution as compiler type validation.",
          "Configure filename matching for TypeScript and treat discovered tests as valid compiler validation."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-ci-and-flaky-l3-s2-q15",
      "topicId": "jest-ci-and-flaky",
      "set": 2,
      "environment": "node",
      "code": "const { test, expect, beforeEach } = require('@jest/globals');\nlet lockerSequence = 0;\nconst persistLocker = jest.fn();\nasync function assignLocker(label) {\n  const allocation = { id: ++lockerSequence, label };\n  await persistLocker(allocation);\n  return allocation;\n}\nbeforeEach(() => {\n  persistLocker.mockReset().mockResolvedValue(undefined);\n});\ntest('first swimmer gets the first locker', async () => {\n  await expect(assignLocker('Nia')).resolves.toEqual({ id: 1, label: 'Nia' });\n});\ntest('another isolated booking starts at the first locker', async () => {\n  await expect(assignLocker('Omar')).resolves.toEqual({ id: 1, label: 'Omar' });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "After improving fixture isolation, the locker team wants parallel CI workers. Which resource strategy prevents cross-worker collisions?",
        "options": [
          "Give workers the same temporary resource names and clean them before starting the next test.",
          "Give workers distinct temporary resource namespaces and remove those resources after use.",
          "Give workers matching delays before writing resources and compare their completion times.",
          "Give workers one shared resource directory and retry tests when their writes conflict."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `lockerSequence` and `persistLocker` change across the tests and why isolated runs could mislead the team.",
        "keyPoints": [
          "The module initializes `lockerSequence` to 0 once for the test file.",
          "`beforeEach` resets `persistLocker`, but not `lockerSequence`.",
          "The awaited assignments produce IDs 1 and 2, so the second expectation fails.",
          "Running the second test alone starts with ID 1 and hides its dependency."
        ],
        "modelAnswer": "The test file initializes `lockerSequence` to 0 before registering the tests. The `beforeEach` hook resets the persistence mock and makes it resolve, but leaves the counter unchanged. The first awaited call returns ID 1 and passes; the second returns ID 2 and fails its expectation of 1. Running the second test alone would start from 0 again and pass, hiding the state dependency."
      }
    },
    {
      "id": "jest-basics-l3-s3-q01",
      "topicId": "jest-basics",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\nfunction admitParcel(parcel) {\n  return {accepted: true, reference: parcel.reference};\n}\ntest('rejects a parcel without a reference', () => {\n  const decision = admitParcel({reference: ''});\n  if (decision.accepted) return;\n  expect(decision.accepted).toBe(false);\n});\ntest('retains the courier reference', () => {\n  expect(admitParcel({reference: 'PX-24'})).toEqual({\n    accepted: true, reference: 'PX-24'\n  });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A separate requirement says whitespace-only references must be rejected. Which production fix addresses that validation gap in `admitParcel`?",
        "options": [
          "Check the string length before copying the reference into the decision object.",
          "Coerce the reference to a Boolean before deciding whether to accept the parcel.",
          "Trim the reference before checking whether it contains a nonempty value.",
          "Compare the reference with an empty string before copying it into the decision."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-matchers-l3-s3-q02",
      "topicId": "jest-matchers",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\nfunction issueGalleryPass(section, serial) {\n  return section + '-' + String(serial).padStart(3, '0');\n}\ntest('formats the painting wing pass', () => {\n  const paintingPass = issueGalleryPass('ART', 7);\n  expect(paintingPass).toHaveLength(7);\n  expect(paintingPass).toMatch(/ART-/);\n});\ntest('formats the sculpture wing pass', () => {\n  const sculpturePass = issueGalleryPass('ART', 'x!?');\n  expect(sculpturePass).toHaveLength(7);\n  expect(sculpturePass).toMatch(/ART-/);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "The gallery requires a three-digit serial. What review finding best describes the missing requirement coverage?",
        "options": [
          "The checks omit a digits requirement, so malformed serials can escape this validation.",
          "The checks omit an object comparison, so string values need reference-based validation.",
          "The checks omit string conversion, so numeric serials need conversion inside the test.",
          "The checks omit a snapshot baseline, so formatting requirements need approval before validation."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-structure-l3-s3-q03",
      "topicId": "jest-structure",
      "set": 3,
      "environment": "node",
      "code": "const {describe, test, expect, beforeEach} = require('@jest/globals');\nfunction reserveKayak(desk, seats) {\n  if (desk.remaining < seats) return false;\n  desk.remaining -= seats;\n  return true;\n}\ndescribe('harbor rental desk', () => {\n  let harborDesk;\n  beforeEach(() => { harborDesk = {remaining: 4}; });\n  test('reserves a pair', () => {\n    expect(reserveKayak(harborDesk, 2)).toBe(true);\n    expect(harborDesk.remaining).toBe(2);\n  });\n  describe('last-seat board', () => {\n    beforeEach(() => { harborDesk.remaining = 1; });\n    test('declines a pair', () => {\n      expect(reserveKayak(harborDesk, 2)).toBe(false);\n    });\n    test('accepts a solo visitor', () => {\n      expect(reserveKayak(harborDesk, 1)).toBe(true);\n      expect(harborDesk.remaining).toBe(0);\n    });\n  });\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 3 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "The rental app will persist reservations through a repository adapter. Which addition best tests whether the service and adapter agree on stored records?",
        "options": [
          "Mock the service response in an adapter test, checking the agreed reservation fields.",
          "Snapshot the in-memory desk in a service test, checking the agreed reservation fields.",
          "Spy on the reservation helper in a service test, checking the agreed reservation fields.",
          "Run the service with its real repository adapter in an integration test, checking stored records."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step in your own words how the rental tests and nested hooks produce the Tests line.",
        "keyPoints": [
          "`beforeEach` in the outer suite creates a fresh `harborDesk` for three tests.",
          "The inner `beforeEach` sets `remaining` to one after the outer hook.",
          "`reserveKayak` declines two seats but accepts one in the nested suite.",
          "The three tests pass independently of state mutations in earlier tests."
        ],
        "modelAnswer": "The outer `beforeEach` creates a new `harborDesk` before each test. The outer test reserves two seats and leaves two. For the nested tests, the inner `beforeEach` then reduces `remaining` to one. A pair is declined and a solo visitor is accepted, so all three tests pass."
      }
    },
    {
      "id": "jest-setup-teardown-l3-s3-q04",
      "topicId": "jest-setup-teardown",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect, beforeEach} = require('@jest/globals');\nlet bakeryTray = [];\nfunction boxPastry(flavor) {\n  bakeryTray.push({flavor, boxed: true});\n}\nbeforeEach(() => { bakeryTray = []; });\ntest('boxes an almond pastry', () => {\n  boxPastry('almond');\n  expect(bakeryTray).toHaveLength(1);\n});\ntest('adds cocoa to the previous order', () => {\n  boxPastry('cocoa');\n  expect(bakeryTray).toHaveLength(2);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "Which test arrangement would check a two-pastry bakery order without depending on state passed between tests?",
        "options": [
          "Move order construction into `afterAll`, then assert the combined tray from a test.",
          "Box almond and cocoa within one test, then assert the completed two-pastry bakery order.",
          "Keep the two tests and rename them to indicate their intended execution order.",
          "Use two nested suites and assert the combined tray from the later suite."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-async-l3-s3-q05",
      "topicId": "jest-async",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect, jest: jestApi, beforeEach} = require('@jest/globals');\nconst readLocker = jestApi.fn();\nasync function collectLocker(code) {\n  const lockerRecord = await readLocker(code);\n  if (!lockerRecord.ready) throw new Error('locker pending');\n  return lockerRecord.shelf;\n}\nbeforeEach(() => { readLocker.mockReset(); });\ntest('a delayed locker is rejected', async () => {\n  readLocker.mockResolvedValue({ready: false});\n  await expect(collectLocker('LK-6')).rejects.toThrow('locker pending');\n  expect(readLocker).toHaveBeenCalledWith('LK-6');\n});\ntest('a prepared locker yields its shelf', async () => {\n  readLocker.mockResolvedValue({ready: true, shelf: 'B4'});\n  await expect(collectLocker('LK-9')).resolves.toBe('B4');\n});\ntest('a repository error is propagated', async () => {\n  readLocker.mockRejectedValue(new Error('offline'));\n  await expect(collectLocker('LK-8')).rejects.toThrow('locker pending');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "A callback-based version of the locker API will be tested separately. What role does the `done` parameter have in a Jest callback test?",
        "options": [
          "It flushes callback queues so assertions can inspect completed repository work.",
          "It signals test completion, while an error argument reports callback failure.",
          "It converts callback return values into the promise result used by Jest.",
          "It supplies the callback value that Jest compares with a rejection matcher."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-errors-l3-s3-q06",
      "topicId": "jest-errors",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\nfunction publishBulletin(bulletin) {\n  if (!bulletin.headline.trim()) throw new Error('headline required');\n  return {slug: bulletin.headline.trim().toLowerCase()};\n}\ntest('publishes a headline', () => {\n  expect(() => publishBulletin({headline: 'Open Studio'})).not.toThrow();\n});\ntest('rejects blank copy', () => {\n  const publishBlank = () => publishBulletin({headline: '   '});\n  expect(publishBlank).not.toThrow();\n});\ntest('explains a missing headline', () => {\n  expect(() => publishBulletin({headline: ''})).toThrow('headline required');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "The first bulletin test also needs to detect a wrong generated slug. Which improvement addresses that separate blind spot?",
        "options": [
          "Inspect the headline input with a value assertion matching the submitted text.",
          "Wrap the publishing call in a callback matching the existing no-throw assertion.",
          "Assert returned `slug` with a value assertion matching the publishing contract.",
          "Match the publishing helper name with a string assertion matching the export name."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step in your own words what the bulletin tests execute and why one fails.",
        "keyPoints": [
          "`publishBulletin` rejects a headline whose trimmed value is empty.",
          "`not.toThrow` executes its callback and expects no exception.",
          "The blank-copy test contradicts the exception produced for whitespace.",
          "The valid-headline and missing-headline tests pass."
        ],
        "modelAnswer": "The first callback gives `publishBulletin` a valid headline, so its `not.toThrow` assertion passes. The second callback supplies whitespace, which becomes empty after `trim` and causes an exception. That contradicts `not.toThrow`, so the second test fails. The final `toThrow` assertion expects the exception message for an empty headline and passes."
      }
    },
    {
      "id": "jest-mock-fn-l3-s3-q07",
      "topicId": "jest-mock-fn",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect, jest: jestApi, beforeEach} = require('@jest/globals');\nconst sendBadge = jestApi.fn();\nasync function deliverBadge(address) {\n  const badgeReceipt = await sendBadge(address);\n  return badgeReceipt.delivered;\n}\nbeforeEach(() => { sendBadge.mockClear(); });\ntest('uses a one-off gateway response', async () => {\n  sendBadge.mockResolvedValue({delivered: true});\n  sendBadge.mockResolvedValueOnce({delivered: false});\n  expect(await deliverBadge('guest@expo.invalid')).toBe(false);\n  expect(await deliverBadge('host@expo.invalid')).toBe(true);\n  expect(sendBadge).toHaveBeenCalledTimes(2);\n});\ntest('uses the configured gateway again', async () => {\n  expect(await deliverBadge('crew@expo.invalid')).toBe(true);\n  expect(sendBadge).toHaveBeenCalledTimes(1);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "What does `sendBadge.mock.results` provide when inspecting a mock used by an asynchronous gateway?",
        "options": [
          "A list of return or throw records, with returned promises stored as values.",
          "A list of resolved payloads, with rejected promises recorded as thrown errors.",
          "A list of call timestamps, with promise durations attached after resolution.",
          "A list of invocation arguments, with response values attached after resolution."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-mock-modules-l3-s3-q08",
      "topicId": "jest-mock-modules",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect, jest: jestApi, afterAll} = require('@jest/globals');\nconst os = require('node:os');\nfunction locateRenderCache() {\n  return os.tmpdir();\n}\nconst nativeTmpdir = os.tmpdir;\nafterAll(() => { jestApi.restoreAllMocks(); });\ntest('selects the preview cache', () => {\n  jestApi.spyOn(os, 'tmpdir').mockReturnValue('preview-cache');\n  expect(locateRenderCache()).toBe('preview-cache');\n});\ntest('uses the operating system cache provider', () => {\n  expect(os.tmpdir).toBe(nativeTmpdir);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A review also asks for parallel-safe cache tests. Which refactoring removes their need to replace a shared module export?",
        "options": [
          "Copy the `os` module into a variable, letting tests replace its methods through that local alias.",
          "Clear the spy call history between tests, letting the module keep its replacement implementation.",
          "Move the cache provider spy into `beforeAll`, letting tests share one replacement for the entire suite.",
          "Inject a cache-path provider into `locateRenderCache`, letting tests supply their own fakes."
        ],
        "correct": 3
      }
    },
    {
      "id": "jest-mock-fetch-l3-s3-q09",
      "topicId": "jest-mock-fetch",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect, jest: jestApi, afterEach} = require('@jest/globals');\nasync function fetchTrailDistance(slug) {\n  const trailResponse = await fetch('https://trails.invalid/' + slug);\n  if (!trailResponse.ok) throw new Error('trail unavailable');\n  const trailBody = await trailResponse.json();\n  return trailBody.kilometers;\n}\nafterEach(() => { jestApi.restoreAllMocks(); });\ntest('reads the ridge distance', async () => {\n  const readTrailBody = jestApi.fn().mockResolvedValue({kilometers: 8});\n  const trailFetch = jestApi.spyOn(globalThis, 'fetch').mockResolvedValue({\n    ok: true, json: readTrailBody\n  });\n  await expect(fetchTrailDistance('ridge')).resolves.toBe(8);\n  expect(trailFetch).toHaveBeenCalledWith('https://trails.invalid/ridge');\n  expect(readTrailBody).toHaveBeenCalledTimes(1);\n});\ntest('rejects an unavailable trail', async () => {\n  const readErrorBody = jestApi.fn();\n  jestApi.spyOn(globalThis, 'fetch').mockResolvedValue({\n    ok: false, json: readErrorBody\n  });\n  await expect(fetchTrailDistance('closed')).rejects.toThrow('trail unavailable');\n  expect(readErrorBody).not.toHaveBeenCalled();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "The trail client must next test actual response decoding and headers without a live server. Which test double offers the most suitable response contract?",
        "options": [
          "Return a mock function containing canned JSON, preserving a history of decoding method calls.",
          "Return a plain object containing decoded JSON, preserving the supplied fixture property names.",
          "Return a real `Response` containing fixture JSON, preserving native body and header behavior.",
          "Return a JSON string containing fixture content, preserving the serialized response payload bytes."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step in your own words how the trail tests avoid HTTP requests and produce their results.",
        "keyPoints": [
          "A spy replaces `globalThis.fetch` before the client runs in either test.",
          "The successful path awaits `json` and returns `kilometers`.",
          "The unsuccessful path throws before calling `json`.",
          "`afterEach` restores the original `fetch`; both tests pass."
        ],
        "modelAnswer": "Each test replaces `globalThis.fetch` with a spy that resolves to a controlled response. The first response has `ok` set to true, so `fetchTrailDistance` awaits `json` and returns eight. The second response has `ok` set to false, so the client throws before reading its body. Both tests pass, and `afterEach` restores the original function."
      }
    },
    {
      "id": "jest-supertest-l3-s3-q10",
      "topicId": "jest-supertest",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\nconst express = require('express');\nconst request = require('supertest');\nconst cinemaApp = express();\ncinemaApp.use(express.json());\ncinemaApp.post('/screenings', (req, res) => {\n  if (!req.body.title) return res.status(422).json({error: 'title required'});\n  res.status(201).json({title: req.body.title, confirmed: true});\n});\ntest('creates a scheduled screening', async () => {\n  const screeningReply = await request(cinemaApp)\n    .post('/screenings').send({title: 'Moonrise'}).expect(200);\n  expect(screeningReply.body.confirmed).toBe(true);\n});\ntest('rejects an untitled screening', async () => {\n  const screeningReply = await request(cinemaApp)\n    .post('/screenings').send({}).expect(422);\n  expect(screeningReply.body).toEqual({error: 'title required'});\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "The cinema API also needs a regression test proving protected routes reject anonymous requests. Which addition addresses that missing security check?",
        "options": [
          "Send a request without authentication and assert denial plus absence of protected content.",
          "Call the route helper with a fabricated account and assert that its response is serialized.",
          "Send a request with a valid session cookie and assert that protected content is returned.",
          "Replace the authentication middleware with a stub and assert that the protected handler runs."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-what-to-test-l3-s3-q11",
      "topicId": "jest-what-to-test",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect, jest: jestApi, beforeEach} = require('@jest/globals');\nconst invoiceMath = {sumLines: jestApi.fn()};\nfunction estimateRestoration(lineCosts) {\n  return lineCosts.reduce((subtotal, price) => subtotal + price, 0);\n}\nbeforeEach(() => {\n  invoiceMath.sumLines.mockReset();\n  invoiceMath.sumLines.mockImplementation(costs => costs.reduce((a, b) => a + b, 0));\n});\ntest('preserves the public estimate after an inline-sum refactor', () => {\n  expect(estimateRestoration([30, 12])).toBe(42);\n});\ntest('retains the former internal helper call', () => {\n  estimateRestoration([30, 12]);\n  expect(invoiceMath.sumLines).toHaveBeenCalledWith([30, 12]);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "When is an interaction assertion a useful part of testing the restoration service?",
        "options": [
          "When a local variable name follows a convention used throughout the restoration service.",
          "When submitting a quote must trigger a specified external billing operation exactly once.",
          "When a private arithmetic helper uses the loop structure preferred by the service authors.",
          "When a returned estimate has the same numeric value in two independent service instances."
        ],
        "correct": 1
      }
    },
    {
      "id": "jest-coverage-l3-s3-q12",
      "topicId": "jest-coverage",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\nfunction festivalFee(attendee) {\n  if (attendee.isVolunteer) return 0;\n  if (attendee.age < 16) return 6;\n  return 18;\n}\ntest('charges an adult visitor', () => {\n  expect(festivalFee({isVolunteer: false, age: 27})).toBe(18);\n});\ntest('accepts the standard fee boundary', () => {\n  expect(festivalFee({isVolunteer: false, age: 16})).toBe(18);\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A reviewer wants evidence for the untested fee decisions. Which addition addresses the gap most directly?",
        "options": [
          "Add more adult examples and record a snapshot of the returned standard festival fee.",
          "Inspect the function source and assert that the volunteer and age conditions are present.",
          "Mock the fee function for discounted attendees and check the supplied replacement results.",
          "Add volunteer and under-sixteen examples with explicit expectations for the required fees."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step in your own words why these festival tests pass and what their result does not establish.",
        "keyPoints": [
          "Neither attendee takes the `isVolunteer` branch.",
          "Ages twenty-seven and sixteen both miss the `age < 16` branch.",
          "Both calls return eighteen, so two tests pass.",
          "Passing tests do not establish the correctness of the untested fee branches."
        ],
        "modelAnswer": "Both attendees have `isVolunteer` set to false, so neither call returns from the first branch. Their ages also make `age < 16` false, including the boundary value sixteen. Both calls return eighteen and both tests pass. This result does not demonstrate that volunteer or younger-attendee fees satisfy their requirements."
      }
    },
    {
      "id": "jest-timers-l3-s3-q13",
      "topicId": "jest-timers",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect, jest: jestApi, beforeEach, afterEach} = require('@jest/globals');\nfunction scheduleChime(playChime) {\n  const chimeHandle = setTimeout(() => playChime('tea ready'), 500);\n  return () => clearTimeout(chimeHandle);\n}\nbeforeEach(() => { jestApi.useFakeTimers(); });\nafterEach(() => { jestApi.useRealTimers(); });\ntest('plays the kitchen chime after its deadline', () => {\n  const playChime = jestApi.fn();\n  scheduleChime(playChime);\n  jestApi.advanceTimersByTime(499);\n  expect(playChime).not.toHaveBeenCalled();\n  jestApi.advanceTimersByTime(501);\n  expect(playChime).toHaveBeenCalledTimes(1);\n  expect(playChime).toHaveBeenCalledWith('tea ready');\n});\ntest('cancels a removed kettle', () => {\n  const playChime = jestApi.fn();\n  const cancelChime = scheduleChime(playChime);\n  cancelChime();\n  jestApi.advanceTimersByTime(1000);\n  expect(playChime).not.toHaveBeenCalled();\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 2 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "A later chime callback will await a promise before scheduling another timeout. Which approach best supports testing the complete sequence deterministically?",
        "options": [
          "Use asynchronous timer advancement so pending promise continuations can run between timer callbacks.",
          "Use a longer real-time sleep so promise continuations have time before assertions execute.",
          "Use mock clearing after timer advancement so pending promise continuations receive fresh history.",
          "Use a larger synchronous clock jump so elapsed time accounts for pending promise continuations."
        ],
        "correct": 0
      }
    },
    {
      "id": "jest-config-l3-s3-q14",
      "topicId": "jest-config",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect} = require('@jest/globals');\n// This settings suite runs in the Node environment, not a browser environment.\nfunction loadTheme(storage) {\n  return storage.getItem('theme') || 'light';\n}\ntest('assumes browser globals are supplied by the runner', () => {\n  expect(typeof window).toBe('object');\n});\ntest('loads a stored settings value through an adapter', () => {\n  const settingsStorage = {getItem: key => key === 'theme' ? 'dark' : null};\n  expect(loadTheme(settingsStorage)).toBe('dark');\n});\ntest('uses the documented settings fallback', () => {\n  expect(loadTheme({getItem: () => null})).toBe('light');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 2 passed, 3 total"
        ]
      },
      "partB": {
        "ask": "Separately, a settings dependency publishes syntax Node cannot parse directly. Which configuration change addresses that parsing failure?",
        "options": [
          "Adjust `testMatch` to include dependency files alongside the settings tests.",
          "Adjust `setupFilesAfterEnv` to import the dependency before settings assertions.",
          "Configure a suitable `transform` and allow that dependency through `transformIgnorePatterns`.",
          "Configure `moduleDirectories` so dependency resolution searches the settings source folder."
        ],
        "correct": 2
      }
    },
    {
      "id": "jest-snapshots-l3-s3-q15",
      "topicId": "jest-snapshots",
      "set": 3,
      "environment": "node",
      "code": "const {test, expect, jest: jestApi, afterEach} = require('@jest/globals');\nfunction buildArchiveNotice(archiveKey) {\n  return {archiveKey, state: 'queued', requestedAt: Date.now()};\n}\nafterEach(() => { jestApi.useRealTimers(); });\ntest('captures a stable queued notice', () => {\n  jestApi.useFakeTimers({now: 1700000000000});\n  expect(buildArchiveNotice('AR-8')).toMatchInlineSnapshot({\n    requestedAt: expect.any(Number)\n  }, `\n{\n  \"archiveKey\": \"AR-8\",\n  \"requestedAt\": Any<Number>,\n  \"state\": \"queued\",\n}\n`);\n});\ntest('checks the persisted state contract', () => {\n  jestApi.useFakeTimers({now: 1700000000000});\n  expect(buildArchiveNotice('AR-9').state).toBe('sent');\n});",
      "partA": {
        "ask": "Give the Tests line of the Jest summary, in the form Tests: ...",
        "accepted": [
          "Tests: 1 failed, 1 passed, 2 total"
        ]
      },
      "partB": {
        "ask": "An intentional archive payload change produces a snapshot diff. What review practice keeps the stored baseline useful?",
        "options": [
          "Accept the generated baseline before comparing the implementation with the intended payload contract.",
          "Review the diff against the intended contract before accepting the changed snapshot baseline.",
          "Replace the payload snapshot with a truthiness assertion before accepting the updated contract.",
          "Regenerate the baseline from the changed implementation before investigating the payload difference."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step in your own words how the archive snapshot and state assertion produce the Tests line.",
        "keyPoints": [
          "`useFakeTimers` fixes the time used by `Date.now` in both tests.",
          "The snapshot property matcher records `requestedAt` as `Any<Number>`.",
          "`archiveKey` and `state` match the inline snapshot for the first notice.",
          "The second test expects `sent` but receives `queued`, so one test fails."
        ],
        "modelAnswer": "The first test fixes the clock and builds an archive notice. The property matcher accepts the numeric `requestedAt`, while the inline snapshot checks `archiveKey` and the queued `state`. That test passes. The second test receives `queued` but expects `sent`, so it fails, and `afterEach` restores real timers after each test."
      }
    }
  ],
};
