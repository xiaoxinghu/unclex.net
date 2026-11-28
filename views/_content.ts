import { type ContentEntry, getCollection } from 'orga-build:content'

// A heading of an org page as it renders, from the `headings` its compiled
// module exports.
export type Heading = { level: number; id: string; text: string }

export type Entry = ContentEntry & {
	extra?: {
		words?: number
	}
}

export function asString(value: unknown, fallback = '') {
	return typeof value === 'string' ? value : fallback
}

export function isTruthy(value: unknown) {
	return value === true || value === 'true'
}

export function parseList(value: unknown): string[] {
	if (Array.isArray(value)) return value.map(String).filter(Boolean)
	if (typeof value !== 'string') return []
	return value
		.split(',')
		.map((v) => v.trim())
		.filter(Boolean)
}

export function parseSlugs(value: unknown): string[] {
	return parseList(value)
		.flatMap((v) => v.split(/\s+/))
		.map((v) => v.replace(/\.org$/, ''))
		.filter(Boolean)
}

export function entryKey(entry: Entry) {
	return entry.slug.replace(/\/+$/, '').split('/').pop() ?? entry.id
}

export function entryTitle(entry: Entry) {
	return asString(entry.data.title, entryKey(entry))
}

export function projectDate(project: Entry) {
	return asString(project.data.updated) || asString(project.data.published)
}

export function formatDate(date: string) {
	const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(date)
	if (!match) return date
	const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
	return `${months[Number(match[2]) - 1]} ${Number(match[3])}, ${match[1]}`
}

export function cardImage(entry: Entry) {
	return asString(entry.data.preview) || asString(entry.data.image)
}

export function kindOf(project: Entry) {
	return asString(project.data.kind) || (parseList(project.data.tags)[0] ?? '')
}

export function getLink(project: Entry) {
	return (
		asString(project.data.website) ||
		asString(project.data.repo) ||
		asString(project.data.docs) ||
		project.slug
	)
}

// The headings an "On this page" list shows: an org `*` renders as h1.
export function topHeadings(headings: Heading[] = []): Heading[] {
	return headings.filter((h) => h.level === 1)
}

export function wordsOf(entry: Entry): number {
	return entry.extra?.words ?? 0
}

export function getProjects(): Entry[] {
	return (getCollection('projects') as Entry[]).sort((a, b) =>
		projectDate(b).localeCompare(projectDate(a)),
	)
}

export function getWriting(): Entry[] {
	return (getCollection('writing') as Entry[]).sort((a, b) =>
		asString(b.data.published).localeCompare(asString(a.data.published)),
	)
}

export function projectsOf(writing: Entry) {
	const projects = getProjects()
	return parseSlugs(writing.data.projects)
		.map((key) => projects.find((p) => entryKey(p) === key))
		.filter((p): p is Entry => p !== undefined)
}

export function writingAbout(project: Entry) {
	const key = entryKey(project)
	return getWriting().filter((w) => parseSlugs(w.data.projects).includes(key))
}

export function relatedProjects(project: Entry) {
	const key = entryKey(project)
	const named = parseSlugs(project.data.relatedprojects)
	return getProjects().filter(
		(p) =>
			p.slug !== project.slug &&
			(named.includes(entryKey(p)) ||
				parseSlugs(p.data.relatedprojects).includes(key)),
	)
}
