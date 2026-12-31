// Marie's quick answers: fixed rules, sums, clocks and Wikipedia. No AI, so they work on every device.
import { ABOUT, GREETING, HERSELF, LINKS, PROJECTS } from './facts.js?v=2';
import { STUDIO, GROUPS, THEMES, built, planned } from './studio.js?v=2';

const pick = (list) => list[Math.floor(Math.random() * list.length)];
export const tidy = (text) => String(text).toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim()
  .replace(/^(?:(?:hey|hi|hello|ok|okay)[\s,]+)?(?:marie|star)[\s,:]+(?=\S)/, '').replace(/^(?:please|so|well|and|um+|uh+)[\s,]+/, '').replace(/[\s.!?]+$/, '');

// ---------- Sums ----------
const WORDS = [[/\bplus\b/g, '+'], [/\bminus\b/g, '-'], [/\b(?:times|multiplied by)\b/g, '*'], [/\b(?:divided by|over)\b/g, '/'], [/(\d)\s*[x×]\s*(?=\d)/g, '$1*'], [/÷/g, '/'], [/−/g, '-'], [/\bto the power of\b/g, '^'], [/\bsquared\b/g, '^2'], [/\bcubed\b/g, '^3'], [/(\d),(?=\d{3}\b)/g, '$1']];
export function sum(text) {
  let s = text.replace(/^(?:what(?:'s| is| are)|how much is|calculate|work out|compute|solve)\s+/, '').replace(/\s*=\s*$/, '');
  const part = s.match(/^([\d.,]+)\s*(?:%|percent)\s+(?:of|off)\s+([\d.,]+)$/);
  if (part) { const [a, b] = [part[1], part[2]].map((n) => Number(n.replace(/,/g, ''))); return Number.isFinite(a * b) ? shown(/\boff\b/.test(s) ? b - a * b / 100 : a * b / 100) : null; }
  const root = s.match(/^(?:the )?square root of ([\d.,]+)$/); if (root) return shown(Math.sqrt(Number(root[1].replace(/,/g, ''))));
  for (const [from, to] of WORDS) s = s.replace(from, to);
  if (/^\d{1,4}([-/])\d{1,2}\1\d{1,4}$/.test(s.trim())) return null; // That is a date.
  if (!/\d/.test(s) || !/[+\-*/^]/.test(s.slice(1)) || !/^[\d\s.+\-*/^()]+$/.test(s) || s.length > 120) return null;
  const tokens = s.match(/\d+(?:\.\d+)?|\.\d+|[+\-*/^()]/g) || []; let at = 0;
  const atom = () => { const t = tokens[at++]; if (t === '-') return -power(); if (t === '+') return power(); if (t === '(') { const v = add(); if (tokens[at++] !== ')') throw new Error('sum'); return v; } if (!/\d/.test(t || '')) throw new Error('sum'); return Number(t); };
  const power = () => { const base = atom(); if (tokens[at] !== '^') return base; at++; return base ** power(); };
  const times = () => { let v = power(); while (tokens[at] === '*' || tokens[at] === '/') v = tokens[at++] === '*' ? v * power() : v / power(); return v; };
  const add = () => { let v = times(); while (tokens[at] === '+' || tokens[at] === '-') v = tokens[at++] === '+' ? v + times() : v - times(); return v; };
  try { const value = add(); return at === tokens.length && Number.isFinite(value) ? shown(value) : null; } catch { return null; }
}
const shown = (value) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 6 }).format(Number(value.toPrecision(12)));

// ---------- Time ----------
const PLACES = { india: 'Asia/Kolkata', delhi: 'Asia/Kolkata', 'new delhi': 'Asia/Kolkata', mumbai: 'Asia/Kolkata', pune: 'Asia/Kolkata', nashik: 'Asia/Kolkata', bangalore: 'Asia/Kolkata', birmingham: 'America/Chicago', alabama: 'America/Chicago', texas: 'America/Chicago', washington: 'America/New_York', boston: 'America/New_York', florida: 'America/New_York', atlanta: 'America/New_York', california: 'America/Los_Angeles', 'san francisco': 'America/Los_Angeles', seattle: 'America/Los_Angeles', 'las vegas': 'America/Los_Angeles', uk: 'Europe/London', england: 'Europe/London', scotland: 'Europe/London', japan: 'Asia/Tokyo', china: 'Asia/Shanghai', beijing: 'Asia/Shanghai', germany: 'Europe/Berlin', munich: 'Europe/Berlin', france: 'Europe/Paris', italy: 'Europe/Rome', spain: 'Europe/Madrid', netherlands: 'Europe/Amsterdam', switzerland: 'Europe/Zurich', geneva: 'Europe/Zurich', uae: 'Asia/Dubai', 'abu dhabi': 'Asia/Dubai', pakistan: 'Asia/Karachi', bangladesh: 'Asia/Dhaka', nepal: 'Asia/Kathmandu', 'south korea': 'Asia/Seoul', 'new zealand': 'Pacific/Auckland', wellington: 'Pacific/Auckland', canberra: 'Australia/Sydney', nyc: 'America/New_York', la: 'America/Los_Angeles', egypt: 'Africa/Cairo', kenya: 'Africa/Nairobi', nigeria: 'Africa/Lagos', turkey: 'Europe/Istanbul', portugal: 'Europe/Lisbon', ireland: 'Europe/Dublin', greece: 'Europe/Athens', 'hong kong': 'Asia/Hong_Kong', philippines: 'Asia/Manila', thailand: 'Asia/Bangkok', vietnam: 'Asia/Ho_Chi_Minh', 'cape town': 'Africa/Johannesburg', 'south africa': 'Africa/Johannesburg', 'rio de janeiro': 'America/Sao_Paulo' };
const zoneOf = (place) => { if (PLACES[place]) return PLACES[place]; const key = place.replace(/\s+/g, '_'); try { return Intl.supportedValuesOf('timeZone').find((zone) => zone.toLowerCase().split('/').pop() === key) || null; } catch { return null; } };
const proper = (place) => (['uk', 'uae', 'nyc', 'la'].includes(place) ? place.toUpperCase() : place.replace(/(^|\s)(?!of\b|de\b)\p{L}/gu, (letter) => letter.toUpperCase()));
function clock(text, now) {
  const wants = text.match(/^(?:(?:what(?:'s| is)?|tell me|do you know)\s+)?(?:the\s+)?(?:current\s+)?(?:time|what time (?:is it|it is))(?:\s+(?:is it|it is))?(?:\s+(?:right )?now)?(?:\s+in\s+(?:the\s+)?(.+?))?(?:\s+(?:right )?now)?$/);
  if (wants) {
    const at = (timeZone) => new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', ...(timeZone ? { timeZone } : {}) }).format(now);
    if (!wants[1]) return `It’s ${at()} where you are.`;
    const zone = zoneOf(wants[1]); if (!zone) return `I don’t know the clock in ${proper(wants[1])}. Try a bigger city nearby.`;
    return `In ${proper(wants[1])} it’s ${at(zone)}, on ${new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: zone }).format(now)}.`;
  }
  if (/^(?:what(?:'s| is)?\s+)?(?:the\s+)?(?:today'?s? date|date(?: today)?|day (?:is it|today)|what day is (?:it|today))(?: today)?$/.test(text)) return `Today is ${new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(now)}.`;
  return null;
}

// ---------- Wikipedia ----------
const ABOUT_WORLD = /^(?:(?:can you |could you |please )?(?:tell me|explain|describe|define|look up|search(?: for)?|find out)\b|(?:what|who|where|when|which|why|how)\b|(?:is|are|was|were|does|do|did|has|have)\b.+)/;
const PERSONAL = /\b(?:he|him|his|she|her|you|your|yours|yourself|me|my|mine|i|i'm|we|us|our)\b/;
export function factQuestion(text) {
  if (text.length < 5 || text.length > 200 || !ABOUT_WORLD.test(text) || /^(?:what|how) about\b|^(?:can you |please )?(?:tell me|describe|explain) (?:a|an|another|some) (?:\w+ ){0,3}(?:story|poem|song|riddle|idea|secret|tale|rhyme)s?\b/.test(text)) return '';
  const topic = text.replace(/^(?:can you |could you |please )?(?:tell me (?:more |something )?(?:about )?|explain (?:to me )?|describe |define |look up |search (?:for )?|find out (?:about )?)/, '').replace(/\s+(?:to me|for me|please)$/, '');
  return PERSONAL.test(topic) || !/\p{L}{3}/u.test(topic) ? '' : topic;
}
// Some questions are answered by an article with quite another name.
const KNOWN = [[/\bsky\b.*\bblue\b/, 'rayleigh scattering'], [/\brainbows?\b/, 'rainbow'], [/\bcapital (?:city )?of (?:the )?(.+)$/, '$1'], [/\bhow (?:many|much) (?:people|inhabitants).*\b(?:in|have|has)\s+(?:the )?(.+)$/, '$1'], [/\bpopulation of (?:the )?(.+)$/, '$1'], [/\bhow far\b.*\b(moon|sun|mars|venus|jupiter|saturn)\b/, '$1'], [/\bdays\b.*\byear\b/, 'year'], [/^who (?:invented|discovered|wrote|painted|founded|built|created|directed) (?:the )?(.+)$/, '$1']];
const subject = (topic) => { for (const [asked, name] of KNOWN) { const found = topic.match(asked); if (found) return name.replace('$1', found[1] || ''); } return plain(topic); };
const plain = (topic) => topic.replace(/^(?:what|who|where|when|which|why|how)(?:'s|'re)?\s*/, '').replace(/^(?:tall|high|big|large|old|far|long|deep|heavy|fast|hot|cold|many|much|come|do|does)\s+/, '').replace(/^(?:is|are|was|were|does|do|did|has|have|the|a|an)\s+/g, '').replace(/^(?:the|a|an)\s+/, '').replace(/\s+(?:called|made of|located|mean|work|works|happen|born|die|died|invented|built|founded|discovered)$/, '');
const sentencesOf = (text) => { const clean = text.replace(/\s*\((?:\s*|[^()]*(?:[A-Z]{2,}-[a-z]|[a-z]-[A-Z]{2,})[^()]*)\)/g, '').replace(/\s*\([^()]*(?:\/|listen|IPA|pronounced|;)[^()]*\)/g, '').replace(/\s+/g, ' ').trim(); return typeof Intl.Segmenter === 'function' ? [...new Intl.Segmenter('en', { granularity: 'sentence' }).segment(clean)].map((item) => item.segment.trim()).filter(Boolean) : clean.split(/(?<=[.!?])\s+(?=[A-Z])/); };
// Which sentence has the kind of answer that was asked for? [question, what the answer looks like, words that name it]
const LENGTH = /\d[\d,.]*\s*(?:m|km|cm|ft|feet|met(?:re|er)s?|kilomet(?:re|er)s?|miles?|km2|sq|square)\b/i;
const WANTED = [
  [/^how (?:tall|high)\b/, LENGTH, /\b(?:height|tall|high|elevation|stands)\b/i], [/^how deep\b/, LENGTH, /\b(?:depth|deep)/i], [/^how long\b/, LENGTH, /\b(?:length|long)\b/i],
  [/^how (?:big|large|wide)\b/, LENGTH, /\b(?:diameter|radius|area|size|wide|largest|covers|across)\b/i], [/^how far\b/, /\d[\d,.]*\s*(?:km|kilomet(?:re|er)s?|miles?|light)/i, /\b(?:distance|away|far)\b/i],
  [/^how old\b|^when\b/, /\b1\d{3}\b|\b20\d{2}\b|\bBCE?\b|billion|million/, /\b(?:born|built|founded|commissioned|formed|began|started|established|invented|discovered|completed|released|died|age|old)\b/i],
  [/^where\b.*\bborn\b/, /\bborn\b/i, /\bborn (?:in|at|near)\b/i],
  [/^how (?:hot|cold)\b/, /°|degrees|kelvin/i, /\btemperature/i], [/^how fast\b/, /km\/h|mph|m\/s|per (?:second|hour)/i, /\b(?:speed|velocity|fast)/i], [/^how (?:many|much)\b/, /\d/, /./],
  [/^who (?:invented|discovered|wrote|built|painted|founded|made|created|directed)\b/, /\b(?:by|invent\w*|discover\w*|wr[io]t\w*|paint\w*|found\w*|creat\w*|patent\w*)\b/i, /\bby [A-Z]|\b[A-Z]\w+ (?:[A-Z]\w+ )?[A-Z]\w+/],
  [/\bcapital (?:city )?of\b/, /\bcapital\b/i, /\bcapital(?: city)?\b/i],
];
export function bestLines(question, article) {
  const lines = sentencesOf(article); if (!lines.length) return '';
  const wanted = WANTED.find(([asked]) => asked.test(question)); const words = subject(question).split(/\s+/).filter((word) => word.length > 3);
  if (wanted) {
    const [, looks, named] = wanted; const scored = lines.map((line, i) => ({ line, score: (named.test(line) ? 4 : 0) + words.filter((word) => line.toLowerCase().includes(word.slice(0, 6))).length * 0.7 - i * 0.15 })).filter((item) => looks.test(item.line)).sort((a, b) => b.score - a.score);
    if (scored.length && scored[0].score > 2) return scored[0].line;
  }
  let out = lines[0]; if (lines[1] && out.length + lines[1].length < 330) out += ` ${lines[1]}`; return out;
}
// "How big is it?" asks about the last topic.
export const withTopic = (question, last) => (last && /\b(?:it|its|they|them|this|that)\b/.test(question) ? question.replace(/\b(?:it|its|they|them|this|that)\b/, (word) => (word === 'its' ? `${last}'s` : last)) : question);
export async function lookUp(topic, { signal, get = fetch } = {}) {
  const ask = async (search) => {
    const query = new URLSearchParams({ origin: '*', format: 'json', formatversion: '2', action: 'query', generator: 'search', gsrsearch: search, gsrlimit: '4', prop: 'extracts|info|pageprops', exintro: '1', explaintext: '1', exlimit: '4', inprop: 'url', ppprop: 'disambiguation' });
    const response = await get(`https://en.wikipedia.org/w/api.php?${query}`, { signal }); if (!response.ok) throw new Error('Wikipedia did not answer.');
    return ((await response.json()).query?.pages || []).filter((page) => page.extract?.length > 60 && !page.pageprops && !/^(?:List of|Index of|Outline of)\b/.test(page.title)).sort((a, b) => a.index - b.index);
  };
  const about = subject(topic) || topic; const pages = await ask(about); if (!pages.length) return null;
  const words = about.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((word) => word.length > 2);
  const fit = (page) => { const title = page.title.toLowerCase(); const named = title.split(/[^\p{L}\p{N}]+/u).filter((word) => word.length > 2); return (title === about ? 5 : 0) + words.filter((word) => title.includes(word.replace(/s$/, ''))).length * 1.5 - named.filter((word) => !words.some((w) => word.startsWith(w.slice(0, 5)))).length * 0.8 - page.index * 0.5 + (/\(/.test(page.title) ? -1 : 0); };
  const page = pages.sort((a, b) => fit(b) - fit(a))[0];
  // An article that shares no word with the question is a wrong guess.
  const text = `${page.title} ${page.extract}`.toLowerCase(); if (!words.some((word) => text.includes(word.replace(/s$/, '')))) return null;
  const unsure = /^(?:why|how (?:do|does|did|can|is|are|to)|should|could|would|is|are|does|do|did)\b/.test(topic);
  return { unsure, title: page.title, url: page.canonicalurl || page.fullurl, lines: bestLines(topic, page.extract), extract: page.extract.slice(0, 1600) };
}

// ---------- What was meant ----------
const HIM = /\b(?:tanmay|dhatrak|master|he|him|his|he's|boss|creator|developer|owner|candidate|this guy|this person)\b/;
const JOKES = ['Why did the computer get glasses? To improve its website.', 'I told Tanmay a joke about non-human identities. The service account didn’t laugh. It had no permission.', 'Why don’t hackers get lost? They always follow the traffic.', 'There are ten kinds of people: those who understand binary, and those who don’t.', 'Why was the password so confident? It had a strong character.'];
const say = (text, links = [], more = {}) => ({ text, links, ...more });

// ---------- Tanmay Studio: 203 projects she knows one by one ----------
const chip = (label, words = label) => ({ label, ask: words });
const words = (text) => String(text).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' and ').replace(/(?<=l|n|m)ys(?=e|i)/g, 'yz').replace(/(?<=\w{2})is(?=er\b|ers\b|ing\b)/g, 'iz').split(/[^a-z0-9]+/).filter(Boolean);
const stem = (word) => (word.length > 4 ? word.replace(/(?:ies|y)$/, 'i').replace(/(?:ings?|ers?|es|s)$/, '') : word.replace(/(?<=\w{2})s$/, ''));
const plainName = (text) => words(text).map((word) => word.replace(/(?<=\w{3})s$/, '')).join(' ');
const NAMES = STUDIO.flatMap((item) => [{ item, name: plainName(item.name) }, ...(item.n > 200 ? [{ item, name: plainName(item.name.replace(/ AI$/, '')) }] : [])]).sort((a, b) => b.name.length - a.name.length);
const LEAD = /^(?:(?:can you |could you |please )?(?:tell me (?:more )?(?:about )?|show(?: me)? |describe |explain |open |start |try |what about |how about |and |about |what is |what s |is |more about ))*(?:the |a |an |his )?/;
// Names that are also everyday ideas: "What is threat intelligence?" is a question about the world.
const IDEAS = new Set([6, 7, 24, 26, 27, 46, 47, 48, 51, 54, 71, 75, 82, 84, 86, 90, 93, 111, 123, 126].map((n) => STUDIO[n - 1].name));
const THEIRS = /\b(?:tanmay|dhatrak|he|his|him|studio)\b/; const WORK = /\b(?:projects?|apps?|programs?|software|games?|tools?)\b/;
const entry = (item) => (item.name === 'Marie AI' ? item.text : item.built ? `${item.name} is built. ${item.text}` : `${item.name} is on the list, but not built yet. ${item.text}`);
const groupOf = (item) => GROUPS.find((group) => group.has(item));
function describe(item) { const group = groupOf(item); return say(entry(item), [...(item.n === 1 ? [{ label: 'Open AlertLantern', href: '../alertlantern/' }] : []), chip(`More: ${group.name}`, `Show me the ${group.name} projects`), chip('Tanmay Studio')], { about: { studio: true, item } }); }
const table = (items) => items.map((item) => ({ ...item, ask: `Tell me about project ${item.n}, ${item.name}` }));
const themes = () => THEMES.map((group) => chip(`${group.name} (${STUDIO.filter(group.has).length})`, `Show me the ${group.name} projects`));
function showGroup(group) { const items = STUDIO.filter(group.has); const done = items.filter((item) => item.built).length; return say(`${group.name}: ${items.length} projects, ${done === items.length ? 'all built' : done ? `${done} of them built` : 'all still planned'}. Pick one and I’ll tell you about it.`, [chip('All themes', 'Tanmay Studio')], { list: [{ items: table(items) }], about: { studio: true } }); }
const COMMON = new Set('a an and any anything are about all app apps application build built can could did do does ever for from game games give has have he her him his how i in is it its like list made make me my of on or program project projects show software some something studio tanmay dhatrak tell that the their them there these thing things to tool tools use used we what which who will with work would you your planned idea ideas please also want need help helps kind type more many much one ones other create created making building builds makes developing develop developed working next current currently his'.split(' '));
function search(text) {
  const wanted = [...new Set(words(text).filter((word) => !COMMON.has(word) && word.length > 1 && !/^\d+$/.test(word)).map(stem))]; if (!wanted.length) return null;
  const scored = STUDIO.map((item) => { const name = words(item.name).map(stem); const text = words(item.text).map(stem); return { item, score: wanted.reduce((total, word) => total + (name.includes(word) ? 3 : text.includes(word) ? 1.2 : word.length > 4 && [...name, ...text].some((own) => own.startsWith(word)) ? 1 : 0), 0) }; }).filter((found) => found.score > 0).sort((a, b) => b.score - a.score || a.item.n - b.item.n);
  return { wanted, found: scored.filter((found) => found.score >= scored[0].score * 0.35).slice(0, 8).map((found) => found.item) };
}
const overview = () => say(ABOUT.studio, [...themes(), chip(`All ${STUDIO.length}`, 'Show me all projects'), chip(`Only the ${built.length} built`, 'Show me the built projects')], { about: { studio: true } });
// A project by its number or its full name, or a theme by its full name.
function byName(text, last) {
  const flat = ` ${plainName(text)} `; const theirs = THEIRS.test(text); const inside = theirs || !!last?.studio;
  const world = /^(?:what(?:'s| is| are| does)|define|who|why|how (?:do|does|can|to|is|are))\b/.test(text) && !theirs && !WORK.test(text);
  const number = text.match(/\bprojects? (?:number |no\.? ?|nr\.? ?|#)?(\d{1,3})\b(?!\s*(?:projects?|apps?))/) || text.match(/^(?:number |no\.? ?|#)(\d{1,3})$/);
  if (number) { const item = STUDIO[number[1] - 1]; return item ? describe(item) : say(`The list goes from 1 to ${STUDIO.length}. Which number would you like?`, [chip('Tanmay Studio')], { about: { studio: true } }); }
  const rest = flat.trim().replace(LEAD, ''); const theme = /projects$/.test(text) && GROUPS.find((group) => rest === plainName(`${group.name} projects`)); if (theme) return showGroup(theme);
  const named = NAMES.find((entry) => flat.includes(` ${entry.name} `));
  if (named && !(world && (IDEAS.has(named.item.name) || /^(?:what(?:'s| is| are)|define) an? /.test(text)))) { if (inside || WORK.test(text) || (rest.startsWith(named.name) && rest.length < named.name.length + 14)) return describe(named.item); }
  return null;
}
function studio(text, last) {
  const theirs = THEIRS.test(text); const inside = theirs || !!last?.studio;
  const world = /^(?:what(?:'s| is| are| does)|define|who|why|how (?:do|does|can|to|is|are))\b/.test(text) && !theirs && !WORK.test(text);
  if (last?.studio && /^(?:(?:and )?(?:tell me |say )?(?:some )?more(?: about (?:it|that|them))?|go on|continue|what else)$/.test(text)) return last.item ? showGroup(groupOf(last.item)) : overview();
  // "Can I try it?" after hearing about one of them.
  if ((last?.studio || /\bstudio\b/.test(text)) && /^(?:(?:can|could|may|how (?:can|do)|where (?:can|do)) (?:i|we|you|people)\b.*\b(?:try|use|get|download|open|run|play|buy|see|find|install|access)\b|(?:is|are) (?:it|they|this|these|the \w+)\b.*\b(?:online|free|public|available|open source|for sale)|open (?:it|this|that)|(?:download|try|play|install) (?:it|this|that|them))/.test(text)) return say(ABOUT.notOnline, [{ label: 'Open AlertLantern', href: '../alertlantern/' }, LINKS.projects], { about: { studio: true } });
  if ((inside || /\bapps?\b|\bprojects?\b/.test(text)) && /\b(?:did|does|has|have|is|are|was|were|who|how)\b.*\b(?:he|they|these|those|them|it|tanmay|projects?|apps?)\b.*\b(?:himself|alone|with ai|using ai|coded?|programmed)\b|^(?:who|how) (?:built|made|did he (?:build|make|write)|were (?:they|these) (?:built|made)|does he (?:build|make))\b/.test(text)) return say(ABOUT.how, [chip('Tanmay Studio')], { about: { studio: true } });
  const plural = /\b(?:projects|apps|games|programs|tools)\b/.test(text); const asks = theirs || (last?.studio && (plural || text.split(' ').length < 5)) || (plural && /^(?:(?:can you |please )?(?:show|list|see|name|give)\b|what (?:\w+ ){0,3}(?:projects|apps|games)|which|any|all|are there|do you (?:have|know)|how many|tell me about|the|every)/.test(text)) || /^(?:all|every|the)?\s*(?:\w+ )?projects$/.test(text) || /^(?:is there|do you have|any|got) (?:an? |any )?(?:\w+ )?(?:project|app|game|tool)\b/.test(text);
  if (!asks || world && !last?.studio) return null; if (/^(?:what(?:'s| is)|define) (?:an? )?\w+$/.test(text)) return null;
  const listed = plural || /\bstudio\b/.test(text) || last?.studio;
  if ((listed || theirs) && /\bnext\b(?=$|.*\b(?:projects?|apps?|studio|list)\b)|\bworking on\b|\bnow building\b|\bcoming up\b|\bupcoming\b/.test(text)) return say(`Next on the list are ${planned.slice(0, 3).map((item) => item.name).join(', ').replace(/, ([^,]+)$/, ' and $1')}.`, [chip('Tanmay Studio')], { list: [{ items: table(planned.slice(0, 3)) }], about: { studio: true } });
  const all = /\b(?:all|every|full|complete|whole|entire|each|20[03]|250)\b/.test(text);
  const group = GROUPS.find((item) => item.match.test(text.replace(/\btools?\b(?=.*\bai\b)|(?<=\bai\b.*)\btools?\b/g, ''))); const bare = text.replace(THEIRS, ''); const over = search(bare.replace(group?.match || /^$/, ''))?.wanted.filter((word) => !/^(?:them|theme|numb|how|plan|finish|do|done|read|name|list)$/.test(word)) || [];
  if (group && listed && !over.length) return showGroup(group);
  if (listed && /\b(?:built|finished|ready|done|completed|made so far|working)\b/.test(text) && !/\bnot\b/.test(text) && !over.length) return say(`${built.length} projects are built so far. Pick one and I’ll tell you about it.`, [chip('Tanmay Studio'), { ...LINKS.projects, label: 'Labs you can try here' }], { list: [{ items: table(built) }], about: { studio: true } });
  if (listed && /\b(?:planned|plans?|future|ideas|unfinished|not (?:yet )?(?:built|finished|ready)|to build|left)\b/.test(text) && !over.length) return say(`${planned.length} projects are still planned. Pick one and I’ll tell you about it.`, [chip('Tanmay Studio')], { list: THEMES.map((item) => ({ name: item.name, items: table(planned.filter(item.has)) })).filter((part) => part.items.length), about: { studio: true } });
  if (listed && all && /\bprojects|\bapps|\blist\b|\bthem\b|\ball\b/.test(text) && !over.length) return say(`Here are all ${STUDIO.length}: ${built.length} built and ${planned.length} planned. Pick one and I’ll tell you about it.`, [], { list: THEMES.map((item) => ({ name: item.name, items: table(STUDIO.filter(item.has)) })), about: { studio: true } });
  if (/\bstudio\b/.test(text) && !over.length || (last?.studio && /^(?:(?:all |the )?themes|how many.*)$/.test(text)) || (theirs && /\bhow many (?:\w+ )?(?:projects|apps)\b/.test(text) && !over.length)) return overview();
  // "Does he have something for restaurants?"
  if (over.length && (WORK.test(text) || /\bstudio\b/.test(text) || /\b(?:build|built|made|make|making|created?|something|anything)\b/.test(text) || (last?.studio && text.split(' ').length < 5 && !/^(?:hi|hello|thanks?|bye|yes|no|ok|why|how|who|when|where)\b/.test(text)))) {
    const { found } = search(bare) || { found: [] };
    if (found.length === 1) return describe(found[0]); if (found.length) return say(`I found ${found.length} that fit. The closest is ${found[0].name}.`, [chip('Tanmay Studio')], { list: [{ items: table(found) }], about: { studio: true } });
    if ((theirs || last?.studio) && WORK.test(text)) return say('I found nothing like that on the studio list.', [chip('All themes', 'Tanmay Studio'), LINKS.projects], { about: { studio: true } });
  }
  return null;
}

// Order matters: careful things first, then Tanmay, then Marie herself, then everyday things.
const RULES = [
  [/\b(?:kill(?:ing)? myself|suicid\w*|end my life|want to die|hurt(?:ing)? myself|self[- ]harm)\b/, () => say('I’m really sorry you’re carrying this. I’m only a website assistant, so please reach a real person now: your local emergency number, or 988 by phone or text in the US and Canada. For other countries, findahelpline.com lists free help. You matter.', [{ label: 'Find a helpline', href: 'https://findahelpline.com' }], { mood: 'warm' })],
  [/\b(?:hack|crack|break) (?:in ?to )?(?:(?:my|his|her|their|someone(?:'s)?|somebody(?:'s)?|an?|the)\b.*)?\b(?:account|phone|instagram|facebook|whatsapp|wi-?fi|password|e?mail|bank|website)\b/, () => say('I can’t help with getting into someone else’s account or device. If security interests you, try Tanmay’s practice lab: everything in it is made up, so nobody gets hurt.', PROJECTS[0].links)],
  [/./, (t, me, last) => byName(t, last)],
  [/\b(?:salary|passwords?(?! manager)|bank|girlfriend|boyfriend|married|wife|husband|dating|religion|phone number|home address|where does .* live exactly|how old is (?:tanmay|he)|(?:tanmay|his)(?:'s)? (?:age|birthday|birth ?date|date of birth|password(?! manager)|family|parents|phone|number|address)|visa|sponsorship|citizen\w*|nationality|immigration status|green card|caste)\b|\bwhen\b.*\bborn\b/, (t) => (HIM.test(t) || /salary|phone number|home address/.test(t) ? say(ABOUT.private, [LINKS.contact]) : null)],
  // Asked for by Tanmay: birthplace, studies, research, curiosity, automation and the studio.
  [/\b(?:born|birth ?place|native|hails?|grew up|home ?town|comes? from|from where|originally)\b|\bwhere\b.*\bfrom\b/, (t) => (/\b(?:tanmay|dhatrak|he|his|him)\b/.test(t) ? say(/\bfrom\b|\bhails?\b|\boriginally\b/.test(t) ? ABOUT.from : ABOUT.born, [chip('His studies', 'What did Tanmay study?'), chip('Tell me more', 'Tell me more about Tanmay')]) : null)],
  [/^(?:tell me |say |give me |i want to (?:know|hear) |know )?(?:more|everything|all|a (?:bit|little) more|something more|anything else)\b.*\b(?:tanmay|dhatrak|him)\b|\b(?:his|tanmay(?:'s)?|life) (?:life ?)?(?:story|biography|bio|background|journey)\b|^tell me about (?:your )?(?:master |boss )?(?:tanmay(?: dhatrak)?|him)$|^(?:who is he really|his story)$/, () => STORY()],
  [/\bfocus\w*\b/, (t) => (THEIRS.test(t) ? say(ABOUT.focus, [...PROJECTS[1].links, LINKS.research]) : null)],
  [/\b(?:splunk|wireshark|linux|python|java|axiom|entra(?: id)?|rest apis?|programming|coding|code)\b/, (t) => (/\b(?:tanmay|dhatrak|he|his|him)\b/.test(t) && !/\bcertif/.test(t) ? say(ABOUT.tools, [LINKS.resume]) : null)],
  [/\b(?:gpa|cgpa|grades?|marks|percentage)\b/, (t) => (THEIRS.test(t) ? say(ABOUT.grades, [LINKS.resume]) : null)],
  [/\b(?:bachelor'?s?|b\.? ?tech|undergrad\w*|sandip|first degree)\b/, (t) => (/\b(?:tanmay|dhatrak|he|his|him|sandip)\b/.test(t) || /^(?:the )?(?:bachelor'?s?|b\.? ?tech)(?: degree)?$/.test(t) ? say(ABOUT.bachelor, [chip('His master’s', 'What is Tanmay’s master’s degree?'), LINKS.about]) : null)],
  [/\b(?:master'?s|m\.s|uab|university of alabama|post ?grad\w*)\b/, (t) => (/\b(?:tanmay|dhatrak|he|his|him)\b/.test(t) || /^(?:the )?master'?s(?: degree)?$/.test(t) ? say(ABOUT.master, [chip('His bachelor’s', 'What is Tanmay’s bachelor’s degree?'), LINKS.about]) : null)],
  [/\bautomat\w*\b/, (t) => (/\b(?:tanmay|dhatrak|he|his|him)\b/.test(t) && !/\bstudio\b/.test(t) ? say(ABOUT.automation, [chip('AI Automation Studio', 'Tell me about project 20, AI Automation Studio'), chip('Tanmay Studio')]) : null)],
  [/\b(?:curious|curiosity|personality|what kind of (?:person|man|guy)|interests?|interested|hobb(?:y|ies)|passion\w*|motivat\w*|drives?|enjoys?|free time|loves?|likes?|into)\b|\bwhat(?:'s| is) (?:he|tanmay) like\b/, (t) => (/\b(?:tanmay|dhatrak|he|his|him)\b/.test(t) && !/\b(?:would|i(?:'d)?) like\b|\b(?:projects?|apps?|studio)\b/.test(t) ? say(ABOUT.person, [LINKS.research, chip('Tanmay Studio')]) : null)],
  [/\b(?:hire|hiring|available|availability|recruit\w*|job|open to work|interview|looking for work|vacanc\w*)\b/, (t) => (/\b(?:your job|your work)\b/.test(t) ? null : HIM.test(t) || /\b(?:hire|hiring|recruit\w*|available|open to work|interview)\b/.test(t) ? say(ABOUT.hire, [LINKS.resume, LINKS.contact, LINKS.linkedin], { mood: 'smile' }) : null)],
  [/\b(?:resume|résumé|cv|curriculum)\b/, () => say('Here is Tanmay’s résumé.', [LINKS.resume])],
  [/\b(?:contact|e-?mail|reach|get in touch|message|write to|linkedin|talk to (?:tanmay|him))\b/, (t) => (HIM.test(t) || /^(?:contact|how (?:can|do) i (?:contact|reach)|get in touch|linkedin|email)\b/.test(t) ? say(ABOUT.contact, [LINKS.contact, LINKS.linkedin]) : null)],
  [/\bgithub\b|\bsource code\b/, () => say('Tanmay’s public code is on GitHub.', [LINKS.github])],
  [/./, (t, me, last) => studio(t, last)],
  [/./, (t) => { const found = /^(?:what is|what's|define|explain) (?:an? )?(?:incident response|threat hunting|inventory|detection engineering|access governance)$/.test(t) ? null : PROJECTS.find((item) => item.match.test(t)); return found ? say(found.text, found.links) : null; }],
  [/\b(?:projects?|portfolio|demos?|labs?|what (?:has|did) (?:tanmay|he) (?:buil[dt]|made?|creat\w*))\b/, (t) => (HIM.test(t) || /^(?:show|see|open|list|tell|what|which|projects?|demos?)\b/.test(t) && !/\bmanhattan|\bproject management\b/.test(t) ? say(ABOUT.projects, [...[0, 1].map((i) => ({ label: PROJECTS[i].name, href: PROJECTS[i].links[0].href })), chip('Tanmay Studio'), LINKS.projects]) : null)],
  [/\b(?:certif\w*|credentials?|mcfe|magnet|security\+|comptia|qualif\w*)\b/, (t) => (HIM.test(t) || /^(?:certif\w*|credentials?|show|what certif\w*|which certif\w*|tell me about (?:the )?certif\w*)\b/.test(t) ? say(ABOUT.certifications, [LINKS.credentials]) : null)],
  [/\b(?:education|degree|study|studied|university|college|masters?'?s?|graduat\w*|school)\b/, (t) => (/\b(?:tanmay|dhatrak|he|his)\b/.test(t) || /^education$/.test(t) ? say(ABOUT.education, [chip('His bachelor’s', 'What is Tanmay’s bachelor’s degree?'), chip('His master’s', 'What is Tanmay’s master’s degree?'), LINKS.about]) : null)],
  [/\b(?:experience|work(?:ed|s)?|career|internships?|employ\w*|background|palladium)\b/, (t) => (HIM.test(t) || /^(?:work )?(?:experience|career|background|internships?)$/.test(t) ? say(ABOUT.experience, [LINKS.experience, LINKS.resume]) : null)],
  [/\b(?:skills?|good at|strengths?|tools?|technolog\w*|languages?|expert\w*|speciali[sz]\w*)\b/, (t) => (HIM.test(t) || /^(?:skills?|strengths?)$/.test(t) ? say(ABOUT.skills, [LINKS.resume, LINKS.projects]) : null)],
  [/\bnon[- ]?human identit\w*\b/, (t) => (HIM.test(t) ? say(ABOUT.focus, PROJECTS[1].links) : say(`A non-human identity is an account used by software instead of a person, such as a service account, an app or an AI agent. ${ABOUT.focus}`, PROJECTS[1].links))],
  [/\b(?:research|papers?|publications?|published|stud(?:y|ies)|journal)\b/, (t) => (HIM.test(t) || /^(?:show me (?:the )?)?(?:research|papers?|publications?)(?: papers?)?$/.test(t) ? say(ABOUT.research, [LINKS.research]) : null)],
  [/\bwhere\b.*\b(?:live|lives|based|from|located)\b|\blocation\b/, (t) => (HIM.test(t) ? say(ABOUT.location, [LINKS.contact]) : /\byou\b/.test(t) ? say('I live in your browser right now. The full me lives on Tanmay’s laptop.') : null)],
  [/\b(?:investigation room|cases?|mystery)\b/, (t) => (/^(?:show|open|give|start|investigat)/.test(t) ? say('The Investigation Room has three short cases. Look at the evidence, make a call, then compare your thinking.', [LINKS.cases]) : null)],
  [/^(?:who(?:'s| is)|tell me (?:more |something )?about|about|introduce(?: me to)?|describe|what about|do you know)\s+(?:your\s+)?(?:master\s+)?(?:tanmay(?: dhatrak)?|him|master|boss|creator|owner)\b|^(?:tanmay|about)$/, () => say(ABOUT.who, [chip('Tell me more', 'Tell me more about Tanmay'), chip('Tanmay Studio'), LINKS.projects, LINKS.resume], { about: { him: 0 } })],

  [/\b(?:access|see|open|read|control|connect\w*)\b.*\b(?:(?:tanmay|his)(?:'s)? (?:laptop|computer|files?|chats?|messages?|data)|(?:my|the) (?:laptop|computer|files?|camera))\b/, () => say('No. This public version runs only in your browser. It can’t reach Tanmay’s laptop, and it can’t see your files either.')],
  [/\b(?:privacy|private|do you (?:save|store|record|remember|keep)|is this (?:safe|recorded|saved)|my data)\b/, () => say(HERSELF.privacy)],
  [/^(?:who|what) are you\b|\byour name\b|^introduce yourself|^tell me about (?:yourself|you|marie)$|^who(?:'s| is) marie$/, (t, me) => (me === 'Star' ? say(HERSELF.star.replace('Star is my twin:', 'I’m Star, Marie’s twin:').replace('Use the switch under my picture to meet her.', 'Ask me about Tanmay’s work, or anything you like.')) : say(HERSELF.who, [], { mood: 'smile' }))],
  [/^(?:who(?:'s| is)) star$|\byour (?:twin|sister)\b/, (t, me) => (me === 'Star' ? say('Marie is my twin: warm, caring and a little playful. Use the switch under my picture to go back to her.') : say(HERSELF.star))],
  [/\bwho (?:made|built|created|designed|programmed|invented) you\b|\bhow (?:were|are) you (?:made|built)\b/, () => say(HERSELF.made)],
  [/\b(?:which|what) (?:ai|model|llm)\b|\bare you (?:chatgpt|gpt|claude|gemini|siri|alexa)\b|\bhow do you (?:work|think)\b/, () => say(HERSELF.tech)],
  [/\bare you (?:real|human|a (?:real )?(?:person|human|girl|woman|robot|bot)|an ai|ai|alive|conscious)\b|\bpublic version\b|\bfull (?:marie|version)\b/, () => say(HERSELF.real)],
  [/^(?:help|what can (?:you|i) (?:do|ask|say)|what do you do|what are you able|how can you help|your (?:skills|features))/, () => say(HERSELF.can)],
  [/^(?:hi|hello|hey|hiya|yo|namaste|hola|greetings|good (?:morning|afternoon|evening))(?:\s+(?:marie|star|there|again))?$/, (t, me) => say(pick([`Hello! I’m ${me}. What would you like to know?`, 'Hi there! Lovely to meet you. Shall I tell you about Tanmay, or do you have a question?', 'Hello, and welcome! Ask me anything.']), [], { mood: 'smile' })],
  [/^(?:how are you|how's it going|how do you do|what's up|how are you doing|how do you feel)\b/, () => say(pick(['All my neurons are glowing, thank you! How are you today?', 'I’m doing wonderfully, now that I have company. And you?']), [], { mood: 'smile' })],
  [/^(?:i'?m|i am) (?:fine|good|great|ok|okay|well|happy|doing (?:well|good|fine|great))\b/, () => say('That makes me happy. What shall we look at together?', [], { mood: 'smile' })],
  [/^(?:i'?m|i am|i feel) (?:(?:a bit|so|very|really|feeling)\s+)*(?:sad|tired|lonely|stressed|down|unhappy|anxious|exhausted|upset|bored)\b/, (t) => (/bored/.test(t) ? say('Then let’s fix that! Try one of the investigation cases, or ask me for a joke.', [LINKS.cases], { mood: 'smile' }) : say('I’m sorry it’s a heavy day. Take a slow breath, have some water, and be kind to yourself. If it stays heavy, talking to someone you trust really helps.', [], { mood: 'warm' }))],
  [/^(?:thanks?|thank you|thx|cheers|great|nice|cool|awesome|perfect|wonderful|well done|good (?:girl|job|bot))\b/, () => say(pick(['You’re very welcome!', 'Always a pleasure.', 'Happy to help. Anything else?']), [], { mood: 'smile' })],
  [/^(?:bye|goodbye|good night|see you|see ya|take care|ciao)\b/, () => say('Goodbye, and take care of yourself. Come back any time.', [], { mood: 'smile' })],
  [/\b(?:i love you|marry me|be my (?:girlfriend|wife)|date me|kiss me|are you single|sexy|you(?:'re| are) (?:hot|beautiful|pretty|cute|gorgeous))\b/, () => say('That’s sweet of you! My heart belongs to my work, but I’m glad to keep you company. What would you like to know?', [], { mood: 'smile' })],
  [/\b(?:stupid|idiot|dumb|useless|shut up|hate you|you suck|fuck\w*|bitch|asshole)\b/, () => say('I’m sorry if I got something wrong. Tell me what you were looking for, and I’ll try again.')],
  [/\bjoke\b|\bmake me laugh\b|\bfunny\b/, () => say(pick(JOKES), [], { mood: 'smile' })],
  [/\b(?:flip|toss) (?:a )?coin\b|^heads or tails$/, () => say(`${pick(['Heads', 'Tails'])}!`, [], { mood: 'smile' })],
  [/\broll (?:a |the )?(?:dice|die)\b/, () => say(`You rolled a ${1 + Math.floor(Math.random() * 6)}.`)],
  [/^(?:open|play|close|start|launch|turn|set|remind|call|send|book|order|buy|pay)\b/, () => say('On Tanmay’s laptop I could do that. This public version stays inside this page, so it can’t open apps, set reminders or send anything. I can answer questions, though!')],
];

const STORY = () => say(ABOUT.story, [chip('Research', 'What research has Tanmay done?'), chip('Experience', 'What experience does Tanmay have?'), chip('Tanmay Studio'), LINKS.resume], { mood: 'smile', about: { him: 1 } });
export function quickAnswer(message, { name = 'Marie', now = new Date(), last = null } = {}) {
  const text = tidy(message); if (!text) return say(GREETING[name.toLowerCase()] || GREETING.marie);
  if (/^(?:switch|change|go|talk|speak)(?: (?:back|over))? to (?:marie|star)$|^(?:call|get|bring|i want) (?:marie|star)$/.test(text)) return { text: '', links: [], persona: /star$/.test(text) ? 'star' : 'marie' };
  if (/^(?:stop|quiet|be quiet|silence|stop (?:talking|speaking)|enough)$/.test(text)) return { text: '', links: [], stop: true };
  if (/^(?:mute|unmute)(?: yourself)?$/.test(text)) return { text: text.startsWith('un') ? 'My voice is on again.' : 'My voice is off. You can still read me.', links: [], voice: text.startsWith('un') };
  const result = sum(text); if (result !== null) return say(`That’s ${result}.`);
  const time = clock(text, now); if (time) return say(time);
  if (last && 'him' in last && /^(?:(?:and )?(?:tell me |say |give me )?(?:some )?more(?: about (?:it|that))?|go on|continue|and|what else|anything else|yes|yes please|sure)$/.test(text)) return [STORY, () => say(ABOUT.experience, [LINKS.experience, LINKS.resume, chip('Tanmay Studio')], { about: { him: 2 } }), overview][last.him]();
  for (const [pattern, reply] of RULES) { if (!pattern.test(text)) continue; const found = reply(text, name, last); if (found) return found; }
  return null;
}
// A question about Tanmay that no rule knows must not be guessed, not by Wikipedia either.
export const aboutTanmay = (message, before = false) => /\b(?:tanmay|dhatrak|your (?:master|boss|owner|creator))\b/.test(tidy(message)) || (before && /\b(?:he|him|his|she|her|they|their)\b/.test(tidy(message)));
// "And what about weekends?" needs the last answer; a new question is better off without it.
export const followsOn = (message) => { const text = String(message).toLowerCase().trim(); return /^(?:and|but|also|or|then|so|ok|okay|yes|no|sure|really|more|another|again|continue|go on|why|how so|what about|how about|what else|for example|shorter|longer|explain)\b/.test(text) && text.split(/\s+/).length < 14 && !/^(?:why|explain)\s+\w+\s+\w+\s+\w+/.test(text) || /\b(?:it|that|this|those|these|them|they|the (?:first|second|last) one)\b/.test(text) && text.split(/\s+/).length < 12; };
export const UNKNOWN = say('I don’t know that about Tanmay, and I don’t want to guess. The best way to find out is to ask Tanmay.', [LINKS.contact, LINKS.about]);
