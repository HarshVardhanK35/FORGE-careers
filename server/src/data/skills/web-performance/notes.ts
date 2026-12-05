// The Web performance topic notes (17 topics, in the order of data/roadmap.ts): 13 deep notes and 4 light notes; 27 syntax forms.
// Written with Codex, then checked: every example was run twice and printed exactly the text of its note, every syntax form was parsed and every link was opened.
// A correction is made here, in the data, with no change to the code.

import type { TopicNotes } from "../../content/types";

export const WEB_PERFORMANCE_NOTES: TopicNotes[] = [
    {
      "topicId": "wp-vitals",
      "summary": "Speed affects whether people stay, finish tasks, and buy. Core Web Vitals describe loading, response, and unwanted movement.",
      "explanation": [
        {
          "heading": "Start with the person",
          "points": [
            "Waiting for a page feels like waiting at a shop counter. People may leave before they see anything worth buying.",
            "Slow pages can lose users and sales. Cheap phones take longer to process code, while slow networks make large downloads more painful.",
            "A metric is a number describing one part of an experience. Core Web Vitals are three metrics about what real visitors experience.",
            "Measure a useful journey, such as opening a product and selecting a size. A fast empty screen does not help someone finish shopping."
          ]
        },
        {
          "heading": "Read the three signals",
          "points": [
            "Largest Contentful Paint, or LCP, records when the largest eligible image or text block becomes visible within the initial screen.",
            "LCP is good at 2.5 seconds or less and poor above 4 seconds. Between those boundaries, loading needs improvement.",
            "Interaction to Next Paint, or INP, summarizes delays from clicks, taps, and keys until the next visual update. It includes processing time.",
            "INP is good at 200 milliseconds or less and poor above 500 milliseconds. It replaced First Input Delay in March 2024."
          ]
        },
        {
          "heading": "Include movement and the slower visits",
          "points": [
            "Cumulative Layout Shift, or CLS, scores unexpected movement of visible content. It is unitless, good at 0.1 or less, and poor above 0.25.",
            "The 75th percentile is the value at or below which roughly three quarters of samples fall. It exposes problems an average can hide.",
            "A page passes when each metric is good at its own 75th percentile of eligible real visits. Assess phone and desktop groups separately.",
            "The web.dev page Web Vitals and How the Core Web Vitals metrics thresholds were defined document these boundaries. CLS is not a duration."
          ]
        },
        {
          "heading": "Choose evidence before changing code",
          "points": [
            "Lab data comes from a controlled test. Field data comes from real visitors, whose devices, connections, and actions differ from your test.",
            "Time to First Byte, or TTFB, describes waiting until response bytes begin arriving. First Contentful Paint, or FCP, marks the first visible content.",
            "Start with a phone profile, a test setting that approximates a phone. Use field data to judge whether the change helps actual visitors.",
            "In the examples, fixed samples stand in for the shop queue. They classify existing measurements without collecting browser events or proving business gains."
          ]
        }
      ],
      "terms": [
        {
          "term": "LCP",
          "meaning": "Largest Contentful Paint records when the largest eligible visible image or text block appears."
        },
        {
          "term": "INP",
          "meaning": "Interaction to Next Paint summarizes interaction delays through the next visual update."
        },
        {
          "term": "CLS",
          "meaning": "Cumulative Layout Shift scores unexpected movement of visible content."
        },
        {
          "term": "75th percentile",
          "meaning": "This value separates roughly the faster three quarters of samples from the slower quarter."
        },
        {
          "term": "TTFB",
          "meaning": "Time to First Byte describes the wait before response bytes begin arriving."
        },
        {
          "term": "FCP",
          "meaning": "First Contentful Paint marks when the first text, image, or other content appears."
        }
      ],
      "examples": [
        {
          "title": "Classify one fixed LCP sample",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports an existing LCP value in milliseconds; does not collect browser measurements.\nfunction rateLcp(ms) {\n  return ms <= 2500 ? \"good\" : ms > 4000 ? \"poor\" : \"needs improvement\";\n}\nconsole.log(rateLcp(2500));\nconsole.log(rateLcp(4000));",
          "walkthrough": [
            "Step 1: Read the boundary of this helper so its result is not mistaken for a browser measurement.",
            "Step 2: Accept one recorded loading value in milliseconds.",
            "Step 3: Keep both good and poor boundaries inclusive or exclusive as documented.",
            "Step 4: Classify the fixed good boundary to check equality.",
            "Step 5: Classify the fixed upper middle boundary to show that poor begins above it.",
            "Step 6: The output is \"good\\nneeds improvement\"."
          ],
          "output": "good\nneeds improvement"
        },
        {
          "title": "Assess a small fixed visit group",
          "language": "javascript",
          "environment": "node",
          "code": "const visits = [{lcp:1800, inp:100, cls:0.02}, {lcp:2100, inp:140, cls:0.04},\n  {lcp:2500, inp:200, cls:0.10}, {lcp:4800, inp:650, cls:0.30}];\n// Supports nonempty fixed samples using nearest rank; does not collect or normalize field data.\nfunction p75(values) {\n  const sorted = [...values].sort((a, b) => a - b);\n  return sorted[Math.ceil(sorted.length * 0.75) - 1];\n}\nconst limits = {lcp:2500, inp:200, cls:0.1};\nconst pass = Object.entries(limits).every(([key, limit]) => {\n  const value = p75(visits.map(visit => visit[key]));\n  console.log(`${key}: ${value}`);\n  return value <= limit;\n});\nconsole.log(`passes: ${pass}`);",
          "walkthrough": [
            "Step 1: Begin a fixed list of visit records with time values in milliseconds.",
            "Step 2: Finish the visit records, including one slower visit.",
            "Step 3: State the percentile convention and the limits of this small calculation.",
            "Step 4: Accept the values for one metric.",
            "Step 5: Sort a copy numerically so the input remains unchanged.",
            "Step 6: Select the nearest rank at three quarters of the list.",
            "Step 7: Store the documented good boundaries in matching units.",
            "Step 8: Require every metric to satisfy its own boundary.",
            "Step 9: Extract one metric and compute its percentile.",
            "Step 10: Print its name and percentile so the decision can be inspected.",
            "Step 11: Compare that percentile with the matching good boundary.",
            "Step 12: Print whether all three checks succeeded.",
            "Step 13: The output is \"lcp: 2500\\ninp: 200\\ncls: 0.1\\npasses: true\"."
          ],
          "output": "lcp: 2500\ninp: 200\ncls: 0.1\npasses: true"
        }
      ],
      "keyPoints": [
        "Measure loading, response, and movement separately.",
        "Good LCP is at most 2.5 seconds.",
        "Good INP is at most 200 milliseconds.",
        "Good CLS is at most 0.1.",
        "Passing requires good 75th percentiles for all three metrics.",
        "Use lab evidence to investigate and field evidence to assess visitors."
      ],
      "commonMistakes": [
        "Treating a fast desktop test as evidence that cheap phones work well.",
        "Averaging all visits instead of checking each metric at its 75th percentile.",
        "Treating CLS as a time or INP as only the first click."
      ],
      "links": [
        {
          "title": "Web Vitals",
          "url": "https://web.dev/articles/vitals",
          "kind": "article",
          "language": "English",
          "why": "Introduces the three user experiences and their good boundaries."
        }
      ]
    },
    {
      "topicId": "wp-lab-tools",
      "summary": "Lab tools help you find where a page spends time and downloads unnecessary code. Repeat the same journey under the same conditions.",
      "syntax": [
        {
          "title": "Named timing marks and a measure",
          "language": "javascript",
          "code": "performance.mark(\"start\", {startTime: 100});\nperformance.mark(\"end\", {startTime: 180});\nperformance.measure(\"work\", \"start\", \"end\");",
          "parts": [
            {
              "part": "performance.mark",
              "meaning": "Creates a named point on the performance timeline."
            },
            {
              "part": "startTime",
              "meaning": "Sets a fixed timeline position here instead of reading the current clock."
            },
            {
              "part": "performance.measure",
              "meaning": "Creates a duration between the named start and end marks."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Give the test a clear job",
          "points": [
            "Treat a speed investigation like checking a receipt. Find the expensive item before replacing things that contribute little to the total.",
            "Lighthouse is an automated audit, meaning a set of checks. Its navigation mode inspects one page load under controlled test conditions.",
            "Run it inside DevTools, from the command line, or through PageSpeed Insights. PageSpeed Insights combines lab results with available field data.",
            "Use a private window with extensions disabled and choose a mobile profile. Repeat runs because background work and test conditions change results."
          ]
        },
        {
          "heading": "Read the score carefully",
          "points": [
            "Open DevTools and select Lighthouse. Choose Navigation (Default), Mobile, and Performance, then click Analyze page load to generate a report.",
            "The score runs from 0 to 100. Scores 90–100 are good, 50–89 need improvement, and 0–49 are poor.",
            "Current documented weights are FCP 10%, Speed Index 10%, LCP 25%, Total Blocking Time 30%, and CLS 25%. These weights apply to metric scores, rather than raw milliseconds.",
            "Speed Index describes how quickly visible content fills in. Total Blocking Time counts task portions beyond 50 milliseconds during the measured loading interval."
          ]
        },
        {
          "heading": "Find the expensive work",
          "points": [
            "The main thread is the browser worker handling much page code and display work. A long task occupies it for over 50 milliseconds.",
            "Open Performance and click Record and reload for loading. For an interaction, click Record, perform the action, then click Stop.",
            "The flame chart stacks work by time and nesting. Inspect red long-task warnings, Web Vitals markers, and screenshots enabled through capture settings.",
            "Throttling deliberately slows the test. In Performance capture settings choose CPU 4x slowdown; in Network choose Slow 4G from the Throttling menu."
          ]
        },
        {
          "heading": "Connect downloads to code",
          "points": [
            "Open Network and reload to inspect the waterfall, which draws requests along a shared timeline. Look for late starts and long waits.",
            "Open More options, More tools, Coverage. Click Reload and use important controls; coverage means which loaded code ran during this recording.",
            "Unused percentages describe this journey, not everything users can do. Use performance.mark for named moments and performance.measure for the gap between them.",
            "The examples inspect fixed timing and coverage records, like receipt items. Save the original settings and results before changing one cause and repeating the same journey for comparison."
          ]
        }
      ],
      "terms": [
        {
          "term": "audit",
          "meaning": "An audit is an automated check of one aspect of a page."
        },
        {
          "term": "Speed Index",
          "meaning": "Speed Index describes how quickly visible page content fills in."
        },
        {
          "term": "Total Blocking Time",
          "meaning": "Total Blocking Time sums task portions beyond 50 milliseconds during its loading interval."
        },
        {
          "term": "main thread",
          "meaning": "The main thread handles much page JavaScript and display work."
        },
        {
          "term": "flame chart",
          "meaning": "A flame chart shows when nested pieces of work run."
        },
        {
          "term": "coverage",
          "meaning": "Coverage records which loaded code ran during a particular journey."
        }
      ],
      "examples": [
        {
          "title": "Measure a fixed timeline gap",
          "language": "javascript",
          "environment": "node",
          "code": "import { performance } from \"node:perf_hooks\";\n// Supports named marks at fixed times; does not measure real execution or browser rendering.\nfunction fixedMeasure(start, end) {\n  performance.mark(\"start\", {startTime: start});\n  performance.mark(\"end\", {startTime: end});\n  return performance.measure(\"work\", \"start\", \"end\").duration;\n}\nconsole.log(`duration: ${fixedMeasure(100, 180)} ms`);",
          "walkthrough": [
            "Step 1: Import the built-in timeline API without installing a package.",
            "Step 2: Explain that supplied positions replace real clock readings.",
            "Step 3: Accept the start and end positions.",
            "Step 4: Create the named start mark at the supplied position.",
            "Step 5: Create the named end mark at the supplied position.",
            "Step 6: Calculate the gap through the real measure API.",
            "Step 7: Print the duration derived from the fixed inputs.",
            "Step 8: The output is \"duration: 80 ms\"."
          ],
          "output": "duration: 80 ms"
        },
        {
          "title": "Read a fixed coverage report",
          "language": "javascript",
          "environment": "node",
          "code": "const files = [{name:\"checkout.js\", total:1000, used:700},\n  {name:\"editor.js\", total:2000, used:200}];\n// Supports valid fixed byte totals; does not execute code or prove unused code can be deleted.\nfunction unusedPercent(file) {\n  return ((file.total - file.used) / file.total) * 100;\n}\nconst ranked = [...files].sort((a, b) => (b.total - b.used) - (a.total - a.used));\nfor (const file of ranked) {\n  console.log(`${file.name}: ${unusedPercent(file).toFixed(0)}% unused`);\n}\nconsole.log(\"Try the editor journey before removing editor.js\");",
          "walkthrough": [
            "Step 1: Begin a fixed report with total and used byte counts.",
            "Step 2: Add a second file that was mostly unused during this journey.",
            "Step 3: State why this report cannot establish that deletion is safe.",
            "Step 4: Accept one valid file record.",
            "Step 5: Divide unused bytes by total bytes to calculate a percentage.",
            "Step 6: Rank files by unused bytes to investigate the largest potential saving first.",
            "Step 7: Visit each file in that fixed order.",
            "Step 8: Print the unused share as a whole percentage.",
            "Step 9: Print the next investigation that could reveal needed editor code.",
            "Step 10: The output is \"editor.js: 90% unused\\ncheckout.js: 30% unused\\nTry the editor journey before removing editor.js\"."
          ],
          "output": "editor.js: 90% unused\ncheckout.js: 30% unused\nTry the editor journey before removing editor.js"
        }
      ],
      "keyPoints": [
        "Repeat comparable tests with extensions disabled.",
        "A Lighthouse score is a weighted lab summary.",
        "Total Blocking Time is not INP.",
        "Performance recordings explain main-thread work.",
        "Coverage depends on which journeys you exercised.",
        "Use explicit fixed positions when demonstrating timings offline."
      ],
      "commonMistakes": [
        "Deleting code solely because one recording labels it unused.",
        "Comparing scores collected under different test settings.",
        "Treating CPU throttling as an exact copy of a particular phone."
      ],
      "links": [
        {
          "title": "Lighthouse: Optimize your website",
          "url": "https://developer.chrome.com/docs/devtools/lighthouse/",
          "kind": "article",
          "language": "English",
          "why": "Walks through opening the tool and reading a loading report."
        }
      ]
    },
    {
      "topicId": "wp-rum",
      "summary": "Measure real visits to learn where people struggle. Set limits so later changes cannot quietly make pages slower.",
      "syntax": [
        {
          "title": "Browser reporting pattern, stored as text for Node",
          "language": "javascript",
          "code": "const browserModule = `import {onLCP, onINP, onCLS} from 'web-vitals';\nconst report = ({name, value}) => navigator.sendBeacon('/vitals', JSON.stringify({name, value}));\nonLCP(report);\nonINP(report);\nonCLS(report);`;",
          "parts": [
            {
              "part": "browserModule",
              "meaning": "This string shows browser code; running this Node file does not send anything."
            },
            {
              "part": "onLCP, onINP, onCLS",
              "meaning": "These library functions register callbacks for loading, interaction responsiveness, and layout stability measurements."
            },
            {
              "part": "navigator.sendBeacon",
              "meaning": "This browser method queues a small report for delivery without waiting for a server response."
            },
            {
              "part": "'/vitals'",
              "meaning": "This relative path represents your own measurement endpoint."
            }
          ]
        },
        {
          "title": "Lighthouse CI assertion configuration",
          "language": "javascript",
          "code": "const config = {\n  ci: {assert: {assertions: {\n    'largest-contentful-paint': ['error', {maxNumericValue: 2500}],\n    'resource-summary:script:size': ['error', {maxNumericValue: 170000}]\n  }}}\n};",
          "parts": [
            {
              "part": "maxNumericValue: 2500",
              "meaning": "This example loading limit is in milliseconds."
            },
            {
              "part": "maxNumericValue: 170000",
              "meaning": "This example script transfer limit is 170 decimal kilobytes, expressed in bytes."
            },
            {
              "part": "'error'",
              "meaning": "A failed assertion makes the CI check fail when its exit status is respected."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Watch actual visits",
          "points": [
            "A laboratory test repeats controlled conditions, like rehearsing a journey. Field data records actual visits, including slower devices and unreliable connections.",
            "The Chrome UX Report, called CrUX, provides public measurements from eligible Chrome visits. PageSpeed Insights shows these alongside laboratory results.",
            "Real user monitoring, or RUM, means your own page sends measurements. Unlike a rehearsal, it follows the journeys your visitors actually take.",
            "Largest Contentful Paint, or LCP, tracks the largest visible content appearing. Interaction to Next Paint, or INP, tracks interaction responsiveness. Cumulative Layout Shift, or CLS, tracks unexpected layout movement."
          ]
        },
        {
          "heading": "Turn measurements into limits",
          "points": [
            "The web-vitals library reports these through onLCP, onINP, and onCLS. navigator.sendBeacon can send small reports without making navigation wait.",
            "Use the 75th percentile: the value at or below which three quarters of visits fall. Compare device and network groups separately.",
            "A performance budget sets limits, such as 170 KB of JavaScript or LCP under 2.5 seconds. The example checks a fixed sample.",
            "Continuous integration, or CI, runs checks for each change. Configure Lighthouse CI errors to fail builds; track release trends and alert on worsening metrics."
          ]
        }
      ],
      "terms": [
        {
          "term": "field data",
          "meaning": "Measurements collected during real visits show what visitors experienced."
        },
        {
          "term": "RUM",
          "meaning": "Real user monitoring collects measurements through code on your own pages."
        },
        {
          "term": "75th percentile",
          "meaning": "This value is at least as high as three quarters of the observations."
        },
        {
          "term": "performance budget",
          "meaning": "This limit makes an unacceptable size or speed change visible."
        }
      ],
      "examples": [
        {
          "title": "Check a fixed loading sample",
          "language": "javascript",
          "environment": "node",
          "code": "import console from 'node:console';\n// Supports nonempty numeric samples using nearest rank; does not collect visits.\nfunction p75(values) {\n  const sorted = [...values].sort((a, b) => a - b);\n  return sorted[Math.ceil(sorted.length * 0.75) - 1];\n}\nconst samples = [1200, 1800, 2200, 3000];\nconst value = p75(samples);\nconsole.log(`p75: ${value} ms`);\nconsole.log(`Budget passed: ${value < 2500}`);",
          "walkthrough": [
            "Step 1: Import the built-in console module so this file can print its results.",
            "Step 2: The comment limits this journey model to fixed samples and states the percentile convention.",
            "Step 3: Define p75 so the same calculation can check another sample list.",
            "Step 4: Copy and sort numbers from smallest to largest without changing the input.",
            "Step 5: Round the rank upward and subtract one to get the array position.",
            "Step 6: Store four invented loading durations in milliseconds instead of measuring this machine.",
            "Step 7: Calculate the selected duration once so both reports use it.",
            "Step 8: Print that duration with its unit.",
            "Step 9: Compare it against the chosen strict budget and print the boolean result.",
            "Step 10: The output is p75: 2200 ms, followed by Budget passed: true on a new line."
          ],
          "output": "p75: 2200 ms\nBudget passed: true"
        }
      ],
      "keyPoints": [
        "Combine repeatable laboratory checks with evidence from real visits.",
        "CrUX covers eligible visits, while your own RUM can cover your chosen visitor groups.",
        "Compare the 75th percentile within device and network groups, using enough observations.",
        "A good LCP is at most 2.5 seconds; a chosen budget can be stricter.",
        "Enforce budgets in CI and alert when release trends worsen."
      ],
      "commonMistakes": [
        "Treating one laboratory run as the experience of every visitor hides real problems.",
        "Averaging all devices together can hide poor experiences on slower phones.",
        "Collecting reports without checking trends or configuring alerts leaves regressions unnoticed."
      ],
      "links": [
        {
          "title": "Web Vitals",
          "url": "https://web.dev/articles/vitals",
          "kind": "article",
          "language": "English",
          "why": "Introduces the measurements and explains why laboratory and field evidence both matter."
        }
      ]
    },
    {
      "topicId": "wp-crp",
      "summary": "The critical rendering path is the work needed before a browser can show initial content. Script and stylesheet choices decide what must wait.",
      "syntax": [
        {
          "title": "Script tags as JavaScript strings",
          "language": "javascript",
          "code": "const ordered = '<script src=\"/page.js\" defer></script>';\nconst independent = '<script src=\"/count.js\" async></script>';\nconst moduleScript = '<script type=\"module\" src=\"/main.js\"></script>';",
          "parts": [
            {
              "part": "defer",
              "meaning": "Runs an external classic script after parsing, in document order, before DOMContentLoaded."
            },
            {
              "part": "async",
              "meaning": "Runs a script when ready without preserving document order."
            },
            {
              "part": "type=\"module\"",
              "meaning": "Loads a JavaScript module, deferred by default."
            }
          ]
        },
        {
          "title": "Nonblocking stylesheet swap as a JavaScript string",
          "language": "javascript",
          "code": "const laterCss = `<link rel=\"preload\" href=\"/later.css\" as=\"style\" onload=\"this.onload=null;this.rel='stylesheet'\">`;\nconst fallback = '<noscript><link rel=\"stylesheet\" href=\"/later.css\"></noscript>';",
          "parts": [
            {
              "part": "rel=\"preload\"",
              "meaning": "Downloads the file early without applying it as a stylesheet."
            },
            {
              "part": "as=\"style\"",
              "meaning": "Identifies the requested resource as a stylesheet."
            },
            {
              "part": "<noscript>",
              "meaning": "Provides stylesheet loading when scripting is disabled."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Build before showing",
          "points": [
            "Preparing a page resembles setting a dinner table. The browser needs the dishes and their positions before presenting something useful to visitors.",
            "The DOM is a tree of page elements built from HTML. The CSSOM is a tree of style rules built from CSS.",
            "The render tree combines visible elements with their styles. Layout calculates their sizes and positions, using the CSS knowledge from your rendering studies.",
            "Paint draws the resulting shapes and text. Composite combines painted layers into the screen image; these steps can repeat when content changes."
          ]
        },
        {
          "heading": "Understand what waits",
          "points": [
            "The critical rendering path contains work needed for the initial render. A resource is a downloaded item, such as a stylesheet or script.",
            "Matching stylesheets block rendering until downloaded and processed. This prevents showing content with missing styles, although unrelated later resources need not finish.",
            "The HTML parser reads markup and builds elements. A normal external classic script pauses it, downloads if needed, then runs before parsing continues.",
            "Such a script also waits for earlier blocking stylesheets. The parser pause can therefore include CSS waiting time as well as script work."
          ]
        },
        {
          "heading": "Choose when scripts run",
          "points": [
            "For external classic scripts, defer downloads during parsing and executes after parsing in document order. Execution finishes before the DOMContentLoaded event fires.",
            "DOMContentLoaded signals that parsing and deferred script execution have finished. Async scripts execute when ready, may interrupt parsing, and do not preserve order.",
            "A module is JavaScript with its own scope and import support. Scripts marked type=\"module\" are deferred by default unless async changes scheduling.",
            "Use defer for DOM-dependent classic scripts and async for independent counting scripts. Moving scripts before the closing body tag delays discovery and still blocks parsing."
          ]
        },
        {
          "heading": "Keep the first view complete",
          "points": [
            "Critical CSS means the small set of styles needed for the first view. Inline it inside a style element only when evidence supports this.",
            "A media attribute describes when styles apply. Nonmatching media, such as print on a screen, avoids blocking that screen render.",
            "Another approach preloads a stylesheet and changes its relation to stylesheet after loading. Provide a fallback because failed scripting can leave styles unapplied.",
            "A flash of unstyled content means visible content appears before its styling arrives. The fixed timelines show waiting, like table preparation, without simulating painting."
          ]
        }
      ],
      "terms": [
        {
          "term": "DOM",
          "meaning": "The DOM is the element tree built from HTML."
        },
        {
          "term": "CSSOM",
          "meaning": "The CSSOM is the style-rule tree built from CSS."
        },
        {
          "term": "render tree",
          "meaning": "The render tree combines visible elements and their computed styles."
        },
        {
          "term": "HTML parser",
          "meaning": "The HTML parser reads markup and builds page elements."
        },
        {
          "term": "DOMContentLoaded",
          "meaning": "DOMContentLoaded fires after parsing and deferred script execution finish."
        },
        {
          "term": "critical CSS",
          "meaning": "Critical CSS contains the styles needed for the initial view."
        }
      ],
      "examples": [
        {
          "title": "Wait for a blocking stylesheet",
          "language": "javascript",
          "environment": "node",
          "code": "// Supports one already-discovered classic script and prior stylesheet; omits painting and later discovery.\nfunction resumeAt(scriptReady, cssReady, execution) {\n  return Math.max(scriptReady, cssReady) + execution;\n}\nconsole.log(`parser resumes: ${resumeAt(80, 120, 20)} ms`);",
          "walkthrough": [
            "Step 1: Limit the model to readiness times and one execution cost.",
            "Step 2: Accept fixed script readiness, stylesheet readiness, and execution duration.",
            "Step 3: Wait for both prerequisites, then add execution time.",
            "Step 4: Print the parser resume position calculated from the supplied values.",
            "Step 5: The output is \"parser resumes: 140 ms\"."
          ],
          "output": "parser resumes: 140 ms"
        },
        {
          "title": "Compare deferred and asynchronous order",
          "language": "javascript",
          "environment": "node",
          "code": "const scripts = [{name:\"first\", ready:120, cost:10}, {name:\"second\", ready:60, cost:10}];\n// Supports two external scripts with distinct readiness times; omits dependencies, CSS and other tasks.\nfunction schedule(mode) {\n  const ordered = mode === \"defer\" ? scripts : [...scripts].sort((a, b) => a.ready - b.ready);\n  let clock = mode === \"defer\" ? 100 : 0;\n  return ordered.map(script => {\n    const start = Math.max(clock, script.ready);\n    clock = start + script.cost;\n    return `${script.name}@${start}`;\n  }).join(\", \");\n}\nconsole.log(`defer: ${schedule(\"defer\")}`);\nconsole.log(`async: ${schedule(\"async\")}`);",
          "walkthrough": [
            "Step 1: Declare document order, fixed download completion positions, and fixed execution costs.",
            "Step 2: Explain the isolated conditions under which this timeline applies.",
            "Step 3: Accept which scheduling behavior to illustrate.",
            "Step 4: Keep document order for defer and sort readiness for this async scenario.",
            "Step 5: Set parsing completion to the fixed position for defer only.",
            "Step 6: Walk through the chosen order to build a timeline.",
            "Step 7: Start once this script is ready and previous execution has finished.",
            "Step 8: Advance the fixed simulated clock by this execution cost.",
            "Step 9: Return a readable name and start position.",
            "Step 10: Join the timeline entries into one printed line.",
            "Step 11: Print the deferred order.",
            "Step 12: Print the async order caused by these particular completion positions.",
            "Step 13: The output is \"defer: first@120, second@130\\nasync: second@60, first@120\"."
          ],
          "output": "defer: first@120, second@130\nasync: second@60, first@120"
        }
      ],
      "keyPoints": [
        "Matching CSS blocks initial rendering.",
        "Classic synchronous scripts block the HTML parser.",
        "Deferred classic scripts preserve document order.",
        "Async scripts do not preserve document order.",
        "Module scripts are deferred by default.",
        "Late essential CSS can expose unstyled content."
      ],
      "commonMistakes": [
        "Using async for scripts that depend on document order.",
        "Adding defer to an inline classic script and expecting it to change execution.",
        "Loading every stylesheet late and leaving the initial view unstyled."
      ],
      "links": [
        {
          "title": "Understand the critical path",
          "url": "https://web.dev/learn/performance/understanding-the-critical-path",
          "kind": "article",
          "language": "English",
          "why": "Explains why HTML parsing and initial rendering wait for resources."
        }
      ]
    },
    {
      "topicId": "wp-network",
      "summary": "A waterfall reveals connection work, waiting, and downloads. Reusing connections and compressing suitable content reduces work for each visit.",
      "syntax": [
        {
          "title": "Compression request and response headers as strings",
          "language": "javascript",
          "code": "const requestHeader = \"Accept-Encoding: gzip, br, deflate\";\nconst responseHeader = \"Content-Encoding: br\";\nconst variationHeader = \"Vary: Accept-Encoding\";",
          "parts": [
            {
              "part": "Accept-Encoding",
              "meaning": "Lists content encodings the client can understand."
            },
            {
              "part": "Content-Encoding",
              "meaning": "Names the encoding actually applied to this response body."
            },
            {
              "part": "Vary: Accept-Encoding",
              "meaning": "Tells caches that the response selection depends on the accepted encodings."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Follow one delivery",
          "points": [
            "A request resembles ordering a parcel. Finding the shop, arranging delivery, waiting for packing, and transporting the box all contribute to waiting.",
            "DNS translates a host name into an address. TCP creates a reliable connection, and TLS negotiates protection for an HTTPS exchange.",
            "The browser sends the request, waits for initial response bytes, then downloads the body. Reused connections can skip earlier connection setup phases.",
            "A Network waterfall shows request phases along a common timeline. Select a request and open Timing to separate setup, waiting, and content download."
          ]
        },
        {
          "heading": "Read waiting before adding fixes",
          "points": [
            "A long waiting phase can include travel time and server work. TTFB is not simply the database duration or the download duration.",
            "HTTP/1.1 commonly uses about six parallel connections per host in browsers. Without pipelining, another request on a busy connection must wait.",
            "HTTP/2 multiplexes, meaning it interleaves many request streams on one connection. It also compresses headers, the small labels accompanying requests and responses.",
            "This makes bundling everything into one file less necessary, but requests still cost work. HTTP/3 uses QUIC, a transport supporting independent streams."
          ]
        },
        {
          "heading": "Shrink the parcel",
          "points": [
            "Compression represents repeated data more compactly and reconstructs it during decoding. Gzip and Brotli are compression formats suited to text.",
            "A request can advertise Accept-Encoding: gzip, br, deflate. The response names its chosen format with Content-Encoding, such as br for Brotli.",
            "Vary: Accept-Encoding tells stored-response systems to distinguish accepted encodings. Recall HTTP caching from your caching studies rather than changing those rules here.",
            "Compress HTML, CSS, JavaScript, JSON, and SVG. Already compressed JPEG, PNG, WebP, video, and zip files usually offer little additional saving."
          ]
        },
        {
          "heading": "Choose where to save work",
          "points": [
            "Brotli usually produces smaller text than gzip with suitable settings. Similar speed is possible, but encoding speed depends on settings and content.",
            "Use compression middleware in Express, or configure it at the host or CDN. A CDN is a distributed service delivering stored content near users.",
            "Keep-alive reuses connections for later requests. Send less data through pagination, which returns one portion at a time, and select only required fields.",
            "The examples unpack the parcel idea using fixed phase records and repeated text. They print compression comparisons, since exact compressed sizes can vary."
          ]
        }
      ],
      "terms": [
        {
          "term": "DNS",
          "meaning": "DNS translates a host name into a network address."
        },
        {
          "term": "TCP",
          "meaning": "TCP provides a reliable ordered connection between endpoints."
        },
        {
          "term": "TLS",
          "meaning": "TLS protects data exchanged over a connection."
        },
        {
          "term": "multiplexing",
          "meaning": "Multiplexing interleaves multiple request streams on one connection."
        },
        {
          "term": "compression",
          "meaning": "Compression represents data more compactly so it can later be reconstructed."
        },
        {
          "term": "CDN",
          "meaning": "A CDN delivers stored content from distributed locations near users."
        }
      ],
      "examples": [
        {
          "title": "Add fixed waterfall phases",
          "language": "javascript",
          "environment": "node",
          "code": "const phases = {dns:20, tcp:30, tls:40, send:5, wait:100, download:25};\n// Supports sequential fixed phases without redirects or reuse; does not perform a request.\nfunction total(values) {\n  return values.reduce((sum, value) => sum + value, 0);\n}\nconst {download, ...beforeBody} = phases;\nconsole.log(`first byte: ${total(Object.values(beforeBody))} ms`);\nconsole.log(`complete: ${total(Object.values(phases))} ms`);",
          "walkthrough": [
            "Step 1: Provide fixed durations for one simplified request path.",
            "Step 2: Limit the calculation to sequential phases without real networking.",
            "Step 3: Accept a list of phase durations.",
            "Step 4: Add them to obtain the position after those phases.",
            "Step 5: Separate download time from phases before the response body.",
            "Step 6: Print the fixed first-byte position including setup and waiting.",
            "Step 7: Print the fixed completion position including download.",
            "Step 8: The output is \"first byte: 195 ms\\ncomplete: 220 ms\"."
          ],
          "output": "first byte: 195 ms\ncomplete: 220 ms"
        },
        {
          "title": "Compress and restore repeated text",
          "language": "javascript",
          "environment": "node",
          "code": "import {gzipSync, gunzipSync, brotliCompressSync, brotliDecompressSync} from \"node:zlib\";\nconst original = Buffer.from(\"<p>Useful product details for a visitor.</p>\".repeat(200));\n// Supports this repeated UTF-8 text; does not model transport, negotiation or compression speed.\nfunction compare(input) {\n  const gzip = gzipSync(input);\n  const brotli = brotliCompressSync(input);\n  console.log(`gzip smaller: ${gzip.length < input.length}`);\n  console.log(`brotli smaller: ${brotli.length < input.length}`);\n  console.log(`gzip restored: ${gunzipSync(gzip).equals(input)}`);\n  console.log(`brotli restored: ${brotliDecompressSync(brotli).equals(input)}`);\n}\ncompare(original);",
          "walkthrough": [
            "Step 1: Import built-in compressors and matching decompressors.",
            "Step 2: Create fixed repeated text with enough repetition for clear size comparisons.",
            "Step 3: State what the demonstration leaves out.",
            "Step 4: Accept the original bytes for both compression formats.",
            "Step 5: Compress the input using gzip.",
            "Step 6: Compress the same input using Brotli.",
            "Step 7: Print whether gzip is smaller without exposing version-dependent byte counts.",
            "Step 8: Print whether Brotli is smaller than the same input.",
            "Step 9: Check that decoding gzip exactly restores the original bytes.",
            "Step 10: Check the same lossless restoration for Brotli.",
            "Step 11: Run the comparison on the fixed text.",
            "Step 12: The output is \"gzip smaller: true\\nbrotli smaller: true\\ngzip restored: true\\nbrotli restored: true\"."
          ],
          "output": "gzip smaller: true\nbrotli smaller: true\ngzip restored: true\nbrotli restored: true"
        }
      ],
      "keyPoints": [
        "Separate connection setup, waiting, and download.",
        "Connection reuse avoids repeating setup work.",
        "HTTP/2 multiplexes streams and compresses headers.",
        "Compress suitable text and advertise the chosen encoding.",
        "Vary must account for accepted encodings.",
        "Smaller responses reduce work before compression begins."
      ],
      "commonMistakes": [
        "Calling the whole request duration server processing time.",
        "Compressing already compressed media and expecting large savings.",
        "Assuming HTTP/2 makes unlimited requests free.",
        "Claiming Brotli always encodes faster than gzip."
      ],
      "links": [
        {
          "title": "Optimize the encoding and transfer size of text-based assets",
          "url": "https://web.dev/articles/optimizing-content-efficiency-optimize-encoding-and-transfer",
          "kind": "article",
          "language": "English",
          "why": "Explains text compression and why already compressed formats rarely benefit."
        }
      ]
    },
    {
      "topicId": "wp-hints",
      "summary": "Resource hints tell the browser about likely work before normal discovery finds it. Use them sparingly to help essential content arrive sooner.",
      "syntax": [
        {
          "title": "Resource hints as JavaScript strings",
          "language": "javascript",
          "code": "const font = '<link rel=\"preload\" href=\"/body.woff2\" as=\"font\" type=\"font/woff2\" crossorigin>';\nconst connection = '<link rel=\"preconnect\" href=\"https://assets.example\">';\nconst next = '<link rel=\"prefetch\" href=\"/next.html\">';",
          "parts": [
            {
              "part": "rel=\"preload\"",
              "meaning": "Requests a resource needed soon on the current page."
            },
            {
              "part": "as=\"font\"",
              "meaning": "Identifies the destination so the browser handles this as a font request."
            },
            {
              "part": "crossorigin",
              "meaning": "Matches the cross-origin request mode used by font fetching, including same-origin font preloads."
            },
            {
              "part": "rel=\"preconnect\"",
              "meaning": "Starts connection setup for an important origin before the resource request."
            },
            {
              "part": "rel=\"prefetch\"",
              "meaning": "Suggests fetching something likely needed by a future navigation."
            }
          ]
        },
        {
          "title": "Module and image priority hints as JavaScript strings",
          "language": "javascript",
          "code": "const moduleHint = '<link rel=\"modulepreload\" href=\"/main.js\">';\nconst hero = '<img src=\"/hero.webp\" width=\"800\" height=\"450\" fetchpriority=\"high\" alt=\"Product\">';\nconst fallback = '<link rel=\"dns-prefetch\" href=\"https://assets.example\">';",
          "parts": [
            {
              "part": "rel=\"modulepreload\"",
              "meaning": "Fetches a module early and prepares it for later execution."
            },
            {
              "part": "fetchpriority=\"high\"",
              "meaning": "Suggests higher relative fetch priority for this resource."
            },
            {
              "part": "rel=\"dns-prefetch\"",
              "meaning": "Looks up the origin name without completing the full connection setup."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Tell the browser what comes next",
          "points": [
            "Think of hints as preparing ingredients before cooking. They help only when you prepare what the next step will actually need.",
            "A resource hint is an instruction or suggestion about upcoming downloads. The browser may discover a font only after reading its stylesheet.",
            "An image inserted by JavaScript may also be discovered late. A hint can bring that discovery forward without changing the resource itself.",
            "Use a waterfall to confirm late discovery first. Earlier discovery cannot fix every slow response, oversized image, or long piece of script work."
          ]
        },
        {
          "heading": "Preload what this page needs",
          "points": [
            "Preload asks for a resource needed soon on this page. Set as to its destination, such as script, style, font, or image.",
            "Preloading only fetches the resource; it does not apply styles or execute a script. The normal consuming element still needs to use it.",
            "A font preload needs crossorigin, even when its file belongs to the same site. Its request mode must match the later font request.",
            "Match the eventual resource address and request settings. An unused preload can produce a console warning within a few seconds after loading finishes."
          ]
        },
        {
          "heading": "Prepare connections or future pages",
          "points": [
            "An origin combines scheme, host, and port. Preconnect prepares DNS, TCP, and TLS for another origin before a normal request needs it.",
            "Limit preconnect to one or two important origins. Dns-prefetch performs only name lookup and offers a lighter fallback when full connection setup is unnecessary.",
            "Prefetch suggests a low-priority download for a likely future navigation. Avoid guessing broadly because visitors may never need those downloaded bytes.",
            "Modulepreload fetches and prepares JavaScript modules ahead of use. It fits module loading rather than pretending that every script has identical loading behavior."
          ]
        },
        {
          "heading": "Protect the most important request",
          "points": [
            "Fetchpriority suggests relative download importance. Set fetchpriority=\"high\" on the LCP image and use low for images whose arrival matters less.",
            "Lazy loading postpones fetching until an image approaches the visible area. Do not put loading=\"lazy\" on the LCP image, which should appear promptly.",
            "Too many preloads compete for connection and transfer capacity. Keep only hints that improve the measured journey without delaying other essential work.",
            "The examples inspect fixed HTML strings like an ingredient checklist. They flag obvious hint mistakes; they do not reproduce browser scheduling or parse arbitrary HTML."
          ]
        }
      ],
      "terms": [
        {
          "term": "preload",
          "meaning": "Preload requests a resource needed soon by the current page."
        },
        {
          "term": "preconnect",
          "meaning": "Preconnect prepares connection setup for an origin before a request needs it."
        },
        {
          "term": "prefetch",
          "meaning": "Prefetch suggests fetching a resource likely needed during a future navigation."
        },
        {
          "term": "modulepreload",
          "meaning": "Modulepreload fetches and prepares a JavaScript module before its normal use."
        },
        {
          "term": "fetchpriority",
          "meaning": "Fetchpriority suggests the relative fetching importance of a resource."
        },
        {
          "term": "origin",
          "meaning": "An origin is the combination of scheme, host, and port."
        }
      ],
      "examples": [
        {
          "title": "Inspect a font preload",
          "language": "javascript",
          "environment": "node",
          "code": "const html = '<link rel=\"preload\" href=\"/body.woff2\" as=\"font\" crossorigin>';\n// Supports this single literal tag with double-quoted attributes; does not parse arbitrary HTML.\nfunction inspectFont(tag) {\n  return tag.includes('rel=\"preload\"') && tag.includes('as=\"font\"') && /\\bcrossorigin(?:\\s|>)/.test(tag);\n}\nconsole.log(`font preload ready: ${inspectFont(html)}`);",
          "walkthrough": [
            "Step 1: Store a fixed font preload tag without making a request.",
            "Step 2: State the narrow literal-tag support of this checklist.",
            "Step 3: Accept that tag for inspection.",
            "Step 4: Require a preload relation, font destination, and bare crossorigin attribute.",
            "Step 5: Print whether all three checks pass for this literal tag.",
            "Step 6: The output is \"font preload ready: true\"."
          ],
          "output": "font preload ready: true"
        },
        {
          "title": "Inspect a hero and a future-page hint",
          "language": "javascript",
          "environment": "node",
          "code": "const html = [\n  '<img src=\"/hero.webp\" fetchpriority=\"high\" loading=\"lazy\">',\n  '<link rel=\"prefetch\" href=\"/checkout.html\">'\n].join(\"\\n\");\n// Supports these literal tags and double-quoted attributes; does not implement an HTML parser or scheduler.\nfunction inspect(page) {\n  const hero = page.match(/<img\\b[^>]*>/)[0];\n  const high = hero.includes('fetchpriority=\"high\"');\n  const lazy = hero.includes('loading=\"lazy\"');\n  const future = page.includes('rel=\"prefetch\"');\n  return {conflict: high && lazy, future};\n}\nconsole.log(`hero needs correction: ${inspect(html).conflict}`);\nconst fixed = html.replace(' loading=\"lazy\"', \"\");\nconsole.log(`hero needs correction: ${inspect(fixed).conflict}`);\nconsole.log(`future-page hint retained: ${inspect(fixed).future}`);",
          "walkthrough": [
            "Step 1: Start a fixed HTML string from a small list of tags.",
            "Step 2: Add the intended LCP image with a conflicting lazy-loading setting.",
            "Step 3: Add a prefetch for a likely next page.",
            "Step 4: Join the tags into a single string for inspection.",
            "Step 5: Describe the narrow supported input instead of claiming general parsing.",
            "Step 6: Accept the literal page string.",
            "Step 7: Extract the single image tag this fixture guarantees exists.",
            "Step 8: Check whether the image requests high priority.",
            "Step 9: Check whether it also requests delayed fetching.",
            "Step 10: Check for the future-navigation hint.",
            "Step 11: Return the conflict and future-hint flags.",
            "Step 12: Print the conflict detected in the original tag.",
            "Step 13: Remove the explicit lazy setting from this known fixture.",
            "Step 14: Print the corrected conflict flag.",
            "Step 15: Confirm the unrelated future-page hint remains.",
            "Step 16: The output is \"hero needs correction: true\\nhero needs correction: false\\nfuture-page hint retained: true\"."
          ],
          "output": "hero needs correction: true\nhero needs correction: false\nfuture-page hint retained: true"
        }
      ],
      "keyPoints": [
        "Preload helps resources needed soon on this page.",
        "Font preloads need matching crossorigin settings.",
        "Preconnect prepares an origin; dns-prefetch only resolves its name.",
        "Prefetch targets likely future navigation needs.",
        "Use high fetch priority sparingly for the LCP image.",
        "Keep lazy loading off the LCP image."
      ],
      "commonMistakes": [
        "Preloading many resources until important downloads compete with each other.",
        "Using prefetch for an image needed immediately on the current page.",
        "Expecting a preload tag to execute JavaScript or apply CSS.",
        "Combining loading=\"lazy\" with high priority on the LCP image."
      ],
      "links": [
        {
          "title": "Assist the browser with resource hints",
          "url": "https://web.dev/learn/performance/resource-hints",
          "kind": "article",
          "language": "English",
          "why": "Explains each hint with small tags and practical tradeoffs."
        }
      ]
    },
    {
      "topicId": "wp-caching",
      "summary": "Keep reusable files near the reader so repeat visits need fewer downloads. Give changed files new names so updates still arrive.",
      "syntax": [
        {
          "title": "Response headers for a content-hashed public asset",
          "language": "javascript",
          "code": "const asset = \"/assets/app.3f9a1c2e.js\";\nconst header = \"Cache-Control: public, max-age=31536000, immutable\";",
          "parts": [
            {
              "part": "/assets/app.3f9a1c2e.js",
              "meaning": "The content fingerprint is part of the asset name."
            },
            {
              "part": "public",
              "meaning": "Shared caches may store this public response."
            },
            {
              "part": "max-age=31536000",
              "meaning": "The response stays fresh for one year in seconds."
            },
            {
              "part": "immutable",
              "meaning": "The file will not change while this cached response stays fresh."
            }
          ]
        },
        {
          "title": "HTML response headers",
          "language": "javascript",
          "code": "const policy = \"Cache-Control: no-cache\";\nconst validator = 'ETag: \"page-v2\"';",
          "parts": [
            {
              "part": "no-cache",
              "meaning": "Check the stored HTML with the server before reusing it."
            },
            {
              "part": "ETag: \"page-v2\"",
              "meaning": "This response carries a token for checking whether the HTML changed."
            }
          ]
        },
        {
          "title": "A shared-cache policy for public content",
          "language": "javascript",
          "code": "const policy = \"Cache-Control: public, max-age=0, s-maxage=600, stale-while-revalidate=30\";\nconsole.log(policy);",
          "parts": [
            {
              "part": "max-age=0",
              "meaning": "The browser must treat the response as immediately stale."
            },
            {
              "part": "s-maxage=600",
              "meaning": "Shared caches may reuse the response as fresh for this many seconds."
            },
            {
              "part": "stale-while-revalidate=30",
              "meaning": "A cache may serve an expired response within this window while checking for updates."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Keep copies nearby",
          "points": [
            "A browser cache keeps downloaded files on the reader's device. Think of keeping a spare book at home instead of visiting a library.",
            "A CDN is a network of nearby servers that keep copies of public files. Your origin server supplies the original files.",
            "An edge is a CDN location serving nearby readers. A cache hit finds a usable copy; a miss needs another source.",
            "The REST skill covers Cache-Control and ETag basics; here, apply those rules to static assets, such as scripts, styles, and images."
          ]
        },
        {
          "heading": "Give each version its own name",
          "points": [
            "A content hash is a fingerprint made from file contents. A build tool can put it inside a name, such as app.3f9a1c2e.js.",
            "Changed contents get a different name; unchanged contents can keep theirs. Build settings and related file changes can also affect generated names.",
            "Use Cache-Control: public, max-age=31536000, immutable for public hashed assets. That freshness period is one year, and immutable promises no changes during freshness.",
            "Vite normally writes generated assets under /assets with hashes. Files copied from its public directory keep their names and need separate policies."
          ]
        },
        {
          "heading": "Keep HTML ready for updates",
          "points": [
            "HTML names the current assets, so avoid a long freshness period there. Use no-cache when each reuse must check for changes.",
            "Revalidation means checking a stored response before using it again. An ETag identifies its version; an unchanged response can produce status 304.",
            "That answer allows reuse of the stored body without downloading it again. A changed HTML response points readers toward new asset names.",
            "A fixed asset name with a long lifetime can leave readers using old code. Clearing an edge cannot erase their browser copies."
          ]
        },
        {
          "heading": "Separate the cache layers",
          "points": [
            "A purge removes copies from a CDN. Use it for mistakes or urgent changes, rather than making every release depend on it.",
            "s-maxage sets freshness for shared caches instead of the browser. It overrides max-age there, so their lifetimes can differ.",
            "stale-while-revalidate allows an expired copy briefly while a cache checks for updates. Use it only when temporarily old content is acceptable.",
            "A service worker is a browser background script with a separate programmable cache layer. Its update policy must agree with your release plan."
          ]
        },
        {
          "heading": "Read the examples",
          "points": [
            "The first example treats cache selection like the spare book: reuse the copy only while its fixed freshness allowance remains.",
            "The second example checks a saved HTML version, then compares asset names. It shows why changed names avoid overwriting fresh copies.",
            "Both helpers use supplied values and omit real cache machinery. Real systems also consider response age, request rules, and storage limits."
          ]
        }
      ],
      "terms": [
        {
          "term": "browser cache",
          "meaning": "A browser cache stores responses on the reader's device for possible reuse."
        },
        {
          "term": "CDN",
          "meaning": "A CDN keeps public file copies at servers near readers."
        },
        {
          "term": "origin server",
          "meaning": "The origin server supplies the original response behind cached copies."
        },
        {
          "term": "edge",
          "meaning": "An edge is a CDN location that serves nearby readers."
        },
        {
          "term": "content hash",
          "meaning": "A content hash is a fingerprint derived from file contents."
        },
        {
          "term": "purge",
          "meaning": "A purge removes selected copies from a shared cache."
        }
      ],
      "examples": [
        {
          "title": "Reuse a fresh asset",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from \"node:assert/strict\";\n// Supports supplied response ages; omits HTTP age calculation and request rules.\nfunction source(ageSeconds, maxAgeSeconds) {\n  return ageSeconds < maxAgeSeconds ? \"browser cache\" : \"revalidate\";\n}\nconst result = source(20, 31536000);\nassert.equal(result, \"browser cache\");\nconsole.log(result);",
          "walkthrough": [
            "Step 1: Import an assertion helper to check the fixed result.",
            "Step 2: Read the limits of this freshness helper.",
            "Step 3: Start a helper that receives an already calculated response age.",
            "Step 4: Reuse the copy only while its freshness lifetime exceeds its age.",
            "Step 5: Compare a fixed age with the configured asset lifetime.",
            "Step 6: Check that this fresh copy can be reused.",
            "Step 7: Print the chosen source.",
            "Step 8: The output is browser cache."
          ],
          "output": "browser cache"
        },
        {
          "title": "Refresh HTML and discover a new asset name",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from \"node:assert/strict\";\n// Supports one GET validator and exact asset names; omits real HTTP and cache age.\nfunction htmlStatus(savedTag, currentTag) {\n  return savedTag === currentTag ? 304 : 200;\n}\nconst savedTag = '\"page-v1\"';\nconst cachedAssets = new Set([\"/assets/app.3f9a1c2e.js\"]);\nconst nextAsset = \"/assets/app.8b7d6c5e.js\";\nassert.equal(htmlStatus(savedTag, savedTag), 304);\nconsole.log(`unchanged HTML: ${htmlStatus(savedTag, savedTag)}`);\nconsole.log(`changed HTML: ${htmlStatus(savedTag, '\"page-v2\"')}`);\nconsole.log(`new asset cached: ${cachedAssets.has(nextAsset)}`);",
          "walkthrough": [
            "Step 1: Import an assertion helper to verify the decisions.",
            "Step 2: Read the limits of this local version comparison.",
            "Step 3: Start a helper for a conditional HTML read.",
            "Step 4: Return unchanged status for matching tags and a new body status otherwise.",
            "Step 5: Store a fixed validator for the saved HTML.",
            "Step 6: Represent one stored asset by its exact name.",
            "Step 7: Give the changed asset a different fixed name.",
            "Step 8: Check that unchanged HTML can reuse its body.",
            "Step 9: Print the unchanged HTML result.",
            "Step 10: Print the result when the HTML validator changes.",
            "Step 11: Show that the old asset copy does not satisfy the new name.",
            "Step 12: The output is unchanged HTML: 304; changed HTML: 200; new asset cached: false."
          ],
          "output": "unchanged HTML: 304\nchanged HTML: 200\nnew asset cached: false"
        }
      ],
      "keyPoints": [
        "Give changed asset contents new names.",
        "Cache public hashed assets for a long time.",
        "Revalidate HTML so it can name new assets.",
        "A CDN purge cannot clear browser copies.",
        "Service worker caches need their own update policy."
      ],
      "commonMistakes": [
        "Giving fixed asset names a year of freshness can hide updates.",
        "Treating no-cache as no-store confuses revalidation with refusing storage.",
        "Marking personal responses public can expose them through shared caches."
      ],
      "links": [
        {
          "title": "Prevent unnecessary network requests with the HTTP Cache",
          "url": "https://web.dev/articles/http-cache",
          "kind": "article",
          "language": "English",
          "why": "Explains repeat visits and separate policies for versioned files and HTML."
        }
      ]
    },
    {
      "topicId": "wp-bundle",
      "summary": "A bundle report shows which code makes a download large. Use it to remove unused code and judge each dependency's real cost.",
      "syntax": [
        {
          "title": "Import one function from an ES module package",
          "language": "javascript",
          "code": "import { debounce } from \"lodash-es\";\nconst onSearch = debounce(() => console.log(\"search\"), 250);",
          "parts": [
            {
              "part": "{ debounce }",
              "meaning": "A named import requests this exported function."
            },
            {
              "part": "\"lodash-es\"",
              "meaning": "This package exposes ES modules that build tools can analyze."
            },
            {
              "part": "250",
              "meaning": "This example waits this many milliseconds after the latest call."
            }
          ]
        },
        {
          "title": "Default import from a per-function package path",
          "language": "javascript",
          "code": "import debounce from \"lodash/debounce\";\nconst onSearch = debounce(() => console.log(\"search\"), 250);",
          "parts": [
            {
              "part": "debounce",
              "meaning": "This default import receives the function provided by the selected package path."
            },
            {
              "part": "\"lodash/debounce\"",
              "meaning": "A per-function path avoids requesting the package's main entry; resolution depends on the build setup."
            }
          ]
        },
        {
          "title": "Package metadata declaration as a JavaScript string",
          "language": "javascript",
          "code": "const packageJson = '{\"sideEffects\": false}';\nconsole.log(packageJson);",
          "parts": [
            {
              "part": "\"sideEffects\": false",
              "meaning": "This promises that evaluating unused package files has no required external effects."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Count what the browser receives",
          "points": [
            "A bundle is JavaScript prepared for the browser to download, parse, and run. Parsing means reading code into a usable internal form.",
            "Think of packing a suitcase: every unused item adds weight. An unused dependency, meaning an added package, can add code you never need.",
            "On slower phones, parsing and running can cost more time than downloading. A small compressed download does not guarantee cheap execution.",
            "Record raw size before transfer compression and gzip size after it. Keep units consistent, and compare production builds made with matching settings."
          ]
        },
        {
          "heading": "Find the largest pieces",
          "points": [
            "A bundle visualizer draws boxes whose areas represent code size. Start with the largest boxes, then check which packages and files they contain.",
            "For a compatible Vite build, rollup-plugin-visualizer can produce a report. Enable gzipSize, run the production build, and open the generated stats.html.",
            "Look for duplicate package versions and expensive features used on few pages. Check the import path that caused each large box to appear.",
            "The first example adds sizes for separate output files, like suitcase contents. Adding per-module gzip estimates would not reliably predict whole-file compression."
          ]
        },
        {
          "heading": "Understand what can disappear",
          "points": [
            "Tree shaking removes code whose exports are unused. An export is a value that a module makes available to other files.",
            "ES modules use import and export, exposing relationships before execution. CommonJS require calls are harder to analyze and often limit this removal.",
            "A side effect changes something outside a file's exported values. Setting sideEffects: false promises unused files can be skipped safely.",
            "That declaration is not always required, and named imports are not mandatory. Tools can remove other unused exports when their analysis proves safety."
          ]
        },
        {
          "heading": "Choose imports and packages carefully",
          "points": [
            "import { debounce } from \"lodash-es\" exposes one named function. A per-function import uses the default export from \"lodash/debounce\" instead.",
            "import _ from \"lodash\" uses the broad package entry and often retains much more code. Inspect the built result before promising exact savings.",
            "Check Bundlephobia before adding a package, then verify your actual build. A date or chart library may have a smaller suitable replacement.",
            "Prefer built-in Intl, fetch, or structuredClone when they meet your needs. Avoid adding package code just to duplicate an available platform feature."
          ]
        },
        {
          "heading": "Read the savings honestly",
          "points": [
            "Minification shortens code, while dead code removal deletes code that cannot affect results. Production builds usually apply these steps through configured tools.",
            "The second example compares fixed reports before and after replacing a package. It subtracts both sizes without pretending to perform tree shaking.",
            "After a real change, confirm required behavior still works and review startup work. Smaller files help, but retained code can still run slowly."
          ]
        }
      ],
      "terms": [
        {
          "term": "bundle",
          "meaning": "A bundle is JavaScript prepared for delivery to a browser."
        },
        {
          "term": "dependency",
          "meaning": "A dependency is a package your code relies on."
        },
        {
          "term": "tree shaking",
          "meaning": "Tree shaking removes unused exported code when the build tool can prove removal is safe."
        },
        {
          "term": "side effect",
          "meaning": "A side effect changes something beyond a file's exported values."
        },
        {
          "term": "bundle visualizer",
          "meaning": "A bundle visualizer shows which files and packages occupy space in built code."
        },
        {
          "term": "minification",
          "meaning": "Minification shortens code while preserving its behavior."
        }
      ],
      "examples": [
        {
          "title": "Add sizes from a tiny report",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from \"node:assert/strict\";\n// Supports separate output-file sizes in bytes; does not build or compress code.\nfunction total(report, field) {\n  return report.reduce((sum, item) => sum + item[field], 0);\n}\nconst report = [{ raw: 12000, gzip: 4000 }, { raw: 8000, gzip: 3000 }];\nassert.equal(total(report, \"raw\"), 20000);\nconsole.log(`raw: ${total(report, \"raw\")} bytes`);\nconsole.log(`gzip: ${total(report, \"gzip\")} bytes`);",
          "walkthrough": [
            "Step 1: Import an assertion helper to check the totals.",
            "Step 2: Read the limits of this report helper.",
            "Step 3: Start a helper that selects one size field.",
            "Step 4: Add that field across all entries from a zero starting value.",
            "Step 5: Supply fixed raw and gzip sizes in bytes.",
            "Step 6: Check the raw byte total.",
            "Step 7: Print the size before transfer compression.",
            "Step 8: Print the separately supplied compressed total.",
            "Step 9: The output is raw: 20000 bytes; gzip: 7000 bytes."
          ],
          "output": "raw: 20000 bytes\ngzip: 7000 bytes"
        },
        {
          "title": "Compare a dependency replacement",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from \"node:assert/strict\";\n// Supports separate output-file reports; does not infer tree shaking or runtime cost.\nfunction total(report, field) {\n  return report.reduce((sum, item) => sum + item[field], 0);\n}\nconst before = [\n  { name: \"screen\", raw: 24000, gzip: 8000 },\n  { name: \"date-tools\", raw: 90000, gzip: 30000 }\n];\nconst after = [\n  { name: \"screen\", raw: 24000, gzip: 8000 },\n  { name: \"date-helper\", raw: 6000, gzip: 2000 }\n];\nconst rawSaved = total(before, \"raw\") - total(after, \"raw\");\nconst gzipSaved = total(before, \"gzip\") - total(after, \"gzip\");\nassert.equal(rawSaved, 84000);\nconsole.log(`raw saved: ${rawSaved} bytes`);\nconsole.log(`gzip saved: ${gzipSaved} bytes`);",
          "walkthrough": [
            "Step 1: Import an assertion helper for the computed savings.",
            "Step 2: Read what the comparison can and cannot establish.",
            "Step 3: Start a helper for adding a report column.",
            "Step 4: Add every entry for the requested size field.",
            "Step 5: Start the fixed report before replacing a package.",
            "Step 6: Include unchanged screen code in bytes.",
            "Step 7: Include the original broad date package.",
            "Step 8: Start the fixed report after the replacement.",
            "Step 9: Keep the screen code identical for this comparison.",
            "Step 10: Include the smaller replacement helper.",
            "Step 11: Subtract the new raw total from the previous total.",
            "Step 12: Calculate compressed savings independently.",
            "Step 13: Check the expected raw savings.",
            "Step 14: Print how much raw code was removed.",
            "Step 15: Print the fixed transfer-size savings.",
            "Step 16: The output is raw saved: 84000 bytes; gzip saved: 28000 bytes."
          ],
          "output": "raw saved: 84000 bytes\ngzip saved: 28000 bytes"
        }
      ],
      "keyPoints": [
        "Compare production raw and gzip sizes.",
        "Inspect large report boxes and duplicate versions.",
        "ES modules make unused exports easier to remove.",
        "Only declare sideEffects: false when it is true.",
        "Verify import savings in the actual build."
      ],
      "commonMistakes": [
        "A named import from a broad CommonJS entry does not guarantee a small bundle.",
        "Marking files with required setup effects as side-effect free can break behavior.",
        "Comparing a development file with a production report gives misleading savings."
      ],
      "links": [
        {
          "title": "Reduce JavaScript payloads with tree shaking",
          "url": "https://web.dev/articles/reduce-javascript-payloads-with-tree-shaking",
          "kind": "article",
          "language": "English",
          "why": "Connects smaller downloads with unused exports and JavaScript processing costs."
        }
      ]
    },
    {
      "topicId": "wp-split",
      "summary": "Load the code needed for the current screen first. Fetch other features when readers are likely to use them.",
      "syntax": [
        {
          "title": "Dynamic import and a named export",
          "language": "javascript",
          "code": "const feature = await import(\"./chart.mjs\");\nfeature.draw();",
          "parts": [
            {
              "part": "import(\"./chart.mjs\")",
              "meaning": "Request the module when execution reaches this expression."
            },
            {
              "part": "await",
              "meaning": "Wait for module loading and evaluation to finish before continuing."
            },
            {
              "part": "feature.draw()",
              "meaning": "Call the named export through the returned module object."
            }
          ]
        },
        {
          "title": "Reuse one loading promise",
          "language": "javascript",
          "code": "let pending;\nconst loadEditor = () => pending ??= import(\"./editor.mjs\");",
          "parts": [
            {
              "part": "pending",
              "meaning": "Keep the shared loading promise so callers can reuse it."
            },
            {
              "part": "??=",
              "meaning": "Assign only when the saved value is null or undefined."
            },
            {
              "part": "loadEditor",
              "meaning": "Call this loader on likely intent and again when the feature is needed."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Carry only what this screen needs",
          "points": [
            "Code splitting divides built JavaScript into separately loadable chunks. A chunk is a generated file containing part of the program.",
            "Think of opening one drawer instead of emptying a whole cabinet. The first screen should receive its drawer of code first.",
            "Lazy loading waits until a feature is needed before requesting its code. This can reduce initial downloading and startup execution.",
            "It does not remove that feature's cost forever. Readers who open it still need its code and may notice the later wait."
          ]
        },
        {
          "heading": "Ask for a module later",
          "points": [
            "Dynamic import() requests a module during execution and returns a promise. That promise represents the eventual success or failure of loading.",
            "On success, the promise gives a module namespace object containing exports. Use await before reading those exports or calling their functions.",
            "Bundlers can turn a supported dynamic import into a separate chunk. Use clear import paths that your build tool can analyze.",
            "The first example imports an in-memory data URL module. It demonstrates the returned exports without pretending to produce a browser build."
          ]
        },
        {
          "heading": "Choose useful boundaries",
          "points": [
            "Route-level splitting loads code for a visited page separately. Start there because readers usually need only a small part of the site.",
            "React.lazy and Suspense provide component loading and waiting states, as covered in the React skill; use those patterns at suitable boundaries.",
            "Good candidates include a heavy chart, editor, admin area, or rarely opened modal. Keep essential first-screen controls available without an extra wait.",
            "Avoid splitting every tiny helper into another file. Each separately fetched chunk can add request overhead and another dependency on successful loading."
          ]
        },
        {
          "heading": "Prepare likely features early",
          "points": [
            "A click-triggered import starts only after the click. Show a useful waiting state so the reader knows the feature is opening.",
            "Preload likely feature code on hover or during spare browser time. Respect touch users and avoid eagerly downloading every possible destination.",
            "The second example reuses one pending promise for preparation and opening. Like the drawer comparison, it prepares only the requested feature.",
            "Starting import() also evaluates the module, so preparation can run its setup code. Keep such setup cheap and safe before user interaction."
          ]
        },
        {
          "heading": "Handle releases and failures",
          "points": [
            "A deployment can remove an old hashed chunk while an open page still names it. Failure wording can include Failed to fetch dynamically imported module.",
            "Catch failures, offer recovery, and preserve unsaved work before reloading. A retry cannot restore a deleted file; retain older assets when practical.",
            "Vite and Rollup can emit hashed chunks; Rollup offers manualChunks for grouping libraries. Current Vite documents build.rolldownOptions.output.codeSplitting instead.",
            "Match chunk settings to your installed build tool, rather than copying an older configuration. Revalidate HTML so new visits receive current asset references."
          ]
        }
      ],
      "terms": [
        {
          "term": "code splitting",
          "meaning": "Code splitting divides built code into files that can load separately."
        },
        {
          "term": "chunk",
          "meaning": "A chunk is a generated file holding part of a built program."
        },
        {
          "term": "lazy loading",
          "meaning": "Lazy loading delays a resource until it is needed."
        },
        {
          "term": "dynamic import",
          "meaning": "A dynamic import loads a module when execution reaches an import() expression."
        },
        {
          "term": "promise",
          "meaning": "A promise represents an operation that can later succeed or fail."
        },
        {
          "term": "module namespace object",
          "meaning": "A module namespace object exposes the values exported by a loaded module."
        }
      ],
      "examples": [
        {
          "title": "Load one module when asked",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from \"node:assert/strict\";\n// Supports one in-memory ES module; does not model chunk files or downloads.\nasync function loadFeature() {\n  return import(\"data:text/javascript,export const label = 'Chart ready';\");\n}\nconsole.log(\"Before opening\");\nconst feature = await loadFeature();\nassert.equal(feature.label, \"Chart ready\");\nconsole.log(feature.label);",
          "walkthrough": [
            "Step 1: Import an assertion helper to check the module result.",
            "Step 2: Read the limits of this dynamic import example.",
            "Step 3: Start a loader that returns the imported module.",
            "Step 4: Import a fixed module from text held inside the URL.",
            "Step 5: Print before asking for the feature.",
            "Step 6: Load the feature and wait for its exports.",
            "Step 7: Check the named export.",
            "Step 8: Print the loaded feature label.",
            "Step 9: The output is Before opening; Chart ready."
          ],
          "output": "Before opening\nChart ready"
        },
        {
          "title": "Share preparation and opening work",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from \"node:assert/strict\";\nlet starts = 0;\nlet pending;\n// Supports successful promise reuse; omits retries, browser events, and download time.\nfunction loadEditor() {\n  if (!pending) {\n    starts += 1;\n    pending = import(\"data:text/javascript,export const open = () => 'Editor ready';\");\n  }\n  return pending;\n}\nconst prepared = loadEditor();\nconst opened = loadEditor();\nassert.equal(prepared, opened);\nconst editor = await opened;\nconsole.log(`loader starts: ${starts}`);\nconsole.log(editor.open());",
          "walkthrough": [
            "Step 1: Import an assertion helper to check promise sharing.",
            "Step 2: Count loader starts using a fixed initial value.",
            "Step 3: Reserve a place for the loading promise.",
            "Step 4: Read the limits of this preparation helper.",
            "Step 5: Start the helper used by both preparation and opening.",
            "Step 6: Only create a loading operation when none is saved.",
            "Step 7: Count this one loading start.",
            "Step 8: Save the promise for a fixed in-memory editor module.",
            "Step 9: Return the same promise to every caller.",
            "Step 10: Represent likely intent by starting preparation.",
            "Step 11: Represent opening the feature while preparation is already pending.",
            "Step 12: Verify that both callers share one promise.",
            "Step 13: Wait for the module before using its function.",
            "Step 14: Print the number of operations started by the helper.",
            "Step 15: Print the editor function result.",
            "Step 16: The output is loader starts: 1; Editor ready."
          ],
          "output": "loader starts: 1\nEditor ready"
        }
      ],
      "keyPoints": [
        "Start by splitting routes and heavy optional features.",
        "import() returns a promise for module exports.",
        "A later download can create a later wait.",
        "Preparation through import() also evaluates the module.",
        "Handle missing old chunks and protect unsaved work."
      ],
      "commonMistakes": [
        "Splitting tiny files can add overhead without useful startup savings.",
        "Preloading every feature can cancel the benefit of lazy loading.",
        "Reloading repeatedly after chunk failures can trap readers in a loop."
      ],
      "links": [
        {
          "title": "Code-split JavaScript",
          "url": "https://web.dev/learn/performance/code-split-javascript",
          "kind": "article",
          "language": "English",
          "why": "Introduces delayed code loading and the cost of starting with too much JavaScript."
        }
      ]
    },
    {
      "topicId": "wp-mainthread",
      "summary": "Long stretches of JavaScript can delay clicks and screen updates. Reduce the work, share it across turns, or move suitable calculations to a worker.",
      "syntax": [
        {
          "title": "Browser yield with a fallback",
          "language": "javascript",
          "code": "async function yieldToBrowser() {\n  if (globalThis.scheduler?.yield) {\n    await globalThis.scheduler.yield();\n  } else {\n    await new Promise(resolve => setTimeout(resolve, 0));\n  }\n}",
          "parts": [
            {
              "part": "globalThis.scheduler?.yield",
              "meaning": "Check whether the browser provides the yield method."
            },
            {
              "part": "await globalThis.scheduler.yield()",
              "meaning": "Pause this function until a future task can continue it."
            },
            {
              "part": "setTimeout(resolve, 0)",
              "meaning": "Queue a timer fallback without promising an immediate continuation."
            }
          ]
        },
        {
          "title": "Browser worker creation and transferable data",
          "language": "javascript",
          "code": "const worker = new Worker(new URL(\"./compute.mjs\", import.meta.url), { type: \"module\" });\nconst buffer = new ArrayBuffer(8);\nworker.postMessage(buffer, [buffer]);",
          "parts": [
            {
              "part": "new Worker",
              "meaning": "Start a browser worker for code that does not need the DOM."
            },
            {
              "part": "{ type: \"module\" }",
              "meaning": "Interpret the worker source as an ES module."
            },
            {
              "part": "[buffer]",
              "meaning": "Transfer ownership of this buffer instead of copying its contents."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Share one busy counter",
          "points": [
            "The main thread handles page JavaScript and much rendering work. Think of one shop counter serving calculations, clicks, and screen updates.",
            "Style calculation, layout, and paint can compete with your handlers there. A running task prevents the counter from immediately serving another click.",
            "A task is one scheduled piece of work; a long task lasts more than 50 milliseconds. Shorter tasks can still delay input.",
            "INP includes waiting before a handler, its processing time, and presentation delay before the next paint. Existing work can increase that initial wait."
          ]
        },
        {
          "heading": "Do less before dividing work",
          "points": [
            "First remove unnecessary calculations and repeated updates. Moving useless work elsewhere still uses processing capacity and can waste power.",
            "Debounce means waiting for a pause before handling repeated calls. It suits search preparation, but delaying immediate feedback can make a control frustrating.",
            "Keep heavy computation out of component rendering. The React skill covers re-render costs and memoization; apply those techniques only where measured work matters.",
            "The first example computes a click's wait from a fixed task end. It models the busy counter without measuring your computer's speed."
          ]
        },
        {
          "heading": "Leave gaps between batches",
          "points": [
            "Yielding means letting the browser handle other work before continuing. Divide a large loop into batches and yield between them.",
            "Where available, await scheduler.yield() continues in a future task. A setTimeout fallback also yields, although its timing and scheduling priority differ.",
            "requestIdleCallback schedules low-priority work during spare time, where supported. It may be delayed, so avoid relying on it for urgent visible feedback.",
            "Awaiting an already resolved promise does not provide the same rendering opportunity. Use a real task boundary, and keep each batch small."
          ]
        },
        {
          "heading": "Move suitable calculations away",
          "points": [
            "A Web Worker runs JavaScript separately from the page thread. It cannot directly read or change the DOM, the page structure discussed earlier.",
            "postMessage sends messages between threads. Structured clone copies supported values by default; functions cannot be sent this way.",
            "Transferring an ArrayBuffer moves ownership without copying its contents. The original buffer becomes detached, so the sender must stop using its data.",
            "The second example uses node:worker_threads to show messaging and transfer. Browser workers use different creation and message APIs, despite the shared idea."
          ]
        },
        {
          "heading": "Choose by the kind of work",
          "points": [
            "Use a worker for substantial calculations with manageable message costs. Small jobs may cost more to coordinate than they save on the page thread.",
            "Keep DOM updates on the page thread and batch them carefully. A worker does not remove the cost of applying its answer to the page.",
            "CSS transform and opacity animations can run through compositing away from the main thread when eligible. Other effects can still require main-thread work.",
            "Like opening another counter, a worker helps only suitable jobs. After changes, check interaction traces rather than assuming every long task caused poor INP."
          ]
        }
      ],
      "terms": [
        {
          "term": "task",
          "meaning": "A task is a piece of work scheduled for the browser to run."
        },
        {
          "term": "long task",
          "meaning": "A long task occupies the main thread for more than 50 milliseconds."
        },
        {
          "term": "debounce",
          "meaning": "To debounce calls is to wait for a pause before running their shared handler."
        },
        {
          "term": "yielding",
          "meaning": "Yielding allows other browser work to run before a function continues."
        },
        {
          "term": "Web Worker",
          "meaning": "A Web Worker runs JavaScript separately without direct access to page elements."
        },
        {
          "term": "transfer",
          "meaning": "A transfer moves ownership of supported data between execution contexts without copying its contents."
        }
      ],
      "examples": [
        {
          "title": "Calculate waiting behind a fixed task",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from \"node:assert/strict\";\n// Supports one running task and one click; does not calculate a page INP value.\nfunction inputWait(taskEnd, clickAt) {\n  return Math.max(0, taskEnd - clickAt);\n}\nconst taskDuration = 80;\nconst wait = inputWait(taskDuration, 30);\nassert.equal(wait, 50);\nconsole.log(`long task: ${taskDuration > 50}`);\nconsole.log(`input wait: ${wait} ms`);",
          "walkthrough": [
            "Step 1: Import an assertion helper to check the calculated wait.",
            "Step 2: Read the limits of this waiting model.",
            "Step 3: Receive fixed positions on an imaginary millisecond timeline.",
            "Step 4: Count the remaining busy time without allowing a negative wait.",
            "Step 5: Set the fixed duration of a task starting at zero.",
            "Step 6: Place the click while that task is still running.",
            "Step 7: Check the remaining wait computed from the fixed values.",
            "Step 8: Print whether the supplied task exceeds the long-task threshold.",
            "Step 9: Print the simulated input wait.",
            "Step 10: The output is long task: true; input wait: 50 ms."
          ],
          "output": "long task: true\ninput wait: 50 ms"
        },
        {
          "title": "Transfer numbers to a worker",
          "language": "javascript",
          "environment": "node",
          "code": "import { Worker } from \"node:worker_threads\";\nimport { once } from \"node:events\";\n// Supports one transferred integer array; does not model browser rendering or speed.\nasync function sumElsewhere() {\n  const source = `\n    import { parentPort } from \"node:worker_threads\";\n    parentPort.once(\"message\", buffer => {\n      const total = new Int32Array(buffer).reduce((sum, n) => sum + n, 0);\n      parentPort.postMessage(total);\n      parentPort.close();\n    });\n  `;\n  const worker = new Worker(new URL(`data:text/javascript,${encodeURIComponent(source)}`));\n  const reply = once(worker, \"message\");\n  const numbers = new Int32Array([4, 5, 6]);\n  worker.postMessage(numbers.buffer, [numbers.buffer]);\n  const detached = numbers.buffer.byteLength === 0;\n  const [total] = await reply;\n  await worker.terminate();\n  return { total, detached };\n}\nconst result = await sumElsewhere();\nconsole.log(`sum: ${result.total}`);\nconsole.log(`sender detached: ${result.detached}`);",
          "walkthrough": [
            "Step 1: Import the Node worker constructor for a local computation.",
            "Step 2: Import a helper that waits for one event.",
            "Step 3: Read the limits of this worker helper.",
            "Step 4: Start a helper that waits for the worker result.",
            "Step 5: Start an in-memory ES module for the worker.",
            "Step 6: Import the worker connection to its parent.",
            "Step 7: Wait for one transferred buffer.",
            "Step 8: Read the transferred integers and add them.",
            "Step 9: Send the numeric result back to the parent.",
            "Step 10: Close the message channel when the calculation is finished.",
            "Step 11: Finish the worker source string.",
            "Step 12: Start a module worker from the local source text.",
            "Step 13: Register for the answer before sending work.",
            "Step 14: Create fixed integers in their own transferable buffer.",
            "Step 15: Transfer ownership of the underlying buffer to the worker.",
            "Step 16: Check that transfer detached the sender's buffer.",
            "Step 17: Wait for the worker answer without measuring elapsed time.",
            "Step 18: Ensure the local worker has stopped before returning.",
            "Step 19: Return fixed-result data for printing in a stable order.",
            "Step 20: Run the local calculation and wait for completion.",
            "Step 21: Print the computed sum.",
            "Step 22: Print whether ownership moved away from the sender.",
            "Step 23: The output is sum: 15; sender detached: true."
          ],
          "output": "sum: 15\nsender detached: true"
        }
      ],
      "keyPoints": [
        "A long task lasts more than 50 milliseconds.",
        "Input delay is only one part of interaction latency.",
        "Reduce work before splitting or moving it.",
        "Yield between batches through a future task.",
        "Workers cannot directly update the DOM.",
        "Transferred buffers are detached on the sender."
      ],
      "commonMistakes": [
        "Awaiting Promise.resolve() in a loop does not create a new browser task.",
        "Sending tiny jobs to a new worker can add unnecessary coordination cost.",
        "Treating every transform animation as guaranteed off-thread execution ignores rendering conditions."
      ],
      "links": [
        {
          "title": "Optimize long tasks",
          "url": "https://web.dev/articles/optimize-long-tasks",
          "kind": "article",
          "language": "English",
          "why": "Uses concrete scheduling examples to explain why clicks wait and how yielding helps."
        }
      ]
    },
    {
      "topicId": "wp-thirdparty",
      "summary": "Scripts supplied by outside services can slow your page and introduce failures. Measure their value and cost before keeping them.",
      "syntax": [
        {
          "title": "External classic script tags and a connection hint",
          "language": "javascript",
          "code": "const independent = '<script async src=\"https://metrics.example/count.js\"></script>';\nconst ordered = '<script defer src=\"https://support.example/widget.js\"></script>';\nconst connection = '<link rel=\"preconnect\" href=\"https://metrics.example\">';",
          "parts": [
            {
              "part": "async",
              "meaning": "Download alongside HTML processing and execute when ready; execution order is not guaranteed."
            },
            {
              "part": "defer",
              "meaning": "Download alongside HTML processing and execute after parsing, preserving document order among deferred classic scripts."
            },
            {
              "part": "preconnect",
              "meaning": "Ask the browser to prepare a connection early for an essential host."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Count the passengers",
          "points": [
            "Third-party scripts come from another origin, meaning another scheme, host, or port. They are extra passengers sharing your page's limited space.",
            "Examples include analytics, chat widgets, ads, tag managers, social buttons, and A/B tools that compare alternative experiences. Each can add requests.",
            "The main thread runs page JavaScript and much drawing work. Outside scripts can occupy it, shift content, or delay and break features.",
            "They also affect privacy and consent. Third-party script security was covered in the Web security skill; apply those checks before adding services."
          ]
        },
        {
          "heading": "Measure and reduce",
          "points": [
            "Open DevTools, then Network; right-click a request-table heading, enable Domain, and click Domain to sort requests together. Group costs by domain.",
            "Record in Performance; inspect Summary's 1st / 3rd party table. Check Lighthouse's Third parties insight; the older third-party audit has moved.",
            "Remove unused passengers, as the example does. Use async or defer; postpone optional scripts until interaction is possible or someone requests them.",
            "A facade is a static image replacing a player or map until clicked. Self-host when licensed; preconnect essential hosts and budget outside costs."
          ]
        }
      ],
      "terms": [
        {
          "term": "third-party script",
          "meaning": "This script is supplied by an outside service and runs on your page."
        },
        {
          "term": "origin",
          "meaning": "An origin is the combination of a URL's scheme, host, and port."
        },
        {
          "term": "main thread",
          "meaning": "This browser execution path handles page JavaScript and much of the work needed to draw changes."
        },
        {
          "term": "facade",
          "meaning": "A lightweight placeholder loads the full embedded feature only when requested."
        }
      ],
      "examples": [
        {
          "title": "Remove an unused passenger",
          "language": "javascript",
          "environment": "node",
          "code": "import console from 'node:console';\n// Adds fixed script transfer sizes; does not model requests, execution, or consent.\nfunction totalKB(scripts) {\n  return scripts.reduce((sum, script) => sum + script.kb, 0);\n}\nconst scripts = [{kb: 40, used: true}, {kb: 90, used: false}];\nconst kept = scripts.filter(script => script.used);\nconsole.log(`Before: ${totalKB(scripts)} KB`);\nconsole.log(`After: ${totalKB(kept)} KB`);",
          "walkthrough": [
            "Step 1: Import the built-in console module so this file can print its results.",
            "Step 2: The comment explains that this passenger model counts invented transfer sizes only.",
            "Step 3: Define a helper that totals the supplied scripts.",
            "Step 4: Add each fixed size to a running total starting at zero.",
            "Step 5: Store an essential script and an unused script with fixed sizes.",
            "Step 6: Keep scripts marked as used so the unused passenger leaves.",
            "Step 7: Print the original total to establish the starting cost.",
            "Step 8: Print the remaining total to show the saving.",
            "Step 9: The output is Before: 130 KB, followed by After: 40 KB on a new line."
          ],
          "output": "Before: 130 KB\nAfter: 40 KB"
        }
      ],
      "keyPoints": [
        "Count transfer cost, main thread work, layout shifts, privacy effects, and failure risk.",
        "Sorting Network requests by Domain provides domain groups without a special group-by-domain button.",
        "Current Lighthouse insights replace older audit screens; use Third parties to identify outside resources.",
        "Async and defer change scheduling; scripts still consume execution time.",
        "Use a facade for optional embeds and a separate budget for third-party costs.",
        "Self-hosting changes delivery control but leaves the script's execution and maintenance costs."
      ],
      "commonMistakes": [
        "Adding async does not make heavy JavaScript stop blocking the main thread when it executes.",
        "Keeping an unused widget makes every visitor pay for a feature nobody needs.",
        "Preconnecting every outside host wastes connection work instead of prioritizing essential services."
      ],
      "links": [
        {
          "title": "Third-party JavaScript performance",
          "url": "https://web.dev/articles/third-party-javascript",
          "kind": "article",
          "language": "English",
          "why": "Explains common outside scripts and their practical performance costs."
        }
      ]
    },
    {
      "topicId": "wp-images",
      "summary": "Send images with suitable dimensions and formats. Load important images early and delay images that readers cannot yet see.",
      "syntax": [
        {
          "title": "An important image tag stored as a JavaScript string",
          "language": "javascript",
          "code": "const hero = '<img src=\"/hero-800.avif\" width=\"800\" height=\"600\" fetchpriority=\"high\" decoding=\"async\" alt=\"Mountain trail\">';\nconsole.log(hero);",
          "parts": [
            {
              "part": "width=\"800\" height=\"600\"",
              "meaning": "Provide the source aspect ratio so the browser can reserve space."
            },
            {
              "part": "fetchpriority=\"high\"",
              "meaning": "Hint that this important image should receive higher fetch priority."
            },
            {
              "part": "decoding=\"async\"",
              "meaning": "Allow other content to appear without waiting for this image to decode."
            }
          ]
        },
        {
          "title": "A later image tag stored as a JavaScript string",
          "language": "javascript",
          "code": "const photo = '<img src=\"/detail-400.webp\" width=\"400\" height=\"300\" loading=\"lazy\" decoding=\"async\" alt=\"Trail sign\">';\nconsole.log(photo);",
          "parts": [
            {
              "part": "loading=\"lazy\"",
              "meaning": "Let the browser delay a later image until it approaches the visible area."
            },
            {
              "part": "src=\"/detail-400.webp\"",
              "meaning": "Point to a separately cacheable image with suitable dimensions."
            }
          ]
        },
        {
          "title": "Format fallback markup stored as JavaScript strings",
          "language": "javascript",
          "code": "const picture = \"<picture>\" +\n  '<source type=\"image/avif\" srcset=\"/trail.avif\">' +\n  '<source type=\"image/webp\" srcset=\"/trail.webp\">' +\n  '<img src=\"/trail.jpg\" width=\"800\" height=\"600\" alt=\"Mountain trail\">' +\n  \"</picture>\";",
          "parts": [
            {
              "part": "type=\"image/avif\"",
              "meaning": "Offer AVIF to browsers that support it."
            },
            {
              "part": "type=\"image/webp\"",
              "meaning": "Offer WebP when that source is the first suitable choice."
            },
            {
              "part": "src=\"/trail.jpg\"",
              "meaning": "Keep a fallback source on the image element."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Send a picture that fits",
          "points": [
            "Images often make up the largest share of page downloads. Think of carrying a poster when the reader only needs a postcard.",
            "A photo with 4000 pixels across wastes data in many 400-pixel boxes. Screen density affects the useful source size, so check that too.",
            "Device pixel ratio describes how many device pixels fit across one layout pixel. A denser display can benefit from a larger source.",
            "The first example multiplies a fixed box width by that ratio. It estimates a useful width without pretending to reproduce browser selection."
          ]
        },
        {
          "heading": "Pick a suitable format",
          "points": [
            "An image format describes how picture data is stored. JPEG suits photographs; PNG suits sharp graphics and images needing lossless detail.",
            "WebP and AVIF often provide smaller files at comparable visual quality. Both have broad browser support, but inspect actual results for your images.",
            "SVG stores drawing instructions rather than a fixed grid of colored pixels. It suits icons and logos that need clean scaling.",
            "Use picture to offer format fallbacks. It can also provide art direction, meaning a different crop or composition for a different layout."
          ]
        },
        {
          "heading": "Offer useful sizes",
          "points": [
            "srcset lists candidate files, while sizes describes the expected layout width. The HTML skill covers their syntax; focus here on avoiding oversized downloads.",
            "A width descriptor states a candidate's actual pixel width. The browser combines candidates, layout width, and screen density when choosing a source.",
            "Selection is not an exact smallest-file promise. Browser preferences, available cached files, and connection conditions can also influence the chosen resource.",
            "Offer a practical range of image widths and keep sizes aligned with the layout. Wrong width hints can make every format choice unnecessarily expensive."
          ]
        },
        {
          "heading": "Load visible content first",
          "points": [
            "Use loading=lazy for images below the first screen. The browser can defer them until they approach the visible area, saving competing downloads.",
            "Never lazy-load the LCP image; make it discoverable early and use fetchpriority=high when appropriate. Many high-priority images can compete with each other.",
            "Decoding turns stored image data into pixels for display. decoding=async is a hint allowing other content to appear without waiting for that decoding.",
            "Set width and height to reserve the correct aspect ratio. The next topic explains how reserved space prevents content from jumping during loading."
          ]
        },
        {
          "heading": "Reduce bytes before delivery",
          "points": [
            "Adjust compression quality while inspecting visible detail, and strip unnecessary metadata, such as embedded capture information. Keep required color information when needed.",
            "An image CDN can resize and convert images when requested, then cache the results. Limit available variants so repeated requests can reuse them.",
            "Avoid hiding large content images in CSS or base64 strings inside JavaScript. Separate image files support discovery, independent caching, and responsive choices.",
            "The second example assigns early or delayed loading from fixed image roles. Like choosing the postcard, send only what the current view needs."
          ]
        }
      ],
      "terms": [
        {
          "term": "device pixel ratio",
          "meaning": "Device pixel ratio compares device pixels with layout pixels along one dimension."
        },
        {
          "term": "image format",
          "meaning": "An image format specifies how a picture is represented in a file."
        },
        {
          "term": "width descriptor",
          "meaning": "A width descriptor states the actual pixel width of a source candidate."
        },
        {
          "term": "art direction",
          "meaning": "Art direction offers different image crops or compositions for different layouts."
        },
        {
          "term": "decoding",
          "meaning": "Decoding turns stored image data into pixels that can be displayed."
        },
        {
          "term": "metadata",
          "meaning": "Metadata is extra information stored alongside an image's picture data."
        }
      ],
      "examples": [
        {
          "title": "Estimate a useful source width",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from \"node:assert/strict\";\n// Supports a fixed box width and density; does not emulate srcset selection.\nfunction usefulWidth(boxWidth, density) {\n  return Math.ceil(boxWidth * density);\n}\nconst target = usefulWidth(400, 2);\nassert.equal(target, 800);\nconsole.log(`useful source width: ${target}px`);\nconsole.log(`4000px exceeds estimate: ${4000 > target}`);",
          "walkthrough": [
            "Step 1: Import an assertion helper for the fixed calculation.",
            "Step 2: Read the limits of this sizing estimate.",
            "Step 3: Receive the layout width and device pixel ratio.",
            "Step 4: Multiply them and round up to a whole source pixel.",
            "Step 5: Estimate a source width for the fixed box and density.",
            "Step 6: Check the calculated width.",
            "Step 7: Print the estimate without claiming a browser selection.",
            "Step 8: Show that the supplied oversized image exceeds this estimate.",
            "Step 9: The output is useful source width: 800px; 4000px exceeds estimate: true."
          ],
          "output": "useful source width: 800px\n4000px exceeds estimate: true"
        },
        {
          "title": "Give the lead image an early start",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from \"node:assert/strict\";\n// Supports fixed lead/below-screen roles; does not predict actual fetch order.\nfunction imagePolicy(image) {\n  const lazy = image.belowScreen && !image.isLcp;\n  return { loading: lazy ? \"lazy\" : \"eager\", priority: image.isLcp ? \"high\" : \"auto\" };\n}\nconst images = [\n  { name: \"lead\", isLcp: true, belowScreen: false },\n  { name: \"detail\", isLcp: false, belowScreen: true }\n];\nassert.equal(imagePolicy(images[0]).loading, \"eager\");\nfor (const image of images) {\n  const policy = imagePolicy(image);\n  console.log(`${image.name}: loading=${policy.loading}, fetchpriority=${policy.priority}`);\n}",
          "walkthrough": [
            "Step 1: Import an assertion helper to protect the lead image choice.",
            "Step 2: Read the limits of this loading-policy helper.",
            "Step 3: Start a helper that selects hints from known image roles.",
            "Step 4: Delay only a below-screen image that is not the LCP candidate.",
            "Step 5: Return loading and priority hints without promising browser scheduling.",
            "Step 6: Start a fixed list of page images.",
            "Step 7: Mark the visible lead image as the expected LCP candidate.",
            "Step 8: Mark the later detail image as suitable for delayed loading.",
            "Step 9: Check that the lead image is never assigned lazy loading.",
            "Step 10: Visit images in a fixed order for stable output.",
            "Step 11: Choose the loading hints for this image.",
            "Step 12: Print the selected attribute values.",
            "Step 13: The output is lead: loading=eager, fetchpriority=high; detail: loading=lazy, fetchpriority=auto."
          ],
          "output": "lead: loading=eager, fetchpriority=high\ndetail: loading=lazy, fetchpriority=auto"
        }
      ],
      "keyPoints": [
        "Match source dimensions to layout width and screen density.",
        "Compare format quality and bytes on real image content.",
        "Use picture for format alternatives and art direction.",
        "Keep the LCP image eager and discoverable.",
        "Lazy-load suitable below-screen images.",
        "Reserve image space with correct width and height."
      ],
      "commonMistakes": [
        "Sending a large original photo to every display wastes bytes.",
        "Using loading=lazy on the LCP image delays important content.",
        "Treating sizes as the source image width can make the browser choose an oversized candidate."
      ],
      "links": [
        {
          "title": "Image performance",
          "url": "https://web.dev/learn/performance/image-performance",
          "kind": "article",
          "language": "English",
          "why": "Explains dimensions, formats, loading hints, and decoding with practical image examples."
        }
      ]
    },
    {
      "topicId": "wp-layout",
      "summary": "Unexpected movement can make readers lose their place or press the wrong button. Reserve space before late content arrives.",
      "syntax": [
        {
          "title": "HTML dimensions and a CSS space reservation",
          "language": "javascript",
          "code": "const image = '<img src=\"/photo.png\" width=\"800\" height=\"450\" alt=\"Mountain\">';\nconst placeholder = 'figure { aspect-ratio: 16 / 9; } .results { min-height: 12rem; }';",
          "parts": [
            {
              "part": "width=\"800\" height=\"450\"",
              "meaning": "These attributes provide dimensions from which the browser can calculate an initial aspect ratio."
            },
            {
              "part": "aspect-ratio: 16 / 9",
              "meaning": "This preferred width to height ratio helps reserve space when a dimension remains automatic."
            },
            {
              "part": "min-height: 12rem",
              "meaning": "This minimum height keeps room available while results load."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Keep a place ready",
          "points": [
            "Imagine someone moving your book while you read a sentence. Unexpected page movement similarly makes people search for their place again.",
            "A layout shift happens when a visible element changes its starting position between frames. Unexpected shifts happen without a nearby qualifying user action.",
            "Reserve room before content arrives, like saving a chair before a guest joins dinner. The examples calculate movement and group supplied shift records."
          ]
        },
        {
          "heading": "Understand the score",
          "points": [
            "The viewport is the visible page area. The impact fraction measures the combined area of moving elements before and after movement, within that viewport.",
            "The distance fraction divides the greatest movement by the larger viewport dimension. Multiply impact fraction by distance fraction for the shift score.",
            "A session window groups nearby shifts. Each gap must be less than one second, and the window cannot extend beyond five seconds.",
            "Cumulative Layout Shift, or CLS, takes the largest window total. Exclude records with hadRecentInput, which marks qualifying input less than 500 milliseconds earlier."
          ]
        },
        {
          "heading": "Find likely causes",
          "points": [
            "Images and iframes, which embed another page, can push nearby content when dimensions are missing. Late advertisements and other embeds can do the same.",
            "A banner inserted above existing content moves everything below it. Content added after a fetch can also displace what someone is reading.",
            "A replacement web font can change text sizes and line breaks. Animating top, left, or height can move surrounding content during each frame."
          ]
        },
        {
          "heading": "Reserve the right space",
          "points": [
            "Set accurate width and height attributes on images so the browser derives an initial aspect ratio. Keep responsive sizing consistent with that ratio.",
            "CSS aspect-ratio expresses a preferred width to height relationship. Use min-height or a skeleton, a temporary content outline, while fetched content is missing.",
            "Reserve banner and advertisement slots before loading them. Like the saved chair, the placeholder should occupy the space the final content needs."
          ]
        },
        {
          "heading": "Check the whole visit",
          "points": [
            "Prefer transform animations for visual movement because they do not rearrange surrounding layout. Follow the CSS rendering skill for the rendering details.",
            "Recent input does not excuse every later update, and scrolling does not grant this exclusion. Reserve space immediately when an action starts loading content.",
            "The first example multiplies supplied fractions; it does not inspect a page. The second groups ordered records, excluding recent input and separating distant bursts."
          ]
        }
      ],
      "terms": [
        {
          "term": "viewport",
          "meaning": "The viewport is the visible area through which a person views the page."
        },
        {
          "term": "impact fraction",
          "meaning": "The impact fraction is the affected visible area divided by the viewport area."
        },
        {
          "term": "distance fraction",
          "meaning": "The distance fraction is the greatest element movement divided by the larger viewport dimension."
        },
        {
          "term": "session window",
          "meaning": "A session window groups shifts with short gaps within a limited overall duration."
        },
        {
          "term": "CLS",
          "meaning": "Cumulative Layout Shift is the largest total score among the qualifying shift windows."
        },
        {
          "term": "skeleton",
          "meaning": "A skeleton is a temporary outline that reserves room for content still loading."
        }
      ],
      "examples": [
        {
          "title": "Calculate one supplied shift",
          "language": "javascript",
          "environment": "node",
          "code": "import console from \"node:console\";\n// Supports supplied fractions; does not calculate browser geometry.\nfunction shiftScore(impact, distance) {\n  return impact * distance;\n}\nconst score = shiftScore(0.5, 0.2);\nconsole.log(score.toFixed(2));",
          "walkthrough": [
            "Step 1: Import the console so the file can print its result.",
            "Step 2: Read the limit: fractions are fixed inputs rather than measured page geometry.",
            "Step 3: Define a helper that accepts the two fractions.",
            "Step 4: Multiply the fractions according to the shift score formula.",
            "Step 5: Supply a fixed affected area fraction and movement fraction.",
            "Step 6: Print two decimal places to keep the result easy to read.",
            "Step 7: The output is “0.10”."
          ],
          "output": "0.10"
        },
        {
          "title": "Find the worst shift window",
          "language": "javascript",
          "environment": "node",
          "code": "import console from \"node:console\";\n// Supports ordered records for one visit; omits browser lifecycle handling.\nfunction worstWindow(records) {\n  let start = 0, last = 0, total = 0, worst = 0;\n  for (const r of records) {\n    if (r.hadRecentInput) continue;\n    if (total > 0 && r.time - last < 1000 && r.time - start < 5000) {\n      total += r.value;\n    } else {\n      start = r.time;\n      total = r.value;\n    }\n    last = r.time;\n    worst = Math.max(worst, total);\n  }\n  return worst;\n}\nconst records = [\n  { time: 0, value: 0.08, hadRecentInput: false },\n  { time: 600, value: 0.04, hadRecentInput: false },\n  { time: 800, value: 0.5, hadRecentInput: true },\n  { time: 2000, value: 0.09, hadRecentInput: false }\n];\nconsole.log(worstWindow(records).toFixed(2));",
          "walkthrough": [
            "Step 1: Import the console for deterministic text output.",
            "Step 2: Read the limit: this helper groups supplied records without observing a browser.",
            "Step 3: Define a helper for records already ordered by their start time.",
            "Step 4: Prepare the current window boundaries, total score, and highest total.",
            "Step 5: Process each shift in its supplied order.",
            "Step 6: Skip input related shifts so they cannot contribute to a window.",
            "Step 7: Continue an existing window only while both reference implementation time limits hold.",
            "Step 8: Add the qualifying score to the current window.",
            "Step 9: Start a new window when there is no active qualifying window.",
            "Step 10: Remember when the new window began.",
            "Step 11: Initialize its score with this shift.",
            "Step 12: Remember the latest counted shift for the next gap comparison.",
            "Step 13: Keep the highest window total found so far.",
            "Step 14: Return the largest qualifying total, or zero for no qualifying shifts.",
            "Step 15: Create fixed shift records with times expressed in milliseconds.",
            "Step 16: Begin the first window with a fixed score.",
            "Step 17: Add a nearby shift to that first window.",
            "Step 18: Include an input related record to demonstrate its exclusion.",
            "Step 19: Place the final shift far enough away to begin another window.",
            "Step 20: Print the first window total because it exceeds the later window.",
            "Step 21: The output is “0.12”."
          ],
          "output": "0.12"
        }
      ],
      "keyPoints": [
        "Reserve space before late content appears.",
        "A shift score multiplies impact fraction by distance fraction.",
        "CLS uses the worst session window, not the whole visit sum.",
        "Exclude hadRecentInput records from CLS.",
        "Use transforms for movement that should not rearrange layout."
      ],
      "commonMistakes": [
        "Adding every shift across the whole visit produces the wrong CLS.",
        "A placeholder that is smaller than the final content can still allow movement.",
        "Assuming scrolling qualifies as recent input incorrectly excludes shifts."
      ],
      "links": [
        {
          "title": "Optimize Cumulative Layout Shift",
          "url": "https://web.dev/articles/optimize-cls",
          "kind": "article",
          "language": "English",
          "why": "Pictures and practical fixes show how reserving space prevents movement."
        }
      ]
    },
    {
      "topicId": "wp-fonts",
      "summary": "Downloaded fonts can delay text or move it when they arrive. Choose a display policy and keep font downloads small.",
      "syntax": [
        {
          "title": "Font rule, critical preload, and system fallback as strings",
          "language": "javascript",
          "code": "const face = '@font-face { font-family: Study; src: url(/fonts/study-latin.woff2) format(\"woff2\"); font-display: swap; }';\nconst preload = '<link rel=\"preload\" href=\"/fonts/study-latin.woff2\" as=\"font\" type=\"font/woff2\" crossorigin>';\nconst fallback = '@font-face { font-family: StudyFallback; src: local(\"Arial\"); size-adjust: 102%; }';\nconst system = 'body { font-family: system-ui, sans-serif; }';",
          "parts": [
            {
              "part": "font-display: swap",
              "meaning": "Show fallback text promptly and replace it when the downloaded font becomes usable."
            },
            {
              "part": "crossorigin",
              "meaning": "Match font fetching's anonymous cross-origin mode, including for fonts hosted on your own origin."
            },
            {
              "part": "size-adjust: 102%",
              "meaning": "This illustrative scaling value needs tuning against your chosen font; it is not a universal fix."
            },
            {
              "part": "system-ui, sans-serif",
              "meaning": "Use installed system fonts, avoiding a font download."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Keep text readable",
          "points": [
            "A web font is a downloaded file needed to draw text in that face. Think of a substitute reader waiting for the specialist.",
            "FOIT means briefly invisible text; FOUT means fallback text later changes face. A fallback is an available substitute; swapping can shift layout.",
            "The @font-face rule defines a face; font-display chooses waiting behavior. Block hides briefly then swaps; swap shows the substitute promptly, replacing it later.",
            "Fallback hides extremely briefly, then allows a short swap window. Optional hides extremely briefly with no late swap; auto lets the browser choose."
          ]
        },
        {
          "heading": "Reduce waiting and movement",
          "points": [
            "Browsers choose exact periods; the specification recommends about 3 seconds for short periods and at most 100 milliseconds for extremely short periods.",
            "The example models optional's recommended waiting limit: the substitute reader stays when the specialist arrives late. These are policy inputs, not measured timings.",
            "WOFF2 is a compact font format, generally the smallest web option. Subsetting keeps only needed characters, such as Latin; limit weights and styles.",
            "Preload one critical font with crossorigin; preload requests it early. Host locally or preconnect its host; size-adjust scales fallback measurements to reduce movement."
          ]
        }
      ],
      "terms": [
        {
          "term": "FOIT",
          "meaning": "Flash of invisible text means text stays hidden while a font is awaited."
        },
        {
          "term": "FOUT",
          "meaning": "Flash of unstyled text means a fallback appears before the downloaded face replaces it."
        },
        {
          "term": "subsetting",
          "meaning": "Removing unneeded characters reduces a font file's download size."
        },
        {
          "term": "font-display",
          "meaning": "This font rule descriptor controls periods of invisible text and permitted font replacement."
        }
      ],
      "examples": [
        {
          "title": "A late optional font keeps the substitute",
          "language": "javascript",
          "environment": "node",
          "code": "import console from 'node:console';\n// Models optional's recommended 100 ms block and zero swap; omits browser heuristics.\nfunction optionalFace(readyMs, blockMs) {\n  return readyMs <= blockMs ? 'web font' : 'fallback';\n}\nconst policy = {shortMs: 3000, tinyMs: 100};\nconsole.log(`Recommended short period: ${policy.shortMs} ms`);\nconsole.log(`Ready at 80 ms: ${optionalFace(80, policy.tinyMs)}`);\nconsole.log(`Ready at 150 ms: ${optionalFace(150, policy.tinyMs)}`);",
          "walkthrough": [
            "Step 1: Import the built-in console module so this file can print its results.",
            "Step 2: The comment states the selected recommended policy and excludes browser-specific decisions.",
            "Step 3: Define a helper comparing font readiness with a supplied waiting limit.",
            "Step 4: Choose the downloaded face if ready within the limit, otherwise keep the substitute.",
            "Step 5: Store the recommended short and extremely short durations as fixed policy inputs.",
            "Step 6: Print the short duration for comparison; optional uses the extremely short duration instead.",
            "Step 7: Print the choice for a fixed early arrival.",
            "Step 8: Print the choice for a fixed late arrival.",
            "Step 9: The output is Recommended short period: 3000 ms, Ready at 80 ms: web font, and Ready at 150 ms: fallback."
          ],
          "output": "Recommended short period: 3000 ms\nReady at 80 ms: web font\nReady at 150 ms: fallback"
        }
      ],
      "keyPoints": [
        "A system font stack needs no font download; installed fonts still require normal rendering work.",
        "Block has a short block period and unlimited swapping; swap has an extremely short block period and unlimited swapping.",
        "Fallback combines an extremely short block with a short swap window; optional has no swap window; auto is browser chosen.",
        "The recommended periods are about 3 seconds and at most 100 milliseconds; browser choices can differ.",
        "A variable font supports ranges of weights or styles and can replace several files; compare actual transfer sizes.",
        "Matching fallback metrics, meaning character sizes and spacing, reduces movement; size-adjust can help but may need additional metric overrides."
      ],
      "commonMistakes": [
        "Treating recommended waiting periods as exact guarantees gives misleading predictions across browsers.",
        "Preloading every weight competes with more important resources.",
        "Assuming swap prevents layout movement ignores differences between fallback and downloaded font measurements."
      ],
      "links": [
        {
          "title": "Optimize web fonts",
          "url": "https://web.dev/learn/performance/optimize-web-fonts",
          "kind": "article",
          "language": "English",
          "why": "Explains font discovery, smaller files, preloading, and display choices with concrete examples."
        }
      ]
    },
    {
      "topicId": "wp-lists",
      "summary": "Long lists need limits on both downloaded data and rendered rows. Choose a loading method and keep repeated work small.",
      "syntax": [
        {
          "title": "Fixed row range calculation",
          "language": "javascript",
          "code": "const first = Math.floor(scrollTop / rowHeight);\nconst count = Math.ceil(viewportHeight / rowHeight);\nconst start = Math.max(0, first - overscan);\nconst end = Math.min(totalRows, first + count + 1 + overscan);",
          "parts": [
            {
              "part": "first",
              "meaning": "This is the index of the first row touched by the visible area."
            },
            {
              "part": "count",
              "meaning": "This is the rounded up number of row heights in the visible area."
            },
            {
              "part": "+ 1",
              "meaning": "This extra row covers a partially visible row when scrolling starts between row boundaries."
            },
            {
              "part": "overscan",
              "meaning": "This adds extra rows on each side to reduce empty flashes during scrolling."
            },
            {
              "part": "end",
              "meaning": "This exclusive end index stops before the first row outside the rendered range."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Show a manageable amount",
          "points": [
            "Imagine a shop placing every stored item on its counter. A page similarly struggles when it creates every row before someone needs it.",
            "DOM nodes are the browser objects representing page elements. Thousands of rows create many nodes, increasing memory use and the work needed to draw changes.",
            "Downloading fewer records and drawing fewer rows solve different problems. A small drawing window can still hold too much downloaded data in memory."
          ]
        },
        {
          "heading": "Choose how data arrives",
          "points": [
            "Pagination means requesting one page of records. With offset pagination, skip selects how many records to pass over, and limit selects the page size.",
            "Calculate total pages by rounding count divided by page size upward. Use the matching filtered count, and keep the ordering consistent between requests.",
            "A cursor marks the last ordering value already seen. With stable ordering and a unique tie breaker, new earlier items do not move that boundary.",
            "Offsets can repeat or skip items after insertions or deletions. Infinite scroll loads another page near the end, but accumulated rows can still become expensive."
          ]
        },
        {
          "heading": "Draw a moving window",
          "points": [
            "Virtualization draws only visible rows and nearby extras. A spacer preserves the full scrollable height while most row elements remain absent from the page.",
            "For equal row heights, first equals floor of scrollTop divided by rowHeight. The base visible count equals ceil of viewportHeight divided by rowHeight.",
            "Overscan means extra rows outside the visible area. Add these around the visible range, allow for partial rows, and clamp the range to existing items."
          ]
        },
        {
          "heading": "Keep the implementation practical",
          "points": [
            "Use TanStack Virtual or react-window when maintaining row measurements and scroll behavior becomes difficult. Unequal row heights need measurements rather than one fixed division.",
            "The first example computes a bounded row range. The second shows how a stable cursor avoids repeating an item after a new insertion.",
            "Like the shop counter, the rendered range holds only what people currently need. Check keyboard focus and finding text because absent rows are unavailable."
          ]
        },
        {
          "heading": "Reduce repeated requests",
          "points": [
            "Debounce means waiting for typing to pause before starting a search. Cancel outdated requests with AbortController, and prevent older answers from replacing newer results.",
            "The N+1 pattern requests a list and then makes another request or query for each row. Fetch related data together instead of repeating that work.",
            "Cache repeated answers rather than requesting unchanged data again; follow the TanStack Query skill for caching details. Choose pagination when clear navigation matters."
          ]
        }
      ],
      "terms": [
        {
          "term": "DOM node",
          "meaning": "A DOM node is a browser object representing a piece of a page."
        },
        {
          "term": "pagination",
          "meaning": "Pagination divides a collection into separately requested pages of records."
        },
        {
          "term": "cursor",
          "meaning": "A cursor identifies an ordering boundary after which the next page begins."
        },
        {
          "term": "virtualization",
          "meaning": "Virtualization keeps only the needed portion of a large list rendered."
        },
        {
          "term": "overscan",
          "meaning": "Overscan adds nearby rows outside the visible area to make scrolling smoother."
        },
        {
          "term": "debounce",
          "meaning": "Debounce waits for a quiet interval before performing work triggered by repeated input."
        }
      ],
      "examples": [
        {
          "title": "Calculate a fixed height row window",
          "language": "javascript",
          "environment": "node",
          "code": "import console from \"node:console\";\n// Supports equal row heights; does not measure or render DOM nodes.\nfunction range(scrollTop, rowHeight, viewportHeight, totalRows, overscan) {\n  const first = Math.floor(scrollTop / rowHeight);\n  const count = Math.ceil(viewportHeight / rowHeight);\n  const start = Math.max(0, first - overscan);\n  const end = Math.min(totalRows, first + count + 1 + overscan);\n  return { start, end, spacerHeight: totalRows * rowHeight };\n}\nconsole.log(JSON.stringify(range(95, 30, 90, 1000, 2)));",
          "walkthrough": [
            "Step 1: Import the console to print the calculated range.",
            "Step 2: Read the limit: this calculation represents equal height rows without a browser.",
            "Step 3: Define the fixed height calculation with positive row height and nonnegative other inputs.",
            "Step 4: Find the first row touched by the scroll position.",
            "Step 5: Round the viewport height upward into a base row count.",
            "Step 6: Include earlier extra rows without going below zero.",
            "Step 7: Cover a partial trailing row and extra rows without passing the list end.",
            "Step 8: Return the exclusive range and full scrollable height.",
            "Step 9: Supply fixed dimensions and print a stable JSON representation.",
            "Step 10: The output is “{\"start\":1,\"end\":9,\"spacerHeight\":30000}”."
          ],
          "output": "{\"start\":1,\"end\":9,\"spacerHeight\":30000}"
        },
        {
          "title": "Keep a page boundary after insertion",
          "language": "javascript",
          "environment": "node",
          "code": "import console from \"node:console\";\n// Supports ascending unique numeric IDs; omits databases and mutable sort keys.\nfunction after(rows, cursor, limit) {\n  return rows.filter(id => id > cursor).slice(0, limit);\n}\nconst original = [10, 20, 30, 40];\nconst firstPage = original.slice(0, 2);\nconst cursor = firstPage.at(-1);\nconst changed = [5, ...original];\nconsole.log(\"offset \" + changed.slice(2, 4).join(\",\"));\nconsole.log(\"cursor \" + after(changed, cursor, 2).join(\",\"));\nconsole.log(\"pages \" + Math.ceil(changed.length / 2));",
          "walkthrough": [
            "Step 1: Import the console to print both page results.",
            "Step 2: Read the limit: the model assumes immutable IDs sorted in ascending order.",
            "Step 3: Define a cursor page helper with a fixed result limit.",
            "Step 4: Select IDs beyond the saved boundary and keep only one page.",
            "Step 5: Create a fixed list already sorted by unique ID.",
            "Step 6: Read the first two records as the initial page.",
            "Step 7: Save the last seen ID as the next page boundary.",
            "Step 8: Insert a new earlier record without changing existing IDs.",
            "Step 9: Print the offset page to reveal the repeated ID.",
            "Step 10: Print the cursor page to show the boundary survives this insertion.",
            "Step 11: Compute the page count from the current count and fixed page size.",
            "Step 12: The output is “offset 20,30”, then “cursor 30,40”, then “pages 3”."
          ],
          "output": "offset 20,30\ncursor 30,40\npages 3"
        }
      ],
      "keyPoints": [
        "Pagination limits downloaded records; virtualization limits rendered rows.",
        "Infinite scroll alone does not bound the DOM size.",
        "Cursor pagination needs stable ordering with a unique tie breaker.",
        "Overscan smooths scrolling but adds rendering work.",
        "Debounce searches, cancel stale work, and fetch related data together."
      ],
      "commonMistakes": [
        "Using one row height for unequal rows produces incorrect positions.",
        "Treating cursors as a complete database snapshot promises more consistency than they provide.",
        "Loading another page while the previous page is pending can duplicate work."
      ],
      "links": [
        {
          "title": "Virtualize large lists with react-window",
          "url": "https://web.dev/articles/virtualize-long-lists-react-window",
          "kind": "article",
          "language": "English",
          "why": "Diagrams explain the moving window and why infinite loading alone leaves too many elements."
        }
      ]
    },
    {
      "topicId": "wp-server",
      "summary": "A slow server delays the page before the browser can use its answer. Measure individual steps, reduce repeated work, and reuse safe cached results.",
      "syntax": [
        {
          "title": "Server-Timing response header",
          "language": "javascript",
          "code": "const headerName = \"Server-Timing\";\nconst headerValue = \"db;dur=53, app;dur=47.2\";",
          "parts": [
            {
              "part": "\"Server-Timing\"",
              "meaning": "This response header carries named server measurements to the browser."
            },
            {
              "part": "db",
              "meaning": "This chosen label identifies the database step."
            },
            {
              "part": "dur=53",
              "meaning": "This declares a duration of 53 milliseconds using a fixed illustrative value."
            },
            {
              "part": "app;dur=47.2",
              "meaning": "This declares another named duration without implying that the two steps cannot overlap."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Locate the waiting",
          "points": [
            "Think of ordering food: waiting includes reaching the kitchen and preparing the meal. Faster drawing cannot remove a long wait for the answer.",
            "Time to First Byte, or TTFB, measures waiting until response bytes begin arriving. Navigation measurements also include connection setup and possible redirects.",
            "Network travel and server preparation both contribute to that wait. A delayed document response postpones the loading work that depends on receiving its contents."
          ]
        },
        {
          "heading": "Reduce database work",
          "points": [
            "An index is a lookup structure that helps a database find matching records. Without a suitable index, a query may scan the entire collection.",
            "Match the index to the filter and sort rather than adding indexes blindly. Refer to the Debugging skill for reading explain output before choosing changes.",
            "Replace the N+1 pattern with a combined query for related data. Projection means selecting only needed fields; combine it with pagination to limit returned data.",
            "Use lean in Mongoose for read results needing plain objects. It avoids document creation overhead, but does not automatically reduce the serialized response size."
          ]
        },
        {
          "heading": "Avoid unnecessary waiting",
          "points": [
            "CPU means the processor doing calculations. Heavy synchronous work on the main thread blocks JavaScript handling other requests; move substantial calculations away from it.",
            "Use Promise.all for independent asynchronous calls so their waits overlap. It does not move synchronous calculations onto additional processor threads or remove shared limits.",
            "Reuse one database connection and its pool of reusable connections. A cold start prepares sleeping server resources again.",
            "On some sleeping free hosts, the first request can wait about a minute. This delay varies with hosting and startup work."
          ]
        },
        {
          "heading": "Reuse suitable answers",
          "points": [
            "Without caching, repeated requests rebuild the same answer. Cache layers store reusable results; process memory serves one process, while Redis shares results across processes.",
            "A time to live, or TTL, limits how long a cached entry remains usable. Include identity and relevant query inputs when building cache keys.",
            "HTTP caching follows the caching headers skill; compression follows the resource delivery notes. Compression reduces transfer size but cannot repair a slow database query."
          ]
        },
        {
          "heading": "Measure each step",
          "points": [
            "Log each step duration and the whole request duration in real services. The examples use fixed values so their results demonstrate arithmetic rather than machine speed.",
            "Server-Timing sends named server durations in a response header. In DevTools, open Network, select the request under Name, then open the Timing tab.",
            "The first example models the kitchen wait with fixed durations. The second reuses an answer until its TTL expires, using explicit simulated clock values.",
            "Do not add overlapping durations as though they ran sequentially. Compare cached and uncached requests separately so a fast repeat does not hide slow underlying work."
          ]
        }
      ],
      "terms": [
        {
          "term": "TTFB",
          "meaning": "Time to First Byte measures the wait before the first response bytes arrive."
        },
        {
          "term": "index",
          "meaning": "An index is a database lookup structure that helps locate records without checking every record."
        },
        {
          "term": "projection",
          "meaning": "Projection selects the fields a query should return."
        },
        {
          "term": "CPU",
          "meaning": "The CPU is the processor that executes calculations and instructions."
        },
        {
          "term": "cold start",
          "meaning": "A cold start prepares server resources that are not already running and ready."
        },
        {
          "term": "TTL",
          "meaning": "A time to live sets how long a cached value remains usable."
        }
      ],
      "examples": [
        {
          "title": "Separate travel and server preparation",
          "language": "javascript",
          "environment": "node",
          "code": "import console from \"node:console\";\n// Supports fixed sequential durations; omits redirects, setup, and real I/O.\nfunction firstByte(travel, database, build) {\n  return travel + database + build;\n}\nconst db = 53, build = 47.2, travel = 40;\nconsole.log(\"TTFB \" + firstByte(travel, db, build).toFixed(1) + \" ms\");\nconsole.log(`Server-Timing: db;dur=${db}, app;dur=${build}`);",
          "walkthrough": [
            "Step 1: Import the console to print fixed timing calculations.",
            "Step 2: Read the limit: this arithmetic model does not measure actual requests.",
            "Step 3: Define a model for travel followed by sequential server steps.",
            "Step 4: Add the supplied durations because this model has no overlapping work.",
            "Step 5: Set illustrative milliseconds as fixed inputs rather than measured timings.",
            "Step 6: Print the fixed total wait in milliseconds.",
            "Step 7: Print a valid illustrative header without sending any response.",
            "Step 8: The output is “TTFB 140.2 ms”, then “Server-Timing: db;dur=53, app;dur=47.2”."
          ],
          "output": "TTFB 140.2 ms\nServer-Timing: db;dur=53, app;dur=47.2"
        },
        {
          "title": "Expire a process local cache entry",
          "language": "javascript",
          "environment": "node",
          "code": "import console from \"node:console\";\n// Supports one process and a supplied clock; omits shared storage and eviction.\nconst cache = new Map();\nlet queries = 0;\nfunction read(key, now, ttl) {\n  const entry = cache.get(key);\n  if (entry && now < entry.expires) return \"hit \" + entry.value;\n  queries += 1;\n  const value = \"rows=4\";\n  cache.set(key, { value, expires: now + ttl });\n  return \"miss \" + value;\n}\nconsole.log(read(\"public:catalog:page=1\", 0, 1000));\nconsole.log(read(\"public:catalog:page=1\", 500, 1000));\nconsole.log(read(\"public:catalog:page=1\", 1000, 1000));\nconsole.log(\"queries \" + queries);",
          "walkthrough": [
            "Step 1: Import the console to print cache outcomes.",
            "Step 2: Read the limit: this cache models expiration without real clocks or network storage.",
            "Step 3: Create a process local store keyed by the requested data.",
            "Step 4: Count simulated database reads so reuse becomes visible.",
            "Step 5: Define a read using an explicit simulated time and lifetime.",
            "Step 6: Look for an existing entry associated with the key.",
            "Step 7: Reuse an entry only while its expiry remains in the future.",
            "Step 8: Count a simulated database read after a miss or expiration.",
            "Step 9: Use a fixed answer instead of connecting to a database.",
            "Step 10: Store the answer with a new expiry based on the supplied time.",
            "Step 11: Report that this read needed the simulated database.",
            "Step 12: Populate a public catalog entry at the fixed starting time.",
            "Step 13: Reuse that entry at a supplied time before expiry.",
            "Step 14: Treat the entry as expired exactly at its expiry boundary.",
            "Step 15: Print the read count to show that the middle request reused work.",
            "Step 16: The output is “miss rows=4”, then “hit rows=4”, then “miss rows=4”, then “queries 2”."
          ],
          "output": "miss rows=4\nhit rows=4\nmiss rows=4\nqueries 2"
        }
      ],
      "keyPoints": [
        "TTFB includes network waiting as well as server preparation.",
        "Match indexes to measured filter and sort work.",
        "Project fields, paginate results, and avoid N+1 queries.",
        "Promise.all overlaps independent waits but does not parallelize synchronous CPU work.",
        "Choose cache keys and expiration rules before storing reusable answers.",
        "Use Server-Timing to expose named server durations."
      ],
      "commonMistakes": [
        "Caching private answers under a shared public key can expose data.",
        "Assuming lean reduces response bytes confuses server memory with transfer size.",
        "Adding overlapping step durations overstates the total request time.",
        "Creating a fresh database connection for every request adds avoidable setup work."
      ],
      "links": [
        {
          "title": "Optimize Time to First Byte",
          "url": "https://web.dev/articles/optimize-ttfb",
          "kind": "article",
          "language": "English",
          "why": "Explains server waiting, caching, and named timing measurements in a practical order."
        }
      ]
    },
    {
      "topicId": "wp-sw",
      "summary": "A service worker can answer requests from saved responses, helping repeat visits and offline use. Your strategy decides when saved content is acceptable.",
      "syntax": [
        {
          "title": "Browser registration and worker event forms, stored as text",
          "language": "javascript",
          "code": "const registration = \"navigator.serviceWorker.register('/sw.js');\";\nconst worker = `const CACHE = 'study-static-v2';\nself.addEventListener('install', event => event.waitUntil(caches.open(CACHE)));\nself.addEventListener('activate', event => event.waitUntil(caches.keys().then(names => Promise.all(names.filter(name => name.startsWith('study-static-') && name !== CACHE).map(name => caches.delete(name))))));\nself.addEventListener('fetch', event => {\n  if (event.request.method !== 'GET') return;\n  event.respondWith(fetch(event.request));\n});`;",
          "parts": [
            {
              "part": "navigator.serviceWorker.register('/sw.js')",
              "meaning": "Register a browser worker script; this string does not execute in Node."
            },
            {
              "part": "event.waitUntil",
              "meaning": "Keep the lifecycle event alive until the supplied asynchronous work settles."
            },
            {
              "part": "caches.open(CACHE)",
              "meaning": "Create or open this named cache; this minimal form does not fill it."
            },
            {
              "part": "name.startsWith('study-static-') && name !== CACHE",
              "meaning": "Delete only older caches belonging to this example's namespace."
            },
            {
              "part": "event.respondWith",
              "meaning": "Provide the response for this controlled request; this minimal form uses the network without caching."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "A cupboard between page and network",
          "points": [
            "A service worker is a script between page and network, like a cupboard attendant. The Cache API stores request and response pairs.",
            "It needs HTTPS, with localhost allowed for development. Register it, install it to prepare cached responses, then activate it to remove old versions.",
            "Once controlling a page, it handles fetch events, notifications about requests. New workers normally wait until old controlled tabs close.",
            "skipWaiting bypasses waiting; clients.claim takes control of eligible pages after activation. Combining them can mix page versions, so coordinate updates carefully."
          ]
        },
        {
          "heading": "Choose what the cupboard serves",
          "points": [
            "Cache first checks saved responses before the network: useful for static assets but possibly stale. The example's cupboard serves its saved response.",
            "Network first tries online responses, falling back to saved ones offline; choose it for HTML and suitable API data needing freshness.",
            "Stale-while-revalidate serves saved content immediately while updating it in the background. Version cache names; delete your own older versions during activate.",
            "Avoid caching POST requests or private data carelessly. For stuck content, open Application, then Service Workers; use Update on reload or Unregister."
          ]
        }
      ],
      "terms": [
        {
          "term": "service worker",
          "meaning": "This browser-managed script can handle requests for pages it controls."
        },
        {
          "term": "Cache API",
          "meaning": "This browser interface lets code store and retrieve request and response pairs explicitly."
        },
        {
          "term": "stale",
          "meaning": "Saved content may no longer match the current server content."
        },
        {
          "term": "stale-while-revalidate",
          "meaning": "Serve a saved response while refreshing the saved copy in the background."
        }
      ],
      "examples": [
        {
          "title": "Cache first serves the saved version",
          "language": "javascript",
          "environment": "node",
          "code": "import console from 'node:console';\nconst cache = new Map([['/style.css', 'saved-v1']]);\nconst network = new Map([['/style.css', 'online-v2']]);\n// Models cache-first string responses; omits real requests, failures, and worker lifecycle.\nfunction cacheFirst(key) {\n  if (cache.has(key)) return cache.get(key);\n  const response = network.get(key);\n  if (response !== undefined) cache.set(key, response);\n  return response;\n}\nconsole.log(`Served: ${cacheFirst('/style.css')}`);\nconsole.log(`Online: ${network.get('/style.css')}`);",
          "walkthrough": [
            "Step 1: Import the built-in console module so this file can print its results.",
            "Step 2: Create the cupboard as a map containing one saved stylesheet response.",
            "Step 3: Create a second map representing a newer online response without opening any connection.",
            "Step 4: The comment limits the model to cache-first selection with string responses.",
            "Step 5: Define a helper that chooses a response for a supplied key.",
            "Step 6: Return the saved response immediately when the cupboard contains it.",
            "Step 7: On a miss, look up the simulated online response.",
            "Step 8: Save an available response so a later visit can reuse it.",
            "Step 9: Return that response to complete the miss path.",
            "Step 10: Print the response selected for the stylesheet.",
            "Step 11: Print the online version to make the stale content visible.",
            "Step 12: The output is Served: saved-v1, followed by Online: online-v2 on a new line."
          ],
          "output": "Served: saved-v1\nOnline: online-v2"
        }
      ],
      "keyPoints": [
        "The Application panel was covered in the Debugging skill; use its worker controls when investigating old content.",
        "Install can fill a cache, activate can clean older versions, and controlled requests reach fetch handlers.",
        "Cache first favors reuse, network first favors freshness, and stale-while-revalidate combines immediate reuse with background updates.",
        "A cache miss needs a network response; offline fallback also fails when no saved response exists.",
        "Cache API storage does not automatically obey HTTP cache expiry headers; manage its lifetime explicitly.",
        "Cache API put rejects non-GET requests, and private GET responses still require careful user isolation and deletion."
      ],
      "commonMistakes": [
        "Reusing a permanent cache name without updating entries can leave old content after deployment.",
        "Deleting every cache on the origin can erase another feature's saved responses.",
        "Unregistering a worker does not itself delete Cache API entries.",
        "Leaving Update on reload enabled can hide the normal waiting behavior during testing."
      ],
      "links": [
        {
          "title": "The service worker lifecycle",
          "url": "https://web.dev/articles/service-worker-lifecycle",
          "kind": "article",
          "language": "English",
          "why": "Step-by-step lifecycle sections explain installation, waiting, activation, and safe updates."
        }
      ]
    }
  ];
