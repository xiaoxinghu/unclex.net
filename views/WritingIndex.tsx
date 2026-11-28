import type { ReactNode } from 'react'
import { Feed } from './_feed'
import { RootLayout } from './RootLayout'

export default function WritingIndexView({
	slug,
	children,
}: {
	slug: string
	children?: ReactNode
}) {
	return (
		<RootLayout slug={slug}>
			<Feed intro={children} />
		</RootLayout>
	)
}
