# Portfolio source guide

The live website is served from `site/`. It is a static multi-page site using HTML, CSS, JavaScript, local images, fonts and SVG assets. There is no frontend build step required to read or run this source.

## Where to make changes

| Path | Responsibility |
| --- | --- |
| `site/index.html` | Homepage and engineering overview |
| `site/about/`, `site/experience/`, `site/expertise/`, `site/resume/` | Profile, experience, skills and résumé pages |
| `site/projects/`, `site/case-studies/`, `site/systems/` | Projects, technical case studies and engineering systems |
| `site/faq/`, `site/off-duty/` | Technical FAQs and personal interests |
| `site/assets/portfolio.css` | Base site layout, components and responsive styling |
| `site/assets/immersive.css`, `nexus.css`, `hacker.css`, `sky.css`, `prism.css` | Visual themes, interactive layouts and final style overrides |
| `site/assets/portfolio.js` | Navigation, interactive content, clock, searches and FAQs |
| `site/assets/theme.js` | Early theme preference initialization |
| `site/assets/immersive.js`, `nexus.js`, `prism.js` | Motion, 3D visualizations and page interactions |
| `site/robots.txt`, `site/sitemap.xml` | Search engine discovery |

## Local preview

From the repository root:

```sh
python3 -m http.server 8080 --directory Nexus_Portfolio/site
```

Open http://localhost:8080/ in a browser. Use a local HTTP server rather than opening the HTML directly because asset paths are rooted at the website origin.

## Source maintenance

- Use two-space indentation, descriptive names for new code, and one CSS declaration per line.
- Keep existing stylesheet and script order; later stylesheets intentionally override earlier ones.
- Preserve whitespace in inline HTML, preformatted examples and JavaScript strings.
- Keep canonical URLs, metadata, structured data and paths consistent when updating content.
- Check desktop and mobile layouts, light and dark themes, links and interactive features before deploying.
- Keep the published website structure and deployment configuration unchanged for formatting-only edits.
