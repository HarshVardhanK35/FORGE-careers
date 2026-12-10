// HTML+CSS notes: 29 topics in roadmap order.
// Revised by Codex: 18 topics now separate syntax, basic examples and later variants.
// Companion files are displayed beside examples that require local assets or CSS imports.

import type { TopicNotes } from "../../content/types";

export const HTML_CSS_NOTES: TopicNotes[] = [
  {
    "topicId": "hc-document-structure",
    "summary": "HTML gives a page its content and structure. Elements describe the pieces, while attributes add details about them.",
    "syntax": [
      {
        "title": "Page skeleton",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Page title</title>\n</head>\n<body><!-- page content --></body>\n</html>",
        "parts": [
          {
            "part": "<!doctype html>",
            "meaning": "Selects standards mode for an HTML document."
          },
          {
            "part": "<html lang=\"en\">",
            "meaning": "Wraps the document and declares English as its language."
          },
          {
            "part": "<head>",
            "meaning": "Contains document metadata."
          },
          {
            "part": "<meta charset=\"utf-8\">",
            "meaning": "Declares UTF-8 text encoding."
          },
          {
            "part": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
            "meaning": "Uses the device width for the viewport and starts at normal zoom."
          },
          {
            "part": "<title>Page title</title>",
            "meaning": "Sets the document title shown in the browser tab."
          },
          {
            "part": "<body>",
            "meaning": "Contains the page content."
          },
          {
            "part": "<!-- page content -->",
            "meaning": "Marks omitted content with an HTML comment."
          }
        ]
      },
      {
        "title": "Elements with attributes",
        "language": "html",
        "code": "<div class=\"container\">\n  <span class=\"text\">Text</span>\n</div>",
        "parts": [
          {
            "part": "<div",
            "meaning": "Starts a generic container that has block display by default."
          },
          {
            "part": "class=\"container\"",
            "meaning": "Assigns a class name for styling or scripting."
          },
          {
            "part": "<span",
            "meaning": "Starts a generic text container that has inline display by default."
          },
          {
            "part": "class=\"text\"",
            "meaning": "Assigns the nested element a class name."
          },
          {
            "part": "</span>",
            "meaning": "Closes the nested element."
          },
          {
            "part": "</div>",
            "meaning": "Closes the outer element."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Start with pieces",
        "points": [
          "Think of a page as a house with rooms and labels. HTML, the language for describing web content, tells the browser which pieces are headings, paragraphs, links, and other content.",
          "An element is one piece of HTML content, usually written with an opening tag, content, and a closing tag. In <p>Hello</p>, the tags mark a paragraph containing Hello.",
          "An attribute is an extra detail written inside an opening tag. In <html lang=\"en\">, lang names the detail and en gives its value: the page uses English.",
          "Keep tags properly nested, like smaller boxes inside larger boxes. Close an inner span before closing the paragraph that contains it."
        ]
      },
      {
        "heading": "Build the outside",
        "points": [
          "Put <!doctype html> first in a full document. This doctype is a declaration that requests standards mode, where the browser follows modern layout rules rather than old compatibility behavior.",
          "The html element wraps the document and is its outermost element. Set its lang attribute so reading tools can choose suitable pronunciation and other tools can identify the language.",
          "Inside html, head holds information about the page and body holds the page content. Like house paperwork and furnished rooms, they have different jobs within the same document."
        ]
      },
      {
        "heading": "Give the page information",
        "points": [
          "Place <meta charset=\"utf-8\"> near the beginning of head. A character encoding is the rule for turning stored bytes into letters; UTF-8 supports text from many writing systems.",
          "Use <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"> for mobile layouts. The viewport is the area used to lay out the page; this setting uses the device width initially.",
          "The title element sets the browser tab title and helps identify bookmarks. It belongs in head, while a visible page heading such as h1 belongs inside body."
        ]
      },
      {
        "heading": "Watch the visible flow",
        "points": [
          "Block layout means a box normally starts on a new line and uses the available width. Paragraphs use this behavior by default, so separate paragraphs appear one below another.",
          "Inline layout means content flows along a line with nearby text and wraps when necessary. A span usually behaves this way, so it can mark words inside a paragraph.",
          "CSS, the language that controls appearance, can change these default display behaviors. Block and inline describe layout here; they are not permanent rules about which HTML elements may contain others."
        ]
      }
    ],
    "terms": [
      {
        "term": "element",
        "meaning": "An element is a piece of content described by HTML tags."
      },
      {
        "term": "attribute",
        "meaning": "An attribute adds a named detail to an opening tag."
      },
      {
        "term": "doctype",
        "meaning": "The doctype declaration asks the browser to use standards mode."
      },
      {
        "term": "character encoding",
        "meaning": "A character encoding defines how stored bytes represent text."
      },
      {
        "term": "viewport",
        "meaning": "The viewport is the area used to lay out the page."
      },
      {
        "term": "block and inline",
        "meaning": "Block layout starts a box on a new line, while inline content flows along text lines."
      }
    ],
    "examples": [
      {
        "title": "A paragraph with an inline piece",
        "environment": "browser",
        "language": "html",
        "code": "<p>Hello <span>reader</span>.</p>",
        "walkthrough": [
          "Step 1: Create a paragraph and mark reader with a span so that the marked word stays within the sentence.",
          "Step 2: The browser shows: One paragraph reads Hello reader. The span does not start a new line."
        ],
        "output": "One paragraph reads Hello reader. The span does not start a new line."
      },
      {
        "title": "A complete small document",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<title>Reading notes</title>\n</head>\n<body>\n<h1>Reading notes</h1>\n<p>Read <span>one page</span> today.</p>\n<p>Then take a break.</p>\n</body>\n</html>",
        "walkthrough": [
          "Step 1: Request standards mode for predictable layout.",
          "Step 2: Open the document and declare English as its language.",
          "Step 3: Open the page information area.",
          "Step 4: Declare UTF-8 so text is decoded correctly.",
          "Step 5: Use the device width and an initial scale of one for mobile layout.",
          "Step 6: Set Reading notes as the tab title.",
          "Step 7: Open the area containing visible content.",
          "Step 8: Add the main visible heading.",
          "Step 9: Add a paragraph with one inline span inside the sentence.",
          "Step 10: Add another paragraph, which starts a separate block.",
          "Step 11: The browser shows: The tab title is Reading notes. The page shows that heading, then Read one page today., then a separate paragraph saying Then take a break."
        ],
        "output": "The tab title is Reading notes. The page shows that heading, then Read one page today., then a separate paragraph saying Then take a break."
      }
    ],
    "keyPoints": [
      "Start a full document with <!doctype html>.",
      "Use html lang to declare the page language.",
      "Keep page information in head and visible content in body.",
      "Declare UTF-8 and a mobile viewport.",
      "Block and inline defaults can be changed with CSS."
    ],
    "commonMistakes": [
      "Putting the visible page heading inside head hides it from its intended place.",
      "Treating title as the visible heading confuses two different jobs.",
      "Assuming every element requires a closing tag overlooks elements such as meta."
    ],
    "links": [
      {
        "title": "Document structure",
        "url": "https://web.dev/learn/html/document-structure",
        "kind": "article",
        "language": "English",
        "why": "Introduces the parts of a complete document in small steps."
      }
    ]
  },
  {
    "topicId": "hc-semantic-html",
    "summary": "Semantic HTML chooses elements for their meaning. It helps people and software understand the parts of a page.",
    "explanation": [
      {
        "heading": "Choose meaningful containers",
        "points": [
          "Think of a building with signs saying entrance, information desk, and exit. Semantic HTML works like those signs: its elements describe the purpose of content instead of only wrapping it.",
          "An element is a piece of HTML marked with tags. A semantic element has a useful meaning, such as nav for major navigation links or main for the central page content.",
          "A div is a general container without a special content meaning. Use it when you only need a wrapper for appearance or grouping and no meaningful element fits the content."
        ]
      },
      {
        "heading": "Name the page areas",
        "points": [
          "A header contains introductory content, such as a page heading and navigation. It can introduce the whole page or a smaller piece, such as an article, depending on its location.",
          "Use nav for an important group of navigation links, rather than every collection of links. Use main for the main content specific to this page, with one visible main area.",
          "A footer contains information about its page or nearest relevant section, such as related links or a copyright notice. It does not have to sit at the bottom of the screen."
        ]
      },
      {
        "heading": "Group related content",
        "points": [
          "A section groups content around one theme and should normally have a heading. Choose it when the group belongs in the page outline, rather than merely needing a visual box.",
          "An article is a self-contained piece that could make sense separately, such as a recipe or a review. An article can contain sections, and a section can contain several articles.",
          "A heading names a piece of content; h1 through h6 express levels. Use one clear h1 for the page topic, then h2 for major parts and h3 for their subdivisions."
        ]
      },
      {
        "heading": "Make the structure useful",
        "points": [
          "Accessibility means people with different abilities can use the page. A screen reader, which speaks page information, can use headings and landmarks, which are named navigation regions, to help people move.",
          "Main and nav provide landmarks; page-level header and footer commonly do too. A section becomes a region landmark when it has an accessible name, meaning a name available to reading tools.",
          "The building signs become the header, nav, and main in the examples. Their meaning also helps search tools understand content, but does not guarantee a search ranking or any particular appearance."
        ]
      }
    ],
    "terms": [
      {
        "term": "semantic element",
        "meaning": "A semantic element describes the purpose of its content."
      },
      {
        "term": "landmark",
        "meaning": "A landmark is a page region that assistive tools can offer as a navigation destination."
      },
      {
        "term": "heading",
        "meaning": "A heading names a topic and has a level from h1 to h6."
      },
      {
        "term": "accessibility",
        "meaning": "Accessibility means people with different abilities can use the content."
      },
      {
        "term": "screen reader",
        "meaning": "A screen reader presents page information through speech or braille."
      },
      {
        "term": "accessible name",
        "meaning": "An accessible name is the name that assistive tools receive for an element."
      }
    ],
    "examples": [
      {
        "title": "One main topic",
        "environment": "browser",
        "language": "html",
        "code": "<main>\n<h1>Daily reading</h1>\n<p>Choose a short story.</p>\n</main>",
        "walkthrough": [
          "Step 1: Open the main content area so tools can identify the central content.",
          "Step 2: Name the page topic with its top-level heading.",
          "Step 3: Add the reading instruction below the heading.",
          "Step 4: The browser shows: The page shows Daily reading as a heading and Choose a short story. beneath it."
        ],
        "output": "The page shows Daily reading as a heading and Choose a short story. beneath it."
      },
      {
        "title": "A reading page",
        "environment": "browser",
        "language": "html",
        "code": "<header>\n<h1>Reading room</h1>\n<nav aria-label=\"Primary\"><a href=\"#tips\">Reading tips</a></nav>\n</header>\n<main>\n<section id=\"tips\">\n<h2>Reading tips</h2>\n<article>\n<h3>Start small</h3>\n<p>Read for ten minutes.</p>\n</article>\n</section>\n</main>\n<footer><p>New tips each week.</p></footer>",
        "walkthrough": [
          "Step 1: Open the page introduction, which acts as a page header landmark here.",
          "Step 2: Give the whole page one main heading.",
          "Step 3: Add a navigation landmark named Primary; its link points to the tips section.",
          "Step 4: Open the main content landmark.",
          "Step 5: Group the tips by theme and give the group a link target called tips.",
          "Step 6: Name the major section with a second-level heading.",
          "Step 7: Open a tip that can stand on its own.",
          "Step 8: Name this tip with a third-level heading.",
          "Step 9: Give the tip its short explanation.",
          "Step 10: Add the page footer and its weekly update message.",
          "Step 11: The browser shows: The page shows Reading room, a Reading tips link, a Reading tips heading, a Start small heading, its advice, and the footer message."
        ],
        "output": "The page shows Reading room, a Reading tips link, a Reading tips heading, a Start small heading, its advice, and the footer message."
      }
    ],
    "keyPoints": [
      "Choose elements by content meaning.",
      "Use div when no semantic element fits.",
      "Use one visible main area.",
      "Use one clear h1 and follow a sensible heading hierarchy.",
      "Article is self-contained; section groups a theme.",
      "Landmark meaning can depend on an element’s context."
    ],
    "commonMistakes": [
      "Using section only to add a background color gives it a job better suited to a general wrapper.",
      "Choosing h3 because its default text looks small breaks the heading hierarchy.",
      "Assuming every header is a page-level landmark ignores nested contexts."
    ],
    "links": [
      {
        "title": "Semantic HTML",
        "url": "https://web.dev/learn/html/semantic-html",
        "kind": "article",
        "language": "English",
        "why": "Explains how element meaning helps people navigate content."
      }
    ]
  },
  {
    "topicId": "hc-links-images-media",
    "summary": "Links connect pages, and images, video, and audio add other ways to share information. Clear labels and suitable alternatives keep that content usable.",
    "syntax": [
      {
        "title": "Links and ordinary images",
        "language": "html",
        "code": "<a href=\"#details\">Read details</a>\n<p id=\"details\">Details here.</p>\n<img src=\"scene-240.svg\" alt=\"A navy circle\" width=\"240\" height=\"120\">",
        "parts": [
          {
            "part": "href=\"#details\"",
            "meaning": "Links to the element with id details in this document."
          },
          {
            "part": "src / alt / width / height",
            "meaning": "Supply the picture URL, text alternative and intrinsic dimensions."
          }
        ]
      },
      {
        "title": "Responsive sources and a different crop",
        "language": "html",
        "code": "<img src=\"wide.jpg\" srcset=\"small.jpg 400w, wide.jpg 800w\" sizes=\"(max-width: 600px) 100vw, 600px\" alt=\"Harbour\" >\n<picture>\n  <source media=\"(max-width: 600px)\" srcset=\"close-up.jpg\">\n  <img src=\"wide.jpg\" alt=\"Harbour with boats\">\n</picture>",
        "parts": [
          {
            "part": "srcset / sizes",
            "meaning": "Offer intrinsic-width candidates and describe the display slot; CSS still controls layout."
          },
          {
            "part": "picture / source media",
            "meaning": "Use the first matching source, for example a close-up crop; img remains required."
          }
        ]
      },
      {
        "title": "Playback, captions and audio",
        "language": "html",
        "code": "<video controls width=\"320\">\n  <source src=\"clip.webm\" type=\"video/webm\">\n  <track kind=\"captions\" src=\"captions.vtt\" srclang=\"en\" label=\"English\" default>\n  Your browser cannot play this video.\n</video>\n<audio controls src=\"tone.wav\">Audio unavailable.</audio>",
        "parts": [
          {
            "part": "controls",
            "meaning": "Shows browser playback controls; does not make missing files playable."
          },
          {
            "part": "source / type",
            "meaning": "Names a media file and its format."
          },
          {
            "part": "track / kind / srclang / default",
            "meaning": "Adds a captions file, its language and an initial selection preference."
          },
          {
            "part": "audio",
            "meaning": "Embeds sound without a video picture."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Start with navigation",
        "points": [
          "An a element with href is a link. Use a URL for another page or #id for a location in this page. Link text should name the destination.",
          "An img element embeds a picture. Its alt text describes information the picture contributes; alt=\"\" is appropriate for a purely decorative image. width and height reserve a proportional slot before loading."
        ]
      },
      {
        "heading": "Choose an image source",
        "points": [
          "srcset with w descriptors offers the same picture at different intrinsic widths. sizes describes the intended layout slot, then the browser considers pixel density and other conditions.",
          "picture has a different job when sources use media conditions: it can offer a different crop for a narrow layout. Put source elements before the required fallback img. The img owns the alt text and displayed size."
        ]
      },
      {
        "heading": "Add media only after the basics",
        "points": [
          "video and audio controls expose native playback buttons. source supplies a file URL and its media type; use files you have permission to share.",
          "A captions track is a timed WebVTT text file. Captions include speech and meaningful sounds. Supply a transcript too; controls and a track element alone do not prove accessible media.",
          "The playback examples need real clip.webm and tone.wav files beside the page. Missing assets still show controls but cannot play. Browser codec support and autoplay policies differ; do not promise autoplay."
        ]
      }
    ],
    "terms": [
      {
        "term": "relative path",
        "meaning": "A relative path is an address resolved using a base address."
      },
      {
        "term": "absolute URL",
        "meaning": "An absolute URL gives a complete address including its scheme and host."
      },
      {
        "term": "alt text",
        "meaning": "Alt text communicates an image’s purpose when the picture cannot be seen."
      },
      {
        "term": "layout shift",
        "meaning": "Layout shift is movement of visible content while a page is loading."
      },
      {
        "term": "responsive images",
        "meaning": "Responsive images let the browser choose image files for different viewing conditions."
      },
      {
        "term": "captions",
        "meaning": "Captions are synchronized text for speech and relevant sounds in media."
      }
    ],
    "examples": [
      {
        "title": "Jump to a paragraph",
        "environment": "browser",
        "language": "html",
        "code": "<a href=\"#note\">Read the note</a>\n<p id=\"note\">Bring a notebook.</p>",
        "walkthrough": [
          "Step 1: Create a link pointing to the element whose id is note.",
          "Step 2: Give the paragraph that id so the link has a destination.",
          "Step 3: The browser shows: A Read the note link appears above Bring a notebook.; following it targets that paragraph."
        ],
        "output": "A Read the note link appears above Bring a notebook.; following it targets that paragraph."
      },
      {
        "title": "An illustrated guide link",
        "environment": "browser",
        "language": "html",
        "code": "<p><a href=\"guide.html\">Read the local guide</a></p>\n<p><a href=\"https://example.org/\" target=\"_blank\" rel=\"noopener\">Visit the reference site (new tab)</a></p>\n<img src=\"data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27120%27%20height=%2760%27%3E%3Crect%20width=%27120%27%20height=%2760%27%20fill=%27blue%27/%3E%3C/svg%3E\" alt=\"A solid blue rectangle\" width=\"120\" height=\"60\">",
        "walkthrough": [
          "Step 1: Add a relative link to guide.html in the current directory.",
          "Step 2: Add an absolute link that requests a new tab and explicitly protects the opener.",
          "Step 3: Embed a complete image directly in the address, describe it with alt text, and reserve its 120 by 60 pixel size.",
          "Step 4: The browser shows: Two links appear in separate paragraphs, followed by a blue rectangle 120px wide and 60px high. The second link requests a new tab when followed."
        ],
        "output": "Two links appear in separate paragraphs, followed by a blue rectangle 120px wide and 60px high. The second link requests a new tab when followed."
      },
      {
        "title": "Choose a source for the displayed image width",
        "environment": "browser",
        "language": "html",
        "code": "<style>img { width: 240px; max-width: 100%; height: auto; }</style>\n<img src=\"scene-240.svg\"\n     srcset=\"scene-240.svg 240w, scene-480.svg 480w\"\n     sizes=\"240px\" width=\"240\" height=\"120\"\n     alt=\"A navy circle on a blue background\">",
        "walkthrough": [
          "Save the two companion SVG files beside this HTML page. Their intrinsic widths really are 240 and 480 pixels.",
          "src is the ordinary fallback URL. Each w descriptor in srcset gives that file's intrinsic width, not its CSS width.",
          "CSS displays the image at 240px, or less when its container is narrower. sizes tells the browser to plan for a 240px slot; it does not set layout.",
          "At device pixel ratio 2 a 240px slot may need around 480 source pixels. Inspect currentSrc in DevTools; cache and browser policy can affect selection.",
          "Try a responsive layout with sizes=\"(max-width: 260px) calc(100vw - 16px), 240px\" if the image must also use the narrow viewport width."
        ],
        "output": "A blue 240 by 120 image (or proportionally smaller) appears. Inspect currentSrc to see the chosen file; do not assume every browser picks the same URL.",
        "files": [
          {
            "name": "scene-240.svg",
            "language": "html",
            "code": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"240\" height=\"120\" viewBox=\"0 0 240 120\"><rect width=\"240\" height=\"120\" fill=\"skyblue\"/><circle cx=\"120\" cy=\"60\" r=\"40\" fill=\"navy\"/></svg>"
          },
          {
            "name": "scene-480.svg",
            "language": "html",
            "code": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"480\" height=\"240\" viewBox=\"0 0 240 120\"><rect width=\"240\" height=\"120\" fill=\"skyblue\"/><circle cx=\"120\" cy=\"60\" r=\"40\" fill=\"navy\"/></svg>"
          }
        ]
      },
      {
        "title": "Use picture for art direction",
        "environment": "browser",
        "language": "html",
        "code": "<picture>\n  <source media=\"(max-width: 600px)\" srcset=\"scene-240.svg\">\n  <img src=\"scene-480.svg\" width=\"240\" height=\"120\" alt=\"A navy circle on blue\">\n</picture>",
        "walkthrough": [
          "Save the companion images from the preceding example. Here they use the same artwork so source changes are easy to inspect.",
          "At a viewport no wider than 600px, the source media condition selects scene-240.svg. Otherwise img supplies scene-480.svg.",
          "For real art direction replace the small file with a carefully chosen close crop. Resize and inspect currentSrc."
        ],
        "output": "The same circle appears; the selected file changes at the media condition."
      },
      {
        "title": "Video controls and timed captions",
        "environment": "browser",
        "language": "html",
        "code": "<video controls width=\"320\">\n  <source src=\"clip.webm\" type=\"video/webm\">\n  <track kind=\"captions\" src=\"captions.vtt\" srclang=\"en\" label=\"English\" default>\n</video>\n<p>Transcript: A blue circle is shown. There is no speech.</p>",
        "walkthrough": [
          "Supply a real clip.webm beside the page; a filename in markup does not create a video.",
          "Create captions.vtt as UTF-8 text: WEBVTT, a blank line, then 00:00.000 --> 00:02.000 and a line saying [No speech]. Use real speech/sound captions for real content.",
          "Serve through a local HTTP server. Press Play, enable captions, and check that the timed line matches the video. Native controls vary by browser.",
          "The paragraph provides a simple transcript for this silent fixture. A real informative visual may need fuller description."
        ],
        "output": "With valid local assets, playback works and the caption track can be enabled. Without them only the controls are visible."
      },
      {
        "title": "Audio needs a playable sound file",
        "environment": "browser",
        "language": "html",
        "code": "<audio controls src=\"tone.wav\"></audio>\n<p>Transcript: One short steady tone; no speech.</p>",
        "walkthrough": [
          "Supply a real WAV file named tone.wav next to the page and serve locally.",
          "Press Play. Native controls provide playback, volume and seeking according to browser support.",
          "A file URL is not evidence that the file exists; inspect Network for failures. This transcript describes the fixture only."
        ],
        "output": "A native audio control plays the supplied tone. Missing files produce a load error instead."
      }
    ],
    "keyPoints": [
      "Use descriptive links and appropriate alt text.",
      "srcset/sizes choose resolution; picture can choose a crop.",
      "Media needs actual assets, captions and a transcript appropriate to its content."
    ],
    "commonMistakes": [
      "Expecting sizes to set an image's CSS width.",
      "Claiming captions or playback work without loading the media files."
    ],
    "links": [
      {
        "title": "Images",
        "url": "https://web.dev/learn/html/images",
        "kind": "article",
        "language": "English",
        "why": "Introduces image alternatives, dimensions, and image selection."
      }
    ]
  },
  {
    "topicId": "hc-forms",
    "summary": "Forms collect information and send it to a destination. Labels, suitable input types, and simple checks help people enter useful values.",
    "syntax": [
      {
        "title": "Label, named input and submit",
        "language": "html",
        "code": "<form action=\"/echo\" method=\"get\">\n  <label for=\"name\">Name</label>\n  <input id=\"name\" name=\"name\" type=\"text\" required>\n  <button type=\"submit\">Send</button>\n</form>\n<button type=\"button\">Help</button>\n<button type=\"reset\">Reset</button>",
        "parts": [
          {
            "part": "for / id",
            "meaning": "Match to associate the visible label with its input."
          },
          {
            "part": "name / action / method",
            "meaning": "Choose the submitted key, receiving URL and GET or POST transport."
          },
          {
            "part": "required / type=\"submit\"",
            "meaning": "Require a value and trigger form submission/validation."
          },
          {
            "part": "type=\"button\" / type=\"reset\"",
            "meaning": "Avoid form submission for an ordinary action, or restore the form's initial values."
          }
        ]
      },
      {
        "title": "Input types and constraints",
        "language": "html",
        "code": "<input type=\"email\" name=\"email\" required>\n<input type=\"number\" name=\"seats\" min=\"1\" max=\"5\" step=\"1\">\n<input type=\"text\" name=\"code\" pattern=\"[A-Z]{3}\" aria-label=\"Three uppercase letters\">",
        "parts": [
          {
            "part": "email / number / text",
            "meaning": "Choose browser input behaviour appropriate to the answer."
          },
          {
            "part": "min / max / step",
            "meaning": "Constrain numeric range and increments."
          },
          {
            "part": "pattern",
            "meaning": "Requires the entire nonempty text value to match; add required to reject an empty value."
          }
        ]
      },
      {
        "title": "Choices and longer answers",
        "language": "html",
        "code": "<fieldset><legend>Plan</legend>\n  <label><input type=\"radio\" name=\"plan\" value=\"basic\"> Basic</label>\n  <label><input type=\"radio\" name=\"plan\" value=\"pro\"> Pro</label>\n</fieldset>\n<label><input type=\"checkbox\" name=\"updates\" value=\"yes\"> Send updates</label>\n<label>City <select name=\"city\"><option value=\"hyd\">Hyderabad</option></select></label>\n<label>Message <textarea name=\"message\" rows=\"3\"></textarea></label>",
        "parts": [
          {
            "part": "fieldset / legend",
            "meaning": "Group related controls under a shared question."
          },
          {
            "part": "radio / checkbox",
            "meaning": "One choice per radio name versus independent checked choices."
          },
          {
            "part": "select / option / textarea",
            "meaning": "Choose from options or write multiple lines."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Start with one field",
        "points": [
          "A form groups controls to submit together. A label connected through for and id names an input; a placeholder is not a replacement for a visible label.",
          "name is the key sent to the server. id connects the label; the two attributes have different jobs. A submit button works with a mouse and keyboard.",
          "Use type=\"button\" for a button that must not submit, type=\"submit\" to send the form and type=\"reset\" to restore its initial values. A button inside a form defaults to submit, so write the type intentionally."
        ]
      },
      {
        "heading": "Choose a control for the answer",
        "points": [
          "Use text for a short answer, email for an address and number for quantities. min, max and step constrain a number; type=email checks shape, not ownership of an address.",
          "Radio buttons with the same name allow one selection. Checkboxes allow independent yes/no choices. fieldset and legend give related controls a shared question.",
          "select offers a fixed set of options; textarea collects multiline text. Set option values for the submitted data."
        ]
      },
      {
        "heading": "Validate, then submit",
        "points": [
          "required checks that a value is present. pattern checks the whole nonempty value for applicable text input types; provide clear instructions, not only an error.",
          "Native validation blocks an invalid ordinary submit. It can be bypassed, so the server must validate and authorize all data again.",
          "GET puts successful control values into the URL, useful for searches. POST sends them in the request body; it still needs HTTPS. Unchecked checkboxes and controls without name are omitted. These examples use a local /echo fixture when submitting."
        ]
      }
    ],
    "terms": [
      {
        "term": "control",
        "meaning": "A control is a field or button that a person can interact with."
      },
      {
        "term": "name",
        "meaning": "The name attribute supplies a field’s key in submitted data."
      },
      {
        "term": "label",
        "meaning": "A label provides a field’s visible description and can be connected to the field."
      },
      {
        "term": "fieldset",
        "meaning": "A fieldset groups related form controls under a legend."
      },
      {
        "term": "validation",
        "meaning": "Validation checks whether entered values follow stated rules."
      },
      {
        "term": "regular expression",
        "meaning": "A regular expression is a written rule for matching text."
      }
    ],
    "examples": [
      {
        "title": "A named text field",
        "environment": "browser",
        "language": "html",
        "code": "<form action=\"/search\" method=\"get\">\n<label for=\"query\">Search words</label>\n<input id=\"query\" name=\"q\" type=\"text\" required>\n<button type=\"submit\">Search</button>\n</form>",
        "walkthrough": [
          "Step 1: Group the search controls and choose GET submission to /search.",
          "Step 2: Connect Search words to the input whose id is query.",
          "Step 3: Create a required text field whose submitted key is q.",
          "Step 4: Add the button that submits the form after browser checks.",
          "Step 5: The browser shows: A Search words label, a text field, and a Search button appear. Empty submission is blocked; entering tea submits q=tea to /search."
        ],
        "output": "A Search words label, a text field, and a Search button appear. Empty submission is blocked; entering tea submits q=tea to /search."
      },
      {
        "title": "Email and quantity validation",
        "environment": "browser",
        "language": "html",
        "code": "<form action=\"/echo\">\n<label>Email <input name=\"email\" type=\"email\" required></label>\n<label>Seats <input name=\"seats\" type=\"number\" min=\"1\" max=\"5\" step=\"1\" required></label>\n<button>Send</button>\n</form>",
        "walkthrough": [
          "Try an empty form: both required fields are invalid.",
          "Type bad as the email and 6 as seats: each violates its type/range rule.",
          "Type learner@example.com and 2: checkValidity() is true, but this does not verify that the email exists.",
          "On a real service the server repeats validation; the example has no production signup endpoint."
        ],
        "output": "Invalid values block ordinary submission. A shaped email and an integer from 1 to 5 pass these native checks."
      },
      {
        "title": "One plan and independent updates",
        "environment": "browser",
        "language": "html",
        "code": "<form>\n<fieldset><legend>Plan</legend>\n<label><input type=\"radio\" name=\"plan\" value=\"basic\" checked> Basic</label>\n<label><input type=\"radio\" name=\"plan\" value=\"pro\"> Pro</label>\n</fieldset>\n<label><input type=\"checkbox\" name=\"updates\" value=\"yes\"> Send updates</label>\n</form>",
        "walkthrough": [
          "The initial radio value is basic. Choose Pro: Basic becomes unchecked because the names match.",
          "Tick Send updates independently; it does not change the selected plan.",
          "In DevTools, [...new FormData(document.querySelector(\"form\"))] contains plan=pro and updates=yes. Untick updates and its key is absent."
        ],
        "output": "Only one plan is selected at a time; updates remains an independent checkbox."
      },
      {
        "title": "Select and multiline message",
        "environment": "browser",
        "language": "html",
        "code": "<form>\n<label>City <select name=\"city\"><option value=\"hyd\">Hyderabad</option><option value=\"blr\">Bengaluru</option></select></label>\n<label>Message <textarea name=\"message\" rows=\"3\"></textarea></label>\n</form>",
        "walkthrough": [
          "The first option is selected initially. Choosing Bengaluru sends blr, not its visible label.",
          "Write two lines in the textarea; its value preserves the line break.",
          "Inspect new FormData(form) in DevTools; both controls have names and are included."
        ],
        "output": "The page shows a city dropdown and a three-row message field."
      },
      {
        "title": "Pattern instructions and required",
        "environment": "browser",
        "language": "html",
        "code": "<form><label>Code (three uppercase letters) <input name=\"code\" pattern=\"[A-Z]{3}\" required></label><button>Check</button></form>",
        "walkthrough": [
          "Try AB: it is too short. Try abc: lowercase does not match this pattern.",
          "ABC matches. An empty value fails required, rather than pattern by itself.",
          "The visible instruction tells the user what to enter before an error occurs."
        ],
        "output": "Only exactly three uppercase A-Z letters pass these two native constraints."
      },
      {
        "title": "Button types have different jobs",
        "environment": "browser",
        "language": "html",
        "code": "<form action=\"/echo\" method=\"get\">\n<label>Name <input name=\"name\" value=\"Harsha\"></label>\n<button type=\"button\">Help</button>\n<button type=\"reset\">Reset</button>\n<button type=\"submit\">Send</button>\n</form>",
        "walkthrough": [
          "Change Name to another value. Help has no attached action and does not submit the form.",
          "Reset restores the input's initial Harsha value, not an empty string. Use reset sparingly because it discards user changes.",
          "Send submits name=Harsha to /echo after the reset. The receiving route must exist; use a local fixture for this demonstration.",
          "An omitted type on a button inside this form normally behaves as submit, so explicit types prevent accidental requests."
        ],
        "output": "Help leaves the form unchanged; Reset restores Harsha; Send requests /echo?name=Harsha."
      }
    ],
    "keyPoints": [
      "Label controls and give submitted fields a name.",
      "Choose input types and native constraints before custom validation.",
      "Server-side validation remains mandatory."
    ],
    "commonMistakes": [
      "Relying on placeholders as labels.",
      "Treating native validation or POST alone as security."
    ],
    "links": [
      {
        "title": "Forms",
        "url": "https://web.dev/learn/html/forms",
        "kind": "article",
        "language": "English",
        "why": "Explains field labels, form controls, and submission basics."
      }
    ]
  },
  {
    "topicId": "hc-lists-tables",
    "summary": "Lists group related items. Tables connect values to row and column headings so readers can compare them.",
    "syntax": [
      {
        "title": "Three list kinds",
        "language": "html",
        "code": "<ul><li>HTML</li><li>CSS</li></ul>\n<ol><li>Open file</li><li>Save file</li></ol>\n<dl><dt>HTML</dt><dd>Describes page structure.</dd></dl>",
        "parts": [
          {
            "part": "ul / li",
            "meaning": "An unordered collection of list items."
          },
          {
            "part": "ol / li",
            "meaning": "An ordered sequence of list items."
          },
          {
            "part": "dl / dt / dd",
            "meaning": "A description list containing a term and its description."
          }
        ]
      },
      {
        "title": "Simple data table",
        "language": "html",
        "code": "<table>\n<caption>Fruit counts</caption>\n<thead><tr><th scope=\"col\">Fruit</th><th scope=\"col\">Count</th></tr></thead>\n<tbody><tr><th scope=\"row\">Apples</th><td>3</td></tr></tbody>\n</table>",
        "parts": [
          {
            "part": "caption",
            "meaning": "Gives the table a visible name."
          },
          {
            "part": "thead / tbody / tr",
            "meaning": "Group rows and define each row."
          },
          {
            "part": "th scope / td",
            "meaning": "Associate simple row/column headers with data cells."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Pick a list before a table",
        "points": [
          "ul describes items with no required order; ol describes a sequence where order matters. Each entry is li.",
          "dl groups terms and descriptions using dt and dd. It is useful for a glossary or metadata, not a sequence of steps."
        ]
      },
      {
        "heading": "Use tables for relationships",
        "points": [
          "A table describes data across rows and columns. caption names the table. tr is a row, th is a header and td is a data cell.",
          "thead and tbody group header and data rows. In a simple table, scope=\"col\" names a column and scope=\"row\" names a row.",
          "Do not use tables just to position page content. Complex merged headers require additional care beyond this simple example."
        ]
      }
    ],
    "terms": [
      {
        "term": "unordered list",
        "meaning": "A ul list groups items whose order is not important."
      },
      {
        "term": "ordered list",
        "meaning": "An ol list groups items in a meaningful order."
      },
      {
        "term": "description list",
        "meaning": "A dl list associates names with descriptions."
      },
      {
        "term": "scope",
        "meaning": "This attribute identifies the cells described by a table heading."
      }
    ],
    "examples": [
      {
        "title": "Unordered options",
        "environment": "browser",
        "language": "html",
        "code": "<ul><li>HTML</li><li>CSS</li></ul>",
        "walkthrough": [
          "ul groups two items without implying a required sequence.",
          "Each li is a separate list item; browsers normally show bullets."
        ],
        "output": "Two bulleted items: HTML and CSS."
      },
      {
        "title": "Ordered steps",
        "environment": "browser",
        "language": "html",
        "code": "<ol><li>Open file</li><li>Save file</li></ol>",
        "walkthrough": [
          "ol communicates sequence, not just a visual numbering preference.",
          "Open file is first and Save file is second."
        ],
        "output": "Two numbered steps in that order."
      },
      {
        "title": "Terms and descriptions",
        "environment": "browser",
        "language": "html",
        "code": "<dl><dt>HTML</dt><dd>Describes page structure.</dd><dt>CSS</dt><dd>Styles the page.</dd></dl>",
        "walkthrough": [
          "Each dt is a term, followed by its dd description.",
          "The browser may indent descriptions; the important distinction is the relationship, not a particular indentation."
        ],
        "output": "HTML and CSS each appear with their explanation."
      },
      {
        "title": "A table with row and column headers",
        "environment": "browser",
        "language": "html",
        "code": "<table><caption>Fruit counts</caption><thead><tr><th scope=\"col\">Fruit</th><th scope=\"col\">Count</th></tr></thead><tbody><tr><th scope=\"row\">Apples</th><td>3</td></tr></tbody></table>",
        "walkthrough": [
          "caption names the data set.",
          "The header row establishes Fruit and Count columns. Apples is also a row header.",
          "The data cell 3 belongs to Count and Apples. This markup exposes simple relationships; test spoken navigation manually with a screen reader."
        ],
        "output": "A table titled Fruit counts, with Apples and count 3."
      }
    ],
    "keyPoints": [
      "ul is unordered, ol is ordered, dl pairs terms and descriptions.",
      "Tables represent related data, not page layout.",
      "Use caption and header relationships."
    ],
    "commonMistakes": [
      "Choosing ol merely to indent text.",
      "Using td for every table cell."
    ],
    "links": [
      {
        "title": "Tables",
        "url": "https://web.dev/learn/html/tables",
        "kind": "article",
        "language": "English",
        "why": "Shows table structure and heading relationships with small examples."
      }
    ]
  },
  {
    "topicId": "hc-html-accessibility",
    "summary": "Accessible HTML helps people read and use a page with different devices and abilities. Clear structure and built-in controls solve many common problems.",
    "syntax": [
      {
        "title": "Control labels and accessible names",
        "language": "html",
        "code": "<label for=\"search\">Search</label>\n<input type=\"search\" id=\"search\" name=\"query\">\n<button type=\"button\" aria-label=\"Close\">×</button>\n<section aria-labelledby=\"section-title\">\n  <h2 id=\"section-title\">Section title</h2>\n</section>",
        "parts": [
          {
            "part": "<label for=\"search\">",
            "meaning": "Connects the visible label to the control with id search."
          },
          {
            "part": "type=\"search\"",
            "meaning": "Selects a single-line search input."
          },
          {
            "part": "id=\"search\"",
            "meaning": "Provides the unique target of the label association."
          },
          {
            "part": "name=\"query\"",
            "meaning": "Sets the submission key if the input belongs to a form."
          },
          {
            "part": "type=\"button\"",
            "meaning": "Prevents the button from submitting a form."
          },
          {
            "part": "aria-label=\"Close\"",
            "meaning": "Supplies an accessible name when visible button content does not describe its action."
          },
          {
            "part": "<section aria-labelledby=\"section-title\">",
            "meaning": "Names this section from the referenced heading, making it a region landmark."
          },
          {
            "part": "<h2 id=\"section-title\">",
            "meaning": "Provides a second-level heading and the unique target for the section name."
          }
        ]
      },
      {
        "title": "Landmark and focus targets",
        "language": "html",
        "code": "<div role=\"main\" tabindex=\"-1\">\n  <!-- main content -->\n</div>\n<div tabindex=\"0\">Focusable content</div>",
        "parts": [
          {
            "part": "role=\"main\"",
            "meaning": "Identifies the page main-content landmark; normally prefer the native main element."
          },
          {
            "part": "tabindex=\"-1\"",
            "meaning": "Allows programmatic focus while excluding this element from sequential keyboard navigation."
          },
          {
            "part": "tabindex=\"0\"",
            "meaning": "Includes this element in sequential focus order; it adds no keyboard interaction behavior."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Start with usable content",
        "points": [
          "Think of a public building with clear signs, readable labels, and reachable doors. Accessibility means people with different abilities can use the page, including people who navigate without a mouse.",
          "An element is a piece of HTML content. Native elements are the built-in choices, such as button and input, that already provide useful behavior and information to browsers and assistive tools.",
          "A screen reader presents page information through speech or braille. It depends on meaningful structure and names, so a page that looks understandable can still be confusing when its HTML is poorly chosen."
        ]
      },
      {
        "heading": "Give the page a map",
        "points": [
          "Headings name topics and show their levels through h1 to h6. Use a clear main heading and sensible levels underneath it so readers can understand the content outline and jump between topics.",
          "Landmarks are page regions that assistive tools can offer for quick navigation. Main identifies central content and nav identifies major navigation; these are the page equivalent of the building’s signs.",
          "Give form fields visible labels and connect label for to input id. For images, alt supplies replacement text; use useful words for meaningful pictures and an empty alt for decoration."
        ]
      },
      {
        "heading": "Keep keyboard travel sensible",
        "points": [
          "Keyboard focus is the current destination for keyboard input, often marked with an outline. Pressing Tab usually moves between available links, buttons, and fields in their document order, subject to browser settings.",
          "Keep the HTML order logical and preserve visible focus indicators. Moving things around visually with CSS, the language for appearance, does not necessarily change the order in which keyboard users reach them.",
          "The tabindex attribute adjusts focus participation: tabindex=\"0\" includes an otherwise non-tabbable element in the normal Tab sequence. It does not add button behavior, a useful name, or keyboard activation."
        ]
      },
      {
        "heading": "Add extra meaning carefully",
        "points": [
          "Tabindex=\"-1\" excludes an element from the ordinary Tab sequence while allowing it to receive focus through other means. It is useful for destinations, but does not move focus there by itself.",
          "ARIA is a set of attributes that supplies accessibility information. Its first rule is to use a suitable native element first: a real button already supports keyboard activation without rebuilding that behavior.",
          "Aria-label supplies an accessible name, meaning the name assistive tools receive, on elements that support naming. Use it only when needed, keep it consistent with visible words, and prefer a visible label where practical."
        ]
      }
    ],
    "terms": [
      {
        "term": "accessibility",
        "meaning": "Accessibility means people with different abilities can use the content."
      },
      {
        "term": "native element",
        "meaning": "A native element is a built-in HTML element with its standard meaning and behavior."
      },
      {
        "term": "landmark",
        "meaning": "A landmark is a page region offered for navigation by assistive tools."
      },
      {
        "term": "keyboard focus",
        "meaning": "Keyboard focus identifies the element currently receiving keyboard input."
      },
      {
        "term": "ARIA",
        "meaning": "ARIA attributes supply accessibility information when HTML alone needs help expressing it."
      },
      {
        "term": "accessible name",
        "meaning": "An accessible name is the name assistive tools receive for an element."
      }
    ],
    "examples": [
      {
        "title": "A clear link name",
        "environment": "browser",
        "language": "html",
        "code": "<a href=\"#instructions\">Read instructions</a>\n<h1 id=\"instructions\">Instructions</h1>\n<p>Use the labeled fields below.</p>",
        "walkthrough": [
          "Step 1: Provide a link whose visible words describe its destination.",
          "Step 2: Add the main heading and give it the destination id.",
          "Step 3: Put the short instruction beneath its heading.",
          "Step 4: The browser shows: A Read instructions link appears above the Instructions heading and its text. The link is reachable with Tab in the usual keyboard configuration."
        ],
        "output": "A Read instructions link appears above the Instructions heading and its text. The link is reachable with Tab in the usual keyboard configuration."
      },
      {
        "title": "An accessible search area",
        "environment": "browser",
        "language": "html",
        "code": "<nav aria-label=\"Page\"><a href=\"#search-title\">Go to search</a></nav>\n<main>\n<h1 id=\"search-title\" tabindex=\"-1\">Search notes</h1>\n<form action=\"/search\" method=\"get\">\n<label for=\"search\">Search words</label>\n<input id=\"search\" name=\"q\" type=\"search\">\n<button type=\"submit\">Search</button>\n</form>\n</main>",
        "walkthrough": [
          "Step 1: Name the navigation region Page and provide a descriptive link to the search heading.",
          "Step 2: Identify the central content using its native landmark element.",
          "Step 3: Give the page its main heading; minus one allows focus without adding it to ordinary Tab stops.",
          "Step 4: Group the search controls and choose a GET destination.",
          "Step 5: Provide a visible label connected to the search field.",
          "Step 6: Use a native search field with the submitted name q.",
          "Step 7: Use a real submit button so keyboard activation is built in.",
          "Step 8: The browser shows: The page shows Go to search, the Search notes heading, a Search words field, and a Search button. Normal forward Tab order is link, field, button; the heading is skipped."
        ],
        "output": "The page shows Go to search, the Search notes heading, a Search words field, and a Search button. Normal forward Tab order is link, field, button; the heading is skipped."
      }
    ],
    "keyPoints": [
      "Prefer native HTML before adding ARIA.",
      "Use headings and landmarks to describe structure.",
      "Connect fields with visible labels and provide image alternatives.",
      "Keep document order and focus indicators usable.",
      "Tabindex 0 joins the normal sequence; -1 stays outside it.",
      "Aria-label names an element but does not implement behavior."
    ],
    "commonMistakes": [
      "Adding tabindex to a div does not turn it into a working button.",
      "Removing focus outlines without a visible replacement makes keyboard navigation difficult.",
      "Adding an aria-label that disagrees with visible text can confuse users."
    ],
    "links": [
      {
        "title": "Focus",
        "url": "https://web.dev/learn/html/focus",
        "kind": "article",
        "language": "English",
        "why": "Shows how built-in elements and tabindex affect keyboard navigation."
      }
    ]
  },
  {
    "topicId": "hc-selectors",
    "summary": "Selectors tell CSS which HTML elements to style. Combinators connect selectors so a rule can depend on where elements appear.",
    "syntax": [
      {
        "title": "Names, attributes and selector lists",
        "language": "css",
        "code": "p { color: navy; }\n.note { font-weight: bold; }\n#intro { text-decoration: underline; }\ninput[type=\"email\"] { border: 2px solid navy; }\np.note { background: lightblue; }\nh1, h2 { font-family: sans-serif; }",
        "parts": [
          {
            "part": "p / .note / #intro",
            "meaning": "Select a tag, class, or unique id."
          },
          {
            "part": "[type=\"email\"]",
            "meaning": "Select only the matching attribute value."
          },
          {
            "part": "p.note / h1, h2",
            "meaning": "Require both conditions versus match either listed selector."
          }
        ]
      },
      {
        "title": "Descendants, children and siblings",
        "language": "css",
        "code": ".box p { color: navy; }\n.box > p { font-weight: bold; }\nh2 + p { text-decoration: underline; }\nh2 ~ p { background: lightblue; }",
        "parts": [
          {
            "part": "space / >",
            "meaning": "Select any-depth descendants versus direct children."
          },
          {
            "part": "+ / ~",
            "meaning": "Select the next element sibling versus all later matching siblings."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Read one selector at a time",
        "points": [
          "A selector finds elements; the declarations inside braces style those matches. p matches a tag, .note matches a class, and #intro matches an id that should be unique.",
          "[type=\"email\"] matches an attribute value. p.note requires a paragraph with the note class; p, .note is a list that matches either selector."
        ]
      },
      {
        "heading": "Then follow relationships",
        "points": [
          "A space selects descendants at any depth. > selects direct children only.",
          "+ selects the immediately following element sibling. ~ selects all later matching element siblings under the same parent; neither selects earlier siblings.",
          "Use DevTools to highlight matches before changing declarations. Matching an element and winning a style conflict are separate questions; the cascade decides the winner."
        ]
      }
    ],
    "terms": [
      {
        "term": "selector",
        "meaning": "A selector identifies which elements a CSS rule matches."
      },
      {
        "term": "declaration",
        "meaning": "A declaration assigns a value to a CSS property."
      },
      {
        "term": "class",
        "meaning": "A class is a reusable HTML label that a dot-prefixed selector can match."
      },
      {
        "term": "attribute selector",
        "meaning": "An attribute selector matches an HTML attribute’s presence or value."
      },
      {
        "term": "combinator",
        "meaning": "A combinator describes a relationship between elements in a selector."
      },
      {
        "term": "sibling",
        "meaning": "Sibling elements have the same parent element."
      }
    ],
    "examples": [
      {
        "title": "Match a class",
        "environment": "browser",
        "language": "css",
        "html": "<p class=\"notice\">Read this</p>\n<p>Other text</p>\n<div>End</div>",
        "code": ".notice {\n  color: blue;\n}",
        "walkthrough": [
          "Step 1: Select every element whose class list includes notice.",
          "Step 2: Set the selected element’s text color to blue.",
          "Step 3: The browser shows: Read this is blue; Other text stays the default text color."
        ],
        "output": "Read this is blue; Other text stays the default text color."
      },
      {
        "title": "Direct and nested paragraphs",
        "environment": "browser",
        "language": "css",
        "html": "<section class=\"card\">\n<h2>Reading</h2>\n<p>First tip</p>\n<div>\n<p class=\"note\">Second tip</p>\n</div>\n</section>",
        "code": ".card > p {\n  color: blue;\n}\n.card .note {\n  color: green;\n}\nh2 + p {\n  text-decoration: underline;\n}",
        "walkthrough": [
          "Step 1: Select paragraph children directly inside an element with class card.",
          "Step 2: Make those direct paragraphs blue.",
          "Step 3: Select elements with class note anywhere inside a card.",
          "Step 4: Make those note elements green.",
          "Step 5: Select paragraphs immediately following an h2 with the same parent.",
          "Step 6: Underline those paragraphs to show the sibling match.",
          "Step 7: The browser shows: The heading reads Reading. The First tip paragraph is blue and underlined; the nested Second tip paragraph is green and has no underline."
        ],
        "output": "The heading reads Reading. The First tip paragraph is blue and underlined; the nested Second tip paragraph is green and has no underline."
      },
      {
        "title": "ID targets one element",
        "environment": "browser",
        "language": "css",
        "code": "#intro { color: rgb(0, 0, 128); }",
        "walkthrough": [
          "#intro matches only the paragraph whose id is intro.",
          "Next has no matching id; it keeps the inherited/default text color."
        ],
        "output": "Start is navy; Next is not selected by this rule.",
        "html": "<p id=\"intro\">Start</p><p>Next</p>"
      },
      {
        "title": "Attribute value narrows the match",
        "environment": "browser",
        "language": "css",
        "code": "input[type=\"email\"] { border: 3px solid navy; }",
        "walkthrough": [
          "The email input matches both the tag and attribute condition.",
          "The text input is still an input, but its type is different."
        ],
        "output": "Only Email gets the 3px navy border.",
        "html": "<label>Email <input type=\"email\"></label><label>Name <input type=\"text\"></label>"
      },
      {
        "title": "All later matching siblings",
        "environment": "browser",
        "language": "css",
        "code": "h2 ~ p { color: rgb(0, 0, 128); }",
        "walkthrough": [
          "Before is earlier, so it does not match.",
          "First after and Later are later p siblings of h2. The intervening div does not stop ~.",
          "Nested has a different parent, so it does not match. Compare h2 + p, which would select only First after here."
        ],
        "output": "First after and Later are navy; Before and Nested are not.",
        "html": "<section><p>Before</p><h2>Title</h2><p>First after</p><div><p>Nested</p></div><p>Later</p></section>"
      }
    ],
    "keyPoints": [
      "Match tags, classes, IDs and attributes before learning combinations.",
      "Combinators describe relationships, not visual position.",
      "Inspect actual matches before debugging priority."
    ],
    "commonMistakes": [
      "Confusing p.note with p, .note.",
      "Expecting ~ to reach nested or earlier elements."
    ],
    "links": [
      {
        "title": "Selectors",
        "url": "https://web.dev/learn/css/selectors",
        "kind": "article",
        "language": "English",
        "why": "Introduces matching elements before explaining their relationships."
      }
    ]
  },
  {
    "topicId": "hc-cascade-specificity",
    "summary": "The cascade chooses which CSS value wins when rules compete. Specificity and inheritance explain many results that otherwise seem surprising.",
    "syntax": [
      {
        "title": "Source order, specificity and inheritance",
        "language": "css",
        "code": "p { color: red; }\np { color: blue; }\n.note { color: green; }\n#intro { color: navy; }\n.parent { color: purple; }\n.child { color: teal; }",
        "parts": [
          {
            "part": "Repeated p rules",
            "meaning": "With equal priority and specificity, the later blue declaration wins."
          },
          {
            "part": ".note / #intro",
            "meaning": "A class beats a type; an ID beats a class in this same priority context."
          },
          {
            "part": ".parent / .child",
            "meaning": "Color may inherit, but a direct child declaration supplies its own value."
          }
        ]
      },
      {
        "title": "Inline and important author declarations",
        "language": "html",
        "code": "<style>.note { color: blue !important; }</style>\n<p class=\"note\" style=\"color: red\">Read</p>",
        "parts": [
          {
            "part": "style attribute",
            "meaning": "Normal inline red beats ordinary author stylesheet declarations."
          },
          {
            "part": "!important",
            "meaning": "This author important blue beats the normal inline red; it is not extra selector weight."
          }
        ]
      },
      {
        "title": "Normal cascade layer order",
        "language": "css",
        "code": "@layer base, components;\n@layer base { #intro { color: red; } }\n@layer components { p { color: blue; } }",
        "parts": [
          {
            "part": "@layer base, components",
            "meaning": "Establishes the order once; normal components declarations outrank normal base declarations."
          },
          {
            "part": "#intro versus p",
            "meaning": "Layer precedence is resolved before specificity; the later layer wins here."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "First solve a simple tie",
        "points": [
          "The cascade selects a winning value when several declarations apply. Start with two ordinary author rules, in the same layer, matching the same element.",
          "If their specificity is equal, the later declaration wins. This is source order, not the order of class names in the HTML."
        ]
      },
      {
        "heading": "Then compare selector weight",
        "points": [
          "Within the same relevant origin, importance and layer, compare specificity as ID count, class/attribute/pseudo-class count, then type/pseudo-element count.",
          "Compare counts from left to right; do not turn them into a decimal total. One ID beats many classes in this comparison. Inline normal styles outrank normal stylesheet declarations in the author origin."
        ]
      },
      {
        "heading": "Separate inheritance from conflicts",
        "points": [
          "Some properties, including color, inherit from a parent when the child has no winning specified value. Border and margin do not normally inherit.",
          "A rule directly targeting a child overrides an inherited color even if its selector is less specific than the parent's selector. They are values on different elements."
        ]
      },
      {
        "heading": "Later: importance and layers",
        "points": [
          "For author declarations, !important beats normal author declarations, including normal inline styles. It is a priority change, not a specificity increase; avoid using it to patch every conflict.",
          "For normal author rules, later declared layers outrank earlier layers; unlayered normal rules outrank layered normal rules. For important declarations that layer order is reversed, and layered important rules outrank unlayered important rules.",
          "This is a scoped starting model, not the whole cascade. User/browser origins, animations, transitions and scoped-style proximity also matter; active transitions can outrank important values. Use DevTools for a real conflict."
        ]
      }
    ],
    "terms": [
      {
        "term": "cascade",
        "meaning": "The cascade is the ordered process for choosing a winning CSS declaration."
      },
      {
        "term": "origin",
        "meaning": "Origin identifies whether styles come from the browser, the user, or the page author."
      },
      {
        "term": "importance",
        "meaning": "Importance is a cascade priority marked by !important."
      },
      {
        "term": "specificity",
        "meaning": "Specificity compares selector weights after earlier cascade priorities tie."
      },
      {
        "term": "inheritance",
        "meaning": "Inheritance passes some computed property values from a parent to a child."
      },
      {
        "term": "cascade layer",
        "meaning": "A cascade layer groups rules into a priority order considered before specificity."
      }
    ],
    "examples": [
      {
        "title": "A source-order tie",
        "environment": "browser",
        "language": "css",
        "html": "<main>\n<p>First</p>\n<p>Second</p>\n</main>",
        "code": "p {\n  color: red;\n}\np {\n  color: blue;\n}",
        "walkthrough": [
          "Step 1: Select every paragraph for the first author rule.",
          "Step 2: Set red as its candidate text color.",
          "Step 3: Select the same paragraphs again with equal specificity.",
          "Step 4: Set blue later in source order, so blue wins the tie.",
          "Step 5: The browser shows: Both First and Second appear in blue."
        ],
        "output": "Both First and Second appear in blue."
      },
      {
        "title": "Specificity within the same priority",
        "environment": "browser",
        "language": "css",
        "code": "p { color: red; }\n.note { color: green; }\n#intro { color: navy; }",
        "walkthrough": [
          "All three declarations are normal, unlayered author declarations on one paragraph.",
          "The ID selector wins before source order is considered; moving the p rule last would not beat it."
        ],
        "output": "Read is navy.",
        "html": "<p id=\"intro\" class=\"note\">Read</p>"
      },
      {
        "title": "Inheritance is a separate step",
        "environment": "browser",
        "language": "css",
        "code": "#parent { color: navy; }\nspan { color: green; }",
        "walkthrough": [
          "The div has navy text. em has no color rule and inherits navy.",
          "span has a directly specified green value, so it does not use the inherited navy. The parent ID is not competing for the child's declaration."
        ],
        "output": "Parent and Inherited are navy; Child is green.",
        "html": "<div id=\"parent\">Parent <span>Child</span><em>Inherited</em></div>"
      },
      {
        "title": "Normal inline style wins",
        "environment": "browser",
        "language": "html",
        "code": "<style>#intro { color: navy; }</style><p id=\"intro\" style=\"color: red\">Read</p>",
        "walkthrough": [
          "Both values are normal author declarations.",
          "Inline red wins over the stylesheet ID rule."
        ],
        "output": "Read is red."
      },
      {
        "title": "Important is not specificity",
        "environment": "browser",
        "language": "html",
        "code": "<style>p { color: blue !important; }</style><p style=\"color: red\">Read</p>",
        "walkthrough": [
          "The normal inline value is red.",
          "The author important declaration wins despite its simple type selector."
        ],
        "output": "Read is blue."
      },
      {
        "title": "Layer priority comes before specificity",
        "environment": "browser",
        "language": "css",
        "code": "@layer base, components;\n@layer base { #intro { color: red; } }\n@layer components { p { color: blue; } }",
        "walkthrough": [
          "The first line establishes normal layer precedence.",
          "The later components layer wins, even though its selector is just p. This example uses normal declarations only."
        ],
        "output": "Read is blue.",
        "html": "<p id=\"intro\">Read</p>"
      }
    ],
    "keyPoints": [
      "For equal priority, compare specificity before source order.",
      "Direct declarations and inheritance are different steps.",
      "Importance and layers can change which selectors are even compared."
    ],
    "commonMistakes": [
      "Saying the last rule always wins.",
      "Treating !important as an increase in specificity.",
      "Using normal layer order for important declarations."
    ],
    "links": [
      {
        "title": "The cascade",
        "url": "https://web.dev/learn/css/the-cascade",
        "kind": "article",
        "language": "English",
        "why": "Explains why competing style declarations produce one final result."
      }
    ]
  },
  {
    "topicId": "hc-box-model",
    "summary": "The box model describes the space an element uses. Box-sizing determines whether a declared size includes its padding and border.",
    "syntax": [
      {
        "title": "Sizing and borders",
        "language": "css",
        "code": ".box {\n  box-sizing: border-box;\n  border: 1px solid currentColor;\n}",
        "parts": [
          {
            "part": ".box",
            "meaning": "Selects elements assigned the box class."
          },
          {
            "part": "box-sizing: border-box",
            "meaning": "Makes specified width and height include padding and borders, excluding margins."
          },
          {
            "part": "border: 1px solid currentColor",
            "meaning": "Sets all border widths, styles and colors using the element text color."
          }
        ]
      },
      {
        "title": "Padding shorthand lengths",
        "language": "css",
        "code": ".all { padding: 1rem; }\n.axes { padding: 1rem 2rem; }\n.three { padding: 1rem 2rem 3rem; }\n.four { padding: 1rem 2rem 3rem 4rem; }",
        "parts": [
          {
            "part": ".all",
            "meaning": "Names the class selector for the one-value form."
          },
          {
            "part": "padding: 1rem",
            "meaning": "Sets padding on all four sides; rem units use the root font size."
          },
          {
            "part": ".axes",
            "meaning": "Names the class selector for the two-value form."
          },
          {
            "part": "padding: 1rem 2rem",
            "meaning": "Sets vertical padding first, then horizontal padding."
          },
          {
            "part": ".three",
            "meaning": "Names the class selector for the three-value form."
          },
          {
            "part": "padding: 1rem 2rem 3rem",
            "meaning": "Sets top, horizontal and bottom padding, in that order."
          },
          {
            "part": ".four",
            "meaning": "Names the class selector for the four-value form."
          },
          {
            "part": "padding: 1rem 2rem 3rem 4rem",
            "meaning": "Sets top, right, bottom and left padding, in that order."
          }
        ]
      },
      {
        "title": "Margin shorthand lengths",
        "language": "css",
        "code": ".all { margin: 1rem; }\n.axes { margin: 1rem 2rem; }\n.three { margin: 1rem 2rem 3rem; }\n.four { margin: 1rem 2rem 3rem 4rem; }",
        "parts": [
          {
            "part": ".all",
            "meaning": "Names the class selector for the one-value form."
          },
          {
            "part": "margin: 1rem",
            "meaning": "Sets outer spacing on all four sides; rem units use the root font size."
          },
          {
            "part": ".axes",
            "meaning": "Names the class selector for the two-value form."
          },
          {
            "part": "margin: 1rem 2rem",
            "meaning": "Sets vertical margins first, then horizontal margins."
          },
          {
            "part": ".three",
            "meaning": "Names the class selector for the three-value form."
          },
          {
            "part": "margin: 1rem 2rem 3rem",
            "meaning": "Sets top, horizontal and bottom margins, in that order."
          },
          {
            "part": ".four",
            "meaning": "Names the class selector for the four-value form."
          },
          {
            "part": "margin: 1rem 2rem 3rem 4rem",
            "meaning": "Sets top, right, bottom and left margins, in that order."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Picture a wrapped box",
        "points": [
          "Think of a gift inside wrapping, a firm outer case, and space between packages. The CSS box model similarly separates content, padding, border, and margin when the browser lays out an element.",
          "Content is the inner area holding text or images. Padding is space between that content and its border; it gives the contents breathing room without adding another visible HTML element.",
          "A border is the edge around the padding, and margin is space outside that edge. Background color normally paints the content and padding and extends underneath the border, but never paints the margin."
        ]
      },
      {
        "heading": "Read the declared sizes",
        "points": [
          "CSS is the language for controlling appearance. Its width and height properties set sizes; px means CSS pixels, which are layout units and do not necessarily match individual physical screen pixels.",
          "Box-sizing is the property deciding which box those declared sizes describe. With content-box, the initial value, width and height describe only the content, and padding and borders increase the outer dimensions.",
          "For width: 200px, padding: 10px, and border: 2px solid, content-box gives a border-to-border width of 224px. Add both sides: 200 plus 20 of padding plus 4 of border."
        ]
      },
      {
        "heading": "Include the wrapping",
        "points": [
          "With box-sizing: border-box, declared width includes content, padding, and border. The same 200px width, 10px padding, and 2px border leave a content width of 176px, assuming no other size constraints.",
          "Margin stays outside both sizing choices, so border-box does not include margin. A 200px border box with 10px left and right margins needs 220px across when those horizontal margins remain fixed.",
          "The gift comparison connects directly to the code: border-box measures the wrapped package, while content-box measures its contents. Neither measurement includes the gap left between neighboring packages."
        ]
      },
      {
        "heading": "Check spacing and height",
        "points": [
          "Margin collapsing means some touching vertical margins of ordinary block boxes combine into one margin. Two positive adjoining margins of 20px and 12px commonly make a 20px gap, rather than 32px.",
          "Collapsing can also occur between parents and children under specific conditions; horizontal margins do not collapse. Flex and grid containers, which arrange children with different layout systems, prevent this collapsing between their items.",
          "Let height grow with content when possible, since a fixed height can leave text outside its box. Ordinary inline text boxes do not use width and height like block boxes, so begin size calculations with block examples."
        ]
      }
    ],
    "terms": [
      {
        "term": "content",
        "meaning": "Content is the inner area holding an element’s text or images."
      },
      {
        "term": "padding",
        "meaning": "Padding is space inside the border around the content."
      },
      {
        "term": "border",
        "meaning": "A border is the edge drawn around content and padding."
      },
      {
        "term": "margin",
        "meaning": "Margin is space outside an element’s border."
      },
      {
        "term": "box-sizing",
        "meaning": "Box-sizing decides whether declared dimensions measure the content or the border box."
      },
      {
        "term": "margin collapsing",
        "meaning": "Margin collapsing combines certain adjoining vertical block margins into one margin."
      }
    ],
    "examples": [
      {
        "title": "A content-sized box",
        "environment": "browser",
        "language": "css",
        "html": "<main>\n<div class=\"box\">Hello</div>\n</main>",
        "code": ".box {\n  box-sizing: content-box;\n  width: 200px;\n  height: 40px;\n  padding: 10px;\n  border: 2px solid black;\n}",
        "walkthrough": [
          "Step 1: Select the element with class box.",
          "Step 2: Make width and height measure the content alone.",
          "Step 3: Set the content width to 200 CSS pixels.",
          "Step 4: Set the content height to 40 CSS pixels.",
          "Step 5: Add 10px of space on each of the four inner sides.",
          "Step 6: Add a solid black 2px border on each side.",
          "Step 7: The browser shows: A black-bordered box contains Hello. Its content is 200px by 40px, and its border-to-border size is 224px by 64px."
        ],
        "output": "A black-bordered box contains Hello. Its content is 200px by 40px, and its border-to-border size is 224px by 64px."
      },
      {
        "title": "Two border-sized cards",
        "environment": "browser",
        "language": "css",
        "html": "<main>\n<div class=\"card first\">First</div>\n<div class=\"card second\">Second</div>\n</main>",
        "code": ".card {\n  box-sizing: border-box;\n  width: 220px;\n  height: 80px;\n  padding: 10px;\n  border: 2px solid black;\n  margin: 0;\n}\n.first {\n  margin-bottom: 20px;\n}\n.second {\n  margin-top: 12px;\n}",
        "walkthrough": [
          "Step 1: Select both cards to give them shared dimensions.",
          "Step 2: Include padding and border in each declared size.",
          "Step 3: Set each border-to-border width to 220px.",
          "Step 4: Set each border-to-border height to 80px.",
          "Step 5: Reserve 10px of inner space on all sides.",
          "Step 6: Draw a 2px solid black border around each card.",
          "Step 7: Remove all other margins to make the gap calculation clear.",
          "Step 8: Select the first card for its lower spacing.",
          "Step 9: Set its bottom margin to 20px.",
          "Step 10: Select the second card for its upper spacing.",
          "Step 11: Set its top margin to 12px; it collapses with the preceding 20px margin.",
          "Step 12: The browser shows: Two black-bordered cards read First and Second. Each is 220px by 80px with 196px by 56px of content space; the gap between their borders is 20px."
        ],
        "output": "Two black-bordered cards read First and Second. Each is 220px by 80px with 196px by 56px of content space; the gap between their borders is 20px."
      }
    ],
    "keyPoints": [
      "The layers are content, padding, border, and margin.",
      "Content-box adds padding and border outside declared dimensions.",
      "Border-box includes padding and border in declared dimensions.",
      "Margin is outside both sizing modes.",
      "Certain vertical block margins collapse; horizontal margins do not.",
      "Fixed heights can let growing content overflow."
    ],
    "commonMistakes": [
      "Adding margin into a border-box width gives the wrong border-to-border measurement.",
      "Adding two adjoining positive vertical margins can overestimate the actual gap.",
      "Setting fixed heights without checking longer text can cause overflow."
    ],
    "links": [
      {
        "title": "Box Model",
        "url": "https://web.dev/learn/css/box-model",
        "kind": "article",
        "language": "English",
        "why": "Builds box dimensions from a simple layered-box comparison."
      }
    ]
  },
  {
    "topicId": "hc-units",
    "summary": "CSS units tell the browser how to measure sizes. Choose a unit based on what the size should follow.",
    "explanation": [
      {
        "heading": "Start with pixels and percentages",
        "points": [
          "A CSS pixel is a reference unit, not necessarily a hardware pixel. width: 100px asks for a 100 CSS-pixel width.",
          "For a normal block width, % refers to the containing block's width. Percentages depend on the property; do not assume every percentage uses the viewport."
        ]
      },
      {
        "heading": "Compare rem and em",
        "points": [
          "rem refers to the root element's font size: at 16px, 2rem is 32px.",
          "For font-size, em refers to the parent's computed font size. Nesting 2em font sizes gives 16 -> 32 -> 64px. For padding, em uses the element's own font size, so 1em padding on a 32px element is 32px."
        ]
      },
      {
        "heading": "Measure viewport space",
        "points": [
          "1vw is 1% of viewport width. vh uses the large viewport height in current mobile viewport-unit definitions; browser controls can cover part of that space.",
          "dvh follows the dynamic viewport height as mobile browser controls expand/collapse. svh uses the small viewport; lvh uses the large viewport.",
          "Desktop/headless browsers often show vh=dvh. Test real mobile toolbar changes before claiming a difference. Keep vh as a preceding fallback where older browsers need it."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Use rem for readable text scales, em for component-relative spacing, and percentages for container-relative widths.",
          "Viewport units can support page-height layouts, but avoid forcing overflowing content into a fixed screen height. Prefer min-height when content may grow."
        ]
      }
    ],
    "terms": [
      {
        "term": "CSS pixel",
        "meaning": "A CSS pixel is a standard layout measurement that can cover several physical screen dots."
      },
      {
        "term": "relative unit",
        "meaning": "A relative unit calculates its size from another measurement."
      },
      {
        "term": "root element",
        "meaning": "The root element is the outer html element of the document."
      },
      {
        "term": "padding",
        "meaning": "Padding is the space between content and the edge of its box."
      },
      {
        "term": "percentage",
        "meaning": "A percentage describes a share of a reference chosen by the property."
      },
      {
        "term": "viewport",
        "meaning": "The viewport is the browser area used to display the page."
      }
    ],
    "examples": [
      {
        "title": "Two root-sized steps",
        "environment": "browser",
        "language": "css",
        "html": "<div class=\"sample\">\n  Root-sized text\n</div>",
        "code": "html { font-size: 16px; }\n.sample { font-size: 2rem; }",
        "walkthrough": [
          "Step 1: Set the root text size to 16px so the calculation has a known starting point.",
          "Step 2: Set the sample text to twice the root size, giving 32px.",
          "Step 3: The browser shows: The sample text has a computed font size of 32px."
        ],
        "output": "The sample text has a computed font size of 32px."
      },
      {
        "title": "A flexible card",
        "environment": "browser",
        "language": "css",
        "html": "<div class=\"shelf\">\n  <div class=\"card\">Notes</div>\n</div>",
        "code": "html { font-size: 16px; }\n.shelf { width: 300px; }\n.card { box-sizing: border-box; width: 50%; font-size: 1.25rem; padding: 1em; }",
        "walkthrough": [
          "Step 1: Set the root size to 16px to make rem predictable in this demonstration.",
          "Step 2: Give the shelf a 300px content width to act as the percentage reference.",
          "Step 3: Include padding in the width, take half the shelf width, set 20px text, and add 20px padding on each side.",
          "Step 4: The browser shows: The card is 150px wide including its padding, with 20px text and 20px padding on each side."
        ],
        "output": "The card is 150px wide including its padding, with 20px text and 20px padding on each side."
      },
      {
        "title": "Nested em grows at each font-size step",
        "environment": "browser",
        "language": "css",
        "code": "html { font-size: 16px; }\nbody { font-size: 16px; }\n.outer { font-size: 2em; }\n.inner { font-size: 2em; padding: 1em; }",
        "walkthrough": [
          "Outer: 2 times the body's 16px gives 32px.",
          "Inner: 2 times Outer's 32px gives 64px.",
          "Inner padding uses its own 64px font size, so each side is 64px. Nesting rem instead would not compound like this."
        ],
        "output": "Outer is 32px, Inner is 64px with 64px padding.",
        "html": "<div class=\"outer\">Outer <div class=\"inner\">Inner</div></div>"
      },
      {
        "title": "Compare viewport measurements",
        "environment": "browser",
        "language": "css",
        "code": "body { margin: 0; }\n.width { width: 50vw; height: 10px; background: navy; }\n.legacy { height: 100vh; }\n.dynamic { height: 100dvh; }",
        "walkthrough": [
          "At an 800px-wide viewport the width bar is 400px; at 400px it is 200px.",
          "Inspect both height boxes. On a desktop viewport 600px tall both are usually 600px.",
          "On a supported mobile browser show/hide its controls and compare again; dvh can change while vh stays based on the large viewport. The page stacks the boxes for comparison, so scrolling is intentional."
        ],
        "output": "The bar is half the viewport width. Height equality on desktop is expected and does not disprove mobile dynamic behaviour.",
        "html": "<div class=\"width\"></div><div class=\"legacy\">100vh</div><div class=\"dynamic\">100dvh</div>"
      }
    ],
    "keyPoints": [
      "A unit's reference depends on the property.",
      "rem uses the root; font-size em compounds through parents.",
      "Test dynamic viewport units on a real mobile browser too."
    ],
    "commonMistakes": [
      "Treating em as always relative to the parent.",
      "Claiming desktop vh/dvh measurements prove mobile toolbar behaviour."
    ],
    "links": [
      {
        "title": "Sizing Units",
        "url": "https://web.dev/learn/css/sizing",
        "kind": "article",
        "language": "English",
        "why": "Introduces measurements with small examples and visual explanations."
      }
    ],
    "syntax": [
      {
        "title": "Absolute and container-relative widths",
        "language": "css",
        "code": ".fixed { width: 100px; }\n.parent { width: 400px; }\n.child { width: 50%; }",
        "parts": [
          {
            "part": "px",
            "meaning": "A CSS reference pixel, not necessarily one device pixel."
          },
          {
            "part": "50% width",
            "meaning": "Half of the containing block width in this ordinary layout."
          }
        ]
      },
      {
        "title": "Root and local font sizes",
        "language": "css",
        "code": "html { font-size: 16px; }\n.root-sized { font-size: 2rem; }\n.outer { font-size: 2em; }\n.inner { font-size: 2em; padding: 1em; }",
        "parts": [
          {
            "part": "rem",
            "meaning": "Uses the root font size."
          },
          {
            "part": "font-size: 2em",
            "meaning": "Uses twice the parent font size."
          },
          {
            "part": "padding: 1em",
            "meaning": "Uses this element's computed font size."
          }
        ]
      },
      {
        "title": "Viewport width and height variants",
        "language": "css",
        "code": ".wide { width: 50vw; }\n.screen { min-height: 100vh; min-height: 100dvh; }\n.small { min-height: 100svh; }\n.large { min-height: 100lvh; }",
        "parts": [
          {
            "part": "vw / vh",
            "meaning": "Percentages of viewport width and large viewport height."
          },
          {
            "part": "dvh / svh / lvh",
            "meaning": "Dynamic, small and large viewport-height references."
          },
          {
            "part": "Repeated min-height",
            "meaning": "Older engines can keep the preceding vh declaration if dvh is unsupported."
          }
        ]
      }
    ]
  },
  {
    "topicId": "hc-display",
    "summary": "The display property controls how a box joins the page layout. Different hiding methods also affect space, interaction, and reading tools.",
    "syntax": [
      {
        "title": "The same element in three display modes",
        "language": "css",
        "code": ".block { display: block; width: 100px; height: 40px; }\n.inline { display: inline; width: 100px; height: 40px; }\n.inline-block { display: inline-block; width: 100px; height: 40px; }",
        "parts": [
          {
            "part": "block",
            "meaning": "Starts a block-level box; width and height apply here."
          },
          {
            "part": "inline",
            "meaning": "Shares a text line; these width/height declarations do not size this non-replaced inline span."
          },
          {
            "part": "inline-block",
            "meaning": "Shares a line and accepts width/height."
          }
        ]
      },
      {
        "title": "Three distinct hiding behaviours",
        "language": "css",
        "code": ".removed { display: none; }\n.hidden { visibility: hidden; }\n.transparent { opacity: 0; }",
        "parts": [
          {
            "part": "display: none",
            "meaning": "Removes layout boxes."
          },
          {
            "part": "visibility: hidden",
            "meaning": "Keeps the space while hiding the content."
          },
          {
            "part": "opacity: 0",
            "meaning": "Keeps the box interactive unless separately controlled."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Compare the same content",
        "points": [
          "display determines how an element participates in layout. In normal flow a block starts a new line and its auto width generally fills the available width.",
          "A non-replaced inline element, such as span, flows within a text line. width and height do not size it like a block. Vertical padding can paint outside the line without pushing following lines away.",
          "inline-block flows inline but accepts width and height. Its baseline alignment can leave space below it; vertical-align can adjust that alignment."
        ]
      },
      {
        "heading": "Separate layout from hiding",
        "points": [
          "display:none removes the box and its descendants from layout and normally from the accessibility tree.",
          "visibility:hidden keeps layout space but hides the box; hidden controls are not normally keyboard-focusable.",
          "opacity:0 makes a box transparent but leaves layout, hit-testing, focus and accessibility exposure in place. It is not a complete hiding technique. Use the three-way example to see the difference."
        ]
      }
    ],
    "terms": [
      {
        "term": "display",
        "meaning": "Display controls the kind of layout box an element generates."
      },
      {
        "term": "normal flow",
        "meaning": "Normal flow is the browser’s usual arrangement of page content."
      },
      {
        "term": "inline-block",
        "meaning": "An inline-block box shares a line while allowing explicit width and height."
      },
      {
        "term": "visibility",
        "meaning": "Visibility controls whether a box is painted while normally preserving its space."
      },
      {
        "term": "opacity",
        "meaning": "Opacity controls how opaque the painted element and its contents are."
      },
      {
        "term": "accessibility tree",
        "meaning": "The accessibility tree holds the content and controls exposed to assistive tools."
      }
    ],
    "examples": [
      {
        "title": "Block, inline and inline-block side by side",
        "environment": "browser",
        "language": "css",
        "code": ".row { border: 1px solid gray; margin-bottom: 12px; }\n.sample { width: 100px; height: 40px; background: lightblue; }\n.block { display: block; }\n.inline { display: inline; }\n.inline-block { display: inline-block; }",
        "walkthrough": [
          "All three spans have the same text and declared dimensions.",
          "Block occupies a 100 by 40 box on its own line. Inline stays in the sentence, sized by its text rather than those dimensions.",
          "Inline-block stays in the sentence while occupying a 100 by 40 box. Compare the actual rectangles in DevTools."
        ],
        "output": "Block breaks the line; Inline fits its text; Inline-block stays in line with a 100 by 40 box.",
        "html": "<div class=\"row\">Before <span class=\"sample block\">Read</span> After</div><div class=\"row\">Before <span class=\"sample inline\">Read</span> After</div><div class=\"row\">Before <span class=\"sample inline-block\">Read</span> After</div>"
      },
      {
        "title": "Three ways to hide",
        "environment": "browser",
        "language": "css",
        "html": "<div class=\"row\">\n  <span>Start</span><span class=\"removed\">Removed</span><span class=\"hidden\">Hidden</span><span class=\"transparent\">Transparent</span><span>End</span>\n</div>",
        "code": ".row { display: flex; }\n.row span { width: 80px; height: 24px; flex-shrink: 0; }\n.removed { display: none; }\n.hidden { visibility: hidden; }\n.transparent { opacity: 0; }",
        "walkthrough": [
          "Step 1: Put the spans into a row so the preserved spaces are easy to compare.",
          "Step 2: Give each participating span an 80px width and 24px height, preventing shrinking.",
          "Step 3: Remove the Removed box entirely, including its layout space.",
          "Step 4: Hide Hidden while keeping its 80px slot.",
          "Step 5: Make Transparent invisible while preserving its 80px slot and ordinary accessibility exposure.",
          "Step 6: The browser shows: Start and End are visible. Four 80px boxes would sit side by side across 320px: the two middle ones (hidden and transparent) are invisible but keep their space, and Removed takes no space at all."
        ],
        "output": "Start and End are visible. Four 80px boxes would sit side by side across 320px: the two middle ones (hidden and transparent) are invisible but keep their space, and Removed takes no space at all."
      }
    ],
    "keyPoints": [
      "Display controls participation in layout.",
      "Ordinary inline spans do not honor width/height like blocks.",
      "Transparent is not the same as hidden or removed."
    ],
    "commonMistakes": [
      "Using opacity:0 to disable a control.",
      "Assuming every HTML element is permanently block or inline."
    ],
    "links": [
      {
        "title": "Box Model",
        "url": "https://web.dev/learn/css/box-model",
        "kind": "article",
        "language": "English",
        "why": "Explains the box behavior behind block, inline, and inline-block."
      }
    ]
  },
  {
    "topicId": "hc-positioning",
    "summary": "Positioning changes where an element is placed and whether it keeps its usual space. The right choice lets you attach a badge, pin a control, or keep a heading nearby while scrolling.",
    "syntax": [
      {
        "title": "Static, relative and absolute",
        "language": "css",
        "code": ".normal { position: static; }\n.card { position: relative; top: 10px; }\n.badge { position: absolute; top: 0; right: 0; }",
        "parts": [
          {
            "part": "static",
            "meaning": "Uses normal flow; top does not move this box."
          },
          {
            "part": "relative / top",
            "meaning": "Keeps the original flow space and shifts the visual box."
          },
          {
            "part": "absolute / right",
            "meaning": "Removes the badge from flow and offsets it from its containing block."
          }
        ]
      },
      {
        "title": "Fixed and sticky while scrolling",
        "language": "css",
        "code": ".corner { position: fixed; bottom: 12px; right: 12px; }\n.scroller { height: 160px; overflow: auto; }\n.heading { position: sticky; top: 0; }",
        "parts": [
          {
            "part": "fixed",
            "meaning": "Normally uses the viewport, unless an ancestor establishes another containing block."
          },
          {
            "part": "overflow: auto",
            "meaning": "Creates the scrollable region when content is too tall."
          },
          {
            "part": "sticky / top: 0",
            "meaning": "Sticks at this scroll threshold while constrained by its containing block."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Begin in normal flow",
        "points": [
          "position:static is the default. The element occupies its usual place; inset properties such as top do not move a static box.",
          "relative keeps that original space but visually offsets the box. It can also establish a containing block for an absolute descendant."
        ]
      },
      {
        "heading": "Attach a child deliberately",
        "points": [
          "absolute removes the box from normal flow. In common cases its inset offsets use the nearest ancestor that establishes an absolute-positioning containing block, such as a positioned ancestor.",
          "top/right/bottom/left name physical edges; inset is their shorthand. Without an intended containing block a badge may attach to an unexpected ancestor."
        ]
      },
      {
        "heading": "Then test scrolling",
        "points": [
          "fixed is removed from flow and normally pinned to the viewport. Some ancestors, including transformed ancestors, establish a different containing block, so fixed does not always mean viewport.",
          "sticky keeps its place in flow and sticks once a threshold such as top:0 is reached, within its containing-block boundary and relevant scroll container.",
          "An overflow ancestor can change the scroll container even if it does not visibly scroll. Sticky also needs room to move. Inspect these before adding z-index."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Use normal flow for page layout, relative/absolute for a small attached badge, fixed for a deliberate viewport control, and sticky for a heading within a scrolling region.",
          "Check zoom and narrow screens: an overlay must not cover content or keyboard focus."
        ]
      }
    ],
    "terms": [
      {
        "term": "normal flow",
        "meaning": "Normal flow is the browser’s usual arrangement of boxes."
      },
      {
        "term": "offset",
        "meaning": "An offset is a distance that adjusts a positioned box."
      },
      {
        "term": "containing block",
        "meaning": "A containing block is the reference rectangle used for placement and some sizes."
      },
      {
        "term": "ancestor",
        "meaning": "An ancestor is a surrounding element above another in the HTML structure."
      },
      {
        "term": "viewport",
        "meaning": "The viewport is the browser area displaying the page."
      },
      {
        "term": "scroll container",
        "meaning": "A scroll container is a box with a mechanism for scrolling its content."
      }
    ],
    "examples": [
      {
        "title": "Move without losing a place",
        "environment": "browser",
        "language": "css",
        "html": "<div class=\"queue\">\n  <div class=\"first\">First</div><div class=\"second\">Second</div>\n</div>",
        "code": ".queue div { height: 20px; }\n.first { position: relative; top: 8px; }",
        "walkthrough": [
          "Step 1: Give both boxes a 20px height so their original places are measurable.",
          "Step 2: Draw First 8px below its original place while preserving that place for layout.",
          "Step 3: The browser shows: First is drawn 8px lower; Second still begins 20px below the queue’s top, producing 8px of box overlap."
        ],
        "output": "First is drawn 8px lower; Second still begins 20px below the queue’s top, producing 8px of box overlap."
      },
      {
        "title": "Attach a card badge",
        "environment": "browser",
        "language": "css",
        "html": "<div class=\"card\">\n  Notes\n  <span class=\"badge\">New</span>\n</div>",
        "code": ".card { position: relative; width: 240px; height: 100px; background: beige; }\n.badge { position: absolute; top: 8px; right: 8px; width: 40px; height: 20px; background: gold; }",
        "walkthrough": [
          "Step 1: Give the card a visible size and make it the reference for its absolute child.",
          "Step 2: Take the badge out of normal flow and place its 40px by 20px box 8px from the card’s top and right edges.",
          "Step 3: The browser shows: A gold 40px by 20px badge appears inside the beige card, 8px from its top and right edges."
        ],
        "output": "A gold 40px by 20px badge appears inside the beige card, 8px from its top and right edges."
      },
      {
        "title": "Fixed stays at the viewport corner",
        "environment": "browser",
        "language": "css",
        "code": "body { margin: 0; }\n.content { height: 1800px; }\n.corner { position: fixed; right: 12px; bottom: 12px; background: lightblue; padding: 8px; }",
        "walkthrough": [
          "Scroll the document down by 300px.",
          "The fixed button stays 12px from the viewport's bottom and right in this fixture, which has no transformed ancestors.",
          "It reserves no normal-flow space. In a real page reserve room so it does not cover important content."
        ],
        "output": "Help remains in the same viewport corner after document scrolling.",
        "html": "<main class=\"content\">Scroll the page.</main><button class=\"corner\">Help</button>"
      },
      {
        "title": "Sticky follows its own scrolling region",
        "environment": "browser",
        "language": "css",
        "code": ".scroller { width: 240px; height: 160px; overflow: auto; border: 1px solid; }\n.heading { position: sticky; top: 0; margin: 0; background: lightblue; }\n.spacer { height: 100px; }\n.content { height: 400px; }",
        "walkthrough": [
          "At first the heading is 100px below the start of the scroll content.",
          "Scroll inside the bordered region, not the document. Once scrollTop exceeds 100, the heading sticks to its inner top edge.",
          "Its original flow space remains. Remove top:0 in DevTools and compare: without a threshold it will not stick on this axis."
        ],
        "output": "After scrolling this region by 120px, Lessons is pinned to its inner top edge.",
        "html": "<section class=\"scroller\"><div class=\"spacer\">Scroll down here</div><h2 class=\"heading\">Lessons</h2><div class=\"content\">Long content</div></section>"
      }
    ],
    "keyPoints": [
      "Normal flow is the default.",
      "Absolute/fixed remove boxes from flow; relative/sticky retain their place.",
      "Sticky requires a threshold, a relevant scroll container and room."
    ],
    "commonMistakes": [
      "Adding absolute without finding its containing block.",
      "Assuming fixed always uses the viewport.",
      "Expecting sticky to work without an inset threshold."
    ],
    "links": [
      {
        "title": "Layout",
        "url": "https://web.dev/learn/css/layout",
        "kind": "article",
        "language": "English",
        "why": "Introduces placement methods with short code examples."
      }
    ]
  },
  {
    "topicId": "hc-z-index-stacking",
    "summary": "The z-index property helps choose which overlapping box appears in front. Stacking contexts group layers, so a child’s number is not compared with every box on the page.",
    "syntax": [
      {
        "title": "Positioned stacking level",
        "language": "css",
        "code": ".layer {\n  position: relative;\n  z-index: 10;\n}",
        "parts": [
          {
            "part": ".layer",
            "meaning": "Selects elements assigned the layer class."
          },
          {
            "part": "position: relative",
            "meaning": "Makes the element positioned without removing it from normal flow."
          },
          {
            "part": "z-index: 10",
            "meaning": "Creates a stacking context at level ten within its parent stacking context."
          }
        ]
      },
      {
        "title": "Isolated stacking context",
        "language": "css",
        "code": ".container {\n  isolation: isolate;\n}",
        "parts": [
          {
            "part": ".container",
            "meaning": "Selects elements assigned the container class."
          },
          {
            "part": "isolation: isolate",
            "meaning": "Creates a stacking context that groups descendant stacking independently of outside elements."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Picture separate folders",
        "points": [
          "Imagine transparent folders holding paper cards. Cards inside one folder have their own order, but lifting one card does not move its whole folder above another folder resting on top.",
          "Stacking order is the front-to-back order in which boxes are painted. It matters only where boxes overlap, so a higher layer number does not move a box across the page.",
          "The z-index property supplies a layer number for positioned boxes and for flex or grid items. Positioned means the position property is relative, absolute, fixed, or sticky rather than its default, static.",
          "Flex and grid items are direct children participating in those layout systems. They can use z-index without non-static positioning; an ordinary static box does not gain that ability just from a number."
        ]
      },
      {
        "heading": "Understand a local group",
        "points": [
          "A stacking context is a group whose internal layers are treated as one unit in an outer group. The document’s root element, the outer html element, starts the outermost stacking context.",
          "For relative or absolute positioning, an integer z-index creates a new stacking context. An integer is a whole number, such as 0 or 2; auto does not create that context by itself.",
          "Position: fixed and position: sticky create stacking contexts even with z-index: auto. A flex or grid item also creates one when its z-index is an integer rather than auto."
        ]
      },
      {
        "heading": "Spot other group makers",
        "points": [
          "Opacity controls how opaque a painted element and its contents appear. Any opacity value below 1 creates a stacking context, even a nearly solid value such as 0.99.",
          "A transform is a visual change such as moving, scaling, or rotating a box. A transform value other than none creates a context, even when the chosen transform leaves its visible position unchanged.",
          "A descendant is an element nested inside another. A descendant with z-index: 999 cannot escape its ancestor’s stacking context to overtake a sibling context that is ordered above that ancestor.",
          "This is the folder comparison in code: a card’s local layer 999 stays inside a folder at layer 1. A neighboring folder at layer 2 can still cover that entire card."
        ]
      },
      {
        "heading": "Fix the right layer",
        "points": [
          "When a large number fails, inspect the overlapping elements and their surrounding elements. Find which ancestors create contexts, then compare the two groups at the first shared outer context.",
          "Change the relevant ancestor’s layer when the whole group should move forward. Alternatively, remove an unnecessary context-making property, but first check whether it has another purpose in the design.",
          "Clipping means cutting off painting outside a boundary, often through an overflow rule. Raising z-index cannot undo that cut, so distinguish a layer hidden behind another from content cut by its container."
        ]
      }
    ],
    "terms": [
      {
        "term": "stacking order",
        "meaning": "Stacking order is the front-to-back order used to paint boxes."
      },
      {
        "term": "z-index",
        "meaning": "Z-index supplies a layer number for eligible boxes."
      },
      {
        "term": "stacking context",
        "meaning": "A stacking context groups local layers into one unit in an outer group."
      },
      {
        "term": "opacity",
        "meaning": "Opacity controls how opaque an element and its contents appear."
      },
      {
        "term": "transform",
        "meaning": "A transform visually moves, scales, or rotates a box."
      },
      {
        "term": "clipping",
        "meaning": "Clipping cuts off painting outside a boundary."
      }
    ],
    "examples": [
      {
        "title": "Choose the front card",
        "environment": "browser",
        "language": "css",
        "html": "<div class=\"stage\">\n  <div class=\"back\">Back</div><div class=\"front\">Front</div>\n</div>",
        "code": ".stage { position: relative; height: 60px; }\n.stage div { position: absolute; width: 100px; height: 40px; top: 0; left: 0; }\n.back { background: gold; z-index: 1; }\n.front { background: lightblue; z-index: 2; }",
        "walkthrough": [
          "Step 1: Make the stage a placement reference with enough height for the overlapping cards.",
          "Step 2: Place both 100px by 40px cards at the same position.",
          "Step 3: Give the gold card layer 1.",
          "Step 4: Give the light blue card layer 2 so it paints above the gold card.",
          "Step 5: The browser shows: The light blue Front card completely covers the gold Back card."
        ],
        "output": "The light blue Front card completely covers the gold Back card."
      },
      {
        "title": "A large number stays local",
        "environment": "browser",
        "language": "css",
        "html": "<div class=\"stage\">\n  <div class=\"group\"><div class=\"notice\">Notice</div></div>\n  <div class=\"cover\">Cover</div>\n</div>",
        "code": ".stage { position: relative; height: 80px; }\n.group { position: relative; z-index: 1; }\n.notice { position: absolute; z-index: 999; width: 120px; height: 60px; background: gold; }\n.cover { position: absolute; top: 0; left: 0; z-index: 2; width: 120px; height: 60px; background: lightblue; }",
        "walkthrough": [
          "Step 1: Establish a stage for the overlapping groups.",
          "Step 2: Create a local stacking context at layer 1.",
          "Step 3: Place the gold notice at local layer 999 inside that context.",
          "Step 4: Place a light blue sibling at outer layer 2, above the entire group at layer 1.",
          "Step 5: The browser shows: The light blue Cover box covers Notice even though Notice has z-index: 999."
        ],
        "output": "The light blue Cover box covers Notice even though Notice has z-index: 999."
      }
    ],
    "keyPoints": [
      "z-index affects painting order, not horizontal or vertical position.",
      "Layer numbers are compared within stacking contexts.",
      "Relative or absolute positioning plus integer z-index creates a context.",
      "Opacity below 1 and transform other than none create contexts.",
      "A descendant cannot escape an ancestor’s context with a larger number."
    ],
    "commonMistakes": [
      "Increasing a child’s number cannot fix an ancestor context that sits behind another group.",
      "Adding opacity: 0.99 can unexpectedly change layer grouping.",
      "Using z-index to fix clipped content addresses the wrong cause."
    ],
    "links": [
      {
        "title": "Z-index and stacking contexts",
        "url": "https://web.dev/learn/css/z-index",
        "kind": "article",
        "language": "English",
        "why": "Uses overlapping boxes to explain local layer order."
      }
    ]
  },
  {
    "topicId": "hc-pseudo",
    "summary": "Pseudo-classes select elements by state or position. Pseudo-elements style generated pieces, such as a decorative mark before a label.",
    "syntax": [
      {
        "title": "State and structural pseudo-classes",
        "language": "css",
        "code": ".control:hover { /* declarations */ }\n.control:focus-visible { /* declarations */ }\n.item:first-child { /* declarations */ }\n.item:nth-child(2n + 1) { /* declarations */ }\n.item:not(.disabled) { /* declarations */ }",
        "parts": [
          {
            "part": ".control:hover",
            "meaning": "Selects control-class elements while a pointing device hovers over them."
          },
          {
            "part": ".control:focus-visible",
            "meaning": "Selects focused control-class elements when the browser determines a visible focus indicator is appropriate."
          },
          {
            "part": ".item:first-child",
            "meaning": "Selects item-class elements that are their parent first element child."
          },
          {
            "part": ".item:nth-child(2n + 1)",
            "meaning": "Selects item-class elements in odd positions among all element siblings, counting from one."
          },
          {
            "part": ".item:not(.disabled)",
            "meaning": "Selects item-class elements whose class list does not include disabled."
          }
        ]
      },
      {
        "title": "Generated content before an element",
        "language": "css",
        "code": ".label::before {\n  content: \"\";\n  display: inline-block;\n}",
        "parts": [
          {
            "part": ".label",
            "meaning": "Selects elements assigned the label class."
          },
          {
            "part": "::before",
            "meaning": "Creates a pseudo-element before the selected element content."
          },
          {
            "part": "content: \"\"",
            "meaning": "Generates an empty pseudo-element that can be styled."
          },
          {
            "part": "display: inline-block",
            "meaning": "Gives the pseudo-element an inline-level box that accepts width and height."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Select an existing thing",
        "points": [
          "Think of marking seats on a bus: one mark means the first seat, and another means the seat someone is using. CSS can choose elements by similar conditions without adding extra HTML classes.",
          "A selector is the part of a CSS rule that chooses what to style. A pseudo-class adds a condition to that choice, such as the pointer being over a button or an item being first.",
          "Write pseudo-classes with one colon. In button:hover, button chooses the element type and :hover narrows the match to buttons currently being pointed at, commonly with a mouse.",
          "Do not make essential information available only on hover. Touch devices may handle hover differently, and people using a keyboard need a way to reach the same information and controls."
        ]
      },
      {
        "heading": "Show keyboard location",
        "points": [
          "Focus means an element is the current target for keyboard actions. The :focus pseudo-class matches that element, whether it gained focus through a keyboard, pointer, or another supported method.",
          "The :focus-visible pseudo-class matches a focused element when the browser judges that a visible indicator is appropriate. Keyboard navigation commonly triggers it, but it does not mean keyboard use only.",
          "An outline is a line drawn around an element without taking layout space. Give :focus-visible a clear outline so a keyboard user can tell which button or link will respond next."
        ]
      },
      {
        "heading": "Choose by sibling position",
        "points": [
          "Siblings are elements sharing the same parent. The :first-child pseudo-class matches an element that is the first element among those siblings; indentation and ordinary text do not count as element siblings.",
          "The selector li:first-child matches a list item only if that item is the parent’s first element child. It does not simply choose the first li when another element comes before it.",
          "The :nth-child() pseudo-class selects by a one-based sibling position. For example, :nth-child(2) matches the second element child, while :nth-child(even) matches positions 2, 4, 6, and so on."
        ]
      },
      {
        "heading": "Create a small visual piece",
        "points": [
          "A pseudo-element is a stylable piece associated with an element rather than a separate HTML element. Write modern pseudo-elements with two colons, as in ::before and ::after.",
          "For ordinary elements, ::before creates a piece before the element’s content and ::after creates one after it. They are inside the element’s content area, not siblings outside the element.",
          "The content property supplies what these generated pieces contain. Set content: \"\" for an empty decorative shape, or provide a short string; without suitable content these pieces normally do not appear.",
          "Put meaningful labels and instructions in HTML rather than relying on generated content. Screen-reader handling can vary, so use these pieces for decoration and keep the underlying wording complete on its own."
        ]
      }
    ],
    "terms": [
      {
        "term": "selector",
        "meaning": "A selector chooses the elements or pieces a CSS rule styles."
      },
      {
        "term": "pseudo-class",
        "meaning": "A pseudo-class selects an element when a state or structural condition matches."
      },
      {
        "term": "focus",
        "meaning": "Focus identifies the element currently targeted by keyboard actions."
      },
      {
        "term": "siblings",
        "meaning": "Siblings are elements that share the same parent."
      },
      {
        "term": "pseudo-element",
        "meaning": "A pseudo-element is a stylable piece associated with an element."
      },
      {
        "term": "content",
        "meaning": "The content property supplies generated material for pieces such as ::before."
      }
    ],
    "examples": [
      {
        "title": "A visible button state",
        "environment": "browser",
        "language": "css",
        "html": "<div>\n  <button type=\"button\">Save</button>\n</div>",
        "code": "button:hover { background: gold; }\nbutton:focus-visible { outline: 3px solid blue; outline-offset: 2px; }",
        "walkthrough": [
          "Step 1: Give the button a gold background while the pointer hovers over it.",
          "Step 2: Draw a blue 3px outline 2px outside the button when the browser requests a visible focus indicator.",
          "Step 3: The browser shows: Hovering makes Save gold; tabbing to Save shows a blue 3px focus outline with a 2px offset."
        ],
        "output": "Hovering makes Save gold; tabbing to Save shows a blue 3px focus outline with a 2px offset."
      },
      {
        "title": "Mark a short list",
        "environment": "browser",
        "language": "css",
        "html": "<ul>\n  <li>Read</li>\n  <li>Practice</li>\n  <li>Review</li>\n</ul>",
        "code": "li:first-child { font-weight: bold; }\nli:nth-child(even) { background: lightyellow; }\nli::before { content: \"[ \"; }\nli::after { content: \" ]\"; }",
        "walkthrough": [
          "Step 1: Make the first list item bold to mark the beginning.",
          "Step 2: Give even-numbered items a light yellow background, which selects Practice.",
          "Step 3: Generate an opening square bracket and space before every item’s text.",
          "Step 4: Generate a space and closing square bracket after every item’s text.",
          "Step 5: The browser shows: The list shows [ Read ], [ Practice ], and [ Review ] with normal list markers; Read is bold and Practice has a light yellow background."
        ],
        "output": "The list shows [ Read ], [ Practice ], and [ Review ] with normal list markers; Read is bold and Practice has a light yellow background."
      }
    ],
    "keyPoints": [
      "Use one colon for pseudo-classes and two for modern pseudo-elements.",
      ":hover follows pointer state; :focus follows the current keyboard target.",
      ":focus-visible follows the browser’s focus-indicator decision.",
      ":first-child and :nth-child count element sibling positions.",
      "::before and ::after normally need a content value to generate a piece."
    ],
    "commonMistakes": [
      "Removing all focus outlines hides keyboard location.",
      "Assuming li:first-child means the first li ignores other element siblings.",
      "Putting essential instructions only in generated content can make them unreliable for reading tools."
    ],
    "links": [
      {
        "title": "Pseudo-classes",
        "url": "https://web.dev/learn/css/pseudo-classes",
        "kind": "article",
        "language": "English",
        "why": "Explains interaction and sibling-position selectors with small examples."
      }
    ]
  },
  {
    "topicId": "hc-backgrounds-borders",
    "summary": "Backgrounds fill a box, borders outline it, and shadows add depth. Gradients blend colours without an image file.",
    "syntax": [
      {
        "title": "Color, border and rounded corners",
        "language": "css",
        "code": ".card {\n  background-color: lightblue;\n  border-width: 2px; border-style: solid; border-color: navy;\n  border-radius: 12px;\n}",
        "parts": [
          {
            "part": "background-color",
            "meaning": "Paints the surface behind content."
          },
          {
            "part": "border-width / style / color",
            "meaning": "Specify thickness, line style and color."
          },
          {
            "part": "border-radius",
            "meaning": "Rounds the border corners."
          }
        ]
      },
      {
        "title": "Image fit and shorthand",
        "language": "css",
        "code": ".cover {\n  background-image: url(\"scene-240.svg\");\n  background-position: center; background-size: cover;\n  background-repeat: no-repeat;\n}\n.short { background: lightblue url(\"scene-240.svg\") center / cover no-repeat; }\n.contain { background-size: contain; }",
        "parts": [
          {
            "part": "url / position / size / repeat",
            "meaning": "Choose a decorative image, its position, scaling and repetition."
          },
          {
            "part": "center / cover",
            "meaning": "The slash separates position from size in shorthand."
          },
          {
            "part": "cover / contain",
            "meaning": "Fill while potentially cropping, or fit the whole picture with possible empty bands."
          }
        ]
      },
      {
        "title": "Shadow and gradient",
        "language": "css",
        "code": ".shadow { box-shadow: 0 4px 8px 0 rgb(0 0 0 / 25%); }\n.gradient { background-image: linear-gradient(to right, navy, skyblue); }",
        "parts": [
          {
            "part": "0 4px 8px 0",
            "meaning": "Horizontal offset, vertical offset, blur radius and spread radius."
          },
          {
            "part": "linear-gradient(to right, ...)",
            "meaning": "Creates a left-to-right blend as a background image."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Start with one surface",
        "points": [
          "background-color fills a box behind its content. border adds a line around its padding box; width, style and color can be specified individually.",
          "border-radius rounds corners. It does not by itself guarantee that overflowing descendant content will be clipped."
        ]
      },
      {
        "heading": "Then fit a background image",
        "points": [
          "background-image can reference a file or a CSS gradient. A background has no alt attribute; meaningful content generally belongs in img with an appropriate text alternative.",
          "background-size:cover fills the background area proportionally and can crop. contain preserves the whole image and can leave gaps. background-repeat:no-repeat prevents tiling.",
          "background-position chooses where the image is placed. In background shorthand a slash separates position from size, such as center / cover; learn the individual properties before using it."
        ]
      },
      {
        "heading": "Add restrained decoration",
        "points": [
          "box-shadow takes horizontal and vertical offsets, blur, optional spread and color. It paints without reserving layout space.",
          "linear-gradient creates an image by blending colors along a direction. It does not change the element's content or semantics."
        ]
      }
    ],
    "terms": [
      {
        "term": "background-size",
        "meaning": "This property sets the displayed size of a background image."
      },
      {
        "term": "border-radius",
        "meaning": "This property rounds the corners of a box."
      },
      {
        "term": "box shadow",
        "meaning": "A box shadow adds a painted shadow without moving nearby content."
      },
      {
        "term": "linear gradient",
        "meaning": "A linear gradient blends colours along a straight direction."
      }
    ],
    "examples": [
      {
        "title": "One fill and one border",
        "environment": "browser",
        "language": "css",
        "code": ".card { width: 160px; padding: 12px; background-color: lightblue; border: 2px solid navy; border-radius: 12px; }",
        "walkthrough": [
          "The light-blue fill paints behind the text and padding.",
          "The 2px solid navy line surrounds the padding. Radius rounds its corners.",
          "With the default content-box sizing, total width is 160+24+4=188px. Decoration does not replace box-model arithmetic."
        ],
        "output": "A light-blue card with a 2px navy border and 12px corners; its outer width is 188px.",
        "html": "<div class=\"card\">Read</div>"
      },
      {
        "title": "Cover versus contain for a background",
        "environment": "browser",
        "language": "css",
        "code": ".box { display: inline-block; width: 120px; height: 120px; background-image: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22240%22%20height%3D%22120%22%20viewBox%3D%220%200%20240%20120%22%3E%3Crect%20width%3D%22240%22%20height%3D%22120%22%20fill%3D%22skyblue%22%2F%3E%3Ccircle%20cx%3D%22120%22%20cy%3D%2260%22%20r%3D%2240%22%20fill%3D%22navy%22%2F%3E%3C%2Fsvg%3E\"); background-position: center; background-repeat: no-repeat; background-color: #eee; }\n.cover { background-size: cover; }\n.contain { background-size: contain; }",
        "walkthrough": [
          "The source is 240 by 120, twice as wide as tall.",
          "Cover scales it to 240 by 120 for this square and crops the left/right edges.",
          "Contain scales it to 120 by 60 and leaves 30px above and below. Neither repeats the image."
        ],
        "output": "Cover fills its square; Contain leaves blank bands above and below.",
        "html": "<div class=\"box cover\"></div><div class=\"box contain\"></div>"
      },
      {
        "title": "A shadow outside the box",
        "environment": "browser",
        "language": "css",
        "code": ".card { width: 100px; height: 40px; background: white; box-shadow: 0 4px 8px 0 rgb(0 0 0 / 25%); }",
        "walkthrough": [
          "The shadow has no horizontal offset, a 4px downward offset and an 8px blur.",
          "It paints outside the box, while its layout rectangle stays 100 by 40."
        ],
        "output": "A soft shadow below a 100 by 40 card.",
        "html": "<div class=\"card\">Read</div>"
      },
      {
        "title": "A gradient is an image",
        "environment": "browser",
        "language": "css",
        "code": ".banner { width: 200px; height: 60px; background-image: linear-gradient(to right, navy, skyblue); }",
        "walkthrough": [
          "to right chooses the direction.",
          "The left starts navy and blends toward skyblue at the right. The text remains ordinary HTML content."
        ],
        "output": "A banner blending from navy on the left to skyblue on the right.",
        "html": "<div class=\"banner\">Lessons</div>"
      },
      {
        "title": "A decorated card",
        "environment": "browser",
        "language": "css",
        "html": "<div class=\"card\">\n  <p>Notes</p>\n</div>",
        "code": ".card {\n  background-color: lightblue;\n  background-image: linear-gradient(to right, lightblue, white);\n  background-size: cover;\n  border: 2px solid navy;\n  border-radius: 12px;\n  box-shadow: 0 4px 8px gray;\n  padding: 16px;\n}",
        "walkthrough": [
          "Step 1: Start the rule for the card.",
          "Step 2: Set a light blue background colour beneath the image.",
          "Step 3: Place a gradient image over the colour.",
          "Step 4: Size the background image to cover its area.",
          "Step 5: Add a solid navy border 2 CSS pixels wide.",
          "Step 6: Round the corners with a 12 CSS pixel radius.",
          "Step 7: Add a gray shadow with no horizontal movement, 4 pixels downward movement, and 8 pixels of blur.",
          "Step 8: Leave 16 pixels of space between the content and border.",
          "Step 9: End the card rule.",
          "Step 10: The browser shows Notes inside a padded card with a light blue to white background, a 2px navy border, 12px rounded corners, and a soft gray shadow below it."
        ],
        "output": "The browser shows Notes inside a padded card with a light blue to white background, a 2px navy border, 12px rounded corners, and a soft gray shadow below it."
      }
    ],
    "keyPoints": [
      "Learn individual background properties before shorthand.",
      "Cover crops; contain can leave empty space.",
      "Shadows paint without reserving layout space."
    ],
    "commonMistakes": [
      "Using a background for an informative picture with no text alternative.",
      "Expecting radius to clip every descendant automatically."
    ],
    "links": [
      {
        "title": "Backgrounds",
        "url": "https://web.dev/learn/css/backgrounds",
        "kind": "article",
        "language": "English",
        "why": "Explains background colours, images, sizing, and layers with examples."
      }
    ]
  },
  {
    "topicId": "hc-transitions-animations",
    "summary": "Transitions smooth a change between two values. Animations can run a named sequence of changes, while reduced-motion preferences help avoid unwanted movement.",
    "syntax": [
      {
        "title": "Transition longhands and shorthand",
        "language": "css",
        "code": ".button {\n  transition-property: transform; transition-duration: 200ms;\n  transition-timing-function: ease; transition-delay: 0ms;\n}\n.button:hover, .button:focus-visible { transform: translateY(-4px); }\n/* Equivalent: transition: transform 200ms ease 0ms; */",
        "parts": [
          {
            "part": "property / duration",
            "meaning": "Choose the property to interpolate and the time taken."
          },
          {
            "part": "timing-function / delay",
            "meaning": "Choose pacing and a wait before it starts."
          },
          {
            "part": ":hover / :focus-visible",
            "meaning": "Supply changed values for pointer and keyboard interactions."
          }
        ]
      },
      {
        "title": "Named keyframes and animation controls",
        "language": "css",
        "code": "@keyframes slide { from { transform: translateX(0); } to { transform: translateX(80px); } }\n.tile {\n animation-name: slide; animation-duration: 1s; animation-timing-function: linear;\n animation-delay: 0s; animation-iteration-count: 1; animation-direction: normal;\n animation-fill-mode: forwards;\n}\n/* Equivalent: animation: slide 1s linear 0s 1 normal forwards; */",
        "parts": [
          {
            "part": "@keyframes / from / to",
            "meaning": "Name a sequence and define its start/end checkpoints; percentages can add intermediate ones."
          },
          {
            "part": "duration / delay / timing",
            "meaning": "Control time and pacing."
          },
          {
            "part": "iteration-count / direction / fill-mode",
            "meaning": "Choose repeat count, travel direction and styles retained outside the active interval."
          }
        ]
      },
      {
        "title": "Reduced motion override",
        "language": "css",
        "code": "@media (prefers-reduced-motion: reduce) {\n  .button { transition: none; }\n  .tile { animation: none; }\n}",
        "parts": [
          {
            "part": "prefers-reduced-motion: reduce",
            "meaning": "Matches the user's request for reduced motion."
          },
          {
            "part": "none",
            "meaning": "Removes these nonessential motion effects; retain usable nonmoving states."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "First change one property",
        "points": [
          "A transition smooths a change between two computed values. It needs an actual value change, such as focus or hover, and an animatable property.",
          "Duration is how long the change takes; delay is how long it waits. linear moves at a constant rate; ease changes pace. Specify the intended property rather than all."
        ]
      },
      {
        "heading": "Then define an independent sequence",
        "points": [
          "@keyframes defines named checkpoints. animation attaches that sequence to an element and can run without a hover event.",
          "animation-duration, timing-function, delay, iteration-count, direction and fill-mode control playback. forwards keeps the final visual state after the animation ends; it does not rewrite the original CSS rule.",
          "Not every property interpolates continuously. These examples use transform; they do not promise that every transform runs only on the compositor."
        ]
      },
      {
        "heading": "Respect motion preferences",
        "points": [
          "prefers-reduced-motion:reduce reports a user preference for less motion. Put a targeted override after the normal rule and remove nonessential transitions/animations.",
          "The examples also respond to keyboard focus. Try both motion preferences. Real comfort and accessibility need user testing, not only checking the media query."
        ]
      }
    ],
    "terms": [
      {
        "term": "transition",
        "meaning": "A transition gradually changes a setting between two values."
      },
      {
        "term": "easing",
        "meaning": "Easing controls the speed pattern during a change."
      },
      {
        "term": "transform",
        "meaning": "A transform changes a box visually without rearranging nearby boxes."
      },
      {
        "term": "keyframes",
        "meaning": "Keyframes define checkpoints for a named animation."
      }
    ],
    "examples": [
      {
        "title": "One transition triggered by focus",
        "environment": "browser",
        "language": "css",
        "code": ".button { transition: transform 200ms linear; }\n.button:hover, .button:focus-visible { transform: translateY(-4px); }",
        "walkthrough": [
          "Before interaction transform is none.",
          "Use Tab to focus the button or hover it; the transform changes to -4px vertically over 200ms.",
          "Remove focus/hover to interpolate back. A transition does not start merely because its rule exists."
        ],
        "output": "The button rises by 4px over 200ms when focused or hovered, then returns when the state ends.",
        "html": "<button class=\"button\">Focus or hover</button>"
      },
      {
        "title": "Keyframes without a hover event",
        "environment": "browser",
        "language": "css",
        "code": "@keyframes slide { from { transform: translateX(0); } to { transform: translateX(80px); } }\n.tile { width: 40px; background: lightblue; animation: slide 1s linear forwards; }",
        "walkthrough": [
          "Loading the page attaches the animation immediately.",
          "At halfway, linear pacing gives a 40px horizontal translation. At the end it reaches 80px.",
          "forwards keeps that final animated appearance. Use DevTools Animations or the Web Animations API to pause and inspect exact times."
        ],
        "output": "The tile moves 80px to the right in one second and stays visually there.",
        "html": "<div class=\"tile\">Read</div>"
      },
      {
        "title": "Compare timing functions at the same moment",
        "environment": "browser",
        "language": "css",
        "code": "@keyframes slide { from { transform: translateX(0); } to { transform: translateX(80px); } }\n.tile { animation: slide 1s both; }\n.linear { animation-timing-function: linear; }\n.steps { animation-timing-function: steps(4, end); }",
        "walkthrough": [
          "Both animations have the same distance and duration.",
          "At 375ms, linear has travelled 30px. steps(4,end) has completed one 20px step and waits for the next boundary.",
          "Changing pacing does not change the one-second total duration."
        ],
        "output": "At 375ms Linear is 30px right; Steps is 20px right.",
        "html": "<div class=\"tile linear\">Linear</div><div class=\"tile steps\">Steps</div>"
      },
      {
        "title": "Disable nonessential motion on request",
        "environment": "browser",
        "language": "css",
        "code": "@keyframes slide { to { transform: translateX(80px); } }\n.tile { animation: slide 1s linear infinite alternate; }\n@media (prefers-reduced-motion: reduce) { .tile { animation: none; } }",
        "walkthrough": [
          "With no reduced-motion preference, this tile animates back and forth.",
          "Set reduced motion in your OS or DevTools emulation. The later rule removes the animation; content remains visible.",
          "Prefer a finite effect in a real interface unless repeated motion is necessary."
        ],
        "output": "Reduced motion: no animation. Otherwise: a repeating alternating slide.",
        "html": "<div class=\"tile\">Read</div>"
      },
      {
        "title": "A button with optional motion",
        "environment": "browser",
        "language": "css",
        "html": "<div>\n  <button class=\"move\" type=\"button\">Continue</button>\n</div>",
        "code": ".move { transition: transform 200ms linear; animation: appear 400ms linear; }\n.move:hover, .move:focus-visible { transform: translateX(8px); }\n@keyframes appear {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}\n@media (prefers-reduced-motion: reduce) {\n  .move { transition: none; animation: none; }\n  .move:hover, .move:focus-visible { transform: none; }\n}",
        "walkthrough": [
          "Step 1: Set a 200 millisecond transform transition and a single 400 millisecond appear animation.",
          "Step 2: Move the button 8 pixels right on pointer hover or visible keyboard focus.",
          "Step 3: Start the named appear animation checkpoints.",
          "Step 4: Start fully transparent using opacity, the setting for how see-through the element is.",
          "Step 5: Finish fully visible.",
          "Step 6: Close the keyframes.",
          "Step 7: Check whether reduced motion was requested.",
          "Step 8: Disable the transition and animation for that preference.",
          "Step 9: Remove movement on hover and visible keyboard focus for that preference.",
          "Step 10: Close the preference rule.",
          "Step 11: Normally, Continue fades in over 400ms and moves 8px right over 200ms on hover or visible keyboard focus. With reduced motion requested, it is immediately visible and stays still."
        ],
        "output": "Normally, Continue fades in over 400ms and moves 8px right over 200ms on hover or visible keyboard focus. With reduced motion requested, it is immediately visible and stays still."
      }
    ],
    "keyPoints": [
      "Transitions need a value change; keyframes define a named sequence.",
      "Timing controls pace, not just duration.",
      "Provide an appropriate reduced-motion version."
    ],
    "commonMistakes": [
      "Using transition:all without considering what may change.",
      "Treating animation as proof of GPU acceleration."
    ],
    "links": [
      {
        "title": "Animations",
        "url": "https://web.dev/learn/css/animations",
        "kind": "article",
        "language": "English",
        "why": "Introduces keyframes, animation settings, and reduced motion."
      }
    ]
  },
  {
    "topicId": "hc-flexbox-basics",
    "summary": "Flexbox arranges direct children along one main direction. Its alignment properties help place items and share space in rows or columns.",
    "syntax": [
      {
        "title": "Container, direction and alignment",
        "language": "css",
        "code": ".row { display: flex; flex-direction: row; justify-content: center; align-items: center; gap: 8px; }\n.column { display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 8px; }",
        "parts": [
          {
            "part": "display: flex",
            "meaning": "Makes direct children flex items."
          },
          {
            "part": "row / column",
            "meaning": "Choose the main axis; cross-axis direction changes with it."
          },
          {
            "part": "justify-content / align-items",
            "meaning": "Align along main / cross axis after sizing."
          },
          {
            "part": "gap",
            "meaning": "Spacing between adjacent items or flex lines."
          }
        ]
      },
      {
        "title": "One item can align separately",
        "language": "css",
        "code": ".item { align-self: flex-end; }\n.action { margin-left: auto; }",
        "parts": [
          {
            "part": "align-self",
            "meaning": "Overrides align-items for this item on the cross axis."
          },
          {
            "part": "margin-left: auto",
            "meaning": "Can absorb available row space before a trailing action."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Begin with the container",
        "points": [
          "display:flex makes direct children flex items. Text nodes can also create anonymous flex items; start with simple element children here.",
          "Flexbox arranges items along one main axis at a time. row runs along the inline direction; column runs along the block direction. These examples use normal horizontal English writing."
        ]
      },
      {
        "heading": "Name axes before alignment",
        "points": [
          "justify-content places items along the main axis after flex sizing and auto margins. align-items places items along the cross axis, perpendicular to the main one.",
          "In row the main axis is horizontal and the cross axis vertical. In column they swap: justify-content moves vertically and align-items horizontally.",
          "A container needs spare space along an axis for these alignment differences to be visible. align-self overrides the cross-axis alignment for one item."
        ]
      },
      {
        "heading": "Then combine small patterns",
        "points": [
          "Use gap for consistent spacing between items. margin-left:auto in a row can absorb free space before a trailing action.",
          "Changing visual direction/order does not rewrite document reading or Tab order. Keep meaningful source order."
        ]
      }
    ],
    "terms": [
      {
        "term": "flex container",
        "meaning": "A flex container is the element that manages a flex layout."
      },
      {
        "term": "flex item",
        "meaning": "A flex item is a direct child participating in a flex layout."
      },
      {
        "term": "main axis",
        "meaning": "The main axis is the direction along which flex items are arranged."
      },
      {
        "term": "cross axis",
        "meaning": "The cross axis is the direction perpendicular to the main axis."
      },
      {
        "term": "justify-content",
        "meaning": "Justify-content distributes available space along the main axis in flexbox."
      },
      {
        "term": "align-self",
        "meaning": "Align-self overrides cross-axis alignment for one flex item."
      }
    ],
    "examples": [
      {
        "title": "Center two boxes",
        "environment": "browser",
        "language": "css",
        "html": "<div class=\"shelf\">\n  <div>A</div><div>B</div>\n</div>",
        "code": ".shelf { display: flex; width: 240px; height: 80px; justify-content: center; align-items: center; }\n.shelf div { width: 40px; height: 20px; background: gold; }",
        "walkthrough": [
          "Step 1: Create a 240px by 80px row and center its items along both axes.",
          "Step 2: Give each item a visible 40px by 20px box.",
          "Step 3: The browser shows: Two gold boxes sit together in the center; the first starts 80px from the shelf’s left edge and both start 30px from its top."
        ],
        "output": "Two gold boxes sit together in the center; the first starts 80px from the shelf’s left edge and both start 30px from its top."
      },
      {
        "title": "Align a toolbar action",
        "environment": "browser",
        "language": "css",
        "html": "<div class=\"toolbar\">\n  <div>Title</div>\n  <div class=\"action\">Save</div>\n</div>",
        "code": ".toolbar { display: flex; flex-direction: row; width: 300px; height: 100px; justify-content: space-between; align-items: center; }\n.toolbar div { width: 60px; height: 20px; background: lightblue; }\n.action { align-self: flex-end; }",
        "walkthrough": [
          "Step 1: Make a row with room to separate the items horizontally and center them vertically by default.",
          "Step 2: Give both items a 60px by 20px box so alignment can be measured.",
          "Step 3: Override only Save’s cross-axis alignment to put it at the bottom of the toolbar.",
          "Step 4: The browser shows: Title starts at horizontal offset 0px and vertical offset 40px; Save starts at horizontal offset 240px and vertical offset 80px."
        ],
        "output": "Title starts at horizontal offset 0px and vertical offset 40px; Save starts at horizontal offset 240px and vertical offset 80px."
      },
      {
        "title": "A column swaps the alignment axes",
        "environment": "browser",
        "language": "css",
        "code": ".column { display: flex; flex-direction: column; justify-content: center; align-items: flex-end; width: 240px; height: 200px; gap: 10px; }\n.item { flex: none; width: 60px; height: 40px; background: lightblue; }",
        "walkthrough": [
          "The main axis is vertical. Two 40px items and a 10px gap use 90px of the 200px height.",
          "There is 110px free space. justify-content:center puts 55px before and after the group.",
          "The cross axis is horizontal. align-items:flex-end puts the 60px boxes at the right edge: 240-60=180px from the container's left."
        ],
        "output": "The items start 55px and 105px down the container, both 180px from its left.",
        "html": "<div class=\"column\"><div class=\"item\">One</div><div class=\"item\">Two</div></div>"
      },
      {
        "title": "Override the alignment of one item",
        "environment": "browser",
        "language": "css",
        "code": ".row { display: flex; align-items: flex-start; height: 100px; gap: 8px; }\n.item { height: 30px; width: 60px; background: lightblue; }\n.lower { align-self: flex-end; }",
        "walkthrough": [
          "A row has a vertical cross axis in this writing mode.",
          "align-items puts both at the top by default. align-self moves only Bottom to the bottom edge.",
          "The row's explicit height gives 70px of cross-axis room."
        ],
        "output": "Top starts at the row's top; Bottom starts 70px below it.",
        "html": "<div class=\"row\"><div class=\"item\">Top</div><div class=\"item lower\">Bottom</div></div>"
      }
    ],
    "keyPoints": [
      "Name main/cross axes from flex-direction before aligning.",
      "justify-content is main-axis; align-items is cross-axis.",
      "Alignment needs available space."
    ],
    "commonMistakes": [
      "Assuming justify-content always means horizontal.",
      "Reordering content visually without checking keyboard order."
    ],
    "links": [
      {
        "title": "Flexbox",
        "url": "https://web.dev/learn/css/flexbox",
        "kind": "article",
        "language": "English",
        "why": "Builds up flex directions and alignment with illustrated examples."
      }
    ]
  },
  {
    "topicId": "hc-flexbox-practice",
    "summary": "Flex sizing decides how items share extra room or give up room when space is tight. Wrapping and gaps make the same row useful at different widths.",
    "syntax": [
      {
        "title": "Item starting size and factors",
        "language": "css",
        "code": ".item { flex-basis: 100px; flex-grow: 1; flex-shrink: 1; min-width: 0; }\n.fixed { flex: 0 0 100px; }",
        "parts": [
          {
            "part": "flex-basis",
            "meaning": "The starting main-axis size before distribution."
          },
          {
            "part": "flex-grow / flex-shrink",
            "meaning": "Factors for sharing extra space or absorbing missing space."
          },
          {
            "part": "flex: 0 0 100px",
            "meaning": "Grow, shrink and basis in that order."
          },
          {
            "part": "min-width: 0",
            "meaning": "Allows shrinking below the automatic content-based minimum in a row."
          }
        ]
      },
      {
        "title": "Lines and long text",
        "language": "css",
        "code": ".row { display: flex; flex-wrap: wrap; gap: 12px; }\n.label { min-width: 0; overflow-wrap: anywhere; }",
        "parts": [
          {
            "part": "wrap / gap",
            "meaning": "Allow new lines and add real space between items/lines."
          },
          {
            "part": "overflow-wrap: anywhere",
            "meaning": "Permit otherwise unbreakable text to wrap."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Start from the basis",
        "points": [
          "flex-basis is an item's starting main size before free space is distributed. In a row, an explicit non-auto basis takes precedence over width for this sizing step.",
          "The flex shorthand is grow shrink basis. flex:0 0 100px means do not grow, do not shrink, start at 100px. These are sizing requests, still affected by min/max constraints."
        ]
      },
      {
        "heading": "Distribute extra room",
        "points": [
          "flex-grow shares positive free space in ratios. With two 100px bases in a 300px row, there is 100px extra. Grow factors 1 and 3 add 25px and 75px: final widths 125 and 175.",
          "A grow factor is a share of extra space, not a direct final-width ratio when starting bases differ."
        ]
      },
      {
        "heading": "Distribute missing room",
        "points": [
          "flex-shrink uses scaled factors: shrink factor times basis. Two 200px bases in a 300px row need to lose 100px. Factors 1 and 3 have weights 200 and 600, so lose 25 and 75px: widths 175 and 125.",
          "min-width:auto can prevent shrinking below content size; min-width:0 allows a row item to shrink further. Real min/max constraints can freeze items and cause redistribution.",
          "shrink:0 protects that item's basis but creates no room. If everything refuses to shrink, the row can overflow."
        ]
      },
      {
        "heading": "Wrap and handle long labels",
        "points": [
          "flex-wrap:wrap allows another flex line rather than forcing every item onto one line. gap occupies real space; include it in your fit calculation.",
          "min-width:0 on the appropriate flex item and overflow-wrap:anywhere on long text solve different constraints. Use both only when the layout needs them; do not hide content to conceal a sizing error."
        ]
      }
    ],
    "terms": [
      {
        "term": "flex-basis",
        "meaning": "Flex-basis supplies the starting main-axis size for flex sizing."
      },
      {
        "term": "flex-grow",
        "meaning": "Flex-grow weights an item’s share of extra main-axis space."
      },
      {
        "term": "flex-shrink",
        "meaning": "Flex-shrink weights size reduction together with the item’s basis."
      },
      {
        "term": "flex shorthand",
        "meaning": "The flex shorthand sets grow, shrink, and basis together."
      },
      {
        "term": "gap",
        "meaning": "Gap adds gutters between items and lines without adding outside edge space."
      },
      {
        "term": "overflow",
        "meaning": "Overflow is content extending beyond its box."
      }
    ],
    "examples": [
      {
        "title": "Basis sets the starting width",
        "environment": "browser",
        "language": "css",
        "code": ".row { display: flex; width: 300px; }\n.item { width: 20px; flex: 0 0 100px; min-width: 0; background: lightblue; }",
        "walkthrough": [
          "Each basis is 100px. Grow and shrink are zero, so each stays 100px in this unconstrained example.",
          "The width:20px is not the starting main size because the explicit basis controls that step.",
          "The row has 100px unused space after the two items."
        ],
        "output": "Two 100px items in a 300px row, leaving 100px unused.",
        "html": "<div class=\"row\"><div class=\"item\">One</div><div class=\"item\">Two</div></div>"
      },
      {
        "title": "Grow shares only extra space",
        "environment": "browser",
        "language": "css",
        "code": ".row { display: flex; width: 300px; }\n.item { flex: 1 1 100px; min-width: 0; }\n.second { flex-grow: 3; }",
        "walkthrough": [
          "Bases use 200px, leaving 100px.",
          "Factors 1:3 divide that extra 100 into 25 and 75.",
          "Add each share to its 100px basis: 125 and 175."
        ],
        "output": "Item widths: 125px and 175px.",
        "html": "<div class=\"row\"><div class=\"item\">One</div><div class=\"item second\">Two</div></div>"
      },
      {
        "title": "Shrink uses factor times basis",
        "environment": "browser",
        "language": "css",
        "code": ".row { display: flex; width: 300px; }\n.item { flex: 0 1 200px; min-width: 0; }\n.second { flex-shrink: 3; }",
        "walkthrough": [
          "Bases use 400px but the row has only 300px: lose 100px.",
          "Scaled shrink weights are 1x200=200 and 3x200=600.",
          "Lose 25px and 75px respectively: 175 and 125. No borders, padding or gap complicate this calculation."
        ],
        "output": "Item widths: 175px and 125px.",
        "html": "<div class=\"row\"><div class=\"item\">One</div><div class=\"item second\">Two</div></div>"
      },
      {
        "title": "Refusing shrink can cause overflow",
        "environment": "browser",
        "language": "css",
        "code": ".row { display: flex; width: 300px; }\n.item { flex: 0 0 200px; }",
        "walkthrough": [
          "Both items keep their 200px basis.",
          "Together they need 400px, which cannot fit inside 300px.",
          "Use wrapping, suitable shrinking or a different design; shrink:0 is not an overflow fix."
        ],
        "output": "The row overflows horizontally by 100px.",
        "html": "<div class=\"row\"><div class=\"item\">One</div><div class=\"item\">Two</div></div>"
      },
      {
        "title": "Wrap cards with long labels",
        "environment": "browser",
        "language": "css",
        "html": "<div class=\"cards\">\n  <div>OneVeryLongUnbrokenLabelThatNeedsToWrap</div>\n  <div>Second card</div>\n  <div>Third card</div>\n</div>",
        "code": ".cards { display: flex; flex-wrap: wrap; gap: 12px; width: 220px; }\n.cards > div { flex: 1 1 100px; min-width: 0; overflow-wrap: anywhere; background: beige; }",
        "walkthrough": [
          "Step 1: Create a 220px container that allows multiple lines and leaves 12px gutters.",
          "Step 2: Start each card at 100px, allow growth and shrinking, remove the content-based width floor, and allow long labels to break.",
          "Step 3: The browser shows: The first row has two 104px-wide beige cards separated by 12px; the third card fills a 220px second row, and the long label wraps inside its card."
        ],
        "output": "The first row has two 104px-wide beige cards separated by 12px; the third card fills a 220px second row, and the long label wraps inside its card."
      }
    ],
    "keyPoints": [
      "Grow distributes extra space; shrink distributes missing space using scaled bases.",
      "An explicit basis is the starting point, not always the final width.",
      "Include gaps and min/max constraints in real sizing."
    ],
    "commonMistakes": [
      "Reading grow factors as final-width ratios.",
      "Applying shrink:0 and expecting overflow to disappear."
    ],
    "links": [
      {
        "title": "Flexbox",
        "url": "https://web.dev/learn/css/flexbox",
        "kind": "article",
        "language": "English",
        "why": "Explains flexible sizes, wrapping, and practical item behavior."
      }
    ]
  },
  {
    "topicId": "hc-grid-basics",
    "summary": "CSS Grid arranges direct children in rows and columns together. You define tracks, add gaps, and let items fill cells or place them across chosen lines.",
    "syntax": [
      {
        "title": "Grid tracks and gaps",
        "language": "css",
        "code": ".container {\n  display: grid;\n  grid-template-columns: 200px 1fr 2fr;\n  grid-template-rows: 80px 1fr;\n  gap: 1rem 2rem;\n}",
        "parts": [
          {
            "part": ".container",
            "meaning": "Selects elements assigned the container class."
          },
          {
            "part": "display: grid",
            "meaning": "Creates a block-level grid container whose in-flow children become grid items."
          },
          {
            "part": "grid-template-columns: 200px 1fr 2fr",
            "meaning": "Defines a fixed column followed by flexible columns with one and two shares of available space."
          },
          {
            "part": "grid-template-rows: 80px 1fr",
            "meaning": "Defines a fixed first row and a flexible second row."
          },
          {
            "part": "gap: 1rem 2rem",
            "meaning": "Sets row gaps first and column gaps second."
          }
        ]
      },
      {
        "title": "Item placement using grid lines",
        "language": "css",
        "code": ".item {\n  grid-column: 1 / 3;\n  grid-row: 2 / span 2;\n}",
        "parts": [
          {
            "part": ".item",
            "meaning": "Selects the element that must be a grid item for these placements to apply."
          },
          {
            "part": "grid-column: 1 / 3",
            "meaning": "Places the item between column lines one and three, spanning two columns."
          },
          {
            "part": "grid-row: 2 / span 2",
            "meaning": "Starts at row line two and spans two rows."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Draw a table of spaces",
        "points": [
          "Imagine a sheet of squared paper where a note can cover one square or several. CSS Grid is a layout method that lets you arrange boxes across rows and columns at the same time.",
          "Set display: grid on the surrounding box to make a grid container. Its direct children become grid items, the boxes that can be placed in the arrangement; deeper children keep their own layout.",
          "A track is the space between two neighboring grid lines. A column track runs vertically through the arrangement, while a row track runs horizontally; their intersections form cells.",
          "A grid line is a boundary used for placement. In a simple grid with two columns, there are three column lines: one at each outside edge and one between the columns."
        ]
      },
      {
        "heading": "Choose the track sizes",
        "points": [
          "The grid-template-columns property lists column sizes. Writing 100px 200px creates two columns with those widths, while grid-template-rows lists the row sizes in the same way.",
          "The fr unit gives a flexible track a share of remaining space after fixed sizes and gaps. With short content, 1fr 2fr divides that space in a one-to-two ratio; long words can impose wider minimum sizes.",
          "The gap property inserts gutters, the empty spaces between tracks. With a 300px container, a 20px column gap, and columns of 1fr 1fr containing short text, each column gets 140px."
        ]
      },
      {
        "heading": "Let the browser fill cells",
        "points": [
          "Auto-placement is the browser’s process for assigning positions to items without explicit placement. In a simple grid with ordinary horizontal writing, it fills the first row from left to right, then continues below.",
          "The explicit grid is the set of tracks you define with template properties. If extra items need more space, the browser can create an implicit grid, meaning additional tracks outside those definitions."
        ]
      },
      {
        "heading": "Place a larger note",
        "points": [
          "The grid-column property chooses the start and end column lines for an item. Grid-column: 1 / 3 begins at line 1 and ends at line 3, covering both columns of a two-column grid.",
          "The grid-row property chooses row boundaries in the same way. Grid-row: 1 / 2 selects the first row because a track lies between two lines, rather than being named by its ending line alone.",
          "The span keyword asks for a number of tracks instead of a particular ending line. Grid-column: 1 / span 2 starts at line 1 and covers two tracks, like a note covering two squares.",
          "Use grid for shared row-and-column structure and flexbox for groups primarily arranged in one direction. Keep meaningful HTML order, since visual placement alone does not rewrite reading order or keyboard navigation."
        ]
      }
    ],
    "terms": [
      {
        "term": "grid container",
        "meaning": "A grid container is the box managing a CSS Grid layout."
      },
      {
        "term": "track",
        "meaning": "A track is the space between two neighboring grid lines."
      },
      {
        "term": "grid line",
        "meaning": "A grid line is a boundary used to place grid items."
      },
      {
        "term": "fr",
        "meaning": "The fr unit assigns a flexible track a share of remaining space."
      },
      {
        "term": "auto-placement",
        "meaning": "Auto-placement is the browser’s process for assigning positions to unplaced grid items."
      },
      {
        "term": "implicit grid",
        "meaning": "The implicit grid consists of extra tracks created beyond the explicitly defined grid."
      }
    ],
    "examples": [
      {
        "title": "Two columns",
        "environment": "browser",
        "language": "css",
        "html": "<div class=\"grid\">\n  <div>A</div><div>B</div>\n</div>",
        "code": ".grid { display: grid; width: 300px; grid-template-columns: 1fr 1fr; gap: 20px; }\n.grid > div { background: lightblue; }",
        "walkthrough": [
          "Step 1: Make two equal flexible columns within 300px and reserve a 20px gap between them.",
          "Step 2: Color the items so their column areas are visible.",
          "Step 3: The browser shows: A and B occupy two light blue columns, each 140px wide, separated by 20px."
        ],
        "output": "A and B occupy two light blue columns, each 140px wide, separated by 20px."
      },
      {
        "title": "A small page layout",
        "environment": "browser",
        "language": "css",
        "html": "<div class=\"layout\">\n  <header>Notes</header>\n  <aside>Topics</aside>\n  <main>Study content</main>\n</div>",
        "code": ".layout { display: grid; width: 420px; grid-template-columns: 120px 1fr; grid-template-rows: 40px 100px; gap: 10px; }\n.layout > * { background: beige; }\nheader { grid-column: 1 / 3; grid-row: 1 / 2; }\naside { grid-column: 1 / 2; grid-row: 2 / 3; }\nmain { grid-column: 2 / 3; grid-row: 2 / 3; }",
        "walkthrough": [
          "Step 1: Define a 120px column and a flexible column, plus 40px and 100px rows with 10px gutters.",
          "Step 2: Give each direct child a beige background to show its area.",
          "Step 3: Place Notes across both columns in the first row.",
          "Step 4: Place Topics in the first column of the second row.",
          "Step 5: Place Study content in the second column of the second row.",
          "Step 6: The browser shows: Notes spans a 420px-wide, 40px-high header; below a 10px gap, Topics is 120px wide and Study content is 290px wide, both 100px high."
        ],
        "output": "Notes spans a 420px-wide, 40px-high header; below a 10px gap, Topics is 120px wide and Study content is 290px wide, both 100px high."
      }
    ],
    "keyPoints": [
      "display: grid arranges direct children in rows and columns.",
      "Template properties define explicit column and row tracks.",
      "fr shares available space after fixed sizes and gaps, with content constraints.",
      "gap creates space between tracks.",
      "grid-column and grid-row use boundary lines for placement.",
      "Extra content can create implicit tracks."
    ],
    "commonMistakes": [
      "Counting columns instead of boundary lines can give the wrong span.",
      "Assuming 1fr always ignores content minimums can produce overflow.",
      "Moving items visually without checking HTML order can make reading confusing."
    ],
    "links": [
      {
        "title": "Grid",
        "url": "https://web.dev/learn/css/grid",
        "kind": "article",
        "language": "English",
        "why": "Introduces tracks, flexible units, and placement with diagrams."
      }
    ]
  },
  {
    "topicId": "hc-grid-practice",
    "summary": "Grid arranges content in rows and columns. Named areas and flexible columns help you build page layouts and card lists with less repeated CSS.",
    "syntax": [
      {
        "title": "Named map and placement",
        "language": "css",
        "code": ".page { display: grid; grid-template-columns: 100px 1fr; grid-template-areas: \"head head\" \"side main\"; }\nheader { grid-area: head; }\nnav { grid-area: side; }\nmain { grid-area: main; }",
        "parts": [
          {
            "part": "grid-template-areas",
            "meaning": "Draws rows of named cells; repeated names must form rectangles."
          },
          {
            "part": "grid-area",
            "meaning": "Places an item in its named region."
          }
        ]
      },
      {
        "title": "Automatic repeated tracks",
        "language": "css",
        "code": ".fit { grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); }\n.fill { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); }",
        "parts": [
          {
            "part": "repeat / minmax / fr",
            "meaning": "Repeat tracks with a minimum and a flexible share of remaining space."
          },
          {
            "part": "auto-fit / auto-fill",
            "meaning": "Collapse empty repeated tracks versus retain them."
          }
        ]
      },
      {
        "title": "A child sharing parent columns",
        "language": "css",
        "code": ".parent { display: grid; grid-template-columns: 120px 180px; gap: 10px; }\n.child { grid-column: 1 / -1; display: grid; grid-template-columns: subgrid; }",
        "parts": [
          {
            "part": "grid-column: 1 / -1",
            "meaning": "Spans from the first to last explicit parent grid line."
          },
          {
            "part": "grid-template-columns: subgrid",
            "meaning": "Reuses the parent column tracks across that span."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Start with named regions",
        "points": [
          "Grid defines rows and columns. grid-template-areas names a map using quoted rows; assign children with grid-area.",
          "Every row in the map needs the same number of cells, and each repeated name must form a rectangle. A dot represents an empty cell. Visual placement does not change source/keyboard order."
        ]
      },
      {
        "heading": "Then fit repeated columns",
        "points": [
          "minmax(160px,1fr) gives a track a 160px minimum and a flexible maximum. repeat(auto-fit,...) creates as many repeated tracks as can fit.",
          "auto-fill keeps empty repeated tracks; auto-fit collapses them after placement. At 500px with a 10px gap, three 160px tracks fit exactly. With two cards auto-fill keeps the empty third; auto-fit expands the two occupied tracks to 245px.",
          "A container narrower than the minimum can overflow. For a robust narrow layout consider minmax(min(100%,160px),1fr), after understanding the simpler fixed-minimum example."
        ]
      },
      {
        "heading": "Later: share tracks through subgrid",
        "points": [
          "An ordinary nested grid owns independent tracks. A subgrid uses its parent's track sizes on the selected axis.",
          "The subgrid container must itself be a grid item. Span two parent columns with grid-column:1 / -1, then use display:grid and grid-template-columns:subgrid to align its children with those columns.",
          "Check target-browser support and provide an ordinary nested-grid fallback if needed. The example uses equal fallback fractions only for simplicity; they would not reproduce arbitrary parent tracks."
        ]
      }
    ],
    "terms": [
      {
        "term": "grid item",
        "meaning": "A direct child of an element using Grid takes part in that grid's layout."
      },
      {
        "term": "track",
        "meaning": "A track is one row or column in a grid."
      },
      {
        "term": "grid area",
        "meaning": "A grid area is a region of grid cells that can hold an item."
      },
      {
        "term": "fr",
        "meaning": "The fr unit assigns a share of leftover space to a flexible track."
      },
      {
        "term": "minmax()",
        "meaning": "This function sets the minimum and maximum sizes of a grid track."
      },
      {
        "term": "subgrid",
        "meaning": "Subgrid allows a child grid to share its parent's tracks in one or both directions."
      }
    ],
    "examples": [
      {
        "title": "One named area",
        "environment": "browser",
        "language": "css",
        "html": "<div class=\"page\">\n  <header>Page heading</header>\n</div>",
        "code": ".page {\n  display: grid;\n  grid-template-areas: \"head\";\n}\nheader { grid-area: head; }",
        "walkthrough": [
          "Step 1: .page selects the surrounding box so its layout can be set.",
          "Step 2: display: grid makes its direct child a grid item.",
          "Step 3: grid-template-areas names the single cell head so it can be addressed.",
          "Step 4: header assigns the heading to the head area so it fills that region.",
          "Step 5: The browser shows Page heading in the grid's only named area."
        ],
        "output": "Page heading appears in the single head area."
      },
      {
        "title": "A named page map",
        "environment": "browser",
        "language": "css",
        "code": ".page { display: grid; width: 300px; grid-template-columns: 100px 200px; grid-template-areas: \"head head\" \"side main\"; }\nheader { grid-area: head; }\nnav { grid-area: side; }\nmain { grid-area: main; }",
        "walkthrough": [
          "The first map row spans Header across both columns.",
          "The second assigns Navigation to 100px and Content to 200px.",
          "The document still reads header, navigation, content; CSS does not replace that order."
        ],
        "output": "Header spans 300px; Navigation and Content sit below in 100px and 200px columns.",
        "html": "<div class=\"page\"><header>Header</header><nav>Navigation</nav><main>Content</main></div>"
      },
      {
        "title": "Auto-fit and auto-fill with an empty track",
        "environment": "browser",
        "language": "css",
        "code": ".grid { display: grid; width: 500px; gap: 10px; margin-bottom: 10px; }\n.fit { grid-template-columns: repeat(auto-fit,minmax(160px,1fr)); }\n.fill { grid-template-columns: repeat(auto-fill,minmax(160px,1fr)); }\narticle { background: lightblue; }",
        "walkthrough": [
          "500px fits three 160px minimums plus two 10px gaps.",
          "Auto-fill retains the empty third track, so each occupied card is 160px.",
          "Auto-fit collapses that empty track and its adjacent gap; the two cards share (500-10)/2 = 245px."
        ],
        "output": "Fit cards: 245px each. Fill cards: 160px each with one empty track.",
        "html": "<section class=\"grid fit\"><article>One</article><article>Two</article></section><section class=\"grid fill\"><article>One</article><article>Two</article></section>"
      },
      {
        "title": "Subgrid really inherits unequal columns",
        "environment": "browser",
        "language": "css",
        "code": ".parent { display: grid; grid-template-columns: 120px 180px; gap: 10px; width: 310px; }\n.child { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }\n@supports (grid-template-columns: subgrid) { .child { grid-template-columns: subgrid; } }\nspan { background: lightblue; }",
        "walkthrough": [
          "The parent explicitly has 120px and 180px tracks.",
          "The child spans both and first defines a basic equal-column fallback.",
          "When subgrid is supported, child tracks become 120px and 180px too. Their left edges align with the parent items.",
          "Without support the fallback is two 150px tracks; it is usable but does not reproduce the unequal parent widths."
        ],
        "output": "With subgrid support, child widths are 120px and 180px, aligned to the parent columns.",
        "html": "<div class=\"parent\"><span>Parent left</span><span>Parent right</span><div class=\"child\"><span>Child left</span><span>Child right</span></div></div>"
      }
    ],
    "keyPoints": [
      "Named areas must form rectangles.",
      "Compare auto-fit/auto-fill with fewer items than available tracks.",
      "Subgrid shares tracks; an ordinary nested grid does not."
    ],
    "commonMistakes": [
      "Expecting auto-fit and auto-fill to always look different.",
      "Using subgrid on an element that does not span the intended parent tracks."
    ],
    "links": [
      {
        "title": "Grid",
        "url": "https://web.dev/learn/css/grid",
        "kind": "article",
        "language": "English",
        "why": "Introduces rows, columns, named areas, and flexible track patterns with diagrams."
      }
    ]
  },
  {
    "topicId": "hc-layout-patterns",
    "summary": "Common layout patterns solve repeated page problems, such as centering a message or arranging cards. Flexbox and Grid let you express these arrangements directly.",
    "explanation": [
      {
        "heading": "Choose a simple arrangement",
        "points": [
          "Think of plates arranged in one row or several rows on a table. A layout pattern is a reusable arrangement for a familiar page problem.",
          "Flexbox is a CSS layout method that arranges direct children along one main direction at a time. Use display: flex on the surrounding box to start a flexible row.",
          "Grid is a CSS layout method for arranging direct children in rows and columns together. Use display: grid when the relationship between both directions matters to the design.",
          "Keep HTML, the tags describing content, in a useful reading order. Moving boxes visually does not automatically change keyboard navigation or spoken reading order."
        ]
      },
      {
        "heading": "Center a single child",
        "points": [
          "In Flexbox, the main axis is the direction items follow. With the usual flex-direction: row and horizontal writing, justify-content: center places children in the horizontal middle of available space.",
          "The cross axis runs across the main direction. Add align-items: center for vertical centering in that row, and give the surrounding box enough height to leave visible spare space.",
          "For Grid, place-items: center aligns children in both directions inside their grid areas. With one child in one cell, it centers that child.",
          "Centering needs free space to distribute, just as a plate needs a larger table. A box only as tall as its content has no extra height for vertical movement."
        ]
      },
      {
        "heading": "Build navigation and cards",
        "points": [
          "A navbar is a row or group of navigation links. Put real links inside a nav element, then use Flexbox to arrange them with a gap between neighboring items.",
          "Set flex-wrap: wrap to let navigation items continue onto another line when needed. Check longer labels and larger text, because a row that fits today can become crowded later.",
          "A card is a small related group of content, such as a lesson title and description. Use a grid of cards when you want their columns to line up.",
          "The minmax() function gives a grid column a minimum and maximum size. Together with repeat(auto-fit, minmax(160px, 1fr)), it fits columns automatically and shares leftover width using fr units."
        ]
      },
      {
        "heading": "Arrange a whole page",
        "points": [
          "The holy grail layout is a common page arrangement with a header, side region, main content, and footer. Some versions include two side regions rather than just one sidebar.",
          "Use grid-template-areas to write a named map of those page regions. A row like \"head head\" spans the header across both columns; \"side main\" places the middle regions beside each other.",
          "Assign direct children with grid-area and the matching name. The example reserves 120px for the sidebar while header and footer span both columns."
        ]
      }
    ],
    "terms": [
      {
        "term": "Flexbox",
        "meaning": "Flexbox arranges direct children along one main direction at a time."
      },
      {
        "term": "Grid",
        "meaning": "Grid arranges direct children using rows and columns."
      },
      {
        "term": "main axis",
        "meaning": "The main axis is the direction followed by items in a flex container."
      },
      {
        "term": "cross axis",
        "meaning": "The cross axis runs perpendicular to a flex container's main axis."
      },
      {
        "term": "navbar",
        "meaning": "A navbar groups links used to move between parts of a site."
      },
      {
        "term": "holy grail layout",
        "meaning": "This page pattern combines a header, side regions, main content, and footer."
      }
    ],
    "examples": [
      {
        "title": "Center a message",
        "environment": "browser",
        "language": "css",
        "html": "<div class=\"frame\">\n  <span>Ready</span>\n</div>",
        "code": ".frame {\n  display: flex;\n  width: 240px;\n  height: 120px;\n  justify-content: center;\n  align-items: center;\n}",
        "walkthrough": [
          "Step 1: .frame selects the box that will hold the centered message.",
          "Step 2: display: flex starts a row arrangement for its child.",
          "Step 3: width supplies 240px of horizontal room.",
          "Step 4: height supplies 120px of vertical room.",
          "Step 5: justify-content centers the child along the row.",
          "Step 6: align-items centers the child across the row, vertically here.",
          "Step 7: The browser shows Ready centered in the 240px by 120px frame."
        ],
        "output": "Ready is centered horizontally and vertically inside a 240px wide, 120px tall box."
      },
      {
        "title": "Page regions with navigation and cards",
        "environment": "browser",
        "language": "css",
        "html": "<div class=\"shell\">\n  <header><nav aria-label=\"Main\"><a href=\"#lessons\">Lessons</a><a href=\"#help\">Help</a></nav></header>\n  <aside id=\"help\">Help topics</aside>\n  <main id=\"lessons\"><div class=\"cards\"><article>HTML</article><article>CSS</article></div></main>\n  <footer>End of lessons</footer>\n</div>",
        "code": ".shell {\n  display: grid;\n  width: 600px;\n  grid-template-columns: 120px 1fr;\n  grid-template-areas: \"head head\" \"side main\" \"foot foot\";\n  gap: 12px;\n}\nheader { grid-area: head; }\naside { grid-area: side; }\nmain { grid-area: main; }\nfooter { grid-area: foot; }\nnav { display: flex; flex-wrap: wrap; gap: 16px; }\n.cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }\narticle { display: grid; place-items: center; min-height: 80px; background: #eee; }",
        "walkthrough": [
          "Step 1: .shell selects the outer page wrapper to arrange its regions.",
          "Step 2: display: grid creates the page grid.",
          "Step 3: width fixes the demonstration at 600px.",
          "Step 4: the columns reserve 120px for the sidebar and share the rest with main content.",
          "Step 5: the area map gives the header and footer full rows around the middle pair.",
          "Step 6: gap separates neighboring rows and columns by 12px.",
          "Step 7: header assigns the header to the head region.",
          "Step 8: aside assigns help topics to the side region.",
          "Step 9: main assigns lessons to the main region.",
          "Step 10: footer assigns the final text to the foot region.",
          "Step 11: nav arranges links in a wrapping row with a 16px gap.",
          "Step 12: .cards creates two equal columns with 12px between cards.",
          "Step 13: article centers each label inside a light gray card at least 80px tall.",
          "Step 14: The browser shows a full-width header and footer, a 120px sidebar, and two 228px cards in the 468px main column."
        ],
        "output": "The shell is 600px wide; header and footer span 600px, the sidebar is 120px, and main is 468px. Its two centered cards are each 228px wide and 80px tall."
      }
    ],
    "keyPoints": [
      "Flexbox suits a row or column; Grid suits coordinated rows and columns.",
      "Flexbox centering follows the main and cross axes.",
      "Grid place-items: center aligns a child within its area.",
      "Centering requires available space.",
      "Navigation should wrap when necessary.",
      "Keep reading order meaningful when arranging page regions."
    ],
    "commonMistakes": [
      "Expecting vertical centering to move content inside a box with no spare height hides the effect.",
      "Forcing a navbar onto one line can make links overflow.",
      "Keeping a fixed desktop page width on a narrow screen creates horizontal scrolling."
    ],
    "links": [
      {
        "title": "Layout",
        "url": "https://web.dev/learn/css/layout",
        "kind": "article",
        "language": "English",
        "why": "Explains how to choose between layout methods before building larger patterns."
      }
    ]
  },
  {
    "topicId": "hc-mobile-first-media",
    "summary": "Mobile-first CSS starts with styles that work in a narrow space. Media queries add changes when the browser has more room or the user has a particular preference.",
    "syntax": [
      {
        "title": "Base rule and minimum-width query",
        "language": "css",
        "code": ".container { padding: 1rem; }\n@media (min-width: 48rem) {\n  .container { padding: 2rem; }\n}",
        "parts": [
          {
            "part": ".container",
            "meaning": "Selects elements assigned the container class."
          },
          {
            "part": "padding: 1rem",
            "meaning": "Provides base padding at all viewport sizes."
          },
          {
            "part": "@media (min-width: 48rem)",
            "meaning": "Applies enclosed rules when viewport width is at least 48 times the initial font size."
          },
          {
            "part": "padding: 2rem",
            "meaning": "Overrides the base padding when the media condition matches."
          }
        ]
      },
      {
        "title": "Orientation query",
        "language": "css",
        "code": "@media (orientation: landscape) {\n  .container { padding: 2rem; }\n}",
        "parts": [
          {
            "part": "@media (orientation: landscape)",
            "meaning": "Applies enclosed rules when viewport width is greater than viewport height."
          },
          {
            "part": ".container",
            "meaning": "Selects elements assigned the container class."
          },
          {
            "part": "padding: 2rem",
            "meaning": "Sets padding to twice the root element font size."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Start with a small shelf",
        "points": [
          "Think of filling a small shelf before adding another beside it. Mobile-first design starts with a useful narrow layout, then adds roomier arrangements when space becomes available.",
          "The viewport is the browser area used to lay out the page. Its width can change when a window is resized, so a narrow viewport does not always mean a phone.",
          "Put <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"> inside the HTML head, the part holding page settings. It tells mobile browsers to use the device width for the layout viewport.",
          "Without that setting, mobile browsers may use a wider layout viewport and shrink the page to fit. Leave zoom available rather than adding settings that stop people enlarging the page."
        ]
      },
      {
        "heading": "Write the base first",
        "points": [
          "Write ordinary CSS for the small layout before adding conditions. A single column, readable text, and images that stay within their containers make a useful starting point.",
          "A media query is a condition that controls when CSS applies. Write @media (min-width: 600px) to add rules when the viewport is at least 600 CSS pixels wide.",
          "A CSS pixel is the screen measurement used by styles, which may differ from one physical screen dot. The 600px condition checks layout space rather than a device's advertised screen resolution.",
          "Matching media queries add rules without erasing base styles. With otherwise tied rules, later declarations for the same property win."
        ]
      },
      {
        "heading": "Choose useful change points",
        "points": [
          "A breakpoint is the width where you change the layout. Choose it by slowly widening the page and watching where content looks cramped or could use another column.",
          "Widths such as 480px, 768px, and 1024px are common starting examples, not required device categories. Longer navigation labels may need different breakpoints.",
          "The shelf comparison becomes code when a card list changes from one column to two at 600px. Keep both layouts usable instead of assuming the larger one is always better.",
          "Test just below, exactly at, and just above each breakpoint. Also try widths between breakpoints, longer text, and browser zoom to catch unexpected wrapping or content extending outside its box."
        ]
      },
      {
        "heading": "Respond to more than width",
        "points": [
          "The orientation feature compares viewport width and height; landscape means wider than tall. The prefers-color-scheme feature reports a light or dark preference; neither feature reliably identifies a device type.",
          "Use those conditions only when they improve the page. For example, a dark preference can change background and text colors together without changing the basic layout or reading order.",
          "Write content in its intended reading order in HTML. A narrow single-column page should remain understandable before any wider layout rearranges the visible boxes around it."
        ]
      }
    ],
    "terms": [
      {
        "term": "mobile-first",
        "meaning": "Mobile-first styling starts with a narrow layout and adds changes for more room."
      },
      {
        "term": "viewport",
        "meaning": "The viewport is the browser area used to lay out the page."
      },
      {
        "term": "media query",
        "meaning": "A media query applies CSS only when a stated condition matches."
      },
      {
        "term": "breakpoint",
        "meaning": "A breakpoint is a width at which the design changes its layout."
      },
      {
        "term": "orientation",
        "meaning": "Orientation describes whether the viewport is wider than it is tall."
      },
      {
        "term": "prefers-color-scheme",
        "meaning": "This media feature reports a user's light or dark color preference."
      }
    ],
    "examples": [
      {
        "title": "Allow a mobile layout viewport",
        "environment": "browser",
        "language": "html",
        "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Reading page</title>\n</head>\n<body>\n  <p>A page that can use the mobile viewport width.</p>\n</body>\n</html>",
        "walkthrough": [
          "Step 1: The doctype requests standard HTML rendering so old layout modes are avoided.",
          "Step 2: html starts the document and identifies English as its language.",
          "Step 3: head opens the page settings section, which is not visible page content.",
          "Step 4: charset selects UTF-8 so text characters are decoded consistently.",
          "Step 5: viewport requests device-width layout and an initial scale of one for mobile rendering.",
          "Step 6: title names the browser tab Reading page.",
          "Step 7: body starts the visible page content.",
          "Step 8: p adds the sentence as an ordinary paragraph.",
          "Step 9: The browser shows the paragraph; in a 390px mobile test, the layout viewport is 390 CSS pixels wide."
        ],
        "output": "The tab is titled Reading page and a paragraph is visible. In a mobile browser configured with a 390px device viewport, the layout viewport is 390 CSS pixels wide."
      },
      {
        "title": "Add a column when space allows",
        "environment": "browser",
        "language": "css",
        "html": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<section class=\"lessons\" aria-label=\"Lessons\">\n  <article>HTML</article>\n  <article>CSS</article>\n</section>",
        "code": ".lessons {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 12px;\n}\n@media (min-width: 600px) {\n  .lessons { grid-template-columns: repeat(2, 1fr); }\n}",
        "walkthrough": [
          "Step 1: .lessons selects the list that will change its layout.",
          "Step 2: display: grid lets its articles occupy grid cells.",
          "Step 3: one flexible column makes the base layout a vertical list.",
          "Step 4: gap separates neighboring cards by 12px.",
          "Step 5: the media query opens an additional rule group at viewport widths of 600px or more.",
          "Step 6: the matching rule replaces one column with two equal columns for a roomier layout.",
          "Step 7: The browser shows stacked lessons at 599px and side-by-side lessons at 600px and 800px."
        ],
        "output": "At a 599px viewport the articles form one column with a 12px vertical gap. At 600px and 800px they form two equal columns with a 12px horizontal gap."
      }
    ],
    "keyPoints": [
      "Include the viewport meta setting in the document head.",
      "Write usable narrow styles before wider overrides.",
      "min-width includes the named width.",
      "Breakpoints should follow content needs.",
      "Media queries add conditional rules without removing unrelated base styles.",
      "Orientation and color preference describe conditions rather than device types."
    ],
    "commonMistakes": [
      "Omitting the viewport setting can make mobile width conditions behave unexpectedly.",
      "Picking breakpoints only from device names ignores the content's actual needs.",
      "Disabling zoom makes text harder to read for people who need enlargement."
    ],
    "links": [
      {
        "title": "How to Take the Right Approach to Responsive Web Design",
        "url": "https://www.freecodecamp.org/news/taking-the-right-approach-to-responsive-web-design/",
        "kind": "article",
        "language": "English",
        "why": "Shows small-screen styles first, then adds a min-width query with a short example."
      }
    ]
  },
  {
    "topicId": "hc-fluid-sizing",
    "summary": "Fluid sizes adjust to the space available. Image sizing rules preserve useful proportions, while responsive image choices can reduce unnecessary downloads.",
    "syntax": [
      {
        "title": "Minimum, maximum and clamp",
        "language": "css",
        "code": ".capped { width: min(100%, 300px); }\n.floor { width: max(100px, 50%); }\n.bounded { width: clamp(100px, 50%, 200px); }",
        "parts": [
          {
            "part": "min / max",
            "meaning": "Select the smallest / largest computed candidate."
          },
          {
            "part": "clamp(minimum, preferred, maximum)",
            "meaning": "Bound the preferred size; conflicting limits favor the minimum."
          }
        ]
      },
      {
        "title": "Ratio and image fitting",
        "language": "css",
        "code": ".box { width: 200px; height: auto; aspect-ratio: 2 / 1; }\nimg { width: 120px; height: 120px; object-position: center; }\n.cover { object-fit: cover; }\n.contain { object-fit: contain; }",
        "parts": [
          {
            "part": "aspect-ratio",
            "meaning": "A preferred width/height ratio; it can supply an automatic dimension."
          },
          {
            "part": "object-fit / object-position",
            "meaning": "Control the replaced image content inside its already sized box."
          }
        ]
      },
      {
        "title": "Resolution choices",
        "language": "html",
        "code": "<img src=\"scene-240.svg\" srcset=\"scene-240.svg 240w, scene-480.svg 480w\" sizes=\"240px\" width=\"240\" height=\"120\" alt=\"Navy circle on blue\">",
        "parts": [
          {
            "part": "srcset / w",
            "meaning": "Give URLs with their actual intrinsic widths."
          },
          {
            "part": "sizes",
            "meaning": "Describe the image's expected CSS layout slot, not a new width rule."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "First compare two values",
        "points": [
          "min() selects the smallest candidate, useful for a maximum width that still fits a narrow container. max() selects the largest candidate, useful for a floor that can also cause overflow.",
          "For width:min(100%,300px), a 200px parent gives 200px and a 500px parent gives 300px. For max(100px,50%), a 300px parent gives 150px."
        ]
      },
      {
        "heading": "Then add both bounds",
        "points": [
          "clamp(minimum,preferred,maximum) bounds a preferred value. width:clamp(100px,50%,200px) gives 150px in a 300px parent.",
          "When limits conflict, the minimum wins. A floor larger than a narrow container still overflows; clamp is not an automatic responsiveness guarantee. For text, include scalable font-relative units rather than relying only on viewport units."
        ]
      },
      {
        "heading": "Size the box before fitting its picture",
        "points": [
          "aspect-ratio is a preferred width-to-height ratio. width:200px, height:auto and aspect-ratio:2 / 1 makes a simple div 100px tall.",
          "When both width and height are definite, those dimensions determine the box. An image's intrinsic ratio and content constraints also matter; use the examples to separate box sizing from image fitting.",
          "object-fit:cover preserves image proportions while filling a fixed box, cropping where needed. contain preserves the entire picture and can leave empty bands. object-position controls alignment within that box."
        ]
      },
      {
        "heading": "Offer suitable source resolution",
        "points": [
          "srcset lists candidate images and sizes describes their intended layout width. CSS sets the actual displayed box. The browser chooses a source using that information plus density and its own policy.",
          "Reserve width/height or an appropriate aspect ratio to reduce layout shifts. This does not prove any particular performance score; measure the actual page."
        ]
      }
    ],
    "terms": [
      {
        "term": "clamp()",
        "meaning": "This function keeps a preferred value between lower and upper limits."
      },
      {
        "term": "aspect ratio",
        "meaning": "An aspect ratio compares the width of a box with its height."
      },
      {
        "term": "object-fit",
        "meaning": "This property controls how image content fits its box."
      },
      {
        "term": "srcset",
        "meaning": "This image attribute supplies alternative image files to the browser."
      }
    ],
    "examples": [
      {
        "title": "Min caps a width",
        "environment": "browser",
        "language": "css",
        "code": ".parent { width: 200px; }\n.child { width: min(100%,300px); height: 20px; background: lightblue; }",
        "walkthrough": [
          "In this parent, 100% is 200px.",
          "min compares 200px and 300px and picks 200px.",
          "Change parent width to 500px: the child stops at 300px."
        ],
        "output": "Child width is 200px; after changing its parent to 500px it becomes 300px.",
        "html": "<div class=\"parent\"><div class=\"child\">Read</div></div>"
      },
      {
        "title": "Max supplies a floor",
        "environment": "browser",
        "language": "css",
        "code": ".parent { width: 300px; }\n.child { width: max(100px,50%); height: 20px; background: lightblue; }",
        "walkthrough": [
          "50% of 300px is 150px, larger than 100px.",
          "Change the parent to 120px: 50% becomes 60px, so max picks 100px.",
          "If the parent is narrower than 100px, this floor can overflow."
        ],
        "output": "Child starts at 150px; in a 120px parent it is 100px.",
        "html": "<div class=\"parent\"><div class=\"child\">Read</div></div>"
      },
      {
        "title": "Clamp demonstrates all three ranges",
        "environment": "browser",
        "language": "css",
        "code": ".parent { width: 300px; }\n.child { width: clamp(100px,50%,200px); height: 20px; background: lightblue; }",
        "walkthrough": [
          "At parent 300px, preferred 150px lies between the limits: use 150px.",
          "At 100px, preferred 50px is below the floor: use 100px.",
          "At 600px, preferred 300px exceeds the ceiling: use 200px."
        ],
        "output": "Widths for parents 300, 100 and 600px: 150, 100 and 200px respectively.",
        "html": "<div class=\"parent\"><div class=\"child\">Read</div></div>"
      },
      {
        "title": "Aspect ratio supplies automatic height",
        "environment": "browser",
        "language": "css",
        "code": ".box { width: 200px; aspect-ratio: 2 / 1; background: lightblue; }",
        "walkthrough": [
          "No fixed height is supplied.",
          "A 2:1 width/height ratio with 200px width gives a preferred 100px height.",
          "Set height:60px in DevTools: now both dimensions are definite, so the box stays 200 by 60 instead."
        ],
        "output": "The initial box is 200 by 100px.",
        "html": "<div class=\"box\">Read</div>"
      },
      {
        "title": "Cover crops while contain preserves the whole picture",
        "environment": "browser",
        "language": "css",
        "code": "img { width: 120px; height: 120px; object-position: center; background: #eee; }\n.cover { object-fit: cover; }\n.contain { object-fit: contain; }",
        "walkthrough": [
          "Both image boxes are 120px square, while the source is 240 by 120.",
          "Cover fills the square by cropping left/right source edges. Contain fits the picture into 120 by 60 and leaves 30px bands at top/bottom.",
          "The image element's box stays 120 by 120 in both cases. object-fit changes content inside that box."
        ],
        "output": "Cover fills its square; Contain shows the whole image with empty bands above and below.",
        "html": "<img class=\"cover\" src=\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22240%22%20height%3D%22120%22%20viewBox%3D%220%200%20240%20120%22%3E%3Crect%20width%3D%22240%22%20height%3D%22120%22%20fill%3D%22skyblue%22%2F%3E%3Ccircle%20cx%3D%22120%22%20cy%3D%2260%22%20r%3D%2240%22%20fill%3D%22navy%22%2F%3E%3C%2Fsvg%3E\" alt=\"Circle, cropped to fill\"><img class=\"contain\" src=\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22240%22%20height%3D%22120%22%20viewBox%3D%220%200%20240%20120%22%3E%3Crect%20width%3D%22240%22%20height%3D%22120%22%20fill%3D%22skyblue%22%2F%3E%3Ccircle%20cx%3D%22120%22%20cy%3D%2260%22%20r%3D%2240%22%20fill%3D%22navy%22%2F%3E%3C%2Fsvg%3E\" alt=\"Whole circle with blank bands\">"
      },
      {
        "title": "Choose a source for the displayed image width",
        "environment": "browser",
        "language": "html",
        "code": "<style>img { width: 240px; max-width: 100%; height: auto; }</style>\n<img src=\"scene-240.svg\"\n     srcset=\"scene-240.svg 240w, scene-480.svg 480w\"\n     sizes=\"240px\" width=\"240\" height=\"120\"\n     alt=\"A navy circle on a blue background\">",
        "walkthrough": [
          "Save the two companion SVG files beside this HTML page. Their intrinsic widths really are 240 and 480 pixels.",
          "src is the ordinary fallback URL. Each w descriptor in srcset gives that file's intrinsic width, not its CSS width.",
          "CSS displays the image at 240px, or less when its container is narrower. sizes tells the browser to plan for a 240px slot; it does not set layout.",
          "At device pixel ratio 2 a 240px slot may need around 480 source pixels. Inspect currentSrc in DevTools; cache and browser policy can affect selection.",
          "Try a responsive layout with sizes=\"(max-width: 260px) calc(100vw - 16px), 240px\" if the image must also use the narrow viewport width."
        ],
        "output": "A blue 240 by 120 image (or proportionally smaller) appears. Inspect currentSrc to see the chosen file; do not assume every browser picks the same URL.",
        "files": [
          {
            "name": "scene-240.svg",
            "language": "html",
            "code": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"240\" height=\"120\" viewBox=\"0 0 240 120\"><rect width=\"240\" height=\"120\" fill=\"skyblue\"/><circle cx=\"120\" cy=\"60\" r=\"40\" fill=\"navy\"/></svg>"
          },
          {
            "name": "scene-480.svg",
            "language": "html",
            "code": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"480\" height=\"240\" viewBox=\"0 0 240 120\"><rect width=\"240\" height=\"120\" fill=\"skyblue\"/><circle cx=\"120\" cy=\"60\" r=\"40\" fill=\"navy\"/></svg>"
          }
        ]
      }
    ],
    "keyPoints": [
      "min chooses the smallest; max the largest; clamp bounds a preferred value.",
      "Aspect ratio can supply an automatic dimension.",
      "object-fit changes image content, not its box dimensions.",
      "sizes describes the layout slot; CSS controls layout."
    ],
    "commonMistakes": [
      "Expecting max or clamp to prevent every narrow-screen overflow.",
      "Confusing image-source resolution with its CSS width."
    ],
    "links": [
      {
        "title": "Sizing Units",
        "url": "https://web.dev/learn/css/sizing",
        "kind": "article",
        "language": "English",
        "why": "Introduces percentages and viewing-area units used in fluid sizes."
      }
    ]
  },
  {
    "topicId": "hc-container-queries",
    "summary": "Container queries change styles according to the space around a component. They let the same component adapt inside a narrow sidebar or a wide main area.",
    "syntax": [
      {
        "title": "Named inline-size container query",
        "language": "css",
        "code": ".container {\n  container-type: inline-size;\n  container-name: panel;\n}\n@container panel (min-width: 30rem) {\n  .child { padding: 2rem; }\n}",
        "parts": [
          {
            "part": ".container",
            "meaning": "Selects elements assigned the container class."
          },
          {
            "part": "container-type: inline-size",
            "meaning": "Establishes inline-axis size containment and enables inline-size queries on descendants."
          },
          {
            "part": "container-name: panel",
            "meaning": "Assigns a name used to select an eligible query container."
          },
          {
            "part": "@container panel (min-width: 30rem)",
            "meaning": "Applies descendant rules when the nearest eligible panel container width is at least thirty rem."
          },
          {
            "part": ".child",
            "meaning": "Selects child-class descendants evaluated against an eligible ancestor container."
          },
          {
            "part": "padding: 2rem",
            "meaning": "Sets padding when the container condition matches."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Measure the surrounding box",
        "points": [
          "Imagine a note card placed in either a narrow shelf or a wide drawer. A container query checks the surrounding box so its contents can use the available space.",
          "A container is an element chosen for these checks. Set container-type: inline-size on it to allow size checks along the text direction, normally the width in horizontal writing.",
          "This setting makes that size independent of its contents. Give the container space through its parent layout or an explicit width; do not rely on its children to widen it."
        ]
      },
      {
        "heading": "Apply styles to its contents",
        "points": [
          "Write @container followed by a condition such as (min-width: 300px). Put ordinary style rules inside the braces; these rules apply when the selected container meets that condition.",
          "The rules style descendants, meaning elements nested inside the container. A size query cannot use the box being styled as its own container; add an outer wrapper when necessary.",
          "A media query checks things such as the viewport, meaning the browser viewing area. A container size query instead checks a suitable ancestor, meaning an outer element containing the styled element."
        ]
      }
    ],
    "terms": [
      {
        "term": "container",
        "meaning": "A container is an element selected as the basis for a query."
      },
      {
        "term": "container-type",
        "meaning": "This property enables particular container size checks."
      },
      {
        "term": "descendant",
        "meaning": "A descendant is an element nested inside another element."
      },
      {
        "term": "media query",
        "meaning": "A media query applies styles based on viewing conditions such as viewport width."
      }
    ],
    "examples": [
      {
        "title": "A card that responds to its wrapper",
        "environment": "browser",
        "language": "css",
        "html": "<div class=\"wrapper\">\n  <p class=\"card\">Reading notes</p>\n</div>",
        "code": ".wrapper { container-type: inline-size; width: 320px; }\n.card { background: lightgray; padding: 8px; }\n@container (min-width: 300px) {\n  .card { background: lightgreen; padding: 16px; }\n}",
        "walkthrough": [
          "Step 1: Make the wrapper a width-query container with a width of 320px.",
          "Step 2: Give the card a light gray background and 8px of inner spacing.",
          "Step 3: Check whether the surrounding query container is at least 300px wide.",
          "Step 4: When it is, use a light green background and 16px of inner spacing.",
          "Step 5: Close the container query.",
          "Step 6: Reading notes appears on a light green background with 16px padding because its wrapper is 320px wide. If the wrapper width is changed to 280px, the card becomes light gray with 8px padding."
        ],
        "output": "Reading notes appears on a light green background with 16px padding because its wrapper is 320px wide. If the wrapper width is changed to 280px, the card becomes light gray with 8px padding."
      }
    ],
    "keyPoints": [
      "Declare container-type on the outer element.",
      "Put conditional rules inside @container.",
      "Size queries style elements inside the container.",
      "The container width can differ from the viewport width."
    ],
    "commonMistakes": [
      "Putting container-type only on the element you want to restyle does not let it query its own size.",
      "Expecting children to determine a container width ignores inline size containment."
    ],
    "links": [
      {
        "title": "Container queries",
        "url": "https://web.dev/learn/css/container-queries",
        "kind": "article",
        "language": "English",
        "why": "Builds queries from a container declaration and a simple condition."
      }
    ]
  },
  {
    "topicId": "hc-custom-properties",
    "summary": "Custom properties store reusable CSS values under names you choose. Changing a few shared values can update a whole theme or one small part of a page.",
    "syntax": [
      {
        "title": "Shared values and local scope",
        "language": "css",
        "code": ":root { --ink: navy; }\n.panel { color: var(--ink); }\n.special { --ink: green; }",
        "parts": [
          {
            "part": "--ink / var(--ink)",
            "meaning": "Define and read a custom property value."
          },
          {
            "part": ":root / .special",
            "meaning": "Set shared defaults or a local inherited override."
          }
        ]
      },
      {
        "title": "Missing versus invalid substitution",
        "language": "css",
        "code": ".missing { color: var(--missing, navy); }\n.invalid { --ink: 20px; color: var(--ink, navy); }",
        "parts": [
          {
            "part": "--missing",
            "meaning": "Missing variable uses the supplied navy fallback."
          },
          {
            "part": "--ink: 20px",
            "meaning": "Existing text is substituted but is invalid for color; navy is not selected."
          }
        ]
      },
      {
        "title": "Automatic and explicit theme rules",
        "language": "css",
        "code": ":root { --surface: white; --ink: #111; }\n@media (prefers-color-scheme: dark) { :root { --surface: #111; --ink: white; } }\n[data-theme=\"dark\"] { --surface: #111; --ink: white; }\n.panel { color: var(--ink); background: var(--surface); }",
        "parts": [
          {
            "part": "prefers-color-scheme",
            "meaning": "Matches a user dark/light preference."
          },
          {
            "part": "data-theme selector",
            "meaning": "An explicit local override in markup; JavaScript is needed for a persistent interactive switch."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Name a value, then read it",
        "points": [
          "Define a custom property using --, such as --ink:navy. Read it in a property value with var(--ink). Names are case-sensitive.",
          ":root gives page defaults. Ordinary unregistered custom properties inherit down the element tree; a local definition can override a value for that subtree."
        ]
      },
      {
        "heading": "Test missing and invalid values separately",
        "points": [
          "var(--ink,navy) uses the fallback when --ink cannot supply a variable value, such as when it is missing.",
          "If --ink exists as 20px, substitution succeeds but 20px is invalid for color. The fallback navy does not rescue it. The color declaration becomes invalid at computed-value time and color inherits here.",
          "Do not expect an earlier color declaration to be reconsidered after failed substitution. Inspect computed color, not just the raw --ink value."
        ]
      },
      {
        "heading": "Build themes from shared tokens",
        "points": [
          "Use a pair such as --surface and --ink so text and background change together. [data-theme=\"dark\"] can create a local explicit theme.",
          "prefers-color-scheme:dark detects a user preference; it is not a manual toggle or proof that every browser form control matches your custom colors.",
          "If you combine automatic and manual selection, define an intentional precedence. This lesson shows them separately before adding persistence or a theme switch."
        ]
      }
    ],
    "terms": [
      {
        "term": "custom property",
        "meaning": "A custom property stores a reusable CSS value under a name starting with two dashes."
      },
      {
        "term": ":root",
        "meaning": "In an HTML document, :root selects the outer html element."
      },
      {
        "term": "var()",
        "meaning": "The var() function inserts a custom property's value into another property value."
      },
      {
        "term": "inheritance",
        "meaning": "Inheritance passes certain values from a parent element to its children."
      },
      {
        "term": "scope",
        "meaning": "Scope describes the part of a page where a value or rule applies."
      },
      {
        "term": "fallback",
        "meaning": "A fallback is a backup used when a custom property cannot supply a variable value."
      }
    ],
    "examples": [
      {
        "title": "Read one named color",
        "environment": "browser",
        "language": "css",
        "html": "<div>\n  <p class=\"note\">Shared ink</p>\n</div>",
        "code": ":root { --ink: #003366; }\n.note {\n  color: var(--ink, black);\n}",
        "walkthrough": [
          "Step 1: :root stores a dark blue ink value on the outer html element so children inherit it.",
          "Step 2: .note selects the paragraph that will use the value.",
          "Step 3: color reads --ink, using black only if the variable cannot supply a value.",
          "Step 4: The browser shows Shared ink in dark blue, with computed color rgb(0, 51, 102)."
        ],
        "output": "Shared ink appears in #003366 dark blue, reported as rgb(0, 51, 102)."
      },
      {
        "title": "Two locally scoped themes",
        "environment": "browser",
        "language": "css",
        "html": "<section class=\"panel\">Light lesson</section>\n<section class=\"panel\" data-theme=\"dark\">\n  Dark lesson\n  <p class=\"hint\">Local accent</p>\n</section>",
        "code": ":root { --surface: #fff; --ink: #111; }\n.panel {\n  background: var(--surface, white);\n  color: var(--ink, black);\n  padding: 16px;\n}\n[data-theme=\"dark\"] { --surface: #111; --ink: #fff; }\n.hint { --ink: #ffdf00; color: var(--ink); }",
        "walkthrough": [
          "Step 1: :root defines white surfaces and near-black text as the light defaults.",
          "Step 2: .panel selects both lesson boxes so they share presentation rules.",
          "Step 3: background reads each panel's surface value.",
          "Step 4: color reads each panel's ink value and passes text color down to children.",
          "Step 5: padding adds 16px of inside space on every side of each panel.",
          "Step 6: the dark attribute replaces the two values only in that section and its descendants.",
          "Step 7: .hint locally changes its ink to yellow and uses it for the hint text.",
          "Step 8: The browser shows a light panel, a dark panel, and a yellow hint inside the dark panel."
        ],
        "output": "The first panel has #111 text on #fff; the second has #fff text on #111. Local accent is #ffdf00, and both panels have 16px padding."
      },
      {
        "title": "An existing invalid value does not use the fallback",
        "environment": "browser",
        "language": "css",
        "code": "body { color: rgb(0,128,0); }\n.missing { color: var(--missing, navy); }\n.invalid { --ink: 20px; color: red; color: var(--ink, navy); }",
        "walkthrough": [
          "Missing variable uses navy as its fallback.",
          "In Invalid color value the custom property exists, so 20px replaces var(...). That is not a valid color.",
          "The winning color becomes invalid at computed-value time. It inherits body's green, rather than using fallback navy or going back to the earlier red declaration."
        ],
        "output": "Missing variable is navy; Invalid color value is green.",
        "html": "<p class=\"missing\">Missing variable</p><p class=\"invalid\">Invalid color value</p>"
      },
      {
        "title": "Follow the system color preference",
        "environment": "browser",
        "language": "css",
        "code": ":root { --surface: white; --ink: rgb(17,17,17); }\n@media (prefers-color-scheme: dark) { :root { --surface: rgb(17,17,17); --ink: white; } }\n.panel { color: var(--ink); background: var(--surface); padding: 12px; }",
        "walkthrough": [
          "The default supplies dark text on white.",
          "Switch the OS/browser emulated preference to dark: the root tokens change and the panel reads the new values.",
          "No JavaScript, stored preference or manual toggle exists in this example."
        ],
        "output": "Light preference: dark text on white. Dark preference: white text on #111.",
        "html": "<section class=\"panel\">Lesson</section>"
      }
    ],
    "keyPoints": [
      "Custom properties have case-sensitive -- names and normally inherit.",
      "A var fallback is not receiving-property validation.",
      "Theme text and surfaces together."
    ],
    "commonMistakes": [
      "Expecting var(--ink,navy) to fix an existing 20px color value.",
      "Assuming an OS media query is a saved manual theme preference."
    ],
    "links": [
      {
        "title": "Custom properties",
        "url": "https://web.dev/learn/css/custom-properties",
        "kind": "article",
        "language": "English",
        "why": "Introduces reusable values, inheritance, and fallbacks with small CSS examples."
      }
    ]
  },
  {
    "topicId": "hc-css-architecture",
    "summary": "CSS architecture is a plan for naming, sharing, and organizing styles. In a React app, a clear plan helps reusable pieces avoid accidental style conflicts.",
    "explanation": [
      {
        "heading": "Give each approach one job",
        "points": [
          "Organizing CSS means choosing clear ownership for styles as a product grows. Begin with a component name and a small set of rules; avoid selectors depending on many ancestor levels.",
          "BEM is a naming convention: .card is a block, .card__title an element, .card--featured a modifier. Keep the base class with the modifier. The browser gives these names no special behaviour."
        ]
      },
      {
        "heading": "Compose reusable presentation",
        "points": [
          "A utility class does one small job, such as .pad-16. A component can combine utilities with its own styles; avoid conflicting utilities with unclear order.",
          "Tailwind is a tool-backed utility system, not a browser feature. Class names only work when the project's configured build generates or loads their CSS. The handwritten utilities here are not a Tailwind installation tutorial."
        ]
      },
      {
        "heading": "Use actual imports in React",
        "points": [
          "A plain import \"./Lesson.css\" loads global rules through a bundler such as Vite. React JSX uses className=\"lesson\".",
          "A .module.css import returns a local-name mapping: styles.lesson. The generated class string goes into className. Name generation reduces collisions, but ordinary inheritance/cascade still apply.",
          "The examples require two files and a running Vite React project, not a single pasted browser script. Keep the template's main.jsx entry point and replace App.jsx plus the labelled stylesheet."
        ]
      },
      {
        "heading": "How to decide",
        "points": [
          "Use a small consistent naming convention in plain CSS; use CSS Modules for component-local selectors when your build supports them; use utilities where they make repeated layout choices clearer.",
          "Match the existing project rather than introducing multiple styling systems for one small feature. Inspect generated CSS if classes appear in markup but no visual change occurs."
        ]
      }
    ],
    "terms": [
      {
        "term": "CSS architecture",
        "meaning": "CSS architecture is a plan for organizing, naming, and sharing style rules."
      },
      {
        "term": "global styles",
        "meaning": "Global styles can match elements throughout the document."
      },
      {
        "term": "scoped styles",
        "meaning": "Scoped styles limit where particular rules or names apply."
      },
      {
        "term": "BEM",
        "meaning": "BEM names standalone pieces, their parts, and their variations with related classes."
      },
      {
        "term": "utility-first CSS",
        "meaning": "Utility-first CSS combines small classes that each perform a focused styling job."
      },
      {
        "term": "CSS Modules",
        "meaning": "CSS Modules use tooling to give local class names distinct generated names."
      }
    ],
    "examples": [
      {
        "title": "A small BEM part",
        "environment": "browser",
        "language": "css",
        "html": "<article class=\"card\">\n  <h2 class=\"card__title\">Lesson</h2>\n</article>",
        "code": ".card__title {\n  color: #003366;\n}",
        "walkthrough": [
          "Step 1: .card__title selects the named title part, making its ownership clear to readers.",
          "Step 2: color gives that heading the chosen dark blue text color.",
          "Step 3: The browser shows Lesson as a heading in rgb(0, 51, 102); BEM adds no special browser behavior."
        ],
        "output": "Lesson is a dark blue heading with computed color rgb(0, 51, 102)."
      },
      {
        "title": "BEM cards with shared utilities",
        "environment": "browser",
        "language": "css",
        "html": "<section aria-label=\"Lessons\">\n  <article class=\"card pad-16\"><h2 class=\"card__title\">HTML</h2></article>\n  <article class=\"card card--featured pad-16\">\n    <h2 class=\"card__title\">CSS</h2>\n    <p class=\"text-bold\">Recommended next</p>\n  </article>\n</section>",
        "code": ".card { border: 1px solid #555; }\n.card__title { margin: 0; font-size: 20px; }\n.card--featured { background: #fff4cc; }\n.pad-16 { padding: 16px; }\n.text-bold { font-weight: 700; }",
        "walkthrough": [
          "Step 1: .card supplies a shared 1px solid border for both standalone cards.",
          "Step 2: .card__title removes default heading margins and sets a consistent 20px title size.",
          "Step 3: .card--featured changes only the featured card's background to pale yellow.",
          "Step 4: .pad-16 is a handwritten utility adding 16px padding wherever it is used.",
          "Step 5: .text-bold is another utility requesting weight 700 for the recommendation.",
          "Step 6: The browser shows two bordered, padded cards with 20px headings; the CSS card is pale yellow and its recommendation is bold."
        ],
        "output": "Both cards have 1px borders, 16px padding, and 20px headings. Only the CSS card has a #fff4cc background; Recommended next uses font-weight 700."
      },
      {
        "title": "React with an ordinary CSS import",
        "environment": "browser",
        "language": "jsx",
        "code": "import \"./Lesson.css\";\n\nexport default function App() {\n  return <article className=\"lesson\">HTML lesson</article>;\n}",
        "walkthrough": [
          "Use an existing Vite React project. Replace its src/App.jsx with this code and save Lesson.css beside it. The template's main.jsx mounts App.",
          "The import asks Vite to load a stylesheet. A CSS file imported this way remains global; .lesson can affect other matching elements too.",
          "React uses className rather than the HTML class attribute. Inspect the article's computed style."
        ],
        "output": "HTML lesson appears in navy with 12px padding. The class attribute is the literal lesson.",
        "files": [
          {
            "name": "Lesson.css",
            "language": "css",
            "code": ".lesson { color: navy; padding: 12px; border: 1px solid; }"
          }
        ]
      },
      {
        "title": "React with a real CSS Module",
        "environment": "browser",
        "language": "jsx",
        "code": "import styles from \"./Lesson.module.css\";\n\nexport default function App() {\n  return <article className={styles.lesson}>CSS lesson</article>;\n}",
        "walkthrough": [
          "Use an existing Vite React project; save this as src/App.jsx and the companion file as src/Lesson.module.css. The template's main.jsx still mounts App.",
          "Vite recognizes the .module.css suffix and imports an object that maps local names to generated class names.",
          "styles.lesson supplies the generated class. Inspect the DOM: the name is generated, not the literal lesson; the exact spelling is a build detail.",
          "Local naming reduces accidental selector collisions; inheritance and deliberately global styles still exist. This is not Shadow DOM or a security boundary."
        ],
        "output": "CSS lesson has a pale-blue surface, navy text and 12px padding, with a generated class name.",
        "files": [
          {
            "name": "Lesson.module.css",
            "language": "css",
            "code": ".lesson { color: navy; background: lightblue; padding: 12px; }"
          }
        ]
      }
    ],
    "keyPoints": [
      "Names communicate ownership; BEM has no special browser semantics.",
      "CSS Modules need the appropriate build and real imports.",
      "Utilities need actual CSS, generated or handwritten."
    ],
    "commonMistakes": [
      "Pasting a CSS Module import into a plain browser script.",
      "Assuming generated class names remove inheritance or all cascade conflicts."
    ],
    "links": [
      {
        "title": "CSS Naming Conventions that Will Save You Hours of Debugging",
        "url": "https://www.freecodecamp.org/news/css-naming-conventions-that-will-save-you-hours-of-debugging-35cea737d849/",
        "kind": "article",
        "language": "English",
        "why": "Uses concrete BEM class names to explain how naming makes related styles easier to follow."
      }
    ],
    "syntax": [
      {
        "title": "BEM and a handmade utility",
        "language": "css",
        "code": ".card { border: 1px solid gray; }\n.card__title { font-size: 20px; }\n.card--featured { background: lightblue; }\n.pad-16 { padding: 16px; }",
        "parts": [
          {
            "part": "block / __element / --modifier",
            "meaning": "A human naming convention describing ownership and variation."
          },
          {
            "part": "utility",
            "meaning": "A reusable class for one presentation job."
          }
        ]
      },
      {
        "title": "Plain CSS versus CSS Module in Vite",
        "language": "jsx",
        "code": "import \"./Lesson.css\";\nimport styles from \"./Lesson.module.css\";\n\nexport default function App() {\n return <><p className=\"lesson\">Global class</p><p className={styles.lesson}>Local class</p></>;\n}",
        "parts": [
          {
            "part": "Side-effect CSS import",
            "meaning": "Loads ordinary global CSS; lesson stays a literal class name."
          },
          {
            "part": "styles from .module.css",
            "meaning": "Maps local names to generated class strings through the build."
          },
          {
            "part": "className",
            "meaning": "React's prop for the DOM class attribute."
          }
        ]
      }
    ]
  },
  {
    "topicId": "hc-rendering-performance",
    "summary": "Rendering is the work a browser does to turn a page into visible pixels. Choosing suitable CSS can reduce repeated work and keep interactions smooth.",
    "explanation": [
      {
        "heading": "Name the work before optimizing",
        "points": [
          "Style calculation decides which values apply. Layout calculates box sizes and positions. Paint draws pixels, and compositing assembles the displayed result.",
          "Changing width can affect layout and neighboring boxes. Changing background-color can repaint without changing those sizes. Transform changes visual placement without moving the normal-flow position.",
          "Transform/opacity animations may avoid repeated layout or paint under suitable conditions, but this is not a guarantee of GPU acceleration, layer promotion or better real-world performance."
        ]
      },
      {
        "heading": "Observe one change at a time",
        "points": [
          "Open browser DevTools Performance, record a short interaction, stop, and inspect style/layout/paint events. Use Rendering > Paint flashing if available to see repainted areas.",
          "Use the fixture below and change exactly one declaration in Elements: width, then background-color, then transform. Compare visible geometry and the trace rather than inferring performance from a screenshot.",
          "Measurements depend on browser, hardware, content and capture settings. A computed transform proves its value, not which rendering work the browser avoided."
        ]
      },
      {
        "heading": "Later: hints and initial display",
        "points": [
          "will-change hints at a likely future change. Add it only for a measured problem, shortly before the interaction if practical, and remove it afterward. It can consume resources and is not a command to use the GPU.",
          "Critical CSS is the small set of rules needed for initially visible content. Deliver it early while ensuring remaining styles still load; excessive inline CSS duplicates work and can hurt caching.",
          "Use Network/Performance traces with a realistic slow connection to judge initial display. This lesson demonstrates CSS behaviour, not a production speedup benchmark."
        ]
      }
    ],
    "terms": [
      {
        "term": "reflow",
        "meaning": "Reflow is another name for calculating layout sizes and positions."
      },
      {
        "term": "repaint",
        "meaning": "Repaint redraws pixels after a visual change."
      },
      {
        "term": "compositing",
        "meaning": "Compositing combines drawn layers into the displayed picture."
      },
      {
        "term": "critical CSS",
        "meaning": "Critical CSS contains styles needed for the initially visible content."
      }
    ],
    "examples": [
      {
        "title": "Inspect layout, paint and visual movement",
        "environment": "browser",
        "language": "css",
        "code": ".row { display: flex; }\n.tile { flex: none; width: 100px; height: 40px; background: lightblue; }\n.after { flex: none; width: 40px; height: 40px; background: pink; }",
        "walkthrough": [
          "Open Elements and note tile width and Next's left edge. Start a Performance recording for each separate edit.",
          "Set tile width to 160px: its layout grows by 60px and Next moves by 60px. Reset to 100px.",
          "Set background-color to gold: geometry stays the same, but pixels change. Paint flashing can show the repaint. Reset it.",
          "Set transform:translateX(20px): tile appears 20px right, while Next's original layout position stays put, so the boxes can overlap.",
          "Inspect the recorded events. Do not conclude that no paint occurred merely because transform changed, or that the example proves an optimization."
        ],
        "output": "Width changes move Next; a color edit preserves geometry; transform moves Tile visually without reserving new space.",
        "html": "<div class=\"row\"><div class=\"tile\">Read</div><div class=\"after\">Next</div></div>"
      },
      {
        "title": "Inspect a hint without assuming a speed gain",
        "environment": "browser",
        "language": "css",
        "code": ".tile { width: 100px; height: 40px; background: lightblue; will-change: transform; }",
        "walkthrough": [
          "Inspect computed will-change: it reports transform.",
          "Record an actual animation with and without the hint on a realistic page before deciding to keep it.",
          "Set will-change:auto when the preparation is no longer needed. This static box alone has no performance comparison."
        ],
        "output": "A static blue box; the hint changes computed preparation, not its visible position or proof of speed.",
        "html": "<div class=\"tile\">Read</div>"
      }
    ],
    "keyPoints": [
      "Measure layout/paint work; do not infer it from a static visual.",
      "Transform does not reserve a new normal-flow position.",
      "Use will-change only when evidence supports it.",
      "Critical CSS is a delivery strategy that still needs measurement."
    ],
    "commonMistakes": [
      "Promising every transform is GPU accelerated.",
      "Adding will-change to every element indefinitely."
    ],
    "links": [
      {
        "title": "The Front-End Performance Optimization Handbook: Tips and Strategies for Devs",
        "url": "https://www.freecodecamp.org/news/the-front-end-performance-optimization-handbook/",
        "kind": "article",
        "language": "English",
        "why": "The sections on reflows, repaints, transform, and opacity include concrete examples."
      }
    ],
    "syntax": [
      {
        "title": "Different changes to inspect separately",
        "language": "css",
        "code": ".tile { width: 100px; height: 40px; background: lightblue; }\n/* Try ONE edit at a time in DevTools: */\n/* width: 160px; */\n/* background-color: gold; */\n/* transform: translateX(20px); */",
        "parts": [
          {
            "part": "width",
            "meaning": "Can require layout and move later normal-flow content."
          },
          {
            "part": "background-color",
            "meaning": "Changes pixels without changing the box width."
          },
          {
            "part": "transform",
            "meaning": "Changes visual position without changing the reserved flow size."
          }
        ]
      },
      {
        "title": "A hint is optional and temporary",
        "language": "css",
        "code": ".prepared { will-change: transform; }\n.finished { will-change: auto; }",
        "parts": [
          {
            "part": "will-change: transform",
            "meaning": "Hints that transform may change; measure before using."
          },
          {
            "part": "will-change: auto",
            "meaning": "Removes that explicit hint when preparation is no longer useful."
          }
        ]
      }
    ]
  },
  {
    "topicId": "hc-debugging-crossbrowser",
    "summary": "Debugging CSS means finding why the browser drew something differently from what you expected. Browser tools and small checks help separate competing rules, size problems, and unsupported features.",
    "explanation": [
      {
        "heading": "Reduce the problem before editing",
        "points": [
          "Reproduce the issue at the actual viewport and interaction state. Inspect the element, confirm the expected selector matches, then check crossed-out declarations.",
          "Computed shows the resolved values; the box model shows content, padding, border and margin. Change one cause at a time rather than stacking overrides."
        ]
      },
      {
        "heading": "Separate three kinds of failure",
        "points": [
          "A selector may not match; a declaration may lose the cascade; or a property/value may be unsupported or invalid. These need different fixes.",
          "An unsupported declaration is normally ignored, so an earlier supported declaration can provide a fallback. This differs from a var() value becoming invalid at computed-value time.",
          "Use CSS.supports(property,value) or @supports to check whether the engine accepts a syntax. A true result does not prove the whole feature behaves correctly for your layout."
        ]
      },
      {
        "heading": "Test actual target browsers",
        "points": [
          "Start with usable base CSS, then add a supported enhancement. Browser compatibility tables help decide versions to test; they are not a substitute for real testing.",
          "Use a real older engine/device for a genuine compatibility claim. This lesson uses an intentionally invalid value to make the ignored-declaration behaviour reproducible even in a modern browser.",
          "If only one browser fails, make a small reproduction and inspect computed styles there before adding prefixes or browser-specific code."
        ]
      }
    ],
    "terms": [
      {
        "term": "DevTools",
        "meaning": "DevTools are browser tools for inspecting and experimenting with a running page."
      },
      {
        "term": "cascade",
        "meaning": "The cascade is the process that chooses between competing CSS declarations."
      },
      {
        "term": "specificity",
        "meaning": "Specificity compares how strongly selectors target an element after earlier cascade checks tie."
      },
      {
        "term": "box model",
        "meaning": "The box model describes a box's content, padding, border, and margin."
      },
      {
        "term": "vendor prefix",
        "meaning": "A vendor prefix marks a browser-specific form of a CSS property or value."
      },
      {
        "term": "CSS reset",
        "meaning": "A CSS reset replaces selected browser defaults with a chosen starting point."
      }
    ],
    "examples": [
      {
        "title": "Find the rule that wins",
        "environment": "browser",
        "language": "css",
        "html": "<div>\n  <p class=\"note\">Inspect my color</p>\n</div>",
        "code": ".note { color: blue; }\np { color: red; }",
        "walkthrough": [
          "Step 1: .note gives the matching paragraph blue text through its class selector.",
          "Step 2: p also targets the paragraph, but its element selector has lower specificity under the same cascade conditions.",
          "Step 3: The browser shows blue text; Styles shows the red declaration losing and Computed reports rgb(0, 0, 255)."
        ],
        "output": "Inspect my color is blue, with computed color rgb(0, 0, 255), even though the red rule appears later."
      },
      {
        "title": "Compare two measured boxes",
        "environment": "browser",
        "language": "css",
        "html": "<div class=\"box\">Content sizing</div>\n<div class=\"box fitted\">\n  Border sizing\n</div>",
        "code": "body { margin: 0; }\n.box {\n  width: 200px;\n  padding: 20px;\n  border: 2px solid black;\n  box-sizing: content-box;\n}\n.fitted { box-sizing: border-box; }",
        "walkthrough": [
          "Step 1: body removes the browser's outside page margin as a small reset.",
          "Step 2: .box selects both boxes so their width, padding, and border can be compared.",
          "Step 3: width requests a 200px width interpreted according to box-sizing.",
          "Step 4: padding adds 20px of space on every inside edge.",
          "Step 5: border adds a 2px black line on every edge.",
          "Step 6: content-box makes the first box's declared width describe only its content.",
          "Step 7: .fitted changes the second box so its 200px includes padding and borders.",
          "Step 8: The browser shows a 244px first box and a 200px second box, which can be checked in the box model view."
        ],
        "output": "The first box has 200px content and a 244px outer border width. The second has 156px content and a 200px outer border width. The page margin is 0."
      },
      {
        "title": "An invalid declaration leaves the earlier fallback",
        "environment": "browser",
        "language": "css",
        "code": ".box { display: block; display: made-up-layout; width: 200px; }",
        "walkthrough": [
          "Inspect the rule in Elements: the invented display value is invalid and ignored.",
          "Computed display is block, supplied by the earlier valid declaration.",
          "In the Console CSS.supports(\"display\",\"made-up-layout\") is false. This is a deliberate invalid-value demonstration, not a claim about a real older browser."
        ],
        "output": "The element remains a block with width 200px.",
        "html": "<div class=\"box\">Fallback works</div>"
      },
      {
        "title": "Enhance a usable base with a feature query",
        "environment": "browser",
        "language": "css",
        "code": ".cards { display: block; width: 220px; }\n@supports (display: grid) { .cards { display: grid; grid-template-columns: 100px 100px; gap: 20px; } }",
        "walkthrough": [
          "The base keeps cards as ordinary blocks without depending on Grid.",
          "A browser accepting display:grid applies the enhancement: two 100px columns with a 20px gap.",
          "Check CSS.supports and computed display in the same engine. To establish the fallback in an old browser, run this actual page there; disabling the query is only a simulation."
        ],
        "output": "In a Grid-supporting browser, two 100px cards sit side by side with 20px between them.",
        "html": "<section class=\"cards\"><article>One</article><article>Two</article></section>"
      }
    ],
    "keyPoints": [
      "Distinguish unmatched selectors, lost declarations and unsupported syntax.",
      "Inspect computed styles and measured boxes.",
      "Feature queries test syntax support; real compatibility needs real engines."
    ],
    "commonMistakes": [
      "Adding random overrides without identifying the winning rule.",
      "Calling one Chromium run cross-browser verification."
    ],
    "links": [
      {
        "title": "How to Use Chrome DevTools – Simple Strategies for Smarter Web Development",
        "url": "https://www.freecodecamp.org/news/chrome-devtools",
        "kind": "article",
        "language": "English",
        "why": "Shows how to inspect elements and experiment with styles using browser panels."
      }
    ],
    "syntax": [
      {
        "title": "Fallback declaration and supports condition",
        "language": "css",
        "code": ".box { display: block; display: made-up-layout; }\n@supports (display: grid) { .box { display: grid; } }",
        "parts": [
          {
            "part": "Repeated display",
            "meaning": "An unsupported value is ignored, leaving the earlier valid declaration."
          },
          {
            "part": "@supports",
            "meaning": "Applies an enhancement only when the syntax condition is supported."
          }
        ]
      },
      {
        "title": "Read support and computed values in DevTools",
        "language": "javascript",
        "code": "console.log(CSS.supports(\"display\", \"grid\"));\nconsole.log(CSS.supports(\"display\", \"made-up-layout\"));\nconsole.log(getComputedStyle(document.querySelector(\".box\")).display);",
        "parts": [
          {
            "part": "CSS.supports",
            "meaning": "Tests accepted syntax, not a full layout or accessibility guarantee."
          },
          {
            "part": "getComputedStyle",
            "meaning": "Reads the computed winning value on the selected element."
          }
        ]
      }
    ]
  },
  {
    "topicId": "hc-css-accessibility",
    "summary": "Accessible CSS helps people see, navigate, and understand a page using different tools and settings. Clear focus, readable colors, careful hiding, and reduced motion all support that goal.",
    "syntax": [
      {
        "title": "Visible focus outline",
        "language": "css",
        "code": ".control:focus-visible {\n  outline: 2px solid #005fcc;\n  outline-offset: 2px;\n}",
        "parts": [
          {
            "part": ".control",
            "meaning": "Selects elements assigned the control class."
          },
          {
            "part": ":focus-visible",
            "meaning": "Matches focus when the browser determines a visible focus indicator is appropriate."
          },
          {
            "part": "outline: 2px solid #005fcc",
            "meaning": "Draws a solid blue focus outline; choose a color with sufficient contrast against adjacent backgrounds."
          },
          {
            "part": "outline-offset: 2px",
            "meaning": "Separates the outline from the element border by two CSS pixels."
          }
        ]
      },
      {
        "title": "Visually hidden noninteractive text",
        "language": "css",
        "code": ".visually-hidden {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n  white-space: nowrap; border: 0;\n}",
        "parts": [
          {
            "part": ".visually-hidden",
            "meaning": "Hides noninteractive text visually while keeping it available to assistive technology; reveal focusable content when focused."
          },
          {
            "part": "position: absolute",
            "meaning": "Removes the element from normal flow."
          },
          {
            "part": "width: 1px;\n  height: 1px;",
            "meaning": "Reduces the box to one CSS pixel in each dimension."
          },
          {
            "part": "padding: 0",
            "meaning": "Removes inner spacing."
          },
          {
            "part": "margin: -1px",
            "meaning": "Offsets the tiny box with negative outer spacing."
          },
          {
            "part": "overflow: hidden",
            "meaning": "Clips content extending outside the box."
          },
          {
            "part": "clip-path: inset(50%)",
            "meaning": "Clips the visible region inward from every edge until no area remains."
          },
          {
            "part": "white-space: nowrap; border: 0;",
            "meaning": "Prevents text wrapping and removes the border."
          }
        ]
      }
    ],
    "explanation": [
      {
        "heading": "Keep a visible place marker",
        "points": [
          "Think of a bookmark showing your reading position. Focus is the element receiving keyboard input; visible focus styles show where the next action will happen.",
          "Use real links and buttons so keyboard behavior comes from HTML. Press Tab to move between available controls, and check that every stop has a clear visible marker.",
          "The :focus-visible selector matches focus when the browser judges an indicator appropriate, commonly for keyboard use. Add an outline, a line around the element.",
          "Never remove an outline with outline: none unless you provide an equally clear replacement. Also check that neighboring boxes do not cover or cut off your chosen focus marker."
        ]
      },
      {
        "heading": "Make text easy to distinguish",
        "points": [
          "Contrast is the difference in brightness between text and its background. A contrast ratio measures that difference numerically; choosing two colors that look different does not guarantee enough contrast.",
          "For ordinary text, the common minimum accessibility target is 4.5:1. Large text can use 3:1; large means at least 24 CSS pixels normally, or roughly 18.67 pixels when bold.",
          "A CSS pixel measures styles rather than necessarily one screen dot. Check contrast using the actual text and background colors in every theme.",
          "Do not use color as the only clue to meaning. Keep links underlined or add another clear cue, and describe errors with words instead of changing a border to red alone."
        ]
      },
      {
        "heading": "Hide only the visual part",
        "points": [
          "A screen reader is software that presents page information through speech or other accessible output. Sometimes extra wording should remain available to it while taking almost no visible space.",
          "A visually hidden class uses CSS to move a tiny text box out of normal layout and clip its visible area. This keeps useful words available without showing them in the ordinary design.",
          "Do not use display: none or visibility: hidden for text screen readers still need; these normally remove that content from accessible output. Use those properties when hiding the content from everyone is intended.",
          "The bookmark comparison returns with hidden controls: reveal a focusable link when reached. Otherwise, keep the link visible and hide only extra wording inside it."
        ]
      },
      {
        "heading": "Respect motion preferences",
        "points": [
          "A media query condition controls when CSS applies. The prefers-reduced-motion: reduce condition reports a preference for less movement, often from operating-system settings.",
          "A transition animates a property changing between values over time. Remove optional transitions and decorative movement when that preference matches, while keeping the information and controls available to the user.",
          "The reduced-motion condition does not stop movement by itself; your matching rules must make the change. An easy approach is to enable optional effects only under prefers-reduced-motion: no-preference."
        ]
      }
    ],
    "terms": [
      {
        "term": "focus",
        "meaning": "Focus identifies the element that currently receives keyboard input."
      },
      {
        "term": ":focus-visible",
        "meaning": "This selector matches focus when the browser judges that a visible indicator should be shown."
      },
      {
        "term": "contrast ratio",
        "meaning": "A contrast ratio measures the brightness difference between foreground and background colors."
      },
      {
        "term": "screen reader",
        "meaning": "A screen reader presents page information through speech or other accessible output."
      },
      {
        "term": "visually hidden",
        "meaning": "Visually hidden content is concealed on screen while remaining available to accessible reading tools."
      },
      {
        "term": "prefers-reduced-motion",
        "meaning": "This media feature reports whether a user has requested less movement."
      }
    ],
    "examples": [
      {
        "title": "Mark keyboard focus",
        "environment": "browser",
        "language": "css",
        "html": "<div>\n  <a href=\"#lesson\">Read lesson</a>\n  <p id=\"lesson\">Lesson text</p>\n</div>",
        "code": "a { color: #003366; }\na:focus-visible {\n  outline: 3px solid #003366;\n  outline-offset: 3px;\n}",
        "walkthrough": [
          "Step 1: a makes the underlined link dark blue while keeping its native link behavior.",
          "Step 2: a:focus-visible selects the link when a visible focus indicator is appropriate, such as after Tab navigation.",
          "Step 3: outline draws a 3px dark blue marker so keyboard users can locate the focused link.",
          "Step 4: outline-offset separates the marker from the link's edge by 3px for clarity.",
          "Step 5: The browser shows an underlined dark blue Read lesson link; pressing Tab gives it a 3px outline with a 3px offset."
        ],
        "output": "The link is #003366 and underlined by the browser default. After keyboard focus, it has a 3px solid #003366 outline offset by 3px."
      },
      {
        "title": "Extra link wording with optional movement",
        "environment": "browser",
        "language": "css",
        "html": "<div>\n  <a class=\"download\" href=\"data:text/plain,Lesson\" download=\"lesson.txt\">Download<span class=\"sr-only\"> lesson text file</span></a>\n</div>",
        "code": ".sr-only {\n  position: absolute;\n  width: 1px; height: 1px;\n  padding: 0; margin: -1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n  white-space: nowrap; border: 0;\n}\n.download { display: inline-block; color: #003366; background: white; }\n.download:focus-visible { outline: 3px solid #003366; outline-offset: 3px; }\n@media (prefers-reduced-motion: no-preference) {\n  .download { transition: transform 150ms; }\n  .download:hover { transform: translateY(-2px); }\n}",
        "walkthrough": [
          "Step 1: .sr-only selects just the extra descriptive words to hide visually.",
          "Step 2: absolute positioning removes those words from normal layout so they take no inline space.",
          "Step 3: width and height make their box 1px by 1px as part of the hiding pattern.",
          "Step 4: zero padding and a negative 1px margin keep that box from creating visible spacing.",
          "Step 5: overflow hides content extending beyond the tiny box.",
          "Step 6: clip-path cuts away the remaining visible area without removing the text from accessible output.",
          "Step 7: nowrap prevents wrapping, and border: 0 removes any border from the hidden span.",
          "Step 8: .download creates a movable inline box with dark blue text on white for strong contrast.",
          "Step 9: the focus rule gives keyboard users a visible outline around the link.",
          "Step 10: the media condition enables optional movement only when no reduced-motion preference is reported.",
          "Step 11: transition makes transform changes take 150 milliseconds under that condition.",
          "Step 12: hover moves the link upward 2px when the optional movement is enabled.",
          "Step 13: The browser visibly shows Download, exposes Download lesson text file as the link name, and leaves the link still when reduced motion is requested."
        ],
        "output": "Only Download is visible; its accessible name is Download lesson text file. Text is #003366 on white, about 12.6:1 contrast. With no reduced-motion preference, hover moves it up 2px over 150ms; with reduce, no transform transition or hover movement is applied."
      }
    ],
    "keyPoints": [
      "Keep a visible marker for keyboard focus.",
      "Never remove outlines without a clear replacement.",
      "Target at least 4.5:1 contrast for ordinary text and 3:1 for qualifying large text.",
      "Do not communicate meaning through color alone.",
      "Visually hidden text must remain available to accessible reading tools.",
      "Reduced-motion queries need rules that actually remove or avoid optional movement."
    ],
    "commonMistakes": [
      "Using outline: none without a replacement makes keyboard position difficult to see.",
      "Using display: none for extra spoken link text removes that text from accessible output.",
      "Leaving an invisible link focusable without revealing it creates an unseen keyboard stop.",
      "Assuming a reduced-motion media query automatically stops animations leaves movement unchanged."
    ],
    "links": [
      {
        "title": "Focus",
        "url": "https://web.dev/learn/css/focus",
        "kind": "article",
        "language": "English",
        "why": "Explains keyboard focus and visible focus styling through small browser examples."
      }
    ]
  }
];
