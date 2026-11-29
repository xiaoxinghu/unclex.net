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
	// The site, by URL. `org` is a file of the content folder, or with a
	// placeholder the files to make a page each from: {slug} is a file's
	// `#+slug:` or its name, {path} its path.
	pages: {
		// intro.org is the bio beside the feed.
		'/': {
			view: 'home',
			org: 'intro.org',
			data: {
				title: 'Xiaoxing',
				description:
					'Personal anchor website - a connected system of projects, writing, and ideas.',
			},
		},
		'/writing': {
			view: 'writing',
			org: 'intro.org',
			data: {
				title: 'Writing',
				description:
					'Essays and technical notes about projects, design decisions, and engineering philosophy.',
			},
		},
		'/projects': {
			view: 'projects',
			data: {
				title: 'Projects',
				description:
					"A collection of tools, apps, and systems I've built to solve real problems.",
			},
		},
		'/about': {
			view: 'about',
			org: 'about/index.org',
			data: {
				title: 'About - Xiaoxing',
				description: 'Who I am, what I care about and how to reach me.',
			},
		},
		'/cv': {
			view: 'cv',
			data: {
				title: 'CV | Xiaoxing',
				description: 'Resume and professional experience of Xiaoxing Hu.',
			},
		},
		'/writing/{slug}': {
			view: 'post',
			org: 'writing/**/*.org',
			collection: 'writing',
			extend: (doc) => ({ words: wordsOf(doc.source) }),
		},
		// projects/readable.org and projects/portal/index.org are projects.
		'/projects/{slug}': {
			view: 'project',
			org: ['projects/*.org', 'projects/*/index.org'],
			collection: 'projects',
		},
		// Anything else in a project's folder is a page of it:
		// projects/redline/privacy.org is /projects/redline/privacy.
		'/{path}': {
			view: 'standalone',
			org: 'projects/*/**/*.org',
			exclude: ['projects/*/index.org'],
		},
	},
	endpoints: { '/rss.xml': './endpoints/rss.xml.ts' },
})
