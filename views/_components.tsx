import type { CSSProperties, ReactNode } from 'react'
import {
	asString,
	cardImage,
	type Entry,
	entryKey,
	entryTitle,
	formatDate,
	getLink,
	kindOf,
	projectsOf,
	wordsOf,
} from './_content'
import {
	LinkIcon,
	projectGlyphs,
	ReplyIcon,
	RssIcon,
	ThemeIcon,
} from './_icons'
import { elsewhere, me } from './_me'

import avatarImg from './assets/avatar_64.webp'
import './_app.css'
import './_button.css'
import './_facts.css'
import './_group.css'
import './_nav.css'
import './_page-head.css'
import './_post.css'
import './_status.css'

// Writing is the home page: the feed. /writing serves the same feed, for
// links from outside.
const navLinks = [
	{ href: '/', label: 'Writing', under: ['/writing'] },
	{ href: '/projects', label: 'Projects', under: ['/projects'] },
	{ href: '/about', label: 'About', under: ['/about', '/cv'] },
]

function normalize(path: string) {
	return path.replace(/\/+$/, '') || '/'
}

/** The top of every page: the name, the three sections, the theme switch
 *  and the feed. */
export function Header({ slug }: { slug: string }) {
	const current = normalize(slug)
	return (
		<header className='top'>
			<a href='/' className='top-brand'>
				<img src={avatarImg} alt='' width={32} height={32} />
				{me.name}
			</a>
			<nav className='top-nav' aria-label='Sections'>
				{navLinks.map((link, i) => {
					const active =
						current === link.href ||
						link.under.some((p) => current === p || current.startsWith(`${p}/`))
					return (
						<a
							key={link.href}
							href={link.href}
							aria-current={active ? 'page' : undefined}
						>
							<span className='top-num' aria-hidden='true'>
								{i + 1}
							</span>
							{link.label}
						</a>
					)
				})}
			</nav>
			<div className='top-actions'>
				{/* Its label is the theme's name, from the theme's --theme-name. */}
				<button
					type='button'
					className='button theme-switch'
					data-js
					data-theme-switch
					aria-label='Switch theme'
					title='Switch theme'
				>
					<ThemeIcon />
				</button>
				<a className='button top-rss' href='/rss.xml'>
					<RssIcon />
					RSS
				</a>
			</div>
		</header>
	)
}

/** The last line of every page: who, how, and where else. */
export function Footer() {
	return (
		<footer className='foot'>
			<span>
				© {me.fullName} · Written in org-mode, built with{' '}
				<a href='/projects/orgajs'>orga.js</a>
			</span>
			<nav aria-label='Elsewhere'>
				{elsewhere.map((link) => (
					<a key={link.label} href={link.href}>
						{link.label}
					</a>
				))}
				<a href='/cv'>CV</a>
			</nav>
		</footer>
	)
}

/** A stable number from 1 to 7 for a key that has no glyph of its own. */
function tintFor(key: string) {
	let sum = 0
	for (const char of key) sum += char.charCodeAt(0)
	return (sum % 7) + 1
}

/** A project's icon: a tile in the project's tint with its glyph, its
 *  `#+icon:` image, or its initial. `plain` is the small round one in a chip. */
export function AppIcon({
	project,
	size = 'md',
	plain,
}: {
	project: Entry
	size?: 'xs' | 'md' | 'lg' | 'xl'
	plain?: boolean
}) {
	const key = entryKey(project)
	const glyph = projectGlyphs[key]
	const image = asString(project.data.icon)
	const tint = glyph?.tint ?? tintFor(key)
	return (
		<span
			className='app-icon'
			data-size={size}
			data-plain={plain ? '' : undefined}
			style={{ '--tint': `var(--tint-${tint})` } as CSSProperties}
			aria-hidden='true'
		>
			{image ? (
				<img src={image} alt='' />
			) : glyph ? (
				<svg viewBox='0 0 24 24' aria-hidden='true'>
					<path d={glyph.d} />
				</svg>
			) : (
				entryTitle(project).slice(0, 1).toUpperCase()
			)}
		</span>
	)
}

/** The small button that takes you to a project: its website, or its repo.
 *  `big` is the one at the top of a project's own page and on a story. */
export function Get({ project, big }: { project: Entry; big?: boolean }) {
	const label = `Get ${entryTitle(project)}`
	if (big) {
		return (
			<a
				className='button'
				data-kind='primary'
				href={getLink(project)}
				aria-label={label}
			>
				Get
			</a>
		)
	}
	return (
		<a className='get' href={getLink(project)} aria-label={label}>
			<span>Get</span>
		</a>
	)
}

/** One project in a list: icon, name, what it is, and Get. The name links
 *  to the project's page. `full` is for the projects index: a bigger icon
 *  and the description. */
