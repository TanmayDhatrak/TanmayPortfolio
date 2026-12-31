// Tanmay Studio: every project on the list, in one or two sentences. "+" is built, "-" is planned.
// Source: Tanmay's own build list. When a project is finished, change its "-" to "+" and describe what it does.
const LIST = `
+1|OpenSOC-AI|It is a practice lab for security analysts: you investigate made-up alerts, review the evidence and build a case. Its public version is called AlertLantern.
+2|AI Agent Security Scanner|It checks AI agents for risky permissions, weak spots to injected instructions and suspicious tool use.
+3|Phishing Analyzer|It checks suspicious emails and links, explains what is wrong and says what to do next.
+4|SOC Training Simulator|You get an alert, a made-up company and a full day of its logs. You collect evidence, decide what happened, and then see the truth.
+5|Digital Forensics Toolkit|It collects files as evidence, proves that they did not change, shows what is hidden inside and puts events in time order.
+6|Network Monitoring|It shows what is on your network, whether your websites and servers work, and tells you when something changes.
+7|Threat Intelligence|It keeps public threat lists on your own computer, so you can check an address, link or file without telling anybody.
+8|Prompt Injection Lab|It tests how often an AI model follows a stranger’s hidden orders, and which protection helps. Everything happens in a pretend office.
+9|Cloud Security Auditor|It checks AWS, Azure and Google Cloud accounts for security problems and explains each one. It only reads and never changes anything.
+10|Personal Privacy Scanner|It shows which apps and websites know too much about you, and what you can do about it.
+11|Marie AI|That’s me! The full me lives on Tanmay’s laptop, works offline, opens apps, sets reminders and reads documents.
+12|Offline AI Chat|You chat with AI models that run on your own computer, without the internet after one download.
+13|AI Document Analyzer|It reads contracts, letters and scans, sums them up, lists duties and deadlines, and compares two versions.
+14|AI Meeting Assistant|With everybody’s consent it records a meeting, writes down who said what and makes minutes with decisions and tasks.
+15|AI Interview Coach|It asks interview questions aloud, listens to your answers and shows what to say better next time.
+16|AI Resume Builder|You write your résumé once and fit it to every job. It compares it with job ads and saves it as a PDF.
+17|AI Study Assistant|It turns your notes into cards and quizzes, and asks you again just before you would forget.
+18|AI Video Summarizer|It turns long videos into chapters, summaries and text you can search.
+19|AI Knowledge Base|It keeps documents, notes and web pages in one place, finds them by meaning and answers with sources, offline.
+20|AI Automation Studio|You build automations by drawing them, with triggers, steps, approvals and a log of every run.
+21|Retail Inventory|It looks after a shop’s stock: products, expiry dates, sales, stock counts, suppliers and bills.
+22|Expiration Tracker|It keeps track of batches and dates, and shows a shop, kitchen or store room what to use first.
+23|Invoice OCR|It turns photos and PDFs of invoices and receipts into checked tables, ready for CSV or Excel.
+24|POS System|It is a checkout for a small shop, café or market stall, with scanning, receipts, taxes and sales reports.
+25|Restaurant Inventory|It handles recipes, food costs and stock for a kitchen.
+26|Appointment Booking|It is an appointment book for people who work with customers, with a page where customers can book for themselves.
+27|Employee Scheduling|It makes the weekly roster for a small team, with a page for each person’s shifts, leave and working times.
+28|Rental Manager|It is the rent book of a small landlord: homes, tenants, leases, rent, repairs and reminders.
+29|Small Business CRM|It keeps people, companies, deals and tasks together for a small business.
+30|Invoice Generator|It makes quotations, invoices and credit notes as clean PDFs, with taxes, payments and reminders.
+31|Offline PDF Editor|It joins, splits, marks, signs, fills in and blacks out PDFs, and no file leaves the computer.
+32|File Organizer|It tidies messy folders. It shows where each file would go, moves them only when you agree, and can undo every move.
+33|Duplicate Finder|It finds files you have twice, shows them side by side and removes the extra ones in a way you can take back.
+34|Image Compressor|It makes many pictures smaller at once and shows you what changed.
+35|File Converter|It turns documents, tables, pictures, sound, video and subtitles into other formats.
+36|Encrypted Vault|It is a locked vault for papers, photos, notes and private numbers on your own computer.
+37|Expense Splitter|It shares the bills of trips, flats and evenings fairly, and keeps track of who has paid whom.
-38|Subscription Tracker|Planned features: recurring expenses, renewal alerts and spending charts.
-39|Finance Dashboard|Planned features: budgeting, transactions, categories, charts and exports.
-40|Habit Tracker|Planned features: goals, streaks, reminders, calendar and statistics.
-41|Hacker Simulator|Planned features: fictional terminal, missions, puzzles, progression and story.
-42|SOC Control Room|Planned features: simulated incidents, alert triage, team management and scoring.
-43|Supermarket Simulator|Planned features: stocking, pricing, customers, employees and store expansion.
-44|Detective Mystery|Planned features: evidence, suspects, branching dialogue and multiple endings.
-45|Psychological Horror|Planned features: exploration, original story, puzzles, atmosphere and saves.
-46|Zombie Survival|Planned features: combat, crafting, waves, upgrades and inventory.
-47|Tower Defense|Planned features: maps, enemies, tower upgrades and difficulty modes.
-48|Endless Runner|Planned features: obstacles, collectibles, skins and high scores.
-49|Parking Puzzle|Planned features: vehicle movement, levels, hints and star ratings.
-50|Chess Trainer|Planned features: puzzles, legal move engine, analysis and difficulty.
-51|Escape Room|Planned features: interactive objects, clues, inventory and timed challenges.
-52|Airport Simulator|Planned features: flights, gates, passengers, staffing and disruptions.
-53|Business Tycoon|Planned features: economy, hiring, upgrades, competitors and expansion.
-54|Space Survival|Planned features: resources, exploration, crafting and missions.
-55|Multiplayer Card Game|Planned features: matchmaking, rooms, rules engine, reconnect and anti-cheat.
-56|F&O Trading Bot|Planned features: paper trading, 15-minute analysis, stop-loss, kill switch and trade limits.
-57|Strategy Backtester|Planned features: historical data, transaction costs, risk metrics and performance charts.
-58|Immigration Organizer|Planned features: document vault, case timelines, deadlines and official links.
-59|International Student Job Tracker|Planned features: job tracking, sponsorship evidence, deadlines and interview records.
-60|Portfolio Builder|Planned features: themes, project showcase, résumé, SEO and static website export.
-61|Notion-style Workspace|Planned features: pages, blocks, databases, templates, search and offline mode.
-62|Trello-style Task Board|Planned features: Kanban, drag-and-drop, labels, deadlines and collaboration.
-63|Obsidian-style Notes|Planned features: Markdown, backlinks, graph view and local files.
-64|Canva-style Design Editor|Planned features: canvas, layers, templates, typography and image export.
-65|CapCut-style Video Editor|Planned features: timeline, trimming, transitions, captions, audio and export.
-66|Lightroom-style Photo Editor|Planned features: filters, color correction, presets and batch export.
-67|Screen Recording Studio|Planned features: screen capture, microphone, webcam and annotations.
-68|Mind Mapping Tool|Planned features: nodes, connections, layouts, collaboration and export.
-69|Presentation Designer|Planned features: slides, templates, charts, transitions and PDF export.
-70|Digital Whiteboard|Planned features: drawing, sticky notes, shapes and infinite canvas.
-71|Password Manager|Planned features: encrypted vault, password generation, autofill and backup.
-72|Document Scanner|Planned features: camera scanning, edge detection, OCR and PDF export.
-73|Personal Journal|Planned features: entries, moods, search, encryption and reminders.
-74|Fitness Tracker|Planned features: workouts, routines, progress, measurements and charts.
-75|Meal Planner|Planned features: recipes, grocery lists, dietary preferences and nutrition estimates.
-76|Travel Planner|Planned features: itineraries, expenses, offline documents and maps.
-77|Language Learning|Planned features: vocabulary, pronunciation, quizzes and spaced repetition.
-78|Sleep Diary|Planned features: sleep logs, trends, bedtime reminders and wellness reports.
-79|Home Inventory|Planned features: photos, warranties, receipts, serial numbers and insurance export.
-80|Family Organizer|Planned features: shared calendars, shopping lists, chores and reminders.
-81|Shopify-style Store Builder|Planned features: catalog, cart, orders, inventory and payment integration.
-82|Accounting Software|Planned features: ledger, expenses, invoices, reconciliation and reports.
-83|Help Desk Platform|Planned features: tickets, priorities, assignments, SLAs and knowledge base.
-84|Electronic Signature Tool|Planned features: document upload, signing, consent and audit trail.
-85|Freelance Management|Planned features: clients, projects, time tracking and invoices.
-86|Event Management|Planned features: registrations, tickets, QR check-in and attendee reports.
-87|Survey Builder|Planned features: forms, conditional questions, analytics and exports.
-88|Social Media Scheduler|Planned features: content calendar, drafts and supported publishing integrations.
-89|Email Marketing Studio|Planned features: templates, subscriber consent, campaigns and analytics.
-90|Website Analytics|Planned features: privacy-friendly tracking, traffic, events and conversions.
-91|City Builder|Planned features: roads, zoning, resources, population and economy.
-92|Farming Simulator|Planned features: crops, animals, seasons, markets and upgrades.
-93|Hotel Management|Planned features: rooms, guests, staffing, finances and expansion.
-94|Restaurant Cooking Game|Planned features: recipes, timed orders, upgrades and levels.
-95|Match-3 Puzzle|Planned features: levels, boosters, combinations and progression.
-96|Sudoku Master|Planned features: puzzle generator, difficulty, hints and statistics.
-97|Word Puzzle|Planned features: dictionaries, daily challenges, hints and scores.
-98|2D Platform Adventure|Planned features: movement, enemies, levels, checkpoints and story.
-99|Physics Puzzle|Planned features: gravity, interactive objects and level editor.
-100|Idle Factory Tycoon|Planned features: production chains, automation, upgrades and offline progress.
-101|Agent Firewall|It should inspect AI tool calls, block unauthorized actions and enforce policies.
-102|Agent Identity Manager|It should assign identities, scoped permissions and temporary credentials.
-103|Agent Flight Recorder|It should record actions, decisions, errors and execution timelines.
-104|AI Spending Controller|It should track token costs, enforce budgets and route models.
-105|Agent Testing Platform|It should simulate tasks, measure reliability and run regression tests.
-106|Multi-Agent Workspace|Planned features: shared tasks, agent coordination and human approvals.
-107|Agent Permission Marketplace|It should discover approved integrations and manage scopes and access.
-108|AI Output Verification|It should validate claims, compare sources and detect unsupported statements.
-109|Agent Recovery System|Planned features: checkpoints, retries, rollback and failed-task recovery.
-110|Universal Agent Dashboard|It should monitor connected AI agents, costs, tasks and performance.
-111|Deepfake Risk Detector|It should analyze media, provenance and suspicious manipulation signals.
-112|AI Voice Fraud Guard|Planned features: consent-based audio analysis, verification prompts and risk alerts.
-113|Shadow AI Discovery|It should identify unapproved AI usage in authorized business environments.
-114|AI Compliance Monitor|It should track model usage, policies, risk assessments and evidence.
-115|Identity Attack Investigator|It should analyze suspicious logins, access changes and identity events.
-116|Cloud Cost and Security Guard|It should detect configuration risks alongside unexpected cloud spending.
-117|Small Business Cyber Guardian|Planned features: security checklist, exposure alerts and employee training.
-118|Digital Evidence Manager|Planned features: chain of custody, hashing, access controls and evidence exports.
-119|Software Supply Chain Inspector|Planned features: SBOM, dependency vulnerabilities, license and provenance checks.
-120|AI Data Leakage Prevention|Planned features: sensitive-data detection, redaction and policy enforcement.
-121|Air-Gapped AI Workspace|Planned features: fully local document processing and model execution.
-122|Local AI Model Manager|It should download, benchmark, configure and compare licensed models.
-123|Private Family AI|Planned features: shared household knowledge with individual access permissions.
-124|Offline Field Technician AI|It should search equipment manuals without internet access.
-125|Personal AI Memory Server|It should store, retrieve, export and delete user-controlled memories.
-126|Local AI Translation|Planned features: offline text and supported speech translation.
-127|Private Research Assistant|Planned features: local academic search, citations, notes and document indexing.
-128|AI Hardware Optimizer|It should benchmark RAM, GPU, inference speed and model compatibility.
-129|Personal AI Data Migration|It should export and transfer supported conversations and knowledge.
-130|Local AI Developer Assistant|Planned features: repository search, code explanation, tests and offline models.
-131|AI Business Chief of Staff|It should track deadlines, summarize operations and prepare daily plans.
-132|AI Procurement Assistant|It should compare supplier quotes, identify products and draft orders.
-133|AI Customer Support Operator|It should answer questions, manage tickets and escalate sensitive requests.
-134|AI Contract Organizer|It should extract obligations, renewal dates, clauses and deadlines.
-135|AI Cash Flow Forecaster|It should analyze transactions, estimate cash flow and simulate scenarios.
-136|AI Business Process Mapper|It should convert procedures into workflows and identify bottlenecks.
-137|AI Employee Onboarding|Planned features: personalized checklists, training and document collection.
-138|AI Business Knowledge Brain|It should connect approved documents, procedures and institutional knowledge.
-139|AI Quality Assurance Assistant|It should review checklists, detect process deviations and prepare reports.
-140|AI Supplier Risk Manager|It should track vendor documents, renewals, risks and dependencies.
-141|Equipment Maintenance Predictor|Planned features: maintenance history, sensor imports and failure-risk estimates.
-142|Factory Digital Twin Lite|It should visualize production lines and simulate throughput and bottlenecks.
-143|Warehouse Space Optimizer|Planned features: storage layout, capacity analysis and product placement.
-144|Construction Progress Tracker|Planned features: site photos, milestones, material usage and reports.
-145|Data Center Asset Manager|Planned features: equipment, capacity, power, maintenance and supplier records.
-146|Industrial Parts Finder|Planned features: part identification, compatibility search and supplier comparison.
-147|Food Waste Intelligence|Planned features: waste measurement, expiry forecasts and purchasing recommendations.
-148|Fleet Maintenance Manager|Planned features: vehicle records, service schedules and operating costs.
-149|Energy Usage Optimizer|Planned features: meter imports, usage patterns and peak-cost alerts.
-150|Robotics Fleet Dashboard|Planned features: simulated robot telemetry, task scheduling and maintenance alerts.
-151|Family Care Coordination|Planned features: shared schedules, care tasks, appointments and permissions.
-152|Medical Document Organizer|Planned features: secure records, searchable reports and appointment preparation.
-153|Medication Schedule Assistant|Planned features: user-entered schedules, reminders and adherence logs.
-154|Clinic Workflow Assistant|Planned features: appointments, intake forms and administrative task management.
-155|Medical Billing Organizer|Planned features: bill categorization, insurance documents and dispute tracking.
-156|Accessibility Reading Assistant|Planned features: text-to-speech, OCR, font controls and contrast adjustments.
-157|Senior-Friendly AI Interface|Planned features: large controls, voice assistance and trusted-contact permissions.
-158|Caregiver Shift Manager|Planned features: handover notes, scheduling, tasks and incident records.
-159|Accessible Navigation Companion|Planned features: accessible-route information and user-reported obstacles.
-160|Health Appointment Preparation|It should organize symptoms, questions, records and appointment notes.
-161|Adaptive AI Tutor|Planned features: personalized lessons, knowledge assessment and practice exercises.
-162|Cybersecurity Career Academy|Planned features: labs, learning paths, skill assessments and portfolio tracking.
-163|AI Security Training Platform|Planned features: agent security scenarios, defensive labs and evaluation reports.
-164|Skills Verification Passport|Planned features: demonstrated skills, evidence, assessments and shareable profiles.
-165|Virtual Internship Simulator|Planned features: realistic tasks, feedback and project submissions.
-166|AI Classroom Assistant|Planned features: lesson planning, quizzes and teacher-controlled feedback.
-167|Research Paper Navigator|Planned features: paper search, citations, related research and reading lists.
-168|Scholarship Discovery|Planned features: eligibility filters, deadlines and application checklists.
-169|Sponsorship Employer Intelligence|Planned features: employer records, historical sponsorship data and job matching.
-170|AI Career Transition Planner|Planned features: skill gaps, learning schedules and project recommendations.
-171|Digital Life Archive|It should organize memories, photos, documents and personal timelines.
-172|AI Personal Shopping Research|It should compare products, warranties, prices and preferences.
-173|Home Maintenance Brain|Planned features: appliance manuals, maintenance schedules and service records.
-174|Smart Moving Assistant|Planned features: inventory, packing plans, moving costs and address checklists.
-175|Personal Digital Footprint|It should track user-provided accounts, privacy tasks and removal requests.
-176|Warranty Recovery Assistant|Planned features: receipts, warranties, claim preparation and deadlines.
-177|Travel Disruption Assistant|Planned features: flight alerts, itinerary changes and expense records.
-178|Personal Decision Journal|It should record decisions, alternatives, expected outcomes and reviews.
-179|AI Life Administration|Planned features: bills, appointments, document renewals and approval-based actions.
-180|Household Food Intelligence|Planned features: pantry inventory, expiry, recipe suggestions and grocery planning.
-181|Small Business Compliance Calendar|Planned features: license renewals, deadlines and jurisdiction-specific official links.
-182|Permit Application Assistant|Planned features: document checklists, form preparation and submission tracking.
-183|Audit Evidence Collector|Planned features: evidence mapping, control tracking and reviewer approvals.
-184|Privacy Request Manager|Planned features: data access and deletion requests, deadlines and audit history.
-185|AI Regulation Tracker|Planned features: official regulatory updates, source citations and impact summaries.
-186|Financial Fraud Review|It should flag anomalous transactions for human investigation.
-187|Insurance Claim Organizer|Planned features: photos, receipts, claim timelines and communication history.
-188|Freelancer Tax Organizer|Planned features: income, expenses, receipt classification and accountant export.
-189|Startup Financial Simulator|Planned features: runway, pricing, hiring costs and revenue scenarios.
-190|Digital Document Verification|Planned features: signatures, provenance and tamper-evident records.
-191|AI Startup Founder Simulator|Planned features: product development, funding, hiring, competition and decisions.
-192|Cybersecurity Company Tycoon|Planned features: clients, staff, simulated incidents, reputation and finances.
-193|AI Agent Management Game|It should configure fictional agents, solve tasks and manage resources.
-194|Procedural Detective Universe|Planned features: generated fictional cases, evidence, suspects and consistency checks.
-195|Interactive Story Engine|Planned features: branching narratives, characters, dialogue and original stories.
-196|Disaster Response Simulator|Planned features: resource allocation, evacuation planning and fictional emergencies.
-197|Smart City Management|Planned features: transport, energy, budgets, infrastructure and public satisfaction.
-198|Space Colony Economy|Planned features: resource management, trade, research and colony expansion.
-199|AI Language Adventure|Planned features: story-driven language practice, dialogue and vocabulary progression.
-200|Career Simulation Universe|Planned features: simulated professional roles, tasks, progression and skill assessments.
-201|CodeForge AI|It should be an offline coding assistant that reads a whole project, takes voice and text instructions, fixes bugs, and builds and tests the result.
-202|ChipForge AI|It should help design computer chips: from a specification to circuit code, simulation, testing and reports.
-203|UniversalPrint AI|It should find any printer, convert and preview files, print posters, labels, photos and receipts, and help with printer trouble.
`;
export const STUDIO = LIST.trim().split('\n').map((row) => { const [number, name, text] = row.slice(1).split('|'); return { n: Number(number), name, text, built: row[0] === '+' }; });
const between = (...pairs) => (item) => pairs.some(([from, to]) => item.n >= from && item.n <= to);
// The themes visitors can browse. [name, words that mean it, which numbers]
export const GROUPS = [
  { id: 'agents', name: 'AI agents', match: /\b(?:ai )?agents?\b/, has: between([101, 110]) },
  { id: 'security', name: 'Security', match: /\b(?:cyber ?security|security|cyber)\b/, has: between([1, 10], [111, 120]) },
  { id: 'business', name: 'Business', match: /\b(?:business(?:es)?|compan(?:y|ies))\b/, has: between([21, 30], [81, 90], [131, 140]) },
  { id: 'games', name: 'Games', match: /\b(?:games?|gaming)\b/, has: between([41, 55], [91, 100], [191, 200]) },
  { id: 'tools', name: 'Tools and creative', match: /\b(?:tools?|utilit(?:y|ies)|productivity|creative)\b/, has: between([31, 40], [61, 70]) },
  { id: 'life', name: 'Everyday life', match: /\b(?:everyday|daily life|consumers?)\b/, has: between([71, 80], [171, 180]) },
  { id: 'health', name: 'Health and care', match: /\b(?:health(?:care)?|medical|care|clinics?|accessib\w*)\b/, has: between([151, 160]) },
  { id: 'learning', name: 'Learning and careers', match: /\b(?:learning|education\w*|careers?|students?|schools?)\b/, has: between([58, 60], [161, 170]) },
  { id: 'money', name: 'Money and rules', match: /\b(?:money|financ\w*|compliance|government)\b/, has: between([56, 57], [181, 190]) },
  { id: 'industry', name: 'Industry and engineering', match: /\b(?:industr\w*|engineering|factor(?:y|ies)|manufacturing|hardware|flagship)\b/, has: between([141, 150], [201, 203]) },
  { id: 'ai', name: 'AI', match: /\b(?:ai|artificial intelligence|offline ai|machine learning)\b/, has: between([11, 20], [121, 130]) },
];
export const built = STUDIO.filter((item) => item.built); export const planned = STUDIO.filter((item) => !item.built);
// For showing: themes with the most finished projects first.
export const THEMES = GROUPS.map((group) => ({ group, done: built.filter(group.has).length })).sort((a, b) => b.done - a.done).map((item) => item.group);
