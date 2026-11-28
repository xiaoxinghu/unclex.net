import type { ReactNode } from 'react'
import {
	AppIcon,
	AppRow,
	Fact,
	Facts,
	Get,
	Group,
	StackLink,
	Status,
} from './_components'
import {
	asString,
	type Entry,
	entryKey,
	entryTitle,
	formatDate,
	type Heading,
	kindOf,
	parseList,
	relatedProjects,
	topHeadings,
	writingAbout,
} from './_content'
import { EntryPage } from './_entry'
import { RootLayout } from './RootLayout'

function displayUrl(url: string) {
	return url.replace(/^https?:\/\//, '').replace(/\/$/, '')
}

function Outside({ url }: { url: string }) {
	const parts = displayUrl(url).split('/')
	return (
		<a href={url}>
			{parts.map((part, i) => (
				<span key={`${i}-${part}`}>
					{part}
					{i < parts.length - 1 && (
						<>
							/<wbr />
						</>
					)}
				</span>
			))}{' '}
			<span aria-hidden='true'>↗</span>
		</a>
	)
}

export default function ProjectView(props: {
	children: ReactNode
	entry?: Entry
	headings?: Heading[]
	title?: string
	description?: string
	slug: string
	status?: string
	tags?: string
	published?: string
	updated?: string
	repo?: string
	website?: string
	docs?: string
}) {
	const {
		children,
		entry: self,
		title = 'Project',
		description,
		slug,
		status,
		tags,
		published,
		updated,
		repo,
		website,
		docs,
	} = props

	const headings = topHeadings(props.headings)
	const writing = self ? writingAbout(self) : []
	const related = self ? relatedProjects(self) : []
	const tagList = parseList(tags)

	return (
		<RootLayout slug={slug}>
			<EntryPage
				section={{ href: '/projects', label: 'projects' }}
				head={
					<header className='page-head'>
						<p className='page-crumb'>
							<a href='/projects'>projects</a>
							{' / '}
							{self ? entryKey(self) : title}
						</p>
						<div className='app-head-main'>
							{self && <AppIcon project={self} size='xl' />}
							<div>
								<h1>{title}</h1>
								{self && <p className='app-head-kind'>{kindOf(self)}</p>}
							</div>
							{self && <Get project={self} big />}
						</div>
						{description && <p className='page-intro'>{description}</p>}
					</header>
				}
				facts={
					<Facts>
						{status && (
							<Fact label='Status'>
								<Status status={status} />
							</Fact>
						)}
						{tagList.length > 0 && (
							<Fact label='Tags'>{tagList.join(', ').toLowerCase()}</Fact>
						)}
						{published && (
							<Fact label='Published'>
								<time dateTime={published}>{formatDate(published)}</time>
							</Fact>
						)}
						{updated && updated !== published && (
							<Fact label='Updated'>
								<time dateTime={updated}>{formatDate(updated)}</time>
							</Fact>
						)}
						{repo && (
							<Fact label='Repo'>
								<Outside url={repo} />
							</Fact>
						)}
						{website && (
							<Fact label='Website'>
								<Outside url={website} />
							</Fact>
						)}
						{docs && (
							<Fact label='Docs'>
								<Outside url={docs} />
							</Fact>
						)}
					</Facts>
				}
				more={
					(headings.length > 1 || writing.length > 0 || related.length > 0) && (
						<>
							{writing.length > 0 && (
								<Group label='Writing about it' count={writing.length}>
									{writing.map((w) => (
										<StackLink
											key={w.slug}
											href={w.slug}
											title={entryTitle(w)}
											sub={formatDate(asString(w.data.published))}
										/>
									))}
								</Group>
							)}
							{related.length > 0 && (
								<Group label='Related projects' count={related.length}>
									{related.map((p) => (
										<AppRow key={p.slug} project={p} />
									))}
								</Group>
							)}
							{headings.length > 1 && (
								<Group label='On this page'>
									{headings.map((h) => (
										<a key={h.id} href={`#${h.id}`}>
											{h.text}
										</a>
									))}
								</Group>
							)}
						</>
					)
				}
			>
				{children}
			</EntryPage>
		</RootLayout>
	)
}
