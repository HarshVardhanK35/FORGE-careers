// The Git and GitHub Actions topic notes (21 topics, in the order of data/roadmap.ts): 18 deep notes and 3 light notes; 37 syntax forms.
// Written with Codex, then checked: every example was run twice and printed exactly the text of its note, every syntax form was parsed and every link was opened.
// A correction is made here, in the data, with no change to the code.

import type { TopicNotes } from "../../content/types";

export const GIT_GITHUB_ACTIONS_NOTES: TopicNotes[] = [
    {
      "topicId": "git-basics",
      "summary": "Git saves project snapshots so you can understand changes and return to earlier work.",
      "explanation": [
        {
          "heading": "A project photo album",
          "points": [
            "Git is a version control system: a tool that records project changes so you can inspect earlier versions later.",
            "A snapshot is a saved picture of project files at one moment. Think of Git as a photo album for your code.",
            "A commit records a snapshot with a message, an author, and usually a parent. A parent is the earlier commit it follows.",
            "The first commit has no parent because nothing came before it. Later commits link together, giving the project a history you can follow."
          ]
        },
        {
          "heading": "Three places for changes",
          "points": [
            "The working folder contains the files you open and edit. Changing a file here does not automatically put that change in history.",
            "The staging area, also called the index, holds the file versions chosen for the next commit. It lets you prepare changes carefully.",
            "The repository stores saved history and supporting information inside the .git folder. Keep that folder because your ordinary files cannot replace it.",
            "These areas can hold different versions of one file at once. You can edit again after staging without changing the already staged version."
          ]
        },
        {
          "heading": "Moving through the areas",
          "points": [
            "The git add command copies chosen file contents into the index. It does not keep watching that file for your next edit.",
            "The git commit command records the staged snapshot. Unchanged files remain part of that snapshot even when you did not add them again.",
            "In the album comparison, staging arranges the next picture and committing saves it. Editing afterward prepares possible material for a later picture.",
            "The examples show this separation through saved and current file contents. The saved text stays unchanged while the working file receives another edit."
          ]
        },
        {
          "heading": "Local history and sharing",
          "points": [
            "A clone is a copied repository. Distributed means a normal full clone holds the whole available history, allowing most everyday work without internet.",
            "A shallow clone deliberately keeps limited history instead. Remember this exception when someone says every clone always contains every past version.",
            "Git is the tool running on your computer. GitHub is a website that hosts Git repositories and helps people review and share changes.",
            "A hash is a value calculated from stored data; a commit id is such a hash. Changing recorded commit data changes its id."
          ]
        }
      ],
      "terms": [
        {
          "term": "commit",
          "meaning": "A commit records a project snapshot and information about that saved state."
        },
        {
          "term": "parent",
          "meaning": "A parent is an earlier commit linked from a later commit."
        },
        {
          "term": "staging area",
          "meaning": "The staging area holds the file versions prepared for the next commit."
        },
        {
          "term": "repository",
          "meaning": "A repository stores project history and the information Git needs to manage it."
        },
        {
          "term": "clone",
          "meaning": "A clone is a copy of a repository."
        },
        {
          "term": "hash",
          "meaning": "A hash is a value calculated from data and used to identify stored content."
        }
      ],
      "examples": [
        {
          "title": "Save one snapshot",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst nullDevice = process.platform === 'win32' ? path.basename(os.devNull) : os.devNull; const env = { ...process.env, GIT_CONFIG_GLOBAL: nullDevice, GIT_CONFIG_SYSTEM: nullDevice, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nconst git = (...args) => execFileSync('git', args, { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });\ntry {\ngit('init', '-b', 'main'); git('config', 'user.name', 'Test'); git('config', 'user.email', 'test@example.test');\nfs.writeFileSync(path.join(dir, 'note.txt'), 'base\\n'); git('add', '-A'); git('commit', '-m', 'Save base');\nconsole.log(git('log', '--format=%s').trim());\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary folder, and path tools to keep this exercise separate from your projects.",
            "Step 2: Import the tool that runs real Git commands and waits for each result.",
            "Step 3: Create a fresh folder inside the operating system temporary directory.",
            "Step 4: Use the system null device to ignore global and system settings, spelling it nul for Git on Windows; fix both dates.",
            "Step 5: Run each Git command in the fresh folder, capturing output and keeping routine messages off the screen.",
            "Step 6: Start a protected block so the temporary folder is removed even when an operation fails.",
            "Step 7: Initialize main and set a local identity for every commit in this repository.",
            "Step 8: Write the starting file, stage it, and save the first commit.",
            "Step 9: Print only the saved commit message, without changing details such as ids or dates.",
            "Step 10: Remove the fresh temporary repository after the exercise.",
            "Step 11: The output is \"Save base\"."
          ],
          "output": "Save base"
        },
        {
          "title": "Editing does not change a saved snapshot",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst nullDevice = process.platform === 'win32' ? path.basename(os.devNull) : os.devNull; const env = { ...process.env, GIT_CONFIG_GLOBAL: nullDevice, GIT_CONFIG_SYSTEM: nullDevice, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nconst git = (...args) => execFileSync('git', args, { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });\ntry {\ngit('init', '-b', 'main'); git('config', 'user.name', 'Test'); git('config', 'user.email', 'test@example.test');\nfs.writeFileSync(path.join(dir, 'note.txt'), 'base\\n'); git('add', '-A'); git('commit', '-m', 'Save base');\nfs.writeFileSync(path.join(dir, 'note.txt'), 'working edit\\n');\nconsole.log(git('show', 'main:note.txt').trim());\nconsole.log(fs.readFileSync(path.join(dir, 'note.txt'), 'utf8').trim());\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary folder, and path tools to keep this exercise separate from your projects.",
            "Step 2: Import the tool that runs real Git commands and waits for each result.",
            "Step 3: Create a fresh folder inside the operating system temporary directory.",
            "Step 4: Use the system null device to ignore global and system settings, spelling it nul for Git on Windows; fix both dates.",
            "Step 5: Run each Git command in the fresh folder, capturing output and keeping routine messages off the screen.",
            "Step 6: Start a protected block so the temporary folder is removed even when an operation fails.",
            "Step 7: Initialize main and set a local identity for every commit in this repository.",
            "Step 8: Write the starting file, stage it, and save the first commit.",
            "Step 9: Change the working file after saving the snapshot.",
            "Step 10: Read note.txt from the saved position named main to inspect its recorded contents.",
            "Step 11: Read the working file to compare its new contents with the saved contents.",
            "Step 12: Remove the fresh temporary repository after the exercise.",
            "Step 13: The output is \"base\\nworking edit\"."
          ],
          "output": "base\nworking edit"
        }
      ],
      "keyPoints": [
        "Git records snapshots, not automatic saves of every keystroke.",
        "The working folder, index, and repository have different roles.",
        "A commit saves the prepared snapshot and links to earlier history.",
        "Normal full clones allow local history work.",
        "Git and GitHub serve different roles."
      ],
      "commonMistakes": [
        "Assuming an edited file has already entered saved history.",
        "Deleting .git while expecting to keep the local history.",
        "Treating a shallow clone as a complete history copy."
      ],
      "links": [
        {
          "title": "What is Git?",
          "url": "https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F",
          "kind": "article",
          "language": "English",
          "why": "Introduces snapshots and the three areas with clear diagrams."
        }
      ]
    },
    {
      "topicId": "git-first-commit",
      "summary": "Initialize a repository, inspect changes, choose files, and save your first commit. These steps make each saved change deliberate.",
      "syntax": [
        {
          "title": "Start and inspect (shell commands)",
          "language": "javascript",
          "code": "const command1 = \"git init -b main\";\nconst command2 = \"git status --short\";",
          "parts": [
            {
              "part": "git init",
              "meaning": "Creates a repository in the current folder."
            },
            {
              "part": "-b main",
              "meaning": "Names the initial branch main."
            },
            {
              "part": "git status",
              "meaning": "Reports staged, unstaged, and untracked changes."
            },
            {
              "part": "--short",
              "meaning": "Uses compact status codes."
            }
          ]
        },
        {
          "title": "Choose and save (shell commands)",
          "language": "javascript",
          "code": "const command1 = \"git add note.txt\";\nconst command2 = \"git add -A\";\nconst command3 = \"git commit -m \\\"Describe the change\\\"\";",
          "parts": [
            {
              "part": "git add note.txt",
              "meaning": "Stages the current contents of note.txt."
            },
            {
              "part": "-A",
              "meaning": "Stages additions, modifications, and removals throughout the working folder."
            },
            {
              "part": "-m",
              "meaning": "Supplies the commit message directly."
            }
          ]
        },
        {
          "title": "Set local identity (shell commands)",
          "language": "javascript",
          "code": "const command1 = \"git config --local user.name \\\"Test\\\"\";\nconst command2 = \"git config --local user.email \\\"test@example.test\\\"\";",
          "parts": [
            {
              "part": "--local",
              "meaning": "Writes settings only in this repository."
            },
            {
              "part": "user.name",
              "meaning": "Sets the author name recorded in commits."
            },
            {
              "part": "user.email",
              "meaning": "Sets the author email recorded in commits."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Start with a small change",
          "points": [
            "Think of preparing a parcel: choose what goes inside before sealing it. Staging chooses the contents, and committing seals that prepared set.",
            "Run git init -b main inside your project folder to create .git. Here main names the initial line of saved work.",
            "Initialization does not create a commit or save existing files. Your first snapshot still needs files to be staged and then committed.",
            "Use git config --local user.name and git config --local user.email to set the identity recorded in this repository. These settings are not passwords."
          ]
        },
        {
          "heading": "Read the current state",
          "points": [
            "A tracked file is one Git already records or has staged. An untracked file is present but has not yet been added.",
            "Run git status for a readable explanation of current changes. Run git status --short when you want the same situation shown through compact codes.",
            "In ordinary short status, the first column describes the index and the second describes working changes. Two question marks mean an untracked file.",
            "For example, A in the first column means a staged addition. M in the second column means the working file differs from its staged version."
          ]
        },
        {
          "heading": "Choose the parcel contents",
          "points": [
            "Run git add note.txt to stage that file as it looks now. Later edits require another add if you want them included.",
            "Run git add -A to stage additions, modifications, and deletions across the working folder. Inspect status before using such a broad selection.",
            "A deletion means removing a previously tracked file from the next snapshot. Staging that removal lets the next commit record it deliberately.",
            "The second example stages one version and then edits again. Like the parcel, the prepared contents stay separate from changes still outside it."
          ]
        },
        {
          "heading": "Save and check",
          "points": [
            "Run git commit -m \"Add initial notes\" to save the index. A useful message states the specific change so future readers understand its purpose.",
            "Ordinary git commit refuses when there is no staged difference from the current commit. The explicit --allow-empty option permits an intentional empty commit.",
            "The git commit -a command automatically stages modifications and removals of tracked files. It does not include new untracked files without adding them first.",
            "After committing, read status again to see what remains unsaved. One commit can succeed while other working changes still wait for later attention."
          ]
        }
      ],
      "terms": [
        {
          "term": "tracked file",
          "meaning": "A tracked file is already recorded by Git or has been staged."
        },
        {
          "term": "untracked file",
          "meaning": "An untracked file exists in the working folder but has not been added."
        },
        {
          "term": "local configuration",
          "meaning": "Local configuration stores settings that apply only to one repository."
        }
      ],
      "examples": [
        {
          "title": "Add and commit one file",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst nullDevice = process.platform === 'win32' ? path.basename(os.devNull) : os.devNull; const env = { ...process.env, GIT_CONFIG_GLOBAL: nullDevice, GIT_CONFIG_SYSTEM: nullDevice, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nconst git = (...args) => execFileSync('git', args, { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });\ntry {\ngit('init', '-b', 'main'); git('config', 'user.name', 'Test'); git('config', 'user.email', 'test@example.test');\nfs.writeFileSync(path.join(dir, 'note.txt'), 'base\\n'); git('add', '-A'); git('commit', '-m', 'Save base');\nconsole.log(git('log', '-1', '--format=%s').trim());\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary folder, and path tools to keep this exercise separate from your projects.",
            "Step 2: Import the tool that runs real Git commands and waits for each result.",
            "Step 3: Create a fresh folder inside the operating system temporary directory.",
            "Step 4: Use the system null device to ignore global and system settings, spelling it nul for Git on Windows; fix both dates.",
            "Step 5: Run each Git command in the fresh folder, capturing output and keeping routine messages off the screen.",
            "Step 6: Start a protected block so the temporary folder is removed even when an operation fails.",
            "Step 7: Initialize main and set a local identity for every commit in this repository.",
            "Step 8: Write the starting file, stage it, and save the first commit.",
            "Step 9: Print the first commit subject to confirm the save.",
            "Step 10: Remove the fresh temporary repository after the exercise.",
            "Step 11: The output is \"Save base\"."
          ],
          "output": "Save base"
        },
        {
          "title": "Save only what was staged",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst nullDevice = process.platform === 'win32' ? path.basename(os.devNull) : os.devNull; const env = { ...process.env, GIT_CONFIG_GLOBAL: nullDevice, GIT_CONFIG_SYSTEM: nullDevice, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nconst git = (...args) => execFileSync('git', args, { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });\ntry {\ngit('init', '-b', 'main'); git('config', 'user.name', 'Test'); git('config', 'user.email', 'test@example.test');\nfs.writeFileSync(path.join(dir, 'note.txt'), 'selected\\n'); git('add', 'note.txt');\nfs.writeFileSync(path.join(dir, 'note.txt'), 'later edit\\n'); git('commit', '-m', 'Save selected text');\nconsole.log(git('show', 'main:note.txt').trim());\nconsole.log(git('status', '--short').trimEnd());\ntry { git('commit', '-m', 'Nothing staged'); } catch (error) { console.log(error.status); }\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary folder, and path tools to keep this exercise separate from your projects.",
            "Step 2: Import the tool that runs real Git commands and waits for each result.",
            "Step 3: Create a fresh folder inside the operating system temporary directory.",
            "Step 4: Use the system null device to ignore global and system settings, spelling it nul for Git on Windows; fix both dates.",
            "Step 5: Run each Git command in the fresh folder, capturing output and keeping routine messages off the screen.",
            "Step 6: Start a protected block so the temporary folder is removed even when an operation fails.",
            "Step 7: Initialize main and set a local identity for every commit in this repository.",
            "Step 8: Write the selected version and put that version in the index.",
            "Step 9: Edit again, then commit only the version already staged.",
            "Step 10: Print the saved file contents to show which version entered history.",
            "Step 11: Print the remaining working change while preserving the leading status column.",
            "Step 12: Attempt another commit without staging anything and print its refusal exit code.",
            "Step 13: Remove the fresh temporary repository after the exercise.",
            "Step 14: The output is \"selected\\n M note.txt\\n1\"."
          ],
          "output": "selected\n M note.txt\n1"
        }
      ],
      "keyPoints": [
        "Initialize explicitly with git init -b main.",
        "Set a local commit identity before saving.",
        "Inspect status before and after committing.",
        "git add captures the current file version.",
        "Ordinary commit saves staged changes; -a still excludes untracked files."
      ],
      "commonMistakes": [
        "Expecting git init to save the first snapshot.",
        "Editing after staging and expecting that later edit in the commit.",
        "Using git add -A without checking which files it selects."
      ],
      "links": [
        {
          "title": "Recording Changes to the Repository",
          "url": "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository",
          "kind": "article",
          "language": "English",
          "why": "Walks through status, staging, and commits with small commands."
        }
      ]
    },
    {
      "topicId": "git-branches",
      "summary": "Branches let you develop changes along separate lines of history. Create and switch them to keep unfinished work separate.",
      "syntax": [
        {
          "title": "Create and switch (shell commands)",
          "language": "javascript",
          "code": "const command1 = \"git branch feature\";\nconst command2 = \"git switch feature\";\nconst command3 = \"git switch -c another-feature\";",
          "parts": [
            {
              "part": "git branch feature",
              "meaning": "Creates feature at the current commit without switching to it."
            },
            {
              "part": "git switch feature",
              "meaning": "Switches to an existing branch."
            },
            {
              "part": "-c",
              "meaning": "Creates a branch and switches to it."
            }
          ]
        },
        {
          "title": "Inspect and delete (shell commands)",
          "language": "javascript",
          "code": "const command1 = \"git branch --show-current\";\nconst command2 = \"git branch\";\nconst command3 = \"git branch -d feature\";\nconst command4 = \"git branch -D feature\";",
          "parts": [
            {
              "part": "--show-current",
              "meaning": "Prints only the current branch name."
            },
            {
              "part": "git branch",
              "meaning": "Lists local branches."
            },
            {
              "part": "-d",
              "meaning": "Deletes a branch only after the merged-history safety check passes."
            },
            {
              "part": "-D",
              "meaning": "Forces deletion without requiring merged history."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Bookmarks for saved work",
          "points": [
            "A branch is a movable pointer to a commit. Imagine two bookmarks in the same story, each marking a different place to continue writing.",
            "HEAD normally points to the branch you are on. A new commit moves that branch pointer forward while other branch pointers stay where they were.",
            "A detached HEAD points directly to a commit instead of a branch. For these beginner commands, stay on named branches to keep work easy to find.",
            "Creating a branch does not copy every project file into a second folder. It creates a small named pointer inside the same repository."
          ]
        },
        {
          "heading": "Create and switch deliberately",
          "points": [
            "Run git branch feature to create a branch at your current commit. This leaves you on the branch you were already using.",
            "Run git switch feature to move onto that branch. Git updates tracked working files to match the selected history when switching is safe.",
            "Run git switch -c feature to create and switch in one command. Choose a short name that tells you what work belongs there.",
            "The older git checkout feature command still switches branches. Prefer switch while learning because its name makes the intended action easier to recognize."
          ]
        },
        {
          "heading": "Inspect and protect work",
          "points": [
            "Run git branch --show-current before committing if you feel unsure. Run git branch to list local branches, with an asterisk beside the current one.",
            "Uncommitted changes may travel with you when switching if they do not conflict with the target files. They do not automatically belong to a branch.",
            "If switching would overwrite your unsaved changes, Git normally refuses. Save the work deliberately before trying again instead of forcing the switch.",
            "The second example carries a harmless file edit onto feature. Its output shows the branch name beside the still unsaved contents you brought along."
          ]
        },
        {
          "heading": "Keep separate histories clear",
          "points": [
            "A commit on feature does not automatically appear in main history. Switching back moves your working view to the saved work reachable from main.",
            "Merging, covered next, joins lines of history. In the bookmark comparison, creating another bookmark does not automatically move the original bookmark forward.",
            "Use git branch -d feature after its work is merged. Git checks its upstream when configured, otherwise HEAD; switch away before deleting that branch.",
            "An upstream is a branch configured for comparison and sharing. Use -D only deliberately: it skips the merged-history check and can hide unfinished work."
          ]
        }
      ],
      "terms": [
        {
          "term": "branch",
          "meaning": "A branch is a named movable pointer to a commit."
        },
        {
          "term": "HEAD",
          "meaning": "HEAD identifies your current position, normally by pointing to the current branch."
        },
        {
          "term": "detached HEAD",
          "meaning": "A detached HEAD points directly to a commit instead of a branch."
        },
        {
          "term": "upstream",
          "meaning": "An upstream is a branch configured for comparison and sharing."
        }
      ],
      "examples": [
        {
          "title": "Create and switch to feature",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst nullDevice = process.platform === 'win32' ? path.basename(os.devNull) : os.devNull; const env = { ...process.env, GIT_CONFIG_GLOBAL: nullDevice, GIT_CONFIG_SYSTEM: nullDevice, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nconst git = (...args) => execFileSync('git', args, { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });\ntry {\ngit('init', '-b', 'main'); git('config', 'user.name', 'Test'); git('config', 'user.email', 'test@example.test');\nfs.writeFileSync(path.join(dir, 'note.txt'), 'base\\n'); git('add', '-A'); git('commit', '-m', 'Save base');\ngit('switch', '-c', 'feature');\nconsole.log(git('branch', '--show-current').trim());\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary folder, and path tools to keep this exercise separate from your projects.",
            "Step 2: Import the tool that runs real Git commands and waits for each result.",
            "Step 3: Create a fresh folder inside the operating system temporary directory.",
            "Step 4: Use the system null device to ignore global and system settings, spelling it nul for Git on Windows; fix both dates.",
            "Step 5: Run each Git command in the fresh folder, capturing output and keeping routine messages off the screen.",
            "Step 6: Start a protected block so the temporary folder is removed even when an operation fails.",
            "Step 7: Initialize main and set a local identity for every commit in this repository.",
            "Step 8: Write the starting file, stage it, and save the first commit.",
            "Step 9: Create feature at the saved commit and switch to it.",
            "Step 10: Print the active branch name.",
            "Step 11: Remove the fresh temporary repository after the exercise.",
            "Step 12: The output is \"feature\"."
          ],
          "output": "feature"
        },
        {
          "title": "Carry an edit, then keep a commit separate",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst nullDevice = process.platform === 'win32' ? path.basename(os.devNull) : os.devNull; const env = { ...process.env, GIT_CONFIG_GLOBAL: nullDevice, GIT_CONFIG_SYSTEM: nullDevice, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nconst git = (...args) => execFileSync('git', args, { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });\ntry {\ngit('init', '-b', 'main'); git('config', 'user.name', 'Test'); git('config', 'user.email', 'test@example.test');\nfs.writeFileSync(path.join(dir, 'note.txt'), 'base\\n'); git('add', '-A'); git('commit', '-m', 'Save base');\ngit('branch', 'feature'); fs.writeFileSync(path.join(dir, 'note.txt'), 'feature text\\n');\ngit('switch', 'feature'); console.log(git('branch', '--show-current').trim());\nconsole.log(fs.readFileSync(path.join(dir, 'note.txt'), 'utf8').trim());\ngit('add', '-A'); git('commit', '-m', 'Change feature text'); git('switch', 'main');\nconsole.log(git('log', '-1', '--format=%s').trim());\nconsole.log(fs.readFileSync(path.join(dir, 'note.txt'), 'utf8').trim());\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary folder, and path tools to keep this exercise separate from your projects.",
            "Step 2: Import the tool that runs real Git commands and waits for each result.",
            "Step 3: Create a fresh folder inside the operating system temporary directory.",
            "Step 4: Use the system null device to ignore global and system settings, spelling it nul for Git on Windows; fix both dates.",
            "Step 5: Run each Git command in the fresh folder, capturing output and keeping routine messages off the screen.",
            "Step 6: Start a protected block so the temporary folder is removed even when an operation fails.",
            "Step 7: Initialize main and set a local identity for every commit in this repository.",
            "Step 8: Write the starting file, stage it, and save the first commit.",
            "Step 9: Create feature without switching, then make an unsaved edit on main.",
            "Step 10: Switch safely because both branches start at the same commit, and print the new branch.",
            "Step 11: Show that the unsaved edit traveled to feature.",
            "Step 12: Save the edit on feature and switch back to main.",
            "Step 13: Show that main still ends at the original commit.",
            "Step 14: Show the original file contents restored by switching to main.",
            "Step 15: Remove the fresh temporary repository after the exercise.",
            "Step 16: The output is \"feature\\nfeature text\\nSave base\\nbase\"."
          ],
          "output": "feature\nfeature text\nSave base\nbase"
        }
      ],
      "keyPoints": [
        "Creating a branch and switching branches are separate actions.",
        "A new commit advances only the current branch pointer.",
        "HEAD normally points to the active branch.",
        "Unsaved edits may travel during a safe switch.",
        "Use -d for normal deletion and understand the risk of -D."
      ],
      "commonMistakes": [
        "Running git branch feature and assuming feature is now active.",
        "Assuming unsaved changes are permanently attached to the branch where editing began.",
        "Forcing branch deletion before checking its saved work."
      ],
      "links": [
        {
          "title": "Branches in a Nutshell",
          "url": "https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell",
          "kind": "article",
          "language": "English",
          "why": "Uses pictures to explain branch pointers and HEAD."
        }
      ]
    },
    {
      "topicId": "git-merging",
      "summary": "Merging brings another branch into your current branch. Sometimes Git can move a pointer; sometimes it needs a new commit or your help.",
      "syntax": [
        {
          "title": "Choose the receiving branch (shell commands)",
          "language": "javascript",
          "code": "const command1 = \"git switch main\";\nconst command2 = \"git merge feature\";",
          "parts": [
            {
              "part": "git switch main",
              "meaning": "Selects main as the branch receiving the changes."
            },
            {
              "part": "git merge feature",
              "meaning": "Brings feature history into the current branch."
            }
          ]
        },
        {
          "title": "Require a merge commit (shell commands)",
          "language": "javascript",
          "code": "const command1 = \"git switch main\";\nconst command2 = \"git merge --no-ff feature -m \\\"Merge feature\\\"\";",
          "parts": [
            {
              "part": "--no-ff",
              "meaning": "Creates a merge commit when a fast-forward would otherwise be possible."
            },
            {
              "part": "-m",
              "meaning": "Sets the merge commit message."
            }
          ]
        },
        {
          "title": "Finish or cancel a stopped merge (shell commands)",
          "language": "javascript",
          "code": "const command1 = \"git add note.txt\";\nconst command2 = \"git commit -m \\\"Resolve note conflict\\\"\";\nconst command3 = \"git merge --abort\";",
          "parts": [
            {
              "part": "git add note.txt",
              "meaning": "Marks the edited file as resolved by staging its chosen contents."
            },
            {
              "part": "git commit",
              "meaning": "Finishes the merge after all conflicts are resolved."
            },
            {
              "part": "git merge --abort",
              "meaning": "Cancels an unfinished merge; use this instead of finishing it."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Bring work into one branch",
          "points": [
            "A merge joins another branch into the branch you are currently using. Think of bringing two edited copies of a shared notebook together.",
            "Run git switch main and then git merge feature to bring feature into main. Reversing those names changes which branch receives the result.",
            "The source branch keeps its name and position after the merge. Only the receiving branch advances, so merging does not delete your feature branch.",
            "Start with a clean working folder and index whenever possible. Saved work makes the merge easier to inspect and cancellation more predictable if trouble appears."
          ]
        },
        {
          "heading": "When a pointer can move",
          "points": [
            "A fast-forward moves the receiving branch pointer to a later commit already on the source branch. Git creates no extra commit for this move.",
            "This works when the receiving commit is an ancestor of the source commit. An ancestor is an earlier commit reachable by following parent links backward.",
            "For example, feature adds one commit while main stays at their starting point. Main can simply move forward to include that existing work without combining edits.",
            "The first example prints the feature commit subject after merging into main. The notebook comparison needs no new combined page because only one copy moved ahead."
          ]
        },
        {
          "heading": "When histories have separated",
          "points": [
            "If both branches gained commits after their shared starting point, their histories have diverged. A normal merge then combines the changes and records a merge commit.",
            "A merge commit for two branches has two parents. One parent records the receiving branch position; the other records the source position before joining them.",
            "Git compares both branch versions with their common starting version to find changes. Separate edits can often combine automatically, even within the same file.",
            "Use git merge --no-ff feature to request a merge commit even when moving the pointer would work. It still creates nothing when feature is already included."
          ]
        },
        {
          "heading": "Read a stopped merge",
          "points": [
            "A conflict means Git cannot safely choose the combined content. Different edits to the same lines commonly cause one, though file removals can conflict too.",
            "For a text conflict, Git writes conflict markers into the working file. These marker lines show competing text so you can decide the intended result.",
            "The default markers are <<<<<<<, =======, and >>>>>>>. The upper part shows your current branch text; the lower part shows the incoming branch text.",
            "Run git status --short to find unresolved files. UU means both sides modified that file and its conflict still needs attention before a normal merge commit."
          ]
        },
        {
          "heading": "Resolve or step back",
          "points": [
            "Open each conflicted file and choose the final contents. Keep either side or combine them thoughtfully, removing the marker lines and any unwanted duplicate text.",
            "Run git add on each resolved file to stage your decision. Then run git commit to finish the merge once every conflict has been addressed.",
            "A completed merge only proves Git recorded your chosen contents. Run relevant project checks too, because a textually clean combination can still behave incorrectly.",
            "Run git merge --abort to cancel an unfinished merge. It tries to restore the earlier state, but preexisting unsaved edits can make exact restoration difficult."
          ]
        },
        {
          "heading": "Markers can become an ordinary file",
          "points": [
            "A common mistake is staging the marked file without editing it. Git treats that staging action as your resolution and can commit the markers as ordinary text.",
            "The third example deliberately saves that mistake and prints the unwanted contents. A clean status alone would miss this bug because those contents are already committed.",
            "Fix the file by removing the markers and keeping the intended text. Stage it and make a follow-up commit, preserving the earlier record of what happened.",
            "After that commit, merge --abort cannot undo the completed merge. Review the actual file contents before committing, and check them again when diagnosing an unexpected result."
          ]
        }
      ],
      "terms": [
        {
          "term": "merge",
          "meaning": "A merge brings another line of history into the current branch."
        },
        {
          "term": "fast-forward",
          "meaning": "A fast-forward moves a branch pointer to an existing later commit without creating a commit."
        },
        {
          "term": "ancestor",
          "meaning": "An ancestor is an earlier commit reachable by following parent links."
        },
        {
          "term": "merge commit",
          "meaning": "A merge commit joins histories through more than one parent."
        },
        {
          "term": "conflict",
          "meaning": "A conflict is a situation where Git needs your decision to combine changes."
        },
        {
          "term": "conflict marker",
          "meaning": "A conflict marker is a line separating competing text versions in a conflicted file."
        }
      ],
      "examples": [
        {
          "title": "Fast-forward main",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst nullDevice = process.platform === 'win32' ? path.basename(os.devNull) : os.devNull; const env = { ...process.env, GIT_CONFIG_GLOBAL: nullDevice, GIT_CONFIG_SYSTEM: nullDevice, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nconst git = (...args) => execFileSync('git', args, { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });\ntry {\ngit('init', '-b', 'main'); git('config', 'user.name', 'Test'); git('config', 'user.email', 'test@example.test');\nfs.writeFileSync(path.join(dir, 'note.txt'), 'base\\n'); git('add', '-A'); git('commit', '-m', 'Save base');\ngit('switch', '-c', 'feature'); fs.writeFileSync(path.join(dir, 'note.txt'), 'feature\\n');\ngit('add', '-A'); git('commit', '-m', 'Add feature text');\ngit('switch', 'main'); git('merge', '--ff-only', 'feature');\nconsole.log(git('log', '--format=%s').trim());\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary folder, and path tools to keep this exercise separate from your projects.",
            "Step 2: Import the tool that runs real Git commands and waits for each result.",
            "Step 3: Create a fresh folder inside the operating system temporary directory.",
            "Step 4: Use the system null device to ignore global and system settings, spelling it nul for Git on Windows; fix both dates.",
            "Step 5: Run each Git command in the fresh folder, capturing output and keeping routine messages off the screen.",
            "Step 6: Start a protected block so the temporary folder is removed even when an operation fails.",
            "Step 7: Initialize main and set a local identity for every commit in this repository.",
            "Step 8: Write the starting file, stage it, and save the first commit.",
            "Step 9: Create feature and change the file while main stays at the base commit.",
            "Step 10: Save the feature change as an existing commit that main can move to.",
            "Step 11: Switch to main and allow only a fast-forward merge.",
            "Step 12: Print the two existing subjects to show that no merge commit was added.",
            "Step 13: Remove the fresh temporary repository after the exercise.",
            "Step 14: The output is \"Add feature text\\nSave base\"."
          ],
          "output": "Add feature text\nSave base"
        },
        {
          "title": "Resolve conflicting edits",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst nullDevice = process.platform === 'win32' ? path.basename(os.devNull) : os.devNull; const env = { ...process.env, GIT_CONFIG_GLOBAL: nullDevice, GIT_CONFIG_SYSTEM: nullDevice, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nconst git = (...args) => execFileSync('git', args, { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });\ntry {\ngit('init', '-b', 'main'); git('config', 'user.name', 'Test'); git('config', 'user.email', 'test@example.test');\nfs.writeFileSync(path.join(dir, 'note.txt'), 'base\\n'); git('add', '-A'); git('commit', '-m', 'Save base');\ngit('switch', '-c', 'feature'); fs.writeFileSync(path.join(dir, 'note.txt'), 'feature\\n'); git('add', '-A'); git('commit', '-m', 'Choose feature');\ngit('switch', 'main'); fs.writeFileSync(path.join(dir, 'note.txt'), 'main\\n'); git('add', '-A'); git('commit', '-m', 'Choose main');\ntry { git('merge', 'feature'); } catch (error) { console.log(error.status); }\nconsole.log(git('status', '--short').trimEnd());\nconsole.log(fs.readFileSync(path.join(dir, 'note.txt'), 'utf8').trim());\nfs.writeFileSync(path.join(dir, 'note.txt'), 'combined\\n'); git('add', 'note.txt'); git('commit', '-m', 'Merge chosen text');\nconsole.log(git('log', '-1', '--format=%s').trim()); console.log(fs.readFileSync(path.join(dir, 'note.txt'), 'utf8').trim());\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary folder, and path tools to keep this exercise separate from your projects.",
            "Step 2: Import the tool that runs real Git commands and waits for each result.",
            "Step 3: Create a fresh folder inside the operating system temporary directory.",
            "Step 4: Use the system null device to ignore global and system settings, spelling it nul for Git on Windows; fix both dates.",
            "Step 5: Run each Git command in the fresh folder, capturing output and keeping routine messages off the screen.",
            "Step 6: Start a protected block so the temporary folder is removed even when an operation fails.",
            "Step 7: Initialize main and set a local identity for every commit in this repository.",
            "Step 8: Write the starting file, stage it, and save the first commit.",
            "Step 9: Save a feature edit to the original line.",
            "Step 10: Save a different edit to that same line on main.",
            "Step 11: Attempt the merge and print its conflict exit code.",
            "Step 12: Print UU to identify the unresolved file.",
            "Step 13: Print the default conflict markers and both competing versions.",
            "Step 14: Replace the conflict with the chosen result, stage it, and complete the merge.",
            "Step 15: Print the merge subject and final file contents to verify the decision.",
            "Step 16: Remove the fresh temporary repository after the exercise.",
            "Step 17: The output is \"1\\nUU note.txt\\n<<<<<<< HEAD\\nmain\\n=======\\nfeature\\n>>>>>>> feature\\nMerge chosen text\\ncombined\"."
          ],
          "output": "1\nUU note.txt\n<<<<<<< HEAD\nmain\n=======\nfeature\n>>>>>>> feature\nMerge chosen text\ncombined"
        },
        {
          "title": "Bug: saving markers, then fixing them",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst nullDevice = process.platform === 'win32' ? path.basename(os.devNull) : os.devNull; const env = { ...process.env, GIT_CONFIG_GLOBAL: nullDevice, GIT_CONFIG_SYSTEM: nullDevice, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nconst git = (...args) => execFileSync('git', args, { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });\ntry {\ngit('init', '-b', 'main'); git('config', 'user.name', 'Test'); git('config', 'user.email', 'test@example.test');\nfs.writeFileSync(path.join(dir, 'note.txt'), 'base\\n'); git('add', '-A'); git('commit', '-m', 'Save base');\ngit('switch', '-c', 'feature'); fs.writeFileSync(path.join(dir, 'note.txt'), 'feature\\n'); git('add', '-A'); git('commit', '-m', 'Choose feature');\ngit('switch', 'main'); fs.writeFileSync(path.join(dir, 'note.txt'), 'main\\n'); git('add', '-A'); git('commit', '-m', 'Choose main');\ntry { git('merge', 'feature'); } catch (error) { console.log(error.status); }\ngit('add', 'note.txt'); git('commit', '-m', 'Mistakenly save markers');\nconsole.log(fs.readFileSync(path.join(dir, 'note.txt'), 'utf8').trim());\nfs.writeFileSync(path.join(dir, 'note.txt'), 'combined\\n'); git('add', 'note.txt'); git('commit', '-m', 'Remove conflict markers');\nconsole.log(git('log', '-1', '--format=%s').trim()); console.log(fs.readFileSync(path.join(dir, 'note.txt'), 'utf8').trim());\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary folder, and path tools to keep this exercise separate from your projects.",
            "Step 2: Import the tool that runs real Git commands and waits for each result.",
            "Step 3: Create a fresh folder inside the operating system temporary directory.",
            "Step 4: Use the system null device to ignore global and system settings, spelling it nul for Git on Windows; fix both dates.",
            "Step 5: Run each Git command in the fresh folder, capturing output and keeping routine messages off the screen.",
            "Step 6: Start a protected block so the temporary folder is removed even when an operation fails.",
            "Step 7: Initialize main and set a local identity for every commit in this repository.",
            "Step 8: Write the starting file, stage it, and save the first commit.",
            "Step 9: Create the incoming version on feature.",
            "Step 10: Create the competing current version on main.",
            "Step 11: Start a conflict and print the expected refusal exit code.",
            "Step 12: Demonstrate the bug by staging and committing the marked file without resolving its contents.",
            "Step 13: Expose the marker text that now lives in the saved file.",
            "Step 14: Fix the contents and record a new commit instead of trying to abort a completed merge.",
            "Step 15: Print the repair subject and corrected text.",
            "Step 16: Remove the fresh temporary repository after the exercise.",
            "Step 17: The output is \"1\\n<<<<<<< HEAD\\nmain\\n=======\\nfeature\\n>>>>>>> feature\\nRemove conflict markers\\ncombined\"."
          ],
          "output": "1\n<<<<<<< HEAD\nmain\n=======\nfeature\n>>>>>>> feature\nRemove conflict markers\ncombined"
        }
      ],
      "keyPoints": [
        "Merge into the branch you have selected.",
        "A fast-forward creates no additional commit.",
        "A two-branch merge commit has two parents.",
        "Resolve the file, stage it, and commit to complete a conflicted merge.",
        "UU marks an unresolved both-modified file.",
        "Abort applies to an unfinished merge."
      ],
      "commonMistakes": [
        "Merging while on the wrong receiving branch.",
        "Staging conflict markers and assuming Git checks their meaning.",
        "Expecting merge --abort to undo a completed merge.",
        "Treating a clean merge as proof the combined program works."
      ],
      "links": [
        {
          "title": "Basic Branching and Merging",
          "url": "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging",
          "kind": "article",
          "language": "English",
          "why": "Shows fast-forwards, merge commits, and conflict resolution together."
        }
      ]
    },
    {
      "topicId": "git-rebase-vs-merge",
      "summary": "Rebase replays your work onto a new starting point, while merge joins existing histories. Choose based on who already depends on your commits.",
      "explanation": [
        {
          "heading": "Two ways to join work",
          "points": [
            "Rebase reapplies your commits on top of another branch. Think of copying your notebook additions after the latest pages someone else has finished.",
            "While on feature, git rebase main replays its separate commits after the latest local main. Update local main first when you need newer shared work.",
            "Replayed commits get new ids because their recorded parents change. The branch then points to the rewritten chain, giving this simple case a straight history.",
            "Merge keeps the existing commits and their relationships. It may join diverged histories through a merge commit, preserving the visible record of separate development."
          ]
        },
        {
          "heading": "What replay means in practice",
          "points": [
            "Rebase does not promise conflict-free work. Each replayed change may need a decision when the new starting contents differ from what the change originally expected.",
            "Resolve a stopped replay, stage the edited files, and run git rebase --continue. Use git rebase --abort to return to the state before that rebase.",
            "Interactive rebase, started with git rebase -i, lets you reword messages or squash commits. Squash means combining several commits into one saved change.",
            "The first example replays one private change after main advances. Like the copied notebook additions, its subject follows the newer main subject when read oldest first."
          ]
        },
        {
          "heading": "Why shared history needs care",
          "points": [
            "Shared history means commits other people already pulled into their copies. The golden rule is never to rebase commits that others already pulled.",
            "Pull downloads changes and joins them to your current branch. The git pull --rebase option joins by replaying your local commits rather than creating a merge commit.",
            "Push sends commits to another repository. A force push overrides the normal history safety check; it can replace work that someone else still needs.",
            "A typical bug is rebasing a shared branch and then finding normal push rejected. The second example shows that rejection locally; coordinate recovery instead of forcing blindly."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "On a private branch, rebase for a straight history or merge to retain development order. On a shared branch, merge to preserve existing commits.",
            "A pull request asks others to review proposed changes before joining them. Before opening one, clean up private commits if the team expects that style.",
            "After opening a pull request, prefer merge updates when others depend on it. After it is merged, leave the shared history intact and add follow-up commits.",
            "An interview rule of thumb is: rebase work only you own; merge work others share. Before rewriting anything, confirm who has already pulled it."
          ]
        }
      ],
      "terms": [
        {
          "term": "rebase",
          "meaning": "Rebase reapplies commits onto a new starting point."
        },
        {
          "term": "shared history",
          "meaning": "Shared history contains commits other people already pulled into their copies."
        },
        {
          "term": "squash",
          "meaning": "Squash combines several commits into one commit."
        },
        {
          "term": "pull",
          "meaning": "Pull downloads changes and joins them into the current branch."
        },
        {
          "term": "force push",
          "meaning": "A force push overrides the usual check against replacing remote history."
        },
        {
          "term": "pull request",
          "meaning": "A pull request asks others to review changes before joining them."
        }
      ],
      "examples": [
        {
          "title": "Replay a private change",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst nullDevice = process.platform === 'win32' ? path.basename(os.devNull) : os.devNull; const env = { ...process.env, GIT_CONFIG_GLOBAL: nullDevice, GIT_CONFIG_SYSTEM: nullDevice, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nconst git = (...args) => execFileSync('git', args, { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });\ntry {\ngit('init', '-b', 'main'); git('config', 'user.name', 'Test'); git('config', 'user.email', 'test@example.test');\nfs.writeFileSync(path.join(dir, 'note.txt'), 'base\\n'); git('add', '-A'); git('commit', '-m', 'Save base');\ngit('switch', '-c', 'feature'); fs.writeFileSync(path.join(dir, 'feature.txt'), 'feature\\n'); git('add', '-A'); git('commit', '-m', 'Add feature');\ngit('switch', 'main'); fs.writeFileSync(path.join(dir, 'main.txt'), 'main\\n'); git('add', '-A'); git('commit', '-m', 'Advance main');\ngit('switch', 'feature'); git('rebase', 'main');\nconsole.log(git('log', '--reverse', '--format=%s').trim());\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary folder, and path tools to keep this exercise separate from your projects.",
            "Step 2: Import the tool that runs real Git commands and waits for each result.",
            "Step 3: Create a fresh folder inside the operating system temporary directory.",
            "Step 4: Use the system null device to ignore global and system settings, spelling it nul for Git on Windows; fix both dates.",
            "Step 5: Run each Git command in the fresh folder, capturing output and keeping routine messages off the screen.",
            "Step 6: Start a protected block so the temporary folder is removed even when an operation fails.",
            "Step 7: Initialize main and set a local identity for every commit in this repository.",
            "Step 8: Write the starting file, stage it, and save the first commit.",
            "Step 9: Create one private feature commit in its own file.",
            "Step 10: Advance main with a separate file so replay has no competing edit.",
            "Step 11: Replay the private feature commit after the newer main commit.",
            "Step 12: Print subjects oldest first to reveal the new straight order.",
            "Step 13: Remove the fresh temporary repository after the exercise.",
            "Step 14: The output is \"Save base\\nAdvance main\\nAdd feature\"."
          ],
          "output": "Save base\nAdvance main\nAdd feature"
        },
        {
          "title": "Bug: rewriting an already published branch",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst nullDevice = process.platform === 'win32' ? path.basename(os.devNull) : os.devNull; const env = { ...process.env, GIT_CONFIG_GLOBAL: nullDevice, GIT_CONFIG_SYSTEM: nullDevice, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nconst git = (...args) => execFileSync('git', args, { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });\ntry {\ngit('init', '-b', 'main'); git('config', 'user.name', 'Test'); git('config', 'user.email', 'test@example.test');\nfs.writeFileSync(path.join(dir, 'note.txt'), 'base\\n'); git('add', '-A'); git('commit', '-m', 'Save base');\nconst remote = path.join(dir, 'remote.git'); git('init', '--bare', remote); git('remote', 'add', 'origin', remote);\ngit('switch', '-c', 'feature'); fs.writeFileSync(path.join(dir, 'feature.txt'), 'feature\\n'); git('add', '-A'); git('commit', '-m', 'Add feature');\ngit('push', '-u', 'origin', 'feature');\ngit('switch', 'main'); fs.writeFileSync(path.join(dir, 'main.txt'), 'main\\n'); git('add', '-A'); git('commit', '-m', 'Advance main');\ngit('switch', 'feature'); git('rebase', 'main');\ntry { git('push', 'origin', 'feature'); } catch (error) { console.log(error.status); }\ngit('branch', 'saved-rebased'); git('switch', '-c', 'repair', 'origin/feature');\ngit('merge', '--no-ff', 'main', '-m', 'Merge main safely'); git('push', 'origin', 'repair:feature');\nconsole.log(git('log', '-1', '--format=%s').trim());\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary folder, and path tools to keep this exercise separate from your projects.",
            "Step 2: Import the tool that runs real Git commands and waits for each result.",
            "Step 3: Create a fresh folder inside the operating system temporary directory.",
            "Step 4: Use the system null device to ignore global and system settings, spelling it nul for Git on Windows; fix both dates.",
            "Step 5: Run each Git command in the fresh folder, capturing output and keeping routine messages off the screen.",
            "Step 6: Start a protected block so the temporary folder is removed even when an operation fails.",
            "Step 7: Initialize main and set a local identity for every commit in this repository.",
            "Step 8: Write the starting file, stage it, and save the first commit.",
            "Step 9: Create a local bare repository, which stores history without editable project files, and name it origin.",
            "Step 10: Create the feature commit that will become shared history.",
            "Step 11: Publish feature to the local remote and set its upstream branch.",
            "Step 12: Advance main after feature has already been published.",
            "Step 13: Demonstrate the mistake by rewriting feature after publishing it.",
            "Step 14: Attempt a normal push and print its rejection code because the published commit is no longer an ancestor.",
            "Step 15: Keep a local pointer to the replayed work and start a repair branch from the original published history.",
            "Step 16: Merge main into the original history and update the remote without forcing, assuming nobody else advanced it.",
            "Step 17: Print the repair subject, showing that the original shared commits remain in history.",
            "Step 18: Remove the fresh temporary repository after the exercise.",
            "Step 19: The output is \"1\\nMerge main safely\"."
          ],
          "output": "1\nMerge main safely"
        }
      ],
      "keyPoints": [
        "Rebase changes the ids of replayed commits.",
        "Merge preserves existing commit relationships.",
        "Never rebase commits others already pulled.",
        "git pull --rebase replays local work after downloading changes.",
        "Choose the team policy before preparing a pull request."
      ],
      "commonMistakes": [
        "Rebasing a shared branch and force pushing without coordinating.",
        "Assuming git rebase main downloads the latest main automatically.",
        "Thinking a straight history means conflicts cannot happen."
      ],
      "links": [
        {
          "title": "Rebasing",
          "url": "https://git-scm.com/book/en/v2/Git-Branching-Rebasing",
          "kind": "article",
          "language": "English",
          "why": "Explains replay and the danger of rewriting shared history."
        }
      ]
    },
    {
      "topicId": "git-remotes",
      "summary": "Remotes let you share saved work with another copy of a repository. Fetch, pull, and push move that work in different directions.",
      "syntax": [
        {
          "title": "Shell commands: connect and share",
          "language": "javascript",
          "code": "const inspect = 'git remote -v';\nconst publish = 'git push -u origin main';\nconst tracking = 'git branch -vv';",
          "parts": [
            {
              "part": "git remote -v",
              "meaning": "Lists remote names and their fetch and push addresses."
            },
            {
              "part": "-u",
              "meaning": "Sets an upstream after a successful push."
            },
            {
              "part": "origin",
              "meaning": "Names the remote receiving the branch."
            },
            {
              "part": "main",
              "meaning": "Names the branch to publish."
            },
            {
              "part": "git branch -vv",
              "meaning": "Shows local branches, upstreams, and known ahead or behind counts."
            }
          ]
        },
        {
          "title": "Shell commands: copy and update",
          "language": "javascript",
          "code": "const copy = 'git clone <source> <folder>';\nconst download = 'git fetch origin';\nconst integrate = 'git pull --ff-only';",
          "parts": [
            {
              "part": "<source>",
              "meaning": "Replace this placeholder with a repository address or local path."
            },
            {
              "part": "<folder>",
              "meaning": "Replace this placeholder with the destination folder."
            },
            {
              "part": "git fetch origin",
              "meaning": "Downloads objects and updates tracking information without moving your local branches."
            },
            {
              "part": "--ff-only",
              "meaning": "Allows pull to advance the branch only when no merge commit is needed."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Another copy of your work",
          "points": [
            "Think of two photo albums that need matching pictures. A repository stores project history; a remote is another copy you exchange history with.",
            "A commit is a saved project snapshot, and a branch names a moving line of commits. Sharing copies commits between repositories.",
            "The command git clone copies a repository into a new folder. It normally names the source origin and connects the checked-out branch to it.",
            "The command git remote -v lists saved remote names and addresses. Origin is a convenient label, rather than a special server or command."
          ]
        },
        {
          "heading": "Download before changing your branch",
          "points": [
            "Fetch downloads missing history and updates remote-tracking branches, which record your last view of remote branches. It leaves your local branches unchanged.",
            "For example, origin/main records the last fetched position of main at origin. Your own main can stay behind while you inspect incoming work.",
            "Pull fetches first, then integrates history into your current branch. A merge joins histories; a rebase copies your commits onto another starting point.",
            "Choose the integration behavior explicitly when learning. The command git pull --ff-only stops if advancing directly would require joining separate lines of work."
          ]
        },
        {
          "heading": "Publish and track progress",
          "points": [
            "Push sends local commits and asks the remote to update its branch. The command git push -u origin main also sets an upstream.",
            "An upstream is the branch your local branch uses for default comparisons and updates. After setting it, inspect the relationship with git branch -vv.",
            "Ahead means your branch has commits absent from its known upstream. Behind means the known upstream has commits absent from your branch.",
            "Those counts describe locally available information, rather than a live server check. Fetch before trusting them during a shared change or release."
          ]
        },
        {
          "heading": "Handle a rejected push",
          "points": [
            "A non-fast-forward rejection means the proposed branch update would lose the remote branch tip. Another contributor may have published commits you lack.",
            "Fetch, inspect the new commits, and integrate them before pushing again. Avoid forcing a push simply to make an error message disappear.",
            "The examples use a bare repository, which stores history without editable project files. This keeps every exchange local and avoids network access.",
            "Like matching the photo albums, fetching copies information before integration changes your album. The second example prints subjects before and after that change."
          ]
        }
      ],
      "terms": [
        {
          "term": "repository",
          "meaning": "A repository stores project files and their saved history."
        },
        {
          "term": "commit",
          "meaning": "A commit is a saved snapshot of a project."
        },
        {
          "term": "branch",
          "meaning": "A branch names a moving line of commits."
        },
        {
          "term": "remote",
          "meaning": "A remote is another repository used to exchange history."
        },
        {
          "term": "remote-tracking branch",
          "meaning": "A remote-tracking branch records your last known position of a remote branch."
        },
        {
          "term": "upstream",
          "meaning": "An upstream is the branch used for a local branch’s default comparisons and updates."
        }
      ],
      "examples": [
        {
          "title": "Publish to a local bare remote",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T12:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T12:00:00Z', GIT_CONFIG_COUNT: '0', GIT_ATTR_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0' }; if (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\ntry {\ngit('init', '-b', 'main');\ngit('commit', '--allow-empty', '-m', 'Start history');\ngit('init', '--bare', '-b', 'main', 'remote.git'); git('remote', 'add', 'origin', path.join(root, 'remote.git'));\ngit('push', '-u', 'origin', 'main');\nconsole.log(git('branch', '--show-current')); console.log(git('log', '--format=%s', 'origin/main'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary-folder, and path helpers to isolate the demonstration.",
            "Step 2: Import the helper that runs real Git commands without a shell.",
            "Step 3: Create a fresh temporary folder so existing project files stay untouched.",
            "Step 4: Ignore global and system configuration and fix commit times; use NUL because Windows Git cannot read Node’s null-device spelling.",
            "Step 5: Run Git inside the temporary folder with a fixed identity, stable line endings, and captured diagnostic output.",
            "Step 6: Begin a protected block so cleanup also runs if a command fails.",
            "Step 7: Start an empty repository with main as its initial branch.",
            "Step 8: Save an empty initial commit so main has a history to publish.",
            "Step 9: Create a bare local repository and save its address under origin.",
            "Step 10: Publish main and set origin/main as its upstream.",
            "Step 11: Print the branch name and the published subject without exposing addresses or commit identities.",
            "Step 12: Remove the temporary folder and every repository created inside it.",
            "Step 13: The output is \"main\\nStart history\"; each \\n separates printed lines."
          ],
          "output": "main\nStart history"
        },
        {
          "title": "Fetch first, then pull and retry a push",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T12:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T12:00:00Z', GIT_CONFIG_COUNT: '0', GIT_ATTR_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0' }; if (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\ntry {\ngit('init', '-b', 'main');\ngit('commit', '--allow-empty', '-m', 'Start history');\ngit('init', '--bare', '-b', 'main', 'remote.git'); git('remote', 'add', 'origin', path.join(root, 'remote.git'));\ngit('push', '-u', 'origin', 'main'); git('clone', path.join(root, 'remote.git'), 'peer');\nconst peer = (...args) => git('-C', 'peer', ...args);\npeer('commit', '--allow-empty', '-m', 'Add shared note'); peer('push', 'origin', 'main');\ngit('commit', '--allow-empty', '-m', 'Add local note');\ntry { git('push', 'origin', 'main'); } catch (error) { console.log(error.status); }\ngit('fetch', 'origin'); console.log(git('log', '-n', '1', '--format=%s'));\nconsole.log(git('log', '-n', '1', '--format=%s', 'origin/main'));\ngit('pull', '--no-rebase', '--no-edit', 'origin', 'main'); git('push', 'origin', 'main');\nconsole.log(git('log', '--format=%s', '--grep=Add', '--reverse'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary-folder, and path helpers to isolate the demonstration.",
            "Step 2: Import the helper that runs real Git commands without a shell.",
            "Step 3: Create a fresh temporary folder so existing project files stay untouched.",
            "Step 4: Ignore global and system configuration and fix commit times; use NUL because Windows Git cannot read Node’s null-device spelling.",
            "Step 5: Run Git inside the temporary folder with a fixed identity, stable line endings, and captured diagnostic output.",
            "Step 6: Begin a protected block so cleanup also runs if a command fails.",
            "Step 7: Start an empty repository with main as its initial branch.",
            "Step 8: Give the first repository an initial saved commit.",
            "Step 9: Create a bare local destination and register it as origin.",
            "Step 10: Publish main and clone the bare remote into a second local working copy.",
            "Step 11: Define a helper that runs the same configured Git commands in the second copy.",
            "Step 12: Save and publish a change from the second copy so the first copy falls behind.",
            "Step 13: Create a separate local commit so the two copies now have different new work.",
            "Step 14: Attempt the rejected push and print its exit code instead of variable error text.",
            "Step 15: Fetch remote history and show that the current branch still ends at the local note.",
            "Step 16: Print the downloaded remote subject separately from the unchanged local branch subject.",
            "Step 17: Integrate both lines with a merge and retry the push successfully.",
            "Step 18: Print the two note subjects in their stable traversal order without printing the generated merge subject.",
            "Step 19: Remove the temporary folder and every repository created inside it.",
            "Step 20: The output is \"1\\nAdd local note\\nAdd shared note\\nAdd shared note\\nAdd local note\"; each \\n separates printed lines."
          ],
          "output": "1\nAdd local note\nAdd shared note\nAdd shared note\nAdd local note"
        }
      ],
      "keyPoints": [
        "Clone normally names its source origin.",
        "Fetch downloads history without moving local branches.",
        "Pull fetches and then integrates into the current branch.",
        "Push -u sets an upstream after a successful push.",
        "Ahead and behind depend on locally known history.",
        "Integrate missing remote commits before retrying a rejected push."
      ],
      "commonMistakes": [
        "Treating origin as a special server rather than a saved remote name.",
        "Expecting fetch to update the current project files.",
        "Trusting ahead and behind counts without fetching recent history.",
        "Forcing a rejected push without checking the remote commits."
      ],
      "links": [
        {
          "title": "Git - Working with Remotes",
          "url": "https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes",
          "kind": "article",
          "language": "English",
          "why": "Explains sharing commands with small command examples."
        }
      ]
    },
    {
      "topicId": "git-pull-requests",
      "summary": "A pull request asks others to review and merge a branch. Small changes and clear commit messages make that review easier.",
      "explanation": [
        {
          "heading": "Ask for a review",
          "points": [
            "Think of passing a notebook to someone before adding its pages to a shared book. A pull request makes that handoff visible.",
            "A pull request, or PR, asks a repository host to merge one branch into another. It includes discussion, proposed changes, and review.",
            "The source branch holds your change; the target branch receives it. Confirm both before opening the request, especially when maintaining several releases.",
            "A PR belongs to the hosting service, rather than being a Git command. A local merge can join branches without opening any PR."
          ]
        },
        {
          "heading": "Keep the handoff small",
          "points": [
            "Start a branch, make focused commits, and push it. Open the PR, request review, address feedback, wait for checks, and then merge.",
            "Continuous integration, or CI, runs automated checks when configured events occur. A PR can trigger tests and show their results before merging.",
            "Keep each PR centered on one purpose so reviewers can understand the change. Separate unrelated cleanup when it would hide the important lines.",
            "Write what changed, why it matters, and how to test it in the description. Include concrete steps and expected behavior for the reviewer."
          ]
        },
        {
          "heading": "Write useful history",
          "points": [
            "A commit subject is its first message line. Use a short imperative title such as Add empty-state message, as though giving an instruction.",
            "Add a message body when the reason needs explanation. Describe the problem or tradeoff instead of repeating the changed lines word for word.",
            "Avoid titles such as stuff or updates because they hide the purpose. The first example prints contrasting subjects from real local commits.",
            "The second example counts commits unique to feature and prints their subjects. Like notebook page labels, those subjects help someone follow your intent."
          ]
        },
        {
          "heading": "Three merge choices",
          "points": [
            "Squash merge combines the PR changes into one new target commit. It suits a focused change with several temporary editing commits.",
            "Merge commit keeps the branch commits and adds a commit joining both histories. This preserves the branch’s individual steps and their joining point.",
            "Rebase merge copies the branch commits onto the target without adding a joining commit. This keeps separate steps in a straight history."
          ]
        },
        {
          "heading": "Review kindly",
          "points": [
            "Review the code respectfully and explain the concern behind each request. Ask about unclear intent, distinguish required fixes from suggestions, and acknowledge answers.",
            "As the author, answer questions and explain changes without treating feedback personally. Passing checks supports review, but cannot prove the behavior meets every requirement."
          ]
        }
      ],
      "terms": [
        {
          "term": "pull request",
          "meaning": "A pull request asks a host to merge a branch after discussion and review."
        },
        {
          "term": "continuous integration",
          "meaning": "Continuous integration runs automated checks as changes are shared."
        },
        {
          "term": "commit subject",
          "meaning": "A commit subject is the first line of its message."
        },
        {
          "term": "squash merge",
          "meaning": "A squash merge combines the proposed changes into one new target commit."
        },
        {
          "term": "merge commit",
          "meaning": "A merge commit records the joining of histories."
        },
        {
          "term": "rebase merge",
          "meaning": "A rebase merge copies branch commits onto the target without adding a merge commit."
        }
      ],
      "examples": [
        {
          "title": "Compare vague and useful subjects",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T12:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T12:00:00Z', GIT_CONFIG_COUNT: '0', GIT_ATTR_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0' }; if (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\ntry {\ngit('init', '-b', 'main');\ngit('commit', '--allow-empty', '-m', 'stuff');\ngit('commit', '--allow-empty', '-m', 'Add empty-state message');\nconsole.log(git('log', '--reverse', '--format=%s'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary-folder, and path helpers to isolate the demonstration.",
            "Step 2: Import the helper that runs real Git commands without a shell.",
            "Step 3: Create a fresh temporary folder so existing project files stay untouched.",
            "Step 4: Ignore global and system configuration and fix commit times; use NUL because Windows Git cannot read Node’s null-device spelling.",
            "Step 5: Run Git inside the temporary folder with a fixed identity, stable line endings, and captured diagnostic output.",
            "Step 6: Begin a protected block so cleanup also runs if a command fails.",
            "Step 7: Start an empty repository with main as its initial branch.",
            "Step 8: Save a vague subject to show how little context it gives a reviewer.",
            "Step 9: Save a specific imperative subject that states the purpose.",
            "Step 10: Print the subjects in creation order so their clarity can be compared.",
            "Step 11: Remove the temporary folder and every repository created inside it.",
            "Step 12: The output is \"stuff\\nAdd empty-state message\"; each \\n separates printed lines."
          ],
          "output": "stuff\nAdd empty-state message"
        },
        {
          "title": "Inspect a focused review branch",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T12:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T12:00:00Z', GIT_CONFIG_COUNT: '0', GIT_ATTR_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0' }; if (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\ntry {\ngit('init', '-b', 'main');\ngit('commit', '--allow-empty', '-m', 'Start history'); git('switch', '-c', 'feature');\nfs.writeFileSync(path.join(root, 'message.txt'), 'No items yet\\n'); git('add', 'message.txt');\ngit('commit', '-m', 'Add empty-state message', '-m', 'Explain why the list is empty instead of leaving a blank page.');\nfs.writeFileSync(path.join(root, 'hint.txt'), 'Add your first item\\n'); git('add', 'hint.txt');\ngit('commit', '-m', 'Add next-step hint');\nconsole.log(git('rev-list', '--count', 'main..feature'));\nconsole.log(git('log', '--reverse', '--format=%s', 'main..feature'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary-folder, and path helpers to isolate the demonstration.",
            "Step 2: Import the helper that runs real Git commands without a shell.",
            "Step 3: Create a fresh temporary folder so existing project files stay untouched.",
            "Step 4: Ignore global and system configuration and fix commit times; use NUL because Windows Git cannot read Node’s null-device spelling.",
            "Step 5: Run Git inside the temporary folder with a fixed identity, stable line endings, and captured diagnostic output.",
            "Step 6: Begin a protected block so cleanup also runs if a command fails.",
            "Step 7: Start an empty repository with main as its initial branch.",
            "Step 8: Create a shared starting commit and switch to a focused feature branch.",
            "Step 9: Write an empty-state message and select that file for the next commit.",
            "Step 10: Save a short imperative subject and a separate body explaining why the change helps.",
            "Step 11: Prepare a related next-step hint as a second focused change.",
            "Step 12: Record the related change with another specific subject.",
            "Step 13: Count the commits present on feature but absent from main.",
            "Step 14: Print the proposed subjects in creation order for a local review preview.",
            "Step 15: Remove the temporary folder and every repository created inside it.",
            "Step 16: The output is \"2\\nAdd empty-state message\\nAdd next-step hint\"; each \\n separates printed lines."
          ],
          "output": "2\nAdd empty-state message\nAdd next-step hint"
        }
      ],
      "keyPoints": [
        "A PR is a hosting feature, not a Git command.",
        "Keep one clear purpose per PR.",
        "Describe what changed, why, and how to test.",
        "Use short imperative commit subjects and explain reasons in the body.",
        "Understand how the merge choice changes history.",
        "Configured CI checks run on PR updates and support human review."
      ],
      "commonMistakes": [
        "Mixing several unrelated changes into one large PR.",
        "Writing commit subjects that reveal no purpose.",
        "Assuming passing checks replace careful review.",
        "Treating a review question as a personal criticism."
      ],
      "links": [
        {
          "title": "Pull requests - GitHub Docs",
          "url": "https://docs.github.com/en/pull-requests/reference/pull-requests",
          "kind": "article",
          "language": "English",
          "why": "Introduces the discussion, commits, checks, and changed-file views."
        }
      ]
    },
    {
      "topicId": "git-branch-strategies",
      "summary": "A branching strategy sets team rules for sharing and releasing changes. Short branches and frequent checks help changes meet safely.",
      "explanation": [
        {
          "heading": "Agree on a shared route",
          "points": [
            "Think of a shared road with short side streets for temporary work. A branching strategy says when changes leave and rejoin that road.",
            "Feature branches hold one focused change away from main. Start them from an updated main, keep them short, and merge after review.",
            "Use names such as feature/empty-state so teammates can guess the purpose. Naming is a team convention; the slash gives no special merging behavior.",
            "Long-lived branches collect differences while main keeps changing. Bringing them together later means understanding more competing edits and decisions at the same time."
          ]
        },
        {
          "heading": "Bring changes together often",
          "points": [
            "Trunk-based development means integrating small changes into the main shared branch frequently. It can use direct commits or very short reviewed branches.",
            "A feature flag is a switch in code that hides unfinished behavior. It lets small changes reach main before users see the feature.",
            "Flags still need tests for the relevant enabled and disabled behavior. Remove temporary flags after rollout so old choices do not confuse later work.",
            "Protecting main means enforcing rules before updates are accepted. Required reviews and passing checks help keep frequent integration compatible with a usable main."
          ]
        },
        {
          "heading": "Separate releases only when needed",
          "points": [
            "A release branch holds work for a particular shipped version. It lets a team fix that version while main moves toward future changes.",
            "Move relevant release fixes back into main too, using the team’s agreed process. Otherwise the next release can accidentally bring back an old bug.",
            "Git Flow is an older, heavier strategy using develop, release, and hotfix branches. A hotfix branch carries an urgent repair for released behavior.",
            "Each additional maintained branch adds coordination work and more places to track fixes. Give every long-lived branch an owner and a clear end condition."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "For a small team, choose short feature branches and prompt reviews as a simple starting point. Add branch types only for clear needs.",
            "For a team maintaining many released versions, consider release branches with explicit support periods. Many deployments alone do not require a complicated branch structure.",
            "For a service deployed from main, consider trunk-based work with strong checks and feature flags. Keep main ready for the next deployment.",
            "An interview rule of thumb is to integrate early and minimize time apart. The examples show short feature names and a separate release branch."
          ]
        }
      ],
      "terms": [
        {
          "term": "branching strategy",
          "meaning": "A branching strategy is a team agreement about creating, joining, and releasing branches."
        },
        {
          "term": "feature branch",
          "meaning": "A feature branch holds a focused change before it joins the shared branch."
        },
        {
          "term": "trunk-based development",
          "meaning": "Trunk-based development integrates small changes into the main shared branch frequently."
        },
        {
          "term": "feature flag",
          "meaning": "A feature flag is a code switch that controls whether behavior is visible."
        },
        {
          "term": "release branch",
          "meaning": "A release branch holds changes for a particular version being shipped or supported."
        },
        {
          "term": "hotfix branch",
          "meaning": "A hotfix branch carries an urgent repair for released behavior."
        }
      ],
      "examples": [
        {
          "title": "Name a short feature branch",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T12:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T12:00:00Z', GIT_CONFIG_COUNT: '0', GIT_ATTR_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0' }; if (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\ntry {\ngit('init', '-b', 'main');\ngit('commit', '--allow-empty', '-m', 'Start history');\ngit('switch', '-c', 'feature/empty-state');\nconsole.log(git('branch', '--show-current'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary-folder, and path helpers to isolate the demonstration.",
            "Step 2: Import the helper that runs real Git commands without a shell.",
            "Step 3: Create a fresh temporary folder so existing project files stay untouched.",
            "Step 4: Ignore global and system configuration and fix commit times; use NUL because Windows Git cannot read Node’s null-device spelling.",
            "Step 5: Run Git inside the temporary folder with a fixed identity, stable line endings, and captured diagnostic output.",
            "Step 6: Begin a protected block so cleanup also runs if a command fails.",
            "Step 7: Start an empty repository with main as its initial branch.",
            "Step 8: Create an initial commit so branches can share a starting point.",
            "Step 9: Create and switch to a branch whose name describes one focused change.",
            "Step 10: Print the selected feature branch name.",
            "Step 11: Remove the temporary folder and every repository created inside it.",
            "Step 12: The output is \"feature/empty-state\"; each \\n separates printed lines."
          ],
          "output": "feature/empty-state"
        },
        {
          "title": "Keep a release separate from new work",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T12:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T12:00:00Z', GIT_CONFIG_COUNT: '0', GIT_ATTR_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0' }; if (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\ntry {\ngit('init', '-b', 'main');\ngit('commit', '--allow-empty', '-m', 'Start history');\ngit('branch', 'release/1');\ngit('switch', '-c', 'feature/search'); git('commit', '--allow-empty', '-m', 'Add search outline');\ngit('switch', 'main'); git('merge', '--ff-only', 'feature/search');\ngit('branch', '-d', 'feature/search');\nconsole.log(git('branch', '--sort=refname', '--format=%(refname:short)'));\nconsole.log(git('log', '-n', '1', '--format=%s', 'release/1')); console.log(git('log', '-n', '1', '--format=%s', 'main'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary-folder, and path helpers to isolate the demonstration.",
            "Step 2: Import the helper that runs real Git commands without a shell.",
            "Step 3: Create a fresh temporary folder so existing project files stay untouched.",
            "Step 4: Ignore global and system configuration and fix commit times; use NUL because Windows Git cannot read Node’s null-device spelling.",
            "Step 5: Run Git inside the temporary folder with a fixed identity, stable line endings, and captured diagnostic output.",
            "Step 6: Begin a protected block so cleanup also runs if a command fails.",
            "Step 7: Start an empty repository with main as its initial branch.",
            "Step 8: Save a common starting point for the branches.",
            "Step 9: Create a branch that can hold fixes for a separately maintained version.",
            "Step 10: Create a short feature branch and save a placeholder change for its planned work.",
            "Step 11: Bring the feature commit into main by advancing main directly.",
            "Step 12: Delete the merged temporary branch so finished work does not leave stale branch names.",
            "Step 13: Print the remaining branch names in a fixed alphabetical order.",
            "Step 14: Show that the release branch keeps its starting snapshot while main includes the newer work.",
            "Step 15: Remove the temporary folder and every repository created inside it.",
            "Step 16: The output is \"main\\nrelease/1\\nStart history\\nAdd search outline\"; each \\n separates printed lines."
          ],
          "output": "main\nrelease/1\nStart history\nAdd search outline"
        }
      ],
      "keyPoints": [
        "Keep feature branches short and focused.",
        "Trunk-based work integrates small changes frequently.",
        "Feature flags can hide unfinished behavior on main.",
        "Required reviews and passing checks help protect main.",
        "Release branches suit separately maintained versions.",
        "Choose a strategy based on release needs and integration speed."
      ],
      "commonMistakes": [
        "Keeping a feature branch separate for weeks without integrating changes.",
        "Adding a complex branch model before the team needs it.",
        "Fixing a release branch without carrying the fix into main.",
        "Leaving temporary feature flags in place indefinitely."
      ],
      "links": [
        {
          "title": "Git - Branching Workflows",
          "url": "https://git-scm.com/book/en/v2/Git-Branching-Branching-Workflows",
          "kind": "article",
          "language": "English",
          "why": "Explains temporary topic branches and longer-lived lines of work."
        }
      ]
    },
    {
      "topicId": "git-undoing",
      "summary": "Choose an undo command based on where the change lives and whether others already share it. Some commands discard work or replace history.",
      "syntax": [
        {
          "title": "Shell commands: restore and amend",
          "language": "javascript",
          "code": "const discard = 'git restore <file>';\nconst unstage = 'git restore --staged <file>';\nconst replaceLast = 'git commit --amend -m \"Improve message\"';",
          "parts": [
            {
              "part": "<file>",
              "meaning": "Replace this placeholder with the file you intend to change."
            },
            {
              "part": "--staged",
              "meaning": "Restores the staging area from HEAD while keeping working files."
            },
            {
              "part": "--amend",
              "meaning": "Creates a replacement for the last commit."
            }
          ]
        },
        {
          "title": "Shell commands: move a branch back",
          "language": "javascript",
          "code": "const staged = 'git reset --soft HEAD~1';\nconst unstaged = 'git reset --mixed HEAD~1';\nconst discard = 'git reset --hard HEAD~1';",
          "parts": [
            {
              "part": "HEAD~1",
              "meaning": "Selects the first parent of the current commit."
            },
            {
              "part": "--soft",
              "meaning": "Moves the branch while keeping the staging area and working files."
            },
            {
              "part": "--mixed",
              "meaning": "Moves the branch and resets staging while keeping working files."
            },
            {
              "part": "--hard",
              "meaning": "Moves the branch and resets staging and tracked working files, discarding changes."
            }
          ]
        },
        {
          "title": "Shell command: undo with a new commit",
          "language": "javascript",
          "code": "const undoShared = 'git revert <commit>';\nconst undoLatest = 'git revert HEAD';",
          "parts": [
            {
              "part": "git revert",
              "meaning": "Creates a new commit that reverses the selected commit’s changes."
            },
            {
              "part": "<commit>",
              "meaning": "Replace this placeholder with the commit you want to reverse."
            },
            {
              "part": "HEAD",
              "meaning": "Names the currently checked-out commit."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Find the layer first",
          "points": [
            "Think of drafting a letter, choosing pages for an envelope, and filing a copy. Each stage needs a different kind of undo.",
            "The working tree contains your editable project files. The staging area, also called the index, holds the content selected for the next commit.",
            "HEAD names the currently checked-out commit, usually through your current branch rather than a separate copy of your project files. Undo commands can change files, staged content, branch position, or several of these together in one operation.",
            "Start by checking git status --short and the recent subjects. Decide whether you want to keep the actual edits before choosing any undo command."
          ]
        },
        {
          "heading": "Restore files or unstage edits",
          "points": [
            "The command git restore <file> normally copies the staged version into the working file. It discards unstaged edits in that tracked file immediately.",
            "If you already staged some edits, restoring the working file keeps those staged edits. It does not always return the file to its last commit.",
            "The command git restore --staged <file> copies the HEAD version into staging. Your working file stays unchanged, so you can select the edits again.",
            "The first example stages a change, unstages it, and then discards it. Like removing a letter page from the envelope, unstaging keeps the draft available."
          ]
        },
        {
          "heading": "Replace the latest private commit",
          "points": [
            "Amend means replacing the most recent commit with a new one that takes its place at the end of your branch. The command git commit --amend uses current staged content and your chosen message to build that replacement.",
            "Stage a forgotten file before amending when the snapshot needs a correction. If you only change the message, the replacement can keep identical file content.",
            "The replacement has a different identity, so collaborators still referring to the original commit will have another history. This matters even for message-only edits.",
            "Use amend only for commits you have not pushed under this beginner rule. For shared changes, make a follow-up commit instead of replacing someone else’s reference."
          ]
        },
        {
          "heading": "Move back with reset",
          "points": [
            "Reset can move your current branch to an earlier commit. In HEAD~1, the tilde selects the first parent, meaning one step back here.",
            "The command git reset --soft HEAD~1 moves the branch back but keeps staging and working files. The removed commit’s changes remain ready to commit.",
            "The command git reset --mixed HEAD~1 also resets staging to the earlier snapshot. It keeps working files, leaving the former changes available as unstaged edits.",
            "Mixed is the default reset mode. The command git reset --hard HEAD~1 also replaces tracked working files, discarding changes and possibly obstructing untracked files."
          ]
        },
        {
          "heading": "Undo shared work with revert",
          "points": [
            "Revert creates a new commit that reverses an earlier commit’s changes. The original remains in history, giving collaborators a normal forward update to fetch.",
            "The command git revert HEAD reverses the current commit. A conflict means competing edits need your decision; resolve the files before continuing the operation.",
            "Use revert for a mistaken change that others already share. Reset and amend rewrite the branch’s published story, so reserve them for unpushed commits.",
            "The second example keeps edits with soft reset, commits a correction, and reverts it. Reading the subjects shows the correction and its later reversal together."
          ]
        },
        {
          "heading": "Understand the hard-reset bug",
          "points": [
            "A common bug is using reset --hard to unstage a file. This also overwrites tracked working content, so an unfinished edit can disappear immediately.",
            "The reflog is a local record of movements of branch tips and HEAD inside this particular repository. It can help locate previously saved commits removed from the current branch’s visible history after an accidental reset.",
            "The reflog usually cannot recover edits that were never committed or otherwise saved. For those, look for editor history or backups without promising recovery.",
            "The third example shows a discarded draft, then fixes the workflow by unstaging safely. Commit or back up valuable work before experimenting with destructive commands."
          ]
        }
      ],
      "terms": [
        {
          "term": "working tree",
          "meaning": "The working tree contains the project files you edit."
        },
        {
          "term": "staging area",
          "meaning": "The staging area holds content selected for the next commit and is also called the index."
        },
        {
          "term": "HEAD",
          "meaning": "HEAD names the currently checked-out commit, usually through the current branch."
        },
        {
          "term": "amend",
          "meaning": "Amend replaces the latest commit with a new commit."
        },
        {
          "term": "revert",
          "meaning": "Revert adds a commit that reverses the changes from another commit."
        },
        {
          "term": "reflog",
          "meaning": "The reflog records local movements of branch tips and HEAD."
        }
      ],
      "examples": [
        {
          "title": "Unstage first, then discard deliberately",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T12:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T12:00:00Z', GIT_CONFIG_COUNT: '0', GIT_ATTR_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0' }; if (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\ntry {\ngit('init', '-b', 'main');\nfs.writeFileSync(path.join(root, 'note.txt'), 'saved\\n'); git('add', '.'); git('commit', '-m', 'Save note');\nfs.writeFileSync(path.join(root, 'note.txt'), 'draft\\n'); git('add', 'note.txt');\ngit('restore', '--staged', 'note.txt'); console.log(git('status', '--short'));\ngit('restore', 'note.txt'); console.log(fs.readFileSync(path.join(root, 'note.txt'), 'utf8').trimEnd());\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary-folder, and path helpers to isolate the demonstration.",
            "Step 2: Import the helper that runs real Git commands without a shell.",
            "Step 3: Create a fresh temporary folder so existing project files stay untouched.",
            "Step 4: Ignore global and system configuration and fix commit times; use NUL because Windows Git cannot read Node’s null-device spelling.",
            "Step 5: Run Git inside the temporary folder with a fixed identity, stable line endings, and captured diagnostic output.",
            "Step 6: Begin a protected block so cleanup also runs if a command fails.",
            "Step 7: Start an empty repository with main as its initial branch.",
            "Step 8: Create a tracked file and save its initial content.",
            "Step 9: Edit the file and select the draft for the next commit.",
            "Step 10: Unstage the draft without deleting it and print the leading-space unstaged status.",
            "Step 11: Deliberately discard the unstaged draft and print the original saved content.",
            "Step 12: Remove the temporary folder and every repository created inside it.",
            "Step 13: The output is \" M note.txt\\nsaved\"; each \\n separates printed lines."
          ],
          "output": " M note.txt\nsaved"
        },
        {
          "title": "Keep edits, amend a correction, then revert it",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T12:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T12:00:00Z', GIT_CONFIG_COUNT: '0', GIT_ATTR_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0' }; if (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\ntry {\ngit('init', '-b', 'main');\nfs.writeFileSync(path.join(root, 'note.txt'), 'base\\n'); git('add', '.'); git('commit', '-m', 'Save base');\nfs.writeFileSync(path.join(root, 'note.txt'), 'updated\\n'); git('add', '.'); git('commit', '-m', 'wip');\ngit('reset', '--soft', 'HEAD~1'); console.log(git('status', '--short'));\ngit('commit', '-m', 'Correct note'); git('commit', '--amend', '-m', 'Improve note');\ngit('revert', '--no-edit', 'HEAD');\nconsole.log(git('log', '--format=%s'));\nconsole.log(fs.readFileSync(path.join(root, 'note.txt'), 'utf8').trimEnd());\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary-folder, and path helpers to isolate the demonstration.",
            "Step 2: Import the helper that runs real Git commands without a shell.",
            "Step 3: Create a fresh temporary folder so existing project files stay untouched.",
            "Step 4: Ignore global and system configuration and fix commit times; use NUL because Windows Git cannot read Node’s null-device spelling.",
            "Step 5: Run Git inside the temporary folder with a fixed identity, stable line endings, and captured diagnostic output.",
            "Step 6: Begin a protected block so cleanup also runs if a command fails.",
            "Step 7: Start an empty repository with main as its initial branch.",
            "Step 8: Save the original file so later changes have a parent commit.",
            "Step 9: Record an updated version using a temporary message.",
            "Step 10: Move back one commit while keeping the updated version staged and print its status.",
            "Step 11: Commit the kept change and replace that private commit with a clearer subject.",
            "Step 12: Add a new commit that reverses the improved note without deleting its history.",
            "Step 13: Print the reversal, the amended subject, and the original subject newest first.",
            "Step 14: Print the restored base content after the reversal.",
            "Step 15: Remove the temporary folder and every repository created inside it.",
            "Step 16: The output is \"M  note.txt\\nRevert \\\"Improve note\\\"\\nImprove note\\nSave base\\nbase\"; each \\n separates printed lines."
          ],
          "output": "M  note.txt\nRevert \"Improve note\"\nImprove note\nSave base\nbase"
        },
        {
          "title": "Bug: hard reset deletes a draft; fix the next attempt",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T12:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T12:00:00Z', GIT_CONFIG_COUNT: '0', GIT_ATTR_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0' }; if (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\ntry {\ngit('init', '-b', 'main');\nfs.writeFileSync(path.join(root, 'note.txt'), 'saved\\n'); git('add', '.'); git('commit', '-m', 'Save note');\nfs.writeFileSync(path.join(root, 'note.txt'), 'lost draft\\n');\ngit('reset', '--hard', 'HEAD'); console.log(fs.readFileSync(path.join(root, 'note.txt'), 'utf8').trimEnd());\nfs.writeFileSync(path.join(root, 'note.txt'), 'kept draft\\n'); git('add', 'note.txt');\ngit('restore', '--staged', 'note.txt'); console.log(git('status', '--short'));\nconsole.log(fs.readFileSync(path.join(root, 'note.txt'), 'utf8').trimEnd());\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary-folder, and path helpers to isolate the demonstration.",
            "Step 2: Import the helper that runs real Git commands without a shell.",
            "Step 3: Create a fresh temporary folder so existing project files stay untouched.",
            "Step 4: Ignore global and system configuration and fix commit times; use NUL because Windows Git cannot read Node’s null-device spelling.",
            "Step 5: Run Git inside the temporary folder with a fixed identity, stable line endings, and captured diagnostic output.",
            "Step 6: Begin a protected block so cleanup also runs if a command fails.",
            "Step 7: Start an empty repository with main as its initial branch.",
            "Step 8: Create a committed version of the file before demonstrating the destructive mistake.",
            "Step 9: Create an unfinished tracked-file edit that has never been committed.",
            "Step 10: Demonstrate the bug by discarding the draft and printing the saved content that replaces it.",
            "Step 11: Create a new draft and stage it to demonstrate a safer next attempt.",
            "Step 12: Fix the unstaging workflow by keeping the draft and printing its unstaged status.",
            "Step 13: Print the new surviving draft; this does not recover the previously lost uncommitted text.",
            "Step 14: Remove the temporary folder and every repository created inside it.",
            "Step 15: The output is \"saved\\n M note.txt\\nkept draft\"; each \\n separates printed lines."
          ],
          "output": "saved\n M note.txt\nkept draft"
        }
      ],
      "keyPoints": [
        "Restore normally discards unstaged edits using the staged version.",
        "Restore --staged unstages content while keeping working files.",
        "Amend replaces the last commit.",
        "Soft reset keeps staging; mixed reset keeps edits unstaged.",
        "Hard reset discards changes; inspect and save work first.",
        "Use revert for shared history and keep reset or amend to unpushed commits."
      ],
      "commonMistakes": [
        "Using reset --hard when the intention was only to unstage edits.",
        "Amending a published commit without considering collaborators.",
        "Assuming restore always copies from the latest commit.",
        "Expecting the reflog to recover every never-committed edit."
      ],
      "links": [
        {
          "title": "Git - Undoing Things",
          "url": "https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things",
          "kind": "article",
          "language": "English",
          "why": "Separates amending, unstaging, and discarding changes with concrete examples."
        }
      ]
    },
    {
      "topicId": "git-history",
      "summary": "History commands show what changed and help explain why. Choose between saved history, staged edits, and working edits before comparing anything.",
      "syntax": [
        {
          "title": "Shell commands: filter saved history",
          "language": "javascript",
          "code": "const compact = 'git log --oneline -n 5';\nconst subjects = 'git log --format=%s -n 5';\nconst filtered = 'git log --author=Test --since=2024-01-01 -- notes.txt';",
          "parts": [
            {
              "part": "--oneline",
              "meaning": "Shows an abbreviated commit identity and subject on one line."
            },
            {
              "part": "--format=%s",
              "meaning": "Prints only commit subjects."
            },
            {
              "part": "-n 5",
              "meaning": "Limits the list to five commits."
            },
            {
              "part": "--author=Test",
              "meaning": "Filters commits whose author matches Test."
            },
            {
              "part": "--since=2024-01-01",
              "meaning": "Limits history to commits newer than the supplied date."
            },
            {
              "part": "-- notes.txt",
              "meaning": "Limits history to the named file and separates it from options."
            }
          ]
        },
        {
          "title": "Shell commands: compare content",
          "language": "javascript",
          "code": "const unstaged = 'git diff';\nconst staged = 'git diff --staged';\nconst branches = 'git diff main..feature';",
          "parts": [
            {
              "part": "git diff",
              "meaning": "Compares working files against staged content."
            },
            {
              "part": "--staged",
              "meaning": "Compares staged content against HEAD."
            },
            {
              "part": "main..feature",
              "meaning": "Compares the endpoint snapshots of main and feature."
            }
          ]
        },
        {
          "title": "Shell commands: inspect a commit or line",
          "language": "javascript",
          "code": "const latest = 'git show HEAD';\nconst lines = 'git blame notes.txt';\nconst totals = 'git shortlog -s HEAD';",
          "parts": [
            {
              "part": "git show HEAD",
              "meaning": "Shows the current commit message and change details."
            },
            {
              "part": "git blame notes.txt",
              "meaning": "Shows the last responsible commit and author for each current line."
            },
            {
              "part": "git shortlog -s HEAD",
              "meaning": "Summarizes commit counts by author for history reachable from HEAD."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Read the saved story",
          "points": [
            "Think of history as a project diary whose entries include saved changes. Reading the entry titles first helps you decide which change deserves attention.",
            "The command git log lists commits, normally newest first. The --oneline option combines an abbreviated commit identity and its subject on one line.",
            "Use git log --format=%s when you only need subjects. Add -n 3 to inspect three recent entries without scrolling through the full story.",
            "The --author option filters by the person recorded as making the change. The --since option filters by time; neither option explains the reason itself."
          ]
        },
        {
          "heading": "Narrow the question",
          "points": [
            "Use git log -- <file> to focus on one file. A revision names a saved history point; double dash separates paths from revisions.",
            "The command git show HEAD shows the current commit message and its change details. To read saved file content instead, use git show HEAD:<file>.",
            "A diff is a comparison showing changes between two versions. Start by deciding which two versions answer your question before choosing a diff command.",
            "Plain git diff compares working files against staging. The command git diff --staged compares staging against HEAD, helping you review the next commit."
          ]
        },
        {
          "heading": "Compare branches and understand lines",
          "points": [
            "The command git diff main..feature compares the two branch endpoint snapshots. In diff, the two dots do not mean a list of unique commits.",
            "By contrast, git log main..feature selects commits reachable from feature but absent from main. Similar-looking notation can answer different questions in different commands.",
            "The command git blame <file> attributes each current line to its last responsible commit and author. Use it to find context, rather than assign fault.",
            "Blame can identify a formatting change instead of the original reasoning. Follow the associated history and read surrounding changes before drawing a conclusion."
          ]
        },
        {
          "heading": "Find patterns and regressions",
          "points": [
            "The command git shortlog -s HEAD summarizes commit counts by author. Counts describe recorded activity, rather than effort, usefulness, or ownership of every line.",
            "Bisect is a search that repeatedly tests a midpoint between known good and bad commits. The command git bisect helps narrow down a regression.",
            "The first example prints diary-like subjects and reads the latest saved file. The second separates staged and unstaged changes before inspecting line text.",
            "Use subjects and file contents when comparing these examples across runs. Raw log, show, and blame output can include identities and dates that vary."
          ]
        }
      ],
      "terms": [
        {
          "term": "diff",
          "meaning": "A diff compares two versions and shows their changed content."
        },
        {
          "term": "revision",
          "meaning": "A revision is a saved point in history selected by a name or expression."
        },
        {
          "term": "blame",
          "meaning": "Blame attributes current file lines to the commits and authors that last changed them."
        },
        {
          "term": "bisect",
          "meaning": "Bisect tests points between known good and bad commits to find a breaking change."
        }
      ],
      "examples": [
        {
          "title": "Read subjects and saved content",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T12:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T12:00:00Z', GIT_CONFIG_COUNT: '0', GIT_ATTR_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0' }; if (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\ntry {\ngit('init', '-b', 'main');\nfs.writeFileSync(path.join(root, 'note.txt'), 'first\\n'); git('add', '.'); git('commit', '-m', 'Add note');\nfs.writeFileSync(path.join(root, 'note.txt'), 'second\\n'); git('add', '.'); git('commit', '-m', 'Improve note');\nconsole.log(git('log', '-n', '2', '--format=%s', '--', 'note.txt'));\nconsole.log(git('show', 'HEAD:note.txt'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary-folder, and path helpers to isolate the demonstration.",
            "Step 2: Import the helper that runs real Git commands without a shell.",
            "Step 3: Create a fresh temporary folder so existing project files stay untouched.",
            "Step 4: Ignore global and system configuration and fix commit times; use NUL because Windows Git cannot read Node’s null-device spelling.",
            "Step 5: Run Git inside the temporary folder with a fixed identity, stable line endings, and captured diagnostic output.",
            "Step 6: Begin a protected block so cleanup also runs if a command fails.",
            "Step 7: Start an empty repository with main as its initial branch.",
            "Step 8: Save the first version of a small text file.",
            "Step 9: Save a second version with a subject describing the change.",
            "Step 10: Print the two subjects affecting this file in newest-first order.",
            "Step 11: Read the saved file directly from the current commit and print its text.",
            "Step 12: Remove the temporary folder and every repository created inside it.",
            "Step 13: The output is \"Improve note\\nAdd note\\nsecond\"; each \\n separates printed lines."
          ],
          "output": "Improve note\nAdd note\nsecond"
        },
        {
          "title": "Separate staged edits and trace line text",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst root = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: os.devNull, GIT_CONFIG_SYSTEM: os.devNull, GIT_AUTHOR_DATE: '2024-01-01T12:00:00Z', GIT_COMMITTER_DATE: '2024-01-01T12:00:00Z', GIT_CONFIG_COUNT: '0', GIT_ATTR_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0' }; if (process.platform === 'win32') env.GIT_CONFIG_GLOBAL = env.GIT_CONFIG_SYSTEM = 'NUL';\nconst git = (...args) => execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.test', '-c', 'core.autocrlf=false', '-c', 'commit.gpgsign=false', ...args], { cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();\ntry {\ngit('init', '-b', 'main');\nfs.writeFileSync(path.join(root, 'note.txt'), 'one\\n'); git('add', '.'); git('commit', '-m', 'Add note');\ngit('switch', '-c', 'feature'); fs.writeFileSync(path.join(root, 'note.txt'), 'two\\n'); git('add', '.');\ngit('commit', '-m', 'Improve note');\nfs.writeFileSync(path.join(root, 'note.txt'), 'three\\n'); git('add', 'note.txt');\nfs.writeFileSync(path.join(root, 'note.txt'), 'four\\n');\nconst changed = text => text.split('\\n').filter(line => /^[+-](?![+-])/.test(line)).length;\nconsole.log(changed(git('diff'))); console.log(changed(git('diff', '--staged')));\nconsole.log(changed(git('diff', 'main..feature')));\nconsole.log(git('show', 'HEAD:note.txt'));\nconsole.log(git('blame', '--line-porcelain', 'HEAD', '--', 'note.txt').split('\\n').filter(line => line.startsWith('\\t')).map(line => line.slice(1)).join('\\n'));\n} finally { fs.rmSync(root, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file, temporary-folder, and path helpers to isolate the demonstration.",
            "Step 2: Import the helper that runs real Git commands without a shell.",
            "Step 3: Create a fresh temporary folder so existing project files stay untouched.",
            "Step 4: Ignore global and system configuration and fix commit times; use NUL because Windows Git cannot read Node’s null-device spelling.",
            "Step 5: Run Git inside the temporary folder with a fixed identity, stable line endings, and captured diagnostic output.",
            "Step 6: Begin a protected block so cleanup also runs if a command fails.",
            "Step 7: Start an empty repository with main as its initial branch.",
            "Step 8: Save a one-line baseline for all later comparisons.",
            "Step 9: Create a feature branch and stage its new line.",
            "Step 10: Save the feature change so branch endpoints now differ.",
            "Step 11: Stage another edit without committing it.",
            "Step 12: Add a further working edit so staged and unstaged changes coexist.",
            "Step 13: Count added and removed content lines while excluding diff file headers.",
            "Step 14: Print changed-line counts for working-versus-staged and staged-versus-saved comparisons.",
            "Step 15: Print the changed-line count between the two saved branch endpoints.",
            "Step 16: Print the feature branch’s saved line rather than its staged or working edit.",
            "Step 17: Read blame for the saved file and print only content lines, removing all author and date metadata.",
            "Step 18: Remove the temporary folder and every repository created inside it.",
            "Step 19: The output is \"2\\n2\\n2\\ntwo\\ntwo\"; each \\n separates printed lines."
          ],
          "output": "2\n2\n2\ntwo\ntwo"
        }
      ],
      "keyPoints": [
        "Use log filters to narrow the history question.",
        "Format %s prints subjects without commit identities.",
        "Diff compares working files with staging; --staged compares staging with HEAD.",
        "Diff main..feature compares snapshots, while log main..feature selects commits.",
        "Show inspects a commit; blame helps trace individual lines.",
        "Bisect narrows a regression between known good and bad commits."
      ],
      "commonMistakes": [
        "Reading git diff and assuming it includes staged edits.",
        "Treating two-dot diff notation like two-dot log notation.",
        "Treating blame output as proof of who caused a bug.",
        "Using commit counts to judge the value of someone’s work."
      ],
      "links": [
        {
          "title": "Git - Viewing the Commit History",
          "url": "https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History",
          "kind": "article",
          "language": "English",
          "why": "Introduces readable log formats, file filters, and change inspection."
        }
      ]
    },
    {
      "topicId": "git-ignore-secrets",
      "summary": "Ignore rules keep local clutter out of future commits. Secrets need stronger care because saved history can keep exposing them.",
      "syntax": [
        {
          "title": "Shell commands for stopping tracking and checking ignore rules",
          "language": "javascript",
          "code": "const stopTracking = 'git rm --cached .env';\nconst explainRule = 'git check-ignore -v .env';",
          "parts": [
            {
              "part": "git rm --cached .env",
              "meaning": "Remove .env from the next snapshot while keeping the local file."
            },
            {
              "part": "git check-ignore -v .env",
              "meaning": "Show which ignore rule matches the untracked .env file."
            }
          ]
        },
        {
          "title": "Ignore file contents represented as a JavaScript string",
          "language": "javascript",
          "code": "const ignoreFile = `node_modules/\n.env\n*.log\n!keep.log\ndist/`;",
          "parts": [
            {
              "part": "node_modules/",
              "meaning": "Ignore dependency folders."
            },
            {
              "part": ".env",
              "meaning": "Ignore files named .env."
            },
            {
              "part": "*.log",
              "meaning": "Ignore names ending in .log."
            },
            {
              "part": "!keep.log",
              "meaning": "Allow keep.log after the broader log rule."
            },
            {
              "part": "dist/",
              "meaning": "Ignore generated output folders."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A gate before the next snapshot",
          "points": [
            "Think of .gitignore as a gate beside a shared notebook: it keeps unwanted loose pages from entering future snapshots.",
            "An untracked file has never entered the current saved project state; ignore rules usually hide it from normal status output.",
            "A tracked file already belongs to that state, so adding an ignore rule does not stop Git noticing its changes.",
            "Put shared rules in .gitignore at the project root, then save that file so teammates receive the same useful gate."
          ]
        },
        {
          "heading": "Read the patterns",
          "points": [
            "A pattern is a rule matching file names; node_modules/ and dist/ match folders containing installed dependencies and generated build output.",
            "The .env rule ignores that exact name; *.log uses a wildcard, where the star matches any characters within a name.",
            "Place !keep.log after *.log to allow that file again; the exclamation mark reverses a matching exclusion at this level.",
            "You cannot bring back a file inside an excluded parent folder without also allowing the parent; start with simple rules."
          ]
        },
        {
          "heading": "Stop tracking safely",
          "points": [
            "For an already saved .env file, git rm --cached .env removes its tracked entry while leaving the working file available.",
            "Save that removal together with the ignore rule; teammates then receive a snapshot without the file when they update.",
            "The old contents remain in earlier snapshots, so this removal changes future tracking rather than erasing the entire saved past.",
            "Use git check-ignore -v .env to see the matching file, line, and pattern; ordinary checks skip files already being tracked."
          ]
        },
        {
          "heading": "Handle secrets before cleanup",
          "points": [
            "A secret is a password or private access key; never commit real secrets or your private .env file to Git.",
            "If a secret enters any commit, treat it as leaked immediately, even when you have not intentionally shared the repository.",
            "Rotate it first: replace the password or key and disable the old value before spending time cleaning up saved files.",
            "History rewriting tools such as git-filter-repo can remove old contents, but coordinate cleanup because other copies may retain them."
          ]
        },
        {
          "heading": "Share safe instructions instead",
          "points": [
            "Commit .env.example with empty values or harmless placeholders, so another developer knows which settings to provide on their own machine.",
            "Review staged changes before saving: ignored files can still be added deliberately, and secrets can hide inside ordinary source files.",
            "The first example tests the notebook gate with harmless files; the second removes an already tracked placeholder while preserving its history.",
            "Run these examples with Node 22 or later; they use temporary repositories and remove their practice folders after printing stable results."
          ]
        }
      ],
      "terms": [
        {
          "term": "untracked file",
          "meaning": "A file outside the current tracked project state."
        },
        {
          "term": "tracked file",
          "meaning": "A file whose contents Git already records."
        },
        {
          "term": "pattern",
          "meaning": "A rule that matches file or folder names."
        },
        {
          "term": "wildcard",
          "meaning": "A symbol that matches variable text inside a pattern."
        },
        {
          "term": "secret",
          "meaning": "A private value that grants access."
        },
        {
          "term": "rotate",
          "meaning": "Replace a secret and disable its previous value."
        }
      ],
      "examples": [
        {
          "title": "Ignore one loose file",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs';\nimport os from 'node:os';\nimport path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ignore-'));\nconst nullDevice = process.platform === 'win32' ? 'NUL' : os.devNull;\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: nullDevice, GIT_CONFIG_SYSTEM: nullDevice, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nconst git = (...args) => execFileSync('git', args, { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\ngit('init', '-b', 'main');\nfs.writeFileSync(path.join(dir, '.gitignore'), '*.log\\n');\nfs.writeFileSync(path.join(dir, 'debug.log'), 'harmless');\nconsole.log(git('status', '--short'));\nfs.rmSync(dir, { recursive: true, force: true });",
          "walkthrough": [
            "Step 1: Load file helpers to create and remove the practice files.",
            "Step 2: Load the temporary directory and portable null device settings.",
            "Step 3: Load path helpers so directory names work across systems.",
            "Step 4: Load the helper that runs real Git commands.",
            "Step 5: Create a fresh practice directory outside your project.",
            "Step 6: Use the null device spelling accepted by Git on this operating system.",
            "Step 7: Ignore machine configuration and fix commit dates for repeatable runs.",
            "Step 8: Run Git inside the practice directory and capture its text without printing setup messages.",
            "Step 9: Start a repository with an explicit main branch.",
            "Step 10: Write a rule excluding log files from ordinary additions.",
            "Step 11: Create a harmless file that matches the rule.",
            "Step 12: Print only the visible untracked ignore file to show the log is hidden.",
            "Step 13: Remove the temporary repository after inspection.",
            "Step 14: The output is \"?? .gitignore\"."
          ],
          "output": "?? .gitignore"
        },
        {
          "title": "Remove a tracked placeholder and keep its history",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs';\nimport os from 'node:os';\nimport path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ignore-'));\nconst nullDevice = process.platform === 'win32' ? 'NUL' : os.devNull;\nconst env = { ...process.env, GIT_CONFIG_GLOBAL: nullDevice, GIT_CONFIG_SYSTEM: nullDevice, GIT_AUTHOR_DATE: '2025-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2025-01-01T00:00:00Z' };\nconst git = (...args) => execFileSync('git', args, { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\ngit('init', '-b', 'main');\nconst commit = message => git('-c', 'user.name=Test', '-c', 'user.email=test@example.test', 'commit', '-m', message);\nfs.writeFileSync(path.join(dir, '.env'), 'MODE=demo\\n');\ngit('add', '.env');\ncommit('Save placeholder');\nfs.writeFileSync(path.join(dir, '.gitignore'), 'node_modules/\\n.env\\n*.log\\n!keep.log\\ndist/\\n');\nconsole.log(git('ls-files', '.env'));\ngit('rm', '--cached', '.env');\nfs.writeFileSync(path.join(dir, '.env.example'), 'MODE=\\n');\ngit('add', '.gitignore', '.env.example');\ncommit('Keep local settings private');\nconsole.log(fs.readFileSync(path.join(dir, '.env'), 'utf8').trim());\nconsole.log(git('show', 'HEAD~1:.env'));\nconsole.log(git('log', '--format=%s'));\nfs.rmSync(dir, { recursive: true, force: true });",
          "walkthrough": [
            "Step 1: Load file helpers to create and remove the practice files.",
            "Step 2: Load the temporary directory and portable null device settings.",
            "Step 3: Load path helpers so directory names work across systems.",
            "Step 4: Load the helper that runs real Git commands.",
            "Step 5: Create a fresh practice directory outside your project.",
            "Step 6: Use the null device spelling accepted by Git on this operating system.",
            "Step 7: Ignore machine configuration and fix commit dates for repeatable runs.",
            "Step 8: Run Git inside the practice directory and capture its text without printing setup messages.",
            "Step 9: Start a repository with an explicit main branch.",
            "Step 10: Supply a local test identity on every commit without changing your machine configuration.",
            "Step 11: Create a harmless setting rather than a real secret.",
            "Step 12: Start tracking the setting to reproduce an accidental addition.",
            "Step 13: Save the tracked setting in the first snapshot.",
            "Step 14: Write the five shared rules, including the log exception.",
            "Step 15: Print the tracked name to prove the ignore rule alone did not remove it.",
            "Step 16: Remove the tracked entry while preserving the local setting.",
            "Step 17: Create a safe template for teammates to fill locally.",
            "Step 18: Prepare the shared rules and safe template for saving.",
            "Step 19: Save the removal, rules, and template together.",
            "Step 20: Print the remaining local setting to show it was not deleted.",
            "Step 21: Print the earlier file contents to demonstrate that history still contains them.",
            "Step 22: Print stable commit subjects in newest-first order.",
            "Step 23: Remove the entire temporary repository after the demonstration.",
            "Step 24: The output is \".env\", then \"MODE=demo\", then \"MODE=demo\", then \"Keep local settings private\", then \"Save placeholder\"."
          ],
          "output": ".env\nMODE=demo\nMODE=demo\nKeep local settings private\nSave placeholder"
        }
      ],
      "keyPoints": [
        "Ignore rules mainly affect untracked files.",
        "Use git rm --cached to stop tracking without deleting a local file.",
        "Rotate leaked secrets before cleanup.",
        "Later deletion does not erase older snapshots.",
        "Commit .env.example with safe placeholders."
      ],
      "commonMistakes": [
        "Adding .env to .gitignore after saving it and assuming tracking stopped.",
        "Deleting a secret without replacing the exposed password or key.",
        "Putting a real credential inside .env.example."
      ],
      "links": [
        {
          "title": "Pro Git: Recording Changes to the Repository",
          "url": "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository",
          "kind": "article",
          "language": "English",
          "why": "Explains tracked files and ignore patterns with small written examples."
        }
      ]
    },
    {
      "topicId": "git-stash-cherry-pick",
      "summary": "Stash puts unfinished edits aside for later. Cherry-pick copies a saved change onto the branch where you need it.",
      "syntax": [
        {
          "title": "Shell commands: save and restore unfinished edits",
          "language": "javascript",
          "code": "const save = 'git stash push -u';\nconst list = 'git stash list';\nconst restore = 'git stash pop';\nconst keep = 'git stash apply';",
          "parts": [
            {
              "part": "git stash push",
              "meaning": "Save unfinished tracked changes and clean the working folder."
            },
            {
              "part": "-u",
              "meaning": "Also save untracked files, which Git has not started tracking."
            },
            {
              "part": "git stash list",
              "meaning": "Show saved stash entries."
            },
            {
              "part": "git stash pop",
              "meaning": "Apply the newest entry and drop it only when application succeeds."
            },
            {
              "part": "git stash apply",
              "meaning": "Apply the newest entry while keeping the saved copy."
            }
          ]
        },
        {
          "title": "Shell commands: copy a saved change and handle conflicts",
          "language": "javascript",
          "code": "const copy = 'git cherry-pick <commit>';\nconst resume = 'git cherry-pick --continue';\nconst cancel = 'git cherry-pick --abort';",
          "parts": [
            {
              "part": "<commit>",
              "meaning": "Replace this placeholder with the identifier of the commit you want to copy."
            },
            {
              "part": "git cherry-pick",
              "meaning": "Apply the selected change onto the current branch and create a commit."
            },
            {
              "part": "--continue",
              "meaning": "Continue after fixing conflicting files and adding them with git add."
            },
            {
              "part": "--abort",
              "meaning": "Cancel the unfinished cherry-pick and return to its starting state."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Put unfinished work aside",
          "points": [
            "A stash is a temporary shelf for unfinished edits. Like clearing your desk, it lets you handle an urgent task without losing work.",
            "A commit is a saved project snapshot; a branch is a movable name for a line of commits. Stash handles edits before committing.",
            "git stash saves changes to tracked files and cleans the working folder. Add -u to include untracked files, which Git does not track yet.",
            "git stash list shows saved entries. apply restores changes and keeps the entry; pop removes it after success, but keeps it after conflicts."
          ]
        },
        {
          "heading": "Move a finished fix",
          "points": [
            "Cherry-pick copies one commit’s change onto your current branch, usually creating a new identifier. It does not move the original commit away.",
            "Use stash for an urgent branch switch; use git cherry-pick <commit> to copy a finished fix onto a release branch.",
            "A conflict means Git needs help combining edits. Fix the marked files, run git add, then cherry-pick --continue; --abort cancels the attempt.",
            "The example shelves draft edits, restores them, then discards those edits before copying a fix. Printed contents show the shelf being emptied."
          ]
        }
      ],
      "terms": [
        {
          "term": "stash",
          "meaning": "A stash saves unfinished changes locally for later use."
        },
        {
          "term": "branch",
          "meaning": "A branch names a line of commits and moves as you add commits."
        },
        {
          "term": "commit",
          "meaning": "A commit saves a project snapshot and its history information."
        },
        {
          "term": "cherry-pick",
          "meaning": "Cherry-pick applies a chosen commit’s change onto your current branch."
        }
      ],
      "examples": [
        {
          "title": "Shelf edits, then copy a fix",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs';\nimport os from 'node:os';\nimport path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst nullDevice = process.platform === 'win32' ? 'NUL' : os.devNull; const env = { ...process.env, GIT_CONFIG_GLOBAL: nullDevice, GIT_CONFIG_SYSTEM: nullDevice, GIT_AUTHOR_DATE: '2020-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2020-01-01T00:00:00Z' };\nconst git = (...args) => execFileSync('git', args, { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\ntry {\n  git('init', '-b', 'main'); git('config', 'user.name', 'Test'); git('config', 'user.email', 'test@example.test'); git('config', 'core.autocrlf', 'false');\n  fs.writeFileSync(path.join(dir, 'note.txt'), 'base'); git('add', '.'); git('commit', '-m', 'Start');\n  fs.writeFileSync(path.join(dir, 'note.txt'), 'draft'); git('stash', 'push'); console.log(fs.readFileSync(path.join(dir, 'note.txt'), 'utf8'));\n  git('stash', 'pop'); console.log(fs.readFileSync(path.join(dir, 'note.txt'), 'utf8')); git('restore', 'note.txt');\n  git('switch', '-c', 'fix'); fs.writeFileSync(path.join(dir, 'note.txt'), 'fixed'); git('add', '.'); git('commit', '-m', 'Fix note');\n  git('switch', 'main'); git('commit', '--allow-empty', '-m', 'Prepare release'); git('cherry-pick', 'fix'); console.log(fs.readFileSync(path.join(dir, 'note.txt'), 'utf8')); console.log(git('log', '-1', '--format=%s'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file tools to write sample files and remove the temporary folder.",
            "Step 2: Import operating system tools for its temporary directory and null device.",
            "Step 3: Import path tools so folder names work across operating systems.",
            "Step 4: Import the function that runs real Git commands without a shell.",
            "Step 5: Create a fresh temporary folder so the example leaves your project alone.",
            "Step 6: Use Windows’ NUL spelling or os.devNull elsewhere to ignore external Git settings; fix both dates for repeatable commits.",
            "Step 7: Make a Git helper that always uses this folder and environment and captures command messages.",
            "Step 8: Start a protected block so cleanup also runs if a command fails.",
            "Step 9: Create main, set a local test identity, and disable automatic line ending changes.",
            "Step 10: Write base, stage it with git add, and save the starting snapshot.",
            "Step 11: Replace base with draft, stash the unfinished edit, and print the restored base contents.",
            "Step 12: Pop the stash and print draft, then deliberately discard this sample edit with git restore.",
            "Step 13: Create the fix branch, write fixed, stage the file, and commit the fix.",
            "Step 14: Return to main, add an empty commit to make its history differ, copy the fix, and print contents and subject.",
            "Step 15: Always remove this example’s temporary repository.",
            "Step 16: Output: base, draft, fixed, Fix note."
          ],
          "output": "base\ndraft\nfixed\nFix note"
        }
      ],
      "keyPoints": [
        "Stash is local storage for unfinished edits.",
        "Use -u to include untracked files; ignored files still stay out.",
        "Apply keeps the saved entry; successful pop removes it.",
        "A conflicting pop keeps the stash entry.",
        "Cherry-pick copies changes and normally creates a new commit identifier.",
        "Check that the copied fix does not depend on other missing changes."
      ],
      "commonMistakes": [
        "Assuming a plain stash includes new untracked files.",
        "Running pop repeatedly after a conflict instead of inspecting and resolving it.",
        "Copying a fix without checking whether it needs earlier changes."
      ],
      "links": [
        {
          "title": "Stashing and Cleaning",
          "url": "https://git-scm.com/book/en/v2/Git-Tools-Stashing-and-Cleaning",
          "kind": "article",
          "language": "English",
          "why": "Shows saving and restoring unfinished edits with concrete commands."
        }
      ]
    },
    {
      "topicId": "git-tags-reflog",
      "summary": "Tags give saved versions readable names. The reflog helps you find recent commits after a branch moves or disappears.",
      "syntax": [
        {
          "title": "Shell commands: name and share a version",
          "language": "javascript",
          "code": "const lightweight = 'git tag v1.0.0';\nconst annotated = 'git tag -a v1.0.0 -m \"First release\"';\nconst list = 'git tag --list';\nconst share = 'git push origin v1.0.0';",
          "parts": [
            {
              "part": "git tag v1.0.0",
              "meaning": "Create a lightweight tag on the current commit."
            },
            {
              "part": "-a",
              "meaning": "Create an annotated tag instead; choose one tag creation command."
            },
            {
              "part": "-m \"First release\"",
              "meaning": "Store this message with the annotated tag."
            },
            {
              "part": "git tag --list",
              "meaning": "List local tag names."
            },
            {
              "part": "origin",
              "meaning": "The configured name of another repository used for sharing."
            },
            {
              "part": "git push origin v1.0.0",
              "meaning": "Send this specific tag to origin."
            }
          ]
        },
        {
          "title": "Shell commands: find and protect a lost commit",
          "language": "javascript",
          "code": "const inspect = 'git reflog';\nconst rescue = 'git branch rescue <commit-from-reflog>';",
          "parts": [
            {
              "part": "git reflog",
              "meaning": "Show locally recorded movements, including earlier positions of HEAD."
            },
            {
              "part": "rescue",
              "meaning": "Name the new branch that will keep the recovered commit reachable."
            },
            {
              "part": "<commit-from-reflog>",
              "meaning": "Replace this placeholder with the identifier you found in the reflog."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Name a saved version",
          "points": [
            "A tag is a name attached to one commit, like a label on a photo. Unlike a branch, it does not advance automatically.",
            "A lightweight tag stores a name pointing to a commit. An annotated tag adds a message and creator details with git tag -a -m.",
            "git tag --list shows local names. git push origin v1.0.0 sends that tag to origin, the named repository you share changes with.",
            "Semantic versioning uses major.minor.patch: incompatible changes, compatible features, compatible fixes. Hosted releases package versions built on tags; the example counts one photo label."
          ]
        },
        {
          "heading": "Find work after a mistake",
          "points": [
            "HEAD names your current position, usually through your branch. The reflog is a local movement record; git reflog shows where HEAD has been.",
            "git reset --hard moves the current branch and overwrites tracked files. It can discard unfinished changes, so inspect your work before using it.",
            "After a hard reset or branch deletion, find the old commit in HEAD’s reflog. git branch rescue <commit-from-reflog> gives it a safe name.",
            "Reflog entries expire and are not shared by pushing. The example rescues a committed fix after reset; uncommitted edits have no guaranteed recovery."
          ]
        }
      ],
      "terms": [
        {
          "term": "tag",
          "meaning": "A tag gives a specific saved point in history a readable name."
        },
        {
          "term": "semantic versioning",
          "meaning": "Semantic versioning describes compatibility with three numbers called major, minor, and patch."
        },
        {
          "term": "HEAD",
          "meaning": "HEAD identifies your current position in the repository."
        },
        {
          "term": "reflog",
          "meaning": "The reflog records recent local movements of references such as HEAD."
        }
      ],
      "examples": [
        {
          "title": "Tag a version and rescue a fix",
          "language": "javascript",
          "environment": "node",
          "code": "import fs from 'node:fs';\nimport os from 'node:os';\nimport path from 'node:path';\nimport { execFileSync } from 'node:child_process';\nconst dir = fs.mkdtempSync(path.join(os.tmpdir(), 'x-'));\nconst nullDevice = process.platform === 'win32' ? 'NUL' : os.devNull; const env = { ...process.env, GIT_CONFIG_GLOBAL: nullDevice, GIT_CONFIG_SYSTEM: nullDevice, GIT_AUTHOR_DATE: '2020-01-01T00:00:00Z', GIT_COMMITTER_DATE: '2020-01-01T00:00:00Z' };\nconst git = (...args) => execFileSync('git', args, { cwd: dir, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();\ntry {\n  git('init', '-b', 'main'); git('config', 'user.name', 'Test'); git('config', 'user.email', 'test@example.test'); git('config', 'core.autocrlf', 'false');\n  git('commit', '--allow-empty', '-m', 'Start');\n  git('tag', '-a', 'v1.0.0', '-m', 'First release');\n  git('commit', '--allow-empty', '-m', 'Save fix');\n  git('reset', '--hard', 'HEAD~1'); git('branch', 'rescue', 'HEAD@{1}');\n  console.log(git('tag', '--list').split('\\n').filter(Boolean).length); console.log(git('log', '-1', '--format=%s', 'rescue'));\n} finally { fs.rmSync(dir, { recursive: true, force: true }); }",
          "walkthrough": [
            "Step 1: Import file tools to write sample files and remove the temporary folder.",
            "Step 2: Import operating system tools for its temporary directory and null device.",
            "Step 3: Import path tools so folder names work across operating systems.",
            "Step 4: Import the function that runs real Git commands without a shell.",
            "Step 5: Create a fresh temporary folder so the example leaves your project alone.",
            "Step 6: Use Windows’ NUL spelling or os.devNull elsewhere to ignore external Git settings; fix both dates for repeatable commits.",
            "Step 7: Make a Git helper that always uses this folder and environment and captures command messages.",
            "Step 8: Start a protected block so cleanup also runs if a command fails.",
            "Step 9: Create main, set a local test identity, and disable automatic line ending changes.",
            "Step 10: Save an empty starting commit so the example needs no project files.",
            "Step 11: Attach an annotated version label and its message to the starting commit.",
            "Step 12: Save another empty commit that represents a finished fix.",
            "Step 13: Reset main to its parent; create rescue at HEAD’s immediately previous position recorded by the reflog.",
            "Step 14: Print the tag count and the subject of the rescued commit, without printing identifiers.",
            "Step 15: Always remove this example’s temporary repository.",
            "Step 16: Output: 1, Save fix."
          ],
          "output": "1\nSave fix"
        }
      ],
      "keyPoints": [
        "Tags normally stay on the same commit.",
        "Annotated tags store additional information and a message.",
        "Push a tag explicitly to share it.",
        "Major, minor, and patch describe compatibility changes.",
        "A rescue branch preserves a commit that you found in the reflog.",
        "The local reflog expires and does not replace a backup."
      ],
      "commonMistakes": [
        "Assuming an ordinary branch push always sends every tag.",
        "Using reset --hard before checking for unfinished work.",
        "Expecting the reflog to restore changes that were never committed or stashed."
      ],
      "links": [
        {
          "title": "Tagging",
          "url": "https://git-scm.com/book/en/v2/Git-Basics-Tagging",
          "kind": "article",
          "language": "English",
          "why": "Explains the two tag types, listing tags, and pushing specific tags."
        }
      ]
    },
    {
      "topicId": "gha-basics",
      "summary": "GitHub Actions is GitHub’s built-in automation for testing and releasing code. A saved recipe runs work when selected activity happens.",
      "syntax": [
        {
          "title": "Workflow file fragment represented as a JavaScript string",
          "language": "javascript",
          "code": "const workflow = `on: [push]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - run: npm test`;",
          "parts": [
            {
              "part": "on: [push]",
              "meaning": "Start after pushed updates."
            },
            {
              "part": "jobs:",
              "meaning": "Group the work into named jobs."
            },
            {
              "part": "runs-on: ubuntu-latest",
              "meaning": "Choose a hosted Linux runner."
            },
            {
              "part": "- run: npm test",
              "meaning": "Run the test command as one step."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "An automatic checklist",
          "points": [
            "Think of automation as a kitchen checklist: a new order starts several tasks, and each task follows smaller numbered instructions.",
            "Continuous integration, or CI, means merging small changes often and automatically testing each change so mistakes become visible while still small.",
            "Continuous delivery keeps tested code ready for release, with a person deciding when the prepared version should reach its users.",
            "Continuous deployment releases passing changes automatically; both delivery and deployment are called CD, so explain which meaning your team uses."
          ]
        },
        {
          "heading": "The saved recipe and its start signal",
          "points": [
            "A workflow is a saved automation recipe, written in YAML, a text format that uses indentation to show which settings belong together.",
            "Keep workflow files inside .github/workflows in the repository; saving an unrelated YAML file elsewhere does not make it an automation recipe.",
            "An event is activity that starts a workflow; push is one example, allowing checks after someone uploads changes to the repository.",
            "One repository can hold several workflows, so a quick test recipe and a slower release recipe can have different starting signals."
          ]
        },
        {
          "heading": "Jobs use workers",
          "points": [
            "A job is a named group of work inside the workflow; separate jobs can test code and prepare a release independently.",
            "A runner is the computer executing a job; a standard hosted ubuntu-latest runner gives each job a fresh Linux virtual machine.",
            "A virtual machine behaves like a separate computer created by software; its temporary files should not be treated as lasting storage.",
            "Self-hosted runners are computers you manage yourself; they are not automatically fresh machines, so their cleanup needs separate attention and care."
          ]
        },
        {
          "heading": "Steps follow an order",
          "points": [
            "A step is one instruction within a job; steps run in their listed order and share that job’s files and computer.",
            "An action is reusable automation selected with uses; a step with run instead executes a shell command such as npm test.",
            "Jobs may run in parallel by default, meaning at the same time when workers are available; listed order does not connect them.",
            "The needs setting names required earlier jobs; normally a dependent job waits for their success before starting its own ordered steps."
          ]
        },
        {
          "heading": "Read and budget the work",
          "points": [
            "Like the kitchen checklist, the first example has one task and one instruction; it prints their names and counts after reading YAML.",
            "The second example adds a release job needing tests, then prints the dependency and each job’s number of steps for inspection.",
            "Hosted usage has plan-dependent free allowances and limits; private repositories can consume included minutes, so check your account before expanding automation.",
            "Install yaml with npm install yaml before running these local examples; parsing their text reads the recipe without executing remote jobs."
          ]
        }
      ],
      "terms": [
        {
          "term": "workflow",
          "meaning": "A saved automation recipe containing jobs."
        },
        {
          "term": "event",
          "meaning": "Activity that starts a workflow."
        },
        {
          "term": "job",
          "meaning": "A named group of steps assigned to a runner."
        },
        {
          "term": "runner",
          "meaning": "A computer that executes a job."
        },
        {
          "term": "step",
          "meaning": "One ordered instruction within a job."
        },
        {
          "term": "action",
          "meaning": "Reusable automation selected by a uses setting."
        }
      ],
      "examples": [
        {
          "title": "Count one job and step",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst workflow = `name: Quick check\non: [push]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo ready`;\nconst doc = parse(workflow);\nconsole.log(doc.name);\nconsole.log(Object.keys(doc.jobs).join(', '));\nconsole.log(Object.keys(doc.jobs).length, doc.jobs.test.steps.length);",
          "walkthrough": [
            "Step 1: Load the YAML reader after installing the yaml package.",
            "Step 2: Begin a workflow string with a readable name.",
            "Step 3: Select pushed changes as the starting event.",
            "Step 4: Begin the map of jobs.",
            "Step 5: Name the single job test.",
            "Step 6: Select a hosted Linux worker for that job.",
            "Step 7: Begin the ordered instructions.",
            "Step 8: Add a shell instruction and finish the workflow text.",
            "Step 9: Convert the text into an object for local inspection.",
            "Step 10: Print the workflow name.",
            "Step 11: Print the job names in their stored order.",
            "Step 12: Print the job count followed by the instruction count.",
            "Step 13: The output is \"Quick check\", then \"test\", then \"1 1\"."
          ],
          "output": "Quick check\ntest\n1 1"
        },
        {
          "title": "Make release wait for tests",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst workflow = `name: Test and release\non: [push]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo tests\n  release:\n    needs: test\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo release`;\nconst doc = parse(workflow);\nconsole.log(Object.keys(doc.jobs).length);\nconsole.log('release waits for ' + doc.jobs.release.needs);\nfor (const [name, job] of Object.entries(doc.jobs)) console.log(name + ': ' + job.steps.length);",
          "walkthrough": [
            "Step 1: Load the parser so the recipe can be inspected locally.",
            "Step 2: Name the recipe inside its YAML string.",
            "Step 3: Select pushed updates.",
            "Step 4: Start the jobs map.",
            "Step 5: Define a test job.",
            "Step 6: Choose its worker type.",
            "Step 7: Start the test instructions.",
            "Step 8: Add a harmless placeholder command for this structural demonstration.",
            "Step 9: Define a separate release job.",
            "Step 10: Require successful completion of test before release.",
            "Step 11: Give release its own worker.",
            "Step 12: Start the release instructions.",
            "Step 13: Add its placeholder command and close the string.",
            "Step 14: Read the recipe without starting jobs.",
            "Step 15: Print the total number of jobs.",
            "Step 16: Print the explicit dependency.",
            "Step 17: Print instruction counts in the map’s stored order, without claiming that order schedules independent jobs.",
            "Step 18: The output is \"2\", then \"release waits for test\", then \"test: 1\", then \"release: 1\"."
          ],
          "output": "2\nrelease waits for test\ntest: 1\nrelease: 1"
        }
      ],
      "keyPoints": [
        "CI tests small changes frequently.",
        "Delivery prepares a release; deployment releases automatically.",
        "Workflows contain jobs, and jobs contain ordered steps.",
        "Standard hosted jobs receive fresh workers.",
        "Use needs when one job must wait for another."
      ],
      "commonMistakes": [
        "Assuming jobs wait because one appears below another in the file.",
        "Expecting files from one hosted job to appear automatically in another.",
        "Treating a locally parsed recipe as proof that its commands passed remotely."
      ],
      "links": [
        {
          "title": "Understanding GitHub Actions",
          "url": "https://docs.github.com/en/actions/get-started/understand-github-actions",
          "kind": "article",
          "language": "English",
          "why": "Introduces the main pieces through a single written overview."
        }
      ]
    },
    {
      "topicId": "gha-workflow-file",
      "summary": "A workflow file connects events to jobs and ordered steps. Its spacing and keys decide what the automation actually runs.",
      "syntax": [
        {
          "title": "Workflow file fragment with a named command step",
          "language": "javascript",
          "code": "const workflow = `name: CI\n'on': [push]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - name: Test\n        run: npm test`;",
          "parts": [
            {
              "part": "name: CI",
              "meaning": "Give the workflow a readable label."
            },
            {
              "part": "'on': [push]",
              "meaning": "Choose pushed changes as the starting event."
            },
            {
              "part": "test:",
              "meaning": "Choose a job identifier used by other settings."
            },
            {
              "part": "- name: Test",
              "meaning": "Begin a step with a readable label."
            },
            {
              "part": "run: npm test",
              "meaning": "Execute the project test script."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Spacing builds a tree",
          "points": [
            "Read a workflow like labeled drawers: indentation places each setting inside a larger container, just as small drawers fit inside larger ones.",
            "YAML uses spaces for indentation; tabs are not valid indentation, and an extra space can move a setting into another container.",
            "A mapping is a set of key and value pairs; a list contains ordered items, each commonly introduced with a dash.",
            "The name key labels the workflow, while on selects events; jobs contains job identifiers, which are names you choose for later references."
          ]
        },
        {
          "heading": "Give each job its instructions",
          "points": [
            "Place runs-on inside a job to choose its runner; place steps beside runs-on to list the instructions for that same job.",
            "A step can have name for readable output and either uses for an action or run for commands, never both together.",
            "The with mapping passes inputs, meaning named settings, into an action; setup-node uses node-version to choose the Node version to install.",
            "Quote version values such as \"20.10\" to preserve their text; quoting the on key also avoids confusion in older YAML readers."
          ]
        },
        {
          "heading": "Build a small Node check",
          "points": [
            "Checkout copies the saved source into the runner; without that step, a fresh hosted worker does not already contain your project files.",
            "Next, setup-node selects Node 22; npm ci installs dependencies from the lockfile, the saved record of exact package choices for installation.",
            "Then npm test runs the test script defined by the project; this recipe assumes both that script and a matching lockfile exist.",
            "The larger example represents these four steps as text, then prints their commands and settings so you can inspect the intended structure."
          ]
        },
        {
          "heading": "Choose settings at the right level",
          "points": [
            "An environment variable is a named value available to running programs; env sets these values at workflow, job, or individual step level.",
            "A step value overrides a same-named job value, and a job value overrides a workflow value while that specific scope is active.",
            "Use working-directory on a run step to choose its folder; the folder must exist, and the choice does not move other steps.",
            "A shell reads command text; Linux defaults try Bash, falling back to sh, while Windows defaults use PowerShell for ordinary run steps."
          ]
        },
        {
          "heading": "Find misplaced drawers",
          "points": [
            "The first example mistakenly puts env at job level; valid YAML parses, but its placement affects every step in that job.",
            "The fix moves env under the intended step, matching the drawer comparison; another step then keeps the broader workflow’s original value.",
            "Parsing checks text structure, not every workflow rule; inspect the resulting object and confirm that each key lives under the intended parent.",
            "For repeatable command behavior, set shell explicitly when needed; each run step starts a new shell process, even within the same job."
          ]
        }
      ],
      "terms": [
        {
          "term": "mapping",
          "meaning": "A collection of keys with their values."
        },
        {
          "term": "list",
          "meaning": "An ordered sequence of items."
        },
        {
          "term": "input",
          "meaning": "A named setting supplied to an action."
        },
        {
          "term": "lockfile",
          "meaning": "A file recording package choices for repeatable installation."
        },
        {
          "term": "environment variable",
          "meaning": "A named value provided to a running program."
        },
        {
          "term": "shell",
          "meaning": "A program that reads and executes command text."
        }
      ],
      "examples": [
        {
          "title": "Fix valid YAML with env at the wrong level",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst workflow = `on: [push]\\njobs:\\n  test:\\n    runs-on: ubuntu-latest\\n    env: { MODE: demo }\\n    steps:\\n      - run: echo check`;\nconst broken = parse(workflow);\nconsole.log(Boolean(broken.jobs.test.env), Boolean(broken.jobs.test.steps[0].env));\nconst corrected = workflow.replace('    env: { MODE: demo }\\n', '').replace('      - run: echo check', '      - run: echo check\\n        env: { MODE: demo }');\nconst fixed = parse(corrected);\nconsole.log(Boolean(fixed.jobs.test.env), fixed.jobs.test.steps[0].env.MODE);",
          "walkthrough": [
            "Step 1: Load the reader for both versions of the text.",
            "Step 2: Place MODE on the job through indentation, accidentally applying it to every step.",
            "Step 3: Parse the valid text to inspect where the setting landed.",
            "Step 4: Print that the job has env while the step does not.",
            "Step 5: Move env underneath the intended step using eight leading spaces.",
            "Step 6: Parse the corrected drawer structure.",
            "Step 7: Print that the broad setting disappeared and the step now owns MODE.",
            "Step 8: The output is \"true false\", then \"false demo\"."
          ],
          "output": "true false\nfalse demo"
        },
        {
          "title": "Inspect a complete Node test recipe",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst workflow = `name: Node CI\n'on': [push]\nenv: { MODE: workflow }\njobs:\n  test:\n    runs-on: ubuntu-latest\n    env: { MODE: job }\n    steps:\n      - name: Checkout\n        uses: actions/checkout@v4\n      - name: Setup Node\n        uses: actions/setup-node@v4\n        with: { node-version: '22' }\n      - name: Install\n        run: npm ci\n      - name: Test\n        run: npm test\n        env: { MODE: step }\n        working-directory: .`;\nconst doc = parse(workflow);\nconsole.log(doc.name, doc.on[0], doc.jobs.test['runs-on']);\nconsole.log(doc.jobs.test.steps[1].with['node-version']);\nconsole.log(doc.jobs.test.steps.filter(step => step.run).map(step => step.run).join(' -> '));\nconsole.log(doc.env.MODE, doc.jobs.test.env.MODE, doc.jobs.test.steps[3].env.MODE);",
          "walkthrough": [
            "Step 1: Load the YAML parser.",
            "Step 2: Name the recipe.",
            "Step 3: Quote the event key and select pushes.",
            "Step 4: Set a default value for all jobs.",
            "Step 5: Start the job map.",
            "Step 6: Define the test job.",
            "Step 7: Choose a fresh hosted Linux worker.",
            "Step 8: Override the broader value during this job.",
            "Step 9: Start its ordered steps.",
            "Step 10: Name the step that obtains the source.",
            "Step 11: Select the checkout action at a known major version.",
            "Step 12: Name the runtime setup step.",
            "Step 13: Select the Node setup action.",
            "Step 14: Pass Node 22 as a quoted action input.",
            "Step 15: Name the dependency installation step.",
            "Step 16: Install the exact dependency tree from the lockfile.",
            "Step 17: Name the final check.",
            "Step 18: Run the project’s test script.",
            "Step 19: Override MODE only for this instruction.",
            "Step 20: Run from the project root and close the string.",
            "Step 21: Convert the recipe into locally inspectable values.",
            "Step 22: Print the name, event, and worker selection.",
            "Step 23: Print the chosen runtime version.",
            "Step 24: Print the installation and test commands in their stored order.",
            "Step 25: Print all three stored values to make the scope choices visible.",
            "Step 26: The output is \"Node CI push ubuntu-latest\", then \"22\", then \"npm ci -> npm test\", then \"workflow job step\"."
          ],
          "output": "Node CI push ubuntu-latest\n22\nnpm ci -> npm test\nworkflow job step"
        }
      ],
      "keyPoints": [
        "Indentation determines which object owns a setting.",
        "Use spaces for indentation and dashes for list items.",
        "A step selects either uses or run.",
        "Quote version numbers to keep them as strings.",
        "Narrower env settings override broader settings.",
        "Checkout, setup-node, npm ci, and npm test form a small Node CI recipe."
      ],
      "commonMistakes": [
        "Using tabs to indent a workflow.",
        "Putting with beside a job instead of inside its action step.",
        "Assuming a successful YAML parse proves every workflow setting is valid.",
        "Expecting a shell variable set in one run step to survive automatically in the next."
      ],
      "links": [
        {
          "title": "Building and testing Node.js",
          "url": "https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs",
          "kind": "article",
          "language": "English",
          "why": "Walks through source checkout, Node setup, dependency installation, and tests."
        }
      ]
    },
    {
      "topicId": "gha-triggers",
      "summary": "Triggers decide when a workflow starts. Filters narrow the starting events to the branches and files that need checks.",
      "syntax": [
        {
          "title": "Workflow file fragment with branch and path filters",
          "language": "javascript",
          "code": "const workflow = `on:\n  push:\n    branches: [main]\n    paths: ['src/**']\n  pull_request:\n    branches: [main]`;",
          "parts": [
            {
              "part": "branches: [main]",
              "meaning": "Require the pushed branch, or pull request destination branch, to match main."
            },
            {
              "part": "paths: ['src/**']",
              "meaning": "Require a matching changed path for this push event."
            }
          ]
        },
        {
          "title": "Workflow file fragment for manual and scheduled runs",
          "language": "javascript",
          "code": "const workflow = `on:\n  workflow_dispatch:\n    inputs:\n      target:\n        type: string\n        default: preview\n  schedule:\n    - cron: '15 2 * * *'`;",
          "parts": [
            {
              "part": "workflow_dispatch:",
              "meaning": "Allow a manual run."
            },
            {
              "part": "inputs:",
              "meaning": "Define values the person starting the run can supply."
            },
            {
              "part": "cron: '15 2 * * *'",
              "meaning": "Request a run daily at 02:15 UTC."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A doorbell with conditions",
          "points": [
            "Think of a trigger as a doorbell with a label: activity rings it, but only matching visitors should start the household checklist.",
            "A filter is a condition that narrows an event; branch filters select lines of development, while path filters select changed file names.",
            "The compact on: [push] list selects an event without extra settings; map form places settings such as branches underneath each selected event.",
            "If any configured event qualifies, the workflow can start; conditions under one event do not silently become conditions for every other event."
          ]
        },
        {
          "heading": "Compare uploaded and proposed changes",
          "points": [
            "A push event follows uploaded changes on a branch or tag; a tag is a saved name often marking a release.",
            "A pull_request event checks a proposed merge, usually against a temporary merge preview that combines the proposal with its destination branch.",
            "A pull request branch filter matches that destination branch, not the contributor’s source branch; this distinction often explains a missing check.",
            "By default, pull_request reacts to opening, reopening, and source updates; merging is not required before these proposed changes receive their tests."
          ]
        },
        {
          "heading": "Combine filters carefully",
          "points": [
            "Use branches to include matching branch names, or branches-ignore to exclude names; do not put both under the same event configuration.",
            "For push, tags selects matching tag names; when only branch filters are defined, tag pushes do not qualify for that workflow.",
            "With both branch and path filters, both must match; a matching branch alone cannot start checks for a change outside selected paths.",
            "Path filters inspect changed files and are not evaluated for tag pushes; read separate event settings rather than assuming one universal rule."
          ]
        },
        {
          "heading": "Start work manually or by time",
          "points": [
            "workflow_dispatch enables a manual run with inputs; define their types and defaults, and keep the workflow file on the default branch.",
            "A schedule uses cron, a five-field time pattern: minute, hour, day of month, month, and day of week; UTC is the default.",
            "In cron, a star means every allowed value; 15 2 * * * requests 02:15 UTC daily. Execution can be delayed.",
            "Scheduled workflows run from the default branch; workflow_call instead makes a workflow reusable so another workflow can call it with chosen inputs."
          ]
        },
        {
          "heading": "Debug the conditions separately",
          "points": [
            "The first helper checks exact branch names, like reading the doorbell label; it deliberately implements only the simple rules shown beside it.",
            "The second helper also checks a src/ prefix, then shows a wrongly named default branch preventing an otherwise relevant push from matching.",
            "Changing master to main fixes that mismatch; both helpers print decisions locally rather than claiming a remote run has actually been started.",
            "For real patterns, account for wildcards and event-specific behavior; these small helpers teach combined conditions without pretending to reproduce the entire service."
          ]
        }
      ],
      "terms": [
        {
          "term": "filter",
          "meaning": "A condition that narrows which events start work."
        },
        {
          "term": "tag",
          "meaning": "A saved name for a particular Git snapshot."
        },
        {
          "term": "pull request",
          "meaning": "A proposal to merge changes into a destination branch."
        },
        {
          "term": "merge preview",
          "meaning": "A temporary combination of proposed and destination changes used for checks."
        },
        {
          "term": "cron",
          "meaning": "A five-field pattern specifying scheduled times."
        },
        {
          "term": "UTC",
          "meaning": "A shared time standard that does not change for daylight saving."
        }
      ],
      "examples": [
        {
          "title": "Match one exact branch",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst workflow = `on:\\n  push:\\n    branches: [main]`;\nconst doc = parse(workflow);\nconst matches = event => event.name === 'push' && doc.on.push.branches.includes(event.branch);\nconsole.log(matches({ name: 'push', branch: 'main' }));\nconsole.log(matches({ name: 'push', branch: 'feature/login' }));",
          "walkthrough": [
            "Step 1: Load the reader for the event configuration.",
            "Step 2: Define one push event restricted to main.",
            "Step 3: Read the configuration into an object.",
            "Step 4: Require both the correct event and an exact allowed branch; wildcard patterns are outside this helper.",
            "Step 5: Print the decision for an allowed push.",
            "Step 6: Print the decision for a push to another branch.",
            "Step 7: The output is \"true\", then \"false\"."
          ],
          "output": "true\nfalse"
        },
        {
          "title": "Fix a branch mismatch while keeping the path condition",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst workflow = `on:\\n  push:\\n    branches: [master]\\n    paths: ['src/**']\\n  pull_request:\\n    branches: [main]`;\nconst doc = parse(workflow);\nconst matches = (rules, event) => {\n  const config = rules[event.name];\n  if (!config) return false;\n  const branch = event.name === 'pull_request' ? event.base : event.branch;\n  const branchOK = !config.branches || config.branches.includes(branch);\n  const pathOK = !config.paths || (config.paths.includes('src/**') && event.files.some(file => file.startsWith('src/')));\n  return branchOK && pathOK;\n};\nconst push = { name: 'push', branch: 'main', files: ['src/index.js'] };\nconsole.log(matches(doc.on, push));\ndoc.on.push.branches = ['main'];\nconsole.log(matches(doc.on, push));\nconsole.log(matches(doc.on, { ...push, files: ['README.md'] }));\nconsole.log(matches(doc.on, { name: 'pull_request', branch: 'feature/login', base: 'main', files: [] }));",
          "walkthrough": [
            "Step 1: Load the YAML reader.",
            "Step 2: Use a mistaken push branch and a separate pull request destination filter.",
            "Step 3: Read the two event settings.",
            "Step 4: Begin a helper limited to exact branches and the displayed src/** rule.",
            "Step 5: Choose only the configuration belonging to this event.",
            "Step 6: Reject events that were not configured.",
            "Step 7: Use the destination for proposals and the uploaded branch for pushes.",
            "Step 8: Accept an unrestricted branch or an exact included name.",
            "Step 9: For this specific pattern, require at least one changed file under src/.",
            "Step 10: Require both configured conditions to pass.",
            "Step 11: Finish the helper so it can inspect several events.",
            "Step 12: Represent a relevant source change pushed to the real main branch.",
            "Step 13: Print the false result caused by the mistaken branch name.",
            "Step 14: Fix the branch filter to match the actual default branch.",
            "Step 15: Print the now-matching source change.",
            "Step 16: Print rejection when only the branch matches.",
            "Step 17: Print acceptance of the proposal destination, without applying the push-only path condition.",
            "Step 18: The output is \"false\", then \"true\", then \"false\", then \"true\"."
          ],
          "output": "false\ntrue\nfalse\ntrue"
        }
      ],
      "keyPoints": [
        "Push checks uploaded changes; pull_request usually checks a merge preview.",
        "Pull request branch filters match the destination branch.",
        "Branch and path filters combine with AND.",
        "Manual inputs belong under workflow_dispatch.",
        "Scheduled cron times use five fields and default to UTC.",
        "workflow_call enables a reusable workflow."
      ],
      "commonMistakes": [
        "Filtering pull requests by their source branch when branches checks the destination.",
        "Combining branches and branches-ignore under the same event.",
        "Using a default branch name that does not exist in the repository.",
        "Reading cron hours as local time without configuring a timezone."
      ],
      "links": [
        {
          "title": "Triggering a workflow",
          "url": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow",
          "kind": "article",
          "language": "English",
          "why": "Shows event choices, filters, and manual inputs with written examples."
        }
      ]
    },
    {
      "topicId": "gha-jobs-matrix",
      "summary": "Jobs split automation into separate pieces of work. Dependencies, matrices and conditions control when those pieces run.",
      "syntax": [
        {
          "title": "Workflow file fragment: wait and check the branch",
          "language": "javascript",
          "code": "const workflow = `jobs:\n  deploy:\n    needs: test\n    if: github.ref == 'refs/heads/main'\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo deploy`;",
          "parts": [
            {
              "part": "needs: test",
              "meaning": "Wait for the test job to finish successfully."
            },
            {
              "part": "if: github.ref == 'refs/heads/main'",
              "meaning": "Allow this job only for the main branch reference."
            },
            {
              "part": "runs-on: ubuntu-latest",
              "meaning": "Choose a hosted Linux machine for this job."
            }
          ]
        },
        {
          "title": "Workflow file fragment: six test combinations",
          "language": "javascript",
          "code": "const workflow = `strategy:\n  fail-fast: false\n  matrix:\n    node: [22, 24, 26]\n    os: [ubuntu-latest, windows-latest]`;",
          "parts": [
            {
              "part": "fail-fast: false",
              "meaning": "Keep other matrix jobs running when one fails."
            },
            {
              "part": "node: [22, 24, 26]",
              "meaning": "Try three language versions."
            },
            {
              "part": "os: [ubuntu-latest, windows-latest]",
              "meaning": "Try both machine systems for every version."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Separate pieces of work",
          "points": [
            "A workflow is an automated recipe, and a job is one group of work inside it. Think of kitchen stations preparing one meal, each handling a separate task before the finished meal can leave.",
            "A runner is the machine that carries out a job. A step is one instruction inside that job, such as running tests.",
            "Separate jobs can run in parallel, meaning at the same time, by default. Available runners and account limits determine actual starting times.",
            "Writing test before deploy in the file does not make deploy wait. Like kitchen stations, jobs need explicit handoffs when order matters."
          ]
        },
        {
          "heading": "Make the handoff explicit",
          "points": [
            "The needs setting names prerequisite jobs, meaning jobs that must finish first. Use needs: test when deployment must wait for successful tests.",
            "A failed or skipped prerequisite normally skips jobs depending on it. That skip can continue through later jobs in the same chain.",
            "The first helper prints ready groups from needs, like kitchen stations ready for their next task. Names within each group have no promised start order, because separate available machines can take those jobs independently.",
            "An output is a named value a job passes onward. Read a declared value with needs.build.outputs.version; transfer files as saved bundles instead."
          ]
        },
        {
          "heading": "Repeat across combinations",
          "points": [
            "A matrix is a list of settings used to repeat a job. Three language versions across two operating systems create six separate jobs, each receiving its own chosen version and system settings.",
            "The exclude list removes matching combinations from that set. Remove one unsupported version and system pair without writing five separate job definitions yourself.",
            "The include list adds settings to compatible original combinations or adds another combination. It does not always mean one extra job per entry, because compatible additions can update combinations that already exist.",
            "The second helper removes one combination and adds one entirely new pair. Its six resulting jobs illustrate this narrow case of matrix expansion."
          ]
        },
        {
          "heading": "Choose work with conditions",
          "points": [
            "A condition is a true or false check written with if. A job condition controls the whole job before starting work; a step condition selects one instruction within an eligible job.",
            "The github.ref value identifies the triggering branch or tag, a named saved version. Compare it with refs/heads/main to select the main branch.",
            "The success() check requires successful earlier work; it is usually implicit. The failure() check selects failure handling after earlier work fails.",
            "The always() check evaluates true even during cancellation. Use it carefully for final reporting, because required deployment checks should still block unsafe releases."
          ]
        },
        {
          "heading": "Control failures and overlap",
          "points": [
            "The fail-fast setting defaults to true for a matrix. A failing job cancels queued and running siblings unless its failure is allowed, reducing time spent on a known failing change.",
            "The continue-on-error setting allows a failure without failing its wider result. At step level it protects the job; at job level, the workflow.",
            "A concurrency group limits overlapping work sharing a name. Set cancel-in-progress: true to cancel older running work when a newer run takes priority.",
            "Keep required tests strict, and allow failures only for clearly optional experiments. Otherwise a green result may hide the very problem deployment should catch."
          ]
        },
        {
          "heading": "Find the missing dependency",
          "points": [
            "A common bug puts a main-branch condition on deploy but omits needs. That condition selects a branch; it does not wait for tests, so untested changes could reach users before a failure appears.",
            "The third helper first shows test and deploy ready together. It then adds needs: test, moving deploy into a later group on main.",
            "The same helper removes deploy for a feature branch. It recognizes only the exact branch condition shown and assumes all selected jobs succeed.",
            "For an interview, describe ordering and selection separately. Use needs for required results, matrix for repeated settings, and if for choosing eligible work."
          ]
        }
      ],
      "terms": [
        {
          "term": "workflow",
          "meaning": "An automated recipe containing one or more jobs."
        },
        {
          "term": "job",
          "meaning": "A group of work assigned to a runner."
        },
        {
          "term": "runner",
          "meaning": "The machine that carries out a job."
        },
        {
          "term": "step",
          "meaning": "One instruction inside a job."
        },
        {
          "term": "needs",
          "meaning": "A setting naming jobs that must finish before another job can run."
        },
        {
          "term": "matrix",
          "meaning": "A set of values whose combinations repeat a job."
        }
      ],
      "examples": [
        {
          "title": "Two jobs with a clear handoff",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst workflow = `on: push\njobs:\n  test: { runs-on: ubuntu-latest, steps: [{ run: echo test }] }\n  deploy: { needs: test, runs-on: ubuntu-latest, steps: [{ run: echo deploy }] }`;\nconst jobs = parse(workflow).jobs;\nfunction order(jobs, done = []) {\n  if (done.length === Object.keys(jobs).length) return [];\n  const ready = Object.keys(jobs).filter(id => !done.includes(id) && [jobs[id].needs ?? []].flat().every(n => done.includes(n)));\n  if (!ready.length) throw new Error('Invalid dependency graph');\n  return [ready.join(' + '), ...order(jobs, [...done, ...ready])];\n}\nconsole.log(order(jobs).join(' -> '));",
          "walkthrough": [
            "Step 1: Import the YAML reader so the workflow text becomes JavaScript data.",
            "Step 2: Start the workflow string with a push trigger.",
            "Step 3: Open the job list inside the string.",
            "Step 4: Give test a runner and one illustrative command.",
            "Step 5: Make deploy require test, then close the workflow string.",
            "Step 6: Read the jobs from the parsed workflow.",
            "Step 7: Define a helper that tracks completed job names.",
            "Step 8: Stop when every job has been placed in a ready group.",
            "Step 9: Select unfinished jobs whose prerequisites are all completed.",
            "Step 10: Reject a dependency cycle or missing prerequisite instead of looping forever.",
            "Step 11: Add this ready group and calculate the remaining groups.",
            "Step 12: Print the groups in dependency order.",
            "Step 13: The output is exactly:\ntest -> deploy"
          ],
          "output": "test -> deploy"
        },
        {
          "title": "Count a matrix after removal and addition",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst workflow = `on: push\njobs:\n  test:\n    runs-on: ubuntu-latest\n    strategy:\n      fail-fast: false\n      matrix:\n        node: [22, 24, 26]\n        os: [ubuntu-latest, windows-latest]\n        exclude: [{ node: 22, os: windows-latest }]\n        include: [{ node: 24, os: macos-latest }]\n    steps: [{ run: echo test }]`;\nconst matrix = parse(workflow).jobs.test.strategy.matrix;\nfunction expand(m) {\n  const base = m.node.flatMap(node => m.os.map(os => ({ node, os })));\n  const kept = base.filter(pair => !m.exclude.some(rule => Object.entries(rule).every(([key, value]) => pair[key] === value)));\n  return [...kept, ...m.include];\n}\nconsole.log('base:', matrix.node.length * matrix.os.length);\nconsole.log('adjusted:', expand(matrix).length);",
          "walkthrough": [
            "Step 1: Import the YAML reader.",
            "Step 2: Start a workflow string triggered by a push.",
            "Step 3: Open its jobs.",
            "Step 4: Define the repeated test job.",
            "Step 5: Provide the illustrative job with a Linux runner.",
            "Step 6: Open the repetition settings.",
            "Step 7: Keep siblings running after a test failure.",
            "Step 8: Open the matrix values.",
            "Step 9: List three language versions.",
            "Step 10: List two operating systems.",
            "Step 11: Remove one specific version and system pair.",
            "Step 12: Add a pair using a system outside the original list.",
            "Step 13: Add an illustrative test command and close the string.",
            "Step 14: Extract the matrix settings.",
            "Step 15: Define expansion for this example, where every include entry is an entirely new pair.",
            "Step 16: Create all original version and system pairs.",
            "Step 17: Remove pairs matching every field in an exclusion.",
            "Step 18: Append the new pairs specified by this particular include list.",
            "Step 19: Print the original combination count.",
            "Step 20: Print the count after the removal and addition.",
            "Step 21: The output is exactly:\nbase: 6\nadjusted: 6"
          ],
          "output": "base: 6\nadjusted: 6"
        },
        {
          "title": "Bug: selecting main does not wait for tests",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst workflow = `on: push\njobs:\n  test: { runs-on: ubuntu-latest, steps: [{ run: echo test }] }\n  deploy:\n    if: github.ref == 'refs/heads/main'\n    runs-on: ubuntu-latest\n    steps: [{ run: echo deploy }]`;\nconst jobs = parse(workflow).jobs;\nfunction schedule(jobs, ref, done = []) {\n  const allowed = Object.keys(jobs).filter(id => !jobs[id].if || (jobs[id].if === \"github.ref == 'refs/heads/main'\" && ref === 'refs/heads/main'));\n  if (allowed.every(id => done.includes(id))) return [];\n  const ready = allowed.filter(id => !done.includes(id) && [jobs[id].needs ?? []].flat().every(n => done.includes(n)));\n  if (!ready.length) throw new Error('Blocked dependencies');\n  return [ready.join(' + '), ...schedule(jobs, ref, [...done, ...ready])];\n}\nconsole.log('bug:', schedule(jobs, 'refs/heads/main').join(' -> '));\njobs.deploy.needs = 'test';\nconsole.log('fixed main:', schedule(jobs, 'refs/heads/main').join(' -> '));\nconsole.log('feature:', schedule(jobs, 'refs/heads/feature').join(' -> '));",
          "walkthrough": [
            "Step 1: Import the YAML reader.",
            "Step 2: Start a workflow string.",
            "Step 3: Open its jobs.",
            "Step 4: Create an independent test job.",
            "Step 5: Create deploy without a prerequisite, which is the bug.",
            "Step 6: Allow deploy only for main.",
            "Step 7: Give deploy a runner.",
            "Step 8: Add its illustrative command and close the string.",
            "Step 9: Parse the jobs.",
            "Step 10: Define a small scheduler assuming successful jobs and recognizing only the exact condition shown.",
            "Step 11: Select unconditional jobs and jobs matching the supported main condition.",
            "Step 12: Stop after every eligible job has been scheduled.",
            "Step 13: Find eligible unfinished jobs whose prerequisites are complete.",
            "Step 14: Reject blocked prerequisites rather than looping.",
            "Step 15: Record this ready group and calculate later groups.",
            "Step 16: Print the faulty main schedule, where both jobs are ready together.",
            "Step 17: Fix deploy by requiring test.",
            "Step 18: Print main with the required handoff.",
            "Step 19: Print the feature schedule, which omits deploy.",
            "Step 20: The output is exactly:\nbug: test + deploy\nfixed main: test -> deploy\nfeature: test"
          ],
          "output": "bug: test + deploy\nfixed main: test -> deploy\nfeature: test"
        }
      ],
      "keyPoints": [
        "Independent jobs can run in parallel; file order does not order them.",
        "needs normally requires successful prerequisites.",
        "A matrix creates a job for each remaining combination.",
        "Job and step conditions select work at different levels.",
        "fail-fast cancels matrix siblings; continue-on-error allows selected failures.",
        "Concurrency controls overlapping work across runs or jobs."
      ],
      "commonMistakes": [
        "Putting deploy below tests and assuming that makes deployment wait.",
        "Assuming every include entry adds exactly one matrix job.",
        "Allowing required tests to fail with continue-on-error.",
        "Using always() on deployment and bypassing failed prerequisites."
      ],
      "links": [
        {
          "title": "Using jobs in a workflow",
          "url": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-jobs",
          "kind": "article",
          "language": "English",
          "why": "Short examples show how needs connects jobs."
        }
      ]
    },
    {
      "topicId": "gha-using-actions",
      "summary": "Actions are reusable steps that prepare code, install tools or save downloads. Choose trusted actions and give each one clear inputs.",
      "syntax": [
        {
          "title": "Workflow file fragment: prepare a Node job",
          "language": "javascript",
          "code": "const workflow = `steps:\n  - uses: actions/checkout@v4\n  - uses: actions/setup-node@v4\n    with:\n      node-version: \"22\"\n      cache: npm\n  - run: npm ci`;",
          "parts": [
            {
              "part": "uses: actions/checkout@v4",
              "meaning": "Run a particular major version of the checkout action."
            },
            {
              "part": "node-version: \"22\"",
              "meaning": "Choose the Node version used by later commands."
            },
            {
              "part": "cache: npm",
              "meaning": "Reuse downloaded npm packages when possible."
            },
            {
              "part": "run: npm ci",
              "meaning": "Install dependencies from the existing lockfile."
            }
          ]
        },
        {
          "title": "Workflow file fragment: name a dependency cache",
          "language": "javascript",
          "code": "const workflow = `steps:\n  - uses: actions/cache@v4\n    with:\n      path: ~/.npm\n      key: npm-\\${{ runner.os }}-\\${{ hashFiles('package-lock.json') }}\n      restore-keys: npm-\\${{ runner.os }}-`;",
          "parts": [
            {
              "part": "path: ~/.npm",
              "meaning": "Save the package download directory."
            },
            {
              "part": "hashFiles('package-lock.json')",
              "meaning": "Make the cache key depend on the lockfile contents."
            },
            {
              "part": "restore-keys",
              "meaning": "List fallback prefixes for finding an older compatible cache."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Reuse a prepared tool",
          "points": [
            "An action is a reusable step supplied by another repository, a stored project. Think of borrowing a labeled tool from a shared toolbox.",
            "The uses: owner/name@version form selects that tool and its version. A tag such as v4 is a movable label for released code.",
            "Pinning means selecting a specific version instead of an unspecified latest version. A full commit SHA, a saved change identifier, fixes the exact code.",
            "The marketplace is a catalog for finding actions. Check known authors, maintenance and source code, because borrowed tools run with your job access."
          ]
        },
        {
          "heading": "Prepare files and Node",
          "points": [
            "A fresh hosted runner has tools but no checked-out project files. The actions/checkout action copies your repository contents into its working folder.",
            "The actions/setup-node action selects Node using node-version. Later commands then use that version, rather than whatever the runner happened to provide already.",
            "The with mapping supplies inputs understood by an action. The env mapping supplies environment variables, named values available to a running process.",
            "The first example reads the tool labels and selected Node version. Like the toolbox comparison, uses identifies tools while with adjusts their settings."
          ]
        },
        {
          "heading": "Reuse downloads safely",
          "points": [
            "A cache stores reusable files to save later work. The cache: npm input reuses package downloads, but it does not install project dependencies.",
            "The actions/cache action offers explicit control through a key, the lookup label. Its restore-keys setting supplies fallback prefixes when no exact match exists.",
            "A lockfile records chosen dependency versions; a hash is a fingerprint of file contents. Including its hash changes the key when dependencies change.",
            "The second helper builds stable keys from tiny lockfile strings. It illustrates fingerprints, rather than reproducing the exact hashFiles algorithm used by workflows."
          ]
        },
        {
          "heading": "Keep installs repeatable",
          "points": [
            "CI means automatically checking changes before accepting them. Prefer npm ci there: it requires a lockfile and fails when dependency declarations disagree with it.",
            "The npm install command can update the lockfile while resolving packages. That is useful during development, when you intentionally change which dependencies are required.",
            "Keep npm ci after restoring a download cache, including a fallback match. The lockfile still controls installation, even when older downloads are reused.",
            "Review action updates and permissions together before changing pins. The examples use explicit v4 tags for readability; those tags are examples, not latest-version claims."
          ]
        }
      ],
      "terms": [
        {
          "term": "action",
          "meaning": "A reusable unit of work called from a step."
        },
        {
          "term": "pinning",
          "meaning": "Selecting a particular action revision so changes are controlled."
        },
        {
          "term": "cache",
          "meaning": "Saved reusable files that can reduce repeated work."
        },
        {
          "term": "lockfile",
          "meaning": "A file recording the dependency versions selected for installation."
        },
        {
          "term": "hash",
          "meaning": "A fingerprint calculated from file contents."
        },
        {
          "term": "environment variable",
          "meaning": "A named value supplied to a running process."
        }
      ],
      "examples": [
        {
          "title": "Read the preparation tools",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst workflow = `on: push\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: '22', cache: npm }\n      - run: npm ci`;\nconst steps = parse(workflow).jobs.test.steps;\nconsole.log(steps.filter(s => s.uses).map(s => s.uses).join('\\n'));\nconsole.log('node:', steps[1].with['node-version']);\nconsole.log('cache:', steps[1].with.cache);",
          "walkthrough": [
            "Step 1: Import the YAML reader.",
            "Step 2: Start the workflow string with its trigger.",
            "Step 3: Open the jobs.",
            "Step 4: Define test.",
            "Step 5: Select a hosted runner.",
            "Step 6: Open the step list.",
            "Step 7: Choose checkout at the explicit v4 tag.",
            "Step 8: Choose setup-node at the explicit v4 tag.",
            "Step 9: Supply Node 22 and the npm download cache input.",
            "Step 10: Install from the lockfile and close the string.",
            "Step 11: Parse the step list.",
            "Step 12: Print only the uses values in their written order.",
            "Step 13: Print the chosen project Node version.",
            "Step 14: Print the chosen cache type.",
            "Step 15: The output is exactly:\nactions/checkout@v4\nactions/setup-node@v4\nnode: 22\ncache: npm"
          ],
          "output": "actions/checkout@v4\nactions/setup-node@v4\nnode: 22\ncache: npm"
        },
        {
          "title": "A lockfile change gives a different cache key",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nimport { createHash } from 'node:crypto';\nconst workflow = `on: push\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/cache@v4\n        with:\n          path: ~/.npm\n          key: npm-Linux-LOCK\n          restore-keys: npm-Linux-\n      - run: npm ci`;\nconst step = parse(workflow).jobs.test.steps[0];\nfunction cacheKey(lock) {\n  const fingerprint = createHash('sha256').update(lock).digest('hex').slice(0, 8);\n  return step.with.key.replace('LOCK', fingerprint);\n}\nconst before = cacheKey('{\"lockfileVersion\":3,\"packages\":{}}');\nconst after = cacheKey('{\"lockfileVersion\":3,\"packages\":{\"\":{\"version\":\"2.0.0\"}}}');\nconsole.log('uses:', step.uses);\nconsole.log('before:', before);\nconsole.log('after:', after);\nconsole.log('changed:', before !== after);\nconsole.log('fallback:', step.with['restore-keys']);",
          "walkthrough": [
            "Step 1: Import the YAML reader.",
            "Step 2: Import a built-in hash function for the local illustration.",
            "Step 3: Start a workflow string.",
            "Step 4: Open its jobs.",
            "Step 5: Define test.",
            "Step 6: Select a Linux runner.",
            "Step 7: Open its steps.",
            "Step 8: Choose the cache action.",
            "Step 9: Open its inputs.",
            "Step 10: Save npm downloads.",
            "Step 11: Use a visible placeholder where the helper will insert a fingerprint.",
            "Step 12: Provide a broader fallback prefix.",
            "Step 13: Keep installation after cache restoration and close the string.",
            "Step 14: Read the cache step.",
            "Step 15: Define a key builder for the illustration, rather than an implementation of hashFiles.",
            "Step 16: Hash the supplied text and keep eight characters to make output readable.",
            "Step 17: Insert the fingerprint into the key template.",
            "Step 18: Build a key for the initial miniature lockfile.",
            "Step 19: Build a key after changing the lockfile text.",
            "Step 20: Print the selected cache action.",
            "Step 21: Print the initial key.",
            "Step 22: Print the changed key.",
            "Step 23: Print whether the keys differ.",
            "Step 24: Print the fallback prefix.",
            "Step 25: The output is exactly:\nuses: actions/cache@v4\nbefore: npm-Linux-e25b3e26\nafter: npm-Linux-677642bd\nchanged: true\nfallback: npm-Linux-"
          ],
          "output": "uses: actions/cache@v4\nbefore: npm-Linux-e25b3e26\nafter: npm-Linux-677642bd\nchanged: true\nfallback: npm-Linux-"
        }
      ],
      "keyPoints": [
        "uses selects an action; with supplies action inputs; env supplies process variables.",
        "Checkout provides project files on a fresh hosted runner.",
        "setup-node selects Node and can cache npm downloads.",
        "Cache keys should change when the dependency lockfile changes.",
        "Use npm ci for lockfile-based CI installs.",
        "Review action authors and pin full commit SHAs when exact code matters."
      ],
      "commonMistakes": [
        "Running project commands before checking out project files.",
        "Assuming an npm cache replaces npm ci or restores node_modules.",
        "Putting action inputs under env instead of with.",
        "Trusting an action solely because it appears in the marketplace."
      ],
      "links": [
        {
          "title": "Building and testing Node.js",
          "url": "https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs",
          "kind": "article",
          "language": "English",
          "why": "A practical walkthrough connects checkout, setup and dependency installation."
        }
      ]
    },
    {
      "topicId": "gha-secrets-permissions",
      "summary": "Secrets hold sensitive values, while permissions limit what automation can change. Give every job only the access it needs.",
      "syntax": [
        {
          "title": "Workflow file fragment: limit access and supply values",
          "language": "javascript",
          "code": "const workflow = `permissions:\n  contents: read\nenv:\n  REGION: \\${{ vars.REGION }}\njobs:\n  release:\n    env:\n      DEPLOY_TOKEN: \\${{ secrets.DEPLOY_TOKEN }}`;",
          "parts": [
            {
              "part": "contents: read",
              "meaning": "Allow reading repository contents without granting write access."
            },
            {
              "part": "${{ vars.REGION }}",
              "meaning": "Read a non-secret configuration variable."
            },
            {
              "part": "${{ secrets.DEPLOY_TOKEN }}",
              "meaning": "Read a stored secret without writing its value in the workflow."
            }
          ]
        },
        {
          "title": "Workflow file fragment: keep untrusted text out of commands",
          "language": "javascript",
          "code": "const workflow = `steps:\n  - env:\n      TITLE: \\${{ github.event.pull_request.title }}\n    run: printf '%s\\\\n' \"$TITLE\"`;",
          "parts": [
            {
              "part": "github.event.pull_request.title",
              "meaning": "Supply the untrusted title as process data."
            },
            {
              "part": "\"$TITLE\"",
              "meaning": "Expand the variable as one quoted shell argument without treating its contents as commands."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Store values with boundaries",
          "points": [
            "A secret is a sensitive value stored outside your workflow file. Think of a locked cupboard: each job should receive only its required key.",
            "Repository secrets belong to one repository. Organisation secrets can be shared with selected repositories, while environment secrets belong to a named deployment target.",
            "Use the expression ${{ secrets.NAME }} to request a stored secret. An expression is a value calculated from information available during a run.",
            "Use vars for non-secret settings such as a region name. For example, ${{ vars.REGION }} keeps ordinary configuration separate from sensitive access keys."
          ]
        },
        {
          "heading": "Give each job limited access",
          "points": [
            "GITHUB_TOKEN is an automatically created access credential for each job in a run. A credential proves that the job may perform certain operations.",
            "Permissions are the allowed operations, set with permissions. Start with contents: read and grant write access only to jobs that truly require changes.",
            "When permissions lists specific categories, omitted categories become none. A job-level declaration replaces the workflow declaration rather than adding individual entries to it.",
            "The first helper shows each job receiving its own cupboard key. It models explicit declarations only; repository policies and fork restrictions can reduce access further."
          ]
        },
        {
          "heading": "Protect secrets during execution",
          "points": [
            "Secrets are normally masked in logs, meaning their text is replaced to hide it. Changed or encoded values may escape that masking protection.",
            "Never echo a secret or place it in command arguments that may be logged. Pass it through a supported input or environment variable instead.",
            "Ordinary pull_request runs from forks, outside repository copies, do not receive repository secrets. Their GITHUB_TOKEN is normally read-only; avoid privileged alternatives for untrusted code.",
            "Third-party actions can access secrets you pass them and credentials available in their job. Review borrowed code and keep secret-bearing jobs small and trusted."
          ]
        },
        {
          "heading": "Treat outside text as data",
          "points": [
            "Script injection happens when outside text becomes executable commands. A pull request title or branch name can contain characters that change a shell script.",
            "A shell is the program interpreting run commands. Directly inserting ${{ github.event.pull_request.title }} into run lets outside text alter that script before execution.",
            "Pass the title through env, then use a quoted variable such as \"$TITLE\". Avoid eval, which would interpret that data as code again.",
            "The second helper flags direct title and branch expressions inside run. It is a narrow teaching check, not a complete security scanner for arbitrary workflows."
          ]
        }
      ],
      "terms": [
        {
          "term": "secret",
          "meaning": "A sensitive value stored separately from workflow source code."
        },
        {
          "term": "expression",
          "meaning": "A value calculated from information available during a run."
        },
        {
          "term": "GITHUB_TOKEN",
          "meaning": "An automatically generated credential used by a workflow job."
        },
        {
          "term": "permissions",
          "meaning": "The operations that a credential is allowed to perform."
        },
        {
          "term": "masking",
          "meaning": "Replacing sensitive text in logs to hide its value."
        },
        {
          "term": "script injection",
          "meaning": "An attack where outside text changes the commands that a script executes."
        }
      ],
      "examples": [
        {
          "title": "Read each job’s declared access",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst workflow = `on: push\npermissions: { contents: read }\njobs:\n  test: { runs-on: ubuntu-latest, steps: [{ run: echo test }] }\n  publish:\n    runs-on: ubuntu-latest\n    permissions: { packages: write }\n    steps: [{ run: echo publish }]`;\nconst data = parse(workflow);\nconst access = job => job.permissions ?? data.permissions;\nfor (const [name, job] of Object.entries(data.jobs)) {\n  console.log(name + ': contents=' + (access(job).contents ?? 'none') + ', packages=' + (access(job).packages ?? 'none'));\n}",
          "walkthrough": [
            "Step 1: Import the YAML reader.",
            "Step 2: Start a workflow string.",
            "Step 3: Set the workflow default to read repository contents.",
            "Step 4: Open the jobs.",
            "Step 5: Let test use the workflow default.",
            "Step 6: Define publish.",
            "Step 7: Select its runner.",
            "Step 8: Replace inherited permissions with permission to write packages.",
            "Step 9: Add an illustrative command and close the string.",
            "Step 10: Parse the workflow.",
            "Step 11: Choose the explicit job declaration when present, otherwise the workflow declaration.",
            "Step 12: Visit jobs in the order written.",
            "Step 13: Print both categories, treating omitted categories as none for these explicit mappings.",
            "Step 14: The output is exactly:\ntest: contents=read, packages=none\npublish: contents=none, packages=write"
          ],
          "output": "test: contents=read, packages=none\npublish: contents=none, packages=write"
        },
        {
          "title": "Spot unsafe title and branch interpolation",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst workflow = `on: pull_request\npermissions: { contents: read }\njobs:\n  inspect:\n    runs-on: ubuntu-latest\n    steps:\n      - name: unsafe-title\n        run: echo \"\\${{ github.event.pull_request.title }}\"\n      - name: unsafe-branch\n        run: echo \"\\${{ github.head_ref }}\"\n      - name: safe-title\n        env:\n          TITLE: \\${{ github.event.pull_request.title }}\n        run: printf '%s\\\\n' \"$TITLE\"`;\nconst steps = parse(workflow).jobs.inspect.steps;\nfunction unsafe(step) {\n  return ['github.event.pull_request.title', 'github.head_ref'].some(source => (step.run ?? '').includes(source));\n}\nfor (const step of steps) {\n  console.log(step.name + ': unsafe=' + unsafe(step));\n}",
          "walkthrough": [
            "Step 1: Import the YAML reader.",
            "Step 2: Start a pull request workflow string.",
            "Step 3: Limit its token to reading contents.",
            "Step 4: Open jobs.",
            "Step 5: Define an inspection job.",
            "Step 6: Select its runner.",
            "Step 7: Open its steps.",
            "Step 8: Label the first unsafe illustration.",
            "Step 9: Put a title expression directly into a command, showing the unsafe pattern.",
            "Step 10: Label the second unsafe illustration.",
            "Step 11: Put a branch expression directly into a command.",
            "Step 12: Label the safer title illustration.",
            "Step 13: Open its environment variables.",
            "Step 14: Pass the title as process data.",
            "Step 15: Use a quoted variable with a fixed format, then close the string.",
            "Step 16: Parse the example steps without executing their commands.",
            "Step 17: Define a narrow detector for the two direct interpolation patterns.",
            "Step 18: Check whether either outside source appears in the command text.",
            "Step 19: Visit each illustration in written order.",
            "Step 20: Print the name and whether the detector found the unsafe pattern.",
            "Step 21: The output is exactly:\nunsafe-title: unsafe=true\nunsafe-branch: unsafe=true\nsafe-title: unsafe=false"
          ],
          "output": "unsafe-title: unsafe=true\nunsafe-branch: unsafe=true\nsafe-title: unsafe=false"
        }
      ],
      "keyPoints": [
        "Store sensitive values as secrets and ordinary configuration as vars.",
        "Start with contents: read and grant writes only where required.",
        "An explicit job permissions mapping replaces workflow permissions.",
        "Fork pull request runs normally lack repository secrets and receive a restricted token.",
        "Masking is a backup; keep secrets out of logs and logged arguments.",
        "Pass untrusted text through env and quote its shell expansion."
      ],
      "commonMistakes": [
        "Assuming log masking makes printing secrets safe.",
        "Giving every job write access because one publishing job needs it.",
        "Embedding a pull request title directly inside a run command.",
        "Assuming an action cannot use credentials unless explicitly passed GITHUB_TOKEN."
      ],
      "links": [
        {
          "title": "Using secrets in GitHub Actions",
          "url": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets",
          "kind": "article",
          "language": "English",
          "why": "Explains secret storage scopes and safe ways to provide values."
        }
      ]
    },
    {
      "topicId": "gha-artifacts-deploy",
      "summary": "Artifacts preserve build results so later jobs can deploy the same files. Environments add deployment boundaries, secrets and approval rules.",
      "syntax": [
        {
          "title": "Workflow file fragment: keep a build result",
          "language": "javascript",
          "code": "const workflow = `steps:\n  - run: npm run build\n  - uses: actions/upload-artifact@v4\n    with:\n      name: release-files\n      path: dist`;",
          "parts": [
            {
              "part": "run: npm run build",
              "meaning": "Create deployable files using the project build command."
            },
            {
              "part": "uses: actions/upload-artifact@v4",
              "meaning": "Store files for later jobs or inspection."
            },
            {
              "part": "name: release-files",
              "meaning": "Give the saved file bundle a name."
            },
            {
              "part": "path: dist",
              "meaning": "Upload files from the build output folder."
            }
          ]
        },
        {
          "title": "Workflow file fragment: protect and serialize deployment",
          "language": "javascript",
          "code": "const workflow = `production:\n  needs: staging\n  environment: production\n  concurrency:\n    group: production-deploy\n    cancel-in-progress: false\n  runs-on: ubuntu-latest\n  steps:\n    - uses: actions/download-artifact@v4`;",
          "parts": [
            {
              "part": "needs: staging",
              "meaning": "Require staging to succeed before production becomes eligible."
            },
            {
              "part": "environment: production",
              "meaning": "Use protection rules and secrets configured for the production environment."
            },
            {
              "part": "group: production-deploy",
              "meaning": "Share one deployment lock across jobs using this group in the repository."
            },
            {
              "part": "cancel-in-progress: false",
              "meaning": "Let the current deployment finish instead of cancelling it for a newer request."
            }
          ]
        },
        {
          "title": "Workflow file fragment: start releases from version tags",
          "language": "javascript",
          "code": "const workflow = `on:\n  push:\n    tags: [\"v*\"]`;",
          "parts": [
            {
              "part": "push",
              "meaning": "Start a run when a matching reference is pushed."
            },
            {
              "part": "tags: [\"v*\"]",
              "meaning": "Match tag names starting with v, without enforcing a full version-number format."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Keep the finished package",
          "points": [
            "An artifact is a saved bundle of files produced during a run. Think of sealing a parcel after checking its contents, then sending that same sealed parcel through each later delivery station.",
            "A build turns source files into deployable files, such as a dist folder. Deployment puts those files into the place serving real users.",
            "The actions/upload-artifact action stores a named bundle. The actions/download-artifact action retrieves that bundle, letting another job use previously produced files without copying the source and building them again.",
            "Separate hosted jobs normally have separate working folders. Saving files in build does not automatically make them appear in staging or production jobs."
          ]
        },
        {
          "heading": "Connect storage with ordering",
          "points": [
            "Add needs: build before downloading the build result in a later job. Ordering the jobs ensures the upload finishes before the download is attempted.",
            "Use the same artifact name when uploading and downloading a particular bundle. Set a download path when later commands expect a specific folder layout.",
            "Artifacts also keep reports and build results after the run finishes. Their retention period limits how long those files remain available for later inspection.",
            "The first helper prints the required build-to-production handoff. Its small workflow shows file transfer only; a real deployment still needs a target-specific command."
          ]
        },
        {
          "heading": "Guard deployment targets",
          "points": [
            "An environment is a named deployment target with access rules. Staging is a rehearsal target; production is the target used by real users.",
            "Set environment: production on the deployment job to attach it to that target. Configure protection rules in repository settings, beyond the workflow text itself.",
            "Required reviewers are people who must approve a deployment before work starts. Other rules can restrict allowed branches or tags before the job proceeds.",
            "Environment secrets become available after its protection rules pass. Available protection features depend on repository visibility and plan, so check settings before relying on approvals."
          ]
        },
        {
          "heading": "Build once and promote",
          "points": [
            "Promotion means moving an already tested result to the next target. Keep the parcel sealed: staging and production should receive the same built files, with deployment settings supplied separately where possible.",
            "Rebuilding for production can change dependencies or generated files, even with the same source. Build once, test that output, and deploy that same output afterward.",
            "A Docker image is a packaged program and its runtime files. A registry stores images; a digest is a content fingerprint identifying an exact image.",
            "Tag the same image staging and then prod without rebuilding it. Verify both tags identify the same digest, because image tags can move to different contents."
          ]
        },
        {
          "heading": "Start and serialize releases",
          "points": [
            "A push trigger with tags: [\"v*\"] starts deployment for matching version tags. It matches a naming pattern, so validate release numbers separately when needed.",
            "A deploy hook is a remote address or command that asks a hosting system to release code. Store its access credential as a secret.",
            "A concurrency group such as production-deploy allows one matching deployment job at a time. Use a shared target name and cancel-in-progress: false for active deployments.",
            "Apply that group to every workflow deploying the same target. Default concurrency can replace older pending requests and does not promise release order; external deployments need coordination."
          ]
        },
        {
          "heading": "Catch rebuilds and prepare recovery",
          "points": [
            "The second helper lists build, staging and production in dependency order, with their environment names. It also confirms production contains no recognized build command.",
            "The third helper exposes the rebuild bug and replaces it with artifact download. Its detector recognizes only npm run build, not every possible build script.",
            "A rollback deploys a previously working version again, using retained files rather than hoping a fresh build matches the old release. Keep older artifacts or image digests available, record deployed versions, and exercise the recovery process before emergencies.",
            "The examples inspect workflow structure locally and never perform deployments. Their handoffs illustrate the sealed parcel: preserve identity, require successful checks, and control each target separately."
          ]
        }
      ],
      "terms": [
        {
          "term": "artifact",
          "meaning": "A saved file bundle produced during a workflow run."
        },
        {
          "term": "environment",
          "meaning": "A named deployment target with configured access rules and secrets."
        },
        {
          "term": "promotion",
          "meaning": "Deploying the same tested build result to another target."
        },
        {
          "term": "digest",
          "meaning": "A content fingerprint identifying an exact container image."
        },
        {
          "term": "deploy hook",
          "meaning": "An address or command used to request a deployment from a hosting system."
        },
        {
          "term": "rollback",
          "meaning": "Deploying an earlier working version to recover from a faulty release."
        }
      ],
      "examples": [
        {
          "title": "Save files before a later job downloads them",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst workflow = `on: push\njobs:\n  build: { runs-on: ubuntu-latest, steps: [{ uses: actions/upload-artifact@v4, with: { name: release-files, path: dist } }] }\n  production: { needs: build, environment: production, runs-on: ubuntu-latest, steps: [{ uses: actions/download-artifact@v4, with: { name: release-files, path: dist } }] }`;\nconst jobs = parse(workflow).jobs;\nfunction order(jobs, done = []) {\n  if (done.length === Object.keys(jobs).length) return [];\n  const ready = Object.keys(jobs).filter(id => !done.includes(id) && [jobs[id].needs ?? []].flat().every(n => done.includes(n)));\n  if (!ready.length) throw new Error('Blocked dependencies');\n  return [ready.join(' + '), ...order(jobs, [...done, ...ready])];\n}\nconsole.log(order(jobs).join(' -> '));\nconsole.log('same artifact:', jobs.build.steps[0].with.name === jobs.production.steps[0].with.name);",
          "walkthrough": [
            "Step 1: Import the YAML reader.",
            "Step 2: Start the workflow string.",
            "Step 3: Open jobs.",
            "Step 4: Describe uploading an already prepared dist folder under a stable artifact name.",
            "Step 5: Require build and download the same named bundle into the production job’s dist folder.",
            "Step 6: Read the parsed jobs.",
            "Step 7: Define a helper that groups jobs by prerequisites.",
            "Step 8: Stop once every job has a group.",
            "Step 9: Select jobs whose prerequisites are completed.",
            "Step 10: Reject blocked or cyclic dependencies.",
            "Step 11: Record the ready group and continue with the remaining jobs.",
            "Step 12: Print the dependency order.",
            "Step 13: Print whether the upload and download names match.",
            "Step 14: The output is exactly:\nbuild -> production\nsame artifact: true"
          ],
          "output": "build -> production\nsame artifact: true"
        },
        {
          "title": "Inspect a build, staging and production handoff",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst workflow = `on: { push: { tags: ['v*'] } }\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps: [{ run: npm run build }, { uses: actions/upload-artifact@v4, with: { name: release-files, path: dist } }]\n  staging:\n    needs: build\n    environment: staging\n    runs-on: ubuntu-latest\n    steps: [{ uses: actions/download-artifact@v4, with: { name: release-files, path: dist } }]\n  production:\n    needs: staging\n    environment: production\n    concurrency: { group: production-deploy, cancel-in-progress: false }\n    runs-on: ubuntu-latest\n    steps: [{ uses: actions/download-artifact@v4, with: { name: release-files, path: dist } }]`;\nconst jobs = parse(workflow).jobs;\nfunction order(jobs, done = []) {\n  if (done.length === Object.keys(jobs).length) return [];\n  const ready = Object.keys(jobs).filter(id => !done.includes(id) && [jobs[id].needs ?? []].flat().every(n => done.includes(n)));\n  if (!ready.length) throw new Error('Blocked dependencies');\n  return [...ready, ...order(jobs, [...done, ...ready])];\n}\nfor (const id of order(jobs)) console.log(id + ': ' + (jobs[id].environment ?? 'none'));\nconsole.log('production rebuild:', jobs.production.steps.some(s => /npm run build/.test(s.run ?? '')));",
          "walkthrough": [
            "Step 1: Import the YAML reader.",
            "Step 2: Start a workflow string filtered to pushed tags beginning with v.",
            "Step 3: Open jobs.",
            "Step 4: Define build.",
            "Step 5: Choose its runner.",
            "Step 6: Show the build command followed by uploading its output.",
            "Step 7: Define staging.",
            "Step 8: Require build to succeed.",
            "Step 9: Attach staging rules and secrets.",
            "Step 10: Choose the staging runner.",
            "Step 11: Retrieve the named bundle; real target-specific deployment and checks would follow.",
            "Step 12: Define production.",
            "Step 13: Require successful staging before production.",
            "Step 14: Attach production rules and secrets.",
            "Step 15: Use the production concurrency group without cancelling an active deployment.",
            "Step 16: Choose the production runner.",
            "Step 17: Retrieve the same bundle; this fragment omits target-specific deployment commands.",
            "Step 18: Parse the jobs.",
            "Step 19: Define a dependency-order helper assuming successful jobs.",
            "Step 20: Stop after all jobs are placed.",
            "Step 21: Select unfinished jobs whose prerequisites are completed.",
            "Step 22: Reject a dependency graph that cannot advance.",
            "Step 23: Append the ready jobs and calculate the remaining order.",
            "Step 24: Print jobs in the required sequence with their environment or none.",
            "Step 25: Print whether production contains the specific build command recognized by this check.",
            "Step 26: The output is exactly:\nbuild: none\nstaging: staging\nproduction: production\nproduction rebuild: false"
          ],
          "output": "build: none\nstaging: staging\nproduction: production\nproduction rebuild: false"
        },
        {
          "title": "Bug: production rebuilds instead of reusing files",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst workflow = `on: { push: { tags: ['v*'] } }\njobs:\n  build: { runs-on: ubuntu-latest, steps: [{ run: npm run build }, { uses: actions/upload-artifact@v4, with: { name: release-files, path: dist } }] }\n  staging: { needs: build, environment: staging, runs-on: ubuntu-latest, steps: [{ uses: actions/download-artifact@v4, with: { name: release-files, path: dist } }] }\n  production:\n    needs: staging\n    environment: production\n    concurrency: { group: production-deploy, cancel-in-progress: false }\n    runs-on: ubuntu-latest\n    steps: [{ run: npm run build }]`;\nconst jobs = parse(workflow).jobs;\nfunction rebuilds(job) {\n  return job.steps.some(step => /npm run build/.test(step.run ?? ''));\n}\nconsole.log('bug rebuild:', rebuilds(jobs.production));\njobs.production.steps = [{ uses: 'actions/download-artifact@v4', with: { name: 'release-files', path: 'dist' } }];\nconsole.log('fixed rebuild:', rebuilds(jobs.production));\nconsole.log('same artifact:', jobs.production.steps[0].with.name === jobs.staging.steps[0].with.name);\nconsole.log('environment:', jobs.production.environment);",
          "walkthrough": [
            "Step 1: Import the YAML reader.",
            "Step 2: Start the version-tag workflow string.",
            "Step 3: Open jobs.",
            "Step 4: Build files once and save them under release-files.",
            "Step 5: Require build before staging downloads those files.",
            "Step 6: Define production.",
            "Step 7: Require staging.",
            "Step 8: Attach the production environment.",
            "Step 9: Serialize deployments sharing the production group.",
            "Step 10: Select a runner.",
            "Step 11: Introduce the bug: build again instead of downloading the tested bundle.",
            "Step 12: Parse the job definitions.",
            "Step 13: Define a detector limited to the shown build command.",
            "Step 14: Check whether that command appears in a step.",
            "Step 15: Print the detected rebuild bug.",
            "Step 16: Replace rebuilding with a download of the already staged bundle.",
            "Step 17: Print the fixed build check.",
            "Step 18: Print whether staging and production now request the same artifact name.",
            "Step 19: Print the production environment that still applies after the fix.",
            "Step 20: The output is exactly:\nbug rebuild: true\nfixed rebuild: false\nsame artifact: true\nenvironment: production"
          ],
          "output": "bug rebuild: true\nfixed rebuild: false\nsame artifact: true\nenvironment: production"
        }
      ],
      "keyPoints": [
        "Artifacts transfer files; needs establishes when a later job may use them.",
        "Build once and promote the exact tested files or image digest.",
        "Environment protection rules are configured separately from naming an environment in YAML.",
        "Version-tag filters select releases but do not validate full version-number syntax.",
        "Use one concurrency group per deployment target across its workflows.",
        "Retain previous release results so rollback can deploy an earlier version."
      ],
      "commonMistakes": [
        "Assuming files written in one hosted job automatically appear in another.",
        "Rebuilding production and assuming it equals the tested staging build.",
        "Assuming environment: production creates required reviewer rules automatically.",
        "Using a different concurrency group per release and allowing deployments to overlap."
      ],
      "links": [
        {
          "title": "Store and share data with workflow artifacts",
          "url": "https://docs.github.com/en/actions/tutorials/store-and-share-data",
          "kind": "article",
          "language": "English",
          "why": "Shows uploading files and retrieving them in a later job."
        }
      ]
    },
    {
      "topicId": "gha-debugging",
      "summary": "Read the failed command’s messages before changing automation. Reduce waiting by reusing downloads, limiting unnecessary work, and stopping stuck jobs.",
      "syntax": [
        {
          "title": "Workflow file fragment: limit time and cancel older runs",
          "language": "javascript",
          "code": "const workflow = `concurrency:\n  group: checks-\\${{ github.ref }}\n  cancel-in-progress: true\njobs:\n  test:\n    runs-on: ubuntu-latest\n    timeout-minutes: 10`;",
          "parts": [
            {
              "part": "concurrency",
              "meaning": "Control runs that use the same group."
            },
            {
              "part": "checks-\\${{ github.ref }}",
              "meaning": "Group checks by the triggering branch or tag; the backslash preserves workflow expressions inside JavaScript."
            },
            {
              "part": "cancel-in-progress: true",
              "meaning": "Cancel an older active run when a newer run joins its group."
            },
            {
              "part": "runs-on: ubuntu-latest",
              "meaning": "Choose a hosted Linux machine for the job."
            },
            {
              "part": "timeout-minutes: 10",
              "meaning": "Stop this job after ten minutes; add its steps before using the fragment."
            }
          ]
        },
        {
          "title": "Workflow file fragment: select changed files and install consistently",
          "language": "javascript",
          "code": "const workflow = `on:\n  push:\n    paths: [\"src/**\", \"package-lock.json\", \"package.json\"]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - run: npm ci`;",
          "parts": [
            {
              "part": "paths",
              "meaning": "Run for pushes whose changed files match at least one listed pattern."
            },
            {
              "part": "src/**",
              "meaning": "Match files anywhere under src."
            },
            {
              "part": "package-lock.json",
              "meaning": "Include changes to the file that records exact dependency versions."
            },
            {
              "part": "npm ci",
              "meaning": "Install from the lockfile and fail if it disagrees with package.json; add checkout and Node setup first."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Find the first useful clue",
          "points": [
            "A workflow is an automation recipe; a job is one group of tasks. Like checking a recipe, inspect where execution first went wrong.",
            "A step is one task inside a job. Open the run page, select the failed step, and expand grouped log messages, its recorded output.",
            "Re-run failed jobs after a temporary problem. Set ACTIONS_STEP_DEBUG to true as a secret, a protected stored value, for extra step messages.",
            "Echo safe values such as the selected Node version; never echo secrets. Run the failing command locally with matching Node and folder settings."
          ]
        },
        {
          "heading": "Remove wasted work",
          "points": [
            "A cache is saved data reused later; cache dependency downloads, the packages your code needs. Use npm ci for installs matching the lockfile.",
            "Run independent jobs in parallel, meaning at the same time. Path filters select changed files; verify their patterns when expected runs never start.",
            "Concurrency groups control overlapping runs; cancel old runs in the same branch group. Set timeouts, maximum durations, so stuck jobs cannot wait forever.",
            "The helper checks the recipe for missing checkout, the step that downloads your code. It only inspects text; it cannot reproduce a hosted run."
          ]
        }
      ],
      "terms": [
        {
          "term": "workflow",
          "meaning": "A workflow is a saved recipe that runs automation when an event happens."
        },
        {
          "term": "job",
          "meaning": "A job groups steps that execute on the same worker machine."
        },
        {
          "term": "step",
          "meaning": "A step runs one command or reusable task inside a job."
        },
        {
          "term": "cache",
          "meaning": "A cache stores reusable data so later runs can avoid repeating work."
        }
      ],
      "examples": [
        {
          "title": "Find a missing checkout",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst workflow = `jobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - run: npm ci\n      - run: npm test\n`;\nconst job = parse(workflow).jobs.test;\nfunction inspect(job) {\n  const hasCheckout = job.steps.some(step => step.uses?.startsWith('actions/checkout@'));\n  return hasCheckout ? 'Checkout found' : 'Missing checkout';\n}\nconsole.log(inspect(job));",
          "walkthrough": [
            "Step 1: Import the YAML reader; install the yaml package before running this example.",
            "Step 2: Start a workflow text fragment with its jobs section.",
            "Step 3: Name the sample job test.",
            "Step 4: Choose a hosted Linux machine in the sample configuration.",
            "Step 5: Start the ordered list of steps.",
            "Step 6: Describe installing packages with npm ci, deliberately before any checkout step.",
            "Step 7: Describe running the tests, which would also need the project files.",
            "Step 8: Finish the workflow text string.",
            "Step 9: Parse the YAML text into an object and select its test job.",
            "Step 10: Define the helper that checks this particular missing setup task.",
            "Step 11: Look for a step using a version of the standard checkout action; optional access handles steps with only run.",
            "Step 12: Return a clear message based on whether a checkout step exists.",
            "Step 13: Print the helper’s result for this sample job.",
            "Step 14: Output: Missing checkout."
          ],
          "output": "Missing checkout"
        }
      ],
      "keyPoints": [
        "Read the earliest relevant error and expand grouped messages.",
        "Re-run failed jobs when retrying can help.",
        "Match the local Node version and working folder to the job.",
        "Cache downloads and use npm ci with a committed lockfile.",
        "Independent jobs can run in parallel.",
        "Use path filters, concurrency cancellation, and timeouts to limit unnecessary work."
      ],
      "commonMistakes": [
        "Running commands without checkout, from the wrong working directory, or with the wrong Node version can fail before tests begin.",
        "A missing secret can break authentication; check its availability without printing its value.",
        "A stale cache can cause confusing failures; change its key or remove it and retry.",
        "A path filter that never matches changed files can prevent the expected workflow from starting."
      ],
      "links": [
        {
          "title": "Using workflow run logs",
          "url": "https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs",
          "kind": "article",
          "language": "English",
          "why": "Shows where to open a failed step and read its messages."
        }
      ]
    }
  ];
