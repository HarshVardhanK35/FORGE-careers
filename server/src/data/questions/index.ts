// All question banks, found by skill and level. The banks of each skill are in data/skills/<skill>/l1.ts to l3.ts; a new bank (another level or skill) is added to the list below.

import { HTML_CSS_LEVEL_1 } from "../skills/html-css/l1";
import { HTML_CSS_LEVEL_2 } from "../skills/html-css/l2";
import { HTML_CSS_LEVEL_3 } from "../skills/html-css/l3";
import { JAVASCRIPT_LEVEL_1 } from "../skills/javascript/l1";
import { JAVASCRIPT_LEVEL_2 } from "../skills/javascript/l2";
import { JAVASCRIPT_LEVEL_3 } from "../skills/javascript/l3";
import { REACT_LEVEL_1 } from "../skills/react/l1";
import { REACT_LEVEL_2 } from "../skills/react/l2";
import { REACT_LEVEL_3 } from "../skills/react/l3";
import { NODE_EXPRESS_LEVEL_1 } from "../skills/node-express/l1";
import { NODE_EXPRESS_LEVEL_2 } from "../skills/node-express/l2";
import { NODE_EXPRESS_LEVEL_3 } from "../skills/node-express/l3";
import { JEST_LEVEL_1 } from "../skills/jest/l1";
import { JEST_LEVEL_2 } from "../skills/jest/l2";
import { JEST_LEVEL_3 } from "../skills/jest/l3";
import { REST_LEVEL_1 } from "../skills/rest/l1";
import { REST_LEVEL_2 } from "../skills/rest/l2";
import { REST_LEVEL_3 } from "../skills/rest/l3";
import { MONGODB_MONGOOSE_LEVEL_1 } from "../skills/mongodb-mongoose/l1";
import { MONGODB_MONGOOSE_LEVEL_2 } from "../skills/mongodb-mongoose/l2";
import { MONGODB_MONGOOSE_LEVEL_3 } from "../skills/mongodb-mongoose/l3";
import { JWT_AUTH_LEVEL_1 } from "../skills/jwt-auth/l1";
import { JWT_AUTH_LEVEL_2 } from "../skills/jwt-auth/l2";
import { JWT_AUTH_LEVEL_3 } from "../skills/jwt-auth/l3";
import { TANSTACK_QUERY_LEVEL_1 } from "../skills/tanstack-query/l1";
import { TANSTACK_QUERY_LEVEL_2 } from "../skills/tanstack-query/l2";
import { TANSTACK_QUERY_LEVEL_3 } from "../skills/tanstack-query/l3";
import { TYPESCRIPT_LEVEL_1 } from "../skills/typescript/l1";
import { TYPESCRIPT_LEVEL_2 } from "../skills/typescript/l2";
import { TYPESCRIPT_LEVEL_3 } from "../skills/typescript/l3";
import type { Question, QuestionBank } from "./types";

import { REACT_TESTING_LIBRARY_LEVEL_1 } from "../skills/react-testing-library/l1";
import { REACT_TESTING_LIBRARY_LEVEL_2 } from "../skills/react-testing-library/l2";
import { REACT_TESTING_LIBRARY_LEVEL_3 } from "../skills/react-testing-library/l3";

import { GIT_GITHUB_ACTIONS_LEVEL_1 } from "../skills/git-github-actions/l1";
import { GIT_GITHUB_ACTIONS_LEVEL_2 } from "../skills/git-github-actions/l2";
import { GIT_GITHUB_ACTIONS_LEVEL_3 } from "../skills/git-github-actions/l3";

import { DOCKER_LEVEL_1 } from "../skills/docker/l1";
import { DOCKER_LEVEL_2 } from "../skills/docker/l2";
import { DOCKER_LEVEL_3 } from "../skills/docker/l3";

import { WEB_SECURITY_LEVEL_1 } from "../skills/web-security/l1";
import { WEB_SECURITY_LEVEL_2 } from "../skills/web-security/l2";
import { WEB_SECURITY_LEVEL_3 } from "../skills/web-security/l3";

import { DEBUGGING_LEVEL_1 } from "../skills/debugging/l1";
import { DEBUGGING_LEVEL_2 } from "../skills/debugging/l2";
import { DEBUGGING_LEVEL_3 } from "../skills/debugging/l3";

import { WEB_PERFORMANCE_LEVEL_1 } from "../skills/web-performance/l1";
import { WEB_PERFORMANCE_LEVEL_2 } from "../skills/web-performance/l2";
import { WEB_PERFORMANCE_LEVEL_3 } from "../skills/web-performance/l3";

const BANKS: QuestionBank[] = [JAVASCRIPT_LEVEL_1, JAVASCRIPT_LEVEL_2, JAVASCRIPT_LEVEL_3, HTML_CSS_LEVEL_1, HTML_CSS_LEVEL_2, HTML_CSS_LEVEL_3, REACT_LEVEL_1, REACT_LEVEL_2, REACT_LEVEL_3, TYPESCRIPT_LEVEL_1, TYPESCRIPT_LEVEL_2, TYPESCRIPT_LEVEL_3, TANSTACK_QUERY_LEVEL_1, TANSTACK_QUERY_LEVEL_2, TANSTACK_QUERY_LEVEL_3, NODE_EXPRESS_LEVEL_1, NODE_EXPRESS_LEVEL_2, NODE_EXPRESS_LEVEL_3, REST_LEVEL_1, REST_LEVEL_2, REST_LEVEL_3, MONGODB_MONGOOSE_LEVEL_1, MONGODB_MONGOOSE_LEVEL_2, MONGODB_MONGOOSE_LEVEL_3, JWT_AUTH_LEVEL_1, JWT_AUTH_LEVEL_2, JWT_AUTH_LEVEL_3, JEST_LEVEL_1, JEST_LEVEL_2, JEST_LEVEL_3, REACT_TESTING_LIBRARY_LEVEL_1, REACT_TESTING_LIBRARY_LEVEL_2, REACT_TESTING_LIBRARY_LEVEL_3, GIT_GITHUB_ACTIONS_LEVEL_1, GIT_GITHUB_ACTIONS_LEVEL_2, GIT_GITHUB_ACTIONS_LEVEL_3, DOCKER_LEVEL_1, DOCKER_LEVEL_2, DOCKER_LEVEL_3, WEB_SECURITY_LEVEL_1, WEB_SECURITY_LEVEL_2, WEB_SECURITY_LEVEL_3, DEBUGGING_LEVEL_1, DEBUGGING_LEVEL_2, DEBUGGING_LEVEL_3, WEB_PERFORMANCE_LEVEL_1, WEB_PERFORMANCE_LEVEL_2, WEB_PERFORMANCE_LEVEL_3];

export function getQuestionBank(skillId: string, level: number): QuestionBank | undefined {
  return BANKS.find((bank) => bank.skillId === skillId && bank.level === level);
}

// one question by its id, in the bank of a skill and level
export function getQuestion(skillId: string, level: number, questionId: string): Question | undefined {
  return getQuestionBank(skillId, level)?.questions.find((question) => question.id === questionId);
}

export function allBanks(): QuestionBank[] {
  return BANKS;
}
