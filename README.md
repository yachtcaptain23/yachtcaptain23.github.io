# Albert Wang's website

Install Node.js 20 or newer and pnpm 9.

```sh
pnpm install --frozen-lockfile
pnpm run dev
```

## Writing

Content lives in `posts/*.md`. Each file uses YAML front matter:

```markdown
---
title: "My article"
date: "2026-12-26"
post_type: "writing"
visible: "true"
---

Article body in Markdown.
```

- `post_type: "writing"` lists an article under Notes; `post_type: "project"` lists it under Work.
- Set `visible: "false"` to omit a post from the homepage. It remains generated at its direct URL, so do not put private drafts in this public repository.
- A post's filename (without `.md`) is its URL slug. The three migrated articles retain their former Notion IDs as filenames so existing links continue working.
- No Notion account, token, or database is required to build the site.

Run `pnpm run build` to produce the static site in `out/`.
