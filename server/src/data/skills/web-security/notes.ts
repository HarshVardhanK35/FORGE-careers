// The Web security topic notes (18 topics, in the order of data/roadmap.ts): 14 deep notes and 4 light notes; 19 syntax forms.
// Written with Codex, then checked: every example was run twice and printed exactly the text of its note, every syntax form was parsed and every link was opened.
// A correction is made here, in the data, with no change to the code.

import type { TopicNotes } from "../../content/types";

export const WEB_SECURITY_NOTES: TopicNotes[] = [
    {
      "topicId": "ws-threats",
      "summary": "Threat thinking means asking how someone could misuse a feature. It helps you choose checks before harm happens.",
      "explanation": [
        {
          "heading": "Start with what matters",
          "points": [
            "An attacker is someone trying to misuse your software. They might want private data, money, control, or a way to disrupt service.",
            "Think of a building with several doors. Protecting the front door helps little when a side entrance stays open every night.",
            "Keep data secret, keep it correct, and keep the service available. These goals cover reading, unwanted changes, and stopping normal work.",
            "Start each feature review by naming valuable data and permitted actions. Ask what happens when someone deliberately sends an unexpected value."
          ]
        },
        {
          "heading": "Find the entrances",
          "points": [
            "The attack surface is every place where input enters or access exists. Include forms, URLs, uploads, and API routes in your inventory.",
            "A header is a named piece of request or response information. Include headers and dependencies, which are packages your project relies on.",
            "A trust boundary separates parts you control from parts you do not. Browsers, outside services, and user files sit across such boundaries.",
            "Check everything crossing a boundary on the server. A browser or script can send any request, including fields your interface never offers."
          ]
        },
        {
          "heading": "Add several checks",
          "points": [
            "Authentication checks who someone is; authorization checks what they may do. A valid login never grants access to every stored record.",
            "Least privilege means giving each user, service, and database account only necessary rights. A report reader should not delete stored orders.",
            "Defence in depth means several protective layers. Check identity, ownership, accepted fields, and safe output so one missed check causes less harm.",
            "The ownership helper below acts like the building guard checking a room pass. Its decision uses trusted records rather than client claims."
          ]
        },
        {
          "heading": "Read the current risk list",
          "points": [
            "The current OWASP Top 10 edition is 2025. It is a public awareness list of major web risks, rather than every possible weakness.",
            "Its first categories are broken access control and security misconfiguration: incorrect permission checks and unsafe settings. Software supply chain failures cover dependencies and delivery.",
            "Cryptographic failures mean broken protection of secrets; injection means treating data as instructions. Insecure design means missing safeguards in the planned workflow.",
            "Authentication failures cover broken identity checks; software or data integrity failures cover untrusted changes. Logging and alerting failures hide trouble; exceptional-condition mishandling covers unsafe errors."
          ]
        },
        {
          "heading": "Use the list during changes",
          "points": [
            "The browser topic connects permission checks with safe sharing settings. HTTPS covers cryptographic failures, while XSS is an injection risk requiring safe output.",
            "CSP adds a browser protection layer and needs careful configuration. These topics overlap categories; no single setting removes an entire risk category.",
            "Review dependencies and remove unused routes as features change. Record rejected sensitive actions without saving passwords or other secrets in diagnostic messages.",
            "Make security a habit in each change. Ask what can go wrong, add a check, and verify both allowed and refused behavior."
          ]
        }
      ],
      "terms": [
        {
          "term": "attacker",
          "meaning": "Someone who tries to misuse a system or its data."
        },
        {
          "term": "attack surface",
          "meaning": "Every place where input enters a system or access exists."
        },
        {
          "term": "header",
          "meaning": "A named piece of information attached to a request or response."
        },
        {
          "term": "trust boundary",
          "meaning": "A dividing line between parts you control and parts you do not."
        },
        {
          "term": "authentication",
          "meaning": "Checking who a requester is."
        },
        {
          "term": "authorization",
          "meaning": "Checking whether a requester may perform a particular action."
        }
      ],
      "examples": [
        {
          "title": "List entry points",
          "language": "javascript",
          "environment": "node",
          "code": "const entries = [\"form\", \"upload\", \"API route\"];\n// Inventory labels only; this does not discover hidden routes.\nfunction describe(entry) { return `Check input at: ${entry}`; }\nconsole.log(entries.map(describe).join(\"\\n\"));",
          "walkthrough": [
            "Step 1: Store three places where outside input enters.",
            "Step 2: Limit this helper to an existing inventory, rather than automatic discovery.",
            "Step 3: Build a reminder to check each entrance at its boundary.",
            "Step 4: Print one reminder for each entry in the original order.",
            "Step 5: The output is exactly \"Check input at: form\\nCheck input at: upload\\nCheck input at: API route\"."
          ],
          "output": "Check input at: form\nCheck input at: upload\nCheck input at: API route"
        },
        {
          "title": "Refuse another owner",
          "language": "javascript",
          "environment": "node",
          "code": "const record = { id: \"order_fake_a\", ownerId: \"user_fake_a\" };\nconst requests = [{ userId: \"user_fake_a\" }, { userId: \"user_fake_b\" }];\n// Ownership rule only; authentication and database access are not modeled.\nfunction mayRead(user, item) { return user.userId === item.ownerId; }\nfor (const user of requests) {\n  console.log(`${user.userId}: ${mayRead(user, record) ? \"allow\" : \"deny\"}`);\n}",
          "walkthrough": [
            "Step 1: Store a trusted record and its owner.",
            "Step 2: Represent identities already established by server authentication.",
            "Step 3: State which security decision this helper actually covers.",
            "Step 4: Require the verified identity to match the stored owner.",
            "Step 5: Check both an owner and a different authenticated user.",
            "Step 6: Print the ownership decision without exposing record contents.",
            "Step 7: Finish checking the identities.",
            "Step 8: The output is exactly \"user_fake_a: allow\\nuser_fake_b: deny\"."
          ],
          "output": "user_fake_a: allow\nuser_fake_b: deny"
        }
      ],
      "keyPoints": [
        "Inventory every input and access point.",
        "Check data when it crosses a trust boundary.",
        "Authentication and ownership are separate checks.",
        "Use least privilege and several protective layers.",
        "Use the 2025 Top 10 as a review guide.",
        "Review security during every change."
      ],
      "commonMistakes": [
        "Trusting a hidden field because the interface created it.",
        "Giving a database account broad rights for convenience.",
        "Treating the Top 10 as a complete security checklist."
      ],
      "links": [
        {
          "title": "OWASP Top 10:2025 — Introduction",
          "url": "https://top10.owasp.org/2025/0x00_2025-Introduction/",
          "kind": "article",
          "language": "English",
          "why": "Names the current categories and explains their purpose."
        }
      ]
    },
    {
      "topicId": "ws-sop-cors",
      "summary": "Browsers limit which sites can read each other’s responses. CORS allows selected sharing, but server permission checks remain necessary.",
      "syntax": [
        {
          "title": "CORS response headers for an approved origin",
          "language": "javascript",
          "code": "const headers = {\n  \"Access-Control-Allow-Origin\": \"https://shop.example\",\n  \"Access-Control-Allow-Credentials\": \"true\",\n  \"Access-Control-Allow-Methods\": \"GET, PUT\",\n  \"Access-Control-Allow-Headers\": \"Content-Type\",\n  \"Access-Control-Max-Age\": \"600\",\n  \"Vary\": \"Origin\"\n};",
          "parts": [
            {
              "part": "Access-Control-Allow-Origin",
              "meaning": "Names the approved requesting origin."
            },
            {
              "part": "https://shop.example",
              "meaning": "An example origin selected only after an allowlist check."
            },
            {
              "part": "Access-Control-Allow-Credentials",
              "meaning": "Allows browser sharing when credentials mode includes credentials."
            },
            {
              "part": "Access-Control-Allow-Methods",
              "meaning": "Lists methods permitted by the preflight response."
            },
            {
              "part": "Access-Control-Allow-Headers",
              "meaning": "Lists request headers permitted by the preflight response."
            },
            {
              "part": "Access-Control-Max-Age",
              "meaning": "Sets preflight permission caching time in seconds, subject to browser limits."
            },
            {
              "part": "600",
              "meaning": "An illustrative cache duration, rather than a universal recommendation."
            },
            {
              "part": "Vary",
              "meaning": "Tells shared caches which request information changes the response."
            },
            {
              "part": "Origin",
              "meaning": "Separates cached responses by the requesting origin."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A browser keeps rooms separate",
          "points": [
            "An origin is the scheme, host, and port of an address. A scheme is the opening part, such as https or http.",
            "Think of each origin as a separate reading room. A visitor may deliver something without receiving permission to read the room’s papers.",
            "https://shop.example:443 and http://shop.example have different origins. Paths do not change an origin, and an omitted port uses the scheme’s default.",
            "The same-origin policy limits reading across origins. It does not block every outgoing request, so a sent request can still cause harm."
          ]
        },
        {
          "heading": "Sharing a response is separate",
          "points": [
            "Recall CORS, cross-origin resource sharing, from your earlier notes. The server names permitted readers; the browser enforces the response sharing decision.",
            "Access-Control-Allow-Origin names an allowed origin. Access-Control-Allow-Credentials permits sharing with credentials, meaning identity material such as cookies; ordinary cookie restrictions still apply.",
            "Access-Control-Allow-Methods and Access-Control-Allow-Headers describe permitted methods and request headers. Access-Control-Max-Age controls how long a browser may remember a preflight permission.",
            "A preflight is an OPTIONS permission request sent before certain cross-origin requests. PUT, DELETE, custom headers, or application/json content usually require it."
          ]
        },
        {
          "heading": "Understand what can still be sent",
          "points": [
            "Simple requests use GET, HEAD, or POST with restricted headers and content types: text/plain, application/x-www-form-urlencoded, or multipart/form-data. They can skip preflight, so an ordinary cross-origin form submission can still reach the server.",
            "A refused preflight prevents its following request. A refused sharing check can instead hide a response after a simple request already reached the server.",
            "Using * for Access-Control-Allow-Origin fails when the browser uses credentials mode include. Public data without cookies can use * with credentials omitted.",
            "Echoing every supplied Origin without checking it removes the intended sharing restriction. Compare complete origins against an allowlist, a list of approved values, before responding."
          ]
        },
        {
          "heading": "Keep server checks in place",
          "points": [
            "CORS cannot authenticate anyone or check record ownership. Command-line clients, servers, and scripts outside browsers do not have to enforce browser sharing rules.",
            "Keep authentication and ownership checks on every protected route. For cookie authentication, also prevent unwanted actions that cross-origin requests might trigger without reading responses.",
            "A proxy forwards browser requests to a backend. Serving pages and API paths under one origin avoids needing cross-origin sharing between those paths.",
            "The helper below checks a narrow response-sharing case, like the reading-room guard. It does not grant access to records or model request delivery."
          ]
        }
      ],
      "terms": [
        {
          "term": "origin",
          "meaning": "The scheme, host, and port that identify a web address’s security boundary."
        },
        {
          "term": "scheme",
          "meaning": "The opening part of an address, such as https or http."
        },
        {
          "term": "credentials",
          "meaning": "Identity material such as cookies that can accompany requests."
        },
        {
          "term": "preflight",
          "meaning": "An OPTIONS request a browser sends to ask permission before certain cross-origin requests."
        },
        {
          "term": "allowlist",
          "meaning": "An explicit list of values that are permitted."
        },
        {
          "term": "proxy",
          "meaning": "A server that forwards requests to another server."
        }
      ],
      "examples": [
        {
          "title": "Compare complete origins",
          "language": "javascript",
          "environment": "node",
          "code": "const addresses = [\"https://shop.example:443/a\", \"http://shop.example/a\"];\n// HTTP(S) URL comparison only; this does not model browser request rules.\nfunction sameOrigin(a, b) { return new URL(a).origin === new URL(b).origin; }\nconsole.log(sameOrigin(addresses[0], addresses[1]));\nconsole.log(sameOrigin(addresses[0], \"https://shop.example/b\"));",
          "walkthrough": [
            "Step 1: Store addresses whose schemes differ.",
            "Step 2: Limit the helper to ordinary web URL origins.",
            "Step 3: Compare normalized origins, including default port handling.",
            "Step 4: Print whether these two addresses share an origin.",
            "Step 5: Show that another path with the default HTTPS port keeps the same origin.",
            "Step 6: The output is exactly \"false\\ntrue\"."
          ],
          "output": "false\ntrue"
        },
        {
          "title": "Check response sharing",
          "language": "javascript",
          "environment": "node",
          "code": "const origin = \"https://shop.example\";\nconst headers = { \"Access-Control-Allow-Origin\": origin, \"Access-Control-Allow-Credentials\": \"true\" };\n// Final sharing check for valid single header values; no preflight or cookie model.\nfunction canRead(requestOrigin, credentialsMode, response) {\n  const allowed = response[\"Access-Control-Allow-Origin\"];\n  if (credentialsMode === \"include\") return allowed === requestOrigin && response[\"Access-Control-Allow-Credentials\"] === \"true\";\n  return allowed === \"*\" || allowed === requestOrigin;\n}\nconsole.log(canRead(origin, \"include\", headers));\nconsole.log(canRead(origin, \"include\", { ...headers, \"Access-Control-Allow-Origin\": \"*\" }));\nconsole.log(canRead(origin, \"omit\", { \"Access-Control-Allow-Origin\": \"*\" }));",
          "walkthrough": [
            "Step 1: Set the requesting origin used in each case.",
            "Step 2: Hold a response that explicitly approves that origin and credentials.",
            "Step 3: Limit the helper to one part of CORS, excluding delivery and cookie rules.",
            "Step 4: Accept the requesting origin, credentials mode, and response headers.",
            "Step 5: Read the single allowed-origin response value.",
            "Step 6: Require an exact origin and explicit credentials permission for include mode.",
            "Step 7: Allow a wildcard or exact origin when credentials mode is not include.",
            "Step 8: Finish the response-sharing helper.",
            "Step 9: Check an explicitly approved response with credentials included.",
            "Step 10: Check that a wildcard fails with credentials included.",
            "Step 11: Check public response sharing with credentials omitted.",
            "Step 12: The output is exactly \"true\\nfalse\\ntrue\"."
          ],
          "output": "true\nfalse\ntrue"
        }
      ],
      "keyPoints": [
        "An origin includes scheme, host, and port.",
        "Reading a response and sending a request are different checks.",
        "Some requests require a preflight.",
        "Never reflect an unchecked Origin.",
        "A wildcard cannot share responses with credentials mode include.",
        "Server authentication and ownership checks remain necessary."
      ],
      "commonMistakes": [
        "Treating CORS as protection against non-browser clients.",
        "Assuming a hidden response means the server did nothing.",
        "Comparing origins with substring matching."
      ],
      "links": [
        {
          "title": "What is CORS? — Web Security Academy",
          "url": "https://portswigger.net/web-security/cors",
          "kind": "article",
          "language": "English",
          "why": "Explains response sharing and common unsafe configurations."
        }
      ]
    },
    {
      "topicId": "ws-https",
      "summary": "HTTPS protects traffic while it travels between the browser and the server. Certificates and browser rules help prevent silent interception or downgrade.",
      "syntax": [
        {
          "title": "HSTS response header sent over HTTPS",
          "language": "javascript",
          "code": "const headerName = \"Strict-Transport-Security\";\nconst headerValue = \"max-age=31536000; includeSubDomains; preload\";",
          "parts": [
            {
              "part": "Strict-Transport-Security",
              "meaning": "Names the response header that tells browsers to require HTTPS."
            },
            {
              "part": "max-age=31536000",
              "meaning": "Keeps this example rule for 31536000 seconds after receipt."
            },
            {
              "part": "includeSubDomains",
              "meaning": "Applies the rule to all subdomains, which must support HTTPS."
            },
            {
              "part": "preload",
              "meaning": "Signals preload intent; separate submission and eligibility checks are still required."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Protect the journey",
          "points": [
            "Plain HTTP exposes readable messages on the network path. Someone controlling a cafe network or router can read or change those messages.",
            "TLS means Transport Layer Security, the protocol that protects a network connection. HTTPS carries HTTP inside TLS instead of sending it openly.",
            "Imagine a sealed delivery box with a checked destination label. TLS protects the contents and helps confirm which server receives the box.",
            "Encryption makes messages unreadable to outsiders; integrity detects unwanted changes. Server identity checks confirm the site name rather than whether its business is honest."
          ]
        },
        {
          "heading": "Check the destination",
          "points": [
            "A certificate is a signed statement connecting a site name with its public key. A certificate authority issues that statement after required checks.",
            "The browser follows a chain of signed certificates to a trusted root authority. It also checks the requested name and certificate validity period.",
            "A certificate names covered domains and has start and end dates. An expired certificate or wrong name causes a warning or connection failure.",
            "Use free automatic certificate issuance and renewal, such as Let’s Encrypt. Prefer TLS 1.3, the current version, while retaining TLS 1.2 only where needed."
          ]
        },
        {
          "heading": "Keep later visits encrypted",
          "points": [
            "Redirect HTTP visits to HTTPS, but remember that the first plain request can be intercepted. A redirect alone cannot protect that first contact.",
            "HSTS means HTTP Strict Transport Security. Its Strict-Transport-Security header tells the browser to require HTTPS for later requests to the covered host.",
            "max-age sets the remembered duration in seconds; includeSubDomains covers all subdomains. Browsers ignore HSTS received over plain HTTP because attackers could alter it.",
            "preload signals intent to join a browser’s built-in HTTPS list. The word alone does not enroll a domain; eligibility and submission are separate."
          ]
        },
        {
          "heading": "Protect the whole route",
          "points": [
            "Mixed content means HTTP resources inside an HTTPS page. Browsers block unsafe resources such as scripts, and upgrade some images when possible.",
            "Use HTTPS resource addresses and the Secure cookie flag from earlier notes. HTTPS protects transport; it cannot fix unsafe page rendering or missing ownership checks.",
            "A hosting proxy may end TLS before forwarding requests internally. Configure Express trust proxy for the actual trusted path, never arbitrary forwarded claims.",
            "Protect the proxy-to-server connection according to its network exposure. The helper below checks resource addresses, like checking every delivery rather than only one box."
          ]
        }
      ],
      "terms": [
        {
          "term": "TLS",
          "meaning": "The protocol that protects a network connection against reading and undetected changes."
        },
        {
          "term": "encryption",
          "meaning": "Turning readable data into a protected form that outsiders cannot read."
        },
        {
          "term": "integrity",
          "meaning": "Protection that detects unauthorized changes to data."
        },
        {
          "term": "certificate",
          "meaning": "A signed statement connecting a site name with its public key."
        },
        {
          "term": "certificate authority",
          "meaning": "An issuer whose certificate signatures can lead back to a root trusted by the browser."
        },
        {
          "term": "HSTS",
          "meaning": "A browser rule learned through HTTPS that requires HTTPS on later visits."
        }
      ],
      "examples": [
        {
          "title": "Read an HSTS duration",
          "language": "javascript",
          "environment": "node",
          "code": "const value = \"max-age=31536000; includeSubDomains\";\n// Extracts max-age from this valid form; no browser HSTS cache or preload model.\nfunction duration(header) { return Number(header.match(/(?:^|;)\\s*max-age=(\\d+)(?:;|$)/i)[1]); }\nconsole.log(`seconds: ${duration(value)}`);",
          "walkthrough": [
            "Step 1: Store a fixed, valid HSTS field value.",
            "Step 2: Limit the helper to reading a known header format.",
            "Step 3: Extract the decimal duration rather than treating it as milliseconds.",
            "Step 4: Print the duration expressed by the header.",
            "Step 5: The output is exactly \"seconds: 31536000\"."
          ],
          "output": "seconds: 31536000"
        },
        {
          "title": "Check resource schemes",
          "language": "javascript",
          "environment": "node",
          "code": "const page = \"https://shop.example/catalog\";\nconst resources = [\"/photo.png\", \"http://static.example/code.js\"];\n// HTTPS-only project rule; does not reproduce browser upgrade or blocking behavior.\nfunction inspectResource(value, base) {\n  const url = new URL(value, base);\n  return `${url.href}: ${url.protocol === \"https:\" ? \"allow\" : \"replace with HTTPS\"}`;\n}\nfor (const resource of resources) console.log(inspectResource(resource, page));",
          "walkthrough": [
            "Step 1: Set a secure page address for resolving relative references.",
            "Step 2: Store a relative image reference and an explicitly insecure script reference.",
            "Step 3: Describe a stricter project check rather than a browser simulator.",
            "Step 4: Accept a resource reference and its page address.",
            "Step 5: Resolve the resource with the standard URL parser.",
            "Step 6: Require HTTPS for these ordinary network resources.",
            "Step 7: Finish the scheme check.",
            "Step 8: Print each resolved address and its project-rule decision.",
            "Step 9: The output is exactly \"https://shop.example/photo.png: allow\\nhttp://static.example/code.js: replace with HTTPS\"."
          ],
          "output": "https://shop.example/photo.png: allow\nhttp://static.example/code.js: replace with HTTPS"
        }
      ],
      "keyPoints": [
        "HTTPS provides privacy, change detection, and server identity.",
        "Certificate checks include the name, dates, and trust chain.",
        "Prefer TLS 1.3 and automated certificate renewal.",
        "HSTS is learned over HTTPS and remembered for max-age seconds.",
        "Preload needs more than a header word.",
        "Match trust proxy to the actual deployment."
      ],
      "commonMistakes": [
        "Ignoring certificate warnings during normal use.",
        "Enabling includeSubDomains before every subdomain supports HTTPS.",
        "Trusting all forwarded headers from any requester.",
        "Assuming HTTPS fixes XSS or broken authorization."
      ],
      "links": [
        {
          "title": "Transport Layer Security — OWASP Cheat Sheet Series",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Explains secure transport settings and certificate checks."
        }
      ]
    },
    {
      "topicId": "ws-xss",
      "summary": "Cross-site scripting happens when untrusted page data becomes executable code. It lets an attacker act inside a page the user trusts.",
      "syntax": [
        {
          "title": "Render untrusted values as text with React",
          "language": "javascript",
          "code": "import { createElement } from \"react\";\nconst comment = \"<script>alert(1)</script>\";\nconst view = createElement(\"p\", null, comment);",
          "parts": [
            {
              "part": "createElement",
              "meaning": "Creates a React element without needing JSX compilation in this JavaScript form."
            },
            {
              "part": "\"p\"",
              "meaning": "Selects a fixed ordinary text container."
            },
            {
              "part": "comment",
              "meaning": "Passes untrusted content as a text child, equivalent to using a JSX text expression."
            },
            {
              "part": "null",
              "meaning": "Supplies no element properties."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "When text becomes instructions",
          "points": [
            "Cross-site scripting, or XSS, means attacker-controlled script runs inside your page. It receives the page’s access to the logged-in user’s work.",
            "Think of a noticeboard that should display messages. XSS happens when a message becomes an instruction that the noticeboard follows instead.",
            "A payload is the input chosen to demonstrate or trigger unwanted behavior. The textbook string <script>alert(1)</script> illustrates the difference between text and instructions.",
            "The goal is to keep that string as visible text wherever text is expected. Merely accepting or storing it is not automatically execution; the later rendering choice determines whether a browser interprets its characters."
          ]
        },
        {
          "heading": "Follow the three common paths",
          "points": [
            "Stored XSS starts with harmful content saved in a database, such as a comment. Other users encounter it when a page renders that content.",
            "Reflected XSS starts with request data returned in a response, such as a search term. The danger appears when rendering treats it as instructions.",
            "DOM means the browser’s tree representation of a page. DOM-based XSS happens when client JavaScript places untrusted data into a code-interpreting page operation.",
            "These labels can overlap: stored data can reach an unsafe DOM operation later. Follow data from its entry point through database reads, response building, and client rendering to find the final output location."
          ]
        },
        {
          "heading": "Understand the harm",
          "points": [
            "An injected script can read page data, change displayed content, and send requests as the user. It can abuse legitimate permissions without knowing passwords.",
            "A token is a value representing permission or identity. Tokens kept in localStorage, the browser’s persistent script-readable storage, can be read by injected scripts.",
            "An HttpOnly cookie cannot be read through page JavaScript. However, injected code can still issue requests whose applicable cookies the browser attaches automatically.",
            "HTTPS protects messages during travel, while XSS abuses content after arrival. Browser origin separation also cannot stop code already executing inside the trusted page with access to its ordinary page operations."
          ]
        },
        {
          "heading": "Choose protection for the destination",
          "points": [
            "Output encoding, also called escaping, replaces characters so a destination treats them as data. For HTML text, replace < with &lt; and encode ampersands.",
            "A context is the location where data is interpreted, such as HTML text or an attribute. Attribute values need surrounding quotes and appropriate quote encoding.",
            "A URL placed in href needs a separate scheme check. Permit only needed schemes, such as http, https, and mailto; reject javascript and malformed addresses.",
            "Do not build JavaScript code from user strings or pass them to eval. HTML encoding alone cannot protect JavaScript, event handlers, or arbitrary style content."
          ]
        },
        {
          "heading": "Use safe rendering paths",
          "points": [
            "React escapes text inserted through JSX expressions by default. A comment rendered as a text child stays a noticeboard message rather than an instruction.",
            "dangerouslySetInnerHTML deliberately bypasses that text path. Raw HTML libraries, innerHTML, and document.write also need scrutiny because they ask the browser to interpret page structure.",
            "Validate user-built href and src destinations for their intended use. Current React blocks javascript URLs, but that safeguard does not establish your allowed destinations.",
            "For plain text in ordinary DOM elements, prefer textContent over innerHTML. Keep element names and attribute names fixed; an untrusted event-handler attribute is executable code."
          ]
        },
        {
          "heading": "Allow real formatting carefully",
          "points": [
            "Sanitization means removing unsafe parts while preserving approved HTML formatting. When users need real HTML, use a maintained sanitizer such as DOMPurify rather than handwritten replacements.",
            "Keep the sanitizer and its supporting environment updated. Changing cleaned HTML afterward, or passing it through a library that changes it, can break its protection.",
            "Input validation checks expected shapes and limits, but it cannot replace protection at each output context. A blocklist of bad words misses alternate spellings and structures, including content assembled later from several otherwise ordinary input values.",
            "Content Security Policy, covered next, adds another browser layer. The examples encode text and validate destinations; they neither execute payloads nor claim to sanitize arbitrary HTML."
          ]
        }
      ],
      "terms": [
        {
          "term": "payload",
          "meaning": "Input chosen to demonstrate or trigger unwanted behavior."
        },
        {
          "term": "DOM",
          "meaning": "The browser’s tree representation of a page."
        },
        {
          "term": "token",
          "meaning": "A value representing permission or identity."
        },
        {
          "term": "output encoding",
          "meaning": "Replacing characters so the destination interprets a value as data rather than instructions."
        },
        {
          "term": "context",
          "meaning": "The location and interpretation rules where a value is inserted."
        },
        {
          "term": "sanitization",
          "meaning": "Removing unsafe HTML features while preserving approved formatting."
        }
      ],
      "examples": [
        {
          "title": "Keep a textbook payload as text",
          "language": "javascript",
          "environment": "node",
          "code": "const input = \"<script>alert(1)</script>\";\n// HTML text only; not a sanitizer or a JavaScript encoder.\nfunction encodeText(value) {\n  return value.replace(/[&<>]/g, ch => ({ \"&\": \"&amp;\", \"<\": \"&lt;\", \">\": \"&gt;\" })[ch]);\n}\nconsole.log(`<p>${encodeText(input)}</p>`);",
          "walkthrough": [
            "Step 1: Hold the textbook test string without evaluating it.",
            "Step 2: Limit the helper to ordinary HTML text placement.",
            "Step 3: Accept a string that should be displayed as text.",
            "Step 4: Replace HTML text delimiters and ampersands using a single pass.",
            "Step 5: Finish the text encoder.",
            "Step 6: Print markup whose paragraph contains encoded text.",
            "Step 7: The output is exactly \"<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>\"."
          ],
          "output": "<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>"
        },
        {
          "title": "Build a quoted, checked link",
          "language": "javascript",
          "environment": "node",
          "code": "const profile = { label: \"Help & returns\", href: \"https://help.example/returns\" };\n// Ordinary quoted HTML attributes and absolute links only; no general HTML sanitization.\nfunction encode(value) {\n  return value.replace(/[&<>\"']/g, ch => ({ \"&\": \"&amp;\", \"<\": \"&lt;\", \">\": \"&gt;\", '\"': \"&quot;\", \"'\": \"&#x27;\" })[ch]);\n}\nfunction safeLink(value) {\n  try {\n    const url = new URL(value);\n    return [\"https:\", \"http:\", \"mailto:\"].includes(url.protocol) ? url.href : null;\n  } catch { return null; }\n}\nconst href = safeLink(profile.href);\nconsole.log(href === null ? \"link refused\" : `<a href=\"${encode(href)}\">${encode(profile.label)}</a>`);",
          "walkthrough": [
            "Step 1: Hold a label and destination supplied as data.",
            "Step 2: State the exact attribute and URL contexts supported.",
            "Step 3: Accept text for this fixed text or quoted attribute placement.",
            "Step 4: Encode delimiters and both quotation marks.",
            "Step 5: Finish the limited encoder.",
            "Step 6: Accept an absolute destination string.",
            "Step 7: Handle invalid URLs through the refusal path.",
            "Step 8: Parse the complete destination before checking its scheme.",
            "Step 9: Allow only these link schemes and return a normalized address.",
            "Step 10: Refuse malformed destinations instead of using their original text.",
            "Step 11: Finish the destination helper.",
            "Step 12: Check the destination before it reaches the HTML attribute.",
            "Step 13: Print a fixed anchor with quoted, encoded data or a refusal.",
            "Step 14: The output is exactly \"<a href=\\\"https://help.example/returns\\\">Help &amp; returns</a>\"."
          ],
          "output": "<a href=\"https://help.example/returns\">Help &amp; returns</a>"
        },
        {
          "title": "Fix the wrong output context",
          "language": "javascript",
          "environment": "node",
          "code": "const search = \"<script>alert(1)</script>\";\n// Builds strings for inspection; supports ordinary HTML text, not arbitrary HTML.\nfunction renderSearch(value, encode) {\n  return `<p>${encode(value)}</p>`;\n}\nfunction encodeText(value) {\n  return value.replace(/[&<>]/g, ch => ({ \"&\": \"&amp;\", \"<\": \"&lt;\", \">\": \"&gt;\" })[ch]);\n}\nconsole.log(`bug: ${renderSearch(search, value => value)}`);\nconsole.log(`fix: ${renderSearch(search, encodeText)}`);",
          "walkthrough": [
            "Step 1: Hold a textbook search value without executing it.",
            "Step 2: Keep the demonstration inert and restrict the fix to text rendering.",
            "Step 3: Accept a value and the selected text transformation.",
            "Step 4: Insert the transformed value into a fixed paragraph text position.",
            "Step 5: Finish the rendering helper.",
            "Step 6: Define the protection required for this HTML text position.",
            "Step 7: Replace text delimiters so they cannot become markup here.",
            "Step 8: Finish the text encoder.",
            "Step 9: Print the unsafe HTML string for inspection without giving it to a browser.",
            "Step 10: Print the corrected string that preserves the search value as text.",
            "Step 11: The output is exactly \"bug: <p><script>alert(1)</script></p>\\nfix: <p>&lt;script&gt;alert(1)&lt;/script&gt;</p>\"."
          ],
          "output": "bug: <p><script>alert(1)</script></p>\nfix: <p>&lt;script&gt;alert(1)&lt;/script&gt;</p>"
        }
      ],
      "keyPoints": [
        "Trace untrusted data to its final rendering context.",
        "Stored, reflected, and DOM paths can overlap.",
        "Use text rendering and context-appropriate output encoding.",
        "Check URL schemes separately from HTML encoding.",
        "Sanitize required HTML with a maintained library.",
        "HttpOnly and CSP limit harm but do not replace safe rendering."
      ],
      "commonMistakes": [
        "Treating input validation as a complete XSS defense.",
        "Using HTML encoding inside JavaScript code.",
        "Building a sanitizer from regular-expression replacements.",
        "Assuming HttpOnly prevents injected scripts from acting as the user."
      ],
      "links": [
        {
          "title": "Cross Site Scripting Prevention — OWASP Cheat Sheet Series",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Shows how protection changes with each output context."
        }
      ]
    },
    {
      "topicId": "ws-csp",
      "summary": "Content Security Policy tells browsers which resources and scripts a page permits. It adds protection when unsafe content slips through another check.",
      "syntax": [
        {
          "title": "CSP response header with explicit restrictions",
          "language": "javascript",
          "code": "const name = \"Content-Security-Policy\";\nconst value = \"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'\";",
          "parts": [
            {
              "part": "Content-Security-Policy",
              "meaning": "Names the enforced response header."
            },
            {
              "part": "default-src 'self'",
              "meaning": "Sets the fallback for resource-fetching directives to the page origin."
            },
            {
              "part": "script-src 'self'",
              "meaning": "Allows external scripts from the page origin without permitting ordinary inline scripts."
            },
            {
              "part": "style-src 'self'",
              "meaning": "Allows stylesheets from the page origin."
            },
            {
              "part": "img-src 'self'",
              "meaning": "Allows images from the page origin."
            },
            {
              "part": "connect-src 'self'",
              "meaning": "Restricts script connections to the page origin."
            },
            {
              "part": "frame-ancestors 'none'",
              "meaning": "Prevents other pages from embedding this page."
            },
            {
              "part": "object-src 'none'",
              "meaning": "Blocks object and embed resources."
            },
            {
              "part": "base-uri 'none'",
              "meaning": "Blocks base elements from changing relative URL resolution."
            }
          ]
        },
        {
          "title": "Matching nonce in a header and script tag: fixed teaching value",
          "language": "javascript",
          "code": "const nonce = \"ZmFrZV9ub25jZV9hYWFhYQ==\";\nconst policy = `script-src 'nonce-${nonce}'; object-src 'none'; base-uri 'none'`;\nconst script = `<script nonce=\"${nonce}\">console.log(\"ready\")</script>`;",
          "parts": [
            {
              "part": "nonce",
              "meaning": "A fixed fake value here; production requires a fresh unpredictable value for each response."
            },
            {
              "part": "'nonce-${nonce}'",
              "meaning": "Authorizes script elements carrying the matching nonce."
            },
            {
              "part": "nonce=\"${nonce}\"",
              "meaning": "Attaches the matching value only to an intended trusted script."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Give the browser a guest list",
          "points": [
            "Content Security Policy, or CSP, is a response header describing allowed page resources and script behavior. The browser checks these rules while loading and running content.",
            "Think of a bouncer checking a guest list. An injected script lacks permission when the policy does not allow its source or inline execution.",
            "A directive is a named policy rule; a source is a permitted location or category. Sources include the page origin, named hosts, and schemes.",
            "The source 'self' means the page’s origin, https: allows HTTPS sources, and 'none' permits nothing. A broad scheme grants much more access than one host."
          ]
        },
        {
          "heading": "Choose rules for each job",
          "points": [
            "script-src controls scripts, style-src controls styles, and img-src controls images. connect-src limits script connections, including data requests and browser socket connections.",
            "default-src supplies a fallback for missing resource-fetching directives. It does not cover every directive: frame-ancestors and base-uri need their own explicit rules.",
            "The frame-ancestors rule controls which pages may embed this page. The object-src rule controls object resources; base-uri limits base elements.",
            "The first example extracts one source list, like reading one guest list. It supports the demonstrated policy subset rather than reproducing browser enforcement."
          ]
        },
        {
          "heading": "Permit intended inline scripts",
          "points": [
            "Inline scripts are script contents written directly in HTML. A restrictive script policy blocks them unless a matching nonce or approved hash permits them.",
            "A nonce is an unpredictable value created for each response. Put it in the policy and only in trusted script tags for that response.",
            "A hash is a content-derived fingerprint that can authorize an exact script. Changed script text needs a matching new hash; never reuse nonce values across responses.",
            "The 'unsafe-inline' source broadly permits inline behavior without nonce or hash protection. The 'unsafe-eval' source permits string evaluation; both weaken protection and need justification."
          ]
        },
        {
          "heading": "Introduce the policy safely",
          "points": [
            "Content-Security-Policy-Report-Only checks a policy without enforcing it. Inspect browser messages and configure reporting to find legitimate resources that an enforced policy would block.",
            "Recall helmet from earlier notes: its Express middleware sets a default CSP. Review that policy against the resources and rendering behavior your project actually needs.",
            "A Vite and React project may need different development and production policies. Development connections and inserted styles require deliberate decisions; avoid copying broad development permissions.",
            "Keep escaping and sanitization as primary defenses. The fixed fake nonce below only illustrates matching; production must use fresh cryptographic randomness for each response."
          ]
        }
      ],
      "terms": [
        {
          "term": "directive",
          "meaning": "A named rule within a Content Security Policy."
        },
        {
          "term": "source",
          "meaning": "A permitted location or category named in a policy rule."
        },
        {
          "term": "inline script",
          "meaning": "Script text written directly inside an HTML script element."
        },
        {
          "term": "nonce",
          "meaning": "An unpredictable per-response value marking specifically permitted scripts."
        },
        {
          "term": "hash",
          "meaning": "A fingerprint derived from content that changes when that content changes."
        }
      ],
      "examples": [
        {
          "title": "Inspect a source list",
          "language": "javascript",
          "environment": "node",
          "code": "const policy = \"default-src 'self'; img-src 'self' https://images.example\";\n// Unique simple directives only; fetch fallback, not full CSP enforcement.\nfunction sources(text, directive) {\n  const rules = Object.fromEntries(text.split(\";\").filter(x => x.trim()).map(x => x.trim().split(/\\s+/)).map(([name, ...values]) => [name, values]));\n  return rules[directive] ?? rules[\"default-src\"] ?? [];\n}\nconsole.log(sources(policy, \"img-src\").join(\" \"));\nconsole.log(sources(policy, \"connect-src\").join(\" \"));",
          "walkthrough": [
            "Step 1: Store a policy with an explicit image rule.",
            "Step 2: Exclude duplicate directives and broader browser policy behavior.",
            "Step 3: Accept a policy and one direct fetch directive name.",
            "Step 4: Split this controlled policy into directive names and source lists.",
            "Step 5: Read an explicit list or its default fallback for this limited case.",
            "Step 6: Finish the source-list inspection helper.",
            "Step 7: Print the explicit image sources.",
            "Step 8: Print the default source used for this missing fetch directive.",
            "Step 9: The output is exactly \"'self' https://images.example\\n'self'\"."
          ],
          "output": "'self' https://images.example\n'self'"
        },
        {
          "title": "Match an intended inline script nonce",
          "language": "javascript",
          "environment": "node",
          "code": "const nonce = \"ZmFrZV9ub25jZV9hYWFhYQ==\";\nconst policy = `default-src 'none'; script-src 'nonce-${nonce}'`;\nconst script = `<script nonce=\"${nonce}\">console.log(\"ready\")</script>`;\n// Nonce matching for this one inline script-src form; no other CSP rules modeled.\nfunction allowsNonce(text, candidate) {\n  const rule = text.split(\";\").map(x => x.trim()).find(x => x.startsWith(\"script-src \"));\n  return Boolean(candidate) && Boolean(rule?.split(/\\s+/).slice(1).includes(`'nonce-${candidate}'`));\n}\nconsole.log(script);\nconsole.log(`matching nonce: ${allowsNonce(policy, nonce)}`);\nconsole.log(`missing nonce: ${allowsNonce(policy, \"\")}`);",
          "walkthrough": [
            "Step 1: Set a fake fixed teaching nonce, unsuitable for production reuse.",
            "Step 2: Build a policy allowing only the demonstrated script nonce.",
            "Step 3: Hold an intended script as inert text with the same nonce.",
            "Step 4: Limit the helper to exact matching in a controlled policy.",
            "Step 5: Accept the fixed policy and the script nonce to inspect.",
            "Step 6: Locate the demonstrated script source directive.",
            "Step 7: Require a nonempty candidate and an exact nonce source match.",
            "Step 8: Finish the narrow nonce matcher.",
            "Step 9: Print the intended script markup without executing it.",
            "Step 10: Print whether the intended nonce appears in the script rule.",
            "Step 11: Print whether an inline script without a nonce passes this check.",
            "Step 12: The output is exactly \"<script nonce=\\\"ZmFrZV9ub25jZV9hYWFhYQ==\\\">console.log(\\\"ready\\\")</script>\\nmatching nonce: true\\nmissing nonce: false\"."
          ],
          "output": "<script nonce=\"ZmFrZV9ub25jZV9hYWFhYQ==\">console.log(\"ready\")</script>\nmatching nonce: true\nmissing nonce: false"
        }
      ],
      "keyPoints": [
        "CSP adds a layer after safe output handling.",
        "Resource directives can fall back to default-src.",
        "frame-ancestors and base-uri do not inherit default-src.",
        "Production nonces must be fresh and unpredictable for each response.",
        "Report-only mode observes without enforcing.",
        "Review helmet defaults and separate development needs from production."
      ],
      "commonMistakes": [
        "Reusing a fixed nonce across production responses.",
        "Automatically adding a nonce to every script including injected content.",
        "Assuming default-src restricts who can frame the page.",
        "Keeping broad development permissions in production."
      ],
      "links": [
        {
          "title": "Content Security Policy — OWASP Cheat Sheet Series",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Explains source rules, nonce policies, and report-only rollout."
        }
      ]
    },
    {
      "topicId": "ws-csrf",
      "summary": "Cross-site request forgery tricks a signed-in browser into sending an unwanted request. Cookie-based actions need checks beyond being logged in.",
      "syntax": [
        {
          "title": "Explicit cookie settings and a returned CSRF token",
          "language": "javascript",
          "code": "const cookie = \"Set-Cookie: session=FAKE_SESSION_AAAA; Path=/; Secure; HttpOnly; SameSite=Lax\";\nconst returnedToken = { \"X-CSRF-Token\": \"FAKE_CSRF_AAAA\" };",
          "parts": [
            {
              "part": "SameSite=Lax",
              "meaning": "Withholds this cookie from cross-site subrequests and unsafe cross-site navigation requests."
            },
            {
              "part": "Secure",
              "meaning": "Limits cookie transmission to secure connections, with browser exceptions for localhost."
            },
            {
              "part": "HttpOnly",
              "meaning": "Prevents page JavaScript from reading this cookie."
            },
            {
              "part": "X-CSRF-Token",
              "meaning": "Carries the page token for a server-side comparison."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "An unwanted instruction",
          "points": [
            "Imagine a teller accepting instructions because someone carries your wallet. CSRF similarly abuses cookies that your browser attaches without asking you.",
            "Cross-site request forgery, or CSRF, starts on another site and causes a request to your signed-in site. Cookie-based login supplies authority.",
            "The target action changes stored data, usually through POST, PUT, or DELETE. A GET that changes data is vulnerable too.",
            "The attacker normally cannot read the answer because browser read restrictions still apply. Causing the action can already cause harm."
          ]
        },
        {
          "heading": "Site boundaries and cookies",
          "points": [
            "An origin is an address scheme, host, and port. A site uses the scheme and registrable domain, ignoring ports and subdomains.",
            "A public suffix is a shared domain boundary, such as .com. The registrable domain sits immediately below it; use maintained suffix data when comparing sites.",
            "Explicit SameSite=Lax permits cross-site top-level navigation using safe methods, such as GET. It blocks cross-site POSTs and cross-site subrequests carrying cookies.",
            "Strict allows only same-site requests; None permits cross-site cookies and requires Secure. Many browsers default to Lax; defaults and exceptions vary."
          ]
        },
        {
          "heading": "Ask for proof",
          "points": [
            "A CSRF token is an unpredictable value proving the page received a server-issued secret. The server checks it before accepting changes.",
            "A synchronizer token is stored with the login session and returned by the page. Missing or wrong values must fail.",
            "A double-submit cookie sends matching values through a cookie and a separate request field. Prefer signed values bound to the session.",
            "A header is named information sent with a request or response. Origin identifies the sending origin; Referer can identify the sending page."
          ]
        },
        {
          "heading": "Check the whole request",
          "points": [
            "Compare Origin against an exact trusted origin. If absent, carefully parse Referer; refuse changes when neither supplies acceptable evidence.",
            "Require a custom header or JSON content type, meaning the body format. Keep CORS restrictive and reject simpler form formats.",
            "Never change state on GET. The origin helper below acts like the teller asking where instructions came from before checking proof.",
            "Bearer tokens added through Authorization are not attached automatically, so classic CSRF does not apply. XSS, malicious page scripting, remains dangerous."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "For ordinary cookie-based services, combine explicit Lax or Strict with exact Origin checks. Choose Strict when arriving from external links may lose login.",
            "Add a token for sensitive actions, older browsers, or necessary cross-site cookies. Prefer established protection over inventing a secret format.",
            "Use header-added bearer credentials when your architecture already calls for them. Moving credentials into cookies changes the CSRF analysis.",
            "Interview rule: protect every change with independent checks. Same-site sibling hosts can still be hostile, so SameSite alone is insufficient."
          ]
        }
      ],
      "terms": [
        {
          "term": "CSRF",
          "meaning": "An attack makes a signed-in browser send an unwanted request using automatically attached credentials."
        },
        {
          "term": "origin",
          "meaning": "An origin contains an address scheme, host, and port."
        },
        {
          "term": "site",
          "meaning": "A schemeful site combines the scheme with the registrable domain, or host when appropriate."
        },
        {
          "term": "public suffix",
          "meaning": "A public suffix marks a shared domain boundary beneath which independent sites can register names."
        },
        {
          "term": "CSRF token",
          "meaning": "An unpredictable server-issued value must return through a separate request field before changes are accepted."
        },
        {
          "term": "header",
          "meaning": "A header is named information sent alongside a request or response."
        }
      ],
      "examples": [
        {
          "title": "Compare an Origin exactly",
          "language": "javascript",
          "environment": "node",
          "code": "const trusted = \"https://account.example\";\n// Checks exact serialized Origin values; does not model cookies or proxies.\nfunction allowed(origin) {\n  return typeof origin === \"string\" && origin === trusted;\n}\nconsole.log(allowed(\"https://account.example\"));\nconsole.log(allowed(\"https://other.example\"));",
          "walkthrough": [
            "Step 1: Store the only trusted origin so similar names cannot pass.",
            "Step 2: Limit this helper to exact origin comparison.",
            "Step 3: Start a helper that checks one supplied Origin value.",
            "Step 4: Require a string and exact equality to refuse missing or foreign origins.",
            "Step 5: Check the trusted origin and print its decision.",
            "Step 6: Check a different origin and print its rejection.",
            "Step 7: The output is \"true\\nfalse\"."
          ],
          "output": "true\nfalse"
        },
        {
          "title": "Require origin and session proof",
          "language": "javascript",
          "environment": "node",
          "code": "const session = { csrf: \"FAKE_CSRF_AAAA\" };\nconst trusted = \"https://account.example\";\n// Models POST origin/token decisions only; omits token creation and Referer fallback.\nfunction accepts(request) {\n  return request.method === \"POST\"\n    && request.origin === trusted\n    && typeof request.token === \"string\"\n    && request.token === session.csrf;\n}\nconst valid = { method: \"POST\", origin: trusted, token: session.csrf };\nconsole.log(accepts(valid));\nconsole.log(accepts({ ...valid, token: undefined }));\nconsole.log(accepts({ ...valid, origin: \"https://other.example\" }));",
          "walkthrough": [
            "Step 1: Store fake session proof; real proof must be unpredictable and session-bound.",
            "Step 2: Store the trusted browser origin separately from request data.",
            "Step 3: State the limited scope before implementing the decision.",
            "Step 4: Accept a request record for a local decision.",
            "Step 5: Require the expected change method.",
            "Step 6: Require the trusted origin as an independent check.",
            "Step 7: Reject a missing token or an unexpected value type.",
            "Step 8: Require the returned token to match this session.",
            "Step 9: Create a request with both required proofs.",
            "Step 10: Print acceptance for the valid request.",
            "Step 11: Remove the token and print rejection.",
            "Step 12: Keep the token but change the origin to show both checks matter.",
            "Step 13: The output is \"true\\nfalse\\nfalse\"."
          ],
          "output": "true\nfalse\nfalse"
        }
      ],
      "keyPoints": [
        "CSRF uses credentials the browser sends automatically.",
        "Never change state through GET.",
        "Set SameSite explicitly; same-site differs from same-origin.",
        "Check the trusted origin before changes.",
        "Use session-bound tokens where needed.",
        "Restrictive CORS is essential for custom-header defences."
      ],
      "commonMistakes": [
        "Assuming every browser applies identical SameSite defaults leaves gaps.",
        "Treating HttpOnly as CSRF protection confuses reading cookies with sending cookies.",
        "Using an unsigned double-submit value ignores cookie injection risks."
      ],
      "links": [
        {
          "title": "Cross-Site Request Forgery Prevention Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Explains cookie limits, origin checks, and token choices together."
        }
      ]
    },
    {
      "topicId": "ws-headers",
      "summary": "Clickjacking tricks someone into clicking a hidden framed page. Response headers tell browsers which embedding and browser features to block.",
      "syntax": [
        {
          "title": "Framing restrictions sent as response headers",
          "language": "javascript",
          "code": "const csp = \"Content-Security-Policy: frame-ancestors 'none'\";\nconst legacy = \"X-Frame-Options: DENY\";",
          "parts": [
            {
              "part": "frame-ancestors 'none'",
              "meaning": "Blocks every parent page from embedding this response."
            },
            {
              "part": "DENY",
              "meaning": "Blocks framing in browsers using this older header."
            }
          ]
        },
        {
          "title": "Other response headers to recognize",
          "language": "javascript",
          "code": "const types = \"X-Content-Type-Options: nosniff\";\nconst referrer = \"Referrer-Policy: strict-origin-when-cross-origin\";\nconst features = \"Permissions-Policy: camera=(), microphone=(), geolocation=()\";\nconst opener = \"Cross-Origin-Opener-Policy: same-origin\";",
          "parts": [
            {
              "part": "nosniff",
              "meaning": "Stops MIME type guessing and applies browser type checks for scripts and styles."
            },
            {
              "part": "strict-origin-when-cross-origin",
              "meaning": "Sends only the origin across secure origins and no referrer on secure-to-insecure downgrades."
            },
            {
              "part": "camera=(), microphone=(), geolocation=()",
              "meaning": "Disables these browser features where supported."
            },
            {
              "part": "same-origin",
              "meaning": "Separates incompatible opener relationships into different browsing context groups."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A hidden button",
          "points": [
            "Imagine a clear sheet hiding the real button beneath a harmless label. Clickjacking tricks your click onto a different visible surface.",
            "A frame is a page embedded inside another page. An attacker makes your framed page transparent and positions its controls underneath bait.",
            "The browser can still send login cookies when their rules allow it. A genuine click can therefore approve an unwanted action without any injected script in the framed page.",
            "Prevent framing where embedding serves no purpose. Restrict necessary embedding to trusted origins rather than relying on users spotting the trick."
          ]
        },
        {
          "heading": "Choose who may frame",
          "points": [
            "Content Security Policy, or CSP, tells browsers which page behaviours are permitted. A directive is one named rule inside that policy.",
            "The frame-ancestors directive chooses permitted parents: 'none' blocks all, 'self' allows the same origin, and named origins allow specific parents.",
            "Send this directive as an enforced response header; an HTML meta tag cannot apply frame-ancestors. Every ancestor must satisfy the rule.",
            "X-Frame-Options is the older alternative: DENY blocks all framing, while SAMEORIGIN permits same-origin ancestors. Supporting browsers prioritize enforced frame-ancestors over it."
          ]
        },
        {
          "heading": "Control other browser choices",
          "points": [
            "A MIME type labels a response format. X-Content-Type-Options: nosniff stops type guessing; still send the correct Content-Type for each response.",
            "Referrer-Policy controls address details sent when navigating or loading resources. strict-origin-when-cross-origin limits cross-origin disclosure and suppresses referrers on secure-to-insecure downgrades.",
            "Permissions-Policy can disable camera, microphone, and geolocation through empty permission lists. Browser support differs, so test the features you depend on.",
            "Cross-Origin-Opener-Policy: same-origin separates certain cross-origin window relationships. Keep Strict-Transport-Security from the earlier transport notes; it tells browsers to require secure connections."
          ]
        },
        {
          "heading": "Set and inspect headers",
          "points": [
            "Header names ignore letter case, so audits should normalize names. Header values follow their own rules and cannot all be lowercased safely.",
            "Remove X-Powered-By so responses do not announce Express or reveal unnecessary details about the software handling requests. This reduces exposed information but cannot replace fixing vulnerable server code or controlling what each server operation allows.",
            "Use your existing helmet setup for a sensible starting set. Configure framing deliberately and add Permissions-Policy separately when your service needs it.",
            "Read actual response headers in browser developer tools, including error pages. The helper below checks the clear-sheet protection using exact expected settings."
          ]
        }
      ],
      "terms": [
        {
          "term": "clickjacking",
          "meaning": "An attacker disguises a framed page so someone clicks its controls unknowingly."
        },
        {
          "term": "frame",
          "meaning": "A frame embeds one page inside another page."
        },
        {
          "term": "CSP",
          "meaning": "Content Security Policy supplies browser rules limiting what a page may do."
        },
        {
          "term": "directive",
          "meaning": "A directive is one named rule inside a browser policy."
        },
        {
          "term": "MIME type",
          "meaning": "A MIME type labels the format of a response body."
        }
      ],
      "examples": [
        {
          "title": "Read a header without case assumptions",
          "language": "javascript",
          "environment": "node",
          "code": "const headers = { \"X-Frame-Options\": \"DENY\" };\n// Reads a plain header object; does not merge duplicate header fields.\nfunction readHeader(fields, name) {\n  const pair = Object.entries(fields).find(([key]) => key.toLowerCase() === name.toLowerCase());\n  return pair?.[1] ?? \"missing\";\n}\nconsole.log(readHeader(headers, \"x-frame-options\"));",
          "walkthrough": [
            "Step 1: Store a response header using mixed letter case.",
            "Step 2: Limit this helper to a plain object with unique header names.",
            "Step 3: Start a case-insensitive header lookup.",
            "Step 4: Compare lowercase names because HTTP header names ignore case.",
            "Step 5: Return the value or a clear missing marker.",
            "Step 6: Print the value found through a lowercase lookup.",
            "Step 7: The output is \"DENY\"."
          ],
          "output": "DENY"
        },
        {
          "title": "Audit a deliberately narrow header baseline",
          "language": "javascript",
          "environment": "node",
          "code": "const response = {\n  \"Content-Security-Policy\": \"frame-ancestors 'none'\",\n  \"X-Content-Type-Options\": \"nosniff\",\n  \"X-Powered-By\": \"Express\"\n};\n// Audits exact baseline values only; this is not a general CSP parser.\nfunction audit(fields) {\n  const normalized = Object.fromEntries(Object.entries(fields).map(([k, v]) => [k.toLowerCase(), v]));\n  return [\n    normalized[\"content-security-policy\"] === \"frame-ancestors 'none'\" ? \"framing blocked\" : \"review framing\",\n    normalized[\"x-content-type-options\"] === \"nosniff\" ? \"nosniff set\" : \"review type handling\",\n    \"x-powered-by\" in normalized ? \"remove X-Powered-By\" : \"no technology header\"\n  ];\n}\nconsole.log(audit(response).join(\"\\n\"));",
          "walkthrough": [
            "Step 1: Start a small response header record for inspection.",
            "Step 2: Choose a policy refusing all framing.",
            "Step 3: Set the type-guessing restriction.",
            "Step 4: Include an unnecessary technology announcement to detect.",
            "Step 5: Explain that other valid CSP policies are outside this audit.",
            "Step 6: Start an audit over the stored header record.",
            "Step 7: Normalize names while preserving the original values.",
            "Step 8: Build a list of human-readable findings.",
            "Step 9: Accept only the deliberately chosen no-framing baseline.",
            "Step 10: Check the expected type restriction.",
            "Step 11: Flag the technology announcement for removal.",
            "Step 12: Print each finding on its own line for easy inspection.",
            "Step 13: The output is \"framing blocked\\nnosniff set\\nremove X-Powered-By\"."
          ],
          "output": "framing blocked\nnosniff set\nremove X-Powered-By"
        }
      ],
      "keyPoints": [
        "Use enforced CSP frame-ancestors to control embedding.",
        "Keep X-Frame-Options for older browser coverage when appropriate.",
        "Send correct types alongside nosniff.",
        "Choose a deliberate referrer policy.",
        "Audit delivered headers, including errors.",
        "Header names ignore case."
      ],
      "commonMistakes": [
        "Putting frame-ancestors in a meta tag does not enforce it.",
        "Assuming helmet configures every useful header skips deliberate policy choices.",
        "Treating hidden buttons as protection leaves server actions exposed."
      ],
      "links": [
        {
          "title": "Clickjacking Defense Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Clickjacking_Defense_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Explains hidden frames and compares the two framing headers."
        }
      ]
    },
    {
      "topicId": "ws-links",
      "summary": "Unsafe redirects can send visitors to fake sign-in pages. Outside scripts can also put your page and its visitors at risk.",
      "syntax": [
        {
          "title": "A link that opens a separate tab",
          "language": "javascript",
          "code": "const link = '<a href=\"/help\" target=\"_blank\" rel=\"noopener noreferrer\">Help</a>';\nconsole.log(link);",
          "parts": [
            {
              "part": "target=\"_blank\"",
              "meaning": "Opens the destination in a new browsing context, usually a tab."
            },
            {
              "part": "noopener",
              "meaning": "Stops the new page from receiving a reference that controls the opening page."
            },
            {
              "part": "noreferrer",
              "meaning": "Hides the referring address and also implies noopener."
            }
          ]
        },
        {
          "title": "A script tag with a computed integrity hash",
          "language": "javascript",
          "code": "import { createHash } from 'node:crypto';\nconst scriptText = 'console.log(\"ready\");';\nconst digest = createHash('sha384').update(scriptText).digest('base64');\nconst tag = `<script src=\"https://static.example.test/widget.js\" integrity=\"sha384-${digest}\" crossorigin=\"anonymous\"></script>`;\nconsole.log(tag);",
          "parts": [
            {
              "part": "scriptText",
              "meaning": "These trusted file contents must exactly match the script served at the address."
            },
            {
              "part": "sha384-",
              "meaning": "Names the hashing algorithm before the base64 representation of its result."
            },
            {
              "part": "integrity",
              "meaning": "Makes the browser refuse a script whose contents fail the expected hash check."
            },
            {
              "part": "crossorigin=\"anonymous\"",
              "meaning": "Uses CORS without cross-origin credentials; the script server must allow the requesting origin."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Check the destination",
          "points": [
            "An open redirect sends visitors to an unchecked address taken from a request, such as ?next=https://evil.test. Think of a receptionist forwarding visitors without checking destinations.",
            "Attackers use your familiar address to disguise phishing, meaning fake pages that steal sign-in details. A trusted starting address does not guarantee safety.",
            "Allow only paths within your site or an allow-list, meaning explicitly approved destinations. Compare parsed scheme, host (server name with optional port), and port.",
            "A scheme selects the address's protocol, such as HTTPS for encrypted web traffic. The address https://shop.example.evil.test fools text-prefix checks; the helper instead checks parsed parts."
          ]
        },
        {
          "heading": "Protect tabs and scripts",
          "points": [
            "For target=_blank, use rel=noopener; modern browsers imply it. This prevents control of the opening page; noreferrer also hides the referring address.",
            "Every third-party script loaded directly into your page gets its full script powers. Keep few, choose trusted hosts, and self-host critical files.",
            "Subresource Integrity checks a hash, a fingerprint of file contents. Its integrity attribute contains sha384-<base64>; changed files are refused.",
            "Add crossorigin=anonymous and ensure the script server permits CORS. A compromised CDN, a file delivery network, or tag manager can endanger every importing site."
          ]
        }
      ],
      "terms": [
        {
          "term": "phishing",
          "meaning": "Phishing tricks people into sharing secrets through fake pages or messages."
        },
        {
          "term": "allow-list",
          "meaning": "An allow-list names the destinations or values you explicitly permit."
        },
        {
          "term": "host",
          "meaning": "A URL host contains its server name and any non-default port."
        },
        {
          "term": "hash",
          "meaning": "A hash is a fingerprint calculated from data to detect changed contents."
        }
      ],
      "examples": [
        {
          "title": "Compare parsed destinations",
          "language": "javascript",
          "environment": "node",
          "code": "const destinations = ['/account', 'https://shop.example.evil.test/'];\n// Supports URL strings and one HTTPS host; does not follow redirect chains.\nfunction approvedDestination(value) {\n  try {\n    const url = new URL(value, 'https://shop.example/');\n    return url.protocol === 'https:' && url.host === 'shop.example' && !url.username && !url.password ? url.href : null;\n  } catch {\n    return null;\n  }\n}\nfor (const value of destinations) console.log(approvedDestination(value) ?? 'blocked');",
          "walkthrough": [
            "Step 1: Store a local destination and a misleading external address to compare their treatment.",
            "Step 2: State that the helper checks one host but does not inspect later redirects.",
            "Step 3: Define a helper that returns a checked destination or null.",
            "Step 4: Start handling invalid addresses so parsing failures become refusals.",
            "Step 5: Parse the address using the trusted site as the base for relative paths.",
            "Step 6: Require HTTPS, the exact host and no embedded credentials; return the parsed address to preserve the checked destination.",
            "Step 7: Catch a parsing failure so malformed input cannot escape the check.",
            "Step 8: Return null to refuse malformed input.",
            "Step 9: Print each checked destination, replacing null with blocked.",
            "Step 10: The output is https://shop.example/account followed by blocked on the next line."
          ],
          "output": "https://shop.example/account\nblocked"
        }
      ],
      "keyPoints": [
        "Validate the final redirect destination and use the parsed, checked address.",
        "Compare parsed scheme, host and port; avoid raw text-prefix checks.",
        "Use noopener for separate tabs; noreferrer also hides the referring address.",
        "Outside scripts run with your page's script privileges.",
        "Integrity checks detect changed bytes, but cannot prove trusted code is harmless.",
        "Reduce outside scripts and self-host critical ones."
      ],
      "commonMistakes": [
        "Accepting any next address because the redirect route belongs to your site.",
        "Trusting a hostname because its text begins with an approved name.",
        "Adding integrity without checking the trusted bytes or the script server's CORS support."
      ],
      "links": [
        {
          "title": "Unvalidated Redirects and Forwards Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Shows how a familiar redirect address can hide an unsafe destination."
        }
      ]
    },
    {
      "topicId": "ws-injection",
      "summary": "Injection happens when supplied data becomes part of an instruction. Keep values separate from database queries and operating-system commands.",
      "syntax": [
        {
          "title": "Query text and values travel separately",
          "language": "javascript",
          "code": "async function findByEmail(client, email) {\n  return client.query(\"SELECT id FROM accounts WHERE email = $1\", [email]);\n}",
          "parts": [
            {
              "part": "$1",
              "meaning": "Marks a value position for a driver using numbered placeholders."
            },
            {
              "part": "[email]",
              "meaning": "Supplies the value separately from the SQL text."
            },
            {
              "part": "client.query",
              "meaning": "Represents the driver method; confirm placeholder conventions in your chosen driver."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Data must stay data",
          "points": [
            "Imagine a kitchen order slip that can also rewrite the cooking instructions. Injection happens when supplied text gains that extra authority.",
            "A query is an instruction asking a database to find or change records. Untrusted values must never become query instructions themselves.",
            "A payload is the input chosen to trigger unwanted behaviour, including text that changes how an instruction is understood. Treat every request value as untrusted, even after someone signs in with an otherwise valid account.",
            "The same mistake appears in database calls, search filters, and operating-system commands. Start by finding where outside values cross those boundaries."
          ]
        },
        {
          "heading": "SQL values need separate places",
          "points": [
            "SQL is a language for relational database queries. Joining user text into SQL can let ' OR '1'='1 change a condition.",
            "A parameterized query sends the instruction and values separately, preventing supplied punctuation from changing the fixed instruction structure. A placeholder marks where the database driver should bind one supplied value without treating that value as new SQL text.",
            "A prepared statement is a database-supported way to prepare an instruction and later bind values. Driver APIs vary, so follow their documentation.",
            "The small helper below keeps the order slip separate from its instructions. It prints query text and values without contacting a database."
          ]
        },
        {
          "heading": "What parameters cannot choose",
          "points": [
            "Parameters normally represent values, rather than table names, column names, or sorting keywords. Choose those structural pieces from a fixed allow-list.",
            "An allow-list names exactly what is permitted and rejects everything else, including unexpected spellings that appear harmless to a human. Map public choices to developer-owned query pieces instead of copying text, then reject choices without a defined mapping.",
            "An object-relational mapper, or ORM, builds database calls from objects. Its raw-query features can still be unsafe when developers join untrusted strings.",
            "Escaping means changing special characters so they remain ordinary data. Handwritten escaping is fragile because different languages and contexts interpret characters differently."
          ]
        },
        {
          "heading": "Objects can become operators",
          "points": [
            "A NoSQL operator is a special filter instruction such as $ne, meaning not equal. It must not arrive where plain text belongs.",
            "Passing req.body directly into a filter can let {\"email\":\"a@b.c\",\"password\":{\"$ne\":null}} select an account without checking the intended password. The email still limits matches.",
            "Validate on the server that expected text values are strings before building a new filter. Reject objects, arrays, missing values, and unexpected fields.",
            "A schema describes allowed fields and their types before business logic uses incoming data to make database decisions. Use Zod validation and typed Mongoose schemas; neither replaces carefully constructing filters from approved values or rejecting malformed request bodies."
          ]
        },
        {
          "heading": "Avoid shell interpretation",
          "points": [
            "A shell interprets command text and special punctuation. Building an exec string from input can let semicolons or && introduce extra commands.",
            "Prefer a JavaScript library that performs the operation directly. If a process is necessary, use execFile or spawn with separate arguments and shell disabled.",
            "Keep the executable fixed and validate arguments against an allow-list. Separate arguments still need checks because a program may interpret them as options.",
            "The realistic example builds a command plan without running it. It accepts only known formats, making its allowed behaviour easy to inspect."
          ]
        },
        {
          "heading": "Limit harm and verify fixes",
          "points": [
            "Least privilege means granting only the permissions an operation needs. A database account used for reading should not also administer every stored record.",
            "Return a plain failure message rather than database errors that expose table names, query structure, or server implementation details. Keep useful internal error details in protected logs without storing passwords or secret values, and restrict who can read those logs.",
            "Do not assume Mongoose casting rejects every operator object. Strict document fields and strict query fields solve different problems from validating request types.",
            "The bug-and-fix example compares accepting an object with requiring a string. Real login fetches by email, then checks a password hash, a one-way password representation."
          ]
        }
      ],
      "terms": [
        {
          "term": "injection",
          "meaning": "Injection lets supplied data become part of an instruction."
        },
        {
          "term": "query",
          "meaning": "A query instructs a database to find or change records."
        },
        {
          "term": "payload",
          "meaning": "A payload is input chosen to trigger unwanted behaviour."
        },
        {
          "term": "parameterized query",
          "meaning": "A parameterized query sends fixed instruction text and supplied values separately."
        },
        {
          "term": "allow-list",
          "meaning": "An allow-list names exactly which values or actions are accepted."
        },
        {
          "term": "NoSQL operator",
          "meaning": "A NoSQL operator is a special instruction inside a database filter."
        }
      ],
      "examples": [
        {
          "title": "Keep SQL text separate from values",
          "language": "javascript",
          "environment": "node",
          "code": "const email = \"reader@example.invalid\";\n// Builds a numbered-placeholder query descriptor; does not execute SQL.\nfunction queryFor(value) {\n  if (typeof value !== \"string\") throw new TypeError(\"email must be text\");\n  return { text: \"SELECT id FROM accounts WHERE email = $1\", values: [value] };\n}\nconst query = queryFor(email);\nconsole.log(query.text);\nconsole.log(JSON.stringify(query.values));",
          "walkthrough": [
            "Step 1: Store an ordinary input value using a reserved example address.",
            "Step 2: Limit this helper to building a descriptor for a compatible driver.",
            "Step 3: Start a helper receiving one email value.",
            "Step 4: Reject unexpected input types before constructing the descriptor.",
            "Step 5: Keep fixed SQL and user data in different fields.",
            "Step 6: Build the descriptor without a database connection.",
            "Step 7: Print the unchanged SQL instruction.",
            "Step 8: Print the separate values as JSON.",
            "Step 9: The output is \"SELECT id FROM accounts WHERE email = $1\\n[\\\"reader@example.invalid\\\"]\"."
          ],
          "output": "SELECT id FROM accounts WHERE email = $1\n[\"reader@example.invalid\"]"
        },
        {
          "title": "Inspect a command plan without running it",
          "language": "javascript",
          "environment": "node",
          "code": "const request = { format: \"pdf\" };\n// Builds an illustrative argument plan only; never launches a process.\nfunction planExport(body) {\n  const allowed = new Set([\"pdf\", \"txt\"]);\n  if (typeof body.format !== \"string\" || !allowed.has(body.format)) return null;\n  return { file: \"FAKE_EXPORT_TOOL\", args: [\"--format\", body.format], shell: false };\n}\nconsole.log(JSON.stringify(planExport(request)));\nconsole.log(planExport({ format: \"unknown\" }) === null);",
          "walkthrough": [
            "Step 1: Store a requested export format for validation.",
            "Step 2: State that this record is an inspection model, not executable integration.",
            "Step 3: Start a helper that accepts a request body.",
            "Step 4: Name the only supported format values.",
            "Step 5: Reject values outside the string allow-list.",
            "Step 6: Keep a fixed fake executable and separate arguments with shell use disabled.",
            "Step 7: Print the approved plan for inspection.",
            "Step 8: Print confirmation that an unsupported format is rejected.",
            "Step 9: The output is \"{\\\"file\\\":\\\"FAKE_EXPORT_TOOL\\\",\\\"args\\\":[\\\"--format\\\",\\\"pdf\\\"],\\\"shell\\\":false}\\ntrue\"."
          ],
          "output": "{\"file\":\"FAKE_EXPORT_TOOL\",\"args\":[\"--format\",\"pdf\"],\"shell\":false}\ntrue"
        },
        {
          "title": "Bug and fix: accepting an operator object",
          "language": "javascript",
          "environment": "node",
          "code": "const body = { email: \"a@b.c\", password: { $ne: null } };\n// Compares input gates only; does not query accounts or verify passwords.\nfunction buggyAccepts(input) {\n  return Boolean(input.email && input.password);\n}\nfunction fixedAccepts(input) {\n  return typeof input.email === \"string\" && typeof input.password === \"string\";\n}\nconsole.log(\"bug accepts:\", buggyAccepts(body));\nconsole.log(\"fix accepts:\", fixedAccepts(body));\nconsole.log(\"text accepts:\", fixedAccepts({ email: \"a@b.c\", password: \"FAKE_PASSWORD_AAAA\" }));",
          "walkthrough": [
            "Step 1: Store the textbook operator shape without executing a query.",
            "Step 2: Limit this example to the type-checking bug and its repair.",
            "Step 3: Start the flawed input gate.",
            "Step 4: Accept any truthy values, accidentally including the password object.",
            "Step 5: Start a gate that requires the intended input types.",
            "Step 6: Reject objects before constructing any database filter.",
            "Step 7: Show the flawed gate accepting the operator object.",
            "Step 8: Show the repaired gate rejecting that same object.",
            "Step 9: Confirm that text passes this type gate, without claiming login succeeds.",
            "Step 10: The output is \"bug accepts: true\\nfix accepts: false\\ntext accepts: true\"."
          ],
          "output": "bug accepts: true\nfix accepts: false\ntext accepts: true"
        }
      ],
      "keyPoints": [
        "Separate instruction text from values.",
        "Bind SQL values through the driver.",
        "Allow-list structural choices such as sort fields.",
        "Reject objects where text is required.",
        "Avoid shells and validate process arguments.",
        "Restrict database permissions and hide internal errors."
      ],
      "commonMistakes": [
        "Joining validated-looking text into SQL still mixes instructions and data.",
        "Passing req.body straight into a database filter lets clients choose operators.",
        "Assuming shell-free arguments are automatically safe ignores program-specific options.",
        "Relying on Mongoose schemas alone skips request validation."
      ],
      "links": [
        {
          "title": "Injection Prevention Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Injection_Prevention_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Introduces the shared rule of separating instructions from supplied data."
        }
      ]
    },
    {
      "topicId": "ws-access",
      "summary": "Broken access control lets someone read data or perform actions outside their permissions. Every server operation needs a permission check for its target.",
      "syntax": [
        {
          "title": "Put ownership into the database filter",
          "language": "javascript",
          "code": "function ownedOrderFilter(orderId, signedInUserId) {\n  return { _id: orderId, ownerId: signedInUserId };\n}",
          "parts": [
            {
              "part": "_id: orderId",
              "meaning": "Selects the requested record after validating the identifier."
            },
            {
              "part": "ownerId: signedInUserId",
              "meaning": "Restricts the record to the user identity established by server authentication."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A key is not every key",
          "points": [
            "Imagine a hotel checking your identity and then giving you every room key. Knowing who you are does not grant every permission.",
            "Authentication establishes who you are through checks your server trusts, rather than through identity fields supplied with an arbitrary request. Authorization decides what that identity may do with a particular record, action, or group of records under the service's permission rules.",
            "Broken access control means these permission checks are missing or wrong. It is the top risk category in the OWASP Top 10.",
            "A valid login proves identity only and must not become a shortcut around checks for the particular resource being requested. The server must separately decide whether that identity may read, change, delete, or share the requested resource before performing the operation."
          ]
        },
        {
          "heading": "Check the particular record",
          "points": [
            "An insecure direct object reference, or IDOR, exposes another person's record through a supplied identifier. The identifier itself is not the underlying problem.",
            "For example, /api/orders/123 may return an order after checking only login. If its owner differs from the caller, that check is incomplete.",
            "Fetch the document and compare its owner with the signed-in user before returning anything. Use server-established identity, never an owner supplied by the caller.",
            "Alternatively, put both the requested identifier and the signed-in owner into the database query. The hotel comparison becomes a room-specific key check."
          ]
        },
        {
          "heading": "Protect every operation",
          "points": [
            "Horizontal escalation means reaching another user's data at the same permission level. Vertical escalation means gaining stronger powers, such as reaching administrator actions.",
            "An administrator route needs a server-side role check even when its address is hard to guess. A role groups permissions assigned by trusted code.",
            "Apply owner checks to every read, update, and deletion. Also check downloads, exports, lists, nested routes, and background tasks that expose the same data.",
            "Deny by default means refusing access unless an explicit rule allows it for the current identity, requested action, and target. A missing rule or failed lookup must never silently grant permission, even when other operations have already succeeded for that user."
          ]
        },
        {
          "heading": "Choose which fields may change",
          "points": [
            "Mass assignment means copying supplied fields directly into a stored document. Object.assign or object spread can accidentally accept fields the caller must not control.",
            "A profile request might include role, userId, or isAdmin alongside an ordinary display name. Successful login does not authorize changing those protected fields.",
            "Build a new update object from an allow-list of editable fields. Validate each permitted value and leave protected ownership and permission fields server-controlled.",
            "Separate self-service profile changes from privileged account administration. Each action should have its own field choices and permission checks before any stored value changes."
          ]
        },
        {
          "heading": "Return deliberate failures",
          "points": [
            "HTTP 403 means the server refuses the action. HTTP 404 says no resource was found and can also hide an inaccessible record's existence.",
            "Choose a consistent response policy based on whether revealing existence is acceptable. A hidden record should not leak through response bodies or related endpoints.",
            "Random identifiers make guessing harder but cannot replace permission checks. Identifiers can appear in shared links, browser history, logs, or other returned records.",
            "Hiding a button only changes the interface. A caller can still submit a request directly, so the server must enforce the same decision independently."
          ]
        },
        {
          "heading": "Test with separate identities",
          "points": [
            "Create separate test users with different owned records. Confirm each user can access their own permitted records before testing attempts against the other user.",
            "Repeat those checks for reading, editing, and deleting, including list results. A failed request should leave the protected record unchanged and reveal no private content.",
            "Test an ordinary user against privileged routes, then test anonymous requests too. Include unexpected fields to check that profile updates cannot raise permissions.",
            "The examples check ownership, route permissions, and field selection separately. Together they show that identity, target, action, and editable fields all affect authorization."
          ]
        }
      ],
      "terms": [
        {
          "term": "authentication",
          "meaning": "Authentication establishes the identity making a request."
        },
        {
          "term": "authorization",
          "meaning": "Authorization decides whether an identity may perform an action on a resource."
        },
        {
          "term": "IDOR",
          "meaning": "An insecure direct object reference exposes a resource through an identifier without sufficient permission checks."
        },
        {
          "term": "horizontal escalation",
          "meaning": "Horizontal escalation gives someone access to another user's resources at the same permission level."
        },
        {
          "term": "vertical escalation",
          "meaning": "Vertical escalation gives someone powers reserved for a more privileged identity."
        },
        {
          "term": "mass assignment",
          "meaning": "Mass assignment copies caller-supplied fields into stored data without restricting editable fields."
        }
      ],
      "examples": [
        {
          "title": "An order needs its owner",
          "language": "javascript",
          "environment": "node",
          "code": "const order = { id: \"123\", ownerId: \"user-a\" };\n// Checks ownership for an existing local record; does not authenticate users.\nfunction mayRead(record, user) {\n  return Boolean(user && record && record.ownerId === user.id);\n}\nconsole.log(mayRead(order, { id: \"user-a\" }));\nconsole.log(mayRead(order, { id: \"user-b\" }));",
          "walkthrough": [
            "Step 1: Store an order with its trusted owner identity.",
            "Step 2: Explain that identity must already come from trusted authentication.",
            "Step 3: Start a check receiving the record and established identity.",
            "Step 4: Require both objects and matching ownership, otherwise deny.",
            "Step 5: Print permission for the owner.",
            "Step 6: Print denial for a different signed-in user.",
            "Step 7: The output is \"true\\nfalse\"."
          ],
          "output": "true\nfalse"
        },
        {
          "title": "Require a role for a privileged route",
          "language": "javascript",
          "environment": "node",
          "code": "const routes = { \"GET /admin/reports\": \"admin\", \"GET /profile\": \"member\" };\n// Models exact route/role decisions; omits routing parameters and role inheritance.\nfunction mayVisit(user, route) {\n  if (!user || !Object.hasOwn(routes, route)) return false;\n  return user.role === routes[route];\n}\nconst member = { id: \"user-a\", role: \"member\" };\nconst admin = { id: \"user-b\", role: \"admin\" };\nconsole.log(mayVisit(member, \"GET /admin/reports\"));\nconsole.log(mayVisit(admin, \"GET /admin/reports\"));\nconsole.log(mayVisit(admin, \"DELETE /unknown\"));",
          "walkthrough": [
            "Step 1: Store explicit role requirements for known routes.",
            "Step 2: State that this table requires exact role matches.",
            "Step 3: Start a permission check for one identity and route.",
            "Step 4: Deny anonymous identities and routes with no explicit rule.",
            "Step 5: Allow only the role explicitly required by this route.",
            "Step 6: Create a trusted ordinary-user identity for the demonstration.",
            "Step 7: Create a separate trusted privileged identity.",
            "Step 8: Show that ordinary users cannot reach the privileged route.",
            "Step 9: Show that the required role can reach it.",
            "Step 10: Show that even a privileged identity is denied an unspecified route.",
            "Step 11: The output is \"false\\ntrue\\nfalse\"."
          ],
          "output": "false\ntrue\nfalse"
        },
        {
          "title": "Bug and fix: choosing editable profile fields",
          "language": "javascript",
          "environment": "node",
          "code": "const stored = { displayName: \"Reader\", role: \"member\" };\nconst body = { displayName: \"New Reader\", role: \"admin\" };\n// Compares field selection after authorization; handles displayName only.\nfunction safePatch(input) {\n  if (typeof input.displayName !== \"string\" || input.displayName.length > 60) return null;\n  return { displayName: input.displayName };\n}\nconst buggy = { ...stored, ...body };\nconst patch = safePatch(body);\nconst fixed = patch ? { ...stored, ...patch } : stored;\nconsole.log(\"bug role:\", buggy.role);\nconsole.log(\"fixed role:\", fixed.role);\nconsole.log(\"fixed name:\", fixed.displayName);",
          "walkthrough": [
            "Step 1: Store a profile with a protected permission field.",
            "Step 2: Include an unexpected permission change beside an ordinary profile change.",
            "Step 3: Limit this helper to an already-authorized profile update.",
            "Step 4: Start a helper that selects editable fields.",
            "Step 5: Require bounded text before accepting the editable name.",
            "Step 6: Build a fresh object containing only the allowed field.",
            "Step 7: Demonstrate unsafe copying entirely within local memory.",
            "Step 8: Select permitted changes instead of copying the whole request.",
            "Step 9: Apply the approved fields while preserving the protected role.",
            "Step 10: Show that unrestricted copying changes the role.",
            "Step 11: Show that field selection preserves the original role.",
            "Step 12: Show that the intended profile change still succeeds.",
            "Step 13: The output is \"bug role: admin\\nfixed role: member\\nfixed name: New Reader\"."
          ],
          "output": "bug role: admin\nfixed role: member\nfixed name: New Reader"
        }
      ],
      "keyPoints": [
        "Authentication and authorization answer different questions.",
        "Check the server-established owner for each operation.",
        "Protect privileged routes with explicit permission rules.",
        "Allow-list editable fields.",
        "Deny when no rule allows access.",
        "Test each operation using different users."
      ],
      "commonMistakes": [
        "Checking login without checking ownership exposes records to other users.",
        "Trusting a caller-supplied userId lets callers choose the identity being checked.",
        "Random identifiers and hidden buttons do not enforce permissions.",
        "Copying the full request body can overwrite roles and ownership."
      ],
      "links": [
        {
          "title": "Authorization Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Connects least privilege, default denial, and checks on every request."
        }
      ]
    },
    {
      "topicId": "ws-ssrf",
      "summary": "Server-side request forgery makes a server fetch an unsafe address chosen by someone else. URL checks and network restrictions must work together.",
      "syntax": [
        {
          "title": "Read URL components before comparing them",
          "language": "javascript",
          "code": "const target = new URL(\"https://images.example/photo.png\");\nconst allowedHost = target.hostname === \"images.example\";\nconst allowedScheme = [\"http:\", \"https:\"].includes(target.protocol);",
          "parts": [
            {
              "part": "new URL",
              "meaning": "Parses an address into normalized components and rejects malformed input."
            },
            {
              "part": "target.hostname",
              "meaning": "Gives the parsed hostname without the port."
            },
            {
              "part": "target.protocol",
              "meaning": "Gives the scheme including its trailing colon."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Borrowing the server's reach",
          "points": [
            "Imagine asking a courier inside a locked building to collect something from any room. The courier can reach places you cannot enter.",
            "Server-side request forgery, or SSRF, makes your server fetch an address chosen by someone else. Link previews, image imports, feeds, and webhooks create opportunities.",
            "Loopback addresses lead back to the same machine; private addresses reach internal networks. Link-local addresses work within a nearby network connection.",
            "The cloud metadata address 169.254.169.254 may expose sensitive machine information. A safe importer must refuse such destinations before connecting."
          ]
        },
        {
          "heading": "Parse and restrict destinations",
          "points": [
            "A URL is a structured address with a scheme, host, optional port, and path. Parse it instead of searching its text.",
            "Allow only http and https on their normal ports, preferably https alone. Reject embedded usernames and passwords to avoid confusing address forms.",
            "An exact host allow-list is the strongest starting point when destinations are known. A trusted name appearing somewhere inside text proves nothing.",
            "Parsers normalize unusual numeric addresses, including decimal and hexadecimal loopback forms. IPv6 forms such as ::ffff:127.0.0.1 also need proper address classification."
          ]
        },
        {
          "heading": "Check the actual connection",
          "points": [
            "DNS translates names into network addresses. DNS rebinding changes that answer between an earlier safety check and a later connection.",
            "Resolve destinations and refuse private, loopback, link-local, and other forbidden addresses. Connect only to the checked address while preserving hostname certificate checks.",
            "A redirect tells the client to fetch another address. Disable automatic redirects, inspect each destination yourself, and repeat all checks for every hop.",
            "Set a strict time limit and cap response bytes while reading. Return only needed content, never arbitrary internal responses or sensitive connection details."
          ]
        },
        {
          "heading": "Keep several barriers",
          "points": [
            "Segment the network, meaning restrict which services can reach each other even when they share physical infrastructure. Block unnecessary outbound access so a missed check has less reach and cannot easily expose unrelated internal services.",
            "The host helper below checks only URL shape and allow-list membership. Its true result is permission for later checks, not permission to connect.",
            "The redirect example checks a stored destination without sending anything. Like the courier checking each room, every new destination needs independent approval.",
            "Connect these layers to the guard from your practice work. Keep name checks, connection checks, redirect checks, and response limits visible during review."
          ]
        }
      ],
      "terms": [
        {
          "term": "SSRF",
          "meaning": "Server-side request forgery makes a server fetch an unsafe destination chosen by someone else."
        },
        {
          "term": "loopback",
          "meaning": "A loopback address points back to the same machine."
        },
        {
          "term": "link-local",
          "meaning": "A link-local address works within a nearby network connection and should not be fetched from untrusted input."
        },
        {
          "term": "DNS",
          "meaning": "DNS translates a hostname into network addresses."
        },
        {
          "term": "DNS rebinding",
          "meaning": "DNS rebinding changes a name's address between a safety check and a later connection."
        },
        {
          "term": "redirect",
          "meaning": "A redirect tells a client to fetch a different address."
        }
      ],
      "examples": [
        {
          "title": "Parse before allowing a host",
          "language": "javascript",
          "environment": "node",
          "code": "const allowedHosts = new Set([\"images.example\"]);\n// Checks URL shape only; omits DNS, connection checks, and response limits.\nfunction allowsShape(raw) {\n  try {\n    const url = new URL(raw);\n    return url.protocol === \"https:\" && url.port === \"\" && !url.username && !url.password && allowedHosts.has(url.hostname);\n  } catch { return false; }\n}\nconsole.log(allowsShape(\"https://images.example/photo.png\"));\nconsole.log(allowsShape(\"https://images.example.other.invalid/photo.png\"));",
          "walkthrough": [
            "Step 1: Store the exact host allowed for a hypothetical importer.",
            "Step 2: State clearly that this helper is only the first barrier.",
            "Step 3: Start a helper for untrusted address text.",
            "Step 4: Handle malformed URLs without granting permission.",
            "Step 5: Parse and normalize the address through the standard URL parser.",
            "Step 6: Require HTTPS, its normal port, no credentials, and exact host membership.",
            "Step 7: Reject addresses that cannot be parsed.",
            "Step 8: Print approval of the expected shape, pending connection checks.",
            "Step 9: Print rejection of a misleading name containing the trusted text.",
            "Step 10: The output is \"true\\nfalse\"."
          ],
          "output": "true\nfalse"
        },
        {
          "title": "Recheck a stored redirect destination",
          "language": "javascript",
          "environment": "node",
          "code": "const initial = new URL(\"https://images.example/photo.png\");\nconst location = \"http://127.0.0.1/private\";\n// Checks redirect URL shape only; omits DNS and all network activity.\nfunction allowsHop(raw, base) {\n  try {\n    const url = new URL(raw, base);\n    return url.protocol === \"https:\" && url.hostname === \"images.example\" && url.port === \"\" && !url.username && !url.password;\n  } catch { return false; }\n}\nconsole.log(allowsHop(\"/thumbnail.png\", initial));\nconsole.log(allowsHop(location, initial));\nconsole.log(new URL(\"http://2130706433/\").hostname);\nconsole.log(new URL(\"http://0x7f000001/\").hostname);",
          "walkthrough": [
            "Step 1: Store the initial approved-shape URL without fetching it.",
            "Step 2: Store a hypothetical unsafe redirect target without contacting it.",
            "Step 3: Limit this example to local redirect parsing and host comparison.",
            "Step 4: Accept a destination and the base needed for relative redirects.",
            "Step 5: Reject parsing errors through a closed failure path.",
            "Step 6: Resolve relative destinations and normalize the result.",
            "Step 7: Apply the same HTTPS and exact-host shape requirements to this hop.",
            "Step 8: Refuse malformed redirect destinations.",
            "Step 9: Show that a relative path stays within the allowed shape.",
            "Step 10: Show that the stored loopback destination fails the shape gate.",
            "Step 11: Inspect decimal loopback normalization without opening a connection.",
            "Step 12: Inspect hexadecimal loopback normalization to demonstrate why text checks fail.",
            "Step 13: The output is \"true\\nfalse\\n127.0.0.1\\n127.0.0.1\"."
          ],
          "output": "true\nfalse\n127.0.0.1\n127.0.0.1"
        }
      ],
      "keyPoints": [
        "Treat user-chosen server fetches as a security boundary.",
        "Parse URLs and allow-list exact destinations.",
        "Validate and bind the actual connection address.",
        "Recheck every redirect and retry.",
        "Limit time, bytes, and returned information.",
        "Restrict server network access independently."
      ],
      "commonMistakes": [
        "Searching URL text for a trusted name can accept a different host.",
        "Checking DNS once and resolving again when connecting leaves a rebinding gap.",
        "Following redirects automatically can bypass the original destination check.",
        "Treating these offline shape helpers as complete SSRF guards leaves connection checks missing."
      ],
      "links": [
        {
          "title": "Server Side Request Forgery Prevention Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Builds a layered defence using destination checks and network restrictions."
        }
      ]
    },
    {
      "topicId": "ws-uploads",
      "summary": "An upload accepts bytes and a file name from a stranger. Careful checks stop dangerous files and prevent writes outside the upload folder.",
      "syntax": [
        {
          "title": "Download response headers as JavaScript strings",
          "language": "javascript",
          "code": "const type = \"Content-Type: image/png\";\nconst sniffing = \"X-Content-Type-Options: nosniff\";\nconst download = 'Content-Disposition: attachment; filename=\"download.png\"';",
          "parts": [
            {
              "part": "Content-Type: image/png",
              "meaning": "Declares the verified file type to the browser."
            },
            {
              "part": "X-Content-Type-Options: nosniff",
              "meaning": "Tells the browser to respect the declared type instead of guessing."
            },
            {
              "part": "attachment",
              "meaning": "Asks the browser to download the file."
            }
          ]
        },
        {
          "title": "Resolve and check a path",
          "language": "javascript",
          "code": "import path from \"node:path\";\nconst base = path.resolve(\"uploads\");\nconst candidate = path.resolve(base, \"photo.png\");\nconst inside = candidate.startsWith(base + path.sep);",
          "parts": [
            {
              "part": "path.resolve(base, \"photo.png\")",
              "meaning": "Builds an absolute path and resolves parent folder steps."
            },
            {
              "part": "base + path.sep",
              "meaning": "Requires a folder boundary after the base folder name."
            }
          ]
        },
        {
          "title": "Upload parser limits",
          "language": "javascript",
          "code": "import multer from \"multer\";\nconst upload = multer({ limits: { fileSize: 1048576, files: 1 } });",
          "parts": [
            {
              "part": "fileSize: 1048576",
              "meaning": "Sets an example file size limit in bytes; choose a limit for your needs."
            },
            {
              "part": "files: 1",
              "meaning": "Allows one file field in the request."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Treat each delivery as unknown",
          "points": [
            "An upload gives your server bytes, the small units of file data, and a name chosen by someone else.",
            "Think of a warehouse receiving sealed boxes from strangers. Read the contents before choosing where each box belongs.",
            "A script can run on a badly configured server. HTML pages and SVG images can contain scripts that run in browsers.",
            "Large files can fill storage or memory. A wrong file type can also reach a reader that handles it unsafely."
          ]
        },
        {
          "heading": "Check size and contents",
          "points": [
            "An allow-list names what you accept and rejects everything else. Allow only extensions, the name endings, needed for your feature.",
            "Use multer limits for fileSize and files. Also bound other form fields and reject oversized requests before storing their complete contents.",
            "A header carries request or response information. The client Content-Type header claims a file type, but an attacker chooses that claim.",
            "Magic numbers are identifying starting bytes. PNG starts with 89 50 4E 47 0D 0A 1A 0A; this alone cannot prove safety."
          ]
        },
        {
          "heading": "Choose storage yourself",
          "points": [
            "Ignore the supplied storage name and generate an unpredictable random name on the server. Keep any display name separate from storage paths.",
            "The web root is the folder served directly to browsers. Store uploads outside it, or use object storage, a service holding files.",
            "Only permitted users should upload or download private files. Keep uploaded files away from folders where the server executes code.",
            "For higher risk uploads, scan for malware, software made to cause harm. Fully decode allowed images with maintained tools before accepting them."
          ]
        },
        {
          "heading": "Keep paths inside the folder",
          "points": [
            "Path traversal means using folder steps such as ../../app/.env to leave an intended directory. Never directly use that name for writing.",
            "Use path.resolve to build the full path, then require base plus path.sep at its start. Reject the base directory itself.",
            "A plain startsWith(base) also accepts /uploads-old. The first helper models the warehouse boundary using the required separator.",
            "This checks path text only. A symbolic link, a filesystem shortcut, can point outside; keep storage directories protected from attacker changes."
          ]
        },
        {
          "heading": "Serve files with care",
          "points": [
            "Set the response Content-Type from verified contents. Send X-Content-Type-Options: nosniff to tell browsers to respect that declared type.",
            "Use Content-Disposition: attachment for downloads. Choose its filename yourself so untrusted text cannot become extra response information.",
            "The second helper checks extension, size, and starting bytes together. Passing means preliminary screening succeeded, never that the file is harmless.",
            "Combine these checks with safe storage and download permissions. No single file name, claimed type, or signature replaces the other checks."
          ]
        }
      ],
      "terms": [
        {
          "term": "allow-list",
          "meaning": "An allow-list names the values accepted by a check."
        },
        {
          "term": "header",
          "meaning": "A header carries information about a request or response."
        },
        {
          "term": "magic numbers",
          "meaning": "Magic numbers are starting bytes that help identify a file format."
        },
        {
          "term": "web root",
          "meaning": "The web root is the folder served directly to browsers."
        },
        {
          "term": "path traversal",
          "meaning": "Path traversal uses supplied paths to leave an intended directory."
        },
        {
          "term": "symbolic link",
          "meaning": "A symbolic link is a filesystem shortcut to another location."
        }
      ],
      "examples": [
        {
          "title": "Reject paths outside the upload directory",
          "language": "javascript",
          "environment": "node",
          "code": "import { posix as path } from \"node:path\";\nconst base = \"/uploads\";\n// Checks POSIX path text only; does not inspect symbolic links or write files.\nfunction staysInside(name) {\n  const candidate = path.resolve(base, name);\n  return candidate.startsWith(base + path.sep);\n}\nconsole.log(staysInside(\"photo.png\"));\nconsole.log(staysInside(\"../../app/.env\"));\nconsole.log(staysInside(\"/uploads-old/photo.png\"));",
          "walkthrough": [
            "Step 1: Use explicit POSIX path rules so the printed decisions match on every operating system.",
            "Step 2: Choose a fixed storage directory for this text-only check.",
            "Step 3: State the boundary of this helper before using it.",
            "Step 4: Start a helper that decides whether a supplied name stays inside the directory.",
            "Step 5: Resolve the name against the directory so parent folder steps are accounted for.",
            "Step 6: Require a directory separator to reject neighboring names and the directory itself.",
            "Step 7: Print whether an ordinary file name stays inside.",
            "Step 8: Print whether parent folder steps leave the allowed directory.",
            "Step 9: Print whether a similar directory name passes the boundary check.",
            "Step 10: The output is true, false, and false on separate lines; only the ordinary file name passes."
          ],
          "output": "true\nfalse\nfalse"
        },
        {
          "title": "Screen a claimed image",
          "language": "javascript",
          "environment": "node",
          "code": "import { posix as path } from \"node:path\";\nconst signature = Buffer.from(\"89504e470d0a1a0a\", \"hex\");\nconst limit = 1024;\n// Screens PNG extension, size, and signature; does not decode images or scan malware.\nfunction screen(file) {\n  if (file.bytes.length > limit) return \"reject: size\";\n  if (path.extname(file.name).toLowerCase() !== \".png\") return \"reject: extension\";\n  if (!file.bytes.subarray(0, signature.length).equals(signature)) return \"reject: signature\";\n  return \"preliminary checks passed\";\n}\nconst claimed = { name: \"photo.png\", type: \"image/png\", bytes: Buffer.from(\"plain text\") };\nconst prefixOnly = { name: \"photo.png\", bytes: signature };\nconsole.log(screen(claimed));\nconsole.log(screen(prefixOnly));\nconsole.log(screen({ name: \"photo.png\", bytes: Buffer.alloc(limit + 1) }));",
          "walkthrough": [
            "Step 1: Use the standard path helper to inspect the supplied extension.",
            "Step 2: Store the documented PNG starting bytes as a byte buffer.",
            "Step 3: Choose a small illustrative byte limit for this local screening policy.",
            "Step 4: Explain that a matching signature is only one preliminary check.",
            "Step 5: Start a helper for an in-memory upload record.",
            "Step 6: Reject excess bytes before inspecting their type.",
            "Step 7: Allow only the PNG extension under this policy.",
            "Step 8: Compare the starting bytes against the expected signature.",
            "Step 9: Return a limited screening result without claiming full file safety.",
            "Step 10: Create harmless text with a misleading file name and client type claim.",
            "Step 11: Create a signature-only sample that is deliberately not a complete image.",
            "Step 12: Print the rejection caused by the real bytes, regardless of the client claim.",
            "Step 13: Print the preliminary pass that still needs full image validation.",
            "Step 14: Print the rejection for a record larger than the local byte limit.",
            "Step 15: The output rejects the wrong signature, accepts only preliminary checks, and rejects the oversized record."
          ],
          "output": "reject: signature\npreliminary checks passed\nreject: size"
        }
      ],
      "keyPoints": [
        "Limit file size, file count, and other request fields.",
        "Check allowed extensions and real contents; distrust client Content-Type.",
        "Generate storage names and keep uploads outside the web root.",
        "Resolve paths and require the base directory plus its separator.",
        "Use verified download types, nosniff, and attachment handling.",
        "A signature check does not prove a complete or harmless image."
      ],
      "commonMistakes": [
        "Trusting a .png extension or the client Content-Type without checking bytes.",
        "Using startsWith(base) without a following path separator.",
        "Serving uploaded HTML or SVG directly beside trusted pages.",
        "Assuming a text path check prevents symbolic link escapes."
      ],
      "links": [
        {
          "title": "File Upload Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Groups upload risks and practical checks into clear sections."
        }
      ]
    },
    {
      "topicId": "ws-dos",
      "summary": "Denial of service makes a service unavailable by exhausting its resources. Small input checks and deliberate limits help keep requests affordable.",
      "syntax": [
        {
          "title": "Set an explicit JSON request body limit",
          "language": "javascript",
          "code": "import express from 'express';\nconst server = express();\nserver.use(express.json({ limit: '100kb' }));",
          "parts": [
            {
              "part": "server.use",
              "meaning": "Registers a request-processing function before the routes that need it."
            },
            {
              "part": "express.json",
              "meaning": "Reads JSON request bodies and rejects bodies above the configured limit."
            },
            {
              "part": "limit: '100kb'",
              "meaning": "Explicitly selects the documented default size limit; choose a suitable limit for each route."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Understand the queue",
          "points": [
            "Denial of service makes a service unavailable, like one customer keeping a shop's only cashier busy. Other customers cannot finish their purchases.",
            "Huge request bodies consume memory; many requests consume shared capacity. Slow requests hold connections open, while unlimited page sizes and filters overload databases.",
            "A regular expression is a text-matching pattern. ReDoS means denial of service through slow pattern matching; nested repetition such as (a+)+$ can take exponential time.",
            "Exponential means work grows rapidly as input grows, potentially causing seconds or minutes of delay. Node's event loop schedules JavaScript; blocking it delays every user sharing it."
          ]
        },
        {
          "heading": "Keep each job small",
          "points": [
            "Set body limits deliberately: express.json defaults to '100kb'. Also cap page sizes, filter complexity and nesting, meaning objects placed inside other objects.",
            "Use request and database timeouts, meaning deadlines for work. Recall rate limiting for request bursts; a timeout cannot interrupt synchronous JavaScript already running.",
            "Check input length before matching; choose simple expressions or a safe matching library with supported features. Move heavy work outside request handling.",
            "The helper refuses oversized text before matching, like a cashier refusing an oversized order. Real body limits must act while reading, before allocating everything."
          ]
        }
      ],
      "terms": [
        {
          "term": "regular expression",
          "meaning": "A regular expression describes a pattern used to match text."
        },
        {
          "term": "ReDoS",
          "meaning": "ReDoS exhausts processing time through expensive regular expression matching."
        },
        {
          "term": "event loop",
          "meaning": "The event loop schedules JavaScript work for a Node process."
        },
        {
          "term": "timeout",
          "meaning": "A timeout sets a deadline after which an operation should stop or fail."
        }
      ],
      "examples": [
        {
          "title": "Refuse long input before matching",
          "language": "javascript",
          "environment": "node",
          "code": "const inputs = ['abc', 'a'.repeat(21)];\n// Supports short lowercase ASCII names; does not model streamed body limits.\nfunction validName(text) {\n  if (text.length > 20) return false;\n  return /^[a-z]+$/.test(text);\n}\nfor (const text of inputs) console.log(validName(text));",
          "walkthrough": [
            "Step 1: Store a short name and an intentionally oversized name using fixed input.",
            "Step 2: State the accepted character set and clarify that this does not implement body reading limits.",
            "Step 3: Define the name validation helper.",
            "Step 4: Refuse long text before spending time matching it.",
            "Step 5: Accept only nonempty lowercase ASCII text using a simple pattern without nested repetition.",
            "Step 6: Print the decision for each input in order.",
            "Step 7: The output is true followed by false on the next line."
          ],
          "output": "true\nfalse"
        }
      ],
      "keyPoints": [
        "Bound body size, page size, nesting and database work.",
        "Set timeouts for slow requests and database operations.",
        "Use rate limits alongside limits on each request's cost.",
        "Reject long input before regular expression matching.",
        "A blocked event loop delays every request sharing that loop.",
        "Move heavy computation to bounded background work."
      ],
      "commonMistakes": [
        "Raising body limits globally to accommodate one route.",
        "Assuming a request timeout can interrupt an expensive synchronous regular expression.",
        "Allowing arbitrary page sizes because the database query is valid."
      ],
      "links": [
        {
          "title": "Denial of Service Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Denial_of_Service_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Explains how resource limits reduce common availability risks."
        }
      ]
    },
    {
      "topicId": "ws-credentials",
      "summary": "Credential attacks try to enter someone else’s account or take over its recovery process. Protect login, password reset, and recovery together.",
      "explanation": [
        {
          "heading": "Several ways to try the door",
          "points": [
            "Credentials are proofs used to sign in, such as passwords. Treat login like a door whose guard must check every visitor.",
            "Credential stuffing tries passwords leaked elsewhere because people reuse them. Unique passwords and another sign-in factor reduce this risk.",
            "Brute force tries many guesses against an account. Password spraying tries a common password across many accounts to avoid obvious repeated failures.",
            "User enumeration discovers which accounts exist through different replies. Login, sign-up, and reset can leak this through messages, status codes, or timing."
          ]
        },
        {
          "heading": "Make guessing harder",
          "points": [
            "Use generic failure messages and consistent status codes. Keep processing paths similar so unknown accounts do not return noticeably faster.",
            "Password hashing turns passwords into stored check values using deliberately expensive work. Prefer Argon2id or scrypt; bcrypt mainly supports existing systems.",
            "Apply the rate limiting you already know per account and per network address. Distributed attempts can pass an address-only limit.",
            "Check new passwords against leaked-password lists and favor length over forced symbol rules. Increase delays gradually; hard locks let attackers block victims."
          ]
        },
        {
          "heading": "Add another proof",
          "points": [
            "Multi-factor authentication, or MFA, combines different proof types, such as a known password and a device you have.",
            "A time-based one-time password, TOTP, derives a code from a shared secret and time. Common settings use 30-second steps and six digits.",
            "RFC 6238 describes TOTP; settings must agree on both devices. Reject reuse of an accepted code during its valid time step.",
            "A passkey uses a device-held private key and checks the website identity. SMS is weaker because SIM swapping transfers a phone number."
          ]
        },
        {
          "heading": "Protect reset and recovery",
          "points": [
            "A reset token is a temporary secret granting password replacement. Make it unpredictable, short-lived, securely stored, and usable only once.",
            "A reset URL can enter logs and expose its token. Exclude sensitive query values from logs and avoid unnecessary third-party page resources.",
            "Build reset links from trusted configuration, never the supplied Host header. It identifies a requested host but is not trusted configuration.",
            "End old sessions after reset and protect factor changes. Recovery is attack surface: another place someone can try entering through the door."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Require MFA for administrator access and money actions, and offer it to everyone. Prefer passkeys when supported because they resist fake websites.",
            "Use TOTP when passkeys are unavailable. If SMS is the available fallback, explain its weaker protection and strengthen recovery checks.",
            "Do not treat a second password as another factor. Two proofs of knowledge still depend on the same kind of evidence.",
            "An interview rule: protect login and recovery equally. The examples hide account existence and reject expired or already consumed reset grants."
          ]
        }
      ],
      "terms": [
        {
          "term": "credential stuffing",
          "meaning": "Credential stuffing tries passwords leaked from other services against accounts that may reuse them."
        },
        {
          "term": "password spraying",
          "meaning": "Password spraying tries a common password across many accounts."
        },
        {
          "term": "user enumeration",
          "meaning": "User enumeration discovers whether an account exists from differences in responses."
        },
        {
          "term": "password hashing",
          "meaning": "Password hashing makes a stored check value with expensive work to slow guessing."
        },
        {
          "term": "MFA",
          "meaning": "MFA requires proofs from different categories, such as knowledge and possession."
        },
        {
          "term": "TOTP",
          "meaning": "TOTP derives a temporary code from a shared secret and a time step."
        }
      ],
      "examples": [
        {
          "title": "Keep reset acknowledgements identical",
          "language": "javascript",
          "environment": "node",
          "code": "const requests = [{ exists: true }, { exists: false }];\n// Models public message and status only; does not equalize timing or send email.\nfunction acknowledgement(request) {\n  return { status: 202, message: \"If eligible, reset instructions will be sent.\" };\n}\nconsole.log(JSON.stringify(acknowledgement(requests[0])));\nconsole.log(JSON.stringify(acknowledgement(requests[1])));",
          "walkthrough": [
            "Step 1: Hold two account lookup outcomes without any real account details.",
            "Step 2: State that response timing and actual delivery need separate protection.",
            "Step 3: Start the public response helper for a reset request.",
            "Step 4: Return the same acknowledgement regardless of the lookup result.",
            "Step 5: Print the response for an existing account.",
            "Step 6: Print the response for an unknown account to compare the public results.",
            "Step 7: Both printed JSON lines are identical; this checks message and status consistency only."
          ],
          "output": "{\"status\":202,\"message\":\"If eligible, reset instructions will be sent.\"}\n{\"status\":202,\"message\":\"If eligible, reset instructions will be sent.\"}"
        },
        {
          "title": "Consume an expiring reset grant once",
          "language": "javascript",
          "environment": "node",
          "code": "import { createHash } from \"node:crypto\";\nconst grant = \"reset_test_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\";\nconst digest = value => createHash(\"sha256\").update(value).digest(\"hex\");\nconst record = { digest: digest(grant), expiresAt: 2000, used: false };\n// Models sequential in-memory consumption; omits generation, persistence, and session revocation.\nfunction consume(value, now) {\n  if (record.used || now >= record.expiresAt) return false;\n  if (digest(value) !== record.digest) return false;\n  record.used = true;\n  return true;\n}\nconsole.log(consume(grant, 2000));\nconsole.log(consume(grant, 1000));\nconsole.log(consume(grant, 1000));",
          "walkthrough": [
            "Step 1: Import a standard digest function to avoid keeping the grant text in the record.",
            "Step 2: Use an obviously fake fixed grant solely for this local demonstration.",
            "Step 3: Define a helper that creates a repeatable digest of the supplied text.",
            "Step 4: Store a digest, a fixed expiry boundary, and a consumption flag.",
            "Step 5: Explain that a database must enforce one-time consumption atomically in production.",
            "Step 6: Start a checker accepting a submitted grant and an explicit fixed time.",
            "Step 7: Reject a grant that was already consumed or has reached its expiry.",
            "Step 8: Reject text whose digest does not match the stored record.",
            "Step 9: Consume the grant before reporting success to stop sequential reuse.",
            "Step 10: Report that the limited grant check succeeded.",
            "Step 11: Print the decision at the exact expiry boundary.",
            "Step 12: Print the decision for a valid grant before expiry.",
            "Step 13: Print the decision for a second use of the same grant.",
            "Step 14: The output is false, true, and false; expiry and sequential reuse are rejected."
          ],
          "output": "false\ntrue\nfalse"
        }
      ],
      "keyPoints": [
        "Protect against stuffing, brute force, and spraying with several controls.",
        "Keep public messages, status codes, and processing time consistent for account lookup failures.",
        "Use slow password hashing and limits per account and address.",
        "Require MFA for sensitive access and protect factor recovery.",
        "Reset grants need secure randomness, expiry, and atomic single use.",
        "Use trusted reset link configuration and end old sessions after reset."
      ],
      "commonMistakes": [
        "Returning a generic message while leaking account existence through timing or status.",
        "Hard-locking accounts so anyone can deny access to their owners.",
        "Building password reset links from an untrusted Host header.",
        "Copying the fixed demonstration grant or its sequential checker into production."
      ],
      "links": [
        {
          "title": "Authentication Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Explains login failures, password choices, throttling, and extra sign-in proofs."
        }
      ]
    },
    {
      "topicId": "ws-secrets",
      "summary": "A secret is any value that grants access. Keep it on trusted servers, restrict what it can do, and replace it when exposed.",
      "syntax": [
        {
          "title": "Read a server environment value without printing it",
          "language": "javascript",
          "code": "const key = process.env.SERVICE_KEY;\nif (!key) throw new Error(\"Missing SERVICE_KEY\");",
          "parts": [
            {
              "part": "process.env.SERVICE_KEY",
              "meaning": "Reads a value supplied to the server process by its environment."
            },
            {
              "part": "if (!key)",
              "meaning": "Refuses to continue when the required value is missing or empty."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Treat secrets like spare keys",
          "points": [
            "An API key grants access to a service. Database connection strings, JWT signing keys, passwords, and private keys can also grant access.",
            "Treat each secret like a spare house key. Writing it on a public noticeboard makes the house lock much less useful.",
            "Keep secrets out of source code and the repository, the stored project history. Never include them in files sent to browsers.",
            "A client bundle is JavaScript shipped to a browser. Anything embedded there is readable, even when names are shortened during building."
          ]
        },
        {
          "heading": "Choose where values live",
          "points": [
            "An environment variable is a named value supplied to a running process. Read server values through process.env without printing their contents.",
            "A secret manager stores access values centrally and controls their retrieval. Use host-provided values or a manager instead of committed constants.",
            "For local work, keep .env outside Git tracking with .gitignore. Commit .env.example containing obvious placeholders, never working credentials.",
            "Front-end build prefixes VITE_ and NEXT_PUBLIC_ expose referenced values by design. A server environment source does not make browser-bound values private."
          ]
        },
        {
          "heading": "Limit access and lifetime",
          "points": [
            "Least privilege means granting only necessary access. A service that reads invoices should not hold a key that deletes all records.",
            "Use different keys for development, testing, and production. A leaked test value should never open the production database or payment account.",
            "Rotation means replacing a secret and retiring the old value. Schedule it, document it, and verify dependent services accept the replacement.",
            "Prefer short-lived credentials, which expire automatically, where supported. Keep secrets out of logs, error reports, screenshots, and copied debugging messages."
          ]
        },
        {
          "heading": "Handle a leak immediately",
          "points": [
            "Git keeps earlier commits, saved versions of files. Deleting a secret from the latest version leaves earlier copies in its history.",
            "Revoke the exposed value, replace it, and check access logs for unexpected use. Clean current files and history after containing access.",
            "GitHub secret scanning finds known credential patterns; push protection can block matching commits. These tools cannot recognize every possible access value.",
            "A false positive is an alert about harmless text. Check whether the value was issued and remains active through trusted administrative tools."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Use an ignored .env file for local work with fake or limited development values. Keep production secrets in controlled host configuration.",
            "Choose a secret manager when multiple services need shared access controls, access records, and coordinated rotation. Restrict who can retrieve values.",
            "Assume anything committed or shipped to a browser is public. Moving an exposed key to an environment variable does not revoke it.",
            "The first helper flags public variable names; the second copies only approved log fields. Both keep spare keys away from public noticeboards."
          ]
        }
      ],
      "terms": [
        {
          "term": "secret",
          "meaning": "A secret is a value that grants access and must stay private."
        },
        {
          "term": "client bundle",
          "meaning": "A client bundle is JavaScript and related code delivered to the browser."
        },
        {
          "term": "environment variable",
          "meaning": "An environment variable is a named value supplied to a running process."
        },
        {
          "term": "secret manager",
          "meaning": "A secret manager stores access values and controls who retrieves them."
        },
        {
          "term": "rotation",
          "meaning": "Rotation replaces a secret and retires the old value."
        },
        {
          "term": "false positive",
          "meaning": "A false positive is an alert that flags harmless text as a possible secret."
        }
      ],
      "examples": [
        {
          "title": "Flag public build variable names",
          "language": "javascript",
          "environment": "node",
          "code": "const names = [\"VITE_SERVICE_KEY\", \"NEXT_PUBLIC_SERVICE_KEY\", \"SERVICE_KEY\"];\n// Recognizes default public prefixes only; does not inspect build configuration or code.\nfunction publicByDefault(name) {\n  return name.startsWith(\"VITE_\") || name.startsWith(\"NEXT_PUBLIC_\");\n}\nconsole.log(names.map(name => `${name}: ${publicByDefault(name)}`).join(\"\\n\"));",
          "walkthrough": [
            "Step 1: Inspect names alone so no credential values enter the output.",
            "Step 2: Explain that custom prefixes and manual embedding need separate review.",
            "Step 3: Start a helper that recognizes the two documented public prefixes.",
            "Step 4: Flag names that front-end builds can expose to browsers by default.",
            "Step 5: Print each name and whether its default prefix marks it as public.",
            "Step 6: The public names print true; SERVICE_KEY prints false, which does not prove that its value stays private."
          ],
          "output": "VITE_SERVICE_KEY: true\nNEXT_PUBLIC_SERVICE_KEY: true\nSERVICE_KEY: false"
        },
        {
          "title": "Copy only approved fields into a log record",
          "language": "javascript",
          "environment": "node",
          "code": "const event = {\n  action: \"reset_requested\",\n  status: \"accepted\",\n  apiKey: \"sk_test_aaaaaaaaaaaaaaaa\",\n  resetToken: \"reset_test_aaaaaaaaaaaaaaaa\",\n  details: { password: \"password_test_aaaaaaaa\" }\n};\n// Copies controlled action/status values only; does not clean arbitrary text or existing logs.\nfunction safeLogRecord(input) {\n  return { action: input.action, status: input.status };\n}\nconsole.log(JSON.stringify(safeLogRecord(event)));",
          "walkthrough": [
            "Step 1: Start a fixed event object containing useful fields and fake secrets.",
            "Step 2: Include a controlled event name useful for investigating account activity.",
            "Step 3: Include a controlled outcome without an account identifier.",
            "Step 4: Include an obviously fake access key that must not reach logs.",
            "Step 5: Include an obviously fake reset grant to show another sensitive field.",
            "Step 6: Include nested sensitive text to show why copying the whole object is risky.",
            "Step 7: Explain that the helper depends on controlled values in its approved fields.",
            "Step 8: Start a helper that constructs a new object instead of mutating the original.",
            "Step 9: Copy only approved fields so extra and nested secret fields stay out.",
            "Step 10: Print the restricted record without printing the original event.",
            "Step 11: The only output is a JSON object with action and status; no fake secret or nested details are copied."
          ],
          "output": "{\"action\":\"reset_requested\",\"status\":\"accepted\"}"
        }
      ],
      "keyPoints": [
        "Keep secrets out of source history and browser bundles.",
        "Public build prefixes expose referenced values even when they came from environment variables.",
        "Ignore local .env files and commit placeholder-only examples.",
        "Use least privilege, separate environment keys, and limited lifetimes.",
        "Revoke and replace exposed values before cleaning history.",
        "Choose approved log fields instead of logging whole request objects."
      ],
      "commonMistakes": [
        "Deleting a committed key and assuming its earlier copies no longer work.",
        "Putting a private service key behind a public build prefix.",
        "Assuming .gitignore removes a file already tracked by Git.",
        "Dismissing scanner alerts without checking whether the value is real and active."
      ],
      "links": [
        {
          "title": "Secrets Management Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Explains secret storage, access limits, rotation, and leak handling."
        }
      ]
    },
    {
      "topicId": "ws-supply",
      "summary": "Dependencies bring other people’s code into your project. Control what you install and review changes because trusted tools can carry harmful code.",
      "syntax": [
        {
          "title": "Version range strings used in dependency declarations",
          "language": "javascript",
          "code": "const compatible = \"^1.2.3\";\nconst patchOnly = \"~1.2.3\";",
          "parts": [
            {
              "part": "\"^1.2.3\"",
              "meaning": "Allows stable releases from 1.2.3 up to, but excluding, 2.0.0."
            },
            {
              "part": "\"~1.2.3\"",
              "meaning": "Allows stable releases from 1.2.3 up to, but excluding, 1.3.0."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Know whose code you run",
          "points": [
            "A dependency is a package your code uses. A dependency tree includes those packages and the further packages they bring along.",
            "Think of buying a meal with ingredients from many suppliers. One unsafe ingredient can spoil food prepared carefully in your own kitchen.",
            "A supply-chain attack enters through those suppliers or delivery tools. Package code can run during installation, on servers, or in browsers.",
            "A project may include hundreds of packages from strangers. Keep the number small and check maintenance, actual use, and available alternatives."
          ]
        },
        {
          "heading": "Recognize risky delivery routes",
          "points": [
            "Typosquatting uses a misleading package name, such as lodahs, to catch typing mistakes. Verify names against the documentation you intended to use.",
            "Dependency confusion happens when a public package replaces an intended private package. Configure private names and package sources explicitly.",
            "A maintainer account takeover lets someone publish through a trusted account. Abandoned packages also leave problems without an active person fixing them.",
            "Install scripts are commands run during package setup, including preinstall and postinstall. npm install --ignore-scripts disables these scripts during that installation."
          ]
        },
        {
          "heading": "Keep installations predictable",
          "points": [
            "A version range describes allowed releases. For stable versions, ^1.2.3 accepts 1.x.y from 1.2.3; ~1.2.3 accepts only 1.2.x from there.",
            "Without a controlling lockfile, a fresh install can select newly allowed code. Commit package-lock.json so teammates review the selected dependency tree.",
            "The lockfile records exact versions and integrity hashes, check values for downloaded package bytes. Matching bytes can still contain harmful code.",
            "npm ci installs the locked tree and fails when dependency declarations disagree. Use matching install settings so builds follow the reviewed choices."
          ]
        },
        {
          "heading": "Review known problems and changes",
          "points": [
            "An advisory describes a known security problem. npm audit compares dependency information with advisory data and reports severity, meaning assessed impact.",
            "Read the affected versions, usage conditions, and proposed fix. A clean report only means no matching known problems were reported.",
            "Update deliberately through Dependabot or Renovate pull requests. A pull request proposes changes for review; read important package changes and run checks.",
            "Never run npm audit fix --force blindly. It can select breaking changes, so review the proposed dependency changes before accepting them."
          ]
        },
        {
          "heading": "Protect the build path too",
          "points": [
            "GitHub Actions are reusable build tasks. Pin external actions to a full commit identifier, which selects a specific saved code revision.",
            "Review updates to those identifiers like dependency updates. A fixed identifier controls which revision runs but does not prove its contents safe.",
            "The first helper models two simple stable version ranges. The second checks ingredient bytes against a trusted hash before treating them as unchanged.",
            "Disabling install scripts can break required setup; assess that tradeoff deliberately. It does not block package code from running when later imported."
          ]
        }
      ],
      "terms": [
        {
          "term": "dependency",
          "meaning": "A dependency is a package your code uses."
        },
        {
          "term": "supply-chain attack",
          "meaning": "A supply-chain attack enters through software suppliers or delivery tools."
        },
        {
          "term": "typosquatting",
          "meaning": "Typosquatting uses a misleading package name to catch mistakes or confusion."
        },
        {
          "term": "dependency confusion",
          "meaning": "Dependency confusion substitutes a public package for an intended private package."
        },
        {
          "term": "integrity hash",
          "meaning": "An integrity hash is a check value used to detect changes in downloaded bytes."
        },
        {
          "term": "advisory",
          "meaning": "An advisory describes a known security problem and affected versions."
        }
      ],
      "examples": [
        {
          "title": "Compare two stable release ranges",
          "language": "javascript",
          "environment": "node",
          "code": "const versions = [\"1.2.3\", \"1.2.9\", \"1.3.0\", \"2.0.0\"];\n// Supports only ^1.2.3 and ~1.2.3 with plain numeric stable versions; excludes other syntax.\nfunction allows(range, version) {\n  const [major, minor, patch] = version.split(\".\").map(Number);\n  const lower = major === 1 && (minor > 2 || (minor === 2 && patch >= 3));\n  return lower && (range === \"^1.2.3\" || (range === \"~1.2.3\" && minor === 2));\n}\nconsole.log(versions.filter(v => allows(\"^1.2.3\", v)).join(\", \"));\nconsole.log(versions.filter(v => allows(\"~1.2.3\", v)).join(\", \"));",
          "walkthrough": [
            "Step 1: Choose fixed stable releases around the two range boundaries.",
            "Step 2: Limit the helper explicitly instead of claiming to implement every version rule.",
            "Step 3: Start a checker for the two supported ranges.",
            "Step 4: Read the three numeric version parts from the controlled input.",
            "Step 5: Check the common lower bound while keeping the major version fixed.",
            "Step 6: Allow minor updates for the caret range and patch updates for the tilde range.",
            "Step 7: Print the listed versions accepted by the caret range.",
            "Step 8: Print the listed versions accepted by the narrower tilde range.",
            "Step 9: The caret line includes 1.3.0; the tilde line ends at 1.2.9, and neither includes 2.0.0."
          ],
          "output": "1.2.3, 1.2.9, 1.3.0\n1.2.3, 1.2.9"
        },
        {
          "title": "Detect changed package bytes",
          "language": "javascript",
          "environment": "node",
          "code": "import { createHash } from \"node:crypto\";\nconst reviewed = Buffer.from(\"reviewed package bytes\");\nconst changed = Buffer.from(\"changed package bytes\");\n// Models one SHA-512 integrity value; does not parse npm lockfiles or assess code safety.\nfunction integrity(bytes) {\n  return \"sha512-\" + createHash(\"sha512\").update(bytes).digest(\"base64\");\n}\nconst trustedIntegrity = integrity(reviewed);\nconsole.log(integrity(reviewed) === trustedIntegrity);\nconsole.log(integrity(changed) === trustedIntegrity);",
          "walkthrough": [
            "Step 1: Import the standard hash function without downloading any package.",
            "Step 2: Hold harmless fixed bytes representing a previously reviewed download.",
            "Step 3: Hold different bytes representing a changed download.",
            "Step 4: Explain that this demonstrates byte comparison rather than the full package installer.",
            "Step 5: Start a helper that builds a standard algorithm-prefixed integrity value.",
            "Step 6: Hash the bytes with SHA-512 and encode the digest in base64.",
            "Step 7: Model a trusted recorded value from the reviewed bytes.",
            "Step 8: Print whether unchanged bytes match the recorded value.",
            "Step 9: Print whether changed bytes match the same recorded value.",
            "Step 10: The output is true then false; matching a trusted hash detects unchanged bytes without proving harmless behavior."
          ],
          "output": "true\nfalse"
        }
      ],
      "keyPoints": [
        "Keep dependencies few and review their maintenance and source.",
        "Commit the lockfile and use npm ci for reproducible dependency selection.",
        "Integrity checks detect byte changes, not harmful intent.",
        "Audit reports known advisories and can miss new attacks.",
        "Review automated update pull requests and avoid blind forced fixes.",
        "Review install scripts and pin external build actions to full commits."
      ],
      "commonMistakes": [
        "Trusting a familiar-looking package name without checking its exact spelling.",
        "Treating a clean audit report as proof that all dependencies are safe.",
        "Assuming --ignore-scripts prevents dependency code from running when imported.",
        "Accepting lockfile or build-action changes without review."
      ],
      "links": [
        {
          "title": "NPM Security Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/NPM_Security_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Gives practical installation, lockfile, audit, and package source checks."
        }
      ]
    },
    {
      "topicId": "ws-logging",
      "summary": "Security logs record important events so you can spot trouble and investigate it. A practiced response helps contain a suspected leak quickly.",
      "explanation": [
        {
          "heading": "Keep a useful record",
          "points": [
            "A security log records important actions, like a visitor book at a locked building. It helps explain who tried to enter and what happened.",
            "Record sign-ins, failures, access denied, validation failures, password changes, admin actions and rate-limit hits. Include time, account ID when known, and source address.",
            "Never record passwords, tokens, full card numbers or personal documents such as resume text. Restrict who can read logs because they still contain sensitive details.",
            "Log injection inserts text pretending to be another entry; line breaks can do this. Structured JSON uses named fields; escaping represents newlines without creating lines."
          ]
        },
        {
          "heading": "Notice trouble and respond",
          "points": [
            "The helper writes selected fields as JSON, keeping the visitor book's entries separate. Keep this structure through storage and display so fake entries stay harmless.",
            "Monitor patterns and alert on many failed sign-ins, bursts of 403 refusals, or a new admin. Keep protected logs long enough to investigate.",
            "After a suspected leak, contain access by disabling the affected account or key. Rotate secrets, meaning replace exposed credentials and revoke old ones.",
            "Preserve evidence and use logs to find what was reached; fix the hole and tell the people who must know. Document lessons and practice these steps beforehand."
          ]
        }
      ],
      "terms": [
        {
          "term": "security log",
          "meaning": "A security log records events that help detect and investigate misuse."
        },
        {
          "term": "log injection",
          "meaning": "Log injection makes untrusted text appear to be a separate or misleading log entry."
        },
        {
          "term": "escaping",
          "meaning": "Escaping represents special characters as text so they cannot change the surrounding format."
        },
        {
          "term": "rotate secrets",
          "meaning": "Rotating secrets replaces credentials and revokes the old values."
        }
      ],
      "examples": [
        {
          "title": "Keep a newline inside one JSON record",
          "language": "javascript",
          "environment": "node",
          "code": "const event = { accountId: 'user_a', reason: 'invalid\\nentry', password: 'fake_password_aaaa' };\n// Supports selected string fields; does not provide storage, retention or alerts.\nfunction logRecord(value) {\n  return JSON.stringify({ time: '2030-01-01T00:00:00Z', accountId: value.accountId, address: '192.0.2.1', reason: value.reason });\n}\nconsole.log(logRecord(event));",
          "walkthrough": [
            "Step 1: Store a sample event with a newline and an obviously fake password to demonstrate field selection.",
            "Step 2: State that this helper formats selected fields without implementing a complete logging system.",
            "Step 3: Define the log formatting helper.",
            "Step 4: Select safe fields and serialize them as JSON; omit the password and represent the newline with an escape sequence.",
            "Step 5: Print the formatted record as one physical line.",
            "Step 6: The output contains time, accountId, address and reason, with a literal backslash-n sequence and no password."
          ],
          "output": "{\"time\":\"2030-01-01T00:00:00Z\",\"accountId\":\"user_a\",\"address\":\"192.0.2.1\",\"reason\":\"invalid\\nentry\"}"
        }
      ],
      "keyPoints": [
        "Record security events with time, account ID when known, and source address.",
        "Select safe fields; exclude credentials and sensitive document contents.",
        "Use structured JSON with escaped control characters throughout the logging pipeline.",
        "Protect logs, monitor patterns and alert someone who can act.",
        "Contain access, rotate secrets, investigate, repair and notify the required people.",
        "Practice the response and document lessons after incidents."
      ],
      "commonMistakes": [
        "Logging entire request bodies that may contain passwords or documents.",
        "Decoding escaped newlines into unstructured text later in the logging pipeline.",
        "Collecting logs without alerts, access controls or a retention plan."
      ],
      "links": [
        {
          "title": "Logging Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Lists useful security events and explains how to keep sensitive data out."
        }
      ]
    },
    {
      "topicId": "ws-testing",
      "summary": "Security testing checks that forbidden actions fail as well as checking that valid actions succeed. Review and several kinds of tests catch different mistakes.",
      "explanation": [
        {
          "heading": "Check the locked doors",
          "points": [
            "Security testing resembles trying a locked door with the wrong key. Test only systems you own or have explicit permission to test.",
            "Review input validation, owner checks, secrets, output encoding, error messages and new dependencies. Output encoding means representing data safely for its destination format.",
            "Manually use two users: request the first user's record with the second user's token. Expect 403, meaning forbidden, or 404, meaning not found.",
            "Automate authorization, meaning permission checks, and validation with Jest and supertest. The helper checks ownership like the door; route tests must also verify real responses."
          ]
        },
        {
          "heading": "Combine checks and prioritize",
          "points": [
            "SAST is static analysis that reads code, such as CodeQL or eslint security plugins. DAST dynamically probes running software, such as OWASP ZAP.",
            "Add dependency scanning in CI, the automatic checks run for code changes. Header scanners inspect response metadata; passing scans cannot prove security.",
            "A threat model lists possible abuse: STRIDE means spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. These mean impersonation, alteration, denial of actions, exposure, disruption and gaining permissions.",
            "CVSS scores flaw severity: none 0; low 0.1–3.9; medium 4.0–6.9; high 7.0–8.9; critical 9.0–10.0. Fix the worst first, considering exposure and likely harm."
          ]
        }
      ],
      "terms": [
        {
          "term": "authorization",
          "meaning": "Authorization checks whether an identified user may perform a specific action."
        },
        {
          "term": "SAST",
          "meaning": "Static application security testing looks for weaknesses by reading code without running the service."
        },
        {
          "term": "DAST",
          "meaning": "Dynamic application security testing probes running software for weaknesses."
        },
        {
          "term": "CVSS",
          "meaning": "The Common Vulnerability Scoring System describes the severity of a security flaw."
        }
      ],
      "examples": [
        {
          "title": "Check ownership for two users",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst record = { id: 'record_a', ownerId: 'user_a' };\n// Supports one existing record and trusted user IDs; does not verify tokens or send requests.\nfunction readStatus(userId, item) {\n  return userId === item.ownerId ? 200 : 403;\n}\nassert.equal(readStatus('user_a', record), 200);\nassert.equal(readStatus('user_b', record), 403);\nconsole.log('owner allowed; other user denied');",
          "walkthrough": [
            "Step 1: Import strict assertions so a wrong decision stops execution instead of silently passing.",
            "Step 2: Store a record owned by the first user.",
            "Step 3: State that identities are already trusted and this example does not test token verification or HTTP routes.",
            "Step 4: Define a helper that computes the read permission result.",
            "Step 5: Return success for the owner and forbidden for any other user.",
            "Step 6: Check that the first user receives success.",
            "Step 7: Check that the second user receives forbidden for the same record.",
            "Step 8: Print the success message only after both assertions pass.",
            "Step 9: The output is owner allowed; other user denied."
          ],
          "output": "owner allowed; other user denied"
        }
      ],
      "keyPoints": [
        "Test allowed actions and forbidden actions using different users.",
        "Keep owner and permission checks on the server for every protected action.",
        "Automate authorization and invalid-input checks alongside manual review.",
        "Combine code analysis, running-service tests, dependency scans and header checks.",
        "Use severity, exposure and potential harm to prioritize fixes.",
        "Obtain permission before testing systems you do not own."
      ],
      "commonMistakes": [
        "Testing only that the owner can read a record.",
        "Treating a passing scanner report as proof that permission checks are correct.",
        "Testing a live external service without permission."
      ],
      "links": [
        {
          "title": "Secure Code Review Cheat Sheet",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/Secure_Code_Review_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Gives a practical checklist for spotting security mistakes during review."
        }
      ]
    }
  ];
