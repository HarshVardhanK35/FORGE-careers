// TypeScript notes: 34 topics in roadmap order.
// Reviewed and revised by Codex: separate concepts, concrete configs and runnable boundary examples.
// Deliberate compiler failures are labelled; other examples require the stated Node/React environment.

import type { TopicNotes } from "../../content/types";

export const TYPESCRIPT_NOTES: TopicNotes[] = [
    {
      "topicId": "ts-types-inference",
      "summary": "Types describe allowed values. TypeScript checks your code before it runs, then removes type information.",
      "syntax": [
        {
          "title": "Write a type or let it be inferred",
          "language": "typescript",
          "code": "let count: number = 5;\nlet total = 5;",
          "parts": [
            {
              "part": ": number",
              "meaning": "This annotation says count must hold numbers."
            },
            {
              "part": "let total = 5",
              "meaning": "The initial value lets TypeScript infer number."
            }
          ]
        },
        {
          "title": "Describe a function input and result",
          "language": "typescript",
          "code": "function double(value: number): number {\n  return value * 2;\n}",
          "parts": [
            {
              "part": "value: number",
              "meaning": "The parameter accepts a number."
            },
            {
              "part": "): number",
              "meaning": "The function returns a number."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Labels for values",
          "points": [
            "A type is a label describing the values a name may hold. Think of a storage box labelled numbers before adding anything.",
            "TypeScript checks operations against those labels before your code runs. Calling a text method on a number usually reveals a mistake immediately.",
            "The check uses your code, rather than trying every possible input. A passing check helps catch mistakes but cannot prove every result correct."
          ]
        },
        {
          "heading": "Written and inferred labels",
          "points": [
            "A type annotation is a type you write beside a name. In let count: number = 5, the annotation explicitly chooses numbers.",
            "Type inference means TypeScript works out a type from nearby code. Writing let n = 5 already gives n the type number.",
            "Inference also follows many function results and expressions. You can inspect an inferred type in your editor before deciding whether extra writing helps.",
            "An inferred label still controls later operations and assignments. Omitting an annotation does not switch off checking for that variable."
          ]
        },
        {
          "heading": "What let and const keep",
          "points": [
            "With let n = 5, later assignments may store other numbers. The number label stays even when the stored number changes during execution.",
            "With const x = 5, the inferred type is 5. A literal type describes one exact value, rather than every possible number.",
            "A const object can still have changing properties, so those properties often get broader types. Preventing reassignment of the name does not freeze its contents."
          ]
        },
        {
          "heading": "When to write types",
          "points": [
            "Write types on standalone function parameters, the named inputs inside parentheses. Calls elsewhere do not teach those parameters their types in ordinary declarations.",
            "Give empty arrays a type when their intended contents are unclear. Give empty objects a planned shape before trying to add properties later.",
            "Write a type when inference cannot see your intended agreement. Like the box label, that written agreement helps future changes stay within known limits."
          ]
        },
        {
          "heading": "What actually runs",
          "points": [
            "The compiler, called tsc, checks source code and can produce JavaScript. Your editor shows the same checking errors when versions and settings match.",
            "Type erasure means type annotations disappear from the JavaScript that runs. Removing the labels leaves ordinary variables, function calls, and calculations behind.",
            "Annotations do not automatically validate runtime values. Check outside data with JavaScript; some TypeScript features such as enums also emit real code, so do not confuse erased types with every TypeScript construct."
          ]
        }
      ],
      "terms": [
        {
          "term": "type",
          "meaning": "A label describing allowed values."
        },
        {
          "term": "type annotation",
          "meaning": "A type written explicitly beside a name."
        },
        {
          "term": "type inference",
          "meaning": "The compiler works out a type from code."
        },
        {
          "term": "literal type",
          "meaning": "A type allowing one exact value."
        },
        {
          "term": "type erasure",
          "meaning": "Type information disappears before the resulting JavaScript runs."
        },
        {
          "term": "compiler",
          "meaning": "A tool that checks source code and can translate it."
        }
      ],
      "examples": [
        {
          "title": "An inferred number",
          "language": "typescript",
          "environment": "node",
          "code": "let count = 5;\ncount = count + 1;\nconsole.log(count);",
          "walkthrough": [
            "Step 1: Infer number from the starting value.",
            "Step 2: Keep the inferred number type when assigning the sum.",
            "Step 3: Print the resulting number.",
            "Step 4: The output is \"6\"."
          ],
          "output": "6"
        },
        {
          "title": "A typed price calculation",
          "language": "typescript",
          "environment": "node",
          "code": "function lineTotal(price: number, quantity: number): number {\n  return price * quantity;\n}\nconst prices: number[] = [];\nprices.push(lineTotal(12, 3));\nconsole.log(prices[0]);",
          "walkthrough": [
            "Step 1: State that both inputs and the result are numbers.",
            "Step 2: Return the numeric product.",
            "Step 3: Use number[] to describe an initially empty list of numbers.",
            "Step 4: Store the calculated total in the typed list.",
            "Step 5: Print the stored total.",
            "Step 6: The output is \"36\"."
          ],
          "output": "36"
        }
      ],
      "keyPoints": [
        "Types describe allowed values before execution.",
        "Inference often removes the need for annotations.",
        "let n = 5 infers number; const x = 5 infers 5.",
        "Standalone function parameters usually need annotations.",
        "Types disappear and add no runtime validation."
      ],
      "commonMistakes": [
        "Assuming every variable needs an explicit annotation creates unnecessary repetition.",
        "Expecting a type annotation to validate incoming data leaves runtime mistakes unchecked.",
        "Expecting const to freeze an object confuses the name with its contents."
      ],
      "links": [
        {
          "title": "The Basics",
          "url": "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
          "kind": "article",
          "language": "English",
          "why": "Introduces checking, inference, and erased types with small examples."
        }
      ]
    },
    {
      "topicId": "ts-primitives-arrays-tuples",
      "summary": "Primitive types describe simple values. Arrays describe lists, while tuples give particular positions their own types.",
      "syntax": [
        {
          "title": "Start with simple values",
          "language": "typescript",
          "code": "const name: string = \"Reader\";\nconst count: number = 3;\nconst ready: boolean = true;\nconst large: bigint = 12n;\nconst token: symbol = Symbol(\"lesson\");\nconst absent: null = null;\nconst missing: undefined = undefined;",
          "parts": [
            {
              "part": "string / number / boolean",
              "meaning": "Text, ordinary numbers and true/false values; use lowercase type names."
            },
            {
              "part": "bigint / symbol",
              "meaning": "Large whole numbers and unique identifiers; these remain JavaScript runtime values."
            },
            {
              "part": "null / undefined",
              "meaning": "Two distinct missing-value types."
            }
          ]
        },
        {
          "title": "Arrays and readonly lists",
          "language": "typescript",
          "code": "const names: string[] = [];\nconst labels: Array<string> = [];\nconst fixed: readonly string[] = [];",
          "parts": [
            {
              "part": "string[]",
              "meaning": "An array whose elements are strings."
            },
            {
              "part": "Array<string>",
              "meaning": "Another spelling for an array of strings."
            },
            {
              "part": "readonly string[]",
              "meaning": "A string array that cannot be changed through this reference."
            }
          ]
        },
        {
          "title": "A named tuple with an optional element",
          "language": "typescript",
          "code": "type Entry = [name: string, score?: number];\nconst entry: Entry = [\"Mango\"];",
          "parts": [
            {
              "part": "[name: string, score?: number]",
              "meaning": "The first position holds text; the second optionally holds a number."
            },
            {
              "part": "name",
              "meaning": "A label explaining the first position."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Simple values and containers",
          "points": [
            "A primitive is a simple value such as text or a number. Picture a shopping list beside a tray with separately labelled compartments.",
            "Use string for text, number for ordinary numbers, and boolean for true or false. These names describe values you already use in JavaScript.",
            "Use lowercase names such as string and number, never String or Number. The capitalized forms describe wrapper objects and usually give misleading type agreements."
          ]
        },
        {
          "heading": "Other primitive types",
          "points": [
            "The bigint type describes whole numbers written with n, such as 12n. It supports integers beyond the safe whole number range of number.",
            "The symbol type describes unique identifiers made with Symbol(). Two calls with the same description still produce different identifiers, just as in JavaScript.",
            "The null and undefined types describe their matching values. Under strict checking, ordinary string or number variables cannot hold either without explicitly allowing it."
          ]
        },
        {
          "heading": "Lists with one element rule",
          "points": [
            "An array type describes allowed elements in a list of changing length. Both string[] and Array<string> mean an array whose elements are strings.",
            "A readonly array blocks changes through that typed reference. You can read elements and call map, but cannot assign elements or call push.",
            "Readonly does not freeze the underlying JavaScript array or its nested objects. Another writable reference can still change shared contents while your reference stays readonly."
          ]
        },
        {
          "heading": "Positions with separate rules",
          "points": [
            "A tuple describes known positions with their own types. A plain [string, number] tuple expects two elements, with text first and a number second.",
            "Named tuple elements add readable labels, such as [name: string, score: number]. These labels help readers but create no named properties on the array.",
            "An optional tuple element may be left out, as in [name: string, score?: number]. Reading the missing score produces undefined, so handle that possibility."
          ]
        },
        {
          "heading": "Inference and useful pairs",
          "points": [
            "An array literal normally infers an array, even with const. An explicit tuple annotation, or as const, preserves positions; as const also makes them readonly.",
            "Destructuring means taking array positions into separate variables with square brackets. With a tuple, each variable keeps the type belonging to its own position.",
            "The compartment tray matches a hook-like [value, setValue] return. One position holds a value; the other holds a function, avoiding a loosely typed list."
          ]
        }
      ],
      "terms": [
        {
          "term": "primitive",
          "meaning": "A simple JavaScript value such as text, a number, or a boolean."
        },
        {
          "term": "array type",
          "meaning": "A type describing the allowed elements of a list."
        },
        {
          "term": "readonly",
          "meaning": "A restriction preventing changes through a particular typed reference."
        },
        {
          "term": "tuple",
          "meaning": "An array type describing particular positions and their types."
        },
        {
          "term": "optional element",
          "meaning": "A tuple position that may be omitted."
        },
        {
          "term": "destructuring",
          "meaning": "Taking array positions or object properties into separate variables."
        }
      ],
      "examples": [
        {
          "title": "Simple types do not change JavaScript values",
          "environment": "node",
          "language": "typescript",
          "code": "const name: string = \"Reader\";\nconst count: number = 3;\nconst ready: boolean = true;\nconsole.log(name, count, ready);",
          "walkthrough": [
            "Each annotation describes an allowed value; nothing converts the values.",
            "The emitted JavaScript keeps the same three assignments without their annotations."
          ],
          "output": "Reader 3 true"
        },
        {
          "title": "A list and a pair",
          "language": "typescript",
          "environment": "node",
          "code": "const colors: Array<string> = [\"red\", \"blue\"];\nconst result: [string, number] = [colors[0], 2];\nconst [color, count] = result;\nconsole.log(`${color}: ${count}`);",
          "walkthrough": [
            "Step 1: Declare the list using the Array<string> spelling.",
            "Step 2: Give each tuple position its own type.",
            "Step 3: Keep string and number when destructuring the tuple.",
            "Step 4: Print the two positions together.",
            "Step 5: The output is \"red: 2\"."
          ],
          "output": "red: 2"
        },
        {
          "title": "Readonly is a view, not a runtime freeze",
          "environment": "node",
          "language": "typescript",
          "code": "const colors: string[] = [\"red\"];\nconst view: readonly string[] = colors;\ncolors.push(\"blue\");\nconsole.log(view.join(\", \"));",
          "walkthrough": [
            "Both variables point at the same array. view rejects writes through its declared type.",
            "The writable colors reference can still push. Reading through view sees that shared change.",
            "Object.freeze is a separate runtime mechanism; a readonly annotation does not invoke it."
          ],
          "output": "red, blue"
        },
        {
          "title": "Tuple positions and an optional value",
          "environment": "node",
          "language": "typescript",
          "code": "type Score = [name: string, points?: number];\nconst first: Score = [\"Mango\"];\nconst second: Score = [\"Pear\", 5];\nfor (const [name, points] of [first, second]) {\n  console.log(`${name}: ${points ?? \"not scored\"}`);\n}",
          "walkthrough": [
            "The tuple always has a string first; its numeric second position may be absent.",
            "Destructuring keeps the position types. points may be undefined, so ?? provides an explicit missing-value message.",
            "Tuple labels document positions; they do not create .name or .points properties."
          ],
          "output": "Mango: not scored\nPear: 5"
        }
      ],
      "keyPoints": [
        "Use lowercase primitive type names.",
        "string[] and Array<string> describe the same element rule.",
        "Readonly restricts writes through a reference and does not freeze values.",
        "Tuples give known positions separate types.",
        "Tuple labels improve readability without adding object properties.",
        "Array literals need a tuple annotation or as const to retain positions."
      ],
      "commonMistakes": [
        "Using String instead of string chooses a wrapper object type.",
        "Assuming const makes an array readonly permits unintended writes.",
        "Expecting tuple labels to become object keys confuses labels with properties."
      ],
      "links": [
        {
          "title": "Object Types: Tuple Types",
          "url": "https://www.typescriptlang.org/docs/handbook/2/objects.html#tuple-types",
          "kind": "article",
          "language": "English",
          "why": "Explains arrays, fixed positions, and readonly tuples with concrete examples."
        }
      ]
    },
    {
      "topicId": "ts-object-types",
      "summary": "Object types describe required and optional properties. They let you state which fields your code needs and which writes it allows.",
      "syntax": [
        {
          "title": "A reusable object shape",
          "language": "typescript",
          "code": "type Profile = {\n  readonly id: number;\n  nickname?: string;\n  address: { city: string };\n};",
          "parts": [
            {
              "part": "readonly id: number",
              "meaning": "The id is numeric and cannot be reassigned through this type."
            },
            {
              "part": "nickname?: string",
              "meaning": "The nickname property may be omitted."
            },
            {
              "part": "address: { city: string }",
              "meaning": "The address must contain a string city property."
            }
          ]
        },
        {
          "title": "A string-keyed dictionary",
          "language": "typescript",
          "code": "type Counts = { [key: string]: number };\nconst counts: Counts = { apples: 2 };",
          "parts": [
            {
              "part": "[key: string]: number",
              "meaning": "String property names map to number values."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A form for an object",
          "points": [
            "An object type describes the properties your code expects. Think of a form listing the required fields before somebody fills in their details.",
            "Write a small shape inline, such as const item: { title: string } = { title: \"Guide\" }. Inline means directly where the type is needed.",
            "A type alias gives an existing type a reusable name. Writing type Item = { title: string } lets several functions share the same form."
          ]
        },
        {
          "heading": "Missing and protected fields",
          "points": [
            "An optional property uses a question mark, such as nickname?: string. The object can omit nickname entirely while still satisfying the described shape.",
            "Reading nickname gives string | undefined under strict checking. A union, written with |, allows any one of its listed types; check before using text methods.",
            "A readonly property cannot be reassigned through that type. It does not freeze the object, and a readonly object property can still contain writable fields."
          ]
        },
        {
          "heading": "Objects inside objects",
          "points": [
            "A nested object type describes a property containing another object. For address: { city: string }, the address must provide its own city field.",
            "Optional outer objects need checking before reading their inner fields. Optional chaining, the JavaScript ?. operator, safely returns undefined when the outer value is missing.",
            "Keep the form comparison in mind when nesting shapes. Each inner form has its own required fields, so a matching outer property name is insufficient."
          ]
        },
        {
          "heading": "Keys chosen later",
          "points": [
            "An index signature describes values under keys you do not know beforehand. The shape { [key: string]: number } accepts string keys with numeric values.",
            "Declared properties must also fit a string index signature. A text title cannot sit alongside that signature because its value would break the number rule.",
            "Record is a built-in helper creating an object type from keys and a value type. Prefer Record<\"apples\" | \"pears\", number> for known required keys."
          ]
        },
        {
          "heading": "Extra fields and broad types",
          "points": [
            "Excess property checks reject unexpected fields in directly checked object literals. An object literal is an object written with braces, such as { title: \"Guide\" }.",
            "A variable with extra properties is usually accepted when required fields match. This checks needed structure; it does not remove or hide extra fields during execution.",
            "The type {} allows every value except null and undefined. The object type rejects primitive values; neither describes a specific set of fields by itself."
          ]
        }
      ],
      "terms": [
        {
          "term": "type alias",
          "meaning": "A reusable name for a type."
        },
        {
          "term": "optional property",
          "meaning": "An object field that may be absent."
        },
        {
          "term": "union",
          "meaning": "A type allowing any one of several listed types."
        },
        {
          "term": "index signature",
          "meaning": "A rule describing values stored under keys chosen later."
        },
        {
          "term": "Record",
          "meaning": "A built-in helper creating an object type from keys and a value type."
        },
        {
          "term": "excess property check",
          "meaning": "A check rejecting unexpected properties in directly checked object literals."
        }
      ],
      "examples": [
        {
          "title": "An optional nickname",
          "language": "typescript",
          "environment": "node",
          "code": "type Person = { readonly id: number; nickname?: string };\nconst person: Person = { id: 7 };\nconsole.log(person.nickname ?? \"Guest\");",
          "walkthrough": [
            "Step 1: Describe a protected identifier and an optional nickname.",
            "Step 2: Create the object without its optional property.",
            "Step 3: Provide a fallback when reading the missing nickname.",
            "Step 4: The output is \"Guest\"."
          ],
          "output": "Guest"
        },
        {
          "title": "Read one nested shape",
          "environment": "node",
          "language": "typescript",
          "code": "type Product = { title: string; stock: { count: number } };\nconst product: Product = { title: \"Notebook\", stock: { count: 3 } };\nconsole.log(product.title, product.stock.count);",
          "walkthrough": [
            "The outer object requires title and stock.",
            "The nested stock object independently requires a numeric count. Matching only the outer property names is not enough."
          ],
          "output": "Notebook 3"
        },
        {
          "title": "A dictionary and a fixed set of keys",
          "environment": "node",
          "language": "typescript",
          "code": "type Counts = { [key: string]: number };\nconst counts: Counts = {};\ncounts.pens = 3;\nconst limits: Record<\"minimum\" | \"maximum\", number> = { minimum: 1, maximum: 5 };\nconsole.log(counts.pens);\nconsole.log(limits.minimum, limits.maximum);",
          "walkthrough": [
            "The index signature permits keys chosen later with numeric values.",
            "Record with this literal key union requires both minimum and maximum.",
            "An arbitrary dictionary does not guarantee every key exists. Enable noUncheckedIndexedAccess for compiler assistance with possibly missing reads."
          ],
          "output": "3\n1 5"
        }
      ],
      "keyPoints": [
        "Object shapes can be inline or named with type aliases.",
        "Reading an optional property includes undefined.",
        "Readonly protects writes through the given type.",
        "Index signatures describe keys chosen later.",
        "Record suits known sets of required keys.",
        "Fresh object literals receive excess property checks."
      ],
      "commonMistakes": [
        "Calling a method on an optional property without checking can use undefined.",
        "Adding an unrelated text property to a numeric string index signature breaks its rule.",
        "Using {} to mean an empty object accepts many unintended values."
      ],
      "links": [
        {
          "title": "Object Types",
          "url": "https://www.typescriptlang.org/docs/handbook/2/objects.html",
          "kind": "article",
          "language": "English",
          "why": "Covers optional properties, readonly fields, dictionaries, and extra property checks."
        }
      ]
    },
    {
      "topicId": "ts-type-vs-interface",
      "summary": "Both type aliases and interfaces describe object shapes. Choose based on the kinds of types and extension behavior you need.",
      "syntax": [
        {
          "title": "An interface extending a shape",
          "language": "typescript",
          "code": "interface Item {\n  title: string;\n}\ninterface StockedItem extends Item {\n  count: number;\n}",
          "parts": [
            {
              "part": "interface Item",
              "meaning": "Declares a named object shape."
            },
            {
              "part": "extends Item",
              "meaning": "Includes Item requirements in the new interface."
            }
          ]
        },
        {
          "title": "An alias combining shapes",
          "language": "typescript",
          "code": "type Item = { title: string };\ntype StockedItem = Item & { count: number };",
          "parts": [
            {
              "part": "type Item",
              "meaning": "Gives the object type a name."
            },
            {
              "part": "&",
              "meaning": "Requires a value to satisfy both types."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Two ways to describe a form",
          "points": [
            "An interface names an object shape with required members. Think of it as a reusable form, much like an object shape named with type.",
            "Both choices describe optional fields, readonly fields, and function properties. A value can satisfy either shape by providing the members that the shape requires.",
            "Neither declaration creates a JavaScript object or checks data during execution. Changing the spelling alone does not change how existing objects behave when code runs."
          ]
        },
        {
          "heading": "What aliases can name",
          "points": [
            "A type alias can name a primitive, a union, or a tuple. An interface cannot directly declare any of those as its whole meaning.",
            "A mapped type builds properties by walking through a set of keys. A type alias can name that result directly, which helps avoid repeated fields.",
            "A conditional type chooses a type using a type-level test. Aliases can directly describe these choices; interfaces describe object shapes instead of general type calculations."
          ]
        },
        {
          "heading": "Reopening and extending shapes",
          "points": [
            "Declaration merging combines compatible interface declarations with the same name in one scope. It is like adding agreed fields to an existing shared form.",
            "A type alias cannot be reopened through declaration merging. Use a new alias when you need to build another type from its existing meaning.",
            "An interface uses extends to require fields from another object shape. It can extend a suitable object alias too, but cannot extend a union directly."
          ]
        },
        {
          "heading": "Combining shapes and implementing them",
          "points": [
            "An intersection, written with &, requires a value to satisfy both types. Unlike interface merging, it creates a combined requirement without reopening either original name.",
            "Conflicting fields fail differently: interface extension rejects incompatible declarations early. An intersection can leave a field as never, a type with no possible value.",
            "A class can implement either an interface or a suitable object alias. Implement means checking its shape; unions cannot generally serve as these class agreements."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Use interface for public object shapes that others may extend or merge. Use type for unions, tuples, primitives, and types built from other types.",
            "Follow an existing team convention when both choices fit equally well. Consistent names and predictable extension rules often matter more than your preferred declaration spelling.",
            "In an interview, explain the required behavior before stating your preference. Error messages can display alias names or expanded shapes differently; neither guarantees simpler errors."
          ]
        }
      ],
      "terms": [
        {
          "term": "interface",
          "meaning": "A named declaration describing an object shape."
        },
        {
          "term": "mapped type",
          "meaning": "A type that builds properties from a set of keys."
        },
        {
          "term": "conditional type",
          "meaning": "A type that chooses a result using a type-level test."
        },
        {
          "term": "declaration merging",
          "meaning": "Combining compatible declarations with the same name into one interface."
        },
        {
          "term": "intersection",
          "meaning": "A type requiring a value to satisfy all combined types."
        },
        {
          "term": "never",
          "meaning": "A type with no possible value."
        }
      ],
      "examples": [
        {
          "title": "The same shape twice",
          "language": "typescript",
          "environment": "node",
          "code": "interface Label { text: string }\ntype LabelCopy = { text: string };\nconst first: Label = { text: \"Ready\" };\nconst second: LabelCopy = first;\nconsole.log(second.text);",
          "walkthrough": [
            "Step 1: Name an object shape with interface.",
            "Step 2: Name the same object shape with an alias.",
            "Step 3: Create a value satisfying the interface.",
            "Step 4: Accept the same structure through the alias.",
            "Step 5: Print the shared text field.",
            "Step 6: The output is \"Ready\"."
          ],
          "output": "Ready"
        },
        {
          "title": "Extend an interface before combining more tools",
          "environment": "node",
          "language": "typescript",
          "code": "interface Named { name: string }\ninterface Stocked extends Named { count: number }\nconst item: Stocked = { name: \"Pen\", count: 3 };\nconsole.log(item.name, item.count);",
          "walkthrough": [
            "Named describes one requirement. Stocked extends it with a count.",
            "Both fields are required; extends is a type relationship here, not construction of a JavaScript object."
          ],
          "output": "Pen 3"
        },
        {
          "title": "Reopen a compatible interface",
          "environment": "node",
          "language": "typescript",
          "code": "interface Profile { name: string }\ninterface Profile { age: number }\nconst profile: Profile = { name: \"Reader\", age: 29 };\nconsole.log(profile.name, profile.age);",
          "walkthrough": [
            "The two declarations merge into one Profile with both required fields.",
            "This does not create or update an actual profile object. A type alias cannot be reopened with a second declaration of the same name."
          ],
          "output": "Reader 29"
        },
        {
          "title": "Merge, extend, and implement",
          "language": "typescript",
          "environment": "node",
          "code": "interface Product { title: string }\ninterface Product { price: number }\ninterface ListedProduct extends Product { code: string }\ntype Stock = { count: number };\ntype InventoryItem = ListedProduct & Stock;\nclass ShelfItem implements InventoryItem {\n  title = \"Notebook\";\n  price = 4;\n  code = \"N1\";\n  count = 3;\n}\nconst item = new ShelfItem();\nconsole.log(`${item.code}: ${item.count}`);",
          "walkthrough": [
            "Step 1: Start the interface with a title.",
            "Step 2: Merge a compatible price field into the same interface.",
            "Step 3: Extend the merged shape with a code.",
            "Step 4: Name another object shape using an alias.",
            "Step 5: Require the extended interface and stock shape together.",
            "Step 6: Check a class against the combined object alias.",
            "Step 7: Provide the required title field.",
            "Step 8: Provide the merged price field.",
            "Step 9: Provide the extension field.",
            "Step 10: Provide the intersection field.",
            "Step 11: Create an instance satisfying every requirement.",
            "Step 12: Print two fields from the combined shape.",
            "Step 13: The output is \"N1: 3\"."
          ],
          "output": "N1: 3"
        },
        {
          "title": "An interface cannot extend a union (does not compile)",
          "language": "typescript",
          "environment": "node",
          "code": "type Id = string | number;\ninterface WideId extends Id {}",
          "walkthrough": [
            "Step 1: Declare Id as a union that accepts a string or a number.",
            "Step 2: Try to make an interface extend that union; an interface can extend only an object type.",
            "Step 3: The compiler stops with this message."
          ],
          "output": "error TS2312: An interface can only extend an object type or intersection of object types with statically known members."
        }
      ],
      "keyPoints": [
        "Both declarations can describe ordinary object shapes.",
        "Aliases can directly name unions, tuples, and primitive types.",
        "Interfaces support declaration merging.",
        "extends checks inheritance conflicts early; intersections combine requirements.",
        "Classes can implement interfaces and suitable object aliases.",
        "Choose a consistent convention and explain the needed behavior."
      ],
      "commonMistakes": [
        "Trying to reopen a type alias with another declaration creates a duplicate name error.",
        "Expecting an intersection to overwrite a conflicting field misunderstands its combined requirements.",
        "Assuming implements creates missing class fields confuses checking with runtime construction."
      ],
      "links": [
        {
          "title": "Everyday Types: Type Aliases and Interfaces",
          "url": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces",
          "kind": "article",
          "language": "English",
          "why": "Compares the declarations side by side with small examples."
        }
      ]
    },
    {
      "topicId": "ts-any-unknown-never",
      "summary": "any skips checking, unknown requires checks before type-specific use, and never represents impossible values. Choose the type that matches what you actually know.",
      "syntax": [
        {
          "title": "any accepts an unchecked operation",
          "language": "typescript",
          "code": "const unchecked: any = 42;\nconst claimedText: string = unchecked;",
          "parts": [
            {
              "part": "any",
              "meaning": "Most operations and assignments bypass useful checks for this value."
            },
            {
              "part": "claimedText: string",
              "meaning": "The annotation does not convert or inspect the actual number."
            }
          ]
        },
        {
          "title": "Check an unknown input",
          "language": "typescript",
          "code": "function display(value: unknown): string {\n  if (typeof value === \"string\") return value;\n  return \"Unknown\";\n}",
          "parts": [
            {
              "part": "unknown",
              "meaning": "The input may hold any value, so check before type-specific use."
            },
            {
              "part": "typeof value === \"string\"",
              "meaning": "This runtime test lets the checker treat value as string here."
            }
          ]
        },
        {
          "title": "Describe a function that cannot return",
          "language": "typescript",
          "code": "function fail(message: string): never {\n  throw new Error(message);\n}",
          "parts": [
            {
              "part": ": never",
              "meaning": "The function cannot finish by returning a value."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Three different promises",
          "points": [
            "Think of an incoming parcel: its contents might be trusted, unchecked, or impossible. These types describe your knowledge rather than changing what arrives during execution.",
            "The any type turns off most checking for that value. Property access and calls are accepted even when the operations might fail during execution.",
            "Any can spread silently through assignments and expressions that use it. Copying an unchecked value into another variable often carries the same missing protection forward."
          ]
        },
        {
          "heading": "Keep unknown data contained",
          "points": [
            "The unknown type accepts any value but blocks type-specific operations until checked. You can store or pass it safely without pretending its contents are understood.",
            "Narrowing means using evidence to reduce the possible types of a value. A typeof test can let TypeScript treat an unknown value as a string.",
            "Unlike the unchecked parcel, an unknown parcel needs inspection before use. Checking its contents in JavaScript gives the compiler evidence and also protects the running code."
          ]
        },
        {
          "heading": "Inputs that need inspection",
          "points": [
            "Use unknown for JSON results, outside input, and values caught by catch. Those sources may contain a different kind of value than your code expects.",
            "JSON.parse returns any in the standard types, so explicitly store its result as unknown. Then test the needed properties instead of assuming parsing validates their shape.",
            "Strict mode makes catch variables unknown unless that setting is overridden. A thrown value need not be an Error, so check before reading its message."
          ]
        },
        {
          "heading": "Missing types and impossible paths",
          "points": [
            "Implicit any means the compiler falls back to any without an explicit annotation. The noImplicitAny option reports these gaps, including ordinary untyped function parameters.",
            "Strict mode enables noImplicitAny unless it is explicitly overridden. Writing any yourself is still allowed, so a passing strict check does not remove every escape hatch.",
            "Never also describes a function that always throws or never finishes. An impossible remaining case can be assigned to never to reveal cases you forgot."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Prefer unknown when you have not inspected a value yet. Write a real check that proves the operation you need, rather than merely asserting trust.",
            "Use any only as a short, commented escape hatch when a practical boundary cannot yet be typed. Keep its reach small and plan its replacement.",
            "Use never to check that every allowed case was handled. In interviews, explain that unknown needs evidence, any skips checking, and never has no values."
          ]
        }
      ],
      "terms": [
        {
          "term": "any",
          "meaning": "A type that skips most checking for a value."
        },
        {
          "term": "unknown",
          "meaning": "A type accepting any value while requiring checks before type-specific operations."
        },
        {
          "term": "narrowing",
          "meaning": "Using evidence to reduce a value to fewer possible types."
        },
        {
          "term": "implicit any",
          "meaning": "An any type introduced without an explicit any annotation."
        },
        {
          "term": "noImplicitAny",
          "meaning": "A compiler setting reporting places that implicitly fall back to any."
        }
      ],
      "examples": [
        {
          "title": "any can carry the wrong promise",
          "environment": "node",
          "language": "typescript",
          "code": "const unchecked: any = 42;\nconst claimedText: string = unchecked;\nconsole.log(typeof claimedText);\nconsole.log(claimedText.length);",
          "walkthrough": [
            "The any assignment bypasses the normal number-to-string incompatibility.",
            "The actual value remains a number. A length read produces undefined here; calling a nonexistent method could instead throw.",
            "Use unknown and a real guard when the contents have not been checked."
          ],
          "output": "number\nundefined"
        },
        {
          "title": "Inspect a parcel",
          "language": "typescript",
          "environment": "node",
          "code": "const parcel: unknown = \"ready\";\nif (typeof parcel === \"string\") {\n  console.log(parcel.toUpperCase());\n}",
          "walkthrough": [
            "Step 1: Store an outside-style value without trusting its type.",
            "Step 2: Narrow the value with a runtime string check.",
            "Step 3: Use a string method only after evidence makes it safe.",
            "Step 4: The output is \"READY\"."
          ],
          "output": "READY"
        },
        {
          "title": "Check JSON and every case",
          "language": "typescript",
          "environment": "node",
          "code": "type State = \"idle\" | \"ready\";\nfunction label(state: State): string {\n  switch (state) {\n    case \"idle\": return \"Waiting\";\n    case \"ready\": return \"Start\";\n    default: {\n      const impossible: never = state;\n      throw new Error(String(impossible));\n    }\n  }\n}\nconst input: unknown = JSON.parse('\"ready\"');\nif (input === \"idle\" || input === \"ready\") {\n  console.log(label(input));\n}",
          "walkthrough": [
            "Step 1: Limit state values to two exact choices.",
            "Step 2: Accept only a checked state.",
            "Step 3: Separate the allowed states into branches.",
            "Step 4: Handle idle explicitly.",
            "Step 5: Handle ready explicitly.",
            "Step 6: Open a branch intended for impossible states.",
            "Step 7: Require that no state remains; adding a new choice would reveal a missing branch.",
            "Step 8: Throw if execution somehow reaches the impossible branch.",
            "Step 9: Contain the parser result as unknown.",
            "Step 10: Validate that the input matches an allowed choice.",
            "Step 11: Print the label after the check proves the input is safe.",
            "Step 12: The output is \"Start\"."
          ],
          "output": "Start"
        },
        {
          "title": "Using unknown without a check (does not compile)",
          "language": "typescript",
          "environment": "node",
          "code": "const input: unknown = \"hello\";\nconsole.log(input.toUpperCase());",
          "walkthrough": [
            "Step 1: Store a string in a variable whose type is unknown.",
            "Step 2: Call a string method on it; unknown allows no such operation before a check.",
            "Step 3: The compiler stops with this message."
          ],
          "output": "error TS18046: 'input' is of type 'unknown'."
        }
      ],
      "keyPoints": [
        "any disables most checking and can spread.",
        "unknown accepts values but requires evidence before type-specific use.",
        "Narrowing relies on checks the compiler understands.",
        "Strict mode enables noImplicitAny unless overridden.",
        "JSON.parse needs deliberate containment and validation.",
        "never helps detect unhandled cases."
      ],
      "commonMistakes": [
        "Replacing unknown with any to silence an error removes the check you need.",
        "Assuming JSON.parse validates a desired object shape trusts unchecked data.",
        "Expecting strict mode to reject explicitly written any overstates its protection."
      ],
      "links": [
        {
          "title": "More on Functions: Other Types to Know About",
          "url": "https://www.typescriptlang.org/docs/handbook/2/functions.html#other-types-to-know-about",
          "kind": "article",
          "language": "English",
          "why": "Shows unknown and never beside short function examples."
        }
      ]
    },
    {
      "topicId": "ts-literal-const",
      "summary": "Literal types keep exact choices in your types. as const preserves exact values and readonly properties in literal expressions.",
      "syntax": [
        {
          "title": "A small set of choices",
          "language": "typescript",
          "code": "type Direction = \"up\" | \"down\";\nconst direction: Direction = \"up\";",
          "parts": [
            {
              "part": "\"up\" | \"down\"",
              "meaning": "A union permitting exactly these two strings."
            }
          ]
        },
        {
          "title": "Derive choices from a const array",
          "language": "typescript",
          "code": "const ROLES = [\"reader\", \"editor\"] as const;\ntype Role = typeof ROLES[number];",
          "parts": [
            {
              "part": "as const",
              "meaning": "Preserves literal values and makes this array a readonly tuple."
            },
            {
              "part": "typeof ROLES",
              "meaning": "Reads the type of the existing ROLES value."
            },
            {
              "part": "[number]",
              "meaning": "Selects the possible element types from that array type."
            }
          ]
        },
        {
          "title": "Preserve object property values",
          "language": "typescript",
          "code": "const settings = {\n  direction: \"up\"\n} as const;",
          "parts": [
            {
              "part": "as const",
              "meaning": "Keeps direction as readonly with the exact type \"up\"."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Keep a specific choice",
          "points": [
            "Think of a direction sign with two permitted arrows instead of an empty text box. Literal types keep those specific choices visible while you write code.",
            "The type \"left\" allows only that string, and 42 allows only that number. These exact choices help catch spelling mistakes before execution begins.",
            "A union such as type Direction = \"up\" | \"down\" combines exact choices. A function accepting Direction rejects other strings even when they describe plausible directions."
          ]
        },
        {
          "heading": "Why exact values become broader",
          "points": [
            "Widening means choosing a broader type instead of an exact value type. A let direction = \"up\" declaration usually widens the variable to string.",
            "A const direction = \"up\" declaration keeps the exact type \"up\". The name cannot later receive another string, so keeping that precise choice makes sense.",
            "A const object still has writable properties, so { direction: \"up\" } normally gives direction the type string. The surrounding const does not protect individual fields."
          ]
        },
        {
          "heading": "The property widening problem",
          "points": [
            "Passing that object property to a Direction parameter fails because string allows too many values. The checker cannot assume a writable property stayed within your choices.",
            "An explicit annotation such as { direction: Direction } keeps the property writable within the union. Use it when the direction needs to change between allowed values.",
            "Alternatively, as const keeps the object property readonly with its exact value. This matches the sign comparison: the stored arrow stays a specific permitted choice."
          ]
        },
        {
          "heading": "What as const preserves",
          "points": [
            "A const assertion is the instruction written as const after a literal expression. It preserves literal values, makes object properties readonly, and makes arrays readonly tuples.",
            "Nested literals written inside that expression also keep their readonly structure. Already existing objects or arrays referenced from the expression can still have writable contents.",
            "These restrictions belong to type checking and do not call Object.freeze. Choose runtime freezing separately if running JavaScript must actively block changes to object properties."
          ]
        },
        {
          "heading": "Build types from a value list",
          "points": [
            "In a type expression, typeof reads the type of an existing value. Unlike JavaScript typeof during execution, it does not produce a text result.",
            "An indexed access type selects a property or element type from another type. In typeof ROLES[number], number selects the possible element types from ROLES.",
            "With a const array, those elements remain exact strings, so Role becomes \"reader\" | \"editor\". Without as const, the same list normally produces the broader string type."
          ]
        }
      ],
      "terms": [
        {
          "term": "widening",
          "meaning": "Choosing a broader type instead of keeping one exact value."
        },
        {
          "term": "const assertion",
          "meaning": "The as const instruction preserving literal values and readonly literal structure."
        },
        {
          "term": "typeof in types",
          "meaning": "An operator reading the type of an existing value."
        },
        {
          "term": "indexed access type",
          "meaning": "A type expression selecting property or element types from another type."
        }
      ],
      "examples": [
        {
          "title": "An exact direction",
          "language": "typescript",
          "environment": "node",
          "code": "type Direction = \"up\" | \"down\";\nfunction move(direction: Direction): string {\n  return `Moving ${direction}`;\n}\nconst settings = { direction: \"up\" } as const;\nconsole.log(move(settings.direction));",
          "walkthrough": [
            "Step 1: Name the two allowed literal choices.",
            "Step 2: Require one of those choices as input.",
            "Step 3: Return text containing the checked direction.",
            "Step 4: Prevent property widening by preserving the exact literal.",
            "Step 5: Pass the preserved choice to the function and print its result.",
            "Step 6: The output is \"Moving up\"."
          ],
          "output": "Moving up"
        },
        {
          "title": "One list for values and types",
          "language": "typescript",
          "environment": "node",
          "code": "const ROLES = [\"reader\", \"editor\"] as const;\ntype Role = typeof ROLES[number];\nfunction permissions(role: Role): string {\n  return role === \"editor\" ? \"read,write\" : \"read\";\n}\nconst selection = { role: \"editor\" } as const;\nconsole.log(ROLES.join(\",\"));\nconsole.log(permissions(selection.role));",
          "walkthrough": [
            "Step 1: Keep the list as a readonly tuple of exact strings.",
            "Step 2: Derive the union of element types from the existing list.",
            "Step 3: Accept only choices derived from the list.",
            "Step 4: Choose permissions using the checked role.",
            "Step 5: Preserve the selected role instead of widening it to string.",
            "Step 6: Print the same list that supplied the type choices.",
            "Step 7: Print permissions for the preserved selection.",
            "Step 8: The output is \"reader,editor\\nread,write\"."
          ],
          "output": "reader,editor\nread,write"
        },
        {
          "title": "A widened property is not a literal choice (does not compile)",
          "language": "typescript",
          "environment": "node",
          "code": "type Direction = \"up\" | \"down\";\nfunction move(to: Direction) {}\nconst step = { to: \"up\" };\nmove(step.to);",
          "walkthrough": [
            "Step 1: Declare Direction as a union of two exact strings.",
            "Step 2: Declare move, which accepts only a Direction.",
            "Step 3: Create an object whose to property is writable, so it is widened to string.",
            "Step 4: Pass step.to to move; a general string is not one of the two choices.",
            "Step 5: The compiler stops with this message."
          ],
          "output": "error TS2345: Argument of type 'string' is not assignable to parameter of type 'Direction'."
        },
        {
          "title": "Choose a writable union instead of one fixed literal",
          "environment": "node",
          "language": "typescript",
          "code": "type Direction = \"up\" | \"down\";\nconst settings: { direction: Direction } = { direction: \"up\" };\nsettings.direction = \"down\";\nconsole.log(settings.direction);",
          "walkthrough": [
            "The property is writable but accepts only the two declared choices.",
            "An as const object would preserve just its initial literal and reject this reassignment through that type."
          ],
          "output": "down"
        },
        {
          "title": "A const assertion does not freeze a referenced array",
          "environment": "node",
          "language": "typescript",
          "code": "const values = [1];\nconst wrapped = { values } as const;\nvalues.push(2);\nconsole.log(wrapped.values.join(\",\"));",
          "walkthrough": [
            "The literal wrapper has a readonly values property, so that property cannot be replaced through wrapped.",
            "Its value refers to an existing mutable array, not a newly frozen copy. The push remains visible through wrapped."
          ],
          "output": "1,2"
        }
      ],
      "keyPoints": [
        "Literal types keep exact string, number, or boolean choices.",
        "let commonly widens primitive literals; const commonly preserves them.",
        "Const object properties can widen because they remain writable.",
        "as const preserves exact values and readonly literal structure.",
        "as const adds no runtime freeze.",
        "typeof ROLES[number] derives a union from a const array."
      ],
      "commonMistakes": [
        "Expecting const alone to preserve exact object property types causes unexpected string widening.",
        "Using as const for a value that must change between choices makes its type too restrictive.",
        "Assuming as const freezes referenced arrays confuses type restrictions with runtime behavior."
      ],
      "links": [
        {
          "title": "Everyday Types: Literal Types",
          "url": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types",
          "kind": "article",
          "language": "English",
          "why": "Explains exact choices, literal inference, and the property widening problem."
        }
      ]
    },
    {
      "topicId": "ts-enums-alternatives",
      "summary": "Enums give names to fixed choices. Literal unions often express the same choices with less generated code.",
      "syntax": [
        {
          "title": "Named choices and alternatives",
          "language": "typescript",
          "code": "enum Status { Waiting, Ready }\nenum Label { Ready = \"ready\" }\ntype State = \"waiting\" | \"ready\";\nconst States = { Ready: \"ready\" } as const;",
          "parts": [
            {
              "part": "enum",
              "meaning": "Creates named members and usually a JavaScript object."
            },
            {
              "part": "as const",
              "meaning": "Keeps literal values and makes object properties readonly in the type."
            },
            {
              "part": "type State = ...",
              "meaning": "A literal union checks allowed strings and is erased."
            },
            {
              "part": "const States = ...",
              "meaning": "A normal JavaScript object supplies named values; as const only changes its checked type."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Named choices",
          "points": [
            "An enum is a named set of choices, like labels on a control panel. Its members give familiar names to fixed values.",
            "A numeric enum uses numbers, starting at zero unless you choose another value. A string enum gives each member explicit text.",
            "Regular enums become real JavaScript objects at run time, when code executes. Most type declarations disappear instead, leaving no such object.",
            "Reverse mapping means looking up a member name from its number. Numeric enums provide this lookup; string enums do not provide it."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "A literal is one exact value; a union joins allowed types with |. Choose string literal unions when only accepted values matter.",
            "Choose an as const object when code needs named values. The object remains; the type adds no extra object at run time.",
            "Avoid const enum for shared code because different build tools can handle its replacement of member references differently. Regular choices are easier.",
            "The example compares the panel labels through enum members and object properties. Use a literal union or as const object unless existing code uses enums."
          ]
        }
      ],
      "terms": [
        {
          "term": "enum",
          "meaning": "An enum names a fixed set of values."
        },
        {
          "term": "literal",
          "meaning": "A literal type accepts one exact value."
        },
        {
          "term": "union",
          "meaning": "A union accepts values from any of its listed types."
        },
        {
          "term": "reverse mapping",
          "meaning": "Reverse mapping finds a numeric enum member name from its number."
        }
      ],
      "examples": [
        {
          "title": "First read a numeric enum",
          "environment": "node",
          "language": "typescript",
          "code": "enum Stage { Waiting, Ready }\nconsole.log(Stage.Waiting, Stage.Ready);\nconsole.log(Stage[1]);",
          "walkthrough": [
            "With no explicit initializers the numeric values begin at zero.",
            "The emitted enum object supports reverse lookup from 1 to Ready. This is runtime code, unlike a type alias."
          ],
          "output": "0 1\nReady"
        },
        {
          "title": "A string enum has explicit values",
          "environment": "node",
          "language": "typescript",
          "code": "enum Stage { Waiting = \"waiting\", Ready = \"ready\" }\nconsole.log(Stage.Ready);",
          "walkthrough": [
            "Each member explicitly supplies its string value.",
            "String enums do not provide the numeric reverse mapping shown in the previous example."
          ],
          "output": "ready"
        },
        {
          "title": "Compare named choices",
          "language": "typescript",
          "environment": "node",
          "code": "enum Stage { Waiting, Ready }\nenum Label { Ready = \"ready\" }\ntype State = \"waiting\" | \"ready\";\nconst States = { Ready: \"ready\" } as const;\nconst state: State = States.Ready;\nconsole.log(Stage.Ready, Stage[1]);\nconsole.log(Label.Ready, state);",
          "walkthrough": [
            "Step 1: Declare numeric choices with Ready equal to one.",
            "Step 2: Declare a string choice whose value is ready.",
            "Step 3: Allow only the two listed strings.",
            "Step 4: Keep named string values in a plain object.",
            "Step 5: Use an object value as an allowed state.",
            "Step 6: Print the numeric value and its reverse lookup.",
            "Step 7: Print both ways of obtaining the ready string.",
            "Step 8: The output is \"1 Ready\\nready ready\"."
          ],
          "output": "1 Ready\nready ready"
        }
      ],
      "keyPoints": [
        "Regular enums create runtime objects.",
        "Numeric enums have reverse mappings.",
        "Literal unions disappear from emitted code.",
        "An as const object itself remains at run time."
      ],
      "commonMistakes": [
        "Expecting string enums to support numeric reverse lookup.",
        "Assuming as const removes the object at run time.",
        "Using const enum without considering build tools."
      ],
      "links": [
        {
          "title": "Enums",
          "url": "https://www.typescriptlang.org/docs/handbook/enums.html",
          "kind": "article",
          "language": "English",
          "why": "Compares numeric enums, string enums, and object alternatives."
        }
      ]
    },
    {
      "topicId": "ts-function-types",
      "summary": "Function types describe which inputs a function accepts and which result it returns. They also let you check functions passed as values.",
      "syntax": [
        {
          "title": "Describe inputs and a result",
          "language": "typescript",
          "code": "function label(count: number, suffix = \"items\"): string {\n  return `${count} ${suffix}`;\n}",
          "parts": [
            {
              "part": "count: number",
              "meaning": "The count argument must be a number."
            },
            {
              "part": "suffix = \"items\"",
              "meaning": "Omitting suffix, or passing undefined, uses this default."
            },
            {
              "part": ": string",
              "meaning": "Every normal return must produce a string."
            }
          ]
        },
        {
          "title": "Name and reuse a function type",
          "language": "typescript",
          "code": "type Formatter = (value: number) => string;\nconst format: Formatter = value => String(value);\nconst sameFormatter: typeof format = format;",
          "parts": [
            {
              "part": "Formatter",
              "meaning": "This name describes a function value."
            },
            {
              "part": "(value: number) => string",
              "meaning": "The function accepts a number and returns a string."
            },
            {
              "part": "typeof format",
              "meaning": "Reads the existing function's input/result type in a type position."
            }
          ]
        },
        {
          "title": "Optional and rest inputs",
          "language": "typescript",
          "code": "function collect(label?: string, ...values: number[]): void {\n  console.log(label, values);\n}",
          "parts": [
            {
              "part": "label?: string",
              "meaning": "The caller may omit this input."
            },
            {
              "part": "...values: number[]",
              "meaning": "Remaining arguments become an array of numbers."
            },
            {
              "part": ": void",
              "meaning": "Callers should not use a result."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Start with the contract",
          "points": [
            "A function type is like an order form: it lists accepted inputs and the expected result. This contract helps callers supply suitable values without reading the function body.",
            "A parameter annotation puts a type after an input name, such as count: number. It helps catch mistaken calls before execution.",
            "A return annotation follows the closing parameter parenthesis. Writing : string means every normal return must provide text of that type.",
            "These labels check your order form while editing. They disappear before execution, so they cannot inspect unexpected values arriving from outside."
          ]
        },
        {
          "heading": "Let simple results explain themselves",
          "points": [
            "Inference means the compiler works out a type from your code. A function returning count * 2 normally gets a number result.",
            "Write the return type yourself for shared functions or important rules. It catches an accidental change where the function is written, before other code starts relying on that changed result.",
            "A function type expression describes a function value: (a: number) => string. A type alias gives that description a reusable name.",
            "Use typeof fn in a type position to reuse an existing function’s type. Here typeof asks for its complete callable description."
          ]
        },
        {
          "heading": "Handle different argument counts",
          "points": [
            "An optional parameter uses ?, as in label?: string. Inside the function, it may be undefined, so handle the missing value.",
            "A default parameter supplies a value when an argument is omitted or explicitly undefined. Passing null does not select the default value.",
            "A rest parameter gathers remaining arguments into one array. Write ...values: number[] when every remaining argument must be a number.",
            "For object parameters, name the object type first. Destructuring pulls out its fields; annotate the whole object after the destructuring pattern."
          ]
        },
        {
          "heading": "Understand functions without useful results",
          "points": [
            "void describes a result callers should ignore. An ordinary function without a return value still produces undefined when JavaScript executes it.",
            "undefined describes that particular value. An explicitly annotated undefined result cannot return a number; a void callback can sometimes ignore one.",
            "A function returning never cannot finish normally, because it throws or keeps running forever. It does not merely return an empty value.",
            "A callback is a function passed into other code. A callback typed () => void may return a value that its caller ignores."
          ]
        }
      ],
      "terms": [
        {
          "term": "parameter annotation",
          "meaning": "A parameter annotation states the type accepted by a named input."
        },
        {
          "term": "return annotation",
          "meaning": "A return annotation states the required type of a function’s normal result."
        },
        {
          "term": "inference",
          "meaning": "Inference is the compiler working out a type from the code."
        },
        {
          "term": "function type expression",
          "meaning": "A function type expression describes accepted inputs and the resulting type."
        },
        {
          "term": "rest parameter",
          "meaning": "A rest parameter collects remaining arguments into an array."
        },
        {
          "term": "callback",
          "meaning": "A callback is a function passed into other code."
        }
      ],
      "examples": [
        {
          "title": "Type one input and result",
          "language": "typescript",
          "environment": "node",
          "code": "function double(value: number): number {\n  return value * 2;\n}\nconsole.log(double(4));",
          "walkthrough": [
            "Step 1: Require one numeric input and promise a numeric result.",
            "Step 2: Return a number that satisfies that promise.",
            "Step 3: Call the checked function and print its result.",
            "Step 4: The output is \"8\"."
          ],
          "output": "8"
        },
        {
          "title": "Optional and default arguments are different",
          "environment": "node",
          "language": "typescript",
          "code": "function greet(name = \"Guest\", note?: string): string {\n  return `${name}: ${note ?? \"No note\"}`;\n}\nconsole.log(greet());\nconsole.log(greet(\"Reader\", \"Ready\"));",
          "walkthrough": [
            "Omitting name uses its Guest default; inside the function it is a string.",
            "An omitted note remains undefined, handled by ??. Passing null would not select the default."
          ],
          "output": "Guest: No note\nReader: Ready"
        },
        {
          "title": "Rest arguments become one typed array",
          "environment": "node",
          "language": "typescript",
          "code": "function total(...amounts: number[]): number {\n  return amounts.reduce((sum, amount) => sum + amount, 0);\n}\nconsole.log(total(2, 3, 4));\nconsole.log(total());",
          "walkthrough": [
            "The rest parameter gathers all supplied numbers into amounts.",
            "The initial reduce value handles the empty list, so a zero-argument call returns 0."
          ],
          "output": "9\n0"
        },
        {
          "title": "A void callback may return a value its caller ignores",
          "environment": "node",
          "language": "typescript",
          "code": "const lengths: number[] = [];\nconst record: (name: string) => void = name => lengths.push(name.length);\nrecord(\"Book\");\nconsole.log(lengths.join(\",\"));",
          "walkthrough": [
            "push returns a numeric new length, but the callback contract says its caller ignores that result.",
            "This differs from an explicitly declared function body returning a number under a :void return annotation.",
            "Do not call number methods on record's statically void result."
          ],
          "output": "4"
        },
        {
          "title": "Build a receipt with typed functions",
          "language": "typescript",
          "environment": "node",
          "code": "type Order = { item: string; price: number };\ntype Money = (amount: number) => string;\nconst money: Money = amount => amount.toFixed(2);\nfunction receipt({ item, price }: Order, note?: string, tax = 0): string {\n  return `${item}: ${money(price + tax)} ${note ?? \"ready\"}`;\n}\nfunction total(...amounts: number[]): number {\n  return amounts.reduce((sum, amount) => sum + amount, 0);\n}\nconst printReceipt: typeof receipt = receipt;\nconsole.log(printReceipt({ item: \"Book\", price: total(8, 2) }));",
          "walkthrough": [
            "Step 1: Name the required fields for the object parameter.",
            "Step 2: Name a function type that converts a number into text.",
            "Step 3: Check this function against Money.",
            "Step 4: Type the whole destructured object, allow a missing note, and default tax to zero.",
            "Step 5: Format the required string result; ?? chooses text when note is missing.",
            "Step 6: Collect numeric arguments into one array.",
            "Step 7: Return the sum of those collected numbers.",
            "Step 8: Reuse the complete type of receipt through typeof.",
            "Step 9: Call the copied function with an object and omit both optional arguments.",
            "Step 10: The output is \"Book: 10.00 ready\"."
          ],
          "output": "Book: 10.00 ready"
        }
      ],
      "keyPoints": [
        "Annotate inputs; simple return types are often inferred.",
        "Write return types to protect important contracts.",
        "Optional parameters can be undefined; defaults handle omitted or undefined arguments.",
        "Type rest parameters as arrays and destructured parameters as whole objects.",
        "void ignores a result, undefined names a value, and never means no normal completion.",
        "typeof fn reuses the type of a function value."
      ],
      "commonMistakes": [
        "Putting a property type inside a destructuring pattern can rename the property instead of annotating it.",
        "Treating void as a guarantee that a callback returns exactly undefined confuses caller expectations with runtime behavior.",
        "Passing null does not activate a default parameter."
      ],
      "links": [
        {
          "title": "More on Functions",
          "url": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
          "kind": "article",
          "language": "English",
          "why": "Small function examples connect parameter types, callbacks, and return types."
        }
      ]
    },
    {
      "topicId": "ts-overloads",
      "summary": "Overloads describe several ways to call one function. They help when the argument determines the return type.",
      "syntax": [
        {
          "title": "Public signatures above one body",
          "language": "typescript",
          "code": "function convert(value: string): number;\nfunction convert(value: number): string;\nfunction convert(value: string | number): number | string {\n  return typeof value === \"string\" ? value.length : String(value);\n}",
          "parts": [
            {
              "part": "function convert(value: string): number;",
              "meaning": "This public signature connects a string argument to a number result."
            },
            {
              "part": "value: string | number",
              "meaning": "The implementation accepts every input promised by the public signatures."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "One body, several call shapes",
          "points": [
            "Think of one counter with separate order forms. An overload is a permitted call shape, written above the function body without a body.",
            "A signature lists the parameter types and return type. Several overload signatures share one implementation, which contains the actual JavaScript work.",
            "The implementation signature must support every overload, but callers cannot use it directly. Only the listed public signatures describe accepted calls.",
            "Put specific overloads before broader ones because order can affect the selected signature. A broad first match can hide a more useful result."
          ]
        },
        {
          "heading": "Keep the contract simple",
          "points": [
            "The example gives each order form a clear result: text produces a number, while a number produces text. The body handles both.",
            "Use a union parameter when several inputs share the same result type. It also accepts a variable already holding those alternative input types.",
            "A generic uses a type parameter, a placeholder chosen for each call. Prefer it when one reusable relationship connects inputs and outputs.",
            "A conditional return type chooses a result type through a type test. It can replace large overload lists, but may make implementation harder."
          ]
        }
      ],
      "terms": [
        {
          "term": "overload",
          "meaning": "An overload describes one accepted way to call a function."
        },
        {
          "term": "signature",
          "meaning": "A signature describes a function’s parameter and return types."
        },
        {
          "term": "generic",
          "meaning": "A generic uses type placeholders to describe reusable relationships."
        },
        {
          "term": "type parameter",
          "meaning": "A type parameter is a placeholder chosen when a generic is used."
        }
      ],
      "examples": [
        {
          "title": "Return a type matched to the input",
          "language": "typescript",
          "environment": "node",
          "code": "function convert(value: string): number;\nfunction convert(value: number): string;\nfunction convert(value: string | number): number | string {\n  return typeof value === \"string\" ? value.length : String(value);\n}\nconsole.log(convert(\"cat\"));\nconsole.log(convert(12).toUpperCase());",
          "walkthrough": [
            "Step 1: Promise a number result for a string.",
            "Step 2: Promise a string result for a number.",
            "Step 3: Accept both inputs in the shared body.",
            "Step 4: Choose the operation using the input’s runtime type.",
            "Step 5: Print the result of the string overload.",
            "Step 6: Use a string method allowed by the number overload.",
            "Step 7: The output is \"3\\n12\"."
          ],
          "output": "3\n12"
        },
        {
          "title": "Use a union when all inputs share one result type",
          "environment": "node",
          "language": "typescript",
          "code": "function size(value: string | readonly unknown[]): number {\n  return value.length;\n}\nconsole.log(size(\"book\"));\nconsole.log(size([1, 2]));",
          "walkthrough": [
            "Both alternatives have a numeric length, so a union is enough.",
            "Overloads are useful when you need different call contracts/results; do not add them merely because two input types are allowed."
          ],
          "output": "4\n2"
        }
      ],
      "keyPoints": [
        "Overload signatures appear above one implementation.",
        "Callers cannot call the implementation signature directly.",
        "Put specific signatures first.",
        "Prefer unions or generics when they express the relationship simply."
      ],
      "commonMistakes": [
        "Adding separate overloads when a union parameter is enough.",
        "Assuming the implementation signature adds another public call shape."
      ],
      "links": [
        {
          "kind": "article",
          "language": "English",
          "title": "Function overloads (TypeScript handbook)",
          "url": "https://www.typescriptlang.org/docs/handbook/2/functions.html#function-overloads",
          "why": "Explains overload signatures above one implementation."
        }
      ]
    },
    {
      "topicId": "ts-callbacks-this",
      "summary": "Callback types describe functions passed into other functions. A this parameter describes the receiver a regular function expects.",
      "syntax": [
        {
          "title": "A callback can ignore a supplied parameter",
          "language": "typescript",
          "code": "type Visit = (item: string, index: number) => void;\nconst visit: Visit = item => console.log(item);",
          "parts": [
            {
              "part": "(item: string, index: number)",
              "meaning": "The caller supplies both values; the callback may choose to ignore index."
            },
            {
              "part": "void",
              "meaning": "The caller ignores any returned result. Optional parameters mean the caller may omit them, a different promise."
            }
          ]
        },
        {
          "title": "A receiver is not an extra runtime argument",
          "language": "typescript",
          "code": "function read(this: { value: number }): number {\n  return this.value;\n}\nconst result = read.call({ value: 2 });",
          "parts": [
            {
              "part": "this: { value: number }",
              "meaning": "An erased receiver annotation for a regular function."
            },
            {
              "part": "read.call(...)",
              "meaning": "Supplies that receiver; it does not pass a normal first value parameter."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Passing work to another function",
          "points": [
            "A callback is a function handed to another function to run later or during a task. Think of leaving instructions with a helper.",
            "Write (item: T, index: number) => void to describe the values a callback receives. T keeps the item type connected to its collection.",
            "A callback can declare fewer parameters than it receives because JavaScript ignores extra arguments. Do not mark parameters optional just to allow this.",
            "Contextual typing means surrounding code supplies missing types. An inline callback receives its parameter types from the function that accepts it, saving repeated annotations."
          ]
        },
        {
          "heading": "Results and receivers",
          "points": [
            "A void callback promises its caller will ignore the result. It may return a value, which explains why pushing into an array works.",
            "A this parameter describes the receiver, the object used as this during a call. function f(this: Window) expects a browser window receiver.",
            "That first this parameter disappears from JavaScript and is not a call argument. Regular functions get their receiver from how they are called.",
            "Arrow functions keep this from their surrounding scope and cannot declare a this parameter. The example’s helper supplies items while its callback ignores indexes."
          ]
        }
      ],
      "terms": [
        {
          "term": "callback",
          "meaning": "A callback is a function passed to another function for that function to call."
        },
        {
          "term": "contextual typing",
          "meaning": "Contextual typing supplies types from the surrounding expression."
        },
        {
          "term": "void",
          "meaning": "A void callback type says the caller ignores its return value."
        },
        {
          "term": "receiver",
          "meaning": "The receiver is the object used as this during a function call."
        }
      ],
      "examples": [
        {
          "title": "Infer a callback input and ignore its index",
          "environment": "node",
          "language": "typescript",
          "code": "function visit(items: string[], callback: (item: string, index: number) => void): void {\n  items.forEach(callback);\n}\nconst lengths: number[] = [];\nvisit([\"cat\", \"bird\"], item => { lengths.push(item.length); });\nconsole.log(lengths.join(\",\"));",
          "walkthrough": [
            "The receiving callback type makes item a string without another annotation.",
            "forEach supplies an index too, but this callback does not need to declare it.",
            "No generic placeholder is needed before learning the basic callback contract."
          ],
          "output": "3,4"
        },
        {
          "title": "Call a regular function with its checked receiver",
          "environment": "node",
          "language": "typescript",
          "code": "function read(this: { value: number }): number {\n  return this.value;\n}\nconsole.log(read.call({ value: 2 }));",
          "walkthrough": [
            "The this annotation describes the required receiver and disappears in emitted JavaScript.",
            "call supplies the actual receiver. An arrow function would capture surrounding this instead of receiving a new one."
          ],
          "output": "2"
        }
      ],
      "keyPoints": [
        "Callbacks can ignore supplied arguments.",
        "Inline callbacks often get contextual parameter types.",
        "A void callback’s returned value is ignored.",
        "A this parameter is erased; arrows capture surrounding this."
      ],
      "commonMistakes": [
        "Making callback indexes optional when the caller always supplies them.",
        "Expecting an arrow function to receive a new this through call."
      ],
      "links": [
        {
          "title": "More on Functions",
          "url": "https://www.typescriptlang.org/docs/handbook/2/functions.html",
          "kind": "article",
          "language": "English",
          "why": "Explains callback parameters, void returns, and explicit this types."
        }
      ]
    },
    {
      "topicId": "ts-unions-narrowing",
      "summary": "A union allows a value to have one of several types. Narrowing uses checks to work safely with the current possibility.",
      "syntax": [
        {
          "title": "Check before using a specific operation",
          "language": "typescript",
          "code": "function describe(value: string | number): string {\n  if (typeof value === \"string\") {\n    return value.toUpperCase();\n  }\n  return value.toFixed(0);\n}",
          "parts": [
            {
              "part": "string | number",
              "meaning": "The input may be either listed type."
            },
            {
              "part": "typeof value === \"string\"",
              "meaning": "This check selects the string possibility."
            },
            {
              "part": "value.toFixed(0)",
              "meaning": "The earlier return leaves only a number here."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "One value, several possibilities",
          "points": [
            "A union is a type listing possible alternatives with |, instead of demanding one fixed type. Think of a delivery box containing shoes or books, where the label lists possibilities before you open it and look inside.",
            "The label lists possible contents, but each delivery contains a particular item. A variable typed string | number holds one current value.",
            "Before checking the contents, use only operations supported by every alternative. Both strings and arrays have length, but numbers do not, so adding number to that union changes which operations are safe.",
            "Narrowing means reducing the possible types using evidence from code. Opening the delivery box resembles checking the value before choosing an operation."
          ]
        },
        {
          "heading": "Use checks that match the value",
          "points": [
            "typeof reads JavaScript’s basic type label. Comparing typeof value with \"string\" lets the compiler treat value as text inside that branch.",
            "Equality checks compare values directly, such as value === null. An unequal branch can then exclude the value that was ruled out.",
            "A truthiness check asks whether JavaScript treats something as true in a condition. It removes null and undefined but also skips zero.",
            "The empty string is also false in a condition. When empty text is valid, compare against null or undefined instead of testing truthiness."
          ]
        },
        {
          "heading": "Inspect objects and arrays",
          "points": [
            "The in operator tests whether a property exists on an object. Check \"name\" in value after establishing an object.",
            "A prototype chain is the sequence of objects JavaScript searches for inherited properties. The in operator searches that chain, so finding a property does not prove its value is valid.",
            "instanceof checks an object against a constructor’s prototype chain. For example, value instanceof Date allows Date methods when that check succeeds.",
            "Array.isArray checks whether a value is an array. Use it to separate string[] from string before calling join, which combines the array’s elements into one piece of text."
          ]
        },
        {
          "heading": "Follow each path through the function",
          "points": [
            "Control flow analysis means the compiler follows possible paths through conditions, assignments, and returns. Each path can carry different information about a value.",
            "Inside a successful check, the value has fewer possible types. After the branches meet, operations must fit the possibilities that still remain.",
            "An early return ends one path immediately, so values from that path cannot reach the statements below it. After returning for strings, a string | number input must be a number on the remaining path.",
            "Assignments can change the current known type again. The declared union still controls which values may be stored in that variable later."
          ]
        },
        {
          "heading": "Handle missing values and changing values",
          "points": [
            "Optional chaining uses ?. to stop a property access when its receiver is null or undefined. That access then produces undefined instead, allowing you to provide a fallback rather than read a property from a missing object.",
            "A condition such as if (user?.name) can narrow user inside its branch. A standalone user?.name expression does not permanently narrow user afterward.",
            "Some narrowing is lost inside callbacks, since values may change before they run. Calls do not universally erase narrowing; mutable assumptions need care.",
            "typeof null is \"object\", so checking only that label is insufficient. Rule out null before reading properties from an otherwise unknown object."
          ]
        },
        {
          "heading": "Read errors as requests for evidence",
          "points": [
            "“Property does not exist on type” often means one union alternative lacks that property. It does not necessarily mean the property name is misspelled.",
            "Find the alternative that lacks the operation, then add a real check before using it. Prefer evidence over forcing acceptance, because the check also chooses what JavaScript actually does when that alternative arrives.",
            "In the fixed example, typeof proves which formatting method is available. Each branch returns text, so callers receive one simple result type.",
            "For interviews, explain the declared alternatives, the runtime check, and the remaining possibilities. That sequence shows why the operation becomes safe after checking."
          ]
        }
      ],
      "terms": [
        {
          "term": "union",
          "meaning": "A union lists the alternative types a value may have."
        },
        {
          "term": "narrowing",
          "meaning": "Narrowing reduces the possible types using evidence from code."
        },
        {
          "term": "truthiness",
          "meaning": "Truthiness is whether JavaScript treats a value as true in a condition."
        },
        {
          "term": "prototype chain",
          "meaning": "A prototype chain is the sequence of objects searched for inherited properties."
        },
        {
          "term": "control flow analysis",
          "meaning": "Control flow analysis follows code paths to track what types remain possible."
        },
        {
          "term": "optional chaining",
          "meaning": "Optional chaining stops an access when its receiver is null or undefined."
        }
      ],
      "examples": [
        {
          "title": "Choose a method after typeof",
          "language": "typescript",
          "environment": "node",
          "code": "function display(value: string | number): string {\n  if (typeof value === \"string\") {\n    return value.toUpperCase();\n  }\n  return value.toFixed(1);\n}\nconsole.log(display(\"ok\"));\nconsole.log(display(4));",
          "walkthrough": [
            "Step 1: Accept either text or a number.",
            "Step 2: Check whether this path received text.",
            "Step 3: Use the string method after that check.",
            "Step 4: Use the number method after the string path returned.",
            "Step 5: Print the result from the string path.",
            "Step 6: Print the result from the number path.",
            "Step 7: The output is \"OK\\n4.0\"."
          ],
          "output": "OK\n4.0"
        },
        {
          "title": "Property presence chooses an object alternative",
          "environment": "node",
          "language": "typescript",
          "code": "type Pet = { meow: string } | { bark: string };\nfunction sound(pet: Pet): string {\n  return \"meow\" in pet ? pet.meow : pet.bark;\n}\nconsole.log(sound({ meow: \"mew\" }));\nconsole.log(sound({ bark: \"woof\" }));",
          "walkthrough": [
            "Both inputs are already typed objects. in checks a property name to select which field can be read.",
            "For unknown data, establish a non-null object and check property values too; in by itself does not validate a schema."
          ],
          "output": "mew\nwoof"
        },
        {
          "title": "Distinguish an array from text",
          "environment": "node",
          "language": "typescript",
          "code": "function list(value: string | string[]): string {\n  return Array.isArray(value) ? value.join(\", \") : value.toUpperCase();\n}\nconsole.log(list([\"red\", \"blue\"]));\nconsole.log(list(\"green\"));",
          "walkthrough": [
            "Array.isArray selects string[] so join is allowed.",
            "The remaining alternative is string, where toUpperCase is allowed."
          ],
          "output": "red, blue\nGREEN"
        },
        {
          "title": "Check an instance before using its methods",
          "environment": "node",
          "language": "typescript",
          "code": "function year(value: Date | string): string {\n  return value instanceof Date ? String(value.getUTCFullYear()) : value;\n}\nconsole.log(year(new Date(\"2025-01-01T00:00:00Z\")));\nconsole.log(year(\"Unknown date\"));",
          "walkthrough": [
            "instanceof Date checks the actual prototype relationship in this example.",
            "Only that branch calls a Date method; fixed UTC data makes its output reproducible."
          ],
          "output": "2025\nUnknown date"
        },
        {
          "title": "Handle several kinds of input",
          "language": "typescript",
          "environment": "node",
          "code": "type Named = { name: string };\nfunction describe(value: Named | Date | string[] | null): string {\n  if (value === null) return \"missing\";\n  if (Array.isArray(value)) return value.join(\", \");\n  if (value instanceof Date) return value.toISOString();\n  if (\"name\" in value) return value.name;\n  return \"unknown\";\n}\nconsole.log(describe(null));\nconsole.log(describe([\"red\", \"blue\"]));\nconsole.log(describe(new Date(\"2025-01-01T00:00:00Z\")));\nconsole.log(describe({ name: \"Reader\" }));",
          "walkthrough": [
            "Step 1: Name the object alternative used by this union.",
            "Step 2: Accept four possible input shapes.",
            "Step 3: Use equality and an early return to remove null.",
            "Step 4: Identify arrays and join their string elements.",
            "Step 5: Identify Date objects before calling a Date method.",
            "Step 6: Use a property existence check for the named object.",
            "Step 7: Provide a fallback if no earlier check returned.",
            "Step 8: Exercise the equality branch.",
            "Step 9: Exercise the array branch.",
            "Step 10: Exercise the instanceof branch with a fixed date.",
            "Step 11: Exercise the in branch.",
            "Step 12: The output is \"missing\\nred, blue\\n2025-01-01T00:00:00.000Z\\nReader\"."
          ],
          "output": "missing\nred, blue\n2025-01-01T00:00:00.000Z\nReader"
        },
        {
          "title": "Fix a method missing from one alternative",
          "language": "typescript",
          "environment": "node",
          "code": "function format(value: string | number): string {\n  // Bug: calling value.toFixed(1) here would reject the string alternative.\n  if (typeof value === \"number\") return value.toFixed(1);\n  return value.toUpperCase();\n}\nconsole.log(format(2));\nconsole.log(format(\"ready\"));",
          "walkthrough": [
            "Step 1: Declare both possible inputs and one shared result type.",
            "Step 2: Identify the typical unsafe access without executing invalid code.",
            "Step 3: Fix the bug by proving the value is a number first.",
            "Step 4: Use a string method after the number path returned.",
            "Step 5: Print the numeric formatting result.",
            "Step 6: Print the string formatting result.",
            "Step 7: The output is \"2.0\\nREADY\"."
          ],
          "output": "2.0\nREADY"
        },
        {
          "title": "Using a property before narrowing (does not compile)",
          "language": "typescript",
          "environment": "node",
          "code": "function size(value: string | number) {\n  return value.length;\n}",
          "walkthrough": [
            "Step 1: Declare a function that accepts a string or a number.",
            "Step 2: Read length; a number has no length, so the property is not safe yet.",
            "Step 3: The compiler stops with this message."
          ],
          "output": "error TS2339: Property 'length' does not exist on type 'string | number'."
        }
      ],
      "keyPoints": [
        "Before narrowing, use only operations available on every union alternative.",
        "typeof, equality, in, instanceof, and Array.isArray provide different evidence.",
        "Truthiness also removes valid values such as zero and empty text.",
        "Early returns change which types remain in later code.",
        "Optional access alone does not permanently narrow its receiver.",
        "Callbacks can invalidate assumptions about changing values."
      ],
      "commonMistakes": [
        "Calling a method from only one union alternative before checking causes a property error.",
        "Using typeof value === \"object\" alone fails to exclude null.",
        "Using a truthiness check can accidentally skip zero or empty text.",
        "Assuming a later callback sees the same mutable value can lose useful narrowing."
      ],
      "links": [
        {
          "title": "Narrowing",
          "url": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
          "kind": "article",
          "language": "English",
          "why": "Concrete checks show how each branch gains safer operations."
        }
      ]
    },
    {
      "topicId": "ts-type-guards",
      "summary": "Type guards provide evidence about a value’s type. A reusable guard can turn unknown input into a checked value.",
      "syntax": [
        {
          "title": "Return a type predicate",
          "language": "typescript",
          "code": "function isString(value: unknown): value is string {\n  return typeof value === \"string\";\n}",
          "parts": [
            {
              "part": "value: unknown",
              "meaning": "The input can contain anything and needs checking before use."
            },
            {
              "part": "value is string",
              "meaning": "A true result tells the compiler that value is a string."
            }
          ]
        },
        {
          "title": "Assert or throw",
          "language": "typescript",
          "code": "function assertString(value: unknown): asserts value is string {\n  if (typeof value !== \"string\") throw new Error(\"Expected text\");\n}",
          "parts": [
            {
              "part": "asserts value is string",
              "meaning": "Normal completion tells the compiler the input is a string."
            },
            {
              "part": "throw new Error(\"Expected text\")",
              "meaning": "Reject invalid input instead of continuing."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Give a check a reusable name",
          "points": [
            "A type guard is a check the compiler understands as evidence about a type. Think of checking a ticket before allowing entry.",
            "Checks with typeof and in already act as guards. Comparing a shared identifying property against a fixed value can also select an object alternative.",
            "Sometimes several functions need the same check. Put that check in a small function so callers can reuse its evidence consistently.",
            "A type predicate is a return annotation such as value is string. A true result promises that the input has that type."
          ]
        },
        {
          "heading": "Check data you do not trust yet",
          "points": [
            "unknown accepts any input but requires evidence before specific operations. Use it when a value’s contents have not yet been established by checks.",
            "For an isUser guard, first reject null and nonobjects. Then check that the name property exists and its actual value is text.",
            "The in check proves a property exists, including inherited properties. It does not prove that its contents match the type you need.",
            "The ticket comparison matters here: seeing a ticket is insufficient if its details are wrong. Check every field your promised type requires."
          ]
        },
        {
          "heading": "Understand the compiler’s trust",
          "points": [
            "The compiler checks that the predicate’s result is boolean, but it does not prove your implementation validates the promised type correctly.",
            "A wrong predicate can approve a number as text, causing a later string method to fail. Keep the promised type aligned with actual checks.",
            "A false result also matters: callers may exclude the promised type. Rejecting short strings does not make a correct general string predicate.",
            "An assertion function uses asserts value is User and throws on invalid data. After normal completion, subsequent code can treat value as User."
          ]
        },
        {
          "heading": "Choose a small guard or a fuller validator",
          "points": [
            "Use a hand-written guard for a small shape with simple rules. A few visible checks are easier to review and keep correct.",
            "A schema is a reusable description of expected data and validation rules. A schema library runs those rules and reports invalid input details.",
            "Prefer a schema library for deeply nested inputs, many rules, or useful field errors. See the later schema validation topic for that approach.",
            "A type annotation alone does not inspect incoming data. Put the guard where outside values enter, then pass checked values into ordinary functions."
          ]
        }
      ],
      "terms": [
        {
          "term": "type guard",
          "meaning": "A type guard is a check the compiler uses as evidence about a type."
        },
        {
          "term": "type predicate",
          "meaning": "A type predicate names the input type promised when a guard returns true."
        },
        {
          "term": "assertion function",
          "meaning": "An assertion function promises a type after normal completion and rejects invalid input by throwing."
        },
        {
          "term": "schema",
          "meaning": "A schema describes expected data and the rules used to validate it."
        }
      ],
      "examples": [
        {
          "title": "Reuse a string check",
          "language": "typescript",
          "environment": "node",
          "code": "function isString(value: unknown): value is string {\n  return typeof value === \"string\";\n}\nfunction show(value: unknown): string {\n  return isString(value) ? value.toUpperCase() : \"not text\";\n}\nconsole.log(show(\"hello\"));\nconsole.log(show(7));",
          "walkthrough": [
            "Step 1: Promise a string input type whenever this guard succeeds.",
            "Step 2: Provide the runtime check that supports the promise.",
            "Step 3: Accept a value whose type still needs checking.",
            "Step 4: Use the guard’s evidence in the successful branch.",
            "Step 5: Print the accepted string path.",
            "Step 6: Print the rejected number path.",
            "Step 7: The output is \"HELLO\\nnot text\"."
          ],
          "output": "HELLO\nnot text"
        },
        {
          "title": "Validate a small user object",
          "language": "typescript",
          "environment": "node",
          "code": "type User = { name: string };\nfunction isUser(value: unknown): value is User {\n  return typeof value === \"object\" && value !== null &&\n    \"name\" in value && typeof value.name === \"string\";\n}\nfunction greeting(value: unknown): string {\n  if (!isUser(value)) return \"Invalid user\";\n  return `Hello, ${value.name}`;\n}\nconsole.log(greeting({ name: \"Reader\" }));\nconsole.log(greeting({ name: 42 }));",
          "walkthrough": [
            "Step 1: Describe the field that this guard promises.",
            "Step 2: Declare a predicate for a completely unchecked input.",
            "Step 3: Establish a non-null object before reading its properties.",
            "Step 4: Check both the property’s presence and its actual value type.",
            "Step 5: Accept unchecked input at the boundary.",
            "Step 6: Stop if the complete guard fails.",
            "Step 7: Read name after the guard established User.",
            "Step 8: Print a greeting for valid input.",
            "Step 9: Print the rejection for an invalid field value.",
            "Step 10: The output is \"Hello, Reader\\nInvalid user\"."
          ],
          "output": "Hello, Reader\nInvalid user"
        },
        {
          "title": "An assertion function either proves or throws",
          "environment": "node",
          "language": "typescript",
          "code": "function assertString(value: unknown): asserts value is string {\n  if (typeof value !== \"string\") throw new Error(\"Expected text\");\n}\nfunction shout(value: unknown): string {\n  assertString(value);\n  return value.toUpperCase();\n}\nconsole.log(shout(\"reader\"));\ntry { shout(7); } catch (error) {\n  console.log(error instanceof Error ? error.message : \"Unknown error\");\n}",
          "walkthrough": [
            "Normal completion of assertString proves the input is a string to the checker.",
            "Invalid input throws instead of continuing into an unsafe method call. This is different from an erased as string assertion."
          ],
          "output": "READER\nExpected text"
        }
      ],
      "keyPoints": [
        "Built-in checks can act as type guards.",
        "A predicate connects a boolean result with a promised input type.",
        "Validate every required field before promising an object type.",
        "The compiler trusts your predicate’s correctness.",
        "Assertion functions establish a type when they complete normally.",
        "Larger input rules often suit a schema library."
      ],
      "commonMistakes": [
        "Returning true without checking every required field makes a predicate unsafe.",
        "Checking only whether a property exists does not validate its contents.",
        "A predicate that rejects some valid strings can incorrectly narrow its false branch."
      ],
      "links": [
        {
          "title": "Narrowing: Using type predicates",
          "url": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates",
          "kind": "article",
          "language": "English",
          "why": "Shows how named guard functions carry type evidence into callers."
        }
      ]
    },
    {
      "topicId": "ts-discriminated-unions",
      "summary": "A discriminated union uses a shared label to distinguish object shapes. It keeps each case’s required data together.",
      "syntax": [
        {
          "title": "Label each object alternative",
          "language": "typescript",
          "code": "type Result =\n  | { status: \"loading\" }\n  | { status: \"success\"; value: string }\n  | { status: \"error\"; message: string };",
          "parts": [
            {
              "part": "status",
              "meaning": "Every alternative has this identifying property."
            },
            {
              "part": "\"success\"",
              "meaning": "This exact value selects the alternative containing value."
            },
            {
              "part": "message: string",
              "meaning": "The error alternative requires its own message."
            }
          ]
        },
        {
          "title": "Use never after handling every case",
          "language": "typescript",
          "code": "function show(result: Result): string {\n  switch (result.status) {\n    case \"loading\": return \"Loading\";\n    case \"success\": return result.value;\n    case \"error\": return result.message;\n  }\n  const remaining: never = result;\n  throw new Error(String(remaining));\n}",
          "parts": [
            {
              "part": "switch result.status",
              "meaning": "Each branch gets that case's required fields."
            },
            {
              "part": "remaining: never",
              "meaning": "Reports a compile error if an allowed case is left unhandled."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Give each shape a reliable label",
          "points": [
            "Think of envelopes marked invoice or invitation. The label tells you which contents belong inside, so you can decide what to read without treating every envelope as an invoice.",
            "A literal type accepts one exact value, such as \"success\". It is narrower than string, which accepts every possible text value.",
            "A discriminant is a shared property whose literal values distinguish union alternatives. Common names are kind, type, and status; the spelling is your choice.",
            "A discriminated union combines those labelled object types. Each alternative carries the fields required for that case, rather than sharing unrelated optional fields."
          ]
        },
        {
          "heading": "Let the label select the fields",
          "points": [
            "Reading status is safe before checking, because every alternative has it. Reading value immediately is unsafe when only the success alternative contains it.",
            "Comparing result.status === \"success\" selects that complete object shape. Inside the branch, value is available because success requires it to exist.",
            "A switch performs the same selection for several labels. Each case gets the fields belonging to its matching alternative, so its code can work directly with the data required there.",
            "The envelope comparison now maps directly to code: status is the envelope label. Fields such as value and message are its required contents."
          ]
        },
        {
          "heading": "Model states as whole cases",
          "points": [
            "A state is the current condition of a process, such as loading, success, or error. Each condition usually needs different supporting data.",
            "Several booleans and optional fields allow confusing combinations that the declared type accepts even though your intended rules reject them. Loading and success could both be true, while the result needed for success is missing.",
            "Instead, define loading without result data, success with its required value, and error with its required message. One object represents one complete condition.",
            "Then typed code cannot construct a success object without value. This prevents the invalid combination before execution, rather than adding another defensive condition later."
          ]
        },
        {
          "heading": "Describe actions with the same pattern",
          "points": [
            "An action describes an event requesting a change, such as adding an amount or resetting a count. Its label identifies the requested operation.",
            "A reducer is a function that returns a new state from the previous state and an action. It chooses behavior using the action label.",
            "An add action can require amount, while reset requires no extra field. Checking action.type provides exactly the data that each operation needs, making its accepted inputs clear when someone constructs an action.",
            "Keep state labels and action labels meaningful within their own types. They describe different things: a current condition and a request to change it."
          ]
        },
        {
          "heading": "Make missing cases visible",
          "points": [
            "Exhaustive checking means proving that every union alternative was handled. The never type represents what remains when all possible alternatives have been removed.",
            "After a switch handles every case and returns, assign the remaining value to never. That assignment should succeed only when no alternative remains, turning an overlooked case into a visible error during editing.",
            "Adding a new alternative makes such checks fail wherever handling is incomplete. Use the linked handbook’s exhaustiveness section to see this pattern in detail.",
            "Without a never check, a default branch can silently swallow a new case. An explicit return annotation can catch some omissions, but not every omission."
          ]
        },
        {
          "heading": "Choose precise boundaries",
          "points": [
            "Use this pattern when a small set of named cases has different required fields. It works well for results, messages, forms, and reducer actions.",
            "Keep the identifying field required and use distinct literal values. A broad status: string does not tell the compiler which other fields must exist.",
            "These guarantees apply to checked TypeScript values. Outside data still needs validation, since removing types leaves ordinary JavaScript objects with no automatic label checks.",
            "For interviews, connect the label check to required data and missing-case detection. This explains both safer construction and safer handling as the design grows."
          ]
        }
      ],
      "terms": [
        {
          "term": "literal type",
          "meaning": "A literal type accepts one exact value."
        },
        {
          "term": "discriminant",
          "meaning": "A discriminant is a shared property whose literal values distinguish object alternatives."
        },
        {
          "term": "discriminated union",
          "meaning": "A discriminated union combines object alternatives identified by a shared property."
        },
        {
          "term": "state",
          "meaning": "A state describes the current condition of a process."
        },
        {
          "term": "reducer",
          "meaning": "A reducer returns a new state from the previous state and an action."
        },
        {
          "term": "exhaustive checking",
          "meaning": "Exhaustive checking proves that every union alternative has been handled."
        }
      ],
      "examples": [
        {
          "title": "Select a labelled result",
          "language": "typescript",
          "environment": "node",
          "code": "type Result = { kind: \"ready\"; text: string } | { kind: \"waiting\" };\nfunction show(result: Result): string {\n  if (result.kind === \"ready\") return result.text;\n  return \"Please wait\";\n}\nconsole.log(show({ kind: \"ready\", text: \"Done\" }));\nconsole.log(show({ kind: \"waiting\" }));",
          "walkthrough": [
            "Step 1: Use distinct literal labels for two object shapes.",
            "Step 2: Accept either complete shape.",
            "Step 3: Select the shape that requires text.",
            "Step 4: Handle the remaining waiting shape.",
            "Step 5: Print the ready case’s required text.",
            "Step 6: Print the waiting case’s message.",
            "Step 7: The output is \"Done\\nPlease wait\"."
          ],
          "output": "Done\nPlease wait"
        },
        {
          "title": "Each loading state carries only its own data",
          "environment": "node",
          "language": "typescript",
          "code": "type Load =\n  | { status: \"loading\" }\n  | { status: \"success\"; items: string[] }\n  | { status: \"error\"; message: string };\nfunction describe(state: Load): string {\n  switch (state.status) {\n    case \"loading\": return \"Loading\";\n    case \"success\": return state.items.join(\", \");\n    case \"error\": return state.message;\n  }\n}\nconsole.log(describe({ status: \"loading\" }));\nconsole.log(describe({ status: \"success\", items: [\"pen\", \"book\"] }));\nconsole.log(describe({ status: \"error\", message: \"Try again\" }));",
          "walkthrough": [
            "A loading value needs no item array or error message.",
            "A success value must include items; an error value must include message.",
            "The switch selects the whole object alternative, not just its text label."
          ],
          "output": "Loading\npen, book\nTry again"
        },
        {
          "title": "Fix a silently ignored action",
          "language": "typescript",
          "environment": "node",
          "code": "type Action = { type: \"add\"; amount: number } | { type: \"reset\" };\nfunction reduce(count: number, action: Action): number {\n  // Bug: handling only add and returning count would silently ignore reset.\n  switch (action.type) {\n    case \"add\": return count + action.amount;\n    case \"reset\": return 0;\n  }\n  const remaining: never = action;\n  return remaining;\n}\nconsole.log(reduce(9, { type: \"reset\" }));",
          "walkthrough": [
            "Step 1: Declare both actions that the reducer must handle.",
            "Step 2: Require a numeric result for every valid action.",
            "Step 3: Identify the missing-case bug in a comment.",
            "Step 4: Select each action by its discriminant.",
            "Step 5: Handle the add action and return immediately.",
            "Step 6: Fix the bug by handling reset explicitly.",
            "Step 7: Check that no unhandled alternative remains after the switch.",
            "Step 8: Finish the unreachable path using its never value.",
            "Step 9: Confirm that reset now produces zero.",
            "Step 10: The output is \"0\"."
          ],
          "output": "0"
        },
        {
          "title": "Reading a field before checking the label (does not compile)",
          "language": "typescript",
          "environment": "node",
          "code": "type Result =\n  | { status: \"loading\" }\n  | { status: \"success\"; value: string };\nfunction show(result: Result) {\n  return result.value;\n}",
          "walkthrough": [
            "Step 1: Start the Result union.",
            "Step 2: The loading alternative has only a status label.",
            "Step 3: The success alternative also has a value field.",
            "Step 4: Declare show, which accepts a Result.",
            "Step 5: Read value before checking status; the loading alternative has no such field.",
            "Step 6: The compiler stops with this message."
          ],
          "output": "error TS2339: Property 'value' does not exist on type 'Result'."
        }
      ],
      "keyPoints": [
        "Each object alternative shares a required label with a distinct literal value.",
        "Checking the label selects the fields for that complete shape.",
        "Required per-case fields prevent missing data in valid typed objects.",
        "States describe conditions; actions describe requested changes.",
        "A never check exposes newly added cases that lack handling.",
        "Outside values still need validation."
      ],
      "commonMistakes": [
        "Using string for every label loses the connection between a label and its fields.",
        "Making every payload field optional allows invalid combinations.",
        "Returning a fallback in default can hide a newly added case."
      ],
      "links": [
        {
          "title": "Narrowing: Discriminated unions and exhaustiveness",
          "url": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions",
          "kind": "article",
          "language": "English",
          "why": "Builds labelled object cases and continues into exhaustive checking."
        }
      ]
    },
    {
      "topicId": "ts-exhaustive-never",
      "summary": "Exhaustive checking makes the compiler catch a missing case. The never type marks a value that should be impossible.",
      "syntax": [
        {
          "title": "An impossible default branch",
          "language": "typescript",
          "code": "type Choice = { kind: \"ready\" } | { kind: \"stop\" };\nfunction assertNever(value: never): never {\n  throw new Error(\"Unexpected value\");\n}\nfunction label(value: Choice): string {\n  switch (value.kind) {\n    case \"ready\": return \"Ready\";\n    case \"stop\": return \"Stopped\";\n    default: return assertNever(value);\n  }\n}",
          "parts": [
            {
              "part": "value: never",
              "meaning": "Accepts only a value that the type checker considers impossible."
            },
            {
              "part": "assertNever(value)",
              "meaning": "Only compiles when every alternative was removed by the earlier returning cases."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Make every choice count",
          "points": [
            "Think of checking every box on a packing list. Exhaustive checking proves that each allowed choice has a matching branch before work finishes.",
            "A discriminated union groups object alternatives with a shared field holding different literal values. That field, such as kind, identifies the current alternative.",
            "Narrowing means using checks to reduce possible types. A switch narrows the value as its case branches handle each allowed kind in turn.",
            "The never type has no possible values. After every union member is handled, the remaining value can be assigned to never without error."
          ]
        },
        {
          "heading": "Catch future missing branches",
          "points": [
            "In the default branch, assign the remaining value to a never variable. This turns an unfinished packing list into a compiler error immediately.",
            "For a missing { kind: \"stop\" } case, the diagnostic says that object type is not assignable to never. Assignable means accepted by another type.",
            "A small assertNever(x: never): never helper accepts only impossible inputs and throws if unexpected runtime data arrives. The return never means execution cannot continue normally.",
            "Adding another union member makes the default assignment fail until you handle it. The example checks both current choices and keeps that future reminder."
          ]
        }
      ],
      "terms": [
        {
          "term": "never",
          "meaning": "never is a type with no possible values."
        },
        {
          "term": "discriminated union",
          "meaning": "A discriminated union identifies object alternatives through a shared field with distinct literal values."
        },
        {
          "term": "narrowing",
          "meaning": "Narrowing reduces the possible types after a check."
        },
        {
          "term": "assignable",
          "meaning": "A type is assignable to another when its values are accepted there."
        }
      ],
      "examples": [
        {
          "title": "Handle every signal",
          "language": "typescript",
          "environment": "node",
          "code": "type Signal = { kind: \"go\" } | { kind: \"stop\" };\nfunction assertNever(x: never): never { throw new Error(\"Unexpected signal\"); }\nfunction describe(signal: Signal): string {\n  switch (signal.kind) {\n    case \"go\": return \"Move\";\n    case \"stop\": return \"Wait\";\n    default: { const missing: never = signal; return assertNever(missing); }\n  }\n}\nconsole.log(describe({ kind: \"go\" }));\nconsole.log(describe({ kind: \"stop\" }));",
          "walkthrough": [
            "Step 1: Give each signal its identifying kind.",
            "Step 2: Reject a supposedly impossible value if execution reaches the helper.",
            "Step 3: Require a description for any allowed signal.",
            "Step 4: Choose a branch through the identifying field.",
            "Step 5: Handle the go member.",
            "Step 6: Handle the stop member.",
            "Step 7: Require the remaining signal to be impossible.",
            "Step 8: Print the go description.",
            "Step 9: Print the stop description.",
            "Step 10: The output is \"Move\\nWait\"."
          ],
          "output": "Move\nWait"
        },
        {
          "title": "See the missing case in the compiler (does not compile)",
          "environment": "node",
          "language": "typescript",
          "code": "type Signal = { kind: \"go\" } | { kind: \"stop\" };\nfunction describe(signal: Signal): string {\n  switch (signal.kind) {\n    case \"go\": return \"Move\";\n    default: { const missing: never = signal; return missing; }\n  }\n}",
          "walkthrough": [
            "go is handled, but stop still reaches default.",
            "The never assignment exposes the actual unhandled object. Add the stop branch rather than asserting it away."
          ],
          "output": "error TS2322: Type '{ kind: \"stop\"; }' is not assignable to type 'never'."
        }
      ],
      "keyPoints": [
        "never represents no possible value.",
        "Each case removes a handled alternative.",
        "A default assignment to never catches unhandled members.",
        "The helper throws if unexpected runtime data reaches it."
      ],
      "commonMistakes": [
        "Returning a fallback string that silently hides a newly added case.",
        "Using an assertion to force the remaining value into never."
      ],
      "links": [
        {
          "kind": "article",
          "language": "English",
          "title": "Exhaustiveness checking (TypeScript handbook)",
          "url": "https://www.typescriptlang.org/docs/handbook/2/narrowing.html#exhaustiveness-checking",
          "why": "Explains the never check on a switch in the official handbook."
        }
      ]
    },
    {
      "topicId": "ts-strict-null",
      "summary": "Strict null checks require you to handle missing values before using them. Optional access and fallback values help express that handling.",
      "explanation": [
        {
          "heading": "Treat absence as part of the type",
          "points": [
            "Think of a contact form with an empty phone field. The missing value needs a decision before code can safely call phone methods.",
            "strictNullChecks keeps null and undefined as separate types. Setting strict: true enables this check unless you explicitly override that individual option. TypeScript 6 and later turn strict on by default.",
            "A value typed string | null can hold text or null. Check for null before calling a string method on that value.",
            "The value undefined often means something was not provided or found. The value null often expresses deliberate absence, although the exact convention belongs to your data design."
          ]
        },
        {
          "heading": "Choose an access or a fallback",
          "points": [
            "Optional chaining stops an access at null or undefined and produces undefined. A later operation may still need a check or fallback value.",
            "Nullish coalescing uses ?? to supply a fallback only when its left side is null or undefined. It preserves zero and empty text.",
            "The || operator chooses its fallback for every false-like value, including zero, false, and empty text. Use it only when that behavior is intended.",
            "Optional access checks only the receiver at that location. For separately optional nested objects, add another ?. where the next receiver may be missing."
          ]
        },
        {
          "heading": "Recognize ordinary sources of missing values",
          "points": [
            "An optional property, such as phone?: string, may be absent. Reading it therefore needs handling for undefined even when the containing object exists.",
            "Array.find returns a matching element or undefined when nothing matches. For an element type T, its result is normally described as T | undefined.",
            "noUncheckedIndexedAccess separately adds undefined to unchecked array reads and undeclared indexed object fields. strict alone does not enable that extra compiler option.",
            "The contact form comparison applies to each read. An available object does not prove its phone field, search result, or chosen array position exists."
          ]
        },
        {
          "heading": "Avoid promises without evidence",
          "points": [
            "A non-null assertion writes ! after a value. It tells the compiler to remove null and undefined from that expression’s type without checking.",
            "The assertion disappears before execution and supplies no fallback. If your promise is wrong, the following access can still fail while the program runs.",
            "Prefer an explicit check when absence needs a different outcome. Use ?? when a default is meaningful, or throw when absence breaks a required rule.",
            "For interviews, explain where absence enters, how it appears in the type, and which code handles it. That connects strict checks with actual behavior."
          ]
        }
      ],
      "terms": [
        {
          "term": "strictNullChecks",
          "meaning": "strictNullChecks requires missing-value types to be handled separately from present values."
        },
        {
          "term": "nullish coalescing",
          "meaning": "Nullish coalescing supplies a fallback only for null or undefined."
        },
        {
          "term": "non-null assertion",
          "meaning": "A non-null assertion removes null and undefined from an expression’s type without a runtime check."
        }
      ],
      "examples": [
        {
          "title": "Handle a nullable name",
          "language": "typescript",
          "environment": "node",
          "code": "function greet(name: string | null): string {\n  if (name === null) return \"Hello, guest\";\n  return `Hello, ${name.toUpperCase()}`;\n}\nconsole.log(greet(null));\nconsole.log(greet(\"reader\"));",
          "walkthrough": [
            "Step 1: Make possible absence visible in the input type.",
            "Step 2: Handle null before using the name.",
            "Step 3: Use the string value on the remaining path.",
            "Step 4: Print the missing-name outcome.",
            "Step 5: Print the present-name outcome.",
            "Step 6: The output is \"Hello, guest\\nHello, READER\"."
          ],
          "output": "Hello, guest\nHello, READER"
        },
        {
          "title": "Handle a missing search and preserve zero",
          "language": "typescript",
          "environment": "node",
          "code": "type Contact = { id: number; phone?: string; credits: number };\nconst contacts: Contact[] = [{ id: 1, credits: 0 }];\nconst found = contacts.find(contact => contact.id === 1);\nconst missing = contacts.find(contact => contact.id === 2);\nconsole.log(found?.phone ?? \"No phone\");\nconsole.log(missing?.phone ?? \"No contact\");\nconsole.log(found?.credits ?? 10);\nconsole.log(found?.credits || 10);",
          "walkthrough": [
            "Step 1: Allow an absent phone while requiring a credit count.",
            "Step 2: Provide one contact with zero credits and no phone.",
            "Step 3: Search for the present contact; the result type still includes undefined.",
            "Step 4: Search for a contact that is absent.",
            "Step 5: Handle the optional phone with a fallback.",
            "Step 6: Stop at the missing receiver and provide a fallback.",
            "Step 7: Preserve the existing zero with nullish coalescing.",
            "Step 8: Show that || replaces zero with its fallback.",
            "Step 9: The output is \"No phone\\nNo contact\\n0\\n10\"."
          ],
          "output": "No phone\nNo contact\n0\n10"
        },
        {
          "title": "Using a value that may be undefined (does not compile)",
          "language": "typescript",
          "environment": "node",
          "code": "const names = [\"Mira\", \"Sam\"];\nconst found = names.find(name => name === \"Sam\");\nconsole.log(found.length);",
          "walkthrough": [
            "Step 1: Create an array of two names.",
            "Step 2: find returns the matching name or undefined when nothing matches.",
            "Step 3: Read length from found without checking it first.",
            "Step 4: The compiler stops with this message."
          ],
          "output": "error TS18048: 'found' is possibly 'undefined'."
        },
        {
          "title": "Check every separately optional receiver",
          "environment": "node",
          "language": "typescript",
          "code": "type User = { address?: { city?: string } };\nfunction city(user: User | null): string {\n  return user?.address?.city ?? \"Unknown city\";\n}\nconsole.log(city(null));\nconsole.log(city({}));\nconsole.log(city({ address: { city: \"Pune\" } }));",
          "walkthrough": [
            "The user, address and city can each be absent for a different reason.",
            "Use ?. at each nullable/optional receiver, then handle the final possibly undefined value."
          ],
          "output": "Unknown city\nUnknown city\nPune"
        }
      ],
      "keyPoints": [
        "strict enables strictNullChecks unless that option is overridden.",
        "null and undefined require handling before present-value operations.",
        "?. produces undefined when its receiver is missing.",
        "?? preserves zero, false, and empty text; || replaces them.",
        "! adds no runtime protection.",
        "noUncheckedIndexedAccess requires a separate setting."
      ],
      "commonMistakes": [
        "Using ! because a check feels inconvenient can hide an actual missing-value failure.",
        "Using || for a numeric default can replace a valid zero.",
        "Assuming Array.find always finds a result skips its undefined possibility.",
        "Assuming strict enables noUncheckedIndexedAccess overlooks a separate setting."
      ],
      "links": [
        {
          "title": "Everyday Types: null and undefined",
          "url": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#null-and-undefined",
          "kind": "article",
          "language": "English",
          "why": "Introduces strict missing-value checks with short examples."
        }
      ],
      "syntax": [
        {
          "title": "Guard a missing value",
          "language": "typescript",
          "code": "function greet(name: string | null): string {\n  if (name === null) return \"Guest\";\n  return name.toUpperCase();\n}",
          "parts": [
            {
              "part": "string | null",
              "meaning": "Make possible absence visible to callers and the implementation."
            },
            {
              "part": "name === null",
              "meaning": "A runtime check removes null on the remaining path."
            }
          ]
        },
        {
          "title": "Access only when present, then choose a fallback",
          "language": "typescript",
          "code": "type User = { address?: { city?: string } };\nfunction city(user: User | null): string {\n  return user?.address?.city ?? \"Unknown city\";\n}",
          "parts": [
            {
              "part": "?.",
              "meaning": "Stops this access when its receiver is null or undefined."
            },
            {
              "part": "??",
              "meaning": "Uses the fallback only for null/undefined, preserving empty text or zero where those types are allowed."
            }
          ]
        }
      ]
    },
    {
      "topicId": "ts-generics-basics",
      "summary": "Generics let one piece of code work with different types while keeping their details. They connect the types of inputs and results.",
      "syntax": [
        {
          "title": "A function that keeps the element type",
          "language": "typescript",
          "code": "function first<T>(items: T[]): T | undefined {\n  return items[0];\n}",
          "parts": [
            {
              "part": "<T>",
              "meaning": "Declares a placeholder type chosen for each call."
            },
            {
              "part": "items: T[]",
              "meaning": "Accepts an array whose elements have that chosen type."
            },
            {
              "part": "T | undefined",
              "meaning": "Returns an element or undefined when no element exists."
            }
          ]
        },
        {
          "title": "Reusable object shapes",
          "language": "typescript",
          "code": "type Box<T> = { value: T };\ninterface Holder<Item> {\n  value: Item;\n}",
          "parts": [
            {
              "part": "Box<T>",
              "meaning": "Names a box shape with a chosen value type."
            },
            {
              "part": "Holder<Item>",
              "meaning": "Names an interface with a meaningful placeholder name."
            }
          ]
        },
        {
          "title": "Two independent choices",
          "language": "typescript",
          "code": "function pair<K, V>(key: K, value: V): [K, V] {\n  return [key, value];\n}",
          "parts": [
            {
              "part": "<K, V>",
              "meaning": "Declares two types that callers can choose independently."
            },
            {
              "part": "[K, V]",
              "meaning": "Keeps both chosen types in their matching tuple positions."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "One recipe, different ingredients",
          "points": [
            "Imagine a lunchbox that carries whatever food you put inside, whether that is a sandwich, an apple, or some rice. Opening it should give you that same kind of food back, with no surprise change along the way.",
            "Generics let you describe that connection between types. One function can accept strings today and numbers tomorrow without forgetting what each call received.",
            "A type parameter is a placeholder for a type chosen when code is used. In first<T>, the name T fills that role.",
            "Writing separate firstString and firstNumber functions repeats the same work, including the same empty-array check and the same element access. A generic first function keeps one implementation while describing each result more precisely, so later changes need only one edit."
          ]
        },
        {
          "heading": "Keep the connection",
          "points": [
            "In first<T>(items: T[]): T | undefined, T connects an array element with the result. The function returns an element without changing its type.",
            "The undefined part covers an empty array, which has no first element. Check the result before calling methods that require a real element.",
            "Using any for the input and output breaks that connection. A caller could treat a returned number as text without a useful compiler warning.",
            "The lunchbox label now has a code equivalent: T. Repeating T says that the returned item belongs to the chosen element type."
          ]
        },
        {
          "heading": "Let the call choose",
          "points": [
            "Inference already chooses types from values; here it also chooses T from arguments. Calling first([4, 8]) gives a number | undefined result.",
            "A type argument is the actual type supplied for a type parameter. In first<string>([\"tea\"]), string is the type argument for T.",
            "Usually let the compiler choose because the argument already carries useful information. Write the type argument when the intended choice needs to be clearer.",
            "An explicit type argument still checks the supplied values. Writing first<string>([4]) fails because choosing string does not convert the number into text."
          ]
        },
        {
          "heading": "More than one placeholder",
          "points": [
            "Use several parameters when separate types must travel through the same operation. A pair function can keep a key type and value type independently.",
            "For pair<K, V>(key: K, value: V): [K, V], each input keeps its own place. A string key does not force a string value.",
            "T is common for a single general type, K for a key, and V for a value. These names are conventions without special powers.",
            "Use names such as Item or ErrorValue when they make a longer declaration easier to read. Clear names help readers follow the repeated type connections."
          ]
        },
        {
          "heading": "Reuse a shape",
          "points": [
            "A generic type alias lets you choose a type inside a named shape. With type Box<T> = { value: T }, Box<number> holds numbers.",
            "A generic interface offers the same kind of choice for an object contract. Interface Holder<T> can describe values with a value property of type T.",
            "Choose the argument when describing a particular variable, such as Box<string>. That variable then keeps the chosen shape throughout its normal checked uses.",
            "These declarations describe objects; they do not build objects themselves or put anything into a box when the program starts. You still create a value with ordinary JavaScript, such as { value: \"tea\" }, before passing that box to other code."
          ]
        },
        {
          "heading": "Avoid promises you cannot keep",
          "points": [
            "A function claiming to return any caller-chosen T needs a real source for that value. A fixed string cannot satisfy every possible choice.",
            "A T used only in the return type often makes an unsupported promise. Accept a value or a callback that actually supplies the requested type.",
            "The bug example uses any and silently reads length from a number. Its generic replacement keeps the number type and uses a valid number operation.",
            "Generic types disappear before execution, just like other annotations. They preserve relationships during checking, but they neither inspect outside data nor change runtime values."
          ]
        }
      ],
      "terms": [
        {
          "term": "generic",
          "meaning": "Code is generic when it works with chosen types while preserving relationships between them."
        },
        {
          "term": "type parameter",
          "meaning": "A type parameter is a placeholder for a type chosen when code is used."
        },
        {
          "term": "type argument",
          "meaning": "A type argument is the actual type supplied for a type parameter."
        }
      ],
      "examples": [
        {
          "title": "Keep the first element type",
          "language": "typescript",
          "environment": "node",
          "code": "function first<T>(items: T[]): T | undefined {\n  return items[0];\n}\nconsole.log(first([4, 8]));\nconsole.log(first<string>([\"tea\"]));",
          "walkthrough": [
            "Step 1: Declare T and connect the array element type with the possible result.",
            "Step 2: Return the first element, or undefined for an empty array.",
            "Step 3: Let the numeric array choose T and print its first element.",
            "Step 4: Choose string explicitly and print the first string.",
            "Step 5: The output is \"4\\ntea\"."
          ],
          "output": "4\ntea"
        },
        {
          "title": "A generic shape does not build a value",
          "environment": "node",
          "language": "typescript",
          "code": "type Box<T> = { value: T };\nconst stock: Box<number> = { value: 12 };\nconst name: Box<string> = { value: \"Tea\" };\nconsole.log(stock.value.toFixed(1));\nconsole.log(name.value.toUpperCase());",
          "walkthrough": [
            "Box<number> and Box<string> reuse the same outer shape with different field types.",
            "The object literals create real values; the type alias only checks those objects."
          ],
          "output": "12.0\nTEA"
        },
        {
          "title": "Two type parameters keep independent positions",
          "environment": "node",
          "language": "typescript",
          "code": "function pair<K, V>(key: K, value: V): [K, V] {\n  return [key, value];\n}\nconst entry = pair(\"stock\", 12);\nconsole.log(entry[0].toUpperCase());\nconsole.log(entry[1].toFixed(1));",
          "walkthrough": [
            "K is inferred as string and V as number; they are not forced to match.",
            "The tuple keeps those separate types, allowing the appropriate method on each position."
          ],
          "output": "STOCK\n12.0"
        },
        {
          "title": "Fix lost information from any",
          "language": "typescript",
          "environment": "node",
          "code": "function loose(value: any): any {\n  return value;\n}\nconst broken: string = loose(42);\nconsole.log(broken.length);\nfunction keep<T>(value: T): T {\n  return value;\n}\nconst fixed = keep(42);\nconsole.log(fixed.toFixed(1));",
          "walkthrough": [
            "Step 1: Declare the buggy function that disconnects input and output types.",
            "Step 2: Return the value while its checked type remains any.",
            "Step 3: Allow an incorrect string annotation because any bypasses this check.",
            "Step 4: Print undefined because the actual number has no length property.",
            "Step 5: Declare the fixed function with the same T on both sides.",
            "Step 6: Return the value without losing its chosen type.",
            "Step 7: Keep the number type, so a string annotation here would be rejected.",
            "Step 8: Call a valid number method and print its result.",
            "Step 9: The output is \"undefined\\n42.0\"."
          ],
          "output": "undefined\n42.0"
        }
      ],
      "keyPoints": [
        "Generics preserve relationships between types.",
        "T is a placeholder, not a runtime value.",
        "Calls usually infer type arguments from inputs.",
        "Several parameters can preserve independent choices.",
        "Generic aliases and interfaces reuse shapes.",
        "An empty first call can return undefined."
      ],
      "commonMistakes": [
        "Using any loses the input and output connection.",
        "Returning a fixed value as an arbitrary T promises too much.",
        "Expecting an explicit type argument to convert a value changes nothing at runtime."
      ],
      "links": [
        {
          "title": "Generics",
          "url": "https://www.typescriptlang.org/docs/handbook/2/generics.html",
          "kind": "article",
          "language": "English",
          "why": "Builds from a small function to reusable generic shapes."
        }
      ]
    },
    {
      "topicId": "ts-generic-constraints",
      "summary": "Constraints limit which types a generic accepts. Defaults supply a type when no other choice is provided or inferred.",
      "syntax": [
        {
          "title": "Require a property",
          "language": "typescript",
          "code": "function readId<T extends { id: number }>(item: T): number {\n  return item.id;\n}",
          "parts": [
            {
              "part": "T extends { id: number }",
              "meaning": "Requires every accepted T to include a numeric id."
            },
            {
              "part": "item.id",
              "meaning": "Reads the property guaranteed by the constraint."
            }
          ]
        },
        {
          "title": "Connect a key to an object",
          "language": "typescript",
          "code": "function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}",
          "parts": [
            {
              "part": "K extends keyof T",
              "meaning": "Limits K to keys belonging to T."
            },
            {
              "part": "T[K]",
              "meaning": "Describes the property type selected by K."
            }
          ]
        },
        {
          "title": "Choose a fallback type",
          "language": "typescript",
          "code": "type Field<T extends string | number = string> = {\n  value: T;\n};",
          "parts": [
            {
              "part": "extends string | number",
              "meaning": "Allows string or number types."
            },
            {
              "part": "= string",
              "meaning": "Uses string when the type argument is omitted."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Require only what you need",
          "points": [
            "Think of a ticket rule that requires a seat number. A constraint is a limit that says which types a generic accepts.",
            "Write T extends { id: number } when the function reads item.id. Here extends describes a type requirement, not JavaScript class inheritance.",
            "Inside the function, the required id is safe to read as a number. Other properties remain part of the particular input type.",
            "The ticket rule connects directly to readId: only the id is required. Requiring name and email too would reject otherwise useful inputs."
          ]
        },
        {
          "heading": "Connect related choices",
          "points": [
            "The keyof operator gives the possible property names of a type. K extends keyof T limits a key to names from T.",
            "In getProperty, T comes from the object and K comes from the requested key. The compiler rejects names missing from that object type.",
            "The notation T[K] describes the type of the selected property. Asking for a numeric id therefore returns a number rather than every possible property type.",
            "A constraint can mention another parameter, such as U extends T. A union constraint, such as T extends string | number, allows either listed family."
          ]
        },
        {
          "heading": "Give a useful default",
          "points": [
            "A default type parameter is a fallback type written after an equals sign. Field<T = string> lets Field mean Field<string> when used alone.",
            "Function calls can still infer another type from their arguments. A default does not override useful information supplied by a number or object argument.",
            "Required type parameters must come before parameters with defaults. A default must satisfy its constraint, so T extends string = number is rejected.",
            "A default type does not create a default runtime value. If a function needs a fallback value, write ordinary JavaScript logic to supply it."
          ]
        },
        {
          "heading": "Understand the limit",
          "points": [
            "An error saying a type is not assignable to T means the value cannot safely satisfy every allowed choice. The caller may choose something narrower.",
            "For T extends { id: number }, a caller may choose a type also requiring name. Returning only { id: 1 } would break that promise.",
            "Return the original T value when you promise to preserve it. Otherwise, declare the smaller return shape that the function can actually build.",
            "Keep each constraint as small as the implementation needs. If you only read id, constrain id and allow the caller to keep other details."
          ]
        }
      ],
      "terms": [
        {
          "term": "constraint",
          "meaning": "A constraint limits which types a type parameter accepts."
        },
        {
          "term": "keyof",
          "meaning": "The keyof operator gives the possible property names of a type."
        },
        {
          "term": "indexed access type",
          "meaning": "An indexed access type selects a property type using notation such as T[K]."
        },
        {
          "term": "default type parameter",
          "meaning": "A default type parameter supplies a fallback type when another choice is unavailable."
        },
        {
          "term": "assignable",
          "meaning": "A value is assignable when its type can safely be used where another type is required."
        }
      ],
      "examples": [
        {
          "title": "Read a guaranteed id",
          "language": "typescript",
          "environment": "node",
          "code": "function readId<T extends { id: number }>(item: T): number {\n  return item.id;\n}\nconst ticket = { id: 7, seat: \"B2\" };\nconsole.log(readId(ticket));",
          "walkthrough": [
            "Step 1: Require a numeric id while accepting additional input details.",
            "Step 2: Read the property guaranteed by the constraint.",
            "Step 3: Create an input with both required and extra details.",
            "Step 4: Print the id accepted through the minimal constraint.",
            "Step 5: The output is \"7\"."
          ],
          "output": "7"
        },
        {
          "title": "Tie the return type to the chosen key",
          "environment": "node",
          "language": "typescript",
          "code": "function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\nconst user = { id: 7, name: \"Reader\" };\nconsole.log(getProperty(user, \"name\").toUpperCase());\nconsole.log(getProperty(user, \"id\").toFixed(1));",
          "walkthrough": [
            "K must name a property of this T, so a misspelled key is rejected.",
            "The selected key also determines the result type: name returns string and id returns number."
          ],
          "output": "READER\n7.0"
        },
        {
          "title": "A default chooses a type, not a value",
          "environment": "node",
          "language": "typescript",
          "code": "type Field<T extends string | number = string> = { value: T };\nconst name: Field = { value: \"Reader\" };\nconst id: Field<number> = { value: 7 };\nconsole.log(name.value.toUpperCase());\nconsole.log(id.value.toFixed(1));",
          "walkthrough": [
            "Omitting the type argument in Field uses string.",
            "Supplying number overrides that default within the constraint. Both object values still need ordinary JavaScript initializers."
          ],
          "output": "READER\n7.0"
        },
        {
          "title": "Passing a value that breaks the constraint (does not compile)",
          "language": "typescript",
          "environment": "node",
          "code": "function readId<T extends { id: number }>(item: T): number {\n  return item.id;\n}\nreadId({ name: \"Mira\" });",
          "walkthrough": [
            "Step 1: Declare readId, which accepts any T that has a numeric id.",
            "Step 2: Return the id that the constraint guarantees.",
            "Step 3: Call readId with an object that has only a name.",
            "Step 4: The compiler stops with this message."
          ],
          "output": "error TS2353: Object literal may only specify known properties, and 'name' does not exist in type '{ id: number; }'."
        }
      ],
      "keyPoints": [
        "extends limits a type parameter.",
        "Constraints make required properties available inside functions.",
        "K extends keyof T ties keys to an object.",
        "Defaults must satisfy constraints.",
        "A constraint does not let you manufacture every possible T."
      ],
      "commonMistakes": [
        "Requiring unused fields rejects valid callers.",
        "Treating a type default as a runtime default leaves missing values unresolved.",
        "Returning only the constraint shape can violate a more detailed T."
      ],
      "links": [
        {
          "title": "Generics: constraints and defaults",
          "url": "https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints",
          "kind": "article",
          "language": "English",
          "why": "Shows property requirements before explaining dependent keys and defaults."
        }
      ]
    },
    {
      "topicId": "ts-generic-functions-interfaces",
      "summary": "Generic functions, interfaces, and classes keep type choices connected across reusable operations. Put the type parameter where that choice should be made.",
      "syntax": [
        {
          "title": "Choose a repository item type",
          "language": "typescript",
          "code": "interface Repository<T> {\n  getAll(): T[];\n  add(item: T): void;\n}",
          "parts": [
            {
              "part": "Repository<T>",
              "meaning": "Chooses one item type for the whole repository contract."
            },
            {
              "part": "add(item: T)",
              "meaning": "Requires additions to match the repository item type."
            }
          ]
        },
        {
          "title": "Store a chosen type",
          "language": "typescript",
          "code": "class Stack<T> {\n  private items: T[] = [];\n  push(item: T): void { this.items.push(item); }\n  pop(): T | undefined { return this.items.pop(); }\n}",
          "parts": [
            {
              "part": "Stack<T>",
              "meaning": "Keeps one element type for each typed stack instance."
            },
            {
              "part": "private items: T[]",
              "meaning": "Stores the stack elements behind class methods."
            },
            {
              "part": "T | undefined",
              "meaning": "Allows popping an empty stack."
            }
          ]
        },
        {
          "title": "An arrow and a two-choice result",
          "language": "typescript",
          "code": "const keep = <T,>(value: T): T => value;\ntype Result<T, E> =\n  | { ok: true; value: T }\n  | { ok: false; error: E };",
          "parts": [
            {
              "part": "<T,>",
              "meaning": "Declares a generic parameter unambiguously even in a .tsx file."
            },
            {
              "part": "Result<T, E>",
              "meaning": "Keeps success and error types separate."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Choose where the type belongs",
          "points": [
            "Imagine a storage shelf marked for mugs. Every slot follows that label, just as Repository<T> uses one chosen type across its methods.",
            "A repository is an object that groups ways to store and retrieve items. Repository<T> can expose getAll(): T[] and add(item: T): void.",
            "With Repository<string>, both methods use strings. This differs from a generic method, where each call can choose a new type for itself.",
            "An interface describes the required operations without providing their bodies. You still write the JavaScript functions that actually store, return, or change values."
          ]
        },
        {
          "heading": "Keep state with a class",
          "points": [
            "A stack stores items so the most recently added item leaves first. Stack<T> uses T for its stored array and its methods.",
            "An instance is an object created from a class. Creating new Stack<number>() means that instance accepts numbers and returns numbers when available.",
            "An empty pop returns undefined, so its return type includes undefined. Giving the stack a type argument cannot guarantee that it contains an item.",
            "The shelf label becomes the stack parameter T in code. Static members belong to the class itself and cannot use that instance type parameter."
          ]
        },
        {
          "heading": "Functions and callbacks",
          "points": [
            "A generic arrow function places its parameters before the value parameters. Write const keep = <T,>(value: T): T => value when working in .tsx.",
            "The trailing comma helps the parser distinguish a generic arrow from JSX markup. It does not add another type parameter or change execution.",
            "A map-like helper connects an input Item with an output Output through a callback. A callback is a function passed into another function.",
            "Write mapItems<Item, Output>(items: Item[], convert: (item: Item) => Output): Output[]. Inference can follow nested shapes, such as Box<number> inside an array."
          ]
        },
        {
          "heading": "Reuse response shapes carefully",
          "points": [
            "An API response is a value returned across a program boundary. ApiResponse<T> can describe a shared shape such as { data: T; status: number }.",
            "ApiResponse<string[]> and ApiResponse<{ id: number }> share the same outer fields. Their data properties keep different types without repeating the surrounding structure.",
            "Result<T, E> separates a successful value from an error value. A tagged union keeps those cases distinct, so checking ok reveals the matching field.",
            "Avoid a type parameter used only once when it connects nothing. Replace logItem<T>(item: T): void with an appropriate ordinary parameter type when possible."
          ]
        }
      ],
      "terms": [
        {
          "term": "repository",
          "meaning": "A repository groups operations for storing and retrieving items."
        },
        {
          "term": "stack",
          "meaning": "A stack returns the most recently added item first."
        },
        {
          "term": "instance",
          "meaning": "An instance is an object created from a class."
        },
        {
          "term": "callback",
          "meaning": "A callback is a function passed into another function."
        },
        {
          "term": "API response",
          "meaning": "An API response is a value returned across a program boundary."
        }
      ],
      "examples": [
        {
          "title": "A generic arrow maps values",
          "language": "typescript",
          "environment": "node",
          "code": "const mapItems = <Item, Output>(\n  items: Item[], convert: (item: Item) => Output\n): Output[] => items.map(convert);\nconst labels = mapItems([3, 5], value => `item-${value}`);\nconsole.log(labels.join(\", \"));",
          "walkthrough": [
            "Step 1: Declare independent input and output choices for a generic arrow.",
            "Step 2: Connect array elements to the callback input and its chosen result type.",
            "Step 3: Return the converted array with its output element type.",
            "Step 4: Infer number input and string output through the callback.",
            "Step 5: Print the strings returned by the generic helper.",
            "Step 6: The output is \"item-3, item-5\"."
          ],
          "output": "item-3, item-5"
        },
        {
          "title": "Fix one choice for a whole repository",
          "environment": "node",
          "language": "typescript",
          "code": "interface Repository<T> {\n  getAll(): T[];\n  add(item: T): void;\n}\nconst values: string[] = [];\nconst repository: Repository<string> = {\n  getAll: () => [...values],\n  add: item => { values.push(item); }\n};\nrepository.add(\"Tea\");\nconsole.log(repository.getAll().join(\", \"));",
          "walkthrough": [
            "Repository<string> fixes the same item type across both methods.",
            "The object supplies actual implementations; the interface does not store anything itself.",
            "Returning a copy here prevents callers from mutating the internal array through getAll. This is an implementation choice, not a generic-type guarantee."
          ],
          "output": "Tea"
        },
        {
          "title": "A typed stack can still be empty",
          "environment": "node",
          "language": "typescript",
          "code": "class Stack<T> {\n  private items: T[] = [];\n  push(item: T): void { this.items.push(item); }\n  pop(): T | undefined { return this.items.pop(); }\n}\nconst stack = new Stack<number>();\nstack.push(3);\nstack.push(5);\nconsole.log(stack.pop());\nconsole.log(stack.pop());\nconsole.log(stack.pop());",
          "walkthrough": [
            "This instance stores numbers; its most recent item leaves first.",
            "The final pop has no item, so its return contract includes undefined.",
            "Class T belongs to instances. Static members cannot use this per-instance type choice."
          ],
          "output": "5\n3\nundefined"
        },
        {
          "title": "Keep success and error types distinct",
          "environment": "node",
          "language": "typescript",
          "code": "type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };\nfunction describe(result: Result<number, string>): string {\n  return result.ok ? `Count: ${result.value}` : result.error;\n}\nconsole.log(describe({ ok: true, value: 3 }));\nconsole.log(describe({ ok: false, error: \"Unavailable\" }));",
          "walkthrough": [
            "T describes the success payload and E the failure payload.",
            "Checking ok selects the matching field. The type does not create a request or throw an error."
          ],
          "output": "Count: 3\nUnavailable"
        }
      ],
      "keyPoints": [
        "An interface parameter fixes a choice across its members.",
        "A function parameter can be chosen for each call.",
        "Generic classes keep instance members consistent.",
        "Use <T,> for generic arrows in .tsx.",
        "Callbacks can connect input and output types."
      ],
      "commonMistakes": [
        "A static class member cannot use the instance type parameter.",
        "Typing pop as always returning T forgets the empty stack case.",
        "Adding unrelated type parameters makes signatures harder to understand."
      ],
      "links": [
        {
          "title": "Generics: generic types",
          "url": "https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-types",
          "kind": "article",
          "language": "English",
          "why": "Explains where to place parameters on functions, interfaces, and classes."
        }
      ]
    },
    {
      "topicId": "ts-keyof-typeof-indexed",
      "summary": "These operators build types from existing types and values. They keep property names and property values connected without copying declarations.",
      "syntax": [
        {
          "title": "Read keys and property types",
          "language": "typescript",
          "code": "type User = { name: string; age: number };\ntype UserKey = keyof User;\ntype UserName = User[\"name\"];\ntype UserField = User[keyof User];",
          "parts": [
            {
              "part": "keyof User",
              "meaning": "Produces the union of keys described by User."
            },
            {
              "part": "User[\"name\"]",
              "meaning": "Selects the type of the name property."
            },
            {
              "part": "User[keyof User]",
              "meaning": "Selects the union of all property types in User."
            }
          ]
        },
        {
          "title": "Derive types from values",
          "language": "typescript",
          "code": "const states = { idle: \"IDLE\", ready: \"READY\" } as const;\ntype StateKey = keyof typeof states;\ntype StateValue = (typeof states)[StateKey];\ntype Item = string[][number];",
          "parts": [
            {
              "part": "typeof states",
              "meaning": "Describes the existing states value in a type position."
            },
            {
              "part": "keyof typeof states",
              "meaning": "Produces the property names of the states value."
            },
            {
              "part": "(typeof states)[StateKey]",
              "meaning": "Produces the union of the exact state values."
            },
            {
              "part": "string[][number]",
              "meaning": "Selects the element type of a string array."
            }
          ]
        },
        {
          "title": "Return the chosen property type",
          "language": "typescript",
          "code": "function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}",
          "parts": [
            {
              "part": "K extends keyof T",
              "meaning": "Allows only keys described by the input type."
            },
            {
              "part": "T[K]",
              "meaning": "Keeps the result tied to the selected key."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Read the labels",
          "points": [
            "Think of an address card with labeled spaces for name and age. You can ask for its labels or the information behind one label.",
            "For type User = { name: string; age: number }, keyof User gives \"name\" | \"age\". It describes allowed names rather than reading an object.",
            "Key types can include strings, numbers, or symbols. A string index signature makes keyof include string | number because numeric object keys also work.",
            "The card comparison connects to User[\"name\"]: choose one label to get its declared value type. Here the resulting type is string, not \"name\"."
          ]
        },
        {
          "heading": "Describe a value",
          "points": [
            "In a type position, typeof reads the checked type of an existing value. For const user = { age: 8 }, typeof user describes that object.",
            "At runtime, JavaScript typeof returns a string such as \"object\" or \"number\". Type-position typeof creates no value and never prints a result.",
            "Combine them as keyof typeof user to get the keys of that value’s type. This avoids maintaining a separate list of names by hand.",
            "A const variable alone does not make object property values exact literals. Add as const when those fixed values should remain literal choices too."
          ]
        },
        {
          "heading": "Select one type or many",
          "points": [
            "Indexed access also accepts a union of keys. User[\"name\" | \"age\"] gives string | number because either property may be selected by that type expression.",
            "For an array type, indexing with number selects its element type. For example, Array<string>[number] is string; number here represents numeric positions in the type.",
            "For an existing array value, write (typeof items)[number]. Parentheses make the value’s array type the thing being indexed, without reading an actual element.",
            "Lookup type is another name for an indexed access type. It looks up declared type information rather than performing a JavaScript property read."
          ]
        },
        {
          "heading": "Connect values and safe access",
          "points": [
            "With an as const object, keyof typeof states gives its names. Then (typeof states)[keyof typeof states] gives the union of its exact values.",
            "The safe getter uses getProp<T, K extends keyof T>(obj: T, key: K): T[K]. Its constraint checks the name, and its result preserves the selected property type.",
            "An optional property still contributes undefined to its read type under strict mode. A safe key does not promise that an optional value exists.",
            "These operations track the declared type, which can differ from runtime contents. They neither enumerate properties nor validate unknown objects received from outside your code."
          ]
        }
      ],
      "terms": [
        {
          "term": "type position",
          "meaning": "A type position is a place where syntax describes a type rather than an executing value."
        },
        {
          "term": "type-position typeof",
          "meaning": "Type-position typeof describes the checked type of an existing value."
        },
        {
          "term": "lookup type",
          "meaning": "A lookup type is another name for an indexed access type."
        }
      ],
      "examples": [
        {
          "title": "Choose a card field",
          "language": "typescript",
          "environment": "node",
          "code": "type User = { name: string; age: number };\ntype UserKey = keyof User;\ntype UserName = User[\"name\"];\nconst key: UserKey = \"name\";\nconst userName: UserName = \"Reader\";\nconsole.log(key, userName);",
          "walkthrough": [
            "Step 1: Describe the card fields used as the source type.",
            "Step 2: Derive the allowed field names from User.",
            "Step 3: Select the declared name property type.",
            "Step 4: Choose one allowed field name.",
            "Step 5: Use the selected string type for the name.",
            "Step 6: Print the chosen key and its sample value.",
            "Step 7: The output is \"name Reader\"."
          ],
          "output": "name Reader"
        },
        {
          "title": "Derive state names and values",
          "language": "typescript",
          "environment": "node",
          "code": "const states = { idle: \"IDLE\", ready: \"READY\" } as const;\ntype StateKey = keyof typeof states;\ntype StateValue = (typeof states)[StateKey];\nconst items: StateValue[] = [states.idle, states.ready];\ntype StateItem = (typeof items)[number];\nfunction getProp<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\nconst selected: StateItem = getProp(states, \"ready\");\nconsole.log(selected);\nconsole.log(typeof selected);",
          "walkthrough": [
            "Step 1: Keep the state object values as exact literals.",
            "Step 2: Derive the allowed state property names from the value.",
            "Step 3: Look up all state property types to form the value union.",
            "Step 4: Store values accepted by the derived union.",
            "Step 5: Select the array element type without reading an element.",
            "Step 6: Connect an allowed key with its exact property result type.",
            "Step 7: Read the chosen property while preserving that connection.",
            "Step 8: Select READY using the safe getter and the derived element type.",
            "Step 9: Print the selected literal value.",
            "Step 10: Use runtime typeof to print the JavaScript category.",
            "Step 11: The output is \"READY\\nstring\"."
          ],
          "output": "READY\nstring"
        }
      ],
      "keyPoints": [
        "keyof produces keys from a type.",
        "Type-position typeof describes an existing value.",
        "Runtime typeof returns a category string.",
        "T[K] selects property types.",
        "ArrayType[number] selects array element types.",
        "as const preserves literal object values for derived unions."
      ],
      "commonMistakes": [
        "Using a value name directly as a type requires typeof instead.",
        "Expecting keyof to return a runtime array confuses types with values.",
        "Using const alone does not preserve object property literal types."
      ],
      "links": [
        {
          "title": "Indexed Access Types",
          "url": "https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html",
          "kind": "article",
          "language": "English",
          "why": "Shows property lookups and combines typeof with array element access."
        }
      ]
    },
    {
      "topicId": "ts-utility-types",
      "summary": "Utility types build related types from types you already have. They reduce repeated field declarations while leaving runtime objects unchanged.",
      "syntax": [
        {
          "title": "Change property requirements",
          "language": "typescript",
          "code": "type User = { name: string; email?: string };\ntype Update = Partial<User>;\ntype Complete = Required<User>;\ntype View = Readonly<User>;",
          "parts": [
            {
              "part": "Partial<User>",
              "meaning": "Makes every top-level property optional."
            },
            {
              "part": "Required<User>",
              "meaning": "Makes every top-level property required."
            },
            {
              "part": "Readonly<User>",
              "meaning": "Prevents checked reassignment of top-level properties through this type."
            }
          ]
        },
        {
          "title": "Choose fields and dictionary entries",
          "language": "typescript",
          "code": "type User = { id: number; name: string; email: string };\ntype NameOnly = Pick<User, \"name\">;\ntype Details = Omit<User, \"id\">;\ntype Counts = Record<\"open\" | \"closed\", number>;\ntype Update = Partial<Pick<User, \"name\" | \"email\">>;",
          "parts": [
            {
              "part": "Pick<User, \"name\">",
              "meaning": "Keeps only the selected property."
            },
            {
              "part": "Omit<User, \"id\">",
              "meaning": "Leaves out the selected property."
            },
            {
              "part": "Record<\"open\" | \"closed\", number>",
              "meaning": "Requires both listed keys with numeric values."
            },
            {
              "part": "Partial<Pick<User, \"name\" | \"email\">>",
              "meaning": "Selects editable fields and makes them optional."
            }
          ]
        },
        {
          "title": "Filter union members",
          "language": "typescript",
          "code": "type Present = NonNullable<string | null | undefined>;\ntype WithoutNumber = Exclude<string | number, number>;\ntype OnlyNumber = Extract<string | number, number>;",
          "parts": [
            {
              "part": "NonNullable<string | null | undefined>",
              "meaning": "Removes null and undefined from the union."
            },
            {
              "part": "Exclude<string | number, number>",
              "meaning": "Removes union members accepted by number."
            },
            {
              "part": "Extract<string | number, number>",
              "meaning": "Keeps union members accepted by number."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Make a related form",
          "points": [
            "Imagine copying a paper form while changing which boxes must be filled. A utility type is a built-in helper for making related types.",
            "Partial<User> makes User properties optional, which suits an update that supplies only changed fields. It also accepts an empty object unless you add another rule.",
            "Required<User> makes optional properties required, useful for a completed form. Readonly<User> prevents checked property reassignment through that type, useful when passing a read-only view.",
            "These helpers work on top-level object properties rather than every nested object. A Readonly<User> with a nested address can still allow address.city to change."
          ]
        },
        {
          "heading": "Choose fields and keys",
          "points": [
            "Pick<User, \"name\"> keeps the named property with its original type and modifiers. Omit<User, \"id\"> removes id while keeping the remaining declared properties.",
            "Record<\"open\" | \"closed\", number> describes an object with both named keys and numeric values. Record<string, number> instead describes values under arbitrary string keys.",
            "Combine helpers from the inside outward: Partial<Pick<User, \"name\" | \"email\">> selects editable fields first. Then it makes those selected fields optional for an update.",
            "The copied form now maps to separate form and update types derived from User. Changing a source property type updates those derived declarations too."
          ]
        },
        {
          "heading": "Filter choices without changing data",
          "points": [
            "NonNullable<string | null | undefined> produces string. It removes the two missing-value types, but it does not check whether an actual value is present.",
            "Exclude<\"new\" | \"done\", \"done\"> removes the matching union member and leaves \"new\". Extract<\"new\" | \"done\", \"done\"> keeps the matching member and leaves \"done\".",
            "These helpers change types only; they never copy, delete, freeze, or fill real properties. Omit<User, \"id\"> does not remove id from an existing object.",
            "Write ordinary JavaScript to construct the actual form or updated object. Type utilities check that code, but they do not perform the transformation themselves."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Derive a type when it represents the same fields with a clear small change. Write another named type when the meaning or fields differ substantially.",
            "Choose Pick to list the fields you intend to expose, especially for a small public shape. Future source fields then stay outside that declared shape.",
            "Choose Omit when almost everything belongs and only a few fields must be excluded. New source fields will become part of the derived type.",
            "Choose Record for a fixed key union; an index signature suits arbitrary names. Interview rule: derive shared shapes, but build runtime values explicitly."
          ]
        }
      ],
      "terms": [
        {
          "term": "utility type",
          "meaning": "A utility type is a built-in helper that builds a related type."
        },
        {
          "term": "top-level property",
          "meaning": "A top-level property belongs directly to an object rather than a nested object."
        },
        {
          "term": "modifier",
          "meaning": "A modifier changes whether a property is optional or read-only."
        }
      ],
      "examples": [
        {
          "title": "Partial allows a subset of fields",
          "environment": "node",
          "language": "typescript",
          "code": "type User = { name: string; age: number };\nconst patch: Partial<User> = { age: 30 };\nconst user: User = { name: \"Reader\", age: 29 };\nconst updated = { ...user, ...patch };\nconsole.log(updated.name, updated.age);",
          "walkthrough": [
            "Partial makes top-level fields optional, including allowing an empty patch.",
            "Object spread performs the real update; the utility does not merge anything at runtime."
          ],
          "output": "Reader 30"
        },
        {
          "title": "Pick keeps explicitly named fields",
          "environment": "node",
          "language": "typescript",
          "code": "type User = { id: number; name: string; email: string };\nconst publicUser: Pick<User, \"name\"> = { name: \"Reader\" };\nconsole.log(Object.keys(publicUser).join(\",\"));",
          "walkthrough": [
            "The type keeps name and omits other declared fields.",
            "This object literal actually creates only name. A Pick annotation alone would not strip fields from an existing larger object."
          ],
          "output": "name"
        },
        {
          "title": "Omit does not delete a runtime property",
          "environment": "node",
          "language": "typescript",
          "code": "type User = { id: number; name: string };\nconst source: User = { id: 7, name: \"Reader\" };\nconst view: Omit<User, \"id\"> = source;\nconsole.log(view.name);\nconsole.log(Object.keys(view).join(\",\"));",
          "walkthrough": [
            "The view type exposes name but not a typed id read.",
            "Both references still point at the same object, so its runtime keys include id. Build a new object when a response must actually exclude a private field."
          ],
          "output": "Reader\nid,name"
        },
        {
          "title": "Record requires each named key",
          "environment": "node",
          "language": "typescript",
          "code": "type State = \"open\" | \"closed\";\nconst counts: Record<State, number> = { open: 2, closed: 1 };\nconsole.log(counts.open, counts.closed);",
          "walkthrough": [
            "This fixed key union requires open and closed, both with numeric values.",
            "Record<string,number> instead describes arbitrary keys; it does not prove every possible key exists."
          ],
          "output": "2 1"
        },
        {
          "title": "Required turns an optional field into a requirement",
          "environment": "node",
          "language": "typescript",
          "code": "type Draft = { name: string; email?: string };\nconst complete: Required<Draft> = { name: \"Reader\", email: \"reader@example.test\" };\nconsole.log(complete.email.toUpperCase());",
          "walkthrough": [
            "A complete value must now provide email; the utility does not fill it automatically.",
            "The checked property can be used as a string in this declared source shape."
          ],
          "output": "READER@EXAMPLE.TEST"
        },
        {
          "title": "Readonly protects top-level assignments only",
          "environment": "node",
          "language": "typescript",
          "code": "type Profile = { name: string; address: { city: string } };\nconst view: Readonly<Profile> = { name: \"Reader\", address: { city: \"Hyderabad\" } };\nview.address.city = \"Pune\";\nconsole.log(view.name, view.address.city);",
          "walkthrough": [
            "Readonly blocks assigning view.name or replacing view.address through this reference.",
            "The nested address object is still mutable. No deep freeze occurred."
          ],
          "output": "Reader Pune"
        },
        {
          "title": "Make a small update",
          "language": "typescript",
          "environment": "node",
          "code": "type User = { id: number; name: string; email: string };\ntype Update = Partial<Pick<User, \"name\" | \"email\">>;\nconst patch: Update = { name: \"Reader\" };\nconst user: User = { id: 1, name: \"Guest\", email: \"guest@example.test\" };\nconst updated = { ...user, ...patch };\nconsole.log(updated.name, updated.id);",
          "walkthrough": [
            "Step 1: Define the shared source fields.",
            "Step 2: Keep only editable fields and make them optional.",
            "Step 3: Supply one allowed change without requiring email.",
            "Step 4: Create a complete source value for the update.",
            "Step 5: Perform the actual update with JavaScript object spread.",
            "Step 6: Print the changed name and preserved id.",
            "Step 7: The output is \"Reader 1\"."
          ],
          "output": "Reader 1"
        },
        {
          "title": "Union filters describe types without filtering data",
          "environment": "node",
          "language": "typescript",
          "code": "type State = \"open\" | \"closed\";\nconst present: NonNullable<string | null | undefined> = \"Ready\";\nconst active: Exclude<State, \"closed\"> = \"open\";\nconst finished: Extract<State, \"closed\"> = \"closed\";\nconsole.log(present, active, finished);",
          "walkthrough": [
            "NonNullable removes null and undefined from a type.",
            "Exclude removes matching union members; Extract retains matching members.",
            "These annotations constrain the three initializers. They neither inspect unknown input nor filter a runtime array."
          ],
          "output": "Ready open closed"
        },
        {
          "title": "A property that Omit removed (does not compile)",
          "language": "typescript",
          "environment": "node",
          "code": "type User = { id: number; name: string };\nconst update: Omit<User, \"id\"> = { id: 1, name: \"Mira\" };",
          "walkthrough": [
            "Step 1: Declare User with an id and a name.",
            "This fresh object literal supplies id directly where Omit<User,\"id\"> is expected, triggering an excess property check. Existing larger objects can still be assigned structurally; Omit never deletes their data.",
            "Step 3: The compiler stops with this message."
          ],
          "output": "error TS2353: Object literal may only specify known properties, and 'id' does not exist in type 'Omit<User, \"id\">'."
        }
      ],
      "keyPoints": [
        "Partial, Required, and Readonly change property rules.",
        "Pick keeps fields; Omit excludes fields.",
        "Record describes keys with a shared value type.",
        "Utilities compose from the inside outward.",
        "NonNullable, Exclude, and Extract filter unions.",
        "Type changes never transform real objects."
      ],
      "commonMistakes": [
        "Expecting Omit to delete runtime properties leaves the original object intact.",
        "Expecting Readonly to freeze nested values promises more than it checks.",
        "Using Partial for a completed form accepts missing required information."
      ],
      "links": [
        {
          "title": "Utility Types",
          "url": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
          "kind": "article",
          "language": "English",
          "why": "Groups common helpers with small before-and-after type examples."
        }
      ]
    },
    {
      "topicId": "ts-returntype-awaited",
      "summary": "These helpers build types from existing functions and promises. Your types can follow function changes without repeated descriptions.",
      "syntax": [
        {
          "title": "Follow function inputs and results",
          "language": "typescript",
          "code": "type Result = ReturnType<typeof load>;\ntype Arguments = Parameters<typeof load>;\ntype Data = Awaited<ReturnType<typeof load>>;\ntype Inputs = ConstructorParameters<typeof Store>;\ntype Present = NonNullable<string | null | undefined>;",
          "parts": [
            {
              "part": "typeof load",
              "meaning": "Refers to the function’s type in a type expression."
            },
            {
              "part": "Awaited<ReturnType<typeof load>>",
              "meaning": "Finds the type produced when the function’s result is awaited."
            },
            {
              "part": "Parameters<typeof load>",
              "meaning": "Produces an ordered tuple of the function’s parameters."
            },
            {
              "part": "ConstructorParameters<typeof Store>",
              "meaning": "Reads the argument tuple of the constructor; it does not construct an instance."
            },
            {
              "part": "NonNullable<T>",
              "meaning": "Removes null/undefined from a type without checking any runtime value."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Copy the contract, not the handwriting",
          "points": [
            "Think of copying details from one master form instead of maintaining several handwritten copies. A utility type is a reusable built-in type helper.",
            "ReturnType<typeof fn> reads a function’s declared or inferred result type. Inferred means chosen automatically by the compiler from the code you wrote.",
            "Parameters<typeof fn> reads its inputs into a tuple, an array type with known positions. Optional and rest parameters keep their meaning in that tuple.",
            "Awaited<T> follows promise resolution, including nested promises and compatible promise-like values. It models the value that await produces rather than the surrounding promise."
          ]
        },
        {
          "heading": "Let related types stay together",
          "points": [
            "Awaited<ReturnType<typeof asyncFn>> gives the resolved data type from an async function. The example uses it for the object returned by load, our master form.",
            "ConstructorParameters reads the argument tuple of a constructor, the function used with new. This helps forward arguments without writing their types again.",
            "NonNullable<T> removes null and undefined from a type. It does not check a value or remove either possibility during actual JavaScript execution.",
            "These helpers reduce duplicated contracts when functions change. For overloaded functions, ReturnType and Parameters read the last signature rather than selecting one specific call."
          ]
        }
      ],
      "terms": [
        {
          "term": "utility type",
          "meaning": "A utility type is a reusable helper that creates a type from another type."
        },
        {
          "term": "inferred",
          "meaning": "An inferred type is chosen automatically by the compiler."
        },
        {
          "term": "tuple",
          "meaning": "A tuple is an array type with specified positions and element types."
        },
        {
          "term": "constructor",
          "meaning": "A constructor is called with new to create an object."
        }
      ],
      "examples": [
        {
          "title": "Follow a small loader",
          "language": "typescript",
          "environment": "node",
          "code": "async function load(id: number) { return { id, name: \"Mira\" }; }\ntype LoadArgs = Parameters<typeof load>;\ntype LoadPromise = ReturnType<typeof load>;\ntype User = Awaited<LoadPromise>;\nconst args: LoadArgs = [7];\nconst pending: LoadPromise = load(...args);\npending.then((user: User) => console.log(user.id, user.name));",
          "walkthrough": [
            "Step 1: Return a promise containing the fixed user data.",
            "Step 2: Read the loader’s argument tuple.",
            "Step 3: Read the promise return type.",
            "Step 4: Read the data type inside that promise.",
            "Step 5: Provide arguments checked against the loader.",
            "Step 6: Call the loader using the checked argument tuple.",
            "Step 7: Print the resolved user fields.",
            "Step 8: The output is \"7 Mira\"."
          ],
          "output": "7 Mira"
        },
        {
          "title": "Forward a constructor's checked arguments",
          "environment": "node",
          "language": "typescript",
          "code": "class Store {\n  constructor(public name: string, public count: number) {}\n}\ntype Inputs = ConstructorParameters<typeof Store>;\nconst inputs: Inputs = [\"Books\", 3];\nconst store = new Store(...inputs);\nconsole.log(store.name, store.count);",
          "walkthrough": [
            "typeof Store is the constructor's type, distinct from the instance type Store.",
            "ConstructorParameters derives [string,number], so the tuple is checked against the actual constructor.",
            "new and spread perform the real construction; the helper only describes its inputs."
          ],
          "output": "Books 3"
        }
      ],
      "keyPoints": [
        "ReturnType reads a function’s return type.",
        "Parameters reads its parameter tuple.",
        "Awaited models promise resolution.",
        "NonNullable changes a type without checking runtime values."
      ],
      "commonMistakes": [
        "Using ReturnType<load> instead of ReturnType<typeof load>.",
        "Expecting NonNullable to validate an incoming value."
      ],
      "links": [
        {
          "title": "Utility Types",
          "url": "https://www.typescriptlang.org/docs/handbook/utility-types.html",
          "kind": "article",
          "language": "English",
          "why": "Collects short examples of the built-in helpers in one place."
        }
      ]
    },
    {
      "topicId": "ts-mapped-types",
      "summary": "Mapped types build new object types from existing keys. They keep related shapes in step when fields change.",
      "syntax": [
        {
          "title": "Copy keys and change their rules",
          "language": "typescript",
          "code": "type Touched<T> = { [K in keyof T]: boolean };\ntype MyPartial<T> = { [K in keyof T]?: T[K] };\ntype MyRequired<T> = { [K in keyof T]-?: T[K] };\ntype MyReadonly<T> = { readonly [K in keyof T]: T[K] };\ntype Mutable<T> = { -readonly [K in keyof T]: T[K] };\ntype Prefixed<T> = { [K in keyof T as `field_${string & K}`]: T[K] };",
          "parts": [
            {
              "part": "[K in keyof T]",
              "meaning": "Visits each property key of T."
            },
            {
              "part": "T[K]",
              "meaning": "Reads the original property type at key K."
            },
            {
              "part": "-?",
              "meaning": "Removes the optional property marker."
            },
            {
              "part": "as `field_${string & K}`",
              "meaning": "Changes each supported string key into a prefixed name."
            },
            {
              "part": "? / readonly",
              "meaning": "Add optional or readonly modifiers; -? and -readonly remove them."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Reuse a set of field names",
          "points": [
            "Imagine tracing the same form onto a fresh sheet, then replacing every answer with a checkbox. A mapped type copies keys into another type.",
            "keyof T gives the property keys of T. In { [K in keyof T]: boolean }, K visits each key and sets its value type.",
            "T[K] reads the original value type at key K. Use it instead of boolean when you want to preserve each field’s own value type.",
            "The touched example makes one boolean for each form field. Adding a required field to the form also requires a matching touched flag."
          ]
        },
        {
          "heading": "Change property rules",
          "points": [
            "A modifier changes a property rule: readonly blocks assignment through that type, while ? makes the property optional. Existing modifiers normally survive this copying pattern.",
            "Partial uses { [K in keyof T]?: T[K] }; Required uses { [K in keyof T]-?: T[K] }. The minus removes the optional marker.",
            "Readonly uses { readonly [K in keyof T]: T[K] }. Use -readonly to remove that restriction when creating a type whose properties allow assignment.",
            "Key remapping uses as after the key expression to rename or filter keys. These operations create types only; they never copy the actual form values."
          ]
        }
      ],
      "terms": [
        {
          "term": "mapped type",
          "meaning": "A mapped type creates properties by visiting keys from another type."
        },
        {
          "term": "keyof",
          "meaning": "keyof produces the property keys of a type."
        },
        {
          "term": "modifier",
          "meaning": "A modifier changes a property’s optional or readonly rule."
        },
        {
          "term": "key remapping",
          "meaning": "Key remapping changes or filters property names while creating a mapped type."
        }
      ],
      "examples": [
        {
          "title": "Track touched form fields",
          "language": "typescript",
          "environment": "node",
          "code": "type Fields = { name: string; age: number };\ntype Touched<T> = { [K in keyof T]: boolean };\nconst touched: Touched<Fields> = { name: true, age: false };\nconsole.log(touched.name, touched.age);",
          "walkthrough": [
            "Step 1: Describe the source form fields.",
            "Step 2: Keep the same keys but give each a boolean value.",
            "Step 3: Provide one touched flag for every field.",
            "Step 4: Print the two flags.",
            "Step 5: The output is \"true false\"."
          ],
          "output": "true false"
        },
        {
          "title": "Remove a modifier without changing an existing value",
          "environment": "node",
          "language": "typescript",
          "code": "type Mutable<T> = { -readonly [K in keyof T]: T[K] };\ntype MyRequired<T> = { [K in keyof T]-?: T[K] };\ntype Draft = { readonly name?: string };\nconst complete: Mutable<MyRequired<Draft>> = { name: \"Reader\" };\ncomplete.name = \"Editor\";\nconsole.log(complete.name);",
          "walkthrough": [
            "MyRequired removes the optional marker from name.",
            "Mutable removes readonly. The separately constructed complete object now permits a checked assignment.",
            "No type transformation copies or unfreezes a JavaScript object."
          ],
          "output": "Editor"
        },
        {
          "title": "Remap keys into a new declared shape",
          "environment": "node",
          "language": "typescript",
          "code": "type Prefixed<T> = { [K in keyof T as `field_${string & K}`]: T[K] };\ntype Fields = { name: string; age: number };\nconst fields: Prefixed<Fields> = { field_name: \"Reader\", field_age: 29 };\nconsole.log(fields.field_name, fields.field_age);",
          "walkthrough": [
            "K visits the source keys; as changes each declared output key.",
            "string & K limits this naming expression to string keys.",
            "The object literal supplies the renamed values explicitly. A mapped type does not rename properties in an existing object."
          ],
          "output": "Reader 29"
        }
      ],
      "keyPoints": [
        "Mapped types visit keys to create properties.",
        "T[K] reads each original property type.",
        "Use -? and -readonly to remove modifiers.",
        "Mapped types do not transform runtime objects."
      ],
      "commonMistakes": [
        "Expecting a mapped type to create a JavaScript object.",
        "Forgetting that optional and readonly modifiers can be preserved."
      ],
      "links": [
        {
          "title": "Mapped Types",
          "url": "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
          "kind": "article",
          "language": "English",
          "why": "Shows key copying, modifier changes, and key remapping."
        }
      ]
    },
    {
      "topicId": "ts-conditional-infer",
      "summary": "Conditional types choose a type using a type test. infer captures a type from inside another type.",
      "syntax": [
        {
          "title": "Choose and extract types",
          "language": "typescript",
          "code": "type IsString<T> = T extends string ? true : false;\ntype ElementOf<T> = T extends (infer E)[] ? E : never;\ntype IsAllString<T> = [T] extends [string] ? true : false;",
          "parts": [
            {
              "part": "T extends string ? true : false",
              "meaning": "Chooses true when T passes the string type test."
            },
            {
              "part": "infer E",
              "meaning": "Captures the array element type for use in the matching branch."
            },
            {
              "part": "[T] extends [string]",
              "meaning": "Tests the whole input instead of distributing across its union members."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A question about a type",
          "points": [
            "Think of sorting cards by a printed label. A conditional type asks a type question and chooses one of two result types accordingly.",
            "Write T extends U ? X : Y to choose X when T fits U, otherwise Y. This extends tests compatibility; it does not create inheritance.",
            "IsString<T> can use T extends string ? true : false. IsString<string> becomes true, while IsString<number> becomes false, without running a JavaScript test.",
            "Distribution means testing union members separately when the checked side is a bare type parameter. IsString<string | number> therefore becomes true | false."
          ]
        },
        {
          "heading": "Pull out a useful piece",
          "points": [
            "infer introduces a type name captured from a matching shape. ElementOf<T> = T extends (infer E)[] ? E : never extracts a mutable array’s element type.",
            "The example sorts string and number types, then captures the string inside an array. Nothing inspects an actual array to calculate those types.",
            "ReturnType uses a conditional with infer to capture a function result. Awaited recursively unwraps compatible promise-like shapes, with extra handling for null and undefined.",
            "Use [T] extends [U] when the whole union must pass one test. Avoid complicated chains when a simpler named type avoids unreadable errors."
          ]
        }
      ],
      "terms": [
        {
          "term": "conditional type",
          "meaning": "A conditional type chooses between two types using a compatibility test."
        },
        {
          "term": "distribution",
          "meaning": "Distribution applies a conditional type separately to members of a union."
        },
        {
          "term": "infer",
          "meaning": "infer captures part of a matching type into a new type name."
        }
      ],
      "examples": [
        {
          "title": "Test a type and extract an element",
          "language": "typescript",
          "environment": "node",
          "code": "type IsString<T> = T extends string ? true : false;\ntype ElementOf<T> = T extends (infer E)[] ? E : never;\nconst textCheck: IsString<string> = true;\nconst numberCheck: IsString<number> = false;\nconst element: ElementOf<string[]> = \"pear\";\nconsole.log(textCheck, numberCheck, element);",
          "walkthrough": [
            "Step 1: Choose true or false by testing a type against string.",
            "Step 2: Capture the element type when T matches a mutable array.",
            "Step 3: Use the true result for string.",
            "Step 4: Use the false result for number.",
            "Step 5: Require the extracted string element type.",
            "Step 6: Print the values checked by those types.",
            "Step 7: The output is \"true false pear\"."
          ],
          "output": "true false pear"
        },
        {
          "title": "Compare distribution with a whole-union test",
          "environment": "node",
          "language": "typescript",
          "code": "type IsString<T> = T extends string ? true : false;\ntype AllString<T> = [T] extends [string] ? true : false;\nconst parts: IsString<string | number>[] = [true, false];\nconst whole: AllString<string | number> = false;\nconsole.log(parts.join(\",\"));\nconsole.log(whole);",
          "walkthrough": [
            "A bare T distributes: string produces true and number produces false, giving true | false.",
            "The bracketed test asks if the whole string|number union fits string. It does not, so only false is allowed.",
            "These are checked types for the assigned values, not a loop over actual runtime types."
          ],
          "output": "true,false\nfalse"
        },
        {
          "title": "Extract a readonly array element too",
          "environment": "node",
          "language": "typescript",
          "code": "type ElementOf<T> = T extends readonly (infer Item)[] ? Item : never;\nconst items = [\"Pear\", \"Plum\"] as const;\nconst item: ElementOf<typeof items> = \"Plum\";\nconsole.log(item);",
          "walkthrough": [
            "The readonly array pattern also accepts mutable arrays, while the earlier mutable-only pattern does not match this readonly tuple.",
            "infer captures the element union here: Pear | Plum.",
            "Nothing reads items at runtime to create this type."
          ],
          "output": "Plum"
        }
      ],
      "keyPoints": [
        "Conditional types select types without executing JavaScript.",
        "Bare type parameters distribute over unions.",
        "infer captures a type from a matching structure.",
        "Brackets can prevent distribution."
      ],
      "commonMistakes": [
        "Treating extends here as class inheritance.",
        "Expecting ElementOf<T> above to match every readonly array.",
        "Building a conditional chain that is harder to read than separate named types."
      ],
      "links": [
        {
          "title": "Conditional Types",
          "url": "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
          "kind": "article",
          "language": "English",
          "why": "Builds from simple type tests to inference and union distribution."
        }
      ]
    },
    {
      "topicId": "ts-template-literal-types",
      "summary": "Template literal types describe exact string patterns. They keep related names consistent without writing every possible string yourself.",
      "syntax": [
        {
          "title": "Build names from other names",
          "language": "typescript",
          "code": "type Side = \"left\" | \"right\";\ntype Size = \"small\" | \"large\";\ntype Position = `${Side}-${Size}`;\ntype Event = \"save\" | \"close\";\ntype Handler = `on${Capitalize<Event>}`;",
          "parts": [
            {
              "part": "`${Side}-${Size}`",
              "meaning": "Creates every combination of Side and Size with a hyphen between them."
            },
            {
              "part": "Capitalize<Event>",
              "meaning": "Changes the first character of each event string to uppercase."
            }
          ]
        },
        {
          "title": "Four independent letter-case helpers",
          "language": "typescript",
          "code": "type Loud = Uppercase<\"ready\">;\ntype Quiet = Lowercase<\"READY\">;\ntype Title = Capitalize<\"rEADY\">;\ntype InitialLower = Uncapitalize<\"READY\">;",
          "parts": [
            {
              "part": "Uppercase / Lowercase",
              "meaning": "Change the case of every letter in the string type."
            },
            {
              "part": "Capitalize / Uncapitalize",
              "meaning": "Change only the initial character, keeping the rest as written."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Build a set of matching labels",
          "points": [
            "Think of printing labels from two small menus: size and side. A template literal type joins allowed pieces into a set of strings.",
            "Use backticks with ${A}-${B} inside a type declaration. Unlike a JavaScript template expression, it describes possible text instead of building a runtime value.",
            "Unions inside templates produce every combination. Two sides and two sizes give four allowed strings, so an unexpected spelling fails the type check.",
            "The example turns save and close into onSave and onClose. These handler names are like printed labels following one shared naming rule consistently."
          ]
        },
        {
          "heading": "Adjust spelling and limit the scope",
          "points": [
            "Uppercase makes every letter uppercase, while Lowercase makes every letter lowercase. These helpers change string types rather than the characters in existing values.",
            "Capitalize changes the first character to uppercase, and Uncapitalize changes it to lowercase. The rest of the string keeps its previous letter case.",
            "Use templates for small event name sets or CSS-like strings such as `${number}px`. Matching that pattern alone does not prove a value is valid CSS.",
            "Avoid very large combinations and puzzles with many nested helpers. A plain union or runtime check is often easier to maintain and explain."
          ]
        }
      ],
      "terms": [
        {
          "term": "template literal type",
          "meaning": "A template literal type creates string types by joining fixed text and type expressions."
        },
        {
          "term": "Uppercase",
          "meaning": "Uppercase changes a string type’s letters to uppercase."
        },
        {
          "term": "Capitalize",
          "meaning": "Capitalize changes only the first character of a string type to uppercase."
        }
      ],
      "examples": [
        {
          "title": "Keep event handler names consistent",
          "language": "typescript",
          "environment": "node",
          "code": "type Action = \"save\" | \"close\";\ntype Handler = `on${Capitalize<Action>}`;\nconst first: Handler = \"onSave\";\nconst second: Handler = \"onClose\";\nconsole.log(first, second);",
          "walkthrough": [
            "Step 1: List the allowed base action names.",
            "Step 2: Build handler names using the shared prefix and capitalization rule.",
            "Step 3: Use the generated save handler name.",
            "Step 4: Use the generated close handler name.",
            "Step 5: Print both valid handler names.",
            "Step 6: The output is \"onSave onClose\"."
          ],
          "output": "onSave onClose"
        },
        {
          "title": "Every combination and each case helper",
          "environment": "node",
          "language": "typescript",
          "code": "type Side = \"left\" | \"right\";\ntype Size = \"small\" | \"large\";\ntype Position = `${Side}-${Size}`;\nconst position: Position = \"right-large\";\nconst loud: Uppercase<\"ready\"> = \"READY\";\nconst quiet: Lowercase<\"READY\"> = \"ready\";\nconst title: Capitalize<\"rEADY\"> = \"READY\";\nconst firstLower: Uncapitalize<\"READY\"> = \"rEADY\";\nconsole.log(position);\nconsole.log(loud, quiet, title, firstLower);",
          "walkthrough": [
            "Two sides times two sizes describe four permitted strings. The initializer chooses one, rather than the type generating a runtime list.",
            "Uppercase/Lowercase alter all letters in the type. Capitalize/Uncapitalize alter only the first.",
            "The string values still need to be created with ordinary JavaScript."
          ],
          "output": "right-large\nREADY ready READY rEADY"
        }
      ],
      "keyPoints": [
        "Template literal types describe strings; they do not build runtime strings.",
        "Union pieces produce all combinations.",
        "Capitalize changes the first character only.",
        "Keep generated string sets small and readable."
      ],
      "commonMistakes": [
        "Expecting Capitalize to uppercase every character.",
        "Assuming a template type validates arbitrary external text."
      ],
      "links": [
        {
          "title": "Template Literal Types",
          "url": "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
          "kind": "article",
          "language": "English",
          "why": "Shows string combinations and the built-in letter case helpers."
        }
      ]
    },
    {
      "topicId": "ts-structural-typing",
      "summary": "TypeScript checks whether values have the properties a type needs. Different type names do not automatically keep values apart.",
      "explanation": [
        {
          "heading": "Compare the shape",
          "points": [
            "Think of a door that accepts any key with the right teeth. The name printed on the key does not matter.",
            "Structural typing means comparing the properties and operations a value offers. TypeScript usually checks this shape instead of requiring matching type names or a shared parent declaration.",
            "Assignable means a value can be used where another type is expected. The receiving type describes the promises that the value must keep.",
            "Duck typing is the idea of accepting something because it supports the needed operations. TypeScript checks those promises before execution, using declared types."
          ]
        },
        {
          "heading": "Names and extra properties",
          "points": [
            "Two named types with the same required properties and compatible property types are interchangeable. Calling them Customer and Contact creates no separate identity, even when they describe different jobs in your code.",
            "A stored value may contain more properties than the receiving type requests. Passing it does not remove those extra properties from the real object.",
            "An excess property check catches unexpected fields in a fresh object literal. Fresh means you write the object directly where a type is expected.",
            "That check helps catch spelling errors, but does not make object types exact. Like the door, a function usually needs only the required teeth."
          ]
        },
        {
          "heading": "Optional and readonly details",
          "points": [
            "A required property can satisfy an optional property with a compatible type. An optional property cannot satisfy a required property because it might be missing.",
            "Under strict mode alone, an optional property can usually contain undefined explicitly. The separate exactOptionalPropertyTypes setting makes missing and explicitly undefined different cases.",
            "For ordinary object properties, readonly does not prevent assignment to a writable shape. Another reference can therefore change a value seen through readonly.",
            "Readonly arrays follow a different rule: they cannot become mutable arrays through assignment. Do not promise push access when the source forbids changing elements."
          ]
        },
        {
          "heading": "Functions must keep promises",
          "points": [
            "A function with fewer parameters can fill a position expecting more parameters. It simply ignores additional arguments supplied by the caller during execution.",
            "The reverse usually fails when the extra parameters are required. A caller following the smaller signature would not supply everything the function needs to safely produce the promised result.",
            "A returned value must fit the promised return type. Returning an object with extra fields is fine when all requested fields have compatible types.",
            "StrictFunctionTypes checks function parameters against the inputs callers may supply. A callback accepting only strings cannot replace one required to accept strings or numbers."
          ]
        },
        {
          "heading": "When identity matters",
          "points": [
            "A brand is an extra type marker that distinguishes otherwise similar values. UserId and OrderId can each combine string with a different marker representing the identifier purpose.",
            "An opaque type hides its construction behind approved functions. Branding can approximate this pattern, although assertions can bypass the intended restriction in TypeScript.",
            "The branded example first accepts the wrong plain string identifier. Separate markers then make the user function reject an OrderId during type checking.",
            "Nominal checking considers declaration identity, rather than only public shape. Class private members must come from the same declaration for compatible class assignments, including through a shared base class."
          ]
        },
        {
          "heading": "Read a surprising result",
          "points": [
            "Private normally limits checked member access to its declaring class. Two unrelated classes declaring identical private fields remain incompatible because those fields have different declaration origins.",
            "Some accepted assignments can still produce surprising changes through shared references. Structural typing describes usable shapes; it does not guarantee ownership or prevent every mistake.",
            "Read an is not assignable to message from the provided type toward the required type. Then inspect the named property or function parameter underneath to find the smallest broken promise.",
            "Ask which promise the receiving code could rely on but the provided value cannot keep. Fix that mismatch instead of hiding the message with any, which turns off the useful comparison."
          ]
        }
      ],
      "terms": [
        {
          "term": "structural typing",
          "meaning": "Types are compared through their available members rather than their names."
        },
        {
          "term": "assignability",
          "meaning": "Assignability decides whether a value fits a place expecting a particular type."
        },
        {
          "term": "duck typing",
          "meaning": "Duck typing accepts a value because it offers the operations that are needed."
        },
        {
          "term": "excess property check",
          "meaning": "This check reports unexpected fields in fresh object literals where a type is expected."
        },
        {
          "term": "brand",
          "meaning": "A brand is an extra type marker that separates otherwise similar values."
        },
        {
          "term": "nominal checking",
          "meaning": "Nominal checking uses declaration identity when deciding whether types match."
        }
      ],
      "examples": [
        {
          "title": "Two names, one shape",
          "language": "typescript",
          "environment": "node",
          "code": "type Contact = { name: string };\ntype Customer = { name: string };\nconst customer: Customer = { name: \"Reader\" };\nconst contact: Contact = customer;\nconsole.log(contact.name);",
          "walkthrough": [
            "Step 1: Contact requires only a name, so its label does not create a separate identity.",
            "Step 2: Customer describes the same shape under a different name.",
            "Step 3: The customer supplies the property required by both shapes.",
            "Step 4: The assignment succeeds because the shapes match.",
            "Step 5: Reading through Contact keeps the original name.",
            "Step 6: The output is \"Reader\"."
          ],
          "output": "Reader"
        },
        {
          "title": "Extra fields and a shorter callback",
          "language": "typescript",
          "environment": "node",
          "code": "type Label = { name: string };\nconst saved = { name: \"Notebook\", price: 8 };\nconst label: Label = saved;\nconst format: (item: Label, index: number) => string = item => item.name;\nconst frozenView: { readonly name: string } = saved;\nconst writableView: Label = frozenView;\nwritableView.name = \"Planner\";\nconsole.log(format(label, 0));\nconsole.log(saved.price);\nconsole.log(frozenView.name);",
          "walkthrough": [
            "Step 1: The receiving shape needs one field.",
            "Step 2: A stored value keeps both fields without a fresh literal check at the later assignment.",
            "Step 3: The stored value satisfies Label because it contains a compatible name.",
            "Step 4: The callback ignores the index and still returns the required string.",
            "Step 5: A readonly property view refers to the same object.",
            "Step 6: Ordinary readonly properties do not block assignment to this writable shape.",
            "Step 7: Changing the writable reference also changes the shared object.",
            "Step 8: The callback reads the new name through the smaller shape.",
            "Step 9: The extra price field still exists on the original value.",
            "Step 10: The readonly view observes the same change.",
            "Step 11: The output is \"Planner\\n8\\nPlanner\"."
          ],
          "output": "Planner\n8\nPlanner"
        },
        {
          "title": "Fix mixed user and order identifiers",
          "language": "typescript",
          "environment": "node",
          "code": "function plainUser(id: string): string { return `User ${id}`; }\nconst plainOrderId = \"order-7\";\nconsole.log(plainUser(plainOrderId));\ntype UserId = string & { readonly __brand: \"UserId\" };\ntype OrderId = string & { readonly __brand: \"OrderId\" };\nfunction userId(value: string): UserId {\n  if (!value.startsWith(\"user-\")) throw new Error(\"Invalid user identifier\");\n  return value as UserId;\n}\nconst user = userId(\"user-3\");\nconst order = \"order-7\" as OrderId;\nfunction showUser(id: UserId): string { return `User ${id}`; }\nconsole.log(showUser(user));\nconsole.log(order);",
          "walkthrough": [
            "Step 1: A plain string parameter cannot distinguish different identifier purposes.",
            "Step 2: This value belongs to an order but carries only a string type.",
            "Step 3: The mistaken order identifier is accepted, showing the original bug.",
            "Step 4: The user marker adds a distinct type requirement to a string.",
            "Step 5: A different marker prevents an order identifier from fitting UserId.",
            "Step 6: A dedicated constructor controls where user identifiers are created.",
            "Step 7: A small runtime check verifies the expected user prefix before applying the brand.",
            "Step 8: The assertion records the checked identifier purpose without changing the string.",
            "Step 9: The constructor supplies a checked UserId.",
            "Step 10: This demonstration assertion supplies an OrderId without adding runtime data.",
            "Step 11: The corrected function requires UserId and would reject order.",
            "Step 12: The corrected call uses the user identifier.",
            "Step 13: Printing the order shows that its runtime value is still an ordinary string.",
            "Step 14: The output is \"User order-7\\nUser user-3\\norder-7\"."
          ],
          "output": "User order-7\nUser user-3\norder-7"
        },
        {
          "title": "An unknown property in a fresh object (does not compile)",
          "language": "typescript",
          "environment": "node",
          "code": "type Point = { x: number; y: number };\nconst point: Point = { x: 1, y: 2, z: 3 };",
          "walkthrough": [
            "Step 1: Declare Point with an x and a y.",
            "Step 2: Write a fresh object literal with an extra z property directly where a Point is expected.",
            "Step 3: The compiler stops with this message."
          ],
          "output": "error TS2353: Object literal may only specify known properties, and 'z' does not exist in type 'Point'."
        }
      ],
      "keyPoints": [
        "Shapes usually decide compatibility, even when type names differ.",
        "Stored values may have extra properties; fresh literals receive extra checks.",
        "Optional sources cannot satisfy required properties without a stronger guarantee.",
        "Ordinary readonly properties do not create immutable objects.",
        "Functions may ignore extra arguments, but their returns must fit.",
        "Brands and private class members can separate otherwise similar types."
      ],
      "commonMistakes": [
        "Expecting two type alias names to create different identities.",
        "Treating acceptance of extra fields as proof that fresh literal checks never happen.",
        "Assuming readonly prevents changes through every reference.",
        "Silencing an assignability error before reading the incompatible member."
      ],
      "links": [
        {
          "title": "Type Compatibility",
          "url": "https://www.typescriptlang.org/docs/handbook/type-compatibility.html",
          "kind": "article",
          "language": "English",
          "why": "Walks through matching object shapes and function signatures with small examples."
        }
      ],
      "syntax": [
        {
          "title": "Different names can describe the same shape",
          "language": "typescript",
          "code": "type Customer = { name: string };\ntype Contact = { name: string };\nconst customer: Customer = { name: \"Reader\" };\nconst contact: Contact = customer;",
          "parts": [
            {
              "part": "Customer / Contact",
              "meaning": "Type names alone do not establish different identities."
            },
            {
              "part": "contact = customer",
              "meaning": "Assignability checks that the provided members meet the receiving shape."
            }
          ]
        },
        {
          "title": "Give a domain identifier a separate marker",
          "language": "typescript",
          "code": "type UserId = string & { readonly __brand: \"UserId\" };\ntype OrderId = string & { readonly __brand: \"OrderId\" };",
          "parts": [
            {
              "part": "& / __brand",
              "meaning": "Combine a string with a distinct compile-time marker."
            },
            {
              "part": "Runtime validation still needed",
              "meaning": "A brand is erased; use a checked constructor, not an assertion on untrusted input."
            }
          ]
        }
      ]
    },
    {
      "topicId": "ts-assertions-satisfies",
      "summary": "Assertions ask the compiler to trust your claim. satisfies checks a value against a type while retaining its own useful type information.",
      "syntax": [
        {
          "title": "Trust, require, or check a type",
          "language": "typescript",
          "code": "const claimed = value as User;\nconst present = maybeUser!;\nconst annotated: Settings = settings;\nconst checked = { mode: \"dark\", retries: 2 } satisfies Settings;",
          "parts": [
            {
              "part": "as User",
              "meaning": "Asks the compiler to treat the value as User without checking it at run time."
            },
            {
              "part": "maybeUser!",
              "meaning": "Removes null and undefined from this expression’s type without checking the value."
            },
            {
              "part": "satisfies Settings",
              "meaning": "Checks compatibility while retaining the expression’s own resulting type."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Claims and checks",
          "points": [
            "Think of attaching a trusted label to a sealed box. A type assertion, written as T, claims a value has a type without opening it.",
            "An assertion performs no runtime check or conversion, so it can lie. It is fair when separate evidence establishes information the compiler cannot see.",
            "For example, check a DOM lookup for null before asserting a known input element type. That null check alone does not prove its element kind.",
            "The non-null assertion ! removes null and undefined from an expression’s type. It adds no check, so a missing value can still crash later."
          ]
        },
        {
          "heading": "Keep useful details safely",
          "points": [
            "A type annotation, written : T, gives a variable the declared type. It can hide details that the original value’s more specific type would expose.",
            "satisfies checks that an expression fits a type while retaining its resulting type. Context can affect inferred details; it does not freeze every property.",
            "The example checks a settings box without replacing its useful mode detail. Its numeric retries property remains changeable, unlike a frozen JavaScript object.",
            "as unknown as T forces a claim through unknown, the type for values needing checks before use. Treat this double assertion as a warning sign."
          ]
        }
      ],
      "terms": [
        {
          "term": "type assertion",
          "meaning": "A type assertion asks the compiler to trust a type claim without a runtime check."
        },
        {
          "term": "non-null assertion",
          "meaning": "A non-null assertion removes null and undefined from an expression’s type without checking its value."
        },
        {
          "term": "satisfies",
          "meaning": "satisfies checks type compatibility while keeping the expression’s resulting type."
        },
        {
          "term": "unknown",
          "meaning": "unknown describes a value that needs checking before most operations are allowed."
        }
      ],
      "examples": [
        {
          "title": "Check settings and retain the mode",
          "language": "typescript",
          "environment": "node",
          "code": "type Settings = { mode: \"dark\" | \"light\"; retries: number };\nconst settings = { mode: \"dark\", retries: 2 } satisfies Settings;\nconst mode: \"dark\" = settings.mode;\nsettings.retries = 3;\nconsole.log(mode, settings.retries);",
          "walkthrough": [
            "Step 1: Describe the accepted settings shape.",
            "Step 2: Check the settings while retaining the specific mode type.",
            "Step 3: Show that mode still has the exact dark type.",
            "Step 4: Show that satisfies does not freeze the object.",
            "Step 5: Print the mode and updated retry count.",
            "Step 6: The output is \"dark 3\"."
          ],
          "output": "dark 3"
        },
        {
          "title": "satisfies rejects a wrong value (does not compile)",
          "language": "typescript",
          "environment": "node",
          "code": "type Settings = { mode: \"dark\" | \"light\" };\nconst settings = { mode: \"blue\" } satisfies Settings;",
          "walkthrough": [
            "Step 1: Declare Settings, whose mode must be \"dark\" or \"light\".",
            "Step 2: satisfies checks the object against Settings, and \"blue\" is not an allowed mode.",
            "Step 3: The compiler stops with this message."
          ],
          "output": "error TS2322: Type '\"blue\"' is not assignable to type '\"dark\" | \"light\"'."
        },
        {
          "title": "An assertion is not a conversion",
          "environment": "node",
          "language": "typescript",
          "code": "const input: unknown = JSON.parse('\"12\"');\nconst claimed = input as number;\nconsole.log(typeof claimed);\nconsole.log(Number(input));",
          "walkthrough": [
            "The assertion changes the checker's view, but claimed still contains a string.",
            "Number is an actual JavaScript conversion. For arbitrary input, validate whether its result is an acceptable finite number."
          ],
          "output": "string\n12"
        },
        {
          "title": "Non-null assertions still fail on missing data",
          "environment": "node",
          "language": "typescript",
          "code": "function size(name: string | null): number {\n  return name!.length;\n}\nconsole.log(size(\"Book\"));\ntry { size(null); } catch (error) {\n  console.log(error instanceof TypeError ? \"Missing value still fails\" : \"Other error\");\n}",
          "walkthrough": [
            "The ! removes null only from the checked expression's type.",
            "Passing null still fails at runtime. The surrounding try/catch makes this failure visible without terminating the demonstration.",
            "Replace the assertion with a meaningful null branch in real code."
          ],
          "output": "4\nMissing value still fails"
        }
      ],
      "keyPoints": [
        "Assertions and ! add no runtime validation.",
        "A type annotation declares the variable’s type.",
        "satisfies checks compatibility without simply replacing the expression’s type.",
        "Double assertions deserve careful review."
      ],
      "commonMistakes": [
        "Using ! before proving that a value exists.",
        "Expecting as number to convert a string into a number.",
        "Assuming satisfies makes every property readonly."
      ],
      "links": [
        {
          "title": "TypeScript 4.9: The satisfies Operator",
          "url": "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
          "kind": "article",
          "language": "English",
          "why": "Explains the difference between checking a shape and replacing its inferred type."
        }
      ]
    },
    {
      "topicId": "ts-classes",
      "summary": "Classes group state and behavior into objects. TypeScript adds checks for fields, visibility, and shared contracts.",
      "syntax": [
        {
          "title": "First create fields and an instance",
          "language": "typescript",
          "code": "class Badge {\n  readonly kind: string = \"badge\";\n  constructor(private name: string) {}\n  public label(): string { return this.name; }\n}\nconst badge = new Badge(\"Guest\");",
          "parts": [
            {
              "part": "class / new",
              "meaning": "Define a class, then construct one actual instance."
            },
            {
              "part": "readonly / private / public",
              "meaning": "Restrict reassignment of kind, keep name accessible only in this class during checking, and expose label to callers."
            },
            {
              "part": "constructor(private name: string)",
              "meaning": "Declares and initializes the private parameter property."
            }
          ]
        },
        {
          "title": "Inheritance and a checked contract",
          "language": "typescript",
          "code": "interface Named { label(): string }\nabstract class Base { abstract label(): string; }\nclass Badge extends Base implements Named {\n  protected name = \"Guest\";\n  label(): string { return this.name; }\n}",
          "parts": [
            {
              "part": "extends / super",
              "meaning": "Inherit a base; a derived constructor calls super before using this."
            },
            {
              "part": "abstract / implements",
              "meaning": "Require subclass behaviour / check a contract; neither fills in missing implementations."
            },
            {
              "part": "protected",
              "meaning": "Checked access in this class and subclasses, unlike public or class-only private."
            }
          ]
        },
        {
          "title": "Shared members versus runtime-private state",
          "language": "typescript",
          "code": "class Counter {\n  static readonly kind = \"counter\";\n  #count = 0;\n  increment(): number { return ++this.#count; }\n}",
          "parts": [
            {
              "part": "static",
              "meaning": "Belongs to Counter itself rather than every instance."
            },
            {
              "part": "#count",
              "meaning": "A JavaScript runtime-private field; TypeScript private is a different, compile-time access restriction."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Fields and who can use them",
          "points": [
            "Think of an object as a cabinet with labeled drawers and controls. A class describes its fields and the methods that use those fields.",
            "Initialize required fields with explicit property types. Use public for access anywhere, private for checked access within the declaring class, and protected to include subclasses.",
            "A subclass is a class built from another class. The private keyword checks access during compilation; a # private field enforces privacy at run time.",
            "readonly prevents ordinary assignment after initialization through that type. A parameter property, such as constructor(private name: string), declares and initializes a field in one place."
          ]
        },
        {
          "heading": "Contracts and shared behavior",
          "points": [
            "implements checks an interface, a named object shape, without adding behavior. extends inherits fields and methods from a base class, the cabinet’s existing design.",
            "An abstract class cannot be created directly. Its abstract methods declare required behavior that a concrete subclass, one you can create, must supply.",
            "Static members belong to the class itself rather than each instance. The example’s static kind is shared, while each Badge keeps its own private name.",
            "Function components and small service functions often need no classes in React or Express code. Use a class when state and behavior belong together."
          ]
        }
      ],
      "terms": [
        {
          "term": "parameter property",
          "meaning": "A parameter property declares and initializes a class field through a constructor parameter."
        },
        {
          "term": "interface",
          "meaning": "An interface names an object shape that values must meet."
        },
        {
          "term": "abstract class",
          "meaning": "An abstract class provides a base that cannot be instantiated directly."
        },
        {
          "term": "static",
          "meaning": "A static member belongs to the class itself rather than its instances."
        }
      ],
      "examples": [
        {
          "title": "A simple class before abstract inheritance",
          "environment": "node",
          "language": "typescript",
          "code": "class Badge {\n  constructor(public name: string) {}\n  label(): string { return this.name; }\n}\nconst badge = new Badge(\"Guest\");\nconsole.log(badge.name);\nconsole.log(badge.label());",
          "walkthrough": [
            "The parameter property stores the constructor argument on this instance.",
            "new creates the object. Calling its method reads that instance's own name.",
            "No interface, subclass or abstract method is needed for this basic class."
          ],
          "output": "Guest\nGuest"
        },
        {
          "title": "A subclass may read protected state",
          "environment": "node",
          "language": "typescript",
          "code": "class Base {\n  protected name: string;\n  constructor(name: string) { this.name = name; }\n}\nclass Badge extends Base {\n  label(): string { return this.name.toUpperCase(); }\n}\nconsole.log(new Badge(\"Guest\").label());",
          "walkthrough": [
            "Base initializes name. Badge inherits its constructor because it does not declare one.",
            "protected permits the subclass method to read name, but not outside checked callers.",
            "This is an access rule, not a security mechanism for browser secrets."
          ],
          "output": "GUEST"
        },
        {
          "title": "A runtime-private field is different from private",
          "environment": "node",
          "language": "typescript",
          "code": "class Counter {\n  static readonly kind = \"counter\";\n  #count = 0;\n  increment(): number { return ++this.#count; }\n}\nconst counter = new Counter();\nconsole.log(Counter.kind, counter.increment());\nconsole.log(Object.keys(counter).length);",
          "walkthrough": [
            "kind belongs to the class, while each instance owns its own #count.",
            "#count is not a normal enumerable string-keyed property, so Object.keys does not expose it.",
            "TypeScript private instead restricts checked access and is normally emitted as an ordinary field; do not equate it with # privacy."
          ],
          "output": "counter 1\n0"
        },
        {
          "title": "Combine a base class and a contract",
          "language": "typescript",
          "environment": "node",
          "code": "interface Named { label(): string }\nabstract class Base { abstract label(): string; }\nclass Badge extends Base implements Named {\n  static readonly kind: string = \"badge\";\n  constructor(private name: string) { super(); }\n  label(): string { return this.name; }\n}\nconst badge = new Badge(\"guest\");\nconsole.log(Badge.kind, badge.label());",
          "walkthrough": [
            "Step 1: Require a label method through an interface.",
            "Step 2: Require subclasses to provide the abstract method.",
            "Step 3: Inherit the base and check the named contract.",
            "Step 4: Keep a shared readonly class member.",
            "Step 5: Initialize a private name and call the base constructor.",
            "Step 6: Provide the required method using the private field.",
            "Step 7: Create a concrete badge instance.",
            "Step 8: Print the class member and instance label.",
            "Step 9: The output is \"badge guest\"."
          ],
          "output": "badge guest"
        }
      ],
      "keyPoints": [
        "implements checks a contract; extends inherits behavior.",
        "private is checked by TypeScript; # fields enforce runtime privacy.",
        "Parameter properties declare and initialize fields.",
        "Static members belong to the class."
      ],
      "commonMistakes": [
        "Expecting implements to provide method bodies.",
        "Treating TypeScript private as runtime security.",
        "Forgetting super() before using this in a derived constructor."
      ],
      "links": [
        {
          "title": "Classes",
          "url": "https://www.typescriptlang.org/docs/handbook/2/classes.html",
          "kind": "article",
          "language": "English",
          "why": "Explains fields, access rules, inheritance, and abstract classes with small examples."
        }
      ]
    },
    {
      "topicId": "ts-modules-declarations",
      "summary": "Modules give files their own names and explicit imports. Declaration files describe JavaScript types without supplying JavaScript implementations.",
      "syntax": [
        {
          "title": "Export and import only a type",
          "language": "typescript",
          "code": "export type User = { id: number };\nimport type { Settings } from \"./settings.js\";",
          "parts": [
            {
              "part": "export type",
              "meaning": "Makes a type available to other modules without exporting a runtime value."
            },
            {
              "part": "import type",
              "meaning": "Imports names for type checking and is removed from emitted JavaScript."
            },
            {
              "part": "\"./settings.js\"",
              "meaning": "Names the module whose types are being imported."
            }
          ]
        },
        {
          "title": "Describe a missing package in a script declaration file",
          "language": "typescript",
          "code": "declare module \"plain-label\" {\n  export function label(value: string): string;\n}",
          "parts": [
            {
              "part": "declare module \"plain-label\"",
              "meaning": "Describes an existing package from a .d.ts file with no top-level import or export."
            },
            {
              "part": "export function label(value: string): string;",
              "meaning": "Promises the package has this function without implementing it."
            }
          ]
        },
        {
          "title": "Add a global type from a module",
          "language": "typescript",
          "code": "export {};\ndeclare global {\n  var buildLabel: string;\n}",
          "parts": [
            {
              "part": "export {};",
              "meaning": "Marks this file as a module even though it exports no values."
            },
            {
              "part": "declare global",
              "meaning": "Adds declarations to the shared global scope."
            },
            {
              "part": "var buildLabel: string;",
              "meaning": "Describes a global variable that runtime code must actually provide."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Files with their own names",
          "points": [
            "Think of modules as separate rooms with labeled doors. Their local names stay inside until you deliberately export them for other files.",
            "An ES module uses import and export to share values or types. A top-level import or export gives the file its own scope.",
            "Export a function or value when other files need it during execution. Import that name from its module before using the implementation elsewhere.",
            "Export type shares only a type, and import type requests only types. Both disappear from emitted JavaScript and cannot supply executable values."
          ]
        },
        {
          "heading": "Keep type imports explicit",
          "points": [
            "A type-only import does not execute the imported module. Use an ordinary import when you need a value or need module initialization to run.",
            "VerbatimModuleSyntax preserves ordinary imports and exports while removing type-marked ones. IsolatedModules flags constructs that tools converting individual files cannot safely handle.",
            "Choose file extensions and module settings to match your runtime or bundler. The checker finding a module does not guarantee that execution will find it."
          ]
        },
        {
          "heading": "Describe existing JavaScript",
          "points": [
            "A declaration file ends in .d.ts and describes types without implementing behavior. Think of it as a menu describing food another kitchen makes and must actually serve.",
            "Declare tells the checker that a value or module exists elsewhere. It does not create that value, install a package, or check its implementation.",
            "Some packages ship their own declarations, so no separate type installation is needed. Otherwise, @types packages provide community declarations from DefinitelyTyped, a shared collection of descriptions for existing JavaScript packages.",
            "For Node globals and built-in modules, install npm i -D @types/node. Installing those declarations supplies type information, not Node itself. Since TypeScript 6, also add \"node\" to the tsconfig types option."
          ]
        },
        {
          "heading": "Add missing descriptions carefully",
          "points": [
            "For an untyped package, put declare module \"plain-label\" in a script .d.ts file. Describe its actual exports instead of accepting everything as any.",
            "Inside a module, declare global adds shared declarations, such as a global buildLabel string. Runtime code must still provide the promised value before reading it.",
            "Under ordinary script detection, two files without imports or exports share global scope. Repeated declarations can conflict even though the files look separate.",
            "Add export {} when a file should have private top-level names. Like separate rooms, modules prevent accidental name collisions across unrelated files."
          ]
        }
      ],
      "terms": [
        {
          "term": "ES module",
          "meaning": "An ES module shares selected names through import and export."
        },
        {
          "term": "type-only import",
          "meaning": "A type-only import supplies type information and is removed from JavaScript output."
        },
        {
          "term": "declaration file",
          "meaning": "A .d.ts declaration file describes existing code without providing its implementation."
        },
        {
          "term": "ambient declaration",
          "meaning": "An ambient declaration tells TypeScript about a value or module supplied elsewhere."
        },
        {
          "term": "@types package",
          "meaning": "An @types package supplies separate declarations for an existing JavaScript package or environment."
        },
        {
          "term": "global scope",
          "meaning": "Global scope contains names shared across scripts rather than kept inside one module."
        }
      ],
      "examples": [
        {
          "title": "Export a type and a value",
          "language": "typescript",
          "environment": "node",
          "code": "export type Label = { text: string };\nexport const label: Label = { text: \"Ready\" };\nconsole.log(label.text);",
          "walkthrough": [
            "Step 1: The exported type is available to type importers but creates no runtime value.",
            "Step 2: The exported object remains available during execution.",
            "Step 3: The module runs its own code and prints the exported value.",
            "Step 4: The output is \"Ready\"."
          ],
          "output": "Ready"
        },
        {
          "title": "Import a real implementation and erase the type import",
          "environment": "node",
          "language": "typescript",
          "code": "import { formatLabel } from \"./labels.js\";\nimport type { Label } from \"./labels.js\";\nconst label: Label = { text: \"Ready\" };\nconsole.log(formatLabel(label));",
          "walkthrough": [
            "Save this as main.ts and the companion as labels.ts in a Node ESM TypeScript project (package.json has type:module).",
            "NodeNext resolves the written .js import to labels.ts during checking, and the emitted import points to labels.js at runtime.",
            "formatLabel is a real runtime import. Label is marked type-only and disappears from emitted JavaScript.",
            "Compile both files through the project configuration, then run emitted main.js. A declaration alone would not supply formatLabel's implementation."
          ],
          "output": "READY",
          "files": [
            {
              "name": "labels.ts",
              "language": "typescript",
              "code": "export type Label = { text: string };\nexport function formatLabel(label: Label): string {\n  return label.text.toUpperCase();\n}"
            }
          ]
        },
        {
          "title": "Describe a global and import a built-in type",
          "language": "typescript",
          "environment": "node",
          "code": "import type { InspectOptions } from \"node:util\";\nexport {};\ndeclare global {\n  var buildLabel: string;\n}\nconst options: InspectOptions = { depth: 1 };\nglobalThis.buildLabel = \"Preview\";\nconsole.log(globalThis.buildLabel);\nconsole.log(options.depth);",
          "walkthrough": [
            "Step 1: The built-in module supplies only the InspectOptions type here, so no runtime import is needed.",
            "Step 2: This explicit module marker allows a global declaration block.",
            "Step 3: The block deliberately adds a declaration to the shared global scope.",
            "Step 4: The declaration describes a global string without creating its value.",
            "Step 5: The imported declaration checks the options object without running node:util.",
            "Step 6: Runtime code creates the actual global value promised by the declaration.",
            "Step 7: Reading the provided global value is now safe.",
            "Step 8: The imported type has no effect on the stored depth value.",
            "Step 9: The output is \"Preview\\n1\"."
          ],
          "output": "Preview\n1"
        }
      ],
      "keyPoints": [
        "Use normal imports for runtime values and import type for types.",
        "Export type creates no runtime export.",
        "A .d.ts file describes an implementation supplied elsewhere.",
        "Check for bundled declarations before installing @types.",
        "Declare global describes globals; runtime code must provide them.",
        "Scripts may share scope; modules keep top-level names local."
      ],
      "commonMistakes": [
        "Expecting a type-only import to run initialization code.",
        "Writing declarations for a package that has never been installed.",
        "Putting a new ambient module declaration in an exported file and unintentionally creating an augmentation.",
        "Assuming every source file automatically has private top-level names."
      ],
      "links": [
        {
          "title": "Modules",
          "url": "https://www.typescriptlang.org/docs/handbook/2/modules.html",
          "kind": "article",
          "language": "English",
          "why": "Introduces module scope and separates value imports from type imports."
        }
      ]
    },
    {
      "topicId": "ts-tsconfig",
      "summary": "A tsconfig.json records which files TypeScript checks and which compiler settings it uses. Strict mode enables a family of stronger checks.",
      "explanation": [
        {
          "heading": "First use one concrete config",
          "points": [
            "tsconfig.json is a JSON project file. compilerOptions selects how checking/emission work; include chooses starting files. Imports can still bring in dependencies not matched by include.",
            "Run npx tsc -p tsconfig.json --noEmit for a check, or npx tsc -p tsconfig.json when that project is intended to emit. Choose the project instead of appending source filenames.",
            "TypeScript 6+ reports TS5112 if you supply source filenames in a directory with tsconfig.json. --ignoreConfig deliberately opts out; older compilers silently ignored that config. Do not teach the older behaviour as current."
          ]
        },
        {
          "heading": "Then choose Node or browser tooling",
          "points": [
            "The Node example emits src/main.ts to dist/main.js and uses package.json type:module with NodeNext settings. Install TypeScript and @types/node in the learning project before checking.",
            "The Vite React example keeps noEmit:true because Vite builds the browser JavaScript. Its .tsx files need React, React DOM and their type declarations, plus the existing Vite setup.",
            "target selects emitted language syntax; lib supplies API declarations. Neither installs a missing API or polyfill. rootDir controls output structure, not which imports are checked."
          ]
        },
        {
          "heading": "Know what strict does and does not do",
          "points": [
            "Set strict:true explicitly for a clear project contract even though TypeScript 6+ enables it by default. It includes noImplicitAny, strictNullChecks and related safety checks, each of which can be overridden.",
            "noUncheckedIndexedAccess and exactOptionalPropertyTypes are separate opt-ins. The first makes uncertain indexed reads include undefined; the second distinguishes an absent optional property from explicitly storing undefined.",
            "TypeScript 6+ defaults types to an empty list of automatic global @types packages. Explicitly choose globals such as node or vite/client; imports may still load their own declarations."
          ]
        },
        {
          "heading": "Later: resolve imports consistently",
          "points": [
            "paths describes type-checker aliases; it does not rewrite runtime imports. Configure the bundler/runtime too. Prefer modern relative paths settings rather than deprecated baseUrl (removed in TypeScript 7).",
            "skipLibCheck skips declaration-file checking; it is a trade-off, not permission to ignore errors in your own source.",
            "Compiler defaults change between releases. Use the installed compiler and project settings as the concrete reference, and keep type checking in CI alongside actual runtime tests."
          ]
        }
      ],
      "terms": [
        {
          "term": "compiler option",
          "meaning": "A compiler option changes how TypeScript checks files or produces JavaScript."
        },
        {
          "term": "module resolution",
          "meaning": "Module resolution finds the files or packages named by imports."
        },
        {
          "term": "lib",
          "meaning": "Lib selects declarations for available JavaScript and environment features."
        },
        {
          "term": "bundler",
          "meaning": "A bundler prepares source modules and their dependencies for deployment."
        },
        {
          "term": "import alias",
          "meaning": "An import alias gives an alternate name for a file or group of files."
        },
        {
          "term": "CI",
          "meaning": "CI means automated integration checks that can include compilation and tests."
        }
      ],
      "examples": [
        {
          "title": "Handle a value that strict mode keeps nullable",
          "language": "typescript",
          "environment": "node",
          "code": "function greeting(name: string | null): string {\n  return name === null ? \"Hello, guest\" : `Hello, ${name}`;\n}\nconsole.log(greeting(null));",
          "walkthrough": [
            "Step 1: Strict null checking requires handling the missing name separately.",
            "Step 2: The null branch supplies a fallback before the string branch uses the name.",
            "Step 3: The missing name uses the explicitly handled branch.",
            "Step 4: The output is \"Hello, guest\"."
          ],
          "output": "Hello, guest"
        },
        {
          "title": "Guard a possibly missing indexed read",
          "language": "typescript",
          "environment": "node",
          "code": "const stock: Record<string, number> = { pens: 3 };\nfunction quantity(name: string): string {\n  const amount = stock[name];\n  if (amount === undefined) return \"Out of stock\";\n  return `${amount} left`;\n}\nconsole.log(quantity(\"pens\"));\nconsole.log(quantity(\"paper\"));",
          "walkthrough": [
            "Step 1: The dictionary describes numeric values without guaranteeing every key exists.",
            "Step 2: The lookup key can name an item absent from the dictionary.",
            "Step 3: With noUncheckedIndexedAccess, the read has type number or undefined.",
            "Step 4: The missing-value branch returns before numeric use.",
            "Step 5: The guarded branch uses the number safely.",
            "Step 6: An existing key uses its recorded quantity.",
            "Step 7: An absent key uses the fallback instead of assuming a number exists.",
            "Step 8: The output is \"3 left\\nOut of stock\"."
          ],
          "output": "3 left\nOut of stock"
        },
        {
          "title": "Compile a real Node project configuration",
          "environment": "node",
          "language": "typescript",
          "code": "import { posix } from \"node:path\";\nconst label: string = posix.join(\"notes\", \"today.txt\");\nconsole.log(label);",
          "walkthrough": [
            "Create a separate learning folder with TypeScript and @types/node already installed. Put this code in src/main.ts and save both labelled JSON files at the folder root.",
            "Run npx tsc -p tsconfig.json. It checks strict types, reads Node declarations and emits dist/main.js.",
            "Run node dist/main.js. package.json selects Node ESM, matching the emitted module syntax.",
            "Use npx tsc -p tsconfig.json --noEmit to repeat checking without generating files. None of these commands modifies FORGE's own configuration."
          ],
          "output": "notes/today.txt",
          "files": [
            {
              "name": "tsconfig.json",
              "language": "json",
              "code": "{\n  \"compilerOptions\": {\n    \"target\": \"ES2022\",\n    \"module\": \"NodeNext\",\n    \"moduleResolution\": \"NodeNext\",\n    \"strict\": true,\n    \"types\": [\n      \"node\"\n    ],\n    \"rootDir\": \"src\",\n    \"outDir\": \"dist\"\n  },\n  \"include\": [\n    \"src\"\n  ]\n}"
            },
            {
              "name": "package.json",
              "language": "json",
              "code": "{\n  \"type\": \"module\"\n}"
            }
          ]
        },
        {
          "title": "Check a real Vite React configuration",
          "environment": "browser",
          "language": "tsx",
          "code": "type GreetingProps = { name: string };\nfunction Greeting({ name }: GreetingProps) {\n  return <h1>Hello, {name}</h1>;\n}\nexport default function App() {\n  return <Greeting name=\"TypeScript\" />;\n}",
          "walkthrough": [
            "Use an existing separate Vite React TypeScript template. Keep its main.tsx entry point and dependencies; save this as src/App.tsx.",
            "The companion tsconfig.json checks src with DOM/React types and noEmit:true. Run npx tsc -p tsconfig.json.",
            "Run the template's Vite development/build command separately. A successful check alone does not create a browser bundle."
          ],
          "output": "The page shows Hello, TypeScript.",
          "files": [
            {
              "name": "tsconfig.json",
              "language": "json",
              "code": "{\n  \"compilerOptions\": {\n    \"target\": \"ES2022\",\n    \"lib\": [\n      \"ES2022\",\n      \"DOM\",\n      \"DOM.Iterable\"\n    ],\n    \"module\": \"ESNext\",\n    \"moduleResolution\": \"bundler\",\n    \"jsx\": \"react-jsx\",\n    \"strict\": true,\n    \"noEmit\": true,\n    \"skipLibCheck\": true,\n    \"types\": [\n      \"vite/client\"\n    ]\n  },\n  \"include\": [\n    \"src\"\n  ]\n}"
            }
          ]
        },
        {
          "title": "An indexed read with the extra option (does not compile)",
          "environment": "node",
          "language": "typescript",
          "code": "// Check with noUncheckedIndexedAccess: true (in addition to strict).\nconst counts: Record<string, number> = {};\nconsole.log(counts[\"missing\"].toFixed(0));",
          "walkthrough": [
            "Enable the separately named compiler option in the learning project.",
            "A string-keyed dictionary does not guarantee missing exists. Guard the result before using number methods."
          ],
          "output": "error TS2532: Object is possibly 'undefined'."
        },
        {
          "title": "An optional field with exact optional checking (does not compile)",
          "environment": "node",
          "language": "typescript",
          "code": "// Check with exactOptionalPropertyTypes: true (in addition to strict).\ntype Profile = { name?: string };\nconst profile: Profile = { name: undefined };",
          "walkthrough": [
            "An absent name is allowed, but the declared present value must be a string.",
            "With exactOptionalPropertyTypes enabled, explicitly assigning undefined requires adding it to the property value type."
          ],
          "output": "error TS2375: Type '{ name: undefined; }' is not assignable to type 'Profile' with 'exactOptionalPropertyTypes: true'. Consider adding 'undefined' to the types of the target's properties."
        }
      ],
      "keyPoints": [
        "Use tsconfig.json to share compiler settings and starting files.",
        "Strict is on by default since TypeScript 6 and enables a family of checks, not every extra option.",
        "NoUncheckedIndexedAccess must be enabled separately.",
        "Match module settings and libraries to the environment; types lists the global @types packages.",
        "Paths does not rewrite runtime imports, and baseUrl is deprecated.",
        "Type checks add no runtime validation; emission settings can affect generated code."
      ],
      "commonMistakes": [
        "Assuming strict automatically enables noUncheckedIndexedAccess or exactOptionalPropertyTypes.",
        "Expecting lib to install browser APIs or newer JavaScript features.",
        "Using exclude as a guarantee that imported files cannot be checked.",
        "Passing source filenames with a config present triggers TS5112 on TypeScript 6+; use -p for project checking, or --ignoreConfig deliberately."
      ],
      "links": [
        {
          "title": "TSConfig Reference",
          "url": "https://www.typescriptlang.org/tsconfig/",
          "kind": "article",
          "language": "English",
          "why": "Explains each compiler option with its defaults and focused examples."
        }
      ],
      "syntax": [
        {
          "title": "A Node ESM project that emits JavaScript",
          "language": "json",
          "code": "{\n  \"compilerOptions\": {\n    \"target\": \"ES2022\",\n    \"module\": \"NodeNext\",\n    \"moduleResolution\": \"NodeNext\",\n    \"strict\": true,\n    \"types\": [\n      \"node\"\n    ],\n    \"rootDir\": \"src\",\n    \"outDir\": \"dist\"\n  },\n  \"include\": [\n    \"src\"\n  ]\n}",
          "parts": [
            {
              "part": "target / module / moduleResolution",
              "meaning": "Emit suitable JavaScript and match Node's module rules."
            },
            {
              "part": "strict / types: [\"node\"]",
              "meaning": "Choose strict checking explicitly and load Node declarations."
            },
            {
              "part": "rootDir / outDir / include",
              "meaning": "Preserve source/output structure and choose the starting source folder."
            }
          ]
        },
        {
          "title": "A Vite React project that checks without emitting",
          "language": "json",
          "code": "{\n  \"compilerOptions\": {\n    \"target\": \"ES2022\",\n    \"lib\": [\n      \"ES2022\",\n      \"DOM\",\n      \"DOM.Iterable\"\n    ],\n    \"module\": \"ESNext\",\n    \"moduleResolution\": \"bundler\",\n    \"jsx\": \"react-jsx\",\n    \"strict\": true,\n    \"noEmit\": true,\n    \"skipLibCheck\": true,\n    \"types\": [\n      \"vite/client\"\n    ]\n  },\n  \"include\": [\n    \"src\"\n  ]\n}",
          "parts": [
            {
              "part": "lib / jsx",
              "meaning": "Load browser declarations and the automatic React JSX transform types."
            },
            {
              "part": "moduleResolution: \"bundler\"",
              "meaning": "Match a bundler-based project rather than Node's file resolution rules."
            },
            {
              "part": "noEmit",
              "meaning": "TypeScript checks; Vite handles the browser build."
            },
            {
              "part": "types: [\"vite/client\"]",
              "meaning": "Include the Vite browser declarations; these do not expose server secrets."
            }
          ]
        },
        {
          "title": "Optional checks beyond strict",
          "language": "json",
          "code": "{\n  \"compilerOptions\": {\n    \"strict\": true,\n    \"noUncheckedIndexedAccess\": true,\n    \"exactOptionalPropertyTypes\": true\n  }\n}",
          "parts": [
            {
              "part": "noUncheckedIndexedAccess",
              "meaning": "Includes undefined in potentially missing indexed reads."
            },
            {
              "part": "exactOptionalPropertyTypes",
              "meaning": "Distinguishes an omitted optional field from explicitly assigning undefined when undefined is not in its declared value type."
            },
            {
              "part": "Add to your chosen environment config",
              "meaning": "These options supplement the Node/browser settings above; this small reference is not a separate deployment setup."
            }
          ]
        }
      ]
    },
    {
      "topicId": "ts-react-props-events-hooks",
      "summary": "React types describe component inputs, events, and values kept by hooks. They catch mismatched props and unsafe state reads before execution.",
      "syntax": [
        {
          "title": "Props, children, and callbacks",
          "language": "tsx",
          "code": "import type { ReactNode } from \"react\";\ntype PanelProps = {\n  title?: string;\n  children: ReactNode;\n  onChoose: (id: number) => void;\n};\nfunction Panel({ title = \"Details\", children }: PanelProps) {\n  return <section><h2>{title}</h2>{children}</section>;\n}\n// A wrapper can reuse native button props:\ntype ButtonProps = import(\"react\").ComponentPropsWithoutRef<\"button\">;",
          "parts": [
            {
              "part": "title?: string",
              "meaning": "Allows callers to omit the title."
            },
            {
              "part": "ReactNode",
              "meaning": "Accepts content React can render, including elements, text, and empty content."
            },
            {
              "part": "(id: number) => void",
              "meaning": "Describes a callback that receives a numeric identifier."
            },
            {
              "part": "title = \"Details\"",
              "meaning": "Uses a default when title is missing or undefined."
            },
            {
              "part": "ComponentPropsWithoutRef<\"button\">",
              "meaning": "Reuses native button attributes, event handlers and children while excluding ref."
            }
          ]
        },
        {
          "title": "Nullable state and an input ref",
          "language": "tsx",
          "code": "import { useRef, useState } from \"react\";\ntype User = { name: string };\nfunction Editor() {\n  const [user, setUser] = useState<User | null>(null);\n  const input = useRef<HTMLInputElement>(null);\n  return <input ref={input} />;\n}",
          "parts": [
            {
              "part": "useState<User | null>(null)",
              "meaning": "Allows a User after loading and null before one exists."
            },
            {
              "part": "useRef<HTMLInputElement>(null)",
              "meaning": "Describes a ref whose current value can be an input element or null."
            }
          ]
        },
        {
          "title": "A separately named input handler",
          "language": "tsx",
          "code": "import type { ChangeEvent } from \"react\";\nfunction handleChange(event: ChangeEvent<HTMLInputElement>): void {\n  console.log(event.currentTarget.value);\n}",
          "parts": [
            {
              "part": "ChangeEvent<HTMLInputElement>",
              "meaning": "Describes a React change event handled by an input element."
            },
            {
              "part": "event.currentTarget.value",
              "meaning": "Reads the value from the input whose handler is running."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Describe what callers provide",
          "points": [
            "Think of a component as a form with labeled boxes. A props type tells callers which boxes need values and which boxes they may leave empty.",
            "Use a type alias or an interface to describe props. Put the type on the function parameter so JSX callers receive checks for missing or mismatched inputs.",
            "An optional prop can be omitted by callers, so its value may be undefined. A destructuring default supplies a usable value when it is missing.",
            "Defaults also apply when a caller explicitly passes undefined, but do not replace null. Choose the declared prop type to match the values you actually support."
          ]
        },
        {
          "heading": "Children and callback props",
          "points": [
            "ReactNode is the type for content React can render, including elements, strings, numbers, and empty values. Use it when children should accept ordinary renderable content.",
            "Children is a normal prop that needs an explicit declaration when accepted. Write children?: ReactNode if callers are allowed to leave the content out entirely.",
            "A callback prop lets a child notify its caller through a function. The form onChoose: (id: number) => void requires a function accepting a numeric identifier.",
            "Void means the child should ignore the callback result here. Like labeled form boxes, callback parameters tell callers which kind of information the component will send."
          ]
        },
        {
          "heading": "Match events to their elements",
          "points": [
            "A React event type describes the event object passed to a handler. Its element parameter identifies which kind of element runs that handler during interaction.",
            "Use React.ChangeEvent<HTMLInputElement> for an input change and React.MouseEvent<HTMLButtonElement> for a button click. These types describe React events, rather than native browser event classes.",
            "Use React.FormEvent<HTMLFormElement> for a form submission. CurrentTarget is the element whose handler runs; target can identify a nested element that started the event.",
            "Inline handlers usually get their event type from the JSX prop automatically. Separately named handlers often need an annotation because their declarations lack that nearby context."
          ]
        },
        {
          "heading": "Give state the full set of values",
          "points": [
            "UseState usually gets enough information from an initial string or number. An initial null alone does not describe the user object you might load later.",
            "Write useState<User | null>(null) to allow both stages explicitly. The returned setter then accepts a User, null, or a function producing one of those values.",
            "Check user before reading user.name because the initial render still receives null. Types describe the possible stages; they do not load or manufacture a user object.",
            "For an initially empty list, provide the intended element type when context cannot supply it. This prevents an unhelpfully restrictive inferred type from blocking later updates."
          ]
        },
        {
          "heading": "Refs and native element props",
          "points": [
            "A ref keeps a reference whose current property can point to an element. Use useRef<HTMLInputElement>(null) when an input will receive that reference after mounting.",
            "Current can be null before mounting and after the element disappears. Use input.current?.focus() in a handler so focusing works only when the input actually exists.",
            "ComponentPropsWithoutRef<\"button\"> extracts the props accepted by a native button while excluding ref. Use it when a wrapper should accept ordinary button attributes and handlers.",
            "A .tsx file allows JSX beside TypeScript annotations. Import hook functions normally and import type names with import type when they are needed only for checking."
          ]
        },
        {
          "heading": "Keep the component contract honest",
          "points": [
            "Do not use React.FC out of habit; an ordinary function with typed props is enough. It also keeps accepted children visible in the props declaration.",
            "A handler typed for an input cannot stand in for every form or button handler. Match its event and element to the JSX attribute where it is attached.",
            "The final example fixes a common null-state bug with a conditional read. It shows a waiting message until a button supplies the typed user object.",
            "Avoid an assertion or non-null assertion merely to remove the warning. Keep the initial missing value visible in the type and handle that stage in the screen."
          ]
        }
      ],
      "terms": [
        {
          "term": "ReactNode",
          "meaning": "ReactNode describes content React can render, including text, elements, and empty content."
        },
        {
          "term": "callback prop",
          "meaning": "A callback prop is a function a component receives to report an action or result."
        },
        {
          "term": "React event type",
          "meaning": "A React event type describes the event object received by a React handler."
        },
        {
          "term": "currentTarget",
          "meaning": "CurrentTarget is the element whose event handler is currently running."
        },
        {
          "term": "ref",
          "meaning": "A ref keeps a current value that can refer to a mounted element without causing rendering by itself."
        },
        {
          "term": "ComponentPropsWithoutRef",
          "meaning": "ComponentPropsWithoutRef extracts a component or element props type while leaving out ref."
        }
      ],
      "examples": [
        {
          "title": "Optional props with children",
          "language": "tsx",
          "environment": "browser",
          "code": "import type { ReactNode } from \"react\";\ntype GreetingProps = { name?: string; children: ReactNode };\nfunction Greeting({ name = \"guest\", children }: GreetingProps) {\n  return <p>Hello, {name}! {children}</p>;\n}\nexport default function App() {\n  return <Greeting>Welcome.</Greeting>;\n}",
          "walkthrough": [
            "Step 1: Only the children type is imported, so this import disappears during conversion.",
            "Step 2: The name may be omitted, while children accepts renderable content.",
            "Step 3: The default gives an omitted name a usable value inside the component.",
            "Step 4: The component renders the defaulted name and the typed children.",
            "Step 5: The top-level component provides the small example.",
            "Step 6: Omitting name selects the default, and the child text satisfies ReactNode.",
            "Step 7: The screen shows the exact text \"Hello, guest! Welcome.\"."
          ],
          "output": "The screen shows \"Hello, guest! Welcome.\"."
        },
        {
          "title": "Type one nullable state value",
          "environment": "browser",
          "language": "tsx",
          "code": "import { useState } from \"react\";\ntype User = { name: string };\nexport default function App() {\n  const [user, setUser] = useState<User | null>(null);\n  return <><p>{user === null ? \"No user\" : user.name}</p><button onClick={() => setUser({ name: \"Reader\" })}>Load</button></>;\n}",
          "walkthrough": [
            "A null initializer alone would not describe the future User value.",
            "The explicit union permits both stages. The branch handles the actual null stage before reading name."
          ],
          "output": "No user becomes Reader after Load."
        },
        {
          "title": "A named handler knows its element type",
          "environment": "browser",
          "language": "tsx",
          "code": "import { useState } from \"react\";\nimport type { ChangeEvent } from \"react\";\nexport default function App() {\n  const [name, setName] = useState(\"\");\n  function change(event: ChangeEvent<HTMLInputElement>): void {\n    setName(event.currentTarget.value);\n  }\n  return <><label>Name <input value={name} onChange={change} /></label><p>Preview: {name || \"Guest\"}</p></>;\n}",
          "walkthrough": [
            "ChangeEvent is imported only as a type; useState is a runtime import.",
            "HTMLInputElement identifies the currentTarget element and its string value. An inline JSX handler could infer this type instead."
          ],
          "output": "Typing Reader shows Preview: Reader."
        },
        {
          "title": "Typed form events, nullable state, and a ref",
          "language": "tsx",
          "environment": "browser",
          "code": "import { useRef, useState } from \"react\";\nimport type { ChangeEvent, FormEvent, MouseEvent } from \"react\";\ntype User = { name: string };\ntype SaveButtonProps = { onSave: (id: number) => void };\nfunction SaveButton({ onSave }: SaveButtonProps) {\n  return <button type=\"button\" onClick={() => onSave(1)}>Use guest</button>;\n}\nexport default function App() {\n  const [draft, setDraft] = useState(\"\");\n  const [user, setUser] = useState<User | null>(null);\n  const input = useRef<HTMLInputElement>(null);\n  const change = (event: ChangeEvent<HTMLInputElement>) => setDraft(event.currentTarget.value);\n  const focus = (event: MouseEvent<HTMLButtonElement>) => { event.preventDefault(); input.current?.focus(); };\n  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setUser({ name: draft }); };\n  return <form onSubmit={submit}>\n    <input aria-label=\"Name\" ref={input} value={draft} onChange={change} />\n    <p>{user ? user.name : \"No user\"}</p>\n    <button type=\"submit\">Save</button><button type=\"button\" onClick={focus}>Focus</button>\n    <SaveButton onSave={id => setUser({ name: `Guest ${id}` })} />\n  </form>;\n}",
          "walkthrough": [
            "Step 1: The component needs state and a reference to its input.",
            "Step 2: The three handler annotations use React event types without runtime imports.",
            "Step 3: User describes the object available after saving.",
            "Step 4: The callback contract requires a numeric identifier.",
            "Step 5: The child receives the typed callback through its props.",
            "Step 6: The inline click handler sends the numeric identifier expected by the callback.",
            "Step 7: The component combines the typed form and child callback.",
            "Step 8: The initial string supplies the draft type without an explicit type argument.",
            "Step 9: The explicit type allows both the initial missing user and a saved user.",
            "Step 10: The ref allows an input element after mounting and null before mounting.",
            "Step 11: The change handler reads a value from its typed input element.",
            "Step 12: The button handler safely focuses the input only when its ref is present.",
            "Step 13: The form handler prevents navigation and stores a User object.",
            "Step 14: The form accepts a handler typed for a form submission.",
            "Step 15: The input connects its ref, string state, and matching change handler.",
            "Step 16: The conditional prevents reading name while user is null.",
            "Step 17: The two buttons use the form submit handler and the typed focus handler.",
            "Step 18: The callback parameter gets its number type from SaveButtonProps.",
            "Step 19: The closing tag completes the form containing the typed controls.",
            "Step 20: Initially the user text is \"No user\"; after saving \"Sam\" it is \"Sam\", then \"Use guest\" changes it to \"Guest 1\"."
          ],
          "output": "Initially, the input is empty and the screen shows \"No user\", \"Save\", \"Focus\", and \"Use guest\". Clicking \"Focus\" focuses the input. Typing \"Sam\" and clicking \"Save\" changes \"No user\" to \"Sam\". Clicking \"Use guest\" changes it to \"Guest 1\"."
        },
        {
          "title": "Fix reading null user state",
          "language": "tsx",
          "environment": "browser",
          "code": "import { useState } from \"react\";\ntype User = { name: string };\nexport default function App() {\n  const [user, setUser] = useState<User | null>(null);\n  // Bug: reading user.name directly here would fail strict null checking.\n  const label = user === null ? \"Waiting\" : user.name;\n  return <button onClick={() => setUser({ name: \"Reader\" })}>{label}</button>;\n}",
          "walkthrough": [
            "Step 1: The component starts with a user that has not been supplied yet.",
            "Step 2: The loaded value must provide a name.",
            "Step 3: The component demonstrates the missing-user stage and its fix.",
            "Step 4: The type preserves null as a real possibility during the first render.",
            "Step 5: The comment identifies the unsafe read without making the runnable example fail compilation.",
            "Step 6: The fix handles null before reading the name from a User.",
            "Step 7: Clicking supplies a checked User and lets the label use its name.",
            "Step 8: The button shows \"Waiting\" initially and \"Reader\" after one click."
          ],
          "output": "The button initially shows \"Waiting\". After one click, it shows \"Reader\"."
        },
        {
          "title": "Reuse native button props without copying their types",
          "environment": "browser",
          "language": "tsx",
          "code": "import { useState } from \"react\";\nimport type { ComponentPropsWithoutRef } from \"react\";\nfunction ActionButton(props: ComponentPropsWithoutRef<\"button\">) {\n  return <button {...props} />;\n}\nexport default function App() {\n  const [count, setCount] = useState(0);\n  return <ActionButton type=\"button\" onClick={() => setCount(c => c + 1)}>Count: {count}</ActionButton>;\n}",
          "walkthrough": [
            "The extracted type includes native button attributes, children and matching event types, but not ref.",
            "Spreading props forwards those values, including the caller's text and onClick handler.",
            "Use the corresponding with-ref contract if this wrapper is intentionally meant to accept and forward a ref."
          ],
          "output": "Count: 0 becomes Count: 1 after a click."
        }
      ],
      "keyPoints": [
        "Use ordinary functions with typed props; React.FC is optional.",
        "Declare children explicitly with ReactNode when they are supported.",
        "Match named event handlers to both event kind and element.",
        "Inline handlers usually infer their event type from JSX.",
        "Provide useState<User | null>(null) when null does not show the future value type.",
        "Refs and nullable state need checks before accessing missing values."
      ],
      "commonMistakes": [
        "Expecting useState(null) alone to allow a user object later.",
        "Using a native browser event type where a React event type is expected.",
        "Typing a form handler as an input change handler.",
        "Using a non-null assertion to hide a state that really starts as null."
      ],
      "links": [
        {
          "kind": "article",
          "language": "English",
          "title": "Using TypeScript (React)",
          "url": "https://react.dev/learn/typescript",
          "why": "Shows typed props, state, events, refs and context in React with TypeScript."
        }
      ]
    },
    {
      "topicId": "ts-react-context-reducer",
      "summary": "Typed context shares a known value shape, while typed reducers describe allowed state changes. Custom hooks can hide repeated checks and keep useful return types.",
      "syntax": [
        {
          "title": "Context with a checked reader hook",
          "language": "tsx",
          "code": "import { createContext, useContext } from \"react\";\ntype Theme = { color: string };\nconst ThemeContext = createContext<Theme | undefined>(undefined);\nfunction useTheme(): Theme {\n  const theme = useContext(ThemeContext);\n  if (theme === undefined) throw new Error(\"Theme provider missing\");\n  return theme;\n}",
          "parts": [
            {
              "part": "createContext<Theme | undefined>(undefined)",
              "meaning": "Allows a Theme from a provider or undefined when none exists."
            },
            {
              "part": "function useTheme(): Theme",
              "meaning": "Promises consumers a Theme after the missing-provider check succeeds."
            },
            {
              "part": "throw new Error(\"Theme provider missing\")",
              "meaning": "Stops rendering when required context has no provider."
            }
          ]
        },
        {
          "title": "State, actions, and dispatch",
          "language": "tsx",
          "code": "import type { Dispatch } from \"react\";\ntype State = { count: number };\ntype Action = { type: \"add\"; amount: number } | { type: \"reset\" };\ntype Store = { state: State; dispatch: Dispatch<Action> };\nfunction reducer(state: State, action: Action): State {\n  switch (action.type) {\n    case \"add\": return { count: state.count + action.amount };\n    case \"reset\": return { count: 0 };\n    default: { const remaining: never = action; throw new Error(String(remaining)); }\n  }\n}",
          "parts": [
            {
              "part": "Action",
              "meaning": "Lists the supported action shapes using a different type label for each case."
            },
            {
              "part": "Dispatch<Action>",
              "meaning": "Accepts only an action matching the declared Action type."
            },
            {
              "part": "action.type === \"add\"",
              "meaning": "Selects the action case where amount is available."
            }
          ]
        },
        {
          "title": "A generic stored-value Hook needs a runtime reader",
          "language": "typescript",
          "code": "import { useEffect, useState } from \"react\";\nfunction useStoredValue<T>(key: string, initial: T, read: (input: unknown) => T) {\n  const [value, setValue] = useState<T>(() => {\n    try {\n      const saved = localStorage.getItem(key);\n      return saved === null ? initial : read(JSON.parse(saved) as unknown);\n    } catch { return initial; }\n  });\n  useEffect(() => {\n    try {\n      const text = JSON.stringify(value);\n      if (text !== undefined) localStorage.setItem(key, text);\n    } catch {}\n  }, [key, value]);\n  return [value, setValue] as const;\n}",
          "parts": [
            {
              "part": "<T> / read: (input: unknown) => T",
              "meaning": "T connects values; the supplied reader actually validates parsed JSON or throws."
            },
            {
              "part": "useState<T> initializer",
              "meaning": "Reads one browser storage key on initialization, using the initial fallback on failure."
            },
            {
              "part": "useEffect / [key, value]",
              "meaning": "Attempts to persist committed changes. This teaching Hook requires a fixed key during its lifetime."
            },
            {
              "part": "as const",
              "meaning": "Keeps the value and setter as distinct readonly tuple positions."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Share one clear contract",
          "points": [
            "Think of context as a shared noticeboard. Its type describes the information readers expect, while its provider supplies the actual information for nearby components.",
            "CreateContext needs a default value, used when no matching provider exists above the reader. Use createContext<Store | undefined>(undefined) when no honest default exists.",
            "The provider value must fit Store, including required functions and fields. A typed value object makes mistakes visible before a consumer tries to read it.",
            "A custom hook can read context and throw when the value is undefined. Its checked return type lets consumers use Store without repeating that guard or pretending missing data already exists."
          ]
        },
        {
          "heading": "Describe every state change",
          "points": [
            "A reducer takes the current state and an action, then returns the next state. Give its parameters explicit types and declare its return as State.",
            "A discriminated action union gives each action a distinct literal type field. Checking that field selects the case and exposes only its matching payload fields.",
            "Dispatch is the function that sends an action to a reducer. Dispatch<Action> accepts only declared action shapes, so missing amounts and unknown labels are rejected.",
            "UseReducer derives state and dispatch types from the typed reducer. Return a State on every possible path so added action cases cannot silently produce undefined."
          ]
        },
        {
          "heading": "Keep hook return values useful",
          "points": [
            "A custom hook can declare an object return type with named fields. A tuple return type instead describes the exact meaning of each numbered position.",
            "Returning [value, save] as const keeps those positions distinct and readonly. It avoids an ordinary array type that mixes values and functions at either position.",
            "Call the reader hook under its provider; a provider returned by that same component is below it. The noticeboard must already be above its reader."
          ]
        },
        {
          "heading": "Reuse a hook across value types",
          "points": [
            "A generic useStoredValue<T> connects initial state, its setter and a runtime reader. Its type parameter cannot inspect JSON; the reader must check the actual parsed value.",
            "This browser-only teaching Hook uses a fixed key and an initial fallback. It tolerates unavailable storage; it does not synchronize tabs or implement server rendering, migration or guaranteed persistence.",
            "Only store JSON-compatible values with this example. A real product should surface persistence failures when the user needs to know that a value was not saved."
          ]
        }
      ],
      "terms": [
        {
          "term": "context default",
          "meaning": "A context default is the fallback value read when no matching provider exists above the consumer."
        },
        {
          "term": "provider value",
          "meaning": "A provider value is the actual typed information shared with descendant consumers."
        },
        {
          "term": "reducer",
          "meaning": "A reducer calculates the next state from the current state and a requested action."
        },
        {
          "term": "action",
          "meaning": "An action is a typed description of a requested state change."
        },
        {
          "term": "dispatch",
          "meaning": "Dispatch sends an action to the reducer using the allowed action type."
        },
        {
          "term": "custom hook return contract",
          "meaning": "A custom hook return contract describes the exact values and functions its callers receive."
        }
      ],
      "examples": [
        {
          "title": "A custom hook returns a stable pair of types",
          "language": "tsx",
          "environment": "browser",
          "code": "import { useState } from \"react\";\nfunction useCounter(): readonly [number, () => void] {\n  const [count, setCount] = useState(0);\n  return [count, () => setCount(value => value + 1)] as const;\n}\nexport default function App() {\n  const [count, add] = useCounter();\n  return <button onClick={add}>Count: {count}</button>;\n}",
          "walkthrough": [
            "Step 1: The custom hook keeps a number as state.",
            "Step 2: The explicit tuple return contract distinguishes the number from the increment function.",
            "Step 3: The initial number supplies the state type.",
            "Step 4: The readonly tuple preserves the meaning of both returned positions.",
            "Step 5: The component consumes the hook through its declared return contract.",
            "Step 6: The first value is a number and the second is a callable function.",
            "Step 7: Clicking calls the typed increment function and displays the next state.",
            "Step 8: The button shows \"Count: 0\" initially and \"Count: 1\" after one click."
          ],
          "output": "The button initially shows \"Count: 0\". After one click, it shows \"Count: 1\"."
        },
        {
          "title": "Share a typed reducer through guarded context",
          "language": "tsx",
          "environment": "browser",
          "code": "import { createContext, useContext, useReducer } from \"react\";\nimport type { Dispatch } from \"react\";\ntype State = { count: number };\ntype Action = { type: \"add\"; amount: number } | { type: \"reset\" };\ntype Store = { state: State; dispatch: Dispatch<Action> };\nconst StoreContext = createContext<Store | undefined>(undefined);\nfunction reducer(state: State, action: Action): State {\n  switch (action.type) {\n    case \"add\": return { count: state.count + action.amount };\n    case \"reset\": return { count: 0 };\n    default: { const remaining: never = action; throw new Error(String(remaining)); }\n  }\n}\nfunction useStore(): Store {\n  const store = useContext(StoreContext);\n  if (store === undefined) throw new Error(\"Store provider missing\");\n  return store;\n}\nfunction Counter() {\n  const { state, dispatch } = useStore();\n  return <><p>Count: {state.count}</p><button onClick={() => dispatch({ type: \"add\", amount: 2 })}>Add 2</button><button onClick={() => dispatch({ type: \"reset\" })}>Reset</button></>;\n}\nexport default function App() {\n  const [state, dispatch] = useReducer(reducer, { count: 0 });\n  return <StoreContext.Provider value={{ state, dispatch }}><Counter /></StoreContext.Provider>;\n}",
          "walkthrough": [
            "Step 1: The example combines shared context with reducer-managed state.",
            "Step 2: Dispatch is needed only to describe the context value type.",
            "Step 3: Every reducer result must keep a numeric count.",
            "Step 4: Only add carries an amount, while reset needs no payload.",
            "Step 5: The shared value includes both the checked state and checked action sender.",
            "Step 6: The missing-provider case stays explicit instead of pretending a store already exists.",
            "Step 7: The reducer must accept every Action and return a State.",
            "Step 8: The action label selects the case that has a numeric amount.",
            "Step 9: Reset is handled explicitly; the never default exposes future unhandled actions instead of silently resetting them.",
            "Step 10: The custom reader promises consumers a present Store.",
            "Step 11: Reading context can still return undefined before the guard.",
            "Step 12: A missing provider fails clearly rather than spreading undefined through consumers.",
            "Step 13: The guard makes this return fit the promised Store type.",
            "Step 14: The descendant component reads context beneath its provider.",
            "Step 15: The reader supplies state and a Dispatch<Action> without another undefined check.",
            "Step 16: Each button sends exactly one allowed action shape.",
            "Step 17: The parent owns reducer state and provides it to the consumer.",
            "Step 18: The typed reducer supplies the state and dispatch types automatically.",
            "Step 19: The provider checks its value against Store and places it above Counter.",
            "Step 20: The count text changes from \"Count: 0\" to \"Count: 2\" after \"Add 2\", then returns to \"Count: 0\" after \"Reset\"."
          ],
          "output": "Initially, the screen shows \"Count: 0\", \"Add 2\", and \"Reset\". Clicking \"Add 2\" changes the count text to \"Count: 2\". Clicking \"Reset\" changes it back to \"Count: 0\"."
        },
        {
          "title": "Validate stored data before treating it as T",
          "environment": "browser",
          "language": "tsx",
          "code": "import { useEffect, useState } from \"react\";\nfunction useStoredValue<T>(key: string, initial: T, read: (input: unknown) => T) {\n  const [value, setValue] = useState<T>(() => {\n    try {\n      const saved = localStorage.getItem(key);\n      return saved === null ? initial : read(JSON.parse(saved) as unknown);\n    } catch { return initial; }\n  });\n  useEffect(() => {\n    try {\n      const text = JSON.stringify(value);\n      if (text !== undefined) localStorage.setItem(key, text);\n    } catch {}\n  }, [key, value]);\n  return [value, setValue] as const;\n}\nfunction readChoice(input: unknown): string {\n  if (typeof input !== \"string\") throw new Error(\"Expected a string choice\");\n  return input;\n}\nexport default function App() {\n  const [choice, setChoice] = useStoredValue(\"ts-snack\", \"Pear\", readChoice);\n  return <><p>Choice: {choice}</p><button onClick={() => setChoice(\"Plum\")}>Choose Plum</button></>;\n}",
          "walkthrough": [
            "readChoice checks the runtime value, including rejecting valid JSON objects of the wrong shape.",
            "Choose Plum updates typed state and attempts to persist it. Reload restores the string on the same origin when storage works.",
            "Missing, malformed, wrong-type or blocked storage falls back to Pear. A generic annotation alone would not provide this protection.",
            "The key is fixed for this mounted Hook; changing keys needs a deliberate reset/migration design."
          ],
          "output": "Initially Choice: Pear. Choose Plum gives Choice: Plum and survives reload when storage works. Invalid stored values use Pear."
        }
      ],
      "keyPoints": [
        "Use an undefined context default when a real value requires a provider.",
        "A guarded reader hook can return a non-optional context value.",
        "Type reducer state, actions, and the return value.",
        "Discriminated action cases connect labels to their allowed payloads.",
        "Dispatch<Action> accepts only the declared action shapes.",
        "Keep tuple positions distinct, and validate external data even inside generic hooks."
      ],
      "commonMistakes": [
        "Using an assertion to pretend an undefined context default is a complete store.",
        "Reading context above the provider that is meant to supply it.",
        "Returning an ordinary mixed array when callers need a typed tuple.",
        "Assuming a generic storage hook validates parsed JSON automatically."
      ],
      "links": [
        {
          "title": "Using TypeScript",
          "url": "https://react.dev/learn/typescript",
          "kind": "article",
          "language": "English",
          "why": "Shows typed reducers and context with readable component examples."
        }
      ]
    },
    {
      "topicId": "ts-async-fetch",
      "summary": "Promise types describe values that arrive later. Typed async functions help you handle those values, but outside data still needs real checks.",
      "syntax": [
        {
          "title": "Return and unwrap a promise",
          "language": "typescript",
          "code": "function loadCount(): Promise<number> {\n  return Promise.resolve(3);\n}\nasync function readCount(): Promise<number> {\n  const count = await loadCount();\n  return count;\n}\ntype Count = Awaited<ReturnType<typeof loadCount>>;",
          "parts": [
            {
              "part": "Promise<number>",
              "meaning": "Describes a promise whose successful value is a number."
            },
            {
              "part": "await loadCount()",
              "meaning": "Waits for the promise and gives its successful number value."
            },
            {
              "part": "Awaited<ReturnType<typeof loadCount>>",
              "meaning": "Finds the successful value type from the function's return type."
            }
          ]
        },
        {
          "title": "Fetch with a supplied data check",
          "language": "typescript",
          "code": "async function fetchJson<T>(url: string, check: (data: unknown) => T): Promise<T> {\n  const response = await fetch(url);\n  if (!response.ok) throw new Error(\"Request failed\");\n  const data: unknown = await response.json();\n  return check(data);\n}",
          "parts": [
            {
              "part": "check: (data: unknown) => T",
              "meaning": "Requires a function that checks incoming data and returns the chosen type or throws."
            },
            {
              "part": "response.ok",
              "meaning": "Reports whether the response status is in the successful range."
            },
            {
              "part": "const data: unknown",
              "meaning": "Keeps unchecked JSON from being used as trusted data."
            }
          ]
        },
        {
          "title": "Represent outcomes and combine different promises",
          "language": "typescript",
          "code": "type Result<T> =\n  | { ok: true; value: T }\n  | { ok: false; error: string };\nasync function loadPair(): Promise<[string, number]> {\n  return await Promise.all([Promise.resolve(\"Mira\"), Promise.resolve(3)]);\n}",
          "parts": [
            {
              "part": "Result<T>",
              "meaning": "Names a success value or failure message selected by the ok field."
            },
            {
              "part": "Promise<[string, number]>",
              "meaning": "Describes a promise for two ordered values with different types."
            },
            {
              "part": "Promise.all",
              "meaning": "Combines promises while preserving the positions of this inline pair."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A value that arrives later",
          "points": [
            "A promise represents work that may finish later. Think of a collection ticket: it describes what you expect to receive.",
            "Promise<T> records the successful value's type. Promise<number> promises a number, while failure can still happen before that number arrives.",
            "A regular function can return a promise directly. Its Promise<number> annotation checks the result without adding waiting behavior.",
            "An async function always returns a promise. Returning 3 inside an async function therefore gives callers Promise<number>, rather than a plain number."
          ]
        },
        {
          "heading": "Read the promised value",
          "points": [
            "The await expression waits inside an async function and gives the successful value. Awaiting Promise<User> gives a User for later statements.",
            "If that promise fails, await throws its failure value. Put the await inside try when the surrounding function must handle that failure.",
            "Awaited<T> finds the value type after promise layers are unwrapped. For example, Awaited<Promise<number>> is number; it performs no waiting itself.",
            "The first example's ticket promises a number after a timer. Await gives readCount that number before it prints."
          ]
        },
        {
          "heading": "Describe and check fetched data",
          "points": [
            "fetch returns Promise<Response>, describing the response rather than its JSON body. Check response.ok because unsuccessful response statuses do not automatically reject fetch.",
            "In the standard TypeScript browser declarations, response.json() returns Promise<any>. Store its awaited value as unknown so later code must check it.",
            "Describe what the server sends with a type such as User. That description disappears before execution and cannot check incoming fields.",
            "Check fields where outside data enters important code. Valid JSON can still contain a number where your User type expects a name."
          ]
        },
        {
          "heading": "Keep the helper honest",
          "points": [
            "A generic fetchJson<T> helper can reuse request steps. Giving it T only describes the expected result; it does not inspect the response.",
            "Pass a checking function that accepts unknown and returns T or throws. The helper then returns checked data without an unchecked assertion.",
            "A Result<T> type describes either success or failure as returned data. Testing its ok field lets callers read the matching value or error.",
            "Promise<T> does not declare a failure type. Catch failures explicitly when converting them into Result<T>, including failed body parsing or field checks."
          ]
        },
        {
          "heading": "Combine independent work",
          "points": [
            "Promise.all combines several promises into one promise. With an inline tuple of different types, each returned position keeps its own value type.",
            "The second example combines Result<User> and number. Its first position holds the user outcome; its second holds the count.",
            "Promise.all rejects when an input rejects; it does not cancel other work. A returned failure Result remains an ordinary successful promise value.",
            "The earlier fake Response isolates promise mechanics. The real HTTP example then requests an isolated local server and exercises successful, wrong-shape and unsuccessful-status responses."
          ]
        }
      ],
      "terms": [
        {
          "term": "promise",
          "meaning": "A value representing work that can later succeed with a value or fail."
        },
        {
          "term": "async function",
          "meaning": "A function that returns a promise and permits await inside its body."
        },
        {
          "term": "await",
          "meaning": "An expression that gives a promise's successful value or throws its failure value."
        },
        {
          "term": "Awaited<T>",
          "meaning": "A type helper that finds a value type after promise layers are unwrapped."
        },
        {
          "term": "Result<T>",
          "meaning": "A chosen type name for representing success and failure as separate object shapes."
        },
        {
          "term": "Promise.all",
          "meaning": "A function that combines promises, returning their successful values in input order or rejecting when an input rejects."
        }
      ],
      "examples": [
        {
          "title": "Wait for a typed count",
          "language": "typescript",
          "environment": "node",
          "code": "function loadCount(): Promise<number> {\n  return new Promise<number>(resolve => setTimeout(() => resolve(3), 5));\n}\nasync function readCount(): Promise<number> {\n  const count = await loadCount();\n  return count + 1;\n}\nreadCount().then(count => console.log(count));",
          "walkthrough": [
            "Step 1: Declare loadCount with a promise return type whose successful value must be a number.",
            "Step 2: Create that promise and complete it with 3 after a five millisecond timer.",
            "Step 3: Declare readCount as async, so its result must also be a promise.",
            "Step 4: Await loadCount to get a number instead of keeping its promise.",
            "Step 5: Return one more than that number; async wraps the result in a promise.",
            "Step 6: Receive the successful value through then and print it.",
            "Step 7: The output is 4."
          ],
          "output": "4"
        },
        {
          "title": "Check a fake JSON response and combine outcomes",
          "language": "typescript",
          "environment": "node",
          "code": "type User = { name: string };\ntype Result<T> = { ok: true; value: T } | { ok: false; error: string };\nfunction fakeFetch(): Promise<Response> {\n  return new Promise(resolve => setTimeout(() => resolve(new Response('{\"name\":\"Mira\"}')), 5));\n}\nfunction readUser(data: unknown): User {\n  if (typeof data !== \"object\" || data === null || !(\"name\" in data) || typeof data.name !== \"string\") {\n    throw new Error(\"Invalid user\");\n  }\n  return { name: data.name };\n}\nasync function fetchJson<T>(check: (data: unknown) => T): Promise<Result<T>> {\n  try {\n    const response = await fakeFetch();\n    if (!response.ok) throw new Error(\"Request failed\");\n    const data: unknown = await response.json();\n    return { ok: true, value: check(data) };\n  } catch (error) {\n    return { ok: false, error: error instanceof Error ? error.message : \"Unknown failure\" };\n  }\n}\nPromise.all([fetchJson<User>(readUser), Promise.resolve(3)]).then(([result, count]) => {\n  console.log(result.ok ? `${result.value.name}: ${count}` : result.error);\n});",
          "walkthrough": [
            "Step 1: Describe the name field expected in a successful user response.",
            "Step 2: Describe success and failure as separate returned outcomes.",
            "Step 3: Declare a fake request that promises a Response object.",
            "Step 4: Complete the fake request after five milliseconds with fixed JSON and the default successful status.",
            "Step 5: Declare a checker that accepts unknown data and returns a checked User.",
            "Step 6: Check the object, null case, name field, and field type before trusting the input.",
            "Step 7: Throw if any required check fails.",
            "Step 8: Build a User from the name that passed the checks.",
            "Step 9: Declare a generic helper whose checker determines the successful data type.",
            "Step 10: Start handling failures from the request, JSON parsing, and checker together.",
            "Step 11: Await the fake request to receive its Response.",
            "Step 12: Reject an unsuccessful response status explicitly.",
            "Step 13: Await the JSON body and keep its unchecked data as unknown.",
            "Step 14: Run the checker and return its result inside the success shape.",
            "Step 15: Catch any thrown value from the preceding request and checking steps.",
            "Step 16: Return a failure message, reading message only from an Error instance.",
            "Step 17: Combine Result<User> and number promises, preserving their different types in the two returned positions.",
            "Step 18: Print the checked name and count on success, or the failure message otherwise.",
            "Step 19: The output is Mira: 3."
          ],
          "output": "Mira: 3"
        },
        {
          "title": "Validate real HTTP results, not just a type argument",
          "environment": "node",
          "language": "typescript",
          "code": "import { createServer } from \"node:http\";\nimport { once } from \"node:events\";\ntype User = { name: string };\nfunction readUser(data: unknown): User {\n  if (typeof data !== \"object\" || data === null || !(\"name\" in data) || typeof data.name !== \"string\") throw new Error(\"Invalid user\");\n  return { name: data.name };\n}\nasync function fetchJson<T>(url: string, read: (data: unknown) => T): Promise<T> {\n  const response = await fetch(url, { headers: { Connection: \"close\" } });\n  if (!response.ok) throw new Error(`HTTP ${response.status}`);\n  const data: unknown = await response.json();\n  return read(data);\n}\nasync function main(): Promise<void> {\n  const server = createServer((request, response) => {\n    response.setHeader(\"Content-Type\", \"application/json\");\n    if (request.url === \"/unavailable\") { response.writeHead(503); response.end(\"{}\"); }\n    else response.end(request.url === \"/invalid\" ? '{\"name\":42}' : '{\"name\":\"Mira\"}');\n  });\n  server.listen(0, \"127.0.0.1\");\n  await once(server, \"listening\");\n  try {\n    const address = server.address();\n    if (address === null || typeof address === \"string\") throw new Error(\"Missing local address\");\n    const base = `http://127.0.0.1:${address.port}`;\n    console.log((await fetchJson(base + \"/user\", readUser)).name);\n    for (const path of [\"/invalid\", \"/unavailable\"]) {\n      try { await fetchJson(base + path, readUser); }\n      catch (error) { console.log(error instanceof Error ? error.message : \"Unknown failure\"); }\n    }\n  } finally {\n    await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()));\n  }\n}\nmain().catch(error => { console.error(error); process.exitCode = 1; });",
          "walkthrough": [
            "Use Node 18+ with Node declarations and compile this module in a Node ESM learning project. It creates only a loopback HTTP fixture on an automatically chosen port and closes it in finally.",
            "fetchJson really makes an HTTP request. Its reader determines T and validates each parsed result; fetchJson<User> alone could not establish that shape.",
            "The valid response returns Mira. The wrong field type throws Invalid user. The 503 response throws HTTP 503 before body parsing.",
            "Request failures, malformed JSON and validation failures are different failure sources; a caller should handle them appropriately. This fixture needs no credentials or external service.",
            "The fixture closes each request connection to simplify repeatable local teardown; this is not a recommendation to disable pooling in production."
          ],
          "output": "Mira\nInvalid user\nHTTP 503"
        }
      ],
      "keyPoints": [
        "An async function returns Promise<T>, even when its body returns a plain T value.",
        "Await gives the successful value and throws on failure; Awaited describes the corresponding type.",
        "response.json() does not check your expected object shape.",
        "A generic helper needs a real data check before it can safely return T.",
        "Result describes returned outcomes; Promise does not declare a failure type.",
        "Promise.all keeps different position types for an inline tuple and rejects if any input rejects."
      ],
      "commonMistakes": [
        "Writing number as an async function's return type instead of Promise<number>.",
        "Assuming fetch rejects automatically for every unsuccessful response status.",
        "Using fetchJson<User> or an assertion as proof that the incoming JSON matches User.",
        "Treating a failure Result as though it automatically rejects Promise.all."
      ],
      "links": [
        {
          "title": "Everyday Types: Functions Which Return Promises",
          "url": "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#functions-which-return-promises",
          "kind": "article",
          "language": "English",
          "why": "Shows the Promise return annotation in a small async function."
        }
      ]
    },
    {
      "topicId": "ts-express-node",
      "summary": "Node and Express types check server code while you write it. Check real input separately because types disappear before execution.",
      "syntax": [
        {
          "title": "Request parts and middleware",
          "language": "typescript",
          "code": "import type { Request, Response, NextFunction } from \"express\";\ntype Params = { id: string };\ntype Body = { name: string };\ntype Query = { preview?: string };\ntype Reply = { name: string };\nfunction update(req: Request<Params, Reply, Body, Query>, res: Response<Reply>): void {\n  res.json({ name: req.body.name });\n}\nfunction pass(req: Request, res: Response, next: NextFunction): void { next(); }",
          "parts": [
            {
              "part": "Request<Params, Reply, Body, Query>",
              "meaning": "Supplies path parameters, response body, request body, and query types, in that order."
            },
            {
              "part": "Response<Reply>",
              "meaning": "Checks the response body sent through this response."
            },
            {
              "part": "NextFunction",
              "meaning": "Describes the function that continues middleware processing."
            }
          ]
        },
        {
          "title": "Keep an unvalidated body unknown",
          "language": "typescript",
          "code": "type Reply = { message: string } | { error: string };\nfunction handler(req: Request<{ id: string }, Reply, unknown>, res: Response<Reply>): void {\n  const body = req.body;\n  if (typeof body !== \"object\" || body === null || !(\"name\" in body) || typeof body.name !== \"string\") {\n    res.status(400).json({ error: \"Invalid body\" });\n    return;\n  }\n  res.json({ message: `${req.params.id}:${body.name}` });\n}",
          "parts": [
            {
              "part": "Request<Params, Reply, unknown>",
              "meaning": "Typed route parameters and replies do not make incoming JSON trusted."
            },
            {
              "part": "Runtime body guard",
              "meaning": "Validates the actual value before reading its name."
            },
            {
              "part": "return after response",
              "meaning": "Stops this handler without accidentally sending another response."
            }
          ]
        },
        {
          "title": "Describe an added request field and check settings",
          "language": "typescript",
          "code": "declare global {\n  namespace Express {\n    interface Request { user?: { id: string } }\n  }\n}\nfunction requireSetting(env: Record<string, string | undefined>, name: string): string {\n  const value = env[name];\n  if (!value) throw new Error(`Missing ${name}`);\n  return value;\n}",
          "parts": [
            {
              "part": "declare global / Express.Request",
              "meaning": "Inside a module, merges type information only; middleware still must provide req.user."
            },
            {
              "part": "Record<string, string | undefined>",
              "meaning": "Matches a setting map such as process.env without pretending every key exists."
            },
            {
              "part": "Runtime check",
              "meaning": "A present returned string follows from the guard, not a non-null assertion."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Describe the request envelope",
          "points": [
            "Think of a request as an envelope with address details and a message inside. Types describe those separate parts before your handler reads them.",
            "Install @types/node and @types/express as development dependencies. Since TypeScript 6, also add \"node\" to the tsconfig types option. Declaration packages describe existing JavaScript APIs; these packages supply checks rather than the actual server implementation.",
            "Request and Response describe a route handler’s input and reply. Request<Params, Reply, Body, Query> gives types for path parameters, response body, request body, and query.",
            "Middleware is a function in request processing; NextFunction types its next callback. Calling next() continues processing, while sending a response may finish it."
          ]
        },
        {
          "heading": "Check values at the boundary",
          "points": [
            "Declaration merging combines matching declarations into one type. In a module, declare global { namespace Express { interface Request { user?: User } } } adds a user property.",
            "process.env values are string | undefined. Check required settings once at startup and keep checked values, rather than scattering assertions throughout later code.",
            "Keep a small service function’s input and return types explicit. Request annotations describe your envelope, but they never validate incoming bodies or query strings.",
            "The first example compiles handler contracts and runs only a service call. The next starts and closes a real local Express server to check typed parameters/query/replies alongside actual request-body validation."
          ]
        }
      ],
      "terms": [
        {
          "term": "declaration package",
          "meaning": "A declaration package supplies type descriptions for JavaScript code."
        },
        {
          "term": "middleware",
          "meaning": "Middleware is a function that participates in processing a request."
        },
        {
          "term": "NextFunction",
          "meaning": "NextFunction describes the callback used to continue or report errors during middleware processing."
        },
        {
          "term": "declaration merging",
          "meaning": "Declaration merging combines matching declarations into one type."
        }
      ],
      "examples": [
        {
          "title": "Describe handlers and run a service",
          "language": "typescript",
          "environment": "node",
          "code": "import type { Request, Response, NextFunction } from \"express\";\ntype Params = { id: string };\ntype Body = { name: string };\ntype Query = { preview?: string };\nfunction save(id: string, name: string): string { return `${id}:${name}`; }\nfunction handler(req: Request<Params, string, Body, Query>, res: Response<string>): void {\n  res.send(save(req.params.id, req.body.name));\n}\nfunction pass(req: Request, res: Response, next: NextFunction): void { next(); }\nconsole.log(save(\"7\", \"Mira\"));",
          "walkthrough": [
            "Step 1: Import only the request, response, and middleware callback types.",
            "Step 2: Describe the route’s id parameter.",
            "Step 3: Describe the expected request body.",
            "Step 4: Describe the optional query field.",
            "Step 5: Keep the service input and output contract explicit.",
            "Step 6: Describe the request’s four parts and its string response.",
            "Step 7: Send the service result if the handler is called.",
            "Step 8: Describe middleware that would continue request processing.",
            "Step 9: Run the service directly without calling a handler or starting a server.",
            "Step 10: The output is \"7:Mira\"."
          ],
          "output": "7:Mira"
        },
        {
          "title": "Run a typed Express route and reject invalid input",
          "environment": "node",
          "language": "typescript",
          "code": "import express from \"express\";\nimport type { Request, Response } from \"express\";\nimport { once } from \"node:events\";\ntype Params = { id: string };\ntype Query = { preview?: string };\ntype Reply = { message: string } | { error: string };\nfunction handler(req: Request<Params, Reply, unknown, Query>, res: Response<Reply>): void {\n  const body = req.body;\n  if (typeof body !== \"object\" || body === null || !(\"name\" in body) || typeof body.name !== \"string\") {\n    res.status(400).json({ error: \"Invalid body\" });\n    return;\n  }\n  res.json({ message: `${req.params.id}:${body.name}:${req.query.preview === \"1\" ? \"preview\" : \"saved\"}` });\n}\nasync function main(): Promise<void> {\n  const app = express();\n  app.use(express.json());\n  app.post<Params, Reply, unknown, Query>(\"/users/:id\", handler);\n  const server = app.listen(0, \"127.0.0.1\");\n  await once(server, \"listening\");\n  try {\n    const address = server.address();\n    if (address === null || typeof address === \"string\") throw new Error(\"Missing address\");\n    const url = `http://127.0.0.1:${address.port}/users/7?preview=1`;\n    for (const body of [{ name: \"Mira\" }, { name: 42 }]) {\n      const response = await fetch(url, { method: \"POST\", headers: { \"Content-Type\": \"application/json\", Connection: \"close\" }, body: JSON.stringify(body) });\n      const reply: unknown = await response.json();\n      console.log(response.status, JSON.stringify(reply));\n    }\n  } finally {\n    await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()));\n  }\n}\nmain().catch(error => { console.error(error); process.exitCode = 1; });",
          "walkthrough": [
            "Run in a separate Node ESM teaching project with Express, TypeScript, @types/express and @types/node installed. Use Node 18+ and types:[\"node\"].",
            "The handler describes path parameters, reply, unknown body and query separately. express.json parses JSON syntax but does not validate this application schema.",
            "The first local POST passes the body guard and returns a typed message. The second is valid JSON with the wrong name type, so it returns 400.",
            "The local ephemeral server closes in finally. This is not a production authentication, database or deployment example.",
            "Connection:close is used only for this short-lived Node test fixture, keeping teardown independent of keep-alive reuse."
          ],
          "output": "200 {\"message\":\"7:Mira:preview\"}\n400 {\"error\":\"Invalid body\"}"
        },
        {
          "title": "Validate required settings without reading real secrets",
          "environment": "node",
          "language": "typescript",
          "code": "function requireSetting(env: Record<string, string | undefined>, name: string): string {\n  const value = env[name];\n  if (!value) throw new Error(`Missing ${name}`);\n  return value;\n}\nconsole.log(requireSetting({ APP_NAME: \"FORGE\" }, \"APP_NAME\"));\ntry { requireSetting({}, \"APP_NAME\"); }\ncatch (error) { console.log(error instanceof Error ? error.message : \"Unknown failure\"); }",
          "walkthrough": [
            "A real startup can pass process.env. This demonstration passes fixed objects instead and never reads local secrets.",
            "The guard either returns a present string or throws. A process.env.APP_NAME! assertion would add no such protection."
          ],
          "output": "FORGE\nMissing APP_NAME"
        }
      ],
      "keyPoints": [
        "Install declaration packages for Node and Express.",
        "Request generics describe parameters, reply, body, and query in order.",
        "Types do not validate external input.",
        "Check required environment values once at startup."
      ],
      "commonMistakes": [
        "Assuming a typed body proves that external input is safe.",
        "Calling next() after sending a final response without a reason.",
        "Using ! on required environment settings instead of checking them."
      ],
      "links": [
        {
          "title": "Declaration Merging",
          "url": "https://www.typescriptlang.org/docs/handbook/declaration-merging.html",
          "kind": "article",
          "language": "English",
          "why": "Explains the interface merging used to add fields to Express requests."
        }
      ]
    },
    {
      "topicId": "ts-errors-validation",
      "summary": "Caught errors and outside data need checks before you trust their shape. Zod can check data while keeping its TypeScript type tied to the same rules.",
      "syntax": [
        {
          "title": "Check a caught value",
          "language": "typescript",
          "code": "try {\n  // Work that might throw.\n} catch (error: unknown) {\n  const message = error instanceof Error ? error.message : \"Unknown failure\";\n  console.log(message);\n}",
          "parts": [
            {
              "part": "error: unknown",
              "meaning": "Requires a check before treating the caught value as an error object."
            },
            {
              "part": "error instanceof Error",
              "meaning": "Checks whether the value is an Error instance before reading its message."
            }
          ]
        },
        {
          "title": "Keep one schema and derive its type",
          "language": "typescript",
          "code": "import * as z from \"zod\";\nconst UserSchema = z.object({\n  name: z.string(),\n  age: z.number(),\n  nickname: z.string().optional()\n});\ntype User = z.infer<typeof UserSchema>;\nconst user = UserSchema.parse(input);",
          "parts": [
            {
              "part": "z.object",
              "meaning": "Builds a checker for an object with the listed fields."
            },
            {
              "part": "z.string()",
              "meaning": "Requires a string value."
            },
            {
              "part": "z.number()",
              "meaning": "Requires a number value rather than a numeric string."
            },
            {
              "part": "z.string().optional()",
              "meaning": "Accepts a string, undefined, or an omitted field."
            },
            {
              "part": "z.infer<typeof UserSchema>",
              "meaning": "Derives the successful output type from the schema."
            },
            {
              "part": "UserSchema.parse(input)",
              "meaning": "Returns checked data or throws a ZodError when the input fails the schema."
            }
          ]
        },
        {
          "title": "Handle a schema mismatch as a result",
          "language": "typescript",
          "code": "const result = UserSchema.safeParse(input);\nif (result.success) {\n  console.log(result.data.name);\n} else {\n  console.log(result.error.issues.length);\n}",
          "parts": [
            {
              "part": "UserSchema.safeParse(input)",
              "meaning": "Returns a success or failure result for the schema check."
            },
            {
              "part": "result.success",
              "meaning": "Selects which result shape is available."
            },
            {
              "part": "result.data",
              "meaning": "Contains checked output in the successful branch."
            },
            {
              "part": "result.error.issues",
              "meaning": "Lists the validation problems in the failure branch."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A label cannot inspect a parcel",
          "points": [
            "A type is like a label on a parcel: it describes expected contents. Runtime validation means checking the actual contents during execution.",
            "TypeScript removes type descriptions before execution. A User annotation cannot stop a request, JSON value, or form from containing the wrong data.",
            "Keep outside data as unknown until checks succeed. An assertion changes what the compiler believes, but adds no check to the running code.",
            "JavaScript can throw anything. A thrown string has no guaranteed message field to read safely."
          ]
        },
        {
          "heading": "Handle the caught value",
          "points": [
            "The useUnknownInCatchVariables option makes an unannotated catch variable unknown. Strict mode enables this option unless you explicitly turn it off yourself.",
            "Use instanceof Error before reading error.message. This narrows the value in that branch, while the other branch still needs a fallback message.",
            "Do not assume every failure comes from new Error. Code you call can throw a string, a number, or even null instead.",
            "The first example catches an Error and a string. Only the Error passes the instanceof check."
          ]
        },
        {
          "heading": "Write a schema once",
          "points": [
            "Zod is a library for runtime validation. A schema is an executable description of the values and fields that a check accepts.",
            "z.object groups field checks; z.string accepts strings and z.number accepts numbers. A numeric string does not pass z.number without an explicit conversion.",
            "Adding optional() allows an absent or undefined field. It supplies no default and does not accept null.",
            "z.infer extracts a schema's output type. Use it instead of maintaining a separate matching interface, so type changes follow the schema's rules."
          ]
        },
        {
          "heading": "Choose how to receive failures",
          "points": [
            "parse returns checked output when data passes and throws ZodError when validation fails. Catch that error when exceptions suit the surrounding flow.",
            "safeParse returns an object with success instead of throwing for a schema mismatch. Read data on success and error.issues on failure.",
            "An issue is one recorded validation problem, including its field path and message. Show useful feedback or reject the input before using it.",
            "The second example inspects the parcel before using its label. Invalid age text fails; corrected data becomes typed output."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Trust a type for values already checked at entry and then handled by typed code. Avoid repeatedly checking every ordinary internal function call.",
            "Use a type guard for a small, stable shape when manual checks stay clear. Its promised type must match every check you perform.",
            "Use a Zod schema for outside objects with several rules or useful field errors. Derive the type from that same schema afterward.",
            "Validate at program edges: request bodies, parsed JSON, and submitted forms. Interview rule: check incoming values once before passing trusted data inward."
          ]
        }
      ],
      "terms": [
        {
          "term": "runtime validation",
          "meaning": "Checking actual values while the program runs rather than only checking source types."
        },
        {
          "term": "useUnknownInCatchVariables",
          "meaning": "A compiler option that makes unannotated catch variables unknown and is enabled by strict mode."
        },
        {
          "term": "schema",
          "meaning": "An executable description of the values and fields that a validation check accepts."
        },
        {
          "term": "z.infer",
          "meaning": "A Zod type helper that extracts a schema's successful output type."
        },
        {
          "term": "ZodError",
          "meaning": "The error object containing issues recorded when Zod validation fails."
        },
        {
          "term": "issue",
          "meaning": "One recorded validation problem with information such as its field path and message."
        }
      ],
      "examples": [
        {
          "title": "Catch an Error and a plain string",
          "language": "typescript",
          "environment": "node",
          "code": "for (const failure of [new Error(\"Missing name\"), \"offline\"]) {\n  try {\n    throw failure;\n  } catch (error) {\n    const message = error instanceof Error ? error.message : \"Unknown failure\";\n    console.log(message);\n  }\n}",
          "walkthrough": [
            "Step 1: Prepare an Error and a string to show two possible thrown values.",
            "Step 2: Start the block whose thrown value will be caught.",
            "Step 3: Throw the current value, including the plain string on the second pass.",
            "Step 4: Catch the value as unknown because strict mode enables useUnknownInCatchVariables.",
            "Step 5: Read message only after instanceof Error succeeds; otherwise choose the fallback text.",
            "Step 6: Print the selected message for this pass.",
            "Step 7: The output is Missing name, then Unknown failure on the next line."
          ],
          "output": "Missing name\nUnknown failure"
        },
        {
          "title": "safeParse returns a checked result",
          "environment": "node",
          "language": "typescript",
          "code": "import * as z from \"zod\";\nconst UserSchema = z.object({ name: z.string(), age: z.number() });\ntype User = z.infer<typeof UserSchema>;\nconst input: unknown = { name: \"Mira\", age: \"29\" };\nconst result = UserSchema.safeParse(input);\nif (result.success) {\n  const user: User = result.data;\n  console.log(user.name);\n} else {\n  console.log(result.error.issues.map(issue => issue.path.join(\".\")).join(\",\"));\n}",
          "walkthrough": [
            "The incoming age is text, while z.number requires a number.",
            "safeParse reports a schema mismatch through success:false; read issues only in that branch.",
            "z.infer follows the actual schema output. It does not validate anything without calling the schema."
          ],
          "output": "age"
        },
        {
          "title": "Reject bad input and keep the checked type",
          "language": "typescript",
          "environment": "node",
          "code": "import * as z from \"zod\";\nconst UserSchema = z.object({\n  name: z.string(),\n  age: z.number(),\n  nickname: z.string().optional()\n});\ntype User = z.infer<typeof UserSchema>;\nconst input: unknown = { name: \"Mira\", age: \"29\" };\nconst result = UserSchema.safeParse(input);\nif (!result.success) {\n  console.log(`Invalid fields: ${result.error.issues.map(issue => issue.path.join(\".\")).join(\", \")}`);\n} else {\n  console.log(result.data.name);\n}\ntry {\n  const user: User = UserSchema.parse({ name: \"Mira\", age: 29 });\n  console.log(`${user.name}: ${user.age}`);\n  UserSchema.parse(input);\n} catch (error) {\n  console.log(error instanceof z.ZodError ? \"Validation failed\" : \"Unknown failure\");\n}",
          "walkthrough": [
            "Step 1: Import Zod's runtime schema builders and type helpers from the installed zod package.",
            "Step 2: Start the object schema that will supply both checks and the resulting type.",
            "Step 3: Require name to be a string.",
            "Step 4: Require age to be a number, rejecting numeric text.",
            "Step 5: Allow nickname to be omitted or undefined, while requiring a string when present with a value.",
            "Step 6: Derive User from the schema instead of writing a second description of the fields.",
            "Step 7: Keep the incoming object unknown; its age deliberately contains text.",
            "Step 8: Check the input with safeParse, which returns a failure result for the bad age.",
            "Step 9: Select the failure branch before accessing validation issues.",
            "Step 10: Print the failing field paths; only age fails this schema.",
            "Step 11: Provide the success branch, where checked data would be available.",
            "Step 12: Print the checked name if validation succeeds; this input does not reach that branch.",
            "Step 13: Start a separate try block to show how parse handles success and failure.",
            "Step 14: Parse corrected numeric data and store the checked output as the inferred User type.",
            "Step 15: Print its checked name and age; nickname was optional and absent.",
            "Step 16: Parse the original bad input again, this time throwing a ZodError.",
            "Step 17: Catch the thrown value as unknown.",
            "Step 18: Confirm ZodError before reporting validation failure, keeping a fallback for other thrown values.",
            "Step 19: The output is Invalid fields: age, then Mira: 29, then Validation failed on separate lines."
          ],
          "output": "Invalid fields: age\nMira: 29\nValidation failed"
        },
        {
          "title": "Parsing can construct a different output object",
          "environment": "node",
          "language": "typescript",
          "code": "import * as z from \"zod\";\nconst UserSchema = z.object({ name: z.string() });\nconst input = { name: \"Mira\", internal: true };\nconst user = UserSchema.parse(input);\nconsole.log(Object.keys(input).join(\",\"));\nconsole.log(Object.keys(user).join(\",\"));",
          "walkthrough": [
            "In this Zod object schema, unknown keys are stripped by default from the parsed output.",
            "The original input object is unchanged. This runtime parsing behaviour is different from a TypeScript Pick/Omit annotation.",
            "Choose a strict object schema if unknown keys should be rejected instead of stripped; make the boundary policy explicit."
          ],
          "output": "name,internal\nname"
        }
      ],
      "keyPoints": [
        "Strict mode makes caught values unknown unless the catch option or annotation overrides that behavior.",
        "Check instanceof Error before reading a caught value's message.",
        "Types and assertions cannot inspect data during execution.",
        "A schema supplies runtime checks, and z.infer derives its output type.",
        "parse throws for invalid data; safeParse returns a success or failure result.",
        "Validate outside data at entry, then pass checked values to internal code."
      ],
      "commonMistakes": [
        "Reading error.message before checking whether the caught value is an Error.",
        "Treating a typed request body or JSON assertion as runtime validation.",
        "Maintaining a separate interface that drifts away from its schema.",
        "Expecting z.number to accept numeric strings or optional() to supply a default."
      ],
      "links": [
        {
          "kind": "article",
          "language": "English",
          "title": "Basic usage (Zod)",
          "url": "https://zod.dev/basics",
          "why": "Shows how to define a schema, parse data and read the inferred type."
        }
      ]
    }
  ];
