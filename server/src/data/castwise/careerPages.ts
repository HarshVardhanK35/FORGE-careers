// The pages of "Career growth: the next five years": how software work is changing, the skills that keep a first job, what raises pay, a five-year
// plan, the rules and the proof file that protect a salary, and five roles that can grow, each with a casual roadmap. Written on 4 December 2026 from public
// guides, reports and career posts (many are blogs or vendors), so every page says what is evidence and what is my judgement. Nothing here is a promise.

import type { CastwiseBlock, CastwiseSection } from "./types";

const M1 = "1. The next five years";
const M2 = "2. Pay and your plan";
const M3 = "3. Protect your salary";
const M4 = "4. Roles that can grow";

const roadmap = (stages: [string, string, string][]): CastwiseBlock => ({
  type: "table",
  head: ["When", "What to do", "Proof to keep"],
  rows: stages,
});

export const CAREER_FUTURE: CastwiseSection = {
  id: "career-future",
  group: M1,
  level: "core",
  short: "How software work will look",
  heading: "How software development will look in five years",
  blocks: [
    {
      type: "p",
      text: "Nobody can predict five years exactly, and the sources below disagree on the numbers. What they agree on is the direction. Read this page as a map of the direction, then decide with your own results.",
    },
    { type: "h4", text: "What the evidence says" },
    {
      type: "list",
      items: [
        "**AI writes more of the routine code.** One report says AI already handles over 40 percent of software development at Indian tech firms (Outlook Business, 2026). Treat the figure as a signal, not a measurement.",
        "**The bottleneck moves from writing code to checking it.** A June 2026 research paper argues that as agents take over implementation, the main work becomes software assurance: proving that the code is correct, secure and fit for use. Employers also say they want people who can judge whether AI-written code is correct, secure and efficient.",
        "**Entry-level work shrinks and the bar rises.** Indeed data shows software postings down 12.3 percent, and commentators say AI has permanently raised what an entry-level engineer must know. The tasks most exposed are repetitive ones: basic testing, documentation, data processing.",
        "**It is not a wipe-out.** The World Bank estimates that only 4.5 percent of jobs in countries like India are being automated by generative AI. New roles appear: about 2.3 million AI-embedded roles are projected by 2030, and AI postings in India grew about 25 percent in a year.",
        "**Senior value moves to judgement.** A Gartner-linked note says senior engineers will stand out by how they apply product thinking, advanced testing, system design and architecture to work with agent-based systems. Deciding what should be in the specification becomes a skill of its own.",
        "**Fundamentals still matter.** Training providers and large vendors both say that mastering the basics is the most essential skill for teams that use AI.",
      ],
    },
    { type: "h4", text: "What this means in plain words (my judgement)" },
    {
      type: "table",
      head: ["Today", "In about five years"],
      rows: [
        ["A developer is paid mainly for writing code.", "A developer is paid for owning a result: a working, tested, secure feature in production."],
        ["Writing a function is the hard part.", "Deciding what to build, checking it and explaining it are the hard parts."],
        ["Teams are large and tasks are small.", "Teams are smaller, and each person owns more."],
        ["Knowing a tool is enough.", "Knowing why a design works, and what breaks first, is the difference."],
      ],
    },

    { type: "h4", text: "Skills that keep your first job for two years" },
    {
      type: "p",
      text: "You asked what will help you keep the job for at least the first year and a half after you get it. These come from the trend above and from the feedback you received yourself. Each one has a way to show it.",
    },
    {
      type: "table",
      head: ["Skill", "Why it matters", "How to show it"],
      rows: [
        ["Test before you ask for a review", "A pull request that fails on a real device wastes the team's time and your credibility.", "Test on the real target first, and write one line in the pull request on what you tested."],
        ["Report a blocker within the hour", "Late news is the most common complaint about developers who are otherwise good.", "Send a short update: what I tried, what I need, when I will check again."],
        ["Write down what you change", "Knowledge that lives only in your head is a risk for the team, and it is how you stay valuable.", "A short note or README for every feature and every fix."],
        ["Review AI-written code", "Checking is now the scarce skill.", "Use the seven steps (intent, read, run, edges, access, failure, explain) on your own pull requests."],
        ["Own a task from requirement to production", "Senior expectations start with ownership, not typing speed.", "Ask the questions before you code, check the edges, and tell the team when it is live."],
        ["Estimate honestly", "A promise of three days with no checking time breaks trust.", "Give a range and the risks, and say what you will cut if time runs out."],
        ["Learn a codebase fast", "A new job begins with unknown code.", "Ask for a hand-over on the first day, read the tests first, and write a map of the code in your notes."],
        ["Keep your fundamentals sharp", "AI is a multiplier of your knowledge, not a replacement for it.", "Keep the daily practice from this app: JavaScript, TypeScript, Node, testing."],
      ],
    },
    { type: "h4", text: "Your first 90 days in a new job" },
    {
      type: "steps",
      items: [
        "**Day 1 to 5:** ask for the role, the first task, the review criteria and who will help you. Write the answers down and confirm them by email.",
        "**Week 2 to 4:** deliver one small task completely: code, tests, a note, and a short demo. Ask for feedback and write it in your proof file.",
        "**Month 2:** take a slightly larger task, give an honest estimate and update daily. Fix one problem in the process that bothers the team.",
        "**Month 3:** ask your lead: what should I do more, less or differently? Write the answer down, and act on it.",
        "**Every month:** update your proof file, and keep your learning routine, so that a review or an offer never finds you unprepared.",
      ],
    },
    {
      type: "note",
      label: "What is not proven",
      text: "Most sources here are news, career blogs and vendor pages, and the forecasts differ a lot. The research paper and the World Bank estimate are the strongest. Read the primary sources before you quote a number in an interview.",
    },
  ],
};

