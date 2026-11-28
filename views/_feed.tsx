import type { ReactNode } from 'react'
import { AppRow, PostCard } from './_components'
import {
	asString,
	formatDate,
	getProjects,
	getWriting,
	isTruthy,
} from './_content'
import { me } from './_me'
import portraitImg from './assets/avatar_400.webp'
import './_feed.css'

const FEATURED_MAX = 5

export function Feed({ intro }: { intro?: ReactNode }) {
	const projects = getProjects()
	const writing = getWriting()
	const featured = projects
		.filter((p) => isTruthy(p.data.featured))
		.slice(0, FEATURED_MAX)
	const first = asString(writing.at(-1)?.data.published)

	return (
		<div className='columns feed'>
			<aside className='side'>
				<section className='card profile'>
					<img
						src={portraitImg}
						alt='Crayon drawing of Xiaoxing in green glasses, smiling'
						width={96}
						height={96}
					/>
					<div>
						<h1>{me.name}</h1>
						<p className='handle'>{me.handle}</p>
					</div>
					<div className='profile-intro'>{intro}</div>
					<p className='profile-stats'>
						<span>
							<strong>{writing.length}</strong> posts
						</span>
						<a href='/projects'>
							<strong>{projects.length}</strong> projects
						</a>
						<a href='/about'>{me.place}</a>
					</p>
					<div className='profile-buttons'>
						<a className='button' data-kind='primary' href='/rss.xml'>
							Follow
						</a>
						<a className='button' href={`mailto:${me.email}`}>
							Email
						</a>
					</div>
				</section>

				{featured.length > 0 && (
					<section className='card feed-apps'>
						<h2>Projects</h2>
						{featured.map((project) => (
							<AppRow key={project.slug} project={project} />
						))}
						<a className='feed-apps-all' href='/projects'>
							See all {projects.length}
						</a>
					</section>
				)}
			</aside>

			<section className='main' aria-label='Writing'>
				{writing.map((entry) => (
					<PostCard key={entry.slug} entry={entry} />
				))}
				{first && (
					<p className='feed-end'>
						You have reached the first post, from {formatDate(first)}.
					</p>
				)}
			</section>
		</div>
	)
}
