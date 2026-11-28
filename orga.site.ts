import { defineSite } from 'orga-build'
import rehypePrettyCode from 'rehype-pretty-code'
import { wordsOf } from './lib/org-meta.ts'

// unclex.net, apart from its content: `orga-build <content> --site <this folder>`
// renders a folder of org files (intro.org, about/, writing/, projects/) with
// the views here.
export default defineSite({
	containerClass: '',
	site: 'https://unclex.net',
	styles: ['design/index.css'],
	// `#+image:` is a page's social preview image, `#+preview:` a lighter copy of
	// it for cards on the site, `#+icon:` a project's icon.
	assetKeywords: ['image', 'preview', 'icon'],
	rehypePlugins: [
		// A light and a dark code theme to go with the site's themes: every token
		// carries --shiki-light and --shiki-dark, and design/base.css picks one by
		// the theme's colour scheme.
		[
			rehypePrettyCode,
			{
				theme: { light: 'rose-pine-dawn', dark: 'tokyo-night' },
				keepBackground: false,
			},
		],
	],
	// Each view renders a whole page. An org file picks one by name with
	// `#+layout: standalone`, over the view its route gives it below.
	views: {
		home: './views/Home.tsx',
		writing: './views/WritingIndex.tsx',
		projects: './views/Projects.tsx',
		post: './views/Post.tsx',
		project: './views/Project.tsx',
		about: './views/About.tsx',
		cv: './views/CV.tsx',
		standalone: './views/Standalone.tsx',
	},
	async resolve(ctx) {
		const writing = await ctx.scan('writing/**/*.org', {
			extend: (doc) => ({ words: wordsOf(doc.source) }),
		})
		const underProjects = await ctx.scan('projects/**/*.org')
		// projects/portal/index.org and projects/readable.org are projects;
		// projects/redline/privacy.org is a page of one.
		const depth = (pathSlug: string) => pathSlug.split('/').filter(Boolean).length
		const projects = underProjects.filter((doc) => depth(doc.pathSlug) === 2)
		const projectPages = underProjects.filter((doc) => depth(doc.pathSlug) > 2)

		// The bio beside the feed, on the home page and the writing index.
		const intro = await ctx.scanOne('intro.org')
		const about = await ctx.scanOne('about/index.org')

		return {
			pages: [
				{
					route: '/',
					view: 'home',
					org: intro,
					data: {
						title: 'Xiaoxing',
						description:
							'Personal anchor website - a connected system of projects, writing, and ideas.',
					},
				},
				{
					route: '/writing',
					view: 'writing',
					org: intro,
					data: {
						title: 'Writing',
						description:
							'Essays and technical notes about projects, design decisions, and engineering philosophy.',
					},
				},
				{
					route: '/projects',
					view: 'projects',
					data: {
						title: 'Projects',
						description:
							"A collection of tools, apps, and systems I've built to solve real problems.",
					},
				},
				{
					route: '/about',
					view: 'about',
					org: about,
					data: {
						title: 'About - Xiaoxing',
						description: 'Who I am, what I care about and how to reach me.',
					},
				},
				{
					route: '/cv',
					view: 'cv',
					data: {
						title: 'CV | Xiaoxing',
						description: 'Resume and professional experience of Xiaoxing Hu.',
					},
				},
				...writing.map((doc) => ({
					route: `/writing/${doc.data.slug ?? doc.slug}`,
					view: 'post',
					org: doc,
				})),
				...projects.map((doc) => ({
					route: `/projects/${doc.data.slug ?? doc.slug}`,
					view: 'project',
					org: doc,
				})),
				...projectPages.map((doc) => ({
					route: doc.pathSlug,
					view: 'standalone',
					org: doc,
				})),
			],
			endpoints: [{ route: '/rss.xml', module: './endpoints/rss.xml.ts' }],
			collections: { writing, projects },
		}
	},
})
