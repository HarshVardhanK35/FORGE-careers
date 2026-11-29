// TypeScript, level 2 (intermediate): 3 sets of 18 questions, two ideas in each snippet (one TypeScript file per question, compiled in strict mode).
// Written with Codex, then checked: every hidden `check` was run with the TypeScript compiler (version 5.9; the compile-based answers
// were also run with version 7.0) and equals one of the accepted answers; the answer options were balanced so that neither their length
// nor their wording gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const TYPESCRIPT_LEVEL_2: QuestionBank = {
  skillId: "typescript",
  level: 2,
  questions: [
      {
        "id": "ts-unions-narrowing-l2-s1-q01",
        "topicId": "ts-unions-narrowing",
        "set": 1,
        "environment": "typescript",
        "code": "function showCartCount(cartCount: 0 | 2 | undefined) {\n  if (cartCount) {\n    const visibleCount = cartCount;\n    console.log(visibleCount);\n  } else {\n    console.log(\"hidden\");\n  }\n}\nshowCartCount(0);\nshowCartCount(2);",
        "check": "output()",
        "partA": {
          "ask": "What does this file print? Answer with the two output lines in order.",
          "accepted": [
            "hidden\n2"
          ]
        },
        "partB": {
          "ask": "What role does a union type have in a function parameter?",
          "options": [
            "It packages the listed alternatives into separate arguments at runtime.",
            "It converts incoming arguments into the first alternative's type.",
            "It describes an argument that can belong to a listed alternative type.",
            "It combines the listed alternatives into an intersection of their types."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step how the two calls choose a branch, and give the type of `visibleCount`.",
          "keyPoints": [
            "Zero is falsy, so the first call enters the else branch.",
            "The truthiness check removes zero and undefined from the true branch.",
            "The type of `visibleCount` is the numeric literal 2.",
            "The second call prints 2 after the first call prints hidden."
          ],
          "modelAnswer": "The first call passes zero, which is falsy, so it prints hidden. In the true branch, the check has excluded zero and undefined from `cartCount`. That leaves the numeric literal type 2 for `visibleCount`. The second call passes 2, enters that branch, and prints 2."
        }
      },
      {
        "id": "ts-discriminated-unions-l2-s1-q02",
        "topicId": "ts-discriminated-unions",
        "set": 1,
        "environment": "typescript",
        "code": "type PlaylistAction =\n  | { kind: \"append\"; track: string }\n  | { kind: \"clear\" };\nfunction reducePlaylist(tracks: string[], action: PlaylistAction) {\n  switch (action.kind) {\n    case \"append\":\n      return [...tracks, action.track];\n  }\n  return tracks;\n}\nconst playlistAfter = reducePlaylist([\"intro\"], { kind: \"clear\" });\nconsole.log(playlistAfter.join(\",\"));",
        "check": "output()",
        "partA": {
          "ask": "What does this file print? Answer with the single output line.",
          "accepted": [
            "intro"
          ]
        },
        "partB": {
          "ask": "Why might a reducer return an array built with spread syntax?",
          "options": [
            "It builds a new array without changing the supplied array.",
            "It gives the supplied array a separate readonly type annotation.",
            "It freezes the supplied array before creating the next state.",
            "It links the new array's length to the supplied array's length."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step what happens to the clear action and why the function still compiles.",
          "keyPoints": [
            "The union permits an action whose `kind` is clear.",
            "The switch handles append but has no clear case.",
            "The return after the switch supplies a result for the unhandled case.",
            "There is no exhaustiveness assertion, so the original tracks are returned."
          ],
          "modelAnswer": "The call supplies the clear variant of `PlaylistAction`. Its `kind` does not match the append case, so execution continues past the switch. The final return supplies the original `tracks`, which still contains intro. The function compiles because that return supplies a valid result and no exhaustiveness assertion requires the missing case."
        }
      },
      {
        "id": "ts-strict-null-l2-s1-q03",
        "topicId": "ts-strict-null",
        "set": 1,
        "environment": "typescript",
        "code": "interface FormSettings {\n  help?: { caption: string | null };\n}\nfunction readFormCaption(settings: FormSettings | undefined) {\n  const formCaption = settings?.help?.caption ?? \"No hint\";\n  return formCaption;\n}",
        "check": "typeOf(\"formCaption\")",
        "partA": {
          "ask": "What is the inferred type of `formCaption`? Answer with the type as the compiler prints it.",
          "accepted": [
            "string"
          ]
        },
        "partB": {
          "ask": "What does a postfix non-null assertion on an expression do?",
          "options": [
            "It inserts a runtime check that throws for a missing result.",
            "It provides a default expression when the result is missing.",
            "It makes the containing property required in its declaration.",
            "It excludes null and undefined from the expression's static type."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-generic-constraints-l2-s1-q04",
        "topicId": "ts-generic-constraints",
        "set": 1,
        "environment": "typescript",
        "code": "function keepJob<T extends { title: string }>(posting: T): T {\n  return posting;\n}\nconst chosenJob = keepJob({ title: \"Tester\", remote: true });\nconst remoteFlag = chosenJob.remote;",
        "check": "typeOf(\"remoteFlag\")",
        "partA": {
          "ask": "What is the inferred type of `remoteFlag`? Answer with the type as the compiler prints it.",
          "accepted": [
            "boolean"
          ]
        },
        "partB": {
          "ask": "How can a caller supply a generic function's type argument?",
          "options": [
            "By adding a matching property to the function's prototype object.",
            "By placing a type in angle brackets before the call's arguments.",
            "By putting a type name in a string before the call's arguments.",
            "By assigning a type alias to the function's runtime name property."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-keyof-typeof-indexed-l2-s1-q05",
        "topicId": "ts-keyof-typeof-indexed",
        "set": 1,
        "environment": "typescript",
        "code": "const ticketPrices = { standard: 15, balcony: 28 } as const;\ntype TicketKind = keyof typeof ticketPrices;\nconst selectedKind = \"balcony\" satisfies TicketKind;\ntype SelectedPrice = (typeof ticketPrices)[typeof selectedKind];",
        "check": "typeOf(\"SelectedPrice\")",
        "partA": {
          "ask": "What type does `SelectedPrice` resolve to? Answer with the type as the compiler prints it.",
          "accepted": [
            "28"
          ]
        },
        "partB": {
          "ask": "How do a type-position typeof query and the runtime typeof operator differ?",
          "options": [
            "The query extracts a static type; the operator produces a runtime string.",
            "The query reads a runtime string; the operator constructs a static interface.",
            "The query enumerates stored keys; the operator produces their literal union.",
            "The query copies an object's fields; the operator freezes the object's shape."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-structural-typing-l2-s1-q06",
        "topicId": "ts-structural-typing",
        "set": 1,
        "environment": "typescript",
        "code": "interface ParcelLabel { trackingCode: string }\nclass ParcelScanner {\n  trackingCode = \"PK-7\";\n  scan() { return this.trackingCode.toLowerCase(); }\n}\nfunction printParcel(label: ParcelLabel) {\n  console.log(label.trackingCode);\n}\nconst parcelScanner = new ParcelScanner();\nprintParcel(parcelScanner);\nconsole.log(parcelScanner.scan());",
        "check": "compiles()",
        "partA": {
          "ask": "Does this file compile without errors in strict mode? Answer yes or no.",
          "accepted": [
            "yes"
          ]
        },
        "partB": {
          "ask": "What does an implements clause check on a class declaration?",
          "options": [
            "It copies the interface's member implementations onto the class prototype.",
            "It installs the interface as a runtime base class for constructed objects.",
            "It checks the class instance against the interface's required member types.",
            "It adds the interface's optional members to objects constructed by the class."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-any-unknown-never-l2-s1-q07",
        "topicId": "ts-any-unknown-never",
        "set": 1,
        "environment": "typescript",
        "code": "function rejectSensor(): never {\n  throw new Error(\"Invalid sensor\");\n}\nfunction formatSensor(reading: unknown) {\n  if (typeof reading === \"number\") {\n    return reading.toFixed(1);\n  }\n  if (reading === null) rejectSensor();\n  return reading.toUpperCase();\n}",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line is the first compiler error? Count the first line as 1 and answer with a line number.",
          "accepted": [
            "9"
          ]
        },
        "partB": {
          "ask": "What does a never return type describe for a function?",
          "options": [
            "The function completes with an undefined result for its caller.",
            "The function defers producing its result until a later promise settles.",
            "The function returns a result that needs a guard before use.",
            "The function has no normal completion path back to its caller."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-react-context-reducer-l2-s1-q08",
        "topicId": "ts-react-context-reducer",
        "set": 1,
        "environment": "typescript",
        "code": "import type { Reducer } from \"react\";\ntype PanelState = { open: boolean };\ntype PanelAction = { type: \"show\" } | { type: \"hide\" };\nconst panelReducer: Reducer<PanelState, PanelAction> = (panel, command) => {\n  switch (command.type) {\n    case \"show\":\n      return { open: true };\n    default: {\n      const unhandledPanel: never = command;\n      return panel;\n    }\n  }\n};",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line is the first compiler error? Count the import as line 1 and answer with a line number.",
          "accepted": [
            "9"
          ]
        },
        "partB": {
          "ask": "What role does dispatch play when a reducer is used with React state?",
          "options": [
            "It replaces the reducer function with a supplied state object's methods.",
            "It submits an action for the reducer to calculate the next state.",
            "It exposes the reducer's local variables to the component's event handlers.",
            "It converts the component's current state into a context provider object."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step how the switch narrows `command`, why the assignment fails, and how to handle the missing case.",
          "keyPoints": [
            "The reducer receives a `PanelAction` and must return `PanelState`.",
            "The show case returns, leaving the hide variant in the default branch.",
            "The remaining hide variant cannot be assigned to never.",
            "A hide case returning an object with `open` set to false completes the switch."
          ],
          "modelAnswer": "The `Reducer` annotation types `panel` as `PanelState`, `command` as `PanelAction`, and the return as `PanelState`. The show case returns, so `command` in the default branch is the hide variant. That object cannot be assigned to never, causing the error at `unhandledPanel`. Add a hide case returning an object with `open` set to false, and the default branch becomes unreachable for the declared actions."
        }
      },
      {
        "id": "ts-async-fetch-l2-s1-q09",
        "topicId": "ts-async-fetch",
        "set": 1,
        "environment": "typescript",
        "code": "async function loadForecast(): Promise<number> {\n  const forecastText = await Promise.resolve(\"18\");\n  return forecastText;\n}\ntype ForecastResult = Awaited<ReturnType<typeof loadForecast>>;",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line is the first compiler error? Count the first line as 1 and answer with a line number.",
          "accepted": [
            "3"
          ]
        },
        "partB": {
          "ask": "What happens when an exception escapes from an async function?",
          "options": [
            "The returned promise fulfills with the exception as a result.",
            "The returned promise stays pending until the caller retries it.",
            "The returned promise rejects with that exception as its reason.",
            "The returned promise resolves to the function's previous result."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step why the return is invalid, what `ForecastResult` resolves to, and one repair that keeps the declared return type.",
          "keyPoints": [
            "Awaiting the resolved string gives `forecastText` the type string.",
            "The declared promise requires a number as the fulfilled result.",
            "The declared signature makes `ForecastResult` resolve to number.",
            "Returning Number applied to `forecastText` satisfies the declared return type."
          ],
          "modelAnswer": "Awaiting the promise produces a string, so `forecastText` has type string. The declared `Promise<number>` result requires the returned expression to supply a number, so the return fails. `ReturnType` reads the declared function signature, and `Awaited` unwraps its promise, giving `ForecastResult` the type number. Returning `Number` applied to `forecastText` repairs the mismatch while keeping the declared return type."
        }
      },
      {
        "id": "ts-function-types-l2-s1-q10",
        "topicId": "ts-function-types",
        "set": 1,
        "environment": "typescript",
        "code": "type BadgeFormatter = (caption: string, prefix?: string) => string;\nconst formatBadge: BadgeFormatter = (caption, prefix) => {\n  const prefixSize = prefix?.length ?? 0;\n  return prefixSize + caption.length;\n};",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line is the first compiler error? Count the first line as 1 and answer with a line number.",
          "accepted": [
            "2"
          ]
        },
        "partB": {
          "ask": "How does an optional parameter differ from a required parameter whose type includes undefined?",
          "options": [
            "The optional parameter may be omitted; the required one needs an argument position.",
            "The optional parameter gets a default string; the required one gets a number.",
            "The optional parameter is removed from emitted code; the required one remains available.",
            "The optional parameter checks the argument at runtime; the required one checks its name."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-types-inference-l2-s1-q11",
        "topicId": "ts-types-inference",
        "set": 1,
        "environment": "typescript",
        "code": "const roomMode = \"quiet\";\nconst roomSettings = { mode: roomMode, seats: 4 };\nroomSettings.mode = \"busy\";\nroomSettings.seats = \"six\";",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line is the first compiler error? Count the first line as 1 and answer with a line number.",
          "accepted": [
            "4"
          ]
        },
        "partB": {
          "ask": "What does the satisfies operator do to a configuration expression?",
          "options": [
            "It emits a validator that checks the configuration during execution.",
            "It converts the configuration's property contents to the target type.",
            "It replaces the configuration's properties with runtime type labels.",
            "It checks compatibility without replacing the expression's resulting type."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-type-vs-interface-l2-s1-q12",
        "topicId": "ts-type-vs-interface",
        "set": 1,
        "environment": "typescript",
        "code": "interface RecipeCard { title: string }\ninterface RecipeCard { minutes: number }\nconst soupCard: RecipeCard = { title: \"Soup\", minutes: 20 };\nconst breadCard: RecipeCard = { title: \"Bread\" };",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line is the first compiler error? Count the first line as 1 and answer with a line number.",
          "accepted": [
            "4"
          ]
        },
        "partB": {
          "ask": "Which statement describes a use of a type alias beyond naming an object shape?",
          "options": [
            "It generates a runtime constructor from a declared object type.",
            "It can give a shared name to a union of primitive literal types.",
            "It can attach runtime methods to a declared primitive literal type.",
            "It can create a runtime namespace holding the members of a union."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-generic-functions-interfaces-l2-s1-q13",
        "topicId": "ts-generic-functions-interfaces",
        "set": 1,
        "environment": "typescript",
        "code": "interface UndoStack<T> {\n  push(entry: T): void;\n  pop(): T | undefined;\n}\nfunction makeUndoStack<T>(): UndoStack<T> {\n  const history: T[] = [];\n  return {\n    push(entry) { history.push(entry); },\n    pop() { return history.pop(); }\n  };\n}\nconst undoHistory = makeUndoStack<string>();\nundoHistory.push(\"rename\");\nconst lastEdit = undoHistory.pop();\nundoHistory.push(404);",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line is the first compiler error? Count the first line as 1 and answer with a line number.",
          "accepted": [
            "15"
          ]
        },
        "partB": {
          "ask": "How does a generic interface differ from an interface with a generic method?",
          "options": [
            "Its type argument is selected per instance type rather than per method call.",
            "Its type argument becomes a runtime field rather than a compile-time parameter.",
            "Its type argument changes with stored entries rather than with type declarations.",
            "Its type argument supplies a method body rather than describing member types."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-enums-alternatives-l2-s1-q14",
        "topicId": "ts-enums-alternatives",
        "set": 1,
        "environment": "typescript",
        "code": "enum MuseumZone {\n  Lobby = \"lobby\",\n  Roof = \"roof\"\n}\ntype TourStop = \"lobby\" | \"gallery\";\nfunction enterTour(stop: TourStop) { console.log(stop); }\nconsole.log(MuseumZone.Lobby);\nenterTour(MuseumZone.Lobby);\nenterTour(MuseumZone.Roof);",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line is the first compiler error? Count the first line as 1 and answer with a line number.",
          "accepted": [
            "9"
          ]
        },
        "partB": {
          "ask": "How does a regular string enum differ from a string literal union at runtime?",
          "options": [
            "The enum becomes a validation function; the union becomes a lookup table.",
            "The enum becomes a constructor function; the union becomes a string array.",
            "The enum emits an object of named members; the union has no emitted value.",
            "The enum emits a reverse lookup table; the union emits a list of its strings."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-overloads-l2-s1-q15",
        "topicId": "ts-overloads",
        "set": 1,
        "environment": "typescript",
        "code": "function formatRoute(route: string): string;\nfunction formatRoute(route: number): string;\nfunction formatRoute(route: string): string {\n  return route.trim();\n}\nconst routeLabel = formatRoute(12);",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line is the first compiler error? Count the first overload as line 1 and answer with a line number.",
          "accepted": [
            "2"
          ]
        },
        "partB": {
          "ask": "Why can overloads be useful for a function with several input forms?",
          "options": [
            "They generate separate runtime implementations selected by argument types.",
            "They relate particular input types to corresponding result types for callers.",
            "They add runtime validation of the inputs before the function body executes.",
            "They store input type names on results for inspection by the calling code."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-mapped-types-l2-s1-q16",
        "topicId": "ts-mapped-types",
        "set": 1,
        "environment": "typescript",
        "code": "interface SearchFilters { city: string; limit: number }\ntype FilterGetters<T> = {\n  [K in keyof T as `get${Capitalize<K & string>}`]: () => T[K]\n};\ntype CityReader = FilterGetters<SearchFilters>[\"getCity\"];",
        "check": "typeOf(\"CityReader\")",
        "partA": {
          "ask": "What type does `CityReader` resolve to? Answer with the type as the compiler prints it.",
          "accepted": [
            "() => string"
          ]
        },
        "partB": {
          "ask": "What does the optional modifier in a mapped type control?",
          "options": [
            "Whether generated properties receive default values during execution.",
            "Whether generated properties are copied from a prototype at runtime.",
            "Whether generated properties accept assignments of unknown types.",
            "Whether generated properties may be absent from a matching object."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-classes-l2-s1-q17",
        "topicId": "ts-classes",
        "set": 1,
        "environment": "typescript",
        "code": "class PrinterBase {\n  protected inkLevel = 60;\n}\nclass OfficePrinter extends PrinterBase {\n  status() { return this.inkLevel > 10 ? \"ready\" : \"low\"; }\n}\nconst officePrinter = new OfficePrinter();\nconsole.log(officePrinter.status());\nconsole.log(officePrinter.inkLevel);",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line is the first compiler error? Count the first line as 1 and answer with a line number.",
          "accepted": [
            "9"
          ]
        },
        "partB": {
          "ask": "What distinguishes a static method from an instance method on a class?",
          "options": [
            "It is accessed through the class rather than through a constructed instance.",
            "It receives its own instance as an implicit argument during a call.",
            "It stores a separate function copy inside a constructed instance's fields.",
            "It runs as part of constructing an instance before the constructor body."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-unions-narrowing-l2-s1-q18",
        "topicId": "ts-unions-narrowing",
        "set": 1,
        "environment": "typescript",
        "code": "function scheduleReminder(reminder: { message?: string }) {\n  if (reminder.message !== undefined) {\n    const delays = [0, 5];\n    delays.forEach(() => {\n      console.log(reminder.message.toUpperCase());\n    });\n  }\n}\nscheduleReminder({ message: \"Stand up\" });",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line is the first compiler error? Count the first line as 1 and answer with a line number.",
          "accepted": [
            "5"
          ]
        },
        "partB": {
          "ask": "What is a user-defined type predicate used for?",
          "options": [
            "It converts a checked object into the target shape during execution.",
            "It adds missing fields to a checked object before returning its boolean result.",
            "It communicates a boolean test's narrowing relationship to the compiler.",
            "It stores a runtime type label on the object supplied to the function."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-unions-narrowing-l2-s2-q01",
        "topicId": "ts-unions-narrowing",
        "set": 2,
        "environment": "typescript",
        "code": "function queueCaption(panel: { caption: string | number }) {\n  if (typeof panel.caption === \"string\") {\n    return () => panel.caption.toUpperCase();\n  }\n  return () => \"untitled\";\n}",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the first compiler error occur? Count the first line as 1. Answer with a line number.",
          "accepted": [
            "3"
          ]
        },
        "partB": {
          "ask": "What does a discriminant contribute to a union of object types?",
          "options": [
            "It merges variant properties into one shared mutable object type.",
            "It converts variant objects into instances of one common superclass.",
            "It identifies object variants through a shared literal property.",
            "It gives variant objects separate prototype chains during execution."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-type-guards-l2-s2-q02",
        "topicId": "ts-type-guards",
        "set": 2,
        "environment": "typescript",
        "code": "function assertTicket(ticket: unknown): asserts ticket is string {\n  if (typeof ticket !== \"string\") throw new Error(\"invalid\");\n}\nfunction admit(candidate: unknown) {\n  try {\n    assertTicket(candidate);\n    console.log(candidate.toUpperCase());\n  } catch {\n    console.log(\"rejected\");\n  }\n}\nadmit(12);\nadmit(\"balcony\");",
        "check": "output()",
        "partA": {
          "ask": "What does this file print? Answer with the two output lines in order.",
          "accepted": [
            "rejected\nBALCONY"
          ]
        },
        "partB": {
          "ask": "How does a type predicate differ from a plain boolean return annotation?",
          "options": [
            "It connects a boolean result to narrowing of an argument.",
            "It attaches a runtime type tag to the returned boolean result.",
            "It converts the argument to match the tested type at runtime.",
            "It stores the tested type in a property on the function object."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step how `assertTicket` affects control flow and the two calls to `admit`.",
          "keyPoints": [
            "`assertTicket` throws when `ticket` is not a string.",
            "A returning call to `assertTicket` narrows `candidate` to string.",
            "The numeric argument reaches the catch block and prints rejected.",
            "The string argument reaches `toUpperCase` and prints BALCONY."
          ],
          "modelAnswer": "The first call to `admit` passes a number, so `assertTicket` throws. The catch block prints rejected. In the second call, `assertTicket` returns normally and its assertion signature narrows `candidate` to string. The call to `toUpperCase` then prints BALCONY."
        }
      },
      {
        "id": "ts-strict-null-l2-s2-q03",
        "topicId": "ts-strict-null",
        "set": 2,
        "environment": "typescript",
        "code": "function loadBadge(): { label: string } | null {\n  return null;\n}\nconst badge = loadBadge();\ntry {\n  console.log(badge!.label);\n} catch (failure) {\n  console.log(failure instanceof TypeError ? \"missing badge\" : \"other\");\n}",
        "check": "output()",
        "partA": {
          "ask": "What does this file print? Answer with the single output line.",
          "accepted": [
            "missing badge"
          ]
        },
        "partB": {
          "ask": "What is the purpose of the nullish coalescing operator?",
          "options": [
            "It chooses a fallback when the left operand is a falsy primitive.",
            "It fills in absent fields by changing the source object itself.",
            "It checks nested field access before it evaluates the full expression.",
            "It chooses a fallback when the left operand is either null or undefined."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-generics-basics-l2-s2-q04",
        "topicId": "ts-generics-basics",
        "set": 2,
        "environment": "typescript",
        "code": "function firstEntry<T>(entries: T[]): T | undefined {\n  return entries[0];\n}\nconst mixedEntry = firstEntry([\"draft\", 7]);\nconst numericEntry = firstEntry<number>([\"draft\", 7]);",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the first compiler error occur? Count the first line as 1. Answer with a line number.",
          "accepted": [
            "5"
          ]
        },
        "partB": {
          "ask": "What does a constraint on a generic type parameter describe?",
          "options": [
            "A runtime type conversion applied before the generic function executes.",
            "A structural requirement that a supplied type argument must meet.",
            "A fixed return type shared by distinct generic function calls.",
            "A default argument inserted when a function call omits a parameter."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step how inference gives the type of `mixedEntry` and why the call producing `numericEntry` fails.",
          "keyPoints": [
            "The mixed array leads to string | number for `T` in the first call.",
            "The return annotation adds undefined to the type of `mixedEntry`.",
            "The explicit number argument fixes `T` for the second call.",
            "The string element violates the second call's number array parameter."
          ],
          "modelAnswer": "The first call infers string | number for `T` from the mixed array. The return annotation makes `mixedEntry` have type string | number | undefined. The second call explicitly fixes `T` to number, so its argument must be a number array. Its string element causes the error on line 5."
        }
      },
      {
        "id": "ts-keyof-typeof-indexed-l2-s2-q05",
        "topicId": "ts-keyof-typeof-indexed",
        "set": 2,
        "environment": "typescript",
        "code": "function readField<T, K extends keyof T>(record: T, field: K): T[K] {\n  return record[field];\n}\nconst vacancy = { title: \"Editor\", salary: 60 };\nconst salary = readField(vacancy, \"salary\");\nconst office = readField(vacancy, \"office\");",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the first compiler error occur? Count the first line as 1. Answer with a line number.",
          "accepted": [
            "6"
          ]
        },
        "partB": {
          "ask": "What does the type query `typeof vacancy` represent?",
          "options": [
            "The runtime string describing the object category of `vacancy`.",
            "The union of property names currently enumerable on `vacancy`.",
            "The constructor function used to create the object in `vacancy`.",
            "The static object type inferred for the declaration of `vacancy`."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-utility-types-l2-s2-q06",
        "topicId": "ts-utility-types",
        "set": 2,
        "environment": "typescript",
        "code": "type AlertSettings = { email?: boolean; sms?: boolean };\nfunction saveAlerts(settings: Required<AlertSettings>) {\n  return settings.email && settings.sms;\n}\nconst draftAlerts: AlertSettings = { email: true };\nsaveAlerts({ email: draftAlerts.email ?? false });",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the first compiler error occur? Count the first line as 1. Answer with a line number.",
          "accepted": [
            "6"
          ]
        },
        "partB": {
          "ask": "What does the utility type Partial do to an object type?",
          "options": [
            "It removes properties with undefined in their declared types.",
            "It makes the properties readonly in the resulting object type.",
            "It makes the properties optional in the resulting object type.",
            "It selects properties with names matching a supplied key union."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-any-unknown-never-l2-s2-q07",
        "topicId": "ts-any-unknown-never",
        "set": 2,
        "environment": "typescript",
        "code": "const legacyTotal: any = 42;\nconst checkedTotal: unknown = legacyTotal;\ntry {\n  console.log(legacyTotal.toUpperCase());\n} catch {\n  console.log(\"legacy failed\");\n}\nif (typeof checkedTotal === \"number\") {\n  console.log(checkedTotal.toFixed(1));\n}",
        "check": "output()",
        "partA": {
          "ask": "What does this file print? Answer with the two output lines in order.",
          "accepted": [
            "legacy failed\n42.0"
          ]
        },
        "partB": {
          "ask": "What does the type never describe in a function's return annotation?",
          "options": [
            "A function that cannot complete by returning to its caller.",
            "A function whose result has not yet received a concrete type.",
            "A function whose returned result may be null or undefined.",
            "A function whose caller is expected to discard its result."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-react-props-events-hooks-l2-s2-q08",
        "topicId": "ts-react-props-events-hooks",
        "set": 2,
        "environment": "typescript",
        "code": "import { useState } from \"react\";\nfunction useSeatCount() {\n  const [seats, setSeats] = useState(2);\n  setSeats(previous => previous + 1);\n  setSeats(\"3\");\n  return seats;\n}",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the first compiler error occur? Count the first line as 1. Answer with a line number.",
          "accepted": [
            "5"
          ]
        },
        "partB": {
          "ask": "What does a React event handler's event type describe?",
          "options": [
            "The HTML text that React inserts for the handler's return result.",
            "The event object and element types available within the handler.",
            "The component state fields that React updates after the event.",
            "The browser event names that React registers during initial rendering."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step how `seats` and `setSeats` get their types and why one setter call fails.",
          "keyPoints": [
            "The numeric initializer makes `seats` a number.",
            "`setSeats` has type Dispatch<SetStateAction<number>> from React.",
            "The updater receives `previous` as number and returns number.",
            "The string argument is neither a number nor a valid updater function."
          ],
          "modelAnswer": "The call to `useState` infers number from its initializer, so `seats` has type number. React gives `setSeats` the type Dispatch<SetStateAction<number>>, which accepts a number or a function from number to number. The first updater receives `previous` as number and returns a number. The second setter call supplies a string and fails on line 5."
        }
      },
      {
        "id": "ts-async-fetch-l2-s2-q09",
        "topicId": "ts-async-fetch",
        "set": 2,
        "environment": "typescript",
        "code": "async function fetchChecked<T>(checkPayload: (payload: unknown) => T): Promise<T> {\n  const response: unknown = { count: \"6\" };\n  return checkPayload(response);\n}\nfunction checkStock(payload: unknown): number {\n  if (typeof payload !== \"object\" || payload === null || !(\"count\" in payload)) {\n    throw new Error(\"bad stock\");\n  }\n  if (typeof payload.count !== \"string\") throw new Error(\"bad count\");\n  return Number(payload.count);\n}\nasync function reportStock() {\n  const stock = await fetchChecked(checkStock);\n  console.log(stock + 1);\n}\nvoid reportStock();",
        "check": "output()",
        "partA": {
          "ask": "What does this file print? Answer with the single output line.",
          "accepted": [
            "7"
          ]
        },
        "partB": {
          "ask": "What happens when a check function throws inside an async helper?",
          "options": [
            "The helper's returned promise rejects with the thrown error.",
            "The helper's returned promise fulfills with the thrown error.",
            "The helper returns the thrown error instead of a promise.",
            "The helper returns undefined after the thrown error is logged."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-errors-validation-l2-s2-q10",
        "topicId": "ts-errors-validation",
        "set": 2,
        "environment": "typescript",
        "code": "import { z } from \"zod\";\nconst parcelSchema = z.object({ weight: z.number().positive() });\ntype Parcel = z.infer<typeof parcelSchema>;\nconst rawParcel = { weight: \"4\" };\nconst parcelResult = parcelSchema.safeParse(rawParcel);\nif (parcelResult.success) {\n  const shipped: Parcel = parcelResult.data;\n  console.log(shipped.weight + 1);\n} else {\n  console.log(\"invalid\", parcelResult.error.issues.length);\n}",
        "check": "output()",
        "partA": {
          "ask": "What does this file print? Answer with the single output line.",
          "accepted": [
            "invalid 1"
          ]
        },
        "partB": {
          "ask": "What is the purpose of a schema refinement in Zod?",
          "options": [
            "To turn schema property names into optional object properties.",
            "To replace a schema's inferred type with an unrelated annotation.",
            "To convert failed validation results into successful parse results.",
            "To add a validation condition beyond the underlying type check."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step how `Parcel` is inferred and how `parcelResult` determines the output.",
          "keyPoints": [
            "`Parcel` is inferred as { weight: number }.",
            "`rawParcel` supplies a string for `weight` without numeric coercion.",
            "`safeParse` returns a failure result containing one validation issue.",
            "Checking `success` narrows `parcelResult` to the appropriate branch."
          ],
          "modelAnswer": "The inferred type `Parcel` is { weight: number }, while the schema also requires a positive number at runtime. The `weight` in `rawParcel` is a string, and the schema does not coerce it. The call to `safeParse` returns a failure result with one validation issue. The check of `success` selects the else branch, which prints invalid 1."
        }
      },
      {
        "id": "ts-primitives-arrays-tuples-l2-s2-q11",
        "topicId": "ts-primitives-arrays-tuples",
        "set": 2,
        "environment": "typescript",
        "code": "function describeStop(stop: [string, number?]) {\n  const [station, platform] = stop;\n  const sign = station + \" / \" + (platform ?? \"pending\");\n  return sign;\n}",
        "check": "typeOf(\"platform\")",
        "partA": {
          "ask": "What is the inferred type of `platform`? Answer with the type as the compiler prints it.",
          "accepted": [
            "number | undefined",
            "undefined | number"
          ]
        },
        "partB": {
          "ask": "What does a readonly tuple type restrict?",
          "options": [
            "Assignments through tuple properties and nested object fields.",
            "Assignments through other references to the original array.",
            "Assignments through the tuple reference's indexed positions.",
            "Assignments to variables receiving elements from the tuple."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-literal-const-l2-s2-q12",
        "topicId": "ts-literal-const",
        "set": 2,
        "environment": "typescript",
        "code": "const brushModes = [\"ink\", \"wash\"] as const;\ntype BrushMode = typeof brushModes[number];\nfunction chooseBrush(mode: BrushMode) {\n  return mode.toUpperCase();\n}\nchooseBrush(\"ink\");\nchooseBrush(\"chalk\");",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the first compiler error occur? Count the first line as 1. Answer with a line number.",
          "accepted": [
            "7"
          ]
        },
        "partB": {
          "ask": "What does the satisfies operator do when checking an expression?",
          "options": [
            "It converts the expression into an instance of the target type.",
            "It checks type compatibility and retains the inferred expression type.",
            "It replaces the expression's inferred type with the target type.",
            "It adds runtime validation code based on the target type's shape."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-tsconfig-l2-s2-q13",
        "topicId": "ts-tsconfig",
        "set": 2,
        "environment": "typescript",
        "code": "type Message = { body: string };\ntype PriorityMessage = Message & { priority: number };\nfunction sendBatch(deliver: (message: Message) => void) {\n  deliver({ body: \"ready\" });\n}\nconst priorityDelivery = (message: PriorityMessage) => {\n  console.log(message.priority.toFixed());\n};\nsendBatch(priorityDelivery);",
        "check": "compiles()",
        "partA": {
          "ask": "Does this file compile in strict mode? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "What does the noEmit compiler option control?",
          "options": [
            "It skips dependency checking while generating application output.",
            "It removes type annotations while preserving JavaScript output.",
            "It suppresses generated output while preserving type checking.",
            "It suppresses diagnostic output while preserving generated files."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-callbacks-this-l2-s2-q14",
        "topicId": "ts-callbacks-this",
        "set": 2,
        "environment": "typescript",
        "code": "function readPoints(this: { points: number }, bonus: number) {\n  return this.points + bonus;\n}\nconst scoreboard = { points: 8 };\nconst arrowPoints = (this: { points: number }) => 0;\nconsole.log(readPoints.call(scoreboard, 2));",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the first compiler error occur? Count the first line as 1. Answer with a line number.",
          "accepted": [
            "5"
          ]
        },
        "partB": {
          "ask": "What does binding `readPoints` to `scoreboard` produce?",
          "options": [
            "A new callable function with `scoreboard` fixed as its later call receiver.",
            "A numeric result computed with `scoreboard` as the call receiver.",
            "An updated `scoreboard` object that holds the called function body.",
            "An arrow function with `scoreboard` stored in its enclosing lexical scope."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-returntype-awaited-l2-s2-q15",
        "topicId": "ts-returntype-awaited",
        "set": 2,
        "environment": "typescript",
        "code": "function schedule(at?: number, ...days: number[]) {\n  return Promise.resolve({ at, days });\n}\ntype ScheduleArgs = Parameters<typeof schedule>;\nconst morning: ScheduleArgs = [undefined, 1, 3];",
        "check": "typeOf(\"ScheduleArgs\")",
        "partA": {
          "ask": "What type does the compiler print for `ScheduleArgs`? Include the tuple's parameter labels. Answer with the type as the compiler prints it.",
          "accepted": [
            "[at?: number | undefined, ...days: number[]]",
            "[at?: number, ...days: number[]]"
          ]
        },
        "partB": {
          "ask": "What does Awaited model when applied to a promise type?",
          "options": [
            "The argument list accepted by a promise's executor function.",
            "The rejection reason declared by the promise's catch handler.",
            "The elapsed duration before the promise settles at runtime.",
            "The resolved type obtained by recursively unwrapping promises."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-conditional-infer-l2-s2-q16",
        "topicId": "ts-conditional-infer",
        "set": 2,
        "environment": "typescript",
        "code": "type SplitSize<T> = T extends string ? \"text\" : \"other\";\ntype WholeSize<T> = [T] extends [string] ? \"text\" : \"other\";\ntype SplitResult = SplitSize<string | number>;\ntype WholeResult = WholeSize<string | number>;\nconst splitResult: SplitResult = \"text\";\nconst wholeResult: WholeResult = \"other\";",
        "check": "typeOf(\"SplitResult\")",
        "partA": {
          "ask": "What type does the compiler print for `SplitResult`? Answer with the type as the compiler prints it.",
          "accepted": [
            "\"text\" | \"other\"",
            "\"other\" | \"text\"",
            "'text' | 'other'",
            "'other' | 'text'"
          ]
        },
        "partB": {
          "ask": "What role does infer play in a conditional type?",
          "options": [
            "It evaluates a runtime expression to decide which type to return.",
            "It captures part of a matched type for use in the true branch.",
            "It converts a failed match into the default for its type constraint.",
            "It declares a type parameter for calls to a generic function."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-template-literal-types-l2-s2-q17",
        "topicId": "ts-template-literal-types",
        "set": 2,
        "environment": "typescript",
        "code": "type PlayerEvent = \"play\" | \"pause\";\ntype PlayerHandlers = {\n  [E in PlayerEvent as `on${Capitalize<E>}`]: () => void;\n};\nconst playerHandlers: PlayerHandlers = {\n  onPlay: () => console.log(\"playing\")\n};",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the first compiler error occur? Count the first line as 1. Answer with a line number.",
          "accepted": [
            "5"
          ]
        },
        "partB": {
          "ask": "What does an indexed access type retrieve from an object type?",
          "options": [
            "The property type associated with a specified key type.",
            "The runtime property descriptor associated with a named key.",
            "The ordered list of property keys stored on the object.",
            "The object type remaining after a property is removed."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-strict-null-l2-s2-q18",
        "topicId": "ts-strict-null",
        "set": 2,
        "environment": "typescript",
        "code": "function formatAddress(envelope: { destination?: { city?: string } }) {\n  if (envelope.destination) {\n    const destination = envelope.destination;\n    if (destination.city) {\n      console.log(destination.city.toUpperCase());\n    }\n    return destination.city.toUpperCase();\n  }\n  return \"no address\";\n}",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the first compiler error occur? Count the first line as 1. Answer with a line number.",
          "accepted": [
            "7"
          ]
        },
        "partB": {
          "ask": "What does an optional parameter annotation permit at a call site?",
          "options": [
            "The caller may pass null without adding null to the parameter type.",
            "The caller may move the argument to a different parameter position.",
            "The caller may omit the argument or explicitly pass undefined.",
            "The caller may replace the argument with an empty object literal."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-type-guards-l2-s3-q01",
        "topicId": "ts-type-guards",
        "set": 3,
        "environment": "typescript",
        "code": "type Parcel = { stamp: string } | { stamp: number } | { slot: boolean };\nfunction hasTextStamp(parcel: Parcel): parcel is { stamp: string } {\n  return \"stamp\" in parcel && typeof parcel.stamp === \"string\";\n}\nfunction routeParcel(parcel: Parcel) {\n  if (hasTextStamp(parcel)) {\n    return parcel.stamp.toUpperCase();\n  } else {\n    const remaining = parcel;\n    return remaining;\n  }\n}",
        "check": "typeOf(\"remaining\")",
        "partA": {
          "ask": "What is the type of `remaining` in the false branch? Answer with the type as the compiler prints it.",
          "accepted": [
            "{ stamp: number; } | { slot: boolean; }",
            "{ slot: boolean; } | { stamp: number; }"
          ]
        },
        "partB": {
          "ask": "How does the property-existence operator used in `hasTextStamp` treat inherited properties?",
          "options": [
            "It checks enumerable properties on the object itself.",
            "It checks non-null properties on the object itself.",
            "It checks the object and its prototype chain.",
            "It checks callable properties on the prototype chain."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step how `hasTextStamp` narrows `parcel` and how the false branch determines `remaining`.",
          "keyPoints": [
            "The property-existence test permits access to `stamp`.",
            "The runtime type test checks whether `stamp` is a string.",
            "The predicate identifies the string-bearing member of `Parcel`.",
            "The false branch retains the numeric `stamp` and boolean `slot` members."
          ],
          "modelAnswer": "The property-existence test first checks whether `parcel` has `stamp`. Short-circuit evaluation then permits the runtime type test on that property. The predicate tells the compiler that a true result identifies the string-bearing member of `Parcel`. A false result excludes that member, so `remaining` can have a numeric `stamp` or a boolean `slot`."
        }
      },
      {
        "id": "ts-discriminated-unions-l2-s3-q02",
        "topicId": "ts-discriminated-unions",
        "set": 3,
        "environment": "typescript",
        "code": "type SearchState =\n  | { phase: \"loading\" }\n  | { phase: \"success\"; matches: string[] }\n  | { phase: \"error\"; message: string };\nconst searchState: SearchState = {\n  phase: \"success\",\n  message: \"No connection\"\n};",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the first compiler error occur? Answer with a line number, counting the first line as 1.",
          "accepted": [
            "7"
          ]
        },
        "partB": {
          "ask": "What distinguishes a union type from an intersection type?",
          "options": [
            "A union accepts alternatives; an intersection combines requirements.",
            "A union merges requirements; an intersection accepts alternatives.",
            "A union models inheritance; an intersection models property omission.",
            "A union changes runtime objects; an intersection changes their prototypes."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-generics-basics-l2-s3-q03",
        "topicId": "ts-generics-basics",
        "set": 3,
        "environment": "typescript",
        "code": "function project<T, R>(entries: T[], convert: (entry: T) => R): R[] {\n  return entries.map(convert);\n}\nconst playlistLengths = project([\"intro\", \"encore\"], title => title.length);",
        "check": "typeOf(\"playlistLengths\")",
        "partA": {
          "ask": "What is the inferred type of `playlistLengths`? Answer with the type as the compiler prints it.",
          "accepted": [
            "number[]",
            "Array<number>"
          ]
        },
        "partB": {
          "ask": "What is the role of type parameters such as `T` and `R` when the file runs?",
          "options": [
            "They build constructor objects that callbacks inspect at runtime.",
            "They attach type metadata that array methods inspect during execution.",
            "They generate validation branches that inspect arguments during execution.",
            "They guide static checking and are erased from the emitted JavaScript."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step how the call to `project` determines `T`, `R`, and the type of `playlistLengths`.",
          "keyPoints": [
            "The string array argument infers `T` as string.",
            "The callback parameter `title` is contextually typed as string.",
            "The numeric result of `title.length` infers `R` as number.",
            "The return type substitutes number into the array of `R`."
          ],
          "modelAnswer": "The first argument makes `T` string because its elements are strings. That gives the callback parameter `title` a contextual string type. The callback returns `title.length`, so `R` is inferred as number. Substituting that result into the return type makes `playlistLengths` an array of numbers."
        }
      },
      {
        "id": "ts-generic-constraints-l2-s3-q04",
        "topicId": "ts-generic-constraints",
        "set": 3,
        "environment": "typescript",
        "code": "function readTicket<T extends { code: string } = { code: number }>(ticket: T) {\n  return ticket.code;\n}\nconst ticketCode = readTicket({ code: \"BALCONY\", row: 4 });",
        "check": "compiles()",
        "partA": {
          "ask": "Does this whole file compile, including the declaration of `readTicket` and its call? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "What does supplying an explicit type argument to a generic function do?",
          "options": [
            "It supplies a constructor that converts the argument before the call.",
            "It specifies a type parameter instead of leaving it to inference.",
            "It adds a runtime tag identifying the returned object's type.",
            "It creates an overload that is available to subsequent function calls."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-utility-types-l2-s3-q05",
        "topicId": "ts-utility-types",
        "set": 3,
        "environment": "typescript",
        "code": "type Cart = { shipping: { city: string }; total: number };\nconst cart: Readonly<Cart> = { shipping: { city: \"Northport\" }, total: 25 };\ncart.shipping.city = \"Westhaven\";",
        "check": "compiles()",
        "partA": {
          "ask": "Does the whole file compile after the assignment to `cart.shipping.city`? Answer yes or no.",
          "accepted": [
            "yes"
          ]
        },
        "partB": {
          "ask": "What does a readonly array type provide to a function receiving an existing array?",
          "options": [
            "A separate array copy whose entries are frozen before function execution.",
            "A runtime proxy that rejects writes from references outside the function.",
            "A static view that prevents array mutation through the typed reference.",
            "A tuple type recording the array length when the function is called."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-structural-typing-l2-s3-q06",
        "topicId": "ts-structural-typing",
        "set": 3,
        "environment": "typescript",
        "code": "declare const receiptBrand: unique symbol;\ntype ReceiptId = string & { readonly [receiptBrand]: true };\nfunction archiveReceipt(receiptId: ReceiptId) { return receiptId.length; }\nconst scannedReceipt = \"R-42\";\narchiveReceipt(scannedReceipt);",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the first compiler error occur? Answer with a line number, counting the first line as 1.",
          "accepted": [
            "5"
          ]
        },
        "partB": {
          "ask": "What does the unique symbol type contribute when used for a property key?",
          "options": [
            "It makes the property enumerable through the object's string key list.",
            "It provides a string label that structural compatibility can compare.",
            "It stores the property's declared type in emitted runtime metadata.",
            "It provides a distinct key identity for that particular symbol declaration."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-react-props-events-hooks-l2-s3-q07",
        "topicId": "ts-react-props-events-hooks",
        "set": 3,
        "environment": "typescript",
        "code": "import type { MouseEventHandler } from \"react\";\nconst pressCheckout: MouseEventHandler<HTMLButtonElement> = event => {\n  event.currentTarget.disabled = true;\n};\nconst checkoutPanel: { onClick: MouseEventHandler<HTMLDivElement> } = {\n  onClick: pressCheckout\n};",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the first compiler error occur? Answer with a line number, counting the first line as 1.",
          "accepted": [
            "6"
          ]
        },
        "partB": {
          "ask": "In a React event handler, what does `event.currentTarget` represent?",
          "options": [
            "The element whose handler is currently processing the event.",
            "The deepest descendant where the browser event originally began.",
            "The parent element that will next receive the bubbling event.",
            "The component instance that created the event listener function."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-react-context-reducer-l2-s3-q08",
        "topicId": "ts-react-context-reducer",
        "set": 3,
        "environment": "typescript",
        "code": "import { useState } from \"react\";\nfunction useLocalStorage<T>(key: string, initial: T): [T, (next: T) => void] {\n  const [stored, setStored] = useState<T>(() => initial);\n  const save = (next: T) => {\n    localStorage.setItem(key, JSON.stringify(next));\n    setStored(next);\n  };\n  return [stored, save];\n}\nfunction ReadingTabs() {\n  const [activeTab, changeTab] = useLocalStorage(\"reading-tab\", 1);\n  return activeTab;\n}",
        "check": "typeOf(\"changeTab\")",
        "partA": {
          "ask": "What is the inferred type of `changeTab` inside `ReadingTabs`? Answer with the type as the compiler prints it.",
          "accepted": [
            "(next: number) => void"
          ]
        },
        "partB": {
          "ask": "Why does `useState` accept a function such as the initializer inside `useLocalStorage`?",
          "options": [
            "It registers a state observer that runs after committed component updates.",
            "It defers computing the initial state until React initializes that state.",
            "It registers a cleanup callback for the state owner's removal from the tree.",
            "It turns the initial state into an updater for subsequent setter calls."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step how the call to `useLocalStorage` determines the tuple type and the type of `changeTab`.",
          "keyPoints": [
            "The initial numeric argument infers `T` as number.",
            "The declared return type is a two-element tuple.",
            "The second tuple position is a function accepting the inferred `T`.",
            "Destructuring binds `changeTab` to that second position."
          ],
          "modelAnswer": "The numeric initial argument makes `T` number. The declared tuple return type therefore contains a number followed by a function accepting a number. Destructuring binds `activeTab` to the first position and `changeTab` to the second. The explicit tuple annotation keeps the positions distinct, so `changeTab` has a function type returning void."
        }
      },
      {
        "id": "ts-errors-validation-l2-s3-q09",
        "topicId": "ts-errors-validation",
        "set": 3,
        "environment": "typescript",
        "code": "import { z } from \"zod\";\nconst bookingSchema = z.object({\n  seats: z.number(),\n  note: z.string().optional()\n});\ntype Booking = z.infer<typeof bookingSchema>;\ntype BookingNote = Booking[\"note\"];",
        "check": "typeOf(\"BookingNote\")",
        "partA": {
          "ask": "What type does `BookingNote` resolve to? Answer with the type as the compiler prints it.",
          "accepted": [
            "string | undefined",
            "undefined | string"
          ]
        },
        "partB": {
          "ask": "How does Zod's safe parsing API report a validation failure to its caller?",
          "options": [
            "It resolves a promise containing a replacement for the invalid input.",
            "It returns the original input with invalid properties removed from it.",
            "It throws a syntax exception before returning the validation result.",
            "It returns a discriminated result containing information about validation issues."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step how `bookingSchema` determines `Booking` and then `BookingNote`.",
          "keyPoints": [
            "The schema requires numeric `seats`.",
            "The optional string schema allows `note` to be absent or undefined.",
            "The schema inference produces the corresponding object type `Booking`.",
            "Indexing `Booking` by `note` includes string and undefined."
          ],
          "modelAnswer": "The object schema requires numeric `seats` and gives `note` an optional string schema. Schema inference turns that description into the object type `Booking`. Because `note` may be missing or undefined, reading its type must account for undefined. The indexed access defining `BookingNote` therefore produces the union of string and undefined."
        }
      },
      {
        "id": "ts-function-types-l2-s3-q10",
        "topicId": "ts-function-types",
        "set": 3,
        "environment": "typescript",
        "code": "function fareLabel(zone = \"local\") {\n  return zone.toUpperCase();\n}\nconst kioskLabel: typeof fareLabel = (zone: string) => zone.toLowerCase();",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the first compiler error occur? Answer with a line number, counting the first line as 1.",
          "accepted": [
            "4"
          ]
        },
        "partB": {
          "ask": "How could a type alias capture the return type of `fareLabel`?",
          "options": [
            "Read the length property from `fareLabel` to infer its return type.",
            "Apply InstanceType to the function type obtained from `fareLabel`.",
            "Apply ReturnType to the type of `fareLabel` to extract its result type.",
            "Call `fareLabel` directly inside a type alias to capture its returned type."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-object-types-l2-s3-q11",
        "topicId": "ts-object-types",
        "set": 3,
        "environment": "typescript",
        "code": "type Listing = { address: { city: string; country?: string }; rent: number };\nconst listing: Listing = {\n  address: {\n    city: \"Lakeside\",\n    country: \"Coastland\",\n    postcode: \"LX4\"\n  },\n  rent: 900\n};",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the first compiler error occur? Answer with a line number, counting the first line as 1.",
          "accepted": [
            "6"
          ]
        },
        "partB": {
          "ask": "What does the question mark on `country` communicate in the nested object type?",
          "options": [
            "The property may be omitted from a compatible object.",
            "The property accepts null when supplied with the object.",
            "The property is excluded when the object is serialized.",
            "The property becomes immutable once the object is assigned."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-modules-declarations-l2-s3-q12",
        "topicId": "ts-modules-declarations",
        "set": 3,
        "environment": "typescript",
        "code": "export {};\ndeclare const releaseLabel: string;\ntry {\n  console.log(releaseLabel.toUpperCase());\n} catch (problem) {\n  console.log(problem instanceof ReferenceError ? \"missing\" : \"other\");\n}",
        "check": "output()",
        "partA": {
          "ask": "What does the file print when run on its own? Answer with the exact output text, without quotes.",
          "accepted": [
            "missing"
          ]
        },
        "partB": {
          "ask": "What role does the empty export statement at the start of this file serve?",
          "options": [
            "It exports local declarations as the module's default export.",
            "It contributes the file's declarations to the shared global type scope.",
            "It marks this file as a module with its own local declaration scope.",
            "It loads the file's declarations from an external ambient type package."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-exhaustive-never-l2-s3-q13",
        "topicId": "ts-exhaustive-never",
        "set": 3,
        "environment": "typescript",
        "code": "type GateMode = \"open\" | \"closed\";\nfunction assertNever(unexpected: never): never {\n  throw new Error(\"Unsupported gate mode\");\n}\nfunction gateLabel(mode: GateMode): string {\n  switch (mode) {\n    case \"open\": return \"Enter\";\n    case \"closed\": return \"Wait\";\n    default: return assertNever(mode);\n  }\n}\ntry {\n  console.log(gateLabel(\"jammed\" as GateMode));\n} catch (failure) {\n  console.log(failure instanceof Error ? failure.message : \"Unknown failure\");\n}",
        "check": "output()",
        "partA": {
          "ask": "What does the file print? Answer with the exact output text, without quotes.",
          "accepted": [
            "Unsupported gate mode"
          ]
        },
        "partB": {
          "ask": "Which statement describes void as the return type of a callback?",
          "options": [
            "It means the callback must throw before reaching its final statement.",
            "It means the caller does not use a result from that callback invocation.",
            "It means the callback must return null before reaching its final statement.",
            "It means the caller must await completion before continuing execution."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-assertions-satisfies-l2-s3-q14",
        "topicId": "ts-assertions-satisfies",
        "set": 3,
        "environment": "typescript",
        "code": "const dispatchStages = [\"queued\", \"sent\"] as const satisfies readonly string[];\ntype DispatchStage = typeof dispatchStages[number];",
        "check": "typeOf(\"DispatchStage\")",
        "partA": {
          "ask": "What type does `DispatchStage` resolve to? Answer with the type as the compiler prints it.",
          "accepted": [
            "\"queued\" | \"sent\"",
            "'queued' | 'sent'",
            "\"sent\" | \"queued\"",
            "'sent' | 'queued'",
            "\"queued\" | 'sent'",
            "'queued' | \"sent\"",
            "\"sent\" | 'queued'",
            "'sent' | \"queued\""
          ]
        },
        "partB": {
          "ask": "What does the type-query form of typeof do when applied to `dispatchStages`?",
          "options": [
            "It refers to the variable's static type in a type expression.",
            "It evaluates the variable and returns a runtime type-name string.",
            "It constructs a new array with copies of the variable's entries.",
            "It validates the variable's entries against a runtime type schema."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-express-node-l2-s3-q15",
        "topicId": "ts-express-node",
        "set": 3,
        "environment": "typescript",
        "code": "import type { ErrorRequestHandler } from \"express\";\nconst reportFailure: ErrorRequestHandler = (fault, request, response, next) => {\n  if (response.headersSent) {\n    next(fault);\n    return;\n  }\n  if (fault instanceof Error) {\n    response.status(500).json({ message: fault.message });\n    return;\n  }\n  next(fault);\n};",
        "check": "compiles()",
        "partA": {
          "ask": "Does the whole file compile with strict checking? Answer yes or no.",
          "accepted": [
            "yes"
          ]
        },
        "partB": {
          "ask": "In an Express middleware callback, what does calling `next` without an argument normally do?",
          "options": [
            "It finishes the response by sending the status code currently selected.",
            "It repeats the current middleware using the request's latest properties.",
            "It starts a new request using the remaining registered route handlers.",
            "It passes control onward through the middleware stack for the current request."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-generics-basics-l2-s3-q16",
        "topicId": "ts-generics-basics",
        "set": 3,
        "environment": "typescript",
        "code": "type Sleeve<T> = { content: T };\nfunction identity<T>(input: T): T { return input; }\nfunction wrap<T>(supply: T): Sleeve<T> {\n  return { content: identity(supply) };\n}\nconst sealed = wrap([12, \"bolt\"]);\nconst packed = sealed.content;",
        "check": "typeOf(\"packed\")",
        "partA": {
          "ask": "What is the inferred type of `packed`? Answer with the type as the compiler prints it.",
          "accepted": [
            "(string | number)[]",
            "(number | string)[]",
            "Array<string | number>",
            "Array<number | string>"
          ]
        },
        "partB": {
          "ask": "How does a generic identity signature differ from a signature using unknown for its parameter and return?",
          "options": [
            "It converts the argument into a runtime representation of its inferred type.",
            "It preserves the static type relationship between argument and result types.",
            "It creates a distinct JavaScript function body for the inferred argument type.",
            "It checks the argument's structure against a generated runtime schema."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-utility-types-l2-s3-q17",
        "topicId": "ts-utility-types",
        "set": 3,
        "environment": "typescript",
        "code": "type MenuEntry = { title: string; cost: number; visible: boolean };\ntype MenuPatch = Partial<Pick<MenuEntry, \"cost\" | \"visible\">>;\nfunction updateMenu(entry: MenuEntry, patch: MenuPatch) {\n  const pendingCost = patch.cost;\n  return { ...entry, ...patch };\n}\nconst revisedMenu = updateMenu({ title: \"Soup\", cost: 8, visible: true }, { cost: 9 });",
        "check": "typeOf(\"pendingCost\")",
        "partA": {
          "ask": "What is the type of `pendingCost` inside `updateMenu`? Answer with the type as the compiler prints it.",
          "accepted": [
            "number | undefined",
            "undefined | number"
          ]
        },
        "partB": {
          "ask": "When object spreads contain the same property key, how is the resulting property chosen?",
          "options": [
            "The spread with the narrower static property type supplies the result.",
            "The first spread containing the property supplies the runtime contents.",
            "The later spread containing the property supplies its resulting runtime contents.",
            "The spreads combine their property contents into an array in source order."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-react-props-events-hooks-l2-s3-q18",
        "topicId": "ts-react-props-events-hooks",
        "set": 3,
        "environment": "typescript",
        "code": "import type { ReactNode } from \"react\";\ntype BannerProps = {\n  children: ReactNode;\n  onDismiss: (reason: \"close\" | \"timeout\") => void;\n};\nfunction closeBanner(props: BannerProps, reason: string) {\n  props.onDismiss(reason);\n  return props.children;\n}",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the first compiler error occur? Answer with a line number, counting the first line as 1.",
          "accepted": [
            "7"
          ]
        },
        "partB": {
          "ask": "What does using `ReactNode` for `children` allow a parent to pass?",
          "options": [
            "Renderable content such as text, elements, and empty placeholders.",
            "A DOM element reference with browser layout and event methods.",
            "A props object that React converts into a component instance.",
            "A component constructor that React invokes with the parent's props."
          ],
          "correct": 0
        }
      }
  ],
};
