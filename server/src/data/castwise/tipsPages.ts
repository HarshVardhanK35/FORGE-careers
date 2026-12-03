// The pages of "Job search tips": where to apply, how to stay safe, how to apply and get calls, referrals, cold messages and recruiters,
// honest shortcuts, mistakes, and how to learn and take notes. The platform ratings are a judgement made on 3 December 2026 from public
// guides, reviews and candidate posts (many sources are vendors or small samples), so each page says what is certain and what is not.

import type { CastwiseSection } from "./types";

const M1 = "1. Where to apply";
const M2 = "2. How to apply";
const M3 = "3. Reaching people";
const M4 = "4. Shortcuts and mistakes";
const M5 = "5. Learning and routine";

export const TIPS_WHERE: CastwiseSection = {
  id: "tips-where",
  group: M1,
  level: "core",
  short: "Where to apply",
  heading: "Where to apply, and how each site rates",
  blocks: [
    {
      type: "p",
      text: "No single site wins. The usual advice is to combine a big board, a tech board, LinkedIn for people, and company career pages. Most of your results will come from people (referrals) and from applying early, not from one site.",
    },
    { type: "h4", text: "The ratings (1 to 10, my judgement)" },
    {
      type: "table",
      head: ["Site", "Rating", "Why", "Watch out for"],
      rows: [
        ["Company career pages", "9", "Direct, no middleman, no scam risk, and the best place to apply together with a referral.", "Each company has its own form, so it takes time."],
        ["LinkedIn", "8", "Recruiters and engineers are there, you can message them, and it is the route for referrals.", "Easy Apply brings low replies. Beware of fake recruiter profiles."],
        ["Instahyre", "6.5", "Curated for tech roles with 2 or more years, and companies reach out to you. One guide quotes a 12 to 18 percent response rate for tech roles (a guide, not verified data).", "Reviews are mixed, and some developers report little interview contact."],
        ["Wellfound", "6.5", "Startup jobs with salary and equity shown.", "Startup risk: ask about funding and salary dates."],
        ["Naukri", "6", "The largest board in India with many IT roles, and you already use it.", "Spam calls, and some developers report low interview yield. Do not buy paid add-ons: reviewers complain about paid call-forwarding services."],
        ["Cutshort", "6", "Built for tech and startups with 1 to 8 years.", "One reviewer says it shows fake jobs for engagement, and many reviews come from the company's own replies."],
        ["Indeed", "5.5", "Large volume and easy to apply.", "Many reposted and sponsored posts. I found little developer-specific evidence."],
        ["Foundit", "4", "A general board, formerly Monster.", "I found no good evidence for developer roles, and one developer says it is not worth it."],
      ],
    },
    {
      type: "note",
      label: "Be honest about these ratings",
      text: "I could not read the full Reddit and Blind threads, and many guides are written by the sites themselves or by their competitors. Treat the numbers as a starting order, then adjust with your own results: after two weeks, keep the sites that gave you replies and drop the rest.",
    },
    { type: "h4", text: "Your sign-up order" },
    {
      type: "steps",
      items: [
        "**LinkedIn:** a complete profile first (headline, summary, skills, CastWise link). Turn on \"Open to work\" for recruiters only.",
        "**Instahyre and Cutshort:** create profiles with the same wording as your resume, and set your availability to immediate.",
        "**Wellfound:** a profile for startup roles, if you are open to them.",
        "**Naukri:** update your headline and skills, and refresh the profile.",
        "**Company career pages:** save the pages of 15 companies you like, and check them every morning.",
      ],
    },
    { type: "h4", text: "A split of your daily effort" },
    {
      type: "list",
      items: [
        "**About 50 percent:** referrals and messages to people (the highest return).",
        "**About 30 percent:** career pages and LinkedIn applications.",
        "**About 20 percent:** Naukri, Instahyre and the other boards.",
      ],
    },
  ],
};