export const CAREER_PAY: CastwiseSection = {
  id: "career-pay",
  group: M2,
  level: "core",
  short: "What raises pay",
  heading: "What raises pay, and by how much",
  blocks: [
    { type: "p", text: "Pay rises for four reasons: you change jobs, you work for a company that pays more, you have a skill that is scarce, or you own a bigger result. The figures below are from recruiting sites and blogs, and they conflict, so use them as sizes and not as promises." },
    {
      type: "table",
      head: ["Lever", "What the sources say", "What it means for you"],
      rows: [
        ["Switching jobs", "Appraisals give about 8 to 15 percent. A switch every 2 to 3 years gives about 30 to 50 percent, and the market average is about 9 percent. The 30 to 50 percent figure is not traced to a primary survey.", "The largest lever. Switch when you have grown by about two years, with a written offer, not sooner."],
        ["Product companies and global capability centres", "Fresher pay of 15 to 30 LPA at top product companies against 3.5 to 8 LPA at service firms. For experienced engineers I found no clean figure.", "Aim for them for the second job, and ask about the pay band before you apply."],
        ["AI skills", "A 25 to 45 percent premium for generative AI and MLOps, and up to about 30 percent hikes on a move into AI roles.", "Large and growing. It is your third-year skill (see the roles pages)."],
        ["Cloud and DevOps", "A smaller premium, mostly when combined with security or multi-cloud skills.", "Take the basics (Docker, CI/CD) because they help every role."],
        ["Full stack and system design", "No direct figures found.", "They decide whether you reach senior levels, so they raise pay indirectly."],
        ["Ownership and results", "Not measured in the sources, but every promotion advice stresses evidence of impact.", "Keep the proof file (see the rules page)."],
      ],
    },
    { type: "h4", text: "What does not raise pay" },
    {
      type: "list",
      items: [
        "Staying and waiting for the appraisal when the market pays more elsewhere.",
        "A longer list of tools on the resume with no result behind each one.",
        "Accepting the first number, or the role without its scope in writing.",
        "A raise promised by mouth, with no date and amount in writing.",
      ],
    },
    { type: "h4", text: "How to ask for a raise inside a company" },
    {
      type: "steps",
      items: [
        "Check your proof file: three results with numbers from the last 6 to 12 months.",
        "Check the market with two public sources, and with one recruiter message.",
        "Ask for a meeting with your lead, not an email. Say: here is what I delivered, here is the market, and here is what I am asking for.",
        "Ask for the number and a date, then get the answer in writing.",
        "If the answer is no, ask what you must show to get a yes, and by when.",
      ],
    },
  ],
};

