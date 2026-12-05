// Docker, level 2 (intermediate): 3 sets of 18 questions.
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const DOCKER_LEVEL_2: QuestionBank = {
  skillId: "docker",
  level: 2,
  questions: [
    {
      "id": "dk-containers-l2-s1-q01",
      "topicId": "dk-containers",
      "set": 1,
      "environment": "node",
      "code": "import assert from 'node:assert/strict';\nconst commands = `docker run -d --name bakery-oven bakery:v1\ndocker stop bakery-oven\ndocker start bakery-oven\ndocker start bakery-oven\ndocker start bakery-oven\ndocker stop bakery-oven\ndocker rm bakery-oven`;\n// Supports this named, long-running container; no failures or restart policies.\nfunction lifecycle(text) {\n  const containers = new Map(); let created = 0;\n  for (const line of text.split('\\n')) {\n    const args = line.split(' '), op = args[1], name = args.at(-1);\n    if (op === 'run') {\n      containers.set(args[args.indexOf('--name') + 1], 'running'); created++;\n    } else if (op === 'rm') containers.delete(name);\n    else {\n      assert(containers.has(name));\n      containers.set(name, op === 'stop' ? 'exited' : 'running');\n    }\n    console.log(op + ':' + (containers.get('bakery-oven') ?? 'removed'));\n  }\n  console.log('created:' + created + ' remaining:' + containers.size);\n}\nlifecycle(commands);",
      "partA": {
        "ask": "What does the bakery lifecycle model print? Give all eight lines in order.",
        "accepted": [
          "run:running\nstop:exited\nstart:running\nstart:running\nstart:running\nstop:exited\nrm:removed\ncreated:1 remaining:0"
        ]
      },
      "partB": {
        "ask": "Which statement describes process isolation for a Linux container?",
        "options": [
          "It boots a separate guest kernel using hardware virtualization.",
          "It shares the host kernel while using isolated process namespaces.",
          "It packages a separate kernel within the image filesystem layers.",
          "It runs through a browser sandbox using isolated JavaScript contexts."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `lifecycle` changes `bakery-oven` and computes `created` and the remaining count.",
        "keyPoints": [
          "`docker run` creates one running container.",
          "`docker stop` leaves `bakery-oven` in the exited state.",
          "Repeated `docker start` reuses `bakery-oven`; `created` stays one.",
          "`docker rm` removes the stopped container; the remaining count is zero."
        ],
        "modelAnswer": "The first command creates `bakery-oven` and increments `created` to one. The first stop leaves it exited, and the three start commands operate on the same container. The second stop leaves it exited again. The final remove deletes it, so the model reports one created container and zero remaining."
      }
    },
    {
      "id": "dk-images-l2-s1-q02",
      "topicId": "dk-images",
      "set": 1,
      "environment": "node",
      "code": "import assert from 'node:assert/strict';\nconst command = `docker tag pottery:v2 pottery:display`;\nconst first = 'sha256:' + 'a'.repeat(64), second = 'sha256:' + 'b'.repeat(64);\nconst images = new Map([[first, [12, 7, 3]], [second, [12, 7, 6]]]);\nconst tags = new Map([['pottery:v1', first], ['pottery:v2', second], ['pottery:display', first]]);\n// Models local retagging and uncompressed layer MiB totals; no shared-disk accounting.\nfunction describe(text) {\n  const [, op, source, target] = text.split(' ');\n  assert.equal(op, 'tag');\n  tags.set(target, tags.get(source));\n  for (const tag of ['pottery:v1', target]) {\n    const digest = tags.get(tag);\n    console.log(tag + ' ' + digest + ' ' + images.get(digest).reduce((a, b) => a + b, 0) + 'MiB');\n  }\n}\ndescribe(command);",
      "partA": {
        "ask": "What does the pottery display model print? Give both complete lines, including the full digests.",
        "accepted": [
          "pottery:v1 sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa 22MiB\npottery:display sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb 25MiB"
        ]
      },
      "partB": {
        "ask": "What does the conventional image tag `latest` mean?",
        "options": [
          "It identifies the image with the most recent registry upload time.",
          "It identifies the image with the highest semantic version number.",
          "It identifies the image approved by the registry vulnerability scanner.",
          "It is a conventional tag whose target is selected by its publisher."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-run-l2-s1-q03",
      "topicId": "dk-run",
      "set": 1,
      "environment": "node",
      "code": "import assert from 'node:assert/strict';\nconst commands = `docker run --name ticket-keep alpine echo hi\ndocker run --rm --name ticket-flash alpine echo hi`;\n// Supports foreground echo hi completing successfully; no restart policy or daemon races.\nfunction complete(text) {\n  const records = new Map();\n  for (const line of text.split('\\n')) {\n    const args = line.split(' '), name = args[args.indexOf('--name') + 1];\n    assert.equal(args.slice(-2).join(' '), 'echo hi');\n    records.set(name, 'running');\n    records.set(name, 'exited');\n    if (args.includes('--rm')) records.delete(name);\n    console.log(name + ':' + (records.get(name) ?? 'removed'));\n  }\n  console.log('listed:' + [...records.keys()].join(','));\n}\ncomplete(commands);",
      "partA": {
        "ask": "What does the ticket-desk model print after both modeled commands finish? Give all three lines; it does not execute the embedded commands.",
        "accepted": [
          "ticket-keep:exited\nticket-flash:removed\nlisted:ticket-keep"
        ]
      },
      "partB": {
        "ask": "Which description best fits detached mode with `docker run -d`?",
        "options": [
          "It returns control to the terminal while the container runs in the background.",
          "It duplicates the container process into a second independently managed container.",
          "It disconnects the container network while preserving the attached terminal session.",
          "It delegates the container process to an image build running in the background."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-dockerfile-l2-s1-q04",
      "topicId": "dk-dockerfile",
      "set": 1,
      "environment": "node",
      "code": "import { posix } from 'node:path';\nconst dockerfile = `FROM alpine\nWORKDIR /app\nCOPY menu.txt assets/\nEXPOSE 8087`;\nconst runs = [`docker run cafe:v1`, `docker run -p 127.0.0.1:9087:8087 cafe:v1`];\n// One-line WORKDIR/COPY with a file source and directory destination; bridge mode.\n// Host URLs mean loopback publications, not direct container-IP routing.\n// Assumes a listening server and no firewall block; no IPv6, -P or host networking.\nfunction inspect(text, commands) {\n  let cwd = '/', copied;\n  for (const line of text.split('\\n')) {\n    const [op, a, b] = line.split(' ');\n    if (op === 'WORKDIR') cwd = posix.resolve(cwd, a);\n    if (op === 'COPY') copied = posix.join(cwd, b, posix.basename(a));\n  }\n  console.log('file:' + copied);\n  for (const command of commands) {\n    const args = command.split(' '), i = args.indexOf('-p');\n    console.log(i < 0 ? 'host:none' : 'host:http://127.0.0.1:' + args[i + 1].split(':')[1]);\n  }\n}\ninspect(dockerfile, runs);",
      "partA": {
        "ask": "What does the cafe model print? Give the copied file line followed by the two host publication lines.",
        "accepted": [
          "file:/app/assets/menu.txt\nhost:none\nhost:http://127.0.0.1:9087"
        ]
      },
      "partB": {
        "ask": "Which description explains the role of a build context?",
        "options": [
          "It is the filesystem of a running container supplied to the application process.",
          "It is the registry namespace supplied to the daemon for storing published images.",
          "It is the collection of source files supplied to the builder during a build.",
          "It is the collection of host ports supplied to the network for incoming traffic."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-node-image-l2-s1-q05",
      "topicId": "dk-node-image",
      "set": 1,
      "environment": "node",
      "code": "import { posix } from 'node:path';\nconst dockerfile = `FROM node:22-alpine\nWORKDIR /srv/lantern\nCOPY lantern.mjs ./boot/\nCMD [\"node\",\"boot/lantern.mjs\"]`;\n// One-line file COPY and exec CMD; base entrypoint passes a node command through.\n// No run overrides, shell forms, variables, or other inherited defaults are modeled.\nfunction plan(text) {\n  let cwd = '/', file, command;\n  for (const line of text.split('\\n')) {\n    const space = line.indexOf(' '), op = line.slice(0, space), value = line.slice(space + 1);\n    if (op === 'WORKDIR') cwd = posix.resolve(cwd, value);\n    if (op === 'COPY') {\n      const [source, destination] = value.split(' ');\n      file = posix.join(cwd, destination, posix.basename(source));\n    }\n    if (op === 'CMD') command = JSON.parse(value);\n  }\n  console.log('command:' + command.join(' '));\n  console.log('cwd:' + cwd);\n  console.log('file:' + file);\n}\nplan(dockerfile);",
      "partA": {
        "ask": "What does the lantern service model print? Give all three labeled lines.",
        "accepted": [
          "command:node boot/lantern.mjs\ncwd:/srv/lantern\nfile:/srv/lantern/boot/lantern.mjs"
        ]
      },
      "partB": {
        "ask": "What is a practical tradeoff when choosing an Alpine-based Node image?",
        "options": [
          "It uses a Windows compatibility layer, which can affect native addon packaging.",
          "It uses a browser runtime, which can affect native addon compilation strategies.",
          "It uses a bundled guest kernel, which can affect native addon system calls.",
          "It uses musl libc, which can affect compatibility with prebuilt native addons."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-cache-l2-s1-q06",
      "topicId": "dk-cache",
      "set": 1,
      "environment": "node",
      "code": "import assert from 'node:assert/strict';\nconst ignore = `node_modules\n.git`;\nconst before = `FROM node:22-alpine\nWORKDIR /srv/flower\nCOPY package.json package-lock.json ./\nRUN npm ci --omit=dev\nCOPY flower.mjs ./\nRUN node --check flower.mjs`;\nconst after = before.replace('--omit=dev', '--include=dev');\nconst files = [['package.json', 1], ['package-lock.json', 1], ['flower.mjs', 3], ['node_modules/x', 90], ['.git/HEAD', 5]];\n// Literal root-directory ignores; payload KiB only, excluding control files/transfer overhead.\n// Same base and COPY inputs; no cache mounts. Reports RUN/COPY/ADD filesystem steps.\nfunction rebuild(oldText, newText) {\n  const rules = ignore.split('\\n');\n  const kept = files.filter(([p]) => !rules.some(r => p === r || p.startsWith(r + '/')));\n  const sum = list => list.reduce((n, [, size]) => n + size, 0);\n  console.log('payload:' + sum(files) + '->' + sum(kept) + 'KiB');\n  const oldLines = oldText.split('\\n'), newLines = newText.split('\\n');\n  assert.equal(oldLines.length, newLines.length);\n  let invalid = false;\n  const rebuilt = [];\n  newLines.forEach((line, i) => {\n    invalid ||= line !== oldLines[i];\n    if (invalid && /^(RUN|COPY|ADD) /.test(line)) rebuilt.push(line);\n  });\n  console.log('rebuilt:\\n' + rebuilt.join('\\n'));\n}\nrebuild(before, after);",
      "partA": {
        "ask": "What does the florist build model print? Give the payload line, the `rebuilt:` heading, and the rebuilt instructions in order.",
        "accepted": [
          "payload:100->5KiB\nrebuilt:\nRUN npm ci --include=dev\nCOPY flower.mjs ./\nRUN node --check flower.mjs"
        ]
      },
      "partB": {
        "ask": "Why can a cache-mount directory help repeated package installation during builds?",
        "options": [
          "It can retain downloaded packages between builds without becoming image content.",
          "It can supply downloaded packages to containers as a declared runtime volume.",
          "It can publish downloaded packages to a registry as a separate service image.",
          "It can place downloaded packages in the source tree as tracked project files."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `rebuild` computes the payload sizes and chooses rebuilt filesystem steps.",
        "keyPoints": [
          "`files` totals 100 KiB before applying `ignore`.",
          "`node_modules` and `.git` remove 95 KiB from the modeled payload.",
          "The changed first `RUN` invalidates the cache at that instruction.",
          "The subsequent `COPY` and `RUN` rebuild too; `WORKDIR` is not listed as a filesystem step."
        ],
        "modelAnswer": "The helper adds the listed sizes to obtain 100 KiB. The two ignored directories leave 5 KiB of payload. The changed `RUN` text starts cache invalidation. That `RUN` and the later `COPY` and `RUN` appear in the rebuilt list."
      }
    },
    {
      "id": "dk-cmd-entrypoint-l2-s1-q07",
      "topicId": "dk-cmd-entrypoint",
      "set": 1,
      "environment": "node",
      "code": "import assert from 'node:assert/strict';\nconst dockerfile = `FROM node:22-alpine\nCMD [\"node\",\"old-museum.mjs\"]\nCMD [\"node\",\"museum.mjs\"]`;\nconst entrypoints = [`ENTRYPOINT [\"node\",\"museum.mjs\"]`, `ENTRYPOINT node museum.mjs`];\n// Last exec CMD; no runtime args. Signals: direct node versus non-forwarding /bin/sh.\n// Assumes no shell exec optimization, custom stop signal, init wrapper or traps.\nfunction commandAndSignal(text, forms) {\n  let cmd;\n  for (const line of text.split('\\n')) {\n    if (line.startsWith('CMD ')) cmd = JSON.parse(line.slice(4));\n  }\n  assert(Array.isArray(cmd));\n  console.log('default:' + cmd.join(' '));\n  for (const form of forms) {\n    const execForm = form.slice(11).startsWith('[');\n    console.log((execForm ? 'exec' : 'shell') + ':SIGTERM=' + (execForm ? 'yes' : 'no'));\n  }\n}\ncommandAndSignal(dockerfile, entrypoints);",
      "partA": {
        "ask": "What does the museum command-and-signal model print? Give all three lines under the stated shell assumptions.",
        "accepted": [
          "default:node museum.mjs\nexec:SIGTERM=yes\nshell:SIGTERM=no"
        ]
      },
      "partB": {
        "ask": "Which instruction executes a command during an image build?",
        "options": [
          "`CMD` executes it while the image is being assembled by the builder.",
          "`RUN` executes it while the image is being assembled by the image builder.",
          "`EXPOSE` executes it while the image is being assembled by the builder.",
          "`ENTRYPOINT` executes it while the image is being assembled by the builder."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-multistage-l2-s1-q08",
      "topicId": "dk-multistage",
      "set": 1,
      "environment": "node",
      "code": "import assert from 'node:assert/strict';\nconst dockerfile = `FROM node:22-alpine AS build\nWORKDIR /srv/violin\nRUN mkdir -p out && echo ready > out/result.txt\nFROM alpine AS release\nCOPY --from=0 /srv/violin/out /opt/score\nCOPY --from=build /srv/violin/out /opt/archive`;\nconst command = `docker build --target build -t violin:tools .`;\n// Named stages and numeric COPY sources; reports references even in unbuilt stages.\n// No external-image COPY sources or dependency scheduling is modeled.\nfunction select(text, cli) {\n  const lines = text.split('\\n');\n  const stages = lines.filter(l => l.startsWith('FROM ')).map(l => l.split(' AS ')[1]);\n  const args = cli.split(' '), target = args[args.indexOf('--target') + 1];\n  assert(stages.includes(target));\n  console.log('image-stage:' + target);\n  for (const line of lines.filter(l => l.startsWith('COPY --from='))) {\n    const ref = line.split(' ')[1].slice(7);\n    const name = /^\\d+$/.test(ref) ? stages[Number(ref)] : stages.find(s => s === ref);\n    console.log(ref + '->' + name);\n  }\n}\nselect(dockerfile, command);",
      "partA": {
        "ask": "What does the violin build planner print? Give all three lines; source references are inspected even in stages outside the target.",
        "accepted": [
          "image-stage:build\n0->build\nbuild->build"
        ]
      },
      "partB": {
        "ask": "What is a common benefit of a separate runtime stage?",
        "options": [
          "It transfers the compiler toolchain into the runtime image to speed later launches.",
          "It starts the builder as a companion container to handle runtime compilation tasks.",
          "It copies selected build artifacts into a runtime image with fewer build tools.",
          "It stores the source repository inside runtime metadata to simplify later rebuilds."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-ports-l2-s1-q09",
      "topicId": "dk-ports",
      "set": 1,
      "environment": "node",
      "code": "import assert from 'node:assert/strict';\nconst dockerfile = `FROM node:22-alpine\nEXPOSE 8093`;\nconst command = `docker run weather-dashboard:v1`;\nconst database = new URL('postgres://localhost:5432/weather');\n// Docker Desktop bridge networking; no -P, host mode, custom DNS or firewall modeling.\n// Dashboard access means a published host port, not direct container-IP routing.\n// Host service is assumed to accept connections through Docker Desktop.\nfunction endpoints(text, cli, url) {\n  const port = text.split('\\n').find(l => l.startsWith('EXPOSE ')).split(' ')[1];\n  assert.equal(port, '8093');\n  console.log('host-dashboard:' + (cli.split(' ').includes('-p') ? 'published' : 'unpublished'));\n  console.log('original-db-host:' + (url.hostname === 'localhost' ? 'this-container' : 'other'));\n  url.hostname = 'host.docker.internal';\n  console.log('host-db:' + url.href);\n}\nendpoints(dockerfile, command, database);",
      "partA": {
        "ask": "What does the weather dashboard endpoint model print? Give all three labeled lines.",
        "accepted": [
          "host-dashboard:unpublished\noriginal-db-host:this-container\nhost-db:postgres://host.docker.internal:5432/weather"
        ]
      },
      "partB": {
        "ask": "When a port mapping is written as `127.0.0.1:9093:8093`, what does `127.0.0.1` specify?",
        "options": [
          "It selects the host interface address on which the published host port listens.",
          "It selects the container interface address on which the application listens.",
          "It selects the registry interface address from which the image is downloaded.",
          "It selects the resolver interface address through which service names are queried."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-env-l2-s1-q10",
      "topicId": "dk-env",
      "set": 1,
      "environment": "node",
      "code": "import assert from 'node:assert/strict';\nconst dockerfile = `FROM alpine\nARG ACCESS_TOKEN=demo-token\nARG EDITION=preview\nENV SIGNING_SECRET=demo-secret\nCOPY .env /opt/planet/.env\nRUN echo \"$EDITION\"`;\nconst build = `docker build --build-arg EDITION=release -t planet:v1 .`;\n// Single-stage, one assignment per ARG/ENV; literal secret-history risk audit.\n// COPY exposes file contents in a layer, not literal contents in history; no secret mounts.\nfunction audit(text, cli) {\n  const lines = text.split('\\n');\n  const history = lines.filter(l => /^(ARG|ENV) (ACCESS_TOKEN|SIGNING_SECRET)=/.test(l));\n  console.log('history-risk:' + history.map(l => l.split(' ')[0]).join(','));\n  console.log('file-risk:' + lines.filter(l => l.startsWith('COPY .env ')).map(() => '.env').join(','));\n  const declared = lines.find(l => l.startsWith('ARG EDITION=')).split('=')[1];\n  const args = cli.split(' '), supplied = args[args.indexOf('--build-arg') + 1];\n  assert(supplied.startsWith('EDITION='));\n  console.log('build-edition:' + supplied.slice(8));\n  console.log('default-edition:' + declared);\n}\naudit(dockerfile, build);",
      "partA": {
        "ask": "What does the planetarium audit print? Give all four lines. `history-risk` lists instructions with literal secret values that can be exposed in image history; `file-risk` lists copied secret files.",
        "accepted": [
          "history-risk:ARG,ENV\nfile-risk:.env\nbuild-edition:release\ndefault-edition:preview"
        ]
      },
      "partB": {
        "ask": "Which statement describes the normal lifetime of a build argument?",
        "options": [
          "An `ARG` value becomes a default runtime environment variable for the resulting container.",
          "An `ARG` value is stored as a named runtime secret managed by the container engine.",
          "An `ARG` value is available during the build without becoming a runtime environment default.",
          "An `ARG` value becomes a host environment variable after the build command completes."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-volumes-l2-s1-q11",
      "topicId": "dk-volumes",
      "set": 1,
      "environment": "node",
      "code": "import { parse } from 'yaml';\nconst compose = `services:\n  library-db:\n    image: mongo:7\n    volumes:\n      - library-data:/data/db\n      - ./library-seed:/docker-entrypoint-initdb.d:ro\n      - /srv/library-reports:/reports\nvolumes:\n  library-data: {}`;\n// Unix short syntax with named volumes or / and ./ bind sources; no anonymous mounts.\n// Official mongo default dbPath, no --dbpath override, replica-set config or nested mounts.\nfunction mounts(text) {\n  const config = parse(text);\n  console.log('declared:' + Object.keys(config.volumes).join(','));\n  for (const value of config.services['library-db'].volumes) {\n    const [source, target] = value.split(':');\n    const kind = source.startsWith('/') || source.startsWith('./') ? 'bind' : 'named';\n    console.log(source + ':' + kind);\n    if (target === '/data/db') console.log('mongo-data:' + source + '->' + target);\n  }\n}\nmounts(compose);",
      "partA": {
        "ask": "What does the library storage model print? Give all five lines in order.",
        "accepted": [
          "declared:library-data\nlibrary-data:named\nmongo-data:library-data->/data/db\n./library-seed:bind\n/srv/library-reports:bind"
        ]
      },
      "partB": {
        "ask": "What happens when a bind mount covers a populated directory in an image?",
        "options": [
          "The image files merge into the host directory before the container starts.",
          "The mounted directory obscures the image files beneath it at that path.",
          "The image files move into a named volume managed by the container engine.",
          "The mounted directory receives copies of image files as its initial content."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `mounts` distinguishes the library mounts and identifies the mount that preserves MongoDB data.",
        "keyPoints": [
          "Top-level `volumes` declares the named volume `library-data`.",
          "`./library-seed` and `/srv/library-reports` are bind-mount sources.",
          "The default MongoDB data directory is `/data/db`.",
          "`library-data` is mounted at `/data/db`, outside the container writable layer."
        ],
        "modelAnswer": "The helper first reads the top-level `volumes` map and prints `library-data`. It classifies the plain source name as named storage and the two host paths as bind mounts. The official MongoDB image uses `/data/db` for its default database files. Because `library-data` targets that path, this named volume preserves those files when the container is replaced."
      }
    },
    {
      "id": "dk-compose-l2-s1-q12",
      "topicId": "dk-compose",
      "set": 1,
      "environment": "node",
      "code": "import { parse } from 'yaml';\nconst compose = `services:\n  studio-editor:\n    image: alpine\n    volumes: [studio-work:/work, studio-catalog:/catalog:ro]\n  studio-archiver:\n    image: alpine\n    volumes: [studio-work:/backup:ro]\nvolumes:\n  studio-work: {}\n  studio-catalog:\n    external: true`;\nconst commands = [`docker compose down`, `docker compose down -v`];\n// Declared named volumes, including external volumes; no anonymous volumes or custom names.\n// Assumes resources exist; reports volume removal only, not containers or networks.\nfunction teardown(text, calls) {\n  const config = parse(text), names = Object.keys(config.volumes);\n  for (const name of names) {\n    const users = Object.entries(config.services).filter(([, s]) =>\n      s.volumes.some(v => v.split(':')[0] === name)).map(([n]) => n);\n    console.log(name + ':' + users.join(','));\n  }\n  for (const cli of calls) {\n    const remove = cli.split(' ').includes('-v');\n    const deleted = names.filter(n => remove && !config.volumes[n].external);\n    console.log((remove ? 'down-v' : 'down') + ':removed-volumes=' + (deleted.join(',') || 'none'));\n  }\n}\nteardown(compose, commands);",
      "partA": {
        "ask": "What does the art-studio teardown model print? Give the two volume-user lines followed by the two removal lines.",
        "accepted": [
          "studio-work:studio-editor,studio-archiver\nstudio-catalog:studio-editor\ndown:removed-volumes=none\ndown-v:removed-volumes=studio-work"
        ]
      },
      "partB": {
        "ask": "How does Compose normally distinguish resources belonging to different applications?",
        "options": [
          "It uses the host login name as a namespace for application resources.",
          "It uses the registry account name as a namespace for application resources.",
          "It uses the first service name as a namespace for application resources.",
          "It uses the project name as a namespace for application resources."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-networks-l2-s1-q13",
      "topicId": "dk-networks",
      "set": 1,
      "environment": "node",
      "code": "import { parse } from 'yaml';\nconst folder = 'aquarium';\nconst compose = `services:\n  reef-api:\n    image: reef-api:v1\n    environment:\n      DATABASE_URL: mongodb://localhost:27017/coral\n  reef-store:\n    image: mongo:7`;\n// Default Compose project/network: no name, -p, env overrides or explicit networks.\n// Same-network service DNS; no custom aliases or database authentication modeling.\nfunction repair(text, projectFolder) {\n  const config = parse(text);\n  const url = new URL(config.services['reef-api'].environment.DATABASE_URL);\n  const database = Object.keys(config.services).find(n => config.services[n].image.startsWith('mongo:'));\n  console.log('network:' + projectFolder + '_default');\n  url.hostname = database;\n  console.log('database:' + url.href);\n}\nrepair(compose, folder);",
      "partA": {
        "ask": "What does the aquarium network repair model print? Give the network name and repaired connection-string lines.",
        "accepted": [
          "network:aquarium_default\ndatabase:mongodb://reef-store:27017/coral"
        ]
      },
      "partB": {
        "ask": "Which description fits a user-defined Docker bridge network?",
        "options": [
          "It assigns an isolated guest kernel that routes traffic between member containers.",
          "It publishes member container ports on the host while creating the bridge.",
          "It provides container networking on one Docker host with service-name resolution.",
          "It stores shared application files in a network filesystem for member containers."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-health-l2-s1-q14",
      "topicId": "dk-health",
      "set": 1,
      "environment": "node",
      "code": "import { parse } from 'yaml';\nconst compose = `services:\n  greenhouse:\n    image: greenhouse:v1\n    restart: \"no\"\n    healthcheck:\n      test: [\"CMD\", \"check-greenhouse\"]\n      start_period: 20s\n      retries: 2`;\nconst results = [[5, false], [15, false], [25, false], [35, false]];\n// Supplied completed probe times; seconds only. Main process remains running.\n// Models streak reset and early success ending grace; no scheduling or orchestrator.\nfunction health(text, probes) {\n  const service = parse(text).services.greenhouse, check = service.healthcheck;\n  const grace = Number(check.start_period.slice(0, -1));\n  let started = false, failures = 0, status = 'starting';\n  for (const [time, success] of probes) {\n    if (success) { started = true; failures = 0; status = 'healthy'; }\n    else if (started || time >= grace) {\n      failures++;\n      if (failures >= check.retries) status = 'unhealthy';\n    }\n    console.log(time + 's:' + status + ':failures=' + failures);\n  }\n  const action = service.restart === 'no' ? 'keep-running' : 'policy-not-modeled';\n  console.log('action:' + action);\n}\nhealth(compose, results);",
      "partA": {
        "ask": "What does the greenhouse health model print? Give the four probe lines and the action line.",
        "accepted": [
          "5s:starting:failures=0\n15s:starting:failures=0\n25s:starting:failures=1\n35s:unhealthy:failures=2\naction:keep-running"
        ]
      },
      "partB": {
        "ask": "What does the timeout setting of a Docker health check limit?",
        "options": [
          "It limits how long a health probe may run before that probe is treated as failed.",
          "It limits how long the image pull may run before that pull is treated as failed.",
          "It limits how long the container may run before its process is treated as failed.",
          "It limits how long a client request may run before that request is treated as failed."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-registry-l2-s1-q15",
      "topicId": "dk-registry",
      "set": 1,
      "environment": "node",
      "code": "import assert from 'node:assert/strict';\nconst commands = `docker tag cinema:candidate cinema:production\ndocker build -t cinema:rebuilt .`;\nconst original = 'sha256:' + 'c'.repeat(64), changed = 'sha256:' + 'd'.repeat(64);\nconst registry = new Map([['cinema:candidate', original], ['cinema:preview', original]]);\n// Single-platform digest tokens; tag preserves content. Rebuild digest is a supplied result.\n// Changed build input produced changed; no assumption that every rebuild changes content.\n// Treats successful local operations as published; no authentication or registry I/O.\nfunction promote(text, observedBuildDigest) {\n  for (const line of text.split('\\n')) {\n    const args = line.split(' ');\n    if (args[1] === 'tag') registry.set(args[3], registry.get(args[2]));\n    if (args[1] === 'build') registry.set(args[args.indexOf('-t') + 1], observedBuildDigest);\n  }\n  assert.notEqual(original, observedBuildDigest);\n  console.log('retag-same:' + (registry.get('cinema:production') === original));\n  console.log('rebuild-same:' + (registry.get('cinema:rebuilt') === original));\n  const tags = [...registry].filter(([, digest]) => digest === original).map(([tag]) => tag).sort();\n  console.log('original-tags:' + tags.join(','));\n}\npromote(commands, changed);",
      "partA": {
        "ask": "What does the cinema promotion model print? Give all three lines. The rebuilt digest is an observed result from changed build input.",
        "accepted": [
          "retag-same:true\nrebuild-same:false\noriginal-tags:cinema:candidate,cinema:preview,cinema:production"
        ]
      },
      "partB": {
        "ask": "Why do image registries distinguish compressed layer bytes from unpacked image size?",
        "options": [
          "The registry encrypts filesystem blocks, while the runtime stores their decrypted form.",
          "The registry stores container memory snapshots, while the runtime stores filesystem blocks.",
          "The registry replaces filesystem contents with metadata, while the runtime restores source files.",
          "The registry transfers compressed layer blobs, while the runtime uses unpacked filesystem data."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-security-l2-s1-q16",
      "topicId": "dk-security",
      "set": 1,
      "environment": "node",
      "code": "import assert from 'node:assert/strict';\nconst dockerfile = `FROM vault-ui:latest AS desk\nFROM vault-api:2.4.1 AS broker\nFROM vault-agent@sha256:eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee AS watcher`;\nconst command = `docker run -v /var/run/docker.sock:/var/run/docker.sock vault-tool:v1`;\n// Audits tag versus sha256 references and direct Unix Docker-socket bind mounts.\n// Digest is illustrative, not fetched; no image vulnerability or daemon authorization audit.\nfunction audit(text, cli) {\n  for (const line of text.split('\\n')) {\n    const [, image, , stage] = line.split(' ');\n    const pinned = /@sha256:[0-9a-f]{64}$/.test(image);\n    console.log(stage + ':' + (pinned ? 'pinned' : 'mutable-tag'));\n  }\n  const args = cli.split(' '), mount = args[args.indexOf('-v') + 1];\n  assert(mount);\n  const source = mount.split(':')[0];\n  console.log('socket:' + (source === '/var/run/docker.sock' ? 'daemon-control-risk' : 'not-detected'));\n}\naudit(dockerfile, command);",
      "partA": {
        "ask": "What does the vault service audit print? Give the three stage findings and the socket finding.",
        "accepted": [
          "desk:mutable-tag\nbroker:mutable-tag\nwatcher:pinned\nsocket:daemon-control-risk"
        ]
      },
      "partB": {
        "ask": "What is the purpose of running a container process as a non-root user?",
        "options": [
          "It changes the container to a separate kernel with reduced host integration privileges.",
          "It reduces process privileges and limits damage from some application security compromises.",
          "It moves the application files into encrypted image layers protected from other users.",
          "It provides the application with a separate daemon that filters incoming network traffic."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `audit` evaluates the three base-image references and the socket mount.",
        "keyPoints": [
          "`desk` uses a mutable `latest` tag.",
          "`broker` uses a version tag that can also be reassigned.",
          "`watcher` uses a content digest, so its base reference is pinned.",
          "Mounting `/var/run/docker.sock` can grant powerful control over the Docker daemon and host."
        ],
        "modelAnswer": "The helper reads the base image for each named stage. Neither the `latest` tag for `desk` nor the version tag for `broker` fixes a content digest. The digest reference for `watcher` does pin content, although it says nothing about vulnerabilities. The socket source matches `/var/run/docker.sock`, so the audit flags access that can allow control of the daemon and its host."
      }
    },
    {
      "id": "dk-debug-l2-s1-q17",
      "topicId": "dk-debug",
      "set": 1,
      "environment": "node",
      "code": "import assert from 'node:assert/strict';\nconst dockerfile = `FROM alpine\nCMD [\"echo\",\"parcel-ready\"]`;\nconst states = ['created', 'running', 'exited'];\nconst goals = ['read stdout', 'read configuration'];\n// Explicit exec echo exits successfully; supplied lifecycle states, default logging.\n// No inherited entrypoint, restart policy, shell parsing, or live Docker calls.\nfunction diagnose(text, lifecycle, requests) {\n  let cmd;\n  for (const line of text.split('\\n')) if (line.startsWith('CMD ')) cmd = JSON.parse(line.slice(4));\n  const tools = { 'read stdout': 'docker logs parcel-labeler', 'read configuration': 'docker inspect parcel-labeler' };\n  for (const goal of requests) console.log(goal + ':' + tools[goal]);\n  assert.equal(cmd[0], 'echo');\n  const final = lifecycle.at(-1);\n  console.log('state:' + final);\n  console.log('reason:' + (final === 'exited' ? 'echo-finished' : 'still-active'));\n}\ndiagnose(dockerfile, states, goals);",
      "partA": {
        "ask": "What does the parcel labeler diagnostic model print? Give all four lines.",
        "accepted": [
          "read stdout:docker logs parcel-labeler\nread configuration:docker inspect parcel-labeler\nstate:exited\nreason:echo-finished"
        ]
      },
      "partB": {
        "ask": "Why does `docker exec` require a running container?",
        "options": [
          "It adds a new filesystem layer to the image used to create the container.",
          "It restarts the image build process using the container filesystem as input.",
          "It replaces the stopped container with a new container from the same image.",
          "It starts an additional process within the environment of the running container."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-ci-l2-s1-q18",
      "topicId": "dk-ci",
      "set": 1,
      "environment": "node",
      "code": "import { parse } from 'yaml';\nconst workflow = String.raw`on: [push, pull_request]\njobs:\n  fossil-check:\n    if: github.ref == 'refs/heads/main'\n    runs-on: ubuntu-latest\n    steps: [{run: \"echo check\"}]\n  fossil-publish:\n    if: startsWith(github.ref, 'refs/tags/v')\n    runs-on: ubuntu-latest\n    steps:\n      - uses: docker/build-push-action@v6\n        with:\n          push: ${'$'}{{ github.event_name != 'pull_request' }}`;\n// Evaluates these exact conditions, not arbitrary expressions; jobs succeed if selected.\n// Fork PR is approved to run; no auth, action execution, trigger filters or needs graph.\nfunction evaluate(condition, event) {\n  if (condition.startsWith('startsWith')) return event.ref.startsWith('refs/tags/v');\n  if (condition.includes('github.ref ==')) return event.ref === 'refs/heads/main';\n  return event.name !== 'pull_request';\n}\nconst config = parse(workflow);\nconst events = [\n  { name: 'push', ref: 'refs/heads/main', label: 'main' },\n  { name: 'push', ref: 'refs/tags/v3.1.0', label: 'version' },\n  { name: 'pull_request', ref: 'refs/pull/23/merge', label: 'fork-pr' }\n];\nfor (const event of events) {\n  const jobs = Object.entries(config.jobs).filter(([, j]) => evaluate(j.if, event));\n  const push = jobs.some(([, j]) => j.steps.some(s => s.with && evaluate(s.with.push, event)));\n  console.log(event.label + ':jobs=' + (jobs.map(([n]) => n).join(',') || 'none') + ':push=' + push);\n}",
      "partA": {
        "ask": "What does the fossil catalog workflow model print? Give the three event lines in order.",
        "accepted": [
          "main:jobs=fossil-check:push=false\nversion:jobs=fossil-publish:push=true\nfork-pr:jobs=none:push=false"
        ]
      },
      "partB": {
        "ask": "How are ordinary repository secrets handled for a `pull_request` workflow from a fork?",
        "options": [
          "They are copied into the fork repository settings for the duration of the workflow.",
          "They are supplied after the contributor adds a registry permission to the workflow.",
          "They are withheld from the runner, apart from the specially provided `GITHUB_TOKEN`.",
          "They are embedded into the checked-out source tree before the first workflow step."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-containers-l2-s2-q01",
      "topicId": "dk-containers",
      "set": 2,
      "environment": "node",
      "code": "// .mjs\nimport assert from 'node:assert/strict';\nconst command = `docker run -d bakery-oven:2`;\nconst items = [{ name: 'recipe', readOnly: true }, { name: 'morning', running: true }];\n// Successful detached runs; no restarts, exits, or container name collisions.\nfunction startThree(line, records) {\n  assert.equal(line.split(' ')[1], 'run');\n  const image = line.split(' ').at(-1);\n  const containers = [];\n  for (let n = 0; n < 3; n++) containers.push({ image, running: true });\n  const kind = item => Object.hasOwn(item, 'running') ? 'container' :\n    item.readOnly === true ? 'image' : 'unknown';\n  return [containers.filter(c => c.running).length, records.map(r => r.name + ':' + kind(r)).join(',')];\n}\nconsole.log(startThree(command, items).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, preserving case and punctuation.",
        "accepted": [
          "3\nrecipe:image,morning:container"
        ]
      },
      "partB": {
        "ask": "Which statement describes the kernel used by a typical Linux container?",
        "options": [
          "It boots a guest Linux kernel supplied by its image filesystem.",
          "It obtains a separate kernel from its registry manifest.",
          "It shares the kernel of the Linux host running the engine.",
          "It uses an application kernel installed with its packages."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step in your own words how `startThree` counts running containers and classifies `recipe` and `morning`.",
        "keyPoints": [
          "Three successful `docker run` calls create three containers.",
          "The runs reuse the `bakery-oven:2` image.",
          "`readOnly` identifies `recipe` in these simplified records.",
          "The `running` field identifies `morning` as a container."
        ],
        "modelAnswer": "`startThree` simulates three successful runs of `bakery-oven:2`. It stores three separate running container records, so the first line is `3`. In these simplified records, `recipe` has the image marker `readOnly`. The `running` field marks `morning` as a container, giving `recipe:image,morning:container`."
      }
    },
    {
      "id": "dk-images-l2-s2-q02",
      "topicId": "dk-images",
      "set": 2,
      "environment": "node",
      "code": "// .mjs\nimport assert from 'node:assert/strict';\nconst command = `docker image tag gallery-print:next gallery-print:stable`;\nconst oldDigest = 'sha256:' + 'a'.repeat(64);\nconst newDigest = 'sha256:' + 'b'.repeat(64);\nconst tags = { 'gallery-print:stable': oldDigest, 'gallery-print:next': newDigest };\nconst refs = ['gallery-print:stable', 'gallery-print@' + oldDigest, 'gallery-print:2.4'];\n// Existing local images and mutable tags; no registry policy or platform selection.\nfunction retag(line, names) {\n  const words = line.split(' ');\n  assert.ok(names[words[3]]);\n  names[words[4]] = names[words[3]];\n  return names[words[4]];\n}\nconsole.log(retag(command, tags));\nconsole.log(refs.map(r => r.includes('@sha256:') ? 'pinned' : 'movable').join(','));",
      "partA": {
        "ask": "What does this print? Give every output line in order, preserving case and punctuation.",
        "accepted": [
          "sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\nmovable,pinned,movable"
        ]
      },
      "partB": {
        "ask": "What does the default `latest` tag tell a developer about an image?",
        "options": [
          "It is a conventional tag name chosen by the publisher.",
          "It identifies the newest release by its creation timestamp.",
          "It marks a release whose dependencies passed a security scan.",
          "It selects the version with the largest semantic version number."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-run-l2-s2-q03",
      "topicId": "dk-run",
      "set": 2,
      "environment": "node",
      "code": "// .mjs\nimport assert from 'node:assert/strict';\nconst commands = `docker run --rm --name kiosk-temp ticket-desk:4\ndocker run --name kiosk-keep ticket-desk:4`;\n// Linux default stop signal; main process survives the grace period; no volumes.\nfunction simulate(text) {\n  const records = text.split('\\n').map(line => {\n    const words = line.split(' ');\n    return { name: words[words.indexOf('--name') + 1], remove: words.includes('--rm') };\n  });\n  const signals = [];\n  for (const c of records) {\n    signals.push(c.name + ':SIGTERM', c.name + ':SIGKILL');\n    c.exited = true;\n  }\n  assert.ok(records.every(c => c.exited));\n  return [records.filter(c => !c.remove).map(c => c.name).join(','), signals.join(',')];\n}\nconsole.log(simulate(commands).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, preserving case and punctuation.",
        "accepted": [
          "kiosk-keep\nkiosk-temp:SIGTERM,kiosk-temp:SIGKILL,kiosk-keep:SIGTERM,kiosk-keep:SIGKILL"
        ]
      },
      "partB": {
        "ask": "Which description best fits the `--init` option for a Linux container?",
        "options": [
          "It installs a service manager from the image package repository.",
          "It changes the application stop signal to a forced termination.",
          "It keeps an exited application running through a restart policy.",
          "It runs a small init process that forwards signals and reaps children."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-dockerfile-l2-s2-q04",
      "topicId": "dk-dockerfile",
      "set": 2,
      "environment": "node",
      "code": "// .mjs\nimport { posix } from 'node:path';\nconst dockerfile = `FROM node:22\nWORKDIR /app\nCOPY library-index.mjs shelves/\nCMD [\"node\",\"old-catalog.mjs\"]\nCMD [\"node\",\"shelves/library-index.mjs\"]`;\n// One-line instructions, one file source, absolute WORKDIR, JSON CMD; no inheritance.\nfunction inspect(text) {\n  let cwd = '/', copied = '', cmd = [];\n  for (const line of text.split('\\n')) {\n    const i = line.indexOf(' '), op = line.slice(0, i), value = line.slice(i + 1);\n    if (op === 'WORKDIR') cwd = value;\n    if (op === 'COPY') {\n      const [source, dest] = value.split(' ');\n      copied = posix.resolve(cwd, dest, posix.basename(source));\n    }\n    if (op === 'CMD') cmd = JSON.parse(value);\n  }\n  return [copied, cmd.join(' ')];\n}\nconsole.log(inspect(dockerfile).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, preserving case and punctuation.",
        "accepted": [
          "/app/shelves/library-index.mjs\nnode shelves/library-index.mjs"
        ]
      },
      "partB": {
        "ask": "What role does the `EXPOSE` instruction play in an image?",
        "options": [
          "It allocates a matching host port when the image is built.",
          "It documents the intended listening ports for container traffic.",
          "It configures the application to bind to the declared socket.",
          "It creates a host firewall rule for the listed container port number."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-node-image-l2-s2-q05",
      "topicId": "dk-node-image",
      "set": 2,
      "environment": "node",
      "code": "// .mjs\nimport { posix } from 'node:path';\nconst dockerfile = `FROM node:22\nWORKDIR /srv/florist\nCOPY package.json .\nCOPY bouquet.mjs ./src/\nRUN npm ci`;\nconst files = ['package.json', 'bouquet.mjs'];\n// Absolute WORKDIR and one COPY; npm check models missing-lock preconditions, not installation.\nfunction inspect(text, list) {\n  const lines = text.split('\\n');\n  const cwd = lines.find(l => l.startsWith('WORKDIR ')).slice(8);\n  const [source, dest] = lines.filter(l => l.startsWith('COPY ')).at(-1).slice(5).split(' ');\n  const locked = list.includes('package-lock.json') || list.includes('npm-shrinkwrap.json');\n  const result = tool => tool === 'ci' && !locked ? 'missing-lock failure' : 'no missing-lock failure';\n  return [cwd, posix.resolve(cwd, dest, source), 'ci:' + result('ci'), 'install:' + result('install')];\n}\nconsole.log(inspect(dockerfile, files).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, preserving case and punctuation.",
        "accepted": [
          "/srv/florist\n/srv/florist/src/bouquet.mjs\nci:missing-lock failure\ninstall:no missing-lock failure"
        ]
      },
      "partB": {
        "ask": "What does the `alpine` suffix usually indicate in an official Node image tag?",
        "options": [
          "It uses a Debian base with reduced development package contents.",
          "It uses Alpine Linux and its musl C library as the base.",
          "It includes a browser runtime for frontend integration testing.",
          "It contains a precompiled production bundle from the application."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-cache-l2-s2-q06",
      "topicId": "dk-cache",
      "set": 2,
      "environment": "node",
      "code": "// .mjs\nimport assert from 'node:assert/strict';\nconst before = `FROM node:22\nWORKDIR /opt/cinema\nCOPY package.json .\nRUN npm install --omit=dev\nCOPY . .\nRUN npm run build`;\nconst after = before.replace('--omit=dev', '--include=dev');\nconst ignore = `.env\nnode_modules`;\nconst files = ['package.json', 'screen.mjs', '.env', 'node_modules/seat.js', 'posters/logo.svg'];\n// One stage, fixed context/base; exact ignored names/directories, no globs or negations.\nfunction rebuild(oldText, newText, names, excluded) {\n  const oldLines = oldText.split('\\n'), lines = newText.split('\\n');\n  const first = lines.findIndex((line, i) => line !== oldLines[i]);\n  assert.ok(first >= 0);\n  const rebuilt = lines.slice(first).filter(l => /^(RUN|COPY|ADD) /.test(l));\n  const rules = excluded.split('\\n');\n  const copied = names.filter(f => !rules.some(r => f === r || f.startsWith(r + '/')));\n  return [rebuilt.join(' | '), copied.join(',')];\n}\nconsole.log(rebuild(before, after, files, ignore).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, preserving case and punctuation.",
        "accepted": [
          "RUN npm install --include=dev | COPY . . | RUN npm run build\npackage.json,screen.mjs,posters/logo.svg"
        ]
      },
      "partB": {
        "ask": "Why can a `RUN` instruction use a BuildKit cache mount for package downloads?",
        "options": [
          "It records downloaded archives inside the resulting application bundle.",
          "It shares a running container filesystem with the package registry.",
          "It embeds the host package directory into the resulting image manifest.",
          "It stores reusable downloads outside the resulting image layer."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step in your own words how `rebuild` finds the rebuilt filesystem layers and the files included by `COPY . .`.",
        "keyPoints": [
          "The changed `RUN` text is the first cache mismatch.",
          "That `RUN` and the later `COPY` and `RUN` rebuild.",
          "`WORKDIR` is not counted as a filesystem layer here.",
          "The ignore rules exclude `.env` and the `node_modules` subtree."
        ],
        "modelAnswer": "The first differing instruction changes `--omit=dev` to `--include=dev`. The helper lists that `RUN` and the later filesystem instructions as rebuilt. It then applies the ignore rules before simulating `COPY . .`. This leaves `package.json`, `screen.mjs`, and `posters/logo.svg` in the copied file list."
      }
    },
    {
      "id": "dk-cmd-entrypoint-l2-s2-q07",
      "topicId": "dk-cmd-entrypoint",
      "set": 2,
      "environment": "node",
      "code": "// .mjs\nimport assert from 'node:assert/strict';\nconst dockerfile = `FROM node:22\nENTRYPOINT [\"node\",\"harbor-agent.mjs\"]\nCMD [\"--watch\"]`;\n// JSON CMD; shell comparison assumes a non-forwarding shell without exec or init.\nfunction launch(text, runArgs) {\n  const lines = text.split('\\n');\n  const value = lines.find(l => l.startsWith('ENTRYPOINT ')).slice(11);\n  const exec = value.startsWith('['), entry = exec ? JSON.parse(value) : ['/bin/sh', '-c', value];\n  const cmd = JSON.parse(lines.find(l => l.startsWith('CMD ')).slice(4));\n  assert.ok(Array.isArray(runArgs));\n  return { argv: exec ? entry.concat(runArgs.length ? runArgs : cmd) : entry, receives: exec };\n}\nconst normal = launch(dockerfile, []);\nconst shellfile = dockerfile.replace('[\"node\",\"harbor-agent.mjs\"]', 'node harbor-agent.mjs');\nconsole.log(normal.argv.join(' '));\nconsole.log('exec:' + normal.receives + ',shell:' + launch(shellfile, []).receives);",
      "partA": {
        "ask": "What does this print? Give every output line in order, preserving case and punctuation.",
        "accepted": [
          "node harbor-agent.mjs --watch\nexec:true,shell:false"
        ]
      },
      "partB": {
        "ask": "What does `STOPSIGNAL` configure for a container created from an image?",
        "options": [
          "It specifies the initial signal used when requesting a container stop.",
          "It configures the signal emitted by a failing health check probe.",
          "It specifies the signal delivered to a process started with `docker exec`.",
          "It configures the signal used to resume a process after a pause."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-multistage-l2-s2-q08",
      "topicId": "dk-multistage",
      "set": 2,
      "environment": "node",
      "code": "// .mjs\nimport assert from 'node:assert/strict';\nconst dockerfile = `FROM node:22 AS forge\nRUN touch /statue.js /chisel.txt\nFROM scratch\nCOPY --from=0 /statue.js /display-a.js\nCOPY --from=forge /statue.js /display-b.js`;\n// Absolute file paths, touch and single-file COPY; scratch final stage, no inherited files.\nfunction assemble(text) {\n  const stages = [], names = {};\n  let current;\n  for (const line of text.split('\\n')) {\n    const words = line.split(' ');\n    if (words[0] === 'FROM') {\n      current = new Set(); stages.push(current);\n      if (words[2] === 'AS') names[words[3]] = stages.length - 1;\n    }\n    if (words[0] === 'RUN') words.slice(2).forEach(f => current.add(f));\n    if (words[0] === 'COPY') {\n      const ref = words[1].split('=')[1], index = /^\\d+$/.test(ref) ? Number(ref) : names[ref];\n      assert.ok(stages[index].has(words[2])); current.add(words[3]);\n    }\n  }\n  return [current.has('/display-a.js') + ',' + current.has('/display-b.js'), current.has('/chisel.txt') ? 'present' : 'absent'];\n}\nconsole.log(assemble(dockerfile).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, preserving case and punctuation.",
        "accepted": [
          "true,true\nabsent"
        ]
      },
      "partB": {
        "ask": "What does `docker build --target forge` select in a multi-stage build?",
        "options": [
          "The runtime container name selected to test the completed application.",
          "The host directory that receives the completed image filesystem.",
          "The build stage used as the final result of that build invocation.",
          "The registry namespace used to upload the completed image layers."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-ports-l2-s2-q09",
      "topicId": "dk-ports",
      "set": 2,
      "environment": "node",
      "code": "// .mjs\nimport assert from 'node:assert/strict';\nconst command = `docker run -p 127.0.0.1:8080:80 observatory-web:5`;\nconst database = 'postgres://reader@localhost:5432/stars';\n// Docker Desktop, Engine 28+, ordinary bridge/NAT publishing; no direct routing or proxies.\nfunction endpoints(line, connection) {\n  const words = line.split(' '), mapping = words[words.indexOf('-p') + 1];\n  const [bind, hostPort, containerPort] = mapping.split(':');\n  assert.equal(containerPort, '80');\n  const target = new URL(connection);\n  if (target.hostname === 'localhost') target.hostname = 'host.docker.internal';\n  return [target.href, bind === '127.0.0.1' ? 'same machine' : 'network', 'http://' + bind + ':' + hostPort];\n}\nconsole.log(endpoints(command, database).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, preserving case and punctuation.",
        "accepted": [
          "postgres://reader@host.docker.internal:5432/stars\nsame machine\nhttp://127.0.0.1:8080"
        ]
      },
      "partB": {
        "ask": "What does a service need to do for traffic arriving on its container network interface?",
        "options": [
          "Bind to a reachable interface such as `0.0.0.0` inside the container.",
          "Bind to the host publishing address inside the container process.",
          "Bind to the registry address selected while pulling the image.",
          "Bind to the Compose project name used when starting the service."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-env-l2-s2-q10",
      "topicId": "dk-env",
      "set": 2,
      "environment": "node",
      "code": "// .mjs\nimport assert from 'node:assert/strict';\nconst dockerfile = `FROM node:22\nARG VITE_TOUR_REGION=west\nRUN VITE_TOUR_REGION=$VITE_TOUR_REGION npm run build`;\nconst command = `docker build --build-arg VITE_TOUR_REGION=east -t tour-portal:6 .`;\n// One ARG override; build embeds the referenced import.meta.env VITE_ value in a served bundle.\nfunction bundle(text, line) {\n  const declaration = text.split('\\n').find(l => l.startsWith('ARG ')).slice(4);\n  const [key, fallback] = declaration.split('=');\n  const words = line.split(' '), assignment = words[words.indexOf('--build-arg') + 1];\n  const [overrideKey, value] = assignment.split('=');\n  assert.equal(overrideKey, key);\n  const used = value ?? fallback;\n  const publicBundle = JSON.stringify({ region: used });\n  return [used, publicBundle.includes(used) ? 'reachable' : 'not reachable'];\n}\nconsole.log(bundle(dockerfile, command).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, preserving case and punctuation.",
        "accepted": [
          "east\nreachable"
        ]
      },
      "partB": {
        "ask": "How does an image-level `ENV` value affect a newly created container?",
        "options": [
          "It initializes the host shell environment used to invoke the container.",
          "It provides a build secret that disappears before container creation.",
          "It modifies the registry environment associated with the image tag.",
          "It supplies a runtime environment default that container creation can override."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-volumes-l2-s2-q11",
      "topicId": "dk-volumes",
      "set": 2,
      "environment": "node",
      "code": "// .mjs\nimport assert from 'node:assert/strict';\nconst command = `docker run --name archive-db -v archive-records:/data/db -v /data/configdb mongo:7`;\nconst remove = `docker rm archive-db`;\n// Default mongod data path; two volumes, stopped container; no rm -v, --rm, or prune.\nfunction storage(run, removal) {\n  const words = run.split(' '), mounts = [];\n  for (let i = 0; i < words.length; i++) if (words[i] === '-v') {\n    const parts = words[++i].split(':');\n    mounts.push(parts.length === 1 ? { type: 'anonymous', target: parts[0] } :\n      { type: 'named', name: parts[0], target: parts[1] });\n  }\n  const data = mounts.find(m => m.target === '/data/db');\n  const flags = removal.split(' ');\n  assert.equal(flags.at(-1), 'archive-db');\n  const remaining = mounts.filter(m => !(flags.includes('-v') && m.type === 'anonymous'));\n  return [data.target + ':' + data.name, remaining.length];\n}\nconsole.log(storage(command, remove).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, preserving case and punctuation.",
        "accepted": [
          "/data/db:archive-records\n2"
        ]
      },
      "partB": {
        "ask": "Which statement describes a bind mount used by a development container?",
        "options": [
          "It stores files in the registry alongside the referenced image tag.",
          "It stores files in a private layer belonging to the container image.",
          "It exposes a host filesystem path at a path inside the container.",
          "It exposes a named storage object managed through the volume driver."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step in your own words how `storage` finds the data mount and counts volumes after `docker rm archive-db`.",
        "keyPoints": [
          "Default `mongod` database files use `/data/db`.",
          "`archive-records` is the named volume mounted there.",
          "The `/data/configdb` mount creates an anonymous volume.",
          "Plain `docker rm` leaves the two volumes behind."
        ],
        "modelAnswer": "`storage` reads the two mount arguments and distinguishes a named source from a target without a source. It finds `archive-records` mounted at `/data/db`, the default database path. The other mount is an anonymous volume at `/data/configdb`. Because the removal command has no `-v` and the container was not created with `--rm`, the two volumes remain."
      }
    },
    {
      "id": "dk-compose-l2-s2-q12",
      "topicId": "dk-compose",
      "set": 2,
      "environment": "node",
      "code": "// .cjs\nconst { parse } = require('yaml');\nconst compose = String.raw`services:\n  lantern:\n    image: festival-light:3\n    ports: [\"${'$'}{PORT:-5000}:80\"]\n    volumes: [\"lantern-data:/var/lib/lantern\"]\nvolumes:\n  lantern-data: {}\n  shared-stage: { external: true }`;\n// One VAR:-default expression; project containers/networks and declared volumes, no orphans.\nfunction plan(text, env, command) {\n  const expanded = text.replace(/\\$\\{(\\w+):-([^}]+)\\}/g, (_, key, fallback) => env[key] || fallback);\n  const config = parse(expanded);\n  const named = Object.entries(config.volumes).filter(([, v]) => !v.external).map(([k]) => k);\n  const removed = ['containers', 'project networks'];\n  if (command.split(' ').includes('-v')) removed.push(...named);\n  return [config.services.lantern.ports[0], removed.join(',')];\n}\nconsole.log(plan(compose, {}, 'docker compose down').join('\\n'));\nconsole.log(plan(compose, { PORT: '6100' }, 'docker compose down -v').join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, preserving case and punctuation.",
        "accepted": [
          "5000:80\ncontainers,project networks\n6100:80\ncontainers,project networks,lantern-data"
        ]
      },
      "partB": {
        "ask": "What is the role of `docker compose config` during development?",
        "options": [
          "It launches the project services and records their runtime output.",
          "It renders the resolved Compose model after merges and interpolation.",
          "It edits the project source file to apply the host environment values.",
          "It uploads the project configuration as metadata to an image registry."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-networks-l2-s2-q13",
      "topicId": "dk-networks",
      "set": 2,
      "environment": "node",
      "code": "// .cjs\nconst { parse } = require('yaml');\nconst compose = `services:\n  orchard-api:\n    image: orchard-service:3\n    networks: [grove]\n  orchard-db:\n    image: postgres:17\n    networks: [grove]\n  orchard-metrics:\n    image: orchard-monitor:2\n    networks: [telemetry]\nnetworks:\n  grove: {}\n  telemetry: {}`;\nconst uri = 'postgres://picker@localhost:5432/harvest';\n// DNS/connectivity on shared Compose networks; no published ports, extra routes, or firewalls.\nfunction connectivity(text, connection) {\n  const services = parse(text).services, keys = Object.keys(services);\n  const target = new URL(connection); target.hostname = 'orchard-db';\n  const reach = (a, b) => services[a].networks.some(n => services[b].networks.includes(n));\n  return [target.href, ...keys.map(a => a + ':' + keys.map(b => reach(a, b) ? 'yes' : 'no').join(','))];\n}\nconsole.log(connectivity(compose, uri).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, preserving case and punctuation.",
        "accepted": [
          "postgres://picker@orchard-db:5432/harvest\norchard-api:yes,yes,no\norchard-db:yes,yes,no\norchard-metrics:no,no,yes"
        ]
      },
      "partB": {
        "ask": "Which description best fits the default network of a Compose project?",
        "options": [
          "It is a registry network where image tags resolve to published services.",
          "It is a host network where service names become public DNS records.",
          "It is a storage network where volume names resolve to mounted directories.",
          "It is a project network where services can resolve one another by name."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-health-l2-s2-q14",
      "topicId": "dk-health",
      "set": 2,
      "environment": "node",
      "code": "// .cjs\nconst { parse } = require('yaml');\nconst compose = `services:\n  clinic-db:\n    image: postgres:16\n    healthcheck: { test: [CMD, pg_isready], start_period: 20s, retries: 2 }\n  clinic-desk:\n    image: clinic-reception:4\n    depends_on:\n      clinic-db: { condition: service_healthy }`;\nconst probes = [[5, false], [15, false], [25, false], [35, true]];\n// Probe completion times in seconds; no timeouts/restarts; an early success ends startup grace.\nfunction schedule(text, results) {\n  const services = parse(text).services, check = services['clinic-db'].healthcheck;\n  let status = 'starting', failures = 0, started = false;\n  const trace = ['start:clinic-db'], states = [];\n  for (const [time, ok] of results) {\n    if (ok) { started = true; failures = 0; status = 'healthy'; }\n    else if (started || time >= parseInt(check.start_period)) {\n      if (++failures >= check.retries) status = 'unhealthy';\n    }\n    states.push(time + ':' + status);\n    if (status !== 'healthy') trace.push('wait:' + time);\n    else { trace.push('healthy:' + time); break; }\n  }\n  if (status === 'healthy' && services['clinic-desk'].depends_on['clinic-db'].condition === 'service_healthy') trace.push('start:clinic-desk');\n  return [states.join(','), trace.join(',')];\n}\nconsole.log(schedule(compose, probes).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, preserving case and punctuation.",
        "accepted": [
          "5:starting,15:starting,25:starting,35:healthy\nstart:clinic-db,wait:5,wait:15,wait:25,healthy:35,start:clinic-desk"
        ]
      },
      "partB": {
        "ask": "What typically happens when a standalone Docker container becomes unhealthy?",
        "options": [
          "Its health status changes while the main process can keep running.",
          "Its restart policy treats the unhealthy result as a process exit.",
          "Its published ports are removed from the host network configuration.",
          "Its running process is paused until the next successful health check."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-registry-l2-s2-q15",
      "topicId": "dk-registry",
      "set": 2,
      "environment": "node",
      "code": "// .mjs\nimport assert from 'node:assert/strict';\nconst commands = `docker tag roastery:batch roastery:stable\ndocker build -t roastery:fresh .\ndocker image tag roastery:batch roastery:backup`;\nconst digest = 'sha256:' + 'c'.repeat(64);\nconst listing = [ ['batch', digest], ['stable', digest], ['fresh', 'sha256:' + 'd'.repeat(64)], ['backup', digest] ];\n// Existing source images; classify tag versus build invocations, not cache hits or push operations.\nfunction summarize(text, rows, wanted) {\n  const labels = text.split('\\n').map(line => {\n    const words = line.split(' '), verb = words[1] === 'image' ? words[2] : words[1];\n    assert.ok(['tag', 'build'].includes(verb));\n    return verb === 'tag' ? 'adds-name' : 'builds-image';\n  });\n  return [rows.filter(([, hash]) => hash === wanted).map(([tag]) => tag).join(','), labels.join(',')];\n}\nconsole.log(summarize(commands, listing, digest).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, preserving case and punctuation.",
        "accepted": [
          "batch,stable,backup\nadds-name,builds-image,adds-name"
        ]
      },
      "partB": {
        "ask": "What is the purpose of an image registry in a deployment workflow?",
        "options": [
          "It schedules application processes across the available runtime hosts.",
          "It attaches persistent storage directories to running application containers.",
          "It stores image artifacts so authorized clients can push and pull them.",
          "It resolves container service names across the application runtime network."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-security-l2-s2-q16",
      "topicId": "dk-security",
      "set": 2,
      "environment": "node",
      "code": "// .mjs\nimport assert from 'node:assert/strict';\nconst command = `docker run -v /var/run/docker.sock:/var/run/docker.sock vault-auditor:2`;\nconst dockerfile = `FROM node:22\nWORKDIR /srv/vault\nENV VAULT_PASSWORD=sample\nCOPY .env /srv/vault/.env\nRUN rm /srv/vault/.env\nUSER root\nCMD [\"node\",\"vault.mjs\"]`;\n// Narrow audit policy: socket access, literal password ENV, copied .env, final explicit root USER.\n// No base-image inspection, generic secret detection, permission checks, or vulnerability scanning.\nfunction audit(run, text) {\n  const lines = text.split('\\n'), findings = [];\n  const socket = run.includes('-v /var/run/docker.sock:/var/run/docker.sock');\n  if (socket) findings.push('daemon access');\n  if (lines.some(l => l.startsWith('ENV VAULT_PASSWORD='))) findings.push('password metadata');\n  if (lines.some(l => l.startsWith('COPY .env '))) findings.push('secret layer');\n  const user = lines.filter(l => l.startsWith('USER ')).at(-1);\n  if (user === 'USER root') findings.push('root runtime');\n  assert.ok(findings.length);\n  return [socket ? 'high risk:daemon access' : 'no socket finding', findings.length];\n}\nconsole.log(audit(command, dockerfile).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, preserving case and punctuation.",
        "accepted": [
          "high risk:daemon access\n4"
        ]
      },
      "partB": {
        "ask": "What does `--read-only` primarily change for a container?",
        "options": [
          "It prevents clients from downloading the container image layers.",
          "It prevents ordinary writes to the container root filesystem.",
          "It prevents the process from opening outbound network connections.",
          "It prevents host users from inspecting the container runtime state."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step in your own words why `audit` reports socket risk and how it reaches its finding count.",
        "keyPoints": [
          "The Docker socket mount grants access to the daemon API.",
          "`ENV VAULT_PASSWORD` leaves a password in image configuration.",
          "Deleting the copied `.env` later does not erase its earlier layer.",
          "The final `USER root` triggers the runtime-user policy finding."
        ],
        "modelAnswer": "`audit` first flags the socket mount because it exposes the Docker daemon API. It then flags the literal password in `ENV VAULT_PASSWORD` and the secret copied from `.env`. The later `RUN rm` does not erase the secret from the earlier image layer. Finally, `USER root` triggers the runtime-user finding, bringing the total to four."
      }
    },
    {
      "id": "dk-debug-l2-s2-q17",
      "topicId": "dk-debug",
      "set": 2,
      "environment": "node",
      "code": "// .cjs\nconst { parse } = require('yaml');\nconst compose = `services:\n  courier-worker:\n    image: courier-app:8\n    command: [node, -e, \"console.log('parcel checked')\"]\n  courier-store:\n    image: mongo:7`;\nconst dockerfile = `FROM node:22\nCMD [\"node\",\"-e\",\"console.log('parcel checked')\"]`;\nconst states = [{ name: 'courier-worker', state: 'exited', exitCode: 0 }, { name: 'courier-store', state: 'running' }];\nconst error = 'ECONNREFUSED localhost:27017';\n// Exact one-shot CMD, no restart policy; Compose default network and a listening MongoDB peer.\nfunction diagnose(text, yaml, records, message) {\n  const config = parse(yaml), cmd = JSON.parse(text.split('\\n').find(l => l.startsWith('CMD ')).slice(4));\n  const worker = records.find(r => r.name === 'courier-worker');\n  const oneShot = cmd[1] === '-e' && cmd[2] === \"console.log('parcel checked')\";\n  const reason = worker.state === 'exited' && worker.exitCode === 0 && oneShot ? 'one-shot command completed' : 'investigate';\n  const host = Object.keys(config.services).find(n => config.services[n].image.startsWith('mongo:'));\n  return [reason, message.replace('localhost', host)];\n}\nconsole.log(diagnose(dockerfile, compose, states, error).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, preserving case and punctuation.",
        "accepted": [
          "one-shot command completed\nECONNREFUSED courier-store:27017"
        ]
      },
      "partB": {
        "ask": "What is the primary purpose of `docker logs` when debugging an application?",
        "options": [
          "It shows captured standard output and standard error from the container.",
          "It reads the package installation history stored in the image layers.",
          "It reads the host kernel event stream for the container network driver.",
          "It shows changes to files inside the container writable filesystem layer."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-ci-l2-s2-q18",
      "topicId": "dk-ci",
      "set": 2,
      "environment": "node",
      "code": "// .cjs\nconst { parse } = require('yaml');\nconst workflow = String.raw`jobs:\n  publish:\n    steps:\n      - uses: docker/build-push-action@v6\n        with:\n          push: ${'$'}{{ github.event_name != 'pull_request' }}\n          tags: docker.io/skyteam/Weather-ui:rc1`;\nconst event = { event_name: 'pull_request', fork: true };\n// This exact event guard and one otherwise valid Docker Hub name; no credentials or full expression parser.\nfunction check(text, context) {\n  const settings = parse(text).jobs.publish.steps[0].with;\n  const expected = \"$\" + \"{{ github.event_name != 'pull_request' }}\";\n  const pushes = settings.push === expected && context.event_name !== 'pull_request';\n  const repository = settings.tags.split(':')[0].split('/').at(-1);\n  const valid = repository === repository.toLowerCase();\n  return ['push:' + pushes, 'image:' + (valid ? 'accepted' : 'refused')];\n}\nconsole.log(check(workflow, event).join('\\n'));",
      "partA": {
        "ask": "What does this print? Give every output line in order, preserving case and punctuation.",
        "accepted": [
          "push:false\nimage:refused"
        ]
      },
      "partB": {
        "ask": "Why do many CI workflows log in to a registry before pushing an image?",
        "options": [
          "Login creates a public image tag from the current repository branch.",
          "Login replaces image layer checksums with the current commit identifier.",
          "Login supplies registry credentials used to authorize the push operation.",
          "Login converts a build context archive into a runnable container image."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-containers-l2-s3-q01",
      "topicId": "dk-containers",
      "set": 3,
      "environment": "node",
      "code": "import { format } from 'node:util'; // .mjs, Node 22+\nconst commands = `docker stop oven-box\ndocker rm oven-box`;\nconst items = [{name:'oven-base', readOnly:true}, {name:'oven-box', running:true}];\n// Models these two object shapes and successful stop/rm; no force or restart policy.\nconst kind = x => x.readOnly === true ? 'image' : typeof x.running === 'boolean' ? 'container' : 'unknown';\nconst box = items.find(x => kind(x) === 'container');\nconst state = x => x.removed ? 'removed' : x.running ? 'running' : 'exited';\nconst lines = items.map(x => x.name + ':' + kind(x));\nlines.push(state(box));\nfor (const line of commands.split('\\n')) {\n  const action = line.split(' ')[1];\n  if (action === 'stop') box.running = false;\n  if (action === 'rm' && !box.running) box.removed = true;\n  lines.push(state(box));\n}\nconst result = lines.join('\\n');\nconsole.log(format('%s', result));",
      "partA": {
        "ask": "A bakery models an image and its container. What does this print? Give every output line exactly, in order.",
        "accepted": [
          "oven-base:image\noven-box:container\nrunning\nexited\nremoved"
        ]
      },
      "partB": {
        "ask": "Which statement describes container isolation?",
        "options": [
          "A container boots a separate kernel supplied by its image.",
          "A container replaces the host kernel with its base image.",
          "A container shares the host kernel while isolating its processes.",
          "A container translates its kernel calls through an emulated CPU."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the program does and why it prints these results.",
        "keyPoints": [
          "`oven-base` has the image shape.",
          "`oven-box` has a boolean `running` flag.",
          "`stop` changes `running` to false.",
          "`rm` removes the exited container."
        ],
        "modelAnswer": "The helper classifies `oven-base` as an image from its `readOnly` flag and `oven-box` as a container from its `running` flag. It records the initial running state. The simulated `docker stop` makes the container exited. The simulated `docker rm` then removes that container."
      }
    },
    {
      "id": "dk-images-l2-s3-q02",
      "topicId": "dk-images",
      "set": 3,
      "environment": "node",
      "code": "import { format } from 'node:util'; // .mjs, Node 22+\nconst pull = `docker pull gallery/frame:stable`;\nconst layers = [{id:'base',mb:18},{id:'tools',mb:7},{id:'art',mb:3}];\nconst refs = [pull.split(' ').at(-1), 'gallery/frame:2.4', 'gallery/frame@sha256:' + 'a'.repeat(64)];\n// Sums distinct uncompressed filesystem layers; excludes metadata and shared-disk accounting.\nconst size = xs => [...new Map(xs.map(x => [x.id,x.mb])).values()].reduce((a,b) => a+b,0);\nconst pinned = ref => /@sha256:[a-f0-9]{64}$/.test(ref);\nconst result = [size(layers) + ' MB', ...refs.map(r => pinned(r) ? 'pinned' : 'movable')].join('\\n');\nconsole.log(format('%s', result));",
      "partA": {
        "ask": "An art gallery measures an image and checks three references. What does this print? Give every output line exactly, in order.",
        "accepted": [
          "28 MB\nmovable\nmovable\npinned"
        ]
      },
      "partB": {
        "ask": "What does a writable container layer provide?",
        "options": [
          "It records filesystem changes made by a container instance.",
          "It packages filesystem changes shared by the image publisher.",
          "It reserves filesystem space matching the complete base image.",
          "It merges filesystem changes into the registry image manifest."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-run-l2-s3-q03",
      "topicId": "dk-run",
      "set": 3,
      "environment": "node",
      "code": "import { format } from 'node:util'; // .mjs, Node 22+\nconst commands = `docker run --name ticket-note alpine echo hi\ndocker stop --timeout 3 ticket-worker`;\n// Linux defaults, no --rm or custom stop signal; worker survives the whole grace period.\nfunction simulate(text) {\n  const words = text.split('\\n')[0].split(' ');\n  const main = words.slice(words.indexOf('alpine') + 1);\n  const note = {running:true};\n  if (main[0] === 'echo') note.running = false;\n  const signals = ['SIGTERM'];\n  const workerExitsDuringGrace = false;\n  if (!workerExitsDuringGrace && text.includes('--timeout 3')) signals.push('SIGKILL');\n  return [main.join(' '), note.running ? 'running' : 'exited', signals.join(' -> ')].join('\\n');\n}\nconst result = simulate(commands);\nconsole.log(format('%s', result));",
      "partA": {
        "ask": "A ticket desk runs a short note task and stops a separate worker. What does this print? Give every output line exactly, in order.",
        "accepted": [
          "echo hi\nexited\nSIGTERM -> SIGKILL"
        ]
      },
      "partB": {
        "ask": "What does detached mode in `docker run -d` change?",
        "options": [
          "It keeps the container running after its main process exits.",
          "It installs a background scheduler inside the container image.",
          "It stores container output inside the image filesystem layers.",
          "It returns control as the container runs in the background."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-dockerfile-l2-s3-q04",
      "topicId": "dk-dockerfile",
      "set": 3,
      "environment": "node",
      "code": "import { format } from 'node:util'; // .mjs, Node 22+\nconst dockerfile = `FROM busybox:1.37\nEXPOSE 7200 7201\nCMD [\"shelf-server\", \"--draft\"]\nCMD [\"shelf-server\", \"--live\"]`;\nconst commands = [`docker run shelf-image`, `docker run -p 17200:7200 shelf-image`];\n// One-line exec CMD, plain -p host:container, default bridge; host-port access only.\nfunction inspect(text, runs) {\n  const lines = text.split('\\n');\n  const cmd = JSON.parse(lines.filter(l => l.startsWith('CMD ')).at(-1).slice(4));\n  const exposed = lines.find(l => l.startsWith('EXPOSE ')).slice(7).split(' ');\n  const ports = runs.map(r => {\n    const map = r.match(/-p (\\d+):(\\d+)/);\n    return map && exposed.includes(map[2]) ? map[1] + '->' + map[2] : 'none';\n  });\n  return [cmd.join(' '), ...ports].join('\\n');\n}\nconst result = inspect(dockerfile, commands);\nconsole.log(format('%s', result));",
      "partA": {
        "ask": "A library checks its default server command and published host ports. Assume the server listens on the listed container ports. What does this print? Give every output line exactly, in order.",
        "accepted": [
          "shelf-server --live\nnone\n17200->7200"
        ]
      },
      "partB": {
        "ask": "What is the purpose of `WORKDIR` in a Dockerfile?",
        "options": [
          "It selects the host directory used to send the build context.",
          "It sets the working directory for later build and run instructions.",
          "It mounts the source directory from the host into the container.",
          "It chooses the registry directory where image tags are stored."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-node-image-l2-s3-q05",
      "topicId": "dk-node-image",
      "set": 3,
      "environment": "node",
      "code": "import { format } from 'node:util'; // .mjs, Node 22+\nconst dockerfile = `FROM node:22-alpine\nWORKDIR /atelier\nCOPY package*.json ./\nRUN npm install\nCOPY atelier.cjs ./\nENTRYPOINT [\"node\"]\nCMD [\"atelier.cjs\", \"--serve\"]`;\nconst files = ['package.json','atelier.cjs'];\n// One-line exec commands; install check models missing lock only, not dependency resolution.\nconst lines = dockerfile.split('\\n');\nconst exec = key => JSON.parse(lines.filter(l => l.startsWith(key + ' ')).at(-1).slice(key.length+1));\nconst hasLock = xs => xs.includes('package-lock.json') || xs.includes('npm-shrinkwrap.json');\nconst install = mode => mode === 'ci' && !hasLock(files) ? 'fails' : 'allowed';\nconst result = [[...exec('ENTRYPOINT'),...exec('CMD')].join(' '), 'ci:' + install('ci'), 'install:' + install('install')].join('\\n');\nconsole.log(format('%s', result));",
      "partA": {
        "ask": "A pottery atelier checks a Node startup command and a missing lock file. What does this print? Give every output line exactly, in order.",
        "accepted": [
          "node atelier.cjs --serve\nci:fails\ninstall:allowed"
        ]
      },
      "partB": {
        "ask": "Why might a production image use a smaller Node base variant?",
        "options": [
          "It converts JavaScript dependencies into native machine code.",
          "It provides a separate kernel tuned for JavaScript execution.",
          "It reduces bundled OS tooling and the resulting image footprint.",
          "It transfers runtime dependencies into the host operating system."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-cache-l2-s3-q06",
      "topicId": "dk-cache",
      "set": 3,
      "environment": "node",
      "code": "import { format } from 'node:util'; // .mjs, Node 22+\nconst dockerfile = `FROM busybox:1.36\nCOPY . /orchard/`;\nconst ignore = `orchard-cache\nprivate.key`;\nconst files = [['harvest.js',12],['fruit.json',8],['orchard-cache/chunk',70],['private.key',10]];\n// Listed payload bytes only, excluding control files/transfer overhead; literal root paths, no globs or negation.\nfunction context(xs, rules) {\n  const names = rules.split('\\n');\n  return xs.filter(([f]) => !names.some(n => f === n || f.startsWith(n + '/')));\n}\nconst kept = context(files, ignore);\nconst bytes = xs => xs.reduce((sum, [,n]) => sum+n,0);\nconst copied = dockerfile.includes('COPY . /orchard/') ? kept.map(([f]) => f).sort() : [];\nconst result = [bytes(files) + '->' + bytes(kept) + ' bytes', copied.join(',')].join('\\n');\nconsole.log(format('%s', result));",
      "partA": {
        "ask": "An orchard computes the listed payload size before and after its ignore rules, then lists copied relative paths. What does this print? Give every output line exactly, in order.",
        "accepted": [
          "100->20 bytes\nfruit.json,harvest.js"
        ]
      },
      "partB": {
        "ask": "How does a build cache help a repeated image build?",
        "options": [
          "It reuses prior instruction results when cache inputs still match.",
          "It reserves previous source files as runtime container volumes.",
          "It replaces dependency lock files with registry image metadata.",
          "It synchronizes modified source files into deployed containers."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the program does and why it prints these results.",
        "keyPoints": [
          "The listed payload initially totals 100 bytes.",
          "`orchard-cache` excludes its child file.",
          "`private.key` is excluded, leaving 20 bytes.",
          "`COPY .` receives the two surviving files."
        ],
        "modelAnswer": "The program first sums the four listed file sizes to 100 bytes. Its literal ignore rules exclude `orchard-cache/chunk` and `private.key`. The remaining payload is 20 bytes. Because the Dockerfile uses `COPY .`, the sorted copied paths are `fruit.json` and `harvest.js`."
      }
    },
    {
      "id": "dk-cmd-entrypoint-l2-s3-q07",
      "topicId": "dk-cmd-entrypoint",
      "set": 3,
      "environment": "node",
      "code": "import { format } from 'node:util'; // .mjs, Node 22+\nconst dockerfile = `FROM debian:bookworm-slim\nENTRYPOINT [\"parcel\", \"dispatch\"]\nCMD [\"--route\", \"east\"]\nCMD [\"--route\", \"west\"]`;\nconst runLine = `docker run courier-image`;\n// One-line exec forms, no inherited config or run flags; image followed by optional arguments.\nfunction command(text, line) {\n  const instructions = text.split('\\n');\n  const last = key => JSON.parse(instructions.filter(x => x.startsWith(key + ' ')).at(-1).slice(key.length+1));\n  const args = line.split(' ').slice(3);\n  const defaults = last('CMD');\n  return ['defaults:' + defaults.join(' '), 'command:' + [...last('ENTRYPOINT'),...(args.length ? args : defaults)].join(' ')].join('\\n');\n}\nconst result = command(dockerfile, runLine);\nconsole.log(format('%s', result));",
      "partA": {
        "ask": "A courier service resolves an image command without runtime arguments. What does this print? Give every output line exactly, in order.",
        "accepted": [
          "defaults:--route west\ncommand:parcel dispatch --route west"
        ]
      },
      "partB": {
        "ask": "Which statement describes exec-form process startup?",
        "options": [
          "The instruction is expanded by the host login shell before launch.",
          "The instruction is rewritten into a temporary shell script at launch.",
          "The instruction is interpreted as a shell pipeline inside the container.",
          "The instruction starts its executable without an implicit command shell call."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-multistage-l2-s3-q08",
      "topicId": "dk-multistage",
      "set": 3,
      "environment": "node",
      "code": "import { format } from 'node:util'; // .mjs, Node 22+\nconst dockerfile = `FROM alpine:3.21 AS build\nRUN touch /map-notes /map.svg\nFROM scratch AS delivery\nCOPY --from=build /map.svg /map.svg`;\nconst buildCommand = `docker build --target build -t trail-map .`;\n// Tracks touch files and one-file cross-stage COPY; empty base-file model, no inherited stages.\nfunction stages(text) {\n  const out = {}; let active;\n  for (const line of text.split('\\n')) {\n    if (line.startsWith('FROM ')) { active = line.split(' AS ')[1]; out[active] = new Set(); }\n    if (line.startsWith('RUN touch ')) line.slice(10).split(' ').forEach(f => out[active].add(f));\n    if (line.startsWith('COPY --from=')) {\n      const [, source, from, to] = line.match(/COPY --from=(\\w+) (\\S+) (\\S+)/);\n      if (out[source].has(from)) out[active].add(to);\n    }\n  }\n  return out;\n}\nconst built = stages(dockerfile);\nconst target = buildCommand.match(/--target (\\w+)/)[1];\nconst has = name => built[name].has('/map-notes') ? 'present' : 'absent';\nconst result = [target, 'target:' + has(target), 'final:' + has(Object.keys(built).at(-1))].join('\\n');\nconsole.log(format('%s', result));",
      "partA": {
        "ask": "A hiking club targets the build stage, then compares its private notes with the final stage. What does this print? Give every output line exactly, in order.",
        "accepted": [
          "build\ntarget:present\nfinal:absent"
        ]
      },
      "partB": {
        "ask": "Why use stage names in a multistage Dockerfile?",
        "options": [
          "They let later stages refer to earlier build outputs by name.",
          "They create DNS entries for processes in earlier build stages.",
          "They select the default runtime hostname of the resulting image.",
          "They reserve registry tags for intermediate filesystem layers."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-ports-l2-s3-q09",
      "topicId": "dk-ports",
      "set": 3,
      "environment": "node",
      "code": "import { format } from 'node:util'; // .mjs, Node 22+\nconst dockerfile = `FROM nginx:alpine\nEXPOSE 80`;\nconst commands = [`docker run aquarium-web`, `docker run -p 127.0.0.1:8080:80 aquarium-web`];\n// Docker Engine 28+, default bridge/NAT; host published-port access, no custom routing/firewalls.\nfunction access(text, command) {\n  const port = text.match(/EXPOSE (\\d+)/)[1];\n  const mapping = command.match(/-p (127\\.0\\.0\\.1):(\\d+):(\\d+)/);\n  if (!mapping || mapping[3] !== port) return 'host:no network:no';\n  return 'host:yes network:no';\n}\nconst result = commands.map(c => access(dockerfile,c)).join('\\n');\nconsole.log(format('%s', result));",
      "partA": {
        "ask": "An aquarium tests access through host ports. Assume a listening server and default networking. What does this print? Give every output line exactly, in order.",
        "accepted": [
          "host:no network:no\nhost:yes network:no"
        ]
      },
      "partB": {
        "ask": "What does the container port in a published mapping identify?",
        "options": [
          "The port allocated on the host interface for client connections.",
          "The port assigned to the image repository for registry transfers.",
          "The port reserved for DNS queries on the container network.",
          "The port where the application listens inside the container."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-env-l2-s3-q10",
      "topicId": "dk-env",
      "set": 3,
      "environment": "node",
      "code": "import { format } from 'node:util'; // .mjs, Node 22+\nconst dockerfile = `FROM node:22-bookworm-slim\nARG PRESS_TOKEN=proof-secret\nENV VITE_PRESS_KEY=public-proof\nCOPY .env /press/.env\nRUN npm run build`;\n// Literal one-line instructions, no secret mounts; COPY history names the file, not its contents.\nfunction audit(text) {\n  return text.split('\\n').flatMap(line => {\n    if (line.startsWith('ARG ') && line.includes('=')) return ['ARG:literal-in-history'];\n    if (line.startsWith('ENV ')) return ['ENV:value-in-image-config'];\n    if (line.startsWith('COPY .env ')) return ['COPY:contents-in-layer'];\n    return [];\n  });\n}\n// Assumes application code reads this VITE_ variable and the generated bundle is served publicly.\nconst browser = name => name.startsWith('VITE_') ? 'reachable' : 'not-injected';\nconst result = [...audit(dockerfile), 'browser:' + browser('VITE_PRESS_KEY')].join('\\n');\nconsole.log(format('%s', result));",
      "partA": {
        "ask": "A newspaper audits three ways of exposing a value. Distinguish literal history/config values from file contents stored in a layer. What does this print? Give every output line exactly, in order.",
        "accepted": [
          "ARG:literal-in-history\nENV:value-in-image-config\nCOPY:contents-in-layer\nbrowser:reachable"
        ]
      },
      "partB": {
        "ask": "What is a build secret mount designed to provide?",
        "options": [
          "A secret encrypted into image metadata for later container startup.",
          "A temporary build credential without baking it into image layers.",
          "A public configuration value bundled into browser JavaScript assets.",
          "A registry token saved into the base image for downstream builds."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-volumes-l2-s3-q11",
      "topicId": "dk-volumes",
      "set": 3,
      "environment": "node",
      "code": "import { parse } from 'yaml'; // .mjs, Node 22+\nconst compose = `services:\n  loom:\n    image: alpine:3.20\n    volumes: [thread-store:/data, ./patterns:/patterns, /scratch]\nvolumes:\n  thread-store: {}`;\nconst removal = `docker rm loom-box`;\n// Linux short mounts only; plain rm on a stopped container, no --rm or pruning.\nconst config = parse(compose);\nconst declared = Object.keys(config.volumes);\nconst kind = mount => !mount.includes(':') ? 'anonymous' : /^(\\/|\\.\\/)/.test(mount) ? 'bind' : 'named';\nconst kinds = config.services.loom.volumes.map(kind);\nconst volumes = kinds.filter(k => k !== 'bind');\nconst retained = removal.split(' ').includes('-v') ? volumes.filter(k => k === 'named') : volumes;\nconst result = ['declared:' + declared.join(','), kinds.join(','), 'left:' + retained.length].join('\\n');\nconsole.log(result);",
      "partA": {
        "ask": "A weaving studio classifies mounts and removes a stopped container. What does this print? Give every output line exactly, in order.",
        "accepted": [
          "declared:thread-store\nnamed,bind,anonymous\nleft:2"
        ]
      },
      "partB": {
        "ask": "How does a bind mount differ from a managed volume?",
        "options": [
          "It stores data in an image layer controlled by the registry.",
          "It stores data in a temporary filesystem backed by memory.",
          "It exposes a chosen host path inside the container filesystem.",
          "It exposes another container process as a filesystem directory."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the program does and why it prints these results.",
        "keyPoints": [
          "`thread-store` is declared as a named volume.",
          "`./patterns` is a host bind mount.",
          "`/scratch` creates an anonymous volume.",
          "Plain `docker rm` retains the two managed volumes."
        ],
        "modelAnswer": "The program reads `thread-store` from the top-level `volumes` mapping. It classifies the service mounts as named, bind, and anonymous in their listed order. The bind mount is excluded from the count of managed volumes. Because `docker rm` lacks `-v`, the named and anonymous volumes remain, giving a count of two."
      }
    },
    {
      "id": "dk-compose-l2-s3-q12",
      "topicId": "dk-compose",
      "set": 3,
      "environment": "node",
      "code": "import { parse } from 'yaml'; // .mjs, Node 22+\nconst expression = String.raw`$` + '{PORT:-5000}';\nconst compose = `services:\n  mill:\n    image: flour/mill:1\n    ports: [\"PORT_EXPR:5000\"]\n    volumes: [grain-bin:/grain]\n  scales:\n    image: flour/scales:1\n    volumes: [grain-bin:/weights, receipt-box:/receipts]\nvolumes:\n  grain-bin: {}\n  receipt-box: {}`.replace('PORT_EXPR', expression);\n// Supports just the shown braced default expression and named short mounts, no env files.\nconst config = parse(compose);\nconst expand = (text, env) => text.replace(/\\$\\{(\\w+):-([^}]+)\\}/g, (_,k,d) => env[k] || d);\nconst owners = Object.keys(config.volumes).map(v => v + ':' + Object.entries(config.services).filter(([,s]) => s.volumes.some(m => m.split(':')[0] === v)).map(([name]) => name).join(','));\nconst mapping = config.services.mill.ports[0];\nconst result = [...owners, 'unset:' + expand(mapping,{}), 'set:' + expand(mapping,{PORT:'6500'})].join('\\n');\nconsole.log(result);",
      "partA": {
        "ask": "A flour mill lists volume users and expands a published port. What does this print? Give every output line exactly, in order.",
        "accepted": [
          "grain-bin:mill,scales\nreceipt-box:scales\nunset:5000:5000\nset:6500:5000"
        ]
      },
      "partB": {
        "ask": "What does `docker compose up` primarily manage?",
        "options": [
          "The services and supporting resources described by a Compose project.",
          "The repositories and branch permissions described by a Git project.",
          "The kernel modules and boot services described by a host installation.",
          "The registry accounts and access tokens described by an image manifest."
        ],
        "correct": 0
      }
    },
    {
      "id": "dk-networks-l2-s3-q13",
      "topicId": "dk-networks",
      "set": 3,
      "environment": "node",
      "code": "import { parse } from 'yaml'; // .mjs, Node 22+\nconst folder = 'planetarium';\nconst compose = `services:\n  dome: {image: sky/dome:1}\n  telescope: {image: sky/telescope:1}\n  archive: {image: sky/archive:1, networks: [vault]}\nnetworks:\n  vault: {}`;\n// Default project name from this folder; service-name connectivity, no overrides or published routes.\nconst config = parse(compose);\nconst attached = s => config.services[s].networks ?? ['default'];\nconst canReach = (a,b) => attached(a).some(n => attached(b).includes(n));\nconst pairs = [['dome','telescope'],['dome','archive'],['telescope','archive']];\nconst result = [folder + '_default', ...pairs.map(([a,b]) => a + '->' + b + ':' + (canReach(a,b) ? 'yes' : 'no'))].join('\\n');\nconsole.log(result);",
      "partA": {
        "ask": "A planetarium checks direct service-name connections in its Compose project. Assume no project-name override and listening applications. What does this print? Give every output line exactly, in order.",
        "accepted": [
          "planetarium_default\ndome->telescope:yes\ndome->archive:no\ntelescope->archive:no"
        ]
      },
      "partB": {
        "ask": "How can a service usually find a peer on a shared Compose network?",
        "options": [
          "By using the peer image tag as a globally registered DNS name.",
          "By using the peer container file path as a network socket name.",
          "By using the peer service name as a Docker-provided DNS name.",
          "By using the peer volume label as a host operating-system alias."
        ],
        "correct": 2
      }
    },
    {
      "id": "dk-health-l2-s3-q14",
      "topicId": "dk-health",
      "set": 3,
      "environment": "node",
      "code": "import { parse } from 'yaml'; // .mjs, Node 22+\nconst compose = `services:\n  coral-db:\n    image: reef/db:1\n    restart: \"no\"\n    healthcheck: {test: [CMD, /reef-ready]}\n  reef-api:\n    image: reef/api:1\n    depends_on:\n      coral-db: {condition: service_healthy}`;\n// Two-service dependency, running DB, fixed probe events; no process exits or external controller.\nconst config = parse(compose).services;\nconst events = ['unhealthy','healthy'];\nconst lines = ['start:coral-db'];\nfor (const health of events) {\n  if (health === 'unhealthy' && config['coral-db'].restart === 'no') lines.push('action:keep-running');\n  const condition = config['reef-api'].depends_on['coral-db'].condition;\n  lines.push(health === 'healthy' || condition !== 'service_healthy' ? 'start:reef-api' : 'wait:reef-api');\n}\nconst result = lines.join('\\n');\nconsole.log(result);",
      "partA": {
        "ask": "A reef laboratory simulates an unhealthy database followed by a healthy probe. What does this print? Give every output line exactly, in order.",
        "accepted": [
          "start:coral-db\naction:keep-running\nwait:reef-api\nstart:reef-api"
        ]
      },
      "partB": {
        "ask": "What does a successful health probe establish?",
        "options": [
          "The container image has passed a registry vulnerability scan.",
          "The configured readiness command reported success for that check.",
          "The container filesystem matches the base image without changes.",
          "The configured restart policy has replaced the application process."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-registry-l2-s3-q15",
      "topicId": "dk-registry",
      "set": 3,
      "environment": "node",
      "code": "import { format } from 'node:util'; // .mjs, Node 22+\nconst commands = `docker tag radio/mixer:qa radio/mixer:stable\ndocker build -t radio/mixer:next .\ndocker image tag radio/mixer:qa radio/mixer:archive`;\n// Single manifest, unchanged push format; the rebuild here explicitly changes an artifact.\nconst original = 'sha256:' + 'b'.repeat(64);\nconst rebuilt = 'sha256:' + 'c'.repeat(64);\nfunction classify(line) {\n  const words = line.split(' ');\n  const action = words[1] === 'image' ? words[2] : words[1];\n  return action === 'tag' ? {kind:'adds-name',digest:original} : {kind:'builds-image',digest:rebuilt};\n}\nconst records = commands.split('\\n').map(classify);\nconst result = records.map((x,i) => (i+1) + ':' + x.kind + ':' + (x.digest === original ? 'same' : 'different')).join('\\n');\nconsole.log(format('%s', result));",
      "partA": {
        "ask": "A radio station promotes an image and compares it with a rebuild that changes an artifact. Compare resulting content with the original. What does this print? Give every output line exactly, in order.",
        "accepted": [
          "1:adds-name:same\n2:builds-image:different\n3:adds-name:same"
        ]
      },
      "partB": {
        "ask": "What does registry authentication with `docker login` provide?",
        "options": [
          "A build context containing the source files for image creation.",
          "A runtime network linking containers to the registry database.",
          "A signature proving the image passed an independent security review.",
          "A credential used to access permitted registry repositories."
        ],
        "correct": 3
      }
    },
    {
      "id": "dk-security-l2-s3-q16",
      "topicId": "dk-security",
      "set": 3,
      "environment": "node",
      "code": "import { format } from 'node:util'; // .mjs, Node 22+\nconst candidates = [`FROM ubuntu:latest`, `FROM ubuntu:24.04`, `FROM ubuntu@sha256:` + 'd'.repeat(64)];\nconst dockerfile = `FROM ubuntu:latest\nENV DEPOT_PASSWORD=demo-value\nCOPY .env /depot/.env\nUSER root`;\n// Narrow audit: mutable base, literal password ENV, copied .env, explicit final root; not a vulnerability scanner.\nconst pinned = line => /@sha256:[a-f0-9]{64}$/.test(line);\nfunction audit(text) {\n  const lines = text.split('\\n');\n  const findings = [];\n  if (!pinned(lines.find(l => l.startsWith('FROM ')))) findings.push('mutable-base');\n  if (lines.some(l => /^ENV \\w*PASSWORD=/.test(l))) findings.push('literal-secret');\n  if (lines.some(l => l.startsWith('COPY .env '))) findings.push('secret-file');\n  if (lines.filter(l => l.startsWith('USER ')).at(-1) === 'USER root') findings.push('root-user');\n  return findings;\n}\nconst result = [candidates.map(l => pinned(l) ? 'pinned' : 'movable').join(','), 'findings:' + audit(dockerfile).length].join('\\n');\nconsole.log(format('%s', result));",
      "partA": {
        "ask": "A freight depot compares base references and applies the four audit checks listed in the comment. What does this print? Give every output line exactly, in order.",
        "accepted": [
          "movable,movable,pinned\nfindings:4"
        ]
      },
      "partB": {
        "ask": "Why remove unnecessary packages from a runtime image?",
        "options": [
          "It reduces unnecessary installed tools and components an attacker could exploit.",
          "It moves operating-system security patches into the application bundle.",
          "It replaces container process isolation with image signing at startup.",
          "It grants application processes fewer privileges through registry policy."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what the program does and why it prints these results.",
        "keyPoints": [
          "The two tagged `FROM` references can move.",
          "The digest reference pins exact content.",
          "The audit reports a mutable base and two secret exposures.",
          "Final `USER root` adds the fourth finding."
        ],
        "modelAnswer": "The helper classifies the first two `FROM` candidates as movable because they use tags. The third candidate contains a digest and is pinned. The audit then flags the mutable base, the literal `DEPOT_PASSWORD`, and the copied `.env` file. The final `USER root` instruction adds one more finding, so the total is four."
      }
    },
    {
      "id": "dk-debug-l2-s3-q17",
      "topicId": "dk-debug",
      "set": 3,
      "environment": "node",
      "code": "import { parse } from 'yaml'; // .mjs, Node 22+\nconst compose = `services:\n  catalogue:\n    image: museum/catalogue:1\n    environment: {DB_URL: \"mongodb://localhost:27017/exhibits\"}\n  exhibit-db:\n    image: mongo:7`;\nconst goals = ['configuration','output'];\n// Two services on the default network; listening MongoDB, no authentication or firewall issue.\nconst config = parse(compose);\nconst commands = goals.map(goal => 'docker ' + (goal === 'output' ? 'logs' : 'inspect') + ' museum-catalogue');\nconst url = new URL(config.services.catalogue.environment.DB_URL);\nif (url.hostname === 'localhost' && config.services['exhibit-db']) url.hostname = 'exhibit-db';\nconst result = [...commands, url.hostname].join('\\n');\nconsole.log(result);",
      "partA": {
        "ask": "A museum selects diagnostic commands and fixes a container-local database address after `ECONNREFUSED`. What does this print? Give every output line exactly, in order.",
        "accepted": [
          "docker inspect museum-catalogue\ndocker logs museum-catalogue\nexhibit-db"
        ]
      },
      "partB": {
        "ask": "What is a useful role of `docker exec` during debugging?",
        "options": [
          "It rebuilds an image with diagnostic tools from the host filesystem.",
          "It starts a diagnostic command inside an existing running container.",
          "It reads an image manifest without starting a container process.",
          "It publishes a container port through a temporary host interface."
        ],
        "correct": 1
      }
    },
    {
      "id": "dk-ci-l2-s3-q18",
      "topicId": "dk-ci",
      "set": 3,
      "environment": "node",
      "code": "import { parse } from 'yaml'; // .mjs, Node 22+\nconst workflow = `on:\n  push: {branches: [main], tags: ['v*']}\njobs:\n  verify:\n    if: github.ref == 'refs/heads/main'\n    runs-on: ubuntu-latest\n    steps: [{run: 'echo verify'}]\n  release:\n    if: startsWith(github.ref, 'refs/tags/v')\n    runs-on: ubuntu-latest\n    steps: [{run: 'echo release'}]`;\nconst images = ['ghcr.io/sailclub/Regatta:v1', 'ghcr.io/sailclub/regatta:V1'];\n// Push events matching shown trigger; just equality/startsWith conditions, no needs or failures.\nconst jobs = parse(workflow).jobs;\nfunction runs(condition, ref) {\n  const exact = condition.match(/^github.ref == '([^']+)'$/);\n  if (exact) return ref === exact[1];\n  const prefix = condition.match(/^startsWith\\(github.ref, '([^']+)'\\)$/);\n  return !!prefix && ref.startsWith(prefix[1]);\n}\n// These valid registry/namespace shapes only; repository path must be lowercase, tag may be uppercase.\nconst validName = image => image.slice(0,image.lastIndexOf(':')) === image.slice(0,image.lastIndexOf(':')).toLowerCase();\nconst refs = ['refs/heads/main','refs/tags/v1.2.0'];\nconst result = [...refs.map(ref => Object.entries(jobs).filter(([,j]) => runs(j.if,ref)).map(([name]) => name).join(',')), ...images.map(i => validName(i) ? 'accepted' : 'refused')].join('\\n');\nconsole.log(result);",
      "partA": {
        "ask": "A sailing club evaluates its workflow for two push refs and validates two image references. What does this print? Give every output line exactly, in order.",
        "accepted": [
          "verify\nrelease\nrefused\naccepted"
        ]
      },
      "partB": {
        "ask": "Why use a dedicated credential for CI image pushes?",
        "options": [
          "It changes the image digest so downstream deployments can trust it.",
          "It stores deployment secrets in image labels for registry verification.",
          "It limits registry access to the permissions needed by the pipeline.",
          "It gives the build process access to the production container kernel."
        ],
        "correct": 2
      }
    }
  ],
};
