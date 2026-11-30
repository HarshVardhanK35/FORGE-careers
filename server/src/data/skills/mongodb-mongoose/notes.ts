// The MongoDB and Mongoose topic notes (26 topics, in the order of data/roadmap.ts; MongoDB 8, the Node driver and Mongoose 9): 18 deep notes (6 of them extra deep, 4 with a "How to decide" section) and 8 light notes; 36 syntax forms.
// Written with Codex, then checked: every example was run twice against a throwaway in-memory MongoDB and printed exactly the text of its note, every syntax form was parsed, every link was opened and every fact was read against the MongoDB manual and the Mongoose 9 documentation. A correction is made here, in the data, with no change to the code.

import type { TopicNotes } from "../../content/types";

export const MONGODB_MONGOOSE_NOTES: TopicNotes[] = [
    {
      "topicId": "mg-documents",
      "summary": "MongoDB stores related values together as documents inside collections. BSON keeps useful types, while _id gives each document its own identity.",
      "syntax": [
        {
          "title": "A document with nested values",
          "language": "javascript",
          "code": "const document = {\n  _id: 1,\n  title: 'Notebook',\n  details: { color: 'blue' },\n  tags: ['paper', 'lined']\n};",
          "parts": [
            {
              "part": "_id: 1",
              "meaning": "Give this document a fixed identity within its collection."
            },
            {
              "part": "details: { color: 'blue' }",
              "meaning": "Keep related fields inside an embedded document."
            },
            {
              "part": "tags: ['paper', 'lined']",
              "meaning": "Keep several values in an array."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Start with one record",
          "points": [
            "A document is one JSON-like record, such as a product with a title and price. A field is one named value inside it.",
            "A collection groups documents, like a drawer holding related cards. A database groups collections, like a cabinet holding several drawers for different subjects.",
            "A flexible schema means documents in one collection can have different fields. Real applications usually keep similar records alike so reading them stays predictable.",
            "Choosing a database and collection in code does not immediately create stored data. The first insert creates an ordinary collection when it does not exist."
          ]
        },
        {
          "heading": "Values inside a document",
          "points": [
            "BSON is the binary format MongoDB uses to store documents. It supports extra types that ordinary JSON cannot describe directly without a special convention.",
            "ObjectId is a generated identifier type; Date stores a time value. Decimal128 stores decimal numbers, useful when binary floating-point rounding would be unsuitable.",
            "Int32 stores signed 32-bit whole numbers; Long stores signed 64-bit whole numbers. Binary stores raw bytes, such as a small piece of file data.",
            "The driver is a library that sends commands from JavaScript to MongoDB. Use its special types to preserve values that plain JSON cannot describe."
          ]
        },
        {
          "heading": "Identity and generated ids",
          "points": [
            "Every document needs an _id value unique within its collection. You can supply one, and the driver generates an ObjectId when you leave it out.",
            "An ObjectId contains 12 bytes: four timestamp bytes, five random bytes, and three counter bytes. Its usual text form has 24 hexadecimal characters.",
            "Hexadecimal writes numbers using digits zero through nine and letters a through f. ObjectId.getTimestamp() returns its creation time as a JavaScript Date.",
            "That time describes identifier creation, which may happen before insertion. Keep a separate date field when you need to record a business event precisely."
          ]
        },
        {
          "heading": "Shape and size",
          "points": [
            "An embedded document is a document stored inside another document. An array holds several values, including embedded documents, under one field name.",
            "Field names are strings and must not contain the null character. Prefer simple names without dots or leading dollar signs because special names have restrictions.",
            "A single BSON document must fit within 16 MiB, commonly called the 16 MB document limit. This includes nested documents and array contents.",
            "The examples put cards into the same drawer through collection.insertOne(). Fixed ids and selected facts keep printed results readable without showing generated identifiers."
          ]
        }
      ],
      "terms": [
        {
          "term": "document",
          "meaning": "A document is one record made of named fields and their values."
        },
        {
          "term": "collection",
          "meaning": "A collection groups related documents inside a database."
        },
        {
          "term": "database",
          "meaning": "A database groups named collections."
        },
        {
          "term": "BSON",
          "meaning": "BSON is the binary storage format that supports more value types than JSON."
        },
        {
          "term": "ObjectId",
          "meaning": "ObjectId is a 12-byte identifier type commonly used for _id."
        },
        {
          "term": "embedded document",
          "meaning": "An embedded document is a document stored within another document."
        }
      ],
      "examples": [
        {
          "title": "Store one card",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst collection = client.db('practice').collection('items');\nawait collection.insertOne({ _id: 1, title: 'Notebook' });\nconst item = await collection.findOne({ _id: 1 });\nconsole.log(item.title);\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the in-memory server, which stands in for real MongoDB running locally or on Atlas.",
            "Step 2: Import the driver connection helper and ObjectId type.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this server.",
            "Step 5: Choose the collection used by this example.",
            "Step 6: Insert one document with a fixed id, creating the collection on first insert.",
            "Step 7: Read the document whose id is 1.",
            "Step 8: Print the stored title rather than a generated identifier.",
            "Step 9: Close the driver connection so the process can finish.",
            "Step 10: Stop the temporary server and remove its stored data.",
            "Step 11: The output is Notebook."
          ],
          "output": "Notebook"
        },
        {
          "title": "Nested values and generated identity",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst collection = client.db('practice').collection('items');\nawait collection.insertOne({ title: 'Notebook', details: { color: 'blue' }, tags: ['paper', 'lined'] });\nconst item = await collection.findOne({});\nconsole.log(item.details.color, item.tags.length);\nconsole.log(item._id instanceof ObjectId, item._id.toHexString().length);\nconsole.log(item._id.getTimestamp() instanceof Date);\nconsole.log(!item._id.equals(new ObjectId()));\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper.",
            "Step 2: Import the driver connection helper and ObjectId type.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this server.",
            "Step 5: Choose the collection used by this example.",
            "Step 6: Insert an embedded document and an array, leaving _id for the driver to generate.",
            "Step 7: Read the only document in the collection.",
            "Step 8: Print the nested color and the number of array entries.",
            "Step 9: Confirm the generated type and its 24-character text length.",
            "Step 10: Confirm that its creation time is a Date without printing a changing time.",
            "Step 11: Compare two generated identifiers without printing their changing values.",
            "Step 12: Close the driver connection so the process can finish.",
            "Step 13: Stop the temporary server and remove its stored data.",
            "Step 14: The output lines are blue 2, true 24, true, and true."
          ],
          "output": "blue 2\ntrue 24\ntrue\ntrue"
        }
      ],
      "keyPoints": [
        "Documents contain named fields; collections group documents; databases group collections.",
        "BSON supports types that plain JSON lacks.",
        "Keep similar documents consistent even with a flexible schema.",
        "Each _id is unique within its collection.",
        "ObjectId uses 12 bytes and usually appears as 24 hexadecimal characters.",
        "One BSON document cannot exceed 16 MiB."
      ],
      "commonMistakes": [
        "Treating BSON as plain JSON overlooks its extra value types.",
        "Assuming every collection must contain identical fields confuses flexible storage with application rules.",
        "Treating an ObjectId timestamp as the exact insertion time can mislabel events."
      ],
      "links": [
        {
          "title": "Documents",
          "url": "https://www.mongodb.com/docs/manual/core/document/",
          "kind": "article",
          "language": "English",
          "why": "Shows document fields, nesting, names, and size rules together."
        }
      ]
    },
    {
      "topicId": "mg-crud",
      "summary": "CRUD means create, read, update, and delete. The driver provides methods for each action and reports what each write changed.",
      "syntax": [
        {
          "title": "Insert and read",
          "language": "javascript",
          "code": "await collection.insertOne({ _id: 1, stock: 3 });\nconst item = await collection.findOne({ _id: 1 });\nconst items = await collection.find({ stock: 3 }).toArray();",
          "parts": [
            {
              "part": "insertOne",
              "meaning": "Insert one document."
            },
            {
              "part": "findOne",
              "meaning": "Read one matching document or null."
            },
            {
              "part": "toArray()",
              "meaning": "Collect the matching documents into an array."
            }
          ]
        },
        {
          "title": "Change and delete",
          "language": "javascript",
          "code": "await collection.updateOne(\n  { _id: 1 },\n  { $set: { stock: 4 } }\n);\nawait collection.deleteOne({ _id: 1 });",
          "parts": [
            {
              "part": "{ _id: 1 }",
              "meaning": "Select the document with this identity."
            },
            {
              "part": "{ $set: { stock: 4 } }",
              "meaning": "Change stock while keeping other fields."
            },
            {
              "part": "deleteOne",
              "meaning": "Remove at most one matching document."
            }
          ]
        },
        {
          "title": "The shell form",
          "language": "javascript",
          "code": "db.items.find({ stock: 3 });\ndb.items.updateOne({ _id: 1 }, { $set: { stock: 4 } });",
          "parts": [
            {
              "part": "db.items",
              "meaning": "Choose the items collection in the current shell database."
            },
            {
              "part": "find({ stock: 3 })",
              "meaning": "Ask for documents whose stock equals 3."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Four everyday actions",
          "points": [
            "CRUD names four actions: create, read, update, and delete. Think of adding, checking, correcting, and removing cards from the collection drawer you already know.",
            "Use the Node.js driver to send these commands from JavaScript. Await its database calls before using their results or closing the connection.",
            "A filter is an object describing which documents should match. An empty filter, {}, matches everything, so check it carefully before changing or deleting records.",
            "The shell is an interactive place to send database commands. Its db.items.find({ stock: 3 }) resembles collection.find({ stock: 3 }) in driver code."
          ]
        },
        {
          "heading": "Create and read",
          "points": [
            "insertOne() adds one document and returns insertedId, its identifier. insertMany() accepts an array of documents and reports insertedCount, the number inserted successfully.",
            "findOne() returns one matching document, or null when nothing matches. Check that possibility before reading properties such as item.stock from its result.",
            "find() returns a cursor, an object that lets you read matching documents gradually. Calling toArray() collects its remaining results into a JavaScript array.",
            "An empty find() result becomes an empty array with toArray(). Large result sets can use much memory, so avoid collecting everything without a reason."
          ]
        },
        {
          "heading": "Change or replace",
          "points": [
            "An update document describes changes through an operator, a special instruction beginning with $. For example, $set assigns fields while keeping the others.",
            "updateOne() changes at most one matching document; updateMany() changes every match. Both take a filter first and the update document second in driver calls.",
            "matchedCount reports documents selected; modifiedCount reports documents actually changed. Setting a field to its existing value can match one document while changing none.",
            "When no document matches, updateOne() reports matchedCount 0. replaceOne() replaces the matching record except its unchanged _id, so omitted fields disappear."
          ]
        },
        {
          "heading": "Remove and count",
          "points": [
            "deleteOne() removes at most one match, while deleteMany() removes every match. Their deletedCount tells you how many documents were removed by that call.",
            "countDocuments(filter) counts matching documents accurately. estimatedDocumentCount() estimates the whole collection size from stored collection information and does not accept a document filter.",
            "Choose countDocuments() for a filtered count, such as available items. Choose estimatedDocumentCount() when a whole-collection estimate is enough for your particular screen.",
            "The second example corrects and removes cards from our drawer. Reading the returned counts helps distinguish an absent record from a successful change."
          ]
        }
      ],
      "terms": [
        {
          "term": "CRUD",
          "meaning": "CRUD stands for create, read, update, and delete."
        },
        {
          "term": "driver",
          "meaning": "A driver is a library that sends database commands from your program."
        },
        {
          "term": "filter",
          "meaning": "A filter is an object describing which documents an operation should select."
        },
        {
          "term": "cursor",
          "meaning": "A cursor lets your program read matching documents gradually."
        },
        {
          "term": "update document",
          "meaning": "An update document describes changes using update operators."
        },
        {
          "term": "operator",
          "meaning": "An operator is a special instruction such as $set in a database command."
        }
      ],
      "examples": [
        {
          "title": "Insert and read",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst collection = client.db('practice').collection('items');\nconst inserted = await collection.insertOne({ _id: 1, title: 'Notebook' });\nconsole.log(inserted.insertedId);\nconsole.log((await collection.findOne({ _id: 1 })).title);\nconsole.log(await collection.findOne({ _id: 99 }));\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the in-memory server, which stands in for real MongoDB running locally or on Atlas.",
            "Step 2: Import the driver connection helper and ObjectId type.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this server.",
            "Step 5: Choose the collection used by this example.",
            "Step 6: Insert one record and keep its write result.",
            "Step 7: Print the fixed id returned by insertOne.",
            "Step 8: Read the matching record and print its title.",
            "Step 9: Print null because the requested id is absent.",
            "Step 10: Close the driver connection so the process can finish.",
            "Step 11: Stop the temporary server and remove its stored data.",
            "Step 12: The output lines are 1, Notebook, and null."
          ],
          "output": "1\nNotebook\nnull"
        },
        {
          "title": "Check each write result",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst collection = client.db('practice').collection('items');\nconst inserted = await collection.insertMany([{ _id: 1, stock: 2 }, { _id: 2, stock: 0 }]);\nconsole.log(inserted.insertedCount);\nconst changed = await collection.updateOne({ _id: 1 }, { $set: { stock: 3 } });\nconsole.log(changed.matchedCount, changed.modifiedCount);\nconst unchanged = await collection.updateOne({ _id: 1 }, { $set: { stock: 3 } });\nconsole.log(unchanged.matchedCount, unchanged.modifiedCount);\nconsole.log((await collection.updateOne({ _id: 99 }, { $set: { stock: 3 } })).matchedCount);\nconsole.log((await collection.updateMany({}, { $set: { reviewed: true } })).modifiedCount);\nawait collection.replaceOne({ _id: 2 }, { stock: 1 });\nconsole.log(JSON.stringify(await collection.find({}).sort({ _id: 1 }).toArray()));\nconsole.log(await collection.countDocuments({ reviewed: true }), await collection.estimatedDocumentCount());\nconsole.log((await collection.deleteOne({ _id: 1 })).deletedCount);\nconsole.log((await collection.deleteMany({})).deletedCount);\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper.",
            "Step 2: Import the driver connection helper and ObjectId type.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this server.",
            "Step 5: Choose the collection used by this example.",
            "Step 6: Insert two records so later operations have known matches.",
            "Step 7: Print how many records insertMany added.",
            "Step 8: Change one matching record while preserving its other fields.",
            "Step 9: Print the numbers selected and actually changed.",
            "Step 10: Assign the same value again to show a match without a change.",
            "Step 11: Print the different matched and modified counts.",
            "Step 12: Show that updating an absent id matches zero records.",
            "Step 13: Change both records through the empty filter and print the count.",
            "Step 14: Replace record 2, removing reviewed while preserving its id.",
            "Step 15: Collect and print the records in fixed id order.",
            "Step 16: Print the filtered count and the whole-collection estimate.",
            "Step 17: Delete one known record and print its deletion count.",
            "Step 18: Delete the remaining record and print its deletion count.",
            "Step 19: Close the driver connection so the process can finish.",
            "Step 20: Stop the temporary server and remove its stored data.",
            "Step 21: The output shows two inserts, write counts, sorted records, counts 1 2, and two deletion counts of 1."
          ],
          "output": "2\n1 1\n1 0\n0\n2\n[{\"_id\":1,\"stock\":3,\"reviewed\":true},{\"_id\":2,\"stock\":1}]\n1 2\n1\n1"
        }
      ],
      "keyPoints": [
        "findOne returns null when nothing matches; find plus toArray returns an empty array.",
        "find returns a cursor rather than a completed array.",
        "matchedCount and modifiedCount can differ.",
        "replaceOne removes omitted fields while preserving _id.",
        "An empty filter matches every document.",
        "countDocuments accepts a filter; estimatedDocumentCount estimates the whole collection."
      ],
      "commonMistakes": [
        "Reading a property from a null findOne result throws an error.",
        "Using deleteMany({}) accidentally removes all documents in the collection.",
        "Assuming modifiedCount 0 always means no match ignores unchanged values."
      ],
      "links": [
        {
          "title": "Find Documents",
          "url": "https://www.mongodb.com/docs/drivers/node/current/crud/query/retrieve/",
          "kind": "article",
          "language": "English",
          "why": "Introduces the driver read methods with small examples."
        }
      ]
    },
    {
      "topicId": "mg-query-operators",
      "summary": "Query operators express conditions beyond simple equality. They help select documents by ranges, alternatives, nested values, and array contents.",
      "syntax": [
        {
          "title": "Ranges and alternatives",
          "language": "javascript",
          "code": "const filter = {\n  price: { $gte: 10, $lt: 50 },\n  $or: [{ available: true }, { category: 'paper' }]\n};\nconst items = await collection.find(filter).toArray();",
          "parts": [
            {
              "part": "$gte: 10",
              "meaning": "Accept a price of at least 10."
            },
            {
              "part": "$lt: 50",
              "meaning": "Accept a price below 50."
            },
            {
              "part": "$or: [{ available: true }, { category: 'paper' }]",
              "meaning": "Accept either listed condition alongside the price range."
            }
          ]
        },
        {
          "title": "Require one array element",
          "language": "javascript",
          "code": "const filter = {\n  'address.city': 'Pune',\n  scores: { $elemMatch: { $gt: 80, $lt: 90 } }\n};",
          "parts": [
            {
              "part": "'address.city'",
              "meaning": "Read city inside the address document."
            },
            {
              "part": "$elemMatch",
              "meaning": "Require one array element to satisfy every enclosed condition."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Build a clear question",
          "points": [
            "Think of a filter as a shopping checklist: each condition narrows the acceptable cards. Query operators describe those conditions without changing any stored document.",
            "Plain equality uses { price: 10 }; $eq states the same comparison explicitly. $ne means not equal and can also select documents missing that field.",
            "$gt and $gte mean greater than and greater than or equal. $lt and $lte mean less than and less than or equal, respectively.",
            "$in accepts any value from a supplied list, while $nin rejects those values. $nin also matches documents where the tested field is missing."
          ]
        },
        {
          "heading": "Combine conditions",
          "points": [
            "Several fields in one filter use implicit AND: every condition must pass. This means { available: true, price: 10 } requires both values together.",
            "$and explicitly requires every listed condition; $or requires at least one. $nor requires every listed condition to fail, so none may match the document.",
            "$not reverses a condition on one field, including matches for missing fields. It wraps an operator expression rather than replacing the whole filter object.",
            "Dot notation means writing a nested field path with dots, such as address.city. Quote that path in JavaScript so it becomes one object key."
          ]
        },
        {
          "heading": "Missing values and text",
          "points": [
            "$exists tests whether a field is present; true includes fields holding null. False selects documents where that field has no stored entry at all.",
            "$type tests the stored BSON type, such as string or date. This helps distinguish a missing value from a value stored with an unexpected type.",
            "A null equality query matches both explicit null values and missing fields. Use $type: 10 when you specifically need the BSON null value.",
            "$regex matches text using a regular expression, a pattern describing acceptable characters. For example, /^note/i selects strings starting with note, ignoring letter case."
          ]
        },
        {
          "heading": "Array conditions need care",
          "points": [
            "A scalar value in an array filter matches when any element equals it. For example, { tags: \"paper\" } can match tags containing several strings.",
            "$all requires every listed value somewhere in the array. $size requires an exact array length, so $size: 2 asks for exactly two entries.",
            "$elemMatch requires one array element to satisfy all enclosed conditions. Without it, separate elements can satisfy separate range conditions on the same array field.",
            "The checklist example uses scores [70, 95]: $gt: 80 and $lt: 90 can match different elements. Adding $elemMatch rejects that misleading match."
          ]
        }
      ],
      "terms": [
        {
          "term": "implicit AND",
          "meaning": "Implicit AND means every field condition in the same filter must pass."
        },
        {
          "term": "dot notation",
          "meaning": "Dot notation uses a dotted path to address a value inside a nested structure."
        },
        {
          "term": "$exists",
          "meaning": "$exists checks whether a field is stored in a document."
        },
        {
          "term": "$type",
          "meaning": "$type selects values by their BSON type."
        },
        {
          "term": "$elemMatch",
          "meaning": "$elemMatch requires one array element to satisfy all enclosed conditions."
        },
        {
          "term": "regular expression",
          "meaning": "A regular expression is a pattern describing text to match."
        }
      ],
      "examples": [
        {
          "title": "A price checklist",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst collection = client.db('practice').collection('items');\nawait collection.insertMany([{ _id: 1, price: 8 }, { _id: 2, price: 15 }, { _id: 3, price: 30 }]);\nconst items = await collection.find({ price: { $gte: 10, $lt: 20 } }).sort({ _id: 1 }).toArray();\nconsole.log(items.map(item => item._id).join(\",\"));\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the in-memory server, which stands in for real MongoDB running locally or on Atlas.",
            "Step 2: Import the driver connection helper and ObjectId type.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this server.",
            "Step 5: Choose the collection used by this example.",
            "Step 6: Insert three prices for a range query.",
            "Step 7: Require the price to meet both range boundaries and fix result order.",
            "Step 8: Print only the ids that satisfy the checklist.",
            "Step 9: Close the driver connection so the process can finish.",
            "Step 10: Stop the temporary server and remove its stored data.",
            "Step 11: The output is 2."
          ],
          "output": "2"
        },
        {
          "title": "Two elements are not one match",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst collection = client.db('practice').collection('items');\nawait collection.insertMany([{ _id: 1, scores: [70, 95], address: { city: 'Pune' }, note: null }, { _id: 2, scores: [85], address: { city: 'Pune' } }]);\nconst loose = await collection.find({ scores: { $gt: 80, $lt: 90 } }).sort({ _id: 1 }).toArray();\nconsole.log(loose.map(item => item._id).join(','));\nconst strict = await collection.find({ 'address.city': 'Pune', scores: { $elemMatch: { $gt: 80, $lt: 90 } } }).sort({ _id: 1 }).toArray();\nconsole.log(strict.map(item => item._id).join(','));\nconsole.log(await collection.countDocuments({ note: null }));\nconsole.log(await collection.countDocuments({ note: { $exists: true } }));\nconsole.log(await collection.countDocuments({ note: { $type: 10 } }));\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper.",
            "Step 2: Import the driver connection helper and ObjectId type.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this server.",
            "Step 5: Choose the collection used by this example.",
            "Step 6: Store one misleading score array, one genuine match, and two different note states.",
            "Step 7: Allow different array elements to meet the two range conditions.",
            "Step 8: Print both ids to expose the loose range match.",
            "Step 9: Require the nested city and one score strictly between 80 and 90.",
            "Step 10: Print the id whose single score meets both boundaries.",
            "Step 11: Show that null equality counts both null and missing note fields.",
            "Step 12: Count only records storing a note field, including explicit null.",
            "Step 13: Count only records whose note value has BSON null type.",
            "Step 14: Close the driver connection so the process can finish.",
            "Step 15: Stop the temporary server and remove its stored data.",
            "Step 16: The output lines are 1,2; 2; 2; 1; and 1, each on its own line."
          ],
          "output": "1,2\n2\n2\n1\n1"
        }
      ],
      "keyPoints": [
        "Equality is the default, and several field conditions use implicit AND.",
        "$in accepts listed values; $nin also matches missing fields.",
        "Quote dotted paths when querying nested fields.",
        "Null equality matches explicit null and missing fields.",
        "Use $elemMatch when several conditions must hold for the same array element."
      ],
      "commonMistakes": [
        "Assuming two array range conditions always describe one element can return unwanted records.",
        "Using { note: null } to find only explicit null values also includes missing fields.",
        "Repeating the same object key overwrites an earlier condition in JavaScript."
      ],
      "links": [
        {
          "title": "Query Predicates",
          "url": "https://www.mongodb.com/docs/manual/reference/mql/query-predicates/",
          "kind": "article",
          "language": "English",
          "why": "Groups comparison, logical, and array operators with short descriptions."
        }
      ]
    },
    {
      "topicId": "mg-update-operators",
      "summary": "Update operators change selected fields or array entries while preserving the rest of a document. Atomic changes such as $inc avoid lost counter updates.",
      "syntax": [
        {
          "title": "Change fields and create when absent",
          "language": "javascript",
          "code": "await collection.updateOne(\n  { _id: 'counter' },\n  { $inc: { visits: 1 }, $setOnInsert: { label: 'Visits' } },\n  { upsert: true }\n);",
          "parts": [
            {
              "part": "{ _id: 'counter' }",
              "meaning": "Find the counter by its fixed identity."
            },
            {
              "part": "$inc: { visits: 1 }",
              "meaning": "Add one to the stored number."
            },
            {
              "part": "$setOnInsert: { label: 'Visits' }",
              "meaning": "Set the label only when this operation creates the document."
            },
            {
              "part": "upsert: true",
              "meaning": "Insert a document if the filter matches none."
            }
          ]
        },
        {
          "title": "Keep the highest scores",
          "language": "javascript",
          "code": "await collection.updateOne(\n  { _id: 1 },\n  { $push: { scores: { $each: [8, 9], $sort: -1, $slice: 3 } } }\n);",
          "parts": [
            {
              "part": "$each: [8, 9]",
              "meaning": "Add two separate array entries."
            },
            {
              "part": "$sort: -1",
              "meaning": "Order scores from largest to smallest."
            },
            {
              "part": "$slice: 3",
              "meaning": "Keep the first three entries after sorting."
            }
          ]
        },
        {
          "title": "Update selected array entries",
          "language": "javascript",
          "code": "await collection.updateOne(\n  { _id: 1 },\n  { $set: { 'lines.$[line].packed': true } },\n  { arrayFilters: [{ 'line.quantity': { $gte: 2 } }] }\n);",
          "parts": [
            {
              "part": "'lines.$[line].packed'",
              "meaning": "Change packed on every line selected by the array filter."
            },
            {
              "part": "arrayFilters: [{ 'line.quantity': { $gte: 2 } }]",
              "meaning": "Select array entries whose quantity is at least two."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Change a few fields",
          "points": [
            "Imagine correcting one box on a paper form without rewriting the whole page. Update operators let you change chosen fields while preserving unrelated stored values.",
            "With $set, a missing target field is created as part of the change. $unset removes a field; its supplied value does not become stored data.",
            "Use dotted paths with $set to change one nested field while preserving its siblings. Assigning the whole embedded document replaces that embedded value instead.",
            "For an ordinary update document, the driver refuses updateOne() without operators. Use replaceOne() when you intend to replace all fields except the existing _id."
          ]
        },
        {
          "heading": "Work with numbers and names",
          "points": [
            "$inc adds an amount to a number; a negative amount subtracts. It creates a missing field with that amount, but cannot increment a null value.",
            "$mul multiplies a numeric field by the supplied amount. It can express changes such as doubling a stored quantity without first reading it into JavaScript.",
            "$min changes a field only when the proposed value is smaller. $max changes it only when the proposed value is larger than the current value.",
            "$rename moves a field value to a different field name. Check the target name carefully because an existing target field can be replaced by this change."
          ]
        },
        {
          "heading": "Add and trim array entries",
          "points": [
            "$push appends a value to an array, including a duplicate value. It creates a missing array but fails when the existing field is not an array.",
            "$each is an array modifier that supplies several separate values to $push or $addToSet. Without it, pushing an array adds one nested array entry.",
            "$sort inside $push orders the resulting array, and $slice keeps only a selected portion. Positive slices keep the beginning; negative slices keep the end.",
            "$addToSet adds a value only when an equal value is absent. It prevents new duplicates from that operation but does not remove duplicates already stored."
          ]
        },
        {
          "heading": "Remove or target array entries",
          "points": [
            "$pull removes every array element matching its condition. $pop removes one element: -1 chooses the first, while 1 chooses the last element in the array.",
            "The positional operator $ stands for the first array element matched by the document filter. Include the array condition in that filter to identify the element.",
            "The filtered positional operator $[line] stands for each array element passing a named condition. The arrayFilters option supplies those conditions separately from the document filter.",
            "The document filter chooses records, while arrayFilters chooses entries inside those records. In the second example, only lines with quantity at least two become packed."
          ]
        },
        {
          "heading": "Insert only when needed",
          "points": [
            "An upsert updates a match or inserts a document when nothing matches. Enable it with upsert: true; ordinary updates do not insert missing records automatically.",
            "$setOnInsert supplies starting values, such as an initial status or category, only during the insert part of an upsert. Existing documents keep their original values for those fields on later matching updates, even when you supply different insertion defaults.",
            "For a simple equality filter, the inserted document includes those equality fields alongside the update results. Use a stable _id to identify the intended record.",
            "Read upsertedCount and upsertedId to detect insertion from the result. matchedCount describes existing matches, so an inserting upsert reports zero existing documents matched."
          ]
        },
        {
          "heading": "Avoid lost updates",
          "points": [
            "An atomic update changes one document, including all fields named in that update, as a single indivisible operation. With updateMany(), each document changes atomically, but the complete group does not change together.",
            "Reading a counter, adding one in JavaScript, and saving the number uses separate operations. Two requests can read zero and both save one, losing an increment.",
            "$inc performs the addition against the stored value within the update. Two successful increments each add their amount, so both requests contribute to the final counter.",
            "The third example deliberately makes both reads finish before either write, reproducing the bug reliably. It then resets the counter and fixes both requests with $inc."
          ]
        }
      ],
      "terms": [
        {
          "term": "array modifier",
          "meaning": "An array modifier changes how an array update adds, orders, or keeps entries."
        },
        {
          "term": "positional operator",
          "meaning": "The positional operator $ targets the first array element matched by the document filter."
        },
        {
          "term": "filtered positional operator",
          "meaning": "A filtered positional operator targets every array element passing a named array filter."
        },
        {
          "term": "arrayFilters",
          "meaning": "The arrayFilters option supplies conditions for named array elements in an update."
        },
        {
          "term": "upsert",
          "meaning": "An upsert updates a match or inserts a document if none matches."
        },
        {
          "term": "atomic update",
          "meaning": "An atomic update completes all changes to one document as one indivisible operation."
        }
      ],
      "examples": [
        {
          "title": "Increase one counter",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst collection = client.db('practice').collection('items');\nawait collection.insertOne({ _id: 1, visits: 0 });\nawait collection.updateOne({ _id: 1 }, { $inc: { visits: 1 } });\nconsole.log((await collection.findOne({ _id: 1 })).visits);\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the in-memory server, which stands in for real MongoDB running locally or on Atlas.",
            "Step 2: Import the driver connection helper and ObjectId type.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this server.",
            "Step 5: Choose the collection used by this example.",
            "Step 6: Start with a counter at zero.",
            "Step 7: Ask MongoDB to add one directly to the stored value.",
            "Step 8: Read and print the updated counter.",
            "Step 9: Close the driver connection so the process can finish.",
            "Step 10: Stop the temporary server and remove its stored data.",
            "Step 11: The output is 1."
          ],
          "output": "1"
        },
        {
          "title": "Create an order and update its arrays",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst collection = client.db('practice').collection('items');\nconst created = await collection.updateOne({ _id: 'order1' }, { $setOnInsert: { status: 'new', scores: [3], tags: ['paper'], lines: [{ quantity: 1, packed: false }, { quantity: 2, packed: false }] } }, { upsert: true });\nconsole.log(created.upsertedCount, created.upsertedId);\nawait collection.updateOne({ _id: 'order1' }, { $setOnInsert: { status: 'reset' }, $push: { scores: { $each: [8, 5], $sort: -1, $slice: 2 } } }, { upsert: true });\nawait collection.updateOne({ _id: 'order1' }, { $addToSet: { tags: { $each: ['paper', 'lined'] } } });\nawait collection.updateOne({ _id: 'order1' }, { $pull: { tags: 'paper' } });\nawait collection.updateOne({ _id: 'order1' }, { $set: { 'lines.$[line].packed': true } }, { arrayFilters: [{ 'line.quantity': { $gte: 2 } }] });\nconst item = await collection.findOne({ _id: 'order1' });\nconsole.log(item.status, JSON.stringify(item.scores), JSON.stringify(item.tags));\nconsole.log(item.lines.map(line => line.packed).join(','));\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper.",
            "Step 2: Import the driver connection helper and ObjectId type.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this server.",
            "Step 5: Choose the collection used by this example.",
            "Step 6: Create the missing record with initial fields through an upsert.",
            "Step 7: Print the insertion count and the fixed inserted id.",
            "Step 8: Preserve the existing status while adding, sorting, and trimming scores.",
            "Step 9: Add only the missing tag instead of duplicating paper.",
            "Step 10: Remove every paper entry from tags.",
            "Step 11: Set packed only on lines passing the quantity condition.",
            "Step 12: Read the completed order for a compact result.",
            "Step 13: Print the preserved status and the updated arrays.",
            "Step 14: Print packing flags in the stored array order.",
            "Step 15: Close the driver connection so the process can finish.",
            "Step 16: Stop the temporary server and remove its stored data.",
            "Step 17: The output lines are 1 order1, new [8,5] [\"lined\"], and false,true."
          ],
          "output": "1 order1\nnew [8,5] [\"lined\"]\nfalse,true"
        },
        {
          "title": "Lose an increment, then fix it",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst collection = client.db('practice').collection('items');\nawait collection.insertOne({ _id: 1, visits: 0 });\nconst [first, second] = await Promise.all([collection.findOne({ _id: 1 }), collection.findOne({ _id: 1 })]);\nawait collection.updateOne({ _id: 1 }, { $set: { visits: first.visits + 1 } });\nawait collection.updateOne({ _id: 1 }, { $set: { visits: second.visits + 1 } });\nconsole.log('bug', (await collection.findOne({ _id: 1 })).visits);\nawait collection.updateOne({ _id: 1 }, { $set: { visits: 0 } });\nawait Promise.all([collection.updateOne({ _id: 1 }, { $inc: { visits: 1 } }), collection.updateOne({ _id: 1 }, { $inc: { visits: 1 } })]);\nconsole.log('fixed', (await collection.findOne({ _id: 1 })).visits);\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper.",
            "Step 2: Import the driver connection helper and ObjectId type.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this server.",
            "Step 5: Choose the collection used by this example.",
            "Step 6: Create the shared counter used by two simulated requests.",
            "Step 7: Finish both reads before either write so both requests hold zero.",
            "Step 8: The first request saves a value computed from its old read.",
            "Step 9: The second request overwrites with the same value, losing one increment.",
            "Step 10: Print the incorrect final counter after two intended increments.",
            "Step 11: Reset the counter so the corrected version starts from the same state.",
            "Step 12: Run both increments inside MongoDB so each adds to the current stored value.",
            "Step 13: Print the correct counter after both atomic increments.",
            "Step 14: Close the driver connection so the process can finish.",
            "Step 15: Stop the temporary server and remove its stored data.",
            "Step 16: The output lines are bug 1 and fixed 2."
          ],
          "output": "bug 1\nfixed 2"
        }
      ],
      "keyPoints": [
        "Use update operators for partial changes and replaceOne for whole-record replacement.",
        "$inc changes a stored number without a separate read.",
        "$push allows duplicates; $addToSet prevents adding existing values.",
        "$each adds separate entries; $sort orders them; $slice trims them.",
        "arrayFilters chooses array entries inside documents selected by the main filter.",
        "upsert inserts when no match exists; $setOnInsert runs only on insertion."
      ],
      "commonMistakes": [
        "Reading a counter and writing a computed replacement can lose updates from another request.",
        "Using $addToSet does not clean up duplicates already stored.",
        "Setting an entire embedded document can remove sibling fields you meant to keep.",
        "Passing a plain replacement document to updateOne is refused by the driver."
      ],
      "links": [
        {
          "title": "Update Operators",
          "url": "https://www.mongodb.com/docs/manual/reference/mql/update/",
          "kind": "article",
          "language": "English",
          "why": "Lists field and array changes with links to small examples."
        }
      ]
    },
    {
      "topicId": "mg-projection-sort",
      "summary": "Projection chooses returned fields, while sort, skip, and limit choose an ordered page of documents. A unique tie-breaker keeps equal sort values in a predictable order.",
      "syntax": [
        {
          "title": "Driver result page",
          "language": "javascript",
          "code": "const items = await collection.find({ available: true })\n  .sort({ price: 1, _id: 1 })\n  .skip(10)\n  .limit(5)\n  .project({ title: 1, price: 1, _id: 0 })\n  .toArray();",
          "parts": [
            {
              "part": ".sort({ price: 1, _id: 1 })",
              "meaning": "Order by increasing price, then increasing id for equal prices."
            },
            {
              "part": ".skip(10)",
              "meaning": "Discard the first ten matching documents in sorted order."
            },
            {
              "part": ".limit(5)",
              "meaning": "Return at most five documents after skipping."
            },
            {
              "part": ".project({ title: 1, price: 1, _id: 0 })",
              "meaning": "Return title and price while hiding _id."
            }
          ]
        },
        {
          "title": "Shell result page",
          "language": "javascript",
          "code": "db.items.find({ available: true }, { title: 1, price: 1, _id: 0 })\n  .sort({ price: 1, _id: 1 })\n  .skip(10)\n  .limit(5);",
          "parts": [
            {
              "part": "{ title: 1, price: 1, _id: 0 }",
              "meaning": "Pass the projection as the shell find method's second argument."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Choose fields to carry home",
          "points": [
            "Projection means choosing which fields a read returns. Think of copying selected columns from a paper list instead of carrying every detail back home.",
            "An inclusion projection uses 1 for fields to keep; other ordinary fields stay out. For example, { title: 1 } returns title along with _id.",
            "An exclusion projection uses 0 for fields to hide; other fields remain. For example, { internalNote: 0 } keeps everything except internalNote in each returned record.",
            "Do not mix inclusion and exclusion for ordinary fields in one projection. The _id field is the exception: { title: 1, _id: 0 } is valid."
          ]
        },
        {
          "heading": "Put results in order",
          "points": [
            "sort() orders matching documents by chosen fields. Use 1 for ascending order, from smaller to larger, and -1 for descending order, from larger to smaller.",
            "Several sort fields are checked from left to right. With { price: 1, _id: 1 }, equal prices are ordered by their different _id values.",
            "A tie-breaker is an extra field that decides order when earlier values are equal. A unique _id works because two matching documents cannot share it.",
            "Without a tie-breaker, equal sort values can appear in different relative orders. This can move records between pages even when the requested sort seems clear."
          ]
        },
        {
          "heading": "Take a page",
          "points": [
            "limit(n) caps the number of returned documents at n; fewer may match. Use a positive page size, because limit(0) means no limit rather than zero results.",
            "skip(n) discards the first n matching documents in sorted order. Page one normally skips zero, while page two skips one full page of matching records.",
            "For page numbers starting at one, calculate the offset as (page - 1) * pageSize. Offset means the number of earlier records to pass over.",
            "Large skips require passing over many earlier results and can become expensive. Also, inserted or deleted records can shift later pages between separate requests."
          ]
        },
        {
          "heading": "Build the chain before reading",
          "points": [
            "For these operations, think in this order: filter, sort, skip, limit, then projection. MongoDB may optimize execution while preserving the requested result and field choices.",
            "In the driver, chain sort(), skip(), limit(), and project() onto find() before calling toArray(). Those choices belong to the cursor that will supply your results.",
            "The shell accepts projection as the second argument to find(), then offers similar sort(), skip(), and limit() methods. Keep the same explicit ordering fields.",
            "The examples copy selected columns from our paper list through project(). Their sorts include _id, so the printed page stays predictable for the fixed stored data."
          ]
        }
      ],
      "terms": [
        {
          "term": "projection",
          "meaning": "Projection chooses which fields appear in returned documents."
        },
        {
          "term": "inclusion projection",
          "meaning": "An inclusion projection names the fields to keep."
        },
        {
          "term": "exclusion projection",
          "meaning": "An exclusion projection names the fields to hide."
        },
        {
          "term": "tie-breaker",
          "meaning": "A tie-breaker decides order when earlier sort fields have equal values."
        },
        {
          "term": "offset",
          "meaning": "An offset is the number of earlier results skipped before a page begins."
        }
      ],
      "examples": [
        {
          "title": "Return only titles in order",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst collection = client.db('practice').collection('items');\nawait collection.insertMany([{ _id: 2, title: 'Zipper', cost: 8 }, { _id: 1, title: 'Notebook', cost: 5 }]);\nconst items = await collection.find({}).sort({ _id: 1 }).project({ title: 1, _id: 0 }).toArray();\nconsole.log(JSON.stringify(items));\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the in-memory server, which stands in for real MongoDB running locally or on Atlas.",
            "Step 2: Import the driver connection helper and ObjectId type.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this server.",
            "Step 5: Choose the collection used by this example.",
            "Step 6: Store two records in an order different from the requested output.",
            "Step 7: Sort by unique id and return only titles, excluding the usual _id field.",
            "Step 8: Print the projected records in the fixed sort order.",
            "Step 9: Close the driver connection so the process can finish.",
            "Step 10: Stop the temporary server and remove its stored data.",
            "Step 11: The output is [{\"title\":\"Notebook\"},{\"title\":\"Zipper\"}]."
          ],
          "output": "[{\"title\":\"Notebook\"},{\"title\":\"Zipper\"}]"
        },
        {
          "title": "Page through equal prices",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient, ObjectId } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst collection = client.db('practice').collection('items');\nawait collection.insertMany([{ _id: 3, title: 'Folder', price: 10, internalNote: 'stored' }, { _id: 1, title: 'Notebook', price: 10, internalNote: 'stored' }, { _id: 4, title: 'Case', price: 20, internalNote: 'stored' }, { _id: 2, title: 'Pad', price: 10, internalNote: 'stored' }]);\nconst page = 2;\nconst pageSize = 2;\nconst offset = (page - 1) * pageSize;\nconst items = await collection.find({}).sort({ price: 1, _id: 1 }).skip(offset).limit(pageSize).project({ title: 1, price: 1, _id: 0 }).toArray();\nconsole.log(JSON.stringify(items));\nconst hidden = await collection.find({ _id: 1 }).sort({ _id: 1 }).project({ internalNote: 0 }).toArray();\nconsole.log(hidden[0]._id, Object.hasOwn(hidden[0], 'internalNote'));\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper.",
            "Step 2: Import the driver connection helper and ObjectId type.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this server.",
            "Step 5: Choose the collection used by this example.",
            "Step 6: Insert equal prices with ids deliberately out of order.",
            "Step 7: Choose the second page using page numbers starting at one.",
            "Step 8: Choose two records per page.",
            "Step 9: Calculate how many earlier sorted records to skip.",
            "Step 10: Resolve equal prices by id, skip the first page, and return only public fields.",
            "Step 11: Print the second page in its fixed price and id order.",
            "Step 12: Use an exclusion projection to hide only internalNote while retaining other fields.",
            "Step 13: Confirm that exclusion keeps _id while removing internalNote.",
            "Step 14: Close the driver connection so the process can finish.",
            "Step 15: Stop the temporary server and remove its stored data.",
            "Step 16: The output is the Folder and Case page, followed by 1 false."
          ],
          "output": "[{\"title\":\"Folder\",\"price\":10},{\"title\":\"Case\",\"price\":20}]\n1 false"
        }
      ],
      "keyPoints": [
        "Include fields with 1 or exclude them with 0.",
        "_id appears by default and may be excluded from an inclusion projection.",
        "Sort by a unique tie-breaker when earlier sort values can repeat.",
        "Think filter, sort, skip, limit, then projection.",
        "Set cursor options before collecting results.",
        "A fixed sort does not prevent page shifts caused by changing data."
      ],
      "commonMistakes": [
        "Mixing title: 1 and internalNote: 0 in one ordinary projection is invalid.",
        "Sorting only by a repeated price leaves ties without a fixed order.",
        "Calling limit(0) does not request an empty page.",
        "Assuming large offsets cost the same as small ones overlooks skipped results."
      ],
      "links": [
        {
          "title": "Specify Documents to Return",
          "url": "https://www.mongodb.com/docs/drivers/node/current/crud/query/specify-documents-to-return/",
          "kind": "article",
          "language": "English",
          "why": "Explains sort, limit, and skip using short driver examples."
        }
      ]
    },
    {
      "topicId": "mg-embed-vs-reference",
      "summary": "Embedding keeps related data inside one document. References link separate documents when data needs its own life.",
      "explanation": [
        {
          "heading": "Keep related things together",
          "points": [
            "Think of an order as an envelope holding its receipt and item list. Keeping those pieces together makes the whole order easy to fetch.",
            "Embedding puts related data inside one document, such as an order with a lines array. Each line belongs directly to that particular order.",
            "Referencing stores another document's _id, such as customerId inside an order. The customer stays in a separate collection and can serve many orders.",
            "Start with the questions your code asks most often during checkout, order history, and customer editing. Draw sample documents for each read before choosing where related details should live."
          ]
        },
        {
          "heading": "What a read needs",
          "points": [
            "An embedded order returns its lines in one read without another request for each purchased item. In the first example, lines behaves like the item list inside our envelope, ready whenever the order is opened.",
            "A referenced customer usually needs a second read after the order read. A join combines related documents and can fetch both through one database request.",
            "One database request does not mean one cheap lookup inside the server. Joining separate collections still adds work compared with reading an embedded field.",
            "Store data together when it is usually read together and stays reasonably small. Fetching unrelated details wastes space in each response and extra work."
          ]
        },
        {
          "heading": "What a write needs",
          "points": [
            "An atomic write finishes as one indivisible change. MongoDB gives this guarantee when one update changes multiple fields inside a single document together.",
            "Separate documents often need separate writes to keep related values aligned. A failure between those writes can leave only part of the intended change.",
            "A transaction groups several writes so they all succeed or none takes effect. It adds coordination, so first check whether one document fits naturally.",
            "References avoid editing every order when a customer changes their current address. Update the customer document once, then later reads can fetch that value."
          ]
        },
        {
          "heading": "Growth and copied values",
          "points": [
            "MongoDB limits each BSON document to 16 MiB, often called 16 MB, or 16,777,216 bytes. BSON is the stored document format, including fields and their values.",
            "An unbounded array has no practical upper size limit in your design. Comments can keep arriving for years, making a post increasingly expensive to handle.",
            "Duplicated data means the same fact appears in several places. Copies become stale when the original changes but those copies keep the earlier value.",
            "A snapshot is an intentional copy of a past value. An old order should often keep its purchased product name and price after catalog edits."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "For one-to-few, where one parent has few children, embed a small, bounded set. Read together suggests embedding; data that changes alone usually suggests a separate referenced document.",
            "One-to-many means one parent with many children; reference growing children or embed a bounded summary. Many-to-many means several matches on both sides; use references.",
            "Ask whether many parents share the same current fact. Reference that fact when one change should become visible everywhere without repairing many copied values.",
            "An interview sentence is: I embed bounded data read together and reference shared, independently changing, or endlessly growing data. Confirm that choice against actual reads."
          ]
        },
        {
          "heading": "Fix growing comments",
          "points": [
            "The third example deliberately adds comments inside a post to expose the shape problem. Two comments demonstrate the pattern without approaching the storage limit.",
            "The fix moves comments into their own collection and keeps postId on each comment. Query only the comments needed instead of carrying every comment around.",
            "Removing the original array after copying avoids keeping two competing sources. Real data moves also need a plan for writes arriving during the move.",
            "References do not automatically enforce that the target exists or remove children when a parent disappears. Your code must handle missing targets and decide whether deleting a post also removes its comments or keeps them separately."
          ]
        }
      ],
      "terms": [
        {
          "term": "embedding",
          "meaning": "Embedding stores related values inside the same document."
        },
        {
          "term": "reference",
          "meaning": "A reference stores the identity of a separate related document."
        },
        {
          "term": "atomic write",
          "meaning": "An atomic write takes effect as one indivisible change."
        },
        {
          "term": "transaction",
          "meaning": "A transaction makes several changes succeed or fail together."
        },
        {
          "term": "snapshot",
          "meaning": "A snapshot preserves a value as it was at a particular moment."
        },
        {
          "term": "unbounded array",
          "meaning": "An unbounded array can keep growing without a planned size cap."
        }
      ],
      "examples": [
        {
          "title": "Order lines in one document",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst orders = db.collection('orders');\nawait orders.insertOne({ _id: 1, lines: [{ name: 'Pen', qty: 2 }] });\nconst order = await orders.findOne({ _id: 1 });\nconsole.log(order.lines[0].name, order.lines[0].qty);\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the helper for an in-memory server, which stands in for real MongoDB on Atlas or locally.",
            "Step 2: Import the driver to send database commands.",
            "Step 3: Start an in-memory server that stands in for real MongoDB, either Atlas or a local server.",
            "Step 4: Connect the driver to this temporary server.",
            "Step 5: Select the database used by this example.",
            "Step 6: Choose the orders collection for an embedded order.",
            "Step 7: Store the small item list inside its order.",
            "Step 8: Read the order and its lines together.",
            "Step 9: Print the embedded product name and quantity.",
            "Step 10: Close the driver connection so no connection remains open.",
            "Step 11: Stop the temporary server so the program ends.",
            "Step 12: The output is \"Pen 2\"."
          ],
          "output": "Pen 2"
        },
        {
          "title": "Shared customer and historical name",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst customers = db.collection('customers');\nconst orders = db.collection('orders');\nawait customers.insertOne({ _id: 1, name: 'Customer A' });\nawait orders.insertOne({ _id: 10, customerId: 1, customerNameAtPurchase: 'Customer A' });\nawait customers.updateOne({ _id: 1 }, { $set: { name: 'Customer A Updated' } });\nconst order = await orders.findOne({ _id: 10 });\nconst customer = await customers.findOne({ _id: order.customerId });\nconsole.log(customer.name);\nconsole.log(order.customerNameAtPurchase);\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper for an isolated database.",
            "Step 2: Import the driver to send database commands.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this temporary server.",
            "Step 5: Select the database used by this example.",
            "Step 6: Choose the collection holding shared customer details.",
            "Step 7: Choose the collection holding purchase snapshots.",
            "Step 8: Store one current customer name.",
            "Step 9: Store both a reference and an intentional historical copy.",
            "Step 10: Change the shared current name without rewriting the order.",
            "Step 11: Read the order to get its customer reference.",
            "Step 12: Use a second read to follow that reference.",
            "Step 13: Print the customer name as it is now.",
            "Step 14: Print the snapshot that correctly keeps the earlier name.",
            "Step 15: Close the driver connection so no connection remains open.",
            "Step 16: Stop the temporary server so the program ends.",
            "Step 17: The output is \"Customer A Updated\\nCustomer A\"."
          ],
          "output": "Customer A Updated\nCustomer A"
        },
        {
          "title": "Bug: comments grow inside a post",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst posts = db.collection('posts');\nconst comments = db.collection('comments');\nawait posts.insertOne({ _id: 1, comments: [] });\nawait posts.updateOne({ _id: 1 }, { $push: { comments: { $each: [{ _id: 11, text: 'First' }, { _id: 12, text: 'Next' }] } } });\nconst post = await posts.findOne({ _id: 1 });\nconsole.log('embedded', post.comments.length);\nawait comments.insertMany(post.comments.map(comment => ({ ...comment, postId: post._id })));\nawait posts.updateOne({ _id: 1 }, { $unset: { comments: 1 } });\nconst rows = await comments.find({ postId: 1 }).sort({ _id: 1 }).toArray();\nconsole.log('separate', rows.map(row => row.text).join(','));\nconsole.log('array removed', !Object.hasOwn(await posts.findOne({ _id: 1 }), 'comments'));\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper for an isolated database.",
            "Step 2: Import the driver to send database commands.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this temporary server.",
            "Step 5: Select the database used by this example.",
            "Step 6: Choose the collection whose embedded array would keep growing.",
            "Step 7: Choose a separate collection for the repaired design.",
            "Step 8: Create the document with the problematic array shape.",
            "Step 9: Demonstrate repeated comments accumulating inside one post.",
            "Step 10: Read the embedded comments before moving them.",
            "Step 11: Print the small demonstration count of embedded comments.",
            "Step 12: Copy each comment into its own document with a post reference.",
            "Step 13: Remove the growing array after the example copy succeeds.",
            "Step 14: Fetch this post's comments separately in a fixed order.",
            "Step 15: Print the comments from the repaired design.",
            "Step 16: Confirm that the original growing array is gone.",
            "Step 17: Close the driver connection so no connection remains open.",
            "Step 18: Stop the temporary server so the program ends.",
            "Step 19: The output is \"embedded 2\\nseparate First,Next\\narray removed true\"."
          ],
          "output": "embedded 2\nseparate First,Next\narray removed true"
        }
      ],
      "keyPoints": [
        "Embed small related data that is read together.",
        "Reference shared, independently changing, or growing data.",
        "One document update is atomic.",
        "The document size limit is 16 MiB.",
        "Historical snapshots can stay unchanged on purpose.",
        "References require code to handle missing targets."
      ],
      "commonMistakes": [
        "Putting every comment into an array that has no growth limit.",
        "Refreshing historical purchase prices whenever the current catalog changes.",
        "Assuming a stored customerId guarantees that the customer exists."
      ],
      "links": [
        {
          "title": "Best Practices for Data Modeling in MongoDB",
          "url": "https://www.mongodb.com/docs/manual/data-modeling/best-practices/",
          "kind": "article",
          "language": "English",
          "why": "Shows how document relationships follow real reading and writing needs."
        }
      ]
    },
    {
      "topicId": "mg-modelling-patterns",
      "summary": "Choose where related records live by their size and how you read them. Small groups can stay together; growing groups need separate records.",
      "explanation": [
        {
          "heading": "Start with the size",
          "points": [
            "Think of a folder holding a few notes, with a separate cabinet for thousands. One-to-few relationships fit small embedded arrays.",
            "One-to-many means one parent has many children. Store postId on each comment, so new comments do not enlarge the post.",
            "One-to-squillions means the children can grow enormously, such as events. Keep the parent id on each child and index that field.",
            "Many-to-many means both sides have several partners. Use bounded id arrays on one or both sides, or separate records holding both ids."
          ]
        },
        {
          "heading": "Keep copies manageable",
          "points": [
            "A linking collection stores relationships as documents. Choose it when each link also needs information such as a joining date or role.",
            "The subset pattern embeds only recent children while keeping complete history separately. The example keeps one recent comment beside its post.",
            "The computed pattern stores a count or total beside its source data. Use $inc for each change, and handle repeated requests carefully.",
            "Two-way references store links on both sides. Every addition and deletion must maintain both copies; separate writes can leave inconsistent links."
          ]
        }
      ],
      "terms": [
        {
          "term": "one-to-many",
          "meaning": "One parent has several child records."
        },
        {
          "term": "linking collection",
          "meaning": "Separate documents store both ends of a relationship and any details about it."
        },
        {
          "term": "subset pattern",
          "meaning": "A parent stores a small useful selection while complete data lives separately."
        },
        {
          "term": "computed pattern",
          "meaning": "A stored count or total saves repeated calculation."
        }
      ],
      "examples": [
        {
          "title": "Keep one recent comment",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('notes');\nconst posts = db.collection('posts');\nawait posts.insertOne({ _id: 1, recent: [], commentCount: 0 });\nconst comment = { _id: 1, postId: 1, text: 'Helpful' };\nawait db.collection('comments').insertOne(comment);\nawait posts.updateOne({ _id: 1 }, { $push: { recent: { $each: [comment], $slice: -1 } }, $inc: { commentCount: 1 } });\nconst post = await posts.findOne({ _id: 1 });\nconsole.log(post.commentCount, post.recent[0].text);\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the helper whose in-memory server stands in for real MongoDB, either Atlas or a local server.",
            "Step 2: Import the driver.",
            "Step 3: Start the temporary server.",
            "Step 4: Connect to the temporary database.",
            "Step 5: Choose the database for the related collections.",
            "Step 6: Keep post summaries in their own collection.",
            "Step 7: Start with an empty subset and count.",
            "Step 8: Put the parent reference on the child.",
            "Step 9: Store the complete child in the separate cabinet.",
            "Step 10: Keep one recent child and increase the summary in one parent update.",
            "Step 11: Read the folder containing its small subset.",
            "Step 12: Print the count and recent comment text.",
            "Step 13: Close the connection.",
            "Step 14: Stop the temporary server."
          ],
          "output": "1 Helpful"
        }
      ],
      "keyPoints": [
        "Bound embedded arrays.",
        "Reference growing children from the child side.",
        "Store relationship details in a linking collection.",
        "Maintain copied summaries and links on every write."
      ],
      "commonMistakes": [
        "Growing an embedded array without a bound can hit the document size limit.",
        "Assuming the child insert and parent update succeed together can leave a wrong count.",
        "Keeping ids on both sides without updating both creates stale links."
      ],
      "links": [
        {
          "title": "Data Modeling in MongoDB",
          "url": "https://www.mongodb.com/docs/manual/data-modeling/",
          "kind": "article",
          "language": "English",
          "why": "Explains relationships using small document examples."
        }
      ]
    },
    {
      "topicId": "mg-mongo-vs-sql",
      "summary": "MongoDB stores documents; SQL databases usually organize records into related tables. Choose based on your data, queries and integrity needs.",
      "explanation": [
        {
          "heading": "Two ways to organize records",
          "points": [
            "Documents resemble folders containing related details. SQL tables resemble spreadsheets with rows for records and defined columns for their fields.",
            "A join combines related records while reading. SQL commonly uses joins; MongoDB often embeds related data, although $lookup can combine collections.",
            "Flexible shapes still need rules through Mongoose validation or a database JSON Schema validator. SQL columns usually declare a shared structure upfront.",
            "Foreign keys enforce valid links in SQL; MongoDB references lack that enforcement. SQL broadly supports transactions, while MongoDB models often avoid multi-document transactions."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Choose documents for nested details read together, changing content, catalogues or events. The example stores an order with its lines in one folder.",
            "Choose SQL for many relationships, reports across entities, strict integrity or complex money records. MongoDB supports multi-document transactions when those guarantees are needed.",
            "Consider growth separately: replica sets keep database copies for availability, while sharding divides data across machines. Neither feature chooses your model for you.",
            "An honest interview answer is: neither is better; data shape and queries decide. Start with your common reads and required relationship guarantees."
          ]
        }
      ],
      "terms": [
        {
          "term": "join",
          "meaning": "A join combines related records during a read."
        },
        {
          "term": "foreign key",
          "meaning": "A foreign key is a relationship rule that checks a referenced record exists."
        },
        {
          "term": "replica set",
          "meaning": "A replica set maintains database copies for availability."
        },
        {
          "term": "sharding",
          "meaning": "Sharding divides data across machines."
        }
      ],
      "examples": [
        {
          "title": "One order in two shapes",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst orders = client.db('notes').collection('orders');\nawait orders.insertOne({ _id: 1, lines: [{ item: 'Pen', quantity: 2 }] });\nconst document = await orders.findOne({ _id: 1 });\nconst orderRows = [{ id: 1 }];\nconst lineRows = [{ orderId: 1, item: 'Pen', quantity: 2 }];\nconsole.log(JSON.stringify(document));\nconsole.log(JSON.stringify(orderRows));\nconsole.log(JSON.stringify(lineRows));\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper.",
            "Step 2: Import the driver.",
            "Step 3: Start the temporary server.",
            "Step 4: Connect to the temporary database.",
            "Step 5: Choose the collection for the nested shape.",
            "Step 6: Keep related order details in one document.",
            "Step 7: Read the complete order together.",
            "Step 8: Represent order rows using an ordinary array, without running SQL.",
            "Step 9: Represent related rows with a field connecting them to the order.",
            "Step 10: Print the nested document.",
            "Step 11: Print the separate order rows.",
            "Step 12: Print the separate line rows.",
            "Step 13: Close the connection.",
            "Step 14: Stop the temporary server."
          ],
          "output": "{\"_id\":1,\"lines\":[{\"item\":\"Pen\",\"quantity\":2}]}\n[{\"id\":1}]\n[{\"orderId\":1,\"item\":\"Pen\",\"quantity\":2}]"
        }
      ],
      "keyPoints": [
        "Documents suit related details read together.",
        "Flexible schemas still need validation.",
        "MongoDB does not enforce foreign keys.",
        "Both database styles support transactions.",
        "Let queries and integrity needs guide the choice."
      ],
      "commonMistakes": [
        "Choosing a database only because its record shape resembles JavaScript ignores query needs.",
        "Assuming flexible documents need no validation lets inconsistent data accumulate.",
        "Expecting MongoDB to reject broken references leaves relationship checks missing."
      ],
      "links": [
        {
          "title": "Data Modeling in MongoDB",
          "url": "https://www.mongodb.com/docs/manual/data-modeling/",
          "kind": "article",
          "language": "English",
          "why": "Compares document design with relational tables."
        }
      ]
    },
    {
      "topicId": "mg-indexes",
      "summary": "An index helps MongoDB find matching documents without checking the whole collection. Each extra index also makes writes do more work.",
      "syntax": [
        {
          "title": "Single and unique indexes",
          "language": "javascript",
          "code": "await users.createIndex({ age: 1 });\nawait users.createIndex({ email: 1 }, { unique: true });",
          "parts": [
            {
              "part": "age: 1",
              "meaning": "Store age keys in ascending order."
            },
            {
              "part": "email: 1",
              "meaning": "Use email as the indexed field."
            },
            {
              "part": "unique: true",
              "meaning": "Reject duplicate indexed values."
            }
          ]
        },
        {
          "title": "Equality, sort, then range",
          "language": "javascript",
          "code": "await orders.createIndex({ status: 1, rank: -1, total: 1 });\nconst rows = await orders.find({ status: 'paid', total: { $gt: 20 } })\n  .sort({ rank: -1 }).toArray();",
          "parts": [
            {
              "part": "status: 1",
              "meaning": "Put the exact-match field first."
            },
            {
              "part": "rank: -1",
              "meaning": "Store rank in descending order to support the requested sort."
            },
            {
              "part": "total: 1",
              "meaning": "Put the range field after the sort field."
            },
            {
              "part": "$gt: 20",
              "meaning": "Keep totals greater than twenty."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A shortcut beside the documents",
          "points": [
            "An index is a sorted structure stored beside a collection. Like the index at the back of a book, it points toward matching content.",
            "A collection scan, shown as COLLSCAN, checks documents across the collection. This is reasonable for tiny data but grows costly as the collection grows.",
            "An index scan, shown as IXSCAN, walks relevant index entries. MongoDB may then fetch matching documents because an index does not always contain every requested field.",
            "Ordinary collections receive a unique _id index automatically. This helps exact identity lookups, but it does not automatically speed searches on unrelated fields like email."
          ]
        },
        {
          "heading": "Create a useful index",
          "points": [
            "createIndex asks MongoDB to build an index for selected fields. The value 1 means ascending order, while -1 means descending order for that field.",
            "A single-field index uses one field, such as age. It can be scanned in either direction, so both ascending and descending sorts can benefit.",
            "The first example creates a unique index, which prevents repeated indexed values. A duplicate insert fails with error code 11000 even when the _id differs.",
            "A unique compound index prevents repeated combinations, rather than making each field unique separately. Existing duplicate values must be resolved before that index can build."
          ]
        },
        {
          "heading": "Several fields in a useful order",
          "points": [
            "A compound index uses two or more fields together. Its entries are ordered by the first field, then the next within matching first-field values.",
            "A prefix is the starting part of an index. For { status: 1, rank: -1 }, status is a prefix, while rank alone is not.",
            "The prefix rule means starting fields determine which queries the index supports efficiently. Skipping the first field can require examining far more index entries.",
            "Sort directions matter across compound fields. An index can support its full order or the full reverse, subject to equality constraints on preceding fields."
          ]
        },
        {
          "heading": "Use the ESR guideline",
          "points": [
            "ESR means equality, sort, range: exact matches first, requested ordering next, and interval tests last. Equality narrows the ordered entries to a useful section.",
            "A range test asks for values above, below, or between boundaries. In the second example, total greater than twenty is the range condition being tested.",
            "The second example places status first, rank next, and total last. Like a book index, it narrows the location before reading the matching entries.",
            "ESR is a starting guideline, rather than a universal best answer. A highly selective range can justify testing equality-range-sort when reducing scanned entries matters more."
          ]
        },
        {
          "heading": "Check evidence before adding more",
          "points": [
            "explain with executionStats describes how a query ran. Documents examined counts inspected documents; it differs from both returned documents and the number of index keys inspected.",
            "An execution plan describes the server's chosen steps. IXSCAN may sit inside a FETCH step, so inspect nested stages rather than assuming one fixed shape.",
            "A missing index can feel harmless with ten rows and become costly with a million. The bug example shows growing inspection counts, then an indexed fix.",
            "A hint forces a particular index for a query. Use it carefully for demonstrations or diagnosis; normally let MongoDB choose among the available plans."
          ]
        },
        {
          "heading": "Pay for only useful indexes",
          "points": [
            "Each maintained index uses memory and disk space. Inserts and deletes update index entries, and changing an indexed value also updates its corresponding stored entry.",
            "Sparse indexes omit missing fields; partial indexes cover selected documents; TTL (time to live) indexes expire documents; text indexes support word searches. Each serves a specific need, so choose one only after identifying the actual query or retention requirement.",
            "TTL expiry uses a date field to decide which documents should go. Cleanup happens in the background, so expiry is not an exact timer.",
            "Choose indexes from frequent filters and sorts, then inspect their plans. Recheck after meaningful data growth, since a good plan for ten rows may change."
          ]
        }
      ],
      "terms": [
        {
          "term": "index",
          "meaning": "An index is an ordered lookup structure beside a collection."
        },
        {
          "term": "collection scan",
          "meaning": "A collection scan examines documents across the collection."
        },
        {
          "term": "index scan",
          "meaning": "An index scan walks entries in an index."
        },
        {
          "term": "compound index",
          "meaning": "A compound index orders entries using several fields together."
        },
        {
          "term": "prefix",
          "meaning": "A prefix is the starting sequence of fields in an index."
        },
        {
          "term": "unique index",
          "meaning": "A unique index rejects repeated indexed values or combinations."
        }
      ],
      "examples": [
        {
          "title": "A duplicate email fails",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst users = db.collection('users');\nawait users.createIndex({ email: 1 }, { unique: true });\nawait users.insertOne({ _id: 1, email: 'a@example.test' });\ntry { await users.insertOne({ _id: 2, email: 'a@example.test' }); }\ncatch (error) { console.log(error.code); }\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper for an isolated database.",
            "Step 2: Import the driver to send database commands.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this temporary server.",
            "Step 5: Select the database used by this example.",
            "Step 6: Choose the collection whose emails must stay unique.",
            "Step 7: Build the email index with a uniqueness rule.",
            "Step 8: Insert the first use of this email.",
            "Step 9: Attempt a second document with the same indexed value.",
            "Step 10: Print the duplicate-key error code from the rejected insert.",
            "Step 11: Close the driver connection so no connection remains open.",
            "Step 12: Stop the temporary server so the program ends.",
            "Step 13: The output is \"11000\"."
          ],
          "output": "11000"
        },
        {
          "title": "Compound index for an ordered search",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst orders = db.collection('orders');\nawait orders.insertMany([{ _id: 1, status: 'paid', rank: 2, total: 30 }, { _id: 2, status: 'paid', rank: 1, total: 50 }, { _id: 3, status: 'open', rank: 3, total: 90 }]);\nawait orders.createIndex({ status: 1, rank: -1, total: 1 });\nconst rows = await orders.find({ status: 'paid', total: { $gt: 20 } }).sort({ rank: -1 }).toArray();\nconsole.log(rows.map(row => row._id).join(','));\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper for an isolated database.",
            "Step 2: Import the driver to send database commands.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this temporary server.",
            "Step 5: Select the database used by this example.",
            "Step 6: Choose the collection for the equality, sort, and range query.",
            "Step 7: Store fixed orders with distinct ranks for deterministic sorting.",
            "Step 8: Put equality first, descending order next, and range last.",
            "Step 9: Read paid orders above the threshold in the indexed order.",
            "Step 10: Print the matching identities in descending rank order.",
            "Step 11: Close the driver connection so no connection remains open.",
            "Step 12: Stop the temporary server so the program ends.",
            "Step 13: The output is \"1,2\"."
          ],
          "output": "1,2"
        },
        {
          "title": "Bug: an unindexed search grows expensive",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst items = db.collection('items');\nconst inspect = async () => {\n  const plan = await items.find({ code: 7 }).explain('executionStats');\n  const stages = JSON.stringify(plan.executionStats.executionStages);\n  console.log(stages.includes('IXSCAN') ? 'IXSCAN' : 'COLLSCAN', plan.executionStats.totalDocsExamined);\n};\nawait items.insertMany(Array.from({ length: 10 }, (_, i) => ({ _id: i, code: i })));\nawait inspect();\nawait items.insertMany(Array.from({ length: 990 }, (_, i) => ({ _id: i + 10, code: i + 10 })));\nawait inspect();\nawait items.createIndex({ code: 1 });\nawait inspect();\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper for an isolated database.",
            "Step 2: Import the driver to send database commands.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this temporary server.",
            "Step 5: Select the database used by this example.",
            "Step 6: Choose the collection that initially has no code index.",
            "Step 7: Define a helper to inspect the actual execution stages.",
            "Step 8: Run the search and request actual document inspection counts.",
            "Step 9: Read nested execution stages without depending on their outer wrapper.",
            "Step 10: Print only the scan type and examined-document count.",
            "Step 11: Finish the inspection helper.",
            "Step 12: Start with ten distinct codes, including the searched value.",
            "Step 13: Observe the small collection scan before growth.",
            "Step 14: Grow the collection to one thousand documents without changing the query.",
            "Step 15: Observe that the same missing index now costs many more document checks.",
            "Step 16: Fix the access path by indexing the searched field.",
            "Step 17: Confirm the indexed search examines only the matching document.",
            "Step 18: Close the driver connection so no connection remains open.",
            "Step 19: Stop the temporary server so the program ends.",
            "Step 20: The output is \"COLLSCAN 10\\nCOLLSCAN 1000\\nIXSCAN 1\"."
          ],
          "output": "COLLSCAN 10\nCOLLSCAN 1000\nIXSCAN 1"
        }
      ],
      "keyPoints": [
        "The default _id index does not cover every search field.",
        "Compound index field order and prefixes matter.",
        "ESR puts equality before sort before range as a starting guideline.",
        "Unique indexes reject duplicate keys with code 11000.",
        "Index maintenance costs writes, memory, and disk.",
        "Use explain to inspect scans and examined-document counts."
      ],
      "commonMistakes": [
        "Indexing every field without checking query needs or write costs.",
        "Assuming a compound index works equally well in any field order.",
        "Treating IXSCAN as proof that a query examines very little data."
      ],
      "links": [
        {
          "title": "Indexes",
          "url": "https://www.mongodb.com/docs/manual/indexes/",
          "kind": "article",
          "language": "English",
          "why": "Introduces lookup speed and the cost of keeping indexes."
        }
      ]
    },
    {
      "topicId": "mg-explain",
      "summary": "Explain shows how MongoDB plans a query and how much work it performs. Use it to find wasted scanning or sorting.",
      "syntax": [
        {
          "title": "Inspect a filtered and sorted query",
          "language": "javascript",
          "code": "const report = await collection.find({ score: { $gte: 20 } })\n  .sort({ score: 1 }).explain('executionStats');",
          "parts": [
            {
              "part": "$gte: 20",
              "meaning": "Include scores of at least twenty."
            },
            {
              "part": "explain('executionStats')",
              "meaning": "Run the query and report its execution work."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Read the work report",
          "points": [
            "Imagine checking a library search log instead of guessing why finding a book feels slow. Explain exposes the database steps behind your query.",
            "explain('queryPlanner') shows the chosen approach without reporting full execution counts. explain('executionStats') executes the winning plan and reports its work.",
            "The winning plan is the chosen sequence of stages. COLLSCAN reads collection documents; IXSCAN reads index entries; FETCH retrieves documents after index scanning.",
            "A blocking SORT stage orders results separately because the chosen index access does not supply that order. Small results can still make this inexpensive."
          ]
        },
        {
          "heading": "Compare and improve",
          "points": [
            "totalDocsExamined counts inspected documents; totalKeysExamined counts inspected index entries. nReturned counts results, so compare all three instead of trusting index use alone.",
            "Aim for examined counts near returned counts, allowing for covered queries that inspect no documents. Large gaps suggest reading many records unnecessarily.",
            "Add an index or reorder its fields to match filtering and sorting. Project fewer fields and limit results; then explain again using representative data.",
            "The profiler records database operations; Atlas Performance Advisor suggests indexes from observed slow queries. The example checks the library log before and after indexing."
          ]
        }
      ],
      "terms": [
        {
          "term": "winning plan",
          "meaning": "The winning plan is the sequence of steps chosen for a query."
        },
        {
          "term": "stage",
          "meaning": "A stage is one step within a query plan."
        },
        {
          "term": "profiler",
          "meaning": "The profiler records database operations for inspection."
        }
      ],
      "examples": [
        {
          "title": "Compare scans with an index",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst items = client.db('notes').collection('items');\nawait items.insertMany([{ _id: 1, score: 10 }, { _id: 2, score: 20 }, { _id: 3, score: 30 }]);\nconst stages = plan => [plan.stage, ...(plan.inputStage ? stages(plan.inputStage) : [])].join('>');\nconst before = await items.find({ score: { $gte: 20 } }).sort({ score: 1 }).hint({ $natural: 1 }).explain('executionStats');\nawait items.createIndex({ score: 1 });\nconst after = await items.find({ score: { $gte: 20 } }).sort({ score: 1 }).hint({ score: 1 }).explain('executionStats');\nfor (const report of [before, after]) {\n  console.log(stages(report.queryPlanner.winningPlan.queryPlan ?? report.queryPlanner.winningPlan));\n  const stats = report.executionStats;\n  console.log(stats.totalDocsExamined, stats.totalKeysExamined, stats.nReturned);\n}\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper.",
            "Step 2: Import the driver.",
            "Step 3: Start the temporary server.",
            "Step 4: Connect to the temporary database.",
            "Step 5: Choose the collection to inspect.",
            "Step 6: Insert fixed values so examination counts stay predictable.",
            "Step 7: Read stage names from the simple plan tree used here.",
            "Step 8: Force a collection scan as the comparison baseline.",
            "Step 9: Add an index supporting both the range and its ordering.",
            "Step 10: Force the new index to compare these specific access paths.",
            "Step 11: Inspect both reports in a fixed order.",
            "Step 12: Print only stage names, handling either plan wrapper.",
            "Step 13: Read the execution counts.",
            "Step 14: Print documents examined, keys examined and results returned.",
            "Step 15: Close the connection.",
            "Step 16: Stop the temporary server."
          ],
          "output": "SORT>C>O>L>L>S>C>A>N\n3 0 2\nFETCH>I>X>S>C>A>N\n2 2 2"
        }
      ],
      "keyPoints": [
        "queryPlanner describes the plan; executionStats measures work.",
        "Read the whole winning plan.",
        "Compare examined counts with nReturned.",
        "An index can support filtering and sorting together."
      ],
      "commonMistakes": [
        "Assuming any IXSCAN means a query is efficient ignores excessive key scanning.",
        "Treating a forced hint as proof of the normal winning plan misreads the experiment.",
        "Projecting fewer fields does not automatically reduce documents examined."
      ],
      "links": [
        {
          "title": "Explain Results",
          "url": "https://www.mongodb.com/docs/manual/reference/explain-results/",
          "kind": "article",
          "language": "English",
          "why": "Names the stages and explains the counters."
        }
      ]
    },
    {
      "topicId": "mg-pagination",
      "summary": "Pagination reads a small ordered slice of documents. Offset pages are convenient, while keyset pages handle deep browsing more efficiently.",
      "syntax": [
        {
          "title": "Page number with an offset",
          "language": "javascript",
          "code": "const skip = (page - 1) * size;\nconst rows = await items.find({}).sort({ _id: 1 })\n  .skip(skip).limit(size).toArray();",
          "parts": [
            {
              "part": "(page - 1) * size",
              "meaning": "Calculate how many earlier results the server must pass."
            },
            {
              "part": "sort({ _id: 1 })",
              "meaning": "Order results by a unique indexed field."
            },
            {
              "part": "limit(size)",
              "meaning": "Return at most the requested number of documents."
            }
          ]
        },
        {
          "title": "Continue after the last identity",
          "language": "javascript",
          "code": "const rows = await items.find({ _id: { $gt: lastId } })\n  .sort({ _id: 1 }).limit(size).toArray();",
          "parts": [
            {
              "part": "$gt: lastId",
              "meaning": "Ask for identities after the last one previously returned."
            },
            {
              "part": "sort({ _id: 1 })",
              "meaning": "Use the same ascending order as the boundary comparison."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Read a small slice",
          "points": [
            "Think of reading a long numbered shelf a few books at a time. Pagination keeps each database result small instead of returning the whole shelf.",
            "An offset is the number of earlier results to pass. For page three with size ten, skip equals twenty using (page - 1) * size.",
            "skip drops those earlier results, and limit caps the returned count. This supports numbered pages and lets you ask directly for a later page.",
            "Always sort before taking a page, using a unique field or a unique final field. Equal sort values otherwise leave the page boundary uncertain."
          ]
        },
        {
          "heading": "Why offset pages become awkward",
          "points": [
            "MongoDB must pass earlier results before returning a deep offset page. An index can support ordering, but it does not erase the cost of skipping.",
            "Inserts before your position push documents onto later pages. Deletes before your position pull documents forward, so a later request can miss an unseen document.",
            "The second example inserts a smaller identity between requests. Reusing skip repeats a document already seen because its position has shifted within the ordered results.",
            "Use countDocuments only when a separate exact total is needed. Counting matches also costs work, and a separately fetched total can change before reading results."
          ]
        },
        {
          "heading": "Continue after a saved boundary",
          "points": [
            "Keyset pagination resumes after the last returned sort value. That saved boundary is often called a pagination cursor, like a bookmark on the numbered shelf.",
            "For increasing unique _id values, filter with _id greater than lastId. Sort ascending and apply limit, letting the index seek near the saved boundary.",
            "This pagination cursor differs from the driver cursor, which reads query results. toArray collects that driver cursor's returned documents into a JavaScript array.",
            "Keyset paging avoids offset shifts from earlier insertions and deletions. It does not freeze data; changing sort values between requests can still cause missing or repeated results."
          ]
        },
        {
          "heading": "Choose a dependable order",
          "points": [
            "For a nonunique sort field, add a tie-breaker, a unique final value. With score then _id, store both values from the last returned document.",
            "Continue where score is greater, or where score is equal and _id is greater. Both comparisons must follow the direction of the chosen sort.",
            "An index on { score: 1, _id: 1 } supports that ascending order. The ordinary _id index supports the simple identity boundary used in these examples.",
            "Keyset pages suit next-page browsing and large collections, but do not directly jump to page forty. Prefer stable sort values when users continue across several requests."
          ]
        }
      ],
      "terms": [
        {
          "term": "offset",
          "meaning": "An offset counts how many earlier results to skip."
        },
        {
          "term": "keyset pagination",
          "meaning": "Keyset pagination asks for documents after a saved sort boundary."
        },
        {
          "term": "pagination cursor",
          "meaning": "A pagination cursor stores the sort values needed to request the next page."
        },
        {
          "term": "driver cursor",
          "meaning": "A driver cursor provides access to documents returned by a database query."
        },
        {
          "term": "tie-breaker",
          "meaning": "A tie-breaker is a unique final sort field that orders otherwise equal results."
        }
      ],
      "examples": [
        {
          "title": "A numbered page",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst items = db.collection('items');\nawait items.insertMany([1, 2, 3, 4, 5].map(_id => ({ _id })));\nconst page = 2, size = 2;\nconst rows = await items.find({}).sort({ _id: 1 }).skip((page - 1) * size).limit(size).toArray();\nconsole.log(rows.map(row => row._id).join(','));\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper for an isolated database.",
            "Step 2: Import the driver to send database commands.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this temporary server.",
            "Step 5: Select the database used by this example.",
            "Step 6: Choose the collection to browse in identity order.",
            "Step 7: Insert five fixed identities for a predictable page.",
            "Step 8: Choose the second page with two documents per page.",
            "Step 9: Pass two earlier results and return the next two.",
            "Step 10: Print the identities on page two.",
            "Step 11: Close the driver connection so no connection remains open.",
            "Step 12: Stop the temporary server so the program ends.",
            "Step 13: The output is \"3,4\"."
          ],
          "output": "3,4"
        },
        {
          "title": "An insert shifts the offset page",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst items = db.collection('items');\nawait items.insertMany([10, 20, 30, 40].map(_id => ({ _id })));\nconst first = await items.find({}).sort({ _id: 1 }).limit(2).toArray();\nconsole.log('first', first.map(row => row._id).join(','));\nawait items.insertOne({ _id: 5 });\nconst offset = await items.find({}).sort({ _id: 1 }).skip(2).limit(2).toArray();\nconsole.log('offset', offset.map(row => row._id).join(','));\nconst lastId = first.at(-1)._id;\nconst keyset = await items.find({ _id: { $gt: lastId } }).sort({ _id: 1 }).limit(2).toArray();\nconsole.log('keyset', keyset.map(row => row._id).join(','));\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper for an isolated database.",
            "Step 2: Import the driver to send database commands.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this temporary server.",
            "Step 5: Select the database used by this example.",
            "Step 6: Choose the collection for comparing both paging methods.",
            "Step 7: Start with four stable identities in increasing order.",
            "Step 8: Read the first two identities before another write.",
            "Step 9: Print the first page to make later repetition visible.",
            "Step 10: Insert an identity before the page boundary.",
            "Step 11: Reuse the offset and expose the shifted result positions.",
            "Step 12: Show that identity twenty appears again.",
            "Step 13: Save the actual final identity from the first page.",
            "Step 14: Seek after that identity using the default index.",
            "Step 15: Show the next unseen identities despite the earlier insertion.",
            "Step 16: Close the driver connection so no connection remains open.",
            "Step 17: Stop the temporary server so the program ends.",
            "Step 18: The output is \"first 10,20\\noffset 20,30\\nkeyset 30,40\"."
          ],
          "output": "first 10,20\noffset 20,30\nkeyset 30,40"
        }
      ],
      "keyPoints": [
        "Use a deterministic sort with a unique final field.",
        "skip equals (page - 1) * size.",
        "Large offsets still pass earlier results.",
        "Keyset pagination resumes after saved sort values.",
        "Keyset paging is not a frozen snapshot of changing data.",
        "Count totals only when the query needs them."
      ],
      "commonMistakes": [
        "Using skip without a stable sort.",
        "Using a nonunique cursor field without a unique tie-breaker.",
        "Assuming keyset paging directly supports arbitrary numbered-page jumps."
      ],
      "links": [
        {
          "title": "cursor.skip()",
          "url": "https://www.mongodb.com/docs/manual/reference/method/cursor.skip/",
          "kind": "article",
          "language": "English",
          "why": "Compares offset paging with range queries using concrete examples."
        }
      ]
    },
    {
      "topicId": "mg-aggregation-basics",
      "summary": "An aggregation pipeline filters, reshapes, and summarizes documents through ordered stages. Use it when a simple find cannot produce the result you need.",
      "syntax": [
        {
          "title": "Filter, group, sort, and shape",
          "language": "javascript",
          "code": "const rows = await orders.aggregate([\n  { $match: { status: 'paid' } },\n  { $group: { _id: '$category', count: { $sum: 1 } } },\n  { $sort: { count: -1, _id: 1 } },\n  { $project: { _id: 0, category: '$_id', count: 1 } }\n]).toArray();",
          "parts": [
            {
              "part": "$match",
              "meaning": "Keep only documents that meet the filter."
            },
            {
              "part": "_id: '$category'",
              "meaning": "Make one output document for each category value."
            },
            {
              "part": "$sum: 1",
              "meaning": "Add one for each input document in the group."
            },
            {
              "part": "count: -1",
              "meaning": "Put larger group counts first."
            },
            {
              "part": "category: '$_id'",
              "meaning": "Copy the group identity into a clearer output field."
            }
          ]
        },
        {
          "title": "Compute a value and one overall total",
          "language": "javascript",
          "code": "const rows = await lines.aggregate([\n  { $set: { amount: { $multiply: ['$price', '$qty'] } } },\n  { $group: { _id: null, total: { $sum: '$amount' } } }\n]).toArray();",
          "parts": [
            {
              "part": "$set",
              "meaning": "Add or replace fields in the documents moving through this pipeline."
            },
            {
              "part": "$multiply: ['$price', '$qty']",
              "meaning": "Multiply the values stored in price and qty."
            },
            {
              "part": "_id: null",
              "meaning": "Combine all input documents into one group."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Pass documents through a line",
          "points": [
            "Imagine a factory line where each station changes or checks passing items. An aggregation pipeline sends documents through a list of stages in that same way.",
            "A stage is one processing step written as an object, such as { $match: { paid: true } }. Each stage receives the previous stage's output.",
            "Some stages remove documents, some change fields, and some combine many documents. Read the stage list from top to bottom to understand the final answer.",
            "collection.aggregate takes that list, and toArray collects its results. The examples only read and calculate; they do not write those calculated results back into storage."
          ]
        },
        {
          "heading": "Keep the right input",
          "points": [
            "$match keeps documents that satisfy a filter. Place a suitable match early so fewer documents reach later stages and a relevant index can help selection.",
            "$sort orders the current stream, while $skip passes earlier results and $limit caps the remaining count. Include a unique final sort field when ties matter.",
            "An early limit reduces later work only when changing the input set is intended. Limiting before a total would calculate that total from only some documents.",
            "Stage order affects both meaning and work. First decide which documents the answer describes, then place filters and limits where they preserve that intended meaning."
          ]
        },
        {
          "heading": "Combine documents into groups",
          "points": [
            "$group makes one result per group key, the value chosen through its _id field. With _id set to \"$category\", each category gets a separate result.",
            "An accumulator combines values across a group. $sum adds numbers, $avg finds their mean, $min keeps the smallest, and $max keeps the largest observed value.",
            "$push collects every input value into an array, while $addToSet keeps distinct values. Do not rely on the array order produced by $addToSet for display.",
            "$first and $last keep values from the first and last input documents. Sort before grouping when those words must mean earliest, latest, lowest, or highest."
          ]
        },
        {
          "heading": "Shape and calculate fields",
          "points": [
            "$project chooses output fields and can rename or calculate them. Use 1 to include a field and _id: 0 to remove the usual identity field.",
            "A field path is a string beginning with $, such as \"$price\". It reads that document's price value rather than using the literal text price.",
            "An expression calculates a value from inputs. $multiply multiplies numbers, $concat joins strings, and $cond chooses one value when a condition passes and another otherwise.",
            "$addFields and its alias $set add or replace fields while keeping other fields. Here $set changes passing documents, rather than updating the stored collection directly."
          ]
        },
        {
          "heading": "Count and total deliberately",
          "points": [
            "Inside $group, { $sum: 1 } counts one for every input document. The first example counts orders per category rather than adding their purchase amounts.",
            "Using _id: null combines all input into one group for an overall total. With no input documents, $group produces no group document at all.",
            "$count produces one document containing the number of incoming documents. If its input is empty, it returns no document, so your code should handle that case.",
            "The realistic example computes each line amount before adding amounts by category. It then renames the group key so the printed result describes its meaning clearly."
          ]
        },
        {
          "heading": "Fix filters in the wrong place",
          "points": [
            "The bug example groups orders before asking for paid status. Grouped results contain a category key and count, so the original status field is already gone.",
            "That late match returns nothing instead of counting paid orders. Move the status match before grouping, while the original order fields are still available to inspect.",
            "A match after grouping can be correct when filtering group results, such as totals above one hundred. Ask which document shape exists at that exact station.",
            "Return to the factory comparison when debugging: inspect one station's output at a time. Add stages gradually and use tiny fixed inputs with known expected totals."
          ]
        }
      ],
      "terms": [
        {
          "term": "aggregation pipeline",
          "meaning": "An aggregation pipeline is an ordered list of document-processing steps."
        },
        {
          "term": "stage",
          "meaning": "A stage is one step that receives documents and passes results onward."
        },
        {
          "term": "group key",
          "meaning": "A group key determines which input documents belong to the same result."
        },
        {
          "term": "accumulator",
          "meaning": "An accumulator combines several input values within a group."
        },
        {
          "term": "field path",
          "meaning": "A field path identifies a document value using a string beginning with $."
        },
        {
          "term": "expression",
          "meaning": "An expression calculates a value from supplied inputs."
        }
      ],
      "examples": [
        {
          "title": "Count orders per category",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst orders = db.collection('orders');\nawait orders.insertMany([{ _id: 1, category: 'book' }, { _id: 2, category: 'book' }, { _id: 3, category: 'pen' }]);\nconst rows = await orders.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }, { $sort: { _id: 1 } }]).toArray();\nconsole.log(JSON.stringify(rows));\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper for an isolated database.",
            "Step 2: Import the driver to send database commands.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this temporary server.",
            "Step 5: Select the database used by this example.",
            "Step 6: Choose the input collection for counting categories.",
            "Step 7: Insert two book orders and one pen order.",
            "Step 8: Group by category, count documents, and sort group identities.",
            "Step 9: Print the fixed category counts as compact JSON.",
            "Step 10: Close the driver connection so no connection remains open.",
            "Step 11: Stop the temporary server so the program ends.",
            "Step 12: The output is \"[{\\\"_id\\\":\\\"book\\\",\\\"count\\\":2},{\\\"_id\\\":\\\"pen\\\",\\\"count\\\":1}]\"."
          ],
          "output": "[{\"_id\":\"book\",\"count\":2},{\"_id\":\"pen\",\"count\":1}]"
        },
        {
          "title": "Compute paid line totals",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst lines = db.collection('lines');\nawait lines.insertMany([{ _id: 1, category: 'book', status: 'paid', price: 10, qty: 2 }, { _id: 2, category: 'book', status: 'paid', price: 5, qty: 1 }, { _id: 3, category: 'pen', status: 'open', price: 3, qty: 4 }]);\nconst rows = await lines.aggregate([\n  { $match: { status: 'paid' } },\n  { $set: { amount: { $multiply: ['$price', '$qty'] } } },\n  { $group: { _id: '$category', total: { $sum: '$amount' } } },\n  { $sort: { total: -1, _id: 1 } },\n  { $project: { _id: 0, category: '$_id', total: 1 } }\n]).toArray();\nconsole.log(JSON.stringify(rows));\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper for an isolated database.",
            "Step 2: Import the driver to send database commands.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this temporary server.",
            "Step 5: Select the database used by this example.",
            "Step 6: Choose the collection holding individual purchase lines.",
            "Step 7: Store two paid book lines and an unpaid pen line.",
            "Step 8: Start the ordered calculation stages.",
            "Step 9: Keep paid inputs before doing calculations.",
            "Step 10: Compute the amount for each retained line.",
            "Step 11: Add the computed amounts within each category.",
            "Step 12: Order totals with the category as a deterministic tie-breaker.",
            "Step 13: Rename the category key and return only the intended fields.",
            "Step 14: Collect the final grouped documents from the driver cursor.",
            "Step 15: Print the paid category total.",
            "Step 16: Close the driver connection so no connection remains open.",
            "Step 17: Stop the temporary server so the program ends.",
            "Step 18: The output is \"[{\\\"total\\\":25,\\\"category\\\":\\\"book\\\"}]\"."
          ],
          "output": "[{\"total\":25,\"category\":\"book\"}]"
        },
        {
          "title": "Bug: filtering a field after it disappears",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst orders = db.collection('orders');\nawait orders.insertMany([{ _id: 1, category: 'book', status: 'paid' }, { _id: 2, category: 'book', status: 'open' }]);\nconst group = { $group: { _id: '$category', count: { $sum: 1 } } };\nconst match = { $match: { status: 'paid' } };\nconst wrong = await orders.aggregate([group, match]).toArray();\nconsole.log('wrong', JSON.stringify(wrong));\nconst fixed = await orders.aggregate([match, group, { $sort: { _id: 1 } }]).toArray();\nconsole.log('fixed', JSON.stringify(fixed));\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper for an isolated database.",
            "Step 2: Import the driver to send database commands.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this temporary server.",
            "Step 5: Select the database used by this example.",
            "Step 6: Choose the input collection for comparing stage orders.",
            "Step 7: Store one paid and one open order in the same category.",
            "Step 8: Define the grouping stage that discards original status fields.",
            "Step 9: Define a filter that requires the original status value.",
            "Step 10: Run the buggy order where the filter cannot see status.",
            "Step 11: Print the empty result caused by filtering the wrong shape.",
            "Step 12: Fix the order by filtering original documents before grouping.",
            "Step 13: Print the correct count of paid book orders.",
            "Step 14: Close the driver connection so no connection remains open.",
            "Step 15: Stop the temporary server so the program ends.",
            "Step 16: The output is \"wrong []\\nfixed [{\\\"_id\\\":\\\"book\\\",\\\"count\\\":1}]\"."
          ],
          "output": "wrong []\nfixed [{\"_id\":\"book\",\"count\":1}]"
        }
      ],
      "keyPoints": [
        "Every stage receives the previous stage's output shape.",
        "Put suitable filters early so indexes can help.",
        "The $group _id chooses the group key.",
        "Accumulators combine values within each group.",
        "Use _id: null for one overall group.",
        "Moving $limit or $match can change the answer."
      ],
      "commonMistakes": [
        "Filtering original fields after grouping has removed them.",
        "Writing price instead of $price when a field value is needed.",
        "Putting $limit before a total and accidentally counting only a sample.",
        "Assuming grouping automatically sorts its results."
      ],
      "links": [
        {
          "title": "Aggregation Pipeline",
          "url": "https://www.mongodb.com/docs/manual/core/aggregation-pipeline/",
          "kind": "article",
          "language": "English",
          "why": "Explains how stages pass documents onward with simple examples."
        }
      ]
    },
    {
      "topicId": "mg-lookup-facet",
      "summary": "$lookup adds related documents, $unwind expands arrays, and $facet returns several summaries from one input. Their order controls both the answer and the work.",
      "syntax": [
        {
          "title": "Join and expand related documents",
          "language": "javascript",
          "code": "const rows = await orders.aggregate([\n  { $lookup: { from: 'customers', localField: 'customerId', foreignField: '_id', as: 'customer' } },\n  { $unwind: { path: '$customer', preserveNullAndEmptyArrays: true } }\n]).toArray();",
          "parts": [
            {
              "part": "from: 'customers'",
              "meaning": "Read matching documents from the customers collection."
            },
            {
              "part": "localField: 'customerId'",
              "meaning": "Use this field from each input order."
            },
            {
              "part": "foreignField: '_id'",
              "meaning": "Compare against this field in the related collection."
            },
            {
              "part": "as: 'customer'",
              "meaning": "Store matches in an array named customer."
            },
            {
              "part": "preserveNullAndEmptyArrays: true",
              "meaning": "Keep orders even when the joined array has no element."
            }
          ]
        },
        {
          "title": "Page and total together",
          "language": "javascript",
          "code": "const rows = await orders.aggregate([\n  { $sort: { _id: 1 } },\n  { $facet: { page: [{ $skip: offset }, { $limit: size }], total: [{ $count: 'count' }] } }\n]).toArray();",
          "parts": [
            {
              "part": "$facet",
              "meaning": "Run independent sub-pipelines on the same incoming documents."
            },
            {
              "part": "page",
              "meaning": "Name the array containing the requested result page."
            },
            {
              "part": "total",
              "meaning": "Name the array containing the count result."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Attach related records",
          "points": [
            "Think of attaching customer cards to order envelopes. $lookup performs a left outer join, which keeps each incoming order even when no customer card matches.",
            "from names the related collection, localField names the input key, and foreignField names the matching related key. as names the new array holding matching documents.",
            "$lookup always creates an array of matches, even when only one customer matches. No match produces an empty array rather than deleting the incoming order.",
            "Match field types as well as values: a numeric identity differs from a string identity. An index on the related matching field helps avoid repeated broad searches."
          ]
        },
        {
          "heading": "Turn array elements into rows",
          "points": [
            "$unwind makes one output document for each element in an array. An order with three matching elements therefore becomes three documents for later pipeline stages.",
            "By default, unwinding an empty, missing, or null array drops that input document. Set preserveNullAndEmptyArrays to true when unmatched orders must stay in the result.",
            "After unwinding, $group can calculate totals across related records. Each unwound document contributes separately, so one-to-many matches can accidentally multiply an original order amount.",
            "The first example joins customers to orders and keeps an unmatched order. Its output makes the empty-match case visible instead of silently losing that order."
          ]
        },
        {
          "heading": "Get several answers from one input",
          "points": [
            "$facet runs several sub-pipelines, meaning smaller stage lists, over the same incoming documents. Each named result is an array, and branches do not feed each other.",
            "One branch can skip and limit a page while another counts all matched inputs. This returns the page and total through one aggregation request instead of two.",
            "Place shared filtering before $facet so every branch sees the intended input. A shared indexed sort can also happen earlier when it supports the required order.",
            "Handle an empty count branch with a fallback such as total[0]?.count ?? 0. Bound returned arrays because facet results still face memory and document size limits."
          ]
        },
        {
          "heading": "Choose joins with care",
          "points": [
            "A join usually costs more work than reading an embedded field. Repeated heavy joins can suggest revisiting whether bounded data read together belongs in one document.",
            "Do not replace references automatically just because one query needs a join. Shared current customer details can still justify their own collection despite the additional read work.",
            "Return to the envelope comparison: attach only the cards needed for this answer. Filter early, keep useful indexes, and limit detail results where the question allows.",
            "The second example joins orders onto customers, unwinds them, and groups totals before making a page and count. Its count describes customers, rather than individual orders."
          ]
        }
      ],
      "terms": [
        {
          "term": "left outer join",
          "meaning": "A left outer join keeps each input document and attaches any matching related documents."
        },
        {
          "term": "$lookup",
          "meaning": "$lookup adds an array of matching documents from another collection."
        },
        {
          "term": "$unwind",
          "meaning": "$unwind produces a document for each array element."
        },
        {
          "term": "$facet",
          "meaning": "$facet runs several independent stage lists on the same input."
        },
        {
          "term": "sub-pipeline",
          "meaning": "A sub-pipeline is a smaller list of stages run within another stage."
        }
      ],
      "examples": [
        {
          "title": "Keep an order with no customer match",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nawait db.collection('customers').insertOne({ _id: 1, name: 'Customer A' });\nawait db.collection('orders').insertMany([{ _id: 10, customerId: 1 }, { _id: 20, customerId: 2 }]);\nconst rows = await db.collection('orders').aggregate([{ $lookup: { from: 'customers', localField: 'customerId', foreignField: '_id', as: 'customer' } }, { $unwind: { path: '$customer', preserveNullAndEmptyArrays: true } }, { $sort: { _id: 1 } }]).toArray();\nconsole.log(rows.map(row => `${row._id}:${row.customer?.name ?? 'missing'}`).join(','));\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper for an isolated database.",
            "Step 2: Import the driver to send database commands.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this temporary server.",
            "Step 5: Select the database used by this example.",
            "Step 6: Store the one customer available to join.",
            "Step 7: Store one matching order and one unmatched order.",
            "Step 8: Join, expand matches, preserve the missing match, and order results.",
            "Step 9: Print both orders, marking the absent customer explicitly.",
            "Step 10: Close the driver connection so no connection remains open.",
            "Step 11: Stop the temporary server so the program ends.",
            "Step 12: The output is \"10:Customer A,20:missing\"."
          ],
          "output": "10:Customer A,20:missing"
        },
        {
          "title": "Customer totals with a page and count",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst db = client.db('practice');\nconst customers = db.collection('customers');\nconst orders = db.collection('orders');\nawait customers.insertMany([{ _id: 1, name: 'Customer A' }, { _id: 2, name: 'Customer B' }]);\nawait orders.insertMany([{ _id: 10, customerId: 1, amount: 20 }, { _id: 11, customerId: 1, amount: 30 }, { _id: 12, customerId: 2, amount: 10 }]);\nawait orders.createIndex({ customerId: 1 });\nconst [result] = await customers.aggregate([\n  { $lookup: { from: 'orders', localField: '_id', foreignField: 'customerId', as: 'orders' } },\n  { $unwind: { path: '$orders', preserveNullAndEmptyArrays: true } },\n  { $group: { _id: '$_id', total: { $sum: '$orders.amount' } } },\n  { $sort: { _id: 1 } },\n  { $facet: { page: [{ $skip: 0 }, { $limit: 1 }], total: [{ $count: 'count' }] } }\n]).toArray();\nconsole.log(JSON.stringify(result.page));\nconsole.log(result.total[0]?.count ?? 0);\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper for an isolated database.",
            "Step 2: Import the driver to send database commands.",
            "Step 3: Start a fresh temporary MongoDB server.",
            "Step 4: Connect the driver to this temporary server.",
            "Step 5: Select the database used by this example.",
            "Step 6: Choose customers as the left side of the join.",
            "Step 7: Choose orders as the related collection.",
            "Step 8: Store two customers so the count differs from the one-row page.",
            "Step 9: Store two amounts for one customer and one for the other.",
            "Step 10: Index the foreign matching field used by the lookup.",
            "Step 11: Start the pipeline and unpack its single facet result.",
            "Step 12: Attach each customer's orders as an array.",
            "Step 13: Turn related orders into rows while keeping customers without orders.",
            "Step 14: Add the related order amounts once for each customer.",
            "Step 15: Order customer totals before taking the page.",
            "Step 16: Return one customer total and a count of all grouped customers.",
            "Step 17: Collect the document containing both branch arrays.",
            "Step 18: Print the requested customer-total page.",
            "Step 19: Print the customer count with a safe empty-count fallback.",
            "Step 20: Close the driver connection so no connection remains open.",
            "Step 21: Stop the temporary server so the program ends.",
            "Step 22: The output is \"[{\\\"_id\\\":1,\\\"total\\\":50}]\\n2\"."
          ],
          "output": "[{\"_id\":1,\"total\":50}]\n2"
        }
      ],
      "keyPoints": [
        "$lookup returns an array and preserves unmatched left documents.",
        "$unwind can multiply documents or drop empty arrays.",
        "preserveNullAndEmptyArrays keeps unmatched inputs during unwind.",
        "Group at the intended level before counting results.",
        "$facet branches receive the same input independently.",
        "Index the matching field in the related collection."
      ],
      "commonMistakes": [
        "Treating the lookup result as one object instead of an array.",
        "Unwinding without preserving empty arrays when unmatched records matter.",
        "Summing an original amount repeatedly after a one-to-many join.",
        "Assuming a facet total counts original documents after grouping changed them."
      ],
      "links": [
        {
          "title": "$lookup (aggregation stage)",
          "url": "https://www.mongodb.com/docs/manual/reference/operator/aggregation/lookup/",
          "kind": "article",
          "language": "English",
          "why": "Shows the join fields and explains why matches arrive as arrays."
        }
      ]
    },
    {
      "topicId": "mg-transactions",
      "summary": "Single-document writes already happen atomically. A transaction makes changes across several documents succeed or fail together.",
      "explanation": [
        {
          "heading": "Keep related writes together",
          "points": [
            "Think of moving coins between two envelopes: both balances must change together. Atomic means a change happens completely or does not happen at all.",
            "One-document operations are already atomic, so embedding related values often removes the need for a transaction. Multi-document transactions group separate writes into one outcome.",
            "A session groups related database work; session.withTransaction runs a callback and commits its writes together. Pass that session to every operation inside it.",
            "Transactions need a replica set or sharded deployment. Atlas provides supported deployments; a plain local mongod needs replica set configuration first."
          ]
        },
        {
          "heading": "Use the smallest guarantee",
          "points": [
            "Transactions use locks, which coordinate competing operations, and have a default lifetime limit of 60 seconds. Keep their work short and sequential.",
            "The driver retries certain transient errors, meaning temporary failures. Its callback may run again, so keep emails and other external actions outside it.",
            "For one balance, findOneAndUpdate can require balance at least amount and subtract with $inc. This conditional atomic update avoids a separate check.",
            "The example first throws after a debit, keeping both envelopes unchanged. Its next transfer succeeds, moving integer cents between the two balances."
          ]
        }
      ],
      "terms": [
        {
          "term": "atomic",
          "meaning": "An atomic change happens completely or not at all."
        },
        {
          "term": "session",
          "meaning": "A session groups related database operations."
        },
        {
          "term": "lock",
          "meaning": "A lock coordinates competing database operations."
        },
        {
          "term": "transient error",
          "meaning": "A transient error is a temporary failure that may allow a successful retry."
        }
      ],
      "examples": [
        {
          "title": "Rollback and commit a transfer",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryReplSet } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryReplSet.create();\nconst client = await MongoClient.connect(server.getUri());\nconst accounts = client.db('notes').collection('accounts');\nawait accounts.insertMany([{ _id: 1, balance: 100 }, { _id: 2, balance: 0 }]);\nconst session = client.startSession();\nfor (const fail of [true, false]) {\n  try {\n    await session.withTransaction(async () => {\n      const debit = await accounts.findOneAndUpdate({ _id: 1, balance: { $gte: 30 } }, { $inc: { balance: -30 } }, { session });\n      if (!debit || fail) throw new Error('Transfer refused');\n      await accounts.updateOne({ _id: 2 }, { $inc: { balance: 30 } }, { session });\n    });\n  } catch (error) { if (error.message !== 'Transfer refused') throw error; }\n  const rows = await accounts.find().sort({ _id: 1 }).toArray();\n  console.log(rows.map(row => row.balance).join(','));\n}\nawait session.endSession();\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary replica set helper.",
            "Step 2: Import the driver.",
            "Step 3: Start a replica set supporting transactions.",
            "Step 4: Connect to the temporary database.",
            "Step 5: Choose the accounts collection.",
            "Step 6: Store balances as integer cents.",
            "Step 7: Create the session shared by both writes.",
            "Step 8: Attempt a failing transfer before a successful one.",
            "Step 9: Handle the deliberately failed attempt.",
            "Step 10: Group both balance changes into one transaction.",
            "Step 11: Debit only when enough cents remain, using the transaction session.",
            "Step 12: Abort after the debit on the first attempt to demonstrate rollback.",
            "Step 13: Credit the known recipient inside the same transaction.",
            "Step 14: Accept only the expected refusal and surface unexpected failures.",
            "Step 15: Read committed balances in account order.",
            "Step 16: Print balances after each attempt.",
            "Step 17: Release the session.",
            "Step 18: Close the connection.",
            "Step 19: Stop the temporary server."
          ],
          "output": "100,0\n70,30"
        }
      ],
      "keyPoints": [
        "One-document writes are already atomic.",
        "Pass the same session to all transaction operations.",
        "Use a replica set for local transactions.",
        "Keep callbacks short and safe to repeat."
      ],
      "commonMistakes": [
        "Omitting session from a write places it outside the transaction.",
        "Sending a message inside a retryable callback can send duplicates.",
        "Checking a balance separately from its debit permits competing withdrawals."
      ],
      "links": [
        {
          "title": "Transactions",
          "url": "https://www.mongodb.com/docs/drivers/node/current/crud/transactions/",
          "kind": "article",
          "language": "English",
          "why": "Shows sessions and grouped writes in JavaScript."
        }
      ]
    },
    {
      "topicId": "mg-connecting",
      "summary": "Mongoose connects JavaScript code to MongoDB and adds rules around stored data. Connect once before handling requests, then close the connection during shutdown.",
      "syntax": [
        {
          "title": "Connect before listening",
          "language": "javascript",
          "code": "const uri = process.env.MONGODB_URI;\nawait mongoose.connect(uri, { dbName: 'shop', serverSelectionTimeoutMS: 5000 });\nserver.listen(3000);",
          "parts": [
            {
              "part": "process.env.MONGODB_URI",
              "meaning": "Read the database address from the process environment."
            },
            {
              "part": "dbName: 'shop'",
              "meaning": "Choose the database explicitly, overriding the name in the address."
            },
            {
              "part": "serverSelectionTimeoutMS: 5000",
              "meaning": "Allow roughly five seconds to find a suitable server."
            },
            {
              "part": "await mongoose.connect",
              "meaning": "Wait for the initial connection before continuing."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A door to the database",
          "points": [
            "Think of Mongoose as a desk clerk who checks forms before putting them into a filing cabinet. MongoDB remains the cabinet storing documents.",
            "Mongoose is an object data modeller: a JavaScript library that wraps the MongoDB driver and adds schemas, validation, and helpers. The driver sends database commands.",
            "A schema describes allowed fields and rules; validation checks whether values follow those rules. Later notes build both after opening the database connection.",
            "These notes use Mongoose 9 with Node 22. Its version 9 migration requires Node 20.19 or later, so Node 22 satisfies that requirement."
          ]
        },
        {
          "heading": "Connect before accepting work",
          "points": [
            "A connection string is an address containing database hosts, options, and sometimes credentials. Pass that address to mongoose.connect(uri) to reach MongoDB.",
            "An environment variable is a named value supplied outside your source code. Read the address through process.env.MONGODB_URI instead of committing credentials into code.",
            "mongoose.connect(uri) returns a promise, so await it before the HTTP server listens. Catch a rejected connection attempt at startup and report the failure.",
            "Use one shared connection for the whole process, opened once at startup. Mongoose manages several underlying network connections for repeated requests."
          ]
        },
        {
          "heading": "Waiting has two different limits",
          "points": [
            "Buffering means holding model commands while Mongoose waits for a connection. bufferCommands controls that queue; its default is true, which can hide missing startup waits.",
            "bufferTimeoutMS limits how long a buffered command waits before failing; its default is 10000 milliseconds. It does not limit server discovery.",
            "serverSelectionTimeoutMS limits how long the driver searches for a suitable server. Set 5000 to make a wrong address fail in roughly five seconds.",
            "The dbName option chooses the database and overrides a database name in the address. The examples use it to open a predictable named database."
          ]
        },
        {
          "heading": "Watch and close the connection",
          "points": [
            "Events are named notifications: connected signals success, error reports trouble, and disconnected signals lost connectivity. readyState reports 0 disconnected, 1 connected, 2 connecting, or 3 disconnecting.",
            "Register connection listeners before connecting if you need startup notifications. Still catch the connect promise rejection; an error listener alone does not handle that rejection.",
            "Call await mongoose.disconnect() during shutdown after finishing requests. This closes Mongoose connections cleanly, like the clerk locking the cabinet after work finishes.",
            "After disconnect finishes, readyState returns to zero. Check this during shutdown when you need to confirm the connection has closed."
          ]
        }
      ],
      "terms": [
        {
          "term": "object data modeller",
          "meaning": "A library that maps JavaScript objects to database documents and adds data rules."
        },
        {
          "term": "connection string",
          "meaning": "An address that tells the database client where and how to connect."
        },
        {
          "term": "environment variable",
          "meaning": "A named setting provided outside source code."
        },
        {
          "term": "buffering",
          "meaning": "Holding commands until a connection becomes available."
        },
        {
          "term": "readyState",
          "meaning": "A number describing the current connection state."
        }
      ],
      "examples": [
        {
          "title": "Connect and inspect",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri(), { dbName: 'practice' });\nconsole.log(mongoose.connection.readyState);\nconsole.log(mongoose.connection.name);\nawait mongoose.disconnect();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper; this in-memory server stands in for real MongoDB, such as Atlas or a local server.",
            "Step 2: Import Mongoose 9 to use its connection and model methods.",
            "Step 3: Start a temporary MongoDB 8 server.",
            "Step 4: Wait for the connection and choose the practice database.",
            "Step 5: Print 1 because the connection is open.",
            "Step 6: Print the selected database name.",
            "Step 7: Close the shared Mongoose connection so Node can exit.",
            "Step 8: Stop the temporary database and release its resources.",
            "Step 9: The output is \"1\\npractice\"."
          ],
          "output": "1\npractice"
        },
        {
          "title": "Environment settings and events",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nprocess.env.MONGODB_URI = server.getUri();\nconst events = [];\nmongoose.connection.on('connected', () => events.push('connected'));\nmongoose.connection.on('error', () => events.push('error'));\nmongoose.connection.on('disconnected', () => events.push('disconnected'));\nmongoose.set('bufferCommands', false);\nawait mongoose.connect(process.env.MONGODB_URI, { dbName: 'shop', serverSelectionTimeoutMS: 5000 });\nconsole.log(mongoose.connection.readyState, mongoose.connection.name);\nconsole.log(events.includes('connected'));\nawait mongoose.disconnect();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary MongoDB server helper.",
            "Step 2: Import Mongoose 9 to use its connection and model methods.",
            "Step 3: Start a temporary MongoDB 8 server.",
            "Step 4: Supply a temporary address through the environment; real deployments supply this value outside the source.",
            "Step 5: Collect notifications without printing variable event timing.",
            "Step 6: Record when the connection opens.",
            "Step 7: Record connection errors.",
            "Step 8: Record when the connection closes.",
            "Step 9: Disable command buffering so missing connections fail promptly.",
            "Step 10: Connect using the external setting and a five-second server selection limit.",
            "Step 11: Print the connected state and chosen database.",
            "Step 12: Confirm the connected event was received.",
            "Step 13: Close the shared Mongoose connection so Node can exit.",
            "Step 14: Stop the temporary database and release its resources.",
            "Step 15: The output is \"1 shop\\ntrue\"."
          ],
          "output": "1 shop\ntrue"
        }
      ],
      "keyPoints": [
        "Use Mongoose 9 on a supported Node version.",
        "Await connect before the server listens.",
        "Keep real connection strings outside source code.",
        "Buffer waiting and server selection have different timeouts.",
        "Connect once and disconnect during shutdown."
      ],
      "commonMistakes": [
        "Opening a new connection for every request wastes resources.",
        "Committing a connection string can expose credentials.",
        "An error listener does not replace catching a rejected connect promise."
      ],
      "links": [
        {
          "title": "Connecting to MongoDB",
          "url": "https://mongoosejs.com/docs/connections.html",
          "kind": "article",
          "language": "English",
          "why": "Explains connection options, buffering, and events together."
        }
      ]
    },
    {
      "topicId": "mg-schemas-models",
      "summary": "A schema describes document fields and rules. A model uses that schema to create, read, and change documents in a collection.",
      "syntax": [
        {
          "title": "Build a model",
          "language": "javascript",
          "code": "const schema = new mongoose.Schema({\n  name: { type: String, required: true, trim: true },\n  age: { type: Number, min: 0, default: 0 }\n}, { timestamps: true, collection: 'members' });\nconst Member = mongoose.model('Member', schema);",
          "parts": [
            {
              "part": "type: String",
              "meaning": "Store this field as text."
            },
            {
              "part": "required: true",
              "meaning": "Require a value that passes the type-specific required check."
            },
            {
              "part": "default: 0",
              "meaning": "Use zero when the field value is undefined."
            },
            {
              "part": "timestamps: true",
              "meaning": "Maintain createdAt and updatedAt date fields."
            },
            {
              "part": "collection: 'members'",
              "meaning": "Choose the collection name explicitly."
            },
            {
              "part": "mongoose.model('Member', schema)",
              "meaning": "Create the model class using this schema."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A blank form and its maker",
          "points": [
            "Picture a blank membership form with boxes for a name and age. A schema plays that role by describing fields, types, and rules.",
            "A model is the class made from that schema through mongoose.model(name, schema). Use the class to read and write a collection.",
            "By default, Mongoose makes the model name lowercase and plural for its collection name. For example, Member normally writes to members.",
            "Set the schema collection option or the third mongoose.model argument when the stored collection needs an exact name. Do this before using the model."
          ]
        },
        {
          "heading": "Choose the fields",
          "points": [
            "String, Number, Boolean, and Date describe text, numbers, true-or-false values, and dates. Schema.Types.ObjectId describes an ObjectId field, often used for another document identifier.",
            "Array describes a list; prefer a typed list such as [String] when values share a type. An empty array definition allows mixed values.",
            "Mixed means a field can hold different kinds of values without a fixed inner shape. Map stores entries under string keys with a chosen value type.",
            "A subdocument is an embedded value with its own schema. An array of subdocuments stores several such values and checks each against its schema."
          ]
        },
        {
          "heading": "Set useful rules",
          "points": [
            "required asks for a value, while default supplies one only when the value is undefined. A supplied null does not trigger a default.",
            "enum allows only listed values; min and max bound numbers. trim removes surrounding spaces, while lowercase converts text to lowercase before storage.",
            "unique requests a unique index; it is not a validator. Duplicate values fail at the database after the index exists, rather than producing a ValidationError.",
            "Use field rules to make the membership form specific: a required name, an allowed membership type and a non-negative age."
          ]
        },
        {
          "heading": "Create predictable documents",
          "points": [
            "new Model(values) makes a document in memory; await document.save() writes it. await Model.create(values) combines document creation and saving.",
            "timestamps: true adds createdAt and updatedAt. Mongoose records creation time and maintains update time for supported writes; print comparisons instead of changing dates here.",
            "Strict mode defaults to true and drops fields absent from the schema when saving. It does not clean unknown fields already stored elsewhere.",
            "__v is the default version key used by Mongoose versioning. It is not a counter that increases for every update or full concurrency protection."
          ]
        }
      ],
      "terms": [
        {
          "term": "model",
          "meaning": "A class built from a schema that reads and writes one collection."
        },
        {
          "term": "subdocument",
          "meaning": "An embedded value checked against its own schema."
        },
        {
          "term": "Mixed",
          "meaning": "A schema type that permits values without a fixed inner shape."
        },
        {
          "term": "Map",
          "meaning": "A schema type for string-keyed entries with a chosen value type."
        },
        {
          "term": "strict mode",
          "meaning": "A schema setting that excludes unknown fields from normal document saves."
        },
        {
          "term": "version key",
          "meaning": "A stored field used by Mongoose document versioning."
        }
      ],
      "examples": [
        {
          "title": "Defaults on save",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst schema = new mongoose.Schema({ _id: Number, name: { type: String, trim: true }, active: { type: Boolean, default: true } });\nconst Member = mongoose.model('Member', schema);\nconst member = new Member({ _id: 1, name: '  Mira  ' });\nawait member.save();\nconsole.log(member.name, member.active);\nawait mongoose.disconnect();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary MongoDB server helper.",
            "Step 2: Import Mongoose 9 to use its connection and model methods.",
            "Step 3: Start a temporary MongoDB 8 server.",
            "Step 4: Connect before creating documents.",
            "Step 5: Describe a trimmed name and a default active flag.",
            "Step 6: Build the Member model from its schema.",
            "Step 7: Create a document; trimming and defaults prepare its values.",
            "Step 8: Save the document using the model rules.",
            "Step 9: Print the trimmed name and supplied default.",
            "Step 10: Close the shared Mongoose connection so Node can exit.",
            "Step 11: Stop the temporary database and release its resources.",
            "Step 12: The output is \"Mira true\"."
          ],
          "output": "Mira true"
        },
        {
          "title": "An explicit collection and timestamps",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst address = new mongoose.Schema({ city: String }, { _id: false });\nconst schema = new mongoose.Schema({\n  _id: Number, email: { type: String, lowercase: true, trim: true, required: true },\n  role: { type: String, enum: ['reader', 'editor'], default: 'reader' },\n  age: { type: Number, min: 0, max: 120 }, address, tags: [String]\n}, { collection: 'members', timestamps: true });\nconst Member = mongoose.model('Member', schema);\nconst member = await Member.create({ _id: 1, email: '  MIRA@EXAMPLE.TEST  ', age: 20, address: { city: 'Pune' }, tags: ['new'], extra: 'ignored' });\nconsole.log(member.email, member.role, member.address.city);\nconsole.log(member.createdAt instanceof Date, member.updatedAt instanceof Date);\nconsole.log(member.toObject().extra === undefined, Member.collection.name);\nawait mongoose.disconnect();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary MongoDB server helper.",
            "Step 2: Import Mongoose 9 to use its connection and model methods.",
            "Step 3: Start a temporary MongoDB 8 server.",
            "Step 4: Connect before using the model.",
            "Step 5: Define a subdocument without a separate identifier.",
            "Step 6: Start the main document schema.",
            "Step 7: Require and normalize the email field.",
            "Step 8: Limit roles and choose a default.",
            "Step 9: Bound the age and add an address and typed list.",
            "Step 10: Choose the collection and enable timestamp fields.",
            "Step 11: Create the model after completing its schema.",
            "Step 12: Save normalized values while strict mode drops extra.",
            "Step 13: Print the stored email, default role, and embedded city.",
            "Step 14: Confirm both timestamps are dates without printing changing values.",
            "Step 15: Confirm the extra field is absent and print the collection name.",
            "Step 16: Close the shared Mongoose connection so Node can exit.",
            "Step 17: Stop the temporary database and release its resources.",
            "Step 18: The output is \"mira@example.test reader Pune\\ntrue true\\ntrue members\"."
          ],
          "output": "mira@example.test reader Pune\ntrue true\ntrue members"
        }
      ],
      "keyPoints": [
        "A schema describes fields; a model performs collection operations.",
        "Use an explicit collection name when naming must be exact.",
        "Defaults apply to undefined values.",
        "unique creates an index rather than a validator.",
        "Strict mode drops unknown fields on normal saves.",
        "The version key is not a universal update counter."
      ],
      "commonMistakes": [
        "Treating unique as a validator hides the need to handle duplicate-key errors.",
        "Expecting a default to replace null gives surprising data.",
        "Using Mixed everywhere removes useful shape checks."
      ],
      "links": [
        {
          "title": "Schemas",
          "url": "https://mongoosejs.com/docs/guide.html",
          "kind": "article",
          "language": "English",
          "why": "Shows field definitions, model creation, and schema options."
        }
      ]
    },
    {
      "topicId": "mg-validation",
      "summary": "Validation checks values against schema rules before saving. Update queries need runValidators enabled, and their checks are narrower than document validation.",
      "syntax": [
        {
          "title": "Built-in and custom rules",
          "language": "javascript",
          "code": "const schema = new mongoose.Schema({\n  score: { type: Number, required: true, min: 0, max: 100 },\n  code: { type: String, validate: { validator: value => value.startsWith('A'), message: 'Start with A' } }\n});\nawait Member.updateOne({ _id: id }, { $set: { score: 50 } }, { runValidators: true });",
          "parts": [
            {
              "part": "min: 0",
              "meaning": "Reject numbers below zero during validation."
            },
            {
              "part": "validator: value => value.startsWith('A')",
              "meaning": "Accept codes beginning with A."
            },
            {
              "part": "message: 'Start with A'",
              "meaning": "Provide a readable reason when the custom rule fails."
            },
            {
              "part": "runValidators: true",
              "meaning": "Enable supported update validators on changed paths."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Check the filled form",
          "points": [
            "Think of validation as checking a filled membership form before filing it. A missing required answer or an impossible age should stop the save.",
            "A validator is a rule that accepts or rejects a field value. Mongoose runs document validation on save(), and create() saves documents too.",
            "required rejects missing required values; min and max bound numbers. String rules minLength and maxLength limit character counts, while enum allows listed choices.",
            "match checks text against a regular expression, a pattern describing allowed text. Use a small pattern for simple formats rather than claiming complete address verification."
          ]
        },
        {
          "heading": "Write a rule of your own",
          "points": [
            "A custom validator is a function supplied through validate: { validator, message }. Return false when a value breaks your rule, and give a useful message.",
            "An async validator returns a promise; Mongoose waits for it and rejects validation if it rejects or resolves false. Database uniqueness still needs an index.",
            "required and default solve different problems: one checks presence, the other supplies an undefined value. A default may satisfy required without user input.",
            "Call await document.validate() to check a document without saving it. Like checking the form before filing, this finds rule failures without creating a stored record."
          ]
        },
        {
          "heading": "Read a useful error",
          "points": [
            "ValidationError groups failed checks in errors, keyed by path, meaning a field name such as age. Each validator failure includes kind and message.",
            "kind names the failed rule, such as min; message explains the failure. Read selected fields from the error instead of returning its whole internal object.",
            "Use request validation at the API door to reject unexpected input and give clear responses. Schema validation protects writes from other Mongoose code too.",
            "Zod checks request shapes before database work, while Mongoose checks model values. Neither prevents direct driver writes; MongoDB collection validation is a separate database feature."
          ]
        },
        {
          "heading": "Updates need special care",
          "points": [
            "Update queries skip validators by default. Add runValidators: true to supported update methods when changing fields that have rules.",
            "Update validators check only updated paths and supported operators. For example, $inc does not run numeric bounds validators, even when runValidators is true.",
            "Inside document validators, this is the document; inside update validators, this is the query. Use a regular function when you need that context.",
            "The second example first saves an invalid age through an unchecked update. Its fix enables validation, catches the failure, and writes a valid replacement."
          ]
        }
      ],
      "terms": [
        {
          "term": "validator",
          "meaning": "A rule that accepts or rejects a value."
        },
        {
          "term": "custom validator",
          "meaning": "A function you supply to check a field value."
        },
        {
          "term": "async validator",
          "meaning": "A validator whose promise must settle before validation completes."
        },
        {
          "term": "ValidationError",
          "meaning": "An error grouping failed schema checks by field path."
        },
        {
          "term": "path",
          "meaning": "A field name or dotted field location inside a document."
        },
        {
          "term": "runValidators",
          "meaning": "An update option enabling supported validators on changed fields."
        }
      ],
      "examples": [
        {
          "title": "Check without saving",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst Member = mongoose.model('Member', new mongoose.Schema({ age: { type: Number, min: 0 } }));\nconst member = new Member({ age: -1 });\ntry { await member.validate(); }\ncatch (error) { console.log(error.name, error.errors.age.kind); }\nconsole.log(await Member.countDocuments());\nawait mongoose.disconnect();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary MongoDB server helper.",
            "Step 2: Import Mongoose 9 to use its connection and model methods.",
            "Step 3: Start a temporary MongoDB 8 server.",
            "Step 4: Connect before checking the stored record count.",
            "Step 5: Attach a minimum-age validator to the model.",
            "Step 6: Build an invalid document without saving it.",
            "Step 7: Ask Mongoose to validate the document in memory.",
            "Step 8: Print the grouped error name and the failed minimum rule.",
            "Step 9: Confirm no document was saved.",
            "Step 10: Close the shared Mongoose connection so Node can exit.",
            "Step 11: Stop the temporary database and release its resources.",
            "Step 12: The output is \"ValidationError min\\n0\"."
          ],
          "output": "ValidationError min\n0"
        },
        {
          "title": "An unchecked update and its fix",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst schema = new mongoose.Schema({ _id: Number, age: { type: Number, required: true, min: 0 }, code: { type: String, validate: { validator: value => value.startsWith('A'), message: 'Start with A' } } });\nconst Member = mongoose.model('Member', schema);\nawait Member.create({ _id: 1, age: 20, code: 'A1' });\nawait Member.updateOne({ _id: 1 }, { $set: { age: -1 } });\nconsole.log((await Member.findById(1)).age);\ntry { await Member.updateOne({ _id: 1 }, { $set: { age: -2 } }, { runValidators: true }); }\ncatch (error) { console.log(error.name, error.errors.age.kind); }\nawait Member.updateOne({ _id: 1 }, { $set: { age: 21 } }, { runValidators: true });\nconsole.log((await Member.findById(1)).age);\nawait mongoose.disconnect();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary MongoDB server helper.",
            "Step 2: Import Mongoose 9 to use its connection and model methods.",
            "Step 3: Start a temporary MongoDB 8 server.",
            "Step 4: Connect before the update demonstration.",
            "Step 5: Define a required nonnegative age and a custom code check.",
            "Step 6: Build the model carrying these rules.",
            "Step 7: Create a valid starting record; create runs validation.",
            "Step 8: Demonstrate the bug: updateOne skips validation by default.",
            "Step 9: Print the invalid stored age to expose the bug.",
            "Step 10: Enable update validation while attempting another invalid age.",
            "Step 11: Print the validation error and failed rule.",
            "Step 12: Repair the data using a valid checked replacement.",
            "Step 13: Read the record again and print the repaired age.",
            "Step 14: Close the shared Mongoose connection so Node can exit.",
            "Step 15: Stop the temporary database and release its resources.",
            "Step 16: The output is \"-1\\nValidationError min\\n21\"."
          ],
          "output": "-1\nValidationError min\n21"
        }
      ],
      "keyPoints": [
        "save and create run document validation by default.",
        "validate checks without saving.",
        "Read validation failures through error.errors[path].",
        "Update queries need runValidators for supported checks.",
        "Update validation does not check every field or operator.",
        "Request checks and model checks protect different entry points."
      ],
      "commonMistakes": [
        "Forgetting runValidators lets update queries store values that save would reject.",
        "Assuming runValidators makes $inc enforce min or max is incorrect.",
        "Using an arrow function when reading validator this loses the intended context."
      ],
      "links": [
        {
          "title": "Validation",
          "url": "https://mongoosejs.com/docs/validation.html",
          "kind": "article",
          "language": "English",
          "why": "Explains built-in checks, custom rules, errors, and update limits."
        }
      ]
    },
    {
      "topicId": "mg-queries",
      "summary": "Mongoose queries describe which documents to read and how to return them. Chain options before awaiting the query, and use lean for simple read-only results.",
      "syntax": [
        {
          "title": "Build and execute a query",
          "language": "javascript",
          "code": "const rows = await Member.find({ active: true })\n  .where('age').gte(18)\n  .sort({ name: 1, _id: 1 }).skip(0).limit(10)\n  .select('name age -_id').lean().exec();",
          "parts": [
            {
              "part": ".where('age').gte(18)",
              "meaning": "Keep ages greater than or equal to eighteen."
            },
            {
              "part": ".sort({ name: 1, _id: 1 })",
              "meaning": "Sort names ascending and break ties with identifiers."
            },
            {
              "part": ".select('name age -_id')",
              "meaning": "Return name and age while excluding the identifier."
            },
            {
              "part": ".lean()",
              "meaning": "Return plain JavaScript objects rather than Mongoose documents."
            },
            {
              "part": ".exec()",
              "meaning": "Execute the query and return a promise."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Write a request before sending it",
          "points": [
            "A Mongoose query is like a written shopping list: you can add instructions before sending it. Building the list alone does not fetch documents.",
            "A thenable is an object with a then method that await can use. Mongoose queries are thenable objects, rather than ordinary promises.",
            "Await a query or call exec() to run it; exec() returns a promise. Do not await the same query twice; build another query instead.",
            "find(filter) returns an array, including an empty array when nothing matches. findOne(filter) returns one matching document or null, so check before reading its fields."
          ]
        },
        {
          "heading": "Choose the read method",
          "points": [
            "findById(id) looks for one _id and returns a document or null. It is a convenient form of findOne({ _id: id }).",
            "countDocuments(filter) returns the number of matching documents without fetching them as results. Counting still costs database work, especially across many matches.",
            "exists(filter) returns a small object containing _id when a match exists, otherwise null. Convert that result with Boolean when you need true or false.",
            "Use sort when one chosen result must be predictable. An unsorted findOne does not promise which matching document you receive when several records match."
          ]
        },
        {
          "heading": "Add instructions to the list",
          "points": [
            "Chaining means calling query methods one after another before execution. where adds field conditions; sort sets order; skip drops results; limit caps their number.",
            "select chooses returned fields: select(\"name age\") includes those fields, while select(\"-password\") excludes password. The identifier remains included unless you explicitly exclude it.",
            "In general, do not mix included and excluded fields in one selection, except excluding _id. The example removes _id while including names for clean output.",
            "lean() returns plain objects instead of Mongoose documents, reducing memory and preparation work. These objects lack document methods, save(), and virtuals, meaning calculated document properties."
          ]
        },
        {
          "heading": "Types and unknown filters",
          "points": [
            "Casting converts filter values to schema types before sending the query. A valid string identifier becomes an ObjectId when the schema uses ObjectId identifiers.",
            "CastError means a value cannot become the required type; it is different from a missing record. Catch it rather than treating every failed read as null.",
            "strictQuery controls filters on unknown schema fields; Mongoose 9 defaults to false, so they remain. Setting true removes them and may widen the search.",
            "Build filters from approved fields instead of passing raw request objects. Finish the shopping list deliberately: choose conditions, fields, ordering, and result shape before awaiting."
          ]
        }
      ],
      "terms": [
        {
          "term": "thenable",
          "meaning": "An object with a then method that can be used by await."
        },
        {
          "term": "chaining",
          "meaning": "Adding query instructions through successive method calls."
        },
        {
          "term": "lean",
          "meaning": "A query option that returns plain objects without Mongoose document features."
        },
        {
          "term": "virtual",
          "meaning": "A calculated document property that is not stored as its own field."
        },
        {
          "term": "CastError",
          "meaning": "An error raised when a value cannot become the schema type."
        },
        {
          "term": "strictQuery",
          "meaning": "A setting controlling unknown schema fields in query filters."
        }
      ],
      "examples": [
        {
          "title": "Select plain results",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst Member = mongoose.model('Member', new mongoose.Schema({ _id: Number, name: String }));\nawait Member.create([{ _id: 2, name: 'Zoe' }, { _id: 1, name: 'Mira' }]);\nconst rows = await Member.find().sort({ _id: 1 }).select('name -_id').lean();\nconsole.log(JSON.stringify(rows));\nconsole.log(await Member.findById(9));\nawait mongoose.disconnect();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary MongoDB server helper.",
            "Step 2: Import Mongoose 9 to use its connection and model methods.",
            "Step 3: Start a temporary MongoDB 8 server.",
            "Step 4: Connect before querying.",
            "Step 5: Use fixed numeric identifiers for predictable reads.",
            "Step 6: Create two records in an order different from the requested sort.",
            "Step 7: Sort by identifier, select names, and return plain objects.",
            "Step 8: Print only the selected fields in stable order.",
            "Step 9: Print null because identifier nine does not exist.",
            "Step 10: Close the shared Mongoose connection so Node can exit.",
            "Step 11: Stop the temporary database and release its resources.",
            "Step 12: The output is \"[{\\\"name\\\":\\\"Mira\\\"},{\\\"name\\\":\\\"Zoe\\\"}]\\nnull\"."
          ],
          "output": "[{\"name\":\"Mira\"},{\"name\":\"Zoe\"}]\nnull"
        },
        {
          "title": "Chaining, casting, and missing values",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst Member = mongoose.model('Member', new mongoose.Schema({ name: String, age: Number }));\nawait Member.create({ _id: '000000000000000000000001', name: 'Mira', age: 20 });\nconst query = Member.find().where('age').gte(18).sort({ age: 1, _id: 1 }).skip(0).limit(2).select('name -_id').lean();\nconsole.log(JSON.stringify(await query.exec()));\nconsole.log((await Member.findById('000000000000000000000001')).name);\nconsole.log(await Member.countDocuments({ age: { $gte: 18 } }));\nconsole.log(Boolean(await Member.exists({ name: 'Mira' })));\nconsole.log(JSON.stringify(await Member.find({ age: 99 })));\nconsole.log(await Member.findOne({ age: 99 }));\ntry { await Member.findById('bad'); }\ncatch (error) { console.log(error.name); }\nawait mongoose.disconnect();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary MongoDB server helper.",
            "Step 2: Import Mongoose 9 to use its connection and model methods.",
            "Step 3: Start a temporary MongoDB 8 server.",
            "Step 4: Connect before building the read queries.",
            "Step 5: Keep the default ObjectId identifier type to demonstrate casting.",
            "Step 6: Create one record using a fixed valid identifier string.",
            "Step 7: Build the conditions, stable sort, paging, selected fields, and plain result shape.",
            "Step 8: Execute once and print the selected plain result.",
            "Step 9: Find the record after Mongoose casts the identifier string.",
            "Step 10: Print the number of adult records.",
            "Step 11: Convert the existence result into a boolean.",
            "Step 12: Print the empty array returned by find.",
            "Step 13: Print the null returned by findOne.",
            "Step 14: Attempt a read with an identifier that cannot be cast.",
            "Step 15: Print CastError to distinguish invalid input from no match.",
            "Step 16: Close the shared Mongoose connection so Node can exit.",
            "Step 17: Stop the temporary database and release its resources.",
            "Step 18: The output is \"[{\\\"name\\\":\\\"Mira\\\"}]\\nMira\\n1\\ntrue\\n[]\\nnull\\nCastError\"."
          ],
          "output": "[{\"name\":\"Mira\"}]\nMira\n1\ntrue\n[]\nnull\nCastError"
        }
      ],
      "keyPoints": [
        "Queries run when awaited or executed.",
        "find returns an array; findOne and findById can return null.",
        "select controls returned fields.",
        "lean removes document methods and virtuals.",
        "Casting failures throw CastError.",
        "strictQuery defaults to false in Mongoose 9."
      ],
      "commonMistakes": [
        "Calling save on a lean result fails because it is a plain object.",
        "Awaiting the same query again causes an execution error.",
        "Removing unknown filter fields can accidentally create an unrestricted query."
      ],
      "links": [
        {
          "title": "Queries",
          "url": "https://mongoosejs.com/docs/queries.html",
          "kind": "article",
          "language": "English",
          "why": "Introduces query execution and readable method chains."
        }
      ]
    },
    {
      "topicId": "mg-write-methods",
      "summary": "Choose a write method based on the rules you need and whether you need the changed document back. Use atomic operators for changes that must survive concurrent requests.",
      "syntax": [
        {
          "title": "Edit a loaded document",
          "language": "javascript",
          "code": "const member = await Member.findById(id);\nif (!member) throw new Error('Missing member');\nmember.name = 'Mira';\nawait member.save();",
          "parts": [
            {
              "part": "member.name = 'Mira'",
              "meaning": "Change the loaded document in memory."
            },
            {
              "part": "await member.save()",
              "meaning": "Validate and save tracked changes using document middleware."
            }
          ]
        },
        {
          "title": "Update without returning a document",
          "language": "javascript",
          "code": "const result = await Member.updateOne(\n  { _id: id },\n  { $set: { name: 'Mira' } },\n  { runValidators: true }\n);",
          "parts": [
            {
              "part": "{ _id: id }",
              "meaning": "Choose the document to update."
            },
            {
              "part": "$set: { name: 'Mira' }",
              "meaning": "Replace only the name field."
            },
            {
              "part": "runValidators: true",
              "meaning": "Check supported validators on updated paths."
            }
          ]
        },
        {
          "title": "Update and return the result",
          "language": "javascript",
          "code": "const member = await Member.findOneAndUpdate(\n  { _id: id },\n  { $inc: { visits: 1 } },\n  { returnDocument: 'after' }\n);",
          "parts": [
            {
              "part": "$inc: { visits: 1 }",
              "meaning": "Add one to the stored value in a single atomic update."
            },
            {
              "part": "returnDocument: 'after'",
              "meaning": "Return the document after applying the update."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Three ways to change a form",
          "points": [
            "Imagine changing a form in a filing cabinet: fetch and edit it, send a correction, or request the corrected form back. Each choice suits different work.",
            "A round trip is one request to the database and its reply. Loading then saving usually needs two round trips; a direct update usually needs one.",
            "Document middleware means functions attached to document actions, such as save. A hook is one such function that runs before or after an action.",
            "These are Mongoose hooks, separate from Express middleware. Define hooks on the schema before creating the model so Mongoose attaches them to its operations."
          ]
        },
        {
          "heading": "Load, change, and save",
          "points": [
            "Read a document, change its fields, and await doc.save(). This runs document validation and save middleware, which is useful when rules need the loaded document.",
            "Mongoose tracks changes and sends changed fields for an existing document rather than replacing the entire document. A new document instead needs an insert.",
            "If the document is already loaded for other work, saving needs only the write trip. Count two trips when your workflow first reads it specifically to edit.",
            "In Mongoose 9, pre hooks no longer receive next. Use a normal function for synchronous work, or an async function when the hook needs to await something."
          ]
        },
        {
          "heading": "Send a direct correction",
          "points": [
            "updateOne changes one matching document; updateMany changes all matching documents. They return write counts, rather than the changed documents, so inspect matchedCount and modifiedCount.",
            "Use an update operator, such as $set to replace selected field values or $inc to add a number. This states the change directly inside the command.",
            "Model update queries do not run save middleware or document validation by default. They can run their own query middleware, whose this value is the query.",
            "Pass runValidators: true for supported update checks, but remember the earlier limits. In particular, it does not make $inc check a minimum or maximum."
          ]
        },
        {
          "heading": "Ask for the resulting form",
          "points": [
            "findOneAndUpdate finds a matching document, changes it, and returns a document in one database command. findByIdAndUpdate chooses by _id instead of a general filter.",
            "By default, both return the document from before the change. Pass new: true or returnDocument: \"after\" when your response needs the changed values.",
            "A null result means no document matched when no insertion was requested. Check this before reading returned fields, just as you would after findOne.",
            "These methods use query validation options and query middleware, rather than save hooks. Asking for the changed document does not turn the operation into doc.save()."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Use save when a loaded document needs document validation and save hooks. For example, a profile edit may need a rule involving several existing fields.",
            "Use updateOne for a simple atomic change when write counts are enough. Atomic means one document change completes as a single unit, without partially applied fields.",
            "Use findOneAndUpdate when you need the result back immediately, such as a counter response. Choose returnDocument: \"after\" explicitly so the caller sees the new value.",
            "An interview rule of thumb: choose save for document behavior, updateOne for direct changes, and findOneAndUpdate for returned data. Add validation options deliberately to query updates."
          ]
        },
        {
          "heading": "Concurrency, removal, and batches",
          "points": [
            "Concurrency means several requests act at once; reading a value then saving a replacement can lose another change. $inc changes the current stored value atomically.",
            "For a stock decrease, include a sufficient-stock condition in the update filter as well as $inc. The atomic operator alone does not enforce your business limits.",
            "deleteOne returns deletion counts; findByIdAndDelete returns the removed document or null. Neither runs save hooks, so attach deletion behavior to the matching deletion middleware.",
            "create saves documents with save hooks; insertMany validates documents but skips save hooks; bulkWrite sends several writes together. bulkWrite has separate middleware and operation-specific validation limits."
          ]
        }
      ],
      "terms": [
        {
          "term": "round trip",
          "meaning": "One database request and its reply."
        },
        {
          "term": "document middleware",
          "meaning": "Functions that run around actions on a Mongoose document."
        },
        {
          "term": "hook",
          "meaning": "A function attached before or after a Mongoose operation."
        },
        {
          "term": "query middleware",
          "meaning": "Functions that run around query operations with the query as their context."
        },
        {
          "term": "atomic",
          "meaning": "Completing a single document change as one unit."
        },
        {
          "term": "concurrency",
          "meaning": "Several requests performing work at the same time."
        }
      ],
      "examples": [
        {
          "title": "Save a loaded document",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst Member = mongoose.model('Member', new mongoose.Schema({ _id: Number, name: String }));\nawait Member.create({ _id: 1, name: 'Mira' });\nconst member = await Member.findById(1);\nmember.name = 'Nila';\nawait member.save();\nconsole.log((await Member.findById(1)).name);\nawait mongoose.disconnect();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary MongoDB server helper.",
            "Step 2: Import Mongoose 9 to use its connection and model methods.",
            "Step 3: Start a temporary MongoDB 8 server.",
            "Step 4: Connect before writing.",
            "Step 5: Build a small model for a document edit.",
            "Step 6: Save the starting record.",
            "Step 7: Load the document for editing.",
            "Step 8: Change one tracked field.",
            "Step 9: Save only the changed field on this existing document.",
            "Step 10: Read the record again to confirm the stored new name.",
            "Step 11: Close the shared Mongoose connection so Node can exit.",
            "Step 12: Stop the temporary database and release its resources.",
            "Step 13: The output is \"Nila\"."
          ],
          "output": "Nila"
        },
        {
          "title": "Hooks and atomic query writes",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nlet saves = 0;\nconst schema = new mongoose.Schema({ _id: Number, visits: { type: Number, min: 0 }, name: String });\nschema.pre('save', function () { saves += 1; });\nconst Member = mongoose.model('Member', schema);\nawait Member.create({ _id: 1, visits: 0, name: 'Mira' });\nconst member = await Member.findById(1);\nmember.name = 'Nila';\nawait member.save();\nconst result = await Member.updateOne({ _id: 1 }, { $inc: { visits: 1 } });\nconst updated = await Member.findOneAndUpdate({ _id: 1 }, { $inc: { visits: 1 } }, { returnDocument: 'after' });\nconsole.log(result.matchedCount, result.modifiedCount);\nconsole.log(updated.name, updated.visits, saves);\nconst removed = await Member.findByIdAndDelete(1);\nconsole.log(removed.name, await Member.countDocuments());\nawait mongoose.disconnect();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary MongoDB server helper.",
            "Step 2: Import Mongoose 9 to use its connection and model methods.",
            "Step 3: Start a temporary MongoDB 8 server.",
            "Step 4: Connect before the write workflow.",
            "Step 5: Count save hooks to make middleware behavior visible.",
            "Step 6: Define the fields and a numeric lower bound.",
            "Step 7: Register a synchronous Mongoose 9 save hook without next.",
            "Step 8: Compile the model after registering the hook.",
            "Step 9: Create the record; its save hook runs once.",
            "Step 10: Load the existing document.",
            "Step 11: Change its name in memory.",
            "Step 12: Save the edit; the save hook runs again.",
            "Step 13: Increment the stored counter directly without running save hooks.",
            "Step 14: Increment again and request the changed document.",
            "Step 15: Print how many documents matched and changed.",
            "Step 16: Print the saved name, current counter, and two save-hook calls.",
            "Step 17: Remove the record and receive the deleted document.",
            "Step 18: Print its name and confirm no documents remain.",
            "Step 19: Close the shared Mongoose connection so Node can exit.",
            "Step 20: Stop the temporary database and release its resources.",
            "Step 21: The output is \"1 1\\nNila 2 2\\nNila 0\"."
          ],
          "output": "1 1\nNila 2 2\nNila 0"
        },
        {
          "title": "Bug: returning the old counter",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst Member = mongoose.model('Member', new mongoose.Schema({ _id: Number, visits: Number }));\nawait Member.create({ _id: 1, visits: 0 });\nconst before = await Member.findByIdAndUpdate(1, { $inc: { visits: 1 } });\nconsole.log(before.visits);\nconsole.log((await Member.findById(1)).visits);\nconst after = await Member.findByIdAndUpdate(1, { $inc: { visits: 1 } }, { returnDocument: 'after' });\nconsole.log(after.visits);\nawait mongoose.disconnect();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary MongoDB server helper.",
            "Step 2: Import Mongoose 9 to use its connection and model methods.",
            "Step 3: Start a temporary MongoDB 8 server.",
            "Step 4: Connect before reproducing the returned-value bug.",
            "Step 5: Build a counter model with a fixed numeric identifier.",
            "Step 6: Create the zero starting value.",
            "Step 7: Increment without a return option; the returned document is the old version.",
            "Step 8: Print zero, which would be a stale response.",
            "Step 9: Read the database to prove the stored counter is already one.",
            "Step 10: Fix the return option while incrementing again.",
            "Step 11: Print two from the document returned after the update.",
            "Step 12: Close the shared Mongoose connection so Node can exit.",
            "Step 13: Stop the temporary database and release its resources.",
            "Step 14: The output is \"0\\n1\\n2\"."
          ],
          "output": "0\n1\n2"
        }
      ],
      "keyPoints": [
        "Loading and saving runs document validation and save hooks.",
        "Updates return counts unless you choose a find-and-update method.",
        "Query updates need explicit supported validation checks.",
        "Find-and-update returns the old document by default.",
        "Use atomic operators and suitable filters for concurrent changes.",
        "Mongoose 9 pre hooks use functions or promises without next."
      ],
      "commonMistakes": [
        "Returning the default findByIdAndUpdate result sends stale values to the caller.",
        "Expecting updateOne to trigger save hooks skips required behavior.",
        "Reading a counter and saving its replacement can lose concurrent increments.",
        "Assuming bulkWrite behaves like repeated save calls gives incorrect hook and validation expectations."
      ],
      "links": [
        {
          "title": "How to Use findOneAndUpdate in Mongoose",
          "url": "https://mongoosejs.com/docs/tutorials/findoneandupdate.html",
          "kind": "article",
          "language": "English",
          "why": "Explains returned documents and atomic update choices with short examples."
        }
      ]
    },
    {
      "topicId": "mg-populate",
      "summary": "References keep related records separate. Populate fetches those records so a response can include their details.",
      "syntax": [
        {
          "title": "Store an author reference",
          "language": "javascript",
          "code": "const postSchema = new Schema({\n  author: { type: Schema.Types.ObjectId, ref: 'User' }\n});",
          "parts": [
            {
              "part": "Schema.Types.ObjectId",
              "meaning": "Use the same identifier type as the referenced document."
            },
            {
              "part": "ref: 'User'",
              "meaning": "Look for the registered model named User when populating this field."
            }
          ]
        },
        {
          "title": "Several paths and another level",
          "language": "javascript",
          "code": "const posts = await Post.find()\n  .populate({ path: 'author', select: 'name team', populate: { path: 'team', select: 'name' } })\n  .populate({ path: 'reviewers', select: 'name' })\n  .lean();",
          "parts": [
            {
              "part": "path: 'author'",
              "meaning": "Replace the author identifier with its matching document."
            },
            {
              "part": "select: 'name team'",
              "meaning": "Fetch these fields, plus _id unless excluded."
            },
            {
              "part": "populate: { path: 'team', select: 'name' }",
              "meaning": "Follow the author's team reference as another level."
            },
            {
              "part": ".lean()",
              "meaning": "Return plain objects for both posts and populated records."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Follow a stored address",
          "points": [
            "Imagine a book card that stores a shelf number instead of copying every page. A reference works like that shelf number.",
            "A reference is an identifier pointing to another document. A post can store its author identifier while the author details live elsewhere. Many posts can point to the same author without storing several copies of the author details.",
            "Populate means fetching a referenced document and replacing the identifier in the returned result. The stored post still keeps its identifier.",
            "The ref setting names a registered model, such as User. Use the model name exactly, including its spelling and capital letters."
          ]
        },
        {
          "heading": "Describe and fetch the relationship",
          "points": [
            "For ordinary ObjectId identifiers, declare type: Schema.Types.ObjectId and ref: 'User'. The reference type must match the target identifier type.",
            "Call populate on the query before awaiting it. Reading post.author.name then works because author now contains the fetched document. Saving the populated post does not automatically save changes made to its author document.",
            "The select option chooses fields from the referenced document. Select name when the response needs a label rather than every author detail. Excluding _id requires an explicit -_id selection when you only want the name.",
            "The first example follows the shelf number from the opening comparison. It prints the author name without copying that name into storage."
          ]
        },
        {
          "heading": "Follow several addresses",
          "points": [
            "A path is a field location, such as author or reviewers. Populate several paths by chaining calls or passing an array of options. Give each path its own options when the requested fields differ.",
            "An array of references stores several identifiers in one field. Populating it returns the matching documents instead of those stored identifiers.",
            "Nested populate follows a reference inside an already fetched document. Fetching an author and then their team needs another level of work.",
            "Keep required connecting fields in select when following another level. Excluding the author's team identifier prevents that next step from finding its target."
          ]
        },
        {
          "heading": "Handle missing records and read results",
          "points": [
            "By default, a missing single referenced document becomes null. Check for null before reading its name, even when the original identifier exists. Deleting the author does not automatically delete posts that reference it.",
            "Missing targets are removed from populated arrays by default. If none remain, the result is an empty array rather than an error.",
            "Virtual populate is a relationship defined through matching fields without storing a reference array. It can fetch posts matching an author identifier.",
            "Lean returns plain objects and also applies to populated results. Those objects have no document save method, so use them for read responses. Keep a separate write query when a user later changes those records."
          ]
        },
        {
          "heading": "Count the work",
          "points": [
            "Populate sends separate database queries; it is not a database join. A join combines matching records while the database processes a request.",
            "Budget extra queries for each populated path and each nested level. Mongoose can combine identifiers across parent documents instead of querying each parent separately.",
            "The exact query count can grow with different target models or special options. The perDocumentLimit option can require separate queries for individual parents.",
            "Avoid awaiting populate inside a loop over posts. The third example fixes that pattern by populating one query returning the whole selected group. The output stays the same, but the fixed version avoids repeating that fetch for each post."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Use populate for a few documents in an API response. Keep the requested fields and relationship depth small enough to explain clearly during review.",
            "Use $lookup, a database stage that matches collections, when filtering or grouping needs related records inside MongoDB. Plan the indexes for those matches.",
            "Embed when the data is always read together and fits the parent. Embedding stores related values directly, avoiding another fetch for each relationship.",
            "A useful interview rule is: choose the reading pattern first, then the relationship tool. Measure common requests before adding deeper populated paths everywhere."
          ]
        }
      ],
      "terms": [
        {
          "term": "reference",
          "meaning": "An identifier that points to another document."
        },
        {
          "term": "populate",
          "meaning": "Fetching referenced records and placing them in the returned result."
        },
        {
          "term": "path",
          "meaning": "A field location within a document."
        },
        {
          "term": "nested populate",
          "meaning": "Following another reference inside a populated record."
        },
        {
          "term": "virtual populate",
          "meaning": "Fetching related records through matching fields without a stored reference array."
        },
        {
          "term": "join",
          "meaning": "Combining matching records while the database processes a request."
        }
      ],
      "examples": [
        {
          "title": "Read one author",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst mongo = await MongoMemoryServer.create();\nawait mongoose.connect(mongo.getUri());\nconst User = mongoose.model('User', new mongoose.Schema({ name: String }));\nconst Post = mongoose.model('Post', new mongoose.Schema({ author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } }));\nconst user = await User.create({ name: 'Mira' });\nawait Post.create({ author: user._id });\nconst post = await Post.findOne().populate('author', 'name');\nconsole.log(post.author.name);\nawait mongoose.disconnect();\nawait mongo.stop();",
          "walkthrough": [
            "Step 1: Import the helper for an in-memory server that stands in for real MongoDB, whether Atlas or local.",
            "Step 2: Import Mongoose for the schema and queries.",
            "Step 3: Start the temporary MongoDB server.",
            "Step 4: Connect Mongoose to the temporary database.",
            "Step 5: Register the target model under the name User.",
            "Step 6: Point author at the registered User model.",
            "Step 7: Store the author whose identifier the post will reference.",
            "Step 8: Store only the author identifier in the post.",
            "Step 9: Fetch the post and replace author with its name and identifier.",
            "Step 10: Print the fetched name instead of the stored identifier.",
            "Step 11: Close the database connection.",
            "Step 12: Stop the temporary database so the process can finish.",
            "Step 13: The output is Mira."
          ],
          "output": "Mira"
        },
        {
          "title": "Read teams and reviewers, including missing targets",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst mongo = await MongoMemoryServer.create();\nawait mongoose.connect(mongo.getUri());\nconst Team = mongoose.model('Team', new mongoose.Schema({ name: String }));\nconst User = mongoose.model('User', new mongoose.Schema({ name: String, team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' } }));\nconst Post = mongoose.model('Post', new mongoose.Schema({ _id: Number, author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, reviewers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }] }));\nconst team = await Team.create({ name: 'Support' });\nconst user = await User.create({ name: 'Mira', team: team._id });\nconst gone = new mongoose.Types.ObjectId();\nawait Post.create([{ _id: 1, author: user._id, reviewers: [user._id, gone] }, { _id: 2, author: gone, reviewers: [gone] }]);\nconst posts = await Post.find().sort({ _id: 1 }).populate({ path: 'author', select: 'name team', populate: { path: 'team', select: 'name' } }).populate('reviewers', 'name').lean();\nconsole.log(posts[0].author.name, posts[0].author.team.name, posts[0].reviewers.length);\nconsole.log(posts[1].author === null, posts[1].reviewers.length);\nconsole.log(typeof posts[0].author.save);\nawait mongoose.disconnect();\nawait mongo.stop();",
          "walkthrough": [
            "Step 1: Import the helper for an in-memory server that stands in for real MongoDB, whether Atlas or local.",
            "Step 2: Import Mongoose for the schema and queries.",
            "Step 3: Start the temporary MongoDB server.",
            "Step 4: Connect Mongoose to the temporary database.",
            "Step 5: Register the target for the nested relationship.",
            "Step 6: Give each author a reference to their team.",
            "Step 7: Declare a single reference and an array of references.",
            "Step 8: Create the record for the second relationship level.",
            "Step 9: Connect the author to the team.",
            "Step 10: Make an identifier with no matching user.",
            "Step 11: Store both existing and missing references for comparison.",
            "Step 12: Populate both paths and the team level, returning plain objects in a fixed post order.",
            "Step 13: Show the nested result and the removal of the missing reviewer.",
            "Step 14: Show null for the missing author and an empty reviewers array.",
            "Step 15: Confirm the populated author is also a plain object.",
            "Step 16: Close the database connection.",
            "Step 17: Stop the temporary database so the process can finish.",
            "Step 18: The output is Mira Support 1; true 0; undefined."
          ],
          "output": "Mira Support 1\ntrue 0\nundefined"
        },
        {
          "title": "Fix populate inside a loop",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst mongo = await MongoMemoryServer.create();\nawait mongoose.connect(mongo.getUri());\nconst User = mongoose.model('User', new mongoose.Schema({ name: String }));\nconst Post = mongoose.model('Post', new mongoose.Schema({ _id: Number, author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } }));\nconst user = await User.create({ name: 'Mira' });\nawait Post.create([{ _id: 1, author: user._id }, { _id: 2, author: user._id }]);\nconst slow = await Post.find().sort({ _id: 1 });\nfor (const post of slow) await post.populate('author', 'name');\nconsole.log(slow.map(post => post.author.name).join(','));\nconst fixed = await Post.find().sort({ _id: 1 }).populate('author', 'name');\nconsole.log(fixed.map(post => post.author.name).join(','));\nawait mongoose.disconnect();\nawait mongo.stop();",
          "walkthrough": [
            "Step 1: Import the helper for an in-memory server that stands in for real MongoDB, whether Atlas or local.",
            "Step 2: Import Mongoose for the schema and queries.",
            "Step 3: Start the temporary MongoDB server.",
            "Step 4: Connect Mongoose to the temporary database.",
            "Step 5: Register the referenced model.",
            "Step 6: Declare the author relationship.",
            "Step 7: Create the shared author.",
            "Step 8: Create two posts that can share one author fetch.",
            "Step 9: Load posts without populated authors, setting up the inefficient pattern.",
            "Step 10: Demonstrate the bug: each loop iteration separately fetches an author.",
            "Step 11: Show that correct values can hide unnecessary database work.",
            "Step 12: Fix the pattern by letting one populate operation handle all posts.",
            "Step 13: Print the same names after the fix.",
            "Step 14: Close the database connection.",
            "Step 15: Stop the temporary database so the process can finish.",
            "Step 16: The output is Mira,Mira; Mira,Mira."
          ],
          "output": "Mira,Mira\nMira,Mira"
        }
      ],
      "keyPoints": [
        "References store identifiers; populate changes returned results.",
        "ref names a registered model.",
        "Select fields and keep relationship depth small.",
        "Missing single targets become null; missing array targets disappear by default.",
        "Populate can batch parents but still adds database queries.",
        "Choose populate, $lookup or embedding from the reading pattern."
      ],
      "commonMistakes": [
        "Using a collection name instead of the registered model name in ref can cause a missing model error.",
        "Reading a populated field without checking for null can crash a request.",
        "Populating each document inside a loop repeats work unnecessarily."
      ],
      "links": [
        {
          "title": "Mongoose Populate",
          "url": "https://mongoosejs.com/docs/populate.html",
          "kind": "article",
          "language": "English",
          "why": "Small examples show references, selected fields and missing records."
        }
      ]
    },
    {
      "topicId": "mg-middleware-virtuals",
      "summary": "Mongoose hooks run logic around database operations. Virtuals, methods and statics add useful behavior to documents and models.",
      "syntax": [
        {
          "title": "Register a pre hook",
          "language": "javascript",
          "code": "schema.pre('save', async function() {\n  this.name = this.name.trim();\n});",
          "parts": [
            {
              "part": "'save'",
              "meaning": "Run the hook before saving a document."
            },
            {
              "part": "async function()",
              "meaning": "Return a promise without a next callback."
            }
          ]
        },
        {
          "title": "Add document and model helpers",
          "language": "javascript",
          "code": "schema.virtual('fullName').get(function() { return this.first + ' ' + this.last; });\nschema.methods.greet = function() { return this.fullName; };\nschema.statics.total = function() { return this.countDocuments(); };",
          "parts": [
            {
              "part": "virtual('fullName')",
              "meaning": "Declare a computed property."
            },
            {
              "part": "schema.methods.greet",
              "meaning": "Attach an instance method."
            },
            {
              "part": "schema.statics.total",
              "meaning": "Attach a model static."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Attach behavior at the right place",
          "points": [
            "Think of a workshop checklist before and after a task. Hooks are functions around operations; pre runs before and post runs after successful completion.",
            "Use hooks around save, validate, deleteOne, find or findOneAndUpdate. Common jobs include hashing a secret before saving, setting fields or deleting dependent records.",
            "In document middleware, this is the document; in query middleware, this is the query. deleteOne needs explicit document options for document hooks.",
            "Mongoose 9 pre hooks use async functions or returned promises for asynchronous work. They no longer receive next; updateOne never triggers save hooks."
          ]
        },
        {
          "heading": "Add convenient helpers",
          "points": [
            "A virtual is a computed property that is not stored, such as fullName. Enable toJSON: { virtuals: true } to include it in JSON.",
            "An instance method runs on one document; a static runs on the model. Use these helpers to keep related operations beside their schema.",
            "Register behavior before creating the model, so Mongoose includes the checklist. Use ordinary functions where this must refer to a document or query.",
            "The example trims a first name before saving and computes fullName later. Its method formats one greeting; its static counts all matching records."
          ]
        }
      ],
      "terms": [
        {
          "term": "hook",
          "meaning": "A hook runs a function around a named Mongoose operation."
        },
        {
          "term": "virtual",
          "meaning": "A virtual computes a property without storing it."
        },
        {
          "term": "instance method",
          "meaning": "An instance method belongs to an individual document."
        },
        {
          "term": "static",
          "meaning": "A static is a function called on the model."
        }
      ],
      "examples": [
        {
          "title": "Add a hook and helpers",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nconst schema = new mongoose.Schema({ first: String, last: String }, { toJSON: { virtuals: true } });\nschema.pre('save', async function() { this.first = this.first.trim(); });\nschema.virtual('fullName').get(function() { return `${this.first} ${this.last}`; });\nschema.methods.greet = function() { return `Hello ${this.fullName}`; };\nschema.statics.total = function() { return this.countDocuments(); };\nconst Member = mongoose.model('Member', schema);\nconst member = await Member.create({ first: ' Mira ', last: 'Sen' });\nconsole.log(member.greet());\nconsole.log(member.toJSON().fullName);\nconsole.log(await Member.total());\nawait mongoose.disconnect();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper.",
            "Step 2: Import Mongoose.",
            "Step 3: Start the temporary server.",
            "Step 4: Connect Mongoose.",
            "Step 5: Enable virtual properties in JSON output.",
            "Step 6: Register an async pre hook without a next callback.",
            "Step 7: Compute a full name without storing another field.",
            "Step 8: Attach a helper to each document.",
            "Step 9: Attach a counting helper to the model.",
            "Step 10: Create the model after registering behavior.",
            "Step 11: Save a document, which runs the trimming hook.",
            "Step 12: Print the instance method result.",
            "Step 13: Print the virtual included by JSON conversion.",
            "Step 14: Print the static helper result.",
            "Step 15: Close the Mongoose connection.",
            "Step 16: Stop the temporary server."
          ],
          "output": "Hello Mira Sen\nMira Sen\n1"
        }
      ],
      "keyPoints": [
        "Register hooks before creating a model.",
        "Mongoose 9 pre hooks do not receive next.",
        "Query hooks and document hooks have different this values.",
        "Virtuals are computed and are not stored."
      ],
      "commonMistakes": [
        "Using an arrow function where this is needed loses the document or query context.",
        "Expecting updateOne to run save hooks skips the intended logic.",
        "Relying on a delete hook alone does not make a cascade atomic."
      ],
      "links": [
        {
          "title": "Middleware",
          "url": "https://mongoosejs.com/docs/middleware.html",
          "kind": "article",
          "language": "English",
          "why": "Lists hook types and explains their this values."
        }
      ]
    },
    {
      "topicId": "mg-errors",
      "summary": "Database failures need different HTTP answers. Classify expected input problems and return safe messages from one error middleware.",
      "syntax": [
        {
          "title": "Choose a safe HTTP response",
          "language": "javascript",
          "code": "function databaseError(err, req, res, next) {\n  if (res.headersSent) return next(err);\n  const status = err.code === 11000 ? 409 : err.name === 'ValidationError' ? 422 : err.name === 'CastError' ? 400 : 500;\n  res.status(status).json({ error: status === 500 ? 'Server error' : 'Request rejected' });\n}",
          "parts": [
            {
              "part": "err.code === 11000",
              "meaning": "Recognize a duplicate value rejected by a unique index."
            },
            {
              "part": "err.name === 'ValidationError'",
              "meaning": "Recognize a failed schema check."
            },
            {
              "part": "err.name === 'CastError'",
              "meaning": "Recognize a value Mongoose could not convert to its field type."
            },
            {
              "part": "res.headersSent",
              "meaning": "Delegate errors after a response has already started."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Give each failure a useful answer",
          "points": [
            "Think of a reception desk with separate trays for booking conflicts, incomplete forms, and unreadable ticket numbers. Each tray needs a different reply.",
            "A duplicate key error means a write broke a unique index. The driver reports MongoServerError with code 11000, rather than a ValidationError.",
            "The keyValue property identifies rejected fields and values on ordinary duplicate insert errors. Inspect it internally, but avoid echoing sensitive values to clients.",
            "Return 409 for a duplicate conflict. The first example deliberately repeats an email and prints the error name, numeric code, and selected status."
          ]
        },
        {
          "heading": "Read failed schema checks",
          "points": [
            "ValidationError means a document failed schema rules. Its errors object groups individual failures by path, so a form can identify fields needing correction.",
            "Read errors.name for a failed name field, then inspect its message or kind internally. Return a controlled field message instead of database wording.",
            "Choose 422 for values that fail your schema rules, or consistently use 400. Document the choice so clients can handle every route predictably.",
            "A conversion failure during document validation can appear inside ValidationError. Check its nested errors when you need a more specific field explanation."
          ]
        },
        {
          "heading": "Recognize an unreadable identifier",
          "points": [
            "CastError means Mongoose could not convert a value to the required type. A malformed ObjectId in a URL commonly produces this error.",
            "Its message describes the conversion failure; path identifies the field and value holds the rejected input. Log these details only where appropriate.",
            "For a malformed URL identifier, choose 400, or a consistent 404 policy. A valid identifier with no matching document separately needs a 404.",
            "mongoose.isValidObjectId checks whether Mongoose can cast a value. It does not check whether a matching record exists, so still handle missing results."
          ]
        },
        {
          "heading": "Keep one boundary and a real guard",
          "points": [
            "Place one error middleware after the routes and classify these expected failures there. The reception trays become branches choosing safe messages and statuses.",
            "Keep unknown failures as 500, with details in server logs. Never send raw database messages, stack traces, or stored secret values in responses.",
            "Concurrency means requests overlap in time. Two requests can both find no existing email before either creates it, so checking first cannot guarantee uniqueness.",
            "The unique index is the real guard, and unique is not a Mongoose validator. Wait for index creation in fresh tests before testing duplicates."
          ]
        }
      ],
      "terms": [
        {
          "term": "duplicate key error",
          "meaning": "A write failure caused by a value conflicting with a unique index."
        },
        {
          "term": "ValidationError",
          "meaning": "A Mongoose error containing schema failures grouped by field path."
        },
        {
          "term": "CastError",
          "meaning": "A Mongoose error for a value that cannot become the required field type."
        },
        {
          "term": "keyValue",
          "meaning": "The duplicate error property identifying rejected indexed values when supplied."
        },
        {
          "term": "concurrency",
          "meaning": "Several operations making progress during overlapping periods."
        }
      ],
      "examples": [
        {
          "title": "Recognize a duplicate email",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst mongo = await MongoMemoryServer.create();\nawait mongoose.connect(mongo.getUri());\nconst User = mongoose.model('User', new mongoose.Schema({ email: { type: String, unique: true } }));\nawait User.init();\nawait User.create({ email: 'reader@example.test' });\ntry { await User.create({ email: 'reader@example.test' }); }\ncatch (err) { console.log(err.name, err.code, err.code === 11000 ? 409 : 500); console.log(Object.keys(err.keyValue).join(',')); }\nawait mongoose.disconnect();\nawait mongo.stop();",
          "walkthrough": [
            "Step 1: Import the helper for an in-memory server that stands in for real MongoDB, whether Atlas or local.",
            "Step 2: Import Mongoose for the schema and queries.",
            "Step 3: Start the temporary MongoDB server.",
            "Step 4: Connect Mongoose to the temporary database.",
            "Step 5: Declare the unique email index that will reject duplicates.",
            "Step 6: Wait until the fresh database has built the index.",
            "Step 7: Insert the first email value.",
            "Step 8: Attempt the same email so the database rejects it.",
            "Step 9: Print the error classification and the field named by keyValue.",
            "Step 10: Close the database connection.",
            "Step 11: Stop the temporary database so the process can finish.",
            "Step 12: The output is MongoServerError 11000 409; email."
          ],
          "output": "MongoServerError 11000 409\nemail"
        },
        {
          "title": "Classify schema failures and bad URL identifiers",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst mongo = await MongoMemoryServer.create();\nawait mongoose.connect(mongo.getUri());\nconst User = mongoose.model('User', new mongoose.Schema({ name: { type: String, required: true } }));\nfunction databaseError(err, req, res, next) {\n  if (res.headersSent) return next(err);\n  const status = err.code === 11000 ? 409 : err.name === 'ValidationError' ? 422 : err.name === 'CastError' ? 400 : 500;\n  console.log(err.name, err.code ?? 'none', status);\n  res.status(status).json({ error: status === 500 ? 'Server error' : 'Request rejected' });\n}\nconst response = { headersSent: false, status() { return this; }, json() {} };\nconst operations = [() => User.create({}), () => User.findById('bad-id').exec()];\nfor (const operation of operations) {\n  try { await operation(); }\n  catch (err) {\n    if (err.name === 'ValidationError') console.log(Object.keys(err.errors).join(','));\n    if (err.name === 'CastError') console.log(err.path, err.value, err.message.includes('Cast to ObjectId failed'));\n    databaseError(err, {}, response, error => { throw error; });\n  }\n}\nconsole.log(mongoose.isValidObjectId('bad-id'));\nawait mongoose.disconnect();\nawait mongo.stop();",
          "walkthrough": [
            "Step 1: Import the helper for an in-memory server that stands in for real MongoDB, whether Atlas or local.",
            "Step 2: Import Mongoose for the schema and queries.",
            "Step 3: Start the temporary MongoDB server.",
            "Step 4: Connect Mongoose to the temporary database.",
            "Step 5: Require a name while retaining the default ObjectId identifier.",
            "Step 6: Define the single middleware used after routes.",
            "Step 7: Delegate errors if the response has already started.",
            "Step 8: Map duplicate, validation, casting and unexpected failures to their chosen statuses.",
            "Step 9: Print the actual name, an available code, and the chosen HTTP status.",
            "Step 10: Send controlled wording instead of the raw database error.",
            "Step 11: Provide a small response stand-in to exercise the same middleware directly.",
            "Step 12: Prepare one failed schema check and one malformed URL identifier query.",
            "Step 13: Run the two failures in a fixed order.",
            "Step 14: Execute the operation and wait for its rejection.",
            "Step 15: Inspect the actual caught error.",
            "Step 16: Show the field path reported by schema validation.",
            "Step 17: Check the cast message while printing the rejected path and value.",
            "Step 18: Pass the error through the middleware to print its classification.",
            "Step 19: Confirm the malformed input fails the preliminary castability check.",
            "Step 20: Close the database connection.",
            "Step 21: Stop the temporary database so the process can finish.",
            "Step 22: The output is name; ValidationError none 422; _id bad-id true; CastError none 400; false."
          ],
          "output": "name\nValidationError none 422\n_id bad-id true\nCastError none 400\nfalse"
        }
      ],
      "keyPoints": [
        "Duplicate writes use code 11000 and normally receive 409.",
        "ValidationError contains errors grouped by path.",
        "CastError carries message, path and value.",
        "Malformed client identifiers should not become 500 responses.",
        "A unique index protects against overlapping duplicate writes.",
        "Return safe messages from one error middleware."
      ],
      "commonMistakes": [
        "Treating unique as a validator misses database duplicate errors.",
        "Checking for an existing record before creating one cannot replace a unique index.",
        "Returning err.message directly can expose internal details or stored values."
      ],
      "links": [
        {
          "title": "Mongoose Validation",
          "url": "https://mongoosejs.com/docs/validation.html",
          "kind": "article",
          "language": "English",
          "why": "Explains validation paths, cast failures and why unique is not validation."
        }
      ]
    },
    {
      "topicId": "mg-in-express-api",
      "summary": "Keep database access behind small Express routes and one error middleware. Choose response fields explicitly so stored secrets never leave the server.",
      "syntax": [
        {
          "title": "Hide fields and choose allowed changes",
          "language": "javascript",
          "code": "const userSchema = new mongoose.Schema({\n  name: String,\n  passwordHash: { type: String, select: false }\n});\nuserSchema.set('toJSON', { transform(doc, ret) { delete ret.passwordHash; delete ret.__v; return ret; } });\nconst credentials = await User.findById(id).select('+passwordHash');\nconst changes = { name: validatedName };\nawait User.findByIdAndUpdate(id, { $set: changes }, { runValidators: true });",
          "parts": [
            {
              "part": "select: false",
              "meaning": "Leave this field out of queries unless explicitly requested."
            },
            {
              "part": ".select('+passwordHash')",
              "meaning": "Include the normally hidden field for a trusted operation."
            },
            {
              "part": "transform(doc, ret)",
              "meaning": "Edit the plain result produced when a document becomes JSON."
            },
            {
              "part": "const changes = { name: validatedName };",
              "meaning": "Allow only a validated field into the update."
            },
            {
              "part": "runValidators: true",
              "meaning": "Run the applicable update validators."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Give each part one job",
          "points": [
            "Think of a kitchen: storage holds ingredients, the counter prepares orders, and the serving hatch sends only the finished meal to customers.",
            "Keep schemas and models in models files. Put request work in routes or controllers, and place one error middleware after all routes.",
            "Connect to MongoDB before calling listen. If connecting fails, startup should fail instead of accepting requests that cannot reach their stored data.",
            "Express 5 forwards a rejected promise from an async handler to error middleware. Await database work so its failures remain part of that promise."
          ]
        },
        {
          "heading": "Control what leaves storage",
          "points": [
            "A password hash is a stored result used to check a password without storing its original text. Treat it as secret response data.",
            "Set select: false on passwordHash to omit it from ordinary queries. A trusted password check can explicitly request it with .select('+passwordHash').",
            "This setting does not remove fields from newly created documents. Choose public response fields after creating records instead of sending that whole document.",
            "A toJSON transform is a function that changes a document's JSON result. Remove passwordHash and __v there as another response safeguard."
          ]
        },
        {
          "heading": "Build a deliberate read response",
          "points": [
            "The __v field is Mongoose's document version key. Hide it when clients do not need that internal value in their responses.",
            "Lean suits read routes because it returns plain objects. Document toJSON transforms do not run for those results, so still choose safe fields.",
            "An ObjectId becomes a string when encoded as JSON. Converting it explicitly in your response object makes that public shape clear to readers.",
            "When findById returns null, send 404 before reading properties. A malformed identifier instead follows the error policy from the previous topic."
          ]
        },
        {
          "heading": "Accept only allowed changes",
          "points": [
            "Build create and update objects from validated fields. Never pass req.body straight into a model, even if a schema already checks value types.",
            "Mass assignment means letting supplied fields change properties the caller should not control. An allowed list blocks attempts to change roles or secret fields.",
            "The serving hatch comparison applies to both directions: accept approved ingredients and send approved meals. The larger example builds both objects explicitly.",
            "In a real password flow, validate and hash passwords before saving. The fixed hash in the example only demonstrates hiding an existing secret value."
          ]
        }
      ],
      "terms": [
        {
          "term": "controller",
          "meaning": "A function that handles request work and prepares a response."
        },
        {
          "term": "password hash",
          "meaning": "A stored password-checking result that must stay out of public responses."
        },
        {
          "term": "toJSON transform",
          "meaning": "A function that edits a document result when it becomes JSON."
        },
        {
          "term": "version key",
          "meaning": "The field Mongoose uses to track document versions."
        }
      ],
      "examples": [
        {
          "title": "Read a public name through a route",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst mongo = await MongoMemoryServer.create();\nawait mongoose.connect(mongo.getUri());\nimport express from 'express';\nconst User = mongoose.model('User', new mongoose.Schema({ name: String, passwordHash: { type: String, select: false } }));\nawait User.create({ name: 'Mira', passwordHash: 'demo-hash' });\nconst app = express();\napp.get('/users', async (req, res) => { const users = await User.find().sort({ _id: 1 }).lean(); res.json(users.map(user => ({ name: user.name }))); });\nconst server = await new Promise(resolve => { const listener = app.listen(0, () => resolve(listener)); });\nconst response = await fetch(`http://127.0.0.1:${server.address().port}/users`);\nconsole.log(response.status, JSON.stringify(await response.json()));\nawait new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));\nawait mongoose.disconnect();\nawait mongo.stop();",
          "walkthrough": [
            "Step 1: Import the helper for an in-memory server that stands in for real MongoDB, whether Atlas or local.",
            "Step 2: Import Mongoose for the schema and queries.",
            "Step 3: Start the temporary MongoDB server.",
            "Step 4: Connect Mongoose to the temporary database.",
            "Step 5: Import Express 5 for the HTTP route.",
            "Step 6: Exclude the stored hash from ordinary queries.",
            "Step 7: Store a public name alongside a secret demonstration value.",
            "Step 8: Create the Express server after the database connection is ready.",
            "Step 9: Read plain objects and send only the approved name field.",
            "Step 10: Start listening on an available port and wait until ready.",
            "Step 11: Call the route using its actual assigned port.",
            "Step 12: Print the status and public response without database identifiers or secrets.",
            "Step 13: Close the HTTP server before closing database resources.",
            "Step 14: Close the database connection.",
            "Step 15: Stop the temporary database so the process can finish.",
            "Step 16: The output is 200 [{\"name\":\"Mira\"}]."
          ],
          "output": "200 [{\"name\":\"Mira\"}]"
        },
        {
          "title": "Create and read through an Express API",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst mongo = await MongoMemoryServer.create();\nawait mongoose.connect(mongo.getUri());\nimport express from 'express';\nconst schema = new mongoose.Schema({ name: String, passwordHash: { type: String, select: false } });\nschema.set('toJSON', { transform(doc, ret) { delete ret.passwordHash; delete ret.__v; return ret; } });\nconst User = mongoose.model('User', schema);\nconst publicUser = user => ({ id: String(user._id), name: user.name });\nconst app = express(); app.use(express.json());\napp.post('/users', async (req, res) => {\n  if (typeof req.body?.name !== 'string' || !req.body.name.trim()) return res.status(400).json({ error: 'Name required' });\n  const user = await User.create({ name: req.body.name.trim(), passwordHash: 'demo-hash' });\n  res.status(201).json(publicUser(user));\n});\napp.get('/users/:id', async (req, res) => {\n  const user = await User.findById(req.params.id).lean();\n  if (!user) return res.status(404).json({ error: 'User not found' });\n  res.json(publicUser(user));\n});\napp.use((err, req, res, next) => { if (res.headersSent) return next(err); const status = err.code === 11000 ? 409 : err.name === 'ValidationError' ? 422 : err.name === 'CastError' ? 400 : 500; res.status(status).json({ error: status === 500 ? 'Server error' : 'Request rejected' }); });\nconst server = await new Promise(resolve => { const listener = app.listen(0, () => resolve(listener)); });\nconst base = `http://127.0.0.1:${server.address().port}/users`;\nconst created = await fetch(base, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'Mira', passwordHash: 'untrusted' }) });\nconst body = await created.json(); console.log(created.status, JSON.stringify({ name: body.name, idType: typeof body.id, secret: 'passwordHash' in body }));\nconst read = await fetch(`${base}/${body.id}`); const saved = await read.json(); console.log(read.status, JSON.stringify({ name: saved.name, sameId: saved.id === body.id, secret: 'passwordHash' in saved }));\nawait new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));\nawait mongoose.disconnect();\nawait mongo.stop();",
          "walkthrough": [
            "Step 1: Import the helper for an in-memory server that stands in for real MongoDB, whether Atlas or local.",
            "Step 2: Import Mongoose for the schema and queries.",
            "Step 3: Start the temporary MongoDB server.",
            "Step 4: Connect Mongoose to the temporary database.",
            "Step 5: Import Express 5 for routes and error middleware.",
            "Step 6: Define a public name and a query-hidden hash.",
            "Step 7: Remove the secret and version key when documents become JSON.",
            "Step 8: Register the model before the routes use it.",
            "Step 9: Build the shared public response with an explicitly stringified identifier.",
            "Step 10: Create the server and enable JSON request bodies.",
            "Step 11: Declare the async creation route.",
            "Step 12: Reject an absent, nontext or blank name before writing.",
            "Step 13: Create using the validated name and a server-controlled demonstration hash.",
            "Step 14: Return only the approved fields even though the created document contains its hash.",
            "Step 15: Declare the async read route.",
            "Step 16: Read a plain object with the hash omitted by default.",
            "Step 17: Return 404 for a valid identifier without a record.",
            "Step 18: Build a safe response without relying on document transforms.",
            "Step 19: Handle rejected route promises with the same error categories and safe messages.",
            "Step 20: Listen only after connecting, and wait for the available port.",
            "Step 21: Build the URL from the listening server address.",
            "Step 22: Create through HTTP while demonstrating that a supplied hash is ignored.",
            "Step 23: Print deterministic public values and check the response has no secret.",
            "Step 24: Read through HTTP and compare identifiers without printing their generated values.",
            "Step 25: Close the listening server before disconnecting.",
            "Step 26: Close the database connection.",
            "Step 27: Stop the temporary database so the process can finish.",
            "Step 28: The output is 201 {\"name\":\"Mira\",\"idType\":\"string\",\"secret\":false}; 200 {\"name\":\"Mira\",\"sameId\":true,\"secret\":false}."
          ],
          "output": "201 {\"name\":\"Mira\",\"idType\":\"string\",\"secret\":false}\n200 {\"name\":\"Mira\",\"sameId\":true,\"secret\":false}"
        }
      ],
      "keyPoints": [
        "Connect successfully before listening for requests.",
        "Express 5 forwards rejected async handler promises.",
        "select: false hides query fields but does not sanitize created documents.",
        "Lean results bypass document toJSON transforms.",
        "Build input and output objects from approved fields.",
        "Return 404 when a valid identifier finds no document."
      ],
      "commonMistakes": [
        "Returning a newly created document can leak its hash despite select: false.",
        "Expecting a document transform to sanitize lean results leaves a response gap.",
        "Passing req.body directly into updates lets callers attempt changes to protected fields."
      ],
      "links": [
        {
          "title": "Mongoose Schemas",
          "url": "https://mongoosejs.com/docs/guide.html",
          "kind": "article",
          "language": "English",
          "why": "Introduces model structure, version keys and JSON options with written examples."
        }
      ]
    },
    {
      "topicId": "mg-typescript",
      "summary": "Mongoose schemas check data while a program runs. TypeScript types catch incompatible code before it runs.",
      "syntax": [
        {
          "title": "Infer data and document types",
          "language": "typescript",
          "code": "const schema = new Schema({ name: { type: String, required: true } });\ntype User = InferSchemaType<typeof schema>;\nconst UserModel = model<User>('User', schema);\nconst user: HydratedDocument<User> = new UserModel({ name: 'Mira' });",
          "parts": [
            {
              "part": "InferSchemaType<typeof schema>",
              "meaning": "Derive the data shape from the schema."
            },
            {
              "part": "HydratedDocument<User>",
              "meaning": "Include Mongoose document helpers."
            }
          ]
        },
        {
          "title": "Maintain an interface explicitly",
          "language": "typescript",
          "code": "interface IUser { name: string }\nconst schema = new Schema<IUser>({ name: { type: String, required: true } });\nconst UserModel = model<IUser>('User', schema);",
          "parts": [
            {
              "part": "Schema<IUser>",
              "meaning": "Check the schema against the supplied interface."
            },
            {
              "part": "model<IUser>",
              "meaning": "Use the supplied interface as the data type."
            }
          ]
        },
        {
          "title": "Type a populated field",
          "language": "typescript",
          "code": "const post = await Post.findOne()\n  .populate<{ author: { name: string } | null }>('author').lean().exec();",
          "parts": [
            {
              "part": "'author'",
              "meaning": "Replace this reference with its fetched record."
            },
            {
              "part": "{ name: string } | null",
              "meaning": "Describe the fetched author or a missing referenced record."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Keep shape information together",
          "points": [
            "Think of a building plan and a door guard. Compile time checks code before execution; runtime checks actual values while the program runs.",
            "InferSchemaType<typeof schema> derives a data type from the schema. This avoids maintaining a second handwritten description that can drift away from stored data.",
            "An interface names a handwritten object shape. Pass IUser into new Schema<IUser>() and model<IUser>() when you deliberately maintain that shape yourself.",
            "A generic supplies a type to another type or function, using angle brackets. Schema inference is usually safer than manually repeating required fields."
          ]
        },
        {
          "heading": "Distinguish stored data from helpers",
          "points": [
            "HydratedDocument<T> describes data plus Mongoose document helpers such as save. Plain T describes the data shape without those helpers or virtual behavior.",
            "lean returns plain objects rather than hydrated documents. Let the query infer its result type, and handle null when a single-record query finds nothing.",
            "populate replaces referenced ids with fetched records. Supply a populated field type, including null for a missing reference, instead of pretending an id remains.",
            "The example uses the schema as its building plan, then types a hydrated document explicitly. It reads back a plain object and checks its name."
          ]
        }
      ],
      "terms": [
        {
          "term": "compile time",
          "meaning": "Compile time is when TypeScript checks code before execution."
        },
        {
          "term": "runtime",
          "meaning": "Runtime is when the program executes and receives actual data."
        },
        {
          "term": "generic",
          "meaning": "A generic accepts a supplied type through angle brackets."
        },
        {
          "term": "HydratedDocument",
          "meaning": "HydratedDocument describes data with Mongoose document helpers."
        }
      ],
      "examples": [
        {
          "title": "Infer a stored shape",
          "language": "typescript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nconst server = await MongoMemoryServer.create();\nawait mongoose.connect(server.getUri());\nimport type { InferSchemaType, HydratedDocument } from 'mongoose';\nconst schema = new mongoose.Schema({ name: { type: String, required: true } });\ntype User = InferSchemaType<typeof schema>;\nconst Member = mongoose.model<User>('TypedMember', schema);\nconst member: HydratedDocument<User> = new Member({ name: 'Mira' });\nawait member.save();\nconst plain = await Member.findOne({ name: 'Mira' }).lean().exec();\nif (!plain) throw new Error('Missing member');\nconst name: string = plain.name;\nconsole.log(name, typeof member.save);\nawait mongoose.disconnect();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper.",
            "Step 2: Import Mongoose.",
            "Step 3: Start the temporary server.",
            "Step 4: Connect Mongoose.",
            "Step 5: Import types that disappear from the compiled JavaScript.",
            "Step 6: Declare the runtime field rule.",
            "Step 7: Derive the data type from the schema.",
            "Step 8: Supply the inferred type to the model.",
            "Step 9: Describe a document that has Mongoose helpers.",
            "Step 10: Save through the hydrated document.",
            "Step 11: Infer the plain query result, including the possibility of null.",
            "Step 12: Narrow away null before accessing the name.",
            "Step 13: Check at compile time that the inferred name is a string.",
            "Step 14: Print the plain value and the hydrated helper type.",
            "Step 15: Close the Mongoose connection.",
            "Step 16: Stop the temporary server."
          ],
          "output": "Mira function"
        }
      ],
      "keyPoints": [
        "InferSchemaType derives data types from a schema.",
        "HydratedDocument adds document helpers to the data shape.",
        "lean returns plain data and single-record results can be null.",
        "Handwritten interfaces must match runtime rules."
      ],
      "commonMistakes": [
        "Assuming a TypeScript type validates incoming JSON leaves runtime input unchecked.",
        "Calling save on a lean result confuses plain data with a document.",
        "Marking a required schema field optional in a handwritten type creates disagreement."
      ],
      "links": [
        {
          "title": "TypeScript Support",
          "url": "https://mongoosejs.com/docs/typescript.html",
          "kind": "article",
          "language": "English",
          "why": "Introduces schema inference and document types."
        }
      ]
    },
    {
      "topicId": "mg-atlas-security",
      "summary": "Atlas hosts MongoDB for you. Limit access, protect connection passwords and validate every value used in a query.",
      "explanation": [
        {
          "heading": "Protect the entrance",
          "points": [
            "Atlas is hosted MongoDB; its free M0 tier has storage and service limits. Think of security as a locked building with several entrance checks.",
            "A database user signs into the database, and a role sets allowed actions. Give readWrite on one database instead of broad administrator permissions.",
            "An IP access list restricts connecting addresses. 0.0.0.0/0 admits every address, sometimes for hosts without fixed addresses; strong credentials and TLS remain essential.",
            "TLS encrypts network traffic and is enabled by default for Atlas connections. Keep the mongodb+srv:// connection string in an environment variable, outside Git."
          ]
        },
        {
          "heading": "Protect secrets and query values",
          "points": [
            "The connection password is secret; rotate it after a leak. URL encoding escapes special characters, and the example uses URL setters before hiding its password.",
            "M0 has no Atlas backup feature you control. Use mongodump to make your own database export, and keep a tested recovery copy elsewhere.",
            "NoSQL injection makes input become query instructions. A password object like { $ne: null } can bypass a naive equality check; never forward req.body or req.query wholesale.",
            "Validate scalar values or use Zod before constructing filters, and avoid $where or query JavaScript. The example refuses an object at the building entrance."
          ]
        }
      ],
      "terms": [
        {
          "term": "role",
          "meaning": "A role specifies which database actions a user may perform."
        },
        {
          "term": "IP access list",
          "meaning": "An IP access list specifies which network addresses may connect."
        },
        {
          "term": "TLS",
          "meaning": "TLS encrypts data sent over a network connection."
        },
        {
          "term": "NoSQL injection",
          "meaning": "NoSQL injection turns untrusted input into database query instructions."
        }
      ],
      "examples": [
        {
          "title": "Hide a password and reject an operator",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport { MongoClient } from 'mongodb';\nconst server = await MongoMemoryServer.create();\nconst client = await MongoClient.connect(server.getUri());\nconst connection = new URL('mongodb+srv://cluster.example.invalid/notes');\nconnection.username = 'reader';\nconnection.password = 'p@ss:word';\nconst hidden = new URL(connection.href);\nhidden.password = 'HIDDEN';\nconsole.log(hidden.href);\nconst input = { password: { $ne: null } };\nif (typeof input.password !== 'string') console.log('Rejected password object');\nconsole.log(await client.db('notes').collection('users').countDocuments());\nawait client.close();\nawait server.stop();",
          "walkthrough": [
            "Step 1: Import the temporary server helper.",
            "Step 2: Import the driver.",
            "Step 3: Start the temporary server.",
            "Step 4: Connect to the temporary database.",
            "Step 5: Build an illustrative Atlas address without connecting to it.",
            "Step 6: Set the illustrative database username.",
            "Step 7: Let the URL setter encode reserved password characters.",
            "Step 8: Copy the address for safe display.",
            "Step 9: Replace the password before printing.",
            "Step 10: Print only the redacted illustrative address.",
            "Step 11: Represent an attempted operator injection.",
            "Step 12: Reject the object before building any database filter.",
            "Step 13: Confirm the temporary database contains no users.",
            "Step 14: Close the connection.",
            "Step 15: Stop the temporary server."
          ],
          "output": "mongodb+srv://reader:HIDDEN@cluster.example.invalid/notes\nRejected password object\n0"
        }
      ],
      "keyPoints": [
        "Give database users only the permissions they need.",
        "Keep passwords outside source control and rotate leaks.",
        "Encode connection password characters and redact logs.",
        "Validate scalar inputs before constructing filters."
      ],
      "commonMistakes": [
        "Passing an entire request object into a filter allows operator injection.",
        "Treating 0.0.0.0/0 as restricted access exposes the database entrance to every address.",
        "Printing the original connection string exposes its password.",
        "Using plaintext password filters instead of password hashing creates unsafe authentication."
      ],
      "links": [
        {
          "title": "Configure IP Access List Entries",
          "url": "https://www.mongodb.com/docs/atlas/security/ip-access-list/",
          "kind": "article",
          "language": "English",
          "why": "Explains which network addresses Atlas admits."
        }
      ]
    },
    {
      "topicId": "mg-testing",
      "summary": "Use a disposable database to test real Mongoose behavior without touching shared data. Create small fixtures and clean them between tests.",
      "explanation": [
        {
          "heading": "Give each run a clean workspace",
          "points": [
            "Think of testing a recipe in a clean spare kitchen. A shared real database can be slow, dirty and changed by other developers.",
            "mongodb-memory-server starts a real temporary MongoDB process for each run. Despite its name, modern versions use the normal storage engine and temporary files.",
            "A fixture is known starting data for a test. A small factory function creates fixtures with clear defaults and lets individual tests change selected fields.",
            "Use beforeAll to start MongoDB and connect Mongoose in the test environment. Keep real timers and the Node environment so database connections work normally."
          ]
        },
        {
          "heading": "Check behavior and clean up",
          "points": [
            "Use afterEach to clear collection contents while keeping the connection. This prevents one test from inheriting records that another test created earlier.",
            "Use afterAll to disconnect Mongoose and stop the server. The spare kitchen is then closed, and the test process can finish by itself.",
            "Use supertest on a route backed by the same temporary database. The example creates a fixture, requests the route and checks the returned JSON.",
            "Mocking substitutes fake model behavior, which can test surrounding logic but proves less about database queries. Prefer real database tests for schema and query behavior."
          ]
        }
      ],
      "terms": [
        {
          "term": "fixture",
          "meaning": "A fixture is known starting data for a test."
        },
        {
          "term": "factory function",
          "meaning": "A factory function creates fresh test data with convenient defaults."
        },
        {
          "term": "mock",
          "meaning": "A mock replaces a dependency with controlled fake behavior."
        }
      ],
      "examples": [
        {
          "title": "Read a fixture through a route",
          "language": "javascript",
          "environment": "node",
          "code": "import { MongoMemoryServer } from 'mongodb-memory-server';\nimport mongoose from 'mongoose';\nimport express from 'express';\nimport request from 'supertest';\nimport { beforeAll, afterEach, afterAll, describe, it, expect } from '@jest/globals';\nconst Member = mongoose.model('TestMember', new mongoose.Schema({ name: { type: String, required: true } }));\nconst makeMember = (overrides = {}) => ({ name: 'Mira', ...overrides });\nconst api = express();\napi.get('/members', async (req, res) => res.json(await Member.find().select('name -_id').sort({ name: 1 }).lean()));\nlet server;\nbeforeAll(async () => {\n  server = await MongoMemoryServer.create();\n  await mongoose.connect(server.getUri());\n});\nafterEach(async () => { for (const collection of Object.values(mongoose.connection.collections)) await collection.deleteMany({}); });\nafterAll(async () => { await mongoose.disconnect(); await server.stop(); });\ndescribe('members route', () => {\n  it('returns the seeded member', async () => {\n    await Member.create(makeMember());\n    const response = await request(api).get('/members').expect(200);\n    expect(response.body).toEqual([{ name: 'Mira' }]);\n  });\n});",
          "walkthrough": [
            "Step 1: Import the temporary server helper.",
            "Step 2: Import Mongoose.",
            "Step 3: Import the route framework.",
            "Step 4: Import the route testing helper.",
            "Step 5: Import Jest lifecycle hooks and assertions.",
            "Step 6: Define the real model used by the route.",
            "Step 7: Create fresh fixtures with optional overrides.",
            "Step 8: Create the route server without binding a permanent port.",
            "Step 9: Expose a deterministic read through the real model.",
            "Step 10: Keep the temporary server available for cleanup.",
            "Step 11: Initialize the database once in this test environment.",
            "Step 12: Start the temporary database process.",
            "Step 13: Connect before running any test.",
            "Step 14: Clear every collection between tests.",
            "Step 15: Disconnect and stop the database after the suite.",
            "Step 16: Group related route checks.",
            "Step 17: Declare the route behavior being tested.",
            "Step 18: Seed a valid fixture through the real schema.",
            "Step 19: Call the route and check its HTTP status.",
            "Step 20: Check the exact JSON returned from MongoDB."
          ],
          "output": "Tests:       1 passed, 1 total"
        }
      ],
      "keyPoints": [
        "Use a disposable database for integration tests.",
        "Connect in beforeAll and clear data in afterEach.",
        "Disconnect and stop MongoDB in afterAll.",
        "Keep Node timers real when testing Mongoose."
      ],
      "commonMistakes": [
        "Testing against shared data makes tests affect each other.",
        "Connecting in Jest globalSetup does not share that connection with test environments.",
        "Using fake timers can break database connection behavior."
      ],
      "links": [
        {
          "title": "Testing Mongoose with Jest",
          "url": "https://mongoosejs.com/docs/jest.html",
          "kind": "article",
          "language": "English",
          "why": "Explains the Node environment and timer pitfalls."
        }
      ]
    }
  ];
