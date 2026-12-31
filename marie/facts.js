// What Marie may say about Tanmay: what the portfolio and résumé say, plus what Tanmay asked her to tell (birthplace, curiosity, automation, the studio).
import { STUDIO, built, planned } from './studio.js?v=2';
const COUNT = `${STUDIO.length} software projects, ${built.length} of them built and ${planned.length} still planned`;

export const GREETING = {
  marie: 'Hi, I am Marie, Master Tanmay’s Sole Personal Assistant.',
  star: 'Hi, I am Star, Marie’s twin. Pick a topic and let’s get to it.',
};

export const link = (label, href) => ({ label, href });
export const LINKS = {
  contact: link('Get in touch', '../index.html#contact'), resume: link('Résumé (PDF)', '../Tanmay-Dhatrak-Resume.pdf'),
  linkedin: link('LinkedIn', 'https://www.linkedin.com/in/tanmay-dhatrak-348234193/'), github: link('GitHub', 'https://github.com/TanmayDhatrak'),
  projects: link('All projects', '../index.html#projects'), research: link('Research papers', '../index.html#research'), experience: link('Experience', '../index.html#experience'),
  credentials: link('Certifications', '../index.html#credentials'), about: link('About Tanmay', '../index.html#about'), cases: link('Investigation Room', '../index.html#investigations'),
};

export const PROJECTS = [
  { name: 'AlertLantern', match: /\balert ?lantern\b|\bsoc (?:lab|practice)\b|\bpractice lab\b/, text: 'AlertLantern is a free practice lab for security analysts. You investigate made-up security alerts in the browser, review the evidence and build a case.', links: [link('Open AlertLantern', '../alertlantern/'), link('Source code', 'https://github.com/TanmayDhatrak/AlertLantern')] },
  { name: 'Cloud Identity Audit', match: /\bcloud (?:identity|audit)\b|\bidentity audit\b/, text: 'In the Cloud Identity Audit you review the permissions of an application, a workload and an AI agent, using activity logs and approved exceptions.', links: [link('Open the audit', '../demo.html?project=cloud')] },
  { name: 'Who Still Has Access?', match: /\bstill has access\b|\baccess (?:governance|review)\b/, text: '“Who Still Has Access?” compares staff permissions with changing job roles, then tests the decisions again.', links: [link('Open the demo', '../demo.html?project=access')] },
  { name: 'Detection Engineering Test Suite', match: /\bdetection (?:engineering|test|rule)|\btest suite\b/, text: 'The Detection Engineering Test Suite lets you tune a sign-in rule and run it against six scenarios, to see what it misses.', links: [link('Open the demo', '../demo.html?project=detection'), link('Source code', 'https://github.com/TanmayDhatrak/detection-engineering-test-suite')] },
  { name: 'Incident Response and Threat Hunting', match: /\bincident response\b|\bthreat hunt/, text: 'In this lab you follow a session across systems, pick out the events that matter and check that the incident is contained.', links: [link('Open the demo', '../demo.html?project=hunt')] },
  { name: 'AI Incident Note Review', match: /\b(?:ai )?incident notes?\b|\bnote review\b/, text: 'The AI Incident Note Review checks six claims in two simulated AI drafts against timestamped records.', links: [link('Open the demo', '../demo.html?project=notes')] },
  { name: 'Health Records', match: /\bhealth (?:care )?records?\b/, text: 'Health Records uses fictional patients to show how the roles of patient, clinician and reception change what each person can see.', links: [link('Open the demo', '../demo.html?project=records')] },
  { name: 'Android Projects', match: /\bandroid (?:projects?|apps?)\b|\bmobile apps?\b/, text: 'The Android Projects are a phone calculator and a scrolling picture gallery you can try in the browser.', links: [link('Open the demo', '../demo.html?project=android')] },
  { name: 'Business and Retail', match: /\bretail\b|\binventory\b/, text: 'Business and Retail records sales by the box, checks expiry dates and builds a reorder list.', links: [link('Open the demo', '../demo.html?project=retail')] },
];

