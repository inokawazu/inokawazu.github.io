# Markus Pad

This blog builds with Hugo 0.172.1, the version used on GitHub Pages. A normal clone is enough; no theme installation or package manager is needed.

## Write a post

1. From the repository root, run `hugo new content post/my-next-post`.
2. Edit `content/post/my-next-post/index.md`. Set the title and tags, then write the article below the closing `+++`. Put figures and downloads beside the Markdown and link them as `![Caption](figure.png)` or `[Notebook](notebook.jl)`. Math is enabled by default: use `$...$` inline and `$$...$$` for display equations.
3. Run `hugo server -D` and open the local address it prints. `-D` includes drafts.
4. When ready, set `draft = false`, commit the post folder, and push to `main`. GitHub Actions builds and publishes it. Future-dated posts are excluded until a build runs after their date.

Older single-file articles in `content/post/` still work. Keep shared downloads in `static/`; edit homepage text and links in `hugo.toml`. The site templates live in `layouts/`, with styles, scripts and profile icons in `assets/`. `public/` is generated output.

The homepage CV and Publications buttons link to the latest [`brand-me-docs`](https://github.com/inokawazu/brand-me-docs) release assets, so the PDFs do not live in this repository.

## Credits

Equations use locally hosted [KaTeX 0.16.9](https://github.com/KaTeX/KaTeX/releases/tag/v0.16.9); its distribution and license are in `static/vendor/katex/`. Profile icons include artwork from [Simple Icons](https://github.com/simple-icons/simple-icons) and the site's former [PaperMod](https://github.com/adityatelange/hugo-PaperMod) icon set.
