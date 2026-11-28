// Who the site is by, in one place.

export const me = {
	/** The name on the site and on every post. */
	name: 'Uncle X',
	fullName: 'Xiaoxing Hu',
	/** The site's own handle: unclex.net, not an account anywhere. */
	handle: '@unclex',
	role: 'software engineer',
	place: 'Auckland',
	email: 'hi@unclex.net',
}

export const elsewhere = [
	{
		label: 'GitHub',
		href: 'https://github.com/xiaoxinghu',
		text: 'xiaoxinghu',
	},
	{ label: 'X', href: 'https://x.com/xiaoxinghu', text: '@xiaoxinghu' },
	{ label: 'Email', href: `mailto:${me.email}`, text: me.email },
	{ label: 'RSS', href: '/rss.xml', text: '/rss.xml' },
]
