// How CastWise works: detailed reference chapters, one by one. Each chapter is a section; the page shows the chapters that exist.

import { HOW_APPS } from "./howApps";
import { HOW_AUTH } from "./howAuth";
import { HOW_DATA } from "./howData";
import { HOW_DEPLOY } from "./howDeploy";
import { HOW_LOGS } from "./howLogs";
import { HOW_MQTT } from "./howMqtt";
import { HOW_OFFLINE } from "./howOffline";
import { HOW_PAIRING } from "./howPairing";
import { HOW_PUBLISH } from "./howPublish";
import { HOW_SCREENS } from "./howScreens";
import type { CastwisePart } from "./types";

export const HOW_PART: CastwisePart = {
  id: "castwise-how",
  title: "How CastWise works",
  intro:
    "Reference notes for whenever you have a doubt: how each part of CastWise really works, the logic behind it, how the data flows, and why it was built that way. The chapters are added one by one. Read a chapter once, then come back to it when you need it.",
  chapters: true,
  sections: [HOW_AUTH, HOW_DATA, HOW_PAIRING, HOW_SCREENS, HOW_MQTT, HOW_OFFLINE, HOW_PUBLISH, HOW_LOGS, HOW_APPS, HOW_DEPLOY],
};
