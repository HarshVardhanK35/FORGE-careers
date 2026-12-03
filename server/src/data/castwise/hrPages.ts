// The pages of "Behavioural and HR preparation" that are written by hand (the questions with answers are in hrQuestions.ts): how an HR
// round works and the rules for speaking, the salary plan, the questions to ask and the end of the process, and the speaking practice.
// Wording is formal and positive. No company, manager or private detail is named.

import type { CastwiseSection } from "./types";

export const HR_START: CastwiseSection = {
  id: "hr-start",
  group: "1. Before you speak",
  level: "core",
  short: "How an HR round works",
  heading: "How an HR round works, and the rules for speaking",
  blocks: [
    {
      type: "p",
      text: "You have shown that you can pass technical rounds. This section is for the rounds where you have to speak about yourself: the introduction, your story, behavioural questions and salary. These rounds decide the offer and the salary, and they are a skill that you can practise.",
    },
    { type: "h4", text: "The usual stages" },
    {
      type: "table",
      head: ["Stage", "Who", "What they check"],
      rows: [
        ["Screening call", "A recruiter", "Your basics, your availability, your salary range. A wrong number here can cost you the offer."],
        ["Technical rounds", "Engineers", "Your skills. You already do well here."],
        ["Managerial round", "The hiring manager", "How you work, how you communicate, how you handle feedback."],
        ["HR round", "HR", "Stability, attitude, your story, salary fit and background."],
        ["Offer and checks", "HR", "The package in writing, your documents and a background check."],
      ],
    },
    { type: "h4", text: "Seven rules for speaking" },
    {
      type: "steps",
      items: [
        "**Pause for two seconds before you answer.** It looks calm, and it gives your mind time.",
        "**Answer in the first sentence.** The details come after. If you start with a story, you lose the listener.",
        "**Keep an answer to 30 to 60 seconds.** About 100 to 150 words. Then stop and let them ask.",
        "**Use one real example and one number** in a behavioural answer: the situation, what you did and the result.",
        "**Say \"we\" for the team and \"I\" for your part.**",
        "**If you do not know, say it calmly:** \"Let me think for a moment\", or \"May I take a minute to answer that properly?\"",
        "**Never be negative about a past company or a person.** Describe what happened and what you learned.",
      ],
    },
    { type: "h4", text: "Two lessons from your own history" },
    {
      type: "list",
      items: [
        "**Ask for the role, the tasks and the review criteria before you accept.** On the first day of a job you should know what is expected of you.",
        "**A promise about a raise must be in writing,** with the date and the amount, in the offer letter or an email. A spoken promise cannot be proved later.",
      ],
    },
    { type: "h4", text: "The day before an HR round" },
    {
      type: "steps",
      items: [
        "Read the company's page and note two real facts and one question.",
        "Say your introduction, your story and your salary answers aloud twice, and record one of them.",
        "Prepare three questions to ask them.",
        "Sleep. A rested voice is calmer than a perfect script.",
      ],
    },
  ],
};

export const HR_SALARY: CastwiseSection = {
  id: "hr-salary",
  group: "4. Salary",
  level: "core",
  short: "Salary and negotiation",
  heading: "Salary: your numbers, the rules and the scripts",
  blocks: [
    {
      type: "p",
      text: "Salary is the part where preparation changes the result most. The answers below are scripts to say aloud. Read the plan and the rules first, then the questions.",
    },
    { type: "h4", text: "What the market says (public, self-reported)" },
    {
      type: "table",
      head: ["Source", "What it shows"],
      rows: [
        ["Glassdoor India", "React developer, average about 5.35 LPA, with a typical band of about 3.6 to 8.9 LPA."],
        ["Salary guides for frontend roles, 2026", "Averages of about 6.4 to 7.5 LPA, and 5 to 10 LPA for 0 to 3 years of experience."],
        ["MERN developers, AmbitionBox averages", "About 4.6 LPA at 2 years, about 6 at 3 years and about 7.7 at 4 years."],
        ["Flexiple, 2026", "A median of about 4.9 LPA for 0 to 3 years and about 9.2 LPA for 3 to 6 years."],
      ],
    },
    {
      type: "note",
      label: "Read this carefully",
      text: "These figures are self-reported and the range is wide. A reasonable working range for your profile is about 5 to 9 LPA. Product companies and large cities pay more, and small service companies pay less.",
    },
    { type: "h4", text: "Your numbers, by date" },
    {
      type: "table",
      head: ["Period", "Ask", "Accept"],
      rows: [
        ["Until 31 December", "8 to 9 LPA", "7 LPA or more"],
        ["January", "8 LPA", "6.5 LPA or more"],
        ["February", "7 to 8 LPA", "6 LPA or more (your floor)"],
      ],
    },
    {
      type: "note",
      label: "Keep the floor to yourself",
      text: "Never tell a company your floor. The ask is what you say; the floor is what you decide at home.",
    },
    { type: "h4", text: "Eight rules" },
    {
      type: "steps",
      items: [
        "**Ask for their range first,** and give yours second. The first number said becomes the anchor.",
        "**If you must give a number, give a range** whose lowest figure you are happy with.",
        "**Past salary is checkable, so tell the truth.** Then move to the value of the new role.",
        "**Compare the whole package,** not the base only: base, variable pay, a joining bonus, a review date, notice, work location and the work itself.",
        "**Ask for the offer in writing** before you decide, and ask for a day to reply.",
        "**A raise promised for later must be written** in the offer letter, with a date and an amount.",
        "**Be polite and calm,** and never argue about money. You can disagree and still be warm.",
        "**You can decline politely.** \"Thank you for the offer. After thinking about it, I will not be able to accept. I would be happy to stay in touch.\"",
      ],
    },
    { type: "h4", text: "Four questions, with scripts to say aloud" },
    { type: "p", text: "The scripts follow below. Each question also has a typed test in the practice list." },
  ],
};

