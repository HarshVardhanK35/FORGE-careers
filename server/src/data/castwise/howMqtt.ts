// How CastWise works, chapter 5: MQTT, WebSockets and TLS. Written from the real code (server: mqttService, heartbeatListener,
// manifestService; client: useScreenConnection, screenLogPull, storageReport) and the deployment notes of the project (EMQX Cloud, the
// topic prefix, the ports). The general parts (how the protocols work) are standard knowledge, written from the basics.

import type { CastwiseSection } from "./types";

export const HOW_MQTT: CastwiseSection = {
  id: "mqtt",
  heading: "5. MQTT, WebSockets and TLS: how the server and the screens talk",
  short: "5. MQTT, WebSockets, TLS",
  blocks: [
    {
      type: "p",
      text: "CastWise has two ways of talking. Normal screens of the app use HTTP: the browser asks, the server answers. But a TV must be told things **when they happen** (a new playlist, a take over, a refresh), and the server must know that a TV is alive. That is done with **MQTT**, carried over **WebSockets** in the browser and protected by **TLS**. This chapter teaches each of the three from the basics, then shows how CastWise uses them, which is also what interviewers ask about.",
    },

    { type: "h4", text: "Why not just ask the server again and again?" },
    {
      type: "p",
      text: "Imagine 50 screens that each ask the server \"anything new for me?\" every 5 seconds. That is 50 times 17,280 requests a day, about **864,000 requests a day**, and almost every answer is \"no\". It also means up to 5 seconds of delay before a change appears. With MQTT, the screen opens one connection and waits; the server pushes a message **the moment** something changes, and the connection costs almost nothing while it is quiet.",
    },

    { type: "h4", text: "MQTT from the basics" },
    {
      type: "p",
      text: "MQTT is a small messaging protocol made for devices and bad networks. It works by **publish and subscribe**: nobody talks to anybody directly. Everybody talks to a **broker**, a server whose only job is to receive messages and pass them on. CastWise uses **EMQX Cloud** as the broker (a local Mosquitto is used on a laptop).",
    },
    {
      type: "list",
      items: [
        "**Client:** anything that connects to the broker. The CastWise server is a client, and so is every TV page.",
        "**Topic:** the name of a channel, written in levels separated by slashes, for example `devices/64f1.../manifest`. Topics need not be created; the first message or subscription creates them.",
        "**Publish:** send a message (any bytes, in CastWise a JSON text) to a topic. **Subscribe:** tell the broker \"send me everything published to this topic\". The broker pushes each message to all current subscribers.",
        "**Wildcards in a subscription:** `+` matches one level and `#` matches everything below. The server subscribes to `devices/+/heartbeat` to hear the heartbeat of every screen with one subscription.",
        "**Publisher and subscriber do not know each other.** The server never knows how many screens listen; a screen never knows who sent a message. That is why it scales well and why the broker must be protected.",
        "**It is light:** the smallest packet header is 2 bytes, and a connection sends only a tiny \"ping\" while idle.",
      ],
    },
    {
      type: "lifelines",
      label: "How a new manifest reaches a TV, and how the heartbeat reaches the server",
      actors: ["Server", "Broker", "TV screen"],
      steps: [
        { from: "TV screen", to: "Broker", text: "subscribe: manifest, control" },
        { from: "Server", to: "Broker", text: "publish manifest (retained)" },
        { from: "Broker", to: "TV screen", text: "pushes the manifest", reply: true },
        { from: "TV screen", to: "Broker", text: "publish heartbeat (10 s)" },
        { from: "Broker", to: "Server", text: "pushes the heartbeat", reply: true },
        { from: "Server", to: "Server", text: "lastSeenAt = now" },
      ],
    },

    { type: "h4", text: "The features of MQTT that CastWise uses (and the ones it does not)" },
    {
      type: "table",
      head: ["Feature", "What it means", "In CastWise"],
      rows: [
        ["QoS 0, \"at most once\"", "Send it once and forget it. It can be lost, never repeated", "The default. The manifest, the control messages and the heartbeat use it"],
        ["QoS 1, \"at least once\"", "The receiver confirms (PUBACK); the sender repeats until it is confirmed. It can arrive twice", "The screen's status report and the pull-logs messages"],
        ["QoS 2, \"exactly once\"", "A four-step handshake so a message arrives once. The slowest", "Not used"],
        ["Retained message", "The broker keeps the **last** retained message of a topic and gives it at once to every new subscriber", "The manifest and the status report are retained; the heartbeat and control messages are not"],
        ["Keepalive", "The client promises to send something (a ping if nothing else) within this time. If the broker hears nothing for about 1.5 times that time, it drops the connection", "10 seconds on the screen, so a dead connection is noticed in seconds"],
        ["Clean session", "Whether the broker forgets the client's subscriptions and queued messages when it disconnects", "The default (clean): the page subscribes again on every connect"],
        ["Last Will and Testament", "A message the broker publishes for a client that vanished without saying goodbye", "Not used (the heartbeat does the job; see the improvements)"],
        ["Client id", "The name of the connection. A second connection with the same id throws out the first", "A random id from the library, so connections never collide"],
        ["Username and password", "Checked by the broker when connecting", "One broker user for each environment"],
      ],
    },
    {
      type: "note",
      label: "Why the manifest is retained and the heartbeat is not",
      text: "A message reaches only the clients that are subscribed at that moment. A TV that reconnects a few seconds late would miss the manifest, so it is published **retained**: the broker hands the last one to every new subscriber, and the screen gets its playlist at once (the page ignores the same manifest when it arrives again). A retained **heartbeat** would be wrong: a new subscriber would receive the last-ever heartbeat and think a dead screen was alive.",
    },
    {
      type: "table",
      head: ["Topic", "Who sends", "Who listens", "Kept by the broker?", "What it carries"],
      rows: [
        ["`devices/<id>/manifest`", "Server", "The TV", "Yes (retained)", "What to play: the playlists, the content and the time windows"],
        ["`devices/<id>/control`", "Server", "The TV", "No", "Orders: `disconnect`, `reconnect`, `refresh`, `pullLogs`"],
        ["`devices/<id>/heartbeat`", "The TV", "Server", "No", "\"I am alive\" every 10 seconds"],
        ["`devices/<id>/status`", "The TV", "The owner's Player page", "Yes (retained, QoS 1)", "Browser, free space and saved files"],
        ["`devices/<id>/logs/<requestId>`", "The TV", "The owner's page", "No (QoS 1)", "The screen's log, in parts, for \"Pull logs\""],
      ],
    },
    {
      type: "p",
      text: "Every topic starts with a **prefix** from an environment variable (`stg/` on staging, nothing on prod). Staging and prod share one broker deployment, and the prefix keeps their messages apart.",
    },

    { type: "h4", text: "WebSockets from the basics" },
    {
      type: "p",
      text: "HTTP is request and answer: the server can never speak first. A **WebSocket** is a connection that starts as an HTTP request and then becomes a **two-way channel** that stays open, where either side can send at any time.",
    },
    {
      type: "steps",
      title: "How a WebSocket starts and runs",
      items: [
        "The browser sends a normal HTTP request with the headers `Upgrade: websocket`, `Connection: Upgrade` and a random `Sec-WebSocket-Key`. It can also name a subprotocol (for MQTT it is `mqtt`).",
        "The server answers **101 Switching Protocols** with a `Sec-WebSocket-Accept` value calculated from that key. This proves that it really understands WebSockets.",
        "From now on the same TCP connection no longer carries HTTP. It carries small **frames**: text, binary, ping, pong and close. Each frame has a tiny header, so messages are cheap.",
        "Either side can send a frame whenever it wants. Ping and pong frames check that the other side is still there.",
        "A close frame ends it cleanly. If the network dies, there is no close frame, which is why heartbeats and keepalives exist.",
      ],
    },
    {
      type: "p",
      text: "**Why CastWise needs WebSockets for MQTT:** MQTT was made for a raw TCP connection, and **a browser cannot open a raw TCP connection**. It can only use HTTP and WebSockets. So the broker listens on a WebSocket port as well, the page speaks MQTT inside binary WebSocket frames, and the broker unpacks it. The CastWise server, which runs in Node and can open TCP, connects the plain way.",
    },

    { type: "h4", text: "MQTT and WebSockets are different things" },
    {
      type: "table",
      head: ["", "MQTT", "WebSocket"],
      rows: [
        ["What it is", "A messaging protocol (the **language**)", "A transport channel (the **road**)"],
        ["What it gives", "Topics, publish and subscribe, QoS, retained messages, keepalive, last will", "A raw two-way pipe of messages with no meaning of its own"],
        ["Needs a broker?", "Yes, the broker routes the messages", "No, it is a direct line between a browser and a server"],
        ["Who handles delivery rules?", "The protocol (QoS, sessions)", "You, in your own code"],
        ["Rides on", "TCP (and so also inside a WebSocket)", "HTTP, then TCP"],
        ["Typical use", "Devices, sensors, signage, notifications", "Chat, live dashboards, games, collaboration"],
      ],
    },
    {
      type: "p",
      text: "They are not rivals; in CastWise one runs inside the other. If you had written plain WebSockets, you would have to invent topics, confirmations, reconnects and \"last message\" yourself. A library such as **Socket.IO** does part of that on top of WebSockets (rooms, automatic reconnect), but it is not MQTT and needs its own server.",
    },
    {
      type: "table",
      head: ["Way of pushing news", "How it works", "When it fits"],
      rows: [
        ["Polling", "Ask again every N seconds", "Simple, rare changes (the pairing status)"],
        ["Long polling", "Ask, and the server holds the answer until there is news", "Old browsers, no WebSocket available"],
        ["Server-Sent Events", "One HTTP response that stays open; the server keeps writing; one direction only", "Live feeds and notifications to a browser"],
        ["WebSockets", "A two-way channel that stays open", "Chat, games, live editing"],
        ["MQTT", "Publish and subscribe through a broker, with delivery rules", "Many devices, bad networks, small messages"],
      ],
    },

    { type: "h4", text: "TLS from the basics" },
    {
      type: "p",
      text: "Anything sent over a network can be read or changed on the way unless it is protected. **TLS** (Transport Layer Security, the successor of SSL) gives a connection three things: **encryption** (nobody can read it), **integrity** (nobody can change it without being noticed) and **authentication** (you are talking to the real server, not an imposter). It is the \"S\" in HTTPS, in `mqtts` and in `wss`.",
    },
    {
      type: "lifelines",
      label: "The TLS 1.3 handshake in one round trip (simplified)",
      actors: ["Client", "Server"],
      steps: [
        { from: "Client", to: "Server", text: "ClientHello + key share" },
        { from: "Server", to: "Client", text: "ServerHello + certificate", reply: true },
        { from: "Client", to: "Client", text: "check the certificate" },
        { from: "Client", to: "Server", text: "Finished (encrypted)" },
        { from: "Server", to: "Client", text: "encrypted data from here", reply: true },
      ],
    },
    {
      type: "list",
      items: [
        "**Asymmetric and symmetric:** at the start, the two sides use public-key maths (an ephemeral Diffie-Hellman exchange) to agree on a secret nobody else can compute. After that they use that secret with a fast symmetric cipher for all the data. The slow part happens once.",
        "**The certificate:** the server sends a certificate that says \"this public key belongs to this domain name\", signed by a **Certificate Authority (CA)** that the client already trusts. The client checks the signature chain (the server's certificate, an intermediate, a root in the system's trust store), the domain name and the dates. If any check fails, the connection is refused.",
        "**Forward secrecy:** the session keys are made fresh for each connection and thrown away afterwards, so a stolen server key cannot decrypt old recordings.",
        "**Versions:** SSL 2 and 3 and TLS 1.0 and 1.1 are broken or deprecated. **TLS 1.2** is still common. **TLS 1.3** (2018) is faster (one round trip, or none when resuming) and removes the weak options.",
        "**Where it ends:** TLS is usually \"terminated\" at the edge. Render's proxy ends the TLS of the CastWise website and API; EMQX ends the TLS of the MQTT connections.",
      ],
    },
    {
      type: "table",
      head: ["TLS setup", "Who proves who they are", "Used for"],
      rows: [
        ["One-way TLS (server authentication)", "Only the server shows a certificate. The client proves itself another way, for example a username and password", "Websites, and CastWise's MQTT connections"],
        ["Mutual TLS (mTLS, two-way)", "Both sides show certificates, so the broker knows exactly which device connected", "Fleets of devices, internal services, banks"],
        ["Pre-shared key (PSK)", "Both sides already hold a secret key, with no certificates", "Tiny devices that cannot do certificate maths"],
        ["Self-signed certificate", "The server signs its own certificate, so a client must be told to trust it", "Local testing, never public sites"],
      ],
    },

    { type: "h4", text: "The ways to connect to a broker, and which one CastWise uses where" },
    {
      type: "graph",
      label: "Who connects to the broker, and how",
      width: 360,
      height: 190,
      nodes: [
        { id: "broker", label: "Broker", sub: "EMQX Cloud", x: 180, y: 36, w: 120 },
        { id: "tv", label: "TV page", sub: "in a browser", x: 76, y: 148, w: 120 },
        { id: "server", label: "Server", sub: "Node on Render", x: 284, y: 148, w: 120 },
      ],
      edges: [
        { from: "tv", to: "broker", label: "wss :8084", lx: 70, ly: 96 },
        { from: "server", to: "broker", label: "mqtts :8883", lx: 292, ly: 96 },
      ],
    },
    {
      type: "table",
      head: ["Address", "Carried by", "Encrypted?", "Usual port", "In CastWise"],
      rows: [
        ["`mqtt://`", "Plain TCP", "No", "1883", "Local development only (a local Mosquitto)"],
        ["`mqtts://`", "TCP with TLS", "Yes", "8883", "The server to EMQX Cloud (`mqtts://<host>:8883`)"],
        ["`ws://`", "A WebSocket over plain HTTP", "No", "80 (Mosquitto often 9001, EMQX 8083)", "Local development only (`ws://localhost:9001`)"],
        ["`wss://`", "A WebSocket over TLS", "Yes", "443 (EMQX 8084)", "The TV page to EMQX Cloud (`wss://<host>:8084/mqtt`)"],
        ["MQTT over QUIC", "QUIC (UDP, with TLS 1.3 built in)", "Yes", "Broker specific", "Not used; a newer option for bad mobile networks"],
      ],
    },
    {
      type: "list",
      items: [
        "**So there are four everyday ways:** two plain ones (`mqtt`, `ws`) and the same two with TLS (`mqtts`, `wss`), plus MQTT over QUIC as a newer fifth.",
        "**Mixed content:** a page loaded over `https://` is not allowed to open a plain `ws://` connection; the browser blocks it. That is why the deployed TV page must use `wss://`.",
        "**The layers, from the bottom:** for `mqtts` the order is TCP, then TLS, then MQTT. For `wss` it is TCP, then TLS, then an HTTP upgrade, then the WebSocket, then MQTT inside it.",
        "**The browser uses the 8084 address,** not 8883, because it cannot open a raw TCP connection.",
        "**Local development has a fallback:** if no broker address is set, the page tries `ws://localhost:9001`. A deployed build always sets the real address at build time.",
      ],
    },

    { type: "h4", text: "What happens when the connection drops" },
    {
      type: "steps",
      title: "How CastWise survives a bad network",
      items: [
        "The page's MQTT library retries by itself every **2 seconds** (`reconnectPeriod`). The page logs this once, not at every try.",
        "A 10-second keepalive means a silently broken connection (a pulled cable, a Wi-Fi that stopped) is found in about 10 to 15 seconds, and the page marks itself offline.",
        "While offline, the TV keeps playing the saved playlist (the offline chapter).",
        "On reconnect the page subscribes again. The broker hands over the retained manifest. If it is the same as the one playing, the page ignores it, so playback does not restart.",
        "A control message sent while the TV was away is gone: control messages are not retained. That is why the take over is a gap (chapter 4).",
      ],
    },

    { type: "h4", text: "Why it is built this way" },
    {
      type: "table",
      head: ["Choice", "The reason", "What it costs"],
      rows: [
        ["MQTT, not polling", "Instant changes, almost no traffic when nothing happens, built for many small devices", "A broker to run or rent, and a new protocol to learn"],
        ["A hosted broker (EMQX Cloud free tier)", "Running Mosquitto on Render used up the free bandwidth quota; the hosted plan is free and keeps itself alive", "Limits: about 1 GB of traffic and 1 million session minutes a month"],
        ["MQTT over WebSocket for the TV page", "A browser cannot use raw TCP", "A second port and some extra framing"],
        ["TLS (`mqtts`, `wss`) in deployment", "The broker password and the manifests must not travel in the clear", "Certificates must stay valid; a wrong clock on a TV breaks the check"],
        ["A topic prefix for the environment", "The free plan allows one deployment, so staging and prod share it", "Isolation depends on the prefix and on the broker's access rules"],
        ["Retained manifest, QoS 0 control", "A screen that reconnects needs the latest playlist; an order that is no longer fresh must not be replayed", "A lost control message is never repeated"],
      ],
    },

    { type: "h4", text: "Questions you will have, answered" },
    {
      type: "list",
      items: [
        "**What does QoS 1 cost over QoS 0?** An extra confirmation packet per message, and the chance that a message arrives twice, so the receiver must cope with duplicates.",
        "**Is the order of messages kept?** On one connection and one topic, yes, in the normal case. There is no ordering promise across topics.",
        "**What if the broker is down?** The TVs keep playing what they have, the server cannot push anything, and both sides reconnect when the broker returns. Retained messages survive only if the broker keeps them (a cloud broker does).",
        "**Why does the server use one client for everything?** A client is one connection and can publish and subscribe at once. Opening one per request would be slow and would flood the broker.",
        "**Can anyone subscribe to my topics?** Only with the broker login, but the login is in the browser build (see the issues).",
        "**What does \"session minutes\" mean on the free plan?** The total time connections stay open. A screen that is online all month uses about 43,200 session minutes, so one million minutes cover roughly 23 always-on screens.",
        "**What is the difference between `mqtts` and `wss`?** Both are encrypted with TLS. `mqtts` is MQTT directly on TLS over TCP (for programs); `wss` is MQTT inside a WebSocket over TLS (for browsers).",
      ],
    },

    { type: "h4", text: "What you can learn from this chapter (the basics of each idea)" },
    {
      type: "list",
      items: [
        "**Publish and subscribe against request and response:** in request and response, a client asks one server. In publish and subscribe, senders and receivers are decoupled by a broker; neither knows the other. This is the base of event-driven systems.",
        "**Message brokers compared:** MQTT brokers (Mosquitto, EMQX, HiveMQ) are light and made for devices. **RabbitMQ** (AMQP) is a general queue with routing rules. **Kafka** is a durable log of events for large data streams. **Redis pub/sub** is simple and in-memory. Choose by scale, durability and device type.",
        "**Delivery guarantees:** at most once, at least once, exactly once. At least once with a safe repeat (an idempotent receiver) is the usual practical answer.",
        "**Networking layers:** IP finds the machine, TCP gives a reliable stream, TLS adds privacy, HTTP and WebSocket and MQTT are the languages on top. Knowing the order explains most connection problems.",
        "**TCP and UDP:** TCP repeats lost data and keeps order; UDP does not and is faster for live media and for QUIC and HTTP/3.",
        "**Public key infrastructure (PKI):** certificates, certificate authorities and the trust store, and why a wrong clock or an expired certificate breaks HTTPS.",
        "**Ports and URLs:** 80 and 443 for the web, 1883 and 8883 for MQTT. A URL scheme (`https`, `wss`, `mqtts`) says which stack to use.",
        "**Mixed content and CORS are different things:** mixed content is the browser blocking a plain connection from a secure page; CORS is the browser protecting one site's data from another site. Do not mix them up in an interview.",
        "**Capacity thinking:** work out connections, messages per second and bytes. The 864,000 requests a day against one open connection is the kind of calculation that justifies a design.",
      ],
    },

    { type: "h4", text: "Issues I can find in how CastWise uses MQTT (state them only if you are asked)" },
    {
      type: "list",
      items: [
        "**The broker user and password are in the browser build.** They are Vite variables (`VITE_MQTT_USERNAME`, `VITE_MQTT_PASSWORD`), and everything in a Vite build is readable by anyone who opens the developer tools. The login is a shared key, not a secret.",
        "**What that login can do depends on the broker's access rules,** which are not in the repository. If it may subscribe to `#`, a holder can read every screen's manifest (the content addresses and the app settings, which include the owner's ids) and publish fake heartbeats or `disconnect` orders to any screen.",
        "**Staging and prod share one deployment and are kept apart by a prefix only.** Unless each login is limited to its own prefix, a staging login could touch prod topics.",
        "**There is no per-device identity on the broker.** All screens of an environment use one login, so a message cannot be tied to one screen and one screen cannot be cut off.",
        "**The manifest contains whole content documents,** retained on the broker, readable by every subscriber.",
        "**Control messages are QoS 0 and not retained,** so a take over or a refresh can be lost without anyone knowing.",
        "**The heartbeat uses a database write every 10 seconds per screen,** where MQTT offers a Last Will and a retained status message that give instant offline detection with no polling.",
        "**Reconnects use a fixed 2-second delay.** After a broker outage, every screen tries again at the same rhythm, which can overload a recovering broker (no growing delay, no random spread).",
        "**The free plan limits are close for a real fleet:** one million session minutes is about 23 screens online all month.",
        "**A wrong clock on a TV breaks TLS,** because the certificate dates are checked against the device's clock; old TV browsers also trust an older list of certificate authorities.",
        "**There are no automated tests** for the MQTT code.",
      ],
    },

    { type: "h4", text: "How I would improve it (this is the answer to \"what would you change?\")" },
    {
      type: "list",
      items: [
        "**Stop putting a shared password in the browser:** the server gives each screen a short-lived **JWT** for MQTT (EMQX can verify JWTs), whose claims allow only that screen's own topics. Then a leak exposes one screen for a few minutes, not the whole fleet.",
        "**Write strict access rules (ACLs):** a screen may subscribe to its own `manifest` and `control` and publish only its own `heartbeat` and `status`; the server may publish to `devices/+/manifest` and `control`; nobody may use `#`.",
        "**Use a Last Will plus a retained `status`** so the broker itself announces that a screen vanished, and the server needs no polling checker.",
        "**Raise the delivery level for orders:** QoS 1 for `control` and the manifest, and an acknowledgement from the TV for a take over.",
        "**Reconnect with exponential backoff and jitter** (2, 4, 8 seconds, plus a random part) so a thousand screens do not return at once.",
        "**Send a smaller manifest** with only what a screen needs, and a version number so old messages are ignored.",
        "**Separate prod and staging** by deployment or by logins limited to their own prefix, and add monitoring on connections and message counts.",
        "**Consider MQTT 5** (reason codes, message expiry, shared subscriptions) when the broker and the library allow it, and add tests with a local broker.",
      ],
    },

    { type: "h4", text: "Questions the interviewer may ask about MQTT, WebSockets and TLS, with answers of 5 to 7 lines" },
    { type: "h4", text: "1. Why MQTT, and not polling or plain WebSockets?" },
    {
      type: "say",
      text: "A TV must learn about a change at once, and the server must know when a TV is alive. Polling from 50 screens every 5 seconds would be about 864,000 requests a day, nearly all of them \"nothing new\". With MQTT, each screen keeps one light connection and the server publishes when something changes. MQTT gives topics, retained messages, delivery levels and keepalive, which plain WebSockets leave to me to build. A broker also lets me add more subscribers later without changing the server.",
    },
    { type: "h4", text: "2. Which MQTT features do you use, and why?" },
    {
      type: "say",
      text: "Each screen has topics under `devices/<id>/`. The server publishes the manifest as a retained message, so a screen that reconnects gets the latest playlist at once. Control orders like take over and refresh are not retained, because an old order must not run again. The screen publishes a heartbeat every 10 seconds, and the server subscribes with the `+` wildcard to hear all screens. The status report and the pull-logs messages use QoS 1 because they should arrive. The keepalive is 10 seconds, so a dead connection is found quickly.",
    },
    { type: "h4", text: "3. How does MQTT work in a browser?" },
    {
      type: "say",
      text: "A browser cannot open a raw TCP connection, which is what MQTT normally uses. So the broker also listens on a WebSocket port, and the page speaks MQTT inside binary WebSocket frames. The WebSocket starts as an HTTP request with an upgrade header, the broker answers 101 Switching Protocols, and the connection becomes a two-way channel. In deployment I use `wss` on the EMQX WebSocket port with TLS. The Node server runs outside a browser, so it uses `mqtts` on port 8883.",
    },
    { type: "h4", text: "4. What is the difference between MQTT and WebSockets?" },
    {
      type: "say",
      text: "A WebSocket is a transport: a two-way channel between a browser and a server that carries any messages, with no meaning of its own. MQTT is a messaging protocol with topics, publish and subscribe through a broker, delivery levels, retained messages and sessions. They work at different levels, and in my project one runs inside the other. If I used only WebSockets, I would have to build topics, confirmations and reconnect logic myself. Socket.IO adds some of that, but it is not MQTT.",
    },
    { type: "h4", text: "5. What is TLS, and how does the handshake work?" },
    {
      type: "say",
      text: "TLS encrypts a connection, protects it from changes and proves the identity of the server. In TLS 1.3 the client sends its supported options and a key share, and the server answers with its choice, its key share and its certificate. The client checks the certificate: the signature chain up to a trusted authority, the domain name and the dates. Both sides then derive the same session keys, and all data from there is encrypted with a fast symmetric cipher. The keys are fresh each time, which gives forward secrecy.",
    },
    { type: "h4", text: "6. How do you secure the MQTT connection, and what is weak?" },
    {
      type: "say",
      text: "In deployment both connections use TLS (`mqtts` for the server, `wss` for the browser), and the broker checks a username and a password, one login for each environment. The weak points are that the browser's login is in the front-end build, that I cannot see per-device rules in the code, and that staging and prod share a deployment kept apart only by a topic prefix. I would issue each screen a short-lived JWT limited to its own topics and write strict access rules on the broker.",
    },
    { type: "h4", text: "7. What happens when the network drops?" },
    {
      type: "say",
      text: "The MQTT library retries every 2 seconds, and the 10-second keepalive makes a silent failure show up within seconds. The page marks itself offline and keeps playing the saved playlist from its offline files. When it reconnects, it subscribes again, and the broker hands over the retained manifest; the page ignores it if it is the same, so playback does not restart. A control message sent during the outage is lost, because those are not retained. I would add a growing reconnect delay with some randomness for a bigger fleet.",
    },
    { type: "h4", text: "8. What would you improve in the MQTT setup?" },
    {
      type: "say",
      text: "First, I would remove the shared password from the browser build and give every screen a short-lived token that allows only its own topics. Second, I would write strict access rules on the broker so that no client can use the `#` wildcard. Third, I would use a Last Will and a retained status for presence, and QoS 1 with an acknowledgement for take over. Fourth, I would reconnect with exponential backoff and jitter, and send a smaller manifest. Last, I would separate prod and staging more strongly and add monitoring and tests.",
    },

    { type: "h4", text: "Where the code is" },
    {
      type: "table",
      head: ["What", "File"],
      rows: [
        ["The server's MQTT client, the prefix, publishing the manifest and control messages", "`server/services/mqttService.js`"],
        ["Listening to the heartbeat of every screen", "`server/services/heartbeatListener.js`"],
        ["The TV's MQTT connection, subscriptions, heartbeat and reconnect", "`client/src/hooks/useScreenConnection.js`"],
        ["The status report (retained, QoS 1)", "`client/src/offline/storageReport.js`, `client/src/hooks/useScreenStorage.js`"],
        ["Pull logs over MQTT (QoS 1)", "`client/src/utils/screenLog/screenLogPull.js`"],
        ["The broker address, the prefix and the login (environment variables)", "`MQTT_URL`, `MQTT_TOPIC_PREFIX` on the server; `VITE_MQTT_WS_URL`, `VITE_MQTT_TOPIC_PREFIX` and the Vite login variables on the client"],
        ["The simulator that publishes heartbeats", "`server/services/deviceSimulator.js`"],
      ],
    },
  ],
};
