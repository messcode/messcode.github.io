# Learnable v1

A text-first academic homepage with an editorial warm-white palette, a deterministic mathematical illustration, no portrait, and separate Research, Papers, Essays and About pages.

## Preview and maintenance

Use Node.js 24. Run `npm ci`, `npm run dev`, or `npm run build && npm test && npm run preview`. The pull request workflow builds the site, runs a static smoke test and uploads the built website as a downloadable artifact. To preview the downloaded artifact, serve the extracted folder with `python3 -m http.server 8000` and open http://localhost:8000.

- Papers: edit `src/data/papers.json`. The nine entries migrate six legacy entries and add three 2026 publications with DOI links. The list is not represented as an exhaustive Scholar export.
- Essays: create a Markdown file in `src/content/essays/` with front matter as shown below. English and Chinese are supported; math uses remark-math and KaTeX. Figures can be stored under `public/assets/`.
- Set featuredOrder on homepage papers in display order. No unpublished results or essay drafts have been added.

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

## Release and recovery

Use a stable lowercase filename such as first-essay.md for /essays/first-essay/. Use zh-CN for Chinese. Keep private drafts outside Git. Check inline $x$ and display $$ math in preview.

Run node scripts/check-essays.mjs before npm run build, npm test and node scripts/browser-preview.mjs. The fixture check clears dist. Only main publishes dist via GitHub Actions. Verify the home page, four sections, a missing URL and both slide downloads after deployment.

First deploy on zhangchihao.com. For migration verify the apex in account Pages settings and retain the TXT. Set the repository Pages domain before adding DNS-only web records. Match astro.config.mjs and both CNAME files to the active domain. Actions uses the Pages setting. Check apex and www certificates before enforcing HTTPS. Preserve paths and queries when forwarding the previous domain.

For recovery redeploy a known good main workflow or revert the faulty change through a reviewed PR. To recover Jekyll, restore the tree at d5d8712f59fbb221a3dd6adbf0d67b3786d6ab11 through a recovery PR and select main / (root) as the branch source. Restore the matching Pages domain and DNS, then check links and TLS. Keep both domain verifications.