export function AppRow({
	project,
	full,
	className,
}: {
	project: Entry
	full?: boolean
	className?: string
}) {
	const status = asString(project.data.status).toLowerCase()
	const kind = [kindOf(project), status && status !== 'active' ? status : '']
		.filter(Boolean)
		.join(', ')
	return (
		<article
			className={['app-row', className].filter(Boolean).join(' ')}
			data-full={full ? '' : undefined}
		>
			<AppIcon project={project} size={full ? 'lg' : 'md'} />
			<div className='app-row-text'>
				<h3>
					<a href={project.slug}>{entryTitle(project)}</a>
				</h3>
				<p className='app-row-kind'>{kind}</p>
				{full && (
					<p className='app-row-desc'>{asString(project.data.description)}</p>
				)}
			</div>
			<Get project={project} />
		</article>
	)
}

/** A project named under a post: a pill with its icon, linking to its page. */
export function AppChip({ project }: { project: Entry }) {
	return (
		<a className='app-chip' href={project.slug}>
			<span>
				<AppIcon project={project} size='xs' plain />
				{entryTitle(project)}
			</span>
		</a>
	)
}

/** Who wrote it and when: the line at the top of a post. */
export function Byline({ date, words }: { date?: string; words?: number }) {
	return (
		<p className='byline'>
			<strong>{me.name}</strong>
			<span className='handle'>{me.handle}</span>
			{date && (
				<>
					<span aria-hidden='true'>·</span>
					<time dateTime={date}>{formatDate(date)}</time>
				</>
			)}
			{words ? (
				<>
					<span aria-hidden='true'>·</span>
					<span>{words} words</span>
				</>
			) : null}
		</p>
	)
}

/** Reply by email, and copy the post's link. */
export function PostActions({ entry }: { entry: Entry }) {
	const subject = encodeURIComponent(`Re: ${entryTitle(entry)}`)
	return (
		<div className='post-actions'>
			<a className='action' href={`mailto:${me.email}?subject=${subject}`}>
				<ReplyIcon />
				Reply
			</a>
			<button type='button' className='action' data-js data-copy={entry.slug}>
				<LinkIcon />
				<span>Copy link</span>
			</button>
		</div>
	)
}

/** One piece of writing in the feed: who and when, its description as the
 *  post's text, a preview that links to it, the projects it is about, and
 *  the actions. */
export function PostCard({ entry }: { entry: Entry }) {
	const description = asString(entry.data.description)
	const image = cardImage(entry)
	const projects = projectsOf(entry)
	const words = wordsOf(entry)
	return (
		<article className='card post'>
			<img
				className='post-avatar'
				src={avatarImg}
				alt=''
				width={44}
				height={44}
			/>
			<div className='post-body'>
				<Byline date={asString(entry.data.published)} />
				{description && <p className='post-text'>{description}</p>}
				<a className='preview' href={entry.slug}>
					{image && <img src={image} alt='' loading='lazy' />}
					<span className='preview-text'>
						<h2>{entryTitle(entry)}</h2>
						<span className='preview-meta'>
							unclex.net{words > 0 && ` · ${words} words`}
						</span>
					</span>
				</a>
				<div className='post-foot'>
					<div className='post-apps'>
						{projects.map((p) => (
							<AppChip key={p.slug} project={p} />
						))}
					</div>
					<PostActions entry={entry} />
				</div>
			</div>
		</article>
	)
}

/** A card with a small heading, for the side column: "On this page",
 *  "Writing about it". */
export function Group({
	label,
	count,
	children,
}: {
	label: string
	count?: number
	children: ReactNode
}) {
	return (
		<section className='card group'>
			<h2>
				{label}
				{count !== undefined && (
					<>
						{' '}
						<span>{count}</span>
					</>
				)}
			</h2>
			{children}
		</section>
	)
}

/** A link on two lines for a group: a title, and a quieter line under it. */
export function StackLink({
	href,
	title,
	sub,
}: {
	href: string
	title: string
	sub?: string
}) {
	return (
		<a className='stack-link' href={href}>
			<span>{title}</span>
			{sub && <small>{sub}</small>}
		</a>
	)
}

/** Label and value pairs, e.g. status, tags, repo. Pass `<Fact>` children. */
export function Facts({ children }: { children: ReactNode }) {
	return <dl className='facts'>{children}</dl>
}

export function Fact({
	label,
	children,
}: {
	label: string
	children: ReactNode
}) {
	return (
		<>
			<dt>{label}</dt>
			<dd>{children}</dd>
		</>
	)
}

const statusTones: Record<string, 'ok' | 'warn'> = {
	active: 'ok',
	maintained: 'ok',
	wip: 'warn',
	experimental: 'warn',
}

export function statusTone(status: string) {
	return statusTones[status.toLowerCase()] ?? 'muted'
}

/** A project's status: a dot (filled when live, a ring otherwise) and the word. */
export function Status({ status }: { status: string }) {
	if (!status) return null
	return (
		<span className='status' data-tone={statusTone(status)}>
			{status.toLowerCase()}
		</span>
	)
}

/** Title and one intro line at the top of a card. `crumb` is the small line
 *  above the title that says where the page sits. */
export function PageHead({
	title,
	intro,
	crumb,
}: {
	title: string
	intro?: string
	crumb?: ReactNode
}) {
	return (
		<header className='page-head'>
			{crumb && <p className='page-crumb'>{crumb}</p>}
			<h1>{title}</h1>
			{intro && <p className='page-intro'>{intro}</p>}
		</header>
	)
}
