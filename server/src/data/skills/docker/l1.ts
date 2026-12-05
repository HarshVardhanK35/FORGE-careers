// Docker, level 1 (basics): 3 sets of 21 questions.
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const DOCKER_LEVEL_1: QuestionBank = {
  skillId: "docker",
  level: 1,
  questions: [
    {
      "id": "dk-containers-l1-s1-q01",
      "topicId": "dk-containers",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nconst command = `docker ps -a`;\nconst records = [\n  { name: 'bakery-oven', image: 'crumbs:2', state: 'running' },\n  { name: 'bakery-counter', image: 'crumbs:2', state: 'exited' },\n  { name: 'bakery-orders', image: 'crumbs:2', state: 'running' },\n  { name: 'bakery-clock', image: 'timer:4', state: 'running' }\n];\n// Exact image references and recorded states; no ancestor matching or daemon calls.\nfunction countRunning(rows, image) {\n  return rows.filter(row => row.image === image && row.state === 'running').length;\n}\nconsole.log(countRunning(records, records[0].image));",
      "partA": {
        "ask": "A bakery saved the records for `docker ps -a`. What does this print? Give one integer.",
        "accepted": [
          "2"
        ]
      },
      "partB": {
        "ask": "Which statement describes a container compared with an image?",
        "options": [
          "A container is a source archive that Docker compiles into an image.",
          "A container is a virtual machine that boots a separate guest kernel.",
          "A container is an isolated process instance created from an image.",
          "A container is a registry entry that groups several published tags."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `countRunning` chooses the bakery records and produces the printed count.",
        "keyPoints": [
          "The target image is `crumbs:2`.",
          "A match needs the target image and the `running` state.",
          "`bakery-counter` and `bakery-clock` are excluded.",
          "The filtered array has length 2."
        ],
        "modelAnswer": "`countRunning` receives the saved records and the image `crumbs:2`. It keeps `bakery-oven` and `bakery-orders` because their image matches and their state is `running`. It excludes `bakery-counter` because it has exited and `bakery-clock` because it uses another image. The remaining array has length 2, so the program prints 2."
      }
    },
    {
      "id": "dk-images-l1-s1-q02",
      "topicId": "dk-images",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nconst reference = `ghcr.io/ana/shop:1.2`;\n// Explicit registry/namespace/name:tag form; no digests, defaults, or nested namespaces.\nfunction splitReference(text) {\n  const [registry, namespace, repository] = text.split('/');\n  const [name, tag] = repository.split(':');\n  return [registry, namespace, name, tag];\n}\nconsole.log(splitReference(reference).join('\\n'));",
      "partA": {
        "ask": "For Ana’s shop image, what does this print? Give registry, namespace, name, and tag on four separate lines.",
        "accepted": [
          "ghcr.io\nana\nshop\n1.2"
        ]
      },
      "partB": {
        "ask": "What is an image tag used for?",
        "options": [
          "It labels a particular image version or variant within the registry repository.",
          "It stores a running container’s current process identifier in a registry.",
          "It assigns a private network address to a service inside a Compose app.",
          "It records a host directory that gets mounted into a container at start."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-run-l1-s1-q03",
      "topicId": "dk-run",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nconst command = `docker run --name ticket-desk -d -p 8123:3000 stubbox:5`;\n// These separate flags before the image; no quoting, combined flags, or run arguments.\nfunction readRun(text) {\n  const words = text.split(' ').slice(2);\n  const result = { detached: false };\n  for (let i = 0; i < words.length; i++) {\n    if (words[i] === '--name') result.name = words[++i];\n    else if (words[i] === '-d') result.detached = true;\n    else if (words[i] === '-p') result.port = words[++i];\n    else result.image = words[i];\n  }\n  return result;\n}\nconst result = readRun(command);\nconsole.log([result.name, result.detached, result.port, result.image].join('\\n'));",
      "partA": {
        "ask": "What does this print for the ticket desk? Give the name, detached boolean, port mapping, and image on four separate lines.",
        "accepted": [
          "ticket-desk\ntrue\n8123:3000\nstubbox:5"
        ]
      },
      "partB": {
        "ask": "What does `docker run` do when the requested image is available locally?",
        "options": [
          "It builds a new image by reading instructions from the working directory.",
          "It resumes an existing stopped container selected by the supplied image.",
          "It publishes the selected image to the registry configured for the host.",
          "It creates a new container from that image and starts its main process."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-dockerfile-l1-s1-q04",
      "topicId": "dk-dockerfile",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nconst dockerfile = `FROM node:22-bookworm-slim\nWORKDIR /library\nCOPY catalog.cjs .\nRUN node --check catalog.cjs\nCMD [\"node\",\"catalog.cjs\"]`;\n// FROM/WORKDIR/COPY/RUN plus exec CMD; no ENTRYPOINT, inheritance, or execution.\nfunction commands(text) {\n  const lines = text.split('\\n');\n  const build = lines.filter(line => !line.startsWith('CMD '));\n  const start = lines.filter(line => line.startsWith('CMD ')).at(-1).slice(4);\n  return ['build: ' + build.map(line => line.split(' ')[0]).join(','),\n    'start: ' + JSON.parse(start).join(' ')];\n}\nconsole.log(commands(dockerfile).join('\\n'));",
      "partA": {
        "ask": "For the library, what does this print? Give both labeled lines. The build list includes setup and build commands; the start line shows the command stored by `CMD`.",
        "accepted": [
          "build: FROM,WORKDIR,COPY,RUN\nstart: node catalog.cjs"
        ]
      },
      "partB": {
        "ask": "What is the role of a Dockerfile?",
        "options": [
          "It lists live container processes with their current resource usage.",
          "It describes instructions Docker can use to build application images.",
          "It defines host firewall rules for published application network ports.",
          "It stores registry login sessions for developers sharing an account."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-node-image-l1-s1-q05",
      "topicId": "dk-node-image",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nconst dockerfile = `FROM node:22-alpine\nWORKDIR /orchard\nCOPY package.json package-lock.json ./\nRUN npm ci\nCOPY harvest.mjs ./\nRUN node --check harvest.mjs\nCMD [\"node\",\"harvest.mjs\"]`;\nconst changed = 'harvest.mjs';\n// Exact COPY sources and unchanged earlier inputs; no directories, globs, or cache mounts.\nfunction rebuild(text, file) {\n  const lines = text.split('\\n');\n  const first = lines.findIndex(line => line.startsWith('COPY ') && line.split(' ').slice(1, -1).includes(file));\n  return first < 0 ? [] : lines.slice(first);\n}\nconsole.log(rebuild(dockerfile, changed).join('\\n'));",
      "partA": {
        "ask": "Only the orchard file `harvest.mjs` changes after a cached build. What does this print? Include metadata instructions reevaluated after the cache miss; `CMD` is not executed during build.",
        "accepted": [
          "COPY harvest.mjs ./\nRUN node --check harvest.mjs\nCMD [\"node\",\"harvest.mjs\"]"
        ]
      },
      "partB": {
        "ask": "Why choose a Node base image for an application?",
        "options": [
          "It supplies a Node runtime and starting filesystem for the image.",
          "It packages the developer’s host kernel with the application files.",
          "It publishes the application’s listening port on the Docker host.",
          "It copies the working directory into the image before the build."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-cache-l1-s1-q06",
      "topicId": "dk-cache",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nconst dockerfile = `FROM node:22-slim\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN node --check loom.cjs`;\nconst files = ['package.json', 'package-lock.json', 'loom.cjs'];\nconst changed = 'package-lock.json';\n// Flat file list, package*.json and COPY .; unchanged base, no ignores or cache mounts.\nfunction rebuiltLayers(text, names, file) {\n  let invalid = false;\n  return text.split('\\n').filter(line => {\n    const [op, source] = line.split(' ');\n    const copied = op === 'COPY' ? names.filter(name => source === '.' ||\n      (source === 'package*.json' && /^package.*\\.json$/.test(name))) : [];\n    invalid ||= copied.includes(file);\n    return invalid && ['RUN', 'COPY', 'ADD'].includes(op);\n  });\n}\nconsole.log(rebuiltLayers(dockerfile, files, changed).join('\\n'));",
      "partA": {
        "ask": "A weaving studio changes only the contents of `package-lock.json`. What does this print? Give rebuilt filesystem-layer instructions in order.",
        "accepted": [
          "COPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN node --check loom.cjs"
        ]
      },
      "partB": {
        "ask": "What is Docker’s build cache for?",
        "options": [
          "It saves application responses so containers can serve later web requests.",
          "It retains runtime database records when a container has been removed.",
          "It reuses previous build results to reduce repeated work in later builds.",
          "It keeps registry passwords available to programs running in the image."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why changing `package-lock.json` causes the printed layers to be rebuilt.",
        "keyPoints": [
          "`package*.json` includes `package-lock.json`.",
          "The first `COPY` has a changed input.",
          "`npm ci` follows the invalidated `COPY`.",
          "The later `COPY` and `RUN` also rebuild."
        ],
        "modelAnswer": "The helper matches `package-lock.json` against the files selected by `COPY package*.json ./`. Because that input changed, it marks the first copy as invalid. The following `RUN npm ci` must run again even though its instruction text is unchanged. The later `COPY . .` and final `RUN` also rebuild because they follow the cache miss."
      }
    },
    {
      "id": "dk-cmd-entrypoint-l1-s1-q07",
      "topicId": "dk-cmd-entrypoint",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nconst dockerfile = `FROM node:22.17.0\nENTRYPOINT [\"node\",\"planetarium.cjs\"]\nCMD [\"evening\"]`;\nconst runArgs = ['matinee', '--quiet'];\n// Exec-form arrays in one stage; no --entrypoint override or inherited defaults.\nfunction finalCommand(text, args) {\n  let entry = [], cmd = [];\n  for (const line of text.split('\\n')) {\n    if (line.startsWith('ENTRYPOINT ')) entry = JSON.parse(line.slice(11));\n    if (line.startsWith('CMD ')) cmd = JSON.parse(line.slice(4));\n  }\n  return [...entry, ...(args.length ? args : cmd)].join(' ');\n}\nconsole.log(finalCommand(dockerfile, runArgs));",
      "partA": {
        "ask": "The planetarium supplies `runArgs` after its image in `docker run`. What does this print? Give one command line.",
        "accepted": [
          "node planetarium.cjs matinee --quiet"
        ]
      },
      "partB": {
        "ask": "Why use the JSON exec form for a container’s main executable?",
        "options": [
          "It places the executable in a separate virtual machine for isolation.",
          "It starts the executable directly so it can receive container signals itself.",
          "It installs the executable from the host before the container starts.",
          "It expands the shell wildcard patterns before it invokes the executable."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-multistage-l1-s1-q08",
      "topicId": "dk-multistage",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nconst dockerfile = `FROM node:22.17.0-alpine AS mosaic-build\nWORKDIR /mosaic\nCOPY tiles.mjs .\nRUN node --check tiles.mjs\nFROM alpine:3.22 AS mosaic-delivery\nCOPY --from=mosaic-build /mosaic/tiles.mjs /tiles.mjs`;\n// Explicitly named FROM stages with literal image references; no ARG or --platform.\nfunction stages(text) {\n  return text.split('\\n').filter(line => line.startsWith('FROM '))\n    .map(line => { const [, base, , name] = line.split(' '); return { base, name }; });\n}\nconst result = stages(dockerfile);\nconsole.log(result.map(stage => stage.name).join(','));\nconsole.log(result.at(-1).base);",
      "partA": {
        "ask": "For a mosaic delivery image, what does this print? Give comma-separated stage names, then the final stage’s base image on a second line.",
        "accepted": [
          "mosaic-build,mosaic-delivery\nalpine:3.22"
        ]
      },
      "partB": {
        "ask": "Why use a multi-stage build?",
        "options": [
          "It lets two running containers use a shared writable root file tree.",
          "It gives the final container a second kernel to run build tools.",
          "It adds a list of services to a registry image tag for startup.",
          "It keeps build tools in one stage and selected artifacts in another stage."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-ports-l1-s1-q09",
      "topicId": "dk-ports",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nconst command = `docker run -p 127.0.0.1:8462:8080 -p 8463:9090 aquarium:6`;\n// Explicit TCP mappings, local Docker host and HTTP apps; no IPv6 or dynamic ports.\nfunction browserAddresses(text) {\n  const mappings = [...text.matchAll(/-p ([^ ]+)/g)].map(match => match[1]);\n  return mappings.map(mapping => {\n    const parts = mapping.split(':');\n    const host = parts.length === 3 ? parts[0] : 'localhost';\n    return 'http://' + host + ':' + parts.at(-2);\n  });\n}\nconsole.log(browserAddresses(command).join('\\n'));",
      "partA": {
        "ask": "Both aquarium services speak HTTP and Docker runs on the browser’s host. What does this print? Give both browser URLs in mapping order.",
        "accepted": [
          "http://127.0.0.1:8462\nhttp://localhost:8463"
        ]
      },
      "partB": {
        "ask": "What does `EXPOSE` record in an image?",
        "options": [
          "It assigns a host port that forwards traffic to the application’s port.",
          "It grants the application access to the host network interface list.",
          "It documents container ports where the application is meant to listen.",
          "It creates a public DNS record for the container’s application port."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-env-l1-s1-q10",
      "topicId": "dk-env",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nconst dockerfile = `FROM node:22-bookworm\nARG ROAST_BUILD=trial\nENV ROAST_MODE=light\nENV ROAST_REGION=east`;\nconst command = `docker run -e ROAST_MODE=dark -e ROAST_BATCH=42 beanroaster:3`;\n// Literal single-key ENV and explicit -e KEY=value; no expansion or inherited env.\nfunction finalEnvironment(text, run) {\n  const env = {};\n  const assign = pair => { const i = pair.indexOf('='); env[pair.slice(0, i)] = pair.slice(i + 1); };\n  for (const line of text.split('\\n')) if (line.startsWith('ENV ')) assign(line.slice(4));\n  for (const match of run.matchAll(/-e ([^ ]+)/g)) assign(match[1]);\n  return Object.keys(env).sort().map(key => key + '=' + env[key]);\n}\nconsole.log(finalEnvironment(dockerfile, command).join('\\n'));",
      "partA": {
        "ask": "For a coffee roaster, what does this print? Give the modeled application environment as sorted `KEY=value` lines; base-image variables are outside this model.",
        "accepted": [
          "ROAST_BATCH=42\nROAST_MODE=dark\nROAST_REGION=east"
        ]
      },
      "partB": {
        "ask": "How does a Node application read environment variable values?",
        "options": [
          "It reads string values through properties of the `process.env` object.",
          "It reads JSON values through properties of the `console.env` object.",
          "It reads typed values through properties of the `module.environment` map.",
          "It reads byte values through properties of the `Buffer.environment` map."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `finalEnvironment` combines the roaster defaults and run options.",
        "keyPoints": [
          "`ENV` defines `ROAST_MODE` and `ROAST_REGION`.",
          "`ROAST_BUILD` is an `ARG`, so it is absent.",
          "`-e` replaces `ROAST_MODE` and adds `ROAST_BATCH`.",
          "The helper sorts keys before printing."
        ],
        "modelAnswer": "The helper reads the `ENV` lines to create defaults for `ROAST_MODE` and `ROAST_REGION`. It leaves out `ROAST_BUILD` because an `ARG` is a build-time input rather than a runtime environment default. The run options change `ROAST_MODE` to dark and add `ROAST_BATCH` with value 42. Finally, it sorts the keys and prints the three resulting assignments."
      }
    },
    {
      "id": "dk-volumes-l1-s1-q11",
      "topicId": "dk-volumes",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nconst command = `docker run -v gallery-data:/frames -v /srv/gallery:/photos -v ./sketches:/drafts -v /scratch atelier:8`;\n// Linux -v forms with optional source; no Windows drives, options, or path colons.\nfunction mountKinds(text) {\n  return [...text.matchAll(/-v ([^ ]+)/g)].map(([, value]) => {\n    const parts = value.split(':');\n    if (parts.length === 1) return 'anonymous volume';\n    const source = parts[0];\n    return source.startsWith('/') || source.startsWith('./') ? 'bind mount' : 'named volume';\n  });\n}\nconsole.log(mountKinds(command).join('\\n'));",
      "partA": {
        "ask": "What does this print for the artist’s mounts? Give one mount kind per line in command order.",
        "accepted": [
          "named volume\nbind mount\nbind mount\nanonymous volume"
        ]
      },
      "partB": {
        "ask": "What is a Docker volume intended to provide?",
        "options": [
          "It provides a host process namespace for debugging a running application.",
          "It provides managed data storage with a lifetime separate from a container.",
          "It provides a registry repository for saving a container’s image versions.",
          "It provides a private network route between a browser and an application."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-compose-l1-s1-q12",
      "topicId": "dk-compose",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nimport { parse } from 'yaml';\nconst compose = `services:\n  cinema-booking:\n    build: ./booking\n  cinema-cache:\n    image: redis:7-alpine\n  cinema-poster:\n    build: ./poster\n    image: cinema-art:2`;\n// Declared build/image keys in one YAML file; no merges, profiles, or pull policies.\nfunction serviceSources(text) {\n  return Object.entries(parse(text).services).map(([name, config]) =>\n    name + ': ' + ['build', 'image'].filter(key => key in config).join('+'));\n}\nconsole.log(serviceSources(compose).join('\\n'));",
      "partA": {
        "ask": "What does this print for the cinema? Give one labeled service line in declaration order. The helper reports configured keys, not which operation Compose will choose.",
        "accepted": [
          "cinema-booking: build\ncinema-cache: image\ncinema-poster: build+image"
        ]
      },
      "partB": {
        "ask": "What does a Compose service definition describe?",
        "options": [
          "It describes a host account that owns the Docker daemon’s registry tokens.",
          "It describes an image layer that stores application dependencies on disk.",
          "It describes a network packet format used between container interfaces.",
          "It describes the app containers and their runtime configuration details."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-networks-l1-s1-q13",
      "topicId": "dk-networks",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nimport { parse } from 'yaml';\nconst compose = `services:\n  observatory-api:\n    image: star-api:2\n    depends_on: [observatory-db]\n  observatory-db:\n    image: postgres:17`;\n// One dependency on the shared default network; no custom aliases or network_mode.\nfunction databaseHost(text, api) {\n  const services = parse(text).services;\n  const dependency = services[api].depends_on[0];\n  if (!(dependency in services)) throw new Error('Unknown service');\n  return dependency;\n}\nconsole.log(databaseHost(compose, 'observatory-api'));",
      "partA": {
        "ask": "The observatory API connects to its listed database dependency on Compose’s default network. What hostname does this print?",
        "accepted": [
          "observatory-db"
        ]
      },
      "partB": {
        "ask": "What does the short form of `depends_on` control?",
        "options": [
          "It sets service startup order without checking whether a database is ready.",
          "It controls database readiness by waiting for a successful database login.",
          "It controls network aliases by copying names from the dependency service.",
          "It controls application retries by rerunning failed database query statements."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-health-l1-s1-q14",
      "topicId": "dk-health",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nconst dockerfile = `FROM alpine:3.21\nHEALTHCHECK --retries=3 CMD /clinic-probe`;\nconst results = [0, 1, 1, 0, 1, 1, 1];\n// Completed checks with codes 0/1 and no start period; no timeouts or probe execution.\nfunction health(text, checks) {\n  const retries = Number(text.match(/--retries=(\\d+)/)[1]);\n  let failures = 0, status = 'starting';\n  for (const code of checks) {\n    failures = code === 0 ? 0 : failures + 1;\n    if (code === 0) status = 'healthy';\n    else if (failures >= retries) status = 'unhealthy';\n  }\n  return status;\n}\nconsole.log(health(dockerfile, results));",
      "partA": {
        "ask": "The clinic probe’s completed exit codes are in `results`. What final health status does this print?",
        "accepted": [
          "unhealthy"
        ]
      },
      "partB": {
        "ask": "What does an unhealthy Docker health status mean?",
        "options": [
          "The container’s image tag has failed a registry signature verification step.",
          "The container’s main process has completed its work and stopped running.",
          "The configured probe reports trouble while the main process can still run.",
          "The configured restart policy has replaced the container with a new one."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-registry-l1-s1-q15",
      "topicId": "dk-registry",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nconst reference = `registry.example.com/ferry/Harbor-ui:2.4`;\n// Explicit registry/owner/name:tag; checks lowercase name only, not full validity.\nfunction inspectReference(text) {\n  const [registry, owner, repository] = text.split('/');\n  const [name, tag] = repository.split(':');\n  return [registry, owner, name, tag, 'lowercase=' + (name === name.toLowerCase())];\n}\nconsole.log(inspectReference(reference).join('\\n'));",
      "partA": {
        "ask": "A ferry team is checking a proposed reference before using it. What does this print? Give registry, owner, name, tag, and the labeled lowercase check on five lines.",
        "accepted": [
          "registry.example.com\nferry\nHarbor-ui\n2.4\nlowercase=false"
        ]
      },
      "partB": {
        "ask": "What is a container registry used for?",
        "options": [
          "It schedules application containers onto hosts with available CPU capacity.",
          "It assigns container ports to browser sessions using the host’s firewall.",
          "It compiles application source into executable files for a container image.",
          "It stores and shares container images using names in image repositories."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-security-l1-s1-q16",
      "topicId": "dk-security",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nconst dockerfile = `FROM node:latest\nWORKDIR /museum\nENV MUSEUM_TOKEN=demo-placeholder\nCOPY exhibit.cjs .\nCMD [\"node\",\"exhibit.cjs\"]`;\n// Single-stage explicit tags, literal *_TOKEN ENV and explicit USER; no base inspection.\nfunction audit(text) {\n  const lines = text.split('\\n'), findings = [];\n  if (lines.some(line => /^FROM \\S+:latest$/.test(line))) findings.push('latest tag');\n  if (!lines.some(line => line.startsWith('USER '))) findings.push('missing USER');\n  if (lines.some(line => /^ENV \\w+_TOKEN=/.test(line))) findings.push('secret in ENV');\n  return findings;\n}\nconsole.log(audit(dockerfile).join('\\n'));",
      "partA": {
        "ask": "What does this museum Dockerfile audit print? Give findings in their printed order. `demo-placeholder` stands for a secret, and missing `USER` means no explicit instruction was found.",
        "accepted": [
          "latest tag\nmissing USER\nsecret in ENV"
        ]
      },
      "partB": {
        "ask": "Why run an application as a non-root user?",
        "options": [
          "It encrypts application credentials before they enter the image filesystem.",
          "It limits the privileges available to a compromised application process.",
          "It verifies the signatures of base images before their layers are loaded.",
          "It moves application files into a volume outside the container filesystem."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-debug-l1-s1-q17",
      "topicId": "dk-debug",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nconst command = `docker inspect --format '{{.State.ExitCode}}' parcel-worker`;\nconst exitCodes = [0, 1, 127, 137, 143];\n// Conventional Linux exit meanings; 128+signal interpretation, not proof of cause.\nfunction meaning(code) {\n  const meanings = new Map([\n    [0, 'success'], [1, 'general error'], [127, 'command not found'],\n    [137, 'SIGKILL convention'], [143, 'SIGTERM convention']\n  ]);\n  return meanings.get(code);\n}\nconsole.log(exitCodes.map(code => code + ': ' + meaning(code)).join('\\n'));",
      "partA": {
        "ask": "A parcel team collected possible exit codes using the shown inspect command. What does this print? Give five labeled lines; signal meanings are conventional interpretations, not proof of the cause.",
        "accepted": [
          "0: success\n1: general error\n127: command not found\n137: SIGKILL convention\n143: SIGTERM convention"
        ]
      },
      "partB": {
        "ask": "What does `docker logs` normally show for a container?",
        "options": [
          "It shows the main process output captured from standard output and error.",
          "It shows the source files copied into the image during the latest build.",
          "It shows the registry credentials used to download the container image.",
          "It shows the host firewall rules applied to the container’s network ports."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-ci-l1-s1-q18",
      "topicId": "dk-ci",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nimport { parse } from 'yaml';\nconst workflow = `name: kite-release\non: [workflow_dispatch]\njobs:\n  release:\n    runs-on: ubuntu-latest\n    steps:\n      - name: Preview kite\n        uses: docker/build-push-action@v7\n        with: {push: false, tags: 'kiteworks/sail:preview'}\n      - name: Publish kite\n        uses: docker/build-push-action@v7\n        with: {push: true, tags: 'kiteworks/sail:3.1,kiteworks/sail:stable'}`;\n// Literal boolean push and comma-separated tags in one job; no expressions or execution.\nfunction pushSteps(text) {\n  return parse(text).jobs.release.steps.filter(step =>\n    step.uses.startsWith('docker/build-push-action@') && step.with.push === true)\n    .map(step => step.name + ': ' + step.with.tags.split(',').map(tag => tag.trim()).join(' '));\n}\nconsole.log(pushSteps(workflow).join('\\n'));",
      "partA": {
        "ask": "For a kite maker’s workflow, what does this print? Give the push step’s name, a colon, and its tags separated by one space. This reads configuration without running the workflow.",
        "accepted": [
          "Publish kite: kiteworks/sail:3.1 kiteworks/sail:stable"
        ]
      },
      "partB": {
        "ask": "What is the purpose of registry login in an image publishing workflow?",
        "options": [
          "It makes a local build tag match the image’s latest semantic version.",
          "It creates a running deployment from the image after a successful build.",
          "It authenticates the workflow so the registry can authorize image uploads.",
          "It embeds registry credentials in the image for use by the application."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-run-l1-s1-q19",
      "topicId": "dk-run",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nconst command = `docker run --name greeting-booth alpine:3.20 echo hi`;\nconst finished = { mainEnded: true, exitCode: 0 };\n// Completed main command, no --rm, restart policy, or removal; no process execution.\nfunction stateAfter(text, outcome) {\n  const name = text.split(' ')[text.split(' ').indexOf('--name') + 1];\n  return name + ': ' + (outcome.mainEnded ? 'exited' : 'running') + ' (' + outcome.exitCode + ')';\n}\nconsole.log(stateAfter(command, finished));",
      "partA": {
        "ask": "The greeting booth’s `echo hi` command has finished successfully. What does this Node program print? Give its one state line, not the output of the modeled container.",
        "accepted": [
          "greeting-booth: exited (0)"
        ]
      },
      "partB": {
        "ask": "How does `docker start` differ from `docker run`?",
        "options": [
          "It builds an image from a Dockerfile instead of pulling a registry image.",
          "It starts an existing stopped container instead of creating a fresh one.",
          "It opens a shell in a running container instead of launching a command.",
          "It publishes an image under a fresh tag instead of starting a container."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-env-l1-s1-q20",
      "topicId": "dk-env",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nconst dockerfile = `FROM alpine:3.19\nARG VAULT_PIN=demo-pin\nENV VAULT_TOKEN=demo-token\nCOPY .env /vault/.env\nRUN rm /vault/.env`;\n// Literal secret-like ARG/ENV and COPY .env in one stage; no history extraction.\nfunction secretRisks(text) {\n  return text.split('\\n').flatMap(line => {\n    if (/^ARG \\w+=(.+)$/.test(line)) return ['ARG: build metadata/history risk'];\n    if (/^ENV \\w+=(.+)$/.test(line)) return ['ENV: image configuration/history'];\n    if (line.startsWith('COPY .env ')) return ['COPY: secret file in image layer'];\n    return [];\n  });\n}\nconsole.log(secretRisks(dockerfile).join('\\n'));",
      "partA": {
        "ask": "A vault team uses dummy secret values to audit a Dockerfile. What does this print? Give all three risk lines. Distinguish metadata/history risks from file contents stored in layers.",
        "accepted": [
          "ARG: build metadata/history risk\nENV: image configuration/history\nCOPY: secret file in image layer"
        ]
      },
      "partB": {
        "ask": "What is a suitable way to supply a secret needed during an image build?",
        "options": [
          "Put the secret in an `ARG` default so later builds can reuse its value.",
          "Write the secret with `ENV` so the final application can retrieve it.",
          "Copy the secret into a layer and remove it with a later `RUN` command.",
          "Use a BuildKit secret mount for the build step that needs the value."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-compose-l1-s1-q21",
      "topicId": "dk-compose",
      "set": 1,
      "environment": "node",
      "code": "import console from 'node:console';\nimport { parse } from 'yaml';\nconst compose = `services:\n  seed-bank:\n    image: seedstore:4\n    volumes: [seed-ledger:/ledger, './labels:/labels']\n  seed-reader:\n    image: seedviewer:2\n    volumes: [seed-ledger:/read:ro, seed-archive:/archive]\nvolumes:\n  seed-ledger: {}\n  seed-archive: {}`;\n// Named top-level volumes and short Linux service mounts; no external or custom names.\nfunction volumeUsers(text) {\n  const config = parse(text);\n  return Object.keys(config.volumes).map(volume => volume + ': ' +\n    Object.entries(config.services).filter(([, service]) =>\n      (service.volumes ?? []).some(mount => mount.split(':')[0] === volume))\n      .map(([name]) => name).join(','));\n}\nconsole.log(volumeUsers(compose).join('\\n'));",
      "partA": {
        "ask": "What does this print for a seed bank? Give each declared named volume followed by its mounting services, in declaration order; separate service names with commas.",
        "accepted": [
          "seed-ledger: seed-bank,seed-reader\nseed-archive: seed-reader"
        ]
      },
      "partB": {
        "ask": "What happens to named volumes after a standard `docker compose down`?",
        "options": [
          "They remain available unless volume removal is requested with `-v`.",
          "They become image layers attached to the removed service containers.",
          "They move to the host directory that contains the Compose configuration.",
          "They lose stored files but retain their configured volume names."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-containers-l1-s2-q01",
      "topicId": "dk-containers",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nconst command = `docker run --name bakery-oven bakery-service:1`;\nconst machines = { 'bakery-oven': 'container', 'bakery-office': 'virtual machine' };\n// Models native Linux containers and VMs; excludes Desktop host/VM boundaries.\nfunction kernelOwner(name) {\n  return machines[name] === 'container' ? 'shared host kernel' : 'own guest kernel';\n}\nconst container = command.split(\" \")[3];\nfor (const name of [container, \"bakery-office\"]) {\n  console.log(`${name}: ${kernelOwner(name)}`);\n}",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "bakery-oven: shared host kernel\nbakery-office: own guest kernel"
        ]
      },
      "partB": {
        "ask": "What is a container image used for?",
        "options": [
          "It records host CPU usage for a running application.",
          "It stores login credentials for a remote registry.",
          "It packages application files and runtime defaults.",
          "It routes browser requests to a running application."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `command`, `machines`, and `kernelOwner` produce the two lines.",
        "keyPoints": [
          "`command` supplies the name `bakery-oven`.",
          "`machines` identifies a container and a virtual machine.",
          "The container shares the Linux host kernel.",
          "The virtual machine uses a guest kernel."
        ],
        "modelAnswer": "`command` is split to select `bakery-oven`. The loop visits that name and then `bakery-office`. `kernelOwner` looks up their technology types in `machines`. A native Linux container shares its host kernel, while a virtual machine has its own guest kernel."
      }
    },
    {
      "id": "dk-images-l1-s2-q02",
      "topicId": "dk-images",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nconst command = `docker pull node`;\n// Supports bare official repository names, with an optional tag; no hosts or digests.\nfunction fullReference(name) {\n  const [repository, tag = \"latest\"] = name.split(\":\");\n  return `docker.io/library/${repository}:${tag}`;\n}\nconsole.log(fullReference(command.split(\" \")[2]));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "docker.io/library/node:latest"
        ]
      },
      "partB": {
        "ask": "What does an image digest identify?",
        "options": [
          "A content-addressed image or image index.",
          "A running container and its process identifier.",
          "A registry account and its password record.",
          "A host directory and its permission settings."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-run-l1-s2-q03",
      "topicId": "dk-run",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nconst commands = `docker ps\ndocker ps -a`;\nconst containers = [\n  [\"ticket-api\", \"running\"], [\"ticket-import\", \"exited\"],\n  [\"ticket-preview\", \"created\"], [\"ticket-scan\", \"running\"]\n];\n// Models running, exited and created states; output uses input order, not CLI sorting.\nfunction names(command) {\n  return containers.filter(([, state]) => command.endsWith(\" -a\") || state === \"running\")\n    .map(([name]) => name).join(\", \");\n}\nfor (const command of commands.split(\"\\n\")) console.log(names(command));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "ticket-api, ticket-scan\nticket-api, ticket-import, ticket-preview, ticket-scan"
        ]
      },
      "partB": {
        "ask": "What does `docker start ticket-import` do for an existing stopped container?",
        "options": [
          "It creates a fresh container using the same image.",
          "It rebuilds the image using the saved filesystem.",
          "It downloads an image using the container name.",
          "It starts the same container with its saved settings."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-dockerfile-l1-s2-q04",
      "topicId": "dk-dockerfile",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nimport { posix } from 'node:path';\nconst dockerfile = `FROM node:22\nWORKDIR /library\nWORKDIR shelves\nWORKDIR fiction`;\n// Supports literal POSIX WORKDIR paths in one stage; no variable expansion.\nfunction workingDirectory(text) {\n  let cwd = \"/\";\n  for (const line of text.split(\"\\n\")) {\n    if (line.startsWith(\"WORKDIR \")) cwd = posix.resolve(cwd, line.slice(8));\n  }\n  return cwd;\n}\nconsole.log(workingDirectory(dockerfile));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "/library/shelves/fiction"
        ]
      },
      "partB": {
        "ask": "What does `RUN` do while an image is being built?",
        "options": [
          "It declares the command to start a future container.",
          "It executes a command during the image build.",
          "It publishes a container port on the build host.",
          "It assigns a registry tag to the completed image."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-node-image-l1-s2-q05",
      "topicId": "dk-node-image",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nconst dockerfile = `FROM node:22\nWORKDIR /florist\nCOPY . .\nRUN npm ci\nRUN npm run build`;\nconst changedFile = \"bouquet.js\";\n// One stage: COPY . . includes the changed content; no ignore rules or cache mounts.\n// Assumes prior cache hits, a fixed base, and no other build changes.\nfunction rerun(text, changed) {\n  const lines = text.split(\"\\n\");\n  const first = lines.findIndex((line) => line === \"COPY . .\" && changed.length > 0);\n  return first < 0 ? [] : lines.slice(first);\n}\nconsole.log(rerun(dockerfile, changedFile).join(\"\\n\"));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "COPY . .\nRUN npm ci\nRUN npm run build"
        ]
      },
      "partB": {
        "ask": "Why use a Node base image for the florist application?",
        "options": [
          "It stores customer data in a managed cloud database.",
          "It supplies the Node runtime for the application.",
          "It assigns a domain to the deployed service.",
          "It schedules replacement containers across machines."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-cache-l1-s2-q06",
      "topicId": "dk-cache",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nconst dockerfile = `FROM node:22\nWORKDIR /museum\nCOPY . .\nRUN npm ci\nRUN npm run bundle`;\nconst changedFile = \"exhibit.js\";\n// One-stage build, fixed base, existing cache; changed content is included by COPY.\n// No ignored files, instruction changes, or BuildKit cache mounts.\nfunction invalidated(text, changed) {\n  const lines = text.split(\"\\n\");\n  const start = lines.findIndex((line) => line === \"COPY . .\" && changed.length > 0);\n  return start < 0 ? [] : lines.slice(start);\n}\nconsole.log(invalidated(dockerfile, changedFile).join(\"\\n\"));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "COPY . .\nRUN npm ci\nRUN npm run bundle"
        ]
      },
      "partB": {
        "ask": "What is the build context for the museum image?",
        "options": [
          "The running container filesystem used by the application.",
          "The registry account that stores the finished image.",
          "The files made available as input to the builder.",
          "The host network interface used by the build process."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how changing `exhibit.js` affects the output of `invalidated`.",
        "keyPoints": [
          "`exhibit.js` is included by `COPY . .`.",
          "Changed copied content invalidates the cached `COPY` result.",
          "`RUN npm ci` and `RUN npm run bundle` follow that instruction.",
          "The preceding `FROM` and `WORKDIR` results stay cached under the stated assumptions."
        ],
        "modelAnswer": "`invalidated` locates `COPY . .` because it includes the changed `exhibit.js` file. The changed content invalidates that cached copy. The helper returns that instruction and the later instructions, so `npm ci` and the bundle command run again. With the stated assumptions, the earlier instructions can reuse their cache."
      }
    },
    {
      "id": "dk-cmd-entrypoint-l1-s2-q07",
      "topicId": "dk-cmd-entrypoint",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nconst dockerfile = `FROM node:22\nRUN [\"node\", \"--version\"]\nCMD node planetarium.js\nENTRYPOINT [\"node\"]`;\n// Classifies one-line RUN/CMD/ENTRYPOINT strings; no heredocs or continuations.\nfunction form(value) {\n  try {\n    const args = JSON.parse(value);\n    if (Array.isArray(args) && args.every((arg) => typeof arg === \"string\")) return \"exec\";\n  } catch {}\n  return \"shell\";\n}\nfor (const line of dockerfile.split(\"\\n\").slice(1)) {\n  const space = line.indexOf(\" \");\n  console.log(`${line.slice(0, space)}: ${form(line.slice(space + 1))}`);\n}",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "RUN: exec\nCMD: shell\nENTRYPOINT: exec"
        ]
      },
      "partB": {
        "ask": "What role does `CMD` have in an image?",
        "options": [
          "It defines a default startup command or arguments.",
          "It sets a container memory limit for the runtime.",
          "It chooses a parent image for the build stage.",
          "It assigns a hostname to the container network."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-multistage-l1-s2-q08",
      "topicId": "dk-multistage",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nconst dockerfile = `FROM node:22 AS build\nWORKDIR /atlas\nCOPY . .\nRUN npm ci && npm run build\nFROM scratch\nCOPY --from=build /atlas/dist/ /site/`;\nconst buildFiles = [\"/atlas/dist/map.html\", \"/atlas/dist/map.js\", \"/atlas/source/editor.js\", \"/atlas/node_modules/tool/index.js\"];\n// One absolute directory COPY from the named stage into an empty scratch stage.\n// Models files, not directories, symlinks, metadata or wildcard patterns.\nfunction finalFiles(text) {\n  const line = text.split(\"\\n\").find((value) => value.startsWith(\"COPY --from=build \"));\n  const [, , source, destination] = line.split(\" \");\n  return buildFiles.filter((file) => file.startsWith(source))\n    .map((file) => destination + file.slice(source.length));\n}\nconsole.log(finalFiles(dockerfile).join(\"\\n\"));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "/site/map.html\n/site/map.js"
        ]
      },
      "partB": {
        "ask": "What does `AS build` provide in a multi-stage Dockerfile?",
        "options": [
          "A registry tag assigned to the completed image.",
          "A hostname assigned to the build container network.",
          "A directory created for the compiled application files.",
          "A stage name usable by later build instructions."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-ports-l1-s2-q09",
      "topicId": "dk-ports",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nconst command = `docker run -p 8086:3000 cinema-web:1`;\nconst listeners = [\"127.0.0.1\", \"0.0.0.0\"];\n// Standard IPv4 bridge networking, matching app port; no host mode or firewall blocks.\n// Models host access via publication, not container-internal loopback access.\nfunction reachable(command, address) {\n  return command.split(\" \").includes(\"-p\") && address === \"0.0.0.0\";\n}\nfor (const address of listeners) {\n  console.log(`${address}: ${reachable(command, address) ? \"reachable\" : \"unreachable\"}`);\n}",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "127.0.0.1: unreachable\n0.0.0.0: reachable"
        ]
      },
      "partB": {
        "ask": "What does `EXPOSE 3000` describe in a Dockerfile?",
        "options": [
          "A host firewall exception applied during image building.",
          "A public hostname assigned to the container at startup.",
          "An intended listening port recorded in image metadata.",
          "A host port binding created during image building."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-env-l1-s2-q10",
      "topicId": "dk-env",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nconst dockerfile = `FROM node:22\nARG ROAST_BATCH=autumn\nENV CAFE_MODE=serve\nENV CAFE_REGION=west`;\n// One stage with literal single-assignment ENV lines; no expansion or runtime overrides.\n// Returns variables declared here, excluding inherited base-image environment.\nfunction runtimeEnv(text) {\n  const env = {};\n  for (const line of text.split(\"\\n\")) {\n    if (!line.startsWith(\"ENV \")) continue;\n    const [key, value] = line.slice(4).split(\"=\");\n    env[key] = value;\n  }\n  return Object.entries(env).map(([key, value]) => `${key}=${value}`).join(\"\\n\");\n}\nconsole.log(runtimeEnv(dockerfile));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "CAFE_MODE=serve\nCAFE_REGION=west"
        ]
      },
      "partB": {
        "ask": "What does `docker run --env-file cafe.env` use the file for?",
        "options": [
          "Loading filesystem changes into the image build cache.",
          "Selecting build stages to include in the final image.",
          "Choosing registry tags to download before container startup.",
          "Providing environment variables when creating a new container."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `runtimeEnv` handles `ARG` and `ENV` and produces its output.",
        "keyPoints": [
          "`runtimeEnv` scans the Dockerfile lines.",
          "`ARG ROAST_BATCH` does not declare a runtime environment variable.",
          "`ENV` persists the two declared settings in the image.",
          "The helper prints `CAFE_MODE` before `CAFE_REGION` and excludes inherited variables."
        ],
        "modelAnswer": "`runtimeEnv` scans the lines and collects the assignments introduced by `ENV`. `ARG ROAST_BATCH` is a build-time declaration, so it does not enter the runtime map. The two `ENV` assignments persist in the image and appear in insertion order. The helper prints those declared variables without including the base image environment."
      }
    },
    {
      "id": "dk-volumes-l1-s2-q11",
      "topicId": "dk-volumes",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nconst commands = `docker run --name tailor-temp tailor-app:1\ndocker run --name tailor-kept -v tailor-records:/records tailor-app:1`;\n// Both containers write a new order.txt under /records, then are removed.\n// New containers use the same image and, if present, the same undeleted named volume.\n// Image has no initial order.txt or declared VOLUME; no external storage is modeled.\nfunction afterReplacement(command) {\n  const args = command.split(\" \");\n  const name = args[args.indexOf(\"--name\") + 1];\n  const volume = args.includes(\"-v\");\n  return `${name}: ${volume ? \"order.txt survives\" : \"order.txt missing\"}`;\n}\nfor (const command of commands.split(\"\\n\")) console.log(afterReplacement(command));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "tailor-temp: order.txt missing\ntailor-kept: order.txt survives"
        ]
      },
      "partB": {
        "ask": "What is a bind mount?",
        "options": [
          "A registry repository shared between container image names.",
          "A host filesystem path made accessible inside its container.",
          "An image layer copied between separate build stages.",
          "A network address assigned to a container service."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-compose-l1-s2-q12",
      "topicId": "dk-compose",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nimport { parse } from 'yaml';\nconst compose = `services:\n  parcel-ui:\n    image: parcel-ui:1\n    depends_on: [parcel-api]\n  parcel-api:\n    image: parcel-api:1\n    depends_on: [parcel-store]\n  parcel-store:\n    image: redis:7`;\n// Acyclic short-syntax dependencies; reports start order, not application readiness.\nfunction startOrder(services) {\n  const order = [];\n  function visit(name) {\n    if (order.includes(name)) return;\n    for (const dependency of services[name].depends_on ?? []) visit(dependency);\n    order.push(name);\n  }\n  for (const name of Object.keys(services)) visit(name);\n  return order.join(\" -> \");\n}\nconsole.log(startOrder(parse(compose).services));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "parcel-store -> parcel-api -> parcel-ui"
        ]
      },
      "partB": {
        "ask": "What does the `services` section of a Compose file define?",
        "options": [
          "Application components and their container configuration.",
          "Registry users and credentials used to download images.",
          "Host accounts and permissions used to manage processes.",
          "Build layers and checksums used to reuse cached results."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-networks-l1-s2-q13",
      "topicId": "dk-networks",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nimport { parse } from 'yaml';\nconst compose = `services:\n  orchard-shop:\n    image: orchard-shop:1\n    networks: [orchard-front]\n  orchard-api:\n    image: orchard-api:1\n    networks: [orchard-front, orchard-back]\n  orchard-store:\n    image: orchard-store:1\n    networks: [orchard-back]\nnetworks:\n  orchard-front: {}\n  orchard-back: {}`;\n// Direct service-name access on standard Compose bridge networks; no proxies/routing.\n// Assumes running services listen on their network interfaces with no firewall blocks.\nfunction canReach(services, a, b) {\n  return services[a].networks.some((network) => services[b].networks.includes(network));\n}\nconst services = parse(compose).services;\nfor (const [a, b] of [[\"orchard-shop\", \"orchard-api\"], [\"orchard-shop\", \"orchard-store\"]]) {\n  console.log(`${a} -> ${b}: ${canReach(services, a, b) ? \"yes\" : \"no\"}`);\n}",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "orchard-shop -> orchard-api: yes\norchard-shop -> orchard-store: no"
        ]
      },
      "partB": {
        "ask": "What does `localhost` inside a normally networked container refer to?",
        "options": [
          "The container itself within its network namespace.",
          "The Docker host network interface used for publication.",
          "The dependent service listed in the Compose file.",
          "The registry server used to download the container image."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-health-l1-s2-q14",
      "topicId": "dk-health",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nconst command = `docker run --restart=on-failure weather-worker:1`;\nconst policies = [\"no\", command.split(\"--restart=\")[1].split(\" \")[0], \"always\", \"unless-stopped\"];\n// Active policies after normal process exits; no manual stops, daemon restarts or retry caps.\nfunction restarts(policy, code) {\n  return policy === \"always\" || policy === \"unless-stopped\" || (policy === \"on-failure\" && code !== 0);\n}\nfor (const policy of policies) {\n  console.log(`${policy}: ${[0, 1].map((code) => restarts(policy, code) ? \"yes\" : \"no\").join(\" \")}`);\n}",
      "partA": {
        "ask": "What does this print? Give four lines in order. In each line the two yes/no columns refer to exit codes 0 and 1, respectively.",
        "accepted": [
          "no: no no\non-failure: no yes\nalways: yes yes\nunless-stopped: yes yes"
        ]
      },
      "partB": {
        "ask": "What is the purpose of a container health check?",
        "options": [
          "It rebuilds the image using newly updated package dependencies.",
          "It assigns the application to a different network address.",
          "It tests whether the application meets a health condition.",
          "It copies application logs into another storage volume."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-registry-l1-s2-q15",
      "topicId": "dk-registry",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nconst command = `docker tag pottery-api:1 pottery-api:review`;\nconst digests = { \"pottery-api:1\": \"sha256:\" + \"a\".repeat(64) };\n// Models a local tag alias for one fixed image; no push or manifest conversion.\nfunction tagSameImage(command, references) {\n  const [, , source, target] = command.split(\" \");\n  references[target] = references[source];\n  return references[source] === references[target] ? \"equal\" : \"different\";\n}\nconsole.log(tagSameImage(command, digests));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "equal"
        ]
      },
      "partB": {
        "ask": "What does `docker push` do with a tagged image?",
        "options": [
          "It starts the tagged image as a container on the host.",
          "It publishes image content to a registry repository.",
          "It rebuilds the tagged image from the local Dockerfile.",
          "It mounts the tagged image into a named data volume."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-security-l1-s2-q16",
      "topicId": "dk-security",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nconst dockerfiles = [`FROM node:22\nCOPY lantern.cjs /lantern.cjs`, `FROM node:22-alpine\nCOPY lantern.cjs /lantern.cjs`];\nconst baseLayersMB = { \"node:22\": [80, 120, 160], \"node:22-alpine\": [8, 32] };\n// Illustrative uncompressed, nonshared layer sizes, not real image measurements.\n// One COPY adds 4 MB; excludes configuration size, compression and deleted-file effects.\nfunction imageSize(text) {\n  const base = text.split(\"\\n\")[0].slice(5);\n  return baseLayersMB[base].reduce((sum, size) => sum + size, 0) + 4;\n}\nconst [full, alpine] = dockerfiles.map(imageSize);\nconsole.log(`full=${full} MB`);\nconsole.log(`alpine=${alpine} MB`);\nconsole.log(`saved=${full - alpine} MB`);",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "full=364 MB\nalpine=44 MB\nsaved=320 MB"
        ]
      },
      "partB": {
        "ask": "Why run an application as a non-root user in its container?",
        "options": [
          "It prevents image downloads from requiring registry credentials.",
          "It changes image layers into writable host directories.",
          "It replaces application dependencies with their patched versions.",
          "It limits privileges available to the application process."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-debug-l1-s2-q17",
      "topicId": "dk-debug",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nconst commands = `docker inspect --format={{.State.ExitCode}} ferry-loader\ndocker inspect --format={{.State.ExitCode}} ferry-notifier`;\nconst exits = { \"ferry-loader\": 137, \"ferry-notifier\": 143 };\n// Assumes Linux processes terminated by signals; does not infer OOM or other causes.\n// For these signal exits, the recorded status is 128 plus the signal number.\nfunction signalNumber(command) {\n  const name = command.split(\" \").at(-1);\n  return `${name}: ${exits[name] - 128}`;\n}\nfor (const command of commands.split(\"\\n\")) console.log(signalNumber(command));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "ferry-loader: 9\nferry-notifier: 15"
        ]
      },
      "partB": {
        "ask": "Where does `docker logs` normally get application log output?",
        "options": [
          "From the container process standard output and error.",
          "From image layers containing the application source files.",
          "From host kernel messages about the container network.",
          "From registry audit records for the container image."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-ci-l1-s2-q18",
      "topicId": "dk-ci",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nimport { parse } from 'yaml';\nconst workflow = `name: quilt-release\non: [push]\njobs:\n  quilt-publish:\n    runs-on: ubuntu-latest\n    permissions:\n      contents: read\n      packages: read\n    steps:\n      - uses: actions/checkout@v4`; \n// Checks explicit job permissions for checkout plus GHCR publishing using GITHUB_TOKEN.\n// Assumes normal repository access; does not model login, package ACLs or fork restrictions.\nfunction missingPermissions(permissions) {\n  const missing = [];\n  if (![\"read\", \"write\"].includes(permissions.contents)) missing.push(\"contents: read\");\n  if (permissions.packages !== \"write\") missing.push(\"packages: write\");\n  return missing.join(\"\\n\") || \"none\";\n}\nconsole.log(missingPermissions(parse(workflow).jobs[\"quilt-publish\"].permissions));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "packages: write"
        ]
      },
      "partB": {
        "ask": "Why might a container publishing job use `docker login`?",
        "options": [
          "To launch its application process inside the build container.",
          "To authenticate its registry client before uploading images.",
          "To replace its repository checkout with registry source files.",
          "To open its application port on the workflow runner host."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-dockerfile-l1-s2-q19",
      "topicId": "dk-dockerfile",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nimport { posix } from 'node:path';\nconst dockerfile = `FROM node:22\nWORKDIR /app\nCOPY receipt.cjs handlers/`;\n// One file, literal WORKDIR and trailing-slash relative COPY destination; no globs.\nfunction copiedPath(text) {\n  const lines = text.split(\"\\n\");\n  const cwd = lines.find((line) => line.startsWith(\"WORKDIR \")).slice(8);\n  const [, source, destination] = lines.find((line) => line.startsWith(\"COPY \")).split(\" \");\n  return posix.resolve(cwd, destination, posix.basename(source));\n}\nconsole.log(copiedPath(dockerfile));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "/app/handlers/receipt.cjs"
        ]
      },
      "partB": {
        "ask": "For a local `COPY receipt.cjs handlers/`, where is the source file found?",
        "options": [
          "Within the running container filesystem at its working directory.",
          "Within the registry repository associated with the base image.",
          "Within the host directory mounted by a future container.",
          "Within the supplied build context at the specified source path."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-volumes-l1-s2-q20",
      "topicId": "dk-volumes",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nconst command = `docker run --name clinic-db -v clinic-backups:/backups -v clinic-data:/data/db mongo:8`;\n// Default Linux mongo image dbPath; exact directory mounts, no custom mongod options.\n// Named volumes remain present; excludes parent mounts and anonymous image volumes.\nfunction dataMount(command) {\n  const args = command.split(\" \");\n  const dbPath = \"/data/db\";\n  const mounts = args.filter((arg, index) => args[index - 1] === \"-v\");\n  const match = mounts.find((mount) => mount.split(\":\")[1] === dbPath);\n  return `${dbPath} -> ${match.split(\":\")[0]}`;\n}\nconsole.log(dataMount(command));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "/data/db -> clinic-data"
        ]
      },
      "partB": {
        "ask": "Why is a persistent database volume different from a database backup?",
        "options": [
          "A volume stores revisions; a backup holds the current database.",
          "A volume makes recovery copies; a backup stores live database writes.",
          "A volume holds live data; a backup provides a saved recovery copy.",
          "A volume replicates to another host; a backup stays on the same disk."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-registry-l1-s2-q21",
      "topicId": "dk-registry",
      "set": 2,
      "environment": "node",
      "code": "import console from 'node:console';\nconst command = `docker image inspect --format={{index .RepoDigests 0}} observatory-api:stable`;\nconst repository = command.split(\" \").at(-1).split(\":\")[0];\nconst wanted = \"sha256:\" + \"b\".repeat(64);\nconst listing = [\n  { tag: \"stable\", digest: wanted },\n  { tag: \"nightly\", digest: \"sha256:\" + \"c\".repeat(64) },\n  { tag: \"v2\", digest: wanted },\n  { tag: \"production\", digest: wanted }\n];\n// Fixed listing for one repository; compares manifest digests, not image IDs.\n// No concurrent tag updates or multi-platform child-manifest resolution.\nfunction matchingTags(rows, digest) {\n  return rows.filter((row) => row.digest === digest).map((row) => row.tag);\n}\nconsole.log(matchingTags(listing, wanted).map((tag) => `${repository}:${tag}`).join(\"\\n\"));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order and letter case.",
        "accepted": [
          "observatory-api:stable\nobservatory-api:v2\nobservatory-api:production"
        ]
      },
      "partB": {
        "ask": "What is a container registry?",
        "options": [
          "A runtime that schedules application processes across hosts.",
          "A service that stores and distributes container images.",
          "A filesystem that stores writable data for running containers.",
          "A compiler that turns application source files into executables."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-containers-l1-s3-q01",
      "topicId": "dk-containers",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nconst command = `docker run bakery-counter`;\nconst image = { '/menu.txt': 'bread' };\n// Fresh containers copy image files; no mounts, commits, or nested objects.\nfunction create(cmd) {\n  if (cmd !== 'docker run bakery-counter') throw new Error('unsupported');\n  return { ...image };\n}\nconst morning = create(command);\nmorning['/orders.txt'] = 'three rolls';\nconst evening = create(command);\nconsole.log(Object.hasOwn(morning, '/orders.txt'));\nconsole.log(Object.hasOwn(evening, '/orders.txt'));\nconsole.log(evening['/menu.txt']);",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "true\nfalse\nbread"
        ]
      },
      "partB": {
        "ask": "Which statement best describes a Linux container?",
        "options": [
          "A container runs its application with a separate guest operating system kernel.",
          "A container packages its application as a virtual machine managed by a hypervisor.",
          "A container runs isolated processes that share the Docker host kernel.",
          "A container provides a remote registry that stores application image versions."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why the bakery program prints these three lines.",
        "keyPoints": [
          "`create` copies the image files into a fresh object.",
          "`morning` receives `/orders.txt` in its own writable state.",
          "`evening` starts from `image`, so `/orders.txt` is missing.",
          "`/menu.txt` remains available from the image."
        ],
        "modelAnswer": "`create` makes a fresh object from `image` for the morning container. Writing `/orders.txt` changes `morning`, so the first check is true. The evening container starts from `image` again, so its check is false. Its `/menu.txt` still contains bread from the image."
      }
    },
    {
      "id": "dk-images-l1-s3-q02",
      "topicId": "dk-images",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nconst command = `docker image inspect ticket-web ticket-worker`;\nconst layers = {\n  'ticket-web': ['os-a', 'runtime-b', 'web-c'],\n  'ticket-worker': ['os-a', 'runtime-b', 'worker-d', 'queue-e']\n};\n// Counts shared layer IDs in supplied valid lists; no registry or size lookup.\nfunction shared(cmd) {\n  const [a, b] = cmd.split(' ').slice(-2).map(name => layers[name]);\n  return a.filter(id => b.includes(id)).length;\n}\nconsole.log(shared(command));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "2"
        ]
      },
      "partB": {
        "ask": "What is a Docker image used for?",
        "options": [
          "An image is a read-only template containing files and configuration for creating containers.",
          "An image is a running process whose writable files represent the current application state.",
          "An image is a virtual network that assigns addresses and routes traffic between containers.",
          "An image is a storage volume that keeps application records after a container is removed."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-run-l1-s3-q03",
      "topicId": "dk-run",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nconst commands = `docker start library-loans\ndocker stop library-loans\ndocker start library-loans\ndocker stop library-loans\ndocker rm library-loans`;\n// One existing stopped container; valid successful commands, no force or restarts.\nfunction apply(state, line) {\n  const action = line.split(' ')[1];\n  if (action === 'start') return 'running';\n  if (action === 'stop') return 'stopped';\n  if (action === 'rm' && state === 'stopped') return 'removed';\n  throw new Error('unsupported transition');\n}\nlet state = 'stopped';\nconst trace = commands.split('\\n').map(line => state = apply(state, line));\nconsole.log(trace.join(' -> '));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "running -> stopped -> running -> stopped -> removed"
        ]
      },
      "partB": {
        "ask": "What does the `--name` option of `docker run` provide?",
        "options": [
          "It selects a new repository name that is attached to the image during the build.",
          "It sets a network hostname that is registered in the public domain system.",
          "It chooses a volume name that is attached to the application data directory.",
          "It assigns a container name used to identify it in later Docker CLI commands."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-dockerfile-l1-s3-q04",
      "topicId": "dk-dockerfile",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nconst dockerfile = `FROM node:22-alpine\nENV STALL=orchard\nCOPY fruit.cjs /fruit.cjs\nRUN mkdir /receipts\nADD prices.txt /receipts/prices.txt\nEXPOSE 3100\nCMD [\"node\", \"/fruit.cjs\"]`;\n// One-line instructions; counts RUN/COPY/ADD, excludes inherited base layers.\nfunction filesystemSteps(text) {\n  return text.split('\\n').map(line => line.split(' ')[0])\n    .filter(op => ['RUN', 'COPY', 'ADD'].includes(op)).length;\n}\nconsole.log(filesystemSteps(dockerfile));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "3"
        ]
      },
      "partB": {
        "ask": "What is the purpose of `EXPOSE` in a Dockerfile?",
        "options": [
          "It publishes an application port through a host interface for external client traffic.",
          "It documents an application port expected to be listening inside a container.",
          "It reserves a host port against competing applications running on the same machine.",
          "It creates a firewall rule that permits application traffic between separate hosts."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-node-image-l1-s3-q05",
      "topicId": "dk-node-image",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nconst dockerfile = `FROM node:22-alpine\nCOPY package.json /app/\nCOPY src/ /app/`;\nconst ignore = `src/drafts/\nlocal.env`;\nconst context = ['package.json', 'src/catalog.cjs', 'src/drafts/idea.txt', 'local.env'];\n// Root literal ignore paths and one-source COPY to absolute directories; no globs/base files.\nfunction files(text, paths, excluded) {\n  const rules = excluded.split('\\n');\n  const available = paths.filter(p => !rules.some(r =>\n    r.endsWith('/') ? p.startsWith(r) : p === r));\n  return text.split('\\n').filter(l => l.startsWith('COPY ')).flatMap(l => {\n    const [, source, dest] = l.split(' ');\n    return available.filter(p => source.endsWith('/') ? p.startsWith(source) : p === source)\n      .map(p => dest + (source.endsWith('/') ? p.slice(source.length) : p));\n  }).sort();\n}\nconsole.log(files(dockerfile, context, ignore).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "/app/catalog.cjs\n/app/package.json"
        ]
      },
      "partB": {
        "ask": "Why is an official Node image useful as a base image?",
        "options": [
          "It converts JavaScript into native executables so the application needs no runtime.",
          "It supplies application source files by retrieving them from the developer account.",
          "It supplies a Node runtime and an standard filesystem for the application container.",
          "It installs a database service and prepares application tables during container startup."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-cache-l1-s3-q06",
      "topicId": "dk-cache",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nconst ignore = `scratch/\n*.log\n!access.log`;\nconst context = ['index.cjs', 'scratch/note.txt', 'debug.log', 'access.log'];\n// Literal folder, root-level *.log, and exact exception; no other glob syntax.\nfunction ignored(paths, text) {\n  const rules = text.split('\\n');\n  return paths.filter(path => {\n    let skip = false;\n    for (const rule of rules) {\n      const allow = rule.startsWith('!');\n      const pattern = allow ? rule.slice(1) : rule;\n      const match = pattern === '*.log' ? !path.includes('/') && path.endsWith('.log')\n        : pattern.endsWith('/') ? path.startsWith(pattern) : path === pattern;\n      if (match) skip = !allow;\n    }\n    return skip;\n  });\n}\nconsole.log(ignored(context, ignore).join(', '));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "scratch/note.txt, debug.log"
        ]
      },
      "partB": {
        "ask": "What is the purpose of the Docker build cache?",
        "options": [
          "It stores running application responses so repeated web requests finish more quickly.",
          "It reuses eligible results of earlier build steps to reduce repeated image build work.",
          "It keeps database records in memory so container restarts preserve recent writes.",
          "It redirects image pulls to local registries so release tags keep a fixed digest."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `ignored` decides which files to print.",
        "keyPoints": [
          "`scratch/` excludes the file below that folder.",
          "`*.log` matches the root log files in this example.",
          "`!access.log` includes `access.log` again because its match comes last.",
          "`index.cjs` matches no rule and remains included."
        ],
        "modelAnswer": "`ignored` starts with a file included and scans the rules in order. The folder rule excludes `scratch/note.txt`, and the log pattern excludes `debug.log` and initially `access.log`. The later exception includes `access.log` again. Since `index.cjs` matches no rule, the output contains just the two excluded paths."
      }
    },
    {
      "id": "dk-cmd-entrypoint-l1-s3-q07",
      "topicId": "dk-cmd-entrypoint",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nconst execFile = `FROM node:22-bookworm\nENTRYPOINT [\"node\", \"museum.cjs\"]`;\nconst shellFile = `FROM node:22-bookworm\nENTRYPOINT node museum.cjs`;\n// Linux ENTRYPOINT without init/SHELL overrides; shell retains a child, no exec optimization.\nfunction pidOne(text) {\n  const value = text.split('\\n').find(l => l.startsWith('ENTRYPOINT ')).slice(11);\n  return value.startsWith('[') ? JSON.parse(value)[0] : '/bin/sh';\n}\nconsole.log('exec: ' + pidOne(execFile));\nconsole.log('shell: ' + pidOne(shellFile));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "exec: node\nshell: /bin/sh"
        ]
      },
      "partB": {
        "ask": "What is the role of `CMD` in an image?",
        "options": [
          "It supplies default commands or arguments used when starting the container.",
          "It performs a dependency installation step while Docker assembles the image.",
          "It sets the default network address used when connecting a new container.",
          "It defines the default directory shared with a volume outside the container."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-multistage-l1-s3-q08",
      "topicId": "dk-multistage",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nconst dockerfile = `FROM node:22 AS pottery-build\nRUN mkdir /out && cp /usr/local/bin/node /out/tile && echo glaze > /out/glaze\nFROM scratch AS pottery-runtime\nCOPY --from=pottery-build /out/tile /tile\nCOPY --from=pottery-build /out/glaze /glaze`;\nconst sizesMB = { 'pottery-build': [180, 240, 35], 'pottery-runtime': [6, 2] };\n// Supplied uncompressed layer sizes describe stage content; no stage inheritance or overhead.\nfunction finalSize(text, sizes) {\n  const stages = text.split('\\n').filter(l => l.startsWith('FROM '));\n  const name = stages.at(-1).split(' ').at(-1);\n  return sizes[name].reduce((sum, size) => sum + size, 0);\n}\nconsole.log(finalSize(dockerfile, sizesMB) + ' MB');",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "8 MB"
        ]
      },
      "partB": {
        "ask": "What does the name following `AS` identify in a build?",
        "options": [
          "It names a registry repository where Docker uploads the completed application image.",
          "It names a runtime container that Docker starts when the image build has finished.",
          "It names a network endpoint where another stage retrieves the application sources.",
          "It names a build stage that later instructions can reference within the Dockerfile."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-ports-l1-s3-q09",
      "topicId": "dk-ports",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nconst commands = `docker run -d --name cinema-seat -p 8085:3000 cinema-seat\ndocker run -d --name cinema-screen -p 8085:4000 cinema-screen`;\n// One host IP, TCP, default bridge, idle host initially; no port ranges or host networking.\nfunction starts(text) {\n  const used = new Set();\n  return text.split('\\n').map(line => {\n    const args = line.split(' ');\n    const name = args[args.indexOf('--name') + 1];\n    const host = args[args.indexOf('-p') + 1].split(':')[0];\n    const result = used.has(host) ? 'fails' : 'starts';\n    used.add(host);\n    return name + ': ' + result;\n  });\n}\nconsole.log(starts(commands).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "cinema-seat: starts\ncinema-screen: fails"
        ]
      },
      "partB": {
        "ask": "In a mapping passed to `-p`, what does the container port identify?",
        "options": [
          "It identifies a numbered interface reserved for the image registry transfer service.",
          "It identifies the port where the application listens inside the container.",
          "It identifies a numbered interface assigned to the bridge network management service.",
          "It identifies the port where the Docker daemon accepts requests from external clients."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-env-l1-s3-q10",
      "topicId": "dk-env",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nconst command = `docker run --env-file florist.env florist-shop`;\nconst envFile = `# Florist settings\nSHOP=rose\n\n# Pickup window\nWINDOW=evening\nLIMIT=12`;\n// Explicit unquoted KEY=value lines, blank lines, and leading # comments; no host lookups.\nfunction readEnv(text) {\n  return Object.fromEntries(text.split('\\n').filter(l => l && !l.startsWith('#'))\n    .map(line => { const i = line.indexOf('='); return [line.slice(0, i), line.slice(i + 1)]; }));\n}\nconst env = readEnv(envFile);\nconsole.log(Object.keys(env).length);\nconsole.log(env.SHOP + ':' + env.WINDOW + ':' + (Number(env.LIMIT) / 3));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "3\nrose:evening:4"
        ]
      },
      "partB": {
        "ask": "How do `ARG` and `ENV` differ in a Dockerfile?",
        "options": [
          "An `ARG` value configures runtime network settings, while `ENV` configures image storage.",
          "An `ARG` value is runtime process state, while `ENV` is temporary build metadata.",
          "An `ARG` value is a build-time input, while `ENV` persists in the image configuration.",
          "An `ARG` value is an image identifier, while `ENV` is a container restart policy."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the florist settings become the printed output.",
        "keyPoints": [
          "`readEnv` excludes blank lines and lines starting with `#`.",
          "The remaining lines create `SHOP`, `WINDOW`, and `LIMIT`.",
          "`LIMIT` is a string until `Number` converts it.",
          "The program counts three variables and divides the numeric limit by three."
        ],
        "modelAnswer": "`readEnv` removes the two comment lines and the blank line. It splits the remaining assignments into three keys and their string values. The first output is therefore the number three. The second joins `SHOP` and `WINDOW` with the result of converting `LIMIT` to a number and dividing it by three."
      }
    },
    {
      "id": "dk-volumes-l1-s3-q11",
      "topicId": "dk-volumes",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nconst command = `docker run --mount type=volume,src=studio-deps,dst=/app/node_modules studio-editor`;\nconst image = ['/app/editor.cjs', '/app/node_modules/image-lib/index.cjs'];\nconst volume = ['mounted-lib/index.cjs']; // Existing, non-empty volume.\n// One populated volume and file paths; no empty-volume copying or nested mounts.\nfunction visible(cmd, base, stored) {\n  const target = cmd.match(/dst=([^ ]+)/)[1];\n  return [...base.filter(p => p !== target && !p.startsWith(target + '/')),\n    ...stored.map(p => target + '/' + p)].sort();\n}\nconsole.log(visible(command, image, volume).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "/app/editor.cjs\n/app/node_modules/mounted-lib/index.cjs"
        ]
      },
      "partB": {
        "ask": "What makes a named Docker volume useful for application data?",
        "options": [
          "It provides Docker-managed storage whose lifetime can extend beyond a particular container.",
          "It packages application records into image layers that are uploaded with an image push.",
          "It stores application writes in process memory that is cleared by a container restart.",
          "It provides a network endpoint whose address can replace the application database URL."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-compose-l1-s3-q12",
      "topicId": "dk-compose",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nimport { parse } from 'yaml';\nconst compose = `services:\n  tailor-web:\n    image: tailor-web\n    ports: [\"8091:3001\", \"9091:9001\"]\n  tailor-preview:\n    image: tailor-preview\n    ports: [\"8092:3002\"]\n  tailor-jobs:\n    image: tailor-jobs`;\n// Explicit short host:container mappings, no IP/protocol/range or dynamic allocation.\nfunction published(text) {\n  return Object.entries(parse(text).services).flatMap(([name, service]) =>\n    (service.ports ?? []).map(pair => name + ' ' + pair));\n}\nconsole.log(published(compose).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "tailor-web 8091:3001\ntailor-web 9091:9001\ntailor-preview 8092:3002"
        ]
      },
      "partB": {
        "ask": "What is a service in a Compose application?",
        "options": [
          "It describes a registry account used to upload application images during deployment.",
          "It describes a host operating system used to boot a virtual machine for deployment.",
          "It describes an application component with the configuration for its running containers.",
          "It describes an image filesystem layer used to store packaged application files during builds."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-networks-l1-s3-q13",
      "topicId": "dk-networks",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nimport { parse } from 'yaml';\nconst compose = `services:\n  aquarium-api:\n    image: aquarium-api\n    ports: [\"8181:3200\"]\n  aquarium-panel:\n    image: aquarium-panel`;\n// Shared default Compose network; listening app, TCP short mapping, no proxies/firewalls.\nfunction endpoints(text) {\n  const services = parse(text).services;\n  const name = Object.keys(services)[0];\n  const [host, internal] = services[name].ports[0].split(':');\n  return ['panel -> ' + name + ':' + internal, 'browser -> localhost:' + host];\n}\nconsole.log(endpoints(compose).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "panel -> aquarium-api:3200\nbrowser -> localhost:8181"
        ]
      },
      "partB": {
        "ask": "How do services discover one another on the default Compose network?",
        "options": [
          "They use public domain DNS records that Compose registers with the image registry provider.",
          "They use host process identifiers that Compose assigns as network address aliases.",
          "They use image layer identifiers that Compose advertises through the host resolver.",
          "They use service names that Compose makes resolvable through its internal DNS lookup."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-health-l1-s3-q14",
      "topicId": "dk-health",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nconst command = `docker run -d --restart unless-stopped --name planetarium-clock planetarium-clock`;\nconst events = ['manual-stop', 'daemon-restart'];\n// Successfully running >10s initially; unless-stopped and listed events, no manual start.\nfunction finalState(cmd, sequence) {\n  if (!cmd.includes('--restart unless-stopped')) throw new Error('unsupported');\n  let running = true;\n  let manuallyStopped = false;\n  for (const event of sequence) {\n    if (event === 'manual-stop') { running = false; manuallyStopped = true; }\n    if (event === 'daemon-restart' && !manuallyStopped) running = true;\n  }\n  return running ? 'running' : 'stopped';\n}\nconsole.log(finalState(command, events));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "stopped"
        ]
      },
      "partB": {
        "ask": "What does a Docker `HEALTHCHECK` report?",
        "options": [
          "It reports whether a configured check considers the running container healthy.",
          "It reports whether the image registry has approved the application security policy.",
          "It reports whether the host kernel version matches the application package version.",
          "It reports whether the Docker build cache contains the application dependency files."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-registry-l1-s3-q15",
      "topicId": "dk-registry",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nconst commands = `docker push quilt-shop:staging\ndocker push quilt-shop:staging`;\nconst digests = ['sha256:' + 'a'.repeat(64), 'sha256:' + 'b'.repeat(64)];\n// Successful ordered pushes to a mutable tag; supplied valid digests, no local pull cache.\nfunction resolve(text, versions) {\n  const tags = new Map();\n  text.split('\\n').forEach((line, i) => tags.set(line.split(' ')[2], versions[i]));\n  return tags.get('quilt-shop:staging');\n}\nconsole.log(resolve(commands, digests));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
        ]
      },
      "partB": {
        "ask": "What does an image digest identify?",
        "options": [
          "A digest names a production deployment environment chosen by the application release team.",
          "A digest identifies image content using a cryptographic hash of the image manifest.",
          "A digest names a running container chosen by the host container scheduling system.",
          "A digest identifies image age using a timestamp from the latest registry upload."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-security-l1-s3-q16",
      "topicId": "dk-security",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nconst dockerfile = `FROM node:22-alpine\nUSER node\nUSER root\nUSER node\nCMD [\"node\", \"jeweler.cjs\"]`;\n// One stage, known users, no docker run --user override or privilege-changing startup.\nfunction runtimeUser(text) {\n  let user = 'root';\n  for (const line of text.split('\\n')) {\n    if (line.startsWith('USER ')) user = line.slice(5);\n  }\n  return user;\n}\nconsole.log(runtimeUser(dockerfile));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "node"
        ]
      },
      "partB": {
        "ask": "Why might an application run as a non-root user?",
        "options": [
          "It encrypts application traffic before packets cross the container network bridge.",
          "It prevents application source code from appearing in the published image layers.",
          "It removes application dependencies from the final image to reduce download size.",
          "It reduces process privileges and can limit damage if the application is compromised."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-debug-l1-s3-q17",
      "topicId": "dk-debug",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nconst command = `docker logs bicycle-rentals`;\nconst messages = [\n  'Error: Cannot find module /app/rental.cjs',\n  'Error: listen EADDRINUSE: address already in use 0.0.0.0:3300'\n];\n// Two selected Node log patterns and likely causes; no full diagnosis or daemon errors.\nfunction diagnose(text) {\n  const table = [\n    ['Cannot find module', 'missing application file'],\n    ['EADDRINUSE', 'application port already in use']\n  ];\n  return table.find(([pattern]) => text.includes(pattern))?.[1] ?? 'unknown';\n}\nconsole.log(messages.map(diagnose).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "missing application file\napplication port already in use"
        ]
      },
      "partB": {
        "ask": "What information does `docker logs` normally retrieve?",
        "options": [
          "It retrieves build instructions and dependency downloads recorded for an image.",
          "It retrieves the network packets and DNS responses exchanged by a container process.",
          "It retrieves standard output and standard error captured from a container process.",
          "It retrieves the registry uploads and authentication events recorded for an account."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-ci-l1-s3-q18",
      "topicId": "dk-ci",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nimport { parse } from 'yaml';\nconst workflow = `name: lantern-release\non:\n  push:\n    branches: [main]\n    tags: [v*]\njobs:\n  publish:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo lantern-build`;\n// Project policy, not Docker defaults; main and v-prefixed release refs, no action execution.\nfunction tags(ref, config) {\n  if (ref === 'refs/heads/' + config.on.push.branches[0]) return ['staging'];\n  if (ref.startsWith('refs/tags/v')) return [ref.slice('refs/tags/v'.length), 'prod'];\n  return [];\n}\nfor (const ref of ['refs/heads/main', 'refs/tags/v1.2.0']) {\n  console.log(tags(ref, parse(workflow)).join(', '));\n}",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "staging\n1.2.0, prod"
        ]
      },
      "partB": {
        "ask": "Why include an image build in a continuous integration workflow?",
        "options": [
          "It checks that the application image can be built from the committed project files.",
          "It checks that the application can replace the host kernel during production startup.",
          "It checks that the application database can store image layers during production use.",
          "It checks that the application can execute inside the registry during release upload."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-cache-l1-s3-q19",
      "topicId": "dk-cache",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nconst dockerfile = `FROM node:22-alpine\nWORKDIR /app\nCOPY . .`;\nconst ignore = `vendor/\nprivate.env`;\nconst context = ['journal.cjs', 'manifest.json', 'vendor/tool.cjs', 'private.env'];\n// Root literal file/folder exclusions and COPY . . into /app; no globs or inherited files.\nfunction copied(text, paths, ignored) {\n  if (!text.includes('COPY . .')) throw new Error('unsupported');\n  const rules = ignored.split('\\n');\n  return paths.filter(path => !rules.some(rule =>\n    rule.endsWith('/') ? path.startsWith(rule) : path === rule))\n    .map(path => '/app/' + path).sort();\n}\nconsole.log(copied(dockerfile, context, ignore).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "/app/journal.cjs\n/app/manifest.json"
        ]
      },
      "partB": {
        "ask": "What happens to later build steps after a step invalidates the cache?",
        "options": [
          "Later steps reuse old results because the instruction text stays the same.",
          "Later steps run inside the previous container to preserve its existing writable data.",
          "Later steps move into a separate stage to preserve the earlier image layer sequence.",
          "Later steps are rebuilt because their results depend on the changed earlier state."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-ports-l1-s3-q20",
      "topicId": "dk-ports",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nconst command = `docker run -p 127.0.0.1:8080:80 archive-viewer`;\n// Docker Engine 28+, standard IPv4 bridge publishing; no forwarding proxies or tunnels.\nfunction access(cmd) {\n  const value = cmd.split(' ')[cmd.split(' ').indexOf('-p') + 1];\n  const address = value.split(':')[0];\n  return ['same machine: yes', 'network machine: ' + (address === '127.0.0.1' ? 'no' : 'yes')];\n}\nconsole.log(access(command).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "same machine: yes\nnetwork machine: no"
        ]
      },
      "partB": {
        "ask": "What does `-P` do when running an image with exposed ports?",
        "options": [
          "It enables a health probe on exposed container ports using a supplied host command.",
          "It publishes exposed container ports using host ports that Docker allocates at runtime.",
          "It creates a named volume for exposed container ports using a supplied storage path.",
          "It assigns a DNS record to exposed container ports using the configured image name."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-multistage-l1-s3-q21",
      "topicId": "dk-multistage",
      "set": 3,
      "environment": "node",
      "code": "import 'node:process'; // .mjs, Node.js 22+\nconst dockerfile = `FROM node:22 AS observatory-build\nCOPY sky.cjs /out/sky.cjs\nCOPY telescope-notes.txt /out/telescope-notes.txt\nFROM scratch AS observatory-final\nCOPY --from=observatory-build /out/sky.cjs /sky.cjs`;\n// Two stages; final scratch stage has exact single-file cross-stage COPY instructions only.\nfunction finalFiles(text) {\n  const finalStage = text.split('FROM scratch AS observatory-final')[1];\n  return finalStage.trim().split('\\n').filter(l => l.startsWith('COPY --from='))\n    .map(line => line.split(' ').at(-1));\n}\nconst files = finalFiles(dockerfile);\nconsole.log(files.includes('/out/telescope-notes.txt') ? 'present' : 'absent');",
      "partA": {
        "ask": "What does this print? Give the complete output, preserving line order.",
        "accepted": [
          "absent"
        ]
      },
      "partB": {
        "ask": "What does `--target` select during a multi-stage build?",
        "options": [
          "It selects the host directory where Docker exports application log files after building.",
          "It selects the registry account where Docker stores private application credentials during builds.",
          "It selects a named build stage as the resulting image, replacing the default final stage.",
          "It selects the network interface where Docker publishes incoming application ports after building."
        ],
        "correct": 2
      }
    }
  ],
};
