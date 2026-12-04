// Git and GitHub Actions, level 2 (intermediate): 3 sets of 18 questions.
// Written with Codex, then checked: every file was run twice and printed exactly one of its accepted answers; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const GIT_GITHUB_ACTIONS_LEVEL_2: QuestionBank = {
  skillId: "git-github-actions",
  level: 2,
  questions: [
    {
      "id": "git-basics-l2-s1-q01",
      "topicId": "git-basics",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); Node.js 22 or later.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bakery-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows uses NUL for the null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'core.abbrev=7', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\nconst read = name => fs.readFileSync(path.join(dir, name), 'utf8').trimEnd();\nconst attempt = (...a) => { try { git(...a); return 0; } catch (e) { return e.status; } };\ntry {\n  git('init', '-b', 'main');\n  write('loaves.txt', 'rye\\n'); git('add', 'loaves.txt'); git('commit', '-m', 'Open bakery');\n  write('loaves.txt', 'rye\\nsourdough\\n'); git('add', 'loaves.txt'); git('commit', '-m', 'Expand bread list');\n  console.log(git('rev-list', '--count', 'HEAD'));\n  const entries = fs.readdirSync(dir);\n  console.log(entries.includes('.git') && fs.statSync(path.join(dir, '.git')).isDirectory());\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A bakery records two versions of `loaves.txt` and inspects its repository folder. What does this print? Give the two lines in order.",
        "accepted": [
          "2\ntrue"
        ]
      },
      "partB": {
        "ask": "What does `git add` prepare before a commit?",
        "options": [
          "It downloads remote changes into a separate local tracking branch.",
          "It saves unstaged edits in a temporary shelf for later recovery.",
          "It copies selected working file contents into the staging area.",
          "It records team review comments alongside the proposed branch changes."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the writes, commits and folder check produce the two lines. Include what `.git` stores.",
        "keyPoints": [
          "The initial commit records the first staged `loaves.txt` snapshot.",
          "The second commit records a different snapshot, making the reachable count two.",
          "`HEAD` names the current commit used by `git rev-list`.",
          "`.git` is a directory holding objects, references and repository metadata."
        ],
        "modelAnswer": "The first write and `git add` prepare a snapshot, which the first commit records. The second write changes `loaves.txt`, and the second commit records that new snapshot with the first commit as its parent. Counting commits reachable from `HEAD` therefore gives two. The folder listing includes `.git`, and the directory check succeeds because this fresh repository stores its objects, references and other metadata there."
      }
    },
    {
      "id": "git-branches-l2-s1-q02",
      "topicId": "git-branches",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); Node.js 22 or later.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ticket-desk-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows uses NUL for the null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'core.abbrev=7', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\nconst read = name => fs.readFileSync(path.join(dir, name), 'utf8').trimEnd();\nconst attempt = (...a) => { try { git(...a); return 0; } catch (e) { return e.status; } };\ntry {\n  git('init', '-b', 'main');\n  write('counter.txt', 'open\\n'); git('add', '.'); git('commit', '-m', 'Open ticket desk');\n  git('branch', 'ticket-copy'); git('switch', '-c', 'queue-trial');\n  write('counter.txt', 'two counters\\n'); git('add', '.'); git('commit', '-m', 'Try second queue');\n  git('switch', 'main');\n  console.log(attempt('branch', '-d', 'queue-trial'));\n  console.log(git('rev-parse', 'main') === git('rev-parse', 'ticket-copy'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A ticket desk tries to delete `queue-trial` after returning to `main`. What does this print? Give the exit code and Boolean on separate lines.",
        "accepted": [
          "1\ntrue"
        ]
      },
      "partB": {
        "ask": "What does `git switch -c` normally create when no start point is supplied?",
        "options": [
          "A new branch at the current commit, which becomes checked out.",
          "A new commit from staged edits, which becomes the branch tip.",
          "A remote tracking reference, which becomes the local upstream branch.",
          "A detached checkout at the current commit, ready for new edits."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-merging-l2-s1-q03",
      "topicId": "git-merging",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); Node.js 22 or later.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'library-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows uses NUL for the null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'core.abbrev=7', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\nconst read = name => fs.readFileSync(path.join(dir, name), 'utf8').trimEnd();\nconst attempt = (...a) => { try { git(...a); return 0; } catch (e) { return e.status; } };\ntry {\n  git('init', '-b', 'main');\n  write('loans.txt', 'limit=5\\n'); git('add', '.'); git('commit', '-m', 'Open library');\n  git('switch', '-c', 'weekend-loans'); write('loans.txt', 'limit=9\\n'); git('add', '.'); git('commit', '-m', 'Extend weekend loans');\n  git('switch', 'main'); write('loans.txt', 'limit=7\\n'); git('add', '.'); git('commit', '-m', 'Set weekday limit');\n  attempt('merge', 'weekend-loans');\n  console.log(read('loans.txt').split('\\n')[0]);\n  git('merge', '--abort'); console.log(read('loans.txt'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A library merges conflicting loan limits and then aborts. What does this print? Give the first conflict-marker line and the restored file text on separate lines.",
        "accepted": [
          "<<<<<<< HEAD\nlimit=7"
        ]
      },
      "partB": {
        "ask": "What distinguishes a fast-forward merge from a merge commit?",
        "options": [
          "It copies source file changes into a new commit with one parent.",
          "It moves the working branch to the common ancestor of the tips.",
          "It creates a new snapshot whose parents are the two branch tips.",
          "It advances a branch tip along existing history without a new commit."
        ],
        "correct": 3
      }
    },
    {
      "id": "git-rebase-vs-merge-l2-s1-q04",
      "topicId": "git-rebase-vs-merge",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); Node.js 22 or later.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cinema-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows uses NUL for the null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'core.abbrev=7', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\nconst read = name => fs.readFileSync(path.join(dir, name), 'utf8').trimEnd();\nconst attempt = (...a) => { try { git(...a); return 0; } catch (e) { return e.status; } };\ntry {\n  git('init', '-b', 'main');\n  write('screen.txt', 'small\\n'); git('add', '.'); git('commit', '-m', 'cinema: base');\n  git('switch', '-c', 'screen-upgrade'); write('screen.txt', 'wide\\n'); git('add', '.'); git('commit', '-m', 'cinema: wide');\n  git('switch', 'main'); write('screen.txt', 'tall\\n'); git('add', '.'); git('commit', '-m', 'cinema: tall');\n  git('switch', 'screen-upgrade'); attempt('rebase', 'main');\n  console.log(git('status', '--short'));\n  const graph = git('log', '--graph', '--format=%s', '--all', '--topo-order').split('\\n');\n  console.log(graph.filter(line => line.includes('cinema:')).length);\n  console.log(git('rev-list', '--count', '--merges', '--all'));\n  git('rebase', '--abort');\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A cinema stops during `git rebase`. What does this print? Give the short status, the number of subject-bearing graph lines and the number of merge commits, one per line.",
        "accepted": [
          "UU screen.txt\n3\n0"
        ]
      },
      "partB": {
        "ask": "Why might a team avoid rebasing a branch already used by colleagues?",
        "options": [
          "Rebasing stores working file snapshots outside the repository object database.",
          "Rebasing replaces commits, so colleagues may still reference the earlier history.",
          "Rebasing changes repository permissions, so colleagues may lose push access.",
          "Rebasing removes remote tracking settings from the branches colleagues use."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-remotes-l2-s1-q05",
      "topicId": "git-remotes",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); Node.js 22 or later.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'harbor-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows uses NUL for the null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'core.abbrev=7', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\nconst read = name => fs.readFileSync(path.join(dir, name), 'utf8').trimEnd();\nconst attempt = (...a) => { try { git(...a); return 0; } catch (e) { return e.status; } };\ntry {\n  git('init', '-b', 'main');\n  write('berths.txt', 'one\\n'); git('add', '.'); git('commit', '-m', 'Open harbor');\n  git('init', '--bare', '-b', 'main', 'harbor.git'); git('remote', 'add', 'dock', path.join(dir, 'harbor.git'));\n  git('push', '-u', 'dock', 'main'); git('clone', path.join(dir, 'harbor.git'), 'harbor-peer');\n  write('harbor-peer/berths.txt', 'two\\n'); git('-C', 'harbor-peer', 'add', 'berths.txt');\n  git('-C', 'harbor-peer', 'commit', '-m', 'Add peer berth'); git('-C', 'harbor-peer', 'push', 'origin', 'main');\n  write('tides.txt', 'high\\n'); git('add', 'tides.txt'); git('commit', '-m', 'Record local tide'); git('fetch', 'dock');\n  console.log(attempt('push', 'dock', 'main'));\n  console.log(git('status', '-sb').split('\\n')[0]);\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A harbor has one local commit and one fetched peer commit after their common starting point. What does this print? Give the push exit code and the first `git status -sb` line.",
        "accepted": [
          "1\n## main...dock/main [ahead 1, behind 1]"
        ]
      },
      "partB": {
        "ask": "What does the tracking reference `dock/main` represent locally?",
        "options": [
          "The default destination branch chosen for new pull requests on the server.",
          "The working files currently checked out by a collaborator on the server.",
          "The next commit prepared locally for publication to the server branch.",
          "The server branch as observed by the latest relevant remote update."
        ],
        "correct": 3
      }
    },
    {
      "id": "git-pull-requests-l2-s1-q06",
      "topicId": "git-pull-requests",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); Node.js 22 or later.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'museum-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows uses NUL for the null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'core.abbrev=7', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\nconst read = name => fs.readFileSync(path.join(dir, name), 'utf8').trimEnd();\nconst attempt = (...a) => { try { git(...a); return 0; } catch (e) { return e.status; } };\ntry {\n  git('init', '-b', 'main');\n  write('gallery.txt', 'north\\n'); git('add', '.'); git('commit', '-m', 'Open museum');\n  git('switch', '-c', 'exhibit-proposal'); write('labels.txt', 'bronze\\n'); git('add', '.'); git('commit', '-m', 'Add labels');\n  write('lighting.txt', 'warm\\n'); git('add', '.'); git('commit', '-m', 'Describe the new exhibit lighting plan');\n  git('switch', 'main'); write('hours.txt', 'nine to five\\n'); git('add', '.'); git('commit', '-m', 'Set museum hours');\n  console.log(git('diff', '--name-only', 'main...exhibit-proposal').split('\\n').join(','));\n  const subjects = git('log', '--format=%s', 'main..exhibit-proposal').split('\\n');\n  const passesReview = list => list.every(subject => subject.length <= 24);\n  console.log(passesReview(subjects));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A museum reviews `exhibit-proposal` after `main` also advances. What does this print? Give the comma-separated filenames and the message-check Boolean on separate lines.",
        "accepted": [
          "labels.txt,lighting.txt\nfalse"
        ]
      },
      "partB": {
        "ask": "What is a required status check on a protected pull request?",
        "options": [
          "A configured check whose successful result can be required before merging.",
          "A reviewer comment that records a suggestion without changing code.",
          "A branch naming check that selects the destination for a new review.",
          "A local staging check that records the files selected by the author."
        ],
        "correct": 0
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the museum selects the changed files and checks commit subjects. Explain why `hours.txt` does not appear.",
        "keyPoints": [
          "`main...exhibit-proposal` compares the merge base with the proposal tip.",
          "`labels.txt` and `lighting.txt` changed on the proposal side.",
          "`hours.txt` belongs to the later change on `main`.",
          "`passesReview` fails because a proposal subject exceeds 24 characters."
        ],
        "modelAnswer": "The museum first branches from its starting commit and adds `labels.txt` and `lighting.txt` in separate commits. It then changes `hours.txt` on `main`, leaving the branches diverged. The three-dot diff compares the common ancestor with `exhibit-proposal`, so the change on `main` is absent from the filename list. The subject helper examines the proposal commits and returns false because the lighting subject is longer than 24 characters."
      }
    },
    {
      "id": "git-branch-strategies-l2-s1-q07",
      "topicId": "git-branch-strategies",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); Node.js 22 or later.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'clinic-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows uses NUL for the null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'core.abbrev=7', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\nconst read = name => fs.readFileSync(path.join(dir, name), 'utf8').trimEnd();\nconst attempt = (...a) => { try { git(...a); return 0; } catch (e) { return e.status; } };\ntry {\n  git('init', '-b', 'main');\n  write('dosage.txt', 'dose=1\\n'); git('add', '.'); git('commit', '-m', 'Release clinic guide'); git('tag', 'clinic-v1');\n  git('branch', 'retired-guide'); git('switch', '-c', 'clinic-next');\n  write('dosage.txt', 'dose=3\\n'); git('add', '.'); git('commit', '-m', 'Draft future dosage');\n  git('switch', '-c', 'clinic-hotfix', 'clinic-v1'); console.log(read('dosage.txt'));\n  write('dosage.txt', 'dose=2\\n'); git('add', '.'); git('commit', '-m', 'Correct released dosage');\n  git('switch', 'main'); git('merge', '--ff-only', 'clinic-hotfix');\n  git('branch', '-d', 'clinic-hotfix', 'retired-guide');\n  console.log(git('for-each-ref', '--format=%(refname:short)', 'refs/heads').split('\\n').length);\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A clinic fixes its tagged release while `clinic-next` contains future work. What does this print? Give the starting hotfix file text and the final local branch count on separate lines.",
        "accepted": [
          "dose=1\n2"
        ]
      },
      "partB": {
        "ask": "What is the main purpose of a release branch in a branching strategy?",
        "options": [
          "It collects unrelated experiments for later selection into feature branches.",
          "It stores downloaded remote references for later working branch updates.",
          "It stabilizes an upcoming version while other development work continues.",
          "It holds discarded working changes for later restoration by developers."
        ],
        "correct": 2
      }
    },
    {
      "id": "git-undoing-l2-s1-q08",
      "topicId": "git-undoing",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); Node.js 22 or later.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'arcade-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows uses NUL for the null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'core.abbrev=7', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\nconst read = name => fs.readFileSync(path.join(dir, name), 'utf8').trimEnd();\nconst attempt = (...a) => { try { git(...a); return 0; } catch (e) { return e.status; } };\ntry {\n  git('init', '-b', 'main');\n  write('scoreboard.txt', 'score=0\\n'); git('add', '.'); git('commit', '-m', 'Open arcade');\n  write('bonus.txt', 'extra life\\n'); git('add', '.'); git('commit', '-m', 'Add bonus trial');\n  git('reset', '--hard', 'HEAD~1');\n  console.log(git('status', '--short') === ''); console.log(fs.existsSync(path.join(dir, 'bonus.txt')));\n  write('scoreboard.txt', 'score=10\\n'); git('add', '.'); git('commit', '-m', 'Raise arcade score');\n  git('revert', '--no-edit', 'HEAD'); console.log(git('log', '--format=%s', '-3'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "An arcade drops an unpublished trial and later reverts a score change. What does this print? Give the two Booleans followed by the three log subjects, one per line.",
        "accepted": [
          "true\nfalse\nRevert \"Raise arcade score\"\nRaise arcade score\nOpen arcade"
        ]
      },
      "partB": {
        "ask": "What does `git restore --staged` normally change?",
        "options": [
          "It changes the current branch tip while preserving the staged file contents.",
          "It restores selected index entries while leaving working tree edits in place.",
          "It removes selected paths from the working tree while keeping their index entries.",
          "It creates a compensating commit while preserving the existing branch history."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-history-l2-s1-q09",
      "topicId": "git-history",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); Node.js 22 or later.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'observatory-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows uses NUL for the null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'core.abbrev=7', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\nconst read = name => fs.readFileSync(path.join(dir, name), 'utf8').trimEnd();\nconst attempt = (...a) => { try { git(...a); return 0; } catch (e) { return e.status; } };\ntry {\n  git('init', '-b', 'main');\n  write('stars.txt', 'Vega\\nRigel\\n'); git('add', '.'); git('commit', '-m', 'List observatory stars');\n  write('stars.txt', 'Vega\\nSirius\\n'); write('lens.txt', 'clean\\n'); git('add', '.'); git('commit', '-m', 'Update night plan');\n  console.log(git('show', '--stat', '--name-only', '--format=', 'HEAD'));\n  const text = git('blame', '-s', '--', 'stars.txt').split('\\n').map(line => line.replace(/^.*?\\) /, ''));\n  console.log(text.join('\\n'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "An observatory inspects its latest change and then strips metadata from `git blame -s`. What does this print? Give the filenames followed by the two source lines, one per line.",
        "accepted": [
          "lens.txt\nstars.txt\nVega\nSirius"
        ]
      },
      "partB": {
        "ask": "What does attribution from `git blame` tell a reviewer about a line?",
        "options": [
          "It identifies the commit that last changed that line in selected history.",
          "It identifies the reviewer who last approved the change around that line.",
          "It identifies the pending local edit that will next replace that line.",
          "It identifies the developer who first designed the feature around that line."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-stash-cherry-pick-l2-s1-q10",
      "topicId": "git-stash-cherry-pick",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); Node.js 22 or later.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'florist-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows uses NUL for the null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'core.abbrev=7', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\nconst read = name => fs.readFileSync(path.join(dir, name), 'utf8').trimEnd();\nconst attempt = (...a) => { try { git(...a); return 0; } catch (e) { return e.status; } };\ntry {\n  git('init', '-b', 'main');\n  write('ribbon.txt', 'white\\n'); git('add', '.'); git('commit', '-m', 'Open florist');\n  git('switch', '-c', 'bouquet-trial'); write('vase.txt', 'glass\\n'); git('add', '.'); git('commit', '-m', 'Add glass vase');\n  const vaseCommit = git('rev-parse', 'HEAD');\n  write('ribbon.txt', 'red\\n'); git('add', '.'); git('commit', '-m', 'Try red ribbon'); const ribbonCommit = git('rev-parse', 'HEAD');\n  git('switch', 'main'); write('ribbon.txt', 'blue\\n'); git('add', '.'); git('commit', '-m', 'Choose blue ribbon');\n  git('cherry-pick', vaseCommit); console.log(git('log', '-1', '--format=%s'));\n  console.log(attempt('cherry-pick', ribbonCommit)); git('cherry-pick', '--abort');\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A florist selects two commits from `bouquet-trial` onto `main`. What does this print? Give the copied subject and the second `git cherry-pick` exit code on separate lines.",
        "accepted": [
          "Add glass vase\n1"
        ]
      },
      "partB": {
        "ask": "What does `git stash push` normally do with tracked, uncommitted edits?",
        "options": [
          "It records the edits in a new branch commit and checks out its parent.",
          "It moves the edits into the index and prepares them for a later commit.",
          "It copies the edits to an upstream branch and leaves local files modified.",
          "It saves the edits in a stash entry and restores a cleaner working tree."
        ],
        "correct": 3
      }
    },
    {
      "id": "git-tags-reflog-l2-s1-q11",
      "topicId": "git-tags-reflog",
      "set": 1,
      "environment": "node",
      "code": "// CommonJS (.cjs); Node.js 22 or later.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'theater-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\n// Git for Windows uses NUL for the null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'core.abbrev=7', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst write = (name, text) => fs.writeFileSync(path.join(dir, name), text);\nconst read = name => fs.readFileSync(path.join(dir, name), 'utf8').trimEnd();\nconst attempt = (...a) => { try { git(...a); return 0; } catch (e) { return e.status; } };\ntry {\n  git('init', '-b', 'main');\n  write('curtain.txt', 'closed\\n'); git('add', '.'); git('commit', '-m', 'Open theater');\n  git('switch', '-c', 'matinee-plan'); write('curtain.txt', 'raised\\n'); git('add', '.'); git('commit', '-m', 'Raise curtain');\n  git('reset', '--hard', 'HEAD~1');\n  console.log(git('reflog', 'show', '--format=%gs', 'HEAD').split('\\n').length);\n  git('reset', '--hard', 'HEAD@{1}'); console.log(read('curtain.txt'));\n  git('switch', 'main'); git('branch', '-D', 'matinee-plan');\n  git('branch', 'matinee-rescue', 'HEAD@{1}');\n  console.log(git('for-each-ref', '--sort=refname', '--format=%(refname:short)', 'refs/heads').split('\\n').join(','));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A theater recovers a reset commit and then a deleted branch using its local `HEAD` reflog. What does this print? Give the reflog entry count, restored file text and comma-separated branch names, one per line.",
        "accepted": [
          "4\nraised\nmain,matinee-rescue"
        ]
      },
      "partB": {
        "ask": "What distinguishes an annotated tag from a lightweight tag?",
        "options": [
          "It tracks a remote branch with its own upstream configuration.",
          "It has a separate tag object with a message and tagger metadata.",
          "It stores uncommitted file edits with their original staging information.",
          "It creates a development branch with a separate working directory."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the theater recovers the file and then recreates a branch. Explain what `HEAD@{1}` means at the two recovery points.",
        "keyPoints": [
          "The first reset leaves four entries in the fresh `HEAD` reflog.",
          "The first `HEAD@{1}` names the commit before the reset, restoring `raised`.",
          "After switching to `main`, `HEAD@{1}` names the previously checked-out commit.",
          "`matinee-rescue` is created at that commit after `matinee-plan` is deleted."
        ],
        "modelAnswer": "The initial commit, branch checkout, new commit and reset create four entries in this fresh `HEAD` reflog. At the first recovery, `HEAD@{1}` refers to the entry before the reset, so resetting there restores the file containing `raised`. Switching to `main` adds another checkout entry, making the previously checked-out commit available through `HEAD@{1}` again. Deleting `matinee-plan` leaves that entry in the local `HEAD` reflog, and creating `matinee-rescue` at it restores a branch pointing to the recovered commit."
      }
    },
    {
      "id": "gha-workflow-file-l2-s1-q12",
      "topicId": "gha-workflow-file",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs); Node.js 22 or later.\nimport { parse } from 'yaml';\nconst workflow = parse(`\nname: Aquarium parser audit\non: [push]\nenv:\n  RAW_NODE: 20.10\n  TEXT_NODE: '20.10'\njobs:\n  tank-audit:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo inspect\n    env:\n      WATER: fresh\n`);\nconst types = values => values.map(value => typeof value).join(\",\");\nconsole.log(types([workflow.env.RAW_NODE, workflow.env.TEXT_NODE]));\nconsole.log(Object.keys(workflow.jobs[\"tank-audit\"]).sort().join(\",\"));\nconsole.log(Object.keys(workflow.jobs[\"tank-audit\"].steps[0]).sort().join(\",\"));",
      "partA": {
        "ask": "An aquarium intended `WATER` to be a step variable but indented `env` at job level. What does this print? Give the comma-separated types, sorted job keys and sorted first-step keys on three lines.",
        "accepted": [
          "number,string\nenv,runs-on,steps\nrun"
        ]
      },
      "partB": {
        "ask": "Why can a workflow parse as YAML yet still fail GitHub Actions validation?",
        "options": [
          "The YAML parser chooses the runner image based on the file extension.",
          "The YAML parser verifies action inputs against the action repository metadata.",
          "Valid YAML structure can still violate the workflow schema GitHub expects.",
          "Valid YAML syntax requires matching keys between the job and step definitions."
        ],
        "correct": 2
      }
    },
    {
      "id": "gha-triggers-l2-s1-q13",
      "topicId": "gha-triggers",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs); Node.js 22 or later.\nimport { parse } from 'yaml';\nconst workflow = parse(`\nname: Ferry timetable\non:\n  schedule:\n    - cron: '15 4 * * 1-5'\n  workflow_dispatch:\n    inputs:\n      pier:\n        type: string\n        default: east\njobs:\n  ferry-check:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo timetable\n`);\n// No timezone is set: interpret the schedule fields in UTC.\nconst utcFields = cron => cron.trim().split(/\\s+/).slice(0, 2).map(Number);\nconst dispatchFilterKeys = event => Object.keys(event).filter(key => [\"branches\", \"branches-ignore\"].includes(key));\nconsole.log(utcFields(workflow.on.schedule[0].cron).join(\",\"));\nconsole.log(dispatchFilterKeys(workflow.on.workflow_dispatch).length);",
      "partA": {
        "ask": "A ferry reads a schedule without a timezone override and audits its manual trigger configuration. What does this print? Give the UTC minute,hour fields and the count of branch-filter keys under `workflow_dispatch` on two lines.",
        "accepted": [
          "15,4\n0"
        ]
      },
      "partB": {
        "ask": "Which revision does a scheduled workflow normally use?",
        "options": [
          "The latest commit on the release tag with the highest version number.",
          "The latest commit on the branch with the most recent pull request activity.",
          "The latest commit on the branch selected by a recent manual workflow run.",
          "The latest commit on the default branch where the workflow is configured."
        ],
        "correct": 3
      }
    },
    {
      "id": "gha-jobs-matrix-l2-s1-q14",
      "topicId": "gha-jobs-matrix",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs); Node.js 22 or later.\nimport { parse } from 'yaml';\nconst workflow = parse(`\nname: Mountain weather\non: [push]\njobs:\n  forecast-test:\n    runs-on: ubuntu-latest\n    strategy:\n      matrix:\n        node: [22, 24]\n        region: [ridge, valley]\n        exclude:\n          - { node: 22, region: ridge }\n    steps: [{ run: echo forecast }]\n  summit-deploy:\n    if: github.ref == 'refs/heads/weather-live'\n    runs-on: ubuntu-latest\n    steps: [{ run: echo publish }]\n`);\nconst matrix = workflow.jobs[\"forecast-test\"].strategy.matrix;\nconst combinations = matrix.node.flatMap(node => matrix.region.map(region => ({ node, region })));\nconst included = combinations.filter(row => !matrix.exclude.some(rule => Object.entries(rule).every(([key, value]) => row[key] === value)));\n// This helper supports the single equality expression used here.\nconst permitsRef = (expression, ref) => expression.match(/^github\\.ref == '([^']+)'$/)?.[1]?.toLowerCase() === ref.toLowerCase();\nconsole.log(included.length);\nconsole.log(permitsRef(workflow.jobs[\"summit-deploy\"].if, \"refs/tags/weather-live\"));",
      "partA": {
        "ask": "A weather service excludes a matrix row and checks deployment for a tag whose short name resembles a branch. What does this print? Give the matrix job count and deploy Boolean on two lines.",
        "accepted": [
          "3\nfalse"
        ]
      },
      "partB": {
        "ask": "How does a job declare that another job must finish successfully first?",
        "options": [
          "It lists the producer job identifier in the consumer job's `needs`.",
          "It gives the producer and consumer the same runner image label.",
          "It places the consumer job steps beneath the producer job steps.",
          "It puts the producer job earlier in the workflow YAML mapping."
        ],
        "correct": 0
      }
    },
    {
      "id": "gha-using-actions-l2-s1-q15",
      "topicId": "gha-using-actions",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs); Node.js 22 or later.\nimport { parse } from 'yaml';\nconst workflow = parse(`\nname: Podcast tooling\non: [push]\njobs:\n  episode-tools:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/setup-node@v4.4.0\n        with:\n          node-version: '22'\n          cache: npm\n          cache-dependency-path: studio/package-lock.json\n      - uses: actions/setup-node@main\n        with:\n          node-version: '24'\n`);\n// Classify the semantic-version tag and branch forms used in this file.\nconst refKind = uses => /^v\\d+\\.\\d+\\.\\d+$/.test(uses.split(\"@\")[1]) ? \"version-tag\" : \"branch\";\nconst steps = workflow.jobs[\"episode-tools\"].steps;\nconsole.log(steps.map(step => step.with[\"node-version\"]).join(\",\"));\nconsole.log(steps.map(step => refKind(step.uses)).join(\",\"));\nconsole.log(steps.filter(step => step.with.cache === \"npm\").map(step => step.with[\"cache-dependency-path\"]).join(\",\"));",
      "partA": {
        "ask": "A podcast compares two `setup-node` configurations. What does this print? Give the requested versions, reference kinds and npm cache dependency path on three lines. A version tag is a named tag, not a guarantee of immutability.",
        "accepted": [
          "22,24\nversion-tag,branch\nstudio/package-lock.json"
        ]
      },
      "partB": {
        "ask": "Which action reference gives the strongest protection against upstream reference movement?",
        "options": [
          "A major version tag selected from the action's supported release series.",
          "A verified full commit SHA taken from the action's own repository.",
          "A default branch name selected from the action's current repository settings.",
          "A patch version tag selected from the action's published release history."
        ],
        "correct": 1
      }
    },
    {
      "id": "gha-secrets-permissions-l2-s1-q16",
      "topicId": "gha-secrets-permissions",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs); Node.js 22 or later.\nimport { parse } from 'yaml';\nconst workflow = parse(`\nname: Restaurant title check\non: [pull_request]\npermissions: { contents: read }\njobs:\n  menu-review:\n    runs-on: ubuntu-latest\n    env:\n      MENU_TOKEN: \\${{ secrets.MENU_KEY }}\n      NOTIFY_TOKEN: \\${{ secrets.NOTIFY_KEY }}\n    steps:\n      - env:\n          REVIEW_TITLE: \\${{ github.event.pull_request.title }}\n        run: printf '%s\\\\n' \"$REVIEW_TITLE\"\n      - run: echo \"\\${{ github.event.pull_request.title }}\"\n`);\n// A narrow script-injection check for the two title-handling forms above.\nconst directTitle = /\\$\\{\\{\\s*github\\.event\\.pull_request\\.title\\s*\\}\\}/;\nconst safeTitle = step => Boolean(step.env?.REVIEW_TITLE) && !directTitle.test(step.run) && step.run === \"printf '%s\\\\n' \\\"$REVIEW_TITLE\\\"\";\nconsole.log(workflow.jobs[\"menu-review\"].steps.map(safeTitle).join(\",\"));\nconst names = [...JSON.stringify(workflow).matchAll(/secrets\\.([A-Z_]+)/g)].map(match => match[1]);\nconsole.log([...new Set(names)].sort().join(\",\"));",
      "partA": {
        "ask": "A restaurant compares two ways to handle the same untrusted pull request title. What does this print? Give the two script-injection safety Booleans and the sorted referenced secret names on two lines. The helper judges just these two command forms, not secret availability or general workflow security.",
        "accepted": [
          "true,false\nMENU_KEY,NOTIFY_KEY"
        ]
      },
      "partB": {
        "ask": "What happens to ordinary repository secrets for a `pull_request` workflow from a fork?",
        "options": [
          "They are granted after the workflow requests write access to repository contents.",
          "They are copied from the fork owner's account into the base repository.",
          "They are withheld; the workflow receives a restricted `GITHUB_TOKEN` for the run.",
          "They are converted to repository variables before the pull request job begins."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why the title-handling results differ and how the helper finds the secret names. Distinguish referencing a secret from receiving its value.",
        "keyPoints": [
          "The first step passes the title through `env.REVIEW_TITLE` into a quoted shell expansion.",
          "The second step substitutes the untrusted title directly into the generated script.",
          "The scan extracts and sorts `MENU_KEY` and `NOTIFY_KEY` without reading values.",
          "Referencing secrets does not make ordinary repository secrets available to fork pull requests."
        ],
        "modelAnswer": "The first step passes the title through `REVIEW_TITLE` and expands it as quoted data with a fixed format string, which the narrow helper marks safe from script injection. The second step substitutes the title into shell source before execution, so the helper returns false for that form. The scan reads the parsed workflow text, extracts the names following `secrets.` and sorts their unique names. Those references do not reveal secret values or grant access to ordinary repository secrets in fork pull requests."
      }
    },
    {
      "id": "gha-artifacts-deploy-l2-s1-q17",
      "topicId": "gha-artifacts-deploy",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs); Node.js 22 or later.\nimport { parse } from 'yaml';\nconst workflow = parse(`\nname: Bookshop release\non:\n  push:\n    tags: ['books-v*']\njobs:\n  bind-package:\n    runs-on: ubuntu-latest\n    steps:\n      - run: npm run build\n      - uses: actions/upload-artifact@v4\n        with: { name: book-bundle, path: dist/ }\n  shelf-production:\n    needs: bind-package\n    environment: production\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/download-artifact@v4\n        with: { name: book-bundle, path: dist/ }\n      - run: npm run build\n      - run: echo ship\n`);\n// Support the trailing single-star tag pattern in this workflow.\nconst tagMatches = (pattern, ref) => ref.startsWith(\"refs/tags/\") && new RegExp(\"^\" + pattern.replace(\"*\", \"[^/]*\") + \"$\").test(ref.slice(10));\nconst rebuildsProduction = job => job.environment === \"production\" && job.steps.some(step => step.run?.trim() === \"npm run build\");\nconsole.log(workflow.on.push.tags.some(pattern => tagMatches(pattern, \"refs/tags/books-v2\")));\nconsole.log(Object.entries(workflow.jobs).filter(([, job]) => rebuildsProduction(job)).map(([name]) => name).join(\",\"));",
      "partA": {
        "ask": "A bookshop audits the `books-v2` tag and checks for an exact `npm run build` command in its production job. What does this print? Give the tag-match Boolean and the flagged job name on two lines.",
        "accepted": [
          "true\nshelf-production"
        ]
      },
      "partB": {
        "ask": "Why can a deployment environment require a reviewer before its job proceeds?",
        "options": [
          "To provide a human approval gate before the protected deployment starts.",
          "To translate uploaded artifacts into the application's production file format.",
          "To select a faster runner image for the application's deployment commands.",
          "To combine independent job logs into the application's release notes file."
        ],
        "correct": 0
      }
    },
    {
      "id": "gha-debugging-l2-s1-q18",
      "topicId": "gha-debugging",
      "set": 1,
      "environment": "node",
      "code": "// ES module (.mjs); Node.js 22 or later.\nimport { parse } from 'yaml';\nconst workflow = parse(`\nname: Orchard path audit\non:\n  push:\n    paths: ['/grove/**']\njobs:\n  fruit-lint:\n    runs-on: ubuntu-latest\n    steps: [{ run: echo lint }]\n  harvest-test:\n    runs-on: ubuntu-latest\n    timeout-minutes: 12\n    steps: [{ run: echo test }]\n  orchard-report:\n    runs-on: ubuntu-latest\n    steps: [{ run: echo report }]\n`);\nconst missingTimeout = jobs => Object.entries(jobs).filter(([, job]) => !Object.hasOwn(job, \"timeout-minutes\")).map(([id]) => id).sort();\n// Audit rule: filter paths are written relative to the repository root, so a leading slash is flagged.\nconst leadingSlashPatterns = patterns => patterns.filter(pattern => pattern.startsWith(\"/\"));\nconsole.log(missingTimeout(workflow.jobs).join(\",\"));\nconsole.log(leadingSlashPatterns(workflow.on.push.paths).join(\",\"));",
      "partA": {
        "ask": "An orchard audits explicit job timeouts and a path pattern that starts with a slash, which this audit flags because filter paths are written relative to the repository root. What does this print? Give the sorted comma-separated job IDs and the flagged path pattern on two lines.",
        "accepted": [
          "fruit-lint,orchard-report\n/grove/**"
        ]
      },
      "partB": {
        "ask": "What does setting the `ACTIONS_STEP_DEBUG` secret to `true` enable?",
        "options": [
          "A longer job execution limit that can help complete slow workflows.",
          "More detailed step logging that can help diagnose workflow failures.",
          "An interactive shell session that can help edit the hosted build runner.",
          "A fresh dependency cache that can help replace stale workflow build inputs."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-first-commit-l2-s2-q01",
      "topicId": "git-first-commit",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; Node.js 22+. A bakery records its first recipe.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'commit.gpgSign=false', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\nconst save = subject => { g('add', '.'); g('commit', '-m', subject); };\ntry {\ng('init', '-b', 'main');\nput('scone.txt', 'oats\\n');\nlet failed = 0;\ntry { g('commit', '-m', 'Draft scone'); } catch (e) { failed = e.status; }\ng('add', 'scone.txt'); g('commit', '-m', 'Bake scone');\nconsole.log('exit=' + failed);\nconsole.log('clean=' + (g('status', '--short') === ''));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does the bakery program print? Give both lines, in order.",
        "accepted": [
          "exit=1\nclean=true"
        ]
      },
      "partB": {
        "ask": "What does the Git staging area represent?",
        "options": [
          "A backup of files downloaded from the configured remote.",
          "A list of branches available for the next branch switch.",
          "A prepared snapshot of the files changed for the next commit.",
          "A record of commands used to edit the working directory."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why the first `git commit` fails and why the final status is clean.",
        "keyPoints": [
          "`scone.txt` starts untracked and unstaged.",
          "`git commit` exits with a nonzero status when nothing is staged.",
          "`git add` stages the file before the successful commit.",
          "`git status --short` is empty after the successful commit."
        ],
        "modelAnswer": "The program writes `scone.txt` but does not stage it before the first `git commit`. That command exits with status 1, which the catch block stores. Next, `git add` stages the file and the second commit records it. With no further edits or untracked files, `git status --short` returns an empty string."
      }
    },
    {
      "id": "git-branches-l2-s2-q02",
      "topicId": "git-branches",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; Node.js 22+. A ticket desk carries an unfinished price edit.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'commit.gpgSign=false', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\nconst save = subject => { g('add', '.'); g('commit', '-m', subject); };\ntry {\ng('init', '-b', 'main');\nput('fares.txt', 'adult=10\\n'); save('Set fares');\ng('branch', 'matinee');\nconsole.log(g('rev-parse', 'main') === g('rev-parse', 'matinee'));\nput('fares.txt', 'adult=12\\n');\ng('switch', 'matinee');\nconsole.log(g('branch', '--show-current'));\nconsole.log(fs.readFileSync(path.join(root, 'fares.txt'), 'utf8').trim());\nconsole.log(g('status', '--short').trim());\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does the ticket desk program print? Give all four lines in order.",
        "accepted": [
          "true\nmatinee\nadult=12\nM fares.txt"
        ]
      },
      "partB": {
        "ask": "What does `HEAD` normally identify when you are working on a branch?",
        "options": [
          "The current branch reference, which resolves to its tip commit.",
          "The remote branch reference used to choose the next fetch target.",
          "The staged snapshot, which becomes the contents of the next commit.",
          "The oldest branch reference retained after a repository is cloned."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-merging-l2-s2-q03",
      "topicId": "git-merging",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; Node.js 22+. A pottery studio resolves two kinds of integration.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'commit.gpgSign=false', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\nconst save = subject => { g('add', '.'); g('commit', '-m', subject); };\ntry {\ng('init', '-b', 'main');\nput('clay.txt', 'plain\\n'); save('Start pottery');\ng('switch', '-c', 'stoneware'); put('clay.txt', 'blue\\n'); save('Blue clay');\ng('switch', 'main'); put('clay.txt', 'red\\n'); save('Red clay');\nlet conflict = 0;\ntry { g('merge', 'stoneware'); } catch (e) { conflict = e.status; }\ng('merge', '--abort');\nconsole.log('conflict=' + conflict);\nconsole.log(fs.readFileSync(path.join(root, 'clay.txt'), 'utf8').trim());\ng('switch', '-c', 'glazing'); put('glaze.txt', 'clear\\n'); save('Add glaze');\ng('switch', 'main'); put('kiln.txt', 'warm\\n'); save('Warm kiln');\ng('merge', '--no-ff', 'glazing', '-m', 'Combine studio');\nconsole.log('clean=' + (g('status', '--short') === ''));\nconsole.log(g('log', '-1', '--format=%s'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does the pottery program print? Give all four lines in order.",
        "accepted": [
          "conflict=1\nred\nclean=true\nCombine studio"
        ]
      },
      "partB": {
        "ask": "What makes a fast-forward merge possible?",
        "options": [
          "The two branch tips contain equal file contents after separate commits.",
          "The receiving branch has staged changes matching the incoming branch.",
          "The incoming branch has a merge commit with a matching subject line.",
          "The receiving branch tip is already an ancestor of the incoming branch tip."
        ],
        "correct": 3
      }
    },
    {
      "id": "git-rebase-vs-merge-l2-s2-q04",
      "topicId": "git-rebase-vs-merge",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; Node.js 22+. A gallery compares a merge with a squash.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'commit.gpgSign=false', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\nconst save = subject => { g('add', '.'); g('commit', '-m', subject); };\ntry {\ng('init', '-b', 'main');\nput('canvas.txt', 'blank\\n'); save('Open gallery');\ng('switch', '-c', 'exhibit');\nput('canvas.txt', 'sketch\\n'); save('Sketch canvas');\nput('canvas.txt', 'paint\\n'); save('Paint canvas');\ng('switch', 'main'); g('merge', '--no-ff', 'exhibit', '-m', 'Merge exhibit');\nconsole.log(g('log', '--first-parent', '--format=%s').split('\\n').join('|'));\nconsole.log('commits=' + g('rev-list', '--count', 'HEAD') + ',merges=' + g('rev-list', '--count', '--merges', 'HEAD'));\ng('reset', '--soft', 'HEAD~1'); g('commit', '-m', 'Hang canvas');\nconsole.log(g('log', '--format=%s').split('\\n').join('|'));\nconsole.log('commits=' + g('rev-list', '--count', 'HEAD') + ',merges=' + g('rev-list', '--count', '--merges', 'HEAD'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does the gallery program print? Give all four lines, including the counts. The first log follows the first-parent chain.",
        "accepted": [
          "Merge exhibit|Open gallery\ncommits=4,merges=1\nHang canvas|Open gallery\ncommits=2,merges=0"
        ]
      },
      "partB": {
        "ask": "How does rebasing a topic branch generally differ from merging it?",
        "options": [
          "Rebase stages the topic changes together, while merge discards their individual subjects.",
          "Rebase replays topic commits on a new base, while merge connects existing histories.",
          "Rebase publishes the topic commits remotely, while merge updates local tracking references.",
          "Rebase copies topic files into the index, while merge leaves those changes uncommitted."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-remotes-l2-s2-q05",
      "topicId": "git-remotes",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; Node.js 22+. A seed exchange syncs with a local depot.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'commit.gpgSign=false', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\nconst save = subject => { g('add', '.'); g('commit', '-m', subject); };\ntry {\ng('init', '-b', 'main');\nput('seeds.txt', 'bean\\n'); save('Store seeds');\nconst depot = path.join(root, 'seed-depot.git');\ng('init', '--bare', '-b', 'main', depot);\ng('remote', 'add', 'origin', depot); g('push', '-u', 'origin', 'main');\nput('seeds.txt', 'bean\\npea\\n'); save('Add peas');\nconsole.log(g('status', '-sb').split('\\n')[0]);\nconsole.log(path.basename(g('remote', 'get-url', 'origin')));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does the seed exchange program print? Give both lines in order.",
        "accepted": [
          "## main...origin/main [ahead 1]\nseed-depot.git"
        ]
      },
      "partB": {
        "ask": "What does `git fetch origin` normally do?",
        "options": [
          "It rebases the current local branch onto the downloaded remote commits.",
          "It stages downloaded file changes so they can become the next local commit.",
          "It downloads remote objects and updates the corresponding tracking references.",
          "It pushes local branch tips and then replaces the configured upstream names."
        ],
        "correct": 2
      }
    },
    {
      "id": "git-pull-requests-l2-s2-q06",
      "topicId": "git-pull-requests",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; Node.js 22+. A library checks subjects before requesting review.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'commit.gpgSign=false', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\nconst save = subject => { g('add', '.'); g('commit', '-m', subject); };\ntry {\ng('init', '-b', 'main');\nput('shelves.txt', 'fiction\\n'); save('Open library');\ng('switch', '-c', 'catalogue'); put('index.txt', 'new\\n'); save('Index the entire west wing');\nconst subjects = () => g('log', 'main..catalogue', '--format=%s').split('\\n').filter(Boolean);\nconst passes = list => list.every(subject => subject.length <= 20);\nconsole.log('before=' + subjects().length + ',' + passes(subjects()));\ng('switch', 'main'); g('merge', '--ff-only', 'catalogue');\nconsole.log('after=' + subjects().length + ',' + passes(subjects()));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does the library program print? Give both lines in order. The helper checks a maximum subject length of 20.",
        "accepted": [
          "before=1,false\nafter=0,true"
        ]
      },
      "partB": {
        "ask": "What does a protected branch with required pull request reviews provide?",
        "options": [
          "It makes the local staging area available to reviewers before a commit.",
          "It moves review comments into commit messages when the branch is fetched.",
          "It converts suggested edits into approved commits when a review is opened.",
          "It enforces a review requirement before the pull request can be merged."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the range `main..catalogue` and the message check change after the merge.",
        "keyPoints": [
          "`main..catalogue` selects commits reachable from `catalogue` but not `main`.",
          "The new subject exceeds the helper limit of 20 characters.",
          "The fast-forward makes the two branch tips equal.",
          "`every` on the resulting empty array returns `true`."
        ],
        "modelAnswer": "Initially, `main..catalogue` contains one new commit whose subject exceeds 20 characters, so `passes` returns false. The fast-forward advances `main` to the tip of `catalogue`. The range then has no commits, and filtering the empty log output produces an empty array. Calling `every` on that array returns true because there is no failing element."
      }
    },
    {
      "id": "git-branch-strategies-l2-s2-q07",
      "topicId": "git-branch-strategies",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; Node.js 22+. A ferry operator keeps a maintenance line.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'commit.gpgSign=false', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\nconst save = subject => { g('add', '.'); g('commit', '-m', subject); };\ntry {\ng('init', '-b', 'main');\nput('routes.txt', 'harbor\\n'); save('Open ferry');\ng('switch', '-c', 'dock-fix'); put('dock.txt', 'safe\\n'); save('Repair dock');\ng('switch', 'main'); g('merge', '--ff-only', 'dock-fix');\ng('switch', '-c', 'winter-service');\nput('ice.txt', 'salt\\n'); save('Salt ramp');\nput('heater.txt', 'on\\n'); save('Heat cabin');\ng('switch', 'main'); put('summer.txt', 'extra\\n'); save('Add sailing');\ng('branch', '-d', 'dock-fix');\nconsole.log('branches=' + g('branch', '--format=%(refname:short)').split('\\n').length);\nconsole.log('winter-only=' + g('rev-list', '--count', 'main..winter-service'));\nconsole.log('main-only=' + g('rev-list', '--count', 'winter-service..main'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does the ferry program print? Give all three lines in order.",
        "accepted": [
          "branches=2\nwinter-only=2\nmain-only=1"
        ]
      },
      "partB": {
        "ask": "What is a typical purpose of a long-lived release branch?",
        "options": [
          "It supports maintenance fixes for a released version alongside ongoing development.",
          "It stores developer credentials so release jobs can reuse personal authentication.",
          "It combines unfinished features before they have been committed on local branches.",
          "It replaces version tags by making the working directory independent of commits."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-undoing-l2-s2-q08",
      "topicId": "git-undoing",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; Node.js 22+. A cafe corrects a menu change and its message.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'commit.gpgSign=false', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\nconst save = subject => { g('add', '.'); g('commit', '-m', subject); };\ntry {\ng('init', '-b', 'main');\nput('menu.txt', 'tea\\n'); save('Open cafe');\nput('menu.txt', 'tea\\ncoffee\\n'); save('Add coffee');\ng('revert', '--no-edit', 'HEAD');\nconsole.log(g('log', '-2', '--format=%s').split('\\n').join('|'));\ng('commit', '--amend', '-m', 'Restore tea menu');\nconsole.log(g('log', '-2', '--format=%s').split('\\n').join('|'));\nconsole.log('commits=' + g('rev-list', '--count', 'HEAD'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does the cafe program print? Give all three lines in order, preserving the quote marks inside the first subject.",
        "accepted": [
          "Revert \"Add coffee\"|Add coffee\nRestore tea menu|Add coffee\ncommits=3"
        ]
      },
      "partB": {
        "ask": "What does `git restore --staged menu.txt` normally do?",
        "options": [
          "It replaces the working file with its remote version and prepares a new commit.",
          "It creates a corrective commit containing the file version from the index.",
          "It resets the indexed file to `HEAD` while leaving the working file unchanged.",
          "It moves the current branch to the commit that first introduced the file."
        ],
        "correct": 2
      }
    },
    {
      "id": "git-history-l2-s2-q09",
      "topicId": "git-history",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; Node.js 22+. An observatory traces edits to its star list.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'commit.gpgSign=false', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\nconst save = subject => { g('add', '.'); g('commit', '-m', subject); };\ntry {\ng('init', '-b', 'main');\nput('stars.txt', 'Sirius\\nVega\\n'); save('Start star list');\nput('lens.txt', 'clean\\n'); save('Clean lens');\nput('stars.txt', 'Sirius\\nRigel\\n'); save('Replace second star');\nconst text = g('blame', '-s', '--', 'stars.txt').split('\\n').map(line => line.replace(/^.*?\\) /, ''));\nconsole.log(text.join('|'));\nconst touched = g('log', '--format=%s', '--', 'stars.txt').split('\\n').filter(Boolean);\nconsole.log('touches=' + touched.length);\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does the observatory program print? Give both lines in order. The blame helper removes metadata and retains line text.",
        "accepted": [
          "Sirius|Rigel\ntouches=2"
        ]
      },
      "partB": {
        "ask": "What does `git log --follow -- stars.txt` help investigate?",
        "options": [
          "It finds unstaged changes by comparing the named file with the current index.",
          "It follows the history of a single file across renames that Git recognizes.",
          "It lists tracking branches whose latest commits contain the named file.",
          "It locates ignored copies of the named file in the working directory."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-ignore-secrets-l2-s2-q10",
      "topicId": "git-ignore-secrets",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; Node.js 22+. An arcade keeps one diagnostic log.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'commit.gpgSign=false', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\nconst save = subject => { g('add', '.'); g('commit', '-m', subject); };\ntry {\ng('init', '-b', 'main');\nput('.gitignore', '*.log\\n!keep.log\\n'); save('Set arcade ignores');\nput('cabinet.log', 'debug\\n'); put('keep.log', 'summary\\n');\nconsole.log(g('check-ignore', 'cabinet.log', 'keep.log'));\ng('add', '.'); g('commit', '-m', 'Keep summary');\nconsole.log(g('ls-files', '*.log'));\nconsole.log('clean=' + (g('status', '--short') === ''));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does the arcade program print? Give all three lines in order.",
        "accepted": [
          "cabinet.log\nkeep.log\nclean=true"
        ]
      },
      "partB": {
        "ask": "A credential was committed and pushed. What is the first security response?",
        "options": [
          "Revoke or rotate the exposed credential.",
          "Add the credential file to the next ignore list.",
          "Rename the branch that contains the credential.",
          "Delete the local copy of the credential file."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-tags-reflog-l2-s2-q11",
      "topicId": "git-tags-reflog",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; Node.js 22+. A theater restores an abandoned lighting cue.\nconst fs = require('node:fs'), os = require('node:os'), path = require('node:path');\nconst { execFileSync } = require('node:child_process');\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst g = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test',\n  '-c', 'commit.gpgSign=false', '-c', 'core.autocrlf=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\nconst put = (name, text) => fs.writeFileSync(path.join(root, name), text);\nconst save = subject => { g('add', '.'); g('commit', '-m', subject); };\ntry {\ng('init', '-b', 'main');\nput('stage.txt', 'dark\\n'); save('Open theater');\ng('switch', '-c', 'cue-draft'); put('cue.txt', 'spotlight\\n'); save('Record spotlight');\ng('switch', 'main'); g('branch', '-D', 'cue-draft');\ng('branch', 'cue-restored', 'HEAD@{1}');\nconsole.log(g('branch', '--format=%(refname:short)').split('\\n').sort().join('|'));\ng('tag', 'curtain-v1', 'cue-restored');\nconst vault = path.join(root, 'theater-vault.git');\ng('init', '--bare', '-b', 'main', vault); g('remote', 'add', 'origin', vault);\ng('push', 'origin', 'refs/tags/curtain-v1');\nconsole.log(g('--git-dir=' + vault, 'tag', '--list'));\nconsole.log(g('log', '-1', '--format=%s', 'cue-restored'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
      "partA": {
        "ask": "What does the theater program print? Give all three lines in order.",
        "accepted": [
          "cue-restored|main\ncurtain-v1\nRecord spotlight"
        ]
      },
      "partB": {
        "ask": "How does an annotated tag differ from a lightweight tag?",
        "options": [
          "It tracks a remote branch and moves when that branch receives new commits.",
          "It stores staged file contents and becomes a branch after a checkout.",
          "It identifies a local working tree and retains its uncommitted edits.",
          "It is stored as its own tag object with a message and tagger metadata."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `cue-restored` is recovered and how `curtain-v1` reaches the remote.",
        "keyPoints": [
          "Deleting `cue-draft` removes that branch reference, not the recent `HEAD` reflog entry.",
          "`HEAD@{1}` resolves to the tip visited before switching to `main`.",
          "`cue-restored` and `curtain-v1` reference the recovered commit.",
          "The explicit tag push sends `curtain-v1` and its required objects to the bare remote."
        ],
        "modelAnswer": "The switch back to `main` leaves the lighting commit in the local `HEAD` reflog even after `cue-draft` is deleted. At that point, `HEAD@{1}` identifies the previously visited tip, so creating `cue-restored` recovers a branch pointing to it. The program creates `curtain-v1` at that recovered branch and explicitly pushes the tag to the local bare remote. The remote tag list therefore contains `curtain-v1`, and the recovered branch still has the lighting commit subject."
      }
    },
    {
      "id": "gha-basics-l2-s2-q12",
      "topicId": "gha-basics",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; Node.js 22+. A museum inspects event and job declarations.\nconst { parse } = require(\"yaml\");\nconst workflow = `name: Museum checks\non:\n  push: {}\n  pull_request: {}\n  workflow_dispatch: {}\njobs:\n  audit_labels:\n    runs-on: ubuntu-latest\n    steps: [{run: echo labels}]\n  scan_cases:\n    runs-on: ubuntu-latest\n    steps: [{run: echo cases}]`;\nconst w = parse(workflow);\nfunction declarations(doc) {\n  const events = Object.keys(doc.on).filter(event => event !== 'workflow_dispatch');\n  return [events.join('|'), Object.keys(doc.jobs).join('|')];\n}\nconsole.log(declarations(w).join('\\n'));",
      "partA": {
        "ask": "What does the museum inspector print? Give both lines in order. It excludes the manual event from its event summary and retains job declaration order.",
        "accepted": [
          "push|pull_request\naudit_labels|scan_cases"
        ]
      },
      "partB": {
        "ask": "What does `runs-on` select for a job?",
        "options": [
          "The repository branch whose workflow file supplies the job definition.",
          "The runner environment that will execute the steps belonging to the job.",
          "The event category that is authorized to initiate the workflow run.",
          "The action release whose implementation is reused by the job steps."
        ],
        "correct": 1
      }
    },
    {
      "id": "gha-workflow-file-l2-s2-q13",
      "topicId": "gha-workflow-file",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; Node.js 22+. A florist diagnoses misplaced YAML.\nconst { parse } = require(\"yaml\");\nconst workflow = `name: Florist checks\non: push\njobs:\n  bouquet_check:\n    runs-on: ubuntu-latest\n    steps:\n      - run: pwd\n        working-directory: arrangements\n  defaults:\n    run:\n      working-directory: greenhouse`;\nconst w = parse(workflow);\nfunction inspect(doc) {\n  const step = doc.jobs.bouquet_check.steps[0];\n  return [Object.keys(doc.jobs).join('|'), String(Boolean(doc.defaults)), step['working-directory']];\n}\nconsole.log(inspect(w).join('\\n'));",
      "partA": {
        "ask": "What does the florist inspector print? Give all three lines in order. This is a YAML parse inspection; the malformed workflow is not submitted to GitHub.",
        "accepted": [
          "bouquet_check|defaults\nfalse\narrangements"
        ]
      },
      "partB": {
        "ask": "Where should GitHub Actions workflow YAML files be stored?",
        "options": [
          "In the repository directory named `.github/actions` alongside local action definitions.",
          "In the repository directory named `.git/workflows` alongside local repository metadata.",
          "In the repository directory named `.github/workflows` as a file with a YAML extension.",
          "In the repository directory named `.github/hooks` alongside repository event scripts."
        ],
        "correct": 2
      }
    },
    {
      "id": "gha-triggers-l2-s2-q14",
      "topicId": "gha-triggers",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; Node.js 22+. A weather station tests manual and tag events.\nconst { parse } = require(\"yaml\");\nconst workflow = `name: Weather release\non:\n  workflow_dispatch: {}\n  push:\n    tags: ['v*']\njobs:\n  weather_bundle:\n    runs-on: ubuntu-latest\n    steps: [{run: echo weather}]`;\nconst w = parse(workflow);\n// The workflow exists on the default branch; dispatch requests are authorized.\nfunction matches(event, ref) {\n  if (event === 'workflow_dispatch') return Object.hasOwn(w.on, event);\n  if (event !== 'push' || !ref.startsWith('refs/tags/')) return false;\n  return w.on.push.tags.some(p => p === 'v*' && /^v[^/]*$/.test(ref.slice(10)));\n}\nconsole.log(matches('workflow_dispatch', 'refs/heads/storm-lab'));\nconsole.log(matches('push', 'refs/tags/v1.2'));\nconsole.log(matches('push', 'refs/heads/main'));",
      "partA": {
        "ask": "What does the weather helper print? Give all three boolean lines in order. The helper supports the literal tag pattern used here.",
        "accepted": [
          "true\ntrue\nfalse"
        ]
      },
      "partB": {
        "ask": "For a `pull_request` workflow, what do branch filters match?",
        "options": [
          "The pull request base branch that the proposed changes would merge into.",
          "The pull request source branch that contains the proposed code changes.",
          "The repository default branch that stores the contributor permission rules.",
          "The local tracking branch that the contributor most recently fetched."
        ],
        "correct": 0
      }
    },
    {
      "id": "gha-jobs-matrix-l2-s2-q15",
      "topicId": "gha-jobs-matrix",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; Node.js 22+. A planetarium simulates a failed dependency.\nconst { parse } = require(\"yaml\");\nconst workflow = `name: Planetarium pipeline\non: push\njobs:\n  orbit_test:\n    runs-on: ubuntu-latest\n    steps: [{run: exit 1}]\n  dome_build:\n    needs: orbit_test\n    runs-on: ubuntu-latest\n    steps: [{run: echo dome}]\n  sky_deploy:\n    needs: dome_build\n    if: github.ref == 'refs/heads/main'\n    runs-on: ubuntu-latest\n    steps: [{run: echo sky}]`;\nconst w = parse(workflow);\nfunction simulate(ref) {\n  const result = {};\n  for (const [id, job] of Object.entries(w.jobs)) {\n    const deps = job.needs ? [job.needs] : [];\n    const allowed = !job.if || ref.toLowerCase() === job.if.split(\"'\")[1].toLowerCase();\n    result[id] = !allowed || deps.some(d => result[d] !== 'success') ? 'skipped'\n      : job.steps[0].run === 'exit 1' ? 'failure' : 'success';\n  }\n  return Object.entries(result).map(([id, state]) => id + '=' + state).join('|');\n}\nconsole.log(simulate('refs/heads/main'));",
      "partA": {
        "ask": "What does the planetarium simulator print? Give its single line. Jobs are visited in dependency order; the helper models the exact conditions and commands shown.",
        "accepted": [
          "orbit_test=failure|dome_build=skipped|sky_deploy=skipped"
        ]
      },
      "partB": {
        "ask": "What is the purpose of `strategy.matrix` in a job?",
        "options": [
          "It combines completed job artifacts into a shared deployment directory.",
          "It creates a separate job variant for each configured combination.",
          "It grants repository permissions to groups of related job steps.",
          "It schedules repository events using configured time intervals."
        ],
        "correct": 1
      }
    },
    {
      "id": "gha-using-actions-l2-s2-q16",
      "topicId": "gha-using-actions",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; Node.js 22+. A bookbinder inspects action references and installation.\nconst { parse } = require(\"yaml\");\nconst workflow = `name: Bind books\non: push\njobs:\n  bind_pages:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4.2.2\n      - uses: actions/setup-node@main\n      - run: npm ci`;\nconst w = parse(workflow);\n// Classify these known refs; a version tag is not an immutable commit pin.\nfunction summarize(steps) {\n  return steps.map(step => {\n    if (step.run) return step.run === 'npm ci' ? 'lockfile-install' : 'other-command';\n    const ref = step.uses.split('@')[1];\n    return ref === 'main' ? 'branch-ref' : 'version-tag';\n  });\n}\nconsole.log(summarize(w.jobs.bind_pages.steps).join('|'));",
      "partA": {
        "ask": "What does the bookbinder inspector print? Give its single line, preserving the separators.",
        "accepted": [
          "version-tag|branch-ref|lockfile-install"
        ]
      },
      "partB": {
        "ask": "What is the role of `with` on an action step?",
        "options": [
          "It declares runner labels used to select the machine for the action step.",
          "It defines repository permissions granted to the token for the action step.",
          "It specifies shell commands executed before the action step implementation.",
          "It supplies the named inputs that the action step accepts as parameters."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the helper classifies the two `uses` values and the `npm ci` command, including the limits of a tag pin.",
        "keyPoints": [
          "`v4.2.2` names a version tag; a tag can be moved.",
          "`main` names a floating branch reference.",
          "`npm ci` installs from a matching lockfile and fails if it disagrees with the package manifest.",
          "A full commit SHA provides stronger action pinning than a tag."
        ],
        "modelAnswer": "The helper reads the ref after the at sign in the two known `uses` values. It classifies `v4.2.2` as a version tag and `main` as a floating branch reference. A version tag selects a release name, but the tag can move, so a full commit SHA is a stronger pin. The `npm ci` step is classified as a lockfile installation because that command uses a matching lockfile and fails when it disagrees with the package manifest."
      }
    },
    {
      "id": "gha-secrets-permissions-l2-s2-q17",
      "topicId": "gha-secrets-permissions",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; Node.js 22+. An aquarium reviews secret names and token scopes.\nconst { parse } = require(\"yaml\");\nconst workflow = `name: Aquarium credentials\non: workflow_dispatch\npermissions: {contents: read}\njobs:\n  reef_report:\n    runs-on: ubuntu-latest\n    env:\n      ACCESS: \\${{ secrets.REEF_KEY }}\n      ALERT: \\${{ secrets.TANK_ALERT }}\n    steps: [{run: echo report}]\n  coral_update:\n    runs-on: ubuntu-latest\n    permissions: {contents: write}\n    steps: [{run: echo update}]`;\nconst w = parse(workflow);\nconst names = [...workflow.matchAll(/secrets\\.([A-Z_]+)/g)].map(m => m[1]);\nconsole.log([...new Set(names)].sort().join('|'));\n// Scope check only: no branch protection or event-based token downgrade is modeled.\nfunction canPush(job) { return (job.permissions ?? w.permissions).contents === 'write'; }\nconsole.log(Object.entries(w.jobs).filter(([, job]) => canPush(job)).map(([id]) => id).join('|'));",
      "partA": {
        "ask": "What does the aquarium inspector print? Give both lines in order. It checks the declared token scope, not whether a real push would pass branch protection.",
        "accepted": [
          "REEF_KEY|TANK_ALERT\ncoral_update"
        ]
      },
      "partB": {
        "ask": "Why should untrusted pull request text be passed through an environment variable before a shell uses it?",
        "options": [
          "It separates untrusted text from shell source when the variable is properly quoted.",
          "It converts the incoming text into a repository secret that the runner can decrypt.",
          "It makes the pull request author responsible for approving the requested shell command.",
          "It gives the shell a permission scope inherited from the contributor repository token."
        ],
        "correct": 0
      }
    },
    {
      "id": "gha-artifacts-deploy-l2-s2-q18",
      "topicId": "gha-artifacts-deploy",
      "set": 2,
      "environment": "node",
      "code": "// CommonJS; Node.js 22+. A railway flags a release that rebuilds its package.\nconst { parse } = require(\"yaml\");\nconst workflow = `name: Railway delivery\non:\n  push:\n    branches: [main]\n    tags: ['rail-*']\njobs:\n  rail_package:\n    runs-on: ubuntu-latest\n    steps: [{run: npm run build}]\n  rail_production:\n    needs: rail_package\n    if: startsWith(github.ref, 'refs/tags/')\n    runs-on: ubuntu-latest\n    environment: production\n    steps: [{run: npm run build}, {run: npm run deploy}]`;\nconst w = parse(workflow);\nfunction rebuilding(doc) {\n  return Object.entries(doc.jobs).filter(([, j]) => j.environment === 'production' && j.steps.some(s => s.run === 'npm run build')).map(([id]) => id);\n}\n// Both tested push refs match the trigger; assume dependencies succeed.\nfunction jobsFor(ref) {\n  return Object.entries(w.jobs).filter(([, j]) => !j.if || ref.toLowerCase().startsWith('refs/tags/')).map(([id]) => id).join('|');\n}\nconsole.log('rebuild=' + rebuilding(w).join('|'));\nconsole.log('main=' + jobsFor('refs/heads/main'));\nconsole.log('tag=' + jobsFor('refs/tags/rail-2'));",
      "partA": {
        "ask": "What does the railway inspector print? Give all three lines in order. Its ref helper supports the single condition shown and assumes successful dependencies.",
        "accepted": [
          "rebuild=rail_production\nmain=rail_package\ntag=rail_package|rail_production"
        ]
      },
      "partB": {
        "ask": "Why promote a previously tested build artifact to production?",
        "options": [
          "It lets production skip runtime configuration by carrying the test environment settings.",
          "It grants production write access by carrying the testing job token with the package.",
          "It deploys the tested build output and avoids differences that rebuilding adds.",
          "It records a deployment approval by copying the testing job status into the package."
        ],
        "correct": 2
      }
    },
    {
      "id": "git-basics-l2-s3-q01",
      "topicId": "git-basics",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22+.\nconst fs = require('node:fs'), os = require('node:os');\nconst { join } = require('node:path'), { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(join(os.tmpdir(), 'bakery-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z', GIT_EDITOR: 'true' };\n// Git for Windows needs the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  put('dough.txt', 'flour\\n'); git('add', 'dough.txt'); git('commit', '-m', 'Start dough');\n  put('dough.txt', 'flour and yeast\\n'); git('add', 'dough.txt'); git('commit', '-m', 'Add yeast');\n  put('dough.txt', 'proof once\\n'); git('add', 'dough.txt');\n  put('dough.txt', 'proof twice\\n');\n  console.log(git('rev-list', '--count', 'HEAD'));\n  console.log(git('status', '--short'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A bakery commits its recipe twice, then stages and edits it again. What does this print? Give the two lines in order.",
        "accepted": [
          "2\nMM dough.txt"
        ]
      },
      "partB": {
        "ask": "What does `HEAD` normally identify while a developer works on a branch?",
        "options": [
          "The remote branch selected to receive the next local push.",
          "The staged snapshot selected to become the next revision.",
          "The current branch reference and its checked out commit.",
          "The saved worktree selected by the latest stash operation."
        ],
        "correct": 2
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the bakery reaches the commit count and the two status columns for `dough.txt`.",
        "keyPoints": [
          "Two successful commits are reachable from `HEAD`.",
          "`git add` stages the version containing `proof once`.",
          "The index differs from `HEAD`, producing the first `M`.",
          "The working file differs from the index, producing the second `M`."
        ],
        "modelAnswer": "The first two commits make the count at `HEAD` equal to two. The next `git add` stages the version of `dough.txt` containing `proof once`. Writing `proof twice` changes the working file without updating the index. The two differences produce `MM`: one modification is staged and another is unstaged."
      }
    },
    {
      "id": "git-first-commit-l2-s3-q02",
      "topicId": "git-first-commit",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22+.\nconst fs = require('node:fs'), os = require('node:os');\nconst { join } = require('node:path'), { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(join(os.tmpdir(), 'ticket-desk-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z', GIT_EDITOR: 'true' };\n// Git for Windows needs the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  put('fares.txt', 'adult 8\\n'); git('add', 'fares.txt'); git('commit', '-m', 'Set adult fare');\n  put('fares.txt', 'adult 8\\nchild 4\\n'); git('add', 'fares.txt'); git('commit', '-m', 'Add child fare');\n  console.log(git('log', '--reverse', '--format=%s'));\n  console.log(JSON.stringify(git('status', '--short')));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A ticket desk records two fare changes. What does this print? Give all three lines, including the JSON string on the last line.",
        "accepted": [
          "Set adult fare\nAdd child fare\n\"\""
        ]
      },
      "partB": {
        "ask": "What is the role of `user.email` in the ticket desk repository?",
        "options": [
          "It supplies commit identity metadata recorded within local history.",
          "It selects the login credential used for remote authentication.",
          "It chooses the notification address used for review requests.",
          "It identifies the SSH key used when accessing private remotes."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-branches-l2-s3-q03",
      "topicId": "git-branches",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22+.\nconst fs = require('node:fs'), os = require('node:os');\nconst { join } = require('node:path'), { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(join(os.tmpdir(), 'library-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z', GIT_EDITOR: 'true' };\n// Git for Windows needs the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  put('catalog.txt', 'old shelf\\n'); git('add', '.'); git('commit', '-m', 'Open catalog');\n  git('switch', '-c', 'reading-room');\n  put('lamps.txt', 'two lamps\\n'); git('add', '.'); git('commit', '-m', 'Light room');\n  git('switch', 'main');\n  try { git('branch', '-d', 'reading-room'); } catch (error) { console.log(error.status); }\n  put('catalog.txt', 'new shelf\\n');\n  git('switch', 'reading-room');\n  console.log(git('branch', '--show-current'));\n  console.log(fs.readFileSync(join(dir, 'catalog.txt'), 'utf8').trim());\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A library tries to delete `reading-room`, edits `catalog.txt`, and switches branches. What does this print? Give the three lines in order.",
        "accepted": [
          "1\nreading-room\nnew shelf"
        ]
      },
      "partB": {
        "ask": "How does a local branch relate to commits in a repository?",
        "options": [
          "It stores a separate copy of the tracked working files.",
          "It records an ordered list of the files edited since checkout.",
          "It represents a named snapshot of the currently staged files.",
          "It provides a movable reference to a commit in the history."
        ],
        "correct": 3
      }
    },
    {
      "id": "git-merging-l2-s3-q04",
      "topicId": "git-merging",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22+.\nconst fs = require('node:fs'), os = require('node:os');\nconst { join } = require('node:path'), { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(join(os.tmpdir(), 'pottery-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z', GIT_EDITOR: 'true' };\n// Git for Windows needs the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  put('clay.txt', 'plain\\n'); put('kiln.txt', 'cold\\n'); put('glaze.txt', 'clear\\n');\n  git('add', '.'); git('commit', '-m', 'Open studio'); git('switch', '-c', 'blue-glaze');\n  put('glaze.txt', 'blue\\n'); git('add', '.'); git('commit', '-m', 'Blue glaze');\n  git('switch', 'main'); put('kiln.txt', 'hot\\n'); git('add', '.'); git('commit', '-m', 'Heat kiln');\n  git('merge', '--no-edit', 'blue-glaze'); console.log(JSON.stringify(git('status', '--short')));\n  git('switch', '-c', 'red-clay'); put('clay.txt', 'red\\n'); git('add', '.'); git('commit', '-m', 'Red clay');\n  git('switch', 'main'); put('clay.txt', 'white\\n'); git('add', '.'); git('commit', '-m', 'White clay');\n  try { git('merge', '--no-edit', 'red-clay'); } catch (error) { if (error.status !== 1) throw error; }\n  console.log(fs.readFileSync(join(dir, 'clay.txt'), 'utf8').split('\\n')[0]);\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A pottery studio merges separate kiln and glaze edits, then competing clay edits. What does this print? Give both lines, retaining the quotes on the first.",
        "accepted": [
          "\"\"\n<<<<<<< HEAD"
        ]
      },
      "partB": {
        "ask": "What is `git merge --abort` intended to do during an unresolved merge?",
        "options": [
          "Save conflicted files as a new commit on the current branch.",
          "Attempt to restore the repository state from before the merge.",
          "Keep the incoming file versions and stage them for a new commit.",
          "Move the current branch reference to the incoming branch commit."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-rebase-vs-merge-l2-s3-q05",
      "topicId": "git-rebase-vs-merge",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22+.\nconst fs = require('node:fs'), os = require('node:os');\nconst { join } = require('node:path'), { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(join(os.tmpdir(), 'aquarium-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z', GIT_EDITOR: 'true' };\n// Git for Windows needs the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  put('tank.txt', 'water\\n'); git('add', '.'); git('commit', '-m', 'Fill tank');\n  git('switch', '-c', 'reef-plan'); put('tank.txt', 'coral\\n'); git('add', '.'); git('commit', '-m', 'Add coral');\n  put('fish.txt', 'clownfish\\n'); git('add', '.'); git('commit', '-m', 'Add fish');\n  git('switch', 'main'); put('tank.txt', 'kelp\\n'); git('add', '.'); git('commit', '-m', 'Add kelp');\n  git('switch', 'reef-plan');\n  try { git('rebase', 'main'); } catch (error) { if (error.status !== 1) throw error; }\n  console.log(git('status', '--short'));\n  git('rebase', '--abort'); git('reset', '--soft', 'HEAD~2'); git('commit', '-m', 'Build reef');\n  console.log(git('log', '--format=%s', 'main..reef-plan'));\n  console.log(git('rev-list', '--count', 'main..reef-plan'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "An aquarium pauses a conflicting rebase, aborts it, and squashes two reef commits. What does this print? Give the three lines in order.",
        "accepted": [
          "UU tank.txt\nBuild reef\n1"
        ]
      },
      "partB": {
        "ask": "How does a merge commit differ structurally from a rebased ordinary commit?",
        "options": [
          "A merge commit stores file names while a rebased commit stores patches.",
          "A merge commit requires a tag while a rebased commit requires a branch.",
          "A merge has multiple parents; a rebased ordinary commit has one.",
          "A merge commit replaces its ancestors; a rebased commit preserves its IDs."
        ],
        "correct": 2
      }
    },
    {
      "id": "git-remotes-l2-s3-q06",
      "topicId": "git-remotes",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22+.\nconst fs = require('node:fs'), os = require('node:os');\nconst { join } = require('node:path'), { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(join(os.tmpdir(), 'bike-shop-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z', GIT_EDITOR: 'true' };\n// Git for Windows needs the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  put('stock.txt', 'one bike\\n'); git('add', '.'); git('commit', '-m', 'Stock bike');\n  const remote = join(dir, 'warehouse.git'); git('init', '--bare', '-b', 'main', remote);\n  git('remote', 'add', 'origin', remote); git('push', 'origin', 'main');\n  git('switch', '-c', 'supplier'); put('bells.txt', 'bell\\n'); git('add', 'bells.txt'); git('commit', '-m', 'Stock bell');\n  git('push', 'origin', 'supplier:main'); git('switch', 'main');\n  put('locks.txt', 'lock\\n'); git('add', 'locks.txt'); git('commit', '-m', 'Stock lock');\n  try { git('push', 'origin', 'main'); } catch (error) { console.log(error.status); }\n  console.log(git('remote', 'get-url', 'origin').endsWith('warehouse.git'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A bike shop advances a local bare remote from `supplier`, then pushes a divergent `main`. What does this print? Give the two lines in order.",
        "accepted": [
          "1\ntrue"
        ]
      },
      "partB": {
        "ask": "What does a normal `git fetch origin` do to the local repository?",
        "options": [
          "It merges fetched commits into the working branch and updates files.",
          "It uploads local commits to the remote branch and updates its files.",
          "It rebases local commits onto the remote branch and updates history.",
          "It downloads remote objects and updates local remote-tracking references."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, why the bike shop push is rejected and what the `origin` check establishes.",
        "keyPoints": [
          "`origin` points to the temporary local bare repository `warehouse.git`.",
          "`supplier:main` advances the remote branch with the bell commit.",
          "The local lock commit does not contain the remote bell commit.",
          "The rejected push returns exit code 1; the URL suffix test returns true."
        ],
        "modelAnswer": "The first push gives the bare repository the initial bike commit. Pushing `supplier:main` then advances its `main` with the bell commit. The local `main` instead adds the lock commit, so its push would discard remote history and is rejected with exit code 1. The final check confirms that the configured `origin` URL ends with `warehouse.git` without printing the temporary path."
      }
    },
    {
      "id": "git-pull-requests-l2-s3-q07",
      "topicId": "git-pull-requests",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22+.\nconst fs = require('node:fs'), os = require('node:os');\nconst { join } = require('node:path'), { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(join(os.tmpdir(), 'museum-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z', GIT_EDITOR: 'true' };\n// Git for Windows needs the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  put('exhibit.txt', 'empty hall\\n'); git('add', '.'); git('commit', '-m', 'Open hall');\n  git('switch', '-c', 'audio-guide');\n  put('audio.txt', 'welcome\\n'); git('add', '.'); git('commit', '-m', 'Record welcome');\n  console.log(git('diff', '--name-only', 'main...audio-guide'));\n  git('switch', 'main'); git('merge', '--ff-only', 'audio-guide');\n  console.log(git('rev-list', '--count', 'main..audio-guide'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A museum inspects a proposed audio guide and then fast-forwards `main` to it. What does this print? Give the two lines in order.",
        "accepted": [
          "audio.txt\n0"
        ]
      },
      "partB": {
        "ask": "What does opening a pull request on GitHub provide to a development team?",
        "options": [
          "A place to review proposed changes and discuss them before merging.",
          "A command to apply proposed changes and rewrite branch history.",
          "A remote backup of uncommitted files that teammates can edit together.",
          "A staging area for selected file changes before creating local commits."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-branch-strategies-l2-s3-q08",
      "topicId": "git-branch-strategies",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22+.\nconst fs = require('node:fs'), os = require('node:os');\nconst { join } = require('node:path'), { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(join(os.tmpdir(), 'orchard-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z', GIT_EDITOR: 'true' };\n// Git for Windows needs the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  put('harvest.txt', 'apples\\n'); git('add', '.'); git('commit', '-m', 'Harvest base'); git('tag', 'orchard-v1');\n  git('switch', '-c', 'season-next');\n  put('pears.txt', 'pears\\n'); git('add', '.'); git('commit', '-m', 'Plan pears');\n  put('plums.txt', 'plums\\n'); git('add', '.'); git('commit', '-m', 'Plan plums');\n  git('switch', 'main'); put('crates.txt', 'stack\\n'); git('add', '.'); git('commit', '-m', 'Stack crates');\n  git('switch', '-c', 'bruise-fix', 'orchard-v1');\n  console.log(git('log', '-1', '--format=%s'));\n  console.log(git('rev-list', '--count', 'main..season-next'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "An orchard starts `bruise-fix` from a release tag after `main` and `season-next` diverge. What does this print? Give the two lines in order.",
        "accepted": [
          "Harvest base\n2"
        ]
      },
      "partB": {
        "ask": "Why might a team maintain a release branch alongside ongoing feature work?",
        "options": [
          "To replace the review process with a branch that accepts feature pushes.",
          "To store uncommitted experiments outside the working tree of a team.",
          "To stabilize a shipped version while newer features develop elsewhere.",
          "To combine unrelated repositories into a shared remote history of files."
        ],
        "correct": 2
      }
    },
    {
      "id": "git-undoing-l2-s3-q09",
      "topicId": "git-undoing",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22+.\nconst fs = require('node:fs'), os = require('node:os');\nconst { join } = require('node:path'), { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(join(os.tmpdir(), 'theater-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z', GIT_EDITOR: 'true' };\n// Git for Windows needs the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  put('stage.txt', 'curtain\\n'); git('add', '.'); git('commit', '-m', 'Prepare stage');\n  put('poster.txt', 'opening night\\n'); git('add', '.'); git('commit', '-m', 'Draft poster');\n  put('stage.txt', 'rehearsal\\n'); git('reset', '--hard', 'HEAD~1');\n  console.log(JSON.stringify(git('status', '--short')));\n  console.log(fs.existsSync(join(dir, 'poster.txt')));\n  git('commit', '--amend', '-m', 'Ready curtain');\n  console.log(git('log', '--format=%s'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A theater discards a poster commit and an unstaged edit, then amends the remaining commit. What does this print? Give all three lines, including the empty JSON string.",
        "accepted": [
          "\"\"\nfalse\nReady curtain"
        ]
      },
      "partB": {
        "ask": "Why is `git revert` often suitable for undoing a commit on a shared branch?",
        "options": [
          "It moves the remote branch backward and removes the published commit.",
          "It records an inverse change while preserving the published history.",
          "It places the unwanted changes in the index and waits for a new push.",
          "It edits the published commit contents while retaining its identifier."
        ],
        "correct": 1
      }
    },
    {
      "id": "git-ignore-secrets-l2-s3-q10",
      "topicId": "git-ignore-secrets",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22+.\nconst fs = require('node:fs'), os = require('node:os');\nconst { join } = require('node:path'), { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(join(os.tmpdir(), 'cafe-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z', GIT_EDITOR: 'true' };\n// Git for Windows needs the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  put('cafe.env', 'TOKEN=demo\\n'); git('add', 'cafe.env'); git('commit', '-m', 'Record demo config');\n  put('.gitignore', 'cafe.env\\n*.log\\n!keep.log\\n');\n  git('add', '.gitignore'); git('commit', '-m', 'Ignore local output');\n  git('rm', '--cached', 'cafe.env');\n  put('debug.log', 'noise\\n'); put('keep.log', 'audit\\n');\n  console.log(git('status', '--short'));\n  console.log(fs.existsSync(join(dir, 'cafe.env')));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A cafe removes a demo configuration from the index and creates two logs. What does this print? Give all status lines followed by the boolean, in the printed order.",
        "accepted": [
          "D  cafe.env\n?? keep.log\ntrue"
        ]
      },
      "partB": {
        "ask": "What is the appropriate response if a genuine access token was committed?",
        "options": [
          "Revoke or rotate the exposed credential and assess its recorded exposure.",
          "Add an ignore pattern for the token file and keep the credential active.",
          "Rename the exposed token file and keep using the existing access token.",
          "Move the token into a feature branch and keep the same token in service."
        ],
        "correct": 0
      }
    },
    {
      "id": "git-stash-cherry-pick-l2-s3-q11",
      "topicId": "git-stash-cherry-pick",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22+.\nconst fs = require('node:fs'), os = require('node:os');\nconst { join } = require('node:path'), { execFileSync } = require('node:child_process');\nconst dir = fs.mkdtempSync(join(os.tmpdir(), 'florist-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull,\n  GIT_AUTHOR_DATE: '2024-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T00:00:00Z', GIT_EDITOR: 'true' };\n// Git for Windows needs the DOS spelling of the same null device.\nif (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...a) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', '-c', 'init.templateDir=', ...a], { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\nconst put = (name, text) => fs.writeFileSync(join(dir, name), text);\ntry {\n  git('init', '-b', 'main');\n  put('bouquet.txt', 'roses\\n'); git('add', '.'); git('commit', '-m', 'Start bouquet');\n  git('switch', '-c', 'ribbon-trial'); put('ribbon.txt', 'gold\\n'); git('add', '.'); git('commit', '-m', 'Tie gold ribbon');\n  git('switch', 'main'); put('bouquet.txt', 'roses and lilies\\n'); git('stash', 'push', '-m', 'Flower draft');\n  git('cherry-pick', 'ribbon-trial'); console.log(git('log', '-1', '--format=%s'));\n  const count = () => git('stash', 'list', '--format=%s').split('\\n').filter(Boolean).length;\n  git('stash', 'apply'); console.log(count());\n  git('reset', '--hard', 'HEAD'); git('stash', 'pop'); console.log(count());\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
      "partA": {
        "ask": "A florist cherry-picks a ribbon commit, applies a flower stash, resets that edit, then pops the stash. What does this print? Give the three lines in order.",
        "accepted": [
          "Tie gold ribbon\n1\n0"
        ]
      },
      "partB": {
        "ask": "What can a developer do after a conflicted `git cherry-pick`?",
        "options": [
          "Stage conflict markers and run `git fetch` to complete picking.",
          "Move the current branch with `git branch` to accept the chosen files.",
          "Create a stash with `git stash` to record the unresolved merge result.",
          "Resolve and stage the files, then use `git cherry-pick --continue`."
        ],
        "correct": 3
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how `main`, the working file, and the stash list change in the florist example.",
        "keyPoints": [
          "The uncommitted `bouquet.txt` change is stashed before cherry-picking.",
          "`git cherry-pick` applies the ribbon commit onto `main` with its subject.",
          "A successful `git stash apply` keeps the stash entry.",
          "After discarding the applied edit, successful `git stash pop` restores it and removes the entry."
        ],
        "modelAnswer": "Stashing saves the uncommitted change to `bouquet.txt` and restores a clean working file. The cherry-pick applies the ribbon change to `main`, retaining the subject `Tie gold ribbon`. Applying the stash restores the flower edit but leaves one stash entry. The reset discards that restored edit so the subsequent pop can apply cleanly, after which the stash list is empty."
      }
    },
    {
      "id": "gha-basics-l2-s3-q12",
      "topicId": "gha-basics",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22+ and the yaml package.\nconst { parse } = require('yaml');\nconst workflow = parse(String.raw`name: Arcade checks\non: push\njobs:\n  tokens:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v6\n      - run: node --version\n  scores:\n    runs-on: ubuntu-latest\n    steps:\n      - run: npm test\n      - uses: actions/setup-node@v7\n        with: {node-version: '22'}\n`);\nconst summarize = jobs => Object.entries(jobs).map(([id, job]) =>\n  id + ': ' + job.steps.map(step => step.uses ? 'action' : 'command').join(','));\nconsole.log(summarize(workflow.jobs).join('\\n'));",
      "partA": {
        "ask": "An arcade inspects its workflow without running it. What does this print? Give both lines in YAML job order; this is not execution order.",
        "accepted": [
          "tokens: action,command\nscores: command,action"
        ]
      },
      "partB": {
        "ask": "What is a runner in a GitHub Actions workflow?",
        "options": [
          "A stored credential used by a workflow to authenticate Git operations.",
          "A machine with the runner application that executes workflow jobs.",
          "A configuration file that selects the workflow trigger events.",
          "A downloadable archive that carries files between workflow job runs."
        ],
        "correct": 1
      }
    },
    {
      "id": "gha-triggers-l2-s3-q13",
      "topicId": "gha-triggers",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22+ and the yaml package.\nconst { parse } = require('yaml');\nconst workflow = parse(String.raw`name: Planetarium timing\non:\n  schedule:\n    - cron: '15 4 * * 2'\n  push:\n    tags: ['v*']\njobs:\n  telescope:\n    runs-on: ubuntu-latest\n    steps: [{run: 'echo align'}]\n`);\nconst clock = cron => { const [minute, hour] = cron.split(' '); return hour + ':' + minute + ' UTC'; };\n// These patterns use a single trailing *, which cannot match a slash.\nconst matches = (pattern, tag) => pattern.endsWith('*')\n  ? tag.startsWith(pattern.slice(0, -1)) && !tag.includes('/') : tag === pattern;\nconsole.log(clock(workflow.on.schedule[0].cron));\nconsole.log(['v1.2', 'release-1.2'].map(tag => workflow.on.push.tags.some(p => matches(p, tag))).join(','));",
      "partA": {
        "ask": "A planetarium reads a schedule with no timezone override and tests two tag names. What does this print? Give the time line and the comma-separated boolean line.",
        "accepted": [
          "4:15 UTC\ntrue,false"
        ]
      },
      "partB": {
        "ask": "What do `paths` filters on a workflow trigger let a team restrict?",
        "options": [
          "The directories that a runner can read during a workflow execution.",
          "The filenames that appear in artifacts uploaded after workflow jobs.",
          "The folders where action source code is installed on the job runner.",
          "The changed file paths that qualify an event to start a workflow."
        ],
        "correct": 3
      }
    },
    {
      "id": "gha-jobs-matrix-l2-s3-q14",
      "topicId": "gha-jobs-matrix",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22+ and the yaml package.\nconst { parse } = require('yaml');\nconst workflow = parse(String.raw`name: Weather station checks\non: push\njobs:\n  sensors:\n    runs-on: ubuntu-latest\n    strategy:\n      fail-fast: false\n      matrix:\n        os: [ubuntu-latest, windows-latest]\n        node: [22, 24]\n        exclude: [{os: windows-latest, node: 22}]\n    steps: [{run: 'node --version'}]\n  forecast:\n    needs: sensors\n    runs-on: ubuntu-latest\n    steps: [{run: 'echo forecast'}]\n  bulletin:\n    needs: forecast\n    runs-on: ubuntu-latest\n    steps: [{run: 'echo bulletin'}]\n`);\nconst m = workflow.jobs.sensors.strategy.matrix;\nconst combinations = m.os.flatMap(os => m.node.map(node => ({os, node})));\nconsole.log(combinations.filter(c => !m.exclude.some(e => Object.entries(e).every(([k,v]) => c[k] === v))).length);\n// Assume the completed sensors matrix failed; these jobs have no if override.\nconst results = {sensors: 'failure'};\nfor (const [id, job] of Object.entries(workflow.jobs).slice(1))\n  results[id] = [job.needs].flat().every(dep => results[dep] === 'success') ? 'success' : 'skipped';\nconsole.log(Object.entries(results).map(([id, result]) => id + '=' + result).join(','));",
      "partA": {
        "ask": "A weather station counts matrix combinations, then models a completed failing `sensors` job and its dependents. What does this print? Give the count and the comma-separated results line.",
        "accepted": [
          "3\nsensors=failure,forecast=skipped,bulletin=skipped"
        ]
      },
      "partB": {
        "ask": "What does `strategy.max-parallel` control for a matrix job?",
        "options": [
          "It caps the number of matrix job instances permitted to run concurrently.",
          "It sets the number of successful matrix results needed to pass the job.",
          "It limits the number of workflow triggers queued for the same branch.",
          "It selects the number of retry attempts made after a matrix job fails."
        ],
        "correct": 0
      }
    },
    {
      "id": "gha-using-actions-l2-s3-q15",
      "topicId": "gha-using-actions",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22+ and the yaml package.\nconst { parse } = require('yaml');\nconst workflow = parse(String.raw`name: Bookstore dependencies\non: push\njobs:\n  inventory:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v6\n      - uses: actions/setup-node@v7\n        with:\n          node-version: '22'\n          cache: npm\n      - run: npm ci\n      - run: npm run check\n`);\nconst summarize = steps => {\n  const setup = steps.find(step => step.uses?.startsWith('actions/setup-node@'));\n  const install = steps.find(step => /^npm (ci|install)( |$)/.test(step.run ?? ''));\n  return [setup.with['node-version'] + '/' + setup.with.cache, install.run];\n};\nconsole.log(summarize(workflow.jobs.inventory.steps).join('\\n'));",
      "partA": {
        "ask": "A bookstore selects the setup action inputs and the dependency installation step. What does this print? Give the input summary and the exact selected command on separate lines.",
        "accepted": [
          "22/npm\nnpm ci"
        ]
      },
      "partB": {
        "ask": "What is the purpose of dependency caching in an Actions workflow?",
        "options": [
          "It distributes built application bundles to users through a release page.",
          "It records test verdicts used to approve a pull request review.",
          "It reuses downloaded dependencies to reduce work in subsequent runs.",
          "It replaces repository access tokens when a job downloads private code."
        ],
        "correct": 2
      }
    },
    {
      "id": "gha-secrets-permissions-l2-s3-q16",
      "topicId": "gha-secrets-permissions",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22+ and the yaml package.\nconst { parse } = require('yaml');\nconst workflow = parse(String.raw`name: Observatory input review\non: pull_request\njobs:\n  lens_read:\n    runs-on: ubuntu-latest\n    permissions: {contents: read}\n    steps:\n      - env: {CAPTION: '\\${{ github.event.pull_request.title }}'}\n        run: 'printf \"%s\\n\" \"$CAPTION\"'\n  lens_write:\n    runs-on: ubuntu-latest\n    permissions: {contents: write}\n    steps:\n      - run: 'printf \"%s\\n\" \"\\${{ github.event.pull_request.title }}\"'\n`);\n// Audit this exact untrusted expression in run text, not general shell safety.\nconst injected = step => (step.run ?? '').includes('${{ github.event.pull_request.title }}');\nfor (const [id, job] of Object.entries(workflow.jobs)) {\n  const safety = job.steps.some(injected) ? 'unsafe' : 'safe';\n  console.log(id + ': ' + safety + ',write-scope=' + (job.permissions.contents === 'write'));\n}",
      "partA": {
        "ask": "An observatory audits title injection and declared token scopes. What does this print? Here `safe` means safe from this title-substitution injection; `write-scope` assumes no fork downgrade, policy restriction, or branch protection when considering a push.",
        "accepted": [
          "lens_read: safe,write-scope=false\nlens_write: unsafe,write-scope=true"
        ]
      },
      "partB": {
        "ask": "How are repository secrets normally handled for a `pull_request` from a fork?",
        "options": [
          "They are supplied when the fork author enables Actions in the fork.",
          "They are withheld from the fork-triggered pull request workflow run.",
          "They are copied into the fork repository when the pull request opens.",
          "They are supplied when the contributor adds a job with write permissions."
        ],
        "correct": 1
      },
      "partC": {
        "ask": "Explain step by step, in your own words, how the title reaches the two scripts and why the declared `contents` scopes give different push capabilities under the stated assumptions.",
        "keyPoints": [
          "`lens_read` passes the title through `CAPTION` and quotes its shell expansion.",
          "`lens_write` directly substitutes an untrusted expression into the script.",
          "`contents: read` does not authorize repository content writes.",
          "`contents: write` declares the write scope; real fork runs can downgrade it."
        ],
        "modelAnswer": "The `lens_read` step passes the title through `env`, then prints the quoted `CAPTION` value as data. The `lens_write` step substitutes the title directly into shell source, which can allow script injection. The helper therefore marks the former safe from this injection and the latter unsafe. Under the stated assumptions, `contents: read` lacks push capability while `contents: write` supplies the required scope; actual fork runs can restrict that scope."
      }
    },
    {
      "id": "gha-artifacts-deploy-l2-s3-q17",
      "topicId": "gha-artifacts-deploy",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22+ and the yaml package.\nconst { parse } = require('yaml');\nconst workflow = parse(String.raw`name: Map archive release\non:\n  push:\n    branches: [main]\n    tags: ['atlas-*']\njobs:\n  map_pack:\n    runs-on: ubuntu-latest\n    steps: [{run: 'echo pack'}]\n  map_ship:\n    needs: map_pack\n    if: startsWith(github.ref, 'refs/tags/')\n    runs-on: ubuntu-latest\n    steps: [{run: 'echo ship'}]\n`);\n// This workflow uses exact branch names and a single trailing-* tag pattern.\nconst triggered = ref => ref.startsWith('refs/heads/')\n  ? workflow.on.push.branches.includes(ref.slice(11))\n  : ref.startsWith('refs/tags/') && workflow.on.push.tags.some(p =>\n      ref.slice(10).startsWith(p.slice(0, -1)) && !ref.slice(10).includes('/'));\nconst jobsFor = ref => !triggered(ref) ? 'none' : Object.entries(workflow.jobs)\n  .filter(([, job]) => !job.if || (job.if === \"startsWith(github.ref, 'refs/tags/')\" && ref.startsWith('refs/tags/')))\n  .map(([id]) => id).join(',');\nconsole.log(workflow.on.push.tags.join(','));\nfor (const ref of ['refs/heads/main', 'refs/tags/atlas-2', 'refs/tags/draft-2']) console.log(jobsFor(ref));",
      "partA": {
        "ask": "A map publisher checks the tag filter and eligible jobs, assuming prerequisites succeed. What does this print? Give the filter, then the results for `main`, `atlas-2`, and `draft-2` on separate lines.",
        "accepted": [
          "atlas-*\nmap_pack\nmap_pack,map_ship\nnone"
        ]
      },
      "partB": {
        "ask": "How can a deployment job obtain files produced by a separate build job?",
        "options": [
          "Download an artifact previously uploaded by the build job.",
          "Read the build runner directory using the deploy job workspace.",
          "Set a dependency so the build files appear in the deploy checkout.",
          "Use the build job name as a path inside the deployment runner."
        ],
        "correct": 0
      }
    },
    {
      "id": "gha-debugging-l2-s3-q18",
      "topicId": "gha-debugging",
      "set": 3,
      "environment": "node",
      "code": "// CommonJS; run with plain Node.js 22+ and the yaml package.\nconst { parse } = require('yaml');\nconst workflow = parse(String.raw`name: Clinic workflow audit\non: workflow_dispatch\njobs:\n  triage:\n    runs-on: ubuntu-latest\n    timeout-minutes: 8\n    steps:\n      - env: {KEY: '\\${{ secrets.CLINIC_KEY }}'}\n        run: 'test -n \"$KEY\"'\n  receipts:\n    runs-on: ubuntu-latest\n    steps:\n      - env: {KEY: '\\${{ secrets.RECEIPT_KEY }}'}\n        run: 'test -n \"$KEY\"'\n`);\nconst defined = new Set(['CLINIC_KEY']); // Complete accessible secret list for this audit.\nconst audit = jobs => {\n  const missingTimeout = [], missingSecrets = [];\n  for (const [id, job] of Object.entries(jobs)) {\n    if (!Object.hasOwn(job, 'timeout-minutes')) missingTimeout.push(id);\n    for (const step of job.steps) for (const value of Object.values(step.env ?? {}))\n      for (const match of String(value).matchAll(/secrets.([A-Z_][A-Z0-9_]*)/g))\n        if (!defined.has(match[1])) missingSecrets.push(id + ':' + match[1]);\n  }\n  return [missingTimeout.join(','), missingSecrets.join(',')];\n};\nconsole.log(audit(workflow.jobs).join('\\n'));",
      "partA": {
        "ask": "A clinic audits explicit job timeouts and secret references in step `env` values. Treat `defined` as the complete accessible secret list. What does this print? Give the missing-timeout list, then the missing-secret list.",
        "accepted": [
          "receipts\nreceipts:RECEIPT_KEY"
        ]
      },
      "partB": {
        "ask": "What can a maintainer do to obtain more detailed runner diagnostics?",
        "options": [
          "Add `contents: write` to job permissions to expose verbose runner logs.",
          "Set `continue-on-error` on failed steps to include runner debug details.",
          "Enable runner diagnostic logging by setting `ACTIONS_RUNNER_DEBUG` to `true`.",
          "Set `fetch-depth: 0` on checkout to request detailed runner diagnostics."
        ],
        "correct": 2
      }
    }
  ],
};
