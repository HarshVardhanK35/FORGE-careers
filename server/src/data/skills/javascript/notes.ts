// The JavaScript topic notes (38 topics, in the order of data/roadmap.ts).
// Revised by Codex: progressive explanations and individually validated examples.
// A correction is made here, in the data, with no change to the code.

import type { TopicNotes } from "../../content/types";

export const JAVASCRIPT_NOTES: TopicNotes[] = [
  {
    "topicId": "js-values-types",
    "summary": "A value is a piece of data, and a type tells JavaScript how to treat it. Types matter because an operation can produce different results for text, numbers, and other values.",
    "syntax": [
      {
        "title": "Inspect and convert values",
        "language": "javascript",
        "code": "const type = typeof value;\nconst number = Number(value);\nconst text = String(value);\nconst boolean = Boolean(value);",
        "parts": [
          {
            "part": "typeof value",
            "meaning": "Returns a type string; null reports \"object\" and arrays report \"object\"."
          },
          {
            "part": "value",
            "meaning": "The value to inspect or convert."
          },
          {
            "part": "Number(value)",
            "meaning": "Converts the value to a number, possibly NaN, or throws for unsupported conversions."
          },
          {
            "part": "String(value)",
            "meaning": "Converts the value to a string."
          },
          {
            "part": "Boolean(value)",
            "meaning": "Converts the value to true for truthy values and false for falsy values."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Values first",
        "points": [
          "A value is one piece of information, such as 12, \"tea\", or true. JavaScript code reads values and combines them to do work.",
          "A type is the category of a value. It is like a label on a storage box that tells JavaScript what is inside.",
          "The primitive types are string, number, bigint, boolean, undefined, symbol, and null. An object is the remaining main type and can hold related values.",
          "A string is text in quotes, a number is numeric data, and a boolean is true or false. Use typeof to ask JavaScript for a value's type."
        ]
      },
      {
        "heading": "Names can change",
        "points": [
          "JavaScript is dynamically typed: a variable name is not permanently one type. The value currently stored in it has the type.",
          "A variable is a named place for a value, like a labelled cup. The cup can first hold a number and later hold text.",
          "undefined means a variable has no assigned value yet. null is a value you deliberately use to say there is no object or value here.",
          "typeof null is \"object\" because of a long-standing language quirk. Test null with value === null instead."
        ]
      },
      {
        "heading": "Conversion",
        "points": [
          "Type coercion means JavaScript automatically changes a value's type for an operation. It is like a cashier reading a price label in a format it can use.",
          "With +, if either operand becomes a string, JavaScript joins text. With -, *, and /, JavaScript usually tries to make numbers.",
          "Number(\"12\") makes the number 12, String(12) makes text, and Boolean(value) makes true or false. Explicit conversion makes intent clearer.",
          "NaN means an invalid numeric result, such as Number(\"tea\"). NaN is still a number type, and Number.isNaN checks it safely."
        ]
      },
      {
        "heading": "Use predictable values",
        "points": [
          "Prefer clear conversions at program boundaries, such as turning form text into a number. Do not rely on a surprising automatic conversion.",
          "Template literals, written with backticks, intentionally turn embedded values into text. They are useful for readable messages.",
          "Objects and arrays are reference values: a variable holds a reference, or route, to the same object. Primitive values are used directly.",
          "In the code, Number changes the text price before multiplication, so the result is numeric instead of joined text."
        ]
      }
    ],
    "terms": [
      {
        "term": "value",
        "meaning": "A single piece of data used by a program."
      },
      {
        "term": "type",
        "meaning": "A category that describes how JavaScript treats a value."
      },
      {
        "term": "primitive",
        "meaning": "A simple value that is not an object."
      },
      {
        "term": "coercion",
        "meaning": "An automatic type conversion done by JavaScript."
      },
      {
        "term": "NaN",
        "meaning": "A number value that represents an invalid numeric result."
      }
    ],
    "examples": [
      {
        "title": "Text becomes a number",
        "environment": "node",
        "code": "const text = '8';\nconst total = Number(text) * 2;\nconsole.log(total);",
        "walkthrough": [
          "Step 1: text stores the string '8'.",
          "Step 2: Number converts that text to 8, then multiplication produces 16.",
          "Step 3: console.log prints total.",
          "Step 4: The output is 16."
        ],
        "output": "16"
      },
      {
        "title": "A parsed order",
        "environment": "node",
        "code": "const order = { quantity: '3', price: '4.50' };\nconst quantity = Number(order.quantity);\nconst price = Number(order.price);\nconst cost = quantity * price;\nconsole.log(`Cost: ${cost}`);",
        "walkthrough": [
          "Step 1: order stores two text values from an outside source.",
          "Step 2: Number converts quantity into a numeric value.",
          "Step 3: Number converts price into a numeric value.",
          "Step 4: Multiplication calculates cost as 13.5.",
          "Step 5: The template literal prints the readable result.",
          "Step 6: The output is Cost: 13.5."
        ],
        "output": "Cost: 13.5"
      }
    ],
    "keyPoints": [
      "Every value has a type.",
      "Variables can hold values of different types over time.",
      "+ can join text while arithmetic operators often coerce to numbers.",
      "Use explicit conversion when input type matters.",
      "Check null with === null."
    ],
    "commonMistakes": [
      "Expecting '2' + 2 to produce 4.",
      "Treating null and undefined as exactly the same value.",
      "Using global isNaN when Number.isNaN is the intended check."
    ],
    "links": [
      {
        "title": "Data types",
        "url": "https://javascript.info/types",
        "kind": "article",
        "language": "English",
        "why": "It introduces each JavaScript type with small examples."
      }
    ]
  },
  {
    "topicId": "js-truthy-logical",
    "summary": "Every value acts as true or false in a condition, and logical operators combine or choose values. Short-circuit evaluation can skip work when the answer is already known.",
    "syntax": [
      {
        "title": "Defaults and a guard",
        "language": "javascript",
        "code": "const truthyDefault = value || fallback;\nconst guardedResult = condition && action();\nconst nullishDefault = value ?? fallback;",
        "parts": [
          {
            "part": "value || fallback",
            "meaning": "Returns value when truthy; otherwise evaluates and returns fallback."
          },
          {
            "part": "fallback",
            "meaning": "The alternative value or expression."
          },
          {
            "part": "condition && action()",
            "meaning": "Calls action only when condition is truthy; otherwise returns condition."
          },
          {
            "part": "action()",
            "meaning": "The guarded function call."
          },
          {
            "part": "value ?? fallback",
            "meaning": "Returns fallback only when value is null or undefined."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Boolean context",
        "points": [
          "A boolean is the value true or false. A condition is code that needs a yes-or-no answer, such as an if test.",
          "Truthy means a value behaves like true in a condition; falsy means it behaves like false. Think of a door sensor: any real object triggers it, while an empty signal does not.",
          "The falsy values are false, 0, -0, 0n, \"\", null, undefined, and NaN. Every other value, including [] and {}, is truthy.",
          "Boolean(value) shows the boolean version of a value. Use it when you need an actual true or false value."
        ]
      },
      {
        "heading": "Three logical tools",
        "points": [
          "! means NOT and returns the opposite boolean. !!value is a common way to coerce a value to boolean.",
          "&& means AND. It returns the first falsy operand, or the last operand when all are truthy.",
          "|| means OR. It returns the first truthy operand, or the last operand when all are falsy.",
          "?? means nullish coalescing. It returns its right side only when the left side is null or undefined, not when it is 0 or an empty string."
        ]
      },
      {
        "heading": "Stopping early",
        "points": [
          "Short-circuit evaluation means an operator stops when its result is decided. Like checking an empty ticket first, there is no reason to check later tickets.",
          "false && work() never calls work because AND already has a falsy answer. true || work() also skips work because OR already has a truthy answer.",
          "This can safely guard property access, as user && user.name. Optional chaining, user?.name, is often clearer for that specific job.",
          "Do not put required side effects on an operand that might be skipped. A side effect is a change outside the returned value, such as logging or assigning."
        ]
      },
      {
        "heading": "Choose the right default",
        "points": [
          "Use || when every falsy value should mean use the fallback. Use ?? when 0, false, or \"\" are valid values to keep.",
          "In the code, retries is 0, which is a real setting, so ?? keeps the 0. The name is null (missing), so ?? uses Guest instead. Only a missing value triggers the fallback.",
          "Parentheses make mixed logical expressions easier to read. JavaScript does not allow mixing ?? with && or || without parentheses.",
          "A condition can use truthiness, but compare directly when a particular value is required."
        ]
      }
    ],
    "terms": [
      {
        "term": "boolean",
        "meaning": "A value that is either true or false."
      },
      {
        "term": "truthy",
        "meaning": "A value that acts like true in a condition."
      },
      {
        "term": "falsy",
        "meaning": "A value that acts like false in a condition."
      },
      {
        "term": "short-circuit evaluation",
        "meaning": "Stopping an expression once later operands cannot change its result."
      },
      {
        "term": "nullish",
        "meaning": "Specifically null or undefined."
      }
    ],
    "examples": [
      {
        "title": "A simple fallback",
        "environment": "node",
        "code": "const label = '';\nconsole.log(label || 'Untitled');",
        "walkthrough": [
          "Step 1: label stores an empty string, which is falsy.",
          "Step 2: OR chooses the first truthy value, so it prints the fallback.",
          "Step 3: The output is Untitled."
        ],
        "output": "Untitled"
      },
      {
        "title": "Keep a zero setting",
        "environment": "node",
        "code": "const settings = { retries: 0, name: null };\nconst retries = settings.retries ?? 3;\nconst name = settings.name ?? 'Guest';\nconsole.log(`Retries: ${retries}`);\nconsole.log(`Name: ${name}`);",
        "walkthrough": [
          "Step 1: settings has a valid zero and a null name.",
          "Step 2: ?? keeps 0 because zero is not nullish.",
          "Step 3: ?? replaces null with Guest.",
          "Step 4: The first log prints retries.",
          "Step 5: The second log prints name.",
          "Step 6: The output has the two shown lines."
        ],
        "output": "Retries: 0\nName: Guest"
      }
    ],
    "keyPoints": [
      "Only eight values are falsy.",
      "&& and || return operands, not always booleans.",
      "Operators can skip later operands.",
      "Use ?? when zero and empty text are valid.",
      "Avoid skipped required side effects."
    ],
    "commonMistakes": [
      "Assuming empty arrays and objects are falsy.",
      "Using || for a numeric setting that can be zero.",
      "Expecting the right side of && or || to always run."
    ],
    "links": [
      {
        "title": "Logical operators",
        "url": "https://javascript.info/logical-operators",
        "kind": "article",
        "language": "English",
        "why": "It explains operand results and short-circuiting step by step."
      }
    ]
  },
  {
    "topicId": "js-variables-scope",
    "summary": "Variables give values names, while scope controls where those names can be used. let and const are block-scoped; var has older function-scoped behavior.",
    "syntax": [
      {
        "title": "Declarations and block scope",
        "language": "javascript",
        "code": "var functionScoped;\nvar initializedVar = initialValue;\nlet blockScoped;\nlet initializedLet = initialValue;\nconst fixedBinding = initialValue;\n{\n  let localValue = initialValue;\n  /* block body */\n}",
        "parts": [
          {
            "part": "var functionScoped",
            "meaning": "Declares a var binding scoped to its function, module or global script, initially undefined."
          },
          {
            "part": "var initializedVar = initialValue",
            "meaning": "Declares and initializes a var binding."
          },
          {
            "part": "initialValue",
            "meaning": "The expression supplying a starting value."
          },
          {
            "part": "let blockScoped",
            "meaning": "Declares a block-scoped variable initialized to undefined when this declaration executes."
          },
          {
            "part": "let initializedLet = initialValue",
            "meaning": "Declares and initializes a block-scoped binding that can be reassigned."
          },
          {
            "part": "const fixedBinding = initialValue",
            "meaning": "Declares a block-scoped binding requiring an initializer; reassignment is forbidden, but referenced objects can change."
          },
          {
            "part": "{",
            "meaning": "Starts a block that scopes let and const declarations."
          },
          {
            "part": "let localValue = initialValue",
            "meaning": "Declares a binding accessible only within this block."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Named storage",
        "points": [
          "A variable is a named place that stores a value. It is like a labelled drawer where code can find information later.",
          "A declaration creates the name with let, const, or var. An assignment puts a new value into an existing name.",
          "Use const by default because its name cannot be reassigned. Use let when the name must point to another value later.",
          "const does not freeze an object; it only fixes the variable's reference. Object properties can still change."
        ]
      },
      {
        "heading": "Where names exist",
        "points": [
          "Scope is the part of a program where a name is available. A block is code between braces, such as an if statement or loop body.",
          "let and const are block-scoped, so names declared in a block are not available outside it. This prevents accidental reuse.",
          "A function creates its own scope for local names and parameters. Code inside can read names from surrounding scopes unless a nearer name shadows them.",
          "Shadowing means an inner declaration uses the same name as an outer declaration. It is legal but can make code harder to follow."
        ]
      },
      {
        "heading": "The older var",
        "points": [
          "var is function-scoped, not block-scoped. A var declared inside an if block is still available throughout the containing function.",
          "var declarations are processed early and read as undefined before their assignment. let and const cannot be read before their declaration executes.",
          "That protected period is called the temporal dead zone, meaning the time before a let or const declaration runs. Reading the name then throws an error.",
          "Avoid var in new code unless you are maintaining older code. let and const match braces more predictably."
        ]
      },
      {
        "heading": "Practical choices",
        "points": [
          "Keep declarations near their first use, so the labelled drawer is easy to find. Use descriptive names that say what the value means.",
          "A loop counter commonly uses let because each iteration has a block-scoped value. That is safer for callbacks created in the loop.",
          "In the code, discount exists only inside the if block, while total remains available after the block. The braces are the drawer's boundary.",
          "Do not declare accidental globals by assigning to an undeclared name; modules and strict mode reject this mistake."
        ]
      }
    ],
    "terms": [
      {
        "term": "variable",
        "meaning": "A named place that holds a value."
      },
      {
        "term": "declaration",
        "meaning": "A statement that creates a variable name."
      },
      {
        "term": "assignment",
        "meaning": "Putting a value into an existing variable."
      },
      {
        "term": "scope",
        "meaning": "The region of code where a name can be used."
      },
      {
        "term": "shadowing",
        "meaning": "An inner variable hiding an outer variable with the same name."
      },
      {
        "term": "temporal dead zone",
        "meaning": "The time before a let or const declaration executes when it cannot be read."
      }
    ],
    "examples": [
      {
        "title": "A changing counter",
        "environment": "node",
        "code": "let count = 1;\ncount = count + 1;\nconsole.log(count);",
        "walkthrough": [
          "Step 1: count is declared with 1.",
          "Step 2: count is reassigned to 2.",
          "Step 3: The log prints count.",
          "Step 4: The output is 2."
        ],
        "output": "2"
      },
      {
        "title": "A block boundary",
        "environment": "node",
        "code": "const price = 100;\nlet total = price;\nif (price >= 100) {\n  const discount = 10;\n  total = price - discount;\n}\nconsole.log(total);",
        "walkthrough": [
          "Step 1: price is declared outside the block.",
          "Step 2: total starts with price.",
          "Step 3: The condition is true, so the block runs.",
          "Step 4: discount is declared only for this block.",
          "Step 5: total is reassigned using discount.",
          "Step 6: The block ends and discount is no longer available.",
          "Step 7: The log prints total.",
          "Step 8: The output is 90."
        ],
        "output": "90"
      }
    ],
    "keyPoints": [
      "Prefer const, then let when reassignment is needed.",
      "let and const use block scope.",
      "var uses function scope.",
      "const prevents reassignment, not object mutation.",
      "Names from inner scope can shadow outer names."
    ],
    "commonMistakes": [
      "Trying to reassign a const variable.",
      "Expecting a let variable from a block to exist outside it.",
      "Using var in a block and expecting it to stay in that block."
    ],
    "links": [
      {
        "title": "Variables",
        "url": "https://javascript.info/variables",
        "kind": "article",
        "language": "English",
        "why": "It starts with named storage before modern declaration rules."
      }
    ]
  },
  {
    "topicId": "js-hoisting",
    "summary": "Predict an early read by comparing var, let, const and a function declaration. Hoisting prepares bindings; it does not move your source text.",
    "explanation": [
      {
        "heading": "Read it in order",
        "points": [
          "JavaScript runs statements in order, but it first prepares declarations for a scope. This preparation is commonly called hoisting.",
          "Hoisting does not mean the source code physically moves upward; it is a model for explaining early availability.",
          "A declaration creates a name, while an assignment puts a value into that name.",
          "Knowing the declaration kind lets you predict whether an early read works, returns undefined, or throws."
        ]
      },
      {
        "heading": "Function and var",
        "points": [
          "A function declaration can be called before its written line because its function value is prepared for the whole scope.",
          "A var declaration is prepared at the start of its function scope with the value undefined.",
          "Only the var name is prepared early; its later assignment still happens where it is written.",
          "That is why an early var log can hide a typo: undefined may look like a real but missing result."
        ]
      },
      {
        "heading": "let and const",
        "points": [
          "let and const names are also prepared for their block, but cannot be used before their declaration executes.",
          "The temporal dead zone, or TDZ, is the time from entering that block until the let or const declaration runs.",
          "Trying to read a TDZ name throws a ReferenceError instead of returning undefined.",
          "The TDZ ends at the declaration line, even when the initial value is undefined."
        ]
      },
      {
        "heading": "Safer habits",
        "points": [
          "A block is code inside braces, such as an if body; let and const belong to that block.",
          "Declare values close to their first use so readers do not need hoisting rules to follow the code.",
          "Prefer const when the variable name will not be reassigned, and let when it will.",
          "Treat an early reference error as a helpful signal to rearrange the program rather than a rule to work around."
        ]
      },
      {
        "heading": "Read these examples as a comparison",
        "points": [
          "Compare the first read before the assignment, not just whether each example contains a function.",
          "var gives undefined, let/const throw ReferenceError, and a function declaration is callable. Function expressions follow the rules of the variable that stores them."
        ]
      }
    ],
    "terms": [
      {
        "term": "hoisting",
        "meaning": "The early preparation of declarations within their scope."
      },
      {
        "term": "declaration",
        "meaning": "Code that introduces a name, such as let total."
      },
      {
        "term": "assignment",
        "meaning": "Code that puts a value into an existing name."
      },
      {
        "term": "function scope",
        "meaning": "The region inside one function where var belongs."
      },
      {
        "term": "temporal dead zone",
        "meaning": "The period before a let or const declaration executes when its name cannot be used."
      }
    ],
    "examples": [
      {
        "title": "var: the name exists before assignment",
        "environment": "node",
        "language": "javascript",
        "code": "console.log(score);\nvar score = 10;\nconsole.log(score);",
        "walkthrough": [
          "Step 1: The var binding is initialized to undefined before the first statement.",
          "Step 2: The assignment still happens on its written line, changing score to 10."
        ],
        "output": "undefined\n10"
      },
      {
        "title": "let: reading in the TDZ throws",
        "environment": "node",
        "language": "javascript",
        "code": "try {\n  console.log(score);\n  let score = 10;\n} catch (error) {\n  console.log(error.name);\n}",
        "walkthrough": [
          "Step 1: The block has a score binding, but it is not initialized before the let line.",
          "Step 2: The early read throws. The assignment is never reached on this path.",
          "Step 3: catch prints the error name without depending on engine-specific message wording."
        ],
        "output": "ReferenceError"
      },
      {
        "title": "const: the same TDZ rule",
        "environment": "node",
        "language": "javascript",
        "code": "try {\n  console.log(score);\n  const score = 10;\n} catch (error) {\n  console.log(error.name);\n}",
        "walkthrough": [
          "Step 1: const also cannot be read before its declaration executes.",
          "Step 2: The early read throws ReferenceError, rather than returning undefined."
        ],
        "output": "ReferenceError"
      },
      {
        "title": "Function declaration: callable before its written line",
        "environment": "node",
        "language": "javascript",
        "code": "console.log(add(2, 3));\nfunction add(left, right) {\n  return left + right;\n}",
        "walkthrough": [
          "Step 1: The function declaration is initialized before these statements run.",
          "Step 2: The early call executes add and receives 5."
        ],
        "output": "5"
      },
      {
        "title": "An expression follows its variable declaration rules",
        "environment": "node",
        "language": "javascript",
        "code": "try {\n  console.log(add(2, 3));\n  const add = function (a, b) { return a + b; };\n} catch (error) {\n  console.log(error.name);\n}",
        "walkthrough": [
          "Step 1: This is a const binding holding a function expression, not a function declaration.",
          "Step 2: The binding is still in its TDZ at the call. Revisit the function forms in the next lesson."
        ],
        "output": "ReferenceError"
      }
    ],
    "keyPoints": [
      "Hoisting is declaration preparation, not code movement.",
      "Function declarations are callable early.",
      "var reads as undefined before assignment.",
      "let and const throw in their TDZ.",
      "Assignments are not hoisted."
    ],
    "commonMistakes": [
      "Expecting let before its declaration to behave like var.",
      "Saying a var assignment is hoisted along with its declaration.",
      "Using a value before declaration and hiding the bug with hoisting."
    ],
    "links": [
      {
        "title": "The old var",
        "url": "https://javascript.info/var",
        "kind": "article",
        "language": "English",
        "why": "It contrasts var behavior with modern declarations."
      }
    ]
  },
  {
    "topicId": "js-operators-equality",
    "summary": "Operators calculate, compare, or assign values. Strict equality is usually the safest equality test because it does not convert types.",
    "syntax": [
      {
        "title": "Equality, comparison and selection",
        "language": "javascript",
        "code": "const strictlyEqual = left === right;\nconst looselyEqual = left == right;\nconst lessThan = left < right;\nconst atMost = left <= right;\nconst greaterThan = left > right;\nconst atLeast = left >= right;\nconst selected = condition ? whenTrue : whenFalse;",
        "parts": [
          {
            "part": "left === right",
            "meaning": "Tests equality without type conversion."
          },
          {
            "part": "left == right",
            "meaning": "Tests equality using coercion rules when operand types differ."
          },
          {
            "part": "left < right",
            "meaning": "Tests whether left precedes right numerically or lexicographically after applicable conversions."
          },
          {
            "part": "left <= right",
            "meaning": "Tests whether left is less than or equal to right under relational comparison rules."
          },
          {
            "part": "left > right",
            "meaning": "Tests whether left is greater than right under relational comparison rules."
          },
          {
            "part": "left >= right",
            "meaning": "Tests whether left is greater than or equal to right under relational comparison rules."
          },
          {
            "part": "condition ? whenTrue : whenFalse",
            "meaning": "Evaluates only whenTrue for a truthy condition, otherwise only whenFalse."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Operators do work",
        "points": [
          "An operator is a symbol or word that works with values. + adds or joins, while = assigns a value to a variable.",
          "An operand is a value an operator uses. In 2 + 3, 2 and 3 are operands and + is the operator.",
          "Arithmetic operators include +, -, *, /, %, and **. % gives the remainder, and ** raises a number to a power.",
          "Comparison operators such as >, <, >=, and <= return booleans. They are useful in conditions and loops."
        ]
      },
      {
        "heading": "Equality choices",
        "points": [
          "=== is strict equality: it checks both type and value without converting either operand. This is the normal choice.",
          "== is loose equality: it tries type coercion before comparing. This can make unlike-looking values compare equal.",
          "For example, '5' == 5 is true but '5' === 5 is false. The values look similar after conversion, but their types differ.",
          "!== and != are the matching not-equal operators. Prefer !== for the same predictable reason as ===."
        ]
      },
      {
        "heading": "Objects differ",
        "points": [
          "Primitive values compare by their value, so two separate strings with the same characters are strictly equal. Objects compare by reference.",
          "A reference is the route to an object in memory, like a library card pointing to one book. Two object literals create two different routes.",
          "Two variables are strictly equal for objects only when they hold the same reference. Changing an object through either route changes that shared object.",
          "To compare object contents, write or use a deliberate comparison suited to the data; === does not inspect every property."
        ]
      },
      {
        "heading": "Read expressions safely",
        "points": [
          "Operator precedence is the order JavaScript uses when several operators appear together. Parentheses explicitly choose an order and help readers.",
          "Use parentheses when an expression mixes arithmetic, comparisons, and logical operators. Clear code beats relying on a remembered precedence table.",
          "In the code, === confirms that a parsed number is the expected numeric value. It does not accept text by accident.",
          "Never use = inside a comparison by mistake; = changes a variable, while === tests it."
        ]
      }
    ],
    "terms": [
      {
        "term": "operator",
        "meaning": "A symbol or keyword that performs an operation on values."
      },
      {
        "term": "operand",
        "meaning": "A value used by an operator."
      },
      {
        "term": "strict equality",
        "meaning": "Equality that requires the same type and value without conversion."
      },
      {
        "term": "loose equality",
        "meaning": "Equality that can convert values before comparing them."
      },
      {
        "term": "reference",
        "meaning": "A route a variable uses to reach an object."
      }
    ],
    "examples": [
      {
        "title": "Strict versus loose",
        "environment": "node",
        "code": "console.log('5' == 5);\nconsole.log('5' === 5);",
        "walkthrough": [
          "Step 1: Loose equality converts before comparing, so the first log prints true.",
          "Step 2: Strict equality sees a string and number, so the second log prints false.",
          "Step 3: The output has true then false."
        ],
        "output": "true\nfalse"
      },
      {
        "title": "Validate a numeric score",
        "environment": "node",
        "code": "const rawScore = '80';\nconst score = Number(rawScore);\nconst passed = score >= 60 && score === 80;\nconsole.log(passed);",
        "walkthrough": [
          "Step 1: rawScore stores text from input.",
          "Step 2: Number converts it to a number.",
          "Step 3: The comparisons both return true, so AND returns true.",
          "Step 4: The log prints passed.",
          "Step 5: The output is true."
        ],
        "output": "true"
      }
    ],
    "keyPoints": [
      "= assigns; === compares strictly.",
      "Prefer === and !== in application code.",
      "== may coerce different types.",
      "Comparisons return booleans.",
      "Objects compare by reference, not matching contents."
    ],
    "commonMistakes": [
      "Writing = when a comparison was intended.",
      "Using == and being surprised by coercion.",
      "Expecting two separate object literals to be ===."
    ],
    "links": [
      {
        "title": "Comparisons",
        "url": "https://javascript.info/comparison",
        "kind": "article",
        "language": "English",
        "why": "It builds from basic comparisons to equality rules."
      }
    ]
  },
  {
    "topicId": "js-control-flow",
    "summary": "Learn decisions first, then repetition: choose an if branch, repeat a small task with a loop, and trace exactly when the code stops.",
    "syntax": [
      {
        "title": "One decision",
        "language": "javascript",
        "code": "if (age >= 18) {\n  console.log('Adult');\n} else {\n  console.log('Under 18');\n}",
        "parts": [
          {
            "part": "age >= 18",
            "meaning": "The condition checked before choosing a branch."
          },
          {
            "part": "else",
            "meaning": "The alternative block when the condition is falsy."
          }
        ]
      },
      {
        "title": "One counted loop",
        "language": "javascript",
        "code": "for (let count = 1; count <= 3; count++) {\n  console.log(count);\n}",
        "parts": [
          {
            "part": "let count = 1",
            "meaning": "Setup, run once before the first check."
          },
          {
            "part": "count <= 3",
            "meaning": "Check before every turn; stop when false."
          },
          {
            "part": "count++",
            "meaning": "Add one after the body, including a turn ended by continue."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "1. Choose with if, else and else if",
        "points": [
          "Normal code runs from top to bottom. A condition is an expression such as age >= 18 that is checked to choose the next step.",
          "if runs its braces when its condition is truthy. else runs instead when that condition is falsy. The earlier truthy/falsy lesson explains these conversions.",
          "Use else if for another condition. Checks happen from top to bottom and only the first matching branch runs. Separate if statements can each run; an if/else if chain chooses one branch."
        ]
      },
      {
        "heading": "2. Choose an exact option with switch",
        "points": [
          "switch compares one value with case values using strict equality, without converting their types. It is useful for fixed options such as order status.",
          "break leaves the switch. Without an exit, execution continues through following case bodies, even without another matching value. default handles the no-match case."
        ]
      },
      {
        "heading": "3. Count with for",
        "points": [
          "A loop repeats a block. In for (let count = 1; count <= 3; count++), setup makes count equal 1 once.",
          "Before each turn, check count <= 3. If true, run the body, then count++ adds 1. Go back to the condition. A false condition ends the loop.",
          "Trace the example: count 1 -> print 1 -> update to 2; count 2 -> print 2 -> update to 3; count 3 -> print 3 -> update to 4; 4 <= 3 is false -> stop. This gives three turns, not four."
        ]
      },
      {
        "heading": "4. Repeat with while and do...while",
        "points": [
          "while checks before running the body, so it can run zero times. Update something inside the body so the condition can eventually become false.",
          "do...while runs the body first and checks afterward, so it always runs at least once. Notice the semicolon after its condition.",
          "A missing update or a condition that never becomes false can create an infinite loop. Do not run an unbounded example in the browser."
        ]
      },
      {
        "heading": "5. Stop, skip, then read a list",
        "points": [
          "break exits the nearest loop immediately. continue skips the rest of the current body; in a for loop the update still runs before the next condition check.",
          "For continue, trace what is skipped, not just the next counter value. In a while loop an update placed after continue will be skipped too.",
          "After learning the counted loop, for...of is a shorter way to read each value of a list or string. The examples use a small array, which is an ordered list; arrays get their own lesson next."
        ]
      },
      {
        "heading": "Later: object keys with for...in",
        "points": [
          "for...in visits enumerable string property names of an object, including inherited names. It is not the same as for...of, which reads values from an iterable.",
          "Revisit this after Objects and Prototypes. Object.hasOwn checks whether a key belongs directly to the object. No prototype knowledge is needed for the earlier counting examples."
        ]
      }
    ],
    "terms": [
      {
        "term": "control flow",
        "meaning": "The order in which a program executes statements."
      },
      {
        "term": "condition",
        "meaning": "An expression evaluated as true or false for a decision."
      },
      {
        "term": "loop",
        "meaning": "Code that repeats while following a chosen rule."
      },
      {
        "term": "iteration",
        "meaning": "One pass through a loop body."
      },
      {
        "term": "break",
        "meaning": "A statement that immediately exits the nearest loop or switch."
      },
      {
        "term": "continue",
        "meaning": "A statement that skips to the next loop iteration."
      }
    ],
    "examples": [
      {
        "title": "if: run a block when true",
        "environment": "node",
        "language": "javascript",
        "code": "const age = 18;\nif (age >= 18) {\n  console.log('Adult');\n}",
        "walkthrough": [
          "Step 1: age is 18, so 18 >= 18 is true.",
          "Step 2: The body prints Adult. With age 16, the body would be skipped."
        ],
        "output": "Adult"
      },
      {
        "title": "if and else: choose one result",
        "environment": "node",
        "language": "javascript",
        "code": "const age = 16;\nif (age >= 18) {\n  console.log('Adult');\n} else {\n  console.log('Under 18');\n}",
        "walkthrough": [
          "Step 1: 16 >= 18 is false, so skip the first body.",
          "Step 2: Run else instead; only Under 18 is printed."
        ],
        "output": "Under 18"
      },
      {
        "title": "else if: test in order",
        "environment": "node",
        "language": "javascript",
        "code": "const score = 72;\nif (score >= 90) {\n  console.log('Excellent');\n} else if (score >= 60) {\n  console.log('Pass');\n} else {\n  console.log('Try again');\n}",
        "walkthrough": [
          "Step 1: 72 >= 90 is false; move to the next condition.",
          "Step 2: 72 >= 60 is true; print Pass and skip the final else."
        ],
        "output": "Pass"
      },
      {
        "title": "switch: choose an exact status",
        "environment": "node",
        "language": "javascript",
        "code": "const status = 'paid';\nswitch (status) {\n  case 'new':\n    console.log('Await payment');\n    break;\n  case 'paid':\n    console.log('Prepare order');\n    break;\n  default:\n    console.log('Check status');\n}",
        "walkthrough": [
          "Step 1: The string paid matches the second case.",
          "Step 2: Print Prepare order. break leaves the switch, so default does not run."
        ],
        "output": "Prepare order"
      },
      {
        "title": "for: print 1, 2 and 3",
        "environment": "node",
        "language": "javascript",
        "code": "for (let count = 1; count <= 3; count++) {\n  console.log(count);\n}",
        "walkthrough": [
          "Step 1: Initialize count to 1 once.",
          "Step 2: Check true, print 1, then update to 2; repeat for 2 and 3.",
          "Step 3: The update makes count 4. The next condition is false, so no fourth line prints."
        ],
        "output": "1\n2\n3"
      },
      {
        "title": "while: check before each turn",
        "environment": "node",
        "language": "javascript",
        "code": "let count = 1;\nwhile (count <= 2) {\n  console.log(count);\n  count++;\n}",
        "walkthrough": [
          "Step 1: With count 1, the condition is true; print 1 and increment.",
          "Step 2: With count 2, print 2 and increment.",
          "Step 3: With count 3, the condition is false; stop."
        ],
        "output": "1\n2"
      },
      {
        "title": "do...while: run once even when the condition fails",
        "environment": "node",
        "language": "javascript",
        "code": "let count = 5;\ndo {\n  console.log(count);\n  count++;\n} while (count < 3);",
        "walkthrough": [
          "Step 1: Run the body before any condition check; print 5.",
          "Step 2: Increment to 6, then check 6 < 3. It is false, so stop after one turn."
        ],
        "output": "5"
      },
      {
        "title": "break: stop the whole loop",
        "environment": "node",
        "language": "javascript",
        "code": "for (let count = 1; count <= 5; count++) {\n  if (count === 3) break;\n  console.log(count);\n}",
        "walkthrough": [
          "Step 1: Counts 1 and 2 reach the log.",
          "Step 2: At count 3, break exits before logging; counts 4 and 5 are never visited."
        ],
        "output": "1\n2"
      },
      {
        "title": "continue: skip only this turn",
        "environment": "node",
        "language": "javascript",
        "code": "for (let count = 1; count <= 4; count++) {\n  if (count === 2) continue;\n  console.log(count);\n}",
        "walkthrough": [
          "Step 1: Count 1 prints normally.",
          "Step 2: At 2, continue skips the log but still runs count++, making 3.",
          "Step 3: Counts 3 and 4 print; the loop stops at 5. Removing continue would visibly add a 2 line."
        ],
        "output": "1\n3\n4"
      },
      {
        "title": "for...of: read each value",
        "environment": "node",
        "language": "javascript",
        "code": "const names = ['Asha', 'Ravi'];\nfor (const name of names) {\n  console.log(name);\n}",
        "walkthrough": [
          "Step 1: names is a list with two values.",
          "Step 2: The first turn gives name the value Asha; the second gives it Ravi.",
          "Step 3: No manual index is needed; stop when there are no more values."
        ],
        "output": "Asha\nRavi"
      },
      {
        "title": "Later: read an object's own keys",
        "environment": "node",
        "language": "javascript",
        "code": "const user = { name: 'Asha', city: 'Pune' };\nfor (const key in user) {\n  if (Object.hasOwn(user, key)) {\n    console.log(key + ': ' + user[key]);\n  }\n}",
        "walkthrough": [
          "Step 1: After the Objects lesson, revisit how key receives property names.",
          "Step 2: Object.hasOwn keeps directly stored properties; user[key] reads each matching value."
        ],
        "output": "name: Asha\ncity: Pune"
      }
    ],
    "keyPoints": [
      "Use if/else for decisions and switch for exact options.",
      "Trace setup, check, body and update for each for loop.",
      "while can run zero times; do...while runs at least once.",
      "break ends the loop; continue skips the remaining body.",
      "Read for...in after learning objects and prototypes."
    ],
    "commonMistakes": [
      "Using = to assign when you meant === to compare.",
      "Using <= when < is needed, causing one extra turn.",
      "Skipping a while-loop update with continue.",
      "Forgetting break when switch fallthrough is not intended."
    ],
    "links": [
      {
        "title": "Loops: while and for",
        "url": "https://javascript.info/while-for",
        "kind": "article",
        "language": "English",
        "why": "It introduces loop forms with short, concrete examples."
      }
    ]
  },
  {
    "topicId": "js-functions",
    "summary": "Define a small function, call it, supply arguments and return a value. Learn alternate function forms only after that basic flow is clear.",
    "syntax": [
      {
        "title": "Define and call",
        "language": "javascript",
        "code": "function add(left, right) {\n  return left + right;\n}\nconst sum = add(2, 3);",
        "parts": [
          {
            "part": "left, right",
            "meaning": "Parameters receiving the caller's argument values."
          },
          {
            "part": "return left + right",
            "meaning": "Send the computed value back and end this call."
          },
          {
            "part": "add(2, 3)",
            "meaning": "Call the function with two arguments."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "1. Define, then call",
        "points": [
          "A function groups reusable instructions. function greet() { ... } defines the instructions; greet() calls them and runs the body.",
          "Parentheses after a function name mean call it. Without parentheses, the name refers to the function value, which can be stored or passed elsewhere."
        ]
      },
      {
        "heading": "2. Parameters receive arguments",
        "points": [
          "In function greet(name), name is a parameter: a local name for incoming data. In greet(\"Asha\"), Asha is the argument supplied by the caller.",
          "Each call receives its own parameter values. Supply two arguments for two parameters, in the same order. An omitted argument normally gives that parameter undefined."
        ]
      },
      {
        "heading": "3. Return a value",
        "points": [
          "return ends the current call and sends a value to its caller. The caller can store that result in a variable.",
          "console.log displays something; it does not replace returning it. A function without an explicit return value produces undefined.",
          "An early return exits before later statements in that function. It does not end the whole program."
        ]
      },
      {
        "heading": "4. Expressions and arrows",
        "points": [
          "A function expression stores a function value in a variable. An arrow is a shorter expression form; it is not needed for the first examples.",
          "An arrow expression such as number => number * 2 returns its expression automatically. An arrow with a braces body needs return to supply a result.",
          "Arrow functions have different this and arguments behaviour. Revisit that in the this lesson rather than using arrows as a universal replacement."
        ]
      },
      {
        "heading": "5. Defaults, then rest",
        "points": [
          "A default parameter supplies a value when its argument is omitted or undefined. null is a supplied value, so it does not use the default.",
          "A rest parameter collects extra arguments into an array and must come last. The last example totals that list with a familiar loop, not an array method you have not learned yet."
        ]
      }
    ],
    "terms": [
      {
        "term": "function declaration",
        "meaning": "A named function created with the function keyword."
      },
      {
        "term": "function expression",
        "meaning": "A function used as a value, often assigned to a variable."
      },
      {
        "term": "parameter",
        "meaning": "A named input in a function definition."
      },
      {
        "term": "argument",
        "meaning": "A value passed when calling a function."
      },
      {
        "term": "default parameter",
        "meaning": "A parameter value used when the argument is undefined or missing."
      },
      {
        "term": "rest parameter",
        "meaning": "A final parameter that gathers remaining arguments into an array."
      }
    ],
    "examples": [
      {
        "title": "Define and call",
        "environment": "node",
        "language": "javascript",
        "code": "function greet() {\n  console.log('Hello');\n}\ngreet();",
        "walkthrough": [
          "Step 1: Defining greet does not execute its body.",
          "Step 2: greet() enters the body and prints Hello."
        ],
        "output": "Hello"
      },
      {
        "title": "Supply a parameter",
        "environment": "node",
        "language": "javascript",
        "code": "function greet(name) {\n  console.log('Hello, ' + name);\n}\ngreet('Asha');\ngreet('Ravi');",
        "walkthrough": [
          "Step 1: The first call supplies Asha to name.",
          "Step 2: The second call supplies Ravi; each call runs independently."
        ],
        "output": "Hello, Asha\nHello, Ravi"
      },
      {
        "title": "Return and store a result",
        "environment": "node",
        "language": "javascript",
        "code": "function add(left, right) {\n  return left + right;\n}\nconst result = add(2, 3);\nconsole.log(result);",
        "walkthrough": [
          "Step 1: The parameters receive 2 and 3.",
          "Step 2: return supplies 5 to the caller; result stores it.",
          "Step 3: The caller logs the returned value."
        ],
        "output": "5"
      },
      {
        "title": "Logging is not returning",
        "environment": "node",
        "language": "javascript",
        "code": "function show() {\n  console.log('Hello');\n}\nconst result = show();\nconsole.log(result);",
        "walkthrough": [
          "Step 1: show logs Hello inside the function.",
          "Step 2: There is no return value, so result becomes undefined."
        ],
        "output": "Hello\nundefined"
      },
      {
        "title": "A function expression",
        "environment": "node",
        "language": "javascript",
        "code": "const add = function (left, right) {\n  return left + right;\n};\nconsole.log(add(2, 3));",
        "walkthrough": [
          "Step 1: Create a function and assign it to add.",
          "Step 2: Call it after that assignment; it returns 5."
        ],
        "output": "5"
      },
      {
        "title": "Arrow expression versus braces",
        "environment": "node",
        "language": "javascript",
        "code": "const double = number => number * 2;\nconst triple = number => {\n  return number * 3;\n};\nconsole.log(double(4));\nconsole.log(triple(4));",
        "walkthrough": [
          "Step 1: The expression body automatically returns 8.",
          "Step 2: The braces body explicitly returns 12."
        ],
        "output": "8\n12"
      },
      {
        "title": "Defaults replace undefined, not null",
        "environment": "node",
        "language": "javascript",
        "code": "function choose(name = 'Guest') {\n  return name;\n}\nconsole.log(choose());\nconsole.log(choose(undefined));\nconsole.log(choose(null));",
        "walkthrough": [
          "Step 1: No argument and an undefined argument both use Guest.",
          "Step 2: The explicit null is returned unchanged."
        ],
        "output": "Guest\nGuest\nnull"
      },
      {
        "title": "Rest collects several numbers",
        "environment": "node",
        "language": "javascript",
        "code": "function total(...numbers) {\n  let sum = 0;\n  for (const number of numbers) {\n    sum += number;\n  }\n  return sum;\n}\nconsole.log(total(2, 3, 4));",
        "walkthrough": [
          "Step 1: The rest parameter collects [2, 3, 4].",
          "Step 2: The loop changes sum from 0 to 2, then 5, then 9.",
          "Step 3: Return the final total to the log."
        ],
        "output": "9"
      }
    ],
    "keyPoints": [
      "A definition creates a function; a call executes it.",
      "Parameters are names; arguments are supplied values.",
      "Return sends a result; logging only displays it.",
      "Default parameters handle undefined; rest collects extra arguments."
    ],
    "commonMistakes": [
      "Passing function() when an API needs the function value.",
      "Forgetting return in an arrow braces body.",
      "Confusing logging with returning.",
      "Using rest before another parameter."
    ],
    "links": [
      {
        "title": "Functions",
        "url": "https://javascript.info/function-basics",
        "kind": "article",
        "language": "English",
        "why": "It begins with declarations and parameters in plain steps."
      }
    ]
  },
  {
    "topicId": "js-objects",
    "summary": "Start with a small record, read and change its properties, then learn shorthand and names chosen from variables.",
    "syntax": [
      {
        "title": "Create and read",
        "language": "javascript",
        "code": "const user = { name: 'Asha' };\nuser.name;\nuser['name'];",
        "parts": [
          {
            "part": "name:",
            "meaning": "A property key followed by its value."
          },
          {
            "part": "user.name",
            "meaning": "Read the property literally called name."
          },
          {
            "part": "user['name']",
            "meaning": "Read a property using the bracket expression."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "1. Create a record",
        "points": [
          "An object groups related values. In { name: 'Asha', age: 25 }, name and age are property keys; Asha and 25 are their values.",
          "Braces create the object, a colon separates each key from its value, and commas separate properties. A variable such as user refers to that object."
        ]
      },
      {
        "heading": "2. Read with a dot or brackets",
        "points": [
          "user.name reads the property literally called name. user['name'] reads the same property using text inside brackets.",
          "If const key = 'name', user[key] reads name, but user.key looks for a property literally called key. A missing property gives undefined.",
          "Use brackets for dynamic names or names such as 'home-city'. You cannot write user.home-city to read that one key."
        ]
      },
      {
        "heading": "3. Add, change and remove",
        "points": [
          "Assign user.city to add a property or replace its current value. delete user.city removes that property.",
          "const prevents reassigning user to another object; it does not prevent changing user.name. Two variables can refer to the same object and see the same changes."
        ]
      },
      {
        "heading": "4. Shorter creation forms",
        "points": [
          "When const name = 'Asha', { name } is shorthand for { name: name }. Expand the long form in your head first.",
          "A computed key is chosen while creating an object: if field is 'status', { [field]: 'open' } creates a property named status. This is different from { field: 'open' }.",
          "Learn destructuring and spread in their dedicated lesson. They are not required to create or read a basic object."
        ]
      },
      {
        "heading": "Later: methods and unusual properties",
        "points": [
          "A method is a function stored on an object. Revisit how it uses this after learning ordinary functions.",
          "Ordinary keys are strings or symbols. Some properties cannot be deleted because their configuration forbids it; property descriptors are later detail, not part of basic record editing."
        ]
      }
    ],
    "terms": [
      {
        "term": "object",
        "meaning": "A value that stores related data under keys."
      },
      {
        "term": "property",
        "meaning": "A key and value stored on an object."
      },
      {
        "term": "dot notation",
        "meaning": "Property access written with a dot and known key name."
      },
      {
        "term": "computed key",
        "meaning": "A property key calculated from an expression."
      },
      {
        "term": "shorthand",
        "meaning": "A shorter object syntax that uses a variable name as its property key."
      },
      {
        "term": "reference",
        "meaning": "A route to the same object rather than a separate object copy."
      }
    ],
    "examples": [
      {
        "title": "Create and read a record",
        "environment": "node",
        "language": "javascript",
        "code": "const user = { name: 'Asha', age: 25 };\nconsole.log(user.name);\nconsole.log(user.age);",
        "walkthrough": [
          "Step 1: Create two properties with explicit key: value pairs.",
          "Step 2: Read each known key through user with a dot."
        ],
        "output": "Asha\n25"
      },
      {
        "title": "Dot versus a variable key",
        "environment": "node",
        "language": "javascript",
        "code": "const user = { name: 'Asha', key: 'literal key' };\nconst key = 'name';\nconsole.log(user[key]);\nconsole.log(user.key);",
        "walkthrough": [
          "Step 1: key stores name, so user[key] reads user.name.",
          "Step 2: user.key ignores that variable and reads the property called key."
        ],
        "output": "Asha\nliteral key"
      },
      {
        "title": "A key containing a dash",
        "environment": "node",
        "language": "javascript",
        "code": "const user = { 'home-city': 'Pune' };\nconsole.log(user['home-city']);\nconsole.log(user.missing);",
        "walkthrough": [
          "Step 1: The unusual property name is quoted during creation.",
          "Step 2: Bracket access reads it; reading an absent property returns undefined."
        ],
        "output": "Pune\nundefined"
      },
      {
        "title": "Add, update and delete",
        "environment": "node",
        "language": "javascript",
        "code": "const user = { name: 'Asha' };\nuser.city = 'Pune';\nuser.name = 'Ravi';\nconsole.log(user.name + ': ' + user.city);\ndelete user.city;\nconsole.log(user.city);",
        "walkthrough": [
          "Step 1: Add city, then update the existing name.",
          "Step 2: The const binding still refers to the original object.",
          "Step 3: Deleting city removes it, so the later read gives undefined."
        ],
        "output": "Ravi: Pune\nundefined"
      },
      {
        "title": "Shorthand after the long form",
        "environment": "node",
        "language": "javascript",
        "code": "const name = 'Asha';\nconst longForm = { name: name };\nconst shortForm = { name };\nconsole.log(longForm.name);\nconsole.log(shortForm.name);",
        "walkthrough": [
          "Step 1: Both forms use the variable name as the property value.",
          "Step 2: The shorthand saves repeated text; it does not change the property key."
        ],
        "output": "Asha\nAsha"
      },
      {
        "title": "Computed property during creation",
        "environment": "node",
        "language": "javascript",
        "code": "const field = 'status';\nconst item = { [field]: 'open' };\nconsole.log(item.status);\nconsole.log(item.field);",
        "walkthrough": [
          "Step 1: Evaluate field first: its value is status.",
          "Step 2: The object has status, not a property named field."
        ],
        "output": "open\nundefined"
      },
      {
        "title": "Assignment shares the object",
        "environment": "node",
        "language": "javascript",
        "code": "const first = { name: 'Asha' };\nconst second = first;\nsecond.name = 'Ravi';\nconsole.log(first.name);",
        "walkthrough": [
          "Step 1: second receives a reference to the existing object, not a copy.",
          "Step 2: Editing through second is visible through first too."
        ],
        "output": "Ravi"
      }
    ],
    "keyPoints": [
      "A property has a key and a value.",
      "Dot notation uses a literal name; brackets evaluate an expression.",
      "Shorthand reuses a variable name as its property key.",
      "Computed keys choose the name during creation.",
      "const does not freeze the object."
    ],
    "commonMistakes": [
      "Confusing user.key with user[key].",
      "Using shorthand before declaring the value variable.",
      "Assuming assignment makes an independent copy."
    ],
    "links": [
      {
        "title": "Objects",
        "url": "https://javascript.info/object",
        "kind": "article",
        "language": "English",
        "why": "It uses a cabinet comparison and introduces property access."
      }
    ]
  },
  {
    "topicId": "js-arrays",
    "summary": "Learn array positions first. Then practise one method at a time: transform, select, find, test, combine and sort.",
    "syntax": [
      {
        "title": "Read a position",
        "language": "javascript",
        "code": "const names = ['Asha', 'Ravi'];\nconst first = names[0];",
        "parts": [
          {
            "part": "names[0]",
            "meaning": "Read the first position; indexes start at zero."
          }
        ]
      },
      {
        "title": "One transformation",
        "language": "javascript",
        "code": "const doubled = numbers.map(number => number * 2);",
        "parts": [
          {
            "part": "number => number * 2",
            "meaning": "Receive one item and return its transformed value."
          },
          {
            "part": "doubled",
            "meaning": "A new array containing the callback results."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "1. Store a list and read positions",
        "points": [
          "An array is an ordered list, written with square brackets. Its first index is 0, its next is 1, and so on.",
          "For a simple dense list, length is the number of items. It also counts empty positions in the index range, so an array with gaps or a manually increased length can have fewer present items than its length.",
          "Where an example uses JSON.stringify to print a list or object, it only creates predictable display text. The later JSON lesson explains that conversion; it is not part of how the array method works.",
          "Use items[index] to read or replace a position. push adds at the end and pop removes from the end; both change the original array."
        ]
      },
      {
        "heading": "2. Understand the callback before the methods",
        "points": [
          "A callback is a function passed to a method. In numbers.map(double), pass double without parentheses; map calls it with each item.",
          "The short form number => number * 2 takes one number and returns its double. Expand it to a named function if the arrow is hard to read.",
          "These ordinary array callbacks run synchronously during the method call; callback does not automatically mean asynchronous."
        ]
      },
      {
        "heading": "3. Transform, select or find",
        "points": [
          "map returns one transformed value for each present item in a new array. filter keeps items whose callback returns a truthy result.",
          "find returns the first matching item, not an array. If nothing matches it returns undefined. Keep their return shapes distinct."
        ]
      },
      {
        "heading": "4. Ask yes/no questions",
        "points": [
          "some returns true as soon as one item passes. every returns false as soon as one item fails. Neither needs to visit the remaining items once the answer is decided.",
          "For an empty array, some returns false and every returns true. Neither callback runs because there are no items."
        ]
      },
      {
        "heading": "5. Combine with reduce",
        "points": [
          "reduce passes a running result, called the accumulator, and the current item to a callback. The returned value becomes the next accumulator.",
          "For [2, 3, 4] with initial value 0: total 0 and item 2 return 2; total 2 and item 3 return 5; total 5 and item 4 return 9. Final result: 9.",
          "Supplying an initial value makes an empty array safe: summing [] with 0 returns 0. Without an initial value, reduce uses the first present item and throws if there is no such item."
        ]
      },
      {
        "heading": "6. Sort and notice mutation",
        "points": [
          "sort changes the original array. Without a comparison function, values are compared as strings, so [2, 10, 3] becomes [10, 2, 3].",
          "For ascending numbers use (a, b) => a - b. A negative result orders a before b; positive orders it after b; zero treats them as tied.",
          "map and filter create new outer arrays, but they do not deeply copy contained objects. Their callbacks can still mutate objects if you explicitly write such a change.",
          "After each method is clear, chaining combines steps. Do not start by memorising a chain. Read filter -> map as keep matching items -> transform those items."
        ]
      }
    ],
    "terms": [
      {
        "term": "array",
        "meaning": "An ordered collection of values with numbered indexes."
      },
      {
        "term": "index",
        "meaning": "The zero-based position of an item in an array."
      },
      {
        "term": "callback",
        "meaning": "A function passed to another operation to be called later."
      },
      {
        "term": "accumulator",
        "meaning": "The running combined value used by reduce."
      },
      {
        "term": "mutate",
        "meaning": "To change an existing array or object."
      },
      {
        "term": "compare function",
        "meaning": "A function that tells sort how two items should be ordered."
      }
    ],
    "examples": [
      {
        "title": "Read and update a list",
        "environment": "node",
        "language": "javascript",
        "code": "const names = ['Asha', 'Ravi'];\nconsole.log(names[0]);\nconsole.log(names.length);\nnames[1] = 'Mina';\nnames.push('Lee');\nconsole.log(JSON.stringify(names));",
        "walkthrough": [
          "Step 1: Index 0 reads the first item; length is 2.",
          "Step 2: Replace index 1 and push a new final item. The same array changes."
        ],
        "output": "Asha\n2\n[\"Asha\",\"Mina\",\"Lee\"]"
      },
      {
        "title": "map with a named callback",
        "environment": "node",
        "language": "javascript",
        "code": "const numbers = [1, 2, 3];\nfunction double(number) {\n  return number * 2;\n}\nconst doubled = numbers.map(double);\nconsole.log(JSON.stringify(doubled));\nconsole.log(JSON.stringify(numbers));",
        "walkthrough": [
          "Step 1: map calls double(1), double(2), then double(3).",
          "Step 2: The returned values 2, 4 and 6 form the new array.",
          "Step 3: The original numbers stay unchanged."
        ],
        "output": "[2,4,6]\n[1,2,3]"
      },
      {
        "title": "filter keeps matching values",
        "environment": "node",
        "language": "javascript",
        "code": "const scores = [45, 72, 91];\nconst passing = scores.filter(score => score >= 60);\nconsole.log(JSON.stringify(passing));",
        "walkthrough": [
          "Step 1: 45 >= 60 is false, so omit 45.",
          "Step 2: 72 and 91 pass the condition; keep their original values."
        ],
        "output": "[72,91]"
      },
      {
        "title": "find returns one value or undefined",
        "environment": "node",
        "language": "javascript",
        "code": "const scores = [45, 72, 91];\nconsole.log(scores.find(score => score >= 60));\nconsole.log(scores.find(score => score > 100));",
        "walkthrough": [
          "Step 1: Stop at the first passing value, 72.",
          "Step 2: The second search has no match, so it returns undefined."
        ],
        "output": "72\nundefined"
      },
      {
        "title": "some asks whether any item passes",
        "environment": "node",
        "language": "javascript",
        "code": "console.log([45, 72].some(score => score >= 60));\nconsole.log([10, 20].some(score => score >= 60));\nconsole.log([].some(score => score >= 60));",
        "walkthrough": [
          "Step 1: The first list contains one passing score.",
          "Step 2: The other lists have no passing score; an empty list also returns false."
        ],
        "output": "true\nfalse\nfalse"
      },
      {
        "title": "every asks whether all items pass",
        "environment": "node",
        "language": "javascript",
        "code": "console.log([72, 91].every(score => score >= 60));\nconsole.log([45, 72].every(score => score >= 60));\nconsole.log([].every(score => score >= 60));",
        "walkthrough": [
          "Step 1: Both scores pass in the first list; 45 fails in the second.",
          "Step 2: The empty list has no failing item, so every returns true."
        ],
        "output": "true\nfalse\ntrue"
      },
      {
        "title": "reduce traces a running total",
        "environment": "node",
        "language": "javascript",
        "code": "const numbers = [2, 3, 4];\nconst sum = numbers.reduce((total, number) => {\n  console.log(total + ' + ' + number);\n  return total + number;\n}, 0);\nconsole.log('sum: ' + sum);\nconsole.log([].reduce((total, number) => total + number, 0));",
        "walkthrough": [
          "Step 1: The supplied 0 is the first total.",
          "Step 2: Return 2, then 5, then 9; each returned result becomes the next total.",
          "Step 3: With no items, the initial 0 is returned without calling the callback."
        ],
        "output": "0 + 2\n2 + 3\n5 + 4\nsum: 9\n0"
      },
      {
        "title": "sort strings versus numeric order",
        "environment": "node",
        "language": "javascript",
        "code": "const defaultOrder = [2, 10, 3];\ndefaultOrder.sort();\nconst numericOrder = [2, 10, 3];\nconst result = numericOrder.sort((a, b) => a - b);\nconsole.log(JSON.stringify(defaultOrder));\nconsole.log(JSON.stringify(numericOrder));\nconsole.log(result === numericOrder);",
        "walkthrough": [
          "Step 1: Default sort compares text forms: 10 comes before 2.",
          "Step 2: The numeric comparator orders by numeric difference.",
          "Step 3: sort returns the same array it changed, not a new array."
        ],
        "output": "[10,2,3]\n[2,3,10]\ntrue"
      },
      {
        "title": "After the individual methods: chain two steps",
        "environment": "node",
        "language": "javascript",
        "code": "const scores = [45, 72, 91];\nconst messages = scores\n  .filter(score => score >= 60)\n  .map(score => 'Pass: ' + score);\nconsole.log(JSON.stringify(messages));",
        "walkthrough": [
          "Step 1: filter first produces [72, 91].",
          "Step 2: map then converts each retained number into a message."
        ],
        "output": "[\"Pass: 72\",\"Pass: 91\"]"
      }
    ],
    "keyPoints": [
      "map transforms; filter keeps matching items.",
      "find returns one item; some and every return booleans.",
      "reduce passes each returned result to the next callback.",
      "sort mutates the source; numeric order needs a comparator.",
      "A new array does not imply deeply copied items."
    ],
    "commonMistakes": [
      "Ignoring the return value of map or filter.",
      "Expecting find to return an array.",
      "Forgetting the empty-array case with reduce.",
      "Assuming default sort compares numbers numerically."
    ],
    "links": [
      {
        "title": "Array methods",
        "url": "https://javascript.info/array-methods",
        "kind": "article",
        "language": "English",
        "why": "It groups common methods with concise runnable examples."
      }
    ]
  },
  {
    "topicId": "js-strings-numbers",
    "summary": "Strings are text values and numbers are numeric values. Template literals make text with inserted values easier to write.",
    "syntax": [
      {
        "title": "Interpolation, parsing and formatting",
        "language": "javascript",
        "code": "const text = `${prefix}${expression}${suffix}`;\nconst number = Number(input);\nconst integer = parseInt(input, radix);\nconst formatted = number.toFixed(digits);",
        "parts": [
          {
            "part": "`${prefix}${expression}${suffix}`",
            "meaning": "A template literal interpolating three expressions into a string."
          },
          {
            "part": "Number(input)",
            "meaning": "Converts the entire input to a number, possibly NaN."
          },
          {
            "part": "parseInt(input, radix)",
            "meaning": "Parses an integer prefix after converting input to a string; returns NaN when no valid prefix exists."
          },
          {
            "part": "radix",
            "meaning": "The integer base, normally supplied explicitly as 10 for decimal input."
          },
          {
            "part": "number.toFixed(digits)",
            "meaning": "Returns a string with fixed decimal places for finite numbers below magnitude 10 to the power 21."
          },
          {
            "part": "digits",
            "meaning": "The number of decimal places, from 0 through 100."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Text and quantities",
        "points": [
          "A string is text, such as a name or message. Write it inside single quotes, double quotes, or backticks.",
          "A number is a value used for arithmetic, such as 12 or 3.5. Unlike some languages, JavaScript uses one number type for ordinary whole and decimal numbers.",
          "Think of a string as words on a label and a number as items in a box. Mixing their jobs can give a surprising result."
        ]
      },
      {
        "heading": "Making strings",
        "points": [
          "Single and double quotes both create ordinary strings. Choose one style consistently, and use the other inside it when that makes a quote easier to read.",
          "A template literal is a string wrapped in backticks. It can insert an expression, meaning code that produces a value, inside ${...}.",
          "Template literals can also contain line breaks. In the later code, the template literal puts the numeric total into a clear message."
        ]
      },
      {
        "heading": "Doing arithmetic",
        "points": [
          "The + operator adds two numbers, but it joins text when a string is involved. For example, '2' + 3 produces the string '23'.",
          "The -, *, /, and % operators try to turn suitable text into numbers. Still, explicit conversion is clearer when data arrives as text.",
          "Number(text) converts numeric-looking text to a number. Number('tea') produces NaN, a special number value meaning the numeric result is not valid."
        ]
      },
      {
        "heading": "Useful habits",
        "points": [
          "Use Number for text from forms, files, or other outside input before calculating. Check important input because an invalid conversion can spread NaN through later arithmetic.",
          "Use String(value) when you deliberately need text. Template interpolation also converts its inserted value to text for the resulting message.",
          "Numbers are floating-point values, which means some decimal calculations are not exact in binary. For money, keep the smallest unit as whole numbers when exact cents matter."
        ]
      }
    ],
    "terms": [
      {
        "term": "string",
        "meaning": "A JavaScript value that holds text."
      },
      {
        "term": "number",
        "meaning": "A JavaScript value used for ordinary numeric calculations."
      },
      {
        "term": "template literal",
        "meaning": "A backtick string that can insert expressions with ${...}."
      },
      {
        "term": "expression",
        "meaning": "Code that evaluates to a value."
      },
      {
        "term": "NaN",
        "meaning": "A number value that represents an invalid numeric result."
      }
    ],
    "examples": [
      {
        "title": "Insert a name",
        "environment": "node",
        "code": "const name = 'Ada';\nconsole.log(`Hello, ${name}!`);",
        "walkthrough": [
          "Step 1: name stores the string Ada.",
          "Step 2: The template literal inserts name and console.log prints the completed text.",
          "Step 3: The output is Hello, Ada!."
        ],
        "output": "Hello, Ada!"
      },
      {
        "title": "Calculate a total",
        "environment": "node",
        "code": "const priceText = '12.50';\nconst quantity = 2;\nconst price = Number(priceText);\nconst total = price * quantity;\nconsole.log(`Total: ${total}`);",
        "walkthrough": [
          "Step 1: priceText stores a price as text.",
          "Step 2: quantity stores the numeric count.",
          "Step 3: Number converts the text price to the number 12.5.",
          "Step 4: Multiplication calculates total as 25.",
          "Step 5: The template literal prints a readable total.",
          "Step 6: The output is Total: 25."
        ],
        "output": "Total: 25"
      }
    ],
    "keyPoints": [
      "Strings hold text and numbers support arithmetic.",
      "Backticks create template literals.",
      "${...} inserts an expression into a template literal.",
      "+ can join text instead of adding.",
      "Convert outside numeric text before calculations."
    ],
    "commonMistakes": [
      "Expecting '2' + 3 to equal 5.",
      "Using a decimal calculation as exact money without considering floating-point rounding.",
      "Forgetting that Number can produce NaN for invalid text."
    ],
    "links": [
      {
        "title": "Strings",
        "url": "https://javascript.info/string",
        "kind": "article",
        "language": "English",
        "why": "It introduces quotes, backticks, and common string operations with small examples."
      }
    ]
  },
  {
    "topicId": "js-destructuring-spread",
    "summary": "Learn three separate operations: destructuring reads selected values, spread expands values into a new place, and rest collects what remains.",
    "syntax": [
      {
        "title": "Take values out",
        "language": "javascript",
        "code": "const [first, second] = colors;\nconst { name } = user;",
        "parts": [
          {
            "part": "[first, second]",
            "meaning": "New variables receiving values by array position."
          },
          {
            "part": "{ name }",
            "meaning": "A new variable receiving the property with that name."
          }
        ]
      },
      {
        "title": "Expand versus collect",
        "language": "javascript",
        "code": "const copy = [...values];\nconst [first, ...others] = values;",
        "parts": [
          {
            "part": "[...values]",
            "meaning": "Spread expands values into a new array."
          },
          {
            "part": "...others",
            "meaning": "Rest gathers values after the first into a new array."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "1. Array destructuring uses positions",
        "points": [
          "Start with ordinary access: const first = colors[0]. Destructuring writes the same selection as const [first] = colors.",
          "Names inside [] are new variables. Position determines which value they receive. A comma can skip a position."
        ]
      },
      {
        "heading": "2. Object destructuring uses keys",
        "points": [
          "const { name } = user reads user.name into a local variable called name. It does not remove that property from user.",
          "In const { name: displayName } = user, name is the source key and displayName is the new variable. Unlike a normal object literal, this colon renames the variable.",
          "Defaults such as { theme = \"light\" } apply only when the value is undefined, not null. Learn selection first, then renaming, then defaults."
        ]
      },
      {
        "heading": "3. Spread expands into a destination",
        "points": [
          "[...numbers] makes a new outer array by taking values from numbers. {...user} makes a new outer object by copying its own enumerable properties.",
          "In {...user, city: \"Delhi\"}, later properties overwrite earlier properties of the same name. Reversing their order can overwrite your change.",
          "These copies are shallow: nested objects remain shared. A small nested example below makes that visible instead of promising a deep copy.",
          "Spread in a call, add(...numbers), supplies each array value as an individual argument. This is expansion, not collection."
        ]
      },
      {
        "heading": "4. Rest collects at a destination variable",
        "points": [
          "In const [first, ...others] = list, first receives the first value and others receives a new array of the remaining values.",
          "In const { name, ...details } = user, details collects the remaining own enumerable properties.",
          "In function total(...numbers), the rest parameter collects supplied arguments into an array. It must be the final parameter.",
          "The dots look identical: spread expands an existing value, while rest collects incoming or remaining values. Read the surrounding syntax to tell which job is happening."
        ]
      }
    ],
    "terms": [
      {
        "term": "destructuring",
        "meaning": "Syntax that assigns selected array or object values to variables."
      },
      {
        "term": "spread syntax",
        "meaning": "Three dots that expand a value into separate values or properties."
      },
      {
        "term": "rest syntax",
        "meaning": "Three dots that collect remaining values into an array or object."
      },
      {
        "term": "iterable",
        "meaning": "A value, such as an array or string, that can provide items one at a time."
      },
      {
        "term": "shallow copy",
        "meaning": "A new outer container that still shares nested objects with the original."
      }
    ],
    "examples": [
      {
        "title": "Array access before destructuring",
        "environment": "node",
        "language": "javascript",
        "code": "const colors = ['red', 'blue'];\nconst firstByIndex = colors[0];\nconst [first, second] = colors;\nconsole.log(firstByIndex);\nconsole.log(first + ', ' + second);",
        "walkthrough": [
          "Step 1: Index access reads red.",
          "Step 2: Destructuring assigns red to first and blue to second, by position."
        ],
        "output": "red\nred, blue"
      },
      {
        "title": "Object selection then renaming",
        "environment": "node",
        "language": "javascript",
        "code": "const user = { name: 'Asha', age: 25 };\nconst { name } = user;\nconst { name: displayName } = user;\nconsole.log(name);\nconsole.log(displayName);\nconsole.log(user.name);",
        "walkthrough": [
          "Step 1: Both patterns read the name property.",
          "Step 2: displayName is a new local variable; the source object still has name."
        ],
        "output": "Asha\nAsha\nAsha"
      },
      {
        "title": "Defaults: undefined versus null",
        "environment": "node",
        "language": "javascript",
        "code": "const { theme = 'light' } = {};\nconst { theme: selected = 'light' } = { theme: null };\nconsole.log(theme);\nconsole.log(selected);",
        "walkthrough": [
          "Step 1: The missing theme is undefined, so use light.",
          "Step 2: The explicit null is retained; it does not trigger the default."
        ],
        "output": "light\nnull"
      },
      {
        "title": "Spread copies and extends an array",
        "environment": "node",
        "language": "javascript",
        "code": "const original = [1, 2];\nconst copy = [...original, 3];\nconsole.log(JSON.stringify(original));\nconsole.log(JSON.stringify(copy));",
        "walkthrough": [
          "Step 1: Expand the two original values into a new array, then add 3.",
          "Step 2: The original array remains unchanged."
        ],
        "output": "[1,2]\n[1,2,3]"
      },
      {
        "title": "Object spread: later property wins",
        "environment": "node",
        "language": "javascript",
        "code": "const user = { name: 'Asha', city: 'Pune' };\nconst moved = { ...user, city: 'Delhi' };\nconsole.log(user.city);\nconsole.log(moved.city);",
        "walkthrough": [
          "Step 1: Copy the properties first.",
          "Step 2: The later city value replaces only the new object's city."
        ],
        "output": "Pune\nDelhi"
      },
      {
        "title": "Shallow copy still shares nested objects",
        "environment": "node",
        "language": "javascript",
        "code": "const original = { address: { city: 'Pune' } };\nconst copy = { ...original };\ncopy.address.city = 'Delhi';\nconsole.log(original.address.city);\nconsole.log(copy.address === original.address);",
        "walkthrough": [
          "Step 1: Only the outer object is copied.",
          "Step 2: Both address properties point to the same nested object, so the edit is shared."
        ],
        "output": "Delhi\ntrue"
      },
      {
        "title": "Array rest collects the remaining items",
        "environment": "node",
        "language": "javascript",
        "code": "const [first, ...others] = ['email', 'review', 'ship'];\nconsole.log(first);\nconsole.log(JSON.stringify(others));",
        "walkthrough": [
          "Step 1: first receives the item at index zero.",
          "Step 2: Rest collects the later two items into a new array."
        ],
        "output": "email\n[\"review\",\"ship\"]"
      },
      {
        "title": "Object rest collects remaining properties",
        "environment": "node",
        "language": "javascript",
        "code": "const { name, ...details } = { name: 'Asha', age: 25, city: 'Pune' };\nconsole.log(name);\nconsole.log(JSON.stringify(details));",
        "walkthrough": [
          "Step 1: Select name into its own variable.",
          "Step 2: Collect age and city into details; the source is not changed."
        ],
        "output": "Asha\n{\"age\":25,\"city\":\"Pune\"}"
      },
      {
        "title": "Function rest collects; call spread expands",
        "environment": "node",
        "language": "javascript",
        "code": "function total(...numbers) {\n  let sum = 0;\n  for (const number of numbers) sum += number;\n  return sum;\n}\nconst values = [2, 3];\nconsole.log(total(2, 3));\nconsole.log(total(...values));",
        "walkthrough": [
          "Step 1: The rest parameter gathers arguments into numbers.",
          "Step 2: The loop totals the collected numbers.",
          "Step 3: At the second call, spread expands values into the same two arguments."
        ],
        "output": "5\n5"
      }
    ],
    "keyPoints": [
      "Destructure arrays by position and objects by property name.",
      "Renaming changes the local variable, not the source key.",
      "Defaults replace undefined, not null.",
      "Spread expands; rest collects.",
      "Spread copies only the outer container."
    ],
    "commonMistakes": [
      "Mixing up a property name with the renamed variable.",
      "Expecting spread to copy nested objects.",
      "Putting a rest parameter before another parameter.",
      "Placing an overriding property before the spread that overwrites it."
    ],
    "links": [
      {
        "title": "Destructuring assignment",
        "url": "https://javascript.info/destructuring-assignment",
        "kind": "article",
        "language": "English",
        "why": "It builds array and object unpacking from short examples."
      }
    ]
  },
  {
    "topicId": "js-optional-nullish",
    "summary": "Optional chaining safely stops a property lookup when a needed value is null or undefined. Nullish coalescing supplies a fallback only for those two missing values.",
    "syntax": [
      {
        "title": "Optional access and a nullish default",
        "language": "javascript",
        "code": "const propertyValue = obj?.prop;\nconst callResult = obj?.method?.();\nconst firstItem = arr?.[0];\nconst selected = value ?? fallback;",
        "parts": [
          {
            "part": "obj?.prop",
            "meaning": "Returns undefined when obj is null or undefined; otherwise reads prop."
          },
          {
            "part": "obj?.method?.()",
            "meaning": "Returns undefined for a nullish object or method; otherwise calls the method with obj as this."
          },
          {
            "part": "arr?.[0]",
            "meaning": "Returns undefined for a nullish array; otherwise reads index zero."
          },
          {
            "part": "value ?? fallback",
            "meaning": "Evaluates and returns fallback only when value is null or undefined."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Missing data",
        "points": [
          "null is an intentional value meaning no object or value is present. undefined usually means a property was not found or no value was assigned.",
          "Trying to read a property through null or undefined throws an error. This commonly happens when optional data is absent.",
          "Think of nested data as a set of doors. Opening a door that is not there fails, so code needs a safe way to stop."
        ]
      },
      {
        "heading": "Optional chaining",
        "points": [
          "Optional chaining uses ?., as in user?.address. It returns undefined instead of throwing when the value immediately before ?. is null or undefined.",
          "It can safely read a property, call an optional method with method?.(), or use a computed property with object?.[key]. It does not make an undeclared variable safe.",
          "Optional chaining only protects the part where you write it. user?.address.street can still fail if address is missing, so write user?.address?.street."
        ]
      },
      {
        "heading": "A precise fallback",
        "points": [
          "Nullish coalescing uses ?? to choose a fallback. It returns its right side only when its left side is null or undefined.",
          "This differs from ||, which falls back for every falsy value, including 0, false, and an empty string. Those can be meaningful settings that should stay.",
          "Use parentheses when combining ?? with && or || because JavaScript does not allow mixing them without clear grouping."
        ]
      },
      {
        "heading": "Use them carefully",
        "points": [
          "Optional chaining is for genuinely optional data, not for hiding a required-data bug. Validate required input near where it enters the program.",
          "The result of a failed optional chain is undefined, so ?? can give that missing result a display value. In the code, the absent door leads to the fallback street.",
          "Do not assign through an optional chain, such as user?.name = 'A'. The chain is for safely reading or conditionally calling, not creating a missing object."
        ]
      }
    ],
    "terms": [
      {
        "term": "nullish",
        "meaning": "Specifically null or undefined."
      },
      {
        "term": "optional chaining",
        "meaning": "The ?. syntax that safely stops on a nullish value."
      },
      {
        "term": "nullish coalescing",
        "meaning": "The ?? operator that chooses a fallback for null or undefined."
      },
      {
        "term": "fallback",
        "meaning": "A value used when the preferred value is missing."
      },
      {
        "term": "falsy",
        "meaning": "A value that behaves like false in a condition, such as 0 or an empty string."
      }
    ],
    "examples": [
      {
        "title": "Safe missing property",
        "environment": "node",
        "code": "const user = {};\nconsole.log(user.profile?.name);",
        "walkthrough": [
          "Step 1: user is an object with no profile property.",
          "Step 2: Optional chaining sees undefined before the next property and prints undefined instead of throwing.",
          "Step 3: The output is undefined."
        ],
        "output": "undefined"
      },
      {
        "title": "Keep a zero setting",
        "environment": "node",
        "code": "const settings = { retries: 0, user: {} };\nconst retries = settings.retries ?? 3;\nconst city = settings.user.address?.city ?? 'Unknown';\nconsole.log(`Retries: ${retries}`);\nconsole.log(`City: ${city}`);",
        "walkthrough": [
          "Step 1: settings has a valid zero and a user without address.",
          "Step 2: ?? keeps 0 because it is not nullish.",
          "Step 3: Optional chaining produces undefined for the missing address, then ?? chooses Unknown.",
          "Step 4: The first log prints retries.",
          "Step 5: The second log prints city.",
          "Step 6: The output has the two shown lines."
        ],
        "output": "Retries: 0\nCity: Unknown"
      }
    ],
    "keyPoints": [
      "?. stops only for null or undefined.",
      "Use ?. at every optional link in a nested lookup.",
      "?? preserves 0, false, and empty text.",
      "|| uses a fallback for all falsy values.",
      "Do not use optional chaining to hide required data problems."
    ],
    "commonMistakes": [
      "Using || when zero is a valid setting.",
      "Writing one ?. and expecting later property reads to be safe.",
      "Trying to assign through an optional chain."
    ],
    "links": [
      {
        "title": "Optional chaining '?.'",
        "url": "https://javascript.info/optional-chaining",
        "kind": "article",
        "language": "English",
        "why": "It explains safe nested access with focused examples."
      }
    ]
  },
  {
    "topicId": "js-modules",
    "summary": "A module is a file that shares selected code with other files. ES modules use import and export, while CommonJS uses require and module.exports.",
    "syntax": [
      {
        "title": "ES module exports",
        "language": "javascript",
        "code": "export const namedValue = initialValue;\nexport default function defaultFunction(input) {\n  /* function body */\n}",
        "parts": [
          {
            "part": "export const namedValue",
            "meaning": "Declares a value available to named imports."
          },
          {
            "part": "initialValue",
            "meaning": "The expression initializing the exported binding."
          },
          {
            "part": "export default function defaultFunction(input)",
            "meaning": "Declares the module default export as a function receiving input."
          }
        ]
      },
      {
        "title": "ES module imports",
        "language": "javascript",
        "code": "import defaultFunction from './module.js';\nimport { namedValue as localValue } from './module.js';",
        "parts": [
          {
            "part": "import defaultFunction",
            "meaning": "Binds the module default export to a local name."
          },
          {
            "part": "'./module.js'",
            "meaning": "The module specifier resolved by the host environment."
          },
          {
            "part": "namedValue as localValue",
            "meaning": "Imports the named export using a different local binding name."
          }
        ]
      },
      {
        "title": "CommonJS export and import",
        "language": "javascript",
        "code": "module.exports = { namedValue, callback };\nconst importedModule = require('./other-module.cjs');",
        "parts": [
          {
            "part": "module.exports",
            "meaning": "The value exposed to consumers of this CommonJS module."
          },
          {
            "part": "{ namedValue, callback }",
            "meaning": "An exported object containing the current value and callback bindings."
          },
          {
            "part": "require('./other-module.cjs')",
            "meaning": "Loads another CommonJS module and returns its exported value."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Why split files",
        "points": [
          "A module is a JavaScript file with one focused job, such as formatting dates or calculating totals. Splitting code keeps large programs easier to read and test.",
          "A module has its own scope, meaning names inside it do not automatically become global names. This avoids unrelated files accidentally changing each other's variables.",
          "Think of modules as labeled drawers. A drawer exposes only the tools another drawer is allowed to use."
        ]
      },
      {
        "heading": "ES modules",
        "points": [
          "ES modules are the language-standard module system. export marks a value that another module may use, and import receives that value.",
          "A named export has a chosen name and is imported inside braces. A default export is one main exported value and can be given a local name by the importer.",
          "ES module imports are static, meaning their locations are known before normal module code runs. Imported bindings are read-only views of the exported value, not copied snapshots."
        ]
      },
      {
        "heading": "CommonJS",
        "points": [
          "CommonJS is a module system commonly used by Node projects. require loads another module, and module.exports chooses what the current file exposes.",
          "CommonJS code can call require during normal execution, so its loading style is more dynamic. It uses an exports object and is not the same syntax as ES modules.",
          "Node supports both systems, but the project configuration and file extension decide how a file is treated. Avoid mixing styles in one file unless a tool specifically supports it."
        ]
      },
      {
        "heading": "Choose clear boundaries",
        "points": [
          "Export the small public interface other files need, rather than every helper. This is like lending only the tool from the labeled drawer, not the entire drawer.",
          "Use relative paths such as './math.js' for your own neighboring ES module files. The exact extension and environment rules matter when running code.",
          "The examples are shown as separate files because modules need files to import from. Their output illustrates the exported function being called after import."
        ]
      }
    ],
    "terms": [
      {
        "term": "module",
        "meaning": "A file that organizes and shares a focused piece of code."
      },
      {
        "term": "export",
        "meaning": "A declaration that makes a module value available to other modules."
      },
      {
        "term": "import",
        "meaning": "A declaration that receives an exported module value."
      },
      {
        "term": "CommonJS",
        "meaning": "A module system using require and module.exports."
      },
      {
        "term": "binding",
        "meaning": "The connection between a variable name and its value."
      }
    ],
    "examples": [
      {
        "title": "A CommonJS value",
        "environment": "node",
        "code": "const path = require('node:path');\nconsole.log(path.basename('/work/note.txt'));",
        "walkthrough": [
          "Step 1: require loads Node's path module into path.",
          "Step 2: basename takes the final part of the file path and console.log prints it.",
          "Step 3: The output is note.txt."
        ],
        "output": "note.txt"
      },
      {
        "title": "Two ES module files",
        "environment": "node",
        "code": "// math.mjs\nexport function double(value) { return value * 2; }\n// app.mjs\nimport { double } from './math.mjs';\nconsole.log(double(6));",
        "walkthrough": [
          "Step 1: math.mjs declares and exports double.",
          "Step 2: double returns twice its received value when called.",
          "Step 3: app.mjs imports the named export from math.mjs.",
          "Step 4: app.mjs calls double with 6 and prints its result.",
          "Step 5: The output is 12."
        ],
        "output": "12"
      }
    ],
    "keyPoints": [
      "Modules isolate their own names.",
      "ES modules use export and import.",
      "Named imports use braces.",
      "CommonJS uses require and module.exports.",
      "Keep each module's public interface small."
    ],
    "commonMistakes": [
      "Expecting module variables to become global.",
      "Mixing require and import without checking the project's module setup.",
      "Forgetting that the ES module example needs separate files."
    ],
    "links": [
      {
        "title": "Modules, introduction",
        "url": "https://javascript.info/modules-intro",
        "kind": "article",
        "language": "English",
        "why": "It introduces module files and import/export before advanced details."
      }
    ]
  },
  {
    "topicId": "js-closures",
    "summary": "An inner function can keep using variables from its creation scope. Trace the outer call, returned function and later reads before learning loop and stale-value cases.",
    "explanation": [
      {
        "heading": "The simple idea",
        "points": [
          "A closure is a function together with access to the variables around it when it was created.",
          "Think of the function as carrying a backpack of routes back to its surrounding variables.",
          "A scope is the part of code where a name can be used; an inner function can look outward into its enclosing scope.",
          "The surrounding place is chosen when the function is created, not from the place that later calls it."
        ]
      },
      {
        "heading": "What it remembers",
        "points": [
          "When a function runs, it reads the current value in its outer variable, not a frozen copy of that value.",
          "If an outer function returns an inner function, the inner function can keep using needed outer variables after the outer call ends.",
          "Each call to an outer function creates its own set of local variables, so two counters can be independent.",
          "The outer data stays reachable while a reachable closure still needs it, then normal memory cleanup can remove it."
        ]
      },
      {
        "heading": "Using the backpack",
        "points": [
          "A function factory is a function that returns another function configured with some data, such as a saved label or limit.",
          "In the counter code, the returned function uses its backpack route to find and change count.",
          "This is useful for private state: outside code cannot directly name a local variable inside the finished outer call.",
          "A closure is useful when a later event needs both a function and the small piece of data that explains its job."
        ]
      },
      {
        "heading": "Loops and old values",
        "points": [
          "A callback is a function saved to run later. A loop may finish before its callbacks run.",
          "With var, loop iterations share one function-scoped variable, so delayed callbacks commonly see its final value.",
          "With let in a for loop, each iteration gets its own loop variable, so delayed callbacks can see 0, 1, and 2.",
          "A stale result can come from retaining an earlier derived value. Compare readOld and readNow below: they close over different variables, not snapshots of one magically frozen variable."
        ]
      }
    ],
    "terms": [
      {
        "term": "closure",
        "meaning": "A function that can access variables from its creation environment."
      },
      {
        "term": "scope",
        "meaning": "The part of code where a name is available."
      },
      {
        "term": "callback",
        "meaning": "A function another operation saves and runs later."
      },
      {
        "term": "function factory",
        "meaning": "A function that returns a configured new function."
      },
      {
        "term": "stale closure",
        "meaning": "A callback that uses a value that is no longer the value you intended."
      }
    ],
    "examples": [
      {
        "title": "Create first, call later",
        "environment": "node",
        "language": "javascript",
        "code": "function makeGreeting(name) {\n  return function () {\n    return 'Hello, ' + name;\n  };\n}\nconst greetAsha = makeGreeting('Asha');\nconsole.log(greetAsha());",
        "walkthrough": [
          "Step 1: Call makeGreeting with name equal to Asha.",
          "Step 2: Return the inner function, without executing its body; greetAsha stores it.",
          "Step 3: The outer call has finished, but greetAsha() can still read that name."
        ],
        "output": "Hello, Asha"
      },
      {
        "title": "Two counters keep separate state",
        "environment": "node",
        "language": "javascript",
        "code": "function makeCounter() {\n  let count = 0;\n  return function () {\n    count += 1;\n    return count;\n  };\n}\nconst first = makeCounter();\nconst second = makeCounter();\nconsole.log(first());\nconsole.log(first());\nconsole.log(second());",
        "walkthrough": [
          "Step 1: Each makeCounter call creates its own count variable.",
          "Step 2: The first returned function updates its count from 0 to 1, then 2.",
          "Step 3: The second returned function starts from its independent 0."
        ],
        "output": "1\n2\n1"
      },
      {
        "title": "Read the variable, not a frozen snapshot",
        "environment": "node",
        "language": "javascript",
        "code": "let count = 0;\nconst read = () => count;\ncount = 3;\nconsole.log(read());",
        "walkthrough": [
          "Step 1: The closure retains access to count, not a frozen copy of zero.",
          "Step 2: The later call reads its current value, 3."
        ],
        "output": "3"
      },
      {
        "title": "Compare shared var with per-iteration let",
        "environment": "node",
        "language": "javascript",
        "code": "const varJobs = [];\nfor (var i = 0; i < 3; i++) {\n  varJobs.push(() => i);\n}\nconst letJobs = [];\nfor (let j = 0; j < 3; j++) {\n  letJobs.push(() => j);\n}\nconsole.log(varJobs.map(job => job()).join(','));\nconsole.log(letJobs.map(job => job()).join(','));",
        "walkthrough": [
          "Step 1: Create the callbacks first; call them only after both loops finish.",
          "Step 2: All var callbacks read the same i, whose final value is 3.",
          "Step 3: Each let iteration gives its callback a different j binding."
        ],
        "output": "3,3,3\n0,1,2"
      },
      {
        "title": "A computed message can go stale",
        "environment": "node",
        "language": "javascript",
        "code": "function createCounter() {\n  let count = 0;\n  const initialMessage = 'Count: ' + count;\n  return {\n    increment() { count += 1; },\n    readOld() { return initialMessage; },\n    readNow() { return 'Count: ' + count; }\n  };\n}\nconst counter = createCounter();\ncounter.increment();\nconsole.log(counter.readOld());\nconsole.log(counter.readNow());",
        "walkthrough": [
          "Step 1: initialMessage is computed once when count is zero.",
          "Step 2: increment changes count, but does not recompute the separate string.",
          "Step 3: readOld sees the original string; readNow computes from the current count. Closures did not freeze count."
        ],
        "output": "Count: 0\nCount: 1"
      }
    ],
    "keyPoints": [
      "Closures read outer variables from their creation scope.",
      "They read live values, not automatic snapshots.",
      "Every outer-function call can have separate state.",
      "Use let for loop callbacks that need each index.",
      "Closures can accidentally keep unwanted data alive."
    ],
    "commonMistakes": [
      "Thinking a closure copies every outer value when the function is created.",
      "Using var in a delayed loop callback and expecting a separate index each time.",
      "Calling any old callback safe when it may hold stale data."
    ],
    "links": [
      {
        "title": "Variable scope, closure",
        "url": "https://javascript.info/closure",
        "kind": "article",
        "language": "English",
        "why": "It builds from scope to closures with small examples."
      }
    ]
  },
  {
    "topicId": "js-this-binding",
    "summary": "First compare a method call with a detached call. Then choose this with call, apply or bind, and finally contrast arrow functions.",
    "syntax": [
      {
        "title": "A method call",
        "language": "javascript",
        "code": "user.say();",
        "parts": [
          {
            "part": "user",
            "meaning": "The receiver supplied as this for this regular-method call."
          }
        ]
      },
      {
        "title": "Run now or prepare for later",
        "language": "javascript",
        "code": "greet.call(person, 'Hi');\ngreet.apply(person, ['Hi']);\nconst later = greet.bind(person);\nlater('Hi');",
        "parts": [
          {
            "part": "call",
            "meaning": "Run immediately with separate arguments."
          },
          {
            "part": "apply",
            "meaning": "Run immediately with an array-like argument list."
          },
          {
            "part": "bind",
            "meaning": "Return a function to call later with a fixed receiver."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "1. A method gets its receiver from the call",
        "points": [
          "A method is a function stored on an object. In user.say(), the value immediately before the method call supplies this: here it is user.",
          "this is not automatically the object where a function was originally written. The same function can be used by two objects and receive a different this in each call."
        ]
      },
      {
        "heading": "2. A detached call loses that receiver",
        "points": [
          "const say = user.say copies the function value. Calling say() has no user before the call, so it does not automatically keep user as this.",
          "The examples use strict mode explicitly. In a plain strict-mode function call, this is undefined. Reading this.name then throws a TypeError.",
          "Callback APIs have different this rules. Check the API; do not assume that handing it user.say preserves user. Binding or an explicit wrapper can retain the intended object."
        ]
      },
      {
        "heading": "3. call and apply execute immediately",
        "points": [
          "greet.call(person, 'Hi', '!') runs greet immediately, supplying person as this and two separate arguments.",
          "greet.apply(person, ['Hi', '!']) does the same work but accepts an array-like argument list. Neither call nor apply creates a function for later."
        ]
      },
      {
        "heading": "4. bind prepares a later function",
        "points": [
          "greet.bind(person) returns a new function. It has not called greet yet; calling the returned function runs it with person as this.",
          "bind can also prefill initial arguments. Later call arguments follow those prefilled arguments. For ordinary calls, rebinding does not replace the already bound this."
        ]
      },
      {
        "heading": "5. Arrows inherit this from their enclosing code",
        "points": [
          "An arrow function does not choose its own this when called. It reads the surrounding this from where the arrow was created.",
          "An arrow created inside a regular method can keep that method call's this for a callback. An arrow placed directly in an object literal does not automatically receive that object.",
          "call, apply and bind cannot change an arrow's inherited this. Constructors and sloppy-mode conversions are later details; master these explicit strict-mode calls first."
        ]
      }
    ],
    "terms": [
      {
        "term": "this",
        "meaning": "A special function value usually chosen by the way a regular function is called."
      },
      {
        "term": "method",
        "meaning": "A function stored as an object property."
      },
      {
        "term": "receiver",
        "meaning": "The object before the dot in a method call."
      },
      {
        "term": "call",
        "meaning": "A method that runs a function immediately with a chosen this value."
      },
      {
        "term": "bind",
        "meaning": "A method that returns a function with a fixed this value."
      }
    ],
    "examples": [
      {
        "title": "The same method through two objects",
        "environment": "node",
        "language": "javascript",
        "code": "'use strict';\nfunction say() { console.log(this.name); }\nconst first = { name: 'Asha', say };\nconst second = { name: 'Ravi', say };\nfirst.say();\nsecond.say();",
        "walkthrough": [
          "Step 1: Both objects store the same function.",
          "Step 2: first.say() supplies first as this; second.say() supplies second."
        ],
        "output": "Asha\nRavi"
      },
      {
        "title": "Detached method: reproduce the missing receiver",
        "environment": "node",
        "language": "javascript",
        "code": "'use strict';\nconst user = {\n  name: 'Asha',\n  say() { console.log(this.name); }\n};\nconst detached = user.say;\ntry {\n  detached();\n} catch (error) {\n  console.log(error.name);\n}",
        "walkthrough": [
          "Step 1: The assignment stores the method function without binding user.",
          "Step 2: detached() has this equal to undefined in strict mode.",
          "Step 3: Reading this.name fails; catch prints only the stable error name."
        ],
        "output": "TypeError"
      },
      {
        "title": "call: supply separate arguments",
        "environment": "node",
        "language": "javascript",
        "code": "function greet(word, mark) { console.log(word + ', ' + this.name + mark); }\nconst person = { name: 'Ravi' };\ngreet.call(person, 'Hi', '!');",
        "walkthrough": [
          "Step 1: call runs greet now with person as this.",
          "Step 2: Hi and ! become the two normal parameters."
        ],
        "output": "Hi, Ravi!"
      },
      {
        "title": "apply: supply an argument array",
        "environment": "node",
        "language": "javascript",
        "code": "function greet(word, mark) { console.log(word + ', ' + this.name + mark); }\nconst person = { name: 'Ravi' };\ngreet.apply(person, ['Hello', '.']);",
        "walkthrough": [
          "Step 1: apply runs now, just like call.",
          "Step 2: The argument array is unpacked into word and mark."
        ],
        "output": "Hello, Ravi."
      },
      {
        "title": "bind: create now and call later",
        "environment": "node",
        "language": "javascript",
        "code": "function greet(word, mark) { console.log(word + ', ' + this.name + mark); }\nconst later = greet.bind({ name: 'Ravi' }, 'Welcome');\nconsole.log('Before call');\nlater('!');",
        "walkthrough": [
          "Step 1: bind stores the receiver and Welcome without executing greet.",
          "Step 2: The first line prints before the greeting.",
          "Step 3: Calling later supplies ! after the prefilled Welcome argument."
        ],
        "output": "Before call\nWelcome, Ravi!"
      },
      {
        "title": "Arrow callback keeps the surrounding method this",
        "environment": "node",
        "language": "javascript",
        "code": "const user = {\n  name: 'Asha',\n  greetAll() {\n    ['Hi', 'Hello'].forEach(word => {\n      console.log(word + ', ' + this.name);\n    });\n  }\n};\nuser.greetAll();",
        "walkthrough": [
          "Step 1: user.greetAll() gives the regular method this equal to user.",
          "Step 2: The arrow callback uses that surrounding this for both calls."
        ],
        "output": "Hi, Asha\nHello, Asha"
      },
      {
        "title": "An arrow is not bound by the object literal",
        "environment": "node",
        "language": "javascript",
        "code": "'use strict';\nfunction makeUser() {\n  return {\n    name: 'Asha',\n    read: () => this.name\n  };\n}\nconst user = makeUser.call({ name: 'Outer' });\nconsole.log(user.read());\nconsole.log(user.read.call({ name: 'Other' }));",
        "walkthrough": [
          "Step 1: makeUser runs with the explicit outer object as this.",
          "Step 2: The arrow captures that surrounding this, not the returned user object.",
          "Step 3: Calling the arrow with another this cannot replace the captured value."
        ],
        "output": "Outer\nOuter"
      }
    ],
    "keyPoints": [
      "Read the call expression to determine regular-function this.",
      "Detached methods do not retain their receiver automatically.",
      "call and apply execute; bind returns a function.",
      "Arrows inherit this where they are created."
    ],
    "commonMistakes": [
      "Assuming the definition location permanently chooses regular-function this.",
      "Calling bind and expecting the original function to run immediately.",
      "Using an arrow method while expecting the containing object as this."
    ],
    "links": [
      {
        "title": "Decorators and forwarding, call/apply",
        "url": "https://javascript.info/call-apply-decorators",
        "kind": "article",
        "language": "English",
        "why": "It explains explicit this with focused examples."
      }
    ]
  },
  {
    "topicId": "js-prototypes",
    "summary": "A prototype is an object JavaScript consults when a property is missing. Prototype chains let objects share behavior without copying it onto every object.",
    "syntax": [
      {
        "title": "Link one object to another",
        "language": "javascript",
        "code": "const animal = { sound: 'chirp' };\nconst bird = Object.create(animal);",
        "parts": [
          {
            "part": "Object.create(animal)",
            "meaning": "Create a new object whose prototype is animal."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "The basic idea",
        "points": [
          "An object stores properties, which are named values such as name or move. When a property is missing, JavaScript can consult another linked object called its prototype.",
          "Think of a prototype as a shared instruction card behind an object's own card. JavaScript reads the object's own card first, then the shared card if needed.",
          "Every ordinary object has an internal prototype link that is another object or null. This link is separate from the object's own properties."
        ]
      },
      {
        "heading": "Following links",
        "points": [
          "A prototype chain is the sequence of linked prototype objects JavaScript follows during a property lookup. It stops when it finds the property or reaches null.",
          "An inherited property is found on a prototype rather than directly on the starting object. Reading it works, but it remains shared by objects using that prototype.",
          "An own property is stored directly on the object. If it has the same name as an inherited property, it wins; this is called shadowing."
        ]
      },
      {
        "heading": "Making prototypes",
        "points": [
          "Object.create(prototype) makes a new object linked to the chosen prototype. It is a clear way to make a simple relationship.",
          "Object.getPrototypeOf reads the linked prototype. Object.setPrototypeOf can change one, but changing existing objects can slow property access.",
          "Classes and constructor functions use prototypes behind the scenes. Their shared methods are usually stored once on a prototype."
        ]
      },
      {
        "heading": "Reading and writing",
        "points": [
          "Prototype lookup happens when code reads a property. Assigning object.name normally creates or changes an own property on that object.",
          "Do not change a shared prototype for data each object should own. Every object using the shared instruction card could see that change.",
          "In the code, bird finds move on animal through the chain, but its kind is its own property. One shared method can work with many objects."
        ]
      },
      {
        "heading": "Connect the two construction styles",
        "points": [
          "Object.create chooses an existing object as a prototype directly. A constructor called with new normally uses Constructor.prototype as the new instance's prototype.",
          "The function property named prototype is different from an instance's internal prototype link. Object.getPrototypeOf(instance) lets you compare those links explicitly."
        ]
      }
    ],
    "terms": [
      {
        "term": "prototype",
        "meaning": "An object consulted when a property is missing on another object."
      },
      {
        "term": "prototype chain",
        "meaning": "The linked sequence of prototypes used during property lookup."
      },
      {
        "term": "own property",
        "meaning": "A property stored directly on the object being used."
      },
      {
        "term": "inherited property",
        "meaning": "A property found on an object's prototype."
      },
      {
        "term": "shadowing",
        "meaning": "An own property hiding a same-named inherited property."
      }
    ],
    "examples": [
      {
        "title": "Read an inherited property",
        "environment": "node",
        "language": "javascript",
        "code": "const animal = { sound: 'chirp' };\nconst bird = Object.create(animal);\nconsole.log(bird.sound);\nconsole.log(Object.hasOwn(bird, 'sound'));\nconsole.log(Object.getPrototypeOf(bird) === animal);",
        "walkthrough": [
          "Step 1: bird has no own sound property, so the lookup continues to animal.",
          "Step 2: The false own-property check and true prototype check identify where sound came from."
        ],
        "output": "chirp\nfalse\ntrue"
      },
      {
        "title": "Own properties shadow inherited ones",
        "environment": "node",
        "language": "javascript",
        "code": "const animal = { sound: 'chirp' };\nconst bird = Object.create(animal);\nbird.sound = 'tweet';\nconsole.log(bird.sound);\nconsole.log(animal.sound);\ndelete bird.sound;\nconsole.log(bird.sound);",
        "walkthrough": [
          "Step 1: Assigning bird.sound creates its own property for this ordinary data-property example.",
          "Step 2: That property hides the inherited chirp without editing animal.",
          "Step 3: Deleting the own property reveals the inherited value again."
        ],
        "output": "tweet\nchirp\nchirp"
      },
      {
        "title": "A constructor uses its prototype property",
        "environment": "node",
        "language": "javascript",
        "code": "function Bird(name) {\n  this.name = name;\n}\nBird.prototype.speak = function () {\n  return this.name + ' chirps';\n};\nconst bird = new Bird('Pip');\nconsole.log(bird.speak());\nconsole.log(Object.hasOwn(bird, 'name'));\nconsole.log(Object.hasOwn(bird, 'speak'));\nconsole.log(Object.getPrototypeOf(bird) === Bird.prototype);",
        "walkthrough": [
          "Step 1: new creates bird and links it to Bird.prototype, then the constructor sets its own name.",
          "Step 2: speak is inherited from the prototype; the method call still uses bird as this.",
          "Step 3: The checks distinguish an instance's own data from a shared method."
        ],
        "output": "Pip chirps\ntrue\nfalse\ntrue"
      }
    ],
    "keyPoints": [
      "Lookup checks own properties first.",
      "Missing properties can be found on a prototype.",
      "Lookup follows the chain until null.",
      "Own properties shadow inherited properties.",
      "Classes use prototypes for shared methods."
    ],
    "commonMistakes": [
      "Confusing an object's prototype link with its own properties.",
      "Changing a shared prototype value when each object needs a separate value.",
      "Assuming assignment writes back to a prototype property."
    ],
    "links": [
      {
        "title": "Prototypal inheritance",
        "url": "https://javascript.info/prototype-inheritance",
        "kind": "article",
        "language": "English",
        "why": "It introduces lookup and prototype links with small object examples."
      }
    ]
  },
  {
    "topicId": "js-classes",
    "summary": "Create one instance with a constructor first, then add methods, static helpers and finally a small inheritance example.",
    "syntax": [
      {
        "title": "One class and instance",
        "language": "javascript",
        "code": "class User {\n  constructor(name) { this.name = name; }\n  greet() { return this.name; }\n}\nconst user = new User(\"Asha\");",
        "parts": [
          {
            "part": "constructor(name)",
            "meaning": "Receive setup data when a new instance is created."
          },
          {
            "part": "this.name",
            "meaning": "Store data on that new instance."
          },
          {
            "part": "new User(\"Asha\")",
            "meaning": "Create one instance with its own name."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "A class template",
        "points": [
          "A class is a template for creating related objects. It is like a recipe that says how each new object starts and what actions it can perform.",
          "new calls a class to create an instance, meaning one object made from that class. A constructor is the setup method that runs during creation.",
          "Inside an instance method, this refers to the instance that called the method. Store per-instance data, such as a name, on this."
        ]
      },
      {
        "heading": "Shared behavior",
        "points": [
          "A method is a function written in a class body. Methods are shared through the class prototype, so each instance does not need its own copy.",
          "A property is data attached to an instance or class. A class field is convenient syntax for defining an instance property during construction.",
          "A static method belongs to the class itself rather than an instance. Call it as ClassName.method(), often for a related utility."
        ]
      },
      {
        "heading": "Extending classes",
        "points": [
          "Inheritance lets one class build on another. class Dog extends Animal makes Dog a child class and Animal its parent class.",
          "A child class can use inherited methods, add methods, or override a method by defining another one with the same name.",
          "A derived constructor must call super(...) before using this. super runs the parent constructor so its setup occurs first."
        ]
      },
      {
        "heading": "Practical design",
        "points": [
          "Use a class when objects truly share a clear shape and behavior. Do not use one only because every value must fit in a class.",
          "Favor small focused classes and composition, meaning combining useful objects, when a deep family tree would become hard to understand.",
          "Read inheritance last. In the final example, Dog calls the parent constructor with super, reuses name and overrides an existing speak method."
        ]
      }
    ],
    "terms": [
      {
        "term": "class",
        "meaning": "A template used to create related objects and shared methods."
      },
      {
        "term": "instance",
        "meaning": "An object created from a class with new."
      },
      {
        "term": "constructor",
        "meaning": "The class method that initializes a new instance."
      },
      {
        "term": "inheritance",
        "meaning": "A child class reusing behavior from a parent class."
      },
      {
        "term": "super",
        "meaning": "A keyword for calling a parent constructor or method."
      }
    ],
    "examples": [
      {
        "title": "Constructor and two instances",
        "environment": "node",
        "language": "javascript",
        "code": "class User {\n  constructor(name) { this.name = name; }\n  greet() { return 'Hello, ' + this.name; }\n}\nconst first = new User('Asha');\nconst second = new User('Ravi');\nconsole.log(first.greet());\nconsole.log(second.greet());",
        "walkthrough": [
          "Step 1: Each new call runs the constructor and stores a separate name.",
          "Step 2: The shared greet method reads the receiver's name."
        ],
        "output": "Hello, Asha\nHello, Ravi"
      },
      {
        "title": "A static helper belongs to the class",
        "environment": "node",
        "language": "javascript",
        "code": "class User {\n  constructor(name) { this.name = name; }\n  static guest() { return new User('Guest'); }\n}\nconst guest = User.guest();\nconsole.log(guest.name);\nconsole.log(typeof guest.guest);",
        "walkthrough": [
          "Step 1: Call the helper on User itself.",
          "Step 2: It returns an instance; the instance does not receive the static method."
        ],
        "output": "Guest\nundefined"
      },
      {
        "title": "A field and a getter",
        "environment": "node",
        "language": "javascript",
        "code": "class Counter {\n  count = 0;\n  get doubled() { return this.count * 2; }\n}\nconst counter = new Counter();\ncounter.count = 3;\nconsole.log(counter.doubled);",
        "walkthrough": [
          "Step 1: The field starts each new instance with count zero.",
          "Step 2: Reading doubled invokes the getter; no call parentheses are used."
        ],
        "output": "6"
      },
      {
        "title": "Inheritance: setup and method override",
        "environment": "node",
        "language": "javascript",
        "code": "class Animal {\n  constructor(name) { this.name = name; }\n  speak() { return this.name + ' makes a sound'; }\n}\nclass Dog extends Animal {\n  constructor(name) {\n    super(name);\n    this.kind = 'dog';\n  }\n  speak() { return super.speak() + ': bark'; }\n}\nconst dog = new Dog('Rex');\nconsole.log(dog.kind);\nconsole.log(dog.speak());",
        "walkthrough": [
          "Step 1: super(name) runs parent setup before the child uses this.",
          "Step 2: The child adds kind and overrides the existing speak method.",
          "Step 3: super.speak() reuses parent behaviour with the same dog receiver."
        ],
        "output": "dog\nRex makes a sound: bark"
      }
    ],
    "keyPoints": [
      "new creates an instance.",
      "The constructor initializes it.",
      "Methods are shared through the prototype.",
      "extends creates a child class.",
      "A derived constructor calls super before this."
    ],
    "commonMistakes": [
      "Calling a class without new.",
      "Using this before super in a derived constructor.",
      "Assuming static methods are available on instances."
    ],
    "links": [
      {
        "title": "Class inheritance",
        "url": "https://javascript.info/class-inheritance",
        "kind": "article",
        "language": "English",
        "why": "It explains extends, overrides, and super using small classes."
      }
    ]
  },
  {
    "topicId": "js-higher-order",
    "summary": "A function can receive another function or return one. Build those two forms yourself before recognising them in map and timers.",
    "syntax": [
      {
        "title": "Pass a named callback",
        "language": "javascript",
        "code": "function run(value, callback) {\n  return callback(value);\n}\nrun(3, double);",
        "parts": [
          {
            "part": "callback(value)",
            "meaning": "Call the function received from the caller."
          },
          {
            "part": "double",
            "meaning": "Pass the function itself; do not call it before passing."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "1. A function is a value",
        "points": [
          "You can store a function in a variable, just as you can store a number. A name without call parentheses refers to the function itself.",
          "A higher-order function accepts a function, returns a function, or both. A callback is the function supplied to another operation."
        ]
      },
      {
        "heading": "2. The receiving function chooses when to call",
        "points": [
          "Passing double to run does not itself call double. Inside run, callback(value) performs that call.",
          "Callbacks are not automatically asynchronous. The first example calls its callback before run returns; a timer calls its callback later."
        ]
      },
      {
        "heading": "3. Returning a function",
        "points": [
          "A function factory returns a function configured with a value. makeAdder(2) returns a new function that remembers 2 through a closure.",
          "The first call creates the configured function. A later call runs it. Keep those calls on separate lines until the flow is familiar."
        ]
      },
      {
        "heading": "4. Recognise the pattern in array methods",
        "points": [
          "map is higher-order because it accepts a callback. The callback receives each value, and its result goes into the new array.",
          "Write a small named callback before converting it to an inline arrow. This makes the function being passed visible."
        ]
      }
    ],
    "terms": [
      {
        "term": "higher-order function",
        "meaning": "A function that takes a function, returns a function, or both."
      },
      {
        "term": "callback",
        "meaning": "A function passed to another function for it to call."
      },
      {
        "term": "map",
        "meaning": "An array method that returns transformed values."
      },
      {
        "term": "filter",
        "meaning": "An array method that returns items passing a test."
      },
      {
        "term": "accumulator",
        "meaning": "The running result used by reduce."
      }
    ],
    "examples": [
      {
        "title": "Call a supplied function synchronously",
        "environment": "node",
        "language": "javascript",
        "code": "function double(number) {\n  return number * 2;\n}\nfunction run(value, callback) {\n  return callback(value);\n}\nconsole.log(run(3, double));",
        "walkthrough": [
          "Step 1: run receives 3 and the double function.",
          "Step 2: callback(3) calls double(3), which returns 6.",
          "Step 3: run returns that result to console.log."
        ],
        "output": "6"
      },
      {
        "title": "Return a function for later",
        "environment": "node",
        "language": "javascript",
        "code": "function makeAdder(amount) {\n  return function (number) {\n    return number + amount;\n  };\n}\nconst addTwo = makeAdder(2);\nconsole.log(addTwo(5));",
        "walkthrough": [
          "Step 1: makeAdder(2) creates a returned function with access to amount equal to 2.",
          "Step 2: addTwo stores that function, not a numeric result.",
          "Step 3: addTwo(5) combines 5 with the remembered amount and returns 7."
        ],
        "output": "7"
      },
      {
        "title": "The same callback with map",
        "environment": "node",
        "language": "javascript",
        "code": "function double(number) { return number * 2; }\nconst result = [1, 2, 3].map(double);\nconsole.log(JSON.stringify(result));",
        "walkthrough": [
          "Step 1: Pass double to map without calling it yourself.",
          "Step 2: map supplies 1, 2 and 3 in turn and collects the returned values."
        ],
        "output": "[2,4,6]"
      },
      {
        "title": "A timer callback runs later",
        "environment": "node",
        "language": "javascript",
        "code": "console.log('before');\nsetTimeout(() => console.log('callback'), 0);\nconsole.log('after');",
        "walkthrough": [
          "Step 1: Register the callback; do not run it immediately.",
          "Step 2: The current synchronous code prints after before the timer callback runs."
        ],
        "output": "before\nafter\ncallback"
      }
    ],
    "keyPoints": [
      "Functions are values.",
      "Higher-order functions use functions as input or output.",
      "Callbacks may run now or later.",
      "map and filter return new arrays.",
      "reduce combines items into one value."
    ],
    "commonMistakes": [
      "Writing callback() when an API needs the callback function itself.",
      "Assuming every callback is asynchronous.",
      "Forgetting to return a value from a block-bodied map callback."
    ],
    "links": [
      {
        "title": "Introduction: callbacks",
        "url": "https://javascript.info/callbacks",
        "kind": "article",
        "language": "English",
        "why": "It introduces callbacks and later execution in small steps."
      }
    ]
  },
  {
    "topicId": "js-currying-compose",
    "summary": "Currying turns a multi-argument function into a chain of one-argument functions. Function composition connects small functions so one result becomes the next input.",
    "syntax": [
      {
        "title": "Curried arrow function",
        "language": "javascript",
        "code": "const curried = first => second => combine(first, second);\nconst result = curried(firstValue)(secondValue);",
        "parts": [
          {
            "part": "first => second =>",
            "meaning": "Creates a function returning another function, with one argument accepted at each stage."
          },
          {
            "part": "combine(first, second)",
            "meaning": "Computes the final result from both captured arguments."
          },
          {
            "part": "curried(firstValue)(secondValue)",
            "meaning": "Calls each stage in sequence to obtain the result."
          }
        ]
      },
      {
        "title": "Compose functions from right to left",
        "language": "javascript",
        "code": "const compose = (...functions) => input =>\n  functions.reduceRight((value, fn) => fn(value), input);\nconst result = compose(outer, inner)(initialValue);",
        "parts": [
          {
            "part": "...functions",
            "meaning": "Collects synchronous unary functions into an array."
          },
          {
            "part": "input =>",
            "meaning": "Returns a function receiving the initial input."
          },
          {
            "part": "functions.reduceRight",
            "meaning": "Applies the supplied functions from right to left."
          },
          {
            "part": "(value, fn) => fn(value)",
            "meaning": "Passes the accumulated value into the next function."
          },
          {
            "part": "input",
            "meaning": "The second argument of reduceRight: the starting value, also returned when no functions were supplied."
          },
          {
            "part": "compose(outer, inner)(initialValue)",
            "meaning": "Computes outer applied to the result of inner applied to initialValue."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "One argument at a time",
        "points": [
          "Currying transforms a function that accepts several arguments into nested functions that accept one argument at a time. For example, add(a, b) becomes add(a)(b).",
          "The first call remembers its argument in a closure, meaning a returned function can access values from where it was created. It then waits for the next argument.",
          "Think of currying as filling a recipe card one blank at a time. Each filled blank creates a more specific card for later."
        ]
      },
      {
        "heading": "Why curry",
        "points": [
          "A partially applied function is a function with some arguments already supplied. Currying makes partial application easy for one-argument steps.",
          "This can create reusable specialized functions, such as a function that always adds tax at one chosen rate. It is most useful when the specialized name improves clarity.",
          "Do not curry simple code only because it is possible. A normal function call is often easier for beginners to read."
        ]
      },
      {
        "heading": "Composition",
        "points": [
          "Function composition means connecting functions so the output of one becomes the input of another. Small functions can then be tested separately.",
          "For unary functions, meaning functions with one input, compose(f, g)(value) commonly means f(g(value)). The rightmost function runs first.",
          "A pipeline is the same idea written left to right: value goes through one step, then the next. Choose the direction your team can read easily."
        ]
      },
      {
        "heading": "Keep steps clear",
        "points": [
          "Each composed function should have a focused job and return a value. Side effects, meaning changes outside the returned value, make a pipeline harder to predict.",
          "Use descriptive names for intermediate operations. The recipe-card comparison still applies: each step should say what it adds or changes.",
          "In the code, add(2) remembers 2 and waits for the next number, so add(2)(3) gives 5. compose(addOne, double)(4) runs double first (8) and then addOne (9)."
        ]
      }
    ],
    "terms": [
      {
        "term": "currying",
        "meaning": "Transforming a multi-argument function into nested one-argument functions."
      },
      {
        "term": "closure",
        "meaning": "A function that can access values from where it was created."
      },
      {
        "term": "partial application",
        "meaning": "Creating a function with some arguments already supplied."
      },
      {
        "term": "composition",
        "meaning": "Passing one function's output into another function."
      },
      {
        "term": "unary function",
        "meaning": "A function that accepts one input."
      }
    ],
    "examples": [
      {
        "title": "A curried add",
        "environment": "node",
        "code": "const add = first => second => first + second;\nconsole.log(add(2)(3));",
        "walkthrough": [
          "Step 1: add receives first and returns a function that remembers it.",
          "Step 2: The second call supplies second, adds both values, and prints the result.",
          "Step 3: The output is 5."
        ],
        "output": "5"
      },
      {
        "title": "Compose two steps",
        "environment": "node",
        "code": "const double = value => value * 2;\nconst addOne = value => value + 1;\nconst compose = (first, second) => value => first(second(value));\nconst result = compose(addOne, double)(4);\nconsole.log(result);",
        "walkthrough": [
          "Step 1: double declares a function that doubles one value.",
          "Step 2: addOne declares a function that adds one.",
          "Step 3: compose declares a function that feeds second's result into first.",
          "Step 4: compose runs double on 4, then addOne on 8, and stores 9.",
          "Step 5: console.log prints result.",
          "Step 6: The output is 9."
        ],
        "output": "9"
      }
    ],
    "keyPoints": [
      "Currying changes f(a, b) into f(a)(b).",
      "A curried call can create a specialized function.",
      "Composition passes output into another function.",
      "In compose(f, g), g normally runs first.",
      "Small pure steps are easier to combine."
    ],
    "commonMistakes": [
      "Assuming every partially applied function is automatically curried.",
      "Forgetting which compose function runs first.",
      "Using currying when a direct function is clearer."
    ],
    "links": [
      {
        "title": "Currying",
        "url": "https://javascript.info/currying-partials",
        "kind": "article",
        "language": "English",
        "why": "It demonstrates the transformation with a small two-argument function."
      }
    ]
  },
  {
    "topicId": "js-immutability",
    "summary": "Immutability means keeping an existing value unchanged and making a new value for a change. It matters because shared data is easier to reason about when one piece of code cannot silently alter it.",
    "syntax": [
      {
        "title": "Shallow copies, deep clone and freeze",
        "language": "javascript",
        "code": "const objectCopy = { ...sourceObject };\nconst arrayCopy = [...sourceArray];\nconst deepCopy = structuredClone(sourceValue);\nconst frozen = Object.freeze(targetObject);",
        "parts": [
          {
            "part": "{ ...sourceObject }",
            "meaning": "Creates a shallow copy of own enumerable properties; nested objects remain shared."
          },
          {
            "part": "[...sourceArray]",
            "meaning": "Creates a shallow array copy; nested objects remain shared."
          },
          {
            "part": "structuredClone(sourceValue)",
            "meaning": "Deeply clones supported values, including cycles; unsupported values such as functions cause an error."
          },
          {
            "part": "Object.freeze(targetObject)",
            "meaning": "Freezes the original object shallowly and returns it; referenced nested objects are not frozen."
          }
        ]
      },
      {
        "title": "Array changes that return copies",
        "language": "javascript",
        "code": "const sorted = array.toSorted((left, right) => compare(left, right));\nconst reversed = array.toReversed();\nconst replaced = array.with(index, replacement);",
        "parts": [
          {
            "part": "array.toSorted",
            "meaning": "Returns a sorted array copy without changing the original array."
          },
          {
            "part": "compare(left, right)",
            "meaning": "Returns a negative number, zero or a positive number to determine the order."
          },
          {
            "part": "array.toReversed()",
            "meaning": "Returns a new array containing the elements in reverse order."
          },
          {
            "part": "array.with(index, replacement)",
            "meaning": "Returns a shallow copy with one element replaced; an out-of-range index throws RangeError."
          },
          {
            "part": "index",
            "meaning": "The position to replace; negative positions count from the end."
          },
          {
            "part": "replacement",
            "meaning": "The value stored at that position in the returned copy."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "The basic idea",
        "points": [
          "A mutable value can be changed after it is created. An immutable approach leaves the old value alone and creates a replacement.",
          "Think of an array as a paper list. Editing the same sheet affects everyone holding it, while making a copied sheet protects the original.",
          "This is a programming habit, not a rule that all JavaScript values must follow. Objects and arrays are normally mutable.",
          "Primitive values, such as numbers and strings, cannot have their contents changed; assigning a new value simply changes what a variable refers to."
        ]
      },
      {
        "heading": "Copies are often shallow",
        "points": [
          "A shallow copy creates a new outer object or array but keeps references to nested objects. A reference is a value that points to an object in memory.",
          "Spread syntax, such as {...user}, and Array.from make shallow copies. Changing a top-level property on the copy does not change the original.",
          "However, changing copy.address.city can change original.address.city when both outer objects point to the same address object.",
          "In the paper-list comparison, a shallow copy is a fresh cover sheet with the same attached notes inside."
        ]
      },
      {
        "heading": "Deep copies and modern array methods",
        "points": [
          "A deep copy creates independent copies through supported nested data too. structuredClone(value) can deep-clone many built-in values, including Date, Map, Set, arrays, and plain objects.",
          "structuredClone cannot clone functions, and it throws for values it cannot clone. Do not use JSON conversion as a general deep-copy tool because it loses values such as undefined and changes Date into text.",
          "toSorted, toReversed, and with return new arrays instead of changing the original array. with(index, value) replaces one item in its returned copy.",
          "They make the copied-sheet idea visible in code: the old array stays available for another reader."
        ]
      },
      {
        "heading": "Choose the right level",
        "points": [
          "Copy only the levels you plan to change. For nested updates, copy each object or array on the path to that change.",
          "Object.freeze prevents ordinary changes to an object’s own properties, but it is shallow and does not freeze nested objects.",
          "Immutability helps comparisons, undo histories, and predictable functions. It also costs allocations, so use it for clarity rather than copying huge data without need.",
          "In an interview, say that const prevents reassignment of a variable name; it does not make the referenced object immutable."
        ]
      }
    ],
    "terms": [
      {
        "term": "immutability",
        "meaning": "The practice of leaving an existing value unchanged and making a new value for a change."
      },
      {
        "term": "shallow copy",
        "meaning": "A new outer container that still shares nested object references."
      },
      {
        "term": "deep copy",
        "meaning": "A copy with independent supported nested values."
      },
      {
        "term": "reference",
        "meaning": "A value that points to an object or other non-primitive value."
      },
      {
        "term": "structuredClone",
        "meaning": "A built-in function that deep-clones many supported JavaScript values."
      }
    ],
    "examples": [
      {
        "title": "Sort without changing the source",
        "environment": "node",
        "code": "const scores = [3, 1, 2];\nconst ordered = scores.toSorted();\nconsole.log(scores.join(','));\nconsole.log(ordered.join(','));",
        "walkthrough": [
          "Step 1: scores stores the original order.",
          "Step 2: toSorted creates a separate sorted array and stores it in ordered.",
          "Step 3: The first log shows that scores still has its original order.",
          "Step 4: The second log prints the sorted copy.",
          "Step 5: The output is 3,1,2 followed by 1,2,3."
        ],
        "output": "3,1,2\n1,2,3"
      },
      {
        "title": "Copy the path being changed",
        "environment": "node",
        "code": "const user = { name: 'Ana', address: { city: 'Pune' } };\nconst moved = { ...user, address: { ...user.address, city: 'Delhi' } };\nconsole.log(user.address.city);\nconsole.log(moved.address.city);",
        "walkthrough": [
          "Step 1: user contains a nested address object.",
          "Step 2: Spread makes a new user object and a new address object before replacing city.",
          "Step 3: The original nested city is printed unchanged.",
          "Step 4: The changed copy's city is printed.",
          "Step 5: The output is Pune followed by Delhi."
        ],
        "output": "Pune\nDelhi"
      }
    ],
    "keyPoints": [
      "const does not make an object immutable.",
      "Spread copies are shallow.",
      "Copy every nested level you change.",
      "structuredClone handles many but not all values.",
      "toSorted, toReversed, and with do not mutate their source array."
    ],
    "commonMistakes": [
      "Assuming {...object} also copies nested objects.",
      "Using JSON stringify and parse as a safe deep copy for every value.",
      "Calling sort when code needs to preserve the original array."
    ],
    "links": [
      {
        "title": "Array methods",
        "url": "https://javascript.info/array-methods",
        "kind": "article",
        "language": "English",
        "why": "It explains copying array methods with small examples."
      }
    ]
  },
  {
    "topicId": "js-errors",
    "summary": "Error handling lets a program respond to a problem instead of stopping without a useful plan. try, catch, and finally separate normal work, recovery, and cleanup.",
    "syntax": [
      {
        "title": "Try, catch, finally and throw",
        "language": "javascript",
        "code": "try {\n  if (invalid) throw new Error(message);\n  /* operation */\n} catch (error) {\n  /* handle error */\n} finally {\n  /* cleanup */\n}",
        "parts": [
          {
            "part": "try",
            "meaning": "Starts a block whose synchronous exceptions can be caught."
          },
          {
            "part": "invalid",
            "meaning": "The condition indicating that an error should be thrown."
          },
          {
            "part": "throw new Error(message)",
            "meaning": "Creates an Error with message and throws it."
          },
          {
            "part": "catch (error)",
            "meaning": "Handles a thrown value using the local error binding."
          },
          {
            "part": "finally",
            "meaning": "Runs cleanup when control leaves try or catch, including through return or throw."
          }
        ]
      },
      {
        "title": "Custom error class",
        "language": "javascript",
        "code": "class CustomError extends Error {\n  constructor(message) {\n    super(message);\n    this.name = 'CustomError';\n  }\n}\nthrow new CustomError(message);",
        "parts": [
          {
            "part": "class CustomError extends Error",
            "meaning": "Declares an error type inheriting from Error."
          },
          {
            "part": "constructor(message)",
            "meaning": "Receives the error description."
          },
          {
            "part": "super(message)",
            "meaning": "Initializes the inherited Error state."
          },
          {
            "part": "this.name = 'CustomError'",
            "meaning": "Sets the displayed error name."
          },
          {
            "part": "throw new CustomError(message)",
            "meaning": "Constructs and throws an instance of the custom error type."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Errors are signals",
        "points": [
          "An error is a value that describes a failed operation, such as invalid input or a missing property. A thrown error normally stops the current path unless code handles it.",
          "Think of an error as a warning light in a car. The light is useful information, but it does not tell you to ignore the engine.",
          "JavaScript has built-in error objects such as TypeError for a wrong kind of value and SyntaxError for invalid code text.",
          "Read error.message for a human-readable explanation, but do not build important program decisions from an exact message because it can vary."
        ]
      },
      {
        "heading": "try and catch",
        "points": [
          "Put code that may throw inside try. If it finishes normally, the following catch block is skipped.",
          "If an error occurs in try, execution moves to catch(error). The error parameter receives the thrown value, usually an Error object.",
          "A catch should handle errors it understands and either rethrow unknown errors or let them reach a higher-level handler. Rethrow means using throw again.",
          "try...catch handles synchronous errors in its try block. For a promise, await it inside an async try block or use a promise catch handler."
        ]
      },
      {
        "heading": "Cleanup and custom errors",
        "points": [
          "finally runs after try and catch whether work succeeded or failed. Use it for cleanup, such as closing a resource or turning off a loading flag.",
          "finally can replace an earlier result if it returns or throws, so keep it focused on cleanup.",
          "A custom error is an Error object made for a known application problem. A class extending Error can give the problem a meaningful name.",
          "Set the custom error's name so logs and checks identify it clearly. Include a short message that tells the caller what input was wrong."
        ]
      },
      {
        "heading": "Design a useful boundary",
        "points": [
          "Validate input near where it enters the program, then throw a clear custom error when the input breaks a required rule.",
          "Handle an error at the level that can decide what to do next: retry, show a message, use a fallback, or stop safely.",
          "Do not use exceptions for ordinary expected branches when a simple return value is clearer. Errors suit failures that interrupt normal work.",
          "In the code, the warning light is caught only for an age rule; unexpected problems can continue upward instead of being hidden."
        ]
      }
    ],
    "terms": [
      {
        "term": "throw",
        "meaning": "To signal an error by stopping normal execution and producing a value."
      },
      {
        "term": "try",
        "meaning": "A block containing code whose thrown errors can be handled."
      },
      {
        "term": "catch",
        "meaning": "A block that receives and handles an error from its matching try."
      },
      {
        "term": "finally",
        "meaning": "A block that runs after try and catch for cleanup."
      },
      {
        "term": "custom error",
        "meaning": "An Error object created to represent a specific known problem."
      }
    ],
    "examples": [
      {
        "title": "Catch a bad conversion",
        "environment": "node",
        "code": "try {\n  JSON.parse('{bad}');\n} catch (error) {\n  console.log(error.name);\n}",
        "walkthrough": [
          "Step 1: try begins code that might fail.",
          "Step 2: JSON.parse throws because the text is not valid JSON.",
          "Step 3: catch receives the thrown error.",
          "Step 4: The log prints the error type.",
          "Step 5: The output is SyntaxError."
        ],
        "output": "SyntaxError"
      },
      {
        "title": "Use a custom validation error",
        "environment": "node",
        "code": "class AgeError extends Error {\n  constructor(message) { super(message); this.name = 'AgeError'; }\n}\nfunction register(age) {\n  if (age < 18) throw new AgeError('Adult required');\n  return 'registered';\n}\ntry {\n  console.log(register(16));\n} catch (error) {\n  console.log(`${error.name}: ${error.message}`);\n}",
        "walkthrough": [
          "Step 1: AgeError declares a custom Error class.",
          "Step 2: Its constructor stores the message and names the error.",
          "Step 3: The class body ends.",
          "Step 4: register declares a function that checks age.",
          "Step 5: An age below 18 throws the custom error.",
          "Step 6: A valid age would return registered.",
          "Step 7: try begins the attempted registration.",
          "Step 8: register throws before console.log can print a success value.",
          "Step 9: catch receives the AgeError.",
          "Step 10: The log prints its name and message.",
          "Step 11: The output is AgeError: Adult required."
        ],
        "output": "AgeError: Adult required"
      }
    ],
    "keyPoints": [
      "catch receives errors thrown in its try path.",
      "finally runs for both success and failure.",
      "Use Error subclasses for known domain failures.",
      "Rethrow errors you cannot correctly handle.",
      "try...catch does not catch later asynchronous failures by itself."
    ],
    "commonMistakes": [
      "Using an empty catch block that silently hides a real failure.",
      "Throwing strings instead of Error objects for application errors.",
      "Putting important return or throw logic in finally by accident."
    ],
    "links": [
      {
        "title": "Error handling, try...catch",
        "url": "https://javascript.info/try-catch",
        "kind": "article",
        "language": "English",
        "why": "It introduces the control flow with clear small examples."
      }
    ]
  },
  {
    "topicId": "js-json-dates-regex",
    "summary": "Treat this as three short lessons: convert JSON data text, represent a date/time, then build a small text pattern. Practise them separately before combining them.",
    "syntax": [
      {
        "title": "JSON: object to text and back",
        "language": "javascript",
        "code": "const text = JSON.stringify(user);\nconst restored = JSON.parse(text);",
        "parts": [
          {
            "part": "JSON.stringify",
            "meaning": "Produce JSON text from supported data."
          },
          {
            "part": "JSON.parse",
            "meaning": "Read valid JSON text into a JavaScript value."
          }
        ]
      },
      {
        "title": "One precise instant",
        "language": "javascript",
        "code": "const date = new Date('2026-01-15T10:00:00Z');",
        "parts": [
          {
            "part": "Z",
            "meaning": "The input time is in UTC, not the computer's local time zone."
          }
        ]
      },
      {
        "title": "One text-pattern test",
        "language": "javascript",
        "code": "const exactlyThreeDigits = /^\\d{3}$/;\nexactlyThreeDigits.test(text);",
        "parts": [
          {
            "part": "^",
            "meaning": "Start of the input for this pattern."
          },
          {
            "part": "\\d{3}",
            "meaning": "Exactly three digit characters."
          },
          {
            "part": "$",
            "meaning": "End of input, also permitted before a final line terminator without the multiline flag; use an explicit length check for this fixed format."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "1. JSON is text, not a live object",
        "points": [
          "An object can be used directly by JavaScript. JSON is a text format used when saving or exchanging suitable data.",
          "JSON.stringify converts supported data to text. JSON.parse reads valid JSON text back into values. JSON keys and string values must use double quotes.",
          "Malformed JSON throws SyntaxError, so catch parse failures for external input. JSON is not a general clone: functions, undefined, cycles, Map and Set do not round-trip as normal object data."
        ]
      },
      {
        "heading": "2. A Date represents an instant",
        "points": [
          "new Date with an ISO date/time ending in Z specifies an instant in UTC. toISOString returns its UTC representation.",
          "The same instant can display as different local clock times. ISO text avoids depending on the reader's local display.",
          "In new Date(year, monthIndex, day), monthIndex starts at zero. In ISO date text, months are 01 through 12. Do not confuse those two input forms.",
          "A date-only booking day is not always an instant. For a calendar label, preserve the date components instead of accidentally shifting days with time-zone conversion."
        ]
      },
      {
        "heading": "3. Read regex symbols individually",
        "points": [
          "A regular expression describes a text pattern. /cat/ tests whether cat appears somewhere; test returns true or false.",
          "In /^\\d{3}$/, ^ starts the match, \\d means a digit, {3} repeats it exactly three times, and $ marks an ending position. The example also checks length to reject a trailing newline.",
          "A match checks shape, not business truth: 9999-99-99 has a date-like shape but is not a real date.",
          "Learn the simple pattern first. Flags such as g add behaviour; repeated test calls on one global regex can change lastIndex and therefore the next result."
        ]
      }
    ],
    "terms": [
      {
        "term": "JSON",
        "meaning": "A text format for representing simple structured data."
      },
      {
        "term": "JSON.stringify",
        "meaning": "A method that converts supported JavaScript data into JSON text."
      },
      {
        "term": "JSON.parse",
        "meaning": "A method that converts valid JSON text into JavaScript values."
      },
      {
        "term": "ISO 8601",
        "meaning": "A standard date and time text format such as 2026-01-15T10:00:00Z."
      },
      {
        "term": "regular expression",
        "meaning": "A pattern used to find or test text."
      }
    ],
    "examples": [
      {
        "title": "JSON: inspect the two value types",
        "environment": "node",
        "language": "javascript",
        "code": "const user = { name: 'Asha', active: true };\nconst text = JSON.stringify(user);\nconst restored = JSON.parse(text);\nconsole.log(typeof text);\nconsole.log(typeof restored);\nconsole.log(restored.name);",
        "walkthrough": [
          "Step 1: stringify makes text, so typeof text is string.",
          "Step 2: parse reconstructs an object; read name on that object, not on the JSON string."
        ],
        "output": "string\nobject\nAsha"
      },
      {
        "title": "JSON: catch invalid input",
        "environment": "node",
        "language": "javascript",
        "code": "try {\n  JSON.parse('{bad}');\n} catch (error) {\n  console.log(error.name);\n}",
        "walkthrough": [
          "Step 1: The text is not valid JSON.",
          "Step 2: Parsing throws; catch prints SyntaxError instead of ending the script."
        ],
        "output": "SyntaxError"
      },
      {
        "title": "Date: use an explicit UTC instant",
        "environment": "node",
        "language": "javascript",
        "code": "const date = new Date('2026-01-15T10:00:00Z');\nconsole.log(date.toISOString());\nconsole.log(date.getUTCMonth());",
        "walkthrough": [
          "Step 1: Read the explicit UTC instant.",
          "Step 2: toISOString displays UTC; the zero-based UTC month getter gives 0 for January."
        ],
        "output": "2026-01-15T10:00:00.000Z\n0"
      },
      {
        "title": "Regex: substring versus a whole fixed shape",
        "environment": "node",
        "language": "javascript",
        "code": "console.log(/cat/.test('a cat naps'));\nconst code = '123';\nconst pattern = /^\\d{3}$/;\nconsole.log(code.length === 3 && pattern.test(code));\nconsole.log(pattern.test('12x'));",
        "walkthrough": [
          "Step 1: The unanchored cat pattern finds text inside the sentence.",
          "Step 2: The second test requires the complete three-character digit code.",
          "Step 3: The letter x fails the digit rule."
        ],
        "output": "true\ntrue\nfalse"
      },
      {
        "title": "Regex: a shape check is not date validation",
        "environment": "node",
        "language": "javascript",
        "code": "const text = '2026-99-99';\nconst shaped = text.length === 10 && /^\\d{4}-\\d{2}-\\d{2}$/.test(text);\nconsole.log(shaped);\nconsole.log(Number.isNaN(new Date(text + 'T00:00:00Z').getTime()));",
        "walkthrough": [
          "Step 1: The regex checks only the four-two-two digit shape.",
          "Step 2: The impossible month cannot form this ISO instant. Real date validation must check calendar rules too."
        ],
        "output": "true\ntrue"
      }
    ],
    "keyPoints": [
      "JSON is text, not a live JavaScript object.",
      "JSON.parse can throw for invalid text.",
      "Parsed date JSON values are strings unless you convert them.",
      "A Date represents one instant.",
      "A regex can validate text shape but not every real-world rule."
    ],
    "commonMistakes": [
      "Expecting JSON.stringify to preserve functions or undefined properties.",
      "Forgetting that Date constructor month numbers start at zero.",
      "Using a regex as complete proof that a date or email is valid."
    ],
    "links": [
      {
        "title": "JSON methods, toJSON",
        "url": "https://javascript.info/json",
        "kind": "article",
        "language": "English",
        "why": "It explains stringify and parse with approachable examples."
      }
    ]
  },
  {
    "topicId": "js-map-set",
    "summary": "Map stores key-value pairs with keys of any type, while Set stores unique values. They make membership checks and keyed data clearer than forcing every job into an object or array.",
    "syntax": [
      {
        "title": "Map entries and iteration",
        "language": "javascript",
        "code": "const map = new Map(entries);\nmap.set(key, value);\nconst stored = map.get(key);\nconst exists = map.has(key);\nconst removed = map.delete(key);\nconst count = map.size;\nfor (const [entryKey, entryValue] of map) {\n  /* use entryKey and entryValue */\n}",
        "parts": [
          {
            "part": "new Map(entries)",
            "meaning": "Creates a Map from an iterable of key-value pairs; omit entries for an empty Map."
          },
          {
            "part": "map.set(key, value)",
            "meaning": "Stores or replaces the value for key and returns the Map."
          },
          {
            "part": "map.get(key)",
            "meaning": "Returns the stored value or undefined when the key is absent."
          },
          {
            "part": "map.has(key)",
            "meaning": "Reports whether key exists, even when its stored value is undefined."
          },
          {
            "part": "map.delete(key)",
            "meaning": "Removes key and returns whether an entry existed."
          },
          {
            "part": "map.size",
            "meaning": "The number of stored entries."
          },
          {
            "part": "const [entryKey, entryValue] of map",
            "meaning": "Destructures each entry in insertion order."
          }
        ]
      },
      {
        "title": "Set membership",
        "language": "javascript",
        "code": "const set = new Set(values);\nset.add(value);\nconst exists = set.has(value);",
        "parts": [
          {
            "part": "new Set(values)",
            "meaning": "Creates a collection of unique values from an iterable; omit values for an empty Set."
          },
          {
            "part": "set.add(value)",
            "meaning": "Adds value if absent and returns the Set."
          },
          {
            "part": "set.has(value)",
            "meaning": "Returns whether value belongs to the Set."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Two useful collections",
        "points": [
          "A collection stores several values. An array keeps ordered items, while an object stores properties under string or symbol keys.",
          "A Map stores pairs: each key identifies one value. Unlike an ordinary object, a Map can use an object, number, boolean, or function as a key without turning it into a string.",
          "A Set stores values only once according to JavaScript's equality rule for sets. Adding the same primitive value again does not create another entry.",
          "Think of Map as a coat-check desk with ticket-to-coat pairs, and Set as a guest list where each name appears once."
        ]
      },
      {
        "heading": "Using Map",
        "points": [
          "new Map creates an empty map. map.set(key, value) adds or replaces a pair and returns the map, so set calls can be chained.",
          "map.get(key) returns the stored value or undefined when the key is absent. Use map.has(key) when undefined could itself be a valid stored value.",
          "map.size is the number of pairs. map.delete(key) removes one pair and reports whether it existed.",
          "Maps remember insertion order when you iterate keys, values, or entries. for...of map yields [key, value] pairs."
        ]
      },
      {
        "heading": "Using Set",
        "points": [
          "new Set(iterable) can create a set from an array or another iterable, meaning a value that can supply items one by one.",
          "set.add(value), set.has(value), set.delete(value), and set.size are the everyday operations. add returns the set for chaining.",
          "Convert a set back into an array with [...set] when you need array methods or JSON-friendly output.",
          "Set is often a simple answer to duplicate removal, but its stored object values are unique by reference, not by matching object contents."
        ]
      },
      {
        "heading": "Choose by the question",
        "points": [
          "Use Map when you ask, 'what value belongs to this key?' Use Set when you ask, 'have I seen this exact value?'",
          "Use an object for a small record with known property names, such as a user with name and age. Do not treat it as a Map merely because it holds data.",
          "In the coat-check example, the same object ticket retrieves the coat because Map preserves object identity as a key.",
          "WeakMap and WeakSet have special memory behavior, but begin with Map and Set unless you specifically need that behavior."
        ]
      }
    ],
    "terms": [
      {
        "term": "Map",
        "meaning": "A collection of key-value pairs whose keys may be any value type."
      },
      {
        "term": "Set",
        "meaning": "A collection that keeps each stored value at most once."
      },
      {
        "term": "key",
        "meaning": "A value used to find an associated value in a Map."
      },
      {
        "term": "entry",
        "meaning": "One key-value pair in a Map."
      },
      {
        "term": "iterable",
        "meaning": "A value that can provide items one at a time, such as an array or Set."
      }
    ],
    "examples": [
      {
        "title": "Keep unique tags",
        "environment": "node",
        "code": "const tags = new Set(['js', 'web', 'js']);\nconsole.log(tags.size);\nconsole.log(tags.has('web'));",
        "walkthrough": [
          "Step 1: Set receives three values but keeps js only once.",
          "Step 2: The log prints the number of unique values.",
          "Step 3: The second log checks that web exists.",
          "Step 4: The output is 2 followed by true."
        ],
        "output": "2\ntrue"
      },
      {
        "title": "Use an object as a Map key",
        "environment": "node",
        "code": "const ticket = { number: 7 };\nconst coats = new Map();\ncoats.set(ticket, 'blue coat');\nconsole.log(coats.get(ticket));\nconsole.log(coats.has({ number: 7 }));",
        "walkthrough": [
          "Step 1: ticket stores one object reference.",
          "Step 2: coats creates an empty Map.",
          "Step 3: set associates that exact ticket object with a coat.",
          "Step 4: get with the same object prints the stored coat.",
          "Step 5: A different object with similar contents is not the same key, so has prints false.",
          "Step 6: The output is blue coat followed by false."
        ],
        "output": "blue coat\nfalse"
      }
    ],
    "keyPoints": [
      "Map keys can be any value type.",
      "Set removes duplicate primitive values.",
      "Use has when a Map value might be undefined.",
      "Maps iterate in insertion order.",
      "Object equality in Map and Set uses object identity."
    ],
    "commonMistakes": [
      "Using map.key instead of map.get(key).",
      "Expecting two separately created but equal-looking objects to be the same Map key.",
      "Using an object when a Set clearly describes a unique membership list."
    ],
    "links": [
      {
        "title": "Map and Set",
        "url": "https://javascript.info/map-set",
        "kind": "article",
        "language": "English",
        "why": "It compares both collections and their everyday methods."
      }
    ]
  },
  {
    "topicId": "js-callbacks-promises",
    "summary": "Callbacks pass a function to receive a later result, while promises represent that future result as an object. Promises usually make success and failure flow easier to combine and read.",
    "explanation": [
      {
        "heading": "Work that finishes later",
        "points": [
          "Asynchronous work starts now but supplies its result later, such as a timer or network request. Code needs a way to say what happens after it finishes.",
          "A callback is a function passed to another function for it to call later. Think of leaving your phone number with a repair shop so it can call when the job is ready.",
          "A callback-style API often uses an error-first shape: callback(error, result). The first argument is null on success and holds an error on failure.",
          "The function receiving the callback controls when and how many times it calls it, so callers must read that API's contract."
        ]
      },
      {
        "heading": "Callback limits",
        "points": [
          "Callbacks work well for one small operation. Nested dependent operations can become hard to follow because each next step sits inside the last callback.",
          "This nesting is often called callback hell, meaning deeply indented callbacks that mix success paths and error paths.",
          "A callback can theoretically be called twice, never called, or called both synchronously and asynchronously unless the API promises otherwise.",
          "These risks do not make callbacks bad; they mean the caller depends strongly on the callback API behaving correctly."
        ]
      },
      {
        "heading": "A promise is a future result",
        "points": [
          "A promise is an object that represents one eventual success value or failure reason. It starts pending and then settles once as fulfilled or rejected.",
          "then registers a success handler and returns a new promise. catch registers a rejection handler, including errors thrown earlier in the chain.",
          "Returning a plain value from then passes it to the next then. Returning another promise makes the chain wait for that promise.",
          "The repair-shop comparison changes from waiting for a phone call to holding a numbered receipt that can be passed through each next step."
        ]
      },
      {
        "heading": "Pick and convert carefully",
        "points": [
          "Prefer a promise-returning API when one future result should flow through several operations or share one error path.",
          "new Promise runs its executor immediately. Use it mainly to wrap a trustworthy callback API, and settle it once with resolve or reject.",
          "Do not wrap a promise-returning function in new Promise without a reason; returning its promise directly preserves errors more simply.",
          "Promises schedule their then handlers asynchronously, even when the promise was already fulfilled, which gives a consistent later-handling model."
        ]
      }
    ],
    "terms": [
      {
        "term": "asynchronous",
        "meaning": "Describing work whose result is handled later."
      },
      {
        "term": "callback",
        "meaning": "A function passed to another function for it to call."
      },
      {
        "term": "promise",
        "meaning": "An object representing one future success value or failure reason."
      },
      {
        "term": "fulfilled",
        "meaning": "The settled promise state containing a success value."
      },
      {
        "term": "rejected",
        "meaning": "The settled promise state containing a failure reason."
      }
    ],
    "examples": [
      {
        "title": "A callback receives a result",
        "environment": "node",
        "code": "function doubleLater(value, callback) {\n  setTimeout(() => callback(null, value * 2), 0);\n}\ndoubleLater(3, (error, result) => console.log(result));",
        "walkthrough": [
          "Step 1: doubleLater declares a function that accepts a value and callback.",
          "Step 2: The timer later calls the callback with no error and a doubled result.",
          "Step 3: The call supplies 3 and a callback that prints its result.",
          "Step 4: The output is 6."
        ],
        "output": "6"
      },
      {
        "title": "Wrap a callback as a promise",
        "environment": "node",
        "code": "function doubleLater(value) {\n  return new Promise(resolve => {\n    setTimeout(() => resolve(value * 2), 0);\n  });\n}\ndoubleLater(3)\n  .then(value => value + 1)\n  .then(value => console.log(value));",
        "walkthrough": [
          "Step 1: doubleLater declares a promise-returning function.",
          "Step 2: new Promise creates the future result and receives resolve.",
          "Step 3: The timer later fulfills the promise with a doubled value.",
          "Step 4: The promise executor ends.",
          "Step 5: The function body ends.",
          "Step 6: Calling the function starts the chain.",
          "Step 7: The first then adds one to the fulfilled value.",
          "Step 8: The second then prints the new value.",
          "Step 9: The output is 7."
        ],
        "output": "7"
      }
    ],
    "keyPoints": [
      "Callbacks give control of timing to another function.",
      "A promise settles only once.",
      "then creates a new promise for chaining.",
      "catch handles rejections and earlier thrown errors.",
      "Wrap callback APIs carefully and settle every path."
    ],
    "commonMistakes": [
      "Calling a callback immediately instead of passing the function.",
      "Forgetting to return a promise or value from a then handler.",
      "Creating new Promise around an API that already returns a promise."
    ],
    "links": [
      {
        "title": "Introduction: callbacks",
        "url": "https://javascript.info/callbacks",
        "kind": "article",
        "language": "English",
        "why": "It starts with simple later-running functions before promises."
      }
    ]
  },
  {
    "topicId": "js-promises",
    "summary": "Start by consuming a successful promise, then follow a value through a chain, handle rejection and run cleanup. Construct a promise only after those steps are clear.",
    "syntax": [
      {
        "title": "Handle a future value or failure",
        "language": "javascript",
        "code": "promise\n  .then(value => console.log(value))\n  .catch(error => console.log(error.message));",
        "parts": [
          {
            "part": "then",
            "meaning": "Register what to do with a fulfilled value; return a new promise."
          },
          {
            "part": "catch",
            "meaning": "Register how to handle a rejection in the preceding chain."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "1. A future outcome",
        "points": [
          "A promise is an object representing one outcome: pending, fulfilled with a value, or rejected with a reason. Once settled, it does not change to another outcome.",
          "Promise.resolve(4) gives an already fulfilled promise. Its then callback still runs later, after the current synchronous code, not during registration."
        ]
      },
      {
        "heading": "2. Return the next value",
        "points": [
          "then returns a new promise. Return a plain value from its callback to fulfil the next step with that value.",
          "Return another promise to make the next step wait for its result. Forgetting return can pass undefined or let work run without being awaited by the chain."
        ]
      },
      {
        "heading": "3. Handle errors",
        "points": [
          "A rejection skips success handlers until a rejection handler is reached. Throwing inside a then callback also rejects its returned promise.",
          "catch may recover by returning a fallback, or rethrow to keep the chain rejected. It does not automatically mean the overall work succeeded."
        ]
      },
      {
        "heading": "4. Cleanup with finally",
        "points": [
          "finally runs after either outcome. Use it to release resources or reset a loading flag.",
          "It normally preserves the earlier value or rejection. If cleanup throws or returns a rejecting promise, it replaces that outcome. Avoid return-based result handling here."
        ]
      },
      {
        "heading": "Later: create a promise for a callback API",
        "points": [
          "new Promise immediately runs its executor, receiving resolve and reject functions. These settle the promise with success or failure.",
          "A wrapper is useful for a callback API that produces one result. Do not wrap an existing promise-returning API just to return the same result."
        ]
      }
    ],
    "terms": [
      {
        "term": "promise",
        "meaning": "An object representing a future success value or failure reason."
      },
      {
        "term": "pending",
        "meaning": "The promise state while no success or failure result has been chosen."
      },
      {
        "term": "fulfilled",
        "meaning": "The promise state after it successfully receives a value."
      },
      {
        "term": "rejected",
        "meaning": "The promise state after it fails with a reason."
      },
      {
        "term": "executor",
        "meaning": "The function that new Promise runs immediately with resolve and reject."
      },
      {
        "term": "chaining",
        "meaning": "Connecting promise handlers by returning values or promises to the next handler."
      }
    ],
    "examples": [
      {
        "title": "A handler runs after synchronous code",
        "environment": "node",
        "language": "javascript",
        "code": "console.log('start');\nPromise.resolve(4).then(value => console.log(value));\nconsole.log('end');",
        "walkthrough": [
          "Step 1: The first log runs immediately.",
          "Step 2: then registers a callback; it does not block the final synchronous log.",
          "Step 3: The promise handler runs after end and receives 4."
        ],
        "output": "start\nend\n4"
      },
      {
        "title": "Return a value through two steps",
        "environment": "node",
        "language": "javascript",
        "code": "Promise.resolve(4)\n  .then(value => value * 2)\n  .then(value => value + 1)\n  .then(value => console.log(value));",
        "walkthrough": [
          "Step 1: The first callback receives 4 and returns 8.",
          "Step 2: The next receives 8 and returns 9.",
          "Step 3: The final callback prints 9."
        ],
        "output": "9"
      },
      {
        "title": "A returned promise is followed",
        "environment": "node",
        "language": "javascript",
        "code": "Promise.resolve(4)\n  .then(value => Promise.resolve(value * 2))\n  .then(value => console.log(value));",
        "walkthrough": [
          "Step 1: The first handler returns another promise.",
          "Step 2: The next handler receives its fulfilled value, 8, rather than the promise object."
        ],
        "output": "8"
      },
      {
        "title": "Handle rejection and recover",
        "environment": "node",
        "language": "javascript",
        "code": "Promise.reject(new Error('offline'))\n  .catch(error => {\n    console.log(error.message);\n    return 'cached';\n  })\n  .then(value => console.log(value));",
        "walkthrough": [
          "Step 1: The rejection reaches catch.",
          "Step 2: Returning cached recovers the chain with a normal value.",
          "Step 3: The following then receives that fallback."
        ],
        "output": "offline\ncached"
      },
      {
        "title": "Thrown errors also reach catch",
        "environment": "node",
        "language": "javascript",
        "code": "Promise.resolve(4)\n  .then(() => { throw new Error('bad data'); })\n  .catch(error => console.log(error.message));",
        "walkthrough": [
          "Step 1: The throw rejects the promise returned by then.",
          "Step 2: catch handles that rejection."
        ],
        "output": "bad data"
      },
      {
        "title": "finally cleans up after success and failure",
        "environment": "node",
        "language": "javascript",
        "code": "Promise.resolve('saved')\n  .finally(() => console.log('success cleanup'))\n  .then(value => console.log(value));\nPromise.reject(new Error('offline'))\n  .finally(() => console.log('failure cleanup'))\n  .catch(error => console.log(error.message));",
        "walkthrough": [
          "Step 1: Both settled promises schedule their cleanup handlers in registration order.",
          "Step 2: Cleanup returns normally, so each chain preserves its earlier outcome.",
          "Step 3: The later handlers receive saved and the offline rejection respectively."
        ],
        "output": "success cleanup\nfailure cleanup\nsaved\noffline"
      },
      {
        "title": "Later: adapt one callback result",
        "environment": "node",
        "language": "javascript",
        "code": "function readLater(callback) {\n  setTimeout(() => callback(null, 'done'), 0);\n}\nfunction readPromise() {\n  return new Promise((resolve, reject) => {\n    readLater((error, value) => {\n      if (error) reject(error);\n      else resolve(value);\n    });\n  });\n}\nreadPromise().then(value => console.log(value)).catch(console.error);",
        "walkthrough": [
          "Step 1: The executor starts readLater immediately.",
          "Step 2: The timer later calls back with no error and value done.",
          "Step 3: resolve fulfils the wrapper; then prints the result."
        ],
        "output": "done"
      }
    ],
    "keyPoints": [
      "A promise settles once as fulfilled or rejected.",
      "The Promise executor runs immediately.",
      "then returns a new promise for chaining.",
      "Return values or promises from handlers instead of nesting.",
      "catch handles earlier chain failures and finally is for cleanup."
    ],
    "commonMistakes": [
      "Thinking new Promise delays its executor until then is called.",
      "Forgetting to return a value or promise from a then handler when the next step needs it.",
      "Using finally to transform the main success value."
    ],
    "links": [
      {
        "title": "Promise",
        "url": "https://javascript.info/promise-basics",
        "kind": "article",
        "language": "English",
        "why": "It explains states, creation, and handlers in small steps."
      }
    ]
  },
  {
    "topicId": "js-async-await",
    "summary": "async and await let promise-based code read in a top-to-bottom style. Error handling still needs try...catch or a returned rejected promise.",
    "syntax": [
      {
        "title": "Await with error handling",
        "language": "javascript",
        "code": "async function process(input) {\n  try {\n    const result = await operation(input);\n    return result;\n  } catch (error) {\n    handleError(error);\n    throw error;\n  }\n}",
        "parts": [
          {
            "part": "async function process(input)",
            "meaning": "Declares a function receiving input and always returning a promise."
          },
          {
            "part": "try",
            "meaning": "Encloses the awaited operation so failures can be caught."
          },
          {
            "part": "await operation(input)",
            "meaning": "Pauses this async function until settlement, yielding the fulfillment value or throwing the rejection reason."
          },
          {
            "part": "return result",
            "meaning": "Fulfills the returned promise with result."
          },
          {
            "part": "catch (error)",
            "meaning": "Catches synchronous throws and rejection reasons from the awaited operation."
          },
          {
            "part": "handleError(error)",
            "meaning": "The application-specific error handler."
          },
          {
            "part": "throw error",
            "meaning": "Rethrows the error so the returned promise rejects."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Promise syntax with a pause",
        "points": [
          "An async function is a function marked with async that always returns a promise. A returned plain value becomes a fulfilled promise value.",
          "await pauses only that async function until an awaited promise settles; it does not block the whole JavaScript program. Other queued work can continue.",
          "Think of await as placing a bookmark in one chapter while you read a different available chapter. The bookmarked function resumes when its result arrives.",
          "await can use a non-promise value too, but it is most useful for a promise from an asynchronous operation."
        ]
      },
      {
        "heading": "Success flow",
        "points": [
          "Write const result = await getData() to wait for a result before the next line in the async function runs. This makes dependent steps easier to read.",
          "If an awaited promise fulfills, await produces its value. If it rejects, await throws its rejection reason at that line.",
          "Call an async function to start it, then either await its returned promise from another async context or attach then and catch.",
          "Starting several promises before awaiting them can let independent work happen together; awaiting each creation immediately makes them run one after another."
        ]
      },
      {
        "heading": "Handle failure and cleanup",
        "points": [
          "Use try around awaited work and catch(error) for a failure you can handle. The catch receives an error just like synchronous try...catch.",
          "Use finally for cleanup that must occur after either outcome, such as resetting a loading state. Avoid replacing the result from finally.",
          "An async function that throws returns a rejected promise. If nobody awaits or catches it, the runtime can report an unhandled rejection.",
          "The bookmark comparison applies here: when the awaited operation fails, control jumps to the catch that can decide the next page."
        ]
      },
      {
        "heading": "Keep concurrency intentional",
        "points": [
          "Use Promise.all with await when several independent results are all required. It starts from the promises you give it and rejects when one rejects.",
          "Do not use await inside Array.prototype.forEach expecting the outer function to wait; use for...of for sequence or Promise.all with map for parallel work.",
          "Keep functions small: one async function can fetch or compute, while another chooses how to display or recover from errors.",
          "Top-level await works in modern ES modules, but an async function is the portable beginner pattern for Node scripts."
        ]
      }
    ],
    "terms": [
      {
        "term": "async function",
        "meaning": "A function marked async that always returns a promise."
      },
      {
        "term": "await",
        "meaning": "An operator that pauses an async function until a promise settles."
      },
      {
        "term": "rejection",
        "meaning": "A promise failure result that await throws."
      },
      {
        "term": "unhandled rejection",
        "meaning": "A rejected promise with no error handler attached in time."
      },
      {
        "term": "concurrency",
        "meaning": "Starting independent work so it can make progress during the same period."
      }
    ],
    "examples": [
      {
        "title": "Await a value",
        "environment": "node",
        "code": "async function answer() {\n  const value = await Promise.resolve(42);\n  console.log(value);\n}\nanswer();",
        "walkthrough": [
          "Step 1: answer declares an async function.",
          "Step 2: await receives the fulfilled promise value 42.",
          "Step 3: The log prints that value after await resumes.",
          "Step 4: The function body ends.",
          "Step 5: Calling answer starts the async function.",
          "Step 6: The output is 42."
        ],
        "output": "42"
      },
      {
        "title": "Catch an awaited rejection",
        "environment": "node",
        "code": "async function loadName() {\n  try {\n    await Promise.reject(new Error('offline'));\n  } catch (error) {\n    console.log(`Fallback: ${error.message}`);\n  } finally {\n    console.log('finished');\n  }\n}\nloadName();",
        "walkthrough": [
          "Step 1: loadName declares an async function.",
          "Step 2: try begins the awaited work.",
          "Step 3: The rejected promise makes await throw an Error.",
          "Step 4: The try block ends because of that error.",
          "Step 5: catch receives the error.",
          "Step 6: The log prints a fallback message.",
          "Step 7: finally begins cleanup.",
          "Step 8: The cleanup log runs.",
          "Step 9: The function body ends.",
          "Step 10: Calling loadName starts the function.",
          "Step 11: The output is the fallback line followed by finished."
        ],
        "output": "Fallback: offline\nfinished"
      }
    ],
    "keyPoints": [
      "async functions always return promises.",
      "await pauses one async function, not all JavaScript.",
      "Rejected awaited promises throw at the await line.",
      "Use try...catch for awaited errors.",
      "Start independent promises before awaiting them when parallel progress is wanted."
    ],
    "commonMistakes": [
      "Forgetting that an async function call returns a promise.",
      "Using await in forEach and expecting the surrounding code to wait.",
      "Catching an error but silently hiding an unexpected failure."
    ],
    "links": [
      {
        "title": "Async/await",
        "url": "https://javascript.info/async-await",
        "kind": "article",
        "language": "English",
        "why": "It explains async return values, await, and error handling in order."
      }
    ]
  },
  {
    "topicId": "js-event-loop",
    "summary": "The event loop decides when queued asynchronous callbacks may run after current JavaScript finishes. It explains why promise handlers usually print before timers.",
    "explanation": [
      {
        "heading": "One worker",
        "points": [
          "The call stack is the stack of functions JavaScript is running right now. JavaScript runs one stack frame at a time.",
          "Picture a single cashier: they finish the current customer before starting a queued request.",
          "Synchronous code runs on the current stack, so its logs happen before delayed callbacks.",
          "A stack frame is one active function call, including its current work and local values."
        ]
      },
      {
        "heading": "Two queues",
        "points": [
          "A macrotask is a later unit of work, such as a timer callback. setTimeout adds its callback after the delay is eligible, not exactly at that moment.",
          "A microtask is a higher-priority small job, such as a settled promise handler or queueMicrotask callback.",
          "After current code or a macrotask finishes, JavaScript drains all available microtasks before taking the next macrotask.",
          "A microtask that adds another microtask keeps the drain going before timers get their next turn."
        ]
      },
      {
        "heading": "Read output order",
        "points": [
          "First read ordinary console.log calls in source order because they run on the current stack.",
          "Then read promise then callbacks as microtasks, in the order they were queued.",
          "Finally read eligible timer callbacks as macrotasks. A long task can delay all queued work.",
          "This order is a reliable way to answer common interview output questions without guessing."
        ]
      },
      {
        "heading": "Node additions",
        "points": [
          "Node has process.nextTick, which queues work in Node's next-tick queue and normally runs before promise microtasks after the current operation.",
          "setImmediate queues a callback for Node's check phase. Its order against setTimeout(..., 0) is not guaranteed from top-level code.",
          "Do not keep scheduling nextTick recursively, because it can prevent promise and timer callbacks from getting a turn.",
          "Browser-specific rendering is not part of Node, so do not use browser painting rules to explain Node output."
        ]
      }
    ],
    "terms": [
      {
        "term": "call stack",
        "meaning": "The ordered stack of functions currently executing."
      },
      {
        "term": "event loop",
        "meaning": "The scheduler that lets queued callbacks run when JavaScript is free."
      },
      {
        "term": "microtask",
        "meaning": "A high-priority queued job such as a promise handler."
      },
      {
        "term": "macrotask",
        "meaning": "A queued task such as a timer callback."
      },
      {
        "term": "process.nextTick",
        "meaning": "A Node scheduling API whose callbacks run before promise microtasks after an operation."
      }
    ],
    "examples": [
      {
        "title": "Promise before timer",
        "environment": "node",
        "code": "setTimeout(() => console.log('timer'), 0);\nPromise.resolve().then(() => console.log('promise'));\nconsole.log('script');",
        "walkthrough": [
          "Step 1: The timer callback is queued as a later task.",
          "Step 2: The promise handler is queued as a microtask.",
          "Step 3: The current script prints first, then the microtask, then the timer."
        ],
        "output": "script\npromise\ntimer"
      },
      {
        "title": "Node queue order",
        "environment": "node",
        "code": "console.log('start');\nsetTimeout(() => console.log('timer'), 0);\nPromise.resolve().then(() => console.log('promise'));\nprocess.nextTick(() => console.log('nextTick'));\nconsole.log('end');",
        "walkthrough": [
          "Step 1: The two ordinary logs run on the current stack.",
          "Step 2: Node runs the nextTick queue after the script.",
          "Step 3: It then runs the promise microtask.",
          "Step 4: The timer callback runs later."
        ],
        "output": "start\nend\nnextTick\npromise\ntimer"
      }
    ],
    "keyPoints": [
      "Current synchronous code finishes first.",
      "Promise handlers are microtasks.",
      "Microtasks drain before the next timer task.",
      "setTimeout delay is a minimum wait, not an exact run time.",
      "In Node, nextTick normally precedes promise microtasks."
    ],
    "commonMistakes": [
      "Expecting a zero-delay timer to run immediately.",
      "Calling every async callback a timer task.",
      "Assuming setImmediate always beats a zero-delay timer in Node."
    ],
    "links": [
      {
        "title": "Event loop: microtasks and macrotasks",
        "url": "https://javascript.info/event-loop",
        "kind": "article",
        "language": "English",
        "why": "It gives a careful output-order model with diagrams."
      }
    ]
  },
  {
    "topicId": "js-timers",
    "summary": "setTimeout schedules one later callback and setInterval schedules repeated callbacks. Their delay is a minimum waiting time, not a guarantee of exact timing.",
    "syntax": [
      {
        "title": "Schedule and cancel timers",
        "language": "javascript",
        "code": "const timeoutId = setTimeout(callback, delayMilliseconds);\nconst intervalId = setInterval(callback, intervalMilliseconds);\nclearTimeout(timeoutId);\nclearInterval(intervalId);",
        "parts": [
          {
            "part": "setTimeout(callback, delayMilliseconds)",
            "meaning": "Schedules one callback after a runtime-adjusted delay; execution may be later."
          },
          {
            "part": "callback",
            "meaning": "The function invoked when a timer fires."
          },
          {
            "part": "delayMilliseconds",
            "meaning": "The requested one-time delay in milliseconds."
          },
          {
            "part": "setInterval(callback, intervalMilliseconds)",
            "meaning": "Schedules repeated callbacks; actual intervals depend on runtime scheduling."
          },
          {
            "part": "intervalMilliseconds",
            "meaning": "The requested interval between callbacks in milliseconds."
          },
          {
            "part": "clearTimeout(timeoutId)",
            "meaning": "Cancels the timeout using its returned handle, which is numeric in browsers and an object in Node."
          },
          {
            "part": "clearInterval(intervalId)",
            "meaning": "Cancels the interval using its returned handle."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Schedule instead of wait",
        "points": [
          "A timer asks the runtime to make a callback eligible later. JavaScript continues running the current code instead of stopping for the delay.",
          "setTimeout(callback, delay) schedules one callback after at least delay milliseconds. One thousand milliseconds is one second.",
          "setInterval(callback, delay) schedules repeated callbacks with a requested interval. Both functions return an identifier used to cancel the timer.",
          "Think of a timer as taking a number at a busy counter: your number becomes ready later, but the clerk must finish current work before calling it."
        ]
      },
      {
        "heading": "Cancel and avoid leaks",
        "points": [
          "clearTimeout(id) cancels a timeout that has not run. clearInterval(id) stops future interval callbacks.",
          "Store the returned identifier when a timer might need cancellation, such as when a user leaves a screen or a task finishes early.",
          "An interval continues until cleared or the program ends. Forgetting to clear one can keep work and references alive longer than intended.",
          "Pass a function to a timer, not the result of calling that function. setTimeout(doWork(), 100) runs doWork immediately."
        ]
      },
      {
        "heading": "Timing is not exact",
        "points": [
          "The delay is a minimum, because a callback waits until the current JavaScript work and earlier queued work allow it to run.",
          "A zero-delay timeout still runs later, after the current synchronous code has finished. It is useful for scheduling, not immediate execution.",
          "Long callbacks and a busy event loop can make interval ticks arrive late. Do not use ordinary timers as a precise clock.",
          "In the counter comparison, a ready number cannot interrupt the clerk's current customer; the callback cannot interrupt current JavaScript."
        ]
      },
      {
        "heading": "Repeated work safely",
        "points": [
          "For repeated asynchronous work that may take longer than the interval, schedule the next timeout after the current work finishes. This avoids overlapping operations.",
          "An interval is fine for small repeated checks when overlap is harmless and you always clear it.",
          "In Node, a pending timer usually keeps the event loop alive. timer.unref can change that behavior, but it is an advanced choice.",
          "A recursive timeout is a function that schedules its next timeout only after its present callback completes. It gives each run space to finish before another begins.",
          "Test timer code by checking ordering and cancellation, not by expecting an exact millisecond timestamp."
        ]
      }
    ],
    "terms": [
      {
        "term": "setTimeout",
        "meaning": "A function that schedules one callback after a minimum delay."
      },
      {
        "term": "setInterval",
        "meaning": "A function that schedules a callback repeatedly at a requested interval."
      },
      {
        "term": "callback",
        "meaning": "A function saved for another operation to run later."
      },
      {
        "term": "timer identifier",
        "meaning": "The value returned by a timer function and used to cancel it."
      },
      {
        "term": "event loop",
        "meaning": "The runtime scheduling process that runs queued callbacks when JavaScript is free."
      }
    ],
    "examples": [
      {
        "title": "One later callback",
        "environment": "node",
        "code": "console.log('start');\nsetTimeout(() => console.log('later'), 0);\nconsole.log('end');",
        "walkthrough": [
          "Step 1: The first log runs now.",
          "Step 2: The timeout schedules its callback for a later turn.",
          "Step 3: The second ordinary log still runs now.",
          "Step 4: The queued callback later prints its text.",
          "Step 5: The output is start, end, then later."
        ],
        "output": "start\nend\nlater"
      },
      {
        "title": "Stop an interval",
        "environment": "node",
        "code": "let count = 0;\nconst id = setInterval(() => {\n  count += 1;\n  console.log(count);\n  if (count === 2) clearInterval(id);\n}, 1);",
        "walkthrough": [
          "Step 1: count starts at zero.",
          "Step 2: setInterval schedules repeated calls and stores its identifier.",
          "Step 3: The callback begins on each tick.",
          "Step 4: The callback increases count.",
          "Step 5: The log prints the current count.",
          "Step 6: At count two, clearInterval stops future ticks.",
          "Step 7: The callback body ends.",
          "Step 8: The output is 1 followed by 2."
        ],
        "output": "1\n2"
      }
    ],
    "keyPoints": [
      "Timers schedule callbacks; they do not block code.",
      "A delay is a minimum, not exact timing.",
      "Keep an identifier when cancellation is needed.",
      "Use clearTimeout or clearInterval to stop pending work.",
      "Do not pass a called function result where a callback is required."
    ],
    "commonMistakes": [
      "Expecting setTimeout with zero delay to run before later synchronous lines.",
      "Forgetting to clear an interval that is no longer needed.",
      "Using setInterval for slow work that can overlap itself."
    ],
    "links": [
      {
        "title": "Scheduling: setTimeout and setInterval",
        "url": "https://javascript.info/settimeout-setinterval",
        "kind": "article",
        "language": "English",
        "why": "It explains scheduling, cancellation, and delay limits with examples."
      }
    ]
  },
  {
    "topicId": "js-promise-combinators",
    "summary": "Ask one question at a time: do I need every value, every outcome, the first outcome or the first success? Practise the four built-ins before writing an all-like helper.",
    "syntax": [
      {
        "title": "Collect fulfillment values or all outcomes",
        "language": "javascript",
        "code": "Promise.all([firstPromise, secondPromise])\n  .then(values => consumeValues(values));\nPromise.allSettled([firstPromise, secondPromise])\n  .then(outcomes => consumeOutcomes(outcomes));",
        "parts": [
          {
            "part": "Promise.all",
            "meaning": "Fulfills with all fulfillment values in input order, or rejects on the first observed rejection."
          },
          {
            "part": "[firstPromise, secondPromise]",
            "meaning": "The array of promises to observe."
          },
          {
            "part": ".then(values => consumeValues(values))",
            "meaning": "Receives the ordered fulfillment values and passes them to a consumer."
          },
          {
            "part": "Promise.allSettled",
            "meaning": "Fulfills after every input settles, with ordered objects containing status and value or reason."
          },
          {
            "part": ".then(outcomes => consumeOutcomes(outcomes))",
            "meaning": "Receives every settlement record and passes the records to a consumer."
          }
        ]
      },
      {
        "title": "First settlement or first fulfillment",
        "language": "javascript",
        "code": "Promise.race([firstPromise, secondPromise])\n  .then(value => consume(value));\nPromise.any([firstPromise, secondPromise])\n  .then(value => consume(value));",
        "parts": [
          {
            "part": "Promise.race",
            "meaning": "Adopts the first observed settlement, whether fulfillment or rejection; an empty iterable remains pending."
          },
          {
            "part": "[firstPromise, secondPromise]",
            "meaning": "The array of competing promises; the other operations are not automatically canceled."
          },
          {
            "part": ".then(value => consume(value))",
            "meaning": "Passes a fulfilled result to consume; rejection needs separate handling."
          },
          {
            "part": "Promise.any",
            "meaning": "Fulfills on the first observed fulfillment; rejects with AggregateError when every input rejects, including an empty iterable."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "One group, different questions",
        "points": [
          "A promise combinator takes several promises and returns one new promise describing the group. It does not cancel the input promises when its own result settles.",
          "Think of promises as several delivery slips. The combinator is the rule for when you stop waiting and what report you receive.",
          "Pass an iterable, usually an array, to these methods. Plain values are accepted too and are treated like already-fulfilled promises.",
          "Start independent operations before combining them so they can make progress together."
        ]
      },
      {
        "heading": "All and allSettled",
        "points": [
          "Promise.all fulfills when every input fulfills and gives an array of values in input order, not completion order. It rejects as soon as one input rejects.",
          "Use all when every piece is required, such as data needed to build one screen. Add catch around it when any request may fail.",
          "Promise.allSettled waits for every input to settle. It fulfills with report objects whose status is fulfilled or rejected and whose value or reason explains that input.",
          "Use allSettled when a partial report is useful, such as showing which independent uploads succeeded."
        ]
      },
      {
        "heading": "race and any",
        "points": [
          "Promise.race settles with the first input promise that settles, whether it fulfills or rejects. Use it for a timeout race only when you also handle the losing operation responsibly.",
          "Promise.any fulfills with the first input that fulfills. It ignores early rejections, but rejects with an AggregateError if every input rejects.",
          "An AggregateError is an error holding several individual failure reasons. Check its errors property when you need the details.",
          "The delivery-slip comparison helps: race accepts the first completed slip, while any waits specifically for the first successful delivery."
        ]
      },
      {
        "heading": "Write a small combinator",
        "points": [
          "You can build a simple all-like function with Promise.resolve for each input, an output array, and a remaining count. Promise.resolve also adopts a passed promise.",
          "Keep input positions so results remain in input order even when completion order differs. Reject immediately on the first failure for all-like behavior.",
          "Handle an empty input deliberately: Promise.all([]) fulfills immediately with an empty array, while Promise.race([]) stays pending.",
          "Use built-ins in production unless a custom rule is genuinely different; they are clearer and cover tricky edge cases."
        ]
      },
      {
        "heading": "Read the examples before the custom helper",
        "points": [
          "all -> every value required; allSettled -> every success/failure report; race -> first settlement, even a rejection; any -> first fulfilment, unless all fail.",
          "Empty input differs: all and allSettled fulfil with [], race stays pending, and any rejects with AggregateError. None of these methods cancels the remaining operations.",
          "The final allValues helper accepts a dense array only, unlike the native methods which accept iterables. It handles ordinary values, promises, empty input and first rejection; it is a learning helper, not a full polyfill."
        ]
      }
    ],
    "terms": [
      {
        "term": "Promise.all",
        "meaning": "A combinator that fulfills with all values or rejects when one input rejects."
      },
      {
        "term": "Promise.allSettled",
        "meaning": "A combinator that fulfills with a status report for every input."
      },
      {
        "term": "Promise.race",
        "meaning": "A combinator that settles with the first input to settle."
      },
      {
        "term": "Promise.any",
        "meaning": "A combinator that fulfills with the first input to fulfill."
      },
      {
        "term": "AggregateError",
        "meaning": "An error containing several individual failure reasons."
      }
    ],
    "examples": [
      {
        "title": "all: preserve input order",
        "environment": "node",
        "language": "javascript",
        "code": "const slow = new Promise(resolve => setTimeout(() => resolve('slow'), 10));\nconst fast = Promise.resolve('fast');\nPromise.all([slow, fast]).then(values => console.log(JSON.stringify(values)));",
        "walkthrough": [
          "Step 1: fast fulfils before slow.",
          "Step 2: all waits for both, then arranges values in their original input order."
        ],
        "output": "[\"slow\",\"fast\"]"
      },
      {
        "title": "all: one rejection rejects the result",
        "environment": "node",
        "language": "javascript",
        "code": "Promise.all([Promise.resolve('A'), Promise.reject(new Error('B failed'))])\n  .catch(error => console.log(error.message));",
        "walkthrough": [
          "Step 1: A succeeds, but all requires every input to succeed.",
          "Step 2: The B rejection makes the combined promise reject."
        ],
        "output": "B failed"
      },
      {
        "title": "allSettled: report both outcomes",
        "environment": "node",
        "language": "javascript",
        "code": "Promise.allSettled([Promise.resolve('A'), Promise.reject('B failed')])\n  .then(results => {\n    for (const result of results) {\n      console.log(result.status);\n      if (result.status === 'fulfilled') console.log(result.value);\n      else console.log(result.reason);\n    }\n  });",
        "walkthrough": [
          "Step 1: Wait for both outcomes rather than rejecting at B.",
          "Step 2: Each report has status and either value or reason."
        ],
        "output": "fulfilled\nA\nrejected\nB failed"
      },
      {
        "title": "race: the first settlement can be a failure",
        "environment": "node",
        "language": "javascript",
        "code": "const later = new Promise(resolve => setTimeout(() => resolve('later success'), 10));\nPromise.race([Promise.reject(new Error('first failure')), later])\n  .catch(error => console.log(error.message));",
        "walkthrough": [
          "Step 1: The immediate rejection settles first.",
          "Step 2: race rejects without waiting for the later success; that timer still runs."
        ],
        "output": "first failure"
      },
      {
        "title": "any: skip rejections and accept success",
        "environment": "node",
        "language": "javascript",
        "code": "Promise.any([Promise.reject('unavailable'), Promise.resolve('backup')])\n  .then(value => console.log(value));",
        "walkthrough": [
          "Step 1: One failure is not enough to reject any.",
          "Step 2: The successful backup value fulfils the combined promise."
        ],
        "output": "backup"
      },
      {
        "title": "any: all failures produce AggregateError",
        "environment": "node",
        "language": "javascript",
        "code": "Promise.any([Promise.reject('A'), Promise.reject('B')])\n  .catch(error => {\n    console.log(error.name);\n    console.log(error.errors.join(','));\n  });",
        "walkthrough": [
          "Step 1: Both inputs reject, so there is no successful result.",
          "Step 2: The error holds reasons in input order."
        ],
        "output": "AggregateError\nA,B"
      },
      {
        "title": "Later: build an all-like helper for dense arrays",
        "environment": "node",
        "language": "javascript",
        "code": "function allValues(items) {\n  return new Promise((resolve, reject) => {\n    const results = [];\n    let remaining = items.length;\n    if (remaining === 0) {\n      resolve(results);\n      return;\n    }\n    items.forEach((item, index) => {\n      Promise.resolve(item).then(value => {\n        results[index] = value;\n        remaining -= 1;\n        if (remaining === 0) resolve(results);\n      }, reject);\n    });\n  });\n}\nallValues([Promise.resolve('A'), 'B'])\n  .then(values => console.log(values.join('-')));",
        "walkthrough": [
          "Step 1: Allocate one results array and count the unfinished inputs.",
          "Step 2: Promise.resolve lets a plain value and promise use the same handler.",
          "Step 3: Store results by index, not completion order.",
          "Step 4: The last success resolves the array; any rejection reaches reject."
        ],
        "output": "A-B"
      }
    ],
    "keyPoints": [
      "all needs every success and preserves input order.",
      "allSettled always reports every outcome.",
      "race uses the first settlement, including failure.",
      "any uses the first success and rejects only if all fail.",
      "Combinators do not automatically cancel remaining input work."
    ],
    "commonMistakes": [
      "Assuming Promise.all returns results in completion order.",
      "Using race when the first rejection should not end the operation.",
      "Forgetting that Promise.any rejects with AggregateError when every input fails."
    ],
    "links": [
      {
        "title": "Promise API",
        "url": "https://javascript.info/promise-api",
        "kind": "article",
        "language": "English",
        "why": "It compares the built-in combinators with short examples."
      }
    ]
  },
  {
    "topicId": "js-debounce-throttle",
    "summary": "Debounce waits until rapid calls stop, while throttle limits calls to a steady pace. Both helpers reduce repeated work from busy events.",
    "explanation": [
      {
        "heading": "Why delay work",
        "points": [
          "Typing, scrolling, and resizing can create many events in a short time. An event is a message saying that an action or change happened.",
          "A handler is a function that responds to an event. Running expensive work in every handler call can make a page feel slow.",
          "Think of a receptionist receiving many calls. The receptionist can wait for quiet or pass messages along at a controlled pace.",
          "Debounce and throttle return wrappers, which are new functions around original functions. Code calls the wrapper instead of calling the original directly."
        ]
      },
      {
        "heading": "Debounce waits for quiet",
        "points": [
          "Debounce schedules the original function after a delay, which is a chosen wait in milliseconds. Every new wrapper call restarts that wait.",
          "A timer is a scheduled future action. clearTimeout cancels the old timer before setTimeout creates the new one.",
          "When calls finally stop, the original function runs once with the newest arguments. The receptionist delivers only the last message after the phones become quiet.",
          "Use debounce for search suggestions, autosave, or resize calculations. These jobs usually need the final state, not every intermediate state."
        ]
      },
      {
        "heading": "Throttle limits pace",
        "points": [
          "Throttle allows at most one original call during each interval, meaning a fixed block of time. It can run the first call immediately.",
          "A simple throttle ignores calls until its timer finishes. Another design saves the latest ignored call for later, so always state which design you use.",
          "For scrolling or pointer movement, steady updates can be better than one update after silence. Here the receptionist delivers messages regularly.",
          "The interval should fit measured work and user needs. A very short interval may still overload the page, while a long one can feel unresponsive."
        ]
      },
      {
        "heading": "Preserve call details",
        "points": [
          "A wrapper may be called as an object method, so it should preserve this, the object chosen for that call. Normal function syntax receives call-time this.",
          "apply calls the original function with a chosen this value and collected arguments. This makes a reusable helper work with different methods.",
          "Clear timers when later work is no longer wanted, such as when a screen is removed. Otherwise the callback can run after its feature is gone.",
          "Test a single call, many quick calls, and calls after the delay. The code examples show the receptionist rule with visible output."
        ]
      },
      {
        "heading": "Trace a timeline before reading the helper",
        "points": [
          "Debounce with delay 300: call A at 0ms, call B at 100ms, then no calls. A is cancelled; B becomes eligible at 400ms. These are conceptual times, not exact timer guarantees.",
          "Leading-only throttle with delay 300: A at 0ms runs; B at 100ms is ignored; C after the gate reopens runs. This version has no trailing call.",
          "Read the basic debounce first, then its optional receiver-preserving form. Reuse the same wrapper; creating a new wrapper for every event creates unrelated timers."
        ]
      }
    ],
    "terms": [
      {
        "term": "event",
        "meaning": "A message that says an action or change happened."
      },
      {
        "term": "handler",
        "meaning": "A function that responds to an event."
      },
      {
        "term": "debounce",
        "meaning": "Delaying work until calls have stopped for a chosen time."
      },
      {
        "term": "throttle",
        "meaning": "Limiting how often work may run."
      },
      {
        "term": "wrapper",
        "meaning": "A function that adds behavior around another function."
      },
      {
        "term": "timer",
        "meaning": "A scheduled action that runs after a delay."
      }
    ],
    "examples": [
      {
        "title": "Basic debounce: restart the waiting period",
        "environment": "node",
        "language": "javascript",
        "code": "function debounce(fn, delay) {\n  let timer;\n  return function (value) {\n    clearTimeout(timer);\n    timer = setTimeout(() => {\n      fn(value);\n    }, delay);\n  };\n}\nconst search = debounce(value => console.log(value), 10);\nsearch('A');\nsearch('B');",
        "walkthrough": [
          "Step 1: Create the wrapper once; timer belongs to that closure.",
          "Step 2: A schedules work, then B cancels it and schedules replacement work.",
          "Step 3: After the quiet period, the replacement logs only B."
        ],
        "output": "B"
      },
      {
        "title": "Basic leading-only throttle: allow the first call",
        "environment": "node",
        "language": "javascript",
        "code": "function throttle(fn, delay) {\n  let waiting = false;\n  return function (value) {\n    if (waiting) return;\n    waiting = true;\n    fn(value);\n    setTimeout(() => { waiting = false; }, delay);\n  };\n}\nconst report = throttle(value => console.log(value), 10);\nreport('first');\nreport('ignored');\nsetTimeout(() => report('later'), 30);",
        "walkthrough": [
          "Step 1: first runs immediately and closes the gate.",
          "Step 2: The immediate second call sees waiting true and is ignored.",
          "Step 3: The gate-reset timer is scheduled before the later-call timer; later is accepted when it runs."
        ],
        "output": "first\nlater"
      },
      {
        "title": "Later: debounce preserving this, arguments and cancellation",
        "environment": "node",
        "language": "javascript",
        "code": "function debounce(fn, delay) {\n  let timer;\n  function wrapped(...args) {\n    clearTimeout(timer);\n    timer = setTimeout(() => {\n      fn.apply(this, args);\n    }, delay);\n  }\n  wrapped.cancel = function () { clearTimeout(timer); };\n  return wrapped;\n}\nconst user = { name: 'Asha' };\nuser.report = debounce(function (word) {\n  console.log(word + ', ' + this.name);\n}, 10);\nuser.report('Hi');",
        "walkthrough": [
          "Step 1: The regular wrapper receives user as its call-time this.",
          "Step 2: The timer arrow retains that receiver and the latest args.",
          "Step 3: apply forwards them to the original function. Call report.cancel() during teardown to cancel pending work."
        ],
        "output": "Hi, Asha"
      }
    ],
    "keyPoints": [
      "Debounce waits for quiet.",
      "Throttle limits frequency.",
      "Both return wrappers.",
      "Debounce clears its old timer.",
      "Preserve this and arguments when needed.",
      "Throttle designs can differ about final calls."
    ],
    "commonMistakes": [
      "Forgetting to cancel the previous debounce timer.",
      "Using an arrow wrapper when call-time this must be preserved.",
      "Assuming every throttle queues a final ignored call."
    ],
    "links": [
      {
        "title": "Debounce decorator",
        "url": "https://javascript.info/task/debounce",
        "kind": "article",
        "language": "English",
        "why": "It explains quiet-period behavior with a small practical task."
      }
    ],
    "syntax": [
      {
        "title": "Use a wrapper, not the original directly",
        "language": "javascript",
        "code": "const delayedSearch = debounce(search, 300);\ndelayedSearch(\"react\");",
        "parts": [
          {
            "part": "debounce(search, 300)",
            "meaning": "Create one reusable wrapper; 300 is the quiet period in milliseconds."
          },
          {
            "part": "delayedSearch(\"react\")",
            "meaning": "Call the wrapper so it controls when search runs."
          }
        ]
      }
    ]
  },
  {
    "topicId": "js-fetch-abort",
    "summary": "Make a real request, check its HTTP status, then read JSON. Next compare an HTTP error with cancellation. Each example uses its own tiny local Node server.",
    "syntax": [
      {
        "title": "Request, check, read",
        "language": "javascript",
        "code": "const response = await fetch(url);\nif (!response.ok) throw new Error('HTTP ' + response.status);\nconst data = await response.json();",
        "parts": [
          {
            "part": "await fetch(url)",
            "meaning": "Receive response headers/status; a 404 still produces a Response."
          },
          {
            "part": "response.ok",
            "meaning": "True for HTTP status 200 through 299."
          },
          {
            "part": "await response.json()",
            "meaning": "Read the body and parse its JSON, which can also fail."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Before running these examples",
        "points": [
          "Use Node 18 or newer and save each example as its own .mjs file. Run node filename.mjs. The import and server setup create an isolated local fixture, not a fake fetch replacement.",
          "Focus first on the lines inside try: request -> status check -> JSON read. In a browser the same fetch calls are available, but the Node server setup would run separately.",
          "finally closes the local server even if a request fails. No API key, live account or internet connection is needed for these loopback requests."
        ]
      },
      {
        "heading": "A request and response",
        "points": [
          "fetch(url) starts an HTTP request, a standard message sent between a client and server. It returns a promise, an object representing a result that will arrive later.",
          "Await pauses only the async function until that promise settles. The result is a Response object, which contains status information and methods for reading its body.",
          "Think of fetch as ordering a package. Receiving a package at the door is not proof that the item inside is the one you ordered."
        ]
      },
      {
        "heading": "Check errors",
        "points": [
          "A fetch promise rejects for network-level failures, such as no connection or an aborted request. A server response such as 404 or 500 still usually resolves to a Response.",
          "Check response.ok before reading successful data. ok is true for HTTP status codes from 200 through 299.",
          "If ok is false, throw an Error with useful status information. A catch block can then show a safe message or choose a recovery action."
        ]
      },
      {
        "heading": "Read data",
        "points": [
          "response.json() reads the response body and parses JSON text into JavaScript data. It also returns a promise, so await it inside an async function.",
          "A response body can be read once because it is a stream, meaning data arrives in sequence. Choose json(), text(), blob(), or another reader based on the expected content.",
          "The package comparison returns here: check the label with ok, then open the package once using the matching reader."
        ]
      },
      {
        "heading": "Cancel safely",
        "points": [
          "AbortController is an object that owns a signal, a cancellation message shared with work. Pass controller.signal in fetch options.",
          "Calling controller.abort() marks the signal aborted and makes a pending fetch reject. In a catch block, recognize AbortError so normal cancellation is not shown as a failure.",
          "Abort old searches when a newer search starts, and abort requests when their page is discarded. Cancellation saves unnecessary work but does not replace normal error handling."
        ]
      }
    ],
    "terms": [
      {
        "term": "HTTP",
        "meaning": "A standard set of messages used by browsers and servers."
      },
      {
        "term": "promise",
        "meaning": "An object representing a result that may arrive later."
      },
      {
        "term": "Response",
        "meaning": "The object fetch provides for an HTTP reply."
      },
      {
        "term": "AbortController",
        "meaning": "An object used to signal that cancelable work should stop."
      },
      {
        "term": "JSON",
        "meaning": "A text format commonly used to exchange simple data."
      }
    ],
    "examples": [
      {
        "title": "Fetch real JSON from a local HTTP endpoint",
        "environment": "node",
        "language": "javascript",
        "code": "import { createServer } from 'node:http';\n\n// Local lesson server; no external service is called.\nconst server = createServer((request, response) => {\n  response.writeHead(200, { 'Content-Type': 'application/json', 'Connection': 'close' });\n  response.end(\"{\\\"name\\\":\\\"Asha\\\"}\");\n});\nawait new Promise(resolve => server.listen(0, '127.0.0.1', resolve));\nconst url = 'http://127.0.0.1:' + server.address().port;\n\ntry {\n  const response = await fetch(url);\n  if (!response.ok) throw new Error('HTTP ' + response.status);\n  const user = await response.json();\n  console.log(response.status);\n  console.log(user.name);\n} finally {\n  await new Promise(resolve => server.close(resolve));\n}",
        "walkthrough": [
          "Step 1: Start the tiny HTTP server on a free local port.",
          "Step 2: fetch actually requests that address and receives a Response.",
          "Step 3: Check status before parsing; json() produces the user object.",
          "Step 4: Print the status and name, then close the server."
        ],
        "output": "200\nAsha"
      },
      {
        "title": "HTTP failure: fetch resolves but ok is false",
        "environment": "node",
        "language": "javascript",
        "code": "import { createServer } from 'node:http';\n\n// Local lesson server; no external service is called.\nconst server = createServer((request, response) => {\n  response.writeHead(404, { 'Content-Type': 'application/json', 'Connection': 'close' });\n  response.end(\"{\\\"message\\\":\\\"Not found\\\"}\");\n});\nawait new Promise(resolve => server.listen(0, '127.0.0.1', resolve));\nconst url = 'http://127.0.0.1:' + server.address().port;\n\ntry {\n  const response = await fetch(url);\n  console.log(response.ok);\n  if (!response.ok) throw new Error('HTTP ' + response.status);\n  console.log(await response.json());\n} catch (error) {\n  console.log(error.message);\n} finally {\n  await new Promise(resolve => server.close(resolve));\n}",
        "walkthrough": [
          "Step 1: The server sends a genuine 404 response.",
          "Step 2: fetch resolves normally; response.ok is false.",
          "Step 3: The explicit throw routes the HTTP failure to catch; the success-body log is skipped."
        ],
        "output": "false\nHTTP 404"
      },
      {
        "title": "Cancel an actual fetch request",
        "environment": "node",
        "language": "javascript",
        "code": "import { createServer } from 'node:http';\n\n// Local lesson server; no external service is called.\nconst server = createServer((request, response) => {\n  response.writeHead(200, { 'Content-Type': 'application/json', 'Connection': 'close' });\n  response.end(\"{\\\"name\\\":\\\"Asha\\\"}\");\n});\nawait new Promise(resolve => server.listen(0, '127.0.0.1', resolve));\nconst url = 'http://127.0.0.1:' + server.address().port;\n\ntry {\n  const controller = new AbortController();\n  const pending = fetch(url, { signal: controller.signal });\n  controller.abort();\n  await pending;\n} catch (error) {\n  console.log(error.name);\n} finally {\n  server.closeAllConnections();\n  await new Promise(resolve => server.close(resolve));\n}",
        "walkthrough": [
          "Step 1: Pass the signal to the real fetch call.",
          "Step 2: Abort immediately before the promise can complete; awaiting it throws AbortError.",
          "Step 3: This is expected cancellation, not an HTTP status failure. Close any fixture connection and its server."
        ],
        "output": "AbortError"
      }
    ],
    "keyPoints": [
      "fetch resolves for HTTP error responses.",
      "Check response.ok.",
      "Body readers return promises.",
      "A response body is read once.",
      "AbortController cancels pending fetch work."
    ],
    "commonMistakes": [
      "Treating a 404 response as an automatic rejected promise.",
      "Calling response.json twice on the same body.",
      "Showing an expected abort as a user-facing error."
    ],
    "links": [
      {
        "title": "Fetch: Abort",
        "url": "https://javascript.info/fetch-abort",
        "kind": "article",
        "language": "English",
        "why": "It explains the controller and signal with direct examples."
      }
    ]
  },
  {
    "topicId": "js-dom",
    "summary": "The DOM is the browser object tree for a web page. JavaScript uses it to find elements and safely change their text, classes, and children.",
    "syntax": [
      {
        "title": "Select elements",
        "language": "javascript",
        "code": "const element = document.querySelector(selector);\nconst elements = document.querySelectorAll(selector);",
        "parts": [
          {
            "part": "document.querySelector(selector)",
            "meaning": "Returns the first matching element or null."
          },
          {
            "part": "selector",
            "meaning": "A valid CSS selector string; invalid selectors throw SyntaxError."
          },
          {
            "part": "document.querySelectorAll(selector)",
            "meaning": "Returns a static NodeList of all matching elements."
          }
        ]
      },
      {
        "title": "Create, update and append",
        "language": "javascript",
        "code": "const element = document.createElement(tagName);\nelement.textContent = text;\nelement.classList.add(className);\nelement.classList.remove(oldClassName);\nelement.classList.toggle(toggleClassName, condition);\nelement.setAttribute(attributeName, attributeValue);\nparent.append(element);",
        "parts": [
          {
            "part": "document.createElement(tagName)",
            "meaning": "Creates a detached element with the given tag name."
          },
          {
            "part": "element.textContent = text",
            "meaning": "Replaces the element content with text rather than parsing HTML."
          },
          {
            "part": "element.classList.add(className)",
            "meaning": "Adds a CSS class token."
          },
          {
            "part": "element.classList.remove(oldClassName)",
            "meaning": "Removes a CSS class token."
          },
          {
            "part": "element.classList.toggle(toggleClassName, condition)",
            "meaning": "Adds the class when condition is true and removes it when false."
          },
          {
            "part": "element.setAttribute(attributeName, attributeValue)",
            "meaning": "Sets the named attribute to the supplied value converted to a string."
          },
          {
            "part": "parent.append(element)",
            "meaning": "Inserts the element at the end of parent, moving it if already attached."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "The page as objects",
        "points": [
          "The Document Object Model, called the DOM, is the browser's object tree for an HTML page. An object is a value with named properties and actions.",
          "A node is one item in that tree, and an element is a node representing an HTML tag. document is the starting object for the whole page.",
          "Think of the page as a family tree. Parent elements contain child elements, and each child may contain further children.",
          "Changing a DOM element changes the live page the browser shows. It does not rewrite the original HTML file on disk."
        ]
      },
      {
        "heading": "Find the right element",
        "points": [
          "A selector is a CSS-style pattern for finding elements, such as '#save' or '.notice'. Choose labels tied to the feature rather than a fragile tree position.",
          "document.querySelector(selector) returns the first matching element, or null when none match. Check for null before using a result.",
          "document.querySelectorAll(selector) returns a NodeList, a list-like collection of all matches. It is useful when a change applies to several elements.",
          "In the family-tree comparison, selection finds the branch with the requested label. Keeping the selected reference can avoid repeated searches."
        ]
      },
      {
        "heading": "Change content and classes",
        "points": [
          "textContent reads or replaces plain text inside an element. It is the safer default for text that may include angle brackets.",
          "classList is an element property for CSS class names, which are reusable labels used for styling. classList.add adds one label without replacing the others.",
          "createElement makes a new detached element, meaning it is not yet in the page tree. Set its text before placing it where users can see it.",
          "append attaches a node as the last child of another element. The new family-tree branch becomes part of the live document then."
        ]
      },
      {
        "heading": "Update safely",
        "points": [
          "innerHTML parses a string as HTML, so untrusted text can create unwanted markup. Prefer textContent and created elements unless trusted HTML is required.",
          "A DOM update should handle missing selections and empty lists. Small checks stop code from trying to change null.",
          "Use classes for presentation instead of filling JavaScript with visual style details. This keeps page structure, behavior, and appearance easier to change.",
          "Test ordinary text and text containing special characters. The example connects selection, text, classes, creation, and attachment in one small update."
        ]
      }
    ],
    "terms": [
      {
        "term": "DOM",
        "meaning": "The browser object tree representing a web page."
      },
      {
        "term": "node",
        "meaning": "One item in the DOM tree."
      },
      {
        "term": "element",
        "meaning": "A node that represents an HTML tag."
      },
      {
        "term": "selector",
        "meaning": "A CSS-style pattern used to find elements."
      },
      {
        "term": "textContent",
        "meaning": "A property for an element's plain text."
      },
      {
        "term": "classList",
        "meaning": "A property used to add and remove CSS classes."
      }
    ],
    "examples": [
      {
        "title": "Select and update a message",
        "environment": "browser",
        "html": "<p id=\"message\"></p>",
        "code": "const message = document.querySelector('#message');\nmessage.textContent = 'Ready';\nmessage.classList.add('visible');\nconsole.log(`${message.textContent}:${message.classList.contains('visible')}`);",
        "walkthrough": [
          "Step 1: querySelector finds the real element whose id is message.",
          "Step 2: textContent replaces that element's plain text.",
          "Step 3: classList adds the visible CSS class.",
          "Step 4: The log reads back the text and confirms the class.",
          "Step 5: The output is the shown line."
        ],
        "output": "Ready:true"
      },
      {
        "title": "Create a list item",
        "environment": "browser",
        "html": "<ul id=\"tasks\"></ul>",
        "code": "const list = document.querySelector('#tasks');\nconst item = document.createElement('li');\nitem.textContent = 'Read notes';\nitem.classList.add('task');\nlist.append(item);\nconsole.log(`${list.children.length}:${list.lastElementChild.textContent}`);",
        "walkthrough": [
          "Step 1: querySelector finds the real task list.",
          "Step 2: createElement makes a detached li element.",
          "Step 3: textContent gives the new item plain text.",
          "Step 4: classList adds its task class.",
          "Step 5: append attaches the new item to the list.",
          "Step 6: The log reads the number of children and newest text.",
          "Step 7: The output is the shown line."
        ],
        "output": "1:Read notes"
      }
    ],
    "keyPoints": [
      "The DOM is a live page tree.",
      "querySelector returns the first match or null.",
      "textContent sets plain text.",
      "classList changes CSS labels.",
      "createElement makes a detached node.",
      "append attaches a child."
    ],
    "commonMistakes": [
      "Calling a method on a null selection.",
      "Using innerHTML for untrusted text.",
      "Expecting createElement to show an item before appending it."
    ],
    "links": [
      {
        "title": "Document",
        "url": "https://javascript.info/document",
        "kind": "article",
        "language": "English",
        "why": "It introduces DOM trees, finding elements, and safe document changes."
      }
    ]
  },
  {
    "topicId": "js-dom-events",
    "summary": "Start with one real button click. Then trace nested clicks, delegate from a parent, and compare cancelling a default action with stopping propagation.",
    "syntax": [
      {
        "title": "One button listener",
        "language": "javascript",
        "code": "const button = document.querySelector('#save');\nbutton.addEventListener('click', event => {\n  console.log('clicked');\n});",
        "parts": [
          {
            "part": "addEventListener",
            "meaning": "Register a callback; it runs when the event happens, not during registration."
          },
          {
            "part": "event",
            "meaning": "The browser-supplied object describing the action."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Start here: register, then trigger",
        "points": [
          "addEventListener stores a function to run when the event happens. First try a real button with the mouse or keyboard.",
          "The sample code uses button.click() only to make the shown output repeatable. When exploring manually, remove that last line and click the button yourself.",
          "For a form submit, event.preventDefault() keeps the browser from navigating away. This does not automatically stop the submit event from bubbling."
        ]
      },
      {
        "heading": "An event travels",
        "points": [
          "An event is a browser message saying an action happened, such as a click. A listener is a function registered to react to that message.",
          "The target is the deepest element where the event began. It stays the same even while listeners on outer elements run.",
          "Think of a note traveling through rooms in a house. The note starts in one room, then can travel through the rooms around it.",
          "Most click events travel in two directions: capturing travels from outer ancestors down, then bubbling travels from the target back up. An ancestor is a containing element higher in the tree."
        ]
      },
      {
        "heading": "Capture and bubble",
        "points": [
          "addEventListener registers a listener on an element. Passing true as its third argument asks that listener to run during capturing.",
          "Without that capture option, a click listener normally runs during bubbling. A target listener runs between the capture and bubble parts of the route.",
          "event.currentTarget is the element whose listener is running now, unlike event.target. This difference matters when one parent handles many children.",
          "The first example prints the route so the house comparison becomes visible: outer capture, inner target, then outer bubble."
        ]
      },
      {
        "heading": "Delegate shared work",
        "points": [
          "Delegation means placing one listener on a common parent instead of a listener on every child. Bubbling lets the parent receive child clicks.",
          "The parent checks event.target to learn which child started the event. closest can find a matching ancestor when a click begins inside a child label or icon.",
          "Delegation also works for matching children added later, because their events still bubble to the existing parent. This can reduce repeated setup.",
          "Only act on targets inside the intended parent. This avoids accidentally handling an event from another nearby tree."
        ]
      },
      {
        "heading": "Control the event",
        "points": [
          "Some events have a default action, meaning browser behavior that happens unless code cancels it. A link click normally tries to navigate.",
          "preventDefault asks the browser not to perform that cancelable default action. It does not stop other listeners from running.",
          "stopPropagation stops the event from continuing to further elements on its route. Use it sparingly because outer code may depend on bubbling.",
          "Choose delegation before stopping propagation where possible. The second example shows a parent handling a list click while canceling a link's default action."
        ]
      }
    ],
    "terms": [
      {
        "term": "event",
        "meaning": "A browser message that says an action happened."
      },
      {
        "term": "listener",
        "meaning": "A function registered to respond to an event."
      },
      {
        "term": "target",
        "meaning": "The deepest element where an event began."
      },
      {
        "term": "capturing",
        "meaning": "The event phase that travels from outer elements toward the target."
      },
      {
        "term": "bubbling",
        "meaning": "The event phase that travels from the target toward outer elements."
      },
      {
        "term": "delegation",
        "meaning": "A parent listener handling events from its children."
      }
    ],
    "examples": [
      {
        "title": "One real button click",
        "environment": "browser",
        "language": "javascript",
        "code": "const button = document.querySelector('#save');\nbutton.addEventListener('click', () => {\n  console.log('Saved');\n});\nbutton.click();",
        "walkthrough": [
          "Step 1: Select the actual button from the HTML fixture.",
          "Step 2: Register a click handler without calling it.",
          "Step 3: click() triggers one real DOM click event and the handler logs Saved."
        ],
        "output": "Saved",
        "html": "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>JavaScript lesson</title></head><body><button id=\"save\" type=\"button\">Save</button></body></html>"
      },
      {
        "title": "Read target versus currentTarget",
        "environment": "browser",
        "language": "javascript",
        "code": "const outer = document.querySelector('#outer');\nconst inner = document.querySelector('#inner');\nouter.addEventListener('click', event => {\n  console.log(event.target.id);\n  console.log(event.currentTarget.id);\n});\ninner.click();",
        "walkthrough": [
          "Step 1: The click starts on inner and bubbles to outer.",
          "Step 2: target is still inner; currentTarget is outer because its listener is currently running."
        ],
        "output": "inner\nouter",
        "html": "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>JavaScript lesson</title></head><body><div id=\"outer\"><button id=\"inner\" type=\"button\">Save</button></div></body></html>"
      },
      {
        "title": "Trace capture, target and bubble",
        "environment": "browser",
        "language": "javascript",
        "code": "const outer = document.querySelector('#outer');\nconst inner = document.querySelector('#inner');\nouter.addEventListener('click', () => console.log('capture'), true);\ninner.addEventListener('click', () => console.log('target'));\nouter.addEventListener('click', () => console.log('bubble'));\ninner.click();",
        "walkthrough": [
          "Step 1: The outer capturing listener runs on the way toward the target.",
          "Step 2: Run the target listener, then the outer bubbling listener."
        ],
        "output": "capture\ntarget\nbubble",
        "html": "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>JavaScript lesson</title></head><body><div id=\"outer\"><button id=\"inner\" type=\"button\">Save</button></div></body></html>"
      },
      {
        "title": "Cancel submission without stopping propagation",
        "environment": "browser",
        "language": "javascript",
        "code": "const form = document.querySelector('#signup');\nconst outer = document.querySelector('#outer');\nform.addEventListener('submit', event => {\n  event.preventDefault();\n  console.log('navigation prevented: ' + event.defaultPrevented);\n});\nouter.addEventListener('submit', () => console.log('still bubbles'));\nform.requestSubmit();",
        "walkthrough": [
          "Step 1: requestSubmit performs the normal submit-event path.",
          "Step 2: preventDefault cancels form navigation.",
          "Step 3: The event still reaches the containing element's listener."
        ],
        "output": "navigation prevented: true\nstill bubbles",
        "html": "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>JavaScript lesson</title></head><body><div id=\"outer\"><form id=\"signup\"><button type=\"submit\">Sign up</button></form></div></body></html>"
      },
      {
        "title": "Stop propagation without claiming to cancel a default",
        "environment": "browser",
        "language": "javascript",
        "code": "const outer = document.querySelector('#outer');\nconst inner = document.querySelector('#inner');\nouter.addEventListener('click', () => console.log('outer'));\ninner.addEventListener('click', event => {\n  event.stopPropagation();\n  console.log('inner');\n});\ninner.click();",
        "walkthrough": [
          "Step 1: The inner handler logs and stops the event from reaching outer.",
          "Step 2: This button has no submit/navigation action; stopPropagation itself does not cancel browser defaults."
        ],
        "output": "inner",
        "html": "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>JavaScript lesson</title></head><body><div id=\"outer\"><button id=\"inner\" type=\"button\">Save</button></div></body></html>"
      },
      {
        "title": "Delegate clicks, including nested text",
        "environment": "browser",
        "language": "javascript",
        "code": "const menu = document.querySelector('#menu');\nmenu.addEventListener('click', event => {\n  const button = event.target.closest('button[data-action]');\n  if (!button || !menu.contains(button)) return;\n  console.log(button.dataset.action);\n});\nmenu.querySelector('span').click();",
        "walkthrough": [
          "Step 1: The deepest clicked element is the span, not the button.",
          "Step 2: closest finds its button, and the containment guard checks the intended menu.",
          "Step 3: Read the action from the matched button. The parent listener can also handle buttons added later."
        ],
        "output": "save",
        "html": "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>JavaScript lesson</title></head><body><div id=\"menu\"><button type=\"button\" data-action=\"save\"><span>Save</span></button></div></body></html>"
      }
    ],
    "keyPoints": [
      "Events have a target.",
      "Capturing runs from outer to inner.",
      "Bubbling runs from inner to outer.",
      "Delegation uses a parent listener.",
      "preventDefault cancels browser behavior.",
      "stopPropagation stops further travel."
    ],
    "commonMistakes": [
      "Confusing event.target with event.currentTarget.",
      "Expecting preventDefault to stop bubbling.",
      "Using stopPropagation when delegation would be clearer."
    ],
    "links": [
      {
        "title": "Bubbling and capturing",
        "url": "https://javascript.info/bubbling-and-capturing",
        "kind": "article",
        "language": "English",
        "why": "It explains the event route and target with direct browser examples."
      }
    ]
  },
  {
    "topicId": "js-web-storage",
    "summary": "Use the real browser APIs to store a small preference, retrieve JSON safely and create/delete a lesson cookie. Compare what survives a reload and a new tab.",
    "syntax": [
      {
        "title": "Store and retrieve text",
        "language": "javascript",
        "code": "localStorage.setItem('lesson.theme', 'dark');\nconst theme = localStorage.getItem('lesson.theme');",
        "parts": [
          {
            "part": "setItem",
            "meaning": "Store a string under a key for this origin."
          },
          {
            "part": "getItem",
            "meaning": "Read the string or null if the key is missing."
          }
        ]
      },
      {
        "title": "Remove one key",
        "language": "javascript",
        "code": "localStorage.removeItem('lesson.theme');",
        "parts": [
          {
            "part": "removeItem",
            "meaning": "Delete only the selected key, not every saved value."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "1. Run these in a real browser page",
        "points": [
          "Use a normal HTTP/HTTPS page rather than relying on file:// storage behaviour. These examples use real localStorage, sessionStorage and document.cookie, not a Map substitute.",
          "An origin is the combination of scheme, host and port. Storage for localhost:5173 is separate from another port or the deployed website.",
          "The lesson uses keys starting with lesson. Do not call clear() on an app origin just to test; that removes unrelated saved values too."
        ]
      },
      {
        "heading": "2. localStorage and sessionStorage",
        "points": [
          "Both store strings; getItem returns null for a missing key. setItem replaces the value under that key.",
          "localStorage normally survives reloads and closing/reopening the browser. sessionStorage survives reloads within its tab session, but a separately opened tab normally has a separate session area.",
          "A new tab opened by another page can initially receive a copy of that page's sessionStorage. They then remain separate; do not equate all new-tab cases with an empty store.",
          "Storage may be blocked, full or cleared. Use try/catch where storage is optional, and treat recovered data as input that may be outdated or malformed."
        ]
      },
      {
        "heading": "3. Store structured data as JSON text",
        "points": [
          "setItem does not store a live object. JSON.stringify packages suitable data into text; JSON.parse reconstructs it.",
          "A null result means no saved key. Invalid JSON throws; handle that case and use a fallback instead of crashing.",
          "Parsing success does not validate the shape. Check required fields before using saved data."
        ]
      },
      {
        "heading": "4. Cookies have a different job",
        "points": [
          "Cookies can be included automatically on matching HTTP requests; web storage is not automatically sent to the server.",
          "document.cookie can create a small script-readable cookie and reads the script-accessible cookies for the page. It cannot read or create an HttpOnly cookie.",
          "Path and lifetime affect where a cookie applies and when it expires. Deleting one requires its name and matching path/domain scope.",
          "The plain HTTP lesson cookie is deliberately not an authentication cookie. Production authentication normally needs server-set HttpOnly, Secure and appropriate SameSite attributes; JavaScript storage is not a safe place for passwords or session secrets."
        ]
      }
    ],
    "terms": [
      {
        "term": "origin",
        "meaning": "A page's protocol, host, and port together."
      },
      {
        "term": "localStorage",
        "meaning": "Browser string storage that normally persists."
      },
      {
        "term": "sessionStorage",
        "meaning": "Browser string storage limited to a tab session."
      },
      {
        "term": "cookie",
        "meaning": "Small browser data that may be sent with requests."
      },
      {
        "term": "JSON",
        "meaning": "Text format for simple structured data."
      }
    ],
    "examples": [
      {
        "title": "Save a preference in localStorage",
        "environment": "browser",
        "language": "javascript",
        "code": "localStorage.setItem('lesson.theme', 'dark');\nconsole.log(localStorage.getItem('lesson.theme'));\nconsole.log(localStorage.getItem('lesson.missing.key'));",
        "walkthrough": [
          "Step 1: Store dark under a lesson-only key.",
          "Step 2: Read the stored text; reading a never-created key gives null.",
          "Step 3: Reloading the same origin does not normally remove lesson.theme. Clean up afterward with removeItem."
        ],
        "output": "dark\nnull",
        "html": "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>JavaScript lesson</title></head><body><p>Run on an HTTP page. Reload afterward and inspect lesson.theme in DevTools Application/Storage.</p></body></html>"
      },
      {
        "title": "Read and remove a sessionStorage key",
        "environment": "browser",
        "language": "javascript",
        "code": "sessionStorage.setItem('lesson.draft', 'hello');\nconsole.log(sessionStorage.getItem('lesson.draft'));\nsessionStorage.removeItem('lesson.draft');\nconsole.log(sessionStorage.getItem('lesson.draft'));",
        "walkthrough": [
          "Step 1: Store and retrieve text using the actual sessionStorage API.",
          "Step 2: Remove the one lesson key; getItem now returns null."
        ],
        "output": "hello\nnull",
        "html": "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>JavaScript lesson</title></head><body><p>sessionStorage belongs to this tab session. Use DevTools to compare it with localStorage.</p></body></html>"
      },
      {
        "title": "Store JSON and validate its shape",
        "environment": "browser",
        "language": "javascript",
        "code": "localStorage.setItem('lesson.settings', JSON.stringify({ size: 16 }));\nconst text = localStorage.getItem('lesson.settings');\ntry {\n  const settings = text === null ? null : JSON.parse(text);\n  if (!settings || typeof settings.size !== 'number') {\n    throw new Error('Invalid settings');\n  }\n  console.log(settings.size);\n} catch {\n  console.log('Use default settings');\n}\nlocalStorage.removeItem('lesson.settings');",
        "walkthrough": [
          "Step 1: Serialize the object before saving.",
          "Step 2: Read text, parse it and verify size before use.",
          "Step 3: Remove only the temporary settings key."
        ],
        "output": "16",
        "html": "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>JavaScript lesson</title></head><body><p>A small saved settings record.</p></body></html>"
      },
      {
        "title": "Recover from malformed saved JSON",
        "environment": "browser",
        "language": "javascript",
        "code": "localStorage.setItem('lesson.settings', '{bad}');\ntry {\n  JSON.parse(localStorage.getItem('lesson.settings'));\n} catch {\n  console.log('Use default settings');\n}\nlocalStorage.removeItem('lesson.settings');",
        "walkthrough": [
          "Step 1: The saved string is deliberately malformed.",
          "Step 2: catch selects the fallback; cleanup removes the lesson key."
        ],
        "output": "Use default settings",
        "html": "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>JavaScript lesson</title></head><body><p>Corrupt lesson data should not crash a page.</p></body></html>"
      },
      {
        "title": "Create and delete a script-readable cookie",
        "environment": "browser",
        "language": "javascript",
        "code": "document.cookie = 'lessonTheme=dark; Path=/; SameSite=Lax';\nconsole.log(document.cookie.split('; ').includes('lessonTheme=dark'));\ndocument.cookie = 'lessonTheme=; Max-Age=0; Path=/; SameSite=Lax';\nconsole.log(document.cookie.split('; ').includes('lessonTheme=dark'));",
        "walkthrough": [
          "Step 1: Create a cookie scoped to the current host and root path.",
          "Step 2: The cookie is readable because it is not HttpOnly.",
          "Step 3: Expire it with the same name and path, then confirm it is absent."
        ],
        "output": "true\nfalse",
        "html": "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>JavaScript lesson</title></head><body><p>Run on localhost HTTP or HTTPS. This is a preference example, not an authentication design.</p></body></html>"
      }
    ],
    "keyPoints": [
      "Storage values are strings.",
      "localStorage persists.",
      "sessionStorage is tab-based.",
      "Cookies may travel with requests.",
      "Do not casually store secrets."
    ],
    "commonMistakes": [
      "Storing objects without JSON conversion.",
      "Assuming a missing key is an empty string.",
      "Saving sensitive values in readable storage."
    ],
    "links": [
      {
        "title": "LocalStorage, sessionStorage",
        "url": "https://javascript.info/localstorage",
        "kind": "article",
        "language": "English",
        "why": "It compares the two browser storage areas."
      }
    ]
  },
  {
    "topicId": "js-memory",
    "summary": "A feature can stop being useful while a listener still retains its data. Reproduce that ownership mistake, then remove the exact listener during cleanup.",
    "explanation": [
      {
        "heading": "Automatic collection",
        "points": [
          "JavaScript allocates memory for values and uses garbage collection to reclaim unreachable objects. Reachable means a value can still be found from a starting reference.",
          "Roots are values the engine treats as starting points, including current local variables and global references. If a chain of references leads from a root to an object, it stays alive.",
          "Imagine a house with strings tied to useful boxes. A box can be removed only when no string connects it back to the house."
        ]
      },
      {
        "heading": "What leaks",
        "points": [
          "A memory leak is memory that remains allocated even though the program no longer needs it. The collector cannot guess that a reachable value is logically useless.",
          "A long-lived listener can retain its callback, and that callback can retain data or DOM nodes. A timer or interval can also keep running and retain values through its callback.",
          "The string comparison connects to code: a global array, listener, or timer is a string from the house. Remove it when its feature ends."
        ]
      },
      {
        "heading": "Avoid leaks",
        "points": [
          "Call removeEventListener with the same target, event type, listener function, and relevant capture setting used when adding it. Keep a named callback when removal is needed.",
          "Call clearTimeout or clearInterval for scheduled work that should not survive teardown. Avoid unbounded caches; give caches a maximum size, expiration rule, or explicit clear action.",
          "For DOM features, discard references to nodes after removing them and detach feature listeners. WeakMap can associate metadata with objects without preventing those object keys from being collected."
        ]
      },
      {
        "heading": "Investigate",
        "points": [
          "Growing memory after repeating the same screen action is a warning sign, not proof by itself. Compare heap snapshots and inspect retaining paths, which show why an object remains reachable.",
          "Do not depend on a specific moment when garbage collection runs. It is automatic and engine-controlled, so program correctness must not require immediate collection.",
          "First fix ownership: decide who creates each listener or timer and who disposes it. Small cleanup functions make the lifecycle clear and testable."
        ]
      },
      {
        "heading": "What these examples prove",
        "points": [
          "A listener still firing after a feature closes demonstrates missed cleanup. It does not measure how many bytes were retained or when garbage collection ran.",
          "Compare the leaking and cleaned-up examples before using heap snapshots. In DevTools, repeated open/close actions and retaining paths help investigate actual memory growth.",
          "Dropping one variable does not guarantee an object is unreachable: other references may still exist. Garbage collection timing is not a deterministic test assertion."
        ]
      }
    ],
    "terms": [
      {
        "term": "garbage collection",
        "meaning": "Automatic reclaiming of unreachable memory."
      },
      {
        "term": "reachable",
        "meaning": "Still findable through references from a root."
      },
      {
        "term": "memory leak",
        "meaning": "Memory kept although the program no longer needs it."
      },
      {
        "term": "listener",
        "meaning": "A callback registered to respond to an event."
      },
      {
        "term": "WeakMap",
        "meaning": "A map whose object keys do not keep those keys alive."
      }
    ],
    "examples": [
      {
        "title": "Problem: a closed feature still has a listener",
        "environment": "browser",
        "language": "javascript",
        "code": "const button = document.querySelector('#update');\nfunction openPanel() {\n  const panelData = { title: 'Old panel' };\n  button.addEventListener('click', () => {\n    console.log(panelData.title);\n  });\n}\nopenPanel();\n// The UI feature is considered closed, but no listener was removed.\nbutton.click();",
        "walkthrough": [
          "Step 1: Register a callback that closes over panelData.",
          "Step 2: Even after openPanel returns and the UI feature is considered closed, the live button retains the callback.",
          "Step 3: The callback can still reach panelData; the stale log reveals the missing cleanup."
        ],
        "output": "Old panel",
        "html": "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>JavaScript lesson</title></head><body><button id=\"update\" type=\"button\">Update</button></body></html>"
      },
      {
        "title": "Fix: return a cleanup function",
        "environment": "browser",
        "language": "javascript",
        "code": "const button = document.querySelector('#update');\nfunction openPanel() {\n  const panelData = { title: 'Active panel' };\n  function onUpdate() { console.log(panelData.title); }\n  button.addEventListener('click', onUpdate);\n  return function closePanel() {\n    button.removeEventListener('click', onUpdate);\n  };\n}\nconst closePanel = openPanel();\nbutton.click();\nclosePanel();\nbutton.click();",
        "walkthrough": [
          "Step 1: Retain the named callback so removal uses the identical function.",
          "Step 2: The first click logs once while the feature is active.",
          "Step 3: Cleanup removes the listener; the second click produces no stale update. Collection remains up to the engine."
        ],
        "output": "Active panel",
        "html": "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>JavaScript lesson</title></head><body><button id=\"update\" type=\"button\">Update</button></body></html>"
      },
      {
        "title": "Stop a repeating timer",
        "environment": "node",
        "language": "javascript",
        "code": "let count = 0;\nconst timer = setInterval(() => {\n  count += 1;\n  console.log(count);\n  clearInterval(timer);\n}, 10);",
        "walkthrough": [
          "Step 1: The interval callback runs and logs once.",
          "Step 2: clearInterval cancels future callbacks; no repeated work remains."
        ],
        "output": "1"
      },
      {
        "title": "Dropping one reference does not drop every reference",
        "environment": "node",
        "language": "javascript",
        "code": "let first = { name: 'draft' };\nconst second = first;\nfirst = null;\nconsole.log(second.name);",
        "walkthrough": [
          "Step 1: Both variables originally refer to the same object.",
          "Step 2: Setting first to null leaves second referring to it, so it remains usable."
        ],
        "output": "draft"
      }
    ],
    "keyPoints": [
      "Collection uses reachability.",
      "Reachable does not mean useful.",
      "Listeners can retain data.",
      "Clear unwanted timers.",
      "Do not rely on collection timing."
    ],
    "commonMistakes": [
      "Expecting garbage collection to remove a globally referenced object.",
      "Adding listeners without a cleanup plan.",
      "Using an unlimited cache for changing data."
    ],
    "links": [
      {
        "title": "Garbage collection",
        "url": "https://javascript.info/garbage-collection",
        "kind": "article",
        "language": "English",
        "why": "It explains reachability with simple reference diagrams."
      }
    ]
  },
  {
    "topicId": "js-polyfills",
    "summary": "Build readable map-like, filter-like, reduce-like and bind-like helpers. State their limits: these teaching functions are not complete native-method polyfills.",
    "explanation": [
      {
        "heading": "1. A learning helper versus a polyfill",
        "points": [
          "A polyfill supplies a missing standard feature. A correct production polyfill must follow its full contract, including unusual inputs and property behaviour.",
          "These standalone helpers teach the core loops without modifying built-in prototypes. Use native methods or a tested compatibility library in an application.",
          "Array helpers below accept dense ordinary arrays only, not sparse arrays, inherited index properties, generic array-like receivers or an optional thisArg. They pass value, index and array to the callback."
        ]
      },
      {
        "heading": "2. map versus filter",
        "points": [
          "map stores the callback's returned value for each item. filter stores the original item only when the callback returns a truthy result.",
          "Both create a fresh result array. A callback can still mutate shared objects; returning a new array is not a deep-copy guarantee."
        ]
      },
      {
        "heading": "3. reduce has a running result",
        "points": [
          "With an explicit initial value, begin with that value and visit every item. Without one, use the first item and begin at index 1.",
          "An empty array with no initial value throws TypeError. Distinguish an omitted initial value from an explicitly supplied undefined by checking arguments.length."
        ]
      },
      {
        "heading": "4. bind returns a wrapper",
        "points": [
          "The bind-like helper returns a regular function that forwards calls using apply. It combines prefilled and later arguments.",
          "This helper supports ordinary calls only. It does not reproduce native bound-function constructor behaviour, length/name properties or every function edge case. Native bind should remain the application default."
        ]
      }
    ],
    "terms": [
      {
        "term": "polyfill",
        "meaning": "Code that supplies a missing standard feature."
      },
      {
        "term": "feature detection",
        "meaning": "Checking whether a feature exists before using or adding it."
      },
      {
        "term": "callback",
        "meaning": "A function another function receives and later calls."
      },
      {
        "term": "accumulator",
        "meaning": "The running result built while combining items."
      },
      {
        "term": "bind",
        "meaning": "Creating a function with a fixed this value."
      },
      {
        "term": "prototype",
        "meaning": "An object that supplies shared properties to related values."
      }
    ],
    "examples": [
      {
        "title": "Map-like helper: collect transformed values",
        "environment": "node",
        "language": "javascript",
        "code": "function myMap(items, callback) {\n  const result = [];\n  for (let index = 0; index < items.length; index++) {\n    const mapped = callback(items[index], index, items);\n    result.push(mapped);\n  }\n  return result;\n}\nconst doubled = myMap([1, 2, 3], number => number * 2);\nconsole.log(JSON.stringify(doubled));",
        "walkthrough": [
          "Step 1: Create a new result array.",
          "Step 2: Call the callback with each item and store the returned transformed value.",
          "Step 3: Return the completed array without replacing source items."
        ],
        "output": "[2,4,6]"
      },
      {
        "title": "Filter-like helper: keep the original matching items",
        "environment": "node",
        "language": "javascript",
        "code": "function myFilter(items, callback) {\n  const result = [];\n  for (let index = 0; index < items.length; index++) {\n    const item = items[index];\n    if (callback(item, index, items)) {\n      result.push(item);\n    }\n  }\n  return result;\n}\nconsole.log(JSON.stringify(myFilter([1, 2, 3], number => number >= 2)));",
        "walkthrough": [
          "Step 1: For 1 the predicate is false, so store nothing.",
          "Step 2: For 2 and 3 it is true; store those original values, not the boolean results."
        ],
        "output": "[2,3]"
      },
      {
        "title": "Reduce-like helper: initial value and empty input",
        "environment": "node",
        "language": "javascript",
        "code": "function myReduce(items, callback, initialValue) {\n  const hasInitial = arguments.length >= 3;\n  if (items.length === 0 && !hasInitial) {\n    throw new TypeError('Empty array without initial value');\n  }\n  let total = hasInitial ? initialValue : items[0];\n  let index = hasInitial ? 0 : 1;\n  for (; index < items.length; index++) {\n    total = callback(total, items[index], index, items);\n  }\n  return total;\n}\nconst add = (total, number) => total + number;\nconsole.log(myReduce([2, 3], add, 0));\nconsole.log(myReduce([2, 3], add));\nconsole.log(myReduce([], add, 0));\ntry { myReduce([], add); } catch (error) { console.log(error.name); }",
        "walkthrough": [
          "Step 1: Check whether an initial argument was actually supplied.",
          "Step 2: Start from the initial value or the first item, then carry each callback result forward.",
          "Step 3: The empty list returns its supplied 0; without an initial argument it throws."
        ],
        "output": "5\n5\n0\nTypeError"
      },
      {
        "title": "Bind-like helper for ordinary calls",
        "environment": "node",
        "language": "javascript",
        "code": "function myBind(fn, thisValue, ...firstArgs) {\n  return function (...laterArgs) {\n    const args = [...firstArgs, ...laterArgs];\n    return fn.apply(thisValue, args);\n  };\n}\nfunction greet(word, mark) {\n  return word + ', ' + this.name + mark;\n}\nconst greetAsha = myBind(greet, { name: 'Asha' }, 'Hi');\nconsole.log(greetAsha('!'));",
        "walkthrough": [
          "Step 1: Keep the receiver and firstArgs in the closure.",
          "Step 2: A later call supplies !; combine arguments in their original order.",
          "Step 3: apply executes greet with the stored receiver and combined arguments."
        ],
        "output": "Hi, Asha!"
      }
    ],
    "keyPoints": [
      "Polyfills fill missing standard APIs.",
      "Check before adding a feature.",
      "map transforms every item.",
      "filter chooses matching items.",
      "reduce builds one running result.",
      "bind fixes this for a returned function."
    ],
    "commonMistakes": [
      "Calling a learning helper a complete polyfill despite missing edge cases.",
      "Overwriting an existing native method without feature detection.",
      "Expecting bind to change this inside an arrow function."
    ],
    "links": [
      {
        "title": "Polyfills and transpilers",
        "url": "https://javascript.info/polyfills",
        "kind": "article",
        "language": "English",
        "why": "It introduces why missing built-in functions need polyfills."
      }
    ]
  },
  {
    "topicId": "js-deep-clone-equal",
    "summary": "First see why assignment shares an object. Then separate cloning from comparison, and trace a bounded recursive helper with explicit base cases.",
    "explanation": [
      {
        "heading": "1. Sharing, copying and comparing differ",
        "points": [
          "Assignment copies a reference to the same object. A shallow copy creates another outer object while sharing nested objects.",
          "A deep clone copies nested supported data independently. Deep equality answers whether contents match; it does not create a copy."
        ]
      },
      {
        "heading": "2. Start with structuredClone",
        "points": [
          "structuredClone copies supported nested values, including arrays, plain objects and cycles. It cannot clone functions and is not a universal replacement for every custom class or host object.",
          "JSON stringify/parse is only suitable for JSON-compatible data; it changes or loses other kinds of values. Choose based on the actual input contract."
        ]
      },
      {
        "heading": "3. Understand recursion before the helpers",
        "points": [
          "A recursive function calls itself to solve the same question on a smaller part, such as one nested property.",
          "A base case stops recursion: return primitive values directly when cloning, or decide whether simple values match when comparing.",
          "For { address: { city: \"Pune\" } }, the outer call reaches address, the next call reaches city, and the string is the stopping point. Results then return through the waiting outer calls."
        ]
      },
      {
        "heading": "4. Read the helper contract",
        "points": [
          "The hand-written examples expect acyclic JSON-like data: null, booleans, finite numbers, strings, dense arrays and plain objects with own enumerable string keys. They are not general validators for arbitrary JavaScript input.",
          "Functions, undefined, symbols, Date, Map, Set, custom prototypes, descriptors and cyclic data are outside that teaching contract. Use a suitable tested implementation when those types matter.",
          "For equality, reject an array-versus-object pair even if both have zero keys. Compare key membership, not just matching key counts, before descending into each value.",
          "For very deeply nested data, recursive calls can exceed the stack limit. Do not treat these small helpers as hardened production utilities."
        ]
      }
    ],
    "terms": [
      {
        "term": "reference",
        "meaning": "A route from a variable to an object or array."
      },
      {
        "term": "shallow copy",
        "meaning": "A new outer container that shares nested references."
      },
      {
        "term": "deep clone",
        "meaning": "An independent copy of nested supported values."
      },
      {
        "term": "deep equality",
        "meaning": "Comparison of nested value contents."
      },
      {
        "term": "recursive",
        "meaning": "Describing a function that calls itself for smaller work."
      }
    ],
    "examples": [
      {
        "title": "Assignment shares; deep cloning separates",
        "environment": "node",
        "language": "javascript",
        "code": "const original = { address: { city: 'Pune' } };\nconst alias = original;\nconst copy = structuredClone(original);\ncopy.address.city = 'Delhi';\nconsole.log(alias === original);\nconsole.log(original.address.city);\nconsole.log(copy.address.city);",
        "walkthrough": [
          "Step 1: alias points to the exact original object.",
          "Step 2: structuredClone makes an independent nested address for copy.",
          "Step 3: Changing the clone leaves the original city unchanged."
        ],
        "output": "true\nPune\nDelhi"
      },
      {
        "title": "Later: clone acyclic JSON-like data recursively",
        "environment": "node",
        "language": "javascript",
        "code": "function deepClone(value) {\n  if (value === null || typeof value !== 'object') return value;\n  if (Array.isArray(value)) {\n    return value.map(item => deepClone(item));\n  }\n  const copy = {};\n  for (const key of Object.keys(value)) {\n    Object.defineProperty(copy, key, {\n      value: deepClone(value[key]),\n      enumerable: true, writable: true, configurable: true\n    });\n  }\n  return copy;\n}\nconst original = { address: { city: 'Pune' } };\nconst copy = deepClone(original);\ncopy.address.city = 'Delhi';\nconsole.log(original.address.city);\nconsole.log(copy.address.city);",
        "walkthrough": [
          "Step 1: At the outer object, visit its own address key.",
          "Step 2: Recursively clone address; the city string is returned as a primitive base case.",
          "Step 3: defineProperty creates an own data property even for a key such as __proto__, instead of invoking the legacy prototype setter.",
          "Step 4: The completed nested copy can change independently. This helper assumes the stated JSON-like contract."
        ],
        "output": "Pune\nDelhi"
      },
      {
        "title": "Later: compare acyclic JSON-like values",
        "environment": "node",
        "language": "javascript",
        "code": "function deepEqual(a, b) {\n  if (a === b) return true;\n  if (a === null || b === null) return false;\n  if (typeof a !== 'object' || typeof b !== 'object') return false;\n  if (Array.isArray(a) !== Array.isArray(b)) return false;\n  const keysA = Object.keys(a);\n  const keysB = Object.keys(b);\n  if (keysA.length !== keysB.length) return false;\n  for (const key of keysA) {\n    if (!Object.hasOwn(b, key)) return false;\n    if (!deepEqual(a[key], b[key])) return false;\n  }\n  return true;\n}\nconsole.log(deepEqual({ x: [1] }, { x: [1] }));\nconsole.log(deepEqual({ x: [1] }, { x: [2] }));\nconsole.log(deepEqual([], {}));\nconsole.log(deepEqual([1], { '0': 1 }));\nconsole.log(deepEqual({ a: 1 }, { b: 1 }));",
        "walkthrough": [
          "Step 1: Equal primitive values finish immediately; null and different primitive values are handled before property access.",
          "Step 2: Array.isArray prevents arrays being confused with plain objects.",
          "Step 3: Check equal key counts and require the same own key on b.",
          "Step 4: Compare each pair of nested values recursively, returning false as soon as one differs."
        ],
        "output": "true\nfalse\nfalse\nfalse\nfalse"
      }
    ],
    "keyPoints": [
      "Assignment shares a reference; cloning creates new containers.",
      "Cloning and equality answer different questions.",
      "Recursion needs stopping cases and a supported-data contract.",
      "Check array kind and own key membership before comparing nested values."
    ],
    "commonMistakes": [
      "Treating matching key counts as matching structures.",
      "Comparing an array and a plain object without checking their kinds.",
      "Passing cycles or unsupported values into a JSON-like teaching helper.",
      "Assuming a shallow copy separates nested objects."
    ],
    "links": [
      {
        "title": "Object references and copying",
        "url": "https://javascript.info/object-copy",
        "kind": "article",
        "language": "English",
        "why": "It starts with the essential difference between values and object references."
      }
    ]
  },
  {
    "topicId": "js-array-utilities",
    "summary": "Practise flattening, grouping and duplicate removal separately. Use a Map for grouping keys, then choose an explicit first- or last-record rule for duplicates.",
    "explanation": [
      {
        "heading": "1. Flatten one level at a time",
        "points": [
          "flat() removes one nesting level by default. flat(2) removes up to two, and flat(Infinity) removes all finite nesting levels in the input.",
          "Check the desired output shape first: flattening is about moving values out of nested arrays, not grouping or deduplicating them."
        ]
      },
      {
        "heading": "2. Group with a straightforward loop",
        "points": [
          "A group is an array of records sharing a key, such as status. Begin with an empty Map and create a bucket when a key first appears.",
          "Then push the current record into that bucket. Keep entire records unless the requirement explicitly asks for IDs or counts.",
          "Map safely accepts string keys such as __proto__ without treating them as ordinary-object prototype operations. Learn the loop before rewriting grouping with reduce or ??=."
        ]
      },
      {
        "heading": "3. Remove primitive duplicates",
        "points": [
          "new Set(values) keeps each primitive value once under Set equality rules, preserving first insertion order. Spread converts the Set into an array.",
          "Distinct objects remain distinct even when they contain matching properties. Deduplicating records therefore needs a chosen key such as id."
        ]
      },
      {
        "heading": "4. Decide which duplicate record wins",
        "points": [
          "A Map keyed by id can keep the last record while preserving each id's first insertion position. Only set a missing key if the first record should win instead.",
          "State the rule before coding and test it with conflicting records. Empty lists should also produce sensible empty results."
        ]
      }
    ],
    "terms": [
      {
        "term": "flatten",
        "meaning": "To turn nested arrays into a less nested list."
      },
      {
        "term": "grouping",
        "meaning": "Putting items into collections based on a shared key."
      },
      {
        "term": "accumulator",
        "meaning": "The running result built during reduction."
      },
      {
        "term": "Set",
        "meaning": "A collection that keeps each distinct value once."
      },
      {
        "term": "reference",
        "meaning": "The identity route used for objects and arrays."
      }
    ],
    "examples": [
      {
        "title": "Flatten a chosen depth",
        "environment": "node",
        "language": "javascript",
        "code": "const nested = [1, [2, [3]]];\nconsole.log(JSON.stringify(nested.flat()));\nconsole.log(JSON.stringify(nested.flat(2)));",
        "walkthrough": [
          "Step 1: The default removes one nesting level but leaves [3] nested.",
          "Step 2: Depth 2 also removes that remaining inner level."
        ],
        "output": "[1,2,[3]]\n[1,2,3]"
      },
      {
        "title": "Group records with a Map and a loop",
        "environment": "node",
        "language": "javascript",
        "code": "const orders = [\n  { status: 'new', id: 1 },\n  { status: 'done', id: 2 },\n  { status: 'new', id: 3 },\n  { status: '__proto__', id: 4 }\n];\nconst groups = new Map();\nfor (const order of orders) {\n  if (!groups.has(order.status)) {\n    groups.set(order.status, []);\n  }\n  groups.get(order.status).push(order);\n}\nconsole.log(groups.get('new').map(order => order.id).join(','));\nconsole.log(groups.get('__proto__')[0].id);",
        "walkthrough": [
          "Step 1: The first new order creates an empty bucket and enters it.",
          "Step 2: done creates a different bucket; the next new order reuses its existing bucket.",
          "Step 3: The __proto__ key behaves like an ordinary Map key, so the fourth record is safely grouped."
        ],
        "output": "1,3\n4"
      },
      {
        "title": "Unique primitive values",
        "environment": "node",
        "language": "javascript",
        "code": "const tags = ['js', 'web', 'js'];\nconst unique = [...new Set(tags)];\nconsole.log(JSON.stringify(unique));",
        "walkthrough": [
          "Step 1: The repeated js adds no second entry to the Set.",
          "Step 2: Spread converts its ordered values back into an array."
        ],
        "output": "[\"js\",\"web\"]"
      },
      {
        "title": "Unique records: last record wins",
        "environment": "node",
        "language": "javascript",
        "code": "const records = [\n  { id: 'a', name: 'Old' },\n  { id: 'b', name: 'Other' },\n  { id: 'a', name: 'Updated' }\n];\nconst byId = new Map();\nfor (const record of records) {\n  byId.set(record.id, record);\n}\nconsole.log(JSON.stringify([...byId.values()]));",
        "walkthrough": [
          "Step 1: The first two IDs establish order a, b.",
          "Step 2: Setting a again replaces its record without moving its insertion position.",
          "Step 3: The output therefore keeps the updated a followed by b."
        ],
        "output": "[{\"id\":\"a\",\"name\":\"Updated\"},{\"id\":\"b\",\"name\":\"Other\"}]"
      }
    ],
    "keyPoints": [
      "flat removes nesting.",
      "reduce can build groups.",
      "A Set removes duplicate primitives.",
      "Objects compare by reference.",
      "Define ordering rules."
    ],
    "commonMistakes": [
      "Expecting Set to merge separate equal-looking objects.",
      "Mutating input when callers expect a new result.",
      "Using an object group safely for every possible key."
    ],
    "links": [
      {
        "title": "Array methods",
        "url": "https://javascript.info/array-methods",
        "kind": "article",
        "language": "English",
        "why": "It groups common array transformations with small examples."
      }
    ]
  }
];
