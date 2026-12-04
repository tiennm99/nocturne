# nocturne

[![license](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE)
[![Hugo](https://img.shields.io/badge/hugo-%E2%89%A50.154.5-ff4088?logo=hugo)](https://gohugo.io)
[![a11y](https://img.shields.io/badge/a11y-WCAG%202.2%20AA-success)](docs/accessibility.md)

A Hugo blog + personal portfolio theme. The homepage *is* the portfolio — bio, featured projects, recent posts. Posts live in your main section (`/post/` in the demo). Vietnamese-first typography, View Transitions on navigation, Pagefind search, Giscus comments. Built for Hugo 0.154.5, the version Ubuntu 26.04 LTS ships.

> *nocturne*: a piece composed for the night. Quiet, unhurried, read after dark.

**→ Demo: [tiennm99.github.io/nocturne](https://tiennm99.github.io/nocturne/)** (built from [`exampleSite/`](exampleSite/)) · **Live: [miti99.com](https://miti99.com)**, the blog this theme is built for.

## Status

No tagged releases: sites import `main` as a Hugo Module. See [installation](docs/installation.md) and the [CHANGELOG](CHANGELOG.md).

## Features

- **Blog** — posts, tags, categories, year-grouped archive, paginated post list
- **Personal portfolio on the homepage** — driven by `data/profile.yaml` + `data/projects.yaml`, no separate `/portfolio` section
- **Search** — [Pagefind](https://pagefind.app), zero-runtime, indexed at build time
- **Comments** — [Giscus](https://giscus.app) (GitHub Discussions)
- **Vietnamese-first** — diacritic-safe typography, native vi date formats, ASCII heading IDs
- **Multilingual** — vi and en i18n bundles, a language switcher and hreflang alternates when the site defines more than one language ([languages](docs/config.md#languages))
- **Dark by default** — dark for every reader, with a toggle to light that persists; no flash of the wrong theme
- **View Transitions** — cross-document transitions between pages (CSS `@view-transition`) in supporting browsers
- **Table of contents** — auto-mounted on long posts, sticky on wide viewports, active heading highlighted on scroll
- **RSS full content** — `params.rssFullContent: true` puts each post's full content in the feed instead of its summary
- **llms.txt** — `/llms.txt` index of the site ([outputs](docs/config.md#outputs))
- **Prefetch** — optional Speculation Rules hints (`params.prefetch.enable`), off by default
- **Remote-image hook** — a site's `_partials/image/remote.html` can rewrite absolute image URLs (see [`docs/customization.md`](docs/customization.md#remote-images))
- **No external build step** — Hugo Pipes only (minify, fingerprint, `js.Build`). No SCSS, no TypeScript, no npm in the theme
- **Light** — small per-page-kind CSS bundles and a few tiny scripts; sizes are not checked automatically

## Quick start

Import the theme as a [Hugo Module](https://gohugo.io/hugo-modules/) (needs [Go](https://go.dev/doc/install)):

```bash
hugo mod init github.com/<you>/<your-site>
```

```yaml
# hugo.yaml
module:
  imports:
    - path: github.com/tiennm99/nocturne
```

Install Pagefind in your site for search. Full guide (Pagefind setup, required site config): [`docs/installation.md`](docs/installation.md).

## Documentation

- [`docs/installation.md`](docs/installation.md) — Hugo Module + Pagefind setup
- [`docs/config.md`](docs/config.md) — full params reference
- [`docs/data-schemas.md`](docs/data-schemas.md) — `profile.yaml` + `projects.yaml`
- [`docs/customization.md`](docs/customization.md) — override layouts, tokens, fonts, remote images
- [`docs/accessibility.md`](docs/accessibility.md) — WCAG 2.2 AA notes and manual checks
- [`docs/migrating-from-stack.md`](docs/migrating-from-stack.md) — for users coming from `hugo-theme-stack`

## Search and comments

Search uses Pagefind, built post-Hugo via `npx pagefind --site public`. Install Pagefind in your own site (see [`docs/installation.md`](docs/installation.md)). No runtime dependency.

Comments use Giscus. Generate config at [giscus.app](https://giscus.app) and add to `params.comments.giscus.*` to enable. Defaults to off.

## Browser support

Modern evergreen browsers. View Transitions and `:has()` are progressive enhancements; the theme remains functional without them.

## License

[Apache-2.0](LICENSE)

The bundled flag font, `assets/fonts/twemoji-country-flags.woff2`, is Twemoji art under CC BY 4.0; see [its license note](assets/fonts/LICENSE-twemoji-country-flags.md). The bundled text fonts, Geist and JetBrains Mono, are under the SIL Open Font License 1.1; see [Geist's](assets/fonts/LICENSE-geist.txt) and [JetBrains Mono's](assets/fonts/LICENSE-jetbrains-mono.txt) license files.