export const TIPS_SAFETY: CastwiseSection = {
  id: "tips-safety",
  group: M1,
  level: "core",
  short: "Stay safe",
  heading: "Before you apply to a company: the safety checks",
  blocks: [
    { type: "p", text: "Fake job offers are common, and they often target people who are in a hurry. These checks take five minutes and can save money and your documents." },
    { type: "h4", text: "Red flags" },
    {
      type: "list",
      items: [
        "**Any payment request.** A registration, training, document or security fee. A real employer never charges a job seeker.",
        "**Contact only on WhatsApp or Telegram,** or from a free email address (Gmail or Yahoo) instead of the company's own domain.",
        "**An offer with no interview,** or a salary far above the market for the work.",
        "**Pressure to accept or pay immediately,** and a phone number with a country code that does not match the company.",
        "**Asking for Aadhaar, PAN or bank details before an offer letter,** or asking for an OTP.",
      ],
    },
    { type: "h4", text: "How to verify a company" },
    {
      type: "steps",
      items: [
        "Open the company's own website and find the same job on its careers page.",
        "Check the recruiter's email domain against the website, and the recruiter's LinkedIn profile (its age, connections and posts).",
        "Search the company name with the words \"scam\", \"fake offer\" and \"reviews\".",
        "Look up the company on the Ministry of Corporate Affairs website (mca.gov.in) and on Glassdoor.",
        "Ask for the interview on a video call from a company account, and for the offer on the company's letterhead.",
      ],
    },
    { type: "h4", text: "On Naukri, in particular" },
    {
      type: "list",
      items: [
        "Do not pay for any \"profile boost\", \"guaranteed interview\" or call-forwarding service.",
        "Be careful with consultancies that post a job without naming the client, and ask the client's name before you share more.",
        "Do not share your resume with a person who asks you to send documents before an interview.",
        "Do not attend an interview that asks you to pay or to buy a course first.",
      ],
    },
    {
      type: "note",
      label: "If something goes wrong",
      text: "Keep screenshots, phone numbers and emails. Reports can be made at the national helpline 1930 and at cybercrime.gov.in (confirm both on the official government site before you use them).",
    },
  ],
};

export const TIPS_APPLY: CastwiseSection = {
  id: "tips-apply",
  group: M2,
  level: "core",
  short: "Apply and get calls",
  heading: "How to apply well, and how to get calls quickly",
  blocks: [
    { type: "p", text: "Recruiters search by keywords and read a profile in a few seconds. Your goal is to be found, then to be easy to say yes to." },
    { type: "h4", text: "Make your profile findable" },
    {
      type: "list",
      items: [
        "**Use the exact words of the job post.** Write \"React.js\", not only \"frontend\", and use the same spelling in your resume, Naukri and LinkedIn. A mismatch can hurt.",
        "**Write a headline of 250 characters or fewer** with your role, years and top skills: \"React and TypeScript developer | 2 years 9 months | Node.js, MongoDB | Immediate joiner\".",
        "**Fill the whole profile.** A complete profile is seen more. The percentages that sites quote (for example three times more views) are not verified, so treat them as marketing.",
        "**Refresh it from time to time.** Sources disagree on how often (every 2 days to every 2 weeks). Update it whenever something changes, and about once a week otherwise.",
        "**Set your availability to immediate,** your location to anywhere in India and your work mode to office, as you told me.",
      ],
    },
    { type: "h4", text: "Apply the right way" },
    {
      type: "steps",
      items: [
        "**Apply early.** Within a day or two of a post, before hundreds of people apply.",
        "**Choose roles that match 60 percent or more** of your skills. Your own match tool in FORGE helps.",
        "**Send the resume that matches the role,** with the first three lines changed to the job's words.",
        "**Add a three-line note** where the site allows it: who you are, one proof, why this role.",
        "**Keep a list** of every application, the date and the next follow-up.",
        "**Apply to about 10 a day,** and send 3 referral messages a week in addition.",
      ],
    },
    { type: "h4", text: "Get the call, then keep it" },
    {
      type: "list",
      items: [
        "**Keep your phone reachable** from 10 to 7, and call back within the hour.",
        "**Use an email address and a voicemail that sound professional.**",
        "**Save searches and alerts** for \"React developer\", \"MERN\" and \"frontend\", and check them every morning.",
        "**Answer a recruiter call in three lines:** who you are, your availability and your location preference. Do not give a salary number first.",
        "**After an interview, send a thank-you** in the same day.",
      ],
    },
  ],
};

