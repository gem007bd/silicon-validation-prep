// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';

const site = 'https://gem007bd.github.io';
const base = process.env.BASE_PATH ?? '/silicon-validation-prep';

export default defineConfig({
	site,
	base,
	integrations: [
		mermaid({ theme: 'default', autoTheme: true }),
		starlight({
			title: 'Silicon Validation Prep',
			description: 'Study guides and interview questions for silicon and post-silicon validation roles.',
			customCss: ['./src/styles/custom.css'],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/gem007bd/silicon-validation-prep' }],
			sidebar: [
				{
					label: 'Start here',
					items: [
						{ label: 'Overview', slug: '' },
						{ label: 'How to use this site', slug: 'start-here' },
						{ label: 'The 21 jobs', slug: 'jobs' },
						{ label: 'Skills by company', slug: 'skills-by-company' },
					],
				},
				{ label: 'Study guides', autogenerate: { directory: 'topics' } },
				{ label: 'Technical questions', collapsed: true, autogenerate: { directory: 'questions' } },
				{ label: 'Companies', collapsed: true, autogenerate: { directory: 'companies' } },
				{ label: 'Prompts', items: [{ label: 'Prompt library', slug: 'prompts' }] },
			],
		}),
	],
});
