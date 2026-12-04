// Git and GitHub Actions, level 3 (production level): 3 sets of 15 questions.
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const GIT_GITHUB_ACTIONS_LEVEL_3: QuestionBank = {
  skillId: "git-github-actions",
  level: 3,
  questions: [
    {
      "id": "git-basics-l3-s1-q01",
      "topicId": "git-basics",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'bakery-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\n  g('init', '-b', 'main');\n  // Bakery release script edits the menu after its staging step.\n  put('menu.txt', 'bread=4\\n');\n  g('add', 'menu.txt'); g('commit', '-m', 'Open bakery');\n  g('add', 'menu.txt');\n  put('menu.txt', 'bread=5\\n');\n  let releaseExit = 0;\n  try { g('commit', '-m', 'Raise bread price'); } catch (error) { releaseExit = error.status; }\n  console.log(releaseExit);\n  console.log(g('rev-list', '--count', 'HEAD'));\n  console.log(g('status', '--short'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The bakery release script expects a second commit. What does it print? Give the three lines in order: exit code, commit count, and short status.",
        "accepted": [
          "1\n1\nM menu.txt"
        ]
      },
      "partB": {
        "ask": "Before repairing this script, how does the Git index help someone make a focused release commit?",
        "options": [
          "It stores remote branch tips so a release can compare changes before uploading local commits.",
          "It saves previous working files so a release can restore edits after removing local branches.",
          "It records selected file content so a release can include a deliberate subset of working changes.",
          "It holds branch permission rules so a release can reject edits before creating local commits."
        ],
        "correct": 2
      }
    },
    {
      "id": "git-branches-l3-s1-q02",
      "topicId": "git-branches",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'ticket-desk-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\n  g('init', '-b', 'main');\n  put('seats.txt', 'capacity=80\\n');\n  g('add', '.'); g('commit', '-m', 'Open ticket desk');\n  g('switch', '-c', 'balcony');\n  put('seats.txt', 'capacity=100\\n');\n  g('add', '.'); g('commit', '-m', 'Add balcony seats');\n  g('switch', 'main');\n  g('merge', '--squash', 'balcony'); g('commit', '-m', 'Ship seating expansion');\n  console.log(g('diff', 'main', 'balcony', '--', 'seats.txt') === '');\n  let deletionExit = 0;\n  try { g('branch', '-d', 'balcony'); } catch (error) { deletionExit = error.status; }\n  console.log(deletionExit);\n  console.log(g('branch', '--show-current'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The ticket team squash-merges `balcony` before cleaning it up. What does this print? Give the three lines in order.",
        "accepted": [
          "true\n1\nmain"
        ]
      },
      "partB": {
        "ask": "A teammate wants to test another ticket layout without losing local edits. What does creating a branch with `git branch` do?",
        "options": [
          "It creates a named commit reference while leaving the current checkout and working edits in place initially.",
          "It creates a separate working directory while leaving the current checkout and working edits in place.",
          "It creates a stored patch of local edits while returning the current checkout to committed content.",
          "It creates a remote tracking reference while preparing the current checkout for an upstream merge."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-merging-l3-s1-q03",
      "topicId": "git-merging",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'library-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\n  g('init', '-b', 'main');\n  put('hours.txt', 'close=18\\n');\n  g('add', '.'); g('commit', '-m', 'Publish library hours');\n  g('switch', '-c', 'exam-week');\n  put('hours.txt', 'close=22\\n');\n  g('add', '.'); g('commit', '-m', 'Extend exam hours');\n  g('switch', 'main');\n  put('hours.txt', 'close=19\\n');\n  g('add', '.'); g('commit', '-m', 'Extend weekday hours');\n  put('desk-notes.txt', 'keep this note\\n');\n  let mergeExit = 0;\n  try { g('merge', 'exam-week'); } catch (error) { mergeExit = error.status; }\n  console.log(mergeExit);\n  g('merge', '--abort');\n  console.log(fs.readFileSync(path.join(root, 'hours.txt'), 'utf8').trim());\n  console.log(g('status', '--short'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A library integration script catches a merge failure and aborts it, then reports the checkout. What are the three printed lines?",
        "accepted": [
          "1\nclose=19\n?? desk-notes.txt"
        ]
      },
      "partB": {
        "ask": "The library proposes treating conflict resolution as a successful functional review. What is the flaw in that policy?",
        "options": [
          "A resolved checkout has passed existing tests, so the remaining functional review can focus on later release notes.",
          "The merged branch retains earlier reviewer approvals, making combined behavior covered by previous review decisions.",
          "A merge commit records functional compatibility, letting the team defer integration tests until the next release.",
          "A clean resolution confirms textual integration, while combined behavior still needs focused tests and review."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why the library script produces its output and what the abort preserves.",
        "keyPoints": [
          "`main` and `exam-week` change the same line in `hours.txt`.",
          "`git merge` fails because those edits conflict.",
          "`git merge --abort` restores the committed `main` version.",
          "The untracked `desk-notes.txt` survives the abort."
        ],
        "modelAnswer": "The two branches replace the same line in `hours.txt` with different closing times, so `git merge` exits with code 1. The catch records that code and the script calls `git merge --abort`. The checkout returns to the `main` version, which says `close=19`. The untracked `desk-notes.txt` was outside the conflict and remains visible in short status."
      }
    },
    {
      "id": "git-remotes-l3-s1-q04",
      "topicId": "git-remotes",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'harbor-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\n  g('init', '-b', 'main');\n  put('berths.txt', 'berths=12\\n');\n  g('add', '.'); g('commit', '-m', 'Open harbor');\n  g('init', '--bare', '-b', 'main', 'harbor-remote.git');\n  g('remote', 'add', 'origin', path.join(root, 'harbor-remote.git'));\n  g('push', '-u', 'origin', 'main');\n  g('switch', '-c', 'radio-update');\n  put('radio.txt', 'channel=9\\n'); g('add', 'radio.txt'); g('commit', '-m', 'Publish radio channel');\n  g('push', 'origin', 'HEAD:main'); g('switch', 'main');\n  put('berths.txt', 'berths=14\\n'); g('add', 'berths.txt'); g('commit', '-m', 'Expand harbor');\n  let pushExit = 0;\n  try { g('push', 'origin', 'main'); } catch (error) { pushExit = error.status; }\n  console.log(pushExit);\n  g('fetch', 'origin');\n  console.log(g('log', '-1', '--format=%s', 'origin/main'));\n  g('merge', '--no-ff', 'origin/main', '-m', 'Integrate harbor changes');\n  g('push', 'origin', 'main');\n  console.log(g('--git-dir=harbor-remote.git', 'log', '-1', '--format=%s', 'main'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "Two harbor operators have published different work to the local bare remote. What does the retry script print? Give the exit code and two subjects on separate lines.",
        "accepted": [
          "1\nPublish radio channel\nIntegrate harbor changes"
        ]
      },
      "partB": {
        "ask": "The harbor team wants to retain the identity of reviewed commits on a shared release branch. Which integration policy best meets that need?",
        "options": [
          "Rebase the shared release branch before pushing, so reviewed changes receive a compact linear sequence.",
          "Merge the published histories before pushing, so reviewed commits retain their original identities and recorded ancestry.",
          "Reset the shared release branch before pushing, so reviewed changes follow the chosen local snapshot.",
          "Squash the shared release branch before pushing, so reviewed changes become a single replacement commit."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-pull-requests-l3-s1-q05",
      "topicId": "git-pull-requests",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'clinic-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\n  g('init', '-b', 'main');\n  put('appointments.txt', 'slots=8\\n');\n  g('add', '.'); g('commit', '-m', 'Start clinic scheduler');\n  g('branch', 'reminders');\n  put('staffing.txt', 'nurses=3\\n');\n  g('add', '.'); g('commit', '-m', 'Publish staffing');\n  g('switch', 'reminders');\n  put('reminders.txt', 'sms=enabled\\n');\n  g('add', '.'); g('commit', '-m', 'Enable appointment reminders');\n  // This review bot accidentally compares the two current snapshots.\n  console.log(g('diff', '--name-only', 'main', 'reminders'));\n  console.log('-- proposed patch --');\n  console.log(g('diff', '--name-only', 'main...reminders'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The clinic bot labels its first file list as the proposed pull request patch. What does the script print? Include the separator and preserve line order.",
        "accepted": [
          "reminders.txt\nstaffing.txt\n-- proposed patch --\nreminders.txt"
        ]
      },
      "partB": {
        "ask": "Separate from the bot comparison, what role should required status checks play in the clinic review process?",
        "options": [
          "They provide a merge gate by replacing reviewer approval with the latest local test output.",
          "They provide a merge gate by rebasing the proposed branch onto the newest target commit.",
          "They provide a merge gate by granting the pull request author permission to update protected refs.",
          "They gate merges on selected checks alongside the repository’s own review and approval policies."
        ],
        "correct": 3
      }
    },
    {
      "id": "git-undoing-l3-s1-q06",
      "topicId": "git-undoing",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'museum-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\n  g('init', '-b', 'main');\n  put('kiosk.txt', 'audio=off\\n');\n  g('add', '.'); g('commit', '-m', 'Open museum kiosk');\n  put('kiosk.txt', 'audio=on\\n');\n  g('add', '.'); g('commit', '-m', 'Enable gallery audio');\n  put('map.txt', 'gallery=north\\n');\n  g('add', '.'); g('commit', '-m', 'Add gallery map');\n  // Withdraw the older feature without dropping the newer map commit.\n  g('revert', '--no-commit', 'HEAD~1');\n  g('commit', '-m', 'Withdraw gallery audio');\n  console.log(g('log', '-3', '--format=%s'));\n  console.log(fs.readFileSync(path.join(root, 'kiosk.txt'), 'utf8').trim());\n  console.log(g('rev-list', '--count', 'HEAD'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The museum rolls back an older feature after a newer map change. What does this print? Give the three subjects, file-content line, and count, in order.",
        "accepted": [
          "Withdraw gallery audio\nAdd gallery map\nEnable gallery audio\naudio=off\n4"
        ]
      },
      "partB": {
        "ask": "For a separate unpublished kiosk experiment, what does `git reset --soft` let a developer do?",
        "options": [
          "Move the branch reference and replace the working files, while clearing the index for another commit.",
          "Move the branch reference and clear the index, while keeping working edits for another staging pass.",
          "Move the branch reference and keep the index and working files, allowing a replacement commit.",
          "Move the branch reference and restore remote files, while keeping upstream settings for another push."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step in your own words how the museum rollback affects commit history and the two project files.",
        "keyPoints": [
          "`HEAD~1` selects `Enable gallery audio` before the rollback.",
          "`git revert --no-commit` stages the inverse of that older change.",
          "`Withdraw gallery audio` adds a fourth commit without deleting earlier commits.",
          "`kiosk.txt` returns to `audio=off`, and `map.txt` remains."
        ],
        "modelAnswer": "After the map commit, `HEAD~1` refers to `Enable gallery audio`. The revert stages the inverse audio change, and the next command commits it as `Withdraw gallery audio`. The original audio commit and the newer map commit remain in history, so there are four commits. The kiosk returns to `audio=off`, while `map.txt` keeps its content."
      }
    },
    {
      "id": "git-history-l3-s1-q07",
      "topicId": "git-history",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'observatory-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\n  g('init', '-b', 'main');\n  put('sensor.env', 'SENSOR_TOKEN=DEMO_KEY\\n');\n  g('add', '.'); g('commit', '-m', 'Configure observatory sensor');\n  g('rm', 'sensor.env');\n  put('.gitignore', 'sensor.env\\n');\n  g('add', '.gitignore'); g('commit', '-m', 'Stop tracking sensor token');\n  const tipFiles = g('ls-tree', '--name-only', 'HEAD').split('\\n');\n  const oldContent = g('show', 'HEAD~1:sensor.env');\n  console.log(tipFiles.includes('sensor.env'));\n  console.log(oldContent.includes('DEMO_KEY'));\n  console.log(g('log', '-1', '--format=%s'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The observatory treats deleting and ignoring a token file as a completed leak response. What does this audit print? Give all three lines.",
        "accepted": [
          "false\ntrue\nStop tracking sensor token"
        ]
      },
      "partB": {
        "ask": "Assume the demonstration value stood for a real credential that was pushed. What additional response addresses copies that may already exist?",
        "options": [
          "Revoke or rotate the exposed credential, then coordinate history cleanup and investigate possible unauthorized use.",
          "Rename the configuration file, then add the new path to the ignore rules for future sensor deployments.",
          "Squash the latest deletion commit, then ask maintainers to reuse the credential after the next sensor deployment.",
          "Restrict future branch creation, then ask maintainers to hide the commit subject from routine repository searches."
        ],
        "correct": 0
      }
    },
    {
      "id": "gha-basics-l3-s1-q08",
      "topicId": "gha-basics",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22 or later.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Planetarium preview\non: [pull_request, workflow_dispatch]\njobs:\n  star-preview:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - name: Render dome\n        run: node render-dome.cjs\n      - uses: actions/upload-artifact@v4\n        with: {name: dome-preview, path: dome-output/}\n`);\nconst steps = workflow.jobs['star-preview'].steps;\nfunction summarize(items) {\n  return items.map(step => step.uses ? 'action' : 'command').join(' > ');\n}\nconsole.log(workflow.on.join(','));\nconsole.log(summarize(steps));",
      "partA": {
        "ask": "The planetarium wants reviewers and operators to generate previews. What does this workflow inspector print? Give the two lines exactly, including separators.",
        "accepted": [
          "pull_request,workflow_dispatch\naction > command > action"
        ]
      },
      "partB": {
        "ask": "The rendering procedure will be shared across repositories, but callers need to add their own steps in the same job. Which approach fits best?",
        "options": [
          "Copy the rendering steps into protected branches, so separate repositories can coordinate edits through release notes.",
          "Move rendering into a reusable workflow, so callers can insert extra steps into the called rendering job.",
          "Package rendering as a reusable composite action, so callers can place it among their own workflow job steps.",
          "Move rendering into a scheduled workflow, so separate repositories can insert steps through the schedule event."
        ],
        "correct": 2
      }
    },
    {
      "id": "gha-workflow-file-l3-s1-q09",
      "topicId": "gha-workflow-file",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22 or later.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Vineyard runtime audit\non: workflow_dispatch\njobs:\n  cellar-check:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 20.10\n      - uses: actions/setup-node@v4\n        with:\n          node-version: '20.10'\n`);\nconst requested = '20.10';\nfunction auditVersions(steps) {\n  return steps.map(step => {\n    const version = step.with['node-version'];\n    return typeof version + ':' + String(version) + ':' + (String(version) === requested);\n  });\n}\nconsole.log(auditVersions(workflow.jobs['cellar-check'].steps).join('\\n'));",
      "partA": {
        "ask": "The vineyard expects these two runtime requests to preserve the same version text. What does the inspector print? Give both lines in order.",
        "accepted": [
          "number:20.1:false\nstring:20.10:true"
        ]
      },
      "partB": {
        "ask": "The runtime text is fixed, but the vineyard dependency installation still varies between releases. Which practice improves repeatability?",
        "options": [
          "Commit the dependency cache and use `npm install` to select the newest compatible dependency versions.",
          "Commit the dependency lockfile and use `npm ci` to enforce its recorded dependency resolution.",
          "Commit the dependency manifest and use `npm update` to refresh compatible versions during release builds.",
          "Commit the dependency directory and use `npm dedupe` to infer the original resolution during release builds."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step in your own words how parsing changes the vineyard version requests and how you would repair the configuration.",
        "keyPoints": [
          "The unquoted `20.10` is parsed as a number.",
          "Converting that number to text gives `20.1`.",
          "The quoted `20.10` stays a string and matches `requested`.",
          "Quote version-like values to preserve their intended text."
        ],
        "modelAnswer": "The YAML parser treats the first `node-version` value as a number. A JavaScript number does not preserve the trailing zero, so converting it to text produces `20.1` and the comparison is false. The quoted value remains the string `20.10`, so its comparison is true. I would quote the first value as well to preserve the intended runtime version text."
      }
    },
    {
      "id": "gha-jobs-matrix-l3-s1-q10",
      "topicId": "gha-jobs-matrix",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22 or later.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Ferry compatibility\non: push\njobs:\n  tide-tests:\n    runs-on: \\${{ matrix.os }}\n    strategy:\n      fail-fast: false\n      max-parallel: 2\n      matrix:\n        os: [ubuntu-latest, windows-latest]\n        node: [20, 22, 24]\n        exclude:\n          - {os: windows-latest, node: 20}\n          - {node: 24}\n    steps:\n      - run: echo compatibility\n`);\nconst matrix = workflow.jobs['tide-tests'].strategy.matrix;\nfunction expand(m) {\n  const combinations = m.os.flatMap(os => m.node.map(node => ({ os, node })));\n  return combinations.filter(c => !m.exclude.some(e =>\n    Object.entries(e).every(([key, value]) => c[key] === value)));\n}\nconst remaining = expand(matrix);\nconsole.log(remaining.length);\nconsole.log(remaining.map(c => c.os + ':' + c.node).join(','));",
      "partA": {
        "ask": "The ferry team expects its exclusions to reduce compatibility work. What does the inspector print? Give the count and then the comma-separated configurations in generated order.",
        "accepted": [
          "3\nubuntu-latest:20,ubuntu-latest:22,windows-latest:22"
        ]
      },
      "partB": {
        "ask": "The ferry team keeps the same configurations but wants to cap runner demand. What does `max-parallel` control?",
        "options": [
          "It sets the number of matrix jobs allowed to run concurrently when sufficient runners are available.",
          "It sets the number of failed matrix jobs tolerated before the workflow reports an unsuccessful result.",
          "It sets the number of retry attempts available to a failed matrix job before reporting its final result.",
          "It sets the number of steps that can run together inside a single generated matrix job."
        ],
        "correct": 0
      }
    },
    {
      "id": "gha-using-actions-l3-s1-q11",
      "topicId": "gha-using-actions",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22 or later.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Orchard dependency review\non: pull_request\njobs:\n  harvest-build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@main\n        with: {node-version: '22'}\n      - name: Compile crates\n        run: npm ci && npm run compile\n`);\nfunction branchReferences(steps, branch) {\n  return steps.filter(step => step.uses && step.uses.endsWith('@' + branch))\n    .map(step => step.uses.split('@')[0]);\n}\nconst steps = workflow.jobs['harvest-build'].steps;\nconsole.log(branchReferences(steps, 'main').join(','));\nconsole.log(steps.filter(step => step.uses).length);",
      "partA": {
        "ask": "An orchard build changes after an upstream action update despite unchanged application commits. What does the inspector print? Give both lines.",
        "accepted": [
          "actions/setup-node\n2"
        ]
      },
      "partB": {
        "ask": "After investigating that update, the orchard reviews pull requests from forks. Which credential assumption should its workflow design use?",
        "options": [
          "Fork pull requests receive repository secrets after checkout, so action selection provides the remaining credential boundary.",
          "Fork pull requests receive repository secrets after approval, so a reviewer comment provides the remaining credential boundary.",
          "Fork pull requests inherit the author’s secrets, so the contributor account provides the remaining deployment credential boundary.",
          "Fork pull requests normally lack repository secrets, so untrusted code needs a separate boundary from privileged operations."
        ],
        "correct": 3
      }
    },
    {
      "id": "gha-artifacts-deploy-l3-s1-q12",
      "topicId": "gha-artifacts-deploy",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22 or later.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Theater release\non:\n  push:\n    tags: ['show-*']\njobs:\n  dress-rehearsal:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci && npm run bundle && npm test\n      - uses: actions/upload-artifact@v4\n        with: {name: stage-bundle, path: dist/}\n  opening-night:\n    needs: dress-rehearsal\n    runs-on: ubuntu-latest\n    environment: production\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci && npm run bundle\n      - run: ./ship-stage.sh dist/\n`);\n// Policy audit for this workflow's known bundle command; not a shell interpreter.\nfunction rebuilds(job) {\n  return job.steps.some(step => (step.run || '').includes('npm run bundle'));\n}\nconsole.log(workflow.jobs['opening-night'].needs);\nconsole.log(rebuilds(workflow.jobs['opening-night']));",
      "partA": {
        "ask": "The theater says its production job promotes the tested bundle. What does this policy inspector print? Give the dependency name and boolean on separate lines.",
        "accepted": [
          "dress-rehearsal\ntrue"
        ]
      },
      "partB": {
        "ask": "Beyond the build policy, which production environment control supports a human release decision before deployment?",
        "options": [
          "Use artifact retention to keep releases pending until a maintainer retrieves and inspects the uploaded bundle.",
          "Configure an environment required reviewer so an authorized human approval gates the production deployment job.",
          "Name the deployment job after its release owner to route a blocking approval request to that maintainer.",
          "Set deployment concurrency to interpret the preceding deployment’s completion as an approval for the next release."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step in your own words why the theater claim is flawed and how to deploy the same bytes that were tested.",
        "keyPoints": [
          "`dress-rehearsal` builds, tests, and uploads `stage-bundle`.",
          "`needs` makes `opening-night` depend on successful rehearsal.",
          "`opening-night` runs `npm run bundle` again instead of downloading the artifact.",
          "Download and deploy the tested `stage-bundle` without rebuilding it."
        ],
        "modelAnswer": "The `dress-rehearsal` job builds and tests the output before uploading `stage-bundle`. The `needs` dependency gates `opening-night` on successful rehearsal, but does not transfer its output files. The production job runs `npm run bundle` again, so it could produce different bytes from those that were tested. I would download `stage-bundle` from that workflow run and deploy its content without rebuilding."
      }
    },
    {
      "id": "git-stash-cherry-pick-l3-s1-q13",
      "topicId": "git-stash-cherry-pick",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'aquarium-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\n  g('init', '-b', 'main');\n  put('filter.cfg', 'mode=basic\\n');\n  g('add', '.'); g('commit', '-m', 'Open aquarium monitor');\n  g('switch', '-c', 'reef-overhaul');\n  put('filter.cfg', 'mode=reef\\n');\n  g('add', '.'); g('commit', '-m', 'Configure reef filtration');\n  put('alarm.txt', 'alert=oxygen-low\\n');\n  g('add', '.'); g('commit', '-m', 'Add oxygen alert');\n  const alertCommit = g('rev-parse', 'HEAD');\n  g('switch', 'main');\n  g('cherry-pick', alertCommit);\n  console.log(g('log', '-1', '--format=%s'));\n  console.log(fs.readFileSync(path.join(root, 'filter.cfg'), 'utf8').trim());\n  console.log(g('rev-list', '--count', 'HEAD'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The aquarium needs an urgent alert on its stable line while reef work continues. What does the chosen approach print? Give the subject, configuration line, and commit count.",
        "accepted": [
          "Add oxygen alert\nmode=basic\n2"
        ]
      },
      "partB": {
        "ask": "For a separate need to integrate the entire reviewed reef branch and preserve its shared topology, which approach fits best?",
        "options": [
          "Merge `reef-overhaul` into the stable branch, preserving its shared reviewed ancestry and branch connection.",
          "Rebase `reef-overhaul` onto the stable branch, replacing its reviewed ancestry with a linear commit sequence.",
          "Cherry-pick the reviewed `reef-overhaul` commits, replacing branch topology with a copied sequence of changes.",
          "Squash `reef-overhaul` into one change, replacing its reviewed commit sequence with a combined snapshot."
        ],
        "correct": 0
      }
    },
    {
      "id": "gha-debugging-l3-s1-q14",
      "topicId": "gha-debugging",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22 or later.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Mountain rescue checks\non: workflow_dispatch\njobs:\n  beacon-tests:\n    runs-on: ubuntu-latest\n    timeout-minutes: 8\n    steps:\n      - run: node check-beacon.cjs\n  route-simulation:\n    needs: beacon-tests\n    runs-on: ubuntu-latest\n    steps:\n      - run: node simulate-route.cjs\n        timeout-minutes: 3\n  radio-check:\n    runs-on: ubuntu-latest\n    steps:\n      - run: node check-radio.cjs\n`);\nfunction missingJobLimits(jobs) {\n  return Object.entries(jobs).filter(([, job]) => job['timeout-minutes'] === undefined)\n    .map(([name]) => name).sort();\n}\nconsole.log(missingJobLimits(workflow.jobs).join(','));\nconsole.log(workflow.jobs['route-simulation'].steps[0]['timeout-minutes']);",
      "partA": {
        "ask": "The rescue team requires an explicit job limit in addition to optional step limits. What does its policy inspector print? Give the sorted comma-separated job names, then the numeric step limit.",
        "accepted": [
          "radio-check,route-simulation\n3"
        ]
      },
      "partB": {
        "ask": "While investigating a hanging rescue check, how should the team add diagnostic logs without exposing deployment credentials?",
        "options": [
          "Dump the process environment into the job log, then remove sensitive values from the retained artifact later.",
          "Pass credentials through command arguments for visibility, then shorten retention for the diagnostic workflow logs.",
          "Log selected nonsecret state and explicit timings, then use supported debug logging with sensitive values masked.",
          "Echo deployment credentials as a connectivity probe, then restrict access to the repository diagnostic log files."
        ],
        "correct": 2
      }
    },
    {
      "id": "git-tags-reflog-l3-s1-q15",
      "topicId": "git-tags-reflog",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'roastery-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\n  g('init', '-b', 'main');\n  put('roast.txt', 'profile=light\\n');\n  g('add', '.'); g('commit', '-m', 'Publish light roast');\n  put('roast.txt', 'profile=dark\\n');\n  g('add', '.'); g('commit', '-m', 'Publish dark roast');\n  g('tag', 'tasting-approved');\n  g('reset', '--hard', 'HEAD~1');\n  const lostTip = g('rev-parse', 'HEAD@{1}');\n  g('branch', 'recover-roast', lostTip);\n  console.log(g('show', 'HEAD:roast.txt'));\n  console.log(g('show', 'recover-roast:roast.txt'));\n  console.log(g('show', 'tasting-approved:roast.txt'));\n  console.log(g('branch', '--show-current'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A roastery resets the current branch after tagging a tasting, then recovers a branch through the reflog. What are the four printed lines?",
        "accepted": [
          "profile=light\nprofile=dark\nprofile=dark\nmain"
        ]
      },
      "partB": {
        "ask": "A teammate suggests using a reflog as the long-term release archive across machines. What limitation matters for that decision?",
        "options": [
          "Publishing a release tag transfers its recovery entries to the remote, where release asset retention controls their lifetime.",
          "A reflog is local reference history with expiring entries, so durable releases need published references and secure backups.",
          "Committed reflog entries travel with project files, allowing branch protection settings to preserve them for new clones.",
          "Annotated tags retain their reflog records as message content, allowing collaborators to recover deleted branches after cloning."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step in your own words how the reset, recovery branch, and tasting tag affect the roastery output.",
        "keyPoints": [
          "`tasting-approved` references the dark-roast commit before the reset.",
          "`git reset --hard HEAD~1` moves `main` to the light-roast commit.",
          "`HEAD@{1}` identifies the previous tip and `recover-roast` references it.",
          "Creating `recover-roast` does not switch branches or move the tasting tag."
        ],
        "modelAnswer": "The `tasting-approved` tag is created at the dark-roast commit. The hard reset moves `main` back to the light-roast commit and updates its working files. At that point `HEAD@{1}` identifies the former dark-roast tip, so the recovery branch references that commit. Creating `recover-roast` leaves `main` checked out, and the tasting tag still references the dark roast."
      }
    },
    {
      "id": "git-basics-l3-s2-q01",
      "topicId": "git-basics",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS (.cjs), run with Node 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows requires the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=',\n  ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  g('init', '-b', 'main');\n  // A bakery stages a price change, then edits the same menu again.\n  put('loaves.txt', 'rye=4\\n'); g('add', '.'); g('commit', '-m', 'Open bakery');\n  put('loaves.txt', 'rye=5\\n'); g('add', 'loaves.txt');\n  put('loaves.txt', 'rye=6\\n');\n  console.log(fs.statSync(path.join(dir, '.git')).isDirectory());\n  console.log(g('status', '--short'));\n  console.log(g('show', ':loaves.txt'));\n  console.log(fs.readFileSync(path.join(dir, 'loaves.txt'), 'utf8').trim());\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The bakery stages one price and then revises it. What does this print? Give all four lines, preserving case and the two status letters.",
        "accepted": [
          "true\nMM loaves.txt\nrye=5\nrye=6"
        ]
      },
      "partB": {
        "ask": "The bakery wants an offline copy of its committed history on another machine. Which description of `git clone` is accurate?",
        "options": [
          "It copies the working files and rebuilds earlier commits from the configured upstream server.",
          "It copies local uncommitted edits and transfers the source repository's active staging area.",
          "It copies repository history and creates a working checkout with a configured remote.",
          "It copies the latest snapshot and downloads previous revisions when a branch is checked out."
        ],
        "correct": 2
      }
    },
    {
      "id": "git-first-commit-l3-s2-q02",
      "topicId": "git-first-commit",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS (.cjs), run with Node 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows requires the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=',\n  ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  g('init', '-b', 'main');\n  // A ticket desk edits its queue after the release snapshot was committed.\n  put('queue.txt', 'desks=2\\n'); g('add', '.'); g('commit', '-m', 'Open counter');\n  put('queue.txt', 'desks=3\\n');\n  let exit = 0;\n  try { g('commit', '-m', 'Add evening desk'); } catch (error) { exit = error.status; }\n  console.log(exit);\n  console.log(g('log', '-1', '--format=%s'));\n  console.log(g('status', '--short'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A ticket release script continues after its commit attempt. What does this print? Give all three lines; retain the status letter before the filename.",
        "accepted": [
          "1\nOpen counter\n M queue.txt"
        ]
      },
      "partB": {
        "ask": "A reviewer finds that the ticket release script catches a failed `git commit` and proceeds to publish. Which change fixes that control-flow flaw?",
        "options": [
          "Stop the release on a failed commit and report the failure before publishing the package.",
          "Run a fetch after a failed commit and publish the package from the current local checkout.",
          "Rename the release branch after failure and publish the package using its new branch name.",
          "Retry publishing with a new version number and record the failed commit in release notes."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-merging-l3-s2-q03",
      "topicId": "git-merging",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS (.cjs), run with Node 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows requires the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=',\n  ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  g('init', '-b', 'main');\n  // A library integrates independently edited catalog and opening-hour files.\n  put('shelves.txt', 'fiction=20\\n'); put('hours.txt', 'close=17\\n');\n  g('add', '.'); g('commit', '-m', 'Open library');\n  g('switch', '-c', 'catalog-refresh');\n  put('shelves.txt', 'fiction=24\\n'); g('add', '.'); g('commit', '-m', 'Expand catalog');\n  g('switch', 'main');\n  put('hours.txt', 'close=19\\n'); g('add', '.'); g('commit', '-m', 'Extend opening');\n  g('merge', '--no-ff', 'catalog-refresh', '-m', 'Integrate catalog');\n  console.log(g('branch', '--show-current'));\n  console.log(g('show', 'HEAD:shelves.txt'));\n  console.log(g('show', 'HEAD:hours.txt'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The library integrates a catalog branch after an independent change on `main`. What does this print? Give all three lines.",
        "accepted": [
          "main\nfiction=24\nclose=19"
        ]
      },
      "partB": {
        "ask": "The catalog branch is shared, and auditors need an explicit integration point without rewriting published commits. Which integration policy best fits?",
        "options": [
          "Rebase the shared branch and force-push it to keep a linear audit trail of original commits.",
          "Soft-reset the shared branch and replace its commits to retain the original collaboration graph.",
          "Copy the files into a new commit and delete the branch to preserve its original commit ancestry.",
          "Merge the shared branch with a merge commit to retain its published history and integration point."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the library creates diverging histories and why both file changes appear after integration.",
        "keyPoints": [
          "`catalog-refresh` starts at the initial library commit.",
          "`catalog-refresh` edits `shelves.txt` while `main` edits `hours.txt`.",
          "`git merge --no-ff` combines the independent changes.",
          "`HEAD` on `main` contains both updated files."
        ],
        "modelAnswer": "The library creates `catalog-refresh` from the initial commit and updates `shelves.txt` there. It returns to `main` and commits a change to `hours.txt`, so the branches diverge. The merge combines changes to different files without a conflict. The resulting commit on `main` contains the expanded catalog and the later closing time."
      }
    },
    {
      "id": "git-rebase-vs-merge-l3-s2-q04",
      "topicId": "git-rebase-vs-merge",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS (.cjs), run with Node 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows requires the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=',\n  ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  g('init', '-b', 'main');\n  // A courier tries to squash two unpublished changes but picks the wrong boundary.\n  put('routes.txt', 'north\\n'); g('add', '.'); g('commit', '-m', 'Courier baseline');\n  g('switch', '-c', 'route-bundle');\n  put('routes.txt', 'north\\nsouth\\n'); g('add', '.'); g('commit', '-m', 'Add south route');\n  put('scanner.txt', 'enabled\\n'); g('add', '.'); g('commit', '-m', 'Enable scanner');\n  g('reset', '--soft', 'HEAD~1');\n  g('commit', '-m', 'Bundle courier update');\n  console.log(g('rev-list', '--count', 'main..route-bundle'));\n  console.log(g('log', '--reverse', '--format=%s', 'main..route-bundle'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The courier expects one commit above `main` after squashing. What does this print? Give the count followed by the commit subjects, one per line.",
        "accepted": [
          "2\nAdd south route\nBundle courier update"
        ]
      },
      "partB": {
        "ask": "Before repairing this unpublished branch, the courier wants a local recovery pointer. Which preparation is appropriate?",
        "options": [
          "Run `git fetch` so the remote-tracking branch records the current local tip before editing history.",
          "Create a backup branch at the current tip so the pre-repair commits remain reachable by name.",
          "Run `git add` on the checkout so the staging area records the current local commit ancestry.",
          "Create an ignore entry for the branch so its previous commits stay available during rewriting."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-pull-requests-l3-s2-q05",
      "topicId": "git-pull-requests",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS (.cjs), run with Node 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows requires the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=',\n  ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  g('init', '-b', 'main');\n  // A museum checks commit subjects in a pull request after rebasing its source.\n  put('exhibits.txt', 'hall-a\\n'); g('add', '.'); g('commit', '-m', 'Museum baseline');\n  g('switch', '-c', 'audio-tour');\n  put('audio.txt', 'intro\\n'); g('add', '.'); g('commit', '-m', 'Add audio');\n  put('audio.txt', 'intro\\nclosing\\n'); g('add', '.');\n  g('commit', '-m', 'Explain the closing gallery recording');\n  g('switch', 'main');\n  put('poster.txt', 'weekend\\n'); g('add', '.'); g('commit', '-m', 'Weekend poster');\n  g('switch', 'audio-tour'); g('rebase', 'main');\n  const subjects = g('log', '--reverse', '--format=%s', 'main..audio-tour').split('\\n');\n  const tooLong = subjects.filter(subject => subject.length > 20);\n  console.log(subjects.length);\n  console.log(tooLong.join('\\n'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The museum rebases its pull-request branch and checks subject lengths. What does this print? Give the count and then the flagged subject.",
        "accepted": [
          "2\nExplain the closing gallery recording"
        ]
      },
      "partB": {
        "ask": "The museum also wants a passing pull-request check to gate merges into its protected target branch. Which repository configuration fits?",
        "options": [
          "Declare the check name in the pull-request template so reviewers can confirm the expected result.",
          "Attach the check output as an artifact so the merge button can discover the required test result.",
          "Require the named status check in a branch rule so merging depends on its successful result.",
          "Add the check name to the source branch subject so the merge system can enforce its result."
        ],
        "correct": 2
      }
    },
    {
      "id": "git-branch-strategies-l3-s2-q06",
      "topicId": "git-branch-strategies",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS (.cjs), run with Node 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows requires the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=',\n  ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  g('init', '-b', 'main');\n  // A cinema cleanup job assumes a squash merge makes the source branch deletable.\n  put('screenings.txt', 'matinee\\n'); g('add', '.'); g('commit', '-m', 'Cinema baseline');\n  g('switch', '-c', 'late-screenings');\n  put('screenings.txt', 'matinee\\nevening\\n'); g('add', '.'); g('commit', '-m', 'Add evening show');\n  put('seats.txt', 'reserved\\n'); g('add', '.'); g('commit', '-m', 'Reserve late seats');\n  g('switch', 'main'); g('merge', '--squash', 'late-screenings');\n  g('commit', '-m', 'Ship cinema schedule');\n  console.log(g('rev-list', '--count', 'main..late-screenings'));\n  let exit = 0;\n  try { g('branch', '-d', 'late-screenings'); } catch (error) { exit = error.status; }\n  console.log(exit);\n  console.log(g('diff', '--name-only', 'main', 'late-screenings').length);\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The cinema uses a squash merge, then attempts safe branch deletion. What does this print? Give all three numeric lines.",
        "accepted": [
          "2\n1\n0"
        ]
      },
      "partB": {
        "ask": "A separate cinema retention task proposes forced deletion based on a closed pull request. Which review safeguard addresses the risk of losing later work?",
        "options": [
          "Delete branches by their age so an older branch name is treated as evidence of completed work.",
          "Inspect the current branch tip for unintegrated changes and retain a recovery reference before deletion.",
          "Fetch the remote branch list so the existence of a matching branch name confirms completed integration.",
          "Compare pull-request titles with branch names so matching descriptions confirm the work was delivered."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why the cinema can have identical file trees while its branch cleanup still fails.",
        "keyPoints": [
          "`late-screenings` adds two commits after the baseline.",
          "`git merge --squash` prepares changes without recording the branch as a merge parent.",
          "`main..late-screenings` still includes the original two commits.",
          "`git branch -d` refuses deletion even though `git diff` finds identical trees."
        ],
        "modelAnswer": "The cinema creates two commits on `late-screenings` and then returns to `main`. The squash operation stages their combined changes, and the next commit records those changes as one new commit. The original branch commits are not ancestors of `main`, so the range still counts two and safe deletion fails. The file trees nevertheless match, so the final difference listing has length zero."
      }
    },
    {
      "id": "git-history-l3-s2-q07",
      "topicId": "git-history",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS (.cjs), run with Node 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows requires the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=',\n  ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  g('init', '-b', 'main');\n  // A clinic reviews a setting that was changed and then restored before release.\n  put('reminders.txt', 'sms=off\\n'); g('add', '.'); g('commit', '-m', 'Clinic baseline');\n  put('reminders.txt', 'sms=on\\n'); g('add', '.'); g('commit', '-m', 'Trial reminders');\n  put('appointments.txt', 'slots=12\\n'); g('add', '.'); g('commit', '-m', 'Add booking slots');\n  put('reminders.txt', 'sms=off\\n'); g('add', '.'); g('commit', '-m', 'Restore reminder setting');\n  console.log(g('rev-list', '--count', 'HEAD', '--', 'reminders.txt'));\n  console.log(g('log', '--format=%s', '--', 'reminders.txt'));\n  console.log(g('diff', '--name-only', 'HEAD~3', 'HEAD', '--', 'reminders.txt').length);\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A clinic reviewer treats an empty endpoint diff as evidence that a setting was never changed. What does this print? Give the count, the subjects, and the final numeric line.",
        "accepted": [
          "3\nRestore reminder setting\nTrial reminders\nClinic baseline\n0"
        ]
      },
      "partB": {
        "ask": "The clinic also proposes `git reset --hard` and a force-push to undo a different bad commit on a shared release branch. Which review response is sound?",
        "options": [
          "Use `git revert` to record the inverse change while preserving the history teammates already fetched.",
          "Use `git reset --hard` locally and ask teammates to pull so their histories adopt the removed release commit.",
          "Use `git fetch` before the force-push so remote-tracking updates preserve the shared release history.",
          "Use `git clean` after the reset so deleted release commits are stored as untracked recovery files."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-ignore-secrets-l3-s2-q08",
      "topicId": "git-ignore-secrets",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS (.cjs), run with Node 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows requires the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=',\n  ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  g('init', '-b', 'main');\n  // An orchard wants local credentials ignored but keeps a tracked deployment config.\n  put('orchard.env', 'TOKEN=example-placeholder\\n'); g('add', '.');\n  g('commit', '-m', 'Bootstrap orchard');\n  put('.gitignore', '*.env\\n'); g('add', '.gitignore'); g('commit', '-m', 'Ignore local credentials');\n  put('orchard.env', 'TOKEN=replacement-placeholder\\n');\n  g('rm', '--cached', 'orchard.env'); g('commit', '-m', 'Untrack orchard credentials');\n  console.log(g('check-ignore', 'orchard.env'));\n  console.log(g('rev-list', '--count', 'HEAD', '--', 'orchard.env'));\n  console.log(fs.existsSync(path.join(dir, 'orchard.env')));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The orchard removes a credential file from tracking after adding an ignore pattern. What does this print? Give all three lines.",
        "accepted": [
          "orchard.env\n2\ntrue"
        ]
      },
      "partB": {
        "ask": "If the placeholder had been a real credential pushed to a shared remote, which incident response best protects access to the orchard service?",
        "options": [
          "Rename the credential file and recommit it, then retain the old value for existing deployment clients.",
          "Move the credential into a private branch, then distribute that branch to the deployment maintainers.",
          "Add the credential filename to local exclusions, then let clients continue using the existing credential.",
          "Revoke and replace the exposed credential, then coordinate removal of sensitive data from history."
        ],
        "correct": 3
      }
    },
    {
      "id": "gha-workflow-file-l3-s2-q09",
      "topicId": "gha-workflow-file",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS (.cjs), run with Node 22 or later.\nconst { parse } = require('yaml');\nconst workflow = `name: Observatory checks\non: push\ndefaults:\n  run:\n    working-directory: observatory-web\njobs:\n  lenses:\n    runs-on: ubuntu-latest\n    defaults:\n      run:\n        working-directory: observatory-api\n    steps:\n      - run: npm ci\n      - run: npm test\n        working-directory: observatory-web`;\nconst w = parse(workflow);\n// Resolve the directory of run steps; the two package folders exist on the runner.\nfunction directory(step, job) {\n  return step['working-directory'] ?? job.defaults?.run?.['working-directory']\n    ?? w.defaults?.run?.['working-directory'] ?? '.';\n}\nfor (const step of w.jobs.lenses.steps) console.log(directory(step, w.jobs.lenses));",
      "partA": {
        "ask": "Both observatory package folders exist, but the team intended to install and test the web package. What does the directory helper print? Give both lines.",
        "accepted": [
          "observatory-api\nobservatory-web"
        ]
      },
      "partB": {
        "ask": "The observatory copies this workflow to another repository as `ci/verify.yml`, but GitHub does not discover it. Which change addresses that separate flaw?",
        "options": [
          "Keep `ci/verify.yml` and list it in the repository description so GitHub discovers the workflow file.",
          "Move the YAML file to `.github/workflows/verify.yml` so GitHub discovers the workflow definition.",
          "Keep `ci/verify.yml` and declare its path in `package.json` so GitHub discovers the workflow file.",
          "Move the YAML file to `.github/actions/verify.yml` so GitHub discovers the workflow definition."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the observatory helper resolves the two directories and why the intended package may miss its dependency install.",
        "keyPoints": [
          "The workflow-level `defaults.run.working-directory` is `observatory-web`.",
          "The `lenses` job overrides its default to `observatory-api`.",
          "The `npm test` step explicitly selects `observatory-web`.",
          "`npm ci` and `npm test` consequently target different packages."
        ],
        "modelAnswer": "The helper checks a step setting first, followed by job defaults and workflow defaults. The `npm ci` step has no explicit directory, so it inherits `observatory-api` from `lenses`. The `npm test` step explicitly selects `observatory-web`, which takes precedence. As a result, the intended web package is tested without receiving the dependency install shown in this job."
      }
    },
    {
      "id": "gha-triggers-l3-s2-q10",
      "topicId": "gha-triggers",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS (.cjs), run with Node 22 or later.\nconst { parse } = require('yaml');\nconst workflow = `name: Harbor release\non:\n  push:\n    tags: ['v*']\n    paths: ['harbor-ui/**']\njobs:\n  beacon:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo release`;\nconst w = parse(workflow);\n// This helper handles the shown tags-only filter and its simple v* pattern.\nfunction selected(ref) {\n  if (!ref.startsWith('refs/tags/')) return false;\n  const name = ref.slice('refs/tags/'.length);\n  return w.on.push.tags.some(pattern => pattern === 'v*' && /^v[^/]*$/.test(name));\n}\n// Both pushes change README.md; path filters are not applied to tag pushes.\nfor (const ref of ['refs/tags/v2.4', 'refs/heads/v2.4', 'refs/tags/demo']) {\n  console.log(selected(ref));\n}",
      "partA": {
        "ask": "Harbor receives the three push refs shown; the tag pushes each affect one tag, and no other workflow restriction applies. What does this print? Give three lowercase boolean lines.",
        "accepted": [
          "true\nfalse\nfalse"
        ]
      },
      "partB": {
        "ask": "Harbor adds a `pull_request` workflow and wants its branch filter to select requests targeting `harbor-stable`. Which description is accurate?",
        "options": [
          "It matches the source branch in the contributor fork, where the proposed commit history was created.",
          "It matches the repository default branch, where the workflow definition was initially discovered.",
          "It matches the generated merge ref for the request, where GitHub combines the proposed histories.",
          "It matches the pull request base branch, where the proposed changes would be merged after team review."
        ],
        "correct": 3
      }
    },
    {
      "id": "gha-using-actions-l3-s2-q11",
      "topicId": "gha-using-actions",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS (.cjs), run with Node 22 or later.\nconst { parse } = require('yaml');\nconst workflow = `name: Planetarium build\non: push\njobs:\n  projector:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 22\n      - run: npm ci\n      - uses: planetarium-tools/render@main`;\nconst w = parse(workflow);\n// Classify literal remote action refs; a named ref is not a content address.\nfunction referenceKind(uses) {\n  const ref = uses.slice(uses.lastIndexOf('@') + 1);\n  return /^[0-9a-f]{40}$/i.test(ref) ? 'commit-pinned' : 'named-ref';\n}\nconst steps = w.jobs.projector.steps;\nconsole.log(steps.filter(s => s.uses).map(s => referenceKind(s.uses)).join(','));\nconsole.log(steps.filter(s => s.run).map(s => s.run).join(','));",
      "partA": {
        "ask": "A planetarium claims the shown action references fix the exact action code for future builds. What does the audit helper print? Give both comma-separated lines with no added labels.",
        "accepted": [
          "named-ref,named-ref,named-ref\nnpm ci"
        ]
      },
      "partB": {
        "ask": "The planetarium has committed a lockfile and wants dependency installation to fail if it disagrees with `package.json`. Which installation policy fits that need?",
        "options": [
          "Use `npm ci` so installation checks the committed lockfile instead of updating it to resolve a mismatch.",
          "Use `npm install` so installation accepts the committed lockfile as proof that the manifests match.",
          "Use `npm update` so installation checks the committed lockfile while refreshing the requested versions.",
          "Use `npm install --package-lock-only` so installation verifies dependencies by preparing the runtime tree."
        ],
        "correct": 0
      }
    },
    {
      "id": "gha-secrets-permissions-l3-s2-q12",
      "topicId": "gha-secrets-permissions",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS (.cjs), run with Node 22 or later.\nconst { parse } = require('yaml');\nconst workflow = `name: Aquarium release notes\non: workflow_dispatch\npermissions:\n  contents: write\njobs:\n  coral:\n    runs-on: ubuntu-latest\n    permissions:\n      contents: read\n    steps:\n      - run: echo prepare\n  reef:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo publish`;\nconst w = parse(workflow);\n// Same-repository dispatch; no organization cap or branch protection is modeled.\nfunction canWrite(job) {\n  const permissions = job.permissions ?? w.permissions;\n  return permissions.contents === 'write';\n}\nfor (const [name, job] of Object.entries(w.jobs)) console.log(name + ':' + canWrite(job));",
      "partA": {
        "ask": "The aquarium compares job token scopes for an authorized same-repository dispatch, with no policy downgrade. What does this print? Give both `job:boolean` lines.",
        "accepted": [
          "coral:false\nreef:true"
        ]
      },
      "partB": {
        "ask": "The aquarium separately adds tests for pull requests from public forks. How should it handle a test that needs a repository deployment secret?",
        "options": [
          "Read the secret through the fork owner's repository token, then pass its value to the test runner.",
          "Declare the secret name as a job variable, then resolve its protected value in the fork checkout.",
          "Run fork checks without the deployment secret, then use a trusted workflow for protected operations.",
          "Grant the fork test job write access to repository contents, then read the deployment secret there."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the aquarium helper determines the effective permission scope for each job, and state the limit of its prediction.",
        "keyPoints": [
          "Workflow `permissions.contents` is `write`.",
          "`coral` supplies job-level `contents: read`.",
          "`reef` inherits the workflow permission map.",
          "A write scope does not bypass branch protection or other repository policy."
        ],
        "modelAnswer": "The helper uses a job permission map when present and otherwise uses the workflow map. The `coral` job selects its explicit `contents: read`, so it cannot write repository contents with that token scope. The `reef` job inherits `contents: write` and passes the scope check. This predicts token scope for the stated dispatch, not permission to bypass branch protection or other repository restrictions."
      }
    },
    {
      "id": "gha-debugging-l3-s2-q13",
      "topicId": "gha-debugging",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS (.cjs), run with Node 22 or later.\nconst { parse } = require('yaml');\nconst workflow = `name: Theater deploy audit\non: workflow_dispatch\njobs:\n  curtain:\n    runs-on: ubuntu-latest\n    steps:\n      - run: ./deploy-theater.sh\n        env:\n          ACCESS: \\${{ secrets.STAGE_TOKNE }}\n          SIGNING: \\${{ secrets.CURTAIN_SIGNING }}`;\nconst w = parse(workflow);\n// Inspect direct uppercase secret references in this job's step environment maps.\nconst configured = new Set(['STAGE_TOKEN', 'CURTAIN_SIGNING']);\nfunction missingSecrets(job) {\n  const missing = new Set();\n  for (const step of job.steps) for (const value of Object.values(step.env ?? {})) {\n    const match = /^\\$\\{\\{\\s*secrets\\.([A-Z_]+)\\s*\\}\\}$/.exec(value);\n    if (match && !configured.has(match[1])) missing.add(match[1]);\n  }\n  return [...missing].sort();\n}\nconst missing = missingSecrets(w.jobs.curtain);\nconsole.log(missing.length);\nconsole.log(missing.join(','));",
      "partA": {
        "ask": "The theater has exactly the configured secrets listed by the helper, with no environment or organization secrets. What does this print? Give the count and the missing name on separate lines.",
        "accepted": [
          "1\nSTAGE_TOKNE"
        ]
      },
      "partB": {
        "ask": "A theater reviewer proposes printing a real deployment secret to diagnose authentication failures. Which replacement keeps the diagnostic useful without exposing credentials?",
        "options": [
          "Print the secret as character codes and decode it later when the deployment authentication has failed again.",
          "Save the complete secret in a debug artifact and inspect it when the deployment authentication fails.",
          "Pass the secret in the script filename and print that filename when deployment authentication fails.",
          "Check whether the variable is populated and report the failure stage without logging its secret value."
        ],
        "correct": 3
      }
    },
    {
      "id": "git-tags-reflog-l3-s2-q14",
      "topicId": "git-tags-reflog",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS (.cjs), run with Node 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows requires the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=',\n  ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  g('init', '-b', 'main');\n  // A vineyard recovers a deleted local release branch before its reflog expires.\n  put('vintage.txt', 'blend=red\\n'); g('add', '.'); g('commit', '-m', 'Vineyard baseline');\n  g('switch', '-c', 'harvest-candidate');\n  put('vintage.txt', 'blend=reserve\\n'); g('add', '.'); g('commit', '-m', 'Prepare reserve');\n  g('switch', 'main'); g('branch', '-D', 'harvest-candidate');\n  // The previous HEAD reflog entry still records the candidate tip.\n  g('branch', 'harvest-recovered', 'HEAD@{1}');\n  console.log(g('branch', '--format=%(refname:short)', '--sort=refname'));\n  console.log(g('log', '-1', '--format=%s', 'harvest-recovered'));\n  console.log(g('log', '-1', '--format=%s', 'main'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The vineyard deletes its local candidate branch and recovers from the existing local reflog. What does this print? Give the two branch names followed by the two subjects.",
        "accepted": [
          "harvest-recovered\nmain\nPrepare reserve\nVineyard baseline"
        ]
      },
      "partB": {
        "ask": "For durable release identification across developer clones, the vineyard wants a reference that it deliberately publishes to its remote. Which approach best fits?",
        "options": [
          "Create an annotated release tag and push that tag to the remote to share the chosen release point.",
          "Record a local reflog position and send its selector to teammates to share the chosen release point.",
          "Rename the active working directory and send its basename to teammates to identify the release point.",
          "Create a local stash with a release message and fetch it on teammate clones to identify the release point."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-stash-cherry-pick-l3-s2-q15",
      "topicId": "git-stash-cherry-pick",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS (.cjs), run with Node 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows requires the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=',\n  ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  g('init', '-b', 'main');\n  // A food truck's retry script restores a draft twice, expecting the stash to be consumed.\n  put('specials.txt', 'soup\\n'); g('add', '.'); g('commit', '-m', 'Truck baseline');\n  put('specials.txt', 'stew\\n'); g('stash', 'push', '-m', 'Lunch draft');\n  g('stash', 'apply');\n  console.log(g('stash', 'list', '--format=%s').split('\\n').filter(Boolean).length);\n  g('reset', '--hard', 'HEAD');\n  g('stash', 'pop');\n  console.log(g('stash', 'list', '--format=%s').split('\\n').filter(Boolean).length);\n  console.log(fs.readFileSync(path.join(dir, 'specials.txt'), 'utf8').trim());\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The food truck retries restoring the same cleanly applicable draft. What does this print? Give the two stash counts and then the file content.",
        "accepted": [
          "1\n0\nstew"
        ]
      },
      "partB": {
        "ask": "The food truck also needs one committed hotfix from a feature branch while leaving that branch's unrelated work out of the release. Which approach fits?",
        "options": [
          "Merge the feature branch into the release and use its latest file tree as the selected hotfix code snapshot.",
          "Cherry-pick the selected hotfix commit onto the release and resolve conflicts against the release files.",
          "Rebase the release onto the feature branch and use the resulting ancestry to isolate the chosen hotfix.",
          "Fetch the feature branch into the release and use its remote-tracking update as the selected hotfix."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why the food truck restores the same draft twice but reports different stash counts.",
        "keyPoints": [
          "`git stash push` saves the draft and restores the committed checkout.",
          "`git stash apply` restores the draft while retaining the stash entry.",
          "`git reset --hard HEAD` discards the first restored working change.",
          "A successful `git stash pop` restores the draft and drops the stash entry."
        ],
        "modelAnswer": "The draft changes `specials.txt` to `stew`, and `git stash push` saves that change away from the working tree. The first restore uses `git stash apply`, which leaves the saved entry present, so the count is one. The reset discards that restored change and makes the second restore clean. The successful `git stash pop` restores `stew` and removes the saved entry, so the second count is zero."
      }
    },
    {
      "id": "git-first-commit-l3-s3-q01",
      "topicId": "git-first-commit",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; BUG: a bakery release script stages a menu before its final edit.\nconst { execFileSync } = require('node:child_process');\nconst { mkdtempSync, writeFileSync, readFileSync, rmSync } = require('node:fs');\nconst { tmpdir, devNull } = require('node:os');\nconst { join } = require('node:path');\nconst dir = mkdtempSync(join(tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: devNull, GIT_CONFIG_SYSTEM: devNull,\n  GIT_AUTHOR_DATE: '2025-01-02T12:00:00Z', GIT_COMMITTER_DATE: '2025-01-02T12:00:00Z', GIT_CONFIG_NOSYSTEM: '1' };\n// Git for Windows requires its POSIX null spelling rather than Node's device path.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = '/dev/null';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args],\n  { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, value) => writeFileSync(join(dir, name), value);\ntry {\n  g('init', '-b', 'main');\n  put('pastry.txt', 'price=4\\n');\n  g('add', 'pastry.txt');\n  put('pastry.txt', 'price=5\\n');\n  g('commit', '-m', 'Publish pastry prices');\n  console.log(g('show', 'HEAD:pastry.txt'));\n  console.log(g('status', '--short'));\n} finally { rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The bakery expected its first commit to contain the final price. What does this print? Give both lines in order.",
        "accepted": [
          "price=4\nM pastry.txt"
        ]
      },
      "partB": {
        "ask": "Which pre-release check would help reviewers catch a related omission: a new recipe file that was not staged?",
        "options": [
          "Inspect `git log -1` to compare pending recipe files with the branch tip.",
          "Inspect `git diff --cached` to list recipe files missing from the index.",
          "Inspect `git status --short` to find recipe files still marked as untracked.",
          "Inspect `git branch -v` to compare recipe files against the release branch."
        ],
        "correct": 2
      }
    },
    {
      "id": "git-branches-l3-s3-q02",
      "topicId": "git-branches",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; REVIEW: a museum editor changes a label before opening a hotfix branch.\nconst { execFileSync } = require('node:child_process');\nconst { mkdtempSync, writeFileSync, readFileSync, rmSync } = require('node:fs');\nconst { tmpdir, devNull } = require('node:os');\nconst { join } = require('node:path');\nconst dir = mkdtempSync(join(tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: devNull, GIT_CONFIG_SYSTEM: devNull,\n  GIT_AUTHOR_DATE: '2025-01-02T12:00:00Z', GIT_COMMITTER_DATE: '2025-01-02T12:00:00Z', GIT_CONFIG_NOSYSTEM: '1' };\n// Git for Windows requires its POSIX null spelling rather than Node's device path.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = '/dev/null';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args],\n  { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, value) => writeFileSync(join(dir, name), value);\ntry {\n  g('init', '-b', 'main');\n  put('exhibit.txt', 'gallery=west\\n');\n  g('add', '.'); g('commit', '-m', 'Open west gallery');\n  g('branch', 'label-fix');\n  put('exhibit.txt', 'gallery=east\\n');\n  g('switch', 'label-fix');\n  console.log(g('branch', '--show-current'));\n  console.log(g('status', '--short'));\n  console.log(g('show', 'HEAD:exhibit.txt'));\n} finally { rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The museum script is under review. What does it print? Give three lines in order.",
        "accepted": [
          "label-fix\nM exhibit.txt\ngallery=west"
        ]
      },
      "partB": {
        "ask": "The editor must pause unfinished work before a separate urgent repair. Which practice best reduces accidental inclusion?",
        "options": [
          "Use `git stash push` to park the edit, then restore it after the repair.",
          "Use `git fetch` to park the edit, then restore it from the remote branch.",
          "Use `git branch` to park the edit, then restore it from the branch listing.",
          "Use `git tag` to park the edit, then restore it from the tagged snapshot."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-rebase-vs-merge-l3-s3-q03",
      "topicId": "git-rebase-vs-merge",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; DESIGN: a ticket desk prepares an unpublished feature for review.\nconst { execFileSync } = require('node:child_process');\nconst { mkdtempSync, writeFileSync, readFileSync, rmSync } = require('node:fs');\nconst { tmpdir, devNull } = require('node:os');\nconst { join } = require('node:path');\nconst dir = mkdtempSync(join(tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: devNull, GIT_CONFIG_SYSTEM: devNull,\n  GIT_AUTHOR_DATE: '2025-01-02T12:00:00Z', GIT_COMMITTER_DATE: '2025-01-02T12:00:00Z', GIT_CONFIG_NOSYSTEM: '1' };\n// Git for Windows requires its POSIX null spelling rather than Node's device path.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = '/dev/null';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args],\n  { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, value) => writeFileSync(join(dir, name), value);\ntry {\n  g('init', '-b', 'main');\n  put('queue.txt', 'basic\\n');\n  g('add', '.'); g('commit', '-m', 'Create ticket queue');\n  g('switch', '-c', 'queue-preview');\n  put('queue.txt', 'priority\\n');\n  g('add', '.'); g('commit', '-m', 'Add priority queue');\n  put('counter.txt', 'open\\n');\n  g('add', '.'); g('commit', '-m', 'Add ticket counter');\n  g('reset', '--soft', 'HEAD~2');\n  g('commit', '-m', 'Deliver ticket preview');\n  console.log(g('log', '--format=%s'));\n  console.log(g('show', 'HEAD:counter.txt'));\n} finally { rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does the ticket desk preparation print? Give three lines in order.",
        "accepted": [
          "Deliver ticket preview\nCreate ticket queue\nopen"
        ]
      },
      "partB": {
        "ask": "A different ticket branch is already shared, and reviewers need its existing commit identities retained when integrating it. Which approach fits?",
        "options": [
          "Rebase the shared branch onto the target to retain its existing commit identities.",
          "Squash the shared branch into one commit to retain its existing commit identities.",
          "Amend the shared branch tip before integration to retain its existing commit identities.",
          "Merge the shared branch into the target to preserve its existing commits and their ancestry."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain the ticket desk program step by step in your own words, including what remains available for the final commit.",
        "keyPoints": [
          "`queue-preview` starts from the initial commit.",
          "`git reset --soft` moves `HEAD` back two commits without clearing the index.",
          "The final commit includes the queued file changes.",
          "`git log` lists the new subject before the initial subject."
        ],
        "modelAnswer": "The script creates a base commit and two commits on `queue-preview`. Then `git reset --soft` moves `HEAD` back to the base while keeping the prepared snapshot in the index. The next commit records that snapshot with one new subject. The log has two entries, and `counter.txt` still contains `open`."
      }
    },
    {
      "id": "git-remotes-l3-s3-q04",
      "topicId": "git-remotes",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; BUG: a library mirror script fetches a new catalog but forgets integration.\nconst { execFileSync } = require('node:child_process');\nconst { mkdtempSync, writeFileSync, readFileSync, rmSync } = require('node:fs');\nconst { tmpdir, devNull } = require('node:os');\nconst { join } = require('node:path');\nconst dir = mkdtempSync(join(tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: devNull, GIT_CONFIG_SYSTEM: devNull,\n  GIT_AUTHOR_DATE: '2025-01-02T12:00:00Z', GIT_COMMITTER_DATE: '2025-01-02T12:00:00Z', GIT_CONFIG_NOSYSTEM: '1' };\n// Git for Windows requires its POSIX null spelling rather than Node's device path.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = '/dev/null';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args],\n  { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, value) => writeFileSync(join(dir, name), value);\ntry {\n  g('init', '-b', 'main');\n  put('catalog.txt', 'edition=1\\n');\n  g('add', '.'); g('commit', '-m', 'Catalog first edition');\n  g('init', '--bare', 'shelf.git');\n  g('remote', 'add', 'shelf', join(dir, 'shelf.git'));\n  g('push', 'shelf', 'main');\n  g('switch', '-c', 'catalog-source');\n  put('catalog.txt', 'edition=2\\n');\n  g('add', 'catalog.txt'); g('commit', '-m', 'Catalog second edition');\n  g('push', 'shelf', 'HEAD:main');\n  g('switch', 'main');\n  g('fetch', 'shelf');\n  console.log(g('log', '-1', '--format=%s', 'shelf/main'));\n  console.log(readFileSync(join(dir, 'catalog.txt'), 'utf8').trim());\n} finally { rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The library expects its checked-out catalog to update. What does this print? Give two lines in order.",
        "accepted": [
          "Catalog second edition\nedition=1"
        ]
      },
      "partB": {
        "ask": "Before a later push, the library needs to verify the configured destination without contacting it. Which command fits?",
        "options": [
          "Use `git branch --show-current` to inspect the destination stored in local configuration.",
          "Use `git remote get-url shelf` to inspect the destination stored in local configuration.",
          "Use `git log shelf/main` to inspect the destination stored in local configuration.",
          "Use `git status --short` to inspect the destination stored in local configuration."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-branch-strategies-l3-s3-q05",
      "topicId": "git-branch-strategies",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; PREDICT: a ferry team compares a long-lived pilot branch after a partial backport.\nconst { execFileSync } = require('node:child_process');\nconst { mkdtempSync, writeFileSync, readFileSync, rmSync } = require('node:fs');\nconst { tmpdir, devNull } = require('node:os');\nconst { join } = require('node:path');\nconst dir = mkdtempSync(join(tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: devNull, GIT_CONFIG_SYSTEM: devNull,\n  GIT_AUTHOR_DATE: '2025-01-02T12:00:00Z', GIT_COMMITTER_DATE: '2025-01-02T12:00:00Z', GIT_CONFIG_NOSYSTEM: '1' };\n// Git for Windows requires its POSIX null spelling rather than Node's device path.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = '/dev/null';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args],\n  { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, value) => writeFileSync(join(dir, name), value);\ntry {\n  g('init', '-b', 'main');\n  put('route.txt', 'harbor\\n');\n  g('add', '.'); g('commit', '-m', 'Start ferry service');\n  g('switch', '-c', 'ferry-pilot');\n  put('beacon.txt', 'lit\\n');\n  g('add', '.'); g('commit', '-m', 'Light ferry beacon');\n  put('manifest.txt', 'checked\\n');\n  g('add', '.'); g('commit', '-m', 'Check ferry manifest');\n  g('switch', 'main');\n  put('tide.txt', 'high\\n');\n  g('add', '.'); g('commit', '-m', 'Record tide');\n  g('cherry-pick', 'ferry-pilot~1');\n  console.log(g('rev-list', '--left-right', '--count', 'main...ferry-pilot').split(/\\s+/).join(' '));\n  console.log(g('diff', '--name-only', 'main', 'ferry-pilot').split('\\n').sort().join(','));\n} finally { rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does the ferry comparison print? Give the counts on one line and the comma-separated file names on the next.",
        "accepted": [
          "2 2\nmanifest.txt,tide.txt"
        ]
      },
      "partB": {
        "ask": "The ferry team wants shorter integration delays next quarter. Which branch policy supports that goal?",
        "options": [
          "Keep a seasonal integration branch and reconcile its accumulated changes near release.",
          "Use narrow feature branches and integrate reviewed changes into the trunk frequently.",
          "Keep a branch per deployment environment and copy commits between them near release.",
          "Use a branch per developer and consolidate their accumulated work after feature freeze."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-undoing-l3-s3-q06",
      "topicId": "git-undoing",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; BUG: a clinic release script amends while an unrelated edit is staged.\nconst { execFileSync } = require('node:child_process');\nconst { mkdtempSync, writeFileSync, readFileSync, rmSync } = require('node:fs');\nconst { tmpdir, devNull } = require('node:os');\nconst { join } = require('node:path');\nconst dir = mkdtempSync(join(tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: devNull, GIT_CONFIG_SYSTEM: devNull,\n  GIT_AUTHOR_DATE: '2025-01-02T12:00:00Z', GIT_COMMITTER_DATE: '2025-01-02T12:00:00Z', GIT_CONFIG_NOSYSTEM: '1' };\n// Git for Windows requires its POSIX null spelling rather than Node's device path.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = '/dev/null';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args],\n  { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, value) => writeFileSync(join(dir, name), value);\ntry {\n  g('init', '-b', 'main');\n  put('appointment.txt', 'slots=8\\n');\n  g('add', '.'); g('commit', '-m', 'Schedule clinic');\n  put('appointment.txt', 'slots=12\\n');\n  g('add', 'appointment.txt');\n  g('commit', '--amend', '-m', 'Clarify clinic schedule');\n  console.log(g('log', '--format=%s'));\n  console.log(g('show', 'HEAD:appointment.txt'));\n  console.log(g('rev-list', '--count', 'HEAD'));\n} finally { rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The clinic intended to change just the commit message. What does the script print? Give three lines in order.",
        "accepted": [
          "Clarify clinic schedule\nslots=12\n1"
        ]
      },
      "partB": {
        "ask": "A separate faulty clinic commit has already been published and colleagues have based work on it. Which repair best preserves their history?",
        "options": [
          "Use `git reset --hard` and force-push so the branch tip returns to its earlier snapshot.",
          "Use `git rebase -i` and force-push so the faulty commit is removed from shared ancestry.",
          "Use `git commit --amend` and force-push so the published tip receives replacement contents.",
          "Use `git revert` to add a commit that reverses the faulty change while retaining ancestry."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain the clinic script step by step in your own words and describe why its message-edit intention fails.",
        "keyPoints": [
          "The initial commit stores `slots=8`.",
          "The index is updated to `slots=12` before `git commit --amend`.",
          "`git commit --amend` creates a replacement tip using the index.",
          "The reachable history still has one commit."
        ],
        "modelAnswer": "The script first commits `slots=8` in `appointment.txt`. It then stages `slots=12`, so the index differs from the original snapshot. `git commit --amend` records that staged content with the new subject as a replacement for the tip. The resulting branch has one reachable commit containing the changed slot count."
      }
    },
    {
      "id": "git-ignore-secrets-l3-s3-q07",
      "topicId": "git-ignore-secrets",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; PREDICT: a weather station adds ignore rules after committing a dummy credential.\nconst { execFileSync } = require('node:child_process');\nconst { mkdtempSync, writeFileSync, readFileSync, rmSync } = require('node:fs');\nconst { tmpdir, devNull } = require('node:os');\nconst { join } = require('node:path');\nconst dir = mkdtempSync(join(tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: devNull, GIT_CONFIG_SYSTEM: devNull,\n  GIT_AUTHOR_DATE: '2025-01-02T12:00:00Z', GIT_COMMITTER_DATE: '2025-01-02T12:00:00Z', GIT_CONFIG_NOSYSTEM: '1' };\n// Git for Windows requires its POSIX null spelling rather than Node's device path.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = '/dev/null';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args],\n  { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, value) => writeFileSync(join(dir, name), value);\ntry {\n  g('init', '-b', 'main');\n  put('station.env', 'TOKEN=dummy\\n');\n  g('add', '.'); g('commit', '-m', 'Bootstrap weather station');\n  put('.gitignore', '*.env\\n*.log\\n!retain.log\\n');\n  g('add', '.gitignore'); g('commit', '-m', 'Filter station files');\n  put('station.env', 'TOKEN=rotated-dummy\\n');\n  put('sensor.env', 'TOKEN=sample\\n');\n  put('discard.log', 'noise\\n'); put('retain.log', 'audit\\n');\n  console.log(g('status', '--short'));\n  console.log(g('show', 'HEAD:station.env'));\n} finally { rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does the weather station script print? Give the status lines followed by the committed file content.",
        "accepted": [
          "M station.env\n?? retain.log\nTOKEN=dummy"
        ]
      },
      "partB": {
        "ask": "For a real credential exposed in an earlier published commit, which response addresses the credential compromise?",
        "options": [
          "Revoke the exposed credential and issue a replacement through the approved secure secret store.",
          "Delete the credential from the working tree and keep using its value in the deployment system.",
          "Rename the credential file and keep using its value through the updated deployment configuration.",
          "Add a broader ignore pattern and keep using its value through a local configuration file."
        ],
        "correct": 0
      }
    },
    {
      "id": "gha-basics-l3-s3-q08",
      "topicId": "gha-basics",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; REVIEW: a pottery pipeline assumes its build workspace reaches publishing.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Pottery delivery\non: push\njobs:\n  kiln_build:\n    runs-on: ubuntu-latest\n    steps: [{run: 'mkdir -p ceramics && echo ready > ceramics/index.html'}]\n  glaze_check:\n    needs: kiln_build\n    runs-on: ubuntu-latest\n    steps: [{run: 'echo checked'}]\n  pottery_ship:\n    runs-on: ubuntu-latest\n    steps: [{run: 'cat ceramics/index.html'}]\n`);\n// List jobs eligible before dependencies complete; this is not a start-time order.\nconst roots = Object.entries(workflow.jobs).filter(([, job]) => !job.needs);\nconsole.log(roots.map(([id]) => id).sort().join(','));\nconsole.log(roots.length);",
      "partA": {
        "ask": "What does this pottery workflow inspection print? Give the sorted comma-separated job IDs and then the count.",
        "accepted": [
          "kiln_build,pottery_ship\n2"
        ]
      },
      "partB": {
        "ask": "Even after adding the build dependency to `pottery_ship`, what else does publishing on a fresh hosted runner need?",
        "options": [
          "Set the same `working-directory` so the publishing runner receives the files created during building.",
          "Set the same `runs-on` value so the publishing runner receives the build job workspace contents.",
          "Upload the build output and download that artifact into the publishing job before reading its files.",
          "Give the build step an `id` so the publishing runner receives its filesystem through step outputs."
        ],
        "correct": 2
      }
    },
    {
      "id": "gha-triggers-l3-s3-q09",
      "topicId": "gha-triggers",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; DESIGN: an orchard publishes releases from a narrowly scoped tag trigger.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Orchard release\non:\n  push:\n    tags: ['v*']\njobs:\n  orchard_pack:\n    runs-on: ubuntu-latest\n    steps: [{run: 'echo package'}]\n`);\n// Scoped to this single v* pattern: * matches zero or more non-slash characters.\nfunction matchesPush(ref) {\n  const prefix = 'refs/tags/';\n  const pattern = workflow.on.push.tags[0];\n  if (pattern !== 'v*') throw new Error('Unsupported pattern');\n  return ref.startsWith(prefix) && /^v[^/]*$/.test(ref.slice(prefix.length));\n}\nfor (const ref of ['refs/heads/main', 'refs/tags/v2.4', 'refs/tags/v2/hotfix']) {\n  console.log(matchesPush(ref));\n}",
      "partA": {
        "ask": "What does this orchard trigger helper print for the three supplied refs? Give three lowercase boolean lines.",
        "accepted": [
          "false\ntrue\nfalse"
        ]
      },
      "partB": {
        "ask": "The orchard needs production to receive the exact bytes already tested in staging. Which release design fits?",
        "options": [
          "Rebuild the release on the production runner using a fresh dependency installation from the registry.",
          "Promote the tested artifact by verified digest and retain the release commit association for audit.",
          "Rebuild the release from the default branch after staging confirms that the earlier build passed.",
          "Copy the staging build recipe and resolve its dependency ranges again during production deployment."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain the orchard helper step by step in your own words, including its deliberately limited pattern support.",
        "keyPoints": [
          "The workflow supplies a tag filter of `v*`.",
          "The helper rejects branch refs before testing a tag name.",
          "`v2.4` matches the supported tag pattern.",
          "The wildcard in `v*` does not cover a slash in `v2/hotfix`."
        ],
        "modelAnswer": "The helper reads the single supported pattern from `workflow.on.push.tags`. It first checks whether the supplied ref is a tag ref, so the branch input returns false. It tests the tag name against a literal prefix and a wildcard that excludes slashes, which accepts `v2.4` and rejects `v2/hotfix`. This is a helper for the displayed filter, rather than a general workflow event matcher."
      }
    },
    {
      "id": "gha-jobs-matrix-l3-s3-q10",
      "topicId": "gha-jobs-matrix",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; BUG: a cinema maintainer expects max-parallel to reduce the matrix job count.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Cinema compatibility\non: push\njobs:\n  projector_test:\n    runs-on: ubuntu-latest\n    strategy:\n      max-parallel: 2\n      matrix:\n        node: [22, 24]\n        browser: [chromium, firefox]\n        exclude: [{node: 22, browser: firefox}]\n    steps: [{run: 'echo test'}]\n`);\nconst strategy = workflow.jobs.projector_test.strategy;\nconst { node, browser, exclude } = strategy.matrix;\nconst combinations = node.flatMap(n => browser.map(b => ({ node: n, browser: b })));\nconst scheduled = combinations.filter(c => !exclude.some(e =>\n  Object.entries(e).every(([k, v]) => c[k] === v)));\nconsole.log(scheduled.map(c => c.node + ':' + c.browser).join(','));\nconsole.log(scheduled.length);",
      "partA": {
        "ask": "What does this cinema matrix helper print? Give the comma-separated combinations in helper order, then the count.",
        "accepted": [
          "22:chromium,24:chromium,24:firefox\n3"
        ]
      },
      "partB": {
        "ask": "The cinema also needs a summary job to report a failed compatibility run. Which dependency design supports that?",
        "options": [
          "Give the summary job `needs: projector_test` and `if: always()` to handle completed failures.",
          "Give the summary job `needs: projector_test` and omit its condition to handle completed failures.",
          "Place the summary job below `projector_test` and omit its dependency to wait for completed failures.",
          "Put `continue-on-error` on the summary step to make its job start after completed test failures."
        ],
        "correct": 0
      }
    },
    {
      "id": "gha-secrets-permissions-l3-s3-q11",
      "topicId": "gha-secrets-permissions",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; PREDICT: a vineyard audits job-level token permissions before a release.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Vineyard permissions\non: push\npermissions:\n  contents: write\n  issues: read\njobs:\n  vine_audit:\n    runs-on: ubuntu-latest\n    permissions: {issues: write}\n    steps: [{run: 'echo audit'}]\n  vine_label:\n    runs-on: ubuntu-latest\n    steps: [{run: 'echo label'}]\n`);\n// Inspect configured permissions, assuming a trusted same-repository push and no policy reduction.\nfor (const [id, job] of Object.entries(workflow.jobs)) {\n  const effective = job.permissions === undefined ? workflow.permissions : job.permissions;\n  console.log(id + ':' + (effective.contents ?? 'none') + ':' + effective.issues);\n}",
      "partA": {
        "ask": "For the stated trusted push, what does the vineyard permission audit print? Give two lines in job declaration order.",
        "accepted": [
          "vine_audit:none:write\nvine_label:write:read"
        ]
      },
      "partB": {
        "ask": "The vineyard accepts public fork pull requests. Which expectation about ordinary repository secrets is appropriate for their validation workflow?",
        "options": [
          "The fork contribution receives repository secrets when its workflow requests `contents: write` permission.",
          "The fork contribution receives repository secrets when its validation job targets a hosted runner.",
          "The fork contribution receives repository secrets when its branch uses the repository default branch name.",
          "The fork contribution runs without ordinary repository secrets, so validation should tolerate missing credentials."
        ],
        "correct": 3
      }
    },
    {
      "id": "gha-artifacts-deploy-l3-s3-q12",
      "topicId": "gha-artifacts-deploy",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; REVIEW: a planetarium accidentally deploys a rebuilt bundle after testing another artifact.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Planetarium deploy\non: push\njobs:\n  dome_build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/upload-artifact@v4\n        with: {name: dome-tested, path: bundle/}\n  dome_deploy:\n    needs: dome_build\n    runs-on: ubuntu-latest\n    environment: observatory-live\n    steps:\n      - uses: actions/download-artifact@v4\n        with: {name: dome-tested, path: bundle/}\n      - run: npm ci && npm run build\n`);\nconst deploy = workflow.jobs.dome_deploy;\nconst downloaded = deploy.steps.find(s => s.uses?.startsWith('actions/download-artifact@'));\nconst rebuilt = deploy.steps.some(s => s.run?.includes('npm run build'));\nconsole.log(deploy.environment);\nconsole.log(downloaded.with.name + ':' + (rebuilt ? 'rebuilt' : 'promoted'));",
      "partA": {
        "ask": "The listed steps are an excerpt; assume the upload path and build inputs exist. What does the planetarium inspection print? Give two lines.",
        "accepted": [
          "observatory-live\ndome-tested:rebuilt"
        ]
      },
      "partB": {
        "ask": "The planetarium also wants a human production approval gate. Which configuration enforces that gate?",
        "options": [
          "Set `environment` to a descriptive production name and place an approval reminder in the deployment step.",
          "Add a separate approval job that prints a request and let the deployment depend on that successful job.",
          "Configure required reviewers on the named environment and have the deployment job reference that environment.",
          "Name the downloaded artifact after production and retain its metadata in the workflow run summary."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain the planetarium inspection step by step in your own words and describe the release flaw it exposes.",
        "keyPoints": [
          "`dome_deploy` depends on `dome_build`.",
          "The inspection reads `observatory-live` as the environment.",
          "The download requests `dome-tested`, but a later step invokes a build.",
          "Rebuilding can replace tested bytes; promotion should retain the tested artifact."
        ],
        "modelAnswer": "The script parses the deployment excerpt and selects `dome_deploy`. It prints the environment and locates the download of `dome-tested`. It also finds `npm run build` in a later step, so it labels the approach as rebuilt. That rebuild can replace the artifact that passed testing, so a release requiring identical bytes should deploy the verified downloaded artifact."
      }
    },
    {
      "id": "git-tags-reflog-l3-s3-q13",
      "topicId": "git-tags-reflog",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; DESIGN: a bike workshop publishes one chosen release tag to a local bare remote.\nconst { execFileSync } = require('node:child_process');\nconst { mkdtempSync, writeFileSync, readFileSync, rmSync } = require('node:fs');\nconst { tmpdir, devNull } = require('node:os');\nconst { join } = require('node:path');\nconst dir = mkdtempSync(join(tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: devNull, GIT_CONFIG_SYSTEM: devNull,\n  GIT_AUTHOR_DATE: '2025-01-02T12:00:00Z', GIT_COMMITTER_DATE: '2025-01-02T12:00:00Z', GIT_CONFIG_NOSYSTEM: '1' };\n// Git for Windows requires its POSIX null spelling rather than Node's device path.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = '/dev/null';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args],\n  { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, value) => writeFileSync(join(dir, name), value);\ntry {\n  g('init', '-b', 'main');\n  put('brake.txt', 'checked\\n');\n  g('add', '.'); g('commit', '-m', 'Inspect workshop brakes');\n  g('tag', '-a', 'bike-v1', '-m', 'Workshop release');\n  put('bell.txt', 'tested\\n');\n  g('add', '.'); g('commit', '-m', 'Test workshop bell');\n  g('tag', 'bike-v2');\n  g('init', '--bare', 'rack.git');\n  g('remote', 'add', 'rack', join(dir, 'rack.git'));\n  g('push', 'rack', 'main');\n  g('push', 'rack', 'refs/tags/bike-v1');\n  console.log(g('--git-dir=rack.git', 'tag', '--list'));\n  console.log(g('tag', '--list').split('\\n').join(','));\n} finally { rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does the workshop publishing script print? Give the remote tag list on the first line and local tags on the second.",
        "accepted": [
          "bike-v1\nbike-v1,bike-v2"
        ]
      },
      "partB": {
        "ask": "For a future public release, the workshop wants a persistent release annotation with a message and tagger metadata. Which reference fits?",
        "options": [
          "Use an annotated tag with a release message and publish that tag with the intended release commit.",
          "Use a lightweight tag pointing at the release commit and keep the release note in the local reflog.",
          "Use a local reflog entry naming the release commit and treat its message as shared release metadata.",
          "Use a moving release branch naming the commit and treat its latest commit message as tag metadata."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-stash-cherry-pick-l3-s3-q14",
      "topicId": "git-stash-cherry-pick",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; BUG: a florist assumes applying a stash consumes it before a second application.\nconst { execFileSync } = require('node:child_process');\nconst { mkdtempSync, writeFileSync, readFileSync, rmSync } = require('node:fs');\nconst { tmpdir, devNull } = require('node:os');\nconst { join } = require('node:path');\nconst dir = mkdtempSync(join(tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: devNull, GIT_CONFIG_SYSTEM: devNull,\n  GIT_AUTHOR_DATE: '2025-01-02T12:00:00Z', GIT_COMMITTER_DATE: '2025-01-02T12:00:00Z', GIT_CONFIG_NOSYSTEM: '1' };\n// Git for Windows requires its POSIX null spelling rather than Node's device path.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = '/dev/null';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args],\n  { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, value) => writeFileSync(join(dir, name), value);\ntry {\n  g('init', '-b', 'main');\n  put('bouquet.txt', 'roses\\n');\n  g('add', '.'); g('commit', '-m', 'Prepare florist base');\n  put('bouquet.txt', 'tulips\\n');\n  g('stash', 'push', '-m', 'Pause bouquet revision');\n  g('stash', 'apply');\n  console.log(g('stash', 'list', '--format=%s').split('\\n').filter(Boolean).length);\n  let exit = 0;\n  try { g('stash', 'pop'); } catch (error) { exit = error.status; }\n  console.log(exit);\n  console.log(g('stash', 'list', '--format=%s').split('\\n').filter(Boolean).length);\n  console.log(readFileSync(join(dir, 'bouquet.txt'), 'utf8').trim());\n} finally { rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does the florist script print? Give the first stash count, the exit code, the remaining count and the file content on four lines.",
        "accepted": [
          "1\n1\n1\ntulips"
        ]
      },
      "partB": {
        "ask": "A separate florist fix is already committed on another branch and must be copied without bringing its earlier feature work. Which operation fits?",
        "options": [
          "Use `git merge` with the feature branch to replay the selected fix without its earlier commits.",
          "Use `git switch` with the feature branch to copy the selected fix into the current branch history.",
          "Use `git stash apply` with the commit subject to replay the selected fix onto the current branch.",
          "Use `git cherry-pick` with the selected fix commit to replay those changes on the current branch."
        ],
        "correct": 3
      }
    },
    {
      "id": "gha-debugging-l3-s3-q15",
      "topicId": "gha-debugging",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; PREDICT: a festival linter checks secret references against a supplied inventory.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Festival upload\non: workflow_dispatch\njobs:\n  stage_upload:\n    runs-on: ubuntu-latest\n    steps:\n      - name: Transfer posters\n        env:\n          POSTER_KEY: \\${{ secrets.POSTER_TOKEN }}\n          FALLBACK_KEY: \\${{ secrets.POSTER_BACKUP }}\n        run: echo upload\n`);\n// Inventory is supplied by the scenario, not fetched from GitHub.\nconst available = new Set(['POSTER_TOKEN']);\nconst refs = Object.values(workflow.jobs.stage_upload.steps[0].env)\n  .flatMap(value => [...value.matchAll(/secrets\\.([A-Z_]+)/g)].map(m => m[1]));\nconst missing = [...new Set(refs)].filter(name => !available.has(name)).sort();\nconsole.log(missing.join(','));\nconsole.log(refs.length - missing.length);",
      "partA": {
        "ask": "What does the festival linter print? Give missing secret names on the first line and the number of available references on the second.",
        "accepted": [
          "POSTER_BACKUP\n1"
        ]
      },
      "partB": {
        "ask": "The festival wants clearer diagnostics when an upload credential is empty at runtime. Which step design helps without disclosing its value?",
        "options": [
          "Print the credential length and its full environment assignment before attempting the upload command.",
          "Check the credential environment variable and emit a fixed error message when its value is empty.",
          "Print the complete upload command with its credential argument before attempting the transfer operation.",
          "Enable shell tracing around the credential expansion and retain that trace with the deployment artifacts."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain the festival linter step by step in your own words, including the limits of what its output establishes.",
        "keyPoints": [
          "The YAML contains `POSTER_TOKEN` and `POSTER_BACKUP` references.",
          "The supplied inventory contains `POSTER_TOKEN`.",
          "`POSTER_BACKUP` is absent and is printed as missing.",
          "The helper inspects references, without verifying runtime availability or secret values."
        ],
        "modelAnswer": "The linter parses the first upload step and extracts the two secret names from its environment expressions. It compares them with the supplied inventory, which contains `POSTER_TOKEN`. It prints `POSTER_BACKUP` and then counts one available reference. This static check does not inspect secret values or establish whether a runtime environment would grant access."
      }
    }
  ],
};
