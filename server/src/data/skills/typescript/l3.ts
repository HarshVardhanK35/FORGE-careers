// TypeScript, level 3 (hard, production level): 3 sets of 15 questions: find the bug, predict the result, review a flaw, design choice (one TypeScript file per question, compiled in strict mode).
// Written with Codex, then checked: every hidden `check` was run with the TypeScript compiler (version 5.9; the compile-based answers
// were also run with version 7.0) and equals one of the accepted answers; the answer options were balanced so that neither their length
// nor their wording gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const TYPESCRIPT_LEVEL_3: QuestionBank = {
  skillId: "typescript",
  level: 3,
  questions: [
      {
        "id": "ts-unions-narrowing-l3-s1-q01",
        "topicId": "ts-unions-narrowing",
        "set": 1,
        "environment": "typescript",
        "code": "type SearchTerm = string | { text: string };\nlet searchTerm: SearchTerm = \" coats \";\nconst pendingFilters = [\"sale\"];\nif (typeof searchTerm === \"string\") {\n  pendingFilters.forEach(() => console.log(searchTerm.trim()));\n  searchTerm = { text: \"boots\" };\n}\nconsole.log(typeof searchTerm);",
        "check": "errorLine()",
        "partA": {
          "ask": "The search box queues filter work while its input can change shape. On which line does the first compiler error occur? Answer with a line number.",
          "accepted": [
            "5"
          ]
        },
        "partB": {
          "ask": "Which change lets the callback use the text captured when filtering starts?",
          "options": [
            "Assert that the mutable binding is a string inside the callback before trimming it.",
            "Replace the string test with a cast around the mutable binding before scheduling work.",
            "Capture the narrowed string in a local constant and use that constant in the callback.",
            "Widen the mutable binding to also accept undefined before registering the deferred filter callback."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step why the callback is rejected and how capturing the text fixes it.",
          "keyPoints": [
            "`searchTerm` is a mutable union binding.",
            "The outer check narrows `searchTerm` in its block.",
            "A callback cannot rely on that mutable narrowing surviving.",
            "A local constant preserves the checked string."
          ],
          "modelAnswer": "The check establishes that `searchTerm` is a string in the surrounding block. The callback closes over the mutable binding, which also has a later assignment of an object. TypeScript does not carry this narrowing into the callback. Capturing the checked text in a local constant gives the callback a stable string to trim."
        }
      },
      {
        "id": "ts-strict-null-l3-s1-q02",
        "topicId": "ts-strict-null",
        "set": 1,
        "environment": "typescript",
        "code": "type Reservation = { seat: string };\nconst reservations: Record<string, Reservation> = { A1: { seat: \"A1\" } };\nfunction findReservation(code: string): Reservation | null {\n  return reservations[code] ?? null;\n}\ntry {\n  const bookedSeat = findReservation(\"B9\")!;\n  console.log(bookedSeat.seat);\n} catch (reservationFailure) {\n  console.log(reservationFailure instanceof TypeError ? \"missing seat\" : \"other failure\");\n}",
        "check": "output()",
        "partA": {
          "ask": "What does this reservation lookup print? Answer with the exact output on one line.",
          "accepted": [
            "missing seat"
          ]
        },
        "partB": {
          "ask": "Which implementation supports displaying a fallback when a reservation is absent?",
          "options": [
            "Store the lookup result, check for null, and return a fallback before reading its `seat`.",
            "Cast the lookup result to the reservation type, then read its `seat` for display.",
            "Make the lookup generic over the reservation type, then cast its result before the display step.",
            "Use a definite assignment assertion on a local reservation, then copy the lookup result into it."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-generics-basics-l3-s1-q03",
        "topicId": "ts-generics-basics",
        "set": 1,
        "environment": "typescript",
        "code": "type BasketTotals = { subtotal: number; currency: string };\nfunction readBasketField<T, K extends keyof T>(basket: T, field: K): T[K] {\n  const wireBasket: any = { ...basket, subtotal: \"20\" };\n  return wireBasket[field];\n}\nconst checkoutBasket: BasketTotals = { subtotal: 20, currency: \"USD\" };\nconst checkoutSubtotal = readBasketField(checkoutBasket, \"subtotal\");\nconst handlingFee = 5;\nconsole.log(checkoutSubtotal + handlingFee);",
        "check": "output()",
        "partA": {
          "ask": "What does the checkout calculation print? Answer with the exact output on one line.",
          "accepted": [
            "205"
          ]
        },
        "partB": {
          "ask": "Which implementation preserves the relationship promised by this generic field reader?",
          "options": [
            "Return the copied field with a type assertion so its declared result stays tied to the key.",
            "Constrain the basket to objects with string keys so the rewritten subtotal fits the declared input.",
            "Declare the copied basket as a record of unknown fields and cast the selected field at return.",
            "Return the selected field directly from the original input without constructing a rewritten basket object."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-react-props-events-hooks-l3-s1-q04",
        "topicId": "ts-react-props-events-hooks",
        "set": 1,
        "environment": "typescript",
        "code": "import type { ReactNode } from \"react\";\ntype UploadBannerProps = {\n  phase: \"waiting\" | \"failed\";\n  failureText?: string;\n};\nfunction UploadBanner(props: UploadBannerProps): ReactNode {\n  if (props.phase === \"failed\") {\n    return props.failureText.toUpperCase();\n  }\n  return \"Waiting for a file\";\n}\nconst bannerProps: UploadBannerProps = { phase: \"failed\" };\nUploadBanner(bannerProps);",
        "check": "errorLine()",
        "partA": {
          "ask": "The upload banner uses React props without rendering. On which line does the first compiler error occur? Answer with a line number.",
          "accepted": [
            "8"
          ]
        },
        "partB": {
          "ask": "Which props design expresses that a failed upload must include explanatory text?",
          "options": [
            "Use one object with a boolean failure flag and an optional explanatory text property.",
            "Use a union with required explanatory text in the failed branch and a separate waiting branch.",
            "Use a generic props object whose explanatory text property has a default string type argument.",
            "Use one object with an optional failure flag and required explanatory text or undefined property."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-async-fetch-l3-s1-q05",
        "topicId": "ts-async-fetch",
        "set": 1,
        "environment": "typescript",
        "code": "type DispatchJob = { label: string };\nasync function loadDispatchJobs(): Promise<DispatchJob[]> {\n  return [{ label: \"Pack\" }, { label: \"Send\" }];\n}\nasync function renderDispatchCount() {\n  const dispatchJobs = loadDispatchJobs();\n  console.log(dispatchJobs.length);\n}\nvoid renderDispatchCount();",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the first compiler error occur in this dispatch dashboard? Answer with a line number.",
          "accepted": [
            "7"
          ]
        },
        "partB": {
          "ask": "Which rewrite lets the dashboard use the fulfilled job list inside its async function?",
          "options": [
            "Await the loader call before storing the resulting list in the local binding.",
            "Assert the loader result as an array before reading the length of the local binding.",
            "Wrap the loader result with a resolved promise before assigning the local dashboard binding.",
            "Add an array return annotation to the renderer before declaring the local dashboard binding."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-structural-typing-l3-s1-q06",
        "topicId": "ts-structural-typing",
        "set": 1,
        "environment": "typescript",
        "code": "type Listing = { slug: string };\ntype SavedListing = { slug: string; savedAt: number };\ntype ListingId = string & { readonly listingBrand: unique symbol };\nconst savedListing: SavedListing = { slug: \"remote-editor\", savedAt: 7 };\nconst listingSummary: Listing = savedListing;\nconst featuredListing = { slug: \"local-editor\", priority: 1 };\nconst featuredSummary: Listing = featuredListing;\nconst listingSlug: string = listingSummary.slug;\nconst archivedSlug: string = featuredSummary.slug;\nconst selectedListingId: ListingId = archivedSlug;\nconst pinnedListing: Listing = { slug: listingSlug, priority: 2 };\nconsole.log(selectedListingId, pinnedListing.slug);",
        "check": "errorLine()",
        "partA": {
          "ask": "These job-board assignments combine matching shapes, an ID brand, and an extra field. On which line does the first compiler error occur? Answer with a line number.",
          "accepted": [
            "10"
          ]
        },
        "partB": {
          "ask": "In a structural object contract, what does marking a property optional express?",
          "options": [
            "The property must be present, with undefined permitted as its stored value.",
            "The property receives a default initializer when a compatible object is constructed.",
            "The property may be absent from an object that otherwise matches the contract.",
            "The property may be omitted during construction but becomes required after the first assignment."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-utility-types-l3-s1-q07",
        "topicId": "ts-utility-types",
        "set": 1,
        "environment": "typescript",
        "code": "type EmailNotice = { route: string; subject: string };\ntype SmsNotice = { route: string; digits: number };\ntype Notice = EmailNotice | SmsNotice;\ntype NoticeSummary = Omit<Notice, \"subject\" | \"digits\">;\nfunction queueNotice(summary: NoticeSummary) {\n  return summary.route;\n}\nconst noticePreview = queueNotice({ route: \"priority\" });\nconsole.log(noticePreview);",
        "check": "typeOf(\"NoticeSummary\")",
        "partA": {
          "ask": "What is the type of `NoticeSummary` after applying the utility type? Answer with the type as the compiler prints it.",
          "accepted": [
            "{ route: string; }"
          ]
        },
        "partB": {
          "ask": "A separate settings editor uses the Partial utility type. What contract does that utility express?",
          "options": [
            "The selected properties accept null while retaining their original presence requirements.",
            "The selected properties become optional while retaining their originally declared value types.",
            "The selected properties become readonly while retaining their original presence requirements and types.",
            "The selected properties accept unknown values while retaining their original declared property names."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-keyof-typeof-indexed-l3-s1-q08",
        "topicId": "ts-keyof-typeof-indexed",
        "set": 1,
        "environment": "typescript",
        "code": "const refreshDelays = {\n  idle: 800,\n  busy: 250,\n} as const;\ntype RefreshMode = keyof typeof refreshDelays;\nfunction chooseDelay(mode: RefreshMode) {\n  return refreshDelays[mode];\n}\nconst refreshDelay = chooseDelay(\"busy\");\nconsole.log(refreshDelay);",
        "check": "typeOf(\"refreshDelay\")",
        "partA": {
          "ask": "What is the inferred type of `refreshDelay` in this polling scheduler? Answer with the type as the compiler prints it.",
          "accepted": [
            "800 | 250",
            "250 | 800"
          ]
        },
        "partB": {
          "ask": "What does a typeof type query let a scheduler declaration refer to?",
          "options": [
            "A runtime category name returned by evaluating the referenced expression during execution.",
            "A runtime constructor created from the properties present on the referenced expression.",
            "A mutable clone type whose fields are widened from the referenced expression.",
            "A static type derived from a declaration available in the surrounding value scope."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-discriminated-unions-l3-s1-q09",
        "topicId": "ts-discriminated-unions",
        "set": 1,
        "environment": "typescript",
        "code": "type Transfer =\n  | { phase: \"queued\"; attempts: number }\n  | { phase: \"sending\"; attempts: number }\n  | { phase: \"done\"; attempts: number };\nfunction transferLabel(transfer: Transfer): string {\n  let attemptCount = transfer.attempts;\n  switch (transfer.phase) {\n    case \"queued\":\n      attemptCount += 1;\n    case \"sending\":\n      return attemptCount + \" ready\";\n    case \"done\":\n      return \"complete\";\n  }\n}\nconsole.log(transferLabel({ phase: \"queued\", attempts: 2 }));",
        "check": "output()",
        "partA": {
          "ask": "What does this transfer queue print in strict mode? Answer with the exact output on one line.",
          "accepted": [
            "3 ready"
          ]
        },
        "partB": {
          "ask": "How can an exhaustiveness check help when a new transfer phase is added later?",
          "options": [
            "Assign the remaining transfer to never after handled branches to detect a missing variant.",
            "Assign the remaining transfer to unknown after the handled branches to detect a missing variant.",
            "Assert the remaining transfer as the full union after handled branches to detect a missing variant.",
            "Return the remaining phase text after handled branches to detect a missing variant at compilation."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step how the queued transfer reaches its printed label.",
          "keyPoints": [
            "`attemptCount` starts from `transfer.attempts`.",
            "The queued case increments `attemptCount`.",
            "The queued case has no break or return.",
            "Execution reaches the sending case and returns its label."
          ],
          "modelAnswer": "The call supplies a queued transfer with two attempts, so `attemptCount` starts at two. The queued case adds one. With no break or return there, execution continues into the sending case without testing its label again. That case returns the updated count followed by the ready label, so the output is 3 ready."
        }
      },
      {
        "id": "ts-type-guards-l3-s1-q10",
        "topicId": "ts-type-guards",
        "set": 1,
        "environment": "typescript",
        "code": "type Badge = { caption: string };\nfunction isBadge(candidate: unknown): candidate is Badge {\n  return typeof candidate === \"object\" && candidate !== null && \"caption\" in candidate;\n}\nconst scannedBadge: unknown = { caption: 42 };\ntry {\n  if (isBadge(scannedBadge)) {\n    console.log(\"accepted\");\n    console.log(scannedBadge.caption.toUpperCase());\n  }\n} catch (badgeFailure) {\n  console.log(badgeFailure instanceof TypeError ? \"bad caption\" : \"other failure\");\n}",
        "check": "output()",
        "partA": {
          "ask": "What happens when the badge reader receives the supplied input? Answer with the exact output, one printed line per line.",
          "accepted": [
            "accepted\nbad caption"
          ]
        },
        "partB": {
          "ask": "Which change makes this predicate justify the shape it advertises?",
          "options": [
            "Return a boolean annotation and keep the presence check as the condition for acceptance.",
            "Check that the object has a prototype and keep the presence check for the `caption` field.",
            "Cast the candidate to the badge shape before checking that its `caption` property exists.",
            "Check that the candidate is an object and its `caption` property contains a string primitive."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-assertions-satisfies-l3-s1-q11",
        "topicId": "ts-assertions-satisfies",
        "set": 1,
        "environment": "typescript",
        "code": "type AlertConfig = { path: string; delay: number };\nconst shippedAlerts = { path: \"/alerts\", delay: \"250\" };\nconst alertConfig = shippedAlerts as unknown as AlertConfig;\nfunction nextAlertDelay(config: AlertConfig) {\n  return config.delay + 5;\n}\nconst scheduledAlertDelay = nextAlertDelay(alertConfig);\nconsole.log(scheduledAlertDelay);",
        "check": "output()",
        "partA": {
          "ask": "What does this alert configuration print when calculating the next delay? Answer with the exact output on one line.",
          "accepted": [
            "2505"
          ]
        },
        "partB": {
          "ask": "The config is authored in this file. Which change checks its shape while preserving the inferred object type?",
          "options": [
            "Use an assertion to the config type on the authored object expression before passing it onward.",
            "Use satisfies with the config type on the authored object expression before passing it onward.",
            "Use a readonly const assertion on the authored object expression before passing it onward.",
            "Use a non-null assertion on the authored object expression before passing the object onward."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-errors-validation-l3-s1-q12",
        "topicId": "ts-errors-validation",
        "set": 1,
        "environment": "typescript",
        "code": "import { z } from \"zod\";\nconst stockSchema = z.object({ count: z.number() });\ntype StockReply = z.infer<typeof stockSchema>;\nfunction decodeStock(body: string): StockReply {\n  const uncheckedStock: unknown = JSON.parse(body);\n  return uncheckedStock as StockReply;\n}\ntry {\n  const stockReply = decodeStock('{\"count\":\"6\"}');\n  console.log(stockReply.count + 1);\n} catch (stockFailure) {\n  console.log(stockFailure instanceof z.ZodError ? \"invalid stock\" : \"other failure\");\n}",
        "check": "output()",
        "partA": {
          "ask": "What does the inventory decoder print for the supplied response body? Answer with the exact output on one line.",
          "accepted": [
            "61"
          ]
        },
        "partB": {
          "ask": "Which change makes the decoder enforce the existing schema before returning a successful result?",
          "options": [
            "Annotate the parsed object with the inferred reply type before returning the object.",
            "Add a generic reply type argument to the decoder before asserting the parsed object.",
            "Pass the parsed object through the schema parse method and return the checked result.",
            "Move the reply assertion inside the enclosing try block before returning the decoded stock object."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-type-vs-interface-l3-s1-q13",
        "topicId": "ts-type-vs-interface",
        "set": 1,
        "environment": "typescript",
        "code": "interface ExportContext {\n  documentTitle: string;\n}\ninterface ExportContext {\n  locale: \"en\" | \"fr\";\n}\nfunction exportHeading(context: ExportContext) {\n  return context.documentTitle + \":\" + context.locale;\n}\nconst exportContext: ExportContext = { documentTitle: \"Manual\", locale: \"fr\" };\nconsole.log(exportHeading(exportContext));",
        "check": "output()",
        "partA": {
          "ask": "This single-file example models a public export shape extended by another declaration. What does it print? Answer with the exact output on one line.",
          "accepted": [
            "Manual:fr"
          ]
        },
        "partB": {
          "ask": "Consumers must be able to augment a library shape through supported declarations. Which public API design fits?",
          "options": [
            "Expose an interface so consumers can contribute additional members through supported declaration merging.",
            "Expose an object type alias so consumers can reopen it with another alias declaration.",
            "Expose a class so consumer interface declarations replace its declared constructor parameters.",
            "Expose a record type so consumer declarations introduce additional required named fields."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "When would a type alias be a better choice than the interface approach shown here?",
          "keyPoints": [
            "A type alias can name a union of distinct export variants.",
            "A type alias can express tuples or computed type transformations.",
            "A type alias is useful when declaration merging is not intended."
          ],
          "modelAnswer": "Use a type alias if the export contract is a union of distinct formats rather than one open object shape. A type alias can also name a tuple or a computed type transformation directly. It suits a contract whose consumers should compose new types instead of reopening the original declaration. An interface remains useful when supported consumer augmentation is part of the library design."
        }
      },
      {
        "id": "ts-enums-alternatives-l3-s1-q14",
        "topicId": "ts-enums-alternatives",
        "set": 1,
        "environment": "typescript",
        "code": "enum TicketStatus {\n  Waiting = 1,\n  Active,\n}\nconst ticketStatus = TicketStatus.Active;\nconst ticketRecord = { status: ticketStatus };\nconsole.log(JSON.stringify(ticketRecord));\nconsole.log(TicketStatus[ticketStatus]);",
        "check": "output()",
        "partA": {
          "ask": "What does this numeric status representation print? Answer with the exact output, one printed line per line.",
          "accepted": [
            "{\"status\":2}\nActive"
          ]
        },
        "partB": {
          "ask": "Several modules need named status constants and stable strings in JSON. Which approach fits that requirement?",
          "options": [
            "Use a numeric enum and serialize its members as strings by annotating payload fields.",
            "Use a literal union and enumerate its variants by reading the type at runtime.",
            "Use a string assertion and share its asserted type as a runtime lookup table.",
            "Use an as const object with string fields and derive a union from its property values."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "When would an enum or a literal union be better than the shared constant object approach?",
          "keyPoints": [
            "An enum suits an API that intentionally exposes enum members and runtime identity.",
            "A numeric enum can support a reverse lookup such as `TicketStatus[ticketStatus]`.",
            "A literal union suits strings that need no shared runtime container."
          ],
          "modelAnswer": "Choose an enum when an existing API exposes enum members and keeping that representation matters. A numeric enum also provides a reverse mapping, as `TicketStatus[ticketStatus]` demonstrates. Choose a literal union when modules need to check string spellings but do not need a shared runtime container. The constant object is useful when code needs named string values at runtime as well as a derived type."
        }
      },
      {
        "id": "ts-any-unknown-never-l3-s1-q15",
        "topicId": "ts-any-unknown-never",
        "set": 1,
        "environment": "typescript",
        "code": "type MetricPacket = { total: number };\nfunction readMetricTotal(packet: unknown): number {\n  if (typeof packet !== \"object\" || packet === null || !(\"total\" in packet)) {\n    return 0;\n  }\n  if (typeof packet.total !== \"number\") return 0;\n  return packet.total + 1;\n}\nconst metricWire: unknown = { total: \"8\" };\nconst trustedMetric: MetricPacket = { total: 8 };\nconsole.log(readMetricTotal(metricWire));\nconsole.log(readMetricTotal(trustedMetric));",
        "check": "output()",
        "partA": {
          "ask": "What does this external metrics boundary print? Answer with the exact output, one printed line per line.",
          "accepted": [
            "0\n9"
          ]
        },
        "partB": {
          "ask": "A public function receives unvalidated payloads. Which parameter design best supports reviewing that boundary?",
          "options": [
            "Use a typed object parameter so incoming JSON receives the declared property types at runtime.",
            "Use unknown so the implementation must establish usable structure before accessing payload fields.",
            "Use any so payload access sites retain the field checks implied by the surrounding function.",
            "Use never so callers pass unvalidated payloads without exposing their structure to the implementation."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "When would a typed parameter or any be preferable to the unknown boundary shown here?",
          "keyPoints": [
            "A typed parameter suits internal callers after validation.",
            "Validation should happen before creating a trusted `MetricPacket`.",
            "Any can bridge legacy or untyped APIs while accepting reduced checking.",
            "A small adapter can contain the use of any."
          ],
          "modelAnswer": "Use a typed parameter for internal code after the boundary has established a valid `MetricPacket`. This avoids repeating validation in code that already has a trusted contract. Using any can be practical inside a small adapter for a legacy API whose types cannot yet be expressed. Keep that use contained because it removes checks that unknown would require."
        }
      },
      {
        "id": "ts-type-guards-l3-s2-q01",
        "topicId": "ts-type-guards",
        "set": 2,
        "environment": "typescript",
        "code": "type Banner = { title: string };\nfunction assertBanner(candidate: unknown): asserts candidate is Banner {\n  if (typeof candidate !== \"object\" || candidate === null || !(\"title\" in candidate)) {\n    throw new Error(\"missing title\");\n  }\n}\nconst draft: unknown = { title: 42 };\ntry {\n  assertBanner(draft);\n  console.log(draft.title.toUpperCase());\n} catch {\n  console.log(\"banner rejected\");\n}",
        "check": "output()",
        "partA": {
          "ask": "A banner preview receives `draft` from stored JSON. What does this file print? Answer with the exact output.",
          "accepted": [
            "banner rejected"
          ]
        },
        "partB": {
          "ask": "Which change makes `assertBanner` suitable for checking stored JSON before the preview uses it?",
          "options": [
            "Replace the assertion with a generic identity function constrained by `Banner`.",
            "Make `title` optional in `Banner` and retain the current presence check.",
            "Check the runtime type of `title` before completing the assertion function.",
            "Cast the input to `Readonly<Banner>` before checking for the property."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step how `draft` passes `assertBanner` and then reaches the catch block.",
          "keyPoints": [
            "`draft` is an object with a `title` property.",
            "`assertBanner` does not validate the type of `title`.",
            "The assertion narrows `draft` to `Banner` for the compiler.",
            "Calling `toUpperCase` on the number throws before the first log."
          ],
          "modelAnswer": "The object in `draft` has a `title` property, so `assertBanner` returns normally. Its assertion signature tells the compiler to treat `draft` as `Banner`. At runtime, `title` is still a number, so calling `toUpperCase` throws. The catch block prints banner rejected."
        }
      },
      {
        "id": "ts-discriminated-unions-l3-s2-q02",
        "topicId": "ts-discriminated-unions",
        "set": 2,
        "environment": "typescript",
        "code": "type Playback = { mode: \"playing\" | \"paused\"; track: number };\ntype PlayerAction =\n  | { kind: \"next\" }\n  | { kind: \"select\"; track: number }\n  | { kind: \"pause\" };\nfunction transition(current: Playback, action: PlayerAction): Playback {\n  switch (action.kind) {\n    case \"next\": return { ...current, track: current.track + 1 };\n    case \"select\": return { ...current, track: action.track };\n    default: return current;\n  }\n}\nconst playing: Playback = { mode: \"playing\", track: 3 };\nconsole.log(transition(playing, { kind: \"pause\" }).mode);",
        "check": "output()",
        "partA": {
          "ask": "A player adds a pause button using `transition`. What does this file print? Answer with the exact output.",
          "accepted": [
            "playing"
          ]
        },
        "partB": {
          "ask": "Which maintenance change handles the new action and makes later additions to `PlayerAction` require review?",
          "options": [
            "Implement the `pause` branch, then require the remaining action to satisfy type `never`.",
            "Make `kind` a string and use an action lookup with a current-state fallback.",
            "Wrap `transition` in a generic function, then infer the action from its argument.",
            "Mark `PlayerAction` as read-only, then retain the shared fallback for new actions."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-generic-constraints-l3-s2-q03",
        "topicId": "ts-generic-constraints",
        "set": 2,
        "environment": "typescript",
        "code": "function cellText<T extends Record<string, string>>(\n  record: T,\n  column: keyof T\n): string {\n  return record[column].trim();\n}\nconst listing = {\n  caption: \"  Desk lamp  \",\n  stock: 12\n};\nconst preview = cellText(listing, \"caption\");\nconsole.log(preview);",
        "check": "errorLine()",
        "partA": {
          "ask": "A catalog table formats one text column with `cellText`. What is the line number of the first compiler error? Answer with a line number.",
          "accepted": [
            "11"
          ]
        },
        "partB": {
          "ask": "Which replacement signature lets `cellText` require a string at the selected column while allowing other field types?",
          "options": [
            "Use `<T extends object>(record: T, column: keyof T): string` with the unchanged body.",
            "Use `<T extends Record<string, unknown>>(record: T, column: keyof T): string` with unchanged logic.",
            "Use `<T extends Record<string, string | number>>(record: T, column: keyof T): string`.",
            "Use `<K extends string>(record: Record<K, string>, column: K): string` for this helper."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-react-context-reducer-l3-s2-q04",
        "topicId": "ts-react-context-reducer",
        "set": 2,
        "environment": "typescript",
        "code": "import type { Reducer } from \"react\";\ntype Tray = { pending: number };\ntype TrayAction = { type: \"enqueue\" } | { type: \"clear\" };\nconst trayReducer: Reducer<Tray, TrayAction> = (tray, event) => {\n  switch (event.type) {\n    case \"enqueue\":\n      return { pending: tray.pending + 1 };\n    case \"clear\":\n      break;\n  }\n};\nconst initialTray: Tray = { pending: 0 };\nconsole.log(trayReducer(initialTray, { type: \"enqueue\" })?.pending);",
        "check": "compiles()",
        "partA": {
          "ask": "An upload panel defines `trayReducer` before wiring it into a hook. Does this file compile in strict mode? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "Which reducer contract is appropriate when `clear` should reset the upload count?",
          "options": [
            "Use `Partial<Tray>` as the return type so missing state can represent an empty tray.",
            "Return a fresh `Tray` with the reset count from the `clear` branch of the reducer.",
            "Use `void` as the return type and let the hook recover the previous tray after clearing.",
            "Return the `clear` event itself and let the hook interpret it as a state replacement."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-errors-validation-l3-s2-q05",
        "topicId": "ts-errors-validation",
        "set": 2,
        "environment": "typescript",
        "code": "import { z } from \"zod\";\nconst preferenceSchema = z.object({ theme: z.enum([\"light\", \"dark\"]) });\nfunction loadPreferences(payload: unknown) {\n  const parsed = preferenceSchema.safeParse(payload);\n  if (!parsed.success) {\n    throw { reason: \"invalid preferences\" };\n  }\n  return parsed.data;\n}\ntry {\n  loadPreferences({ theme: \"blue\" });\n} catch (failure: unknown) {\n  const report = failure as Error;\n  console.log(String(report.message));\n}",
        "check": "output()",
        "partA": {
          "ask": "A settings screen logs failures from `loadPreferences`. What does this file print? Answer with the exact output.",
          "accepted": [
            "undefined"
          ]
        },
        "partB": {
          "ask": "Which change provides a useful message for this validation failure while keeping the catch variable safe?",
          "options": [
            "Use `parse` on the caught exception and return its parsed preference fields.",
            "Annotate `loadPreferences` with a return type and reuse the existing assertion.",
            "Throw an `Error` and narrow the caught exception before reading its `message`.",
            "Store the caught exception as `Partial<Error>` and reuse the existing log statement."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-unions-narrowing-l3-s2-q06",
        "topicId": "ts-unions-narrowing",
        "set": 2,
        "environment": "typescript",
        "code": "type MetricInput = number | string | Date | { score: number };\nfunction metricLabel(metric: MetricInput): string {\n  if (metric instanceof Date) return \"date\";\n  if (typeof metric === \"object\" && \"score\" in metric) {\n    return String(metric.score);\n  }\n  if (typeof metric === \"string\") return metric || \"blank\";\n  if (metric) return String(metric);\n  return \"missing\";\n}\nconst labels = [0, \"\", new Date(0), { score: 4 }].map(metricLabel);\nconsole.log(labels.join(\"|\"));",
        "check": "output()",
        "partA": {
          "ask": "A report formats several metric inputs with `metricLabel`. What does this file print? Answer with the exact output.",
          "accepted": [
            "missing|blank|date|4"
          ]
        },
        "partB": {
          "ask": "If `MetricInput` later permits null, what must a property-inspection branch account for?",
          "options": [
            "Exclude a null input before using a property-existence operator on it.",
            "A null input supports inspection after adding an optional property to the union.",
            "A null input becomes a plain object after an object-type comparison succeeds.",
            "A null input gains a usable prototype after entering a property-check branch."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-conditional-infer-l3-s2-q07",
        "topicId": "ts-conditional-infer",
        "set": 2,
        "environment": "typescript",
        "code": "type PacketEntry<P> = P extends { body: Promise<infer R> }\n  ? R extends readonly (infer E)[] ? E : R\n  : never;\ntype BatchReply = { body: Promise<readonly number[]> };\ntype NoteReply = { body: Promise<string> };\ntype FailedReply = { reason: string };\ntype FeedEntry = PacketEntry<BatchReply | NoteReply | FailedReply>;\nconst feedEntry: FeedEntry = 8;\nconsole.log(feedEntry);",
        "check": "typeOf('FeedEntry')",
        "partA": {
          "ask": "A feed adapter derives an entry type from several reply shapes. What is the type of `FeedEntry`? Answer with the type as the compiler prints it.",
          "accepted": [
            "string | number",
            "number | string"
          ]
        },
        "partB": {
          "ask": "In a conditional type, where can a type variable introduced with `infer` be referenced directly?",
          "options": [
            "It is available to later declarations in the same enclosing source module.",
            "It is available within the successful branch of the conditional that declares it.",
            "It is available in the generic parameter list of the enclosing type alias.",
            "It is available in the unsuccessful branch of the conditional that declares it."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-mapped-types-l3-s2-q08",
        "topicId": "ts-mapped-types",
        "set": 2,
        "environment": "typescript",
        "code": "type RawConfig = {\n  readonly cfg_id?: string;\n  readonly cfg_max?: number;\n};\ntype EditConfig<T> = {\n  -readonly [K in keyof T as K extends `cfg_${infer S}` ? S : never]-?: T[K];\n};\ntype ConfigForm = EditConfig<RawConfig>;\nconst configForm: ConfigForm = { id: \"queue\", max: 5 };\nconsole.log(configForm.max);",
        "check": "typeOf('ConfigForm')",
        "partA": {
          "ask": "A config editor derives its form fields from `RawConfig`. What is the type of `ConfigForm`? Answer with the type as the compiler prints it.",
          "accepted": [
            "{ id: string; max: number; }"
          ]
        },
        "partB": {
          "ask": "What does `keyof RawConfig` represent when defining another config-related type?",
          "options": [
            "A union of the types stored in the declared config properties.",
            "An array of the config property names available during execution.",
            "An object with the config properties converted to string fields.",
            "A union of the property names declared within the config object type."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-function-types-l3-s2-q09",
        "topicId": "ts-function-types",
        "set": 2,
        "environment": "typescript",
        "code": "type JobHook = (label: string, attempt?: number) => void;\nfunction dispatchJobs(hook: JobHook, ...labels: string[]): void {\n  labels.forEach(label => hook(label));\n}\nconst brief = (label: string): void => { console.log(label); };\nconst detailed = (label: string, attempt: number): void => {\n  console.log(label, attempt.toFixed(0));\n};\nconst activeHook: JobHook = brief;\ndispatchJobs(activeHook, \"index\", \"mail\");\ndispatchJobs((label, attempt = 0) => console.log(label, attempt), \"sync\");\ndispatchJobs(detailed, \"export\");\nconst labeled: (label: string) => void = brief;\ndispatchJobs(labeled, \"cleanup\");",
        "check": "errorLine()",
        "partA": {
          "ask": "A job runner accepts callbacks and a rest list of job labels. What is the line number of the first compiler error? Answer with a line number.",
          "accepted": [
            "12"
          ]
        },
        "partB": {
          "ask": "For this job-runner API, how does a rest parameter of type string array differ from one with a tuple type?",
          "options": [
            "The array form stores arguments lazily; a tuple form copies arguments before the callback runs.",
            "The array form requires a supplied array; a tuple form accepts arguments at separate positions.",
            "The array form allows varying counts; a tuple form can describe required argument positions.",
            "The array form accepts strings by reference; a tuple form passes strings as separate objects."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step why the earlier calls compile and why passing `detailed` is rejected.",
          "keyPoints": [
            "`JobHook` permits its caller to omit `attempt`.",
            "`brief` can ignore an extra argument from the caller.",
            "The defaulted `attempt` handles an omitted second argument.",
            "`detailed` requires a number where `dispatchJobs` may supply no argument."
          ],
          "modelAnswer": "The `JobHook` contract lets `dispatchJobs` call a callback with just a label. The function `brief` accepts that call and can ignore a supplied second argument. The inline callback supplies a default for `attempt`, so omission is safe there too. The function `detailed` requires a numeric second argument, making it unsafe for this callback contract."
        }
      },
      {
        "id": "ts-generic-functions-interfaces-l3-s2-q10",
        "topicId": "ts-generic-functions-interfaces",
        "set": 2,
        "environment": "typescript",
        "code": "class HistoryBuffer<T> {\n  private entries: T[] = [];\n  push(entry: T): void {\n    this.entries.push(entry);\n  }\n  latest(): T {\n    return this.entries[this.entries.length - 1];\n  }\n}\nconst historyBuffer = new HistoryBuffer<string>();\ntry {\n  console.log(historyBuffer.latest().toUpperCase());\n} catch {\n  console.log(\"empty history\");\n}",
        "check": "output()",
        "partA": {
          "ask": "An editor reads its new `historyBuffer` before saving a revision. What does this file print? Answer with the exact output.",
          "accepted": [
            "empty history"
          ]
        },
        "partB": {
          "ask": "Which public API change makes an empty history visible to callers that should choose their own fallback?",
          "options": [
            "Declare `latest(): T | undefined` and let callers narrow the returned revision result.",
            "Declare `latest<U>(): U` and let callers explicitly request the revision type they need.",
            "Declare `latest(): Readonly<T>` and let callers receive a fully immutable revision.",
            "Declare `latest(): NonNullable<T>` and let callers receive a valid non-null revision."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-any-unknown-never-l3-s2-q11",
        "topicId": "ts-any-unknown-never",
        "set": 2,
        "environment": "typescript",
        "code": "type Shipment = { zip: string };\nfunction decodeShipment(encoded: string): Shipment {\n  const decoded: unknown = JSON.parse(encoded);\n  return decoded as Shipment;\n}\nconst encodedShipment = '{\"zip\":90210}';\ntry {\n  const shipment = decodeShipment(encodedShipment);\n  console.log(shipment.zip.padStart(5, \"0\"));\n} catch {\n  console.log(\"label failed\");\n}",
        "check": "output()",
        "partA": {
          "ask": "A shipping label decoder casts parsed JSON through `unknown`. What does this file print? Answer with the exact output.",
          "accepted": [
            "label failed"
          ]
        },
        "partB": {
          "ask": "Which boundary design preserves useful uncertainty until a shipment has been checked?",
          "options": [
            "Parse as `any`, then infer the return type from an unannotated helper.",
            "Parse as `unknown`, then validate the shape before returning a `Shipment`.",
            "Parse as `object`, then spread its fields into an asserted `Shipment` result.",
            "Parse as `never`, then widen the result to the expected `Shipment` shape."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-exhaustive-never-l3-s2-q12",
        "topicId": "ts-exhaustive-never",
        "set": 2,
        "environment": "typescript",
        "code": "type ReviewStatus =\n  | { state: \"draft\" }\n  | { state: \"approved\"; reviewer: string }\n  | { state: \"blocked\"; reason: string };\nfunction badge(status: ReviewStatus): string {\n  switch (status.state) {\n    case \"draft\": return \"Edit\";\n    case \"approved\": return \"Publish\";\n    default: return \"Ready\";\n  }\n}\nconst moderation: ReviewStatus = { state: \"blocked\", reason: \"needs source\" };\nconsole.log(badge(moderation));",
        "check": "output()",
        "partA": {
          "ask": "A moderation panel adds a blocked status but retains `badge`. What does this file print? Answer with the exact output.",
          "accepted": [
            "Ready"
          ]
        },
        "partB": {
          "ask": "Which review change turns an omitted union case into a compiler error when `ReviewStatus` grows?",
          "options": [
            "Annotate the result as string and keep a shared default label for unhandled cases.",
            "Change the parameter to `Partial<ReviewStatus>` and check its state before the switch runs.",
            "Put the known labels in `Record<string, string>` and use a default for missing keys.",
            "Handle known cases, then assign the remaining `status` to a local variable of type `never`."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-utility-types-l3-s2-q13",
        "topicId": "ts-utility-types",
        "set": 2,
        "environment": "typescript",
        "code": "type Venue = {\n  id: string;\n  title: string;\n  seats: number;\n  address: { city: string };\n};\ntype VenueCreate = Omit<Venue, \"id\">;\ntype VenuePatch = Partial<Pick<Venue, \"title\" | \"seats\">>;\nconst submission: VenueCreate = {\n  title: \"Small hall\", seats: 40, address: { city: \"Harbor\" }\n};\nconst venue: Venue = { id: \"v7\", ...submission };\nconst patch: VenuePatch = { seats: 55 };\nconst revised = { ...venue, ...patch };\nconsole.log(revised.title, revised.seats, revised.address.city);",
        "check": "output()",
        "partA": {
          "ask": "A booking tool derives create and patch types from `Venue`. What does this file print? Answer with the exact output.",
          "accepted": [
            "Small hall 55 Harbor"
          ]
        },
        "partB": {
          "ask": "The create and edit contracts intentionally track the same `Venue` field types. Which approach best supports that policy?",
          "options": [
            "Write separate request types and reconcile matching fields during scheduled reviews.",
            "Accept `Record<string, unknown>` requests and document the expected relationships between fields.",
            "Derive request types with utility types so shared field changes propagate through them.",
            "Reuse the complete entity for requests and supply placeholders for excluded fields."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "When would separate create and patch request types be better than deriving them from `Venue`?",
          "keyPoints": [
            "External request contracts may evolve independently of `Venue`.",
            "Request fields may use different names or serialized types.",
            "Explicit mapping keeps persistence details out of public contracts.",
            "Separate types still require runtime validation of external input."
          ],
          "modelAnswer": "Separate request types are useful when the public API must stay stable while `Venue` changes. A create request might use an address identifier instead of the nested `address` object. Explicit mapping can then separate the request contract from the stored entity. External inputs still need runtime validation with either approach."
        }
      },
      {
        "id": "ts-generics-basics-l3-s2-q14",
        "topicId": "ts-generics-basics",
        "set": 2,
        "environment": "typescript",
        "code": "function rotateQueue<T>(queue: readonly T[]): T[] {\n  if (queue.length === 0) return [];\n  const [front, ...tail] = queue;\n  return [...tail, front];\n}\nconst lanes: readonly (\"urgent\" | \"normal\")[] = [\"urgent\", \"normal\"];\nconst reordered = rotateQueue(lanes);\nconst tokens = rotateQueue([10, 20, 30]);\nconsole.log(reordered.join(\"/\"));\nconsole.log(tokens.join(\"/\"));",
        "check": "output()",
        "partA": {
          "ask": "A queue panel uses `rotateQueue` for lane names and numeric tokens. What does this file print? Answer with the two exact output lines.",
          "accepted": [
            "normal/urgent\n20/30/10"
          ]
        },
        "partB": {
          "ask": "The same rotation must preserve element types for future queues of records too. Which API approach best fits?",
          "options": [
            "Keep a generic function that relates the input element type to the output element type.",
            "Use a union of the current array types and return their combined element union as an array.",
            "Add overloads for current element types and extend that list as new record types arrive.",
            "Accept an unknown array and return an unknown array for callers to narrow after rotation."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "When would overloads be better than the generic approach used by `rotateQueue`?",
          "keyPoints": [
            "Overloads describe a finite set of distinct supported call shapes.",
            "Different inputs may require different output structures.",
            "An implementation must validate and handle the supported cases.",
            "A generic is simpler when the same element relationship fits the calls."
          ],
          "modelAnswer": "Overloads fit a small set of supported inputs with distinct output shapes. For example, a queue API might return text for one input form and a structured summary for another. Its implementation must handle the cases described by those signatures. The generic approach fits `rotateQueue` because its element relationship is the same across calls."
        }
      },
      {
        "id": "ts-async-fetch-l3-s2-q15",
        "topicId": "ts-async-fetch",
        "set": 2,
        "environment": "typescript",
        "code": "type StockReply = { ok: true; count: number } | { ok: false; reason: string };\ntype StockResponse = { ok: boolean; json(): Promise<unknown> };\nasync function readStock(request: () => Promise<StockResponse>): Promise<StockReply> {\n  const response = await request();\n  if (!response.ok) return { ok: false, reason: \"status\" };\n  const payload = await response.json();\n  if (typeof payload !== \"object\" || payload === null || !(\"count\" in payload) ||\n      typeof payload.count !== \"number\") {\n    return { ok: false, reason: \"shape\" };\n  }\n  return { ok: true, count: payload.count };\n}\nasync function previewStock(): Promise<void> {\n  const reply = await readStock(async () => ({\n    ok: true, json: async () => ({ count: \"12\" })\n  }));\n  console.log(reply.ok ? reply.count : reply.reason);\n}\nvoid previewStock();",
        "check": "output()",
        "partA": {
          "ask": "A stock widget tests `readStock` with an injected response rather than a network request. What does this file print? Answer with the exact output.",
          "accepted": [
            "shape"
          ]
        },
        "partB": {
          "ask": "The widget should render status and validation failures inline while propagating request rejections to an outer boundary. Which contract fits?",
          "options": [
            "Reject for status and validation failures, and return a sentinel count for request rejections.",
            "Return a discriminated result for expected failures, and let request rejections propagate.",
            "Return an optional count for expected failures, and replace request rejections with zero.",
            "Return an `Error` object for expected failures, and catch request rejections as empty results."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "When would throwing for status or validation failures be better than returning the `StockReply` union? Explain how that changes the caller.",
          "keyPoints": [
            "Throwing suits a workflow with a shared exception boundary.",
            "Callers can use a success-shaped return instead of branching on `ok`.",
            "An async throw rejects the returned promise and needs handling.",
            "Thrown errors need narrowing because promise types do not specify a rejection type."
          ],
          "modelAnswer": "Throwing can fit a workflow where a shared boundary handles failed requests. A successful return can then contain the stock count without a `StockReply` branch at the call site. Throwing inside an async helper rejects its promise, so an awaiting caller or outer boundary must handle that rejection. The caught exception still needs narrowing because the promise type does not declare its rejection type."
        }
      },
      {
        "id": "ts-literal-const-l3-s3-q01",
        "topicId": "ts-literal-const",
        "set": 3,
        "environment": "typescript",
        "code": "type RoutePolicy = { cache: \"public\" | \"private\"; ttl: number };\nfunction registerRoute(path: string, policy: RoutePolicy): string {\n  return path + \":\" + policy.cache;\n}\nconst routeDefaults = { cache: \"private\", ttl: 60 };\nconst accountRoute = {\n  ...routeDefaults,\n  ttl: 0,\n};\nconst routeLabel = registerRoute(\"/account\", accountRoute);\nconsole.log(routeLabel);",
        "check": "errorLine()",
        "partA": {
          "ask": "The router registers an account page. What is the line number of the first compiler error? Answer with a line number, counting the first line as 1.",
          "accepted": [
            "10"
          ]
        },
        "partB": {
          "ask": "Which edit repairs registration while preserving the cache choices accepted by `registerRoute`?",
          "options": [
            "Change the `cache` field in `RoutePolicy` to a general string type.",
            "Add a string annotation to the `cache` field in `routeDefaults`.",
            "Apply a const assertion to the object that initializes `routeDefaults`.",
            "Replace the `cache` field in `RoutePolicy` with an optional string field."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step how the compiler types `routeDefaults`, spreads it into `accountRoute`, and checks `registerRoute`. Explain what a const assertion changes and whether it freezes an object at runtime.",
          "keyPoints": [
            "`routeDefaults.cache` widens to string because the property is mutable.",
            "The spread preserves that string type in `accountRoute.cache`.",
            "String is wider than the literal union in `RoutePolicy.cache`.",
            "A const assertion preserves literal types and adds readonly properties without runtime freezing."
          ],
          "modelAnswer": "The const binding of `routeDefaults` does not prevent mutation of its properties, so `routeDefaults.cache` is inferred as string. Spreading it into `accountRoute` carries that type forward. The call fails because `RoutePolicy.cache` accepts two particular strings rather than a general string. A const assertion on `routeDefaults` preserves the literal and makes its properties readonly in the type system, but does not freeze the object at runtime."
        }
      },
      {
        "id": "ts-tsconfig-l3-s3-q02",
        "topicId": "ts-tsconfig",
        "set": 3,
        "environment": "typescript",
        "code": "function formatCoupon(coupon) {\n  return coupon.trim();\n}\nfunction couponCaption(code: string | null): string {\n  return code.toUpperCase();\n}\ntry {\n  console.log(formatCoupon(\" sale \"), couponCaption(null));\n} catch (couponFailure) {\n  console.log(couponFailure.message);\n}",
        "check": "errorCount()",
        "partA": {
          "ask": "This coupon helper was moved from relaxed compiler settings to strict mode. How many compiler errors does this file have? Answer with an integer.",
          "accepted": [
            "3"
          ]
        },
        "partB": {
          "ask": "Which repair keeps strict checking useful for the coupon helper?",
          "options": [
            "Annotate `coupon` as string, handle a null `code`, and narrow `couponFailure` before reading its message.",
            "Annotate `coupon` as unknown, keep the direct call on `code`, and annotate `couponFailure` as unknown.",
            "Annotate `coupon` as string, make `code` optional, and leave the existing access to `couponFailure.message` intact.",
            "Annotate `coupon` as string, retain the nullable `code`, and give the catch binding a string annotation."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-async-fetch-l3-s3-q03",
        "topicId": "ts-async-fetch",
        "set": 3,
        "environment": "typescript",
        "code": "async function readInventory(): Promise<string> {\n  await Promise.resolve();\n  return \"stock:8\";\n}\nasync function readDelivery(): Promise<string> {\n  return \"eta:2\";\n}\nasync function shippingPreview(): Promise<void> {\n  const [deliveryText, inventoryText] = await Promise.all([\n    readInventory(), readDelivery(),\n  ]);\n  console.log(\"delivery=\" + deliveryText);\n  console.log(\"inventory=\" + inventoryText);\n}\nvoid shippingPreview();",
        "check": "output()",
        "partA": {
          "ask": "The shipping preview mixes up two labels. What exactly does this file print? Answer with two lines in output order.",
          "accepted": [
            "delivery=stock:8\ninventory=eta:2"
          ]
        },
        "partB": {
          "ask": "Which refactor makes the relationship between a shipping result and its label explicit at the consumer?",
          "options": [
            "Return a string array from a helper and sort its entries before the consumer prints the shipping labels.",
            "Return a string union from a helper and choose the shipping labels by checking the resolved string lengths.",
            "Return a joined string from a helper and split it into entries before the consumer prints the shipping labels.",
            "Return a named object from a helper and access its delivery and inventory fields when printing the shipping labels."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-react-props-events-hooks-l3-s3-q04",
        "topicId": "ts-react-props-events-hooks",
        "set": 3,
        "environment": "typescript",
        "code": "import type { ChangeEvent, ChangeEventHandler } from \"react\";\ntype SearchFieldProps = { onChange: ChangeEventHandler<HTMLInputElement> };\nconst searchHints: string[] = [];\nfunction recordSelection(selectionEvent: ChangeEvent<HTMLSelectElement>): void {\n  const optionText = selectionEvent.currentTarget.selectedOptions[0]?.text ?? \"\";\n  searchHints.push(optionText);\n}\nconst searchField: SearchFieldProps = {\n  onChange: recordSelection,\n};\nvoid searchField;",
        "check": "errorLine()",
        "partA": {
          "ask": "A search field receives a reused selection handler. What is the line number of the first compiler error? Answer with a line number, counting the first line as 1.",
          "accepted": [
            "9"
          ]
        },
        "partB": {
          "ask": "The search field must remain a text input and store its current text. Which edit fits that requirement?",
          "options": [
            "Keep `recordSelection` intact and annotate `searchField` with a select element event handler type instead.",
            "Give `recordSelection` an input change event parameter and push its `currentTarget.value` into `searchHints`.",
            "Give `recordSelection` a React keyboard event parameter and push its `currentTarget.value` into `searchHints`.",
            "Give `recordSelection` an input change event parameter and keep reading the selected options for `searchHints`."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-express-node-l3-s3-q05",
        "topicId": "ts-express-node",
        "set": 3,
        "environment": "typescript",
        "code": "import type { RequestHandler } from \"express\";\ntype InvoicePath = { invoiceId: string };\ntype InvoiceReply = { total: number };\ntype InvoiceBody = { amount: number };\nconst reviseInvoice: RequestHandler<InvoicePath, InvoiceReply, InvoiceBody> =\n  (invoiceRequest, invoiceResponse) => {\n    const invoiceKey = invoiceRequest.params.invoiceId;\n    const revisedTotal = invoiceRequest.params.amount + invoiceKey.length;\n    invoiceResponse.json({ total: revisedTotal });\n  };\nvoid reviseInvoice;",
        "check": "errorLine()",
        "partA": {
          "ask": "This invoice route uses typed path parameters, response and body. What is the line number of the first compiler error? Answer with a line number, counting the first line as 1.",
          "accepted": [
            "8"
          ]
        },
        "partB": {
          "ask": "The amount is supplied in the JSON request body. Which repair preserves the route contract?",
          "options": [
            "Add `amount` as a string field of `InvoicePath` and retain the current calculation.",
            "Read `amount` from `invoiceRequest.body` and validate incoming bodies at the boundary.",
            "Move `amount` into `InvoiceReply` and read it through the response object's locals.",
            "Change `InvoiceBody` into a number and then add `invoiceRequest.body` to `invoiceKey.length`."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-structural-typing-l3-s3-q06",
        "topicId": "ts-structural-typing",
        "set": 3,
        "environment": "typescript",
        "code": "type Tile = { heading: string };\nclass ForecastTile {\n  heading = \"Rain\";\n  temperature = 12;\n}\nconst forecastInstance = new ForecastTile();\nconst dashboardTile: Tile = forecastInstance;\ntype TileRenderer = (tile: Tile, position: number) => string;\nconst renderHeading = (tile: Tile): string => tile.heading;\nconst dashboardRenderer: TileRenderer = renderHeading;\nconst renderedHeading = dashboardRenderer(dashboardTile, 0);\nconst draftTile: Tile = { heading: renderedHeading, temperature: 14 };\nconsole.log(draftTile.heading);",
        "check": "errorLine()",
        "partA": {
          "ask": "The dashboard assigns a class instance, a callback and a fresh object literal. What is the line number of the first compiler error? Answer with a line number, counting the first line as 1.",
          "accepted": [
            "12"
          ]
        },
        "partB": {
          "ask": "The dashboard later needs to recognize `ForecastTile` instances at runtime. Which statement describes an appropriate check?",
          "options": [
            "Using `instanceof ForecastTile` compares the declared public fields with the fields currently stored on the object.",
            "Using `instanceof ForecastTile` checks whether the constructor name matches a name stored in the object's type.",
            "Using `instanceof ForecastTile` compares the object's serialized fields with a newly constructed class instance.",
            "Using `instanceof ForecastTile` checks the prototype chain rather than matching stored object field lists."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step why the assignments to `dashboardTile`, `dashboardRenderer` and `draftTile` receive their respective compiler results.",
          "keyPoints": [
            "The public shape of `ForecastTile` includes the required `Tile.heading`.",
            "A function can omit a trailing parameter it does not use.",
            "The fresh literal assigned to `draftTile` receives an excess property check.",
            "`temperature` is not declared in `Tile`."
          ],
          "modelAnswer": "The instance assigned to `dashboardTile` has the required `heading` property, so its extra public property does not prevent assignment. The function assigned to `dashboardRenderer` can accept the first argument and leave the extra argument unused. The assignment to `draftTile` directly supplies a fresh object literal, which gets an excess property check. Its `temperature` property is not in `Tile`, so that assignment produces the first error."
        }
      },
      {
        "id": "ts-template-literal-types-l3-s3-q07",
        "topicId": "ts-template-literal-types",
        "set": 3,
        "environment": "typescript",
        "code": "type SwitchPrefix = \"on\" | \"off\";\ntype TransportCommand = \"go\" | \"stop\";\ntype TransportKey = `${SwitchPrefix}${Capitalize<TransportCommand>}`;\nconst transportBindings: Record<TransportKey, number> = {\n  onGo: 1, onStop: 2, offGo: 3, offStop: 4,\n};\nfunction bindingRank(binding: TransportKey): number {\n  return transportBindings[binding];\n}\nconsole.log(bindingRank(\"offStop\"));",
        "check": "typeOf('TransportKey')",
        "partA": {
          "ask": "What is the type of `TransportKey` as the compiler prints it? Answer with the string literal union.",
          "accepted": [
            "\"onGo\" | \"onStop\" | \"offGo\" | \"offStop\"",
            "'onGo' | 'onStop' | 'offGo' | 'offStop'"
          ]
        },
        "partB": {
          "ask": "A transport command arrives as an untrusted string. How should a handler obtain a usable `TransportKey`?",
          "options": [
            "Check the incoming string against the supported keys, then narrow it before calling the lookup function.",
            "Apply the `Capitalize` type utility to the incoming string before sending it to the lookup function.",
            "Annotate the incoming string as `TransportKey` at the boundary to establish its runtime membership.",
            "Convert the incoming string into a string object so the lookup can inspect its type members."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-returntype-awaited-l3-s3-q08",
        "topicId": "ts-returntype-awaited",
        "set": 3,
        "environment": "typescript",
        "code": "async function quoteParking(hours: number) {\n  if (hours < 0) return undefined;\n  const hourlyRate = await Promise.resolve(3);\n  return hours * hourlyRate;\n}\ntype ParkingArgs = Parameters<typeof quoteParking>;\ntype ParkingResult = Awaited<ReturnType<typeof quoteParking>>;\nconst parkingArgs: ParkingArgs = [-1];\nasync function parkingPreview(): Promise<void> {\n  const parkingResult: ParkingResult = await quoteParking(...parkingArgs);\n  console.log(parkingResult ?? \"invalid duration\");\n}\nvoid parkingPreview();",
        "check": "typeOf('ParkingResult')",
        "partA": {
          "ask": "What is the type of `ParkingResult` as the compiler prints it? Answer with the type.",
          "accepted": [
            "number | undefined"
          ]
        },
        "partB": {
          "ask": "What does `Parameters` provide when defining `ParkingArgs` for a function wrapper?",
          "options": [
            "It produces a union of result types that the wrapped function may return.",
            "It produces an object of fields read inside the wrapped function body.",
            "It produces a tuple of argument types accepted by the wrapped function.",
            "It produces an array of runtime arguments from the wrapped function's latest call."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-overloads-l3-s3-q09",
        "topicId": "ts-overloads",
        "set": 3,
        "environment": "typescript",
        "code": "type ReportOptions = { format: string };\ntype CsvOptions = { format: \"csv\" };\nfunction buildReport(options: ReportOptions): string;\nfunction buildReport(options: CsvOptions): Uint8Array;\nfunction buildReport(options: ReportOptions): string | Uint8Array {\n  if (options.format === \"csv\") {\n    return new TextEncoder().encode(\"total,7\");\n  }\n  return \"total:7\";\n}\nconst reportOptions: CsvOptions = { format: \"csv\" };\nconst reportPayload = buildReport(reportOptions);\nconsole.log(typeof reportPayload);",
        "check": "typeOf('reportPayload')",
        "partA": {
          "ask": "What static type does the call give `reportPayload`? Answer with the type as the compiler prints it, rather than the runtime output.",
          "accepted": [
            "string"
          ]
        },
        "partB": {
          "ask": "What obligation does the implementation signature of `buildReport` have relative to its overload signatures?",
          "options": [
            "It must accommodate the inputs and outputs described by the overloads within a compatible implementation.",
            "It must add a public call signature that callers can select after checking the declared overloads.",
            "It must generate a runtime dispatch table that chooses the implementation for the declared overloads.",
            "It must check the returned object at runtime against the return type of the selected overload."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-generics-basics-l3-s3-q10",
        "topicId": "ts-generics-basics",
        "set": 3,
        "environment": "typescript",
        "code": "function restorePlaylist<Restored>(encodedPlaylist: string): Restored {\n  return JSON.parse(encodedPlaylist) as Restored;\n}\nconst playlistTracks = restorePlaylist<string[]>('{\"length\":2}');\nconsole.log(playlistTracks.length);\ntry {\n  console.log(playlistTracks.join(\",\"));\n} catch {\n  console.log(\"not a track list\");\n}",
        "check": "output()",
        "partA": {
          "ask": "The saved playlist has an object shape instead of an array. What exactly does the file print? Answer with two lines in output order.",
          "accepted": [
            "2\nnot a track list"
          ]
        },
        "partB": {
          "ask": "What should `restorePlaylist` do to justify the type promised to its caller?",
          "options": [
            "Constrain `Restored` to object and return the parsed result after applying the same type assertion.",
            "Accept a decoder from unknown to `Restored` and return the result after the decoder validates it.",
            "Return a promise of `Restored` and resolve it with the parsed result after the JSON parsing finishes.",
            "Make the encoded text generic as well and return the parsed result after linking the type parameters."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-classes-l3-s3-q11",
        "topicId": "ts-classes",
        "set": 3,
        "environment": "typescript",
        "code": "class UploadLedger {\n  private readonly completedNames: string[] = [];\n  finishUpload(filename: string): void {\n    this.completedNames.push(filename);\n  }\n  snapshot(): string[] {\n    return this.completedNames;\n  }\n  count(): number { return this.completedNames.length; }\n}\nconst uploadLedger = new UploadLedger();\nuploadLedger.finishUpload(\"cover.png\");\nconst uploadSnapshot = uploadLedger.snapshot();\nuploadSnapshot.length = 0;\nconsole.log(uploadLedger.count(), uploadSnapshot.length);",
        "check": "output()",
        "partA": {
          "ask": "An upload screen clears its supposed snapshot. What exactly does the file print? Answer with the single output line.",
          "accepted": [
            "0 0"
          ]
        },
        "partB": {
          "ask": "Callers need a mutable snapshot whose edits cannot alter the ledger's stored array. Which change meets that requirement?",
          "options": [
            "Give `snapshot` a readonly array return type and return `completedNames` directly to its callers.",
            "Use an ECMAScript private field for `completedNames` and keep returning its array from `snapshot`.",
            "Freeze `completedNames` inside `snapshot` and assert that the frozen result is a mutable string array.",
            "Return a new array containing the strings in `completedNames` when `snapshot` is called."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-strict-null-l3-s3-q12",
        "topicId": "ts-strict-null",
        "set": 3,
        "environment": "typescript",
        "code": "type OfficeRoom = { roomCode: string; floor: number };\nconst officeRooms: OfficeRoom[] = [{ roomCode: \"east\", floor: 2 }];\nfunction findOfficeRoom(roomCode: string): OfficeRoom {\n  return officeRooms.find(room => room.roomCode === roomCode)!;\n}\nconst requestedRoom = findOfficeRoom(\"west\");\nconst roomFloor = requestedRoom?.floor ?? 0;\nconsole.log(roomFloor);\nconsole.log(requestedRoom === undefined);",
        "check": "output()",
        "partA": {
          "ask": "The office directory has no room with the requested code. What exactly does the file print? Answer with two lines in output order.",
          "accepted": [
            "0\ntrue"
          ]
        },
        "partB": {
          "ask": "The office directory should let callers choose how to handle a missing room. Which contract fits that requirement?",
          "options": [
            "Keep the existing `OfficeRoom` return type and apply a second non-null assertion inside `findOfficeRoom`.",
            "Return `Partial<OfficeRoom>` and replace a failed search with an empty object inside `findOfficeRoom`.",
            "Return `OfficeRoom | undefined` and remove the non-null assertion currently inside `findOfficeRoom`.",
            "Keep the existing `OfficeRoom` return annotation and substitute the first registered room following misses."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-discriminated-unions-l3-s3-q13",
        "topicId": "ts-discriminated-unions",
        "set": 3,
        "environment": "typescript",
        "code": "type SearchRequest =\n  | { phase: \"idle\" }\n  | { phase: \"loading\"; previousHits: number }\n  | { phase: \"ready\"; hits: number }\n  | { phase: \"failed\"; explanation: string };\nfunction requestCaption(request: SearchRequest): string {\n  if (request.phase === \"ready\") return request.hits + \" matches\";\n  if (request.phase === \"failed\") return request.explanation;\n  return request.phase === \"loading\"\n    ? \"refreshing \" + request.previousHits : \"start a search\";\n}\nconst searchRequest: SearchRequest = { phase: \"loading\", previousHits: 4 };\nconsole.log(requestCaption(searchRequest));",
        "check": "output()",
        "partA": {
          "ask": "What exactly does this request-state approach print for `searchRequest`? Answer with the single output line.",
          "accepted": [
            "refreshing 4"
          ]
        },
        "partB": {
          "ask": "A search screen has exclusive phases with different required payloads. Which state model fits that situation, and why?",
          "options": [
            "Use separate phase booleans because their combinations document which payload fields are required in a phase.",
            "Use a phase enum and optional payload fields because the enum links a phase to its required payload fields.",
            "Use a common payload with string keys because the key lookup establishes which fields belong to a phase.",
            "Use a union tagged by phase because its branches associate a phase with the payload required in that phase."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "When would separate boolean fields be a better model than the exclusive phases of `SearchRequest`? Explain the choice step by step using independent UI flags as an example.",
          "keyPoints": [
            "Separate booleans suit independent facts rather than mutually exclusive phases.",
            "Several independent UI flags can validly be true at the same time.",
            "A union suits payload requirements that change with a phase.",
            "Independent flags can coexist with the phase union in a larger state object."
          ],
          "modelAnswer": "Start by asking whether the facts can be true independently. Flags for an expanded filter panel and visible search tips can validly be true together, so separate booleans describe them well. The phases of `SearchRequest` instead determine which payload is required, so a tagged union captures that relationship. A larger screen state can keep those independent flags alongside `SearchRequest`."
        }
      },
      {
        "id": "ts-type-guards-l3-s3-q14",
        "topicId": "ts-type-guards",
        "set": 3,
        "environment": "typescript",
        "code": "type SeatOffer = { seats: number };\nfunction isSeatOffer(proposal: unknown): proposal is SeatOffer {\n  return typeof proposal === \"object\" && proposal !== null\n    && \"seats\" in proposal && typeof proposal.seats === \"number\"\n    && Number.isInteger(proposal.seats) && proposal.seats >= 0;\n}\nconst seatProposals: unknown[] = [\n  { seats: 0 }, { seats: -1 }, { seats: \"2\" }, null,\n];\nconst seatResults = seatProposals.map(proposal =>\n  isSeatOffer(proposal) ? \"accepted:\" + proposal.seats : \"rejected\"\n);\nconsole.log(seatResults.join(\"|\"));",
        "check": "output()",
        "partA": {
          "ask": "A booking form checks outside input with a handwritten guard. What exactly does this file print? Answer with the single output line.",
          "accepted": [
            "accepted:0|rejected|rejected|rejected"
          ]
        },
        "partB": {
          "ask": "For a small stable input shape, why choose a handwritten guard like `isSeatOffer`?",
          "options": [
            "It keeps a small boundary check local while letting branches handle accepted and rejected input explicitly.",
            "It derives the runtime boundary checks from the declared type while letting branches process accepted input.",
            "It collects structured field errors for nested inputs while letting branches handle rejected input explicitly.",
            "It converts outside input into the declared shape while letting branches work with transformed input."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "When would a schema be better than `isSeatOffer`? Explain step by step what changes as the input grows and which validation responsibilities remain.",
          "keyPoints": [
            "Schemas suit larger nested inputs with reusable validation rules.",
            "Schema libraries can provide structured errors and inferred types.",
            "Handwritten predicates require the author to keep runtime checks aligned with the promised type.",
            "Domain constraints still need to be expressed and failures handled."
          ],
          "modelAnswer": "A local guard is manageable while the boundary has a few simple checks. As the input grows into nested forms with shared rules, a schema can make those rules easier to reuse and provide field errors. Type inference from the schema can reduce drift between runtime validation and static types compared with maintaining `isSeatOffer` by hand. The schema must still encode domain constraints, and the caller must handle validation failures."
        }
      },
      {
        "id": "ts-react-context-reducer-l3-s3-q15",
        "topicId": "ts-react-context-reducer",
        "set": 3,
        "environment": "typescript",
        "code": "import { createContext, useContext } from \"react\";\nimport type { Dispatch } from \"react\";\ntype ReadingState = { fontSize: number };\ntype ReadingAction = { type: \"resize\"; pixels: number } | { type: \"reset\" };\nfunction readingReducer(state: ReadingState, action: ReadingAction): ReadingState {\n  switch (action.type) {\n    case \"resize\": return { ...state, fontSize: action.pixels };\n    case \"reset\": return { fontSize: 16 };\n  }\n}\ntype ReadingStore = { state: ReadingState; dispatch: Dispatch<ReadingAction> };\nconst ReadingContext = createContext<ReadingStore | null>(null);\nfunction useReadingStore(): ReadingStore {\n  const readingStore = useContext(ReadingContext);\n  if (readingStore === null) throw new Error(\"Reading provider missing\");\n  return readingStore;\n}\nconst restoredReading = readingReducer({ fontSize: 20 }, { type: \"reset\" });\nvoid restoredReading;\nvoid useReadingStore;",
        "check": "compiles()",
        "partA": {
          "ask": "Does this typed context and reducer approach compile under strict mode? The hook is defined but not called. Answer yes or no.",
          "accepted": [
            "yes"
          ]
        },
        "partB": {
          "ask": "Many distant reading controls share settings and dispatch the same transitions. Which approach fits that situation, and why?",
          "options": [
            "Keep a local state copy in distant controls because their independent state copies synchronize through common initial settings.",
            "Provide state and dispatch through context because distant controls can share transitions without passing props through intermediate components.",
            "Use a mutable module object because changes to its stored fields schedule subscribed React components to render with new settings.",
            "Pass a ref through context because changing its current property broadcasts updated settings to the consuming reading controls."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "When would lifting state and passing props be better than the context approach shown by `ReadingContext`? Explain the choice step by step, including how you would choose the state owner.",
          "keyPoints": [
            "Lifted state fits a small nearby group of consumers.",
            "Place the state in their nearest suitable shared ancestor.",
            "Props make dependencies explicit without a provider and consumer hook.",
            "A reducer can still manage state even when it is passed through props."
          ],
          "modelAnswer": "First identify the components that need the settings. If they form a small nearby group, put the state in their nearest suitable shared ancestor and pass settings and callbacks through props. That makes dependencies easy to follow without adding a provider or a hook such as `useReadingStore`. The ancestor can still use `readingReducer`, since reducer logic does not require context."
        }
      }
  ],
};
