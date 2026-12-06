// The JWT authentication topic notes (28 topics, in roadmap order): 19 deep notes and 9 light notes; 30 syntax forms.
// Written with Codex, then checked: every Node example was run twice and printed exactly the text of its note, the React examples were rendered in jsdom and showed exactly the screens of their notes, every syntax form was parsed, every link was opened and every fact was read against the JWT standard, the OWASP cheat sheets and the package documentation. A correction is made here, in the data, with no change to the code.

import type { TopicNotes } from "../../content/types";

export const JWT_AUTH_NOTES: TopicNotes[] = [
    {
      "topicId": "jwt-sessions-vs-tokens",
      "summary": "A login needs proof on later requests. Sessions keep login data on the server; signed tokens carry selected data to it.",
      "explanation": [
        {
          "heading": "Remembering a login",
          "points": [
            "HTTP is stateless: one request does not remember an earlier request. A successful login therefore needs proof on later requests.",
            "Think of a hotel key card after showing your identity at reception. Each later door visit still needs the card.",
            "A server-side session is a stored login record found through an unpredictable id. A cookie carries that id back on later requests.",
            "The server looks up the id before answering a protected request. Missing, expired, or deleted records mean the visitor must log in again."
          ]
        },
        {
          "heading": "Keeping the record",
          "points": [
            "A session stores the user id and other login data on the server. The cookie contains a lookup id, without those details.",
            "The first example keeps records in a Map and creates an id after an assumed successful login. Its lookup represents checking the key card.",
            "That Map disappears when the process stops. Real deployments need a session store with expiry, plus a fresh id after login.",
            "Several servers need access to the same session records. Otherwise, a request reaching another server may lose its remembered login."
          ]
        },
        {
          "heading": "Carrying signed data",
          "points": [
            "A token is a string presented as proof. A signed JSON Web Token, shortened to JWT, carries selected user data.",
            "A signature is a check made using a protected key to detect changed data. The server checks it before trusting token data.",
            "Each server with suitable checking keys can verify a JWT without looking up a session. Servers still keep keys and user records.",
            "Revocation means withdrawing previously granted access. Deleting a session blocks later lookups; a JWT needs expiry or an additional server check."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "For one server and one website, sessions are usually simple and safe with suitable cookie protection. Start there when requirements fit.",
            "For many services or a mobile client, consider tokens. Independent checking helps, although immediate revocation adds stored records again.",
            "Interview rule: choose based on sharing login checks and stopping access promptly. A JWT often takes hundreds of bytes; session ids are smaller.",
            "Either approach can travel in cookies; tokens also travel in the Authorization header. Many systems combine short tokens with stored refresh tokens."
          ]
        },
        {
          "heading": "Reading the demonstrations",
          "points": [
            "A refresh token is proof exchanged for another short token. OAuth 2.0 describes this exchange in RFC 6749; JWT is a separate format.",
            "Bearer means whoever holds the token can present it as proof. The token example assumes passwords were already checked before issuing that proof.",
            "Node fetch does not keep a browser cookie jar. The session example copies the received cookie explicitly for its next request."
          ]
        }
      ],
      "terms": [
        {
          "term": "bearer",
          "meaning": "Bearer means possession of a token supplies proof, so stolen copies can also be used."
        },
        {
          "term": "session",
          "meaning": "A session is a server record that remembers a login through an unpredictable id."
        },
        {
          "term": "token",
          "meaning": "A token is a string a client presents as proof."
        },
        {
          "term": "signature",
          "meaning": "A signature lets a server detect changes to data using a protected key."
        },
        {
          "term": "revocation",
          "meaning": "Revocation withdraws access that was previously allowed."
        },
        {
          "term": "refresh token",
          "meaning": "A refresh token is exchanged for a new short token."
        }
      ],
      "examples": [
        {
          "title": "A cookie points to a stored session",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport { randomUUID } from 'node:crypto';\nconst app = express(), sessions = new Map();\napp.post('/login', (req, res) => {\n  const id = randomUUID(); sessions.set(id, { userId: 'u1' });\n  res.cookie('sid', id, { httpOnly: true, sameSite: 'lax' }).sendStatus(204);\n});\napp.get('/me', (req, res) => res.sendStatus(sessions.has(req.headers.cookie?.split('=')[1]) ? 200 : 401));\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst login = await fetch(`${base}/login`, { method: 'POST' });\nconst cookie = login.headers.get('set-cookie').split(';')[0];\nconsole.log((await fetch(`${base}/me`, { headers: { Cookie: cookie } })).status);\nserver.closeAllConnections();\nserver.close();",
          "walkthrough": [
            "Step 1: Load the server library for the session demonstration.",
            "Step 2: Load a random id generator so session ids are unpredictable.",
            "Step 3: Keep session records separately from the cookie.",
            "Step 4: Model the stage after a successful password check.",
            "Step 5: Create a fresh id and store its user record.",
            "Step 6: Return the lookup id in a cookie for this local HTTP demonstration.",
            "Step 7: Look up the one demonstration cookie before allowing access.",
            "Step 8: Start the API on an available local port.",
            "Step 9: Build the address used for the two requests.",
            "Step 10: Ask the assumed successful login to create a session.",
            "Step 11: Keep only the cookie name and value for the next request.",
            "Step 12: Print the status after the server finds the stored record.",
            "Step 13: Close any connections left open by fetch.",
            "Step 14: Stop the demonstration server.",
            "Step 15: The output is 200."
          ],
          "output": "200"
        },
        {
          "title": "A token carries signed login data",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst app = express();\nconst secret = 'demo-secret-at-least-32-characters-long!';\napp.post('/login', (req, res) => {\n  const token = jwt.sign({ sub: 'u1', iat: 1700000000, exp: 1700000900 }, secret, { algorithm: 'HS256' });\n  res.json({ token });\n});\napp.get('/me', (req, res) => {\n  try {\n    const token = req.get('Authorization')?.match(/^Bearer (.+)$/)?.[1];\n    const user = jwt.verify(token, secret, { algorithms: ['HS256'], clockTimestamp: 1700000100 });\n    res.sendStatus(user.sub === 'u1' ? 200 : 401);\n  } catch { res.sendStatus(401); }\n});\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst { token } = await (await fetch(`${base}/login`, { method: 'POST' })).json();\nconsole.log((await fetch(`${base}/me`, { headers: { Authorization: `Bearer ${token}` } })).status);\nconsole.log((await fetch(`${base}/me`)).status);\nserver.closeAllConnections();\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express for the token demonstration.",
            "Step 2: Load the library that signs and checks JWTs.",
            "Step 3: Create the API that will receive proof.",
            "Step 4: Use a public demonstration key, never a production key.",
            "Step 5: Model token creation after an assumed successful password check.",
            "Step 6: Sign a user id with fixed creation and expiry times.",
            "Step 7: Send the token to the client without creating a session record.",
            "Step 8: Receive proof on a later protected request.",
            "Step 9: Handle invalid proof without granting access.",
            "Step 10: Read the token after Bearer, which means possession of the token supplies proof.",
            "Step 11: Check the signature and expiry at a fixed demonstration time.",
            "Step 12: Allow this demonstration user only after verification succeeds.",
            "Step 13: Reject missing or invalid tokens.",
            "Step 14: Start the API using an available local port.",
            "Step 15: Build the local request address.",
            "Step 16: Receive proof from the assumed successful login.",
            "Step 17: Send proof explicitly and print the protected response status.",
            "Step 18: Print the rejection status when proof is absent.",
            "Step 19: Close connections that fetch might keep open.",
            "Step 20: Stop the API so the program finishes.",
            "Step 21: The output is 200, then 401."
          ],
          "output": "200\n401"
        }
      ],
      "keyPoints": [
        "HTTP needs login proof on each protected request.",
        "Sessions store login data on the server.",
        "Signed JWTs carry selected data and need verification.",
        "Shared sessions need shared storage; token checking needs suitable keys.",
        "Immediate JWT revocation requires an additional server check.",
        "Cookies and Authorization headers are transport choices."
      ],
      "commonMistakes": [
        "Treating a Map session store as durable production storage loses logins on restart.",
        "Removing a browser token does not invalidate stolen copies.",
        "Treating a signed token as unreadable exposes private data.",
        "Copying demonstration login routes without a password check allows anyone to enter."
      ],
      "links": [
        {
          "title": "OWASP Session Management Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Explains how login records and cookies fit together."
        }
      ]
    },
    {
      "topicId": "jwt-password-hashing",
      "summary": "Store a slow password hash instead of a readable password. bcrypt adds randomness and makes each password guess costly.",
      "syntax": [
        {
          "title": "Create and check a password hash",
          "language": "javascript",
          "code": "const storedHash = await bcrypt.hash(password, cost);\nconst matches = await bcrypt.compare(candidate, storedHash);",
          "parts": [
            {
              "part": "bcrypt.hash(password, cost)",
              "meaning": "Creates a password hash with a fresh salt and the chosen work factor."
            },
            {
              "part": "cost",
              "meaning": "Controls how much work bcrypt performs."
            },
            {
              "part": "bcrypt.compare(candidate, storedHash)",
              "meaning": "Checks a login attempt using the settings inside the saved hash."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Keep proof, not the password",
          "points": [
            "Imagine a door checker who can test a key without keeping a copy. Password storage should support checking without recovering the original.",
            "A hash function turns input into a result designed without a reverse operation. That result is called a hash.",
            "Store a password hash, never readable password text. A stolen database should not immediately reveal every password people typed during registration.",
            "Encryption hides data using a key and can be reversed with that key. Password checking needs no recovery, so do not encrypt stored passwords."
          ]
        },
        {
          "heading": "Make guesses expensive",
          "points": [
            "An attacker can still guess a password and test its hash. Hashing removes direct recovery; it does not make weak passwords unguessable.",
            "SHA-256 is a fast general hash function. Its speed lets attackers test huge numbers of password guesses after stealing stored hashes.",
            "bcrypt is a password hashing method designed to make each guess slower. bcryptjs implements it in JavaScript without requiring a native build.",
            "A cost factor, also called a work factor, controls the work bcrypt repeats. Raising the factor by one roughly doubles that work."
          ]
        },
        {
          "heading": "Give each password its own salt",
          "points": [
            "A salt is a random value mixed into password hashing. Fresh salts make two hashes of the same password almost certainly different.",
            "A rainbow table is a prepared collection of password hashes. Unique salts prevent attackers from reusing one prepared table across all accounts.",
            "The salt is not a secret and stays with the hash. A bcrypt hash also records its algorithm version and cost factor.",
            "bcrypt.hash(password, cost) creates a fresh salt automatically. Save its full result so bcrypt.compare can later read all the necessary settings."
          ]
        },
        {
          "heading": "Choose settings carefully",
          "points": [
            "The examples use cost 4 to finish quickly. Real bcrypt deployments commonly use 10 to 12; measure your server and choose appropriately.",
            "bcrypt uses only the first 72 input bytes. Reject longer inputs rather than silently losing their ending; characters can occupy several bytes.",
            "Argon2id is a modern password hashing alternative that also demands memory. Current OWASP guidance prefers it for new password storage designs.",
            "Slow hashing helps after a database leak, but cannot stop unlimited online attempts alone. Also limit login attempts and protect password handling."
          ]
        },
        {
          "heading": "Check a login safely",
          "points": [
            "At registration, hash the submitted password and save the result. During login, load that result and call bcrypt.compare with the submitted candidate.",
            "Do not create another salted hash and compare strings with ===. The first example shows different stored strings despite matching password input.",
            "The second example connects the door comparison to a saved user record. Only a successful library comparison produces an allowed login result."
          ]
        }
      ],
      "terms": [
        {
          "term": "hash",
          "meaning": "A hash is a result designed to support checking without a reverse operation."
        },
        {
          "term": "encryption",
          "meaning": "Encryption hides data using a key that can also recover it."
        },
        {
          "term": "bcrypt",
          "meaning": "bcrypt is a deliberately slow password hashing method."
        },
        {
          "term": "cost factor",
          "meaning": "The cost factor controls how much work bcrypt repeats."
        },
        {
          "term": "salt",
          "meaning": "A salt is a random value mixed into password hashing."
        },
        {
          "term": "rainbow table",
          "meaning": "A rainbow table is a prepared collection of password hashes for guessing passwords."
        }
      ],
      "examples": [
        {
          "title": "One password, two different hashes",
          "language": "javascript",
          "environment": "node",
          "code": "import bcrypt from 'bcryptjs';\nconst first = await bcrypt.hash('demo-password', 4);\nconst second = await bcrypt.hash('demo-password', 4);\nconsole.log(first !== second);\nconsole.log(await bcrypt.compare('demo-password', first));\nconsole.log(await bcrypt.compare('wrong-password', first));",
          "walkthrough": [
            "Step 1: Load the JavaScript bcrypt implementation.",
            "Step 2: Create a hash with a fresh salt and demonstration cost 4.",
            "Step 3: Hash the same password again with a different fresh salt.",
            "Step 4: Show that the salted hash strings differ.",
            "Step 5: Check the correct candidate using the stored salt and cost.",
            "Step 6: Check that an incorrect candidate fails.",
            "Step 7: The output is true, then true, then false."
          ],
          "output": "true\ntrue\nfalse"
        },
        {
          "title": "Check candidates against a saved user",
          "language": "javascript",
          "environment": "node",
          "code": "import bcrypt from 'bcryptjs';\nconst password = 'demo-correct-password';\nconst user = { id: 'u1', passwordHash: await bcrypt.hash(password, 4) };\nasync function canLogin(candidate) {\n  if (Buffer.byteLength(candidate, 'utf8') > 72) return false;\n  return bcrypt.compare(candidate, user.passwordHash);\n}\nconsole.log(user.passwordHash.slice(0, 7));\nconsole.log(user.passwordHash.length);\nconsole.log(await canLogin(password));\nconsole.log(await canLogin('wrong-password'));\nconsole.log(await canLogin('x'.repeat(73)));",
          "walkthrough": [
            "Step 1: Load bcrypt for creating and checking the stored record.",
            "Step 2: Use an obvious demonstration password.",
            "Step 3: Save the entire hash rather than the original password.",
            "Step 4: Keep password checking in one login helper.",
            "Step 5: Reject candidates that would exceed the bcrypt input limit.",
            "Step 6: Use the library comparison with the saved settings.",
            "Step 7: Print only the algorithm and demonstration cost prefix.",
            "Step 8: Print the standard bcrypt hash string length.",
            "Step 9: Show that the saved record accepts the correct candidate.",
            "Step 10: Show that a wrong candidate fails.",
            "Step 11: Show that an overlong candidate is rejected before comparison.",
            "Step 12: The output is $2b$04$, then 60, then true, then false, then false."
          ],
          "output": "$2b$04$\n60\ntrue\nfalse\nfalse"
        }
      ],
      "keyPoints": [
        "Hash passwords with a slow password hashing method.",
        "Encryption can recover data; password checking needs no recovery.",
        "Fresh salts stop equal passwords from sharing the same stored hash.",
        "Store the entire bcrypt hash, including its settings.",
        "Use bcrypt.compare rather than comparing fresh hash strings.",
        "Enforce the 72-byte limit and use measured production costs."
      ],
      "commonMistakes": [
        "Using SHA-256 alone makes stolen hashes cheap to attack.",
        "Reusing one fixed salt removes the benefit of fresh salts.",
        "Copying cost 4 into production makes guesses unnecessarily cheap.",
        "Counting characters instead of bytes can miss the bcrypt input limit."
      ],
      "links": [
        {
          "title": "OWASP Password Storage Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Explains hashing, salts, and safe password storage choices."
        }
      ]
    },
    {
      "topicId": "jwt-structure",
      "summary": "A signed JWT has three readable or checkable parts separated by dots. Reading its data does not prove anybody trustworthy created it.",
      "syntax": [
        {
          "title": "Inspect structure without trusting it",
          "language": "javascript",
          "code": "const [headerPart, payloadPart, signaturePart] = token.split('.');\nconst header = JSON.parse(Buffer.from(headerPart, 'base64url').toString('utf8'));\nconst payload = JSON.parse(Buffer.from(payloadPart, 'base64url').toString('utf8'));",
          "parts": [
            {
              "part": "token.split('.')",
              "meaning": "Separates the three parts of a compact signed JWT."
            },
            {
              "part": "Buffer.from(payloadPart, 'base64url')",
              "meaning": "Decodes the middle part into bytes without checking who created it."
            },
            {
              "part": "JSON.parse",
              "meaning": "Reads JSON data but supplies no proof that it is trustworthy."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A readable pass with a seal",
          "points": [
            "Picture a paper event pass showing a visitor name, with a tamper check attached. You can read the pass, but staff must check it before entry.",
            "A compact signed JWT follows this idea with three parts: header.payload.signature. Two dots separate them, so splitting on dots yields three strings.",
            "The JWT standard, RFC 7519, which defines how these tokens represent claims, also supports encrypted forms with a different structure. These notes cover signed tokens, whose contents are readable rather than hidden.",
            "Knowing the three parts helps you inspect a token without confusing its readable contents with proof. Looking official never makes supplied data trustworthy."
          ]
        },
        {
          "heading": "Read the header",
          "points": [
            "The header is the first part and describes the token. Its alg field names the algorithm, meaning the method used for signing.",
            "Its typ field commonly says JWT in tokens created by jsonwebtoken. That label describes the format; it does not prove that the signature or login is valid.",
            "Base64URL is an encoding that represents bytes using characters suitable for URLs. Encoding changes representation without requiring a secret to read it.",
            "The header starts as JSON and becomes Base64URL text before the token is joined. Node Buffer reverses that encoding, and JSON.parse turns the resulting text into an object."
          ]
        },
        {
          "heading": "Read the payload",
          "points": [
            "The payload is the middle part and holds the token data chosen during issuance. A claim is one named field in that data, such as role.",
            "Like the header, the payload is JSON represented using Base64URL. Anyone holding the token can reverse the encoding, including the person receiving it.",
            "The examples use sub for the user id, iat for creation time, and exp for expiry time. These times count seconds since 1970.",
            "Never include passwords, password hashes, or private personal data in this readable space. Signing protects against changes, but it cannot conceal those values."
          ]
        },
        {
          "heading": "Understand the signature",
          "points": [
            "For these examples, signing uses the encoded header, a dot, and the encoded payload, together with a shared secret. The signature is encoded afterward.",
            "The secret stays on the server and never belongs inside the token or its readable header. A holder can read the data without learning that protected key.",
            "Changing the header or payload changes what must be signed. Keeping an old signature beside edited data makes verification fail with the correct secret.",
            "This is the seal on the event pass, which must match the exact printed details. The second example edits the user id while keeping the original seal, then shows rejection."
          ]
        },
        {
          "heading": "Decode before inspecting, verify before trusting",
          "points": [
            "Decoding means reading encoded data without checking its signature. jwt.decode performs this reading step, so it cannot establish that a login is valid.",
            "Verification means checking the signature and applicable rules before accepting data. jwt.verify checks expiry when exp exists, using its current or supplied clock.",
            "A successful signature check still needs the expected token purpose and sensible fields before access is granted. A trusted token never grants every action merely because it exists.",
            "For example, a verified user id can identify who asks for a record. Separate permission checks must decide whether that user may read it."
          ]
        },
        {
          "heading": "Inspect safely and fix the usual bug",
          "points": [
            "A small signed JWT often occupies a few hundred bytes, although contents and signing methods change its size. Large payloads increase every request carrying it.",
            "Browser developer tools can reveal tokens in requests or stored data. Inspect only demonstration tokens locally; avoid pasting real login proof into external tools.",
            "The first example reads both JSON parts and measures the signature bytes after decoding their representation. It prints checks instead of exposing a reusable token or private values.",
            "The third example shows a forged role accepted through decode despite its broken signature. Its fix uses verify, rejects the forgery, and only then considers token data."
          ]
        }
      ],
      "terms": [
        {
          "term": "header",
          "meaning": "The JWT header describes its format and signing method."
        },
        {
          "term": "Base64URL",
          "meaning": "Base64URL represents bytes as URL-friendly text without hiding them."
        },
        {
          "term": "payload",
          "meaning": "The payload holds the data carried inside a JWT."
        },
        {
          "term": "claim",
          "meaning": "A claim is one named field in the JWT payload."
        },
        {
          "term": "decoding",
          "meaning": "Decoding reads encoded data without establishing trust in it."
        },
        {
          "term": "verification",
          "meaning": "Verification checks a signature and applicable rules before data is accepted."
        }
      ],
      "examples": [
        {
          "title": "Inspect the three parts",
          "language": "javascript",
          "environment": "node",
          "code": "import jwt from 'jsonwebtoken';\nimport { Buffer } from 'node:buffer';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst token = jwt.sign({ sub: 'u1', iat: 1700000000, exp: 1700000900 }, secret, { algorithm: 'HS256' });\nconst parts = token.split('.');\nconst header = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));\nconst payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));\nconsole.log(parts.length);\nconsole.log(header.alg === 'HS256' && header.typ === 'JWT');\nconsole.log(payload.sub === 'u1');\nconsole.log(Buffer.from(parts[2], 'base64url').length);",
          "walkthrough": [
            "Step 1: Load the library to create a demonstration token.",
            "Step 2: Load byte conversion tools to inspect the encoded parts.",
            "Step 3: Use a public demonstration signing key.",
            "Step 4: Create a readable signed token with fixed timestamps.",
            "Step 5: Separate the header, payload, and signature.",
            "Step 6: Decode the first part as JSON without trusting it.",
            "Step 7: Decode the second part without a secret.",
            "Step 8: Print the number of compact signed token parts.",
            "Step 9: Check the readable header values.",
            "Step 10: Show that the user id is readable.",
            "Step 11: Measure the signature bytes rather than treating them as JSON.",
            "Step 12: The output is 3, then true, then true, then 32."
          ],
          "output": "3\ntrue\ntrue\n32"
        },
        {
          "title": "An edited payload breaks the seal",
          "language": "javascript",
          "environment": "node",
          "code": "import jwt from 'jsonwebtoken';\nimport { Buffer } from 'node:buffer';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst token = jwt.sign({ sub: 'u1', iat: 1700000000, exp: 1700000900 }, secret, { algorithm: 'HS256' });\nconst [header, middle, signature] = token.split('.');\nconst payload = JSON.parse(Buffer.from(middle, 'base64url').toString('utf8'));\npayload.sub = 'u2';\nconst edited = Buffer.from(JSON.stringify(payload)).toString('base64url');\nconst changed = `${header}.${edited}.${signature}`;\nconsole.log(jwt.decode(changed).sub === 'u2');\nconsole.log(jwt.verify(token, secret, { algorithms: ['HS256'], clockTimestamp: 1700000100 }).sub === 'u1');\ntry {\n  jwt.verify(changed, secret, { algorithms: ['HS256'], clockTimestamp: 1700000100 });\n} catch (error) {\n  console.log(error.name);\n}",
          "walkthrough": [
            "Step 1: Load signing and verification functions.",
            "Step 2: Load byte conversion for editing the readable middle part.",
            "Step 3: Keep the same demonstration key for both checks.",
            "Step 4: Create the original fixed-time token.",
            "Step 5: Keep the encoded header and original signature separately.",
            "Step 6: Read the original payload without a secret.",
            "Step 7: Pretend the token identifies another user.",
            "Step 8: Encode the changed payload back into token text.",
            "Step 9: Attach the old signature to the altered data.",
            "Step 10: Show that decoding reads the attacker-controlled user id.",
            "Step 11: Show that the untouched token verifies successfully.",
            "Step 12: Check the edited token inside an error handler.",
            "Step 13: Require the signature to match the exact supplied data.",
            "Step 14: Handle the failed signature check.",
            "Step 15: Print the stable verification error name.",
            "Step 16: The output is true, then true, then JsonWebTokenError."
          ],
          "output": "true\ntrue\nJsonWebTokenError"
        },
        {
          "title": "Bug: accepting a role from decode",
          "language": "javascript",
          "environment": "node",
          "code": "import jwt from 'jsonwebtoken';\nimport { Buffer } from 'node:buffer';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst token = jwt.sign({ sub: 'u1', role: 'reader', iat: 1700000000, exp: 1700000900 }, secret, { algorithm: 'HS256' });\nconst [header, , signature] = token.split('.');\nconst edited = { sub: 'u1', role: 'admin', iat: 1700000000, exp: 1700000900 };\nconst forged = `${header}.${Buffer.from(JSON.stringify(edited)).toString('base64url')}.${signature}`;\nconsole.log(jwt.decode(forged).role === 'admin');\nlet allowed = false;\ntry {\n  const user = jwt.verify(forged, secret, { algorithms: ['HS256'], clockTimestamp: 1700000100 });\n  allowed = user.role === 'admin';\n} catch (error) {\n  console.log(error.name);\n}\nconsole.log(allowed);",
          "walkthrough": [
            "Step 1: Load reading and checking functions to compare their behavior.",
            "Step 2: Load encoding tools for constructing a forged payload.",
            "Step 3: Use the demonstration signing key for the original token only.",
            "Step 4: Create proof carrying an ordinary reader role.",
            "Step 5: Keep the header and signature while discarding the original payload.",
            "Step 6: Replace the role with a more powerful attacker-controlled value.",
            "Step 7: Build a token that looks complete but has an invalid signature.",
            "Step 8: Expose the bug: decode alone appears to permit administrator access.",
            "Step 9: Start the corrected check with access denied.",
            "Step 10: Attempt verification before reading trusted permission data.",
            "Step 11: Reject the forged payload before accepting its role.",
            "Step 12: Consider the role only if verification returned successfully.",
            "Step 13: Keep denied access when verification fails.",
            "Step 14: Print the reason the corrected path stopped.",
            "Step 15: Show that the corrected check denies the forged administrator role.",
            "Step 16: The output is true, then JsonWebTokenError, then false."
          ],
          "output": "true\nJsonWebTokenError\nfalse"
        }
      ],
      "keyPoints": [
        "Compact signed JWTs contain header, payload, and signature.",
        "Base64URL is readable encoding.",
        "The signature covers the encoded header and payload.",
        "Never put passwords or private data inside a signed JWT.",
        "decode reads; verify checks before trust.",
        "Permission checks still follow successful verification."
      ],
      "commonMistakes": [
        "Accepting jwt.decode output as login proof allows forged data.",
        "Calling the signature encryption creates a false expectation of privacy.",
        "Treating the signature bytes as JSON confuses the three parts.",
        "Pasting real tokens into shared tools can expose reusable login proof."
      ],
      "links": [
        {
          "title": "Introduction to JSON Web Tokens",
          "url": "https://www.jwt.io/introduction",
          "kind": "article",
          "language": "English",
          "why": "Illustrates the three parts and explains why signed contents remain readable."
        }
      ]
    },
    {
      "topicId": "jwt-sign-verify",
      "summary": "jsonwebtoken creates signed tokens and checks received tokens. Verification must succeed before any protected action uses their contents.",
      "syntax": [
        {
          "title": "Sign a short-lived token",
          "language": "javascript",
          "code": "const secret = process.env.JWT_SECRET;\nconst token = jwt.sign(payload, secret, {\n  algorithm: 'HS256',\n  expiresIn: '15m',\n});",
          "parts": [
            {
              "part": "process.env.JWT_SECRET",
              "meaning": "Reads a signing key supplied outside source code."
            },
            {
              "part": "payload",
              "meaning": "Contains selected non-secret user data."
            },
            {
              "part": "algorithm: 'HS256'",
              "meaning": "Selects the signing method explicitly."
            },
            {
              "part": "expiresIn: '15m'",
              "meaning": "Sets expiry fifteen minutes after the issued-at time."
            }
          ]
        },
        {
          "title": "Verify before accepting data",
          "language": "javascript",
          "code": "try {\n  const user = jwt.verify(token, secret, { algorithms: ['HS256'] });\n  // Use expected user fields after checking their shape.\n} catch (error) {\n  // Reject the request without granting access.\n}",
          "parts": [
            {
              "part": "algorithms: ['HS256']",
              "meaning": "Accepts only the signing method selected by the server."
            },
            {
              "part": "jwt.verify(token, secret,",
              "meaning": "Checks the received token using the expected secret and supplied rules."
            },
            {
              "part": "catch (error)",
              "meaning": "Handles verification failure before any protected action proceeds."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Issue proof, then check it",
          "points": [
            "Think of a ticket office stamping a pass and a gate checking it before letting someone enter. Creating the pass and accepting it are separate server jobs.",
            "jwt.sign(payload, secret, options) creates the signed token string. Call it only after the server has established the user through a successful login.",
            "jwt.verify(token, secret, options) checks received proof and returns its payload when successful. Use that result only after the call has finished successfully.",
            "These examples teach synchronous calls, which return or throw directly within the surrounding code. The library also accepts callbacks that receive an error or successful result."
          ]
        },
        {
          "heading": "Keep the signing key protected",
          "points": [
            "HS256 names the shared-secret signing method used here. The same secret can create and check tokens, so every holder must protect it carefully.",
            "Use at least 32 cryptographically random bytes for a real HS256 secret. Random means generated securely, rather than chosen as a memorable phrase.",
            "An environment variable is a named value supplied outside source code by the deployment environment. Read the real secret through process.env.JWT_SECRET, and stop startup if it is missing.",
            "Never send this key to React or commit it to source control. The obvious demo key in each example is public and unsuitable for deployment."
          ]
        },
        {
          "heading": "Set the lifetime deliberately",
          "points": [
            "The expiresIn signing option gives a lifetime, such as 900 seconds or the string 15m. It creates exp from the issued-at time.",
            "A numeric value means seconds, while a string needs units to express the intended duration clearly. The string 120 means milliseconds here, making it different from the number 120.",
            "Do not supply exp in the payload and expiresIn in the same signing call. Choose one way to provide the expiry for that token.",
            "Signing does not add an expiry by default, even when you successfully create a signed string. Set one deliberately so stolen proof cannot remain acceptable forever under unchanged checking rules."
          ]
        },
        {
          "heading": "Control what verification accepts",
          "points": [
            "Always pass algorithms: ['HS256'] when verifying these tokens. This allowlist is a server-chosen list of accepted methods, independent of client wishes.",
            "The signing option is singular algorithm; the verification option is plural algorithms because it accepts a list. Mixing up their names can leave checking rules different from your intention.",
            "Successful verification returns data, without loading the user from a database. Check expected field types and current permissions before using them for sensitive work.",
            "A token may have a valid signature but be intended for another service. Later notes cover checking its sender and intended recipient as well."
          ]
        },
        {
          "heading": "Handle each failure without granting access",
          "points": [
            "TokenExpiredError means the configured expiry check failed at the time used for verification. Do not continue into the protected action after catching this error, even if the signature was correct.",
            "JsonWebTokenError covers malformed tokens and bad signatures, among other invalid cases. Its name groups failures; it does not identify every exact cause.",
            "NotBeforeError means the token is not active yet because its nbf time is still ahead. Treat it as rejected proof for the request.",
            "Read error.name to distinguish these cases in server code when deciding how to handle rejection. Return a suitable failure response without exposing secrets or printing the received token."
          ]
        },
        {
          "heading": "Use a fixed clock to understand the checks",
          "points": [
            "clockTimestamp supplies the time, in seconds, used by verify. The examples set it to 1700000100 so old demonstration timestamps remain useful and predictable.",
            "The first example fixes iat and exp directly. The second combines fixed iat with expiresIn, then moves the checking clock through several failure cases.",
            "A successful ticket check reaches the protected action; a failed check stops it before anything sensitive happens. The third example connects that gate rule to a common catch mistake.",
            "Its broken function catches an error and still allows access. Its corrected function returns denial immediately; production code must follow that same stopping rule."
          ]
        }
      ],
      "terms": [
        {
          "term": "HS256",
          "meaning": "HS256 is a signing method that uses one shared secret to create and check signatures."
        },
        {
          "term": "environment variable",
          "meaning": "An environment variable supplies a named value outside source code."
        },
        {
          "term": "expiresIn",
          "meaning": "expiresIn is the signing option that sets a token lifetime."
        },
        {
          "term": "allowlist",
          "meaning": "An allowlist names the specific choices a server accepts."
        },
        {
          "term": "clockTimestamp",
          "meaning": "clockTimestamp supplies a fixed current time in seconds for verification."
        },
        {
          "term": "TokenExpiredError",
          "meaning": "TokenExpiredError is the library error name for a failed expiry check."
        }
      ],
      "examples": [
        {
          "title": "Sign and verify once",
          "language": "javascript",
          "environment": "node",
          "code": "import jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst payload = { sub: 'u1', iat: 1700000000, exp: 1700000900 };\nconst token = jwt.sign(payload, secret, { algorithm: 'HS256' });\nconst user = jwt.verify(token, secret, { algorithms: ['HS256'], clockTimestamp: 1700000100 });\nconsole.log(user.sub === 'u1');\nconsole.log(user.exp === 1700000900);",
          "walkthrough": [
            "Step 1: Load the signing and verification functions.",
            "Step 2: Use an obvious public key only for this demonstration.",
            "Step 3: Set fixed issued-at and expiry values.",
            "Step 4: Create a signed token using the chosen method.",
            "Step 5: Verify at a fixed time before expiry using an explicit allowlist.",
            "Step 6: Show that verification returned the expected user id.",
            "Step 7: Show that the verified expiry matches the signed value.",
            "Step 8: The output is true, then true."
          ],
          "output": "true\ntrue"
        },
        {
          "title": "Recognize expiry, signature, format, and activation failures",
          "language": "javascript",
          "environment": "node",
          "code": "import jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst token = jwt.sign({ sub: 'u1', iat: 1700000000 }, secret, { algorithm: 'HS256', expiresIn: '15m' });\nconst future = jwt.sign({ sub: 'u1', iat: 1700000000, nbf: 1700000200, exp: 1700000900 }, secret, { algorithm: 'HS256' });\nconst cases = [\n  [token, secret, 1700000900],\n  [token, 'demo-wrong-secret-at-least-32-characters!', 1700000100],\n  ['broken', secret, 1700000100],\n  [future, secret, 1700000100],\n];\nfor (const [value, key, now] of cases) {\n  try {\n    jwt.verify(value, key, { algorithms: ['HS256'], clockTimestamp: now });\n  } catch (error) {\n    console.log(error.name);\n  }\n}",
          "walkthrough": [
            "Step 1: Load the library to exercise verification failures.",
            "Step 2: Use the public demonstration signing key.",
            "Step 3: Derive the expiry from the fixed issued-at value.",
            "Step 4: Create another token that cannot be accepted yet.",
            "Step 5: Collect checks that each fail for a different reason.",
            "Step 6: Check exactly at expiry, which is already too late.",
            "Step 7: Check an otherwise valid token with the wrong key.",
            "Step 8: Supply a string that is not a three-part token.",
            "Step 9: Check before the not-before time.",
            "Step 10: Run each independent failure check.",
            "Step 11: Catch verification failures so later cases also run.",
            "Step 12: Use the chosen key, accepted method, and fixed clock.",
            "Step 13: Handle the failed check.",
            "Step 14: Print the stable library error name.",
            "Step 15: The output is TokenExpiredError, then JsonWebTokenError, then JsonWebTokenError, then NotBeforeError."
          ],
          "output": "TokenExpiredError\nJsonWebTokenError\nJsonWebTokenError\nNotBeforeError"
        },
        {
          "title": "Bug: catching an error and allowing access anyway",
          "language": "javascript",
          "environment": "node",
          "code": "import jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst token = jwt.sign({ sub: 'u1', iat: 1700000000, exp: 1700000900 }, secret, { algorithm: 'HS256' });\nconst options = { algorithms: ['HS256'], clockTimestamp: 1700001000 };\nfunction brokenAllows(value) {\n  try { jwt.verify(value, secret, options); } catch {}\n  return true;\n}\nfunction fixedAllows(value) {\n  try {\n    const user = jwt.verify(value, secret, options);\n    return typeof user.sub === 'string';\n  } catch (error) {\n    console.log(error.name);\n    return false;\n  }\n}\nconsole.log(brokenAllows(token));\nconsole.log(fixedAllows(token));",
          "walkthrough": [
            "Step 1: Load verification for the two permission paths.",
            "Step 2: Use the obvious public demonstration key.",
            "Step 3: Create proof that will be expired at the checking time.",
            "Step 4: Place verification after the signed expiry.",
            "Step 5: Show a handler with an incorrect success path.",
            "Step 6: Swallow the rejection without stopping access.",
            "Step 7: Expose the bug by allowing access even after failure.",
            "Step 8: Keep the corrected decision separate for comparison.",
            "Step 9: Require verification before reaching success.",
            "Step 10: Attempt the same expiry and signature checks.",
            "Step 11: Accept a user id only after verification returns.",
            "Step 12: Handle the rejected proof on its own path.",
            "Step 13: Print which check prevented access.",
            "Step 14: Stop immediately with denial after any verification failure.",
            "Step 15: Show the incorrect handler accepting expired proof.",
            "Step 16: Show the corrected handler reporting expiry and denying access.",
            "Step 17: The output is true, then TokenExpiredError, then false."
          ],
          "output": "true\nTokenExpiredError\nfalse"
        }
      ],
      "keyPoints": [
        "Sign after login succeeds; verify before protected work.",
        "Keep real signing keys random and outside source code.",
        "Pass algorithms explicitly during verification.",
        "Set expiry deliberately; signing has no default lifetime.",
        "Use returned payloads only after verification succeeds.",
        "Catch verification failures and stop the protected action."
      ],
      "commonMistakes": [
        "Using a memorable secret makes signatures easier to forge through guessing.",
        "Supplying expiresIn as a unitless string creates an unexpectedly short lifetime.",
        "Catching an error and continuing can grant access to invalid proof.",
        "Using demonstration clockTimestamp values in production bypasses real current-time checks."
      ],
      "links": [
        {
          "title": "jsonwebtoken usage and verification errors",
          "url": "https://github.com/auth0/node-jsonwebtoken",
          "kind": "article",
          "language": "English",
          "why": "Shows the exact sign and verify options with documented error names."
        }
      ]
    },
    {
      "topicId": "jwt-claims-expiry",
      "summary": "Claims describe who a token concerns and when it may be accepted. Small payloads and short lifetimes limit stale data and stolen-token damage.",
      "syntax": [
        {
          "title": "Set a small payload and check its intended use",
          "language": "javascript",
          "code": "const token = jwt.sign({\n  sub: user.id, iat: issuedAt, exp: expiresAt,\n  iss: 'login-service', aud: 'orders-api',\n}, secret, { algorithm: 'HS256' });\nconst userData = jwt.verify(token, secret, {\n  algorithms: ['HS256'], issuer: 'login-service', audience: 'orders-api',\n});",
          "parts": [
            {
              "part": "sub: user.id",
              "meaning": "Identifies the user this token concerns."
            },
            {
              "part": "exp: expiresAt",
              "meaning": "Sets the acceptance deadline in seconds since 1970."
            },
            {
              "part": "issuer: 'login-service'",
              "meaning": "Requires the expected sender claim."
            },
            {
              "part": "audience: 'orders-api'",
              "meaning": "Requires this service to be an intended recipient."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Read the details on the pass",
          "points": [
            "Think of a visitor pass showing a person, building, and ending time. A valid seal alone does not open every building forever.",
            "Claims fill those same jobs inside a JWT. Keep only the facts needed for checking requests, rather than copying an entire user record.",
            "Registered claims are standard field names with agreed meanings. They are not all mandatory for every JWT; your server must choose required fields.",
            "Use sub, the subject, for the user id as a string. It should identify the user consistently within the service issuing the token."
          ]
        },
        {
          "heading": "Get the time units right",
          "points": [
            "iat records when the token was issued, while exp sets its acceptance deadline. NumericDate means a number of seconds since the start of 1970.",
            "JavaScript Date.now() returns milliseconds instead. For real issuance, Math.floor(Date.now() / 1000) gives whole seconds; fixed examples use fixed numbers.",
            "Without tolerance, verification rejects a token when the checking time reaches exp. iat describes creation; by itself it does not enforce a lifetime.",
            "nbf means not before, the earliest acceptance time. A check earlier than nbf fails even when the signature and expiry are otherwise acceptable."
          ]
        },
        {
          "heading": "Name the sender and recipient",
          "points": [
            "iss means issuer, the service that created the token. Require the expected issuer during verification instead of merely reading its supplied name.",
            "aud means audience, the intended recipient or recipients. Checking it prevents a token for one API from being accepted by another API.",
            "jti means JWT id, a unique identifier for one token. Giving it a value alone does not prevent reuse or revoke anything.",
            "A server can store blocked token ids and check them on requests. That supports revocation, but deliberately adds server storage and lookups."
          ]
        },
        {
          "heading": "Limit what becomes stale",
          "points": [
            "A custom claim is a field you choose, such as role. Keep custom fields few, readable, and free of secrets or frequently changing information.",
            "A token contains a copy made at issuance. Changing a database role does not change that already signed copy or its existing signature.",
            "Short expiry limits how long stolen proof can work. For sensitive permissions, check current server data rather than relying only on an older role.",
            "clockTolerance allows a small number of seconds for clock differences when checking exp and nbf. Large tolerance weakens the intended time limits."
          ]
        },
        {
          "heading": "Follow the concrete checks",
          "points": [
            "The first example checks both sides of an expiry boundary. The visitor pass comparison becomes an actual deadline enforced by the supplied verification clock.",
            "The second example checks issuer and audience, then rejects the wrong audience. It also shows a short tolerance covering a tiny clock difference."
          ]
        }
      ],
      "terms": [
        {
          "term": "registered claim",
          "meaning": "A registered claim has a standard name and agreed meaning."
        },
        {
          "term": "NumericDate",
          "meaning": "NumericDate counts seconds since the start of 1970."
        },
        {
          "term": "nbf",
          "meaning": "nbf sets the earliest time a token may be accepted."
        },
        {
          "term": "iss",
          "meaning": "iss names the service that issued the token."
        },
        {
          "term": "aud",
          "meaning": "aud names the intended recipient or recipients of a token."
        },
        {
          "term": "jti",
          "meaning": "jti identifies one token and needs additional server checks to support revocation."
        }
      ],
      "examples": [
        {
          "title": "Check the expiry boundary",
          "language": "javascript",
          "environment": "node",
          "code": "import jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst token = jwt.sign({ sub: 'u1', iat: 1700000000, exp: 1700000900 }, secret, { algorithm: 'HS256' });\nconsole.log(jwt.verify(token, secret, { algorithms: ['HS256'], clockTimestamp: 1700000899 }).sub === 'u1');\ntry {\n  jwt.verify(token, secret, { algorithms: ['HS256'], clockTimestamp: 1700000900 });\n} catch (error) {\n  console.log(error.name);\n}",
          "walkthrough": [
            "Step 1: Load the library for the boundary checks.",
            "Step 2: Use an obvious demonstration key.",
            "Step 3: Create a token with a fixed acceptance deadline.",
            "Step 4: Check successfully one second before expiry.",
            "Step 5: Catch the expected boundary failure.",
            "Step 6: Check exactly at expiry without tolerance.",
            "Step 7: Handle proof that is now too old.",
            "Step 8: Print the stable expiry error name.",
            "Step 9: The output is true, then TokenExpiredError."
          ],
          "output": "true\nTokenExpiredError"
        },
        {
          "title": "Check the sender, recipient, and a small clock difference",
          "language": "javascript",
          "environment": "node",
          "code": "import jwt from 'jsonwebtoken';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst payload = { sub: 'u1', iat: 1700000000, exp: 1700000900, nbf: 1700000050, iss: 'login-service', aud: 'orders-api', jti: 'demo-token-1', role: 'reader' };\nconst token = jwt.sign(payload, secret, { algorithm: 'HS256' });\nconst options = { algorithms: ['HS256'], issuer: 'login-service', audience: 'orders-api', clockTimestamp: 1700000100 };\nconst user = jwt.verify(token, secret, options);\nconsole.log(user.sub === 'u1' && user.role === 'reader');\ntry {\n  jwt.verify(token, secret, { ...options, audience: 'billing-api' });\n} catch (error) {\n  console.log(error.name);\n}\nconsole.log(jwt.verify(token, secret, { ...options, clockTimestamp: 1700000901, clockTolerance: 2 }).sub === 'u1');",
          "walkthrough": [
            "Step 1: Load verification with explicit claim checks.",
            "Step 2: Use an obvious public demonstration key.",
            "Step 3: Set standard fields and one small custom claim using fixed demonstration values.",
            "Step 4: Sign the complete set of claims together.",
            "Step 5: Require the expected sender, recipient, and fixed checking time.",
            "Step 6: Accept claims only after all configured checks succeed.",
            "Step 7: Confirm the expected subject and custom role were returned.",
            "Step 8: Try the same signed proof at a different intended service.",
            "Step 9: Require an audience absent from the signed claims.",
            "Step 10: Reject proof meant for the other recipient.",
            "Step 11: Print the invalid-claims error name.",
            "Step 12: Show that a two-second tolerance accepts a check one second past expiry.",
            "Step 13: The output is true, then JsonWebTokenError, then true."
          ],
          "output": "true\nJsonWebTokenError\ntrue"
        }
      ],
      "keyPoints": [
        "sub identifies the subject; iat records issuance.",
        "exp is a deadline in seconds, with rejection at that time without tolerance.",
        "nbf prevents acceptance before its time.",
        "Require expected issuer and audience values during verification.",
        "jti supports tracking only when server code uses it.",
        "Short lifetimes reduce exposure, while current permission checks handle stale roles."
      ],
      "commonMistakes": [
        "Putting millisecond timestamps into exp can extend a token far beyond its intended lifetime.",
        "Assuming every registered claim is automatically required skips necessary policy checks.",
        "Expecting a changed database role to update existing tokens trusts stale data.",
        "Using a large clockTolerance quietly extends acceptance beyond the intended expiry."
      ],
      "links": [
        {
          "title": "jsonwebtoken token expiration and verification options",
          "url": "https://github.com/auth0/node-jsonwebtoken",
          "kind": "article",
          "language": "English",
          "why": "Provides concrete timestamp, issuer, audience, and clock option examples."
        }
      ]
    },
    {
      "topicId": "jwt-hs-vs-rs",
      "summary": "HS256 shares one secret between token creators and checkers. RS256 separates those jobs, so services can check tokens without creating them.",
      "syntax": [
        {
          "title": "Sign with the private key; verify with the public key",
          "language": "javascript",
          "code": "const token = jwt.sign(payload, privateKey, { algorithm: 'RS256' });\nconst user = jwt.verify(token, publicKey, { algorithms: ['RS256'] });",
          "parts": [
            {
              "part": "privateKey",
              "meaning": "Only the token creator keeps this signing key."
            },
            {
              "part": "publicKey",
              "meaning": "Services use this key to check signatures."
            },
            {
              "part": "algorithms: ['RS256']",
              "meaning": "Accept only the algorithm you chose in advance."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "One key or two",
          "points": [
            "Think of a hotel key desk: staff issue cards, while door readers only check them. Separating those powers limits damage when a reader is stolen.",
            "HS256 uses HMAC, a secret-based authenticity check, with SHA-256, its hashing method. One shared secret signs and verifies; every verifier can also create tokens.",
            "RS256 uses RSA, a mathematical key-pair method. A private key signs; a public key verifies, so sharing verification access does not share signing power.",
            "For one trusted service, HS256 is usually enough when the secret stays protected. RS256 fits many services, third parties, or an identity provider, which manages sign-ins."
          ]
        },
        {
          "heading": "Choose and protect keys",
          "points": [
            "Use random HS256 secrets of at least 32 bytes or RSA keys of at least 2048 bits. Store signing keys securely; rotate with kid, a header key identifier.",
            "During rotation, accept trusted old verification keys until their tokens expire. Never let an incoming kid choose arbitrary files or remote addresses.",
            "ES256 uses elliptic-curve mathematics, another key-pair method, with smaller keys and signatures than RS256. Choose it when your libraries and services support it.",
            "The code gives a reader the matching public key, then tries another reader. Explicitly allow RS256 instead of trusting the incoming algorithm header."
          ]
        }
      ],
      "terms": [
        {
          "term": "HS256",
          "meaning": "HS256 signs and checks tokens using one shared secret."
        },
        {
          "term": "RS256",
          "meaning": "RS256 signs with a private RSA key and checks with its public key."
        },
        {
          "term": "kid",
          "meaning": "kid identifies which trusted verification key should be used."
        },
        {
          "term": "ES256",
          "meaning": "ES256 is an elliptic-curve signing method with smaller keys and signatures than RS256."
        }
      ],
      "examples": [
        {
          "title": "Matching and unrelated RSA keys",
          "language": "javascript",
          "environment": "node",
          "code": "import { generateKeyPairSync } from 'node:crypto';\nimport jwt from 'jsonwebtoken';\nconst options = { modulusLength: 2048 };\nconst { privateKey, publicKey } = generateKeyPairSync('rsa', options);\nconst wrong = generateKeyPairSync('rsa', options).publicKey;\nconst token = jwt.sign({ sub: 'u1', iat: 1000, exp: 2000 }, privateKey, { algorithm: 'RS256' });\nconsole.log(jwt.decode(token, { complete: true }).header.alg);\nconst checks = { algorithms: ['RS256'], clockTimestamp: 1500 };\nconsole.log(jwt.verify(token, publicKey, checks).sub === 'u1');\ntry {\n  jwt.verify(token, wrong, checks);\n  console.log(true);\n} catch {\n  console.log(false);\n}",
          "walkthrough": [
            "Step 1: Load the RSA key generator to create separate signing and checking keys.",
            "Step 2: Load the token library for RSA signing and verification.",
            "Step 3: Choose 2048-bit RSA keys to meet the library minimum.",
            "Step 4: Generate the matching private and public keys.",
            "Step 5: Generate an unrelated public key for the rejection check.",
            "Step 6: Sign fixed identity and time values using the private key.",
            "Step 7: Read only the header algorithm; decoding alone does not establish trust.",
            "Step 8: Restrict verification to RS256 and use a fixed demonstration clock.",
            "Step 9: Check with the matching public key and print whether the identity matches.",
            "Step 10: Begin the wrong-key check so its expected error can be handled.",
            "Step 11: Try checking the same token with the unrelated public key.",
            "Step 12: Print true only if the unrelated key unexpectedly works.",
            "Step 13: Handle the expected verification error.",
            "Step 14: Print false to show that the unrelated key failed.",
            "Step 15: The output is “RS256”, then “true”, then “false”."
          ],
          "output": "RS256\ntrue\nfalse"
        }
      ],
      "keyPoints": [
        "HS256 verifiers can also sign tokens.",
        "RS256 public-key holders cannot sign tokens.",
        "Use protected random secrets or suitable RSA keys.",
        "Allow expected algorithms and rotate trusted keys."
      ],
      "commonMistakes": [
        "Sharing an HS256 secret with a service gives that service signing power.",
        "Treating a decoded header as trusted lets attacker-controlled data choose security rules.",
        "Keeping private keys in browser code exposes signing power."
      ],
      "links": [
        {
          "title": "JWT introduction (RFC 7519)",
          "url": "https://www.jwt.io/introduction",
          "kind": "article",
          "language": "English",
          "why": "Explains signed tokens and secret versus public-key signing."
        }
      ]
    },
    {
      "topicId": "jwt-access-refresh",
      "summary": "An access token opens protected routes for a short time. A refresh token keeps the login going without asking for the password again.",
      "syntax": [
        {
          "title": "Issue a short access token",
          "language": "javascript",
          "code": "const accessToken = jwt.sign(\n  { sub: user.id, kind: 'access' }, accessSecret,\n  { algorithm: 'HS256', expiresIn: '25m' }\n);",
          "parts": [
            {
              "part": "sub",
              "meaning": "Identifies the user whose access is being granted."
            },
            {
              "part": "kind: 'access'",
              "meaning": "Lets protected routes distinguish access tokens from other token types."
            },
            {
              "part": "accessSecret",
              "meaning": "Comes from a protected environment variable in a real server."
            },
            {
              "part": "expiresIn: '25m'",
              "meaning": "Makes the access token expire after twenty-five minutes."
            }
          ]
        },
        {
          "title": "Keep only a refresh token hash",
          "language": "javascript",
          "code": "const refreshToken = randomBytes(32).toString('hex');\nconst tokenHash = createHash('sha256').update(refreshToken).digest('hex');\nawait sessions.insertOne({ userId: user.id, tokenHash, expiresAt });",
          "parts": [
            {
              "part": "randomBytes(32)",
              "meaning": "Creates thirty-two random bytes that attackers should not be able to guess."
            },
            {
              "part": "tokenHash",
              "meaning": "Stores a one-way fingerprint instead of the working refresh token."
            },
            {
              "part": "expiresAt",
              "meaning": "Sets the server-side deadline for accepting this refresh token."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Two keys for different jobs",
          "points": [
            "An access token is a short pass for protected requests, usually lasting minutes. It avoids sending the password whenever someone opens another page or asks the server for another protected result.",
            "A refresh token is a longer pass used only to obtain new access, rather than reading ordinary protected data. It usually lasts days and needs stronger storage because theft lasts longer.",
            "Think of access as a hotel key card and refresh as the receipt needed to replace it. Keep the receipt away from everyday door readers.",
            "A typical setup gives access twenty-five minutes and refresh seven days; RFC 7519 requires no particular lifetime. Expiry limits stolen access to its remaining lifetime, provided the thief cannot also renew it."
          ]
        },
        {
          "heading": "What each side keeps",
          "points": [
            "The access JWT carries the user identifier, its expiry, and perhaps a role describing allowed actions. Avoid secrets and changing profile details because signed data remains readable to anyone holding the token.",
            "The browser can keep access in memory, meaning a JavaScript variable, or an HttpOnly cookie. HttpOnly prevents page JavaScript from reading that cookie.",
            "Refresh can be an opaque token, meaning a random string without readable user fields. Keep its user identifier and expiry beside its server record, where renewal can look them up safely.",
            "Store only the refresh hash on the server, together with its expiry and session identifier. Keep the original refresh token in an HttpOnly cookie."
          ]
        },
        {
          "heading": "Why the stored hash matters",
          "points": [
            "A token hash is a one-way fingerprint used to compare a presented token with a saved record. The fingerprint itself cannot replace the token.",
            "SHA-256 is a fast hash suitable for long, unpredictable refresh strings. Passwords still need slow password hashing because people choose guessable passwords.",
            "A database leak then exposes fingerprints instead of working refresh passes that someone could immediately present to the renewal route. Generate fresh tokens with node:crypto randomBytes, never counters or predictable user identifiers.",
            "The server must check both the fingerprint and its deadline before issuing access. Removing the record must prevent that refresh token from working again."
          ]
        },
        {
          "heading": "Follow one refresh request",
          "points": [
            "First, a protected route verifies access and rejects expired access. The browser sends its refresh cookie to the refresh route after that expiry response.",
            "The refresh route checks the stored record and expiry, then creates a new access token. Rotation means replacing the refresh token after using it.",
            "Send the new access token and replace the refresh cookie with the new refresh token. Retry the original request once with the new access token.",
            "If refresh fails, clear the local login state and ask for another login. Avoid retry loops that repeatedly send the same rejected refresh token."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "One short token can be enough for a small internal tool where repeated logins are acceptable. A stored server session is another simple choice.",
            "A public website needing long logins often benefits from two tokens when tokens are already required. Public websites can also use ordinary server sessions.",
            "An interview rule is to keep everyday access brief and make renewal removable on the server. Choose lifetimes from the harm theft could cause.",
            "OAuth 2.0, described in RFC 6749, separates API access from renewal. Using that idea in your own login does not implement all of OAuth."
          ]
        },
        {
          "heading": "Read the examples carefully",
          "points": [
            "The first example shows the hotel key expiring while refresh remains valid. Fixed times make both expiry checks easy to repeat without waiting.",
            "The second example trades a random receipt for a new pair and stores only its hash. It deliberately uses a local client without browser cookies.",
            "The third example exposes a bug: a signed refresh token has no expiry and no stored record. Its signature cannot provide expiry or revocation.",
            "Its fix adds a deadline and checks a stored hash before renewal. Cookie transport, password checks, and rotation races are developed in the following topics."
          ]
        }
      ],
      "terms": [
        {
          "term": "access token",
          "meaning": "A short-lived pass sent to protected routes."
        },
        {
          "term": "refresh token",
          "meaning": "A longer-lived pass used to obtain new access tokens."
        },
        {
          "term": "opaque token",
          "meaning": "A random token string that exposes no user fields."
        },
        {
          "term": "token hash",
          "meaning": "A one-way fingerprint stored instead of a working token."
        },
        {
          "term": "rotation",
          "meaning": "Replacing a refresh token whenever it is used."
        },
        {
          "term": "HttpOnly",
          "meaning": "A cookie setting that prevents page JavaScript from reading its value."
        }
      ],
      "examples": [
        {
          "title": "Access expires before refresh",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst app = express(), secret = 'demo-secret-at-least-32-characters-long!';\nconst access = jwt.sign({ sub: 'u1', kind: 'access', iat: 1700000000, exp: 1700001500 }, secret);\nconst refresh = jwt.sign({ sub: 'u1', kind: 'refresh', iat: 1700000000, exp: 1700604800 }, secret);\napp.get('/check', (req, res) => {\n  const valid = token => { try { jwt.verify(token, secret, { algorithms: ['HS256'], clockTimestamp: 1700001600 }); return true; } catch { return false; } };\n  res.json({ access: valid(access), refresh: valid(refresh) });\n});\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nconsole.log(JSON.stringify(await (await fetch(`${base}/check`)).json()));\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Load Express to expose the two lifetime checks through a route.",
            "Step 2: Load the token library for signing and checking both demo passes.",
            "Step 3: Use an obvious demo key; real deployments load a random key from protected configuration.",
            "Step 4: Give the access pass a fixed twenty-five-minute lifetime and an access-only purpose.",
            "Step 5: Give the refresh pass a fixed seven-day lifetime and a separate purpose.",
            "Step 6: Expose one route that compares the lifetimes rather than granting access.",
            "Step 7: Check both signatures and deadlines at the same fixed moment, after access expiry.",
            "Step 8: Return only the validity decisions, keeping both working tokens out of the output.",
            "Step 9: Start a temporary local server for the client call.",
            "Step 10: Read its assigned port to reach the route without printing the port.",
            "Step 11: Print the two decisions from the route response.",
            "Step 12: Close open connections and the server so the program ends.",
            "Step 13: The output is \"{\\\"access\\\":false,\\\"refresh\\\":true}\"."
          ],
          "output": "{\"access\":false,\"refresh\":true}"
        },
        {
          "title": "Exchange a stored refresh receipt",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nimport { randomBytes, createHash } from 'node:crypto';\nconst app = express(); app.use(express.json());\nconst secret = 'demo-secret-at-least-32-characters-long!', now = 1700001600;\nconst hash = value => createHash('sha256').update(value).digest('hex');\nconst oldRefresh = randomBytes(32).toString('hex');\nlet record = { userId: 'u1', tokenHash: hash(oldRefresh), expiresAt: 1700604800 };\napp.post('/refresh', (req, res) => {\n  if (typeof req.body?.refresh !== 'string' || !record || hash(req.body.refresh) !== record.tokenHash || now >= record.expiresAt) return res.sendStatus(401);\n  const nextRefresh = randomBytes(32).toString('hex');\n  const access = jwt.sign({ sub: record.userId, kind: 'access', iat: now, exp: now + 1500 }, secret);\n  record.tokenHash = hash(nextRefresh);\n  res.json({ access, refresh: nextRefresh });\n});\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst response = await fetch(`${base}/refresh`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh: oldRefresh }) });\nconst pair = await response.json();\nconst verified = jwt.verify(pair.access, secret, { algorithms: ['HS256'], clockTimestamp: now });\nconsole.log(response.status, verified.kind === 'access', hash(pair.refresh) === record.tokenHash, pair.refresh !== oldRefresh);\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Load Express for the refresh endpoint.",
            "Step 2: Load JWT signing and verification for the replacement access pass.",
            "Step 3: Load secure random generation and SHA-256 fingerprinting for opaque refresh tokens.",
            "Step 4: Accept a JSON refresh body for this local client demonstration.",
            "Step 5: Choose a visible demo secret and a fixed moment after the old access expiry.",
            "Step 6: Define the fingerprint operation used before storing or comparing refresh values.",
            "Step 7: Create an unpredictable original refresh receipt without printing it.",
            "Step 8: Save its fingerprint, owner, and fixed deadline instead of the receipt itself.",
            "Step 9: Open the endpoint that alone accepts the refresh credential.",
            "Step 10: Reject missing, unknown, replaced, or expired refresh receipts before issuing access.",
            "Step 11: Create the next unpredictable refresh receipt.",
            "Step 12: Issue access for the same owner for another twenty-five minutes.",
            "Step 13: Replace the stored fingerprint, disabling the original refresh receipt.",
            "Step 14: Return the new pair to this local client; browser transport would use a protected refresh cookie.",
            "Step 15: Start a temporary server for the exchange.",
            "Step 16: Read the assigned port for the local client call.",
            "Step 17: Exchange the original refresh receipt through the refresh endpoint.",
            "Step 18: Read the replacement pair without displaying either token.",
            "Step 19: Verify replacement access at the fixed moment with an explicit algorithm list.",
            "Step 20: Print success, access purpose, stored-hash agreement, and whether rotation changed the receipt.",
            "Step 21: Close all connections and the server.",
            "Step 22: The output is \"200 true true true\"."
          ],
          "output": "200 true true true"
        },
        {
          "title": "Bug: an endless untracked refresh token",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nimport { createHash } from 'node:crypto';\nconst app = express(), secret = 'demo-secret-at-least-32-characters-long!';\nconst hash = value => createHash('sha256').update(value).digest('hex');\nconst bad = jwt.sign({ sub: 'u1', kind: 'refresh', iat: 1700000000 }, secret);\nconst good = jwt.sign({ sub: 'u1', kind: 'refresh', iat: 1700000000, exp: 1700604800 }, secret);\nlet storedHash = hash(good);\napp.get('/bug', (req, res) => {\n  const value = jwt.verify(bad, secret, { algorithms: ['HS256'], clockTimestamp: 1800000000 });\n  res.json({ accepted: value.kind === 'refresh' });\n});\napp.get('/fixed', (req, res) => {\n  try {\n    const value = jwt.verify(good, secret, { algorithms: ['HS256'], clockTimestamp: 1700000100 });\n    res.sendStatus(value.kind === 'refresh' && typeof value.exp === 'number' && storedHash === hash(good) ? 200 : 401);\n  } catch { res.sendStatus(401); }\n});\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nconsole.log('bug', (await (await fetch(`${base}/bug`)).json()).accepted);\nconsole.log('fixed', (await fetch(`${base}/fixed`)).status);\nstoredHash = null;\nconsole.log('revoked', (await fetch(`${base}/fixed`)).status);\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Load Express for two contrasting refresh checks.",
            "Step 2: Load JWT signing and verification.",
            "Step 3: Load SHA-256 for the tracked replacement.",
            "Step 4: Create the local API and a deliberately public demo key.",
            "Step 5: Define the refresh fingerprint operation.",
            "Step 6: Create the bug: a refresh JWT without an expiry or a saved refresh record.",
            "Step 7: Create the fix with an explicit seven-day expiry.",
            "Step 8: Track only the fixed token’s hash, so it can be revoked.",
            "Step 9: Open the deliberately faulty demonstration route.",
            "Step 10: Verify far in the future; the library cannot expire a token missing exp.",
            "Step 11: Show that checking purpose alone still accepts the endless credential.",
            "Step 12: Open the corrected demonstration route.",
            "Step 13: Handle verification failures instead of granting renewal after an error.",
            "Step 14: Verify the bounded refresh token at a fixed valid moment.",
            "Step 15: Require the refresh purpose, an expiry, and a matching saved fingerprint.",
            "Step 16: Return 401 if signature or expiry verification fails.",
            "Step 17: Start the temporary local server.",
            "Step 18: Read its assigned port without displaying it.",
            "Step 19: Print the faulty route’s acceptance of the unbounded token.",
            "Step 20: Print successful acceptance while the corrected token is valid and tracked.",
            "Step 21: Remove the saved fingerprint to revoke renewal.",
            "Step 22: Print rejection after revocation even though the signature remains valid.",
            "Step 23: Close the connections and server.",
            "Step 24: The output is \"bug true\\nfixed 200\\nrevoked 401\"."
          ],
          "output": "bug true\nfixed 200\nrevoked 401"
        }
      ],
      "keyPoints": [
        "Access is sent often; refresh is used only for renewal.",
        "A typical choice is twenty-five minutes for access and seven days for refresh.",
        "Store refresh hashes with user identifiers and server-side deadlines.",
        "Keep browser refresh tokens in HttpOnly cookies.",
        "Check stored state as well as signatures and expiry.",
        "Removing refresh state stops renewal, but existing access may survive until expiry."
      ],
      "commonMistakes": [
        "Issuing a refresh token without an expiry leaves renewal open indefinitely.",
        "Keeping no refresh record makes individual refresh revocation impossible.",
        "Accepting refresh tokens on ordinary protected routes defeats their separate purpose."
      ],
      "links": [
        {
          "title": "Refresh Tokens — Auth0 Docs",
          "url": "https://auth0.com/docs/secure/tokens/refresh-tokens",
          "kind": "article",
          "language": "English",
          "why": "Explains why renewal uses a different token from everyday API access."
        }
      ]
    },
    {
      "topicId": "jwt-token-storage",
      "summary": "Token storage determines which browser code can read a login pass. Each storage choice also changes how requests carry that pass.",
      "explanation": [
        {
          "heading": "Who can reach the pass",
          "points": [
            "Think of browser storage as drawers beside a shared desk. Any script running on that website can open the drawers available to JavaScript.",
            "localStorage keeps strings across reloads and browser restarts until removed. It gives convenience, but the stored access or refresh token stays readable by scripts.",
            "sessionStorage keeps strings for one tab during its page session, including reloads. Its shorter lifetime does not prevent scripts in that page from reading tokens.",
            "Cross-site scripting, shortened to XSS, means attacker-controlled JavaScript runs within your website. That code can steal tokens from either storage drawer and send them elsewhere."
          ]
        },
        {
          "heading": "Cookies change the tradeoff",
          "points": [
            "An HttpOnly cookie keeps its token outside document.cookie, the browser property used by page scripts. This blocks direct JavaScript reading of that cookie value.",
            "The browser still attaches matching cookies to requests automatically. Cross-site request forgery, shortened to CSRF, tricks that browser into sending unwanted authenticated requests.",
            "SameSite is a cookie rule limiting when cross-site requests include cookies. Combine it with origin checks or CSRF tokens for requests that change data.",
            "A CSRF token is an extra request value that an attacking website cannot normally obtain. HttpOnly also cannot stop XSS from making requests inside your page."
          ]
        },
        {
          "heading": "Memory and request headers",
          "points": [
            "Keeping access in a variable avoids a lasting browser-storage copy. Reloading the page loses that variable, so startup can request fresh access using refresh.",
            "Memory still belongs to the running page, so XSS can use its requests or reach exposed values. Preventing unsafe script execution remains necessary.",
            "The Authorization: Bearer header explicitly carries a token; bearer means whoever holds it can use it. Cookies instead travel through browser attachment rules.",
            "A common browser design keeps refresh in an HttpOnly cookie and access in memory. Keeping access in another HttpOnly cookie is also possible."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "For a public browser website, prefer HttpOnly cookies with an explicit SameSite setting and Secure in production. Add CSRF protection for changing data.",
            "For a mobile client or third-party API client, use the Authorization header and suitable protected device storage. Browser cookie attachment may not fit those clients.",
            "An interview rule is to choose storage by who can read the token and who sends it. No storage choice replaces preventing XSS."
          ]
        },
        {
          "heading": "What the examples reveal",
          "points": [
            "The first example inspects document.cookie through jsdom, a browser simulator. The locked drawer remains invisible to page JavaScript.",
            "The second example reads both storage drawers, then sends the cookie to a server route. The route receives the cookie despite document.cookie hiding it.",
            "Node fetch can inspect Set-Cookie, unlike browser fetch, and has no automatic cookie jar. The examples explicitly copy cookies into jsdom and subsequent requests."
          ]
        }
      ],
      "terms": [
        {
          "term": "localStorage",
          "meaning": "Browser storage that keeps script-readable strings until they are removed."
        },
        {
          "term": "sessionStorage",
          "meaning": "Script-readable storage tied to one tab and its page session."
        },
        {
          "term": "XSS",
          "meaning": "An attack that runs unwanted JavaScript within your website."
        },
        {
          "term": "CSRF",
          "meaning": "An attack that makes a browser send unwanted authenticated requests."
        },
        {
          "term": "SameSite",
          "meaning": "A cookie setting that limits inclusion on cross-site requests."
        },
        {
          "term": "bearer",
          "meaning": "A token whose holder can use it without another proof."
        }
      ],
      "examples": [
        {
          "title": "A cookie hidden from page JavaScript",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport { JSDOM } from 'jsdom';\nconst app = express();\napp.get('/login', (req, res) => res.cookie('refresh', 'demo-refresh', { httpOnly: true, sameSite: 'lax', maxAge: 60000 }).sendStatus(200));\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst response = await fetch(`${base}/login`);\nconst header = response.headers.get('set-cookie');\nconsole.log(header.replace(/; Expires=[^;]+/i, ''));\nconst page = new JSDOM('', { url: base });\npage.cookieJar.setCookieSync(header, base);\nconsole.log('script can read refresh:', page.window.document.cookie.includes('refresh='));\npage.window.close();\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Load Express to deliver a real Set-Cookie response.",
            "Step 2: Load jsdom to inspect script-visible cookie behavior.",
            "Step 3: Create the cookie-setting API.",
            "Step 4: Set a harmless demo refresh cookie with HttpOnly and SameSite; local HTTP omits Secure only for this demonstration.",
            "Step 5: Start the temporary local server.",
            "Step 6: Read its assigned port to construct the local URL.",
            "Step 7: Fetch the route using Node’s global fetch.",
            "Step 8: Inspect Set-Cookie from Node, which can read this response header unlike browser scripts.",
            "Step 9: Print the header with only its changing Expires value removed.",
            "Step 10: Create a browser-like document at the same site.",
            "Step 11: Import the server cookie through the cookie jar, simulating browser receipt.",
            "Step 12: Print whether document.cookie exposes the protected refresh value.",
            "Step 13: Release the simulated browser resources.",
            "Step 14: Close all connections and the server.",
            "Step 15: The output is \"refresh=demo-refresh; Max-Age=60; Path=/; HttpOnly; SameSite=Lax\\nscript can read refresh: false\"."
          ],
          "output": "refresh=demo-refresh; Max-Age=60; Path=/; HttpOnly; SameSite=Lax\nscript can read refresh: false"
        },
        {
          "title": "Readable drawers and an unreadable cookie",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport cookieParser from 'cookie-parser';\nimport { JSDOM } from 'jsdom';\nconst app = express(); app.use(cookieParser());\napp.get('/login', (req, res) => res.cookie('refresh', 'demo-refresh', { httpOnly: true, sameSite: 'lax', maxAge: 60000 }).sendStatus(200));\napp.get('/check', (req, res) => res.json({ received: req.cookies.refresh === 'demo-refresh' }));\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst page = new JSDOM('', { url: base });\npage.window.localStorage.setItem('access', 'demo-access');\npage.window.sessionStorage.setItem('access', 'demo-access');\nconsole.log('storage readable:', page.window.localStorage.getItem('access') === 'demo-access', page.window.sessionStorage.getItem('access') === 'demo-access');\nconst response = await fetch(`${base}/login`);\nconst header = response.headers.get('set-cookie');\nconsole.log(header.replace(/; Expires=[^;]+/i, ''));\npage.cookieJar.setCookieSync(header, base);\nconsole.log('cookie readable:', page.window.document.cookie.includes('refresh='));\nconst cookie = page.cookieJar.getCookieStringSync(base);\nconst checked = await fetch(`${base}/check`, { headers: { Cookie: cookie } });\nconsole.log('server received:', (await checked.json()).received);\npage.window.close();\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Load Express for cookie delivery and a receiving route.",
            "Step 2: Load cookie-parser to read the cookie arriving at the server.",
            "Step 3: Load jsdom for browser storage and script-visible cookies.",
            "Step 4: Enable reading incoming cookie values.",
            "Step 5: Set a local HTTP demo refresh cookie that page JavaScript cannot read.",
            "Step 6: Report whether a later request carries that same harmless cookie value.",
            "Step 7: Start the local server.",
            "Step 8: Read its assigned port for the local URL.",
            "Step 9: Create a same-site browser-like document.",
            "Step 10: Put a demo access value in persistent script-readable storage.",
            "Step 11: Put the same value in tab-scoped script-readable storage.",
            "Step 12: Print that ordinary page code can read both drawers.",
            "Step 13: Receive the login cookie through Node fetch.",
            "Step 14: Read the header in Node for transfer into the simulated cookie jar.",
            "Step 15: Print stable cookie instructions by removing Expires.",
            "Step 16: Simulate browser receipt of the server’s cookie.",
            "Step 17: Print that document.cookie still cannot read refresh.",
            "Step 18: Read the request cookie through the browser jar rather than page JavaScript.",
            "Step 19: Attach it explicitly because Node fetch does not maintain a browser cookie jar.",
            "Step 20: Print that the server received the protected cookie anyway.",
            "Step 21: Release the simulated page.",
            "Step 22: Close the connections and server.",
            "Step 23: The output is \"storage readable: true true\\nrefresh=demo-refresh; Max-Age=60; Path=/; HttpOnly; SameSite=Lax\\ncookie readable: false\\nserver received: true\"."
          ],
          "output": "storage readable: true true\nrefresh=demo-refresh; Max-Age=60; Path=/; HttpOnly; SameSite=Lax\ncookie readable: false\nserver received: true"
        }
      ],
      "keyPoints": [
        "Both localStorage and sessionStorage expose tokens to page scripts.",
        "HttpOnly blocks direct cookie reading through JavaScript.",
        "Automatic cookie attachment requires CSRF defenses.",
        "Memory loses tokens on reload and still needs XSS protection.",
        "Refresh in HttpOnly cookies and access in memory is a common browser design."
      ],
      "commonMistakes": [
        "Treating sessionStorage as protection against XSS confuses lifetime with access.",
        "Assuming HttpOnly prevents all XSS damage ignores authenticated requests made by injected scripts.",
        "Using cookies without CSRF defenses ignores automatic browser attachment."
      ],
      "links": [
        {
          "title": "Token Storage — Auth0 Docs",
          "url": "https://auth0.com/docs/secure/security-guidance/data-security/token-storage",
          "kind": "article",
          "language": "English",
          "why": "Compares browser memory, storage, and cookie approaches."
        }
      ]
    },
    {
      "topicId": "jwt-cookie-flags",
      "summary": "Cookie flags control who can read a cookie, when it travels, and how long it stays. Express sets these rules in response headers.",
      "syntax": [
        {
          "title": "Set and clear matching cookies",
          "language": "javascript",
          "code": "const options = { httpOnly: true, secure: true, sameSite: 'lax', path: '/auth' };\nres.cookie('refresh', refreshToken, { ...options, maxAge: 7 * 24 * 60 * 60 * 1000 });\nres.clearCookie('refresh', options);",
          "parts": [
            {
              "part": "httpOnly: true",
              "meaning": "Blocks reading the cookie through page JavaScript."
            },
            {
              "part": "secure: true",
              "meaning": "Restricts cookie transmission to HTTPS, apart from browser localhost exceptions."
            },
            {
              "part": "sameSite: 'lax'",
              "meaning": "Limits cross-site attachment while allowing safe top-level navigation."
            },
            {
              "part": "path: '/auth'",
              "meaning": "Sends this cookie only to matching authentication paths."
            },
            {
              "part": "maxAge",
              "meaning": "Express expects this lifetime in milliseconds."
            },
            {
              "part": "res.clearCookie('refresh', options)",
              "meaning": "Clears the same cookie with matching scope and flags, without maxAge or expires."
            }
          ]
        },
        {
          "title": "Read incoming cookies",
          "language": "javascript",
          "code": "app.use(cookieParser());\napp.post(\"/auth/refresh\", (req, res) => {\n  const refreshToken = req.cookies.refresh;\n  // Verify the token and its stored record before issuing access.\n  res.sendStatus(204);\n});",
          "parts": [
            {
              "part": "cookieParser()",
              "meaning": "Reads the incoming Cookie header into req.cookies."
            },
            {
              "part": "req.cookies.refresh",
              "meaning": "Contains an untrusted presented value that still needs authentication checks."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A label the browser carries",
          "points": [
            "A cookie is a name and value the browser stores and sends back on matching requests to that site. Extra settings control that journey.",
            "Think of a cookie as a library card inside an envelope with delivery instructions. The value identifies the pass; flags describe its handling.",
            "Express writes Set-Cookie when res.cookie runs, and the browser decides whether to accept it. Later requests carry the stored name and value in Cookie."
          ]
        },
        {
          "heading": "Reading and secure travel",
          "points": [
            "HttpOnly hides the value from document.cookie, while the browser continues sending it normally. It protects reading, rather than deciding whether the user has permission.",
            "Secure restricts sending to HTTPS, which protects traffic between browser and server. Browsers make localhost exceptions; use HTTPS and Secure for production login cookies.",
            "A reverse proxy is a server forwarding requests to Express, sometimes after handling HTTPS. Configure trust proxy for trusted hops so req.secure reflects that connection.",
            "Setting secure: true on res.cookie writes the flag independently of trust proxy. Trust proxy matters when your code uses the reported protocol to choose behavior."
          ]
        },
        {
          "heading": "Cross-site delivery rules",
          "points": [
            "SameSite Strict excludes cookies from cross-site requests, including arriving through another website link. This can make some entry journeys feel like a fresh login.",
            "SameSite Lax allows safe top-level cross-site navigation, usually a GET opening the website. It normally excludes cross-site fetch requests and form submissions using POST.",
            "Lax is a usual starting choice for browser logins. SameSite None allows cross-site attachment and requires Secure, although browser privacy rules may still block it.",
            "A site follows browser domain and scheme rules, rather than simply meaning one origin. Keep separate CSRF protection where requests change important data."
          ]
        },
        {
          "heading": "Lifetime and scope",
          "points": [
            "Express maxAge gives a lifetime in milliseconds; the resulting Max-Age cookie attribute uses seconds. expires instead supplies an absolute Date for the browser deadline.",
            "Without either lifetime setting, a session cookie usually lasts for the browser session. Browser session restoration can preserve it, so enforce token deadlines server-side.",
            "Path narrows matching request paths; Domain broadens matching hosts when supplied. Omit Domain for a host-only cookie, and never treat Path as access control.",
            "Clearing uses the same cookie name, path, and domain; keep the other set options consistent too. Express 5 ignores maxAge and expires passed to clearCookie."
          ]
        },
        {
          "heading": "Connect flags to the code",
          "points": [
            "The first example prints cookie instructions from res.cookie. Removing Expires leaves its lifetime visible through the stable Max-Age attribute.",
            "The second example uses cookie-parser to read req.cookies, then clears with matching options. Parsing a cookie merely reads its contents; it does not verify login.",
            "The local Node client sends a demo Cookie header explicitly because fetch has no browser cookie jar. Production browsers enforce the cookie flags themselves."
          ]
        }
      ],
      "terms": [
        {
          "term": "cookie",
          "meaning": "A name and value stored by a browser and returned on matching requests."
        },
        {
          "term": "Secure",
          "meaning": "A flag restricting cookie transmission to HTTPS with browser localhost exceptions."
        },
        {
          "term": "maxAge",
          "meaning": "An Express cookie lifetime measured in milliseconds."
        },
        {
          "term": "expires",
          "meaning": "An absolute browser cookie deadline supplied as a Date."
        },
        {
          "term": "reverse proxy",
          "meaning": "A server that forwards incoming requests to another server."
        },
        {
          "term": "host-only cookie",
          "meaning": "A cookie limited to its setting host because Domain was omitted."
        }
      ],
      "examples": [
        {
          "title": "Print cookie delivery instructions",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.get('/login', (req, res) => {\n  res.cookie('refresh', 'demo-refresh', { httpOnly: true, secure: true, sameSite: 'lax', maxAge: 60000, path: '/auth' });\n  res.sendStatus(200);\n});\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst response = await fetch(`${base}/login`);\nconsole.log(response.headers.get('set-cookie').replace(/; Expires=[^;]+/i, ''));\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Load Express to generate the cookie header.",
            "Step 2: Create the small API.",
            "Step 3: Open a route that issues a demo cookie.",
            "Step 4: Set HttpOnly, Secure, SameSite, a sixty-second lifetime, and a narrow authentication path.",
            "Step 5: Finish the response after setting the cookie.",
            "Step 6: Start a server on a temporary assigned port.",
            "Step 7: Read the port to call the server locally.",
            "Step 8: Fetch the response to inspect its header; no browser cookie transmission is simulated here.",
            "Step 9: Print the flags and lifetime, removing the changing Expires date.",
            "Step 10: Close connections and stop the server.",
            "Step 11: The output is \"refresh=demo-refresh; Max-Age=60; Path=/auth; HttpOnly; Secure; SameSite=Lax\"."
          ],
          "output": "refresh=demo-refresh; Max-Age=60; Path=/auth; HttpOnly; Secure; SameSite=Lax"
        },
        {
          "title": "Read a cookie and clear matching scope",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport cookieParser from 'cookie-parser';\nconst app = express(); app.use(cookieParser());\nconst options = { httpOnly: true, secure: true, sameSite: 'lax', path: '/auth' };\napp.get('/login', (req, res) => res.cookie('refresh', 'demo-refresh', { ...options, maxAge: 60000 }).sendStatus(200));\napp.post('/auth/logout', (req, res) => {\n  res.clearCookie('refresh', options);\n  res.json({ read: req.cookies.refresh === 'demo-refresh' });\n});\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst login = await fetch(`${base}/login`);\nconsole.log(login.headers.get('set-cookie').replace(/; Expires=[^;]+/i, ''));\nconst logout = await fetch(`${base}/auth/logout`, { method: 'POST', headers: { Cookie: 'refresh=demo-refresh' } });\nconsole.log(JSON.stringify(await logout.json()));\nconsole.log(logout.headers.get('set-cookie').replace(/; Expires=[^;]+/i, ''));\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Load Express to set and clear the cookie.",
            "Step 2: Load cookie-parser for reading the request cookie.",
            "Step 3: Enable parsing without treating parsing as authentication.",
            "Step 4: Keep shared scope and flags in one object for consistent clearing.",
            "Step 5: Add a lifetime only when setting the cookie.",
            "Step 6: Open a logout route under the matching cookie path.",
            "Step 7: Clear using the original scope and flags, omitting maxAge and expires.",
            "Step 8: Report whether the incoming request carried the demo cookie.",
            "Step 9: Start the temporary server.",
            "Step 10: Read its assigned port for local calls.",
            "Step 11: Call login to obtain the setting header.",
            "Step 12: Print the setting header with Expires removed.",
            "Step 13: Send a demo Cookie header explicitly; Node fetch does not apply browser Secure rules.",
            "Step 14: Print the server’s cookie-reading result.",
            "Step 15: Print the clearing header without its Expires date; this is a header inspection, not a browser deletion simulation.",
            "Step 16: Close all connections and the server.",
            "Step 17: The output is \"refresh=demo-refresh; Max-Age=60; Path=/auth; HttpOnly; Secure; SameSite=Lax\\n{\\\"read\\\":true}\\nrefresh=; Path=/auth; HttpOnly; Secure; SameSite=Lax\"."
          ],
          "output": "refresh=demo-refresh; Max-Age=60; Path=/auth; HttpOnly; Secure; SameSite=Lax\n{\"read\":true}\nrefresh=; Path=/auth; HttpOnly; Secure; SameSite=Lax"
        }
      ],
      "keyPoints": [
        "HttpOnly controls script access; Secure controls transmission.",
        "Set SameSite explicitly and use Secure for production authentication cookies.",
        "SameSite None requires Secure and may still face browser restrictions.",
        "Express maxAge uses milliseconds; Max-Age on the wire uses seconds.",
        "Match cookie scope when clearing, and omit lifetime options.",
        "Cookie expiry does not replace server-side token expiry."
      ],
      "commonMistakes": [
        "Using maxAge: 60 when expecting sixty seconds creates a sixty-millisecond lifetime.",
        "Clearing a cookie with a different path can leave the original cookie in place.",
        "Trusting every proxy allows clients to fake forwarded connection details."
      ],
      "links": [
        {
          "title": "Express 5 Response: res.cookie and res.clearCookie",
          "url": "https://expressjs.com/en/5x/api/response/#res.cookie",
          "kind": "article",
          "language": "English",
          "why": "Shows the cookie options and matching clearing rules beside small examples."
        }
      ]
    },
    {
      "topicId": "jwt-rotation-revocation",
      "summary": "Rotation replaces a refresh token after use. Revocation removes its ability to renew access, such as after logout or a password change.",
      "syntax": [
        {
          "title": "Hash, compare, and remove refresh state",
          "language": "javascript",
          "code": "const presentedHash = createHash('sha256').update(refreshToken).digest('hex');\nconst accepted = presentedHash === session.currentHash && now < session.expiresAt;\nif (accepted) {\n  session.currentHash = createHash('sha256').update(nextRefreshToken).digest('hex');\n}\nsessions.delete(sessionId);",
          "parts": [
            {
              "part": "presentedHash",
              "meaning": "Fingerprints the incoming opaque refresh token before comparing it with saved state."
            },
            {
              "part": "now < session.expiresAt",
              "meaning": "Rejects refresh attempts at or beyond the server deadline."
            },
            {
              "part": "nextRefreshToken",
              "meaning": "Must be a newly generated unpredictable value before its hash replaces the old one."
            },
            {
              "part": "sessions.delete(sessionId)",
              "meaning": "Revokes the session, for example during a separate logout operation."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Replace tickets",
          "points": [
            "Imagine exchanging a numbered cloakroom ticket for a replacement whenever you visit. The previous ticket should stop working after a successful exchange completes.",
            "Rotation applies that rule to refresh tokens: each successful refresh creates a new access token and a new refresh token. The client replaces its previous refresh token.",
            "Revocation means refusing further renewal by deleting or changing saved refresh state. Logging out and changing a password are common reasons to revoke sessions."
          ]
        },
        {
          "heading": "Server comparisons",
          "points": [
            "The server saves the current refresh hash, user identifier, session identifier, and expiry. The client keeps the original refresh token, usually in its protected cookie.",
            "Hash the presented opaque token with SHA-256 from node:crypto and compare it with saved state. A signature alone cannot tell whether rotation already replaced a token.",
            "Make checking and replacing one indivisible database operation when requests can overlap. Otherwise two requests could both accept the same current hash and create competing replacements.",
            "The first example keeps a hash in a variable instead of a database. Its numbered ticket works once, and the next use is refused."
          ]
        },
        {
          "heading": "Recognize old-token reuse",
          "points": [
            "Reuse means presenting a refresh token that was already exchanged. It signals possible theft, although overlapping requests or retries can produce the same symptom.",
            "A token family is the chain of replacements descended from one login. A stronger design revokes that whole family when suspicious reuse is detected.",
            "Keep enough used-token records or identifiers to recognize family reuse reliably. A simple design may only reject a mismatch without knowing its full history.",
            "After family revocation, require another login before issuing new access. Previously issued access can remain valid until expiry unless protected routes also check revocation state."
          ]
        },
        {
          "heading": "Allow a tightly bounded overlap",
          "points": [
            "A grace window is a brief allowance for the previous token after rotation. Two tabs or a delayed response can otherwise log someone out accidentally.",
            "A short window, such as thirty seconds, can accept a known previous token. Keep the deadline fixed and never extend it whenever that token returns.",
            "Grace handling must avoid creating competing replacement chains; coordinate refresh calls or design consistent retry responses. Accepting old tokens briefly also gives thieves that same allowance.",
            "The second example accepts the previous token inside the window without rotating again. It reports decisions only; a complete route must define its retry response."
          ]
        },
        {
          "heading": "Read revocation results",
          "points": [
            "Enforce expiry and grace deadlines with server time. The examples pass fixed seconds to inspect boundaries without waiting.",
            "The second example refuses the old token once its grace deadline passes. Deleting the record then refuses even the latest refresh token after logout.",
            "Save session records durably for restarts and share them between servers. A variable demonstrates only one running process."
          ]
        }
      ],
      "terms": [
        {
          "term": "revocation",
          "meaning": "Removing a token session’s ability to obtain further access."
        },
        {
          "term": "reuse",
          "meaning": "Presenting a refresh token that has already been exchanged."
        },
        {
          "term": "token family",
          "meaning": "The chain of refresh token replacements originating from one login."
        },
        {
          "term": "grace window",
          "meaning": "A fixed short period allowing a known previous refresh token."
        }
      ],
      "examples": [
        {
          "title": "One successful refresh and one rejected reuse",
          "language": "javascript",
          "environment": "node",
          "code": "import { randomBytes, createHash } from 'node:crypto';\nconst hash = value => createHash('sha256').update(value).digest('hex');\nconst oldToken = randomBytes(32).toString('hex');\nlet currentHash = hash(oldToken);\nconst expiresAt = 1700604800;\nfunction refresh(token, now) {\n  if (now >= expiresAt || hash(token) !== currentHash) return false;\n  const nextToken = randomBytes(32).toString('hex');\n  currentHash = hash(nextToken);\n  return true;\n}\nconsole.log('first refresh:', refresh(oldToken, 1700000100));\nconsole.log('old token reused:', refresh(oldToken, 1700000101));",
          "walkthrough": [
            "Step 1: Load secure randomness and SHA-256 fingerprinting.",
            "Step 2: Define fingerprinting for opaque refresh strings.",
            "Step 3: Create the original unpredictable ticket.",
            "Step 4: Keep only its fingerprint as the currently accepted value.",
            "Step 5: Give the session a fixed seven-day deadline.",
            "Step 6: Accept an explicit clock so the demonstration needs no real waiting.",
            "Step 7: Refuse expired or replaced tickets before changing state.",
            "Step 8: Create a different refresh ticket for a successful exchange.",
            "Step 9: Replace the stored fingerprint so the old ticket stops working.",
            "Step 10: Report acceptance only; this small example does not return the replacement to a client.",
            "Step 11: Print acceptance of the first exchange.",
            "Step 12: Print rejection of the already-used ticket.",
            "Step 13: The output is \"first refresh: true\\nold token reused: false\"."
          ],
          "output": "first refresh: true\nold token reused: false"
        },
        {
          "title": "Grace window followed by logout",
          "language": "javascript",
          "environment": "node",
          "code": "import { randomBytes, createHash } from 'node:crypto';\nconst hash = value => createHash('sha256').update(value).digest('hex');\nconst first = randomBytes(32).toString('hex');\nlet record = { currentHash: hash(first), previousHash: null, graceUntil: 0, expiresAt: 1700604800 };\nfunction refresh(token, now) {\n  if (!record || now >= record.expiresAt) return { status: 'refused' };\n  const presented = hash(token);\n  if (presented === record.previousHash && now < record.graceUntil) return { status: 'grace' };\n  if (presented !== record.currentHash) return { status: 'refused' };\n  const next = randomBytes(32).toString('hex');\n  record.previousHash = record.currentHash; record.graceUntil = now + 30;\n  record.currentHash = hash(next);\n  return { status: 'rotated', next };\n}\nconst result = refresh(first, 1700000100);\nconsole.log('first:', result.status);\nconsole.log('overlap:', refresh(first, 1700000110).status);\nconsole.log('after window:', refresh(first, 1700000131).status);\nrecord = null;\nconsole.log('after logout:', refresh(result.next, 1700000132).status);",
          "walkthrough": [
            "Step 1: Load secure token generation and hash comparison tools.",
            "Step 2: Define the fingerprint operation for opaque tokens.",
            "Step 3: Generate the initial ticket without printing it.",
            "Step 4: Store current and previous fingerprints with grace and absolute expiry deadlines.",
            "Step 5: Take an explicit clock value for deterministic boundary checks.",
            "Step 6: Refuse deleted or expired sessions.",
            "Step 7: Fingerprint the presented value before comparing saved state.",
            "Step 8: Recognize a previous ticket during the fixed overlap window without rotating again.",
            "Step 9: Refuse mismatches outside the grace path; this simple example does not revoke a whole family.",
            "Step 10: Create the next unpredictable ticket for the current-token path.",
            "Step 11: Remember the previous fingerprint and set a thirty-second deadline once.",
            "Step 12: Replace the current fingerprint with the new ticket’s fingerprint.",
            "Step 13: Return the replacement only on the rotation path; grace reports a decision without a response credential.",
            "Step 14: Exchange the original ticket at a fixed moment.",
            "Step 15: Print that the first exchange rotated the ticket.",
            "Step 16: Print acceptance of a known previous ticket inside the overlap window.",
            "Step 17: Print rejection after that window ends.",
            "Step 18: Delete the session record to represent logout.",
            "Step 19: Print refusal of the newest ticket after logout.",
            "Step 20: The output is \"first: rotated\\noverlap: grace\\nafter window: refused\\nafter logout: refused\"."
          ],
          "output": "first: rotated\noverlap: grace\nafter window: refused\nafter logout: refused"
        }
      ],
      "keyPoints": [
        "Rotate the refresh token after each successful exchange.",
        "Save hashes and expiry rather than working refresh values.",
        "Replace refresh state atomically when requests can overlap.",
        "Reuse can signal theft; family revocation limits further renewal.",
        "Grace windows help retries but briefly accept old credentials.",
        "Refresh revocation alone does not invalidate every existing access token."
      ],
      "commonMistakes": [
        "Saving every replacement without disabling its predecessor allows unlimited old-token reuse.",
        "Extending the grace deadline on every retry can keep an old token usable indefinitely.",
        "Assuming every mismatch proves theft ignores concurrent refresh requests."
      ],
      "links": [
        {
          "title": "Refresh Token Rotation — Auth0 Docs",
          "url": "https://auth0.com/docs/secure/tokens/refresh-tokens/refresh-token-rotation",
          "kind": "article",
          "language": "English",
          "why": "Explains replacement chains and why suspicious reuse can revoke a whole family."
        }
      ]
    },
    {
      "topicId": "jwt-logout",
      "summary": "Logout removes your browser’s credentials and stops future refreshes. A copied access token can still work until expiry unless the server checks revocation.",
      "syntax": [
        {
          "title": "Clear cookies and remove the refresh record",
          "language": "javascript",
          "code": "app.post('/logout', async (req, res) => {\n  await refreshStore.delete(req.cookies.refresh);\n  res.clearCookie('access', cookieOptions);\n  res.clearCookie('refresh', cookieOptions);\n  res.sendStatus(204);\n});",
          "parts": [
            {
              "part": "refreshStore.delete(req.cookies.refresh)",
              "meaning": "Remove the matching server record so this refresh token cannot be used again."
            },
            {
              "part": "cookieOptions",
              "meaning": "Match the original cookie scope and flags, leaving out maxAge and expires."
            },
            {
              "part": "res.clearCookie('access', cookieOptions)",
              "meaning": "Ask the browser to remove its access cookie."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Remove the next entry",
          "points": [
            "Logout resembles returning a hotel key while a copied key still opens the door. A signed access token cannot be recalled from whoever copied it.",
            "Clear the client access and refresh cookies, using their original scope. Also delete the stored refresh token, which otherwise lets its holder request new access tokens.",
            "Without extra server checks, the copied access token stays valid until its expiry. A very short lifetime limits this remaining access to a small window.",
            "The code returns the browser key and deletes its renewal record. It deliberately tries the copied access token afterward to show why logout has limits."
          ]
        },
        {
          "heading": "Stop access sooner",
          "points": [
            "A deny list stores rejected token identifiers, called jti values, until expiry. Checking it on every request removes the benefit of checking tokens without shared storage.",
            "For logout everywhere, increase a token version, a number stored on the user. Compare each token’s version with the current stored number on every request.",
            "After a password change, revoke existing refresh records and update the user’s token version. This also blocks older access tokens wherever version checking is enforced.",
            "Protect logout from CSRF, an attack that makes a browser send unwanted authenticated requests. Removing cookies alone cannot remove credentials already stolen elsewhere."
          ]
        }
      ],
      "terms": [
        {
          "term": "deny list",
          "meaning": "A deny list records tokens the server rejects before their expiry."
        },
        {
          "term": "jti",
          "meaning": "jti is a JWT field that identifies an individual token."
        },
        {
          "term": "token version",
          "meaning": "A token version is a user number compared with the number inside each token."
        },
        {
          "term": "CSRF",
          "meaning": "CSRF tricks a browser into sending an unwanted request with its existing credentials."
        }
      ],
      "examples": [
        {
          "title": "Logout stops renewal, not a copied access token",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport cookieParser from 'cookie-parser';\nimport jwt from 'jsonwebtoken';\nconst app = express(); app.use(cookieParser());\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst access = jwt.sign({ sub: 'u1', iat: 1000, exp: 1600 }, secret);\nconst refreshes = new Set(['demo-refresh']);\napp.get('/private', (req, res) => {\n  try { jwt.verify(req.cookies.access, secret, { algorithms: ['HS256'], clockTimestamp: 1500 }); res.sendStatus(200); }\n  catch { res.sendStatus(401); }\n});\napp.post('/refresh', (req, res) => res.sendStatus(refreshes.has(req.cookies.refresh) ? 200 : 401));\napp.post('/logout', (req, res) => {\n  refreshes.delete(req.cookies.refresh);\n  res.clearCookie('access', { path: '/' }); res.clearCookie('refresh', { path: '/' }); res.sendStatus(204);\n});\nconst server = app.listen(0); const base = 'http://127.0.0.1:' + server.address().port;\nconst headers = { Cookie: 'access=' + access + '; refresh=demo-refresh' };\nconsole.log((await fetch(base + '/private', { headers })).status);\nconsole.log((await fetch(base + '/refresh', { method: 'POST', headers })).status);\nconst logout = await fetch(base + '/logout', { method: 'POST', headers }); console.log(logout.status);\nconsole.log(logout.headers.getSetCookie().length === 2);\nconsole.log((await fetch(base + '/private')).status, (await fetch(base + '/private', { headers })).status);\nconsole.log((await fetch(base + '/refresh', { method: 'POST', headers })).status);\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Load Express for the logout and protected routes.",
            "Step 2: Load cookie parsing so the routes can read the demonstration credentials.",
            "Step 3: Load token verification for the protected route.",
            "Step 4: Create the server and enable cookie parsing.",
            "Step 5: Use an obvious demonstration secret rather than a real signing key.",
            "Step 6: Create a fixed access token that remains valid at the demonstration clock.",
            "Step 7: Store one refresh record in memory; real deployments need durable storage.",
            "Step 8: Define a protected route to test access before and after logout.",
            "Step 9: Verify the access cookie with a fixed clock and return success when valid.",
            "Step 10: Return 401 when the access cookie is missing or invalid.",
            "Step 11: Model renewal eligibility by checking the stored refresh record.",
            "Step 12: Define a POST logout route; production cookie routes also need CSRF protection.",
            "Step 13: Remove the refresh record so renewal stops.",
            "Step 14: Clear both cookies with matching paths and return 204.",
            "Step 15: Start on an available port and keep its address out of printed results.",
            "Step 16: Keep a copy of the credentials to simulate theft before logout.",
            "Step 17: Print protected access before logout.",
            "Step 18: Print renewal eligibility before logout.",
            "Step 19: Perform logout and print its status.",
            "Step 20: Print whether both cookie-clearing headers were sent.",
            "Step 21: Compare a request without cookies with a request using the copied access token.",
            "Step 22: Print renewal failure using the copied refresh token.",
            "Step 23: Close live connections and stop the server so the program ends.",
            "Step 24: The output is “200”, then “200”, then “204”, then “true”, then “401 200”, then “401”."
          ],
          "output": "200\n200\n204\ntrue\n401 200\n401"
        }
      ],
      "keyPoints": [
        "Clear both cookies and revoke server refresh records.",
        "Copied access tokens survive logout until expiry without server checks.",
        "Deny lists and token versions need request-time storage checks.",
        "Password changes should revoke refresh sessions and older access."
      ],
      "commonMistakes": [
        "Deleting only browser state leaves stolen refresh tokens usable.",
        "Expecting fetch in Node to manage a browser cookie jar hides what the example tests.",
        "Changing a token version without checking it does not invalidate anything."
      ],
      "links": [
        {
          "title": "OWASP JSON Web Token Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Read the revocation and deny-list sections for logout limits."
        }
      ]
    },
    {
      "topicId": "jwt-reuse-detection-jwks",
      "summary": "Refresh token reuse detection helps contain stolen tokens. Key rotation lets signing keys change while existing tokens remain verifiable.",
      "syntax": [
        {
          "title": "Select a public key using the token header",
          "language": "javascript",
          "code": "const header = { kid: \"fake-key-id\" };\nconst jwks = { keys: [{ kid: \"fake-key-id\", publicKey: \"FAKE-KEY\" }] };\nconst key = jwks.keys.find(item => item.kid === header.kid);",
          "parts": [
            {
              "part": "kid",
              "meaning": "This key identifier selects a candidate key; it does not establish trust."
            },
            {
              "part": "jwks.keys",
              "meaning": "This array represents a previously trusted key set."
            },
            {
              "part": "find",
              "meaning": "Look for the matching identifier, then verify the signature separately."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Spot a reused refresh token",
          "points": [
            "A token family means refresh tokens descended from one sign-in, like replacement tickets belonging to one booking.",
            "Each successful refresh issues a new refresh token and invalidates the old one. Keep evidence of used tokens until detection ends.",
            "Reusing an old token suggests theft: revoke the whole family, reject its descendants, and require another sign-in.",
            "A grace window, a short overlap allowance, can handle simultaneous requests from two tabs but needs careful limits to preserve detection."
          ]
        },
        {
          "heading": "Choose the right signing key",
          "points": [
            "A kid, or key identifier, names a signing key in the token header. Select its matching public key, then verify the signature.",
            "A JWKS, JSON Web Key Set, is a JSON document of public keys at a well-known URL. Cache it; re-fetch for unknown identifiers.",
            "Keep old public keys until their tokens expire. For HS256, keep a protected list of shared signing secrets during rotation instead.",
            "Trust configured key sources, constrain unknown-key fetches, and reject unresolved keys. The example revokes one booking's replacement tickets and selects a fake key."
          ]
        }
      ],
      "terms": [
        {
          "term": "token family",
          "meaning": "Refresh tokens descended from the same sign-in form a group that can be revoked together."
        },
        {
          "term": "grace window",
          "meaning": "A brief overlap allowance handles closely timed refresh requests under a carefully limited policy."
        },
        {
          "term": "kid",
          "meaning": "A token header field identifies the candidate signing key."
        },
        {
          "term": "JWKS",
          "meaning": "A JSON Web Key Set contains public keys used to verify signatures."
        }
      ],
      "examples": [
        {
          "title": "Revoke a family and select a fake key",
          "language": "javascript",
          "environment": "node",
          "code": "// Models one family and key lookup; no signatures, persistence, or concurrency.\nconst family = { current: \"fake-old\", revoked: false };\nconst used = new Set();\nfunction refresh(token) {\n  if (family.revoked) return \"sign in again\";\n  if (used.has(token)) { family.revoked = true; return \"reuse: family revoked\"; }\n  if (token !== family.current) return \"invalid token\";\n  used.add(token);\n  family.current = \"fake-next\";\n  return \"rotated: fake-next\";\n}\nconsole.log(refresh(\"fake-old\"));\nconsole.log(refresh(\"fake-old\"));\nconst jwks = { keys: [{ kid: \"fake-k1\", publicKey: \"FAKE-PUBLIC-KEY\" }] }, header = { kid: \"fake-k1\" };\nconsole.log(jwks.keys.find(key => key.kid === header.kid).publicKey);",
          "walkthrough": [
            "Step 1: Explain that this small model omits signature checks, durable storage, and simultaneous requests.",
            "Step 2: Create one family with a fake current token and an active status.",
            "Step 3: Keep a record of tokens already exchanged so reuse remains detectable.",
            "Step 4: Define a helper that processes one supplied refresh token.",
            "Step 5: Reject requests after the family has been revoked.",
            "Step 6: Recognize a used token, revoke its family, and report reuse.",
            "Step 7: Reject an unrecognized token without changing the family.",
            "Step 8: Remember the successfully exchanged token for later reuse detection.",
            "Step 9: Replace the old token with the next fake token.",
            "Step 10: Return the successful rotation message.",
            "Step 11: Exchange the original fake token and print the rotation message.",
            "Step 12: Exchange that token again and print the family revocation message.",
            "Step 13: Create a fixed fake key set and a token header identifying its candidate key.",
            "Step 14: Select the fake key using the header identifier and print its placeholder value.",
            "Step 15: Expected output is \"rotated: fake-next\\nreuse: family revoked\\nFAKE-PUBLIC-KEY\"."
          ],
          "output": "rotated: fake-next\nreuse: family revoked\nFAKE-PUBLIC-KEY"
        }
      ],
      "keyPoints": [
        "Each successful refresh invalidates the previous refresh token.",
        "Detect reuse using retained token history.",
        "Revoke the affected family after detected reuse.",
        "Select a trusted public key by kid, then verify the signature.",
        "Cache JWKS and retain old verification keys until old tokens expire."
      ],
      "commonMistakes": [
        "Deleting all evidence of used refresh tokens prevents reuse detection.",
        "Treating a matching kid as proof of a valid signature skips authentication.",
        "Publishing HS256 secrets in a public key set exposes signing authority."
      ],
      "links": [
        {
          "title": "JSON Web Key specification",
          "url": "https://www.rfc-editor.org/rfc/rfc7517.html",
          "kind": "article",
          "language": "English",
          "why": "The key-set examples show how public keys and identifiers fit together."
        }
      ]
    },
    {
      "topicId": "jwt-login-route",
      "summary": "The login route checks submitted credentials before issuing access and refresh tokens. It returns safe user fields and avoids revealing which credential was wrong.",
      "syntax": [
        {
          "title": "Check a password without an early missing-user exit",
          "language": "javascript",
          "code": "async function checkCredentials(req, res) {\n  const { email, password } = req.body;\n  const user = users.get(email);\n  const matches = await bcrypt.compare(password, user?.passwordHash ?? dummyHash);\n  if (!user || !matches) {\n    return res.status(401).json({ message: 'Invalid credentials' });\n  }\n  // Issue tokens only after successful checks.\n}",
          "parts": [
            {
              "part": "dummyHash",
              "meaning": "A valid precomputed bcrypt hash using the same work factor as real stored hashes."
            },
            {
              "part": "bcrypt.compare",
              "meaning": "Checks the submitted password while also doing work when the user is missing."
            },
            {
              "part": "res.status(401).json({ message: 'Invalid credentials' })",
              "meaning": "Uses the same status and message for either incorrect credential."
            }
          ]
        },
        {
          "title": "Issue tokens after successful checks",
          "language": "javascript",
          "code": "const accessToken = jwt.sign({ sub: user.id, kind: 'access' }, accessSecret, { expiresIn: '25m' });\nconst refreshToken = randomBytes(32).toString('hex');\nconst tokenHash = createHash('sha256').update(refreshToken).digest('hex');\nawait sessions.insertOne({ userId: user.id, tokenHash, expiresAt });\nres.cookie('refresh', refreshToken, cookieOptions);\nres.status(200).json({ accessToken, user: { id: user.id } });",
          "parts": [
            {
              "part": "expiresIn: '25m'",
              "meaning": "Limits the issued access token to twenty-five minutes."
            },
            {
              "part": "sessions.insertOne",
              "meaning": "Saves refresh state before the client receives the replacement pass."
            },
            {
              "part": "cookieOptions",
              "meaning": "Includes HttpOnly, Secure, SameSite, suitable path, and a bounded browser lifetime."
            },
            {
              "part": "user: { id: user.id }",
              "meaning": "Selects safe fields explicitly instead of exposing the stored password hash."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Check before giving out passes",
          "points": [
            "Treat login like a reception desk that checks someone before handing over room keys. The check belongs before every step that creates a usable login.",
            "POST /login first validates the request body with Zod, then finds the user by email. Invalid input receives 400 before password checking or token creation.",
            "Use the stored bcrypt hash with bcrypt.compare to check the submitted password. Never log the password, and never include its hash in a response."
          ]
        },
        {
          "heading": "Give one answer for failed credentials",
          "points": [
            "A wrong email and a wrong password both receive 401 with the same message. Otherwise someone can discover which email addresses belong to existing accounts.",
            "User enumeration means discovering existing accounts through different responses or response times. The first example asks both wrong questions and prints the identical replies.",
            "When the user is missing, still compare against a precomputed dummy bcrypt hash. This makes password-checking work similar without promising exactly identical response times.",
            "The dummy hash should use the same work factor as real hashes and exist before requests arrive. Avoid generating another hash on each failed request."
          ]
        },
        {
          "heading": "Create and save the new login",
          "points": [
            "After a successful comparison, sign access with the user identifier and a short expiry. Use separate validation rules so refresh credentials cannot substitute for access.",
            "Create a fresh unpredictable refresh string and save only its hash, user identifier, and deadline. Save that record before answering with credentials the server must recognize.",
            "A refresh token can also be signed, but an opaque random string avoids unnecessary readable fields. The server still needs saved refresh state for revocation.",
            "Return 200 and choose safe user fields explicitly, such as the identifier and display name. Keep access in the response or an appropriate protected cookie."
          ]
        },
        {
          "heading": "Deliver cookies with boundaries",
          "points": [
            "Set the refresh cookie with HttpOnly, SameSite, an appropriate path, and a bounded lifetime. Use Secure over HTTPS in production and protect login against CSRF too.",
            "The second example issues access in an HttpOnly cookie as another valid browser arrangement. Both cookies use Secure; the Node client only inspects response headers.",
            "Use a separate refresh record for each device when independent logout matters. A Map entry per user demonstrates one current session and replaces previous login state."
          ]
        },
        {
          "heading": "Read the example limits",
          "points": [
            "Both examples use bcrypt cost four only to keep the demonstration quick. Choose a suitably slower production cost through measurement; ten to twelve is common.",
            "The realistic example returns 400, 401, 401, then 200 across four requests. Its final checks confirm saved refresh state, two cookies, and no returned password hash.",
            "The reception check finishes before handing out either key. Production also needs login rate limits, HTTPS, persistent storage, and protected signing keys."
          ]
        }
      ],
      "terms": [
        {
          "term": "credentials",
          "meaning": "The submitted information used to prove a login, such as an email and password."
        },
        {
          "term": "user enumeration",
          "meaning": "Discovering which accounts exist from differing responses or response times."
        },
        {
          "term": "dummy hash",
          "meaning": "A precomputed password hash used for comparable work when no user exists."
        }
      ],
      "examples": [
        {
          "title": "Both incorrect credentials get the same reply",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport bcrypt from 'bcryptjs';\nconst app = express(); app.use(express.json());\nconst dummyHash = await bcrypt.hash('demo-unused-password', 4);\nconst users = new Map([['reader@example.com', { passwordHash: await bcrypt.hash('demo-password', 4) }]]);\napp.post('/login', async (req, res) => {\n  const user = users.get(req.body.email), matches = await bcrypt.compare(req.body.password, user?.passwordHash ?? dummyHash);\n  res.status(user && matches ? 200 : 401).json({ message: user && matches ? 'Signed in' : 'Invalid credentials' });\n});\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nfor (const email of ['missing@example.com', 'reader@example.com']) { const response = await fetch(`${base}/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password: 'wrong' }) }); console.log(response.status, (await response.json()).message); }\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Load Express for the focused credential-failure comparison.",
            "Step 2: Load bcryptjs to compare submitted passwords safely.",
            "Step 3: Accept JSON for the two deliberately well-formed requests.",
            "Step 4: Precompute a valid dummy hash with a demo-only low cost.",
            "Step 5: Keep one real user hash in memory with the same cost.",
            "Step 6: Open the focused login route; full validation and issuance follow in the next example.",
            "Step 7: Run bcrypt even when the email is missing by selecting the dummy hash.",
            "Step 8: Use the same failure status and message for either incorrect credential.",
            "Step 9: Start a temporary server.",
            "Step 10: Read its assigned port without printing it.",
            "Step 11: Send an unknown email and then a known email with a wrong password, printing each reply.",
            "Step 12: Close all connections and the server.",
            "Step 13: The output is \"401 Invalid credentials\\n401 Invalid credentials\"."
          ],
          "output": "401 Invalid credentials\n401 Invalid credentials"
        },
        {
          "title": "Validate, compare, store, and issue safe cookies",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport bcrypt from 'bcryptjs'; import jwt from 'jsonwebtoken';\nimport { randomBytes, createHash } from 'node:crypto'; import { z } from 'zod';\nconst app = express(); app.use(express.json());\nconst schema = z.object({ email: z.email(), password: z.string().min(1).refine(value => Buffer.byteLength(value, 'utf8') <= 72) });\nconst users = new Map([['reader@example.com', { id: 'u1', name: 'Reader', passwordHash: await bcrypt.hash('demo-password', 4) }]]);\nconst dummyHash = await bcrypt.hash('demo-unused-password', 4), sessions = new Map();\nconst now = 1700000000, secret = 'demo-secret-at-least-32-characters-long!';\nconst options = { httpOnly: true, secure: true, sameSite: 'lax', path: '/' };\napp.post('/login', async (req, res) => {\n  const parsed = schema.safeParse(req.body); if (!parsed.success) return res.status(400).json({ message: 'Invalid input' });\n  const user = users.get(parsed.data.email);\n  const matches = await bcrypt.compare(parsed.data.password, user?.passwordHash ?? dummyHash);\n  if (!user || !matches) return res.status(401).json({ message: 'Invalid credentials' });\n  const access = jwt.sign({ sub: user.id, kind: 'access', iat: now, exp: now + 1500 }, secret);\n  const refresh = randomBytes(32).toString('hex');\n  sessions.set(user.id, { tokenHash: createHash('sha256').update(refresh).digest('hex'), expiresAt: now + 604800 });\n  res.cookie('access', access, { ...options, maxAge: 1500000 }); res.cookie('refresh', refresh, { ...options, path: '/auth', maxAge: 604800000 });\n  res.status(200).json({ user: { id: user.id, name: user.name } });\n});\nconst server = app.listen(0);\nconst base = `http://127.0.0.1:${server.address().port}`;\nfor (const body of [{}, { email: 'missing@example.com', password: 'wrong' }, { email: 'reader@example.com', password: 'wrong' }, { email: 'reader@example.com', password: 'demo-password' }]) {\n  const response = await fetch(`${base}/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });\n  const data = await response.json(); console.log(response.status, JSON.stringify(data));\n  if (response.ok) console.log('stored:', sessions.has('u1'), 'cookies:', response.headers.getSetCookie().length, 'hash returned:', Object.hasOwn(data.user, 'passwordHash'));\n}\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Load Express for the complete login sequence.",
            "Step 2: Load bcryptjs for password comparison and jsonwebtoken for access issuance.",
            "Step 3: Load random generation, refresh hashing, and Zod validation.",
            "Step 4: Read incoming login bodies as JSON.",
            "Step 5: Validate email and password shape, including bcrypt’s seventy-two-byte limit.",
            "Step 6: Keep one user and its demo-cost password hash in an in-memory Map.",
            "Step 7: Precompute a matching-cost dummy hash and prepare saved refresh sessions.",
            "Step 8: Use fixed token times and an obvious demo signing key.",
            "Step 9: Define production-style cookie reading and delivery flags.",
            "Step 10: Open the login endpoint.",
            "Step 11: Return 400 for invalid input before looking up an account.",
            "Step 12: Find the account by its validated email.",
            "Step 13: Always compare a password, substituting the dummy hash for a missing account.",
            "Step 14: Return an identical 401 response for either incorrect credential.",
            "Step 15: Sign twenty-five-minute access with only the identifier, purpose, and timestamps.",
            "Step 16: Generate an unpredictable opaque refresh token.",
            "Step 17: Store only its fingerprint and seven-day deadline for this user’s single demo session.",
            "Step 18: Set bounded protected cookies for access and refresh, narrowing refresh to authentication routes.",
            "Step 19: Return only explicitly selected safe user fields with 200.",
            "Step 20: Start a temporary server.",
            "Step 21: Read its assigned port for the local requests.",
            "Step 22: Prepare invalid input, unknown email, incorrect password, and correct credentials in that order.",
            "Step 23: Send each request through the global fetch.",
            "Step 24: Print each status and safe response body.",
            "Step 25: After success, print that refresh state exists, two cookies were issued, and no password hash was returned.",
            "Step 26: Close all connections and the server.",
            "Step 27: The output is \"400 {\\\"message\\\":\\\"Invalid input\\\"}\\n401 {\\\"message\\\":\\\"Invalid credentials\\\"}\\n401 {\\\"message\\\":\\\"Invalid credentials\\\"}\\n200 {\\\"user\\\":{\\\"id\\\":\\\"u1\\\",\\\"name\\\":\\\"Reader\\\"}}\\nstored: true cookies: 2 hash returned: false\"."
          ],
          "output": "400 {\"message\":\"Invalid input\"}\n401 {\"message\":\"Invalid credentials\"}\n401 {\"message\":\"Invalid credentials\"}\n200 {\"user\":{\"id\":\"u1\",\"name\":\"Reader\"}}\nstored: true cookies: 2 hash returned: false"
        }
      ],
      "keyPoints": [
        "Validate first; malformed login input receives 400.",
        "Return the same 401 message for unknown email and incorrect password.",
        "Perform a dummy password comparison when the user is missing.",
        "Issue credentials only after a successful password comparison.",
        "Save refresh hashes and expiry before returning login credentials.",
        "Return explicit safe user fields and never log passwords."
      ],
      "commonMistakes": [
        "Returning a distinct unknown-email message reveals which users exist.",
        "Skipping bcrypt for missing users creates an avoidable timing difference.",
        "Returning the entire user record can expose the password hash.",
        "Writing plaintext passwords into request logs leaks credentials."
      ],
      "links": [
        {
          "title": "Authentication Cheat Sheet — OWASP",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Explains safe password checks and consistent login failure responses."
        }
      ]
    },
    {
      "topicId": "jwt-auth-middleware",
      "summary": "Auth middleware checks a token before a protected route runs. It gives later handlers a verified user or stops the request with 401.",
      "syntax": [
        {
          "title": "Verify before continuing",
          "language": "javascript",
          "code": "function authenticate(req, res, next) {\n  const token = req.get('Authorization')?.match(/^Bearer ([^\\s]+)$/i)?.[1];\n  if (!token) return res.status(401).json({ error: 'missing_token' });\n  try {\n    const data = jwt.verify(token, secret, { algorithms: ['HS256'] });\n    if (typeof data !== 'object' || typeof data.sub !== 'string') return res.sendStatus(401);\n    req.user = { id: data.sub };\n  } catch (error) { return res.status(401).json({ error: error.name }); }\n  next();\n}",
          "parts": [
            {
              "part": "token",
              "meaning": "Reads one token from a Bearer header."
            },
            {
              "part": "algorithms: ['HS256']",
              "meaning": "Accepts only the signing method chosen by the server."
            },
            {
              "part": "req.user = { id: data.sub }",
              "meaning": "Keeps the checked user identifier for later handlers."
            },
            {
              "part": "return res.status(401)",
              "meaning": "Stops this handler when authentication fails."
            },
            {
              "part": "next()",
              "meaning": "Continues only after successful checks."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Check the pass first",
          "points": [
            "A protected route needs proof of login before it reads private information. Put one shared check before those handlers run.",
            "Think of a guard checking a wristband before opening a door. Reading its printed name alone does not prove it is genuine.",
            "The middleware verifies the token, then saves the checked identity in req.user. Later handlers use that identity instead of client input.",
            "Choose the token source explicitly for each API. Supporting cookies and headers together needs a clear rule when both are present."
          ]
        },
        {
          "heading": "Read and verify",
          "points": [
            "For header authentication, accept the Authorization header with the Bearer prefix and one token. Reject missing tokens and unexpected header shapes.",
            "For cookie authentication, run cookie-parser first and read the named cookie from req.cookies. Apply the browser protections covered later.",
            "Pass algorithms to jwt.verify, using the method your server issues. A token must never choose which methods your server trusts.",
            "Verify first, then check the fields your routes need. A correctly signed payload can still lack a usable string user identifier."
          ]
        },
        {
          "heading": "Continue once",
          "points": [
            "Copy only needed fields into req.user, such as id and role. res.locals is another place to keep data for this request.",
            "Call next() once after successful verification and field checks. Keep it outside the verification try block so later failures remain separate.",
            "Return immediately after sending a 401 response. Otherwise execution can reach next(), and another handler may attempt a second response.",
            "jwt.decode only reads the token and cannot prove who sent it. Replacing verification with decoding is like accepting a homemade wristband."
          ]
        },
        {
          "heading": "Choose the answer",
          "points": [
            "Missing, malformed, expired, and wrongly signed tokens receive 401. The request has not supplied usable proof of login for this API.",
            "TokenExpiredError can become a stable token_expired code in the response. The client may then try its refresh flow once.",
            "JsonWebTokenError covers malformed tokens and bad signatures; NotBeforeError means the token is not usable yet. Map both to 401.",
            "A valid login with insufficient permission receives 403 in the permission check. Keep that decision separate from establishing the user identity."
          ]
        },
        {
          "heading": "Protect the intended routes",
          "points": [
            "Place authenticate in one route to protect only that route. Put router.use(authenticate) before private routes to protect that router section.",
            "Keep login and refresh reachable through their own checks. Requiring a valid access token at refresh would block renewal after expiry.",
            "The first example rejects a missing header. The second accepts valid proof and reports distinct failures without running the private handler.",
            "The fixed verification clock is only for repeatable examples. Production verification uses real time and a securely stored signing secret."
          ]
        }
      ],
      "terms": [
        {
          "term": "req.user",
          "meaning": "A request property where your middleware stores the checked user identity."
        },
        {
          "term": "res.locals",
          "meaning": "An Express object that stores values for the current response."
        },
        {
          "term": "token_expired",
          "meaning": "A response code your API can use to tell a client that renewal may help."
        }
      ],
      "examples": [
        {
          "title": "A missing header stops the request",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst app = express(), secret = 'demo-secret-at-least-32-characters-long!';\nfunction auth(req, res, next) {\n  const token = req.get('Authorization')?.match(/^Bearer ([^\\s]+)$/i)?.[1];\n  if (!token) return res.sendStatus(401);\n  try { req.user = jwt.verify(token, secret, { algorithms: ['HS256'], clockTimestamp: 1700000100 }); }\n  catch { return res.sendStatus(401); }\n  next();\n}\napp.get('/me', auth, (req, res) => res.json({ id: req.user.sub }));\nconst server = app.listen(0), url = 'http://127.0.0.1:' + server.address().port;\nconsole.log((await fetch(url + '/me')).status);\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Import Express for the protected endpoint.",
            "Step 2: Import the verifier used by this check.",
            "Step 3: Keep the example signing key visibly marked as a demo.",
            "Step 4: Define the shared login check.",
            "Step 5: Require a single Bearer token.",
            "Step 6: Stop immediately when proof is missing.",
            "Step 7: Verify using a fixed example clock and an explicit algorithm.",
            "Step 8: Stop immediately when verification fails.",
            "Step 9: Continue only after verification succeeds.",
            "Step 10: Attach the check before returning the verified subject.",
            "Step 11: Start a temporary local listener and read its assigned port.",
            "Step 12: Ask for the private endpoint without proof and print its status.",
            "Step 13: Close connections and stop the listener.",
            "Step 14: The output is 401."
          ],
          "output": "401"
        },
        {
          "title": "Good, expired, malformed, and wrongly signed",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst app = express(), secret = 'demo-secret-at-least-32-characters-long!';\nconst make = (exp, key = secret) => jwt.sign({ sub: 'u1', iat: 1700000000, exp }, key, { algorithm: 'HS256' });\nfunction auth(req, res, next) {\n  const token = req.get('Authorization')?.match(/^Bearer ([^\\s]+)$/i)?.[1];\n  if (!token) return res.status(401).json({ error: 'missing_token' });\n  try {\n    const data = jwt.verify(token, secret, { algorithms: ['HS256'], clockTimestamp: 1700000100 });\n    if (typeof data !== 'object' || typeof data.sub !== 'string') return res.sendStatus(401);\n    req.user = { id: data.sub };\n  } catch (error) { return res.status(401).json({ error: error.name === 'TokenExpiredError' ? 'token_expired' : 'invalid_token' }); }\n  next();\n}\napp.get('/me', auth, (req, res) => res.json(req.user));\nconst server = app.listen(0), url = 'http://127.0.0.1:' + server.address().port;\nconst cases = [make(1700000900), make(1700000050), 'bad.token', make(1700000900, 'demo-wrong-secret-at-least-32-characters!')];\nfor (const token of cases) {\n  const response = await fetch(url + '/me', { headers: { Authorization: 'Bearer ' + token } });\n  console.log(response.status, await response.text());\n}\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Import Express.",
            "Step 2: Import token signing and verification.",
            "Step 3: Use an obvious demo key.",
            "Step 4: Create fixed-lifetime tokens for the four cases.",
            "Step 5: Define the shared authentication check.",
            "Step 6: Reject header shapes other than one Bearer token.",
            "Step 7: Return once when there is no usable header.",
            "Step 8: Limit the catch to authentication work.",
            "Step 9: Check signature, expiry, and the allowed algorithm.",
            "Step 10: Reject payloads without a string subject.",
            "Step 11: Copy the checked subject into the request identity.",
            "Step 12: Tell expiry apart while hiding other verification details.",
            "Step 13: Continue only after every check succeeds.",
            "Step 14: Return the identity only through the protected endpoint.",
            "Step 15: Start the local API on an assigned port.",
            "Step 16: Prepare valid, expired, malformed, and wrong-key tokens.",
            "Step 17: Try each case in a fixed order.",
            "Step 18: Send each token through the same protected endpoint.",
            "Step 19: Print its status and stable JSON body.",
            "Step 20: Close connections and stop the local API.",
            "Step 21: The output is 200 {\"id\":\"u1\"}; 401 {\"error\":\"token_expired\"}; 401 {\"error\":\"invalid_token\"}; 401 {\"error\":\"invalid_token\"}."
          ],
          "output": "200 {\"id\":\"u1\"}\n401 {\"error\":\"token_expired\"}\n401 {\"error\":\"invalid_token\"}\n401 {\"error\":\"invalid_token\"}"
        }
      ],
      "keyPoints": [
        "Read tokens from a deliberate source.",
        "Verify with an explicit algorithms list.",
        "Check required payload fields before attaching req.user.",
        "Return after every 401 response.",
        "Protect routes before their private handlers run."
      ],
      "commonMistakes": [
        "Using jwt.decode as proof of login accepts attacker-written data.",
        "Calling next() after a 401 allows another handler to run.",
        "Putting access-token authentication before refresh blocks expired users from renewing."
      ],
      "links": [
        {
          "title": "jsonwebtoken: verification options and errors",
          "url": "https://github.com/auth0/node-jsonwebtoken",
          "kind": "article",
          "language": "English",
          "why": "Shows verify options and the error names used by the middleware."
        }
      ]
    },
    {
      "topicId": "jwt-roles-ownership",
      "summary": "A verified login identifies the user. Roles and ownership checks decide whether that user may perform the requested action.",
      "syntax": [
        {
          "title": "Require a role",
          "language": "javascript",
          "code": "const requireRole = role => (req, res, next) => {\n  if (!req.user) return res.sendStatus(401);\n  if (req.user.role !== role) return res.sendStatus(403);\n  next();\n};\nrouter.get('/admin', authenticate, requireRole('admin'), handler);",
          "parts": [
            {
              "part": "requireRole",
              "meaning": "Builds a check for one required role."
            },
            {
              "part": "req.user.role !== role",
              "meaning": "Compares the verified role with the permission this route needs."
            },
            {
              "part": "requireRole('admin')",
              "meaning": "Allows only a user whose checked role is admin."
            }
          ]
        },
        {
          "title": "Check the stored owner",
          "language": "javascript",
          "code": "async function readOwned(req, res) {\nconst record = await records.findOne({ _id: req.params.id });\nif (!record) return res.sendStatus(404);\nif (record.ownerId !== req.user.id && req.user.role !== 'admin') {\n  return res.sendStatus(403);\n}\nres.json(record);\n}",
          "parts": [
            {
              "part": "record.ownerId",
              "meaning": "Uses ownership stored by the server."
            },
            {
              "part": "req.user.id",
              "meaning": "Uses identity supplied by authentication."
            },
            {
              "part": "req.user.role !== 'admin'",
              "meaning": "Permits an administrator exception only when that is the chosen policy."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A pass does not open every door",
          "points": [
            "Authentication establishes who is making the request. Authorization decides what that identified user may read, change, or delete on the server.",
            "A hotel key card identifies a guest but should open only the assigned room. A valid login also needs limits on access.",
            "A role is a named group of permissions, such as admin. Role-based access control, or RBAC, grants actions through those groups.",
            "Ownership means a stored record belongs to a particular user. Many ordinary users share a role but must see different private records."
          ]
        },
        {
          "heading": "Check roles after login",
          "points": [
            "Run authentication first, then requireRole. The permission check needs a verified identity and must not read a role from request input.",
            "requireRole('admin') allows an admin-only action and rejects other known users. Returning 403 tells the client that login alone cannot help.",
            "A missing or invalid login receives 401 before role checks run. Keep the two answers distinct so the client handles them correctly.",
            "A role inside a token can stay stale until expiry. For immediate permission changes, consult current server data on sensitive operations."
          ]
        },
        {
          "heading": "Check the actual record",
          "points": [
            "Read the target record from storage and compare its owner with req.user.id. Use consistently formatted identifiers when making that comparison.",
            "Never accept ownerId from the request as proof of ownership. A caller can replace that value with another user identifier before sending.",
            "For MongoDB ObjectId values, use equals or compare normalized strings. Two separate object values do not become equal through strict equality.",
            "Apply the check to reads and writes, including list queries. A safe detail route does not repair another route that lists everyone’s records."
          ]
        },
        {
          "heading": "Choose a refusal policy",
          "points": [
            "Return 403 when a known user cannot perform the action. This fits resources whose existence is already public or harmless to reveal.",
            "You may return 404 for both absent records and private records belonging to someone else. This avoids explicitly confirming that they exist.",
            "Use that hiding policy consistently across reads and writes. It does not replace permission checks, and other responses may still reveal information.",
            "Allow an admin ownership bypass only when your policy requires it. Administrative status should not silently grant access to every private resource."
          ]
        },
        {
          "heading": "Close the common gap",
          "points": [
            "Broken access control means the server misses a required permission boundary. It heads the OWASP Top 10 list of web security risks.",
            "A common bug checks only whether req.user exists, then returns any requested record. Another logged-in user can change the record identifier.",
            "The second example keeps that broken route beside a corrected route. The corrected comparison makes the hotel key open only permitted rooms.",
            "Test the owner, another user, an admin, and an unauthenticated request. A successful owner request alone says little about access boundaries."
          ]
        }
      ],
      "terms": [
        {
          "term": "authorization",
          "meaning": "A server decision about which actions an identified user may perform."
        },
        {
          "term": "role",
          "meaning": "A name for a group of permissions assigned to a user."
        },
        {
          "term": "RBAC",
          "meaning": "Role-based access control grants actions according to assigned roles."
        },
        {
          "term": "ownership",
          "meaning": "A stored relationship showing which user a record belongs to."
        },
        {
          "term": "broken access control",
          "meaning": "A failure to enforce the permission boundaries a system requires."
        }
      ],
      "examples": [
        {
          "title": "Only an admin enters",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst app = express(), secret = 'demo-secret-at-least-32-characters-long!';\nconst token = role => jwt.sign({ sub: role, role, iat: 1700000000, exp: 1700000900 }, secret);\nconst auth = (req, res, next) => { try { req.user = jwt.verify(req.get('Authorization')?.match(/^Bearer ([^\\s]+)$/i)?.[1], secret, { algorithms: ['HS256'], clockTimestamp: 1700000100 }); } catch { return res.sendStatus(401); } next(); };\nconst requireRole = role => (req, res, next) => req.user.role === role ? next() : res.sendStatus(403);\napp.get('/admin', auth, requireRole('admin'), (req, res) => res.sendStatus(200));\nconst server = app.listen(0), url = 'http://127.0.0.1:' + server.address().port;\nfor (const role of ['owner', 'other', 'admin']) {\n  const response = await fetch(url + '/admin', { headers: { Authorization: 'Bearer ' + token(role) } });\n  console.log(role, response.status);\n}\nconsole.log('missing', (await fetch(url + '/admin')).status);\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Import Express.",
            "Step 2: Import JWT helpers for verified role claims.",
            "Step 3: Set an obvious demonstration secret.",
            "Step 4: Issue fixed-lifetime tokens for each role.",
            "Step 5: Verify the three generated Bearer headers before any role check.",
            "Step 6: Build a role gate that rejects known users with 403.",
            "Step 7: Require the admin role after login verification.",
            "Step 8: Start the temporary local API.",
            "Step 9: Try the owner, another user, and an admin in order.",
            "Step 10: Send a token for the selected role.",
            "Step 11: Print the role label and permission result.",
            "Step 12: Print the missing-login result separately.",
            "Step 13: Stop the temporary listener and connections.",
            "Step 14: The output is owner 403; other 403; admin 200; missing 401."
          ],
          "output": "owner 403\nother 403\nadmin 200\nmissing 401"
        },
        {
          "title": "Fix a route that forgets the owner",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst app = express(), secret = 'demo-secret-at-least-32-characters-long!';\nconst record = { id: 'r1', ownerId: 'owner', title: 'Private note' };\nconst token = (sub, role) => jwt.sign({ sub, role, iat: 1700000000, exp: 1700000900 }, secret);\nconst auth = (req, res, next) => {\n  try { req.user = jwt.verify(req.get('Authorization')?.match(/^Bearer ([^\\s]+)$/i)?.[1], secret, { algorithms: ['HS256'], clockTimestamp: 1700000100 }); }\n  catch { return res.sendStatus(401); }\n  next();\n};\napp.get('/broken/:id', auth, (req, res) => res.json(record));\napp.get('/fixed/:id', auth, (req, res) => {\n  if (req.params.id !== record.id) return res.sendStatus(404);\n  if (record.ownerId !== req.user.sub && req.user.role !== 'admin') return res.sendStatus(403);\n  res.json(record);\n});\nconst server = app.listen(0), url = 'http://127.0.0.1:' + server.address().port;\nfor (const [name, role] of [['owner', 'member'], ['other', 'member'], ['admin', 'admin']]) {\n  const headers = { Authorization: 'Bearer ' + token(name, role) };\n  console.log(name, (await fetch(url + '/broken/r1', { headers })).status, (await fetch(url + '/fixed/r1', { headers })).status);\n}\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Import Express.",
            "Step 2: Import JWT helpers.",
            "Step 3: Use a visibly marked demo secret.",
            "Step 4: Keep the authoritative owner on the server.",
            "Step 5: Issue tokens with separate identity and role fields.",
            "Step 6: Define the authentication stage.",
            "Step 7: Verify identity before checking permissions.",
            "Step 8: Return 401 for unusable proof.",
            "Step 9: Continue only with a verified identity.",
            "Step 10: Demonstrate the bug: any logged-in user receives the record.",
            "Step 11: Add a corrected route beside the broken one.",
            "Step 12: Check that the requested record exists.",
            "Step 13: Require ownership unless the explicit admin exception applies.",
            "Step 14: Return the record after permission succeeds.",
            "Step 15: Start the local comparison server.",
            "Step 16: Test an owner, a different member, and an admin.",
            "Step 17: Send a verified identity for each caller.",
            "Step 18: Print the broken and corrected statuses beside each other.",
            "Step 19: Close active connections and the server.",
            "Step 20: The output is owner 200 200; other 200 403; admin 200 200."
          ],
          "output": "owner 200 200\nother 200 403\nadmin 200 200"
        }
      ],
      "keyPoints": [
        "Authentication comes before authorization.",
        "Use verified roles for broad permissions.",
        "Compare stored ownership with the verified identity.",
        "Use 401 for missing login and 403 for denied permission.",
        "A consistent 404 policy can hide private record existence."
      ],
      "commonMistakes": [
        "Checking login without checking the target record lets other users cross ownership boundaries.",
        "Trusting ownerId or role from request input lets callers choose their own permissions.",
        "Comparing ObjectId objects with === can reject the rightful owner."
      ],
      "links": [
        {
          "title": "OWASP Authorization Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Explains permission checks on every request and access to individual records."
        }
      ]
    },
    {
      "topicId": "jwt-csrf-xss",
      "summary": "XSS runs attacker code inside your page. CSRF tricks a browser into sending an authenticated request from another site; each needs different defences.",
      "syntax": [
        {
          "title": "Reject unexpected browser origins",
          "language": "javascript",
          "code": "function checkOrigin(req, res, next) {\n  if (req.get('Origin') !== trustedOrigin) return res.sendStatus(403);\n  next();\n}\nrouter.post('/change-email', authenticate, checkOrigin, handler);",
          "parts": [
            {
              "part": "trustedOrigin",
              "meaning": "Contains the exact permitted scheme, host, and port."
            },
            {
              "part": "req.get('Origin')",
              "meaning": "Reads the browser-supplied origin of the request."
            },
            {
              "part": "checkOrigin",
              "meaning": "Rejects missing and foreign origins under this strict browser-only policy."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Two different tricks",
          "points": [
            "Cross-site scripting, or XSS, means attacker-controlled JavaScript runs inside your page. It gains the access that your own page scripts have.",
            "Imagine a thief inside your office using your unlocked computer. XSS can read localStorage, send API requests, and read accessible responses.",
            "Cross-site request forgery, or CSRF, tricks a browser into sending a request from another site. Automatically sent cookies may carry login proof.",
            "CSRF resembles a stranger mailing instructions with your return address. The server must check more than the presence of a login cookie."
          ]
        },
        {
          "heading": "Reduce script attacks",
          "points": [
            "Escaping means turning special text characters into harmless written characters. React escapes ordinary text values, so user text does not become markup.",
            "Do not pass user text to dangerouslySetInnerHTML. If rich HTML is necessary, use a maintained sanitizer that removes dangerous markup and attributes.",
            "A content security policy, or CSP, restricts which scripts the browser may run. It adds protection but cannot replace safe text handling.",
            "HttpOnly keeps the authentication cookie unreadable to page JavaScript. XSS can still make authenticated requests, so this flag does not remove XSS."
          ]
        },
        {
          "heading": "Reduce forged requests",
          "points": [
            "SameSite Lax or Strict limits when browsers send cookies across sites. Lax allows some top-level navigations, so GET must never change account data.",
            "Origin names the sending page’s scheme, host, and port. For browser-only writes, compare it with an exact allowlist and reject unexpected values.",
            "A CSRF token is an unpredictable request value that another site cannot read. Validate it server-side before allowing protected cookie-authenticated changes.",
            "Double submit sends that value in a separate readable cookie and request header. Prefer signed values tied to the authenticated session; keep auth cookies HttpOnly."
          ]
        },
        {
          "heading": "Match the defence to the attack",
          "points": [
            "Defence | XSS | CSRF: escaped text blocks injected markup in that text context. It does not prove where a request came from.",
            "Defence | XSS | CSRF: HttpOnly blocks direct cookie reading. SameSite limits cross-site cookie sending, while Origin and CSRF checks protect writes.",
            "Require a custom header or JSON content type and reject simple form formats. Allow only trusted browser origins through cross-origin request settings.",
            "A bearer token explicitly added to Authorization is not automatically sent by a foreign page. Cookie-based login and refresh endpoints still need protection."
          ]
        },
        {
          "heading": "Know the remaining limits",
          "points": [
            "A bearer token in localStorage remains readable to XSS. Changing its transport does not make it safe from code already running on your page.",
            "XSS can often bypass CSRF defences by reading tokens or making requests locally. Prevent script injection as well as protecting browser write routes.",
            "The Origin example rejects foreign senders, like checking the return address against an approved list. Node fetch can set Origin for this demonstration.",
            "The escape example protects HTML text only, not scripts, URLs, or attributes. Node requests demonstrate server decisions without simulating browser cookie rules."
          ]
        }
      ],
      "terms": [
        {
          "term": "XSS",
          "meaning": "Cross-site scripting runs attacker-controlled code inside a trusted page."
        },
        {
          "term": "CSRF",
          "meaning": "Cross-site request forgery makes a browser send an unwanted authenticated request from another site."
        },
        {
          "term": "escaping",
          "meaning": "Escaping writes special characters as harmless text in a specific output context."
        },
        {
          "term": "CSP",
          "meaning": "A content security policy tells the browser which scripts and other resources it may load."
        },
        {
          "term": "Origin",
          "meaning": "Origin identifies a page by its scheme, host, and port."
        },
        {
          "term": "double submit",
          "meaning": "Double submit requires a CSRF value separately in a readable cookie and a request header or field."
        }
      ],
      "examples": [
        {
          "title": "Allow only the expected Origin",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express(), allowed = 'https://client.example';\napp.post('/change', (req, res) => {\n  if (req.get('Origin') !== allowed) return res.sendStatus(403);\n  res.sendStatus(204);\n});\nconst server = app.listen(0), url = 'http://127.0.0.1:' + server.address().port;\nfor (const origin of [allowed, 'https://foreign.example']) {\n  console.log((await fetch(url + '/change', { method: 'POST', headers: { Origin: origin } })).status);\n}\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Import Express for an isolated Origin check.",
            "Step 2: Name the exact trusted browser origin.",
            "Step 3: Demonstrate the write boundary independently of login verification.",
            "Step 4: Reject foreign and missing Origin values.",
            "Step 5: Allow the request only after the comparison passes.",
            "Step 6: Start the server and obtain its temporary address.",
            "Step 7: Try one permitted and one foreign origin.",
            "Step 8: Send each write request and print the server decision.",
            "Step 9: Close connections and stop the server.",
            "Step 10: The output is 204; 403."
          ],
          "output": "204\n403"
        },
        {
          "title": "Escape untrusted HTML text",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\nconst escapeText = text => text.replace(/[&<>\"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#39;' })[character]);\napp.get('/preview', (req, res) => {\n  const userText = '<script>alert(1)</script>';\n  res.type('html').send('<p>' + escapeText(userText) + '</p>');\n});\nconst server = app.listen(0), url = 'http://127.0.0.1:' + server.address().port;\nconst response = await fetch(url + '/preview');\nconsole.log(response.status);\nconsole.log(await response.text());\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Import Express.",
            "Step 2: Create the preview endpoint.",
            "Step 3: Replace special HTML text characters once using a context-specific escape function.",
            "Step 4: Serve the preview as a response containing HTML text.",
            "Step 5: Use an obvious injected script attempt as input.",
            "Step 6: Place escaped text inside a paragraph so the browser displays it literally.",
            "Step 7: Start the temporary local server.",
            "Step 8: Fetch the generated preview.",
            "Step 9: Print the successful response status.",
            "Step 10: Print the escaped markup received by the client.",
            "Step 11: Close the listener and active connections.",
            "Step 12: The output is 200; <p>&lt;script&gt;alert(1)&lt;/script&gt;</p>."
          ],
          "output": "200\n<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>"
        }
      ],
      "keyPoints": [
        "XSS runs inside your page; CSRF sends requests from elsewhere.",
        "HttpOnly prevents reading the auth cookie, not authenticated XSS requests.",
        "Escape user text and avoid unsafe HTML insertion.",
        "Use SameSite plus suitable Origin or CSRF checks for cookie writes.",
        "Header tokens avoid automatic cookie sending but remain vulnerable to XSS theft."
      ],
      "commonMistakes": [
        "Treating HttpOnly as complete XSS protection leaves authenticated actions exposed.",
        "Accepting any Origin or allowing simple form formats can defeat a header-based CSRF policy.",
        "Using a naive unsigned double-submit cookie ignores cookie-injection risks."
      ],
      "links": [
        {
          "title": "OWASP CSRF Prevention Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Explains Origin checks, SameSite, and signed double-submit protection."
        }
      ]
    },
    {
      "topicId": "jwt-rate-limit-login",
      "summary": "Limit repeated login attempts so guessing passwords becomes harder. Combine limits with safe password checks and a response that does not reveal registered accounts.",
      "syntax": [
        {
          "title": "Apply separate address and account limits",
          "language": "javascript",
          "code": "const byAddress = rateLimit({ windowMs: 60000, limit: 10 });\nconst byAccount = rateLimit({\n  windowMs: 60000, limit: 5,\n  keyGenerator: req => req.body.email.trim().toLowerCase()\n});\napp.post('/login', byAddress, byAccount, loginHandler);",
          "parts": [
            {
              "part": "windowMs: 60000",
              "meaning": "Count attempts within a one-minute window."
            },
            {
              "part": "limit: 5",
              "meaning": "Allow five attempts for each account key in that window."
            },
            {
              "part": "req.body.email.trim().toLowerCase()",
              "meaning": "Use a validated, consistently normalized account identifier after JSON parsing."
            },
            {
              "part": "byAddress, byAccount",
              "meaning": "Apply both limits before expensive password checking."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Slow repeated guesses",
          "points": [
            "Brute force means trying many password guesses, like repeatedly trying keys in a lock. Credential stuffing means trying email-password pairs stolen from another service.",
            "Rate limiting counts attempts inside a window, a chosen time period. Limit each IP address, a network source address, and each account to cover different attack patterns.",
            "Address limits slow one machine trying many accounts; account limits slow many machines targeting one account. Normalize account identifiers consistently before counting or comparing them.",
            "A blocked request receives 429 and Retry-After, a header saying when to try again. The code stops repeated key attempts and prints header presence because the number changes."
          ]
        },
        {
          "heading": "Keep other defenses",
          "points": [
            "bcrypt deliberately makes password checking expensive, so each guess costs work. Limit requests before those checks; slow hashing alone cannot stop a flood of attempts.",
            "Return the same message for unknown emails and wrong passwords. Check a dummy password hash for unknown accounts to reduce obvious timing differences.",
            "Hard account lockouts let attackers block a victim’s own login. Prefer increasing delays and notifying the owner, with recovery choices that do not reveal account existence.",
            "Log failures without passwords or tokens, and share counters across servers. The example uses memory counters and lower bcrypt cost for speed."
          ]
        }
      ],
      "terms": [
        {
          "term": "brute force",
          "meaning": "Brute force tries many possible passwords until one works."
        },
        {
          "term": "credential stuffing",
          "meaning": "Credential stuffing reuses login details stolen from another service."
        },
        {
          "term": "rate limiting",
          "meaning": "Rate limiting restricts how many attempts are allowed during a time window."
        },
        {
          "term": "Retry-After",
          "meaning": "Retry-After tells a client how long to wait or when to retry."
        }
      ],
      "examples": [
        {
          "title": "Two failed logins, then a limit",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport { rateLimit } from 'express-rate-limit';\nimport bcrypt from 'bcryptjs';\nconst app = express(); app.use(express.json());\nconst hash = await bcrypt.hash('demo-correct-password', 4); // Low cost for this demonstration only.\nconst byAddress = rateLimit({ windowMs: 60000, limit: 10 });\nconst byAccount = rateLimit({ windowMs: 60000, limit: 2, keyGenerator: req => req.body.email.trim().toLowerCase() });\napp.post('/login', byAddress, byAccount, async (req, res) => {\n  const matches = await bcrypt.compare(req.body.password, hash);\n  const known = req.body.email.trim().toLowerCase() === 'reader@example.test';\n  res.status(known && matches ? 200 : 401).json({ message: known && matches ? 'Welcome' : 'Invalid login' });\n});\nconst server = app.listen(0); const url = 'http://127.0.0.1:' + server.address().port + '/login';\nfor (let attempt = 0; attempt < 3; attempt++) {\n  const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'reader@example.test', password: 'wrong' }) });\n  console.log(response.status);\n  if (response.status === 429) console.log(response.headers.has('retry-after') ? 'present' : 'missing');\n}\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Load Express for the login endpoint.",
            "Step 2: Load the attempt counter middleware.",
            "Step 3: Load bcrypt to make each allowed password check cost work.",
            "Step 4: Create the server and parse JSON before reading account identifiers.",
            "Step 5: Create one demonstration hash with a deliberately low test-only cost.",
            "Step 6: Allow ten requests per network address within one minute.",
            "Step 7: Allow two requests per normalized account within one minute.",
            "Step 8: Apply both limits before entering the password-checking route; inputs here are fixed valid strings.",
            "Step 9: Check the password for both known and unknown accounts using the same demonstration hash.",
            "Step 10: Check the normalized email without returning a separate unknown-account message.",
            "Step 11: Return one generic failure response unless both checks succeed.",
            "Step 12: Listen on an available port and construct the local login address.",
            "Step 13: Repeat the same wrong login three times within the window.",
            "Step 14: Send a fixed wrong password without printing it.",
            "Step 15: Print the response status for this attempt.",
            "Step 16: For a blocked request, print header presence instead of its changing value.",
            "Step 17: Close active connections and stop the server.",
            "Step 18: The output is “401”, then “401”, then “429”, then “present”."
          ],
          "output": "401\n401\n429\npresent"
        }
      ],
      "keyPoints": [
        "Combine account and network address limits.",
        "Return 429 with Retry-After when blocked.",
        "Avoid account-revealing failure messages and obvious timing differences.",
        "Use suitable bcrypt cost and shared counters in production.",
        "Prefer delays over lockouts that attackers can abuse."
      ],
      "commonMistakes": [
        "Limiting only IP addresses misses distributed attacks against one account.",
        "Using unvalidated email values in a counter can cause errors or wasted storage.",
        "Logging passwords during failed attempts exposes the credentials you are protecting."
      ],
      "links": [
        {
          "title": "OWASP Authentication Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Explains generic failures, login throttling, and lockout tradeoffs."
        }
      ]
    },
    {
      "topicId": "jwt-cookie-sessions",
      "summary": "A cookie can carry a session id while the server keeps the login data. This makes logout and access changes easier to control.",
      "syntax": [
        {
          "title": "Session middleware options",
          "language": "javascript",
          "code": "const options = {\n  secret: 'FAKE-EXAMPLE-SECRET-NEVER-DEPLOY',\n  resave: false,\n  saveUninitialized: false,\n  cookie: { httpOnly: true, secure: true, sameSite: 'lax' },\n  store: undefined\n};",
          "parts": [
            {
              "part": "secret",
              "meaning": "Signs the session id cookie; replace this fake value with a protected production secret."
            },
            {
              "part": "resave: false",
              "meaning": "Avoids saving an unchanged session again when the chosen store supports this setting."
            },
            {
              "part": "saveUninitialized: false",
              "meaning": "Avoids saving a new session before anything changes inside it."
            },
            {
              "part": "cookie",
              "meaning": "Groups browser cookie settings already covered in the earlier cookie flags topic."
            },
            {
              "part": "store: undefined",
              "meaning": "Uses the default memory store here; supply a production store when deploying."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "The idea",
          "points": [
            "A session store is a server-side place that connects a session id to login data. Think of a coatroom holding your coat.",
            "The browser holds a random session id in a cookie, like the coatroom ticket. The server keeps the user data behind that id.",
            "On each request, the server reads the cookie and looks up its matching record. An unknown or expired id means no valid session.",
            "The examples use a Map, an in-memory collection of keys and values. Its id plays the ticket role throughout login and logout."
          ]
        },
        {
          "heading": "Where the records live",
          "points": [
            "Memory storage belongs to one running server process. A restart loses those records, and another server copy cannot read them automatically.",
            "A database stores shared records outside that process. Redis is a separate data store often used for shared sessions across server copies.",
            "Persistence means keeping data after a restart. Database durability and Redis persistence settings determine whether records survive; shared storage alone promises neither.",
            "The default express-session MemoryStore is for development. It does not scale across processes and can leak memory under common usage."
          ]
        },
        {
          "heading": "Options and login changes",
          "points": [
            "The secret option signs the session id cookie to detect changes. It does not encrypt stored data or make predictable ids safe.",
            "resave controls saving unchanged sessions; saveUninitialized controls saving untouched new sessions. Choose resave using the store's documented support for updating expiry.",
            "The cookie option sets browser rules, while store selects record storage. See the earlier cookie flags topic for HttpOnly, Secure, and SameSite.",
            "Session fixation means trapping someone into using an id an attacker already knows. Regeneration replaces that id after successful login and removes it."
          ]
        },
        {
          "heading": "Ending access",
          "points": [
            "Wait for regeneration to finish before recording the authenticated user. Copy only needed data into the new session, then finish saving.",
            "On logout, destroy the server record and clear the browser cookie using matching cookie settings. Handle failures before claiming logout succeeded.",
            "Deleting the record stops subsequent checks immediately when every server uses that store. Requests already authorized may still finish their work.",
            "A stateless JWT remains usable until expiry unless you add server-side rejection checks. The second example shows deletion making an old id fail."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "For one server and a browser client, a cookie session often gives simple login control. Shared storage supports adding more server copies.",
            "For several services and mobile clients, JWTs may simplify independent verification. Still plan expiry, refresh handling, and how urgent revocation will work.",
            "Choose sessions when central access changes matter most. Choose JWTs when independent verification solves a real need rather than following fashion."
          ]
        }
      ],
      "terms": [
        {
          "term": "session store",
          "meaning": "A server-side place that maps session ids to stored login data."
        },
        {
          "term": "persistence",
          "meaning": "Keeping stored data available after a restart."
        },
        {
          "term": "resave",
          "meaning": "A session option controlling whether unchanged sessions are saved again."
        },
        {
          "term": "saveUninitialized",
          "meaning": "A session option controlling whether untouched new sessions are saved."
        },
        {
          "term": "session fixation",
          "meaning": "An attack that makes someone log in using an id the attacker already knows."
        },
        {
          "term": "regeneration",
          "meaning": "Replacing a session id after login and removing the old session."
        }
      ],
      "examples": [
        {
          "title": "A tiny login and logout",
          "language": "javascript",
          "environment": "node",
          "code": "import { randomBytes } from 'node:crypto';\n// Models stored sessions only; fixed byte injection replaces real random generation.\nconst sessions = new Map();\nconst issueId = (bytes = randomBytes) => bytes(32).toString('hex');\nconst id = issueId(size => Buffer.alloc(size, 1));\nsessions.set(id, { userId: 'fake-user' });\nconsole.log('login:', sessions.has(id));\nconsole.log('request:', sessions.get(id).userId);\nsessions.delete(id);\nconsole.log('logout:', sessions.has(id));",
          "walkthrough": [
            "Step 1: Import the real byte generator so the id helper has the production API shape.",
            "Step 2: State that this model covers storage and substitutes fixed bytes for real randomness.",
            "Step 3: Create the server-side store with no saved sessions.",
            "Step 4: Define an id helper that uses an injected byte generator when provided.",
            "Step 5: Supply fixed fake bytes, making this teaching id repeatable.",
            "Step 6: Save the fake user under the issued id, like keeping a coat behind its ticket.",
            "Step 7: Print whether login created the stored session.",
            "Step 8: Look up the id and print the stored user for a later request.",
            "Step 9: Remove the server record to model logout.",
            "Step 10: Print whether the logged-out id still has a record.",
            "Step 11: The output is \"login: true\", then \"request: fake-user\", then \"logout: false\"."
          ],
          "output": "login: true\nrequest: fake-user\nlogout: false"
        },
        {
          "title": "Replace the pre-login id",
          "language": "javascript",
          "environment": "node",
          "code": "import { randomBytes } from 'node:crypto';\n// Models regeneration, expiry, and deletion; no HTTP cookies or concurrent store operations.\nconst sessions = new Map();\nconst issueId = (bytes = randomBytes) => bytes(32).toString('hex');\nconst before = issueId(size => Buffer.alloc(size, 1));\nsessions.set(before, { userId: null, expiresAt: 2000 });\nconst login = (oldId, bytes) => {\n  sessions.delete(oldId);\n  const freshId = issueId(bytes);\n  sessions.set(freshId, { userId: 'fake-user', expiresAt: 2000 });\n  return freshId;\n};\nconst request = (id, now) => {\n  const session = sessions.get(id);\n  return session && now < session.expiresAt ? session.userId : 'deny';\n};\nconst after = login(before, size => Buffer.alloc(size, 2));\nconsole.log('login: replaced', before !== after);\nconsole.log('old request:', request(before, 1000));\nconsole.log('new request:', request(after, 1000));\nconsole.log('expired request:', request(after, 2000));\nsessions.delete(after);\nconsole.log('logout request:', request(after, 1000));",
          "walkthrough": [
            "Step 1: Import the byte generator used by the helper's default parameter.",
            "Step 2: Declare the model's scope and its missing HTTP and concurrency behavior.",
            "Step 3: Create a shared lookup for this single running example.",
            "Step 4: Define id creation with an injectable source of bytes.",
            "Step 5: Create a fixed pre-login id for the anonymous visit.",
            "Step 6: Save an anonymous session with a fixed expiry.",
            "Step 7: Define login using the old id and a byte source.",
            "Step 8: Invalidate the old id before keeping authenticated data.",
            "Step 9: Create a replacement id from the supplied bytes.",
            "Step 10: Store only the needed fake user data and fixed expiry under the replacement.",
            "Step 11: Return the replacement id for subsequent requests.",
            "Step 12: Define a request lookup using an explicit clock value.",
            "Step 13: Read the session record for that id.",
            "Step 14: Return its user only before expiry; otherwise deny the request.",
            "Step 15: Log in using different fixed bytes so regeneration changes the id.",
            "Step 16: Print that the authenticated id differs from the anonymous id.",
            "Step 17: Print the denial for the invalidated pre-login id.",
            "Step 18: Print the user found through the new id.",
            "Step 19: Print the denial exactly at the expiry boundary.",
            "Step 20: Destroy the authenticated session to model logout.",
            "Step 21: Print the denial after deleting its server record.",
            "Step 22: The output is \"login: replaced true\", then \"old request: deny\", then \"new request: fake-user\", then \"expired request: deny\", then \"logout request: deny\"."
          ],
          "output": "login: replaced true\nold request: deny\nnew request: fake-user\nexpired request: deny\nlogout request: deny"
        }
      ],
      "keyPoints": [
        "The browser carries an id; session data stays on the server.",
        "Regenerate the id after successful login.",
        "Destroy the server record on logout.",
        "Use a shared production store when running several server copies.",
        "Storage persistence depends on the store configuration."
      ],
      "commonMistakes": [
        "Using the default memory store for production loses sharing and reliable lifecycle control.",
        "Keeping the pre-login id lets session fixation remain possible.",
        "Clearing only the cookie leaves a stolen id usable against its server record."
      ],
      "links": [
        {
          "title": "Session middleware documentation",
          "url": "https://expressjs.com/en/resources/middleware/session.html",
          "kind": "article",
          "language": "English",
          "why": "Explains session options, store limits, regeneration, and destruction with small examples."
        }
      ]
    },
    {
      "topicId": "jwt-rbac-permissions",
      "summary": "Roles group allowed actions, while permission checks decide whether a particular request may proceed. Ownership checks protect each user's records.",
      "syntax": [
        {
          "title": "Allowed roles middleware shape",
          "language": "javascript",
          "code": "const allowRoles = (...allowed) => (req, res, next) => {\n  if (!req.user) return res.sendStatus(401);\n  if (!allowed.some(role => req.user.roles?.includes(role))) return res.sendStatus(403);\n  return next();\n};",
          "parts": [
            {
              "part": "...allowed",
              "meaning": "Collects the roles accepted by this route."
            },
            {
              "part": "req.user",
              "meaning": "Holds the identity established by trusted authentication middleware."
            },
            {
              "part": "allowed.some",
              "meaning": "Accepts a user when at least one allowed role matches."
            },
            {
              "part": "return next()",
              "meaning": "Continues to the next handler after the role check passes."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Start with a locked door",
          "points": [
            "Authentication identifies who you are; authorization decides what you may do. Think of showing identification before getting a key to one room.",
            "Role-based access control, or RBAC, groups actions under named roles. A user receives roles, such as reader or editor, from trusted records.",
            "A permission is an allowed action on something specific. Asking whether this user may update this document is more precise than checking editor.",
            "Ownership means a record belongs to a particular user. In the examples, comparing ownerId with the trusted user's id checks that room's key."
          ]
        },
        {
          "heading": "Build the smallest useful rule",
          "points": [
            "Least privilege means giving only the access someone needs. An editor may update permitted documents without receiving the power to manage users.",
            "Deny by default means rejecting access unless a rule explicitly allows it. Missing users, unknown actions, and missing role lists should fail safely.",
            "Combine the action and ownership rules when editors may change only their own documents. A matching role alone does not establish ownership.",
            "Attribute-based access control uses properties of the user, resource, and situation, such as department or working hours, to decide access."
          ]
        },
        {
          "heading": "Put checks beside the data",
          "points": [
            "Always check access on the server before reading or changing protected data. A hidden button is only a display choice someone can bypass.",
            "Pass allowed roles into a helper that returns middleware for a route. Run it after authentication establishes the trusted user.",
            "After the broad role check, load the requested document and apply its ownership rule. Querying only authorized records can also enforce this.",
            "See the earlier roles and ownership in practice topic for route wiring. Here the focus is choosing and combining the underlying rules."
          ]
        },
        {
          "heading": "Keep decisions current",
          "points": [
            "Roles inside a JWT can become stale after an administrator removes access. A valid signature does not prove those roles remain current.",
            "Keep changing roles in trusted server storage and read them during checks. Alternatively, renew short-lived tokens and accept their remaining access window.",
            "Return 401 when valid authentication is missing. Return 403 when an authenticated user lacks permission under your chosen resource disclosure policy.",
            "Return 404 when hiding a document's existence is your policy. Apply that choice consistently so different responses do not reveal protected records."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Use roles alone for broad actions shared by a group, such as opening a staff area. Keep each role's meaning clear.",
            "Use permission checks when actions differ across resources. Add ownership checks whenever access depends on who owns the particular document.",
            "Use richer property rules when roles become numerous and difficult to maintain. In interviews, say the server checks every protected action and record."
          ]
        }
      ],
      "terms": [
        {
          "term": "authorization",
          "meaning": "Deciding which actions an identified user may perform."
        },
        {
          "term": "RBAC",
          "meaning": "Grouping allowed actions into roles assigned to users."
        },
        {
          "term": "permission",
          "meaning": "An allowed action on a particular kind of resource or a specific record."
        },
        {
          "term": "ownership",
          "meaning": "A relationship showing which user a record belongs to."
        },
        {
          "term": "least privilege",
          "meaning": "Giving each user only the access needed for their work."
        },
        {
          "term": "attribute-based access control",
          "meaning": "Deciding access from properties of the user, resource, and situation."
        }
      ],
      "examples": [
        {
          "title": "A broad role gate",
          "language": "javascript",
          "environment": "node",
          "code": "// Models a broad server role check; ownership and HTTP handling are omitted.\nconst allowRoles = (...allowed) => user =>\n  !!user && allowed.some(role => user.roles?.includes(role));\nconst editorGate = allowRoles('editor');\nconst users = [{ id: 'fake-a', roles: ['editor'] }, { id: 'fake-b', roles: ['reader'] }];\nfor (const user of users) {\n  console.log(user.id, editorGate(user) ? 'allow' : 'deny');\n}",
          "walkthrough": [
            "Step 1: Limit this model to a role gate, leaving record access to the next example.",
            "Step 2: Define a factory that accepts allowed roles and returns a user-check function.",
            "Step 3: Require a user and at least one matching role, denying a missing roles list.",
            "Step 4: Create a gate permitting the editor role.",
            "Step 5: Create fixed fake users whose trusted role lists differ.",
            "Step 6: Visit each fake user in the listed order.",
            "Step 7: Print allow or deny from the role gate.",
            "Step 8: The output is \"fake-a allow\", then \"fake-b deny\"."
          ],
          "output": "fake-a allow\nfake-b deny"
        },
        {
          "title": "Check the action and the owner",
          "language": "javascript",
          "environment": "node",
          "code": "// Models trusted users and document rules; no HTTP server or token verification.\nconst grants = { reader: ['read'], editor: ['read', 'update'] };\nconst documents = [\n  { id: 'fake-doc-a', ownerId: 'fake-a' },\n  { id: 'fake-doc-b', ownerId: 'fake-b' }\n];\nconst can = (user, action, doc) => {\n  if (!user || !doc) return false;\n  const permitted = user.roles?.some(role => grants[role]?.includes(action));\n  return !!permitted && doc.ownerId === user.id;\n};\nconst user = { id: 'fake-a', roles: ['editor'] };\nconsole.log('own update:', can(user, 'update', documents[0]) ? 'allow' : 'deny');\nconsole.log('other update:', can(user, 'update', documents[1]) ? 'allow' : 'deny');\nconsole.log('unknown action:', can(user, 'publish', documents[0]) ? 'allow' : 'deny');\nconsole.log('missing login:', can(null, 'read', documents[0]) ? 'allow' : 'deny');\nuser.roles = ['reader'];\nconsole.log('removed editor:', can(user, 'update', documents[0]) ? 'allow' : 'deny');",
          "walkthrough": [
            "Step 1: State that identities are trusted inputs and no server or JWT verification is modeled.",
            "Step 2: Map each recognized role to its explicitly allowed actions.",
            "Step 3: Start a fixed document collection.",
            "Step 4: Add the first fake user's document.",
            "Step 5: Add another fake user's document.",
            "Step 6: Define a permission decision using the user, action, and requested document.",
            "Step 7: Deny absent identities and missing documents before checking their properties.",
            "Step 8: Find whether any current role explicitly grants the requested action.",
            "Step 9: Require both a granted action and matching ownership.",
            "Step 10: Create the first fake user with an editor role.",
            "Step 11: Print the allowed update to that user's document.",
            "Step 12: Print the denied update to someone else's document.",
            "Step 13: Print the denial for an action absent from the grant list.",
            "Step 14: Print the denial when authentication is missing.",
            "Step 15: Change the trusted role list to model removal of editor access.",
            "Step 16: Print the denial when the current role no longer grants update.",
            "Step 17: The output is \"own update: allow\", then \"other update: deny\", then \"unknown action: deny\", then \"missing login: deny\", then \"removed editor: deny\"."
          ],
          "output": "own update: allow\nother update: deny\nunknown action: deny\nmissing login: deny\nremoved editor: deny"
        }
      ],
      "keyPoints": [
        "Authentication identifies; authorization decides access.",
        "Enforce access on the server for every protected request.",
        "Roles often need permission and ownership checks beside them.",
        "Deny unknown actions and missing identities by default.",
        "Plan for roles changing while issued tokens still live.",
        "Use 401, 403, and concealment with 404 consistently."
      ],
      "commonMistakes": [
        "Trusting roles sent by the client lets users choose their own access.",
        "Checking editor without ownership can expose another user's documents.",
        "Hiding a button leaves the server route reachable.",
        "Keeping long-lived role claims without a freshness plan delays access removal."
      ],
      "links": [
        {
          "title": "Authorization Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Explains server checks, least privilege, and access rules through practical guidance."
        }
      ]
    },
    {
      "topicId": "jwt-verify-reset-tokens",
      "summary": "Verification and password reset links carry a temporary secret that proves control of an email inbox. Store its hash and accept it only once.",
      "syntax": [
        {
          "title": "Hash a link token and set its expiry",
          "language": "javascript",
          "code": "import { createHash } from 'node:crypto';\nconst fakeToken = 'FAKE-LINK-TOKEN-NEVER-DEPLOY';\nconst tokenHash = createHash('sha256').update(fakeToken).digest('hex');\nconst now = 1000000;\nconst expiresAt = now + 15 * 60 * 1000;",
          "parts": [
            {
              "part": "createHash('sha256')",
              "meaning": "Creates a SHA-256 hash calculation for the token."
            },
            {
              "part": "update(fakeToken)",
              "meaning": "Feeds the fake token text into that calculation."
            },
            {
              "part": "digest('hex')",
              "meaning": "Returns the finished hash as hexadecimal text."
            },
            {
              "part": "expiresAt",
              "meaning": "Stores the expiry time using the same clock units as now."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A temporary claim ticket",
          "points": [
            "A verification token proves control of an email inbox before marking its address verified. A reset token permits choosing a new password.",
            "Think of either token as a temporary claim ticket. Whoever holds it may use its specific power, so keep that power narrow.",
            "A token hash is a one-way fingerprint stored instead of the token itself. Reading that fingerprint cannot directly reveal an unpredictable token.",
            "The examples use fixed fake bytes to make that comparison repeatable. They are teaching inputs and must never become real link tokens."
          ]
        },
        {
          "heading": "Create and deliver the link",
          "points": [
            "Use crypto.randomBytes with at least 32 bytes of unpredictable input for real tokens. Encode the bytes into text safe for links.",
            "Store the hash, purpose, and expiry on the intended user's record. Expiry is the time after which the server rejects the token.",
            "Use a short lifetime, such as 15 minutes, chosen for the task. Password reset links commonly need tighter limits than email verification links.",
            "Send the link by email using HTTPS, which protects traffic in transit. Build it from a configured trusted origin, not an untrusted request header."
          ]
        },
        {
          "heading": "Consume it safely",
          "points": [
            "Single-use means a token works for one successful operation only. Clear its saved hash after verification or password replacement completes successfully.",
            "Check the account, purpose, hash, and expiry before allowing that operation. At the expiry boundary, treat the token as already expired.",
            "An atomic update checks and changes a record together. Use it so simultaneous requests cannot both consume the same still-valid token.",
            "A signed JWT can carry link data, but its signature alone cannot enforce single use. Keep a server record when reuse must fail."
          ]
        },
        {
          "heading": "Protect the surrounding flow",
          "points": [
            "Give the same response for known and unknown email addresses. Avoid noticeable timing differences too, so the form does not reveal registered accounts.",
            "Rate limiting caps request frequency to reduce guessing and repeated email requests. Apply it to both requesting links and submitting tokens.",
            "Do not log tokens or full reset links. A Referrer-Policy header controls address sharing; use no-referrer so navigation does not expose the link.",
            "After resetting a password, invalidate other sessions and refresh tokens using your server records. Require the normal login flow afterward."
          ]
        },
        {
          "heading": "Read the examples carefully",
          "points": [
            "The first example stores a fingerprint and compares it without printing the ticket. This recalls the claim-ticket comparison while keeping output harmless.",
            "The second rejects an expired request, accepts a timely request, and rejects reuse. Its fixed clock values let you inspect each decision.",
            "Keep verification and reset purposes separate, even for one user. A successful email check must never silently grant permission to replace a password."
          ]
        }
      ],
      "terms": [
        {
          "term": "verification token",
          "meaning": "A temporary secret used to confirm control of an email inbox."
        },
        {
          "term": "reset token",
          "meaning": "A temporary secret permitting a password replacement."
        },
        {
          "term": "token hash",
          "meaning": "A one-way fingerprint saved instead of the raw link token."
        },
        {
          "term": "expiry",
          "meaning": "The time at which a token stops being accepted."
        },
        {
          "term": "atomic update",
          "meaning": "A storage operation that checks and changes a record as one indivisible step."
        },
        {
          "term": "Referrer-Policy",
          "meaning": "A response header controlling how much address information the browser shares when making other requests."
        }
      ],
      "examples": [
        {
          "title": "Save a fingerprint instead of a ticket",
          "language": "javascript",
          "environment": "node",
          "code": "import { createHash, randomBytes } from 'node:crypto';\n// Models token hashing only; fixed bytes replace secure generation and no email is sent.\nconst issueToken = (bytes = randomBytes) => bytes(32).toString('hex');\nconst token = issueToken(size => Buffer.alloc(size, 7));\nconst hash = value => createHash('sha256').update(value).digest('hex');\nconst record = { tokenHash: hash(token), expiresAt: 1000 + 15 * 60 * 1000 };\nconsole.log('token bytes:', Buffer.from(token, 'hex').length);\nconsole.log('raw token saved:', Object.values(record).includes(token));\nconsole.log('hash matches:', hash(token) === record.tokenHash);",
          "walkthrough": [
            "Step 1: Import the hash function and the byte generator for the helper's default.",
            "Step 2: Explain that this example models hashing with fixed fake input and sends nothing.",
            "Step 3: Define token generation from bytes encoded as link-safe hexadecimal text.",
            "Step 4: Inject fixed fake bytes, avoiding any random output.",
            "Step 5: Define the SHA-256 fingerprint calculation for a token's text.",
            "Step 6: Save only the fingerprint and a fixed fifteen-minute expiry in milliseconds.",
            "Step 7: Print the source byte count without exposing the token.",
            "Step 8: Print whether any stored record value contains the raw token.",
            "Step 9: Print whether hashing the presented token matches the saved fingerprint.",
            "Step 10: The output is \"token bytes: 32\", then \"raw token saved: false\", then \"hash matches: true\"."
          ],
          "output": "token bytes: 32\nraw token saved: false\nhash matches: true"
        },
        {
          "title": "Reject expiry and reuse",
          "language": "javascript",
          "environment": "node",
          "code": "import { createHash, randomBytes } from 'node:crypto';\n// Models serial reset consumption; production needs atomic storage and real password hashing.\nconst issueToken = (bytes = randomBytes) => bytes(32).toString('hex');\nconst token = issueToken(size => Buffer.alloc(size, 8));\nconst hash = value => createHash('sha256').update(value).digest('hex');\nconst user = {\n  tokenHash: hash(token), purpose: 'reset', expiresAt: 2000,\n  passwordState: 'old-hash', sessions: ['fake-session'], refreshTokens: ['fake-refresh']\n};\nconst reset = (record, presented, now, newPasswordHash) => {\n  if (record.purpose !== 'reset' || !record.tokenHash || now >= record.expiresAt) return 'deny';\n  if (hash(presented) !== record.tokenHash) return 'deny';\n  record.passwordState = newPasswordHash;\n  record.tokenHash = null;\n  record.purpose = null;\n  record.expiresAt = null;\n  record.sessions = [];\n  record.refreshTokens = [];\n  return 'allow';\n};\nconsole.log('expired:', reset({ ...user }, token, 2000, 'FAKE-NEW-HASH'));\nconsole.log('wrong token:', reset(user, 'FAKE-WRONG-TOKEN', 1000, 'FAKE-NEW-HASH'));\nconsole.log('first use:', reset(user, token, 1000, 'FAKE-NEW-HASH'));\nconsole.log('reuse:', reset(user, token, 1000, 'FAKE-NEW-HASH'));\nconsole.log('other sessions:', user.sessions.length);\nconsole.log('refresh tokens:', user.refreshTokens.length);",
          "walkthrough": [
            "Step 1: Import the cryptographic hashing function and default byte generator.",
            "Step 2: Declare the serial model and the production requirements it does not implement.",
            "Step 3: Define generation with a replaceable byte source.",
            "Step 4: Inject fixed fake bytes for a repeatable link token.",
            "Step 5: Define the hash used for stored and presented token comparisons.",
            "Step 6: Start a fake user's server-side reset record.",
            "Step 7: Store the token fingerprint, purpose, and fixed expiry.",
            "Step 8: Add fake password state and existing access records for reset cleanup.",
            "Step 9: Define reset with a record, presented token, explicit clock, and already-hashed replacement password.",
            "Step 10: Reject wrong purposes, consumed tokens, and times at or beyond expiry.",
            "Step 11: Reject a presented token whose fingerprint differs.",
            "Step 12: Replace the fake password state after the checks succeed.",
            "Step 13: Clear the saved fingerprint so another use fails.",
            "Step 14: Clear the consumed token's purpose.",
            "Step 15: Clear its no-longer-needed expiry.",
            "Step 16: Invalidate the other saved sessions.",
            "Step 17: Invalidate the saved refresh tokens.",
            "Step 18: Return the successful decision after completing the state changes.",
            "Step 19: Print the denial at expiry against an independent copy of the record.",
            "Step 20: Print the denial for a wrong token before expiry.",
            "Step 21: Print success for the legitimate token using the original record before expiry.",
            "Step 22: Print the denial when trying the consumed token again.",
            "Step 23: Print the remaining session count after reset cleanup.",
            "Step 24: Print the remaining refresh token count after reset cleanup.",
            "Step 25: The output is \"expired: deny\", then \"wrong token: deny\", then \"first use: allow\", then \"reuse: deny\", then \"other sessions: 0\", then \"refresh tokens: 0\"."
          ],
          "output": "expired: deny\nwrong token: deny\nfirst use: allow\nreuse: deny\nother sessions: 0\nrefresh tokens: 0"
        }
      ],
      "keyPoints": [
        "Generate real link tokens from unpredictable bytes; fixed bytes are only for these examples.",
        "Save the hash, purpose, and expiry instead of the raw token.",
        "Consume tokens once through an atomic storage change.",
        "Keep request responses uniform and rate limit both routes.",
        "Protect links with HTTPS, no-referrer, and careful logging.",
        "End other sessions and refresh tokens after password reset."
      ],
      "commonMistakes": [
        "Saving raw tokens lets someone with database read access immediately use outstanding links.",
        "Clearing a token in a separate write can allow simultaneous uses.",
        "Accepting reset and verification tokens interchangeably grants the wrong power.",
        "Logging full link addresses can expose temporary credentials."
      ],
      "links": [
        {
          "title": "Forgot Password Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Walks through safe reset requests, link tokens, and password changes in clear stages."
        }
      ]
    },
    {
      "topicId": "jwt-react-auth",
      "summary": "React keeps a server-confirmed user in shared state. A protected component waits for that check before choosing private content or a sign-in screen.",
      "syntax": [
        {
          "title": "Provide shared authentication state",
          "language": "jsx",
          "code": "const AuthContext = createContext(null);\nfunction useAuth() { return useContext(AuthContext); }\nfunction AuthProvider({ children }) {\n  return <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>;\n}",
          "parts": [
            {
              "part": "AuthContext",
              "meaning": "Carries shared authentication state to nested components."
            },
            {
              "part": "useAuth",
              "meaning": "Reads the nearest provider value."
            },
            {
              "part": "value={{ user, loading, login, logout }}",
              "meaning": "Shares the checked user, startup state, and login actions."
            }
          ]
        },
        {
          "title": "Ask the server with cookies",
          "language": "javascript",
          "code": "const response = await fetch('/me', {\n  credentials: 'include'\n});\nconst user = response.ok ? await response.json() : null;",
          "parts": [
            {
              "part": "credentials: 'include'",
              "meaning": "Allows browser cookies on requests, including permitted requests to another origin."
            },
            {
              "part": "response.ok",
              "meaning": "Distinguishes a successful identity response before reading a user."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Ask before showing private content",
          "points": [
            "The server decides whether a login is valid. React asks GET /me when the page starts instead of trusting a saved browser flag.",
            "Think of React as a reception display waiting for the guard’s answer. Showing a guest’s name cannot unlock a server-side door.",
            "Keep user as null before the answer arrives, and loading as true. A null user alone cannot distinguish waiting from being signed out.",
            "On a successful identity response, store the returned user and finish loading. On 401, finish loading with no user and offer sign-in."
          ]
        },
        {
          "heading": "Share the answer",
          "points": [
            "A context is a shared value available to nested React components. createContext defines its channel, and a provider supplies the current value.",
            "An auth provider keeps user, loading, login, and logout together. The useAuth hook reads that shared value through useContext wherever needed.",
            "Login waits for the server to accept credentials, then updates user. Logout asks the server to end login before clearing the confirmed identity.",
            "Clear private cached data during logout too. A later user must not see information left in memory by the previous signed-in user."
          ]
        },
        {
          "heading": "Wait at the boundary",
          "points": [
            "A protected route is a component that chooses what to show from the auth state. It can work without a router library.",
            "While loading is true, show a loading message. Once loading ends, show children for a user or the sign-in screen for no user.",
            "This order avoids briefly showing sign-in during a successful startup check. The loading branch must come before the branch testing the user.",
            "A temporary network failure is different from a confirmed 401. Real projects should offer an error or retry state instead of assuming logout."
          ]
        },
        {
          "heading": "Keep cookies on the server path",
          "points": [
            "For cookie authentication, fetch with credentials: include when calling the identity and login endpoints. Let the browser handle the authentication cookie.",
            "An HttpOnly cookie cannot be read by React, and React does not need to read it. Keep access tokens out of localStorage.",
            "Requests to another origin also need matching server cross-origin permissions. Credential inclusion does not override SameSite or the browser’s cookie policy.",
            "Hiding a delete button helps users understand available actions. The server must still verify identity and permission on every protected request."
          ]
        },
        {
          "heading": "Follow the state changes",
          "points": [
            "The first example starts with Loading, then shows a server-confirmed user. Its fake asynchronous API stands in for a successful /me response.",
            "The second starts signed out and offers login and logout actions through context. Each fake server response arrives after a short timer.",
            "An effect cleanup ignores answers after its component stops being used. This prevents an old startup check from updating an abandoned view.",
            "The display comparison still applies: context shares the guard’s latest answer. Server checks remain necessary when that answer becomes old or incorrect."
          ]
        }
      ],
      "terms": [
        {
          "term": "auth context",
          "meaning": "An auth context shares the checked user and related state across nested components."
        },
        {
          "term": "provider",
          "meaning": "A provider supplies a context value to components beneath it."
        },
        {
          "term": "useAuth",
          "meaning": "A custom hook that reads the shared authentication context."
        },
        {
          "term": "protected route",
          "meaning": "A component that chooses private content or sign-in after checking auth state."
        },
        {
          "term": "loading state",
          "meaning": "A value that records whether the initial identity check is still waiting."
        }
      ],
      "examples": [
        {
          "title": "Wait for the startup identity",
          "language": "jsx",
          "environment": "browser",
          "code": "import { createContext, useContext, useEffect, useState } from 'react';\nconst Auth = createContext(null);\nconst api = () => new Promise(resolve => setTimeout(() => resolve({ name: 'Mira' }), 20));\nfunction Private() {\n  const { user, loading } = useContext(Auth);\n  return loading ? 'Loading' : user ? 'Hello ' + user.name : 'Sign in';\n}\nfunction App() {\n  const [user, setUser] = useState(null), [loading, setLoading] = useState(true);\n  useEffect(() => { let active = true; api().then(user => { if (active) { setUser(user); setLoading(false); } }); return () => { active = false; }; }, []);\n  return <Auth.Provider value={{ user, loading }}><Private /></Auth.Provider>;\n}",
          "walkthrough": [
            "Step 1: Import the context and state hooks needed for startup authentication.",
            "Step 2: Create a channel for the checked identity.",
            "Step 3: Simulate a successful identity response after 20 milliseconds.",
            "Step 4: Define the component that chooses public or private content.",
            "Step 5: Read both the user and the waiting state.",
            "Step 6: Show Loading before deciding whether the user is signed in.",
            "Step 7: Define App as the owner of startup authentication state.",
            "Step 8: Begin with an unknown identity and a pending check.",
            "Step 9: Ask once and ignore a late answer after cleanup.",
            "Step 10: Share the resulting state with the private component.",
            "Step 11: The output is Loading; Hello Mira."
          ],
          "output": "Loading\nHello Mira"
        },
        {
          "title": "Login and logout through useAuth",
          "language": "jsx",
          "environment": "browser",
          "code": "import { createContext, useContext, useEffect, useState } from 'react';\nconst Auth = createContext(null);\nlet session = null;\nconst api = action => new Promise(resolve => setTimeout(() => { if (action === 'login') session = { name: 'Mira' }; if (action === 'logout') session = null; resolve(session); }, 20));\nfunction useAuth() { return useContext(Auth); }\nfunction Protected({ children }) {\n  const { user, loading, login } = useAuth();\n  return loading ? 'Loading' : user ? children : <button onClick={login}>Sign in</button>;\n}\nfunction Content() {\n  const { user, logout } = useAuth();\n  return <><span>Private: {user.name} </span><button onClick={logout}>Sign out</button></>;\n}\nfunction App() {\n  const [user, setUser] = useState(null), [loading, setLoading] = useState(true);\n  useEffect(() => { let active = true; api('me').then(user => { if (active) { setUser(user); setLoading(false); } }); return () => { active = false; }; }, []);\n  const login = async () => setUser(await api('login'));\n  const logout = async () => setUser(await api('logout'));\n  return <Auth.Provider value={{ user, loading, login, logout }}><Protected><Content /></Protected></Auth.Provider>;\n}",
          "walkthrough": [
            "Step 1: Import React hooks for shared authentication.",
            "Step 2: Create the authentication context.",
            "Step 3: Keep a fake server session separate from React state.",
            "Step 4: Simulate identity, login, and logout replies with a 20-millisecond timer.",
            "Step 5: Expose the shared value through useAuth.",
            "Step 6: Define the boundary around private children.",
            "Step 7: Read the identity, initial waiting state, and login action.",
            "Step 8: Wait first, then choose private content or a sign-in button.",
            "Step 9: Define the private content component.",
            "Step 10: Read the confirmed user and logout action.",
            "Step 11: Show the user name and a sign-out button.",
            "Step 12: Define App as the provider of state and actions.",
            "Step 13: Start with identity unknown and the initial check pending.",
            "Step 14: Ask the fake server once and ignore abandoned answers.",
            "Step 15: Update the identity after login succeeds.",
            "Step 16: Clear the identity after server logout succeeds.",
            "Step 17: Provide state and actions around the protected content.",
            "Step 18: The output is Loading; Sign in; Private: Mira Sign out; Sign in."
          ],
          "output": "Loading\nSign in\nPrivate: Mira Sign out\nSign in"
        }
      ],
      "keyPoints": [
        "Ask the server for the current user at startup.",
        "Track loading separately from a null user.",
        "Share user and actions through context and useAuth.",
        "Use cookie credentials without copying tokens into localStorage.",
        "Client visibility controls never replace server permissions."
      ],
      "commonMistakes": [
        "Testing only user before loading causes a brief sign-in screen during startup.",
        "Reading a localStorage flag as proof of login trusts editable browser data.",
        "Clearing React state without ending the server session can leave the browser logged in."
      ],
      "links": [
        {
          "title": "React: Passing Data Deeply with Context",
          "url": "https://react.dev/learn/passing-data-deeply-with-context",
          "kind": "article",
          "language": "English",
          "why": "Explains providers and shared values through small component examples."
        }
      ]
    },
    {
      "topicId": "jwt-refresh-on-401",
      "summary": "An expired access token can produce 401 while the user is still signed in. Renew once, repeat the request once, and ask for sign-in when renewal is refused.",
      "syntax": [
        {
          "title": "Share one refresh and retry once",
          "language": "javascript",
          "code": "let pendingRefresh = null;\nasync function request(makeRequest) {\n  let response = await makeRequest();\n  if (response.status !== 401) return response;\n  if (!pendingRefresh) pendingRefresh = fetch('/refresh', { method: 'POST', credentials: 'include' }).finally(() => { pendingRefresh = null; });\n  const refreshed = await pendingRefresh;\n  if (!refreshed.ok) return refreshed;\n  return makeRequest();\n}",
          "parts": [
            {
              "part": "pendingRefresh",
              "meaning": "Shares one in-progress refresh among requests that reach this check together."
            },
            {
              "part": "makeRequest",
              "meaning": "Builds a fresh request each time, including a reusable body and current credentials."
            },
            {
              "part": "fetch('/refresh'",
              "meaning": "Calls refresh directly so it cannot recursively invoke this wrapper."
            },
            {
              "part": "return makeRequest()",
              "meaning": "Repeats the original operation once without another refresh attempt."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "An expired pass can be renewed",
          "points": [
            "A short access token may expire while someone is reading a page. Their next protected request receives 401 even without an intentional logout.",
            "Think of a hotel key card whose short access window ended. Reception may renew it after checking the longer-lived booking proof.",
            "The client asks the refresh route for new access proof. Successful renewal lets work continue without making the user type their password again.",
            "Refresh tokens appear in OAuth 2.0, specified by RFC 6749. A custom login API needs its own clear contract."
          ]
        },
        {
          "heading": "Repeat with a strict limit",
          "points": [
            "A fetch wrapper is a helper around fetch that adds shared request behavior. First send the original request and inspect its response status.",
            "For an eligible 401, call refresh directly once. When renewal succeeds, repeat the original request using the renewed cookie or current header token.",
            "Do not send the refresh request through the same retry wrapper. Otherwise a rejected refresh could ask for refresh again without ever stopping.",
            "Retry the original operation only once. If that retry still receives 401, return the failure and require sign-in instead of starting another renewal."
          ]
        },
        {
          "heading": "Handle several waiting requests",
          "points": [
            "Several requests can fail together when they use the same expired token. Starting a separate renewal for each wastes work and complicates rotation.",
            "A pending promise is a shared value representing unfinished asynchronous work. Store the refresh promise so overlapping failures can await one exchange.",
            "Clear the shared promise in finally, whether renewal succeeds or fails. A settled failure must not permanently block future deliberate attempts after login.",
            "For late failures, compare the credential version used by the request with the current version. Reuse an already renewed credential before refreshing again."
          ]
        },
        {
          "heading": "The server checks renewal proof",
          "points": [
            "The refresh route checks the refresh credential, its expiry, and its stored session status. It must not depend on an unexpired access token.",
            "For cookie refresh, apply CSRF protection and secure cookie settings. Invalidate the previous refresh credential when issuing its replacement through rotation.",
            "A rejected refresh means the client clears private state and shows sign-in. A network failure can show retry guidance without declaring confirmed logout.",
            "Return 403 for permission failures rather than using refresh to fix them. Where possible, identify expired access with a dedicated response error code."
          ]
        },
        {
          "heading": "Make retries safe",
          "points": [
            "Use a request factory to recreate request bodies and read current credentials. A consumed stream body cannot simply be sent a second time.",
            "Only retry operations that the server rejected before changing data. For writes, a server-side duplicate-prevention key can protect against accidental repeated effects.",
            "Refresh before expiry only when the client knows the expiry. A timer may run late, so the 401 recovery path remains necessary.",
            "The examples model reception renewing the key once, followed by one successful retry. Their fake server states isolate the sequence from token storage."
          ]
        }
      ],
      "terms": [
        {
          "term": "fetch wrapper",
          "meaning": "A helper that adds shared behavior around fetch requests."
        },
        {
          "term": "pending promise",
          "meaning": "A shared value representing an asynchronous operation that has not finished."
        },
        {
          "term": "request factory",
          "meaning": "A function that creates a fresh request using current credentials each time."
        }
      ],
      "examples": [
        {
          "title": "401, one refresh, one retry",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express(); let renewed = false, pending = null;\napp.get('/data', (req, res) => res.sendStatus(renewed ? 200 : 401));\napp.post('/refresh', (req, res) => { renewed = true; res.sendStatus(204); });\nconst server = app.listen(0), url = 'http://127.0.0.1:' + server.address().port;\nasync function send(route, method = 'GET') { const response = await fetch(url + route, { method }); console.log(route, response.status); return response; }\nasync function request() {\n  const first = await send('/data');\n  if (first.status !== 401) return first;\n  if (!pending) pending = send('/refresh', 'POST').finally(() => { pending = null; });\n  if (!(await pending).ok) return first;\n  return send('/data');\n}\nawait request();\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Import Express to model access expiry and renewal.",
            "Step 2: Keep simulated access state and a shared refresh promise.",
            "Step 3: Refuse data until the simulated access proof is renewed.",
            "Step 4: Model a successful refresh without real credential storage.",
            "Step 5: Start a local server on an assigned port.",
            "Step 6: Send a request and print its path and status in order.",
            "Step 7: Define the recovery wrapper for the protected operation.",
            "Step 8: Try data once before asking for renewal.",
            "Step 9: Return immediately when recovery is unnecessary.",
            "Step 10: Share one direct refresh operation and clear it when settled.",
            "Step 11: Stop when refresh fails instead of retrying recursively.",
            "Step 12: Retry data directly once after successful refresh.",
            "Step 13: Run the full sequence.",
            "Step 14: Close connections and stop the temporary API.",
            "Step 15: The output is /data 401; /refresh 204; /data 200."
          ],
          "output": "/data 401\n/refresh 204\n/data 200"
        },
        {
          "title": "Keep the screen while renewal runs",
          "language": "jsx",
          "environment": "browser",
          "code": "import { useEffect, useState } from 'react';\nlet renewed = false, pending = null;\nconst api = path => new Promise(resolve => setTimeout(() => { const status = path === '/refresh' ? (renewed = true, 204) : renewed ? 200 : 401; resolve({ status, ok: status < 400 }); }, 20));\nasync function request(report) {\n  const first = await api('/data');\n  report('/data ' + first.status);\n  if (first.status !== 401) return first;\n  if (!pending) pending = api('/refresh').finally(() => { pending = null; });\n  const refreshed = await pending;\n  report('/refresh ' + refreshed.status);\n  if (!refreshed.ok) return refreshed;\n  const retry = await api('/data');\n  report('/data ' + retry.status);\n  return retry;\n}\nfunction App() {\n  const [screen, setScreen] = useState('Loading');\n  useEffect(() => {\n    let active = true;\n    request(text => { if (active) setScreen(text); }).then(response => { if (active) setScreen(response.ok ? '/data 200: Private content' : 'Sign in'); });\n    return () => { active = false; };\n  }, []);\n  return screen;\n}",
          "walkthrough": [
            "Step 1: Import the hooks needed for the request lifecycle.",
            "Step 2: Keep simulated access state and one shared refresh promise.",
            "Step 3: Simulate data and renewal responses with 20-millisecond timers.",
            "Step 4: Define a recovery wrapper that reports progress.",
            "Step 5: Send the protected request once.",
            "Step 6: Show the initial response status.",
            "Step 7: Avoid renewal for a response other than 401.",
            "Step 8: Share a direct refresh call and clear it after settlement.",
            "Step 9: Wait for the shared renewal response.",
            "Step 10: Show the refresh status without declaring logout.",
            "Step 11: Stop when renewal is rejected.",
            "Step 12: Retry the original endpoint exactly once.",
            "Step 13: Report the retry result.",
            "Step 14: Give the final response to the screen logic.",
            "Step 15: Define App as the owner of visible request state.",
            "Step 16: Start with a loading message.",
            "Step 17: Begin the request when the component starts.",
            "Step 18: Track whether this view still needs the answer.",
            "Step 19: Show progress, then private content or sign-in from the final response.",
            "Step 20: Ignore late replies after cleanup.",
            "Step 21: Keep this startup effect limited to one run.",
            "Step 22: Return the current screen text.",
            "Step 23: The output is Loading; /data 401; /refresh 204; /data 200: Private content."
          ],
          "output": "Loading\n/data 401\n/refresh 204\n/data 200: Private content"
        }
      ],
      "keyPoints": [
        "Refresh directly after an eligible 401.",
        "Repeat the original request only once.",
        "Share a pending refresh promise across overlapping failures.",
        "Check refresh proof independently of access-token validity.",
        "Recreate request bodies and use renewed credentials on retry."
      ],
      "commonMistakes": [
        "Passing /refresh through the retry wrapper can create an endless renewal loop.",
        "Starting one refresh per failing request can conflict with refresh-token rotation.",
        "Retrying a request with its old Authorization header repeats the expired credential."
      ],
      "links": [
        {
          "title": "Auth0: Refresh Tokens",
          "url": "https://auth0.com/docs/secure/tokens/refresh-tokens",
          "kind": "article",
          "language": "English",
          "why": "Introduces renewal without another password prompt and explains refresh-token rotation."
        }
      ]
    },
    {
      "topicId": "jwt-attacks",
      "summary": "JWT security depends on strict verification and careful token handling. Reject unwanted algorithms, protect signing keys, and limit what stolen tokens can do.",
      "syntax": [
        {
          "title": "Verify an explicit token policy",
          "language": "javascript",
          "code": "const data = jwt.verify(token, secret, {\n  algorithms: ['HS256'],\n  issuer: 'login-service',\n  audience: 'records-api'\n});\nif (typeof data !== 'object' || !Number.isFinite(data.exp)) throw new Error('expiry_required');",
          "parts": [
            {
              "part": "algorithms: ['HS256']",
              "meaning": "Fixes the accepted signing method rather than trusting the token header."
            },
            {
              "part": "issuer: 'login-service'",
              "meaning": "Requires the expected service that issued this token."
            },
            {
              "part": "audience: 'records-api'",
              "meaning": "Requires this API to be an intended recipient."
            },
            {
              "part": "Number.isFinite(data.exp)",
              "meaning": "Requires a numeric expiry because verification alone does not require an exp claim."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Decide what proof is acceptable",
          "points": [
            "A signed token needs correct server checks. Attackers look for checks that can be skipped, weakened, or confused.",
            "Imagine a guard accepting a visitor badge that says no inspection needed. The alg none attack asks for that same exception during verification.",
            "alg none means the token has no signature. A careless verifier may accept attacker-written claims, including an invented user identity or admin role.",
            "Always pass an explicit algorithms list to jwt.verify and refuse none for login tokens. Modern libraries also reject many unsafe combinations by default."
          ]
        },
        {
          "heading": "Avoid mixing key meanings",
          "points": [
            "Algorithm confusion means tricking a verifier into treating one kind of key as another. A known public key can become a supposed shared secret.",
            "An attacker signs HS256 data using public RSA key bytes as the secret. A vulnerable server verifies those bytes instead of requiring RS256.",
            "Fix the expected algorithm and use its proper key type. Do not mix shared-secret and public-key algorithms in one broad verification policy.",
            "Keep token libraries current and preserve their key-type checks. The accepted algorithm comes from trusted server configuration, not a token’s requested method."
          ]
        },
        {
          "heading": "Protect the signing key",
          "points": [
            "An offline guess checks a candidate secret against a captured token without contacting the server. Login rate limits cannot stop those local guesses.",
            "Weak secrets include short words, copied examples, and unchanged defaults. Once guessed, the same secret lets an attacker create tokens the server trusts.",
            "For HS256, generate at least 32 random bytes with a secure generator and store them outside source code. Length alone cannot make predictable text safe.",
            "The tiny guess-list example deliberately uses a bad demo secret. It prints only match results and never exposes the token or guessed key."
          ]
        },
        {
          "heading": "Limit exposure and lifetime",
          "points": [
            "A signed JWT payload remains readable; its signature does not hide it. Keep passwords, signing secrets, and private account details out of claims.",
            "Avoid tokens in URLs, which can enter browser history and logs. Redact Authorization and cookie values rather than recording complete request headers.",
            "XSS can steal tokens from localStorage. Prefer the storage protections already covered, and protect transport with HTTPS outside isolated local examples.",
            "Require expiry and keep access lifetimes short. jwt.verify checks exp when present, but a token without exp needs a separate rejection rule."
          ]
        },
        {
          "heading": "Check context and key selection",
          "points": [
            "The kid header is a key-selection hint, not trusted proof. Match it against an approved key map; reject unknown keys before verification.",
            "Never turn kid into an unchecked file path or database query. Likewise, do not fetch an arbitrary verification-key URL supplied by a token.",
            "Check iss and aud against expected values when services share token infrastructure. A genuine token for another API must not grant access here.",
            "RFC 7519 defines JWT claims; deployments choose required claims. Like the guard, require your full checklist: method, key, expiry, issuer, and audience."
          ]
        }
      ],
      "terms": [
        {
          "term": "alg none",
          "meaning": "A token algorithm value that declares the absence of a signature."
        },
        {
          "term": "algorithm confusion",
          "meaning": "An attack that causes a verifier to use the wrong algorithm or key meaning."
        },
        {
          "term": "offline guess",
          "meaning": "A secret guess tested against captured data without contacting the server."
        }
      ],
      "examples": [
        {
          "title": "Refuse an unsigned token",
          "language": "javascript",
          "environment": "node",
          "code": "import jwt from 'jsonwebtoken';\nconst encode = value => Buffer.from(JSON.stringify(value)).toString('base64url');\nconst header = encode({ alg: 'none', typ: 'JWT' });\nconst payload = encode({ sub: 'u1', role: 'admin', iat: 1700000000, exp: 1700000900 });\nconst token = header + '.' + payload + '.';\ntry {\n  jwt.verify(token, 'demo-secret-at-least-32-characters-long!', { algorithms: ['HS256'], clockTimestamp: 1700000100 });\n  console.log('accepted');\n} catch (error) { console.log(error.name); }",
          "walkthrough": [
            "Step 1: Import the verifier instead of trusting hand-built token data.",
            "Step 2: Encode JSON with Buffer using Base64URL without hiding its contents.",
            "Step 3: Declare the attacker-requested none algorithm.",
            "Step 4: Invent identity and role claims with fixed times.",
            "Step 5: Join both parts with an empty signature.",
            "Step 6: Attempt verification inside an error boundary.",
            "Step 7: Require HS256 with a real demo key, so this unsigned token cannot pass.",
            "Step 8: This line would reveal an unexpected acceptance.",
            "Step 9: Print the deterministic rejection error name.",
            "Step 10: The output is JsonWebTokenError."
          ],
          "output": "JsonWebTokenError"
        },
        {
          "title": "A tiny offline secret guess list",
          "language": "javascript",
          "environment": "node",
          "code": "import jwt from 'jsonwebtoken';\nconst payload = { sub: 'u1', iat: 1700000000, exp: 1700000900 };\nconst token = jwt.sign(payload, 'demo-weak-secret', { algorithm: 'HS256' });\nlet matches = 0;\nfor (const guess of ['demo-wrong-one', 'demo-weak-secret', 'demo-wrong-two']) {\n  try {\n    jwt.verify(token, guess, { algorithms: ['HS256'], clockTimestamp: 1700000100 });\n    console.log('match', true);\n    matches += 1;\n  } catch { console.log('match', false); }\n}\nconsole.log('matches', matches);\nconst strongerDemo = jwt.sign(payload, 'demo-secret-at-least-32-characters-long!', { algorithm: 'HS256' });\ntry {\n  jwt.verify(strongerDemo, 'demo-weak-secret', { algorithms: ['HS256'], clockTimestamp: 1700000100 });\n} catch (error) { console.log(error.name); }",
          "walkthrough": [
            "Step 1: Import helpers for a local demonstration of guessed secrets.",
            "Step 2: Use fixed claims so no time or random data appears in output.",
            "Step 3: Deliberately sign with an unsafe, obviously marked demo secret.",
            "Step 4: Count matching guesses without printing their text.",
            "Step 5: Try a tiny list only against this deliberately generated token.",
            "Step 6: Handle each candidate independently.",
            "Step 7: Test whether the candidate verifies the captured signature.",
            "Step 8: Print only whether this candidate matched.",
            "Step 9: Count the successful candidate.",
            "Step 10: Print false for a wrong candidate.",
            "Step 11: Print the total number of matching candidates.",
            "Step 12: Sign a second token with a different demonstration key; production needs secure random bytes.",
            "Step 13: Try the previously matched weak key against the second token.",
            "Step 14: Verify with the same explicit algorithm and fixed clock.",
            "Step 15: Print the rejection error name without exposing any credential.",
            "Step 16: The output is match false; match true; match false; matches 1; JsonWebTokenError."
          ],
          "output": "match false\nmatch true\nmatch false\nmatches 1\nJsonWebTokenError"
        }
      ],
      "keyPoints": [
        "Refuse none and fix the accepted algorithms.",
        "Use correct key types and securely generated signing secrets.",
        "Require expiry and validate issuer and audience.",
        "Treat kid as an untrusted lookup hint.",
        "Keep payloads and logs free of secrets and full tokens."
      ],
      "commonMistakes": [
        "Assuming a long readable demo secret is suitable for production confuses length with randomness.",
        "Letting a token choose any verification algorithm can reopen old attack paths.",
        "Assuming verify requires exp allows tokens with no expiry to pass.",
        "Trusting arbitrary key locations from token headers can let attackers choose verification keys."
      ],
      "links": [
        {
          "title": "OWASP JSON Web Token Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Groups unsigned-token, key-confusion, and untrusted-key attacks with their defences."
        }
      ]
    },
    {
      "topicId": "jwt-oauth-oidc",
      "summary": "OAuth lets a service grant limited access without sharing your password. OpenID Connect adds a standard way to learn who signed in.",
      "explanation": [
        {
          "heading": "Permission and identity",
          "points": [
            "OAuth 2.0 grants limited data access without giving the client your password. Think of a valet key that opens only certain doors, not your whole house.",
            "Its four roles are resource owner, the user; client, your software; authorization server, the permission giver; and resource server, the protected API.",
            "Scopes name requested permissions, such as reading a profile. OAuth handles authorization, meaning permission; OpenID Connect, or OIDC, adds identity, meaning who signed in.",
            "OIDC provides an ID token, a JWT containing identity claims, or statements, plus a userinfo endpoint for profile details. “Sign in with Google” uses OIDC."
          ]
        },
        {
          "heading": "Follow the code exchange",
          "points": [
            "Redirect to the provider; the user signs in and approves access. The provider redirects back with a one-time code; your server exchanges it for tokens.",
            "The redirect URI, your return address, must match exactly. Bind state, an unpredictable request value, to the browser session and compare it on return against CSRF.",
            "PKCE binds the code exchange to a secret created for that attempt. It protects clients without permanent secrets and is also recommended for server clients.",
            "The fake provider models approval and the valet-key exchange, then prints fixed identity claims. Decoding only reads; real sign-in verifies signature, expiry, issuer, and audience."
          ]
        }
      ],
      "terms": [
        {
          "term": "scope",
          "meaning": "A scope names a permission requested from a provider."
        },
        {
          "term": "OpenID Connect",
          "meaning": "OpenID Connect adds verified user identity to OAuth flows."
        },
        {
          "term": "state",
          "meaning": "State is an unpredictable value tied to a browser session and checked on return."
        },
        {
          "term": "PKCE",
          "meaning": "PKCE requires proof that the client exchanging a code also started that login attempt."
        }
      ],
      "examples": [
        {
          "title": "Local code exchange and readable ID claims",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport jwt from 'jsonwebtoken';\nconst provider = express(); provider.use(express.urlencoded({ extended: false }));\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst id = jwt.sign({ sub: 'u1', name: 'Reader', iss: 'demo-provider', aud: 'demo-client', iat: 1000, exp: 2000 }, secret);\nconst codes = new Set(); let callback;\nprovider.get('/authorize', (req, res) => {\n  if (req.query.redirect_uri !== callback || req.query.scope !== 'openid profile') return res.sendStatus(400);\n  codes.add('demo-code'); res.redirect(callback + '?code=demo-code&state=' + encodeURIComponent(req.query.state));\n});\nprovider.post('/token', (req, res) => {\n  if (req.body.redirect_uri !== callback || !codes.delete(req.body.code)) return res.sendStatus(400);\n  res.json({ access_token: 'demo-access', id_token: id, token_type: 'Bearer' });\n});\nconst server = provider.listen(0); const base = 'http://127.0.0.1:' + server.address().port; callback = base + '/callback';\nconst state = 'demo-fixed-state'; // Real clients generate unpredictable state and bind it to the browser session.\nconst query = new URLSearchParams({ redirect_uri: callback, scope: 'openid profile', state });\nconst approval = await fetch(base + '/authorize?' + query, { redirect: 'manual' }); console.log('redirect', approval.status);\nconst returned = new URL(approval.headers.get('location')); if (returned.searchParams.get('state') !== state) throw Error('State mismatch');\nconsole.log('callback code', returned.searchParams.has('code'));\nconst exchange = await fetch(base + '/token', { method: 'POST', body: new URLSearchParams({ code: returned.searchParams.get('code'), redirect_uri: callback }) });\nconst tokens = await exchange.json(); console.log('exchange', exchange.status);\nconst claims = jwt.decode(tokens.id_token); console.log('identity', claims.sub, claims.name);\nconsole.log('reused code', (await fetch(base + '/token', { method: 'POST', body: new URLSearchParams({ code: 'demo-code', redirect_uri: callback }) })).status);\nserver.closeAllConnections(); server.close();",
          "walkthrough": [
            "Step 1: Load Express for a fake local identity provider.",
            "Step 2: Load the token library to create and read a fixed ID token.",
            "Step 3: Create the provider and parse form-encoded token requests.",
            "Step 4: Use a clearly marked demonstration signing secret.",
            "Step 5: Create fixed identity claims; an ID token is intended for the named client.",
            "Step 6: Keep one-time codes in memory and reserve the callback address.",
            "Step 7: Model approval at the provider authorization endpoint.",
            "Step 8: Require the registered callback and the requested identity scopes in this tiny model.",
            "Step 9: Record a code and redirect with the original state value after simulated approval.",
            "Step 10: Define the server-to-server code exchange endpoint.",
            "Step 11: Check the callback and consume the code, rejecting reuse.",
            "Step 12: Return demonstration tokens; real clients also use PKCE or client authentication as appropriate.",
            "Step 13: Start locally and register an exact callback without printing the port.",
            "Step 14: Use fixed state only for reproducibility; real state must be unpredictable and session-bound.",
            "Step 15: Build the authorization request with the exact callback and requested scopes.",
            "Step 16: Request simulated approval and print the redirect status without following it.",
            "Step 17: Read the return address and reject a state mismatch.",
            "Step 18: Print whether the callback contains a code.",
            "Step 19: Exchange that code through a local POST request.",
            "Step 20: Read the tokens and print the exchange status.",
            "Step 21: Decode and print fixed identity claims; this reading step does not verify sign-in.",
            "Step 22: Repeat the consumed code exchange and print its rejection status.",
            "Step 23: Close active connections and stop the fake provider.",
            "Step 24: The output is “redirect 302”, then “callback code true”, then “exchange 200”, then “identity u1 Reader”, then “reused code 400”."
          ],
          "output": "redirect 302\ncallback code true\nexchange 200\nidentity u1 Reader\nreused code 400"
        }
      ],
      "keyPoints": [
        "OAuth grants permission; OIDC adds identity.",
        "The code flow exchanges a one-time code on the server.",
        "Use exact redirect matching, session-bound state, and PKCE.",
        "An ID token is for the client; use an access token for protected APIs.",
        "Decoding claims does not verify identity."
      ],
      "commonMistakes": [
        "Treating an OAuth access token as proof of identity skips OIDC identity checks.",
        "Using a fixed state value in production fails to bind the callback to a login attempt.",
        "Copying the fake provider into production omits real login, consent, client checks, and PKCE."
      ],
      "links": [
        {
          "title": "Authorization Code Flow (OAuth 2.0, RFC 6749)",
          "url": "https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow",
          "kind": "article",
          "language": "English",
          "why": "Walks through redirects and the server-side code exchange."
        }
      ]
    },
    {
      "topicId": "jwt-provider-or-build",
      "summary": "Building authentication gives you control and ongoing security work. A provider handles many identity features while adding cost and an outside dependency.",
      "explanation": [
        {
          "heading": "What you own",
          "points": [
            "Authentication is like managing a building’s front desk, not just handing out keys. Password reset, email verification, social login, and session management all need ongoing care.",
            "You also own rate limits, breach handling, legal duties, and multi-factor authentication, which asks for another proof beyond a password. Building gives control without a vendor, but keeps these risks yours.",
            "A provider is an identity service, such as Auth0 or Clerk, that handles many of these features. Costs include price at scale, dependency, outages, and lock-in, meaning migration becomes difficult.",
            "Passport and Auth.js offer libraries between building everything and buying a service. They connect login methods, while you still choose storage, recovery rules, deployment, and protections."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "For a learning project or very small, low-risk service, build enough to understand the moving parts. Keep the scope narrow and plan maintenance before accepting real users.",
            "For a product with real users and a small team, usually choose a provider. Check feature coverage, export options, pricing at expected usage, and outage behavior first.",
            "An interview rule: buy routine identity work unless specific control needs justify owning its risks. A provider still leaves your routes responsible for checking permissions.",
            "Interviewers often ask how you built authentication and expect token and cookie understanding. The code compares two front-desk checks; buying identity still requires trusted token verification."
          ]
        }
      ],
      "terms": [
        {
          "term": "provider",
          "meaning": "A provider is an outside identity service that supplies sign-in and related account features."
        },
        {
          "term": "multi-factor authentication",
          "meaning": "Multi-factor authentication requires proofs from different categories, such as a password and a security key."
        },
        {
          "term": "lock-in",
          "meaning": "Lock-in makes moving away from a service difficult or expensive."
        }
      ],
      "examples": [
        {
          "title": "Own middleware and a provider-style check",
          "language": "javascript",
          "environment": "node",
          "code": "import jwt from 'jsonwebtoken';\nimport { generateKeyPairSync } from 'node:crypto';\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst ownToken = jwt.sign({ sub: 'u1', iat: 1000, exp: 2000 }, secret);\nfunction ownMiddleware(req, res, next) {\n  try { req.user = jwt.verify(req.token, secret, { algorithms: ['HS256'], clockTimestamp: 1500 }); next(); }\n  catch { res.sendStatus(401); }\n}\nconst { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });\nconst providerToken = jwt.sign({ sub: 'u1', iss: 'demo-provider', aud: 'demo-api', iat: 1000, exp: 2000 }, privateKey, { algorithm: 'RS256' });\nfunction verifyProvider(token) {\n  return jwt.verify(token, publicKey, { algorithms: ['RS256'], issuer: 'demo-provider', audience: 'demo-api', clockTimestamp: 1500 });\n}\nconst req = { token: ownToken };\nownMiddleware(req, { sendStatus: status => console.log(status) }, () => console.log('own', req.user.sub === 'u1'));\nconsole.log('provider', verifyProvider(providerToken).sub === 'u1');",
          "walkthrough": [
            "Step 1: Load the token library for both approaches.",
            "Step 2: Load key generation for a simulated provider signing key.",
            "Step 3: Choose an obvious demonstration secret for the owned approach.",
            "Step 4: Create a fixed token issued by your own code.",
            "Step 5: Define owned middleware independently of a listening server.",
            "Step 6: Verify the owned token and continue only after acceptance.",
            "Step 7: Reject invalid credentials with 401.",
            "Step 8: Generate keys locally to simulate the provider; a real consumer obtains trusted public keys.",
            "Step 9: Issue a provider-style access token for a specific API using fixed claims.",
            "Step 10: Define the separate provider-token verification function.",
            "Step 11: Check signature, algorithm, issuer, audience, and fixed expiry time before returning identity.",
            "Step 12: Prepare a request carrying the owned token for the middleware check.",
            "Step 13: Call owned middleware with tiny response and continuation substitutes and print acceptance.",
            "Step 14: Check the provider-style token and print the same identity comparison.",
            "Step 15: The output is “own true”, then “provider true”."
          ],
          "output": "own true\nprovider true"
        }
      ],
      "keyPoints": [
        "Authentication includes recovery, session handling, and incident response.",
        "Providers reduce identity work but add cost and dependencies.",
        "Libraries leave operational responsibility with you.",
        "Choose based on team capacity, risk, and control needs.",
        "Understand tokens, cookies, and permissions with either choice."
      ],
      "commonMistakes": [
        "Assuming a provider protects every route leaves your own permission checks missing.",
        "Comparing only the monthly fee ignores maintenance and breach response work.",
        "Calling a token-verification function a complete authentication system hides recovery and session requirements."
      ],
      "links": [
        {
          "title": "Introduction to Auth0",
          "url": "https://auth0.com/docs/get-started/identity-fundamentals/introduction-to-auth0",
          "kind": "article",
          "language": "English",
          "why": "Shows what an identity provider supplies before you compare ownership and costs."
        }
      ]
    },
    {
      "topicId": "jwt-testing-auth",
      "summary": "Auth tests prove both accepted and rejected requests behave correctly. Use supertest against an Express instance and fixed token times for fast, repeatable checks.",
      "syntax": [
        {
          "title": "Request a protected route without listening yourself",
          "language": "javascript",
          "code": "describe('protected route', () => {\n  it('rejects missing credentials', async () => {\n    const response = await request(app).get('/private');\n    expect(response.status).toBe(401);\n  });\n});",
          "parts": [
            {
              "part": "request(app)",
              "meaning": "Pass the exported Express instance to supertest without calling listen in the server module."
            },
            {
              "part": "expect(response.status).toBe(401)",
              "meaning": "Require rejection when credentials are missing."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Check every doorway",
          "points": [
            "Treat tests like checking doors: invited people enter, and everyone else stays outside. Successful login proves little about security.",
            "Test right and wrong passwords, missing tokens, valid tokens, and expired tokens. Expect 401 for missing or invalid credentials; expect 200 only when access is allowed.",
            "Try another user’s token against a private resource and expect 403 or 404. Test refresh before logout, refresh afterward, and remaining access-token lifetime.",
            "Use Jest and supertest against an Express instance exported without listen. This example exports that instance in the same file; supertest manages temporary listeners for each request."
          ]
        },
        {
          "heading": "Make failures repeatable",
          "points": [
            "A helper creates a test user and token together, keeping ownership clear. Each test starts with fresh records so logout cannot change another test.",
            "Use fixed expiry values and a fake clock, a chosen substitute for current time. The code checks these doorways with fixed verification time, so expired tokens need no waiting.",
            "Test rejection paths as carefully as successful requests, including tampered tokens and invalid refresh records. The compact example groups related status checks; larger suites can separate them.",
            "Never log or snapshot secrets, meaning save them in expected-output files. The code prints Jest’s summary and uses demo credentials, without production account data."
          ]
        }
      ],
      "terms": [
        {
          "term": "fake clock",
          "meaning": "A fake clock replaces current time with a controlled test value."
        },
        {
          "term": "test helper",
          "meaning": "A test helper prepares reusable inputs such as a user and a token."
        },
        {
          "term": "snapshot",
          "meaning": "A snapshot saves output for comparison with later test runs."
        }
      ],
      "examples": [
        {
          "title": "Credentials, ownership, expiry, refresh, and logout",
          "language": "javascript",
          "environment": "node",
          "code": "const express = require('express');\nconst request = require('supertest');\nconst jwt = require('jsonwebtoken');\nconst bcrypt = require('bcryptjs');\nconst secret = 'demo-secret-at-least-32-characters-long!';\nconst app = express(); app.use(express.json()); module.exports = app;\nconst hash = bcrypt.hashSync('demo-password', 4); // Low test-only cost.\nconst makeUser = (id = 'u1', exp = 2000) => ({ id, token: jwt.sign({ sub: id, iat: 1000, exp }, secret) });\nlet refreshes;\napp.post('/login', async (req, res) => res.sendStatus(await bcrypt.compare(req.body.password, hash) ? 200 : 401));\napp.get('/users/:id', (req, res) => {\n  try { const user = jwt.verify(req.get('Authorization')?.slice(7), secret, { algorithms: ['HS256'], clockTimestamp: 1500 }); res.sendStatus(user.sub === req.params.id ? 200 : 403); }\n  catch { res.sendStatus(401); }\n});\napp.post('/refresh', (req, res) => res.sendStatus(refreshes.has(req.body.refresh) ? 200 : 401));\napp.post('/logout', (req, res) => { refreshes.delete(req.body.refresh); res.sendStatus(204); });\ndescribe('auth routes', () => {\n  beforeEach(() => { refreshes = new Set(['demo-refresh']); });\n  it('accepts only the right password', async () => {\n    for (const [password, status] of [['demo-password', 200], ['wrong', 401]]) expect((await request(app).post('/login').send({ password })).status).toBe(status);\n  });\n  it('checks credentials, expiry, ownership, and tampering', async () => {\n    for (const [token, status] of [[null, 401], [makeUser().token, 200], [makeUser('u1', 1400).token, 401], [makeUser('u2').token, 403], ['broken', 401]]) { const call = request(app).get('/users/u1'); if (token) call.set('Authorization', 'Bearer ' + token); expect((await call).status).toBe(status); }\n  });\n  it('stops refresh after logout while copied access still works', async () => {\n    const body = { refresh: 'demo-refresh' }, copied = makeUser().token; expect((await request(app).post('/refresh').send(body)).status).toBe(200); expect((await request(app).post('/logout').send(body)).status).toBe(204); expect((await request(app).post('/refresh').send(body)).status).toBe(401); expect((await request(app).get('/users/u1').set('Authorization', 'Bearer ' + copied)).status).toBe(200);\n  });\n});",
          "walkthrough": [
            "Step 1: Load Express for an exported server instance without an explicit listener.",
            "Step 2: Load supertest to send requests directly to that instance.",
            "Step 3: Load token creation and verification for test credentials.",
            "Step 4: Load bcrypt so both password cases exercise a real password comparison.",
            "Step 5: Use a demonstration secret shared only by this local fixture.",
            "Step 6: Export the Express instance and enable JSON parsing without calling listen.",
            "Step 7: Prepare a low-cost test hash without printing the password or hash.",
            "Step 8: Create a user identity and fixed-time token together with a reusable helper.",
            "Step 9: Reserve refresh records that each test will reset.",
            "Step 10: Define a minimal single-user login fixture returning success or rejection after comparison.",
            "Step 11: Define a route whose resource belongs to the user named in its path.",
            "Step 12: Verify at a fixed clock and enforce ownership after checking credentials.",
            "Step 13: Reject missing, expired, or malformed tokens with 401.",
            "Step 14: Define a minimal refresh-eligibility route for testing server record removal.",
            "Step 15: Define logout that removes the refresh record; cookie clearing is tested separately in the logout example.",
            "Step 16: Group the authentication tests.",
            "Step 17: Reset refresh records before every test to prevent shared-state surprises.",
            "Step 18: Start the right-password and wrong-password test.",
            "Step 19: Send both password cases and require the corresponding status for each.",
            "Step 20: Start the missing, valid, expired, other-user, and malformed-token checks.",
            "Step 21: Run all five token cases against the same owned resource and assert every status.",
            "Step 22: Start the refresh and logout lifecycle test.",
            "Step 23: Assert renewal before logout, logout success, renewal rejection afterward, and surviving copied access.",
            "Step 24: The output is “Tests: 3 passed, 3 total”."
          ],
          "output": "Tests: 3 passed, 3 total"
        }
      ],
      "keyPoints": [
        "Test failures as thoroughly as successes.",
        "Verify credentials before checking resource ownership.",
        "Export Express without listen and let supertest manage requests.",
        "Control verification time rather than waiting for expiry.",
        "Reset fixtures and keep secrets out of snapshots and logs."
      ],
      "commonMistakes": [
        "Testing only status 200 misses broken rejection and ownership checks.",
        "Waiting for real token expiry makes tests slow and unreliable.",
        "Expecting logout to reject an otherwise valid copied access token contradicts an expiry-only design."
      ],
      "links": [
        {
          "title": "supertest README",
          "url": "https://github.com/forwardemail/supertest",
          "kind": "article",
          "language": "English",
          "why": "Shows requests and assertions against an Express instance without a manual listener."
        }
      ]
    },
    {
      "topicId": "jwt-oauth-pkce",
      "summary": "PKCE binds an authorization code to the client that started the sign-in. A stolen code alone cannot complete the token exchange.",
      "syntax": [
        {
          "title": "Compute an S256 challenge",
          "language": "javascript",
          "code": "import { createHash } from \"node:crypto\";\nconst verifier = \"FAKE-VERIFIER-abcdefghijklmnopqrstuvwxyz-0123456789\";\nconst challenge = createHash(\"sha256\").update(verifier).digest(\"base64url\");",
          "parts": [
            {
              "part": "createHash(\"sha256\")",
              "meaning": "Create the SHA-256 hash operation required by S256."
            },
            {
              "part": ".update(verifier)",
              "meaning": "Supply the verifier text as the hash input."
            },
            {
              "part": ".digest(\"base64url\")",
              "meaning": "Encode the hash with URL-safe characters and no padding."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Follow the code journey",
          "points": [
            "Think of sign-in as collecting a ticket, then showing its matching receipt. The authorization code is the temporary ticket.",
            "Send the user to the provider with client_id identifying your client, redirect_uri naming its callback, and scope listing requested access.",
            "Include state, an unpredictable request marker, and code_challenge. After sign-in, the provider returns a code and the same state; verify state.",
            "State prevents cross-site request forgery on this redirect. Your server exchanges the code and code_verifier for tokens directly, outside the browser."
          ]
        },
        {
          "heading": "Keep the matching receipt",
          "points": [
            "PKCE means Proof Key for Code Exchange. Its code_verifier is a fresh random string kept by the client, like that matching receipt.",
            "The code_challenge is its SHA-256 hash, a one-way fingerprint, encoded with base64url, URL-safe text. S256 names this method; recompute during exchange.",
            "A stolen code alone lacks the verifier. Use PKCE for every client; OAuth 2.1 specifies it. This example uses a fixed public test verifier.",
            "For identity details, revisit earlier OpenID Connect notes: it adds the openid scope and an ID token describing authenticated identity."
          ]
        }
      ],
      "terms": [
        {
          "term": "state",
          "meaning": "An unpredictable request marker binds the returned redirect to the sign-in request."
        },
        {
          "term": "PKCE",
          "meaning": "Proof Key for Code Exchange binds an authorization code to a client-held verifier."
        },
        {
          "term": "code_verifier",
          "meaning": "The client keeps this fresh random string until it exchanges the authorization code."
        },
        {
          "term": "code_challenge",
          "meaning": "The provider receives a transformed verifier and later checks the submitted verifier against it."
        }
      ],
      "examples": [
        {
          "title": "Match a verifier to its S256 challenge",
          "language": "javascript",
          "environment": "node",
          "code": "import { createHash } from \"node:crypto\";\n// Models S256 only; fixed public test data, no redirects or provider.\nconst verifier = \"dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk\";\nfunction challengeFor(value) {\n  return createHash(\"sha256\").update(value).digest(\"base64url\");\n}\nconst challenge = challengeFor(verifier);\nconsole.log(verifier);\nconsole.log(challenge);\nconsole.log(challengeFor(verifier) === challenge);",
          "walkthrough": [
            "Step 1: Import the built-in hash function used to calculate S256.",
            "Step 2: Explain that the example models hashing with public test data only.",
            "Step 3: Set the fixed public verifier from the specification's worked example.",
            "Step 4: Define a helper that transforms a verifier into its challenge.",
            "Step 5: Hash the supplied text with SHA-256 and encode the bytes as unpadded base64url.",
            "Step 6: Calculate the challenge from the fixed verifier.",
            "Step 7: Print the fixed verifier so the original input is visible.",
            "Step 8: Print its S256 challenge so the transformed value is visible.",
            "Step 9: Recompute the challenge and print whether it matches the saved challenge.",
            "Step 10: Expected output is \"dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk\\nE9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM\\ntrue\"."
          ],
          "output": "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk\nE9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM\ntrue"
        }
      ],
      "keyPoints": [
        "Use fresh state and verifier values for every real authorization request.",
        "Send the challenge during authorization and the verifier during token exchange.",
        "Use S256 to hash and base64url-encode the verifier.",
        "In the server-based flow, tokens return directly to the server.",
        "Check state and enforce the configured redirect URI."
      ],
      "commonMistakes": [
        "Using the fixed example verifier in production removes its secrecy.",
        "Sending the verifier with the authorization request exposes the matching receipt.",
        "Skipping state checks leaves redirect request binding unprotected."
      ],
      "links": [
        {
          "title": "Proof Key for Code Exchange specification",
          "url": "https://www.rfc-editor.org/rfc/rfc7636.html",
          "kind": "article",
          "language": "English",
          "why": "The flow diagram and worked S256 example connect the verifier to its challenge."
        }
      ]
    },
    {
      "topicId": "jwt-mfa-passkeys",
      "summary": "Multiple authentication factors make a stolen password less useful. TOTP codes and passkeys prove possession in different ways.",
      "syntax": [
        {
          "title": "Create the TOTP moving counter",
          "language": "javascript",
          "code": "const seconds = 59;\nconst counter = Buffer.alloc(8);\ncounter.writeBigUInt64BE(BigInt(Math.floor(seconds / 30)));",
          "parts": [
            {
              "part": "seconds",
              "meaning": "This fixed test time is measured in seconds since the Unix epoch."
            },
            {
              "part": "Math.floor(seconds / 30)",
              "meaning": "Divide time into steps and discard the fraction."
            },
            {
              "part": "writeBigUInt64BE",
              "meaning": "Write the counter as eight bytes, most significant byte first."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Use different kinds of proof",
          "points": [
            "Factors are proofs: something you know, have, or are. Multiple factors resemble a door needing both a key and a remembered combination.",
            "TOTP means time-based one-time password; it uses a shared secret and a time counter. Encrypt the stored secret, since verification needs it.",
            "RFC 6238 builds TOTP on HOTP, the counter-based code method in RFC 4226. HMAC-SHA1, a keyed hash, is the default.",
            "Common settings use 30-second steps and six digits; accepting one step before and after allows clock drift. Reject replay within accepted steps."
          ]
        },
        {
          "heading": "Recover access and resist phishing",
          "points": [
            "Recovery codes are single-use backup proofs; store their hashes. SMS codes are weaker because SIM swaps can transfer control of the phone number.",
            "Passkeys use WebAuthn, the browser authentication standard: a key pair per site, with a public verification key and private signing key.",
            "Registration stores the public key server-side; login verifies a signed challenge, a fresh request. The private key stays with the authenticator.",
            "Browser domain binding blocks phishing sites from reusing credentials; some passkeys securely sync across devices. Unlike the door comparison, this example only computes TOTP."
          ]
        }
      ],
      "terms": [
        {
          "term": "TOTP",
          "meaning": "A time-based one-time password is derived from a shared secret and a time counter."
        },
        {
          "term": "HMAC",
          "meaning": "A keyed hash produces a check value using both a message and a secret."
        },
        {
          "term": "recovery code",
          "meaning": "A single-use backup proof restores access when the usual authentication method is unavailable."
        },
        {
          "term": "passkey",
          "meaning": "A site-bound public-key credential lets an authenticator sign a challenge for login."
        }
      ],
      "examples": [
        {
          "title": "Reproduce the eight-digit TOTP test value",
          "language": "javascript",
          "environment": "node",
          "code": "import { createHmac } from \"node:crypto\";\n// Models the SHA-1 test vector; eight digits, no login, storage, or replay checks.\nfunction totp(secret, seconds) {\n  const counter = Buffer.alloc(8);\n  counter.writeBigUInt64BE(BigInt(Math.floor(seconds / 30)));\n  const digest = createHmac(\"sha1\", secret).update(counter).digest();\n  const offset = digest[digest.length - 1] & 15;\n  const binary = digest.readUInt32BE(offset) & 0x7fffffff;\n  return String(binary % 100000000).padStart(8, \"0\");\n}\nconst fakeSecret = \"12345678901234567890\";\nconst code = totp(fakeSecret, 59);\nconsole.log(code);\nconsole.log(code === \"94287082\");",
          "walkthrough": [
            "Step 1: Import the built-in keyed-hash function used by TOTP.",
            "Step 2: Explain that this isolated test uses eight digits and omits authentication safeguards.",
            "Step 3: Define a helper accepting the shared secret and a fixed time in seconds.",
            "Step 4: Allocate the eight-byte counter required by HOTP.",
            "Step 5: Compute the time-step counter and write it in big-endian byte order.",
            "Step 6: Compute the SHA-1 keyed hash of the counter with the supplied secret.",
            "Step 7: Read the last byte's low four bits to select the truncation offset.",
            "Step 8: Read four bytes at that offset and clear the sign bit.",
            "Step 9: Reduce the positive value to eight decimal digits and add leading zeros if needed.",
            "Step 10: Set the published ASCII test secret, which must never protect a real account.",
            "Step 11: Generate the code at the fixed test time of 59 seconds.",
            "Step 12: Print the generated eight-digit test code.",
            "Step 13: Print whether the generated code equals the supplied specification test value.",
            "Step 14: Expected output is \"94287082\\ntrue\"."
          ],
          "output": "94287082\ntrue"
        }
      ],
      "keyPoints": [
        "Combine different factors; two passwords remain one factor type.",
        "Encrypt TOTP secrets and hash single-use recovery codes.",
        "Set a bounded clock-drift allowance and prevent accepted-code replay.",
        "The example uses eight digits to match the published test vector.",
        "Passkeys bind signed challenges to the site's domain.",
        "Synced passkeys mean private keys are not always confined to one physical device."
      ],
      "commonMistakes": [
        "Hashing the TOTP secret prevents the server from generating comparison codes.",
        "Accepting the same TOTP repeatedly permits replay during its valid window.",
        "Claiming every passkey stays on one physical device ignores securely synced passkeys."
      ],
      "links": [
        {
          "title": "Time-Based One-Time Password Algorithm",
          "url": "https://www.rfc-editor.org/rfc/rfc6238.html",
          "kind": "article",
          "language": "English",
          "why": "The algorithm and test vectors provide a concrete reference for the small example."
        }
      ]
    }
  ];
