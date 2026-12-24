# Markus Pad

This blog builds with Hugo 0.172.1, the version used on GitHub Pages. A normal clone is enough; no theme installation or package manager is needed.

## Write a post

1. From the repository root, run `hugo new content post/my-next-post`.
2. Edit `content/post/my-next-post/index.md`. Set the title and tags, then write the article below the closing `+++`. Put figures and downloads beside the Markdown and link them as `![Caption](figure.png)` or `[Notebook](notebook.jl)`. Math renders automatically at build time: use `$...$` inline and `$$...$$`, `\begin{equation}...\end{equation}`, or `\[...\]` for display equations. Markdown never touches the inside of equations, so underscores and asterisks are safe there.
3. Run `hugo server -D` and open the local address it prints. `-D` includes drafts.
4. When ready, set `draft = false`, commit the post folder, and push to `main`. GitHub Actions builds and publishes it. Future-dated posts are excluded until a build runs after their date.

Older single-file articles in `content/post/` still work. Keep shared downloads in `static/`; edit homepage text and links in `hugo.toml`. The site templates live in `layouts/`, with styles, scripts and profile icons in `assets/`. `public/` is generated output.

The homepage CV and Publications buttons link to the latest [`brand-me-docs`](https://github.com/inokawazu/brand-me-docs) release assets, so the PDFs do not live in this repository.

## Credits

Equations are rendered at build time by Hugo's embedded [KaTeX](https://katex.org/) engine; the KaTeX stylesheet and fonts are served locally from `static/vendor/katex/`. Profile icons include artwork from [Simple Icons](https://github.com/simple-icons/simple-icons) and the site's former [PaperMod](https://github.com/adityatelange/hugo-PaperMod) icon set.
