// MongoDB and Mongoose, level 2 (intermediate): 3 sets of 18 questions (one file per question: Node code run against a throwaway in-memory MongoDB with MongoDB 8 and Mongoose 9; the Jest questions are run with Jest; the TypeScript questions are compiled only).
// Written with Codex, then checked: every Node file was run twice and printed exactly one of its accepted answers, every TypeScript check was run with the compiler; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const MONGODB_MONGOOSE_LEVEL_2: QuestionBank = {
  skillId: "mongodb-mongoose",
  level: 2,
  questions: [
      {
        "id": "mg-documents-l2-s1-q01",
        "topicId": "mg-documents",
        "set": 1,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst { MongoClient, ObjectId } = require('mongodb');\n(async () => {\n  const server = await MongoMemoryServer.create();\n  const client = await MongoClient.connect(server.getUri());\n  const db = client.db('practice');\n  const shelf = db.collection('library');\n  await shelf.insertOne({ _id: 'b7', title: 'Atlas', pages: 80 });\n  const book = await shelf.findOne({ _id: 'b7' });\n  console.log(JSON.stringify(book));\n  const first = new ObjectId();\n  const second = new ObjectId();\n  console.log(first.toHexString().length, first.equals(second));\n  await client.close();\n  await server.stop();\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "{\"_id\":\"b7\",\"title\":\"Atlas\",\"pages\":80}\n24 false"
          ]
        },
        "partB": {
          "ask": "How does BSON relate to JSON when an application stores a document?",
          "options": [
            "BSON stores document text, with field types inferred when the text reaches a client.",
            "BSON stores relational rows, with nested fields represented through foreign keys.",
            "BSON encodes documents in binary, with types such as dates beyond JSON primitives.",
            "BSON stores JavaScript source, with field values rebuilt by evaluating expressions."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-crud-l2-s1-q02",
        "topicId": "mg-crud",
        "set": 1,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst { MongoClient, ObjectId } = require('mongodb');\n(async () => {\n  const server = await MongoMemoryServer.create();\n  const client = await MongoClient.connect(server.getUri());\n  const db = client.db('practice');\n  const trays = db.collection('bakery');\n  const batch = await trays.insertMany([\n    { _id: 1, flavor: 'rye', stock: 4 },\n    { _id: 2, flavor: 'oat', stock: 6 },\n    { _id: 3, flavor: 'corn', stock: 2 }\n  ]);\n  console.log(batch.insertedCount, Object.keys(batch.insertedIds).length);\n  const change = await trays.updateOne({ flavor: 'rice' }, { $inc: { stock: 2 } });\n  console.log(change.matchedCount, change.modifiedCount);\n  await client.close();\n  await server.stop();\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "3 3\n0 0"
          ]
        },
        "partB": {
          "ask": "What does an acknowledged driver write result describe?",
          "options": [
            "It reports write outcomes, with counts or identifiers for that operation.",
            "It contains a query cursor, with batches for reading the affected documents.",
            "It contains a live document, with later edits tracked for a following save.",
            "It reports index coverage, with stages used when locating matching records."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-query-operators-l2-s1-q03",
        "topicId": "mg-query-operators",
        "set": 1,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst { MongoClient, ObjectId } = require('mongodb');\n(async () => {\n  const server = await MongoMemoryServer.create();\n  const client = await MongoClient.connect(server.getUri());\n  const db = client.db('practice');\n  const routes = db.collection('trail_map');\n  await routes.insertMany([\n    { _id: 1, name: 'Birch', title: 'Ridge', distance: 5, region: 'east' },\n    { _id: 2, name: 'Cedar', title: 'Brook', distance: 8, region: 'west' },\n    { _id: 3, name: 'Aspen', title: 'Grove', distance: 3, region: 'north' },\n    { _id: 4, name: 'Elm', title: 'Dune', distance: 9, region: 'east' }\n  ]);\n  const range = await routes.find({ distance: { $gt: 3, $lte: 8 } }).sort({ name: 1 }).toArray();\n  console.log(range.map(trail => trail.name).join(','));\n  const regions = await routes.find({ region: { $in: ['east', 'north'] } }).sort({ title: 1 }).toArray();\n  console.log(regions.map(trail => trail.title).join(','));\n  await client.close();\n  await server.stop();\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "Birch,Cedar\nDune,Grove,Ridge"
          ]
        },
        "partB": {
          "ask": "What does `$exists` with a true value test when applied to the field `note`?",
          "options": [
            "It tests whether the document has a nonempty string stored under the `note` field.",
            "It tests whether the document has a stored index entry created for its `note` field.",
            "It tests whether the document has a value different from null in its `note` field.",
            "It tests whether the document has the `note` field, including an explicitly stored null value."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step in your own words how the two filters choose and order the trail records.",
          "keyPoints": [
            "`$gt` excludes distance 3 while `$lte` includes distance 8.",
            "`$in` matches either east or north in `region`.",
            "The first query sorts by `name`; the second sorts by `title`."
          ],
          "modelAnswer": "The first query keeps distances greater than 3 and at most 8, so Birch and Cedar remain. Sorting by `name` puts Birch first. The second query uses `$in` to keep east and north regions, including Elm, Aspen and Birch. Sorting by `title` produces Dune, Grove and Ridge."
        }
      },
      {
        "id": "mg-update-operators-l2-s1-q04",
        "topicId": "mg-update-operators",
        "set": 1,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst { MongoClient, ObjectId } = require('mongodb');\n(async () => {\n  const server = await MongoMemoryServer.create();\n  const client = await MongoClient.connect(server.getUri());\n  const db = client.db('practice');\n  const passes = db.collection('ticket_desk');\n  await passes.insertOne({ _id: 't4', zone: 'rear', credits: 2 });\n  await passes.updateOne({ _id: 't4' }, { $set: { zone: 'front' } });\n  console.log(JSON.stringify(await passes.findOne({ _id: 't4' })));\n  await passes.updateOne({ _id: 't4' }, { $inc: { credits: 5 } });\n  await passes.updateOne({ _id: 't4' }, { $inc: { credits: 5 } });\n  console.log((await passes.findOne({ _id: 't4' })).credits);\n  await client.close();\n  await server.stop();\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "{\"_id\":\"t4\",\"zone\":\"front\",\"credits\":2}\n12"
          ]
        },
        "partB": {
          "ask": "What is an upsert in a MongoDB update operation?",
          "options": [
            "It replaces a matching document with the filter fields and discards update operators.",
            "It updates a matching document or inserts a document when the filter finds no match.",
            "It stages a document change in memory and writes it when the connection is closed.",
            "It joins matching documents from another collection before applying update operators."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-embed-vs-reference-l2-s1-q05",
        "topicId": "mg-embed-vs-reference",
        "set": 1,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst { MongoClient, ObjectId } = require('mongodb');\n(async () => {\n  const server = await MongoMemoryServer.create();\n  const client = await MongoClient.connect(server.getUri());\n  const db = client.db('practice');\n  const purchases = db.collection('florist_sales');\n  const patrons = db.collection('florist_patrons');\n  await patrons.insertOne({ _id: 'c3', name: 'Guest' });\n  await purchases.insertOne({ _id: 's8', customerId: 'c3', lines: [\n    { stem: 'iris', quantity: 2, price: 4 },\n    { stem: 'fern', quantity: 3, price: 2 }\n  ] });\n  const sale = await purchases.findOne({ _id: 's8' });\n  console.log(sale.lines.reduce((sum, line) => sum + line.quantity * line.price, 0));\n  const patron = await patrons.findOne({ _id: sale.customerId });\n  console.log(patron.name);\n  await client.close();\n  await server.stop();\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "14\nGuest"
          ]
        },
        "partB": {
          "ask": "Which consideration favors storing a relationship as a reference?",
          "options": [
            "The related record is small and normally travels with its parent during reads.",
            "The related record has its own lifecycle and is shared by several distinct parent records.",
            "The related record needs a nested path so its parent can validate a local field.",
            "The related record needs a local update within the same parent document boundary."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-modelling-patterns-l2-s1-q06",
        "topicId": "mg-modelling-patterns",
        "set": 1,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst { MongoClient, ObjectId } = require('mongodb');\n(async () => {\n  const server = await MongoMemoryServer.create();\n  const client = await MongoClient.connect(server.getUri());\n  const db = client.db('practice');\n  const posts = db.collection('garden_journal');\n  await posts.insertMany([\n    { _id: 'p1', title: 'Beds', tagIds: ['soil', 'spring'], comments: [{ text: 'Start' }] },\n    { _id: 'p2', title: 'Seeds', tagIds: ['spring'], comments: [] },\n    { _id: 'p3', title: 'Tools', tagIds: ['care'], comments: [] }\n  ]);\n  const tagged = await posts.find({ tagIds: 'spring' }).sort({ title: 1 }).toArray();\n  console.log(tagged.map(post => post.title).join(','));\n  await posts.updateOne({ _id: 'p1' }, {\n    $push: { comments: { $each: [{ text: 'Water' }, { text: 'Mulch' }], $slice: -1 } }\n  });\n  const bed = await posts.findOne({ _id: 'p1' });\n  console.log(bed.comments.length, bed.comments[0].text);\n  await client.close();\n  await server.stop();\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "Beds,Seeds\n1 Mulch"
          ]
        },
        "partB": {
          "ask": "What tradeoff comes with storing many-to-many links as arrays of reference ids?",
          "options": [
            "Arrays move links into a join collection, while source records retain their scalar fields.",
            "Arrays embed copies of target records, while target edits propagate through those copies.",
            "Arrays enforce target existence through a foreign key, while reads resolve missing links.",
            "Arrays keep links near the source, while large link sets can grow the source document."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-indexes-l2-s1-q07",
        "topicId": "mg-indexes",
        "set": 1,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst { MongoClient, ObjectId } = require('mongodb');\n(async () => {\n  const server = await MongoMemoryServer.create();\n  const client = await MongoClient.connect(server.getUri());\n  const db = client.db('practice');\n  const lockers = db.collection('gym_lockers');\n  await lockers.createIndex({ section: 1 }, { name: 'section_idx' });\n  await lockers.createIndex({ code: 1 }, { unique: true, name: 'code_unique' });\n  console.log((await lockers.listIndexes().toArray()).map(index => index.name).sort().join(','));\n  await lockers.insertOne({ _id: 1, code: 'L2', section: 'east' });\n  try {\n    await lockers.insertOne({ _id: 2, code: 'L2', section: 'west' });\n  } catch (error) {\n    console.log(error.code);\n  }\n  await client.close();\n  await server.stop();\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "_id_,code_unique,section_idx\n11000"
          ]
        },
        "partB": {
          "ask": "What does ESR suggest for a compound index supporting a query and its sort?",
          "options": [
            "Place equality fields first, then sort fields, then range fields for the query shape.",
            "Place sort fields first, then equality fields, then range fields for a query shape.",
            "Place range fields first, then sort fields, then equality fields for the relevant query shape.",
            "Place fields in name order, then use index direction to express the query predicates."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step in your own words how the index setup and the two inserts produce the output.",
          "keyPoints": [
            "The collection has the default `_id_` index plus two named indexes.",
            "`listIndexes` lists metadata, and sorting gives a stable name order.",
            "`code_unique` rejects duplicate `code` values with error code 11000.",
            "The second insert has a different `_id` but repeats `code`."
          ],
          "modelAnswer": "Creating the indexes also creates the collection with its default `_id_` index. The code lists the three names and sorts them before printing. The first insert stores a locker with `code` equal to L2. The second insert repeats that value, so `code_unique` rejects it and the catch block prints 11000."
        }
      },
      {
        "id": "mg-explain-l2-s1-q08",
        "topicId": "mg-explain",
        "set": 1,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst { MongoClient, ObjectId } = require('mongodb');\n(async () => {\n  const server = await MongoMemoryServer.create();\n  const client = await MongoClient.connect(server.getUri());\n  const db = client.db('practice');\n  const rooms = db.collection('museum_rooms');\n  await rooms.insertMany([\n    { _id: 1, wing: 'east', seats: 12 },\n    { _id: 2, wing: 'west', seats: 20 },\n    { _id: 3, wing: 'east', seats: 30 }\n  ]);\n  const scan = await rooms.find({ seats: 20 }).explain('executionStats');\n  const plan = scan.queryPlanner.winningPlan;\n  console.log((plan.queryPlan || plan).stage);\n  await rooms.createIndex({ wing: 1 });\n  const indexed = await rooms.find({ wing: 'west' }).hint({ wing: 1 }).explain('executionStats');\n  console.log(indexed.executionStats.totalDocsExamined, indexed.executionStats.nReturned);\n  await client.close();\n  await server.stop();\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "COLLSCAN\n1 1"
          ]
        },
        "partB": {
          "ask": "What does `totalKeysExamined` measure in execution statistics?",
          "options": [
            "It counts document fields decoded from storage while evaluating the query predicates.",
            "It counts distinct indexes available to the optimizer when comparing query plans.",
            "It counts index entries scanned during execution of the selected query access plan.",
            "It counts result fields sent to the client after applying the requested projection."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-pagination-l2-s1-q09",
        "topicId": "mg-pagination",
        "set": 1,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst { MongoClient, ObjectId } = require('mongodb');\n(async () => {\n  const server = await MongoMemoryServer.create();\n  const client = await MongoClient.connect(server.getUri());\n  const db = client.db('practice');\n  const cabins = db.collection('camp_cabins');\n  await cabins.insertMany([\n    { _id: 1, name: 'Alder' }, { _id: 2, name: 'Beech' },\n    { _id: 3, name: 'Cypress' }, { _id: 4, name: 'Dogwood' },\n    { _id: 5, name: 'Elder' }\n  ]);\n  const page = 2, size = 2;\n  const slice = await cabins.find().sort({ name: 1, _id: 1 }).skip((page - 1) * size).limit(size).toArray();\n  console.log(slice.map(cabin => cabin.name).join(','));\n  console.log(Math.ceil((await cabins.countDocuments()) / size));\n  await client.close();\n  await server.stop();\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "Cypress,Dogwood\n3"
          ]
        },
        "partB": {
          "ask": "What is the role of a tie-breaker field in cursor pagination?",
          "options": [
            "It supplies a distinct ordering position when several records share the main sort value.",
            "It supplies a page count estimate when several records share the main filter value.",
            "It supplies a snapshot boundary when several clients read during concurrent writes.",
            "It supplies an offset to discard when several pages precede the requested result page."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-aggregation-basics-l2-s1-q10",
        "topicId": "mg-aggregation-basics",
        "set": 1,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst { MongoClient, ObjectId } = require('mongodb');\n(async () => {\n  const server = await MongoMemoryServer.create();\n  const client = await MongoClient.connect(server.getUri());\n  const db = client.db('practice');\n  const rentals = db.collection('marina_rentals');\n  await rentals.insertMany([\n    { _id: 1, category: 'canoe', fee: 10 },\n    { _id: 2, category: 'canoe', fee: 15 },\n    { _id: 3, category: 'kayak', fee: 8 }\n  ]);\n  const totals = await rentals.aggregate([\n    { $group: { _id: '$category', total: { $sum: '$fee' } } }, { $sort: { _id: 1 } }\n  ]).toArray();\n  console.log(totals.map(row => row._id + ':' + row.total).join(','));\n  const averages = await rentals.aggregate([\n    { $group: { _id: '$category', mean: { $avg: '$fee' } } }, { $sort: { _id: 1 } }\n  ]).toArray();\n  console.log(averages.map(row => row._id + ':' + row.mean.toFixed(1)).join(','));\n  await client.close();\n  await server.stop();\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "canoe:25,kayak:8\ncanoe:12.5,kayak:8.0"
          ]
        },
        "partB": {
          "ask": "What is the role of `$project` in an aggregation pipeline?",
          "options": [
            "It stores pipeline output in a collection and replaces records with matching keys.",
            "It orders pipeline documents by selected fields and breaks ties with grouped values.",
            "It combines pipeline documents by selected keys and calculates accumulated values.",
            "It shapes pipeline documents by selecting fields and computing expressions."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-connecting-l2-s1-q11",
        "topicId": "mg-connecting",
        "set": 1,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst mongoose = require('mongoose');\n(async () => {\n  const server = await MongoMemoryServer.create();\n  await mongoose.connect(server.getUri(), { dbName: 'studio_archive' });\n  console.log(mongoose.connection.readyState, mongoose.connection.name);\n  await mongoose.disconnect();\n  console.log(mongoose.connection.readyState);\n  await server.stop();\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "1 studio_archive\n0"
          ]
        },
        "partB": {
          "ask": "What is the purpose of a connection pool in a database client?",
          "options": [
            "It keeps schema definitions for reuse when several models share the database client.",
            "It keeps reusable network connections for operations issued by the database client.",
            "It keeps pending documents for insertion when several writes share a transaction.",
            "It keeps query responses for reuse when several reads request the same documents."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-schemas-models-l2-s1-q12",
        "topicId": "mg-schemas-models",
        "set": 1,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst mongoose = require('mongoose');\n(async () => {\n  const server = await MongoMemoryServer.create();\n  await mongoose.connect(server.getUri());\n  const visitorSchema = new mongoose.Schema({\n    _id: String,\n    name: { type: String, required: true },\n    badge: { type: String, default: 'day' }\n  });\n  const Person = mongoose.model('Person', visitorSchema);\n  const visitor = await Person.create({ _id: 'v2', name: 'Reader' });\n  console.log(visitor.name, visitor.badge);\n  console.log(Person.collection.name);\n  await mongoose.disconnect();\n  await server.stop();\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "Reader day\npeople"
          ]
        },
        "partB": {
          "ask": "How do a Mongoose schema and a model relate?",
          "options": [
            "A schema holds a query result cache; a model provides serialization for that cache.",
            "A schema defines a network connection; a model provides pooling for that connection.",
            "A schema describes document structure; a model provides operations for its target collection.",
            "A schema stores collection documents; a model provides indexes for those documents."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step in your own words how the schema and model determine the printed values.",
          "keyPoints": [
            "`name` is required and the supplied Reader value satisfies it.",
            "`badge` defaults to day because the input omits it.",
            "`Person.create` validates and saves a document.",
            "`Person` maps to the collection name people by default."
          ],
          "modelAnswer": "The schema requires `name`, and the supplied Reader value satisfies that requirement. Since the input omits `badge`, Mongoose supplies its default value, day. `Person.create` validates and saves the document, so those two field values are printed. Mongoose pluralizes the model name `Person` to use the people collection."
        }
      },
      {
        "id": "mg-validation-l2-s1-q13",
        "topicId": "mg-validation",
        "set": 1,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst mongoose = require('mongoose');\n(async () => {\n  const server = await MongoMemoryServer.create();\n  await mongoose.connect(server.getUri());\n  const equipmentSchema = new mongoose.Schema({\n    _id: String,\n    label: { type: String, required: true },\n    capacity: { type: Number, min: 2 }\n  });\n  const Gear = mongoose.model('Gear', equipmentSchema);\n  try {\n    await Gear.create({ _id: 'g1', capacity: 4 });\n  } catch (error) {\n    console.log(error.name, Object.keys(error.errors).sort().join(','));\n  }\n  try {\n    await Gear.create({ _id: 'g2', label: 'Harness', capacity: 1 });\n  } catch (error) {\n    console.log(error.errors.capacity.kind);\n  }\n  await mongoose.disconnect();\n  await server.stop();\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "ValidationError label\nmin"
          ]
        },
        "partB": {
          "ask": "What does `runValidators: true` request for a Mongoose update?",
          "options": [
            "It requests document save hooks after the update has changed matching database records.",
            "It requests a schema scan of stored records before applying the update to a collection.",
            "It requests validation of the query filter using the model document validation rules.",
            "It requests update validators for supported operators on paths affected by the update."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-queries-l2-s1-q14",
        "topicId": "mg-queries",
        "set": 1,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst mongoose = require('mongoose');\n(async () => {\n  const server = await MongoMemoryServer.create();\n  await mongoose.connect(server.getUri());\n  const exhibitSchema = new mongoose.Schema({ name: String, hall: String });\n  const Exhibit = mongoose.model('Exhibit', exhibitSchema);\n  const hex = '000000000000000000000014';\n  await Exhibit.create({ _id: new mongoose.Types.ObjectId(hex), name: 'Fossil', hall: 'north' });\n  const exhibit = await Exhibit.findById(hex);\n  console.log(exhibit.name);\n  const brief = await Exhibit.findById(hex).select('name').lean();\n  console.log(Object.keys(brief).sort().join(','));\n  await mongoose.disconnect();\n  await server.stop();\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "Fossil\n_id,name"
          ]
        },
        "partB": {
          "ask": "What does `lean()` change about the returned query values?",
          "options": [
            "It returns plain objects without document methods or the change tracking of hydration.",
            "It returns hydrated documents with validation deferred until their next save operation.",
            "It returns query cursors with document fields decoded as the application requests them.",
            "It returns serialized JSON strings with document fields encoded for transport to clients."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-write-methods-l2-s1-q15",
        "topicId": "mg-write-methods",
        "set": 1,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst mongoose = require('mongoose');\n(async () => {\n  const server = await MongoMemoryServer.create();\n  await mongoose.connect(server.getUri());\n  const scoreSchema = new mongoose.Schema({ _id: String, points: Number });\n  const Score = mongoose.model('Score', scoreSchema);\n  await Score.create({ _id: 'r1', points: 7 });\n  const round = await Score.findById('r1');\n  round.points += 3;\n  await round.save();\n  console.log((await Score.findById('r1')).points);\n  const change = await Score.updateOne({ _id: 'r1' }, { $inc: { points: 4 } });\n  console.log(change.modifiedCount, (await Score.findById('r1')).points);\n  await mongoose.disconnect();\n  await server.stop();\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "10\n1 14"
          ]
        },
        "partB": {
          "ask": "What does `{ new: true }` request from `findByIdAndUpdate()`?",
          "options": [
            "It requests a fresh document insertion rather than changing the matching record.",
            "It requests a model instance copy rather than persisting the provided field changes.",
            "It requests the document after the update rather than its previously stored state.",
            "It requests a write result summary rather than returning a matching document value."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-populate-l2-s1-q16",
        "topicId": "mg-populate",
        "set": 1,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst mongoose = require('mongoose');\n(async () => {\n  const server = await MongoMemoryServer.create();\n  await mongoose.connect(server.getUri());\n  const writerSchema = new mongoose.Schema({ _id: String, name: String, bio: String });\n  const essaySchema = new mongoose.Schema({\n    _id: String, title: String, author: { type: String, ref: 'Writer' }\n  });\n  const Writer = mongoose.model('Writer', writerSchema);\n  const Essay = mongoose.model('Essay', essaySchema);\n  await Writer.create({ _id: 'w1', name: 'Editor', bio: 'Field notes' });\n  await Essay.create({ _id: 'e1', title: 'Tides', author: 'w1' });\n  const essay = await Essay.findById('e1').populate('author');\n  console.log(essay.author.name);\n  const brief = await Essay.findById('e1').populate({ path: 'author', select: 'name' }).lean();\n  console.log(Object.keys(brief.author).sort().join(','));\n  await mongoose.disconnect();\n  await server.stop();\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "Editor\n_id,name"
          ]
        },
        "partB": {
          "ask": "What does the `ref` setting describe on a Mongoose relationship path?",
          "options": [
            "It describes a database constraint that rejects writes referencing a missing document.",
            "It describes the target model used to resolve stored reference values during population.",
            "It describes an index definition that sorts referenced records before a query executes.",
            "It describes a schema copy that embeds target fields when the source document is saved."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step in your own words how the reference is saved and how the two population queries read it.",
          "keyPoints": [
            "`author` stores the string reference w1 in the essay document.",
            "`ref` directs `populate` to the `Writer` model.",
            "The first `populate` makes the writer name available as `essay.author.name`.",
            "`select` includes `name` and retains `_id`; `lean` yields plain objects."
          ],
          "modelAnswer": "The essay stores w1 in `author`, which refers to the writer document. The first `populate` uses the `Writer` model named in `ref` to read the writer and expose its `name`. The second population selects `name` while retaining `_id` by default. With `lean`, the result contains plain objects, and the sorted keys of `brief.author` are printed."
        }
      },
      {
        "id": "mg-middleware-virtuals-l2-s1-q17",
        "topicId": "mg-middleware-virtuals",
        "set": 1,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst mongoose = require('mongoose');\n(async () => {\n  const server = await MongoMemoryServer.create();\n  await mongoose.connect(server.getUri());\n  const memberSchema = new mongoose.Schema({\n    _id: String, first: String, last: String, slug: String\n  });\n  memberSchema.virtual('fullName').get(function () {\n    return this.first + ' ' + this.last;\n  });\n  memberSchema.pre('save', function () {\n    this.slug = (this.first + '-' + this.last).toLowerCase();\n  });\n  const Member = mongoose.model('Member', memberSchema);\n  const member = await Member.create({ _id: 'm1', first: 'Team', last: 'Lead' });\n  console.log(member.fullName);\n  const stored = await Member.collection.findOne({ _id: 'm1' });\n  console.log(Object.hasOwn(stored, 'fullName'), stored.slug);\n  await mongoose.disconnect();\n  await server.stop();\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "Team Lead\nfalse team-lead"
          ]
        },
        "partB": {
          "ask": "How do instance methods and statics differ on a Mongoose schema?",
          "options": [
            "Instance methods are called on documents; statics are called on the compiled model.",
            "Instance methods run as query middleware; statics run as collection validation rules.",
            "Instance methods define stored field defaults; statics define virtual field getters.",
            "Instance methods open database connections; statics manage the client connection pool."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-in-express-api-l2-s1-q18",
        "topicId": "mg-in-express-api",
        "set": 1,
        "environment": "node",
        "code": "const { MongoMemoryServer } = require('mongodb-memory-server');\nconst mongoose = require('mongoose');\nconst express = require('express');\n(async () => {\n  const mongo = await MongoMemoryServer.create();\n  await mongoose.connect(mongo.getUri());\n  const passSchema = new mongoose.Schema({\n    _id: String, label: String, secret: { type: String, select: false }\n  }, { versionKey: false });\n  const Pass = mongoose.model('Pass', passSchema);\n  await Pass.create({ _id: 'a1', label: 'Balcony', secret: 'vault' });\n  const app = express();\n  app.use(express.json());\n  app.get('/passes/:id', async (req, res) => {\n    const pass = await Pass.findById(req.params.id).lean();\n    if (!pass) return res.status(404).json({ error: 'missing' });\n    res.json(pass);\n  });\n  app.post('/passes', async (req, res) => {\n    const pass = await Pass.create(req.body);\n    res.status(201).json({ _id: pass._id, label: pass.label });\n  });\n  const server = app.listen(0), base = 'http://127.0.0.1:' + server.address().port;\n  for (const id of ['a1', 'absent']) {\n    const response = await fetch(base + '/passes/' + id);\n    console.log(response.status, JSON.stringify(await response.json()));\n  }\n  const response = await fetch(base + '/passes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ _id: 'a2', label: 'Gallery', secret: 'sealed' }) });\n  console.log(response.status, Object.keys(await response.json()).sort().join(','));\n  await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));\n  await mongoose.disconnect(); await mongo.stop();\n})();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "200 {\"_id\":\"a1\",\"label\":\"Balcony\"}\n404 {\"error\":\"missing\"}\n201 _id,label"
          ]
        },
        "partB": {
          "ask": "Why should an API validate the request body before passing it to a model write?",
          "options": [
            "It can reduce database index storage by removing fields used in request routing and parsing.",
            "It can replace schema validation by moving document defaults into the HTTP parser.",
            "It can restrict writable fields and reject input outside the declared API contract.",
            "It can provide query isolation by grouping body fields into a database transaction."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-documents-l2-s2-q01",
        "topicId": "mg-documents",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst contacts = db.collection('clinicContacts');\nawait contacts.insertMany([\n  { _id: 1, name: 'Reception', phone: '100' },\n  { _id: 2, name: 'Ward', phone: null },\n  { _id: 3, name: 'Lab', extension: '200' }\n]);\nconst first = new ObjectId();\nconst second = new ObjectId();\nconsole.log(first.toHexString().length, first.equals(second));\nconsole.log(await contacts.countDocuments({ phone: { $exists: true } }),\n  await contacts.countDocuments({ phone: { $exists: false } }));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "24 false\n2 1"
          ]
        },
        "partB": {
          "ask": "How does BSON differ from JSON text when storing a clinic document?",
          "options": [
            "BSON stores document values as XML elements with numeric type annotations.",
            "BSON stores document values as SQL rows with separate schema declarations.",
            "BSON stores documents in binary form with types such as dates and integers.",
            "BSON stores document values as CSV cells with nested objects in text columns."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-query-operators-l2-s2-q02",
        "topicId": "mg-query-operators",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst trails = db.collection('trailGuides');\nawait trails.insertMany([\n  { _id: 1, title: 'Ridge', name: 'North', grade: 'easy', address: { city: 'Hill' } },\n  { _id: 2, title: 'Brook', name: 'East', grade: 'hard', address: { city: 'Hill' } },\n  { _id: 3, title: 'Cove', name: 'West', grade: 'medium', address: { city: 'Bay' } },\n  { _id: 4, title: 'Dune', name: 'South', grade: 'easy', address: { city: 'Bay' } }\n]);\nconst picks = await trails.find({ grade: { $in: ['easy', 'medium'] } }).sort({ title: 1 }).toArray();\nconst local = await trails.find({ 'address.city': 'Hill' }).sort({ name: 1 }).toArray();\nconsole.log(picks.map(t => t.title).join(','));\nconsole.log(local.map(t => t.name).join(','));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "Cove,Dune,Ridge\nEast,North"
          ]
        },
        "partB": {
          "ask": "What does `$elemMatch` express when querying an array of embedded trail reviews?",
          "options": [
            "Several conditions must hold on the same embedded element within a given array.",
            "Several matching array elements are combined into a single result document.",
            "Several array fields are compared by matching their elements at equal positions.",
            "Several conditions describe how matching array elements are sorted for output."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-update-operators-l2-s2-q03",
        "topicId": "mg-update-operators",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst batches = db.collection('bakeryBatches');\nawait batches.insertOne({ _id: 1, baked: 12, pushed: ['rye'], unique: ['rye'] });\nawait batches.updateOne({ _id: 1 }, { $inc: { baked: 5 } });\nawait batches.updateOne({ _id: 1 }, { $inc: { baked: 5 } });\nawait batches.updateOne({ _id: 1 }, { $push: { pushed: 'rye' } });\nawait batches.updateOne({ _id: 1 }, { $addToSet: { unique: 'rye' } });\nconst batch = await batches.findOne({ _id: 1 });\nconsole.log(batch.baked);\nconsole.log(JSON.stringify(batch.pushed));\nconsole.log(JSON.stringify(batch.unique));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "22\n[\"rye\",\"rye\"]\n[\"rye\"]"
          ]
        },
        "partB": {
          "ask": "What does the `upsert` option mean for a bakery update with no matching document?",
          "options": [
            "It reports the missing match as a validation failure in the update result.",
            "It searches a second collection for a matching saved document before updating.",
            "It saves the update instructions in a queue until a matching document exists.",
            "It inserts a new document using the filter and update when no document matches."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the bakery updates produce the three output lines.",
          "keyPoints": [
            "`baked` starts at 12 and two `$inc` updates add 10.",
            "`$push` appends another rye entry to `pushed`.",
            "`$addToSet` leaves `unique` unchanged because rye is present."
          ],
          "modelAnswer": "The document starts with `baked` equal to 12 and one rye entry in each array. The two `$inc` updates add 5 twice, so `baked` becomes 22. The `$push` update appends rye even though it is already in `pushed`. The `$addToSet` update finds rye in `unique` and adds nothing."
        }
      },
      {
        "id": "mg-projection-sort-l2-s2-q04",
        "topicId": "mg-projection-sort",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst finalists = db.collection('chessFinalists');\nawait finalists.insertMany([\n  { _id: 1, name: 'Bishop', score: 70 },\n  { _id: 2, name: 'Rook', score: 90 },\n  { _id: 3, name: 'Pawn', score: 60 },\n  { _id: 4, name: 'Knight', score: 80 },\n  { _id: 5, name: 'Castle', score: 50 }\n]);\nconst leaders = await finalists.find().sort({ score: -1 }).limit(2).toArray();\nconst next = await finalists.find().sort({ score: -1 }).skip(2).limit(2).toArray();\nconsole.log(leaders.map(f => f.name).join(','));\nconsole.log(next.map(f => f.name).join(','));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "Rook,Knight\nBishop,Pawn"
          ]
        },
        "partB": {
          "ask": "What is a projection in a MongoDB read of finalist documents?",
          "options": [
            "A condition that selects which stored documents qualify for the result set.",
            "A specification of document fields to include in or exclude from query results.",
            "An ordering that arranges the matching documents before the results return.",
            "A transformation that changes the stored field types before the query begins."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-embed-vs-reference-l2-s2-q05",
        "topicId": "mg-embed-vs-reference",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst clients = db.collection('tailorClients');\nconst fabrics = db.collection('fabricCatalog');\nconst commissions = db.collection('tailorCommissions');\nawait clients.insertOne({ _id: 'c1', name: 'Garden Club' });\nawait fabrics.insertOne({ _id: 'f1', price: 30 });\nconst fabric = await fabrics.findOne({ _id: 'f1' });\nawait commissions.insertOne({ _id: 1, customerId: 'c1', cloth: { productId: 'f1', price: fabric.price } });\nawait fabrics.updateOne({ _id: 'f1' }, { $set: { price: 45 } });\nconst commission = await commissions.findOne({ _id: 1 });\nconst customer = await clients.findOne({ _id: commission.customerId });\nconst current = await fabrics.findOne({ _id: commission.cloth.productId });\nconsole.log(customer.name);\nconsole.log(commission.cloth.price, current.price);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "Garden Club\n30 45"
          ]
        },
        "partB": {
          "ask": "How is a plain MongoDB reference different from a SQL foreign key constraint?",
          "options": [
            "A reference stores an identifier; a foreign key can enforce referential integrity.",
            "A reference embeds a nested copy; a foreign key stores a separate row identifier.",
            "A reference validates its target; a foreign key delegates validation to the client.",
            "A reference contains join results; a foreign key contains a stored query expression."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-mongo-vs-sql-l2-s2-q06",
        "topicId": "mg-mongo-vs-sql",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst parcels = db.collection('parcelShipments');\nconst headers = db.collection('shipmentHeaders');\nconst lines = db.collection('shipmentLines');\nawait parcels.insertMany([\n  { _id: 1, route: 'West', pieces: [{ qty: 2, cost: 4 }, { qty: 1, cost: 7 }] },\n  { _id: 2, route: 'East', fragile: true }\n]);\nawait headers.insertOne({ _id: 1, route: 'West' });\nawait lines.insertMany([{ _id: 10, shipmentId: 1, qty: 2, cost: 4 },\n  { _id: 11, shipmentId: 1, qty: 1, cost: 7 }]);\nconst nested = await parcels.findOne({ _id: 1 });\nconst flatHeaders = await headers.find().sort({ _id: 1 }).toArray();\nconst flatLines = await lines.find().sort({ _id: 1 }).toArray();\nconst flat = flatHeaders.map(h => flatLines.filter(p => p.shipmentId === h._id)\n  .reduce((sum, p) => sum + p.qty * p.cost, 0));\nconsole.log(nested.pieces.reduce((sum, p) => sum + p.qty * p.cost, 0), flat[0]);\nconsole.log(await parcels.countDocuments({ pieces: { $exists: true } }),\n  await parcels.countDocuments({ fragile: { $exists: true } }));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "15 15\n1 1"
          ]
        },
        "partB": {
          "ask": "Which workload most directly benefits from SQL foreign keys and relational constraints?",
          "options": [
            "A draft editor that saves changing nested sections as independent document snapshots.",
            "A sensor archive that receives varied event shapes with optional diagnostic payloads.",
            "A ledger that requires database-enforced links among related accounting records.",
            "A catalog that reads product descriptions and embedded specifications as one record."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-indexes-l2-s2-q07",
        "topicId": "mg-indexes",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst permits = db.collection('harborPermits');\nawait permits.createIndex({ badge: 1 }, { unique: true });\nawait permits.insertOne({ _id: 1, badge: 'H7', berth: 'North' });\ntry {\n  await permits.insertOne({ _id: 2, badge: 'H7', berth: 'South' });\n} catch (error) {\n  console.log(error.code);\n}\nconst plan = await permits.find({ badge: 'H7' })\n  .hint({ badge: 1 }).explain('queryPlanner');\nconst winning = plan.queryPlanner.winningPlan;\nconsole.log((winning.queryPlan ?? winning).stage);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "11000\nFETCH"
          ]
        },
        "partB": {
          "ask": "What does the ESR guideline suggest when arranging fields in a compound index?",
          "options": [
            "Place sort fields first, followed by equality fields, and then range fields.",
            "Place equality fields first, then sort fields, and then range fields.",
            "Place range fields first, followed by equality fields, and then sort fields.",
            "Place equality fields first, followed by range fields, and then sort fields."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the permit insert and query produce the two output lines.",
          "keyPoints": [
            "The unique index prevents a second H7 value in `badge`.",
            "The rejected insert reports duplicate key code 11000.",
            "`hint` chooses the `badge` index for the filter.",
            "The winning plan has a `FETCH` stage to retrieve the full document."
          ],
          "modelAnswer": "The index makes `badge` unique before the first permit is inserted. The second insert repeats H7, so it fails and the catch block prints 11000. The query filters on `badge`, and `hint` selects that index. Because the query returns a full document, the index scan feeds a `FETCH` stage, whose name is printed."
        }
      },
      {
        "id": "mg-pagination-l2-s2-q08",
        "topicId": "mg-pagination",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst tickets = db.collection('planetariumTickets');\nawait tickets.insertMany([\n  { _id: 2, seat: 'A' }, { _id: 4, seat: 'B' }, { _id: 7, seat: 'C' },\n  { _id: 9, seat: 'D' }, { _id: 12, seat: 'E' }\n]);\nconst pageSize = 2;\nconst total = await tickets.countDocuments({});\nconst firstPage = await tickets.find().sort({ _id: 1 }).limit(pageSize).toArray();\nconst lastSeen = firstPage.at(-1)._id;\nconst nextPage = await tickets.find({ _id: { $gt: lastSeen } })\n  .sort({ _id: 1 }).limit(pageSize).toArray();\nconsole.log(Math.ceil(total / pageSize));\nconsole.log(nextPage.map(t => t._id).join(','));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "3\n7,9"
          ]
        },
        "partB": {
          "ask": "Why can a large `skip` become expensive even when a query uses an index?",
          "options": [
            "The server rewrites the skipped documents into a temporary collection for paging.",
            "The client receives the skipped documents and then removes them before rendering.",
            "The index expands skipped entries into complete documents before filtering starts.",
            "The server traverses skipped entries before returning the requested page of results."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-aggregation-basics-l2-s2-q09",
        "topicId": "mg-aggregation-basics",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst readings = db.collection('greenhouseReadings');\nawait readings.insertMany([\n  { _id: 1, zone: 'Fern', heat: 20, trays: 2, rate: 3 },\n  { _id: 2, zone: 'Fern', heat: 25, trays: 4, rate: 2 },\n  { _id: 3, zone: 'Moss', heat: 18, trays: 3, rate: 5 }\n]);\nconst averages = await readings.aggregate([\n  { $group: { _id: '$zone', mean: { $avg: '$heat' } } }, { $sort: { _id: 1 } }\n]).toArray();\nconst costs = await readings.aggregate([\n  { $project: { charge: { $multiply: ['$trays', '$rate'] } } }, { $sort: { _id: 1 } }\n]).toArray();\nconsole.log(averages.map(r => r._id + ':' + r.mean.toFixed(1)).join(','));\nconsole.log(costs.map(r => r.charge).join(','));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "Fern:22.5,Moss:18.0\n6,8,15"
          ]
        },
        "partB": {
          "ask": "Why is an initial `$match` often useful before an aggregation groups greenhouse readings?",
          "options": [
            "It defines validation rules that reject malformed readings during later inserts.",
            "It changes group output names before the accumulator expressions are evaluated.",
            "It reduces incoming readings and may let the pipeline use a suitable index.",
            "It stores intermediate readings so a later pipeline can reuse the same groups."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-lookup-facet-l2-s2-q10",
        "topicId": "mg-lookup-facet",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst exhibits = db.collection('museumExhibits');\nconst labels = db.collection('exhibitLabels');\nawait exhibits.insertMany([{ _id: 1, wing: 'East' }, { _id: 2, wing: 'West' },\n  { _id: 3, wing: 'West' }]);\nawait labels.insertMany([{ _id: 10, exhibitId: 1, lang: 'en' },\n  { _id: 11, exhibitId: 1, lang: 'fr' }, { _id: 12, exhibitId: 2, lang: 'en' }]);\nconst joined = await exhibits.aggregate([\n  { $lookup: { from: 'exhibitLabels', localField: '_id', foreignField: 'exhibitId', as: 'labels' } },\n  { $unwind: '$labels' }\n]).toArray();\nconst [counts] = await exhibits.aggregate([\n  { $facet: { total: [{ $count: 'n' }], west: [{ $match: { wing: 'West' } }, { $count: 'n' }] } }\n]).toArray();\nconsole.log(joined.length);\nconsole.log(counts.total[0].n, counts.west[0].n);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "3\n3 2"
          ]
        },
        "partB": {
          "ask": "What does `preserveNullAndEmptyArrays: true` change in an `$unwind` stage?",
          "options": [
            "It retains the source documents whose target array is empty, missing, or null.",
            "It combines repeated array values into a single value before expanding them.",
            "It adds null entries to short arrays until they match the longest array length.",
            "It returns expanded array values as one nested array inside a source document."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-transactions-l2-s2-q11",
        "topicId": "mg-transactions",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nimport { setTimeout } from 'node:timers/promises';\nconst server = await MongoMemoryServer.create();\nawait server.stop();\nserver.opts.instance = { replSet: 'studio' };\nawait server.start();\nconst client = await MongoClient.connect(server.getUri(), { directConnection: true });\nconst admin = client.db('admin');\nawait admin.command({ replSetInitiate: { _id: 'studio', members: [{ _id: 0, host: new URL(server.getUri()).host }] } });\nwhile (!(await admin.command({ hello: 1 })).isWritablePrimary) await setTimeout(10);\nconst wallets = client.db('practice').collection('studioWallets');\nawait wallets.insertMany([{ _id: 'art', balance: 100 }, { _id: 'clay', balance: 40 }]);\nconst session = client.startSession();\nconst transfer = async amount => {\n  await wallets.updateOne({ _id: 'art' }, { $inc: { balance: -amount } }, { session });\n  await wallets.updateOne({ _id: 'clay' }, { $inc: { balance: amount } }, { session });\n};\nconst balances = async () => (await wallets.find().sort({ _id: 1 }).toArray()).map(w => w.balance).join(',');\nawait session.withTransaction(async () => { await transfer(25); });\nconsole.log(await balances());\ntry {\n  await session.withTransaction(async () => {\n    await transfer(10);\n    throw new Error('cancelled');\n  });\n} catch (error) { if (error.message !== 'cancelled') throw error; }\nconsole.log(await balances());\nawait session.endSession();\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "75,65\n75,65"
          ]
        },
        "partB": {
          "ask": "What does a MongoDB write concern describe for a studio balance write?",
          "options": [
            "The ordering of returned documents after the server completes a balance read.",
            "The validation requirements applied to fields before the server accepts balance writes.",
            "The permissions a database account needs before it submits a balance update.",
            "The required acknowledgments before the server reports a balance write as successful."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-schemas-models-l2-s2-q12",
        "topicId": "mg-schemas-models",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nmongoose.now = () => new Date('2024-01-01T00:00:00Z');\nconst personSchema = new mongoose.Schema({\n  _id: Number, role: { type: String, default: 'coach' }\n}, { timestamps: true });\nconst Person = mongoose.model('Person', personSchema);\nconst coach = await Person.create({ _id: 1 });\nconsole.log(Person.collection.name);\nconsole.log(coach.createdAt instanceof Date, coach.createdAt.getTime() === coach.updatedAt.getTime());\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "people\ntrue true"
          ]
        },
        "partB": {
          "ask": "When does a Mongoose schema default apply to a field such as `role`?",
          "options": [
            "It applies to a null path, replacing null with the declared default.",
            "It applies when the path value is strictly undefined in the document.",
            "It applies when the supplied value differs from the declared default value.",
            "It applies when an empty string reaches the path during document validation."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the model name and timestamp setup produce the output.",
          "keyPoints": [
            "Mongoose pluralizes `Person` to the collection name people.",
            "`timestamps` adds `createdAt` and `updatedAt`.",
            "The overridden `mongoose.now` supplies a date without reading the clock.",
            "On creation, `createdAt` and `updatedAt` have equal millisecond values."
          ],
          "modelAnswer": "Mongoose derives the collection name people from `Person` using its default pluralization. The `timestamps` option adds `createdAt` and `updatedAt` to the saved document. The overridden `mongoose.now` supplies a fixed date, and `createdAt` is a JavaScript `Date`. Because this is the initial save, the two timestamp values are equal."
        }
      },
      {
        "id": "mg-validation-l2-s2-q13",
        "topicId": "mg-validation",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst membershipSchema = new mongoose.Schema({\n  _id: Number, visits: { type: Number, min: 1 },\n  tier: { type: String, enum: ['basic', 'plus'] }\n});\nconst Membership = mongoose.model('Membership', membershipSchema);\ntry {\n  await Membership.create({ _id: 1, visits: 0, tier: 'basic' });\n} catch (error) { console.log(error.errors.visits.kind); }\ntry {\n  await Membership.create({ _id: 2, visits: 3, tier: 'guest' });\n} catch (error) { console.log(error.errors.tier.kind); }\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "min\nenum"
          ]
        },
        "partB": {
          "ask": "What does `runValidators: true` enable on a Mongoose `updateOne` call?",
          "options": [
            "It executes document save middleware before sending the update to the database.",
            "It verifies referenced documents exist before sending the update to the database.",
            "It validates the complete stored document as if it were newly passed to save.",
            "It enables update validators for supported update operations on the paths being updated."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-queries-l2-s2-q14",
        "topicId": "mg-queries",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst hostelSchema = new mongoose.Schema({ _id: Number, name: String, beds: Number });\nconst Hostel = mongoose.model('Hostel', hostelSchema);\nawait Hostel.create({ _id: 1, name: 'Pine Lodge', beds: 12 });\nconst hostel = await Hostel.findById(1).select('name').lean();\nconsole.log(Object.keys(hostel).sort().join(','));\nconsole.log(typeof hostel.save);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "_id,name\nundefined"
          ]
        },
        "partB": {
          "ask": "What is a Mongoose query before it is executed?",
          "options": [
            "A thenable builder that can be executed with `await` or with `exec`.",
            "A hydrated document containing field values and instance methods from the model.",
            "A database cursor that emits stored documents as soon as a filter is assigned.",
            "A schema definition that compiles requested field names into a collection model."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-write-methods-l2-s2-q15",
        "topicId": "mg-write-methods",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst seedSchema = new mongoose.Schema({ _id: Number, name: String, stock: Number });\nconst SeedPacket = mongoose.model('SeedPacket', seedSchema);\nawait SeedPacket.create({ _id: 1, name: 'Mint', stock: 8 });\nconst result = await SeedPacket.updateOne({ _id: 1 }, { $inc: { stock: 3 } });\nconst stored = await SeedPacket.findById(1);\nconsole.log(result.modifiedCount, stored.stock);\nconst before = await SeedPacket.findByIdAndUpdate(1, { $set: { name: 'Spearmint' } });\nconsole.log(before.name);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "1 11\nMint"
          ]
        },
        "partB": {
          "ask": "Which middleware runs when a Mongoose document is persisted through its `save` method?",
          "options": [
            "Aggregation middleware registered for the model runs before the document write.",
            "Query middleware registered for `updateOne` runs around the document write.",
            "Document middleware registered for `save` runs around that document operation.",
            "Population middleware registered for linked paths runs before the document write."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-populate-l2-s2-q16",
        "topicId": "mg-populate",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst keeperSchema = new mongoose.Schema({ _id: String, name: String, shift: String });\nconst habitatSchema = new mongoose.Schema({\n  _id: Number, keeper: { type: String, ref: 'Keeper' }\n});\nconst Keeper = mongoose.model('Keeper', keeperSchema);\nconst Habitat = mongoose.model('Habitat', habitatSchema);\nawait Keeper.create({ _id: 'k1', name: 'Night Team', shift: 'late' });\nawait Habitat.create({ _id: 1, keeper: 'k1' });\nconst first = await Habitat.findById(1).populate({ path: 'keeper', select: 'name' }).lean();\nconsole.log(Object.keys(first.keeper).sort().join(','));\nawait Keeper.deleteOne({ _id: 'k1' });\nconst second = await Habitat.findById(1).populate('keeper');\nconsole.log(second.keeper);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "_id,name\nnull"
          ]
        },
        "partB": {
          "ask": "How does Mongoose `populate` differ from the MongoDB aggregation stage `$lookup`?",
          "options": [
            "`populate` declares constraints, while `$lookup` validates references in the client.",
            "`populate` resolves model references in Mongoose, while `$lookup` joins inside MongoDB.",
            "`populate` embeds copies during writes, while `$lookup` refreshes stored copies during reads.",
            "`populate` builds compound indexes, while `$lookup` chooses indexes for relationship fields."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the two habitat reads produce different populated values.",
          "keyPoints": [
            "`keeper` stores the referenced string identifier k1.",
            "`populate` selects `name` and retains `_id` by default.",
            "Deleting the `Keeper` document leaves the habitat reference stored.",
            "Populating a missing singular reference yields null."
          ],
          "modelAnswer": "The habitat stores k1 in `keeper`, which refers to the saved `Keeper` document. The first `populate` selects `name` and also returns `_id` by default, so sorting the keys produces the first line. Deleting the keeper does not remove the stored reference from the habitat. The second `populate` cannot find that singular target and sets the populated value to null."
        }
      },
      {
        "id": "mg-errors-l2-s2-q17",
        "topicId": "mg-errors",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst repairSchema = new mongoose.Schema({\n  label: { type: String, required: true },\n  hours: { type: Number, min: 1 }\n});\nconst Repair = mongoose.model('Repair', repairSchema);\ntry {\n  await Repair.find({ _id: 'broken' }).exec();\n} catch (error) { console.log(error.name); }\ntry {\n  await Repair.create({ _id: '000000000000000000000001', hours: 0 });\n} catch (error) { console.log(Object.keys(error.errors).sort().join(',')); }\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "CastError\nhours,label"
          ]
        },
        "partB": {
          "ask": "How should duplicate key code 11000 be understood in a Mongoose application?",
          "options": [
            "It is a MongoDB unique index violation surfaced through a failed write.",
            "It is a Mongoose type mismatch raised while casting a query filter.",
            "It is a MongoDB network authentication failure reported during a connection.",
            "It is a Mongoose required path failure collected during document validation."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-atlas-security-l2-s2-q18",
        "topicId": "mg-atlas-security",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst badges = db.collection('archiveBadges');\nawait badges.insertMany([{ _id: 1, badge: 'reading' },\n  { _id: 2, badge: 'storage' }, { _id: 3, badge: null }]);\nconst uri = new URL('mongodb://127.0.0.1/archive');\nuri.username = 'archivist';\nuri.password = 'shelf@key';\nconst hidden = new URL(uri);\nhidden.password = 'HIDDEN';\nconsole.log(hidden.href);\nconst queryValue = { $ne: null };\nconsole.log(await badges.countDocuments({ badge: queryValue }));\nconsole.log(await badges.countDocuments({ badge: String(queryValue) }));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give every output line in order, separated by line breaks.",
          "accepted": [
            "mongodb://archivist:HIDDEN@127.0.0.1/archive\n2\n0"
          ]
        },
        "partB": {
          "ask": "Which control determines which source addresses may reach an Atlas cluster?",
          "options": [
            "Database roles determine which incoming source addresses can establish cluster connections.",
            "Connection database names choose the source addresses admitted by the cluster.",
            "The project IP access list specifies source addresses allowed to reach the cluster.",
            "Collection validation rules check the source address before accepting cluster traffic."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-crud-l2-s3-q01",
        "topicId": "mg-crud",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst seedlings = db.collection('seedlings');\nconst receipt = await seedlings.insertMany([\n  { _id: 1, bed: 'east', height: 8 },\n  { _id: 2, bed: 'east', height: 14 },\n  { _id: 3, bed: 'west', height: 6 }\n]);\nconst removed = await seedlings.deleteMany({ bed: 'east', height: { $lt: 10 } });\nconsole.log(receipt.insertedCount, Object.keys(receipt.insertedIds).length);\nconsole.log(removed.deletedCount, await seedlings.countDocuments({ bed: 'east' }));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by line breaks.",
          "accepted": [
            "3 3\n1 1"
          ]
        },
        "partB": {
          "ask": "What does the driver’s `updateMany` method target?",
          "options": [
            "It returns matching documents using the supplied projection settings.",
            "It replaces a matching collection using the supplied document list.",
            "It changes matching documents using the supplied update specification.",
            "It combines matching collections using the supplied join expression."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-query-operators-l2-s3-q02",
        "topicId": "mg-query-operators",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst couriers = db.collection('couriers');\nawait couriers.insertMany([\n  { _id: 1, name: 'Ash', address: { city: 'Harbor' }, trips: 10 },\n  { _id: 2, name: 'Birch', address: { city: 'Harbor' }, trips: 20 },\n  { _id: 3, name: 'Cedar', address: { city: 'Harbor' }, trips: 30 },\n  { _id: 4, name: 'Elm', address: { city: 'Hill' }, trips: 25 }\n]);\nconst found = await couriers.find({\n  'address.city': 'Harbor', trips: { $gt: 10, $lte: 30 }\n}).sort({ name: 1 }).toArray();\nconsole.log(found.map(c => c.name).join(','));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by line breaks.",
          "accepted": [
            "Birch,Cedar"
          ]
        },
        "partB": {
          "ask": "What does `$exists: true` mean in a MongoDB filter?",
          "options": [
            "The field is present in the document, including a null value.",
            "The field contains a truthy value after JavaScript boolean conversion.",
            "The field contains a non-null value with a supported BSON type.",
            "The field is declared by a schema with a required validation rule."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-update-operators-l2-s3-q03",
        "topicId": "mg-update-operators",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst kites = db.collection('kites');\nawait kites.insertMany([\n  { _id: 1, name: 'Dawn', tags: ['light'], color: 'blue', stock: 4 },\n  { _id: 2, name: 'Dusk', tags: ['light'], color: 'blue', stock: 4 }\n]);\nawait kites.updateOne({ _id: 1 }, { $push: { tags: 'light' }, $set: { color: 'red' } });\nawait kites.updateOne({ _id: 2 }, { $addToSet: { tags: 'light' }, $set: { color: 'red' } });\nconst rows = await kites.find({}, { projection: { _id: 0 } }).sort({ name: 1 }).toArray();\nfor (const row of rows) console.log(JSON.stringify(row));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the two JSON documents on separate lines.",
          "accepted": [
            "{\"name\":\"Dawn\",\"tags\":[\"light\",\"light\"],\"color\":\"red\",\"stock\":4}\n{\"name\":\"Dusk\",\"tags\":[\"light\"],\"color\":\"red\",\"stock\":4}"
          ]
        },
        "partB": {
          "ask": "What does `$inc` do when its target field is missing?",
          "options": [
            "It reports a validation failure for the missing numeric target field.",
            "It records the increment as metadata beside the missing target field.",
            "It searches another document for a numeric value with that name.",
            "It creates the field using the specified numeric increment value."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the updates change the two kites and produce the printed documents.",
          "keyPoints": [
            "`$push` appends another copy of the existing tag.",
            "`$addToSet` leaves the existing tag array unchanged.",
            "`$set` changes `color` while preserving `name` and `stock`.",
            "`sort` orders the projected documents by `name`."
          ],
          "modelAnswer": "The first update uses `$push`, so the first kite gets a second copy of the tag. The second update uses `$addToSet`, so its tag array stays the same. Each `$set` changes `color` and preserves the other fields. The query removes `_id`, sorts by `name`, and prints the two documents."
        }
      },
      {
        "id": "mg-projection-sort-l2-s3-q04",
        "topicId": "mg-projection-sort",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst cabins = db.collection('cabins');\nawait cabins.insertMany([\n  { _id: 1, name: 'Pine', beds: 2 },\n  { _id: 2, name: 'Alder', beds: 4 },\n  { _id: 3, name: 'Willow', beds: 1 },\n  { _id: 4, name: 'Maple', beds: 3 },\n  { _id: 5, name: 'Spruce', beds: 5 }\n]);\nconst page = await cabins.find({}, { projection: { name: 1, _id: 0 } })\n  .sort({ beds: 1, _id: 1 }).skip(2).limit(2).toArray();\nconsole.log(JSON.stringify(page));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one JSON array.",
          "accepted": [
            "[{\"name\":\"Maple\"},{\"name\":\"Alder\"}]"
          ]
        },
        "partB": {
          "ask": "Why include a unique field as a secondary sort key for pagination?",
          "options": [
            "It converts the pagination request into a single-document lookup operation.",
            "It gives tied primary sort values a consistent order between requests.",
            "It removes the need to read documents for later pagination requests.",
            "It makes the database retain earlier pages inside the cursor metadata."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-embed-vs-reference-l2-s3-q05",
        "topicId": "mg-embed-vs-reference",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst ceramics = db.collection('ceramics');\nconst invoices = db.collection('invoices');\nawait ceramics.insertOne({ _id: 'cup', price: 12 });\nconst cup = await ceramics.findOne({ _id: 'cup' });\nawait invoices.insertOne({ _id: 1, lines: [\n  { ceramicId: cup._id, price: cup.price, quantity: 2 },\n  { ceramicId: 'plate', price: 8, quantity: 3 }\n] });\nawait ceramics.updateOne({ _id: 'cup' }, { $set: { price: 15 } });\nconst invoice = await invoices.findOne({ _id: 1 });\nconst current = await ceramics.findOne({ _id: 'cup' });\nconsole.log(invoice.lines[0].price, current.price);\nconsole.log(invoice.lines.reduce((sum, line) => sum + line.price * line.quantity, 0));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by line breaks.",
          "accepted": [
            "12 15\n48"
          ]
        },
        "partB": {
          "ask": "Which factor commonly favors storing a separate referenced document?",
          "options": [
            "Related values are small and often read with one parent record.",
            "A value represents a historical snapshot belonging to one parent.",
            "Related entries fit a bounded array maintained inside one record.",
            "A shared entity has an independent lifecycle and frequent updates."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-indexes-l2-s3-q06",
        "topicId": "mg-indexes",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst lockers = db.collection('lockers');\nawait lockers.insertMany([\n  { _id: 1, zone: 'north' }, { _id: 2, zone: 'south' }\n]);\nawait lockers.createIndex({ zone: 1 });\nconst plan = await lockers.find({ zone: 'north' }).hint('zone_1')\n  .explain('queryPlanner');\nconst winning = plan.queryPlanner.winningPlan;\nconsole.log((winning.queryPlan ?? winning).stage);\nconst names = (await lockers.listIndexes().toArray()).map(index => index.name).sort();\nconsole.log(names.join(','));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by line breaks.",
          "accepted": [
            "FETCH\n_id_,zone_1"
          ]
        },
        "partB": {
          "ask": "What does the ESR guideline suggest for arranging a compound index?",
          "options": [
            "Place sort keys before range keys, followed by equality keys.",
            "Place range keys before equality keys, followed by sort keys.",
            "Place equality keys before sort keys, then the range keys.",
            "Place projected keys before filter keys, followed by document keys."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-aggregation-basics-l2-s3-q07",
        "topicId": "mg-aggregation-basics",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst harvests = db.collection('harvests');\nawait harvests.insertMany([\n  { _id: 1, crop: 'bean', crates: 2, weight: 5 },\n  { _id: 2, crop: 'bean', crates: 3, weight: 4 },\n  { _id: 3, crop: 'pea', crates: 4, weight: 3 }\n]);\nconst totals = await harvests.aggregate([\n  { $project: { crop: 1, kilograms: { $multiply: ['$crates', '$weight'] } } },\n  { $group: { _id: '$crop', total: { $sum: '$kilograms' } } },\n  { $sort: { _id: 1 } }\n]).toArray();\nfor (const total of totals) console.log(total._id, total.total);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by line breaks.",
          "accepted": [
            "bean 22\npea 12"
          ]
        },
        "partB": {
          "ask": "What is a common benefit of placing a selective `$match` early in a pipeline?",
          "options": [
            "It lets later stages receive fewer documents and can use a source index.",
            "It stores computed fields on the source documents before later stages.",
            "It changes later grouping keys into distinct values from the source index.",
            "It makes later sorting follow the insertion sequence of source documents."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the pipeline calculates and orders the crop totals.",
          "keyPoints": [
            "`$project` computes `kilograms` using `$multiply`.",
            "`$group` collects documents by `crop`.",
            "`$sum` adds the computed weights within a group.",
            "`$sort` orders groups by `_id`."
          ],
          "modelAnswer": "The `$project` stage multiplies `crates` by `weight`, producing weights of 10, 12, and 12. It retains `crop` so the next stage can group the documents. The `$group` stage sums `kilograms` for each crop, giving bean 22 and pea 12. Finally, `$sort` orders the group keys before the loop prints them."
        }
      },
      {
        "id": "mg-lookup-facet-l2-s3-q08",
        "topicId": "mg-lookup-facet",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst screenings = db.collection('screenings');\nawait screenings.insertMany([\n  { _id: 1, film: 'River', open: true },\n  { _id: 2, film: 'Cloud', open: false }\n]);\nawait db.collection('reservations').insertMany([\n  { _id: 1, screeningId: 1 }, { _id: 2, screeningId: 1 }\n]);\nconst [summary] = await screenings.aggregate([\n  { $lookup: { from: 'reservations', localField: '_id', foreignField: 'screeningId', as: 'seats' } },\n  { $facet: {\n    open: [{ $match: { open: true } }, { $count: 'count' }],\n    lengths: [{ $sort: { _id: 1 } }, { $project: { _id: 0, size: { $size: '$seats' } } }]\n  } }\n]).toArray();\nconsole.log(summary.open[0].count, summary.lengths.length);\nconsole.log(summary.lengths.map(row => row.size).join(','));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by line breaks.",
          "accepted": [
            "1 2\n2,0"
          ]
        },
        "partB": {
          "ask": "What does `$unwind` usually do with a populated array field?",
          "options": [
            "It groups matching array entries into a new document for the collection.",
            "It emits a document per array entry with that field holding the entry.",
            "It stores matching array entries as separate records in the collection.",
            "It projects matching array entries into a nested object for the document."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-connecting-l2-s3-q09",
        "topicId": "mg-connecting",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\ntry {\n  await mongoose.connect('mongodb://127.0.0.1:1/unreachable', { serverSelectionTimeoutMS: 100 });\n} catch (error) {\n  console.log(error.name);\n}\nawait mongoose.disconnect();\nawait mongoose.connect(server.getUri());\nconsole.log(mongoose.connection.readyState);\nawait mongoose.disconnect();\nconsole.log(mongoose.connection.readyState);\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by line breaks.",
          "accepted": [
            "MongooseServerSelectionError\n1\n0"
          ]
        },
        "partB": {
          "ask": "What does the database name in a MongoDB connection URI select?",
          "options": [
            "It selects the default database used by operations on that connection.",
            "It selects the replica set member used for reads on that connection.",
            "It selects the authentication mechanism used to verify that connection.",
            "It selects the maximum pool size used for queries on that connection."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-schemas-models-l2-s3-q10",
        "topicId": "mg-schemas-models",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst permitSchema = new mongoose.Schema({\n  _id: String, holder: { type: String, required: true },\n  state: { type: String, default: 'pending' }\n}, { timestamps: true });\nconst Permit = mongoose.model('Permit', permitSchema);\nconst permit = await Permit.create({ _id: 'p1', holder: 'Guide' });\nconsole.log(permit.holder, permit.state);\nconsole.log(permit.createdAt instanceof Date, +permit.createdAt === +permit.updatedAt);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by line breaks.",
          "accepted": [
            "Guide pending\ntrue true"
          ]
        },
        "partB": {
          "ask": "How do a Mongoose schema and model relate?",
          "options": [
            "A schema holds query results; a model supplies the connection URI.",
            "A schema stores collection rows; a model defines database indexes.",
            "A schema schedules database writes; a model validates connection settings.",
            "A schema defines document structure; a model exposes collection operations."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-validation-l2-s3-q11",
        "topicId": "mg-validation",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst badgeSchema = new mongoose.Schema({\n  _id: String, title: { type: String, required: true },\n  rank: { type: String, enum: ['bronze', 'silver'] }\n});\nconst Badge = mongoose.model('Badge', badgeSchema);\ntry {\n  await Badge.create({ _id: 'b1', title: 'Climber', rank: 'gold' });\n} catch (error) {\n  console.log(error.errors.rank.kind);\n}\ntry {\n  await Badge.create({ _id: 'b2', rank: 'bronze' });\n} catch (error) {\n  console.log(error.name, Object.keys(error.errors).sort().join(','));\n}\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by line breaks.",
          "accepted": [
            "enum\nValidationError title"
          ]
        },
        "partB": {
          "ask": "What does `runValidators: true` request on a Mongoose update?",
          "options": [
            "It runs schema validation against the complete contents of the collection.",
            "It enables update validation with rules specific to the modified paths.",
            "It converts schema validation rules into unique indexes on the collection.",
            "It applies schema defaults to documents returned by the update operation."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-queries-l2-s3-q12",
        "topicId": "mg-queries",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst trailSchema = new mongoose.Schema({ name: String, distance: Number });\nconst Trail = mongoose.model('Trail', trailSchema);\nconst trailId = '000000000000000000000012';\nawait Trail.create({ _id: trailId, name: 'Ridge', distance: 7 });\nconst trail = await Trail.findById(trailId).select('name').lean();\nconsole.log(trail.name, typeof trail.save);\nconsole.log(Object.hasOwn(trail, 'distance'));\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by line breaks.",
          "accepted": [
            "Ridge undefined\nfalse"
          ]
        },
        "partB": {
          "ask": "What does `exec()` provide on a Mongoose query?",
          "options": [
            "It changes a query result into a hydrated document with instance methods.",
            "It adds a query predicate that selects documents by their identifier.",
            "It executes the query and returns a promise for its final result or error.",
            "It reserves a connection for subsequent operations in the same function."
          ],
          "correct": 2
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the query finds the trail and shapes its result.",
          "keyPoints": [
            "`findById` casts the valid string to the schema’s ObjectId type.",
            "`select` includes `name` and excludes `distance`.",
            "`lean` returns a plain object without the document method `save`.",
            "`Object.hasOwn` reports that `distance` is absent."
          ],
          "modelAnswer": "The model stores the trail using an ObjectId cast from the given string. The `findById` query casts the same string and finds the record. The `select` call includes `name`, and `lean` produces a plain object whose `save` property is undefined. Since `distance` is outside the inclusion projection, `Object.hasOwn` returns false for it."
        }
      },
      {
        "id": "mg-write-methods-l2-s3-q13",
        "topicId": "mg-write-methods",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst bicycleSchema = new mongoose.Schema({ _id: String, name: String, gears: Number });\nconst Bicycle = mongoose.model('Bicycle', bicycleSchema);\nawait Bicycle.create({ _id: 'b1', name: 'City', gears: 6 });\nconst previous = await Bicycle.findByIdAndUpdate('b1', { $set: { name: 'Tour' } });\nconsole.log(previous.name);\nprevious.gears = 8;\nawait previous.save();\nconst stored = await Bicycle.findById('b1');\nconsole.log(stored.name, stored.gears);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by line breaks.",
          "accepted": [
            "City\nTour 8"
          ]
        },
        "partB": {
          "ask": "Which middleware distinction matters when choosing a write method?",
          "options": [
            "Document saves can run query hooks, while query updates use save hooks.",
            "Document saves can run document hooks, while query updates use query hooks.",
            "Document saves can run index hooks, while query updates use schema hooks.",
            "Document saves can run read hooks, while query updates use connection hooks."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-populate-l2-s3-q14",
        "topicId": "mg-populate",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst poetSchema = new mongoose.Schema({ _id: String, name: String });\nconst verseSchema = new mongoose.Schema({\n  _id: String, author: { type: String, ref: 'Poet' }\n});\nconst Poet = mongoose.model('Poet', poetSchema);\nconst Verse = mongoose.model('Verse', verseSchema);\nawait Poet.create({ _id: 'p1', name: 'Wren' });\nawait Verse.create({ _id: 'v1', author: 'p1' });\nconst first = await Verse.findById('v1').populate('author');\nconsole.log(first.author.name);\nawait Poet.deleteOne({ _id: 'p1' });\nconst second = await Verse.findById('v1').populate('author');\nconsole.log(second.author);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by line breaks.",
          "accepted": [
            "Wren\nnull"
          ]
        },
        "partB": {
          "ask": "What does the schema option `ref` identify for population?",
          "options": [
            "The model used to retrieve documents for the stored reference values.",
            "The index used to sort query results from the referenced collection.",
            "The field used as the display label in the referenced collection.",
            "The database used to authenticate requests for the referenced collection."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-errors-l2-s3-q15",
        "topicId": "mg-errors",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst passSchema = new mongoose.Schema({\n  _id: String, code: { type: String, unique: true },\n  zone: { type: String, required: true }, cost: { type: Number, min: 0 }\n});\nconst Pass = mongoose.model('Pass', passSchema);\nawait Pass.init();\ntry {\n  await Pass.create({ _id: 'p1', code: 'A', cost: -2 });\n} catch (error) {\n  console.log(Object.keys(error.errors).sort().join(','));\n}\nawait Pass.create({ _id: 'p2', code: 'A', zone: 'hall', cost: 2 });\ntry {\n  await Pass.create({ _id: 'p3', code: 'A', zone: 'yard', cost: 3 });\n} catch (error) {\n  console.log(error.code, Object.keys(error.keyPattern).sort().join(','));\n}\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by line breaks.",
          "accepted": [
            "cost,zone\n11000 code"
          ]
        },
        "partB": {
          "ask": "What commonly causes a Mongoose `CastError`?",
          "options": [
            "A query exceeds the connection pool size configured for the database.",
            "A database server rejects a request because its credentials are invalid.",
            "A value cannot be converted to the type declared for a schema path.",
            "A unique index rejects a write because its indexed value is duplicated."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-in-express-api-l2-s3-q16",
        "topicId": "mg-in-express-api",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nimport express from 'express';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst parcelSchema = new mongoose.Schema({\n  _id: String, label: String, accessCode: { type: String, select: false }\n});\nconst Parcel = mongoose.model('Parcel', parcelSchema);\nawait Parcel.create({ _id: 'p1', label: 'Fragile', accessCode: 'vault' });\nconst app = express();\napp.get('/parcels/:id', async (req, res) => {\n  const parcel = await Parcel.findById(req.params.id).lean();\n  if (!parcel) return res.status(404).json({ error: 'missing' });\n  res.json({ label: parcel.label, hasCode: Object.hasOwn(parcel, 'accessCode') });\n});\nconst httpServer = app.listen(0);\nawait new Promise(resolve => httpServer.once('listening', resolve));\nconst port = httpServer.address().port;\nfor (const id of ['p1', 'p2']) {\n  const response = await fetch('http://127.0.0.1:' + port + '/parcels/' + id);\n  console.log(response.status, JSON.stringify(await response.json()));\n}\nawait new Promise((resolve, reject) => httpServer.close(error => error ? reject(error) : resolve()));\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give each status and its JSON body on one line, in request order.",
          "accepted": [
            "200 {\"label\":\"Fragile\",\"hasCode\":false}\n404 {\"error\":\"missing\"}"
          ]
        },
        "partB": {
          "ask": "How does Express 5 handle a rejected promise returned by an async route?",
          "options": [
            "It stores the rejection on the application for a later request to inspect.",
            "It retries the route handler using a fresh request and response object.",
            "It converts the rejected value into a successful JSON response body.",
            "It passes the rejection to error handling middleware through the router."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the route handles the two requests and controls the response fields.",
          "keyPoints": [
            "`select: false` excludes `accessCode` from the default query result.",
            "`findById` finds `p1` and returns null for `p2`.",
            "`hasCode` is false and the success body contains no `accessCode`.",
            "The missing parcel produces status 404 with the error body."
          ],
          "modelAnswer": "The first request finds the parcel, and the schema’s `select: false` excludes `accessCode` from the query result. The route constructs a response containing `label` and `hasCode`, so it sends no secret field. The second lookup returns null, which takes the 404 branch and sends the error object. The loop awaits each response before starting the next request, preserving the printed order."
        }
      },
      {
        "id": "mg-typescript-l2-s3-q17",
        "topicId": "mg-typescript",
        "set": 3,
        "environment": "typescript",
        "code": "import { Schema, model, type InferSchemaType } from 'mongoose';\nconst exhibitSchema = new Schema({\n  title: { type: String, required: true },\n  room: Number\n});\ntype Exhibit = InferSchemaType<typeof exhibitSchema>;\nconst ExhibitModel = model('Exhibit', exhibitSchema);\nfunction buildQuery() {\n  return ExhibitModel.findOne().lean();\n}\ntype LeanExhibit = NonNullable<Awaited<ReturnType<typeof buildQuery>>>;\nfunction inspect(exhibit: Exhibit, leanExhibit: LeanExhibit) {\n  const pair: [typeof exhibit.title, typeof leanExhibit.title] = ['Map', 'Globe'];\n  const title = pair[1];\n  return title;\n}",
        "check": "typeOf(\"title\")",
        "partA": {
          "ask": "What type does TypeScript infer for `title` inside `inspect`? Give the type text.",
          "accepted": [
            "string"
          ]
        },
        "partB": {
          "ask": "What does the Mongoose type `HydratedDocument<T>` represent?",
          "options": [
            "A plain query result with document instance methods removed from its type.",
            "A schema definition converting the fields of `T` into database index keys.",
            "A document combining the fields of `T` with Mongoose instance capabilities.",
            "A query builder collecting filter expressions derived from the fields of `T`."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-testing-l2-s3-q18",
        "topicId": "mg-testing",
        "set": 3,
        "environment": "node",
        "code": "// Load database libraries in Node's own context for Jest compatibility.\nconst load = require('node:vm').runInThisContext('process.getBuiltinModule(\"module\").createRequire')(__filename);\nconst { MongoMemoryServer } = load('mongodb-memory-server');\nconst mongoose = load('mongoose');\nlet server;\nconst Stamp = mongoose.model('Stamp', new mongoose.Schema({ _id: String, value: Number }));\nbeforeAll(async () => {\n  server = await MongoMemoryServer.create();\n  await mongoose.connect(server.getUri());\n}, 30000);\nafterAll(async () => {\n  await mongoose.disconnect();\n  await server.stop();\n}, 30000);\ndescribe('stamp album', () => {\n  it('adds the first stamp', async () => {\n    await Stamp.create({ _id: 's1', value: 3 });\n    expect(await Stamp.countDocuments()).toBe(1);\n  });\n  it('starts with an empty album', async () => {\n    expect(await Stamp.countDocuments()).toBe(0);\n  });\n});",
        "partA": {
          "ask": "What is the `Tests:` line in the Jest summary? Give that complete line.",
          "accepted": [
            "Tests: 1 failed, 1 passed, 2 total"
          ]
        },
        "partB": {
          "ask": "Why is an in-memory MongoDB useful for persistence tests?",
          "options": [
            "It exercises database behavior in a disposable instance separate from live records.",
            "It checks schema types at compile time before database operations begin.",
            "It replaces database queries with functions that return prepared responses.",
            "It translates database operations into assertions evaluated by the test runner."
          ],
          "correct": 0
        }
      }
    ],
};
