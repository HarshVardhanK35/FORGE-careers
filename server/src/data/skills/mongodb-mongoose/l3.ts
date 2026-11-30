// MongoDB and Mongoose, level 3 (production): 3 sets of 15 questions (one file per question: Node code run against a throwaway in-memory MongoDB with MongoDB 8 and Mongoose 9; the Jest questions are run with Jest; the TypeScript questions are compiled only).
// Written with Codex, then checked: every Node file was run twice and printed exactly one of its accepted answers, every TypeScript check was run with the compiler; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const MONGODB_MONGOOSE_LEVEL_3: QuestionBank = {
  skillId: "mongodb-mongoose",
  level: 3,
  questions: [
      {
        "id": "mg-update-operators-l3-s1-q01",
        "topicId": "mg-update-operators",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\ntry {\n  const counter = db.collection('ticketCounters');\n  await counter.insertOne({ _id: 'desk', sold: 8 });\n  const first = await counter.findOne({ _id: 'desk' });\n  const second = await counter.findOne({ _id: 'desk' });\n  await counter.updateOne({ _id: 'desk' }, { $set: { sold: first.sold + 1 } });\n  await counter.updateOne({ _id: 'desk' }, { $set: { sold: second.sold + 1 } });\n  console.log((await counter.findOne({ _id: 'desk' })).sold);\n  await counter.updateOne({ _id: 'desk' }, { $set: { sold: 8 } });\n  await counter.updateOne({ _id: 'desk' }, { $inc: { sold: 1 } });\n  await counter.updateOne({ _id: 'desk' }, { $inc: { sold: 1 } });\n  console.log((await counter.findOne({ _id: 'desk' })).sold);\n} finally {\n  await client.close();\n  await server.stop();\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "9\n10"
          ]
        },
        "partB": {
          "ask": "A new ticket desk also needs a creation label. With an upsert, what is the purpose of `$setOnInsert`?",
          "options": [
            "It applies its fields when an existing document matches the filter.",
            "It copies its fields into the filter before searching for a match.",
            "It applies its fields when the upsert inserts a document.",
            "It checks its fields against schema defaults before writing them."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain the two printed counters step by step, and explain why the second approach avoids losing an increment.",
          "keyPoints": [
            "Both reads capture `sold` as 8 before either write.",
            "Both `$set` writes store the same computed value, 9.",
            "After the reset, two `$inc` updates produce 10.",
            "A single-document `$inc` applies atomically to the stored value."
          ],
          "modelAnswer": "Both requests read `sold` as 8, so both compute 9 in JavaScript. Each `$set` writes 9, leaving one increment lost. The reset puts `sold` back at 8, and the two `$inc` writes raise it to 9 and then 10. MongoDB applies each single-document update atomically, so these increments use the stored counter."
        }
      },
      {
        "id": "mg-indexes-l3-s1-q02",
        "topicId": "mg-indexes",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\ntry {\n  const subscribers = db.collection('newsletterSubscribers');\n  await subscribers.createIndex({ email: 1 });\n  async function subscribe(id, email) {\n    return subscribers.insertOne({ _id: id, email, region: 'east' });\n  }\n  await subscribe('sub-a', 'reader@example.test');\n  await subscribe('sub-b', 'reader@example.test');\n  const count = await subscribers.countDocuments({ email: 'reader@example.test' });\n  console.log(count);\n} finally {\n  await client.close();\n  await server.stop();\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "2"
          ]
        },
        "partB": {
          "ask": "A separate subscriber search filters by `region` equality, sorts by `email`, and bounds `score`. Which ordering follows the ESR guideline?",
          "options": [
            "Place the equality field first, then the sort field, then the range field.",
            "Place the range field first, followed by the equality field, then the sort field.",
            "Place the sort field first, then the range field, then the equality field.",
            "Place fields by their names, then choose directions from the query sort."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-validation-l3-s1-q03",
        "topicId": "mg-validation",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\ntry {\n  const membershipSchema = new mongoose.Schema({\n    _id: String,\n    age: { type: Number, min: 16 },\n    tier: { type: String, enum: ['basic', 'plus'] }\n  });\n  const Membership = mongoose.model('GymMembership', membershipSchema);\n  await Membership.create({ _id: 'pass-a', age: 22, tier: 'basic' });\n  await Membership.updateOne({ _id: 'pass-a' }, { $set: { age: 12 } });\n  const saved = await Membership.findById('pass-a').lean();\n  console.log(saved.age);\n} finally {\n  await mongoose.disconnect();\n  await server.stop();\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "12"
          ]
        },
        "partB": {
          "ask": "A gym adds a custom validator on `tier`. During a document validation triggered by `save`, what does a regular validator function receive as `this`?",
          "options": [
            "It receives the model constructor that registered the validation rule.",
            "It receives the connection object that manages the underlying database.",
            "It receives the schema path object that stores the validation settings.",
            "It receives the document being validated, including its current field values."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-write-methods-l3-s1-q04",
        "topicId": "mg-write-methods",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\ntry {\n  const shelfSchema = new mongoose.Schema({ _id: String, label: String });\n  const Shelf = mongoose.model('LibraryShelf', shelfSchema);\n  await Shelf.create({ _id: 'shelf-a', label: 'History' });\n  async function renameShelf(id, label) {\n    const response = await Shelf.findByIdAndUpdate(id, { $set: { label } });\n    return response.label;\n  }\n  const callerLabel = await renameShelf('shelf-a', 'Maps');\n  console.log(callerLabel);\n} finally {\n  await mongoose.disconnect();\n  await server.stop();\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "History"
          ]
        },
        "partB": {
          "ask": "A library also has a document `pre('save')` hook. How should a reviewer reason about that hook when choosing a write method?",
          "options": [
            "The hook runs during `updateOne` after its update result becomes available.",
            "The hook runs during document `save`; query updates use separate middleware.",
            "The hook runs during `findByIdAndUpdate` when its returned document is hydrated.",
            "The hook runs during schema compilation before a document reaches the database."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-connecting-l3-s1-q05",
        "topicId": "mg-connecting",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nconst connection = mongoose.createConnection();\nconst preferenceSchema = new mongoose.Schema({ _id: String, locale: String }, {\n  bufferTimeoutMS: 20\n});\nconst Preference = connection.model('KioskPreference', preferenceSchema);\ntry {\n  try {\n    await Preference.findById('kiosk-a');\n  } catch (error) {\n    console.log(error.name);\n  }\n  await connection.openUri(server.getUri());\n} finally {\n  await connection.close();\n  await server.stop();\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "MongooseError"
          ]
        },
        "partB": {
          "ask": "A kiosk service loads its database URI from an environment variable. What startup policy gives a clear readiness signal?",
          "options": [
            "Read the URI inside a request handler and start listening before it connects.",
            "Create the models during startup and treat their registration as readiness.",
            "Set a longer connection timeout and report readiness when the timer begins.",
            "Validate the URI, await the initial connection, then mark the service ready."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-aggregation-basics-l3-s1-q06",
        "topicId": "mg-aggregation-basics",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\ntry {\n  const sales = db.collection('bakerySales');\n  await sales.insertMany([\n    { _id: 1, pastry: 'bun', paid: true, quantity: 3, price: 2 },\n    { _id: 2, pastry: 'bun', paid: true, quantity: 2, price: 2 },\n    { _id: 3, pastry: 'tart', paid: true, quantity: 2, price: 5 },\n    { _id: 4, pastry: 'cake', paid: false, quantity: 8, price: 9 },\n    { _id: 5, pastry: 'loaf', paid: true, quantity: 1, price: 4 }\n  ]);\n  const report = await sales.aggregate([\n    { $match: { paid: true } },\n    { $group: { _id: '$pastry', revenue: { $sum: { $multiply: ['$quantity', '$price'] } } } },\n    { $sort: { revenue: -1, _id: 1 } },\n    { $limit: 2 },\n    { $project: { _id: 0, pastry: '$_id', revenue: 1 } }\n  ]).toArray();\n  for (const row of report) console.log(row.pastry + ':' + row.revenue);\n} finally {\n  await client.close();\n  await server.stop();\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "bun:10\ntart:10"
          ]
        },
        "partB": {
          "ask": "Another bakery pipeline uses a `$group` stage. What does that stage generally do to its input documents?",
          "options": [
            "It combines documents by a key and computes accumulator results.",
            "It attaches referenced documents by matching a foreign collection field.",
            "It selects documents through a predicate evaluated against their fields.",
            "It reshapes document fields through inclusion and computed expressions."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain the report step by step, including which sale is excluded and how the tied totals are ordered.",
          "keyPoints": [
            "`$match` removes the unpaid cake sale.",
            "`$group` totals quantity times price per pastry: bun 10, tart 10, loaf 4.",
            "`$sort` breaks the revenue tie with ascending `_id`, then `$limit` keeps two groups.",
            "`$project` renames the group key to `pastry` and removes `_id`."
          ],
          "modelAnswer": "The `$match` stage drops the unpaid cake sale. The `$group` stage multiplies quantity by price and totals revenue per pastry: bun and tart have 10, while loaf has 4. The `$sort` stage orders by revenue descending and then `_id` ascending, so bun comes before tart; `$limit` keeps those two groups. Finally, `$project` exposes the pastry name and revenue, which the loop prints on separate lines."
        }
      },
      {
        "id": "mg-query-operators-l3-s1-q07",
        "topicId": "mg-query-operators",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\ntry {\n  const stays = db.collection('cabinReviews');\n  await stays.insertMany([\n    { _id: 'pine', ratings: [2, 9], published: true },\n    { _id: 'lake', ratings: [6], published: true },\n    { _id: 'hill', ratings: [8, 10], published: true },\n    { _id: 'dune', ratings: [6], published: false }\n  ]);\n  const loose = { published: true, ratings: { $gt: 5, $lt: 8 } };\n  const sameRating = { published: true, ratings: { $elemMatch: { $gt: 5, $lt: 8 } } };\n  console.log(await stays.countDocuments(loose));\n  console.log(await stays.countDocuments(sameRating));\n} finally {\n  await client.close();\n  await server.stop();\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "2\n1"
          ]
        },
        "partB": {
          "ask": "A cabin review may have an explicit `moderationNote` of null. What does `{ moderationNote: { $exists: true } }` test?",
          "options": [
            "It tests whether the field contains a string value suitable for display.",
            "It tests whether the field contains a non-null value stored in the document.",
            "It tests whether the field is present, including an explicit null value.",
            "It tests whether the field has an index entry available for the query."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-pagination-l3-s1-q08",
        "topicId": "mg-pagination",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\ntry {\n  const episodes = db.collection('podcastEpisodes');\n  await episodes.insertMany([\n    { _id: 'ep-a', rank: 40, title: 'Ridge' },\n    { _id: 'ep-b', rank: 30, title: 'River' },\n    { _id: 'ep-c', rank: 20, title: 'Forest' },\n    { _id: 'ep-d', rank: 10, title: 'Coast' }\n  ]);\n  const firstPage = await episodes.find().sort({ rank: -1, _id: -1 }).limit(2).toArray();\n  const last = firstPage.at(-1);\n  await episodes.insertOne({ _id: 'ep-new', rank: 50, title: 'Summit' });\n  const offsetPage = await episodes.find().sort({ rank: -1, _id: -1 }).skip(2).limit(2).toArray();\n  const after = { $or: [{ rank: { $lt: last.rank } }, { rank: last.rank, _id: { $lt: last._id } }] };\n  const cursorPage = await episodes.find(after).sort({ rank: -1, _id: -1 }).limit(2).toArray();\n  console.log(offsetPage.map(episode => episode.title).join(','));\n  console.log(cursorPage.map(episode => episode.title).join(','));\n} finally {\n  await client.close();\n  await server.stop();\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "River,Forest\nForest,Coast"
          ]
        },
        "partB": {
          "ask": "The podcast UI also needs a direct jump to page 80, with no saved boundary tokens. Which approach supports that interaction most directly?",
          "options": [
            "Use a cursor token based on the last row of page 79 without reading it.",
            "Use an offset from the page number, accepting the cost of skipped entries.",
            "Use a document count as the boundary key for the requested page of rows.",
            "Use a smaller batch size to infer the first row of the requested page."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-populate-l3-s1-q09",
        "topicId": "mg-populate",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\ntry {\n  const speakerSchema = new mongoose.Schema({ _id: String, stageName: String, fee: Number });\n  const sessionSchema = new mongoose.Schema({\n    _id: String,\n    speakers: [{ type: String, ref: 'FestivalSpeaker' }]\n  });\n  const Speaker = mongoose.model('FestivalSpeaker', speakerSchema);\n  const Session = mongoose.model('FestivalSession', sessionSchema);\n  await Speaker.create([\n    { _id: 'sp-a', stageName: 'Orbit', fee: 90 },\n    { _id: 'sp-b', stageName: 'Echo', fee: 80 }\n  ]);\n  await Session.create({ _id: 'talk-a', speakers: ['sp-a', 'sp-b'] });\n  await Speaker.deleteOne({ _id: 'sp-b' });\n  const session = await Session.findById('talk-a').populate({ path: 'speakers', select: 'stageName -_id' });\n  console.log(session.speakers.length);\n  console.log(session.speakers.map(speaker => speaker.stageName).join(','));\n  console.log(session.speakers[0].fee === undefined);\n} finally {\n  await mongoose.disconnect();\n  await server.stop();\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "1\nOrbit\ntrue"
          ]
        },
        "partB": {
          "ask": "The festival wants a reference to point at different model types depending on a stored field. Which schema feature fits that requirement?",
          "options": [
            "Use `refPath` to read the target model name from a document field.",
            "Use `select` to map a foreign collection name from a document field.",
            "Use `match` to change the foreign model name from a document field.",
            "Use `lean` to resolve the foreign model name from a document field."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-in-express-api-l3-s1-q10",
        "topicId": "mg-in-express-api",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nimport express from 'express';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst accountSchema = new mongoose.Schema({\n  _id: String, handle: String,\n  passwordHash: { type: String, select: false }\n}, { versionKey: false });\nconst Account = mongoose.model('WorkshopAccount', accountSchema);\nconst app = express();\napp.use(express.json());\napp.post('/accounts', async (req, res) => {\n  const account = await Account.create({ _id: 'maker-a', handle: req.body.handle, passwordHash: 'stored-hash' });\n  res.status(201).json(account);\n});\nconst httpServer = app.listen(0);\ntry {\n  const port = httpServer.address().port;\n  const response = await fetch('http://127.0.0.1:' + port + '/accounts', {\n    method: 'POST', headers: { 'content-type': 'application/json' },\n    body: JSON.stringify({ handle: 'potter' })\n  });\n  const body = await response.json();\n  console.log(Object.keys(body).sort().join(','));\n} finally {\n  await new Promise((resolve, reject) => httpServer.close(error => error ? reject(error) : resolve()));\n  await mongoose.disconnect();\n  await server.stop();\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "_id,handle,passwordHash"
          ]
        },
        "partB": {
          "ask": "A second workshop route calls `findById(...).lean()` for a dashboard. What does `lean` change about the query result?",
          "options": [
            "It returns a hydrated document with change tracking and schema methods.",
            "It returns an aggregation cursor with grouped rows and computed fields.",
            "It returns a plain object without document change tracking or `save`.",
            "It returns a JSON string with encoding applied and escaped values."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-errors-l3-s1-q11",
        "topicId": "mg-errors",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nimport express from 'express';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst patronSchema = new mongoose.Schema({ badge: { type: String, unique: true } });\nconst Patron = mongoose.model('MuseumPatron', patronSchema);\nawait Patron.init();\nawait Patron.create({ _id: new mongoose.Types.ObjectId('000000000000000000000001'), badge: 'blue' });\nconst app = express();\napp.post('/patrons', async (req, res) => {\n  await Patron.create({ _id: new mongoose.Types.ObjectId('000000000000000000000002'), badge: 'blue' });\n  res.sendStatus(201);\n});\napp.get('/patrons/:id', async (req, res) => {\n  res.json(await Patron.findById(req.params.id));\n});\napp.use((error, req, res, next) => res.status(500).json({ message: 'Request failed' }));\nconst httpServer = app.listen(0);\ntry {\n  const port = httpServer.address().port;\n  const base = 'http://127.0.0.1:' + port;\n  const duplicate = await fetch(base + '/patrons', { method: 'POST' });\n  await duplicate.text();\n  console.log(duplicate.status);\n  const invalid = await fetch(base + '/patrons/not-an-id');\n  await invalid.text();\n  console.log(invalid.status);\n} finally {\n  await new Promise((resolve, reject) => httpServer.close(error => error ? reject(error) : resolve()));\n  await mongoose.disconnect();\n  await server.stop();\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "500\n500"
          ]
        },
        "partB": {
          "ask": "A museum form also needs field-level messages from document validation. What information does a Mongoose `ValidationError` provide?",
          "options": [
            "It provides the indexed key values from the database constraint failure.",
            "It provides the query filter and plan from the database command failure.",
            "It provides the connection address and retry count from the network failure.",
            "It provides an `errors` map keyed by paths with individual validation details."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-lookup-facet-l3-s1-q12",
        "topicId": "mg-lookup-facet",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\ntry {\n  const customers = db.collection('floristCustomers');\n  await customers.insertMany([\n    { _id: 'c-a', name: 'Harbor' },\n    { _id: 'c-b', name: 'Garden' },\n    { _id: 'c-c', name: 'Meadow' }\n  ]);\n  await db.collection('bouquetBookings').insertMany([\n    { _id: 'b-a', customerId: 'c-a' },\n    { _id: 'b-b', customerId: 'c-c' }\n  ]);\n  const rows = await customers.aggregate([\n    { $lookup: { from: 'bouquetBookings', localField: '_id', foreignField: 'customerId', as: 'bookings' } },\n    { $unwind: '$bookings' },\n    { $group: { _id: '$_id' } }\n  ]).toArray();\n  console.log(rows.length);\n} finally {\n  await client.close();\n  await server.stop();\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "2"
          ]
        },
        "partB": {
          "ask": "The florist wants two summary views from a single aggregation input. What does `$facet` let a pipeline express?",
          "options": [
            "It joins several foreign collections by assigning a collection to a branch.",
            "It runs multiple subpipelines on the same input and returns their arrays.",
            "It merges source collections by adding their document streams into one.",
            "It partitions the input by shard key and returns one cursor per partition."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-embed-vs-reference-l3-s1-q13",
        "topicId": "mg-embed-vs-reference",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\ntry {\n  const posts = db.collection('recipePosts');\n  await posts.insertOne({ _id: 'recipe-a', title: 'Soup', comments: [] });\n  await posts.updateOne({ _id: 'recipe-a' }, {\n    $push: { comments: { _id: 'note-a', text: 'Use less salt', approved: true } }\n  });\n  await posts.updateOne({ _id: 'recipe-a' }, {\n    $push: { comments: { _id: 'note-b', text: 'Add lemon', approved: false } }\n  });\n  const post = await posts.findOne({ _id: 'recipe-a' });\n  console.log(post.comments.length);\n  console.log(post.comments.filter(comment => comment.approved).map(comment => comment.text).join(','));\n} finally {\n  await client.close();\n  await server.stop();\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "2\nUse less salt"
          ]
        },
        "partB": {
          "ask": "A recipe page keeps at most five short comments, reads them with the post, and edits the pair together. Which model best suits those constraints?",
          "options": [
            "Store separate comments so displaying the page can use two independent reads.",
            "Store comment text as identifiers so the page can reconstruct it from keys.",
            "Embed comments so one read and one document update can serve the page together.",
            "Store comments inside author records so post edits can update several authors."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain when a separate comments collection would be better than the embedded array shown here.",
          "keyPoints": [
            "An embedded array suits bounded comments read together with the recipe.",
            "Unbounded comments can approach the 16 MiB document size limit.",
            "Separate comment documents support independent pagination, moderation, and writes.",
            "Separate documents need a post reference and a suitable index; cross-document atomic changes may need a transaction."
          ],
          "modelAnswer": "Embedding suits a small, bounded set of comments that the recipe page reads together, and it permits an atomic update within that document. A separate collection is better when comment volume grows without a small bound or moderators need independent filtering and pagination. It also avoids repeatedly growing a recipe document toward the 16 MiB limit and concentrates less concurrent writing on that document. Store an indexed reference to the recipe, and use a transaction when an invariant requires atomic changes across documents."
        }
      },
      {
        "id": "mg-modelling-patterns-l3-s1-q14",
        "topicId": "mg-modelling-patterns",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\ntry {\n  const tags = db.collection('journalTags');\n  const articles = db.collection('journalArticles');\n  await tags.insertMany([\n    { _id: 'tag-a', label: 'travel' }, { _id: 'tag-b', label: 'food' }\n  ]);\n  await articles.insertOne({ _id: 'story-a', title: 'Market walk', tagIds: ['tag-a'] });\n  await articles.updateOne({ _id: 'story-a' }, { $addToSet: { tagIds: 'tag-b' } });\n  await articles.updateOne({ _id: 'story-a' }, { $addToSet: { tagIds: 'tag-b' } });\n  const article = await articles.findOne({ _id: 'story-a' });\n  const labels = await tags.find({ _id: { $in: article.tagIds } }).sort({ label: 1 }).toArray();\n  console.log(article.tagIds.length);\n  console.log(labels.map(tag => tag.label).join(','));\n} finally {\n  await client.close();\n  await server.stop();\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "2\nfood,travel"
          ]
        },
        "partB": {
          "ask": "A journal caps tags per article at eight and usually reads tags with the article. Which relationship model fits this access pattern?",
          "options": [
            "Keep tag identifiers on the article, with an index for reverse searches.",
            "Keep article identifiers on the tag, with a growing list for popular tags.",
            "Keep pairs in a linking collection, with separate reads for article tags.",
            "Keep labels inside a shared delimited string, with text parsing for lookups."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain when identifiers on the tag or a linking collection would be better than identifiers on the article.",
          "keyPoints": [
            "A bounded `tagIds` array suits reads that start from an article.",
            "Article identifiers on a tag suit bounded memberships and reads that start from a tag.",
            "A linking collection handles large memberships and relationship metadata.",
            "A unique compound index in a linking collection can prevent duplicate article-tag pairs."
          ],
          "modelAnswer": "The `tagIds` array fits a bounded number of tags that are usually read from an article. Identifiers on a tag can fit reads that start from the tag when its article membership stays bounded, but a popular tag can outgrow that approach. A linking collection is useful when memberships grow large or need fields such as an assignment source. Index the relationship for the read directions you need, and use a unique compound index to reject duplicate pairs."
        }
      },
      {
        "id": "mg-mongo-vs-sql-l3-s1-q15",
        "topicId": "mg-mongo-vs-sql",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\ntry {\n  await db.collection('grantRegions').insertOne({ _id: 'r-a', label: 'North' });\n  await db.collection('grantTeams').insertOne({ _id: 't-a', regionId: 'r-a', label: 'Field' });\n  await db.collection('grantProjects').insertOne({ _id: 'p-a', teamId: 't-a', title: 'Wetlands' });\n  await db.collection('grantAwards').insertMany([\n    { _id: 'g-a', projectId: 'p-a', amount: 40 },\n    { _id: 'g-b', projectId: 'p-a', amount: 60 }\n  ]);\n  const rows = await db.collection('grantAwards').aggregate([\n    { $lookup: { from: 'grantProjects', localField: 'projectId', foreignField: '_id', as: 'project' } },\n    { $unwind: '$project' },\n    { $lookup: { from: 'grantTeams', localField: 'project.teamId', foreignField: '_id', as: 'team' } },\n    { $unwind: '$team' },\n    { $lookup: { from: 'grantRegions', localField: 'team.regionId', foreignField: '_id', as: 'region' } },\n    { $unwind: '$region' },\n    { $group: { _id: '$region.label', total: { $sum: '$amount' } } },\n    { $sort: { _id: 1 } }\n  ]).toArray();\n  for (const row of rows) console.log(row._id + ':' + row.total);\n} finally {\n  await client.close();\n  await server.stop();\n}",
        "partA": {
          "ask": "What does this print? Give the exact output, with one line per console call.",
          "accepted": [
            "North:100"
          ]
        },
        "partB": {
          "ask": "Grant reporting now needs frequent ad hoc joins and database-enforced foreign keys. Which direction most directly matches those requirements?",
          "options": [
            "Keep document references and use application checks as foreign key enforcement.",
            "Embed copies of related records and synchronize changes through background jobs.",
            "Precompute a report document and rebuild it when an analyst changes the query.",
            "Evaluate a relational database with foreign key constraints and flexible joins."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain when a different document model or a relational database would be better than repeatedly joining the four collections shown here.",
          "keyPoints": [
            "The three `$lookup` stages join four entity collections and this report totals 100.",
            "Embedding or a materialized report can reduce repeated joins for stable read patterns.",
            "Duplicating mutable fields requires an explicit consistency and update strategy.",
            "A relational database suits changing joins and database-enforced referential constraints."
          ],
          "modelAnswer": "The three `$lookup` stages join awards to projects, teams, and regions, producing a regional total of 100. For a stable, frequent report, selected embedded fields or a materialized summary can reduce repeated join work. Such duplication needs a clear policy for refreshing changed values and deciding whether historical reports should change. A relational database is worth choosing when changing join patterns and database-enforced referential constraints dominate the workload; this working pipeline alone does not establish a performance problem."
        }
      },
      {
        "id": "mg-projection-sort-l3-s2-q01",
        "topicId": "mg-projection-sort",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst exhibits = db.collection('museumExhibits');\nawait exhibits.insertMany([\n  { _id: 1, title: 'Clay', rank: 3, internalCost: 90 },\n  { _id: 2, title: 'Glass', rank: 1, internalCost: 40 },\n  { _id: 3, title: 'Stone', rank: 2, internalCost: 70 }\n]);\ntry {\n  await exhibits.find({}, { projection: { title: 1, internalCost: 0 } }).toArray();\n} catch (error) {\n  console.log(error.codeName);\n}\nconst page = await exhibits.find({}, { projection: { _id: 0, title: 1 } })\n  .sort({ rank: 1, _id: 1 }).skip(1).limit(1).toArray();\nconsole.log(page.map(exhibit => exhibit.title).join(','));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "Location31254\nStone"
          ]
        },
        "partB": {
          "ask": "The museum adds a second exhibit with the same `rank`. Which change makes page boundaries deterministic?",
          "options": [
            "Increase the page limit to include a larger group of tied records.",
            "Move the sorting operation after fetching the selected page records.",
            "Include a unique tie breaker after `rank` in the explicit sort specification.",
            "Remove the sort field from the projection sent with the page query."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step why the first query fails and how the corrected page is chosen.",
          "keyPoints": [
            "`title` is included while `internalCost` is excluded.",
            "An inclusion projection may exclude `_id` as a special case.",
            "`rank` and `_id` determine order before `skip` and `limit`.",
            "The stored `rank` can be used for sorting without being returned."
          ],
          "modelAnswer": "The first projection includes `title` but excludes `internalCost`, so MongoDB rejects it. The corrected projection includes `title` and uses the permitted exclusion of `_id`. Sorting by `rank` and then `_id` puts Glass before Stone before Clay, even though `rank` is absent from the returned documents. The query skips Glass and returns Stone."
        }
      },
      {
        "id": "mg-schemas-models-l3-s2-q02",
        "topicId": "mg-schemas-models",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst bakerySchema = new mongoose.Schema({\n  _id: String,\n  label: String,\n  capacity: { type: Number, default: 12 }\n}, { versionKey: false });\nconst BakeSlot = mongoose.model('BakeSlot', bakerySchema);\nawait BakeSlot.create({ _id: 'morning', label: 'Bread', tempOverride: 210 });\nconst stored = await BakeSlot.collection.findOne({ _id: 'morning' });\nconsole.log(Object.keys(stored).sort().join(','));\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "_id,capacity,label"
          ]
        },
        "partB": {
          "ask": "A bakery needs arbitrary named oven settings without weakening the rest of the schema. Which model change fits?",
          "options": [
            "Store the oven settings in a map whose values have an explicit numeric type.",
            "Store the oven settings in a virtual property that returns the submitted object.",
            "Store the oven settings as timestamps attached to the document creation event.",
            "Store the oven settings in an index declaration that names the submitted keys."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-queries-l3-s2-q03",
        "topicId": "mg-queries",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst rentalSchema = new mongoose.Schema({ _id: String, days: Number });\nrentalSchema.methods.extend = function() { this.days += 1; };\nconst Rental = mongoose.model('BikeRental', rentalSchema);\nawait Rental.create({ _id: 'r7', days: 2 });\nconst rental = await Rental.findById('r7').select('days').lean();\ntry {\n  rental.extend();\n  await rental.save();\n} catch (error) {\n  console.log(error.name);\n}\nconsole.log((await Rental.findById('r7').lean()).days);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "TypeError\n2"
          ]
        },
        "partB": {
          "ask": "The rental list is read frequently and rarely changes. Which separate change reduces returned fields?",
          "options": [
            "Add a unique index on the rental duration used in the display.",
            "Set a collection name matching the route used for the rental list.",
            "Register a save hook that copies the duration into a second field.",
            "Apply an explicit field selection to the query used for the list."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-crud-l3-s2-q04",
        "topicId": "mg-crud",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst lockers = db.collection('stationLockers');\nawait lockers.insertOne({ _id: 'L4', occupied: false });\nasync function reserveLocker(code) {\n  const result = await lockers.updateOne(\n    { _id: code, occupied: false }, { $set: { occupied: true } }\n  );\n  return result.acknowledged ? 'reserved' : 'failed';\n}\nconsole.log(await reserveLocker('L9'));\nconsole.log(await lockers.countDocuments({ occupied: true }));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "reserved\n0"
          ]
        },
        "partB": {
          "ask": "A locker service records update metrics. What distinction should those metrics preserve?",
          "options": [
            "The matched count measures changed fields; the modified count measures returned fields.",
            "The matched count measures selected documents; the modified count measures changed documents.",
            "The matched count measures index entries; the modified count measures scanned documents.",
            "The matched count measures retry attempts; the modified count measures successful connections."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-documents-l3-s2-q05",
        "topicId": "mg-documents",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst parcels = db.collection('courierParcels');\nconst trackingId = new ObjectId('000000000000000000000041');\nawait parcels.insertOne({ _id: trackingId, depot: 'north' });\nconst loaded = await parcels.findOne({ _id: trackingId });\nconst routeId = new ObjectId('000000000000000000000041');\nconst sameReference = loaded._id === routeId;\nconst sameValue = loaded._id.equals(routeId);\nconsole.log(sameReference);\nconsole.log(sameValue);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "false\ntrue"
          ]
        },
        "partB": {
          "ask": "The courier stores an external tracking code as a string alongside `_id`. What does that choice permit?",
          "options": [
            "A replacement BSON type that changes how the existing identifier compares in JavaScript code.",
            "A business identifier with its own validation and a separately chosen uniqueness constraint.",
            "A reference field that makes related depot documents join without an explicit query step.",
            "A shard assignment that routes parcel writes using the text of the external tracking code."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-lookup-facet-l3-s2-q06",
        "topicId": "mg-lookup-facet",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst classes = db.collection('gymClasses');\nawait db.collection('gymCoaches').insertOne({ _id: 'c1', name: 'Coach' });\nawait classes.insertMany([\n  { _id: 1, name: 'Boxing', coach: 'c1', open: true },\n  { _id: 2, name: 'Cycling', coach: 'c1', open: true },\n  { _id: 3, name: 'Dance', coach: 'missing', open: true },\n  { _id: 4, name: 'Stretch', coach: 'c1', open: false }\n]);\nconst [result] = await classes.aggregate([\n  { $match: { open: true } },\n  { $lookup: { from: 'gymCoaches', localField: 'coach', foreignField: '_id', as: 'trainer' } },\n  { $unwind: '$trainer' },\n  { $facet: {\n    page: [{ $sort: { name: 1, _id: 1 } }, { $skip: 1 }, { $limit: 1 }],\n    total: [{ $count: 'value' }]\n  } }\n]).toArray();\nconsole.log(result.page.map(entry => entry.name).join(','));\nconsole.log(result.total[0].value);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "Cycling\n2"
          ]
        },
        "partB": {
          "ask": "A gym adds attendance rows to the lookup and one class has several rows. Which design counts distinct classes?",
          "options": [
            "Sort the joined attendance rows before applying the page limit and total count.",
            "Apply a page limit to the attendance rows before starting the total count branch.",
            "Project the attendance identifier away before counting the joined class documents.",
            "Group the joined rows by class identifier before starting the page and count branches."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step which classes reach `$facet` and how its two branches produce the output.",
          "keyPoints": [
            "`$match` removes the closed class.",
            "`$lookup` produces an empty array for Dance.",
            "`$unwind` drops the empty array by default.",
            "`$facet` feeds the remaining classes to independent page and count pipelines."
          ],
          "modelAnswer": "`$match` removes Stretch because it is closed. `$lookup` attaches a coach to Boxing and Cycling but gives Dance an empty array, which `$unwind` drops. `$facet` sends the two remaining class documents to its independent branches. The page branch sorts them and skips Boxing, while the count branch counts two classes."
        }
      },
      {
        "id": "mg-write-methods-l3-s2-q07",
        "topicId": "mg-write-methods",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nlet saveRuns = 0;\nconst passSchema = new mongoose.Schema({ _id: String, visits: Number });\npassSchema.pre('save', function() { saveRuns += 1; });\nconst Pass = mongoose.model('PoolPass', passSchema);\nconst pass = new Pass({ _id: 'p3', visits: 4 });\nawait pass.save();\nawait Pass.updateOne({ _id: 'p3' }, { $inc: { visits: -1 } });\nconsole.log(saveRuns);\nconsole.log((await Pass.findById('p3').lean()).visits);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "1\n3"
          ]
        },
        "partB": {
          "ask": "A pool also needs auditing for query updates. What does `this` refer to in default `pre('updateOne')` middleware?",
          "options": [
            "It refers to the query object holding the filter and the requested update.",
            "It refers to the stored pass document populated with the fields being changed.",
            "It refers to the database connection that schedules the pending write operation.",
            "It refers to the schema definition used when the pass model was first compiled."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-validation-l3-s2-q08",
        "topicId": "mg-validation",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst meterSchema = new mongoose.Schema({\n  _id: String, quota: { type: Number, min: 0 }\n});\nconst Meter = mongoose.model('PrintMeter', meterSchema);\nawait Meter.create({ _id: 'desk', quota: 5 });\ntry {\n  await Meter.create({ _id: 'spare', quota: -2 });\n} catch (error) { console.log(error.name); }\nconst changed = await Meter.findOneAndUpdate(\n  { _id: 'desk' }, { $set: { quota: -2 } }, { returnDocument: 'after' }\n);\nconsole.log(changed.quota);\ntry {\n  await Meter.findOneAndUpdate(\n    { _id: 'desk' }, { $set: { quota: -2 } }, { runValidators: true }\n  );\n} catch (error) { console.log(error.name); }\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "ValidationError\n-2\nValidationError"
          ]
        },
        "partB": {
          "ask": "The print service needs a rule enforced for writes from several independent clients. Which layer fits?",
          "options": [
            "A document virtual that computes the quota when a client reads the record.",
            "A query projection that excludes invalid quota values from the returned record.",
            "A collection validator that checks the document rules during database writes.",
            "A connection pool setting that limits concurrent requests changing the record."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-indexes-l3-s2-q09",
        "topicId": "mg-indexes",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst seats = db.collection('theatreSeats');\nawait seats.insertMany(Array.from({ length: 12 }, (_, index) => ({\n  _id: index + 1, hall: index < 6 ? 'east' : 'west', row: index % 6\n})));\nawait seats.createIndex({ hall: 1, row: 1 });\nconst prefix = await seats.find({ hall: 'east', row: 2 })\n  .hint({ hall: 1, row: 1 }).explain('executionStats');\nconst suffix = await seats.find({ row: 2 })\n  .hint({ $natural: 1 }).explain('executionStats');\nfunction scanStage(plan) {\n  if (plan.stage === 'IXSCAN' || plan.stage === 'COLLSCAN') return plan.stage;\n  return scanStage(plan.inputStage || plan.queryPlan);\n}\nfor (const report of [prefix, suffix]) {\n  const stats = report.executionStats;\n  console.log(scanStage(report.queryPlanner.winningPlan),\n    stats.totalKeysExamined, stats.totalDocsExamined);\n}\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? The first query forces the compound index; the second forces a collection scan as a baseline for the suffix filter. Give both lines as scan stage, keys examined, and documents examined. The hints fix these plans rather than asking you to predict planner choice.",
          "accepted": [
            "IXSCAN 1 1\nCOLLSCAN 0 12"
          ]
        },
        "partB": {
          "ask": "For future seat searches, what does the ESR guideline suggest when building a compound index?",
          "options": [
            "Place range fields before equality fields, then sort fields when avoiding a sort is the priority.",
            "Place sort fields before range fields, then equality fields when avoiding a sort is the priority.",
            "Place projected fields before range fields, then equality fields when avoiding a sort is the priority.",
            "Place equality fields before sort fields, then range fields when avoiding a separate sort is the priority."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-populate-l3-s2-q10",
        "topicId": "mg-populate",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst criticSchema = new mongoose.Schema({ _id: String, name: String });\nconst Critic = mongoose.model('CafeCritic', criticSchema);\nconst postSchema = new mongoose.Schema({\n  _id: Number, title: String, critic: { type: String, ref: 'CafeCritic' }\n});\nconst Post = mongoose.model('CafePost', postSchema);\nawait Promise.all([Critic.init(), Post.init()]);\nawait Critic.create({ _id: 'c8', name: 'Editor' });\nawait Post.create([\n  { _id: 1, title: 'Tea', critic: 'c8' },\n  { _id: 2, title: 'Cake', critic: 'c8' },\n  { _id: 3, title: 'Soup', critic: 'c8' }\n]);\nlet operations = 0;\nmongoose.set('debug', function() { operations += 1; });\nconst posts = await Post.find().sort({ _id: 1 });\nfor (const post of posts) await post.populate('critic');\nmongoose.set('debug', false);\nconsole.log(operations);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "4"
          ]
        },
        "partB": {
          "ask": "The cafe renders the same critic name beside many reviews. Which read model reduces join work at display time?",
          "options": [
            "Store the critic reference as a hexadecimal string beside a second numeric identifier.",
            "Embed a critic name snapshot in reviews and define how name changes propagate.",
            "Sort the reviews by critic reference before rendering the existing review list.",
            "Increase the connection pool size before loading the referenced critic profiles."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-atlas-security-l3-s2-q11",
        "topicId": "mg-atlas-security",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst accounts = db.collection('archiveAccounts');\nawait accounts.insertOne({ _id: 'reader', login: 'reader', password: 'secret' });\nconst request = { body: { login: 'reader', password: { $ne: null } } };\nasync function login(body) {\n  return accounts.findOne({ login: body.login, password: body.password });\n}\nconst found = await login(request.body);\nconsole.log(found ? found.login : 'denied');\nconsole.log(await accounts.countDocuments());\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "reader\n1"
          ]
        },
        "partB": {
          "ask": "The archive moves to Atlas and stores its connection URI securely. What does an Atlas network access list control?",
          "options": [
            "It defines the permitted database actions for a role assigned to an application identity.",
            "It defines the permitted document fields returned by a query made through the application.",
            "It defines the permitted source addresses from which clients can reach the deployment.",
            "It defines the permitted password shapes accepted by the application during sign in."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-transactions-l3-s2-q12",
        "topicId": "mg-transactions",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst wallets = db.collection('festivalWallets');\nawait wallets.insertMany([\n  { _id: 'sender', balance: 30 }, { _id: 'receiver', balance: 10 }\n]);\nasync function transfer() {\n  await wallets.updateOne({ _id: 'sender' }, { $inc: { balance: -8 } });\n  throw new Error('credit service unavailable');\n  await wallets.updateOne({ _id: 'receiver' }, { $inc: { balance: 8 } });\n}\ntry { await transfer(); } catch {}\nconst balances = await wallets.find().sort({ _id: 1 }).toArray();\nconsole.log(balances.map(wallet => wallet._id + ':' + wallet.balance).join(','));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "receiver:10,sender:22"
          ]
        },
        "partB": {
          "ask": "A transaction callback may be retried during a festival transfer. How should it handle an external receipt email?",
          "options": [
            "Record a new outbox event in the transaction and deliver it with idempotent processing.",
            "Send the email before the transaction begins and discard its identifier after sending.",
            "Send the email inside the callback and use the database session as the email identifier.",
            "Start the email request beside the callback and rely on network ordering for delivery."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-pagination-l3-s2-q13",
        "topicId": "mg-pagination",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst feed = db.collection('gardenUpdates');\nawait feed.insertMany([\n  { _id: 1, score: 10, title: 'Seeds' },\n  { _id: 2, score: 20, title: 'Soil' },\n  { _id: 3, score: 20, title: 'Sprouts' },\n  { _id: 4, score: 30, title: 'Water' }\n]);\nawait feed.createIndex({ score: -1, _id: -1 });\nconst first = await feed.find().sort({ score: -1, _id: -1 }).limit(2).toArray();\nconst anchor = first.at(-1);\nawait feed.insertOne({ _id: 5, score: 40, title: 'Compost' });\nconst next = await feed.find({ $or: [\n  { score: { $lt: anchor.score } },\n  { score: anchor.score, _id: { $lt: anchor._id } }\n] }).sort({ score: -1, _id: -1 }).limit(2).toArray();\nconsole.log(first.map(entry => entry.title).join(','));\nconsole.log(next.map(entry => entry.title).join(','));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "Water,Sprouts\nSoil,Seeds"
          ]
        },
        "partB": {
          "ask": "A garden dashboard needs direct access to numbered pages in a small stable result set. Which choice fits?",
          "options": [
            "Use cursor pagination because an arbitrary page number supplies its preceding sort boundary.",
            "Use a growing result limit because it avoids retrieving records from earlier numbered pages.",
            "Use offset pagination because numbered pages can be translated into a bounded skip value.",
            "Use an unsorted query because storage position provides a stable boundary for numbered pages."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain how the cursor handles the tied `score`, and when `skip` with `limit` would be a better choice.",
          "keyPoints": [
            "`_id` breaks ties in `score`.",
            "The next filter follows the descending lexicographic boundary.",
            "A new entry ahead of the boundary does not shift this next page.",
            "`skip` and `limit` suit bounded results requiring direct numbered pages."
          ],
          "modelAnswer": "The first page sorts by descending `score` and then descending `_id`, ending at Sprouts. The next filter accepts lower scores or a tied score with a lower `_id`, so Soil remains eligible. Compost is ahead of the boundary and does not shift the next page, although mutable sort values would need more care. `skip` with `limit` can be simpler for small stable results that need direct numbered page access."
        }
      },
      {
        "id": "mg-write-methods-l3-s2-q14",
        "topicId": "mg-write-methods",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst souvenirSchema = new mongoose.Schema({ _id: String, stock: Number });\nconst Souvenir = mongoose.model('AquariumSouvenir', souvenirSchema);\nawait Souvenir.create({ _id: 'whale', stock: 1 });\nasync function buy() {\n  const reserved = await Souvenir.findOneAndUpdate(\n    { _id: 'whale', stock: { $gte: 1 } },\n    { $inc: { stock: -1 } }, { returnDocument: 'after' }\n  );\n  return reserved ? 'confirmed' : 'sold out';\n}\nconst receipts = await Promise.all([buy(), buy()]);\nconsole.log(receipts.sort().join(','));\nconsole.log((await Souvenir.findById('whale').lean()).stock);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "confirmed,sold out\n0"
          ]
        },
        "partB": {
          "ask": "The aquarium now needs stock and a separate prepaid balance to change together. Which design fits?",
          "options": [
            "Use a database transaction that includes the stock reservation and the conditional balance update.",
            "Use a document virtual to compute a balance adjustment while returning the stock record.",
            "Use a post save hook to start the balance update after confirming the stock reservation.",
            "Use two parallel updates and combine their acknowledged flags into one purchase response."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain when reading then calling `save` is suitable, and when a transaction would be better for this purchase.",
          "keyPoints": [
            "The stock condition and decrement are one atomic document update.",
            "A read followed by an unguarded save can race.",
            "`save` suits document logic with an explicit concurrency strategy.",
            "A transaction suits a stock change coupled to another document."
          ],
          "modelAnswer": "The condition on `stock` and its decrement run atomically on one document, so one buyer succeeds. Reading first and then saving a calculated value can race unless a concurrency check protects the write. Reading then calling `save` is useful for richer document validation or hooks when paired with suitable conflict handling. A transaction is better when reservation and a separate balance or purchase record must commit together."
        }
      },
      {
        "id": "mg-middleware-virtuals-l3-s2-q15",
        "topicId": "mg-middleware-virtuals",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst memberSchema = new mongoose.Schema({ _id: String, email: String });\nmemberSchema.pre('save', function() {\n  if (this.isModified('email')) this.email = this.email.trim().toLowerCase();\n});\nconst Member = mongoose.model('ChessMember', memberSchema);\nconst member = new Member({ _id: 'm2', email: '  TEAM@EXAMPLE.TEST  ' });\nawait member.save();\nconsole.log((await Member.collection.findOne({ _id: 'm2' })).email);\nmember.email = '  CLUB@EXAMPLE.TEST  ';\nawait member.save();\nconsole.log((await Member.collection.findOne({ _id: 'm2' })).email);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the output lines in order, separated by line breaks.",
          "accepted": [
            "team@example.test\nclub@example.test"
          ]
        },
        "partB": {
          "ask": "The chess club wants a computed display label without storing another field. Which feature fits?",
          "options": [
            "A schema default that copies the latest email when the existing record is queried.",
            "A virtual getter that derives the display label when the document is accessed.",
            "A model static that stores a display label during the collection index build.",
            "A query middleware hook that adds a persisted field during document hydration."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain the hook step by step, then say when a service function or database default would be more suitable.",
          "keyPoints": [
            "`pre('save')` runs before saving the document.",
            "`isModified` gates normalization when `email` changes.",
            "Query updates require their own normalization strategy.",
            "A service suits explicit workflows; a supported database default suits a missing value, not transforming supplied text."
          ],
          "modelAnswer": "Before saving, the hook checks whether `email` changed and normalizes its whitespace and case. Both saves change `email`, so both stored values are normalized. A service function can make normalization explicit across supported write paths, including query updates that do not run this save hook. A supported database default would suit supplying an absent value rather than transforming supplied text; MongoDB collection validation does not provide default assignment."
        }
      },
      {
        "id": "mg-aggregation-basics-l3-s3-q01",
        "topicId": "mg-aggregation-basics",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst rentals = db.collection('rentals');\nawait rentals.insertMany([\n  { _id: 1, depot: 'east', returned: true },\n  { _id: 2, depot: 'east', returned: false },\n  { _id: 3, depot: 'west', returned: false }\n]);\nconst report = await rentals.aggregate([\n  { $group: { _id: '$depot', total: { $sum: 1 } } },\n  { $match: { returned: false } },\n  { $sort: { _id: 1 } },\n  { $project: { _id: 0, depot: '$_id', total: 1 } }\n]).toArray();\nconsole.log(report.length);\nconsole.log(await rentals.countDocuments({ returned: false }));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines in the order printed.",
          "accepted": [
            "0\n2"
          ]
        },
        "partB": {
          "ask": "What is a useful role for `$project` in a reporting pipeline?",
          "options": [
            "It defines stored default field values for subsequent collection inserts.",
            "It selects output fields and computes expressions for final report documents.",
            "It defines compound index field keys for subsequent collection lookups.",
            "It enforces required field rules and rejects incomplete report documents."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step why the counts differ and how to count unreturned rentals by depot.",
          "keyPoints": [
            "`$group` emits `_id` and `total`, without `returned`.",
            "`$match` sees the documents emitted by the preceding stage.",
            "Move the `returned` filter before `$group`.",
            "Keep `$sort` before the final `$project` to order depot groups."
          ],
          "modelAnswer": "First, `$group` counts rentals by depot and emits documents containing `_id` and `total`. The following `$match` cannot find `returned: false` in those documents, so the report is empty. The separate `countDocuments` call still finds two unreturned rentals. Move `$match` before `$group`, then sort the groups and project the report fields."
        }
      },
      {
        "id": "mg-populate-l3-s3-q02",
        "topicId": "mg-populate",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst Writer = mongoose.model('Writer', new mongoose.Schema({\n  _id: String, penName: String\n}));\nconst Review = mongoose.model('Review', new mongoose.Schema({\n  _id: String, author: { type: String, ref: 'Writer' }\n}));\nawait Writer.create({ _id: 'w1', penName: 'ink' });\nawait Review.create({ _id: 'r1', author: 'w1' });\nconst review = await Review.findById('r1').populate({\n  path: 'auther', strictPopulate: false\n});\nconsole.log(typeof review.author);\nconsole.log(review.author === 'w1');\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines in the order printed.",
          "accepted": [
            "string\ntrue"
          ]
        },
        "partB": {
          "ask": "What does the schema option `ref` identify for a relationship?",
          "options": [
            "The foreign field whose values replace the parent document identifier.",
            "The index name used to enforce uniqueness across related collections.",
            "The local field where a joined document stores its parent identifier.",
            "The model name used when resolving documents for a populated path."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-explain-l3-s3-q03",
        "topicId": "mg-explain",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst parcels = db.collection('parcels');\nawait parcels.insertMany([\n  { _id: 1, hub: 'north', lane: 1, weight: 4 },\n  { _id: 2, hub: 'north', lane: 2, weight: 9 }\n]);\nawait parcels.createIndex({ hub: 1, lane: 1 });\nconst plan = await parcels.find({ hub: 'north' }).sort({ weight: -1 })\n  .hint({ hub: 1, lane: 1 }).explain('queryPlanner');\nconst stages = new Set();\nfunction visit(value) {\n  if (!value || typeof value !== 'object') return;\n  if (['SORT', 'IXSCAN'].includes(value.stage)) stages.add(value.stage);\n  for (const child of Object.values(value)) visit(child);\n}\nvisit(plan.queryPlanner.winningPlan);\nconsole.log([...stages].sort().join(' '));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines in the order printed.",
          "accepted": [
            "IXSCAN SORT"
          ]
        },
        "partB": {
          "ask": "What does `executionStats` add to a query plan inspection?",
          "options": [
            "It reports execution counters from running the winning query plan.",
            "It reports historical latency percentiles for the collection workload.",
            "It reports projected storage savings from proposed collection indexes.",
            "It reports application request traces for the active database session."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-errors-l3-s3-q04",
        "topicId": "mg-errors",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst Pass = mongoose.model('Pass', new mongoose.Schema({\n  _id: String, serial: { type: String, unique: true }\n}));\nawait Pass.init();\nawait Pass.create({ _id: 'p1', serial: 'gate-a' });\nfunction statusFor(error) {\n  return error.name === 'ValidationError' ? 409 : 500;\n}\ntry {\n  await Pass.create({ _id: 'p2', serial: 'gate-a' });\n} catch (error) {\n  console.log(statusFor(error));\n}\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines in the order printed.",
          "accepted": [
            "500"
          ]
        },
        "partB": {
          "ask": "What generally distinguishes a Mongoose `CastError` from a `ValidationError`?",
          "options": [
            "Casting checks index conflicts; validation checks database connection settings.",
            "Casting checks query permissions; validation checks transaction commit results.",
            "Casting converts path values; validation checks constraints on those values.",
            "Casting changes field names; validation checks database storage settings."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-in-express-api-l3-s3-q05",
        "topicId": "mg-in-express-api",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nimport { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst Locker = mongoose.model('Locker', new mongoose.Schema({\n  _id: String, label: String, accessCode: { type: String, select: false }\n}));\nawait Locker.create({ _id: 'l1', label: 'upstairs', accessCode: 'hidden' });\nconst app = express();\napp.get('/lockers/:id', async (req, res) => {\n  const locker = await Locker.findById(req.params.id).lean();\n  res.json(locker);\n});\nconst httpServer = app.listen(0);\nawait new Promise(resolve => httpServer.once('listening', resolve));\nconst response = await fetch('http://127.0.0.1:' + httpServer.address().port + '/lockers/missing');\nconsole.log(response.status, await response.text());\nawait new Promise((resolve, reject) => httpServer.close(error => error ? reject(error) : resolve()));\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines in the order printed.",
          "accepted": [
            "200 null"
          ]
        },
        "partB": {
          "ask": "How should a route control sensitive fields in its response contract?",
          "options": [
            "Use a request parser that converts incoming JSON into plain objects.",
            "Use a response header that identifies the payload as JSON content.",
            "Use a response mapping that includes the fields intended for the client.",
            "Use a route parameter that identifies the collection document key."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-update-operators-l3-s3-q06",
        "topicId": "mg-update-operators",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst ovens = db.collection('ovens');\nawait ovens.insertOne({ _id: 'o1', cycles: 3, racks: [\n  { zone: 'top', ready: true, baked: 2 },\n  { zone: 'top', ready: false, baked: 5 },\n  { zone: 'base', ready: true, baked: 1 }\n] });\nawait ovens.updateOne({ _id: 'o1' }, {\n  $inc: { cycles: 1, 'racks.$[rack].baked': 2 },\n  $set: { 'racks.$[rack].ready': false }\n}, { arrayFilters: [{ 'rack.zone': 'top', 'rack.ready': true }] });\nconst oven = await ovens.findOne({ _id: 'o1' });\nconsole.log(JSON.stringify(oven));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines in the order printed.",
          "accepted": [
            "{\"_id\":\"o1\",\"cycles\":4,\"racks\":[{\"zone\":\"top\",\"ready\":false,\"baked\":4},{\"zone\":\"top\",\"ready\":false,\"baked\":5},{\"zone\":\"base\",\"ready\":true,\"baked\":1}]}"
          ]
        },
        "partB": {
          "ask": "What does `upsert: true` add to an update operation?",
          "options": [
            "It inserts a document when the update filter matches no existing document.",
            "It removes a matching document when the update leaves its values unchanged.",
            "It replaces the matching document with a copy of the query filter fields.",
            "It groups matching documents into a batch before applying the update fields."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Walk through the update and explain the final values in the printed oven document.",
          "keyPoints": [
            "The document filter selects `o1`.",
            "`arrayFilters` selects the ready rack in the top zone.",
            "`$inc` changes `cycles` and the selected rack's `baked` value.",
            "`$set` changes the selected rack's `ready` value without selecting a different rack."
          ],
          "modelAnswer": "The document filter finds `o1`, and the array filter matches the first rack using its original values. `$inc` raises `cycles` from three to four and that rack's `baked` value from two to four. `$set` also changes that rack's `ready` value to false in the same update. The other two racks do not match the array filter and keep their values."
        }
      },
      {
        "id": "mg-schemas-models-l3-s3-q07",
        "topicId": "mg-schemas-models",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst Studio = mongoose.model('Studio', new mongoose.Schema({\n  _id: String,\n  slug: { type: String, trim: true, lowercase: true },\n  tier: { type: String, enum: ['basic', 'plus'], default: 'basic' },\n  seats: { type: Number, default: 6 }\n}, { timestamps: true }));\nconst studio = await Studio.create({\n  _id: 's1', slug: '  LOFT  ', tier: undefined, seats: null\n});\nconsole.log(studio.slug, studio.tier, studio.seats);\nconsole.log(studio.createdAt instanceof Date, studio.updatedAt instanceof Date);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines in the order printed.",
          "accepted": [
            "loft basic null\ntrue true"
          ]
        },
        "partB": {
          "ask": "What is the role of a Mongoose model in an application?",
          "options": [
            "It is a query result holder that stores the latest matching document.",
            "It is a database transaction that stores pending document write operations.",
            "It is a collection index that stores searchable document field definitions.",
            "It is a compiled schema constructor with document and collection methods."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-middleware-virtuals-l3-s3-q08",
        "topicId": "mg-middleware-virtuals",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst badgeSchema = new mongoose.Schema({\n  _id: String, prefix: String, number: Number\n});\nbadgeSchema.virtual('label').get(function () {\n  return this.prefix + '-' + this.number;\n});\nbadgeSchema.pre('validate', function () {\n  console.log('validate', this.label);\n});\nbadgeSchema.pre('save', function () {\n  this.number += 1;\n  console.log('save', this.label);\n});\nbadgeSchema.post('save', function (badge) {\n  console.log('saved', badge.label);\n});\nconst Badge = mongoose.model('Badge', badgeSchema);\nconst badge = await Badge.create({ _id: 'b1', prefix: 'entry', number: 4 });\nconsole.log('stored', (await Badge.findById(badge._id).lean()).number);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines in the order printed.",
          "accepted": [
            "validate entry-4\nsave entry-5\nsaved entry-5\nstored 5"
          ]
        },
        "partB": {
          "ask": "How do document methods and model statics differ?",
          "options": [
            "Methods set up indexes; statics set up schema path validation rules.",
            "Methods operate on a document instance; statics are called on the model.",
            "Methods receive query builders; statics receive the parsed JSON response bodies.",
            "Methods configure connection pools; statics set up the default schema values."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-query-operators-l3-s3-q09",
        "topicId": "mg-query-operators",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst booths = db.collection('booths');\nawait booths.insertMany([\n  { _id: 1, shade: 'red' },\n  { _id: 2, shade: null },\n  { _id: 3 },\n  { _id: 4, shade: 'blue' }\n]);\nfor (const filter of [\n  { shade: { $in: [null, 'red'] } },\n  { shade: { $nin: ['red'] } },\n  { shade: { $ne: null } },\n  { shade: null, $and: [{ shade: { $exists: true } }] }\n]) {\n  console.log(await booths.countDocuments(filter));\n}\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines in the order printed.",
          "accepted": [
            "3\n3\n2\n1"
          ]
        },
        "partB": {
          "ask": "What does `$elemMatch` express for an array of embedded documents?",
          "options": [
            "It requires one array element to satisfy the supplied conditions together.",
            "It groups array elements by the document fields named in its condition.",
            "It sorts array elements by the document fields named in its condition.",
            "It projects document fields from array elements outside its condition."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-validation-l3-s3-q10",
        "topicId": "mg-validation",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nlet Appointment;\nlet arrived = 0;\nlet release;\nconst checked = new Promise(resolve => { release = resolve; });\nconst appointmentSchema = new mongoose.Schema({\n  _id: String,\n  slot: { type: String, validate: {\n    validator: async function (slot) {\n      const taken = await Appointment.exists({ slot });\n      if (++arrived === 2) release();\n      await checked;\n      return !taken;\n    }, message: 'slot taken'\n  } }\n});\nAppointment = mongoose.model('Appointment', appointmentSchema);\nawait Appointment.init();\nawait Promise.all([\n  Appointment.create({ _id: 'a1', slot: 'morning' }),\n  Appointment.create({ _id: 'a2', slot: 'morning' })\n]);\nconsole.log(await Appointment.countDocuments({ slot: 'morning' }));\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines in the order printed.",
          "accepted": [
            "2"
          ]
        },
        "partB": {
          "ask": "Which production change gives booking exclusivity a database-enforced boundary?",
          "options": [
            "Add a required validator to the slot and handle missing value errors.",
            "Add a response cache for the slot and handle cache expiration errors.",
            "Create a lookup index on the slot and handle database timeout errors.",
            "Create a unique index on the slot and handle duplicate key errors."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-testing-l3-s3-q11",
        "topicId": "mg-testing",
        "set": 3,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst mongoose = require('mongoose');\njest.setTimeout(30000);\nlet server;\nlet Herb;\nbeforeAll(async () => {\n  server = await MongoMemoryServer.create();\n  await mongoose.connect(server.getUri(), { runtimeAdapters: { os: require('node:os') } });\n  Herb = mongoose.model('Herb', new mongoose.Schema({ _id: String, label: String }));\n});\nafterAll(async () => {\n  await mongoose.disconnect();\n  await server.stop();\n});\ndescribe('herb catalogue', () => {\n  it('records a herb', async () => {\n    await Herb.create({ _id: 'h1', label: 'mint' });\n    expect(await Herb.countDocuments()).toBe(1);\n  });\n  it('starts with an empty catalogue', async () => {\n    expect(await Herb.countDocuments()).toBe(0);\n  });\n});",
        "partA": {
          "ask": "Give the Tests line from the Jest summary, including the counts and total.",
          "accepted": [
            "Tests: 1 failed, 1 passed, 2 total"
          ]
        },
        "partB": {
          "ask": "Which test setup provides independent collection contents within a shared database?",
          "options": [
            "Rebuild indexes before a test and reuse documents from previous assertions.",
            "Clear collections before a test and insert the fixtures that test needs.",
            "Open a new connection before a test and reuse the same database contents.",
            "Reset model registrations before a test and reuse the persisted fixtures."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-crud-l3-s3-q12",
        "topicId": "mg-crud",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst crates = db.collection('crates');\nawait crates.insertOne({ _id: 2, destination: 'dock' });\nlet errorCode;\ntry {\n  await crates.insertMany([\n    { _id: 1, destination: 'yard' },\n    { _id: 2, destination: 'shed' },\n    { _id: 3, destination: 'quay' }\n  ]);\n} catch (error) {\n  errorCode = error.code;\n}\nconsole.log(await crates.countDocuments(), errorCode);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines in the order printed.",
          "accepted": [
            "2 11000"
          ]
        },
        "partB": {
          "ask": "What does `deleteOne` report through its `deletedCount` field?",
          "options": [
            "The number of collection documents remaining after the deletion finishes.",
            "The number of query filter fields used to locate the deletion candidate.",
            "The number of documents removed by that acknowledged deletion operation.",
            "The number of index entries read while choosing the deletion target."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-indexes-l3-s3-q13",
        "topicId": "mg-indexes",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst notices = db.collection('notices');\nawait notices.insertMany([\n  { _id: 'n1', status: 'live', createdAt: new Date('2025-01-01T00:00:00Z') },\n  { _id: 'n2', status: 'draft', createdAt: new Date('2025-01-03T00:00:00Z') },\n  { _id: 'n3', status: 'live', createdAt: new Date('2025-01-02T00:00:00Z') }\n]);\nawait notices.createIndex({ status: 1, createdAt: -1 });\nconst page = await notices.find({ status: 'live' })\n  .sort({ createdAt: -1 }).limit(2)\n  .hint({ status: 1, createdAt: -1 }).toArray();\nconsole.log(page.map(notice => notice._id).join(' '));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines in the order printed.",
          "accepted": [
            "n3 n1"
          ]
        },
        "partB": {
          "ask": "For a large notice feed filtered by status and sorted by creation date, which index choice fits?",
          "options": [
            "Use two separate single-field indexes; their intersection supplies the requested date order.",
            "Use no secondary index; a small page limit bounds the records examined for sorting.",
            "Use a unique status index; uniqueness limits the documents returned for the feed.",
            "Use a status-then-date compound index; its key order supports the filter and sort."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain when two single-field indexes or no secondary index could be better than this compound index.",
          "keyPoints": [
            "The compound index follows equality on `status` with sorting on `createdAt`.",
            "Separate indexes may suit independent status and global date queries.",
            "A tiny collection or infrequent reads may not justify another index.",
            "Indexes consume space and add work to writes."
          ],
          "modelAnswer": "For this feed, equality on `status` followed by sorting on `createdAt` fits the compound index. Two single-field indexes may be more useful when separate requests search by status or list dates across statuses, although index intersection is not a substitute for this filter-and-sort index. No secondary index can be reasonable for a tiny collection or a rarely used report. Compare query frequency and latency with index storage and write costs before choosing."
        }
      },
      {
        "id": "mg-embed-vs-reference-l3-s3-q14",
        "topicId": "mg-embed-vs-reference",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst flowers = db.collection('flowers');\nconst receipts = db.collection('receipts');\nawait flowers.insertOne({ _id: 'f1', title: 'rose', price: 12 });\nconst flower = await flowers.findOne({ _id: 'f1' });\nawait receipts.insertOne({ _id: 'r1', lines: [\n  { flowerId: flower._id, title: flower.title, paid: flower.price, quantity: 2 }\n] });\nawait flowers.updateOne({ _id: 'f1' }, { $set: { price: 15 } });\nconst receipt = await receipts.findOne({ _id: 'r1' });\nconst current = await flowers.findOne({ _id: 'f1' });\nconsole.log(receipt.lines[0].paid * receipt.lines[0].quantity, current.price);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines in the order printed.",
          "accepted": [
            "24 15"
          ]
        },
        "partB": {
          "ask": "Which storage design suits a florist basket that must show current catalogue descriptions?",
          "options": [
            "Keep a catalogue reference and resolve the current description while reading the basket.",
            "Keep an embedded receipt snapshot and use its copied description while reading the basket.",
            "Keep a unique description index and use its key as the recorded historical basket content.",
            "Keep a validation rule and use its message as the displayed basket description."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain when a reference to the catalogue would be better and why the receipt keeps an embedded snapshot.",
          "keyPoints": [
            "The receipt stores the price paid, independent of future catalogue changes.",
            "The embedded line keeps the purchase facts together.",
            "A reference suits fields that should reflect the current catalogue.",
            "A reference can coexist with a historical price snapshot."
          ],
          "modelAnswer": "The embedded `paid` value records the price used at purchase, so changing the catalogue does not change the receipt total. Keeping line facts inside the receipt also lets one read retrieve those purchase facts. A reference is better for a live basket that should display a product's current description or availability. The stored `flowerId` can support that lookup while `paid` remains the historical snapshot."
        }
      },
      {
        "id": "mg-typescript-l3-s3-q15",
        "topicId": "mg-typescript",
        "set": 3,
        "environment": "typescript",
        "code": "import { Schema, model } from 'mongoose';\nimport type { InferSchemaType, HydratedDocument } from 'mongoose';\nconst roomSchema = new Schema({\n  label: { type: String, required: true },\n  limit: { type: Number, default: 8 },\n  enabled: { type: Boolean, default: true }\n});\ntype Room = InferSchemaType<typeof roomSchema>;\ntype SeatLimit = Room['limit'];\nconst RoomModel = model<Room>('Room', roomSchema);\nconst draft: HydratedDocument<Room> = new RoomModel({ label: 'quiet' });\nconst limit: SeatLimit = draft.limit;",
        "check": "typeOf(\"SeatLimit\")",
        "partA": {
          "ask": "What type does the compiler print for `SeatLimit`? Give the type text.",
          "accepted": [
            "number"
          ]
        },
        "partB": {
          "ask": "Which typing approach suits a service whose schema is the source of its stored field definitions?",
          "options": [
            "Use a hand-written interface so TypeScript compares schema edits with the interface during builds.",
            "Use `InferSchemaType` to derive the stored fields and `HydratedDocument` for document instance capabilities.",
            "Use a type assertion on query results so TypeScript verifies database values at request time.",
            "Use the `any` type for documents so TypeScript infers field constraints from production responses."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain when a hand-written interface would be better and how it differs from using `any`.",
          "keyPoints": [
            "`InferSchemaType` derives document fields from the schema.",
            "`HydratedDocument` adds Mongoose document capabilities to the field type.",
            "A hand-written interface can describe a contract owned outside the schema.",
            "`any` disables useful type checking rather than expressing that contract."
          ],
          "modelAnswer": "`InferSchemaType` keeps the stored field type tied to the schema, and `HydratedDocument` describes an instance with Mongoose document capabilities. A hand-written interface can be better when a shared domain contract is defined independently of persistence. That approach needs checks to keep the contract and runtime schema aligned. Using `any` removes useful field checking and does not establish such a contract."
        }
      }
    ],
};
