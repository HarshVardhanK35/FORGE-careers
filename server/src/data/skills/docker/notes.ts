// The Docker topic notes (18 topics, in the order of data/roadmap.ts): 14 deep notes and 4 light notes; 39 syntax forms.
// Written with Codex, then checked: every example was run twice and printed exactly the text of its note, every syntax form was parsed and every link was opened.
// A correction is made here, in the data, with no change to the code.

import type { TopicNotes } from "../../content/types";

export const DOCKER_NOTES: TopicNotes[] = [
    {
      "topicId": "dk-containers",
      "summary": "Containers keep your server and its required files together. This reduces differences between development and deployment.",
      "explanation": [
        {
          "heading": "The problem",
          "points": [
            "Your server needs a particular JavaScript runtime and supporting files. Different versions on different computers can change how your code behaves.",
            "Think of packing a lunch box with everything needed for a meal. You carry the same contents wherever you eat.",
            "An image is a read-only package of files and settings. It carries your server code and the software that code needs.",
            "A container is an isolated process, or group of processes, started from an image. A process means a program currently doing work."
          ]
        },
        {
          "heading": "Portability",
          "points": [
            "The same compatible image can run on a laptop, a server, and a pipeline. A pipeline automatically runs checks and delivery steps.",
            "This helps prevent the familiar works-on-my-machine problem. Your server no longer depends on a separately installed runtime on each computer.",
            "The package still needs a compatible operating system and processor type. Packaging does not remove those requirements or supply external settings.",
            "Several containers can start from one image without changing that image. Each gets its own running processes and separate file changes."
          ]
        },
        {
          "heading": "Shared resources",
          "points": [
            "The host is the computer environment running containers. Its kernel is the operating system core that manages processes, memory, and hardware.",
            "Containers share that kernel rather than starting a separate kernel each time. They commonly start within seconds and use relatively little overhead.",
            "Isolation gives a process its own view of files and networking. Resource limits can also restrict how much memory it uses.",
            "A writable layer stores changes belonging to one container. Stopping preserves it, but removing that container discards those changes permanently."
          ]
        },
        {
          "heading": "Virtual machines",
          "points": [
            "A virtual machine runs a full guest operating system, including its own kernel. A hypervisor manages these separate virtual computers.",
            "Starting that complete system usually takes longer and uses more resources. Containers skip that separate operating system startup for each instance.",
            "Containers offer isolation, but their shared kernel usually gives a weaker security boundary than separate virtual machines provide for untrusted programs.",
            "Both approaches can work together on one server. A virtual machine can supply the host environment for several separate containers."
          ]
        },
        {
          "heading": "Tools",
          "points": [
            "Docker Engine is the software service that builds images and manages containers. A service keeps working while it waits for requests.",
            "Docker Desktop bundles local tools and a graphical interface. For Linux containers on Windows or macOS, it manages a Linux environment.",
            "The first helper reads an image name from command text. The second finds two names referring to the same packed lunch box.",
            "Those text helpers reveal shared image choices without starting processes. In real use, each named container keeps its own lifetime and changes."
          ]
        }
      ],
      "terms": [
        {
          "term": "image",
          "meaning": "A read-only package holds program files and startup settings."
        },
        {
          "term": "container",
          "meaning": "An isolated process or group of processes runs from an image."
        },
        {
          "term": "kernel",
          "meaning": "The operating system core manages processes and hardware."
        },
        {
          "term": "hypervisor",
          "meaning": "Software manages virtual machines and their guest operating systems."
        },
        {
          "term": "writable layer",
          "meaning": "A container stores its own file changes in this removable space."
        },
        {
          "term": "pipeline",
          "meaning": "An automated sequence runs checks and delivery steps."
        }
      ],
      "examples": [
        {
          "title": "Find the packed image",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst command = `docker run node:22-alpine`;\n// Supports only docker run followed by one image name.\nconst imageName = (text) => text.trim().split(/ +/)[2];\nassert.equal(imageName(command), 'node:22-alpine');\nconsole.log(imageName(command));",
          "walkthrough": [
            "Step 1: Import a built-in check so an unexpected helper result stops the program.",
            "Step 2: Store a command as text so nothing starts.",
            "Step 3: Limit the helper to this single command shape.",
            "Step 4: Split the words and take the image after docker run.",
            "Step 5: Check that the selected word is the expected image.",
            "Step 6: Print the image that would supply the container files.",
            "Step 7: Output is \"node:22-alpine\"; each newline separates a printed line."
          ],
          "output": "node:22-alpine"
        },
        {
          "title": "Two containers share one image",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst commands = `docker run --name api-one shop-api:1\ndocker run --name api-two shop-api:1`;\n// Supports only docker run --name NAME IMAGE, one command per line.\nfunction readContainers(text) {\n  return text.split('\\n').map((line) => {\n    const words = line.split(' ');\n    return { name: words[3], image: words[4] };\n  });\n}\nconst containers = readContainers(commands);\nassert.equal(containers[0].image, containers[1].image);\nfor (const item of containers) console.log(item.name + \" uses \" + item.image);",
          "walkthrough": [
            "Step 1: Import a built-in check so an unexpected helper result stops the program.",
            "Step 2: Store two commands with distinct container names and the same image.",
            "Step 3: Describe a second named container using the same image. Close the template string.",
            "Step 4: State the exact command shape this helper reads.",
            "Step 5: Define a helper that reads each container request.",
            "Step 6: Read commands in their written order.",
            "Step 7: Split this simple command into separate words.",
            "Step 8: Select the container name and image from their fixed positions.",
            "Step 9: Finish collecting one result for each command.",
            "Step 10: Read both requests into separate records.",
            "Step 11: Check that both records use the same image.",
            "Step 12: Print each distinct container name and its shared image.",
            "Step 13: Output is \"api-one uses shop-api:1\\napi-two uses shop-api:1\"; each newline separates a printed line."
          ],
          "output": "api-one uses shop-api:1\napi-two uses shop-api:1"
        }
      ],
      "keyPoints": [
        "An image supplies files and settings; containers run from it.",
        "Many containers can use one image.",
        "Containers share the host kernel.",
        "Virtual machines run separate guest kernels.",
        "Removing a container discards its writable layer."
      ],
      "commonMistakes": [
        "Treating a container as a complete virtual machine hides the shared kernel.",
        "Saving important data only inside a container risks losing it during removal.",
        "Expecting every image to run on every processor ignores platform requirements."
      ],
      "links": [
        {
          "title": "What is a container?",
          "url": "https://docs.docker.com/learn/content/what-is-a-container/",
          "kind": "article",
          "language": "English",
          "why": "Uses a familiar server example to explain packaging and isolation."
        }
      ]
    },
    {
      "topicId": "dk-images",
      "summary": "Images share saved file changes to reduce repeated work. Names help you find them, while content identifiers select exact results.",
      "syntax": [
        {
          "title": "Shell commands for downloading and listing images",
          "language": "javascript",
          "code": "const pull = `docker pull node:22-alpine`;\nconst list = `docker images`;",
          "parts": [
            {
              "part": "docker pull",
              "meaning": "Download an image and its required layers."
            },
            {
              "part": "node:22-alpine",
              "meaning": "Select the Node 22 Alpine variant."
            },
            {
              "part": "docker images",
              "meaning": "List images available locally."
            }
          ]
        },
        {
          "title": "Shell command with a full image reference",
          "language": "javascript",
          "code": "const command = `docker pull ghcr.io/team/shop-api:1`;\nconsole.log(command);",
          "parts": [
            {
              "part": "ghcr.io",
              "meaning": "Name the registry host."
            },
            {
              "part": "team",
              "meaning": "Name the namespace containing the repository."
            },
            {
              "part": "shop-api",
              "meaning": "Name the repository."
            },
            {
              "part": ":1",
              "meaning": "Select the readable tag named 1."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Layers",
          "points": [
            "A layer records file changes from a build step. Picture transparent sheets stacked together, with each sheet adding something to the picture.",
            "An image combines read-only layers into one file view. Settings such as the default command accompany those layers without necessarily adding files.",
            "A base image supplies the starting files for another image. Two images using identical base layers can share those stored layers locally.",
            "A cache saves earlier build results for possible reuse. Matching inputs let later builds reuse work instead of repeating every installation step."
          ]
        },
        {
          "heading": "Tags",
          "points": [
            "A tag is a readable label attached to an image version or variant. Write a colon between its name and tag.",
            "For example, node:22-alpine selects a particular runtime family and smaller operating system variant. The tag can later point to updated content.",
            "The default tag is latest when you leave the tag out. That word does not promise the newest release or highest version.",
            "A namespace groups repositories under an account or group. A repository holds related image versions under one name, such as team/shop-api."
          ]
        },
        {
          "heading": "Content identifiers",
          "points": [
            "An image ID identifies the local image configuration by content. A digest identifies content such as a distributed image manifest or index.",
            "A manifest lists image components; an index can list platform-specific manifests. Digests commonly begin with sha256: followed by a content-derived value.",
            "Use a digest when you must select exact published content. A moving tag alone cannot guarantee identical downloads at different future times.",
            "A registry stores and serves images. Docker Hub and GitHub Container Registry, reached at ghcr.io, are examples of places holding those packages."
          ]
        },
        {
          "heading": "References",
          "points": [
            "Read registry/namespace/name:tag from left to right. The registry locates storage, while the remaining pieces choose a repository and its readable label.",
            "When the registry is missing, Docker uses Docker Hub at docker.io. A single familiar name such as node uses the library namespace.",
            "Official images include node, mongo, and nginx. They provide maintained starting packages, but you still choose a suitable version and check updates.",
            "The node:22-alpine and node:22-slim variants are smaller than the default family. They contain different system libraries, so test required dependencies carefully."
          ]
        },
        {
          "heading": "Downloads",
          "points": [
            "docker pull downloads the selected image to local storage. Layers already present can be reused, like keeping shared sheets from the earlier picture.",
            "docker images lists local images with names, tags, identifiers, and sizes. Listing them does not start containers or download missing packages automatically.",
            "The small helper adds latest to a simple untagged name. The larger helper separates an explicit registry, namespace, repository, and chosen tag.",
            "These helpers support limited reference forms. Real references also allow digests and registry ports, requiring more careful parsing."
          ]
        }
      ],
      "terms": [
        {
          "term": "layer",
          "meaning": "A saved set of file changes contributes to an image."
        },
        {
          "term": "cache",
          "meaning": "Saved earlier results let a build reuse matching work."
        },
        {
          "term": "tag",
          "meaning": "A readable label points to image content and can move."
        },
        {
          "term": "digest",
          "meaning": "A content-derived identifier selects an exact manifest or other object."
        },
        {
          "term": "registry",
          "meaning": "A server stores images and supplies them for download."
        },
        {
          "term": "namespace",
          "meaning": "A name groups repositories under an account or organization."
        }
      ],
      "examples": [
        {
          "title": "Add the default tag",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst command = `docker pull node`;\n// Supports a bare image name without registry, digest, or options.\nconst reference = (text) => text.trim().split(/ +/)[2] + ':latest';\nassert.equal(reference(command), 'node:latest');\nconsole.log(reference(command));",
          "walkthrough": [
            "Step 1: Import a built-in check so an unexpected helper result stops the program.",
            "Step 2: Store a download command without a tag.",
            "Step 3: Limit this helper to a single bare image name.",
            "Step 4: Read the bare name and append the documented default tag.",
            "Step 5: Check the expanded reference before printing.",
            "Step 6: Print the selected name with its default tag.",
            "Step 7: Output is \"node:latest\"; each newline separates a printed line."
          ],
          "output": "node:latest"
        },
        {
          "title": "Read a full reference",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst command = `docker pull ghcr.io/team/shop-api:1`;\n// Supports HOST/NAMESPACE/NAME:TAG with no ports, digests, or nested namespaces.\nfunction readReference(text) {\n  const reference = text.trim().split(/ +/)[2];\n  const [registry, namespace, taggedName] = reference.split('/');\n  const [name, tag] = taggedName.split(':');\n  return { registry, namespace, name, tag };\n}\nconst result = readReference(command);\nassert.equal(result.tag, '1');\nfor (const [key, value] of Object.entries(result)) console.log(key + \"=\" + value);",
          "walkthrough": [
            "Step 1: Import a built-in check so an unexpected helper result stops the program.",
            "Step 2: Store an explicitly tagged reference in a command string.",
            "Step 3: State the supported reference form before parsing.",
            "Step 4: Define a helper for this explicit command form.",
            "Step 5: Take the image reference after the command words.",
            "Step 6: Separate the storage host, group, and tagged repository.",
            "Step 7: Separate the repository name from its tag.",
            "Step 8: Return the four named pieces for inspection.",
            "Step 9: Read the command text into named pieces.",
            "Step 10: Check that the explicit tag was preserved.",
            "Step 11: Print all four pieces in their written object order.",
            "Step 12: Output is \"registry=ghcr.io\\nnamespace=team\\nname=shop-api\\ntag=1\"; each newline separates a printed line."
          ],
          "output": "registry=ghcr.io\nnamespace=team\nname=shop-api\ntag=1"
        }
      ],
      "keyPoints": [
        "Layers can be shared between images.",
        "Tags can move to different content.",
        "latest is a default label.",
        "Digests select exact published content.",
        "pull downloads images; images lists local images."
      ],
      "commonMistakes": [
        "Assuming latest means newest can select an unexpected release.",
        "Treating a local image ID as an interchangeable registry digest confuses different content objects.",
        "Choosing a smaller variant without testing system dependencies can break startup."
      ],
      "links": [
        {
          "title": "docker image tag",
          "url": "https://docs.docker.com/reference/cli/docker/image/tag/",
          "kind": "article",
          "language": "English",
          "why": "Breaks complete image names into clearly named pieces."
        }
      ]
    },
    {
      "topicId": "dk-run",
      "summary": "Container commands start, inspect, and remove running work. Knowing each command helps you separate program failures from container lifecycle choices.",
      "syntax": [
        {
          "title": "Shell commands for starting containers",
          "language": "javascript",
          "code": "const server = `docker run -d --name api -p 8080:5000 -e NODE_ENV=production shop-api`;\nconst terminal = `docker run --rm -it node:22-alpine sh`;",
          "parts": [
            {
              "part": "docker run",
              "meaning": "Create and start a new container from an image."
            },
            {
              "part": "-d",
              "meaning": "Run in the background."
            },
            {
              "part": "--name api",
              "meaning": "Assign the unique container name api."
            },
            {
              "part": "-p 8080:5000",
              "meaning": "Forward host port 8080 to container port 5000."
            },
            {
              "part": "-e NODE_ENV=production",
              "meaning": "Supply a setting to the process."
            },
            {
              "part": "--rm",
              "meaning": "Remove the container automatically after it exits."
            },
            {
              "part": "-it",
              "meaning": "Keep input open and allocate an interactive terminal."
            }
          ]
        },
        {
          "title": "Shell commands for inspection and cleanup",
          "language": "javascript",
          "code": "const running = `docker ps`;\nconst all = `docker ps -a`;\nconst logs = `docker logs api`;\nconst shell = `docker exec -it api sh`;\nconst stop = `docker stop api`;\nconst kill = `docker kill api`;\nconst remove = `docker rm api`;\nconst force = `docker rm -f api`;\nconst images = `docker images`;\nconst removeImage = `docker rmi shop-api`;",
          "parts": [
            {
              "part": "docker ps",
              "meaning": "List running containers."
            },
            {
              "part": "docker ps -a",
              "meaning": "Include stopped containers."
            },
            {
              "part": "docker logs api",
              "meaning": "Read output captured from the main process."
            },
            {
              "part": "docker exec -it api sh",
              "meaning": "Start an interactive shell inside a running container."
            },
            {
              "part": "docker stop api",
              "meaning": "Request shutdown and allow a grace period."
            },
            {
              "part": "docker kill api",
              "meaning": "Send the immediate kill signal by default."
            },
            {
              "part": "docker rm api",
              "meaning": "Remove a stopped container."
            },
            {
              "part": "docker rm -f api",
              "meaning": "Kill and remove a running container."
            },
            {
              "part": "docker images",
              "meaning": "List local images."
            },
            {
              "part": "docker rmi shop-api",
              "meaning": "Remove the local image reference when permitted."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Startup",
          "points": [
            "Think of a container as a shift at a workshop. The shift lasts while its main process keeps doing its assigned work.",
            "docker run image creates and starts a new container. With the default pull policy, it first downloads the image if missing locally.",
            "A pull policy controls when downloading happens. By default, a locally available image is used without checking whether its remote tag changed.",
            "The main process is the initial program running inside the container. When that process ends, the container stops, even after background startup."
          ]
        },
        {
          "heading": "Options",
          "points": [
            "Detached means running in the background; -d enables it. --name gives a container a recognizable name that other commands can refer to.",
            "Two existing containers cannot share one name, including stopped containers. Remove the earlier container or choose a different name before creating another.",
            "A port is a numbered network endpoint. -p 8080:5000 publishes container port 5000 through host port 8080 for incoming connections.",
            "An environment variable is a named process setting; -e supplies one. --rm removes the container after exit; -it supplies an interactive terminal."
          ]
        },
        {
          "heading": "Inspection",
          "points": [
            "docker ps lists running containers, while docker ps -a includes stopped ones. Check the second list when a newly started server disappears immediately.",
            "docker logs reads captured standard output and standard error. These are the normal text streams where console.log and error messages usually appear.",
            "docker exec starts another command inside a running container. docker exec -it api sh opens a shell if that image includes sh.",
            "A shell reads commands you type. Starting this extra shell does not replace the main process or restart an already stopped container."
          ]
        },
        {
          "heading": "Cleanup",
          "points": [
            "A signal is a message sent to a process. docker stop sends the configured stop signal, normally SIGTERM, requesting an orderly shutdown.",
            "It then waits before sending SIGKILL if needed. Linux containers normally get ten seconds; Windows containers get thirty unless configured otherwise.",
            "docker kill sends SIGKILL immediately by default, without that grace period. docker rm removes a stopped container; -f kills and removes running ones.",
            "docker images lists images, and docker rmi removes local image references when permitted. Removing a container does not automatically remove its source image."
          ]
        },
        {
          "heading": "Examples",
          "points": [
            "The small helper reads a basic published port pair. Host and container numbers have separate jobs, even when their values happen to match.",
            "The larger helper extracts a name and environment setting from one command. It also reports whether the container would run in the background.",
            "These strings describe workshop shifts without starting work. The helpers read only the shown options and open no network endpoints.",
            "Inspect logs and exit state when a server stops. Keeping a terminal open cannot repair a failed main process."
          ]
        }
      ],
      "terms": [
        {
          "term": "pull policy",
          "meaning": "A startup rule decides when an image is downloaded."
        },
        {
          "term": "detached",
          "meaning": "A container runs in the background without attaching your terminal."
        },
        {
          "term": "port",
          "meaning": "A number identifies a network endpoint."
        },
        {
          "term": "environment variable",
          "meaning": "A named setting is passed to a process."
        },
        {
          "term": "signal",
          "meaning": "A system message asks or forces a process to act."
        },
        {
          "term": "shell",
          "meaning": "A program reads and runs typed commands."
        }
      ],
      "examples": [
        {
          "title": "Read a published port pair",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst command = `docker run -p 8080:5000 shop-api`;\n// Supports exactly one -p HOST_PORT:CONTAINER_PORT pair without an address or protocol.\nconst ports = (text) => text.split(' ')[3].split(':').map(Number);\nassert.deepEqual(ports(command), [8080, 5000]);\nconsole.log(\"host=\" + ports(command)[0] + \" container=\" + ports(command)[1]);",
          "walkthrough": [
            "Step 1: Import a built-in check so an unexpected helper result stops the program.",
            "Step 2: Store the port publishing request as text.",
            "Step 3: Limit parsing to two explicit port numbers.",
            "Step 4: Read the mapping and convert each side to a number.",
            "Step 5: Check the host-first order required by the command.",
            "Step 6: Print the two endpoints without opening them.",
            "Step 7: Output is \"host=8080 container=5000\"; each newline separates a printed line."
          ],
          "output": "host=8080 container=5000"
        },
        {
          "title": "Inspect server startup choices",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst command = `docker run -d --name api -e NODE_ENV=production shop-api`;\n// Supports unquoted space-separated words and the shown -d, --name, and -e options.\nfunction choices(text) {\n  const words = text.trim().split(/ +/);\n  const name = words[words.indexOf(\"--name\") + 1];\n  const setting = words[words.indexOf(\"-e\") + 1];\n  return { name, setting, detached: words.includes(\"-d\") };\n}\nconst result = choices(command);\nassert.equal(result.detached, true);\nconsole.log(\"name=\" + result.name);\nconsole.log(result.setting);\nconsole.log(\"detached=\" + result.detached);",
          "walkthrough": [
            "Step 1: Import a built-in check so an unexpected helper result stops the program.",
            "Step 2: Store a background server request with a name and setting.",
            "Step 3: Restrict the helper to this simple command format.",
            "Step 4: Define a helper that reads the supported startup choices.",
            "Step 5: Separate the command words without interpreting shell quoting.",
            "Step 6: Take the word following the name option.",
            "Step 7: Take the single setting following the environment option.",
            "Step 8: Return the name, setting, and background choice.",
            "Step 9: Read the startup choices from the text.",
            "Step 10: Check that background startup was requested.",
            "Step 11: Print the requested container name.",
            "Step 12: Print the supplied process setting.",
            "Step 13: Print whether the background option was present.",
            "Step 14: Output is \"name=api\\nNODE_ENV=production\\ndetached=true\"; each newline separates a printed line."
          ],
          "output": "name=api\nNODE_ENV=production\ndetached=true"
        }
      ],
      "keyPoints": [
        "run creates and starts a new container.",
        "The main process ending stops its container.",
        "ps -a includes stopped containers.",
        "exec requires a running container.",
        "stop allows shutdown time; kill defaults to immediate termination.",
        "rm removes containers; rmi removes image references."
      ],
      "commonMistakes": [
        "Reusing a name held by a stopped container causes a name conflict.",
        "Reversing host and container port numbers forwards traffic to the wrong place.",
        "Expecting -d to keep a finished process alive misunderstands container lifetime."
      ],
      "links": [
        {
          "title": "Running containers",
          "url": "https://docs.docker.com/engine/containers/run/",
          "kind": "article",
          "language": "English",
          "why": "Explains startup options and process behavior with concrete command forms."
        }
      ]
    },
    {
      "topicId": "dk-dockerfile",
      "summary": "A Dockerfile records repeatable steps for building an image. Build instructions prepare files, while startup settings decide what later containers run.",
      "syntax": [
        {
          "title": "Dockerfile instructions stored as JavaScript text",
          "language": "javascript",
          "code": "const dockerfile = `FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nENV NODE_ENV=production\nEXPOSE 5000\nCMD [\"node\", \"index.js\"]`;",
          "parts": [
            {
              "part": "FROM node:22-alpine",
              "meaning": "Choose the starting image."
            },
            {
              "part": "WORKDIR /app",
              "meaning": "Set the working folder for following instructions and startup."
            },
            {
              "part": "COPY package*.json ./",
              "meaning": "Copy matching package files into the working folder."
            },
            {
              "part": "RUN npm ci",
              "meaning": "Install dependencies during the build."
            },
            {
              "part": "COPY . .",
              "meaning": "Copy available context files into the working folder."
            },
            {
              "part": "ENV NODE_ENV=production",
              "meaning": "Save a default environment setting."
            },
            {
              "part": "EXPOSE 5000",
              "meaning": "Document the intended container port."
            },
            {
              "part": "CMD [\"node\", \"index.js\"]",
              "meaning": "Set the default startup command."
            }
          ]
        },
        {
          "title": "Shell command for building an image",
          "language": "javascript",
          "code": "const command = `docker build -t shop-api:1 .`;\nconsole.log(command);",
          "parts": [
            {
              "part": "docker build",
              "meaning": "Build an image using Dockerfile instructions."
            },
            {
              "part": "-t shop-api:1",
              "meaning": "Give the result a readable name and tag."
            },
            {
              "part": ".",
              "meaning": "Use the current directory as the build context."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Recipe",
          "points": [
            "A Dockerfile is a text recipe for building an image. Like a recipe, its order matters.",
            "Each instruction names an action and its inputs. Docker reads them in order, preparing files and recording settings.",
            "A line beginning with # is a comment. It explains a choice without performing work.",
            "A build context is the set of files available to a build. For a directory context, COPY selects source files from that directory."
          ]
        },
        {
          "heading": "Starting point",
          "points": [
            "docker build -t shop-api:1 . builds and names the result. The dot selects your current directory as the context containing available source files.",
            "FROM selects the base image that supplies starting files and settings. Put it before instructions that need a working image to build upon.",
            "WORKDIR sets the working folder for following instructions and container startup. Docker creates that folder if it does not exist already inside the image.",
            "An absolute path begins with /. A relative WORKDIR is joined to the previous working folder, so WORKDIR api after /app becomes /app/api."
          ]
        },
        {
          "heading": "Files",
          "points": [
            "COPY source destination brings files from the context into the image. A relative destination is resolved from the current WORKDIR inside that image.",
            "COPY . . takes available files from the context root. It puts them into the current working folder rather than your host root.",
            "RUN executes a command during build time, the period when the image is assembled. Its resulting file changes become available to later instructions.",
            "RUN, COPY, and ADD are the usual file-changing instructions. ADD can copy files and has extra features; use COPY for simple local copies."
          ]
        },
        {
          "heading": "Startup",
          "points": [
            "CMD records the default command for run time, when a container starts. Building an image does not execute that default server command immediately.",
            "The JSON array form names a program and its arguments separately. CMD [\"node\", \"index.js\"] asks the runtime to execute that script with node.",
            "ENV records an environment variable for later build steps and containers. EXPOSE documents an intended port, but does not publish it to the host.",
            "Distinguish saved file changes from settings such as CMD and ENV. WORKDIR also creates missing directories, so claiming every other instruction is settings-only oversimplifies."
          ]
        },
        {
          "heading": "Examples",
          "points": [
            "The first helper lists instruction names from a tiny recipe. It ignores blank lines and comments, showing the same written order Docker follows.",
            "The second helper follows absolute and relative working folders. It uses Linux path rules even when you run the JavaScript on another operating system.",
            "The recipe comparison matters because each folder choice affects later steps. A misplaced WORKDIR can make a correct filename point to nothing useful.",
            "Separate building from startup. Installing packages prepares the image; starting the server belongs to the container."
          ]
        }
      ],
      "terms": [
        {
          "term": "Dockerfile",
          "meaning": "A text recipe describes how to build an image."
        },
        {
          "term": "build context",
          "meaning": "Files available to a build form its source context."
        },
        {
          "term": "build time",
          "meaning": "The image is assembled during this period."
        },
        {
          "term": "run time",
          "meaning": "A container executes its program during this period."
        },
        {
          "term": "absolute path",
          "meaning": "A path beginning at the filesystem root names a location directly."
        },
        {
          "term": "relative path",
          "meaning": "A path is resolved from the current working folder."
        }
      ],
      "examples": [
        {
          "title": "Read a tiny recipe",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst dockerfile = `# Start here\nFROM node:22-alpine\nCMD [\"node\", \"index.js\"]`;\n// Supports simple one-line instructions with a space before their arguments.\nconst instructions = (text) => text.split('\\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('#')).map((line) => line.slice(0, line.indexOf(' ')).toUpperCase());\nassert.deepEqual(instructions(dockerfile), ['FROM', 'CMD']);\nconsole.log(instructions(dockerfile).join(' -> '));",
          "walkthrough": [
            "Step 1: Import a built-in check so an unexpected helper result stops the program.",
            "Step 2: Store a tiny recipe with a comment and two instructions.",
            "Step 3: Choose the Node 22 Alpine base to supply the runtime.",
            "Step 4: Record Node and index.js as the startup default. Close the template string.",
            "Step 5: State that continuations and advanced Dockerfile syntax are excluded.",
            "Step 6: Discard comments and blanks, then collect each instruction name in order.",
            "Step 7: Check the two instruction names and their sequence.",
            "Step 8: Print the recipe sequence without building an image.",
            "Step 9: Output is \"FROM -> CMD\"; each newline separates a printed line."
          ],
          "output": "FROM -> CMD"
        },
        {
          "title": "Follow working folders",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nimport { posix } from 'node:path';\nconst dockerfile = `FROM node:22-alpine\nWORKDIR /app\nWORKDIR api\nCMD [\"node\", \"index.js\"]`;\n// Supports literal WORKDIR paths without variables, quoting, or spaces.\nfunction folders(text) {\n  let current = '/';\n  const result = [];\n  for (const line of text.split('\\n')) {\n    if (!line.startsWith('WORKDIR ')) continue;\n    const next = line.slice(8);\n    current = next.startsWith('/') ? posix.normalize(next) : posix.join(current, next);\n    result.push(current);\n  }\n  return result;\n}\nassert.deepEqual(folders(dockerfile), ['/app', '/app/api']);\nconsole.log(folders(dockerfile).join('\\n'));",
          "walkthrough": [
            "Step 1: Import a built-in check so an unexpected helper result stops the program.",
            "Step 2: Import Linux-style path handling so host path rules cannot change the result.",
            "Step 3: Store a recipe containing absolute and relative working folders.",
            "Step 4: Set /app as the working folder for later relative paths.",
            "Step 5: Extend the previous working folder to /app/api.",
            "Step 6: Record Node and index.js as the startup default. Close the template string.",
            "Step 7: Limit the helper to plain working-folder paths.",
            "Step 8: Define a helper that follows explicit working-folder changes.",
            "Step 9: Start at the root before reading the explicit absolute folder.",
            "Step 10: Collect folder choices in order.",
            "Step 11: Read each recipe line once.",
            "Step 12: Skip instructions that do not set a working folder.",
            "Step 13: Read the path after the instruction and space.",
            "Step 14: Use an absolute path directly or join a relative path to the previous folder.",
            "Step 15: Save the resulting folder for this instruction.",
            "Step 16: Return all resolved folders.",
            "Step 17: Check both resolved paths against the documented relative-path rule.",
            "Step 18: Print each working folder in recipe order.",
            "Step 19: Output is \"/app\\n/app/api\"; each newline separates a printed line."
          ],
          "output": "/app\n/app/api"
        }
      ],
      "keyPoints": [
        "FROM selects starting files and settings.",
        "The build command dot selects the current directory context.",
        "WORKDIR affects later instructions and startup.",
        "COPY uses context sources and image destinations.",
        "RUN executes during building; CMD supplies a startup default.",
        "EXPOSE documents a port without publishing it."
      ],
      "commonMistakes": [
        "Using RUN node index.js tries to start a lasting server during the build.",
        "Expecting EXPOSE alone to make a server reachable ignores port publishing.",
        "Using relative WORKDIR paths without checking the previous folder can copy files into an unexpected place."
      ],
      "links": [
        {
          "title": "Write your first Dockerfile",
          "url": "https://docs.docker.com/learn/content/write-your-first-dockerfile/",
          "kind": "article",
          "language": "English",
          "why": "Walks through familiar server files and the core instructions."
        }
      ]
    },
    {
      "topicId": "dk-node-image",
      "summary": "A Node server image installs dependencies before copying frequently changed source files. This keeps builds reusable and gives the server a clear startup command.",
      "syntax": [
        {
          "title": "Dockerfile for a Node server stored as JavaScript text",
          "language": "javascript",
          "code": "const dockerfile = `FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nENV NODE_ENV=production\nUSER node\nEXPOSE 5000\nCMD [\"node\", \"index.js\"]`;",
          "parts": [
            {
              "part": "FROM node:22-alpine",
              "meaning": "Start with the Node 22 Alpine variant."
            },
            {
              "part": "COPY package*.json ./",
              "meaning": "Copy the package manifest and lock file before source files."
            },
            {
              "part": "RUN npm ci --omit=dev",
              "meaning": "Install locked production dependencies during building."
            },
            {
              "part": "USER node",
              "meaning": "Use the existing node account for following instructions and startup."
            },
            {
              "part": "ENV NODE_ENV=production",
              "meaning": "Set a production-mode environment default."
            },
            {
              "part": "EXPOSE 5000",
              "meaning": "Document the port used by this server."
            },
            {
              "part": "CMD [\"node\", \"index.js\"]",
              "meaning": "Start the server with Node."
            }
          ]
        },
        {
          "title": "Dockerignore content stored as JavaScript text",
          "language": "javascript",
          "code": "const dockerignore = `node_modules\n.env`;",
          "parts": [
            {
              "part": "node_modules",
              "meaning": "Exclude local installed dependencies from the context."
            },
            {
              "part": ".env",
              "meaning": "Exclude this environment settings file from the context."
            }
          ]
        },
        {
          "title": "Shell commands to build and run the server",
          "language": "javascript",
          "code": "const build = `docker build -t shop-api .`;\nconst run = `docker run -p 5000:5000 shop-api`;",
          "parts": [
            {
              "part": "docker build -t shop-api .",
              "meaning": "Build from the current directory and name the result shop-api."
            },
            {
              "part": "-p 5000:5000",
              "meaning": "Forward host port 5000 to container port 5000."
            },
            {
              "part": "shop-api",
              "meaning": "Select the built image, using its default latest tag."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Packing",
          "points": [
            "Pack a lunch box with stable supplies first, fresh food second. Separate dependencies from frequently edited server files similarly.",
            "Start with FROM node:22-alpine and WORKDIR /app. This gives an Express server a runtime and working folder.",
            "Copy package*.json before source. This includes package.json and package-lock.json when both exist in the build context.",
            "A lock file records dependency versions and resolved packages. Commit package-lock.json beside package.json to preserve that plan."
          ]
        },
        {
          "heading": "Dependencies",
          "points": [
            "RUN npm ci --omit=dev installs the locked dependency tree during building. It requires a lock file and fails when manifest requirements disagree.",
            "npm ci does not update the manifest or lock file. npm install may change the lock file while resolving or updating dependency choices.",
            "Development dependencies are packages listed under devDependencies for tasks such as testing. --omit=dev leaves them out of the installed files on disk.",
            "Packages needed by the running server belong in dependencies. If building requires development tools, use a separate build step before producing the runtime package."
          ]
        },
        {
          "heading": "Reuse",
          "points": [
            "The dependency installation can reuse a cached result when its preceding inputs stay unchanged. Editing only index.js then avoids repeating that earlier installation.",
            "COPY . . follows installation and brings in server source. Changing package.json or package-lock.json affects the earlier copy, so installation must run again.",
            "A .dockerignore file lists context paths to leave out before building. Exclude node_modules so local dependencies do not overwrite packages installed inside the image.",
            "Exclude .env as well because it often holds private settings. Supply deployment settings when starting the container rather than baking that file into it."
          ]
        },
        {
          "heading": "Startup",
          "points": [
            "ENV NODE_ENV=production supplies a production setting that many server libraries recognize. It does not replace reviewing your dependency choices or configuring the server.",
            "The official node image includes an account named node. USER node selects it instead of root, the account with broad system permissions.",
            "Give that account access to files and folders the server must write. Copied source may remain root-owned when read access is sufficient for startup.",
            "EXPOSE 5000 documents the server port; CMD [\"node\", \"index.js\"] supplies startup. Ensure index.js exists in /app and can read its required files."
          ]
        },
        {
          "heading": "Deployment",
          "points": [
            "docker build -t shop-api . creates the package. docker run -p 5000:5000 shop-api publishes its container port through the same numbered host port.",
            "The server must actually listen on container port 5000. Listening on 0.0.0.0 lets published connections reach it through the container network interface.",
            "The first helper reads the direct JSON startup command. The second checks that package copying and installation precede source copying in the recipe.",
            "That follows the lunch box comparison: stable supplies stay reusable. The helper checks order without reproducing actual cache decisions."
          ]
        }
      ],
      "terms": [
        {
          "term": "lock file",
          "meaning": "A file records the dependency versions and resolved packages used for installation."
        },
        {
          "term": "development dependency",
          "meaning": "A package under devDependencies supports development tasks rather than required runtime work."
        },
        {
          "term": ".dockerignore",
          "meaning": "A file lists paths excluded from the build context."
        },
        {
          "term": "root",
          "meaning": "The privileged account can access and change most system resources."
        }
      ],
      "examples": [
        {
          "title": "Read the server startup default",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst dockerfile = `FROM node:22-alpine\nCMD [\"node\", \"index.js\"]`;\n// Supports one single-line CMD in JSON array form; reports CMD, not inherited ENTRYPOINT behavior.\nconst startup = (text) => JSON.parse(text.split('\\n').find((line) => line.startsWith('CMD ')).slice(4));\nassert.deepEqual(startup(dockerfile), ['node', 'index.js']);\nconsole.log(startup(dockerfile).join(' '));",
          "walkthrough": [
            "Step 1: Import a built-in check so an unexpected helper result stops the program.",
            "Step 2: Store a short Node recipe with a direct JSON startup default.",
            "Step 3: Record Node and index.js as the startup default. Close the template string.",
            "Step 4: Limit the helper to reading the explicit default arguments.",
            "Step 5: Find CMD and parse its program and argument as JSON.",
            "Step 6: Check that the recipe selects Node and the server file.",
            "Step 7: Print the explicit startup default as readable words.",
            "Step 8: Output is \"node index.js\"; each newline separates a printed line."
          ],
          "output": "node index.js"
        },
        {
          "title": "Check dependency-first recipe order",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst dockerfile = `FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nENV NODE_ENV=production\nUSER node\nEXPOSE 5000\nCMD [\"node\", \"index.js\"]`;\n// Supports this exact single-stage recipe; checks order only, not cache reuse or file existence.\nfunction dependencyFirst(text) {\n  const lines = text.split('\\n');\n  const packages = lines.indexOf('COPY package*.json ./');\n  const install = lines.indexOf('RUN npm ci --omit=dev');\n  const source = lines.indexOf('COPY . .');\n  return packages >= 0 && install > packages && source > install;\n}\nassert.equal(dependencyFirst(dockerfile), true);\nconsole.log(\"dependency-first=\" + dependencyFirst(dockerfile));",
          "walkthrough": [
            "Step 1: Import a built-in check so an unexpected helper result stops the program.",
            "Step 2: Store the complete server recipe as one JavaScript string.",
            "Step 3: Set /app as the working folder for later relative paths.",
            "Step 4: Copy package files before source so installation depends on stable inputs.",
            "Step 5: Install locked dependencies and omit installed development dependencies.",
            "Step 6: Copy available source files after installing dependencies.",
            "Step 7: Save the production environment setting for startup.",
            "Step 8: Select the existing node account to reduce process permissions.",
            "Step 9: Document container port 5000 without publishing it.",
            "Step 10: Record Node and index.js as the startup default. Close the template string.",
            "Step 11: Declare the narrow purpose of the order check.",
            "Step 12: Define a helper that checks the three relevant recipe positions.",
            "Step 13: Split the recipe into its written instructions.",
            "Step 14: Find the package manifest and lock-file copy.",
            "Step 15: Find the production dependency installation.",
            "Step 16: Find the broader source-file copy.",
            "Step 17: Require all three instructions to exist in dependency-first order.",
            "Step 18: Check that the recipe separates dependencies from later source copying.",
            "Step 19: Print the result of the order check.",
            "Step 20: Output is \"dependency-first=true\"; each newline separates a printed line."
          ],
          "output": "dependency-first=true"
        }
      ],
      "keyPoints": [
        "Copy package files before installing dependencies.",
        "npm ci requires a matching lock file.",
        "--omit=dev skips installed development dependencies.",
        "Exclude node_modules and .env through .dockerignore.",
        "USER node reduces process permissions.",
        "The published container port must match the server listener."
      ],
      "commonMistakes": [
        "Copying local node_modules over container dependencies can introduce incompatible files.",
        "Leaving out package-lock.json makes npm ci fail.",
        "Publishing port 5000 while the server listens on 3000 sends connections to the wrong endpoint.",
        "Switching to USER node without writable data directories can cause permission errors."
      ],
      "links": [
        {
          "title": "Write your first Dockerfile",
          "url": "https://docs.docker.com/learn/content/write-your-first-dockerfile/",
          "kind": "article",
          "language": "English",
          "why": "Connects Node dependency installation, ignored files, and startup settings."
        }
      ]
    },
    {
      "topicId": "dk-cache",
      "summary": "Build cache saves earlier build work so repeated builds finish sooner. Instruction order and ignored files decide how much work stays reusable.",
      "syntax": [
        {
          "title": "Dockerfile: keep dependency work before source changes",
          "language": "javascript",
          "code": "const dockerfile = 'FROM node:22\\nWORKDIR /app\\nCOPY package.json package-lock.json ./\\nRUN npm ci\\nCOPY . .';\nvoid dockerfile;",
          "parts": [
            {
              "part": "COPY package.json package-lock.json ./",
              "meaning": "Copies the dependency list and lockfile before source files."
            },
            {
              "part": "RUN npm ci",
              "meaning": "Installs the exact dependency versions recorded in the lockfile."
            },
            {
              "part": "COPY . .",
              "meaning": "Copies the remaining included context into the working directory."
            }
          ]
        },
        {
          "title": ".dockerignore: leave unwanted files outside the build",
          "language": "javascript",
          "code": "const ignore = 'node_modules\\n.git\\n.env\\n*.log\\n**/logs\\ndist\\n!keep.log';\nvoid ignore;",
          "parts": [
            {
              "part": "node_modules",
              "meaning": "Excludes the locally installed dependency folder."
            },
            {
              "part": "*.log",
              "meaning": "Excludes matching log files at the context root."
            },
            {
              "part": "**/logs",
              "meaning": "Excludes logs folders at any depth."
            },
            {
              "part": "!keep.log",
              "meaning": "Includes keep.log again because this exception comes last."
            }
          ]
        },
        {
          "title": "Shell command: rebuild without instruction cache",
          "language": "javascript",
          "code": "const command = 'docker build --no-cache -t api .';\nvoid command;",
          "parts": [
            {
              "part": "--no-cache",
              "meaning": "Prevents reuse of cached instruction results for this build."
            },
            {
              "part": ".",
              "meaning": "Uses the current folder as the build context."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Reuse finished work",
          "points": [
            "Think of packing lunch from prepared ingredients: keep yesterday’s unchanged preparation and redo only the changed parts. Repeating every preparation step wastes time, especially when only one ingredient in the final meal has changed.",
            "An image is a read-only package containing program files and settings. A Dockerfile is the written recipe Docker follows to build that package.",
            "A layer is a saved set of file changes; build cache means saved results Docker can reuse. File-changing instructions produce layers; others record settings.",
            "Docker checks instructions in order against saved results and their inputs. Reuse needs matching instruction text, matching relevant inputs, and unchanged earlier work."
          ]
        },
        {
          "heading": "Find the first change",
          "points": [
            "COPY copies files into the image; ADD can also unpack archives or fetch remote files. Local copied contents and relevant file details affect reuse.",
            "Permissions are file details that can affect the check; modification time alone does not. Merely touching an unchanged file therefore need not rebuild its copy.",
            "In a simple chain, the first changed instruction runs again, followed by later instructions. Unchanged steps before that point can still use saved work.",
            "The first helper compares simple file-copy recipes and their supplied contents. Like the prepared lunch, an unchanged early step stays reusable after later changes."
          ]
        },
        {
          "heading": "Put stable work first",
          "points": [
            "A base image is the starting package selected by FROM. Put this choice first, followed by dependency installation, then frequently edited source files.",
            "Dependencies are packages your program needs; package.json lists them and package-lock.json records exact versions. Copy both before running npm ci to install them.",
            "Copy source files afterward with COPY . . so editing a route does not reinstall unchanged dependencies. The second helper identifies this dependency boundary.",
            "If the lockfile changes, reinstalling packages is expected and correct. Fast builds should skip unchanged work while still rebuilding everything affected by new inputs."
          ]
        },
        {
          "heading": "Keep related commands together",
          "points": [
            "RUN executes a command during the build. Its unchanged text can reuse saved work even when a website would now return different downloaded contents.",
            "Join related commands with &&, which starts the second command only after the first succeeds. This also keeps their results within one instruction.",
            "Use RUN apt-get update && apt-get install -y curl on a suitable base. The package list refresh and installation then share one cache decision.",
            "Changing RUN text rebuilds that instruction and its following chain. --no-cache disables instruction reuse, but --pull is separately needed to check for newer base images."
          ]
        },
        {
          "heading": "Choose the files Docker sees",
          "points": [
            "Build context means the files available to a build; here it is the folder selected by the command’s final dot. COPY reads from that context.",
            "A .dockerignore file lists paths to leave out before context files reach the builder. Exclude node_modules, .git, .env, logs, and dist when unnecessary.",
            "Smaller contexts avoid moving unwanted files and prevent irrelevant copied changes from breaking reuse. An ignored file cannot be copied, so keep required inputs available.",
            "A name matches that path; a folder pattern excludes its contents too. A single * matches characters within one path component; ** crosses any folder depth."
          ]
        },
        {
          "heading": "Handle exceptions and noisy files",
          "points": [
            "A pattern beginning with ! includes a matching path again. Docker reads patterns in order, and the final matching rule decides whether that path stays excluded.",
            "For example, *.log followed by !keep.log excludes root logs except keep.log. Use **/*.log when log files may appear inside any number of nested folders.",
            "A frequently changing build.log breaks reuse when COPY . . includes it. The third helper shows why excluding that changing input protects unchanged source work on every later build.",
            "Keep the ignore file at the context root and review it with the recipe. Exclude generated output only when the build recreates it from included source and package files, without needing existing output."
          ]
        }
      ],
      "terms": [
        {
          "term": "image",
          "meaning": "A read-only package contains program files and settings."
        },
        {
          "term": "Dockerfile",
          "meaning": "A text recipe tells Docker how to build an image."
        },
        {
          "term": "layer",
          "meaning": "A layer saves a set of file changes."
        },
        {
          "term": "build cache",
          "meaning": "Saved build results let Docker skip unchanged work."
        },
        {
          "term": "build context",
          "meaning": "The build context contains files available to the builder."
        },
        {
          "term": ".dockerignore",
          "meaning": "This file lists paths to exclude from the build context."
        }
      ],
      "examples": [
        {
          "title": "Reuse a matching copy",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst dockerfile = `COPY index.js /app/index.js`;\n// Supports one exact COPY path and supplied file contents only.\nconst reusable = (text, before, after) => text.startsWith('COPY ') && before === after;\nconst result = reusable(dockerfile, 'hello', 'hello');\nassert.equal(result, true);\nconsole.log(result ? 'reuse COPY' : 'rebuild COPY');",
          "walkthrough": [
            "Step 1: Import the built-in assertion helper to check the predicted result.",
            "Step 2: Store one file-copy instruction as recipe text.",
            "Step 3: Limit the helper to this small content-only comparison.",
            "Step 4: Reuse this unchanged instruction only when the supplied file contents match.",
            "Step 5: Compare equal contents for the same recipe.",
            "Step 6: Confirm that identical inputs stay reusable.",
            "Step 7: Print the decision without building an image.",
            "Step 8: The output is \"reuse COPY\"."
          ],
          "output": "reuse COPY"
        },
        {
          "title": "Find the dependency boundary",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst dockerfile = `COPY package.json package-lock.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build`;\n// Supports this linear recipe with one broad COPY and a source-only change.\nconst decisions = (text) => { const lines = text.split('\\n'); const first = lines.indexOf('COPY . .'); return lines.map((line, i) => `${i < first ? 'reuse' : 'rebuild'} ${line}`); };\nconst result = decisions(dockerfile);\nassert.equal(result[1], 'reuse RUN npm ci');\nconsole.log(result.join('\\n'));",
          "walkthrough": [
            "Step 1: Import assertions to check the instruction order.",
            "Step 2: Store the ordered dependency and source recipe.",
            "Step 3: Keep RUN npm ci as the next configuration line so the helper reads the complete ordered input.",
            "Step 4: Keep COPY . . as the next configuration line so the helper reads the complete ordered input.",
            "Step 5: Keep RUN npm run build as the next configuration line so the helper reads the complete ordered input.",
            "Step 6: State that this model excludes file metadata and independent stages.",
            "Step 7: Locate the broad source copy and mark it and later instructions for rebuilding.",
            "Step 8: Calculate the effect of changing an included source file.",
            "Step 9: Verify that unchanged dependency installation stays reusable.",
            "Step 10: Print all decisions in their recipe order.",
            "Step 11: The output is \"reuse COPY package.json package-lock.json ./\\nreuse RUN npm ci\\nrebuild COPY . .\\nrebuild RUN npm run build\"."
          ],
          "output": "reuse COPY package.json package-lock.json ./\nreuse RUN npm ci\nrebuild COPY . .\nrebuild RUN npm run build"
        },
        {
          "title": "Bug: a changing log enters the copy",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst dockerfile = `COPY . .`;\nconst ignore = `build.log`;\n// Supports exact root filenames, one broad COPY, and content changes only.\nconst affected = (text, rules, changed) => text === 'COPY . .' && !rules.split('\\n').includes(changed);\nconst before = affected(dockerfile, '', 'build.log');\nconst after = affected(dockerfile, ignore, 'build.log');\nassert.equal(before, true);\nassert.equal(after, false);\nconsole.log(`before: ${before ? 'rebuild COPY' : 'reuse COPY'}`);\nconsole.log(`after: ${after ? 'rebuild COPY' : 'reuse COPY'}`);",
          "walkthrough": [
            "Step 1: Import assertions for the bug and fix.",
            "Step 2: Store the broad copy affected by log changes.",
            "Step 3: Store the exact ignore rule that fixes this case.",
            "Step 4: Limit matching to exact root names instead of claiming full pattern support.",
            "Step 5: Check whether the changed filename remains included in this broad copy.",
            "Step 6: Show that the log affects the copy without an ignore rule.",
            "Step 7: Show that the exact ignore rule removes that input.",
            "Step 8: Confirm the original cache-breaking condition.",
            "Step 9: Confirm the ignored log no longer affects the copy.",
            "Step 10: Print the buggy case.",
            "Step 11: Print the corrected case.",
            "Step 12: The output is \"before: rebuild COPY\\nafter: reuse COPY\"."
          ],
          "output": "before: rebuild COPY\nafter: reuse COPY"
        }
      ],
      "keyPoints": [
        "Reuse depends on instruction text, relevant inputs, and earlier work.",
        "Copy package files before copying source.",
        "Keep related package refresh and installation in one RUN.",
        "Unchanged RUN commands do not check downloaded content for freshness.",
        "Ignore irrelevant files before broad copies.",
        "--no-cache and --pull solve different freshness problems."
      ],
      "commonMistakes": [
        "Copying all source before npm ci makes small edits reinstall packages.",
        "Leaving changing logs in the context breaks reuse for broad copies.",
        "Ignoring the lockfile prevents a reproducible npm ci installation."
      ],
      "links": [
        {
          "title": "Optimize cache usage in builds",
          "url": "https://docs.docker.com/build/cache/optimize/",
          "kind": "article",
          "language": "English",
          "why": "Shows instruction order and smaller contexts with concrete examples."
        }
      ]
    },
    {
      "topicId": "dk-cmd-entrypoint",
      "summary": "CMD supplies replaceable defaults, while ENTRYPOINT chooses the program to run. Their form also affects whether a server receives stop requests.",
      "syntax": [
        {
          "title": "Dockerfile: fixed program with default arguments",
          "language": "javascript",
          "code": "const dockerfile = 'ENTRYPOINT [\"node\"]\\nCMD [\"index.js\"]';\nvoid dockerfile;",
          "parts": [
            {
              "part": "ENTRYPOINT",
              "meaning": "Chooses the executable that receives the arguments."
            },
            {
              "part": "[\"node\"]",
              "meaning": "Uses an exec-form array with node as the program."
            },
            {
              "part": "CMD",
              "meaning": "Supplies default arguments when run arguments are absent."
            }
          ]
        },
        {
          "title": "Shell command: replace the entrypoint",
          "language": "javascript",
          "code": "const command = 'docker run --init --entrypoint node api worker.js';\nvoid command;",
          "parts": [
            {
              "part": "--init",
              "meaning": "Adds a tiny init program that forwards signals and collects exited child processes."
            },
            {
              "part": "--entrypoint node",
              "meaning": "Replaces the image entrypoint with node."
            },
            {
              "part": "worker.js",
              "meaning": "Supplies replacement command arguments after the image name."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Defaults and a fixed program",
          "points": [
            "Think of ENTRYPOINT as a kitchen appliance and CMD as its usual setting. You can keep the appliance while choosing another setting.",
            "A container is a running instance of an image with its own isolated processes. A process means a running program managed by the operating system.",
            "CMD supplies the default command when no entrypoint exists, or default arguments for an exec-form entrypoint. Arguments are extra words passed to a program.",
            "Words after the image name in docker run replace CMD. With exec-form ENTRYPOINT, those words follow the fixed program instead of replacing it."
          ]
        },
        {
          "heading": "Combine the pieces",
          "points": [
            "For exec arrays, the final command joins ENTRYPOINT with CMD, or replacement run arguments. The first helper models that appliance-and-setting combination directly.",
            "Only the last CMD and last ENTRYPOINT in a stage count. An entrypoint defined in a child image clears inherited CMD defaults.",
            "Exec form is a JSON array such as [\"node\", \"index.js\"]. It starts the program directly without asking a shell to interpret the text.",
            "A shell interprets command text; Linux shell form normally uses /bin/sh -c. Shell-form ENTRYPOINT ignores CMD and ordinary replacement run arguments."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Use CMD for a server’s default command when people should easily replace it. Prefer its exec array so the server starts directly.",
            "Use ENTRYPOINT when the image represents one tool, then use CMD for its usual arguments. Choose exec arrays for both instructions.",
            "Use shell form only when shell features are needed. For a wrapper script, end with exec to replace the shell with the server.",
            "An interview rule: CMD offers a replaceable default; ENTRYPOINT chooses a tool. Use docker run --entrypoint when deliberately replacing that tool."
          ]
        },
        {
          "heading": "Stop without dropping work",
          "points": [
            "Process 1 is the first process inside the container. With direct exec form, the server occupies that position unless an init program comes first.",
            "A signal is an operating-system message to a process. By default, docker stop sends SIGTERM, a request to finish, to process 1.",
            "A shell may keep that message from its child server. After the grace period, meaning the allowed waiting time, Docker sends SIGKILL to force termination.",
            "Listen for SIGTERM in Node, call server.close(), and close other resources. --init forwards signals and collects exited children; it does not implement server cleanup."
          ]
        }
      ],
      "terms": [
        {
          "term": "container",
          "meaning": "A container is a running image instance with isolated processes."
        },
        {
          "term": "process",
          "meaning": "A process is a running program managed by the operating system."
        },
        {
          "term": "argument",
          "meaning": "An argument is an extra value passed to a program."
        },
        {
          "term": "shell",
          "meaning": "A shell interprets command text and starts programs."
        },
        {
          "term": "signal",
          "meaning": "A signal is an operating-system message sent to a process."
        },
        {
          "term": "process 1",
          "meaning": "Process 1 is the first process inside the container."
        }
      ],
      "examples": [
        {
          "title": "Join the program and defaults",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst dockerfile = `ENTRYPOINT [\"node\"]\nCMD [\"index.js\"]`;\n// Supports unique exec-form ENTRYPOINT and CMD lines only.\nconst command = (text) => text.split('\\n').flatMap(line => JSON.parse(line.slice(line.indexOf(' ') + 1)));\nconst result = command(dockerfile);\nassert.deepEqual(result, ['node', 'index.js']);\nconsole.log(result.join(' '));",
          "walkthrough": [
            "Step 1: Import assertions to verify the final command.",
            "Step 2: Store exec-form instructions with a program and default argument.",
            "Step 3: Keep CMD [\"index.js\"] as the next configuration line so the helper reads the complete ordered input.",
            "Step 4: State that shell form and inherited defaults are outside this helper.",
            "Step 5: Parse both arrays in order and join their elements.",
            "Step 6: Resolve the default command from the recipe text.",
            "Step 7: Check both executable and argument.",
            "Step 8: Print the resolved command.",
            "Step 9: The output is \"node index.js\"."
          ],
          "output": "node index.js"
        },
        {
          "title": "Replace defaults and keep the last instruction",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst dockerfile = `ENTRYPOINT [\"node\"]\nCMD [\"old.js\"]\nCMD [\"index.js\"]`;\n// Supports one-line exec arrays in this stage; no inherited settings or shell form.\nconst resolve = (text, runArgs = null) => { const config = {}; for (const line of text.split('\\n')) { const i = line.indexOf(' '); config[line.slice(0, i)] = JSON.parse(line.slice(i + 1)); } return [...(config.ENTRYPOINT ?? []), ...(runArgs ?? config.CMD ?? [])]; };\nconst defaults = resolve(dockerfile);\nconst replacement = resolve(dockerfile, ['worker.js']);\nassert.deepEqual(defaults, ['node', 'index.js']);\nassert.deepEqual(replacement, ['node', 'worker.js']);\nconsole.log(defaults.join(' '));\nconsole.log(replacement.join(' '));",
          "walkthrough": [
            "Step 1: Import assertions to verify default replacement.",
            "Step 2: Store duplicate CMD instructions to demonstrate the last one winning.",
            "Step 3: Keep CMD [\"old.js\"] as the next configuration line so the helper reads the complete ordered input.",
            "Step 4: Keep CMD [\"index.js\"] as the next configuration line so the helper reads the complete ordered input.",
            "Step 5: State the helper’s supported instruction forms.",
            "Step 6: Save the last array for each instruction and replace CMD when run arguments exist.",
            "Step 7: Resolve the last CMD without replacement arguments.",
            "Step 8: Supply a different script while keeping node as entrypoint.",
            "Step 9: Verify that old.js was replaced by the later CMD.",
            "Step 10: Verify that run arguments replaced the default script.",
            "Step 11: Print the default command.",
            "Step 12: Print the command with replacement arguments.",
            "Step 13: The output is \"node index.js\\nnode worker.js\"."
          ],
          "output": "node index.js\nnode worker.js"
        }
      ],
      "keyPoints": [
        "Run arguments replace CMD.",
        "Exec-form ENTRYPOINT stays before the selected arguments.",
        "Only the last instruction of each kind counts.",
        "Exec form avoids an extra command shell.",
        "Handle SIGTERM and close resources before the stop deadline.",
        "--init helps signal forwarding and child cleanup."
      ],
      "commonMistakes": [
        "Using shell-form ENTRYPOINT while expecting CMD arguments to reach the server gives unexpected commands.",
        "Installing a SIGTERM handler without closing resources can keep the server running.",
        "Expecting --init to finish pending requests confuses signal forwarding with server cleanup."
      ],
      "links": [
        {
          "title": "Dockerfile reference: CMD and ENTRYPOINT",
          "url": "https://docs.docker.com/reference/dockerfile/",
          "kind": "article",
          "language": "English",
          "why": "Provides exact command forms and examples of how defaults combine."
        }
      ]
    },
    {
      "topicId": "dk-multistage",
      "summary": "Multi-stage builds use separate build areas and copy selected results into the final image. This keeps unnecessary tools and files out of what you ship.",
      "syntax": [
        {
          "title": "Dockerfile: build files and copy selected output",
          "language": "javascript",
          "code": "const dockerfile = 'FROM node:22 AS build\\nWORKDIR /app\\nCOPY package.json package-lock.json ./\\nRUN npm ci\\nCOPY . .\\nRUN npm run build\\nFROM nginx:alpine AS runtime\\nCOPY --from=build /app/dist /usr/share/nginx/html';\nvoid dockerfile;",
          "parts": [
            {
              "part": "AS build",
              "meaning": "Names the first stage build for later references."
            },
            {
              "part": "FROM nginx:alpine AS runtime",
              "meaning": "Starts a separate serving stage from a different base."
            },
            {
              "part": "COPY --from=build",
              "meaning": "Reads source files from the named stage instead of the local context."
            }
          ]
        },
        {
          "title": "Shell command: choose an earlier stage",
          "language": "javascript",
          "code": "const command = 'docker build --target build -t api-build .';\nvoid command;",
          "parts": [
            {
              "part": "--target build",
              "meaning": "Selects build as the output stage instead of the last stage."
            },
            {
              "part": "-t api-build",
              "meaning": "Names the resulting image api-build."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Build in one room, pack in another",
          "points": [
            "Think of a workshop and a delivery box: tools stay in the workshop, while finished pieces go into the box. Shipping the workshop wastes space.",
            "A stage is one build area started by FROM. A multi-stage Dockerfile starts several such areas and passes selected files between them during the build.",
            "Each FROM can choose a different base image for a different job. A compilation stage may need tools that the serving stage never needs.",
            "An artifact is a file produced by a build, such as compiled JavaScript or a bundle of browser files. These are the finished pieces to pack."
          ]
        },
        {
          "heading": "Name the rooms and copy between them",
          "points": [
            "Write FROM node:22 AS build to name a stage build. Names make later instructions easier to read and avoid depending on stage positions.",
            "COPY --from=build reads from that named stage, rather than the local build context. Its source path starts at that stage’s root folder, not its WORKDIR.",
            "You can also use a number: COPY --from=0 reads from the first stage. Stage numbers start at zero, so inserting stages can change what numbers mean.",
            "The first helper lists stage names from simple FROM lines. It connects the workshop comparison to concrete rooms that later copy instructions can identify."
          ]
        },
        {
          "heading": "Choose what leaves the workshop",
          "points": [
            "By default, the last stage becomes the output image. docker build --target build chooses the named earlier stage instead, which helps inspect or test intermediate work.",
            "Earlier stages are omitted from the final image unless you copy their files or inherit their base. They can remain in local build cache afterward.",
            "Starting a fresh final stage and copying only required files keeps source and build tools out. Copying the whole build folder can bring them back accidentally.",
            "Runtime means the period when the finished program runs. A runtime stage needs its program, required supporting packages, and suitable settings, without every preparation tool."
          ]
        },
        {
          "heading": "Ship browser files",
          "points": [
            "For a React frontend, a Node stage installs dependencies and runs npm run build. Assume that project writes browser-ready files into its dist folder.",
            "A bundle combines browser code and related files for delivery. A separate nginx stage can serve that bundle without carrying Node or the frontend build tools.",
            "Copy /app/dist from build into /usr/share/nginx/html in the serving stage. The second helper reads this exact transfer and identifies the stage chosen by default.",
            "Check the actual output folder before writing the copy; some projects use another name. Browser routing may also need server settings beyond simply copying generated files."
          ]
        },
        {
          "heading": "Ship a compiled server",
          "points": [
            "For a Node server, one stage installs all dependencies and compiles TypeScript into JavaScript. TypeScript compilation converts typed source into code Node can execute.",
            "devDependencies are packages intended for development or building, such as a compiler. Production dependencies are packages the running server still needs after the build finishes.",
            "A separate dependency stage can run npm ci --omit=dev from the package files. Copy its node_modules and the compiled server output into a fresh Node stage.",
            "Keep compatible operating-system bases when copying installed packages that contain compiled native code. Unlike the browser-serving pattern, the finished server still needs a Node runtime."
          ]
        },
        {
          "heading": "Check boundaries and missing files",
          "points": [
            "A smaller final image usually downloads faster and contains fewer unnecessary tools. Fewer packages reduce possible security problems, but updates and safe configuration still matter.",
            "Cache reuse follows dependencies inside and between stages. Independent stages can build separately, while a changed artifact makes its dependent copy and later work run again.",
            "A misspelled stage name can be treated as an external image reference. The third helper catches a local-name typo before selecting the corrected build stage.",
            "A correct name still fails if the requested file was never created there. Check the build command, output folder, and copy path together before changing unrelated instructions."
          ]
        }
      ],
      "terms": [
        {
          "term": "stage",
          "meaning": "A stage is a build area started by a FROM instruction."
        },
        {
          "term": "artifact",
          "meaning": "An artifact is a file produced by a build."
        },
        {
          "term": "runtime",
          "meaning": "Runtime is the period when the finished program runs."
        },
        {
          "term": "bundle",
          "meaning": "A bundle combines browser code and related files for delivery."
        },
        {
          "term": "devDependencies",
          "meaning": "These packages are intended for development or building."
        },
        {
          "term": "production dependencies",
          "meaning": "These packages are needed by the running program."
        }
      ],
      "examples": [
        {
          "title": "Find named stages",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst dockerfile = `FROM node:22 AS build\nFROM node:22-slim AS runtime`;\n// Supports FROM image AS name lines without flags or comments.\nconst names = (text) => text.split('\\n').map(line => line.split(/\\s+/)[3]);\nconst result = names(dockerfile);\nassert.deepEqual(result, ['build', 'runtime']);\nconsole.log(result.join(' -> '));",
          "walkthrough": [
            "Step 1: Import assertions to verify stage discovery.",
            "Step 2: Store two named stage declarations.",
            "Step 3: Keep FROM node:22-slim AS runtime as the next configuration line so the helper reads the complete ordered input.",
            "Step 4: Restrict the helper to the simple declarations shown.",
            "Step 5: Read the fourth word as the stage name for these declarations.",
            "Step 6: List the declared stages in order.",
            "Step 7: Check both stage names.",
            "Step 8: Print the sequence of build areas.",
            "Step 9: The output is \"build -> runtime\"."
          ],
          "output": "build -> runtime"
        },
        {
          "title": "Read a browser-output transfer",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst dockerfile = `FROM node:22 AS build\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\nFROM nginx:alpine AS runtime\nCOPY --from=build /app/dist /usr/share/nginx/html`;\n// Reads named FROM declarations and single-source COPY --from lines only.\nconst describe = (text) => { const lines = text.split('\\n'); const stages = lines.filter(line => line.startsWith('FROM ')).map(line => line.split(' ')[3]); const copy = lines.find(line => line.startsWith('COPY --from=')); return {final: stages.at(-1), transfer: copy.slice(5)}; };\nconst result = describe(dockerfile);\nassert.equal(result.final, 'runtime');\nassert.equal(result.transfer, '--from=build /app/dist /usr/share/nginx/html');\nconsole.log(`final stage: ${result.final}`);\nconsole.log(`copy: ${result.transfer}`);",
          "walkthrough": [
            "Step 1: Import assertions for the selected stage and copy source.",
            "Step 2: Store the build recipe and its separate browser-serving stage.",
            "Step 3: Keep WORKDIR /app as the next configuration line so the helper reads the complete ordered input.",
            "Step 4: Keep COPY package.json package-lock.json ./ as the next configuration line so the helper reads the complete ordered input.",
            "Step 5: Keep RUN npm ci as the next configuration line so the helper reads the complete ordered input.",
            "Step 6: Keep COPY . . as the next configuration line so the helper reads the complete ordered input.",
            "Step 7: Keep RUN npm run build as the next configuration line so the helper reads the complete ordered input.",
            "Step 8: Keep FROM nginx:alpine AS runtime as the next configuration line so the helper reads the complete ordered input.",
            "Step 9: Keep COPY --from=build /app/dist /usr/share/nginx/html as the next configuration line so the helper reads the complete ordered input.",
            "Step 10: Limit the helper to the declarations and transfer in this recipe.",
            "Step 11: Select the last named stage and read the cross-stage copy text.",
            "Step 12: Describe the recipe without installing dependencies or serving files.",
            "Step 13: Verify that the last stage becomes the default output.",
            "Step 14: Verify that only the generated browser folder is transferred.",
            "Step 15: Print the selected output stage.",
            "Step 16: Print the source stage and transfer paths.",
            "Step 17: The output is \"final stage: runtime\\ncopy: --from=build /app/dist /usr/share/nginx/html\"."
          ],
          "output": "final stage: runtime\ncopy: --from=build /app/dist /usr/share/nginx/html"
        },
        {
          "title": "Bug: a misspelled local stage",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst dockerfile = `FROM node:22 AS build\nFROM node:22-slim AS runtime\nCOPY --from=buid /app/dist /app/dist`;\n// Checks earlier local stage names only; external image sources are intentionally excluded.\nconst check = (text) => { const seen = new Set(); for (const line of text.split('\\n')) { if (line.startsWith('FROM ')) seen.add(line.split(' ')[3]); if (line.startsWith('COPY --from=')) { const name = line.split(' ')[1].slice(7); if (!seen.has(name)) return `unknown local stage: ${name}`; } } return 'local stage found'; };\nconst before = check(dockerfile);\nconst after = check(dockerfile.replace('--from=buid', '--from=build'));\nassert.equal(before, 'unknown local stage: buid');\nassert.equal(after, 'local stage found');\nconsole.log(before);\nconsole.log(after);",
          "walkthrough": [
            "Step 1: Import assertions for the incorrect and corrected references.",
            "Step 2: Store a recipe whose local stage reference is misspelled.",
            "Step 3: Keep FROM node:22-slim AS runtime as the next configuration line so the helper reads the complete ordered input.",
            "Step 4: Keep COPY --from=buid /app/dist /app/dist as the next configuration line so the helper reads the complete ordered input.",
            "Step 5: Explain that unknown names can be valid external images in real Dockerfiles.",
            "Step 6: Track declared names and check the supported copy reference against them.",
            "Step 7: Check the typo before correcting it.",
            "Step 8: Fix the reference to match the earlier stage name.",
            "Step 9: Verify that the local-name check catches the typo.",
            "Step 10: Verify that the corrected local reference resolves.",
            "Step 11: Print the local-name problem.",
            "Step 12: Print the corrected name check without claiming the files exist.",
            "Step 13: The output is \"unknown local stage: buid\\nlocal stage found\"."
          ],
          "output": "unknown local stage: buid\nlocal stage found"
        }
      ],
      "keyPoints": [
        "Every FROM starts a stage.",
        "Use AS names and COPY --from to transfer selected files.",
        "The last stage is the default output; --target changes it.",
        "Earlier stages can remain cached without being shipped.",
        "Ship browser output or compiled server output with only required dependencies.",
        "Verify both stage names and paths."
      ],
      "commonMistakes": [
        "Copying the entire build folder can ship source and unnecessary dependencies.",
        "Using an incorrect stage name can trigger an unintended external image lookup.",
        "Assuming every frontend produces dist can create a missing-source copy error."
      ],
      "links": [
        {
          "title": "Multi-stage builds",
          "url": "https://docs.docker.com/build/building/multi-stage/",
          "kind": "article",
          "language": "English",
          "why": "Explains named stages and copying only required output."
        }
      ]
    },
    {
      "topicId": "dk-ports",
      "summary": "Publishing connects a port on your machine to a port inside a container. The server must also listen on an address reachable through that connection.",
      "syntax": [
        {
          "title": "Shell commands: publish a container port",
          "language": "javascript",
          "code": "const commands = 'docker run -p 8080:5000 api\\ndocker run -p 127.0.0.1:8080:5000 api';\nvoid commands;",
          "parts": [
            {
              "part": "8080:5000",
              "meaning": "Maps host port 8080 to container port 5000."
            },
            {
              "part": "127.0.0.1:8080:5000",
              "meaning": "Restricts the published host address to the host’s own loopback interface."
            }
          ]
        },
        {
          "title": "Dockerfile: document the listening port",
          "language": "javascript",
          "code": "const dockerfile = 'EXPOSE 5000';\nvoid dockerfile;",
          "parts": [
            {
              "part": "EXPOSE 5000",
              "meaning": "Documents port 5000 without publishing it."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Two doors with different numbers",
          "points": [
            "Think of a building entrance leading to a numbered room. The outside entrance number can differ from the room number inside the building.",
            "A port is a numbered network endpoint where a program receives traffic. The host means the machine running Docker, which has its own ports.",
            "With the usual bridge setup, a container has a separate network space. Publishing means creating a host-to-container connection so host clients can reach its server.",
            "Write -p HOST:CONTAINER to choose both numbers. -p 8080:5000 connects the host’s 8080 entrance to the container’s 5000 room, as the first helper shows."
          ]
        },
        {
          "heading": "Publishing and documentation",
          "points": [
            "EXPOSE 5000 records the intended container port in the Dockerfile. It does not publish that port or make a server start listening there.",
            "The -P option publishes documented exposed ports using automatically chosen host ports. Those numbers can vary, so inspect the resulting mappings before connecting.",
            "Without a host address, ordinary publishing listens on all host interfaces by default. An interface is a network connection point with an address.",
            "Use -p 127.0.0.1:8080:5000 to publish only on the host’s loopback address. Loopback means an address that leads back to the same network space."
          ]
        },
        {
          "heading": "Bind the server inside",
          "points": [
            "Binding means choosing the local address where a server listens. Inside the container, binding to 127.0.0.1 accepts traffic only through that container’s loopback.",
            "A published connection normally arrives through another container interface. Bind the server to 0.0.0.0 to accept traffic on all its IPv4 interfaces.",
            "For a Node server, server.listen(5000, \"0.0.0.0\") sets that listening address. Host publishing still decides which outside addresses can reach the container.",
            "The second helper separates host mapping from inside binding. It flags a loopback-only listener even when the mapping’s port numbers appear correct."
          ]
        },
        {
          "heading": "Reach the correct machine",
          "points": [
            "localhost inside a container means that container itself. It does not mean the host or a database running inside a different container nearby.",
            "On Docker Desktop, host.docker.internal resolves to the host for container-to-host connections. For another container, use its reachable name on a shared container network.",
            "Two containers cannot claim the same host address, port, and protocol simultaneously. A conflicting publication commonly reports that the port is already allocated.",
            "Give the second container a different host port, such as 8081:5000. Both servers may still use 5000 internally because their network spaces are separate."
          ]
        }
      ],
      "terms": [
        {
          "term": "port",
          "meaning": "A port is a numbered network endpoint for a program."
        },
        {
          "term": "host",
          "meaning": "The host is the machine running Docker."
        },
        {
          "term": "publishing",
          "meaning": "Publishing connects a host endpoint to a container endpoint."
        },
        {
          "term": "interface",
          "meaning": "An interface is a network connection point with an address."
        },
        {
          "term": "loopback",
          "meaning": "Loopback leads back to the same network space."
        },
        {
          "term": "binding",
          "meaning": "Binding chooses the local address where a server listens."
        }
      ],
      "examples": [
        {
          "title": "Read a port mapping",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst command = `docker run -p 8080:5000 api`;\n// Supports one numeric HOST:CONTAINER mapping without protocol suffixes.\nconst mapping = (text) => text.split(' ')[3].split(':').map(Number);\nconst [host, container] = mapping(command);\nassert.deepEqual([host, container], [8080, 5000]);\nconsole.log(`host ${host} -> container ${container}`);",
          "walkthrough": [
            "Step 1: Import assertions to check the mapped numbers.",
            "Step 2: Store a publishing command as text without running it.",
            "Step 3: Limit parsing to the simple mapping shown.",
            "Step 4: Read the mapping token and convert its two port numbers.",
            "Step 5: Keep the outside and inside numbers separate.",
            "Step 6: Confirm that the order is host first and container second.",
            "Step 7: Print the connection without opening ports.",
            "Step 8: The output is \"host 8080 -> container 5000\"."
          ],
          "output": "host 8080 -> container 5000"
        },
        {
          "title": "Check a local publication and inside listener",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst command = `docker run -p 127.0.0.1:8080:5000 api`;\n// Supports one IPv4 address:HOST:CONTAINER mapping and two listener addresses.\nconst inspect = (text, bind) => { const [address, host, container] = text.split(' ')[3].split(':'); return {address, host, container, reachable: bind === '0.0.0.0'}; };\nconst wrong = inspect(command, '127.0.0.1');\nconst fixed = inspect(command, '0.0.0.0');\nassert.equal(wrong.reachable, false);\nassert.equal(fixed.reachable, true);\nconsole.log(`host endpoint: ${fixed.address}:${fixed.host}`);\nconsole.log(`container ${fixed.container}: loopback=${wrong.reachable}, all=${fixed.reachable}`);",
          "walkthrough": [
            "Step 1: Import assertions to verify the connection checks.",
            "Step 2: Store a command that limits access to the host itself.",
            "Step 3: State that IPv6, firewalls, and other network modes are outside this model.",
            "Step 4: Parse the publication and model whether the inside listener accepts interface traffic.",
            "Step 5: Check a server that listens only on container loopback.",
            "Step 6: Check a server that listens on all container IPv4 interfaces.",
            "Step 7: Verify the loopback-only listener blocks this modeled route.",
            "Step 8: Verify the corrected listener accepts this modeled route.",
            "Step 9: Print the host-only published endpoint.",
            "Step 10: Print the effect of changing the inside listening address.",
            "Step 11: The output is \"host endpoint: 127.0.0.1:8080\\ncontainer 5000: loopback=false, all=true\"."
          ],
          "output": "host endpoint: 127.0.0.1:8080\ncontainer 5000: loopback=false, all=true"
        }
      ],
      "keyPoints": [
        "-p puts the host port before the container port.",
        "EXPOSE documents a port without publishing it.",
        "-P chooses host ports automatically.",
        "Bind inside servers to 0.0.0.0 for ordinary published access.",
        "localhost always refers to the current network space.",
        "Conflicting host publications require different host endpoints."
      ],
      "commonMistakes": [
        "Reversing the two port numbers forwards traffic to the wrong destination.",
        "Binding only to container loopback prevents ordinary published access.",
        "Using localhost for a database in another container targets the wrong machine."
      ],
      "links": [
        {
          "title": "Port publishing and mapping",
          "url": "https://docs.docker.com/engine/network/port-publishing/",
          "kind": "article",
          "language": "English",
          "why": "Explains mappings and limiting publication to the host."
        }
      ]
    },
    {
      "topicId": "dk-env",
      "summary": "Environment variables supply configuration when a process starts. Keep secrets outside built images and choose build-time or runtime values deliberately.",
      "syntax": [
        {
          "title": "Dockerfile: build choice and stored default",
          "language": "javascript",
          "code": "const dockerfile = 'ARG NODE_VERSION=22\\nFROM node:${NODE_VERSION}\\nENV NODE_ENV=production';\nvoid dockerfile;",
          "parts": [
            {
              "part": "ARG NODE_VERSION=22",
              "meaning": "Declares a build argument with a default version."
            },
            {
              "part": "${NODE_VERSION}",
              "meaning": "Substitutes the build argument into the base image reference."
            },
            {
              "part": "ENV NODE_ENV=production",
              "meaning": "Stores a nonsecret default environment value in the image."
            }
          ]
        },
        {
          "title": "Shell commands: build inputs and runtime values",
          "language": "javascript",
          "code": "const commands = 'docker build --build-arg NODE_VERSION=22 -t api .\\ndocker run --env-file runtime.env -e LOG_LEVEL=debug -e API_TOKEN api';\nvoid commands;",
          "parts": [
            {
              "part": "--build-arg NODE_VERSION=22",
              "meaning": "Supplies a build-time value for the declared argument."
            },
            {
              "part": "--env-file runtime.env",
              "meaning": "Reads runtime environment entries from a local file."
            },
            {
              "part": "-e LOG_LEVEL=debug",
              "meaning": "Sets a runtime value that overrides an image default."
            },
            {
              "part": "-e API_TOKEN",
              "meaning": "Passes API_TOKEN from the calling shell environment."
            }
          ]
        },
        {
          "title": "Compose file: file values and explicit overrides",
          "language": "javascript",
          "code": "const compose = 'services:\\n  api:\\n    image: api\\n    env_file: runtime.env\\n    environment:\\n      LOG_LEVEL: debug';\nvoid compose;",
          "parts": [
            {
              "part": "env_file: runtime.env",
              "meaning": "Loads runtime variables from this file."
            },
            {
              "part": "LOG_LEVEL: debug",
              "meaning": "Sets an explicit value that overrides the same env_file variable."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Settings travel with the process",
          "points": [
            "Think of configuration as a note placed beside a lunch box when serving it. You can change the note without preparing the food again.",
            "An environment variable is a named text value available to a process. A secret is private information, such as a password or access token.",
            "ENV stores a default environment value in image settings, available during later build steps and container startup. Use it only for suitable nonsecret defaults.",
            "ARG declares a build argument, a value for Dockerfile instructions during building. It is absent at runtime unless explicitly saved into files or ENV settings."
          ]
        },
        {
          "heading": "Set values when starting",
          "points": [
            "Pass docker build --build-arg NAME=value to supply a declared build argument. A version choice is suitable; a private package password is unsuitable.",
            "Use docker run -e NAME=value to set or override a runtime value. Use -e NAME to copy that named value from your shell environment.",
            "--env-file reads KEY=VALUE lines from a file; lines starting with # are comments. The second helper handles that simple format without interpolation or quoting.",
            "Runtime values override the same ENV defaults stored in the image. Like the serving note, this changes startup configuration without changing the packaged program files."
          ]
        },
        {
          "heading": "Keep private values outside images",
          "points": [
            "ENV values are stored in image configuration; copied secret files remain recoverable from layers. Deleting a copied file later does not remove its earlier contents.",
            "ARG values can appear in build history or build records, although not every argument becomes a file layer. Treat build arguments as unsuitable for secrets.",
            "History means recorded image build information; docker history may reveal sensitive build details. Anyone with image access may inspect its saved settings and files.",
            "Provide runtime secrets through the host environment, the hosting platform’s secret store, or Docker or Compose secrets. For build-only credentials, use build secret mounts."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Keep configuration in an image only when it is nonsecret and unchanged between environments. Otherwise, supply it at startup so one image can serve different environments.",
            "Use Compose, a tool for defining related containers, with environment or env_file for startup configuration. Explicit environment entries override matching env_file values.",
            "Prefer managed secrets for private credentials; a secret store controls their storage and delivery. Runtime environment values still need protection from inspection and accidental logs.",
            "Frontend build values such as VITE_ entries become public browser JavaScript when used. Never put secrets there; changing container environment later cannot rewrite already built files."
          ]
        }
      ],
      "terms": [
        {
          "term": "environment variable",
          "meaning": "An environment variable is a named text value available to a process."
        },
        {
          "term": "secret",
          "meaning": "A secret is private information such as a password or access token."
        },
        {
          "term": "build argument",
          "meaning": "A build argument supplies a value for Dockerfile instructions during building."
        },
        {
          "term": "history",
          "meaning": "History records image build information that may reveal sensitive details."
        },
        {
          "term": "Compose",
          "meaning": "Compose defines and runs related containers from a configuration file."
        },
        {
          "term": "secret store",
          "meaning": "A secret store controls private credential storage and delivery."
        }
      ],
      "examples": [
        {
          "title": "Override an image default",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst dockerfile = `ENV LOG_LEVEL=info`;\n// Supports one ENV KEY=value entry and one supplied runtime override.\nconst resolve = (text, runtime) => { const [key, value] = text.slice(4).split('='); return {...{[key]: value}, ...runtime}; };\nconst result = resolve(dockerfile, {LOG_LEVEL: 'debug'});\nassert.equal(result.LOG_LEVEL, 'debug');\nconsole.log(`LOG_LEVEL=${result.LOG_LEVEL}`);",
          "walkthrough": [
            "Step 1: Import assertions to verify startup precedence.",
            "Step 2: Store one nonsecret image default.",
            "Step 3: Limit the helper to this simple assignment form.",
            "Step 4: Read the image default and apply runtime values afterward.",
            "Step 5: Supply a startup override for the stored log level.",
            "Step 6: Verify that runtime wins over the image default.",
            "Step 7: Print only the nonsecret resolved setting.",
            "Step 8: The output is \"LOG_LEVEL=debug\"."
          ],
          "output": "LOG_LEVEL=debug"
        },
        {
          "title": "Read a simple runtime environment file",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst envFile = `# runtime settings\nLOG_LEVEL=info\nGREETING=hello=world`;\n// Supports KEY=VALUE lines, blank lines, and column-one comments; no interpolation or quotes.\nconst read = (text) => Object.fromEntries(text.split('\\n').filter(line => line && !line.startsWith('#')).map(line => { const i = line.indexOf('='); return [line.slice(0, i), line.slice(i + 1)]; }));\nconst resolved = {...read(envFile), LOG_LEVEL: 'debug'};\nassert.equal(resolved.GREETING, 'hello=world');\nassert.equal(resolved.LOG_LEVEL, 'debug');\nconsole.log(`LOG_LEVEL=${resolved.LOG_LEVEL}`);\nconsole.log(`GREETING=${resolved.GREETING}`);",
          "walkthrough": [
            "Step 1: Import assertions to verify parsed values and overrides.",
            "Step 2: Store simple environment-file text with a comment and a value containing an equals sign.",
            "Step 3: Keep LOG_LEVEL=info as the next configuration line so the helper reads the complete ordered input.",
            "Step 4: Keep GREETING=hello=world as the next configuration line so the helper reads the complete ordered input.",
            "Step 5: State the exact environment-file subset supported here.",
            "Step 6: Skip comments and split each entry only at its first equals sign.",
            "Step 7: Apply an explicit runtime override after file values.",
            "Step 8: Verify that the extra equals sign stays inside the value.",
            "Step 9: Verify that an explicit runtime value takes precedence.",
            "Step 10: Print the resolved nonsecret log level.",
            "Step 11: Print the complete nonsecret greeting.",
            "Step 12: The output is \"LOG_LEVEL=debug\\nGREETING=hello=world\"."
          ],
          "output": "LOG_LEVEL=debug\nGREETING=hello=world"
        }
      ],
      "keyPoints": [
        "ENV persists as image configuration and supplies startup defaults.",
        "ARG is build-time input and is unsuitable for secrets.",
        "Runtime environment values override image defaults.",
        "Compose environment entries override matching env_file entries.",
        "Deleting copied secrets does not erase earlier layers.",
        "Frontend build variables are public when embedded into browser code."
      ],
      "commonMistakes": [
        "Passing a password through ARG can expose it in build records.",
        "Copying .env and deleting it later leaves earlier secret contents recoverable.",
        "Changing runtime values cannot replace constants already built into browser JavaScript."
      ],
      "links": [
        {
          "title": "Set environment variables within your container’s environment",
          "url": "https://docs.docker.com/compose/how-tos/environment-variables/set-environment-variables/",
          "kind": "article",
          "language": "English",
          "why": "Shows environment and env_file with small written examples."
        }
      ]
    },
    {
      "topicId": "dk-volumes",
      "summary": "Mounts give a container another place to read or write files. Choose the storage type based on how long those files must last.",
      "syntax": [
        {
          "title": "Shell commands: create and use a named volume",
          "language": "javascript",
          "code": "const create = 'docker volume create data';\nconst run = 'docker run -v data:/data/db mongo:8';",
          "parts": [
            {
              "part": "docker volume create data",
              "meaning": "Creates storage named data, managed by Docker."
            },
            {
              "part": "-v data:/data/db",
              "meaning": "Makes data available inside the container at /data/db."
            }
          ]
        },
        {
          "title": "Shell commands: bind files or use memory",
          "language": "javascript",
          "code": "const source = 'docker run -v ./src:/app/src:ro node:22-alpine';\nconst memory = 'docker run --tmpfs /scratch node:22-alpine';",
          "parts": [
            {
              "part": "./src:/app/src:ro",
              "meaning": "Links the local source folder to /app/src and prevents container writes there."
            },
            {
              "part": "--tmpfs /scratch",
              "meaning": "Mounts temporary memory storage at /scratch for a Linux container."
            }
          ]
        },
        {
          "title": "Shell commands: list and remove volumes",
          "language": "javascript",
          "code": "const list = 'docker volume ls';\nconst remove = 'docker volume rm data';",
          "parts": [
            {
              "part": "docker volume ls",
              "meaning": "Lists available volumes."
            },
            {
              "part": "docker volume rm data",
              "meaning": "Removes data when no container uses it."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Keep files outside the box",
          "points": [
            "Think of a removable notebook beside a lunch box. You can replace the box while keeping everything written in the notebook.",
            "An image is a read-only package of program files; a container is a running or stopped instance made from that package. Its writable layer is the private file area where changes normally go.",
            "Removing the container removes its writable layer, so files written there disappear. Stopping and starting that same container preserves those files."
          ]
        },
        {
          "heading": "Choose a storage place",
          "points": [
            "A mount attaches storage at a path inside a container. A named volume is storage managed by Docker outside the container.",
            "Create one with docker volume create data, then attach it with -v data:/data/db. It survives docker rm, which removes the container.",
            "A bind mount links a host folder into a container; the host is the machine running Docker. Source edits appear immediately, although the running program may need a reload."
          ]
        },
        {
          "heading": "Read the mount value",
          "points": [
            "For these Linux-style -v forms, read source:destination:options from left to right. The destination is an absolute path inside the container.",
            "A source beginning with / or ./ denotes a bind mount. Expand ~ in your shell before use; Docker needs the resulting path.",
            "A plain source name means a named volume; a destination path alone requests an anonymous volume, which gets an automatic name. Windows drive paths need different parsing, so the examples deliberately handle only Linux-style paths."
          ]
        },
        {
          "heading": "Understand what becomes visible",
          "points": [
            "A mount hides existing files at its destination without deleting them. An empty volume normally receives existing destination files first; bind mounts do not.",
            "Add :ro to make the mounted files read-only inside the container. This helps when the program only needs to read source files.",
            "A tmpfs mount uses temporary memory storage on Linux and disappears when the container stops. Memory pages can reach swap, which is disk space used to hold memory contents."
          ]
        },
        {
          "heading": "How to decide",
          "points": [
            "Use a named volume for database files that must last; MongoDB stores its default database files at /data/db. Treat it like the removable notebook.",
            "Use a bind mount for source code during development. Use ordinary container storage for disposable files, or tmpfs when temporary memory storage fits.",
            "List storage with docker volume ls; remove unused storage with docker volume rm. Keep database backups separately because surviving container removal does not prevent accidental deletion."
          ]
        }
      ],
      "terms": [
        {
          "term": "image",
          "meaning": "A read-only package containing program files and their runtime needs."
        },
        {
          "term": "container",
          "meaning": "An instance created from an image, with its own process and file changes."
        },
        {
          "term": "writable layer",
          "meaning": "The private file changes stored with one container."
        },
        {
          "term": "named volume",
          "meaning": "Storage managed by Docker that exists separately from a container."
        },
        {
          "term": "bind mount",
          "meaning": "A connection from a host path to a path inside a container."
        },
        {
          "term": "tmpfs",
          "meaning": "Temporary memory storage mounted inside a Linux container."
        }
      ],
      "examples": [
        {
          "title": "Read a named mount",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst command = `docker run -v data:/data/db mongo:8`;\n// Handles one unquoted Linux-style named -v mount only.\nfunction readMount(text) {\n  const value = text.split(' -v ')[1].split(' ')[0];\n  const [source, target] = value.split(':');\n  return { source, target };\n}\nconst mount = readMount(command);\nassert.equal(mount.target, '/data/db');\nconsole.log(mount.source + ' -> ' + mount.target);",
          "walkthrough": [
            "Step 1: Imports a built-in check to catch an incorrect destination.",
            "Step 2: Stores the shell command as text without running it.",
            "Step 3: States the limited command form this reader supports.",
            "Step 4: Defines a helper that reads the stored command.",
            "Step 5: Finds the value immediately after -v.",
            "Step 6: Splits its source from its destination.",
            "Step 7: Returns both pieces so callers can inspect them.",
            "Step 8: Reads the command into a mount object.",
            "Step 9: Checks the database destination before printing.",
            "Step 10: Prints the storage name and destination.",
            "Step 11: The output is data -> /data/db."
          ],
          "output": "data -> /data/db"
        },
        {
          "title": "Classify development mounts",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst command = `docker run -v data:/data/db -v ./src:/app/src:ro -v /scratch node:22-alpine`;\n// Handles unquoted Linux-style -v values; expand ~ before calling.\nfunction mounts(text) {\n  return text.split(' -v ').slice(1).map(chunk => {\n    const [first, target, mode] = chunk.split(' ')[0].split(':');\n    const type = !target ? 'anonymous' : /^(\\/|\\.\\/)/.test(first) ? 'bind' : 'named';\n    return type + ' ' + (target || first) + ' ' + (mode === 'ro' ? 'read-only' : 'read-write');\n  });\n}\nconst result = mounts(command);\nassert.equal(result.length, 3);\nconsole.log(result.join('\\n'));",
          "walkthrough": [
            "Step 1: Imports a built-in check for the mount count.",
            "Step 2: Stores three mount forms in one command string.",
            "Step 3: Limits the helper to simple Linux-style command values.",
            "Step 4: Defines a reader for the stored command.",
            "Step 5: Visits each value following -v in written order.",
            "Step 6: Separates the source, destination, and optional access mode.",
            "Step 7: Classifies a lone destination, host path, or storage name.",
            "Step 8: Builds a readable description with its access mode.",
            "Step 9: Reads all three mount descriptions.",
            "Step 10: Checks that every mount was found.",
            "Step 11: Prints one description per line.",
            "Step 12: The output is named /data/db read-write; bind /app/src read-only; anonymous /scratch read-write."
          ],
          "output": "named /data/db read-write\nbind /app/src read-only\nanonymous /scratch read-write"
        }
      ],
      "keyPoints": [
        "Container removal deletes its writable layer.",
        "Named volumes survive ordinary container removal.",
        "Bind source code during development; store database files in a volume.",
        "A mount hides existing destination contents.",
        "Use :ro when container writes are unnecessary."
      ],
      "commonMistakes": [
        "Keeping database files only in the container loses them when that container is removed.",
        "Assuming a bind mount merges host files with image files gives a misleading view of the destination.",
        "Treating a volume as a backup ignores accidental deletion and database corruption."
      ],
      "links": [
        {
          "title": "Keep data with volumes and bind mounts",
          "url": "https://docs.docker.com/learn/content/keep-data-with-volumes-and-bind-mounts/?path=get-started-with-docker-containers",
          "kind": "article",
          "language": "English",
          "why": "Shows why data needs a separate home with small storage examples."
        }
      ]
    },
    {
      "topicId": "dk-compose",
      "summary": "Compose describes related containers in one file and starts them together. It keeps server settings, database storage, and startup rules in one place.",
      "syntax": [
        {
          "title": "Shell commands: start, inspect, and stop",
          "language": "javascript",
          "code": "const start = 'docker compose up -d --build';\nconst status = 'docker compose ps';\nconst logs = 'docker compose logs api';\nconst stop = 'docker compose down';\nconst erase = 'docker compose down -v';",
          "parts": [
            {
              "part": "up -d --build",
              "meaning": "Builds images before starting containers in the background."
            },
            {
              "part": "ps",
              "meaning": "Shows service containers and their state."
            },
            {
              "part": "logs api",
              "meaning": "Shows output from the api service."
            },
            {
              "part": "down -v",
              "meaning": "Also removes declared named volumes and attached anonymous volumes, except external volumes."
            }
          ]
        },
        {
          "title": "Compose file: services and storage",
          "language": "javascript",
          "code": "const compose = `services:\n  api:\n    build: ./server\n    ports: [\"5000:5000\"]\n  mongo:\n    image: mongo:8\n    volumes: [\"data:/data/db\"]\nvolumes:\n  data: {}`;",
          "parts": [
            {
              "part": "services:",
              "meaning": "Contains the definitions of the programs Compose starts."
            },
            {
              "part": "build: ./server",
              "meaning": "Builds using the server folder and its Dockerfile."
            },
            {
              "part": "image: mongo:8",
              "meaning": "Uses the named database image."
            },
            {
              "part": "data:/data/db",
              "meaning": "Attaches the declared data volume at the database storage path."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "One plan for several programs",
          "points": [
            "Imagine a recipe card for a whole meal, with separate instructions for each dish. Compose puts related container settings on one card.",
            "The card is usually compose.yaml, written in YAML, a text format that uses indentation to group settings. Spaces show which settings belong together.",
            "Compose is a tool that reads this file and manages the described containers together. A service is a named definition for one program, potentially with several container copies.",
            "The top-level services key holds those definitions; our examples use one container per service. Use api for the server and mongo for its database, keeping each responsibility easy to find."
          ]
        },
        {
          "heading": "Describe what each service needs",
          "points": [
            "Use image to select an existing package, or build to describe how to make one locally. The api example builds from ./server, where a Dockerfile contains the build instructions.",
            "The ports key maps a host port to a container port; a port is a numbered connection endpoint. With 5000:5000, host requests reach port 5000 inside api.",
            "The environment key supplies environment variables, which are named text settings available to the running program. Set MONGO_URL to mongodb://mongo:27017/shop so the server knows its database address.",
            "The env_file key reads container environment settings from a file, such as server.env. Values written under environment override matching values from env_file, so keep overrides intentional and visible."
          ]
        },
        {
          "heading": "Keep storage and connections explicit",
          "points": [
            "The service volumes key attaches storage, while top-level volumes declares the named storage Compose manages. Attach data:/data/db to mongo so replacing its container preserves database files.",
            "A network is a shared connection space where containers can send requests to each other. Compose creates one default network for services without explicit network settings.",
            "The top-level networks key declares additional networks; each service selects its networks with its own networks key. Services must share a network for direct communication through that network.",
            "Use mongo as the database hostname, which is the name used to locate a machine or service. Inside api, localhost points back to api itself, so it cannot identify the separate database container."
          ]
        },
        {
          "heading": "Starting does not mean ready",
          "points": [
            "The depends_on key orders dependency startup; the short list form waits for a dependency to start, not become ready. A database process may still be preparing files when the server tries to connect.",
            "A healthcheck is a repeated command whose success tells Docker whether a container is healthy. Choose a database ping rather than merely checking whether a process exists.",
            "Use long-form depends_on with condition: service_healthy to wait for the dependency healthcheck to pass before starting api. The third example compares that condition with the short form to expose the common readiness mistake.",
            "The restart key sets when Docker should restart an exited container, such as unless-stopped. A failed healthcheck alone does not restart it; server connection retries still help after later database interruptions."
          ]
        },
        {
          "heading": "Replace settings before startup",
          "points": [
            "Interpolation means replacing placeholders in the Compose text before containers start. The form ${PORT:-5000} uses PORT when nonempty, otherwise 5000, which is the default after :- .",
            "Compose reads interpolation values from the shell or a .env file; shell values take precedence. A .env file supplies Compose substitution values rather than automatically injecting every value into every container.",
            "The recipe comparison now matches the examples: services are dishes, and settings are ingredients. The helpers read this recipe as text; they do not start processes or test database availability.",
            "Keep the distinction between text inspection and readiness clear when reasoning through the examples. Parsing depends_on can reveal the requested rule, but only a real healthcheck result establishes whether a database is ready."
          ]
        },
        {
          "heading": "Use the daily commands",
          "points": [
            "Run docker compose up to create and start the described services. Add -d for background operation, and --build to build images before starting, especially after changing server source files.",
            "Use docker compose ps to see container state and docker compose logs to read program output. Add a service name, such as api, to focus the logs while investigating one failing program.",
            "Run docker compose down to stop and remove service containers and the default network; named volumes remain. Add -v only when intentionally deleting declared named volumes and attached anonymous volumes; external resources remain untouched.",
            "Older instructions may show docker-compose, the earlier standalone command for the same overall idea. Prefer docker compose with the current plugin, and avoid assuming every newer file feature works in an older installation."
          ]
        }
      ],
      "terms": [
        {
          "term": "Compose",
          "meaning": "A tool for defining and managing related containers from one configuration."
        },
        {
          "term": "YAML",
          "meaning": "A text format where indentation groups settings."
        },
        {
          "term": "service",
          "meaning": "A named program definition that Compose uses to create containers."
        },
        {
          "term": "environment variable",
          "meaning": "A named text setting that a process can read."
        },
        {
          "term": "healthcheck",
          "meaning": "A repeated command whose result reports whether a container is healthy."
        },
        {
          "term": "interpolation",
          "meaning": "Replacing placeholders in configuration text with selected values."
        }
      ],
      "examples": [
        {
          "title": "Read the smallest service list",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst compose = `services: {api: {image: 'node:22-alpine'}}`;\n// Handles a valid Compose document with a services mapping.\nfunction names(text) {\n  return Object.keys(parse(text).services).sort();\n}\nconsole.log(names(compose).join(', '));",
          "walkthrough": [
            "Step 1: Imports the installed YAML reader.",
            "Step 2: Stores a small Compose file using YAML flow notation.",
            "Step 3: States that the helper expects a services mapping.",
            "Step 4: Defines a helper to read service names.",
            "Step 5: Parses the text and sorts its service keys for stable ordering.",
            "Step 6: Prints the service names.",
            "Step 7: The output is api."
          ],
          "output": "api"
        },
        {
          "title": "Inspect the server and database recipe",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst compose = `services:\n  api:\n    build: ./server\n    ports: [\"5000:5000\"]\n    environment: {MONGO_URL: \"mongodb://mongo:27017/shop\"}\n    depends_on: [mongo]\n  mongo:\n    image: mongo:8\n    volumes: [\"data:/data/db\"]\nvolumes:\n  data: {}`;\n// Handles this two-service file and short-form depends_on only.\nfunction describe(text) {\n  const { services, volumes } = parse(text);\n  const first = services.api.depends_on[0];\n  return [first + ' starts before api', 'build: ' + services.api.build, 'storage: ' + Object.keys(volumes).sort().join(', ')];\n}\nconsole.log(describe(compose).join('\\n'));",
          "walkthrough": [
            "Step 1: Imports the YAML reader.",
            "Step 2: Starts a Compose document with its service definitions.",
            "Step 3: Declares the server service.",
            "Step 4: Chooses the folder used to build the server.",
            "Step 5: Documents the host-to-container port mapping.",
            "Step 6: Sets the database address for the server process.",
            "Step 7: Requests that mongo start before api.",
            "Step 8: Declares the database service.",
            "Step 9: Chooses its database image.",
            "Step 10: Attaches storage at the database file path.",
            "Step 11: Starts the top-level volume declarations.",
            "Step 12: Declares data and closes the JavaScript string.",
            "Step 13: Limits this helper to this simple dependency form.",
            "Step 14: Defines a helper that summarizes the recipe.",
            "Step 15: Reads services and declared storage from the document.",
            "Step 16: Reads the single prerequisite for api.",
            "Step 17: Returns startup order, build folder, and declared storage names.",
            "Step 18: Prints the three summary lines.",
            "Step 19: The output is mongo starts before api; build: ./server; storage: data."
          ],
          "output": "mongo starts before api\nbuild: ./server\nstorage: data"
        },
        {
          "title": "Fix the readiness assumption",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst broken = `services: {api: {image: 'server:1.0', depends_on: [mongo]}, mongo: {image: 'mongo:8'}}`;\nconst fixed = `services:\n  api:\n    image: server:1.0\n    depends_on:\n      mongo: {condition: service_healthy}\n  mongo:\n    image: mongo:8\n    healthcheck:\n      test: [\"CMD\", \"mongosh\", \"--quiet\", \"--eval\", \"quit(db.adminCommand({ping:1}).ok ? 0 : 1)\"]\n      interval: 5s\n      timeout: 3s\n      retries: 10`;\n// Handles only api depending on mongo, in short or healthy form.\nfunction rule(text) {\n  const { api, mongo } = parse(text).services;\n  const dependency = api.depends_on;\n  return !Array.isArray(dependency) && dependency.mongo.condition === 'service_healthy' && mongo.healthcheck\n    ? 'waits for database health' : 'waits only for database start';\n}\nconsole.log('Before: ' + rule(broken));\nconsole.log('After: ' + rule(fixed));",
          "walkthrough": [
            "Step 1: Imports the YAML reader.",
            "Step 2: Stores a file with startup ordering but no readiness requirement.",
            "Step 3: Starts the corrected Compose text.",
            "Step 4: Declares the server service.",
            "Step 5: Selects the server image so this service has a runnable definition.",
            "Step 6: Begins its dependency settings.",
            "Step 7: Requires mongo to be healthy before api starts.",
            "Step 8: Declares the database service.",
            "Step 9: Chooses the database image.",
            "Step 10: Starts the database healthcheck settings.",
            "Step 11: Uses a database ping with a failing exit status when the ping is unsuccessful.",
            "Step 12: Runs the check at five-second intervals.",
            "Step 13: Limits each check to three seconds.",
            "Step 14: Allows ten failed checks before marking unhealthy and closes the string.",
            "Step 15: States the narrow dependency forms inspected by this helper.",
            "Step 16: Defines the dependency rule reader.",
            "Step 17: Reads both service definitions.",
            "Step 18: Reads the server dependency form.",
            "Step 19: Checks for the healthy condition and an accompanying healthcheck definition.",
            "Step 20: Chooses the description of the requested waiting behavior.",
            "Step 21: Prints the buggy configuration rule.",
            "Step 22: Prints the corrected configuration rule.",
            "Step 23: The output is Before: waits only for database start; After: waits for database health."
          ],
          "output": "Before: waits only for database start\nAfter: waits for database health"
        }
      ],
      "keyPoints": [
        "Compose groups service settings in compose.yaml.",
        "Use build for local source and image for an existing image.",
        "Short depends_on orders startup without waiting for readiness.",
        "Use service_healthy with a dependency healthcheck when readiness matters.",
        "Ordinary down preserves named volumes; down -v removes managed storage.",
        "Interpolation inputs and container environment settings are separate concerns."
      ],
      "commonMistakes": [
        "Assuming short depends_on waits for successful database connections creates startup races.",
        "Using localhost for a separate database container sends requests back to the server container.",
        "Running down -v casually can erase database files.",
        "Assuming .env automatically fills every container environment misses the need for explicit settings."
      ],
      "links": [
        {
          "title": "Run a multi-container app with Compose",
          "url": "https://docs.docker.com/learn/content/run-a-multi-container-app-with-compose/?path=get-started-with-docker-containers",
          "kind": "article",
          "language": "English",
          "why": "Builds a small multi-service setup and explains the daily commands."
        }
      ]
    },
    {
      "topicId": "dk-networks",
      "summary": "Container networks let related programs reach each other using names. Use a shared network and the destination container port for internal requests.",
      "syntax": [
        {
          "title": "Shell commands: create and join a network",
          "language": "javascript",
          "code": "const create = 'docker network create backend';\nconst database = 'docker run -d --name mongo --network backend mongo:8';\nconst server = 'docker run -d --name api --network backend -p 5000:5000 server:1.0';",
          "parts": [
            {
              "part": "docker network create backend",
              "meaning": "Creates a user-defined bridge network named backend."
            },
            {
              "part": "--network backend",
              "meaning": "Connects the container to backend."
            },
            {
              "part": "--name mongo",
              "meaning": "Gives the database a name other containers on backend can resolve."
            },
            {
              "part": "-p 5000:5000",
              "meaning": "Publishes server port 5000 through host port 5000."
            }
          ]
        },
        {
          "title": "Compose file: share a network and add an alias",
          "language": "javascript",
          "code": "const compose = `services:\n  api:\n    image: server:1.0\n    networks: [backend]\n  mongo:\n    image: mongo:8\n    networks:\n      backend: {aliases: [database]}\nnetworks:\n  backend: {}`;",
          "parts": [
            {
              "part": "networks: [backend]",
              "meaning": "Attaches this service to the declared backend network."
            },
            {
              "part": "aliases: [database]",
              "meaning": "Adds database as another name for mongo on backend."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Names act like an address book",
          "points": [
            "Think of rooms sharing a telephone directory: a room name helps you find the right extension. Containers on a shared user-defined network can similarly find each other by name.",
            "DNS is the system that turns a name into a network address. Docker provides a small DNS service on user-defined networks, so callers can use names instead of changing addresses.",
            "Use docker network create backend to create a user-defined bridge, a local network connecting containers on one Docker host. Attach both containers with --network backend to make that shared connection available."
          ]
        },
        {
          "heading": "Understand the two defaults",
          "points": [
            "Plain docker run uses the built-in default bridge when no network is selected. That bridge does not provide automatic name lookup between containers, unlike a user-defined bridge.",
            "Compose instead creates a user-defined default network for its services. Its usual name is projectname_default, where projectname comes from the Compose project name, commonly based on the containing folder.",
            "Service names become reachable names on the shared Compose network. A network alias is an extra name scoped to one network, useful when a caller expects a different database name."
          ]
        },
        {
          "heading": "Choose the destination address",
          "points": [
            "Inside api, localhost means api itself, not the host and not mongo. Use mongodb://mongo:27017 when the separate database service is named mongo and shares the network.",
            "The number 27017 is the database container port. Containers talking directly across their shared network use that internal port even when the host publishes it under another number.",
            "For example, a published mapping of 27018:27017 lets host clients use port 27018. It does not change the database address that api uses on the shared network."
          ]
        },
        {
          "heading": "Publish only for outside callers",
          "points": [
            "Publishing a port makes it reachable through a host address for host or outside clients, subject to binding and firewall settings. A firewall is a set of rules that allows or blocks network traffic.",
            "You do not need a published database port for api to reach mongo on their shared network. Publish the server port when a browser on the host needs to send requests.",
            "Containers without a shared network cannot communicate directly through isolated bridge networks. Published host ports can provide another route, so separate networks alone do not promise that every possible route is blocked."
          ]
        },
        {
          "heading": "Read the examples carefully",
          "points": [
            "The first helper reads a published port pair and separates the two meanings. Like checking the directory extension, choose the destination container number before trying an internal request.",
            "The second helper compares the explicitly named networks in a Compose file. It builds an address only when both listed services share one, keeping the connection requirement visible.",
            "Neither helper checks whether a server is listening or whether credentials are correct. After choosing the correct network and port, those separate settings still determine whether a real request succeeds."
          ]
        }
      ],
      "terms": [
        {
          "term": "DNS",
          "meaning": "A system that resolves names to network addresses."
        },
        {
          "term": "user-defined bridge",
          "meaning": "A network created by the user to connect containers on one Docker host."
        },
        {
          "term": "published port",
          "meaning": "A container port made reachable through a host address and port."
        },
        {
          "term": "network alias",
          "meaning": "An extra service name available within one specific network."
        },
        {
          "term": "localhost",
          "meaning": "The current container or machine as seen by the calling process."
        }
      ],
      "examples": [
        {
          "title": "Separate host and container ports",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst command = `docker run -p 27018:27017 mongo:8`;\n// Handles one unquoted -p hostPort:containerPort mapping only.\nfunction ports(text) {\n  const value = text.split(' -p ')[1].split(' ')[0];\n  return value.split(':').map(Number);\n}\nconst [host, container] = ports(command);\nassert.equal(container, 27017);\nconsole.log('Host client: ' + host);\nconsole.log('Shared-network client: ' + container);",
          "walkthrough": [
            "Step 1: Imports a built-in check for the destination port.",
            "Step 2: Stores a database command as text.",
            "Step 3: Limits parsing to a simple two-number port mapping.",
            "Step 4: Defines a helper that reads the mapping.",
            "Step 5: Finds the value after -p.",
            "Step 6: Converts the two written port numbers into numbers.",
            "Step 7: Labels the first port as host and the second as container.",
            "Step 8: Checks that the internal port remains 27017.",
            "Step 9: Prints the port a host client uses.",
            "Step 10: Prints the port another container uses.",
            "Step 11: The output is Host client: 27018; Shared-network client: 27017."
          ],
          "output": "Host client: 27018\nShared-network client: 27017"
        },
        {
          "title": "Find a shared Compose network",
          "language": "javascript",
          "environment": "node",
          "code": "import { parse } from 'yaml';\nconst compose = `services:\n  api: {image: 'server:1.0', networks: [backend]}\n  mongo: {image: 'mongo:8', networks: [backend]}\nnetworks:\n  backend: {}`;\n// Handles explicit network-name lists for these two services only.\nfunction address(text) {\n  const { api, mongo } = parse(text).services;\n  const shared = api.networks.filter(name => mongo.networks.includes(name));\n  return shared.length ? 'mongodb://mongo:27017' : 'No shared network';\n}\nconsole.log(address(compose));",
          "walkthrough": [
            "Step 1: Imports the YAML reader.",
            "Step 2: Starts a Compose document.",
            "Step 3: Connects the server service to backend.",
            "Step 4: Connects the database service to backend.",
            "Step 5: Begins the network declarations.",
            "Step 6: Declares backend and closes the string.",
            "Step 7: States the explicit network list forms this helper accepts.",
            "Step 8: Defines a helper for the database address.",
            "Step 9: Reads the two service definitions.",
            "Step 10: Finds network names present in both lists.",
            "Step 11: Returns the internal address only when a shared network exists.",
            "Step 12: Prints the database address.",
            "Step 13: The output is mongodb://mongo:27017."
          ],
          "output": "mongodb://mongo:27017"
        }
      ],
      "keyPoints": [
        "A user-defined bridge provides automatic container name lookup.",
        "Compose normally creates projectname_default for its services.",
        "Use the destination container port between containers.",
        "Inside a container, localhost points to that container.",
        "Publishing is for clients reaching a container through the host."
      ],
      "commonMistakes": [
        "Using a published host port for a direct container request targets the wrong port.",
        "Expecting automatic name lookup on the built-in default bridge confuses it with user-defined networks.",
        "Hardcoding a container address breaks connections when replacement changes that address."
      ],
      "links": [
        {
          "title": "Networking in Compose",
          "url": "https://docs.docker.com/compose/how-tos/networking/",
          "kind": "article",
          "language": "English",
          "why": "Explains service names, the default network, and internal versus host ports."
        }
      ]
    },
    {
      "topicId": "dk-health",
      "summary": "Health checks ask whether a container can answer requests. Restart policies decide what happens when its main program exits.",
      "syntax": [
        {
          "title": "Dockerfile: check an internal health address",
          "language": "javascript",
          "code": "const dockerfile = `FROM node:22-alpine\nHEALTHCHECK --interval=30s --timeout=3s --retries=3 --start-period=20s CMD curl -f http://localhost:5000/api/health || exit 1`;",
          "parts": [
            {
              "part": "FROM node:22-alpine",
              "meaning": "Choose the starting image for this Dockerfile fragment."
            },
            {
              "part": "HEALTHCHECK",
              "meaning": "Run a command inside the container to test whether it works."
            },
            {
              "part": "--interval=30s",
              "meaning": "Wait thirty seconds after each completed check before the next check, outside startup."
            },
            {
              "part": "--timeout=3s",
              "meaning": "Fail a check that takes longer than three seconds."
            },
            {
              "part": "--retries=3",
              "meaning": "Mark the container unhealthy after three counted failures in a row."
            },
            {
              "part": "--start-period=20s",
              "meaning": "Allow startup failures for twenty seconds; an early success ends this protection."
            },
            {
              "part": "curl -f http://localhost:5000/api/health || exit 1",
              "meaning": "Request the internal health address and return failure if the request fails; curl must be installed."
            }
          ]
        },
        {
          "title": "Shell command: restart after a failing exit",
          "language": "javascript",
          "code": "const command = `docker run --restart=on-failure:3\n  service-image`.replace(/\\n\\s*/g, ' ');",
          "parts": [
            {
              "part": "docker run",
              "meaning": "Create and start a container."
            },
            {
              "part": "--restart=on-failure:3",
              "meaning": "Retry at most three restarts after nonzero exits."
            },
            {
              "part": "service-image",
              "meaning": "Use your previously built image."
            }
          ]
        },
        {
          "title": "Compose file fragment: wait for a healthy dependency",
          "language": "javascript",
          "code": "const compose = `services:\n  web:\n    image: service-image\n    restart: unless-stopped\n    depends_on:\n      database:\n        condition: service_healthy`;\n// Add a database service with its own healthcheck.",
          "parts": [
            {
              "part": "restart: unless-stopped",
              "meaning": "Restart after exits, but preserve an intentional stop across Docker restarts."
            },
            {
              "part": "depends_on:",
              "meaning": "Declare another service that must start first."
            },
            {
              "part": "condition: service_healthy",
              "meaning": "Wait for the named dependency to become healthy before starting web."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Ask whether it works",
          "points": [
            "A container is an isolated place running a program. A health check tests its response, like checking a kitchen can serve food.",
            "A Dockerfile is a text recipe for building. Its HEALTHCHECK runs a command inside the container; that command must already be installed.",
            "The interval sets the gap between checks; timeout limits each check. Retries counts consecutive failures; start-period allows startup failures until success.",
            "The status begins as starting, becomes healthy after success, and becomes unhealthy after enough counted failures. The helper reads that kitchen-check recipe."
          ]
        },
        {
          "heading": "Restart after an exit",
          "points": [
            "A restart policy is a rule for starting again after the main program exits. Plain Docker reports unhealthy status without restarting automatically.",
            "The default no policy disables automatic restarts. The on-failure policy restarts after a nonzero exit and can limit attempts, such as on-failure:3.",
            "The always policy restarts after exits; manual stops wait until Docker restarts or you start it. Unlike always, unless-stopped preserves manual stops.",
            "Compose runs related containers together. Its depends_on with condition: service_healthy waits for a dependency to become healthy before starting the dependent service."
          ]
        }
      ],
      "terms": [
        {
          "term": "container",
          "meaning": "An isolated place that runs a program with its own view of files and networking."
        },
        {
          "term": "health check",
          "meaning": "A command that tests whether a running container can do useful work."
        },
        {
          "term": "Dockerfile",
          "meaning": "A text recipe that describes how to build an image."
        },
        {
          "term": "restart policy",
          "meaning": "A rule that decides whether Docker starts a container again after its main program exits."
        }
      ],
      "examples": [
        {
          "title": "Read a health check without running it",
          "language": "javascript",
          "environment": "node",
          "code": "import { strict as assert } from 'node:assert';\nconst dockerfile = `FROM node:22-alpine\\nHEALTHCHECK --interval=30s --timeout=3s --retries=3 --start-period=20s CMD curl -f http://localhost:5000/api/health || exit 1`;\n// Handles one single-line HEALTHCHECK with CMD, not HEALTHCHECK NONE.\nfunction readCheck(text) {\n  const line = text.split('\\n').find((line) => line.startsWith('HEALTHCHECK '));\n  assert.ok(line?.includes(' CMD '));\n  return line.slice(line.indexOf(' CMD ') + 5);\n}\nconsole.log(readCheck(dockerfile));",
          "walkthrough": [
            "Step 1: Import the built-in assertion tool to reject an unsupported input.",
            "Step 2: Store the two Dockerfile lines as text; no command runs.",
            "Step 3: Read the comment describing the small reader and its limits.",
            "Step 4: Define a helper that receives Dockerfile text.",
            "Step 5: Split the text into lines and find the health-check instruction.",
            "Step 6: Require the supported CMD form before reading its command.",
            "Step 7: Return the text after CMD, leaving the check options behind.",
            "Step 8: Print the extracted command so you can inspect the configured check.",
            "Step 9: The output is curl -f http://localhost:5000/api/health || exit 1."
          ],
          "output": "curl -f http://localhost:5000/api/health || exit 1"
        }
      ],
      "keyPoints": [
        "HEALTHCHECK runs inside the container; localhost reaches that same container.",
        "Install curl before using a curl check, or use an available runtime to make the request.",
        "A successful check sets healthy; the retry threshold applies to consecutive counted failures.",
        "Startup failures do not count during start-period, but an early successful check ends that protection.",
        "Restart policies react to exits; health status alone does not trigger a plain Docker restart.",
        "on-failure does not restart containers just because the Docker service restarts; always and unless-stopped differ after manual stops."
      ],
      "commonMistakes": [
        "Expecting unhealthy status to restart a container without another tool watching it.",
        "Using curl in a minimal image that does not contain curl.",
        "Expecting simple depends_on ordering to wait for readiness without condition: service_healthy."
      ],
      "links": [
        {
          "title": "Control startup and shutdown order in Compose",
          "url": "https://docs.docker.com/compose/how-tos/startup-order/",
          "kind": "article",
          "language": "English",
          "why": "Shows a concrete dependency and health-check example."
        }
      ]
    },
    {
      "topicId": "dk-registry",
      "summary": "A registry stores images so another machine can download them. Tags give images useful names, while digests identify exact published content.",
      "syntax": [
        {
          "title": "Shell commands: build, name, and push",
          "language": "javascript",
          "code": "const build = 'docker build -t ghcr.io/owner/server:1.4.0 .';\nconst tag = 'docker tag ghcr.io/owner/server:1.4.0 ghcr.io/owner/server:staging';\nconst login = 'docker login ghcr.io -u owner --password-stdin';\nconst push = 'docker push ghcr.io/owner/server:staging';",
          "parts": [
            {
              "part": "-t ghcr.io/owner/server:1.4.0",
              "meaning": "Names the built image with a registry, owner, repository, and version tag."
            },
            {
              "part": ".",
              "meaning": "Uses the current folder as the build context, the files available to the build."
            },
            {
              "part": "docker tag",
              "meaning": "Adds another local name for the same image."
            },
            {
              "part": "--password-stdin",
              "meaning": "Reads the login token from standard input instead of a command argument."
            },
            {
              "part": "docker push",
              "meaning": "Uploads the image identified by this name to the registry."
            }
          ]
        },
        {
          "title": "Shell commands: promote and pull",
          "language": "javascript",
          "code": "const promote = 'docker tag ghcr.io/owner/server:1.4.0 ghcr.io/owner/server:prod';\nconst push = 'docker push ghcr.io/owner/server:prod';\nconst pull = 'docker pull ghcr.io/owner/server:1.4.0';",
          "parts": [
            {
              "part": "ghcr.io/owner/server:prod",
              "meaning": "A moving production name attached to the already tested image."
            },
            {
              "part": "docker pull",
              "meaning": "Downloads the image selected by its registry reference."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Store packages where machines can fetch them",
          "points": [
            "Think of a warehouse with labels on sealed boxes. A registry is an image storage service; a repository is a named collection of images within that service.",
            "An image reference is the full address used to select an image. In ghcr.io/owner/server:1.4.0, ghcr.io identifies the registry, owner/server identifies the repository, and 1.4.0 is the tag.",
            "A tag is a movable name pointing to image content, like a warehouse shelf label. For ghcr.io/owner/name:tag, keep both owner and name lowercase to form a valid repository path."
          ]
        },
        {
          "heading": "Build and add names",
          "points": [
            "Use docker build -t name:tag . to build and name an image. The final dot selects the build context, the files available to the build, from the current folder.",
            "Use docker tag SOURCE TARGET to add another local name to the same image. This does not copy its layers, the stored filesystem changes that make up the image.",
            "A digest is a fixed identifier calculated from published content, commonly written sha256 followed by a long hexadecimal value. Adding another tag leaves that image content unchanged, so the same published manifest has the same digest."
          ]
        },
        {
          "heading": "Log in and upload",
          "points": [
            "Run docker login for the target registry before uploading private content. A token is a secret access credential; supply it through --password-stdin rather than writing it into a saved command.",
            "Use docker push with the complete target name to upload its image content and tag. Tagging locally does not upload anything, so other machines cannot see the new name until the push succeeds.",
            "A private image also requires authorized login when another machine pulls it. Public images can often be pulled without login, depending on the registry rules and limits."
          ]
        },
        {
          "heading": "Promote what passed testing",
          "points": [
            "Keep a version tag such as 1.4.0 alongside a moving tag such as staging or latest. Latest is simply a tag; it does not automatically mean the newest or safest version.",
            "For a small workflow, every push to master builds and pushes staging, then records the tested image digest. A version tag triggers promotion of that recorded image to prod instead of another build.",
            "Pull the recorded digest before adding prod, rather than assuming staging still points to the tested content. A later commit can move staging while a release is waiting."
          ]
        },
        {
          "heading": "Select a name or exact content",
          "points": [
            "Use docker pull repository:tag when you want the current content behind a name. Use docker pull repository@sha256:DIGEST with the actual digest when exact content matters.",
            "The warehouse comparison explains the second helper: several shelf labels can identify one sealed box. Its shared content identifier models promotion without rebuilding or duplicating the stored contents.",
            "Version tags are movable too unless registry policy prevents changes. Record a digest for deployment evidence, and use a new version name for a deliberately changed release."
          ]
        }
      ],
      "terms": [
        {
          "term": "registry",
          "meaning": "A service that stores images for upload and download."
        },
        {
          "term": "repository",
          "meaning": "A named collection of images within a registry."
        },
        {
          "term": "image reference",
          "meaning": "An address selecting image content by a repository and tag or digest."
        },
        {
          "term": "tag",
          "meaning": "A movable name that points to image content."
        },
        {
          "term": "digest",
          "meaning": "A fixed identifier calculated from published content."
        },
        {
          "term": "token",
          "meaning": "A secret credential granting permitted access to a registry."
        }
      ],
      "examples": [
        {
          "title": "Read a registry tag",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst command = `docker push ghcr.io/owner/server:1.4.0`;\n// Handles this explicit registry/repository:tag form, without digests.\nfunction reference(text) {\n  const value = text.split(' ')[2];\n  const colon = value.lastIndexOf(':');\n  return { repository: value.slice(0, colon), tag: value.slice(colon + 1) };\n}\nconst image = reference(command);\nassert.equal(image.tag, '1.4.0');\nconsole.log(image.repository);\nconsole.log('Tag: ' + image.tag);",
          "walkthrough": [
            "Step 1: Imports a built-in check for the tag.",
            "Step 2: Stores a push command without executing it.",
            "Step 3: States the explicit tagged form this helper accepts.",
            "Step 4: Defines a helper to read the stored reference.",
            "Step 5: Takes the reference after docker push.",
            "Step 6: Finds the final colon separating the tag.",
            "Step 7: Returns the repository address and tag separately.",
            "Step 8: Parses the stored command.",
            "Step 9: Checks the extracted version tag.",
            "Step 10: Prints the repository address.",
            "Step 11: Prints the version tag.",
            "Step 12: The output is ghcr.io/owner/server; Tag: 1.4.0."
          ],
          "output": "ghcr.io/owner/server\nTag: 1.4.0"
        },
        {
          "title": "Promote one content identity",
          "language": "javascript",
          "environment": "node",
          "code": "import assert from 'node:assert/strict';\nconst commands = `docker tag ghcr.io/owner/server:1.4.0 ghcr.io/owner/server:staging\ndocker tag ghcr.io/owner/server:1.4.0 ghcr.io/owner/server:prod`;\nconst names = new Map([['ghcr.io/owner/server:1.4.0', 'tested-content']]);\n// Models local name assignment for unquoted docker tag commands only.\nfunction addNames(text, table) {\n  for (const line of text.split('\\n')) {\n    const [, , source, target] = line.split(' ');\n    if (!table.has(source)) throw new Error('Unknown source');\n    table.set(target, table.get(source));\n  }\n}\naddNames(commands, names);\nassert.equal(new Set(names.values()).size, 1);\nconsole.log('Names: ' + names.size);\nconsole.log('Content identities: ' + new Set(names.values()).size);\nconsole.log('prod: ' + names.get('ghcr.io/owner/server:prod'));",
          "walkthrough": [
            "Step 1: Imports a built-in check for shared content.",
            "Step 2: Starts text that assigns staging to the versioned image.",
            "Step 3: Adds prod to that same source and closes the string.",
            "Step 4: Creates a local table with a readable stand-in for the tested content identity.",
            "Step 5: States that this models local tagging rather than registry operations.",
            "Step 6: Defines the helper that adds names.",
            "Step 7: Reads each stored tag command in order.",
            "Step 8: Extracts its source name and target name.",
            "Step 9: Rejects a command whose source has no known content.",
            "Step 10: Points the target name at the same content identity.",
            "Step 11: Applies both naming commands to the table.",
            "Step 12: Checks that all names still select one identity.",
            "Step 13: Prints how many names now exist.",
            "Step 14: Prints how many distinct content identities exist.",
            "Step 15: Prints the content selected by prod.",
            "Step 16: The output is Names: 3; Content identities: 1; prod: tested-content."
          ],
          "output": "Names: 3\nContent identities: 1\nprod: tested-content"
        }
      ],
      "keyPoints": [
        "Tagging adds a local name without copying image layers.",
        "Push uploads a named image; pull downloads selected content.",
        "Tags can move; digests identify fixed published content.",
        "Promote the tested image by recorded digest instead of rebuilding.",
        "Private pulls need credentials with read access."
      ],
      "commonMistakes": [
        "Treating latest as an automatic freshness guarantee confuses a tag name with a release policy.",
        "Rebuilding for production can change dependencies and produce different content from the tested image.",
        "Promoting the current staging tag without checking its digest can release an untested later build."
      ],
      "links": [
        {
          "title": "docker image tag",
          "url": "https://docs.docker.com/reference/cli/docker/image/tag/",
          "kind": "article",
          "language": "English",
          "why": "Breaks image names into parts and shows how to add a registry tag."
        }
      ]
    },
    {
      "topicId": "dk-security",
      "summary": "Keep images small, limit permissions, and keep secrets outside the built files. Pin and update the starting image deliberately.",
      "syntax": [
        {
          "title": "Dockerfile: use fewer rights and copy selected files",
          "language": "javascript",
          "code": "const dockerfile = `FROM node:22-alpine\nWORKDIR /srv\nCOPY --chown=node:node server.mjs ./\nUSER node\nCMD [\"node\", \"server.mjs\"]`;\n// This tiny server must use only built-in modules.",
          "parts": [
            {
              "part": "FROM node:22-alpine",
              "meaning": "Choose an Alpine-based Node 22 image; this moving tag is not an exact content pin."
            },
            {
              "part": "WORKDIR /srv",
              "meaning": "Set the directory used by later instructions and the running program."
            },
            {
              "part": "COPY --chown=node:node server.mjs ./",
              "meaning": "Copy only the named file and give the node user ownership."
            },
            {
              "part": "USER node",
              "meaning": "Run later commands and the final program as the existing node user."
            },
            {
              "part": "CMD [\"node\", \"server.mjs\"]",
              "meaning": "Start the copied server file by default."
            }
          ]
        },
        {
          "title": ".dockerignore fragment: exclude private and unneeded files",
          "language": "javascript",
          "code": "const dockerignore = `.env\n.git\nnode_modules`;",
          "parts": [
            {
              "part": ".env",
              "meaning": "Exclude this environment file so its secrets cannot be copied from the build context."
            },
            {
              "part": ".git",
              "meaning": "Exclude version history and repository metadata."
            },
            {
              "part": "node_modules",
              "meaning": "Exclude locally installed packages; install the needed packages during the build."
            }
          ]
        },
        {
          "title": "Shell command: scan an already built image",
          "language": "javascript",
          "code": "const command = `docker scout cves\n  service-image`.replace(/\\n\\s*/g, ' ');",
          "parts": [
            {
              "part": "docker scout cves",
              "meaning": "List known security problems found in image packages."
            },
            {
              "part": "service-image",
              "meaning": "Select the image to scan."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Pack fewer things",
          "points": [
            "An image is a read-only package of program files and tools. Like a lighter suitcase, fewer files make it easier to move.",
            "Smaller images download faster and can shorten a cold start. Fewer installed tools leave fewer known weaknesses, but size alone cannot prove safety.",
            "A base image is the starting package named by FROM. Alpine and slim variants save space, but check that needed libraries work.",
            "A multi-stage build uses separate build steps and copies only needed results into the final stage. Keep the Dockerfile short and clear."
          ]
        },
        {
          "heading": "Give fewer rights",
          "points": [
            "The root user has broad rights; USER node selects a user with fewer rights. The helper checks this suitcase label before packing.",
            "Secrets are private values such as passwords. Never store them in an image; .dockerignore excludes .env and .git from build input.",
            "Pinning chooses a specific version; node:22.11-alpine narrows changes compared with node:latest. A digest, a content fingerprint, fixes exact base-image contents.",
            "Scan for known weaknesses using docker scout or trivy, then update the base image. Avoid --privileged and exposing /var/run/docker.sock, the Docker control connection."
          ]
        }
      ],
      "terms": [
        {
          "term": "image",
          "meaning": "A read-only package containing program files and the tools needed to run them."
        },
        {
          "term": "base image",
          "meaning": "The starting image named by a FROM instruction."
        },
        {
          "term": "multi-stage build",
          "meaning": "A build with separate stages that can leave build tools out of the final image."
        },
        {
          "term": "digest",
          "meaning": "A content fingerprint that identifies exact image contents."
        }
      ],
      "examples": [
        {
          "title": "Read the final configured user",
          "language": "javascript",
          "environment": "node",
          "code": "import { strict as assert } from 'node:assert';\nconst dockerfile = `FROM node:22-alpine\\nUSER node\\nCMD [\"node\", \"server.mjs\"]`;\n// Handles one stage with explicit, single-line USER instructions only.\nfunction finalUser(text) {\n  const users = text.split('\\n').filter((line) => line.startsWith('USER '));\n  assert.ok(users.length > 0);\n  return users.at(-1).slice(5).trim();\n}\nconsole.log(finalUser(dockerfile));",
          "walkthrough": [
            "Step 1: Import the built-in assertion tool to check the supported input.",
            "Step 2: Store a tiny Dockerfile with an explicit user and a default command.",
            "Step 3: Read the comment limiting the helper to one stage with explicit USER instructions.",
            "Step 4: Define a helper that reads the configured user from text.",
            "Step 5: Split the text and keep lines that start with USER.",
            "Step 6: Require at least one explicit USER instead of guessing an inherited user.",
            "Step 7: Read the final USER value because later instructions replace earlier user choices in this stage.",
            "Step 8: Print the selected user; this reads a label and does not prove overall security.",
            "Step 9: The output is node."
          ],
          "output": "node"
        }
      ],
      "keyPoints": [
        "Prefer a compatible small base, multi-stage builds, and only the files required at runtime.",
        "USER node reduces rights after a break-in, but file ownership must still allow required reads and writes.",
        "Keep secrets out of COPY, ENV, and ARG; deleting a copied secret later does not erase earlier image contents.",
        "Version tags can move, including node:22.11-alpine; use a digest for exact contents and update it deliberately.",
        "Use COPY for local files; ADD from a URL introduces remote content that needs explicit trust and checksum verification.",
        "Scan with docker scout or trivy, update the base, and keep --privileged and /var/run/docker.sock out of ordinary containers."
      ],
      "commonMistakes": [
        "Treating a smaller image as proof that it has no security problems.",
        "Copying .env and deleting it later instead of excluding it before building.",
        "Using the historical node:22.11-alpine example as a current security recommendation.",
        "Mounting the Docker control connection into an ordinary service and giving it control over the host."
      ],
      "links": [
        {
          "title": "Building best practices",
          "url": "https://docs.docker.com/build/building/best-practices/",
          "kind": "article",
          "language": "English",
          "why": "Explains small bases, selected files, users, and deliberate version choices."
        }
      ]
    },
    {
      "topicId": "dk-debug",
      "summary": "Read output and exit information before changing configuration. Check networking, file access, and the main program when a container fails.",
      "explanation": [
        {
          "heading": "Read the clues",
          "points": [
            "Logs are saved program output, like a diary of events. docker logs -f follows new output; --tail 20 limits the initial lines.",
            "An exit code is a number returned when a program ends. docker ps -a includes exited containers and their exit status.",
            "Use docker exec -it name sh for an interactive shell, a place to type commands, inside a running container that includes sh.",
            "docker inspect shows state, exit code, environment settings, mounts, and ports. Mounts attach external files; ports are numbered network endpoints."
          ]
        },
        {
          "heading": "Connect clues to causes",
          "points": [
            "Use --format to select one inspection field. The diary helper reads a logs command; it explains the requested tail without contacting Docker.",
            "Code 0 means success; 1 usually means a general error. For docker run, 125 means Docker failed, 126 cannot execute, 127 cannot find.",
            "Signal codes name operating-system stop messages: 137 is 128 + 9, SIGKILL; 143 is 128 + 15, SIGTERM. Check evidence before blaming memory.",
            "An immediate exit often means the main program ended. For failed builds, docker build --progress=plain . shows detailed step output instead of compact progress."
          ]
        }
      ],
      "terms": [
        {
          "term": "logs",
          "meaning": "Saved output from a program that helps explain what happened."
        },
        {
          "term": "exit code",
          "meaning": "A number a program returns when it ends."
        },
        {
          "term": "mount",
          "meaning": "A connection that makes external files or storage available inside a container."
        },
        {
          "term": "signal",
          "meaning": "An operating-system message that asks or forces a program to react, often by stopping."
        }
      ],
      "examples": [
        {
          "title": "Read a request for recent logs",
          "language": "javascript",
          "environment": "node",
          "code": "import { strict as assert } from 'node:assert';\nconst command = `docker logs --tail 20 -f api`;\n// Handles exactly: docker logs --tail <nonnegative integer> -f <name>.\nfunction readLogRequest(text) {\n  const match = /^docker logs --tail (\\d+) -f (\\S+)$/.exec(text);\n  assert.ok(match, 'Unsupported command form');\n  return `Follow ${match[2]}, starting with at most ${match[1]} lines`;\n}\nconsole.log(readLogRequest(command));",
          "walkthrough": [
            "Step 1: Import the built-in assertion tool to reject unsupported command forms.",
            "Step 2: Store a command requesting recent output followed by new output from api.",
            "Step 3: Read the comment describing the exact command shape supported by the helper.",
            "Step 4: Define a helper that reads a logs command without running it.",
            "Step 5: Match the fixed flags and capture the requested line count and container name.",
            "Step 6: Stop with a clear error if the command has another shape.",
            "Step 7: Build a plain sentence from the captured values.",
            "Step 8: Print the sentence describing the requested log view.",
            "Step 9: The output is Follow api, starting with at most 20 lines."
          ],
          "output": "Follow api, starting with at most 20 lines"
        }
      ],
      "keyPoints": [
        "Start with docker ps -a and logs; use docker inspect --format '{{.State.ExitCode}}' name to select the exit code.",
        "A port is already allocated error means another container or program already uses that host port.",
        "A failing COPY may reference a file outside the build context, the files available to the builder, or excluded by .dockerignore.",
        "ECONNREFUSED means a connection was refused; localhost inside a container reaches itself, so check the destination service and address.",
        "An immediate exit follows the main program ending; permission denied may come from the configured user or mounted-file ownership.",
        "137 commonly indicates SIGKILL and can mean out of memory; inspect State.OOMKilled, while 143 commonly indicates SIGTERM during a normal stop."
      ],
      "commonMistakes": [
        "Trying docker exec on an exited container instead of reading its logs and inspection details.",
        "Assuming exit 137 proves memory exhaustion when another source can also send SIGKILL.",
        "Assuming every minimal image contains sh or a full set of debugging tools.",
        "Treating the docker run failure codes 125, 126, and 127 as ordinary application errors."
      ],
      "links": [
        {
          "title": "Running containers",
          "url": "https://docs.docker.com/engine/containers/run/",
          "kind": "article",
          "language": "English",
          "why": "Explains container commands, lifetime, and the special docker run exit codes."
        }
      ]
    },
    {
      "topicId": "dk-ci",
      "summary": "A pipeline can build an image and send it to a registry automatically. Publish trusted changes and promote the exact image that passed tests.",
      "syntax": [
        {
          "title": "Workflow fragment: log in to the registry",
          "language": "javascript",
          "code": "const expressions = { username: '${{ github.actor }}', password: '${{ secrets.GITHUB_TOKEN }}' };\nconst workflow = String.raw`permissions:\n  contents: read\n  packages: write\nsteps:\n  - uses: docker/login-action@v4\n    with:\n      registry: ghcr.io\n      username: ${expressions.username}\n      password: ${expressions.password}`;",
          "parts": [
            {
              "part": "packages: write",
              "meaning": "Allow the built-in job token to publish packages when repository and package access rules also permit it."
            },
            {
              "part": "docker/login-action@v4",
              "meaning": "Run the documented login action before publishing."
            },
            {
              "part": "registry: ghcr.io",
              "meaning": "Choose the destination registry for login."
            },
            {
              "part": "${{ secrets.GITHUB_TOKEN }}",
              "meaning": "Read the built-in job token without putting it in an image."
            }
          ]
        },
        {
          "title": "Workflow fragment: prepare the builder and publish",
          "language": "javascript",
          "code": "const steps = `- uses: docker/setup-buildx-action@v4\n- uses: docker/build-push-action@v7\n  with:\n    push: true\n    tags: ghcr.io/owner/service:tested\n    cache-from: type=gha\n    cache-to: type=gha,mode=max`;\n// Add these steps after login in a trusted push job.",
          "parts": [
            {
              "part": "docker/setup-buildx-action@v4",
              "meaning": "Prepare the builder used by the next action."
            },
            {
              "part": "docker/build-push-action@v7",
              "meaning": "Build the image and optionally publish it."
            },
            {
              "part": "push: true",
              "meaning": "Publish the built image to the listed destination tags."
            },
            {
              "part": "tags: ghcr.io/owner/service:tested",
              "meaning": "Provide a lowercase image name and a tag; replace this sample destination with your own."
            },
            {
              "part": "cache-from: type=gha",
              "meaning": "Read build results saved by earlier workflow runs."
            },
            {
              "part": "cache-to: type=gha,mode=max",
              "meaning": "Save reusable results from all build stages when cache writes are allowed."
            }
          ]
        },
        {
          "title": "Shell command: promote the tested image without rebuilding",
          "language": "javascript",
          "code": "const source = 'ghcr.io/owner/service@sha256:<tested-digest>';\nconst command = `docker buildx imagetools create --tag ghcr.io/owner/service:prod ${source}`;\n// Replace <tested-digest> with the digest recorded after tests.",
          "parts": [
            {
              "part": "sha256:<tested-digest>",
              "meaning": "Replace this placeholder with the recorded fingerprint of the tested image."
            },
            {
              "part": "docker buildx imagetools create",
              "meaning": "Create a registry reference from existing image content rather than running a new build."
            },
            {
              "part": "--tag ghcr.io/owner/service:prod",
              "meaning": "Point the production tag at that tested content."
            },
            {
              "part": "${source}",
              "meaning": "Insert the exact tested source reference into the command string."
            }
          ]
        }
      ],
      "explanation": [
        {
          "heading": "Build and send",
          "points": [
            "CI means automatic checks after code changes. A pipeline is their ordered steps, like a packing line that labels a finished box.",
            "A registry stores images for download. docker/login-action logs in to ghcr.io with the built-in GITHUB_TOKEN; the job needs permissions packages: write.",
            "docker/setup-buildx-action prepares the builder, the tool that follows a Dockerfile. docker/build-push-action builds and sends images when push: true is set.",
            "A tag is a readable label for image contents. The tags input lists destinations; the helper reads one box label from that input."
          ]
        },
        {
          "heading": "Publish trusted results",
          "points": [
            "Use branch names, version tags, or commit SHA values, the identifiers of saved code changes, as image tags. Keep image names lowercase.",
            "Build once and promote: a second workflow handles a version-tag push and adds prod to the tested image digest without rebuilding.",
            "A build cache saves reusable build results. Set cache-from and cache-to with type=gha to share these results between workflow runs with suitable access.",
            "Build arguments are build-time values, not safe secret storage. Secret mounts provide private files temporarily during building; never publish images from fork pull requests."
          ]
        }
      ],
      "terms": [
        {
          "term": "CI",
          "meaning": "Automatic checks that run after code changes."
        },
        {
          "term": "registry",
          "meaning": "A service that stores images so other machines can download them."
        },
        {
          "term": "tag",
          "meaning": "A readable label pointing to image contents that can later be moved."
        },
        {
          "term": "build cache",
          "meaning": "Saved build results that can be reused to avoid repeating unchanged work."
        }
      ],
      "examples": [
        {
          "title": "Read a single publication tag",
          "language": "javascript",
          "environment": "node",
          "code": "import { strict as assert } from 'node:assert';\nconst step = `- uses: docker/build-push-action@v7\\n  with:\\n    push: true\\n    tags: ghcr.io/owner/service:abc123`;\n// Handles one unquoted, single-line tags value, not general YAML.\nfunction readTag(text) {\n  const match = /^    tags: (\\S+)$/m.exec(text);\n  assert.ok(match, 'Expected one plain tag');\n  return match[1];\n}\nconsole.log(readTag(step));",
          "walkthrough": [
            "Step 1: Import the built-in assertion tool to check the supported fragment.",
            "Step 2: Store one workflow step with publishing enabled and a single image tag.",
            "Step 3: Read the comment explaining that this is a narrow reader rather than a YAML parser.",
            "Step 4: Define a helper that receives the workflow fragment as text.",
            "Step 5: Find the tags line at the shown indentation and capture its single value.",
            "Step 6: Reject input without a matching single-line tag.",
            "Step 7: Return the captured destination without changing its spelling.",
            "Step 8: Print the registry, image name, and tag that this step would publish.",
            "Step 9: The output is ghcr.io/owner/service:abc123."
          ],
          "output": "ghcr.io/owner/service:abc123"
        }
      ],
      "keyPoints": [
        "Log in before pushing; GITHUB_TOKEN requires packages: write and access to the destination package.",
        "Prepare Buildx, then build-push-action uses push: true and tags to publish the image.",
        "Use lowercase image names and valid tags derived from a branch, version tag, or commit SHA; replace unsupported branch characters.",
        "Record the tested digest and let a version-tag workflow assign prod to it instead of rebuilding.",
        "cache-from and cache-to with type=gha reuse build results; cache export requires write access.",
        "Supply build secrets through temporary secret mounts, which expose private inputs during selected build steps, never through build arguments."
      ],
      "commonMistakes": [
        "Pushing from fork pull requests or giving untrusted code publishing credentials.",
        "Using an uppercase repository owner in the image name without converting it to lowercase.",
        "Rebuilding for production and assuming the result equals the image that passed tests.",
        "Treating the small workflow fragments as a complete workflow without a job, runner, trigger, and access rules."
      ],
      "links": [
        {
          "title": "Docker Build GitHub Actions",
          "url": "https://docs.docker.com/build/ci/github-actions/",
          "kind": "article",
          "language": "English",
          "why": "Introduces the build actions and links to small workflow examples."
        }
      ]
    }
  ];
