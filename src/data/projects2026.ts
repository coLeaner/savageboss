import type { ImageMetadata } from 'astro';
import bossformLogo from '../assets/logos/bossform.webp';
import habitLogo from '../assets/logos/habit.png';
import mansaLogo from '../assets/logos/mansastock-dark.webp';

/**
 * Everything Abraham built in 2026, for /projects.
 *
 * Commit counts and the month-by-month bars come from the same December 19
 * snapshot as src/data/wrapped2026.ts: his own commits on each project's
 * main branch. Only links that the portfolio already shows publicly are
 * listed; the rest stay unlinked.
 */

export type Kind = 'web' | 'phone' | 'ai' | 'team';

export type Project = {
	name: string;
	tagline: string;
	about: string;
	kinds: Kind[];
	stack: string[];
	/** His own 2026 commits, Jan → Dec. */
	months: number[];
	started: string;
	status: 'Live' | 'Building' | 'Team build';
	color: string;
	href?: string;
	logo?: ImageMetadata;
	svg?: string;
	featured?: boolean;
};

export const kindLabels: Record<Kind, string> = {
	web: 'Web',
	phone: 'Phone',
	ai: 'AI',
	team: 'Team',
};

export const projects: Project[] = [
	{
		name: 'MansaStock',
		tagline: 'Run your whole shop from one app.',
		about: 'Point of sale, stock, staff, an online store builder and an AI assistant for Liberian businesses, on the web and on the phone.',
		kinds: ['web', 'phone', 'ai'],
		stack: ['Next.js', 'Convex', 'Clerk', 'Expo'],
		months: [0, 15, 9, 17, 22, 17, 93, 71, 69, 141, 35, 65],
		started: 'Feb',
		status: 'Live',
		color: '#1ed760',
		href: 'https://mansa-stock.vercel.app',
		logo: mansaLogo,
		featured: true,
	},
	{
		name: 'BossForm',
		tagline: 'Forms, events and automations.',
		about: 'Build forms and event passes, collect responses, and let automations and an AI helper do the follow-up.',
		kinds: ['web', 'ai'],
		stack: ['Next.js', 'Convex', 'Clerk', 'AI SDK'],
		months: [0, 0, 0, 0, 0, 0, 0, 0, 6, 118, 1, 1],
		started: 'Sep',
		status: 'Live',
		color: '#8ab4ff',
		href: 'https://bossform.vercel.app/',
		logo: bossformLogo,
	},
	{
		name: 'Weddings Kit',
		tagline: 'A wedding, planned in one place.',
		about: 'Host dashboard, guest website, RSVPs, seating, gifts by mobile money, photos and a live guest hall, plus a phone app.',
		kinds: ['web', 'phone'],
		stack: ['Next.js', 'Supabase', 'Cloudflare', 'Expo'],
		months: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 127, 7],
		started: 'Nov',
		status: 'Building',
		color: '#ff6fb5',
	},
	{
		name: 'School management system',
		tagline: 'A computer school, run properly.',
		about: 'Students, cohorts and levels, resits, invoices and receipts with QR check codes. Built in two weeks.',
		kinds: ['web'],
		stack: ['Laravel', 'React', 'PostgreSQL'],
		months: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 69],
		started: 'Dec',
		status: 'Building',
		color: '#f5b56b',
	},
	{
		name: 'Connectz',
		tagline: 'Digital contact cards.',
		about: 'Share who you are with one tap. Cards, contacts, follow-up reminders and an inbox.',
		kinds: ['web', 'team'],
		stack: ['React', 'Supabase'],
		months: [0, 0, 0, 0, 0, 0, 0, 0, 11, 25, 11, 1],
		started: 'Sep',
		status: 'Team build',
		color: '#c9a7ff',
		href: 'https://libconnectz.com/login',
		svg: '/logos/connectz.svg',
	},
	{
		name: 'Event Kit',
		tagline: 'Weddings Kit, grown up for every event.',
		about: 'Events, editable ticket designs, printed tickets and door sales where a group ticket lets the whole group in.',
		kinds: ['web', 'team'],
		stack: ['Next.js', 'Convex', 'Clerk'],
		months: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4],
		started: 'Dec',
		status: 'Team build',
		color: '#ff8a5b',
	},
	{
		name: 'BossForm MCP',
		tagline: 'BossForm, for AI agents.',
		about: 'A server that lets AI assistants create, edit and check BossForm forms for you.',
		kinds: ['ai'],
		stack: ['TypeScript', 'MCP'],
		months: [0, 0, 0, 0, 0, 0, 0, 0, 0, 7, 0, 0],
		started: 'Oct',
		status: 'Building',
		color: '#6fa0ff',
	},
	{
		name: 'Habit',
		tagline: 'Small habits, every day.',
		about: 'A habit tracker with native controls on Android and iOS, reminders and home-screen widgets.',
		kinds: ['phone'],
		stack: ['Expo', 'React Native'],
		months: [0, 0, 0, 0, 0, 0, 5, 1, 5, 1, 1, 0],
		started: 'Jul',
		status: 'Building',
		color: '#ffd84d',
		href: 'https://habitmarketing.netlify.app/',
		logo: habitLogo,
	},
	{
		name: 'Social Todo',
		tagline: 'To-dos, with friends.',
		about: 'Share tasks, upload pictures and earn badges. Containerised with Docker, Postgres and Redis.',
		kinds: ['web'],
		stack: ['Django', 'PostgreSQL', 'Redis', 'Docker'],
		months: [0, 0, 3, 5, 15, 0, 0, 0, 0, 0, 0, 0],
		started: 'Mar',
		status: 'Building',
		color: '#5ee0c0',
	},
	{
		name: 'Savage Boss',
		tagline: 'This portfolio.',
		about: 'GSAP animations, a guestbook, a T-Rex who naps after 10 PM, and now a year-end wrap.',
		kinds: ['web'],
		stack: ['Astro', 'GSAP', 'Supabase'],
		months: [0, 0, 0, 0, 0, 0, 8, 3, 0, 9, 2, 0],
		started: 'Jul',
		status: 'Live',
		color: '#ecEae4',
		href: '/',
	},
	{
		name: 'Noteme',
		tagline: 'Notes with an AI inside.',
		about: 'A notes app for the phone with rich text, voice and AI help.',
		kinds: ['phone', 'ai'],
		stack: ['Expo', 'Supabase'],
		months: [12, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
		started: 'Jan',
		status: 'Building',
		color: '#9fb4ff',
	},
];

export const total = (p: Project) => p.months.reduce((a, b) => a + b, 0);