export const CAREER_PLAN: CastwiseSection = {
  id: "career-plan",
  group: M2,
  level: "core",
  short: "A five-year plan",
  heading: "A five-year plan (my recommendation)",
  blocks: [
    { type: "p", text: "This is a direction, not a prediction. The salary ranges are my guesses from the sources, so I mark them as such. Replace them with real numbers as your own offers arrive." },
    {
      type: "table",
      head: ["Year", "Goal", "Skills to add", "Proof to keep", "Salary direction (guess)"],
      rows: [
        ["Year 1", "The first job, preferably at a product company. Deliver reliably.", "Testing, TypeScript, Node, a habit of daily notes", "Three delivered features, the feedback you received", "6 to 8 LPA"],
        ["Year 2", "A strong full-stack engineer. Switch or promotion at 18 to 24 months with a written offer.", "System design basics, CI/CD, a first AI feature", "Two results with numbers, a design you wrote", "A 30 percent target on the switch"],
        ["Year 3", "A first AI-related skill that you can prove.", "LLM API from Node, structured output, retrieval basics", "A working demo and a README with cost and speed", "A further jump if you move into an AI-embedded role"],
        ["Year 4", "Own a feature end to end. Help juniors.", "Architecture, reliability, reviewing others", "A feature you owned, a mentee's progress", "Senior-level offers become possible"],
        ["Year 5", "Senior engineer, a lead, or a specialist in your chosen role.", "The depth of your chosen path (see the roles pages)", "A written record of your impact", "Roughly 20 to 35 LPA is a reasonable aim, but I could not verify it"],
      ],
    },
    { type: "h4", text: "Every year, four checks" },
    {
      type: "steps",
      items: [
        "**Pay check:** compare your pay with the market, using two public sources and one recruiter message.",
        "**Skill check:** which skill that employers pay for did you add this year? If none, choose one for next year.",
        "**Role check:** do you still like the work? If not, change the role, not only the company.",
        "**Health check:** your neck, your sleep and your breaks. A career of five years needs a body that lasts.",
      ],
    },
  ],
};

export const CAREER_RULES: CastwiseSection = {
  id: "career-rules",
  group: M3,
  level: "core",
  short: "Rules and the proof file",
  heading: "Rules that protect your salary, and how to keep a proof file",
  blocks: [
    { type: "h4", text: "Eight rules" },
    {
      type: "steps",
      items: [
        "**Never accept the first number.** Ask for their range first, and answer a range whose lowest figure you are happy with.",
        "**Ask for the role, the tasks and the review criteria in writing** before you accept, and confirm them again on the first day.",
        "**A raise that is promised later must be written:** the amount and the date, in the offer letter or an email.",
        "**Switch when you have grown,** about every two years, and always with a written offer in hand.",
        "**Keep your proof file every month** (below).",
        "**Keep your market value known:** check public pay data twice a year, and answer recruiters politely even when you are not looking.",
        "**Never speak badly of a past company.** Say what happened, what you learned and what you do now.",
        "**Protect your health.** A tired person accepts bad offers and misses good ones.",
      ],
    },

    { type: "h4", text: "The proof file" },
    {
      type: "p",
      text: "A proof file (engineers also call it a brag document) is a running record of what you did and what it changed. Its purpose is simple: when a review, a raise, an interview or a negotiation comes, you do not have to remember six months of work, because it is already written. Engineers who keep one say that it makes reviews, promotion cases, raise requests and job applications much easier, because you can quote facts, not feelings.",
    },
    { type: "h4", text: "What to write for each item" },
    {
      type: "table",
      head: ["Field", "What to write", "Example"],
      rows: [
        ["Date", "The month, so that you can find it later.", "March"],
        ["What I did", "One sentence, in your own words, with your own part named.", "Migrated three apps to the shared engine package and fixed the asset download."],
        ["Why it mattered", "The problem or the cost it removed.", "The apps repeated the same logic, and a fix had to be made in many places."],
        ["The result, with a number", "Only a number you really measured or can check.", "The declared dependencies went from 628 to 59."],
        ["Evidence", "A link or a name that proves it: a ticket, a pull request, a message, a demo.", "The pull request title and number."],
        ["What I learned", "One line, so that you can say it in an interview.", "Test on the real device before you ask for a review."],
        ["Feedback", "The words of a lead or a colleague, if any.", "A short thank-you message, copied as it was written."],
      ],
    },
    { type: "h4", text: "How to keep it" },
    {
      type: "steps",
      items: [
        "**Create one file,** for example `proof-file.md` or a notebook, in a place that is yours (your personal laptop and a private backup, never on a company system).",
        "**Add an item the day something is finished,** or at least every Friday. It takes five minutes.",
        "**Once a month,** read it and mark the three best items. Add what you want to be doing next month.",
        "**Every six months,** write a summary of one page: three results with numbers, the skills you added and the feedback you received. This page is what you bring to a review or a negotiation.",
        "**Before an interview,** pick two items and turn each into a story: the situation, what you did, the result.",
        "**On your resume,** move the best results into a line each, with the number.",
      ],
    },
    { type: "h4", text: "What must never go in the file" },
    {
      type: "list",
      items: [
        "Company source code, secrets, passwords, customer data or internal documents. Describe the work in your own words and keep only links you are allowed to keep.",
        "A number that you did not measure. If you cannot prove it, write \"about\" or leave it out.",
        "Anything that you would not want a lead to read. Write the file as if it will be shown in a negotiation.",
      ],
    },
    {
      type: "note",
      label: "Your first entries (examples from your own past)",
      text: "You already have items to start with, all verified: you migrated a suite of legacy apps to Vue 3 and Vite, the declared dependencies of those apps went from 628 to 59, you worked on the shared engine, you built CastWise end to end, and you released it from version 1.0 to 1.7.1. Write each one in the format above this week, without naming the company.",
    },
  ],
};

