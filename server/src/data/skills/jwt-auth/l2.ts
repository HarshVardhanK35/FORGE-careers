// JWT authentication, level 2 (intermediate): 3 sets of 18 questions (one file per question: Node code run with jsonwebtoken, bcryptjs and Express 5, the Jest questions with Jest, and two topics as React files rendered in jsdom).
// Written with Codex, then checked: every Node file was run twice and printed exactly one of its accepted answers, every React check was run on a fresh page; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const JWT_AUTH_LEVEL_2: QuestionBank = {
  skillId: "jwt-auth",
  level: 2,
  questions: [
      {
        "id": "jwt-sessions-vs-tokens-l2-s1-q01",
        "topicId": "jwt-sessions-vs-tokens",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nimport cookieParser from 'cookie-parser';\nconst librarySessions = new Map();\nconst app = express();\napp.use(cookieParser());\napp.post('/login', (req, res) => {\n  librarySessions.set('shelf-session', 'reader');\n  res.cookie('shelf', 'shelf-session', { httpOnly: true });\n  res.json({ pass: jwt.sign({ sub: 'reader', iat: 1000, exp: 2000 }, secret) });\n});\napp.get('/session', (req, res) => res.send(librarySessions.get(req.cookies.shelf) ?? 'guest'));\napp.get('/token', (req, res) => {\n  const pass = req.headers.authorization.slice(7);\n  res.send(jwt.verify(pass, secret, { clockTimestamp: 1500 }).sub);\n});\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst login = await fetch(base + '/login', { method: 'POST' });\nconst cookie = login.headers.get('set-cookie').split(';')[0];\nconst { pass } = await login.json();\nconst readSession = async () => (await fetch(base + '/session', { headers: { cookie } })).text();\nconst readToken = async () => (await fetch(base + '/token', { headers: { authorization: 'Bearer ' + pass } })).text();\nconsole.log(await readSession(), await readToken());\nlibrarySessions.clear();\nconsole.log(await readSession(), await readToken());\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "reader reader\nguest reader"
          ]
        },
        "partB": {
          "ask": "Why should a bearer credential be kept private during transport?",
          "options": [
            "Its holder can present it as proof of access.",
            "Its holder can recover the signing key from it.",
            "Its holder can extend its lifetime by resending it.",
            "Its holder can edit its claims without resigning it."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-password-hashing-l2-s1-q02",
        "topicId": "jwt-password-hashing",
        "set": 1,
        "environment": "node",
        "code": "import bcrypt from 'bcryptjs';\nconst bakeryPassword = 'rye-loaf';\nconst firstHash = await bcrypt.hash(bakeryPassword, 4);\nconst secondHash = await bcrypt.hash(bakeryPassword, 4);\nconsole.log(await bcrypt.compare('rye-loaf', firstHash));\nconsole.log(await bcrypt.compare('white-loaf', firstHash));\nconsole.log(firstHash !== secondHash);\nconsole.log(await bcrypt.compare(bakeryPassword, firstHash), await bcrypt.compare(bakeryPassword, secondHash));",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "true\nfalse\ntrue\ntrue true"
          ]
        },
        "partB": {
          "ask": "What is the purpose of the cost setting in `bcrypt.hash`?",
          "options": [
            "It sets the required number of symbols in a password.",
            "It selects the number of saved passwords for an account.",
            "It controls the work needed to calculate a password hash.",
            "It chooses the length of the random salt for a password."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-structure-l2-s1-q03",
        "topicId": "jwt-structure",
        "set": 1,
        "environment": "node",
        "code": "import jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst ticket = jwt.sign({ sub: 'balcony', iat: 1000, exp: 2000 }, secret);\nconst sections = ticket.split('.');\nconst header = jwt.decode(ticket, { complete: true }).header;\nconst payload = JSON.parse(Buffer.from(sections[1], 'base64url').toString('utf8'));\nconsole.log(sections.length, header.alg);\nconsole.log(payload.sub);",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "3 HS256\nbalcony"
          ]
        },
        "partB": {
          "ask": "What security property does the signature on a signed JWT provide?",
          "options": [
            "It hides the payload from someone holding the token.",
            "It detects changes when checked with the trusted key.",
            "It proves the holder has logged out of other sessions.",
            "It prevents copying the token to a second browser tab."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, what the program does and why it produces these results.",
          "keyPoints": [
            "Splitting `ticket` on dots gives three sections.",
            "`jwt.decode` reads `header.alg` without checking authenticity.",
            "`Buffer.from` decodes the second section as Base64URL.",
            "`payload.sub` is the subject claim, not an encrypted value."
          ],
          "modelAnswer": "Signing `ticket` creates three dot separated sections. Reading the header with `jwt.decode` reveals `HS256`, but does not verify the signature. The second section is decoded with `Buffer.from` and parsed as JSON. Its `sub` value is printed as the ticket subject."
        }
      },
      {
        "id": "jwt-sign-verify-l2-s1-q04",
        "topicId": "jwt-sign-verify",
        "set": 1,
        "environment": "node",
        "code": "import jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst gymPass = jwt.sign({ sub: 'climber', iat: 1000, exp: 2000 }, secret);\nconsole.log(jwt.verify(gymPass, secret, { clockTimestamp: 1500 }).sub);\ntry {\n  jwt.verify(gymPass, 'other-demo-secret-at-least-32-characters!', { clockTimestamp: 1500 });\n} catch (error) {\n  console.log(error.name);\n}",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "climber\nJsonWebTokenError"
          ]
        },
        "partB": {
          "ask": "Why configure an expected issuer when verifying tokens?",
          "options": [
            "To select the browser tab that originally requested the credential.",
            "To choose the encryption scheme used for the credential payload.",
            "To set the account password used when creating the credential.",
            "To check the credential came from the intended issuing authority."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-claims-expiry-l2-s1-q05",
        "topicId": "jwt-claims-expiry",
        "set": 1,
        "environment": "node",
        "code": "import jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst museumPass = jwt.sign({ sub: 'curator', iat: 1000 }, secret, { expiresIn: 120 });\nconst claims = jwt.decode(museumPass);\nconsole.log(claims.exp - claims.iat);\nfor (const clockTimestamp of [claims.exp - 1, claims.exp + 1]) {\n  try {\n    console.log(jwt.verify(museumPass, secret, { clockTimestamp }).sub);\n  } catch (error) {\n    console.log(error.name);\n  }\n}",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "120\ncurator\nTokenExpiredError"
          ]
        },
        "partB": {
          "ask": "What does the `sub` claim conventionally identify?",
          "options": [
            "The network address that received the issued token.",
            "The secret value used to calculate the token signature.",
            "The principal described by claims in the issued token.",
            "The interval between issuing and refreshing the token."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-hs-vs-rs-l2-s1-q06",
        "topicId": "jwt-hs-vs-rs",
        "set": 1,
        "environment": "node",
        "code": "import jwt from 'jsonwebtoken';\nimport { generateKeyPairSync } from 'node:crypto';\nconst boothKeys = generateKeyPairSync('rsa', { modulusLength: 2048 });\nconst spareKeys = generateKeyPairSync('rsa', { modulusLength: 2048 });\nconst wristband = jwt.sign({ sub: 'usher', iat: 1000, exp: 2000 }, boothKeys.privateKey, { algorithm: 'RS256' });\nconst result = jwt.verify(wristband, boothKeys.publicKey, {\n  algorithms: ['RS256'], clockTimestamp: 1500, complete: true\n});\nconsole.log(result.header.alg, result.payload.sub);\ntry {\n  jwt.verify(wristband, spareKeys.publicKey, { algorithms: ['RS256'], clockTimestamp: 1500 });\n} catch (error) {\n  console.log(error.name);\n}",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "RS256 usher\nJsonWebTokenError"
          ]
        },
        "partB": {
          "ask": "Which key arrangement describes `HS256`?",
          "options": [
            "The signer and verifier share the same secret signing material.",
            "The signer publishes its private key for token verification.",
            "The verifier retrieves a password from the token body.",
            "The browser creates a public key from the token body."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-access-refresh-l2-s1-q07",
        "topicId": "jwt-access-refresh",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst access = jwt.sign({ sub: 'gardener', kind: 'access', iat: 1000, exp: 1900 }, secret);\nconst renewal = jwt.sign({ sub: 'gardener', kind: 'refresh', iat: 1000, exp: 605800 }, secret);\nconst accessClaims = jwt.decode(access), refreshClaims = jwt.decode(renewal);\nconsole.log((refreshClaims.exp - refreshClaims.iat) / 86400 - (accessClaims.exp - accessClaims.iat) / 86400);\nconst app = express();\napp.get('/beds', (req, res) => {\n  try {\n    const claims = jwt.verify(req.headers.authorization.slice(7), secret, { clockTimestamp: 2000 });\n    res.sendStatus(claims.kind === 'access' ? 200 : 401);\n  } catch { res.sendStatus(401); }\n});\napp.post('/refresh', (req, res) => {\n  try {\n    const claims = jwt.verify(req.headers.authorization.slice(7), secret, { clockTimestamp: 2000 });\n    if (claims.kind !== 'refresh') return res.sendStatus(401);\n    res.json({ access: jwt.sign({ sub: claims.sub, kind: 'access', iat: 2000, exp: 2900 }, secret) });\n  } catch { res.sendStatus(401); }\n});\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconsole.log((await fetch(base + '/beds', { headers: { authorization: 'Bearer ' + access } })).status);\nconsole.log((await fetch(base + '/refresh', { method: 'POST', headers: { authorization: 'Bearer ' + renewal } })).status);\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the lifetime difference in days, then the two HTTP statuses, on three separate lines.",
          "accepted": [
            "6.989583333333333\n401\n200"
          ]
        },
        "partB": {
          "ask": "Why separate access credentials from refresh credentials?",
          "options": [
            "So resource APIs can use the account password as their shared signing key.",
            "So resource APIs can replace signature checks with plain payload decoding.",
            "So resource APIs can treat a refresh credential as a stored password hash.",
            "So resource APIs can accept short lived access while renewal stays separate."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, what the program does and why it produces these results.",
          "keyPoints": [
            "`access` lasts 900 seconds; `renewal` lasts 604800 seconds.",
            "The lifetime difference is calculated in days using 86400 seconds per day.",
            "At `clockTimestamp` 2000, `access` has expired and the resource returns 401.",
            "`renewal` is valid and has the refresh kind, so the refresh route issues a new access token."
          ],
          "modelAnswer": "The two payloads give an access lifetime of 900 seconds and a refresh lifetime of seven days. Subtracting their lifetimes in days produces the first output. The resource verifies `access` at time 2000, after its expiry, and returns 401. The refresh route verifies `renewal`, checks its kind, and returns a new access token with status 200."
        }
      },
      {
        "id": "jwt-token-storage-l2-s1-q08",
        "topicId": "jwt-token-storage",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst lockerPass = jwt.sign({ sub: 'swimmer', iat: 1000, exp: 2000 }, secret);\nconst app = express();\napp.post('/login', (req, res) => {\n  res.cookie('locker', lockerPass, { httpOnly: true });\n  res.json({ name: 'swimmer' });\n});\napp.get('/lane', (req, res) => {\n  const authorization = req.headers.authorization;\n  if (!authorization?.startsWith('Bearer ')) return res.sendStatus(401);\n  try {\n    jwt.verify(authorization.slice(7), secret, { clockTimestamp: 1500 });\n    res.sendStatus(200);\n  } catch { res.sendStatus(401); }\n});\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst login = await fetch(base + '/login', { method: 'POST' });\nconst body = await login.json();\nconsole.log(login.headers.get('set-cookie').includes('HttpOnly'), Object.values(body).includes(lockerPass));\nconsole.log((await fetch(base + '/lane')).status);\nconsole.log((await fetch(base + '/lane', { headers: { authorization: 'Bearer ' + lockerPass } })).status);\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "true false\n401\n200"
          ]
        },
        "partB": {
          "ask": "Compared with an `HttpOnly` cookie, what exposure does `localStorage` introduce?",
          "options": [
            "A stored credential becomes a password hash before scripts can read it.",
            "A script running in the same origin can read the full stored credential.",
            "A stored credential is included by the browser in matching HTTP requests.",
            "A script in a different origin can read the stored credential directly."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-cookie-flags-l2-s1-q09",
        "topicId": "jwt-cookie-flags",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\nconst flags = { httpOnly: true, secure: true, sameSite: 'lax', path: '/studio' };\napp.get('/set', (req, res) => {\n  res.cookie('canvas', 'demo', { ...flags, maxAge: 60000 });\n  res.sendStatus(204);\n});\napp.get('/clear', (req, res) => {\n  res.clearCookie('canvas', flags);\n  res.sendStatus(204);\n});\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const route of ['/set', '/clear']) {\n  const response = await fetch(base + route);\n  console.log(response.headers.get('set-cookie').replace(/; Expires=[^;]+/, ''));\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "canvas=demo; Max-Age=60; Path=/studio; HttpOnly; Secure; SameSite=Lax\ncanvas=; Path=/studio; HttpOnly; Secure; SameSite=Lax"
          ]
        },
        "partB": {
          "ask": "What does `SameSite=Lax` generally permit for a cookie?",
          "options": [
            "Sending it on cross site image loads within a foreign page.",
            "Sending it on cross site form submissions using the POST method.",
            "Sending it on cross site top level navigation using a safe method.",
            "Sending it on cross site script requests made within a foreign page."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-rotation-revocation-l2-s1-q10",
        "topicId": "jwt-rotation-revocation",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst makePass = jti => jwt.sign({ sub: 'camper', jti, iat: 1000, exp: 2000 }, secret);\nconst original = makePass('camp-1');\nlet stored = original;\nconst app = express();\napp.use(express.json());\napp.post('/refresh', (req, res) => {\n  if (req.body.pass !== stored) return res.sendStatus(401);\n  try {\n    jwt.verify(req.body.pass, secret, { clockTimestamp: 1500 });\n    stored = makePass('camp-2');\n    res.json({ pass: stored });\n  } catch { res.sendStatus(401); }\n});\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst refresh = () => fetch(base + '/refresh', {\n  method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ pass: original })\n});\nconst first = await refresh();\nconst replacement = (await first.json()).pass;\nconsole.log(first.status, (await refresh()).status);\nconsole.log(stored === replacement, stored.length);\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "200 401\ntrue 152"
          ]
        },
        "partB": {
          "ask": "What does refresh token reuse detection help reveal?",
          "options": [
            "An expired access credential was accepted by a resource server.",
            "A password hash was computed with a low cost during signup.",
            "A cookie was sent over an unencrypted connection to a browser.",
            "A consumed renewal credential may have been copied and replayed."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-logout-l2-s1-q11",
        "topicId": "jwt-logout",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst dockPass = jwt.sign({ sub: 'sailor', iat: 1000, exp: 2000 }, secret);\nconst app = express();\napp.post('/logout', (req, res) => {\n  res.clearCookie('harbor', { httpOnly: true, sameSite: 'lax', path: '/' });\n  res.sendStatus(204);\n});\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst response = await fetch(base + '/logout', { method: 'POST' });\nconsole.log(response.headers.get('set-cookie').replace(/; Expires=[^;]+/, ''));\nconsole.log(jwt.verify(dockPass, secret, { clockTimestamp: 1500 }).sub === 'sailor');\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "harbor=; Path=/; HttpOnly; SameSite=Lax\ntrue"
          ]
        },
        "partB": {
          "ask": "What does a server side token denylist usually store?",
          "options": [
            "Revoked token IDs kept until their validity ends.",
            "Password hashes used as new replacement token signatures.",
            "Cookie paths used to calculate access token lifetimes.",
            "Public keys that browsers use to decrypt token payloads."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-login-route-l2-s1-q12",
        "topicId": "jwt-login-route",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nimport bcrypt from 'bcryptjs';\nconst florist = { email: 'grower@example.test', hash: await bcrypt.hash('tulip-pot', 4) };\nconst app = express();\napp.use(express.json());\napp.post('/login', async (req, res) => {\n  if (req.body.email !== florist.email) return res.status(401).json({ message: 'Invalid credentials' });\n  if (!await bcrypt.compare(req.body.password, florist.hash)) return res.status(401).json({ message: 'Invalid credentials' });\n  const issue = (kind, exp) => jwt.sign({ sub: 'grower', kind, iat: 1000, exp }, secret);\n  res.json({ accessToken: issue('access', 1900), refreshToken: issue('refresh', 605800) });\n});\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const [email, password] of [\n  [florist.email, 'wrong-pot'], ['missing@example.test', 'tulip-pot'], [florist.email, 'tulip-pot']\n]) {\n  const response = await fetch(base + '/login', {\n    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, password })\n  });\n  const result = await response.json();\n  console.log(response.status, result.message ?? Object.keys(result).sort().join(','));\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "401 Invalid credentials\n401 Invalid credentials\n200 accessToken,refreshToken"
          ]
        },
        "partB": {
          "ask": "Why use a generic failure message for login attempts?",
          "options": [
            "It prevents password guesses by replacing the need for request throttling.",
            "It reduces disclosure of which account addresses exist within the system.",
            "It encrypts the sent password before the request reaches the server.",
            "It proves that unknown accounts required the same amount of hashing work."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, what the program does and why it produces these results.",
          "keyPoints": [
            "The wrong password fails `bcrypt.compare` and returns 401.",
            "The unknown email returns the same status and message.",
            "The matching email and password reach token issuance.",
            "The successful output lists response keys instead of token values."
          ],
          "modelAnswer": "The first request finds the account, but `bcrypt.compare` rejects the password. The second request fails the email check and gets the same generic response, although the code does not equalize timing. The third request passes both checks and signs access and refresh tokens. The client prints the successful status and sorted response keys instead of printing the credentials."
        }
      },
      {
        "id": "jwt-auth-middleware-l2-s1-q13",
        "topicId": "jwt-auth-middleware",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst archivePass = jwt.sign({ sub: 'archivist', iat: 1000, exp: 2000 }, secret);\nconst app = express();\napp.use('/vault', (req, res, next) => {\n  const authorization = req.headers.authorization;\n  if (!authorization?.startsWith('Bearer ')) return res.sendStatus(401);\n  try {\n    const claims = jwt.verify(authorization.slice(7), secret, { clockTimestamp: 1500 });\n    req.user = { id: claims.sub };\n    next();\n  } catch { res.sendStatus(401); }\n});\napp.get('/vault', (req, res) => res.json({ name: req.user.id }));\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconsole.log((await fetch(base + '/vault')).status);\nconst response = await fetch(base + '/vault', { headers: { authorization: 'Bearer ' + archivePass } });\nconsole.log((await response.json()).name);\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "401\narchivist"
          ]
        },
        "partB": {
          "ask": "What is the role of `next` in Express middleware?",
          "options": [
            "It sends an HTTP redirect to the next protected resource.",
            "It retries the current request with a fresh access credential.",
            "It passes control to the next matching middleware or route.",
            "It completes the response with the current authentication result."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-roles-ownership-l2-s1-q14",
        "topicId": "jwt-roles-ownership",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\napp.use((req, res, next) => {\n  try {\n    req.user = jwt.verify(req.headers.authorization?.slice(7), secret, { clockTimestamp: 1500 });\n    next();\n  } catch { res.sendStatus(401); }\n});\napp.get('/admin', (req, res) => res.sendStatus(req.user.role === 'admin' ? 200 : 403));\nconst repair = { owner: 'mechanic' };\napp.get('/repair', (req, res) => res.sendStatus(req.user.sub === repair.owner ? 200 : 403));\nconst passes = [\n  jwt.sign({ sub: 'mechanic', role: 'member', iat: 1000, exp: 2000 }, secret),\n  jwt.sign({ sub: 'supervisor', role: 'admin', iat: 1000, exp: 2000 }, secret)\n];\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst status = async (route, pass) => (await fetch(base + route, { headers: { authorization: 'Bearer ' + pass } })).status;\nconsole.log(await status('/admin', passes[0]), await status('/admin', passes[1]));\nconsole.log(await status('/repair', passes[0]), await status('/repair', passes[1]));\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "403 200\n200 403"
          ]
        },
        "partB": {
          "ask": "Which statement distinguishes authentication from authorization?",
          "options": [
            "Authentication establishes identity; authorization checks permitted actions.",
            "Authentication assigns resource ownership; authorization verifies a password.",
            "Authentication encrypts request bodies; authorization checks token signatures.",
            "Authentication chooses cookie paths; authorization establishes account identity."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-csrf-xss-l2-s1-q15",
        "topicId": "jwt-csrf-xss",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.post('/reserve', (req, res) => {\n  if (req.get('Origin') !== 'https://kiln.example.test') return res.sendStatus(403);\n  res.sendStatus(204);\n});\nfunction escapeHtml(note) {\n  return note.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');\n}\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const origin of ['https://kiln.example.test', 'https://foreign.example.test']) {\n  console.log((await fetch(base + '/reserve', { method: 'POST', headers: { origin } })).status);\n}\nconsole.log(escapeHtml('<script>alert(1)</script>'));\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "204\n403\n&lt;script&gt;alert(1)&lt;/script&gt;"
          ]
        },
        "partB": {
          "ask": "Which action is characteristic of a CSRF attack?",
          "options": [
            "Injecting script that reads a credential from same origin browser storage.",
            "Guessing a signing secret from common words after obtaining a leaked token.",
            "Editing a token payload while retaining its original encoded signature.",
            "Tricking a browser into sending an unwanted request with ambient credentials."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-react-auth-l2-s1-q16",
        "topicId": "jwt-react-auth",
        "set": 1,
        "environment": "react",
        "code": "import { createContext, useContext, useEffect, useState } from 'react';\nconst Auth = createContext(null);\nasync function me() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return { name: 'weaver', signedIn: false };\n}\nfunction Loom() {\n  const { member, signIn } = useContext(Auth);\n  if (!member) return <p>Loading</p>;\n  return <section><p>{member.name}</p>{member.signedIn\n    ? <p>Pattern room</p> : <button onClick={signIn}>Sign in</button>}</section>;\n}\nexport default function App() {\n  const [member, setMember] = useState(null);\n  useEffect(() => { let live = true; me().then(result => { if (live) setMember(result); });\n    return () => { live = false; };\n  }, []);\n  const signIn = () => setMember(current => ({ ...current, signedIn: true }));\n  return <Auth.Provider value={{ member, signIn }}><Loom /></Auth.Provider>;\n}",
        "check": "(async () => { await wait(100); const before = text(); await click('Sign in'); await wait(100); return before + '\\n' + text(); })()",
        "partA": {
          "ask": "Wait 100 ms after mounting, record the whole page text, click Sign in, then wait another 100 ms and record it again. Give the two texts on separate lines; adjacent element text has no added separator.",
          "accepted": [
            "weaverSign in\nweaverPattern room"
          ]
        },
        "partB": {
          "ask": "Why must a server still authorize a resource behind a React route guard?",
          "options": [
            "A context provider transmits its state to the server before rendering a page.",
            "A caller can request the resource directly without using the guarded screen.",
            "A rendered component signs its local state with the server verification key.",
            "A route guard establishes an encrypted session between the browser and API."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, what the program does and why it produces these results.",
          "keyPoints": [
            "`member` starts as null, so `Loom` first shows Loading.",
            "`me` resolves after 20 ms and sets the name with `signedIn` false.",
            "`signIn` updates the provider state, causing the context consumer to render again.",
            "The protected content is a client display condition, not server authorization."
          ],
          "modelAnswer": "At first `member` is null and `Loom` displays Loading. The fake `me` call then supplies a name but leaves the protected area behind a Sign in button. Clicking the button changes `signedIn` in the context provider state. The consumer renders the name and Pattern room after the update; a real resource would still need server authorization."
        }
      },
      {
        "id": "jwt-refresh-on-401-l2-s1-q17",
        "topicId": "jwt-refresh-on-401",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from 'react';\nlet renewed = false, pending = null, refreshCalls = 0;\nasync function api(route) {\n  await new Promise(resolve => setTimeout(resolve, 10));\n  if (route === '/refresh') { refreshCalls++; renewed = true; return { status: 200 }; }\n  return renewed ? { status: 200, name: route.slice(1) } : { status: 401 };\n}\nasync function request(route) {\n  let result = await api(route);\n  if (result.status === 401) {\n    if (!pending) pending = api('/refresh').finally(() => { pending = null; });\n    await pending;\n    result = await api(route);\n  }\n  return result;\n}\nexport default function App() {\n  const [screen, setScreen] = useState('Ready');\n  async function load() {\n    setScreen('Loading');\n    const [forecast, trail] = await Promise.all([request('/forecast'), request('/trail')]);\n    setScreen(forecast.name + ' ' + trail.name);\n    console.log(refreshCalls);\n  }\n  return <main><button onClick={load} disabled={screen === 'Loading'}>Load</button><p>{screen}</p></main>;\n}",
        "check": "(async () => { await click('Load'); await wait(200); return text('p') + '\\n' + logs(); })()",
        "partA": {
          "ask": "Click Load once, then wait 200 ms. Give the paragraph text on the first line and the captured console output on the second line.",
          "accepted": [
            "forecast trail\n1"
          ]
        },
        "partB": {
          "ask": "Why should a retry after token renewal have a limit?",
          "options": [
            "To stop repeated access failures from causing a repeated request loop.",
            "To make a failed renewal produce a valid token without server approval.",
            "To make a resource server preserve the original password in its response.",
            "To keep a valid access token from reaching more than one resource endpoint."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-attacks-l2-s1-q18",
        "topicId": "jwt-attacks",
        "set": 1,
        "environment": "node",
        "code": "import jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst unsigned = jwt.sign({ sub: 'puzzler', iat: 1000, exp: 2000 }, null, { algorithm: 'none' });\ntry {\n  jwt.verify(unsigned, secret, { algorithms: ['HS256'], clockTimestamp: 1500 });\n} catch (error) {\n  console.log(error.name);\n}\nconst leaked = jwt.sign({ sub: 'puzzler', iat: 1000, exp: 2000 }, 'puzzle');\nfor (const guess of ['marble', 'puzzle', 'riddle']) {\n  try {\n    jwt.verify(leaked, guess, { algorithms: ['HS256'], clockTimestamp: 1500 });\n    console.log(guess);\n    break;\n  } catch {}\n}",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "JsonWebTokenError\npuzzle"
          ]
        },
        "partB": {
          "ask": "Why is a leaked bearer token dangerous even with a strong signing secret?",
          "options": [
            "Its encoded payload contains enough information to reconstruct the secret.",
            "Its signature can be removed to extend the original token lifetime.",
            "Its holder can replay it while the server still accepts that credential.",
            "Its encoded header grants permission to change the server verification key."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-sessions-vs-tokens-l2-s2-q01",
        "topicId": "jwt-sessions-vs-tokens",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst express = require('express');\nconst app = express();\nconst cookieParser = require('cookie-parser');\napp.use(cookieParser());\nconst library = new Map([['desk', 'reader']]);\nconst pass = jwt.sign({sub:'reader',iat:100,exp:300}, secret);\napp.get('/session', (req,res) => res.sendStatus(library.has(req.cookies.sid)?200:401));\napp.get('/token', (req,res) => {\n  try { jwt.verify(pass,secret,{clockTimestamp:200}); res.sendStatus(200); }\n  catch { res.sendStatus(401); }\n});\n(async () => {\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconsole.log((await fetch(base+'/session',{headers:{Cookie:'sid=desk'}})).status);\nconsole.log((await fetch(base+'/session')).status);\nlibrary.clear();\nconsole.log((await fetch(base+'/token')).status);\nserver.closeAllConnections();\nserver.close();\n})();",
        "partA": {
          "ask": "What does this print? Give all lines in order, separated by line breaks.",
          "accepted": [
            "200\n401\n200"
          ]
        },
        "partB": {
          "ask": "What makes a credential a bearer credential?",
          "options": [
            "The credential carries the password needed to rebuild its authority.",
            "The credential binds requests to the browser that first received it.",
            "Possession of the credential is sufficient to present its authority.",
            "Possession of the credential establishes ownership of its signing key."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-password-hashing-l2-s2-q02",
        "topicId": "jwt-password-hashing",
        "set": 2,
        "environment": "node",
        "code": "const bcrypt = require('bcryptjs');\n(async () => {\n  const bakery = 'rye-and-sesame';\n  const first = await bcrypt.hash(bakery,4);\n  const second = await bcrypt.hash(bakery,4);\n  console.log(first !== second);\n  console.log(await bcrypt.compare(bakery,first),await bcrypt.compare(bakery,second));\n  console.log(first.slice(0,4),first.length);\n})();",
        "partA": {
          "ask": "What does this print? Give all lines in order, separated by line breaks.",
          "accepted": [
            "true\ntrue true\n$2b$ 60"
          ]
        },
        "partB": {
          "ask": "What is the purpose of bcrypt’s cost parameter?",
          "options": [
            "It controls the computational work required for a password check.",
            "It determines the number of distinct salts a server can generate.",
            "It determines the byte length of the stored password digest.",
            "It controls the maximum number of password attempts per account."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-structure-l2-s2-q03",
        "topicId": "jwt-structure",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst ticket = jwt.sign({sub:'balcony',iat:100,exp:300},secret);\nconst pieces = ticket.split('.');\nconst payload = JSON.parse(Buffer.from(pieces[1],'base64url').toString());\nconsole.log(payload.sub);\npayload.sub = 'stage';\npieces[1] = Buffer.from(JSON.stringify(payload)).toString('base64url');\ntry { jwt.verify(pieces.join('.'),secret,{clockTimestamp:200}); }\ncatch (error) { console.log(error.name); }",
        "partA": {
          "ask": "What does this print? Give all lines in order, separated by line breaks.",
          "accepted": [
            "balcony\nJsonWebTokenError"
          ]
        },
        "partB": {
          "ask": "What does the JWT header normally describe?",
          "options": [
            "It describes the account record and its current application permissions.",
            "It describes browser cookie settings such as path and transport flags.",
            "It describes the password derivation settings and the account salt.",
            "It describes token metadata such as the signing algorithm and type."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, what the program does and why.",
          "keyPoints": [
            "Base64URL decoding reveals the original `sub`.",
            "Changing `sub` changes the signed content.",
            "The retained signature fails `jwt.verify`."
          ],
          "modelAnswer": "The program splits the ticket and decodes its payload with `Buffer`. The original `sub` is printed as balcony. It then changes `sub` and keeps the original signature. Because the signed content changed, `jwt.verify` throws `JsonWebTokenError`."
        }
      },
      {
        "id": "jwt-sign-verify-l2-s2-q04",
        "topicId": "jwt-sign-verify",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst locker = jwt.sign({sub:'swimmer',iat:100,exp:300},secret);\nfor (const [key,clock] of [['wrong-demo-secret',200],[secret,301]]) {\n  try { jwt.verify(locker,key,{clockTimestamp:clock}); }\n  catch (error) { console.log(error.name); }\n}",
        "partA": {
          "ask": "What does this print? Give all lines in order, separated by line breaks.",
          "accepted": [
            "JsonWebTokenError\nTokenExpiredError"
          ]
        },
        "partB": {
          "ask": "Why configure an algorithm allowlist during token verification?",
          "options": [
            "It tells the issuer which token payload properties need encryption.",
            "It restricts accepted signature methods to the application’s intended choices.",
            "It restricts token lengths to those supported by the browser cache.",
            "It tells the client which account roles the application recognizes."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-claims-expiry-l2-s2-q05",
        "topicId": "jwt-claims-expiry",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst museum = jwt.sign({sub:'guide',iat:100,exp:300},secret);\nfor (const clock of [299,301]) {\n  try { console.log(jwt.verify(museum,secret,{clockTimestamp:clock}).sub); }\n  catch (error) { console.log(error.name); }\n}\nconst mistaken = jwt.sign({sub:'guide',iat:100,exp:300000},secret);\nconsole.log(Boolean(jwt.verify(mistaken,secret,{clockTimestamp:1000})));",
        "partA": {
          "ask": "What does this print? Give all lines in order, separated by line breaks.",
          "accepted": [
            "guide\nTokenExpiredError\ntrue"
          ]
        },
        "partB": {
          "ask": "What does the registered `iat` claim represent?",
          "options": [
            "The timestamp at which the account password expires.",
            "The timestamp at which the token was originally issued.",
            "The timestamp at which the token was last refreshed.",
            "The timestamp at which the server received this request."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-access-refresh-l2-s2-q06",
        "topicId": "jwt-access-refresh",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst express = require('express');\nconst app = express();\nconst {createHash} = require('node:crypto');\nconst digest = value => createHash('sha256').update(value).digest('hex');\nconst parcel = 'parcel-demo-refresh-credential';\nconst stored = digest(parcel);\nconst access = jwt.sign({sub:'courier',iat:100,exp:150},secret);\napp.get('/parcel', (req,res) => {\n  try { jwt.verify(req.headers.authorization.slice(7),secret,{clockTimestamp:200}); res.sendStatus(200); }\n  catch { res.sendStatus(401); }\n});\napp.post('/refresh',(req,res) => res.sendStatus(digest(req.headers['x-refresh']||'')===stored?200:401));\n(async () => {\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconsole.log((await fetch(base+'/parcel',{headers:{Authorization:'Bearer '+access}})).status);\nconsole.log((await fetch(base+'/refresh',{method:'POST',headers:{'x-refresh':parcel}})).status);\nconsole.log(stored===parcel,stored.length);\nserver.closeAllConnections();\nserver.close();\n})();",
        "partA": {
          "ask": "What does this print? Give all lines in order, separated by line breaks.",
          "accepted": [
            "401\n200\nfalse 64"
          ]
        },
        "partB": {
          "ask": "Why separate access credentials from refresh credentials?",
          "options": [
            "Access credentials recover passwords while refresh credentials preserve account names.",
            "Access credentials store profile preferences while refresh credentials store account roles.",
            "Access credentials identify browser engines while refresh credentials identify network providers.",
            "Access credentials authorize resource calls while refresh credentials obtain replacement access."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-token-storage-l2-s2-q07",
        "topicId": "jwt-token-storage",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst studio = 'studio-demo-bearer';\napp.get('/canvas',(req,res) => {\n  if(req.headers.authorization !== 'Bearer '+studio) return res.sendStatus(401);\n  res.cookie('studio','opaque',{httpOnly:true});\n  res.json({view:'canvas'});\n});\n(async () => {\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconsole.log((await fetch(base+'/canvas')).status);\nconst reply = await fetch(base+'/canvas',{headers:{Authorization:'Bearer '+studio}});\nconsole.log(reply.status);\nconsole.log((await reply.json()).view,reply.headers.get('set-cookie').includes('HttpOnly'));\nserver.closeAllConnections();\nserver.close();\n})();",
        "partA": {
          "ask": "This is Node fetch, which exposes response cookie headers; browser fetch filters them. What does the program print? Give all lines in order.",
          "accepted": [
            "401\n200\ncanvas true"
          ]
        },
        "partB": {
          "ask": "Which storage property is relevant to injected browser JavaScript?",
          "options": [
            "Browser local storage is readable by scripts executing within that same origin.",
            "Browser local storage requires a server signature before a script can read it.",
            "Browser local storage attaches its entries to outgoing requests as cookie headers.",
            "Browser local storage applies cookie path matching before exposing stored entries."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step, in your own words, what the program does and why.",
          "keyPoints": [
            "The route requires the matching `Authorization` header.",
            "The successful response contains `view` and an `HttpOnly` cookie.",
            "Node `fetch` exposes `Set-Cookie`; browser scripts cannot read that response header."
          ],
          "modelAnswer": "The first request lacks `Authorization` and receives 401. The second request supplies the bearer credential and receives 200. The body exposes canvas and Node `fetch` can inspect the cookie header. In a browser, `Set-Cookie` is filtered from script responses and `HttpOnly` prevents reading the cookie through `document.cookie`."
        }
      },
      {
        "id": "jwt-cookie-flags-l2-s2-q08",
        "topicId": "jwt-cookie-flags",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst cookieParser = require('cookie-parser');\napp.use(cookieParser());\napp.get('/leave',(req,res) => {\n  res.clearCookie('trail',{path:'/camp',httpOnly:true,secure:true,sameSite:'lax'});\n  res.send(req.cookies.trail || 'absent');\n});\n(async () => {\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst reply = await fetch(base+'/leave',{headers:{Cookie:'trail=hiker'}});\nconsole.log(reply.headers.get('set-cookie').replace(/; Expires=[^;]+/,''));\nconsole.log(await reply.text());\nserver.closeAllConnections();\nserver.close();\n})();",
        "partA": {
          "ask": "What does this print? Give all lines in order, separated by line breaks.",
          "accepted": [
            "trail=; Path=/camp; HttpOnly; Secure; SameSite=Lax\nhiker"
          ]
        },
        "partB": {
          "ask": "What is the unit of Express cookie option `maxAge`?",
          "options": [
            "It expresses a cookie lifetime as a number of seconds.",
            "It expresses a cookie lifetime as a number of minutes.",
            "It expresses a cookie lifetime as a number of milliseconds.",
            "It expresses a cookie lifetime as a number of requests."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-rotation-revocation-l2-s2-q09",
        "topicId": "jwt-rotation-revocation",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst {createHash} = require('node:crypto');\nconst digest = token => createHash('sha256').update(token).digest('hex');\nconst old = 'orchard-old-refresh', fresh = 'orchard-new-refresh';\nconst orchard = new Map([['picker',digest(old)]]);\napp.post('/rotate',(req,res) => {\n  if(orchard.get('picker')!==digest(req.headers['x-refresh']||'')) return res.sendStatus(401);\n  orchard.set('picker',digest(fresh)); res.send(fresh);\n});\napp.post('/logout',(req,res) => {orchard.delete('picker');res.sendStatus(204);});\n(async () => {\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst next = await (await fetch(base+'/rotate',{method:'POST',headers:{'x-refresh':old}})).text();\nconsole.log(orchard.get('picker')===next,orchard.get('picker').length);\nawait fetch(base+'/logout',{method:'POST'});\nconsole.log((await fetch(base+'/rotate',{method:'POST',headers:{'x-refresh':next}})).status);\nserver.closeAllConnections();\nserver.close();\n})();",
        "partA": {
          "ask": "What does this print? Give all lines in order, separated by line breaks.",
          "accepted": [
            "false 64\n401"
          ]
        },
        "partB": {
          "ask": "What does refresh token rotation mean?",
          "options": [
            "Moving a refresh credential from one browser tab to another.",
            "Reusing a refresh credential after changing its cookie path.",
            "Resigning an access credential when a profile page is loaded.",
            "Replacing a refresh credential when it is used successfully."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-login-route-l2-s2-q10",
        "topicId": "jwt-login-route",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst express = require('express');\nconst app = express();\nconst bcrypt = require('bcryptjs');\napp.use(express.json());\n(async () => {\nconst kiln = await bcrypt.hash('clay-pass',4);\napp.post('/login',async (req,res) => {\n  const {email,password} = req.body;\n  if(typeof email!=='string'||typeof password!=='string') return res.sendStatus(400);\n  if(email!=='potter@example.test'||!await bcrypt.compare(password,kiln)) return res.sendStatus(401);\n  res.json({accessToken:jwt.sign({sub:'potter',iat:100,exp:300},secret),refreshToken:'demo-pottery-refresh'});\n});\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst send = body => fetch(base+'/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});\nconst good = await send({email:'potter@example.test',password:'clay-pass'});\nconsole.log(good.status,Object.keys(await good.json()).sort().join(','));\nconsole.log((await send({password:'clay-pass'})).status);\nserver.closeAllConnections();\nserver.close();\n})();",
        "partA": {
          "ask": "What does this print? Give all lines in order, separated by line breaks.",
          "accepted": [
            "200 accessToken,refreshToken\n400"
          ]
        },
        "partB": {
          "ask": "Why use the same rejection message for an unknown email and a wrong password?",
          "options": [
            "It reduces password hashing work by combining multiple login attempts.",
            "It reduces account discovery through differences in the response wording.",
            "It makes browser cookie storage available before authentication succeeds.",
            "It lets a server validate login requests without parsing the request body."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-auth-middleware-l2-s2-q11",
        "topicId": "jwt-auth-middleware",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst express = require('express');\nconst app = express();\napp.use((req,res,next) => {\n  try { req.user=jwt.verify(req.headers.authorization.slice(7),secret,{clockTimestamp:200}); next(); }\n  catch { res.status(401).send('Sign in again'); }\n});\napp.get('/train',(req,res) => res.send(req.user.sub));\n(async () => {\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor(const exp of [300,150]) {\n  const badge=jwt.sign({sub:'conductor',iat:100,exp},secret);\n  const reply=await fetch(base+'/train',{headers:{Authorization:'Bearer '+badge}});\n  console.log(reply.status,await reply.text());\n}\nserver.closeAllConnections();\nserver.close();\n})();",
        "partA": {
          "ask": "What does this print? Give all lines in order, separated by line breaks.",
          "accepted": [
            "200 conductor\n401 Sign in again"
          ]
        },
        "partB": {
          "ask": "What distinguishes authentication from authorization?",
          "options": [
            "Authentication checks a presented identity; authorization decides its allowed actions.",
            "Authentication creates browser storage; authorization creates server database records.",
            "Authentication chooses allowed actions; authorization checks a presented identity.",
            "Authentication encrypts response bodies; authorization encrypts outgoing request headers."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-roles-ownership-l2-s2-q12",
        "topicId": "jwt-roles-ownership",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst express = require('express');\nconst app = express();\nconst archive = {owner:'curator'};\nconst directory = {curator:{role:'editor'}};\nconst badge = who => jwt.sign({sub:who,role:directory[who]?.role||'reader',iat:100,exp:300},secret);\nconst old = badge('curator');\ndirectory.curator.role='reader';\napp.get('/archive',(req,res) => {\n  let visitor;\n  try { visitor=jwt.verify(req.headers.authorization.slice(7),secret,{clockTimestamp:200}); }\n  catch { return res.sendStatus(401); }\n  if(visitor.sub!==archive.owner) return res.sendStatus(403);\n  res.send(visitor.role);\n});\n(async () => {\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor(const pass of [old,badge('guest')]) {\n  const reply=await fetch(base+'/archive',{headers:{Authorization:'Bearer '+pass}});\n  console.log(reply.status);\n  if(reply.ok) console.log(await reply.text());\n}\nserver.closeAllConnections();\nserver.close();\n})();",
        "partA": {
          "ask": "What does this print? Give all lines in order, separated by line breaks.",
          "accepted": [
            "200\neditor\n403"
          ]
        },
        "partB": {
          "ask": "What does a 403 response usually communicate for an authenticated caller?",
          "options": [
            "The caller must obtain a different cookie before the request can be parsed.",
            "The caller supplied a token whose signature could not establish identity.",
            "The caller has an established identity but lacks permission for this resource.",
            "The caller reached a resource whose login session could not be located."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step, in your own words, what the program does and why.",
          "keyPoints": [
            "The owner passes the `sub` ownership check.",
            "The old token retains its signed `role`.",
            "The guest is authenticated but receives 403."
          ],
          "modelAnswer": "The token for the curator is issued while the directory says editor. Changing the directory does not rewrite the token’s `role`. The route verifies that token and permits its owner, so it prints 200 and editor. The guest has a valid token but fails the ownership check and receives 403."
        }
      },
      {
        "id": "jwt-csrf-xss-l2-s2-q13",
        "topicId": "jwt-csrf-xss",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst escape = word => word.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');\napp.get('/note',(req,res) => {\n  res.cookie('garden','demo',{httpOnly:true,sameSite:'strict'});\n  res.send(escape('<script>alert(1)</script>'));\n});\n(async () => {\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst reply=await fetch(base+'/note');\nconsole.log(await reply.text());\nconsole.log(/SameSite=([^;]+)/.exec(reply.headers.get('set-cookie'))[1]);\nserver.closeAllConnections();\nserver.close();\n})();",
        "partA": {
          "ask": "What does this print? Give all lines in order, separated by line breaks.",
          "accepted": [
            "&lt;script&gt;alert(1)&lt;/script&gt;\nStrict"
          ]
        },
        "partB": {
          "ask": "How does CSRF differ from XSS?",
          "options": [
            "CSRF reads browser storage; XSS forges requests through a separate attacker origin.",
            "CSRF guesses password hashes; XSS replaces signed claims inside an access token.",
            "CSRF abuses ambient credentials; XSS executes injected script in a trusted origin.",
            "CSRF steals signing keys; XSS extends token expiration through browser cookie flags."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-rate-limit-login-l2-s2-q14",
        "topicId": "jwt-rate-limit-login",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst {rateLimit} = require('express-rate-limit');\napp.post('/login',rateLimit({windowMs:600000,limit:2}), (req,res) => res.status(401).send('Wrong vault code'));\n(async () => {\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor(let attempt=0;attempt<3;attempt++) {\n  const reply=await fetch(base+'/login',{method:'POST'});\n  console.log(reply.status);\n  if(reply.status===429) console.log(reply.headers.has('retry-after'));\n}\nserver.closeAllConnections();\nserver.close();\n})();",
        "partA": {
          "ask": "What does this print? Give all lines in order, separated by line breaks.",
          "accepted": [
            "401\n401\n429\ntrue"
          ]
        },
        "partB": {
          "ask": "Why consider both account and network address when limiting login attempts?",
          "options": [
            "They address distributed account guessing and abuse from shared network sources.",
            "They make cookie transport rules consistent across separate browser origins.",
            "They make successful passwords independent of the configured password hashing cost.",
            "They let the client calculate valid signatures without storing the signing secret."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-react-auth-l2-s2-q15",
        "topicId": "jwt-react-auth",
        "set": 2,
        "environment": "react",
        "code": "import {createContext,useContext,useState} from 'react';\nconst Theatre = createContext(null);\nconst signIn = () => new Promise(resolve => setTimeout(() => resolve('Usher'),20));\nfunction Lobby() {\n  const {member,enter,leave} = useContext(Theatre);\n  return member ? <><p>Backstage {member}</p><button onClick={leave}>Sign out</button></>\n    : <><p>Lobby</p><button onClick={enter}>Sign in</button></>;\n}\nexport default function App() {\n  const [member,setMember] = useState(null);\n  const enter = async () => setMember(await signIn());\n  return <Theatre.Provider value={{member,enter,leave:()=>setMember(null)}}><Lobby /></Theatre.Provider>;\n}",
        "check": "(async () => { await click(\"Sign in\"); await wait(80); const before=text(\"p\"); await click(\"Sign out\"); await wait(80); return before+\"\\n\"+text(\"p\"); })()",
        "partA": {
          "ask": "Click Sign in and wait 80 ms, then read the paragraph. Click Sign out and wait 80 ms, then read it again. Give the two paragraph texts on separate lines.",
          "accepted": [
            "Backstage Usher\nLobby"
          ]
        },
        "partB": {
          "ask": "What security boundary does a React protected view provide?",
          "options": [
            "It establishes resource permissions for requests sent directly to the API.",
            "It controls visible navigation while the API enforces resource permissions.",
            "It encrypts credentials before browser scripts can inspect component state.",
            "It validates token signatures before the API accepts browser session cookies."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-refresh-on-401-l2-s2-q16",
        "topicId": "jwt-refresh-on-401",
        "set": 2,
        "environment": "react",
        "code": "import {useState} from 'react';\nlet pending=null, calls=0, fresh=false, fail=false;\nconst pause=()=>new Promise(resolve=>setTimeout(resolve,20));\nasync function api() { await pause(); return fresh ? 200 : 401; }\nfunction refresh() {\n  if(!pending) pending=(async()=>{\n    calls++; console.log(calls); await pause();\n    if(fail) throw Error('expired');\n    fresh=true;\n  })().finally(()=>{pending=null;});\n  return pending;\n}\nasync function request() {\n  if(await api()===401) { await refresh(); return api(); }\n  return 200;\n}\nexport default function App() {\n  const [screen,setScreen]=useState('Harbor ready');\n  async function load() {\n    try { await Promise.all([request(),request()]); setScreen('Harbor loaded'); }\n    catch { setScreen('Sign in required'); }\n  }\n  function expire() { fresh=false; fail=true; load(); }\n  return <><p>{screen}</p><button onClick={load}>Load</button><button onClick={expire}>Expire</button></>;\n}",
        "check": "(async () => { await click(\"Load\"); await wait(180); const first=logs(); await click(\"Expire\"); await wait(180); return first+\"\\n\"+text(\"p\"); })()",
        "partA": {
          "ask": "Click Load and wait 180 ms. Give the console line recorded so far. Then click Expire, wait 180 ms, and give the paragraph text as the second line.",
          "accepted": [
            "1\nSign in required"
          ]
        },
        "partB": {
          "ask": "When should a client usually attempt refresh after an API rejection?",
          "options": [
            "When a resource is missing and the server responds with a routing error.",
            "When a permission check fails and the server denies the requested action.",
            "When a payload check fails and the server rejects the submitted fields.",
            "When an access credential expires and the server indicates authentication failure."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, what the program does and why.",
          "keyPoints": [
            "Concurrent 401 responses share `pending`.",
            "One refresh sets `fresh` and the requests retry.",
            "The later refresh throws when `fail` is true.",
            "The catch handler displays Sign in required."
          ],
          "modelAnswer": "The first pair of requests receives 401 and shares the promise in `pending`, so the first console line is 1. The successful refresh sets `fresh` and the requests retry. Clicking Expire resets `fresh` and makes the next shared refresh fail. The handler catches that failure and shows Sign in required."
        }
      },
      {
        "id": "jwt-attacks-l2-s2-q17",
        "topicId": "jwt-attacks",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst aquarium = jwt.sign({sub:'keeper',role:'feeder',iat:100,exp:300},'fish');\nfor(const guess of ['coral','fish','kelp']) {\n  try {\n    jwt.verify(aquarium,guess,{clockTimestamp:200,algorithms:['HS256']});\n    console.log(guess); break;\n  } catch {}\n}\nconsole.log(jwt.decode(aquarium).role);",
        "partA": {
          "ask": "What does this print? Give all lines in order, separated by line breaks.",
          "accepted": [
            "fish\nfeeder"
          ]
        },
        "partB": {
          "ask": "What risk does a leaked bearer access token create?",
          "options": [
            "A holder can impersonate its subject within the leaked token’s effective permissions.",
            "A holder can recover its signing key by reversing the token’s signature bytes.",
            "A holder can change its signed role by reencoding the token’s payload segment.",
            "A holder can reset its expiration by copying the token into a different browser cookie."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-oauth-oidc-l2-s2-q18",
        "topicId": "jwt-oauth-oidc",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst express = require('express');\nconst app = express();\nconst observatory = jwt.sign({sub:'astronomer',email:'sky@example.test',iss:'https://issuer.example',aud:'telescope',iat:100,exp:300},secret);\napp.get('/callback',(req,res) => {\n  if(req.query.state!=='saved-demo-state') return res.sendStatus(400);\n  res.sendStatus(204);\n});\n(async () => {\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconsole.log((await fetch(base+'/callback?state=foreign-state')).status);\nconsole.log(jwt.decode(observatory).email);\nserver.closeAllConnections();\nserver.close();\n})();",
        "partA": {
          "ask": "What does this print? Give all lines in order, separated by line breaks.",
          "accepted": [
            "400\nsky@example.test"
          ]
        },
        "partB": {
          "ask": "What does OpenID Connect add to OAuth authorization flows?",
          "options": [
            "A cookie clearing mechanism that replaces access credential verification.",
            "A password hashing mechanism that replaces provider authentication screens.",
            "An identity layer with ID tokens describing the authenticated subject.",
            "A request throttling mechanism that replaces callback state validation."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-sessions-vs-tokens-l2-s3-q01",
        "topicId": "jwt-sessions-vs-tokens",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nimport cookieParser from 'cookie-parser';\nconst app = express();\napp.use(cookieParser());\nconst librarySessions = new Map();\napp.post('/login', (req, res) => {\n  librarySessions.set('library-pass', 'reader');\n  res.cookie('sid', 'library-pass').sendStatus(204);\n});\napp.get('/shelf', (req, res) => {\n  const reader = librarySessions.get(req.cookies.sid);\n  res.status(reader ? 200 : 401).json({ reader: reader ?? 'guest' });\n});\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst login = await fetch(base + '/login', { method: 'POST' });\nconst cookie = login.headers.get('set-cookie').split(';')[0];\nconst absent = await fetch(base + '/shelf');\nconsole.log(absent.status);\nconst remembered = await fetch(base + '/shelf', { headers: { Cookie: cookie } });\nconsole.log(remembered.status, (await remembered.json()).reader);\nlibrarySessions.clear();\nconst forgotten = await fetch(base + '/shelf', { headers: { Cookie: cookie } });\nconsole.log(forgotten.status, (await forgotten.json()).reader);\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the three lines in order.",
          "accepted": [
            "401\n200 reader\n401 guest"
          ]
        },
        "partB": {
          "ask": "What is the usual purpose of an opaque session cookie?",
          "options": [
            "A session cookie stores the password so the server can repeat the login.",
            "A session cookie carries the account record so the server can skip a lookup.",
            "A session cookie identifies server state used to recognize a later request.",
            "A session cookie encrypts the response so the client can trust its contents."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-password-hashing-l2-s3-q02",
        "topicId": "jwt-password-hashing",
        "set": 3,
        "environment": "node",
        "code": "import bcrypt from 'bcryptjs';\nconst bakeryHash = await bcrypt.hash('rye-door', 4);\nconsole.log(bakeryHash.slice(0, 4), bakeryHash.length);\nconsole.log(await bcrypt.compare('rye-door', bakeryHash));\nconsole.log(await bcrypt.compare('rye-doors', bakeryHash));",
        "partA": {
          "ask": "What does this print? Give the three lines, including the prefix and length.",
          "accepted": [
            "$2b$ 60\ntrue\nfalse"
          ]
        },
        "partB": {
          "ask": "Why does password hashing use a fresh salt?",
          "options": [
            "A fresh salt makes equal passwords produce different hashes in storage.",
            "A random salt encrypts stored password hashes for later recovery during login.",
            "A salt provides the private key stored separately from stored password hashes.",
            "A salt sets the costly work factor used for checking submitted passwords."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-structure-l2-s3-q03",
        "topicId": "jwt-structure",
        "set": 3,
        "environment": "node",
        "code": "import jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst ticket = jwt.sign({ sub: 'balcony', iat: 1000, exp: 2000 }, secret);\nconst pieces = ticket.split('.');\nconsole.log(pieces.length, jwt.decode(ticket, { complete: true }).header.alg);\npieces[1] = Buffer.from(JSON.stringify({ sub: 'stage', iat: 1000, exp: 2000 })).toString('base64url');\ntry {\n  jwt.verify(pieces.join('.'), secret, { clockTimestamp: 1500 });\n} catch (error) { console.log(error.name); }",
        "partA": {
          "ask": "What does this print? Give the two lines in order.",
          "accepted": [
            "3 HS256\nJsonWebTokenError"
          ]
        },
        "partB": {
          "ask": "Which statement describes the parts of a typical signed JWT?",
          "options": [
            "The payload is encrypted, so its claims require the signing secret to read.",
            "The signature stores a backup copy of the claims for recovering a payload.",
            "The header is a server session identifier used to retrieve the token claims.",
            "The payload is encoded JSON, so its claims are readable without the secret."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how `ticket` is inspected and changed, and why verification has this result.",
          "keyPoints": [
            "`ticket` has three dot-separated parts.",
            "`jwt.decode` exposes the header without checking the signature.",
            "`pieces[1]` is replaced while the original signature is kept.",
            "`jwt.verify` rejects the changed signed content."
          ],
          "modelAnswer": "`ticket` is split into three parts, and its decoded header reports `HS256`. The code replaces the payload with a different `sub` but keeps the signature. That signature was calculated for the original encoded header and payload. At the fixed verification time the claims are within their lifetime, but the signature does not match, so `jwt.verify` throws `JsonWebTokenError`."
        }
      },
      {
        "id": "jwt-sign-verify-l2-s3-q04",
        "topicId": "jwt-sign-verify",
        "set": 3,
        "environment": "node",
        "code": "import jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst gymPass = jwt.sign({ sub: 'climber', iat: 1000, exp: 1200 }, secret);\ntry {\n  jwt.verify(gymPass, secret, { clockTimestamp: 1300 });\n} catch (error) { console.log(error.name); }\nconst renewedPass = jwt.sign({ sub: 'climber', iat: 1300, exp: 2200 }, secret);\nconsole.log(jwt.verify(renewedPass, secret, { clockTimestamp: 1400 }).sub);",
        "partA": {
          "ask": "What does this print? Give the error name and then the subject on separate lines.",
          "accepted": [
            "TokenExpiredError\nclimber"
          ]
        },
        "partB": {
          "ask": "How are keys used when a signed JWT uses `HS256`?",
          "options": [
            "With `HS256`, the verifier uses a public key derived from the signing secret.",
            "With `HS256`, the signer and verifier share a secret that stays private.",
            "With `HS256`, the recipient uses the encoded header as the verification key.",
            "With `HS256`, the browser keeps a signing key that the server uses to verify."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-claims-expiry-l2-s3-q05",
        "topicId": "jwt-claims-expiry",
        "set": 3,
        "environment": "node",
        "code": "import jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst museumPass = jwt.sign({ sub: 'visitor', iat: 1700000000, exp: 1700000060000 }, secret);\ntry {\n  jwt.verify(museumPass, secret, { clockTimestamp: 1700003600 });\n  console.log(true);\n} catch { console.log(false); }\nconst shortPass = jwt.sign({ sub: 'guide', iat: 1700000000 }, secret, { expiresIn: '15m' });\nconst claims = jwt.verify(shortPass, secret, { clockTimestamp: 1700000010 });\nconsole.log(claims.exp - claims.iat);",
        "partA": {
          "ask": "What does this print? Give the validity boolean and the lifetime in seconds on separate lines.",
          "accepted": [
            "true\n900"
          ]
        },
        "partB": {
          "ask": "What is the purpose of the standard `sub` claim?",
          "options": [
            "The `sub` claim is a timestamp that records when the credential was issued.",
            "The `sub` claim identifies the principal that a signed token makes claims about.",
            "The `sub` claim is the shared key used by the receiver to check signatures.",
            "The `sub` claim names the intended API that should accept the credential."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-access-refresh-l2-s3-q06",
        "topicId": "jwt-access-refresh",
        "set": 3,
        "environment": "node",
        "code": "import jwt from 'jsonwebtoken';\nimport { createHash } from 'node:crypto';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst access = jwt.sign({ sub: 'planter', iat: 1000 }, secret, { expiresIn: 900 });\nconst refresh = jwt.sign({ sub: 'planter', iat: 1000 }, secret, { expiresIn: '7d' });\nconst greenhouseHash = createHash('sha256').update(refresh).digest('hex');\nconsole.log(greenhouseHash === refresh, greenhouseHash.length);\nconst accessClaims = jwt.verify(access, secret, { clockTimestamp: 1100 });\nconst refreshClaims = jwt.verify(refresh, secret, { clockTimestamp: 1100 });\nconsole.log(((refreshClaims.exp - accessClaims.exp) / 86400).toFixed(3));",
        "partA": {
          "ask": "What does this print? Give the comparison and hash length, then the lifetime difference in days to three decimal places.",
          "accepted": [
            "false 64\n6.990"
          ]
        },
        "partB": {
          "ask": "What is the usual purpose of a refresh credential?",
          "options": [
            "A refresh credential authorizes resource requests instead of the access credential.",
            "A refresh credential transports the password needed to repeat the original sign-in.",
            "A refresh credential supplies the signing secret used to validate an access credential.",
            "A refresh credential obtains new access credentials from an authorization service."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-token-storage-l2-s3-q07",
        "topicId": "jwt-token-storage",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\napp.post('/studio-login', (req, res) => {\n  const studioToken = jwt.sign({ sub: 'potter', iat: 1000, exp: 2000 }, secret);\n  res.cookie('studio', studioToken, { httpOnly: true }).json({ name: 'potter' });\n});\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst reply = await fetch(base + '/studio-login', { method: 'POST' });\nconst body = await reply.json();\nconsole.log(body.name, reply.headers.has('set-cookie'));\nconsole.log(reply.headers.get('set-cookie').includes('HttpOnly'));\nconsole.log(Object.hasOwn(body, 'token'));\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "This client runs in Node, whose `fetch` exposes `Set-Cookie`. What does it print? Give all three lines; do not apply browser header filtering.",
          "accepted": [
            "potter true\ntrue\nfalse"
          ]
        },
        "partB": {
          "ask": "What protection does a browser apply for an `HttpOnly` cookie?",
          "options": [
            "`HttpOnly` blocks cookie access through browser script APIs such as `document.cookie`.",
            "`HttpOnly` makes the browser store an encrypted credential that its server must decrypt.",
            "`HttpOnly` limits cookie transmission to requests made by a foreground browser page.",
            "`HttpOnly` checks the origin of a cookie-bearing request before the browser sends it."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step, in your own words, what this Node client reads and how browser script access would differ.",
          "keyPoints": [
            "The response body contains `name` and has no `token` property.",
            "Node `fetch` exposes `Set-Cookie`, including its `HttpOnly` attribute.",
            "Browser response APIs filter `Set-Cookie` from script access.",
            "`HttpOnly` also prevents reading the stored cookie via `document.cookie`."
          ],
          "modelAnswer": "The server signs a token and sends it in an `HttpOnly` cookie, while the JSON body contains the name. Node exposes `Set-Cookie` to this client, so it can test the header and its attribute. The body has no `token` property. A browser filters `Set-Cookie` from response headers visible to scripts, and `HttpOnly` prevents reading the stored cookie through `document.cookie`."
        }
      },
      {
        "id": "jwt-cookie-flags-l2-s3-q08",
        "topicId": "jwt-cookie-flags",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nimport cookieParser from 'cookie-parser';\nconst app = express();\napp.use(cookieParser());\napp.get('/ferry', (req, res) => {\n  console.log(req.cookies.berth);\n  res.cookie('ferry', 'deck', { httpOnly: true, sameSite: 'lax', maxAge: 60000 }).sendStatus(204);\n});\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst reply = await fetch(base + '/ferry', { headers: { Cookie: 'berth=window' } });\nconsole.log(reply.headers.get('set-cookie').split(';').filter(part => !part.trim().startsWith('Expires=')).join(';'));\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the parsed cookie value and then the cookie header with the expiry date removed.",
          "accepted": [
            "window\nferry=deck; Max-Age=60; Path=/; HttpOnly; SameSite=Lax"
          ]
        },
        "partB": {
          "ask": "What does adding the `Secure` cookie attribute normally tell a browser?",
          "options": [
            "`Secure` makes browser scripts unable to read the stored cookie through cookie APIs.",
            "`Secure` restricts a cookie to requests whose destination matches the page origin.",
            "`Secure` restricts cookie transmission to secure transport, usually by using HTTPS.",
            "`Secure` encrypts a cookie value using a private key shared with the destination."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-rotation-revocation-l2-s3-q09",
        "topicId": "jwt-rotation-revocation",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nimport { createHash } from 'node:crypto';\nconst app = express();\napp.use(express.json());\nconst digest = value => createHash('sha256').update(value).digest('hex');\nconst active = new Set([digest('harbor-first')]);\nlet serial = 0;\napp.post('/refresh', (req, res) => {\n  if (!active.delete(digest(req.body.refresh))) return res.sendStatus(401);\n  const next = 'harbor-' + ++serial;\n  active.add(digest(next));\n  res.json({ refresh: next });\n});\napp.post('/logout', (req, res) => {\n  active.delete(digest(req.body.refresh));\n  res.sendStatus(204);\n});\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst post = (route, refresh) => fetch(base + route, {\n  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh })\n});\nconst first = await post('/refresh', 'harbor-first');\nconsole.log(first.status);\nconst rotated = (await first.json()).refresh;\nconsole.log((await post('/refresh', 'harbor-first')).status);\nawait post('/logout', rotated);\nconsole.log((await post('/refresh', rotated)).status);\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the first refresh, old-token retry, and post-logout refresh statuses on separate lines.",
          "accepted": [
            "200\n401\n401"
          ]
        },
        "partB": {
          "ask": "Why store a hash of a high-entropy refresh credential instead of its raw value?",
          "options": [
            "Hashing stored refresh credentials makes their raw values recoverable during an audit.",
            "Hashing stored refresh credentials reduces their direct reuse after a database disclosure.",
            "Hashing stored refresh credentials transfers the token expiry checks to the database engine.",
            "Hashing stored refresh credentials makes browser storage safe from injected page scripts."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-login-route-l2-s3-q10",
        "topicId": "jwt-login-route",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nimport bcrypt from 'bcryptjs';\nimport jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\napp.use(express.json());\nconst cafeHash = await bcrypt.hash('roast-key', 4);\napp.post('/login', async (req, res) => {\n  const { email, password } = req.body;\n  if (typeof email !== 'string' || typeof password !== 'string') return res.status(400).json({ message: 'Missing fields' });\n  const found = email === 'roaster@cafe.test';\n  const matches = await bcrypt.compare(password, cafeHash);\n  if (!found || !matches) return res.status(401).json({ message: 'Invalid credentials' });\n  res.json({ token: jwt.sign({ sub: 'roaster', iat: 1000, exp: 2000 }, secret) });\n});\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const body of [\n  { password: 'roast-key' },\n  { email: 'roaster@cafe.test', password: 'wrong' },\n  { email: 'absent@cafe.test', password: 'roast-key' }\n]) {\n  const reply = await fetch(base + '/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });\n  const result = await reply.json();\n  console.log(reply.status, result.message);\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the status and message for the three login attempts, in order.",
          "accepted": [
            "400 Missing fields\n401 Invalid credentials\n401 Invalid credentials"
          ]
        },
        "partB": {
          "ask": "What is a useful reason to rate-limit a password login endpoint?",
          "options": [
            "Rate limiting helps reduce repeated password guesses against a login endpoint.",
            "Rate limiting replaces password hashing by making database reads less frequent.",
            "Rate limiting proves that the browser sent a legitimate login request.",
            "Rate limiting prevents stolen credentials from being accepted during sign-in."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-auth-middleware-l2-s3-q11",
        "topicId": "jwt-auth-middleware",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\napp.use('/workbench', (req, res, next) => {\n  const token = req.get('authorization')?.split(' ')[1];\n  if (!token) return res.status(401).json({ message: 'Missing token' });\n  try {\n    req.user = jwt.verify(token, secret, { clockTimestamp: 1500 });\n    next();\n  } catch (error) {\n    res.status(401).json({ message: error.name === 'TokenExpiredError' ? 'Expired token' : 'Invalid token' });\n  }\n});\napp.get('/workbench', (req, res) => res.json({ name: req.user.sub }));\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst expired = jwt.sign({ sub: 'carver', iat: 1000, exp: 1200 }, secret);\nconst denied = await fetch(base + '/workbench', { headers: { Authorization: 'Bearer ' + expired } });\nconsole.log(denied.status, (await denied.json()).message);\nconsole.log((await fetch(base + '/workbench')).status);\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the expired-token status and message, then the missing-token status.",
          "accepted": [
            "401 Expired token\n401"
          ]
        },
        "partB": {
          "ask": "What is the role of `req.user` in this middleware pattern?",
          "options": [
            "`req.user` persists across later requests so the middleware can skip their verification.",
            "`req.user` is a built-in Express identity that the framework fills from a bearer token.",
            "`req.user` contains the raw signing secret so later handlers can mint fresh credentials.",
            "`req.user` can hold verified claims for later handlers in the current request."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-roles-ownership-l2-s3-q12",
        "topicId": "jwt-roles-ownership",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\nconst archiveRecord = { sub: 'curator', role: 'admin' };\nconst oldPass = jwt.sign({ ...archiveRecord, iat: 1000, exp: 2000 }, secret);\narchiveRecord.role = 'user';\nconst newPass = jwt.sign({ ...archiveRecord, iat: 1000, exp: 2000 }, secret);\napp.use((req, res, next) => {\n  try {\n    req.user = jwt.verify(req.get('authorization').slice(7), secret, { clockTimestamp: 1500 });\n    next();\n  } catch { res.sendStatus(401); }\n});\napp.get('/role', (req, res) => res.json({ role: req.user.role }));\napp.get('/admin', (req, res) => res.sendStatus(req.user.role === 'admin' ? 200 : 403));\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst visit = (route, pass) => fetch(base + route, { headers: { Authorization: 'Bearer ' + pass } });\nconsole.log((await (await visit('/role', oldPass)).json()).role);\nconsole.log((await visit('/admin', newPass)).status);\nconsole.log((await visit('/admin', oldPass)).status);\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the old-token role, new-token admin-route status, and old-token admin-route status.",
          "accepted": [
            "admin\n403\n200"
          ]
        },
        "partB": {
          "ask": "How does a resource ownership check usually work?",
          "options": [
            "An ownership check confirms that a resource identifier is well formed before using it.",
            "An ownership check confirms that a resource identifier was signed with the login secret.",
            "An ownership check compares the authenticated subject with the resource owner identifier.",
            "An ownership check compares the token expiry with the resource creation timestamp."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step, in your own words, why changing the archive record leads to these route results.",
          "keyPoints": [
            "`oldPass` was signed with `role` set to `admin`.",
            "Changing `archiveRecord.role` does not rewrite `oldPass`.",
            "`newPass` contains the updated `user` role and gets `403` from `/admin`.",
            "The route trusts the verified role claim without consulting the current record."
          ],
          "modelAnswer": "`oldPass` captures the `admin` role before the record changes. Updating `archiveRecord.role` affects the claims signed into `newPass`, but leaves the old token intact. The middleware verifies the token and attaches its claims without reading the record. The new token therefore gets `403` from `/admin`, while the still-valid old token retains admin access."
        }
      },
      {
        "id": "jwt-csrf-xss-l2-s3-q13",
        "topicId": "jwt-csrf-xss",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.get('/chess-login', (req, res) => {\n  res.cookie('chess', 'member-pass', { httpOnly: true, sameSite: 'lax' }).sendStatus(204);\n});\napp.post('/move', (req, res) => {\n  if (req.get('origin') !== 'https://chess.example') return res.sendStatus(403);\n  res.sendStatus(204);\n});\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst login = await fetch(base + '/chess-login');\nconst header = login.headers.get('set-cookie');\nconsole.log(header.match(/SameSite=([^;]+)/)[1]);\nconst cookie = header.split(';')[0];\nfor (const origin of ['https://chess.example', 'https://foreign.example']) {\n  const reply = await fetch(base + '/move', { method: 'POST', headers: { Origin: origin, Cookie: cookie } });\n  console.log(reply.status);\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the cookie attribute value and then the two request statuses.",
          "accepted": [
            "Lax\n204\n403"
          ]
        },
        "partB": {
          "ask": "How do XSS and CSRF differ as attack mechanisms?",
          "options": [
            "XSS runs injected script in a trusted page; CSRF abuses credentials sent with a request.",
            "XSS guesses passwords through a login form; CSRF reads secrets from a database dump.",
            "XSS reuses a captured TLS certificate; CSRF modifies a JWT signature inside a browser.",
            "XSS changes the server signing algorithm; CSRF decodes claims in an access credential."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-react-auth-l2-s3-q14",
        "topicId": "jwt-react-auth",
        "set": 3,
        "environment": "react",
        "code": "import { createContext, useContext, useEffect, useState } from 'react';\nconst GalleryAuth = createContext(null);\nconst readMe = () => new Promise(resolve => setTimeout(() => resolve({ name: 'painter' }), 20));\nfunction GalleryGate() {\n  const { loading, member, signOut } = useContext(GalleryAuth);\n  if (loading) return <p>Loading</p>;\n  if (!member) return <p>Sign in to view gallery</p>;\n  return <><p>Welcome {member.name}</p><button onClick={signOut}>Sign out</button></>;\n}\nexport default function App() {\n  const [member, setMember] = useState(null);\n  const [loading, setLoading] = useState(true);\n  useEffect(() => {\n    let active = true;\n    readMe().then(found => { if (active) { setMember(found); setLoading(false); } });\n    return () => { active = false; };\n  }, []);\n  return <GalleryAuth.Provider value={{ loading, member, signOut: () => setMember(null) }}>\n    <GalleryGate />\n  </GalleryAuth.Provider>;\n}",
        "check": "(async () => { await wait(100); const before = text(\"p\"); await click(\"Sign out\"); await wait(60); return before + \"\\n\" + text(\"p\"); })()",
        "partA": {
          "ask": "After mounting, wait 100 ms and read the paragraph. Click Sign out, wait 60 ms, and read the paragraph again. Give the two paragraph texts on separate lines.",
          "accepted": [
            "Welcome painter\nSign in to view gallery"
          ]
        },
        "partB": {
          "ask": "What security role does a client route guard have?",
          "options": [
            "A client route guard grants API permissions by hiding pages from signed-out visitors.",
            "A client route guard verifies server signatures through the displayed account name.",
            "A client route guard makes stored browser credentials inaccessible to injected scripts.",
            "A client route guard guides navigation, while the API still enforces access permissions."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-refresh-on-401-l2-s3-q15",
        "topicId": "jwt-refresh-on-401",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from 'react';\nconst pause = () => new Promise(resolve => setTimeout(resolve, 10));\nasync function requestSupply(renewed) {\n  await pause();\n  return renewed ? { status: 200, label: 'Supplies ready' } : { status: 401 };\n}\nasync function refreshPass(allowed) {\n  await pause();\n  if (!allowed) throw new Error('refresh rejected');\n}\nasync function withRefresh(allowed) {\n  let reply = await requestSupply(false);\n  if (reply.status === 401) {\n    await refreshPass(allowed);\n    reply = await requestSupply(true);\n  }\n  return reply.label;\n}\nexport default function App() {\n  const [message, setMessage] = useState('Workshop ready');\n  async function load(allowed) {\n    setMessage('Loading');\n    try { setMessage(await withRefresh(allowed)); }\n    catch { setMessage('Please sign in'); }\n  }\n  return <><p>{message}</p><button onClick={() => load(true)}>Load supplies</button>\n    <button onClick={() => load(false)}>Expired refresh</button></>;\n}",
        "check": "(async () => { await click(\"Load supplies\"); await wait(120); const first = text(\"p\"); await click(\"Expired refresh\"); await wait(120); return first + \"\\n\" + text(\"p\"); })()",
        "partA": {
          "ask": "Click Load supplies and wait 120 ms, then read the paragraph. Click Expired refresh and wait 120 ms, then read it again. Give the two paragraph texts on separate lines.",
          "accepted": [
            "Supplies ready\nPlease sign in"
          ]
        },
        "partB": {
          "ask": "What is a sound design principle for retrying an authenticated request?",
          "options": [
            "A refresh flow should store the account password in page state for later retries.",
            "A refresh flow should bound retries so rejected credentials cannot cause a loop.",
            "A refresh flow should treat a forbidden response as proof that a password expired.",
            "A refresh flow should extend a signed expiry by editing the decoded claim locally."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-attacks-l2-s3-q16",
        "topicId": "jwt-attacks",
        "set": 3,
        "environment": "node",
        "code": "import jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst vaultPass = jwt.sign({ sub: 'keeper', role: 'auditor', iat: 1000, exp: 2000 }, secret);\nconsole.log(jwt.decode(vaultPass).role);\nconst pack = value => Buffer.from(JSON.stringify(value)).toString('base64url');\nconst unsigned = pack({ alg: 'none', typ: 'JWT' }) + '.' + pack({ sub: 'keeper', role: 'admin', iat: 1000, exp: 2000 }) + '.';\ntry {\n  jwt.verify(unsigned, secret, { algorithms: ['HS256'], clockTimestamp: 1500 });\n} catch (error) { console.log(error.name); }",
        "partA": {
          "ask": "What does this print? Give the decoded role and the verification error name on separate lines.",
          "accepted": [
            "auditor\nJsonWebTokenError"
          ]
        },
        "partB": {
          "ask": "What attack becomes practical when an HMAC signing secret is easy to guess?",
          "options": [
            "A weak HMAC secret lets an attacker recover the plaintext password from token claims.",
            "A weak HMAC secret lets an attacker change a server clock by rewriting token timestamps.",
            "A weak HMAC secret permits offline key guessing using a captured signed token as a check.",
            "A weak HMAC secret makes the token payload unreadable until a browser completes login."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step, in your own words, why the role is readable but the unsigned token is rejected.",
          "keyPoints": [
            "`jwt.decode` reads the encoded payload without using `secret`.",
            "Decoding is not signature verification or proof of a trusted role.",
            "`unsigned` has `alg` set to `none` and an empty signature.",
            "`jwt.verify` requires a signed token under the configured `HS256` policy."
          ],
          "modelAnswer": "`jwt.decode` reads the original payload and returns its `auditor` role without needing the secret. That operation does not establish that claims are trustworthy. The constructed `unsigned` token claims `admin` but has no signature. Verification with a secret and an `HS256` allowlist rejects it with `JsonWebTokenError`."
        }
      },
      {
        "id": "jwt-provider-or-build-l2-s3-q17",
        "topicId": "jwt-provider-or-build",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst localKey = 'demo-local-secret-at-least-32-characters!';\nconst issuerKey = 'demo-issuer-secret-at-least-32-characters!';\nconst app = express();\nconst guard = (key, policy) => (req, res, next) => {\n  try {\n    req.user = jwt.verify(req.get('authorization').slice(7), key, { ...policy, clockTimestamp: 1500 });\n    next();\n  } catch (error) { res.status(401).json({ error: error.name }); }\n};\napp.get('/local', guard(localKey, { algorithms: ['HS256'] }), (req, res) => res.sendStatus(200));\napp.get('/provider', guard(issuerKey, { algorithms: ['HS256'], issuer: 'https://identity.example', audience: 'trail-api' }), (req, res) => res.sendStatus(200));\nconst local = jwt.sign({ sub: 'hiker', iat: 1000, exp: 2000 }, localKey);\nconst providerPass = audience => jwt.sign({ sub: 'ranger', iss: 'https://identity.example', aud: audience, iat: 1000, exp: 2000 }, issuerKey);\nconst server = app.listen(0);\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst visit = (route, token) => fetch(base + route, { headers: { Authorization: 'Bearer ' + token } });\nconsole.log((await visit('/local', local)).status);\nconsole.log((await visit('/provider', providerPass('trail-api'))).status);\nconst wrong = await visit('/provider', providerPass('weather-api'));\nconsole.log((await wrong.json()).error);\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "This uses a local shared-key stand-in for an identity provider. What does it print? Give the two statuses and then the wrong-audience error name.",
          "accepted": [
            "200\n200\nJsonWebTokenError"
          ]
        },
        "partB": {
          "ask": "What responsibility split is typical when an application uses an identity provider?",
          "options": [
            "An identity provider takes over resource ownership decisions inside an application API.",
            "An identity provider manages sign-in while the application enforces resource permissions.",
            "An identity provider replaces API validation with claims supplied by browser page state.",
            "An identity provider makes signed tokens unnecessary when an API serves protected content."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-testing-auth-l2-s3-q18",
        "topicId": "jwt-testing-auth",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst request = require('supertest');\nconst app = express();\napp.use(express.json());\nconst theaterSessions = new Set();\napp.post('/login', (req, res) => {\n  if (req.body.pass !== 'curtain') return res.sendStatus(401);\n  theaterSessions.add('usher-session');\n  res.cookie('seat', 'usher-session').sendStatus(204);\n});\napp.get('/booth', (req, res) => {\n  const pass = req.get('cookie')?.split('=')[1];\n  res.sendStatus(theaterSessions.has(pass) ? 200 : 401);\n});\ndescribe('theater authentication', () => {\n  it('admits a signed-in usher', async () => {\n    const login = await request(app).post('/login').send({ pass: 'curtain' });\n    expect(login.status).toBe(204);\n    await request(app).get('/booth').set('Cookie', login.headers['set-cookie'][0].split(';')[0]).expect(200);\n  });\n  it('rejects a visit without a cookie', async () => {\n    await request(app).get('/booth').expect(401);\n  });\n  it('starts with no theater sessions', () => {\n    expect(theaterSessions.size).toBe(0);\n  });\n});",
        "partA": {
          "ask": "What is the Jest summary line that starts with Tests:? Include the counts in that one line.",
          "accepted": [
            "Tests: 1 failed, 2 passed, 3 total"
          ]
        },
        "partB": {
          "ask": "Why create or reset authentication fixtures for separate tests?",
          "options": [
            "A fresh fixture gives tests a known starting state and limits dependence on execution order.",
            "A fresh fixture shares a login across tests so later tests can skip arranging authentication.",
            "A fresh fixture makes status assertions sufficient to prove password hashing is configured.",
            "A fresh fixture preserves earlier mutations so a suite can model unrelated login attempts."
          ],
          "correct": 0
        }
      }
    ],
};
