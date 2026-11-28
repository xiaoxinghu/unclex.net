// What the site reads from an org file's source in `resolve()`. Headings are
// not here: a compiled org module exports them as it renders them.
export function wordsOf(source: string): number {
	if (!source) return 0
	const prose: string[] = []
	let inBlock = false
	let inDrawer = false
	for (const line of source.split('\n')) {
		if (/^\s*#\+begin_(src|example|export)/i.test(line)) inBlock = true
		else if (/^\s*#\+end_(src|example|export)/i.test(line)) inBlock = false
		else if (/^\s*:PROPERTIES:\s*$/i.test(line)) inDrawer = true
		else if (/^\s*:END:\s*$/i.test(line)) inDrawer = false
		else if (!inBlock && !inDrawer && !/^\s*#\+/.test(line)) prose.push(line)
	}
	return prose
		.join(' ')
		.replace(/\[\[[^\]]*\]\[([^\]]*)\]\]/g, '$1')
		.replace(/\[\[[^\]]*\]\]/g, ' ')
		.split(/\s+/)
		.filter((word) => /[\p{L}\p{N}]/u.test(word)).length
}
