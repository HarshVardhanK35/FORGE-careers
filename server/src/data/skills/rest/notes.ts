// The REST topic notes (24 topics, in roadmap order): 14 deep notes and 10 light notes; 30 syntax forms.
// Written with Codex, then checked: every example was run with node four times and printed exactly the text of its note, every syntax form was parsed, every link was opened and every fact was read against the HTTP
// rules (RFC 9110 and 9111) and the Express 5 documentation. Two links and one point were corrected by hand. A correction is made here, in the data, with no change to the code.

import type { TopicNotes } from "../../content/types";

export const REST_NOTES: TopicNotes[] = [
    {
      "topicId": "rest-http-basics",
      "summary": "HTTP is the set of rules clients and servers use to exchange messages. Reading those messages helps you understand API calls.",
      "syntax": [
        {
          "title": "Read an address and its query",
          "language": "javascript",
          "code": "const address = new URL('https://example.test/orders?paid=true#details');\nconst paid = address.searchParams.get('paid');",
          "parts": [
            {
              "part": "new URL",
              "meaning": "Creates a structured address you can inspect."
            },
            {
              "part": "address.searchParams.get('paid')",
              "meaning": "Reads the paid query value, or null when it is absent."
            }
          ]
        },
        {
          "title": "HTTP text represented as JavaScript strings",
          "language": "javascript",
          "code": "const requestLine = 'GET /orders?paid=true HTTP/1.1';\nconst statusLine = 'HTTP/1.1 200 OK';\nconst header = 'Content-Type: application/json';",
          "parts": [
            {
              "part": "GET",
              "meaning": "Requests data from the target."
            },
            {
              "part": "/orders?paid=true",
              "meaning": "Contains the path and query sent to the server."
            },
            {
              "part": "200",
              "meaning": "Reports a successful result."
            },
            {
              "part": "Content-Type: application/json",
              "meaning": "Describes the message body as JSON."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "An exchange of messages",
          "points": [
            "A client asks for something; a server answers. HTTP, short for Hypertext Transfer Protocol, gives both sides shared rules for that exchange.",
            "Think of a restaurant order slip and its reply. A request is the question sent; a response is the answer returned.",
            "One request gets one final response. Informational responses can arrive before the final answer.",
            "Picture a text conversation first. HTTP/1.1 uses text message lines; HTTP/2 uses binary frames, small encoded pieces, with several exchanges sharing one connection."
          ]
        },
        {
          "heading": "Reading an address",
          "points": [
            "A URL is a web address. In https://example.test:8443/orders?paid=true#details, the scheme, https, chooses how to communicate with the server.",
            "The host, example.test, identifies the server address. The port, 8443, selects a listening service; omitted ports use the scheme’s default.",
            "The path, /orders, names the requested place. The query string, ?paid=true, adds named values that the server can read.",
            "The fragment, #details, identifies a place within the result for the client. It is never sent to the server as part of the request."
          ]
        },
        {
          "heading": "Reading the message",
          "points": [
            "An HTTP/1.1 request starts with a request line: method, target path with any query string, and version, such as GET /orders HTTP/1.1.",
            "The method says what the client wants to do. Headers are named message details; an optional body carries the actual data.",
            "A response starts with a status line, such as HTTP/1.1 200 OK. The status code is a number describing the result.",
            "Response headers follow, then an optional body. In the first example, the request details are the order slip and hello is the reply."
          ]
        },
        {
          "heading": "Headers you meet daily",
          "points": [
            "Content-Type names the body’s format, such as application/json. JSON means JavaScript Object Notation, a text format for values and objects.",
            "Accept names response formats the client wants. Content negotiation means choosing a format; 406 rejects unavailable response formats, while 415 rejects unsupported request formats.",
            "Authorization carries credentials, values used to prove access. User-Agent describes the calling software; neither header alone guarantees a trustworthy caller.",
            "Cache-Control sets storage and reuse rules described by RFC 9111, the HTTP caching specification. A cache stores earlier responses to avoid another download."
          ]
        },
        {
          "heading": "Addresses, cookies, and protection",
          "points": [
            "Location points to another address, often after creation or redirection. Set-Cookie asks a browser to store a small value called a cookie.",
            "HTTPS wraps HTTP inside TLS, Transport Layer Security, which encrypts messages during transport. Encryption hides their contents from people watching the connection.",
            "The examples use local HTTP to show message details. Use HTTPS when sending private information across untrusted networks.",
            "The second example reads the path and query with URL. Its printed request target excludes the fragment, even though the original address contains one."
          ]
        }
      ],
      "terms": [
        {
          "term": "request",
          "meaning": "A request is the message a client sends to ask a server for something."
        },
        {
          "term": "response",
          "meaning": "A response is the message a server sends back to a client."
        },
        {
          "term": "header",
          "meaning": "A header is a named detail carried beside the message body."
        },
        {
          "term": "URL",
          "meaning": "A URL is an address that identifies where a client wants to send a request."
        },
        {
          "term": "fragment",
          "meaning": "A fragment is the client-side part after # that is excluded from the request target."
        },
        {
          "term": "TLS",
          "meaning": "TLS protects messages during transport by encrypting them and checking the server’s identity."
        }
      ],
      "examples": [
        {
          "title": "See the request and reply",
          "language": "javascript",
          "environment": "node",
          "code": "import { createServer } from 'node:http';\nconst app = createServer((req, res) => {\n  console.log(`${req.method} ${req.url} HTTP/${req.httpVersion}`);\n  console.log(req.headers.accept);\n  res.setHeader('Content-Type', 'text/plain');\n  res.end('hello');\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst response = await fetch(`http://127.0.0.1:${server.address().port}/hello`, { headers: { Accept: 'text/plain' } });\nconsole.log(response.status, response.headers.get('content-type'), await response.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Load the HTTP server tool to inspect the incoming message directly.",
            "Step 2: Create a server that handles each incoming message.",
            "Step 3: Print the method, request target, and version as a request line.",
            "Step 4: Print the response format requested by Accept.",
            "Step 5: Describe the reply body as plain text.",
            "Step 6: Send the reply body and finish this response.",
            "Step 7: Ask the operating system for a free local port.",
            "Step 8: Wait until the server can receive the request.",
            "Step 9: Send a local request asking for plain text.",
            "Step 10: Print the status, declared format, and reply body.",
            "Step 11: Close the listener so the program finishes.",
            "Step 12: Output is exactly:\nGET /hello HTTP/1.1\ntext/plain\n200 text/plain hello"
          ],
          "output": "GET /hello HTTP/1.1\ntext/plain\n200 text/plain hello"
        },
        {
          "title": "Read a URL and send its query",
          "language": "javascript",
          "environment": "node",
          "code": "import { createServer } from 'node:http';\nconst app = createServer((req, res) => {\n  const incoming = new URL(req.url, 'http://local.test');\n  console.log(req.url);\n  res.setHeader('Content-Type', 'application/json');\n  res.end(JSON.stringify({ path: incoming.pathname, paid: incoming.searchParams.get('paid') }));\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst address = new URL(`http://127.0.0.1:${server.address().port}/orders?paid=true#details`);\nconsole.log(address.protocol, address.hostname, Boolean(address.port), address.pathname, address.search, address.hash);\nconst response = await fetch(address, { headers: { Accept: 'application/json' } });\nconsole.log(response.status, await response.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Load the server tool to inspect the address that actually arrives.",
            "Step 2: Create the receiver for the local request.",
            "Step 3: Supply a base address because the incoming target contains only a path and query.",
            "Step 4: Show the received request target, which excludes the fragment.",
            "Step 5: Declare that the reply body contains JSON.",
            "Step 6: Return the path and the paid query value as JSON.",
            "Step 7: Start listening on an available port.",
            "Step 8: Wait for the local listener to be ready.",
            "Step 9: Build a URL containing a query and a client-side fragment.",
            "Step 10: Print the scheme, host, presence of a port, path, query, and fragment without printing the changing port.",
            "Step 11: Send the address; fetch leaves its fragment out of the HTTP request.",
            "Step 12: Print the result and the JSON text returned by the server.",
            "Step 13: Close the server after reading its response.",
            "Step 14: Output is exactly:\nhttp: 127.0.0.1 true /orders ?paid=true #details\n/orders?paid=true\n200 {\"path\":\"/orders\",\"paid\":\"true\"}"
          ],
          "output": "http: 127.0.0.1 true /orders ?paid=true #details\n/orders?paid=true\n200 {\"path\":\"/orders\",\"paid\":\"true\"}"
        }
      ],
      "keyPoints": [
        "A request asks; a response answers with a status, headers, and sometimes a body.",
        "Only HTTP/1.1 has the text start lines shown here.",
        "A URL fragment stays with the client.",
        "Accept describes wanted response formats; Content-Type describes the body being sent.",
        "HTTPS protects HTTP messages during transport."
      ],
      "commonMistakes": [
        "Sending a fragment when expecting the server to use it as a filter causes missing input.",
        "Treating Accept and Content-Type as interchangeable confuses requested and supplied formats.",
        "Assuming every response contains JSON makes empty or text responses fail when parsed."
      ],
      "links": [
        {
          "title": "An introduction to HTTP: everything you need to know",
          "url": "https://www.freecodecamp.org/news/http-and-everything-you-need-to-know-about-it/",
          "kind": "article",
          "language": "English",
          "why": "Walks through addresses, request lines, headers, and replies using small examples."
        }
      ]
    },
    {
      "topicId": "rest-principles-resources",
      "summary": "REST is a style for designing communication around resources. Its rules help clients and servers work independently and exchange understandable messages.",
      "explanation": [
        {
          "heading": "Start with things",
          "points": [
            "Think of a library with numbered shelves. A resource is a thing an API exposes, such as an order, identified by a URL.",
            "API means application programming interface: the agreed way programs talk. The address /orders/7 identifies one order; /orders identifies the collection of orders.",
            "A representation is the data sent for a resource, usually JSON. The stored order and its JSON description are related, but different things.",
            "The first example returns one order’s description from /orders/7, including its identifier and current state. Like a shelf number, that address identifies the thing without describing an action to perform."
          ]
        },
        {
          "heading": "Rules for the whole design",
          "points": [
            "REST means Representational State Transfer, an architectural style described by Roy Fielding. An architectural style is a set of rules for arranging communicating parts.",
            "A constraint is a rule the design must follow. Client and server separation keeps user interaction on one side and resource handling on the other.",
            "The client can change its screens while the server changes its storage. Both still need to honor their shared message rules and agreed resource meanings.",
            "The main constraints include stateless communication, cacheable responses, a uniform interface, and a layered system. Optional code on demand lets servers supply executable client code."
          ]
        },
        {
          "heading": "Each request stands alone",
          "points": [
            "Stateless means each request carries the information needed to understand it without earlier client requests. The server does not remember the client’s previous conversation steps.",
            "A token is a credential string sent with a request. A client using tokens sends one with every protected request, usually through Authorization.",
            "Stateless does not mean the server forgets orders or users. It can store resource data and check access rules while keeping requests independent.",
            "Any server copy with access to the needed data can answer, even when a different copy handled the previous request. The second example sends a demonstration credential with each request instead of remembering a login."
          ]
        },
        {
          "heading": "Shared rules and intermediate steps",
          "points": [
            "Cacheable means a response declares whether reuse is allowed. Reusing an allowed stored response saves work without asking the server for the same data again.",
            "A uniform interface means clients use consistent ways to identify resources and exchange descriptions. HTTP methods and clear message details provide shared building blocks.",
            "Strict REST also uses messages that explain how to interpret themselves and links that guide possible next steps. A JSON body alone cannot establish those properties.",
            "A layered system lets a request pass through intermediate services without exposing every internal step. A client talks to its immediate server through the same interface."
          ]
        },
        {
          "heading": "What people mean by RESTful",
          "points": [
            "People often say REST API or RESTful for JSON over HTTP with sensible resource URLs and methods. That everyday label does not prove strict REST compliance.",
            "The Richardson maturity model groups HTTP API designs into four levels. It is a teaching model, rather than a complete test of every REST constraint.",
            "Level 0 sends different operations to one endpoint, a request address. Level 1 gives separate resources their own addresses while operations may still share one method.",
            "Level 2 uses HTTP methods and status codes meaningfully. Level 3 adds guiding response links: hypermedia, also called HATEOAS, means discovering next actions through returned controls."
          ]
        },
        {
          "heading": "Repair action-style addresses",
          "points": [
            "A route such as POST /getUser mixes the action into the address. Using POST for every operation makes ordinary HTTP behavior harder to understand and reuse.",
            "Prefer GET /users/7 for reading and DELETE /orders/7 for removal. Keep the address focused on the resource and let the method express the operation.",
            "The third example places a POST /getUser route beside GET /users/7. Both return the same description, but the second communicates a read through HTTP’s method.",
            "Useful process endpoints can still exist, such as POST /orders/7/cancellation. Choose a meaningful resource design; changing route names alone does not satisfy every REST constraint."
          ]
        }
      ],
      "terms": [
        {
          "term": "resource",
          "meaning": "A resource is a thing exposed by an API and identified by an address."
        },
        {
          "term": "representation",
          "meaning": "A representation is the data sent to describe a resource."
        },
        {
          "term": "constraint",
          "meaning": "A constraint is a rule that a design must follow."
        },
        {
          "term": "stateless",
          "meaning": "Stateless communication makes every request understandable without remembering the client’s earlier requests."
        },
        {
          "term": "uniform interface",
          "meaning": "A uniform interface provides shared ways to identify resources and exchange understandable messages."
        },
        {
          "term": "hypermedia",
          "meaning": "Hypermedia provides links or controls in responses to guide the client’s next actions."
        }
      ],
      "examples": [
        {
          "title": "Read one resource",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.get('/orders/7', (req, res) => res.json({ id: 7, state: 'open' }));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst response = await fetch(`http://127.0.0.1:${server.address().port}/orders/7`);\nconsole.log(response.status, await response.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express for the resource routes.",
            "Step 2: Create the API server.",
            "Step 3: Expose one order at its resource address and send a JSON representation.",
            "Step 4: Start the local API on a free port.",
            "Step 5: Wait until the API is ready.",
            "Step 6: Read the resource by its address.",
            "Step 7: Print the successful result and representation.",
            "Step 8: Close the local listener.",
            "Step 9: Output is exactly:\n200 {\"id\":7,\"state\":\"open\"}"
          ],
          "output": "200 {\"id\":7,\"state\":\"open\"}"
        },
        {
          "title": "Send credentials on every request",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.get('/orders/7', (req, res) => {\n  if (req.get('Authorization') !== 'Bearer demo') return res.set('WWW-Authenticate', 'Bearer').status(401).json({ error: 'credential required' });\n  res.set('Cache-Control', 'no-store').json({ id: 7, links: { self: '/orders/7' } });\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nfor (const headers of [{ Authorization: 'Bearer demo' }, {}, { Authorization: 'Bearer demo' }]) {\n  const response = await fetch(`${base}/orders/7`, { headers });\n  console.log(response.status, await response.text());\n}\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express to build a protected resource example.",
            "Step 2: Create the API server.",
            "Step 3: Expose the order resource through a read route.",
            "Step 4: Require a demonstration credential in this request; this literal check is only a teaching shortcut.",
            "Step 5: Return a resource link and forbid storing this protected response.",
            "Step 6: Start the API on a free port.",
            "Step 7: Wait until local requests can be handled.",
            "Step 8: Build the API address for the local calls.",
            "Step 9: Try a credential, omit it, and then send it again to show request independence.",
            "Step 10: Send the chosen headers with this individual request.",
            "Step 11: Print whether this request supplied enough information to receive the resource.",
            "Step 12: Close the server after all responses are read.",
            "Step 13: Output is exactly:\n200 {\"id\":7,\"links\":{\"self\":\"/orders/7\"}}\n401 {\"error\":\"credential required\"}\n200 {\"id\":7,\"links\":{\"self\":\"/orders/7\"}}"
          ],
          "output": "200 {\"id\":7,\"links\":{\"self\":\"/orders/7\"}}\n401 {\"error\":\"credential required\"}\n200 {\"id\":7,\"links\":{\"self\":\"/orders/7\"}}"
        },
        {
          "title": "Replace an action URL with a resource URL",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\nconst user = { id: 7, role: 'reader' };\napp.post('/getUser', (req, res) => res.json(user));\napp.get('/users/7', (req, res) => res.json(user));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst before = await fetch(`${base}/getUser`, { method: 'POST' });\nconsole.log('before', before.status, await before.text());\nconst after = await fetch(`${base}/users/7`);\nconsole.log('after', after.status, await after.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express for the before-and-after routes.",
            "Step 2: Create one server containing both designs.",
            "Step 3: Keep one resource description to make the two results comparable.",
            "Step 4: Show the design mistake: the URL names an action and POST hides that this is a read.",
            "Step 5: Fix the design by identifying the user in the URL and using GET for reading.",
            "Step 6: Start both routes on one local free port.",
            "Step 7: Wait for the server to become ready.",
            "Step 8: Build the local base address.",
            "Step 9: Call the action-style read route.",
            "Step 10: Print the representation from the problematic design.",
            "Step 11: Call the corrected resource route through GET.",
            "Step 12: Show that the clearer HTTP design returns the same representation.",
            "Step 13: Close the server after comparing the routes.",
            "Step 14: Output is exactly:\nbefore 200 {\"id\":7,\"role\":\"reader\"}\nafter 200 {\"id\":7,\"role\":\"reader\"}"
          ],
          "output": "before 200 {\"id\":7,\"role\":\"reader\"}\nafter 200 {\"id\":7,\"role\":\"reader\"}"
        }
      ],
      "keyPoints": [
        "REST is a style with constraints, not a requirement to use JSON.",
        "Resource URLs identify things; representations describe those things.",
        "Stateless requests carry their own context and credentials.",
        "Servers can store resource data while requests remain stateless.",
        "Strict REST includes response controls that guide next actions.",
        "Resource names alone do not establish REST compliance."
      ],
      "commonMistakes": [
        "Keeping a hidden current user from an earlier request makes later requests depend on client conversation history.",
        "Calling every JSON endpoint strictly RESTful ignores the other constraints.",
        "Using POST for all reads and removals hides operations that HTTP methods already express."
      ],
      "links": [
        {
          "title": "How to Use REST APIs – A Complete Beginner’s Guide",
          "url": "https://www.freecodecamp.org/news/how-to-use-rest-api/",
          "kind": "article",
          "language": "English",
          "why": "Introduces resources and REST constraints before discussing practical use."
        }
      ]
    },
    {
      "topicId": "rest-methods",
      "summary": "HTTP methods describe the operation a client requests. Their safety and repeat behavior help you choose routes and handle uncertain results.",
      "syntax": [
        {
          "title": "Match resource methods to handlers",
          "language": "javascript",
          "code": "app.get('/orders/:id', readOrder);\napp.put('/orders/:id', replaceOrder);\napp.patch('/orders/:id', changeOrder);\napp.delete('/orders/:id', removeOrder);",
          "parts": [
            {
              "part": "app.get",
              "meaning": "Selects the read handler."
            },
            {
              "part": "app.put",
              "meaning": "Selects the handler that replaces writable resource state."
            },
            {
              "part": "app.patch",
              "meaning": "Selects the handler that applies a partial change."
            },
            {
              "part": "app.delete",
              "meaning": "Selects the removal handler."
            },
            {
              "part": "'/orders/:id'",
              "meaning": "Identifies one order using its path value."
            }
          ]
        },
        {
          "title": "Send a complete replacement",
          "language": "javascript",
          "code": "const response = await fetch(orderUrl, {\n  method: 'PUT',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify(order)\n});",
          "parts": [
            {
              "part": "method: 'PUT'",
              "meaning": "Requests replacement of the resource at orderUrl."
            },
            {
              "part": "'Content-Type': 'application/json'",
              "meaning": "Declares the format of the replacement body."
            },
            {
              "part": "JSON.stringify(order)",
              "meaning": "Turns the writable resource description into JSON text."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Choose the operation",
          "points": [
            "Think of reading a library catalogue versus borrowing a book. Reading should leave the records alone; borrowing changes what is available for the next visitor.",
            "GET asks for a resource representation and must never request a data change. Browsers, crawlers, and caches may issue reads without a deliberate user action.",
            "POST asks a resource to process supplied data. Common uses include creating an order in a collection or starting a process such as producing a report.",
            "The method describes the requested operation, following RFC 9110, the HTTP meaning specification. GET /deleteOrder remains a dangerous design even when its name warns that deletion happens."
          ]
        },
        {
          "heading": "Safe calls leave business data alone",
          "points": [
            "Safe means the requested operation does not change resource data. GET, HEAD, and OPTIONS are safe; clients can use them without asking for business changes.",
            "Servers can still write access logs during safe calls to record which addresses were requested. Safety concerns the effect the client requests, rather than every internal action taken while answering.",
            "HEAD asks for the information GET would return, without a response body. It can check availability or inspect headers without downloading the resource’s content.",
            "OPTIONS asks about communication choices for the target resource, often including supported methods. It does not itself grant permission to perform the listed operations."
          ]
        },
        {
          "heading": "Repeating a request",
          "points": [
            "Idempotent means repeating an identical request has the same intended effect as making it once. This concerns server state, not identical response bodies or codes.",
            "GET, HEAD, OPTIONS, PUT, and DELETE are idempotent. POST has no such guarantee, so repeating a successful creation request may create another order.",
            "A retry means sending a request again after an uncertain result, such as a connection closing before the reply arrives. A lost response does not prove the original request failed to change the server.",
            "The first example sends DELETE twice and counts completed removals. Its responses differ, but the order stays absent and the removal count remains one."
          ]
        },
        {
          "heading": "Replace or change a part",
          "points": [
            "PUT asks to replace the target resource’s whole writable representation. The client chooses the target address; PUT can also create it when the API permits.",
            "A replacement gives the desired complete writable state. Fields controlled by the server need not be writable, but omitted client fields need a documented meaning.",
            "PATCH asks to apply a partial update, meaning a change to selected parts. Its request format defines whether values replace fields or describe operations.",
            "PATCH may or may not be idempotent: setting quantity to three repeats safely, while adding one changes it again. The second example compares both behaviors."
          ]
        },
        {
          "heading": "Reply according to what happened",
          "points": [
            "A completed DELETE can return 200 with a result body or 204 without one. A later identical DELETE may return 404 because the resource is gone.",
            "The intended effect still matches: the resource is absent. Do not conclude that DELETE stopped being idempotent just because the second response reports something different.",
            "405 Method Not Allowed means the server recognizes the method but disallows it for that resource. Its Allow header must list currently supported methods.",
            "Allow is a response header naming available methods, such as GET, HEAD. Define method rejection deliberately; an unmatched route may otherwise produce 404 instead."
          ]
        },
        {
          "heading": "Repair unsafe reading and uncertain creation",
          "points": [
            "The third example shows the bug directly: GET removes an order. The repair makes GET read only and moves the removal to a DELETE route.",
            "Like the catalogue comparison, looking should not borrow or remove anything. The fixed read leaves the order present until the client explicitly requests its removal.",
            "For duplicate POST creation, consider a client-chosen address with PUT when replacement fits. Another option is a saved request identifier that recognizes repeated creation attempts.",
            "That identifier needs shared storage and careful handling of simultaneous calls. A method name alone cannot prevent duplicate side effects when the implementation violates its meaning."
          ]
        }
      ],
      "terms": [
        {
          "term": "safe",
          "meaning": "A safe method does not request a change to resource data."
        },
        {
          "term": "idempotent",
          "meaning": "An idempotent method has the same intended effect when an identical request is repeated."
        },
        {
          "term": "retry",
          "meaning": "A retry is another attempt to send a request after an uncertain or failed result."
        },
        {
          "term": "replacement",
          "meaning": "A replacement supplies the intended complete writable state of a resource."
        },
        {
          "term": "partial update",
          "meaning": "A partial update changes selected parts of a resource."
        },
        {
          "term": "Allow",
          "meaning": "Allow is the response header that lists the methods currently supported by a resource."
        }
      ],
      "examples": [
        {
          "title": "Delete twice, remove once",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\nlet present = true, removals = 0;\napp.delete('/orders/7', (req, res) => { if (!present) return res.sendStatus(404); present = false; removals++; res.status(204).end(); });\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nfor (let attempt = 0; attempt < 2; attempt++) {\n  const response = await fetch(`http://127.0.0.1:${server.address().port}/orders/7`, { method: 'DELETE' });\n  await response.text();\n  console.log(response.status, 'removals', removals);\n}\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express for the repeated-delete demonstration.",
            "Step 2: Create the server.",
            "Step 3: Track resource presence and count actual removals separately.",
            "Step 4: Remove the order once; subsequent requests report absence without another removal.",
            "Step 5: Start the local API on an available port.",
            "Step 6: Wait for the API to accept calls.",
            "Step 7: Repeat the identical DELETE request twice in a known order.",
            "Step 8: Request the same removal on each attempt.",
            "Step 9: Consume either the empty success body or the not-found message.",
            "Step 10: Compare different responses with the unchanged removal count.",
            "Step 11: Close the API listener.",
            "Step 12: Output is exactly:\n204 removals 1\n404 removals 1"
          ],
          "output": "204 removals 1\n404 removals 1"
        },
        {
          "title": "Compare replacement, increment, and creation",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.use(express.json());\nlet order = { quantity: 1, note: 'gift' }, creations = 0;\napp.put('/orders/7', (req, res) => { order = { quantity: req.body.quantity }; res.json(order); });\napp.patch('/orders/7', (req, res) => { order.quantity += req.body.add; res.json(order); });\napp.post('/orders', (req, res) => { creations++; res.status(201).location(`/orders/${creations + 7}`).json({ creations }); });\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nfor (const [method, path, body] of [['PUT', '/orders/7', { quantity: 3 }], ['PATCH', '/orders/7', { add: 1 }], ['POST', '/orders', {}]]) {\n  for (let attempt = 0; attempt < 2; attempt++) {\n    const response = await fetch(base + path, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });\n    console.log(method, response.status, await response.text());\n  }\n}\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express for comparing effects of repeated methods.",
            "Step 2: Create the comparison server.",
            "Step 3: Read the JSON values supplied to PUT and PATCH.",
            "Step 4: Start with an order containing an extra writable field and a creation counter.",
            "Step 5: Replace the writable description; the omitted note disappears under this API’s rules.",
            "Step 6: Define a partial change that adds to quantity and therefore is not idempotent.",
            "Step 7: Create a distinct resource on every POST to expose duplicate creation on repetition.",
            "Step 8: Start the server on a free local port.",
            "Step 9: Wait until calls can be handled.",
            "Step 10: Build the local address used for the comparison.",
            "Step 11: Choose replacement, increment, and creation requests with fixed inputs.",
            "Step 12: Repeat each chosen request twice before trying the next method.",
            "Step 13: Send the selected method and JSON description or change.",
            "Step 14: Print the resulting state or creation count after each attempt.",
            "Step 15: Close the server after the comparison.",
            "Step 16: Output is exactly:\nPUT 200 {\"quantity\":3}\nPUT 200 {\"quantity\":3}\nPATCH 200 {\"quantity\":4}\nPATCH 200 {\"quantity\":5}\nPOST 201 {\"creations\":1}\nPOST 201 {\"creations\":2}"
          ],
          "output": "PUT 200 {\"quantity\":3}\nPUT 200 {\"quantity\":3}\nPATCH 200 {\"quantity\":4}\nPATCH 200 {\"quantity\":5}\nPOST 201 {\"creations\":1}\nPOST 201 {\"creations\":2}"
        },
        {
          "title": "Fix deletion through GET",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\nlet present = true;\napp.get('/deleteOrder', (req, res) => { present = false; res.json({ present }); });\napp.get('/orders/7', (req, res) => res.json({ present }));\napp.delete('/orders/7', (req, res) => { present = false; res.status(204).end(); });\napp.all('/orders/7', (req, res) => res.set('Allow', 'GET, HEAD, DELETE').status(405).end());\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst buggy = await fetch(`${base}/deleteOrder`);\nconsole.log('bug', buggy.status, await buggy.text());\npresent = true;\nconst read = await fetch(`${base}/orders/7`);\nconsole.log('read', read.status, await read.text());\nconst removed = await fetch(`${base}/orders/7`, { method: 'DELETE' });\nconsole.log('delete', removed.status, await removed.text(), 'present', present);\nconst refused = await fetch(`${base}/orders/7`, { method: 'POST' });\nconsole.log('refused', refused.status, refused.headers.get('allow'));\nawait refused.text();\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express for the bug and its repair.",
            "Step 2: Create the server containing both behaviors.",
            "Step 3: Track whether the demonstration order exists.",
            "Step 4: Show the bug: an ordinary read request removes resource data.",
            "Step 5: Make the corrected GET inspect state without changing it.",
            "Step 6: Move the requested removal to DELETE.",
            "Step 7: Reject other recognized methods and list the supported ones.",
            "Step 8: Start the demonstration on a local free port.",
            "Step 9: Wait for the local API to become ready.",
            "Step 10: Build the address shared by the test requests.",
            "Step 11: Trigger the unsafe GET behavior once.",
            "Step 12: Show that a read removed the order.",
            "Step 13: Restore the starting state so the repaired routes have a fair comparison.",
            "Step 14: Read through the corrected route.",
            "Step 15: Show that the fixed GET leaves the order present.",
            "Step 16: Request removal explicitly through DELETE.",
            "Step 17: Print the empty deletion result and the changed resource state.",
            "Step 18: Try a recognized method that this resource does not allow.",
            "Step 19: Print the refusal and the list of allowed methods.",
            "Step 20: Consume the final response before shutting down.",
            "Step 21: Close the server after checking the repair.",
            "Step 22: Output is exactly:\nbug 200 {\"present\":false}\nread 200 {\"present\":true}\ndelete 204  present false\nrefused 405 GET, HEAD, DELETE"
          ],
          "output": "bug 200 {\"present\":false}\nread 200 {\"present\":true}\ndelete 204  present false\nrefused 405 GET, HEAD, DELETE"
        }
      ],
      "keyPoints": [
        "GET, HEAD, and OPTIONS are safe and idempotent.",
        "PUT and DELETE are idempotent but request changes.",
        "POST has no built-in idempotency guarantee.",
        "PATCH repeat behavior depends on the change being applied.",
        "Idempotency describes intended effects, not identical replies.",
        "405 responses must include Allow."
      ],
      "commonMistakes": [
        "Deleting through GET lets an ordinary automated read destroy data.",
        "Treating PATCH increments as idempotent makes retries change values twice.",
        "Retrying POST creation without a duplicate prevention design can create multiple orders.",
        "Counting different DELETE status codes as different intended effects confuses replies with resource state."
      ],
      "links": [
        {
          "title": "HTTP methods (REST API Tutorial)",
          "url": "https://restfulapi.net/http-methods/",
          "kind": "article",
          "language": "English",
          "why": "Explains GET, POST, PUT, PATCH and DELETE, and which are safe and idempotent."
        }
      ]
    },
    {
      "topicId": "rest-status-codes",
      "summary": "A status code tells clients how a request ended. Choose a code that matches the result, then use the body for useful detail.",
      "explanation": [
        {
          "heading": "Read the result first",
          "points": [
            "Think of a delivery receipt with a result stamp. Machines read the status before interpreting the explanation.",
            "A status family is selected by the first digit. 1xx gives information; 2xx reports success; 3xx covers redirection and related handling.",
            "4xx reports a perceived client error, including invalid requests or refused access. 5xx reports that the server failed to fulfill the request.",
            "Never return 200 with an error hidden in the body. An error status lets clients react without reading prose."
          ]
        },
        {
          "heading": "Successful and redirected requests",
          "points": [
            "200 means success with the result appropriate to the method. 201 means resources were created; include Location pointing to the new resource.",
            "202 means accepted for processing, with completion pending. Return progress details when useful; acceptance does not promise eventual success.",
            "204 means success without a body. The first example prints its empty body’s length instead of parsing JSON.",
            "301 means a permanent move; 302 means a temporary redirect. 304 tells a conditional GET or HEAD caller to reuse its stored representation."
          ]
        },
        {
          "heading": "Explain client problems",
          "points": [
            "400 covers invalid requests, including broken JSON. 415 rejects unsupported content formats; 422 covers understood, correctly formed content whose instructions cannot be processed.",
            "Authentication checks who the caller is; 401 means valid credentials are missing. Include WWW-Authenticate, a header describing the required authentication challenge.",
            "Authorization checks what a caller may do; 403 means refusal. 404 means no current representation was found, or its existence is being hidden.",
            "405 rejects a method and requires Allow. 409 reports a conflict with current resource state, such as a duplicate; 429 reports too many requests."
          ]
        },
        {
          "heading": "Server problems and useful details",
          "points": [
            "500 means an unexpected server failure, such as a bug. 503 means temporary inability to serve requests, often during overload or maintenance.",
            "A gateway forwards requests to another server; 502 means it received an invalid upstream response. An unavailable dependency can justify 503 instead.",
            "A dependency is a service needed to finish the request. Describe next steps without returning credentials or internal failure details.",
            "The second example pairs 201 and Location with a representation. Rejected inputs receive error codes and bodies explaining needed corrections."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Choose 400 for malformed input; use 422 for correctly formed content failing validation, checks against accepted values. Apply the distinction consistently.",
            "Use 401 for missing valid credentials, 403 for refusal, or 404 to hide existence. Use 410 when removal is known to be permanent.",
            "Choose 200 when returning a result body; choose 204 when none is needed. Use 404 when absence is unknown or permanence is uncertain.",
            "Choose 500 for unexpected failures and 503 for temporary unavailability. Interview rule: match the HTTP meaning first, then explain the specific outcome."
          ]
        }
      ],
      "terms": [
        {
          "term": "status family",
          "meaning": "A status family groups codes by their first digit."
        },
        {
          "term": "authentication",
          "meaning": "Authentication checks the caller’s identity using supplied credentials."
        },
        {
          "term": "authorization",
          "meaning": "Authorization checks which actions a caller is permitted to perform."
        },
        {
          "term": "conflict",
          "meaning": "A conflict is a request that cannot be completed because of the resource’s current state."
        },
        {
          "term": "validation",
          "meaning": "Validation checks whether input meets the accepted rules."
        },
        {
          "term": "gateway",
          "meaning": "A gateway is a server that forwards a request to another server."
        }
      ],
      "examples": [
        {
          "title": "A success with no body",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.delete('/orders/7', (req, res) => res.status(204).end());\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst response = await fetch(`http://127.0.0.1:${server.address().port}/orders/7`, { method: 'DELETE' });\nconsole.log(response.status, 'body length', (await response.text()).length);\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express for the empty-success example.",
            "Step 2: Create the local server.",
            "Step 3: Report completed removal without sending a response body.",
            "Step 4: Start the API on a free local port.",
            "Step 5: Wait until the listener is ready.",
            "Step 6: Request removal and keep its response for inspection.",
            "Step 7: Print the 204 code and verify that its body contains zero characters.",
            "Step 8: Close the local server.",
            "Step 9: Output is exactly:\n204 body length 0"
          ],
          "output": "204 body length 0"
        },
        {
          "title": "Choose creation, input, and conflict codes",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.use(express.json());\nconst orders = new Set();\napp.post('/orders', (req, res) => {\n  if (!req.is('application/json')) return res.status(415).json({ error: 'send JSON' });\n  if (!Number.isInteger(req.body?.id) || req.body.id < 1) return res.status(422).json({ error: 'id must be a positive integer' });\n  if (orders.has(req.body.id)) return res.status(409).json({ error: 'order already exists' });\n  orders.add(req.body.id);\n  res.location(`/orders/${req.body.id}`).status(201).json({ id: req.body.id });\n});\napp.use((error, req, res, next) => { if (error.type === 'entity.parse.failed') return res.status(400).json({ error: 'invalid JSON' }); next(error); });\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst url = `http://127.0.0.1:${server.address().port}/orders`;\nfor (const [type, body] of [['application/json', '{'], ['text/plain', 'hello'], ['application/json', '{}'], ['application/json', '{\"id\":7}'], ['application/json', '{\"id\":7}']]) {\n  const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': type }, body });\n  console.log(response.status, response.headers.get('location') ?? '-', await response.text());\n}\nserver.close();",
          "walkthrough": [
            "Step 1: Load Express for status choices on order creation.",
            "Step 2: Create the API server.",
            "Step 3: Parse JSON requests so malformed content can be rejected separately.",
            "Step 4: Track created order identifiers to detect a state conflict.",
            "Step 5: Handle creation requests for the order collection.",
            "Step 6: Reject a request body format the route does not support.",
            "Step 7: Reject correctly formed JSON whose identifier fails the input rules.",
            "Step 8: Report a conflict when the requested identifier is already in use.",
            "Step 9: Record the new identifier after all checks succeed.",
            "Step 10: Report creation, identify the new resource, and return its representation.",
            "Step 11: Map broken JSON to 400 while passing unrelated failures to normal error handling.",
            "Step 12: Start the server on a free local port.",
            "Step 13: Wait for incoming calls to be accepted.",
            "Step 14: Build the collection address used by each request.",
            "Step 15: Try malformed content, unsupported format, invalid fields, successful creation, and then a duplicate.",
            "Step 16: Send each request with its chosen body format.",
            "Step 17: Print the machine-readable result, any created address, and the explanation or resource.",
            "Step 18: Close the server after consuming every reply.",
            "Step 19: Output is exactly:\n400 - {\"error\":\"invalid JSON\"}\n415 - {\"error\":\"send JSON\"}\n422 - {\"error\":\"id must be a positive integer\"}\n201 /orders/7 {\"id\":7}\n409 - {\"error\":\"order already exists\"}"
          ],
          "output": "400 - {\"error\":\"invalid JSON\"}\n415 - {\"error\":\"send JSON\"}\n422 - {\"error\":\"id must be a positive integer\"}\n201 /orders/7 {\"id\":7}\n409 - {\"error\":\"order already exists\"}"
        }
      ],
      "keyPoints": [
        "Use the status for machine behavior and the body for detail.",
        "201 identifies successful creation; include Location.",
        "202 reports acceptance before processing finishes.",
        "204 and 304 have no response content.",
        "401 requires an authentication challenge; 403 means refusal.",
        "Choose error codes according to their HTTP meaning."
      ],
      "commonMistakes": [
        "Returning 200 for failures prevents clients from recognizing errors through status codes.",
        "Sending JSON with 204 contradicts its no-content meaning.",
        "Using 401 for every permission refusal confuses identity checks with access rules.",
        "Calling every dependency problem 502 ignores the specific requirement for an invalid upstream response."
      ],
      "links": [
        {
          "title": "HTTP status codes (REST API Tutorial)",
          "url": "https://restfulapi.net/http-status-codes/",
          "kind": "article",
          "language": "English",
          "why": "Lists the status codes an API uses and when to choose each."
        }
      ]
    },
    {
      "topicId": "rest-http2-tls",
      "summary": "HTTP versions change how requests travel. TLS protects the connection, while REST methods and resource design keep the same meaning.",
      "syntax": [
        {
          "title": "An HTTPS address and the HSTS response header",
          "language": "javascript",
          "code": "const address = \"https://api.example/items\";\nconst policy = \"Strict-Transport-Security: max-age=86400\";",
          "parts": [
            {
              "part": "https://",
              "meaning": "This address asks for protected HTTP communication."
            },
            {
              "part": "api.example",
              "meaning": "This is a fake server name for study."
            },
            {
              "part": "Strict-Transport-Security",
              "meaning": "This response header tells browsers to require HTTPS for this host."
            },
            {
              "part": "max-age=86400",
              "meaning": "This example policy lasts for 86400 seconds after receipt over a valid secure connection."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "How requests travel",
          "points": [
            "Think of requests as shoppers sharing checkout lanes. Ordinary HTTP/1.1 handles one exchange at a time per connection, so browsers open several connections.",
            "Pipelining can send requests ahead, but replies stay ordered: head-of-line blocking means one slow reply delays later replies.",
            "HTTP/2 multiplexes, meaning interleaves requests on one connection, and uses HPACK, a header compression format. Browsers normally use it over TLS.",
            "HTTP/3 uses QUIC, which carries separate reliable streams over UDP, a packet delivery protocol. TCP orders connection bytes; HTTP/3 avoids its blocking between streams."
          ]
        },
        {
          "heading": "How the connection stays safe",
          "points": [
            "Transport Layer Security (TLS) encrypts messages, checks server identity, and protects integrity, meaning changes are detected. HTTPS is HTTP over TLS; QUIC integrates TLS.",
            "During a handshake, peers say hello and agree keys; the client checks the certificate, a server identity document. Trusted authorities sign certificates; servers prove ownership.",
            "HSTS tells browsers to require HTTPS. A reverse proxy, a server forwarding requests, or hosting platform usually ends the TLS connection.",
            "Methods, status codes, and header meanings stay consistent, so REST design stays the same. The example counts checkout lanes, without simulating speed or encryption."
          ]
        }
      ],
      "terms": [
        {
          "term": "head-of-line blocking",
          "meaning": "Earlier unfinished work holds up later work sharing an ordered path."
        },
        {
          "term": "multiplexing",
          "meaning": "Several exchanges share one connection by interleaving their data."
        },
        {
          "term": "QUIC",
          "meaning": "QUIC carries reliable streams over UDP and integrates TLS protection."
        },
        {
          "term": "TLS",
          "meaning": "TLS protects communication and helps verify the server identity."
        }
      ],
      "examples": [
        {
          "title": "Count shared checkout lanes",
          "language": "javascript",
          "environment": "node",
          "code": "// Models request grouping only; no pipelining, packet loss, timing, or TLS.\nfunction group(requests, connections) {\n  return Array.from({ length: connections }, (_, lane) => requests.filter((_, i) => i % connections === lane));\n}\nconst requests = [\"a\", \"b\", \"c\"];\nconsole.log(\"HTTP/1.1 example lanes:\", JSON.stringify(group(requests, 3)));\nconsole.log(\"HTTP/2 or HTTP/3 shared lane:\", JSON.stringify(group(requests, 1)));",
          "walkthrough": [
            "Step 1: The comment limits this model to grouping requests, so its output makes no speed or security claim.",
            "Step 2: Define group to place fixed request names into a chosen number of connections.",
            "Step 3: Build each lane and keep request indexes whose remainder selects that lane.",
            "Step 4: Create three fake request names so both arrangements receive the same input.",
            "Step 5: Print three connections as one possible HTTP/1.1 arrangement; three is a teaching choice, not a browser limit.",
            "Step 6: Print one connection to illustrate sharing in HTTP/2 and HTTP/3.",
            "Step 7: The output is exactly \"HTTP/1.1 example lanes: [[\\\"a\\\"],[\\\"b\\\"],[\\\"c\\\"]]\\nHTTP/2 or HTTP/3 shared lane: [[\\\"a\\\",\\\"b\\\",\\\"c\\\"]]\"; each \\n separates printed lines."
          ],
          "output": "HTTP/1.1 example lanes: [[\"a\"],[\"b\"],[\"c\"]]\nHTTP/2 or HTTP/3 shared lane: [[\"a\",\"b\",\"c\"]]"
        }
      ],
      "keyPoints": [
        "HTTP/1.1 pipelining still requires ordered responses.",
        "HTTP/2 shares a connection and compresses headers with HPACK.",
        "HTTP/3 uses QUIC over UDP and avoids transport blocking between independent streams.",
        "TLS protects secrecy, identity, and integrity; it does not replace authorization.",
        "TLS handshakes combine negotiation, key agreement, and certificate checks.",
        "REST methods keep their meaning across HTTP versions."
      ],
      "commonMistakes": [
        "Claiming HTTP/1.1 cannot pipeline requests ignores its ordered-response support.",
        "Claiming HTTP/3 removes every possible delay ignores congestion and shared application work.",
        "Assuming HTTPS proves a request is authorized confuses connection protection with access control."
      ],
      "links": [
        {
          "title": "HTTP/2: Introduction",
          "url": "https://httpwg.org/specs/rfc9113.html#introduction",
          "kind": "article",
          "language": "English",
          "why": "The introduction explains shared connections and unchanged HTTP meanings before the detailed rules."
        }
      ]
    },
    {
      "topicId": "rest-resource-urls",
      "summary": "Resource URLs give things clear addresses. Predictable addresses help clients find collections, individual items, and related items.",
      "syntax": [
        {
          "title": "Collection, item, and related collection routes",
          "language": "javascript",
          "code": "app.get('/orders', listOrders);\napp.get('/orders/:id', readOrder);\napp.get('/users/:id/orders', listUserOrders);",
          "parts": [
            {
              "part": "/orders",
              "meaning": "Names the collection of orders."
            },
            {
              "part": ":id",
              "meaning": "Marks the item identifier supplied in the URL."
            },
            {
              "part": "/users/:id/orders",
              "meaning": "Names orders related to one user."
            }
          ]
        },
        {
          "title": "Two ways to request cancellation",
          "language": "javascript",
          "code": "app.post('/orders/:id/cancel', cancelOrder);\napp.patch('/orders/:id', changeOrder);",
          "parts": [
            {
              "part": "cancelOrder",
              "meaning": "Runs the cancellation operation and its rules."
            },
            {
              "part": "changeOrder",
              "meaning": "Changes allowed fields, which might include status."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Give things addresses",
          "points": [
            "Think of library shelves: each address leads to a thing or group. A resource is something your API exposes.",
            "Use nouns such as /orders instead of verbs such as /getOrders. The method already tells the server what operation you want.",
            "A collection is a group of resources, usually named with a plural word. Use /users for the group and /users/42 for one item.",
            "Keep the address when the operation changes. GET /orders/42 reads that order, while PATCH /orders/42 changes allowed parts of it."
          ]
        },
        {
          "heading": "Show useful relationships",
          "points": [
            "Nesting means putting a related collection under its parent address. For example, /users/42/orders clearly asks for orders belonging to user 42.",
            "A flat address keeps the collection at the top. /orders?userId=42 selects the same relationship using a filter, which narrows the results.",
            "Keep nesting to two collection levels as a design guideline. Longer chains make addresses harder to read and can tie clients to ownership details.",
            "Give an order its own address when it can stand alone. Changing its owner should not force every client to learn another address."
          ]
        },
        {
          "heading": "Keep spelling predictable",
          "points": [
            "Use lowercase collection names and hyphens between words, such as /purchase-orders. Avoid file extensions such as .json in ordinary resource addresses.",
            "Choose one trailing slash policy. Do not make /orders and /orders/ identify different collections; accept both consistently or redirect to one.",
            "An identifier distinguishes one item from others. A database id can work, but sequential internal numbers make nearby records easy to guess.",
            "A slug is readable identifying text, such as summer-bread. A UUID is an identifier format designed to support uniqueness across separate systems."
          ]
        },
        {
          "heading": "Treat operations carefully",
          "points": [
            "Unpredictable public identifiers can reduce guessing when record counts or nearby identifiers are sensitive. Still check whether each caller may access each item.",
            "A simple status update can use PATCH /orders/42 with a status field. Return the saved order so callers see the resulting state.",
            "Cancellation may involve refunds and several checks. POST /orders/42/cancel can express that operation when changing one field would hide important rules.",
            "The first example connects the library comparison to code: the collection address lists orders, and the item address finds one numbered order."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Choose nesting when the parent gives necessary context. Choose a flat collection with filters when callers often need orders across many users.",
            "Choose PATCH for an allowed state change. Choose an action endpoint, meaning an operation address, when cancellation has its own workflow and rules.",
            "Prefer stable public identifiers when internal numbering reveals information. Treat hard-to-guess values as an extra barrier, never as permission to read records.",
            "An interview rule: name resources with nouns, let methods describe routine operations, and add actions only when their meaning needs them."
          ]
        }
      ],
      "terms": [
        {
          "term": "collection",
          "meaning": "A collection is a group of resources."
        },
        {
          "term": "nesting",
          "meaning": "Nesting places a related collection below its parent address."
        },
        {
          "term": "identifier",
          "meaning": "An identifier distinguishes one resource from others."
        },
        {
          "term": "slug",
          "meaning": "A slug is readable text used to identify an item."
        },
        {
          "term": "UUID",
          "meaning": "A UUID is an identifier format designed to support uniqueness across systems."
        },
        {
          "term": "action endpoint",
          "meaning": "An action endpoint is an address representing an operation with its own rules."
        }
      ],
      "examples": [
        {
          "title": "Read a collection and one item",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\nconst orders = [{ id: '42', status: 'open' }];\napp.get('/orders', (req, res) => res.json(orders));\napp.get('/orders/:id', (req, res) => res.json(orders.find(order => order.id === req.params.id)));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nfor (const url of ['/orders', '/orders/42']) {\n  const response = await fetch(base + url);\n  console.log(response.status, await response.text());\n}\nserver.close();",
          "walkthrough": [
            "Step 1: Import the server library used by these examples.",
            "Step 2: Create the server that will answer the local requests.",
            "Step 3: Give the collection one order with a string identifier.",
            "Step 4: Use the plural noun address to return the collection.",
            "Step 5: Use the identifier in the item address to select its order.",
            "Step 6: Ask the operating system to choose a free port.",
            "Step 7: Wait until the server can receive requests.",
            "Step 8: Read the chosen port to build the local address.",
            "Step 9: Visit the collection and item addresses in a fixed order.",
            "Step 10: Read the resource at the current address.",
            "Step 11: Print each status and JSON body to compare the two shapes.",
            "Step 12: Close the server so this program ends by itself.",
            "Step 13: The output is exactly:\n200 [{\"id\":\"42\",\"status\":\"open\"}]\n200 {\"id\":\"42\",\"status\":\"open\"}"
          ],
          "output": "200 [{\"id\":\"42\",\"status\":\"open\"}]\n200 {\"id\":\"42\",\"status\":\"open\"}"
        },
        {
          "title": "Related orders and cancellation",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.use(express.json());\nconst order = { id: '42', userId: '7', status: 'open' };\napp.param('id', (req, res, next, id) => ['7', '42'].includes(id) ? next() : res.sendStatus(404));\napp.get('/users/:id/orders', (req, res) => res.json(order.userId === req.params.id ? [order] : []));\napp.get('/orders', (req, res) => res.json(order.userId === req.query.userId ? [order] : []));\napp.post('/orders/42/cancel', (req, res) => { order.status = 'cancelled'; res.json(order); });\napp.patch('/orders/42', (req, res) => {\n  if (req.body.status !== 'cancelled') return res.status(400).json({ error: 'Invalid status' });\n  order.status = req.body.status; res.json(order);\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nfor (const url of ['/users/7/orders', '/orders?userId=7']) {\n  const response = await fetch(base + url); console.log(response.status, await response.text());\n}\nconst cancelled = await fetch(base + '/orders/42/cancel', { method: 'POST' });\nconsole.log(cancelled.status, await cancelled.text());\nconst changed = await fetch(base + '/orders/42', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'cancelled' }) });\nconsole.log(changed.status, await changed.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Import the server library used by these examples.",
            "Step 2: Create the server that will answer the local requests.",
            "Step 3: Read the status field sent by the later PATCH request.",
            "Step 4: Store one order and its relationship to a user.",
            "Step 5: Reject identifiers outside this tiny demonstration dataset.",
            "Step 6: Select orders through the nested user relationship.",
            "Step 7: Expose the same selection through a flat filtered collection.",
            "Step 8: Model a cancellation action and return the resulting order.",
            "Step 9: Offer a state-change alternative at the existing item address.",
            "Step 10: Allow only the one target status supported in this demonstration.",
            "Step 11: Save the allowed status and return the saved order.",
            "Step 12: Ask the operating system to choose a free port.",
            "Step 13: Wait until the server can receive requests.",
            "Step 14: Read the chosen port to build the local address.",
            "Step 15: Compare the nested and flat forms of the relationship.",
            "Step 16: Print both answers so their equal selections are visible.",
            "Step 17: Invoke the cancellation operation using its action address.",
            "Step 18: Print the order after the action changes its status.",
            "Step 19: Request the same final state through the item address.",
            "Step 20: Print the saved resource returned by PATCH.",
            "Step 21: Close the server so this program ends by itself.",
            "Step 22: The output is exactly:\n200 [{\"id\":\"42\",\"userId\":\"7\",\"status\":\"open\"}]\n200 [{\"id\":\"42\",\"userId\":\"7\",\"status\":\"open\"}]\n200 {\"id\":\"42\",\"userId\":\"7\",\"status\":\"cancelled\"}\n200 {\"id\":\"42\",\"userId\":\"7\",\"status\":\"cancelled\"}"
          ],
          "output": "200 [{\"id\":\"42\",\"userId\":\"7\",\"status\":\"open\"}]\n200 [{\"id\":\"42\",\"userId\":\"7\",\"status\":\"open\"}]\n200 {\"id\":\"42\",\"userId\":\"7\",\"status\":\"cancelled\"}\n200 {\"id\":\"42\",\"userId\":\"7\",\"status\":\"cancelled\"}"
        }
      ],
      "keyPoints": [
        "Use plural nouns for collections and identifiers for items.",
        "Use methods to change the operation at the same URL.",
        "Keep nesting shallow and spelling consistent.",
        "Choose action endpoints when an operation needs its own rules.",
        "Check access for every item, regardless of its identifier."
      ],
      "commonMistakes": [
        "Naming ordinary read routes /getOrders repeats the method in the address.",
        "Deep nesting makes clients depend on too many parent relationships.",
        "Treating a hard-to-guess identifier as access control leaves records exposed."
      ],
      "links": [
        {
          "title": "Resource names",
          "url": "https://google.aip.dev/122",
          "kind": "article",
          "language": "English",
          "why": "Concrete collection and item names make resource addresses easier to understand."
        }
      ]
    },
    {
      "topicId": "rest-json-shapes",
      "summary": "A JSON shape is the set of fields and value types your API sends. Keeping that shape predictable helps clients read and update resources safely.",
      "syntax": [
        {
          "title": "Send JSON and return a saved resource",
          "language": "javascript",
          "code": "const response = await fetch(url, {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify(input)\n});\nres.status(201).json(savedResource);",
          "parts": [
            {
              "part": "Content-Type",
              "meaning": "Names the header describing the body format."
            },
            {
              "part": "JSON.stringify(input)",
              "meaning": "Turns the input value into JSON text."
            },
            {
              "part": "res.status(201).json(savedResource)",
              "meaning": "Returns the created resource as JSON with a creation status."
            }
          ]
        },
        {
          "title": "Map internal data to a public shape",
          "language": "javascript",
          "code": "const toPublic = row => ({\n  id: String(row.id),\n  displayName: row.displayName\n});",
          "parts": [
            {
              "part": "String(row.id)",
              "meaning": "Keeps the public identifier type consistently textual."
            },
            {
              "part": "displayName: row.displayName",
              "meaning": "Copies only this approved field from internal data."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Agree on a small form",
          "points": [
            "Think of an order form with boxes. JSON, meaning JavaScript Object Notation, carries fields and values as text.",
            "A response shape describes fields and their types. A stable shape lets clients read orders without guessing.",
            "Use camelCase, meaning names such as createdAt with capital letters separating later words. Keep each name consistent across requests and responses.",
            "Keep one identifier type everywhere. If id is a string, do not send a number in another order."
          ]
        },
        {
          "heading": "Choose safe value types",
          "points": [
            "Send dates as ISO 8601 text, a standard date format. Use UTC, a shared time reference, with a Z ending to avoid ambiguity.",
            "For example, 2026-01-02T03:04:05.000Z names one moment. Parsing JSON leaves it as text; clients must create a Date when needed.",
            "Represent money as an integer in the smallest unit, such as 1099 cents, or an exact decimal string. State the currency separately.",
            "Avoid floating point money values, which store many decimal fractions approximately. Also keep integer amounts within the exact safe range of JavaScript numbers."
          ]
        },
        {
          "heading": "Make absence deliberate",
          "points": [
            "A null value explicitly says a field has no value under your contract. A missing field says nothing was sent for that name.",
            "For PATCH, you might define missing as leave unchanged and null as clear. Document those meanings instead of expecting every client to guess.",
            "An envelope is an object wrapping the result, such as { data, meta }. Metadata means extra information about the result, such as counts.",
            "An envelope can gain metadata without changing its outer type. Choose a bare array or envelope and use it consistently."
          ]
        },
        {
          "heading": "Know what conversion changes",
          "points": [
            "JSON.stringify converts values into JSON text. It omits object fields containing undefined, but turns undefined array entries into null; top-level undefined produces no text.",
            "Date objects call toJSON during conversion, producing ISO text for valid dates. The first example shows that conversion alongside an omitted field.",
            "NaN, meaning a numeric result that is not a valid number, becomes null. BigInt, the integer type for very large values, normally throws.",
            "Convert BigInt identifiers to strings before sending them. Validate numbers so conversion to null does not hide calculation errors."
          ]
        },
        {
          "heading": "Return only the public form",
          "points": [
            "Content-Type: application/json tells the receiver that the body contains JSON. A request needs this header when sending JSON to the body parser.",
            "Return the saved resource from POST and PATCH, including server changes. POST creation can return 201, while a successful PATCH response can use 200.",
            "Use a plain mapping function that copies allowed fields. Exclude a password hash, which is a stored password-derived value used for verification.",
            "The second example treats that mapper like the printed form: only approved boxes leave. Internal fields never enter the returned object."
          ]
        }
      ],
      "terms": [
        {
          "term": "JSON",
          "meaning": "JSON is a text format for named fields, arrays, and simple values."
        },
        {
          "term": "camelCase",
          "meaning": "CamelCase separates later words with capital letters, as in createdAt."
        },
        {
          "term": "UTC",
          "meaning": "UTC is a shared time reference used to describe moments consistently."
        },
        {
          "term": "envelope",
          "meaning": "An envelope is an object that wraps returned data and related information."
        },
        {
          "term": "NaN",
          "meaning": "NaN represents a numeric result that is not a valid number."
        },
        {
          "term": "BigInt",
          "meaning": "BigInt is a JavaScript integer type that supports values beyond ordinary integer precision."
        }
      ],
      "examples": [
        {
          "title": "See JSON conversion clearly",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.get('/orders/42', (req, res) => res.json({ id: '42', createdAt: new Date('2026-01-02T03:04:05Z'), note: undefined, total: NaN }));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst response = await fetch(base + '/orders/42');\nconst text = await response.text(); console.log(text);\nconst value = JSON.parse(text); console.log(typeof value.id, typeof value.createdAt, value.total, 'note' in value);\nconsole.log(JSON.stringify([undefined]));\ntry { JSON.stringify({ id: 42n }); } catch (error) { console.log(error.name); }\nserver.close();",
          "walkthrough": [
            "Step 1: Import the server library used by these examples.",
            "Step 2: Create the server that will answer the local requests.",
            "Step 3: Send a date, an undefined field, and NaN to expose their JSON conversions.",
            "Step 4: Ask the operating system to choose a free port.",
            "Step 5: Wait until the server can receive requests.",
            "Step 6: Read the chosen port to build the local address.",
            "Step 7: Read the resource containing the demonstration values.",
            "Step 8: Print the JSON text, including the converted date and null.",
            "Step 9: Print parsed types and check whether the undefined field survived.",
            "Step 10: Show that an undefined array entry becomes null rather than disappearing.",
            "Step 11: Catch and print the error type raised by an unconverted BigInt.",
            "Step 12: Close the server so this program ends by itself.",
            "Step 13: The output is exactly:\n{\"id\":\"42\",\"createdAt\":\"2026-01-02T03:04:05.000Z\",\"total\":null}\nstring string null false\n[null]\nTypeError"
          ],
          "output": "{\"id\":\"42\",\"createdAt\":\"2026-01-02T03:04:05.000Z\",\"total\":null}\nstring string null false\n[null]\nTypeError"
        },
        {
          "title": "Create and change a public resource",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.use(express.json());\nlet row = { id: 42n, displayName: 'Reader', passwordHash: 'internal-only', balanceCents: 1099, currency: 'USD' };\nconst toPublic = value => ({ id: String(value.id), displayName: value.displayName, balanceCents: value.balanceCents, currency: value.currency });\napp.post('/users', (req, res) => {\n  if (typeof req.body.displayName !== 'string') return res.status(400).json({ error: 'Invalid name' });\n  row = { ...row, displayName: req.body.displayName }; res.status(201).json(toPublic(row));\n});\napp.patch('/users/42', (req, res) => {\n  if (typeof req.body.displayName !== 'string') return res.status(400).json({ error: 'Invalid name' });\n  row.displayName = req.body.displayName; res.json(toPublic(row));\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nfor (const [method, url, displayName] of [['POST', '/users', 'First'], ['PATCH', '/users/42', 'Updated']]) {\n  const response = await fetch(base + url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ displayName }) });\n  console.log(response.status, response.headers.get('content-type'));\n  const text = await response.text(); console.log(text);\n  const value = JSON.parse(text); console.log(value.displayName, typeof value.id, 'passwordHash' in value);\n}\nserver.close();",
          "walkthrough": [
            "Step 1: Import the server library used by these examples.",
            "Step 2: Create the server that will answer the local requests.",
            "Step 3: Read JSON bodies sent with the JSON content type.",
            "Step 4: Store internal fields, a BigInt identifier, and money in cents.",
            "Step 5: Choose public fields explicitly and convert the BigInt to a string.",
            "Step 6: Create a resource while controlling which input fields are accepted.",
            "Step 7: Reject a name with the wrong type before saving it.",
            "Step 8: Save the accepted name and return the created public resource.",
            "Step 9: Allow the demonstration user to change a public name.",
            "Step 10: Apply the same type rule to the change request.",
            "Step 11: Return the changed public resource without copying internal fields.",
            "Step 12: Ask the operating system to choose a free port.",
            "Step 13: Wait until the server can receive requests.",
            "Step 14: Read the chosen port to build the local address.",
            "Step 15: Run creation before the update so the outputs have a fixed order.",
            "Step 16: Send the same named string field in both JSON request bodies.",
            "Step 17: Print the creation or update status and JSON content type.",
            "Step 18: Print the public JSON text returned by the mapper.",
            "Step 19: Read the changed name, confirm the identifier type, and check internal-field exclusion.",
            "Step 20: Close the server so this program ends by itself.",
            "Step 21: The output is exactly:\n201 application/json; charset=utf-8\n{\"id\":\"42\",\"displayName\":\"First\",\"balanceCents\":1099,\"currency\":\"USD\"}\nFirst string false\n200 application/json; charset=utf-8\n{\"id\":\"42\",\"displayName\":\"Updated\",\"balanceCents\":1099,\"currency\":\"USD\"}\nUpdated string false"
          ],
          "output": "201 application/json; charset=utf-8\n{\"id\":\"42\",\"displayName\":\"First\",\"balanceCents\":1099,\"currency\":\"USD\"}\nFirst string false\n200 application/json; charset=utf-8\n{\"id\":\"42\",\"displayName\":\"Updated\",\"balanceCents\":1099,\"currency\":\"USD\"}\nUpdated string false"
        }
      ],
      "keyPoints": [
        "Keep field names and value types consistent.",
        "Use UTC date strings and exact money representations.",
        "Document the difference between null and missing fields.",
        "An object envelope makes collection responses easier to extend.",
        "Map public fields explicitly and return the saved resource.",
        "Know how stringify handles undefined, Date, NaN, and BigInt."
      ],
      "commonMistakes": [
        "Returning a whole database record can reveal internal fields.",
        "Sending decimal money as floating point numbers can introduce rounding errors.",
        "Assuming parsed date text becomes a Date object causes type mistakes.",
        "Passing an unconverted BigInt to JSON.stringify throws instead of sending JSON."
      ],
      "links": [
        {
          "title": "JSON stringify(): Replacer, Space and Examples",
          "url": "https://restfulapi.net/json-stringify/",
          "kind": "article",
          "language": "English",
          "why": "Small examples explain which JavaScript values change during JSON conversion."
        }
      ]
    },
    {
      "topicId": "rest-query-params",
      "summary": "Query parameters add optional choices to a collection request. They let clients filter, sort, search, and select fields without creating new resource paths.",
      "syntax": [
        {
          "title": "Build encoded settings and read a safe default",
          "language": "javascript",
          "code": "const query = new URLSearchParams({ status: 'open', q: 'bread roll' });\nconst response = await fetch(`${base}/orders?${query}`);\nconst status = req.query.status ?? 'open';\nif (typeof status !== 'string') throw new Error('Invalid status');\nconst options = { status };",
          "parts": [
            {
              "part": "new URLSearchParams",
              "meaning": "Builds query text while encoding special characters in values."
            },
            {
              "part": "req.query.status",
              "meaning": "Reads untrusted input that needs a type check before use."
            },
            {
              "part": "options",
              "meaning": "Holds checked settings without assigning to req.query."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Add choices to one address",
          "points": [
            "Think of bread choices on paper. The collection address stays the same while the choices narrow your request.",
            "A query string is the URL part after the question mark. It carries named settings, with an ampersand separating each pair of name and value.",
            "For example, /users?status=open&role=admin selects users matching both conditions. Filters narrow the results.",
            "Keep choices on the collection URL. Avoid separate paths such as /open-admin-users for every possible combination of filters."
          ]
        },
        {
          "heading": "Give each choice a meaning",
          "points": [
            "Sorting puts results in a chosen order. In ?sort=-createdAt,name, the minus puts newest dates first, then names from A to Z when dates match.",
            "Searching looks for matching text rather than an exact field value. A parameter such as ?q=bread can search names containing the word bread.",
            "Field selection asks for certain response fields, as in ?fields=id,name. Restrict allowed fields so this cannot reveal private information.",
            "These names and minus signs are design conventions, not HTTP rules. Document supported values so callers understand each setting."
          ]
        },
        {
          "heading": "Read text with care",
          "points": [
            "Ordinary query values arrive as text, so ?limit=10 does not directly supply a number. Convert and validate values before using them in calculations.",
            "Not every req.query property is one string: repeated keys can produce arrays. Custom parsers can produce objects, so always check the expected shape.",
            "For repeated choices, define either ?status=open&status=closed or ?status=open,closed. Explain whether multiple choices mean any matching value or all matching values.",
            "Express 5 exposes req.query through a getter, a property read through a function. Build a fresh options object instead of assigning normalized values there."
          ]
        },
        {
          "heading": "Choose defaults and allowed fields",
          "points": [
            "A default is the setting used when input is missing. The first example defaults to open orders and shows which results that choice returns.",
            "Reject malformed supplied values with 400. Missing and invalid are different situations that callers need to distinguish.",
            "An allowlist is a fixed set of accepted choices. Accept only listed filter names, sort fields, directions, and selectable public response fields.",
            "Never put raw query text into database instructions or use it directly as an object key. Map accepted choices to explicit server behavior instead."
          ]
        },
        {
          "heading": "Encode and combine settings",
          "points": [
            "URL encoding represents special characters safely inside a URL. URLSearchParams builds that text, so spaces and ampersands do not accidentally change the query structure.",
            "Do not encode a value twice before giving it to URLSearchParams. Supply the original text and let the helper handle the conversion once.",
            "The second example turns the paper slip into checked options. It filters names, sorts a copied array, and returns only the chosen public fields.",
            "Keep filtering and sorting consistent. If rows share the main sort value, add a stable identifier as the final ordering rule."
          ]
        }
      ],
      "terms": [
        {
          "term": "query string",
          "meaning": "A query string is the URL part after the question mark that carries named settings."
        },
        {
          "term": "sorting",
          "meaning": "Sorting puts results into a chosen order."
        },
        {
          "term": "searching",
          "meaning": "Searching finds items matching text rather than requiring an exact field value."
        },
        {
          "term": "field selection",
          "meaning": "Field selection chooses which public fields appear in each returned item."
        },
        {
          "term": "allowlist",
          "meaning": "An allowlist is a fixed set of accepted choices."
        },
        {
          "term": "URL encoding",
          "meaning": "URL encoding represents special characters safely inside a URL."
        }
      ],
      "examples": [
        {
          "title": "Filter a collection with a default",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\nconst orders = [{ id: '1', status: 'open' }, { id: '2', status: 'closed' }];\napp.get('/orders', (req, res) => {\n  const options = { status: req.query.status ?? 'open' };\n  if (Object.keys(req.query).some(key => key !== 'status') || !['open', 'closed'].includes(options.status)) return res.status(400).json({ error: 'Invalid status' });\n  res.json(orders.filter(order => order.status === options.status));\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst response = await fetch(base + '/orders'); console.log(response.status, await response.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Import the server library used by these examples.",
            "Step 2: Create the server that will answer the local requests.",
            "Step 3: Provide two orders so a filter visibly narrows the collection.",
            "Step 4: Keep optional filters on the same collection route.",
            "Step 5: Create new options with an open default only when the value is missing.",
            "Step 6: Reject unknown filter names, unsupported values, and repeated-key arrays.",
            "Step 7: Return only orders matching the accepted status.",
            "Step 8: Ask the operating system to choose a free port.",
            "Step 9: Wait until the server can receive requests.",
            "Step 10: Read the chosen port to build the local address.",
            "Step 11: Omit the query value and print the default filtered answer.",
            "Step 12: Close the server so this program ends by itself.",
            "Step 13: The output is exactly:\n200 [{\"id\":\"1\",\"status\":\"open\"}]"
          ],
          "output": "200 [{\"id\":\"1\",\"status\":\"open\"}]"
        },
        {
          "title": "Search, sort, and select public fields",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\nconst rows = [{ id: '1', name: 'bread roll', createdAt: '2026-01-01' }, { id: '2', name: 'bread loaf', createdAt: '2026-01-02' }];\napp.get('/orders', (req, res) => {\n  const options = { q: req.query.q ?? '', sort: req.query.sort ?? 'name', fields: req.query.fields ?? 'id,name' };\n  if (Object.keys(req.query).some(key => !['q', 'sort', 'fields'].includes(key)) || Object.values(options).some(value => typeof value !== 'string')) return res.status(400).json({ error: 'Invalid query' });\n  const sorts = options.sort.split(','); const fields = options.fields.split(',');\n  if (sorts.some(value => !['name', '-createdAt'].includes(value)) || fields.some(value => !['id', 'name'].includes(value))) return res.status(400).json({ error: 'Invalid choice' });\n  const selected = rows.filter(row => row.name.includes(options.q));\n  const compare = (a, b) => a < b ? -1 : a > b ? 1 : 0;\n  const comparisons = { name: (a, b) => compare(a.name, b.name), '-createdAt': (a, b) => compare(b.createdAt, a.createdAt) };\n  selected.sort((a, b) => sorts.reduce((result, key) => result || comparisons[key](a, b), 0) || compare(a.id, b.id));\n  res.json(selected.map(row => Object.fromEntries(fields.map(field => [field, field === 'id' ? row.id : row.name]))));\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst query = new URLSearchParams({ q: 'bread ', sort: '-createdAt,name', fields: 'id,name' });\nconst response = await fetch(`${base}/orders?${query}`);\nconsole.log(response.status, await response.text());\nconst invalid = await fetch(base + '/orders?sort=passwordHash'); console.log(invalid.status, await invalid.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Import the server library used by these examples.",
            "Step 2: Create the server that will answer the local requests.",
            "Step 3: Provide searchable names with different dates for ordering.",
            "Step 4: Handle combined choices on the existing collection route.",
            "Step 5: Copy supported values into fresh options with explicit defaults.",
            "Step 6: Reject unknown parameter names and non-string shapes before string operations.",
            "Step 7: Split the documented comma-list forms into individual choices.",
            "Step 8: Check each sort and public field against fixed allowed values.",
            "Step 9: Apply text search before sorting the matching collection.",
            "Step 10: Provide a deterministic text comparison without locale-dependent ordering.",
            "Step 11: Map approved sort names to explicit comparison functions.",
            "Step 12: Apply the requested order and break remaining ties with the identifier.",
            "Step 13: Map each allowed field to its explicit public value.",
            "Step 14: Ask the operating system to choose a free port.",
            "Step 15: Wait until the server can receive requests.",
            "Step 16: Read the chosen port to build the local address.",
            "Step 17: Encode the search space and combined choices without building raw query text.",
            "Step 18: Send the encoded settings to the collection route.",
            "Step 19: Print filtered results with newest dates first and only requested fields.",
            "Step 20: Show that an unapproved sort field is rejected.",
            "Step 21: Close the server so this program ends by itself.",
            "Step 22: The output is exactly:\n200 [{\"id\":\"2\",\"name\":\"bread loaf\"},{\"id\":\"1\",\"name\":\"bread roll\"}]\n400 {\"error\":\"Invalid choice\"}"
          ],
          "output": "200 [{\"id\":\"2\",\"name\":\"bread loaf\"},{\"id\":\"1\",\"name\":\"bread roll\"}]\n400 {\"error\":\"Invalid choice\"}"
        }
      ],
      "keyPoints": [
        "Use query settings on the collection address.",
        "Treat req.query as untrusted input and create new validated options.",
        "Define defaults and reject malformed supplied values.",
        "Allow only known filters, sort choices, and public fields.",
        "Use URLSearchParams to encode values once.",
        "Document repeated-key and comma-list behavior."
      ],
      "commonMistakes": [
        "Assuming every req.query value is a single string breaks repeated-key handling.",
        "Passing query text directly to database instructions allows unsafe behavior.",
        "Sorting without a stable tie-breaker makes equal rows change order.",
        "Assigning normalized values to req.query conflicts with its Express 5 getter behavior."
      ],
      "links": [
        {
          "title": "Request Object: req.query",
          "url": "https://expressjs.com/en/5x/api/request/#req.query",
          "kind": "article",
          "language": "English",
          "why": "Explains where query settings arrive and why their shapes require validation."
        }
      ]
    },
    {
      "topicId": "rest-pagination",
      "summary": "Pagination returns a long collection in small pieces. Offset and cursor pagination offer different ways to choose the next piece.",
      "syntax": [
        {
          "title": "Offset and cursor request forms",
          "language": "javascript",
          "code": "const offsetQuery = new URLSearchParams({ offset: '0', limit: '20' });\nconst cursorQuery = new URLSearchParams({ cursor: nextCursor, limit: '20' });\nres.json({ items, nextCursor, hasMore });",
          "parts": [
            {
              "part": "offset",
              "meaning": "Names how many matching items the server skips."
            },
            {
              "part": "limit",
              "meaning": "Names the maximum number of items requested."
            },
            {
              "part": "nextCursor",
              "meaning": "Carries the server-issued continuation value for the next request."
            },
            {
              "part": "hasMore",
              "meaning": "Indicates whether more results remain after this page."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Take a small piece",
          "points": [
            "Think of a bookmark in a book. Pagination means returning a small piece of a collection instead of every item.",
            "Returning everything increases response size, waiting time, and memory use. Clients may need only the first screen.",
            "Set default and maximum limits, where limit means the most items requested. Reject negative, fractional, or malformed input.",
            "The examples default to two items and allow at most three. Real limits should reflect record size and request cost."
          ]
        },
        {
          "heading": "Count positions with offsets",
          "points": [
            "An offset is the number of matching items to skip. With offset=4&limit=2, the server skips four items and returns up to two.",
            "Page numbers work similarly: offset equals (page - 1) times pageSize. This makes jumping to page five easy.",
            "Positions change when items are inserted or removed before the next page. A previously returned item can appear again, or an unseen item can disappear.",
            "The first example inserts an earlier item and prints a duplicate. Large database offsets can be slow because earlier rows are skipped."
          ]
        },
        {
          "heading": "Continue with a cursor",
          "points": [
            "A cursor is a server-issued value marking where reading should continue. Like a bookmark, it records a boundary rather than counting rows.",
            "Opaque means clients should treat that value as uninterpreted text. A base64-encoded last id is a simple demonstration, but encoding does not conceal secrets.",
            "Use stable ordering with a unique final key, such as an increasing id. Find rows after that key instead of counting positions.",
            "With a suitable database index, a lookup structure for finding rows efficiently, this avoids large skips. Our array demonstrates behavior rather than database speed."
          ]
        },
        {
          "heading": "Describe the next request",
          "points": [
            "Return items and hasMore, plus nextCursor for continuation or total for a numbered table. Counting an exact total may require extra database work.",
            "A Link header can carry a next-page URL with rel=\"next\". This helps navigation but does not replace limiting results.",
            "Reject an invalid cursor with 400. Validate its format and meaning, keep the same filters, and never treat it as proof of access permission.",
            "Cursors avoid shifts from earlier inserts without freezing the collection. Updates to ordering fields and deletions can still change later results."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Choose page numbers for small administrative tables needing direct jumps. Offsets are often easier for small, slowly changing collections.",
            "Choose cursors for feeds and large changing collections read in sequence. They need stable ordering and usually cannot jump straight to an arbitrary page number.",
            "The second example uses the bookmark idea: the token resumes after the last id. An earlier insert does not repeat that item.",
            "An interview rule: use positions for convenient page jumps and stable keys for sequential reading. Neither approach removes the need for access checks."
          ]
        }
      ],
      "terms": [
        {
          "term": "pagination",
          "meaning": "Pagination returns a collection in smaller pieces."
        },
        {
          "term": "limit",
          "meaning": "A limit is the maximum number of items requested for a page."
        },
        {
          "term": "offset",
          "meaning": "An offset is the number of matching items to skip."
        },
        {
          "term": "cursor",
          "meaning": "A cursor is a server-issued value marking where reading should continue."
        },
        {
          "term": "opaque",
          "meaning": "Opaque means clients should use a value without interpreting its contents."
        },
        {
          "term": "index",
          "meaning": "An index is a database lookup structure that helps find rows efficiently."
        }
      ],
      "examples": [
        {
          "title": "Offset pages repeat an item after an insert",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\nconst items = [1, 2, 3, 4];\napp.get('/orders', (req, res) => {\n  const offset = req.query.offset ?? '0'; if (typeof offset !== 'string' || !/^\\d+$/.test(offset) || !Number.isSafeInteger(Number(offset))) return res.status(400).json({ error: 'Invalid page' });\n  const start = Number(offset); res.json({ items: items.slice(start, start + 2), total: items.length, hasMore: start + 2 < items.length }); });\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst first = await fetch(base + '/orders'); console.log(first.status, await first.text());\nitems.unshift(0);\nconst second = await fetch(base + '/orders?offset=2'); console.log(second.status, await second.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Import the server library used by these examples.",
            "Step 2: Create the server that will answer the local requests.",
            "Step 3: Use ordered identifiers so a shifted position is easy to see.",
            "Step 4: Select an offset page from the collection.",
            "Step 5: Default the missing offset to zero and reject malformed or unsafe positions.",
            "Step 6: Take a fixed two-item page and return its total and continuation flag.",
            "Step 7: Ask the operating system to choose a free port.",
            "Step 8: Wait until the server can receive requests.",
            "Step 9: Read the chosen port to build the local address.",
            "Step 10: Print the first page using the default size of two.",
            "Step 11: Insert an earlier item, shifting every existing position by one.",
            "Step 12: Print the next offset page and expose identifier 2 appearing again.",
            "Step 13: Close the server so this program ends by itself.",
            "Step 14: The output is exactly:\n200 {\"items\":[1,2],\"total\":4,\"hasMore\":true}\n200 {\"items\":[2,3],\"total\":5,\"hasMore\":true}"
          ],
          "output": "200 {\"items\":[1,2],\"total\":4,\"hasMore\":true}\n200 {\"items\":[2,3],\"total\":5,\"hasMore\":true}"
        },
        {
          "title": "Cursor pages keep their boundary after an insert",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\nconst items = [1, 2, 3, 4];\nconst encode = id => Buffer.from(String(id)).toString('base64url');\napp.get('/orders', (req, res) => {\n  const { cursor, limit = '2' } = req.query;\n  if (typeof limit !== 'string' || !/^[1-3]$/.test(limit)) return res.status(400).json({ error: 'Invalid limit' });\n  const text = typeof cursor === 'string' ? Buffer.from(cursor, 'base64url').toString() : '';\n  if (cursor !== undefined && (!/^\\d+$/.test(text) || !Number.isSafeInteger(Number(text)) || encode(Number(text)) !== cursor)) return res.status(400).json({ error: 'Invalid cursor' });\n  const after = cursor === undefined ? -1 : Number(text);\n  const remaining = items.filter(id => id > after); const page = remaining.slice(0, Number(limit));\n  const hasMore = remaining.length > page.length;\n  res.json({ items: page, nextCursor: hasMore ? encode(page.at(-1)) : null, hasMore });\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst first = await fetch(base + '/orders'); const page = await first.json(); console.log(first.status, JSON.stringify(page));\nitems.unshift(0);\nconst query = new URLSearchParams({ cursor: page.nextCursor });\nconst second = await fetch(`${base}/orders?${query}`); console.log(second.status, await second.text());\nconst invalid = await fetch(base + '/orders?cursor=bad'); console.log(invalid.status, await invalid.text());\nserver.close();",
          "walkthrough": [
            "Step 1: Import the server library used by these examples.",
            "Step 2: Create the server that will answer the local requests.",
            "Step 3: Use a stable ascending identifier order for continuation.",
            "Step 4: Encode the last identifier as a URL-safe continuation token.",
            "Step 5: Read the cursor and limit from one collection address.",
            "Step 6: Use two items when the requested limit is missing.",
            "Step 7: Accept only whole limits from one through three.",
            "Step 8: Decode a textual token while keeping other input shapes out of the decoder.",
            "Step 9: Reject malformed, unsafe, or noncanonical tokens with a client error.",
            "Step 10: Start before all identifiers or resume after the token boundary.",
            "Step 11: Read identifiers beyond the boundary and take the bounded page.",
            "Step 12: Check whether matching identifiers remain after this page.",
            "Step 13: Issue a next token only when another page remains.",
            "Step 14: Ask the operating system to choose a free port.",
            "Step 15: Wait until the server can receive requests.",
            "Step 16: Read the chosen port to build the local address.",
            "Step 17: Print the first page and preserve its returned continuation token.",
            "Step 18: Insert an earlier identifier to reproduce the offset example change.",
            "Step 19: Send the issued token back without interpreting it in the client.",
            "Step 20: Print the next page to show that the earlier insert caused no duplicate.",
            "Step 21: Print the 400 response for a malformed continuation value.",
            "Step 22: Close the server so this program ends by itself.",
            "Step 23: The output is exactly:\n200 {\"items\":[1,2],\"nextCursor\":\"Mg\",\"hasMore\":true}\n200 {\"items\":[3,4],\"nextCursor\":null,\"hasMore\":false}\n400 {\"error\":\"Invalid cursor\"}"
          ],
          "output": "200 {\"items\":[1,2],\"nextCursor\":\"Mg\",\"hasMore\":true}\n200 {\"items\":[3,4],\"nextCursor\":null,\"hasMore\":false}\n400 {\"error\":\"Invalid cursor\"}"
        }
      ],
      "keyPoints": [
        "Set a default and maximum page size.",
        "Offsets support page jumps but shift when earlier rows change.",
        "Cursors use stable ordering keys and suit sequential reading.",
        "Database speed depends on suitable indexes and queries.",
        "Return continuation information and reject invalid cursors with 400.",
        "A cursor is neither a frozen dataset nor permission to access records."
      ],
      "commonMistakes": [
        "Returning an unlimited collection wastes memory and transfer time.",
        "Promising that cursor pagination freezes all results overstates its guarantees.",
        "Using a nonunique sort field without a final unique key can skip matching rows.",
        "Assuming base64 encoding protects sensitive cursor contents exposes readable information."
      ],
      "links": [
        {
          "title": "Pagination",
          "url": "https://google.aip.dev/158",
          "kind": "article",
          "language": "English",
          "why": "Explains bounded list responses, continuation tokens, and client responsibilities."
        }
      ]
    },
    {
      "topicId": "rest-errors",
      "summary": "An error response tells the client what failed and what to do next. A consistent body makes failures easier to handle.",
      "syntax": [
        {
          "title": "Send the same error shape",
          "language": "javascript",
          "code": "res.status(400).json({\n  error: { code: 'validation_failed', message: 'Check the fields.', details: [] }\n});",
          "parts": [
            {
              "part": "400",
              "meaning": "Choose the HTTP status that matches the failure."
            },
            {
              "part": "code",
              "meaning": "Give client code a stable value to compare."
            },
            {
              "part": "message",
              "meaning": "Give the reader a safe explanation."
            },
            {
              "part": "details",
              "meaning": "List individual field problems when useful."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A useful failure",
          "points": [
            "Think of a rejected parcel with a clear reason attached. An error response should tell the caller which part needs attention.",
            "Use one body shape for every failure, such as { error: { code, message, details } }. Clients can then read predictable fields.",
            "A machine-readable code is a stable label that software compares, such as validation_failed. Keep it separate from the human message.",
            "Messages should suggest the next useful action. Say which input needs fixing instead of making callers guess from a vague failure."
          ]
        },
        {
          "heading": "Show the right problem",
          "points": [
            "Validation means checking whether input follows your rules. Put each rejected field and its problem in the details array.",
            "For example, list both a missing name and an invalid quantity. One answer lets the caller fix several mistakes together.",
            "Match the status to the failure: use 400 for invalid input, 404 for an unknown path, and 500 for an unexpected crash.",
            "Do not return 200 with an error hidden inside. Clients and monitoring tools often use the status before reading the body."
          ]
        },
        {
          "heading": "One place to format errors",
          "points": [
            "Place error middleware after the routes and unknown-path handler. Give it all four parameters so Express recognizes its special purpose.",
            "An unknown path does not automatically enter error middleware. Forward an explicit error from a final ordinary middleware to keep its shape consistent.",
            "Express 5 forwards rejected promises from async handlers to error middleware. Keep the same safe response format for those failures too.",
            "A stack trace lists internal calls leading to a failure. Never send it, database names, or internal file paths to clients."
          ]
        },
        {
          "heading": "Help support and clients",
          "points": [
            "A request id labels one request for support. Return it in a header or body and record it with server-side error information.",
            "Use a different id for each real request. The fixed id in the example keeps its output easy to compare while learning.",
            "After checking the status, a client reads the JSON error body. Branch on error.code and show error.message when it is safe.",
            "The example details are the parcel rejection note: each named field tells the caller exactly where a repair is needed."
          ]
        },
        {
          "heading": "A standard alternative",
          "points": [
            "Problem Details, defined by RFC 9457, is a standard error format using application/problem+json with fields such as type, title, status, and detail.",
            "Choose that format or your documented custom format consistently. The custom error wrapper shown here is ordinary JSON, rather than Problem Details.",
            "Keep public codes stable when changing message wording. Otherwise, a harmless wording change could break client decisions about retries or field highlighting."
          ]
        }
      ],
      "terms": [
        {
          "term": "machine-readable code",
          "meaning": "A machine-readable code is a stable label that client code compares."
        },
        {
          "term": "validation",
          "meaning": "Validation checks whether input follows the rules."
        },
        {
          "term": "stack trace",
          "meaning": "A stack trace lists the internal calls that led to a failure."
        },
        {
          "term": "request id",
          "meaning": "A request id labels one request so support can find its server records."
        },
        {
          "term": "Problem Details",
          "meaning": "Problem Details is a standard format for describing HTTP failures."
        }
      ],
      "examples": [
        {
          "title": "A small validation error",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.get('/orders', (req, res, next) => next(Object.assign(new Error('Quantity must be positive.'), { status: 400 })));\napp.use((err, req, res, next) => { const known = err.status === 400; res.status(known ? 400 : 500).json({ error: { code: known ? 'validation_failed' : 'internal_error', message: known ? err.message : 'Something went wrong.', details: [] } }); });\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst response = await fetch(`${base}/orders`);\nconsole.log(response.status, JSON.stringify(await response.json()));\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express to build the local API.",
            "Step 2: Create the server that will answer these requests.",
            "Step 3: Forward a known input failure with its public message and status.",
            "Step 4: Format the known validation failure and hide unexpected error messages behind a safe fallback.",
            "Step 5: Start the server on a free port.",
            "Step 6: Wait until the server can accept the example requests.",
            "Step 7: Build the local address from the assigned port.",
            "Step 8: Request the route that reports invalid input.",
            "Step 9: Read the error body even though the status indicates failure.",
            "Step 10: Close the server so the program ends.",
            "Step 11: Output: 400 {\"error\":{\"code\":\"validation_failed\",\"message\":\"Quantity must be positive.\",\"details\":[]}}"
          ],
          "output": "400 {\"error\":{\"code\":\"validation_failed\",\"message\":\"Quantity must be positive.\",\"details\":[]}}"
        },
        {
          "title": "Validation, unknown paths, and crashes",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.use(express.json());\napp.use((req, res, next) => { res.set('X-Request-Id', 'demo-1'); next(); });\napp.post('/orders', (req, res, next) => {\n  const details = [];\n  if (typeof req.body?.name !== 'string' || !req.body.name.trim()) details.push({ field: 'name', problem: 'Required.' });\n  if (!Number.isInteger(req.body?.quantity) || req.body.quantity < 1) details.push({ field: 'quantity', problem: 'Use a positive integer.' });\n  if (details.length) return next(Object.assign(new Error('Check the fields.'), { status: 400, code: 'validation_failed', details }));\n  res.status(201).json({ saved: true });\n});\napp.get('/crash', async () => { throw new Error('internal_table_name'); });\napp.use((req, res, next) => next(Object.assign(new Error('Path not found.'), { status: 404, code: 'not_found' })));\napp.use((err, req, res, next) => {\n  const known = err.status === 400 && err.code === 'validation_failed' || err.status === 404 && err.code === 'not_found';\n  res.status(known ? err.status : 500).json({ error: { code: known ? err.code : 'internal_error', message: known ? err.message : 'Something went wrong.', details: known ? err.details ?? [] : [] } });\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nfor (const [path, options] of [['/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }], ['/missing', {}], ['/crash', {}]]) {\n  const response = await fetch(base + path, options);\n  console.log(response.status, response.headers.get('x-request-id'), JSON.stringify(await response.json()));\n}\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express to build the local API.",
            "Step 2: Create the server that will answer these requests.",
            "Step 3: Read JSON so the validation handler can examine the submitted fields.",
            "Step 4: Attach the fixed demonstration request id to every answer.",
            "Step 5: Start an order handler that reports all relevant field problems.",
            "Step 6: Collect each field problem before answering.",
            "Step 7: Record the missing or empty name without exposing internal information.",
            "Step 8: Record an invalid quantity beside the name problem.",
            "Step 9: Forward the known validation failure and its field list.",
            "Step 10: Return success only when the input passes validation.",
            "Step 11: Throw inside an async route to exercise Express 5 rejection forwarding.",
            "Step 12: Turn an unknown path into the same error-handling flow.",
            "Step 13: Centralize the public error response.",
            "Step 14: Recognize only the explicitly created public errors in this example.",
            "Step 15: Send a consistent shape while hiding the unexpected internal message.",
            "Step 16: Start the server on a free port.",
            "Step 17: Wait until the server can accept the example requests.",
            "Step 18: Build the local address from the assigned port.",
            "Step 19: Check validation, an unknown path, and an unexpected crash in a fixed order.",
            "Step 20: Wait for each answer before starting the next request.",
            "Step 21: Print the status, support id, and safe public body.",
            "Step 22: Close the server so the program ends.",
            "Step 23: Output: 400 demo-1 {\"error\":{\"code\":\"validation_failed\",\"message\":\"Check the fields.\",\"details\":[{\"field\":\"name\",\"problem\":\"Required.\"},{\"field\":\"quantity\",\"problem\":\"Use a positive integer.\"}]}} | 404 demo-1 {\"error\":{\"code\":\"not_found\",\"message\":\"Path not found.\",\"details\":[]}} | 500 demo-1 {\"error\":{\"code\":\"internal_error\",\"message\":\"Something went wrong.\",\"details\":[]}}"
          ],
          "output": "400 demo-1 {\"error\":{\"code\":\"validation_failed\",\"message\":\"Check the fields.\",\"details\":[{\"field\":\"name\",\"problem\":\"Required.\"},{\"field\":\"quantity\",\"problem\":\"Use a positive integer.\"}]}}\n404 demo-1 {\"error\":{\"code\":\"not_found\",\"message\":\"Path not found.\",\"details\":[]}}\n500 demo-1 {\"error\":{\"code\":\"internal_error\",\"message\":\"Something went wrong.\",\"details\":[]}}"
        }
      ],
      "keyPoints": [
        "Keep one error shape across routes, unknown paths, and crashes.",
        "Use stable codes beside safe human messages.",
        "List each invalid field in details.",
        "Match the HTTP status to the failure.",
        "Keep internal diagnostics on the server."
      ],
      "commonMistakes": [
        "Returning 200 for a failed request makes status-based handling misleading.",
        "Returning raw unexpected error messages can expose internal names.",
        "Forgetting the final unknown-path handler leaves 404 responses with a different shape."
      ],
      "links": [
        {
          "title": "Express error handling",
          "url": "https://expressjs.com/en/guide/error-handling/",
          "kind": "article",
          "language": "English",
          "why": "Shows how route errors reach one error middleware."
        }
      ]
    },
    {
      "topicId": "rest-versioning",
      "summary": "API versions keep old clients working while you change how requests and answers look.",
      "syntax": [
        {
          "title": "Mount a versioned router",
          "language": "javascript",
          "code": "const v1 = express.Router();\nv1.get('/orders', handler);\napp.use('/v1', v1);",
          "parts": [
            {
              "part": "express.Router()",
              "meaning": "Groups routes that share one version."
            },
            {
              "part": "'/orders'",
              "meaning": "Names the resource inside this router."
            },
            {
              "part": "app.use('/v1', v1)",
              "meaning": "Makes this router available under the /v1 prefix."
            }
          ]
        },
        {
          "title": "HTTP text for header versions",
          "language": "javascript",
          "code": "const acceptHeader = 'Accept: application/vnd.example.v2+json';\nconst customHeader = 'API-Version: 2';",
          "parts": [
            {
              "part": "'Accept: application/vnd.example.v2+json'",
              "meaning": "Requests version two through an agreed response format."
            },
            {
              "part": "'API-Version: 2'",
              "meaning": "Requests version two through a custom header the server must support."
            }
          ]
        },
        {
          "title": "Read a query version",
          "language": "javascript",
          "code": "app.get('/orders', (req, res) => {\n  const version = req.query.version ?? '1';\n  // Select the supported version before answering.\n});",
          "parts": [
            {
              "part": "req.query.version",
              "meaning": "Reads version from a URL such as /orders?version=2."
            },
            {
              "part": "?? '1'",
              "meaning": "Uses version one when the query value is absent."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Keep old callers working",
          "points": [
            "Think of numbered restaurant menus: regular customers can keep ordering from the old menu. Versions similarly protect clients you cannot update yourself.",
            "A breaking change makes existing client code fail or behave differently. Removing or renaming fields, changing types or meanings, and requiring new inputs can break clients.",
            "An additive change adds something without changing existing behavior. A new optional field or endpoint usually fits; clients should tolerate unfamiliar response fields.",
            "Deprecation means a version should no longer be used; its header gives the date. The Sunset header announces when service may stop."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "A URL version, such as /v1/orders, is the simplest, most common starting choice. The example mounts separate routers like separate numbered menus.",
            "Header versions keep URLs cleaner but are harder to try in a browser. Use Accept: application/vnd.example.v2+json or an agreed custom header.",
            "A query version, such as /orders?version=2, is another option. Prefer additive changes so that new versions remain rare and clients need fewer updates.",
            "Interview rule: version when existing clients would break, keep the older behavior available, and announce a clear move to the newer version."
          ]
        }
      ],
      "terms": [
        {
          "term": "breaking change",
          "meaning": "A change that makes existing client code fail or behave differently."
        },
        {
          "term": "additive change",
          "meaning": "A change that adds a feature while preserving existing behavior."
        },
        {
          "term": "deprecation",
          "meaning": "Notice that callers should move away from an API version."
        },
        {
          "term": "sunset",
          "meaning": "The announced point when an API version may stop serving requests."
        }
      ],
      "examples": [
        {
          "title": "Two menus for the same order",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport { once } from 'node:events';\nconst app = express();\nconst v1 = express.Router();\nconst v2 = express.Router();\nv1.get('/orders/1', (req, res) => res.json({ id: 1, total: 12 }));\nv2.get('/orders/1', (req, res) => res.json({ id: 1, totalCents: 1200 }));\napp.use('/v1', v1);\napp.use('/v2', v2);\nconst server = app.listen(0);\nawait once(server, 'listening');\nconst base = `http://127.0.0.1:${server.address().port}`;\nfor (const version of ['v1', 'v2']) {\n  const response = await fetch(`${base}/${version}/orders/1`);\n  console.log(version, response.status, JSON.stringify(await response.json()));\n}\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express to build both versions in one server.",
            "Step 2: Import once so requests wait until the server is listening.",
            "Step 3: Create the server that hosts both versions.",
            "Step 4: Create the router that preserves version one's answer.",
            "Step 5: Create a separate router for version two's changed answer.",
            "Step 6: Keep total in whole currency units for old clients.",
            "Step 7: Return totalCents in version two so the renamed field has a separate contract.",
            "Step 8: Mount the old router under /v1.",
            "Step 9: Mount the changed router under /v2.",
            "Step 10: Ask the operating system for a free port.",
            "Step 11: Wait until requests can reach that port.",
            "Step 12: Build the local address from the assigned port.",
            "Step 13: Visit the versions in a fixed order for easy comparison.",
            "Step 14: Ask each version for order one.",
            "Step 15: Print the version, status, and answer to show the different field names and units.",
            "Step 16: Close the server so the program finishes.",
            "Step 17: The output shows two 200 answers: v1 has total 12, while v2 has totalCents 1200."
          ],
          "output": "v1 200 {\"id\":1,\"total\":12}\nv2 200 {\"id\":1,\"totalCents\":1200}"
        }
      ],
      "keyPoints": [
        "Version changes that would break existing clients.",
        "URL, header, and query versions require server support.",
        "Prefer optional additions over replacement versions.",
        "Keep old behavior available during the announced transition."
      ],
      "commonMistakes": [
        "Renaming a field silently breaks clients that still read its old name.",
        "Keeping the same field name while changing its units can break calculations.",
        "Treating a new required input as an optional addition breaks older requests.",
        "Turning off an older version before callers can update breaks requests that still depend on it."
      ],
      "links": [
        {
          "title": "API Versioning — Google Cloud API Design",
          "url": "https://google.aip.dev/185",
          "kind": "article",
          "language": "English",
          "why": "Shows version prefixes and explains why incompatible changes need separate versions."
        }
      ]
    },
    {
      "topicId": "rest-content-negotiation",
      "summary": "Content negotiation lets a client ask for a response format it can read. The server chooses an available format using those preferences.",
      "syntax": [
        {
          "title": "Request headers for accepted and sent formats",
          "language": "javascript",
          "code": "const accept = 'Accept: application/json;q=0.8, text/plain;q=0.5';\nconst contentType = 'Content-Type: application/json';",
          "parts": [
            {
              "part": "Accept:",
              "meaning": "Names the response formats the client can accept."
            },
            {
              "part": "q=0.8",
              "meaning": "Gives this format a relative preference weight."
            },
            {
              "part": "Content-Type:",
              "meaning": "Names the format of the body being sent."
            }
          ]
        },
        {
          "title": "Response headers for a chosen format",
          "language": "javascript",
          "code": "const contentType = 'Content-Type: text/plain; charset=utf-8';\nconst vary = 'Vary: Accept';",
          "parts": [
            {
              "part": "text/plain",
              "meaning": "Names plain text as the response format."
            },
            {
              "part": "charset=utf-8",
              "meaning": "Names the rules used to turn text into bytes."
            },
            {
              "part": "Vary: Accept",
              "meaning": "Tells caches that Accept affects which response they can reuse."
            }
          ]
        },
        {
          "title": "Alternative URLs for format and version choices",
          "language": "javascript",
          "code": "const formatQuery = 'https://api.example/reports?format=json';\nconst versionPath = 'https://api.example/v2/reports';",
          "parts": [
            {
              "part": "format=json",
              "meaning": "Makes the requested output format visible in a query parameter."
            },
            {
              "part": "/v2/reports",
              "meaning": "Makes the requested API version visible in the URL path."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Choose a readable format",
          "points": [
            "Content negotiation means choosing a response format from client preferences. Think of ordering a drink from a short menu of available choices.",
            "A media type names a format: application/json has application as its broad type and json as its specific subtype.",
            "A parameter adds detail after a semicolon, as in application/json; charset=utf-8. Here, charset describes how text becomes bytes; JSON defines no charset parameter.",
            "Content-Type names the body format being sent; Accept lists formats the client can receive. Sending JSON does not require receiving JSON back."
          ]
        },
        {
          "heading": "Read preferences in order",
          "points": [
            "A quality value is a preference weight, such as q=0.8. It ranges from zero to one; omitted q means one, and zero rejects.",
            "A wildcard matches several formats: text/* accepts text subtypes, while */* accepts any type. An absent Accept expresses no format preference.",
            "For each offered format, use its most specific matching entry before comparing weights. An exact rejection still beats an accepting wildcard.",
            "In the first example, JSON wins the menu choice by weight. The second excludes JSON despite */*, then chooses an available text response."
          ]
        },
        {
          "heading": "Handle failure and caches",
          "points": [
            "Return 406 Not Acceptable when no offered response matches and you honor Accept. HTTP also permits ignoring that preference and sending a default.",
            "Return 415 Unsupported Media Type when the request body format is unsupported. Do not use it merely because the requested response format is unavailable.",
            "Send Vary: Accept when Accept changes the response, so caches keep separate copies for different Accept values. Preserve other existing Vary values.",
            "Accept-Language states preferred human languages for the response. Accept-Encoding states acceptable ways to compress the response, such as gzip, which packs bytes into less space."
          ]
        },
        {
          "heading": "Use the server helpers",
          "points": [
            "In Express, req.accepts() checks your offered formats and returns the best match or false. Handle false before choosing what to send.",
            "res.format() selects a format function and sets Content-Type. Without a match, it produces 406 unless you supply a default function."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Use Accept for alternate formats of the same resource when clients already send preferences. Use ?format=json when an explicit export choice is easier.",
            "Use a path such as /reports.json for a distinct downloadable format. Document which choice wins if you support both paths and Accept.",
            "A vendor media type is an API-specific format name, such as application/vnd.demo.v2+json. It can carry a version but makes simple requests harder.",
            "For versions, /v2/reports or ?version=2 is often easier to see and test. Interview rule: choose one documented convention that your clients understand."
          ]
        }
      ],
      "terms": [
        {
          "term": "content negotiation",
          "meaning": "The server chooses an available response format using the client’s preferences."
        },
        {
          "term": "media type",
          "meaning": "A type and subtype name the format of a body."
        },
        {
          "term": "parameter",
          "meaning": "A name and value after a semicolon add detail to a media type."
        },
        {
          "term": "quality value",
          "meaning": "A q value gives a format a relative preference weight, with zero meaning unacceptable."
        },
        {
          "term": "wildcard",
          "meaning": "An asterisk stands for a group of possible format matches."
        },
        {
          "term": "vendor media type",
          "meaning": "A media type with a vnd. subtype names a format specific to an API or organization."
        }
      ],
      "examples": [
        {
          "title": "Choose from two menu items",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports valid ranges and q values without media parameters; no malformed input or duplicate ranges.\nfunction choose(header, offered) {\n  const ranges = (header ?? '*/*').split(',').map(entry => {\n    const [range, weight = 'q=1'] = entry.trim().toLowerCase().split(/\\s*;\\s*/);\n    return { range, q: Number(weight.slice(2)), rank: range === '*/*' ? 0 : range.endsWith('/*') ? 1 : 2 };\n  });\n  const ranked = offered.map(type => {\n    const match = ranges.filter(r => r.range === type || r.range === type.split('/')[0] + '/*' || r.range === '*/*').sort((a, b) => b.rank - a.rank)[0];\n    return { type, q: match?.q ?? 0 };\n  });\n  return ranked.filter(r => r.q > 0).sort((a, b) => b.q - a.q)[0]?.type ?? null;\n}\nconsole.log(choose('application/json;q=0.8, text/*;q=0.5', ['text/plain', 'application/json']));",
          "walkthrough": [
            "Step 1: Read the supported input limits before using this teaching helper.",
            "Step 2: Define a chooser that receives an Accept value and available lowercase media types.",
            "Step 3: Use a wildcard when Accept is absent, then split the entries for parsing.",
            "Step 4: Normalize case, split off the weight, and use q=1 when omitted.",
            "Step 5: Store the range, numeric weight, and specificity: exact beats family, which beats any type.",
            "Step 6: Finish parsing the client preferences.",
            "Step 7: Score each format that the server actually offers.",
            "Step 8: Find matching ranges and select the most specific one before considering its weight.",
            "Step 9: Give an unmatched format zero weight so it cannot be selected.",
            "Step 10: Finish building the offered format scores.",
            "Step 11: Remove rejected formats, choose the highest weight, and use offered order for ties; return null without a match.",
            "Step 12: Finish the chooser so it can be called.",
            "Step 13: Compare JSON with text using fixed preferences and print the selected media type.",
            "Step 14: The output is application/json."
          ],
          "output": "application/json"
        },
        {
          "title": "Honor rejection and describe the response",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports valid ranges and q values without media parameters; no malformed input or duplicate ranges.\nfunction choose(header, offered) {\n  const ranges = (header ?? '*/*').split(',').map(entry => {\n    const [range, weight = 'q=1'] = entry.trim().toLowerCase().split(/\\s*;\\s*/);\n    const rank = range === '*/*' ? 0 : range.endsWith('/*') ? 1 : 2;\n    return { range, q: Number(weight.slice(2)), rank };\n  });\n  const ranked = offered.map(type => {\n    const family = type.split('/')[0] + '/*';\n    const match = ranges.filter(r => [type, family, '*/*'].includes(r.range))\n      .sort((a, b) => b.rank - a.rank)[0];\n    return { type, q: match?.q ?? 0 };\n  });\n  return ranked.filter(r => r.q > 0).sort((a, b) => b.q - a.q)[0]?.type ?? null;\n}\nconst offered = ['application/json', 'text/plain'];\nconst headers = ['application/json;q=0, */*;q=0.8', 'image/png', undefined];\nfor (const accept of headers) {\n  const type = choose(accept, offered);\n  if (type === null) {\n    console.log('406 Not Acceptable');\n    continue;\n  }\n  console.log('200 Content-Type: ' + type);\n  console.log('Vary: Accept');\n}",
          "walkthrough": [
            "Step 1: Read the supported input limits; this helper is not a complete header parser.",
            "Step 2: Define a chooser for valid Accept values and available lowercase media types.",
            "Step 3: Treat absent Accept as unrestricted and parse each comma-separated entry.",
            "Step 4: Normalize case and separate the optional quality weight from the range.",
            "Step 5: Assign specificity so exact ranges override family ranges and unrestricted wildcards.",
            "Step 6: Save each range with its numeric weight and specificity.",
            "Step 7: Finish parsing the ranges.",
            "Step 8: Score every available format independently.",
            "Step 9: Build its family wildcard, such as text/* for text/plain.",
            "Step 10: Keep only ranges matching the format, its family, or any format.",
            "Step 11: Select the most specific match, even if that match has zero weight.",
            "Step 12: Attach that match’s weight, or zero when nothing matches.",
            "Step 13: Finish scoring the available formats.",
            "Step 14: Discard zero weights, choose the highest weight, and use offered order for ties; otherwise return null.",
            "Step 15: Finish the helper.",
            "Step 16: List the two formats this endpoint can produce, with JSON first for tied weights.",
            "Step 17: Prepare an exact JSON rejection, an unavailable image request, and an absent Accept value.",
            "Step 18: Process the fixed preferences in a predictable order.",
            "Step 19: Choose a format using the current preference.",
            "Step 20: Check whether all available formats were unacceptable.",
            "Step 21: Print the rejection status used by this policy when nothing matches.",
            "Step 22: Skip successful response handling after rejection.",
            "Step 23: Finish the rejection branch.",
            "Step 24: Print the successful status and selected body format.",
            "Step 25: Print the cache instruction for responses selected using Accept.",
            "Step 26: Finish the loop after all three cases.",
            "Step 27: The output is 200 Content-Type: text/plain, then Vary: Accept, then 406 Not Acceptable, then 200 Content-Type: application/json, then Vary: Accept, each on its own line."
          ],
          "output": "200 Content-Type: text/plain\nVary: Accept\n406 Not Acceptable\n200 Content-Type: application/json\nVary: Accept"
        }
      ],
      "keyPoints": [
        "Accept describes response preferences; Content-Type describes the body sent.",
        "Missing q means one; q=0 rejects a format.",
        "Apply the most specific matching range before comparing format weights.",
        "406 concerns response choices; 415 concerns an unsupported request body format.",
        "Vary: Accept makes caches account for Accept when reusing responses.",
        "Choose one clear convention for format and version selection."
      ],
      "commonMistakes": [
        "Choosing a wildcard’s higher weight before checking a more specific rejection can send an unacceptable format.",
        "Treating Content-Type as a request for that response format confuses sent data with response preferences.",
        "Omitting Vary: Accept can let a cache reuse the wrong format.",
        "Using this limited teaching parser for arbitrary real headers ignores media parameters and malformed input."
      ],
      "links": [
        {
          "title": "HTTP Semantics: Accept",
          "url": "https://httpwg.org/specs/rfc9110.html#field.accept",
          "kind": "article",
          "language": "English",
          "why": "The Accept section gives concrete header examples and explains wildcard precedence."
        }
      ]
    },
    {
      "topicId": "rest-conditional-requests",
      "summary": "Conditional requests say when the server may read or change a resource. They help prevent one editor from silently replacing another editor’s changes.",
      "syntax": [
        {
          "title": "Conditional request headers and a weak response tag",
          "language": "javascript",
          "code": "const readCondition = 'If-None-Match: \"v1\"';\nconst writeCondition = 'If-Match: \"v1\"';\nconst weakTag = 'ETag: W/\"v1\"';",
          "parts": [
            {
              "part": "If-None-Match",
              "meaning": "For GET, a matching current tag means return 304 instead of the representation."
            },
            {
              "part": "If-Match",
              "meaning": "Apply the write only when a current strong tag matches."
            },
            {
              "part": "\"v1\"",
              "meaning": "The quotation marks belong to this entity tag."
            },
            {
              "part": "W/",
              "meaning": "This prefix marks a weak tag, which cannot satisfy If-Match."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Check before changing",
          "points": [
            "Think of two people editing copies of one shopping list. Without a check, the later save can erase the earlier change.",
            "That mistake is a lost update. A conditional request carries a precondition, a rule the server checks before doing the requested work.",
            "An ETag labels a representation version. If-None-Match on GET returns 304 Not Modified when a tag matches; see the earlier caching topic.",
            "If-Match on PUT, PATCH, or DELETE requires a matching strong tag. A changed resource normally causes 412 Precondition Failed, leaving it unchanged."
          ]
        },
        {
          "heading": "Let writers try safely",
          "points": [
            "Optimistic locking checks a version number or ETag without holding a lock between reading and writing. The rejected second writer reloads before retrying.",
            "Check and write together as one indivisible operation; otherwise both editors could pass the check. The example updates its shopping-list version immediately.",
            "A server requiring a missing precondition can return 428 Precondition Required. Explain which header the client must send next.",
            "A strong ETag tracks byte changes; a weak ETag, marked W/, permits equivalent content with different bytes. If-Match never accepts weak matches."
          ]
        }
      ],
      "terms": [
        {
          "term": "lost update",
          "meaning": "One writer accidentally replaces changes saved by another writer."
        },
        {
          "term": "precondition",
          "meaning": "A precondition is a rule checked before carrying out a request."
        },
        {
          "term": "optimistic locking",
          "meaning": "Optimistic locking checks a saved version without holding a lock while someone edits."
        },
        {
          "term": "strong ETag",
          "meaning": "A strong ETag changes whenever the representation bytes change."
        }
      ],
      "examples": [
        {
          "title": "Reject the second writer",
          "language": "javascript",
          "environment": "node",
          "code": "// Existing resource only; one strong tag per condition, no lists, wildcards, or weak tags.\nconst store = { version: 1, text: \"milk\" };\nconst tag = () => `\"v${store.version}\"`;\nfunction request(method, condition, text) {\n  if (method === \"GET\") return condition === tag() ? 304 : 200;\n  if (condition === undefined) return 428;\n  if (condition !== tag()) return 412;\n  store.text = text; store.version += 1; return 204;\n}\nconst saved = tag();\nconsole.log(request(\"GET\", saved));\nconsole.log(request(\"PUT\", saved, \"milk, bread\"));\nconsole.log(request(\"PUT\", saved, \"milk, rice\"));\nconsole.log(request(\"PUT\", undefined, \"eggs\"));",
          "walkthrough": [
            "Step 1: The comment limits header support so simple equality is valid for these fixed strong tags.",
            "Step 2: Keep one fake list and its current version in memory.",
            "Step 3: Build the quoted ETag from the current version.",
            "Step 4: Define the helper that handles a fixed GET or PUT request.",
            "Step 5: For GET, return 304 for the matching If-None-Match value; otherwise return 200.",
            "Step 6: For this write policy, reject a missing If-Match value with 428.",
            "Step 7: Reject a stale If-Match value with 412 before changing the store.",
            "Step 8: Save the text, advance its version immediately, and return 204 without a body.",
            "Step 9: Keep the original tag to represent the version both editors read.",
            "Step 10: Print the unchanged GET result.",
            "Step 11: Print the first writer’s successful save result.",
            "Step 12: Print the second writer’s rejection because its saved tag is now stale.",
            "Step 13: Print the rejection for a write with no precondition.",
            "Step 14: The output is exactly \"304\\n204\\n412\\n428\"; each \\n separates printed lines."
          ],
          "output": "304\n204\n412\n428"
        }
      ],
      "keyPoints": [
        "Matching If-None-Match on GET produces 304 with no response body.",
        "Stale If-Match normally produces 412 and prevents the write.",
        "Use 428 when your policy requires a missing precondition.",
        "Compare and update atomically, meaning as one indivisible operation.",
        "If-Match needs strong comparison; If-None-Match uses weak comparison.",
        "After a conflict, reload and reconcile edits before retrying."
      ],
      "commonMistakes": [
        "Checking the version separately from the write leaves a race between writers.",
        "Removing W/ to satisfy If-Match incorrectly treats a weak tag as strong.",
        "Blindly retrying a stale save can erase changes the other writer intended."
      ],
      "links": [
        {
          "title": "HTTP Semantics: Conditional Requests",
          "url": "https://httpwg.org/specs/rfc9110.html#conditional.requests",
          "kind": "article",
          "language": "English",
          "why": "Read the If-Match and If-None-Match examples alongside their exact rules."
        }
      ]
    },
    {
      "topicId": "rest-long-running",
      "summary": "Long work can become a job resource that the client checks later. This avoids keeping the original request open until the work finishes.",
      "syntax": [
        {
          "title": "Job acceptance response headers",
          "language": "javascript",
          "code": "const status = \"202 Accepted\";\nconst location = \"Location: /exports/job-a\";\nconst delay = \"Retry-After: 5\";",
          "parts": [
            {
              "part": "202 Accepted",
              "meaning": "The server accepted the request, but the work has not necessarily finished or succeeded."
            },
            {
              "part": "Location: /exports/job-a",
              "meaning": "In this API contract, the client checks this job status resource."
            },
            {
              "part": "Retry-After: 5",
              "meaning": "This example asks the client to wait five seconds before its next check."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Take a ticket",
          "points": [
            "Think of ordering food and receiving a numbered ticket. A long operation creates a job resource, a saved record describing the work.",
            "POST /exports creates that job and promptly returns 202 Accepted. Accepted means work was accepted, not that it finished or will succeed.",
            "In this pattern, Location points to the job status resource. An optional Retry-After header suggests how long to wait before checking again.",
            "Polling means making repeated GET requests to that resource. A hosting platform or forwarding server may impose request time limits, making tickets useful."
          ]
        },
        {
          "heading": "Check the ticket",
          "points": [
            "The job reports pending, running, done, or failed. Pending means waiting to start; running means processing; failed includes a useful error.",
            "A successful status read can return 200 even while work is unfinished. The example advances its ticket through fixed states using a counter.",
            "Completion can return 303 See Other with Location pointing to the result. Alternatively, return a result link or the result inside the status response.",
            "See the later webhook topic for pushed completion notices, and the Server-Sent Events topic for one-way server messages, as alternatives to polling."
          ]
        }
      ],
      "terms": [
        {
          "term": "job resource",
          "meaning": "A job resource records one operation and exposes its progress or outcome."
        },
        {
          "term": "polling",
          "meaning": "Polling repeatedly asks for the latest state of an operation."
        },
        {
          "term": "Retry-After",
          "meaning": "Retry-After suggests a delay or date before a follow-up request."
        },
        {
          "term": "303 See Other",
          "meaning": "This response directs the client to retrieve another resource with GET in this pattern."
        }
      ],
      "examples": [
        {
          "title": "Follow a fixed job ticket",
          "language": "javascript",
          "environment": "node",
          "code": "// Fixed job states only; no worker, timers, persistence, or network requests.\nconst jobs = [{ id: \"job-a\", states: [\"pending\", \"running\", \"done\"], poll: 0 }];\nfunction poll(job) {\n  const state = job.states[Math.min(job.poll++, job.states.length - 1)];\n  return { status: state === \"done\" ? 303 : 200, state, location: state === \"done\" ? \"/files/export-a\" : null };\n}\nconsole.log(\"202 /exports/job-a\");\nfor (let attempt = 0; attempt < 3; attempt++) {\n  const result = poll(jobs[0]);\n  console.log(`${result.status} ${result.state}${result.location ? \" \" + result.location : \"\"}`);\n}",
          "walkthrough": [
            "Step 1: The comment identifies a state model rather than a running background worker.",
            "Step 2: Keep a fixed job list with one ticket, three states, and a poll counter.",
            "Step 3: Define a helper to read the next modeled state.",
            "Step 4: Advance the counter and keep the last state after completion.",
            "Step 5: Return 200 for unfinished states or 303 with a result location when done.",
            "Step 6: Print the modeled initial acceptance status and job location.",
            "Step 7: Perform exactly three local polls so the result stays predictable.",
            "Step 8: Read the next state of the fixed job.",
            "Step 9: Print that poll’s status, state, and result location when present.",
            "Step 10: The output is exactly \"202 /exports/job-a\\n200 pending\\n200 running\\n303 done /files/export-a\"; each \\n separates printed lines."
          ],
          "output": "202 /exports/job-a\n200 pending\n200 running\n303 done /files/export-a"
        }
      ],
      "keyPoints": [
        "202 confirms acceptance, not completion.",
        "A job identifier names a resource clients can read later.",
        "Document Location and Retry-After in the job response contract.",
        "A 200 status read can describe pending or running work.",
        "Finished work can redirect with 303 or include a result link or result.",
        "Failed jobs expose errors; clients stop polling terminal states and set an overall waiting limit."
      ],
      "commonMistakes": [
        "Treating 202 as proof of success hides failures that happen later.",
        "Polling continuously without respecting suggested delays creates unnecessary load.",
        "Returning failed without an error leaves the caller unable to respond usefully."
      ],
      "links": [
        {
          "title": "Asynchronous Request-Reply pattern",
          "url": "https://learn.microsoft.com/en-us/azure/architecture/patterns/asynchronous-request-reply",
          "kind": "article",
          "language": "English",
          "why": "The sequence diagram follows acceptance, status checks, and the final result."
        }
      ]
    },
    {
      "topicId": "rest-bulk-partial-soft-delete",
      "summary": "Batch requests group work, selected fields reduce response size, and soft deletes keep records for possible restoration. Each needs clear rules for callers.",
      "syntax": [
        {
          "title": "A batch route and a selected-fields request",
          "language": "javascript",
          "code": "const batch = \"POST /items/batch-delete\";\nconst selected = \"GET /items?fields=id,name\";",
          "parts": [
            {
              "part": "/items/batch-delete",
              "meaning": "This example route accepts several deletion targets in one request body."
            },
            {
              "part": "fields=id,name",
              "meaning": "This custom query option asks for only id and name in returned items."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Group work and trim replies",
          "points": [
            "Think of handing over one shopping list instead of making separate trips. Bulk operations put several actions into one batch endpoint, a shared URL.",
            "Set a batch size limit. Choose per-item outcomes, like 207 Multi-Status, or all-or-nothing, where every change succeeds together or none does.",
            "207 comes from a file-management extension called WebDAV and normally uses XML, a tagged data format. Document any custom JSON results explicitly.",
            "Idempotent means repeating a request keeps the same intended effect. A fields query parameter can select fewer properties, reducing bytes sent; its format is API-specific."
          ]
        },
        {
          "heading": "Hide before removing",
          "points": [
            "Soft delete stores a deletedAt date instead of removing the row. Like crossing out a list entry, it leaves information available for restoration.",
            "Every normal query must exclude deleted rows, including joins that combine related records. The example filters crossed-out items before selecting fields.",
            "Unique indexes, database rules preventing duplicate values, may still include hidden rows. Decide whether deleted names stay reserved and handle conflicts when restoring.",
            "Restore by clearing deletedAt after checking permissions and conflicts. Real deletion may still be needed for personal data and legal rules; 204 deletes have no body."
          ]
        }
      ],
      "terms": [
        {
          "term": "bulk operation",
          "meaning": "A bulk operation handles several items in one request."
        },
        {
          "term": "idempotent",
          "meaning": "Repeating a request has the same intended effect as performing it once."
        },
        {
          "term": "soft delete",
          "meaning": "Soft delete marks a record as deleted while retaining its stored data."
        },
        {
          "term": "unique index",
          "meaning": "A unique index prevents duplicate values among the records it covers."
        }
      ],
      "examples": [
        {
          "title": "Cross out items and return fewer fields",
          "language": "javascript",
          "environment": "node",
          "code": "// Custom per-item JSON results; fixed small batch, no database constraints or restoration.\nconst rows = [{ id: \"a\", name: \"Cup\", deletedAt: null }, { id: \"b\", name: \"Pen\", deletedAt: null }];\nfunction removeMany(ids) {\n  if (ids.length > 2) throw new Error(\"Batch too large\");\n  return ids.map(id => {\n    const row = rows.find(item => item.id === id);\n    if (!row) return { id, status: 404 };\n    row.deletedAt ??= \"2026-01-01T00:00:00Z\"; return { id, status: 204 };\n  });\n}\nconsole.log(JSON.stringify(removeMany([\"a\", \"missing\"])));\nconsole.log(JSON.stringify(removeMany([\"a\"])));\nconsole.log(JSON.stringify(rows.filter(row => row.deletedAt === null).map(({ id, name }) => ({ id, name }))));",
          "walkthrough": [
            "Step 1: The comment identifies a custom batch format and excludes database and restore behavior.",
            "Step 2: Create two fake rows with no deletion date.",
            "Step 3: Define the batch helper to accept a list of item identifiers.",
            "Step 4: Reject more than two targets; this small limit is a teaching choice.",
            "Step 5: Build one outcome object for every requested identifier.",
            "Step 6: Find the requested row in memory.",
            "Step 7: Return a per-item 404 when that identifier does not exist.",
            "Step 8: Set a fixed deletion date only if absent, then report a bodyless item deletion as 204.",
            "Step 9: Print the successful deletion and the missing-item outcome.",
            "Step 10: Repeat the deletion and print success while preserving its original deletion date.",
            "Step 11: Exclude deleted rows, select only id and name, and print the reduced response.",
            "Step 12: The output is exactly \"[{\\\"id\\\":\\\"a\\\",\\\"status\\\":204},{\\\"id\\\":\\\"missing\\\",\\\"status\\\":404}]\\n[{\\\"id\\\":\\\"a\\\",\\\"status\\\":204}]\\n[{\\\"id\\\":\\\"b\\\",\\\"name\\\":\\\"Pen\\\"}]\"; each \\n separates printed lines."
          ],
          "output": "[{\"id\":\"a\",\"status\":204},{\"id\":\"missing\",\"status\":404}]\n[{\"id\":\"a\",\"status\":204}]\n[{\"id\":\"b\",\"name\":\"Pen\"}]"
        }
      ],
      "keyPoints": [
        "Bound batch size and choose independent outcomes or all-or-nothing changes.",
        "A custom JSON batch report must define its format; 207 alone does not define it.",
        "An idempotent retry preserves the intended effect even when response statuses differ.",
        "Selected fields reduce response bytes but must still obey field access permissions.",
        "Soft deletion needs filtering across all ordinary reads and a clear uniqueness policy.",
        "Restoration can conflict; permanent removal may still be required."
      ],
      "commonMistakes": [
        "Returning one success flag for independent batch outcomes hides failed items.",
        "Allowing arbitrary field selection can expose protected properties.",
        "Filtering only list queries can leak deleted rows through detail reads or joins.",
        "Assuming soft deletion erases personal data leaves the retained row in storage."
      ],
      "links": [
        {
          "title": "Soft delete",
          "url": "https://google.aip.dev/164",
          "kind": "article",
          "language": "English",
          "why": "The short guidance explains retaining, hiding, restoring, and permanently removing resources."
        }
      ]
    },
    {
      "topicId": "rest-caching",
      "summary": "Caching keeps a response for reuse. Clear cache rules save waiting time, server work, and transfer cost.",
      "syntax": [
        {
          "title": "Set caching rules and send a validator",
          "language": "javascript",
          "code": "app.get('/catalog', (req, res) => {\n  res.set('Cache-Control', 'public, max-age=60');\n  res.json({ items: [] });\n});",
          "parts": [
            {
              "part": "public",
              "meaning": "Allow shared caches to store this response."
            },
            {
              "part": "max-age=60",
              "meaning": "Allow reuse while the stored response age remains within sixty seconds."
            },
            {
              "part": "res.json({ items: [] })",
              "meaning": "Send JSON and let the default Express ETag support describe this representation."
            }
          ]
        },
        {
          "title": "Send the saved ETag back",
          "language": "javascript",
          "code": "const response = await fetch(url, {\n  headers: { 'If-None-Match': savedTag, 'Cache-Control': 'max-age=0' }\n});",
          "parts": [
            {
              "part": "'If-None-Match'",
              "meaning": "Ask whether the saved representation still matches the server version."
            },
            {
              "part": "savedTag",
              "meaning": "Reuse the exact ETag value from the earlier response."
            },
            {
              "part": "'Cache-Control': 'max-age=0'",
              "meaning": "Request validation without Node adding a no-cache header that bypasses the Express freshness check."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Keep a useful copy",
          "points": [
            "A cache is a place that keeps a response for reuse. Think of saving a menu instead of requesting another copy.",
            "Reusing a suitable copy avoids waiting for another full download. It also reduces server load and the cost of transferring the same data.",
            "GET answers can be cached when their rules allow it. POST answers normally are not; explicit rules and cache support are needed.",
            "Cache the representation actually sent to the caller. Two formats or languages may need separate stored copies, even for the same resource."
          ]
        },
        {
          "heading": "Tell caches what to do",
          "points": [
            "Cache-Control carries directives, which are instructions for caches. max-age=60 permits reuse while the stored response age stays within sixty seconds.",
            "no-store tells caches never to keep this response. no-cache permits storage but requires asking the server before every reuse.",
            "public permits shared-cache storage; private permits personal caches but forbids shared ones. A shared cache serves multiple callers, unlike a browser cache.",
            "immutable says the representation will stay unchanged during its fresh lifetime. Use it for versioned resources, where changed content gets another URL."
          ]
        },
        {
          "heading": "Ask whether the copy changed",
          "points": [
            "An ETag is a fingerprint identifying a representation version. Keep its complete header value rather than trying to interpret its characters.",
            "Send that value in If-None-Match on the next GET. When it still matches, the server returns 304 Not Modified with no body.",
            "Use the previously saved body after 304. If the representation changed, the server sends 200 with a new body and tag.",
            "Last-Modified gives a change date; send it back in If-Modified-Since to ask whether content changed. Prefer ETag when both exist."
          ]
        },
        {
          "heading": "Separate copies safely",
          "points": [
            "Vary names request headers that select different copies. Vary: Accept-Encoding separates answers according to the compression formats that clients accept.",
            "With default settings, Express 5 creates weak ETags for res.send and res.json. Weak means equivalent content, without promising identical bytes.",
            "Express handles a matching conditional GET when sending these answers. The examples manually save the tag and send it back using fetch.",
            "Node fetch has no automatic browser-style response cache here. Like checking the saved menu, the second call asks whether its copy still applies."
          ]
        },
        {
          "heading": "Prevent private data leaks",
          "points": [
            "A typical bug marks a personal answer public. A shared cache may then reuse one person’s answer for someone else.",
            "Choose private for personal answers that may be stored locally, or no-store for sensitive answers that must not be kept.",
            "RFC 9111 defines the general caching rules. Keep personal answers private so that no shared cache can reuse them for another caller."
          ]
        }
      ],
      "terms": [
        {
          "term": "cache",
          "meaning": "A cache keeps responses so they can be reused."
        },
        {
          "term": "directive",
          "meaning": "A directive is an instruction inside Cache-Control."
        },
        {
          "term": "shared cache",
          "meaning": "A shared cache stores responses for more than one caller."
        },
        {
          "term": "ETag",
          "meaning": "An ETag identifies a representation version for later comparison."
        },
        {
          "term": "weak ETag",
          "meaning": "A weak ETag promises equivalent content without promising identical bytes."
        },
        {
          "term": "immutable",
          "meaning": "immutable tells caches that a representation will stay unchanged during its fresh lifetime."
        }
      ],
      "examples": [
        {
          "title": "An unchanged menu",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.get('/menu', (req, res) => res.set('Cache-Control', 'public, max-age=60').json({ item: 'soup' }));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst first = await fetch(`${base}/menu`);\nconst tag = first.headers.get('etag');\nconsole.log(first.status, JSON.stringify(await first.json()));\nconst second = await fetch(`${base}/menu`, { headers: { 'If-None-Match': tag, 'Cache-Control': 'max-age=0' } });\nconsole.log(second.status, JSON.stringify(await second.text()));\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express to build the local API.",
            "Step 2: Create the server that will answer these requests.",
            "Step 3: Send a reusable menu and let Express generate its ETag.",
            "Step 4: Start the server on a free port.",
            "Step 5: Wait until the server can accept the example requests.",
            "Step 6: Build the local address from the assigned port.",
            "Step 7: Fetch the initial representation.",
            "Step 8: Save the exact version tag for comparison.",
            "Step 9: Print the first response and consume its body.",
            "Step 10: Send the saved tag and request validation without Node adding a no-cache header that bypasses Express freshness checks.",
            "Step 11: Print the 304 status and its empty body without parsing JSON.",
            "Step 12: Close the server so the program ends.",
            "Step 13: Output: 200 {\"item\":\"soup\"} | 304 \"\""
          ],
          "output": "200 {\"item\":\"soup\"}\n304 \"\""
        },
        {
          "title": "Fix a personal response marked public",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.get('/unsafe', (req, res) => res.set('Cache-Control', 'public, max-age=60').json({ owner: 'reader' }));\napp.get('/profile', (req, res) => res.set('Cache-Control', 'private, no-cache').json({ owner: 'reader' }));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst unsafe = await fetch(`${base}/unsafe`);\nconsole.log('bug', unsafe.status, unsafe.headers.get('cache-control'));\nawait unsafe.text();\nconst first = await fetch(`${base}/profile`);\nconst tag = first.headers.get('etag');\nconsole.log('fixed', first.status, first.headers.get('cache-control'), JSON.stringify(await first.json()));\nconst second = await fetch(`${base}/profile`, { headers: { 'If-None-Match': tag, 'Cache-Control': 'max-age=0' } });\nconsole.log('fixed', second.status, JSON.stringify(await second.text()));\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express to build the local API.",
            "Step 2: Create the server that will answer these requests.",
            "Step 3: Create the deliberate bug: a personal response allowed into shared caches.",
            "Step 4: Fix the policy by allowing only personal storage with validation before reuse.",
            "Step 5: Start the server on a free port.",
            "Step 6: Wait until the server can accept the example requests.",
            "Step 7: Build the local address from the assigned port.",
            "Step 8: Inspect the buggy route locally without using a real shared cache.",
            "Step 9: Print the unsafe policy so the cause is visible.",
            "Step 10: Consume the demonstration response body.",
            "Step 11: Get the profile under the corrected cache rules.",
            "Step 12: Save its validator for the next request.",
            "Step 13: Print the corrected policy and initial profile body.",
            "Step 14: Send the saved tag and request validation without Node adding a no-cache header that bypasses Express freshness checks.",
            "Step 15: Confirm that the fixed route returns 304 with no body.",
            "Step 16: Close the server so the program ends.",
            "Step 17: Output: bug 200 public, max-age=60 | fixed 200 private, no-cache {\"owner\":\"reader\"} | fixed 304 \"\""
          ],
          "output": "bug 200 public, max-age=60\nfixed 200 private, no-cache {\"owner\":\"reader\"}\nfixed 304 \"\""
        }
      ],
      "keyPoints": [
        "max-age controls freshness; no-cache requires validation.",
        "no-store forbids storage of the response.",
        "private excludes shared caches.",
        "An unchanged conditional GET returns 304 with no body.",
        "Express creates weak ETags by default for JSON and send responses."
      ],
      "commonMistakes": [
        "Treating no-cache as no-store confuses validation with storage.",
        "Marking a personal response public can expose private data.",
        "Calling response.json() on a 304 fails because there is no JSON body."
      ],
      "links": [
        {
          "title": "Prevent unnecessary network requests with the HTTP Cache",
          "url": "https://web.dev/articles/http-cache",
          "kind": "article",
          "language": "English",
          "why": "Explains stored responses and cache headers with practical examples."
        }
      ]
    },
    {
      "topicId": "rest-idempotency-retries",
      "summary": "Retries repeat a request when its outcome is unclear. Prevent repeated calls from creating duplicate orders or payments.",
      "syntax": [
        {
          "title": "Repeat one order with the same key",
          "language": "javascript",
          "code": "const response = await fetch(orderUrl, {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json', 'Idempotency-Key': orderKey },\n  body: JSON.stringify(order)\n});",
          "parts": [
            {
              "part": "method: 'POST'",
              "meaning": "Sends an order creation request that needs server support for safe retries."
            },
            {
              "part": "'Idempotency-Key': orderKey",
              "meaning": "Reuses one key for retries of the same logical order."
            },
            {
              "part": "JSON.stringify(order)",
              "meaning": "Sends the same order data on every retry."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Avoid a second order",
          "points": [
            "A lost receipt does not mean a shop missed your order. Timeouts, lost answers, and double clicks can repeat requests after work finished.",
            "Idempotent means repeating a request has the same intended effect as sending it once. GET, PUT, and DELETE qualify; repeated POST requests can create two orders.",
            "An idempotency key identifies one intended action, like a receipt number. The client sends its unique value in Idempotency-Key and reuses it for retries.",
            "The server stores that key with the body, result, and expiry time. During that period, matching retries receive the saved result instead of another order."
          ]
        },
        {
          "heading": "Retry with limits",
          "points": [
            "If the same key arrives with a different body, this server returns 409 Conflict. Its receipt number cannot describe two different purchases.",
            "Exponential backoff means growing waits between retries; jitter adds a little randomness. Stop after limited attempts and retry only temporary failures.",
            "The example keeps results for one minute in memory and handles requests sequentially. Real servers need shared storage and one indivisible check-and-save operation.",
            "RFC 9110 permits retrying idempotent requests after connection failures. Their status codes can still differ; retrying a completed DELETE may return 404."
          ]
        }
      ],
      "terms": [
        {
          "term": "idempotent",
          "meaning": "Repeating the same request has the same intended effect as sending it once."
        },
        {
          "term": "idempotency key",
          "meaning": "A client value that lets a supporting server recognize retries of one intended action."
        },
        {
          "term": "exponential backoff",
          "meaning": "Increasing the wait between retry attempts by multiplying the previous delay."
        },
        {
          "term": "jitter",
          "meaning": "A small random change to retry delays that spreads clients' next attempts."
        }
      ],
      "examples": [
        {
          "title": "Repeated orders with and without a receipt key",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport { once } from 'node:events';\nconst app = express();\napp.use(express.json());\nconst orders = [], saved = new Map();\napp.post('/orders', (req, res) => {\n  const key = req.get('Idempotency-Key'), body = JSON.stringify(req.body);\n  let previous = saved.get(key);\n  if (previous && previous.expires <= Date.now()) { saved.delete(key); previous = undefined; }\n  if (previous && previous.body !== body) return res.status(409).json({ error: 'Key body mismatch' });\n  if (previous) return res.status(201).json(previous.order);\n  const order = { id: orders.length + 1 };\n  orders.push(order);\n  if (key) saved.set(key, { body, order, expires: Date.now() + 60_000 });\n  res.status(201).json(order);\n});\nconst server = app.listen(0);\nawait once(server, 'listening');\nconst url = `http://127.0.0.1:${server.address().port}/orders`;\nfor (const [key, item] of [['', 'book'], ['', 'book'], ['order-1', 'book'], ['order-1', 'book'], ['order-1', 'pen']]) {\n  const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(key ? { 'Idempotency-Key': key } : {}) }, body: JSON.stringify({ item }) });\n  await response.text();\n  console.log(key || 'no-key', item, response.status, orders.length);\n}\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express for the order endpoint.",
            "Step 2: Import once to wait for the listening event.",
            "Step 3: Create the server that receives every attempt.",
            "Step 4: Read JSON bodies so repeated order data can be compared.",
            "Step 5: Keep created orders and saved key results in separate memory collections.",
            "Step 6: Handle each order attempt in the same POST handler.",
            "Step 7: Read the optional key and turn the parsed body into comparable text.",
            "Step 8: Look up an earlier result for this key.",
            "Step 9: Remove an expired result so it no longer prevents a new order.",
            "Step 10: Reject a reused key when its body describes a different order.",
            "Step 11: Return the saved order and original success status when the request matches.",
            "Step 12: Give a new order the next local number.",
            "Step 13: Record the order only after the duplicate checks pass.",
            "Step 14: Remember keyed requests and their results for one minute.",
            "Step 15: Return the newly created order with status 201.",
            "Step 16: Start on a free port for the local requests.",
            "Step 17: Wait until that port accepts requests.",
            "Step 18: Build the local order address.",
            "Step 19: Try two unkeyed orders, two matching keyed orders, and one changed body in order.",
            "Step 20: Send each body and include the header only when a key exists.",
            "Step 21: Read the answer completely before the next attempt.",
            "Step 22: Print the key label, item, status, and total number of orders.",
            "Step 23: Close the server after all attempts.",
            "Step 24: Unkeyed calls create two orders; matching keyed calls add only one; the changed body gets 409 and leaves three orders."
          ],
          "output": "no-key book 201 1\nno-key book 201 2\norder-1 book 201 3\norder-1 book 201 3\norder-1 pen 409 3"
        }
      ],
      "keyPoints": [
        "A missing answer does not prove that the server did no work.",
        "POST needs an explicit server policy before clients can safely retry it.",
        "Reuse one key and the same body for one intended action.",
        "Stored results expire, so the retry guarantee has a time limit.",
        "Back off, add jitter, and stop after a bounded number of attempts."
      ],
      "commonMistakes": [
        "Making a fresh key for every retry defeats duplicate prevention.",
        "Assuming every server supports Idempotency-Key can create duplicates.",
        "Using only an in-memory map across several servers loses protection between processes or restarts.",
        "Copying this body-text comparison into production ignores field order, user boundaries, and concurrent requests."
      ],
      "links": [
        {
          "title": "Idempotent requests — Stripe API Reference",
          "url": "https://docs.stripe.com/api/idempotent_requests",
          "kind": "article",
          "language": "English",
          "why": "Explains how a repeated request key prevents creating the same thing twice."
        }
      ]
    },
    {
      "topicId": "rest-rate-limiting",
      "summary": "Rate limiting caps how often a caller can use an API. Throttling controls the pace, sometimes by delaying calls or rejecting extra ones.",
      "syntax": [
        {
          "title": "Ask a caller to wait",
          "language": "javascript",
          "code": "res.set('Retry-After', String(waitSeconds))\n  .status(429).json({ error: 'Too many requests' });",
          "parts": [
            {
              "part": "String(waitSeconds)",
              "meaning": "Writes the remaining wait as a whole number of seconds."
            },
            {
              "part": ".status(429)",
              "meaning": "Reports that this caller has sent too many requests."
            },
            {
              "part": ".json({ error: 'Too many requests' })",
              "meaning": "Explains why this request was rejected."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Share a limited service",
          "points": [
            "Imagine a shop giving each customer three turns per minute. API limits similarly reduce abuse, share access fairly, control cost, and protect databases.",
            "A fixed window counts calls within a set period, then resets. Calls near opposite sides of a reset can still form a burst.",
            "A sliding window counts calls within the most recent period instead of resetting together. A token bucket refills stored permissions; each request spends one.",
            "A limit key groups calls by IP address, user, or API key, a value identifying a caller. Shared addresses can make unrelated users share limits."
          ]
        },
        {
          "heading": "Tell callers when to return",
          "points": [
            "Return 429 Too Many Requests with Retry-After to tell callers when to try again. That header can contain seconds or an HTTP date.",
            "Many APIs add RateLimit headers to describe allowances and remaining calls. Read their documentation because names and formats differ between services.",
            "A good client stops sending, waits for Retry-After, then uses backoff if failures continue. Repeating immediately adds pressure without creating more allowance.",
            "The example gives one address three turns, like the shop. A manually advanced clock shows a reset without waiting; real code reads time."
          ]
        }
      ],
      "terms": [
        {
          "term": "fixed window",
          "meaning": "A counting period whose allowance resets when that period ends."
        },
        {
          "term": "sliding window",
          "meaning": "A moving period that counts recent calls as older calls leave the period."
        },
        {
          "term": "token bucket",
          "meaning": "A refillable allowance where each call spends one stored permission."
        },
        {
          "term": "limit key",
          "meaning": "The value used to group requests under the same allowance."
        }
      ],
      "examples": [
        {
          "title": "Three turns before the counter resets",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport { once } from 'node:events';\nconst app = express();\nconst windows = new Map();\nlet clock = 0;\napp.get('/orders', (req, res) => {\n  const key = req.ip;\n  let window = windows.get(key);\n  if (!window || clock >= window.ends) window = { count: 0, ends: clock + 60_000 };\n  windows.set(key, window);\n  window.count += 1;\n  if (window.count > 3) return res.set('Retry-After', String(Math.ceil((window.ends - clock) / 1000))).status(429).send('Wait');\n  res.json([]);\n});\nconst server = app.listen(0);\nawait once(server, 'listening');\nconst url = `http://127.0.0.1:${server.address().port}/orders`;\nfor (const time of [0, 0, 0, 0, 60_000]) {\n  clock = time;\n  const response = await fetch(url);\n  await response.text();\n  console.log(response.status, response.headers.get('Retry-After') ?? '-');\n}\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express to serve the limited resource.",
            "Step 2: Import once so requests start after listening begins.",
            "Step 3: Create the server that applies the limit.",
            "Step 4: Keep each caller's counter and reset point in a map.",
            "Step 5: Start a manual clock at zero to show predictable waiting seconds.",
            "Step 6: Apply the counter before answering the order request.",
            "Step 7: Group calls by their connection's IP address.",
            "Step 8: Look up that address's current window.",
            "Step 9: Start a new one-minute window when none exists or the previous one ended.",
            "Step 10: Store the current window for the next call.",
            "Step 11: Count this attempt against its allowance.",
            "Step 12: Reject attempts beyond three and round the remaining wait upward to whole seconds.",
            "Step 13: Answer accepted calls with an empty order list.",
            "Step 14: Listen on a free port for local calls.",
            "Step 15: Wait until the server accepts requests.",
            "Step 16: Build the local resource address.",
            "Step 17: Make four calls in one window and one after its reset.",
            "Step 18: Advance the manual clock to the selected moment.",
            "Step 19: Make the next request from the same local caller.",
            "Step 20: Read its body so the request completes before continuing.",
            "Step 21: Print the status and wait header, using a dash when the header is absent.",
            "Step 22: Close the server after demonstrating the reset.",
            "Step 23: Three calls return 200, the fourth returns 429 with 60 seconds, and the next window returns 200."
          ],
          "output": "200 -\n200 -\n200 -\n429 60\n200 -"
        }
      ],
      "keyPoints": [
        "Choose limits according to the cost of each operation.",
        "Choose a caller key that matches the fairness you need.",
        "A fixed window is simple but permits bursts near reset boundaries.",
        "Send 429 and a useful Retry-After value when rejecting excess calls.",
        "Clients should wait instead of immediately repeating rejected calls."
      ],
      "commonMistakes": [
        "Using a separate memory counter on every server multiplies the overall allowance.",
        "Using one IP address as one person can unfairly limit users sharing a connection.",
        "Leaving expired map entries forever wastes memory as new callers arrive.",
        "Copying the manual clock into a real server prevents windows from expiring automatically."
      ],
      "links": [
        {
          "title": "API4:2023 Unrestricted Resource Consumption — OWASP API Security",
          "url": "https://api-security.owasp.org/editions/2023/en/0xa4-unrestricted-resource-consumption/",
          "kind": "article",
          "language": "English",
          "why": "Uses concrete abuse examples and explains why request frequency and resource limits matter."
        }
      ]
    },
    {
      "topicId": "rest-auth-vs-authz",
      "summary": "Authentication checks who the caller is. Authorization checks what that caller may do with a particular resource.",
      "explanation": [
        {
          "heading": "Two different questions",
          "points": [
            "Authentication checks who you are; authorization checks what you may do. Think of showing a library card before opening your own reserved locker.",
            "A valid identity does not grant access to every record. Someone else’s order still needs an access check after your identity is known.",
            "A credential is proof presented by the caller, such as a password or token. Treat it as secret because possession may enable access.",
            "A Bearer token is a credential usable by whoever holds it. The Authorization header carries it as Bearer followed by the token."
          ]
        },
        {
          "heading": "Ways to identify callers",
          "points": [
            "Basic authentication sends an encoded username and password in Authorization. Encoding is reversible, so Basic still requires HTTPS to protect those secrets.",
            "An API key usually identifies a calling program or project. It does not automatically prove which person owns an order.",
            "A session cookie holds an identifier that points to saved login state on the server. Browsers can attach cookies automatically under cookie rules.",
            "Tokens carry or reference access information and are commonly sent explicitly in headers. Choose their storage, expiry, and revocation rules carefully."
          ]
        },
        {
          "heading": "Choose the response",
          "points": [
            "For a missing or invalid credential, use 401 and include WWW-Authenticate. That header tells the caller which authentication scheme this resource expects.",
            "Use 403 when a recognized caller lacks permission. For example, an ordinary reader may be unable to perform an administrator action.",
            "A server can return 404 to hide that a forbidden resource exists. Apply that policy consistently to reduce clues from guessed identifiers.",
            "RFC 9110 defines these HTTP status meanings. Returning a different status does not replace the access check that prevents data disclosure."
          ]
        },
        {
          "heading": "Check the particular resource",
          "points": [
            "A role is a named group of permissions, such as reader or administrator. Check the role before allowing an action reserved for that group.",
            "An ownership check compares the resource owner with the authenticated caller. Get the caller identity from trusted authentication results, never the request body.",
            "Check authorization on every request and every resource. Repeat checks for updates and deletes, even when the caller already read the record.",
            "For lists, filter results to permitted records too. Checking only one detail route still leaves a separate way to expose other people’s orders."
          ]
        },
        {
          "heading": "Fix the missing ownership check",
          "points": [
            "Insecure direct object reference means an exposed identifier lets a caller reach someone else’s record because access checks are missing.",
            "The buggy example confirms login and returns the requested order immediately. The fixed route compares owners before returning any order data.",
            "Like the reserved locker, the token gets you through the entrance. The owner comparison decides whether this particular order is yours to read."
          ]
        }
      ],
      "terms": [
        {
          "term": "authentication",
          "meaning": "Authentication checks the identity of the caller."
        },
        {
          "term": "authorization",
          "meaning": "Authorization checks which actions a caller may perform on a resource."
        },
        {
          "term": "credential",
          "meaning": "A credential is proof the caller presents to establish identity."
        },
        {
          "term": "Bearer token",
          "meaning": "A Bearer token is a secret credential usable by whoever holds it."
        },
        {
          "term": "role",
          "meaning": "A role is a named group of permissions."
        },
        {
          "term": "insecure direct object reference",
          "meaning": "Insecure direct object reference exposes another person’s record through an identifier without sufficient access checks."
        }
      ],
      "examples": [
        {
          "title": "Missing credentials and a forbidden action",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\nconst tokens = new Map([['reader-token', { id: 'u1', role: 'reader' }]]);\napp.use((req, res, next) => { req.user = tokens.get(req.get('Authorization')?.replace(/^Bearer /, '')); if (!req.user) return res.set('WWW-Authenticate', 'Bearer').sendStatus(401); next(); });\napp.get('/admin', (req, res) => res.sendStatus(req.user.role === 'admin' ? 200 : 403));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nfor (const headers of [{}, { Authorization: 'Bearer reader-token' }]) {\n  const response = await fetch(`${base}/admin`, { headers });\n  console.log(response.status, response.headers.get('www-authenticate')); await response.text();\n}\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express to build the local API.",
            "Step 2: Create the server that will answer these requests.",
            "Step 3: Use a fixed token table instead of a real identity service.",
            "Step 4: Reject missing or invalid credentials with a Bearer challenge.",
            "Step 5: Apply a separate role check after authentication.",
            "Step 6: Start the server on a free port.",
            "Step 7: Wait until the server can accept the example requests.",
            "Step 8: Build the local address from the assigned port.",
            "Step 9: Compare an anonymous caller with a recognized reader.",
            "Step 10: Request the administrator action using each identity.",
            "Step 11: Print the status and challenge, then consume the answer.",
            "Step 12: Close the server so the program ends.",
            "Step 13: Output: 401 Bearer | 403 null"
          ],
          "output": "401 Bearer\n403 null"
        },
        {
          "title": "A logged-in caller still needs ownership",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\nconst tokens = new Map([['reader-token', { id: 'u1' }]]);\nconst orders = new Map([['7', { id: '7', ownerId: 'u2', total: 40 }]]);\napp.use((req, res, next) => { req.user = tokens.get(req.get('Authorization')?.replace(/^Bearer /, '')); if (!req.user) return res.set('WWW-Authenticate', 'Bearer').sendStatus(401); next(); });\napp.get('/unsafe/:id', (req, res) => res.json(orders.get(req.params.id)));\napp.get('/orders/:id', (req, res) => {\n  const order = orders.get(req.params.id);\n  if (!order || order.ownerId !== req.user.id) return res.sendStatus(404);\n  res.json(order);\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nfor (const path of ['/unsafe/7', '/orders/7']) {\n  const response = await fetch(base + path, { headers: { Authorization: 'Bearer reader-token' } });\n  console.log(path, response.status, await response.text());\n}\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express to build the local API.",
            "Step 2: Create the server that will answer these requests.",
            "Step 3: Map the demonstration token to a trusted user id.",
            "Step 4: Store an order belonging to another user.",
            "Step 5: Establish identity before any route can read the order.",
            "Step 6: Demonstrate the bug by returning another owner’s order after login alone.",
            "Step 7: Start the corrected resource route.",
            "Step 8: Look up the particular order requested by its identifier.",
            "Step 9: Hide both missing orders and orders that this caller cannot read.",
            "Step 10: Return the order only after ownership succeeds.",
            "Step 11: Start the server on a free port.",
            "Step 12: Wait until the server can accept the example requests.",
            "Step 13: Build the local address from the assigned port.",
            "Step 14: Call the buggy and corrected routes in a fixed order.",
            "Step 15: Use the same authenticated reader for both requests.",
            "Step 16: Show the exposed order followed by the fixed refusal.",
            "Step 17: Close the server so the program ends.",
            "Step 18: Output: /unsafe/7 200 {\"id\":\"7\",\"ownerId\":\"u2\",\"total\":40} | /orders/7 404 Not Found"
          ],
          "output": "/unsafe/7 200 {\"id\":\"7\",\"ownerId\":\"u2\",\"total\":40}\n/orders/7 404 Not Found"
        }
      ],
      "keyPoints": [
        "Authenticate first, then check permission on the requested resource.",
        "401 requires a WWW-Authenticate challenge.",
        "403 expresses refusal; 404 can hide a forbidden resource.",
        "Check roles and ownership on every relevant request.",
        "A valid token alone does not grant access to another owner’s order."
      ],
      "commonMistakes": [
        "Checking login without checking ownership exposes records through guessed identifiers.",
        "Trusting an owner id from the request lets callers choose someone else’s identity.",
        "Protecting detail routes while leaving lists unrestricted still leaks records."
      ],
      "links": [
        {
          "title": "REST Security Cheat Sheet: access control and status codes",
          "url": "https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html",
          "kind": "article",
          "language": "English",
          "why": "Connects authentication, per-request access checks, and HTTP responses."
        }
      ]
    },
    {
      "topicId": "rest-security-basics",
      "summary": "Treat every caller-controlled value as untrusted. Protect secrets, check inputs, and copy only the fields a caller may change.",
      "syntax": [
        {
          "title": "Limit JSON and allow only an editable field",
          "language": "javascript",
          "code": "app.use(express.json({ limit: '1kb' }));\napp.patch('/profile', (req, res) => {\n  const name = req.body?.name;\n  if (typeof name !== 'string' || name.length < 1 || name.length > 40) return res.sendStatus(400);\n  profile.name = name;\n  res.json({ name: profile.name });\n});",
          "parts": [
            {
              "part": "limit: '1kb'",
              "meaning": "Reject bodies above the chosen small demonstration limit."
            },
            {
              "part": "typeof name !== 'string'",
              "meaning": "Refuse objects and other unexpected types before using the value."
            },
            {
              "part": "profile.name = name",
              "meaning": "Copy only a field the caller is allowed to change."
            },
            {
              "part": "res.json({ name: profile.name })",
              "meaning": "Return only the public field."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Keep secrets protected",
          "points": [
            "Treat outside input like a form handed across a counter. A stranger writing manager on that form does not become the manager.",
            "HTTPS protects secrets during travel and checks the server identity. Use HTTPS everywhere outside local demonstrations, including requests that contain no obvious secrets.",
            "Keep passwords, keys, and tokens out of URLs. URLs often reach logs and browser history, even when the connection itself uses HTTPS.",
            "Send secrets through suitable headers or bodies instead. Also remove them from server logs; moving them out of URLs does not prevent careless logging."
          ]
        },
        {
          "heading": "Check the input boundary",
          "points": [
            "Check every input before using it: its type, length, and allowed values. Include path values, query values, headers, and body fields.",
            "A body size limit stops oversized input before later work. Choose a limit for the expected task rather than accepting arbitrarily large JSON.",
            "Reject objects where a plain string is expected. A value that looks like a name field can instead contain instructions for later processing.",
            "Validation alone does not grant permission. A well-formed role value still must not let an ordinary caller change their own permissions."
          ]
        },
        {
          "heading": "Keep input out of commands",
          "points": [
            "Injection happens when outside data becomes part of a command or query. The receiver then treats the data as instructions.",
            "SQL is a language for database queries. Parameterised queries keep values separate from query instructions; never build SQL by joining untrusted text.",
            "NoSQL databases may accept query objects with operators, meaning instruction keys. For example, { \"$gt\": \"\" } asks for values greater than an empty string.",
            "A shell runs operating-system commands. Avoid constructing shell commands from input; prefer direct library operations with carefully checked arguments."
          ]
        },
        {
          "heading": "Copy and return selected fields",
          "points": [
            "Mass assignment means copying a whole request body into a record. An unexpected role: admin field can then overwrite a protected value.",
            "An allow-list names exactly which fields callers may edit. Build a new update object from those fields instead of spreading the request body.",
            "The first example accepts a name but preserves the saved role. Like the counter form, a caller’s written claim grants no extra power.",
            "Return only fields the caller may see. Never send password hashes, secret tokens, or sensitive internal fields just because they exist in storage."
          ]
        },
        {
          "heading": "Use several checks together",
          "points": [
            "The second example models a NoSQL operator using a plain-object filter. Its fix requires a string before performing an exact comparison.",
            "CORS is a browser rule, not a defence for the server. Other programs can send requests directly, so permission checks must still run.",
            "The OWASP API Security Top 10 lists common API risks. Use it alongside input checks, access checks, and careful handling of returned fields."
          ]
        }
      ],
      "terms": [
        {
          "term": "injection",
          "meaning": "Injection turns untrusted data into command or query instructions."
        },
        {
          "term": "parameterised query",
          "meaning": "A parameterised query keeps supplied values separate from query instructions."
        },
        {
          "term": "operator",
          "meaning": "An operator is an instruction that changes how a query compares values."
        },
        {
          "term": "mass assignment",
          "meaning": "Mass assignment copies caller-supplied fields into a record without selecting permitted fields."
        },
        {
          "term": "allow-list",
          "meaning": "An allow-list names exactly which fields or values are permitted."
        }
      ],
      "examples": [
        {
          "title": "Mass assignment and its fix",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.use(express.json({ limit: '1kb' }));\napp.post('/profile', (req, res) => {\n  const unsafe = { name: 'Old', role: 'reader', ...req.body };\n  const safe = { name: 'Old', role: 'reader' }; if (typeof req.body?.name === 'string' && req.body.name.length > 0 && req.body.name.length <= 40) safe.name = req.body.name;\n  res.json({ unsafeRole: unsafe.role, safeRole: safe.role, name: safe.name }); });\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst response = await fetch(`${base}/profile`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'New', role: 'admin' }) });\nconsole.log(response.status, JSON.stringify(await response.json()));\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express to build the local API.",
            "Step 2: Create the server that will answer these requests.",
            "Step 3: Set a small body limit before reading profile updates.",
            "Step 4: Compare the unsafe and safe updates using the same submitted body.",
            "Step 5: Demonstrate how copying the whole body lets the caller overwrite role.",
            "Step 6: Allow only a checked name to change while preserving the saved role.",
            "Step 7: Return comparison results without exposing a real private record and finish the handler.",
            "Step 8: Start the server on a free port.",
            "Step 9: Wait until the server can accept the example requests.",
            "Step 10: Build the local address from the assigned port.",
            "Step 11: Submit a valid name alongside an unauthorized role change.",
            "Step 12: Show that the unsafe copy changes role while the selected-field update preserves it.",
            "Step 13: Close the server so the program ends.",
            "Step 14: Output: 200 {\"unsafeRole\":\"admin\",\"safeRole\":\"reader\",\"name\":\"New\"}"
          ],
          "output": "200 {\"unsafeRole\":\"admin\",\"safeRole\":\"reader\",\"name\":\"New\"}"
        },
        {
          "title": "A query operator disguised as a name",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.use(express.json({ limit: '1kb' }));\nconst people = [{ name: 'reader', secret: 'hidden' }];\nconst unsafeFilter = value => people.filter(person => typeof value === 'object' && value !== null && '$gt' in value ? person.name > value.$gt : person.name === value);\napp.post('/unsafe', (req, res) => res.json({ matches: unsafeFilter(req.body?.name).length }));\napp.post('/search', (req, res) => {\n  const name = req.body?.name;\n  if (typeof name !== 'string' || name.length < 1 || name.length > 40) return res.status(400).json({ error: 'Use a name string.' });\n  res.json(people.filter(person => person.name === name).map(person => ({ name: person.name })));\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nfor (const [path, name] of [['/unsafe', { $gt: '' }], ['/search', { $gt: '' }], ['/search', 'reader']]) {\n  const response = await fetch(base + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name }) });\n  console.log(path, response.status, JSON.stringify(await response.json()));\n}\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express to build the local API.",
            "Step 2: Create the server that will answer these requests.",
            "Step 3: Limit JSON before examining the submitted filter value.",
            "Step 4: Keep a plain in-memory record with a field that must never be returned.",
            "Step 5: Model the bug by interpreting a caller-provided greater-than operator.",
            "Step 6: Let an operator object reach the deliberately unsafe filter.",
            "Step 7: Start the corrected exact-name search.",
            "Step 8: Read the candidate value without interpreting it as a query.",
            "Step 9: Reject operator objects and strings outside the allowed length.",
            "Step 10: Compare only strings and select the public field before returning results.",
            "Step 11: Start the server on a free port.",
            "Step 12: Wait until the server can accept the example requests.",
            "Step 13: Build the local address from the assigned port.",
            "Step 14: Try the operator against both routes, then try a legitimate string.",
            "Step 15: Send each filter as JSON in a deterministic sequence.",
            "Step 16: Print the unsafe match, the rejected object, and the safe public result.",
            "Step 17: Close the server so the program ends.",
            "Step 18: Output: /unsafe 200 {\"matches\":1} | /search 400 {\"error\":\"Use a name string.\"} | /search 200 [{\"name\":\"reader\"}]"
          ],
          "output": "/unsafe 200 {\"matches\":1}\n/search 400 {\"error\":\"Use a name string.\"}\n/search 200 [{\"name\":\"reader\"}]"
        }
      ],
      "keyPoints": [
        "Use HTTPS and keep secrets out of URLs and logs.",
        "Check input types, lengths, and allowed values.",
        "Keep data separate from query and command instructions.",
        "Allow only selected fields to update a record.",
        "Return only fields callers may see.",
        "CORS does not replace server access checks."
      ],
      "commonMistakes": [
        "Spreading req.body into a stored record can overwrite protected fields.",
        "Passing an object where a name string belongs may enable query operators.",
        "Returning a complete stored record can expose sensitive fields."
      ],
      "links": [
        {
          "title": "OWASP API3: Broken Object Property Level Authorization",
          "url": "https://api-security.owasp.org/editions/2023/en/0xa3-broken-object-property-level-authorization/",
          "kind": "article",
          "language": "English",
          "why": "Shows why callers must not control or receive every record field."
        }
      ]
    },
    {
      "topicId": "rest-fetch-client",
      "summary": "fetch sends requests, but your code must handle failed statuses and unreadable bodies. Cancellation and time limits keep outdated work from lingering.",
      "syntax": [
        {
          "title": "Send JSON with a deadline",
          "language": "javascript",
          "code": "const response = await fetch(base + '/orders', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify(data),\n  signal: AbortSignal.timeout(3000)\n});\nconst body = await response.json();\nif (!response.ok) throw new Error(body.error?.message ?? `HTTP ${response.status}`);",
          "parts": [
            {
              "part": "method: 'POST'",
              "meaning": "Choose the operation that sends this new record."
            },
            {
              "part": "'Content-Type': 'application/json'",
              "meaning": "Tell the server that the request body contains JSON."
            },
            {
              "part": "JSON.stringify(data)",
              "meaning": "Turn the JavaScript value into JSON text for transport."
            },
            {
              "part": "AbortSignal.timeout(3000)",
              "meaning": "Stop waiting when the request exceeds three seconds."
            },
            {
              "part": "response.ok",
              "meaning": "Check whether the response status is between 200 and 299."
            }
          ]
        },
        {
          "title": "Cancel an older request",
          "language": "javascript",
          "code": "previous?.abort();\nconst current = new AbortController();\nprevious = current;\nconst response = await fetch(url, { signal: current.signal });",
          "parts": [
            {
              "part": "previous?.abort()",
              "meaning": "Cancel the previous operation if one exists."
            },
            {
              "part": "current.signal",
              "meaning": "Connect this request to its cancellation controller."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Sending is not succeeding",
          "points": [
            "Think of calling a shop: reaching the phone does not guarantee the item is available. Receiving a response also does not guarantee success.",
            "fetch returns a promise for the response. HTTP errors such as 404 and 500 still resolve; check response.ok or response.status yourself.",
            "Network failures reject that promise. Cancellation and invalid request setup can reject it too, so network failure is not the only rejection cause.",
            "response.ok covers statuses from 200 through 299. Throw an error for an unwanted status so the caller can handle failure in one place."
          ]
        },
        {
          "heading": "Read and send bodies carefully",
          "points": [
            "response.json() reads the body and parses its JSON text. Invalid JSON rejects that read, even when the HTTP status was successful.",
            "Check the expected content type and handle empty responses separately. A 204 response has no JSON body to parse, just like a 304.",
            "Read a body once, then use the saved value. For an error response, read its safe message before throwing an error for the caller.",
            "To send JSON, choose the method, set Content-Type to application/json, and use JSON.stringify(data) for the body. A plain object is not JSON text."
          ]
        },
        {
          "heading": "Stop requests that no longer help",
          "points": [
            "An AbortController is a handle that cancels an operation. Its AbortSignal tells fetch when cancellation happens; pass it through the signal option.",
            "AbortSignal.timeout(ms) creates a signal that expires after the given milliseconds. Catch the resulting failure and offer a useful next action.",
            "When a newer search begins, abort the old controller and create another. An aborted signal cannot be reset for the next request.",
            "This connects to the stale-request bug covered in React: an older answer can overwrite newer results. Also guard which answer updates the screen."
          ]
        },
        {
          "heading": "Retry with care",
          "points": [
            "Retry only suitable idempotent requests, as covered with methods earlier. Use delays between attempts, and stop after a small, fixed number of failures.",
            "For example, a limited retry may help after a connection failure during GET. Do not retry every 400 response or repeat creation blindly.",
            "Cancellation stops waiting but does not undo server work. A server may finish a write even when the caller never receives its answer.",
            "For browser cookies, credentials controls inclusion: same-origin is the default; include allows eligible cookies on cross-origin requests. Other cookie rules still apply."
          ]
        },
        {
          "heading": "Keep repeated choices together",
          "points": [
            "A helper can hold the base URL, common headers, and error handling. Callers then ask for resources without copying those choices everywhere.",
            "Allow callers to pass a signal to the helper. Keeping cancellation outside lets a screen decide when its previous request has become obsolete.",
            "Like the shop call, the helper checks both the answer and its meaning. The examples separate a successful connection from a useful result."
          ]
        }
      ],
      "terms": [
        {
          "term": "AbortController",
          "meaning": "An AbortController lets code cancel an operation through its signal."
        },
        {
          "term": "AbortSignal",
          "meaning": "An AbortSignal tells an operation that it should stop."
        },
        {
          "term": "stale request",
          "meaning": "A stale request is older work whose result is no longer wanted."
        },
        {
          "term": "credentials option",
          "meaning": "The credentials option controls whether browser fetch includes credentials such as eligible cookies."
        }
      ],
      "examples": [
        {
          "title": "A resolved 404 still needs handling",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.get('/missing', (req, res) => res.status(404).json({ error: { message: 'Order not found.' } }));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\ntry {\n  const response = await fetch(`${base}/missing`);\n  const body = await response.json(); console.log(response.status, response.ok);\n  if (!response.ok) throw new Error(body.error.message);\n} catch (error) { console.log(error.message); }\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express to build the local API.",
            "Step 2: Create the server that will answer these requests.",
            "Step 3: Return a safe error body with an unsuccessful HTTP status.",
            "Step 4: Start the server on a free port.",
            "Step 5: Wait until the server can accept the example requests.",
            "Step 6: Build the local address from the assigned port.",
            "Step 7: Handle a failed status through the same error path as request failures.",
            "Step 8: Receive a normal fulfilled fetch response even though the status is 404.",
            "Step 9: Parse the body and show that this received answer is unsuccessful.",
            "Step 10: Turn the unwanted status into a caught error using the public message.",
            "Step 11: Print the safe error message chosen from the response.",
            "Step 12: Close the server so the program ends.",
            "Step 13: Output: 404 false | Order not found."
          ],
          "output": "404 false\nOrder not found."
        },
        {
          "title": "A helper, JSON, a deadline, and cancellation",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nconst app = express();\napp.use(express.json());\napp.post('/orders', (req, res) => res.status(201).json({ quantity: req.body.quantity }));\napp.get('/broken', (req, res) => res.type('text/plain').send('not JSON'));\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst base = `http://127.0.0.1:${server.address().port}`;\nasync function api(path, options = {}) {\n  const response = await fetch(base + path, { ...options, headers: { Accept: 'application/json', ...options.headers } });\n  if (!response.headers.get('content-type')?.includes('application/json')) throw new Error('Expected JSON.');\n  const body = await response.json();\n  if (!response.ok) throw new Error(body.error?.message ?? `HTTP ${response.status}`);\n  return { status: response.status, body };\n}\nconst saved = await api('/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ quantity: 2 }), signal: AbortSignal.timeout(10000) });\nconsole.log(saved.status, JSON.stringify(saved.body));\ntry { await api('/broken'); } catch (error) { console.log(error.message); }\nconst old = new AbortController();\nold.abort();\ntry { await api('/orders', { signal: old.signal }); } catch (error) { console.log(error.name); }\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express to build the local API.",
            "Step 2: Create the server that will answer these requests.",
            "Step 3: Accept the JSON body sent by the helper.",
            "Step 4: Echo the accepted quantity with a creation status.",
            "Step 5: Provide a deliberate non-JSON answer to exercise body validation.",
            "Step 6: Start the server on a free port.",
            "Step 7: Wait until the server can accept the example requests.",
            "Step 8: Build the local address from the assigned port.",
            "Step 9: Put shared request and response handling in one helper.",
            "Step 10: Apply the base address and default header while preserving the caller’s signal.",
            "Step 11: Reject an unexpected response format before parsing the body.",
            "Step 12: Read the body once and let invalid JSON reject this helper.",
            "Step 13: Convert a failed HTTP status into an error with a safe fallback.",
            "Step 14: Give callers both the successful status and parsed result.",
            "Step 15: Send JSON with a generous deadline while keeping successful output deterministic.",
            "Step 16: Print the successfully created result.",
            "Step 17: Show the helper’s predictable message for the wrong response format.",
            "Step 18: Create a controller representing a superseded operation.",
            "Step 19: Cancel before sending so the demonstration does not depend on network timing.",
            "Step 20: Confirm that an already cancelled request rejects with AbortError.",
            "Step 21: Close the server so the program ends.",
            "Step 22: Output: 201 {\"quantity\":2} | Expected JSON. | AbortError"
          ],
          "output": "201 {\"quantity\":2}\nExpected JSON.\nAbortError"
        }
      ],
      "keyPoints": [
        "Check the status because fetch resolves for 404 and 500.",
        "JSON parsing can fail independently of the HTTP status.",
        "Send JSON text with the matching Content-Type.",
        "Pass a signal for deadlines and explicit cancellation.",
        "Retry only suitable idempotent requests with delays and a limit.",
        "Keep common response handling in one helper."
      ],
      "commonMistakes": [
        "Assuming fetch rejects on 404 skips normal HTTP error handling.",
        "Parsing an empty or non-JSON body as JSON causes a separate failure.",
        "Reusing an aborted signal immediately cancels the next request too.",
        "Retrying a creation request blindly can create duplicate records."
      ],
      "links": [
        {
          "title": "Implement error handling when using the Fetch API",
          "url": "https://web.dev/articles/fetch-api-error-handling",
          "kind": "article",
          "language": "English",
          "why": "Explains network errors, failed statuses, and cancellation with concrete scenarios."
        }
      ]
    },
    {
      "topicId": "rest-vs-graphql-ws",
      "summary": "REST and GraphQL organize requests for data. WebSockets and server-sent events support updates that arrive without repeated requests.",
      "explanation": [
        {
          "heading": "Different ways to ask and listen",
          "points": [
            "Think of ordering food versus keeping a phone call open. REST offers resources at URLs; GraphQL usually accepts queries naming wanted fields at one URL.",
            "Over-fetching means receiving unwanted fields; under-fetching means needing more calls for missing data. The example's REST fields selector trims answers without implementing GraphQL.",
            "A WebSocket connection stays open so either side can send messages anytime. Server-sent events, or SSE, push text events from server to client through one HTTP response.",
            "RPC means calling a remote operation as though it were a function. gRPC is an RPC framework using defined service contracts and generated code."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Start with REST for ordinary resource operations. Its HTTP caching and familiar tools are usually simpler; caching means reusing stored answers, following RFC 9111.",
            "Choose GraphQL when many clients need very different data shapes. It needs a schema, a description of allowed data, and limits on expensive queries.",
            "Choose WebSockets for two-way live chat; choose SSE for server updates such as prices or progress. The example reads two SSE events, then closes.",
            "Interview rule: choose the simplest approach matching the data shape and update direction. These choices can coexist; live updates can accompany REST resources."
          ]
        }
      ],
      "terms": [
        {
          "term": "GraphQL",
          "meaning": "An API query language where clients name the fields they want from allowed data."
        },
        {
          "term": "WebSocket",
          "meaning": "A lasting connection where client and server can each send messages independently."
        },
        {
          "term": "server-sent events",
          "meaning": "Text events sent from server to client through one open HTTP response."
        },
        {
          "term": "schema",
          "meaning": "A written description of the data shapes an API allows."
        }
      ],
      "examples": [
        {
          "title": "Select REST fields and read two live events",
          "language": "javascript",
          "environment": "node",
          "code": "import { createServer } from 'node:http';\nimport { once } from 'node:events';\nconst app = createServer((req, res) => {\n  const url = new URL(req.url, 'http://localhost');\n  if (url.pathname === '/events') {\n    res.writeHead(200, { 'Content-Type': 'text/event-stream' });\n    res.write('data: ready\\n\\n');\n    return res.end('data: done\\n\\n');\n  }\n  const order = { id: 1, total: 12 };\n  const fields = (url.searchParams.get('fields') ?? 'id,total').split(',');\n  const answer = Object.fromEntries(Object.entries(order).filter(([name]) => fields.includes(name)));\n  res.writeHead(200, { 'Content-Type': 'application/json' });\n  res.end(JSON.stringify(answer));\n});\nconst server = app.listen(0);\nawait once(server, 'listening');\nconst base = `http://127.0.0.1:${server.address().port}`;\nconst selected = await fetch(`${base}/orders?fields=id`);\nconsole.log('fields', selected.status, await selected.text());\nconst events = await fetch(`${base}/events`);\nlet text = '';\nfor await (const chunk of events.body) text += new TextDecoder().decode(chunk);\nconsole.log('events', events.headers.get('Content-Type'), JSON.stringify(text));\nserver.close();",
          "walkthrough": [
            "Step 1: Import the raw HTTP server so the event response can be written directly.",
            "Step 2: Import once to wait for the listening event.",
            "Step 3: Create one server for ordinary answers and event responses.",
            "Step 4: Read the requested path and query values.",
            "Step 5: Select the event branch when the path is /events.",
            "Step 6: Mark the response as an SSE text stream.",
            "Step 7: Write a ready event followed by the blank line that ends an SSE event.",
            "Step 8: Write a done event and end this finite demonstration stream.",
            "Step 9: Prepare the public order fields for ordinary requests.",
            "Step 10: Read the comma-separated field selection or default to both public fields.",
            "Step 11: Keep only requested fields already present in the public order object.",
            "Step 12: Mark the ordinary response as JSON.",
            "Step 13: Send the selected order fields and finish that response.",
            "Step 14: Start the server on a free port.",
            "Step 15: Wait until both branches can accept requests.",
            "Step 16: Build the local server address.",
            "Step 17: Ask for only the order's id field.",
            "Step 18: Print the selected answer to show that total was omitted.",
            "Step 19: Open the event response with fetch.",
            "Step 20: Prepare a string for collecting the event bytes.",
            "Step 21: Decode and collect each arriving chunk until the finite stream ends.",
            "Step 22: Print the response type and event text with visible newline escapes.",
            "Step 23: Close the server once both responses finish.",
            "Step 24: The output contains only id in the JSON answer, then ready and done in an SSE response."
          ],
          "output": "fields 200 {\"id\":1}\nevents text/event-stream \"data: ready\\n\\ndata: done\\n\\n\""
        }
      ],
      "keyPoints": [
        "REST identifies resources with URLs; GraphQL lets clients request specific fields.",
        "GraphQL needs a schema and controls on query cost.",
        "WebSockets carry messages both ways over a lasting connection.",
        "SSE sends server-to-client text events over HTTP.",
        "Choose according to data shape and whether updates need one-way or two-way delivery."
      ],
      "commonMistakes": [
        "Calling a hand-written fields query GraphQL confuses a REST feature with a separate query language.",
        "Assuming a GraphQL query is cheap because it uses one HTTP request ignores its database work.",
        "Using WebSockets for an occasional resource read adds connection management without a clear benefit.",
        "Treating each received byte chunk as one complete SSE event fails when chunks split or combine events."
      ],
      "links": [
        {
          "title": "Introduction to GraphQL",
          "url": "https://graphql.org/learn/introduction/",
          "kind": "article",
          "language": "English",
          "why": "Introduces field selection with small requests and matching answers."
        }
      ]
    },
    {
      "topicId": "rest-docs-testing",
      "summary": "A written API contract describes what callers may send and receive. Tests check whether the running server follows that agreement.",
      "syntax": [
        {
          "title": "An OpenAPI path fragment as a JavaScript object",
          "language": "javascript",
          "code": "const paths = {\n  '/orders': {\n    get: {\n      responses: { '200': { description: 'Order list' } }\n    }\n  }\n};",
          "parts": [
            {
              "part": "'/orders'",
              "meaning": "Names the path described by this fragment."
            },
            {
              "part": "get",
              "meaning": "Describes the GET operation for that path."
            },
            {
              "part": "'200'",
              "meaning": "Lists a documented response status as a string key."
            },
            {
              "part": "description: 'Order list'",
              "meaning": "Explains the response in words for readers and documentation tools."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Write the agreement",
          "points": [
            "Think of a delivery checklist showing what a package should contain. An API contract similarly records what each request and answer should look like.",
            "An OpenAPI document describes paths, methods, parameters, request bodies, responses, and schemas. It uses JSON or YAML, a text format with indentation and named values.",
            "Swagger UI turns that document into a readable page with requests you can try. The document helps teams agree before they write separate implementations.",
            "Tools can generate client code and validate data against the contract. Validation means checking data against rules; documentation alone does not enforce those rules."
          ]
        },
        {
          "heading": "Check real answers",
          "points": [
            "Postman saves requests in collections, or groups, and environments, or named sets of values. Add simple tests to check answers without retyping requests.",
            "curl is a small command-line request tool. Use -i for response headers, -X for the method, -H for a header, and -d for a body.",
            "Automated API tests repeat checks after changes; Jest and Supertest can cover success, bad inputs, and denied access. Keep manual exploration alongside those tests.",
            "The example compares an actual status with the written list, like the delivery checklist. It checks status membership only, leaving bodies and headers unchecked."
          ]
        }
      ],
      "terms": [
        {
          "term": "API contract",
          "meaning": "A written agreement describing the requests an API accepts and the answers it returns."
        },
        {
          "term": "OpenAPI document",
          "meaning": "A structured description of HTTP operations that people and tools can read."
        },
        {
          "term": "collection",
          "meaning": "A saved group of related requests in a request-testing tool."
        },
        {
          "term": "environment",
          "meaning": "A named set of values, such as a base URL, used by saved requests."
        }
      ],
      "examples": [
        {
          "title": "Check a response against a small contract",
          "language": "javascript",
          "environment": "node",
          "code": "import express from 'express';\nimport { once } from 'node:events';\nconst document = {\n  openapi: '3.0.3', info: { title: 'Orders', version: '1.0.0' },\n  paths: { '/orders': { get: { responses: { '200': { description: 'Order list' } } } } }\n};\nfunction listsStatus(path, method, status) {\n  const responses = document.paths[path]?.[method.toLowerCase()]?.responses;\n  return Object.hasOwn(responses ?? {}, String(status));\n}\nconst app = express();\napp.get('/orders', (req, res) => res.json([{ id: 1 }]));\nconst server = app.listen(0);\nawait once(server, 'listening');\nconst response = await fetch(`http://127.0.0.1:${server.address().port}/orders`);\nawait response.text();\nconsole.log('GET /orders', response.status, listsStatus('/orders', 'GET', response.status));\nconsole.log('GET /orders', 201, listsStatus('/orders', 'GET', 201));\nconsole.log('POST /orders', 200, listsStatus('/orders', 'POST', 200));\nserver.close();",
          "walkthrough": [
            "Step 1: Import Express to provide a response for comparison with the contract.",
            "Step 2: Import once so the request waits for the server.",
            "Step 3: Start a small OpenAPI document stored as a JavaScript object.",
            "Step 4: Declare its OpenAPI format version and required API information.",
            "Step 5: Document GET /orders and its allowed 200 response.",
            "Step 6: Define a helper that looks up one operation and status.",
            "Step 7: Find that operation's responses, allowing an unknown path or method to be absent.",
            "Step 8: Return whether the exact status key appears in the response list.",
            "Step 9: Create the server whose response will be checked.",
            "Step 10: Return a small order list from the documented path.",
            "Step 11: Start on a free port for the real request.",
            "Step 12: Wait until the server is ready.",
            "Step 13: Request the documented operation at its assigned local port.",
            "Step 14: Finish reading its body before closing the server later.",
            "Step 15: Print whether the actual 200 status is documented.",
            "Step 16: Check a hypothetical 201 status to show an undocumented status fails.",
            "Step 17: Check an undocumented POST operation to show an unknown method fails.",
            "Step 18: Close the server after the comparisons.",
            "Step 19: The actual GET status passes; the hypothetical 201 and undocumented POST checks both print false."
          ],
          "output": "GET /orders 200 true\nGET /orders 201 false\nPOST /orders 200 false"
        }
      ],
      "keyPoints": [
        "OpenAPI describes the agreement; tests check actual behavior.",
        "Swagger UI provides a readable interface for trying documented operations.",
        "Saved requests support exploration; automated tests catch repeated failures after changes.",
        "Test bad inputs and access rules alongside successful requests.",
        "The example checks exact status keys, not schemas, status ranges, or default responses."
      ],
      "commonMistakes": [
        "Updating the server without updating the contract leaves callers following outdated instructions.",
        "Checking only status 200 misses incorrect bodies, headers, and access behavior.",
        "Assuming an OpenAPI document automatically validates requests leaves rules unenforced.",
        "Putting real secret values in shared environments can expose credentials."
      ],
      "links": [
        {
          "title": "What Is OpenAPI? — Swagger Docs",
          "url": "https://swagger.io/docs/specification/v3_0/about/",
          "kind": "article",
          "language": "English",
          "why": "Explains the document format and the tools that use it in plain introductory language."
        }
      ]
    },
    {
      "topicId": "rest-webhooks",
      "summary": "A webhook delivers an event to your URL when something happens. Safe receivers verify the message, record it reliably, and handle retries without repeating effects.",
      "syntax": [
        {
          "title": "A webhook POST and its signature header",
          "language": "javascript",
          "code": "const request = \"POST /events\";\nconst signatureHeader = \"webhook-signature: v1,<base64-signature>\";",
          "parts": [
            {
              "part": "POST /events",
              "meaning": "The sender delivers the event body to this receiver route."
            },
            {
              "part": "webhook-signature",
              "meaning": "This header carries the signature under the illustrated signing convention."
            },
            {
              "part": "v1,",
              "meaning": "This convention prefixes a shared-secret signature with a version marker."
            },
            {
              "part": "<base64-signature>",
              "meaning": "Replace this placeholder with the encoded signature computed from the exact signed bytes."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Receive a doorbell message",
          "points": [
            "Think of a doorbell announcing a delivery. A webhook is an HTTP POST a service sends to your URL after an event, replacing repeated polling.",
            "Verify the request, save it durably, then answer 2xx quickly and do expensive work afterwards. Durable means the event survives a process restart.",
            "The sender retries failed deliveries, so events can arrive twice. Store each event id and make recording it indivisible with scheduling the work.",
            "Keep processing idempotent too. The example rings the doorbell twice with one event id, then ignores the duplicate using memory instead of durable storage."
          ]
        },
        {
          "heading": "Check who rang",
          "points": [
            "A signature is a check value. HMAC creates it from exact raw body bytes and a shared secret; raw means received before JSON parsing.",
            "Send the signature in a header. Load the secret from an environment variable, a setting outside code; the demonstration uses only a fake value.",
            "Compare equal-length byte buffers with crypto.timingSafeEqual, which avoids content-dependent comparison timing. Its surrounding code still needs care; reject changed bodies before processing.",
            "Sign the event id and timestamp too. Reject timestamps outside an allowed window to limit replay, meaning resending a captured message; duplicates still need tracking."
          ]
        }
      ],
      "terms": [
        {
          "term": "webhook",
          "meaning": "A webhook sends an event by HTTP POST to a receiver URL."
        },
        {
          "term": "HMAC",
          "meaning": "HMAC uses a shared secret to produce a check value for message authenticity and integrity."
        },
        {
          "term": "raw body",
          "meaning": "The raw body contains the exact received bytes before JSON parsing."
        },
        {
          "term": "replay",
          "meaning": "A replay resends a previously valid captured message."
        }
      ],
      "examples": [
        {
          "title": "Verify a fixed event and ignore its duplicate",
          "language": "javascript",
          "environment": "node",
          "code": "import { createHmac, timingSafeEqual } from \"node:crypto\";\nconst secret = process.env.WEBHOOK_SECRET;\nif (!secret) throw new Error(\"Set WEBHOOK_SECRET to a fake study value before running\");\nconst body = '{\"kind\":\"ready\"}', id = \"event-a\", sent = 1000, now = 1005, seen = new Set();\n// One fixed event and raw digest only; no header decoding, durable queue, or real clock.\nconst sign = raw => createHmac(\"sha256\", secret).update(`${id}.${sent}.${raw}`).digest();\nconst signature = sign(body);\nfunction receive(raw, signed) {\n  if (Math.abs(now - sent) > 300 || signed.length !== signature.length || !timingSafeEqual(sign(raw), signed)) return \"rejected\";\n  if (seen.has(id)) return \"duplicate ignored\";\n  seen.add(id); return \"accepted\";\n}\nconsole.log(receive(body, signature)); console.log(receive(body + \" \", signature));\nconsole.log(receive(body, signature));",
          "walkthrough": [
            "Step 1: Import the built-in HMAC and equal-length constant-time comparison helpers.",
            "Step 2: Read the fake study secret from an environment setting instead of embedding it in the example.",
            "Step 3: Stop with a clear message if that required setting is missing.",
            "Step 4: Fix the raw body, event id, sent time, current time, and in-memory record of accepted ids.",
            "Step 5: The comment limits this helper to signing and duplicate checks, excluding production delivery infrastructure.",
            "Step 6: Create a SHA-256 HMAC over id, timestamp, and untouched body, returning signature bytes.",
            "Step 7: Compute the sender’s signature for the unchanged fake event.",
            "Step 8: Define the receiver helper for this fixed id and timestamp.",
            "Step 9: Reject an old timestamp, unequal signature length, or failed signature comparison; 300 seconds is this model’s chosen tolerance.",
            "Step 10: Ignore an already accepted event id only after checking authenticity.",
            "Step 11: Record the verified id and report acceptance; a real receiver needs durable, indivisible recording and work scheduling.",
            "Step 12: Print acceptance for the original body, then rejection after adding one space without changing the signature.",
            "Step 13: Print the result of delivering the original event again.",
            "Step 14: The output is exactly \"accepted\\nrejected\\nduplicate ignored\"; each \\n separates printed lines."
          ],
          "output": "accepted\nrejected\nduplicate ignored"
        }
      ],
      "keyPoints": [
        "Webhooks deliver events with POST instead of requiring repeated polling.",
        "Verify, record durably, acknowledge quickly with 2xx, then process the work.",
        "Senders retry failures; receivers track event ids and keep processing idempotent.",
        "Verify the exact raw bytes before parsing JSON.",
        "Use the sender’s signing convention and compare equal-length signatures with crypto.timingSafeEqual.",
        "Keep secrets outside code and verify signed timestamps to limit replay."
      ],
      "commonMistakes": [
        "Parsing and reserializing JSON before signing can change bytes and break verification.",
        "Answering success before durable recording can lose an event after a crash.",
        "Comparing signatures with ordinary string equality can reveal comparison timing.",
        "Checking only the signature leaves captured messages reusable without freshness and duplicate checks."
      ],
      "links": [
        {
          "title": "Best Practices for Receiving Webhooks",
          "url": "https://www.svix.com/resources/webhook-best-practices/receiving/",
          "kind": "article",
          "language": "English",
          "why": "The receiving checklist connects verification, reliable recording, quick replies, and duplicate handling."
        }
      ]
    }
  ];
