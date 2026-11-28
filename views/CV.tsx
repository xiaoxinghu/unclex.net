import { cv } from './cv'
import { RootLayout } from './RootLayout'
import './_cv.css'

function period(startYear: number, endYear?: number) {
	return `${startYear}–${endYear ?? 'now'}`
}

function Entry({
	when,
	title,
	where,
	children,
}: {
	when: string
	title: string
	where: string
	children?: string
}) {
	return (
		<li className='cv-entry'>
			<span className='cv-when'>{when}</span>
			<div>
				<h3>{title}</h3>
				<p className='cv-where'>{where}</p>
				{children && <p>{children}</p>}
			</div>
		</li>
	)
}

export default function CVView({ slug }: { slug: string }) {
	return (
		<RootLayout slug={slug}>
			<article className='card cv' data-roomy=''>
				<header>
					<h1>{cv.name}</h1>
					<p className='cv-role'>Software Engineer</p>
					<p className='cv-contact'>
						<a href={`mailto:${cv.email}`}>{cv.email}</a>
						<a href={`https://github.com/${cv.github}`}>
							github.com/{cv.github}
						</a>
					</p>
				</header>

				<section>
					<h2>Summary</h2>
					<p className='cv-summary'>{cv.intro}</p>
				</section>

				<section>
					<h2>Experience</h2>
					<ol className='cv-list'>
						{cv.workExps.map((exp) => (
							<Entry
								key={`${exp.company}-${exp.title}`}
								when={period(exp.startYear, exp.endYear)}
								title={exp.title}
								where={`${exp.company} · ${exp.location}`}
							>
								{exp.description}
							</Entry>
						))}
					</ol>
				</section>

				<section>
					<h2>Education</h2>
					<ol className='cv-list'>
						{cv.educations.map((edu) => (
							<Entry
								key={`${edu.institution}-${edu.degree}`}
								when={period(edu.startYear, edu.endYear)}
								title={edu.degree}
								where={edu.institution}
							/>
						))}
					</ol>
				</section>

				<p className='cv-more'>
					→ <a href='/about'>about</a>, <a href='/projects'>projects</a>
				</p>
			</article>
		</RootLayout>
	)
}
