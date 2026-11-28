import type { ReactNode } from 'react'
import { Fact, Facts, PageHead } from './_components'
import { me } from './_me'
import { RootLayout } from './RootLayout'
import portraitImg from './assets/avatar_400.webp'
import './_about.css'

export default function AboutView({
	slug,
	children,
}: {
	slug: string
	children?: ReactNode
}) {
	return (
		<RootLayout slug={slug}>
			<div className='columns about'>
				<aside className='side'>
					<section className='card about-card'>
						<img
							src={portraitImg}
							alt='Crayon drawing of Xiaoxing in green glasses, smiling'
							width={96}
							height={96}
						/>
						<div>
							<p className='about-name'>{me.fullName}</p>
							<p className='about-role'>
								{me.role} · {me.place}
							</p>
						</div>
						<Facts>
							<Fact label='Email'>
								<a href={`mailto:${me.email}`}>{me.email}</a>
							</Fact>
							<Fact label='GitHub'>
								<a href='https://github.com/xiaoxinghu'>xiaoxinghu</a>
							</Fact>
							<Fact label='LinkedIn'>
								<a href='https://www.linkedin.com/in/xiaoxing-hu/'>
									xiaoxing-hu
								</a>
							</Fact>
							<Fact label='X'>
								<a href='https://x.com/xiaoxinghu'>@xiaoxinghu</a>
							</Fact>
							<Fact label='CV'>
								<a href='/cv'>/cv</a>
							</Fact>
						</Facts>
					</section>
				</aside>
				<article className='card main' data-roomy=''>
					<PageHead title='About' />
					<div className='prose'>{children}</div>
				</article>
			</div>
		</RootLayout>
	)
}
