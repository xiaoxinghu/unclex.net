import type { ReactNode } from 'react'
import { AppRow, Byline, Fact, Facts, Group, PostActions } from './_components'
import {
	type Entry,
	formatDate,
	type Heading,
	isTruthy,
	parseList,
	projectsOf,
	topHeadings,
	wordsOf,
} from './_content'
import { EntryPage } from './_entry'
import { me } from './_me'
import { RootLayout } from './RootLayout'
import avatarImg from './assets/avatar_64.webp'

export default function PostView(props: {
	children: ReactNode
	entry?: Entry
	headings?: Heading[]
	title?: string
	description?: string
	slug: string
	published?: string
	updated?: string
	tags?: string
	series?: string
	draft?: string | boolean
}) {
	const {
		children,
		entry: self,
		title = 'Writing',
		description,
		slug,
		published,
		updated,
		tags,
		series,
		draft,
	} = props

	const headings = topHeadings(props.headings)
	const projects = self ? projectsOf(self) : []
	const words = self ? wordsOf(self) : 0
	const tagList = parseList(tags)

	return (
		<RootLayout slug={slug}>
			<EntryPage
				section={{ href: '/', label: 'writing' }}
				notice={
					isTruthy(draft) && (
						<p className='entry-notice' role='status'>
							Draft: this page is not published yet.
						</p>
					)
				}
				head={
					<header className='page-head'>
						<div className='post-head-by'>
							<img
								className='post-avatar'
								src={avatarImg}
								alt=''
								width={44}
								height={44}
							/>
							<Byline date={published} />
						</div>
						<h1>{title}</h1>
						{description && <p className='page-intro'>{description}</p>}
					</header>
				}
				facts={
					<Facts>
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
						{words > 0 && <Fact label='Length'>{words} words</Fact>}
						{series && <Fact label='Series'>{series}</Fact>}
						{tagList.length > 0 && (
							<Fact label='Tags'>{tagList.join(', ').toLowerCase()}</Fact>
						)}
						<Fact label='By'>
							<a href='/about'>{me.fullName}</a>
						</Fact>
					</Facts>
				}
				more={
					(headings.length > 1 || projects.length > 0) && (
						<>
							{projects.length > 0 && (
								<Group label='In this post' count={projects.length}>
									{projects.map((p) => (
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
				foot={self && <PostActions entry={self} />}
			>
				{children}
			</EntryPage>
		</RootLayout>
	)
}
