import type { ReactNode } from 'react'
import { PageHead } from './_components'
import { RootLayout } from './RootLayout'

export default function StandaloneView({
	slug,
	title = '',
	children,
}: {
	slug: string
	title?: string
	children?: ReactNode
}) {
	const segments = slug.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean)
	const crumb =
		segments.length > 1 ? (
			<>
				{segments.map((seg, i) => {
					const href = '/' + segments.slice(0, i + 1).join('/')
					const isLast = i === segments.length - 1
					return (
						<span key={href}>
							{i > 0 && ' / '}
							{isLast ? seg : <a href={href}>{seg}</a>}
						</span>
					)
				})}
			</>
		) : undefined

	return (
		<RootLayout slug={slug}>
			<article className='card' data-roomy=''>
				<PageHead crumb={crumb} title={title} />
				<div className='prose'>{children}</div>
			</article>
		</RootLayout>
	)
}
