// Docker, level 3 (production level): 3 sets of 15 questions.
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const DOCKER_LEVEL_3: QuestionBank = {
  skillId: "docker",
  level: 3,
  questions: [
    {
      "id": "dk-images-l3-s1-q01",
      "topicId": "dk-images",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — Bakery rollback rehearsal; IDs stand for locally built images.\nconst commands = String.raw`docker tag oven-api:build17 oven-api:stable\ndocker tag oven-api:stable oven-api:rollback\ndocker tag oven-api:build18 oven-api:stable`;\nconst tags = new Map([\n  ['oven-api:build17', 'sha256:' + 'a'.repeat(64)],\n  ['oven-api:build18', 'sha256:' + 'b'.repeat(64)]\n]);\n// Local tag assignments only; no registry, pulls, or running containers.\nfunction apply(text) {\n  for (const line of text.split('\\n')) {\n    const [, , source, target] = line.split(' ');\n    tags.set(target, tags.get(source));\n  }\n}\napply(commands);\nfor (const name of ['stable', 'rollback']) {\n  console.log(name + '=' + tags.get('oven-api:' + name).slice(-8));\n}",
      "partA": {
        "ask": "The bakery expected its rollback label to follow the new release. What does the helper print? Give both lines in order.",
        "accepted": [
          "stable=bbbbbbbb\nrollback=aaaaaaaa"
        ]
      },
      "partB": {
        "ask": "After rolling back, the bakery finds that uploads saved inside a removed container are missing. Which change addresses that separate bug?",
        "options": [
          "Commit the running container after uploads; image commits provide a scheduled backup policy.",
          "Tag the container image after uploads; image tags capture the current writable filesystem.",
          "Store uploads in a named volume; its data can outlive the container that wrote them.",
          "Increase the container memory limit; extra memory retains files across container removal."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-dockerfile-l3-s1-q02",
      "topicId": "dk-dockerfile",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — Ticket desk packaging review.\nimport { posix } from 'node:path';\nconst dockerfile = `FROM node:22-bookworm-slim\nWORKDIR /srv/tickets\nCOPY package.json ./\nWORKDIR backend\nCOPY server.cjs ./start.cjs\nENV NODE_ENV=production\nCMD [\"node\",\"start.cjs\"]`;\n// Single-source COPY with file destinations; no flags, variables, or directory copies.\nlet cwd = '/';\nconst files = [];\nfor (const line of dockerfile.split('\\n')) {\n  const [op, ...args] = line.split(' ');\n  if (op === 'WORKDIR') cwd = posix.resolve(cwd, args[0]);\n  if (op === 'COPY') files.push(posix.resolve(cwd, args[1], args[1].endsWith('/') ? posix.basename(args[0]) : ''));\n}\nconsole.log('cwd=' + cwd);\nconsole.log(files.join('\\n'));",
      "partA": {
        "ask": "What does the ticket desk helper print? Give all three lines, including the absolute paths.",
        "accepted": [
          "cwd=/srv/tickets/backend\n/srv/tickets/package.json\n/srv/tickets/backend/start.cjs"
        ]
      },
      "partB": {
        "ask": "The ticket desk also wants local dependency folders excluded from the build context. Which file should the team change?",
        "options": [
          "Add `node_modules` to `.dockerignore`; matching context entries are excluded before the build.",
          "Add `node_modules` to `.gitignore`; the Docker builder uses Git exclusions for local contexts.",
          "Add `node_modules` to `package.json`; package exclusions also filter local Docker build contexts.",
          "Add `node_modules` to `.npmrc`; npm configuration filters files transferred to the builder."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-node-image-l3-s1-q03",
      "topicId": "dk-node-image",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — Library API runtime identity audit.\nconst dockerfile = `FROM node:22-bookworm-slim\nWORKDIR /srv/catalog\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY catalog.cjs ./\nUSER node\nRUN node --check catalog.cjs\nUSER root\nENV NODE_ENV=production\nCMD [\"node\",\"catalog.cjs\"]`;\n// Explicit single-stage USER settings; no run-time --user override or user lookup.\nfunction runtimeUser(text) {\n  let user = 'root'; // This scenario's base image uses root.\n  for (const line of text.split('\\n')) {\n    if (line.startsWith('USER ')) user = line.slice(5);\n  }\n  return user;\n}\nconst user = runtimeUser(dockerfile);\nconsole.log('runtime-user=' + user);\nconsole.log('review=' + (user === 'root' ? 'privilege-warning' : 'limited-user'));",
      "partA": {
        "ask": "The library deploy has no user override. What two lines does this review helper print?",
        "accepted": [
          "runtime-user=root\nreview=privilege-warning"
        ]
      },
      "partB": {
        "ask": "Why should a library API that needs no administrative privileges run as an unprivileged user?",
        "options": [
          "It encrypts files written by the API, reducing disclosure after a volume is attached elsewhere.",
          "It gives the API a separate kernel, reducing exposure to vulnerabilities in the host kernel.",
          "It prevents outbound API connections, reducing access to internal services after a compromise.",
          "It limits actions available to the API, reducing damage if the application is compromised."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the helper reviews the library image and why its result matters.",
        "keyPoints": [
          "The helper scans explicit `USER` instructions in order.",
          "`USER root` follows `USER node`.",
          "No runtime user override changes the selected identity.",
          "An unprivileged runtime user reduces the impact of an application compromise."
        ],
        "modelAnswer": "The helper starts with the base identity and scans the Dockerfile in order. `USER node` changes the selected user, but the later `USER root` changes it back. With no runtime override, the helper reports `root` and a privilege warning. The API should use an unprivileged account with suitable file permissions to reduce the damage from a compromise."
      }
    },
    {
      "id": "dk-cache-l3-s1-q04",
      "topicId": "dk-cache",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — Florist delivery API build comparison.\nconst before = `FROM node:22-bookworm-slim\nWORKDIR /srv/bouquets\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY bouquet.cjs ./\nRUN node --check bouquet.cjs\nENV NODE_ENV=production\nCMD [\"node\",\"bouquet.cjs\"]`;\nconst after = before.replace('npm ci --omit=dev', 'npm ci --omit=dev --audit=false');\n// One stage, fixed base and source checksums; no cache mounts or external cache hits.\nfunction rebuiltLayers(oldText, newText) {\n  const oldLines = oldText.split('\\n');\n  let invalid = false;\n  return newText.split('\\n').filter((line, i) => {\n    invalid ||= line !== oldLines[i];\n    return invalid && /^(RUN|COPY|ADD) /.test(line);\n  });\n}\nconsole.log(rebuiltLayers(before, after).join('\\n'));",
      "partA": {
        "ask": "The florist changes the install command while the base and source files stay fixed. What filesystem-producing instructions does the helper print, in order?",
        "accepted": [
          "RUN npm ci --omit=dev --audit=false\nCOPY bouquet.cjs ./\nRUN node --check bouquet.cjs"
        ]
      },
      "partB": {
        "ask": "The florist later wants frequent application edits to reuse dependency installation. Which layout best supports that need?",
        "options": [
          "Copy the whole project before installation; one broad copy keeps dependency caching independent of edits.",
          "Copy manifests and install before sources; source edits can then reuse the dependency installation step.",
          "Install dependencies when starting containers; deployment starts then reuse the builder dependency cache.",
          "Use a new image tag for source edits; changing the tag preserves the earlier dependency cache boundary."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-cmd-entrypoint-l3-s1-q05",
      "topicId": "dk-cmd-entrypoint",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — Museum scanner accidentally starts its migration mode.\nconst dockerfile = `FROM node:22-bookworm-slim\nWORKDIR /srv/exhibits\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY scanner.cjs ./\nENTRYPOINT [\"node\",\"scanner.cjs\"]\nCMD [\"serve\",\"--port\",\"4400\"]\nCMD [\"migrate\",\"--dry-run\"]`;\n// Exec-form ENTRYPOINT/CMD with optional trailing run arguments; no shell form.\nfunction command(text, override) {\n  let entry = [], cmd = [];\n  for (const line of text.split('\\n')) {\n    if (line.startsWith('ENTRYPOINT ')) entry = JSON.parse(line.slice(11));\n    if (line.startsWith('CMD ')) cmd = JSON.parse(line.slice(4));\n  }\n  return [...entry, ...(override.length ? override : cmd)].join(' ');\n}\nconsole.log('default=' + command(dockerfile, []));\nconsole.log('rescue=' + command(dockerfile, ['serve']));",
      "partA": {
        "ask": "What does the museum helper print for the default launch and the rescue launch? Give both complete lines.",
        "accepted": [
          "default=node scanner.cjs migrate --dry-run\nrescue=node scanner.cjs serve"
        ]
      },
      "partB": {
        "ask": "A startup script must prepare files before launching the scanner. Which ending best lets the Node process receive container stop signals directly?",
        "options": [
          "End the script with `node scanner.cjs & wait`; the background process becomes container process one.",
          "End the script with `sh -c \"node scanner.cjs\"`; the nested shell translates stop signals into requests.",
          "End the script with `node scanner.cjs; exit`; the trailing exit transfers stop signals to Node.",
          "End the script with `exec node scanner.cjs`; the Node process replaces the startup shell process."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-multistage-l3-s1-q06",
      "topicId": "dk-multistage",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — Observatory asset service selects a diagnostic build target.\nconst dockerfile = `FROM node:22-bookworm-slim AS compile\nWORKDIR /srv/star-map\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\nFROM node:22-bookworm-slim AS verify\nCOPY --from=0 /srv/star-map/dist /check/numbered\nCOPY --from=compile /srv/star-map/dist /check/named\nCMD [\"node\",\"/check/named/main.cjs\"]\nFROM node:22-bookworm-slim AS release\nCOPY --from=compile /srv/star-map/dist /opt/map\nCMD [\"node\",\"/opt/map/main.cjs\"]`;\nconst build = 'docker build --target verify -t star-diagnostics .';\n// Named stages and prior-stage COPY references; no external images or stage inheritance.\nconst stages = dockerfile.split('\\n').filter(l => l.startsWith('FROM ')).map(l => l.split(' AS ')[1]);\nconst target = build.split(' ')[build.split(' ').indexOf('--target') + 1];\nconst section = dockerfile.split('FROM ').find(s => s.split('\\n')[0].endsWith(' AS ' + target));\nconst sources = [...section.matchAll(/COPY --from=(\\w+)/g)].map(([, ref]) => /^\\d+$/.test(ref) ? stages[Number(ref)] : ref);\nconsole.log('image-stage=' + target);\nconsole.log('sources=' + sources.join(','));",
      "partA": {
        "ask": "What two lines does the observatory helper print? Include the stage and the ordered source list.",
        "accepted": [
          "image-stage=verify\nsources=compile,compile"
        ]
      },
      "partB": {
        "ask": "For the observatory production image, what is the main benefit of copying built artifacts into a separate minimal runtime stage?",
        "options": [
          "It compresses application memory, reducing the running process heap without changing its settings.",
          "It preserves intermediate containers, reducing the storage required to debug deployed processes.",
          "It leaves build tools behind, reducing the runtime image size and its installed software attack surface.",
          "It merges development packages, reducing the need to maintain a separate runtime dependency list."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the helper determines the diagnostic image stage and the sources of its copies.",
        "keyPoints": [
          "The build command selects `verify` with `--target`.",
          "`compile` is stage index `0`.",
          "The selected section has two `COPY --from` references.",
          "The later `release` stage is not the selected image."
        ],
        "modelAnswer": "The helper collects the stage names in Dockerfile order and reads `--target verify` from the command. It then inspects the `verify` stage instead of the final `release` stage. The numeric reference `0` resolves to `compile`, and the named reference also selects `compile`. This produces the selected stage and two matching source names."
      }
    },
    {
      "id": "dk-ports-l3-s1-q07",
      "topicId": "dk-ports",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — Aquarium admission dashboard host-access review.\nconst dockerfile = `FROM node:22-bookworm-slim\nWORKDIR /srv/reef\nCOPY reef.cjs ./\nEXPOSE 4600\nCMD [\"node\",\"reef.cjs\"]`;\nconst runs = [\n  'docker run --name reef-preview reef-dashboard:rc',\n  'docker run --name reef-published -p 127.0.0.1:8088:4600 reef-dashboard:rc'\n];\n// Explicit IPv4 -p mappings on bridge networking; no -P, host mode, or direct routing.\n// Assume the application listens on 0.0.0.0:4600 and local firewall rules allow access.\nfunction hostURL(run) {\n  const words = run.split(' '), index = words.indexOf('-p');\n  const port = dockerfile.match(/^EXPOSE (\\d+)$/m)[1];\n  if (index < 0) return 'not-published';\n  const [ip, host, container] = words[index + 1].split(':');\n  return container === port ? 'http://' + ip + ':' + host : 'wrong-target';\n}\nfor (const run of runs) console.log(hostURL(run));",
      "partA": {
        "ask": "On the host, which access result does the aquarium helper report for each command? Give both lines in command order.",
        "accepted": [
          "not-published\nhttp://127.0.0.1:8088"
        ]
      },
      "partB": {
        "ask": "A separate database runs on the developer’s host under Docker Desktop. Which hostname should the dashboard normally use to reach that host service?",
        "options": [
          "Use `host.docker.internal`; Docker Desktop resolves it to an internal address for the host.",
          "Use `localhost`; the container loopback interface refers to the developer host network namespace.",
          "Use the image name; Docker Desktop registers image names as aliases for host database services.",
          "Use `0.0.0.0`; the wildcard listener address identifies the host from the container network."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-env-l3-s1-q08",
      "topicId": "dk-env",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — Tailor booking service builds a public release marker.\nconst dockerfile = `FROM node:22-bookworm-slim\nWORKDIR /srv/fittings\nARG RELEASE_CHANNEL=preview\nENV NODE_ENV=production\nCOPY fitting.cjs ./\nRUN printf '%s' \"$RELEASE_CHANNEL\" > channel.txt\nCMD [\"node\",\"fitting.cjs\"]`;\nconst command = 'docker build --build-arg RELEASE_CHANNEL=approved -t fitting-api:rc .';\n// Single-stage literal ARG/ENV assignments; no variable expansion in ENV or runtime overrides.\nconst args = {}, env = {};\nconst override = command.match(/--build-arg (\\w+)=(\\S+)/);\nfor (const line of dockerfile.split('\\n')) {\n  const match = line.match(/^(ARG|ENV) (\\w+)=(\\S+)$/);\n  if (!match) continue;\n  const [, op, key, value] = match;\n  if (op === 'ARG') args[key] = override?.[1] === key ? override[2] : value;\n  else env[key] = value;\n}\nconsole.log('build-marker=' + args.RELEASE_CHANNEL);\nconsole.log('runtime-channel=' + (env.RELEASE_CHANNEL ?? '<unset>'));\nconsole.log('runtime-mode=' + env.NODE_ENV);",
      "partA": {
        "ask": "What three lines does the tailor service helper print? Include the literal placeholder if a variable is absent.",
        "accepted": [
          "build-marker=approved\nruntime-channel=<unset>\nruntime-mode=production"
        ]
      },
      "partB": {
        "ask": "The tailor needs a database password that can rotate without rebuilding the image. Which approach best meets that need?",
        "options": [
          "Set the password with an image `ENV`; rotating the image tag supplies a fresh secret to deployed containers.",
          "Mount a runtime secret file; the deployment supplies credentials without baking them into the image.",
          "Set the password with a default `ARG`; build metadata provides a protected store for deployment credentials.",
          "Copy credentials and delete them later; removing the file from a later layer protects the earlier contents."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-volumes-l3-s1-q09",
      "topicId": "dk-volumes",
      "set": 1,
      "environment": "node",
      "code": "// .cjs — Bicycle rental Compose file fails validation before startup.\nconst { parse } = require('yaml');\nconst compose = `services:\n  rental-web:\n    image: rental-web:rc\n    volumes:\n      - ./rental-src:/srv/rental\n      - rental-deps:/srv/rental/node_modules\n  rental-store:\n    image: postgres:17\n    volumes:\n      - rental-data:/var/lib/postgresql/data\nvolumes:\n  rental-data: {}\n  rental-dependencies: {}`;\n// Unix short mounts with explicit sources; no anonymous mounts or variable interpolation.\nconst config = parse(compose), declared = config.volumes;\nconst missing = new Set();\nfor (const service of Object.values(config.services)) {\n  for (const mount of service.volumes) {\n    const source = mount.split(':')[0];\n    const bind = source.startsWith('/') || source.startsWith('./') || source.startsWith('../');\n    if (!bind && !(source in declared)) missing.add(source);\n  }\n}\nconsole.log('undefined-volumes=' + [...missing].sort().join(','));\nconsole.log('declared-but-unused=' + Object.keys(declared).filter(n => !compose.includes('- ' + n + ':')).join(','));",
      "partA": {
        "ask": "What two findings does the bicycle rental helper print? Give both lines exactly.",
        "accepted": [
          "undefined-volumes=rental-deps\ndeclared-but-unused=rental-dependencies"
        ]
      },
      "partB": {
        "ask": "After the mount declaration is fixed, which backup plan protects the rental database data?",
        "options": [
          "Use database-aware backups of volume data; test restoration separately from rebuilding the service image.",
          "Export the service image regularly; image exports include the data stored in attached named volumes.",
          "Commit the database container regularly; container commits capture attached database volume contents.",
          "Save the Compose file regularly; volume declarations contain the stored database records for recreation."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why this rental configuration fails the mount audit and how to repair the declaration.",
        "keyPoints": [
          "`./rental-src` is a bind source, so it needs no top-level volume.",
          "`rental-deps` and `rental-data` are named volume sources.",
          "`rental-deps` is missing while `rental-dependencies` is unused.",
          "Make the dependency source and the top-level declaration agree."
        ],
        "modelAnswer": "The helper parses the services and examines the source of each mount. It treats `./rental-src` as a bind mount and checks named sources against the top-level volume names. `rental-data` is declared, but `rental-deps` is not, while `rental-dependencies` is unused. Rename the dependency declaration or its service reference so the two names match."
      }
    },
    {
      "id": "dk-compose-l3-s1-q10",
      "topicId": "dk-compose",
      "set": 1,
      "environment": "node",
      "code": "// .cjs — Tea shop reset rehearsal with a shared external archive.\nconst { parse } = require('yaml');\nconst compose = `name: teahouse\nservices:\n  infusion:\n    image: infusion-api:rc\n    volumes:\n      - brew-state:/srv/state\n      - tea-archive:/srv/archive\nvolumes:\n  brew-state: {}\n  tea-archive:\n    external: true`;\n// Existing declared named volumes; no anonymous volumes or explicit name overrides.\nconst config = parse(compose);\nfunction removed(command) {\n  if (!command.split(' ').includes('-v')) return [];\n  return Object.entries(config.volumes).filter(([, v]) => !v.external)\n    .map(([name]) => config.name + '_' + name).sort();\n}\nfor (const command of ['docker compose down', 'docker compose down -v']) {\n  console.log('removed-volumes=' + (removed(command).join(',') || '<none>'));\n}",
      "partA": {
        "ask": "What two volume-removal lines does the tea shop helper print, in command order?",
        "accepted": [
          "removed-volumes=<none>\nremoved-volumes=teahouse_brew-state"
        ]
      },
      "partB": {
        "ask": "The tea shop adds a database dependency. What does the short `depends_on` list promise during startup?",
        "options": [
          "It checks database logins; a successful authentication attempt releases dependent application containers.",
          "It shares service processes; the application can directly wait for the database process to accept work.",
          "It configures database recovery; failed initial queries trigger another database initialization cycle.",
          "It sequences service starts; database readiness still needs a health condition or application retry logic."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-networks-l3-s1-q11",
      "topicId": "dk-networks",
      "set": 1,
      "environment": "node",
      "code": "// .cjs — Cinema booking API reaches the wrong database endpoint.\nconst { parse } = require('yaml');\nconst compose = `services:\n  usher:\n    image: usher-api:rc\n    environment:\n      DATABASE_URL: postgres://localhost:5544/screenings\n  screenings-db:\n    image: postgres:17\n    environment:\n      POSTGRES_DB: screenings\n    ports:\n      - \"5544:5432\"`;\n// Default Compose bridge, ready database, no DB in the API container; no custom DNS.\nconst config = parse(compose);\nconst supplied = new URL(config.services.usher.environment.DATABASE_URL);\nconst database = 'screenings-db';\nconst [, internal] = config.services[database].ports[0].split(':');\nconsole.log('supplied=' + (supplied.hostname === 'localhost' ? 'wrong-container-loopback' : 'service-endpoint'));\nsupplied.hostname = database;\nsupplied.port = internal;\nconsole.log('repair=' + supplied.href);",
      "partA": {
        "ask": "What two lines does the cinema helper print? Include the complete repaired connection URL.",
        "accepted": [
          "supplied=wrong-container-loopback\nrepair=postgres://screenings-db:5432/screenings"
        ]
      },
      "partB": {
        "ask": "A separate Compose project cannot resolve the cinema service by name. What configuration supports deliberate communication between the projects?",
        "options": [
          "Give the projects matching image tags; DNS joins services that use the same tagged image content.",
          "Attach the services to a shared external network; DNS discovery then uses that common network scope.",
          "Give the projects matching exposed ports; DNS groups services by their advertised container ports.",
          "Give the services matching volume names; DNS associates network peers through shared volume metadata."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-registry-l3-s1-q12",
      "topicId": "dk-registry",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — Pottery checkout registry review after a candidate tag is reused.\nconst commands = `docker tag kiln-checkout:build41 kiln-checkout:candidate\ndocker tag kiln-checkout:candidate kiln-checkout:production\ndocker tag kiln-checkout:build42 kiln-checkout:candidate`;\nconst registry = new Map([\n  ['kiln-checkout:build41', 'sha256:' + 'c'.repeat(64)],\n  ['kiln-checkout:build42', 'sha256:' + 'd'.repeat(64)]\n]);\n// Identical manifests pushed after each local tag command; no manifest conversion or rebuild.\nfor (const line of commands.split('\\n')) {\n  const [, , source, target] = line.split(' ');\n  registry.set(target, registry.get(source));\n}\nconst production = registry.get('kiln-checkout:production');\nconst same = [...registry].filter(([, digest]) => digest === production)\n  .map(([tag]) => tag.split(':')[1]).sort();\nconsole.log('production-aliases=' + same.join(','));\nconsole.log('candidate-matches=' + (registry.get('kiln-checkout:candidate') === production));",
      "partA": {
        "ask": "The pottery team assumes the current candidate identifies the deployed build. What does the registry review helper print? Give both lines.",
        "accepted": [
          "production-aliases=build41,production\ncandidate-matches=false"
        ]
      },
      "partB": {
        "ask": "What credential policy best limits the impact of a compromised deployment machine that needs to pull this private image?",
        "options": [
          "Use a registry administrator credential; broad access simplifies pull retries during service recovery.",
          "Use a repository write credential; publishing permission is required to retrieve private image layers.",
          "Use a repository-scoped read credential; deployment pulls need no permission to replace published images.",
          "Use the CI maintainer credential; sharing build access also provides the necessary deployment isolation."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the pottery tag operations lead to the two review findings.",
        "keyPoints": [
          "The first assignment points `candidate` to `build41`.",
          "`production` receives that image reference.",
          "Moving `candidate` to `build42` does not move `production`.",
          "The sorted alias list includes `build41` and `production`."
        ],
        "modelAnswer": "The helper first assigns the `build41` digest to `candidate`. It then assigns that digest to `production`. The last command moves `candidate` to `build42`, leaving `production` on the original digest. Sorting the references to the production digest gives `build41,production`, and the candidate comparison is false."
      }
    },
    {
      "id": "dk-health-l3-s1-q13",
      "topicId": "dk-health",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — Orchard pricing API warm-up health timeline.\nconst dockerfile = `FROM node:22-bookworm-slim\nWORKDIR /srv/harvest\nCOPY harvest.cjs probe.cjs ./\nHEALTHCHECK --start-period=20s --interval=5s --retries=3 CMD node probe.cjs\nCMD [\"node\",\"harvest.cjs\"]`;\n// Supplied completion times and exit codes; probes are instant and the process stays running.\n// Models startup grace, early success, and consecutive failures; no timeout scheduling.\nconst start = Number(dockerfile.match(/--start-period=(\\d+)s/)[1]);\nconst retries = Number(dockerfile.match(/--retries=(\\d+)/)[1]);\nconst results = [[5, 1], [10, 0], [15, 1], [20, 1], [25, 1]];\nlet started = false, failures = 0, health = 'starting';\nfor (const [seconds, exit] of results) {\n  if (exit === 0) {\n    started = true; failures = 0; health = 'healthy';\n  } else if (started || seconds >= start) {\n    failures++;\n    if (failures >= retries) health = 'unhealthy';\n  }\n}\nconsole.log('health=' + health);\nconsole.log('counted-failures=' + failures);",
      "partA": {
        "ask": "What two lines does the orchard helper print after the complete probe sequence?",
        "accepted": [
          "health=unhealthy\ncounted-failures=3"
        ]
      },
      "partB": {
        "ask": "The orchard needs unattended recovery when probes fail while the main process remains running. Which design addresses that requirement?",
        "options": [
          "Use `restart: on-failure` by itself; failed probe processes trigger the main container restart policy.",
          "Use a supervisor that reacts to health status; it can replace unhealthy instances while handling traffic.",
          "Add a second `HEALTHCHECK` instruction; independent probes act as a built-in container recovery supervisor.",
          "Increase the health check timeout; a longer probe deadline replaces running instances after failed checks."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-security-l3-s1-q14",
      "topicId": "dk-security",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — Print shop's supposedly frozen base-image inventory.\nconst dockerfile = `FROM node:22-bookworm-slim AS press-build\nWORKDIR /srv/press\nCOPY package*.json ./\nRUN npm ci\nFROM node:22.14.0 AS press-test\nCOPY --from=press-build /srv/press /srv/press\nFROM node:22-bookworm-slim@sha256:eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee AS press-runtime\nWORKDIR /srv/press\nCOPY press.cjs ./\nCMD [\"node\",\"press.cjs\"]`;\n// Reference-format audit; supplied digest is illustrative, not fetched or verified.\n// FROM uses image references with AS names; no ARG substitutions or stage inheritance.\nfor (const line of dockerfile.split('\\n')) {\n  if (!line.startsWith('FROM ')) continue;\n  const [, image, , stage] = line.split(' ');\n  const pinned = /@sha256:[a-f0-9]{64}$/.test(image);\n  console.log(stage + '=' + (pinned ? 'digest-pinned' : 'mutable-reference'));\n}",
      "partA": {
        "ask": "The print shop expects version labels to freeze its builds. What three audit lines does the helper print?",
        "accepted": [
          "press-build=mutable-reference\npress-test=mutable-reference\npress-runtime=digest-pinned"
        ]
      },
      "partB": {
        "ask": "A print preview container also mounts the host Docker socket. Why is that a serious security concern?",
        "options": [
          "Daemon API access can grant broad host control; restrict access instead of treating the socket as ordinary data.",
          "The socket stores registry credentials as files; mounting it copies saved passwords into the container filesystem.",
          "The socket disables host firewall rules; mounting it makes published application ports reachable from the internet.",
          "The socket bundles host kernel modules; mounting it loads those modules into a separate container kernel."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-debug-l3-s1-q15",
      "topicId": "dk-debug",
      "set": 1,
      "environment": "node",
      "code": "// .mjs — Travel itinerary worker finishes successfully but does no work.\nconst dockerfile = `FROM node:22-bookworm-slim\nWORKDIR /srv/routes\nCOPY route-worker.cjs ./\nCMD [\"node\",\"--check\",\"route-worker.cjs\"]`;\nconst samples = [\n  { Status: 'running', ExitCode: 0 },\n  { Status: 'exited', ExitCode: 0 }\n];\n// Explicit Node exec CMD and observed state; no inherited entrypoint or restart loop.\n// Node --check validates syntax without executing the worker body.\nfunction diagnose(text, states) {\n  const cmd = JSON.parse(text.split('\\n').find(l => l.startsWith('CMD ')).slice(4));\n  const final = states.at(-1);\n  const check = cmd[0] === 'node' && cmd.includes('--check');\n  return [\n    'final=' + final.Status + ':' + final.ExitCode,\n    'reason=' + (check && final.ExitCode === 0 ? 'syntax-check-completed' : 'inspect-further'),\n    'worker-executed=' + !check\n  ];\n}\nconsole.log(diagnose(dockerfile, samples).join('\\n'));",
      "partA": {
        "ask": "What three diagnostic lines does the travel helper print? Preserve the boolean spelling.",
        "accepted": [
          "final=exited:0\nreason=syntax-check-completed\nworker-executed=false"
        ]
      },
      "partB": {
        "ask": "After fixing startup, the travel team wants request messages visible through `docker logs`. Which application logging change supports that workflow?",
        "options": [
          "Write request messages to the image build output; runtime log retrieval includes the earlier build transcript.",
          "Write request messages to a file under `/tmp`; runtime log retrieval scans temporary application files.",
          "Write request messages to standard output or error; supported logging drivers collect those process streams.",
          "Write request messages to a Dockerfile label; runtime log retrieval streams changes to container metadata."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the travel helper distinguishes a successful syntax check from a running worker.",
        "keyPoints": [
          "The helper parses the explicit `CMD` array.",
          "`node --check` checks syntax without executing the program.",
          "The final observation is `exited` with exit code `0`.",
          "A successful exit does not prove that worker tasks ran."
        ],
        "modelAnswer": "The helper parses `CMD` and notices the `--check` argument to `node`. That mode validates the source syntax without executing the worker body. The last state observation is `exited` with exit code `0`, so the helper identifies a completed syntax check. Running the worker requires a normal execution command, and successful syntax validation does not demonstrate that its tasks ran."
      }
    },
    {
      "id": "dk-containers-l3-s2-q01",
      "topicId": "dk-containers",
      "set": 2,
      "environment": "node",
      "code": "// Run as CommonJS with Node 22+.\nconst assert = require('node:assert/strict');\nconst plan = `docker run -d --name brioche-a bakery-api:7\ndocker run -d --name brioche-b bakery-api:7\ndocker stop brioche-a\ndocker start brioche-a\ndocker run -d --name brioche-c bakery-api:7`;\nconst containers = new Map();\n// Successful unquoted commands shown here; no exits, pulls or restart policies.\nfunction apply(line) {\n  const words = line.split(' '), action = words[1];\n  if (action === 'run') {\n    const name = words[words.indexOf('--name') + 1];\n    assert(!containers.has(name));\n    containers.set(name, { image: words.at(-1), running: true });\n  } else containers.get(words[2]).running = action === 'start';\n}\nplan.split('\\n').forEach(apply);\nconst items = [...containers.values()];\nconsole.log('images=' + new Set(items.map(c => c.image)).size);\nconsole.log('containers=' + items.length);\nconsole.log('running=' + items.filter(c => c.running).length);",
      "partA": {
        "ask": "A bakery restarts one API replica while adding another. What does this print? Give the three lines in order.",
        "accepted": [
          "images=1\ncontainers=3\nrunning=3"
        ]
      },
      "partB": {
        "ask": "The bakery wants replicas to share uploaded invoices. Which storage choice fits that requirement?",
        "options": [
          "Store invoices in the image configuration so replicas share updates through their image reference.",
          "Store invoices in a writable layer so replicas share updates through their common image layers.",
          "Store invoices in shared storage so replicas can read updates through an explicitly mounted location.",
          "Store invoices in build arguments so replicas receive updates through their existing build metadata."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-run-l3-s2-q02",
      "topicId": "dk-run",
      "set": 2,
      "environment": "node",
      "code": "// Run as CommonJS with Node 22+.\nconst assert = require('node:assert/strict');\nconst commands = `docker run --rm --name ticket-import ticket-job:4\ndocker run --name ticket-audit ticket-job:4`;\n// Unquoted foreground runs that have finished; no volumes or logging drivers modeled.\nfunction retained(text, exitCodes) {\n  return text.split('\\n').flatMap((line, i) => {\n    const args = line.split(' ');\n    assert.equal(exitCodes.length, 2);\n    const name = args[args.indexOf('--name') + 1];\n    return args.includes('--rm') ? [] : [{ name, exit: exitCodes[i] }];\n  });\n}\nconst remaining = retained(commands, [1, 0]);\nconsole.log(remaining.map(c => c.name + ':exited:' + c.exit).join('\\n'));\nconsole.log('inspectable=' + remaining.length);",
      "partA": {
        "ask": "A ticket desk wants to inspect both jobs after completion, including the failed import. What does this retention helper print? Give both lines.",
        "accepted": [
          "ticket-audit:exited:0\ninspectable=1"
        ]
      },
      "partB": {
        "ask": "The ticket desk also needs failure logs after cleanup. Which operational change addresses that need?",
        "options": [
          "Send process output to a durable logging service before removing finished job containers.",
          "Add a terminal allocation to scheduled job runs to retain their output after container removal.",
          "Tag the job image after completion to include process output in its image configuration.",
          "Publish a diagnostic port during job runs to preserve process output after their exit."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-node-image-l3-s2-q03",
      "topicId": "dk-node-image",
      "set": 2,
      "environment": "node",
      "code": "// Run as CommonJS with Node 22+.\nconst { posix } = require('node:path');\nconst dockerfile = `FROM node:22-alpine\nWORKDIR /srv/catalog\nCOPY package.json ./\nCOPY package-lock.json ./\nRUN npm ci --omit=dev\nWORKDIR worker\nCOPY index.cjs ./\nCMD [\"node\", \"index.cjs\"]`;\n// One-file COPY destinations ending in / and literal WORKDIR; no variables or stages.\nfunction copiedPaths(text) {\n  let cwd = '/';\n  const files = [];\n  for (const line of text.split('\\n')) {\n    const [op, src, dest] = line.split(' ');\n    if (op === 'WORKDIR') cwd = posix.resolve(cwd, src);\n    if (op === 'COPY') files.push(posix.resolve(cwd, dest, posix.basename(src)));\n  }\n  return [cwd, files.at(-1)];\n}\nconsole.log(copiedPaths(dockerfile).join('\\n'));",
      "partA": {
        "ask": "A library worker uses a nested working directory. What does this print? Give the final working directory and last copied file path, one per line.",
        "accepted": [
          "/srv/catalog/worker\n/srv/catalog/worker/index.cjs"
        ]
      },
      "partB": {
        "ask": "The library requires dependency installation to fail when the manifest and lockfile disagree. Which build approach fits?",
        "options": [
          "Use `npm install` and discard the lockfile, allowing the registry to select compatible releases.",
          "Use `npm update` and retain the lockfile, allowing the build to advance compatible releases.",
          "Use `npm install --package-lock-only`, recording dependency choices without installing runtime packages.",
          "Use `npm ci` with the committed dependency lockfile, rejecting manifest drift during the image build."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `copiedPaths` derives both printed paths.",
        "keyPoints": [
          "`WORKDIR /srv/catalog` establishes an absolute directory.",
          "`WORKDIR worker` resolves relative to the previous directory.",
          "`COPY index.cjs ./` uses the current destination directory."
        ],
        "modelAnswer": "The helper begins at the filesystem root and then applies `WORKDIR /srv/catalog`. The relative `WORKDIR worker` changes the directory to `/srv/catalog/worker`. It resolves the destination of `COPY index.cjs ./` against that directory and appends the source basename. It prints `/srv/catalog/worker` followed by `/srv/catalog/worker/index.cjs`."
      }
    },
    {
      "id": "dk-cache-l3-s2-q04",
      "topicId": "dk-cache",
      "set": 2,
      "environment": "node",
      "code": "// Run as CommonJS with Node 22+.\nconst assert = require('node:assert/strict');\nconst before = `FROM node:22-alpine\nWORKDIR /opt/roastery\nCOPY package.json package-lock.json ./\nRUN npm ci\nCOPY src ./src\nRUN npm run bundle\nCMD [\"node\", \"src/main.cjs\"]`;\nconst after = before.replace('RUN npm ci', 'RUN npm ci --omit=dev');\n// Linear stage, unchanged base/context, existing cache; no mounts or remote cache.\nfunction rebuiltLayers(oldText, newText) {\n  const oldLines = oldText.split('\\n'), newLines = newText.split('\\n');\n  assert.equal(oldLines.length, newLines.length);\n  const first = newLines.findIndex((line, i) => line !== oldLines[i]);\n  return newLines.filter((line, i) => first >= 0 && i >= first && /^(RUN|COPY|ADD) /.test(line));\n}\nconsole.log(rebuiltLayers(before, after).join('\\n'));",
      "partA": {
        "ask": "A coffee roastery expects a dependency flag edit to leave its later build work cached. What does the helper print as rebuilt filesystem instructions? Give all lines in order.",
        "accepted": [
          "RUN npm ci --omit=dev\nCOPY src ./src\nRUN npm run bundle"
        ]
      },
      "partB": {
        "ask": "The roastery also wants faster package downloads on clean dependency installs. Which change addresses that separate cost?",
        "options": [
          "Place package archives in an image label so the package manager can read them during installation.",
          "Mount a build cache at the package download directory so fetched package archives can be reused.",
          "Set the runtime restart policy so failed dependency downloads can resume during image creation.",
          "Publish the package manager port so the builder can recover archives from stopped containers."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-cmd-entrypoint-l3-s2-q05",
      "topicId": "dk-cmd-entrypoint",
      "set": 2,
      "environment": "node",
      "code": "// Run as CommonJS with Node 22+.\nconst assert = require('node:assert/strict');\nconst dockerfile = `FROM node:22-alpine\nWORKDIR /srv/dispatch\nCOPY courier.cjs ./\nENTRYPOINT [\"node\", \"courier.cjs\"]\nCMD [\"--region\", \"west\"]\nCMD [\"--region\", \"north\"]`;\n// JSON exec forms in one stage; no inherited settings, shell forms or entrypoint override.\nfunction argv(text, override) {\n  let entry = [], cmd = [];\n  for (const line of text.split('\\n')) {\n    if (line.startsWith('ENTRYPOINT ')) entry = JSON.parse(line.slice(11));\n    if (line.startsWith('CMD ')) cmd = JSON.parse(line.slice(4));\n  }\n  assert(Array.isArray(override));\n  return [...entry, ...(override.length ? override : cmd)].join(' ');\n}\nconsole.log(argv(dockerfile, []));\nconsole.log(argv(dockerfile, ['--once']));",
      "partA": {
        "ask": "A courier image has two command defaults and a one-off run override. What does this print? Give both command lines in order.",
        "accepted": [
          "node courier.cjs --region north\nnode courier.cjs --once"
        ]
      },
      "partB": {
        "ask": "The courier service must finish in-flight work on shutdown. Which signal-handling design supports that goal?",
        "options": [
          "Use a shell wrapper without `exec` so the application acquires the shell process identifier.",
          "Run the app as the container main process and handle `SIGTERM` to drain its pending work.",
          "Handle shutdown during image building so the resulting image records completed deliveries.",
          "Allocate a terminal to route shutdown requests into the application as regular input."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-multistage-l3-s2-q06",
      "topicId": "dk-multistage",
      "set": 2,
      "environment": "node",
      "code": "// Run as CommonJS with Node 22+.\nconst assert = require('node:assert/strict');\nconst dockerfile = `FROM node:22-alpine AS exhibit-build\nWORKDIR /build\nCOPY . .\nRUN npm ci && npm run build\nFROM node:22-alpine AS exhibit-runtime\nWORKDIR /app\nCOPY --from=exhibit-build /build/dist/server.cjs /app/server.cjs\nCMD [\"node\", \"/app/server.cjs\"]`;\nconst built = new Set(['/build/dist/server.cjs', '/build/dist/gallery.css']);\n// Explicit absolute single-file cross-stage copies; runtime base has no /app files.\nfunction runtimeFiles(text) {\n  const finalStage = text.slice(text.lastIndexOf('FROM '));\n  const result = new Set();\n  for (const line of finalStage.split('\\n')) {\n    if (!line.startsWith('COPY --from=exhibit-build ')) continue;\n    const [, , src, dest] = line.split(' ');\n    assert(built.has(src));\n    result.add(dest);\n  }\n  return result;\n}\nconst files = runtimeFiles(dockerfile);\nfor (const path of ['/app/server.cjs', '/app/gallery.css']) {\n  console.log(path + ':' + (files.has(path) ? 'present' : 'absent'));\n}",
      "partA": {
        "ask": "A museum server expects its stylesheet beside the server file at runtime. What does this artifact helper print? Give both lines.",
        "accepted": [
          "/app/server.cjs:present\n/app/gallery.css:absent"
        ]
      },
      "partB": {
        "ask": "The museum expects more build stages to be inserted later. Which reference style best preserves maintainability?",
        "options": [
          "Reference a numeric stage index so inserting an earlier stage updates the reference target.",
          "Reference the final image tag so inserting an earlier stage refreshes local build artifacts.",
          "Reference a runtime container name so inserting an earlier stage preserves its build directory.",
          "Reference a descriptive stage name so inserting an earlier stage does not shift its identity."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `runtimeFiles` exposes the missing asset and how to fix the image.",
        "keyPoints": [
          "The final `FROM` starts a fresh stage.",
          "`built` contains two build outputs.",
          "The cross-stage `COPY` selects the server file alone.",
          "Copy `gallery.css` to `/app/gallery.css` as well."
        ],
        "modelAnswer": "The helper reads the stage beginning at the final `FROM` and starts with no application files. It checks the explicit cross-stage `COPY` against `built` and records `/app/server.cjs`. There is no instruction copying `gallery.css`, so `/app/gallery.css` is absent. Add a cross-stage copy for that stylesheet or copy the complete output directory to `/app`."
      }
    },
    {
      "id": "dk-ports-l3-s2-q07",
      "topicId": "dk-ports",
      "set": 2,
      "environment": "node",
      "code": "// Run as CommonJS with Node 22+.\nconst assert = require('node:assert/strict');\nconst command = `docker run -d --name clinic-preview -p 127.0.0.1:8181:3000 clinic-ui:9`;\nconst probes = [{ name: 'host-browser', local: true }, { name: 'lan-browser', local: false }];\n// Docker Engine 28+, IPv4 bridge publishing; no proxies, direct routes or firewall overrides.\nfunction publishedAccess(text, local) {\n  const words = text.split(' ');\n  const [address, hostPort, containerPort] = words[words.indexOf('-p') + 1].split(':');\n  assert.equal(containerPort, '3000');\n  const allowed = address === '0.0.0.0' || (address === '127.0.0.1' && local);\n  return allowed ? 'allowed:' + hostPort : 'blocked';\n}\nfor (const probe of probes) {\n  console.log(probe.name + '=' + publishedAccess(command, probe.local));\n}",
      "partA": {
        "ask": "A clinic preview server listens on `0.0.0.0:3000` inside its container, but a colleague cannot reach the host publication from the LAN. What does this print? Give both probe lines.",
        "accepted": [
          "host-browser=allowed:8181\nlan-browser=blocked"
        ]
      },
      "partB": {
        "ask": "A reviewer suggests adding `EXPOSE 3000` to document the clinic image. What does that instruction contribute?",
        "options": [
          "It records an intended container port, giving operators metadata about the application interface.",
          "It reserves a host port for the image, reducing conflicts when several preview containers run.",
          "It permits inbound traffic through the host firewall, allowing browsers to reach the application.",
          "It changes the application listening address, making its server bind to the container interface."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-env-l3-s2-q08",
      "topicId": "dk-env",
      "set": 2,
      "environment": "node",
      "code": "// Run as CommonJS with Node 22+.\nconst assert = require('node:assert/strict');\nconst dockerfile = `FROM node:22-alpine\nWORKDIR /srv/orchard\nARG HARVEST_ZONE=trial\nENV NODE_ENV=production\nCOPY . .\nRUN npm ci && npm run build\nCMD [\"node\", \"harvest.cjs\"]`;\nconst command = `docker build --build-arg HARVEST_ZONE=coastal -t orchard-api:6 .`;\n// One declared literal ARG and one literal ENV; no substitution or base-image variables.\nfunction environments(text, cli) {\n  const declaration = text.split('\\n').find(l => l.startsWith('ARG ')).slice(4).split('=');\n  const words = cli.split(' '), supplied = words[words.indexOf('--build-arg') + 1].split('=');\n  assert.equal(supplied[0], declaration[0]);\n  const runtime = Object.fromEntries(text.split('\\n').filter(l => l.startsWith('ENV ')).map(l => l.slice(4).split('=')));\n  return [supplied[1], runtime[declaration[0]] ?? 'unset'];\n}\nconsole.log(environments(dockerfile, command).join('\\n'));",
      "partA": {
        "ask": "An orchard uses a nonsecret build setting without copying it into runtime configuration. What does this print? Give the build value and runtime value, one per line.",
        "accepted": [
          "coastal\nunset"
        ]
      },
      "partB": {
        "ask": "The orchard now needs a production database password that can rotate without rebuilding. Which design fits?",
        "options": [
          "Place the password in an image label and let deployment tooling read it from image metadata.",
          "Commit the password in a configuration file and copy that file into the production image.",
          "Mount a runtime secret file and let the service read its protected contents when it starts.",
          "Pass the password as a build argument and write it into the bundled service configuration."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-volumes-l3-s2-q09",
      "topicId": "dk-volumes",
      "set": 2,
      "environment": "node",
      "code": "// Run as CommonJS with Node 22+.\nconst assert = require('node:assert/strict');\nconst lifecycle = `docker run -d --name reef-loader -v reef-store:/data -v /scratch reef-job:2\ndocker stop reef-loader\ndocker rm -v reef-loader`;\n// Fresh named + anonymous volumes, no sharing; rm -v after stop, no pruning.\nfunction leftovers(text) {\n  const [run, , remove] = text.split('\\n');\n  const words = run.split(' '), volumes = [];\n  for (let i = 0; i < words.length; i++) {\n    if (words[i] !== '-v') continue;\n    const spec = words[++i].split(':');\n    volumes.push({ name: spec.length === 2 ? spec[0] : '(anonymous)', named: spec.length === 2 });\n  }\n  assert(remove.startsWith('docker rm '));\n  return volumes.filter(v => v.named || !remove.split(' ').includes('-v'));\n}\nconst left = leftovers(lifecycle);\nconsole.log('remaining=' + left.length);\nconsole.log(left.map(v => v.name).join(','));",
      "partA": {
        "ask": "A reef survey cleanup script expects to leave no volumes after removing its stopped loader. What does the helper print? Give both lines.",
        "accepted": [
          "remaining=1\nreef-store"
        ]
      },
      "partB": {
        "ask": "The reef team also needs recovery after accidental data deletion within a mounted volume. Which practice addresses that failure?",
        "options": [
          "Create tested backups outside the volume so recovery does not depend on its current contents.",
          "Keep a stopped container attached to the volume so its writable layer records deleted volume files.",
          "Tag the loader image after data collection so the tag includes changes made inside the volume.",
          "Set the volume name to a release identifier so earlier file contents remain attached to the name."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why `leftovers` reports a remaining volume and how to complete intentional cleanup.",
        "keyPoints": [
          "`reef-store:/data` declares a named volume.",
          "`/scratch` requests an anonymous volume.",
          "`docker rm -v` removes the anonymous volume, preserving the named volume.",
          "Explicitly remove unused `reef-store` when its data is no longer needed."
        ],
        "modelAnswer": "The helper parses `reef-store:/data` as a named volume and `/scratch` as an anonymous volume. After the container stops, `docker rm -v` removes its anonymous volume. The named `reef-store` survives, so the remaining count is one. When the survey data can be discarded and no container uses it, explicitly remove `reef-store` with `docker volume rm reef-store`."
      }
    },
    {
      "id": "dk-compose-l3-s2-q10",
      "topicId": "dk-compose",
      "set": 2,
      "environment": "node",
      "code": "// Run as CommonJS with Node 22+.\nconst { parse } = require('yaml');\nconst compose = `services:\n  loom-api:\n    image: loom-app:8\n    volumes: [\"loom-cache:/cache\", \"loom-archive:/archive\"]\nvolumes:\n  loom-cache: {}\n  loom-archive:\n    external: true`;\n// Declared named volumes in one project; no anonymous volumes or unrelated resources.\nfunction retainedVolumes(text, command) {\n  const config = parse(text), remove = command.split(' ').includes('-v');\n  return Object.entries(config.volumes).filter(([, v]) => v.external || !remove).map(([name]) => name).sort().join(',');\n}\nfor (const command of ['docker compose down', 'docker compose down -v']) {\n  console.log(retainedVolumes(compose, command));\n}",
      "partA": {
        "ask": "A textile service has a project cache and an existing external archive. Starting from the same deployed state for each command, what does this print? Give the two retained-volume lists in order.",
        "accepted": [
          "loom-archive,loom-cache\nloom-archive"
        ]
      },
      "partB": {
        "ask": "The textile service adds a database dependency. What does short-form `depends_on` provide for startup?",
        "options": [
          "It waits for successful database queries, while application retries handle later database connection failures.",
          "It restarts dependent applications after database recovery, while health checks update their readiness status.",
          "It shares the database network namespace, while service names distinguish connections to other dependencies.",
          "It orders dependency startup, while readiness needs a health check condition or application retry logic."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-networks-l3-s2-q11",
      "topicId": "dk-networks",
      "set": 2,
      "environment": "node",
      "code": "// Run as CommonJS with Node 22+.\nconst { parse } = require('yaml');\nconst compose = `services:\n  observatory-web:\n    image: star-web:3\n    networks: [sky-front]\n  observatory-api:\n    image: star-api:3\n    networks: [sky-front, sky-data]\n  observatory-db:\n    image: postgres:17\n    networks: [sky-vault]\nnetworks:\n  sky-front: {}\n  sky-data: {}\n  sky-vault: {}`;\n// Explicit bridge memberships; service-name connections, no published ports or extra routes.\nfunction reachable(services, source, target) {\n  return services[source].networks.some(n => services[target].networks.includes(n));\n}\nconst services = parse(compose).services;\nfor (const [source, target] of [['observatory-web', 'observatory-api'], ['observatory-api', 'observatory-db']]) {\n  console.log(source + '->' + target + ':' + reachable(services, source, target));\n}",
      "partA": {
        "ask": "An observatory API cannot reach its database by service name. What does this network helper print? Give both connection results in order.",
        "accepted": [
          "observatory-web->observatory-api:true\nobservatory-api->observatory-db:false"
        ]
      },
      "partB": {
        "ask": "During debugging, someone proposes using `localhost` for a database in another container. What does that address mean in the API container?",
        "options": [
          "It identifies the Compose project gateway, allowing connections to the project database container.",
          "It identifies the Docker host interface, allowing connections through the published database port.",
          "It identifies the API container loopback interface, requiring the database to listen within that namespace.",
          "It identifies the first declared dependency, allowing connections before service discovery completes."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-registry-l3-s2-q12",
      "topicId": "dk-registry",
      "set": 2,
      "environment": "node",
      "code": "// Run as CommonJS with Node 22+.\nconst assert = require('node:assert/strict');\nconst commands = `docker image tag lantern-api:build91 registry.example.test/lantern:qa\ndocker image tag lantern-api:build92 registry.example.test/lantern:prod\ndocker image tag lantern-api:build91 registry.example.test/lantern:prod`;\nconst ids = new Map([['lantern-api:build91', 'image-A'], ['lantern-api:build92', 'image-B']]);\n// Local tag aliases with existing sources; no builds, pushes or multi-platform manifests.\nfunction tag(line) {\n  const [, , , source, target] = line.split(' ');\n  assert(ids.has(source));\n  ids.set(target, ids.get(source));\n}\ncommands.split('\\n').forEach(tag);\nconst registryAliases = [...ids].filter(([name, id]) => name.startsWith('registry.example.test/') && id === 'image-A');\nconsole.log(registryAliases.map(([name]) => name).sort().join('\\n'));\nconsole.log('unique-images=' + new Set(ids.values()).size);",
      "partA": {
        "ask": "A lantern rental team retargets its local promotion aliases before pushing. What does this print? Give the sorted aliases and the final count line.",
        "accepted": [
          "registry.example.test/lantern:prod\nregistry.example.test/lantern:qa\nunique-images=2"
        ]
      },
      "partB": {
        "ask": "The team wants production deployments to select the exact reviewed registry artifact. Which reference approach fits?",
        "options": [
          "Use the `latest` tag because its conventional name identifies the most recently reviewed artifact.",
          "Use an image digest because its content identity lets deployments select the reviewed artifact.",
          "Use a branch tag because its moving reference preserves the image reviewed for previous commits.",
          "Use an omitted tag because the registry selects the artifact approved by the deployment environment."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `tag` changes aliases without creating more image identities.",
        "keyPoints": [
          "The two initial build references map to different image identities.",
          "`qa` is assigned `image-A`.",
          "`prod` moves from `image-B` to `image-A`.",
          "Local tagging does not perform a registry push or a build."
        ],
        "modelAnswer": "The map starts with two build references pointing to `image-A` and `image-B`. The first command assigns `qa` to `image-A`, and the second assigns `prod` to `image-B`. The third command replaces the `prod` alias with a reference to `image-A`, so the filtered aliases are `prod` and `qa`. The original reference to `image-B` remains, leaving two identities. These are local tag operations; no registry push or image build occurs."
      }
    },
    {
      "id": "dk-security-l3-s2-q13",
      "topicId": "dk-security",
      "set": 2,
      "environment": "node",
      "code": "// Run as CommonJS with Node 22+.\nconst { parse } = require('yaml');\nconst compose = `services:\n  prism-render:\n    image: prism-worker:5\n    user: \"10001:10001\"\n    cap_drop: [ALL]\n    volumes:\n      - type: bind\n        source: /var/run/docker.sock\n        target: /run/engine.sock\n        read_only: true\n      - type: volume\n        source: prism-results\n        target: /results\nvolumes:\n  prism-results: {}`;\n// Static exposure audit of explicit bind sources; does not test socket permissions or exploitability.\nfunction findings(config) {\n  return Object.entries(config.services).flatMap(([name, service]) =>\n    service.volumes.filter(v => v.type === 'bind' && v.source === '/var/run/docker.sock')\n      .map(v => name + ':daemon-socket:' + v.target));\n}\nconst found = findings(parse(compose));\nconsole.log('findings=' + found.length);\nconsole.log(found.join('\\n'));",
      "partA": {
        "ask": "A print studio mounts the Docker daemon socket under a different target path. What does this static audit print? Give both lines; a finding means exposure, not proof that socket access succeeds.",
        "accepted": [
          "findings=1\nprism-render:daemon-socket:/run/engine.sock"
        ]
      },
      "partB": {
        "ask": "The studio wants image inspection without giving the renderer direct daemon access. Which change best reduces that exposure?",
        "options": [
          "Rename the socket target and keep direct access, using its new path as the inspection boundary.",
          "Retain the socket and reduce CPU shares, using scheduler contention as the inspection boundary.",
          "Keep the socket on an internal network, using service discovery as the daemon authorization boundary.",
          "Replace the socket with a restricted inspection service, using explicit operations as the access boundary."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-debug-l3-s2-q14",
      "topicId": "dk-debug",
      "set": 2,
      "environment": "node",
      "code": "// Run as CommonJS with Node 22+.\nconst assert = require('node:assert/strict');\nconst dockerfile = `FROM node:22-alpine\nWORKDIR /srv/ferry\nCOPY package.json package-lock.json ./\nRUN npm ci --omit=dev\nCOPY sail.cjs migrate.cjs ./\nCMD [\"node\", \"migrate.cjs\"]`;\nconst tasks = { 'migrate.cjs': { completes: true, exitCode: 0 }, 'sail.cjs': { completes: false } };\n// Known task outcomes, exec CMD, no restart policy; no live processes are spawned.\nfunction status(text) {\n  const line = text.split('\\n').filter(l => l.startsWith('CMD ')).at(-1);\n  const [program, file] = JSON.parse(line.slice(4));\n  assert.equal(program, 'node');\n  const task = tasks[file];\n  return file + ':' + (task.completes ? 'exited:' + task.exitCode : 'running');\n}\nconsole.log('default=' + status(dockerfile));\nconsole.log('service=' + status(dockerfile.replace('migrate.cjs\"]', 'sail.cjs\"]')));",
      "partA": {
        "ask": "A ferry booking deployment stays stopped after successful migrations. Given the task outcomes in `tasks`, what does this print? Give both status lines.",
        "accepted": [
          "default=migrate.cjs:exited:0\nservice=sail.cjs:running"
        ]
      },
      "partB": {
        "ask": "Before changing the ferry deployment, an engineer needs the stopped container exit status and captured output. Which diagnostic pair fits?",
        "options": [
          "Use `docker exec` for state and `docker attach` for output from the stopped process.",
          "Use `docker image history` for state and `docker port` for captured process output.",
          "Use `docker inspect` for state and `docker logs` for captured process output.",
          "Use `docker stats` for exit status and `docker diff` for captured process output."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-ci-l3-s2-q15",
      "topicId": "dk-ci",
      "set": 2,
      "environment": "node",
      "code": "// Run as CommonJS with Node 22+.\nconst { parse } = require('yaml');\nconst workflow = String.raw`name: marionette-image\non: [push, pull_request]\njobs:\n  publish:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: docker/build-push-action@v7\n        with:\n          push: ${'$'}{{ github.event_name == 'pull_request' }}\n          tags: registry.example.test/marionette:check`;\nconst events = [{ name: 'pull_request', fork: true, credentials: false }, { name: 'push', fork: false, credentials: true }];\n// This equality expression only; assumed successful builds, credentials required by this private registry.\nfunction outcome(text, event) {\n  const expression = parse(text).jobs.publish.steps[0].with.push;\n  const match = expression.match(/github\\.event_name == '([^']+)'/);\n  if (!match) throw new Error('unsupported expression');\n  const push = event.name === match[1];\n  return push ? (event.credentials ? 'push-succeeds' : 'push-blocked:no-credentials') : 'build-without-push';\n}\nfor (const event of events) console.log(event.name + ':' + outcome(workflow, event));",
      "partA": {
        "ask": "A puppet theater intended to build fork pull requests without publication. Its private registry requires credentials, and both builds succeed. What does this helper print? Give both event results.",
        "accepted": [
          "pull_request:push-blocked:no-credentials\npush:build-without-push"
        ]
      },
      "partB": {
        "ask": "The theater also wants deployments to use the exact image tested earlier in CI. Which promotion design best supports that need?",
        "options": [
          "Promote the tested digest during deployment so the deployed content matches the verified artifact.",
          "Rebuild the release tag during deployment so updated base layers become part of the tested artifact.",
          "Pull the branch tag during deployment so later branch pushes supply the previously tested artifact.",
          "Select the newest registry tag during deployment so upload order identifies the tested artifact."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `outcome` evaluates the two events and how to repair publication gating.",
        "keyPoints": [
          "The workflow enables publication for `pull_request` through its equality expression.",
          "The fork event has no registry credentials in the supplied fixture.",
          "The `push` event does not satisfy the expression.",
          "Gate publication on trusted push events and scope registry credentials to that path."
        ],
        "modelAnswer": "The helper reads the publication expression and compares its event name with `pull_request`. The fork event matches, so it attempts publication, but the supplied fixture has no credentials and reports a blocked push. The `push` event fails that equality check and builds without publication despite having credentials. Change the gate to permit publication for trusted push events, restricting it to the intended release branch or tags. Keep registry credentials on that trusted publication path."
      }
    },
    {
      "id": "dk-images-l3-s3-q01",
      "topicId": "dk-images",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Bakery rollback audit; no registry access.\nconst deployment = `services:\n  oven:\n    image: ghcr.io/flour/oven:stable\n  proof:\n    image: ghcr.io/flour/oven:2.4\n  archive:\n    image: ghcr.io/flour/oven@sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa`;\n// Supports these valid tag/digest references; does not resolve manifests or platforms.\nfunction audit(text) {\n  const refs = [...text.matchAll(/image: (\\S+)/g)].map(m => m[1]);\n  return refs.map(ref => {\n    const pinned = /@sha256:[a-f0-9]{64}$/.test(ref);\n    return `${ref.split('/').at(-1).split(/[:@]/)[0]} ${pinned ? 'pinned' : 'movable'}`;\n  });\n}\nconsole.log(audit(deployment).join('\\n'));\n",
      "partA": {
        "ask": "The bakery expected both release references to support exact rollback. What does the audit print? Give the three lines in order.",
        "accepted": [
          "oven movable\noven movable\noven pinned"
        ]
      },
      "partB": {
        "ask": "After correcting the rollback references, the bakery needs vulnerability fixes. Which maintenance approach is appropriate?",
        "options": [
          "Retain the release reference and treat a successful pull as evidence of security updates.",
          "Retag the deployed image and treat its new release name as evidence of security updates.",
          "Review newer base content, rebuild the application, and test the replacement before deployment.",
          "Restart the running service and treat its fresh process as evidence of security updates."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-run-l3-s3-q02",
      "topicId": "dk-run",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Ticket desk worker termination simulation.\nconst dockerfile = `FROM node:22-alpine\nWORKDIR /ticket\nCOPY desk.cjs .\nSTOPSIGNAL SIGTERM\nCMD [\"node\", \"desk.cjs\"]`;\nconst command = `docker stop --timeout 4 ticket-desk`;\nconst worker = { exitsAfter: 7, lastWriteAt: 6 };\n// Models one Linux process with a fixed exit delay; no signal overrides or real clocks.\nfunction stop(text, cli, job) {\n  const signal = text.match(/^STOPSIGNAL (\\S+)/m)?.[1] ?? 'SIGTERM';\n  const grace = Number(cli.match(/--timeout (\\d+)/)[1]);\n  const events = [`0s ${signal}`];\n  if (job.exitsAfter > grace) events.push(`${grace}s SIGKILL`);\n  events.push(`receipt ${job.lastWriteAt <= Math.min(grace, job.exitsAfter) ? 'saved' : 'lost'}`);\n  return events.join('\\n');\n}\nconsole.log(stop(dockerfile, command, worker));\n",
      "partA": {
        "ask": "The ticket desk waits to save a receipt during shutdown. What does this simulated stop print? Give all three lines.",
        "accepted": [
          "0s SIGTERM\n4s SIGKILL\nreceipt lost"
        ]
      },
      "partB": {
        "ask": "Beyond tuning the grace period, which application change best reduces lost work during a planned shutdown?",
        "options": [
          "Stop accepting work on shutdown and await pending writes before exiting.",
          "Keep accepting work on shutdown and buffer outstanding writes in process memory.",
          "Run another background process and leave outstanding writes in its local queue.",
          "Mark the worker as detached and rely on terminal closure to finish writes."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-dockerfile-l3-s3-q03",
      "topicId": "dk-dockerfile",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Library image with a legacy command left in the file.\nconst dockerfile = `FROM node:22-alpine\nWORKDIR /catalog\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY catalog.cjs migrate.cjs ./\nCMD [\"node\", \"migrate.cjs\"]\nUSER node\nCMD [\"node\", \"catalog.cjs\", \"--readonly\"]`;\n// Reads one-line exec CMD instructions; no ENTRYPOINT or inherited defaults.\nfunction command(text, args) {\n  const defaults = text.split('\\n').filter(l => l.startsWith('CMD '));\n  const chosen = args.length ? args : JSON.parse(defaults.at(-1).slice(4));\n  return chosen.join(' ');\n}\nconsole.log(`normal: ${command(dockerfile, [])}`);\nconsole.log(`job: ${command(dockerfile, ['node', 'migrate.cjs', '--check'])}`);\n",
      "partA": {
        "ask": "The library uses the image for normal traffic and a separate migration job. What does the helper print? Give both labeled command lines.",
        "accepted": [
          "normal: node catalog.cjs --readonly\njob: node migrate.cjs --check"
        ]
      },
      "partB": {
        "ask": "The library wants reviewed database changes before rollout. Which deployment design best meets that need?",
        "options": [
          "Run schema changes in the image build so the build cache records database readiness.",
          "Start schema changes in a background server task so request handling can begin sooner.",
          "Place schema changes in a health probe so repeated checks can synchronize database state.",
          "Run schema changes in a gated deployment job so failures can block the application rollout."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step how the helper computes the normal launch and the migration job in your own words.",
        "keyPoints": [
          "The helper collects both `CMD` instructions in file order.",
          "The final `CMD` supplies the normal launch.",
          "Explicit job arguments replace the default command.",
          "`RUN npm ci --omit=dev` belongs to the image build."
        ],
        "modelAnswer": "The helper collects the `CMD` lines and parses the last one as JSON. With no supplied arguments, it selects `node catalog.cjs --readonly`. For the job, it uses the supplied `node migrate.cjs --check` arguments instead. The earlier migration `CMD` is not a startup step, while `RUN npm ci --omit=dev` executes during the build."
      }
    },
    {
      "id": "dk-node-image-l3-s3-q04",
      "topicId": "dk-node-image",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Florist API rebuild after a handler edit.\nconst dockerfile = `FROM node:22-alpine\nWORKDIR /petals\nCOPY . .\nRUN npm ci --omit=dev\nRUN node verify-routes.cjs\nUSER node\nCMD [\"node\", \"petals.cjs\"]`;\nconst changed = ['routes/bouquets.cjs'];\n// Single stage, COPY . ., unchanged base/instructions; no ignores or cache mounts.\nfunction rerun(text, files) {\n  let invalid = false;\n  return text.split('\\n').flatMap(line => {\n    if (line === 'COPY . .' && files.length) invalid = true;\n    return invalid && line.startsWith('RUN ') ? [line] : [];\n  });\n}\nconsole.log(rerun(dockerfile, changed).join('\\n'));\n",
      "partA": {
        "ask": "The florist sees dependency installation repeat after editing one route. What does the helper print? Give the two build commands in order.",
        "accepted": [
          "RUN npm ci --omit=dev\nRUN node verify-routes.cjs"
        ]
      },
      "partB": {
        "ask": "The florist also wants development tools excluded from the deployed dependencies. Which approach fits that requirement?",
        "options": [
          "Declare test tools as runtime dependencies and remove their launch commands from the image.",
          "Declare test tools as development dependencies and install production dependencies in the image.",
          "Copy a developer dependency directory and hide its test tools with the container startup command.",
          "Install test tools globally in the runtime image and keep them outside the application directory."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-cache-l3-s3-q05",
      "topicId": "dk-cache",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Museum kiosk cache report.\nconst dockerfile = `FROM node:22-alpine\nWORKDIR /exhibits\nCOPY package.json package-lock.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\nCMD [\"node\", \"exhibits.cjs\"]`;\n// Literal COPY sources or dot; same instructions/base, changed contents, no ignore patterns.\nfunction runs(text, changed) {\n  let dirty = false;\n  return text.split('\\n').flatMap(line => {\n    if (line.startsWith('COPY ')) {\n      const sources = line.split(' ').slice(1, -1);\n      dirty ||= sources.includes('.') || sources.some(s => changed.includes(s));\n    }\n    return dirty && line.startsWith('RUN ') ? [line.slice(4)] : [];\n  });\n}\nfor (const file of ['exhibits.cjs', 'package-lock.json']) {\n  console.log(`${file}: ${runs(dockerfile, [file]).join(' -> ')}`);\n}\n",
      "partA": {
        "ask": "The museum compares a source edit with a dependency lock edit. What does the helper print? Give both lines, including the arrows.",
        "accepted": [
          "exhibits.cjs: npm run build\npackage-lock.json: npm ci -> npm run build"
        ]
      },
      "partB": {
        "ask": "A teammate suggests using a BuildKit cache mount for package downloads. What does that feature provide?",
        "options": [
          "A reusable download directory that speeds package fetching across build runs.",
          "A runtime dependency directory that takes the place of application image contents.",
          "A registry metadata directory that publishes cached packages beside the final image.",
          "A source synchronization directory that updates running containers after local edits."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-cmd-entrypoint-l3-s3-q06",
      "topicId": "dk-cmd-entrypoint",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Ferry manifest exporter with an obsolete entrypoint.\nconst dockerfile = `FROM node:22-alpine\nWORKDIR /ferry\nCOPY manifest.cjs ./\nENTRYPOINT [\"node\", \"retired.cjs\"]\nENTRYPOINT [\"node\", \"manifest.cjs\"]\nCMD [\"--format\", \"csv\"]`;\n// One-line exec arrays; no shell form, inherited values, or --entrypoint override.\nfunction launch(text, args) {\n  const last = keyword => JSON.parse(text.split('\\n')\n    .filter(line => line.startsWith(keyword + ' ')).at(-1).slice(keyword.length + 1));\n  return [...last('ENTRYPOINT'), ...(args.length ? args : last('CMD'))].join(' ');\n}\nconsole.log(`default: ${launch(dockerfile, [])}`);\nconsole.log(`nightly: ${launch(dockerfile, ['node', 'manifest.cjs', '--format', 'json'])}`);\n",
      "partA": {
        "ask": "The ferry team accidentally passes a complete command to an image designed as a CLI. What two command lines does the helper print?",
        "accepted": [
          "default: node manifest.cjs --format csv\nnightly: node manifest.cjs node manifest.cjs --format json"
        ]
      },
      "partB": {
        "ask": "After correcting the scheduled invocation, which property makes exec form suitable for this long-running exporter?",
        "options": [
          "It inserts a command shell so shell aliases can configure the exporter process.",
          "It starts a login session so profile scripts can configure the exporter process.",
          "It starts the executable directly so it can receive stop signals without a shell.",
          "It detaches a child process so terminal sessions can outlive the exporter process."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step why the default invocation works and the nightly invocation has an unexpected argument list.",
        "keyPoints": [
          "The last `ENTRYPOINT` replaces the earlier one.",
          "`CMD` supplies arguments when the supplied list is empty.",
          "Nightly arguments replace `CMD` and append to `ENTRYPOINT`.",
          "Pass `--format json` as the intended nightly argument list."
        ],
        "modelAnswer": "The helper selects the last `ENTRYPOINT`, which starts `node manifest.cjs`. For the default launch it appends the `CMD` arguments `--format csv`. For the nightly launch it replaces those defaults with the entire supplied list. This produces an extra `node manifest.cjs` inside the argument list, so the caller should pass `--format json` instead."
      }
    },
    {
      "id": "dk-multistage-l3-s3-q07",
      "topicId": "dk-multistage",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Observatory static site artifact audit.\nconst dockerfile = `FROM node:22-alpine AS telescope\nWORKDIR /optics\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\nFROM nginx:alpine AS skyview\nCOPY --from=telescope /optics/dist/index.html /usr/share/nginx/html/index.html`;\nconst built = new Set(['/optics/dist/index.html', '/optics/private/calibration.csv']);\n// Two independent bases; models explicit file copies, not base image contents or RUN effects.\nfunction finalFiles(text, previous) {\n  const final = text.split(/^FROM /m).at(-1);\n  return new Set([...final.matchAll(/^COPY --from=telescope (\\S+) (\\S+)$/gm)]\n    .filter(m => previous.has(m[1])).map(m => m[2]));\n}\nconst shipped = finalFiles(dockerfile, built);\nfor (const path of ['/usr/share/nginx/html/index.html', '/optics/private/calibration.csv']) {\n  console.log(`${path}: ${shipped.has(path) ? 'present' : 'absent'}`);\n}\n",
      "partA": {
        "ask": "The observatory checks whether its final stage ships a page and a private build input. What does this artifact audit print? Give both lines.",
        "accepted": [
          "/usr/share/nginx/html/index.html: present\n/optics/private/calibration.csv: absent"
        ]
      },
      "partB": {
        "ask": "If the runtime later needs a native Node addon, which cross-stage compatibility check matters?",
        "options": [
          "Check that stage names share a prefix so compiled addons use compatible runtime paths.",
          "Check architecture and C library compatibility so native addons can load in the runtime.",
          "Check that image tags share a suffix so compiled addons use compatible runtime versions.",
          "Check exposed port compatibility so compiled addons can link to the runtime network stack."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-ports-l3-s3-q08",
      "topicId": "dk-ports",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Clinic dashboard access review; Docker Engine 28+.\nconst dockerfile = `FROM node:22-alpine\nWORKDIR /clinic\nCOPY triage.cjs ./\nEXPOSE 4300\nCMD [\"node\", \"triage.cjs\"]`;\nconst run = `docker run -d -p 127.0.0.1:9430:4300 clinic-ui:tested`;\n// IPv4 loopback publication, standard bridge; app listens on 0.0.0.0, no direct routing.\nfunction access(text, cli) {\n  const [, ip, host, target] = cli.match(/-p ([\\d.]+):(\\d+):(\\d+)/);\n  const exposed = text.match(/^EXPOSE (\\d+)/m)[1];\n  return [`host: http://${ip}:${host}`, `remote: ${ip === '127.0.0.1' ? 'blocked' : 'possible'}`,\n    `target: ${target === exposed ? 'matches' : 'differs'}`].join('\\n');\n}\nconsole.log(access(dockerfile, run));\n",
      "partA": {
        "ask": "A clinic reviewer on another machine cannot open the published dashboard. What does the helper report? Give the three lines.",
        "accepted": [
          "host: http://127.0.0.1:9430\nremote: blocked\ntarget: matches"
        ]
      },
      "partB": {
        "ask": "The clinic places an authenticated reverse proxy in front of the dashboard. What additional protection does proxy TLS provide?",
        "options": [
          "It stores browser credentials in the image so proxy access can survive container restarts.",
          "It verifies application authorization so signed-in staff can access patient records by role.",
          "It scans the application image so vulnerable runtime dependencies can be rejected before use.",
          "It encrypts browser traffic and authenticates the server so transit is protected against interception."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-env-l3-s3-q09",
      "topicId": "dk-env",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Orchard API promotion configuration.\nconst dockerfile = `FROM node:22-alpine\nWORKDIR /harvest\nARG RELEASE_NOTE=preview\nENV REGION=east\nENV LOG_LEVEL=info\nCOPY harvest.cjs ./\nCMD [\"node\", \"harvest.cjs\"]`;\nconst run = `docker run -e REGION=west -e LOG_LEVEL=debug orchard-api:reviewed`;\n// Single key=value ENV lines and explicit -e key=value; no interpolation or inherited ENV.\nfunction environment(text, cli) {\n  const values = Object.fromEntries([...text.matchAll(/^ENV (\\w+)=(\\S+)$/gm)].map(m => m.slice(1)));\n  for (const m of cli.matchAll(/-e (\\w+)=(\\S+)/g)) values[m[1]] = m[2];\n  return values;\n}\nconst env = environment(dockerfile, run);\nfor (const key of ['REGION', 'LOG_LEVEL', 'RELEASE_NOTE']) console.log(`${key}=${env[key] ?? '<unset>'}`);\n",
      "partA": {
        "ask": "The orchard promotes an API image and overrides deployment settings. What does the helper print? Give all three key=value lines.",
        "accepted": [
          "REGION=west\nLOG_LEVEL=debug\nRELEASE_NOTE=<unset>"
        ]
      },
      "partB": {
        "ask": "The same reviewed API binary must serve staging and production with different database passwords. Which design fits that need?",
        "options": [
          "Promote the reviewed image digest and mount a deployment-specific secret at runtime.",
          "Rebuild the image per environment and bake the database password into its configuration.",
          "Publish separate password tags and let the application select credentials from image metadata.",
          "Store encrypted passwords in build arguments and let the registry decrypt them during deployment."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step how the environment is assembled and how you would supply the orchard database password.",
        "keyPoints": [
          "Read `ENV` defaults from the Dockerfile.",
          "Apply the explicit `-e` values over those defaults.",
          "`ARG RELEASE_NOTE` does not define runtime `RELEASE_NOTE`.",
          "Supply database credentials through a runtime secret facility."
        ],
        "modelAnswer": "The helper first collects the `ENV` defaults for `REGION` and `LOG_LEVEL`. It then applies the explicit `-e` overrides, producing `west` and `debug`. The `ARG RELEASE_NOTE` declaration does not put `RELEASE_NOTE` into the running environment. The deployment should supply the database password using a runtime secret mount that the application can read."
      }
    },
    {
      "id": "dk-volumes-l3-s3-q10",
      "topicId": "dk-volumes",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Pottery inventory cleanup simulation.\nconst commands = `docker run --name kiln -v glaze-stock:/stock -v /scratch pottery-api:4\ndocker rm -v kiln`;\n// Stopped container, one named and one anonymous volume; no --rm or external consumers.\nfunction cleanup(text) {\n  const [run, remove] = text.split('\\n');\n  const volumes = [...run.matchAll(/-v (\\S+)/g)].map(m => {\n    const parts = m[1].split(':');\n    return { name: parts.length === 1 ? '<anonymous>' : parts[0], anonymous: parts.length === 1 };\n  });\n  const removeAnonymous = remove.split(' ').includes('-v');\n  const left = volumes.filter(v => !(removeAnonymous && v.anonymous));\n  return [`before: ${volumes.length}`, `after: ${left.length}`, `left: ${left.map(v => v.name).join(',')}`];\n}\nconsole.log(cleanup(commands).join('\\n'));\n",
      "partA": {
        "ask": "After stopping `kiln`, the pottery team runs the cleanup command shown and expects no volumes left. What does the helper print? Give all three lines.",
        "accepted": [
          "before: 2\nafter: 1\nleft: glaze-stock"
        ]
      },
      "partB": {
        "ask": "The pottery team also needs a recoverable inventory backup. Which plan is appropriate for database files in a volume?",
        "options": [
          "Retain the stopped container and use its process exit status as the inventory recovery record.",
          "Push the application image and use its repository digest as the inventory recovery record.",
          "Commit the running container and use the resulting image layers as the inventory backup.",
          "Create a consistent database backup and test restoring it into a separate recovery environment."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-compose-l3-s3-q11",
      "topicId": "dk-compose",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Aquarium preview configuration.\nimport { parse } from 'yaml';\nconst compose = `services:\n  reef:\n    build: ./reef\n    image: aquarium-reef:preview\n  tide:\n    image: redis:7-alpine\n  diver:\n    build: ./diver`;\n// Reports service declarations in YAML order; no pull/build policy, includes, or execution.\nfunction sources(text) {\n  return Object.entries(parse(text).services).map(([name, spec]) => {\n    const kinds = ['build', 'image'].filter(key => Object.hasOwn(spec, key));\n    return `${name}: ${kinds.join('+')}`;\n  });\n}\nconsole.log(sources(compose).join('\\n'));\n",
      "partA": {
        "ask": "The aquarium reviews which services declare a build context, an image reference, or both. What does the helper print? Give three lines in YAML order.",
        "accepted": [
          "reef: build+image\ntide: image\ndiver: build"
        ]
      },
      "partB": {
        "ask": "The preview stack must wait for a usable database before starting its API. Which Compose design directly expresses that requirement?",
        "options": [
          "Declare the database before the API in the YAML and keep the API dependency list empty.",
          "Add the database to short-form `depends_on` and use its start event as the readiness gate.",
          "Define a database health check and use `service_healthy` in the API dependency condition.",
          "Publish the database port on the host and use the assigned port number as the readiness gate."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-registry-l3-s3-q12",
      "topicId": "dk-registry",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Theatre release aliases reviewed before push.\nconst commands = `docker tag stagecraft:checked ghcr.io/curtain/stagecraft:rc\ndocker tag ghcr.io/curtain/stagecraft:rc ghcr.io/curtain/stagecraft:prod`;\nconst local = new Map([['stagecraft:checked', 'sha256:theatre-build']]);\n// Existing local source references; models tag aliases, no builds, pushes, or registry state.\nfunction tag(text, images) {\n  for (const line of text.split('\\n')) {\n    const [, , source, target] = line.split(' ');\n    images.set(target, images.get(source));\n  }\n  const rc = images.get('ghcr.io/curtain/stagecraft:rc');\n  const prod = images.get('ghcr.io/curtain/stagecraft:prod');\n  return [`same image: ${rc === prod}`, `local names: ${images.size}`, 'registry writes: 0'];\n}\nconsole.log(tag(commands, local).join('\\n'));\n",
      "partA": {
        "ask": "The theatre release script claims these commands publish a production release. What does its local-state helper print? Give all three lines.",
        "accepted": [
          "same image: true\nlocal names: 3\nregistry writes: 0"
        ]
      },
      "partB": {
        "ask": "The theatre wants to prevent accidental credential exposure while publishing private images. Which authentication design fits CI?",
        "options": [
          "Commit a registry password beside the workflow and rotate the release image tag after publishing.",
          "Use scoped registry credentials from CI secrets and grant the job the permissions it needs.",
          "Pass registry credentials as image build arguments and recover them in the publish step.",
          "Embed a registry login session in the image and share it with subsequent workflow jobs."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step how the two tags affect local state and what is missing from the theatre release script.",
        "keyPoints": [
          "The initial map contains one local image reference.",
          "The first `docker tag` adds `rc`; the second adds `prod`.",
          "The three local names resolve to the same image identity.",
          "Publishing requires authentication and a separate `docker push`."
        ],
        "modelAnswer": "The first `docker tag` adds the `rc` reference to the image already named `stagecraft:checked`. The second adds `prod` using the same image identity. The map therefore contains three names, and the two release names identify the same image. No registry write occurs, so the script still needs authentication and a separate `docker push` for the desired reference."
      }
    },
    {
      "id": "dk-debug-l3-s3-q13",
      "topicId": "dk-debug",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Bicycle rental API endpoint diagnosis.\nimport { parse } from 'yaml';\nconst compose = `services:\n  spokes:\n    image: rental-spokes:8\n    environment:\n      DB_URL: mongodb://localhost:27017/rentals\n  wheelstore:\n    image: mongo:7\n    ports: [\"127.0.0.1:37017:27017\"]`;\n// Default Compose network, separate containers, ready DB; endpoint audit without sockets.\nfunction diagnose(text) {\n  const services = parse(text).services;\n  const url = new URL(services.spokes.environment.DB_URL);\n  const target = url.hostname === 'localhost' ? 'spokes' : url.hostname;\n  url.hostname = Object.keys(services).find(name => services[name].image.startsWith('mongo:'));\n  return [`current target: ${target}`, `suggested: ${url.href}`];\n}\nconsole.log(diagnose(compose).join('\\n'));\n",
      "partA": {
        "ask": "The bicycle API receives a connection refusal, while the database is ready. What does the endpoint helper print? Give both lines.",
        "accepted": [
          "current target: spokes\nsuggested: mongodb://wheelstore:27017/rentals"
        ]
      },
      "partB": {
        "ask": "After the endpoint is corrected, database restarts can still interrupt requests. Which client design best handles brief outages?",
        "options": [
          "Resolve the database IP during the image build and retain that address for subsequent API requests.",
          "Raise the database host port during deployment and reuse failed sockets for subsequent requests.",
          "Mark the API process as healthy after startup and defer reconnection until the next deployment.",
          "Reconnect using the service name and apply bounded retries with backoff for transient API errors."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-ci-l3-s3-q14",
      "topicId": "dk-ci",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Vineyard image naming gate.\nimport { parse } from 'yaml';\nconst workflow = `name: vineyard-release\njobs:\n  bottle:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: docker/build-push-action@v6\n        with:\n          push: true\n          tags: ghcr.io/Vintner/cellar:RC7`;\n// Explicit registry/owner/repository:tag; validates lowercase path, not full reference syntax.\nfunction audit(text) {\n  const spec = parse(text).jobs.bottle.steps[0].with;\n  const [registry, owner, leaf] = spec.tags.split('/');\n  const [repo, tag] = leaf.split(':');\n  const path = `${owner}/${repo}`;\n  return [`repository: ${path === path.toLowerCase() ? 'valid' : 'invalid'}`,\n    `suggested: ${registry}/${path.toLowerCase()}:${tag}`];\n}\nconsole.log(audit(workflow).join('\\n'));\n",
      "partA": {
        "ask": "The vineyard build fails reference validation before pushing. What does the gate print? Give the finding and the suggested reference.",
        "accepted": [
          "repository: invalid\nsuggested: ghcr.io/vintner/cellar:RC7"
        ]
      },
      "partB": {
        "ask": "Once the name is corrected, the team wants deployments tied to a reviewed CI build. Which release policy fits?",
        "options": [
          "Record the pushed digest and deploy that digest after the required checks pass.",
          "Deploy the moving release tag and infer review completion from its tag spelling.",
          "Rebuild the release branch on the host and infer equivalence from its branch name.",
          "Deploy the cached local image and infer review completion from its creation order."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-health-l3-s3-q15",
      "topicId": "dk-health",
      "set": 3,
      "environment": "node",
      "code": "// .mjs — Planetarium renderer probe history.\nconst dockerfile = `FROM node:22-alpine\nWORKDIR /planetarium\nCOPY dome.cjs probe.cjs ./\nHEALTHCHECK --interval=5s --timeout=2s --retries=3 CMD node probe.cjs\nCMD [\"node\", \"dome.cjs\"]`;\nconst results = [1, 1, 0, 1, 1, 1, 0, 1];\n// Completed probes with exit codes 0/1, zero start period; no probe timing or restarts.\nfunction history(text, checks) {\n  const retries = Number(text.match(/--retries=(\\d+)/)[1]);\n  let failures = 0, status = 'starting';\n  return checks.map((exit, index) => {\n    failures = exit === 0 ? 0 : failures + 1;\n    if (exit === 0) status = 'healthy';\n    else if (failures >= retries) status = 'unhealthy';\n    return `${index + 1}: ${status}`;\n  });\n}\nconsole.log(history(dockerfile, results).join('\\n'));\n",
      "partA": {
        "ask": "The planetarium tracks a renderer through failing and passing probes. What does the helper print? Give all eight numbered status lines.",
        "accepted": [
          "1: starting\n2: starting\n3: healthy\n4: healthy\n5: healthy\n6: unhealthy\n7: healthy\n8: healthy"
        ]
      },
      "partB": {
        "ask": "The renderer becomes unresponsive while its main process remains running. What should the operator expect from standalone Docker with a restart policy?",
        "options": [
          "An unhealthy probe sends the stop signal, and the restart policy waits for the grace period.",
          "An unhealthy probe replaces the container, and the restart policy retains its existing writable layer.",
          "An unhealthy probe records health status, while the restart policy responds to container termination.",
          "An unhealthy probe reruns the image command, while the existing main process continues serving requests."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step how the probe history changes health status, including what the final failed probe does.",
        "keyPoints": [
          "The initial status is `starting`, with a threshold of three consecutive failures.",
          "Probe 3 succeeds, sets `healthy`, and resets the failure count.",
          "Probes 4 through 6 form a failure streak that reaches `unhealthy`.",
          "Probe 7 restores `healthy`; probe 8 leaves it healthy with one failure."
        ],
        "modelAnswer": "The helper begins with `starting` and counts the first two failures without reaching the threshold. Probe 3 succeeds, so it sets `healthy` and clears the failure count. Three consecutive failures then make probe 6 report `unhealthy`. Probe 7 restores `healthy`, and the single failure at probe 8 does not reach the threshold again."
      }
    }
  ],
};
