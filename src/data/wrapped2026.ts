/**
 * 2026 Wrapped: the numbers behind /wrapped.
 *
 * A snapshot taken on December 19, 2026 from GitHub: every commit Abraham
 * made in 2026 on the main branch of each project, with copies of the same
 * commit in two repos counted once. Times are Monrovia time (UTC+0).
 * Rerun the count and edit this file to refresh it.
 */

export const asOf = 'December 19, 2026';

export const totals = {
	commits: 1015,
	activeDays: 179,
	prsMerged: 232,
	projects: 16,
	newProjects: 11,
	streak: { days: 31, from: 'Sep 26', to: 'Oct 26' },
	busiestDay: { date: 'November 17', commits: 32, story: 'the day the Weddings Kit phone app was born' },
	nightOwlShare: 13, // % of commits between 10 PM and 5 AM
	withClaude: 211,
};

export const months = [
	{ m: 'Jan', n: 13 },
	{ m: 'Feb', n: 15 },
	{ m: 'Mar', n: 12 },
	{ m: 'Apr', n: 22 },
	{ m: 'May', n: 37 },
	{ m: 'Jun', n: 18 },
	{ m: 'Jul', n: 106 },
	{ m: 'Aug', n: 75 },
	{ m: 'Sep', n: 91 },
	{ m: 'Oct', n: 301 },
	{ m: 'Nov', n: 177 },
	{ m: 'Dec', n: 148 },
];

/** Commits per hour of the day, 0–23. */
export const hours = [24, 10, 10, 0, 0, 0, 11, 21, 16, 25, 33, 84, 84, 90, 81, 79, 81, 85, 92, 35, 37, 31, 46, 40];

export const weekdays = [
	{ d: 'Mon', n: 159 },
	{ d: 'Tue', n: 192 },
	{ d: 'Wed', n: 166 },
	{ d: 'Thu', n: 158 },
	{ d: 'Fri', n: 134 },
	{ d: 'Sat', n: 111 },
	{ d: 'Sun', n: 95 },
];

export type TopProject = {
	name: string;
	commits: number;
	note: string;
	color: string;
};

export const topProjects: TopProject[] = [
	{ name: 'MansaStock', commits: 554, note: 'web + phone app', color: '#1ed760' },
	{ name: 'Weddings Kit', commits: 134, note: 'web + phone app', color: '#ff6fb5' },
	{ name: 'BossForm', commits: 133, note: 'forms, events + MCP server', color: '#8ab4ff' },
	{ name: 'School system', commits: 69, note: 'built in two weeks', color: '#f5b56b' },
	{ name: 'Connectz', commits: 48, note: 'team build', color: '#c9a7ff' },
];

/** What MansaStock gained this year, in plain words. */
export const mansaShipped = [
	'AI assistant',
	'Point of sale',
	'Cashier PIN till',
	'Shifts + cash',
	'Online store builder',
	'End-of-day reports',
	'Loyalty + refunds',
	'Two currencies',
	'Staff rankings',
	'Phone app',
	'Appointments',
	'Global search',
];

export type Chapter = { when: string; title: string; line: string; tone: string };

export const chapters: Chapter[] = [
	{ when: 'Jan 1', title: 'Noteme', line: 'First commit of the year, at 1:38 AM.', tone: '#8ab4ff' },
	{ when: 'Feb 10', title: 'MansaStock', line: '“The bigening point of masa-stock.” The typo stays. It’s history.', tone: '#1ed760' },
	{ when: 'Mar 30', title: 'Social Todo', line: 'Docker, Postgres and Redis, all in one push.', tone: '#f5b56b' },
	{ when: 'May 12', title: 'MansaStock phone app', line: 'The shop goes into your pocket.', tone: '#1ed760' },
	{ when: 'Jul 8', title: 'Savage Boss', line: 'This very site. And a T-Rex who naps after 10 PM.', tone: '#ecEae4' },
	{ when: 'Aug', title: 'Habit', line: 'Native UI on both iOS and Android.', tone: '#ff8a5b' },
	{ when: 'Sep 24', title: 'BossForm', line: 'Forms, events, passes, automations. 118 commits in October alone.', tone: '#8ab4ff' },
	{ when: 'Oct 4', title: 'BossForm MCP', line: 'So AI agents can build forms too.', tone: '#8ab4ff' },
	{ when: 'Nov 7', title: 'Graduated', line: 'BSc Information Technology, BlueCrest. Done.', tone: '#ffd84d' },
	{ when: 'Nov 12', title: 'Weddings Kit', line: 'Guest sites, RSVPs, gifts by MoMo, a Live Hall.', tone: '#ff6fb5' },
	{ when: 'Dec 5', title: 'School system', line: 'Students, levels, resits, invoices with QR codes.', tone: '#f5b56b' },
	{ when: 'Dec 15', title: 'Event Kit', line: 'Weddings Kit grew up: tickets, door sales, events.', tone: '#ff6fb5' },
];

export const languages = [
	{ name: 'TypeScript', pct: 57, color: '#3178c6' },
	{ name: 'JavaScript', pct: 35, color: '#f7df1e' },
	{ name: 'PHP', pct: 4, color: '#8892bf' },
	{ name: 'Everything else', pct: 4, color: '#9b9990' },
];

export const words = [
	{ w: 'merge', n: 243 },
	{ w: 'add', n: 143 },
	{ w: 'fix', n: 57 },
	{ w: 'redesign', n: 27 },
	{ w: 'refactor', n: 20 },
	{ w: 'improve', n: 14 },
];

// One number per day of 2026 (Jan 1 → Dec 31), commits on default branches.
export const daily: number[] = [2, 0, 0, 1, 1, 0, 1, 0, 2, 0, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 4, 1, 0, 0, 2, 1, 1, 0, 2, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 3, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 3, 0, 1, 0, 4, 0, 0, 4, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 1, 5, 2, 2, 1, 1, 0, 0, 13, 0, 0, 0, 0, 0, 1, 2, 0, 2, 0, 0, 1, 2, 8, 0, 1, 0, 0, 0, 0, 0, 0, 2, 1, 0, 1, 0, 3, 0, 2, 0, 1, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1, 2, 1, 2, 4, 3, 7, 15, 10, 5, 10, 2, 4, 0, 0, 0, 2, 0, 0, 0, 10, 8, 0, 5, 3, 2, 2, 3, 4, 0, 2, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 6, 13, 10, 6, 0, 0, 3, 6, 5, 5, 4, 1, 6, 2, 3, 2, 9, 0, 2, 3, 2, 7, 9, 2, 7, 1, 0, 6, 5, 5, 1, 0, 1, 0, 0, 0, 12, 2, 0, 1, 6, 2, 1, 2, 12, 2, 5, 10, 8, 21, 8, 19, 5, 18, 18, 11, 13, 22, 19, 15, 12, 8, 23, 5, 14, 7, 2, 7, 1, 9, 0, 3, 2, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 6, 5, 0, 4, 18, 8, 4, 4, 32, 3, 4, 12, 4, 0, 3, 12, 3, 16, 11, 6, 6, 16, 11, 3, 8, 8, 23, 4, 2, 15, 12, 8, 0, 0, 8, 12, 16, 1, 7, 9, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
