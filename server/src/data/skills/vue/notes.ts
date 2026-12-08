// Vue 3 basics-to-intermediate notes, reviewed with runnable examples and compiled SFC syntax.
import type { TopicNotes } from "../../content/types";

export const VUE_NOTES: TopicNotes[] = [
  {
    "topicId": "vue-introduction",
    "summary": "Vue 3 connects interface descriptions to changing data. Components keep related display and behavior together.",
    "syntax": [
      {
        "title": "Vue single-file component with script setup",
        "language": "html",
        "code": "<script setup>\nimport { ref } from 'vue';\nconst count = ref(0);\n</script>\n<template><button @click=\"count++\">{{ count }}</button></template>",
        "parts": [
          {
            "part": "ref(0)",
            "meaning": "Creates reactive numeric state."
          },
          {
            "part": "{{ count }}",
            "meaning": "Displays the current count."
          },
          {
            "part": "@click=\"count++\"",
            "meaning": "Increases count when clicked."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Describe an interface",
        "points": [
          "Vue is a JavaScript framework, a collection of tools for building interfaces. It connects displayed elements with the data those elements represent.",
          "Declarative rendering means describing the desired result from current data. In the template, {{ count }} describes which value a button should display.",
          "Think of a restaurant order board connected to order records. Changing the record updates its display, just as changing count updates its binding.",
          "A template is an HTML-based description that Vue compiles into rendering instructions. Regular HTML elements remain useful, with additional Vue instructions for behavior."
        ]
      },
      {
        "heading": "Keep state with components",
        "points": [
          "A component is a reusable interface unit containing display and behavior. A quantity selector can own its number and the button that changes it.",
          "State means data that can change while the interface runs. Reactive state is data Vue observes so dependent displays can update after changes.",
          "The ref function creates a reactive value container. JavaScript reads or writes its .value property; these simple templates display the contained value directly.",
          "The setup() function prepares each component instance. Returning an object exposes its named values and functions to that component template in these examples."
        ]
      },
      {
        "heading": "Start and update an application",
        "points": [
          "createApp receives the root component, the starting component for this interface. Its result represents an application with configuration and mounting operations.",
          "Mounting connects the application to an existing page element. The selector #app identifies the element whose id is app in the HTML fixture.",
          "Clicking the counter button changes reactive state through its template handler. Vue then schedules the corresponding interface update without manual text replacement.",
          "The DOM is the browser representation of page elements. Vue manages the mounted component contents, so unrelated manual edits can conflict with later rendering."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Composition API means organizing component logic with functions such as ref. These notes primarily use it, introducing compiled script setup authoring next.",
          "Vue templates use interpolation and directives within familiar markup. React JSX embeds markup-like expressions within JavaScript; both can describe interfaces from state.",
          "Neither syntax establishes that one framework always runs faster. Choose based on requirements, existing code, and team familiarity rather than an unsupported speed claim.",
          "For the practical example, quantity begins at one and increases after each click. The displayed quantity remains derived from the same reactive source."
        ]
      }
    ],
    "terms": [
      {
        "term": "component",
        "meaning": "A reusable unit of interface and behavior."
      },
      {
        "term": "state",
        "meaning": "Data representing the current interface situation."
      },
      {
        "term": "reactivity",
        "meaning": "Tracking data changes to update dependent output."
      },
      {
        "term": "mount",
        "meaning": "Connect an application to a page element."
      }
    ],
    "examples": [
      {
        "title": "Minimal reactive counter",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\ncreateApp({\n  setup() {\n    const count = ref(0);\n    return { count };\n  },\n  template: '<button @click=\"count++\">Count: {{ count }}</button>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import application creation and reactive state.",
          "2. Define the root component.",
          "3. Prepare values for this component instance.",
          "4. Start count at zero.",
          "5. Expose count to the template.",
          "6. Describe the updating button.",
          "7. Mount inside the supplied app element.",
          "8. Initially: \"Count: 0\". Click the button once: \"Count: 1\"."
        ],
        "output": "Initially: \"Count: 0\". Click the button once: \"Count: 1\"."
      },
      {
        "title": "Practical quantity selector",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\ncreateApp({\n  setup() {\n    const quantity = ref(1);\n    const add = () => { quantity.value += 1; };\n    return { quantity, add };\n  },\n  template: '<p>Quantity: {{ quantity }}</p><button @click=\"add\">Add one</button>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import the two Vue runtime functions.",
          "2. Define the quantity interface.",
          "3. Prepare this instance state and behavior.",
          "4. Start with one item.",
          "5. Define a function that increments the stored number.",
          "6. Expose the number and function.",
          "7. Render the quantity and connect the button.",
          "8. Mount the component.",
          "9. Initially, paragraph: \"Quantity: 1\"; button: \"Add one\". Click Add one twice: paragraph \"Quantity: 3\"; button unchanged."
        ],
        "output": "Initially, paragraph: \"Quantity: 1\"; button: \"Add one\". Click Add one twice: paragraph \"Quantity: 3\"; button unchanged."
      }
    ],
    "keyPoints": [
      "Vue 3 renders interfaces from state.",
      "Components group display and behavior.",
      "ref values use .value in JavaScript.",
      "setup() returns template bindings in plain JavaScript examples.",
      "Mount once into an existing element."
    ],
    "commonMistakes": [
      "Changing an ordinary local number does not provide reactive tracking.",
      "Mounting before #app exists prevents the expected interface from mounting.",
      "Manually replacing Vue-managed text can be overwritten by rendering."
    ],
    "links": [
      {
        "title": "Vue 3 introduction",
        "url": "https://vuejs.org/guide/introduction.html",
        "kind": "article",
        "language": "English",
        "why": "Introduces components, declarative rendering, and Composition API."
      }
    ]
  },
  {
    "topicId": "vue-sfc-setup",
    "summary": "A single-file component stores component logic, template, and optional styles in a .vue file. script setup makes Composition API bindings directly available to its template.",
    "syntax": [
      {
        "title": "Vue single-file component with script setup",
        "language": "html",
        "code": "<script setup>\nimport { ref } from 'vue';\nconst count = ref(0);\n</script>\n<template><button @click=\"count++\">{{ count }}</button></template>\n<style scoped>button { color: navy; }</style>",
        "parts": [
          {
            "part": "<script setup>",
            "meaning": "Declares per-instance Composition API setup code."
          },
          {
            "part": "<template>",
            "meaning": "Begins the component markup."
          },
          {
            "part": "<style scoped>",
            "meaning": "Limits selectors using generated component attributes."
          }
        ]
      },
      {
        "title": "Vue single-file component with script setup",
        "language": "html",
        "code": "<script setup>\nconst props = defineProps({ label: String });\n</script>\n<template><p>{{ props.label }}</p></template>",
        "parts": [
          {
            "part": "defineProps({ label: String })",
            "meaning": "Compiler macro declaring a string prop; no runtime import."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Read the file sections",
        "points": [
          "A single-file component, abbreviated SFC, is a .vue file describing one component. Its sections keep related code together while retaining distinct languages.",
          "Think of a labeled folder holding instructions, a drawing, and decoration rules. The script, template, and style blocks serve those roles in code.",
          "The script setup block contains component preparation code. Imports, variables, and functions declared at its top level are available directly in its template.",
          "The template block describes rendered elements. An optional style block contains CSS; scoped styling adds generated attribute selectors rather than creating Shadow DOM."
        ]
      },
      {
        "heading": "Understand compilation and instances",
        "points": [
          "A compiler translates authoring syntax into executable code. Browsers do not directly execute .vue sections, so a build tool must process these files first.",
          "script setup code runs whenever a component instance is created. Two counter instances therefore receive separate refs when each declares count inside that block.",
          "A compiler macro is special syntax processed during compilation. defineProps declares incoming component values; it is available without importing a runtime function.",
          "Runtime functions execute when the application runs. Import ref and createApp from vue normally; do not call defineProps inside an ordinary setup() function."
        ]
      },
      {
        "heading": "Follow the entry path",
        "points": [
          "Vite is a development server and build tool that processes source modules. A Vue plugin provides the compilation needed for .vue component imports.",
          "create-vue generates a starter project through npm create vue@latest. Version 3.24.0 requires Node ^22.18.0 or >=24.12.0; follow the generated installation and development commands.",
          "A typical main.js entry imports createApp and App.vue. createApp(App).mount('#app') starts that root component inside the HTML page mount element.",
          "App.vue is the root component in that arrangement. Import child .vue files inside script setup, then reference those imported components in the template."
        ]
      },
      {
        "heading": "Connect SFCs to runnable examples",
        "points": [
          "The browser examples use ordinary JavaScript component objects for compact execution. Their setup() methods perform the same per-instance preparation demonstrated by script setup.",
          "With ordinary setup(), explicitly return the values the template needs. The compiler handles exposure automatically for top-level script setup bindings in an SFC.",
          "Register an inline child through the components option in these JavaScript objects. This makes its template tag available without relying on an unspecified file.",
          "The practical example renders Counter twice, then changes only the first instance. This demonstrates local state ownership without requiring component communication concepts yet."
        ]
      }
    ],
    "terms": [
      {
        "term": "SFC",
        "meaning": "A .vue file containing component sections."
      },
      {
        "term": "compiler macro",
        "meaning": "Syntax transformed by the Vue compiler."
      },
      {
        "term": "entry module",
        "meaning": "The module that starts the application."
      },
      {
        "term": "instance",
        "meaning": "One independently created occurrence of a component."
      }
    ],
    "examples": [
      {
        "title": "Minimal setup exposure",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\ncreateApp({\n  setup() {\n    const label = ref('Ready');\n    return { label };\n  },\n  template: '<p>{{ label }}</p>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import application and state functions.",
          "2. Declare a root component object.",
          "3. Run preparation for the instance.",
          "4. Create the Ready label.",
          "5. Expose label to the template.",
          "6. Display the exposed label.",
          "7. Mount into the fixture.",
          "8. Initially: \"Ready\". This example has no interaction."
        ],
        "output": "Initially: \"Ready\". This example has no interaction."
      },
      {
        "title": "Practical independent component instances",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\nconst Counter = {\n  setup() {\n    const count = ref(0);\n    return { count };\n  },\n  template: '<button @click=\"count++\">Count: {{ count }}</button>'\n};\ncreateApp({\n  components: { Counter },\n  template: '<Counter /><Counter />'\n}).mount('#app');",
        "walkthrough": [
          "1. Import Vue functions.",
          "2. Define the complete child component.",
          "3. Prepare each child separately.",
          "4. Allocate a new count for each instance.",
          "5. Expose that instance count.",
          "6. Render its counter button.",
          "7. Define the root component.",
          "8. Register the child locally.",
          "9. Render two independent children.",
          "10. Mount the root.",
          "11. Initially, two buttons in order: \"Count: 0\", \"Count: 0\". Click the first once: \"Count: 1\", \"Count: 0\"."
        ],
        "output": "Initially, two buttons in order: \"Count: 0\", \"Count: 0\". Click the first once: \"Count: 1\", \"Count: 0\"."
      }
    ],
    "keyPoints": [
      "SFC files require compilation.",
      "script setup runs for each instance.",
      "Top-level script setup bindings are template-accessible.",
      "defineProps is a compiler macro.",
      "Plain setup() exposes bindings through its return object."
    ],
    "commonMistakes": [
      "Opening a .vue file directly in a browser does not compile it.",
      "Importing defineProps as an ordinary runtime helper misrepresents compiler syntax.",
      "Putting mutable state outside setup shares it between instances."
    ],
    "links": [
      {
        "title": "Vue script setup API",
        "url": "https://vuejs.org/api/sfc-script-setup.html",
        "kind": "article",
        "language": "English",
        "why": "Explains compiled bindings, instance execution, and compiler macros."
      }
    ]
  },
  {
    "topicId": "vue-template-bindings",
    "summary": "Template bindings connect state to text, attributes, classes, and styles. Vue evaluates expressions while keeping displayed text escaped.",
    "syntax": [
      {
        "title": "Vue single-file component with script setup",
        "language": "html",
        "code": "<script setup>\nconst name = 'Guide';\nconst busy = false;\nconst active = true;\n</script>\n<template>\n  <button :disabled=\"busy\" :class=\"['button', { active }]\" :style=\"{ color: 'navy' }\">{{ name }}</button>\n</template>",
        "parts": [
          {
            "part": ":disabled=\"busy\"",
            "meaning": "Binds the actual boolean value."
          },
          {
            "part": "['button', { active }]",
            "meaning": "Combines a class name with a conditional class."
          },
          {
            "part": "{ color: 'navy' }",
            "meaning": "Provides a style object."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Display values and expressions",
        "points": [
          "Interpolation means inserting a value into surrounding text. Double braces such as {{ name }} render the current value as text within an element.",
          "Think of a printed badge with replaceable fields. {{ name }} fills its text field, while :title supplies the separate tooltip attribute field.",
          "A binding expression produces a value, such as count + 1 or a conditional expression. Declarations and multi-statement control flow cannot occupy interpolation.",
          "Keep template expressions focused on display decisions. Move complicated calculations into component logic so readers can understand the rendered markup without tracing many operations."
        ]
      },
      {
        "heading": "Bind attributes correctly",
        "points": [
          "A directive is a Vue-specific attribute that instructs rendering behavior. v-bind connects an attribute to an expression; a leading colon is its shorthand.",
          "Write :title=\"name\" or v-bind:title=\"name\" to bind a tooltip. Writing title=\"name\" produces the literal word name, because that attribute contains no binding.",
          "Interpolation belongs in text, rather than inside attribute quotes. Write :id=\"elementId\" instead of trying id=\"{{ elementId }}\" when an identifier must change.",
          "A boolean attribute represents presence or absence, such as disabled. Bind a boolean false to enable the button; the string false remains truthy."
        ]
      },
      {
        "heading": "Describe classes and styles",
        "points": [
          "A class binding object maps class names to conditions. In { active: selected }, Vue includes active when selected evaluates truthy and removes it otherwise.",
          "A class binding array combines multiple class entries. It can contain ordinary names and conditional objects, as shown by the button and active classes.",
          "Static class attributes can coexist with dynamic class bindings. Keep permanent appearance names static, then bind only the names whose conditions actually change.",
          "A style binding object maps CSS property names to values. Use camelCase keys such as fontSize, and include units when the CSS value requires them."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Text interpolation escapes markup characters for display. A value containing <b>Guide</b> appears as those literal characters rather than creating a bold element.",
          "v-html interprets a value as HTML instead. Untrusted content can execute malicious behavior, so keep ordinary user text in escaped bindings rather than v-html.",
          "Bindings are expressions, so avoid changing state while rendering them. Use event handlers for changes, keeping the displayed result understandable from current state alone.",
          "The practical example changes one selected flag through a click. Its text, title, classes, and color all describe that same state without manual DOM edits."
        ]
      }
    ],
    "terms": [
      {
        "term": "interpolation",
        "meaning": "Placing a value into displayed text."
      },
      {
        "term": "directive",
        "meaning": "A Vue template instruction written as an attribute."
      },
      {
        "term": "binding",
        "meaning": "A connection from an expression to rendered output."
      },
      {
        "term": "boolean attribute",
        "meaning": "An HTML attribute whose presence indicates an enabled condition."
      }
    ],
    "examples": [
      {
        "title": "Minimal text and boolean binding",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp } from 'vue';\ncreateApp({\n  setup() {\n    return { name: '<b>Guide</b>', busy: false };\n  },\n  template: '<button :disabled=\"busy\" :title=\"name\">{{ name }}</button>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import application creation.",
          "2. Declare the root component.",
          "3. Prepare values exposed to the template.",
          "4. Provide literal markup text and a false boolean.",
          "5. Bind attributes and render escaped text.",
          "6. Mount into the fixture.",
          "7. Initially: an enabled button with literal text \"<b>Guide</b>\" and title \"<b>Guide</b>\". No bold element exists. No interaction is specified."
        ],
        "output": "Initially: an enabled button with literal text \"<b>Guide</b>\" and title \"<b>Guide</b>\". No bold element exists. No interaction is specified."
      },
      {
        "title": "Practical selectable badge",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\ncreateApp({\n  setup() {\n    const selected = ref(false);\n    return { selected };\n  },\n  template: `<button @click=\"selected = !selected\"\n    :title=\"selected ? 'Selected' : 'Available'\"\n    :class=\"['badge', { active: selected }]\"\n    :style=\"{ color: selected ? 'green' : 'gray' }\">{{ selected ? 'Selected' : 'Available' }}</button>`\n}).mount('#app');",
        "walkthrough": [
          "1. Import Vue creation and state functions.",
          "2. Declare the component.",
          "3. Prepare its state.",
          "4. Start with selection off.",
          "5. Expose selected.",
          "6. Toggle selection through the button click.",
          "7. Bind the tooltip to the selection.",
          "8. Combine the badge class and conditional active class.",
          "9. Bind the text color and displayed label.",
          "10. Mount the component.",
          "11. Initially: \"Available\", title \"Available\", class \"badge\", inline color gray. Click once: \"Selected\", title \"Selected\", classes \"badge active\", inline color green. Click again restores the initial state."
        ],
        "output": "Initially: \"Available\", title \"Available\", class \"badge\", inline color gray. Click once: \"Selected\", title \"Selected\", classes \"badge active\", inline color green. Click again restores the initial state."
      }
    ],
    "keyPoints": [
      "Use double braces for text.",
      "Use :attribute for dynamic attributes.",
      "Bind false as a boolean, not a string.",
      "Class objects express conditional class names.",
      "Interpolation displays markup as text."
    ],
    "commonMistakes": [
      "Using interpolation inside an attribute does not create an attribute binding.",
      "Binding disabled to the string false leaves the button disabled.",
      "Passing untrusted HTML to v-html introduces an injection risk."
    ],
    "links": [
      {
        "title": "Vue template syntax",
        "url": "https://vuejs.org/guide/essentials/template-syntax.html",
        "kind": "article",
        "language": "English",
        "why": "Explains interpolation, attribute bindings, expression limits, and escaped text."
      }
    ]
  },
  {
    "topicId": "vue-conditionals",
    "summary": "v-if creates or removes a rendered branch. v-show keeps an element mounted and changes its CSS display.",
    "syntax": [
      {
        "title": "Vue single-file component with script setup",
        "language": "html",
        "code": "<script setup>\nimport { ref } from 'vue';\nconst status = ref('ready');\nconst visible = ref(true);\n</script>\n<template>\n  <p v-if=\"status === 'ready'\">Ready</p><p v-else-if=\"status === 'busy'\">Busy</p><p v-else>Unknown</p>\n  <p v-show=\"visible\">Help</p>\n</template>",
        "parts": [
          {
            "part": "v-if=\"status === 'ready'\"",
            "meaning": "Creates this branch only when its condition succeeds."
          },
          {
            "part": "v-else",
            "meaning": "Selects the remaining branch."
          },
          {
            "part": "v-show=\"visible\"",
            "meaning": "Toggles CSS display while retaining the element."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Select a rendered branch",
        "points": [
          "Conditional rendering means showing content according to a condition. v-if creates its branch when the expression is truthy and removes it when false.",
          "Think of a room assembled only when needed, compared with an existing room behind a curtain. v-if assembles; v-show opens or closes the curtain.",
          "Use v-else-if to test another condition after an unsuccessful v-if. Use v-else for the remaining case, with no condition expression on that directive.",
          "Keep each v-else-if or v-else adjacent to the preceding conditional branch. An unrelated element between them breaks the chain and prevents valid compilation."
        ]
      },
      {
        "heading": "Understand creation and removal",
        "points": [
          "A branch is one alternative group of elements. A template element carrying v-if can group several elements without adding a visible wrapper element itself.",
          "Removing a v-if branch removes its elements and unmounts child components. Unmounting ends that component instance, including its locally owned state and listeners.",
          "Creating the branch again constructs fresh elements and new child instances. An uncontrolled input value disappears when its input is removed and later recreated.",
          "State owned outside the removed branch can remain available. A parent ref does not automatically disappear merely because one conditional child stops being rendered."
        ]
      },
      {
        "heading": "Understand display hiding",
        "points": [
          "v-show always renders its element initially, then adjusts its CSS display property. A false condition hides the element while leaving its DOM node present.",
          "Because the same element remains, a typed input value can survive hiding and showing. This preservation comes from retaining that element rather than recreating it.",
          "Hidden components remain mounted, so hiding does not perform unmount cleanup. Work associated with their instances can continue unless the application explicitly controls it.",
          "Apply v-show to a real element rather than a template grouping block. It does not support a v-else chain, so express alternatives with v-if."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Prefer v-if for content that is usually absent or rarely toggled. Its initially false branch avoids creating the contained elements and components immediately.",
          "Prefer v-show for a frequently toggled panel when retaining its mounted state is appropriate. It pays initial rendering cost even while the panel starts hidden.",
          "These are relative cost tradeoffs, not timing guarantees. Consider branch complexity and required state lifetime, then measure if switching behavior becomes a performance concern.",
          "In the practical example, identical inputs receive typed values before hiding. Showing them again preserves only the v-show input value because its node survived."
        ]
      }
    ],
    "terms": [
      {
        "term": "branch",
        "meaning": "One possible group selected by a condition."
      },
      {
        "term": "unmount",
        "meaning": "Remove a component instance and run its cleanup."
      },
      {
        "term": "CSS display",
        "meaning": "The style property controlling element layout participation."
      }
    ],
    "examples": [
      {
        "title": "Minimal conditional alternatives",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\ncreateApp({\n  setup() {\n    const step = ref(0);\n    return { step };\n  },\n  template: `<button @click=\"step = (step + 1) % 3\">Next</button>\n    <p v-if=\"step === 0\">Ready</p>\n    <p v-else-if=\"step === 1\">Busy</p>\n    <p v-else>Done</p>`\n}).mount('#app');",
        "walkthrough": [
          "1. Import Vue application and state functions.",
          "2. Declare the component.",
          "3. Prepare its state.",
          "4. Start at the first branch.",
          "5. Expose step to the template.",
          "6. Advance through three states.",
          "7. Display Ready at step zero.",
          "8. Display Busy at step one.",
          "9. Display Done for the remaining state.",
          "10. Mount the component.",
          "11. Initially: button \"Next\", paragraph \"Ready\". Successive Next clicks display \"Busy\", \"Done\", then \"Ready\"; the button stays \"Next\"."
        ],
        "output": "Initially: button \"Next\", paragraph \"Ready\". Successive Next clicks display \"Busy\", \"Done\", then \"Ready\"; the button stays \"Next\"."
      },
      {
        "title": "Practical input lifetime comparison",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\ncreateApp({\n  setup() {\n    const open = ref(true);\n    return { open };\n  },\n  template: `<button @click=\"open = !open\">Toggle</button>\n    <label v-if=\"open\">If input<input aria-label=\"If input\"></label>\n    <label v-show=\"open\">Show input<input aria-label=\"Show input\"></label>`\n}).mount('#app');",
        "walkthrough": [
          "1. Import application creation and reactive state.",
          "2. Declare the comparison component.",
          "3. Prepare local state.",
          "4. Start with both inputs shown.",
          "5. Expose the visibility flag.",
          "6. Toggle both conditions with one button.",
          "7. Create or remove the first labeled input.",
          "8. Hide or reveal the retained second labeled input.",
          "9. Mount the component.",
          "10. Initially: button \"Toggle\", labels \"If input\" and \"Show input\", both inputs empty. Type \"draft\" into both. Click Toggle: only \"Toggle\" remains visible; If input is removed and Show input is hidden. Click Toggle again: both labels return; If input is empty and Show input retains \"draft\"."
        ],
        "output": "Initially: button \"Toggle\", labels \"If input\" and \"Show input\", both inputs empty. Type \"draft\" into both. Click Toggle: only \"Toggle\" remains visible; If input is removed and Show input is hidden. Click Toggle again: both labels return; If input is empty and Show input retains \"draft\"."
      }
    ],
    "keyPoints": [
      "v-if creates and removes branches.",
      "v-show changes CSS display.",
      "Alternative branches must be adjacent.",
      "v-if recreation does not preserve child-local state.",
      "Choose based on toggle frequency and instance lifetime."
    ],
    "commonMistakes": [
      "Expecting an unmounted child to keep local state causes unexpected resets.",
      "Using v-show on template cannot hide a real wrapper element.",
      "Placing unrelated elements between conditional alternatives breaks their association."
    ],
    "links": [
      {
        "title": "Vue conditional rendering",
        "url": "https://vuejs.org/guide/essentials/conditional.html",
        "kind": "article",
        "language": "English",
        "why": "Compares conditional branch lifetime, display hiding, and their cost tradeoffs."
      }
    ]
  },
  {
    "topicId": "vue-lists-keys",
    "summary": "v-for repeats markup for array items. Stable keys associate rendered identity with the same record as order changes.",
    "syntax": [
      {
        "title": "Vue single-file component with script setup",
        "language": "html",
        "code": "<script setup>\nimport { computed, ref } from 'vue';\nconst items = ref([{ id: 'a', name: 'Tea', active: true }]);\nconst visibleItems = computed(() => items.value.filter(item => item.active));\n</script>\n<template><ul><li v-for=\"(item, index) in visibleItems\" :key=\"item.id\">{{ index + 1 }}. {{ item.name }}</li></ul></template>",
        "parts": [
          {
            "part": "(item, index) in visibleItems",
            "meaning": "Provides each record and its current zero-based position."
          },
          {
            "part": ":key=\"item.id\"",
            "meaning": "Identifies the record independently of its position."
          },
          {
            "part": "computed(() => items.value.filter(item => item.active))",
            "meaning": "Derives the filtered list from source state."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Repeat array content",
        "points": [
          "List rendering repeats a template for each value in a collection. v-for=\"item in items\" makes item available while rendering that particular array entry.",
          "An alias is a temporary name for a value in a scope. The item alias belongs to its repeated element and nested template content.",
          "Use (item, index) when the display needs the current position. Array indexes start at zero; index + 1 gives a familiar numbered display.",
          "Think of records as library books and indexes as shelf positions. A book identifier follows its book when moved; its shelf position changes instead."
        ]
      },
      {
        "heading": "Preserve record identity",
        "points": [
          "A key is a stable identifier Vue uses when matching old and new rendered entries. Bind :key=\"item.id\" so identity follows the underlying record.",
          "Use primitive keys such as unique strings or numbers. Each sibling entry needs a different key, and a surviving record should retain its previous key.",
          "During reordering, stable keys allow existing elements and component instances to follow their records. This matters when those entries contain their own temporary state.",
          "An index key identifies a position rather than a record. After reordering, input values or child component state can remain attached to the wrong item."
        ]
      },
      {
        "heading": "Filter before repeating",
        "points": [
          "A computed value is a reactive result derived from other state. Here computed creates visibleItems by filtering the source array for records marked active.",
          "The getter is the function producing that result. It reads items.value and returns the matching records; the template uses visibleItems as the loop source.",
          "Avoid placing v-if and v-for on the same element. In Vue 3, v-if has higher priority and cannot access that element loop alias.",
          "For hiding the entire list, place v-if on a surrounding container. For selecting individual records, loop over a computed filtered array to keep responsibilities clear."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Use the record identifier as the default key whenever rows can move, appear, or disappear. Display indexes separately when users need positional numbering.",
          "If a record has no identifier, assign one when creating the record. Do not generate a fresh random key each render because identity would continually change.",
          "A static text-only list may not need preserved element state, but stable record keys remain a useful default. Avoid object values as list keys.",
          "The practical example types into the Tea row, reverses the records, and checks its value follows Tea. Filtering then removes the inactive Coffee record."
        ]
      }
    ],
    "terms": [
      {
        "term": "alias",
        "meaning": "A local name representing a loop value."
      },
      {
        "term": "key",
        "meaning": "A stable primitive identifier for a rendered entry."
      },
      {
        "term": "computed",
        "meaning": "A reactive value derived from tracked state."
      },
      {
        "term": "getter",
        "meaning": "A function that returns a value when evaluated."
      }
    ],
    "examples": [
      {
        "title": "Minimal keyed array list",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp } from 'vue';\ncreateApp({\n  setup() {\n    return { items: [{ id: 't', name: 'Tea' }, { id: 'c', name: 'Coffee' }] };\n  },\n  template: '<ul><li v-for=\"(item, index) in items\" :key=\"item.id\">{{ index + 1 }}. {{ item.name }}</li></ul>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import application creation.",
          "2. Declare the list component.",
          "3. Prepare the source records.",
          "4. Expose two records with stable identifiers.",
          "5. Render numbered rows keyed by record identity.",
          "6. Mount into the fixture.",
          "7. Initially, list items in order: \"1. Tea\", \"2. Coffee\". No interaction is specified."
        ],
        "output": "Initially, list items in order: \"1. Tea\", \"2. Coffee\". No interaction is specified."
      },
      {
        "title": "Practical keyed reorder and filter",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, computed, ref } from 'vue';\ncreateApp({\n  setup() {\n    const items = ref([{ id: 't', name: 'Tea', active: true }, { id: 'c', name: 'Coffee', active: false }]);\n    const onlyActive = ref(false);\n    const visibleItems = computed(() => items.value.filter(item => !onlyActive.value || item.active));\n    const reverse = () => { items.value.reverse(); };\n    return { onlyActive, visibleItems, reverse };\n  },\n  template: `<button @click=\"reverse\">Reverse</button><button @click=\"onlyActive = !onlyActive\">Filter</button>\n    <ul><li v-for=\"item in visibleItems\" :key=\"item.id\">{{ item.name }}<input :aria-label=\"item.name\"></li></ul>`\n}).mount('#app');",
        "walkthrough": [
          "1. Import the runtime functions used by the list.",
          "2. Declare the component.",
          "3. Prepare source state and derived state.",
          "4. Create two identified records with activity flags.",
          "5. Start without filtering.",
          "6. Derive records according to the activity filter.",
          "7. Reverse the source order on request.",
          "8. Expose the filter, result, and operation.",
          "9. Connect the reorder and filter buttons.",
          "10. Render keyed records with individually labeled inputs.",
          "11. Mount the component.",
          "12. Initially: buttons \"Reverse\", \"Filter\"; rows \"Tea\", \"Coffee\" with empty inputs. Type \"keep\" into Tea. Click Reverse: rows \"Coffee\", \"Tea\"; Tea retains \"keep\", Coffee remains empty. Click Filter: only Tea remains, retaining \"keep\"; buttons unchanged."
        ],
        "output": "Initially: buttons \"Reverse\", \"Filter\"; rows \"Tea\", \"Coffee\" with empty inputs. Type \"keep\" into Tea. Click Reverse: rows \"Coffee\", \"Tea\"; Tea retains \"keep\", Coffee remains empty. Click Filter: only Tea remains, retaining \"keep\"; buttons unchanged."
      }
    ],
    "keyPoints": [
      "v-for aliases are local to repeated content.",
      "Indexes describe positions, not record identity.",
      "Keys should be unique stable strings or numbers.",
      "Filter through a computed source.",
      "v-if takes precedence over v-for on the same element."
    ],
    "commonMistakes": [
      "Using index keys in a reorderable input list can associate input state with another record.",
      "Generating random keys each render recreates entries and loses local state.",
      "Combining v-if and v-for on one element makes the loop alias unavailable to that condition."
    ],
    "links": [
      {
        "title": "Vue list rendering",
        "url": "https://vuejs.org/guide/essentials/list.html",
        "kind": "article",
        "language": "English",
        "why": "Explains array aliases, key identity, computed filtering, and directive precedence."
      }
    ]
  },
  {
    "topicId": "vue-dom-events",
    "summary": "Event bindings run component behavior when browser events occur. Modifiers express common event handling rules directly in templates.",
    "syntax": [
      {
        "title": "Vue single-file component with script setup",
        "language": "html",
        "code": "<script setup>\nimport { ref } from 'vue';\nconst message = ref('Waiting');\nconst save = () => { message.value = 'Saved'; };\n</script>\n<template><form @submit.prevent=\"save\"><button>Save</button></form><p>{{ message }}</p></template>",
        "parts": [
          {
            "part": "@submit.prevent=\"save\"",
            "meaning": "Calls save and prevents the browser default submission."
          },
          {
            "part": "message.value = 'Saved'",
            "meaning": "Changes the reactive message in JavaScript."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Connect events to behavior",
        "points": [
          "An event is a browser notification about an action, such as a click or key press. v-on attaches a handler to that notification.",
          "A handler is code executed when the event occurs. @click=\"save\" is the shorthand for v-on:click=\"save\", referencing a function exposed by the component.",
          "Think of a doorbell connected to a switchboard. The event rings the bell; the template binding selects which component function answers that particular signal.",
          "An inline handler can contain a short expression such as count++. Use a named function when several operations or a descriptive action name improve readability."
        ]
      },
      {
        "heading": "Pass values and original events",
        "points": [
          "A method handler receives the native event automatically. An inline call can pass chosen arguments, such as @click=\"choose(2)\", when a specific value matters.",
          "Use $event inside an inline handler to forward the original browser event. For example, record(2, $event) receives both the chosen number and event object.",
          "The event target is the element where an event originated. currentTarget identifies the element whose listener is currently running; they differ when events propagate.",
          "In the practical example, remember receives an input event and reads event.target.value. This stores typed text without introducing native control v-model before its topic."
        ]
      },
      {
        "heading": "Apply propagation and default rules",
        "points": [
          "Propagation is an event traveling through related elements. The .stop modifier stops further propagation, preventing a nested click from reaching the surrounding click listener.",
          "A default action is browser behavior associated with an event. The .prevent modifier cancels cancelable defaults, such as normal form submission navigation.",
          "The .self modifier requires the original target to equal the listener element. A parent using @click.self ignores clicks that originated on its child.",
          "Modifier order matters because checks and effects run in written order. @click.prevent.self cancels a child click default before rejecting that child as a target."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "@click.self.prevent first rejects a child target, leaving its default action untouched. Prefer named handlers for reusable behavior and modifiers for standard event rules.",
          "The .once modifier handles an event at most once for that listener installation. The .enter key modifier limits a keyboard handler to the Enter key.",
          "A passive listener promises that it will not cancel default behavior. Combining .passive with .prevent conflicts with that promise and cannot reliably prevent the default.",
          "Template listeners follow their rendered element lifetime. Manually installed window listeners need explicit cleanup; lifecycle notes cover registration and removal when components are unmounted."
        ]
      }
    ],
    "terms": [
      {
        "term": "handler",
        "meaning": "Code run in response to an event."
      },
      {
        "term": "modifier",
        "meaning": "A directive suffix applying an event handling rule."
      },
      {
        "term": "propagation",
        "meaning": "An event traveling through the element hierarchy."
      },
      {
        "term": "default action",
        "meaning": "Browser behavior associated with an event."
      },
      {
        "term": "passive listener",
        "meaning": "A listener registered without permission to cancel default behavior."
      }
    ],
    "examples": [
      {
        "title": "Minimal method and inline handlers",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\ncreateApp({\n  setup() {\n    const count = ref(0);\n    const add = amount => { count.value += amount; };\n    return { count, add };\n  },\n  template: '<button v-on:click=\"add(2)\">Add two</button><button @click=\"count = 0\">Reset</button><p>{{ count }}</p>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import Vue application and state functions.",
          "2. Declare the component.",
          "3. Prepare state and behavior.",
          "4. Start the total at zero.",
          "5. Define a handler accepting an amount.",
          "6. Expose state and handler.",
          "7. Connect an argument-passing handler and inline reset.",
          "8. Mount the component.",
          "9. Initially: buttons \"Add two\", \"Reset\"; paragraph \"0\". Click Add two: paragraph \"2\". Click Reset: paragraph \"0\"; button labels unchanged."
        ],
        "output": "Initially: buttons \"Add two\", \"Reset\"; paragraph \"0\". Click Add two: paragraph \"2\". Click Reset: paragraph \"0\"; button labels unchanged."
      },
      {
        "title": "Practical controlled form and event modifiers",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\ncreateApp({\n  setup() {\n    const draft = ref('');\n    const message = ref('Waiting');\n    const outer = ref(0);\n    const once = ref(0);\n    const remember = event => { draft.value = event.target.value; };\n    const save = () => { message.value = 'Saved: ' + draft.value; };\n    return { draft, message, outer, once, remember, save };\n  },\n  template: `<form @submit.prevent=\"save\"><label>Note<input aria-label=\"Note\" @input=\"remember($event)\" @keyup.enter=\"save\"></label><button>Save</button></form>\n    <div @click.self=\"outer++\"><button type=\"button\" @click.stop.once=\"once++\">Once</button></div>\n    <p>{{ message }}</p><p>Outer: {{ outer }}; Once: {{ once }}</p>`\n}).mount('#app');",
        "walkthrough": [
          "1. Import application and state functions.",
          "2. Declare the component.",
          "3. Prepare local values and handlers.",
          "4. Start the draft empty.",
          "5. Start the status message.",
          "6. Initialize the surrounding click count.",
          "7. Initialize the one-time click count.",
          "8. Read typed text from the forwarded native input event.",
          "9. Build the saved status from the draft.",
          "10. Expose all values and handlers used in the template.",
          "11. Connect input, Enter handling, and prevented form submission.",
          "12. Ignore child targets on the wrapper and handle its button once.",
          "13. Render the status and click counts.",
          "14. Mount the component.",
          "15. Initially: label \"Note\", empty input, buttons \"Save\" and \"Once\", paragraphs \"Waiting\" and \"Outer: 0; Once: 0\". Type \"Tea\", then release Enter: status \"Saved: Tea\". Replace input with \"Coffee\", then click Save: status \"Saved: Coffee\" with submission prevented. Click Once twice: counts \"Outer: 0; Once: 1\". Click the surrounding div itself: counts \"Outer: 1; Once: 1\"; other text unchanged."
        ],
        "output": "Initially: label \"Note\", empty input, buttons \"Save\" and \"Once\", paragraphs \"Waiting\" and \"Outer: 0; Once: 0\". Type \"Tea\", then release Enter: status \"Saved: Tea\". Replace input with \"Coffee\", then click Save: status \"Saved: Coffee\" with submission prevented. Click Once twice: counts \"Outer: 0; Once: 1\". Click the surrounding div itself: counts \"Outer: 1; Once: 1\"; other text unchanged."
      }
    ],
    "keyPoints": [
      "@ is shorthand for v-on.",
      "Inline calls can pass arguments and $event.",
      ".prevent cancels defaults; .stop controls propagation.",
      "Modifier order changes behavior.",
      ".passive and .prevent conflict."
    ],
    "commonMistakes": [
      "Calling a handler while declaring setup state can run it before any user event.",
      "Expecting .stop to prevent form submission confuses propagation with default actions.",
      "Combining .passive.prevent cannot reliably cancel browser behavior.",
      "Ignoring modifier order can prevent unintended child default actions."
    ],
    "links": [
      {
        "title": "Vue event handling",
        "url": "https://vuejs.org/guide/essentials/event-handling.html",
        "kind": "article",
        "language": "English",
        "why": "Explains handler forms, event arguments, event modifiers, and keyboard filters."
      }
    ]
  },
  {
    "topicId": "vue-forms",
    "summary": "Native v-model keeps form controls and reactive state synchronized. Validate state before submitting and show when submission is pending.",
    "syntax": [
      {
        "title": "Vue single-file component with script setup",
        "language": "html",
        "code": "<script setup>\nimport { ref } from 'vue';\nconst name = ref('');\n</script>\n<template>\n  <form @submit.prevent=\"name = name.trim()\">\n    <label>Name <input v-model.trim=\"name\"></label>\n    <button>Save</button>\n  </form>\n</template>",
        "parts": [
          {
            "part": "v-model.trim=\"name\"",
            "meaning": "Binds text to name and trims surrounding whitespace on updates."
          },
          {
            "part": "@submit.prevent",
            "meaning": "Prevents the native form navigation."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "State and controls",
        "points": [
          "Treat reactive state as the source of truth, meaning the authoritative value. Initialize name in JavaScript rather than relying on an input value attribute.",
          "Think of state as a paper application and controls as editable windows onto it. The minimal example displays the same name the input changes.",
          "A text input normally updates through input events. A checkbox uses checked state and change events, with one checkbox commonly representing a boolean.",
          "Checkbox groups can collect selected values into an array. Radios sharing one model choose one value; a select stores the selected option value."
        ]
      },
      {
        "heading": "Modifiers and conversion",
        "points": [
          "A modifier changes directive behavior through a suffix. Use v-model.trim to remove surrounding spaces from incoming text, without removing spaces inside a name.",
          "Use v-model.lazy when changes should commit on change rather than every input event. For text inputs, leaving the field normally triggers that event.",
          "Use v-model.number for parseFloat conversion; number inputs apply this automatically. An empty field remains an empty string, and unparseable text remains text.",
          "Number conversion is not complete validation. Check the resulting type, allowed range, and required status before treating a value as a usable quantity."
        ]
      },
      {
        "heading": "Submission and feedback",
        "points": [
          "Handle submission on the form with @submit.prevent so Enter and the submit button follow one path. The modifier prevents ordinary browser form navigation.",
          "Simple validation checks current state and displays a clear message. In the practical example, an empty trimmed name produces Name required without starting work.",
          "A submitting flag represents pending work. Disable the submit button while it is true and guard the handler against duplicate calls from other paths.",
          "Reset submitting after completion, including failures in real asynchronous work. Keep entered values available so users can correct errors without repeating the entire form."
        ]
      },
      {
        "heading": "Accessible interaction and examples",
        "points": [
          "A label gives a control a readable name and a larger activation target. Wrap the control inside its label or connect matching for and id.",
          "The minimal example returns name from setup(), making it available to the template. Its input and displayed paragraph share that single reactive ref.",
          "The practical example deliberately pauses completion behind Finish. This deterministic stand-in makes the disabled state observable without introducing a real server or timer.",
          "These bindings describe native HTML controls. A reusable child component needs a separate model contract, covered later, rather than assuming native control events apply."
        ]
      }
    ],
    "terms": [
      {
        "term": "v-model",
        "meaning": "A directive connecting a control to reactive state."
      },
      {
        "term": "Source of truth",
        "meaning": "The authoritative value used to render a control."
      },
      {
        "term": "Modifier",
        "meaning": "A suffix changing directive behavior."
      },
      {
        "term": "Validation",
        "meaning": "Checking whether entered values meet rules."
      }
    ],
    "examples": [
      {
        "title": "Minimal: edit a name",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\ncreateApp({\n  setup() {\n    const name = ref('Ada');\n    return { name };\n  },\n  template: '<label>Name <input v-model=\"name\"></label><p>{{ name }}</p>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import mounting and reactive state APIs.",
          "2. Define the root component.",
          "3. Run setup once for this component instance.",
          "4. Initialize the name ref.",
          "5. Expose name to the template.",
          "6. Render the labeled input and matching paragraph.",
          "7. Mount on the supplied app fixture.",
          "8. Initially: label Name, input value Ada, paragraph Ada. Enter Lin: input value Lin and paragraph Lin."
        ],
        "output": "Initially: label Name, input value Ada, paragraph Ada. Enter Lin: input value Lin and paragraph Lin."
      },
      {
        "title": "Practical: validate and pause submission",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\ncreateApp({\n  setup() {\n    const name = ref(''), submitting = ref(false), message = ref('Ready');\n    function submit() {\n      if (submitting.value) return;\n      if (!name.value) { message.value = 'Name required'; return; }\n      submitting.value = true; message.value = 'Submitting';\n    }\n    function finish() { submitting.value = false; message.value = 'Saved ' + name.value; }\n    return { name, submitting, message, submit, finish };\n  },\n  template: '<form @submit.prevent=\"submit\"><label>Name <input v-model.trim=\"name\" :disabled=\"submitting\"></label><button :disabled=\"submitting\">Save</button></form><button @click=\"finish\" :disabled=\"!submitting\">Finish</button><p>{{ message }}</p>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import Vue APIs.",
          "2. Define the root component.",
          "3. Create and expose state through setup.",
          "4. Initialize the draft, pending flag, and feedback.",
          "5. Define the submit handler.",
          "6. Ignore duplicate submission.",
          "7. Reject an empty name.",
          "8. Mark the submission pending.",
          "9. Define deterministic completion through Finish.",
          "10. Expose bindings and handlers.",
          "11. Render labels, controls, disabled states, and feedback.",
          "12. Mount the component.",
          "13. Initially: Name, Save, Finish, Ready; input empty, Save enabled, Finish disabled. Save empty: Name required. Enter \" Ada \", then Save: Submitting; input and Save disabled, Finish enabled. Click Finish: Saved Ada; input value Ada, Save enabled, Finish disabled."
        ],
        "output": "Initially: Name, Save, Finish, Ready; input empty, Save enabled, Finish disabled. Save empty: Name required. Enter \" Ada \", then Save: Submitting; input and Save disabled, Finish enabled. Click Finish: Saved Ada; input value Ada, Save enabled, Finish disabled."
      }
    ],
    "keyPoints": [
      "Initialize models in reactive state.",
      "Match model values to the control type.",
      "Conversion does not replace validation.",
      "Prevent native submission when handling it in Vue.",
      "Label inputs and expose pending state."
    ],
    "commonMistakes": [
      "Using an HTML value attribute as the initial model leaves JavaScript state authoritative and can produce unexpected initial values.",
      "Assuming .number always produces a number mishandles empty or invalid input.",
      "Leaving submit enabled during pending work can trigger duplicate requests."
    ],
    "links": [
      {
        "title": "Form Input Bindings",
        "url": "https://vuejs.org/guide/essentials/forms.html",
        "kind": "article",
        "language": "English",
        "why": "Explains the Vue APIs and behavior used in form input bindings."
      }
    ]
  },
  {
    "topicId": "vue-reactivity",
    "summary": "ref wraps a value, while reactive creates a tracked object proxy. Keep reactive connections intact when reading, updating, and sharing state.",
    "syntax": [
      {
        "title": "Vue single-file component with script setup",
        "language": "html",
        "code": "<script setup>\nimport { ref, reactive, toRef, toRefs } from 'vue';\nconst count = ref(0);\nconst state = reactive({ name: 'Ada', active: true });\nconst name = toRef(state, 'name');\nconst { active } = toRefs(state);\ncount.value++;\n</script>\n<template>{{ count }} {{ name }} {{ active }}</template>",
        "parts": [
          {
            "part": "count.value++",
            "meaning": "Updates a ref in JavaScript."
          },
          {
            "part": "toRef(state, 'name')",
            "meaning": "Creates a ref linked to the name property."
          },
          {
            "part": "toRefs(state)",
            "meaning": "Creates linked refs for enumerable properties."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Values and proxies",
        "points": [
          "A ref is a wrapper with a value property. Read or assign count.value in JavaScript; returned top-level refs unwrap automatically in ordinary template expressions.",
          "Imagine a ref as a labeled box whose contents can change. In the counter example, count.value changes the contents while the box remains accessible.",
          "reactive returns a proxy, an object that intercepts property access and changes. Update state.count directly, without adding value to an ordinary numeric property.",
          "Reactive objects support nested updates, and refs containing objects normally make their contents deeply reactive. Use the returned proxy rather than mutating its original object."
        ]
      },
      {
        "heading": "Connections that can break",
        "points": [
          "Replacing a reactive variable with another proxy leaves existing consumers connected to the previous object. Keep its identity stable or use a replaceable object ref.",
          "Destructuring an ordinary reactive primitive property copies its current value into a local variable. Later property changes cannot update that disconnected primitive binding automatically.",
          "toRef(state, key) creates a property bridge, so either side can update the same value. toRefs creates similar bridges for the current enumerable properties.",
          "These bridges do not clone state or restore connections after replacing the original object. The practical example retains one state proxy and shares its quantity property."
        ]
      },
      {
        "heading": "Unwrapping boundaries",
        "points": [
          "Template unwrapping mainly applies to top-level rendering bindings. A ref nested inside an ordinary object can still need value when used within a larger expression.",
          "Text interpolation has a convenience exception for a final ref value. Avoid depending on this exception to make arithmetic on nested refs behave correctly.",
          "Refs stored as reactive array elements or Map values are not automatically unwrapped on access. Read items[0].value or map.get(key).value when those entries are refs.",
          "Compiler-transformed defineProps destructuring in Vue 3.5 and later is a separate SFC feature. It does not change ordinary JavaScript destructuring of reactive objects."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Prefer ref for individual values and objects replaced as complete units. It provides a consistent value access rule and makes reassignment explicit in JavaScript.",
          "Choose reactive for a cohesive object whose identity stays stable. For example, state.quantity and state.details.unit can represent related fields edited together in one component.",
          "When returning several independent values from reusable logic, refs allow safe destructuring by callers. Use toRefs when the source already exists as one stable reactive object.",
          "In setup(), return bindings needed by a runtime template. In script setup, top-level bindings are already exposed, so the SFC form needs no return object."
        ]
      }
    ],
    "terms": [
      {
        "term": "Ref",
        "meaning": "A reactive wrapper accessed through .value in JavaScript."
      },
      {
        "term": "Proxy",
        "meaning": "An object intercepting property reads and writes."
      },
      {
        "term": "Unwrapping",
        "meaning": "Accessing a ref value without explicitly writing .value."
      },
      {
        "term": "Property bridge",
        "meaning": "A ref linked to a reactive object property."
      }
    ],
    "examples": [
      {
        "title": "Minimal: increment a ref",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\ncreateApp({\n  setup() {\n    const count = ref(0);\n    const increment = () => count.value++;\n    return { count, increment };\n  },\n  template: '<button @click=\"increment\">Add</button><p>{{ count }}</p>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import Vue APIs.",
          "2. Define the component.",
          "3. Initialize component bindings in setup.",
          "4. Create a numeric ref.",
          "5. Increment through value in JavaScript.",
          "6. Expose the ref and handler.",
          "7. Display the automatically unwrapped count.",
          "8. Mount the application.",
          "9. Initially: Add and 0. Click Add once: Add and 1."
        ],
        "output": "Initially: Add and 0. Click Add once: Add and 1."
      },
      {
        "title": "Practical: edit linked stock fields",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, reactive, toRef, toRefs } from 'vue';\ncreateApp({\n  setup() {\n    const state = reactive({ quantity: 1, details: { unit: 'box' } });\n    const quantity = toRef(state, 'quantity');\n    const { details } = toRefs(state);\n    function add() { quantity.value++; details.value.unit = 'boxes'; }\n    return { state, quantity, add };\n  },\n  template: '<button @click=\"add\">Stock</button><p>{{ state.quantity }} {{ state.details.unit }} / {{ quantity }}</p>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import proxy and linked-ref APIs.",
          "2. Define the root component.",
          "3. Initialize bindings in setup.",
          "4. Create stable nested stock state.",
          "5. Bridge the quantity property.",
          "6. Bridge the details property.",
          "7. Update a primitive and a nested field through bridges.",
          "8. Expose state and bindings.",
          "9. Render the source and linked quantity together.",
          "10. Mount the application.",
          "11. Initially: Stock and 1 box / 1. Click Stock once: Stock and 2 boxes / 2."
        ],
        "output": "Initially: Stock and 1 box / 1. Click Stock once: Stock and 2 boxes / 2."
      }
    ],
    "keyPoints": [
      "Use .value for refs in JavaScript.",
      "Mutate reactive proxies rather than raw originals.",
      "Ordinary primitive destructuring loses tracking.",
      "toRef and toRefs preserve property connections.",
      "Array and Map ref entries need explicit unwrapping."
    ],
    "commonMistakes": [
      "Passing a primitive to reactive does not create a useful reactive container; use ref.",
      "Replacing a reactive variable leaves previous consumers attached to its old proxy.",
      "Adding a nested ref to a number in a template can coerce the wrapper instead of using its value."
    ],
    "links": [
      {
        "title": "Reactivity Fundamentals",
        "url": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
        "kind": "article",
        "language": "English",
        "why": "Explains the Vue APIs and behavior used in reactivity fundamentals."
      }
    ]
  },
  {
    "topicId": "vue-computed",
    "summary": "computed describes a value derived from reactive inputs. Its getter stays pure and its result is cached until relevant dependencies change.",
    "syntax": [
      {
        "title": "Vue single-file component with script setup",
        "language": "html",
        "code": "<script setup>\nimport { ref, computed } from 'vue';\nconst price = ref(5);\nconst quantity = ref(2);\nconst total = computed(() => price.value * quantity.value);\n</script>\n<template>{{ total }}</template>",
        "parts": [
          {
            "part": "computed(() => price.value * quantity.value)",
            "meaning": "Derives total from the reactive values read by the getter."
          },
          {
            "part": "{{ total }}",
            "meaning": "Displays the automatically unwrapped computed result."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Describing a derived value",
        "points": [
          "A getter is a function that returns a value when read. Pass one to computed to describe how a result follows from existing reactive inputs.",
          "A dependency is a reactive value read during that getter. Vue tracks those reads, so changing quantity can invalidate a total calculated from quantity.value.",
          "Think of a receipt total calculated from line items. The practical example multiplies price by quantity instead of maintaining a second manually synchronized total.",
          "computed returns a ref-like object. Use total.value in JavaScript and total in a template when exposed as a top-level binding from setup or script setup."
        ]
      },
      {
        "heading": "Caching and correctness",
        "points": [
          "Caching means reusing an earlier result while its reactive dependencies remain unchanged. Repeated reads do not require repeating the getter calculation in that situation.",
          "After a dependency changes, the computed result is refreshed when needed. Changing unrelated state does not make that state a dependency of the getter.",
          "A getter must read reactive inputs to track them. Date.now alone has no reactive dependency, so computed does not become a continuously updating clock.",
          "Keep getters pure: calculate and return without changing other state, editing DOM nodes, or starting requests. Reading a value should not trigger unrelated work."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Use computed when a value can be calculated from existing state. Filtering a product list or deriving a subtotal are ordinary examples of this rule.",
          "Use a method when calling an operation or calculating with arguments. A method call runs again when invoked rather than receiving computed dependency-based caching.",
          "Use a watcher for effects caused by changing state, such as synchronizing an external resource. Avoid a watcher solely to keep a duplicate subtotal updated.",
          "Prefer the clearest correct model before considering caching benefits. Computed is useful for expressing relationships; it does not promise every application becomes faster automatically."
        ]
      },
      {
        "heading": "Writing and using results",
        "points": [
          "A getter-only computed value is read-only. Change its source inputs to update the result; assigning total.value does not replace the calculation with independent state.",
          "Writable computed accepts get and set functions when an editable view maps back to source state. A full-name field can split edits into name fields.",
          "Treat returned objects or arrays as derived snapshots rather than mutation targets. Edit source items and let the getter produce the next filtered or mapped result.",
          "Both examples expose computed bindings from setup(), the runtime component initialization function. Their templates show updated derived text immediately after Vue processes each button interaction."
        ]
      }
    ],
    "terms": [
      {
        "term": "Getter",
        "meaning": "A function returning the current value of a property."
      },
      {
        "term": "Dependency",
        "meaning": "Reactive input read while calculating a result."
      },
      {
        "term": "Cache",
        "meaning": "A saved result reused while its inputs remain unchanged."
      },
      {
        "term": "Pure getter",
        "meaning": "A calculation that returns a result without changing other state."
      }
    ],
    "examples": [
      {
        "title": "Minimal: derive double",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref, computed } from 'vue';\ncreateApp({\n  setup() {\n    const count = ref(2);\n    const double = computed(() => count.value * 2);\n    return { count, double };\n  },\n  template: '<button @click=\"count++\">Add</button><p>{{ double }}</p>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import state and computed APIs.",
          "2. Define the component.",
          "3. Initialize its bindings in setup.",
          "4. Create the source count.",
          "5. Derive double from count.",
          "6. Expose source and result.",
          "7. Increment source state and display its derived value.",
          "8. Mount the application.",
          "9. Initially: Add and 4. Click Add once: Add and 6."
        ],
        "output": "Initially: Add and 4. Click Add once: Add and 6."
      },
      {
        "title": "Practical: calculate a basket subtotal",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref, computed } from 'vue';\ncreateApp({\n  setup() {\n    const price = ref(5), quantity = ref(2);\n    const total = computed(() => price.value * quantity.value);\n    const summary = computed(() => quantity.value + ' items: ' + total.value);\n    return { quantity, summary };\n  },\n  template: '<button @click=\"quantity++\">More</button><p>{{ summary }}</p>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import Vue APIs.",
          "2. Define the root component.",
          "3. Initialize bindings in setup.",
          "4. Create price and quantity sources.",
          "5. Calculate the subtotal.",
          "6. Derive readable text from quantity and subtotal.",
          "7. Expose the editable source and summary.",
          "8. Render the action and derived text.",
          "9. Mount the application.",
          "10. Initially: More and 2 items: 10. Click More once: More and 3 items: 15."
        ],
        "output": "Initially: More and 2 items: 10. Click More once: More and 3 items: 15."
      }
    ],
    "keyPoints": [
      "Computed getters track reactive reads.",
      "Read computed refs with .value in JavaScript.",
      "Keep getters free of side effects.",
      "Derive totals instead of duplicating writable state.",
      "Methods accept arguments; watchers perform effects."
    ],
    "commonMistakes": [
      "Changing source state inside a computed getter makes reads trigger mutations and can cause unstable updates.",
      "Using computed(() => Date.now()) does not create a reactive clock.",
      "Writing to a getter-only computed value does not update its sources."
    ],
    "links": [
      {
        "title": "Computed Properties",
        "url": "https://vuejs.org/guide/essentials/computed.html",
        "kind": "article",
        "language": "English",
        "why": "Explains the Vue APIs and behavior used in computed properties."
      }
    ]
  },
  {
    "topicId": "vue-watchers",
    "summary": "Watchers run side effects when reactive sources change. Choose explicit or automatic tracking, then clean up obsolete work before it can overwrite current results.",
    "syntax": [
      {
        "title": "Vue single-file component with script setup",
        "language": "html",
        "code": "<script setup>\nimport { ref, watch, watchEffect } from 'vue';\nconst query = ref('');\nconst status = ref('');\nwatch(query, value => { status.value = 'Query: ' + value; });\nwatchEffect(() => { document.title = query.value; });\n</script>\n<template><input v-model=\"query\">{{ status }}</template>",
        "parts": [
          {
            "part": "watch(query,",
            "meaning": "Watches the explicit ref source."
          },
          {
            "part": "watchEffect",
            "meaning": "Tracks reactive values accessed synchronously by its callback."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Sources and automatic tracking",
        "points": [
          "A side effect changes something beyond a returned calculation. Think of a notification bell: watch listens for the chosen signal before performing its separate action.",
          "watch accepts a ref, reactive object, getter, or array of sources. Use watch(() => state.count, callback), because watch(state.count, callback) passes only a primitive value.",
          "A getter is a function returning the watched value. Reads inside a watch callback do not become additional sources; the declared source controls triggering.",
          "watchEffect runs immediately and tracks its synchronous reactive reads automatically. With an asynchronous callback, only reads before the first await are tracked as dependencies."
        ]
      },
      {
        "heading": "Depth and timing",
        "points": [
          "watch is lazy by default, running its callback after a source changes. Add immediate: true when the same effect must also run during watcher creation.",
          "Watching a reactive object directly is implicitly deep, meaning nested changes are observed. A getter returning that object normally needs deep: true for nested mutations.",
          "During a deep mutation, old and new object arguments can reference the same object. They are not independent historical snapshots that reveal each previous field value.",
          "Use flush: post when the callback needs its component DOM after Vue updates it. Default callbacks run before their owner component DOM has been updated."
        ]
      },
      {
        "heading": "Cleanup and asynchronous work",
        "points": [
          "Cleanup retires work belonging to an obsolete effect run. The callback receives onCleanup as its third argument; register a function before starting overlapping asynchronous work.",
          "The practical example registers a live flag cleanup. Newer requests invalidate earlier runs, so a late old response cannot overwrite the currently selected result.",
          "The flag ignores stale results rather than cancelling their promises. Its local fake API resolves through explicit buttons, allowing the newer response to finish first.",
          "Vue 3.5 also provides onWatcherCleanup, which requires registration during synchronous callback execution, before await. The callback-bound onCleanup API does not share that restriction."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Choose computed for a derived value without effects. Choose watch when particular inputs, previous values, or explicit trigger control make the effect easier to understand.",
          "Choose watchEffect when an immediate effect naturally depends on several reactive reads. Keep those reads visible so automatic tracking remains understandable during later maintenance work.",
          "Avoid broad deep watchers when specific getters express the needed fields. Deep observation can traverse many properties, so it should follow a concrete requirement.",
          "Watchers created synchronously during setup stop on unmount. Clean up their external work too; stopping observation alone cannot prevent an already running promise continuation."
        ]
      }
    ],
    "terms": [
      {
        "term": "Side effect",
        "meaning": "Work that changes something beyond calculating a return value."
      },
      {
        "term": "Source",
        "meaning": "The reactive input explicitly observed by watch."
      },
      {
        "term": "Cleanup",
        "meaning": "A function retiring work from an obsolete watcher run."
      },
      {
        "term": "Flush timing",
        "meaning": "When a watcher callback runs relative to component updates."
      }
    ],
    "examples": [
      {
        "title": "Minimal: watch a selected count",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref, watch } from 'vue';\ncreateApp({\n  setup() {\n    const count = ref(0), message = ref('');\n    watch(count, value => { message.value = 'Observed ' + value; }, { immediate: true });\n    return { count, message };\n  },\n  template: '<button @click=\"count++\">Add</button><p>{{ message }}</p>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import watcher and state APIs.",
          "2. Define the component.",
          "3. Initialize bindings in setup.",
          "4. Create the source and effect feedback.",
          "5. Observe count immediately and after changes.",
          "6. Expose the source and message.",
          "7. Render the count action and watcher feedback.",
          "8. Mount the application.",
          "9. Initially: Add and Observed 0. Click Add once: Add and Observed 1."
        ],
        "output": "Initially: Add and Observed 0. Click Add once: Add and Observed 1."
      },
      {
        "title": "Practical: ignore a late obsolete response",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref, watch } from 'vue';\ncreateApp({\n  setup() {\n    const id = ref(1), result = ref('Waiting'), pending = new Map();\n    function fakeApi(key) { return new Promise(resolve => pending.set(key, resolve)); }\n    watch(id, async (key, oldKey, onCleanup) => {\n      let live = true;\n      onCleanup(() => { live = false; });\n      const text = await fakeApi(key);\n      if (live) result.value = text;\n    }, { immediate: true });\n    function finish(key) { const resolve = pending.get(key); if (resolve) { resolve('Item ' + key); pending.delete(key); } }\n    return { id, result, finish };\n  },\n  template: '<button @click=\"id = 2\">Select 2</button><button @click=\"finish(2)\">Resolve 2</button><button @click=\"finish(1)\">Resolve 1</button><p>{{ result }}</p>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import Vue APIs.",
          "2. Define the component.",
          "3. Initialize bindings in setup.",
          "4. Create selection, feedback, and a private resolver map.",
          "5. Define the local controlled promise API.",
          "6. Start an immediate asynchronous watcher.",
          "7. Mark this run current.",
          "8. Invalidate it before reruns or watcher disposal.",
          "9. Await this request independently of Vue DOM updates.",
          "10. Commit only a current response.",
          "11. Request the initial item immediately.",
          "12. Expose deterministic request completion through a handler.",
          "13. Expose selection, feedback, and completion.",
          "14. Render selection and resolution buttons.",
          "15. Mount the application.",
          "16. Initially: Select 2, Resolve 2, Resolve 1, Waiting. Click Select 2: Waiting remains. Click Resolve 2: Item 2. Click Resolve 1 afterward: Item 2 remains; the late Item 1 result is ignored."
        ],
        "output": "Initially: Select 2, Resolve 2, Resolve 1, Waiting. Click Select 2: Waiting remains. Click Resolve 2: Item 2. Click Resolve 1 afterward: Item 2 remains; the late Item 1 result is ignored."
      }
    ],
    "keyPoints": [
      "watch observes explicit sources.",
      "watchEffect tracks synchronous reads.",
      "Use getter sources for primitive properties.",
      "Deep old/new objects can be identical.",
      "Clean up obsolete asynchronous work.",
      "Use post flush for updated owner DOM."
    ],
    "commonMistakes": [
      "Calling watch(state.count, callback) passes a primitive and does not establish the intended reactive source.",
      "Tracking a value only after await in watchEffect does not subscribe the effect to that value.",
      "Registering onWatcherCleanup after await violates its synchronous registration requirement.",
      "Committing every response allows a slow old request to overwrite newer state."
    ],
    "links": [
      {
        "title": "Watchers",
        "url": "https://vuejs.org/guide/essentials/watchers.html",
        "kind": "article",
        "language": "English",
        "why": "Explains the Vue APIs and behavior used in watchers."
      }
    ]
  },
  {
    "topicId": "vue-lifecycle",
    "summary": "Lifecycle hooks connect work to component creation, updates, and removal. nextTick waits for pending Vue DOM updates, while cleanup releases resources owned by a component.",
    "syntax": [
      {
        "title": "Vue single-file component with script setup",
        "language": "html",
        "code": "<script setup>\nimport { onMounted, onUpdated, onUnmounted } from 'vue';\nlet timer;\nonMounted(() => { timer = setInterval(() => {}, 1000); });\nonUpdated(() => { /* Inspect updated DOM without mutating render state. */ });\nonUnmounted(() => { clearInterval(timer); });\n</script>\n<template><p>Active component</p></template>",
        "parts": [
          {
            "part": "onMounted",
            "meaning": "Registers work after mounting."
          },
          {
            "part": "onUnmounted",
            "meaning": "Registers cleanup when the component is removed."
          },
          {
            "part": "clearInterval(timer)",
            "meaning": "Releases the interval owned by this component."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Stages and registration",
        "points": [
          "A lifecycle hook is a callback attached to a component stage. Think of opening and closing a shop: acquire resources when needed, then release them.",
          "onMounted runs after initial mounting, when the component DOM exists. Use it for DOM-dependent work or starting resources that should belong to the mounted component.",
          "onUpdated runs after reactive changes update the component DOM. It can inspect rendered output, but it is not a separate notification for every individual mutation.",
          "Register onMounted, onUpdated, and onUnmounted synchronously during setup or script setup. Calling registration later inside a timer loses the expected active component context."
        ]
      },
      {
        "heading": "Batching and nextTick",
        "points": [
          "DOM means the browser document tree. Vue batches reactive mutations, so assigning count.value changes state immediately while the paragraph can still contain its previous text.",
          "await nextTick waits for the pending Vue DOM update flush. In the minimal example, the handler increments count before reading the updated output element.",
          "Use nextTick after the relevant state change when code must inspect resulting DOM. Ordinary interpolation and class bindings do not need manual waiting to render.",
          "Network completion requires awaiting its own promise or handling its result separately. nextTick does not wait for a server response or every outstanding asynchronous operation."
        ]
      },
      {
        "heading": "Resource ownership and cleanup",
        "points": [
          "onUnmounted runs after component removal and associated reactive effects stop. Release manually created resources there, including interval timers and listeners attached to external event targets.",
          "Keep a timer identifier so clearInterval can stop its exact interval. Keep the original listener function reference so removeEventListener removes the function previously registered.",
          "The practical example adds one window listener and one interval while its child is mounted. Hiding that child clears both resources through one cleanup callback.",
          "Guard outstanding asynchronous continuations when they could write after removal. Removing a component does not automatically cancel arbitrary promises, browser requests, or external subscriptions it created."
        ]
      },
      {
        "heading": "Safe update behavior",
        "points": [
          "Avoid changing render-driving state in onUpdated without a carefully bounded condition. An update that causes another update can create a repeating loop and warning.",
          "Prefer a computed value for derived display text and a targeted watcher for a specific effect. A general update hook usually observes more changes than needed.",
          "Lifecycle callbacks can be ordinary functions or arrow callbacks in Composition API. They use bindings captured from setup rather than requiring an Options API this context.",
          "The runtime examples return template bindings from setup(). Their cleanup tests unmount each application and verify that later controlled events cannot revive removed component work."
        ]
      }
    ],
    "terms": [
      {
        "term": "Lifecycle hook",
        "meaning": "A callback associated with a component stage."
      },
      {
        "term": "Mount",
        "meaning": "Create and insert a component DOM tree."
      },
      {
        "term": "DOM batching",
        "meaning": "Combining pending state-driven document changes into an update flush."
      },
      {
        "term": "Resource cleanup",
        "meaning": "Releasing listeners, timers, or subscriptions no longer needed."
      }
    ],
    "examples": [
      {
        "title": "Minimal: inspect updated text with nextTick",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref, nextTick } from 'vue';\ncreateApp({\n  setup() {\n    const count = ref(0), observed = ref('Not read');\n    async function add() {\n      count.value++;\n      await nextTick();\n      observed.value = document.querySelector('#count').textContent;\n    }\n    return { count, observed, add };\n  },\n  template: '<button @click=\"add\">Add</button><p id=\"count\">{{ count }}</p><p>Read: {{ observed }}</p>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import mounting, state, and DOM flush APIs.",
          "2. Define the component.",
          "3. Initialize bindings in setup.",
          "4. Create count and DOM-read feedback.",
          "5. Define an asynchronous click handler.",
          "6. Change the reactive count.",
          "7. Wait for the corresponding Vue DOM update.",
          "8. Read the updated paragraph text.",
          "9. Expose state and handler.",
          "10. Render the action and both paragraphs.",
          "11. Mount the application.",
          "12. Initially: Add, 0, Read: Not read. Click Add once: Add, 1, Read: 1."
        ],
        "output": "Initially: Add, 0, Read: Not read. Click Add once: Add, 1, Read: 1."
      },
      {
        "title": "Practical: release child resources on removal",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref, onMounted, onUnmounted } from 'vue';\nconst Child = {\n  setup() {\n    const events = ref(0), ticks = ref(0);\n    let timer;\n    const receive = () => events.value++;\n    onMounted(() => {\n      window.addEventListener('demo-ping', receive);\n      timer = setInterval(() => ticks.value++, 1000);\n    });\n    onUnmounted(() => {\n      window.removeEventListener('demo-ping', receive);\n      clearInterval(timer);\n    });\n    return { events, ticks };\n  },\n  template: '<p>Events {{ events }}; ticks {{ ticks }}</p>'\n};\ncreateApp({\n  components: { Child },\n  setup() { return { shown: ref(true), ping: () => window.dispatchEvent(new Event('demo-ping')) }; },\n  template: '<button @click=\"ping\">Ping</button><button @click=\"shown = !shown\">Toggle</button><Child v-if=\"shown\" />'\n}).mount('#app');",
        "walkthrough": [
          "1. Import state and lifecycle APIs.",
          "2. Define the complete child component.",
          "3. Initialize its bindings in setup.",
          "4. Create event and interval counters.",
          "5. Reserve the interval identifier.",
          "6. Keep a stable listener function.",
          "7. Register mounted resource acquisition.",
          "8. Attach the external listener.",
          "9. Start a one-second interval.",
          "10. Register resource disposal.",
          "11. Remove the same listener function.",
          "12. Stop the interval.",
          "13. Expose child counters.",
          "14. Render both counters.",
          "15. Define the root application.",
          "16. Register the local child.",
          "17. Expose visibility and a synthetic event action from setup.",
          "18. Render controls and conditionally mount the child.",
          "19. Mount the application.",
          "20. Initially: Ping, Toggle, Events 0; ticks 0. Click Ping: Events 1; ticks 0. After exactly 1000 ms: Events 1; ticks 1. Click Toggle: only Ping and Toggle remain. Click Ping and advance another 1000 ms: only Ping and Toggle remain; the old listener and interval are removed."
        ],
        "output": "Initially: Ping, Toggle, Events 0; ticks 0. Click Ping: Events 1; ticks 0. After exactly 1000 ms: Events 1; ticks 1. Click Toggle: only Ping and Toggle remain. Click Ping and advance another 1000 ms: only Ping and Toggle remain; the old listener and interval are removed."
      }
    ],
    "keyPoints": [
      "Register lifecycle hooks synchronously during setup.",
      "onMounted provides mounted component DOM.",
      "nextTick waits for Vue DOM flushing.",
      "Await asynchronous work separately.",
      "Remove owned timers and external listeners.",
      "Avoid render-state mutations in onUpdated."
    ],
    "commonMistakes": [
      "Registering onMounted inside setTimeout loses the intended setup registration context.",
      "Reading DOM immediately after a mutation can return the previous rendered text.",
      "Mutating render state unconditionally in onUpdated can create an infinite update loop.",
      "Removing a listener with a new function leaves the original listener attached."
    ],
    "links": [
      {
        "title": "Lifecycle Hooks",
        "url": "https://vuejs.org/guide/essentials/lifecycle.html",
        "kind": "article",
        "language": "English",
        "why": "Explains the Vue APIs and behavior used in lifecycle hooks."
      }
    ]
  },
  {
    "topicId": "vue-props",
    "summary": "Props carry parent-owned values into child components. Declare their interface and preserve one-way updates instead of mutating incoming values.",
    "syntax": [
      {
        "title": "Vue single-file component with script setup",
        "language": "html",
        "code": "<script setup>\nimport { watch } from 'vue';\nconst { title = 'Untitled' } = defineProps({ title: String });\nwatch(() => title, value => { document.title = value; });\n</script>\n<template><p>{{ title }}</p></template>",
        "parts": [
          {
            "part": "defineProps({ title: String })",
            "meaning": "Declares a string prop through a compiler macro."
          },
          {
            "part": "title = 'Untitled'",
            "meaning": "Supplies a default for an undefined incoming title."
          },
          {
            "part": "() => title",
            "meaning": "Preserves reactive reads for the watcher source in Vue 3.5+."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Declaring the child interface",
        "points": [
          "A prop is an input supplied by a parent component. Think of a delivery label: the receiving child reads the supplied information without rewriting its sender.",
          "In script setup, defineProps declares accepted inputs through a compiler macro. It needs SFC compilation rather than an import or a plain setup function call.",
          "Runtime components declare a props option and receive setup(props). Reading props.title inside computed or a getter preserves access to the changing parent-owned prop binding.",
          "Object declarations can specify type, required, default, and validator. Runtime validation produces development warnings for invalid inputs; it does not sanitize data or enforce security."
        ]
      },
      {
        "heading": "Defaults and parent updates",
        "points": [
          "A default applies when the incoming value is undefined, including an omitted prop. An explicit null normally remains null rather than selecting that default value.",
          "Use factory functions for object or array defaults in runtime declarations. Each instance should receive its own default container rather than accidentally sharing mutable default data.",
          "Bind dynamic parent expressions with a colon, such as :count=\"count\". Without binding, count=\"3\" supplies text rather than the numeric value expected by a Number prop.",
          "When the parent updates, the child receives the latest prop values. The minimal example changes the parent label and observes the child paragraph update automatically."
        ]
      },
      {
        "heading": "Read-only inputs and local edits",
        "points": [
          "Prop bindings are read-only in the child, so assigning props.title attempts to violate one-way data flow. Ask the owning parent to change its state instead.",
          "Nested objects are shared by reference, so a child can technically mutate an incoming nested field. This changes parent-owned data and makes ownership harder to follow.",
          "For an independent editing draft, initialize a local ref from a primitive prop. That initialization copies the current value and does not automatically synchronize later updates.",
          "The practical example provides an explicit Reset action to copy the newest parent value into its draft. Another design emits requested changes for the parent to handle."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Render props directly when the child only displays parent data. Use computed for transformations, a local draft for temporary edits, and events for requesting parent changes.",
          "Vue 3.5 and later transforms variables destructured from defineProps inside the same script setup block. Those reads remain reactive because the compiler rewrites their access.",
          "Ordinary destructuring from setup(props) does not receive that transformation. Keep props.title access or create a linked ref rather than assuming a copied primitive stays connected.",
          "Watch a prop through a getter, such as watch(() => props.title, callback). Even transformed destructured props need getter sources when passing their values to watch."
        ]
      }
    ],
    "terms": [
      {
        "term": "Prop",
        "meaning": "A parent-supplied component input."
      },
      {
        "term": "One-way data flow",
        "meaning": "Parent state updates child inputs while ownership stays with the parent."
      },
      {
        "term": "Compiler macro",
        "meaning": "Syntax transformed during SFC compilation rather than called at runtime."
      },
      {
        "term": "Local draft",
        "meaning": "Independent editable state initialized from an incoming value."
      }
    ],
    "examples": [
      {
        "title": "Minimal: receive parent updates",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\nconst Child = {\n  props: { label: { type: String, default: 'Untitled' } },\n  setup(props) { return { props }; },\n  template: '<p>{{ props.label }}</p>'\n};\ncreateApp({\n  components: { Child },\n  setup() { return { label: ref('First') }; },\n  template: '<button @click=\"label = &quot;Second&quot;\">Change</button><Child :label=\"label\" />'\n}).mount('#app');",
        "walkthrough": [
          "1. Import Vue APIs.",
          "2. Define the complete child.",
          "3. Declare a string prop and default.",
          "4. Expose the reactive props object from child setup.",
          "5. Render the incoming label.",
          "6. Define the parent application.",
          "7. Register its child.",
          "8. Create the parent-owned label in setup.",
          "9. Bind parent state and render its update action.",
          "10. Mount the application.",
          "11. Initially: Change and First. Click Change: Change and Second."
        ],
        "output": "Initially: Change and First. Click Change: Change and Second."
      },
      {
        "title": "Practical: edit a local draft with explicit reset",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\nconst Editor = {\n  props: { name: { type: String, default: '' } },\n  setup(props) {\n    const draft = ref(props.name);\n    const reset = () => { draft.value = props.name; };\n    return { props, draft, reset };\n  },\n  template: '<label>Draft <input v-model=\"draft\"></label><button @click=\"reset\">Reset</button><p>Draft: {{ draft }}; incoming: {{ props.name }}</p>'\n};\ncreateApp({\n  components: { Editor },\n  setup() { return { name: ref('Ada') }; },\n  template: '<button @click=\"name = &quot;Lin&quot;\">Parent change</button><p>Parent: {{ name }}</p><Editor :name=\"name\" />'\n}).mount('#app');",
        "walkthrough": [
          "1. Import Vue APIs.",
          "2. Define the complete editor component.",
          "3. Declare the incoming name prop.",
          "4. Receive the props object in setup.",
          "5. Copy the initial name into an independent draft.",
          "6. Define explicit synchronization from the latest prop.",
          "7. Expose incoming state and draft controls.",
          "8. Render a labeled draft editor and incoming value.",
          "9. Define the parent application.",
          "10. Register the editor.",
          "11. Create parent-owned state in setup.",
          "12. Render parent controls and pass the name to the editor.",
          "13. Mount the application.",
          "14. Initially: Parent change, Parent: Ada, Draft, Reset, Draft: Ada; incoming: Ada; input value Ada. Enter Bea: Parent: Ada and Draft: Bea; incoming: Ada. Click Parent change: Parent: Lin and Draft: Bea; incoming: Lin. Click Reset: input value Lin and Draft: Lin; incoming: Lin; Parent: Lin remains."
        ],
        "output": "Initially: Parent change, Parent: Ada, Draft, Reset, Draft: Ada; incoming: Ada; input value Ada. Enter Bea: Parent: Ada and Draft: Bea; incoming: Ada. Click Parent change: Parent: Lin and Draft: Bea; incoming: Lin. Click Reset: input value Lin and Draft: Lin; incoming: Lin; Parent: Lin remains."
      }
    ],
    "keyPoints": [
      "Declare the child prop interface.",
      "Props update from parent to child.",
      "Keep parent-owned objects under parent control.",
      "Local drafts require an explicit synchronization policy.",
      "Reactive defineProps destructuring requires Vue 3.5+.",
      "Watch props through getter sources."
    ],
    "commonMistakes": [
      "Mutating a nested prop object silently changes shared parent data and obscures ownership.",
      "Destructuring primitive props in ordinary setup loses reactive access to later parent updates.",
      "Using defineProps in plain JavaScript setup fails because it requires the SFC compiler.",
      "Assuming a local draft follows every new prop value leaves stale edits without a reset policy."
    ],
    "links": [
      {
        "title": "Props",
        "url": "https://vuejs.org/guide/components/props.html",
        "kind": "article",
        "language": "English",
        "why": "Explains the Vue APIs and behavior used in props."
      }
    ]
  },
  {
    "topicId": "vue-component-events",
    "summary": "Component events report child interactions to a parent. Custom v-model connects a child value with parent-owned state.",
    "syntax": [
      {
        "title": "Vue single-file component: explicit event",
        "language": "html",
        "code": "<script setup>\nconst emit = defineEmits(['save'])\n</script>\n<template><button @click=\"emit('save', 'Ready')\">Save</button></template>",
        "parts": [
          {
            "part": "defineEmits",
            "meaning": "Declares component events during compilation."
          },
          {
            "part": "'Ready'",
            "meaning": "An explicit string payload."
          }
        ]
      },
      {
        "title": "Vue single-file component: model binding",
        "language": "html",
        "code": "<script setup>\nconst model = defineModel({ type: String, required: true })\n</script>\n<template><input v-model=\"model\"></template>",
        "parts": [
          {
            "part": "defineModel",
            "meaning": "Declares the model prop and update event."
          },
          {
            "part": "required: true",
            "meaning": "Requires the parent to provide a value."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Events and payloads",
        "points": [
          "A component event is a named message sent by a child. Think of a doorbell: pressing it notifies someone elsewhere.",
          "In code, emit('save', draft) rings that bell with a payload, the value carried by the message. Prefer explicit, predictable payloads.",
          "Declare supported messages with defineEmits in script setup. This compiler macro needs no import and returns an emit function.",
          "In ordinary setup(props, { emit }), Vue provides emit through the second argument. Returning values from setup exposes them to templates."
        ]
      },
      {
        "heading": "Ownership and boundaries",
        "points": [
          "The parent listens with @save=\"handleSave\" and decides how its own state changes. The child reports intent instead of mutating props.",
          "Component events do not bubble through grandparents like DOM events. An intermediate component must listen and explicitly forward the message.",
          "An emits declaration documents the interface and distinguishes component listeners from fallthrough listeners. It does not establish a security boundary.",
          "Optional payload validators assist development diagnostics. They do not authorize users, sanitize dangerous input, or replace server validation of submitted data."
        ]
      },
      {
        "heading": "The model contract",
        "points": [
          "A model binding pairs an incoming value with an outgoing update. The default prop is modelValue; its matching event is update:modelValue.",
          "The child renders modelValue and emits update:modelValue with the replacement value. The parent assigns that payload through v-model's generated listener.",
          "Vue 3.4 introduced defineModel for compiled script setup components. In validated Vue 3.5.47, assigning its returned ref emits the matching update.",
          "A child model default can disagree with an undefined parent value. Initialize parent state explicitly, or require a supplied model value. A required declaration communicates the expectation, while initializing the parent prevents an undefined starting value. Check both sides when diagnosing mismatched input displays."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Use an explicit event for actions such as save, delete, or submit. Its name explains a completed interaction or requested operation.",
          "Use v-model when the interface represents an editable value, such as a rating. Choose events when a separate confirmation controls commitment.",
          "A named binding such as v-model:title uses the title prop and update:title event. Keep names consistent across the component boundary.",
          "In the practical example, the input emits a string and the parent owns the displayed label. This makes updates traceable during debugging."
        ]
      }
    ],
    "terms": [
      {
        "term": "payload",
        "meaning": "Data carried with an event."
      },
      {
        "term": "emit",
        "meaning": "Send a named component event."
      },
      {
        "term": "model contract",
        "meaning": "A value prop paired with its update event."
      },
      {
        "term": "compiler macro",
        "meaning": "Syntax transformed during SFC compilation."
      }
    ],
    "examples": [
      {
        "title": "Minimal: explicit save payload",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\nconst SaveButton = {\n  emits: ['save'],\n  setup(props, { emit }) { return { save: () => emit('save', 'Saved') }; },\n  template: '<button @click=\"save\">Save</button>'\n};\ncreateApp({\n  components: { SaveButton },\n  setup() { const status = ref('Idle'); return { status }; },\n  template: '<SaveButton @save=\"status = $event\"/><p>{{ status }}</p>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import application creation and refs.",
          "2. Define the child component.",
          "3. Declare the save event.",
          "4. Receive emit from setup context and expose the save function.",
          "5. Render a button that sends the payload.",
          "6. Create the parent application.",
          "7. Register the child locally.",
          "8. Expose parent-owned status from setup.",
          "9. Assign the event payload to status.",
          "10. Mount on the supplied fixture.",
          "11. Output: Initially: button \"Save\" and paragraph \"Idle\". Click Save: paragraph becomes \"Saved\"."
        ],
        "output": "Initially: button \"Save\" and paragraph \"Idle\". Click Save: paragraph becomes \"Saved\"."
      },
      {
        "title": "Practical: editable parent label",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\nconst LabelInput = {\n  props: { modelValue: String },\n  emits: ['update:modelValue'],\n  setup(props, { emit }) { return { update: event => emit('update:modelValue', event.target.value) }; },\n  template: '<input aria-label=\"Label\" :value=\"modelValue\" @input=\"update\">'\n};\ncreateApp({\n  components: { LabelInput },\n  setup() { const label = ref('Draft'); return { label }; },\n  template: '<LabelInput v-model=\"label\"/><p>Label: {{ label }}</p>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import Vue runtime APIs.",
          "2. Define the reusable input.",
          "3. Declare the incoming model value.",
          "4. Declare its matching update event.",
          "5. Expose a handler that emits the input string from setup context.",
          "6. Bind the input value and input listener.",
          "7. Create the parent.",
          "8. Register the input component.",
          "9. Expose a parent ref initialized to Draft.",
          "10. Bind the ref using the model contract and display it.",
          "11. Mount the application.",
          "12. Output: Initially: input value \"Draft\" and paragraph \"Label: Draft\". Enter \"Final\": input value is \"Final\" and paragraph is \"Label: Final\"."
        ],
        "output": "Initially: input value \"Draft\" and paragraph \"Label: Draft\". Enter \"Final\": input value is \"Final\" and paragraph is \"Label: Final\"."
      }
    ],
    "keyPoints": [
      "Declare public component events.",
      "Events reach direct listeners only.",
      "Parent state owns the model value.",
      "defineModel requires Vue 3.4 or later."
    ],
    "commonMistakes": [
      "Mutating a prop bypasses parent ownership and can produce warnings.",
      "Expecting custom events to bubble leaves grandparents uninformed.",
      "Giving only the child a default can desynchronize the model."
    ],
    "links": [
      {
        "title": "Component v-model",
        "url": "https://vuejs.org/guide/components/v-model.html",
        "kind": "article",
        "language": "English",
        "why": "Explains component v-model with official examples."
      }
    ]
  },
  {
    "topicId": "vue-slots",
    "summary": "Slots let parents supply template content inside a child layout. Scoped slots let that content use values provided by the child.",
    "syntax": [
      {
        "title": "Vue single-file component: slot outlets",
        "language": "html",
        "code": "<script setup>\nimport { ref } from 'vue'\nconst count = ref(1)\n</script>\n<template>\n  <header><slot name=\"header\">Heading</slot></header>\n  <slot :count=\"count\">Fallback</slot>\n</template>",
        "parts": [
          {
            "part": "name=\"header\"",
            "meaning": "Identifies the named header outlet."
          },
          {
            "part": ":count=\"count\"",
            "meaning": "Provides count to parent slot content."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Content and outlets",
        "points": [
          "A slot is a place where parent-supplied content appears inside a child. Compare a picture frame with a replaceable photograph.",
          "The child provides the frame with a slot outlet. The parent supplies the photograph by nesting template content inside the component.",
          "An ordinary default slot uses <slot></slot> in the child. Content without a named template enters that default location automatically.",
          "Fallback content belongs inside the outlet tags. Vue displays it when no corresponding content is supplied, giving a reusable component sensible defaults."
        ]
      },
      {
        "heading": "Named regions",
        "points": [
          "Named slots distinguish several insertion points, such as header and footer. Each outlet receives a name instead of relying on position.",
          "The parent targets a region with <template #header>. The hash shorthand means v-slot:, followed by the child's chosen slot name.",
          "An unnamed outlet is named default. Use <template #default> explicitly when combining default content with named content that also needs slot props.",
          "Keep names descriptive and stable because consumers depend on them. A missing named region can use fallback without changing the surrounding layout."
        ]
      },
      {
        "heading": "Scope and child values",
        "points": [
          "Scope means where a template can find variables. Parent-written slot content normally reads parent state, even when displayed inside another component.",
          "It cannot directly read arbitrary child setup variables. Moving markup into a slot does not move that markup into the child's variable scope.",
          "A scoped slot explicitly provides child values through outlet bindings. For example, <slot :count=\"count\"> offers count to the supplied content.",
          "The parent receives those values using #default=\"slotProps\" or destructuring such as #default=\"{ count }\". This count is a slot prop. Renaming the received variable changes only the parent alias, not child ownership."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Use props for ordinary configuration values, such as a title string or disabled flag. Use slots when consumers need control over markup.",
          "A reusable panel often combines both: props configure behavior while named slots customize its heading and actions. Avoid duplicating layout for small differences.",
          "Choose a scoped slot when the child owns useful data but the parent should format it. A list can expose each row this way.",
          "In the practical example, the child supplies a count while parent content chooses its label. Keep state ownership explicit when adding event handlers."
        ]
      }
    ],
    "terms": [
      {
        "term": "outlet",
        "meaning": "A child template location that renders slot content."
      },
      {
        "term": "fallback",
        "meaning": "Content used when corresponding slot content is absent."
      },
      {
        "term": "scope",
        "meaning": "The variables available to an expression."
      },
      {
        "term": "slot prop",
        "meaning": "A child-provided value available to parent slot content."
      }
    ],
    "examples": [
      {
        "title": "Minimal: default content and fallback",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp } from 'vue';\nconst Frame = { template: '<section><slot>Fallback</slot></section>' };\ncreateApp({\n  components: { Frame },\n  template: '<Frame>Hello</Frame><Frame/>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import application creation.",
          "2. Define a default outlet with fallback text.",
          "3. Create the parent application.",
          "4. Register Frame.",
          "5. Supply content once and omit it once.",
          "6. Mount the application.",
          "7. Output: Initially: first section \"Hello\", second section \"Fallback\". No interaction is required."
        ],
        "output": "Initially: first section \"Hello\", second section \"Fallback\". No interaction is required."
      },
      {
        "title": "Practical: named heading and scoped count",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\nconst Panel = {\n  setup() { const count = ref(1); return { count }; },\n  template: '<section><header><slot name=\"header\">Heading</slot></header><slot :count=\"count\"/><button @click=\"count++\">Add</button></section>'\n};\ncreateApp({\n  components: { Panel },\n  setup() { return { label: 'Items' }; },\n  template: '<Panel><template #header>Basket</template><template #default=\"{ count }\"><p>{{ label }}: {{ count }}</p></template></Panel>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import Vue APIs.",
          "2. Define the child panel.",
          "3. Expose child-owned count from setup.",
          "4. Provide named and scoped outlets plus an increment button.",
          "5. Create the parent application.",
          "6. Register Panel.",
          "7. Expose the parent label from setup.",
          "8. Supply heading markup and format the child-provided count with the parent label.",
          "9. Mount the application.",
          "10. Output: Initially: heading \"Basket\", paragraph \"Items: 1\", button \"Add\". Click Add: paragraph becomes \"Items: 2\"."
        ],
        "output": "Initially: heading \"Basket\", paragraph \"Items: 1\", button \"Add\". Click Add: paragraph becomes \"Items: 2\"."
      }
    ],
    "keyPoints": [
      "Parents supply slot content.",
      "Children choose outlet positions.",
      "Named slots identify separate regions.",
      "Scoped slots explicitly expose child values."
    ],
    "commonMistakes": [
      "Reading child variables directly from parent content produces unavailable values.",
      "Misspelling a slot name sends content to an unused region.",
      "Using props for arbitrary markup makes layout customization awkward."
    ],
    "links": [
      {
        "title": "Slots",
        "url": "https://vuejs.org/guide/components/slots.html",
        "kind": "article",
        "language": "English",
        "why": "Explains slots with official examples."
      }
    ]
  },
  {
    "topicId": "vue-composables",
    "summary": "A composable is a function that packages reusable reactive logic. Call it during component setup so lifecycle work has an owner.",
    "syntax": [
      {
        "title": "Vue single-file component: composable input",
        "language": "html",
        "code": "<script setup>\nimport { ref, toValue, watchEffect } from 'vue'\nfunction useLabel(input) {\n  const label = ref('')\n  watchEffect(() => { label.value = toValue(input) })\n  return { label }\n}\nconst { label } = useLabel(() => 'Ready')\n</script>\n<template>{{ label }}</template>",
        "parts": [
          {
            "part": "toValue(input)",
            "meaning": "Reads a plain value, ref, or getter inside dependency tracking."
          },
          {
            "part": "return { label }",
            "meaning": "Returns a plain object holding a ref."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Extracting behavior",
        "points": [
          "A composable combines Vue state and behavior in a reusable function. Think of a recipe used by several kitchens with separate ingredients.",
          "By convention, names start with use, such as useCounter. This signals that calling the function may create reactive state or register effects.",
          "Refs created inside the function belong to that invocation. Calling useCounter twice therefore creates two independent counters instead of one shared total.",
          "Ordinary setup runs while Vue initializes a component. The examples return composable refs from setup so their templates can display current values."
        ]
      },
      {
        "heading": "Return values and ownership",
        "points": [
          "Return a plain object containing refs and functions. Destructuring that object preserves each ref, allowing consumers to retain a reactive connection.",
          "Returning a reactive object and destructuring its primitive properties can lose tracking. Make the public return shape deliberate instead of depending on chance.",
          "State declared outside the function lives at module scope. All callers importing that module can share it, unlike refs created inside each call.",
          "Decide whether sharing is intentional before moving declarations. Otherwise an apparently reusable counter may unexpectedly let one component change another component's value."
        ]
      },
      {
        "heading": "Inputs and cleanup",
        "points": [
          "A reactive input can be a ref or getter, a function that reads current state. Passing only its current primitive loses future updates.",
          "toValue, available since Vue 3.3, normalizes a plain value, ref, or getter. Read it inside watchEffect to track dependencies accessed there.",
          "Register lifecycle hooks synchronously during setup. Put conditional work inside the hook rather than registering the hook later from a button or promise.",
          "Pair resources with cleanup: remove the same listener on unmount and clear timers. The practical example owns a window listener and removes it."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Choose a component when reusable behavior includes a visible interface. Choose a composable when callers need logic and will provide their own markup.",
          "Choose a store for intentionally shared application state with a clear domain. A composable can use a store without replacing its ownership rules.",
          "Keep tiny behavior local until reuse or complexity justifies extraction. Prefer a focused function with clear inputs over a large collection of unrelated helpers.",
          "When debugging, inspect each call's input and returned refs. Test separate instances and cleanup, because a correct displayed value alone cannot reveal leaked listeners."
        ]
      }
    ],
    "terms": [
      {
        "term": "composable",
        "meaning": "A function that reuses reactive Vue logic."
      },
      {
        "term": "getter input",
        "meaning": "A function that returns the current input value."
      },
      {
        "term": "module state",
        "meaning": "State created outside a function and shared by its importers."
      },
      {
        "term": "cleanup",
        "meaning": "Work that releases listeners or other resources."
      }
    ],
    "examples": [
      {
        "title": "Minimal: independent counter calls",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\nfunction useCounter() {\n  const count = ref(0);\n  return { count, increment: () => count.value++ };\n}\ncreateApp({\n  setup() { const a = useCounter(), b = useCounter(); return { a: a.count, b: b.count, add: a.increment }; },\n  template: '<button @click=\"add\">Add A</button><p>{{ a }} / {{ b }}</p>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import Vue APIs.",
          "2. Define the composable.",
          "3. Create state for each call.",
          "4. Return a plain object containing a ref and operation.",
          "5. Create the application.",
          "6. Call twice during setup and expose both refs plus the first operation.",
          "7. Render independent counts and the first increment button.",
          "8. Mount the application.",
          "9. Output: Initially: button \"Add A\" and paragraph \"0 / 0\". Click Add A: paragraph becomes \"1 / 0\"."
        ],
        "output": "Initially: button \"Add A\" and paragraph \"0 / 0\". Click Add A: paragraph becomes \"1 / 0\"."
      },
      {
        "title": "Practical: reactive label and listener cleanup",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref, toValue, watchEffect, onMounted, onUnmounted } from 'vue';\nfunction useActivity(input) {\n  const label = ref(''), hits = ref(0);\n  watchEffect(() => { label.value = toValue(input); });\n  const record = () => hits.value++;\n  onMounted(() => window.addEventListener('demo-ping', record));\n  onUnmounted(() => window.removeEventListener('demo-ping', record));\n  return { label, hits };\n}\ncreateApp({\n  setup() {\n    const name = ref('Desk');\n    const activity = useActivity(() => name.value);\n    const ping = () => window.dispatchEvent(new Event('demo-ping'));\n    return { name, ...activity, ping };\n  },\n  template: '<input aria-label=\"Name\" v-model=\"name\"><button @click=\"ping\">Ping</button><p>{{ label }}: {{ hits }}</p>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import state, normalization, effects, and lifecycle APIs.",
          "2. Define the composable.",
          "3. Allocate label and hit refs.",
          "4. Read the input getter inside tracked work.",
          "5. Create a stable listener function.",
          "6. Register the listener after mount.",
          "7. Remove that same listener on unmount.",
          "8. Return refs in a plain object.",
          "9. Create the application.",
          "10. Enter setup while lifecycle ownership is active.",
          "11. Create the editable name.",
          "12. Pass a getter so input changes remain tracked.",
          "13. Expose a deterministic local event dispatcher.",
          "14. Expose refs and operations to the template.",
          "15. Render the name control, ping button, and activity summary.",
          "16. Mount the application.",
          "17. Output: Initially: input \"Desk\", button \"Ping\", paragraph \"Desk: 0\". Enter \"Lab\" and click Ping: paragraph becomes \"Lab: 1\"."
        ],
        "output": "Initially: input \"Desk\", button \"Ping\", paragraph \"Desk: 0\". Enter \"Lab\" and click Ping: paragraph becomes \"Lab: 1\"."
      }
    ],
    "keyPoints": [
      "Use the use naming convention.",
      "Call lifecycle composables during setup.",
      "Return a plain object of refs.",
      "Normalize reactive inputs inside tracked effects."
    ],
    "commonMistakes": [
      "Passing ref.value alone prevents tracking future changes.",
      "Moving refs to module scope unintentionally shares state.",
      "Registering lifecycle hooks after an asynchronous callback loses the active component owner."
    ],
    "links": [
      {
        "title": "Composables",
        "url": "https://vuejs.org/guide/reusability/composables.html",
        "kind": "article",
        "language": "English",
        "why": "Explains composables with official examples."
      }
    ]
  },
  {
    "topicId": "vue-api-state",
    "summary": "Represent request progress explicitly and accept only current results. Controlled fake requests make loading, failures, and stale response behavior repeatable.",
    "syntax": [
      {
        "title": "Vue single-file component: invalidate watched work",
        "language": "html",
        "code": "<script setup>\nimport { ref, watch } from 'vue'\nconst id = ref(1), result = ref('')\nwatch(id, async (value, old, onCleanup) => {\n  let current = true\n  onCleanup(() => { current = false })\n  const data = await Promise.resolve(String(value))\n  if (current) result.value = data\n}, { immediate: true })\n</script>\n<template>{{ result }}</template>",
        "parts": [
          {
            "part": "onCleanup",
            "meaning": "Registers invalidation before awaiting."
          },
          {
            "part": "if (current)",
            "meaning": "Prevents an invalidated result from updating state."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Visible request states",
        "points": [
          "Request state describes what the interface currently knows about an operation. Think of a parcel board showing waiting, delivered, or delivery failure.",
          "Use loading while waiting, error after a failure, empty after successful results contain nothing, and success when useful data arrives. These differ meaningfully.",
          "Keep data separate from status so a template can render clear messages. Decide whether refreshing preserves old data or clears it before requesting.",
          "Start work in onMounted for an initial load, or watch the relevant input for changing requests. Avoid starting requests repeatedly during template evaluation."
        ]
      },
      {
        "heading": "Asynchronous control",
        "points": [
          "An async function returns a promise, representing a future result. Await pauses that function while the browser can continue handling other work.",
          "It does not make lengthy synchronous computation harmless. Keep request orchestration separate from expensive processing that would still occupy the main thread.",
          "Use try and catch to translate failures into a visible error state. Clear an earlier error before another attempt so outdated failures disappear.",
          "For real fetch, check response.ok before reading successful data. HTTP failure statuses do not automatically reject fetch like a network failure does."
        ]
      },
      {
        "heading": "Stale results and disposal",
        "points": [
          "A stale response belongs to an older input or request. It can arrive last and incorrectly overwrite a newer selection without a guard.",
          "Increment a request sequence and capture its value before awaiting. Accept data, errors, and loading changes only when that captured sequence remains current.",
          "Invalidate outstanding work when the component unmounts. Watcher cleanup can mark its own request inactive before a replacement starts or the watcher stops.",
          "Ignoring a response prevents stale writes; it does not cancel the request. For real fetch, AbortController can signal cancellation through its signal option."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Use a sequence when the interface needs only the latest result and cancellation is unavailable. Use cancellation when the underlying API supports it.",
          "Register onWatcherCleanup synchronously before awaiting in Vue 3.5 or later. The callback's third onCleanup argument also supports invalidation cleanup for watched requests.",
          "Use controlled promises in examples instead of real servers or delays. Resolve the newer request first, then the older request, and inspect final text.",
          "The practical example also rejects a request, returns an empty array, and resolves work after unmount. These checks distinguish correct state handling from timing luck."
        ]
      }
    ],
    "terms": [
      {
        "term": "promise",
        "meaning": "An object representing eventual completion or failure."
      },
      {
        "term": "stale response",
        "meaning": "A result that no longer matches the active request."
      },
      {
        "term": "request sequence",
        "meaning": "An increasing number identifying the latest request."
      },
      {
        "term": "cancellation",
        "meaning": "A signal asking supported underlying work to stop."
      }
    ],
    "examples": [
      {
        "title": "Minimal: controlled initial request",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref, onMounted, onUnmounted } from 'vue';\nlet finish;\nconst fakeApi = () => new Promise(resolve => { finish = resolve; });\ncreateApp({\n  setup() {\n    const text = ref('Loading'); let active = true;\n    onUnmounted(() => { active = false; });\n    onMounted(async () => { const value = await fakeApi(); if (active) text.value = value; });\n    return { text, complete: () => finish('Ready') };\n  },\n  template: '<button @click=\"complete\">Complete</button><p>{{ text }}</p>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import Vue state and lifecycle APIs.",
          "2. Reserve the fake response resolver.",
          "3. Return a controlled promise instead of making a network request.",
          "4. Create the application.",
          "5. Enter setup.",
          "6. Initialize loading text and an activity guard.",
          "7. Invalidate writes on unmount.",
          "8. Start the request after mount and accept it only while active.",
          "9. Expose text and the response completion button handler.",
          "10. Render the control and current result.",
          "11. Mount the application.",
          "12. Output: Initially: button \"Complete\" and paragraph \"Loading\". Click Complete: paragraph becomes \"Ready\"."
        ],
        "output": "Initially: button \"Complete\" and paragraph \"Loading\". Click Complete: paragraph becomes \"Ready\"."
      },
      {
        "title": "Practical: states and out-of-order responses",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref, onUnmounted } from 'vue';\nconst pending = [];\nconst fakeApi = () => new Promise((resolve, reject) => pending.push({ resolve, reject }));\ncreateApp({\n  setup() {\n    const status = ref('Idle'), rows = ref([]); let sequence = 0;\n    onUnmounted(() => { sequence++; });\n    async function load() {\n      const ticket = ++sequence; status.value = 'Loading'; rows.value = [];\n      try {\n        const data = await fakeApi();\n        if (ticket !== sequence) return;\n        rows.value = data; status.value = data.length ? 'Success' : 'Empty';\n      } catch (error) { if (ticket === sequence) status.value = 'Error: ' + error.message; }\n    }\n    const newer = () => pending[1].resolve(['New']);\n    const older = () => pending[0].resolve(['Old']);\n    const fail = () => pending.at(-1).reject(new Error('Offline'));\n    const empty = () => pending.at(-1).resolve([]);\n    return { status, rows, load, newer, older, fail, empty };\n  },\n  template: '<button @click=\"load\">Load</button><button @click=\"newer\">Newer</button><button @click=\"older\">Older</button><button @click=\"fail\">Fail</button><button @click=\"empty\">Empty</button><p>{{ status }}|{{ rows.join(\",\") }}</p>'\n}).mount('#app');",
        "walkthrough": [
          "1. Import Vue APIs.",
          "2. Keep controlled pending requests in this example instance.",
          "3. Create a fake API exposing each promise resolver and rejecter.",
          "4. Create the application.",
          "5. Enter setup.",
          "6. Initialize status, rows, and the request sequence.",
          "7. Invalidate all outstanding tickets on unmount.",
          "8. Define the asynchronous load operation.",
          "9. Allocate a current ticket and reset visible request state.",
          "10. Begin handling success or failure.",
          "11. Await the next controlled request.",
          "12. Ignore data from an obsolete ticket.",
          "13. Accept current data and distinguish empty from success.",
          "14. Accept current errors only.",
          "15. Expose completion for the second request.",
          "16. Expose completion for the first request.",
          "17. Expose rejection of the latest request.",
          "18. Expose an empty latest response.",
          "19. Expose state and controls.",
          "20. Render controls and the exact state summary.",
          "21. Mount the application.",
          "22. Output: Initially: buttons \"Load\", \"Newer\", \"Older\", \"Fail\", \"Empty\" and paragraph \"Idle|\". Click Load twice: \"Loading|\". Click Newer: \"Success|New\". Click Older: remains \"Success|New\". Click Load then Fail: \"Error: Offline|\". Click Load then Empty: \"Empty|\"."
        ],
        "output": "Initially: buttons \"Load\", \"Newer\", \"Older\", \"Fail\", \"Empty\" and paragraph \"Idle|\". Click Load twice: \"Loading|\". Click Newer: \"Success|New\". Click Older: remains \"Success|New\". Click Load then Fail: \"Error: Offline|\". Click Load then Empty: \"Empty|\"."
      }
    ],
    "keyPoints": [
      "Distinguish loading, error, empty, and success.",
      "Check HTTP status for real fetch.",
      "Guard every asynchronous state write.",
      "Invalidate work when its owner unmounts.",
      "Ignoring a result does not cancel transport."
    ],
    "commonMistakes": [
      "Clearing loading from an old request misrepresents current progress.",
      "Handling only network rejection treats HTTP errors as success.",
      "Accepting the last arrival can display an older selection."
    ],
    "links": [
      {
        "title": "Watchers",
        "url": "https://vuejs.org/guide/essentials/watchers.html",
        "kind": "article",
        "language": "English",
        "why": "Explains watchers with official examples."
      }
    ]
  },
  {
    "topicId": "vue-router",
    "summary": "Vue Router connects locations to components without full page reloads. Parameters and navigation guards coordinate changes within a Vue application.",
    "syntax": [
      {
        "title": "Vue single-file component: route parameter watcher",
        "language": "html",
        "code": "<script setup>\nimport { ref, watch } from 'vue'\nimport { useRoute, useRouter } from 'vue-router'\nconst route = useRoute(), router = useRouter()\nconst person = ref('')\nwatch(() => route.params.id, id => { person.value = String(id) }, { immediate: true })\n</script>\n<template><button @click=\"router.push({ name: 'person', params: { id: '2' } })\">{{ person }}</button></template>",
        "parts": [
          {
            "part": "useRoute()",
            "meaning": "Reads reactive current route information."
          },
          {
            "part": "() => route.params.id",
            "meaning": "Watches the parameter when a component is reused."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Routes and history",
        "points": [
          "A route maps a location to a component. Like a building directory, it tells the interface which room to show for an address.",
          "createRouter receives route records and a history implementation. Install the router before mounting, then RouterView displays the component matched by the current location.",
          "RouterLink creates navigation links. createWebHistory uses ordinary paths; createWebHashHistory keeps the route after a hash, which the server does not receive.",
          "Memory history keeps locations in memory and needs explicit initial navigation. The examples use it for deterministic tests without changing the browser address."
        ]
      },
      {
        "heading": "Parameters and navigation",
        "points": [
          "A dynamic segment such as /people/:id supplies route.params.id. Query values such as ?tab=notes belong to route.query and usually represent optional view settings.",
          "A named route provides a stable identifier for navigation. router.push({ name: 'person', params: { id: '2' } }) constructs its location.",
          "Inside setup, useRoute returns reactive route information and useRouter returns navigation operations. Watch the relevant parameter rather than the entire route object.",
          "Changing only a parameter can reuse the existing component. Its mount hook does not run again, so watch that parameter to refresh associated data."
        ]
      },
      {
        "heading": "Guards and metadata",
        "points": [
          "A navigation guard runs before a navigation completes. Return false to cancel, a location to redirect, or nothing to allow the intended destination.",
          "Route meta stores custom record information, such as requiresLogin. A guard can read that flag and choose a destination using current application state.",
          "Keep redirect conditions specific so a login route does not redirect back to itself. Await navigation when later behavior depends on the confirmed location.",
          "Frontend guards improve user experience only. Server authorization must still check every protected operation because users control the browser and its JavaScript."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Choose routing when destinations should be linkable or support navigation history. Keep temporary interface toggles local when they do not represent meaningful locations.",
          "Use web history when the host can return the SPA entry for direct deep links. Without that fallback, refreshing a nested path may fail.",
          "Use hash history when host fallback configuration is unavailable and hash addresses are acceptable. Use memory history for isolated tests with explicit initial navigation.",
          "This batch validates stable Router 4.6.5 against Vue 3.5.47. Router's newer stable major also supports Vue 3; compatibility follows verified peers, not matching numbers."
        ]
      }
    ],
    "terms": [
      {
        "term": "route",
        "meaning": "A mapping from a location to a displayed component."
      },
      {
        "term": "parameter",
        "meaning": "A value captured from a dynamic path segment."
      },
      {
        "term": "guard",
        "meaning": "A function that permits, redirects, or cancels navigation."
      },
      {
        "term": "history mode",
        "meaning": "How route locations are stored and represented."
      },
      {
        "term": "meta",
        "meaning": "Custom information attached to route records."
      }
    ],
    "examples": [
      {
        "title": "Minimal: link and route outlet",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp } from 'vue';\nimport { createRouter, createMemoryHistory } from 'vue-router';\nconst router = createRouter({ history: createMemoryHistory(), routes: [\n  { path: '/', component: { template: '<p>Home</p>' } },\n  { path: '/help', component: { template: '<p>Help page</p>' } }\n] });\nawait router.push('/');\nawait router.isReady();\ncreateApp({ template: '<RouterLink to=\"/help\">Help</RouterLink><RouterView/>' }).use(router).mount('#app');",
        "walkthrough": [
          "1. Import application creation.",
          "2. Import router creation and memory history.",
          "3. Create the router with deterministic history.",
          "4. Map the home path.",
          "5. Map the help path.",
          "6. Perform explicit initial navigation.",
          "7. Wait until initial navigation is ready.",
          "8. Install the router and mount a link with its outlet.",
          "9. Output: Initially: link \"Help\" and paragraph \"Home\". Click Help: paragraph becomes \"Help page\" and the memory route is /help."
        ],
        "output": "Initially: link \"Help\" and paragraph \"Home\". Click Help: paragraph becomes \"Help page\" and the memory route is /help."
      },
      {
        "title": "Practical: reused parameter and guarded navigation",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref, watch } from 'vue';\nimport { createRouter, createMemoryHistory, useRoute, useRouter } from 'vue-router';\nconst Person = {\n  setup() {\n    const route = useRoute(), router = useRouter(), id = ref('');\n    watch(() => route.params.id, value => { id.value = value; }, { immediate: true });\n    return { id, route, next: () => router.push({ name: 'person', params: { id: '2' }, query: { tab: 'notes' } }) };\n  },\n  template: '<p>Person {{ id }} / {{ route.query.tab || \"overview\" }}</p><button @click=\"next\">Next</button>'\n};\nconst router = createRouter({ history: createMemoryHistory(), routes: [\n  { path: '/people/:id', name: 'person', component: Person },\n  { path: '/private', meta: { requiresLogin: true }, component: { template: '<p>Private</p>' } },\n  { path: '/login', component: { template: '<p>Login</p>' } },\n  { path: '/blocked', component: { template: '<p>Blocked</p>' } }\n] });\nrouter.beforeEach(to => { if (to.path === '/blocked') return false; if (to.meta.requiresLogin) return '/login'; });\nawait router.push('/people/1');\nawait router.isReady();\ncreateApp({ template: '<RouterLink to=\"/private\">Private</RouterLink> <RouterLink to=\"/blocked\">Blocked</RouterLink><RouterView/>' }).use(router).mount('#app');",
        "walkthrough": [
          "1. Import application creation, refs, and watchers.",
          "2. Import router construction and setup helpers.",
          "3. Define the route component.",
          "4. Enter component setup.",
          "5. Read reactive route information and navigation operations.",
          "6. Update the local id when the reused route parameter changes.",
          "7. Expose route data and named programmatic navigation.",
          "8. Render the person and next button.",
          "9. Create router records.",
          "10. Declare the named person route.",
          "11. Mark the private destination with metadata.",
          "12. Declare the redirect destination.",
          "13. Declare the cancelled destination.",
          "14. Cancel blocked navigation and redirect protected navigation.",
          "15. Select the initial person.",
          "16. Wait for router readiness.",
          "17. Install the router and render links with the active route.",
          "18. Output: Initially: links \"Private\", \"Blocked\", paragraph \"Person 1 / overview\", button \"Next\". Click Next: \"Person 2 / notes\", route /people/2?tab=notes. Click Blocked: unchanged. Click Private: paragraph \"Login\", route /login; Next disappears."
        ],
        "output": "Initially: links \"Private\", \"Blocked\", paragraph \"Person 1 / overview\", button \"Next\". Click Next: \"Person 2 / notes\", route /people/2?tab=notes. Click Blocked: unchanged. Click Private: paragraph \"Login\", route /login; Next disappears."
      }
    ],
    "keyPoints": [
      "Install the router before mounting.",
      "Watch parameters in reused components.",
      "Named routes avoid repeating path construction.",
      "Web history needs host fallback.",
      "Guards cannot enforce server authorization."
    ],
    "commonMistakes": [
      "Fetching only on mount misses parameter changes in reused components.",
      "Supplying params alongside a literal path does not build that path.",
      "Relying on frontend guards leaves server operations unprotected."
    ],
    "links": [
      {
        "title": "Getting Started",
        "url": "https://router.vuejs.org/guide/",
        "kind": "article",
        "language": "English",
        "why": "Explains getting started with official examples."
      }
    ]
  },
  {
    "topicId": "vue-pinia",
    "summary": "Pinia gives related components shared reactive state and named operations. Keep state local unless multiple consumers need the same owned data.",
    "syntax": [
      {
        "title": "Vue single-file component: setup store",
        "language": "html",
        "code": "<script setup>\nimport { ref, computed } from 'vue'\nimport { defineStore, storeToRefs } from 'pinia'\nconst useCountStore = defineStore('count', () => {\n  const count = ref(0), double = computed(() => count.value * 2)\n  function increment() { count.value++ }\n  return { count, double, increment }\n})\nconst store = useCountStore()\nconst { count, double } = storeToRefs(store)\n</script>\n<template><button @click=\"store.increment()\">{{ count }} / {{ double }}</button></template>",
        "parts": [
          {
            "part": "storeToRefs(store)",
            "meaning": "Preserves tracking when extracting state and getters."
          },
          {
            "part": "defineStore('count'",
            "meaning": "Creates a definition with a unique store id."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Creating a shared owner",
        "points": [
          "A store owns state that several components intentionally share. Think of a common noticeboard: everyone reads the same information instead of separate copies.",
          "Install createPinia() on the application before mounting. defineStore creates a store definition with a unique id, and calling its use function obtains an instance.",
          "Within one Pinia instance, consumers using the same definition receive the same store. Tests create fresh Pinia instances to prevent state leaking between runs.",
          "This batch uses Pinia 4.1.0 with Vue 3.5.47. Its verified Vue peer range is ^3.5.11; install the required @vue/devtools-api peer too."
        ]
      },
      {
        "heading": "State, getters, and actions",
        "points": [
          "An Option store describes state with a factory, getters for derived values, and actions for operations. The factory creates the initial state object.",
          "An action is a named function that can update state. Ordinary Option store methods use this to access the store, so avoid arrow methods there.",
          "An async action can await work and then update state. Handle failures and request ordering deliberately; moving requests into a store does not solve races.",
          "A Setup store instead returns refs, computed values, and functions. These correspond to state, getters, and actions while using familiar Composition API building blocks."
        ]
      },
      {
        "heading": "Reading reactive values",
        "points": [
          "Read store.count directly to retain reactive tracking in templates and effects. Pinia wraps its store so consumers usually do not write store.count.value.",
          "Directly destructuring a primitive store property captures its current value and loses future updates. Use storeToRefs to obtain connected state and getter refs.",
          "Actions remain bound to their store and can be destructured directly. storeToRefs skips methods because they are operations rather than reactive state values.",
          "Return all state from a Setup store so Pinia can track it. Keep unrelated local interface details outside the store unless shared ownership is necessary."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Use component refs for a private input draft. Use props and events for nearby parent-child coordination, and composables for reusable behavior with clear ownership.",
          "Choose a store when distant consumers must read and change the same domain state. Give actions meaningful names so callers express intent consistently.",
          "Remote API data still has loading, error, and freshness concerns. Pinia can hold it, but it does not automatically provide caching or request lifecycle policies.",
          "Store values are not automatically persisted across reloads or synchronized across tabs. Add those behaviors explicitly only when required, and test their ownership rules."
        ]
      }
    ],
    "terms": [
      {
        "term": "store",
        "meaning": "An owner of intentionally shared state and operations."
      },
      {
        "term": "getter",
        "meaning": "A store value derived from other state."
      },
      {
        "term": "action",
        "meaning": "A named operation that can update store state."
      },
      {
        "term": "storeToRefs",
        "meaning": "A helper exposing connected refs for store state and getters."
      }
    ],
    "examples": [
      {
        "title": "Minimal: Option store counter",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp } from 'vue';\nimport { createPinia, defineStore } from 'pinia';\nconst useCounter = defineStore('counter', {\n  state: () => ({ count: 0 }),\n  getters: { double: state => state.count * 2 },\n  actions: { increment() { this.count++; } }\n});\ncreateApp({\n  setup() { const store = useCounter(); return { store }; },\n  template: '<button @click=\"store.increment()\">Add</button><p>{{ store.count }} / {{ store.double }}</p>'\n}).use(createPinia()).mount('#app');",
        "walkthrough": [
          "1. Import application creation.",
          "2. Import Pinia creation and store definition.",
          "3. Define a uniquely identified Option store.",
          "4. Create initial state with a factory.",
          "5. Derive double from count.",
          "6. Define an action using the bound store.",
          "7. Create the application.",
          "8. Obtain the installed store in setup and expose it.",
          "9. Render reactive state and the action control.",
          "10. Install a fresh Pinia and mount.",
          "11. Output: Initially: button \"Add\" and paragraph \"0 / 0\". Click Add: paragraph becomes \"1 / 2\"."
        ],
        "output": "Initially: button \"Add\" and paragraph \"0 / 0\". Click Add: paragraph becomes \"1 / 2\"."
      },
      {
        "title": "Practical: two consumers and asynchronous action",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, ref, computed } from 'vue';\nimport { createPinia, defineStore, storeToRefs } from 'pinia';\nconst useBasket = defineStore('basket', () => {\n  const count = ref(0), total = computed(() => count.value * 5);\n  async function add() { const amount = await Promise.resolve(1); count.value += amount; }\n  return { count, total, add };\n});\nconst BasketSummary = {\n  setup() { const { count, total } = storeToRefs(useBasket()); return { count, total }; },\n  template: '<p>Summary: {{ count }} / {{ total }}</p>'\n};\ncreateApp({\n  components: { BasketSummary },\n  setup() { const store = useBasket(); const { count } = storeToRefs(store); return { count, add: store.add }; },\n  template: '<button @click=\"add\">Add item</button><p>Editor: {{ count }}</p><BasketSummary/>'\n}).use(createPinia()).mount('#app');",
        "walkthrough": [
          "1. Import Vue state and computed APIs.",
          "2. Import Pinia store and ref helpers.",
          "3. Define the uniquely identified Setup store.",
          "4. Create shared count and derived total.",
          "5. Define a deterministic asynchronous increment action.",
          "6. Return all state, getters, and actions.",
          "7. Define a second store consumer.",
          "8. Extract connected refs during setup.",
          "9. Render the shared summary.",
          "10. Create the root application.",
          "11. Register the summary component.",
          "12. Obtain the same store, extract a connected ref, and expose its bound action.",
          "13. Render the editor and summary together.",
          "14. Install a fresh Pinia and mount.",
          "15. Output: Initially: button \"Add item\", paragraphs \"Editor: 0\" and \"Summary: 0 / 0\". Click Add item: paragraphs become \"Editor: 1\" and \"Summary: 1 / 5\"."
        ],
        "output": "Initially: button \"Add item\", paragraphs \"Editor: 0\" and \"Summary: 0 / 0\". Click Add item: paragraphs become \"Editor: 1\" and \"Summary: 1 / 5\"."
      }
    ],
    "keyPoints": [
      "Use unique store ids.",
      "Install one Pinia instance per application.",
      "Use storeToRefs when destructuring reactive values.",
      "Actions may be asynchronous.",
      "Persistence requires an explicit implementation."
    ],
    "commonMistakes": [
      "Destructuring state directly freezes a primitive snapshot.",
      "Reusing a Pinia instance between tests leaks prior state.",
      "Assuming persistence loses data after reload."
    ],
    "links": [
      {
        "title": "Defining a Store",
        "url": "https://pinia.vuejs.org/core-concepts/",
        "kind": "article",
        "language": "English",
        "why": "Explains defining a store with official examples."
      }
    ]
  },
  {
    "topicId": "vue-options-api",
    "summary": "Options API groups component behavior into named options. It remains supported alongside Composition API.",
    "syntax": [
      {
        "title": "Vue single-file component: Composition API counterpart",
        "language": "html",
        "code": "<script setup>\nimport { ref, computed, watch } from 'vue';\nconst count = ref(0);\nconst doubled = computed(() => count.value * 2);\nfunction increment() { count.value++; }\nwatch(count, () => {});\n</script>\n<template><button @click=\"increment\">{{ doubled }}</button></template>",
        "parts": [
          {
            "part": "ref(0)",
            "meaning": "Replaces a numeric property returned by data()."
          },
          {
            "part": "function increment()",
            "meaning": "Replaces a regular method without using this."
          },
          {
            "part": "watch(count, () => {});",
            "meaning": "Registers a watcher; supply its side effect when needed."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Read the existing component",
        "points": [
          "Options API remains supported in Vue 3. Its named groups resemble labeled drawers, with data storing values and methods storing actions.",
          "data() returns fresh state for each component instance, meaning one mounted copy. Read this.count as that instance's reactive count.",
          "computed contains derived getters, while watch contains reactions to changes. The example doubles count and separately updates its status after increments."
        ]
      },
      {
        "heading": "Map familiar behavior",
        "points": [
          "Regular methods receive the component as this. Arrow methods capture surrounding this instead, so accessing this.count can fail or target something else.",
          "In Composition API, data becomes refs, methods become functions, computed uses computed(), and watchers use watch(). Group related logic together.",
          "mounted and unmounted map to onMounted and onUnmounted. The example installs a reset listener, then removes that listener during component teardown."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Maintain the surrounding component's style when making small changes. Prefer script setup for new components when related behavior benefits from composables.",
          "In executable Composition examples, setup() runs per instance and returns template bindings. Script setup exposes top-level bindings automatically through compilation."
        ]
      }
    ],
    "terms": [
      {
        "term": "Options API",
        "meaning": "Component behavior organized under named object options."
      },
      {
        "term": "Component instance",
        "meaning": "One live copy of a component."
      },
      {
        "term": "this",
        "meaning": "The component instance inside Vue-bound regular option methods."
      }
    ],
    "examples": [
      {
        "title": "Read and reset an Options API counter",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp } from 'vue';\ncreateApp({\n  data() { return { count: 0, status: 'Ready' }; },\n  methods: { increment() { this.count++; }, reset() { this.count = 0; } },\n  computed: { doubled() { return this.count * 2; } },\n  watch: { count() { this.status = 'Changed'; } },\n  mounted() { window.addEventListener('reset-counter', this.reset); },\n  unmounted() { window.removeEventListener('reset-counter', this.reset); },\n  template: `<button @click=\"increment\">Add</button><p>{{ count }} / {{ doubled }} / {{ status }}</p>`\n}).mount('#app');",
        "walkthrough": [
          "1. Import the application factory.",
          "2. Create the Options API root component.",
          "3. Create independent count and status state.",
          "4. Define regular methods using component this.",
          "5. Derive the doubled count.",
          "6. Update status when count changes.",
          "7. Register the reset listener after mount.",
          "8. Remove the same listener during teardown.",
          "9. Render the action and state.",
          "10. Mount into the supplied fixture.",
          "11. Initially: Add; 0 / 0 / Ready. Click Add: Add; 1 / 2 / Changed. Dispatch reset-counter on window: Add; 0 / 0 / Changed."
        ],
        "output": "Initially: Add; 0 / 0 / Ready. Click Add: Add; 1 / 2 / Changed. Dispatch reset-counter on window: Add; 0 / 0 / Changed."
      }
    ],
    "keyPoints": [
      "Options API is supported, not deprecated.",
      "Regular option methods use component this.",
      "Both styles share the same reactivity system.",
      "Remove external listeners during teardown."
    ],
    "commonMistakes": [
      "Using an arrow method loses Vue-bound this and can break state access.",
      "Copying data into module scope accidentally shares state across component instances.",
      "Forgetting listener removal leaves external work active after unmount."
    ],
    "links": [
      {
        "title": "Vue API styles",
        "url": "https://vuejs.org/guide/introduction.html#api-styles",
        "kind": "article",
        "language": "English",
        "why": "Compares supported component authoring styles."
      }
    ]
  },
  {
    "topicId": "vue-provide-inject",
    "summary": "Provide and inject pass dependencies from an ancestor to descendants. Reactive values can remain controlled by their provider.",
    "syntax": [
      {
        "title": "Vue single-file component: provide a controlled dependency",
        "language": "html",
        "code": "<script setup>\nimport { provide, readonly, ref } from 'vue';\nconst count = ref(0);\nfunction increment() { count.value++; }\nprovide('counter', { count: readonly(count), increment });\n</script>\n<template><slot /></template>",
        "parts": [
          {
            "part": "readonly(count)",
            "meaning": "Exposes a ref whose value consumers cannot directly assign."
          },
          {
            "part": "provide('counter', { count: readonly(count), increment })",
            "meaning": "Makes state and its update function available to descendants."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Resolve dependencies",
        "points": [
          "A dependency is a value or capability another component needs. Provide and inject resemble a shared noticeboard accessed without repeated handoffs.",
          "Prop drilling means forwarding props through components that only relay them. An ancestor calls provide during setup; descendants call inject during setup.",
          "The closest ancestor providing the requested key wins. A provider serves descendants, so injecting within that same component does not read its provision."
        ]
      },
      {
        "heading": "Preserve ownership",
        "points": [
          "Symbol keys are unique identifiers that avoid accidental naming collisions. Provider and consumer must import or otherwise share the same Symbol value.",
          "Injected refs remain refs in JavaScript. Provide the ref itself, because passing count.value supplies the current primitive without its reactive connection.",
          "Keep mutation functions beside provider state. Expose readonly refs and named update functions so consumers request changes through a clear shared contract."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Use props for direct component inputs, injection for dependencies needed deep within one subtree, and Pinia for broader shared application state.",
          "Supply inject(key, fallback) when missing provision is acceptable. Choose an explicit failure for required dependencies rather than silently inventing usable state."
        ]
      }
    ],
    "terms": [
      {
        "term": "Prop drilling",
        "meaning": "Forwarding values through intermediate components that do not need them."
      },
      {
        "term": "Provider",
        "meaning": "An ancestor that supplies a dependency."
      },
      {
        "term": "Symbol key",
        "meaning": "A unique value shared to identify one dependency."
      }
    ],
    "examples": [
      {
        "title": "Increment through a deep consumer",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, inject, provide, readonly, ref } from 'vue';\nconst counterKey = Symbol('counter');\nconst Consumer = {\n  setup() {\n    const { count, increment } = inject(counterKey);\n    const label = inject('label', 'Count');\n    return { count, increment, label };\n  },\n  template: `<button @click=\"increment\">{{ label }}: {{ count }}</button>`\n};\nconst Bridge = { components: { Consumer }, template: '<Consumer />' };\ncreateApp({\n  components: { Bridge },\n  setup() {\n    const count = ref(0);\n    const increment = () => count.value++;\n    provide(counterKey, { count: readonly(count), increment });\n    return {};\n  },\n  template: '<Bridge />'\n}).mount('#app');",
        "walkthrough": [
          "1. Import dependency and reactivity APIs.",
          "2. Share one unique dependency key.",
          "3. Declare the dependency consumer.",
          "4. Resolve dependencies during component setup.",
          "5. Retrieve the readonly ref and update function.",
          "6. Use a default when no label is provided.",
          "7. Expose top-level template bindings.",
          "8. Read the unwrapped ref and request updates.",
          "9. Render the consumer without forwarding props.",
          "10. Create the provider component.",
          "11. Register the intermediate component.",
          "12. Create state for this provider instance.",
          "13. Store the shared count.",
          "14. Keep the mutation beside its state.",
          "15. Supply readonly state and its update function.",
          "16. Expose no provider state to its own template.",
          "17. Render the descendant subtree.",
          "18. Mount the complete component tree.",
          "19. Initially: Count: 0. Click Count: 0 once: Count: 1."
        ],
        "output": "Initially: Count: 0. Click Count: 0 once: Count: 1."
      }
    ],
    "keyPoints": [
      "The nearest ancestor provider wins.",
      "Pass refs, not snapshots of their values.",
      "Share the exact same Symbol key.",
      "Keep mutations near the provider."
    ],
    "commonMistakes": [
      "Creating a new Symbol in the consumer prevents a key match.",
      "Providing count.value disconnects primitive updates from consumers.",
      "Mutating injected readonly state fails to update provider state."
    ],
    "links": [
      {
        "title": "Provide and inject",
        "url": "https://vuejs.org/guide/components/provide-inject.html",
        "kind": "article",
        "language": "English",
        "why": "Explains dependency lookup, defaults, Symbols and reactive ownership."
      }
    ]
  },
  {
    "topicId": "vue-template-refs",
    "summary": "Template refs let component code access rendered elements. Wait for rendering before using an element that was just created.",
    "syntax": [
      {
        "title": "Vue single-file component: focus after conditional rendering",
        "language": "html",
        "code": "<script setup>\nimport { ref, useTemplateRef, nextTick } from 'vue';\nconst shown = ref(false);\nconst field = useTemplateRef('field');\nasync function open() { shown.value = true; await nextTick(); field.value?.focus(); }\n</script>\n<template><button @click=\"open\">Open</button><input v-if=\"shown\" ref=\"field\" /></template>",
        "parts": [
          {
            "part": "useTemplateRef('field')",
            "meaning": "Connects to the matching template ref attribute in Vue 3.5 and later."
          },
          {
            "part": "await nextTick()",
            "meaning": "Waits for pending Vue DOM updates before accessing the new element."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Understand the handle",
        "points": [
          "A template ref is a handle to a rendered element, like a claim ticket pointing to one specific item after delivery.",
          "useTemplateRef arrived in Vue 3.5 and works in the verified release. Its string key matches the template's ref attribute exactly.",
          "Before mount, its value is null because no element exists. Conditional removal with v-if returns that handle to null after rendering updates."
        ]
      },
      {
        "heading": "Wait for the element",
        "points": [
          "Set shown first, then await nextTick before focusing the input. nextTick waits for Vue's pending DOM update, not unrelated asynchronous operations.",
          "ref(null) remains valid and supports older Vue versions. Match its variable name to ref=\"field\" and return field from ordinary setup().",
          "Ordinary setup() returns bindings used by its template. useTemplateRef connects through its registered key; script setup needs no explicit return object."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Use refs for focus, selection, or element measurement. Prefer class, style, text, and visibility bindings when reactive state can describe the result.",
          "Refs collected inside v-for do not guarantee source-array order. Associate elements with stable identifiers instead of relying on matching array positions."
        ]
      }
    ],
    "terms": [
      {
        "term": "Template ref",
        "meaning": "A reactive handle to a rendered element or component."
      },
      {
        "term": "nextTick",
        "meaning": "A promise that completes after pending Vue DOM updates."
      },
      {
        "term": "Null",
        "meaning": "The absence of an available element."
      }
    ],
    "examples": [
      {
        "title": "Show, focus and remove an input",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, nextTick, ref, useTemplateRef } from 'vue';\ncreateApp({\n  setup() {\n    const shown = ref(false);\n    const field = useTemplateRef('field');\n    async function open() {\n      shown.value = true;\n      await nextTick();\n      field.value?.focus();\n    }\n    return { shown, open };\n  },\n  template: `<button @click=\"open\">Open</button><button @click=\"shown = false\">Hide</button><input v-if=\"shown\" ref=\"field\" aria-label=\"Name\" placeholder=\"Name\">`\n}).mount('#app');",
        "walkthrough": [
          "1. Import rendering and ref helpers.",
          "2. Create the root component.",
          "3. Initialize reactive values per component instance.",
          "4. Initially omit the input.",
          "5. Connect the field handle to its template key.",
          "6. Define the focus action.",
          "7. Request creation of the input.",
          "8. Wait until Vue creates the element.",
          "9. Focus only when the handle exists.",
          "10. Expose visibility and the action to the template.",
          "11. Render controls and the conditional named input.",
          "12. Mount the component.",
          "13. Initially: Open; Hide, with no input. Click Open: Open; Hide, plus an empty Name input showing placeholder Name and receiving focus. Click Hide: Open; Hide, with no input."
        ],
        "output": "Initially: Open; Hide, with no input. Click Open: Open; Hide, plus an empty Name input showing placeholder Name and receiving focus. Click Hide: Open; Hide, with no input."
      }
    ],
    "keyPoints": [
      "Refs are unavailable before mount.",
      "Conditional removal clears the ref.",
      "Await nextTick before focusing newly rendered inputs.",
      "v-for ref order is not guaranteed."
    ],
    "commonMistakes": [
      "Calling focus before rendering finds a null ref and can throw.",
      "Changing textContent directly can conflict with later Vue rendering.",
      "Assuming v-for ref positions match source positions can target the wrong element."
    ],
    "links": [
      {
        "title": "Template refs",
        "url": "https://vuejs.org/guide/essentials/template-refs.html",
        "kind": "article",
        "language": "English",
        "why": "Documents availability, useTemplateRef and list-ref ordering."
      }
    ]
  },
  {
    "topicId": "vue-styling",
    "summary": "Single-file components can combine global and scoped CSS. Class bindings select styles from reactive component state.",
    "syntax": [
      {
        "title": "Vue single-file component: scoped class styling",
        "language": "html",
        "code": "<script setup>\nimport { ref } from 'vue';\nconst active = ref(false);\n</script>\n<template><button class=\"badge\" :class=\"{ active }\" @click=\"active = !active\">{{ active ? 'On' : 'Off' }}</button></template>\n<style scoped>\n.badge { color: rgb(0, 0, 0); }\n.active { color: rgb(255, 0, 0); }\n</style>",
        "parts": [
          {
            "part": "scoped",
            "meaning": "Requests compiler-generated selector and element attributes."
          },
          {
            "part": ":class=\"{ active }\"",
            "meaning": "Includes the active class when active is true."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Understand style scope",
        "points": [
          "An ordinary SFC style block contributes global CSS. Adding scoped asks Vue's compiler to restrict selectors using generated attributes on component elements.",
          "Think of those attributes as matching labels on boxes and rules. A compiled .badge selector matches the component's labeled button in this example.",
          "This is attribute scoping, not Shadow DOM, the browser's separate DOM-tree mechanism. Inherited properties such as font and color can still cross boundaries."
        ]
      },
      {
        "heading": "Recognize intentional reach",
        "points": [
          "A child component's root can receive both parent and child scoped styles. This supports parent layout control without styling every child descendant.",
          ":deep(.label) deliberately reaches matching descendants inside child components. :slotted(.label) targets matching slot content supplied by a parent to the receiving component.",
          "A separate unscoped style block or :global(.utility) creates global rules. Use deliberate names because unrelated components can match those global selectors."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Prefer scoped rules for component details and global rules for shared foundations. Scope does not guarantee complete isolation from inheritance or other styles.",
          "Bind classes to reactive state instead of editing element styles manually. The runnable example toggles active and uses explicit fixture CSS for visibility."
        ]
      }
    ],
    "terms": [
      {
        "term": "Scoped CSS",
        "meaning": "CSS transformed to match component attributes."
      },
      {
        "term": "Inheritance",
        "meaning": "Some CSS values pass from ancestors to descendants."
      },
      {
        "term": "Deep selector",
        "meaning": "A scoped-style escape that targets matching descendant content."
      }
    ],
    "examples": [
      {
        "title": "Toggle a styled state",
        "environment": "browser",
        "language": "javascript",
        "html": "<style>.badge { color: rgb(0, 0, 0); }.badge.active { color: rgb(255, 0, 0); }</style><div id=\"app\"></div>",
        "code": "import { createApp, ref } from 'vue';\ncreateApp({\n  setup() {\n    const active = ref(false);\n    return { active };\n  },\n  template: `<button class=\"badge\" :class=\"{ active }\" @click=\"active = !active\">{{ active ? 'On' : 'Off' }}</button>`\n}).mount('#app');",
        "walkthrough": [
          "1. Import application and state helpers.",
          "2. Create the root component.",
          "3. Initialize state for this instance.",
          "4. Start with the inactive appearance.",
          "5. Expose active to the template.",
          "6. Bind class and text to the same state.",
          "7. Mount using the complete HTML and CSS fixture.",
          "8. Initially: Off, with black text. Click Off: On, with red text. Click On: Off, with black text."
        ],
        "output": "Initially: Off, with black text. Click Off: On, with red text. Click On: Off, with black text."
      }
    ],
    "keyPoints": [
      "Unscoped SFC styles are global.",
      "Scoped CSS uses generated attributes.",
      "Parent scoped rules can affect child roots.",
      "Class bindings express state-driven styling."
    ],
    "commonMistakes": [
      "Treating scoped CSS as Shadow DOM overestimates isolation.",
      "Using :deep broadly can unexpectedly style child implementation details.",
      "Adding generic global selectors can alter unrelated components."
    ],
    "links": [
      {
        "title": "SFC CSS features",
        "url": "https://vuejs.org/api/sfc-css-features.html",
        "kind": "article",
        "language": "English",
        "why": "Shows scoped transformation, child roots and selector escapes."
      }
    ]
  },
  {
    "topicId": "vue-typescript",
    "summary": "TypeScript describes component values and contracts during development. Vue tooling also checks template expressions against those types.",
    "syntax": [
      {
        "title": "Vue single-file component: typed props, events and DOM refs",
        "language": "html",
        "code": "<script setup lang=\"ts\">\nimport { ref } from 'vue';\nconst { label = 'Count' } = defineProps<{ label?: string }>();\nconst emit = defineEmits<{ change: [value: number] }>();\nconst count = ref(0);\nconst input = ref<HTMLInputElement | null>(null);\nfunction increment() { count.value++; emit('change', count.value); input.value?.focus(); }\n</script>\n<template><input ref=\"input\" :aria-label=\"label\"><button @click=\"increment\">{{ label }}: {{ count }}</button></template>",
        "parts": [
          {
            "part": "lang=\"ts\"",
            "meaning": "Enables TypeScript in this compiled script setup block."
          },
          {
            "part": "defineEmits<{ change: [value: number] }>()",
            "meaning": "Checks the event name and numeric payload during development."
          },
          {
            "part": "ref<HTMLInputElement | null>(null)",
            "meaning": "Allows an input element after mount and null when unavailable."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Describe component contracts",
        "points": [
          "Use script setup lang=\"ts\" in an SFC to enable TypeScript. Treat types like labels on containers that help detect mismatched contents.",
          "ref(0) infers a numeric value, so assigning text is a type error. Use explicit unions when multiple value types are intentional.",
          "defineProps describes component inputs; defineEmits describes event names and payloads. These compiler macros belong inside script setup, without runtime imports."
        ]
      },
      {
        "heading": "Check rendering safely",
        "points": [
          "A DOM ref needs a nullable type because its element may not exist. Optional chaining checks availability before calling the element's focus method.",
          "In Vue 3.5+, destructured defineProps bindings remain reactive within the compiled block. Ordinary reactive-object destructuring does not receive that special compiler transformation.",
          "Type-only declarations disappear from emitted JavaScript. Vue may generate basic runtime prop checks from supported declarations, but external input needs separate runtime validation."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Prefer inference for obvious local values and explicit types for component boundaries. Keep generic parameters simple enough to understand without additional type machinery.",
          "Run vue-tsc for SFC script and template checking. JavaScript transpilation alone cannot establish type correctness; ordinary setup() returns bindings in the executable example."
        ]
      }
    ],
    "terms": [
      {
        "term": "Inference",
        "meaning": "The type checker deduces a type from a value."
      },
      {
        "term": "Nullable type",
        "meaning": "A type that explicitly permits null."
      },
      {
        "term": "vue-tsc",
        "meaning": "Vue-aware type checker for scripts and templates."
      }
    ],
    "examples": [
      {
        "title": "Increment a typed counter",
        "environment": "browser",
        "language": "typescript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, defineComponent, ref } from 'vue';\nconst Counter = defineComponent({\n  props: { label: { type: String, default: 'Count' } },\n  setup() {\n    const count = ref(0);\n    const input = ref<HTMLInputElement | null>(null);\n    function increment(): void { count.value++; input.value?.focus(); }\n    return { count, input, increment };\n  },\n  template: `<input ref=\"input\" :aria-label=\"label\"><button @click=\"increment\">{{ label }}: {{ count }}</button>`\n});\ncreateApp(Counter, { label: 'Total' }).mount('#app');",
        "walkthrough": [
          "1. Import typed component and state APIs.",
          "2. Enable type inference for an ordinary component definition.",
          "3. Declare a runtime string prop and default.",
          "4. Initialize the component instance.",
          "5. Infer count as a numeric ref.",
          "6. Represent both missing and mounted input states.",
          "7. Increment and focus with a checked nullable handle.",
          "8. Expose values and the handler to the template.",
          "9. Render the input and typed counter state.",
          "10. Mount with a concrete label.",
          "11. Initially: Total: 0 and an empty input labeled Total. Click Total: 0: Total: 1; the empty input receives focus."
        ],
        "output": "Initially: Total: 0 and an empty input labeled Total. Click Total: 0: Total: 1; the empty input receives focus."
      }
    ],
    "keyPoints": [
      "Use lang=\"ts\" for SFC TypeScript.",
      "Infer local types and declare boundary contracts.",
      "DOM refs must allow null.",
      "Use vue-tsc to check templates."
    ],
    "commonMistakes": [
      "Calling compiler macros in plain setup fails because macros require SFC compilation.",
      "Assuming transpilation checks types misses incompatible assignments.",
      "Trusting TypeScript to validate external JSON leaves runtime inputs unchecked."
    ],
    "links": [
      {
        "title": "TypeScript with Composition API",
        "url": "https://vuejs.org/guide/typescript/composition-api.html",
        "kind": "article",
        "language": "English",
        "why": "Explains typed props, events, refs and compiler-version constraints."
      }
    ]
  },
  {
    "topicId": "vue-debugging-performance",
    "summary": "Reproduce incorrect behavior and inspect state before optimizing. Measure rendering work and choose changes that address an observed cause.",
    "syntax": [
      {
        "title": "Vue single-file component: derive a filtered list",
        "language": "html",
        "code": "<script setup>\nimport { computed, ref } from 'vue';\nconst query = ref('');\nconst items = ref([{ id: 1, name: 'Apple' }, { id: 2, name: 'Pear' }]);\nconst visible = computed(() => items.value.filter(item => item.name.toLowerCase().includes(query.value.toLowerCase())));\n</script>\n<template><input v-model=\"query\" aria-label=\"Filter\"><ul><li v-for=\"item in visible\" :key=\"item.id\">{{ item.name }}</li></ul></template>",
        "parts": [
          {
            "part": "computed",
            "meaning": "Derives the filtered list from its reactive dependencies."
          },
          {
            "part": ":key=\"item.id\"",
            "meaning": "Preserves item identity through list changes."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Find the cause first",
        "points": [
          "Reproduce the issue with repeatable steps before changing code. Debugging resembles tracing a wrong receipt back to the entry that caused it.",
          "Vue Devtools exposes component props, state, and emitted events; its Pinia integration helps inspect stores. Compare observed values with the intended state transition.",
          "Use browser profiling to locate expensive work before optimizing. nextTick only waits for pending Vue rendering; it cannot correct an invalid state calculation."
        ]
      },
      {
        "heading": "Reduce avoidable work",
        "points": [
          "Use computed for derived values such as the filtered list below. Avoid copying derived results into writable state and synchronizing them through watchers.",
          "Stable keys preserve list identity. Stable props avoid changing unchanged child inputs; calculate a child's active boolean before passing it when appropriate.",
          "Avoid unnecessary deep watchers that traverse nested data. Watch a specific source when that source represents the actual change requiring a side effect."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Lazy route imports defer route component loading until navigation needs them. Choose them for separate screens, then inspect the resulting loading behavior.",
          "Consider shallowRef only after measuring large immutable data costs. Nested mutations do not trigger its updates; replace the root value deliberately when changing data."
        ]
      }
    ],
    "terms": [
      {
        "term": "Profiling",
        "meaning": "Measuring where execution or rendering work occurs."
      },
      {
        "term": "Stable prop",
        "meaning": "A child input that stays unchanged when its meaning stays unchanged."
      },
      {
        "term": "shallowRef",
        "meaning": "A ref tracking root value replacement without deeply converting nested objects."
      }
    ],
    "examples": [
      {
        "title": "Inspect a derived filtered list",
        "environment": "browser",
        "language": "javascript",
        "html": "<div id=\"app\"></div>",
        "code": "import { createApp, computed, ref } from 'vue';\ncreateApp({\n  setup() {\n    const query = ref('');\n    const items = ref([{ id: 1, name: 'Apple' }, { id: 2, name: 'Pear' }]);\n    const visible = computed(() => items.value.filter(item => item.name.toLowerCase().includes(query.value.toLowerCase())));\n    return { query, visible };\n  },\n  template: `<input v-model=\"query\" aria-label=\"Filter\"><p>Matches: {{ visible.length }}</p><ul><li v-for=\"item in visible\" :key=\"item.id\">{{ item.name }}</li></ul>`\n}).mount('#app');",
        "walkthrough": [
          "1. Import application, derived state and ref APIs.",
          "2. Create the root component.",
          "3. Initialize the component state.",
          "4. Start with an empty filter.",
          "5. Give each item a stable identifier.",
          "6. Derive matches directly from query and items.",
          "7. Expose the filter and its derived list.",
          "8. Render the filter, match count and keyed items.",
          "9. Mount the complete example.",
          "10. Initially: an empty Filter input; Matches: 2; Apple; Pear. Type ap: Matches: 1; Apple. Replace with zz: Matches: 0 and no list items. Clear input: Matches: 2; Apple; Pear."
        ],
        "output": "Initially: an empty Filter input; Matches: 2; Apple; Pear. Type ap: Matches: 1; Apple. Replace with zz: Matches: 0 and no list items. Clear input: Matches: 2; Apple; Pear."
      }
    ],
    "keyPoints": [
      "Reproduce and inspect before optimizing.",
      "Derive values with computed.",
      "Keep keys and child props stable.",
      "Measure before choosing shallowRef."
    ],
    "commonMistakes": [
      "Adding nextTick around incorrect calculations leaves the state bug intact.",
      "Deep-watching an entire tree can perform unrelated traversal work.",
      "Mutating shallowRef nested data alone does not trigger rendering updates."
    ],
    "links": [
      {
        "title": "Vue performance guide",
        "url": "https://vuejs.org/guide/best-practices/performance.html",
        "kind": "article",
        "language": "English",
        "why": "Covers profiling, stable props, code splitting and shallow reactivity."
      }
    ]
  }
];
