import { AppIcon, AppRow, Get } from './_components'
import {
	asString,
	cardImage,
	type Entry,
	entryTitle,
	getProjects,
	isTruthy,
	kindOf,
	parseList,
	writingAbout,
} from './_content'
import { RootLayout } from './RootLayout'
import './_store.css'

const CATEGORY_MAX = 6
const STORY_MAX = 2

export default function ProjectsView({
	slug,
	description = "A collection of tools, apps, and systems I've built to solve real problems.",
}: {
	slug: string
	description?: string
}) {
	const projects = getProjects()

	function tagsOf(project: Entry) {
		return parseList(project.data.tags).map((tag) => tag.toLowerCase())
	}

	function tagLabel(tag: string) {
		const written =
			projects
				.flatMap((p) => parseList(p.data.tags))
				.find((t) => t.toLowerCase() === tag && t !== tag) ?? tag
		return written === tag
			? tag.slice(0, 1).toUpperCase() + tag.slice(1)
			: written
	}

	const counts = new Map<string, number>()
	for (const project of projects) {
		for (const tag of new Set(tagsOf(project))) {
			counts.set(tag, (counts.get(tag) ?? 0) + 1)
		}
	}
	const categories = [...counts]
		.filter(([, count]) => count > 1)
		.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
		.slice(0, CATEGORY_MAX)
		.map(([tag, count]) => ({ tag, count, label: tagLabel(tag) }))

	function categoryClasses(project: Entry) {
		const tags = tagsOf(project)
		return categories
			.map((category, i) => (tags.includes(category.tag) ? `cat-${i + 1}` : ''))
			.filter(Boolean)
			.join(' ')
	}

	const stories = projects
		.filter((p) => isTruthy(p.data.featured) && cardImage(p))
		.slice(0, STORY_MAX)

	return (
		<RootLayout slug={slug}>
			<div className='store'>
				<header className='store-head'>
					<div>
						<h1>Projects</h1>
						<p>{description}</p>
					</div>
					{categories.length > 0 && (
						<div className='cats' role='radiogroup' aria-label='Show'>
							<label className='cat'>
								<input type='radio' name='cat' id='cat-0' defaultChecked />
								All <span>{projects.length}</span>
							</label>
							{categories.map((category, i) => (
								<label key={category.tag} className='cat'>
									<input type='radio' name='cat' id={`cat-${i + 1}`} />
									{category.label} <span>{category.count}</span>
								</label>
							))}
						</div>
					)}
				</header>

				{stories.length > 0 && (
					<div className='stories'>
						{stories.map((project) => {
							const posts = writingAbout(project).length
							return (
								<article key={project.slug} className='card story'>
									<a className='story-image' href={project.slug} tabIndex={-1}>
										<img src={cardImage(project)} alt='' />
									</a>
									<div className='story-body'>
										<p className='story-kicker'>
											Featured
											{posts > 0 &&
												` · ${posts} ${posts === 1 ? 'post' : 'posts'} about it`}
										</p>
										<h2>
											<a href={project.slug}>
												{asString(project.data.description)}
											</a>
										</h2>
										<div className='story-app'>
											<AppIcon project={project} size='lg' />
											<p>
												<strong>{entryTitle(project)}</strong>
												<span>{kindOf(project)}</span>
											</p>
											<Get project={project} big />
										</div>
									</div>
								</article>
							)
						})}
					</div>
				)}

				<section className='store-all'>
					<h2>All projects</h2>
					<div className='card apps'>
						<div className='apps-grid'>
							{projects.map((project) => (
								<AppRow
									key={project.slug}
									project={project}
									className={categoryClasses(project)}
									full
								/>
							))}
						</div>
					</div>
				</section>

				<p className='store-note'>
					<span>
						Get goes to where a project lives: its website, or its repository.
					</span>
					<a href='/'>Read the posts about them</a>
				</p>
			</div>
		</RootLayout>
	)
}