export const CAREER_ROLES: CastwiseSection = {
  id: "career-roles",
  group: M4,
  level: "core",
  short: "Roles that can grow",
  heading: "Five roles that can grow in the next five years",
  blocks: [
    {
      type: "p",
      text: "These are the roles that look likely to grow and that start from the skills you already have. They are ranked by fit for you. Each has its own roadmap on the next pages. It is a direction and not a promise, and the evidence is thin where I say so.",
    },
    {
      type: "table",
      head: ["Role", "What it is", "Why it can grow", "Your entry point", "Evidence"],
      rows: [
        ["Full-stack or product engineer", "Builds a feature from the screen to the database, in a product team.", "Always needed. Product companies and global capability centres pay more than service firms.", "What you are learning now", "Strong"],
        ["AI application engineer", "Builds AI features into products: calls an LLM, checks its output, adds retrieval.", "AI postings in India grew about 25 percent in a year, and the pay premium is 25 to 45 percent.", "Node plus an LLM API plus checked output", "Good"],
        ["Forward deployed or solutions engineer", "Works with a customer on their real problem and builds the solution.", "Growing at AI companies. Pay figures are unclear and conflict by source.", "Full stack plus clear communication", "Moderate"],
        ["Platform or developer-experience engineer", "Builds the tools and pipelines that other developers use.", "Platform engineering is the most repeated DevOps trend.", "Your CI/CD, Docker and testing work", "Moderate"],
        ["Application security or quality engineer", "Finds and prevents security and quality problems, including in AI-written code.", "More AI-written code means more need for review.", "Your code review course and testing", "Moderate"],
      ],
    },
    {
      type: "note",
      label: "Roles that shrink",
      text: "Routine CRUD-only work, manual testing, and \"write the code from a ticket\" jobs are the most exposed. You do not need to avoid them forever, but do not stay in them.",
    },
    { type: "h4", text: "How to choose" },
    {
      type: "steps",
      items: [
        "Do the first job as a full-stack engineer, and keep the proof file.",
        "In the second year, notice which part of the work you enjoy most: building features, talking to customers, tools, or finding problems.",
        "Choose the role that matches, and follow its roadmap for one year before you move.",
      ],
    },
  ],
};

