// The Node and Express topic notes (29 topics, in roadmap order): 18 deep notes and 11 light notes; 48 syntax forms.
// Written with Codex, then checked: every example was run with node (the Jest examples with Jest) three times and printed exactly the text of its note, every syntax form was parsed, every link was opened and every fact
// was read against the Node and Express 5 documentation. Two links and three version statements were corrected by hand. A correction is made here, in the data, with no change to the code.

import type { TopicNotes } from "../../content/types";

export const NODE_EXPRESS_NOTES: TopicNotes[] = [
    {
      "topicId": "ne-runtime-event-loop",
      "summary": "Node.js runs JavaScript outside a browser. Its event loop lets one main JavaScript thread handle many waiting tasks.",
      "explanation": [
        {
          "heading": "A place to run JavaScript",
          "points": [
            "A runtime is the software that runs your code and supplies useful tools. Node.js is a JavaScript runtime outside the browser, with access to operating system features.",
            "V8 is the engine that executes JavaScript. Node adds tools for reading files and receiving requests, which are messages asking for work.",
            "A thread is one path of execution, much like a single worker following instructions. Your ordinary JavaScript runs on one main thread, so two ordinary functions cannot execute there together.",
            "Picture a cashier taking an order and moving on while food cooks. Non-blocking means starting a task without keeping JavaScript waiting for completion."
          ]
        },
        {
          "heading": "Work now and work later",
          "points": [
            "Input and output, shortened to I/O, means exchanging data with files or connections. libuv is a library that helps Node manage this work.",
            "The call stack tracks function calls currently running, including calls made inside other functions. A synchronous operation finishes before the next statement runs, keeping that stack occupied throughout.",
            "A callback is a function called later after an event. A callback queue holds ready callbacks; Node has several queues for different work.",
            "The event loop repeatedly chooses ready work when JavaScript can run it, rather than interrupting a function halfway through. Like the cashier, your callback handles a result after other orders progress."
          ]
        },
        {
          "heading": "The main loop stages",
          "points": [
            "A phase is a stage for a particular kind of callback. Timers run eligible setTimeout and setInterval callbacks after their minimum waiting periods.",
            "Pending callbacks handles certain I/O callbacks delayed from earlier work. Poll collects new I/O events and runs their callbacks when they become ready.",
            "Check runs callbacks scheduled with setImmediate, whose name does not mean they interrupt current code. Close runs certain cleanup callbacks, such as those reporting that a connection has closed completely.",
            "These stages repeat while work remains. The exact order of the stages can change between Node versions, so do not treat a diagram as a precise schedule."
          ]
        },
        {
          "heading": "Small queues between callbacks",
          "points": [
            "A microtask is work handled at a checkpoint before ordinary loop callbacks continue. Promise reactions and queueMicrotask callbacks share the microtask queue.",
            "process.nextTick schedules work in a separate queue. After a normal callback returns, Node drains nextTick work before draining promise and queueMicrotask work.",
            "ES module startup already runs through microtasks. At its top level, promises and queueMicrotask callbacks scheduled there run before scheduled nextTick callbacks.",
            "Both queues normally run before eligible timers once current work finishes, even if a timer was scheduled earlier. Repeatedly adding more work can delay I/O, so neither queue replaces yielding."
          ]
        },
        {
          "heading": "Why waiting can become blocking",
          "points": [
            "A long synchronous loop blocks the main thread. JSON.parse on huge text and synchronous file calls also prevent other JavaScript from making progress.",
            "A timer delay is a minimum wait, never a promised deadline, because other work can still occupy the main thread. A waiting request also needs the main thread before its callback can run.",
            "A thread pool is a small group of helper threads. libuv uses it for some file work and crypto work, such as password calculations.",
            "Marking a function async does not move calculations into that pool. Async functions return promises, but their synchronous statements still occupy the main thread."
          ]
        },
        {
          "heading": "Keep each turn small",
          "points": [
            "Use asynchronous file calls for waiting work. For large calculations, consider worker threads, which run JavaScript separately, or split work into small pieces.",
            "Yielding means giving other callbacks a turn before continuing. Awaiting a promise settled by setImmediate yields; awaiting an already resolved promise only adds microtasks.",
            "The bug example starts a request and timer, then blocks both with a loop. Its fix yields between smaller loops so both can progress.",
            "Keep input sizes bounded and measure slow work before changing it, especially when users control how much data arrives. Outside an I/O callback, never promise one order for setTimeout versus setImmediate."
          ]
        }
      ],
      "terms": [
        {
          "term": "runtime, V8, libuv",
          "meaning": "The runtime provides execution tools, V8 executes JavaScript, and libuv helps arrange input and output."
        },
        {
          "term": "thread, thread pool, worker threads",
          "meaning": "A thread executes work, a thread pool supplies helpers, and worker threads can execute separate JavaScript."
        },
        {
          "term": "call stack, synchronous",
          "meaning": "The call stack tracks active calls, and synchronous work finishes before the next statement runs."
        },
        {
          "term": "callback, callback queue, event loop",
          "meaning": "A callback handles later work, its queue holds ready functions, and the event loop chooses when they run."
        },
        {
          "term": "phase, I/O, non-blocking",
          "meaning": "A phase groups callbacks, I/O exchanges data, and non-blocking work lets JavaScript continue during a wait."
        },
        {
          "term": "microtask, process.nextTick, yielding",
          "meaning": "Microtasks and process.nextTick schedule small follow-up work, while yielding gives ordinary loop callbacks a turn."
        }
      ],
      "examples": [
        {
          "title": "Microtasks during ES module startup",
          "language": "javascript",
          "environment": "node",
          "code": "console.log('start');\nsetTimeout(() => console.log('timer'), 0);\nprocess.nextTick(() => console.log('nextTick'));\nPromise.resolve().then(() => console.log('promise'));\nqueueMicrotask(() => console.log('microtask'));\nconsole.log('end');",
          "walkthrough": [
            "Step 1: Print the first synchronous message before any scheduled work runs.",
            "Step 2: Schedule a timer that must wait for current work and small queues.",
            "Step 3: Put a message into the separate nextTick queue.",
            "Step 4: Put a promise reaction into the microtask queue.",
            "Step 5: Add another microtask behind the promise reaction.",
            "Step 6: Print the last synchronous message; ES module startup then finishes.",
            "Step 7: The output is \"start\\nend\\npromise\\nmicrotask\\nnextTick\\ntimer\"."
          ],
          "output": "start\nend\npromise\nmicrotask\nnextTick\ntimer"
        },
        {
          "title": "Queues inside a request callback",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.get('/', (req, res) => {\n  console.log('request');\n  process.nextTick(() => console.log('nextTick'));\n  queueMicrotask(() => console.log('microtask'));\n  res.send('ready');\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst response = await fetch('http://127.0.0.1:' + server.address().port);\nconsole.log(response.status, await response.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express, a tool for receiving requests and sending replies.",
            "Step 2: Create the server configuration that will receive the local request.",
            "Step 3: Register a callback for a GET request, which asks to read this address.",
            "Step 4: Print when the request callback starts running.",
            "Step 5: Schedule nextTick work from this ordinary callback, where it runs before microtasks.",
            "Step 6: Schedule a microtask to follow the nextTick work.",
            "Step 7: Send the reply without waiting inside the callback.",
            "Step 8: Start listening on a free port selected by the operating system.",
            "Step 9: Wait until the server can receive the request.",
            "Step 10: Use fetch to send one request over the local loopback connection.",
            "Step 11: Print the reply status and body after the server queues finish.",
            "Step 12: Stop listening so the program can end.",
            "Step 13: The output is \"request\\nnextTick\\nmicrotask\\n200 ready\"."
          ],
          "output": "request\nnextTick\nmicrotask\n200 ready"
        },
        {
          "title": "Bug: blocking work; fix: small turns",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport { setImmediate as yieldTurn } from 'node:timers/promises';\nconst app = express();\napp.get('/', (req, res) => res.send('ready'));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst url = 'http://127.0.0.1:' + server.address().port;\nlet timerRan = false;\nconst timer = new Promise(resolve => setTimeout(() => { timerRan = true; resolve(); }, 0));\nconst waitingReply = fetch(url);\nlet sum = 0;\nfor (let i = 0; i < 1000000; i++) sum += i;\nconsole.log('blocked timer:', timerRan);\nawait timer;\nconst blockedReply = await waitingReply;\nconsole.log('after loop:', blockedReply.status, await blockedReply.text());\nconst fixedReply = fetch(url);\nsum = 0;\nfor (let start = 0; start < 1000000; start += 10000) {\n  for (let i = start; i < start + 10000; i++) sum += i;\n  await yieldTurn();\n}\nconst response = await fixedReply;\nconsole.log('yielded:', response.status, await response.text());\nconsole.log('sum:', sum);\nserver.close();",
          "walkthrough": [
            "Step 1: Import the request and reply tools for a local server.",
            "Step 2: Import a promise-based immediate to yield between work pieces.",
            "Step 3: Prepare the local server configuration.",
            "Step 4: Send a fixed body whenever the local request is handled.",
            "Step 5: Choose a free listening port.",
            "Step 6: Wait for listening before starting either demonstration.",
            "Step 7: Build the loopback address using the chosen port.",
            "Step 8: Track whether the scheduled timer has received a turn.",
            "Step 9: Schedule a timer and keep a promise for its completion.",
            "Step 10: Start a local request before the blocking work.",
            "Step 11: Prepare an accumulator so the loop performs actual work.",
            "Step 12: Run all calculations synchronously, delaying the timer and request handling.",
            "Step 13: Show that the timer cannot run while this synchronous turn continues.",
            "Step 14: Release the main thread and wait for the delayed timer.",
            "Step 15: Wait for the request that could progress after the loop ended.",
            "Step 16: Print the reply received after the blocking work.",
            "Step 17: Start another request to demonstrate the changed calculation.",
            "Step 18: Reset the accumulator for the same total work.",
            "Step 19: Split that work into groups of ten thousand additions.",
            "Step 20: Calculate one bounded group before giving other work a turn.",
            "Step 21: Yield to the loop so request handling can progress between groups.",
            "Step 22: Wait for the second reply after the yielding calculation.",
            "Step 23: Print the second successful reply.",
            "Step 24: Print the deterministic total to confirm the calculation still works.",
            "Step 25: Stop listening after both responses have been read.",
            "Step 26: The output is \"blocked timer: false\\nafter loop: 200 ready\\nyielded: 200 ready\\nsum: 499999500000\"."
          ],
          "output": "blocked timer: false\nafter loop: 200 ready\nyielded: 200 ready\nsum: 499999500000"
        }
      ],
      "keyPoints": [
        "Ordinary JavaScript runs on one main thread.",
        "Non-blocking I/O leaves JavaScript free during waits.",
        "Timers specify minimum delays, not deadlines.",
        "Microtasks and nextTick are separate from loop phases.",
        "ES module startup changes the usual nextTick ordering.",
        "Yield small pieces or use workers for expensive calculations."
      ],
      "commonMistakes": [
        "Expecting async to move a synchronous calculation to another thread.",
        "Using endless microtasks to yield to network callbacks.",
        "Assuming a zero-delay timer runs immediately."
      ],
      "links": [
        {
          "title": "The Node.js Event Loop",
          "url": "https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick",
          "kind": "article",
          "language": "English",
          "why": "Explains loop stages with diagrams and small ordering examples."
        }
      ]
    },
    {
      "topicId": "ne-modules",
      "summary": "Modules split code into files with clear shared values. Node supports CommonJS and ES modules, with different loading rules.",
      "syntax": [
        {
          "title": "CommonJS in a .cjs file",
          "language": "javascript",
          "code": "const path = require('node:path');\nmodule.exports = { join: path.join };",
          "parts": [
            {
              "part": "require",
              "meaning": "Loads a module synchronously."
            },
            {
              "part": "module.exports",
              "meaning": "Holds the value shared with another CommonJS file."
            }
          ]
        },
        {
          "title": "ES module in a .mjs file",
          "language": "javascript",
          "code": "import { readFile } from 'node:fs/promises';\nexport const read = readFile;\nexport default read;",
          "parts": [
            {
              "part": "import { readFile }",
              "meaning": "Loads a named export."
            },
            {
              "part": "export const read",
              "meaning": "Shares a value by its name."
            },
            {
              "part": "export default read",
              "meaning": "Shares the default value."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Files with clear doors",
          "points": [
            "A module is a file with its own scope, meaning its variables stay local unless shared. Think of separate rooms with labeled doors.",
            "An export is a value shared through a door. An import brings a shared value into another file, keeping connections between files visible.",
            "CommonJS uses require to load code and module.exports to share values. ES modules use import and export, matching the style familiar from React."
          ]
        },
        {
          "heading": "Choose a file format",
          "points": [
            "Use .cjs for CommonJS and .mjs for ES modules. These endings make your choice explicit even when surrounding folder settings change later.",
            "package.json is a settings file for a package, a reusable collection of files. Its type field controls how nearby .js files are interpreted.",
            "Set type to module for ES modules or commonjs for CommonJS. Choose explicitly, because Node can inspect ambiguous .js files for module syntax."
          ]
        },
        {
          "heading": "Share and locate values",
          "points": [
            "A named export has a specific name, imported with braces. A default export supplies one main value, imported using a local name you choose.",
            "Include the file extension in relative ES imports, such as ./config.mjs. Relative means the path starts from the file containing that import.",
            "CommonJS provides __dirname for the current folder and __filename for the full file path. Neither variable exists automatically inside an ES module.",
            "For local ES files, import.meta.dirname gives the folder and import.meta.url identifies the file. The latter is a URL, a structured address."
          ]
        },
        {
          "heading": "When loading happens",
          "points": [
            "require runs synchronously when called. Static import declarations are analyzed before the module body runs, so they belong outside conditional statements and functions.",
            "Dynamic import(), meaning loading requested while code runs, returns a promise in either format. Use it when a choice determines what to load.",
            "CommonJS can dynamically import ES modules. Recent Node versions also support require of ES modules whose entire dependency chain has no top-level await."
          ]
        },
        {
          "heading": "Reuse loaded code",
          "points": [
            "A module cache stores loaded modules for reuse. Normally, repeated loads of the same resolved module run its body once within that process.",
            "CommonJS caching uses resolved filenames; ES caching uses resolved URLs. Different ES query strings can produce separate entries, so avoid accidental address changes.",
            "The room comparison helps here: reopening the same door usually reaches the same room. Shared mutable exports can therefore preserve changes between callers."
          ]
        }
      ],
      "terms": [
        {
          "term": "module, scope",
          "meaning": "A module groups code in a file whose scope keeps its variables local."
        },
        {
          "term": "export, import",
          "meaning": "An export shares a value and an import receives it in another module."
        },
        {
          "term": "CommonJS, ES modules",
          "meaning": "CommonJS and ES modules are the two module formats supported by Node."
        },
        {
          "term": "package.json, package",
          "meaning": "A package groups reusable files and package.json describes its settings."
        },
        {
          "term": "static import, dynamic import",
          "meaning": "A static import declares a dependency upfront and a dynamic import requests it during execution."
        },
        {
          "term": "module cache",
          "meaning": "The module cache holds loaded modules so repeated loads can reuse them."
        }
      ],
      "examples": [
        {
          "title": "Share a CommonJS value in one .cjs file",
          "language": "javascript",
          "environment": "node",
          "code": "const path = require('node:path');\nmodule.exports = { label: 'ready' };\nconsole.log(module.exports.label);\nconsole.log(path.isAbsolute(__filename));\nconsole.log(path.dirname(__filename) === __dirname);",
          "walkthrough": [
            "Step 1: Load built-in path helpers through CommonJS require.",
            "Step 2: Assign the object this CommonJS file shares with callers.",
            "Step 3: Print the shared value directly within this single-file example.",
            "Step 4: Check the provided filename without printing a machine-specific path.",
            "Step 5: Confirm that the provided directory matches the filename directory.",
            "Step 6: The output is \"ready\\ntrue\\ntrue\"."
          ],
          "output": "ready\ntrue\ntrue"
        },
        {
          "title": "Import an ES module twice in one .mjs file",
          "language": "javascript",
          "environment": "node",
          "code": "import { isAbsolute } from 'node:path';\nconst source = \"console.log('loaded'); export const count = 2; export default 'ready';\";\nconst address = 'data:text/javascript,' + encodeURIComponent(source);\nconst first = await import(address);\nconst second = await import(address);\nconsole.log(first.count, first.default);\nconsole.log(first === second);\nconsole.log(isAbsolute(import.meta.dirname));\nconsole.log(import.meta.url.startsWith('file:'));",
          "walkthrough": [
            "Step 1: Import a named path helper using an ES declaration.",
            "Step 2: Prepare a tiny module with a named export and a default export.",
            "Step 3: Use a data URL containing code to keep this demonstration in one file.",
            "Step 4: Dynamically load the embedded code; its body prints loaded.",
            "Step 5: Load the identical address again, reusing its module cache entry.",
            "Step 6: Read the named export and the default export from the returned object.",
            "Step 7: Confirm both imports returned the same module object.",
            "Step 8: Check the containing local file directory without printing its absolute path.",
            "Step 9: Confirm the containing module has a file URL.",
            "Step 10: The output is \"loaded\\n2 ready\\ntrue\\ntrue\\ntrue\"."
          ],
          "output": "loaded\n2 ready\ntrue\ntrue\ntrue"
        }
      ],
      "keyPoints": [
        "Use explicit extensions or package type settings.",
        "CommonJS shares through module.exports.",
        "ES modules support named and default exports.",
        "Relative ES imports need file extensions.",
        "Dynamic import works in both formats.",
        "Repeated loads normally reuse the same module."
      ],
      "commonMistakes": [
        "Using require directly in an ES module without creating a compatible loader.",
        "Leaving extensions off relative ES imports.",
        "Expecting every import to rerun the module body."
      ],
      "links": [
        {
          "title": "Modules: CommonJS modules",
          "url": "https://nodejs.org/docs/latest-v22.x/api/modules.html",
          "kind": "article",
          "language": "English",
          "why": "Starts with small require and export examples and explains caching."
        }
      ]
    },
    {
      "topicId": "ne-npm-scripts",
      "summary": "npm installs packages and runs named commands. package.json records what your code needs and how to work with it.",
      "syntax": [
        {
          "title": "JavaScript object standing for package.json",
          "language": "javascript",
          "code": "const pkg = {\n  \"type\": \"module\",\n  \"scripts\": {\n    \"start\": \"node server.mjs\",\n    \"dev\": \"node --watch server.mjs\"\n  }\n};",
          "parts": [
            {
              "part": "\"type\": \"module\"",
              "meaning": "Treats nearby .js files as ES modules."
            },
            {
              "part": "\"scripts\"",
              "meaning": "Groups named terminal commands."
            },
            {
              "part": "\"start\"",
              "meaning": "Names the command run by npm start."
            },
            {
              "part": "\"dev\"",
              "meaning": "Names the command run by npm run dev."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A supply list and task board",
          "points": [
            "npm is a package manager: a tool that downloads packages and tracks their versions. Picture a supply list beside a workshop task board.",
            "package.json holds both lists as JSON, a text format for structured values. Its name identifies the package and version records its release number.",
            "type selects the module format for .js files. main names a package entry file, while scripts stores short names for terminal commands you repeat."
          ]
        },
        {
          "heading": "Choose what gets installed",
          "points": [
            "A dependency is a package your code needs. dependencies lists running requirements; devDependencies lists tools used for tasks such as checking or building code.",
            "Use npm install express to add a running requirement. Use npm install --save-dev for development tools, which may be omitted from production installations.",
            "engines records supported Node versions, such as >=22. It usually warns about mismatches rather than enforcing them, so also configure your execution environment."
          ]
        },
        {
          "heading": "Understand version ranges",
          "points": [
            "Semantic versioning uses major.minor.patch numbers. Major changes may break usage, minor changes add compatible features, and patches fix compatible problems under that convention.",
            "A version range allows several releases. For stable versions, ^1.2.3 allows compatible minor and patch updates below 2.0.0; ~1.2.3 stays below 1.3.0.",
            "Zero-major caret ranges are narrower: ^0.2.3 stays below 0.3.0. A range expresses permission, not a guarantee that every permitted release behaves correctly.",
            "package-lock.json records the resolved dependency tree, including exact versions. Commit it so others can reproduce the chosen supplies instead of choosing fresh ones."
          ]
        },
        {
          "heading": "Run predictable commands",
          "points": [
            "npm install installs requirements and may update the lockfile. npm ci requires a matching lockfile, replaces node_modules, and leaves package manifests unchanged.",
            "npm run lists available scripts; npm run dev executes dev. Scripts can find locally installed command tools without you typing their full folder paths.",
            "Hooks are commands run around another command. For npm run build, prebuild runs first, then build, then postbuild, provided earlier commands succeed.",
            "npx runs a package command, using a local copy when available. It may offer to download missing tools, so confirm which package will execute."
          ]
        },
        {
          "heading": "Small built-in helpers",
          "points": [
            "node --watch restarts when watched code changes. node --env-file=.env loads environment values from a file before the script starts, without another package.",
            "npm audit checks dependency information for known security problems. Review the report and proposed changes; an automatic fix can still require compatibility testing."
          ]
        }
      ],
      "terms": [
        {
          "term": "npm, package manager",
          "meaning": "npm is a package manager that installs packages and runs project commands."
        },
        {
          "term": "JSON",
          "meaning": "JSON is a text format for structured values such as objects and arrays."
        },
        {
          "term": "dependency, devDependency",
          "meaning": "A dependency supports running code, while a devDependency supports development tasks."
        },
        {
          "term": "semantic versioning, version range",
          "meaning": "Semantic versioning labels release changes, and a version range lists which releases are allowed."
        },
        {
          "term": "lockfile",
          "meaning": "A lockfile records exact resolved dependencies for repeatable installations."
        },
        {
          "term": "script, hook",
          "meaning": "A script names a command, and a hook runs before or after a related command."
        }
      ],
      "examples": [
        {
          "title": "Read a package shape",
          "language": "javascript",
          "environment": "node",
          "code": "const pkg = {\n  name: 'practice-service',\n  version: '1.0.0',\n  type: 'module',\n  scripts: { start: 'node server.mjs' }\n};\nconsole.log(pkg.name, pkg.version);\nconsole.log(pkg.scripts.start);",
          "walkthrough": [
            "Step 1: Create an object standing for package.json without reading another file.",
            "Step 2: Record the package name.",
            "Step 3: Record its release version.",
            "Step 4: Select ES modules for nearby JavaScript files.",
            "Step 5: Give the start command a short reusable name.",
            "Step 6: Print the identifying fields.",
            "Step 7: Print the command stored under start.",
            "Step 8: The output is \"practice-service 1.0.0\\nnode server.mjs\"."
          ],
          "output": "practice-service 1.0.0\nnode server.mjs"
        },
        {
          "title": "Inspect dependencies and command hooks",
          "language": "javascript",
          "environment": "node",
          "code": "const pkg = {\n  engines: { node: '>=22' },\n  dependencies: { express: '^5.1.0' },\n  devDependencies: { eslint: '~9.0.0' },\n  scripts: {\n    prebuild: 'node prepare.mjs',\n    build: 'node build.mjs',\n    postbuild: 'node verify.mjs'\n  }\n};\nconsole.log('node:', pkg.engines.node);\nconsole.log('runtime:', Object.keys(pkg.dependencies).join(', '));\nconsole.log('development:', Object.keys(pkg.devDependencies).join(', '));\nfor (const name of ['prebuild', 'build', 'postbuild']) {\n  console.log(name + ': ' + pkg.scripts[name]);\n}",
          "walkthrough": [
            "Step 1: Create a package shape with separate requirements and commands.",
            "Step 2: Describe supported Node versions without enforcing them here.",
            "Step 3: Place the server package among running requirements.",
            "Step 4: Place a code-checking tool among development requirements.",
            "Step 5: Group three related commands under scripts.",
            "Step 6: Record the preparation command associated with build.",
            "Step 7: Record the main build command.",
            "Step 8: Record the command that follows a successful build.",
            "Step 9: Print the supported Node range.",
            "Step 10: Print the names of running requirements.",
            "Step 11: Print the names of development requirements.",
            "Step 12: Visit the hook names in their normal npm execution order.",
            "Step 13: Print each stored command; this example inspects them without executing them.",
            "Step 14: The output is \"node: >=22\\nruntime: express\\ndevelopment: eslint\\nprebuild: node prepare.mjs\\nbuild: node build.mjs\\npostbuild: node verify.mjs\"."
          ],
          "output": "node: >=22\nruntime: express\ndevelopment: eslint\nprebuild: node prepare.mjs\nbuild: node build.mjs\npostbuild: node verify.mjs"
        }
      ],
      "keyPoints": [
        "package.json describes requirements and named commands.",
        "Keep running and development requirements separate.",
        "Commit package-lock.json for repeatable dependency choices.",
        "Use npm ci for clean installations from a matching lockfile.",
        "Caret ranges behave differently for zero-major releases.",
        "Review audit fixes before applying breaking updates."
      ],
      "commonMistakes": [
        "Deleting the lockfile whenever an installation fails.",
        "Assuming engines always rejects unsupported Node versions.",
        "Putting a package needed at runtime only in devDependencies."
      ],
      "links": [
        {
          "title": "An introduction to the npm package manager",
          "url": "https://nodejs.org/learn/getting-started/an-introduction-to-the-npm-package-manager",
          "kind": "article",
          "language": "English",
          "why": "Introduces installation, version ranges, and scripts with short commands."
        }
      ]
    },
    {
      "topicId": "ne-env-config",
      "summary": "Environment variables provide settings from outside your code. Read and check them at startup so missing or invalid settings fail clearly.",
      "syntax": [
        {
          "title": "Read and check a setting",
          "language": "javascript",
          "code": "const raw = process.env.PORT;\nconst port = Number(raw ?? '3000');\nif (!Number.isInteger(port) || port < 1 || port > 65535) {\n  throw new Error('PORT must be an integer from 1 to 65535');\n}",
          "parts": [
            {
              "part": "process.env.PORT",
              "meaning": "Reads a string value or undefined."
            },
            {
              "part": "raw ?? '3000'",
              "meaning": "Uses the fallback only when the value is missing."
            },
            {
              "part": "Number(raw ?? '3000')",
              "meaning": "Converts the chosen string to a number."
            },
            {
              "part": "throw new Error",
              "meaning": "Stops startup with a clear explanation."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Settings outside code",
          "points": [
            "An environment variable is a named setting supplied to a running process. A process is one running program, with its own environment values.",
            "Think of a kitchen instruction card listing serving choices. Configuration, or config, is the checked set of choices your code uses during execution.",
            "process.env exposes environment values as strings or undefined when missing. Reading PORT does not give you a number, even when it contains digits."
          ]
        },
        {
          "heading": "Supply values before startup",
          "points": [
            "In a POSIX shell, PORT=3000 node server.mjs sets a value for one command. POSIX describes the shell conventions used by this particular example.",
            "PowerShell uses different syntax: $env:PORT=\"3000\"; node server.mjs. That value remains in the shell, so restore its previous value after the command.",
            "A .env file stores name=value lines. Use the built-in loader, node --env-file=.env server.mjs; an existing environment value takes priority over that file.",
            "Keep secrets, meaning private credentials such as passwords, out of committed files. Commit .env.example with harmless placeholders, and exclude .env from version control."
          ]
        },
        {
          "heading": "Build one checked configuration",
          "points": [
            "Read values once at startup in one module, then export checked config. Like the kitchen card, it gives every caller the same agreed choices.",
            "Require necessary values before starting a server. Throw a clear error when a required value is missing or empty, without printing its secret content.",
            "Convert numbers with Number, then check allowed bounds and whether the result is finite. An empty string converts to zero, so check emptiness first."
          ]
        },
        {
          "heading": "Strings can hide mistakes",
          "points": [
            "Boolean(value) checks truthiness, meaning whether a value counts as true in a condition. Boolean(\"false\") is true because that string is not empty.",
            "For a true-or-false setting, accept only the strings \"true\" and \"false\", then compare with \"true\". Reject other text instead of silently guessing its meaning.",
            "Inserting a missing value into a template string produces the text \"undefined\". Validate before building addresses, so incomplete settings cannot become misleading strings."
          ]
        },
        {
          "heading": "Choose behavior deliberately",
          "points": [
            "NODE_ENV conventionally describes development or production. Express uses production mode to enable view caching, which reuses prepared page templates, and reduce error details.",
            "Other libraries may choose their own NODE_ENV behavior. Read their rules rather than expecting this variable to change every dependency in the same way.",
            "Set NODE_ENV before creating an Express instance. Keep sensitive details out of public errors, and avoid logging your complete environment when diagnosing bad config."
          ]
        }
      ],
      "terms": [
        {
          "term": "environment variable, process",
          "meaning": "An environment variable is a named string setting belonging to a running program called a process."
        },
        {
          "term": "configuration",
          "meaning": "Configuration is the checked set of settings used by your code."
        },
        {
          "term": ".env file, secret",
          "meaning": "A .env file holds settings, and a secret is a private value such as a password."
        },
        {
          "term": "truthiness",
          "meaning": "Truthiness determines whether a value counts as true in a condition."
        },
        {
          "term": "NODE_ENV",
          "meaning": "NODE_ENV is a conventional setting used to select development or production behavior."
        },
        {
          "term": "view caching",
          "meaning": "View caching reuses prepared page templates rather than preparing them for each request."
        }
      ],
      "examples": [
        {
          "title": "Bug: the string false is truthy",
          "language": "javascript",
          "environment": "node",
          "code": "process.env.DEMO_ENABLED = 'false';\nconsole.log('bug:', Boolean(process.env.DEMO_ENABLED));\nconst raw = process.env.DEMO_ENABLED;\nif (raw !== 'true' && raw !== 'false') throw new Error('Invalid DEMO_ENABLED');\nconst enabled = raw === 'true';\nconsole.log('fixed:', enabled);\ndelete process.env.DEMO_ENABLED;",
          "walkthrough": [
            "Step 1: Supply a deterministic string setting within this isolated process.",
            "Step 2: Show why converting the nonempty string with Boolean gives the wrong choice.",
            "Step 3: Read the raw setting once before validating it.",
            "Step 4: Reject anything outside the two supported string values.",
            "Step 5: Convert the checked text through an exact comparison.",
            "Step 6: Print the correct false value.",
            "Step 7: Remove the temporary demonstration setting.",
            "Step 8: The output is \"bug: true\\nfixed: false\"."
          ],
          "output": "bug: true\nfixed: false"
        },
        {
          "title": "Check configuration before receiving a request",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nprocess.env.DEMO_LIMIT = '12';\nprocess.env.DEMO_TOKEN = 'practice-only';\nconst rawLimit = process.env.DEMO_LIMIT;\nconst token = process.env.DEMO_TOKEN;\nif (!token) throw new Error('DEMO_TOKEN is required');\nif (!rawLimit?.trim()) throw new Error('DEMO_LIMIT is required');\nconst limit = Number(rawLimit);\nif (!Number.isInteger(limit) || limit < 1) throw new Error('Invalid DEMO_LIMIT');\nconst config = Object.freeze({ limit, token });\nconst app = express();\napp.get('/', (req, res) => res.json({ limit: config.limit }));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst response = await fetch('http://127.0.0.1:' + server.address().port);\nconsole.log(response.status, await response.text());\ndelete process.env.DEMO_LIMIT;\ndelete process.env.DEMO_TOKEN;\nserver.close();",
          "walkthrough": [
            "Step 1: Import the server tool used after configuration succeeds.",
            "Step 2: Provide a predictable number setting for this run.",
            "Step 3: Provide a harmless placeholder rather than a real credential.",
            "Step 4: Read the raw number setting once at startup.",
            "Step 5: Read the required private setting without printing it.",
            "Step 6: Stop early when the required token is absent or empty.",
            "Step 7: Reject missing or blank number text before conversion.",
            "Step 8: Convert the checked text to a number.",
            "Step 9: Reject fractions, invalid numbers, and values below one.",
            "Step 10: Freeze the checked configuration so these fields cannot be reassigned.",
            "Step 11: Create the server only after all settings pass.",
            "Step 12: Use the checked numeric choice in the reply, excluding the token.",
            "Step 13: Listen on a free port independent of deployment configuration.",
            "Step 14: Wait until the local server is listening.",
            "Step 15: Send a local request using the selected port.",
            "Step 16: Print the successful reply containing the converted setting.",
            "Step 17: Remove the temporary numeric environment value.",
            "Step 18: Remove the placeholder credential value.",
            "Step 19: Stop listening so the process ends.",
            "Step 20: The output is \"200 {\\\"limit\\\":12}\"."
          ],
          "output": "200 {\"limit\":12}"
        }
      ],
      "keyPoints": [
        "Environment values are strings or undefined.",
        "Load settings before reading configuration.",
        "Read, convert, and validate configuration once at startup.",
        "Boolean(\"false\") is true; use an exact string comparison.",
        "Exclude secrets from committed files and public replies.",
        "NODE_ENV behavior depends on the library."
      ],
      "commonMistakes": [
        "Assuming a missing variable becomes an empty string.",
        "Using Boolean on text that contains false.",
        "Printing credentials while debugging configuration."
      ],
      "links": [
        {
          "title": "How to read environment variables from Node.js",
          "url": "https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs",
          "kind": "article",
          "language": "English",
          "why": "Shows process.env and the built-in environment file loader."
        }
      ]
    },
    {
      "topicId": "ne-fs-path-streams",
      "summary": "Node can read files, build file paths, and move bytes in small pieces. These tools help you handle files without wasting memory.",
      "syntax": [
        {
          "title": "Read and write files",
          "language": "javascript",
          "code": "import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';\nawait mkdir(folder, { recursive: true });\nawait writeFile(file, Buffer.from('hello'));\nconst bytes = await readFile(file);\nconst names = await readdir(folder);",
          "parts": [
            {
              "part": "folder",
              "meaning": "The folder path to create or list."
            },
            {
              "part": "file",
              "meaning": "The file path to write or read."
            },
            {
              "part": "Buffer.from('hello')",
              "meaning": "Converts text into bytes."
            }
          ]
        },
        {
          "title": "Build paths safely",
          "language": "javascript",
          "code": "import path from 'node:path';\nconst file = path.join(folder, 'note.txt');\nconst absolute = path.resolve(file);\nconst name = path.basename(file);\nconst extension = path.extname(file);",
          "parts": [
            {
              "part": "path.join",
              "meaning": "Combines path pieces using the operating system’s separators."
            },
            {
              "part": "path.resolve",
              "meaning": "Builds an absolute path using the working folder when needed."
            },
            {
              "part": "path.basename",
              "meaning": "Gets the last path piece."
            },
            {
              "part": "path.extname",
              "meaning": "Gets the extension, including its dot."
            }
          ]
        },
        {
          "title": "Copy through a stream pipeline",
          "language": "javascript",
          "code": "import { createReadStream, createWriteStream } from 'node:fs';\nimport { pipeline } from 'node:stream/promises';\nawait pipeline(createReadStream(source), createWriteStream(destination));",
          "parts": [
            {
              "part": "source",
              "meaning": "The file path to read."
            },
            {
              "part": "destination",
              "meaning": "The file path to write."
            },
            {
              "part": "pipeline",
              "meaning": "Connects streams, waits for completion, and rejects on failure."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Files and paths",
          "points": [
            "Think of files as boxes on shelves. A path is a box’s address; node:path builds addresses for the operating system.",
            "Use node:fs/promises for work you can await: readFile reads, writeFile writes, mkdir makes folders, and readdir lists their names.",
            "The synchronous versions, readFileSync, writeFileSync, mkdirSync, and readdirSync, stop other JavaScript work while running. Reserve them for scripts.",
            "join combines path pieces; resolve builds an absolute address. basename gets the last piece; extname gets its extension, including the dot."
          ]
        },
        {
          "heading": "Bytes and chunks",
          "points": [
            "Avoid gluing paths with slashes because operating systems use different separators. The example uses join to find its temporary box.",
            "A Buffer holds raw bytes, the small numbers representing data. Buffer.from creates bytes from text; toString turns bytes into readable text.",
            "A stream handles chunks, meaning small pieces of data. A readable supplies chunks; a writable receives them, avoiding whole-file memory use.",
            "pipe connects streams; pipeline from node:stream/promises also handles failures and completion. Await it before reading the copied file or removing temporary files."
          ]
        }
      ],
      "terms": [
        {
          "term": "path",
          "meaning": "A path is an address for a file or folder."
        },
        {
          "term": "Buffer",
          "meaning": "A Buffer stores raw bytes rather than ordinary text."
        },
        {
          "term": "stream",
          "meaning": "A stream moves data in chunks."
        },
        {
          "term": "pipeline",
          "meaning": "A pipeline connects streams and handles completion and errors."
        }
      ],
      "examples": [
        {
          "title": "Copy a temporary file in chunks",
          "language": "javascript",
          "environment": "node",
          "code": "import { mkdtemp, writeFile, readFile, rm } from 'node:fs/promises';\nimport { createReadStream, createWriteStream } from 'node:fs';\nimport { pipeline } from 'node:stream/promises';\nimport { tmpdir } from 'node:os';\nimport { join, basename, extname } from 'node:path';\nconst folder = await mkdtemp(join(tmpdir(), 'notes-'));\nconst source = join(folder, 'note.txt');\nconst copy = join(folder, 'copy.txt');\ntry {\n  await writeFile(source, Buffer.from('hello'));\n  await pipeline(createReadStream(source), createWriteStream(copy));\n  console.log(basename(copy), extname(copy));\n  console.log((await readFile(copy)).toString());\n} finally {\n  await rm(folder, { recursive: true });\n}",
          "walkthrough": [
            "Step 1: Import temporary-folder creation, file operations, and cleanup so this run leaves no files behind.",
            "Step 2: Import readable and writable file streams to copy chunks.",
            "Step 3: Import the promise-based pipeline to wait for the copy.",
            "Step 4: Import the operating system’s temporary-folder address.",
            "Step 5: Import path helpers to avoid manual separators.",
            "Step 6: Make a unique folder inside the temporary folder to avoid overwriting existing files.",
            "Step 7: Build the source address.",
            "Step 8: Build the destination address.",
            "Step 9: Start a protected block so cleanup runs even if copying fails.",
            "Step 10: Write text as bytes into the source file.",
            "Step 11: Copy chunks and wait until the destination finishes.",
            "Step 12: Print the destination’s last path piece and extension.",
            "Step 13: Read this tiny result and decode its bytes as text.",
            "Step 14: Start cleanup regardless of success or failure.",
            "Step 15: Remove only the temporary folder created for this run.",
            "Step 16: Output: copy.txt .txt, then hello, on separate lines."
          ],
          "output": "copy.txt .txt\nhello"
        }
      ],
      "keyPoints": [
        "Prefer promise-based file work in request handlers.",
        "Use path helpers instead of joining slash strings.",
        "readFile loads the whole file; streams process chunks.",
        "Await pipeline and clean up temporary files."
      ],
      "commonMistakes": [
        "Reading a huge file with readFile can consume too much memory.",
        "Using synchronous file work in a request handler delays other requests.",
        "Treating a Buffer as already decoded text can produce incorrect results."
      ],
      "links": [
        {
          "title": "File system | Node.js documentation",
          "url": "https://nodejs.org/docs/latest-v22.x/api/fs.html",
          "kind": "article",
          "language": "English",
          "why": "Shows promise-based file operations with small examples."
        }
      ]
    },
    {
      "topicId": "ne-async-errors",
      "summary": "Promises describe work that finishes later. Using await and handling failures keeps Node code readable and prevents lost errors.",
      "syntax": [
        {
          "title": "Wait and catch a failure",
          "language": "javascript",
          "code": "async function load() {\n  try {\n    return await readValue();\n  } catch (error) {\n    throw new Error(\"Load failed\", { cause: error });\n  }\n}",
          "parts": [
            {
              "part": "async",
              "meaning": "Makes the function return a promise."
            },
            {
              "part": "await readValue()",
              "meaning": "Waits for the result inside this function."
            },
            {
              "part": "catch (error)",
              "meaning": "Receives a thrown error or an awaited rejection."
            },
            {
              "part": "cause: error",
              "meaning": "Keeps the original failure attached."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Three ways to wait",
          "points": [
            "A callback is a function passed to another function for later use. An error-first callback receives an error first, then its result.",
            "A promise represents a future success or failure. Think of a takeaway receipt: you hold a claim while someone prepares your order.",
            "A rejection means a promise failed. Use then for success and catch for failure, or use async and await to write the same flow.",
            "An async function always returns a promise, even when it returns a plain number. Await pauses that function until its promise finishes."
          ]
        },
        {
          "heading": "Move between styles",
          "points": [
            "The util.promisify helper wraps a conventional error-first callback function and returns a promise-based function. Its callback must normally be the final argument.",
            "The fs/promises module already supplies promise-based file operations. Prefer those functions over wrapping their older callback versions when writing new file code.",
            "Awaiting two calls in sequence makes the second start after the first finishes. Use this order when later work needs an earlier result.",
            "Promise.all waits for independent operations together and returns results in input order. Start those operations before awaiting their combined result."
          ]
        },
        {
          "heading": "Keep failures near their work",
          "points": [
            "Put await inside try and catch to handle its rejection nearby. Merely creating a promise inside try does not catch its later rejection.",
            "Await inside a loop makes each iteration wait before starting the next. Independent operations can overlap, although starting thousands together can exhaust resources.",
            "Promise.all rejects when one input rejects, but does not cancel other operations. Arrange cleanup separately when remaining work must stop.",
            "The receipt comparison returns in the examples: await collects the promised answer. The surrounding catch handles a failed order without losing its explanation."
          ]
        },
        {
          "heading": "Errors that escape",
          "points": [
            "An unhandled rejection has no failure handler in time. Node ends the process by default when no unhandledRejection listener changes that behavior.",
            "Use process.on(\"unhandledRejection\", handler) only for last-resort logging and controlled shutdown. Adding this listener changes default handling; it does not repair failed work.",
            "An outside try cannot catch errors thrown later inside callbacks or timers. Catch inside that callback, or reject a promise that callers await.",
            "Error carries message, name, stack, and optional cause: description, type, call history, and original failure. Extend Error for a custom error class."
          ]
        }
      ],
      "terms": [
        {
          "term": "callback",
          "meaning": "A function passed to another function for later use."
        },
        {
          "term": "error-first callback",
          "meaning": "A callback whose first argument contains an error or null."
        },
        {
          "term": "promise",
          "meaning": "An object representing a future success or failure."
        },
        {
          "term": "rejection",
          "meaning": "The failed outcome of a promise."
        },
        {
          "term": "unhandled rejection",
          "meaning": "A rejected promise without a failure handler attached in time."
        },
        {
          "term": "cause",
          "meaning": "The original failure attached to another error."
        }
      ],
      "examples": [
        {
          "title": "An async result and a caught error",
          "language": "javascript",
          "environment": "node",
          "code": "import { setTimeout as wait } from \"node:timers/promises\";\nasync function readCount(fail) {\n  await wait(0);\n  if (fail) throw new Error(\"Missing count\");\n  return 3;\n}\nconsole.log(await readCount(false));\ntry {\n  await readCount(true);\n} catch (error) {\n  console.log(error.message);\n}",
          "walkthrough": [
            "Step 1: Select a promise-based pause to represent work that finishes later.",
            "Step 2: Define work whose result is always a promise.",
            "Step 3: Wait for the pause before choosing a success or failure.",
            "Step 4: Throw to reject the returned promise when the value is missing.",
            "Step 5: Return a number, which becomes the promise result.",
            "Step 6: Await the successful result and print it.",
            "Step 7: Start a local boundary around the awaited failure.",
            "Step 8: Await the rejected promise so catch can receive its error.",
            "Step 9: Receive the rejected promise error.",
            "Step 10: Print the stable message instead of a machine-dependent stack.",
            "Step 11: The output is \"3\", then \"Missing count\"."
          ],
          "output": "3\nMissing count"
        },
        {
          "title": "Read temporary files through both styles",
          "language": "javascript",
          "environment": "node",
          "code": "import { readFile } from 'node:fs';\nimport { mkdtemp, writeFile, readFile as readText, rm } from 'node:fs/promises';\nimport { promisify } from 'node:util';\nimport { tmpdir } from 'node:os';\nimport { join } from 'node:path';\nconst readOld = promisify(readFile);\nconst folder = await mkdtemp(join(tmpdir(), 'ne-'));\ntry {\n  await writeFile(join(folder, 'a.txt'), 'red');\n  await writeFile(join(folder, 'b.txt'), 'blue');\n  const colors = await Promise.all([\n    readOld(join(folder, 'a.txt'), 'utf8'),\n    readText(join(folder, 'b.txt'), 'utf8')\n  ]);\n  console.log(colors.join(', '));\n} finally {\n  await rm(folder, { recursive: true, force: true });\n}",
          "walkthrough": [
            "Step 1: Select the callback version for conversion.",
            "Step 2: Select promise-based file operations for the remaining work.",
            "Step 3: Select the helper that converts a conventional callback API.",
            "Step 4: Select the operating system temporary folder.",
            "Step 5: Select a helper to build file paths.",
            "Step 6: Wrap the error-first read function as a promise-returning function.",
            "Step 7: Create an isolated temporary folder without printing its generated name.",
            "Step 8: Ensure temporary files will be removed even after a failure.",
            "Step 9: Finish preparing the first file before reading it.",
            "Step 10: Finish preparing the second file before starting both reads.",
            "Step 11: Start both independent reads and await their combined results.",
            "Step 12: Read the first file through the converted callback function.",
            "Step 13: Read the second file through the native promise interface.",
            "Step 14: Print values in input order, regardless of read completion order.",
            "Step 15: Run cleanup after either success or failure.",
            "Step 16: Remove the temporary folder and its files.",
            "Step 17: The output is \"red, blue\"."
          ],
          "output": "red, blue"
        }
      ],
      "keyPoints": [
        "Async functions always return promises.",
        "Await rejections inside try to catch them locally.",
        "Use fs/promises for new promise-based file code.",
        "Promise.all overlaps independent work and preserves result order.",
        "Outside try blocks cannot catch later callback throws.",
        "Handle rejections before they reach process-level logging."
      ],
      "commonMistakes": [
        "Forgetting await lets a rejection escape a surrounding try block.",
        "Awaiting every independent operation in a loop adds unnecessary waiting.",
        "Treating an unhandledRejection listener as recovery leaves failed work unresolved."
      ],
      "links": [
        {
          "title": "Discover Promises in Node.js",
          "url": "https://nodejs.org/learn/asynchronous-work/discover-promises-in-nodejs",
          "kind": "article",
          "language": "English",
          "why": "Introduces promise results, chaining, and waiting with small examples."
        }
      ]
    },
    {
      "topicId": "ne-events",
      "summary": "An EventEmitter announces named events to registered functions. It helps separate the action that happened from the code that reacts.",
      "syntax": [
        {
          "title": "Register, send, and remove events",
          "language": "javascript",
          "code": "import { EventEmitter } from 'node:events';\nconst orders = new EventEmitter();\norders.on('paid', handlePayment);\norders.once('shipped', handleShipment);\norders.emit('paid', 7);\norders.off('paid', handlePayment);",
          "parts": [
            {
              "part": "orders",
              "meaning": "The emitter that stores listeners and announces events."
            },
            {
              "part": "handlePayment",
              "meaning": "The same function reference is needed when removing this listener."
            },
            {
              "part": "orders.once('shipped', handleShipment)",
              "meaning": "Registers a listener that runs at most once."
            },
            {
              "part": "orders.emit('paid', 7)",
              "meaning": "Runs paid listeners with 7 as their argument."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A station and its listeners",
          "points": [
            "An event is a named announcement that something happened. An emitter is like a radio station sending announcements to listeners tuned in.",
            "The node:events module provides the EventEmitter class, a template for objects that announce events. A listener is a function receiving an announcement.",
            "on registers a listener for a name. emit announces that name and passes any following values to its listeners as function arguments.",
            "Listeners run synchronously, meaning immediately before emit returns, in registration order. A slow listener therefore delays the code following emit."
          ]
        },
        {
          "heading": "Control each reaction",
          "points": [
            "once registers a listener that removes itself after its first call. off removes a listener using the exact function originally registered.",
            "In the example, the order station announces paid and shipped. The shipped listener reacts once, even though shipped is announced twice.",
            "The special error event throws when no error listener exists. Register an error listener when failures can arrive through that event.",
            "Servers and streams often act as emitters. Remove listeners when their job ends so repeated setup does not keep unused functions around."
          ]
        }
      ],
      "terms": [
        {
          "term": "event",
          "meaning": "An event is a named announcement that something happened."
        },
        {
          "term": "emitter",
          "meaning": "An emitter stores listeners and sends announcements to them."
        },
        {
          "term": "listener",
          "meaning": "A listener is a function called for an event."
        },
        {
          "term": "synchronous",
          "meaning": "Synchronous work runs immediately before the next statement continues."
        }
      ],
      "examples": [
        {
          "title": "An order announces payment and shipping",
          "language": "javascript",
          "environment": "node",
          "code": "import { EventEmitter } from 'node:events';\nconst order = new EventEmitter();\nconst receipt = id => console.log('paid', id);\norder.on('paid', receipt);\norder.on('paid', () => console.log('packed'));\norder.once('shipped', () => console.log('shipped'));\norder.on('error', error => console.log(error.message));\norder.emit('paid', 7);\norder.off('paid', receipt);\norder.emit('shipped');\norder.emit('shipped');",
          "walkthrough": [
            "Step 1: Import the class that provides event methods.",
            "Step 2: Create the order’s announcement station.",
            "Step 3: Keep a named function reference so off can remove it later.",
            "Step 4: Register the receipt listener first.",
            "Step 5: Register a second payment listener to show call order.",
            "Step 6: Register shipping once so repeated announcements do not repeat its work.",
            "Step 7: Register an error listener to handle error announcements if they occur.",
            "Step 8: Announce payment with order number 7; both payment listeners run immediately.",
            "Step 9: Remove the receipt listener using its original reference.",
            "Step 10: Announce shipping and run its listener.",
            "Step 11: Announce shipping again; its once listener has already gone.",
            "Step 12: Output: paid 7, packed, and shipped, on separate lines."
          ],
          "output": "paid 7\npacked\nshipped"
        }
      ],
      "keyPoints": [
        "on keeps a listener; once runs it at most once.",
        "emit calls listeners immediately in registration order.",
        "off needs the original function reference.",
        "An unhandled error event throws."
      ],
      "commonMistakes": [
        "Assuming emit waits for promises returned by listeners can break sequencing.",
        "Passing a new anonymous function to off does not remove the old function.",
        "Adding listeners repeatedly without removing them can retain unwanted work."
      ],
      "links": [
        {
          "title": "The Node.js Event Emitter",
          "url": "https://nodejs.org/learn/asynchronous-work/the-nodejs-event-emitter",
          "kind": "article",
          "language": "English",
          "why": "Introduces event names and listeners through a small example."
        }
      ]
    },
    {
      "topicId": "ne-workers-cluster",
      "summary": "Workers and processes let Node run work beyond its main JavaScript thread. Choose the tool based on calculation, server capacity, or another program.",
      "syntax": [
        {
          "title": "Run a worker from the same file",
          "language": "javascript",
          "code": "import { Worker, isMainThread, parentPort } from 'node:worker_threads';\nif (isMainThread) {\n  const worker = new Worker(new URL(import.meta.url));\n  worker.on('message', result => console.log(result));\n  worker.on('error', error => console.log(error.message));\n  worker.postMessage(5);\n} else {\n  parentPort.once('message', value => parentPort.postMessage(value * 2));\n}",
          "parts": [
            {
              "part": "Worker",
              "meaning": "Starts another JavaScript thread."
            },
            {
              "part": "isMainThread",
              "meaning": "Selects the main code or worker code in this file."
            },
            {
              "part": "worker.postMessage(5)",
              "meaning": "Sends input to the worker."
            },
            {
              "part": "worker.on('message', result => console.log(result))",
              "meaning": "Receives a result sent by the worker."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Extra hands for heavy work",
          "points": [
            "A thread is a lane running code. Think of a busy kitchen: an extra cook can handle a long calculation elsewhere.",
            "The event loop schedules callbacks on a thread. A heavy calculation loop blocks the main thread, delaying other requests despite using async functions.",
            "worker_threads creates another thread with its own event loop. new Worker starts it; postMessage sends values, and on('message') receives them.",
            "A process is a separate running program. cluster starts server processes sharing one port; a process per available core is a common starting point."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Use workers for processor-heavy JavaScript, such as repeated calculations. Reuse a worker pool, a set of workers, because starting each worker costs time.",
            "For more server capacity, consider cluster. A process manager, which restarts programs, or the host often manages those copies instead; measure capacity first.",
            "Use child_process to run other programs: spawn provides output chunks; exec runs a shell command and collects output. fork starts another Node program.",
            "Interview rule: workers calculate, cluster copies servers, and child processes run programs. Ordinary file or network waiting usually needs none of these extra cooks."
          ]
        }
      ],
      "terms": [
        {
          "term": "thread",
          "meaning": "A thread is a lane that runs code."
        },
        {
          "term": "event loop",
          "meaning": "The event loop schedules callbacks on a JavaScript thread."
        },
        {
          "term": "process",
          "meaning": "A process is a separate running program."
        },
        {
          "term": "worker pool",
          "meaning": "A worker pool reuses a set of worker threads for multiple jobs."
        }
      ],
      "examples": [
        {
          "title": "Double a number in another thread",
          "language": "javascript",
          "environment": "node",
          "code": "import { Worker, isMainThread, parentPort } from 'node:worker_threads';\nif (isMainThread) {\n  const worker = new Worker(new URL(import.meta.url));\n  worker.on('error', error => { throw error; });\n  worker.once('message', result => console.log('result', result));\n  worker.postMessage(21);\n} else {\n  parentPort.once('message', number => {\n    parentPort.postMessage(number * 2);\n    parentPort.close();\n  });\n}",
          "walkthrough": [
            "Step 1: Import the worker constructor, thread flag, and parent communication port.",
            "Step 2: Choose the main-thread branch to start one worker.",
            "Step 3: Run this same file in another thread without creating a second source file.",
            "Step 4: Surface worker failures rather than losing them silently.",
            "Step 5: Receive one result and print it.",
            "Step 6: Send 21 as the worker’s input.",
            "Step 7: Choose the worker branch when the new thread reads this file.",
            "Step 8: Wait for one input message in the worker.",
            "Step 9: Calculate twice the input and send the result to the parent.",
            "Step 10: Close the worker’s communication port so the worker can finish.",
            "Step 11: Output: result 42."
          ],
          "output": "result 42"
        }
      ],
      "keyPoints": [
        "Async does not move heavy JavaScript to another thread.",
        "Workers have separate JavaScript execution and can exchange messages.",
        "Cluster runs separate server processes sharing a port.",
        "spawn, exec, and fork start child processes with different interfaces."
      ],
      "commonMistakes": [
        "Creating a new worker for every tiny task can cost more than the calculation.",
        "Passing untrusted text to a shell command can run unwanted commands.",
        "Keeping session data only in one server process breaks sharing across processes."
      ],
      "links": [
        {
          "title": "Worker threads | Node.js documentation",
          "url": "https://nodejs.org/download/release/v22.17.0/docs/api/worker_threads.html",
          "kind": "article",
          "language": "English",
          "why": "Starts with what workers do and how messages connect them."
        }
      ]
    },
    {
      "topicId": "ne-streams-deep",
      "summary": "Streams move data a piece at a time. Backpressure keeps a fast source from overwhelming a slower destination.",
      "syntax": [
        {
          "title": "Read chunks from an array",
          "language": "javascript",
          "code": "import { Readable } from 'node:stream';\nconst source = Readable.from(['a', 'b']);\nfor await (const chunk of source) {\n  console.log(chunk);\n}",
          "parts": [
            {
              "part": "Readable.from",
              "meaning": "Creates a readable stream from values you can loop over."
            },
            {
              "part": "for await",
              "meaning": "Waits for each available chunk before running the loop body."
            }
          ]
        },
        {
          "title": "Await a complete pipeline",
          "language": "javascript",
          "code": "import { Readable, Writable } from 'node:stream';\nimport { pipeline } from 'node:stream/promises';\nconst sink = new Writable({ write(chunk, encoding, done) { done(); } });\nawait pipeline(Readable.from(['a']), sink);",
          "parts": [
            {
              "part": "pipeline",
              "meaning": "Connects streams, manages backpressure, and reports completion or failure."
            },
            {
              "part": "done()",
              "meaning": "Tells the writable that it finished handling this chunk."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Move a little at a time",
          "points": [
            "Think of carrying groceries in small bags instead of lifting the whole shopping cart. A stream lets work begin before everything arrives.",
            "Streams move chunks, the pieces from the earlier streams topic, through your program. Processing each piece lets a large file avoid fitting entirely in memory.",
            "Keeping every chunk in an array still keeps all that data in memory. The collecting examples use tiny fixed inputs so their results stay easy to inspect.",
            "Connect this topic to the earlier files, path, streams and buffers notes for the basics. Here, focus on how connected streams coordinate their work safely."
          ]
        },
        {
          "heading": "Choose the stream shape",
          "points": [
            "A Readable supplies chunks for other code to consume. Readable.from() turns an array into such a source without needing a file or a connection.",
            "A Writable receives chunks and does something with them. In the second example, it collects changed text and reports when each piece has been handled.",
            "A Duplex combines readable and writable sides in one stream. Its outgoing data does not have to be a changed version of its incoming data.",
            "A Transform is a Duplex whose output comes from changing its input. Our uppercase stage passes changed chunks onward, like repacking each grocery bag before delivery."
          ]
        },
        {
          "heading": "Read and change chunks",
          "points": [
            "Use for await...of to read a Readable with ordinary loop logic. Each loop body can await its work before requesting another piece from the source.",
            "Readable.from() uses object mode by default, meaning its values count as separate objects for buffering. The first example therefore receives the separate array entries.",
            "Inside a Transform, the transform function receives a chunk, its encoding, and a completion callback. Call that callback once after handling each input chunk.",
            "The second example passes null and changed text to that callback. Null means no error; the text becomes output, while callback(error) reports a failure instead."
          ]
        },
        {
          "heading": "Let the destination set the pace",
          "points": [
            "Backpressure is a request for the producer to slow down. Imagine the grocery receiver asking you to pause because their counter has no room left.",
            "A Writable keeps pending data in its internal buffer. The highWaterMark setting is a buffering threshold, rather than a hard cap on memory usage.",
            "When write() returns false, that chunk was already accepted but the threshold was reached. Stop sending more chunks and wait for the 'drain' event.",
            "The 'drain' event says writing can resume after the buffered work clears. Retrying the accepted chunk would duplicate it; continuing immediately can grow memory use."
          ]
        },
        {
          "heading": "Connect stages safely",
          "points": [
            "The pipe() method connects a readable source to a writable destination and handles normal backpressure. It does not manage errors across the entire chain automatically.",
            "A pipeline is a connected sequence of stream stages with shared completion handling. stream.pipeline() forwards failures and destroys unfinished participating streams when an error occurs.",
            "The promise form comes from node:stream/promises, so await pipeline(...) waits for completion. Wrap that await in try/catch when you need to report a failed transfer.",
            "Unlike separate pipe() calls, pipeline coordinates teardown across the chain. Prefer fresh streams for another attempt, because failed streams are unsuitable for simply restarting the same work."
          ]
        },
        {
          "heading": "Avoid the common writing bug",
          "points": [
            "The last example first ignores false from write() for a tiny fixed input. It prints the queued amount so you can see the problem without exhausting memory.",
            "The corrected loop waits immediately after an accepted write returns false. It uses once() from node:events, a helper that waits for one named event.",
            "That helper also rejects if the stream emits an error while waiting for drain. General manual writing still needs error handling for the rest of its lifetime.",
            "Both loops deliver identical text, but the corrected loop respects the receiver's pace. Use pipeline for ordinary transfers; manual writing needs deliberate completion and failure handling."
          ]
        }
      ],
      "terms": [
        {
          "term": "Readable",
          "meaning": "A Readable is a stream that supplies chunks."
        },
        {
          "term": "Writable",
          "meaning": "A Writable is a stream that accepts chunks."
        },
        {
          "term": "Duplex",
          "meaning": "A Duplex has both readable and writable sides."
        },
        {
          "term": "Transform",
          "meaning": "A Transform is a Duplex that produces output from its input."
        },
        {
          "term": "backpressure",
          "meaning": "Backpressure asks a producer to slow down until its destination can accept more work."
        },
        {
          "term": "pipeline",
          "meaning": "A pipeline connects stream stages and handles their overall completion and failure."
        }
      ],
      "examples": [
        {
          "title": "Read two pieces",
          "language": "javascript",
          "environment": "node",
          "code": "import { Readable } from 'node:stream';\nconst source = Readable.from(['bag A', 'bag B']);\nfor await (const chunk of source) {\n  console.log(chunk);\n}",
          "walkthrough": [
            "Step 1: Import the built-in Readable so no package is needed.",
            "Step 2: Make a source from two fixed strings so the input is predictable.",
            "Step 3: Wait for each chunk using an asynchronous loop.",
            "Step 4: Print the current chunk so each delivered piece is visible.",
            "Step 5: The output is \"bag A\", then \"bag B\"."
          ],
          "output": "bag A\nbag B"
        },
        {
          "title": "Change and collect text",
          "language": "javascript",
          "environment": "node",
          "code": "import { Readable, Transform, Writable } from 'node:stream';\nimport { pipeline } from 'node:stream/promises';\nconst collected = [];\n// Supports fixed ASCII chunks; does not model split multibyte text.\nconst uppercase = new Transform({\n  transform(chunk, encoding, done) {\n    done(null, chunk.toString().toUpperCase());\n  }\n});\nconst sink = new Writable({\n  write(chunk, encoding, done) {\n    collected.push(chunk.toString());\n    done();\n  }\n});\nawait pipeline(Readable.from(['bag ', 'ready']), uppercase, sink);\nconsole.log(collected.join(''));",
          "walkthrough": [
            "Step 1: Import the source, changing stage, and destination constructors.",
            "Step 2: Import the promise form so the complete transfer can be awaited.",
            "Step 3: Store the tiny output pieces for a final visible result.",
            "Step 4: State that this text helper only handles fixed ASCII pieces.",
            "Step 5: Create the stage that changes incoming chunks.",
            "Step 6: Receive each chunk and its completion callback.",
            "Step 7: Return uppercase text with no error and mark the chunk complete.",
            "Step 8: Create the destination for the changed text.",
            "Step 9: Receive each output chunk with its completion callback.",
            "Step 10: Convert the piece to text and keep it for inspection.",
            "Step 11: Mark this write complete so the stream can continue.",
            "Step 12: Await the entire source, transform, and destination chain.",
            "Step 13: Join the collected pieces and print only after completion.",
            "Step 14: The output is \"BAG READY\"."
          ],
          "output": "BAG READY"
        },
        {
          "title": "Bug: ignoring the pause request",
          "language": "javascript",
          "environment": "node",
          "code": "import { Writable } from 'node:stream';\nimport { once } from 'node:events';\nimport { finished } from 'node:stream/promises';\n// Supports tiny successful writes; does not model failures or cancellation.\nfunction makeSink() {\n  return new Writable({ highWaterMark: 1, write(chunk, encoding, done) { setImmediate(done); } });\n}\nconst broken = makeSink();\nbroken.write('a');\nbroken.write('b');\nconsole.log('bug queued:', broken.writableLength);\nbroken.end();\nawait finished(broken);\nconst fixed = makeSink();\nfor (const chunk of ['a', 'b']) {\n  if (!fixed.write(chunk)) {\n    await once(fixed, 'drain');\n  }\n}\nconsole.log('fixed queued:', fixed.writableLength);\nfixed.end();\nawait finished(fixed);",
          "walkthrough": [
            "Step 1: Import Writable to build a small in-memory receiver.",
            "Step 2: Import once to wait for the drain event.",
            "Step 3: Import finished to wait for each receiver to complete.",
            "Step 4: Explain that this tiny helper deliberately excludes failure and cancellation handling.",
            "Step 5: Define a function that creates a fresh destination.",
            "Step 6: Set a tiny threshold and finish writes on a later event-loop turn to expose buffering.",
            "Step 7: Create the destination for the broken case.",
            "Step 8: Write the first byte but ignore its false return value.",
            "Step 9: Write another byte despite the earlier pause request, which queues extra data.",
            "Step 10: Print the queued bytes before either delayed write completes.",
            "Step 11: Tell the broken destination that no more input will arrive.",
            "Step 12: Wait for its queued writes to finish before starting the corrected case.",
            "Step 13: Create a fresh destination for the corrected case.",
            "Step 14: Loop over the same two fixed chunks.",
            "Step 15: Write once and check whether the accepted chunk reached the threshold.",
            "Step 16: Wait until drain permits the next write, avoiding an extra queued chunk.",
            "Step 17: Print the queued bytes after both waits have cleared their writes.",
            "Step 18: End the corrected destination after its input is complete.",
            "Step 19: Wait for its completion so no stream work remains.",
            "Step 20: The output is \"bug queued: 2\", then \"fixed queued: 0\"."
          ],
          "output": "bug queued: 2\nfixed queued: 0"
        }
      ],
      "keyPoints": [
        "Choose Readable, Writable, Duplex, or Transform by how data moves.",
        "Chunks avoid whole-input storage only when you do not retain every piece.",
        "A false write() return means pause, not retry that chunk.",
        "Wait for drain before sending more data after false.",
        "Prefer the promise pipeline for coordinated backpressure, errors, and cleanup."
      ],
      "commonMistakes": [
        "Ignoring false from write() lets queued data grow.",
        "Resending a chunk after false duplicates data already accepted.",
        "Treating highWaterMark as a hard memory limit gives false confidence.",
        "Assuming pipe() cleans up every stream after an error leaves failures unmanaged."
      ],
      "links": [
        {
          "title": "Backpressuring in Streams | Node.js Learn",
          "url": "https://nodejs.org/learn/modules/backpressuring-in-streams",
          "kind": "article",
          "language": "English",
          "why": "Explains why fast producers must wait for slower consumers."
        }
      ]
    },
    {
      "topicId": "ne-process-signals",
      "summary": "A process can stop because work finished, a shutdown request arrived, or an unexpected error escaped. Plan how to report failure and stop safely.",
      "syntax": [
        {
          "title": "General signal listener form",
          "language": "javascript",
          "code": "import process from 'node:process';\nfunction onSignal() {\n  console.log('shutdown requested');\n}\nprocess.on('SIGTERM', onSignal);",
          "parts": [
            {
              "part": "process.on",
              "meaning": "Registers a function to run when a named process event occurs."
            },
            {
              "part": "'SIGTERM'",
              "meaning": "Names a request to terminate the process."
            },
            {
              "part": "onSignal",
              "meaning": "Handles the request; real shutdown code must also finish and release resources."
            }
          ]
        },
        {
          "title": "General exit status form inside a function",
          "language": "javascript",
          "code": "import process from 'node:process';\nfunction markFailure() {\n  process.exitCode = 1;\n}",
          "parts": [
            {
              "part": "process.exitCode",
              "meaning": "Sets the status used when the process later exits naturally."
            },
            {
              "part": "1",
              "meaning": "Reports failure to whoever started the program."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Know what is stopping",
          "points": [
            "A process is a running program, and process is the built-in object describing this Node run. Think of it as a workshop's control desk.",
            "An exit code is the status left when a program stops. Code 0 means success; a non-zero code means failure for whoever started it.",
            "Setting process.exitCode chooses that final status without stopping immediately. Node can finish pending work and leave naturally once nothing keeps it running.",
            "Calling process.exit() stops immediately, so pending output writes can be lost. The first example chooses statuses in a plain function without changing the real process."
          ]
        },
        {
          "heading": "Understand escaped failures",
          "points": [
            "An unhandled rejection is a rejected promise without a rejection handler within an event-loop turn. Node reports it through the 'unhandledRejection' event.",
            "Since Node 15, the default rejection mode is throw. Without an 'unhandledRejection' listener, that rejection becomes an uncaught exception instead of merely producing a warning.",
            "An uncaught exception is an error that escapes normal error handling. Without an overriding handler, Node prints the error and exits with code 1.",
            "Flags and installed listeners can change this behavior, so never promise that every rejected promise exits. Handle expected failures near the work that can fail."
          ]
        },
        {
          "heading": "Respond to shutdown requests",
          "points": [
            "A signal is an operating-system notification sent to a process. SIGTERM requests termination, while Ctrl+C normally sends SIGINT to request an interruption.",
            "Installing a signal listener replaces Node's default exit behavior for SIGINT and SIGTERM where supported. The handler must arrange completion rather than simply log.",
            "Stop accepting new work, finish allowed work, close resources, and let the process leave. Like the workshop desk, stop taking orders before closing.",
            "The second example models those decisions with fixed input and plain functions. See the later common topic on graceful Express server shutdown for server-specific details."
          ]
        },
        {
          "heading": "Recover outside the broken process",
          "points": [
            "The 'uncaughtException' event allows last-resort logging and synchronous cleanup before stopping. Continuing normal work is unsafe because the program's state may already be damaged.",
            "Asynchronous cleanup might never finish after an uncaught exception. Keep fatal cleanup small, then end the process; do not treat this as normal recovery.",
            "A process manager is an outside supervisor that starts and watches a program. It or the hosting platform can restart a crashed process.",
            "Restarting gives new work a fresh process, but does not repair the original bug. Record enough failure context to find and fix its cause."
          ]
        }
      ],
      "terms": [
        {
          "term": "process",
          "meaning": "A process is one running program with its own execution state."
        },
        {
          "term": "exit code",
          "meaning": "An exit code tells the program's starter whether it succeeded or failed."
        },
        {
          "term": "unhandled rejection",
          "meaning": "An unhandled rejection is a rejected promise lacking a rejection handler within an event-loop turn."
        },
        {
          "term": "uncaught exception",
          "meaning": "An uncaught exception is an error that escaped normal error handling."
        },
        {
          "term": "signal",
          "meaning": "A signal is an operating-system notification delivered to a process."
        },
        {
          "term": "process manager",
          "meaning": "A process manager supervises a program and can restart it after a crash."
        }
      ],
      "examples": [
        {
          "title": "Choose an exit status safely",
          "language": "javascript",
          "environment": "node",
          "code": "// Models status selection only; does not read or change process state.\nfunction chooseExitCode(failed) {\n  return failed ? 1 : 0;\n}\nconsole.log('success:', chooseExitCode(false));\nconsole.log('failure:', chooseExitCode(true));",
          "walkthrough": [
            "Step 1: Explain that this helper only models a status decision.",
            "Step 2: Accept a fixed success-or-failure decision as input.",
            "Step 3: Return failure status 1 for a failure and success status 0 otherwise.",
            "Step 4: Print the status chosen for successful work.",
            "Step 5: Print the status chosen for failed work without exiting the process.",
            "Step 6: The output is \"success: 0\", then \"failure: 1\"."
          ],
          "output": "success: 0\nfailure: 1"
        },
        {
          "title": "Plan shutdown and fatal handling",
          "language": "javascript",
          "environment": "node",
          "code": "// Models decisions only; does not register listeners, close resources, or exit.\nfunction handleStop(event, state) {\n  if (event === 'SIGTERM' || event === 'SIGINT') {\n    return { accepting: false, action: 'finish work, close resources', exitCode: 0 };\n  }\n  if (event === 'uncaughtException' || event === 'unhandledRejection') {\n    return { accepting: false, action: 'log failure, stop', exitCode: 1 };\n  }\n  return state;\n}\nconst initial = { accepting: true, action: 'continue', exitCode: 0 };\nfor (const event of ['SIGTERM', 'SIGINT', 'unhandledRejection', 'uncaughtException']) {\n  const plan = handleStop(event, initial);\n  console.log(event + ': ' + JSON.stringify(plan));\n}",
          "walkthrough": [
            "Step 1: State that the helper models decisions without changing the real process.",
            "Step 2: Accept an event name and previous state as plain input values.",
            "Step 3: Recognize either supported shutdown request in this small model.",
            "Step 4: Choose to stop accepting work, finish cleanup, and report a planned successful shutdown.",
            "Step 5: Recognize the two fatal-event names for this chosen application policy.",
            "Step 6: Choose failure logging and stopping, rather than continuing with uncertain state.",
            "Step 7: Keep the existing state for an event this helper does not recognize.",
            "Step 8: Prepare fixed starting values so every event receives the same initial state.",
            "Step 9: Visit each fixed event in a predictable order without emitting real signals.",
            "Step 10: Compute the plan using only the fixed event and starting values.",
            "Step 11: Print the event and its plan so each chosen action is visible.",
            "Step 12: The output is \"SIGTERM: {\"accepting\":false,\"action\":\"finish work, close resources\",\"exitCode\":0}\", then \"SIGINT: {\"accepting\":false,\"action\":\"finish work, close resources\",\"exitCode\":0}\", then \"unhandledRejection: {\"accepting\":false,\"action\":\"log failure, stop\",\"exitCode\":1}\", then \"uncaughtException: {\"accepting\":false,\"action\":\"log failure, stop\",\"exitCode\":1}\"."
          ],
          "output": "SIGTERM: {\"accepting\":false,\"action\":\"finish work, close resources\",\"exitCode\":0}\nSIGINT: {\"accepting\":false,\"action\":\"finish work, close resources\",\"exitCode\":0}\nunhandledRejection: {\"accepting\":false,\"action\":\"log failure, stop\",\"exitCode\":1}\nuncaughtException: {\"accepting\":false,\"action\":\"log failure, stop\",\"exitCode\":1}"
        }
      ],
      "keyPoints": [
        "Use process.exitCode to choose status without forcing an immediate stop.",
        "Code 0 means success; non-zero means failure.",
        "Default unhandled rejections become fatal when no overriding listener or setting changes that behavior.",
        "Signal listeners must arrange shutdown after replacing default behavior.",
        "Use uncaughtException for last-resort cleanup and stopping, never normal recovery.",
        "An outside process manager or hosting platform can restart a crashed process."
      ],
      "commonMistakes": [
        "Calling process.exit() immediately can cut off pending output.",
        "Logging an uncaught exception and continuing risks using damaged state.",
        "Installing a signal listener that only logs can leave the process running.",
        "Assuming every unhandled rejection exits ignores listener and flag settings."
      ],
      "links": [
        {
          "title": "Process | Node.js documentation",
          "url": "https://nodejs.org/docs/latest-v22.x/api/process.html",
          "kind": "article",
          "language": "English",
          "why": "Use the event and exit sections to connect shutdown names with their documented behavior."
        }
      ]
    },
    {
      "topicId": "ne-background-jobs",
      "summary": "Background jobs move slow work out of a request. A saved waiting list helps workers finish work after failures.",
      "syntax": [
        {
          "title": "A cron schedule string with five fields",
          "language": "javascript",
          "code": "const daily = \"0 9 * * *\";\nconst fields = [\"minute\", \"hour\", \"day of month\", \"month\", \"day of week\"];",
          "parts": [
            {
              "part": "\"0 9 * * *\"",
              "meaning": "Run daily at nine in the morning, in the scheduler’s configured time zone."
            },
            {
              "part": "0",
              "meaning": "The first field selects the minute."
            },
            {
              "part": "9",
              "meaning": "The second field selects the hour."
            },
            {
              "part": "*",
              "meaning": "A star allows every value for that field."
            },
            {
              "part": "fields",
              "meaning": "This list names the schedule fields in order."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Work that can wait",
          "points": [
            "A background job is work handled separately from a request, like leaving a ticket at a repair counter.",
            "Sending email, resizing pictures, or making reports inside requests makes callers wait. A crash loses unfinished work kept only in memory.",
            "A queue is a waiting list: a producer adds jobs, and a worker takes them. Save important jobs before acknowledging the request.",
            "Retry means try again after failure; use a delay. A dead-letter list holds jobs that still fail after the retry limit."
          ]
        },
        {
          "heading": "Repeats and schedules",
          "points": [
            "At-least-once delivery allows duplicate attempts. Make jobs idempotent, meaning repeats leave the same result, by saving completion against a stable job identifier.",
            "Cron describes scheduled times using five fields: minute, hour, day of month, month, day of week. A web-server timer runs per server copy.",
            "Examples of tools include BullMQ with Redis for queues, node-cron for schedules, and the host platform’s scheduler for centrally started work.",
            "The example’s array holds repair tickets; its worker retries email and parks a report. Memory cannot survive crashes; delays are omitted here."
          ]
        }
      ],
      "terms": [
        {
          "term": "queue",
          "meaning": "A queue holds jobs until a worker takes them."
        },
        {
          "term": "idempotent",
          "meaning": "An idempotent job leaves the same result when repeated."
        },
        {
          "term": "at-least-once delivery",
          "meaning": "At-least-once delivery allows a job to reach a worker more than once."
        },
        {
          "term": "cron",
          "meaning": "Cron expresses scheduled times with ordered time fields."
        }
      ],
      "examples": [
        {
          "title": "Retry email and park a failing report",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports fixed attempts in memory; omits persistence, delays, and duplicate protection.\nconst queue = [{ id: \"email\", retries: 0 }, { id: \"report\", retries: 0 }];\nconst dead = [];\nconst worker = job => {\n  if (job.id === \"report\" || job.retries === 0) throw new Error(\"failed\");\n  return `done ${job.id}`;\n};\nwhile (queue.length) {\n  const job = queue.shift();\n  try { console.log(worker(job)); }\n  catch {\n    if (job.retries++ < 1) { queue.push(job); console.log(`retry ${job.id}`); }\n    else { dead.push(job); console.log(`dead ${job.id}`); }\n  }\n}",
          "walkthrough": [
            "Step 1: The comment limits this model to fixed attempts without saved storage or waiting.",
            "Step 2: Add two fixed jobs, each with no retries yet, to act as the producer.",
            "Step 3: Prepare a separate list for jobs that exhaust their retries.",
            "Step 4: Define the worker that processes a single job.",
            "Step 5: Make every report fail and make email fail before its first retry.",
            "Step 6: Return a completion message when email succeeds.",
            "Step 7: Keep taking jobs until the queue is empty.",
            "Step 8: Remove the oldest waiting job so later jobs can take their turn.",
            "Step 9: Call the worker and print its result only when it succeeds.",
            "Step 10: Handle a worker failure so the remaining queue can continue.",
            "Step 11: Increase the retry count and put the first failure at the back, then print its retry.",
            "Step 12: Park the next failure in the dead-letter list and print its status.",
            "Step 13: Output: retry email, retry report, done email, and dead report appear on separate lines in that order."
          ],
          "output": "retry email\nretry report\ndone email\ndead report\n"
        }
      ],
      "keyPoints": [
        "Save important jobs before replying that work was accepted.",
        "A worker handles queued work separately from the request.",
        "Configure delayed retries and a limit for repeated failures.",
        "At-least-once delivery requires safe repeated work.",
        "Choose a scheduler owner when several server copies run."
      ],
      "commonMistakes": [
        "Keeping important jobs only in an array loses them on a crash.",
        "Retrying email without duplicate protection can send it twice.",
        "Starting the same timer in every server copy repeats scheduled work."
      ],
      "links": [
        {
          "title": "Retrying failing jobs",
          "url": "https://docs.bullmq.io/guide/retrying-failing-jobs",
          "kind": "article",
          "language": "English",
          "why": "Shows retry limits and delays with small settings examples."
        }
      ]
    },
    {
      "topicId": "ne-sse-downloads",
      "summary": "Server-Sent Events send live text updates through one open response. Streaming downloads send data in pieces instead of loading the whole file first.",
      "syntax": [
        {
          "title": "SSE response headers and a complete message",
          "language": "javascript",
          "code": "const headers = { \"Content-Type\": \"text/event-stream\", \"Cache-Control\": \"no-cache\" };\nconst message = \"event: progress\\nid: job-7\\ndata: ready\\n\\n\";",
          "parts": [
            {
              "part": "\"text/event-stream\"",
              "meaning": "This response type tells the browser to read an event stream."
            },
            {
              "part": "\"no-cache\"",
              "meaning": "This asks caches to revalidate before reusing the response."
            },
            {
              "part": "event: progress",
              "meaning": "This optional line gives the event a name."
            },
            {
              "part": "id: job-7",
              "meaning": "This optional line sets the identifier used when reconnecting."
            },
            {
              "part": "data: ready",
              "meaning": "This line carries the event’s text."
            },
            {
              "part": "\\n\\n",
              "meaning": "The blank line completes the message."
            }
          ]
        },
        {
          "title": "Express response calls inside a handler",
          "language": "javascript",
          "code": "function sendUpdate(res) {\n  res.set({ \"Content-Type\": \"text/event-stream\", \"Cache-Control\": \"no-cache\" });\n  res.write(\"data: ready\\n\\n\");\n  res.end();\n}\nfunction sendDownload(res, readable) {\n  res.attachment(\"report.txt\");\n  readable.pipe(res);\n}",
          "parts": [
            {
              "part": "res.write",
              "meaning": "Send another piece without ending the response."
            },
            {
              "part": "res.end",
              "meaning": "Finish the response; live SSE handlers usually keep it open until closing is needed."
            },
            {
              "part": "res.attachment(\"report.txt\")",
              "meaning": "Set download headers and a suggested filename without sending a file."
            },
            {
              "part": "readable.pipe(res)",
              "meaning": "Transfer stream pieces into the response; production code also handles errors and disconnections."
            }
          ]
        },
        {
          "title": "A file-download handler form",
          "language": "javascript",
          "code": "function downloadReport(res, absolutePath) {\n  res.download(absolutePath, \"report.txt\");\n}",
          "parts": [
            {
              "part": "absolutePath",
              "meaning": "Supply an authorized absolute file path rather than an unchecked user path."
            },
            {
              "part": "res.download",
              "meaning": "Send the chosen file with attachment headers."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "An open update channel",
          "points": [
            "Server-Sent Events, or SSE, resemble a noticeboard that keeps receiving new slips. One long GET response sends updates from server to browser.",
            "Set Content-Type to text/event-stream and Cache-Control to no-cache. Send data: lines, ending each message with a blank line.",
            "Optional event: lines name events; id: lines identify them. EventSource, the browser’s SSE reader, reconnects automatically and sends Last-Event-ID after receiving an identifier.",
            "The server must use that identifier to resume missed updates. WebSockets allow two-way messages; see the separate WebSockets topic in the parked skills."
          ]
        },
        {
          "heading": "Send pieces and finish",
          "points": [
            "res.write sends another piece; res.end finishes the response. Like noticeboard slips, the helper’s message needs its final blank line before delivery.",
            "res.download sends a file as a download. res.attachment only sets headers, including Content-Disposition, which suggests a filename and asks for download handling.",
            "Pipe a Readable, a source of pieces, into res to send a download. Handle stream failures and stop work when clients disconnect.",
            "The example sends memory pieces into a Writable, a receiver of pieces, then prints the collected download. It opens no connection."
          ]
        }
      ],
      "terms": [
        {
          "term": "SSE",
          "meaning": "SSE sends text events from a server through a long response."
        },
        {
          "term": "EventSource",
          "meaning": "EventSource is the browser interface that receives SSE and normally reconnects after interruptions."
        },
        {
          "term": "Content-Disposition",
          "meaning": "Content-Disposition describes how a response should be presented, including a suggested download filename."
        },
        {
          "term": "Writable",
          "meaning": "A Writable accepts pieces of data from a source."
        }
      ],
      "examples": [
        {
          "title": "Format an event and collect download pieces",
          "language": "javascript",
          "environment": "node",
          "code": "import { Readable, Writable } from \"node:stream\";\nimport { pipeline } from \"node:stream/promises\";\n// Supports JSON data messages; omits event names, IDs, and browser reconnection.\nconst event = value => `data: ${JSON.stringify(value)}\\n\\n`;\nconsole.log(event({ status: \"ready\" }));\nconst chunks = [];\nconst sink = new Writable({\n  write(chunk, encoding, done) { chunks.push(chunk.toString()); done(); }\n});\nawait pipeline(Readable.from([\"small \", \"report\"]), sink);\nconsole.log(`download: ${chunks.join(\"\")}`);",
          "walkthrough": [
            "Step 1: Import the source and receiver classes for an in-memory transfer.",
            "Step 2: Import pipeline so completion and stream errors can be awaited.",
            "Step 3: The comment explains which SSE features the formatter supports.",
            "Step 4: Convert fixed JSON data into a data line followed by the required blank line.",
            "Step 5: Print the event text; console.log adds another newline after its blank line.",
            "Step 6: Prepare a list to collect the small download’s pieces.",
            "Step 7: Create a receiver that will accept each piece.",
            "Step 8: Save each piece as text and acknowledge it so the transfer continues.",
            "Step 9: Send the fixed pieces and wait until the receiver has finished.",
            "Step 10: Join the collected pieces and print the download text.",
            "Step 11: Output: the data line is followed by two empty printed lines, then download: small report."
          ],
          "output": "data: {\"status\":\"ready\"}\n\n\ndownload: small report\n"
        }
      ],
      "keyPoints": [
        "SSE sends server-to-browser updates through a long GET response.",
        "End every event with a blank line.",
        "EventSource reconnects, but the server must implement replay.",
        "res.attachment sets headers; res.download sends a file.",
        "Handle stream errors and disconnected clients."
      ],
      "commonMistakes": [
        "Missing the blank line prevents a complete SSE event from being dispatched.",
        "Calling res.end after each update closes the live response.",
        "Collecting a large download entirely in memory removes the memory benefit of streaming."
      ],
      "links": [
        {
          "title": "Server-sent events: Introduction",
          "url": "https://html.spec.whatwg.org/multipage/server-sent-events.html#server-sent-events",
          "kind": "article",
          "language": "English",
          "why": "The introduction shows small browser and message-format examples before the detailed rules."
        }
      ]
    },
    {
      "topicId": "ne-app-routing",
      "summary": "Express connects incoming requests to functions using methods and paths. Route order and careful input checks make replies predictable.",
      "syntax": [
        {
          "title": "Create a route and start listening",
          "language": "javascript",
          "code": "const app = express();\napp.get('/items/:id', (req, res) => {\n  res.json({ id: req.params.id });\n});\nconst server = app.listen(0);",
          "parts": [
            {
              "part": "express()",
              "meaning": "Creates an Express application."
            },
            {
              "part": "'/items/:id'",
              "meaning": "Matches an item path and captures its final segment."
            },
            {
              "part": "req.params.id",
              "meaning": "Reads the captured segment as a string."
            },
            {
              "part": "app.listen(0)",
              "meaning": "Starts listening on a free port chosen by the operating system."
            }
          ]
        },
        {
          "title": "Several methods on one path",
          "language": "javascript",
          "code": "app.route('/items/:id')\n  .get(readItem)\n  .put(replaceItem)\n  .patch(changeItem)\n  .delete(removeItem);",
          "parts": [
            {
              "part": "app.route('/items/:id')",
              "meaning": "Groups handlers sharing one path."
            },
            {
              "part": ".put(replaceItem)",
              "meaning": "Registers the handler for PUT requests."
            },
            {
              "part": ".patch(changeItem)",
              "meaning": "Registers the handler for PATCH requests."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A request finds a desk",
          "points": [
            "Express helps a Node server answer web requests. A server is a running program that waits for requests and sends replies.",
            "Think of a building reception desk directing visitors to rooms. Express uses the requested action and address to choose who handles each visitor.",
            "HTTP is the request-and-reply protocol used here. A method names the requested action, and a path names the address within your server.",
            "A route combines a method, a path, and a handler. A handler is the function that reads the request and decides the reply."
          ]
        },
        {
          "heading": "Build and start",
          "points": [
            "Calling express() creates the application object stored as app in code, where you register request handling rules. Creating this object alone does not start listening for incoming requests.",
            "Calling app.listen starts a listening server and returns its server object. These examples use Express version 5, and the route and path rules described here apply to it.",
            "A port is a numbered connection point on your machine, allowing different servers to listen at different numbers. Port 0 asks the operating system to choose a free one automatically, which avoids conflicts between these independent examples.",
            "Read server.address().port after listening begins to learn that number. Call server.close() after requests finish so the example can end by itself."
          ]
        },
        {
          "heading": "Choose the method",
          "points": [
            "Use app.get for reading, and app.post when accepting a new submission, such as a form containing a proposed item. Match fetch options to the method you register for that path, since fetch uses GET unless you choose another method.",
            "Use app.put for replacement, app.patch for partial changes, and app.delete for removal. These names select handlers; your code must implement those behaviors.",
            "A status code is the reply number describing its outcome. Returning a success code alone does not store, update, or remove any data.",
            "Use app.route(path) to group several methods on one path. Keep each handler focused, and still register separate behavior for each supported method."
          ]
        },
        {
          "heading": "Read the address",
          "points": [
            "A route parameter is a named piece captured from a path, useful when many resources share the same address shape. In /items/:id, the text after /items/ becomes req.params.id, so one handler can inspect many different item identifiers.",
            "A query string carries values after the question mark in an address. For /items/7?view=short, read the view value from req.query.view.",
            "Named :id parameters arrive as strings, and query values need checking before use. A parameter named id does not automatically become a valid number.",
            "Return to the reception desk comparison: the route chooses a room, while params and query carry visitor details. Check those details inside the handler."
          ]
        },
        {
          "heading": "Order decides who answers",
          "points": [
            "Express considers matching routes in registration order. The first matching handler that sends a reply wins; matching handlers can explicitly pass control onward.",
            "A general /items/:id route also matches /items/new, because new fits the parameter position just as well as a number. If that general handler replies first, a later /items/new handler never receives the request.",
            "Register specific paths before broad parameter paths. In the bug example, the same request first reaches the wrong handler, then reaches the corrected handler.",
            "A fallback is a final handler used when earlier routes do not answer. Put a 404 fallback after all normal routes using app.use."
          ]
        },
        {
          "heading": "Paths and practical checks",
          "points": [
            "Express 5 requires named wildcards such as /files/*splat; a wildcard captures multiple segments. Braces mark optional pieces, as in /files/:name{.:ext}.",
            "The path /files/*splat needs something after /files/. Use /files/{*splat} when that route must also include its root path.",
            "Query strings do not participate in route path matching, so different search choices can reach the same registered handler. Register /items, then inspect req.query; registering a query inside the path causes confusion.",
            "Before changing a route, check its method, path, and registration position together. A correctly spelled handler can still be unreachable behind an earlier reply."
          ]
        }
      ],
      "terms": [
        {
          "term": "HTTP",
          "meaning": "The protocol used to exchange web requests and replies."
        },
        {
          "term": "route",
          "meaning": "A method and path connected to one or more handlers."
        },
        {
          "term": "handler",
          "meaning": "A function that processes a request and chooses what happens next."
        },
        {
          "term": "route parameter",
          "meaning": "A named value captured from part of a request path."
        },
        {
          "term": "query string",
          "meaning": "Values carried after the question mark in an address."
        },
        {
          "term": "wildcard",
          "meaning": "A named path pattern that captures multiple path segments."
        }
      ],
      "examples": [
        {
          "title": "One GET route",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.get('/hello', (req, res) => res.send('hello'));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst port = server.address().port;\nconst response = await fetch(`http://127.0.0.1:${port}/hello`);\nconsole.log(response.status, await response.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express to create the request handler.",
            "Step 2: Create the application before registering its routes.",
            "Step 3: Connect GET /hello to a text reply.",
            "Step 4: Listen on a free port to avoid fixed-port conflicts.",
            "Step 5: Wait until the chosen port is ready.",
            "Step 6: Read the assigned port from the listening server.",
            "Step 7: Call the route using only the local machine.",
            "Step 8: Print the status and body from the selected handler.",
            "Step 9: Stop listening so the program finishes.",
            "Step 10: The output is \"200 hello\"."
          ],
          "output": "200 hello"
        },
        {
          "title": "Parameters, query, methods, and a fallback",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.get('/items/:id', (req, res) => {\n  res.json({ id: req.params.id, view: req.query.view ?? 'full' });\n});\napp.route('/items').post((req, res) => res.status(201).send('created'));\napp.use((req, res) => res.status(404).send('missing'));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst item = await fetch(`${base}/items/7?view=short`);\nconsole.log(item.status, await item.text());\nconst created = await fetch(`${base}/items`, { method: 'POST' });\nconsole.log(created.status, await created.text());\nconst missing = await fetch(`${base}/elsewhere`);\nconsole.log(missing.status, await missing.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express for the routing example.",
            "Step 2: Create a place to register handlers.",
            "Step 3: Match GET requests and capture their item segment.",
            "Step 4: Reply with the captured string and the query selection.",
            "Step 5: Register POST on a grouped path with an explicit creation status.",
            "Step 6: Place the unmatched-request reply after the working routes.",
            "Step 7: Start listening on an available port.",
            "Step 8: Wait for listening before calling the routes.",
            "Step 9: Build a local address using the chosen port.",
            "Step 10: Send a query separately from the matched item path.",
            "Step 11: Print the GET result with both pieces of address input.",
            "Step 12: Choose POST explicitly so its handler receives the request.",
            "Step 13: Print the creation reply before sending the next request.",
            "Step 14: Call an address that has no normal route.",
            "Step 15: Print the final fallback reply.",
            "Step 16: Release the server after all replies are read.",
            "Step 17: The output is \"200 {\\\"id\\\":\\\"7\\\",\\\"view\\\":\\\"short\\\"}\", then \"201 created\", then \"404 missing\"."
          ],
          "output": "200 {\"id\":\"7\",\"view\":\"short\"}\n201 created\n404 missing"
        },
        {
          "title": "A general route hides a specific route",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nfor (const fixed of [false, true]) {\n  const app = express();\n  const specific = () => app.get('/items/new', (req, res) => res.send('new form'));\n  const general = () => app.get('/items/:id', (req, res) => res.send(`item ${req.params.id}`));\n  if (fixed) { specific(); general(); }\n  else { general(); specific(); }\n  const server = app.listen(0);\n  await new Promise(resolve => server.once('listening', resolve));\n  const response = await fetch(`http://127.0.0.1:${server.address().port}/items/new`);\n  console.log(fixed ? 'fixed' : 'bug', response.status, await response.text());\n  server.close();\n}",
          "walkthrough": [
            "Step 1: Load Express for both route orders.",
            "Step 2: Run the faulty registration order first, then the corrected order.",
            "Step 3: Create a fresh application for each order.",
            "Step 4: Prepare registration of the specific address.",
            "Step 5: Prepare a parameter route that also matches the word new.",
            "Step 6: Fix the collision by registering the specific address first.",
            "Step 7: Demonstrate the bug by putting the broad route first.",
            "Step 8: Start this version on its own free port.",
            "Step 9: Wait for this server before sending its request.",
            "Step 10: Use the identical path to compare handler selection.",
            "Step 11: Print which version ran and which handler replied.",
            "Step 12: Stop this server before the loop finishes.",
            "Step 13: The output is \"bug 200 item new\", then \"fixed 200 new form\"."
          ],
          "output": "bug 200 item new\nfixed 200 new form"
        }
      ],
      "keyPoints": [
        "A route combines an HTTP method, a path, and a handler.",
        "Specific routes should precede broad parameter routes.",
        "Read path captures from req.params and query values from req.query.",
        "Put the 404 fallback after normal routes.",
        "Express 5 wildcards need names, and optional path parts use braces.",
        "Port 0 chooses a free port; server.close releases the listener."
      ],
      "commonMistakes": [
        "Placing /items/:id before /items/new lets the general handler answer the specific request.",
        "Assuming req.params.id is numeric skips needed input checks.",
        "Putting a fallback first prevents later routes from answering."
      ],
      "links": [
        {
          "title": "Routing",
          "url": "https://expressjs.com/en/guide/routing/",
          "kind": "article",
          "language": "English",
          "why": "Explains method matching, path parameters, and grouped routes with examples."
        }
      ]
    },
    {
      "topicId": "ne-req-res",
      "summary": "The req object carries incoming details. The res object lets a handler choose the status, headers, and body of its reply.",
      "syntax": [
        {
          "title": "Read input and send one reply",
          "language": "javascript",
          "code": "app.get('/items/:id', (req, res) => {\n  const mode = req.get('X-Mode');\n  res.set('X-Result', 'found');\n  return res.status(200).json({ id: req.params.id, mode });\n});",
          "parts": [
            {
              "part": "req.get('X-Mode')",
              "meaning": "Reads an incoming header without case-sensitive name matching."
            },
            {
              "part": "res.set('X-Result', 'found')",
              "meaning": "Sets an outgoing header before sending the body."
            },
            {
              "part": "res.status(200).json",
              "meaning": "Chooses a status, then sends a JSON reply."
            }
          ]
        },
        {
          "title": "Enable JSON input before a route",
          "language": "javascript",
          "code": "app.use(express.json());\napp.post('/items', (req, res) => {\n  res.status(201).json({ name: req.body.name });\n});",
          "parts": [
            {
              "part": "express.json()",
              "meaning": "Reads a matching JSON request body before later handlers use it."
            },
            {
              "part": "req.body.name",
              "meaning": "Reads a supplied value that still needs validation in real handlers."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "An incoming envelope",
          "points": [
            "Think of req as an incoming envelope and res as your reply stationery. Read the envelope first, then write one clear answer.",
            "Headers are named details sent beside the main content. The body is that main content, such as submitted JSON data from a form.",
            "Read req.method and req.path for the requested action and path. Read req.params and req.query for the address values covered in routing.",
            "Read req.headers for incoming headers, or req.get(name) for one header. Header names ignore letter case, so callers can spell their capitalization differently."
          ]
        },
        {
          "heading": "Input needs preparation",
          "points": [
            "A parser turns incoming text into usable values. In Express 5, req.body is undefined until suitable body-parsing code actually fills it.",
            "Register express.json() before routes expecting JSON, and send Content-Type: application/json. A different content type can leave that parser without a matching body.",
            "Cookies are small values clients send back with requests. A cookie parser fills req.cookies; Express does not populate that property by itself.",
            "Read req.ip for the client address, accounting for trusted forwarding servers configured through the trust proxy setting. Treat all client-supplied values as untrusted input requiring checks before using them to choose data or actions."
          ]
        },
        {
          "heading": "Choose a reply",
          "points": [
            "res.send sends text or other supported content, while res.json sends JSON. JSON is a text format for objects, arrays, and simple values.",
            "res.json sets the JSON content type for the reply. Return an object directly rather than converting it to text before calling this method.",
            "res.status selects the status without sending; res.set selects a header. Chain them with a sending method, as in res.status(404).json({ error: \"missing\" }).",
            "Use 200 for success, 201 for creation, and 204 for no content. Use 400 for bad input, 404 for missing resources, and 500 for server failure."
          ]
        },
        {
          "heading": "Finish once",
          "points": [
            "res.sendStatus sends a status with its standard text, except bodyless statuses. res.redirect sends a redirect response; res.end finishes without adding a body.",
            "A redirect tells the client to try another address. Set headers before sending a reply because sending usually commits the headers immediately.",
            "Each request must get one final reply. A second sending call can throw a headers already sent error because the first reply already began.",
            "Use return after an early error reply to stop handler execution. Like sealing the outgoing envelope, sending once leaves no room for another answer."
          ]
        }
      ],
      "terms": [
        {
          "term": "header",
          "meaning": "A named detail sent with a request or reply."
        },
        {
          "term": "body",
          "meaning": "The main content carried by a request or reply."
        },
        {
          "term": "parser",
          "meaning": "Code that turns incoming text into usable values."
        },
        {
          "term": "cookie",
          "meaning": "A small value a client stores and sends back in later requests."
        },
        {
          "term": "JSON",
          "meaning": "A text format for objects, arrays, and simple values."
        },
        {
          "term": "redirect",
          "meaning": "A reply telling a client to try another address."
        }
      ],
      "examples": [
        {
          "title": "Read and set a header",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.get('/hello/:name', (req, res) => {\n  res.set('X-Reply', 'ready').json({ name: req.params.name, mode: req.get('X-Mode') });\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst response = await fetch(`http://127.0.0.1:${server.address().port}/hello/sam`, { headers: { 'X-Mode': 'brief' } });\nconsole.log(response.status, response.headers.get('x-reply'));\nconsole.log(response.headers.get('content-type'), await response.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express for a header-reading handler.",
            "Step 2: Prepare the route container.",
            "Step 3: Capture a name for the reply.",
            "Step 4: Read an incoming header, set an outgoing header, and send JSON.",
            "Step 5: Start the local server.",
            "Step 6: Wait until requests can be accepted.",
            "Step 7: Supply the captured path value and request header.",
            "Step 8: Print the status and outgoing custom header.",
            "Step 9: Print the JSON content type and exact body.",
            "Step 10: Close the listener after reading the body.",
            "Step 11: The output is \"200 ready\", then \"application/json; charset=utf-8 {\\\"name\\\":\\\"sam\\\",\\\"mode\\\":\\\"brief\\\"}\"."
          ],
          "output": "200 ready\napplication/json; charset=utf-8 {\"name\":\"sam\",\"mode\":\"brief\"}"
        },
        {
          "title": "Parse and validate a submitted name",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.use(express.json());\napp.post('/items', (req, res) => {\n  if (typeof req.body?.name !== 'string' || !req.body.name.trim()) {\n    return res.status(400).json({ error: 'name required' });\n  }\n  res.set('X-Saved', 'yes').status(201).json({ name: req.body.name.trim() });\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst url = `http://127.0.0.1:${server.address().port}/items`;\nfor (const body of [{ name: ' pen ' }, {}]) {\n  const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });\n  console.log(response.status, await response.text());\n}\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express for a JSON submission.",
            "Step 2: Prepare a server with a parsing step.",
            "Step 3: Parse matching JSON bodies before the submission route runs.",
            "Step 4: Handle submitted items.",
            "Step 5: Reject absent, non-string, or blank names before using them.",
            "Step 6: Send one error reply and leave the handler immediately.",
            "Step 7: Send one creation reply with a cleaned name and custom header.",
            "Step 8: Start the local server on a free port.",
            "Step 9: Wait until the listener is ready.",
            "Step 10: Build the local submission address.",
            "Step 11: Send one valid submission followed by one invalid submission.",
            "Step 12: Declare JSON content so the earlier parser can populate req.body.",
            "Step 13: Print the creation or validation reply before continuing.",
            "Step 14: Close the server after both bodies are consumed.",
            "Step 15: The output is \"201 {\\\"name\\\":\\\"pen\\\"}\", then \"400 {\\\"error\\\":\\\"name required\\\"}\"."
          ],
          "output": "201 {\"name\":\"pen\"}\n400 {\"error\":\"name required\"}"
        }
      ],
      "keyPoints": [
        "req carries method, path, parameters, query, headers, body, and connection details.",
        "req.body needs a matching parser registered before the handler.",
        "Cookie parsing requires separate parsing code.",
        "res.json sends JSON and sets its content type.",
        "Set status and headers before sending the body.",
        "Send one final reply and return after early error replies."
      ],
      "commonMistakes": [
        "Reading req.body without a matching parser can access undefined.",
        "Trusting submitted fields without checking their types can cause errors or unsafe behavior.",
        "Continuing after an error reply can trigger a second send."
      ],
      "links": [
        {
          "title": "Response",
          "url": "https://expressjs.com/en/5x/api/response/",
          "kind": "article",
          "language": "English",
          "why": "Shows response methods with short examples you can compare directly."
        }
      ]
    },
    {
      "topicId": "ne-middleware",
      "summary": "Middleware runs shared request work in a chosen order. Each function passes control onward, sends a reply, or passes an error.",
      "syntax": [
        {
          "title": "Shared and route-level middleware",
          "language": "javascript",
          "code": "app.use('/api', (req, res, next) => {\n  req.source = 'api';\n  next();\n});\napp.get('/api/items', checkAccess, (req, res) => {\n  res.json({ source: req.source });\n});",
          "parts": [
            {
              "part": "app.use('/api'",
              "meaning": "Registers shared work for a path prefix."
            },
            {
              "part": "req.source",
              "meaning": "Stores information on this request for later handlers."
            },
            {
              "part": "next()",
              "meaning": "Passes control to the next matching function."
            },
            {
              "part": "checkAccess",
              "meaning": "Runs only within this route before its final handler."
            }
          ]
        },
        {
          "title": "Error middleware",
          "language": "javascript",
          "code": "app.use((error, req, res, next) => {\n  if (res.headersSent) return next(error);\n  res.status(500).json({ error: 'request failed' });\n});",
          "parts": [
            {
              "part": "(error, req, res, next)",
              "meaning": "Four arguments identify an error-handling function to Express."
            },
            {
              "part": "res.headersSent",
              "meaning": "Reports whether reply headers have already been sent."
            },
            {
              "part": "next(error)",
              "meaning": "Passes the failure to the next error handler."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A line of checkpoints",
          "points": [
            "Middleware is a function with req, res, and next that runs between a request and its reply. It performs one step of request work.",
            "Think of a visitor passing a reception desk, a security desk, and a help desk. Each desk handles one concern before allowing further progress.",
            "The request cycle is the sequence from receiving a request to finishing its reply. Middleware helps arrange shared steps inside that sequence.",
            "Typical steps record visits, read submitted data, check access, or add useful information. Keep each step focused so its position and purpose stay clear."
          ]
        },
        {
          "heading": "Registration creates the order",
          "points": [
            "Register middleware with app.use before the routes needing it. Express follows registration order from top to bottom when checking which functions match.",
            "Application middleware is attached to the main Express object, alongside the route registrations you already know. It can cover many paths, making it useful for work shared by most requests.",
            "Router middleware belongs to a Router, a smaller group of routes. Error middleware receives four arguments and handles failures passed through the chain.",
            "Route-level middleware is listed directly beside one route handler. Use it when only that route needs a particular check before sending its reply."
          ]
        },
        {
          "heading": "Pass control or finish",
          "points": [
            "Calling next() asks Express to run the next matching function. It does not send a reply, and it does not return from your function.",
            "Sending a reply finishes the normal request work, so do not also call next(). Later code might otherwise attempt another reply for the same request.",
            "Forgetting both next() and a reply leaves the client waiting. A function that only prints a message still needs to choose its next action.",
            "Use return next() when you want to stop the current function immediately after passing control. This prevents accidental extra work below that decision."
          ]
        },
        {
          "heading": "Carry information forward",
          "points": [
            "A property added to req belongs to that request object and travels through the matching functions handling that same request. Later handlers can read it without using shared variables that mix different visitors together.",
            "For example, early middleware can set req.visitLabel before a route reads it. Choose a clear property name that avoids existing request fields.",
            "A path prefix is a starting path shared by several addresses. app.use(\"/api\", handler) covers /api and matching paths below it, including /api/items.",
            "The prefix does not mean every path starting with those letters. For example, /apiculture is outside /api, so that middleware does not run there."
          ]
        },
        {
          "heading": "Logging and timing",
          "points": [
            "Logging means recording what happened during a request, which helps you trace the path taken through several functions. A small logger can print req.method and req.path, then call next() so the route still answers.",
            "Timing measures how long work takes. A monotonic clock moves forward without ordinary calendar adjustments; performance.now() provides one suitable measurement for short durations.",
            "Register a response finish listener before next() to measure through reply completion. Finish means data was handed to the operating system, not confirmed received.",
            "The timing example records elapsed time but prints only a true-or-false check. This keeps its output stable while showing the logger, handler, and finish order."
          ]
        },
        {
          "heading": "Fix placement and missing handoffs",
          "points": [
            "A request that already received a route reply does not reach ordinary middleware registered later. Move required preparation above that route before investigating its logic, then repeat the same request to verify the new order.",
            "The bug example first registers preparation after its route, producing a missing label. Moving preparation earlier supplies the label and prints the expected order.",
            "For a missing next(), the fix is to pass control after preparation or deliberately send a reply. Printing a message alone cannot complete the cycle.",
            "Return to the desks comparison when debugging: identify the last desk reached and its handoff. Trace registration order, matching paths, and each next or reply."
          ]
        }
      ],
      "terms": [
        {
          "term": "middleware",
          "meaning": "A function that performs a request step and can pass control or send a reply."
        },
        {
          "term": "next",
          "meaning": "The function used to pass control to another matching Express function."
        },
        {
          "term": "request cycle",
          "meaning": "The sequence from receiving a request to completing its reply."
        },
        {
          "term": "Router",
          "meaning": "A smaller group of routes and middleware that can be attached to an Express application."
        },
        {
          "term": "path prefix",
          "meaning": "A starting path shared by a group of matching addresses."
        },
        {
          "term": "monotonic clock",
          "meaning": "A clock that moves forward without ordinary calendar adjustments."
        }
      ],
      "examples": [
        {
          "title": "A logger runs before the route",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.use((req, res, next) => { console.log('log', req.method, req.path); next(); });\napp.get('/hello', (req, res) => { console.log('route'); res.send('hello'); });\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst response = await fetch(`http://127.0.0.1:${server.address().port}/hello`);\nconsole.log(response.status, await response.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express for the middleware chain.",
            "Step 2: Create the place where order will be registered.",
            "Step 3: Print the visit and pass control to the next matching function.",
            "Step 4: Print the route step and finish with a reply.",
            "Step 5: Start the server for one local request.",
            "Step 6: Wait until the listener can receive the request.",
            "Step 7: Trigger the logger and then the route.",
            "Step 8: Print the reply after the server-side order messages.",
            "Step 9: Release the listener after consuming the reply.",
            "Step 10: The output is \"log GET /hello\", then \"route\", then \"200 hello\"."
          ],
          "output": "log GET /hello\nroute\n200 hello"
        },
        {
          "title": "Time a request and pass a label forward",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.use((req, res, next) => {\n  const start = performance.now();\n  res.once('finish', () => console.log('timed', performance.now() - start >= 0));\n  console.log('timer');\n  next();\n});\napp.use('/api', (req, res, next) => { req.visitLabel = 'guest'; console.log('label'); next(); });\napp.get('/api/items', (req, res, next) => { console.log('route check'); next(); }, (req, res) => {\n  console.log('handler');\n  res.json({ label: req.visitLabel });\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst response = await fetch(`http://127.0.0.1:${server.address().port}/api/items`);\nconsole.log(response.status, await response.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express for shared and route-level steps.",
            "Step 2: Create the ordered request chain.",
            "Step 3: Register timing before the later work.",
            "Step 4: Record a monotonic start value without printing it.",
            "Step 5: Report a stable elapsed-time check after the response finishes.",
            "Step 6: Print entry into the timing step.",
            "Step 7: Let the next matching function run.",
            "Step 8: Attach request data only under the API prefix, then pass control.",
            "Step 9: Run a route-level step before its final handler.",
            "Step 10: Print that all required preparation has completed.",
            "Step 11: Read the earlier request property in the final reply.",
            "Step 12: Start listening on a free port.",
            "Step 13: Wait until the server is ready for the traced request.",
            "Step 14: Trigger shared steps and the matching route in order.",
            "Step 15: Print the final status and label after consuming the body.",
            "Step 16: Close the listener once the request finishes.",
            "Step 17: The output is \"timer\", then \"label\", then \"route check\", then \"handler\", then \"timed true\", then \"200 {\\\"label\\\":\\\"guest\\\"}\"."
          ],
          "output": "timer\nlabel\nroute check\nhandler\ntimed true\n200 {\"label\":\"guest\"}"
        },
        {
          "title": "Move preparation before the route",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nfor (const fixed of [false, true]) {\n  const app = express();\n  const prepare = (req, res, next) => { console.log('prepare'); req.visitLabel = 'ready'; next(); };\n  if (fixed) app.use(prepare);\n  app.get('/visit', (req, res) => { console.log('route'); res.send(req.visitLabel ?? 'missing'); });\n  if (!fixed) app.use(prepare);\n  const server = app.listen(0);\n  await new Promise(resolve => server.once('listening', resolve));\n  const response = await fetch(`http://127.0.0.1:${server.address().port}/visit`);\n  console.log(fixed ? 'fixed' : 'bug', response.status, await response.text());\n  server.close();\n}",
          "walkthrough": [
            "Step 1: Load Express to compare both registration orders.",
            "Step 2: Run the incorrect order before the corrected order.",
            "Step 3: Give each order an independent request chain.",
            "Step 4: Prepare a label and explicitly hand control onward.",
            "Step 5: In the corrected version, register preparation before the route.",
            "Step 6: Show whether preparation happened before the route sent its reply.",
            "Step 7: In the buggy version, register preparation too late to run.",
            "Step 8: Start the current registration order on a free port.",
            "Step 9: Wait until the current server accepts local requests.",
            "Step 10: Trigger one request through the registered order.",
            "Step 11: Print the missing label first and the prepared label after the fix.",
            "Step 12: Close this listener after reading its reply.",
            "Step 13: The output is \"route\", then \"bug 200 missing\", then \"prepare\", then \"route\", then \"fixed 200 ready\"."
          ],
          "output": "route\nbug 200 missing\nprepare\nroute\nfixed 200 ready"
        }
      ],
      "keyPoints": [
        "Express checks middleware in registration order.",
        "Call next to continue or send one reply to finish.",
        "next does not return from the current function.",
        "Attach request-specific data to req before later handlers read it.",
        "Use path prefixes and route-level middleware to limit where work runs.",
        "Error middleware has four arguments: error, req, res, next."
      ],
      "commonMistakes": [
        "Registering preparation after a replying route prevents that preparation from running.",
        "Forgetting next and forgetting to send a reply leaves the request waiting.",
        "Calling next after sending a reply can make later handlers send twice.",
        "Using shared variables for request-specific values can mix separate requests."
      ],
      "links": [
        {
          "title": "Using middleware",
          "url": "https://expressjs.com/en/guide/using-middleware/",
          "kind": "article",
          "language": "English",
          "why": "Explains middleware order and the main places middleware can be attached."
        }
      ]
    },
    {
      "topicId": "ne-routers-structure",
      "summary": "Routers group related routes. A clear project structure gives each part of the server one job.",
      "syntax": [
        {
          "title": "Create and mount a router",
          "language": "javascript",
          "code": "const jobsRouter = express.Router();\njobsRouter.get('/:id', handler);\napp.use('/jobs', jobsRouter);",
          "parts": [
            {
              "part": "express.Router()",
              "meaning": "Creates a group that can hold routes and middleware."
            },
            {
              "part": "'/:id'",
              "meaning": "Captures the job identifier inside the router."
            },
            {
              "part": "app.use('/jobs', jobsRouter)",
              "meaning": "Adds the jobs prefix when attaching this router."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Group related work",
          "points": [
            "A router is a group of related routes that you can attach together. Think of a shop with separate counters for different tasks.",
            "Create that group with express.Router(), then add routes through jobsRouter.get() or jobsRouter.post(). This keeps job requests together as the server grows.",
            "Mount means attach a router at a path prefix. With app.use('/jobs', jobsRouter), a router route '/' answers requests for '/jobs'.",
            "Write '/:id' inside the router to handle '/jobs/7'. The shop counter comparison fits: the prefix chooses the counter before its route chooses the task."
          ]
        },
        {
          "heading": "Give the group its own steps",
          "points": [
            "A router can have its own middleware through router.use(). Put shared checks before its routes so matching requests pass through those checks first.",
            "Middleware attached inside a router runs when a request reaches that router. It does not automatically apply to routes outside that group.",
            "Read a value captured by the router route through req.params, such as req.params.id. Choose parameter names that show what each value represents.",
            "For a parameter captured in a parent mount path, create the child with express.Router({ mergeParams: true }) to preserve parent values."
          ]
        },
        {
          "heading": "Give files clear jobs",
          "points": [
            "Layers are parts arranged by responsibility. A route selects a handler, the handler reads request values, and a service performs the actual work.",
            "A controller is another name for a handler or a group of handlers. A service is a plain function containing a task rule.",
            "A common structure uses app.mjs, server.mjs, routes/, controllers/, services/, middleware/, and config/. Config holds settings such as a connection address.",
            "Keep handlers thin: read values, call a service, then send its result. Pass ordinary values to services instead of the whole request object."
          ]
        },
        {
          "heading": "Build before listening",
          "points": [
            "The application file builds and exports the Express application without calling listen(). The server file imports that application and starts listening for requests.",
            "Tests can import the exported application without opening a permanent listening port. Each test can control when a temporary server starts and stops.",
            "Plain service functions can also be tested directly with ordinary inputs. Start with a few clear files, then split them when responsibilities become hard to follow.",
            "For example, a service can calculate available seats without knowing the request URL. The controller decides how to send that result."
          ]
        }
      ],
      "terms": [
        {
          "term": "router",
          "meaning": "A router holds related routes and middleware."
        },
        {
          "term": "mount",
          "meaning": "Mount means attach a router at a path prefix."
        },
        {
          "term": "layer",
          "meaning": "A layer groups code with one responsibility."
        },
        {
          "term": "controller",
          "meaning": "A controller handles a request and chooses its reply."
        },
        {
          "term": "service",
          "meaning": "A service is a plain function that performs a task rule."
        },
        {
          "term": "config",
          "meaning": "Config holds settings used by the server."
        }
      ],
      "examples": [
        {
          "title": "Mount a jobs router",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\nconst jobsRouter = express.Router();\njobsRouter.get('/:id', (req, res) => res.json({ id: req.params.id }));\napp.use('/jobs', jobsRouter);\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst reply = await fetch(`${base}/jobs/7`);\nconsole.log(reply.status, await reply.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express to create a router.",
            "Step 2: Create the application that will mount the router.",
            "Step 3: Create the jobs route group.",
            "Step 4: Read the identifier captured inside the router.",
            "Step 5: Attach the group under the jobs prefix.",
            "Step 6: Listen on a free port for the local request.",
            "Step 7: Read the chosen port and build the local address.",
            "Step 8: Request the combined mount and router path.",
            "Step 9: Print the status and captured identifier.",
            "Step 10: Close the server after reading the reply so the program ends.",
            "Step 11: The output is \"200 {\\\"id\\\":\\\"7\\\"}\"."
          ],
          "output": "200 {\"id\":\"7\"}"
        },
        {
          "title": "Keep a handler thin",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\nconst jobsRouter = express.Router({ mergeParams: true });\nconst findJob = (team, id) => ({ team, id, title: 'Cook' });\njobsRouter.use((req, res, next) => { res.set('X-Group', 'jobs'); next(); });\njobsRouter.get('/:id', (req, res) => {\n  const job = findJob(req.params.teamId, req.params.id);\n  res.json(job);\n});\napp.use('/teams/:teamId/jobs', jobsRouter);\nexport { app };\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst reply = await fetch(`${base}/teams/blue/jobs/7`);\nconsole.log(reply.status, reply.headers.get('x-group'), await reply.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express for the grouped routes.",
            "Step 2: Build the application before starting its server.",
            "Step 3: Keep the team identifier captured by the parent mount.",
            "Step 4: Put the lookup rule in a plain service function.",
            "Step 5: Give this group a shared response header before its handlers.",
            "Step 6: Add a handler for one job within a team.",
            "Step 7: Pass ordinary parameter values to the service.",
            "Step 8: Send the service result from the thin handler.",
            "Step 9: Capture the team identifier in the parent mount path.",
            "Step 10: Export the built application; a separate server file normally contains the following listening lines.",
            "Step 11: Listen on a free port for the local request.",
            "Step 12: Read the chosen port and build the local address.",
            "Step 13: Request a job using both parent and child identifiers.",
            "Step 14: Print the group header and the service result.",
            "Step 15: Close the server after reading the reply so the program ends.",
            "Step 16: The output is \"200 jobs {\\\"team\\\":\\\"blue\\\",\\\"id\\\":\\\"7\\\",\\\"title\\\":\\\"Cook\\\"}\"."
          ],
          "output": "200 jobs {\"team\":\"blue\",\"id\":\"7\",\"title\":\"Cook\"}"
        }
      ],
      "keyPoints": [
        "Create related route groups with express.Router().",
        "The mount path and router path combine.",
        "Router middleware has its own registration order.",
        "Use mergeParams when a child needs parent path values.",
        "Export the application before listening to support tests.",
        "Keep request handling separate from plain service functions."
      ],
      "commonMistakes": [
        "Repeating the mount prefix inside router paths produces the wrong URL.",
        "Forgetting mergeParams hides parent path values from a child router.",
        "Starting a permanent server during import makes tests harder to control."
      ],
      "links": [
        {
          "title": "Routing",
          "url": "https://expressjs.com/en/guide/routing/",
          "kind": "article",
          "language": "English",
          "why": "Shows how small route groups attach to a larger server."
        }
      ]
    },
    {
      "topicId": "ne-body-static",
      "summary": "Body parsers turn incoming body text into usable values. Static middleware sends existing files from a chosen folder.",
      "syntax": [
        {
          "title": "Register body parsers",
          "language": "javascript",
          "code": "app.use(express.json({ limit: '10kb' }));\napp.use(express.urlencoded({ extended: false, limit: '10kb' }));",
          "parts": [
            {
              "part": "express.json({ limit: '10kb' })",
              "meaning": "Reads matching JSON bodies within a size limit."
            },
            {
              "part": "extended: false",
              "meaning": "Uses the simpler form parser without nested object support."
            }
          ]
        },
        {
          "title": "Serve a folder",
          "language": "javascript",
          "code": "const options = { maxAge: '1h' };\napp.use('/assets', express.static(folder, options));",
          "parts": [
            {
              "part": "folder",
              "meaning": "The directory containing files that visitors may request."
            },
            {
              "part": "maxAge: '1h'",
              "meaning": "Sets how long clients may cache these files."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Open the right envelope",
          "points": [
            "A body parser reads incoming body text and turns it into JavaScript values. Think of opening an envelope before reading the message inside.",
            "Parsing means converting written data into values your code can use. Receiving body bytes alone does not create a usable object in req.body.",
            "The Content-Type header labels the body format. express.json() normally runs only for application/json, so the label must match the message inside.",
            "Register express.json() before routes that need JSON values. Like opening the envelope first, this puts readable data in req.body before the handler runs."
          ]
        },
        {
          "heading": "Read JSON and forms",
          "points": [
            "In Express 5, req.body is undefined without body parsing. It also remains undefined when installed parsers skip a request with an unmatched content type.",
            "Use express.urlencoded({ extended: false }) for application/x-www-form-urlencoded bodies. This format writes form fields as pairs such as title=Cook, joined with ampersands.",
            "The extended: false option supports simple field values, including repeated values, rather than nested objects. A numeric form field still arrives as text.",
            "A parser checks the format, not your task rules. After reading a body, separately check required fields and allowed values before using them."
          ]
        },
        {
          "heading": "Reject unreadable or huge bodies",
          "points": [
            "Invalid JSON produces an error with status 400 before the route handler runs. An error middleware can turn that failure into a short JSON reply.",
            "Set a limit, such as express.json({ limit: '10kb' }), to cap accepted body size. Oversized matching bodies produce status 413 instead of reaching handlers.",
            "A size limit protects memory and limits parsing work for one request. Pick limits for expected inputs rather than accepting arbitrarily large messages.",
            "A request can match the JSON format yet contain the wrong fields. Successful parsing therefore does not mean the contents are safe."
          ]
        },
        {
          "heading": "Send existing files",
          "points": [
            "Static files are stored files sent without building their contents for each request. express.static(folder) serves matching files from that folder.",
            "Mount it at '/assets' to map '/assets/readme.txt' to readme.txt inside the chosen folder. Use an absolute folder path to avoid launch-directory surprises.",
            "Order matters: static middleware can answer before later routes. A missing file normally passes onward, allowing a route or final 404 reply to answer.",
            "Caching means reusing a saved reply; maxAge sets its allowed lifetime, while immutable suits versioned filenames. Expose only files meant for visitors."
          ]
        }
      ],
      "terms": [
        {
          "term": "body parser",
          "meaning": "A body parser turns request body text into JavaScript values."
        },
        {
          "term": "parsing",
          "meaning": "Parsing converts written data into values code can use."
        },
        {
          "term": "Content-Type",
          "meaning": "Content-Type is a header that labels a body format."
        },
        {
          "term": "static files",
          "meaning": "Static files are stored files sent without building their contents for each request."
        },
        {
          "term": "caching",
          "meaning": "Caching reuses a previously saved reply."
        }
      ],
      "examples": [
        {
          "title": "Read a JSON body",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.use(express.json({ limit: '10kb' }));\napp.post('/jobs', (req, res) => res.json(req.body));\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst reply = await fetch(`${base}/jobs`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{\"title\":\"Cook\"}' });\nconsole.log(reply.status, await reply.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express for its built-in body parser.",
            "Step 2: Create the application before adding the parser.",
            "Step 3: Read matching JSON before the route with a small size limit.",
            "Step 4: Reply with the parsed body to show its shape.",
            "Step 5: Listen on a free port for the local request.",
            "Step 6: Read the chosen port and build the local address.",
            "Step 7: Send correctly labelled JSON to trigger the parser.",
            "Step 8: Print the status and parsed body as JSON.",
            "Step 9: Close the server after reading the reply so the program ends.",
            "Step 10: The output is \"200 {\\\"title\\\":\\\"Cook\\\"}\"."
          ],
          "output": "200 {\"title\":\"Cook\"}"
        },
        {
          "title": "Forms, invalid JSON, and a static file",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport { mkdtemp, writeFile, rm } from 'node:fs/promises';\nimport { tmpdir } from 'node:os';\nimport { join } from 'node:path';\nconst folder = await mkdtemp(join(tmpdir(), 'ne-static-'));\nawait writeFile(join(folder, 'hello.txt'), 'Hello');\nconst app = express();\napp.use(express.json({ limit: '10kb' }));\napp.use(express.urlencoded({ extended: false }));\napp.post('/echo', (req, res) => res.json(req.body));\napp.use('/assets', express.static(folder, { maxAge: '1h' }));\napp.use((err, req, res, next) => res.status(err.status || 500).json({ message: 'Bad body' }));\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst form = await fetch(`${base}/echo`, { method: 'POST', body: new URLSearchParams({ title: 'Cook' }) });\nconsole.log(form.status, await form.text());\nconst bad = await fetch(`${base}/echo`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{' });\nconsole.log(bad.status, await bad.text());\nconst file = await fetch(`${base}/assets/hello.txt`);\nconsole.log(file.status, await file.text());\nawait rm(folder, { recursive: true, force: true });\nserver.close();",
          "walkthrough": [
            "Step 1: Import the parsers and static middleware.",
            "Step 2: Import temporary file creation and cleanup helpers.",
            "Step 3: Locate the operating system temporary folder.",
            "Step 4: Build file paths safely for this operating system.",
            "Step 5: Create an isolated temporary directory for the public file.",
            "Step 6: Write fixed text for the static response.",
            "Step 7: Create the application before registering its parsers.",
            "Step 8: Parse matching JSON bodies before handlers run.",
            "Step 9: Read simple form fields as strings.",
            "Step 10: Return the parsed form values.",
            "Step 11: Expose the temporary directory under the assets prefix.",
            "Step 12: Turn parser failures into predictable JSON replies.",
            "Step 13: Listen on a free port for the local request.",
            "Step 14: Read the chosen port and build the local address.",
            "Step 15: Send form data with its automatically supplied content type.",
            "Step 16: Print the parsed form reply.",
            "Step 17: Send incomplete JSON to trigger an error before the route.",
            "Step 18: Print the parser error reply.",
            "Step 19: Request the existing file through static middleware.",
            "Step 20: Print the file status and fixed contents.",
            "Step 21: Remove only the temporary directory created for this example.",
            "Step 22: Close the server after reading the reply so the program ends.",
            "Step 23: The output is \"200 {\\\"title\\\":\\\"Cook\\\"}\" followed by \"400 {\\\"message\\\":\\\"Bad body\\\"}\" followed by \"200 Hello\"."
          ],
          "output": "200 {\"title\":\"Cook\"}\n400 {\"message\":\"Bad body\"}\n200 Hello"
        }
      ],
      "keyPoints": [
        "Content-Type decides which body parser runs.",
        "Register body parsers before routes that need req.body.",
        "Malformed JSON yields 400; an oversized matching body yields 413.",
        "Parsing does not validate task rules.",
        "Static middleware exposes files from a directory.",
        "Middleware order decides which matching response wins."
      ],
      "commonMistakes": [
        "Reading req.body before registering a parser leaves it undefined.",
        "Sending JSON with a form content type selects the wrong parser.",
        "Serving a private directory exposes files that visitors should never receive."
      ],
      "links": [
        {
          "title": "Express Object",
          "url": "https://expressjs.com/en/5x/api/express/",
          "kind": "article",
          "language": "English",
          "why": "Keeps built-in parsers and static options together with small examples."
        }
      ]
    },
    {
      "topicId": "ne-error-middleware",
      "summary": "Error-handling middleware turns failures into consistent replies. Express 5 forwards failures from returned promises to this middleware automatically.",
      "syntax": [
        {
          "title": "Handle errors after routes",
          "language": "javascript",
          "code": "app.use((err, req, res, next) => {\n  if (res.headersSent) return next(err);\n  res.status(500).json({ message: 'Server error' });\n});",
          "parts": [
            {
              "part": "(err, req, res, next)",
              "meaning": "All four parameters identify an error handler."
            },
            {
              "part": "res.headersSent",
              "meaning": "Shows whether the response headers have already gone to the client."
            },
            {
              "part": "return next(err)",
              "meaning": "Passes the failure onward without attempting another reply."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Give failures a separate desk",
          "points": [
            "Error-handling middleware is a function that receives failures and chooses a reply instead of leaving each route to choose alone. Think of a help desk handling problems that other counters cannot resolve during the normal service process.",
            "Write its parameters as (err, req, res, next), keeping all four even when one is unused. Express uses that function shape to recognize it.",
            "Register this handler after the routes and body parsers it must protect. Express looks forward through registered handlers when a failure arrives.",
            "This is the help desk in code: normal routes do their work, while the later error handler chooses a consistent failure response. One shared place avoids repeated reply rules."
          ]
        },
        {
          "heading": "Send errors along the right path",
          "points": [
            "Call next(err) when you already have an error to report from the current route or another function. Express skips ordinary handlers ahead and looks for an error handler that can choose the failure reply.",
            "A synchronous throw means code throws while Express is directly running that handler. Express catches this throw and passes the error onward.",
            "An asynchronous operation finishes later, often through a promise. In Express 5, a rejected promise returned by a handler automatically enters error handling.",
            "A throw inside an async handler also rejects its promise and is forwarded automatically. Express 4 needed a wrapper to catch and forward these failures."
          ]
        },
        {
          "heading": "Keep later work connected",
          "points": [
            "Return or await work whose failure should reach Express through the handler promise. Starting an unrelated promise without awaiting it leaves its rejection outside that chain.",
            "A callback is a function called when later work finishes. Errors reported to a callback still need next(err); an unrelated timer throw is not automatically caught.",
            "After passing an error onward, return if more code follows in your function. Calling next(err) alone does not stop JavaScript from running later statements.",
            "Send one reply per request. Sending a success reply and then trying to send an error reply causes another failure because the response already started."
          ]
        },
        {
          "heading": "Choose safe status codes and messages",
          "points": [
            "A custom error class extends Error with details your code understands. Add a statusCode property to represent a planned failure such as a missing job.",
            "Map that known class to a JSON object shaped as { message }. Give unexpected errors status 500 and a generic message without internal details.",
            "A stack trace lists function calls leading to a failure. Keep it in server logs; never include the stack in a production reply sent to clients.",
            "Validate statusCode before using it when errors can come from different places. Only recognized client or server error numbers should become response status codes."
          ]
        },
        {
          "heading": "Handle missing routes and built-in replies",
          "points": [
            "A 404 means no matching resource was found. A request that falls through every route is not automatically an exception for custom error middleware.",
            "Add ordinary middleware after routes to send the final 404 JSON reply. Put the four-parameter error handler after that middleware as the last custom handler.",
            "The default error handler is the built-in fallback after custom middleware. Outside production it can send a stack trace; production uses a standard status message.",
            "Set NODE_ENV to production for deployed servers, and still choose safe messages in your own handler. That setting does not sanitize JSON you send yourself."
          ]
        },
        {
          "heading": "Respect replies that already started",
          "points": [
            "The res.headersSent flag says whether response headers have already been sent. Once true, replacing the status and starting a fresh JSON reply is too late.",
            "Begin custom error handling with if (res.headersSent) return next(err). The default handler can then finish handling the failed connection, including closing it when necessary.",
            "A common bug uses only three parameters, so Express treats the function as ordinary middleware. Keep next as the fourth parameter to fix recognition.",
            "Another bug places error middleware before routes, where later failures cannot reach it. Keep the full four-parameter handler after routes and send no further replies."
          ]
        }
      ],
      "terms": [
        {
          "term": "error-handling middleware",
          "meaning": "Error-handling middleware receives a failure and chooses its reply."
        },
        {
          "term": "synchronous throw",
          "meaning": "A synchronous throw occurs while Express directly runs a handler."
        },
        {
          "term": "callback",
          "meaning": "A callback is a function called when other work finishes."
        },
        {
          "term": "custom error class",
          "meaning": "A custom error class adds chosen details to an ordinary Error."
        },
        {
          "term": "stack trace",
          "meaning": "A stack trace lists function calls leading to a failure."
        },
        {
          "term": "default error handler",
          "meaning": "The default error handler is the built-in fallback for errors passed beyond custom handlers."
        }
      ],
      "examples": [
        {
          "title": "Forward an async failure",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.get('/jobs', async () => { throw new Error('Lookup failed'); });\napp.use((err, req, res, next) => res.status(500).json({ message: 'Server error' }));\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst reply = await fetch(`${base}/jobs`);\nconsole.log(reply.status, await reply.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express 5 for automatic async error forwarding.",
            "Step 2: Build the application before adding a failing route.",
            "Step 3: Throw inside an async handler to reject its returned promise.",
            "Step 4: Catch the forwarded failure with four parameters after the route.",
            "Step 5: Listen on a free port for the local request.",
            "Step 6: Read the chosen port and build the local address.",
            "Step 7: Request the route whose promise will reject.",
            "Step 8: Print the safe error status and body.",
            "Step 9: Close the server after reading the reply so the program ends.",
            "Step 10: The output is \"500 {\\\"message\\\":\\\"Server error\\\"}\"."
          ],
          "output": "500 {\"message\":\"Server error\"}"
        },
        {
          "title": "Map a custom error and a missing route",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nclass RequestError extends Error {\n  constructor(message, statusCode) { super(message); this.statusCode = statusCode; }\n}\nconst app = express();\napp.get('/jobs/:id', () => { throw new RequestError('Job missing', 404); });\napp.use((req, res) => res.status(404).json({ message: 'Route missing' }));\napp.use((err, req, res, next) => {\n  if (res.headersSent) return next(err);\n  const known = err instanceof RequestError && Number.isInteger(err.statusCode) && err.statusCode >= 400 && err.statusCode <= 599;\n  res.status(known ? err.statusCode : 500).json({ message: known ? err.message : 'Server error' });\n});\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nfor (const path of ['/jobs/7', '/other']) {\n  const reply = await fetch(`${base}${path}`);\n  console.log(reply.status, await reply.text());\n}\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express for the error handling chain.",
            "Step 2: Define a known error type for expected request failures.",
            "Step 3: Store a safe message and its intended status code.",
            "Step 4: Build the application before registering handlers.",
            "Step 5: Throw a known error when the requested job is missing.",
            "Step 6: Handle unmatched paths with ordinary middleware after routes.",
            "Step 7: Register the four-parameter error handler last.",
            "Step 8: Delegate if replacing the reply is already too late.",
            "Step 9: Accept a status only from the known class and allowed error range.",
            "Step 10: Map known failures to their message and hide unexpected error details.",
            "Step 11: Listen on a free port for the local request.",
            "Step 12: Read the chosen port and build the local address.",
            "Step 13: Check a missing job and an unmatched route in a fixed order.",
            "Step 14: Wait for the current failure reply.",
            "Step 15: Print the status and message for this path.",
            "Step 16: Close the server after reading the reply so the program ends.",
            "Step 17: The output is \"404 {\\\"message\\\":\\\"Job missing\\\"}\" followed by \"404 {\\\"message\\\":\\\"Route missing\\\"}\"."
          ],
          "output": "404 {\"message\":\"Job missing\"}\n404 {\"message\":\"Route missing\"}"
        },
        {
          "title": "Bug: three parameters; fix: four parameters",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.get('/bug', (req, res, next) => next(new Error('Broken')));\napp.use('/bug', (err, req, res) => res.status(400).json({ message: 'Never reached' }));\napp.get('/fixed', (req, res, next) => next(new Error('Broken')));\napp.use('/fixed', (err, req, res, next) => res.status(400).json({ message: 'Handled' }));\napp.use((err, req, res, next) => res.status(500).json({ message: 'Fallback' }));\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nfor (const path of ['/bug', '/fixed']) {\n  const reply = await fetch(`${base}${path}`);\n  console.log(reply.status, await reply.text());\n}\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express to compare two handler shapes.",
            "Step 2: Build one application for both routes.",
            "Step 3: Start error handling on the buggy route.",
            "Step 4: BUG: three parameters make this ordinary middleware, so error handling skips it.",
            "Step 5: Start the same failure on the corrected route.",
            "Step 6: FIX: four parameters identify error middleware and handle the failure.",
            "Step 7: Provide a safe fallback that reveals the skipped buggy handler.",
            "Step 8: Listen on a free port for the local request.",
            "Step 9: Read the chosen port and build the local address.",
            "Step 10: Run the buggy and corrected requests in that order.",
            "Step 11: Read the selected route reply before continuing.",
            "Step 12: Print which handler actually answered.",
            "Step 13: Close the server after reading the reply so the program ends.",
            "Step 14: The output is \"500 {\\\"message\\\":\\\"Fallback\\\"}\" followed by \"400 {\\\"message\\\":\\\"Handled\\\"}\"."
          ],
          "output": "500 {\"message\":\"Fallback\"}\n400 {\"message\":\"Handled\"}"
        }
      ],
      "keyPoints": [
        "Error middleware has four parameters and follows routes.",
        "next(err) and synchronous throws enter the error chain.",
        "Express 5 forwards rejections from returned handler promises.",
        "Callback errors still need explicit forwarding.",
        "Use ordinary middleware for an unmatched-route 404.",
        "Hide internal details and delegate when headers are already sent."
      ],
      "commonMistakes": [
        "Omitting the fourth parameter prevents Express from recognizing error middleware.",
        "Placing error middleware before routes leaves it behind later failures.",
        "Starting promises without returning or awaiting them breaks automatic forwarding.",
        "Sending a stack trace exposes internal details to clients."
      ],
      "links": [
        {
          "title": "Error Handling",
          "url": "https://expressjs.com/en/guide/error-handling/",
          "kind": "article",
          "language": "English",
          "why": "Explains how errors reach a final handler with small code samples."
        }
      ]
    },
    {
      "topicId": "ne-zod-validation",
      "summary": "Zod checks incoming values against written rules. Its parsed result gives handlers predictable data or clear input errors.",
      "syntax": [
        {
          "title": "Describe and check input",
          "language": "javascript",
          "code": "const jobSchema = z.object({\n  title: z.string(),\n  seats: z.number().default(1),\n  note: z.string().optional()\n});\nconst result = jobSchema.safeParse(input);",
          "parts": [
            {
              "part": "z.object",
              "meaning": "Describes the fields allowed in an object."
            },
            {
              "part": "z.number().default(1)",
              "meaning": "Uses one when seats is undefined and checks other values as numbers."
            },
            {
              "part": "z.string().optional()",
              "meaning": "Allows a string or undefined."
            },
            {
              "part": "jobSchema.safeParse(input)",
              "meaning": "Returns success with parsed data or failure with issues."
            }
          ]
        },
        {
          "title": "Convert a query value",
          "language": "javascript",
          "code": "const querySchema = z.object({\n  page: z.coerce.number().int().min(1).default(1)\n});",
          "parts": [
            {
              "part": "z.coerce.number()",
              "meaning": "Converts a value with Number before checking it."
            },
            {
              "part": ".int().min(1)",
              "meaning": "Requires a whole number of at least one."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Check the delivery at the door",
          "points": [
            "Validation means checking whether values meet your rules. Think of checking a delivery before bringing its contents into the kitchen, where trusted ingredients are used.",
            "A schema is a written description of allowed data. Zod uses schemas to check values while the program runs, including requests from outside your server.",
            "TypeScript types disappear before execution, so they do not check incoming requests. A caller can send a number where your code expects a title string.",
            "Use z.object() for fields, z.string() for text, and z.number() for numbers. These notes use Zod version 4."
          ]
        },
        {
          "heading": "Describe missing and converted values",
          "points": [
            "Use optional() when a field may be undefined. Use default(value) when undefined should become a chosen value, such as one available seat.",
            "Query strings normally provide text values, even for numbers. Coercion means converting a value before checking it; z.coerce.number() converts using Number.",
            "Add int() and min(1) when a page must be a positive whole number. Empty text converts to zero, so conversion alone is not enough.",
            "In TypeScript, z.infer<typeof schema> gives the type of parsed output. It describes the result after defaults and conversions, rather than replacing request checks."
          ]
        },
        {
          "heading": "Use the checked result",
          "points": [
            "safeParse(input) returns either success with data or failure with error. parse(input) returns data too, but throws when checking fails.",
            "Create validation middleware that checks req.body after body parsing. Reply with status 400 and error.issues on failure; replace req.body with result.data on success.",
            "Each issue describes a failed rule. Its path identifies a field, and its message explains the problem, so callers know what to fix.",
            "Check params and query with their own schemas too. Save parsed results in res.locals rather than assigning req.query, which is read-only in Express 5."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Validate once at the route boundary, where outside values enter. Like the delivery check, this keeps the rest of the task working with checked inputs.",
            "Keep related schemas beside their routes, or share them in a schemas folder when several routes need identical rules. Avoid copying the same rules.",
            "Use a few if-statements for tiny checks; choose Zod for structured inputs, defaults, conversions, and consistent issues. Match the tool to the actual input complexity.",
            "An interview rule of thumb: check outside data at the edge, then pass parsed values inward. Repeat checks only when a new trust boundary appears."
          ]
        }
      ],
      "terms": [
        {
          "term": "validation",
          "meaning": "Validation checks whether values meet chosen rules."
        },
        {
          "term": "schema",
          "meaning": "A schema describes the data and values you accept."
        },
        {
          "term": "coercion",
          "meaning": "Coercion converts a value before checking it."
        },
        {
          "term": "issue",
          "meaning": "An issue describes one failed validation rule."
        },
        {
          "term": "inferred type",
          "meaning": "An inferred type is a type derived from a schema instead of written separately."
        },
        {
          "term": "boundary",
          "meaning": "A boundary is a place where data enters from a different source."
        }
      ],
      "examples": [
        {
          "title": "Apply a default with safeParse",
          "language": "javascript",
          "environment": "node",
          "code": "import { z } from 'zod';\nconst schema = z.object({ title: z.string(), seats: z.number().default(1) });\nconst result = schema.safeParse({ title: 'Cook' });\nconsole.log(result.success);\nif (result.success) console.log(JSON.stringify(result.data));",
          "walkthrough": [
            "Step 1: Import Zod to describe and check input.",
            "Step 2: Require a text title and default missing seats to one.",
            "Step 3: Check input without throwing on failure.",
            "Step 4: Print whether the schema accepted the input.",
            "Step 5: Print parsed data, including the inserted default.",
            "Step 6: The output is \"true\" followed by \"{\\\"title\\\":\\\"Cook\\\",\\\"seats\\\":1}\"."
          ],
          "output": "true\n{\"title\":\"Cook\",\"seats\":1}"
        },
        {
          "title": "Validate body, params, and query at the route",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport { z } from 'zod';\nconst app = express();\napp.use(express.json());\nconst bodySchema = z.object({ title: z.string().min(1), seats: z.number().default(1), note: z.string().optional() });\nconst paramsSchema = z.object({ id: z.coerce.number().int().min(1) });\nconst querySchema = z.object({ page: z.coerce.number().int().min(1).default(1) });\nconst validate = (req, res, next) => {\n  for (const [key, schema] of [['body', bodySchema], ['params', paramsSchema], ['query', querySchema]]) {\n    const result = schema.safeParse(req[key]);\n    if (!result.success) return res.status(400).json({ issues: result.error.issues.map(({ path, message }) => ({ path, message })) });\n    if (key === 'body') req.body = result.data; else res.locals[key] = result.data;\n  }\n  next();\n};\napp.post('/jobs/:id', validate, (req, res) => res.json({ ...req.body, id: res.locals.params.id, page: res.locals.query.page }));\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nfor (const title of ['Cook', '']) {\n  const reply = await fetch(`${base}/jobs/7?page=2`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title }) });\n  console.log(reply.status, await reply.text());\n}\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express for route validation middleware.",
            "Step 2: Import Zod for the request schemas.",
            "Step 3: Build the application before installing validation.",
            "Step 4: Read the body before checking its fields.",
            "Step 5: Describe required, defaulted, and optional body fields.",
            "Step 6: Convert the path identifier into a positive whole number.",
            "Step 7: Convert a supplied page or default a missing one.",
            "Step 8: Create middleware that checks all route inputs together.",
            "Step 9: Visit body, params, and query schemas in a fixed order.",
            "Step 10: Check the current request input without throwing.",
            "Step 11: Stop on failure and send each issue path and message.",
            "Step 12: Replace the body with parsed data and store other checked inputs separately.",
            "Step 13: Continue only after every schema accepts its input.",
            "Step 14: Build the reply using only parsed body, path, and query values.",
            "Step 15: Listen on a free port for the local request.",
            "Step 16: Read the chosen port and build the local address.",
            "Step 17: Send one valid title and one invalid title in order.",
            "Step 18: Submit JSON together with text path and query values.",
            "Step 19: Print either converted data or the validation issues.",
            "Step 20: Close the server after reading the reply so the program ends.",
            "Step 21: The output is \"200 {\\\"title\\\":\\\"Cook\\\",\\\"seats\\\":1,\\\"id\\\":7,\\\"page\\\":2}\" followed by \"400 {\\\"issues\\\":[{\\\"path\\\":[\\\"title\\\"],\\\"message\\\":\\\"Too small: expected string to have >=1 characters\\\"}]}\"."
          ],
          "output": "200 {\"title\":\"Cook\",\"seats\":1,\"id\":7,\"page\":2}\n400 {\"issues\":[{\"path\":[\"title\"],\"message\":\"Too small: expected string to have >=1 characters\"}]}"
        }
      ],
      "keyPoints": [
        "Runtime validation checks data that types cannot protect.",
        "Schemas describe allowed fields and values.",
        "safeParse returns a result; parse throws on failure.",
        "Use parsed data so defaults and conversions take effect.",
        "Return 400 with useful issue paths for invalid input.",
        "Validate at route boundaries and keep schemas near their users."
      ],
      "commonMistakes": [
        "Trusting TypeScript types leaves outside requests unchecked at run time.",
        "Using the original body discards defaults and conversions from parsed data.",
        "Assigning a new object to req.query fails because Express 5 exposes it as a getter.",
        "Using coercion without value constraints can accept unwanted converted values."
      ],
      "links": [
        {
          "title": "Basic usage (Zod)",
          "url": "https://zod.dev/basics",
          "kind": "article",
          "language": "English",
          "why": "Shows how to define a schema, parse data and read the result of safeParse."
        }
      ]
    },
    {
      "topicId": "ne-cors",
      "summary": "CORS means Cross-Origin Resource Sharing. It lets a server tell browsers which other origins may read its replies.",
      "syntax": [
        {
          "title": "Allow every origin for public replies",
          "language": "javascript",
          "code": "import cors from \"cors\";\napp.use(cors());",
          "parts": [
            {
              "part": "cors()",
              "meaning": "Sets headers allowing every origin by default."
            }
          ]
        },
        {
          "title": "Allow named origins and cookies",
          "language": "javascript",
          "code": "app.use(cors({\n  origin: [\"https://reader.example\", \"https://editor.example\"],\n  credentials: true\n}));",
          "parts": [
            {
              "part": "origin",
              "meaning": "Lists the origins that may read replies."
            },
            {
              "part": "credentials: true",
              "meaning": "Allows browser requests that include credentials."
            }
          ]
        },
        {
          "title": "Choose an origin with a function",
          "language": "javascript",
          "code": "app.use(cors({\n  origin(origin, callback) {\n    callback(null, allowedOrigins.includes(origin));\n  }\n}));",
          "parts": [
            {
              "part": "origin(origin, callback)",
              "meaning": "Receives the request origin and reports whether it is allowed."
            },
            {
              "part": "callback(null, allowedOrigins.includes(origin))",
              "meaning": "Reports no error and allows only origins found in the list."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "The browser checks permission",
          "points": [
            "An origin is a scheme, host, and port together, such as https://reader.example:8443. Changing any one makes a different origin.",
            "The same-origin policy limits browser JavaScript reading replies from other origins. Think of separate office rooms with different reading permissions.",
            "CORS, or Cross-Origin Resource Sharing, lets servers grant those reading permissions. Access-Control-Allow-Origin names an allowed origin or uses * for everyone.",
            "This permission concerns browser access to replies. A server may still receive a request even when browser JavaScript cannot read its reply."
          ]
        },
        {
          "heading": "Simple requests and permission checks",
          "points": [
            "A simple request meets browser rules for its method, headers, and body type. A basic GET often needs no earlier permission check.",
            "A preflight is an OPTIONS permission request sent before certain requests. JSON content or a custom header commonly triggers this check.",
            "Access-Control-Request-Method names the planned method; Access-Control-Request-Headers lists planned headers. The server answers with Access-Control-Allow-Methods and Access-Control-Allow-Headers.",
            "A failed preflight prevents the browser sending the planned request. Node fetch does not enforce CORS or automatically perform browser preflights."
          ]
        },
        {
          "heading": "Cookies need narrower permission",
          "points": [
            "Credentials are identity details sent with a request, including cookies. Browser fetch needs credentials: \"include\" when cross-origin requests should carry cookies.",
            "The reply needs Access-Control-Allow-Credentials: true and an exact Access-Control-Allow-Origin value. A star is invalid for reading replies to credentialed requests.",
            "Cookie rules still apply separately, including whether cross-site cookies are allowed. CORS permission alone neither creates cookies nor guarantees their delivery.",
            "The common bug combines credentials with origin: \"*\". Replace that star with an approved origin, as the second example demonstrates."
          ]
        },
        {
          "heading": "Set permission before routes",
          "points": [
            "Register cors() before routes so its headers reach replies. Its default star suits public information that needs no browser credentials.",
            "The origin option accepts a list or a function. A function receives the origin and calls callback with an error or permission.",
            "Global cors middleware handles preflights, so a separate wildcard OPTIONS route is unnecessary. This also avoids incompatible Express 4 wildcard route patterns.",
            "Like office reading permissions, these headers control who may read through a browser. They do not identify who may change stored data."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "During development, one proxy can forward frontend requests to the backend through the frontend origin. Use CORS when browsers must contact different origins.",
            "Choose an allowed list for private browser clients, especially with cookies. Choose a star only when any origin may read public replies.",
            "Keep authentication, which checks identity, separate from CORS. Other servers and curl ignore browser restrictions, so protect sensitive routes with identity checks.",
            "Interview rule: allow only the browser origins your feature needs. Verify browser behavior separately because successful Node requests cannot prove browser permission."
          ]
        }
      ],
      "terms": [
        {
          "term": "origin",
          "meaning": "An origin combines the scheme, host, and port of a URL."
        },
        {
          "term": "same-origin policy",
          "meaning": "This browser rule limits scripts reading replies from another origin."
        },
        {
          "term": "CORS",
          "meaning": "Cross-Origin Resource Sharing uses response headers to grant browser reading permission."
        },
        {
          "term": "preflight",
          "meaning": "A preflight is an OPTIONS request checking permission before certain browser requests."
        },
        {
          "term": "credentials",
          "meaning": "Credentials are identity details, such as cookies, sent with a request."
        },
        {
          "term": "authentication",
          "meaning": "Authentication checks the identity of whoever sends a request."
        }
      ],
      "examples": [
        {
          "title": "A public reply permits any origin",
          "language": "javascript",
          "environment": "node",
          "code": "import express from \"express\";\nimport cors from \"cors\";\nconst app = express();\napp.use(cors());\napp.get(\"/\", (req, res) => res.json({ public: true }));\nconst server = app.listen(0);\nconst url = `http://127.0.0.1:${server.address().port}`;\nconst response = await fetch(url, { headers: { Origin: \"https://reader.example\" } });\nconsole.log(response.status, response.headers.get(\"access-control-allow-origin\"));\nawait response.text();\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express for the local route.",
            "Step 2: Load the middleware that adds browser permission headers.",
            "Step 3: Create the server whose replies will carry CORS headers.",
            "Step 4: Allow any origin to read public replies.",
            "Step 5: Provide public data after the CORS middleware.",
            "Step 6: Let the operating system choose a free local port.",
            "Step 7: Build the local address using the selected port.",
            "Step 8: Send an origin explicitly; Node allows this header.",
            "Step 9: Print the successful status and the permission star.",
            "Step 10: Read the reply before closing the listener.",
            "Step 11: Close the local listener so the process can finish.",
            "Step 12: The output is \"200 *\"."
          ],
          "output": "200 *"
        },
        {
          "title": "Fix a credentials star and inspect a preflight",
          "language": "javascript",
          "environment": "node",
          "code": "import express from \"express\";\nimport cors from \"cors\";\nconst app = express();\nconst origin = \"https://reader.example\";\napp.get(\"/bug\", cors({ origin: \"*\", credentials: true }), (req, res) => res.send(\"ok\"));\napp.use(\"/fixed\", cors({ origin: [origin], credentials: true, methods: [\"POST\"], allowedHeaders: [\"Content-Type\"] }));\napp.post(\"/fixed\", (req, res) => res.send(\"ok\"));\nconst server = app.listen(0);\nconst url = `http://127.0.0.1:${server.address().port}`;\nconst bug = await fetch(`${url}/bug`, { headers: { Origin: origin } });\nconsole.log(\"bug\", bug.status, bug.headers.get(\"access-control-allow-origin\"), bug.headers.get(\"access-control-allow-credentials\"));\nawait bug.text();\nconst preflight = await fetch(`${url}/fixed`, { method: \"OPTIONS\", headers: { Origin: origin, \"Access-Control-Request-Method\": \"POST\", \"Access-Control-Request-Headers\": \"content-type\" } });\nconsole.log(\"fixed\", preflight.status, preflight.headers.get(\"access-control-allow-origin\"), preflight.headers.get(\"access-control-allow-credentials\"));\nconsole.log(preflight.headers.get(\"access-control-allow-methods\"), preflight.headers.get(\"access-control-allow-headers\"));\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express for both demonstration routes.",
            "Step 2: Load the CORS header middleware.",
            "Step 3: Create one server for the broken and corrected settings.",
            "Step 4: Use one approved browser origin throughout the requests.",
            "Step 5: Show the invalid browser combination of a star and credential permission.",
            "Step 6: Fix the origin and approve the planned method and header.",
            "Step 7: Provide the route that follows an approved preflight.",
            "Step 8: Start a temporary local listener.",
            "Step 9: Read its assigned port for both requests.",
            "Step 10: Inspect the broken reply; Node does not reject its CORS settings.",
            "Step 11: Print the star beside credential permission to expose the bug.",
            "Step 12: Finish reading the first reply before the next request.",
            "Step 13: Manually send the permission check a browser would perform.",
            "Step 14: Print the exact approved origin and credential permission.",
            "Step 15: Print the approved method and header.",
            "Step 16: Close the listener after the empty preflight reply.",
            "Step 17: The output is \"bug 200 * true\", then \"fixed 204 https://reader.example true\", then \"POST Content-Type\"."
          ],
          "output": "bug 200 * true\nfixed 204 https://reader.example true\nPOST Content-Type"
        }
      ],
      "keyPoints": [
        "An origin includes scheme, host, and port.",
        "CORS grants browser access to replies; it does not authenticate callers.",
        "Some requests need an OPTIONS preflight first.",
        "Credentialed replies need an exact origin and credential permission.",
        "Node fetch cannot verify browser CORS enforcement."
      ],
      "commonMistakes": [
        "Using a star with credentialed browser requests makes replies unreadable.",
        "Treating a successful Node fetch as proof that a browser will allow access hides CORS problems.",
        "Registering cors after a replying route leaves that reply without its permission headers."
      ],
      "links": [
        {
          "title": "Express: cors middleware",
          "url": "https://expressjs.com/en/resources/middleware/cors/",
          "kind": "article",
          "language": "English",
          "why": "Shows default, named-origin, credential, and preflight settings in small examples."
        }
      ]
    },
    {
      "topicId": "ne-helmet-ratelimit",
      "summary": "Helmet adds browser security headers. Rate limiting restricts repeated requests so one caller cannot use a route without bounds.",
      "syntax": [
        {
          "title": "Apply security headers",
          "language": "javascript",
          "code": "import helmet from \"helmet\";\napp.disable(\"x-powered-by\");\napp.use(helmet());",
          "parts": [
            {
              "part": "helmet()",
              "meaning": "Adds a set of browser security headers and removes X-Powered-By."
            },
            {
              "part": "app.disable(\"x-powered-by\")",
              "meaning": "Stops Express adding its framework identification header."
            }
          ]
        },
        {
          "title": "Limit a sensitive route",
          "language": "javascript",
          "code": "import { rateLimit } from \"express-rate-limit\";\nconst loginLimiter = rateLimit({\n  windowMs: 60_000,\n  limit: 5,\n  standardHeaders: \"draft-6\",\n  legacyHeaders: false\n});\napp.use(\"/login\", loginLimiter);",
          "parts": [
            {
              "part": "windowMs: 60_000",
              "meaning": "Counts requests within a sixty-second window."
            },
            {
              "part": "limit: 5",
              "meaning": "Allows five counted requests per client within the window."
            },
            {
              "part": "standardHeaders: \"draft-6\"",
              "meaning": "Sends separate RateLimit headers using the sixth draft format."
            },
            {
              "part": "legacyHeaders: false",
              "meaning": "Omits the older X-RateLimit headers."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Two small protections",
          "points": [
            "Security headers are reply instructions that browsers use to reduce risky behavior. Think of them as safety signs posted around a building.",
            "Helmet is middleware that adds several security headers with one call. Register helmet() before routes so those routes receive its protections.",
            "Rate limiting caps how many requests a caller can make during a set period. It resembles a ticket desk limiting repeated visits.",
            "Headers guide browsers, while request counts reduce repeated traffic. Use both alongside input checks."
          ]
        },
        {
          "heading": "What the headers mean",
          "points": [
            "A content security policy, or CSP, lists permitted sources for scripts, images, and other page resources. Helmet sends it through Content-Security-Policy.",
            "For example, script-src limits script sources. Check page resources before tightening this policy, because blocked resources can break pages.",
            "X-Content-Type-Options: nosniff stops browsers guessing a different content type. Referrer-Policy controls which previous-page address details browsers include when following links.",
            "Strict-Transport-Security tells browsers to prefer HTTPS after receiving it over HTTPS. X-Frame-Options restricts embedding; CSP frame-ancestors also controls who may embed pages."
          ]
        },
        {
          "heading": "Count requests before replying",
          "points": [
            "The express-rate-limit package counts requests per client address by default. Place its middleware before the routes whose requests you want counted.",
            "windowMs sets the counting period in milliseconds, and limit sets the allowed count. The next counted request receives status 429, meaning too many requests.",
            "standardHeaders enables RateLimit headers describing the allowance. The examples select draft-6 to print a stable RateLimit-Limit value without changing reset times.",
            "Give login routes a smaller allowance than ordinary reads. Like the ticket desk, a stricter counter slows repeated attempts at sensitive actions."
          ]
        },
        {
          "heading": "Count the right caller",
          "points": [
            "A proxy is a server that forwards requests to your server. Without suitable configuration, Express may see its address for every caller.",
            "trust proxy tells Express which forwarding servers to trust when finding client addresses. A wrong setting can let callers supply misleading address information.",
            "The typical bug leaves trust proxy unset behind a proxy, grouping callers together. Fix it by trusting only your known forwarding servers.",
            "For one known loopback proxy, app.set(\"trust proxy\", \"loopback\") can fit. Match this to your network layout."
          ]
        },
        {
          "heading": "Keep limits useful",
          "points": [
            "A store holds the request counters. The default store keeps them in process memory, so restarting loses them and separate processes count separately.",
            "Use a shared store when several server processes must enforce one allowance. Otherwise, callers can receive a separate allowance from each process.",
            "Helmet removes X-Powered-By, which identifies the framework. app.disable(\"x-powered-by\") also stops Express adding it, but hiding that header does not replace other protections.",
            "Print selected headers and the first blocked status while trying settings. Review counts for real traffic before choosing limits that could interrupt ordinary users."
          ]
        }
      ],
      "terms": [
        {
          "term": "security header",
          "meaning": "A security header tells browsers how to reduce certain risks when using a reply."
        },
        {
          "term": "content security policy",
          "meaning": "A content security policy limits permitted sources and behavior for page resources."
        },
        {
          "term": "rate limiting",
          "meaning": "Rate limiting caps counted requests per caller during a chosen period."
        },
        {
          "term": "proxy",
          "meaning": "A proxy forwards requests between a client and another server."
        },
        {
          "term": "trust proxy",
          "meaning": "The trust proxy setting identifies forwarding servers whose address information Express may trust."
        },
        {
          "term": "store",
          "meaning": "A store holds the counters used to enforce request limits."
        }
      ],
      "examples": [
        {
          "title": "Check three security headers",
          "language": "javascript",
          "environment": "node",
          "code": "import express from \"express\";\nimport helmet from \"helmet\";\nconst app = express();\napp.disable(\"x-powered-by\");\napp.use(helmet());\napp.get(\"/\", (req, res) => res.send(\"ok\"));\nconst server = app.listen(0);\nconst response = await fetch(`http://127.0.0.1:${server.address().port}`);\nconsole.log(response.status, response.headers.get(\"x-content-type-options\"), response.headers.get(\"x-frame-options\"));\nconsole.log(response.headers.get(\"referrer-policy\"), response.headers.get(\"x-powered-by\"));\nawait response.text();\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express for the protected route.",
            "Step 2: Load the security header middleware.",
            "Step 3: Create the server that will receive the middleware.",
            "Step 4: Stop Express adding its identification header.",
            "Step 5: Add the default browser security headers before the route.",
            "Step 6: Provide a reply whose headers can be inspected.",
            "Step 7: Open a temporary local listener.",
            "Step 8: Request the protected reply using the assigned port.",
            "Step 9: Print the status, content-type protection, and frame restriction.",
            "Step 10: Print the referrer policy and the missing identification header.",
            "Step 11: Read the reply before shutting down.",
            "Step 12: Close the listener so execution finishes.",
            "Step 13: The output is \"200 nosniff SAMEORIGIN\", then \"no-referrer null\"."
          ],
          "output": "200 nosniff SAMEORIGIN\nno-referrer null"
        },
        {
          "title": "Block the second login request",
          "language": "javascript",
          "environment": "node",
          "code": "import express from \"express\";\nimport helmet from \"helmet\";\nimport { rateLimit } from \"express-rate-limit\";\nconst app = express();\napp.use(helmet());\nconst limiter = rateLimit({ windowMs: 60_000, limit: 1, standardHeaders: \"draft-6\", legacyHeaders: false, message: \"Try later\" });\napp.post(\"/login\", limiter, (req, res) => res.send(\"Checked\"));\nconst server = app.listen(0);\nconst url = `http://127.0.0.1:${server.address().port}/login`;\nfor (let attempt = 1; attempt <= 2; attempt++) {\n  const response = await fetch(url, { method: \"POST\" });\n  console.log(response.status, response.headers.get(\"ratelimit-limit\"), response.headers.get(\"ratelimit-remaining\"), await response.text());\n}\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express for a limited login route.",
            "Step 2: Load the browser security header middleware.",
            "Step 3: Load the request-counting middleware factory.",
            "Step 4: Create the server to protect.",
            "Step 5: Set security headers even on replies that the limiter blocks.",
            "Step 6: Allow one request per client during sixty seconds and choose stable reply text.",
            "Step 7: Count login requests before the route replies.",
            "Step 8: Start a temporary local listener.",
            "Step 9: Build the local login address from the selected port.",
            "Step 10: Send two requests in a fixed order within one window.",
            "Step 11: Wait for each login reply before continuing.",
            "Step 12: Print the allowance, remaining requests, and the blocked reply.",
            "Step 13: Close the listener after both requests finish.",
            "Step 14: The output is \"200 1 0 Checked\", then \"429 1 0 Try later\"."
          ],
          "output": "200 1 0 Checked\n429 1 0 Try later"
        }
      ],
      "keyPoints": [
        "Register Helmet and limiters before protected routes.",
        "CSP controls permitted page resources; check it against what pages load.",
        "windowMs sets the period; limit sets its counted allowance.",
        "Exceeding the allowance returns 429.",
        "Configure trust proxy for the actual forwarding servers.",
        "The default counter store is memory local to one process."
      ],
      "commonMistakes": [
        "Leaving trust proxy unset behind a forwarding server can make callers share one limit.",
        "Trusting every proxy without checking the network layout can allow address spoofing.",
        "Using separate memory stores across processes does not enforce one shared allowance.",
        "Disabling CSP entirely to fix one blocked resource removes useful protections."
      ],
      "links": [
        {
          "title": "Express: Production Best Practices: Security",
          "url": "https://expressjs.com/en/advanced/best-practice-security/",
          "kind": "article",
          "language": "English",
          "why": "Introduces Helmet and protection against repeated authorization attempts."
        }
      ]
    },
    {
      "topicId": "ne-logging",
      "summary": "Logs record what a running server did. Clear, safe records help you find failures after users report them.",
      "syntax": [
        {
          "title": "Record a completed request",
          "language": "javascript",
          "code": "app.use((req, res, next) => {\n  const started = performance.now();\n  res.once('finish', () => {\n    console.log(JSON.stringify({ method: req.method, path: req.path,\n      status: res.statusCode, ms: performance.now() - started }));\n  });\n  next();\n});",
          "parts": [
            {
              "part": "performance.now()",
              "meaning": "Reads a clock suited to measuring elapsed time."
            },
            {
              "part": "res.once('finish', () => {",
              "meaning": "Runs once after the response has been handed off for sending."
            },
            {
              "part": "next()",
              "meaning": "Passes control to the next request handler."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Leave useful records",
          "points": [
            "A log is a record of something the server did. Think of a kitchen notebook that helps explain a delayed meal later.",
            "Production means the live service people use. Logs matter there because you cannot watch every request or reproduce every failure at your desk.",
            "A log level names importance: error means failure, warn means concern, info means normal milestones, and debug means extra detail for investigation.",
            "console.log writes simple messages. A logger library manages levels and formatting; pino is a common fast choice when you need those controls."
          ]
        },
        {
          "heading": "Record requests safely",
          "points": [
            "Structured logs use named fields, often one JSON object per line. JSON is a text format that lets tools read fields reliably.",
            "A middleware is a function between a request and its reply. Record method, path, final status, and elapsed time when the response finishes.",
            "The example’s middleware writes the kitchen notebook entry. Its supplied clock uses fixed numbers for a repeatable duration; real measurements use performance.now().",
            "Never record passwords, secrets, tokens, or personal data such as resumes or emails. For errors, keep a sanitized stack, the function-call trail."
          ]
        }
      ],
      "terms": [
        {
          "term": "log level",
          "meaning": "A log level says how important a record is."
        },
        {
          "term": "structured log",
          "meaning": "A structured log stores a record as named fields."
        },
        {
          "term": "middleware",
          "meaning": "Middleware is a function that runs between a request and its reply."
        },
        {
          "term": "stack",
          "meaning": "A stack is the function-call trail attached to an error."
        }
      ],
      "examples": [
        {
          "title": "Log one request with a fixed sample clock",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\nconst readings = [100, 103];\nconst clock = () => readings.shift();\napp.use((req, res, next) => {\n  const started = clock();\n  res.once('finish', () => {\n    console.log(JSON.stringify({ level: 'info', method: req.method,\n      path: req.path, status: res.statusCode, ms: clock() - started }));\n  });\n  next();\n});\napp.get('/health', (req, res) => res.send('ok'));\nconst server = app.listen(0);\nconst response = await fetch('http://127.0.0.1:' + server.address().port + '/health');\nconsole.log(response.status, await response.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express to serve a local request.",
            "Step 2: Create the server configuration.",
            "Step 3: Supply two fixed sample clock readings so the printed duration is repeatable.",
            "Step 4: Read those sample values; use performance.now for real elapsed time.",
            "Step 5: Register the request logger before the route.",
            "Step 6: Save the sample start reading for this request.",
            "Step 7: Wait for the finish event to read the final response status.",
            "Step 8: Begin a JSON record with level and method.",
            "Step 9: Add path, final status, and elapsed sample milliseconds, then print one JSON line.",
            "Step 10: Continue to the route so logging does not stop the request.",
            "Step 11: Provide a small route that sends ok.",
            "Step 12: Start listening on a free port.",
            "Step 13: Call the route locally using the assigned port.",
            "Step 14: Print its status and body after reading the reply.",
            "Step 15: Stop accepting requests so the example ends.",
            "Step 16: Output: a JSON info record with GET, /health, status 200, and ms 3; then 200 ok."
          ],
          "output": "{\"level\":\"info\",\"method\":\"GET\",\"path\":\"/health\",\"status\":200,\"ms\":3}\n200 ok"
        }
      ],
      "keyPoints": [
        "Use levels to separate failures from routine records.",
        "One JSON record per line is easy for tools to read.",
        "Log the final status when the response finishes.",
        "Sanitize error stacks and exclude secrets and personal data."
      ],
      "commonMistakes": [
        "Logging whole request bodies can expose passwords or personal information.",
        "Recording status before the route runs can record the wrong result.",
        "Keeping debug logs enabled everywhere can hide useful information in noise."
      ],
      "links": [
        {
          "title": "Production best practices: performance and reliability",
          "url": "https://expressjs.com/en/advanced/best-practice-performance/",
          "kind": "article",
          "language": "English",
          "why": "Explains production logging and why a logger can help."
        }
      ]
    },
    {
      "topicId": "ne-cookies-sessions",
      "summary": "Cookies let a browser send small saved values back to a server. Sessions use a cookie identifier to find data kept by the server.",
      "syntax": [
        {
          "title": "Read, set, and clear a cookie",
          "language": "javascript",
          "code": "import cookieParser from 'cookie-parser';\napp.use(cookieParser());\napp.get('/visit', (req, res) => {\n  res.cookie('theme', 'dark', { httpOnly: true, secure: true, sameSite: 'lax' });\n  res.json({ theme: req.cookies.theme ?? 'none' });\n});\napp.post('/leave', (req, res) => {\n  res.clearCookie('theme', { httpOnly: true, secure: true, sameSite: 'lax' });\n  res.sendStatus(204);\n});",
          "parts": [
            {
              "part": "cookieParser()",
              "meaning": "Reads the Cookie header into req.cookies."
            },
            {
              "part": "res.cookie('theme', 'dark', { httpOnly: true, secure: true, sameSite: 'lax' })",
              "meaning": "Asks the browser to save a cookie with protective flags."
            },
            {
              "part": "res.clearCookie('theme', { httpOnly: true, secure: true, sameSite: 'lax' })",
              "meaning": "Expires the matching cookie; keep its original path and domain options."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A saved ticket",
          "points": [
            "A cookie is a small value the server asks a browser to save and send back. Think of a cloakroom ticket.",
            "Set-Cookie is the response header that saves it; Cookie is the request header returning it. cookie-parser reads values into req.cookies; res.cookie sets them.",
            "HttpOnly blocks browser JavaScript from reading the cookie. Secure limits sending to HTTPS, an encrypted connection; SameSite restricts sending on requests across sites.",
            "Max-Age sets a lifetime; Expires sets an expiry date; Express maxAge uses milliseconds while the header uses seconds. res.clearCookie expires matching cookies."
          ]
        },
        {
          "heading": "Tickets and stored data",
          "points": [
            "A session keeps data on the server; its cookie holds only an identifier. Like a cloakroom ticket, the identifier points to stored belongings.",
            "A token carries claims, meaning statements about a user; a cookie can hold that token instead. The JWT topic covers token details.",
            "express-session manages session identifiers and storage; use a shared production store. Match original path and domain when clearing cookies, without maxAge or expires.",
            "CORS controls browser access across origins, meaning scheme, host, and port combinations. Cookie requests need credentials enabled and a specific allowed origin."
          ]
        }
      ],
      "terms": [
        {
          "term": "cookie",
          "meaning": "A cookie is a small value saved and returned by a browser."
        },
        {
          "term": "session",
          "meaning": "A session keeps server data under an identifier carried by a cookie."
        },
        {
          "term": "token",
          "meaning": "A token carries claims about a user or access."
        },
        {
          "term": "origin",
          "meaning": "An origin is a combination of scheme, host, and port."
        }
      ],
      "examples": [
        {
          "title": "Return a saved cookie on a second request",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport cookieParser from 'cookie-parser';\nconst app = express();\napp.use(cookieParser());\napp.get('/save', (req, res) => {\n  res.cookie('theme', 'dark', { httpOnly: true, sameSite: 'lax' });\n  res.send('saved');\n});\napp.get('/read', (req, res) => res.send(req.headers.cookie + ' | ' + req.cookies.theme));\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst first = await fetch(base + '/save');\nconst header = first.headers.get('set-cookie');\nconsole.log(header);\nawait first.text();\nconst second = await fetch(base + '/read', { headers: { Cookie: header.split(';')[0] } });\nconsole.log(second.status, await second.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express to create cookie routes.",
            "Step 2: Import the cookie reader.",
            "Step 3: Create the server configuration.",
            "Step 4: Register cookie parsing before routes need req.cookies.",
            "Step 5: Create the route that sets the cookie.",
            "Step 6: Set a demonstration cookie with HttpOnly and SameSite; enable Secure for production HTTPS.",
            "Step 7: Send a small confirmation body.",
            "Step 8: Return both the incoming Cookie header and its parsed value.",
            "Step 9: Listen on a free port.",
            "Step 10: Build a local address from that port.",
            "Step 11: Make the first request to receive Set-Cookie.",
            "Step 12: Read the cookie-setting response header.",
            "Step 13: Print that exact header.",
            "Step 14: Consume the first response body before making the next request.",
            "Step 15: Send only the name-value pair manually because Node fetch does not keep browser cookies.",
            "Step 16: Print the second status and echoed cookie details.",
            "Step 17: Stop the server so the example ends.",
            "Step 18: Output: theme=dark; Path=/; HttpOnly; SameSite=Lax, then 200 theme=dark | dark."
          ],
          "output": "theme=dark; Path=/; HttpOnly; SameSite=Lax\n200 theme=dark | dark"
        }
      ],
      "keyPoints": [
        "Set-Cookie saves a value; Cookie returns it.",
        "HttpOnly, Secure, and SameSite protect different boundaries.",
        "Sessions keep data on the server and send only an identifier.",
        "Node fetch needs explicit cookie forwarding in this example."
      ],
      "commonMistakes": [
        "Treating HttpOnly as protection from every unwanted request leaves gaps.",
        "Using a wildcard allowed origin with credentialed browser requests fails CORS checks.",
        "Keeping production sessions only in the default memory store loses reliability across restarts and server copies."
      ],
      "links": [
        {
          "title": "cookie-parser middleware",
          "url": "https://expressjs.com/en/resources/middleware/cookie-parser/",
          "kind": "article",
          "language": "English",
          "why": "Shows how incoming cookie headers become readable values."
        }
      ]
    },
    {
      "topicId": "ne-shutdown-deploy",
      "summary": "Deployment makes a server available to users. Health checks and graceful shutdown help a host start, replace, and stop it safely.",
      "explanation": [
        {
          "heading": "Open the doors carefully",
          "points": [
            "Deployment means running your server for users. Like a shop, it needs an opening address, a readiness sign, and a closing routine.",
            "A health check is a small request from a host or monitor. GET /health can return status 200 with {\"ok\":true} when ready.",
            "An environment variable is a setting outside code. Read process.env.PORT for the host’s port; set NODE_ENV=production for production behavior.",
            "A proxy forwards requests before they reach Express. Configure trust proxy only for trusted forwarding paths so client addresses and secure-connection details work."
          ]
        },
        {
          "heading": "Close after serving customers",
          "points": [
            "Signals are stop notifications; listen for SIGTERM and SIGINT. Graceful shutdown means calling server.close, finishing open requests, and closing database connections before exiting.",
            "Like serving customers already inside, server.close stops new connections while active requests finish. The example waits for one started request before closing.",
            "Use a last-resort timer for stuck work. process.exit(0) means success; nonzero means failure, but forcing exit early can lose pending writes.",
            "npm ci --omit=dev installs locked production dependencies; process managers restart servers, while containers package programs and dependencies. Both need health checks and shutdown handling."
          ]
        }
      ],
      "terms": [
        {
          "term": "health check",
          "meaning": "A health check is a small request used to assess server readiness or health."
        },
        {
          "term": "environment variable",
          "meaning": "An environment variable supplies a setting from outside the code."
        },
        {
          "term": "proxy",
          "meaning": "A proxy forwards requests on behalf of a client."
        },
        {
          "term": "graceful shutdown",
          "meaning": "Graceful shutdown stops new work and finishes existing work before exiting."
        }
      ],
      "examples": [
        {
          "title": "Finish an open request before closing",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\nlet release, markStarted;\nconst started = new Promise(resolve => { markStarted = resolve; });\nconst allowed = new Promise(resolve => { release = resolve; });\napp.get('/health', async (req, res) => {\n  console.log('request started'); markStarted();\n  await allowed;\n  res.json({ ok: true }); console.log('reply sent');\n});\nconst server = app.listen(0);\nconst pending = fetch('http://127.0.0.1:' + server.address().port + '/health');\nawait started;\nconsole.log('closing');\nconst closed = new Promise(resolve => server.close(resolve));\nrelease();\nconst response = await pending;\nconsole.log(response.status, await response.text());\nawait closed;\nconsole.log('server closed');",
          "walkthrough": [
            "Step 1: Import Express to model a local health request.",
            "Step 2: Create the server configuration.",
            "Step 3: Keep functions that will release two waiting promises.",
            "Step 4: Create a signal that resolves when the route starts.",
            "Step 5: Create a gate that holds the response until shutdown starts.",
            "Step 6: Add a health route with a deliberately paused response.",
            "Step 7: Print that the request started and notify the main code.",
            "Step 8: Wait at the gate to model unfinished work.",
            "Step 9: Send a small health reply and print that it was sent.",
            "Step 10: Start listening on a free port.",
            "Step 11: Start a local request without waiting for its response yet.",
            "Step 12: Wait until that request is inside the route.",
            "Step 13: Print that shutdown is starting.",
            "Step 14: Stop new connections and keep a promise for the close callback.",
            "Step 15: Release the unfinished request so it can finish during shutdown.",
            "Step 16: Wait for the original response.",
            "Step 17: Print its status and JSON text.",
            "Step 18: Wait until the server’s close callback has run.",
            "Step 19: Print closure only after both the reply and shutdown have completed.",
            "Step 20: Output: request started, closing, reply sent, 200 {\"ok\":true}, and server closed, on separate lines."
          ],
          "output": "request started\nclosing\nreply sent\n200 {\"ok\":true}\nserver closed"
        }
      ],
      "keyPoints": [
        "Expose a small health route for hosts and monitors.",
        "Read the host’s port from process.env.PORT.",
        "Handle stop signals and allow active requests to finish.",
        "Configure trust proxy to match trusted infrastructure."
      ],
      "commonMistakes": [
        "Calling process.exit immediately after server.close can cut off active requests.",
        "Trusting every proxy without understanding the forwarding path can accept spoofed client details.",
        "Reporting ready before required dependencies work can send users to an unready server."
      ],
      "links": [
        {
          "title": "Health Checks and Graceful Shutdown",
          "url": "https://expressjs.com/en/advanced/healthcheck-graceful-shutdown/",
          "kind": "article",
          "language": "English",
          "why": "Connects health checks and stop signals to running servers."
        }
      ]
    },
    {
      "topicId": "ne-testing-api",
      "summary": "API tests send requests and check the replies automatically. Jest runs the checks, and Supertest sends requests to your Express code.",
      "syntax": [
        {
          "title": "Group and await a request test",
          "language": "javascript",
          "code": "describe(\"GET /items\", () => {\n  beforeEach(() => {\n    app = createApp();\n  });\n  it(\"returns items\", async () => {\n    const response = await request(app).get(\"/items\").expect(200);\n    expect(response.body).toEqual([]);\n  });\n});",
          "parts": [
            {
              "part": "describe",
              "meaning": "Groups related tests under one name."
            },
            {
              "part": "beforeEach",
              "meaning": "Runs setup before every test in this group."
            },
            {
              "part": "it",
              "meaning": "Defines one named test."
            },
            {
              "part": "request(app).get(\"/items\").expect(200)",
              "meaning": "Sends a GET request and requires a successful status."
            },
            {
              "part": "expect(response.body).toEqual([])",
              "meaning": "Checks that the parsed reply body is an empty array."
            }
          ]
        },
        {
          "title": "Export without starting a listener",
          "language": "javascript",
          "code": "const app = express();\n// Register middleware and routes here.\nmodule.exports = app;",
          "parts": [
            {
              "part": "module.exports = app",
              "meaning": "Lets a CommonJS test import the Express instance without starting a permanent listener."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Check replies automatically",
          "points": [
            "An assertion is a check that an actual value matches an expected value. Think of a checklist used before opening a small shop.",
            "An API test follows that checklist by sending a request and checking its reply. It catches behavior changes when you edit a route.",
            "Jest is a tool that finds tests, runs assertions, and reports failures. Supertest is a library for sending test requests to HTTP handlers.",
            "Use both to check routes with their middleware. A function check alone cannot prove that routes send correct replies."
          ]
        },
        {
          "heading": "Build without a permanent listener",
          "points": [
            "Export your Express instance without calling listen in that module. Keep the normal listener in a separate entry file used to start serving.",
            "Tests import that exported instance and pass it to request(app). No manual listen call or chosen port is needed in the tests.",
            "Supertest internally opens a temporary local port when necessary and closes its listener afterward. It does not send requests to a deployed service.",
            "These examples include route setup. In larger projects, import your exported server setup instead."
          ]
        },
        {
          "heading": "Read the test structure",
          "points": [
            "describe groups related checks under a name, while it defines one test. Use names that state the request and the expected behavior.",
            "expect starts a Jest assertion; a matcher is the method choosing the comparison. toEqual compares object contents, and toBe compares exact values.",
            "A hook runs setup code at a chosen point. beforeEach gives every test a fresh starting state.",
            "Await every Supertest request or return its promise to Jest. Otherwise, the test can finish before the reply and its checks arrive."
          ]
        },
        {
          "heading": "Check success and failure",
          "points": [
            "request(app).get(\"/path\").expect(200) checks the status. Supertest also accepts header checks, such as expect(\"Content-Type\", /json/), before returning the reply.",
            "Check response.body for parsed JSON content. Check meaningful values, since an existing body can still contain incorrect content.",
            "Test rejected input too: send a missing required value and expect 400. Request an unknown path and expect 404 as a separate check.",
            "Test data means the values prepared for a check. Choose small fixed values so failures explain the behavior rather than changing inputs."
          ]
        },
        {
          "heading": "Keep checks independent",
          "points": [
            "Isolation means one test cannot change another test’s result. Create fresh server state or reset stored values before each test starts.",
            "Mocking replaces a dependency with controlled behavior. Pass a plain function returning fixed rows instead of calling a real database during a route test.",
            "Save the CommonJS examples with a .test.cjs ending and run npx jest --runInBand. This runs the checks together in one process.",
            "Read failed test names and expected versus received values first. The Tests summary counts passing checks, like completed items on the shop checklist."
          ]
        }
      ],
      "terms": [
        {
          "term": "assertion",
          "meaning": "An assertion checks an actual value against an expected value."
        },
        {
          "term": "matcher",
          "meaning": "A matcher chooses how an assertion compares values."
        },
        {
          "term": "hook",
          "meaning": "A hook runs setup or cleanup at a chosen point around tests."
        },
        {
          "term": "test data",
          "meaning": "Test data consists of fixed values prepared for a check."
        },
        {
          "term": "isolation",
          "meaning": "Isolation keeps one test from affecting another test result."
        },
        {
          "term": "mocking",
          "meaning": "Mocking replaces a dependency with controlled behavior during a test."
        }
      ],
      "examples": [
        {
          "title": "Check a status, header, and JSON body",
          "language": "javascript",
          "environment": "node",
          "code": "const express = require(\"express\");\nconst request = require(\"supertest\");\nconst app = express();\napp.get(\"/items\", (req, res) => res.json([{ id: 1 }]));\ndescribe(\"GET /items\", () => {\n  it(\"returns JSON items\", async () => {\n    const response = await request(app).get(\"/items\").expect(200).expect(\"Content-Type\", /json/);\n    expect(response.body).toEqual([{ id: 1 }]);\n  });\n});",
          "walkthrough": [
            "Step 1: Load Express using CommonJS so Jest needs no module setup.",
            "Step 2: Load the helper that manages local test requests.",
            "Step 3: Create a test server without calling listen.",
            "Step 4: Provide a fixed JSON reply for the test.",
            "Step 5: Group checks for the items route.",
            "Step 6: Define one test that waits for a request.",
            "Step 7: Require the status and JSON content type before continuing.",
            "Step 8: Compare the complete parsed body with the expected array.",
            "Step 9: Jest reports \"Tests:       1 passed, 1 total\"."
          ],
          "output": "Tests:       1 passed, 1 total"
        },
        {
          "title": "Isolate state and check invalid requests",
          "language": "javascript",
          "environment": "node",
          "code": "const express = require(\"express\");\nconst request = require(\"supertest\");\nlet app;\nbeforeEach(() => {\n  app = express();\n  app.use(express.json());\n  const items = [];\n  app.get(\"/items\", (req, res) => res.json(items));\n  app.post(\"/items\", (req, res) => {\n    if (typeof req.body?.name !== \"string\" || !req.body.name.trim()) return res.status(400).json({ error: \"Name required\" });\n    items.push({ name: req.body.name });\n    res.status(201).json(items[items.length - 1]);\n  });\n});\ndescribe(\"item requests\", () => {\n  it(\"creates an item\", async () => {\n    await request(app).post(\"/items\").send({ name: \"Read\" }).expect(201).expect({ name: \"Read\" });\n  });\n  it(\"starts empty\", async () => {\n    await request(app).get(\"/items\").expect(200).expect([]);\n  });\n  it(\"rejects missing names\", async () => {\n    await request(app).post(\"/items\").send({}).expect(400).expect({ error: \"Name required\" });\n  });\n  it(\"returns 404 for unknown paths\", async () => { await request(app).get(\"/missing\").expect(404); });\n});",
          "walkthrough": [
            "Step 1: Load Express for a fresh server before each test.",
            "Step 2: Load the local request helper.",
            "Step 3: Keep the current test server in a shared binding.",
            "Step 4: Prepare independent server state before every test.",
            "Step 5: Create a fresh server instance.",
            "Step 6: Enable JSON input so validation can inspect the submitted value.",
            "Step 7: Give this test its own initially empty collection.",
            "Step 8: Expose the current collection for the isolation check.",
            "Step 9: Define the creation route whose success and failure will be checked.",
            "Step 10: Reject missing, wrong-type, or blank names with a predictable JSON error.",
            "Step 11: Store valid input in this test’s collection.",
            "Step 12: Reply with the newly created item and creation status.",
            "Step 13: Group the success, validation, isolation, and missing-route checks.",
            "Step 14: Define the successful creation check.",
            "Step 15: Submit valid data and check both status and complete JSON content.",
            "Step 16: Define a separate check of the fresh initial state.",
            "Step 17: Verify that another test’s created item does not remain.",
            "Step 18: Define the input-validation failure check.",
            "Step 19: Check the rejected input status and its precise error body.",
            "Step 20: Check an unknown route without depending on the default error page text.",
            "Step 21: Jest reports \"Tests:       4 passed, 4 total\"."
          ],
          "output": "Tests:       4 passed, 4 total"
        }
      ],
      "keyPoints": [
        "Export server setup without starting its permanent listener.",
        "Supertest manages a temporary listener for request(app).",
        "Await or return every asynchronous request check.",
        "Check statuses, meaningful body values, and important headers.",
        "Cover rejected input and unknown routes as well as success.",
        "Reset state before each test so checks stay independent."
      ],
      "commonMistakes": [
        "Importing a module that starts a permanent listener can keep Jest running after tests finish.",
        "Forgetting await can let a test finish before its request assertion runs.",
        "Reusing changed collections across tests makes results depend on execution order.",
        "Checking only status 200 can miss an incorrect JSON body."
      ],
      "links": [
        {
          "title": "Supertest (README)",
          "url": "https://github.com/forwardemail/supertest",
          "kind": "article",
          "language": "English",
          "why": "Shows how to send test requests to an Express app with request(app) and expect()."
        }
      ]
    },
    {
      "topicId": "ne-uploads",
      "summary": "File uploads send files and text fields together. Multer reads that request format and gives your route the received fields and file details.",
      "syntax": [
        {
          "title": "Limit and accept a single upload",
          "language": "javascript",
          "code": "import multer from 'multer';\nconst upload = multer({\n  storage: multer.memoryStorage(),\n  limits: { fileSize: 1024 },\n  fileFilter: (req, file, done) => done(null, file.mimetype === 'text/plain')\n});\napp.post('/upload', upload.single('file'), (req, res) => {\n  res.json({ size: req.file?.size ?? 0, label: req.body.label });\n});",
          "parts": [
            {
              "part": "multer.memoryStorage()",
              "meaning": "Keeps received file bytes in memory, so size limits matter."
            },
            {
              "part": "fileSize: 1024",
              "meaning": "Limits each uploaded file to 1024 bytes."
            },
            {
              "part": "fileFilter",
              "meaning": "Selects files using reported metadata, which does not prove the actual content type."
            },
            {
              "part": "upload.single('file')",
              "meaning": "Accepts one file under the field name file."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Open a parcel with parts",
          "points": [
            "A file upload sends file bytes to a server. Think of a parcel containing a document and a separate label card.",
            "multipart/form-data is a request format with separate parts for files and text fields. express.json reads JSON bodies and does not unpack these parcels.",
            "The multer package supplies middleware that reads these parts. multer() defaults to memory storage; disk storage writes files to a chosen folder instead.",
            "upload.single('file') puts one file in req.file. upload.array('files') puts several files in req.files; text fields appear in req.body."
          ]
        },
        {
          "heading": "Limit and inspect what arrives",
          "points": [
            "limits.fileSize caps each file’s bytes. A file filter is a function deciding whether to accept a file from its reported details.",
            "Never trust a supplied filename or content type, the claimed format of bytes. Inspect actual content and generate safe stored names before using uploads.",
            "The example unpacks the parcel using memory storage and a small size limit. FormData builds its parts; Blob holds the file bytes.",
            "Store real uploads outside the code folder or in a bucket, a remote file store. Add upload handling only to routes expecting files."
          ]
        }
      ],
      "terms": [
        {
          "term": "multipart/form-data",
          "meaning": "multipart/form-data separates a request body into file and text parts."
        },
        {
          "term": "file filter",
          "meaning": "A file filter decides whether an upload should be accepted."
        },
        {
          "term": "FormData",
          "meaning": "FormData builds a request body containing named form fields and files."
        },
        {
          "term": "Blob",
          "meaning": "A Blob holds file-like bytes for sending or reading."
        }
      ],
      "examples": [
        {
          "title": "Upload a tiny document and its label",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport multer from 'multer';\nconst app = express();\nconst upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 1024 },\n  fileFilter: (req, file, done) => done(null, file.mimetype === 'text/plain') });\napp.post('/upload', upload.single('file'), (req, res) => {\n  res.json({ name: req.file.originalname, size: req.file.size, label: req.body.label });\n});\nconst server = app.listen(0);\nconst form = new FormData();\nform.append('label', 'draft');\nform.append('file', new Blob(['hello'], { type: 'text/plain' }), 'note.txt');\nconst response = await fetch('http://127.0.0.1:' + server.address().port + '/upload', {\n  method: 'POST', body: form\n});\nconsole.log(response.status, await response.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express to serve the upload route.",
            "Step 2: Import Multer to read multipart data.",
            "Step 3: Create the server configuration.",
            "Step 4: Keep file bytes in memory and cap each file at 1024 bytes.",
            "Step 5: Accept the reported text/plain type for this demonstration; actual content still needs inspection.",
            "Step 6: Read one file named file before the route handles the request.",
            "Step 7: Send the supplied name, received byte count, and accompanying text field.",
            "Step 8: Start listening on a free port.",
            "Step 9: Create a multipart form body.",
            "Step 10: Add the parcel’s text label.",
            "Step 11: Add five text bytes as a named file part.",
            "Step 12: Start a local request to the upload route.",
            "Step 13: Send a POST with the form; fetch supplies its multipart header.",
            "Step 14: Print the response status and file details.",
            "Step 15: Stop the server so the example ends.",
            "Step 16: Output: 200 {\"name\":\"note.txt\",\"size\":5,\"label\":\"draft\"}."
          ],
          "output": "200 {\"name\":\"note.txt\",\"size\":5,\"label\":\"draft\"}"
        }
      ],
      "keyPoints": [
        "express.json does not parse multipart uploads.",
        "single uses req.file; array uses req.files; text fields use req.body.",
        "Limit upload size and check actual content.",
        "Store uploads away from source code and use safe generated names."
      ],
      "commonMistakes": [
        "Setting the multipart header manually without its boundary can break parsing.",
        "Trusting a filename or claimed content type can admit harmful files.",
        "Allowing unlimited memory uploads can exhaust server memory.",
        "Installing upload middleware globally exposes routes that should not accept files."
      ],
      "links": [
        {
          "title": "multer middleware",
          "url": "https://expressjs.com/en/resources/middleware/multer/",
          "kind": "article",
          "language": "English",
          "why": "Shows single files, text fields, storage choices, and limits."
        }
      ]
    },
    {
      "topicId": "ne-typescript",
      "summary": "TypeScript adds descriptions of allowed values to JavaScript. These descriptions help catch coding mistakes, but incoming request data still needs validation.",
      "syntax": [
        {
          "title": "Commands as strings: native running and a production build",
          "language": "javascript",
          "code": "const earlyNode22 = \"node --experimental-strip-types server.ts\";\nconst node22From18 = \"node server.ts\";\nconst productionBuild = \"tsc --outDir dist\";\nconst productionStart = \"node dist/server.js\";",
          "parts": [
            {
              "part": "--experimental-strip-types",
              "meaning": "Enable native stripping in Node 22.6.0 through 22.17.x."
            },
            {
              "part": "node22From18",
              "meaning": "Within Node 22, stripping is enabled by default starting at 22.18.0."
            },
            {
              "part": "tsc",
              "meaning": "The TypeScript compiler checks types and builds JavaScript according to the project configuration."
            },
            {
              "part": "--outDir dist",
              "meaning": "Write compiled output beneath dist; the resulting file layout depends on the project."
            },
            {
              "part": "\"node dist/server.js\"",
              "meaning": "Start this build’s JavaScript entry file after configuring its output path and module format."
            }
          ]
        },
        {
          "title": "TypeScript handler forms stored as a string",
          "language": "javascript",
          "code": "const handlerTypes = [\n  \"import type { Request, Response, NextFunction, RequestHandler } from 'express';\",\n  \"type Params = { id: string }; type Reply = { ok: boolean };\",\n  \"type Body = { name: string }; type Query = { preview?: string };\",\n  \"const handler = (req: Request<Params, Reply, Body, Query>, res: Response<Reply>, next: NextFunction) => { res.json({ ok: true }); };\",\n  \"const sameHandler: RequestHandler<Params, Reply, Body, Query> = handler;\"\n].join(\"\\n\");",
          "parts": [
            {
              "part": "import type",
              "meaning": "Import descriptions that should disappear when types are removed."
            },
            {
              "part": "Request<Params, Reply, Body, Query>",
              "meaning": "The first four type slots describe route parameters, response body, request body, and query values."
            },
            {
              "part": "Response<Reply>",
              "meaning": "Describe the body sent by the response."
            },
            {
              "part": "NextFunction",
              "meaning": "Describe the middleware continuation function."
            },
            {
              "part": "RequestHandler<Params, Reply, Body, Query>",
              "meaning": "Describe the complete handler with the same four type slots."
            }
          ]
        },
        {
          "title": "Validation and a separate declaration file, stored as strings",
          "language": "javascript",
          "code": "const validation = \"import { z } from 'zod'; const BodySchema = z.object({ name: z.string() }); type Body = z.infer<typeof BodySchema>;\";\nconst validatedRead = \"const body = BodySchema.parse(req.body);\";\nconst declarationFile = \"export {}; declare global { namespace Express { interface Request { user?: { id: string } } } }\";",
          "parts": [
            {
              "part": "BodySchema.parse(req.body)",
              "meaning": "Check incoming values while the program runs; use the returned validated body."
            },
            {
              "part": "z.infer<typeof BodySchema>",
              "meaning": "Derive a TypeScript type from the validation rules."
            },
            {
              "part": "declarationFile",
              "meaning": "Place this TypeScript declaration in a .d.ts file included by your type checker."
            },
            {
              "part": "interface Request",
              "meaning": "Extend the existing request description through declaration merging."
            },
            {
              "part": "user?",
              "meaning": "Describe an optional field; middleware still needs to set and verify the actual value."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Labels that disappear",
          "points": [
            "Types describe allowed values, like labels on storage boxes. Type stripping removes erasable syntax, meaning descriptions that leave ordinary JavaScript behind.",
            "Node 22.6.0 introduced --experimental-strip-types; Node 22.18.0 enabled stripping by default. It performs no type checking and ignores tsconfig.json, the compiler settings file.",
            "Stripping rejects enum declarations and namespaces containing running code; type-only namespaces can work. tsx and ts-node offer other ways to run TypeScript.",
            "For production, tsc, the compiler, can build JavaScript into dist. Install @types/node and @types/express for descriptions of their functions and objects."
          ]
        },
        {
          "heading": "Describe requests and check values",
          "points": [
            "Request, Response, and NextFunction describe handler arguments; RequestHandler describes the whole function. Generics are type slots; Request’s first slots cover parameters, response, body, query.",
            "Typing req.body does not check incoming data during execution. Validate with Zod, then infer, or derive, its type from the validation schema.",
            "Declaration merging combines interface descriptions. Extend Request with req.user in a .d.ts declaration file; authentication middleware must still supply the real value.",
            "JSDoc puts type labels inside JavaScript comments. The example labels a request using @param and names its parameter shape using @typedef, like box labels."
          ]
        }
      ],
      "terms": [
        {
          "term": "type stripping",
          "meaning": "Type stripping removes supported type descriptions before JavaScript runs."
        },
        {
          "term": "generics",
          "meaning": "Generics are slots where you supply types for a shared description."
        },
        {
          "term": "declaration merging",
          "meaning": "Declaration merging combines compatible descriptions under the same name."
        },
        {
          "term": "JSDoc",
          "meaning": "JSDoc comments can describe JavaScript values and parameters for editor type checking."
        }
      ],
      "examples": [
        {
          "title": "Describe a fixed request with JSDoc",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports reading fixed params; does not create a real request or validate values.\n/** @typedef {{ id: string }} Params */\n/** @param {import(\"express\").Request<Params>} req */\nfunction readId(req) {\n  return req.params.id;\n}\nconst request = /** @type {import(\"express\").Request<Params>} */ ({ params: { id: \"item-7\" } });\nconsole.log(readId(request));",
          "walkthrough": [
            "Step 1: The comment explains that this is a small request-shaped stand-in.",
            "Step 2: Name the parameter shape Params and describe its id as text.",
            "Step 3: Describe req with the Express Request type; this comment loads no package at runtime.",
            "Step 4: Define the function whose argument the comment describes.",
            "Step 5: Read the already supplied route identifier without claiming to validate it.",
            "Step 6: Create a fixed partial stand-in and assert its request type only for this demonstration.",
            "Step 7: Call the function and print the identifier.",
            "Step 8: Output: item-7 is printed on one line."
          ],
          "output": "item-7\n"
        }
      ],
      "keyPoints": [
        "Check your Node patch version before choosing native TypeScript flags.",
        "Native stripping removes supported syntax without checking types.",
        "Use a separate type-checking step in your workflow.",
        "Request types do not replace runtime validation.",
        "Declaration merging describes fields that middleware must actually provide."
      ],
      "commonMistakes": [
        "Assuming every Node 22 release runs TypeScript without a flag ignores the patch-version requirement.",
        "Using enum with stripping alone requires a transformation that stripping does not provide.",
        "Asserting a request type makes no promise that real incoming data matches it."
      ],
      "links": [
        {
          "title": "Running TypeScript Natively",
          "url": "https://nodejs.org/learn/typescript/run-natively",
          "kind": "article",
          "language": "English",
          "why": "Explains native running and its limits before adding more tools."
        }
      ]
    },
    {
      "topicId": "ne-uploads-deep",
      "summary": "A safe upload flow checks file contents and size before making a file available. Choose storage and upload permissions that protect server memory and keep files manageable.",
      "syntax": [
        {
          "title": "Memory storage with upload limits",
          "language": "javascript",
          "code": "import multer from 'multer';\nconst upload = multer({\n  storage: multer.memoryStorage(),\n  limits: { fileSize: 1024, files: 1, fields: 2 }\n});",
          "parts": [
            {
              "part": "multer.memoryStorage()",
              "meaning": "Keeps the complete uploaded file in server memory."
            },
            {
              "part": "fileSize: 1024",
              "meaning": "Allows at most 1024 bytes per file."
            },
            {
              "part": "files: 1",
              "meaning": "Allows at most one file in the request."
            },
            {
              "part": "fields: 2",
              "meaning": "Allows at most two text fields in the request."
            }
          ]
        },
        {
          "title": "Disk storage with a generated name",
          "language": "javascript",
          "code": "import multer from 'multer';\nimport { randomUUID } from 'node:crypto';\nimport { tmpdir } from 'node:os';\nconst storage = multer.diskStorage({\n  destination: tmpdir(),\n  filename: (req, file, done) => done(null, randomUUID())\n});",
          "parts": [
            {
              "part": "destination: tmpdir()",
              "meaning": "Chooses the operating system's temporary folder for uploaded files."
            },
            {
              "part": "filename",
              "meaning": "Chooses the stored name independently of the name supplied by the uploader."
            },
            {
              "part": "randomUUID()",
              "meaning": "Generates a random identifier suitable for a stored filename."
            },
            {
              "part": "done(null, randomUUID())",
              "meaning": "Reports success and supplies the generated filename to the storage engine."
            }
          ]
        },
        {
          "title": "Response headers for a checked PNG file",
          "language": "javascript",
          "code": "const contentType = 'Content-Type: image/png';\nconst preventGuessing = 'X-Content-Type-Options: nosniff';",
          "parts": [
            {
              "part": "Content-Type: image/png",
              "meaning": "Tells the browser that the checked response contains a PNG image."
            },
            {
              "part": "X-Content-Type-Options: nosniff",
              "meaning": "Tells the browser to respect the declared type instead of guessing another type."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Treat every upload as an unchecked parcel",
          "points": [
            "Think of an upload as a parcel arriving at a warehouse. Read its contents and check its weight before putting it on display.",
            "The earlier light topic on multer covers basic upload handling; return there for a recap. Here, focus on storage choices and checks after receiving bytes.",
            "A Buffer holds raw bytes in memory, rather than ordinary text. With multer.memoryStorage(), the complete uploaded file becomes req.file.buffer after handling finishes.",
            "Memory storage is convenient for small files, but large uploads consume server memory. Several simultaneous uploads can exhaust memory even when each file seems manageable."
          ]
        },
        {
          "heading": "Choose where the bytes live",
          "points": [
            "With multer.diskStorage(), destination chooses the folder and filename chooses the stored name. Generate a random stored name instead of using the uploader's original filename.",
            "Many hosts erase local disk contents during a redeploy, when updated code replaces the running service. Durable cloud storage is safer for files needing persistence.",
            "An object key is the name identifying a file inside cloud storage. Save that key in the database, rather than saving a temporary download URL.",
            "To upload from memory, pass Readable.from([req.file.buffer]) to the storage client's supported stream upload method. This still retains the original Buffer; it cannot undo earlier memory use."
          ]
        },
        {
          "heading": "Check contents instead of labels",
          "points": [
            "Magic bytes are identifying patterns near a file's beginning. Like opening the parcel, checking these patterns gives stronger evidence than trusting its outside label.",
            "The client supplies req.file.mimetype, and fileFilter commonly checks that supplied value. Both this value and a filename extension can lie about the actual contents.",
            "JPEG starts FF D8 FF; PNG starts 89 50 4E 47 0D 0A 1A 0A. GIF begins GIF87a or GIF89a; WebP has RIFF at position 0 and WEBP at position 8.",
            "The first example checks those patterns using fixed Buffers, including an unknown input. A matching prefix does not prove the complete file is valid or safe."
          ]
        },
        {
          "heading": "Reject uploads that exceed your budget",
          "points": [
            "Set limits.fileSize for bytes per file, limits.files for file count, and limits.fields for text field count. Choose limits that fit your route's actual needs.",
            "MulterError identifies an upload handling error through its code property. Map LIMIT_FILE_SIZE to a 413 response, meaning the request content is too large.",
            "Map LIMIT_UNEXPECTED_FILE to a 400 response for an unexpected file field or excess files for that field. Give a clear message without revealing server paths.",
            "The second example models a size check before streaming accepted bytes into a pretend store. Real upload handling must enforce limits while receiving the request."
          ]
        },
        {
          "heading": "Choose a server upload or a direct upload",
          "points": [
            "Sending bytes through your server lets it check the file before storage. Direct browser uploads reduce server traffic, but require checks before files become available.",
            "A presigned URL contains a signature proving permission and an expiry limiting its lifetime. The server grants permission for a chosen object key and operation.",
            "Bind the expected content type and enforce a size limit using supported storage rules. A signed upload URL alone does not universally enforce a maximum size.",
            "For size ranges, choose a signed upload policy that supports them; otherwise check and delete oversized results. After upload, verify ownership, bytes, and size before saving the key."
          ]
        },
        {
          "heading": "Verify permission and finish the file lifecycle",
          "points": [
            "HMAC creates a signature from a message and a shared secret, allowing detection of changed messages. The third example fixes a bug that trusts unsigned permissions.",
            "Use the storage provider's signing library in production, and keep upload permission brief. Treat a presigned URL as private because anyone holding it may exercise its permission.",
            "Serve checked files from storage or a CDN, a network that delivers stored content near readers. Set the checked Content-Type and X-Content-Type-Options: nosniff when serving.",
            "Scan uploads for malware, meaning harmful software, before publishing them. When deleting a database record, also delete its stored file, and retry failed cleanup work."
          ]
        }
      ],
      "terms": [
        {
          "term": "Buffer",
          "meaning": "A Buffer holds raw bytes in Node memory."
        },
        {
          "term": "object key",
          "meaning": "An object key identifies a stored file inside cloud storage."
        },
        {
          "term": "magic bytes",
          "meaning": "Magic bytes are recognizable patterns near the beginning of a file that suggest its format."
        },
        {
          "term": "presigned URL",
          "meaning": "A presigned URL grants a chosen storage operation using a signature and an expiry."
        },
        {
          "term": "HMAC",
          "meaning": "HMAC signs a message with a shared secret so a verifier can detect changes."
        },
        {
          "term": "CDN",
          "meaning": "A CDN is a network that delivers stored content from locations near readers."
        }
      ],
      "examples": [
        {
          "title": "Recognize image prefixes",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports image prefixes only; does not validate complete images or scan malware.\nfunction detect(bytes) {\n  const hex = bytes.toString('hex');\n  if (hex.startsWith('ffd8ff')) return 'image/jpeg';\n  if (hex.startsWith('89504e470d0a1a0a')) return 'image/png';\n  if (/^GIF8[79]a/.test(bytes.toString('ascii', 0, 6))) return 'image/gif';\n  if (bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';\n  return 'unknown';\n}\nconst samples = ['ffd8ff', '89504e470d0a1a0a', '474946383761', '474946383961', '524946460000000057454250', '6869'];\nfor (const sample of samples) console.log(detect(Buffer.from(sample, 'hex')));",
          "walkthrough": [
            "Step 1: Read the comment explaining that identifying a prefix cannot prove image safety.",
            "Step 2: Define detect to inspect the supplied bytes without reading a file.",
            "Step 3: Convert bytes to hexadecimal text, which writes each byte using two characters.",
            "Step 4: Recognize the JPEG prefix and return its content type.",
            "Step 5: Recognize the complete PNG signature and return its content type.",
            "Step 6: Read the first six bytes as text and accept either GIF87a or GIF89a.",
            "Step 7: Require RIFF at the beginning and WEBP at byte position eight to identify WebP.",
            "Step 8: Return unknown when no supported prefix matches.",
            "Step 9: Prepare fixed prefixes for JPEG, PNG, both GIF versions, WebP, and an unknown input.",
            "Step 10: Turn each hexadecimal sample into a Buffer and print its detected type in order.",
            "Step 11: The output is image/jpeg, image/png, image/gif, image/gif, image/webp, and unknown on separate lines."
          ],
          "output": "image/jpeg\nimage/png\nimage/gif\nimage/gif\nimage/webp\nunknown"
        },
        {
          "title": "Reject excess bytes before a pretend storage upload",
          "language": "javascript",
          "environment": "node",
          "code": "import { Readable, Writable } from 'node:stream';\nimport { pipeline } from 'node:stream/promises';\n// Models size decisions and an in-memory store; not multipart parsing or a cloud client.\nfunction checkSize(buffer, maximum) {\n  return buffer.length > maximum ? 'LIMIT_FILE_SIZE' : 'accepted';\n}\nconst maximum = 4;\nconst uploads = [Buffer.from('fake'), Buffer.from('extra')];\nfor (const buffer of uploads) {\n  const result = checkSize(buffer, maximum);\n  if (result === 'LIMIT_FILE_SIZE') {\n    console.log('413 LIMIT_FILE_SIZE');\n    continue;\n  }\n  let storedBytes = 0;\n  const destination = new Writable({\n    write(chunk, encoding, done) {\n      storedBytes += chunk.length;\n      done();\n    }\n  });\n  await pipeline(Readable.from([buffer]), destination);\n  console.log(`stored ${storedBytes} bytes`);\n}",
          "walkthrough": [
            "Step 1: Import a readable source and writable destination for moving bytes in memory.",
            "Step 2: Import pipeline so completion and stream errors can be awaited.",
            "Step 3: Read the comment describing the size model and its omitted upload infrastructure.",
            "Step 4: Define a helper that receives a Buffer and an allowed maximum.",
            "Step 5: Reject sizes above the maximum while allowing a file exactly at the limit.",
            "Step 6: Set a tiny fixed four-byte maximum so the boundary is easy to see.",
            "Step 7: Prepare a four-byte accepted upload and a five-byte rejected upload.",
            "Step 8: Process each upload in order to keep the printed result predictable.",
            "Step 9: Check the current upload before attempting to store its bytes.",
            "Step 10: Enter the rejection branch when the helper reports excess bytes.",
            "Step 11: Print the intended HTTP status and upload error code.",
            "Step 12: Skip storage for the rejected upload.",
            "Step 13: Start a counter for bytes accepted by the pretend store.",
            "Step 14: Create a writable destination that keeps only a byte count.",
            "Step 15: Define how the destination handles each incoming chunk.",
            "Step 16: Add the chunk's byte length to the stored total.",
            "Step 17: Tell the stream that this chunk finished successfully.",
            "Step 18: Stream the existing Buffer into the destination and wait until storage finishes.",
            "Step 19: Print the accepted byte count after successful completion.",
            "Step 20: The output is stored 4 bytes followed by 413 LIMIT_FILE_SIZE on the next line."
          ],
          "output": "stored 4 bytes\n413 LIMIT_FILE_SIZE"
        },
        {
          "title": "Fix an upload permission that trusts changed fields",
          "language": "javascript",
          "environment": "node",
          "code": "import { createHmac, timingSafeEqual } from 'node:crypto';\nconst secret = 'fake-demo-secret-only';\n// Models the idea only, not any storage provider's signing scheme or a production verifier.\nfunction sign(url) {\n  const fields = ['key', 'type', 'max', 'expires'].map(name => url.searchParams.get(name));\n  return createHmac('sha256', secret).update(JSON.stringify(['PUT', url.origin, url.pathname, ...fields])).digest('hex');\n}\nconst url = new URL('https://uploads.example.invalid/upload?key=demo-a&type=image%2Fpng&max=4&expires=1000');\nurl.searchParams.set('signature', sign(url));\nconst changed = new URL(url);\nchanged.searchParams.set('key', 'demo-b');\nconst buggy = candidate => candidate.searchParams.has('signature');\nfunction verify(candidate, now, size, type) {\n  const params = candidate.searchParams;\n  if (now >= Number(params.get('expires')) || size > Number(params.get('max')) || type !== params.get('type')) return false;\n  const received = Buffer.from(params.get('signature') ?? '', 'hex');\n  const expected = Buffer.from(sign(candidate), 'hex');\n  return received.length === expected.length && timingSafeEqual(received, expected);\n}\nconsole.log(`bug accepts changed key: ${buggy(changed)}`);\nconsole.log(`valid: ${verify(url, 900, 4, 'image/png')}`);\nconsole.log(`changed: ${verify(changed, 900, 4, 'image/png')}`);\nconsole.log(`expired: ${verify(url, 1000, 4, 'image/png')}`);\nconsole.log(`oversized: ${verify(url, 900, 5, 'image/png')}`);\nconsole.log(`wrong type: ${verify(url, 900, 4, 'image/jpeg')}`);",
          "walkthrough": [
            "Step 1: Import HMAC creation and a comparison function designed to avoid revealing matching byte positions through comparison timing.",
            "Step 2: Set a visibly fake secret for this isolated demonstration.",
            "Step 3: Read the warning that this helper does not implement a storage provider's signing scheme.",
            "Step 4: Define a function that signs the upload permission fields.",
            "Step 5: Collect the object key, content type, maximum size, and expiry in a fixed order.",
            "Step 6: Sign the method, destination, path, and fields using HMAC with SHA-256, returning hexadecimal text.",
            "Step 7: Build a fixed URL as data only, using a reserved invalid domain and fixed expiry.",
            "Step 8: Attach the signature for the original upload permission.",
            "Step 9: Copy the signed URL so the original remains available for comparison.",
            "Step 10: Change the object key without updating the signature, modeling an altered permission.",
            "Step 11: Define the bug: treating a signature's presence as proof of permission.",
            "Step 12: Define the replacement verifier with explicit time, byte count, and content type inputs.",
            "Step 13: Read the candidate's permission fields.",
            "Step 14: Reject expired permission, an excessive byte count, or a content type different from the signed value.",
            "Step 15: Decode the received signature into bytes, using an empty value when it is missing.",
            "Step 16: Recompute the expected signature from the candidate's current fields.",
            "Step 17: Require equal byte lengths before comparing the signatures safely.",
            "Step 18: Show that the buggy check accepts the changed key.",
            "Step 19: Show that the fixed verifier accepts the original permission at the size boundary.",
            "Step 20: Show that the fixed verifier refuses the changed key.",
            "Step 21: Show that permission is refused exactly at its fixed expiry.",
            "Step 22: Show that a five-byte upload exceeds the signed four-byte maximum.",
            "Step 23: Show that a JPEG declaration does not match the signed PNG content type.",
            "Step 24: The output reports true for the bug and valid permission, then false for changed, expired, oversized, and wrong type."
          ],
          "output": "bug accepts changed key: true\nvalid: true\nchanged: false\nexpired: false\noversized: false\nwrong type: false"
        }
      ],
      "keyPoints": [
        "Memory storage retains the whole Buffer; streaming that Buffer later does not remove its original memory cost.",
        "Generate stored names, keep durable files in durable storage, and save object keys in database records.",
        "Check content signatures and complete file validity; client types and extensions are only untrusted labels.",
        "Enforce file size and count limits, and turn known upload errors into clear 400 or 413 responses.",
        "Direct uploads need scoped, expiring permission, storage-supported size enforcement, and checks before publication.",
        "Serve checked content with correct headers, scan before publication, and delete stored files when deleting their records."
      ],
      "commonMistakes": [
        "Trusting req.file.mimetype, fileFilter checks of client labels, or a filename extension as proof of file contents.",
        "Using the original filename as the stored name or treating temporary server disk as durable storage.",
        "Assuming a presigned URL automatically enforces a size range or that a nonempty signature proves permission.",
        "Publishing direct uploads before checking the stored result or forgetting cleanup when a database record is deleted."
      ],
      "links": [
        {
          "title": "Multer middleware — Express documentation",
          "url": "https://expressjs.com/en/resources/middleware/multer/",
          "kind": "article",
          "language": "English",
          "why": "Small examples explain memory storage, disk storage, upload limits, and error handling."
        }
      ]
    },
    {
      "topicId": "ne-test-runner",
      "summary": "The built-in test runner organizes checks without another test package. Watch mode restarts work after edits, and --env-file loads configuration before startup.",
      "syntax": [
        {
          "title": "Built-in testing imports and a small test",
          "language": "javascript",
          "code": "import { test, describe, it, before, after, mock } from \"node:test\";\nimport assert from \"node:assert/strict\";\ntest(\"fixed sum\", () => {\n  assert.equal(2 + 3, 5);\n});",
          "parts": [
            {
              "part": "test",
              "meaning": "Register a named check with the built-in runner."
            },
            {
              "part": "describe",
              "meaning": "Group related checks."
            },
            {
              "part": "it",
              "meaning": "Name a check inside a group."
            },
            {
              "part": "before",
              "meaning": "Register setup work before the related tests."
            },
            {
              "part": "after",
              "meaning": "Register cleanup work after the related tests."
            },
            {
              "part": "assert.equal(2 + 3, 5)",
              "meaning": "Fail if the actual sum differs from the expected value, using strict equality."
            }
          ]
        },
        {
          "title": "Test, watch, and environment commands as strings",
          "language": "javascript",
          "code": "const tests = \"node --test\";\nconst restartServer = \"node --watch server.mjs\";\nconst rerunTests = \"node --test --watch\";\nconst configuredStart = \"node --env-file=.env server.mjs\";",
          "parts": [
            {
              "part": "\"node --test\"",
              "meaning": "Find and run matching test files."
            },
            {
              "part": "--watch",
              "meaning": "Restart after watched files change; combined with --test, rerun affected tests."
            },
            {
              "part": "--env-file=.env",
              "meaning": "Read named configuration values before startup; an existing environment value takes precedence."
            },
            {
              "part": "server.mjs",
              "meaning": "This is a placeholder for your program’s entry file."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Checks with clear expectations",
          "points": [
            "A test runner organizes checks, like a checklist before handing over a repaired bike. node:test supplies test; describe groups checks, and it names checks.",
            "before and after register setup and cleanup work. node:assert/strict supplies assertions, checks that throw an error when an expected result does not match.",
            "Run node --test to find matching test files. Built-in mock.fn creates a replacement function that records calls so checks can inspect them.",
            "The example checks a fixed result and call count, like ticking the bike checklist. It uses real assertion helpers without registering tests."
          ]
        },
        {
          "heading": "Repeat checks and load settings",
          "points": [
            "node --watch restarts a program after watched files change; combine --test and --watch to rerun tests. Watch mode is useful while editing.",
            "An environment variable is a named startup setting. Introduced in Node 20.6.0, --env-file=.env loads such settings without another package.",
            "Unlike dotenv’s default lookup, --env-file requires a filename and errors if it is missing. Existing environment values win; automatic variable expansion is absent.",
            "Choose Jest when its integrations or established team setup matter; see the separate Jest skill. Keep test inputs fixed so expected results stay clear."
          ]
        }
      ],
      "terms": [
        {
          "term": "test runner",
          "meaning": "A test runner organizes checks and reports their results."
        },
        {
          "term": "assertion",
          "meaning": "An assertion checks an expected condition and throws an error when it fails."
        },
        {
          "term": "mock",
          "meaning": "A mock replaces behavior or records calls so tests can inspect what happened."
        },
        {
          "term": "environment variable",
          "meaning": "An environment variable is a named setting available to a running program."
        }
      ],
      "examples": [
        {
          "title": "Check a mock result and its call count",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from \"node:assert/strict\";\nimport { mock } from \"node:test\";\nconst add = mock.fn((left, right) => left + right);\nassert.equal(add(2, 3), 5);\nassert.equal(add.mock.callCount(), 1);\nconsole.log(\"result and call count passed\");",
          "walkthrough": [
            "Step 1: Import strict assertion helpers to check expected values.",
            "Step 2: Import the built-in mock helper without registering tests.",
            "Step 3: Wrap addition with a mock that records each call.",
            "Step 4: Call addition with fixed numbers and assert its result.",
            "Step 5: Assert that the replacement function was called exactly once.",
            "Step 6: Print success only after both real assertions pass.",
            "Step 7: Output: result and call count passed is printed on one line."
          ],
          "output": "result and call count passed\n"
        }
      ],
      "keyPoints": [
        "node:test organizes tests and node:assert/strict checks results.",
        "Use before and after for setup and cleanup.",
        "mock.fn records calls to a replacement function.",
        "Watch mode repeats work after edits.",
        "--env-file loads explicit configuration; existing environment values take precedence."
      ],
      "commonMistakes": [
        "Printing a success message without assertions does not verify behavior.",
        "Forgetting to await asynchronous work can let a test finish before its checks.",
        "Expecting --env-file to automatically find an unnamed file confuses it with dotenv’s default lookup."
      ],
      "links": [
        {
          "title": "Test runner",
          "url": "https://nodejs.org/download/release/v22.17.0/docs/api/test.html",
          "kind": "article",
          "language": "English",
          "why": "Starts with a small built-in test and explains grouping and mocks."
        }
      ]
    }
  ];