export const TIPS_REFERRAL: CastwiseSection = {
  id: "tips-referral",
  group: M3,
  level: "core",
  short: "Referrals",
  heading: "Referrals: whom to ask, how to ask, and what to send",
  blocks: [
    { type: "p", text: "A referral is the strongest way in: a person inside the company says that you are worth a look, and your resume reaches a human. Most referral messages fail because they are vague or ask for too much. Yours will be specific and easy to say yes to." },
    { type: "h4", text: "Whom to ask" },
    {
      type: "table",
      head: ["Person", "Use them for", "Why"],
      rows: [
        ["An engineer in the team you want, or one level above you", "A referral", "They can vouch for your skills, and many companies pay a referral bonus."],
        ["Former colleagues and classmates who now work there", "A referral", "They already know your work, so the answer is quick."],
        ["Alumni of your college or training programme", "A referral or advice", "A shared background opens the conversation."],
        ["A tech lead or engineering manager", "Advice, or a referral after a short chat", "They can shortlist you, but only after a warm-up, not on the first message."],
        ["The recruiter or HR", "The process and the status, not a referral", "Their job is to move the process, so ask where the resume stands."],
      ],
    },
    { type: "h4", text: "Warm up first" },
    {
      type: "list",
      items: [
        "Follow the person and like or comment on one of their posts for a few days.",
        "Send a connection request with a short note, and wait for them to accept.",
        "If you have a shared link (college, a former colleague, a technology), say it in the first line.",
      ],
    },
    { type: "h4", text: "The referral message (a connection note is at most 300 characters)" },
    {
      type: "say",
      text: "Hi [Name], I am Harsha, a React and Node developer with 2 years 9 months of experience. I saw the [role] opening at [Company] and it matches my work. May I send you my resume for a referral? Thank you for your time.",
    },
    { type: "p", text: "After they accept, send the full message:" },
    {
      type: "say",
      text: "Hi [Name], thank you for connecting. I am applying for the [role] (job link: [link]). I have 2 years 9 months of experience in React and Vue, I migrated apps to Vue 3 on a shared engine, and I built CastWise (castwise.site), a live full-stack platform. If you think I am a fit, could you refer me? I will send my resume and a three-line summary that you can paste into the referral form. If you are not the right person, could you point me to someone who is?",
    },
    { type: "h4", text: "What makes it easy to say yes" },
    {
      type: "list",
      items: [
        "**The exact role and the job link,** so that they do not search.",
        "**Three lines of proof** that they can paste into the form.",
        "**A resume attached,** with the same keywords as the post.",
        "**An easy way out:** \"If it is not possible, no problem at all.\"",
        "**Never ask in your first message** to someone you have never spoken to, and never ask for a job, only for a referral to a specific role.",
      ],
    },
    { type: "h4", text: "After you send it" },
    {
      type: "list",
      items: [
        "Follow up **once**, after 5 to 7 days, with one short sentence and an offer of a quick call.",
        "If there is no reply after that, stop and move to another person at the same company.",
        "When the referral goes through, thank them, and tell them about the interview result, whatever it is.",
        "Help others the same way when you can.",
      ],
    },
  ],
};

export const TIPS_COLD: CastwiseSection = {
  id: "tips-cold",
  group: M3,
  level: "core",
  short: "Cold messages and recruiters",
  heading: "Cold messages and recruiter calls: how to sell yourself in three lines",
  blocks: [
    { type: "p", text: "A cold message works when it is short, specific and about them. A recruiter reads the first two lines, so those two lines must show the match." },
    { type: "h4", text: "Sell yourself in three lines" },
    {
      type: "steps",
      items: [
        "**Who you are:** \"React and Node developer, 2 years 9 months of experience.\"",
        "**One proof:** \"I migrated apps to Vue 3 on a shared engine and built CastWise, a live full-stack platform.\"",
        "**What you want:** \"I am looking for a full-stack role, and I can join immediately.\"",
      ],
    },
    { type: "h4", text: "A message to a recruiter on LinkedIn" },
    {
      type: "say",
      text: "Hi [Name], I saw that you are hiring for [role] at [Company]. I am a React and Node developer with 2 years 9 months of experience; I migrated apps to Vue 3 and built a live full-stack platform (castwise.site). I can join immediately and I am open to the office or relocation. May I send my resume for this role?",
    },
    { type: "h4", text: "A cold email to an engineer or a hiring manager" },
    {
      type: "table",
      head: ["Part", "What to write"],
      rows: [
        ["Subject", "React and Node developer for [role], with a live full-stack project"],
        ["Line 1", "Hi [Name], I am Harsha. I follow [something specific about their work or product] and I would like to work on it."],
        ["Line 2", "I have 2 years 9 months of experience in React and Vue, and I built CastWise (castwise.site), a live full-stack platform."],
        ["Line 3", "I applied for [role] and attached my resume. Would you be open to a short chat, or to point me to the right person?"],
        ["Close", "Thank you for your time. Harsha, with your phone number and LinkedIn link."],
      ],
    },
    { type: "p", text: "To find an email address, look at the company's careers page and the company's email pattern. Do not guess and send to many people at once." },
    { type: "h4", text: "On a recruiter call" },
    {
      type: "list",
      items: [
        "Answer in three lines: who you are, your availability and your location preference.",
        "Ask for the role's details: the team, the tech stack and the interview stages.",
        "If they ask for your expected salary, ask for their range first. See the Salary page of the HR section.",
        "End with: \"What is the next step, and when can I expect to hear?\"",
      ],
    },
    { type: "h4", text: "How not to irritate anyone" },
    {
      type: "list",
      items: [
        "**One message, one follow-up, then stop.** Wait 5 to 7 days between them. Sources vary from 3 to 10 days, and 5 to 7 is a safe middle.",
        "**Keep messages under 100 words,** with one clear ask.",
        "**Never send the same text to a hundred people.** Change the first line each time.",
        "**Say thank you** whether they help or not, and never argue.",
        "**Do not message at night or on weekends** if you can avoid it.",
        "**Silence is not personal.** Recruiters handle hundreds of candidates.",
      ],
    },
  ],
};

