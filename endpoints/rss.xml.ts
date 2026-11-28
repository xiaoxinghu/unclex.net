import { getCollection, site } from 'orga-build:content'

const SITE_TITLE = 'Uncle X'
const SITE_DESCRIPTION =
	'Essays and technical notes about projects, design decisions, and engineering philosophy.'
const AUTHOR = 'Xiaoxing Hu'

function asString(value: unknown, fallback = '') {
	return typeof value === 'string' ? value : fallback
}

function toRFC822(dateStr: string) {
	return new Date(dateStr).toUTCString()
}

export function GET() {
	const items = getCollection('writing').sort(
		(a, b) =>
			+new Date(asString(b.data['published'])) -
			+new Date(asString(a.data['published'])),
	)

	const itemsXml = items
		.map((entry) => {
			const title = asString(entry.data['title'], entry.id)
			const description = asString(entry.data['description'])
			const published = asString(entry.data['published'])
			const updated = asString(entry.data['updated'])
			const projects = asString(entry.data['projects'])
			const url = `${site}${entry.slug}`
			const pubDate = published ? toRFC822(published) : ''
			const categories = projects
				? projects
						.split(/[\s,]+/)
						.filter(Boolean)
						.map((p: string) => `      <category>${p}</category>`)
						.join('\n')
				: ''

			return `
    <item>
      <title><![CDATA[${title}]]></title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <author>${AUTHOR}</author>
      ${description ? `<description><![CDATA[${description}]]></description>` : ''}
      ${pubDate ? `<pubDate>${updated ? toRFC822(updated) : pubDate}</pubDate>` : ''}
${categories}
    </item>`
		})
		.join('')

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_TITLE}</title>
    <link>${site}</link>
    <description>${SITE_DESCRIPTION}</description>
    <language>en-us</language>
    <atom:link href="${site}/rss.xml" rel="self" type="application/rss+xml"/>
${itemsXml}
  </channel>
</rss>`

	return new Response(xml, {
		headers: { 'content-type': 'application/xml; charset=utf-8' },
	})
}
