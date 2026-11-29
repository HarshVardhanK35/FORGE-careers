// TypeScript, level 1 (basics): 3 sets of 21 questions (one TypeScript file per question, compiled in strict mode).
// Written with Codex, then checked: every hidden `check` was run with the TypeScript compiler (version 5.9; the compile-based answers
// were also run with version 7.0) and equals one of the accepted answers; the answer options were balanced so that neither their length
// nor their wording gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const TYPESCRIPT_LEVEL_1: QuestionBank = {
  skillId: "typescript",
  level: 1,
  questions: [
      {
        "id": "ts-types-inference-l1-s1-q01",
        "topicId": "ts-types-inference",
        "set": 1,
        "environment": "typescript",
        "code": "let playlistTitle = \"Focus\";\nconst playlistTag = \"Focus\";",
        "check": "typeOf(\"playlistTitle\")",
        "partA": {
          "ask": "What is the inferred type of `playlistTitle`? Answer with the type as the compiler prints it.",
          "accepted": [
            "string"
          ]
        },
        "partB": {
          "ask": "What does a type annotation on a variable do?",
          "options": [
            "It converts the assigned expression into the declared type during program execution.",
            "It records a runtime label that JavaScript checks during later variable assignments.",
            "It states the expected type for the compiler to check during development.",
            "It creates a second variable that stores the declared type during execution."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-primitives-arrays-tuples-l1-s1-q02",
        "topicId": "ts-primitives-arrays-tuples",
        "set": 1,
        "environment": "typescript",
        "code": "const basketPrices = [12, 7, 20];\nconst firstPrice = basketPrices[0];",
        "check": "typeOf(\"firstPrice\")",
        "partA": {
          "ask": "What is the inferred type of `firstPrice`? Answer with the type as the compiler prints it.",
          "accepted": [
            "number"
          ]
        },
        "partB": {
          "ask": "What does a tuple type describe?",
          "options": [
            "It describes an ordered collection with declared types for its known element positions.",
            "It describes a keyed collection with property names inferred from its stored entries.",
            "It describes a numeric collection with elements sorted by their stored numeric contents.",
            "It describes a nested collection with dimensions inferred from its deepest stored entries."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-object-types-l1-s1-q03",
        "topicId": "ts-object-types",
        "set": 1,
        "environment": "typescript",
        "code": "interface Parcel {\n  tracking?: string;\n}\nfunction readTracking(parcel: Parcel) {\n  const trackingText = parcel.tracking;\n  return trackingText;\n}",
        "check": "typeOf(\"trackingText\")",
        "partA": {
          "ask": "What is the inferred type of `trackingText`? Answer with the type as the compiler prints it.",
          "accepted": [
            "string | undefined",
            "undefined | string"
          ]
        },
        "partB": {
          "ask": "What does marking an object property readonly mean for TypeScript code?",
          "options": [
            "It hides that property from loops that inspect the object's enumerable property names.",
            "It makes that property accessible through a getter supplied by the TypeScript compiler.",
            "It freezes that property's contents when the containing object is created at runtime.",
            "It prevents assigning to that property through a reference with the readonly declaration."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-type-vs-interface-l1-s1-q04",
        "topicId": "ts-type-vs-interface",
        "set": 1,
        "environment": "typescript",
        "code": "interface JobPost {\n  title: string;\n}\ninterface PaidPost extends JobPost {\n  salary: number;\n}\nconst vacancy: PaidPost = { title: \"Guide\" };",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line is the first compiler error? Count the first line as 1. Answer with a line number.",
          "accepted": [
            "7"
          ]
        },
        "partB": {
          "ask": "What can a type alias name directly?",
          "options": [
            "It can name a runtime factory that constructs objects from declared property descriptions.",
            "It can directly name a union of several types, including primitive types and object types.",
            "It can name a memory location that holds the program's current type checking settings.",
            "It can name a compiler command that converts declared interfaces into runnable object constructors."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the compiler checks `vacancy` against `PaidPost` and why it reports an error.",
          "keyPoints": [
            "`PaidPost` extends `JobPost` and inherits the required `title` property.",
            "`PaidPost` also requires its own `salary` property.",
            "The object assigned to `vacancy` supplies `title` but omits `salary`.",
            "The compiler reports the incompatible assignment on line 7."
          ],
          "modelAnswer": "The compiler first reads `JobPost`, which requires `title`. It then builds `PaidPost` by inheriting that requirement and adding `salary`. When it checks `vacancy`, it finds `title` but no `salary`. The assignment on line 7 therefore fails because a required property is missing."
        }
      },
      {
        "id": "ts-any-unknown-never-l1-s1-q05",
        "topicId": "ts-any-unknown-never",
        "set": 1,
        "environment": "typescript",
        "code": "function formatReceipt(receipt: unknown) {\n  return receipt.toUpperCase();\n}",
        "check": "compiles()",
        "partA": {
          "ask": "Does this file compile without errors in strict mode? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "What does the never type represent?",
          "options": [
            "It represents an empty object that can receive properties later during program execution.",
            "It represents an impossible value that no code path can produce during program execution.",
            "It represents a missing field that can be supplied later during object construction.",
            "It represents an unchecked input that can receive different types during program execution."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-literal-const-l1-s1-q06",
        "topicId": "ts-literal-const",
        "set": 1,
        "environment": "typescript",
        "code": "const documentStage = \"draft\";\nlet documentPreview = \"draft\";",
        "check": "typeOf(\"documentStage\")",
        "partA": {
          "ask": "Compare the inferred types of `documentStage` and `documentPreview`. What is the type of `documentStage`? Answer with the type as the compiler prints it, including quotes for a string literal type.",
          "accepted": [
            "\"draft\"",
            "'draft'"
          ]
        },
        "partB": {
          "ask": "What is a union of string literal types?",
          "options": [
            "It is a string containing several pieces that are joined together during program execution.",
            "It is a runtime collection storing strings that are grouped together for duplicate removal.",
            "It is a pattern describing characters that are matched against strings during program execution.",
            "It is a type listing specific strings that can be used as the valid alternatives."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-function-types-l1-s1-q07",
        "topicId": "ts-function-types",
        "set": 1,
        "environment": "typescript",
        "code": "function bookSeats(show: string, seats: number) {\n  return show + \": \" + seats;\n}\nbookSeats(\"Matinee\");",
        "check": "compiles()",
        "partA": {
          "ask": "Does this file compile without errors in strict mode? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "What does a function's return type describe?",
          "options": [
            "It describes the type of result that the function produces for its caller.",
            "It describes the argument names that a caller supplies when invoking the function.",
            "It describes the object scope that a function uses when resolving property references.",
            "It describes the execution order that a function follows when evaluating nested calls."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-unions-narrowing-l1-s1-q08",
        "topicId": "ts-unions-narrowing",
        "set": 1,
        "environment": "typescript",
        "code": "function measureSearch(searchTerm: string | number) {\n  return searchTerm.length;\n}",
        "check": "compiles()",
        "partA": {
          "ask": "Does this file compile without errors in strict mode? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "What does an intersection of two object types describe?",
          "options": [
            "It describes an object selected from either type according to its runtime property contents.",
            "It describes an object retaining the property names shared by the two separate type declarations.",
            "It describes an object satisfying the requirements of the first type and also the second type.",
            "It describes an object pairing two separate objects under numeric keys assigned by the compiler."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the compiler checks the property access on `searchTerm` and why it rejects this code.",
          "keyPoints": [
            "`searchTerm` can be a string or a number.",
            "Strings have `length`, but numbers do not.",
            "No check narrows `searchTerm` before the property access.",
            "The compiler rejects the access because it is invalid for the number alternative."
          ],
          "modelAnswer": "The compiler starts with `searchTerm` typed as a union of string and number. It checks whether the requested `length` property is available for the possible types. A string has that property, but a number does not. Because no earlier check narrows `searchTerm`, the compiler rejects the property access."
        }
      },
      {
        "id": "ts-type-guards-l1-s1-q09",
        "topicId": "ts-type-guards",
        "set": 1,
        "environment": "typescript",
        "code": "function isBadgeText(badge: string | number): badge is string {\n  return typeof badge === \"string\";\n}\nfunction displayBadge(badgeInput: string | number) {\n  if (isBadgeText(badgeInput)) {\n    const badgeText = badgeInput;\n    return badgeText;\n  }\n}",
        "check": "typeOf(\"badgeText\")",
        "partA": {
          "ask": "What is the inferred type of `badgeText` inside the if branch? Answer with the type as the compiler prints it.",
          "accepted": [
            "string"
          ]
        },
        "partB": {
          "ask": "What does a plain boolean return annotation describe, without a type predicate?",
          "options": [
            "It describes a result whose truth selects a declared subtype for the argument.",
            "It describes a result whose truth converts the argument into a new representation.",
            "It describes a result whose truth records the argument's type for later function calls.",
            "It describes a result whose possible outcomes are the boolean literals true and false."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-discriminated-unions-l1-s1-q10",
        "topicId": "ts-discriminated-unions",
        "set": 1,
        "environment": "typescript",
        "code": "type Delivery =\n  | { kind: \"pickup\"; counter: string }\n  | { kind: \"courier\"; address: string };\nfunction deliveryLabel(delivery: Delivery) {\n  if (delivery.kind === \"courier\") {\n    return delivery.address;\n  }\n  return delivery.counter;\n}",
        "check": "compiles()",
        "partA": {
          "ask": "Does this file compile without errors in strict mode? Answer yes or no.",
          "accepted": [
            "yes"
          ]
        },
        "partB": {
          "ask": "What is a discriminant in a discriminated union?",
          "options": [
            "It is a shared property whose distinct literal types identify the union's alternatives.",
            "It is a generated number whose increasing sequence records the union's full declaration order.",
            "It is a private method whose returned object constructs a union's combined properties.",
            "It is a runtime table whose stored entries validate the union's incoming object shapes."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-strict-null-l1-s1-q11",
        "topicId": "ts-strict-null",
        "set": 1,
        "environment": "typescript",
        "code": "function normalizeInvitation(invitation: string | null) {\n  return invitation.trim();\n}",
        "check": "compiles()",
        "partA": {
          "ask": "Does this file compile without errors in strict mode? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "What does optional chaining produce when its receiver is null or undefined?",
          "options": [
            "It produces null, replacing the missing access with an explicit empty object reference.",
            "It produces an exception, reporting the missing receiver before evaluating the next access.",
            "It produces undefined, stopping that chain before attempting the guarded property or method access.",
            "It produces false, converting the missing receiver into the boolean result of the expression."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-generics-basics-l1-s1-q12",
        "topicId": "ts-generics-basics",
        "set": 1,
        "environment": "typescript",
        "code": "function retainScores<T>(scores: T): T {\n  return scores;\n}\nconst scoreBatch = retainScores([8, 9]);",
        "check": "typeOf(\"scoreBatch\")",
        "partA": {
          "ask": "The compiler infers `T` from this call to `retainScores`. What is the resulting inferred type of `scoreBatch`? Answer with the type as the compiler prints it.",
          "accepted": [
            "number[]"
          ]
        },
        "partB": {
          "ask": "What is a type parameter in a generic declaration?",
          "options": [
            "It is a runtime argument holding a constructor that builds the requested objects.",
            "It is a placeholder for a type used within a reusable generic declaration.",
            "It is a compiler setting selecting the JavaScript version used for emitted output.",
            "It is a stored property holding type metadata that programs inspect during execution."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the compiler infers `T` in the call to `retainScores` and obtains the type of `scoreBatch`.",
          "keyPoints": [
            "The argument is inferred as an array of numbers.",
            "The parameter `scores` has type `T`, so `T` is inferred as a number array.",
            "The return type is the same type parameter `T`.",
            "`scoreBatch` therefore has the inferred type number[]."
          ],
          "modelAnswer": "The compiler first infers that the argument is a number array. It matches that argument to `scores`, whose type is `T`, so `T` becomes the number array type. The return type is also `T`, so the call preserves that inferred type. This gives `scoreBatch` the type number[]."
        }
      },
      {
        "id": "ts-generic-constraints-l1-s1-q13",
        "topicId": "ts-generic-constraints",
        "set": 1,
        "environment": "typescript",
        "code": "function readShelfLabel<T extends { label: string }>(shelf: T) {\n  return shelf.label;\n}\nreadShelfLabel({ capacity: 12 });",
        "check": "compiles()",
        "partA": {
          "ask": "Does this file compile without errors in strict mode? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "How are generic constraints represented in the emitted JavaScript?",
          "options": [
            "They become runtime assertions that compare the supplied argument with a generated schema.",
            "They become constructor calls that attach missing properties to the supplied argument object.",
            "They become stored metadata that records the supplied argument's inferred compile time type.",
            "They are erased during compilation; checking external input still requires runtime validation code."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-generic-functions-interfaces-l1-s1-q14",
        "topicId": "ts-generic-functions-interfaces",
        "set": 1,
        "environment": "typescript",
        "code": "interface Locker<T> {\n  contents: T;\n}\nconst coatLocker: Locker<string> = { contents: \"coat\" };\nconst tokenLocker: Locker<number> = { contents: 24 };\nconst storedToken = tokenLocker.contents;",
        "check": "typeOf(\"storedToken\")",
        "partA": {
          "ask": "What is the inferred type of `storedToken` after using `Locker` with two different type arguments? Answer with the type as the compiler prints it.",
          "accepted": [
            "number"
          ]
        },
        "partB": {
          "ask": "What runtime object does an interface declaration create?",
          "options": [
            "It creates a constructor that accepts the declared properties as its arguments during execution.",
            "It creates no object, because the compiler removes the declaration during JavaScript emission.",
            "It creates a prototype that holds default implementations for the declared members during execution.",
            "It creates a validator that checks objects against the declared properties during program execution."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-keyof-typeof-indexed-l1-s1-q15",
        "topicId": "ts-keyof-typeof-indexed",
        "set": 1,
        "environment": "typescript",
        "code": "type PinKey = keyof {\n  latitude: number;\n  longitude: number;\n};",
        "check": "typeOf(\"PinKey\")",
        "partA": {
          "ask": "What type does `PinKey` resolve to? Answer with the type as the compiler prints it, including quotes around string literals.",
          "accepted": [
            "\"latitude\" | \"longitude\"",
            "\"longitude\" | \"latitude\"",
            "'latitude' | 'longitude'",
            "'longitude' | 'latitude'",
            "\"latitude\" | 'longitude'",
            "'longitude' | \"latitude\"",
            "'latitude' | \"longitude\"",
            "\"longitude\" | 'latitude'"
          ]
        },
        "partB": {
          "ask": "What does typeof do when used in a TypeScript type expression?",
          "options": [
            "It obtains the static type of an existing variable for use in another type.",
            "It obtains a runtime string describing the constructor that created a variable.",
            "It obtains a union of property names from the declared type of a variable.",
            "It obtains a new object containing copies of the declared properties of a variable."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-utility-types-l1-s1-q16",
        "topicId": "ts-utility-types",
        "set": 1,
        "environment": "typescript",
        "code": "interface SurveySettings {\n  heading: string;\n  anonymous: boolean;\n}\nconst surveyPatch: Partial<SurveySettings> = { anonymous: true };",
        "check": "compiles()",
        "partA": {
          "ask": "Does this file compile without errors in strict mode? Answer yes or no.",
          "accepted": [
            "yes"
          ]
        },
        "partB": {
          "ask": "What does the Required utility type do to optional properties?",
          "options": [
            "It gives optional properties runtime defaults based on their declared primitive property types.",
            "It removes optional properties from the resulting type while preserving the other declared members.",
            "It removes optional modifiers so the resulting type now requires those properties to be present.",
            "It restricts optional properties to undefined while preserving the remaining declared property types."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-enums-alternatives-l1-s1-q17",
        "topicId": "ts-enums-alternatives",
        "set": 1,
        "environment": "typescript",
        "code": "enum OvenMode {\n  Off = 2,\n  Warm,\n  Bake\n}\nconsole.log(OvenMode.Bake);",
        "check": "output()",
        "partA": {
          "ask": "What does this file print? Answer with the single printed number.",
          "accepted": [
            "4"
          ]
        },
        "partB": {
          "ask": "How are members of a string enum initialized?",
          "options": [
            "They receive string literals or references to other constant string enum members as initializers.",
            "They receive incrementing numbers that are converted into decimal text during enum construction.",
            "They receive their property names as text when the declaration supplies no initializer.",
            "They receive constructor functions that produce a string when the enum member is accessed."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-overloads-l1-s1-q18",
        "topicId": "ts-overloads",
        "set": 1,
        "environment": "typescript",
        "code": "function formatTimer(seconds: number): string;\nfunction formatTimer(caption: string): number;\nfunction formatTimer(timerInput: number | string): string | number {\n  return typeof timerInput === \"number\"\n    ? timerInput.toFixed(0)\n    : timerInput.length;\n}\nconst timerDisplay = formatTimer(45);",
        "check": "typeOf(\"timerDisplay\")",
        "partA": {
          "ask": "What is the inferred type of `timerDisplay` from the matching overload? Answer with the type as the compiler prints it.",
          "accepted": [
            "string"
          ]
        },
        "partB": {
          "ask": "How many JavaScript function bodies are emitted for a TypeScript function with overload declarations and one implementation?",
          "options": [
            "Separate bodies are emitted for the overload declarations, with copies of the implementation inside them.",
            "Two bodies are emitted for the function, with one choosing an overload before the implementation runs.",
            "No bodies are emitted for the function, with calls replaced by expressions copied from its implementation.",
            "One body is emitted for the implementation, while overload declarations are removed during compilation."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-callbacks-this-l1-s1-q19",
        "topicId": "ts-callbacks-this",
        "set": 1,
        "environment": "typescript",
        "code": "const gardenBeds = [2, 4, 6];\nconst doubledBeds = gardenBeds.map((bedCount) => bedCount * 2);",
        "check": "compiles()",
        "partA": {
          "ask": "The array's `map` callback can receive an element, an index, and the array. Does this file compile with the callback shown? Answer yes or no.",
          "accepted": [
            "yes"
          ]
        },
        "partB": {
          "ask": "How do the return results of the array methods `map` and forEach differ?",
          "options": [
            "`map` returns the original array after replacing its entries; forEach returns the last callback result.",
            "`map` returns a new array containing callback results; forEach returns no collected array of results.",
            "`map` returns a boolean describing callback success; forEach returns a new array containing callback results.",
            "`map` returns the number of visited entries; forEach returns the original array after visiting its entries."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-exhaustive-never-l1-s1-q20",
        "topicId": "ts-exhaustive-never",
        "set": 1,
        "environment": "typescript",
        "code": "type PrinterState = \"idle\" | \"printing\";\nfunction printerLabel(printerState: PrinterState) {\n  switch (printerState) {\n    case \"idle\":\n      return \"Ready\";\n    default: {\n      const unhandledState: never = printerState;\n      return unhandledState;\n    }\n  }\n}",
        "check": "compiles()",
        "partA": {
          "ask": "Does this file compile without errors in strict mode? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "What does an unlabeled break inside a switch do when there is no intervening loop?",
          "options": [
            "It leaves the switch statement and continues execution with the next statement after that switch.",
            "It ends the containing function and supplies the switch expression as the function's returned result.",
            "It skips the remaining case labels and restarts execution at the first matching switch branch.",
            "It jumps to the default branch and continues execution with the statements in that branch."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-unions-narrowing-l1-s1-q21",
        "topicId": "ts-unions-narrowing",
        "set": 1,
        "environment": "typescript",
        "code": "type Exhibit = { audioGuide: string } | { floor: number };\nfunction describeExhibit(exhibit: Exhibit) {\n  if (\"audioGuide\" in exhibit) {\n    const guideLanguage = exhibit.audioGuide;\n    return guideLanguage;\n  }\n  return exhibit.floor;\n}",
        "check": "typeOf(\"guideLanguage\")",
        "partA": {
          "ask": "What is the inferred type of `guideLanguage` inside the branch guarded by the in operator? Answer with the type as the compiler prints it.",
          "accepted": [
            "string"
          ]
        },
        "partB": {
          "ask": "What does instanceof test in JavaScript?",
          "options": [
            "It checks whether an object has the properties listed in a TypeScript interface declaration.",
            "It checks whether an object's property names match the fields declared by a constructor.",
            "It checks whether a constructor's prototype occurs in the tested object's prototype chain.",
            "It checks whether an object contains a string naming the class that created it."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-type-guards-l1-s2-q01",
        "topicId": "ts-type-guards",
        "set": 2,
        "environment": "typescript",
        "code": "function assertCaption(caption: unknown): asserts caption is string {\n  if (typeof caption !== \"string\") throw new Error(\"Missing caption\");\n}\nfunction captionSize(draftCaption: unknown) {\n  assertCaption(draftCaption);\n  const readyCaption = draftCaption;\n  return readyCaption.length;\n}",
        "check": "typeOf(\"readyCaption\")",
        "partA": {
          "ask": "What is the type of `readyCaption` after the assertion call? Answer with the type as the compiler prints it.",
          "accepted": [
            "string"
          ]
        },
        "partB": {
          "ask": "What is the purpose of a type predicate in a type guard?",
          "options": [
            "It converts a checked input into a different JavaScript representation.",
            "It records a checked input as a new property on the function.",
            "It describes a checked input type for compiler control flow analysis.",
            "It saves a checked input inside a reusable runtime type definition."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-discriminated-unions-l1-s2-q02",
        "topicId": "ts-discriminated-unions",
        "set": 2,
        "environment": "typescript",
        "code": "type Shipment =\n  | { phase: \"queued\"; position: number }\n  | { phase: \"sent\"; tracking: string };\nfunction shipmentNote(parcel: Shipment) {\n  switch (parcel.phase) {\n    case \"sent\": {\n      const trackingText = parcel.tracking;\n      return trackingText;\n    }\n    case \"queued\": return \"Waiting\";\n  }\n}",
        "check": "typeOf(\"trackingText\")",
        "partA": {
          "ask": "What is the inferred type of `trackingText` inside the switch case? Answer with the type as the compiler prints it.",
          "accepted": [
            "string"
          ]
        },
        "partB": {
          "ask": "What does a union type represent?",
          "options": [
            "It describes a runtime container that stores objects in separate slots.",
            "It describes a choice between types that can represent a value.",
            "It describes an object that combines the required members of several types.",
            "It describes an ordered list whose positions have separate declared types."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the compiler determines the type of `trackingText` in this code.",
          "keyPoints": [
            "`Shipment` has two members with different literal `phase` properties.",
            "The switch checks `parcel.phase` against the literal \"sent\".",
            "In that case, `parcel` has the member with a string `tracking` property."
          ],
          "modelAnswer": "`Shipment` describes two possible object shapes. The compiler follows the switch on `parcel.phase`. In the \"sent\" case, it narrows `parcel` to the member with `tracking`. Reading that property gives `trackingText` the type string."
        }
      },
      {
        "id": "ts-strict-null-l1-s2-q03",
        "topicId": "ts-strict-null",
        "set": 2,
        "environment": "typescript",
        "code": "type Venue = { city: string };\nfunction citySize(destination: Venue | undefined) {\n  const cityLength = destination?.city.length;\n  return cityLength;\n}",
        "check": "typeOf(\"cityLength\")",
        "partA": {
          "ask": "What is the inferred type of `cityLength`? Answer with the type as the compiler prints it.",
          "accepted": [
            "number | undefined",
            "undefined | number"
          ]
        },
        "partB": {
          "ask": "How does strict null checking treat null and undefined?",
          "options": [
            "It treats them as empty strings during assignments to string variables.",
            "It treats them as missing declarations while checking local variable names.",
            "It treats them as zero numbers during assignments to numeric variables.",
            "It treats them as distinct types during checking of variable assignments."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-generics-basics-l1-s2-q04",
        "topicId": "ts-generics-basics",
        "set": 2,
        "environment": "typescript",
        "code": "function repeatLabel<T>(label: T): T[] {\n  return [label, label];\n}\nconst badgeLabels = repeatLabel<number>(\"entry\");",
        "check": "compiles()",
        "partA": {
          "ask": "Does this file compile under strict mode? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "Why introduce a type parameter in a reusable function?",
          "options": [
            "It preserves the relationships between the types used by the function.",
            "It stores the runtime type names alongside the returned function result.",
            "It generates JavaScript overload declarations for the function during execution.",
            "It converts incoming arguments into a shared runtime representation for storage."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the compiler checks the call to `repeatLabel` and why it fails.",
          "keyPoints": [
            "The explicit type argument selects number for `T`.",
            "The `label` parameter therefore requires a number.",
            "The string argument conflicts with that parameter type."
          ],
          "modelAnswer": "The compiler reads the explicit number type argument in the call to `repeatLabel`. It uses number for `T`, so `label` must accept a number. The supplied argument is a string. The compiler reports an error because that argument does not satisfy the selected parameter type."
        }
      },
      {
        "id": "ts-generic-constraints-l1-s2-q05",
        "topicId": "ts-generic-constraints",
        "set": 2,
        "environment": "typescript",
        "code": "type Envelope<Content = string> = { payload: Content };\nconst letter: Envelope = { payload: \"Confirmed\" };\nconst letterPayload = letter.payload;",
        "check": "typeOf(\"letterPayload\")",
        "partA": {
          "ask": "What is the inferred type of `letterPayload`? Answer with the type as the compiler prints it.",
          "accepted": [
            "string"
          ]
        },
        "partB": {
          "ask": "What does a constraint on a generic type parameter describe?",
          "options": [
            "It supplies a fallback argument when a generic type omits an argument.",
            "It supplies a field when a generic object is created at runtime.",
            "It specifies a required shape for types accepted as the generic argument.",
            "It specifies a display name for objects made by the generic function."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-generic-functions-interfaces-l1-s2-q06",
        "topicId": "ts-generic-functions-interfaces",
        "set": 2,
        "environment": "typescript",
        "code": "class Shelf<Book> {\n  first(books: Book[]): Book | undefined {\n    return books[0];\n  }\n}\nconst libraryShelf = new Shelf<number>();\nconst firstCatalogNumber = libraryShelf.first([42, 73]);",
        "check": "typeOf(\"firstCatalogNumber\")",
        "partA": {
          "ask": "What is the inferred type of `firstCatalogNumber`? Answer with the type as the compiler prints it.",
          "accepted": [
            "number | undefined",
            "undefined | number"
          ]
        },
        "partB": {
          "ask": "What does a type parameter on a generic class provide?",
          "options": [
            "It gives related instance members a shared type determined for that instance.",
            "It gives static members a shared runtime slot that stores the instance type.",
            "It gives the constructor a parser that converts incoming arguments at runtime.",
            "It gives inherited methods a distinct JavaScript body for the selected type."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-keyof-typeof-indexed-l1-s2-q07",
        "topicId": "ts-keyof-typeof-indexed",
        "set": 2,
        "environment": "typescript",
        "code": "type Member = { name: string; points: number; active: boolean };\ntype MemberName = Member[\"name\"];\ntype ProfileEntry = MemberName | Member[\"name\" | \"points\"];",
        "check": "typeOf(\"ProfileEntry\")",
        "partA": {
          "ask": "What type does `ProfileEntry` resolve to? Answer with the type as the compiler prints it.",
          "accepted": [
            "string | number",
            "number | string"
          ]
        },
        "partB": {
          "ask": "What does the keyof operator produce for an object type?",
          "options": [
            "It produces a union describing the types stored in the object properties.",
            "It produces an object describing the runtime values of the object properties.",
            "It produces a tuple describing the declared order of the object properties.",
            "It produces a union describing the permitted property keys of the object type."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-utility-types-l1-s2-q08",
        "topicId": "ts-utility-types",
        "set": 2,
        "environment": "typescript",
        "code": "type Ticket = { title: string; priority: number; internalNote: string };\ntype PublicTicket = Omit<Ticket, \"internalNote\">;\nconst publicTicket: PublicTicket = {\n  title: \"Repair door\",\n  priority: 2,\n  internalNote: \"Call first\"\n};",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the compiler report the first error? Count the first line as 1. Answer with a line number.",
          "accepted": [
            "6"
          ]
        },
        "partB": {
          "ask": "What does the Partial utility type describe?",
          "options": [
            "It describes a version of an object type with its properties made readonly.",
            "It describes a version of an object type with its properties made optional.",
            "It describes a version of an object type with its property types made nullable.",
            "It describes a version of an object type with its property names made numeric."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-structural-typing-l1-s2-q09",
        "topicId": "ts-structural-typing",
        "set": 2,
        "environment": "typescript",
        "code": "interface MapPoint { x: number; y: number }\nfunction mapDistance(marker: MapPoint) {\n  return marker.x + marker.y;\n}\nconst namedMarker = { x: 3, y: 4, caption: \"Gate\" };\nconst routeDistance = mapDistance(namedMarker);",
        "check": "compiles()",
        "partA": {
          "ask": "Does this file compile under strict mode? Answer yes or no.",
          "accepted": [
            "yes"
          ]
        },
        "partB": {
          "ask": "What remains of a TypeScript interface in emitted JavaScript?",
          "options": [
            "It becomes a runtime constructor that checks supplied property values.",
            "It becomes a runtime object that stores the declared property types.",
            "It becomes no runtime code, because interfaces describe types for compile time.",
            "It becomes a runtime prototype that supplies the declared property defaults."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the compiler checks `mapDistance(namedMarker)` and why it accepts the call.",
          "keyPoints": [
            "`MapPoint` requires numeric `x` and `y` properties.",
            "`namedMarker` has the required properties with compatible types.",
            "Passing this existing variable permits its additional `caption` property."
          ],
          "modelAnswer": "The parameter of `mapDistance` requires the shape described by `MapPoint`. The compiler checks that `namedMarker` has numeric `x` and `y` properties. Those required properties are present, and the existing variable also has `caption`. That extra property does not prevent this variable from being passed to the function."
        }
      },
      {
        "id": "ts-modules-declarations-l1-s2-q10",
        "topicId": "ts-modules-declarations",
        "set": 2,
        "environment": "typescript",
        "code": "import type { Stats } from \"node:fs\";\nfunction assetBytes(assetStats: Stats): number {\n  return assetStats.size;\n}",
        "check": "compiles()",
        "partA": {
          "ask": "Does this file compile under strict mode? Answer yes or no.",
          "accepted": [
            "yes"
          ]
        },
        "partB": {
          "ask": "What is the role of a declaration file for a library?",
          "options": [
            "It stores the library source code that runs when an import is evaluated.",
            "It records the library test results that run when type checking starts.",
            "It lists the library package downloads that run when imports are resolved.",
            "It describes the library API types that the compiler checks for callers."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-tsconfig-l1-s2-q11",
        "topicId": "ts-tsconfig",
        "set": 2,
        "environment": "typescript",
        "code": "function formatCost(cost) {\n  return \"$\" + cost;\n}\nconst menuCost = formatCost(12);",
        "check": "compiles()",
        "partA": {
          "ask": "Does this file compile with strict enabled? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "What does the include setting in a TypeScript configuration specify?",
          "options": [
            "It selects file patterns used to find source files belonging to the project.",
            "It selects package versions used to install dependencies for the project.",
            "It selects runtime values used to initialize variables within the project.",
            "It selects output folders used to distribute generated files for the project."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-react-props-events-hooks-l1-s2-q12",
        "topicId": "ts-react-props-events-hooks",
        "set": 2,
        "environment": "typescript",
        "code": "type NoticeProps = { heading: string; detail?: string };\nfunction NoticeBanner(props: NoticeProps) {\n  return props.heading + (props.detail ?? \"\");\n}\nNoticeBanner({ heading: \"Updated\" });\nNoticeBanner({ detail: \"Read more\" });",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the compiler report the first error? Count the first line as 1. Answer with a line number.",
          "accepted": [
            "6"
          ]
        },
        "partB": {
          "ask": "What does a component prop typically represent?",
          "options": [
            "It represents internal state stored by a hook during component rendering.",
            "It represents an input supplied by a caller to configure component behavior.",
            "It represents a browser event queued by the host during component rendering.",
            "It represents a DOM element created by the renderer during component mounting."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-react-context-reducer-l1-s2-q13",
        "topicId": "ts-react-context-reducer",
        "set": 2,
        "environment": "typescript",
        "code": "import type { Dispatch } from \"react\";\ntype ScoreAction = { type: \"add\"; amount: number } | { type: \"clear\" };\nfunction scoreReducer(score: number, action: ScoreAction): number {\n  return action.type === \"add\" ? score + action.amount : 0;\n}\nconst dispatchScore: Dispatch<ScoreAction> = (action) => {\n  scoreReducer(0, action);\n};\ndispatchScore({ type: \"add\" });",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the compiler report the first error? Count the first line as 1. Answer with a line number.",
          "accepted": [
            "9"
          ]
        },
        "partB": {
          "ask": "What is the usual responsibility of a reducer?",
          "options": [
            "It builds a context provider from the component tree and its parent.",
            "It attaches a browser event listener to a component and its children.",
            "It sends a network request using the previous state and a response.",
            "It computes the next state from the previous state and an action."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-async-fetch-l1-s2-q14",
        "topicId": "ts-async-fetch",
        "set": 2,
        "environment": "typescript",
        "code": "async function loadTemperature(): Promise<number> {\n  return 18;\n}\nasync function forecastSummary() {\n  const measuredTemperature = await loadTemperature();\n  return measuredTemperature;\n}",
        "check": "typeOf(\"measuredTemperature\")",
        "partA": {
          "ask": "What is the inferred type of `measuredTemperature` after await? Answer with the type as the compiler prints it.",
          "accepted": [
            "number"
          ]
        },
        "partB": {
          "ask": "What happens when an async function throws an uncaught error?",
          "options": [
            "The returned promise rejects with the thrown error as its rejection reason.",
            "The returned promise fulfills with the thrown error as its result instead.",
            "The returned promise remains pending while the thrown error waits for polling.",
            "The returned promise restarts the function using the thrown error as input."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-errors-validation-l1-s2-q15",
        "topicId": "ts-errors-validation",
        "set": 2,
        "environment": "typescript",
        "code": "try {\n  throw new Error(\"Invalid coupon\");\n} catch (couponFailure) {\n  if (couponFailure instanceof Error) {\n    console.log(couponFailure.message.toUpperCase());\n  } else {\n    console.log(\"Unknown failure\");\n  }\n}",
        "check": "output()",
        "partA": {
          "ask": "What does this file print? Answer with the exact single line of output.",
          "accepted": [
            "INVALID COUPON"
          ]
        },
        "partB": {
          "ask": "Why does strict TypeScript give an unannotated catch binding the type unknown?",
          "options": [
            "JavaScript converts thrown expressions to text before entering catch.",
            "JavaScript permits throwing values that do not have the standard error shape.",
            "JavaScript reserves thrown expressions for built in error subclasses at runtime.",
            "JavaScript copies thrown properties into a fresh error instance inside catch."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-returntype-awaited-l1-s2-q16",
        "topicId": "ts-returntype-awaited",
        "set": 2,
        "environment": "typescript",
        "code": "function scheduleVisit(street: string, guests: number) {\n  return street + \":\" + guests;\n}\ntype VisitArguments = Parameters<typeof scheduleVisit>;",
        "check": "typeOf(\"VisitArguments\")",
        "partA": {
          "ask": "What type does `VisitArguments` resolve to? Answer with the type as the compiler prints it.",
          "accepted": [
            "[street: string, guests: number]"
          ]
        },
        "partB": {
          "ask": "What does the ReturnType utility type extract from a function type?",
          "options": [
            "It extracts a union of the types accepted by the function parameters.",
            "It extracts a tuple of the names declared for the function parameters.",
            "It extracts the type of the result that the function returns to its caller.",
            "It extracts an object of the local variables in the function body."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-mapped-types-l1-s2-q17",
        "topicId": "ts-mapped-types",
        "set": 2,
        "environment": "typescript",
        "code": "type Preferences = { theme: string };\ntype DraftPreferences = { [Setting in keyof Preferences]?: Preferences[Setting] };",
        "check": "typeOf(\"DraftPreferences\")",
        "partA": {
          "ask": "What object type does `DraftPreferences` resolve to? Answer with the type as the compiler prints it.",
          "accepted": [
            "{ theme?: string; }",
            "{ theme?: string | undefined; }"
          ]
        },
        "partB": {
          "ask": "What does the readonly modifier describe on an object property?",
          "options": [
            "It prevents storing the property in the emitted JavaScript object representation.",
            "It prevents reading the property until the containing object has been cloned.",
            "It prevents sharing the property with another object through reference assignment.",
            "It prevents assigning to the property through that type during its type checking."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-conditional-infer-l1-s2-q18",
        "topicId": "ts-conditional-infer",
        "set": 2,
        "environment": "typescript",
        "code": "type ElementOf<Sequence> = Sequence extends (infer Entry)[] ? Entry : never;\ntype QueueElement = ElementOf<boolean[]>;",
        "check": "typeOf(\"QueueElement\")",
        "partA": {
          "ask": "What type does `QueueElement` resolve to? Answer with the type as the compiler prints it.",
          "accepted": [
            "boolean"
          ]
        },
        "partB": {
          "ask": "What does a conditional type use its two result branches for?",
          "options": [
            "They select the resulting type according to a type compatibility test.",
            "They select the runtime statement according to a type name string.",
            "They select a stored default argument according to an object field count.",
            "They select a JavaScript constructor according to a function argument count."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-template-literal-types-l1-s2-q19",
        "topicId": "ts-template-literal-types",
        "set": 2,
        "environment": "typescript",
        "code": "type AlertName = \"warning\";\ntype AlertHandler = `on${Capitalize<AlertName>}`;",
        "check": "typeOf(\"AlertHandler\")",
        "partA": {
          "ask": "What type does `AlertHandler` resolve to? Answer with the type as the compiler prints it, including quotes.",
          "accepted": [
            "\"onWarning\"",
            "'onWarning'"
          ]
        },
        "partB": {
          "ask": "What can a template literal type describe?",
          "options": [
            "It describes numeric results formed by adding the lengths of string inputs.",
            "It describes string shapes formed by combining literal text with other types.",
            "It describes runtime callbacks formed by reading the names of string methods.",
            "It describes object layouts formed by splitting strings into property entries."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-discriminated-unions-l1-s2-q20",
        "topicId": "ts-discriminated-unions",
        "set": 2,
        "environment": "typescript",
        "code": "type SearchResult =\n  | { kind: string; matches: string[] }\n  | { kind: string; reason: string };\nfunction searchCount(searchResult: SearchResult) {\n  if (searchResult.kind === \"found\") {\n    return searchResult.matches.length;\n  }\n  return 0;\n}",
        "check": "compiles()",
        "partA": {
          "ask": "Does this file compile under strict mode? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "How does an intersection type relate to the types it combines?",
          "options": [
            "It describes a choice that can satisfy one of the component types.",
            "It describes an ordered sequence with one slot per component type.",
            "It describes a type that must satisfy the requirements of its component types.",
            "It describes a runtime wrapper with one branch per component type."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-generics-basics-l1-s2-q21",
        "topicId": "ts-generics-basics",
        "set": 2,
        "environment": "typescript",
        "code": "function attachFlag<Code, Flag>(code: Code, flag: Flag): [Code, Flag] {\n  return [code, flag];\n}\nconst markedSeat = attachFlag(\"A7\", true);",
        "check": "typeOf(\"markedSeat\")",
        "partA": {
          "ask": "What is the inferred type of `markedSeat`? Answer with the type as the compiler prints it.",
          "accepted": [
            "[string, boolean]"
          ]
        },
        "partB": {
          "ask": "Where can function type parameter names such as `Code` and `Flag` be used?",
          "options": [
            "They are available in the function signature and its body as type names.",
            "They are available throughout the module as runtime constructor function names.",
            "They are available to importing modules as exported runtime constant names.",
            "They are available in neighboring declarations as shared type alias names."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-types-inference-l1-s3-q01",
        "topicId": "ts-types-inference",
        "set": 3,
        "environment": "typescript",
        "code": "function deliveryFee(parcels: number) {\n  return parcels * 2;\n}\nconst charge = deliveryFee(3);",
        "check": "typeOf(\"charge\")",
        "partA": {
          "ask": "What is the inferred type of `charge`? Answer with the type as the compiler prints it.",
          "accepted": [
            "number"
          ]
        },
        "partB": {
          "ask": "Why might a developer add an explicit return annotation to `deliveryFee`?",
          "options": [
            "To convert the returned result into a different JavaScript representation.",
            "To store the calculated result for reuse during later function calls.",
            "To document the intended result and check the body against that contract.",
            "To make the function body execute while the compiler checks the source."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-primitives-arrays-tuples-l1-s3-q02",
        "topicId": "ts-primitives-arrays-tuples",
        "set": 3,
        "environment": "typescript",
        "code": "const playlist: readonly string[] = [\"intro\", \"outro\"];\nplaylist.push(\"encore\");",
        "check": "compiles()",
        "partA": {
          "ask": "Does this playlist file compile without errors? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "What does a const declaration say about an array binding such as `playlist`?",
          "options": [
            "It prevents assigning a different array to that binding in the same scope.",
            "It freezes the array's element storage while the JavaScript program runs.",
            "It gives array entries literal types based on their initial contents.",
            "It copies the array's contents when another binding receives that array."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-object-types-l1-s3-q03",
        "topicId": "ts-object-types",
        "set": 3,
        "environment": "typescript",
        "code": "type CartSummary = { total: number };\nconst cartDraft = { total: 24, coupon: \"SAVE\" };\nconst savedCart: CartSummary = cartDraft;\nconst freshCart: CartSummary = { total: 24, coupon: \"SAVE\" };",
        "check": "compiles()",
        "partA": {
          "ask": "Does the file containing `savedCart` and `freshCart` compile without errors? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "What would an optional property in `CartSummary` describe?",
          "options": [
            "A property whose default is inserted when the object is constructed.",
            "A property whose type is inferred again whenever that property is read.",
            "A property whose contents are hidden when the object is passed onward.",
            "A property that may be absent from an object matching the declared shape."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-type-vs-interface-l1-s3-q04",
        "topicId": "ts-type-vs-interface",
        "set": 3,
        "environment": "typescript",
        "code": "interface TrailCard { distance: number }\ninterface TrailCard { label: string }\nconst trail: TrailCard = { distance: 8, label: \"Ridge\" };",
        "check": "compiles()",
        "partA": {
          "ask": "Does this file with two `TrailCard` declarations compile without errors? Answer yes or no.",
          "accepted": [
            "yes"
          ]
        },
        "partB": {
          "ask": "Which additional kind of type can a type alias directly name?",
          "options": [
            "A runtime constructor that creates objects from its property declarations.",
            "A union that describes a choice between several primitive types.",
            "A runtime validator that checks incoming fields against its declarations.",
            "A storage container that keeps instances associated with its declarations."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-any-unknown-never-l1-s3-q05",
        "topicId": "ts-any-unknown-never",
        "set": 3,
        "environment": "typescript",
        "code": "const rejectBooking = () => {\n  throw new Error(\"No seats left\");\n};\ntype BookingFailure = ReturnType<typeof rejectBooking>;",
        "check": "typeOf(\"BookingFailure\")",
        "partA": {
          "ask": "What type does `BookingFailure` resolve to? Answer with the type as the compiler prints it.",
          "accepted": [
            "never"
          ]
        },
        "partB": {
          "ask": "What does the unknown type mean when describing an incoming booking payload?",
          "options": [
            "It describes a payload whose properties are checked during JavaScript execution.",
            "It describes a payload that needs narrowing before type-specific operations.",
            "It describes a payload whose operations permit unchecked property access.",
            "It describes a payload whose original contents become undefined at runtime."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the compiler determines `BookingFailure` from this code and why.",
          "keyPoints": [
            "The arrow function `rejectBooking` has no normal return path.",
            "The compiler infers never as the return type of `rejectBooking`.",
            "`ReturnType` extracts that return type into `BookingFailure`."
          ],
          "modelAnswer": "The compiler examines the body of `rejectBooking` and finds a throw with no normal return path. For this arrow function, it infers a return type of never. `ReturnType` extracts the return type from the function type. As a result, `BookingFailure` resolves to never."
        }
      },
      {
        "id": "ts-literal-const-l1-s3-q06",
        "topicId": "ts-literal-const",
        "set": 3,
        "environment": "typescript",
        "code": "function selectTheme(theme: \"dark\") {\n  return theme;\n}\nconst preferences = { theme: \"dark\" };\nselectTheme(preferences.theme);",
        "check": "compiles()",
        "partA": {
          "ask": "Does this theme-selection file compile without errors? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "What would a const assertion on an object literal express to the type checker?",
          "options": [
            "It installs runtime setters that reject writes to the object's properties.",
            "It converts text properties into enum members with generated numeric member codes.",
            "It checks the object's fields against an external schema during execution.",
            "It preserves literal types and marks the object's literal properties as readonly."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-function-types-l1-s3-q07",
        "topicId": "ts-function-types",
        "set": 3,
        "environment": "typescript",
        "code": "type ProgressListener = (percent: number, label: string) => void;\nconst announce: ProgressListener = (percent: number) => {\n  console.log(percent);\n};",
        "check": "compiles()",
        "partA": {
          "ask": "Does assigning this callback to `announce` compile without errors? Answer yes or no.",
          "accepted": [
            "yes"
          ]
        },
        "partB": {
          "ask": "What do parameter names in a function type such as `ProgressListener` provide?",
          "options": [
            "They document argument roles without requiring matching implementation names.",
            "They require object-style named arguments when the callback is invoked.",
            "They identify global variables that supply arguments when calls omit them.",
            "They create runtime labels used to reorder arguments at the call site."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-unions-narrowing-l1-s3-q08",
        "topicId": "ts-unions-narrowing",
        "set": 3,
        "environment": "typescript",
        "code": "function formatDestination(destination: string | undefined) {\n  if (destination === undefined) return \"No destination\";\n  const remaining = destination;\n  return remaining.toUpperCase();\n}",
        "check": "typeOf(\"remaining\")",
        "partA": {
          "ask": "What is the inferred type of `remaining` after the early return? Answer with the type as the compiler prints it.",
          "accepted": [
            "string"
          ]
        },
        "partB": {
          "ask": "What does a union type describe in a function parameter declaration?",
          "options": [
            "An input that combines the members into a newly constructed runtime object.",
            "An input that is converted into the first member type when a call begins.",
            "An input whose runtime form can belong to one of the specified member types.",
            "An input with separate stored copies corresponding to the listed member types."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the compiler determines the type of `remaining` and why the last line is valid.",
          "keyPoints": [
            "The parameter `destination` starts as string | undefined.",
            "The undefined branch returns before the declaration of `remaining`.",
            "The reachable assignment narrows `destination` to string.",
            "The string method `toUpperCase` is valid on `remaining`."
          ],
          "modelAnswer": "The compiler starts with string | undefined for `destination`. It sees that the branch for undefined returns from the function. The assignment to `remaining` is reached with a string, so `remaining` is inferred as string. Calling `toUpperCase` is valid because it is a string method."
        }
      },
      {
        "id": "ts-structural-typing-l1-s3-q09",
        "topicId": "ts-structural-typing",
        "set": 3,
        "environment": "typescript",
        "code": "type JobListing = { title: string };\nfunction publishJob(listing: JobListing) {\n  return listing.title;\n}\npublishJob({ title: \"Designer\", salary: 50000 });",
        "check": "compiles()",
        "partA": {
          "ask": "Does this job-board file compile without errors? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "What does structural compatibility generally compare between object types?",
          "options": [
            "The source filenames and folders containing their original declarations.",
            "The constructor identities recorded when their instances are created.",
            "The property insertion order recorded when their objects are created.",
            "The required members and the compatibility of their declared types."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-modules-declarations-l1-s3-q10",
        "topicId": "ts-modules-declarations",
        "set": 3,
        "environment": "typescript",
        "code": "export {};\nconst status = { ready: true };\nconst dashboardReady = status.ready;",
        "check": "compiles()",
        "partA": {
          "ask": "The DOM library also declares a global named `status`. Does this dashboard file compile without errors? Answer yes or no.",
          "accepted": [
            "yes"
          ]
        },
        "partB": {
          "ask": "What is a declaration file used for in a TypeScript project?",
          "options": [
            "It describes types for code whose implementation can live elsewhere.",
            "It bundles executable dependency code into one generated JavaScript file.",
            "It records runtime object contents so they can be restored on startup.",
            "It lists package download addresses for the JavaScript module loader."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-tsconfig-l1-s3-q11",
        "topicId": "ts-tsconfig",
        "set": 3,
        "environment": "typescript",
        "code": "try {\n  JSON.parse(\"broken\");\n} catch (parseFailure) {\n  console.log(parseFailure.message);\n}",
        "check": "compiles()",
        "partA": {
          "ask": "With strict enabled, does this parser file compile without errors? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "What does the strict compiler option represent in a configuration file?",
          "options": [
            "A setting that runs generated JavaScript through an extra runtime debugger.",
            "A setting that transforms caught exceptions into instances of Error.",
            "A setting that enables a group of stronger compile-time checking rules.",
            "A setting that selects the JavaScript syntax version used for emitted code."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-react-props-events-hooks-l1-s3-q12",
        "topicId": "ts-react-props-events-hooks",
        "set": 3,
        "environment": "typescript",
        "code": "import type { ChangeEvent } from \"react\";\nfunction editSearch(event: ChangeEvent<HTMLInputElement>) {\n  const searchText = event.currentTarget.value;\n  return searchText;\n}",
        "check": "typeOf(\"searchText\")",
        "partA": {
          "ask": "What is the inferred type of `searchText`? Answer with the type as the compiler prints it.",
          "accepted": [
            "string"
          ]
        },
        "partB": {
          "ask": "What does `currentTarget` represent in an event handler?",
          "options": [
            "The deepest nested element where the interaction originally began.",
            "The element whose listener is handling the event at that point.",
            "The previously focused element saved before the interaction began.",
            "The next sibling element selected to receive the interaction later."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-react-context-reducer-l1-s3-q13",
        "topicId": "ts-react-context-reducer",
        "set": 3,
        "environment": "typescript",
        "code": "function usePanel(initial: boolean) {\n  const closePanel = (): void => {};\n  return [initial, closePanel] as const;\n}\nconst panelPair = usePanel(false);",
        "check": "typeOf(\"panelPair\")",
        "partA": {
          "ask": "What is the inferred type of `panelPair`? Answer with the type as the compiler prints it.",
          "accepted": [
            "readonly [boolean, () => void]"
          ]
        },
        "partB": {
          "ask": "Why can named tuple positions help document a custom hook's return type?",
          "options": [
            "They explain the role of tuple positions while preserving positional access.",
            "They assign object property names that callers use instead of numeric indexes.",
            "They arrange returned elements by label before a caller reads the tuple.",
            "They generate runtime checks that compare returned elements with their labels."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-async-fetch-l1-s3-q14",
        "topicId": "ts-async-fetch",
        "set": 3,
        "environment": "typescript",
        "code": "async function readForecast(response: Response) {\n  const forecast: unknown = await response.json();\n  return forecast.temperature;\n}",
        "check": "compiles()",
        "partA": {
          "ask": "Does this forecast-reading function compile without errors? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "What does awaiting a response's json method do?",
          "options": [
            "It verifies the body against a TypeScript interface chosen by the caller.",
            "It performs another request to obtain a schema matching the response body.",
            "It maps response text into a class inferred from its property names.",
            "It reads the response body and parses the response text as JSON content."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-errors-validation-l1-s3-q15",
        "topicId": "ts-errors-validation",
        "set": 3,
        "environment": "typescript",
        "code": "import { z } from \"zod\";\nconst ticketSchema = z.object({ seats: z.number() });\ntype TicketInput = z.infer<typeof ticketSchema>;",
        "check": "typeOf(\"TicketInput\")",
        "partA": {
          "ask": "What object type does `TicketInput` resolve to? Answer with the type as the compiler prints it.",
          "accepted": [
            "{ seats: number; }"
          ]
        },
        "partB": {
          "ask": "What separates runtime validation from a TypeScript type annotation?",
          "options": [
            "An annotation inspects incoming JavaScript contents when a request arrives.",
            "Validation executes checks on actual contents while annotations guide compilation.",
            "Validation supplies editor hints without executing checks on incoming contents.",
            "An annotation rewrites incoming JavaScript contents to match declared fields."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the compiler determines `TicketInput` from `ticketSchema` and whether this code validates an input.",
          "keyPoints": [
            "The schema `ticketSchema` describes an object with numeric `seats`.",
            "The typeof type query obtains the static type of `ticketSchema`.",
            "The `z.infer` utility extracts the schema's output type into `TicketInput`.",
            "Declaring `TicketInput` does not run validation on an input."
          ],
          "modelAnswer": "The call to `z.object` constructs `ticketSchema` with a numeric `seats` field. The compiler uses the typeof type query to get the schema's static type. The `z.infer` utility extracts its output type, so `TicketInput` is an object with a required numeric `seats` property. This code defines a schema and a type but does not parse or validate an input."
        }
      },
      {
        "id": "ts-assertions-satisfies-l1-s3-q16",
        "topicId": "ts-assertions-satisfies",
        "set": 3,
        "environment": "typescript",
        "code": "const modalTitle: string | null = null;\nconsole.log(modalTitle!);",
        "check": "output()",
        "partA": {
          "ask": "What does this modal file print? Answer with the single output line.",
          "accepted": [
            "null"
          ]
        },
        "partB": {
          "ask": "What is the purpose of the satisfies operator when defining a configuration object?",
          "options": [
            "It validates an object's fields against a schema while the program runs.",
            "It creates a copied object with extra fields removed before later use.",
            "It checks type compatibility while retaining the expression's inferred type.",
            "It adds missing fields using defaults from the target type definition."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-classes-l1-s3-q17",
        "topicId": "ts-classes",
        "set": 3,
        "environment": "typescript",
        "code": "interface AlarmClock {\n  ring(): void;\n}\nclass DeskClock implements AlarmClock {\n  hour = 7;\n}",
        "check": "errorLine()",
        "partA": {
          "ask": "On which line does the compiler report the first error in this clock file? Count the first line as 1. Answer with a line number.",
          "accepted": [
            "4"
          ]
        },
        "partB": {
          "ask": "How does a class's extends clause relate to its base class?",
          "options": [
            "It creates an inheritance relationship that can reuse base implementations.",
            "It copies interface declarations into executable methods defined on the class.",
            "It validates constructor arguments against a schema supplied by the base.",
            "It combines the classes' names into one shared declaration in that scope."
          ],
          "correct": 0
        }
      },
      {
        "id": "ts-express-node-l1-s3-q18",
        "topicId": "ts-express-node",
        "set": 3,
        "environment": "typescript",
        "code": "import type { Request } from \"express\";\nfunction readInvoice(request: Request<{ invoiceId: string }>) {\n  return request.params.orderId;\n}",
        "check": "compiles()",
        "partA": {
          "ask": "Does this invoice handler compile without errors? Answer yes or no.",
          "accepted": [
            "no"
          ]
        },
        "partB": {
          "ask": "What is the role of an import type declaration in emitted JavaScript?",
          "options": [
            "It loads the package during execution to check imported type definitions.",
            "It generates a runtime constructor for the imported interface declaration.",
            "It embeds the imported package implementation into the generated output.",
            "It is erased from JavaScript because it supplies compile-time types."
          ],
          "correct": 3
        }
      },
      {
        "id": "ts-unions-narrowing-l1-s3-q19",
        "topicId": "ts-unions-narrowing",
        "set": 3,
        "environment": "typescript",
        "code": "type Postcard = { message: string };\ntype Parcel = { weight: number };\nfunction inspectMail(mail: Postcard | Parcel) {\n  if (\"weight\" in mail) {\n    const measured = mail.weight;\n    return measured;\n  }\n  return 0;\n}",
        "check": "typeOf(\"measured\")",
        "partA": {
          "ask": "What is the inferred type of `measured` inside the condition's branch? Answer with the type as the compiler prints it.",
          "accepted": [
            "number"
          ]
        },
        "partB": {
          "ask": "What does instanceof examine when used as a type guard?",
          "options": [
            "The declared interface name recorded as metadata on the tested object.",
            "The complete set of property types listed in the target type annotation.",
            "A constructor's prototype relationship to the tested object at runtime.",
            "The source module path recorded when the tested object was first created."
          ],
          "correct": 2
        }
      },
      {
        "id": "ts-structural-typing-l1-s3-q20",
        "topicId": "ts-structural-typing",
        "set": 3,
        "environment": "typescript",
        "code": "const roundScore = (score: number) => Math.round(score);\nconst rankEntry: (score: number, category: string) => number = roundScore;\nconst ranked = rankEntry(4.6, \"puzzle\");",
        "check": "compiles()",
        "partA": {
          "ask": "Does this score-ranking file compile without errors? Answer yes or no.",
          "accepted": [
            "yes"
          ]
        },
        "partB": {
          "ask": "What does contextual typing do for a function expression assigned to a typed variable?",
          "options": [
            "It supplies runtime argument defaults based on the variable's declaration.",
            "It can infer parameter types from a variable's expected function signature.",
            "It renames parameters to match names written in the variable's annotation.",
            "It executes the expression to discover argument types from returned results."
          ],
          "correct": 1
        }
      },
      {
        "id": "ts-errors-validation-l1-s3-q21",
        "topicId": "ts-errors-validation",
        "set": 3,
        "environment": "typescript",
        "code": "import { z } from \"zod\";\nconst badgeSchema = z.object({ points: z.number() });\nconst badgeResult = badgeSchema.safeParse({ points: 4 });\nconsole.log(badgeResult.success);\nif (badgeResult.success) {\n  console.log(badgeResult.data.points);\n}",
        "check": "output()",
        "partA": {
          "ask": "What does this badge-validation file print? Answer with the two output lines in order, separated by a line break.",
          "accepted": [
            "true\n4"
          ]
        },
        "partB": {
          "ask": "What happens when Zod's synchronous parse method receives invalid input?",
          "options": [
            "It returns original input along with a list of validation warnings.",
            "It throws a validation error that calling code can catch and inspect.",
            "It substitutes a null result so the caller can skip inspecting the errors.",
            "It changes mismatched property types to the types required by the schema."
          ],
          "correct": 1
        }
      }
  ],
};
