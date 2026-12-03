// The questions of the section "Behavioural and HR preparation": the questions that HR and managers ask, with an answer to say aloud,
// what a strong answer contains and the follow-ups. One list feeds two places: the notes pages and the typed questions
// (data/practice/hrPractice.ts), so the notes and the tests never disagree. Every answer is in the first person, short, positive and
// true: nothing here names a company, a manager or a number that was not checked.

import type { PracticeLevel } from "../practice/types";

export interface HrQa {
  id: string;
  group: string;
  title: string;
  level: PracticeLevel;
  key: [string, string, string, string]; // what a strong answer contains (the marking points)
  spoken: string; // the answer to say aloud, about 30 to 60 seconds
  followUps: [string, string][];
  trap: string;
}

export const HR_GROUPS = {
  about: "About you",
  story: "Your story",
  behaviour: "Behavioural questions",
  salary: "Salary",
} as const;

export const HR_QA: HrQa[] = [
  {
    id: "hr-about-yourself",
    group: HR_GROUPS.about,
    title: "Tell me about yourself",
    level: "basic",
    key: [
      "Start with who you are now: a frontend developer with 2 years 9 months of experience in React and Vue.",
      "Give two proof points: migrating apps to Vue 3 on a shared engine, and building CastWise end to end.",
      "Add one personal line that is not on the resume: you learn by building something live and checking the result.",
      "End with what you want next, a full-stack role where you grow, and stop.",
    ],
    spoken:
      "I am a frontend developer with 2 years 9 months of experience in React and Vue. At my last company I migrated a suite of apps to Vue 3 and worked on the shared engine behind them. After that I built CastWise, a live digital signage platform, from the idea to staging and production. I learn best by building something live and checking the result, and I have been getting stronger in TypeScript, Node and testing. Now I want a full-stack role in a team where I can grow.",
    followUps: [
      ["Can you say it in 20 seconds?", "I am a React and Vue developer with 2 years 9 months of experience. I migrated apps to Vue 3, built CastWise end to end, and now I want a full-stack role where I can grow."],
      ["What is not on your resume?", "I learn by building and checking the result. When I lost my job I did not wait; I built a complete product, and I am proud of that."],
      ["Why should we believe it?", "You can open CastWise and see it live, and I can walk you through how it works."],
    ],
    trap: "Reading the resume aloud. Say the present, then two proofs, then the future, in about a minute.",
  },
  {
    id: "hr-strengths",
    group: HR_GROUPS.about,
    title: "What are your strengths?",
    level: "basic",
    key: [
      "Name two strengths, not a long list.",
      "Adapting quickly to an unfamiliar codebase, with a real example: the migrations.",
      "Working on your own from start to finish, with CastWise as the example.",
      "Say how each helps the team.",
    ],
    spoken:
      "I adapt quickly to unfamiliar code. At my last company I was given Angular apps to migrate to Vue, and a full styling migration of a large project with no hand-over, and I delivered them. I also take a task from start to finish on my own: I built CastWise end to end, from the idea to production. Both help a team because I need little supervision and I can pick up new work fast.",
    followUps: [
      ["Which is the stronger one?", "Adapting to a codebase, because a new team needs that on the first day."],
      ["Can you give a number?", "Yes: the declared dependencies of the migrated apps went from 628 to 59."],
      ["Where can I see it?", "In the migrations: the apps were delivered, and the dependencies of the migrated apps dropped from 628 to 59."],
    ],
    trap: "Listing six strengths with no example. Two, with proof, is stronger.",
  },
  {
    id: "hr-weakness",
    group: HR_GROUPS.about,
    title: "What is your weakness?",
    level: "intermediate",
    key: [
      "Name a real weakness that is not a core skill: reporting blockers early.",
      "Say how it showed up: working on a problem too long before asking.",
      "Say what you changed: tell your lead within the hour and share what you tried.",
      "Say the result or how you check it now.",
    ],
    spoken:
      "My weakness was reporting blockers early. I used to work on a problem for too long before asking for help, and that slowed the team down. I changed it: now I tell my lead within the hour and share what I have already tried, so that we solve it together. I also write short notes of what I changed so that others can follow. It is a habit I keep checking in myself.",
    followUps: [
      ["Is it fixed?", "It is a habit I practise every day. I am much faster to ask now, and I keep checking it."],
      ["Do you have another?", "Speaking about myself in interviews was hard for me, so I practise my answers aloud and record them."],
      ["Did it cost you?", "It cost the team some time on a few tasks, and that is why I changed how I work."],
    ],
    trap: "A fake weakness such as \"I work too hard\". It sounds rehearsed.",
  },
  {
    id: "hr-outside-work",
    group: HR_GROUPS.about,
    title: "What do you do outside work?",
    level: "basic",
    key: [
      "Say two or three real things: comedy shows and movies, cooking, strategy games.",
      "Say why they matter: a proper break makes the next work session better.",
      "Keep it short and light.",
      "Do not mention private or family pressure.",
    ],
    spoken:
      "Outside work I like to unwind with comedy shows and movies. It helps me reset after a long period of focus. I also enjoy cooking and strategy games like Clash of Clans when I get free time. I find that a proper break makes my next work session better.",
    followUps: [
      ["Do you read or learn on the side?", "Yes, I keep learning new tools by building small things, and I enjoy it."],
      ["Do you like team activities?", "Yes. I learn faster beside a team, so I enjoy working together in the office."],
      ["How do you handle stress?", "I take a proper break, then return to the problem with a clear head."],
    ],
    trap: "A long answer. Two or three items and a reason are enough.",
  },
  {
    id: "hr-languages-mode",
    group: HR_GROUPS.about,
    title: "Which languages do you speak, and are you open to relocation and working from the office?",
    level: "basic",
    key: [
      "English and Telugu fluently, and a little Hindi.",
      "Open to relocating anywhere in India.",
      "Works best from the office: learns faster beside the team.",
      "Comfortable working remotely too.",
    ],
    spoken:
      "I speak English and Telugu fluently, and I can read, write and speak a little Hindi. I am open to relocating anywhere in India. I do my best work in the office, because I learn faster beside the team and I can ask questions on the spot, but I am comfortable working remotely too.",
    followUps: [
      ["When can you join?", "Immediately. If I relocate I need two or three days to travel, and I will try to join as early as possible."],
      ["Would you work in shifts?", "I am flexible, and I would like to know the schedule in advance."],
      ["Why the office?", "I learn faster from the team in person, and it makes me more effective."],
    ],
    trap: "Saying you cannot concentrate at home. Say that you learn faster in the office.",
  },
  {
    id: "hr-why-hire",
    group: HR_GROUPS.about,
    title: "Why should we hire you?",
    level: "intermediate",
    key: [
      "You match the role: React, Vue, TypeScript and Node, with a full-stack project live.",
      "You adapt fast and work on your own.",
      "You review AI-written code with a method, which is useful in a team that uses AI tools.",
      "You want to grow in this team and will deliver from the first month.",
    ],
    spoken:
      "You need a developer who can contribute quickly, and I can. I have 2 years 9 months of experience in React and Vue, and I built CastWise, a live full-stack platform, so I know both sides. I adapt fast to a new codebase and I work well on my own. I also review AI-written code with a clear method, which matters in a team that uses AI tools. I want to grow here, and I will deliver from the first month.",
    followUps: [
      ["What can you do in the first month?", "Understand the codebase, fix small issues with tests, and then take a feature with my lead's guidance."],
      ["Others have more experience.", "That is true, and I make up for it with speed, ownership and the habit of testing on the real device."],
      ["What do you need from us?", "A clear first task, a short hand-over and regular feedback."],
    ],
    trap: "Saying you are hardworking and a fast learner and nothing else. Give proof.",
  },
  {
    id: "hr-why-company",
    group: HR_GROUPS.about,
    title: "Why do you want to join this company and this role?",
    level: "intermediate",
    key: [
      "Name one fact about the company or product that you really read.",
      "Connect it to something you have built or want to learn.",
      "Name what you can contribute.",
      "Say you want to stay and grow, not only to take a job.",
    ],
    spoken:
      "Before this interview I read about the product and the team. Name one thing you found, for example what the product does for its users. It connects to what I have built, because I built CastWise and I enjoy products that people use every day. I can contribute my React and Node skills and my habit of testing before I ask for a review. I want to grow here for a long time.",
    followUps: [
      ["What do you know about us?", "Say two real facts from the website or a recent article, and one question you have."],
      ["Why not a bigger company?", "I want a place where my work shows and where I learn from the team. The size matters less."],
      ["What if we offer a different role?", "I would like to hear about it. I want a role where I can grow."],
    ],
    trap: "A generic answer. Read the company page the day before and keep two real facts.",
  },
  {
    id: "hr-five-years",
    group: HR_GROUPS.about,
    title: "Where do you see yourself in five years?",
    level: "basic",
    key: [
      "A strong full-stack engineer who owns features end to end.",
      "Helping and mentoring junior developers.",
      "Growing with the company, not leaving for a small raise.",
      "Learning system design and the whole delivery process.",
    ],
    spoken:
      "In five years I see myself as a strong full-stack engineer who owns features from the idea to production. I want to understand system design and the whole delivery process, and to help junior developers the way I was helped. I would like to grow with a company and build something that lasts, not move for a small raise.",
    followUps: [
      ["Do you want to become a manager?", "I want to grow as an engineer first, and lead when I am ready."],
      ["What will you learn first?", "Testing, TypeScript in depth and system design."],
      ["What if the role changes?", "I adapt. I have done that before."],
    ],
    trap: "Saying you want to start your own company, or have no plan.",
  },
  {
    id: "hr-gap",
    group: HR_GROUPS.story,
    title: "Why is there a gap in your career?",
    level: "intermediate",
    key: [
      "The gap came after a layoff at my first company (April 2025).",
      "I used it to deepen React: structured courses and practice projects.",
      "I studied TanStack Query, Redux and Next.js and say clearly that these were studies.",
      "I joined my next company in January 2026, so the gap was about nine months.",
    ],
    spoken:
      "I was laid off from my first company in April 2025, and I used the time to go deeper into React. I followed structured courses and practised their projects until I could build them myself, and I studied TanStack Query, Redux and Next.js. In January 2026 I joined my next company as a senior frontend developer. The gap taught me to prepare for interviews as a skill of its own.",
    followUps: [
      ["What did you build in the gap?", "Practice projects from courses. I do not call them professional projects."],
      ["Why did it take nine months?", "I also had to work on my interview skills, especially explaining and debugging aloud, and I did."],
      ["Would it happen again?", "No. I now keep my skills sharp and interview-ready all the time."],
    ],
    trap: "Hiding it, or blaming the market only. Say what you did.",
  },
  {
    id: "hr-first-job",
    group: HR_GROUPS.story,
    title: "Why did you leave your first job?",
    level: "basic",
    key: [
      "It was a layoff, not a performance issue.",
      "Say what you learned there: working in an Agile team, Jira, pull requests, API testing.",
      "Say it calmly and without blame.",
      "Move to what you did next.",
    ],
    spoken:
      "I was laid off in April 2025, which was a company decision. In that job I worked in an Agile team and delivered React features for a retail platform, and I learned pull requests, Jira, API testing in Postman and working with a team. I am grateful for that start. After the layoff I used the time to deepen my React and prepare for my next role.",
    followUps: [
      ["Was it about your work?", "No. It was a layoff, a company decision, and not a performance issue."],
      ["What did you do well there?", "I delivered work from tickets, fixed UI defects and verified APIs."],
      ["Would you go back?", "I am looking forward, to a role where I can grow."],
    ],
    trap: "Speaking badly of the company. Stay neutral and look ahead.",
  },
  {
    id: "hr-second-job",
    group: HR_GROUPS.story,
    title: "Why did you leave your last company?",
    level: "hard",
    key: [
      "State the fact plainly: the company ended the role and I served my notice.",
      "Do not blame anyone, and do not say you resigned.",
      "Name what the feedback was and what you changed: testing before every pull request, early updates, documentation.",
      "Move to what you built since and what you want next.",
    ],
    spoken:
      "I joined as a senior frontend developer on a team migrating Angular apps to Vue. The work was large and the estimates were short, and I also took a full styling migration of another project with no tests and no hand-over. I delivered it all, but slower than the team expected. After a review in July, the company ended the role and I served my notice. I took the feedback seriously: I now test on the real device before every pull request, tell my lead about a blocker within the hour, and write down what I change. Since then I built CastWise end to end.",
    followUps: [
      ["Were you asked to leave?", "Yes, after a review of my delivery pace. I accepted the feedback and I have worked on it."],
      ["What would you do differently?", "I would ask for the scope and the review criteria on the first day, and report blockers earlier."],
      ["Can we speak to your manager?", "You may verify my dates and role. I would like to be told when you do."],
    ],
    trap: "Blaming the manager, or saying you resigned when you did not. Both fail a check.",
  },
  {
    id: "hr-career-switch",
    group: HR_GROUPS.story,
    title: "Why did you move from mechanical engineering to software?",
    level: "basic",
    key: [
      "A clear, honest reason: to support the family and not depend on them after graduation.",
      "A mechanical job would have paid less, and in another city.",
      "You learned programming and cleared the interview in one round.",
      "A training programme put you on JavaScript full stack and you stayed with it.",
    ],
    spoken:
      "I come from a mechanical engineering background, and I wanted to support my family and not depend on them after graduation. A mechanical job would have paid less and meant living in another city, so I learned programming, cleared the interview in one round and started my career in software. I joined a training programme and was assigned to JavaScript full stack. I took to it quickly, and I have worked in JavaScript ever since.",
    followUps: [
      ["Do you regret it?", "No. I enjoy building things that people use."],
      ["Does the degree hold you back?", "My work and my projects speak for me, and I keep learning every day."],
      ["What did the training teach?", "The MERN stack, and working on a project with a team."],
    ],
    trap: "Apologising for the degree. It is your story of responsibility.",
  },
  {
    id: "hr-senior-title",
    group: HR_GROUPS.story,
    title: "You have under 3 years of experience. Why were you a senior developer?",
    level: "hard",
    key: [
      "I was hired for a senior role after clearing the company's technical rounds.",
      "I took on work that matched it: migrations and a shared engine.",
      "Say that the title came with expectations, and what you learned about them.",
      "Stay modest: you are still growing.",
    ],
    spoken:
      "I cleared the company's technical rounds, and they hired me for a senior role. I took on work to match it: migrating several apps to Vue and contributing to the shared engine. The title came with expectations about ownership, testing and communication, and I learned a lot about those. I am still growing, and I am looking for a role where I can keep growing.",
    followUps: [
      ["Was the title right for you?", "It stretched me. I delivered, and I learned what I need to work on."],
      ["Which level do you apply for?", "A role where I can contribute and grow. The title matters less to me than the work."],
      ["What is your biggest lesson?", "Ownership means testing, updating early and documenting."],
    ],
    trap: "Defending the title. Describe the work and the learning.",
  },
  {
    id: "hr-feedback",
    group: HR_GROUPS.behaviour,
    title: "Tell me about feedback you received and what you did with it",
    level: "intermediate",
    key: [
      "The feedback: a pull request had gone out without testing on the required devices.",
      "You took it seriously without excuses.",
      "The change: you test on a development device first and only then send the pull request.",
      "The result: more reliable pull requests, and you keep the habit.",
    ],
    spoken:
      "At my last company my lead gave me feedback that a pull request of mine had gone out without being tested on the required devices. I took it seriously. From then on I tested every change on a development device first, and only then sent the pull request. My pull requests became more reliable, and I carry that habit with me: I test on the real target before I ask anyone to review my work.",
    followUps: [
      ["Was it fair?", "Yes. A pull request must be tested before review."],
      ["Any other feedback?", "To update early about blockers, and to document what I change. I work on both."],
      ["How do you handle criticism?", "I listen, ask for an example, and change one habit at a time."],
    ],
    trap: "Defending yourself. A calm answer with a change is the point.",
  },
  {
    id: "hr-pressure",
    group: HR_GROUPS.behaviour,
    title: "Tell me about a time you worked under pressure",
    level: "intermediate",
    key: [
      "The situation: a full styling migration of a large project with no hand-over.",
      "The action: studying the new styles, working through the pages one by one, testing as you go and writing down the steps.",
      "The result: development, testing and documentation finished in under 3 days.",
      "The lesson: ask for a hand-over at the start and share your notes with the team.",
    ],
    spoken:
      "At my last company I was asked to migrate the whole styling of a large project to a new design, following the new styles in the main console, with no hand-over. I studied the new styles, worked through the pages one by one, tested each as I went and wrote down the steps I used. I finished the development, testing and documentation in under three days. I learned to ask for a hand-over at the start, and to share my notes with the team so the next person benefits.",
    followUps: [
      ["How did you stay calm?", "I broke the work into small pages and finished one at a time."],
      ["What was hardest?", "There were no tests, so I checked each page by hand."],
      ["Did you ask for help?", "I should have asked for a hand-over earlier, and I do that now."],
    ],
    trap: "Saying the deadline was unfair. Describe your method.",
  },
  {
    id: "hr-teamwork",
    group: HR_GROUPS.behaviour,
    title: "Tell me about a time you worked well in a team",
    level: "intermediate",
    key: [
      "The situation: the team was moving shared logic into one engine package that every app installs.",
      "Your role: you discussed the approach with the team and migrated the apps.",
      "The action: moving the apps over one by one and fixing playback and download issues in the engine, tested on real devices and with QA.",
      "The result: smaller apps and the declared dependencies down from 628 to 59.",
    ],
    spoken:
      "My team was migrating our small display apps from Angular to Vue, and the shared logic was moving into one engine package that every app installs. I discussed the approach with the team, and then I moved the apps over one by one and fixed playback and asset-download issues in the engine, testing on real devices and with QA before each release. The apps became much smaller, and their declared dependencies dropped from 628 to 59, with the shared logic fixed in one place.",
    followUps: [
      ["What was your part?", "The migration of the apps and the fixes in the engine."],
      ["Did you disagree with anyone?", "We discussed the approach and agreed. I accept a team decision and keep delivering."],
      ["What did you learn?", "Shared code in one place saves time, and testing on real devices catches what tests miss."],
    ],
    trap: "Saying \"I did everything\". Say \"we\" for the team and \"I\" for your part.",
  },
  {
    id: "hr-ai-tools",
    group: HR_GROUPS.behaviour,
    title: "How do you work with AI tools, and do you trust their code?",
    level: "intermediate",
    key: [
      "AI tools help you move fast, and your manager encouraged it.",
      "You do not trust the code blindly: you review it in seven steps.",
      "The seven steps are intent, read, run, edges, access, failure and explain.",
      "You can explain every line you ship.",
    ],
    spoken:
      "I use AI tools to move faster, and my team encouraged it. I do not trust the code blindly. I review it in seven steps: intent, read, run, edges, access, failure and explain. The access and failure steps catch most of the real problems. I never ship code that I cannot explain, and I test on the real device before I ask for a review.",
    followUps: [
      ["Can you code without AI?", "Yes. I built the core parts of CastWise myself and used AI for the rest."],
      ["What did AI get wrong?", "Missing ownership checks and update routes that accepted every field, which I found in review."],
      ["Will AI replace developers?", "It changes the work. People who review and understand code become more valuable."],
    ],
    trap: "Saying you do not use AI, or that you use it for everything.",
  },
  {
    id: "hr-current-salary",
    group: HR_GROUPS.salary,
    title: "What is your current salary?",
    level: "hard",
    key: [
      "Answer truthfully: payslips can be checked.",
      "Move to the scope of the new role and the market value.",
      "Do not name your expected number first if you can avoid it.",
      "Stay calm and short.",
    ],
    spoken:
      "My last salary was 4 LPA. I took that package early in my career, and I have grown a lot since then in my skills and in what I have built. For this role I would like to be paid for the value I bring and the market range for the work. May I ask what range you have for this position?",
    followUps: [
      ["Can you share the payslip?", "Yes, I can share my last payslips and documents after the offer."],
      ["Why are you asking for so much more?", "The role has a larger scope, and my skills have grown since then."],
      ["We pay according to your last salary.", "I understand. I would like to be paid by the role and the market, and I am open to discussing the range."],
    ],
    trap: "Inflating the number. It is checked. Tell the truth and move to the role's value.",
  },
  {
    id: "hr-expected-salary",
    group: HR_GROUPS.salary,
    title: "What is your expected salary?",
    level: "hard",
    key: [
      "Ask for the company's range first.",
      "If pressed, give a range at the top of what you will accept: 8 to 9 LPA.",
      "Give a reason: skills, a live project and the market.",
      "Show that you are flexible on the whole package.",
    ],
    spoken:
      "I would like to understand the range you have budgeted for this role first. Based on my skills, the project I built and the market, I am looking for something in the range of 8 to 9 LPA. I am open to discussing the whole package, and what matters most to me is the role and the chance to grow.",
    followUps: [
      ["That is above our range.", "I understand. What is the range for this role? I would like to see whether we can find a fit."],
      ["Would you take 6?", "I would need to understand the whole package and the growth in the role before I answer."],
      ["Is it negotiable?", "Yes, within a reasonable range, and I would like to discuss the full package."],
    ],
    trap: "Naming a low number to be liked. The first number you say is the anchor.",
  },
  {
    id: "hr-why-more",
    group: HR_GROUPS.salary,
    title: "Why do you want a much higher salary than your last one?",
    level: "hard",
    key: [
      "You took the last salary early in your career.",
      "Your skills and responsibility have grown: migrations, a shared engine, a live product.",
      "The market range for the role is higher.",
      "You say it politely and with proof.",
    ],
    spoken:
      "I accepted my last salary early in my career, before I had these skills. Since then I have migrated a suite of apps, worked on a shared engine, and built a live full-stack product. The market range for this role is also higher than my past salary. I am asking for a fair package for the work I will do for you.",
    followUps: [
      ["Can you prove the market range?", "Public salary data for React and MERN developers with this experience is around 5 to 9 LPA, and I have a live project to show."],
      ["What if we cannot match it?", "I would ask what we can do on responsibility, a review date or a joining bonus."],
      ["Is money your main reason?", "No. I want a role where I grow, and a fair package."],
    ],
    trap: "Getting emotional about past pay. Give the reasons, calmly.",
  },
  {
    id: "hr-reduce-offer",
    group: HR_GROUPS.salary,
    title: "We can offer less than you expect. Will you accept?",
    level: "hard",
    key: [
      "Thank them and ask for the full package in writing.",
      "Ask what is flexible: base, a joining bonus, a review date.",
      "If the offer is below your floor, ask for time to consider.",
      "Never accept on the call; ask for the offer letter.",
    ],
    spoken:
      "Thank you for the offer, I am interested in the role. Could you share the full package in writing, so that I can look at all of it? I would also like to know whether there is room on the base, a joining bonus or an early review date. I would like a day to consider it, and I will reply by tomorrow.",
    followUps: [
      ["We need an answer now.", "I understand the urgency. I need until tomorrow to give you a proper answer."],
      ["Will a review in six months help?", "Yes, if it is written in the offer letter with a clear date and criteria."],
      ["What if you have no other offer?", "I still ask for time. A calm answer next day costs nothing."],
    ],
    trap: "Accepting on the call out of fear. Always ask for the offer in writing and time to reply.",
  },
];
