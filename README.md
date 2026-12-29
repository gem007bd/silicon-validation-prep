# Silicon Validation Prep

Study guides and interview questions for silicon and post-silicon validation roles. Everything starts from the basics.

Built with [Astro Starlight](https://starlight.astro.build) and deployed to GitHub Pages through GitHub Actions, the same setup as [app-docs](https://github.com/aminul007bd/app-docs).

**Site:** https://gem007bd.github.io/silicon-validation-prep/

## What's in it

| Section | Path | What you get |
|---|---|---|
| Study guides | `src/content/docs/topics/` | 18 guides. Every concept in section 3 ends with a lab example and a Mermaid diagram |
| Technical questions | `src/content/docs/questions/` | 625 questions in 18 topics, with answers, steps, examples and figures |
| Companies | `src/content/docs/companies/` | 15 company pages, shared behavioral questions, and an Intel GPU deep dive (136 questions) |
| Start here | `src/content/docs/*.md` | Overview, how to use the site, the 21 jobs, skills by company, prompt library |

## Local setup

Requirements:

- Node.js 20 or newer
- Yarn

```bash
yarn install     # install dependencies
yarn dev         # local server at http://localhost:4321/silicon-validation-prep/
yarn build       # production build into dist/
yarn preview     # preview the production build
```

## Project structure

```text
.
├── .github/workflows/pages.yml   # build and deploy on every push to main
├── public/                       # favicon
├── src/
│   ├── content.config.ts
│   ├── styles/custom.css         # figure and question-card styles
│   └── content/docs/
│       ├── index.md              # home page
│       ├── start-here.md
│       ├── jobs.md
│       ├── skills-by-company.md
│       ├── prompts.md
│       ├── topics/               # t01 ... t18 study guides
│       ├── questions/            # t01 ... t18 question pages
│       └── companies/            # 15 companies, behavioral, Intel GPU deep dive
├── astro.config.mjs              # site, base path, sidebar, Mermaid
├── package.json
└── yarn.lock
```

## Writing pages

- Each page starts with front matter: `title` and `description`. The sidebar order comes from `sidebar.order`.
- Callouts use Starlight asides: `:::note`, `:::tip`, `:::caution`, `:::danger`. Concept examples use `:::tip[Example: ...]`.
- Diagrams are fenced code blocks with the language `mermaid`. They are drawn in the browser.
- Link between pages with relative links, such as `../../topics/t09-high-speed-interfaces/`.

## Personal files stay private

The site is public. Keep your own notes (your context, career stories, resume rewrite, application tracker) in a `personal/` folder in this project. It is listed in `.gitignore`, so it is never committed or published.

## GitHub Pages configuration

The site is a project site at `https://gem007bd.github.io/silicon-validation-prep/`. Astro uses `BASE_PATH` from the Pages workflow in CI and falls back to `/silicon-validation-prep` locally.

To publish:

1. Push to the `main` branch.
2. In GitHub, open `Settings > Pages`.
3. Under `Build and deployment`, set the source to `GitHub Actions`.

The workflow in `.github/workflows/pages.yml` builds and deploys the site on each push to `main`.

## About the content

The questions are predictions from job postings, not questions reported by candidates. Lab examples and stories are made up for teaching. Facts with a link have a source, and the rest is general engineering knowledge that was not checked. Job details were checked in December 2026.
