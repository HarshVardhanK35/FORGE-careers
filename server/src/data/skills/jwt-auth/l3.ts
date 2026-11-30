// JWT authentication, level 3 (production): 3 sets of 15 questions (one file per question: Node code run with jsonwebtoken, bcryptjs and Express 5, the Jest questions with Jest, and two topics as React files rendered in jsdom).
// Written with Codex, then checked: every Node file was run twice and printed exactly one of its accepted answers, every React check was run on a fresh page; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const JWT_AUTH_LEVEL_3: QuestionBank = {
  skillId: "jwt-auth",
  level: 3,
  questions: [
      {
        "id": "jwt-sign-verify-l3-s1-q01",
        "topicId": "jwt-sign-verify",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\nconst member = jwt.sign({ sub: 'reader-7', iat: 100, exp: 500 }, secret);\nconst pieces = member.split('.');\npieces[1] = Buffer.from(JSON.stringify({ sub: 'curator-2', iat: 100, exp: 500 })).toString('base64url');\nconst forged = pieces.join('.');\napp.get('/library/loans', (req, res) => {\n  const identity = jwt.decode(req.headers.authorization.slice(7));\n  res.json({ borrower: identity.sub });\n});\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  try {\n    const reply = await fetch(base + '/library/loans', { headers: { authorization: 'Bearer ' + forged } });\n    console.log((await reply.json()).borrower);\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n})();",
        "partA": {
          "ask": "What does this library API print? Give the borrower name on one line.",
          "accepted": [
            "curator-2"
          ]
        },
        "partB": {
          "ask": "After repairing signature validation, which policy best handles the library issuing tokens for several separate APIs?",
          "options": [
            "Accept a familiar subject and treat the token header as the API identity.",
            "Accept the signing algorithm and treat the token issue time as its audience.",
            "Accept the expected issuer and validate the audience assigned to this API.",
            "Accept a current expiry and use the signature bytes to identify its issuer."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step how the forgery reaches the library handler and how to repair its trust boundary.",
          "keyPoints": [
            "The attacker replaces the encoded payload while retaining the signature.",
            "`jwt.decode` parses claims without authenticating them.",
            "Use `jwt.verify` with a trusted key, allowed algorithms and expected claims.",
            "Reject invalid credentials before reading a trusted `sub`."
          ],
          "modelAnswer": "The attacker changes `sub` in the encoded payload and keeps the old signature. The handler calls `jwt.decode`, so the parsed claim becomes the borrower without a signature check. Replace that call with `jwt.verify`, using the trusted key, an explicit algorithm policy and the expected issuer and audience. Reject verification failures before using `sub` for a loan lookup."
        }
      },
      {
        "id": "jwt-cookie-flags-l3-s1-q02",
        "topicId": "jwt-cookie-flags",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst bakeryCookie = { httpOnly: true, secure: true, sameSite: 'lax', path: '/bakery', maxAge: 60000 };\napp.post('/bakery/login', (req, res) => {\n  res.cookie('bakeryRefresh', 'present', bakeryCookie).sendStatus(204);\n});\napp.post('/bakery/logout', (req, res) => {\n  res.clearCookie('bakeryRefresh').sendStatus(204);\n});\nfunction stable(header) {\n  return header.split('; ').filter(piece => !piece.startsWith('Expires=')).join('; ');\n}\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  try {\n    for (const action of ['login', 'logout']) {\n      const reply = await fetch(base + '/bakery/' + action, { method: 'POST' });\n      console.log(stable(reply.headers.get('set-cookie')));\n    }\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n})();",
        "partA": {
          "ask": "What two cookie headers does the bakery print, in order? Give one header per line, with the expiry date removed as in the code.",
          "accepted": [
            "bakeryRefresh=present; Max-Age=60; Path=/bakery; HttpOnly; Secure; SameSite=Lax\nbakeryRefresh=; Path=/"
          ]
        },
        "partB": {
          "ask": "When fixing logout, which additional cookie policy helps a bakery refresh credential resist script theft?",
          "options": [
            "Use `HttpOnly` to block page script reads while retaining browser cookie transport.",
            "Use `SameSite` to prevent credential extraction through script reads within the bakery page.",
            "Use `Secure` to keep the credential out of script reads within the bakery page.",
            "Use `maxAge` to keep the credential out of script reads within the bakery page."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-claims-expiry-l3-s1-q03",
        "topicId": "jwt-claims-expiry",
        "set": 1,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst issuedAt = 1700000000;\nconst durationMs = 15 * 60 * 1000;\nconst badge = jwt.sign({\n  sub: 'climber-8',\n  iat: issuedAt,\n  exp: issuedAt * 1000 + durationMs\n}, secret);\nfunction admitted(at) {\n  try {\n    jwt.verify(badge, secret, { algorithms: ['HS256'], clockTimestamp: at });\n    return true;\n  } catch { return false; }\n}\nconsole.log(admitted(issuedAt + 30 * 24 * 60 * 60));",
        "partA": {
          "ask": "What boolean does the climbing gym print at its fixed clock, thirty days after issuance?",
          "accepted": [
            "true"
          ]
        },
        "partB": {
          "ask": "After repairing the expiry calculation, how should the gym interpret the subject and issue-time claims?",
          "options": [
            "Treat `sub` as the permitted route and `iat` as the deadline for refreshing credentials.",
            "Treat `sub` as the signing-key name and `iat` as the time its key becomes trusted.",
            "Treat `sub` as the client origin and `iat` as the start of its browser session.",
            "Treat `sub` as the subject identity and `iat` as the time the credential was issued."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-auth-middleware-l3-s1-q04",
        "topicId": "jwt-auth-middleware",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\nconst audit = [];\napp.use('/tickets', (req, res, next) => {\n  try {\n    req.user = jwt.verify(req.headers.authorization?.slice(7) || '', secret, { clockTimestamp: 200 });\n  } catch {\n    res.status(401).send('Sign in');\n  }\n  next();\n});\napp.get('/tickets', (req, res) => {\n  audit.push('ticket-handler');\n  if (!res.headersSent) res.json({ holder: req.user.sub });\n});\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  try {\n    const reply = await fetch(base + '/tickets');\n    await reply.text();\n    console.log(reply.status);\n    console.log(audit.join(','));\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n})();",
        "partA": {
          "ask": "What does the ticket desk print for this request without credentials? Give the status, then the recorded handler name on the next line.",
          "accepted": [
            "401\nticket-handler"
          ]
        },
        "partB": {
          "ask": "Once the missing return is repaired, what should the ticket desk do when verified identity lacks permission?",
          "options": [
            "Return a credential refresh response and postpone the permission decision until retry.",
            "Return a forbidden response and avoid treating permission failure as token expiry.",
            "Return the requested record with sensitive fields removed according to its identifier.",
            "Return a successful empty response and let the client infer the permission outcome."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-login-route-l3-s1-q05",
        "topicId": "jwt-login-route",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst bcrypt = require('bcryptjs');\nconst jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\napp.use(express.json());\nconst stylist = { email: 'chair@salon.test', hash: bcrypt.hashSync('demo-pass', 4) };\napp.post('/salon/login', async (req, res) => {\n  if (req.body.email !== stylist.email) return res.status(401).json({ message: 'Unknown email' });\n  if (!await bcrypt.compare(req.body.password, stylist.hash)) return res.status(401).json({ message: 'Wrong password' });\n  res.json({ access: jwt.sign({ sub: 'stylist-6', iat: 100, exp: 500 }, secret) });\n});\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  try {\n    for (const email of ['missing@salon.test', 'chair@salon.test']) {\n      const reply = await fetch(base + '/salon/login', { method: 'POST',\n        headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, password: 'mistake' }) });\n      console.log((await reply.json()).message);\n    }\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n})();",
        "partA": {
          "ask": "What two messages does the salon login print? Give one message per line, in request order.",
          "accepted": [
            "Unknown email\nWrong password"
          ]
        },
        "partB": {
          "ask": "Beyond using a shared failure message, which control reduces abuse of the salon password endpoint?",
          "options": [
            "Throttle costly login attempts using account and source signals with bounded limits.",
            "Rotate access credentials after failed logins using account and source lookup records.",
            "Move the password comparison into the browser using account and source lookup records.",
            "Include password hash prefixes in failure logs using account and source lookup records."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-rotation-revocation-l3-s1-q06",
        "topicId": "jwt-rotation-revocation",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\napp.use(express.json()); let now = 200, current = 'r1', previous = '', rotatedAt = 0, revoked = false;\nconst mint = jti => jwt.sign({ sub: 'skater-3', jti, iat: 100, exp: 1000 }, secret);\napp.post('/rink/refresh', (req, res) => {\n  let claim;\n  try { claim = jwt.verify(req.body.refresh, secret, { clockTimestamp: now }); }\n  catch { return res.sendStatus(401); }\n  if (revoked) return res.sendStatus(401);\n  if (claim.jti === current) {\n    previous = current; current = 'r' + (Number(current.slice(1)) + 1); rotatedAt = now;\n  } else if (!(claim.jti === previous && now - rotatedAt <= 5)) {\n    revoked = true; return res.sendStatus(401);\n  }\n  res.json({ refresh: mint(current) });\n});\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  try {\n    const first = mint('r1'); let latest;\n    for (const [at, source] of [[200, 'first'], [204, 'first'], [205, 'latest'], [206, 'first'], [207, 'latest']]) {\n      now = at;\n      const reply = await fetch(base + '/rink/refresh', { method: 'POST', headers: { 'content-type': 'application/json' },\n        body: JSON.stringify({ refresh: source === 'first' ? first : latest }) });\n      if (reply.ok) latest = (await reply.json()).refresh;\n      else await reply.text();\n      console.log(reply.status);\n    }\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n})();",
        "partA": {
          "ask": "What statuses does the rink print for the five refresh calls? Give one status per line.",
          "accepted": [
            "200\n200\n200\n401\n401"
          ]
        },
        "partB": {
          "ask": "What persistence design supports this rink rotation policy when requests reach several server instances?",
          "options": [
            "Store refresh lineage in process memory and use sticky routing to reconcile reuse events.",
            "Store refresh lineage in client state and use client timestamps to reconcile reuse events.",
            "Store refresh lineage in access claims and use access expiration to reconcile reuse events.",
            "Store refresh lineage centrally and atomically update it before issuing the next credential."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step how the grace window, second rotation and later replay affect this family. Include the production persistence requirement.",
          "keyPoints": [
            "The first call rotates `r1` to `r2`; the grace retry returns `r2` again.",
            "Using `r2` rotates to `r3` and changes `previous` to `r2`.",
            "Replaying `r1` revokes the family, so the following `r3` request fails.",
            "Production rotation needs shared atomic state and a retry policy bound to its family."
          ],
          "modelAnswer": "At clock 200, `r1` rotates to `r2`, and the retry at 204 returns the same current credential inside the grace window. At 205, `r2` rotates to `r3`, making `r2` the previous credential. The replay of `r1` at 206 revokes the family, so using `r3` at 207 also fails. Production servers need shared atomic rotation state, plus a carefully bounded retry policy, to preserve these decisions across instances."
        }
      },
      {
        "id": "jwt-structure-l3-s1-q07",
        "topicId": "jwt-structure",
        "set": 1,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst pass = jwt.sign({ sub: 'diver-4', iat: 100, exp: 500 }, secret);\nconst segments = pass.split('.');\nconst profile = JSON.parse(Buffer.from(segments[1], 'base64url').toString('utf8'));\nprofile.sub = 'dock-master';\nsegments[1] = Buffer.from(JSON.stringify(profile)).toString('base64url');\nconst edited = segments.join('.');\nconst visible = JSON.parse(Buffer.from(edited.split('.')[1], 'base64url').toString('utf8'));\nconsole.log(visible.sub);\ntry {\n  jwt.verify(edited, secret, { algorithms: ['HS256'], clockTimestamp: 200 });\n} catch (error) {\n  console.log(error.name);\n}",
        "partA": {
          "ask": "What does the dive dock print after the payload edit? Give the subject, then the verification error name on the next line.",
          "accepted": [
            "dock-master\nJsonWebTokenError"
          ]
        },
        "partB": {
          "ask": "Which handling rule fits a dock service putting profile information in a signed JWT?",
          "options": [
            "Put private profile notes in the payload because the signature conceals their contents.",
            "Put minimal nonsecret claims in the payload because encoding does not provide secrecy.",
            "Put public profile fields in the signature because its bytes preserve their readable form.",
            "Put private profile notes in the header because verification restricts who can inspect it."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-access-refresh-l3-s1-q08",
        "topicId": "jwt-access-refresh",
        "set": 1,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst issue = (kind, exp, audience) => jwt.sign({ sub: 'camper-9', kind, aud: audience, iat: 100, exp }, secret);\nconst access = issue('access', 160, 'trail-api');\nconst refresh = issue('refresh', 400, 'trail-refresh');\nfunction usable(token, audience, at) {\n  try {\n    jwt.verify(token, secret, { audience, algorithms: ['HS256'], clockTimestamp: at });\n    return true;\n  } catch { return false; }\n}\nfor (const at of [159, 160, 400]) {\n  console.log(usable(access, 'trail-api', at), usable(refresh, 'trail-refresh', at));\n}",
        "partA": {
          "ask": "What does the trail booking client print at its three fixed clocks? Give three lines, with the access boolean followed by the refresh boolean separated by a space.",
          "accepted": [
            "true true\nfalse true\nfalse false"
          ]
        },
        "partB": {
          "ask": "Why does the trail service give the refresh credential a separate audience?",
          "options": [
            "It lets resource handlers extend access lifetime when the refresh credential is presented.",
            "It lets resource handlers derive a password proof from the refresh credential signature.",
            "It helps resource handlers reject credentials intended for the token renewal endpoint.",
            "It helps resource handlers avoid checking issuer identity during token renewal requests."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-refresh-on-401-l3-s1-q09",
        "topicId": "jwt-refresh-on-401",
        "set": 1,
        "environment": "react",
        "code": "import { useState } from 'react';\nlet refreshes = 0;\nasync function vaultApi(action) {\n  await new Promise(resolve => setTimeout(resolve, 15));\n  if (action === 'refresh') { refreshes++; return { access: 'replacement' }; }\n  throw { status: 401 };\n}\nexport default function App() {\n  const [screen, setScreen] = useState('Vault ready');\n  async function openVault() {\n    setScreen('Loading');\n    try {\n      try { await vaultApi('read'); }\n      catch (error) {\n        if (error.status !== 401) throw error;\n        await vaultApi('refresh');\n        await vaultApi('retry');\n      }\n      setScreen('Vault open');\n    } catch { setScreen('Sign in again / refreshes: ' + refreshes); }\n  }\n  return <main><button onClick={openVault}>Open vault</button><p role=\"status\">{screen}</p></main>;\n}",
        "check": "(async () => { await click(\"Open vault\"); await wait(180); return text(\"[role=status]\"); })()",
        "partA": {
          "ask": "Click `Open vault` once, then wait 180 ms. What is the final text of the status paragraph? Give that text on one line.",
          "accepted": [
            "Sign in again / refreshes: 1"
          ]
        },
        "partB": {
          "ask": "If several vault requests receive a 401 together, which coordination avoids competing refresh attempts?",
          "options": [
            "Give pending requests separate retry timers and let their refresh responses update credentials.",
            "Give pending requests a longer access lifetime and let their callers skip credential renewal.",
            "Share one in-flight refresh promise and let waiting requests retry with its resulting credential.",
            "Share the last rejected access credential and let waiting requests repeat the initial request."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-roles-ownership-l3-s1-q10",
        "topicId": "jwt-roles-ownership",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\nconst portrait = { id: 'canvas-8', owner: 'artist-1' };\nconst visitor = jwt.sign({ sub: 'artist-2', role: 'member', iat: 100, exp: 500 }, secret);\napp.get('/gallery/portrait/:id', (req, res) => {\n  try { req.user = jwt.verify(req.headers.authorization?.slice(7) || '', secret, { clockTimestamp: 200 }); }\n  catch { return res.sendStatus(401); }\n  if (req.params.id !== portrait.id) return res.sendStatus(404);\n  res.json(portrait);\n});\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  try {\n    for (const headers of [{}, { authorization: 'Bearer ' + visitor }]) {\n      const reply = await fetch(base + '/gallery/portrait/canvas-8', { headers });\n      await reply.text();\n      console.log(reply.status);\n    }\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n})();",
        "partA": {
          "ask": "What statuses does the private gallery print, first without a token and then for the other artist? Give one status per line.",
          "accepted": [
            "401\n200"
          ]
        },
        "partB": {
          "ask": "After adding ownership checks, which policy can reduce record-existence leaks in this private gallery?",
          "options": [
            "Return the same successful response for missing and unauthorized portraits with a fresh access credential.",
            "Return the same not-found response for missing and unauthorized portraits where sensitive concealment is needed.",
            "Return a redirect to the portrait owner for missing and unauthorized portraits with a discovery message.",
            "Return the portrait identifier for missing and unauthorized portraits before checking their visibility scope."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-token-storage-l3-s1-q11",
        "topicId": "jwt-token-storage",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\napp.post('/orchard/login', (req, res) => {\n  const access = jwt.sign({ sub: 'picker-5', iat: 100, exp: 300 }, secret);\n  const refresh = jwt.sign({ sub: 'picker-5', iat: 100, exp: 900 }, secret);\n  res.cookie('orchardRefresh', refresh, { httpOnly: true, secure: true, sameSite: 'strict', path: '/orchard/refresh' });\n  res.json({ access, refresh });\n});\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  try {\n    const reply = await fetch(base + '/orchard/login', { method: 'POST' });\n    const fields = Object.keys(await reply.json()).sort();\n    console.log(fields.join(','));\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n})();",
        "partA": {
          "ask": "What sorted, comma-separated response-body keys does the orchard client print?",
          "accepted": [
            "access,refresh"
          ]
        },
        "partB": {
          "ask": "After removing the refresh credential from the JSON body, which XSS risk still matters for the orchard browser app?",
          "options": [
            "Injected code can read the protected cookie through the response header exposed to page scripts.",
            "Injected code can reconstruct the protected cookie from the access credential signature and expiry.",
            "Injected code can disable the protected cookie flag by changing a client-side fetch request option.",
            "Injected code can act through the page and send authenticated requests without reading the cookie."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-csrf-xss-l3-s1-q12",
        "topicId": "jwt-csrf-xss",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst cookieParser = require('cookie-parser');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\napp.use(cookieParser());\napp.use(express.urlencoded({ extended: false }));\nconst stamp = jwt.sign({ sub: 'potter-3', iat: 100, exp: 500 }, secret);\napp.post('/kiln/settings', (req, res) => {\n  try { jwt.verify(req.cookies.kilnSession, secret, { clockTimestamp: 200 }); }\n  catch { return res.sendStatus(401); }\n  res.sendStatus(req.body.visibility === 'public' ? 204 : 400);\n});\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  try {\n    const reply = await fetch(base + '/kiln/settings', { method: 'POST', headers: {\n      cookie: 'kilnSession=' + stamp, origin: 'https://foreign.test',\n      'content-type': 'application/x-www-form-urlencoded'\n    }, body: 'visibility=public' });\n    await reply.text();\n    console.log(reply.status);\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n})();",
        "partA": {
          "ask": "The kiln test explicitly sends a valid cookie with a foreign `Origin`, modeling a request where the browser attaches credentials. What status does it print? Node is not simulating browser cookie policy.",
          "accepted": [
            "204"
          ]
        },
        "partB": {
          "ask": "Which browser behavior explains why CORS response restrictions are insufficient CSRF protection for this form-style request?",
          "options": [
            "A foreign page may send the request without gaining permission to read its actual response content.",
            "A foreign page may read the response when its form submission includes an authentication cookie.",
            "A foreign page may replace the cookie signature when its form submission uses a simple content type.",
            "A foreign page may promote its origin to the trusted site when the server returns a success response."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-sessions-vs-tokens-l3-s1-q13",
        "topicId": "jwt-sessions-vs-tokens",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\nconst ferryPass = jwt.sign({ sub: 'passenger-6', aud: 'ferry-api', iss: 'ferry-login', iat: 100, exp: 500 }, secret);\napp.get('/ferry/boarding', (req, res) => {\n  try {\n    const passenger = jwt.verify(req.headers.authorization?.slice(7) || '', secret,\n      { audience: 'ferry-api', issuer: 'ferry-login', algorithms: ['HS256'], clockTimestamp: 200 });\n    res.json({ subject: passenger.sub });\n  } catch { res.sendStatus(401); }\n});\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  try {\n    for (const channel of ['web', 'mobile']) {\n      const reply = await fetch(base + '/ferry/boarding', { headers: { authorization: 'Bearer ' + ferryPass, 'x-channel': channel } });\n      console.log(reply.status, (await reply.json()).subject);\n    }\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n})();",
        "partA": {
          "ask": "What does the ferry API print for the web and mobile requests? Give two lines, with status and subject separated by a space.",
          "accepted": [
            "200 passenger-6\n200 passenger-6"
          ]
        },
        "partB": {
          "ask": "Why can short-lived signed access credentials suit the ferry web and mobile API?",
          "options": [
            "They let clients keep permission changes current by trusting the role claims until logout.",
            "They let clients avoid secure credential storage by moving identity into a signed payload.",
            "They let verifiers treat refresh credentials as equivalent proof at protected resource routes.",
            "They let verifiers check access locally without a shared session lookup for routine requests."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain when a server session would be a better choice for this ferry service, and what that choice requires.",
          "keyPoints": [
            "Signed access credentials can be checked locally by multiple API instances.",
            "A server session suits centralized logout or frequently changing authorization.",
            "A session identifier needs protected transport and shared session storage.",
            "Mobile clients can also use sessions; client platform does not force JWTs."
          ],
          "modelAnswer": "A signed access credential lets several ferry API instances verify requests locally. A server session can be better when the service needs centralized logout or frequently changing authorization decisions. That approach uses a protected opaque identifier and shared session storage, with cookie protections and CSRF defenses for a browser client. A mobile client can also use a session, so supporting mobile does not by itself require JWTs."
        }
      },
      {
        "id": "jwt-token-storage-l3-s1-q14",
        "topicId": "jwt-token-storage",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst cookieParser = require('cookie-parser');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\napp.use(cookieParser());\napp.post('/greenhouse/login', (req, res) => {\n  const renewal = jwt.sign({ sub: 'grower-4', aud: 'greenhouse-refresh', iat: 100, exp: 900 }, secret);\n  res.cookie('greenhouseRefresh', renewal, { httpOnly: true, secure: true, sameSite: 'lax', path: '/greenhouse/refresh' });\n  res.json({ signedIn: true });\n});\napp.post('/greenhouse/refresh', (req, res) => {\n  try {\n    jwt.verify(req.cookies.greenhouseRefresh, secret, { audience: 'greenhouse-refresh', clockTimestamp: 200 });\n    res.sendStatus(204);\n  } catch { res.sendStatus(401); }\n});\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  try {\n    const login = await fetch(base + '/greenhouse/login', { method: 'POST' });\n    const browserCookie = login.headers.get('set-cookie').split(';')[0];\n    const body = await login.json();\n    const renewal = await fetch(base + '/greenhouse/refresh', { method: 'POST', headers: { cookie: browserCookie } });\n    await renewal.text();\n    console.log(Object.keys(body).join(','));\n    console.log(renewal.status);\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n})();",
        "partA": {
          "ask": "The greenhouse test manually forwards the cookie from login, modeling its HTTPS browser flow; Node does not enforce cookie flags here. What does it print? Give the body key, then the renewal status on the next line.",
          "accepted": [
            "signedIn\n204"
          ]
        },
        "partB": {
          "ask": "Which tradeoff best supports an HttpOnly refresh cookie for this browser app?",
          "options": [
            "It prevents script-driven requests and supports reload continuity, while still needing key rotation.",
            "It hides access claims and supports shared credentials across sites, while still needing expiry checks.",
            "It limits script extraction and supports reload continuity, while still needing comprehensive CSRF defenses.",
            "It removes cookie transport risks and supports shared credentials across tabs, while still needing logout."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain when memory-only storage or localStorage would better fit this greenhouse app, and the costs of those alternatives.",
          "keyPoints": [
            "An `HttpOnly` cookie restricts script reads but still needs CSRF and XSS defenses.",
            "Memory-only credentials fit deliberate reauthentication after reload.",
            "`localStorage` offers persistence but permits script extraction during XSS.",
            "The test manually forwards a cookie rather than proving browser `Secure` enforcement."
          ],
          "modelAnswer": "The `HttpOnly` refresh cookie supports continuity across reloads while restricting script reads, but authenticated requests still need CSRF defenses. Memory-only credentials are a better fit when signing in again after a reload is acceptable and persistence is unwanted. `localStorage` can fit a persistence requirement where cookie transport is impractical, but it exposes stored credentials to script extraction during XSS. This test manually forwards a cookie and does not demonstrate browser enforcement of `Secure`."
        }
      },
      {
        "id": "jwt-provider-or-build-l3-s1-q15",
        "topicId": "jwt-provider-or-build",
        "set": 1,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst bcrypt = require('bcryptjs');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\napp.use(express.json());\nconst tutor = { email: 'desk@lesson.test', hash: bcrypt.hashSync('demo-pass', 4) };\napp.post('/lesson/login', async (req, res) => {\n  const valid = req.body.email === tutor.email && await bcrypt.compare(req.body.password, tutor.hash);\n  if (!valid) return res.sendStatus(401);\n  res.json({ access: jwt.sign({ sub: 'tutor-2', aud: 'lesson-api', iat: 100, exp: 400 }, secret) });\n});\napp.get('/lesson/schedule', (req, res) => {\n  try {\n    const claim = jwt.verify(req.headers.authorization?.slice(7) || '', secret, { audience: 'lesson-api', clockTimestamp: 200 });\n    res.json({ tutor: claim.sub });\n  } catch { res.sendStatus(401); }\n});\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  try {\n    const login = await fetch(base + '/lesson/login', { method: 'POST', headers: { 'content-type': 'application/json' },\n      body: JSON.stringify({ email: tutor.email, password: 'demo-pass' }) });\n    const credential = (await login.json()).access;\n    const schedule = await fetch(base + '/lesson/schedule', { headers: { authorization: 'Bearer ' + credential } });\n    console.log(login.status, schedule.status, (await schedule.json()).tutor);\n  } finally {\n    server.closeAllConnections();\n    server.close();\n  }\n})();",
        "partA": {
          "ask": "What does the small tutoring service print after its own login and protected request? Give login status, schedule status and tutor name on one line, separated by spaces.",
          "accepted": [
            "200 200 tutor-2"
          ]
        },
        "partB": {
          "ask": "For a small team shipping soon, what is the strongest reason to consider a hosted identity provider?",
          "options": [
            "It moves key account-lifecycle work to a maintained service while leaving API authorization with the team.",
            "It moves record-level authorization to the identity service and removes ownership checks from the API.",
            "It moves browser script security to the identity service and removes credential transport risks from the API.",
            "It moves signing-key trust to the identity service and removes issuer validation requirements from the API."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain when the hosted-provider approach would be better for this team, and when maintaining its own login would be justified.",
          "keyPoints": [
            "A working password route omits recovery, MFA, abuse controls and operational maintenance.",
            "A hosted provider can reduce delivery and identity-maintenance work.",
            "The app retains token validation, integration security and resource authorization duties.",
            "Custom login needs a concrete control requirement and capacity to operate it."
          ],
          "modelAnswer": "This working password route does not cover recovery, MFA, abuse controls or ongoing identity operations. A hosted provider can be better when the team needs those capabilities quickly and accepts its cost, dependency and data-handling terms. The application still needs secure integration, trusted token validation and resource authorization. Maintaining its own login is justified when concrete control or deployment requirements outweigh that work and the team has capacity to operate it."
        }
      },
      {
        "id": "jwt-password-hashing-l3-s2-q01",
        "topicId": "jwt-password-hashing",
        "set": 2,
        "environment": "node",
        "code": "const { createHash } = require('node:crypto');\nconst bcrypt = require('bcryptjs');\nconst library = new Map();\nfunction enroll(card, password) {\n  const passwordDigest = createHash('sha256').update(password).digest('hex');\n  library.set(card, { passwordDigest });\n}\nenroll('reader-a', 'paper-lantern');\nenroll('reader-b', 'paper-lantern');\nconst first = library.get('reader-a').passwordDigest;\nconst second = library.get('reader-b').passwordDigest;\nconsole.log(first === second);\nconst replacement = bcrypt.hashSync('paper-lantern', 4);\nconsole.log(bcrypt.compareSync('paper-lantern', replacement));",
        "partA": {
          "ask": "A library enrolls two readers, then tries a replacement password verifier. What does this print? Give two lines.",
          "accepted": [
            "true\ntrue"
          ]
        },
        "partB": {
          "ask": "Which storage change best limits offline guessing after a password database leak?",
          "options": [
            "Encrypt passwords with a shared key and store that key beside the account records.",
            "Apply a fast digest repeatedly and store the iteration count beside account records.",
            "Use a password hash with a fresh salt and a cost tuned to the service budget.",
            "Encode passwords with a reversible format and restrict access to the account records."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step why the comparison of stored values behaves this way and how a production migration should work.",
          "keyPoints": [
            "`createHash` receives identical password bytes without a salt.",
            "A password hash needs a fresh salt and a tunable work factor.",
            "`bcrypt.compareSync` checks a password using the stored hash parameters.",
            "Replace the legacy digest after a successful login; benchmark a production cost."
          ],
          "modelAnswer": "The two calls to `createHash` receive identical bytes and produce identical digests. A fast digest also makes offline password guessing cheap. A fresh salt and a suitable password hashing cost make that attack more expensive; the cost of 4 here is for the demo. After a successful legacy password check, replace the stored digest with a new password hash, and use `bcrypt.compareSync` or its asynchronous counterpart for later checks."
        }
      },
      {
        "id": "jwt-attacks-l3-s2-q02",
        "topicId": "jwt-attacks",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express();\nfunction inspect(token) {\n  const decoded = jwt.decode(token, { complete: true });\n  if (decoded.header.alg === 'none') return decoded.payload;\n  return jwt.verify(token, secret, { algorithms: ['HS256'], clockTimestamp: 150 });\n}\napp.get('/bakery/account', (req, res) => {\n  const account = inspect(req.headers.authorization.slice(7));\n  res.send(account.sub);\n});\nconst encode = value => Buffer.from(JSON.stringify(value)).toString('base64url');\nconst forged = encode({ alg: 'none', typ: 'JWT' }) + '.' +\n  encode({ sub: 'head-baker', iat: 100, exp: 200 }) + '.';\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const reply = await fetch(base + '/bakery/account', { headers: { authorization: 'Bearer ' + forged } });\n  console.log(await reply.text());\n  server.closeAllConnections();\n  server.close();\n})();",
        "partA": {
          "ask": "A bakery uses a custom token inspector. What account name does the request print? Give one line.",
          "accepted": [
            "head-baker"
          ]
        },
        "partB": {
          "ask": "The bakery replaces its custom inspector. Which accompanying key policy protects a signed deployment against offline key guessing?",
          "options": [
            "Generate a high entropy signing secret and keep it in server controlled secret storage.",
            "Derive the signing secret from the public hostname and store it beside routing settings.",
            "Reuse the sample signing secret and hide the verification endpoint behind a private path.",
            "Build the signing secret from the token subject and store its recipe in the client bundle."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-react-auth-l3-s2-q03",
        "topicId": "jwt-react-auth",
        "set": 2,
        "environment": "react",
        "code": "import { useEffect, useLayoutEffect, useRef, useState } from 'react';\nasync function restoreGym() {\n  await new Promise(resolve => setTimeout(resolve, 40));\n  return { name: 'Coach', access: 'demo-access' };\n}\nexport default function App() {\n  const [member, setMember] = useState(null);\n  const screen = useRef(null);\n  useLayoutEffect(() => {\n    console.log(screen.current.textContent);\n  }, []);\n  useEffect(() => {\n    let active = true;\n    restoreGym().then(result => { if (active) setMember(result); });\n    return () => { active = false; };\n  }, []);\n  return <p ref={screen}>{member ? 'Training plan' : 'Sign in'}</p>;\n}",
        "check": "(async () => { await wait(100); return logs(); })()",
        "partA": {
          "ask": "A gym app records its first committed screen with `console.log`. Mount it, wait 100 ms for session restoration, and give that recorded first text as one line.",
          "accepted": [
            "Sign in"
          ]
        },
        "partB": {
          "ask": "During session restoration, which navigation policy best preserves a protected destination?",
          "options": [
            "Store the destination in the access token so the server can select the browser route.",
            "Keep the destination while session resolution is pending, then decide whether to redirect.",
            "Replace the destination with the sign-in path before the session request has finished.",
            "Resolve the destination from the display name returned with the restored session."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-logout-l3-s2-q04",
        "topicId": "jwt-logout",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst cookieParser = require('cookie-parser');\nconst jwt = require('jsonwebtoken');\nconst app = express();\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst refresh = jwt.sign({ sub: 'climber', jti: 'wall-7', iat: 100, exp: 900 }, secret);\nconst sessions = new Set(['wall-7']);\napp.use(cookieParser());\napp.post('/wall/logout', (req, res) => {\n  res.clearCookie('wallRefresh', { path: '/wall' });\n  res.sendStatus(204);\n});\napp.post('/wall/refresh', (req, res) => {\n  try {\n    const claims = jwt.verify(req.cookies.wallRefresh, secret, { algorithms: ['HS256'], clockTimestamp: 200 });\n    res.sendStatus(sessions.has(claims.jti) ? 200 : 401);\n  } catch { res.sendStatus(401); }\n});\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  await fetch(base + '/wall/logout', { method: 'POST' });\n  const reply = await fetch(base + '/wall/refresh', {\n    method: 'POST', headers: { cookie: 'wallRefresh=' + refresh }\n  });\n  console.log(reply.status);\n  server.closeAllConnections();\n  server.close();\n})();",
        "partA": {
          "ask": "After logout, a second client replays a saved refresh cookie against a climbing service. What status does this print?",
          "accepted": [
            "200"
          ]
        },
        "partB": {
          "ask": "The service adds refresh-session revocation. How should access tokens issued before logout be handled when rapid cutoff is required?",
          "options": [
            "Rotate the application signing key at logout so active sessions can reuse their access tokens.",
            "Remove the refresh cookie path so resource requests can reconstruct the access session.",
            "Extend the access expiration during logout so pending requests can complete authorization.",
            "Check a revoked session identifier during authorization, allowing a bounded cache delay."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-rate-limit-login-l3-s2-q05",
        "topicId": "jwt-rate-limit-login",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst bcrypt = require('bcryptjs');\nconst { rateLimit } = require('express-rate-limit');\nconst app = express();\nconst ticketHash = bcrypt.hashSync('velvet-seat', 4);\napp.use(express.json());\napp.post('/tickets/login', async (req, res) => {\n  const valid = await bcrypt.compare(req.body.password, ticketHash);\n  res.sendStatus(valid ? 204 : 401);\n});\napp.use('/tickets/login', rateLimit({ windowMs: 60000, limit: 2 }));\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (let attempt = 0; attempt < 3; attempt++) {\n    const reply = await fetch(base + '/tickets/login', {\n      method: 'POST', headers: { 'content-type': 'application/json' },\n      body: JSON.stringify({ password: 'wrong-seat' })\n    });\n    console.log(reply.status);\n  }\n  server.closeAllConnections();\n  server.close();\n})();",
        "partA": {
          "ask": "A ticket desk places a limiter after its login handler. What statuses do these three attempts print? Give three lines.",
          "accepted": [
            "401\n401\n401"
          ]
        },
        "partB": {
          "ask": "After repairing middleware placement, which deployment change makes a per-IP limit reliable across several application processes?",
          "options": [
            "Raise the local request budget to account for traffic spread across application processes.",
            "Use a shared counter store and configure proxy trust to match the deployment boundary.",
            "Use a signed browser counter so the application can recover attempts after a restart.",
            "Group attempts by source port so connections through the same proxy receive separate budgets."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-sign-verify-l3-s2-q06",
        "topicId": "jwt-sign-verify",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst badge = jwt.sign({ sub: 'exhibitor', iat: 100, exp: 200 }, secret);\nfunction gate(now, tolerance) {\n  try {\n    const claims = jwt.verify(badge, secret, {\n      algorithms: ['HS256'], clockTimestamp: now, clockTolerance: tolerance\n    });\n    console.log(claims.sub);\n  } catch (error) { console.log(error.name); }\n}\ngate(199, 0);\ngate(200, 0);\ngate(200, 2);\ngate(202, 2);",
        "partA": {
          "ask": "An exhibition gate verifies the same badge four times. What does this print? Give four lines in order.",
          "accepted": [
            "exhibitor\nTokenExpiredError\nexhibitor\nTokenExpiredError"
          ]
        },
        "partB": {
          "ask": "Several gates use independent clocks. What operational practice makes time-based token checks dependable?",
          "options": [
            "Synchronize host clocks and alert on drift relative to the permitted skew budget.",
            "Use browser clock readings as the reference for the admission service clock.",
            "Measure token age from request arrival so host clock settings do not affect admission.",
            "Copy issuance timestamps into server clocks when a valid badge reaches the gate."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step how the four verification calls compare the fixed clock with the expiration boundary.",
          "keyPoints": [
            "`exp` and `clockTimestamp` use seconds.",
            "With zero `clockTolerance`, the token fails at `clockTimestamp >= exp`.",
            "With positive `clockTolerance`, the expiration boundary is `exp + clockTolerance`.",
            "`clockTolerance` does not change the signed `exp` claim."
          ],
          "modelAnswer": "At 199, the clock is below `exp`, so verification returns the subject. At 200 with zero `clockTolerance`, the expiration boundary has been reached and `TokenExpiredError` is thrown. With a tolerance of 2, the boundary becomes 202, so the check at 200 succeeds and the check at 202 fails. The signed `exp` stays 200 throughout."
        }
      },
      {
        "id": "jwt-cookie-flags-l3-s2-q07",
        "topicId": "jwt-cookie-flags",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\napp.get('/studio/cookies', (req, res) => {\n  res.cookie('studioAccess', 'demo', { httpOnly: true, secure: true, sameSite: 'strict', maxAge: 90000 });\n  res.cookie('studioRefresh', 'demo', { httpOnly: true, sameSite: 'lax', path: '/studio/refresh' });\n  res.cookie('studioEmbed', 'demo', { secure: true, sameSite: 'none', maxAge: 1500 });\n  res.end();\n});\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const reply = await fetch(base + '/studio/cookies');\n  for (const cookie of reply.headers.getSetCookie()) {\n    console.log(cookie.replace(/; Expires=[^;]+/i, ''));\n  }\n  server.closeAllConnections();\n  server.close();\n})();",
        "partA": {
          "ask": "An art studio inspects response headers over local HTTP; no browser cookie storage is simulated. What three header lines are printed after removing `Expires`?",
          "accepted": [
            "studioAccess=demo; Max-Age=90; Path=/; HttpOnly; Secure; SameSite=Strict\nstudioRefresh=demo; Path=/studio/refresh; HttpOnly; SameSite=Lax\nstudioEmbed=demo; Max-Age=1; Path=/; Secure; SameSite=None"
          ]
        },
        "partB": {
          "ask": "A cookie-authenticated settings form permits cross-site embedding. Which additional control directly addresses forged state-changing requests?",
          "options": [
            "Require a cached page version and compare it with the version stored in the session.",
            "Require a client language header and compare it with the language saved at enrollment.",
            "Require a valid access subject and compare it with the subject saved in the session.",
            "Require a CSRF proof tied to the session and validate the request origin against trusted origins."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-claims-expiry-l3-s2-q08",
        "topicId": "jwt-claims-expiry",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst dockPass = jwt.sign({ sub: 'skipper', iat: 80, nbf: 100, exp: 120 }, secret);\nconst arrivals = [99, 100, 119, 120];\nfor (const clock of arrivals) {\n  try {\n    const claims = jwt.verify(dockPass, secret, {\n      algorithms: ['HS256'], clockTimestamp: clock\n    });\n    console.log(claims.sub);\n  } catch (error) {\n    console.log(error.name);\n  }\n}",
        "partA": {
          "ask": "A marina checks a dock pass at four fixed clock values. What does this print? Give four lines.",
          "accepted": [
            "NotBeforeError\nskipper\nskipper\nTokenExpiredError"
          ]
        },
        "partB": {
          "ask": "The marina also issues passes for a separate billing API. Which validation prevents a dock pass from being reused at that API?",
          "options": [
            "Require a newer issuance time than the last pass accepted by the billing service.",
            "Require the subject to match the display name stored in the marina directory.",
            "Require the expected audience together with the trusted issuer during verification.",
            "Require the billing handler to decode the payload before selecting its trusted signing key."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-hs-vs-rs-l3-s2-q09",
        "topicId": "jwt-hs-vs-rs",
        "set": 2,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst { generateKeyPairSync } = require('node:crypto');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });\nconst payload = { sub: 'lab-technician', iat: 100, exp: 300 };\nconst symmetric = jwt.sign(payload, secret, { algorithm: 'HS256' });\nconst asymmetric = jwt.sign(payload, privateKey, { algorithm: 'RS256' });\nconst verifiers = [\n  { key: secret, algorithms: ['HS256'] },\n  { key: publicKey, algorithms: ['RS256'] }\n];\nfor (const token of [symmetric, asymmetric]) {\n  for (const verifier of verifiers) {\n    try {\n      jwt.verify(token, verifier.key, { algorithms: verifier.algorithms, clockTimestamp: 200 });\n      console.log('valid');\n    } catch (error) { console.log(error.name); }\n  }\n}",
        "partA": {
          "ask": "A laboratory tries each token against the shared-secret verifier and then the public-key verifier. What does this print? Give four lines.",
          "accepted": [
            "valid\nJsonWebTokenError\nJsonWebTokenError\nvalid"
          ]
        },
        "partB": {
          "ask": "Independent services need to verify laboratory tokens without receiving signing authority. Which key distribution fits that requirement?",
          "options": [
            "Distribute the HMAC signing secret to validators through the service discovery registry.",
            "Distribute the RSA private key to validators through the protected configuration service.",
            "Distribute a digest of the HMAC secret to validators and retain the secret at the issuer.",
            "Distribute the RSA public key to validators and retain the private key at the issuer."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-auth-middleware-l3-s2-q10",
        "topicId": "jwt-auth-middleware",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst cookieParser = require('cookie-parser');\nconst app = express();\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst ferry = jwt.sign({ sub: 'commuter', iat: 100, exp: 300 }, secret);\napp.use(cookieParser());\napp.use((req, res, next) => {\n  const headerToken = req.headers.authorization?.slice(7);\n  for (const candidate of [headerToken, req.cookies.ferryAccess]) {\n    if (!candidate) continue;\n    try {\n      req.user = jwt.verify(candidate, secret, { algorithms: ['HS256'], clockTimestamp: 200 });\n      return next();\n    } catch {}\n  }\n  res.sendStatus(401);\n});\napp.get('/ferry/pass', (req, res) => res.sendStatus(200));\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const headers of [\n    { authorization: 'Bearer broken', cookie: 'ferryAccess=' + ferry },\n    { authorization: 'Bearer broken' }\n  ]) {\n    console.log((await fetch(base + '/ferry/pass', { headers })).status);\n  }\n  server.closeAllConnections();\n  server.close();\n})();",
        "partA": {
          "ask": "A ferry API receives an invalid explicit credential with, then without, a valid ambient cookie. What statuses does this print? Give two lines.",
          "accepted": [
            "200\n401"
          ]
        },
        "partB": {
          "ask": "The ferry API introduces a privileged route after authentication. Which review change properly separates authentication from authorization?",
          "options": [
            "Treat a verified signature as evidence that the principal can use the privileged handler.",
            "Check the authenticated principal against the required permission before the handler runs.",
            "Copy a requested permission from a query parameter into the authenticated principal.",
            "Use the presence of a refresh cookie as evidence of privilege for the authenticated session."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-login-route-l3-s2-q11",
        "topicId": "jwt-login-route",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst bcrypt = require('bcryptjs');\nconst jwt = require('jsonwebtoken');\nconst app = express();\napp.use(express.json());\nconst tenant = { id: 'plot-8', email: 'grower@example.test', passwordHash: bcrypt.hashSync('green-roof', 4), resetToken: 'demo-reset' };\nconst secret = 'demo-secret-at-least-32-characters-long!';\napp.post('/allotment/login', async (req, res) => {\n  if (req.body.email !== tenant.email || !await bcrypt.compare(req.body.password, tenant.passwordHash)) {\n    return res.sendStatus(401);\n  }\n  const accessToken = jwt.sign({ sub: tenant.id, iat: 100, exp: 200 }, secret);\n  res.json({ accessToken, tenant });\n});\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const reply = await fetch(base + '/allotment/login', {\n    method: 'POST', headers: { 'content-type': 'application/json' },\n    body: JSON.stringify({ email: 'grower@example.test', password: 'green-roof' })\n  });\n  const body = await reply.json();\n  console.log(Object.keys(body.tenant).sort().join(','));\n  server.closeAllConnections();\n  server.close();\n})();",
        "partA": {
          "ask": "An allotment login returns a token and its account record. What sorted record keys does this print? Give one comma-separated line without spaces.",
          "accepted": [
            "email,id,passwordHash,resetToken"
          ]
        },
        "partB": {
          "ask": "The response is replaced with an explicit safe projection. Which related logging practice limits credential exposure?",
          "options": [
            "Log request bodies in restricted logs and shorten their retention when authentication fails.",
            "Log signed tokens as correlation identifiers and restrict lookup access to support staff.",
            "Log a request identifier and outcome while redacting passwords and bearer credentials.",
            "Log password hashes for comparison diagnostics and mask the account display name."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-oauth-oidc-l3-s2-q12",
        "topicId": "jwt-oauth-oidc",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst cookieParser = require('cookie-parser');\nconst app = express();\napp.use(cookieParser());\n// A local stand-in for a completed authorization-code exchange.\nasync function exchangeCode(code) {\n  if (code !== 'demo-code') throw new Error('invalid code');\n  return { sub: 'archive-reader' };\n}\napp.get('/archive/callback', async (req, res) => {\n  const identity = await exchangeCode(req.query.code);\n  res.json({ account: identity.sub });\n});\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const reply = await fetch(base + '/archive/callback?code=demo-code&state=forged-state', {\n    headers: { cookie: 'archiveState=expected-state' }\n  });\n  console.log(reply.status);\n  server.closeAllConnections();\n  server.close();\n})();",
        "partA": {
          "ask": "An archive has a local authorization-code exchange stub. A callback supplies a forged state and a different saved state cookie. What status does this print?",
          "accepted": [
            "200"
          ]
        },
        "partB": {
          "ask": "After adding state validation, the archive adopts OIDC for identity. What additional check establishes that an ID token was issued for this client?",
          "options": [
            "Validate the ID token signature, trusted issuer, intended audience, expiry and expected nonce.",
            "Validate the access token text against the returned display name and cached profile picture.",
            "Validate the callback hostname against the subject string embedded in the ID token payload.",
            "Validate the authorization code format against the subject and the granted profile scope."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-access-refresh-l3-s2-q13",
        "topicId": "jwt-access-refresh",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst { createHash } = require('node:crypto');\nconst app = express();\napp.use(express.json());\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst digest = token => createHash('sha256').update(token).digest('hex');\nconst storedRefresh = new Set([digest('demo-cinema-refresh')]);\nconst expired = jwt.sign({ sub: 'filmgoer', iat: 100, exp: 160 }, secret);\napp.get('/cinema/seats', (req, res) => {\n  try {\n    jwt.verify(req.headers.authorization.slice(7), secret, { algorithms: ['HS256'], clockTimestamp: 200 });\n    res.sendStatus(200);\n  } catch { res.sendStatus(401); }\n});\napp.post('/cinema/refresh', (req, res) => {\n  if (!storedRefresh.has(digest(req.body.refresh))) return res.sendStatus(401);\n  res.json({ access: jwt.sign({ sub: 'filmgoer', iat: 200, exp: 260 }, secret) });\n});\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  const seats = token => fetch(base + '/cinema/seats', { headers: { authorization: 'Bearer ' + token } });\n  console.log((await seats(expired)).status);\n  const renewal = await fetch(base + '/cinema/refresh', {\n    method: 'POST', headers: { 'content-type': 'application/json' },\n    body: JSON.stringify({ refresh: 'demo-cinema-refresh' })\n  });\n  console.log((await seats((await renewal.json()).access)).status);\n  server.closeAllConnections();\n  server.close();\n})();",
        "partA": {
          "ask": "A public cinema app wants brief access credentials and server-controlled session renewal. What statuses does this working renewal flow print? Give two lines.",
          "accepted": [
            "401\n200"
          ]
        },
        "partB": {
          "ask": "Which design best fits a public app whose sessions must be renewable and individually revocable?",
          "options": [
            "Use short-lived access tokens with server-tracked refresh sessions and protected renewal.",
            "Use a long-lived access token and keep a browser flag to record whether renewal was allowed.",
            "Use an access token without expiration and repeat password validation when a page reloads.",
            "Use a long-lived access token and rotate the application signing key for a single session logout."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain when one long-lived token would be a better fit than the access-and-refresh approach, and describe the tradeoff step by step.",
          "keyPoints": [
            "Short access lifetimes bound the reuse window of a stolen access credential.",
            "Stored refresh sessions support renewal and individual revocation.",
            "A long-lived token can simplify constrained, controlled clients with protected storage.",
            "Longer bearer lifetimes require an accepted exposure window or a separate revocation check."
          ],
          "modelAnswer": "The cinema can renew short access credentials while retaining control of the stored refresh session. Revoking that session stops future renewals, while an issued access credential lasts until its expiration unless checked separately. A single long-lived token can fit a controlled client with protected storage and limited ability to implement a renewal flow. That choice simplifies the client but requires accepting a longer theft window or adding a revocation check."
        }
      },
      {
        "id": "jwt-rotation-revocation-l3-s2-q14",
        "topicId": "jwt-rotation-revocation",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst { createHash } = require('node:crypto');\nconst app = express();\napp.use(express.json());\nconst digest = token => createHash('sha256').update(token).digest('hex');\nconst replacements = ['demo-rotated-one', 'demo-rotated-two'];\nlet currentHash = digest('demo-initial-pass');\napp.post('/parcel/refresh', (req, res) => {\n  if (digest(req.body.refresh) !== currentHash) return res.sendStatus(401);\n  // This synchronous compare-and-replace models one atomic storage operation.\n  const next = replacements.shift();\n  currentHash = digest(next);\n  res.json({ refresh: next });\n});\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  async function renew(refresh) {\n    return fetch(base + '/parcel/refresh', {\n      method: 'POST', headers: { 'content-type': 'application/json' },\n      body: JSON.stringify({ refresh })\n    });\n  }\n  const first = await renew('demo-initial-pass');\n  const rotated = (await first.json()).refresh;\n  console.log(first.status);\n  console.log((await renew('demo-initial-pass')).status);\n  console.log((await renew(rotated)).status);\n  server.closeAllConnections();\n  server.close();\n})();",
        "partA": {
          "ask": "A parcel service rotates an opaque refresh credential and stores its hash. Demo replacement strings stand in for secure random credentials. What statuses do initial use, old-token replay and replacement use print? Give three lines.",
          "accepted": [
            "200\n401\n200"
          ]
        },
        "partB": {
          "ask": "Multiple instances will share the refresh store. Which implementation preserves single-use rotation under concurrent requests?",
          "options": [
            "Read the hash into a local cache, issue the replacement, then update storage on a timer.",
            "Write a replacement hash before checking the submitted credential against the stored hash.",
            "Accept the previous hash until the next scheduled cleanup to reduce concurrent write conflicts.",
            "Compare and replace the stored hash in one transaction before returning its new replacement."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain when a fixed refresh token would be preferable and what protections that choice needs. Describe the steps and the tradeoff.",
          "keyPoints": [
            "Rotation invalidates a refresh credential after successful use.",
            "The demo rejects an old credential but does not revoke its session family.",
            "A fixed refresh token may suit a protected client with difficult replacement persistence.",
            "A fixed refresh token needs expiry, revocation and strong storage because replay remains possible."
          ],
          "modelAnswer": "Rotation replaces the stored hash before returning a new credential, so the previous credential cannot renew again. This demo rejects replay but does not implement family-wide revocation after reuse detection. A fixed refresh token can be preferable for a protected client that cannot reliably persist replacements across crashes. It still needs expiration, server-side revocation and secure storage because a copied credential can be replayed until it is invalidated."
        }
      },
      {
        "id": "jwt-roles-ownership-l3-s2-q15",
        "topicId": "jwt-roles-ownership",
        "set": 2,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst app = express();\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst makeBadge = role => jwt.sign({ sub: 'observatory-staff', role, iat: 100, exp: 250 }, secret);\nconst guest = makeBadge('viewer');\nconst administrator = makeBadge('admin');\napp.get('/observatory/admin', (req, res) => {\n  let principal;\n  try {\n    const token = req.headers.authorization?.slice(7);\n    principal = jwt.verify(token, secret, { algorithms: ['HS256'], clockTimestamp: 200 });\n  } catch { return res.sendStatus(401); }\n  if (principal.role !== 'admin') return res.sendStatus(403);\n  res.sendStatus(200);\n});\n(async () => {\n  const server = app.listen(0);\n  const base = 'http://127.0.0.1:' + server.address().port;\n  for (const token of [null, guest, administrator]) {\n    const headers = token ? { authorization: 'Bearer ' + token } : {};\n    console.log((await fetch(base + '/observatory/admin', { headers })).status);\n  }\n  server.closeAllConnections();\n  server.close();\n})();",
        "partA": {
          "ask": "An observatory accepts role changes taking effect within its short access-token lifetime. What statuses do these three admin requests print? Give three lines.",
          "accepted": [
            "401\n403\n200"
          ]
        },
        "partB": {
          "ask": "An additional route serves private observing notes. Which check enforces resource ownership for an authenticated viewer?",
          "options": [
            "Compare the note identifier with the viewer role string before selecting the saved note.",
            "Load the note and compare its owner identifier with the verified subject before returning it.",
            "Accept an owner identifier from the query string and compare it with the note owner field.",
            "Check that the token contains an issuance timestamp before returning the requested note."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step when reading the current role from a database would be better than trusting the role claim until expiration.",
          "keyPoints": [
            "A verified role claim reflects privileges at issuance rather than current database state.",
            "Database authorization can apply demotions before the access token expires.",
            "Database reads add latency, availability dependencies and possible cache staleness.",
            "Unauthenticated requests receive 401; authenticated principals lacking permission receive 403."
          ],
          "modelAnswer": "The handler first verifies identity and then checks the signed role, returning 401 for missing credentials and 403 for insufficient permission. That role remains a snapshot until the token expires. Read the current role from the database when a demotion or account restriction must affect the next request. This adds latency and a database availability dependency, and a cache needs an explicit staleness limit."
        }
      },
      {
        "id": "jwt-sessions-vs-tokens-l3-s3-q01",
        "topicId": "jwt-sessions-vs-tokens",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst cookieParser = require('cookie-parser');\nconst app = express();\napp.use(cookieParser());\nlet librarySessions = new Map([['demo-loan-session', { reader: 'reader-7' }]]);\napp.get('/loans', (req, res) => {\n  res.sendStatus(librarySessions.has(req.cookies.librarySid) ? 200 : 401);\n});\n(async () => {\n  const server = app.listen(0);\n  const url = 'http://127.0.0.1:' + server.address().port + '/loans';\n  const headers = { Cookie: 'librarySid=demo-loan-session' };\n  console.log((await fetch(url, { headers })).status);\n  librarySessions = new Map(); // A replacement process starts with an empty store.\n  console.log((await fetch(url, { headers })).status);\n  server.closeAllConnections();\n  server.close();\n})();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "200\n401"
          ]
        },
        "partB": {
          "ask": "The library will run several API processes. Which change supports session continuity across them?",
          "options": [
            "Keep session records in a shared store with an expiry policy.",
            "Add a longer session identifier to the browser cookie for routing.",
            "Place the reader profile inside a signed cookie to encrypt its contents.",
            "Use a separate process-local store for the authenticated reader profiles."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step why the second request changes, then describe a production fix.",
          "keyPoints": [
            "The cookie still carries the same `librarySid`.",
            "Replacing `librarySessions` discards the record.",
            "The route checks a server-side record, not a JWT signature.",
            "Use a shared store and manage session expiry."
          ],
          "modelAnswer": "The browser sends the same `librarySid` on the second request. Replacing `librarySessions` removes the matching server record, so the route rejects it. Possessing a session identifier does not recreate its record. A shared store with expiry lets replacement processes look up active sessions."
        }
      },
      {
        "id": "jwt-csrf-xss-l3-s3-q02",
        "topicId": "jwt-csrf-xss",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst app = express();\nconst bakeryNote = '<img src=x onerror=\"alert(1)\">';\napp.get('/receipt', (req, res) => {\n  const html = '<p>Note: ' + bakeryNote + '</p>';\n  res.type('html').send(html);\n});\n(async () => {\n  const server = app.listen(0);\n  const response = await fetch('http://127.0.0.1:' + server.address().port + '/receipt');\n  console.log(await response.text());\n  server.closeAllConnections();\n  server.close();\n})();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "<p>Note: <img src=x onerror=\"alert(1)\"></p>"
          ]
        },
        "partB": {
          "ask": "The bakery also uses an authentication cookie. What protection does its `HttpOnly` attribute provide?",
          "options": [
            "It makes the cookie a proof that a submitted form came from the bakery.",
            "It prevents injected script from sending requests carrying the cookie.",
            "It blocks direct cookie reads by script but permits cookie-bearing requests.",
            "It limits cookie delivery to encrypted connections between browser and server."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-rotation-revocation-l3-s3-q03",
        "topicId": "jwt-rotation-revocation",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst app = express();\napp.use(express.json());\nconst secret = 'demo-ticket-refresh-secret-at-least-32-characters!';\nlet sequence = 0;\nconst issue = () => jwt.sign({ sub: 'guest-4', jti: String(sequence++), iat: 1000, exp: 2000 }, secret);\nconst ticketGrants = new Set();\nconst original = issue();\nticketGrants.add(original);\napp.post('/refresh', (req, res) => {\n  try {\n    jwt.verify(req.body.grant, secret, { algorithms: ['HS256'], clockTimestamp: 1500 });\n    if (!ticketGrants.has(req.body.grant)) return res.sendStatus(401);\n    const next = issue();\n    ticketGrants.add(next);\n    res.json({ grant: next });\n  } catch { res.sendStatus(401); }\n});\n(async () => {\n  const server = app.listen(0);\n  const url = 'http://127.0.0.1:' + server.address().port + '/refresh';\n  const refresh = grant => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ grant }) });\n  const first = await refresh(original);\n  const replacement = (await first.json()).grant;\n  console.log((await refresh(original)).status);\n  console.log((await refresh(replacement)).status);\n  server.closeAllConnections();\n  server.close();\n})();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "200\n200"
          ]
        },
        "partB": {
          "ask": "What additional purpose does tracking a refresh-token family serve after rotation is made atomic?",
          "options": [
            "It allows an API to recover the password from the family identifier.",
            "It connects replay evidence to related grants for a revocation decision.",
            "It lets a browser infer the signing secret from related grant identifiers.",
            "It moves access-token authorization checks into the refresh-token payload."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-refresh-on-401-l3-s3-q04",
        "topicId": "jwt-refresh-on-401",
        "set": 3,
        "environment": "react",
        "code": "import { useState } from 'react';\nlet refreshCalls = 0;\nasync function cinemaApi(route) {\n  await new Promise(resolve => setTimeout(resolve, 10));\n  if (route === '/refresh' && ++refreshCalls === 5) throw new Error('Demo cap');\n  return { status: 401 };\n}\nasync function request(route) {\n  const reply = await cinemaApi(route);\n  if (reply.status === 401 && refreshCalls < 5) {\n    await request('/refresh');\n    return request(route);\n  }\n  return reply;\n}\nexport default function App() {\n  const [busy, setBusy] = useState(false);\n  async function load() {\n    setBusy(true);\n    try { await request('/seats'); } catch {}\n    console.log(refreshCalls);\n    setBusy(false);\n  }\n  return <button disabled={busy} onClick={load}>Load seats</button>;\n}",
        "check": "(async () => { await click(\"Load seats\"); await wait(350); return logs(); })()",
        "partA": {
          "ask": "Click `Load seats`, then wait 350 ms. What number does the completed handler print? Give the number from the console.",
          "accepted": [
            "5"
          ]
        },
        "partB": {
          "ask": "Several protected requests can expire together. Which policy reduces refresh races across those requests?",
          "options": [
            "Give concurrent requests separate refresh credentials stored in component state.",
            "Start a background refresh attempt for concurrent requests before reading status.",
            "Queue failed requests for manual sign-in instead of attempting session recovery.",
            "Share one in-flight refresh promise and retry eligible requests after it resolves."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-testing-auth-l3-s3-q05",
        "topicId": "jwt-testing-auth",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst request = require('supertest');\nconst gymMember = { role: 'member' };\nconst app = express();\napp.post('/promote', (req, res) => {\n  gymMember.role = 'coach';\n  res.sendStatus(204);\n});\napp.get('/coach', (req, res) => {\n  res.sendStatus(gymMember.role === 'coach' ? 200 : 403);\n});\ndescribe('gym access checks', () => {\n  it('promotes a member', async () => {\n    await request(app).post('/promote').expect(204);\n  });\n  it('denies a fresh member coach access', async () => {\n    await request(app).get('/coach').expect(403);\n  });\n});",
        "partA": {
          "ask": "Run the file with Jest in its declared order. Give the `Tests:` summary line, without timing or suite lines.",
          "accepted": [
            "Tests: 1 failed, 1 passed, 2 total"
          ]
        },
        "partB": {
          "ask": "Which integration test would demonstrate that role authorization is enforced by the API?",
          "options": [
            "Send a member credential directly to the coach route and assert a denial.",
            "Render a member navigation bar and assert the coach link is absent.",
            "Decode a member token in the test and assert its role claim is present.",
            "Submit a coach login form and assert its password input is concealed."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-password-hashing-l3-s3-q06",
        "topicId": "jwt-password-hashing",
        "set": 3,
        "environment": "node",
        "code": "const bcrypt = require('bcryptjs');\n(async () => {\n  const lockerPassword = 'river-locker';\n  const firstHash = await bcrypt.hash(lockerPassword, 4);\n  const secondHash = await bcrypt.hash(lockerPassword, 4);\n  console.log(await bcrypt.compare(lockerPassword, firstHash));\n  console.log(await bcrypt.compare('river-lockers', firstHash));\n  console.log(await bcrypt.compare(lockerPassword, secondHash));\n  const prefix = 'a'.repeat(72);\n  const longHash = await bcrypt.hash(prefix + 'X', 4);\n  console.log(await bcrypt.compare(prefix + 'Y', longHash));\n  console.log(await bcrypt.compare('b' + prefix.slice(1) + 'X', longHash));\n})();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "true\nfalse\ntrue\ntrue\nfalse"
          ]
        },
        "partB": {
          "ask": "What is the purpose of using an independent salt for a stored password hash?",
          "options": [
            "It supplies a hidden encryption key needed to recover the original password.",
            "It determines password expiry from the number of successful sign-in attempts.",
            "It prevents matching passwords from sharing the same precomputed hash work.",
            "It defines the permitted character set before the password reaches verification."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain the comparisons step by step, including the long inputs, and suggest an input policy.",
          "keyPoints": [
            "`bcrypt.compare` uses the salt embedded in its hash.",
            "The two short-password hashes both validate `lockerPassword`.",
            "bcrypt processes at most 72 password bytes.",
            "Reject overlong UTF-8 inputs explicitly before hashing."
          ],
          "modelAnswer": "The first and third comparisons succeed because their hashes were made from `lockerPassword`, and the changed short password fails. `bcrypt.compare` reads the salt and cost from the stored hash. The two long inputs share their first 72 bytes, so changing their suffix does not change verification. Changing the first byte does cause a mismatch. A production policy should reject inputs longer than 72 UTF-8 bytes before hashing rather than silently losing their suffix."
        }
      },
      {
        "id": "jwt-logout-l3-s3-q07",
        "topicId": "jwt-logout",
        "set": 3,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst secret = 'demo-gallery-secret-at-least-32-characters-long!';\nconst curator = { version: 3 };\nfunction issuePass() {\n  return jwt.sign({ sub: 'curator-2', ver: curator.version, iat: 1000, exp: 2000 }, secret);\n}\nfunction allowed(pass) {\n  const claims = jwt.verify(pass, secret, { algorithms: ['HS256'], clockTimestamp: 1500 });\n  return claims.ver === curator.version;\n}\nconst earlier = issuePass();\nconsole.log(allowed(earlier));\ncurator.version++;\nconst current = issuePass();\nconsole.log(allowed(earlier));\nconsole.log(allowed(current));",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "true\nfalse\ntrue"
          ]
        },
        "partB": {
          "ask": "What tradeoff comes with server-side token revocation checks compared with signature and expiry checks alone?",
          "options": [
            "They exchange server lookups for a larger client-side token payload.",
            "They add shared-state lookups to support revocation before token expiry.",
            "They replace signing-key management with a browser-managed token registry.",
            "They let expired credentials be trusted while a revocation store is unavailable."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-rate-limit-login-l3-s3-q08",
        "topicId": "jwt-rate-limit-login",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst { rateLimit } = require('express-rate-limit');\nconst app = express();\napp.use(express.json());\nconst limit = rateLimit({\n  windowMs: 60000, limit: 2, skipSuccessfulRequests: true,\n  keyGenerator: req => String(req.body.account).trim().toLowerCase(),\n  standardHeaders: false, legacyHeaders: false\n});\napp.post('/login', limit, (req, res) => {\n  res.sendStatus(req.body.password === 'demo-harbor-pass' ? 200 : 401);\n});\n(async () => {\n  const server = app.listen(0);\n  const url = 'http://127.0.0.1:' + server.address().port + '/login';\n  for (const password of ['bad', 'demo-harbor-pass', 'bad', 'demo-harbor-pass']) {\n    const response = await fetch(url, { method: 'POST',\n      headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify({ account: 'Captain-8', password }) });\n    await response.text();\n    console.log(response.status);\n  }\n  server.closeAllConnections();\n  server.close();\n})();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "401\n200\n401\n429"
          ]
        },
        "partB": {
          "ask": "Why combine an account-based login limit with additional network-based controls?",
          "options": [
            "To spread password verification over addresses and reduce account-store writes.",
            "To convert password failures into IP reputation without retaining attempt counts.",
            "To use a browser address as evidence that two account names share an owner.",
            "To address password spraying across accounts as well as attacks on one account."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-react-auth-l3-s3-q09",
        "topicId": "jwt-react-auth",
        "set": 3,
        "environment": "react",
        "code": "import { createContext, useContext, useState } from 'react';\nconst Auth = createContext(null);\nasync function studioLogin() {\n  await new Promise(resolve => setTimeout(resolve, 20));\n  return { name: 'ceramist' };\n}\nfunction StudioGate() {\n  const { artist } = useContext(Auth);\n  return <p>{artist ? 'Studio: ' + artist.name : 'Sign in required'}</p>;\n}\nexport default function App() {\n  const [artist, setArtist] = useState(null);\n  const [busy, setBusy] = useState(false);\n  async function login() {\n    setBusy(true);\n    setArtist(await studioLogin());\n    setBusy(false);\n  }\n  return <Auth.Provider value={{ artist }}>\n    <StudioGate />\n    <button disabled={busy} onClick={login}>Sign in</button>\n    <button onClick={() => setArtist(null)}>Sign out</button>\n  </Auth.Provider>;\n}",
        "check": "(async () => { await click(\"Sign in\"); await wait(100); const signedIn = text(\"p\"); await click(\"Sign out\"); await wait(60); return signedIn + \"\\n\" + text(\"p\"); })()",
        "partA": {
          "ask": "Click `Sign in` and wait 100 ms, then click `Sign out` and wait 60 ms. Give the paragraph text after sign-in and after sign-out, one line each.",
          "accepted": [
            "Studio: ceramist\nSign in required"
          ]
        },
        "partB": {
          "ask": "What security role should a protected React route play in this studio application?",
          "options": [
            "It controls navigation while the API independently authorizes protected requests.",
            "It verifies server ownership by checking whether a context provider exists.",
            "It replaces API authorization by withholding protected component definitions.",
            "It makes token claims trusted after the browser has rendered a protected screen."
          ],
          "correct": 0
        }
      },
      {
        "id": "jwt-attacks-l3-s3-q10",
        "topicId": "jwt-attacks",
        "set": 3,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst kioskSecret = 'demo-pin';\nconst leaked = jwt.sign({ sub: 'visitor-6', iat: 1000, exp: 2000 }, kioskSecret);\nconst guesses = ['demo-key', 'demo-pass', 'demo-pin', 'demo-code'];\nlet found = 'missing';\nfor (const guess of guesses) {\n  try {\n    jwt.verify(leaked, guess, { algorithms: ['HS256'], clockTimestamp: 1500 });\n    found = guess;\n    break;\n  } catch {}\n}\nconsole.log(found);",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "demo-pin"
          ]
        },
        "partB": {
          "ask": "Separately from secret strength, why configure a permitted JWT algorithm at verification time?",
          "options": [
            "It encrypts claims using the selected algorithm before the verifier reads them.",
            "It binds verification to a server policy rather than a token-selected policy.",
            "It marks the selected algorithm as trusted when a browser decodes the token.",
            "It derives a fresh signing secret from the algorithm identifier in the header."
          ],
          "correct": 1
        }
      },
      {
        "id": "jwt-oauth-oidc-l3-s3-q11",
        "topicId": "jwt-oauth-oidc",
        "set": 3,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\nconst { generateKeyPairSync } = require('node:crypto');\nconst { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });\nconst intendedClient = 'photo-client';\nconst idToken = jwt.sign({\n  sub: 'photographer-3', iss: 'https://identity.example',\n  aud: 'calendar-client', iat: 1000, exp: 2000\n}, privateKey, { algorithm: 'RS256' });\nfunction acceptIdentity(token) {\n  const claims = jwt.verify(token, publicKey, {\n    algorithms: ['RS256'], issuer: 'https://identity.example', clockTimestamp: 1500\n  });\n  return Boolean(claims.sub);\n}\nconsole.log(acceptIdentity(idToken));",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "true"
          ]
        },
        "partB": {
          "ask": "Which statement describes the distinct purposes of an ID token and an access token?",
          "options": [
            "An ID token grants resource scopes; an access token carries a browser session key.",
            "An ID token encrypts credentials; an access token confirms the issuer discovery URL.",
            "An ID token records consent; an access token replaces the authorization-code exchange.",
            "An ID token conveys authentication; an access token authorizes resource access."
          ],
          "correct": 3
        }
      },
      {
        "id": "jwt-sign-verify-l3-s3-q12",
        "topicId": "jwt-sign-verify",
        "set": 3,
        "environment": "node",
        "code": "const jwt = require('jsonwebtoken');\n// Reproduce an invoice deployment whose signing variable was not configured.\ndelete process.env.INVOICE_JWT_SECRET;\nfunction loadSecret() {\n  return process.env.INVOICE_JWT_SECRET || 'demo-fallback-secret-at-least-32-characters!';\n}\nconst secret = loadSecret();\nconst receiptPass = jwt.sign({ sub: 'payer-5', iat: 1000, exp: 2000 }, secret);\nconst claims = jwt.verify(receiptPass, secret, {\n  algorithms: ['HS256'], clockTimestamp: 1500\n});\nif (claims.sub === 'payer-5') console.log(secret);",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "demo-fallback-secret-at-least-32-characters!"
          ]
        },
        "partB": {
          "ask": "The invoice API also decodes tokens for diagnostics. Which operation establishes their authenticity?",
          "options": [
            "Parsing the payload and checking that its subject follows the expected format.",
            "Decoding the header and checking that the token declares a supported algorithm.",
            "Verifying the signature with a trusted key under the expected claim constraints.",
            "Re-encoding the claims and checking that the payload uses a valid base64url form."
          ],
          "correct": 2
        }
      },
      {
        "id": "jwt-hs-vs-rs-l3-s3-q13",
        "topicId": "jwt-hs-vs-rs",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst jwt = require('jsonwebtoken');\nconst app = express();\nconst secret = 'demo-workshop-secret-at-least-32-characters-long!';\nconst badge = jwt.sign({ sub: 'mechanic-9', aud: 'workshop-api', iat: 1000, exp: 2000 }, secret, { algorithm: 'HS256' });\napp.get('/bench', (req, res) => {\n  try {\n    const token = (req.headers.authorization || '').slice(7);\n    const claims = jwt.verify(token, secret, {\n      algorithms: ['HS256'], audience: 'workshop-api', clockTimestamp: 1500\n    });\n    res.send(claims.sub);\n  } catch { res.sendStatus(401); }\n});\n(async () => {\n  const server = app.listen(0);\n  const response = await fetch('http://127.0.0.1:' + server.address().port + '/bench', {\n    headers: { Authorization: 'Bearer ' + badge }\n  });\n  console.log(response.status);\n  console.log(await response.text());\n  server.closeAllConnections();\n  server.close();\n})();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "200\nmechanic-9"
          ]
        },
        "partB": {
          "ask": "One trusted workshop process issues and verifies credentials. Which rationale supports choosing `HS256` here?",
          "options": [
            "One trust boundary can manage a shared key without public-key distribution.",
            "A symmetric signature hides the payload from clients who can decode their tokens.",
            "A shared key lets separate verifiers check tokens without gaining signing authority.",
            "A symmetric signature removes the need to coordinate expiry during credential reuse."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "When would `RS256` be a better choice? Explain the signing and verification responsibilities step by step.",
          "keyPoints": [
            "`HS256` signers and verifiers hold the same secret.",
            "`RS256` keeps a private signing key with the issuer.",
            "Separate verifiers can receive a public key without signing authority.",
            "Public keys still require trusted distribution and rotation."
          ],
          "modelAnswer": "Here `HS256` fits because one trusted process holds the secret for signing and verification. `RS256` is useful when independent services need to verify credentials without being able to mint them. The issuer keeps the private key and distributes the public verification key. Verifiers must still obtain that key through a trusted path and handle rotation."
        }
      },
      {
        "id": "jwt-csrf-xss-l3-s3-q14",
        "topicId": "jwt-csrf-xss",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst cookieParser = require('cookie-parser');\nconst jwt = require('jsonwebtoken');\nconst app = express();\napp.use(cookieParser());\nconst secret = 'demo-garden-secret-at-least-32-characters-long!';\nconst pass = jwt.sign({ sub: 'gardener-1', iat: 1000, exp: 2000 }, secret);\napp.post('/watering', (req, res) => {\n  if (req.get('Origin') !== 'https://garden.example') return res.sendStatus(403);\n  try {\n    jwt.verify(req.cookies.gardenAuth, secret, { algorithms: ['HS256'], clockTimestamp: 1500 });\n    res.sendStatus(204);\n  } catch { res.sendStatus(401); }\n});\n(async () => {\n  const server = app.listen(0);\n  const url = 'http://127.0.0.1:' + server.address().port + '/watering';\n  for (const origin of ['https://garden.example.attacker.test', 'https://garden.example']) {\n    console.log((await fetch(url, { method: 'POST',\n      headers: { Origin: origin, Cookie: 'gardenAuth=' + pass } })).status);\n  }\n  server.closeAllConnections();\n  server.close();\n})();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "403\n204"
          ]
        },
        "partB": {
          "ask": "Beyond the shown `Origin` policy, which cookie configuration is a useful additional defense for this browser API?",
          "options": [
            "Use `Domain` for unrelated sites so the browser can recognize malicious senders.",
            "Use `HttpOnly`, `Secure`, and an appropriate `SameSite` policy on the auth cookie.",
            "Use `Path` to restrict which scripts can read and execute the authentication value.",
            "Use `Max-Age` as a signature lifetime that the JWT verifier derives from requests."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "When would an explicit bearer header without an auth cookie be better? Explain the browser behavior and remaining risks.",
          "keyPoints": [
            "Browsers attach eligible cookies without application code adding a header.",
            "An explicit bearer header suits native clients and APIs with diverse clients.",
            "A hostile page cannot obtain that bearer credential through cookie attachment.",
            "Script-readable bearer storage needs XSS protection; CORS and token validation still matter."
          ],
          "modelAnswer": "Cookies suit browser sessions because the browser manages their delivery, while the API must defend state-changing requests against cross-site abuse. Explicit bearer headers can be a better fit for native clients or an API shared by several client types. A hostile page does not gain a bearer credential just by causing the browser to send cookies. Browser code that can read a bearer token remains exposed to token theft through XSS, and the API still needs correct token validation and CORS configuration."
        }
      },
      {
        "id": "jwt-rate-limit-login-l3-s3-q15",
        "topicId": "jwt-rate-limit-login",
        "set": 3,
        "environment": "node",
        "code": "const express = require('express');\nconst { rateLimit } = require('express-rate-limit');\nconst app = express();\napp.use(express.json());\nconst shield = rateLimit({\n  windowMs: 60000, limit: 2,\n  standardHeaders: false, legacyHeaders: false\n});\napp.post('/login', shield, (req, res) => {\n  res.sendStatus(req.body.password === 'demo-theatre-pass' ? 200 : 401);\n});\n(async () => {\n  const server = app.listen(0);\n  const url = 'http://127.0.0.1:' + server.address().port + '/login';\n  for (const patron of ['patron-a', 'patron-b', 'patron-c']) {\n    console.log((await fetch(url, { method: 'POST',\n      headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify({ patron, password: 'wrong' }) })).status);\n  }\n  server.closeAllConnections();\n  server.close();\n})();",
        "partA": {
          "ask": "What does this print? Give the exact output, with one printed line per line.",
          "accepted": [
            "401\n401\n429"
          ]
        },
        "partB": {
          "ask": "The theatre runs behind a reverse proxy. What deployment decision makes a per-IP policy meaningful?",
          "options": [
            "Use the account name as the proxy address before applying the network limit.",
            "Accept a client address header as authoritative when it contains a public address.",
            "Store the browser address in a JWT claim and use that claim before verification.",
            "Trust the known proxy path and prevent clients from supplying the effective address."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "When would account-based protection be better? Explain its benefits and costs compared with the shown per-IP limit.",
          "keyPoints": [
            "A per-IP limit groups attempts from one effective network address.",
            "Distributed attempts against one account can evade a per-IP budget.",
            "Account-based protection follows the target across network addresses.",
            "Hard account lockouts can enable denial of service; use measured delays and recovery."
          ],
          "modelAnswer": "The shown per-IP limit reduces attempts from one address but also groups patrons behind the same network. Account-based protection is useful when an attacker targets one patron from many addresses. It follows the target account instead of the source network. Hard lockouts can let an attacker deny access to a victim, so progressive delays, recovery, and combined limits are often a better policy."
        }
      }
    ],
};
