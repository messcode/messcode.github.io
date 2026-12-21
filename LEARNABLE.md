# Learnable v1

A text-first academic homepage with an editorial warm-white palette, a deterministic mathematical illustration, no portrait, and separate Research, Papers, Essays and About pages.

## Preview and maintenance

Use Node.js 24. Run `npm install`, `npm run dev`, or `npm run build && npm test && npm run preview`. The pull request workflow builds the site, runs a static smoke test and uploads the built website as a downloadable artifact. To preview the downloaded artifact, serve the extracted folder with `python3 -m http.server 8000` and open http://localhost:8000.

- Papers: edit `src/data/papers.json`. The nine entries migrate six legacy entries and add three 2026 publications with DOI links. The list is not represented as an exhaustive Scholar export.
- Essays: create a Markdown file in `src/content/essays/` with front matter as shown below. English and Chinese are supported; math uses remark-math and KaTeX. Figures can be stored under `public/assets/`.
- Research text and bio are proposed editorial copy; review them before merging. No unpublished results or essay drafts have been added.

Example essay front matter (do not commit confidential drafts to a public repository):

```yaml
---
title: "An essay title"
description: "A short description."
date: 2026-12-21
lang: en
draft: false
---
```

The legacy Jekyll files remain for rollback and are not included in the Astro output. The existing two PDF slide files are copied into the new public directory without changing their URLs.

## Release checklist (do not merge until reviewed)

1. Review the preview and confirm CI succeeds; commit a generated package-lock.json after successful npm installation, then switch CI to npm ci.
2. Confirm the existing GitHub Pages configuration and select GitHub Actions as its source for the Astro rollout. Do this in coordination with merging the PR, not during preview.
3. Verify the existing custom domain zhangchihao.com and deploy on it first. The default Astro site URL and public/CNAME intentionally preserve it.
4. For the new domain, verify domain ownership and DNS with GitHub Pages, then coordinate changing the repository Pages custom domain, the root and public CNAME files, and the default URL in astro.config.mjs to thelearnable.org. Confirm HTTPS and retain the old domain with a path-preserving redirect if possible. DNS and Pages settings are not modified by this PR.

The main-branch workflow deploys only from main; PR runs never publish. No analytics are added. The hero is an illustrative synthetic heteroscedastic model, not an experimental result.
