// Icons, drawn inline so they take the text colour and follow the theme.
import type { ReactNode } from 'react'

/** Glyphs for project icons, by the project's key (its last path segment),
 *  each with the tint (1 to 7, see design/tokens.css) it is drawn in. They
 *  are stand-ins on a 24-unit grid, stroked; a project with `#+icon:` shows
 *  that image instead, and one with neither shows its initial. */
export const projectGlyphs: Record<string, { d: string; tint: number }> = {
	portal: {
		tint: 1,
		d: 'M5 21V10a7 7 0 0 1 14 0v11M2.5 21h19M10 21v-9.5a2 2 0 0 1 4 0V21',
	},
	'm-x': {
		tint: 2,
		d: 'M2.5 16V8l3.5 4.5L9.5 8v8M12 12.5h2.5M16.5 10l5 6M21.5 10l-5 6',
	},
	launcher: { tint: 3, d: 'M5 7l6 5-6 5M13 18h7' },
	orgajs: { tint: 4, d: 'M12 4v16M5 8l14 8M19 8L5 16' },
	readable: { tint: 5, d: 'M5 6h14M5 10h14M5 14h14M5 18h8' },
	redline: { tint: 6, d: 'M4 19h16M7.5 14.5L12 6l4.5 8.5' },
	'doing-el': {
		tint: 7,
		d: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 7.5V12l3.5 2',
	},
}

function Icon({ children }: { children: ReactNode }) {
	return (
		<svg
			className='icon'
			viewBox='0 0 24 24'
			width='16'
			height='16'
			aria-hidden='true'
		>
			{children}
		</svg>
	)
}

export function RssIcon() {
	return (
		<Icon>
			<path d='M5 5a14 14 0 0 1 14 14M5 11a8 8 0 0 1 8 8M6 18h.01' />
		</Icon>
	)
}

export function ReplyIcon() {
	return (
		<Icon>
			<path d='M9 14L4 9l5-5M4 9h10a6 6 0 0 1 6 6v4' />
		</Icon>
	)
}

export function LinkIcon() {
	return (
		<Icon>
			<path d='M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1' />
		</Icon>
	)
}

/** A disc, half filled: light and dark. */
export function ThemeIcon() {
	return (
		<Icon>
			<circle cx='12' cy='12' r='8.5' />
			<path d='M12 3.5a8.5 8.5 0 0 1 0 17z' fill='currentColor' />
		</Icon>
	)
}