export const ROLE_FULLSTACK: CastwiseSection = {
  id: "career-role-fullstack",
  group: M4,
  level: "core",
  short: "Roadmap: full-stack engineer",
  heading: "Roadmap: full-stack or product engineer",
  blocks: [
    { type: "p", text: "The base of every other role. The goal is to become the person a team trusts with a whole feature, from the first question to the live release." },
    roadmap([
      ["Now to month 3", "Finish your Required skills, build the Components Lab, send applications every day, practise speaking.", "Notes, the Lab repository, application tracker"],
      ["Months 3 to 12 (first job)", "Deliver small tasks completely: code, tests, a note, a demo. Learn the codebase through its tests. Ask for feedback monthly.", "Three delivered features, the feedback, the proof file"],
      ["Year 2", "Take a feature end to end. Learn system design basics and CI/CD in the real project. Switch or get promoted with a written offer.", "A result with a number, a short design document"],
      ["Year 3", "Own a service or a module. Review others' code and pull requests. Add one scarce skill from the other roles.", "A module you owned, reviews you did"],
      ["Years 4 and 5", "Lead a feature with others, mentor, and make design decisions with their trade-offs.", "A design decision record, a mentee's progress"],
    ]),
    { type: "h4", text: "Signs you are ready for the next level" },
    { type: "list", items: ["People ask you to review their work.", "You find the problem before it reaches production.", "You can explain why a design was chosen and what would break first.", "You deliver what you promised, on the day you promised it."] },
    { type: "h4", text: "Risks" },
    { type: "list", items: ["Staying only in tickets and never owning anything.", "A role at a small company with no review or mentoring: ask about it before you accept."] },
  ],
};

export const ROLE_AI: CastwiseSection = {
  id: "career-role-ai",
  group: M4,
  level: "core",
  short: "Roadmap: AI application engineer",
  heading: "Roadmap: AI application engineer",
  blocks: [
    { type: "p", text: "This role builds AI features into real products. It is not research: it is full-stack engineering with a model as one more service. The jump from a MERN developer is natural, and the premium reported for these skills is large." },
    roadmap([
      ["After your first job is stable (year 1 end)", "Learn what an LLM is, what tokens and context windows are and why answers can be wrong. Call an LLM API from Node.", "A small script, with notes on cost and speed"],
      ["Year 2, first half", "Make the output safe: ask for structured output, check it with Zod, handle errors and retries. Learn prompt basics and prompt injection.", "A feature that returns checked JSON, with tests"],
      ["Year 2, second half", "Add retrieval: embeddings, a vector search, and answering from your own documents. Measure quality with a small set of test questions.", "A demo with a README: what it does, cost per call, speed, known failures"],
      ["Year 3", "Ship an AI feature inside a real product. Learn evaluation, logging and cost control. Review AI-written code with your seven steps.", "A shipped feature, a result with a number, the lessons"],
      ["Years 4 and 5", "Design the whole AI part of a product: tools, agents, guardrails. Lead the work or become the specialist.", "A design document, a production result"],
    ]),
    { type: "h4", text: "What to build" },
    { type: "list", items: ["A feature in a project of your own that summarises or answers from your own notes.", "A test set of 20 questions that tells you when a change makes it worse."] },
    { type: "h4", text: "Risks" },
    { type: "list", items: ["Calling a model without checking its output.", "Learning only tool names. Keep the engineering fundamentals: tests, errors, cost, security.", "Pay figures in the sources are mixed and often for senior roles, so ask for the band before you decide."] },
  ],
};

