// JWT authentication, level 1 (basics): 3 sets of 21 questions (one file per question: Node code run with jsonwebtoken, bcryptjs and Express 5, the Jest questions with Jest, and two topics as React files rendered in jsdom).
// Written with Codex, then checked: every Node file was run twice and printed exactly one of its accepted answers, every React check was run on a fresh page; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const JWT_AUTH_LEVEL_1: QuestionBank = {
  skillId: "jwt-auth",
  level: 1,
  questions: [
      {
        "id": "jwt-sessions-vs-tokens-l1-s1-q01",
        "topicId": "jwt-sessions-vs-tokens",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport cookieParser from 'cookie-parser';\nconst app = express();\napp.use(cookieParser());\nconst sessions = new Map();\napp.post('/library/login', (req, res) => {\n  sessions.set('demo-card', 'reader-7');\n  res.cookie('librarySid', 'demo-card', { httpOnly: true }).sendStatus(204);\n});\napp.get('/library/me', (req, res) => {\n  res.send(sessions.get(req.cookies.librarySid) ?? 'guest');\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst login = await fetch(base + '/library/login', { method: 'POST' });\nconst cookie = login.headers.get('set-cookie').split(';')[0];\nconsole.log(await (await fetch(base + '/library/me', { headers: { Cookie: cookie } })).text());\nsessions.clear();\nconsole.log(await (await fetch(base + '/library/me', { headers: { Cookie: cookie } })).text());\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "reader-7\nguest"
          ]
        },
        "partB": {
          "ask": "What does the browser cookie represent in a server-side session design?",
          "options": [
            "An encrypted password copy kept safe for later login comparisons.",
            "A signed identity claim verified without looking up server records.",
            "A reference used to retrieve login information held on the server.",
            "A browser permission that grants access to files stored on the server."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-password-hashing-l1-s1-q02",
        "topicId": "jwt-password-hashing",
        "set": 1,
        "environment": "node",
        "code": "const bcrypt = require('bcryptjs');\n(async () => {\n  const bakeryHash = await bcrypt.hash('flour-and-water', 4);\n  console.log(await bcrypt.compare('flour-and-water', bakeryHash));\n  console.log(await bcrypt.compare('sugar-and-water', bakeryHash));\n})();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "true\nfalse"
          ]
        },
        "partB": {
          "ask": "Why include a salt when hashing a password?",
          "options": [
            "It makes matching passwords yield distinct stored hashes for accounts.",
            "It makes stored password hashes reversible with the account identifier.",
            "It makes login passwords safe to send over an unencrypted public connection.",
            "It makes password strength depend on the length of the account identifier."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-structure-l1-s1-q03",
        "topicId": "jwt-structure",
        "set": 1,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst ticket = jwt.sign({ sub: 'seat-12', iat: 1700000000, exp: 1700000900 }, 'demo-secret-at-least-32-characters-long!');\nconst pieces = ticket.split('.');\nconst header = JSON.parse(Buffer.from(pieces[0], 'base64url').toString());\nconsole.log(pieces.length);\nconsole.log(header.alg);",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "3\nHS256"
          ]
        },
        "partB": {
          "ask": "What does a signed JWT signature provide?",
          "options": [
            "It hides the payload contents from someone who obtains the token.",
            "It supplies a password hash for checking the original login password.",
            "It stores a browser session record alongside the signed identity claims.",
            "It lets a verifier detect changes to the signed header and payload."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-sign-verify-l1-s1-q04",
        "topicId": "jwt-sign-verify",
        "set": 1,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst gymSecret = 'demo-secret-at-least-32-characters-long!';\nconst pass = jwt.sign({ sub: 'member-8', iat: 1700000000, exp: 1700000900 }, gymSecret);\nconst verified = jwt.verify(pass, gymSecret, { algorithms: ['HS256'], clockTimestamp: 1700000100 });\nconsole.log(verified.sub);",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "member-8"
          ]
        },
        "partB": {
          "ask": "How does decoding a JWT differ from verifying it?",
          "options": [
            "Decoding decrypts the token claims; verification recovers the original password.",
            "Decoding reads the claims; verification checks their signature and token validity.",
            "Decoding stores the claims; verification creates a replacement login cookie.",
            "Decoding refreshes the claims; verification extends the existing token lifetime."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the gym pass is created, checked and printed.",
          "keyPoints": [
            "`jwt.sign` signs the claims using `gymSecret`.",
            "`jwt.verify` uses the same secret and allows `HS256`.",
            "`clockTimestamp` is before `exp`, so the token is unexpired.",
            "The verified payload supplies `sub` to `console.log`."
          ],
          "modelAnswer": "`jwt.sign` creates a gym pass containing the identity and fixed time claims. `jwt.verify` checks the signature with `gymSecret` and accepts `HS256`. Its `clockTimestamp` is earlier than `exp`, so the expiry check succeeds. The program reads `sub` from the verified payload and prints `member-8`."
        }
      },
      {
        "id": "jwt-claims-expiry-l1-s1-q05",
        "topicId": "jwt-claims-expiry",
        "set": 1,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst ferryPass = jwt.sign({ sub: 'deck-3', iat: 1700000000 }, 'demo-secret-at-least-32-characters-long!', { expiresIn: '20m' });\nconst claims = jwt.verify(ferryPass, 'demo-secret-at-least-32-characters-long!', { algorithms: ['HS256'], clockTimestamp: 1700000100 });\nconsole.log(claims.exp - claims.iat);",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "1200"
          ]
        },
        "partB": {
          "ask": "What does the standard JWT claim `sub` identify?",
          "options": [
            "The signing algorithm used to protect signed tokens against tampering.",
            "The browser cookie path used when sending the token to an application.",
            "The refresh endpoint used to request a new token after expiration.",
            "The subject that the token describes, such as an account identifier."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-hs-vs-rs-l1-s1-q06",
        "topicId": "jwt-hs-vs-rs",
        "set": 1,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst { generateKeyPairSync } = require('node:crypto');\nconst { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });\nconst museumPass = jwt.sign({ sub: 'guide-5', iat: 1700000000, exp: 1700000900 }, privateKey, { algorithm: 'RS256' });\nconsole.log(jwt.decode(museumPass, { complete: true }).header.alg);\nconst visitor = jwt.verify(museumPass, publicKey, { algorithms: ['RS256'], clockTimestamp: 1700000100 });\nconsole.log(visitor.sub === 'guide-5');",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "RS256\ntrue"
          ]
        },
        "partB": {
          "ask": "How are keys used with `HS256`?",
          "options": [
            "Signing and verification use the same secret key to authenticate tokens.",
            "Signing and verification use separate public keys to validate claims.",
            "Signing uses a public key; verification uses the corresponding private key.",
            "Signing uses a password; verification uses the salt from its password hash."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-access-refresh-l1-s1-q07",
        "topicId": "jwt-access-refresh",
        "set": 1,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst access = jwt.sign({ sub: 'camper-2', kind: 'access', iat: 1700000000 }, secret, { expiresIn: 900 });\nconst refresh = jwt.sign({ sub: 'camper-2', kind: 'refresh', iat: 1700000000 }, secret, { expiresIn: '7d' });\nconst options = { algorithms: ['HS256'], clockTimestamp: 1700000100 };\nconst a = jwt.verify(access, secret, options);\nconst r = jwt.verify(refresh, secret, options);\nconsole.log(((r.exp - r.iat) - (a.exp - a.iat)) / 86400);",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "6.989583333333333"
          ]
        },
        "partB": {
          "ask": "What is the usual role of a refresh token?",
          "options": [
            "It supplies the signing secret to protected routes during resource requests.",
            "It carries the login password to protected routes during resource requests.",
            "It obtains a fresh access token through a dedicated secure authentication endpoint.",
            "It replaces ownership checks when accessing resources belonging to an account."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-token-storage-l1-s1-q08",
        "topicId": "jwt-token-storage",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst app = express();\napp.post('/studio/login', (req, res) => {\n  const studioPass = jwt.sign({ sub: 'artist-6', iat: 1700000000, exp: 1700000900 }, 'demo-secret-at-least-32-characters-long!');\n  res.cookie('studioPass', studioPass, { httpOnly: true });\n  res.json({ signedIn: true });\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst response = await fetch(base + '/studio/login', { method: 'POST' });\nconsole.log(response.headers.get('set-cookie').includes('HttpOnly'));\nconsole.log(Object.hasOwn(await response.json(), 'studioPass'));\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the `HttpOnly` check and then the body property check on separate lines.",
          "accepted": [
            "true\nfalse"
          ]
        },
        "partB": {
          "ask": "How does `localStorage` differ from an `HttpOnly` cookie for token storage?",
          "options": [
            "Local storage attaches its tokens to requests through the browser cookie header.",
            "Page scripts can read local storage, which can expose tokens during XSS.",
            "Local storage verifies token signatures before making values available to scripts.",
            "Local storage limits its stored tokens to requests made over secure connections."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-cookie-flags-l1-s1-q09",
        "topicId": "jwt-cookie-flags",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.get('/orchard/login', (req, res) => {\n  res.cookie('orchardSid', 'demo-basket', { httpOnly: true, sameSite: 'lax', maxAge: 60000 });\n  res.sendStatus(204);\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst response = await fetch(base + '/orchard/login');\nconsole.log(response.headers.get('set-cookie').replace(/; Expires=[^;]+/, ''));\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What header text does this print after removing the `Expires` attribute? Give one line.",
          "accepted": [
            "orchardSid=demo-basket; Max-Age=60; Path=/; HttpOnly; SameSite=Lax"
          ]
        },
        "partB": {
          "ask": "What does the `Secure` cookie attribute control?",
          "options": [
            "It restricts cookie transmission to secure connections, with some documented browser localhost exceptions.",
            "It restricts cookie access to scripts loaded from the page origin hosting the login form.",
            "It restricts cookie contents to signed tokens issued by the application authentication server.",
            "It restricts cookie lifetime to the duration of a browser session without a refresh request."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-rotation-revocation-l1-s1-q10",
        "topicId": "jwt-rotation-revocation",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst app = express();\napp.use(express.json());\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst makeRefresh = jti => jwt.sign({ sub: 'singer-4', jti, iat: 1700000000, exp: 1700604800 }, secret);\nconst oldRefresh = makeRefresh('choir-first');\nconst active = new Set(['choir-first']);\napp.post('/choir/refresh', (req, res) => {\n  const claims = jwt.verify(req.body.refresh, secret, { algorithms: ['HS256'], clockTimestamp: 1700000100 });\n  if (!active.delete(claims.jti)) return res.sendStatus(401);\n  active.add('choir-next');\n  res.json({ refresh: makeRefresh('choir-next') });\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (let attempt = 0; attempt < 2; attempt++) {\n  const response = await fetch(base + '/choir/refresh', {\n    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh: oldRefresh })\n  });\n  console.log(response.status);\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "200\n401"
          ]
        },
        "partB": {
          "ask": "What does revoking a refresh token mean?",
          "options": [
            "The browser converts its value into an encrypted access token.",
            "The issuer changes its signed expiry claim inside the existing token.",
            "The server withdraws its permission to obtain further access tokens.",
            "The client exchanges its signature for the signing key of the issuer."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the first choir refresh changes server state and what happens on the repeat.",
          "keyPoints": [
            "`jwt.verify` checks the submitted refresh token at a fixed time.",
            "`active.delete` removes the old `jti` during its first use.",
            "`active` stores the replacement identifier and the response contains a new refresh token.",
            "The repeated old `jti` is missing, so the route returns `401`."
          ],
          "modelAnswer": "The route first verifies the submitted refresh token using the demo secret and fixed clock. On the first request, `active.delete` finds and removes the old `jti`. The route stores the replacement identifier and returns a new refresh token with status 200. On the repeat, the old identifier is absent, so the route returns 401 even though the signature still verifies."
        }
      },
      {
        "id": "jwt-logout-l1-s1-q11",
        "topicId": "jwt-logout",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.post('/workshop/logout', (req, res) => {\n  res.clearCookie('workshopPass', { httpOnly: true, sameSite: 'lax' });\n  res.sendStatus(204);\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst response = await fetch(base + '/workshop/logout', { method: 'POST' });\nconsole.log(response.headers.get('set-cookie').replace(/; Expires=[^;]+/, ''));\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What header text does this print after removing the `Expires` attribute? Give one line.",
          "accepted": [
            "workshopPass=; Path=/; HttpOnly; SameSite=Lax"
          ]
        },
        "partB": {
          "ask": "What happens to a copied stateless access token after a cookie is cleared?",
          "options": [
            "It acquires the cookie deletion time as a replacement for its signed expiry.",
            "It becomes a refresh token that the issuer must exchange before accepting it.",
            "It loses its signature when the browser processes the cookie deletion header.",
            "It can remain usable until expiry unless server-side validation rejects it."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-login-route-l1-s1-q12",
        "topicId": "jwt-login-route",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport bcrypt from 'bcryptjs';\nconst app = express();\napp.use(express.json());\nconst florist = { email: 'counter@example.test', hash: await bcrypt.hash('petal-phrase', 4) };\napp.post('/flower/login', async (req, res) => {\n  const match = req.body.email === florist.email;\n  if (!match || !await bcrypt.compare(req.body.password, florist.hash)) {\n    return res.status(401).json({ message: 'Invalid credentials' });\n  }\n  res.sendStatus(204);\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const email of ['counter@example.test', 'absent@example.test']) {\n  const response = await fetch(base + '/flower/login', {\n    method: 'POST', headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ email, password: 'wrong-phrase' })\n  });\n  console.log(response.status, (await response.json()).message);\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print for the wrong password and then the unknown email? Give two lines, with the status and message separated by a space.",
          "accepted": [
            "401 Invalid credentials\n401 Invalid credentials"
          ]
        },
        "partB": {
          "ask": "Why issue login tokens after checking the password?",
          "options": [
            "A token stores the plaintext password needed to repeat authentication later.",
            "A token represents authentication that the server has already successfully established.",
            "A token replaces password hashing by encrypting the supplied login password.",
            "A token proves ownership of resources without checking application permissions."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-auth-middleware-l1-s1-q13",
        "topicId": "jwt-auth-middleware",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst app = express();\nfunction requireSailor(req, res, next) {\n  const header = req.get('Authorization');\n  if (!header?.startsWith('Bearer ')) return res.sendStatus(401);\n  try {\n    req.user = jwt.verify(header.slice(7), 'demo-secret-at-least-32-characters-long!', {\n      algorithms: ['HS256'], clockTimestamp: 1700000100\n    });\n    next();\n  } catch {\n    res.sendStatus(401);\n  }\n}\napp.get('/harbor/berth', requireSailor, (req, res) => res.json({ sailor: req.user.sub }));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconsole.log((await fetch(base + '/harbor/berth')).status);\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "401"
          ]
        },
        "partB": {
          "ask": "Why attach verified identity claims to `req.user` in middleware?",
          "options": [
            "Later handlers can derive a signing key from supplied identity claims.",
            "Later handlers can recover the login password from the authenticated identity.",
            "Later handlers can use the authenticated identity for permission decisions.",
            "Later handlers can extend token expiry by changing the attached identity claims."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-roles-ownership-l1-s1-q14",
        "topicId": "jwt-roles-ownership",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst app = express();\nconst secret = 'demo-secret-at-least-32-characters-long!';\napp.get('/archive/admin', (req, res) => {\n  const claims = jwt.verify(req.get('Authorization').slice(7), secret, {\n    algorithms: ['HS256'], clockTimestamp: 1700000100\n  });\n  if (claims.role !== 'admin') return res.sendStatus(403);\n  res.sendStatus(200);\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const role of ['user', 'admin']) {\n  const badge = jwt.sign({ sub: 'clerk-9', role, iat: 1700000000, exp: 1700000900 }, secret);\n  console.log((await fetch(base + '/archive/admin', { headers: { Authorization: 'Bearer ' + badge } })).status);\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "403\n200"
          ]
        },
        "partB": {
          "ask": "How does an ownership check differ from a role check?",
          "options": [
            "It compares the requested resource owner with the authenticated identity.",
            "It compares password length with the stored name of an account role.",
            "It compares the token signature length with the identifier of the resource.",
            "It compares the browser cookie expiry with the requested resource creation time."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-csrf-xss-l1-s1-q15",
        "topicId": "jwt-csrf-xss",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nconst app = express();\napp.post('/greenhouse/water', (req, res) => {\n  if (req.get('Origin') !== 'https://greenhouse.example') return res.sendStatus(403);\n  res.sendStatus(204);\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const origin of ['https://greenhouse.example', 'https://foreign.example']) {\n  const response = await fetch(base + '/greenhouse/water', { method: 'POST', headers: { Origin: origin } });\n  console.log(response.status);\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "204\n403"
          ]
        },
        "partB": {
          "ask": "Which description explains a CSRF attack involving cookies?",
          "options": [
            "A stolen password list supplies guesses to a login form in repeated attempts.",
            "A hostile page induces a request that carries the browser stored login cookie.",
            "An injected page script reads sensitive text from the document of the trusted site.",
            "A forged token payload changes account claims without producing a matching signature."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-rate-limit-login-l1-s1-q16",
        "topicId": "jwt-rate-limit-login",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport { rateLimit } from 'express-rate-limit';\nconst app = express();\nconst loginLimit = rateLimit({ windowMs: 60000, limit: 2, standardHeaders: 'draft-8', legacyHeaders: false });\napp.post('/pottery/login', loginLimit, (req, res) => res.sendStatus(401));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (let attempt = 0; attempt < 3; attempt++) {\n  console.log((await fetch(base + '/pottery/login', { method: 'POST' })).status);\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "401\n401\n429"
          ]
        },
        "partB": {
          "ask": "Why rate limit a login endpoint?",
          "options": [
            "It strengthens stored password hashes by adding entropy to account passwords.",
            "It protects access token payloads by encrypting the claims before transmission.",
            "It replaces account authorization by assigning permissions to browser sessions.",
            "It slows repeated password guesses by restricting request volume over time."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the pottery login limiter handles the three requests in this run.",
          "keyPoints": [
            "`loginLimit` runs before the login handler.",
            "The first two requests pass the limit and reach the handler returning `401`.",
            "The third request exceeds the limit and receives `429`.",
            "The same client makes the requests within the configured window."
          ],
          "modelAnswer": "The requests come from the same client within the configured window. `loginLimit` runs before the login handler and permits the first two requests. Those requests reach the handler, which returns 401 for the wrong logins. The third request exceeds the limit, so the limiter returns 429 without calling the login handler."
        }
      },
      {
        "id": "jwt-react-auth-l1-s1-q17",
        "topicId": "jwt-react-auth",
        "set": 1,
        "environment": "react",
        "code": "import { createContext, useContext, useEffect, useState } from 'react';\nconst AuthContext = createContext(null);\nasync function getMe() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return { name: 'Curator' };\n}\nfunction Gallery() {\n  const { account, loading } = useContext(AuthContext);\n  if (loading) return <p>Loading</p>;\n  return <p>{account ? account.name : 'Sign in'}</p>;\n}\nexport default function App() {\n  const [account, setAccount] = useState(null);\n  const [loading, setLoading] = useState(true);\n  useEffect(() => {\n    getMe().then(result => { setAccount(result); setLoading(false); });\n  }, []);\n  return <AuthContext.Provider value={{ account, loading }}><Gallery /></AuthContext.Provider>;\n}",
        "check": "(async () => { await wait(100); return text(); })()",
        "partA": {
          "ask": "The gallery first shows `Loading` while the fake current-account call runs. After mounting and waiting 100 ms, what text is shown? Give the screen text.",
          "accepted": [
            "Curator"
          ]
        },
        "partB": {
          "ask": "What is the purpose of an authentication context in React?",
          "options": [
            "It shares the current authentication state with components in its subtree.",
            "It verifies a server signing key before rendering nested components.",
            "It enforces server access permissions by hiding components from the browser.",
            "It encrypts browser storage values before passing them to nested components."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-refresh-on-401-l1-s1-q18",
        "topicId": "jwt-refresh-on-401",
        "set": 1,
        "environment": "react",
        "code": "import { useEffect, useState } from 'react';\nlet renewed = false;\nasync function observatoryApi(path) {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  if (path === '/refresh') { renewed = true; return { status: 200 }; }\n  return renewed ? { status: 200, name: 'Observer' } : { status: 401 };\n}\nasync function loadProfile() {\n  let response = await observatoryApi('/profile');\n  if (response.status === 401) {\n    const refresh = await observatoryApi('/refresh');\n    if (refresh.status === 200) response = await observatoryApi('/profile');\n  }\n  return response;\n}\nexport default function App() {\n  const [screen, setScreen] = useState('Loading');\n  useEffect(() => {\n    loadProfile().then(response => setScreen(response.status === 200 ? response.name : 'Sign in'));\n  }, []);\n  return <p>{screen}</p>;\n}",
        "check": "(async () => { await wait(180); return text(); })()",
        "partA": {
          "ask": "After mounting and waiting 180 ms for the initial call, refresh and retry, what text is shown? Give the screen text.",
          "accepted": [
            "Observer"
          ]
        },
        "partB": {
          "ask": "What should a client do if refreshing its expired login also fails?",
          "options": [
            "Reuse the old access token on protected requests after the refresh call fails.",
            "Decode the rejected access token and extend its expiry before sending it again.",
            "Copy the refresh token into the profile request as the replacement access token.",
            "Stop retrying protected requests and offer the person a clear way to sign in again."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-attacks-l1-s1-q19",
        "topicId": "jwt-attacks",
        "set": 1,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst parcel = jwt.sign({ sub: 'courier-3', iat: 1700000000, exp: 1700000900 }, null, { algorithm: 'none' });\ntry {\n  jwt.verify(parcel, 'demo-secret-at-least-32-characters-long!', { algorithms: ['HS256'], clockTimestamp: 1700000100 });\n} catch (error) {\n  console.log(error.name);\n}",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "JsonWebTokenError"
          ]
        },
        "partB": {
          "ask": "Why can a weak shared signing secret compromise JWT authentication?",
          "options": [
            "An attacker who decodes the header can recover the account password.",
            "An attacker who copies the payload can extend expiry without signing a token.",
            "An attacker who guesses the secret can create tokens with valid signatures.",
            "An attacker who reads the signature can recover the server private key file."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-oauth-oidc-l1-s1-q20",
        "topicId": "jwt-oauth-oidc",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport cookieParser from 'cookie-parser';\nconst app = express();\napp.use(cookieParser());\napp.get('/festival/callback', (req, res) => {\n  if (!req.cookies.festivalState || req.query.state !== req.cookies.festivalState) {\n    return res.sendStatus(400);\n  }\n  res.sendStatus(204);\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nconst response = await fetch(base + '/festival/callback?code=demo-code&state=foreign-flow', {\n  headers: { Cookie: 'festivalState=started-flow' }\n});\nconsole.log(response.status);\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "400"
          ]
        },
        "partB": {
          "ask": "What does OpenID Connect add to OAuth for a sign-in flow?",
          "options": [
            "A password storage layer that sends account hashes to the client browser.",
            "An identity layer with an ID token describing the authenticated subject.",
            "A cookie encryption layer that removes the need for secure web connections.",
            "A resource permission layer that assigns application roles to signed-in accounts."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-provider-or-build-l1-s1-q21",
        "topicId": "jwt-provider-or-build",
        "set": 1,
        "environment": "node",
        "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst app = express();\nconst localKey = 'demo-secret-at-least-32-characters-long!';\nconst providerKey = 'demo-provider-secret-at-least-32-characters!';\nconst guard = (key, issuer) => (req, res, next) => {\n  try {\n    req.identity = jwt.verify(req.get('Authorization').slice(7), key, {\n      algorithms: ['HS256'], issuer, audience: 'quilt-api', clockTimestamp: 1700000100\n    });\n    next();\n  } catch { res.sendStatus(401); }\n};\napp.get('/quilt/local', guard(localKey, 'quilt-login'), (req, res) => res.sendStatus(200));\napp.get('/quilt/provider', guard(providerKey, 'demo-identity'), (req, res) => res.sendStatus(200));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = 'http://127.0.0.1:' + server.address().port;\nfor (const [route, key, issuer] of [['local', localKey, 'quilt-login'], ['provider', providerKey, 'demo-identity']]) {\n  const badge = jwt.sign({ sub: 'stitcher-2', iss: issuer, aud: 'quilt-api', iat: 1700000000, exp: 1700000900 }, key);\n  console.log((await fetch(base + '/quilt/' + route, { headers: { Authorization: 'Bearer ' + badge } })).status);\n}\nserver.closeAllConnections();\nserver.close();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "200\n200"
          ]
        },
        "partB": {
          "ask": "When using an identity provider, which responsibility remains with the application?",
          "options": [
            "Deciding which signed-in accounts may access resources protected by the app.",
            "Keeping the provider signing private keys available inside the client bundle.",
            "Collecting the provider login passwords to verify tokens on protected routes.",
            "Replacing token signatures with claims that the browser has generated."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-sessions-vs-tokens-l1-s2-q01",
        "topicId": "jwt-sessions-vs-tokens",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst librarySessions = new Map([['desk-session', 'reader-7']]);\nconst readerPass = jwt.sign({ sub: 'reader-7', iat: 1000, exp: 2000 }, secret);\nlibrarySessions.clear();\nconsole.log(librarySessions.has('desk-session'));\nconsole.log(jwt.verify(readerPass, secret, { clockTimestamp: 1500 }).sub);",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "false\nreader-7"
          ]
        },
        "partB": {
          "ask": "What does a server-side session identifier usually refer to?",
          "options": [
            "A client-held password hash used to reconstruct the login password.",
            "A public signing key used to encrypt the browser login request.",
            "A server-held login record located using an identifier from the client.",
            "A token payload stored inside the browser to describe its permissions."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-password-hashing-l1-s2-q02",
        "topicId": "jwt-password-hashing",
        "set": 2,
        "environment": "node",
        "code": "const bcrypt = require('bcryptjs');\nconst bakeryPassword = 'bread-and-butter';\nconst firstHash = bcrypt.hashSync(bakeryPassword, 4);\nconst secondHash = bcrypt.hashSync(bakeryPassword, 4);\nconsole.log(firstHash !== secondHash);\nconsole.log(bcrypt.compareSync(bakeryPassword, firstHash));\nconsole.log(bcrypt.compareSync(bakeryPassword, secondHash));",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "true\ntrue\ntrue"
          ]
        },
        "partB": {
          "ask": "What is the purpose of a password hashing work factor?",
          "options": [
            "It sets the computational effort required to calculate a password hash.",
            "It sets the character limit accepted when someone chooses a password.",
            "It sets the lifetime of a login cookie created after checking a password.",
            "It sets the number of backup passwords stored beside a password hash."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-structure-l1-s2-q03",
        "topicId": "jwt-structure",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst ticketPass = jwt.sign({ sub: 'seat-12', iat: 1000, exp: 2000 }, secret);\nconst payloadSegment = ticketPass.split('.')[1];\nconst ticketPayload = JSON.parse(Buffer.from(payloadSegment, 'base64url').toString('utf8'));\nconsole.log(ticketPayload.sub);",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "seat-12"
          ]
        },
        "partB": {
          "ask": "What is the role of the signature in a signed JWT?",
          "options": [
            "It hides the payload claims from a person holding a token.",
            "It stores a second copy of the claims for server recovery.",
            "It supplies a password that unlocks the encoded claim text.",
            "It lets a verifier detect changes to the signed token content."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-sign-verify-l1-s2-q04",
        "topicId": "jwt-sign-verify",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst gymSecret = 'demo-gym-secret-at-least-32-characters!';\nconst otherSecret = 'demo-other-secret-at-least-32-characters!';\nconst gymPass = jwt.sign({ sub: 'member-8', iat: 1000, exp: 2000 }, gymSecret);\ntry {\n  jwt.verify(gymPass, otherSecret, { clockTimestamp: 1500 });\n} catch (error) {\n  console.log(error.name);\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "JsonWebTokenError"
          ]
        },
        "partB": {
          "ask": "How does decoding a JWT differ from verifying it?",
          "options": [
            "Decoding checks the token signature; verifying displays the encoded claims.",
            "Decoding reads the token claims; verifying also checks the signature and validity.",
            "Decoding renews the expiry; verifying stores the claims in a session.",
            "Decoding hides the token claims; verifying reveals the original password."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the program creates `gymPass`, checks it, and reaches the printed result.",
          "keyPoints": [
            "`jwt.sign` signs the fixed claims using `gymSecret`.",
            "`jwt.verify` receives `otherSecret`, which differs from the signing secret.",
            "The signature check throws a `JsonWebTokenError`.",
            "The catch block prints `error.name`."
          ],
          "modelAnswer": "`jwt.sign` creates `gymPass` with the member identifier and fixed time claims. The program then calls `jwt.verify` with `otherSecret` and a time before expiration. That secret cannot validate the signature made with `gymSecret`. The catch block receives a `JsonWebTokenError` and prints its name."
        }
      },
      {
        "id": "jwt-claims-expiry-l1-s2-q05",
        "topicId": "jwt-claims-expiry",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst museumPass = jwt.sign({ sub: 'visitor-3', iat: 1000, exp: 2000 }, secret);\nfor (const clockTimestamp of [1999, 2001]) {\n  try {\n    console.log(jwt.verify(museumPass, secret, { clockTimestamp }).sub);\n  } catch (error) {\n    console.log(error.name);\n  }\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "visitor-3\nTokenExpiredError"
          ]
        },
        "partB": {
          "ask": "What does the registered JWT claim `iat` represent?",
          "options": [
            "The time at which the token was issued.",
            "The account role assigned at token issuance.",
            "The audience permitted to accept the token.",
            "The time at which token refresh is required."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-hs-vs-rs-l1-s2-q06",
        "topicId": "jwt-hs-vs-rs",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst { generateKeyPairSync } = require('node:crypto');\nconst studioKeys = generateKeyPairSync('rsa', { modulusLength: 2048 });\nconst unrelatedKeys = generateKeyPairSync('rsa', { modulusLength: 2048 });\nconst studioPass = jwt.sign({ sub: 'artist-4', iat: 1000, exp: 2000 }, studioKeys.privateKey, { algorithm: 'RS256' });\ntry {\n  jwt.verify(studioPass, unrelatedKeys.publicKey, { algorithms: ['RS256'], clockTimestamp: 1500 });\n} catch (error) {\n  console.log(error.name);\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "JsonWebTokenError"
          ]
        },
        "partB": {
          "ask": "How do `HS256` and `RS256` differ in their signing arrangements?",
          "options": [
            "`HS256` uses a public signing key; `RS256` shares a password between the signer and verifier.",
            "`HS256` encrypts the claim text; `RS256` stores the claim text inside a server-side session.",
            "`HS256` shares a signing secret; `RS256` separates a private signer from public verifiers.",
            "`HS256` requires a browser cookie; `RS256` requires a browser storage entry for verification."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-access-refresh-l1-s2-q07",
        "topicId": "jwt-access-refresh",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst parcelAccess = jwt.sign({ sub: 'courier-2', iat: 1000, exp: 1400 }, secret);\nconst parcelRefresh = jwt.sign({ sub: 'courier-2', kind: 'refresh', iat: 1000, exp: 3000 }, secret);\nconst app = express();\napp.use(express.json());\napp.get('/parcel', (req, res) => {\n  try { jwt.verify(req.headers.authorization?.slice(7), secret, { clockTimestamp: 1500 }); res.sendStatus(200); }\n  catch { res.sendStatus(401); }\n});\napp.post('/refresh', (req, res) => {\n  try {\n    const claims = jwt.verify(req.body.refresh, secret, { clockTimestamp: 1500 });\n    if (claims.kind !== 'refresh') return res.sendStatus(401);\n    res.json({ access: jwt.sign({ sub: claims.sub, iat: 1500, exp: 2500 }, secret) });\n  } catch { res.sendStatus(401); }\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  console.log((await fetch(base + '/parcel', { headers: { Authorization: 'Bearer ' + parcelAccess } })).status);\n  console.log((await fetch(base + '/refresh', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh: parcelRefresh }) })).status);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "401\n200"
          ]
        },
        "partB": {
          "ask": "Why do authentication systems often give access tokens short lifetimes?",
          "options": [
            "To preserve the account password hash in a smaller browser cookie.",
            "To let resource servers recover a forgotten account login password.",
            "To reduce the usable lifetime of a stolen access token credential.",
            "To replace signature checks with a trusted client browser clock."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-token-storage-l1-s2-q08",
        "topicId": "jwt-token-storage",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst orchardPass = jwt.sign({ sub: 'picker-6', iat: 1000, exp: 2000 }, secret);\nconst app = express();\napp.get('/orchard', (req, res) => {\n  try {\n    jwt.verify(req.headers.authorization?.slice(7), secret, { clockTimestamp: 1500 });\n    res.sendStatus(200);\n  } catch { res.sendStatus(401); }\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  console.log((await fetch(base + '/orchard')).status);\n  console.log((await fetch(base + '/orchard', { headers: { Authorization: 'Bearer ' + orchardPass } })).status);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "401\n200"
          ]
        },
        "partB": {
          "ask": "How does `HttpOnly` cookie storage differ from `localStorage` for a token?",
          "options": [
            "The cookie hides its claims; browser storage exposes the signing key.",
            "The cookie blocks script reads; browser storage permits script reads.",
            "The cookie checks token expiry; browser storage checks the password.",
            "The cookie blocks forged requests; browser storage verifies token claims."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-cookie-flags-l1-s2-q09",
        "topicId": "jwt-cookie-flags",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.post('/aquarium/logout', (req, res) => {\n  res.clearCookie('aquariumRefresh', { path: '/aquarium', httpOnly: true, secure: true, sameSite: 'strict' });\n  res.sendStatus(204);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/aquarium/logout', { method: 'POST' });\n  console.log(response.headers.get('set-cookie').replace(/; Expires=[^;]+/, ''));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "aquariumRefresh=; Path=/aquarium; HttpOnly; Secure; SameSite=Strict"
          ]
        },
        "partB": {
          "ask": "What does the cookie attribute `Secure` control?",
          "options": [
            "It restricts the cookie to requests carrying a signed token.",
            "It restricts the cookie to browsers with local storage enabled.",
            "It restricts the cookie to accounts with a verified password.",
            "It restricts the cookie to secure transport such as HTTPS."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-rotation-revocation-l1-s2-q10",
        "topicId": "jwt-rotation-revocation",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst hostelRefreshes = new Map();\nconst oldPass = jwt.sign({ sub: 'guest-5', jti: 'stay-1', iat: 1000, exp: 3000 }, secret);\nhostelRefreshes.set('guest-5', oldPass);\nfunction refresh(presented) {\n  const claims = jwt.verify(presented, secret, { clockTimestamp: 1500 });\n  if (hostelRefreshes.get(claims.sub) !== presented) throw new Error('Revoked');\n  const nextPass = jwt.sign({ sub: claims.sub, jti: 'stay-2', iat: 1500, exp: 3500 }, secret);\n  hostelRefreshes.set(claims.sub, nextPass);\n  return nextPass;\n}\nconst newPass = refresh(oldPass);\nconsole.log(hostelRefreshes.get('guest-5') === newPass);\nconsole.log(hostelRefreshes.get('guest-5').length);",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "true\n153"
          ]
        },
        "partB": {
          "ask": "What is refresh token rotation intended to do?",
          "options": [
            "Replace the current refresh credential when exchanged for a fresh access token.",
            "Update the account password after a successful access token signature check.",
            "Copy a refresh credential into the encoded access token signature segment.",
            "Extend the accepted signing algorithms after a successful account login."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how `refresh` checks `oldPass` and changes `hostelRefreshes`.",
          "keyPoints": [
            "`jwt.verify` checks the presented token at a fixed time.",
            "`hostelRefreshes` must contain the presented token for that subject.",
            "`nextPass` uses a new `jti` and replaces the stored token.",
            "The output compares the stored token with `newPass` and measures its string length."
          ],
          "modelAnswer": "`refresh` verifies `oldPass` and reads the guest identifier. It checks that the presented token matches the current entry in `hostelRefreshes`. It signs `nextPass` with a changed `jti` and stores it in place of the old token. The final lines confirm the stored value equals `newPass` and print its string length."
        }
      },
      {
        "id": "jwt-logout-l1-s2-q11",
        "topicId": "jwt-logout",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst rinkSessions = new Map([['skater-9', 'signed-in']]);\nconst rinkPass = jwt.sign({ sub: 'skater-9', iat: 1000, exp: 2000 }, secret);\nfunction logout() { rinkSessions.delete('skater-9'); }\nlogout();\nconsole.log(jwt.verify(rinkPass, secret, { clockTimestamp: 1500 }).sub === 'skater-9');",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "true"
          ]
        },
        "partB": {
          "ask": "What does clearing a login cookie during logout accomplish?",
          "options": [
            "It changes the signing secret used by the application server.",
            "It asks the browser to discard its stored login credential.",
            "It removes the password hash stored in the account record.",
            "It rewrites the expiry claim in a previously issued token."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-login-route-l1-s2-q12",
        "topicId": "jwt-login-route",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst bcrypt = require('bcryptjs');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst floristHash = bcrypt.hashSync('rose-garden', 4);\nconst app = express();\napp.use(express.json());\napp.post('/florist/login', async (req, res) => {\n  if (!await bcrypt.compare(req.body.password, floristHash)) return res.sendStatus(401);\n  const accessToken = jwt.sign({ sub: 'clerk-3', iat: 1000, exp: 2000 }, secret);\n  const refreshToken = jwt.sign({ sub: 'clerk-3', kind: 'refresh', iat: 1000, exp: 3000 }, secret);\n  res.json({ accessToken, refreshToken });\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/florist/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: 'rose-garden' }) });\n  console.log(response.status);\n  console.log(Object.keys(await response.json()).sort().join(','));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "200\naccessToken,refreshToken"
          ]
        },
        "partB": {
          "ask": "Why should a login failure message avoid revealing whether an account exists?",
          "options": [
            "It enables the browser to reuse a password hash across accounts.",
            "It makes access tokens remain valid after their signing key changes.",
            "It allows the server to skip password hashing for returning accounts.",
            "It makes finding registered accounts more difficult for an attacker."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-auth-middleware-l1-s2-q13",
        "topicId": "jwt-auth-middleware",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst ferryPass = jwt.sign({ sub: 'sailor-11', iat: 1000, exp: 2000 }, secret);\nconst app = express();\nfunction authenticate(req, res, next) {\n  try {\n    const claims = jwt.verify(req.headers.authorization?.slice(7), secret, { clockTimestamp: 1500 });\n    req.user = { id: claims.sub };\n    next();\n  } catch { res.sendStatus(401); }\n}\napp.get('/ferry', authenticate, (req, res) => res.send(req.user.id));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const response = await fetch(base + '/ferry', { headers: { Authorization: 'Bearer ' + ferryPass } });\n  console.log(await response.text());\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "sailor-11"
          ]
        },
        "partB": {
          "ask": "What is the purpose of `next` in an Express middleware function?",
          "options": [
            "It sends a successful response containing the current request body.",
            "It creates a browser session using the current request headers.",
            "It forwards processing to a later middleware or route handler.",
            "It retries the current request using a different authentication method."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-roles-ownership-l1-s2-q14",
        "topicId": "jwt-roles-ownership",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst kilnRecord = { ownerId: 'potter-2' };\nconst kilnPass = (sub) => jwt.sign({ sub, iat: 1000, exp: 2000 }, secret);\nconst app = express();\napp.get('/kiln/booking', (req, res) => {\n  let viewer;\n  try { viewer = jwt.verify(req.headers.authorization?.slice(7), secret, { clockTimestamp: 1500 }); }\n  catch { return res.sendStatus(401); }\n  if (viewer.sub !== kilnRecord.ownerId) return res.sendStatus(403);\n  res.sendStatus(200);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const sub of ['potter-2', 'potter-8']) {\n    console.log((await fetch(base + '/kiln/booking', { headers: { Authorization: 'Bearer ' + kilnPass(sub) } })).status);\n  }\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "200\n403"
          ]
        },
        "partB": {
          "ask": "How does authentication differ from authorization?",
          "options": [
            "Authentication identifies the caller; authorization checks which actions are permitted.",
            "Authentication selects a signing key; authorization selects the encoded token format.",
            "Authentication sets the token expiry; authorization checks the token encoding.",
            "Authentication hashes the account password; authorization decrypts the stored password hash."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-csrf-xss-l1-s2-q15",
        "topicId": "jwt-csrf-xss",
        "set": 2,
        "environment": "node",
        "code": "const escapeHtml = (comment) => comment.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');\nconst cafeComment = '<script>alert(1)</script>';\nconsole.log(escapeHtml(cafeComment));",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "&lt;script&gt;alert(1)&lt;/script&gt;"
          ]
        },
        "partB": {
          "ask": "What distinguishes a typical CSRF attack from an XSS attack?",
          "options": [
            "CSRF guesses a signing secret; XSS guesses the password from a hash.",
            "CSRF alters the token signature; XSS changes the server authentication clock.",
            "CSRF reads encrypted passwords; XSS replaces the public verification key.",
            "CSRF abuses browser-sent credentials; XSS runs injected script in a trusted page."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-rate-limit-login-l1-s2-q16",
        "topicId": "jwt-rate-limit-login",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst { rateLimit } = require('express-rate-limit');\nconst app = express();\nconst arcadeLimit = rateLimit({ windowMs: 60000, limit: 1 });\napp.post('/arcade/login', arcadeLimit, (req, res) => res.sendStatus(401));\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  await fetch(base + '/arcade/login', { method: 'POST' });\n  const blocked = await fetch(base + '/arcade/login', { method: 'POST' });\n  console.log(blocked.headers.has('retry-after'));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "true"
          ]
        },
        "partB": {
          "ask": "Why apply rate limiting to a password login endpoint?",
          "options": [
            "To recover a forgotten password by comparing previous request bodies.",
            "To slow password guesses by restricting the login request frequency.",
            "To conceal signed token claims from scripts running in a browser.",
            "To move password verification from the server into the browser storage."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how `arcadeLimit` treats the two requests and what the last line checks.",
          "keyPoints": [
            "`arcadeLimit` allows one request per client within the configured window.",
            "The first request reaches the route, which sends status 401.",
            "The second request exceeds the limit and receives a rate limit response.",
            "`blocked.headers.has` checks the presence of `Retry-After`, without printing its changing value."
          ],
          "modelAnswer": "`arcadeLimit` tracks requests to the login route within its time window. The first request uses the allowed attempt and reaches the route, which responds with status 401. The second request exceeds the limit and receives a blocked response with a `Retry-After` header. The final line prints whether that header is present."
        }
      },
      {
        "id": "jwt-react-auth-l1-s2-q17",
        "topicId": "jwt-react-auth",
        "set": 2,
        "environment": "react",
        "code": "import { createContext, useContext, useState } from 'react';\nconst TrailAuth = createContext(null);\nasync function signIn() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return { name: 'hiker' };\n}\nfunction TrailArea() {\n  const { member, login } = useContext(TrailAuth);\n  return member ? <p>Trail map for {member.name}</p> : <button onClick={login}>Sign in</button>;\n}\nexport default function App() {\n  const [member, setMember] = useState(null);\n  async function login() { setMember(await signIn()); }\n  return <TrailAuth.Provider value={{ member, login }}><TrailArea /></TrailAuth.Provider>;\n}",
        "check": "(async () => { await click(\"Sign in\"); await wait(80); return text(); })()",
        "partA": {
          "ask": "Click `Sign in`, then wait 80 ms. What text is shown on the page? Give the text on one line.",
          "accepted": [
            "Trail map for hiker"
          ]
        },
        "partB": {
          "ask": "Why must a protected API also enforce authentication on the server?",
          "options": [
            "A browser route guard stores the password inside the token signature.",
            "A browser route guard cannot prevent direct requests to the API.",
            "A browser route guard validates claims using the server signing key.",
            "A browser route guard transforms cookies into encrypted password hashes."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-refresh-on-401-l1-s2-q18",
        "topicId": "jwt-refresh-on-401",
        "set": 2,
        "environment": "react",
        "code": "import { useState } from 'react';\nlet pendingRefresh;\nlet refreshCalls = 0;\nasync function refreshAccess() {\n  refreshCalls++;\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return 'fresh-access';\n}\nasync function galleryApi(token) {\n  await new Promise(resolve => setTimeout(resolve, 10));\n  return { status: token === 'fresh-access' ? 200 : 401 };\n}\nasync function loadPanel() {\n  if ((await galleryApi('expired-access')).status === 401) {\n    if (!pendingRefresh) pendingRefresh = refreshAccess().finally(() => { pendingRefresh = null; });\n    return galleryApi(await pendingRefresh);\n  }\n}\nexport default function App() {\n  const [ready, setReady] = useState(false);\n  async function load() {\n    await Promise.all([loadPanel(), loadPanel()]);\n    console.log(refreshCalls); setReady(true);\n  }\n  return <button onClick={load}>{ready ? 'Gallery ready' : 'Load gallery'}</button>;\n}",
        "check": "(async () => { await click(\"Load gallery\"); await wait(140); return logs(); })()",
        "partA": {
          "ask": "Click `Load gallery`, then wait 140 ms. What number has `console.log` printed? Give one integer.",
          "accepted": [
            "1"
          ]
        },
        "partB": {
          "ask": "Why should a client distinguish a 401 response from a network failure?",
          "options": [
            "A network failure means the stored refresh token has been revoked.",
            "A 401 response confirms the server accepted the current access token.",
            "A 401 signals an authentication problem; a network failure may not.",
            "A network failure supplies the new credentials needed to retry a request."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-attacks-l1-s2-q19",
        "topicId": "jwt-attacks",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst badgePass = jwt.sign({ sub: 'volunteer-4', iat: 1000, exp: 2000 }, 'welcome');\nconst guesses = ['badge', 'welcome', 'entry'];\nfor (const guess of guesses) {\n  try {\n    jwt.verify(badgePass, guess, { algorithms: ['HS256'], clockTimestamp: 1500 });\n    console.log(guess);\n    break;\n  } catch {}\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "welcome"
          ]
        },
        "partB": {
          "ask": "What does possession of a stolen bearer token generally allow before it is rejected?",
          "options": [
            "Making requests with the permissions represented by that bearer token.",
            "Recovering the original password by decoding the token signature segment.",
            "Changing signed claims without needing access to the signing secret.",
            "Reading the server private key from the token payload claim fields."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-provider-or-build-l1-s2-q20",
        "topicId": "jwt-provider-or-build",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst providerSecret = 'demo-provider-secret-at-least-32-characters!';\nconst gardenPass = jwt.sign({ sub: 'grower-6', aud: 'garden-calendar', iss: 'demo-issuer', iat: 1000, exp: 2000 }, providerSecret);\ntry {\n  jwt.verify(gardenPass, providerSecret, {\n    algorithms: ['HS256'], issuer: 'demo-issuer', audience: 'garden-payments', clockTimestamp: 1500\n  });\n} catch (error) {\n  console.log(error.name);\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "JsonWebTokenError"
          ]
        },
        "partB": {
          "ask": "Which responsibility remains with an application that uses an identity provider?",
          "options": [
            "Maintaining the provider password database as a secure local browser storage entry.",
            "Sharing a provider private signing key with visitors who request access.",
            "Replacing the provider login screen with tokens stored in browser storage.",
            "Defining the application resources that an authenticated account can access."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-testing-auth-l1-s2-q21",
        "topicId": "jwt-testing-auth",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst request = require('supertest');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst archivePass = jwt.sign({ sub: 'archivist-1', iat: 1000, exp: 2000 }, secret);\nconst app = express();\napp.get('/archive', (req, res) => {\n  try {\n    const claims = jwt.verify(req.headers.authorization?.slice(7), secret, { clockTimestamp: 1500 });\n    res.json({ name: claims.sub });\n  } catch { res.sendStatus(401); }\n});\ndescribe('archive authentication', () => {\n  it('rejects a missing credential', async () => {\n    const response = await request(app).get('/archive');\n    expect(response.status).toBe(401);\n  });\n  it('accepts a signed credential', async () => {\n    const response = await request(app).get('/archive').set('Authorization', 'Bearer ' + archivePass);\n    expect(response.status).toBe(200);\n    expect(response.body.name).toBe('archivist-1');\n  });\n});",
        "partA": {
          "ask": "Run this file with Jest. What is the `Tests:` summary line? Give that line without timing or suite information.",
          "accepted": [
            "Tests:       2 passed, 2 total"
          ]
        },
        "partB": {
          "ask": "What does an HTTP integration test with `supertest` check?",
          "options": [
            "How browser layout rules position the controls on a login screen.",
            "How a deployment platform rotates the saved production database backups.",
            "How routing and middleware cooperate to produce a web HTTP response.",
            "How a signing algorithm resists mathematical attacks on its keys."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-sessions-vs-tokens-l1-s3-q01",
        "topicId": "jwt-sessions-vs-tokens",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst cookieParser = require('cookie-parser');\nconst app = express();\napp.use(cookieParser());\nconst librarySessions = new Map([['desk-pass', 'reader']]);\napp.get('/library', (req, res) => {\n  res.sendStatus(librarySessions.has(req.cookies.librarySession) ? 200 : 401);\n});\nconst server = app.listen(0, async () => {\n  const url = 'http://127.0.0.1:' + server.address().port + '/library';\n  console.log((await fetch(url)).status);\n  console.log((await fetch(url, {headers: {Cookie: 'librarySession=desk-pass'}})).status);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give both statuses on separate lines.",
          "accepted": [
            "401\n200"
          ]
        },
        "partB": {
          "ask": "What does a server session cookie usually carry?",
          "options": [
            "An encoded password that the server uses for later sign-ins.",
            "A public encryption key that the server uses to encrypt later replies.",
            "A session identifier that the server maps to stored login state.",
            "A role list that the browser uses to approve later requests."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-password-hashing-l1-s3-q02",
        "topicId": "jwt-password-hashing",
        "set": 3,
        "environment": "node",
        "code": "const bcrypt = require('bcryptjs');\n(async () => {\n  const bakeryHash = await bcrypt.hash('bread-pass', 4);\n  console.log(bakeryHash.slice(0, 4));\n  console.log(bakeryHash.length);\n})();",
        "partA": {
          "ask": "What does this print? Give the prefix, then the length, on separate lines.",
          "accepted": [
            "$2b$\n60"
          ]
        },
        "partB": {
          "ask": "Why does `bcrypt` include a salt when hashing a password?",
          "options": [
            "It makes equal login passwords produce different hashes.",
            "It lets servers recover original passwords from stored hashes.",
            "It helps browsers send passwords without encrypted transport.",
            "It makes password guesses cheaper to check during sign-in."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-structure-l1-s3-q03",
        "topicId": "jwt-structure",
        "set": 3,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst ticket = jwt.sign({sub: 'balcony', role: 'guest', iat: 100, exp: 900}, secret);\nconst pieces = ticket.split('.');\nconst changed = {...jwt.decode(ticket), role: 'manager'};\npieces[1] = Buffer.from(JSON.stringify(changed)).toString('base64url');\ntry {\n  jwt.verify(pieces.join('.'), secret, {clockTimestamp: 200});\n} catch (error) {\n  console.log(error.name);\n}",
        "partA": {
          "ask": "What error name does this print?",
          "accepted": [
            "JsonWebTokenError"
          ]
        },
        "partB": {
          "ask": "What is the usual purpose of the three JWT sections?",
          "options": [
            "The header stores identity, the payload stores a key, and the signature encrypts claims.",
            "The header stores a password, the payload stores a salt, and the signature identifies sessions.",
            "The header stores permissions, the payload stores ciphertext, and the signature stores expiry.",
            "The header describes signing, the payload carries claims, and the signature protects their integrity."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-sign-verify-l1-s3-q04",
        "topicId": "jwt-sign-verify",
        "set": 3,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst gymPass = jwt.sign({sub: 'coach', iat: 100, exp: 150}, secret);\ntry {\n  jwt.verify(gymPass, secret, {clockTimestamp: 200});\n} catch (error) {\n  console.log(error.name);\n}",
        "partA": {
          "ask": "What error name does this print?",
          "accepted": [
            "TokenExpiredError"
          ]
        },
        "partB": {
          "ask": "How do signing and verification serve different purposes?",
          "options": [
            "Signing hides the claims; verification reveals the original private claims using a secret key.",
            "Signing creates a signature; verification checks its integrity and applicable claim rules.",
            "Signing stores a login session; verification looks up that session in a database.",
            "Signing checks a password; verification compares that password with its stored hash."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, what happens to `gymPass` and why the error is printed.",
          "keyPoints": [
            "`jwt.sign` signs claims containing fixed `iat` and `exp` values.",
            "`clockTimestamp` supplies the verification time in seconds.",
            "`exp` is earlier than the verification time.",
            "`catch` prints the error name."
          ],
          "modelAnswer": "`jwt.sign` creates `gymPass` with an expiry of 150 seconds. `jwt.verify` checks it at the fixed time of 200 seconds. The signature matches, but the token has expired, so verification throws `TokenExpiredError`. The `catch` block prints that error name."
        }
      },
      {
        "id": "jwt-claims-expiry-l1-s3-q05",
        "topicId": "jwt-claims-expiry",
        "set": 3,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst museumPass = jwt.sign({sub: 'guide', iat: 1700000000, exp: 1700000060000}, secret);\nlet valid = false;\ntry {\n  jwt.verify(museumPass, secret, {clockTimestamp: 1700000120});\n  valid = true;\n} catch {}\nconsole.log(valid);",
        "partA": {
          "ask": "What boolean does this print?",
          "accepted": [
            "true"
          ]
        },
        "partB": {
          "ask": "What does the standard JWT `sub` claim represent?",
          "options": [
            "The server designated to receive the token.",
            "The method selected for signing the token.",
            "The time recorded for ending the token.",
            "The subject identified by the token."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-access-refresh-l1-s3-q06",
        "topicId": "jwt-access-refresh",
        "set": 3,
        "environment": "node",
        "code": "const {createHash} = require('node:crypto');\nconst jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst ferryRefresh = jwt.sign({sub: 'captain', iat: 100, exp: 900}, secret);\nconst storedHash = createHash('sha256').update(ferryRefresh).digest('hex');\nconsole.log(storedHash === ferryRefresh);\nconsole.log(storedHash.length);",
        "partA": {
          "ask": "What does this print? Give the boolean, then the length, on separate lines.",
          "accepted": [
            "false\n64"
          ]
        },
        "partB": {
          "ask": "What is the usual job of a refresh token?",
          "options": [
            "It requests a new access token after an earlier login.",
            "It carries a password hash to protected resource routes.",
            "It replaces the signing key used to issue access tokens.",
            "It encrypts the response body returned by resource routes."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-token-storage-l1-s3-q07",
        "topicId": "jwt-token-storage",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/studio', (req, res) => {\n  res.cookie('studioPass', 'demo-pass', {httpOnly: true});\n  res.set('X-Studio', 'ready');\n  res.send('signed in');\n});\nconst server = app.listen(0, async () => {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/studio');\n  console.log(await reply.text());\n  console.log(reply.headers.get('X-Studio'));\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "This is Node fetch. What does it print? Give the response body, then the `X-Studio` header, on separate lines.",
          "accepted": [
            "signed in\nready"
          ]
        },
        "partB": {
          "ask": "How does an `HttpOnly` cookie differ from a token in `localStorage`?",
          "options": [
            "It conceals response bodies; a token in `localStorage` conceals request headers.",
            "It supplies server-side encryption; a token in `localStorage` supplies browser encryption.",
            "It blocks cookie access through browser scripts; a token in `localStorage` is script-readable.",
            "It prevents cross-site requests; a token in `localStorage` prevents script injection."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-cookie-flags-l1-s3-q08",
        "topicId": "jwt-cookie-flags",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst cookieParser = require('cookie-parser');\nconst app = express();\napp.use(cookieParser());\napp.get('/garden', (req, res) => res.send(req.cookies.gardenPass));\nconst server = app.listen(0, async () => {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/garden', {\n    headers: {Cookie: 'gardenPass=seed%20keeper'}\n  });\n  console.log(await reply.text());\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What response text does this print?",
          "accepted": [
            "seed keeper"
          ]
        },
        "partB": {
          "ask": "What is the purpose of the `Secure` cookie flag in a browser?",
          "options": [
            "It limits cookie access to scripts served by the issuing site.",
            "It restricts cookie use to routes requiring a signed-in account.",
            "It restricts cookie transmission to secure connections such as HTTPS.",
            "It limits cookie storage to the lifetime of the current page."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-rotation-revocation-l1-s3-q09",
        "topicId": "jwt-rotation-revocation",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst {createHash} = require('node:crypto');\nconst app = express();\nconst digest = value => createHash('sha256').update(value).digest('hex');\nconst hotelRefresh = 'demo-hotel-refresh';\nconst hotelHashes = new Set([digest(hotelRefresh)]);\napp.post('/logout', (req, res) => {\n  hotelHashes.delete(digest(hotelRefresh));\n  res.sendStatus(204);\n});\napp.post('/refresh', (req, res) => {\n  res.sendStatus(hotelHashes.has(digest(req.get('X-Refresh'))) ? 200 : 401);\n});\nconst server = app.listen(0, async () => {\n  const base = 'http://127.0.0.1:' + server.address().port;\n  await fetch(base + '/logout', {method: 'POST'});\n  const reply = await fetch(base + '/refresh', {\n    method: 'POST', headers: {'X-Refresh': hotelRefresh}\n  });\n  console.log(reply.status);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What status does the refresh request print?",
          "accepted": [
            "401"
          ]
        },
        "partB": {
          "ask": "What does refresh token rotation mean?",
          "options": [
            "Extending the access token by changing its payload in the browser.",
            "Replacing a refresh token with a new one after a successful refresh.",
            "Switching stored password hashes between accounts after a successful sign-in.",
            "Moving the signing secret into a cookie after issuing an access token."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-logout-l1-s3-q10",
        "topicId": "jwt-logout",
        "set": 3,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst workshopAccount = {id: 'potter', tokenVersion: 2};\nconst workshopPass = jwt.sign({sub: workshopAccount.id, tokenVersion: 2, iat: 100, exp: 900}, secret);\nworkshopAccount.tokenVersion += 1;\nconst claims = jwt.verify(workshopPass, secret, {clockTimestamp: 200});\nconsole.log(claims.tokenVersion === workshopAccount.tokenVersion);",
        "partA": {
          "ask": "What boolean does this print about accepting the old token?",
          "accepted": [
            "false"
          ]
        },
        "partB": {
          "ask": "What does deleting a browser token accomplish during logout?",
          "options": [
            "It changes the signing key used by servers that accept token copies.",
            "It marks copied tokens as expired in their signed payloads.",
            "It clears the password hash from the account used for sign-in.",
            "It removes that stored copy from the browser doing the logout."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how `workshopPass` is checked after logout and why the printed result follows.",
          "keyPoints": [
            "`workshopPass` contains `tokenVersion` 2.",
            "Logout increments the stored `tokenVersion` to 3.",
            "`jwt.verify` still accepts the signature and expiry.",
            "The application rejects the version mismatch."
          ],
          "modelAnswer": "`workshopPass` is signed while the account version is 2. Logout increments the stored `tokenVersion` to 3. `jwt.verify` succeeds because the signature and expiry are still valid at 200 seconds. The application then compares the versions and prints false, meaning it would reject the old token."
        }
      },
      {
        "id": "jwt-login-route-l1-s3-q11",
        "topicId": "jwt-login-route",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst bcrypt = require('bcryptjs');\nconst jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\napp.use(express.json());\nconst floristHash = bcrypt.hashSync('petal-pass', 4);\napp.post('/login', async (req, res) => {\n  const {email, password} = req.body;\n  if (typeof email !== 'string' || typeof password !== 'string') return res.sendStatus(400);\n  if (email !== 'clerk@example.test' || !await bcrypt.compare(password, floristHash)) return res.sendStatus(401);\n  res.json({access: jwt.sign({sub: 'florist', iat: 100, exp: 900}, secret)});\n});\nconst server = app.listen(0, async () => {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/login', {\n    method: 'POST', headers: {'Content-Type': 'application/json'},\n    body: JSON.stringify({password: 'petal-pass'})\n  });\n  console.log(reply.status);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What status does this print?",
          "accepted": [
            "400"
          ]
        },
        "partB": {
          "ask": "Why should a login route compare a password with its stored hash before issuing tokens?",
          "options": [
            "To check that the caller knows the password for the claimed account.",
            "To derive the JWT signing key from the password supplied at login.",
            "To place the password hash into the claims sent to the browser.",
            "To renew the expiry of access tokens issued during previous login attempts."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-auth-middleware-l1-s3-q12",
        "topicId": "jwt-auth-middleware",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\nconst archivePass = jwt.sign({sub: 'curator', iat: 100, exp: 150}, secret);\napp.use((req, res, next) => {\n  try {\n    req.user = jwt.verify(req.get('Authorization').slice(7), secret, {clockTimestamp: 200});\n    next();\n  } catch {\n    res.status(401).send('Sign in again');\n  }\n});\napp.get('/archive', (req, res) => res.send(req.user.sub));\nconst server = app.listen(0, async () => {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/archive', {\n    headers: {Authorization: 'Bearer ' + archivePass}\n  });\n  console.log(reply.status);\n  console.log(await reply.text());\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give the status, then the response message, on separate lines.",
          "accepted": [
            "401\nSign in again"
          ]
        },
        "partB": {
          "ask": "Why attach verified identity claims to `req.user` in authentication middleware?",
          "options": [
            "To store the account password for later route handlers.",
            "To let later route handlers use the checked identity.",
            "To replace the need for resource permission checks.",
            "To send the signing secret to later route handlers."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-roles-ownership-l1-s3-q13",
        "topicId": "jwt-roles-ownership",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\nconst theaterAccount = {role: 'editor'};\nconst theaterPass = jwt.sign({sub: 'stagehand', role: theaterAccount.role, iat: 100, exp: 900}, secret);\ntheaterAccount.role = 'viewer';\napp.get('/theater', (req, res) => {\n  const claims = jwt.verify(req.get('Authorization').slice(7), secret, {clockTimestamp: 200});\n  res.send(claims.role);\n});\nconst server = app.listen(0, async () => {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/theater', {\n    headers: {Authorization: 'Bearer ' + theaterPass}\n  });\n  console.log(await reply.text());\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What role does the route print?",
          "accepted": [
            "editor"
          ]
        },
        "partB": {
          "ask": "When is a 403 response appropriate for a protected resource?",
          "options": [
            "When the caller lacks a token that identifies an account.",
            "When an authenticated caller lacks permission for the resource.",
            "When a token signature fails the server authentication check.",
            "When the login credentials fail the account password check."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-csrf-xss-l1-s3-q14",
        "topicId": "jwt-csrf-xss",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/aquarium', (req, res) => {\n  res.cookie('aquariumPass', 'demo-pass', {httpOnly: true, sameSite: 'lax'});\n  res.send('ready');\n});\nconst server = app.listen(0, async () => {\n  const reply = await fetch('http://127.0.0.1:' + server.address().port + '/aquarium');\n  const flag = reply.headers.get('set-cookie').split('; ').find(piece => piece.startsWith('SameSite='));\n  console.log(flag.split('=')[1]);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What `SameSite` attribute value does this print?",
          "accepted": [
            "Lax"
          ]
        },
        "partB": {
          "ask": "Which description explains the basic difference between CSRF and XSS?",
          "options": [
            "CSRF guesses password hashes at login; XSS changes JWT signatures inside a trusted page.",
            "CSRF reads encrypted network traffic; XSS sends expired tokens to a protected endpoint.",
            "CSRF abuses a browser sending credentials; XSS runs injected script in a trusted page.",
            "CSRF steals the signing key from storage; XSS reuses sessions from a server database."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-rate-limit-login-l1-s3-q15",
        "topicId": "jwt-rate-limit-login",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst {rateLimit} = require('express-rate-limit');\nconst app = express();\nconst marketLimiter = rateLimit({windowMs: 60000, limit: 1, keyGenerator: () => 'market-demo'});\napp.post('/login', marketLimiter, (req, res) => {\n  res.sendStatus(req.get('X-Pass') === 'stall-pass' ? 200 : 401);\n});\nconst server = app.listen(0, async () => {\n  const url = 'http://127.0.0.1:' + server.address().port + '/login';\n  console.log((await fetch(url, {method: 'POST'})).status);\n  console.log((await fetch(url, {method: 'POST', headers: {'X-Pass': 'stall-pass'}})).status);\n  await marketLimiter.resetKey('market-demo');\n  console.log((await fetch(url, {method: 'POST', headers: {'X-Pass': 'stall-pass'}})).status);\n  server.closeAllConnections();\n  server.close();\n});",
        "partA": {
          "ask": "What does this print? Give all three statuses in order, on separate lines.",
          "accepted": [
            "401\n429\n200"
          ]
        },
        "partB": {
          "ask": "Why apply rate limiting to a login endpoint?",
          "options": [
            "To reduce how quickly repeated password guesses can be tried.",
            "To prevent injected scripts from reading password fields on pages.",
            "To replace account password verification with a request count check.",
            "To extend the expiry of tokens after repeated login tries."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-react-auth-l1-s3-q16",
        "topicId": "jwt-react-auth",
        "set": 3,
        "environment": "react",
        "code": "import {createContext, useContext, useState} from 'react';\nconst ChessAuth = createContext(null);\nasync function signOut() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return null;\n}\nfunction ChessRoom() {\n  const {member, leave} = useContext(ChessAuth);\n  if (!member) return <p>Sign in to play</p>;\n  return <><p>Chess room</p><button onClick={leave}>Sign out</button></>;\n}\nexport default function App() {\n  const [member, setMember] = useState({name: 'Player'});\n  async function leave() { setMember(await signOut()); }\n  return <ChessAuth.Provider value={{member, leave}}><ChessRoom /></ChessAuth.Provider>;\n}",
        "check": "(async () => { await click(\"Sign out\"); await wait(80); return text(); })()",
        "partA": {
          "ask": "Click `Sign out`, then wait 80 ms. What text is shown on the whole page?",
          "accepted": [
            "Sign in to play"
          ]
        },
        "partB": {
          "ask": "Why share authentication state through React context?",
          "options": [
            "It signs the access token before protected components render.",
            "It checks the password before a component changes its state.",
            "It stores a secret key for protected resource verification.",
            "It lets descendants read the shared current login state."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, what clicking `Sign out` does and how `ChessRoom` changes.",
          "keyPoints": [
            "The button calls `leave`.",
            "`signOut` resolves to null after a timer.",
            "`setMember` updates the context value.",
            "`ChessRoom` renders the sign-in message when `member` is null."
          ],
          "modelAnswer": "Clicking `Sign out` calls `leave`. It waits for the fake `signOut` function to return null after 20 ms. `setMember` updates the state, and the provider supplies the new value to `ChessRoom`. Since `member` is now null, the component shows the sign-in message."
        }
      },
      {
        "id": "jwt-refresh-on-401-l1-s3-q17",
        "topicId": "jwt-refresh-on-401",
        "set": 3,
        "environment": "react",
        "code": "import {useState} from 'react';\nasync function loadTrail() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return {status: 401};\n}\nasync function refreshTrail() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  throw new Error('Refresh expired');\n}\nexport default function App() {\n  const [message, setMessage] = useState('Trail ready');\n  async function openTrail() {\n    const reply = await loadTrail();\n    if (reply.status === 401) {\n      try { await refreshTrail(); }\n      catch { setMessage('Please sign in again'); }\n    }\n  }\n  return <><p>{message}</p><button onClick={openTrail}>Open trail</button></>;\n}",
        "check": "(async () => { await click(\"Open trail\"); await wait(140); return text(\"p\"); })()",
        "partA": {
          "ask": "Click `Open trail`, then wait 140 ms. What text is shown in the paragraph?",
          "accepted": [
            "Please sign in again"
          ]
        },
        "partB": {
          "ask": "Why might a client try refreshing after a protected request returns 401?",
          "options": [
            "A password hash may need decoding before the server can read it.",
            "A role check may need replacing with a browser permission check.",
            "An access token may have expired while the refresh login remains valid.",
            "A request body may need signing before the network can deliver it."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-attacks-l1-s3-q18",
        "topicId": "jwt-attacks",
        "set": 3,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst observatoryPass = jwt.sign({sub: 'astronomer', role: 'observer', iat: 100, exp: 900}, secret);\nfunction readRole(token) {\n  return jwt.decode(token).role;\n}\nconsole.log(readRole(observatoryPass));",
        "partA": {
          "ask": "What role does this print?",
          "accepted": [
            "observer"
          ]
        },
        "partB": {
          "ask": "Why are weak shared secrets dangerous for signed JWTs?",
          "options": [
            "Attackers can convert password hashes into the original account passwords.",
            "Attackers can try candidate secrets offline and may forge signatures.",
            "Attackers can send site cookies across some unrelated web domains.",
            "Attackers can change server clocks by editing expiry claims inside tokens."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-oauth-oidc-l1-s3-q19",
        "topicId": "jwt-oauth-oidc",
        "set": 3,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst harborIdToken = [\n  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',\n  Buffer.from(JSON.stringify({\n    iss: 'https://identity.example.test', aud: 'harbor-client',\n    sub: 'sailor', email: 'sailor@example.test', iat: 100, exp: 900\n  })).toString('base64url'),\n  'ZGVtby1zaWduYXR1cmU'\n].join('.');\nconst harborIdentity = jwt.decode(harborIdToken);\nconsole.log(harborIdentity.email);",
        "partA": {
          "ask": "This fixed ID token is for inspecting claims and has a placeholder signature. What email does decoding it print?",
          "accepted": [
            "sailor@example.test"
          ]
        },
        "partB": {
          "ask": "What does OpenID Connect add to OAuth 2.0?",
          "options": [
            "An identity layer with ID tokens describing an authenticated end user.",
            "A password hashing method for storing credentials in the client application.",
            "A browser cookie format for sharing sessions between unrelated domains.",
            "A token encryption scheme for concealing resource responses from clients."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-provider-or-build-l1-s3-q20",
        "topicId": "jwt-provider-or-build",
        "set": 3,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst campProviderPass = jwt.sign({\n  sub: 'ranger', iss: 'https://other.example.test', iat: 100, exp: 900\n}, secret);\ntry {\n  jwt.verify(campProviderPass, secret, {\n    issuer: 'https://camp.example.test', clockTimestamp: 200\n  });\n} catch (error) {\n  console.log(error.name);\n}",
        "partA": {
          "ask": "What error name does this print?",
          "accepted": [
            "JsonWebTokenError"
          ]
        },
        "partB": {
          "ask": "What responsibility remains with an application that uses an authentication provider?",
          "options": [
            "Maintaining the provider password database and implementing its recovery screens.",
            "Issuing the provider signing keys and choosing passwords for its accounts.",
            "Checking access permissions for its resources using the authenticated identity.",
            "Replacing the provider token format and storing its internal session records."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-testing-auth-l1-s3-q21",
        "topicId": "jwt-testing-auth",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst request = require('supertest');\nconst app = express();\nconst gallerySessions = new Set();\napp.post('/login', (req, res) => {\n  gallerySessions.add('visitor');\n  res.sendStatus(204);\n});\napp.get('/session-count', (req, res) => res.json({count: gallerySessions.size}));\ndescribe('gallery login state', () => {\n  it('creates a session', async () => {\n    await request(app).post('/login').expect(204);\n    expect(gallerySessions.size).toBe(1);\n  });\n  it('starts with no sessions', async () => {\n    const reply = await request(app).get('/session-count').expect(200);\n    expect(reply.body.count).toBe(0);\n  });\n});",
        "partA": {
          "ask": "What is the Jest `Tests:` summary line? Give that line without the timing.",
          "accepted": [
            "Tests: 1 failed, 1 passed, 2 total"
          ]
        },
        "partB": {
          "ask": "What does supertest provide when testing an Express application?",
          "options": [
            "A fake password checker that replaces bcrypt during route authentication tests.",
            "A token issuer that creates production credentials during route tests.",
            "A session database that clears saved login state between test cases.",
            "An HTTP request interface for checking responses from application routes."
          ],
          "correct": 3
        }
      }
    ],
};