export const TIPS_CHEATS: CastwiseSection = {
  id: "tips-cheats",
  group: M4,
  level: "core",
  short: "Honest shortcuts",
  heading: "Cheat codes that work, and the ones that do not",
  blocks: [
    { type: "p", text: "These are the shortcuts that experienced candidates and recruiters keep repeating. Nothing here asks you to claim a skill you do not have." },
    { type: "h4", text: "Use these" },
    {
      type: "steps",
      items: [
        "**Referral plus application.** Apply on the career page and send the referral message on the same day.",
        "**Apply in the first 24 to 48 hours** of a post.",
        "**Mirror the job's words** in the first three lines of your resume and your headline, only for skills you really have.",
        "**Keep a one-page resume** and the same facts on every site.",
        "**Show a live project.** A link to CastWise beats a list of skills.",
        "**Set your status to immediate joiner,** and keep your phone ready.",
        "**Comment on recruiters' and engineers' hiring posts** with a short, useful reply and your link.",
        "**Ask for feedback** after a rejection: one short, polite line.",
        "**Reapply after three to six months** when you have new skills or a new project.",
      ],
    },
    { type: "h4", text: "Do not use these" },
    {
      type: "list",
      items: [
        "Hidden keywords or white text in your resume, which tools detect.",
        "Skills or years you do not have: a technical round or a check exposes them, and it can get you blacklisted.",
        "A fake referral or a fake company name.",
        "Paying for \"guaranteed interviews\" or profile boosts.",
        "Applying to every post: a low match wastes your time and your reputation.",
      ],
    },
    {
      type: "note",
      label: "The honest source of these tips",
      text: "Many tips come from public threads and guides, such as the r/developersIndia job-search thread and Blind posts. I could not read the full comment sections, so for more ideas open those threads yourself and test each idea for one week.",
    },
  ],
};

export const TIPS_MISTAKES: CastwiseSection = {
  id: "tips-mistakes",
  group: M4,
  level: "core",
  short: "Mistakes to avoid",
  heading: "Mistakes that cost candidates interviews and offers",
  blocks: [
    {
      type: "list",
      items: [
        "**Mass applying with one resume** and no keywords of the post.",
        "**Different facts on different sites:** a recruiter and a background check compare them.",
        "**Telling your salary number first** or accepting the first offer without asking about the role, the tasks and the review criteria.",
        "**A spoken promise of a raise,** with nothing in writing.",
        "**Speaking badly about a past company** or a manager.",
        "**Answering a recruiter call in a noisy place,** or not returning missed calls.",
        "**Following up many times,** or on three channels at once.",
        "**Not preparing two or three questions** for the end of the interview.",
        "**Ignoring your health:** a tired voice and a stiff neck cost more than an hour of extra work.",
      ],
    },
  ],
};

