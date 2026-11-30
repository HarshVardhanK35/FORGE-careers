// MongoDB and Mongoose, level 1 (basics): 3 sets of 21 questions (one file per question: Node code run against a throwaway in-memory MongoDB with MongoDB 8 and Mongoose 9; the Jest questions are run with Jest; the TypeScript questions are compiled only).
// Written with Codex, then checked: every Node file was run twice and printed exactly one of its accepted answers, every TypeScript check was run with the compiler; the answer options were balanced so that neither their length nor their wording
// gives a clue. A correction is made here, in the data.

import type { QuestionBank } from "../../questions/types";

export const MONGODB_MONGOOSE_LEVEL_1: QuestionBank = {
  skillId: "mongodb-mongoose",
  level: 1,
  questions: [
      {
        "id": "mg-documents-l1-s1-q01",
        "topicId": "mg-documents",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst books = db.collection('books');\nawait books.insertOne({ _id: 'b1', title: 'River Map', pages: 84 });\nconst book = await books.findOne({ _id: 'b1' });\nconsole.log(JSON.stringify(book));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "{\"_id\":\"b1\",\"title\":\"River Map\",\"pages\":84}"
          ]
        },
        "partB": {
          "ask": "What is a MongoDB collection?",
          "options": [
            "A fixed table whose documents must share the same declared field layout.",
            "A stored document whose fields describe the layout of a database table.",
            "A named group of documents held within a single MongoDB database.",
            "A BSON value whose fields describe the settings of a database connection."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-crud-l1-s1-q02",
        "topicId": "mg-crud",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst loaves = db.collection('loaves');\nconst receipt = await loaves.insertMany([\n  { _id: 1, flavor: 'rye' }, { _id: 2, flavor: 'oat' }, { _id: 3, flavor: 'corn' }\n]);\nconsole.log(receipt.insertedCount);\nconsole.log(Object.keys(receipt.insertedIds).length);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "3\n3"
          ]
        },
        "partB": {
          "ask": "What does the driver method `insertMany` do?",
          "options": [
            "It adds several documents to a collection in one method call.",
            "It replaces several matching documents using one replacement object.",
            "It adds several fields to a matching document using one update object.",
            "It returns several matching documents as one array from a collection."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-query-operators-l1-s1-q03",
        "topicId": "mg-query-operators",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst trails = db.collection('trails');\nawait trails.insertMany([\n  { _id: 1, name: 'Birch', km: 3 }, { _id: 2, name: 'Cedar', km: 6 },\n  { _id: 3, name: 'Aspen', km: 9 }, { _id: 4, name: 'Pine', km: 12 }\n]);\nconst walks = await trails.find({ km: { $gt: 3, $lte: 9 } }).sort({ name: 1 }).toArray();\nconsole.log(walks.map(walk => walk.name).join(', '));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "Aspen, Cedar"
          ]
        },
        "partB": {
          "ask": "What is the role of a query filter?",
          "options": [
            "It describes which stored fields should be included in returned documents.",
            "It describes which stored field values should be changed by an update.",
            "It describes the field ordering used to arrange the returned documents.",
            "It describes conditions that documents must satisfy to match a database request."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-update-operators-l1-s1-q04",
        "topicId": "mg-update-operators",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst lockers = db.collection('lockers');\nawait lockers.insertOne({ _id: 'g1', status: 'free', floor: 2 });\nawait lockers.updateOne({ _id: 'g1' }, { $set: { status: 'reserved' } });\nconsole.log(JSON.stringify(await lockers.findOne({ _id: 'g1' })));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "{\"_id\":\"g1\",\"status\":\"reserved\",\"floor\":2}"
          ]
        },
        "partB": {
          "ask": "What does an update operator describe?",
          "options": [
            "A field selection that limits the fields sent back from a read operation.",
            "A field change to apply within the documents matched by an update operation.",
            "A field ordering that arranges documents returned from a read operation.",
            "A field structure that declares permitted field values before a write operation."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, what happens to the locker and why the final document has those fields.",
          "keyPoints": [
            "The inserted locker has `status` and `floor` fields.",
            "The filter matches the locker by `_id`.",
            "`$set` changes `status` to the supplied value.",
            "`floor` remains unchanged."
          ],
          "modelAnswer": "The program inserts a locker with `status` set to free and `floor` set to 2. The update filter locates it by `_id`. The `$set` operator changes `status` to reserved and leaves `floor` unchanged. The final read prints the updated document as JSON."
        }
      },
      {
        "id": "mg-projection-sort-l1-s1-q05",
        "topicId": "mg-projection-sort",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst flowers = db.collection('flowers');\nawait flowers.insertMany([\n  { _id: 1, name: 'Iris', price: 4 }, { _id: 2, name: 'Aster', price: 3 }\n]);\nconst stems = await flowers.find({}, { projection: { name: 1, _id: 0 } }).sort({ name: 1 }).toArray();\nconsole.log(JSON.stringify(stems));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "[{\"name\":\"Aster\"},{\"name\":\"Iris\"}]"
          ]
        },
        "partB": {
          "ask": "What does a projection control?",
          "options": [
            "The arrangement of matching documents before they reach the application.",
            "The maximum number of matching documents sent back to the application.",
            "The conditions used to find matching documents stored in a collection.",
            "The fields returned from matching documents to the requesting application."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-embed-vs-reference-l1-s1-q06",
        "topicId": "mg-embed-vs-reference",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst purchases = db.collection('purchases');\nawait purchases.insertOne({ _id: 'p1', lines: [\n  { product: 'tea', price: 4, quantity: 2 }, { product: 'cake', price: 3, quantity: 3 }\n] });\nconst purchase = await purchases.findOne({ _id: 'p1' });\nconsole.log(purchase.lines.reduce((total, line) => total + line.price * line.quantity, 0));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "17"
          ]
        },
        "partB": {
          "ask": "What does embedding related records mean?",
          "options": [
            "Keeping related records in separate collections linked by identifier fields.",
            "Keeping related records in temporary application memory during a request.",
            "Keeping related records inside the parent document as nested values.",
            "Keeping related records in an index that maps them to a parent identifier."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-modelling-patterns-l1-s1-q07",
        "topicId": "mg-modelling-patterns",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst posts = db.collection('posts');\nawait posts.insertMany([\n  { _id: 'p1', title: 'Clay Pots', tagIds: ['craft', 'home'] },\n  { _id: 'p2', title: 'Paper Birds', tagIds: ['craft'] },\n  { _id: 'p3', title: 'Warm Rooms', tagIds: ['home'] }\n]);\nconst articles = await posts.find({ tagIds: 'craft' }).sort({ title: 1 }).toArray();\nconsole.log(articles.map(article => article.title).join(', '));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "Clay Pots, Paper Birds"
          ]
        },
        "partB": {
          "ask": "What makes a relationship many-to-many?",
          "options": [
            "Records on either side can link to several records on the other side.",
            "Records on one side contain the complete field contents of the other side.",
            "Records on either side use matching field names for their own values.",
            "Records on one side have one shared identifier for the entire group."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-indexes-l1-s1-q08",
        "topicId": "mg-indexes",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst tickets = db.collection('tickets');\nawait tickets.insertOne({ _id: 1, seat: 'C8' });\nawait tickets.createIndex({ seat: 1 });\nconst indexes = await tickets.listIndexes().toArray();\nconsole.log(JSON.stringify(indexes.map(index => index.name).sort()));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "[\"_id_\",\"seat_1\"]"
          ]
        },
        "partB": {
          "ask": "What is a single-field index?",
          "options": [
            "A collection setting that checks whether a stored field has the right type.",
            "A separate structure that organizes values from one field to support queries.",
            "A query setting that removes a stored field from the returned documents.",
            "A document structure that moves a stored field into a related collection."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-explain-l1-s1-q09",
        "topicId": "mg-explain",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst paintings = db.collection('paintings');\nawait paintings.insertMany([{ _id: 1, medium: 'ink' }, { _id: 2, medium: 'oil' }]);\nconst plan = await paintings.find({ medium: 'ink' }).explain('queryPlanner');\nconsole.log(plan.queryPlanner.winningPlan.stage);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "COLLSCAN"
          ]
        },
        "partB": {
          "ask": "What does `explain` help a developer inspect?",
          "options": [
            "The schema rules used to validate field values during a database write.",
            "The connection settings used to select a database server for a request.",
            "The query plan used to find documents and, when requested, execution statistics.",
            "The document changes applied by middleware before a database write is sent."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-pagination-l1-s1-q10",
        "topicId": "mg-pagination",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst cabins = db.collection('cabins');\nawait cabins.insertMany([\n  { _id: 1, name: 'Elm' }, { _id: 2, name: 'Ash' }, { _id: 3, name: 'Fir' },\n  { _id: 4, name: 'Beech' }, { _id: 5, name: 'Cedar' }\n]);\nconst pageSize = 2;\nconst page = await cabins.find().sort({ name: 1 }).skip(pageSize).limit(pageSize).toArray();\nconsole.log(page.map(cabin => cabin.name).join(', '));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "Cedar, Elm"
          ]
        },
        "partB": {
          "ask": "Why do applications paginate query results?",
          "options": [
            "To divide a result set into smaller portions for display or processing.",
            "To copy a result set into separate collections for storage and recovery.",
            "To merge a result set with related documents from a second collection.",
            "To check a result set against schema constraints before storing changes."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the program selects page 2 with a page size of 2.",
          "keyPoints": [
            "`sort` orders the cabins by `name` ascending.",
            "The first two names are Ash and Beech.",
            "`skip` passes over the first two documents.",
            "`limit` returns the next two documents."
          ],
          "modelAnswer": "The program sorts the cabins by `name` in ascending order. Ash and Beech come first, followed by Cedar, Elm and Fir. With `pageSize` set to 2, `skip` passes over the first two cabins. The `limit` call keeps the next two, so the program prints Cedar and Elm."
        }
      },
      {
        "id": "mg-aggregation-basics-l1-s1-q11",
        "topicId": "mg-aggregation-basics",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst donations = db.collection('donations');\nawait donations.insertMany([\n  { _id: 1, category: 'food', amount: 8 }, { _id: 2, category: 'books', amount: 5 },\n  { _id: 3, category: 'food', amount: 4 }\n]);\nconst totals = await donations.aggregate([\n  { $group: { _id: '$category', total: { $sum: '$amount' } } },\n  { $sort: { _id: 1 } }\n]).toArray();\nconsole.log(JSON.stringify(totals));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "[{\"_id\":\"books\",\"total\":5},{\"_id\":\"food\",\"total\":12}]"
          ]
        },
        "partB": {
          "ask": "What is an aggregation pipeline?",
          "options": [
            "A schema declaration that describes field types and document validation rules.",
            "A connection procedure that selects a database server and opens a session.",
            "A write transaction that bundles database changes into a shared commit step.",
            "A sequence of stages that processes documents to produce a result."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-lookup-facet-l1-s1-q12",
        "topicId": "mg-lookup-facet",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nawait db.collection('stages').insertOne({ _id: 's1', name: 'Garden' });\nawait db.collection('performances').insertMany([\n  { _id: 1, stageId: 's1' }, { _id: 2, stageId: 's1' }, { _id: 3, stageId: 's2' }\n]);\nconst schedule = await db.collection('stages').aggregate([\n  { $lookup: { from: 'performances', localField: '_id', foreignField: 'stageId', as: 'shows' } }\n]).toArray();\nconsole.log(schedule[0].shows.length);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "2"
          ]
        },
        "partB": {
          "ask": "What does the aggregation stage `$lookup` provide?",
          "options": [
            "A way to split documents into separate result arrays using several pipelines.",
            "A way to attach related documents from another collection as an array field.",
            "A way to expand an array into separate documents for later pipeline stages.",
            "A way to combine documents into groups and compute values for those groups."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-connecting-l1-s1-q13",
        "topicId": "mg-connecting",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconsole.log(mongoose.connection.readyState);\nawait mongoose.disconnect();\nconsole.log(mongoose.connection.readyState);\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "1\n0"
          ]
        },
        "partB": {
          "ask": "What does awaiting `mongoose.connect` let startup code do?",
          "options": [
            "Wait for the initial database connection before running dependent startup work.",
            "Wait for database documents to be loaded into application memory at startup.",
            "Wait for schema defaults to be copied into existing database records at startup.",
            "Wait for application routes to be registered on the database server at startup."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-schemas-models-l1-s1-q14",
        "topicId": "mg-schemas-models",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst badgeSchema = new mongoose.Schema({ _id: String, label: { type: String, required: true }, color: { type: String, default: 'blue' } });\nconst Badge = mongoose.model('Badge', badgeSchema);\nconst badge = await Badge.create({ _id: 'b1', label: 'Visitor' });\nconsole.log(JSON.stringify({ label: badge.label, color: badge.color }));\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "{\"label\":\"Visitor\",\"color\":\"blue\"}"
          ]
        },
        "partB": {
          "ask": "How does a Mongoose model relate to a schema?",
          "options": [
            "A model is a database index created to enforce the field rules in a schema.",
            "A model is a saved document containing the default field values of a schema.",
            "A model is a constructor compiled from the schema for working with documents.",
            "A model is a connection string used to locate collections described by a schema."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-validation-l1-s1-q15",
        "topicId": "mg-validation",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst seedSchema = new mongoose.Schema({ _id: String, variety: { type: String, required: true } });\nconst Seed = mongoose.model('Seed', seedSchema);\ntry {\n  await Seed.create({ _id: 's1' });\n} catch (error) {\n  console.log(error.name);\n  console.log(Object.keys(error.errors).join());\n}\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "ValidationError\nvariety"
          ]
        },
        "partB": {
          "ask": "What is the purpose of schema validation?",
          "options": [
            "To arrange documents according to ordering rules declared in a schema.",
            "To check document values against the rules defined for their schema paths.",
            "To connect saved documents to related collections using their shared field names.",
            "To convert saved documents into response bodies using a declared display format."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-queries-l1-s1-q16",
        "topicId": "mg-queries",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst animalSchema = new mongoose.Schema({ _id: mongoose.Schema.Types.ObjectId, name: String });\nconst Animal = mongoose.model('Animal', animalSchema);\nawait Animal.create({ _id: '000000000000000000000016', name: 'Otter' });\nconst animal = await Animal.findById('000000000000000000000016');\nconsole.log(animal.name);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "Otter"
          ]
        },
        "partB": {
          "ask": "What is a hydrated Mongoose document?",
          "options": [
            "A plain JavaScript object produced by parsing the JSON body of a response.",
            "A database cursor that streams matching records into an application loop.",
            "A BSON buffer holding encoded fields before the database driver decodes them.",
            "A Mongoose model instance with document methods and change tracking."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, why the string passed to `findById` finds the animal.",
          "keyPoints": [
            "The schema declares `_id` as `mongoose.Schema.Types.ObjectId`.",
            "The inserted hexadecimal string is cast to the declared identifier type.",
            "`findById` casts its string argument using the `_id` schema type.",
            "The matching document supplies the printed `name`."
          ],
          "modelAnswer": "The schema declares `_id` as `mongoose.Schema.Types.ObjectId`. During creation, Mongoose casts the supplied hexadecimal string to that type. The `findById` call casts its string argument using the same schema path and finds the matching document. The program then prints the animal’s `name`."
        }
      },
      {
        "id": "mg-write-methods-l1-s1-q17",
        "topicId": "mg-write-methods",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst kiteSchema = new mongoose.Schema({ _id: String, color: String });\nconst Kite = mongoose.model('Kite', kiteSchema);\nawait Kite.create({ _id: 'k1', color: 'red' });\nconst kite = await Kite.findById('k1');\nkite.color = 'green';\nawait kite.save();\nconsole.log((await Kite.findById('k1')).color);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "green"
          ]
        },
        "partB": {
          "ask": "What does document change tracking support?",
          "options": [
            "Detecting query filters that could benefit from an index in a collection.",
            "Detecting related records that could be loaded through a reference in a schema.",
            "Detecting edited document paths so a document save can persist the changes.",
            "Detecting connection failures that could require selecting a different server."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-populate-l1-s1-q18",
        "topicId": "mg-populate",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst writerSchema = new mongoose.Schema({ _id: String, name: String });\nconst taleSchema = new mongoose.Schema({ _id: String, author: { type: String, ref: 'Writer' } });\nconst Writer = mongoose.model('Writer', writerSchema);\nconst Tale = mongoose.model('Tale', taleSchema);\nawait Writer.create({ _id: 'w1', name: 'Moss' });\nawait Tale.create({ _id: 't1', author: 'w1' });\nconst tale = await Tale.findById('t1').populate('author');\nconsole.log(tale.author.name);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "Moss"
          ]
        },
        "partB": {
          "ask": "What does Mongoose use a schema field’s `ref` for?",
          "options": [
            "To identify the model used when populating that field’s stored references.",
            "To identify the index used when checking that field for duplicates.",
            "To identify the schema default used when that field is absent from an input.",
            "To identify the response property used when serializing that field as JSON."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-middleware-virtuals-l1-s1-q19",
        "topicId": "mg-middleware-virtuals",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst dancerSchema = new mongoose.Schema({ _id: String, firstName: String, lastName: String });\ndancerSchema.virtual('fullName').get(function () { return this.firstName + ' ' + this.lastName; });\nconst Dancer = mongoose.model('Dancer', dancerSchema);\nconst dancer = await Dancer.create({ _id: 'd1', firstName: 'Silver', lastName: 'Leaf' });\nconst stored = await Dancer.collection.findOne({ _id: 'd1' });\nconsole.log(dancer.fullName);\nconsole.log(Object.hasOwn(stored, 'fullName'));\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "Silver Leaf\nfalse"
          ]
        },
        "partB": {
          "ask": "What is a Mongoose virtual?",
          "options": [
            "A field whose default value is copied into a document before it is inserted.",
            "A reference field whose identifier points to a document in another collection.",
            "A field whose value is indexed to improve matching queries in a collection.",
            "A document property defined by accessors rather than a stored database field."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-errors-l1-s1-q20",
        "topicId": "mg-errors",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst permitSchema = new mongoose.Schema({ _id: String, code: { type: String, unique: true } });\nconst Permit = mongoose.model('Permit', permitSchema);\nawait Permit.init();\nawait Permit.create({ _id: 'p1', code: 'NORTH' });\ntry {\n  await Permit.create({ _id: 'p2', code: 'NORTH' });\n} catch (error) {\n  console.log(error.code);\n  console.log(Object.keys(error.keyPattern).join());\n}\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "11000\ncode"
          ]
        },
        "partB": {
          "ask": "What does `unique: true` mean on a Mongoose schema path?",
          "options": [
            "It requests a validator that checks the value against documents before saving.",
            "It requests a unique database index, rather than a Mongoose validation rule.",
            "It requests a setter that replaces a duplicate value before sending the write.",
            "It requests a default value that is generated separately for new documents."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-in-express-api-l1-s1-q21",
        "topicId": "mg-in-express-api",
        "set": 1,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nimport express from 'express';\nconst mongoServer = await MongoMemoryServer.create();\nawait mongoose.connect(mongoServer.getUri());\nconst parcelSchema = new mongoose.Schema({ _id: String, name: String, accessKey: { type: String, select: false } }, { versionKey: false });\nconst Parcel = mongoose.model('Parcel', parcelSchema);\nawait Parcel.create({ _id: 'p1', name: 'Blue Box', accessKey: 'vault' });\nconst app = express();\napp.get('/parcels/:id', async (req, res) => {\n  const parcel = await Parcel.findById(req.params.id);\n  if (!parcel) return res.status(404).json({ error: 'Not found' });\n  res.json(parcel);\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.once('listening', resolve));\nconst port = server.address().port;\nfor (const id of ['p1', 'p2']) {\n  const response = await fetch('http://127.0.0.1:' + port + '/parcels/' + id);\n  console.log(response.status);\n  console.log(JSON.stringify(await response.json()));\n}\nawait new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));\nawait mongoose.disconnect();\nawait mongoServer.stop();",
        "partA": {
          "ask": "What does this print? Give the exact output, with separate lines where shown.",
          "accepted": [
            "200\n{\"_id\":\"p1\",\"name\":\"Blue Box\"}\n404\n{\"error\":\"Not found\"}"
          ]
        },
        "partB": {
          "ask": "What does `select: false` on `accessKey` configure?",
          "options": [
            "A rule that rejects input documents containing the field during validation.",
            "A rule that encrypts the field value before it is written to the database.",
            "A default query projection that excludes the field unless requested explicitly.",
            "A default schema value that replaces the field when a document is serialized."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-documents-l1-s2-q01",
        "topicId": "mg-documents",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst parcels = db.collection('parcels');\nconst first = new ObjectId();\nconst second = new ObjectId();\nawait parcels.insertOne({ _id: first, label: 'fragile' });\nconsole.log(first.toHexString().length, first.equals(second));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "24 false"
          ]
        },
        "partB": {
          "ask": "What is BSON used for in a parcel database?",
          "options": [
            "It describes table joins needed when reading stored parcel database records.",
            "It supplies page markup to display saved parcel information online.",
            "It represents documents with binary encoding and supported value types.",
            "It defines the access permissions granted to a parcel database account."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-crud-l1-s2-q02",
        "topicId": "mg-crud",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst loaves = db.collection('loaves');\nawait loaves.insertOne({ _id: 1, kind: 'rye', stock: 4 });\nconst result = await loaves.updateOne({ kind: 'oat' }, { $set: { stock: 9 } });\nconsole.log(result.matchedCount, result.modifiedCount);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "0 0"
          ]
        },
        "partB": {
          "ask": "Which operation is the read part of CRUD for a bakery?",
          "options": [
            "Retrieving saved bakery records through a database query.",
            "Adding a fresh bakery record to a database collection.",
            "Changing the stock field within a saved bakery record.",
            "Removing a saved bakery record from its collection."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-query-operators-l1-s2-q03",
        "topicId": "mg-query-operators",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst books = db.collection('books');\nawait books.insertMany([\n  { _id: 1, title: 'Rivers', shelf: 'nature' },\n  { _id: 2, title: 'Bread', shelf: 'cooking' },\n  { _id: 3, title: 'Clouds', shelf: 'nature' },\n  { _id: 4, title: 'Maps', shelf: 'travel' }\n]);\nconst found = await books.find({ shelf: { $in: ['nature', 'travel'] } })\n  .sort({ title: 1 }).toArray();\nconsole.log(found.map(book => book.title).join(', '));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "Clouds, Maps, Rivers"
          ]
        },
        "partB": {
          "ask": "What role does a query filter have when searching a library?",
          "options": [
            "It describes the sequence used to display the matching library books.",
            "It describes the fields included when returning matching library books.",
            "It describes the new values used when editing stored library books.",
            "It describes the conditions used to match documents in the collection."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-update-operators-l1-s2-q04",
        "topicId": "mg-update-operators",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst steps = db.collection('steps');\nawait steps.insertOne({ _id: 'trail', total: 12 });\nawait steps.updateOne({ _id: 'trail' }, { $inc: { total: 5 } });\nawait steps.updateOne({ _id: 'trail' }, { $inc: { total: 5 } });\nconst walk = await steps.findOne({ _id: 'trail' });\nconsole.log(walk.total);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "22"
          ]
        },
        "partB": {
          "ask": "What does an upsert provide for a walking log update?",
          "options": [
            "It stores a previous document version before applying a matching update.",
            "It inserts a document if the update filter has no matching document.",
            "It combines matching documents into a new document before updating.",
            "It returns a list of matching documents instead of an update result."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the walking total changes and why the final value is printed.",
          "keyPoints": [
            "The document begins with `total` equal to 12.",
            "The first `$inc` adds 5 to the stored `total`.",
            "The second `$inc` adds 5 to the updated `total`.",
            "`findOne` reads the stored document before printing 22."
          ],
          "modelAnswer": "The program inserts a walking log with `total` set to 12. The first `updateOne` uses `$inc` to raise it to 17. The second update adds another 5, so `total` becomes 22. Finally, `findOne` reads the document and the program prints its stored `total`."
        }
      },
      {
        "id": "mg-projection-sort-l1-s2-q05",
        "topicId": "mg-projection-sort",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst climbers = db.collection('climbers');\nawait climbers.insertMany([\n  { _id: 1, name: 'Birch', score: 38 },\n  { _id: 2, name: 'Cedar', score: 61 },\n  { _id: 3, name: 'Aspen', score: 49 }\n]);\nconst leaders = await climbers.find().sort({ score: -1 }).limit(2).toArray();\nconsole.log(leaders.map(climber => climber.name).join(', '));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "Cedar, Aspen"
          ]
        },
        "partB": {
          "ask": "What is the purpose of a projection in a climbing results query?",
          "options": [
            "It selects the document sequence used when presenting climbing results.",
            "It selects the collection index used when locating climbing results.",
            "It selects the stored values changed when correcting climbing results.",
            "It selects the document fields returned when reading climbing results."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-embed-vs-reference-l1-s2-q06",
        "topicId": "mg-embed-vs-reference",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst customers = db.collection('customers');\nconst purchases = db.collection('purchases');\nawait customers.insertOne({ _id: 'c7', name: 'Harbor Cafe' });\nawait purchases.insertOne({ _id: 'p2', customerId: 'c7', cups: 6 });\nconst purchase = await purchases.findOne({ _id: 'p2' });\nconst customer = await customers.findOne({ _id: purchase.customerId });\nconsole.log(customer.name);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "Harbor Cafe"
          ]
        },
        "partB": {
          "ask": "When is embedding a delivery address in a purchase useful?",
          "options": [
            "When the address needs a separate collection with its own shared identity.",
            "When the address represents a shared record edited across many purchases.",
            "When purchase-specific address details are frequently read with the related purchase.",
            "When the address requires separate access rules from the purchase record."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-mongo-vs-sql-l1-s2-q07",
        "topicId": "mg-mongo-vs-sql",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst receipts = db.collection('receipts');\nconst headers = db.collection('headers');\nconst charges = db.collection('charges');\nawait receipts.insertOne({ _id: 'r1', charges: [{ cost: 8 }, { cost: 5 }] });\nawait headers.insertOne({ _id: 'r1' });\nawait charges.insertMany([\n  { _id: 1, receiptId: 'r1', cost: 8 }, { _id: 2, receiptId: 'r1', cost: 5 }\n]);\nconst nested = await receipts.findOne({ _id: 'r1' });\nconst flatHeaders = await headers.find().toArray();\nconst flatCharges = await charges.find().toArray();\nconst joined = flatHeaders.map(header => ({ ...header,\n  charges: flatCharges.filter(charge => charge.receiptId === header._id) }));\nconsole.log(nested.charges.reduce((sum, charge) => sum + charge.cost, 0));\nconsole.log(joined[0].charges.reduce((sum, charge) => sum + charge.cost, 0));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "13\n13"
          ]
        },
        "partB": {
          "ask": "Which workload often fits a relational database well?",
          "options": [
            "Records linked by many relationships with strong shared constraints.",
            "Independent content documents with frequently varying optional fields.",
            "Self-contained catalog entries usually retrieved as nested documents.",
            "Flexible event payloads commonly stored together as complete records."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-indexes-l1-s2-q08",
        "topicId": "mg-indexes",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst passes = db.collection('passes');\nawait passes.createIndex({ badge: 1 }, { unique: true });\nawait passes.insertOne({ _id: 1, badge: 'GATE-7' });\ntry {\n  await passes.insertOne({ _id: 2, badge: 'GATE-7' });\n} catch (error) {\n  console.log(error.code);\n}\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "11000"
          ]
        },
        "partB": {
          "ask": "What tradeoff can adding an index bring to a ticket desk database?",
          "options": [
            "It can improve write speed while making matching record reads more expensive.",
            "It can improve matching reads while adding storage and write overhead.",
            "It can reduce stored document size while increasing returned field counts.",
            "It can replace query filters while reducing the need for document fields."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-pagination-l1-s2-q09",
        "topicId": "mg-pagination",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst sessions = db.collection('sessions');\nawait sessions.insertMany([\n  { _id: 1 }, { _id: 2 }, { _id: 3 }, { _id: 4 }, { _id: 5 },\n  { _id: 6 }, { _id: 7 }, { _id: 8 }, { _id: 9 }, { _id: 10 }\n]);\nconst pageSize = 4;\nconst total = await sessions.countDocuments();\nconsole.log(Math.ceil(total / pageSize));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "3"
          ]
        },
        "partB": {
          "ask": "How does cursor pagination usually locate the next workshop page?",
          "options": [
            "It finds documents by counting how many pages the visitor has opened.",
            "It chooses documents by grouping them into stored page number tracking records.",
            "It chooses documents after a saved boundary in a stable sorting order.",
            "It chooses documents through random sampling used for the next requested page."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-aggregation-basics-l1-s2-q10",
        "topicId": "mg-aggregation-basics",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst readings = db.collection('readings');\nawait readings.insertMany([\n  { _id: 1, zone: 'east', value: 10 },\n  { _id: 2, zone: 'east', value: 13 },\n  { _id: 3, zone: 'west', value: 20 },\n  { _id: 4, zone: 'west', value: 25 }\n]);\nconst averages = await readings.aggregate([\n  { $group: { _id: '$zone', mean: { $avg: '$value' } } },\n  { $sort: { _id: 1 } }\n]).toArray();\nfor (const average of averages) console.log(average._id, Math.round(average.mean));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the lines in order, separated by a line break.",
          "accepted": [
            "east 12\nwest 23"
          ]
        },
        "partB": {
          "ask": "How are stages connected in an aggregation pipeline?",
          "options": [
            "A stage receives documents produced by the preceding pipeline stage.",
            "A stage reads the original collection without using preceding results.",
            "A stage saves its results into the source collection before continuing.",
            "A stage starts a separate transaction before reading the source records."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the program turns the readings into the printed averages.",
          "keyPoints": [
            "`$group` places readings with the same `zone` together.",
            "`$avg` computes the mean of `value` within a group.",
            "`$sort` places east before west using `_id`.",
            "`Math.round` converts 11.5 and 22.5 to 12 and 23."
          ],
          "modelAnswer": "The program inserts two readings for east and two for west. The `$group` stage groups them by `zone`, and `$avg` calculates a mean of 11.5 for east and 22.5 for west. The `$sort` stage puts the groups in ascending `_id` order. The loop uses `Math.round` to print east with 12 and west with 23."
        }
      },
      {
        "id": "mg-lookup-facet-l1-s2-q11",
        "topicId": "mg-lookup-facet",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst kennels = db.collection('kennels');\nconst animals = db.collection('animals');\nawait kennels.insertMany([{ _id: 'north' }, { _id: 'south' }]);\nawait animals.insertMany([\n  { _id: 1, kennelId: 'north' }, { _id: 2, kennelId: 'north' },\n  { _id: 3, kennelId: 'south' }\n]);\nconst rows = await kennels.aggregate([\n  { $lookup: { from: 'animals', localField: '_id', foreignField: 'kennelId', as: 'residents' } },\n  { $unwind: '$residents' }\n]).toArray();\nconsole.log(rows.length);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "3"
          ]
        },
        "partB": {
          "ask": "What is the purpose of a facet stage in an aggregation?",
          "options": [
            "It splits array elements into separate individual documents for later processing.",
            "It joins documents from separate collections by comparing their relationship fields.",
            "It groups documents by shared values to calculate summary measurements.",
            "It runs separate subpipelines over the same incoming set of input documents."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-transactions-l1-s2-q12",
        "topicId": "mg-transactions",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\n// A local replica set is needed for transactions.\nawait server.stop();\nserver.opts.instance = { replSet: 'ledger' };\nawait server.start();\nconst bootstrap = new MongoClient(server.getUri(), { directConnection: true });\nawait bootstrap.connect();\nawait bootstrap.db('admin').command({ replSetInitiate: {} });\nwhile (!(await bootstrap.db('admin').command({ hello: 1 })).isWritablePrimary) {\n  await new Promise(resolve => setTimeout(resolve, 50));\n}\nawait bootstrap.close();\nconst client = await new MongoClient(server.getUri()).connect();\nconst accounts = client.db('credit_union').collection('accounts');\nawait accounts.insertMany([{ _id: 'saving', balance: 80 }, { _id: 'spending', balance: 20 }]);\nconst session = client.startSession();\nawait session.withTransaction(async () => {\n  await accounts.updateOne({ _id: 'saving' }, { $inc: { balance: -15 } }, { session });\n  await accounts.updateOne({ _id: 'spending' }, { $inc: { balance: 15 } }, { session });\n});\nconsole.log((await accounts.find().sort({ _id: 1 }).toArray()).map(account => account.balance).join(' '));\nawait session.endSession();\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "65 35"
          ]
        },
        "partB": {
          "ask": "What does atomicity mean for a multi-document bank transfer?",
          "options": [
            "The transfer keeps prior balances copied into its returned query result.",
            "The transfer schedules account writes in ascending numerical balance value order.",
            "The transfer commits its changes together or leaves them uncommitted.",
            "The transfer merges the account documents into one stored bank record."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-connecting-l1-s2-q13",
        "topicId": "mg-connecting",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nconst uri = server.getUri('default_studio');\nawait mongoose.connect(uri, { dbName: 'pottery' });\nconsole.log(mongoose.connection.name);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "pottery"
          ]
        },
        "partB": {
          "ask": "Why store a production database URI in an environment variable?",
          "options": [
            "It grants network access to the database from the deployed application.",
            "It keeps deployment settings apart from the source files for application code.",
            "It encrypts database traffic before the application opens a connection.",
            "It creates database account credentials when the application process is launched."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-schemas-models-l1-s2-q14",
        "topicId": "mg-schemas-models",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst personSchema = new mongoose.Schema({ name: String });\nconst Person = mongoose.model('Person', personSchema);\nconst volunteer = new Person({ name: 'Maple' });\nconsole.log(volunteer.constructor.collection.name);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "people"
          ]
        },
        "partB": {
          "ask": "What is the relationship between a schema and a model?",
          "options": [
            "A schema describes document structure; a model provides database operations.",
            "A schema holds database credentials; a model provides network access rules.",
            "A schema stores database documents; a model provides collection backups.",
            "A schema defines request routes; a model provides HTTP response formatting."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-validation-l1-s2-q15",
        "topicId": "mg-validation",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst batchSchema = new mongoose.Schema({\n  _id: String, weight: { type: Number, min: 10 }\n});\nconst Batch = mongoose.model('Batch', batchSchema);\ntry {\n  await new Batch({ _id: 'clay', weight: 7 }).validate();\n} catch (error) {\n  console.log(error.errors.weight.kind);\n}\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "min"
          ]
        },
        "partB": {
          "ask": "When does document validation normally happen during saving?",
          "options": [
            "It happens after a write so invalid documents can be removed afterward.",
            "It happens when a query reads the saved document back into application code.",
            "It happens when a collection index compares the new document with others.",
            "It happens before a write so invalid document values can reject the save."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-queries-l1-s2-q16",
        "topicId": "mg-queries",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst plantSchema = new mongoose.Schema({ _id: String, name: String, height: Number });\nconst Plant = mongoose.model('Plant', plantSchema);\nawait Plant.create({ _id: 'fern', name: 'Fern', height: 14 });\nconst plant = await Plant.findById('fern').select('name').lean();\nconsole.log(Object.keys(plant).sort().join(', '));\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "_id, name"
          ]
        },
        "partB": {
          "ask": "What does using a lean query change in a greenhouse application?",
          "options": [
            "It returns collection indexes in place of the matching plant documents.",
            "It returns plain objects without making hydrated Mongoose document instances.",
            "It returns cursor tokens instead of the matching plant document fields.",
            "It returns stored documents after applying pending schema field defaults."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, why the printed object has these keys.",
          "keyPoints": [
            "`Plant.create` saves the document with `name` and `height`.",
            "`select('name')` includes `name` and keeps `_id` by default.",
            "`height` is excluded by the inclusion projection.",
            "`lean` returns a plain object, and the keys are sorted before printing."
          ],
          "modelAnswer": "The program saves a plant with an `_id`, a `name`, and a `height`. The query uses `select('name')` to include `name`, while `_id` remains included by default. The inclusion projection leaves out `height` and the version key. The `lean` call returns a plain object, whose sorted keys print as `_id, name`."
        }
      },
      {
        "id": "mg-write-methods-l1-s2-q17",
        "topicId": "mg-write-methods",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst bikeSchema = new mongoose.Schema({ _id: String, distance: Number });\nconst Bike = mongoose.model('Bike', bikeSchema);\nawait Bike.create({ _id: 'red', distance: 18 });\nconst result = await Bike.updateOne({ _id: 'red' }, { $set: { distance: 25 } });\nconst bike = await Bike.findById('red');\nconsole.log(result.modifiedCount, bike.distance);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "1 25"
          ]
        },
        "partB": {
          "ask": "Which description fits saving a Mongoose document instance?",
          "options": [
            "It builds an aggregation pipeline to summarize the document collection.",
            "It establishes a new database connection for the document collection.",
            "It persists tracked document changes through the document save lifecycle.",
            "It returns a query cursor containing the document collection contents."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-populate-l1-s2-q18",
        "topicId": "mg-populate",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst guideSchema = new mongoose.Schema({ _id: String, name: String, language: String });\nconst Guide = mongoose.model('Guide', guideSchema);\nconst tourSchema = new mongoose.Schema({ _id: String, guide: { type: String, ref: 'Guide' } });\nconst Tour = mongoose.model('Tour', tourSchema);\nawait Guide.create({ _id: 'g1', name: 'Pine', language: 'English' });\nawait Tour.create({ _id: 't1', guide: 'g1' });\nconst tour = await Tour.findById('t1').populate({ path: 'guide', select: 'name' }).lean();\nconsole.log(Object.keys(tour.guide).sort().join(', '));\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "_id, name"
          ]
        },
        "partB": {
          "ask": "What does the reference setting on the tour guide field identify?",
          "options": [
            "It picks accounts permitted to edit related records in the database.",
            "It identifies query sorting rules used to display related database records.",
            "It identifies the schema default value copied into newly related records.",
            "It identifies the model used to resolve identifiers into related records."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-errors-l1-s2-q19",
        "topicId": "mg-errors",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst lockerSchema = new mongoose.Schema({ label: String });\nconst Locker = mongoose.model('Locker', lockerSchema);\ntry {\n  await Locker.findById('not-an-id');\n} catch (error) {\n  console.log(error.name);\n}\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "CastError"
          ]
        },
        "partB": {
          "ask": "What distinguishes a duplicate key error from schema validation?",
          "options": [
            "It comes from a database unique constraint rather than schema validators.",
            "It comes from a lost database connection rather than rejected field values.",
            "It comes from a document parsing failure rather than stored index entries.",
            "It comes from a missing collection rather than conflicting stored field values."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-in-express-api-l1-s2-q20",
        "topicId": "mg-in-express-api",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nimport express from 'express';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst entrySchema = new mongoose.Schema({ _id: String, title: String, internal: String });\nconst Entry = mongoose.model('Entry', entrySchema);\nconst app = express();\napp.use(express.json());\napp.post('/exhibits', async (req, res) => {\n  const entry = await Entry.create({ _id: 'e1', title: req.body.title, internal: 'staff' });\n  res.status(201).json({ id: entry._id, title: entry.title });\n});\nconst http = app.listen(0);\nawait new Promise(resolve => http.once('listening', resolve));\nconst response = await fetch('http://127.0.0.1:' + http.address().port + '/exhibits', {\n  method: 'POST', headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ title: 'Shells' })\n});\nconsole.log(response.status, Object.keys(await response.json()).sort().join(', '));\nawait new Promise((resolve, reject) => http.close(error => error ? reject(error) : resolve()));\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "201 id, title"
          ]
        },
        "partB": {
          "ask": "Why use an explicit response object in a museum API?",
          "options": [
            "It replaces request validation by accepting fields present in the public response.",
            "It grants database access by sharing connection settings with the browser.",
            "It defines a public field contract without exposing the full stored record.",
            "It creates database indexes by copying field names into the response body."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-atlas-security-l1-s2-q21",
        "topicId": "mg-atlas-security",
        "set": 2,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst connection = new URL('mongodb://127.0.0.1:' + server.instanceInfo.port + '/archive');\nconnection.username = 'catalog_reader';\nconnection.password = 'shelf secret';\nconst safe = new URL(connection);\nsafe.password = 'HIDDEN';\nconsole.log(safe.protocol, safe.username, safe.password, safe.pathname);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "mongodb: catalog_reader HIDDEN /archive"
          ]
        },
        "partB": {
          "ask": "What does least privilege mean for an archive database account?",
          "options": [
            "Grant roles for future admin tasks expected during routine database upkeep.",
            "Grant the permissions needed for the application tasks it must perform.",
            "Grant shared admin access to make the application simpler to deploy.",
            "Grant network access in place of checking database account credentials."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-documents-l1-s3-q01",
        "topicId": "mg-documents",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst visitors = db.collection('visitors');\nawait visitors.insertMany([\n  { _id: 1, name: 'Iris', phone: '555-0101' },\n  { _id: 2, name: 'Reed' },\n  { _id: 3, name: 'Fern', phone: null }\n]);\nconsole.log(await visitors.countDocuments({ phone: { $exists: true } }),\n  await visitors.countDocuments({ phone: { $exists: false } }));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "2 1"
          ]
        },
        "partB": {
          "ask": "What does a flexible document structure allow in a visitor collection?",
          "options": [
            "Documents store their field names in a separate lookup collection.",
            "Documents must share a column layout declared for the collection.",
            "Documents can carry different fields within their shared collection.",
            "Documents need separate collections for text and numeric field values."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-crud-l1-s3-q02",
        "topicId": "mg-crud",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst rentals = db.collection('rentals');\nawait rentals.insertMany([\n  { _id: 1, returned: true }, { _id: 2, returned: false },\n  { _id: 3, returned: true }, { _id: 4, returned: false }\n]);\nconst removed = await rentals.deleteMany({ returned: true });\nconsole.log(removed.deletedCount, await rentals.countDocuments({}));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "2 2"
          ]
        },
        "partB": {
          "ask": "What does a deletion filter describe in a rental collection?",
          "options": [
            "The conditions that identify rental documents eligible for removal.",
            "The order to use when processing rental documents during removal.",
            "The fields to retain when returning a rental document to a caller.",
            "The values to place in rental documents after the operation finishes."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-query-operators-l1-s3-q03",
        "topicId": "mg-query-operators",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst studios = db.collection('studios');\nawait studios.insertMany([\n  { _id: 1, name: 'Willow', address: { city: 'Pune' } },\n  { _id: 2, name: 'Cedar', address: { city: 'Delhi' } },\n  { _id: 3, name: 'Aspen', address: { city: 'Pune' } }\n]);\nconst found = await studios.find({ 'address.city': 'Pune' }).sort({ name: 1 }).toArray();\nconsole.log(found.map(studio => studio.name).join(' '));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "Aspen Willow"
          ]
        },
        "partB": {
          "ask": "What does a nested document represent in a studio record?",
          "options": [
            "A separate collection whose records share the parent record identifier.",
            "A stored query that retrieves matching records from another collection.",
            "A list of field names used to choose the parent document search index.",
            "A group of related fields stored together as a value inside the parent document."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-update-operators-l1-s3-q04",
        "topicId": "mg-update-operators",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst playlists = db.collection('playlists');\nawait playlists.insertOne({ _id: 1, tracks: ['intro'] });\nawait playlists.updateOne({ _id: 1 }, { $push: { tracks: 'intro' } });\nconsole.log(JSON.stringify((await playlists.findOne({ _id: 1 })).tracks));\nawait playlists.updateOne({ _id: 1 }, { $addToSet: { tracks: 'intro' } });\nconsole.log(JSON.stringify((await playlists.findOne({ _id: 1 })).tracks));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give the two JSON arrays on separate lines.",
          "accepted": [
            "[\"intro\",\"intro\"]\n[\"intro\",\"intro\"]"
          ]
        },
        "partB": {
          "ask": "What is an atomic update on a playlist document?",
          "options": [
            "An update that bundles separate playlist documents into a transaction.",
            "An update whose changes to one document take effect as one operation.",
            "An update that records a previous document for later recovery requests.",
            "An update that locks the collection while a listener reads its records."
          ],
          "correct": 1
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how the two updates change `tracks` and why the printed arrays match.",
          "keyPoints": [
            "`tracks` starts with one copy of the string.",
            "`$push` appends another copy.",
            "`$addToSet` finds the value already present.",
            "`$addToSet` leaves existing duplicates in place."
          ],
          "modelAnswer": "The playlist starts with one string in `tracks`. The `$push` update appends the same string, so the first array contains two copies. The `$addToSet` update sees that this value is already present and adds nothing. It does not remove existing duplicates, so the second array matches the first."
        }
      },
      {
        "id": "mg-projection-sort-l1-s3-q05",
        "topicId": "mg-projection-sort",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst racers = db.collection('racers');\nawait racers.insertMany([\n  { _id: 1, name: 'Robin', points: 50 }, { _id: 2, name: 'Lark', points: 10 },\n  { _id: 3, name: 'Finch', points: 40 }, { _id: 4, name: 'Swift', points: 20 },\n  { _id: 5, name: 'Wren', points: 30 }\n]);\nconst page = await racers.find({}).sort({ points: 1 }).skip(2).limit(2).toArray();\nconsole.log(page.map(racer => racer.name).join(' '));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "Wren Finch"
          ]
        },
        "partB": {
          "ask": "Why use a projection when fetching racer records?",
          "options": [
            "To define which document fields control the query matching rules.",
            "To choose which document fields the query returns to the caller.",
            "To specify which document fields receive updated numeric values.",
            "To declare which document fields belong in a collection index."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-embed-vs-reference-l1-s3-q06",
        "topicId": "mg-embed-vs-reference",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst lamps = db.collection('lamps');\nconst receipts = db.collection('receipts');\nawait lamps.insertOne({ _id: 1, price: 40 });\nconst lamp = await lamps.findOne({ _id: 1 });\nawait receipts.insertOne({ _id: 7, lampId: lamp._id, pricePaid: lamp.price });\nawait lamps.updateOne({ _id: 1 }, { $set: { price: 55 } });\nconsole.log((await receipts.findOne({ _id: 7 })).pricePaid,\n  (await lamps.findOne({ _id: 1 })).price);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "40 55"
          ]
        },
        "partB": {
          "ask": "Why might a receipt embed a price snapshot?",
          "options": [
            "It makes the receipt responsible for setting the catalog price.",
            "It lets a catalog index enforce price equality across receipts.",
            "It makes the receipt price a live reference to the catalog value.",
            "It preserves the purchase price for later receipt display and review."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-indexes-l1-s3-q07",
        "topicId": "mg-indexes",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst lockers = db.collection('lockers');\nawait lockers.insertMany([\n  { _id: 1, aisle: 'north' }, { _id: 2, aisle: 'south' }\n]);\nawait lockers.createIndex({ aisle: 1 });\nconst explanation = await lockers.find({ aisle: 'north' }).hint({ aisle: 1 }).explain('queryPlanner');\nconst winning = explanation.queryPlanner.winningPlan;\nconst plan = winning.queryPlan ?? winning;\nconsole.log(plan.inputStage.stage);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What index-reading stage name does this print? Give one line.",
          "accepted": [
            "IXSCAN"
          ]
        },
        "partB": {
          "ask": "What tradeoff comes with adding an index to the locker collection?",
          "options": [
            "It can speed up reads while adding storage and work during writes.",
            "It replaces schema validation while reducing the cost of writing records.",
            "It caches query results while increasing the cost of opening connections.",
            "It compresses documents while increasing the cost of reading fields."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-explain-l1-s3-q08",
        "topicId": "mg-explain",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst bins = db.collection('bins');\nawait bins.insertMany([\n  { _id: 1, zone: 'cool' }, { _id: 2, zone: 'dry' },\n  { _id: 3, zone: 'cool' }, { _id: 4, zone: 'dry' }\n]);\nawait bins.createIndex({ zone: 1 });\nconst report = await bins.find({ zone: 'cool' }).hint({ zone: 1 }).explain('executionStats');\nconsole.log(report.executionStats.totalDocsExamined, report.executionStats.nReturned);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "2 2"
          ]
        },
        "partB": {
          "ask": "What does `explain` help a developer investigate?",
          "options": [
            "The schema rules that reject proposed changes to stored bin records.",
            "The account permissions required to change stored records in a bin collection.",
            "The execution plan and actual work performed while processing a bin query.",
            "The application routes that send bin records back to a browser client."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-pagination-l1-s3-q09",
        "topicId": "mg-pagination",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst sketches = db.collection('sketches');\nawait sketches.insertMany([\n  { _id: 10, title: 'Hill' }, { _id: 20, title: 'River' },\n  { _id: 30, title: 'Bridge' }, { _id: 40, title: 'Garden' }\n]);\nconst lastSeen = 20;\nconst next = await sketches.find({ _id: { $gt: lastSeen } }).sort({ _id: 1 }).limit(2).toArray();\nconsole.log(next.map(sketch => sketch.title).join(' '));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "Bridge Garden"
          ]
        },
        "partB": {
          "ask": "What makes a useful ordering key for cursor pagination?",
          "options": [
            "A display label that visitors can edit while browsing the collection.",
            "A stable, uniquely ordered value that identifies a page boundary.",
            "A calculated score that changes when another visitor opens a record.",
            "A shared category value that groups several records under one label."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-aggregation-basics-l1-s3-q10",
        "topicId": "mg-aggregation-basics",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst crates = db.collection('crates');\nawait crates.insertMany([\n  { _id: 1, label: 'small', units: 3, weight: 4 },\n  { _id: 2, label: 'large', units: 5, weight: 6 }\n]);\nconst totals = await crates.aggregate([\n  { $project: { totalWeight: { $multiply: ['$units', '$weight'] } } },\n  { $sort: { _id: 1 } }\n]).toArray();\nconsole.log(totals.map(crate => crate.totalWeight).join(' '));\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "12 30"
          ]
        },
        "partB": {
          "ask": "How do stages in an aggregation pipeline relate to one another?",
          "options": [
            "A stage processes the documents supplied by the preceding pipeline step.",
            "A stage reads the original collection independently of preceding steps.",
            "A stage defines a collection index used by the following pipeline step.",
            "A stage saves its new results back into the original collection by default."
          ],
          "correct": 0
        },
        "partC": {
          "ask": "Explain step by step, in your own words, how `$project`, `$multiply`, and `$sort` produce the printed values.",
          "keyPoints": [
            "`$project` builds a computed field named `totalWeight`.",
            "`$multiply` multiplies `units` by `weight`.",
            "`_id` remains available for sorting.",
            "`$sort` orders the results before printing."
          ],
          "modelAnswer": "The pipeline reads the two crate documents. In `$project`, `$multiply` multiplies `units` by `weight` to make `totalWeight`, producing 12 and 30. The projection retains `_id` by default, and `$sort` uses it to order the results. The final line prints the two computed values with a space between them."
        }
      },
      {
        "id": "mg-lookup-facet-l1-s3-q11",
        "topicId": "mg-lookup-facet",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = new MongoClient(server.getUri());\nawait client.connect();\nconst db = client.db('practice');\nconst passes = db.collection('passes');\nawait passes.insertMany([\n  { _id: 1, paid: true }, { _id: 2, paid: false },\n  { _id: 3, paid: true }\n]);\nconst [summary] = await passes.aggregate([\n  { $facet: {\n    paid: [{ $match: { paid: true } }, { $count: 'count' }],\n    unpaid: [{ $match: { paid: false } }, { $count: 'count' }]\n  } }\n]).toArray();\nconsole.log(summary.paid[0].count, summary.unpaid[0].count);\nawait client.close();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "2 1"
          ]
        },
        "partB": {
          "ask": "What is the purpose of `$lookup` in a pass reporting pipeline?",
          "options": [
            "It combines several numeric fields into a total inside one pass record.",
            "It divides pass records into groups based on a selected grouping value.",
            "It joins related documents from a collection into an array field.",
            "It chooses which pass fields appear in the pipeline output documents."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-connecting-l1-s3-q12",
        "topicId": "mg-connecting",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nawait mongoose.disconnect();\ntry {\n  await mongoose.connect('mongodb://127.0.0.1:1/unavailable', {\n    serverSelectionTimeoutMS: 150\n  });\n} catch (error) {\n  console.log(error.name);\n}\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "MongooseServerSelectionError"
          ]
        },
        "partB": {
          "ask": "Why keep a database connection URI in an environment variable?",
          "options": [
            "It provides a shared database connection across separate Node processes.",
            "It converts a database connection string into an encrypted network route.",
            "It moves database connection configuration outside the application source code.",
            "It creates a local database instance when the application process starts."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-schemas-models-l1-s3-q13",
        "topicId": "mg-schemas-models",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst Bloom = mongoose.model('Bloom', new mongoose.Schema({\n  _id: Number, variety: String\n}, { timestamps: true }));\nconst bloom = await Bloom.create({ _id: 1, variety: 'daisy' });\nconsole.log(bloom.createdAt instanceof Date,\n  bloom.createdAt.getTime() === bloom.updatedAt.getTime());\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "true true"
          ]
        },
        "partB": {
          "ask": "What role does a Mongoose model play for a flower shop?",
          "options": [
            "It describes the HTTP request routes that accept new flower records from clients.",
            "It configures the network address used for the flower database connection.",
            "It represents a database index that arranges stored flower fields by value.",
            "It provides a schema-based interface for creating and querying shop documents."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-validation-l1-s3-q14",
        "topicId": "mg-validation",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst Parcel = mongoose.model('Parcel', new mongoose.Schema({\n  _id: Number, status: { type: String, enum: ['packed', 'sent'] }\n}));\ntry {\n  await Parcel.create({ _id: 1, status: 'lost' });\n} catch (error) {\n  console.log(error.errors.status.kind);\n}\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "enum"
          ]
        },
        "partB": {
          "ask": "What is the purpose of schema validation for parcel records?",
          "options": [
            "It arranges stored parcel records into the order used by query results.",
            "It checks document values against declared rules before a validated write.",
            "It chooses which parcel fields a query returns to the application caller.",
            "It links parcel records with matching documents from another collection."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-queries-l1-s3-q15",
        "topicId": "mg-queries",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst Trail = mongoose.model('Trail', new mongoose.Schema({\n  _id: Number, name: String\n}));\nawait Trail.create({ _id: 1, name: 'Meadow' });\nconst trail = await Trail.findById(1).lean();\nconsole.log(typeof trail.save);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "undefined"
          ]
        },
        "partB": {
          "ask": "What does `select` control in a Mongoose trail query?",
          "options": [
            "The document fields included in or excluded from the query result.",
            "The schema rules applied when saving a newly created trail document.",
            "The maximum number of trail documents included in a query result.",
            "The connection used to send the trail query to a database server."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-write-methods-l1-s3-q16",
        "topicId": "mg-write-methods",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst ClassRoom = mongoose.model('ClassRoom', new mongoose.Schema({\n  _id: Number, name: String\n}));\nawait ClassRoom.create({ _id: 1, name: 'Oak' });\nconst room = await ClassRoom.findByIdAndUpdate(1, { $set: { name: 'Elm' } });\nconsole.log(room.name);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "Oak"
          ]
        },
        "partB": {
          "ask": "How is document `save` commonly used in Mongoose?",
          "options": [
            "It opens a database connection before a query can read documents.",
            "It returns a query cursor that streams documents matching a filter value.",
            "It builds a schema definition from fields already stored in a collection.",
            "It persists changes made to a document instance held by the application."
          ],
          "correct": 3
        },
        "partC": {
          "ask": "Explain step by step, in your own words, what `findByIdAndUpdate` changes and why `room.name` has the printed value.",
          "keyPoints": [
            "The original `name` is the first string.",
            "`$set` changes the stored `name`.",
            "`new` is not enabled for this operation.",
            "`room` contains the document from before the update."
          ],
          "modelAnswer": "The program creates a classroom whose `name` is `Oak`. The `findByIdAndUpdate` call finds that document and changes its stored `name` to `Elm`. Because the call does not enable `new`, it returns the document as it was before the update. The returned `room.name` therefore prints `Oak`."
        }
      },
      {
        "id": "mg-populate-l1-s3-q17",
        "topicId": "mg-populate",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst Coach = mongoose.model('Coach', new mongoose.Schema({\n  _id: Number, name: String\n}));\nconst Session = mongoose.model('Session', new mongoose.Schema({\n  _id: Number, coach: { type: Number, ref: 'Coach' }\n}));\nawait Coach.create({ _id: 1, name: 'Maple' });\nawait Session.create({ _id: 9, coach: 1 });\nawait Coach.deleteOne({ _id: 1 });\nconst session = await Session.findById(9).populate('coach');\nconsole.log(session.coach);\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "null"
          ]
        },
        "partB": {
          "ask": "What does `ref` identify in a Mongoose relationship?",
          "options": [
            "The field used to order related documents when a query returns results.",
            "The database account permitted to modify documents in the relationship.",
            "The model used when resolving the stored identifier during a population query.",
            "The schema validator used to check required string fields on related documents."
          ],
          "correct": 2
        }
      },
      {
        "id": "mg-errors-l1-s3-q18",
        "topicId": "mg-errors",
        "set": 3,
        "environment": "node",
        "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst Exhibit = mongoose.model('Exhibit', new mongoose.Schema({\n  _id: Number, title: { type: String, required: true },\n  capacity: { type: Number, min: 1 }\n}));\ntry {\n  await Exhibit.create({ _id: 1, capacity: 0 });\n} catch (error) {\n  console.log(Object.keys(error.errors).sort().join(' '));\n}\nawait mongoose.disconnect();\nawait server.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "capacity title"
          ]
        },
        "partB": {
          "ask": "What distinguishes a `CastError` from a validation rule failure?",
          "options": [
            "It reports that a supplied field value could not convert to the schema type.",
            "It reports that the server could not finish processing a query in time.",
            "It reports that a unique index found an existing document with a duplicate key.",
            "It reports that a connection could not select a reachable database server."
          ],
          "correct": 0
        }
      },
      {
        "id": "mg-in-express-api-l1-s3-q19",
        "topicId": "mg-in-express-api",
        "set": 3,
        "environment": "node",
        "code": "import express from 'express';\nimport { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst database = await MongoMemoryServer.create();\nawait mongoose.connect(database.getUri());\nconst Member = mongoose.model('Member', new mongoose.Schema({\n  _id: Number, nickname: String, pin: { type: String, select: false }\n}));\nawait Member.create({ _id: 1, nickname: 'Otter', pin: '2468' });\nconst app = express();\napp.get('/member', async (req, res) => {\n  res.json(await Member.findById(1).lean());\n});\nconst server = app.listen(0);\nawait new Promise(resolve => server.on('listening', resolve));\nconst port = server.address().port;\nconst response = await fetch('http://127.0.0.1:' + port + '/member');\nconst body = await response.json();\nconsole.log(Object.hasOwn(body, 'pin'));\nawait new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));\nawait mongoose.disconnect();\nawait database.stop();",
        "partA": {
          "ask": "What does this print? Give one line exactly as printed.",
          "accepted": [
            "false"
          ]
        },
        "partB": {
          "ask": "Why explicitly choose public fields for an API response?",
          "options": [
            "It lets an API response grant database permissions to a client session.",
            "It helps control which stored details become visible to API clients.",
            "It lets a response definition enforce database uniqueness constraints.",
            "It lets response formatting replace checks on incoming request values."
          ],
          "correct": 1
        }
      },
      {
        "id": "mg-typescript-l1-s3-q20",
        "topicId": "mg-typescript",
        "set": 3,
        "environment": "typescript",
        "code": "import { Schema, type InferSchemaType } from 'mongoose';\nconst recipeSchema = new Schema({\n  title: { type: String, required: true }\n});\ntype Recipe = InferSchemaType<typeof recipeSchema>;\ntype RecipeTitle = Recipe['title'];",
        "check": "typeOf(\"RecipeTitle\")",
        "partA": {
          "ask": "What type does the compiler infer for `RecipeTitle`? Give the type name.",
          "accepted": [
            "string"
          ]
        },
        "partB": {
          "ask": "What does `HydratedDocument` describe in Mongoose TypeScript code?",
          "options": [
            "A response type describing serialized fields returned by an HTTP endpoint.",
            "A schema type describing database indexes and connection configuration.",
            "A query type representing the execution plan returned by a MongoDB server.",
            "A document type combining the declared fields with Mongoose document methods."
          ],
          "correct": 3
        }
      },
      {
        "id": "mg-testing-l1-s3-q21",
        "topicId": "mg-testing",
        "set": 3,
        "environment": "node",
        "code": "// Load database libraries in Node's own context for Jest compatibility.\nconst load = require('node:vm').runInThisContext('process.getBuiltinModule(\"module\").createRequire')(__filename);\nconst { MongoMemoryServer } = load('mongodb-memory-server');\nconst mongoose = load('mongoose');\nlet server;\nconst Badge = mongoose.model('Badge', new mongoose.Schema({\n  _id: Number, label: String\n}));\nbeforeAll(async () => {\n  server = await MongoMemoryServer.create();\n  await mongoose.connect(server.getUri());\n  await Badge.create({ _id: 1, label: 'First visit' });\n}, 30000);\nafterAll(async () => {\n  await mongoose.disconnect();\n  await server.stop();\n}, 30000);\ndescribe('museum badge storage', () => {\n  it('stores the seeded badge', async () => {\n    const badge = await Badge.findById(1);\n    expect(badge.label).toBe('First visit');\n  });\n});",
        "partA": {
          "ask": "What is the Jest summary line beginning with Tests:? Give that line without timing information.",
          "accepted": [
            "Tests: 1 passed, 1 total"
          ]
        },
        "partB": {
          "ask": "Why use a throwaway database for a badge storage test?",
          "options": [
            "It isolates test records from the records used by a running application.",
            "It avoids needing assertions when checking database writes from a test.",
            "It replaces database operations with preset return values inside the test.",
            "It shares the application database connection across separate test machines."
          ],
          "correct": 0
        }
      }
    ],
};