export const HR_ASK: CastwiseSection = {
  id: "hr-ask",
  group: "5. The end of the round and practice",
  level: "deeper",
  short: "Your questions and the offer",
  heading: "Questions to ask them, and what happens after the offer",
  blocks: [
    { type: "p", text: "At the end they ask \"Do you have any questions?\". Always ask two or three. It shows judgement, and it is your chance to learn what the first day looks like." },
    { type: "h4", text: "Questions worth asking" },
    {
      type: "list",
      items: [
        "What will my first task be, and who will guide me in the first month?",
        "How is the work reviewed, and how often do I get feedback?",
        "What does success look like in the first 3 months for this role?",
        "How does the team test and release its work?",
        "What is the team's size and how do you work with the other teams?",
        "Is there a review of the role or the salary, and when?",
      ],
    },
    { type: "h4", text: "Do not ask yet" },
    { type: "list", items: ["Leave, holidays and work from home, in the first round. Ask after the offer.", "What the company does. Read it before the interview."] },
    { type: "h4", text: "After the offer" },
    {
      type: "steps",
      items: [
        "Ask for the offer letter with the base, the variable pay, the joining date and the notice.",
        "Prepare your documents: the relieving letters, the experience certificate, your payslips and your certificates.",
        "The company checks your dates, designation and last salary. Give true details, so that nothing contradicts the checks.",
        "Reply within the time you asked for. If you accept, say it clearly and thank them.",
      ],
    },
    { type: "say", text: "Thank you for the offer. I am glad to accept the role. Could you confirm the joining date and the documents you need from me?" },
  ],
};

export const HR_PRACTICE: CastwiseSection = {
  id: "hr-practice",
  group: "5. The end of the round and practice",
  level: "core",
  short: "Speaking practice",
  heading: "The speaking practice: say it aloud, record it, check it",
  blocks: [
    {
      type: "p",
      text: "Reading an answer is not the same as saying it. The typed tests mark what you say, but they cannot hear your voice. This routine trains the voice, and it is the most useful part of the section.",
    },
    { type: "h4", text: "Each answer, three steps" },
    {
      type: "steps",
      items: [
        "**Read the answer once,** then close the page.",
        "**Say it aloud, twice,** in your own words. It does not have to match the script.",
        "**Record it once** on your phone and listen to it.",
      ],
    },
    { type: "h4", text: "What to check when you listen" },
    {
      type: "list",
      items: [
        "**Length:** under 60 seconds.",
        "**The first sentence:** does it answer the question?",
        "**Pace:** slow enough to follow, and with pauses.",
        "**Fillers:** \"um\" and \"like\" are fine in small numbers.",
        "**Tone:** calm, with a small smile. It is a conversation.",
      ],
    },
    { type: "h4", text: "A plan for each day" },
    {
      type: "table",
      head: ["Day", "Practise"],
      rows: [
        ["Day 1", "Tell me about yourself, strengths and weakness."],
        ["Day 2", "The gap, your first job and why you left your last company."],
        ["Day 3", "Behavioural answers: feedback, pressure, teamwork."],
        ["Day 4", "Salary: current salary, expected salary, why more, a lower offer."],
        ["Day 5", "A full mock: ask a friend to ask you six questions, or play them aloud from the list."],
      ],
    },
    {
      type: "note",
      label: "A small promise to yourself",
      text: "Do one round of speaking practice every day for the next 20 days, even for 15 minutes. It is the part that has cost you the most in the past, and a few minutes a day will change it.",
    },
  ],
};