export const TIPS_LEARN: CastwiseSection = {
  id: "tips-learn",
  group: M5,
  level: "core",
  short: "Learn and take notes",
  heading: "How to learn efficiently, and how to write notes",
  blocks: [
    {
      type: "p",
      text: "Research on learning keeps finding the same two things. Trying to recall an idea from memory works better than rereading it, and spreading practice over several days works better than doing it in one block. The studies are mostly not about programming, so applying them to code is my inference, and it matches how your tests are built.",
    },
    { type: "h4", text: "A study block of 50 to 60 minutes" },
    {
      type: "steps",
      items: [
        "**Read one topic's note once** in the Learn window, then close it.",
        "**Write it from memory,** in your own words: what it is, why it exists, the syntax, one common mistake and one small example.",
        "**Run a small example** in your editor and change it until it breaks.",
        "**Say it aloud** in one minute, as if you explain it to a friend.",
        "**Check the note** and fix what you missed.",
        "**Break for 10 minutes,** and move your neck and shoulders.",
      ],
    },
    { type: "h4", text: "How to write notes" },
    {
      type: "table",
      head: ["Line", "What to write"],
      rows: [
        ["1. What", "One sentence: what the idea is."],
        ["2. Why", "The problem it solves."],
        ["3. Syntax", "The form from memory, with the meaning of each part."],
        ["4. Mistake", "One common error and its fix."],
        ["5. Example", "A small example that you ran."],
      ],
    },
    {
      type: "list",
      items: [
        "Write on paper when you can. It forces you to recall, and it worked for you before.",
        "Keep one page for each topic and one line for each idea. A note you cannot scan in 30 seconds is too long.",
        "In the Skills page, use the pencil on a topic for one useful link or a one-line note.",
        "Mark what you got wrong, and test that item again after a day, then after a week.",
      ],
    },
    { type: "h4", text: "Spacing, in practice" },
    {
      type: "table",
      head: ["When", "What"],
      rows: [
        ["Same day", "Write the note from memory."],
        ["Next morning", "Take the test or answer five questions without looking."],
        ["After three days", "Redo what you got wrong."],
        ["After a week", "One quick pass over all the notes of that skill."],
      ],
    },
  ],
};

export const TIPS_ROUTINE: CastwiseSection = {
  id: "tips-routine",
  group: M5,
  level: "core",
  short: "A daily routine",
  heading: "A daily routine that joins everything",
  blocks: [
    { type: "p", text: "A routine removes the daily decision of what to do. Change the times, but keep the order: people first, learning second, speaking third." },
    {
      type: "table",
      head: ["Time", "What"],
      rows: [
        ["Morning, 60 to 90 minutes", "Apply to about 10 roles, send two or three referral or recruiter messages and check the saved alerts."],
        ["Study block 1, 50 to 60 minutes", "A new topic, with the note from memory."],
        ["Study block 2", "The next topic, or the test of yesterday's topic."],
        ["Afternoon", "A break, a walk, and a proper meal."],
        ["Study block 3", "Practice questions or CastWise answers, spoken aloud."],
        ["Evening, 15 minutes", "Speaking practice: say two answers aloud and record one."],
        ["Night, 10 minutes", "Update your tracker and write tomorrow's three tasks."],
      ],
    },
    {
      type: "list",
      items: [
        "Take a 10-minute break after every study block, and stand up.",
        "Stop at a fixed time, because you will think better tomorrow.",
        "Tell a friend how many applications you sent. It keeps you honest and less alone.",
      ],
    },
  ],
};