export const ROLE_FDE: CastwiseSection = {
  id: "career-role-fde",
  group: M4,
  level: "core",
  short: "Roadmap: forward deployed engineer",
  heading: "Roadmap: forward deployed or solutions engineer",
  blocks: [
    { type: "p", text: "A forward deployed engineer works directly with a customer, learns their data and workflow, and builds the integration that makes the product work for them. The sources agree that it mixes strong engineering with customer communication and independence. The named employers are mostly AI companies, and I could not confirm how many such roles exist in India." },
    roadmap([
      ["Year 1", "General engineering fundamentals: APIs, databases, integrations, debugging. Practise explaining your work to a non-technical person.", "Three stories where you solved a real problem for someone"],
      ["Year 2", "Take tasks that touch customers or other teams: bug reports, integrations, demos. Learn to ask questions before you build.", "A customer-facing task with a written result"],
      ["Year 3", "Build integrations between a product and messy data. Add the AI basics of the previous roadmap.", "An integration project with a README and a demo"],
      ["Year 4", "Move into a solutions or forward deployed role at a product or AI company. Be ready to travel or work on site.", "A portfolio of integrations and customer stories"],
      ["Year 5", "Own a customer or a region, and bring what you learn back to the product team.", "A measurable customer outcome"],
    ]),
    { type: "h4", text: "Signs you would enjoy it" },
    { type: "list", items: ["You like solving a person's real problem more than building a perfect system.", "You are comfortable with unclear problems and with talking to non-technical people."] },
    { type: "h4", text: "Risks" },
    { type: "list", items: ["Salary figures in the sources conflict and the highest ones are from frontier labs abroad, so do not plan with them.", "Travel and on-site work can be tiring: check it against your health and your family situation."] },
  ],
};

export const ROLE_PLATFORM: CastwiseSection = {
  id: "career-role-platform",
  group: M4,
  level: "deeper",
  short: "Roadmap: platform engineer",
  heading: "Roadmap: platform or developer-experience engineer",
  blocks: [
    { type: "p", text: "A platform engineer builds the tools, pipelines and environments that other developers use, so that they can ship safely by themselves. Platform engineering is the most repeated trend in DevOps commentary, but most of the sources are vendors, so treat the numbers with care." },
    roadmap([
      ["Year 1", "Build the Components Lab's CI/CD: GitHub Actions, a Docker image, a staging deployment. Learn logs and basic monitoring.", "A working pipeline and a README that explains it"],
      ["Year 2", "Improve the pipeline of your team: faster builds, caching, a test stage, a deploy check. Learn one cloud provider's basics.", "A measured improvement, for example build time before and after"],
      ["Year 3", "Learn containers in depth, infrastructure as code basics and observability (logs, metrics, alerts). Write a runbook for a real incident.", "A runbook, a dashboard, an incident write-up"],
      ["Years 4 and 5", "Build an internal tool or a shared template that other teams use. Learn Kubernetes where the company needs it.", "Adoption by other teams, a number of hours saved"],
    ]),
    { type: "h4", text: "Signs you would enjoy it" },
    { type: "list", items: ["You like making the work of other developers easier.", "You enjoy pipelines, speed and reliability more than screens."] },
    { type: "h4", text: "Risks" },
    { type: "list", items: ["It is a different career from feature development: moving late costs a reset in pay and seniority.", "Cloud pay premiums are smaller than AI ones in the sources I found."] },
  ],
};

export const ROLE_SECURITY: CastwiseSection = {
  id: "career-role-security",
  group: M4,
  level: "deeper",
  short: "Roadmap: security and quality",
  heading: "Roadmap: application security or quality engineer",
  blocks: [
    { type: "p", text: "These engineers find and prevent problems before users meet them. As more code is written by AI, the people who can review, test and secure it become more valuable. You already have a head start: your course on reviewing AI-written code and your testing skills." },
    roadmap([
      ["Year 1", "Write tests for every feature you build. Learn the common web risks and how your own code can fail.", "Tests with edge cases, a list of risks you found in your own code"],
      ["Year 2", "Review other people's pull requests with the seven steps. Learn dependency checks and secret scanning. Use a threat model for one feature.", "Reviews you wrote, a threat model of one feature"],
      ["Year 3", "Add security checks to the pipeline. Learn how attacks work in practice: injection, broken access, request forgery. Write a short security report.", "A pipeline check, a report with findings and fixes"],
      ["Years 4 and 5", "Lead security reviews or a quality practice for a team. Teach what you find.", "A review process the team uses, a measurable drop in problems"],
    ]),
    { type: "h4", text: "Signs you would enjoy it" },
    { type: "list", items: ["You like finding what is wrong and explaining it calmly.", "You are careful, and you can disagree politely."] },
    { type: "h4", text: "Risks" },
    { type: "list", items: ["It needs steady communication: findings are only useful if the team acts on them.", "Pay data for this path was not in the sources I found, so check it before you decide."] },
  ],
};