export const ABOUT = {
  who: 'Tanmay Dhatrak works in security operations and identity security: investigating suspicious sign-ins, tracing incidents, and reviewing what apps and AI agents can access. He is a Magnet Certified Forensics Examiner with an M.S. in Cyber Security from the University of Alabama at Birmingham.',
  story: `Tanmay was born in Nashik, India. He did his bachelor’s there: a B.Tech. in Computer Engineering, with Cyber Security and Forensics, at Sandip University. Then he moved on to a master’s in Cyber Security at the University of Alabama at Birmingham. He is into research, always curious, and he wants to automate things. In Tanmay Studio he keeps a list of ${COUNT}.`,
  born: 'Tanmay was born in Nashik, India.',
  from: 'Tanmay was born in Nashik, India, and is now based in Birmingham, Alabama.',
  education: 'Tanmay studied cyber security. He has a B.Tech. in Computer Engineering, with Cyber Security and Forensics, from Sandip University in Nashik (2023), and an M.S. in Cyber Security from the University of Alabama at Birmingham (2026).',
  bachelor: 'Tanmay’s bachelor’s degree is a B.Tech. in Computer Engineering, with Cyber Security and Forensics. He finished it in 2023 at Sandip University in Nashik, India, with a CGPA of 8.53 out of 10.',
  master: 'Tanmay’s master’s degree is an M.S. in Cyber Security from the University of Alabama at Birmingham. He finished it in 2026 with a GPA of 3.8 out of 4.',
  grades: 'In his master’s Tanmay had a GPA of 3.8 out of 4, and in his bachelor’s a CGPA of 8.53 out of 10.',
  person: 'Tanmay is always curious and into research, and he wants to automate things. You can see that in his pilot studies and in Tanmay Studio.',
  automation: 'Tanmay wants to automate things. He holds the Google IT Automation with Python certificate, and in Tanmay Studio he has built the AI Automation Studio, where you draw an automation and it runs step by step.',
  studio: `Tanmay Studio is Tanmay’s own workshop for software. Its list has ${COUNT}. They range from security and AI to business apps and games. Pick a theme, or ask me about any project by name or number.`,
  notOnline: 'Most studio apps run only on Tanmay’s own laptop, so they can’t be opened or downloaded here. What you can try right now are his security labs, like AlertLantern.',
  how: 'Tanmay decides what gets built, and builds with the help of AI. The finished studio apps run on his own computer, in the browser.',
  experience: 'Tanmay was an IT Consultant at Palladium in 2024, defining business requirements and helping to develop security policies. Before that came internships at Thane Municipal Corporation, Slash Mark, MotionCut, Surya IT Solutions and Synapse, covering IT, cyber security, web and Java development.',
  certifications: 'Tanmay is a Magnet Certified Forensics Examiner since October 2026, and holds the Google IT Automation with Python certificate and HackerRank’s Java (Basic). Next is CompTIA Security+, with the exam planned for January 2027.',
  skills: 'Tanmay’s main strengths are investigating security alerts, digital forensics with Magnet Axiom, writing and testing detection rules, and reviewing who and what has access. On the software side there is Python, Java and web development.',
  tools: 'On his résumé Tanmay lists Python, Java, REST APIs, Linux, Splunk, Wireshark, Magnet AXIOM and Microsoft Entra ID.',
  focus: 'Tanmay’s focus is non-human identity security: checking what service accounts, apps and AI agents are allowed to do, and whether they really need it.',
  research: 'Tanmay is into research and always curious. He has four AI-assisted pilot studies on alert triage, excessive permissions, missing sign-in logs and checking incident claims. They use fictional data and are not peer reviewed. There is also a journal article on a health record system, published in June 2023 with three co-authors.',
  hire: 'Yes! Tanmay is open to SOC analyst roles, and also interested in digital forensics and identity and access management. The best next step is the résumé, or a short message.',
  contact: 'You can write to Tanmay from the contact section, or connect on LinkedIn.',
  location: 'Tanmay is based in Birmingham, Alabama.',
  projects: `Tanmay has security labs you can try right here in the browser, like AlertLantern and the Cloud Identity Audit. And in Tanmay Studio he has a list of ${COUNT}. Which would you like to see?`,
  private: 'A good assistant keeps secrets. I only share what Tanmay wants visitors to know. For anything else, please ask him directly.',
};

export const HERSELF = {
  who: 'I’m Marie, Tanmay’s personal assistant. I can tell you about Tanmay’s work, look things up on Wikipedia, do sums, tell the time anywhere, and keep you company.',
  made: 'Tanmay designed me, and I was built with the help of AI. My face is a network of about 4,200 connected points, drawn live in your browser.',
  real: 'I’m an AI assistant, not a person. The full Marie lives on Tanmay’s laptop. There I work offline, listen for “Hey Marie”, open apps, set reminders and read documents. This is my public version: it runs in your browser and has no connection to that laptop.',
  can: 'Ask me about Tanmay’s story, studies, work or research, or about any project in Tanmay Studio. I can also answer facts from Wikipedia, do sums, tell the time in other cities, tell a joke or flip a coin. On a good computer you can wake my full AI, and then we can chat about anything.',
  privacy: 'This chat stays in your browser and disappears when you close the page. When I look up a fact, those words go to Wikipedia. Your browser’s own voice features may use its maker’s service.',
  star: 'Star is my twin: confident, practical and straight to the point. Use the switch under my picture to meet her.',
  tech: 'My quick answers are fixed rules plus Wikipedia. My full AI is Qwen3, an open model with 1.7 billion parameters. It runs on your own graphics card through WebGPU, so there is no AI server behind me.',
};

// The full AI gets this before every conversation. It gets no facts about Tanmay on purpose: a small AI might twist them, so those questions are answered from the lists above.
export function instructions(name) {
  const manner = name === 'Star' ? 'You are confident, practical and direct, and still kind.' : 'You are warm, caring and a little playful.';
  return `You are ${name}, a friendly AI assistant on a website. ${manner} Answer the visitor's question directly, in plain spoken English, in one to four short sentences. Use no lists, headings or emojis unless asked.
You only talk. You cannot open apps, send messages, use a camera or remember visitors, and you never say you did. If you are not sure about a fact, say so. Stay polite and suitable for a workplace. Do not help with breaking into accounts, malware, weapons or hurting anyone. Give only general information on medical, legal or money questions.`;
}
