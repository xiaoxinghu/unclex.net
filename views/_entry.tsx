import type { ReactNode } from 'react'
import './_entry.css'

type EntryPageProps = {
	/** The index this entry belongs to, e.g. /projects. */
	section: { href: string; label: string }
	/** The top of the document: a post's byline and title, a project's icon,
	 *  name and Get. */
	head: ReactNode
	/** The facts card: what the entry is, at a glance. */
	facts: ReactNode
	/** Cards under the facts: what the entry links to. Left out when empty. */
	more?: ReactNode
	/** A line above the head, e.g. a draft warning. */
	notice?: ReactNode
	/** Under the document, e.g. a post's actions. */
	foot?: ReactNode
	children: ReactNode
}

/** A project or a piece of writing: the document in the main card, with its
 *  facts and its links in the side column. On a narrow screen they stack as
 *  facts, document, links. */
export function EntryPage({
	section,
	head,
	facts,
	more,
	notice,
	foot,
	children,
}: EntryPageProps) {
	return (
		<div className='columns entry' data-more={more ? '' : undefined}>
			<aside className='card entry-facts'>
				<a className='entry-back' href={section.href}>
					← All {section.label}
				</a>
				{facts}
			</aside>
			<article className='card entry-main' data-roomy=''>
				{notice}
				{head}
				<div className='prose'>{children}</div>
				{foot && <footer className='entry-foot'>{foot}</footer>}
			</article>
			{more && (
				<aside className='entry-more'>
					<div className='entry-more-inner'>{more}</div>
				</aside>
			)}
		</div>
	)
}
