// Git and GitHub Actions, level 1 (basics): 3 sets of 21 questions.
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const GIT_GITHUB_ACTIONS_LEVEL_1: QuestionBank = {
  skillId: "git-github-actions",
  level: 1,
  questions: [
    {
      "id": "git-basics-l1-s1-q01",
      "topicId": "git-basics",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); run with Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bakery-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows accepts NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  write('orders.txt', 'two loaves\\n');\n  console.log(git('status', '--short'));\n  git('add', 'orders.txt');\n  console.log(git('status', '--short'));\n  git('commit', '-m', 'Record bakery orders');\n  write('orders.txt', 'three loaves\\n');\n  console.log(git('status', '--short'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A bakery checks `orders.txt` three times. What does this print? Give the three status lines in order, including their status letters and filename.",
        "accepted": [
          "?? orders.txt\nA  orders.txt\n M orders.txt"
        ]
      },
      "partB": {
        "ask": "What is the staging area used for in a Git repository?",
        "options": [
          "It holds downloaded remote changes for a later branch update.",
          "It stores discarded local edits for a later working copy recovery.",
          "It collects selected file changes to include in the next commit.",
          "It tracks proposed review comments for a later team discussion."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how writing, staging, committing and editing `orders.txt` lead to the three results.",
        "keyPoints": [
          "The first write makes `orders.txt` untracked, shown by `??`.",
          "`git add` stages the new file, shown by `A` in the first column.",
          "`git commit` records the staged contents.",
          "The final edit is unstaged, shown by `M` in the second column."
        ],
        "modelAnswer": "The first write creates `orders.txt`, so `git status --short` reports it as untracked with `??`. After `git add`, the index contains the new file and the first column shows `A`. The commit records that staged version. The final write changes the working copy, so the second column shows `M`."
      }
    },
    {
      "id": "git-first-commit-l1-s1-q02",
      "topicId": "git-first-commit",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); run with Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ticket-desk-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows accepts NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  write('queue.txt', 'window one\\n');\n  git('add', 'queue.txt');\n  git('commit', '-m', 'Open ticket window', '-m', 'Start serving the morning queue.');\n  console.log(git('log', '--format=%s'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A ticket desk makes one commit with a subject and a body. What does this print? Give the single output line.",
        "accepted": [
          "Open ticket window"
        ]
      },
      "partB": {
        "ask": "What does a Git commit represent?",
        "options": [
          "A recorded snapshot with metadata and links to its history.",
          "A saved remote address with credentials and transfer settings.",
          "A proposed branch name with review notes and approval settings.",
          "A temporary working copy with edits and pending shell commands."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-branches-l1-s1-q03",
      "topicId": "git-branches",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); run with Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'garden-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows accepts NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  write('beds.txt', 'roses\\n'); git('add', 'beds.txt');\n  git('commit', '-m', 'Plan garden beds');\n  git('switch', '-c', 'feature/irrigation');\n  git('branch', 'feature/greenhouse');\n  console.log(git('branch', '--show-current'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The garden team creates `feature/irrigation` and then `feature/greenhouse`. What does this print? Give the current branch name.",
        "accepted": [
          "feature/irrigation"
        ]
      },
      "partB": {
        "ask": "What is a branch in Git?",
        "options": [
          "A separate repository containing a copied working directory.",
          "A saved patch containing edits removed from a working directory.",
          "A remote directory containing files downloaded for a release.",
          "A movable reference pointing to a commit in repository history."
        ],
        "correct": 3
      }
    },
    {
      "id": "git-merging-l1-s1-q04",
      "topicId": "git-merging",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); run with Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'museum-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows accepts NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  write('gallery.txt', 'north wing\\n'); git('add', 'gallery.txt');\n  git('commit', '-m', 'Open gallery');\n  git('switch', '-c', 'feature/sculpture');\n  write('sculpture.txt', 'marble\\n'); git('add', 'sculpture.txt');\n  git('commit', '-m', 'Add sculpture');\n  git('switch', 'main'); git('merge', '--ff-only', 'feature/sculpture');\n  console.log(git('log', '--format=%s'));\n  console.log(git('cat-file', '-p', 'HEAD').split('\\n').filter(line => line.startsWith('parent ')).length);\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The museum merges `feature/sculpture` into `main`. What does this print? Give the log subjects, newest first, then the parent count of `HEAD` on its own line.",
        "accepted": [
          "Add sculpture\nOpen gallery\n1"
        ]
      },
      "partB": {
        "ask": "What is a merge conflict?",
        "options": [
          "A remote update that changes the URL stored for a repository.",
          "A situation where Git needs help combining overlapping changes.",
          "A branch rename that changes the commit subjects in the history.",
          "A staged file that has been excluded from the next commit."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-rebase-vs-merge-l1-s1-q05",
      "topicId": "git-rebase-vs-merge",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); run with Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'observatory-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows accepts NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  write('sky.txt', 'clear\\n'); git('add', 'sky.txt'); git('commit', '-m', 'Open observatory');\n  git('switch', '-c', 'feature/telescope');\n  write('lens.txt', 'wide\\n'); git('add', 'lens.txt'); git('commit', '-m', 'Fit telescope lens');\n  git('switch', 'main');\n  write('roster.txt', 'night crew\\n'); git('add', 'roster.txt'); git('commit', '-m', 'Schedule night crew');\n  git('switch', 'feature/telescope'); git('rebase', 'main');\n  console.log(git('log', '--format=%s'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The observatory rebases `feature/telescope` onto the updated `main`. What does this print? Give the three commit subjects, newest first.",
        "accepted": [
          "Fit telescope lens\nSchedule night crew\nOpen observatory"
        ]
      },
      "partB": {
        "ask": "Why should teammates coordinate before rebasing commits they share?",
        "options": [
          "Rebasing moves the remote URL, so teammates must reconnect repositories.",
          "Rebasing stages untracked files, so teammates must inspect their indexes.",
          "Rebasing recreates commits, so teammates may need to reconcile their histories.",
          "Rebasing removes branch names, so teammates must recreate their branch labels."
        ],
        "correct": 2
      }
    },
    {
      "id": "git-remotes-l1-s1-q06",
      "topicId": "git-remotes",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); run with Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'library-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows accepts NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  write('catalog.txt', 'fiction\\n'); write('loans.txt', 'none\\n');\n  git('add', 'catalog.txt', 'loans.txt'); git('commit', '-m', 'Stock library shelves');\n  write('scratch.txt', 'unpublished notes\\n');\n  git('clone', '--bare', '.', 'shelf.git');\n  git('clone', 'shelf.git', 'reader');\n  console.log(fs.readdirSync(path.join(dir, 'reader')).filter(name => name !== '.git').sort().join('\\n'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A library creates the local bare repository `shelf.git` and clones it into `reader`. What does this print? Give the cloned working files in the printed order.",
        "accepted": [
          "catalog.txt\nloans.txt"
        ]
      },
      "partB": {
        "ask": "What is a remote in Git?",
        "options": [
          "A named connection to another Git repository for exchanging new commits.",
          "A named snapshot of local edits saved outside the staging area.",
          "A named folder of generated files excluded from tracked history.",
          "A named review of suggested changes waiting for team approval."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the library uses `shelf.git` and why `reader` contains the printed files.",
        "keyPoints": [
          "`catalog.txt` and `loans.txt` are committed before cloning.",
          "`scratch.txt` is untracked and is not part of the committed snapshot.",
          "`shelf.git` is a local bare repository without a working tree.",
          "Cloning into `reader` checks out the committed files; the helper excludes `.git` and sorts the names."
        ],
        "modelAnswer": "The library commits `catalog.txt` and `loans.txt`, then creates the untracked file `scratch.txt`. The first clone creates `shelf.git`, a bare repository holding the committed history without a working tree. The second clone creates a working tree in `reader` from that history, so it does not include `scratch.txt`. The helper hides `.git` and sorts the remaining filenames before printing them."
      }
    },
    {
      "id": "git-pull-requests-l1-s1-q07",
      "topicId": "git-pull-requests",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); run with Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cinema-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows accepts NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  write('screen.txt', 'one\\n'); git('add', 'screen.txt'); git('commit', '-m', 'Open cinema');\n  git('switch', '-c', 'feature/subtitles');\n  write('captions.txt', 'English\\n'); git('add', 'captions.txt'); git('commit', '-m', 'Add English captions');\n  write('captions.txt', 'English and Spanish\\n'); git('add', 'captions.txt'); git('commit', '-m', 'Add Spanish captions');\n  console.log(git('rev-list', '--count', 'main..feature/subtitles'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A cinema prepares `feature/subtitles` for review. What does this print? Give the number of feature commits that are not reachable from `main`.",
        "accepted": [
          "2"
        ]
      },
      "partB": {
        "ask": "What is the purpose of a pull request?",
        "options": [
          "To download remote commits and replace the current local working files.",
          "To save unfinished local edits and restore a clean working tree.",
          "To assign a release label and publish the current commit snapshot.",
          "To propose branch changes for team review before integrating them."
        ],
        "correct": 3
      }
    },
    {
      "id": "git-branch-strategies-l1-s1-q08",
      "topicId": "git-branch-strategies",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); run with Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cafe-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows accepts NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  write('drinks.txt', 'coffee\\n'); git('add', 'drinks.txt'); git('commit', '-m', 'Open cafe');\n  git('branch', 'feature/pastries');\n  git('branch', 'feature/loyalty');\n  console.log(git('branch', '--list', '--format=%(refname:short)', '--sort=refname'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A cafe creates two feature branches. What does this print? Give the three branch names in the printed order.",
        "accepted": [
          "feature/loyalty\nfeature/pastries\nmain"
        ]
      },
      "partB": {
        "ask": "Why might a team use a separate feature branch for a change?",
        "options": [
          "To replace peer review with a separate copy of the shared repository.",
          "To isolate related development while the shared branch remains usable.",
          "To publish unfinished work as the current production release snapshot.",
          "To store deployment credentials alongside the change in commit history."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-undoing-l1-s1-q09",
      "topicId": "git-undoing",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); run with Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'aquarium-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows accepts NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  write('feeding.txt', 'morning\\n'); git('add', 'feeding.txt');\n  git('commit', '-m', 'Set aquarium feeding time');\n  write('feeding.txt', 'evening\\n');\n  git('restore', 'feeding.txt');\n  console.log(fs.readFileSync(path.join(dir, 'feeding.txt'), 'utf8').trimEnd());\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "An aquarium edits `feeding.txt` and then runs `git restore`. What does this print? Give the single line of file content.",
        "accepted": [
          "morning"
        ]
      },
      "partB": {
        "ask": "What does `git revert` do when undoing an existing commit?",
        "options": [
          "It creates a new commit that reverses the earlier changes.",
          "It deletes the earlier commit and moves its branch to its parent.",
          "It saves the earlier changes in the stash for later recovery.",
          "It removes the earlier changes from the remote tracking settings."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-history-l1-s1-q10",
      "topicId": "git-history",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); run with Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'railway-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows accepts NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  write('stops.txt', 'Harbor\\n'); git('add', 'stops.txt'); git('commit', '-m', 'Open harbor station');\n  write('stops.txt', 'Harbor, Hill\\n'); git('add', 'stops.txt'); git('commit', '-m', 'Add hill station');\n  write('stops.txt', 'Harbor, Hill, Park\\n'); git('add', 'stops.txt'); git('commit', '-m', 'Add park station');\n  console.log(git('log', '--format=%s', '-n', '2'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A railway records three timetable commits. What does this print? Give the two commit subjects in order.",
        "accepted": [
          "Add park station\nAdd hill station"
        ]
      },
      "partB": {
        "ask": "What information does `git diff` normally show before staging edits?",
        "options": [
          "The commit subjects reachable from the current local branch reference.",
          "The remote addresses configured for fetching and pushing commits.",
          "The line changes between working files and their staged versions.",
          "The branch names pointing to the currently checked out commit."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the three commits and the `git log` arguments produce the output.",
        "keyPoints": [
          "Three successive commits update `stops.txt` on `main`.",
          "`git log` starts at the current commit and walks backward.",
          "`--format=%s` prints commit subjects.",
          "`-n 2` limits the output to the two newest commits."
        ],
        "modelAnswer": "The railway makes three commits on `main`, ending with `Add park station`. `git log` starts at the current commit and walks back through its parents. The `--format=%s` argument prints the subject of a commit. The `-n 2` argument limits the result to `Add park station` and `Add hill station`, in that order."
      }
    },
    {
      "id": "git-ignore-secrets-l1-s1-q11",
      "topicId": "git-ignore-secrets",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); run with Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'clinic-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows accepts NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  write('.gitignore', '*.private\\n'); git('add', '.gitignore');\n  git('commit', '-m', 'Exclude clinic private files');\n  write('patients.private', 'sample data\\n'); write('hours.txt', 'nine to five\\n');\n  console.log(git('status', '--short'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A clinic tracks `.gitignore` before creating `patients.private` and `hours.txt`. What does this print? Give the status line.",
        "accepted": [
          "?? hours.txt"
        ]
      },
      "partB": {
        "ask": "What should a team do if a real API key was committed and pushed?",
        "options": [
          "Move the key to a feature branch, then continue using it for deployments.",
          "Rename the key file locally, then keep the same credential in service.",
          "Add the key to an ignore rule, then treat its previous exposure as resolved.",
          "Revoke or rotate the key, then follow the agreed team process for cleaning history."
        ],
        "correct": 3
      }
    },
    {
      "id": "git-stash-cherry-pick-l1-s1-q12",
      "topicId": "git-stash-cherry-pick",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); run with Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'workshop-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows accepts NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  write('bench.txt', 'oak\\n'); git('add', 'bench.txt'); git('commit', '-m', 'Build workshop bench');\n  write('bench.txt', 'walnut\\n'); git('stash', 'push', '-m', 'Try walnut finish');\n  console.log(git('status', '--short') === '' ? 'clean' : 'dirty');\n  git('stash', 'pop');\n  console.log(fs.readFileSync(path.join(dir, 'bench.txt'), 'utf8').trimEnd());\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A workshop stashes an edit to `bench.txt` and later pops it. What does this print? Give the two output lines.",
        "accepted": [
          "clean\nwalnut"
        ]
      },
      "partB": {
        "ask": "What does `git cherry-pick` do with a selected commit?",
        "options": [
          "It moves the working tree to the selected commit without changing history.",
          "It applies that commit's change as a new commit on the current branch.",
          "It stores that commit's files as an untracked backup in the working tree.",
          "It combines the selected commit's branch with the current branch tip."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-tags-reflog-l1-s1-q13",
      "topicId": "git-tags-reflog",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); run with Node.js 22 or later.\nconst fs = require('node:fs');\nconst os = require('node:os');\nconst path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'orchard-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows accepts NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  write('harvest.txt', 'apples\\n'); git('add', 'harvest.txt'); git('commit', '-m', 'Record orchard harvest');\n  git('tag', 'harvest-v2'); git('tag', 'harvest-v1');\n  console.log(git('tag', '--list', '--sort=refname'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "An orchard labels its harvest commit twice. What does this print? Give the two tag names in the printed order.",
        "accepted": [
          "harvest-v1\nharvest-v2"
        ]
      },
      "partB": {
        "ask": "What does the Git reflog help you inspect?",
        "options": [
          "Local reference movements, including earlier branch tip positions.",
          "Remote review discussions, including comments awaiting approval.",
          "Tracked file contents, including lines excluded by ignore patterns.",
          "Repository access settings, including permissions granted to users."
        ],
        "correct": 0
      }
    },
    {
      "id": "gha-basics-l1-s1-q14",
      "topicId": "gha-basics",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs); run with Node.js 22 or later.\nimport { parse } from 'yaml';\nconst workflow = parse(`\nname: Florist checks\non: push\njobs:\n  bouquet_lint:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo flowers\n  vase_test:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo vases\n      - run: echo ribbons\n`);\nconst countJobs = config => Object.keys(config.jobs).length;\nconsole.log(countJobs(workflow));",
      "partA": {
        "ask": "A florist parses a workflow containing several steps. What does this print? Give the job count as an integer.",
        "accepted": [
          "2"
        ]
      },
      "partB": {
        "ask": "What is a runner in GitHub Actions?",
        "options": [
          "A YAML field that selects the events able to trigger a workflow.",
          "A stored credential that grants a workflow access to a service.",
          "A machine that executes the steps assigned to a workflow job.",
          "A saved archive that transfers build files between workflow jobs."
        ],
        "correct": 2
      }
    },
    {
      "id": "gha-workflow-file-l1-s1-q15",
      "topicId": "gha-workflow-file",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs); run with Node.js 22 or later.\nimport { parse } from 'yaml';\nconst workflow = parse(`\nname: Map export\non: workflow_dispatch\njobs:\n  map_archive:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/upload-artifact@v4\n        with:\n          name: city-map\n          path: atlas-output/\n`);\nconst artifactPath = config => config.jobs.map_archive.steps[0].with.path;\nconsole.log(artifactPath(workflow));",
      "partA": {
        "ask": "A cartographer parses the upload step in `map_archive`. What does this print? Give the input value with its trailing slash.",
        "accepted": [
          "atlas-output/"
        ]
      },
      "partB": {
        "ask": "Where should a repository store a GitHub Actions workflow file?",
        "options": [
          "In `.github/actions/` as a YAML file describing the workflow.",
          "In `.github/workflows/` as a YAML file describing the workflow.",
          "In `.git/hooks/` as a YAML file describing the workflow.",
          "In `.github/runners/` as a YAML file describing the workflow."
        ],
        "correct": 1
      }
    },
    {
      "id": "gha-triggers-l1-s1-q16",
      "topicId": "gha-triggers",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs); run with Node.js 22 or later.\nimport { parse } from 'yaml';\nconst workflow = parse(`\nname: Radio checks\non:\n  push:\n    branches: [main]\njobs:\n  radio_scan:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo tuning\n`);\n// This helper supports branch pushes and literal branch names only.\nfunction matchesPush(config, event, branch) {\n  return event === 'push' && config.on.push.branches.includes(branch);\n}\nconsole.log(matchesPush(workflow, 'push', 'main'));",
      "partA": {
        "ask": "A radio station receives a branch push to `main`. What does this print? Give the lowercase boolean.",
        "accepted": [
          "true"
        ]
      },
      "partB": {
        "ask": "What does the `workflow_dispatch` event enable?",
        "options": [
          "Starting a workflow from a reviewer's approval on a pull request.",
          "Starting a workflow from a configured recurring time schedule.",
          "Starting a workflow from a new issue created in the repository.",
          "Starting a workflow manually through GitHub's interface or API."
        ],
        "correct": 3
      }
    },
    {
      "id": "gha-jobs-matrix-l1-s1-q17",
      "topicId": "gha-jobs-matrix",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs); run with Node.js 22 or later.\nimport { parse } from 'yaml';\nconst workflow = parse(`\nname: Hotel checks\non: push\njobs:\n  room_lint:\n    runs-on: ubuntu-latest\n    steps: [{run: echo rooms}]\n  booking_test:\n    runs-on: ubuntu-latest\n    steps: [{run: echo bookings}]\n  lobby_bundle:\n    needs: [room_lint, booking_test]\n    runs-on: ubuntu-latest\n    steps: [{run: echo lobby}]\n`);\nconst roots = config => Object.values(config.jobs).filter(job => !job.needs).length;\nconsole.log(roots(workflow));",
      "partA": {
        "ask": "A hotel workflow has no conditions or matrix. Count jobs with no `needs`, which are eligible to start in parallel when runners are available. What does this print? Give an integer.",
        "accepted": [
          "2"
        ]
      },
      "partB": {
        "ask": "What does a job's `runs-on` setting select?",
        "options": [
          "The runner environment used to execute that job.",
          "The event category used to trigger that job.",
          "The repository branch used to check out that job.",
          "The artifact directory used to publish that job."
        ],
        "correct": 0
      }
    },
    {
      "id": "gha-using-actions-l1-s1-q18",
      "topicId": "gha-using-actions",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs); run with Node.js 22 or later.\nimport { parse } from 'yaml';\nconst workflow = parse(`\nname: Podcast tools\non: workflow_dispatch\njobs:\n  audio_runtime:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/setup-node@v4\n`);\n// This helper handles a repository-root action reference: owner/name@ref.\nfunction actionParts(config) {\n  const [repository, version] = config.jobs.audio_runtime.steps[0].uses.split('@');\n  const [owner, name] = repository.split('/');\n  return [owner, name, version].join(\"\\n\");\n}\nconsole.log(actionParts(workflow));",
      "partA": {
        "ask": "A podcast workflow references an action in `audio_runtime`. What does this print? Give the owner, repository name and version reference on three separate lines.",
        "accepted": [
          "actions\nsetup-node\nv4"
        ]
      },
      "partB": {
        "ask": "What does an action's metadata file describe?",
        "options": [
          "The repository's branch protections and the reviewers required for merging.",
          "The workflow's scheduled events and the branches permitted for deployment.",
          "The action's accepted inputs, declared outputs and implementation used to run it.",
          "The runner's installed packages and the credentials available for checkout."
        ],
        "correct": 2
      }
    },
    {
      "id": "gha-secrets-permissions-l1-s1-q19",
      "topicId": "gha-secrets-permissions",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs); run with Node.js 22 or later.\nimport { parse } from 'yaml';\nconst workflow = parse(`\nname: Charity audit\non: workflow_dispatch\npermissions:\n  contents: read\n  issues: write\njobs:\n  donation_audit:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo auditing\n`);\nconst declaredPermissions = config => JSON.stringify(config.permissions);\nconsole.log(declaredPermissions(workflow));",
      "partA": {
        "ask": "A charity reads the workflow's declared `permissions` object without evaluating token access at runtime. What does this print? Give the compact JSON object, preserving the printed key order.",
        "accepted": [
          "{\"contents\":\"read\",\"issues\":\"write\"}"
        ]
      },
      "partB": {
        "ask": "How should a workflow access a stored Actions secret named `DONATION_TOKEN`?",
        "options": [
          "Through the `vars` context, which exposes stored encrypted secrets.",
          "Through the `secrets` context, which exposes permitted secret values.",
          "Through the `inputs` context, which exposes repository secret storage.",
          "Through the `runner` context, which exposes repository token settings."
        ],
        "correct": 1
      }
    },
    {
      "id": "gha-artifacts-deploy-l1-s1-q20",
      "topicId": "gha-artifacts-deploy",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs); run with Node.js 22 or later.\nimport { parse } from 'yaml';\nconst workflow = parse(`\nname: Theatre release\non: workflow_dispatch\njobs:\n  stage_release:\n    runs-on: ubuntu-latest\n    environment:\n      name: theatre-preview\n    steps:\n      - run: echo releasing\n`);\nfunction environmentName(config) {\n  const target = config.jobs.stage_release.environment;\n  return typeof target === 'string' ? target : target.name;\n}\nconsole.log(environmentName(workflow));",
      "partA": {
        "ask": "A theatre workflow names a deployment environment for `stage_release`. What does this print? Give the environment name.",
        "accepted": [
          "theatre-preview"
        ]
      },
      "partB": {
        "ask": "What is a workflow artifact used for?",
        "options": [
          "Storing dependency downloads for reuse during later package installation.",
          "Storing encrypted credentials for use during later deployment approval.",
          "Storing runner assignments for reuse during later workflow scheduling.",
          "Storing output files for download or use during later workflow jobs."
        ],
        "correct": 3
      }
    },
    {
      "id": "gha-debugging-l1-s1-q21",
      "topicId": "gha-debugging",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs); run with Node.js 22 or later.\nimport { parse } from 'yaml';\nconst workflow = parse(`\nname: Game checks\non: push\njobs:\n  puzzle_build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/setup-node@v4\n      - run: npm ci\n`);\n// Lint this job for a missing checkout before repository-based commands.\nfunction checkoutWarning(config) {\n  const steps = config.jobs.puzzle_build.steps;\n  const found = steps.some(step => step.uses?.startsWith('actions/checkout@'));\n  return found ? 'checkout present' : 'missing checkout';\n}\nconsole.log(checkoutWarning(workflow));",
      "partA": {
        "ask": "The game team assumes a fresh GitHub-hosted runner and no custom repository download. What does this checkout linter print? Give its single output line.",
        "accepted": [
          "missing checkout"
        ]
      },
      "partB": {
        "ask": "Where should you look first for the command output of a failed workflow step?",
        "options": [
          "The failed run's job log, expanded to the failing step.",
          "The repository's commit graph, expanded to the latest branch.",
          "The repository's issues list, filtered to the current milestone.",
          "The deployment settings page, filtered to the target environment."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-basics-l1-s2-q01",
      "topicId": "git-basics",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A bakery prepares a menu.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst repo = path.join(root, 'repo'); fs.mkdirSync(repo);\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL'; // Git spelling of os.devNull.\nconst at = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', ...args], { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst g = (...args) => at(repo, ...args);\nconst write = (name, text) => fs.writeFileSync(path.join(repo, name), text);\ntry {\n  g('init', '-b', 'main');\n  write('buns.txt', 'Rye buns');\n  g('add', 'buns.txt');\n  console.log(g('status', '--short'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The bakery has not made a commit. What does this print? Give the status line, including its two status columns, for `buns.txt`.",
        "accepted": [
          "A  buns.txt"
        ]
      },
      "partB": {
        "ask": "What is the purpose of a Git commit?",
        "options": [
          "It uploads saved changes to a remote repository.",
          "It compares local changes with a remote branch.",
          "It copies ignored files into the working folder.",
          "It records a staged snapshot in repository history."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, what happens to `buns.txt` and why the status has this form.",
        "keyPoints": [
          "Writing `buns.txt` creates an untracked file.",
          "`git add` puts its contents in the staging area.",
          "`A` in the first status column means staged addition.",
          "No commit has been created."
        ],
        "modelAnswer": "Writing `buns.txt` creates a file in the working folder. Running `git add` places its contents in the staging area. The first status column shows `A` because the file is staged as a new addition. The second column is blank because the working file matches the staged contents."
      }
    },
    {
      "id": "git-first-commit-l1-s2-q02",
      "topicId": "git-first-commit",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A ticket desk updates its prices.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst repo = path.join(root, 'repo'); fs.mkdirSync(repo);\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL'; // Git spelling of os.devNull.\nconst at = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', ...args], { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst g = (...args) => at(repo, ...args);\nconst write = (name, text) => fs.writeFileSync(path.join(repo, name), text);\ntry {\n  g('init', '-b', 'main');\n  write('fares.txt', '10'); g('add', 'fares.txt'); g('commit', '-m', 'Open ticket desk');\n  write('fares.txt', '12'); write('queue.txt', 'Window two');\n  g('commit', '-a', '-m', 'Adjust fares');\n  console.log(g('status', '--short'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "After the ticket desk commits, what does this print? Give the remaining status line.",
        "accepted": [
          "?? queue.txt"
        ]
      },
      "partB": {
        "ask": "What does an untracked file mean in Git?",
        "options": [
          "A committed file that differs from a remote copy.",
          "A working file not yet added to the staging index.",
          "A staged file that is waiting for its first commit.",
          "A tracked file that was removed from the disk."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-branches-l1-s2-q03",
      "topicId": "git-branches",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A library tries a new shelf plan.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst repo = path.join(root, 'repo'); fs.mkdirSync(repo);\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL'; // Git spelling of os.devNull.\nconst at = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', ...args], { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst g = (...args) => at(repo, ...args);\nconst write = (name, text) => fs.writeFileSync(path.join(repo, name), text);\ntry {\n  g('init', '-b', 'main');\n  g('commit', '--allow-empty', '-m', 'Open library');\n  g('switch', '-c', 'shelf-plan');\n  write('shelves.txt', 'Poetry upstairs'); g('add', 'shelves.txt'); g('commit', '-m', 'Plan shelves');\n  g('switch', 'main');\n  console.log(fs.existsSync(path.join(repo, 'shelves.txt')));\n  console.log(g('branch', '--show-current'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print after switching away from `shelf-plan`? Give both lines in order.",
        "accepted": [
          "false\nmain"
        ]
      },
      "partB": {
        "ask": "What does a Git branch represent?",
        "options": [
          "A movable reference to a commit in repository history.",
          "A backup folder containing copies of untracked files.",
          "A named remote server used to distribute repository files.",
          "A staged collection waiting to become a saved snapshot."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-merging-l1-s2-q04",
      "topicId": "git-merging",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A florist integrates a bouquet catalog.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst repo = path.join(root, 'repo'); fs.mkdirSync(repo);\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL'; // Git spelling of os.devNull.\nconst at = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', ...args], { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst g = (...args) => at(repo, ...args);\nconst write = (name, text) => fs.writeFileSync(path.join(repo, name), text);\ntry {\n  g('init', '-b', 'main');\n  g('commit', '--allow-empty', '-m', 'Open flower shop');\n  g('switch', '-c', 'bouquet-catalog');\n  write('bouquets.txt', 'Tulip bundle'); g('add', 'bouquets.txt'); g('commit', '-m', 'List bouquets');\n  g('switch', 'main'); g('merge', '--no-ff', 'bouquet-catalog', '-m', 'Include bouquet catalog');\n  const parents = g('rev-list', '--parents', '-n', '1', 'HEAD').split(/\\s+/).length - 1;\n  console.log(parents);\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What parent count does this print for `HEAD` in the florist repository? Give one integer.",
        "accepted": [
          "2"
        ]
      },
      "partB": {
        "ask": "What is a merge conflict?",
        "options": [
          "A warning that a local branch lacks a remote counterpart.",
          "A signal that staged files need a longer commit message.",
          "A situation where Git needs help combining competing edits.",
          "A report that two branches contain matching file contents."
        ],
        "correct": 2
      }
    },
    {
      "id": "git-rebase-vs-merge-l1-s2-q05",
      "topicId": "git-rebase-vs-merge",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A museum joins two lines of work.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst repo = path.join(root, 'repo'); fs.mkdirSync(repo);\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL'; // Git spelling of os.devNull.\nconst at = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', ...args], { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst g = (...args) => at(repo, ...args);\nconst write = (name, text) => fs.writeFileSync(path.join(repo, name), text);\ntry {\n  g('init', '-b', 'main');\n  g('commit', '--allow-empty', '-m', 'Open museum'); g('switch', '-c', 'audio-tour');\n  write('tour.txt', 'Gallery narration'); g('add', 'tour.txt'); g('commit', '-m', 'Record tour');\n  g('switch', 'main'); write('hours.txt', 'Nine to five'); g('add', 'hours.txt'); g('commit', '-m', 'Set museum hours');\n  g('merge', 'audio-tour', '-m', 'Combine museum work');\n  const count = g('rev-list', '--parents', '-n', '1', 'HEAD').split(/\\s+/).length - 1;\n  console.log(g('log', '-1', '--format=%s'));\n  console.log(count);\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print about the museum merge? Give the subject and parent count on separate lines.",
        "accepted": [
          "Combine museum work\n2"
        ]
      },
      "partB": {
        "ask": "How does rebasing a topic branch typically affect its commits?",
        "options": [
          "It stores working edits in a temporary stash entry.",
          "It records remote changes without updating local history.",
          "It reapplies topic changes onto a different base commit.",
          "It converts staged changes into annotated release tags."
        ],
        "correct": 2
      }
    },
    {
      "id": "git-remotes-l1-s2-q06",
      "topicId": "git-remotes",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A cafe fetches a shared recipe update.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst repo = path.join(root, 'repo'); fs.mkdirSync(repo);\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL'; // Git spelling of os.devNull.\nconst at = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', ...args], { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst g = (...args) => at(repo, ...args);\nconst write = (name, text) => fs.writeFileSync(path.join(repo, name), text);\ntry {\n  g('init', '-b', 'main');\n  write('roast.txt', 'Light'); g('add', 'roast.txt'); g('commit', '-m', 'Choose roast');\n  const remote = path.join(root, 'cafe.git'), sender = path.join(root, 'sender');\n  at(root, 'init', '--bare', '-b', 'main', remote); g('remote', 'add', 'cafe', remote); g('push', '-u', 'cafe', 'main');\n  at(root, 'clone', remote, sender);\n  fs.writeFileSync(path.join(sender, 'roast.txt'), 'Dark'); at(sender, 'commit', '-am', 'Change roast'); at(sender, 'push');\n  g('fetch', 'cafe');\n  console.log(fs.readFileSync(path.join(repo, 'roast.txt'), 'utf8'));\n  console.log(g('log', '-1', '--format=%s', 'cafe/main'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "After the cafe fetches, what does this print? Give the local recipe content and the fetched commit subject on separate lines.",
        "accepted": [
          "Light\nChange roast"
        ]
      },
      "partB": {
        "ask": "What is a remote in a Git repository?",
        "options": [
          "A second staging area for preparing shared file changes.",
          "A configured location for exchanging repository history.",
          "A local branch reserved for resolving merge conflicts.",
          "A stored snapshot of files excluded from version control."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `cafe/main` can describe an update while `roast.txt` still contains its earlier text.",
        "keyPoints": [
          "The original `main` commits `Light`.",
          "The sender pushes a commit containing `Dark`.",
          "`git fetch` updates `cafe/main`.",
          "Fetching leaves the local working file unchanged."
        ],
        "modelAnswer": "The cafe first commits `Light` on its local `main` branch and pushes it. A separate clone changes the recipe to `Dark` and pushes that commit. Running `git fetch` brings the new history into the original repository and updates `cafe/main`. The fetch does not merge that history into local `main`, so the local file still contains `Light`."
      }
    },
    {
      "id": "git-pull-requests-l1-s2-q07",
      "topicId": "git-pull-requests",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A clinic prepares a booking pull request.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst repo = path.join(root, 'repo'); fs.mkdirSync(repo);\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL'; // Git spelling of os.devNull.\nconst at = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', ...args], { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst g = (...args) => at(repo, ...args);\nconst write = (name, text) => fs.writeFileSync(path.join(repo, name), text);\ntry {\n  g('init', '-b', 'main');\n  g('commit', '--allow-empty', '-m', 'Open clinic'); g('switch', '-c', 'appointment-form');\n  write('booking.txt', 'Patient name'); g('add', 'booking.txt'); g('commit', '-m', 'Add patient field');\n  write('booking.txt', 'Patient name and time'); g('commit', '-am', 'Add time field');\n  console.log(g('log', '--reverse', '--format=%s', 'main..appointment-form'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print for the clinic branch? Give the commit subjects in the printed order.",
        "accepted": [
          "Add patient field\nAdd time field"
        ]
      },
      "partB": {
        "ask": "What is the purpose of a pull request on GitHub?",
        "options": [
          "To download repository files into a new local folder.",
          "To move staged local edits into a remote stash entry.",
          "To rename a repository branch during a release cycle.",
          "To propose branch changes for discussion and review."
        ],
        "correct": 3
      }
    },
    {
      "id": "git-branch-strategies-l1-s2-q08",
      "topicId": "git-branch-strategies",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A bicycle workshop checks task branch names.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst repo = path.join(root, 'repo'); fs.mkdirSync(repo);\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL'; // Git spelling of os.devNull.\nconst at = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', ...args], { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst g = (...args) => at(repo, ...args);\nconst write = (name, text) => fs.writeFileSync(path.join(repo, name), text);\ntry {\n  g('init', '-b', 'main');\n  g('commit', '--allow-empty', '-m', 'Open cycle workshop');\n  const isFeature = name => /^feature\\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name);\n  g('switch', '-c', 'feature/brake-check'); console.log(isFeature(g('branch', '--show-current')));\n  g('switch', '-c', 'repair-wheel'); console.log(isFeature(g('branch', '--show-current')));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "The workshop uses the naming policy implemented by `isFeature`. What does this print? Give both Boolean values on separate lines.",
        "accepted": [
          "true\nfalse"
        ]
      },
      "partB": {
        "ask": "Why might a team choose short-lived task branches?",
        "options": [
          "They keep task changes separate until integration is ready.",
          "They remove the need to review changes before merging.",
          "They store dependency packages outside repository history.",
          "They make commit messages describe deployment servers."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-undoing-l1-s2-q09",
      "topicId": "git-undoing",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A theater unstages a poster revision.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst repo = path.join(root, 'repo'); fs.mkdirSync(repo);\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL'; // Git spelling of os.devNull.\nconst at = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', ...args], { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst g = (...args) => at(repo, ...args);\nconst write = (name, text) => fs.writeFileSync(path.join(repo, name), text);\ntry {\n  g('init', '-b', 'main');\n  write('poster.txt', 'Matinee'); g('add', 'poster.txt'); g('commit', '-m', 'Announce play');\n  write('poster.txt', 'Evening show'); g('add', 'poster.txt');\n  g('restore', '--staged', 'poster.txt');\n  console.log(g('status', '--short'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print for `poster.txt`? Give the status line with its two status columns.",
        "accepted": [
          " M poster.txt"
        ]
      },
      "partB": {
        "ask": "What does plain `git restore poster.txt` restore by default?",
        "options": [
          "The latest remote version into the local branch.",
          "The working file contents from its staging index.",
          "The previous branch name into the current checkout.",
          "The latest commit message into the staging area."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-history-l1-s2-q10",
      "topicId": "git-history",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; An aquarium inspects feeding notes.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst repo = path.join(root, 'repo'); fs.mkdirSync(repo);\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL'; // Git spelling of os.devNull.\nconst at = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', ...args], { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst g = (...args) => at(repo, ...args);\nconst write = (name, text) => fs.writeFileSync(path.join(repo, name), text);\ntry {\n  g('init', '-b', 'main');\n  write('feeding.txt', 'Morning feed'); g('add', 'feeding.txt'); g('commit', '-m', 'Start feeding notes');\n  write('tanks.txt', 'Reef tank'); g('add', 'tanks.txt'); g('commit', '-m', 'List tanks');\n  write('feeding.txt', 'Morning and evening feed'); g('commit', '-am', 'Add evening feed');\n  console.log(g('log', '--format=%s', '--', 'feeding.txt'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print for the aquarium history? Give the subjects in the printed order.",
        "accepted": [
          "Add evening feed\nStart feeding notes"
        ]
      },
      "partB": {
        "ask": "What does `git log --format=%s` choose to display?",
        "options": [
          "The filenames recorded by a commit instead of its metadata.",
          "The branch labels attached to a commit instead of its patch.",
          "The staged status of a file instead of its working content.",
          "The subject line of a commit instead of the usual details."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the three commits lead to this history output for `feeding.txt`.",
        "keyPoints": [
          "The first commit adds `feeding.txt`.",
          "The middle commit changes `tanks.txt` instead.",
          "The last commit changes `feeding.txt` again.",
          "`git log` filters by the path and lists newer commits first."
        ],
        "modelAnswer": "The first commit creates `feeding.txt`. The next commit adds `tanks.txt` without changing the feeding notes. The final commit updates `feeding.txt` with an evening feed. The path filter selects the two feeding commits, and the default log order puts the newer subject first."
      }
    },
    {
      "id": "git-ignore-secrets-l1-s2-q11",
      "topicId": "git-ignore-secrets",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A weather station excludes local credentials.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst repo = path.join(root, 'repo'); fs.mkdirSync(repo);\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL'; // Git spelling of os.devNull.\nconst at = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', ...args], { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst g = (...args) => at(repo, ...args);\nconst write = (name, text) => fs.writeFileSync(path.join(repo, name), text);\ntry {\n  g('init', '-b', 'main');\n  write('.gitignore', 'sensor.env\\n'); g('add', '.gitignore'); g('commit', '-m', 'Ignore sensor credentials');\n  write('sensor.env', 'TOKEN=demo'); write('forecast.txt', 'Cloudy');\n  console.log(g('status', '--short'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print after the weather station writes its two files? Give the visible status line.",
        "accepted": [
          "?? forecast.txt"
        ]
      },
      "partB": {
        "ask": "What should a developer do after accidentally publishing a secret?",
        "options": [
          "Add the file to the ignore list to invalidate its secret.",
          "Rename the secret file to prevent access to older copies.",
          "Revoke or rotate the secret and review its exposure next.",
          "Delete the latest commit to invalidate the leaked secret."
        ],
        "correct": 2
      }
    },
    {
      "id": "git-stash-cherry-pick-l1-s2-q12",
      "topicId": "git-stash-cherry-pick",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A game studio shelves two experiments.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst repo = path.join(root, 'repo'); fs.mkdirSync(repo);\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL'; // Git spelling of os.devNull.\nconst at = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', ...args], { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst g = (...args) => at(repo, ...args);\nconst write = (name, text) => fs.writeFileSync(path.join(repo, name), text);\ntry {\n  g('init', '-b', 'main');\n  write('puzzle.txt', 'Level one'); g('add', 'puzzle.txt'); g('commit', '-m', 'Start puzzle');\n  write('puzzle.txt', 'Level one with hints'); g('stash', 'push', '-m', 'Try hints');\n  write('puzzle.txt', 'Level one with timer'); g('stash', 'push', '-m', 'Try timer');\n  const entries = g('stash', 'list', '--format=%s');\n  console.log(entries ? entries.split('\\n').length : 0);\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "How many stash entries does the game studio snippet print? Give one integer.",
        "accepted": [
          "2"
        ]
      },
      "partB": {
        "ask": "What is `git cherry-pick` commonly used for?",
        "options": [
          "Applying an existing commit to the current branch.",
          "Saving unfinished working changes in a stash entry.",
          "Downloading remote commits into tracking branches.",
          "Labeling an existing commit with a release name."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-tags-reflog-l1-s2-q13",
      "topicId": "git-tags-reflog",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A pottery shop labels a catalog release.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst repo = path.join(root, 'repo'); fs.mkdirSync(repo);\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL'; // Git spelling of os.devNull.\nconst at = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', ...args], { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst g = (...args) => at(repo, ...args);\nconst write = (name, text) => fs.writeFileSync(path.join(repo, name), text);\ntry {\n  g('init', '-b', 'main');\n  g('commit', '--allow-empty', '-m', 'Prepare pottery catalog');\n  g('tag', '-a', 'clay-v1', '-m', 'First kiln catalog');\n  console.log(g('tag', '-n1', '--list', 'clay-v1').replace(/^\\S+\\s+/, ''));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What annotation text does the pottery shop print after removing the tag-name column? Give one line.",
        "accepted": [
          "First kiln catalog"
        ]
      },
      "partB": {
        "ask": "What does the Git reflog help a developer inspect?",
        "options": [
          "Recent local movements of branch tips and `HEAD`.",
          "Pending review comments attached to pull requests.",
          "Remote access settings for repository collaborators.",
          "Ignored local files waiting to enter the staging area."
        ],
        "correct": 0
      }
    },
    {
      "id": "gha-basics-l1-s2-q14",
      "topicId": "gha-basics",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; An observatory selects its chart job.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Observatory checks\non: push\njobs:\n  calibrate:\n    runs-on: windows-latest\n    steps: [{run: echo calibrate}]\n  star_chart:\n    runs-on: ubuntu-latest\n    steps: [{run: echo chart}]\n`);\nconst runnerFor = id => workflow.jobs[id]['runs-on'];\nconst selected = Object.keys(workflow.jobs).find(id => id.endsWith('chart'));\nconsole.log(runnerFor(selected));",
      "partA": {
        "ask": "Which runner label does the observatory helper print? Give the exact label.",
        "accepted": [
          "ubuntu-latest"
        ]
      },
      "partB": {
        "ask": "What is a job in a GitHub Actions workflow?",
        "options": [
          "A named repository branch that stores a release snapshot.",
          "A saved environment variable shared across repositories.",
          "A collection of steps that execute on the same runner.",
          "A review thread attached to a proposed code change."
        ],
        "correct": 2
      }
    },
    {
      "id": "gha-workflow-file-l1-s2-q15",
      "topicId": "gha-workflow-file",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A bookstore sets a job environment.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Bookstore labels\non: push\nenv: {BOOK_ZONE: public}\njobs:\n  label_books:\n    runs-on: ubuntu-latest\n    env: {BOOK_ZONE: archive}\n    steps: [{run: echo labels}]\n`);\nfunction environmentFor(job) {\n  return { ...workflow.env, ...job.env };\n}\nconsole.log(environmentFor(workflow.jobs.label_books).BOOK_ZONE);",
      "partA": {
        "ask": "For the bookstore job, what does `environmentFor` print for `BOOK_ZONE`? Give one word.",
        "accepted": [
          "archive"
        ]
      },
      "partB": {
        "ask": "Where does GitHub look for workflow YAML files in a repository?",
        "options": [
          "In the `.git/hooks/` directory within the working repository.",
          "In the `.github/workflows/` directory within the working repository.",
          "In the `.github/actions/` directory within the working repository.",
          "In the `.git/workflows/` directory within the working repository."
        ],
        "correct": 1
      }
    },
    {
      "id": "gha-triggers-l1-s2-q16",
      "topicId": "gha-triggers",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A garden service filters pushes.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Garden checks\non:\n  push:\n    branches: [main]\njobs:\n  check_seeds:\n    runs-on: ubuntu-latest\n    steps: [{run: echo seeds}]\n`);\n// This helper handles branch pushes with literal branch names, not glob patterns.\nconst matches = branch => workflow.on.push.branches.includes(branch);\nconsole.log(matches('feature/greenhouse'));",
      "partA": {
        "ask": "A branch push targets `feature/greenhouse`. What Boolean does the garden helper print?",
        "accepted": [
          "false"
        ]
      },
      "partB": {
        "ask": "For a `pull_request` trigger, what does a `branches` filter describe?",
        "options": [
          "The source branches containing the proposed changes.",
          "The local branches checked out by workflow runners.",
          "The release branches created by dependency actions.",
          "The target branch names receiving proposed changes."
        ],
        "correct": 3
      }
    },
    {
      "id": "gha-jobs-matrix-l1-s2-q17",
      "topicId": "gha-jobs-matrix",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A courier service orders its checks.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Courier pipeline\non: push\njobs:\n  route_publish:\n    needs: route_test\n    runs-on: ubuntu-latest\n    steps: [{run: echo publish}]\n  route_test:\n    needs: route_pack\n    runs-on: ubuntu-latest\n    steps: [{run: echo test}]\n  route_pack:\n    runs-on: ubuntu-latest\n    steps: [{run: echo pack}]\n`);\n// Follow this single chain; assume its jobs succeed.\nfunction order(id) {\n  const dependency = workflow.jobs[id].needs;\n  return [...(dependency ? order(dependency) : []), id];\n}\nconsole.log(order('route_publish').join(' -> '));",
      "partA": {
        "ask": "Assuming successful jobs, what chain does the courier helper print? Separate job IDs with ` -> `.",
        "accepted": [
          "route_pack -> route_test -> route_publish"
        ]
      },
      "partB": {
        "ask": "What does a strategy matrix provide for a job?",
        "options": [
          "A sequence of steps for publishing a single release artifact.",
          "Variations of a job using combinations of its configured values.",
          "A collection of credentials for accessing the private repositories.",
          "A list of branches that can bypass a repository review rule."
        ],
        "correct": 1
      }
    },
    {
      "id": "gha-using-actions-l1-s2-q18",
      "topicId": "gha-using-actions",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A cinema checks the order of a source build.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Cinema bundle\non: push\njobs:\n  bundle_screen:\n    runs-on: ubuntu-latest\n    steps:\n      - {name: Compile seats, run: npm run build}\n      - {name: Get cinema source, uses: actions/checkout@v6}\n`);\nfunction firstSourceStep(job) {\n  return job.steps.find(step => step.uses?.startsWith('actions/checkout@'));\n}\nconsole.log(firstSourceStep(workflow.jobs.bundle_screen).name);",
      "partA": {
        "ask": "On a fresh hosted runner, which step must move before `Compile seats` to provide repository code? Give the step name printed by the helper.",
        "accepted": [
          "Get cinema source"
        ]
      },
      "partB": {
        "ask": "What does the `uses` key identify in a job step?",
        "options": [
          "An action reference that supplies some reusable step behavior.",
          "A custom shell command whose output becomes an environment value.",
          "A runner label that selects the machine for the current job.",
          "A branch filter that determines the workflow trigger event."
        ],
        "correct": 0
      }
    },
    {
      "id": "gha-secrets-permissions-l1-s2-q19",
      "topicId": "gha-secrets-permissions",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A charity inspects its token defaults.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Charity audit\non: push\n# Workflow token defaults apply to jobs without a permissions override.\npermissions:\n  contents: read\n  issues: write\njobs:\n  audit_donations:\n    runs-on: ubuntu-latest\n    steps: [{run: echo audit}]\n`);\n// Report configured scopes; no fork or repository-policy adjustments are modeled.\nconst permissionsFor = job => job.permissions ?? workflow.permissions;\nconsole.log(Object.keys(permissionsFor(workflow.jobs.audit_donations)).sort().join(','));",
      "partA": {
        "ask": "Which configured permission keys does the charity helper print? Give the sorted, comma-separated keys with no spaces.",
        "accepted": [
          "contents,issues"
        ]
      },
      "partB": {
        "ask": "What should an author expect for repository secrets on a `pull_request` event from a fork?",
        "options": [
          "They can be read through an `env` map added by the contributor.",
          "The trigger grants a fork the secret access of its target branch.",
          "They are withheld from the fork workflow under the usual settings.",
          "A checkout step unlocks secrets stored in the target repository."
        ],
        "correct": 2
      }
    },
    {
      "id": "gha-artifacts-deploy-l1-s2-q20",
      "topicId": "gha-artifacts-deploy",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A furniture store gates its deployment.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Furniture release\non: push\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps: [{run: echo furniture bundle}]\n  deploy_showroom:\n    needs: build\n    runs-on: ubuntu-latest\n    steps: [{run: echo deploy}]\n`);\n// Model default dependency gating for these jobs, with no custom job condition.\nfunction ready(job, results) {\n  const needs = job.needs ? [].concat(job.needs) : [];\n  return needs.every(id => results[id] === 'success');\n}\nconsole.log(ready(workflow.jobs.deploy_showroom, { build: 'in_progress' }));\nconsole.log(ready(workflow.jobs.deploy_showroom, { build: 'success' }));",
      "partA": {
        "ask": "What does `ready` print for the furniture deployment before and after `build` succeeds? Give both Booleans on separate lines.",
        "accepted": [
          "false\ntrue"
        ]
      },
      "partB": {
        "ask": "What is a workflow artifact commonly used for?",
        "options": [
          "Keeping private access tokens in a repository configuration file.",
          "Selecting a runner image for a job that publishes a site.",
          "Defining branch filters for a workflow deployment event.",
          "Storing build outputs for download or use by another job."
        ],
        "correct": 3
      }
    },
    {
      "id": "gha-debugging-l1-s2-q21",
      "topicId": "gha-debugging",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; A music school inspects initial concurrency.\nconst { parse } = require('yaml');\nconst workflow = parse(`\nname: Music school checks\non: push\njobs:\n  score_lint:\n    runs-on: ubuntu-latest\n    steps: [{run: echo lint}]\n  rhythm_test:\n    runs-on: ubuntu-latest\n    steps: [{run: echo rhythm}]\n  recital_report:\n    needs: [score_lint, rhythm_test]\n    runs-on: ubuntu-latest\n    steps: [{run: echo report}]\n`);\n// Count jobs eligible to start without waiting, assuming runners are available.\nconst roots = jobs => Object.values(jobs).filter(job => !job.needs || job.needs.length === 0);\nconsole.log(roots(workflow.jobs).length);",
      "partA": {
        "ask": "How many root jobs can start without waiting in the music school workflow? Give the integer printed by `roots`.",
        "accepted": [
          "2"
        ]
      },
      "partB": {
        "ask": "Where would you first inspect why a particular workflow step failed?",
        "options": [
          "In the failed run details and the expanded step log.",
          "In the repository branch list and its branch name search.",
          "In the repository tag list and its release name search.",
          "In the pull request file list and its filename filter."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-basics-l1-s3-q01",
      "topicId": "git-basics",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS (.cjs)\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z' };\n// Git for Windows needs NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\ngit('init', '-b', 'main');\nput('pastry.txt', 'bun\\n'); git('add', '.'); git('commit', '-m', 'Open bakery');\nput('pastry.txt', 'tart\\n');\nconst added = args => git('diff', ...args).split('\\n').filter(line => line.startsWith('+') && !line.startsWith('+++')).length;\nconsole.log(added([]));\nconsole.log(added(['--staged']));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line break between output lines.",
        "accepted": [
          "1\n0"
        ]
      },
      "partB": {
        "ask": "What is the staging area used for?",
        "options": [
          "It stores downloaded branches before merging local history.",
          "It keeps recovery copies of files removed from remote history.",
          "It selects changes to include in the next local commit.",
          "It holds shared configuration values for local repositories."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the edit to `pastry.txt` affects `git diff` and `git diff --staged`.",
        "keyPoints": [
          "The first version of `pastry.txt` is committed.",
          "The later edit remains in the working tree.",
          "`git diff` finds one added content line.",
          "`git diff --staged` finds no staged changes."
        ],
        "modelAnswer": "The program commits the first version of `pastry.txt`. It then changes the file without staging the edit. `git diff` compares the working tree with the staging area, so the helper counts one added content line. `git diff --staged` compares the staging area with `HEAD`, so its count is zero."
      }
    },
    {
      "id": "git-first-commit-l1-s3-q02",
      "topicId": "git-first-commit",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS (.cjs)\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z' };\n// Git for Windows needs NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\ngit('init', '-b', 'main');\nput('tickets.txt', 'morning\\n'); put('queue.txt', 'short\\n');\ngit('add', '-A'); git('commit', '-m', 'Open ticket desk');\nput('tickets.txt', 'evening\\n'); fs.unlinkSync(path.join(root, 'queue.txt')); put('seats.txt', '12\\n');\ngit('add', '-A');\nconsole.log(git('status', '--short'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line break between output lines.",
        "accepted": [
          "D  queue.txt\nA  seats.txt\nM  tickets.txt"
        ]
      },
      "partB": {
        "ask": "What does a Git commit represent?",
        "options": [
          "A snapshot of staged content recorded in the repository history.",
          "A command that transfers local file edits to a hosting service.",
          "A list of ignored files that stays separate from project history.",
          "A folder of downloaded dependencies used to rebuild the application."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-branches-l1-s3-q03",
      "topicId": "git-branches",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS (.cjs)\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z' };\n// Git for Windows needs NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\ngit('init', '-b', 'main');\nput('catalog.txt', 'books\\n'); git('add', '.'); git('commit', '-m', 'Open library');\ngit('branch', 'shelf-z'); git('branch', 'shelf-a'); git('switch', 'shelf-z');\nconsole.log(git('branch', '--list', '--sort=refname', '--no-color'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line break between output lines.",
        "accepted": [
          "  main\n  shelf-a\n* shelf-z"
        ]
      },
      "partB": {
        "ask": "What is a local branch in Git?",
        "options": [
          "A saved archive of a remote server.",
          "A separate copy of Git configuration.",
          "A named bundle of untracked files.",
          "A movable reference to a commit."
        ],
        "correct": 3
      }
    },
    {
      "id": "git-merging-l1-s3-q04",
      "topicId": "git-merging",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS (.cjs)\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z' };\n// Git for Windows needs NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\ngit('init', '-b', 'main');\nput('menu.txt', 'soup\\n'); git('add', '.'); git('commit', '-m', 'Open cafe');\ngit('switch', '-c', 'cafe-special'); put('menu.txt', 'salad\\n'); git('commit', '-am', 'Offer salad');\ngit('switch', 'main'); put('menu.txt', 'stew\\n'); git('commit', '-am', 'Offer stew');\ntry { git('merge', 'cafe-special'); } catch (error) { if (error.status !== 1) throw error; }\nconsole.log(git('status', '--short'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line break between output lines.",
        "accepted": [
          "UU menu.txt"
        ]
      },
      "partB": {
        "ask": "What does a merge commit normally record?",
        "options": [
          "A replacement snapshot that removes the earlier branches from storage.",
          "A commit with multiple parents that joins separate branches of history.",
          "A temporary index entry that postpones committing the combined work.",
          "A remote tracking reference that points to the newest downloaded branch."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-rebase-vs-merge-l1-s3-q05",
      "topicId": "git-rebase-vs-merge",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS (.cjs)\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z' };\n// Git for Windows needs NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\ngit('init', '-b', 'main');\nput('exhibit.txt', 'entry\\n'); git('add', '.'); git('commit', '-m', 'Open museum');\ngit('switch', '-c', 'gallery-light'); put('lamp.txt', 'warm\\n'); git('add', '.'); git('commit', '-m', 'Add lamp');\nconst before = git('rev-parse', 'HEAD');\ngit('switch', 'main'); put('map.txt', 'east\\n'); git('add', '.'); git('commit', '-m', 'Add map');\ngit('switch', 'gallery-light'); git('rebase', 'main');\nconsole.log(before !== git('rev-parse', 'HEAD'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print? Answer `true` or `false` in lowercase.",
        "accepted": [
          "true"
        ]
      },
      "partB": {
        "ask": "How does a typical merge differ from a rebase?",
        "options": [
          "A merge replays branch commits with new parents to build linear history.",
          "A merge joins histories while retaining the existing branch commits.",
          "A merge transfers branch commits to a remote tracking reference.",
          "A merge stages branch edits without recording their shared ancestry."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-remotes-l1-s3-q06",
      "topicId": "git-remotes",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS (.cjs)\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z' };\n// Git for Windows needs NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\ngit('init', '-b', 'main');\nconst remote = path.join(root, 'orchard.git'), peer = path.join(root, 'grower');\ngit('init', '--bare', remote);\nput('harvest.txt', 'apples\\n'); git('add', '.'); git('commit', '-m', 'Start orchard');\ngit('remote', 'add', 'orchard', remote); git('push', '-u', 'orchard', 'main');\ngit('clone', '--branch', 'main', remote, peer);\nexecFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', 'commit', '--allow-empty', '-m', 'Pick pears'], { cwd: peer, env, stdio: 'pipe' });\nexecFileSync('git', ['push', 'origin', 'main'], { cwd: peer, env, stdio: 'pipe' });\ngit('pull', '--ff-only', 'orchard', 'main');\nconsole.log(git('log', '-2', '--format=%s'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line break between output lines.",
        "accepted": [
          "Pick pears\nStart orchard"
        ]
      },
      "partB": {
        "ask": "What does `git fetch` do on its own?",
        "options": [
          "It combines downloaded history with edits on the checked out branch.",
          "It publishes local commits and updates branches on the remote server.",
          "It copies staged changes into a new commit on the current branch.",
          "It downloads remote history and updates remote tracking references."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `git pull` makes `Pick pears` appear in the orchard repository log.",
        "keyPoints": [
          "The local bare repository is the remote.",
          "The second clone pushes the new commit.",
          "`git pull --ff-only` fetches and advances `main`.",
          "`git log` lists the newest subject first."
        ],
        "modelAnswer": "The program creates a local bare remote and pushes the initial commit to it. A second clone creates and pushes the commit with subject `Pick pears`. The original repository runs `git pull --ff-only`, fetching the commit and advancing `main` without a merge commit. The log then prints `Pick pears` before `Start orchard`."
      }
    },
    {
      "id": "git-pull-requests-l1-s3-q07",
      "topicId": "git-pull-requests",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS (.cjs)\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z' };\n// Git for Windows needs NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\ngit('init', '-b', 'main');\nput('route.txt', 'north\\n'); git('add', '.'); git('commit', '-m', 'Open depot');\ngit('switch', '-c', 'bus-route');\nput('route.txt', 'south\\n'); git('commit', '-am', 'Change direction');\nput('stops.txt', 'park\\n'); git('add', '.'); git('commit', '-m', 'Add stop');\ngit('reset', '--soft', 'HEAD~2'); git('commit', '-m', 'Plan bus service');\nconsole.log(git('log', '--format=%s'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line break between output lines.",
        "accepted": [
          "Plan bus service\nOpen depot"
        ]
      },
      "partB": {
        "ask": "What is a pull request used for?",
        "options": [
          "It proposes branch changes for review before they enter another branch.",
          "It stores working tree edits temporarily while another branch is checked.",
          "It downloads remote commits and applies them to a local working tree.",
          "It names a particular commit so release tools can find that revision."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-branch-strategies-l1-s3-q08",
      "topicId": "git-branch-strategies",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS (.cjs)\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z' };\n// Git for Windows needs NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\ngit('init', '-b', 'main');\nput('bouquet.txt', 'rose\\n'); git('add', '.'); git('commit', '-m', 'Open florist');\ngit('switch', '-c', 'flower-label'); put('label.txt', 'spring\\n'); git('add', '.'); git('commit', '-m', 'Label flowers');\ngit('switch', 'main'); git('merge', '--ff-only', 'flower-label'); git('branch', '-d', 'flower-label');\nconsole.log(git('branch', '--list', '--sort=refname', '--no-color'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line break between output lines.",
        "accepted": [
          "* main"
        ]
      },
      "partB": {
        "ask": "Why use a short lived feature branch?",
        "options": [
          "It provides a release marker for a finished version of the product.",
          "It keeps credentials outside the files tracked in the repository.",
          "It isolates related work until that work is ready for integration.",
          "It maintains a backup server for restoring missing local branches."
        ],
        "correct": 2
      }
    },
    {
      "id": "git-undoing-l1-s3-q09",
      "topicId": "git-undoing",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS (.cjs)\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z' };\n// Git for Windows needs NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\ngit('init', '-b', 'main');\nput('score.txt', '0\\n'); git('add', '.'); git('commit', '-m', 'Open arcade');\nput('score.txt', '10\\n'); git('commit', '-am', 'Raise score');\ngit('reset', '--soft', 'HEAD~1');\nconsole.log(git('status', '--short'));\nconsole.log(git('log', '--format=%s'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line break between output lines.",
        "accepted": [
          "M  score.txt\nOpen arcade"
        ]
      },
      "partB": {
        "ask": "Why is `git revert` useful for shared history?",
        "options": [
          "It moves the shared branch pointer back without adding a commit.",
          "It records a new commit that reverses an earlier change.",
          "It removes untracked working files before restoring staged content.",
          "It rewrites earlier commit parents to keep the history in one line."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-history-l1-s3-q10",
      "topicId": "git-history",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS (.cjs)\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z' };\n// Git for Windows needs NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\ngit('init', '-b', 'main');\nput('pond.txt', 'clear\\n'); put('trail.txt', 'open\\n'); git('add', '.'); git('commit', '-m', 'Open nature park');\nput('pond.txt', 'deep\\n'); put('birds.txt', 'finch\\n'); git('add', '.'); git('commit', '-m', 'Survey wildlife');\nconsole.log(git('diff', '--name-only', 'HEAD~1', 'HEAD'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line break between output lines.",
        "accepted": [
          "birds.txt\npond.txt"
        ]
      },
      "partB": {
        "ask": "What does `git log --format=%s` display?",
        "options": [
          "The subject lines of commits selected from the repository history.",
          "The current staging status of the files tracked by the repository.",
          "The line by line edits between the working tree and staging area.",
          "The remote addresses configured for fetching and publishing commits."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why `git diff --name-only` prints these filenames for the park commits.",
        "keyPoints": [
          "The first commit contains `pond.txt` and `trail.txt`.",
          "The next commit adds `birds.txt` and edits `pond.txt`.",
          "`HEAD~1` and `HEAD` select the two snapshots.",
          "`--name-only` omits file contents and unchanged `trail.txt`."
        ],
        "modelAnswer": "The first park commit records `pond.txt` and `trail.txt`. The next commit changes `pond.txt` and adds `birds.txt`. The comparison uses `HEAD~1` as the older snapshot and `HEAD` as the newer snapshot. With `--name-only`, Git prints the changed filenames and leaves out the unchanged `trail.txt`."
      }
    },
    {
      "id": "git-ignore-secrets-l1-s3-q11",
      "topicId": "git-ignore-secrets",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS (.cjs)\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z' };\n// Git for Windows needs NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\ngit('init', '-b', 'main');\nput('locker.env', 'COLOR=blue\\n'); git('add', '.'); git('commit', '-m', 'Open gym');\nput('.gitignore', 'locker.env\\n'); git('add', '.gitignore'); git('commit', '-m', 'Add ignore rule');\nput('locker.env', 'COLOR=green\\n');\nconsole.log(git('status', '--short'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line break between output lines.",
        "accepted": [
          " M locker.env"
        ]
      },
      "partB": {
        "ask": "What should you do after a real secret is committed and shared?",
        "options": [
          "Move the secret into another tracked file and rename its variable.",
          "Add an ignore rule and continue using the shared credential value.",
          "Revoke or rotate the secret and address the exposed repository data.",
          "Create a private branch and keep the shared credential value there."
        ],
        "correct": 2
      }
    },
    {
      "id": "git-stash-cherry-pick-l1-s3-q12",
      "topicId": "git-stash-cherry-pick",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS (.cjs)\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z' };\n// Git for Windows needs NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\ngit('init', '-b', 'main');\nput('clay.txt', 'wet\\n'); git('add', '.'); git('commit', '-m', 'Open pottery');\nput('glaze.txt', 'amber\\n'); git('stash', 'push', '-u');\nconsole.log(fs.existsSync(path.join(root, 'glaze.txt')));\ngit('stash', 'pop');\nconsole.log(git('status', '--short'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line break between output lines.",
        "accepted": [
          "false\n?? glaze.txt"
        ]
      },
      "partB": {
        "ask": "What does `git cherry-pick` normally do?",
        "options": [
          "It parks unfinished file edits so another task can use the working tree.",
          "It joins two branch histories by recording a commit with two parents.",
          "It downloads a selected remote branch into a local tracking reference.",
          "It applies a selected commit as a new commit on the currently active branch."
        ],
        "correct": 3
      }
    },
    {
      "id": "git-tags-reflog-l1-s3-q13",
      "topicId": "git-tags-reflog",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS (.cjs)\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'git-lesson-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z' };\n// Git for Windows needs NUL rather than Node's device namespace spelling.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\ntry {\ngit('init', '-b', 'main');\nput('show.txt', 'matinee\\n'); git('add', '.'); git('commit', '-m', 'Open theater');\ngit('tag', 'opening-night');\nput('show.txt', 'encore\\n'); git('commit', '-am', 'Add encore');\nconsole.log(git('log', '-1', '--format=%s', 'opening-night'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line break between output lines.",
        "accepted": [
          "Open theater"
        ]
      },
      "partB": {
        "ask": "What information does the local reflog record?",
        "options": [
          "Comments on hosted reviews.",
          "Rules for ignored file paths.",
          "Addresses of remote servers.",
          "Updates to local references."
        ],
        "correct": 3
      }
    },
    {
      "id": "gha-basics-l1-s3-q14",
      "topicId": "gha-basics",
      "set": 3,
      "environment": "node",
      "code": "// ES module (.mjs)\nimport { parse } from \"yaml\";\nconst workflow = parse(`name: Aquarium checks\non: push\njobs:\n  tank_check:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo clean\n      - run: |\n          echo water\n          echo filter\n      - run: echo ready\n`);\nconst countSteps = job => job.steps.length;\nconsole.log(countSteps(workflow.jobs.tank_check));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line break between output lines.",
        "accepted": [
          "3"
        ]
      },
      "partB": {
        "ask": "What is a GitHub Actions runner?",
        "options": [
          "A branch that stores the published files produced by a workflow.",
          "A machine that executes the work assigned to a workflow job.",
          "A token that grants a workflow access to repository resources.",
          "A label that selects the events used to start a workflow run."
        ],
        "correct": 1
      }
    },
    {
      "id": "gha-workflow-file-l1-s3-q15",
      "topicId": "gha-workflow-file",
      "set": 3,
      "environment": "node",
      "code": "// ES module (.mjs)\nimport { parse } from \"yaml\";\nconst workflow = parse(`name: Cinema checks\non: push\njobs:\n  screen_check:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo curtains\n      - name: Test projector\n        run: echo focus\n      - run: echo audience\n`);\nconst secondCommand = job => job.steps[1].run;\nconsole.log(secondCommand(workflow.jobs.screen_check));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line break between output lines.",
        "accepted": [
          "echo focus"
        ]
      },
      "partB": {
        "ask": "Where does GitHub discover repository workflow definitions?",
        "options": [
          "In the repository folder `.github/workflows` with YAML workflow files.",
          "In a root folder named `.github/actions` with shell script files.",
          "In a root folder named `.git/hooks` with executable hook files.",
          "In a root folder named `.git/workflows` with JSON config files."
        ],
        "correct": 0
      }
    },
    {
      "id": "gha-triggers-l1-s3-q16",
      "topicId": "gha-triggers",
      "set": 3,
      "environment": "node",
      "code": "// ES module (.mjs)\nimport { parse } from \"yaml\";\nconst workflow = parse(`name: Clinic review\non:\n  pull_request:\n    branches: [main]\n    paths: ['clinic/**']\njobs:\n  appointment_check:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo appointments\n`);\n// This helper supports the literal branch and trailing /** pattern used here.\nfunction matches(filter, target, files) {\n  return filter.branches.includes(target) && files.some(file =>\n    filter.paths.some(pattern => file.startsWith(pattern.slice(0, -2))));\n}\nconsole.log(matches(workflow.on.pull_request, 'main', ['notes/visit.md']));",
      "partA": {
        "ask": "What does this print for the pull request targeting `main`? Answer `true` or `false` in lowercase.",
        "accepted": [
          "false"
        ]
      },
      "partB": {
        "ask": "What is `workflow_dispatch` used for?",
        "options": [
          "Starting a workflow when a repository receives a pushed commit.",
          "Starting a workflow when a configured calendar interval is reached.",
          "Starting a workflow through a manual request from a user or client.",
          "Starting a workflow when a pull request receives a review comment."
        ],
        "correct": 2
      }
    },
    {
      "id": "gha-jobs-matrix-l1-s3-q17",
      "topicId": "gha-jobs-matrix",
      "set": 3,
      "environment": "node",
      "code": "// ES module (.mjs)\nimport { parse } from \"yaml\";\nconst workflow = parse(`name: Observatory checks\non: push\njobs:\n  telescope_test:\n    runs-on: ubuntu-latest\n    strategy:\n      matrix:\n        node: [22, 24, 26]\n        suite: [optics, tracking]\n    steps:\n      - run: echo testing\n`);\n// Plain Cartesian matrices: no include or exclude entries.\nconst jobCount = matrix => Object.values(matrix).reduce((total, values) => total * values.length, 1);\nconsole.log(jobCount(workflow.jobs.telescope_test.strategy.matrix));",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line break between output lines.",
        "accepted": [
          "6"
        ]
      },
      "partB": {
        "ask": "What does the job field `needs` express?",
        "options": [
          "The job dependencies required before a dependent job can start.",
          "The runner labels required to locate a machine for a job.",
          "The package versions required before commands can run in a job.",
          "The secret names required to authenticate commands inside a job."
        ],
        "correct": 0
      }
    },
    {
      "id": "gha-using-actions-l1-s3-q18",
      "topicId": "gha-using-actions",
      "set": 3,
      "environment": "node",
      "code": "// ES module (.mjs)\nimport { parse } from \"yaml\";\nimport { createHash } from 'node:crypto';\nconst workflow = parse(`name: Bookshop cache\non: push\njobs:\n  stock_build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/cache@v4\n        with:\n          path: ~/.npm\n          key: \"stock-\\${{ hashFiles('stock-lock.json') }}\"\n`);\n// Model hashFiles for exactly one matching file: hash its SHA-256 digest again.\nconst digest = data => createHash('sha256').update(data).digest();\nconst keyFor = text => workflow.jobs.stock_build.steps[0].with.key.replace(/\\$\\{\\{.*?\\}\\}/, digest(digest(text)).toString('hex'));\nconsole.log(keyFor('{\"edition\":1}') !== keyFor('{\"edition\":2}'));",
      "partA": {
        "ask": "What does this print when the simulated lockfile content changes? Answer `true` or `false` in lowercase.",
        "accepted": [
          "true"
        ]
      },
      "partB": {
        "ask": "What does an action reference such as `actions/cache@v4` identify?",
        "options": [
          "A shell command and the directory where its output is stored.",
          "A workflow trigger and the event type accepted by that trigger.",
          "A runner image and the package version installed on that image.",
          "A reusable action source and the version reference to execute."
        ],
        "correct": 3
      }
    },
    {
      "id": "gha-secrets-permissions-l1-s3-q19",
      "topicId": "gha-secrets-permissions",
      "set": 3,
      "environment": "node",
      "code": "// ES module (.mjs)\nimport { parse } from \"yaml\";\nconst workflow = parse(`name: Newsroom review\non: pull_request\njobs:\n  headline_check:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo \"\\${{ github.event.pull_request.title }}\"\n`);\n// Detect this specific untrusted expression in inline shell scripts.\nconst unsafe = step => /\\$\\{\\{\\s*github\\.event\\.pull_request\\.title\\s*\\}\\}/.test(step.run ?? '');\nconsole.log(unsafe(workflow.jobs.headline_check.steps[0]) ? 'unsafe' : 'safe');",
      "partA": {
        "ask": "What does this print? Give the exact output, with one line break between output lines.",
        "accepted": [
          "unsafe"
        ]
      },
      "partB": {
        "ask": "How are repository secrets normally handled for pull requests from forks?",
        "options": [
          "They are copied into the fork when the contributor opens the request.",
          "They are included in logs so maintainers can debug failed checks.",
          "They are withheld from the fork pull request workflow by default.",
          "They are exposed as job outputs when a contributor changes YAML."
        ],
        "correct": 2
      }
    },
    {
      "id": "gha-artifacts-deploy-l1-s3-q20",
      "topicId": "gha-artifacts-deploy",
      "set": 3,
      "environment": "node",
      "code": "// ES module (.mjs)\nimport { parse } from \"yaml\";\nconst workflow = parse(`name: Fashion package\non: push\njobs:\n  runway_bundle:\n    runs-on: ubuntu-latest\n    steps:\n      - run: mkdir -p lookbook && echo ready > lookbook/index.txt\n      - uses: actions/upload-artifact@v4\n        with: { name: runway-build, path: lookbook }\n  runway_ship:\n    needs: runway_bundle\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/download-artifact@v4\n        with: { name: runway-preview }\n`);\n// Compare explicit artifact names within this workflow run.\nconst canRetrieve = (upload, download) => upload.with.name === download.with.name;\nconsole.log(canRetrieve(workflow.jobs.runway_bundle.steps[1], workflow.jobs.runway_ship.steps[0]));",
      "partA": {
        "ask": "What does this print? Answer `true` or `false` for whether the explicitly named download selects the uploaded artifact.",
        "accepted": [
          "false"
        ]
      },
      "partB": {
        "ask": "What is a workflow artifact used for?",
        "options": [
          "Reusing dependency downloads to reduce setup time in later jobs.",
          "Storing job output files for later download, inspection, or deployment.",
          "Keeping repository credentials available to authorized workflow steps.",
          "Choosing which events should start a particular automated workflow."
        ],
        "correct": 1
      }
    },
    {
      "id": "gha-debugging-l1-s3-q21",
      "topicId": "gha-debugging",
      "set": 3,
      "environment": "node",
      "code": "// ES module (.mjs)\nimport { parse } from \"yaml\";\nconst workflow = parse(`name: Marina cache audit\non: push\njobs:\n  dock_audit:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/cache@v4\n        with:\n          path: ~/.npm\n          key: marina-packages\n`);\n// Flag keys without expressions: content changes cannot change this key.\nconst staleKey = step => !step.with.key.includes('$' + '{{');\nconsole.log(staleKey(workflow.jobs.dock_audit.steps[0]) ? 'never refreshing' : 'variable key');",
      "partA": {
        "ask": "What warning does the helper print? Here, `never refreshing` means the constant `key` cannot select fresh content after dependency changes; cache deletion or eviction is outside this helper.",
        "accepted": [
          "never refreshing"
        ]
      },
      "partB": {
        "ask": "Where can you inspect a failed workflow step?",
        "options": [
          "In the workflow run logs by opening the failed job and its step.",
          "In the repository tag list beside the latest annotated release tag.",
          "In the branch protection settings beside the required review count.",
          "In the repository remote list beside the configured fetch address."
        ],
        "correct": 0
      }
    }
  ],
};
