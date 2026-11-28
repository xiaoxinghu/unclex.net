import type { ReactNode } from 'react'
import { Footer, Header } from './_components'
import './_layout.css'

export function RootLayout({
	slug,
	children,
}: {
	slug: string
	children: ReactNode
}) {
	return (
		<div className='page'>
			<Header slug={slug} />
			<main className='page-main'>{children}</main>
			<Footer />
		</div>
	)
}
