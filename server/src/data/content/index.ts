// All topic notes, found by topic id. The notes of each skill are in data/skills/<skill>/notes.ts; a new skill's notes are added to the list below.

import { HTML_CSS_NOTES } from "../skills/html-css/notes";
import { JAVASCRIPT_NOTES } from "../skills/javascript/notes";
import { REACT_NOTES } from "../skills/react/notes";
import { NODE_EXPRESS_NOTES } from "../skills/node-express/notes";
import { JEST_NOTES } from "../skills/jest/notes";
import { REST_NOTES } from "../skills/rest/notes";
import { MONGODB_MONGOOSE_NOTES } from "../skills/mongodb-mongoose/notes";
import { JWT_AUTH_NOTES } from "../skills/jwt-auth/notes";
import { TANSTACK_QUERY_NOTES } from "../skills/tanstack-query/notes";
import { TYPESCRIPT_NOTES } from "../skills/typescript/notes";
import type { TopicNotes } from "./types";

import { REACT_TESTING_LIBRARY_NOTES } from "../skills/react-testing-library/notes";

import { GIT_GITHUB_ACTIONS_NOTES } from "../skills/git-github-actions/notes";

import { DOCKER_NOTES } from "../skills/docker/notes";

import { WEB_SECURITY_NOTES } from "../skills/web-security/notes";

import { DEBUGGING_NOTES } from "../skills/debugging/notes";

import { WEB_PERFORMANCE_NOTES } from "../skills/web-performance/notes";
import { VUE_NOTES } from "../skills/vue/notes";
import { ACCESSIBILITY_NOTES } from "../skills/accessibility/notes";
import { AI_API_NOTES } from "../skills/ai-apis/notes";

const ALL_NOTES: TopicNotes[] = [...JAVASCRIPT_NOTES, ...HTML_CSS_NOTES, ...REACT_NOTES, ...TYPESCRIPT_NOTES, ...TANSTACK_QUERY_NOTES, ...NODE_EXPRESS_NOTES, ...REST_NOTES, ...MONGODB_MONGOOSE_NOTES, ...JWT_AUTH_NOTES, ...JEST_NOTES, ...REACT_TESTING_LIBRARY_NOTES, ...GIT_GITHUB_ACTIONS_NOTES, ...DOCKER_NOTES, ...WEB_SECURITY_NOTES, ...DEBUGGING_NOTES, ...WEB_PERFORMANCE_NOTES, ...VUE_NOTES, ...ACCESSIBILITY_NOTES, ...AI_API_NOTES];

const NOTES_BY_TOPIC = new Map<string, TopicNotes>(ALL_NOTES.map((notes) => [notes.topicId, notes]));

export function getNotes(topicId: string): TopicNotes | undefined {
  return NOTES_BY_TOPIC.get(topicId);
}

export function hasNotes(topicId: string): boolean {
  return NOTES_BY_TOPIC.has(topicId);
}

export function allNotes(): TopicNotes[] {
  return ALL_NOTES;
}
