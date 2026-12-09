// Reviewed reading exercises, imported from the five JavaScript review batches.
import type { CodeReviewExercise } from "../../codeReview/types";

export const JAVASCRIPT_CODE_REVIEWS: CodeReviewExercise[] = [
  {
    "id": "js-review-01",
    "skillId": "javascript",
    "order": 1,
    "difficulty": "easy",
    "title": "Shopping cart",
    "topicIds": [
      "js-operators-equality",
      "js-functions"
    ],
    "scenario": "A shop uses a cart helper to select a percentage coupon, change an item quantity and remove a coupon. Items contain a string id, an integer price in minor units and a nonnegative integer quantity. The available coupon codes are SAVE10 and SAVE20.",
    "environment": "node",
    "language": "javascript",
    "code": "export function createCart(initialItems) {\n  const items = initialItems.map(item => ({ ...item }));\n  const coupons = new Map([['SAVE10', 10], ['SAVE20', 20]]);\n  const subtotal = () => items.reduce((sum, item) => sum + item.price * item.quantity, 0);\n  let activeCoupon = null;\n  let total = subtotal();\n\n  function applyCoupon(code) {\n    if (!coupons.has(code)) throw new RangeError('Unknown coupon');\n    activeCoupon = code;\n    total = total * (100 - coupons.get(code)) / 100;\n    return total;\n  }\n  function setQuantity(id, quantity) {\n    const item = items.find(item => item.id === id);\n    if (!item || !Number.isInteger(quantity) || quantity < 0) {\n      throw new RangeError('Invalid quantity selection');\n    }\n    item.quantity = quantity;\n    total = subtotal();\n    if (activeCoupon !== null) applyCoupon(activeCoupon);\n    return total;\n  }\n  function removeCoupon() {\n    activeCoupon = null;\n    total = subtotal();\n    return total;\n  }\n  return { applyCoupon, setQuantity, removeCoupon, getTotal: () => total };\n}\n\nexport const cartItems = [\n  { id: 'notebook', price: 10000, quantity: 1 },\n  { id: 'pen', price: 10000, quantity: 1 }\n];",
    "hint": {
      "expectedBehavior": [
        "Keep one active coupon and calculate its percentage from current original prices and quantities.",
        "Reapplying the same coupon must leave the total unchanged; selecting another replaces the active coupon.",
        "Changing quantity recalculates the active discount. Removing the coupon restores the current subtotal.",
        "Reject unknown coupon codes with RangeError without changing cart state."
      ]
    },
    "solution": {
      "rootCause": [
        "applyCoupon uses the stored total as its calculation base, even when that total already includes a discount."
      ],
      "fixedCode": "export function createCart(initialItems) {\n  const items = initialItems.map(item => ({ ...item }));\n  const coupons = new Map([['SAVE10', 10], ['SAVE20', 20]]);\n  const subtotal = () => items.reduce((sum, item) => sum + item.price * item.quantity, 0);\n  let activeCoupon = null;\n  let total = subtotal();\n\n  function applyCoupon(code) {\n    if (!coupons.has(code)) throw new RangeError('Unknown coupon');\n    activeCoupon = code;\n    total = subtotal() * (100 - coupons.get(code)) / 100;\n    return total;\n  }\n  function setQuantity(id, quantity) {\n    const item = items.find(item => item.id === id);\n    if (!item || !Number.isInteger(quantity) || quantity < 0) {\n      throw new RangeError('Invalid quantity selection');\n    }\n    item.quantity = quantity;\n    total = subtotal();\n    if (activeCoupon !== null) applyCoupon(activeCoupon);\n    return total;\n  }\n  function removeCoupon() {\n    activeCoupon = null;\n    total = subtotal();\n    return total;\n  }\n  return { applyCoupon, setQuantity, removeCoupon, getTotal: () => total };\n}\n\nexport const cartItems = [\n  { id: 'notebook', price: 10000, quantity: 1 },\n  { id: 'pen', price: 10000, quantity: 1 }\n];",
      "explanation": [
        "The stored total is derived state. Multiplying it again compounds the percentage reduction.",
        "The item prices and quantities provide a stable subtotal for every coupon calculation.",
        "Using that subtotal makes repeated selection idempotent and lets a different coupon replace the previous one.",
        "Quantity changes and removal already rebuild from item data; the Map also rejects inherited object names."
      ],
      "checks": [
        {
          "action": "Create the fixture cart and apply SAVE10 once.",
          "expected": "The initial total is 20000 and the returned total is 18000."
        },
        {
          "action": "Apply SAVE10 three more times after its first application.",
          "expected": "Every application returns 18000."
        },
        {
          "action": "Apply SAVE10, then set notebook quantity to 2.",
          "expected": "The total is 27000."
        },
        {
          "action": "Change notebook quantity to 2 while SAVE10 is active, then remove the coupon.",
          "expected": "Removal returns 30000; another removal still returns 30000."
        },
        {
          "action": "With SAVE10 active, try UNKNOWN, toString and __proto__ as coupon codes.",
          "expected": "Each throws RangeError and leaves the total at 18000."
        },
        {
          "action": "Apply SAVE10 and then select SAVE20.",
          "expected": "The total is 16000."
        },
        {
          "action": "Apply SAVE10 and set both item quantities to zero.",
          "expected": "The total becomes zero; invalid quantity selections throw RangeError without changing it."
        }
      ]
    }
  },
  {
    "id": "js-review-02",
    "skillId": "javascript",
    "order": 2,
    "difficulty": "easy",
    "title": "Checkout form",
    "topicIds": [
      "js-values-types",
      "js-strings-numbers"
    ],
    "scenario": "A checkout helper receives subtotal and delivery fee text from two form inputs. It prepares a summary containing the two amounts and a total for the checkout screen. Callers can change either input and request another summary.",
    "environment": "node",
    "language": "javascript",
    "code": "function readAmount(text) {\n  if (typeof text !== 'string' || text.trim() === '') {\n    throw new TypeError('Amount text is required');\n  }\n  const amount = Number(text);\n  if (!Number.isFinite(amount) || amount < 0) {\n    throw new RangeError('Invalid amount');\n  }\n  return amount;\n}\n\nexport function checkoutSummary(subtotalText, deliveryText) {\n  const subtotal = readAmount(subtotalText);\n  const delivery = readAmount(deliveryText);\n  const total = subtotalText + deliveryText;\n  return { subtotal, delivery, total };\n}",
    "hint": {
      "expectedBehavior": [
        "Accept nonblank strings representing finite, nonnegative numeric values, including surrounding whitespace.",
        "Return subtotal, delivery and their sum as numbers. Zero is valid.",
        "Reject blank or non-string inputs with TypeError and nonnumeric, nonfinite or negative amounts with RangeError.",
        "Use small integer amounts for this exercise; locale-aware currency parsing and decimal precision are outside its scope."
      ]
    },
    "solution": {
      "rootCause": [
        "Validation creates numeric local values, but the total uses the original string inputs with the addition operator."
      ],
      "fixedCode": "function readAmount(text) {\n  if (typeof text !== 'string' || text.trim() === '') {\n    throw new TypeError('Amount text is required');\n  }\n  const amount = Number(text);\n  if (!Number.isFinite(amount) || amount < 0) {\n    throw new RangeError('Invalid amount');\n  }\n  return amount;\n}\n\nexport function checkoutSummary(subtotalText, deliveryText) {\n  const subtotal = readAmount(subtotalText);\n  const delivery = readAmount(deliveryText);\n  const total = subtotal + delivery;\n  return { subtotal, delivery, total };\n}",
      "explanation": [
        "When either operand is a string, addition concatenates text instead of adding the numeric amounts.",
        "Number converts input text; conversion alone does not validate it because blank text converts to zero and invalid text can produce NaN.",
        "The existing blank, finite and nonnegative checks enforce the input contract before calculation.",
        "Adding the validated numeric locals returns a numeric total and preserves the summary structure."
      ],
      "checks": [
        {
          "action": "Call checkoutSummary('40', '5').",
          "expected": "Return { subtotal: 40, delivery: 5, total: 45 }."
        },
        {
          "action": "Call checkoutSummary('0', '0').",
          "expected": "All three values are numeric zero."
        },
        {
          "action": "Call checkoutSummary(' 40 ', ' 5 ').",
          "expected": "Return numeric amounts 40 and 5 with total 45."
        },
        {
          "action": "Supply an empty or whitespace-only string in either input.",
          "expected": "Throw TypeError."
        },
        {
          "action": "Supply nonnumeric text in either input.",
          "expected": "Throw RangeError."
        },
        {
          "action": "Supply a negative amount in either input.",
          "expected": "Throw RangeError."
        },
        {
          "action": "Supply Infinity or NaN text in either input.",
          "expected": "Throw RangeError."
        },
        {
          "action": "Supply a number, null or undefined instead of either text input.",
          "expected": "Throw TypeError."
        }
      ]
    }
  },
  {
    "id": "js-review-03",
    "skillId": "javascript",
    "order": 3,
    "difficulty": "easy",
    "title": "Notification settings",
    "topicIds": [
      "js-truthy-logical",
      "js-optional-nullish"
    ],
    "scenario": "A notification service reads a settings object with an optional reminderDelay field, expressed in minutes. The helper prepares the delay and a text label for a settings screen using an application fallback of 15 minutes.",
    "environment": "node",
    "language": "javascript",
    "code": "const fallbackDelay = 15;\n\nexport function reminderSettings(settings = {}) {\n  const configured = settings.reminderDelay;\n  if (configured !== null && configured !== undefined) {\n    if (typeof configured !== 'number' || !Number.isFinite(configured) || configured < 0) {\n      throw new RangeError('Invalid reminder delay');\n    }\n  }\n  const delay = configured || fallbackDelay;\n  return {\n    reminderDelay: delay,\n    label: delay + ' minutes'\n  };\n}",
    "hint": {
      "expectedBehavior": [
        "Zero and positive finite numbers are valid reminder delays.",
        "Use 15 minutes only when reminderDelay is null or undefined, including an absent field.",
        "Reject negative numbers, nonnumeric values and nonfinite numbers with RangeError; numeric strings are not accepted.",
        "Return the selected numeric reminderDelay and its matching minutes label."
      ]
    },
    "solution": {
      "rootCause": [
        "Logical OR selects the fallback for any falsy value, including the valid number zero."
      ],
      "fixedCode": "const fallbackDelay = 15;\n\nexport function reminderSettings(settings = {}) {\n  const configured = settings.reminderDelay;\n  if (configured !== null && configured !== undefined) {\n    if (typeof configured !== 'number' || !Number.isFinite(configured) || configured < 0) {\n      throw new RangeError('Invalid reminder delay');\n    }\n  }\n  const delay = configured ?? fallbackDelay;\n  return {\n    reminderDelay: delay,\n    label: delay + ' minutes'\n  };\n}",
      "explanation": [
        "Zero is falsy, so the original expression changes an explicitly configured immediate reminder to 15 minutes.",
        "Nullish coalescing uses the fallback only for null and undefined, preserving zero.",
        "Validation runs on supplied values before defaulting, so invalid values still throw instead of silently using a fallback."
      ],
      "checks": [
        {
          "action": "Read settings with reminderDelay set to 0.",
          "expected": "Return { reminderDelay: 0, label: '0 minutes' }."
        },
        {
          "action": "Read settings with reminderDelay set to 5.",
          "expected": "Return { reminderDelay: 5, label: '5 minutes' }."
        },
        {
          "action": "Read an undefined delay, an absent field and omitted settings.",
          "expected": "Each selects 15 minutes and its matching label."
        },
        {
          "action": "Read settings with reminderDelay set to null.",
          "expected": "Select 15 minutes and its matching label."
        },
        {
          "action": "Read negative, string, boolean, NaN and infinite delay values.",
          "expected": "Each throws RangeError."
        }
      ]
    }
  },
  {
    "id": "js-review-04",
    "skillId": "javascript",
    "order": 4,
    "difficulty": "easy",
    "title": "Product catalogue",
    "topicIds": [
      "js-arrays"
    ],
    "scenario": "A catalogue screen calls a helper with product records containing a string id and a finite numeric price in credits. The helper prepares rows containing a numeric value and a text label for display. The original records are also used by other screen sections.",
    "environment": "node",
    "language": "javascript",
    "code": "export function cataloguePrices(products) {\n  const prices = products.map(product => product.price);\n  const displayPrices = [...prices];\n  displayPrices.sort();\n  return displayPrices.map(price => ({\n    value: price,\n    label: String(price) + ' credits'\n  }));\n}\n\nexport const catalogue = [\n  { id: 'folder', price: 2 },\n  { id: 'notebook', price: 10 },\n  { id: 'bag', price: 100 }\n];",
    "hint": {
      "expectedBehavior": [
        "Return display rows in ascending numeric price order, preserving duplicates and zero.",
        "Preserve the input array, its order and its product records.",
        "An empty list produces no rows and a single product produces one matching row. Each label is the price followed by \" credits\"."
      ]
    },
    "solution": {
      "rootCause": [
        "sort is called without a comparator, so it compares string representations of the numeric prices."
      ],
      "fixedCode": "export function cataloguePrices(products) {\n  const prices = products.map(product => product.price);\n  const displayPrices = [...prices];\n  displayPrices.sort((a, b) => a - b);\n  return displayPrices.map(price => ({\n    value: price,\n    label: String(price) + ' credits'\n  }));\n}\n\nexport const catalogue = [\n  { id: 'folder', price: 2 },\n  { id: 'notebook', price: 10 },\n  { id: 'bag', price: 100 }\n];",
      "explanation": [
        "Default sorting places 10 and 100 before 2 because their string representations begin with a smaller character.",
        "A comparator returning a negative, zero or positive value tells sort how to order each pair numerically.",
        "Sorting a copied array keeps the source products unchanged. The existing mapping continues to create matching values and labels."
      ],
      "checks": [
        {
          "action": "Prepare rows from the fixture prices 2, 10 and 100.",
          "expected": "Values are [2, 10, 100] with matching credits labels."
        },
        {
          "action": "Prepare rows from prices 3, 1 and 2.",
          "expected": "Values are [1, 2, 3]."
        },
        {
          "action": "Prepare rows from prices 10, 2 and 10.",
          "expected": "Values are [2, 10, 10]."
        },
        {
          "action": "Prepare rows from prices 2, 0 and 10.",
          "expected": "Values are [0, 2, 10]."
        },
        {
          "action": "Prepare rows from an empty array and a single price of 10.",
          "expected": "Return [] and one row with value 10, respectively."
        },
        {
          "action": "Prepare rows from frozen records in a frozen array ordered 100, 2, 10.",
          "expected": "Return values [2, 10, 100]; the original order and records stay unchanged."
        }
      ]
    }
  },
  {
    "id": "js-review-05",
    "skillId": "javascript",
    "order": 5,
    "difficulty": "easy",
    "title": "Saved items",
    "topicIds": [
      "js-arrays",
      "js-control-flow"
    ],
    "scenario": "A saved-items panel creates a local list from records with unique string ids and titles. Users can inspect the list and request removal by id. The helper exposes list and remove methods, and callers use the returned records to render the panel.",
    "environment": "node",
    "language": "javascript",
    "code": "export function createSavedItems(initialItems) {\n  const items = initialItems.map(item => ({ ...item }));\n  function list() {\n    return items.map(item => ({ ...item }));\n  }\n  function remove(id) {\n    const index = items.findIndex(item => item.id === id);\n    items.splice(index, 1);\n    return list();\n  }\n  return { list, remove };\n}\n\nexport const savedItems = [\n  { id: 'a', title: 'Desk lamp' },\n  { id: 'b', title: 'Notebook' },\n  { id: 'c', title: 'Travel mug' }\n];",
    "hint": {
      "expectedBehavior": [
        "The helper owns a mutable internal copy. remove updates that copy and returns a snapshot; caller input and returned records remain independent.",
        "Removing a known id removes only that item and preserves the remaining order.",
        "An unknown id leaves the list unchanged, including when the list is empty or the same id is removed again."
      ]
    },
    "solution": {
      "rootCause": [
        "findIndex returns -1 for a missing id; passing that value to splice removes the last internal item."
      ],
      "fixedCode": "export function createSavedItems(initialItems) {\n  const items = initialItems.map(item => ({ ...item }));\n  function list() {\n    return items.map(item => ({ ...item }));\n  }\n  function remove(id) {\n    const index = items.findIndex(item => item.id === id);\n    if (index !== -1) items.splice(index, 1);\n    return list();\n  }\n  return { list, remove };\n}\n\nexport const savedItems = [\n  { id: 'a', title: 'Desk lamp' },\n  { id: 'b', title: 'Notebook' },\n  { id: 'c', title: 'Travel mug' }\n];",
      "explanation": [
        "findIndex reports an absent match with -1 rather than throwing an error.",
        "A negative splice start counts backward from the end, so an unknown id can delete an unrelated saved item.",
        "Checking the search result before splicing makes missing and repeated removals harmless while retaining internal mutation.",
        "Input records and returned snapshots remain copied, so callers cannot change the internal list through those objects."
      ],
      "checks": [
        {
          "action": "Remove a from a fresh fixture list.",
          "expected": "Return ids [b, c]."
        },
        {
          "action": "Remove b from a fresh fixture list.",
          "expected": "Return ids [a, c]."
        },
        {
          "action": "Remove c from a fresh fixture list.",
          "expected": "Return ids [a, b]."
        },
        {
          "action": "Remove an unknown id from a fresh fixture list.",
          "expected": "Return ids [a, b, c] and keep the internal list unchanged."
        },
        {
          "action": "Remove any id from an empty list.",
          "expected": "Return [] and keep the list empty."
        },
        {
          "action": "Remove b twice from the same fixture list.",
          "expected": "Both calls leave ids [a, c]."
        },
        {
          "action": "Remove a, then edit returned records and inspect the original input and internal list.",
          "expected": "The input still contains the original a, b, c records; snapshot edits do not change the internal records."
        }
      ]
    }
  },
  {
    "id": "js-review-06",
    "skillId": "javascript",
    "order": 6,
    "difficulty": "medium",
    "title": "Profile editor",
    "topicIds": [
      "js-destructuring-spread",
      "js-immutability"
    ],
    "scenario": "A profile editor provides draft, preference-editing, save and cancel actions. Its local saved record contains string id and displayName fields and a preferences object with a string theme and boolean digest. Callers inspect getSaved() as read-only data and use the editor methods to edit drafts.",
    "environment": "node",
    "language": "javascript",
    "code": "export function createProfileEditor() {\n  let saved = {\n    id: \"profile-17\",\n    displayName: \"Reader\",\n    preferences: { theme: \"light\", digest: true }\n  };\n  return {\n    getSaved() { return saved; },\n    beginDraft() { return { ...saved }; },\n    setTheme(draft, theme) { draft.preferences.theme = theme; },\n    setDigest(draft, enabled) { draft.preferences.digest = enabled; },\n    cancel(draft) { return null; },\n    save(draft) {\n      saved = { ...draft, preferences: { ...draft.preferences } };\n      return saved;\n    }\n  };\n}",
    "hint": {
      "expectedBehavior": [
        "Draft preference edits must leave the saved record unchanged until save is called; cancelling discards the draft.",
        "Each draft must have its own preferences object, independent of the saved record and other drafts.",
        "Save copies the draft into the saved record. Later edits to the old draft must not change the saved preferences.",
        "Retain id, displayName and any preference not edited. The supported shape is the plain record described in the scenario."
      ]
    },
    "solution": {
      "rootCause": [
        "Object spread copies only the outer record. beginDraft retains the saved preferences reference, so editing a draft changes saved data before save."
      ],
      "fixedCode": "export function createProfileEditor() {\n  let saved = {\n    id: \"profile-17\",\n    displayName: \"Reader\",\n    preferences: { theme: \"light\", digest: true }\n  };\n  return {\n    getSaved() { return saved; },\n    beginDraft() { return { ...saved, preferences: { ...saved.preferences } }; },\n    setTheme(draft, theme) { draft.preferences.theme = theme; },\n    setDigest(draft, enabled) { draft.preferences.digest = enabled; },\n    cancel(draft) { return null; },\n    save(draft) {\n      saved = { ...draft, preferences: { ...draft.preferences } };\n      return saved;\n    }\n  };\n}",
      "explanation": [
        "The outer draft and saved record are different objects, but a shallow spread leaves their nested preferences pointing to the same object.",
        "Copying preferences at the draft boundary isolates the only mutable nested path in this supported data shape.",
        "The existing save operation also copies preferences, so a saved draft cannot continue changing persisted data through its old reference.",
        "Cancel returns null for the caller to discard the draft. No rollback is needed when edits were isolated. Additional mutable nested fields would require their own copying policy."
      ],
      "checks": [
        {
          "action": "Begin a draft and change its theme to dark without saving.",
          "expected": "Saved theme remains light; draft theme is dark."
        },
        {
          "action": "Change the digest preference, then cancel and discard the draft.",
          "expected": "Saved digest remains true; cancel returns null."
        },
        {
          "action": "Change only a draft displayName to Visitor.",
          "expected": "Saved displayName remains Reader before save."
        },
        {
          "action": "Save a dark-theme draft, then edit that old draft to sepia.",
          "expected": "Saved theme remains dark; saved preferences and draft preferences are different objects."
        },
        {
          "action": "Open two drafts and change the first theme.",
          "expected": "Each draft and saved record have distinct preferences objects; the second theme remains light."
        },
        {
          "action": "Save a draft after changing only theme.",
          "expected": "id stays profile-17, displayName stays Reader and digest stays true."
        }
      ]
    }
  },
  {
    "id": "js-review-07",
    "skillId": "javascript",
    "order": 7,
    "difficulty": "medium",
    "title": "Sales report",
    "topicIds": [
      "js-arrays",
      "js-higher-order"
    ],
    "scenario": "A sales dashboard builds daily summaries from order records and a list of day strings. Each record contains an id, a day in YYYY-MM-DD form and a nonnegative integer totalCents. The fixtures use small amounts whose sum is a safe integer. A report may include a day with no matching records.",
    "environment": "node",
    "language": "javascript",
    "code": "export function dailySales(orders, day) {\n  const selected = orders.filter(order => order.day === day);\n  const amounts = selected.map(order => order.totalCents);\n  const totalCents = amounts.reduce((sum, amount) => sum + amount);\n  return {\n    day,\n    orderCount: selected.length,\n    totalCents\n  };\n}\n\nexport function reportDays(orders, days) {\n  return days.map(day => dailySales(orders, day));\n}",
    "hint": {
      "expectedBehavior": [
        "Each summary contains the requested day, the number of matching orders and their numeric totalCents sum.",
        "A day without orders has count zero and totalCents zero. Zero is the additive identity for this report.",
        "Preserve input records and their array. reportDays keeps the requested day order, including repeated days."
      ]
    },
    "solution": {
      "rootCause": [
        "reduce has no initial accumulator. After filter and map produce an empty amounts array, reduce throws instead of returning the report identity zero."
      ],
      "fixedCode": "export function dailySales(orders, day) {\n  const selected = orders.filter(order => order.day === day);\n  const amounts = selected.map(order => order.totalCents);\n  const totalCents = amounts.reduce((sum, amount) => sum + amount, 0);\n  return {\n    day,\n    orderCount: selected.length,\n    totalCents\n  };\n}\n\nexport function reportDays(orders, days) {\n  return days.map(day => dailySales(orders, day));\n}",
      "explanation": [
        "Filtering selects the day, and mapping turns its records into numbers before reduction. The accumulator must remain numeric throughout that path.",
        "The initial value zero makes the sum defined for an empty collection and includes every amount for a nonempty collection.",
        "Zero follows the business meaning of an empty sum. Catching any error and returning zero would also hide unrelated failures.",
        "filter, map and this reducer do not mutate order records; reportDays can reuse the same source for multiple days."
      ],
      "checks": [
        {
          "action": "Summarize an empty order array for 2026-12-01.",
          "expected": "Return day 2026-12-01, orderCount 0 and numeric totalCents 0."
        },
        {
          "action": "Summarize one matching order worth 125 cents.",
          "expected": "Return orderCount 1 and totalCents 125."
        },
        {
          "action": "Summarize matching orders worth 125, 275 and 100 cents, plus another day worth 900.",
          "expected": "Return orderCount 3 and totalCents 500; exclude the other day."
        },
        {
          "action": "Summarize two matching zero-value orders.",
          "expected": "Return orderCount 2 and numeric totalCents 0."
        },
        {
          "action": "Request a day absent from a nonempty order array.",
          "expected": "Return orderCount 0 and totalCents 0."
        },
        {
          "action": "Report a populated day, an empty day and the populated day again using frozen records.",
          "expected": "Keep requested order and duplicate summaries; leave the records and input array unchanged."
        }
      ]
    }
  },
  {
    "id": "js-review-08",
    "skillId": "javascript",
    "order": 8,
    "difficulty": "medium",
    "title": "Booking eligibility",
    "topicIds": [
      "js-operators-equality",
      "js-control-flow"
    ],
    "scenario": "A booking form passes a numeric age value to an eligibility helper and displays its eligibility flag and reason. The helper accepts an optional configuration object containing numeric lower and upper bounds; otherwise it uses the module configuration. Form adapters pass their current value directly to the helper.",
    "environment": "node",
    "language": "javascript",
    "code": "export const bookingRange = Object.freeze({ lower: 18, upper: 65 });\n\nexport function bookingEligibility(value, range = bookingRange) {\n  const { lower, upper } = range;\n  if (!Number.isFinite(lower) || !Number.isFinite(upper) || lower >= upper) {\n    throw new RangeError(\"Invalid booking range\");\n  }\n  if (!Number.isFinite(value)) {\n    return { eligible: false, reason: \"invalid-input\" };\n  }\n  const eligible = lower <= value < upper;\n  return {\n    eligible,\n    reason: eligible ? \"available\" : \"unavailable\"\n  };\n}",
    "hint": {
      "expectedBehavior": [
        "With the default configuration, finite numbers from 18 inclusive to 65 exclusive are eligible; fractional values follow the same interval rule.",
        "For a valid custom range, eligibility means lower <= value and value < upper. Return available for eligible input and unavailable for other finite numbers.",
        "Reject strings, null, undefined, booleans, NaN and infinities with eligible false and reason invalid-input, without numeric coercion.",
        "Configuration bounds must be finite numbers with lower less than upper; otherwise throw RangeError."
      ]
    },
    "solution": {
      "rootCause": [
        "The chained relational expression evaluates lower <= value first. Its boolean result is converted to 0 or 1 for comparison with upper, so it does not test both bounds."
      ],
      "fixedCode": "export const bookingRange = Object.freeze({ lower: 18, upper: 65 });\n\nexport function bookingEligibility(value, range = bookingRange) {\n  const { lower, upper } = range;\n  if (!Number.isFinite(lower) || !Number.isFinite(upper) || lower >= upper) {\n    throw new RangeError(\"Invalid booking range\");\n  }\n  if (!Number.isFinite(value)) {\n    return { eligible: false, reason: \"invalid-input\" };\n  }\n  const eligible = lower <= value && value < upper;\n  return {\n    eligible,\n    reason: eligible ? \"available\" : \"unavailable\"\n  };\n}",
      "explanation": [
        "JavaScript evaluates these relational operators from left to right. For example, a value below 18 yields false for the first comparison, then false < 65 becomes true.",
        "Combining two comparisons with && tests the original numeric value against each bound and respects the inclusive lower and exclusive upper endpoints.",
        "Number.isFinite rejects nonnumeric input without coercion; this guard runs before the range expression in both versions.",
        "Keeping configuration validation separate prevents an invalid interval from silently becoming a user eligibility decision."
      ],
      "checks": [
        {
          "action": "Evaluate default-range values 17 and -1.",
          "expected": "Both return eligible false and reason unavailable."
        },
        {
          "action": "Evaluate the lower boundary 18.",
          "expected": "Return eligible true and reason available."
        },
        {
          "action": "Evaluate interior values 30 and 18.5.",
          "expected": "Both return eligible true and reason available."
        },
        {
          "action": "Evaluate the upper boundary 65.",
          "expected": "Return eligible false and reason unavailable."
        },
        {
          "action": "Evaluate an above-range value of 80.",
          "expected": "Return eligible false and reason unavailable."
        },
        {
          "action": "Evaluate a numeric string, null, undefined, false, NaN and both infinities.",
          "expected": "Each returns eligible false and reason invalid-input."
        },
        {
          "action": "Use range [-2, 1) with values -2, 0 and 1.",
          "expected": "The first two are eligible; 1 is unavailable."
        },
        {
          "action": "Use equal, reversed, string or infinite configuration bounds.",
          "expected": "Each call throws RangeError before evaluating eligibility."
        }
      ]
    }
  },
  {
    "id": "js-review-09",
    "skillId": "javascript",
    "order": 9,
    "difficulty": "medium",
    "title": "Feature access",
    "topicIds": [
      "js-objects",
      "js-prototypes",
      "js-map-set"
    ],
    "scenario": "A navigation helper selects public feature configurations from a fixed local catalogue. Callers provide a feature name or an array of names for a menu. Each registered configuration has a label and a route. The example is an offline navigation fixture, with no server or account integration.",
    "environment": "node",
    "language": "javascript",
    "code": "const catalogue = Object.freeze({\n  search: Object.freeze({ label: \"Search\", route: \"/search\" }),\n  export: Object.freeze({ label: \"Export\", route: \"/export\" })\n});\n\nexport function selectFeature(name) {\n  if (typeof name !== \"string\") return null;\n  const config = catalogue[name];\n  if (!config) return null;\n  return config;\n}\n\nexport function featureMenu(names) {\n  return names.map(name => selectFeature(name)).filter(config => config !== null);\n}",
    "hint": {
      "expectedBehavior": [
        "Only explicitly registered own catalogue names search and export may return configurations. Unknown or inherited names return null.",
        "Nonstrings return null. Name matching is case-sensitive and performs no trimming or coercion.",
        "The menu omits rejected names while preserving the order and repetition of registered names.",
        "This local selection guard is not a complete server authorization system."
      ]
    },
    "solution": {
      "rootCause": [
        "Bracket lookup searches the prototype chain. Inherited values such as toString and constructor are truthy and are accepted as configurations by the existing guard."
      ],
      "fixedCode": "const catalogue = Object.freeze({\n  search: Object.freeze({ label: \"Search\", route: \"/search\" }),\n  export: Object.freeze({ label: \"Export\", route: \"/export\" })\n});\n\nexport function selectFeature(name) {\n  if (typeof name !== \"string\") return null;\n  if (!Object.hasOwn(catalogue, name)) return null;\n  const config = catalogue[name];\n  return config;\n}\n\nexport function featureMenu(names) {\n  return names.map(name => selectFeature(name)).filter(config => config !== null);\n}",
      "explanation": [
        "Object.hasOwn checks registration on the catalogue itself before its value is read. It rejects inherited properties regardless of their truthiness.",
        "Freezing the catalogue prevents writes but does not remove its prototype. It therefore does not make the original lookup an own-property check.",
        "The existing string guard and null-filtering menu behavior stay intact. A Map with explicit entries would also satisfy this contract.",
        "The fixture only selects public local metadata. Any real protected operation requires its own server authorization checks."
      ],
      "checks": [
        {
          "action": "Select search and export.",
          "expected": "Return their Search /search and Export /export configurations."
        },
        {
          "action": "Select missing, Search, an empty string and a space-padded search name.",
          "expected": "Return null for each exact unregistered name."
        },
        {
          "action": "Select the harmless string toString.",
          "expected": "Return null."
        },
        {
          "action": "Select the harmless string constructor.",
          "expected": "Return null."
        },
        {
          "action": "Select the harmless string __proto__.",
          "expected": "Return null."
        },
        {
          "action": "Select null, undefined, a number and a plain object.",
          "expected": "Return null for every nonstring."
        },
        {
          "action": "Build a menu for export, toString, missing, search and export, then an empty menu.",
          "expected": "Return Export, Search, Export in that order and an empty array for the empty input."
        }
      ]
    }
  },
  {
    "id": "js-review-10",
    "skillId": "javascript",
    "order": 10,
    "difficulty": "medium",
    "title": "Delivery estimate",
    "topicIds": [
      "js-this-binding",
      "js-functions"
    ],
    "scenario": "A delivery service holds numeric baseDays and daysPerZone settings and exposes an estimate method. A preview helper passes that method into a row-building callback helper for an array of nonnegative integer zone numbers. Settings and zones are small finite numbers. This snippet runs as an ECMAScript module on Node 22.",
    "environment": "node",
    "language": "javascript",
    "code": "export function createDeliveryService(baseDays = 2, daysPerZone = 1) {\n  return {\n    baseDays,\n    daysPerZone,\n    estimate(zone) {\n      return this.baseDays + zone * this.daysPerZone;\n    }\n  };\n}\n\nexport function estimateRows(zones, estimate) {\n  return zones.map(zone => ({ zone, days: estimate(zone) }));\n}\n\nexport function deliveryPreview(service, zones) {\n  const estimate = service.estimate;\n  return estimateRows(zones, estimate);\n}",
    "hint": {
      "expectedBehavior": [
        "A direct call and a preview callback must calculate baseDays + zone * daysPerZone using the selected service object.",
        "A callback prepared for a service must remain connected to that receiver and read its current settings when invoked.",
        "Two services keep independent settings. Preserve input zone order and produce an empty array for no zones."
      ]
    },
    "solution": {
      "rootCause": [
        "deliveryPreview detaches service.estimate and estimateRows calls it as a plain function. In an ESM module this is undefined for that call, so the method cannot read baseDays."
      ],
      "fixedCode": "export function createDeliveryService(baseDays = 2, daysPerZone = 1) {\n  return {\n    baseDays,\n    daysPerZone,\n    estimate(zone) {\n      return this.baseDays + zone * this.daysPerZone;\n    }\n  };\n}\n\nexport function estimateRows(zones, estimate) {\n  return zones.map(zone => ({ zone, days: estimate(zone) }));\n}\n\nexport function deliveryPreview(service, zones) {\n  const estimate = service.estimate.bind(service);\n  return estimateRows(zones, estimate);\n}",
      "explanation": [
        "A method receives its object through the call expression service.estimate(zone); storing just the function does not store that receiver.",
        "bind creates a callable wrapper that supplies service as this when estimateRows invokes it. It does not snapshot the numeric configuration.",
        "Later property changes are therefore visible through the callback, while callbacks bound to different services remain independent.",
        "An arrow used as the object method would capture lexical this rather than the service receiver. An explicit wrapper that calls the method on service is another valid implementation."
      ],
      "checks": [
        {
          "action": "Call the default service method directly for zone 3.",
          "expected": "Return 5 days."
        },
        {
          "action": "Preview default-service zones 0, 2 and 3 through the callback helper.",
          "expected": "Return rows with 2, 4 and 5 days in input order."
        },
        {
          "action": "Capture the callback passed by deliveryPreview, change service settings to baseDays 5 and daysPerZone 2, then invoke it for zone 3.",
          "expected": "Return 11 days using the changed settings."
        },
        {
          "action": "Preview zone 2 for a default service and a second service configured with 4 and 3.",
          "expected": "Return 4 days and 10 days respectively."
        },
        {
          "action": "Preview an empty zone array.",
          "expected": "Return an empty array without invoking the estimate callback."
        },
        {
          "action": "Preview frozen zones [2, 0, 2] for a default service.",
          "expected": "Return days [4, 2, 4]; preserve repetitions, order and the input array."
        }
      ]
    }
  },
  {
    "id": "js-review-11",
    "skillId": "javascript",
    "order": 11,
    "difficulty": "medium",
    "title": "Item actions",
    "topicIds": [
      "js-variables-scope",
      "js-closures",
      "js-dom-events"
    ],
    "scenario": "A visitor desk page lists three downloadable items, each represented by an id and a label. Staff can select an item button and inspect the action history below the list.",
    "environment": "browser",
    "language": "javascript",
    "html": "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Item actions</title></head>\n<body>\n<main><h1>Visitor desk</h1><div id=\"items\"></div><ol id=\"actions\" aria-label=\"Action history\"></ol></main>\n<script type=\"module\" src=\"./exercise.mjs\"></script>\n</body>\n</html>",
    "code": "const items = [\n  { id: 'map', label: 'Route map' },\n  { id: 'guide', label: 'Visitor guide' },\n  { id: 'pass', label: 'Entry pass' }\n];\nconst container = document.querySelector('#items');\nconst log = document.querySelector('#actions');\nfunction recordAction(id) {\n  const entry = document.createElement('li');\n  entry.textContent = id;\n  log.append(entry);\n}\nfor (var item of items) {\n  const button = document.createElement('button');\n  button.type = 'button';\n  button.textContent = item.label;\n  button.dataset.id = item.id;\n  button.addEventListener('click', () => recordAction(item.id));\n  container.append(button);\n}",
    "hint": {
      "expectedBehavior": [
        "Each button records its own item identifier once per click: map, guide or pass.",
        "Repeated clicks keep using the selected item. A fresh page begins with an empty history."
      ]
    },
    "solution": {
      "rootCause": [
        "All handlers close over the same var binding. After rendering, that binding contains the last item."
      ],
      "fixedCode": "const items = [\n  { id: 'map', label: 'Route map' },\n  { id: 'guide', label: 'Visitor guide' },\n  { id: 'pass', label: 'Entry pass' }\n];\nconst container = document.querySelector('#items');\nconst log = document.querySelector('#actions');\nfunction recordAction(id) {\n  const entry = document.createElement('li');\n  entry.textContent = id;\n  log.append(entry);\n}\nfor (const item of items) {\n  const button = document.createElement('button');\n  button.type = 'button';\n  button.textContent = item.label;\n  button.dataset.id = item.id;\n  button.addEventListener('click', () => recordAction(item.id));\n  container.append(button);\n}",
      "explanation": [
        "A closure reads the binding when the handler runs; it does not save the value present when the handler was created.",
        "A const binding in a for-of loop is created separately for each iteration, so each handler retains its own item.",
        "Staff can then select any listed document without recording a different document. A let binding or a function receiving the current id could also meet the contract."
      ],
      "checks": [
        {
          "action": "Click the first button.",
          "expected": "History is [map]."
        },
        {
          "action": "Click the middle button.",
          "expected": "History is [guide]."
        },
        {
          "action": "Click the last button.",
          "expected": "History is [pass]."
        },
        {
          "action": "Click first, middle and last in that order.",
          "expected": "History is [map, guide, pass]."
        },
        {
          "action": "Click the first button twice.",
          "expected": "History is [map, map]."
        },
        {
          "action": "Open a fresh page, then click the middle button.",
          "expected": "History starts empty and becomes [guide]."
        }
      ]
    }
  },
  {
    "id": "js-review-12",
    "skillId": "javascript",
    "order": 12,
    "difficulty": "medium",
    "title": "List toolbar",
    "topicIds": [
      "js-dom",
      "js-dom-events"
    ],
    "scenario": "A document list has a shared toolbar listener on its row container. Each row has an Archive button containing text and an icon. Staff can add another row with the Add document control and inspect the action history.",
    "environment": "browser",
    "language": "javascript",
    "html": "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>List toolbar</title><style>#rows { min-height: 120px; padding-bottom: 30px; } button { padding: 8px; } .icon { display: inline-block; padding: 6px; }</style></head>\n<body>\n<main><h1>Documents</h1><button id=\"add\" type=\"button\">Add document</button><ul id=\"rows\"></ul><ol id=\"actions\" aria-label=\"Action history\"></ol></main>\n<script type=\"module\" src=\"./exercise.mjs\"></script>\n</body>\n</html>",
    "code": "const list = document.querySelector('#rows');\nconst log = document.querySelector('#actions');\nlet nextId = 3;\nfunction addRow(id) {\n  const row = document.createElement('li');\n  row.dataset.id = String(id);\n  row.innerHTML = '<span>Document ' + id + '</span> <button type=\"button\" data-action=\"archive\">Archive <span class=\"icon\" aria-hidden=\"true\">▣</span></button>';\n  list.append(row);\n}\nlist.addEventListener('click', event => {\n  if (!(event.target instanceof Element)) return;\n  if (!event.target.matches('button[data-action=\"archive\"]')) return;\n  const button = event.target;\n  const row = button.closest('li[data-id]');\n  if (!row || row.parentElement !== list) return;\n  const entry = document.createElement('li');\n  entry.textContent = row.dataset.id;\n  log.append(entry);\n});\ndocument.querySelector('#add').addEventListener('click', () => addRow(nextId++));\naddRow(1);\naddRow(2);",
    "hint": {
      "expectedBehavior": [
        "Clicking button text or its nested icon records exactly one action for that row.",
        "Container background and row label clicks do nothing.",
        "New rows use the same delegated listener without attaching listeners to individual rows."
      ]
    },
    "solution": {
      "rootCause": [
        "event.target is the deepest clicked element. An icon click targets the span, which does not match the button selector."
      ],
      "fixedCode": "const list = document.querySelector('#rows');\nconst log = document.querySelector('#actions');\nlet nextId = 3;\nfunction addRow(id) {\n  const row = document.createElement('li');\n  row.dataset.id = String(id);\n  row.innerHTML = '<span>Document ' + id + '</span> <button type=\"button\" data-action=\"archive\">Archive <span class=\"icon\" aria-hidden=\"true\">▣</span></button>';\n  list.append(row);\n}\nlist.addEventListener('click', event => {\n  if (!(event.target instanceof Element)) return;\n  const button = event.target.closest('button[data-action=\"archive\"]');\n  if (!button || !list.contains(button)) return;\n  const row = button.closest('li[data-id]');\n  if (!row || row.parentElement !== list) return;\n  const entry = document.createElement('li');\n  entry.textContent = row.dataset.id;\n  log.append(entry);\n});\ndocument.querySelector('#add').addEventListener('click', () => addRow(nextId++));\naddRow(1);\naddRow(2);",
      "explanation": [
        "The event bubbles from the nested span to the container, so the shared listener still receives it.",
        "closest finds the action button from either the button itself or a descendant. The Element guard permits safe DOM method calls.",
        "Containment and direct row ownership checks keep actions within this list. Delegation continues to cover rows added later."
      ],
      "checks": [
        {
          "action": "Click the text area of row 1 Archive.",
          "expected": "History is [1]."
        },
        {
          "action": "Click row 1 nested icon.",
          "expected": "History is [1]."
        },
        {
          "action": "Click container background.",
          "expected": "History stays empty."
        },
        {
          "action": "Add document 3 and click its icon.",
          "expected": "History is [3]."
        },
        {
          "action": "Click row 2 text and then its icon.",
          "expected": "History is [2, 2]."
        },
        {
          "action": "Click a row label and Add document.",
          "expected": "Neither action adds to the history."
        }
      ]
    }
  },
  {
    "id": "js-review-13",
    "skillId": "javascript",
    "order": 13,
    "difficulty": "medium",
    "title": "Reading preferences",
    "topicIds": [
      "js-json-dates-regex",
      "js-web-storage",
      "js-errors"
    ],
    "scenario": "A reading page loads saved display settings from the reading key in localStorage during startup. The saved text may contain a JSON object with a size field. Readers can use the text-size button after startup and view the loading status.",
    "environment": "browser",
    "language": "javascript",
    "html": "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Reading preferences</title><style>[data-size=\"large\"] { font-size: 24px; }</style></head>\n<body>\n<main><h1>Reading room</h1><p id=\"article\" data-size=\"normal\">Today's reading selection.</p><button id=\"toggle\" type=\"button\">Change text size</button><p id=\"status\">Loading</p><p id=\"ready\">Starting</p></main>\n<script type=\"module\" src=\"./exercise.mjs\"></script>\n</body>\n</html>",
    "code": "// The optional adapter is an injectable storage boundary for offline checks.\nexport function startReading(readSaved = () => localStorage.getItem('reading')) {\n  let raw;\n  let status = 'default';\n  try {\n    raw = readSaved();\n  } catch {\n    status = 'unavailable';\n  }\n  const saved = raw == null ? null : JSON.parse(raw);\n  const supported = saved !== null && typeof saved === 'object' &&\n    !Array.isArray(saved) && (saved.size === 'normal' || saved.size === 'large');\n  const size = supported ? saved.size : 'normal';\n  if (supported) status = 'restored';\n  document.querySelector('#article').dataset.size = size;\n  document.querySelector('#status').textContent = status;\n  document.querySelector('#ready').textContent = 'Reading controls ready';\n  document.querySelector('#toggle').onclick = () => {\n    const article = document.querySelector('#article');\n    article.dataset.size = article.dataset.size === 'normal' ? 'large' : 'normal';\n  };\n}\nstartReading();",
    "hint": {
      "expectedBehavior": [
        "Objects with size normal or large restore that setting and show restored.",
        "Missing, malformed or unsupported data selects normal, shows default and leaves the controls usable.",
        "A failed storage read selects normal and shows unavailable rather than claiming restoration."
      ]
    },
    "solution": {
      "rootCause": [
        "JSON.parse throws a SyntaxError for malformed stored text. That call is outside the storage-read try block and interrupts the remaining startup work."
      ],
      "fixedCode": "// The optional adapter is an injectable storage boundary for offline checks.\nexport function startReading(readSaved = () => localStorage.getItem('reading')) {\n  let raw;\n  let status = 'default';\n  try {\n    raw = readSaved();\n  } catch {\n    status = 'unavailable';\n  }\n  let saved = null;\n  if (raw != null) {\n    try {\n      saved = JSON.parse(raw);\n    } catch {\n      status = 'default';\n    }\n  }\n  const supported = saved !== null && typeof saved === 'object' &&\n    !Array.isArray(saved) && (saved.size === 'normal' || saved.size === 'large');\n  const size = supported ? saved.size : 'normal';\n  if (supported) status = 'restored';\n  document.querySelector('#article').dataset.size = size;\n  document.querySelector('#status').textContent = status;\n  document.querySelector('#ready').textContent = 'Reading controls ready';\n  document.querySelector('#toggle').onclick = () => {\n    const article = document.querySelector('#article');\n    article.dataset.size = article.dataset.size === 'normal' ? 'large' : 'normal';\n  };\n}\nstartReading();",
      "explanation": [
        "localStorage contains strings, and previously saved content can be damaged or written by another page version.",
        "Reading, parsing and checking the supported shape are separate steps. The existing read guard already distinguishes inaccessible storage.",
        "The corrected parse guard selects the declared fallback, then continues DOM setup and control registration.",
        "Shape checking remains necessary after successful parsing: valid JSON does not automatically represent a supported preference."
      ],
      "checks": [
        {
          "action": "Load real storage containing {\"size\":\"large\"}.",
          "expected": "Size is large, status restored and the control works."
        },
        {
          "action": "Load real storage containing {\"size\":\"normal\"}.",
          "expected": "Size is normal and status restored."
        },
        {
          "action": "Load with no reading key.",
          "expected": "Size is normal, status default and the control works."
        },
        {
          "action": "Load real storage containing {broken.",
          "expected": "Size is normal, status default and startup completes."
        },
        {
          "action": "Load real storage containing null, an array, or {\"size\":\"tiny\"}.",
          "expected": "Each selects normal with status default."
        },
        {
          "action": "Call startReading with a labelled adapter that throws on read.",
          "expected": "Size is normal, status unavailable and the control works; this is adapter evidence, not browser policy enforcement."
        }
      ]
    }
  },
  {
    "id": "js-review-14",
    "skillId": "javascript",
    "order": 14,
    "difficulty": "medium",
    "title": "Status panel",
    "topicIds": [
      "js-dom-events",
      "js-memory"
    ],
    "scenario": "An operations page contains two independent status panels and a Publish status button connected to a local event feed. Each panel has Open and Close controls and displays the number of events it has received.",
    "environment": "browser",
    "language": "javascript",
    "html": "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Status panel</title></head>\n<body>\n<main><h1>Operations</h1><button id=\"publish\" type=\"button\">Publish status</button>\n<section id=\"north\" data-panel data-open=\"false\"><h2>North</h2><button type=\"button\" data-open>Open</button><button type=\"button\" data-close>Close</button><output>0</output></section>\n<section id=\"south\" data-panel data-open=\"false\"><h2>South</h2><button type=\"button\" data-open>Open</button><button type=\"button\" data-close>Close</button><output>0</output></section></main>\n<script type=\"module\" src=\"./exercise.mjs\"></script>\n</body>\n</html>",
    "code": "const feed = new EventTarget();\nfunction createPanel(root) {\n  const output = root.querySelector('output');\n  let count = 0;\n  let cleanup = null;\n  function receive() {\n    count += 1;\n    output.textContent = String(count);\n  }\n  function open() {\n    if (cleanup) return;\n    const listener = () => receive();\n    feed.addEventListener('status', listener, false);\n    cleanup = () => {\n      feed.removeEventListener('status', () => receive(), false);\n    };\n    root.dataset.open = 'true';\n  }\n  function close() {\n    if (!cleanup) return;\n    cleanup();\n    cleanup = null;\n    root.dataset.open = 'false';\n  }\n  root.querySelector('[data-open]').addEventListener('click', open);\n  root.querySelector('[data-close]').addEventListener('click', close);\n}\ndocument.querySelectorAll('[data-panel]').forEach(createPanel);\ndocument.querySelector('#publish').addEventListener('click', () => {\n  feed.dispatchEvent(new Event('status'));\n});",
    "hint": {
      "expectedBehavior": [
        "Each open panel increments its count once per published event. Closed panels do not react.",
        "Reopening resumes with one listener and preserves the existing count. Repeated Open or Close calls are harmless.",
        "Panels operate independently. Disposing one panel must not affect updates in another panel."
      ]
    },
    "solution": {
      "rootCause": [
        "The cleanup arrow is a new function object, so removeEventListener does not remove the originally registered listener."
      ],
      "fixedCode": "const feed = new EventTarget();\nfunction createPanel(root) {\n  const output = root.querySelector('output');\n  let count = 0;\n  let cleanup = null;\n  function receive() {\n    count += 1;\n    output.textContent = String(count);\n  }\n  function open() {\n    if (cleanup) return;\n    const listener = () => receive();\n    feed.addEventListener('status', listener, false);\n    cleanup = () => {\n      feed.removeEventListener('status', listener, false);\n    };\n    root.dataset.open = 'true';\n  }\n  function close() {\n    if (!cleanup) return;\n    cleanup();\n    cleanup = null;\n    root.dataset.open = 'false';\n  }\n  root.querySelector('[data-open]').addEventListener('click', open);\n  root.querySelector('[data-close]').addEventListener('click', close);\n}\ndocument.querySelectorAll('[data-panel]').forEach(createPanel);\ndocument.querySelector('#publish').addEventListener('click', () => {\n  feed.dispatchEvent(new Event('status'));\n});",
      "explanation": [
        "Functions with identical bodies still have different identities. EventTarget matches the event type, listener identity and capture flag during removal.",
        "Keeping the listener reference in the open call lets its cleanup closure remove that exact subscription with the same capture flag.",
        "The open guard prevents duplicate subscriptions while open, and the close guard makes repeated cleanup harmless.",
        "Removing closed subscriptions prevents stale updates and retained panel closures. Observable event counts demonstrate cleanup here; they do not measure heap usage."
      ],
      "checks": [
        {
          "action": "Publish before opening either panel.",
          "expected": "Both counts remain 0."
        },
        {
          "action": "Open North twice, then publish.",
          "expected": "North is 1 and South is 0."
        },
        {
          "action": "Open North, publish, close North and publish again.",
          "expected": "North stays 1 after closing."
        },
        {
          "action": "Open, publish, close, reopen North and publish.",
          "expected": "North is 2."
        },
        {
          "action": "Open both, publish, close North and publish.",
          "expected": "North is 1 and South is 2."
        },
        {
          "action": "Open North, close twice, publish, reopen and publish.",
          "expected": "North is 1; repeated cleanup has no effect."
        }
      ]
    }
  },
  {
    "id": "js-review-15",
    "skillId": "javascript",
    "order": 15,
    "difficulty": "medium",
    "title": "Search input",
    "topicIds": [
      "js-closures",
      "js-timers",
      "js-debounce-throttle"
    ],
    "scenario": "A search controller receives text through input(text) and passes scheduled queries to a supplied search operation. Each controller also exposes dispose(). An optional clock boundary supplies timer methods for offline checks; normal use relies on standard JavaScript timers.",
    "environment": "node",
    "language": "javascript",
    "code": "// clock supplies setTimeout and clearTimeout; the default uses standard timers.\nfunction debounce(run, delay, clock) {\n  let timer;\n  const schedule = text => {\n    clock.clearTimeout(timer);\n    timer = clock.setTimeout(() => {\n      timer = undefined;\n      run(text);\n    }, delay);\n  };\n  schedule.cancel = () => {\n    clock.clearTimeout(timer);\n    timer = undefined;\n  };\n  return schedule;\n}\nexport function createSearch(run, clock = globalThis) {\n  const schedules = new Set();\n  let disposed = false;\n  return {\n    input(text) {\n      if (disposed) return;\n      const schedule = debounce(run, 200, clock);\n      schedules.add(schedule);\n      schedule(text);\n    },\n    dispose() {\n      disposed = true;\n      for (const schedule of schedules) schedule.cancel();\n      schedules.clear();\n    }\n  };\n}",
    "hint": {
      "expectedBehavior": [
        "Within a burst, search runs once with the latest text, 200 milliseconds after the last input. It does not run before that boundary.",
        "Separate bursts run independently, including an empty string query. Separate search controllers do not cancel each other.",
        "Disposing cancels all pending work and ignores later input; disposing again is harmless."
      ]
    },
    "solution": {
      "rootCause": [
        "Every input call constructs a new debounced function. Each function has its own timer binding, so clearing one timer cannot cancel timers belonging to earlier inputs."
      ],
      "fixedCode": "// clock supplies setTimeout and clearTimeout; the default uses standard timers.\nfunction debounce(run, delay, clock) {\n  let timer;\n  const schedule = text => {\n    clock.clearTimeout(timer);\n    timer = clock.setTimeout(() => {\n      timer = undefined;\n      run(text);\n    }, delay);\n  };\n  schedule.cancel = () => {\n    clock.clearTimeout(timer);\n    timer = undefined;\n  };\n  return schedule;\n}\nexport function createSearch(run, clock = globalThis) {\n  const schedule = debounce(run, 200, clock);\n  let disposed = false;\n  return {\n    input(text) {\n      if (disposed) return;\n      schedule(text);\n    },\n    dispose() {\n      disposed = true;\n      schedule.cancel();\n    }\n  };\n}",
      "explanation": [
        "The debounce helper keeps cancellation state in a closure. That state must be shared across input events for the same controller.",
        "Constructing one wrapper when createSearch runs gives all of its input calls access to the same timer.",
        "A later input clears the pending timer and starts a full new 200 millisecond interval using the latest text.",
        "Disposal cancels the shared timer and blocks later scheduling. Each controller still owns its own wrapper."
      ],
      "checks": [
        {
          "action": "Enter a single query and advance to 199 then 200 milliseconds.",
          "expected": "No call at 199; one call with that query at 200."
        },
        {
          "action": "Enter a at 0, ab at 50 and abc at 100 milliseconds; advance to 300.",
          "expected": "Only abc runs, exactly at 300, with no earlier call."
        },
        {
          "action": "Finish one burst, then enter another query.",
          "expected": "Each burst produces its own call after its final delay."
        },
        {
          "action": "Enter an empty string and advance 200 milliseconds.",
          "expected": "One call contains the empty string."
        },
        {
          "action": "Enter two queries, dispose twice before the delay and advance time.",
          "expected": "No calls or pending timers remain; later input is ignored."
        },
        {
          "action": "Schedule two independent controllers and dispose one.",
          "expected": "Only the other controller runs after its delay."
        }
      ]
    }
  },
  {
    "id": "js-review-16",
    "skillId": "javascript",
    "order": 16,
    "difficulty": "hard",
    "title": "Search results",
    "topicIds": [
      "js-async-await",
      "js-fetch-abort",
      "js-dom"
    ],
    "scenario": "A catalogue page has a search input, a results list and a status message. Typing calls an injected asynchronous request function with the query text. The request resolves to display strings or rejects with an Error. The mounting function returns a disposal method for page navigation.",
    "environment": "browser",
    "language": "javascript",
    "html": "<!doctype html>\n<html lang=\"en\">\n<head><meta charset=\"utf-8\"><title>Search results</title></head>\n<body>\n  <label for=\"query\">Search catalogue</label><input id=\"query\" type=\"search\">\n  <p id=\"status\" role=\"status\">Ready</p>\n  <ul id=\"results\"></ul>\n</body>\n</html>",
    "code": "// Inject request(query), returning a promise of an array of display strings.\nexport function mountSearch(request) {\n  const input = document.querySelector('#query');\n  const status = document.querySelector('#status');\n  const results = document.querySelector('#results');\n  async function search() {\n    const query = input.value;\n    results.replaceChildren();\n    status.textContent = 'Loading';\n    try {\n      const items = await request(query);\n      results.replaceChildren(...items.map(text => {\n        const item = document.createElement('li');\n        item.textContent = text;\n        return item;\n      }));\n      status.textContent = 'Ready';\n    } catch (error) {\n      results.replaceChildren();\n      status.textContent = error.message;\n    }\n  }\n  input.addEventListener('input', search);\n  return { dispose() { input.removeEventListener('input', search); } };\n}",
    "hint": {
      "expectedBehavior": [
        "Only the current query may update the results or the Loading, Ready and error status.",
        "An older success or failure must leave the current view unchanged, including while the current query is loading.",
        "Disposal removes the input listener and prevents all pending completions from changing the DOM. It leaves the last displayed view in place."
      ]
    },
    "solution": {
      "rootCause": [
        "Every completion writes to the same DOM without checking which query owns the view.",
        "Removing the input listener does not stop already running async handlers."
      ],
      "fixedCode": "// Inject request(query), returning a promise of an array of display strings.\nexport function mountSearch(request) {\n  const input = document.querySelector('#query');\n  const status = document.querySelector('#status');\n  const results = document.querySelector('#results');\n  let sequence = 0;\n  let disposed = false;\n  async function search() {\n    const ticket = ++sequence;\n    const current = () => !disposed && ticket === sequence;\n    const query = input.value;\n    results.replaceChildren();\n    status.textContent = 'Loading';\n    try {\n      const items = await request(query);\n      if (!current()) return;\n      results.replaceChildren(...items.map(text => {\n        const item = document.createElement('li');\n        item.textContent = text;\n        return item;\n      }));\n      status.textContent = 'Ready';\n    } catch (error) {\n      if (!current()) return;\n      results.replaceChildren();\n      status.textContent = error.message;\n    }\n  }\n  input.addEventListener('input', search);\n  return { dispose() {\n    disposed = true;\n    ++sequence;\n    input.removeEventListener('input', search);\n  } };\n}",
      "explanation": [
        "Each await yields control, so response order can differ from input order.",
        "A monotonically increasing ticket gives each request an identity. Both success and failure verify ownership before writing.",
        "The active request sets Loading before awaiting; obsolete completions cannot replace it with Ready or an error.",
        "Disposal invalidates pending tickets and removes the listener. Repeated disposal is harmless.",
        "This policy ignores obsolete results rather than cancelling the injected operation. No network cancellation is claimed."
      ],
      "checks": [
        {
          "action": "Complete one query normally.",
          "expected": "Its items render as text and status becomes Ready."
        },
        {
          "action": "Complete the newer query, then the older success.",
          "expected": "The newer items and Ready status remain."
        },
        {
          "action": "Complete the newer query, then reject the older request.",
          "expected": "The newer items and Ready status remain."
        },
        {
          "action": "Finish an older success while the newer request is pending.",
          "expected": "Results stay empty and status stays Loading."
        },
        {
          "action": "Reject the current request; also resolve a query with an empty list.",
          "expected": "The current error is displayed; an empty success shows no items and Ready."
        },
        {
          "action": "Dispose twice with a request pending, then resolve or reject it and type again.",
          "expected": "The DOM stays as it was at disposal and no further requests start."
        }
      ]
    }
  },
  {
    "id": "js-review-17",
    "skillId": "javascript",
    "order": 17,
    "difficulty": "hard",
    "title": "Bulk export",
    "topicIds": [
      "js-higher-order",
      "js-async-await",
      "js-promise-combinators"
    ],
    "scenario": "A reporting tool exports a dense array of selected records, each with a string id. The caller supplies exportRecord(record), which returns a reference asynchronously or throws an Error. The helper returns per-record outcomes and an exported count for the summary panel.",
    "environment": "node",
    "language": "javascript",
    "code": "// Inject exportRecord(record), returning a promise of an export reference.\nexport async function exportSelected(records, exportRecord) {\n  const outcomes = new Array(records.length);\n  await records.forEach(async (record, index) => {\n    try {\n      const reference = await exportRecord(record);\n      outcomes[index] = { id: record.id, status: 'fulfilled', reference };\n    } catch (error) {\n      outcomes[index] = { id: record.id, status: 'rejected', message: error.message };\n    }\n  });\n  return {\n    outcomes,\n    exported: outcomes.filter(item => item.status === 'fulfilled').length\n  };\n}",
    "hint": {
      "expectedBehavior": [
        "Start one operation for each record and settle the aggregate only after every operation settles, using an all-settled policy.",
        "Outcomes follow input order, with fulfilled references or rejected messages; exported counts only fulfilled outcomes.",
        "Empty input returns an empty outcomes array and zero exported. Both synchronous throws and asynchronous errors become rejected outcomes without unhandled rejections."
      ]
    },
    "solution": {
      "rootCause": [
        "forEach returns undefined and ignores callback promises, so awaiting it does not await the export operations."
      ],
      "fixedCode": "// Inject exportRecord(record), returning a promise of an export reference.\nexport async function exportSelected(records, exportRecord) {\n  const outcomes = new Array(records.length);\n  await Promise.all(records.map(async (record, index) => {\n    try {\n      const reference = await exportRecord(record);\n      outcomes[index] = { id: record.id, status: 'fulfilled', reference };\n    } catch (error) {\n      outcomes[index] = { id: record.id, status: 'rejected', message: error.message };\n    }\n  }));\n  return {\n    outcomes,\n    exported: outcomes.filter(item => item.status === 'fulfilled').length\n  };\n}",
      "explanation": [
        "The aggregate returns a partially filled array and computes exported before pending callbacks finish.",
        "map collects the callback promises. Promise.all waits for that collected set.",
        "Each callback catches its own failure, so Promise.all implements the declared all-settled business policy here.",
        "Writing by index preserves selection order even when exports settle in another order. The count is computed only after completion."
      ],
      "checks": [
        {
          "action": "Keep two exports behind deferred promises.",
          "expected": "Both start and the returned aggregate remains pending."
        },
        {
          "action": "Resolve the second export before the first.",
          "expected": "The aggregate waits, then returns input-ordered outcomes and exported equal to two."
        },
        {
          "action": "Reject one export while the other remains pending.",
          "expected": "The aggregate still waits; final outcomes include one error and exported equal to one."
        },
        {
          "action": "Export an empty selection.",
          "expected": "The result is outcomes [] and exported 0."
        },
        {
          "action": "Use an immediately successful exporter for one record.",
          "expected": "The reference and exported count of one are returned."
        },
        {
          "action": "Throw synchronously from the injected exporter.",
          "expected": "The outcome is rejected, exported is zero and no unhandled rejection occurs."
        }
      ]
    }
  },
  {
    "id": "js-review-18",
    "skillId": "javascript",
    "order": 18,
    "difficulty": "hard",
    "title": "Inventory hold",
    "topicIds": [
      "js-async-await",
      "js-closures",
      "js-errors"
    ],
    "scenario": "An in-memory inventory service handles quantity requests in one JavaScript process. It receives an initial whole-number stock and an injected asynchronous confirmation function. Callers can request a hold and inspect available stock while confirmation is running.",
    "environment": "node",
    "language": "javascript",
    "code": "// Single-process teaching fixture; confirm(quantity) resolves or throws an Error.\nexport function createInventory(initialStock, confirm) {\n  if (!Number.isSafeInteger(initialStock) || initialStock < 0) {\n    throw new RangeError('Invalid stock');\n  }\n  let available = initialStock;\n  return {\n    available: () => available,\n    async hold(quantity) {\n      if (!Number.isSafeInteger(quantity) || quantity <= 0) {\n        throw new RangeError('Invalid quantity');\n      }\n      if (quantity > available) throw new Error('Unavailable');\n      await confirm(quantity);\n      available -= quantity;\n      return { quantity, status: 'accepted' };\n    }\n  };\n}",
    "hint": {
      "expectedBehavior": [
        "Accepted quantities plus pending holds must never exceed the initial stock in this single-process fixture, including while confirmations are pending.",
        "Successful confirmation keeps the quantity reserved. Failed confirmation releases its hold exactly once and rejects with the original error.",
        "Reject nonpositive or unsafe integer quantities and requests above available stock without invoking confirmation. A released quantity may be retried."
      ]
    },
    "solution": {
      "rootCause": [
        "Stock is checked before await but reduced afterward, letting concurrent calls pass the same availability check."
      ],
      "fixedCode": "// Single-process teaching fixture; confirm(quantity) resolves or throws an Error.\nexport function createInventory(initialStock, confirm) {\n  if (!Number.isSafeInteger(initialStock) || initialStock < 0) {\n    throw new RangeError('Invalid stock');\n  }\n  let available = initialStock;\n  return {\n    available: () => available,\n    async hold(quantity) {\n      if (!Number.isSafeInteger(quantity) || quantity <= 0) {\n        throw new RangeError('Invalid quantity');\n      }\n      if (quantity > available) throw new Error('Unavailable');\n      available -= quantity;\n      try {\n        await confirm(quantity);\n        return { quantity, status: 'accepted' };\n      } catch (error) {\n        available += quantity;\n        throw error;\n      }\n    }\n  };\n}",
      "explanation": [
        "An async function executes synchronously until its first await. Moving the reservation before await makes it visible to the next caller.",
        "The confirmation may reject or throw synchronously. The catch path returns precisely the reserved quantity before rethrowing.",
        "A confirmed hold remains deducted; there is no timer-based expiry or release API in this bounded teaching fixture.",
        "This closure coordinates one process only. It does not provide database transactions or distributed locking."
      ],
      "checks": [
        {
          "action": "Request one item and complete confirmation.",
          "expected": "The hold is accepted and availability becomes zero."
        },
        {
          "action": "Start two callers for one item with confirmation pending.",
          "expected": "Only the first reaches confirmation; the second rejects Unavailable and availability never becomes negative."
        },
        {
          "action": "Reject a pending hold, then retry and succeed.",
          "expected": "The first error propagates, stock is restored once, and the retry is accepted."
        },
        {
          "action": "With stock two, run two holds; settle one successfully and reject the other in either order.",
          "expected": "One item remains available and one accepted hold remains reserved."
        },
        {
          "action": "Supply zero, a negative, a fraction, text or an unsafe integer quantity; also try invalid initial stock.",
          "expected": "Validation rejects without confirmation or stock changes."
        },
        {
          "action": "Throw synchronously during confirmation, or request more than stock.",
          "expected": "A confirmation throw releases the hold; an oversized request never starts confirmation."
        }
      ]
    }
  },
  {
    "id": "js-review-19",
    "skillId": "javascript",
    "order": 19,
    "difficulty": "hard",
    "title": "Request deadline",
    "topicIds": [
      "js-promises",
      "js-promise-combinators",
      "js-fetch-abort",
      "js-timers"
    ],
    "scenario": "A request helper wraps an injected fetch-shaped transport that resolves with data or rejects with an Error. The transport accepts an AbortSignal and releases local resources when aborted. Callers configure a deadline, an optional cancellation signal and an optional clock with setTimeout and clearTimeout.",
    "environment": "node",
    "language": "javascript",
    "code": "// Inject an AbortSignal-aware offline transport and a setTimeout/clearTimeout clock.\nexport async function requestWithDeadline(transport, {\n  delay = 1000, signal, clock = globalThis\n} = {}) {\n  if (!Number.isFinite(delay) || delay < 0) throw new RangeError('Invalid delay');\n  const controller = new AbortController();\n  const cancel = () => controller.abort(signal.reason);\n  if (signal?.aborted) cancel();\n  else signal?.addEventListener('abort', cancel, { once: true });\n  let timer;\n  try {\n    controller.signal.throwIfAborted();\n    const operation = transport({ signal: controller.signal });\n    const deadline = new Promise(resolve => {\n      timer = clock.setTimeout(() => {\n        resolve({ status: 'timeout', data: null });\n      }, delay);\n    });\n    const completed = Promise.resolve(operation).then(data => ({ status: 'ok', data }));\n    return await Promise.race([completed, deadline]);\n  } finally {\n    clock.clearTimeout(timer);\n    signal?.removeEventListener('abort', cancel);\n  }\n}",
    "hint": {
      "expectedBehavior": [
        "A deadline returns { status: \"timeout\", data: null } and aborts unfinished transport work. Success returns { status: \"ok\", data } and cancels the deadline.",
        "Caller cancellation rejects with the caller signal reason, including an already aborted signal. A transport error rejects normally; neither is a timeout fallback.",
        "All settlement paths remove the caller listener and deadline timer. Abort-aware transport must prevent late local writes and release its own listener.",
        "The transport must honor AbortSignal. Aborting cannot undo a server action that has already committed, and does not cancel arbitrary promises."
      ]
    },
    "solution": {
      "rootCause": [
        "Promise.race settles the returned promise without cancelling the losing transport, so timeout leaves its work and resources active."
      ],
      "fixedCode": "// Inject an AbortSignal-aware offline transport and a setTimeout/clearTimeout clock.\nexport async function requestWithDeadline(transport, {\n  delay = 1000, signal, clock = globalThis\n} = {}) {\n  if (!Number.isFinite(delay) || delay < 0) throw new RangeError('Invalid delay');\n  const controller = new AbortController();\n  const cancel = () => controller.abort(signal.reason);\n  if (signal?.aborted) cancel();\n  else signal?.addEventListener('abort', cancel, { once: true });\n  let timer;\n  try {\n    controller.signal.throwIfAborted();\n    const operation = transport({ signal: controller.signal });\n    const deadline = new Promise(resolve => {\n      timer = clock.setTimeout(() => {\n        resolve({ status: 'timeout', data: null });\n        controller.abort(new DOMException('Deadline exceeded', 'TimeoutError'));\n      }, delay);\n    });\n    const completed = Promise.resolve(operation).then(data => ({ status: 'ok', data }));\n    return await Promise.race([completed, deadline]);\n  } finally {\n    clock.clearTimeout(timer);\n    signal?.removeEventListener('abort', cancel);\n  }\n}",
      "explanation": [
        "A race observes settlement only. The deadline must also signal cancellation to this explicitly abort-aware transport.",
        "Resolve the timeout fallback first, then abort the operation. The timeout promise wins the race while the transport rejection is still observed by the race.",
        "The caller signal is forwarded to a local controller, keeping caller cancellation separate from the timeout result.",
        "The finally block cancels the timer and detaches the caller listener on success, timeout, cancellation or error.",
        "The offline transport in validation models local cleanup only; this is not proof of production HTTP behavior or reversal of remote actions."
      ],
      "checks": [
        {
          "action": "Complete transport before the deadline and advance the clock.",
          "expected": "The result is ok, the deadline is removed, and no abort occurs."
        },
        {
          "action": "Reach the exact deadline while transport is pending, then attempt local completion.",
          "expected": "The result is timeout, its signal is aborted, resources are released and no late local write occurs."
        },
        {
          "action": "Cancel through the caller signal while pending.",
          "expected": "The helper rejects with that reason, aborts transport and removes all resources."
        },
        {
          "action": "Reject transport before its deadline.",
          "expected": "The original error propagates and deadline/listener cleanup completes."
        },
        {
          "action": "Pass an already cancelled signal.",
          "expected": "The original reason rejects and transport is never invoked."
        },
        {
          "action": "Use a zero deadline; also supply a negative or infinite delay.",
          "expected": "Zero times out on the clock tick; invalid delays reject before transport starts."
        }
      ]
    }
  },
  {
    "id": "js-review-20",
    "skillId": "javascript",
    "order": 20,
    "difficulty": "hard",
    "title": "Invoice total",
    "topicIds": [
      "js-values-types",
      "js-strings-numbers",
      "js-arrays"
    ],
    "scenario": "An invoice helper receives an array of amount strings from a plain-text import and returns a numeric total in minor currency units. The import uses a period as its decimal separator. The helper also reports unsupported amount text and amounts outside its numeric range.",
    "environment": "node",
    "language": "javascript",
    "code": "function amountDigits(text) {\n  if (typeof text !== 'string' || text.trim() !== text || !/^[0-9]+(?:\\.[0-9]{1,2})?$/.test(text)) {\n    throw new TypeError('Invalid amount');\n  }\n  const [whole, fraction = ''] = text.split('.');\n  const digits = (whole + fraction.padEnd(2, '0')).replace(/^0+/, '') || '0';\n  const limit = String(Number.MAX_SAFE_INTEGER);\n  if (digits.length > limit.length || (digits.length === limit.length && digits > limit)) {\n    throw new RangeError('Amount exceeds safe range');\n  }\n  return digits;\n}\nexport function invoiceTotal(amounts) {\n  let total = 0;\n  for (const text of amounts) {\n    amountDigits(text);\n    const minor = Math.floor(Number(text) * 100);\n    if (!Number.isSafeInteger(total + minor)) throw new RangeError('Total exceeds safe range');\n    total += minor;\n  }\n  return total;\n}",
    "hint": {
      "expectedBehavior": [
        "Accept nonnegative decimal strings containing digits and an optional period followed by one or two digits. Leading zeros are allowed; signs, whitespace, exponent notation and other formats are rejected.",
        "Convert each amount exactly to integer minor units and return their exact sum. Empty input totals zero.",
        "Reject individual amounts or totals above Number.MAX_SAFE_INTEGER minor units. Reject 1.005 rather than rounding it. This is a bounded parser, not a locale-aware accounting library."
      ]
    },
    "solution": {
      "rootCause": [
        "Converting decimal text to binary floating point before multiplying and truncating can discard a valid minor unit, for example Math.floor(Number(\"1.15\") * 100) is 114."
      ],
      "fixedCode": "function amountDigits(text) {\n  if (typeof text !== 'string' || text.trim() !== text || !/^[0-9]+(?:\\.[0-9]{1,2})?$/.test(text)) {\n    throw new TypeError('Invalid amount');\n  }\n  const [whole, fraction = ''] = text.split('.');\n  const digits = (whole + fraction.padEnd(2, '0')).replace(/^0+/, '') || '0';\n  const limit = String(Number.MAX_SAFE_INTEGER);\n  if (digits.length > limit.length || (digits.length === limit.length && digits > limit)) {\n    throw new RangeError('Amount exceeds safe range');\n  }\n  return digits;\n}\nexport function invoiceTotal(amounts) {\n  let total = 0;\n  for (const text of amounts) {\n    const minor = Number(amountDigits(text));\n    if (!Number.isSafeInteger(total + minor)) throw new RangeError('Total exceeds safe range');\n    total += minor;\n  }\n  return total;\n}",
      "explanation": [
        "Many decimal fractions have no exact binary representation. Truncation makes a tiny conversion error visible in an invoice.",
        "Construct the minor-unit digit string directly: 1.15 becomes 115, and 1.5 becomes 150. Convert only this validated integer string to Number.",
        "The length and lexical comparison check the nonnegative integer text against the safe bound before numeric conversion.",
        "Each addition is checked for safe integer range, so accepted totals remain exact. No rounding policy is needed for this two-digit input contract."
      ],
      "checks": [
        {
          "action": "Total the single valid amount 1.15.",
          "expected": "The exact result is 115 minor units."
        },
        {
          "action": "Total 0.10 and 0.20.",
          "expected": "The exact result is 30 minor units."
        },
        {
          "action": "Use empty input, zeros, leading zeros and one fractional digit.",
          "expected": "Results are 0 for empty/zero amounts and 150 for 0001.5."
        },
        {
          "action": "Supply 1.005, negative, signed, blank, whitespace, exponent, missing fraction or non-text input.",
          "expected": "Each unsupported amount is rejected without rounding."
        },
        {
          "action": "Use 90071992547409.91 and then 90071992547409.92.",
          "expected": "The first equals MAX_SAFE_INTEGER minor units; the second rejects."
        },
        {
          "action": "Add 90071992547409.91 and 0.01.",
          "expected": "The total rejects for overflow."
        }
      ]
    }
  },
  {
    "id": "js-review-21",
    "skillId": "javascript",
    "order": 21,
    "difficulty": "hard",
    "title": "Booking calendar",
    "topicIds": [
      "js-json-dates-regex",
      "js-strings-numbers"
    ],
    "scenario": "A booking dashboard receives records with a reference and a date string from a calendar input. Staff select a booking to prepare its day label for display in their local environment.",
    "environment": "node",
    "language": "javascript",
    "code": "function readBookingDate(value) {\n  if (typeof value !== 'string' || value.length !== 10 || !/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) {\n    throw new RangeError('Unsupported booking date');\n  }\n  const [year, month, day] = value.split('-').map(Number);\n  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);\n  const lengths = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];\n  if (year < 2000 || year > 2099 || month < 1 || month > 12 ||\n      day < 1 || day > lengths[month - 1]) {\n    throw new RangeError('Unsupported booking date');\n  }\n  return {year, month, day};\n}\n\nexport function bookingLabel(booking) {\n  readBookingDate(booking.date);\n  const date = new Date(booking.date);\n  const year = date.getFullYear();\n  const month = date.getMonth() + 1;\n  const day = date.getDate();\n  const label = [year, String(month).padStart(2, '0'), String(day).padStart(2, '0')].join('-');\n  return {reference: booking.reference, label};\n}",
    "hint": {
      "expectedBehavior": [
        "Treat date as a calendar value, preserving its YYYY-MM-DD label in every display time zone.",
        "Accept only actual Gregorian dates from 2000-01-01 through 2099-12-31 in exact YYYY-MM-DD form. Reject unsupported values with RangeError.",
        "Return the booking reference alongside the formatted label without changing the record."
      ]
    },
    "solution": {
      "rootCause": [
        "Date-only ISO parsing creates a UTC-midnight instant. Local getters can read the previous calendar day west of UTC."
      ],
      "fixedCode": "function readBookingDate(value) {\n  if (typeof value !== 'string' || value.length !== 10 || !/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) {\n    throw new RangeError('Unsupported booking date');\n  }\n  const [year, month, day] = value.split('-').map(Number);\n  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);\n  const lengths = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];\n  if (year < 2000 || year > 2099 || month < 1 || month > 12 ||\n      day < 1 || day > lengths[month - 1]) {\n    throw new RangeError('Unsupported booking date');\n  }\n  return {year, month, day};\n}\n\nexport function bookingLabel(booking) {\n  const {year, month, day} = readBookingDate(booking.date);\n  const label = [year, String(month).padStart(2, '0'), String(day).padStart(2, '0')].join('-');\n  return {reference: booking.reference, label};\n}",
      "explanation": [
        "The validation already checks syntax, range and month lengths, including leap years.",
        "A calendar date has no instant to convert. The correction formats the validated numeric components directly.",
        "UTC and Kolkata can conceal the error while Los Angeles displays the prior day. This can put a booking under the wrong day.",
        "This bounded format does not implement scheduling, locale formatting or time-zone conversion."
      ],
      "checks": [
        {
          "action": "Format 2025-07-15 in verified UTC, America/Los_Angeles and Asia/Kolkata processes.",
          "expected": "Each returns 2025-07-15 and preserves the reference."
        },
        {
          "action": "Format 2025-01-01 and 2025-03-01 in each zone.",
          "expected": "Month and year boundaries retain their declared dates."
        },
        {
          "action": "Format 2024-02-29 in each zone.",
          "expected": "The valid leap day remains 2024-02-29."
        },
        {
          "action": "Supply 2025-02-29, 2024-04-31, month 13 or day zero.",
          "expected": "Every value throws RangeError."
        },
        {
          "action": "Supply 1999-12-31, 2100-01-01, unpadded text, timestamp text or null.",
          "expected": "Every value throws RangeError."
        },
        {
          "action": "Format both supported range endpoints and inspect the input.",
          "expected": "Both endpoints format unchanged and the record is unchanged."
        }
      ]
    }
  },
  {
    "id": "js-review-22",
    "skillId": "javascript",
    "order": 22,
    "difficulty": "hard",
    "title": "Import validation",
    "topicIds": [
      "js-json-dates-regex",
      "js-arrays"
    ],
    "scenario": "An importer accepts pages of records containing a row identifier and a reference value. An import session classifies each page and keeps a running count for the operator.",
    "environment": "node",
    "language": "javascript",
    "code": "export function createImporter() {\n  const referencePattern = /^REF-[0-9]{3}$/g;\n  let importedCount = 0;\n\n  function inspect(records) {\n    return records.map(record => {\n      const accepted = typeof record.reference === 'string' && record.reference.length === 7 &&\n        referencePattern.test(record.reference);\n      return {row: record.row, reference: record.reference, accepted};\n    });\n  }\n\n  function importPage(records) {\n    const rows = inspect(records);\n    const accepted = rows.filter(row => row.accepted);\n    importedCount += accepted.length;\n    return {rows, acceptedRows: accepted.map(row => row.row), importedCount};\n  }\n\n  return {importPage, total: () => importedCount};\n}",
    "hint": {
      "expectedBehavior": [
        "Accept exactly REF- followed by three ASCII digits; reject nonstrings and every other format.",
        "Classify each record independently of earlier records or pages. Repeated input and reordered pages keep the same per-record classification.",
        "Count accepted records on every import call and preserve source order and source records. Reimporting a page counts its accepted records again."
      ]
    },
    "solution": {
      "rootCause": [
        "The global flag makes test() read and update lastIndex on a shared RegExp. An independent reference can start matching at the end of the previous reference."
      ],
      "fixedCode": "export function createImporter() {\n  const referencePattern = /^REF-[0-9]{3}$/;\n  let importedCount = 0;\n\n  function inspect(records) {\n    return records.map(record => {\n      const accepted = typeof record.reference === 'string' && record.reference.length === 7 &&\n        referencePattern.test(record.reference);\n      return {row: record.row, reference: record.reference, accepted};\n    });\n  }\n\n  function importPage(records) {\n    const rows = inspect(records);\n    const accepted = rows.filter(row => row.accepted);\n    importedCount += accepted.length;\n    return {rows, acceptedRows: accepted.map(row => row.row), importedCount};\n  }\n\n  return {importPage, total: () => importedCount};\n}",
      "explanation": [
        "After a successful global test of REF-123, lastIndex is 7. The next anchored test starts there, fails, and resets lastIndex to zero.",
        "Removing the global flag makes this whole-string validator stateless. Resetting lastIndex before each test would also satisfy the contract.",
        "The defect rejects legitimate import rows and changes accepted counts according to call history.",
        "The reference format is intentionally narrow and does not attempt general identifier or email validation."
      ],
      "checks": [
        {
          "action": "Import one valid reference in a fresh session.",
          "expected": "The row is accepted and total is one."
        },
        {
          "action": "Import REF-123 twice in one page.",
          "expected": "Both rows are accepted and total is two."
        },
        {
          "action": "Import a page mixing valid codes, lowercase text, extra digits, null and a number.",
          "expected": "Only exact valid strings are accepted."
        },
        {
          "action": "Reorder the mixed page in a fresh importer.",
          "expected": "Each row retains its classification and accepted rows follow page order."
        },
        {
          "action": "Import the same three-valid-row page twice with one importer.",
          "expected": "All rows pass each time and total becomes six."
        },
        {
          "action": "Import an empty page and inspect frozen source records.",
          "expected": "No rows or counts are added and no source record changes."
        }
      ]
    }
  },
  {
    "id": "js-review-23",
    "skillId": "javascript",
    "order": 23,
    "difficulty": "hard",
    "title": "Shared data request",
    "topicIds": [
      "js-map-set",
      "js-promises",
      "js-async-await",
      "js-errors"
    ],
    "scenario": "A dashboard uses a lookup helper for detail records keyed by a string. Several widgets can request the same key while a supplied asynchronous loader is running. The helper exposes its pending keys for session inspection.",
    "environment": "node",
    "language": "javascript",
    "code": "// load is an injected asynchronous lookup; this helper makes no network calls.\nexport function createLookup(load) {\n  const inFlight = new Map();\n\n  function request(key) {\n    if (inFlight.has(key)) {\n      return inFlight.get(key);\n    }\n    const pending = Promise.resolve().then(() => load(key));\n    const result = pending.then(value => {\n      if (inFlight.get(key) === result) {\n        inFlight.delete(key);\n      }\n      return value;\n    });\n    inFlight.set(key, result);\n    return result;\n  }\n\n  function pendingKeys() {\n    return [...inFlight.keys()];\n  }\n\n  return {request, pendingKeys};\n}",
    "hint": {
      "expectedBehavior": [
        "Share one pending operation per key among concurrent callers. Different keys run independently.",
        "Remove settled operations on both success and failure so subsequent calls load again. This is pending-call deduplication, not successful-result caching.",
        "Propagate loader values and errors, including synchronous throws, without creating unhandled rejections when callers handle their returned promises.",
        "Cleanup may remove only its own operation; it must never remove a newer operation for that key. There is no cancellation API in this fixture."
      ]
    },
    "solution": {
      "rootCause": [
        "Only the fulfillment handler removes the map entry. A rejected promise stays stored and later requests reuse that failure instead of starting a retry."
      ],
      "fixedCode": "// load is an injected asynchronous lookup; this helper makes no network calls.\nexport function createLookup(load) {\n  const inFlight = new Map();\n\n  function request(key) {\n    if (inFlight.has(key)) {\n      return inFlight.get(key);\n    }\n    const pending = Promise.resolve().then(() => load(key));\n    function release() {\n      if (inFlight.get(key) === result) {\n        inFlight.delete(key);\n      }\n    }\n    const result = pending.then(value => {\n      release();\n      return value;\n    }, error => {\n      release();\n      throw error;\n    });\n    inFlight.set(key, result);\n    return result;\n  }\n\n  function pendingKeys() {\n    return [...inFlight.keys()];\n  }\n\n  return {request, pendingKeys};\n}",
      "explanation": [
        "Both outcomes now release the map entry before forwarding the original value or error.",
        "The identity comparison limits deletion to the operation that owns the entry, keeping cleanup safe if a later operation is present.",
        "Promise.resolve().then(...) turns a synchronous loader throw into the same asynchronous failure path.",
        "An ignored promise returned by finally() could reject independently. Returning a single chain with both handlers avoids that extra unobserved rejection.",
        "Concurrent consumers still share one promise. After settlement the next request starts a new load."
      ],
      "checks": [
        {
          "action": "Request one key twice, resolve its controlled loader, then request it again.",
          "expected": "One initial load serves both callers; a later load starts after cleanup."
        },
        {
          "action": "Request one key twice and reject its controlled loader.",
          "expected": "Both callers receive the same error and pendingKeys becomes empty."
        },
        {
          "action": "Retry that key after handling the rejection, then resolve a new loader.",
          "expected": "A second load starts and the retry fulfills."
        },
        {
          "action": "Request two keys and settle them in reverse order.",
          "expected": "Two independent loads run; each settlement removes only its key."
        },
        {
          "action": "Use a loader that throws synchronously, then retry.",
          "expected": "Both calls reject normally; neither leaves a pending entry."
        },
        {
          "action": "Start another request inside the first result handler and observe it before settling.",
          "expected": "The new key entry remains present until its own operation settles."
        },
        {
          "action": "Observe unhandledRejection through an event-loop barrier after handled failures.",
          "expected": "No unhandled rejection events occur."
        }
      ]
    }
  },
  {
    "id": "js-review-24",
    "skillId": "javascript",
    "order": 24,
    "difficulty": "hard",
    "title": "Contact synchronization",
    "topicIds": [
      "js-operators-equality",
      "js-map-set",
      "js-array-utilities",
      "js-objects"
    ],
    "scenario": "A contact synchronization screen receives ordered pages of flat records with id, name and email fields. Operators combine the pages to prepare the next contact list and its displayed count.",
    "environment": "node",
    "language": "javascript",
    "code": "function readPages(pages) {\n  const records = [];\n  for (const page of pages) {\n    for (const contact of page) {\n      if (!contact || typeof contact.id !== 'string' || contact.id.trim() === '') {\n        throw new TypeError('Invalid contact identifier');\n      }\n      records.push(contact);\n    }\n  }\n  return records;\n}\n\nexport function synchronizeContacts(pages) {\n  const records = readPages(pages);\n  const selected = new Set(records);\n  const contacts = [...selected].map(contact => ({...contact}));\n  return {\n    contacts,\n    count: contacts.length\n  };\n}",
    "hint": {
      "expectedBehavior": [
        "Identify contacts by their exact nonblank string id. Reject a missing, nonstring or whitespace-only id with TypeError; do not trim or normalize valid identifiers.",
        "For repeated ids, the last encountered record replaces the whole earlier record. Keep each id at its first encountered position.",
        "Return shallow copies of the selected flat records and a matching count. Do not change the input pages or records.",
        "Empty pages produce an empty list. Different ids remain separate even when their names match."
      ]
    },
    "solution": {
      "rootCause": [
        "Set compares objects by reference identity. Separate parsed records with equal id strings remain separate objects and survive deduplication."
      ],
      "fixedCode": "function readPages(pages) {\n  const records = [];\n  for (const page of pages) {\n    for (const contact of page) {\n      if (!contact || typeof contact.id !== 'string' || contact.id.trim() === '') {\n        throw new TypeError('Invalid contact identifier');\n      }\n      records.push(contact);\n    }\n  }\n  return records;\n}\n\nexport function synchronizeContacts(pages) {\n  const records = readPages(pages);\n  const selected = new Map();\n  for (const contact of records) {\n    selected.set(contact.id, contact);\n  }\n  const contacts = [...selected.values()].map(contact => ({...contact}));\n  return {\n    contacts,\n    count: contacts.length\n  };\n}",
      "explanation": [
        "A Map uses the declared string id as its key, making logical identity explicit.",
        "Setting an existing key replaces its value without changing insertion order. This implements last-record wins with first-id order.",
        "A shallow copy is sufficient for the stated flat record shape and prevents edits to returned records from changing source records.",
        "The original Set handles the same reference twice but misses independently parsed copies, inflating counts and retaining conflicting contact information."
      ],
      "checks": [
        {
          "action": "Combine separately parsed records with the same id.",
          "expected": "One copied record remains and count is one."
        },
        {
          "action": "Repeat the identical object reference on two pages.",
          "expected": "One copied record remains."
        },
        {
          "action": "Combine two ids with the same name.",
          "expected": "Both contacts remain in encounter order."
        },
        {
          "action": "Import a, b, then updated a and new c.",
          "expected": "Output order is a, b, c; a contains the whole last record, without older extra fields."
        },
        {
          "action": "Combine no pages and pages containing no records.",
          "expected": "Both return an empty list with count zero."
        },
        {
          "action": "Supply missing, null, numeric or blank ids.",
          "expected": "Each call throws TypeError."
        },
        {
          "action": "Use frozen source pages, modify a result and compare ids a and space-a.",
          "expected": "Sources remain unchanged, output objects are copies, and exact distinct ids remain distinct."
        }
      ]
    }
  },
  {
    "id": "js-review-25",
    "skillId": "javascript",
    "order": 25,
    "difficulty": "hard",
    "title": "Order submission",
    "topicIds": [
      "js-fetch-abort",
      "js-promises",
      "js-async-await",
      "js-errors"
    ],
    "scenario": "An order form submits a flat sku and quantity payload through an injected fetch-shaped adapter. The client can retry a transport interruption. A supplied in-memory server and offline adapter let developers exercise the submission flow locally.",
    "environment": "node",
    "language": "javascript",
    "code": "// Deterministic single-process in-memory teaching fixture, not a production service.\nexport function createOrderServer() {\n  const saved = new Map();\n  const orders = [];\n  function submit(key, payload) {\n    const {sku, quantity} = payload;\n    if (typeof key !== 'string' || !key || typeof sku !== 'string' || !sku ||\n        !Number.isInteger(quantity) || quantity < 1 || quantity > 10) {\n      throw Object.assign(new Error('Invalid order'), {status: 400});\n    }\n    const previous = saved.get(key);\n    if (previous) {\n      if (previous.sku !== sku || previous.quantity !== quantity) {\n        throw Object.assign(new Error('Order conflict'), {status: 409});\n      }\n      return {...previous};\n    }\n    const order = {id: 'order-' + (orders.length + 1), sku, quantity};\n    saved.set(key, order);\n    orders.push(order);\n    return {...order};\n  }\n  return {submit, list: () => orders.map(order => ({...order}))};\n}\n\n// Offline fetch-shaped adapter; the first committed response can be discarded.\nexport function createTransport(server, {loseFirstResponse = false} = {}) {\n  let discard = loseFirstResponse;\n  let calls = 0;\n  async function send(url, options) {\n    calls += 1;\n    if (url !== '/orders' || options.method !== 'POST') throw new Error('Invalid route');\n    options.signal?.throwIfAborted();\n    const order = server.submit(options.headers['Idempotency-Key'], JSON.parse(options.body));\n    if (discard) {\n      discard = false;\n      throw Object.assign(new Error('Connection interrupted'), {retryable: true});\n    }\n    return {ok: true, json: async () => order};\n  }\n  return {send, calls: () => calls};\n}\n\n// send and makeKey are injected; each submit call is a deliberate user action.\nexport function createOrderClient(send, makeKey) {\n  async function submit(payload, {signal} = {}) {\n    const body = JSON.stringify({sku: payload.sku, quantity: payload.quantity});\n    for (let attempt = 0; attempt < 2; attempt += 1) {\n      const key = makeKey();\n      signal?.throwIfAborted();\n      try {\n        const response = await send('/orders', {\n          method: 'POST', headers: {'Idempotency-Key': key}, body, signal\n        });\n        return await response.json();\n      } catch (error) {\n        if (signal?.aborted || error.retryable !== true || attempt === 1) throw error;\n      }\n    }\n  }\n  return {submit};\n}",
    "hint": {
      "expectedBehavior": [
        "One submit call is one logical action. Preserve one idempotency key and the serialized payload across its maximum two transport attempts. A deliberate second submit call receives a fresh key.",
        "The injected key generator must provide unique nonempty string keys. The server accepts a nonempty sku string and an integer quantity from 1 through 10; these two fields form the payload.",
        "The server returns the existing order for a repeated key and equal payload, and rejects a different payload for that key with status 409. Invalid orders have status 400.",
        "Retry only errors explicitly marked retryable. Stop for cancellation or other errors; cancellation cannot undo an already committed order.",
        "This deterministic single-process fixture models response loss, not production HTTP or distributed exactly-once guarantees."
      ]
    },
    "solution": {
      "rootCause": [
        "The client generates a key inside the retry loop. After a committed response is lost, the second attempt uses a new key and the server creates another order."
      ],
      "fixedCode": "// Deterministic single-process in-memory teaching fixture, not a production service.\nexport function createOrderServer() {\n  const saved = new Map();\n  const orders = [];\n  function submit(key, payload) {\n    const {sku, quantity} = payload;\n    if (typeof key !== 'string' || !key || typeof sku !== 'string' || !sku ||\n        !Number.isInteger(quantity) || quantity < 1 || quantity > 10) {\n      throw Object.assign(new Error('Invalid order'), {status: 400});\n    }\n    const previous = saved.get(key);\n    if (previous) {\n      if (previous.sku !== sku || previous.quantity !== quantity) {\n        throw Object.assign(new Error('Order conflict'), {status: 409});\n      }\n      return {...previous};\n    }\n    const order = {id: 'order-' + (orders.length + 1), sku, quantity};\n    saved.set(key, order);\n    orders.push(order);\n    return {...order};\n  }\n  return {submit, list: () => orders.map(order => ({...order}))};\n}\n\n// Offline fetch-shaped adapter; the first committed response can be discarded.\nexport function createTransport(server, {loseFirstResponse = false} = {}) {\n  let discard = loseFirstResponse;\n  let calls = 0;\n  async function send(url, options) {\n    calls += 1;\n    if (url !== '/orders' || options.method !== 'POST') throw new Error('Invalid route');\n    options.signal?.throwIfAborted();\n    const order = server.submit(options.headers['Idempotency-Key'], JSON.parse(options.body));\n    if (discard) {\n      discard = false;\n      throw Object.assign(new Error('Connection interrupted'), {retryable: true});\n    }\n    return {ok: true, json: async () => order};\n  }\n  return {send, calls: () => calls};\n}\n\n// send and makeKey are injected; each submit call is a deliberate user action.\nexport function createOrderClient(send, makeKey) {\n  async function submit(payload, {signal} = {}) {\n    const body = JSON.stringify({sku: payload.sku, quantity: payload.quantity});\n    const key = makeKey();\n    for (let attempt = 0; attempt < 2; attempt += 1) {\n      signal?.throwIfAborted();\n      try {\n        const response = await send('/orders', {\n          method: 'POST', headers: {'Idempotency-Key': key}, body, signal\n        });\n        return await response.json();\n      } catch (error) {\n        if (signal?.aborted || error.retryable !== true || attempt === 1) throw error;\n      }\n    }\n  }\n  return {submit};\n}",
      "explanation": [
        "Allocate the logical action key once before the attempt loop. Both transport attempts now refer to the same stored operation.",
        "The server checks both the key and payload. Moving a client boolean alone would not protect a committed server action.",
        "Serializing once also keeps the payload stable if a caller later edits its input object.",
        "The caller must supply a new unique key for each deliberate submission. Stored successful keys remain in this fixture for its lifetime.",
        "AbortSignal is checked before dispatch. Cancellation stops further attempts but does not reverse a commit; durable storage, expiry and distributed coordination are outside this example."
      ],
      "checks": [
        {
          "action": "Submit through an adapter that commits then discards its first response.",
          "expected": "Two attempts return order-1 and the server stores exactly one order."
        },
        {
          "action": "Submit once through a normal adapter.",
          "expected": "One call stores and returns order-1."
        },
        {
          "action": "Submit the same payload twice as deliberate actions.",
          "expected": "Two different keys create order-1 and order-2."
        },
        {
          "action": "Call the server twice with the same key and payload, then reuse the key with a different quantity or sku.",
          "expected": "Equal payload returns the same order; each different payload throws status 409 without creating another order."
        },
        {
          "action": "Submit quantity zero and an empty sku through the client.",
          "expected": "Each fails with status 400 after one attempt and no order."
        },
        {
          "action": "Use a transport that fails retryably on both attempts.",
          "expected": "The client rejects after exactly two attempts."
        },
        {
          "action": "Cancel before dispatch and separately after a commit with a lost response.",
          "expected": "No pre-cancelled dispatch occurs; after-commit cancellation prevents retry but leaves the committed order."
        },
        {
          "action": "Change the input while the first controlled attempt is pending, then allow retry.",
          "expected": "Both attempts use the original serialized payload and key."
        }
      ]
    }
  }
];