export const TIPS_COMPANIES: CastwiseSection = {
  id: "tips-companies",
  group: M1,
  level: "core",
  short: "Companies to check daily",
  heading: "Companies to check every day: MNCs, product companies, mid-size firms and startups",
  blocks: [
    {
      type: "p",
      text: "This is a starting list of employers that hire developers in India again and again. It is not a promise that each one has an opening today: openings change daily, and I could not verify any company's current hiring from here. The list is your daily checklist. Open each careers page, filter by India, your skills and the date, and apply to what matches.",
    },
    {
      type: "note",
      label: "How to open the careers page",
      text: "Go to the company's website and open the Careers link in the footer. Do not use an address from a message or an email. Company addresses change, and a copy of a careers page is a common scam.",
    },
    { type: "h4", text: "A daily check, in five minutes per company" },
    {
      type: "steps",
      items: [
        "Filter by **India**, then by **Frontend, Full stack, React, Node or Software Engineer**.",
        "Sort by the newest date, and open the posts of the last 7 days.",
        "Check the experience range (2 to 4 years, or \"up to 5\" is fine) and the skills (React, TypeScript, Node, MongoDB).",
        "Apply, and send a referral message to one engineer at the same company, as described on the Referrals page.",
        "Write the company, the role and the date in your tracker.",
      ],
    },
    { type: "h4", text: "Large companies and MNCs (more roles, slower, tougher screening)" },
    {
      type: "table",
      head: ["Company", "Kind", "Website"],
      rows: [
        ["Amazon", "Global product", "amazon.jobs"],
        ["Microsoft", "Global product", "microsoft.com"],
        ["Google", "Global product", "google.com"],
        ["Adobe", "Global product", "adobe.com"],
        ["Oracle", "Global product", "oracle.com"],
        ["SAP", "Global product", "sap.com"],
        ["Salesforce", "Global product", "salesforce.com"],
        ["Atlassian", "Global product", "atlassian.com"],
        ["Cisco", "Global product", "cisco.com"],
        ["Intuit", "Global product", "intuit.com"],
        ["PayPal", "Global fintech", "paypal.com"],
        ["Goldman Sachs", "Finance technology", "goldmansachs.com"],
        ["JPMorgan Chase", "Finance technology", "jpmorganchase.com"],
        ["Accenture", "Services", "accenture.com"],
        ["Infosys", "Services", "infosys.com"],
        ["TCS", "Services", "tcs.com"],
        ["Cognizant", "Services", "cognizant.com"],
        ["Capgemini", "Services", "capgemini.com"],
        ["HCLTech", "Services", "hcltech.com"],
        ["Tech Mahindra", "Services", "techmahindra.com"],
      ],
    },
    { type: "h4", text: "Product companies in India (a good fit for MERN, with a stronger technical round)" },
    {
      type: "table",
      head: ["Company", "Kind", "Website"],
      rows: [
        ["Freshworks", "Software products", "freshworks.com"],
        ["Zoho", "Software products", "zoho.com"],
        ["Razorpay", "Payments", "razorpay.com"],
        ["Postman", "Developer tools", "postman.com"],
        ["BrowserStack", "Developer tools", "browserstack.com"],
        ["Chargebee", "Billing software", "chargebee.com"],
        ["PhonePe", "Payments", "phonepe.com"],
        ["Swiggy", "Consumer app", "swiggy.com"],
        ["Zomato", "Consumer app", "zomato.com"],
        ["Groww", "Investing app", "groww.in"],
        ["Meesho", "Commerce", "meesho.com"],
      ],
    },
    { type: "h4", text: "Mid-size and engineering-services companies (often hire for 2 to 4 years)" },
    {
      type: "table",
      head: ["Company", "Kind", "Website"],
      rows: [
        ["GlobalLogic", "Product engineering services", "globallogic.com"],
        ["Virtusa", "Engineering services", "virtusa.com"],
        ["Wissen Technology", "Product and services", "wissen.com"],
        ["Persistent Systems", "Engineering services", "persistent.com"],
        ["Nagarro", "Engineering services", "nagarro.com"],
        ["EPAM", "Engineering services", "epam.com"],
        ["Thoughtworks", "Engineering consultancy", "thoughtworks.com"],
        ["Publicis Sapient", "Digital engineering", "publicissapient.com"],
        ["Mphasis", "Services", "mphasis.com"],
        ["Hexaware", "Services", "hexaware.com"],
        ["Fission Labs", "Engineering services", "fissionlabs.com"],
        ["R Systems", "Engineering services", "rsystems.com"],
      ],
    },
    { type: "h4", text: "Startups: where to find them, not a fixed list" },
    {
      type: "list",
      items: [
        "**Wellfound and Cutshort:** filter by React or full stack and by India, and sort by the newest.",
        "**The Y Combinator jobs board** (ycombinator.com/jobs): funded startups, with software engineer roles in India.",
        "**Peerlist** (peerlist.io/jobs): a developer-focused board.",
        "**Postings seen while researching,** which are worth a look: Incubyte, Datastride Analytics, RockED, i2b Technologies, TidyHire and Granular. I could not check any of them, so verify each company before you apply (see the safety page).",
        "**The \"startups hiring\" lists** that sites such as Fueler publish for Bengaluru, Hyderabad and Delhi NCR. They are snapshots, so check the date.",
      ],
    },
    {
      type: "note",
      label: "Add your own",
      text: "After two weeks, add the companies where you got a reply, and remove the ones that never answered. A list you keep up to date is worth more than this one.",
    },
  ],
};
