# Changelog

nocturne has no tagged releases; sites import `main` as a Hugo Module. Version entries below record the earlier standalone releases, when the theme was named tsuki; later changes are grouped under dated headings. Format follows [Keep a Changelog](https://keepachangelog.com/).

## 2026-12-04 — Geist Mono for code

### Changed

- Code uses Geist Mono, bundled like Geist (Latin, Latin Extended, Vietnamese, plus a box-drawing file for tree and table output); JetBrains Mono is gone from the theme.
- Simpler fallbacks: text is `"Geist", system-ui, sans-serif`; code is `"Geist Mono", ui-monospace, Menlo, Consolas, monospace` (`ui-monospace` for Safari, Menlo for other Mac browsers, Consolas for Windows, `monospace` for the rest).

## 2026-12-04 — bundled Geist and JetBrains Mono

### Added

- The theme ships Geist (text) and JetBrains Mono (code), both SIL OFL 1.1, as Latin, Latin Extended and Vietnamese files in `assets/fonts/`, declared by `assets/css/fonts.css` with fingerprinted URLs. Text looks the same on every OS. A browser fetches only the files a page needs, and every page preloads the Latin Geist file.

### Changed

- The text font stack is Geist, then the system fonts; Inter and Be Vietnam Pro are gone from it.

### Removed

- The unused `--nocturne-font-serif` token: no style used it.

## 2026-12-04 — code font order

### Changed

- The code font stack is JetBrains Mono, Cascadia Mono, SF Mono, `ui-monospace`, Menlo, Consolas, then the generic `monospace`. Safari reaches SF Mono through `ui-monospace`; Chrome and Firefox on a Mac, which do not support it, show Menlo; Windows shows Cascadia Mono or Consolas.

## 2026-12-04 — pinned archive headings

### Changed

- On the archive page, the current year and month headings stay pinned at the top while their posts scroll past.

## 2026-12-04 — flags in the language switcher

### Added

- A language's optional `params.flag` (an emoji) shows before its name in the language dropdown; the current language's flag replaces the globe icon on the button. Languages without one look as before.
- On browsers with color emoji but no flags (Windows), `js/flag-emoji.js` loads the bundled Twemoji Country Flags font (CC BY 4.0, `assets/fonts/`) for those flags, so they do not show as two letters.

### Changed

- The header actions run search, language switcher, theme toggle: search, the most used, sits next to the menu, and the two settings sit together at the end.

## 2026-12-04 — tags only at the bottom of a post

### Changed

- A post's tags are listed only in its footer, below the content. The meta line under the title no longer repeats them, and the unused `.post-meta .post-tags` style is gone.

## 2026-11-27 — theme config holds only what Hugo merges

### Removed

- The `outputs`, `pagination`, `taxonomies`, `permalinks`, `markup` and `related` blocks, and the `languageCode` and `defaultContentLanguage` keys, from the theme's `hugo.yaml`. Hugo never merges them from a theme, so they never reached a consuming site; the required block in `docs/config.md` stays the place to copy them from. The built output is unchanged.

### Changed

- `docs/config.md` shows `mainSections` as the top-level key Hugo documents, not under `params`, and says that Hugo's default (the section with the most pages) usually needs no setting.

## 2026-11-27 — SEO and i18n fixes

### Changed

- hreflang `x-default` points at the page's own version in the default content language, not at the site home; a page with no such translation gets none.
- Template fallbacks for missing translation keys are English (they were Vietnamese), and Giscus `lang` defaults to `en`, as `docs/config.md` documents. Sites whose language has an `i18n` table see no change.
- Feed channel titles and descriptions, the featured-project repo and demo link labels, and the `llms.txt` headings and footer come from new `i18n` keys (`feedTitle`, `feedDescription`, `feedSectionDescription`, `projectRepo`, `projectDemo`, `about`, `projects`, `llmsGenerator`), so a non-English language no longer gets English text there.
- The `llms.txt` tagline is the home page's `description`, falling back to `params.description`, so each language can have its own.
- JSON-LD Article `publisher` is the same Person as `author` (was an Organization with a logo). The Person carries `params.logo` (else the profile avatar) as `image` and the profile's absolute `http(s)` links as `sameAs`.
- `article:author` is the author profile URL (`params.profile.url`, else `data/profile.yaml` `url`) and is left out without one; it was the author's name.
- Icons, the image-processable check and the meta description are rendered once and reused (`partialCached`); the description is cached per page path and language, so a site override of `head/description.html` must not vary by anything else. The built output is unchanged.

### Added

- `og:locale:alternate` for each translation of the page, from that language's own `og:locale`.
- `inLanguage` in the JSON-LD Article.
- JSON-LD `WebSite` (name, url, inLanguage) on the default language's home page.
- Tag and category pages with no `description` or text of their own get a translated meta description naming the term (`tagDescription`, `categoryDescription`, `tagsDescription`, `categoriesDescription`) instead of the site-wide `params.description`.

### Fixed

- A language outside the built-in `og:locale` map, with no `params.og.locale`, now gets its language code as `language_REGION`, so `pt-br` and `pt-BR` both give `pt_BR`.
- Feeds printed `Mon, 01 Jan 0001` as `pubDate` and `lastBuildDate` for undated pages (no `date` and no `lastmod`); those dates are now left out.

## 2026-11-27 — English is the default language

### Changed

- The theme's `hugo.yaml` defaults to English: `languageCode: en` and `defaultContentLanguage: en` (was `vi`). Sites that set both keys themselves, as the required config block asks, are unaffected. A site that relied on the theme's default must now set `defaultContentLanguage: vi` to keep Vietnamese at the root.
- The `exampleSite/` demo serves English at `/` and Vietnamese under `/vi/`. Each bundle's English text is `index.md` and its Vietnamese text is `index.vi.md`.
- `docs/config.md` shows English in the required block and the Giscus example.

## 2026-11-20 — ready for the Hugo themes list

### Changed
- `layouts/single.html` is now `layouts/page.html` and `layouts/index.llmtxt.txt` is now `layouts/home.llmtxt.txt`, the names of Hugo's new template system. Sites that override either template must rename their copy. The built output is unchanged.

### Added
- The theme's `hugo.yaml` declares `module.hugoVersion.min: "0.154.5"`.
- `images/screenshot.png` (1500×1000) and `images/tn.png` (900×600), taken from the demo.

## 2026-11-20 — bilingual feature demo

### Changed

- The `exampleSite/` demo is bilingual (Vietnamese at `/`, English at `/en/`) and switches on every theme param: comments (Giscus on this repo's Discussions), category chip, series prev/next, word count, full-content RSS, prefetch, edit link, license and OG fallback image.
- New demo posts walk through Markdown, images (page resources, figures, attributes, static and remote images, a GIF swapped for a lazy video by a demo remote-image hook), code blocks and Hugo's built-in shortcodes; an About page shows a standalone page.

### Fixed

- Builds failed with "partial decorator ID mismatch" when a remote image's post summary was rendered inside another partial (`llms.txt`): since Hugo 0.153, `{{ with partial … }}` is a partial decorator. `render-image.html`, `head/canonical.html` and `index.llmtxt.txt` now assign the partial's result first.

## 2026-11-20 — review fixes, Hugo 0.154.5 target

### Changed

- The theme targets Hugo 0.154.5, the version Ubuntu 26.04 LTS ships (`min_version` was 0.146.0), and builds on newer releases without template deprecation warnings: `site.Data`, `.Language.LanguageCode`/`LanguageName` and `.Language.Lang` go through `_partials/compat/` or their 0.153+ replacements.
- Posts are the regular pages of `site.MainSections` instead of the hard-coded `post` section: home recent posts, archives, 404, `llms.txt` and section pagination. `layouts/post/list.html` is gone; `list.html` paginates every main section (`body.list.section-<section>`).
- Recent-post lists (home, 404, `llms.txt`) sort newest first by date, so a `weight` no longer reorders them.
- `og:type=article` and the JSON-LD `Article` apply only to posts; other pages are `website`.
- Legacy template paths moved to the new template system: `_default/taxonomy.html` → `taxonomy.html`, `taxonomy/term.html` → `term.html`.
- Required permalink is `/:year/:month/:day/:slugorcontentbasename/`, so front matter `slug:` works.

### Added

- GitHub alerts (`> [!NOTE]` and the other four types) render with their type or custom title (`blockquote.alert.alert-<type>`), in pages and feeds.
- The link hook resolves page and resource destinations (`other.md`, `/post/x.md#part`) like Hugo's built-in hook; feeds make every link absolute.
- Markdown attributes (`{.class}`, `{#id}`) are kept on headings and images.
- Feeds get a plain table hook (`render-table.rss.xml`).

### Fixed

- Header menu links doubled the base path on subpath sites (`/nocturne/nocturne/post/`).
- English archive months printed `Month %!d(string=11)`; they now show the month name.
- Custom `prefetch.rules` were HTML-escaped; default rules now exclude the search page per language and base path.
- Descriptions with `'`, `"` or `&` reached JSON-LD and `llms.txt` as HTML entities.
- An empty TOC box rendered when no heading fell in the TOC range.
- `giscus-theme.js` loaded when comments were not fully configured.
- The `params.author` map form printed `map[...]` in `<head>`.
- The home page had no `<h1>` without `data/profile.yaml`.
- Archives and search advertised empty feeds; the taxonomy, category and 404 titles were English on non-English sites.
- A remembered language redirected paginated pages and 404 pages to the other language's page 1; pager pages 2+ emitted hreflang to page 1.
- Root-relative `static/` images ignored the base path; reference-style linked images nested `<a>`; ICO and other unprocessable images broke the build; image `sizes` was narrower than the column.
- Invalid `aria-label` on a `<span>` in the taxonomy list; the theme toggle showed without JS; links in post text were told apart by colour only; unhighlighted code blocks were not focusable; the Pagefind input had no label.
- Copying a block with inline line numbers copied the numbers; the last-card separator rule removed every separator in `li`-wrapped lists; the "updated" byline missed an exactly-24h update.

## 2026-11-20 — dark by default

### Changed

- Dark is the default theme for every reader; the OS `prefers-color-scheme` setting no longer picks the theme. The toggle switches to light, which is stored (`theme: light`); switching back to dark clears it.
- Dark tokens moved to `:root` and light tokens to `:root[data-theme="light"]`. Sites overriding colours must move dark overrides to `:root` and light ones to `:root[data-theme="light"]`.
- One `<meta name="theme-color">` (the dark background), and Giscus defaults to the `dark` theme.

## 2026-11-20 — demo site

### Added

- `exampleSite/` demo with generic sample data, deployed to GitHub Pages at [tiennm99.github.io/nocturne](https://tiennm99.github.io/nocturne/) on every push to `main`.

## 2026-11-20 — renamed to nocturne, own repo

### Changed

- The theme moved out of `tiennm99/blog` into its own repo, [`tiennm99/nocturne`](https://github.com/tiennm99/nocturne), with its history, and is imported as the Hugo Module `github.com/tiennm99/nocturne`.
- Renamed from tsuki to nocturne: CSS custom properties are `--nocturne-*` (were `--tsuki-*`), keyframes `nocturne-fade-*`, CSS bundles `css/nocturne.{core,single}.css`, and `<meta name="generator">` emits `nocturne`. Sites that override tokens must rename them.
- The reader's stored choices use the localStorage keys `theme` and `lang` (were `tsuki-theme` and `tsuki-lang`); saved choices reset once.

## 2026-11-16 — language dropdown

### Changed

- The language switcher is a dropdown that lists only the languages the current page exists in, instead of a link to every language's home.
- The reader's language pick is stored (`tsuki-lang`) and later visits open the matching translation when one exists.
- Pagefind assets load from the site root on every language.
- The post `details` styles apply only inside post content.

## 2026-11-07 — vendored into tiennm99/blog

### Added

- **Remote-image hook** — `render-image.html` calls a site's `_partials/image/remote.html` for absolute URLs; it can supply `src`, `srcset`, `width`/`height`, or a `video` that replaces an animated GIF. `js/lazy-video.js` loads such clips near the viewport and plays them only while visible.
- **Eager first image** — the first image loads with `loading="eager" fetchpriority="high"` when it appears within the first 1500 bytes of the post source.

### Changed

- The largest local-image `srcset` candidate is a native-width WebP instead of the original file.
- `code-copy.js` loads only on posts that contain a code block.
- `toc-active.js` skips the DOM update when the active heading has not changed.
- `theme.toml` `homepage`, `licenselink` and `demosite` point at `tiennm99/blog/themes/tsuki` and miti99.com.

### Removed

- Callouts (`> [!note]` styling, `callouts.css`, callout i18n keys); alert blockquotes render as plain blockquotes.
- Breadcrumbs (`params.breadcrumbs`, `_partials/breadcrumbs.html`).
- The Giscus `preconnect` in `<head>`; the widget loads lazily at the end of the post.
- Theme development tooling: `exampleSite/`, `scripts/smoke-tests.sh`, `.htmltest.yml`, the theme `package.json` and lockfile, `images/` and the theme's own CI workflow.
- `module.mounts` in the theme `hugo.yaml`; the theme is no longer consumed as a Hugo Module.
- The theme `.gitignore` and the placeholder `.gitkeep` files.

## 0.3.0

Feature-parity round + Lighthouse ≥80 baseline. Delivered in six phases. Net: tsuki now ships breadcrumbs, prev/next post navigation, language switcher UI, llm.txt, English i18n bundle, and per-page-kind CSS bundles, while maintaining the ≤4 KB gz / page-kind / ≤1 KB gz JS hard caps.

### Added

- **Per-page-kind CSS bundles** — `head.html` now assembles separate bundles per page kind. `core.css` (tokens + reset + typography + layout + components + view-transitions) loads everywhere; `home.css` only on home; `single.css` (toc + callouts + comments + single-extras) only on posts; `archive.css` only under `/archives/`; `search.css` only on `/search/`. Frees ~1 KB gz from non-post pages and unlocks Phase 3 feature growth without breaching budget.
- **`code-copy.js` gated to post pages** — separate `<script type=module>` emit on `eq .Kind "page"`; home/list/search no longer load the dead 0.5 KB gz.
- **Pagefind UI CSS preload-swap** — `/search/` now `<link rel="preload" as="style" ... onload>` the third-party stylesheet with `<noscript>` fallback. No longer render-blocking.
- **Giscus preconnect** — `<link rel="preconnect" href="https://giscus.app">` emitted only on post pages with comments fully configured. Shaves third-party DNS+TLS handshake.
- **Breadcrumbs partial** (`_partials/breadcrumbs.html`) — opt-in via `params.breadcrumbs.enable`. Renders Home › Section › Page trail above the post header and emits matching `BreadcrumbList` JSON-LD for SEO. Off by default; demo enables it.
- **Prev/next post navigation** (`_partials/prev-next.html`) — opt-in via `params.prevNextNav.enable` (default true). Two-card layout below the post, `rel="prev"` / `rel="next"` for SEO. Renders single-cell when only one neighbour exists.
- **Language switcher UI** (`_partials/lang-switcher.html`) — auto-emits when `hugo.IsMultilingual` is true; renders nothing on single-language sites. Marks active language with `aria-current="page"`.
- **`hreflang` alternate links** — `<link rel="alternate" hreflang="...">` per `.AllTranslations` + `x-default`, gated on `hugo.IsMultilingual`.
- **`i18n/en.yml`** — full English starter (~50 keys) mirroring `vi.yml`. Theme builds with `defaultContentLanguage: en` without missing-key fallbacks.
- **`linkToSection` i18n key** + **`breadcrumb`, `breadcrumbHome`, `prevPost`, `nextPost`, `copyCode`, `copiedCode`** keys added to both bundles.
- **`<meta name="theme-color">`** — two variants for light/dark `(prefers-color-scheme)`. Mobile browsers theme their chrome to match the site.
- **`aria-pressed` SSR** on theme-toggle — rendered in HTML before paint so axe/Lighthouse never see a missing-state toggle button.
- **`<details>` styling** in `single-extras.css` — markdown collapse blocks now render with border + padding + dark-mode awareness.
- **`/llm.txt` output format** — custom Hugo output format on the home; emits a plain-text summary of site + bio + recent posts + projects per [llmstxt.org](https://llmstxt.org). Builds automatically; consumers can override `layouts/index.llmtxt.txt`.
- **Speculation Rules opt-in** — `<script type="speculationrules">` emitted when `params.prefetch.enable: true`. Default rules prefetch internal links with `moderate` eagerness, excluding `/search/*`. Override with `params.prefetch.rules` raw JSON.
- **`docs/accessibility.md`** — WCAG 2.2 AA conformance statement, known limitations, Lighthouse measurement instructions, baseline table (TBD entries to fill on next production deploy).
- **README a11y badge** linking to `docs/accessibility.md`.
- **Hugo CI matrix** — `pages.yml` builds + smoke-tests on Hugo 0.146 (theme.toml floor) and 0.154 (pinned current). Deploy uploads only the current version.
- **15+ new smoke-test assertions** in `scripts/smoke-tests.sh` covering: theme-color meta, aria-pressed SSR, breadcrumbs + BreadcrumbList JSON-LD, prev/next nav with rel attrs, heading-anchor aria-label i18n, llm.txt presence, Speculation Rules absence by default, Pagefind preload-swap, Giscus-preconnect gating, per-page-kind CSS bundle routing, code-copy.js gating. Total checks: 32 (was 11).

### Changed

- **`--tsuki-fg-subtle`** light-mode darkened from `#888` to `#6b6b6b` for WCAG AA contrast (`#888` was 3.54:1 against `#fbfaf7`; fails 4.5:1 body-text threshold). Affects post-card date, pagination disabled state, heading anchor — they now render slightly darker. Dark-mode `#777` unchanged (passes at 4.7:1). Visual diff is subtle; consumers theming the token are unaffected.
- **Pagination disabled state** uses `--tsuki-fg-muted` + `cursor: not-allowed`. Dropped the `opacity: 0.5` compound that double-dimmed text below contrast.
- **Tap targets enlarged** — header theme-toggle + search-button bumped from `2rem` (32px) to `2.5rem` (40px); pagination links use `min-width: 2.75rem; min-height: 2.75rem` (44px); footer links get `padding-block`. Closer to Lighthouse's 48×48 audit target. Header buttons may still trip the strict 48px check; documented in `docs/accessibility.md`.
- **`<html lang>`** fallback chain — was hard-coded `"vi"`; now `site.Language.LanguageCode | default site.Language.Lang | default "en"`. English-default sites no longer paint `lang="vi"`.
- **`render-heading.html` `aria-label`** moved from hard-coded vi to `i18n "linkToSection"` (defaults to "Link to section" when key missing).
- **`code-copy.js`** reads `data-copy-code` / `data-copied-code` from `<html>` (set by `baseof.html` via `i18n` resolution). Adds `data-state="copied"` for CSS styling polish.
- **`scripts/smoke-tests.sh`** asserts per-kind CSS budget (each page kind ≤ 4200 B gz) instead of aggregate. CI workflow drops the now-redundant standalone budget step.

### Fixed

- **CI htmltest URLSwap** — `.htmltest.yml` now strips the `/tsuki/` baseURL prefix so internal-link checks resolve against `exampleSite/public/`. Was failing on every CI run since v0.2.0; deploys did not propagate until this fix. No theme-side change.

### Deferred to v0.3.1

- Narrow-viewport TOC `<details>` collapse (UX ambiguity on wide-viewport summary toggle + CSS budget pressure)
- Synthetic test posts for branch coverage (`lastmod-test.md`, `no-tags-test.md`)
- Optional Lighthouse-CI workflow (manual measurement for now via `docs/accessibility.md`)
- Default cover-image renderer pipeline (`images.Resize` + srcset/AVIF) — see `docs/customization.md` for override snippet; built-in support targeted for v0.4.0

## 0.2.1 — 2026-05-10

Patch release. Closes 5 P1 correctness/security findings from the post-v0.2.0 review plus 2 CI hygiene items. No new features.

### Security

- **Render-link no longer trusts inline HTML in link text** — `layouts/_markup/render-link.html` dropped `| safeHTML` on `.Text`. With Goldmark `unsafe: true`, the prior pipeline allowed `[<img onerror=...>](url)` inner-text to execute. Side effect: italic/emphasis-in-link (`[*x*](url)`) now renders as plain text rather than `<em>`. Restore by overriding the render hook if needed. Self-XSS in single-author themes; consistency fix vs `render-image.html`.
- **Project links sanitize URL + add `noreferrer`** — `layouts/_partials/home/projects.html` pipes `repo`/`demo` URLs through `safeURL` and emits `rel="noopener noreferrer" target="_blank"`. Closes inconsistency with the `render-link` policy and prevents referer leakage to project destinations.
- **Comments gate tightened** — `layouts/_partials/comments.html` now requires `repo`, `repoId`, AND `categoryId` in addition to `enable`. Prevents broken Giscus iframes when partially configured.
- **htmltest GitHub Action pinned to commit SHA** — `.github/workflows/pages.yml` no longer tracks `wjdp/htmltest-action@master`; pinned to `31be84a` for supply-chain hygiene.

### Fixed

- **`seo.html` `$authorURL` chain hardened** — refactored fragile `site.Params.profile.url | default ...` chain into nil-safe `with` blocks. Site builds no longer risk `nil.url` template error when consumers follow the documented `data/profile.yaml`-only configuration.
- **Header navigation respects sub-path deploys** — `layouts/_partials/nav.html` pipes `Menu.URL` through `relURL`. Sites deploying under a sub-path (e.g., GitHub Pages `/repo/`) with `url:`-form menu entries now route correctly.
- **CI Pagefind step simplified** — `.github/workflows/pages.yml` dropped the dead `if find ... | head -1 | grep -q .` guard. Layouts exist; the else branch never triggered.

## 0.2.0 — 2026-05-09

SEO baseline, accessibility polish, author UX, discovery, distribution prep, CI hardening.

### Changed

- **TOC gate consolidated** to `_partials/toc-enabled.html` — single source for the `params.toc.{enable,minWordCount}` + per-page `toc: false` predicate, called from `single.html` (TOC partial) and `_partials/footer.html` (toc-active.js loader). Was duplicated 6-line logic in two sites; now one partial. No behavior change.
- **`_partials/head/og-image.html` inlined into `head/seo.html`** — single-call partial removed; the OG image fallback chain (`cover.image` → `image` → `params.og.fallbackImage` → `data/profile.yaml: avatar`) is now expressed once at the top of `seo.html`. Override surface unchanged: replace `head/seo.html` to customize.

### Removed

- **Six unused i18n keys** — `postedOn`, `tags`, `categories`, `archive`, `noResults`, `copyright` were defined in `vi.yml` but never referenced by any template. Dropped along with one accidental duplicate of the callout title block. `vi.yml` reorganized into thematic groups (search/feeds/UI/callouts).

### Added

- **CI smoke tests** (`scripts/smoke-tests.sh`) run after Hugo build — assert JSON-LD on post / not on home, OG/Twitter image emit, skip-link + `<main id="main">`, render-link rel marker, reading-time byline, related-posts aside, CSS budget. 11 checks, fails the workflow on regression. Local-runnable: `./scripts/smoke-tests.sh`.
- **htmltest** (`.htmltest.yml` + GitHub Action) runs after smoke tests — catches broken internal links, missing alt attributes, malformed HTML5 in the demo build. External link checking disabled (network flake).
- **CSS budget badge** in README.
- **Hugo Module mounts** declared in `hugo.yaml` — explicit `module.mounts` list ensures the theme works under Hugo Module consumption with custom site `assetDir`/`layoutDir` overrides.
- **`docs/installation.md`** — single source for submodule + Hugo Module install, Pagefind setup quirks under each, required site-config minimum, post-install verification checklist. README's install section now links here.
- **Related posts** under every single post — `_partials/related-posts.html` uses Hugo's built-in `.Related` index keyed by tags + categories + date, weighted 100/60/10. Section silently disappears when no relations exist. Default 3 cards; tune via `params.relatedPostsCount`. Reuses the existing `post-card.html` partial. Requires `related:` config in site `hugo.yaml` (Hugo no-deep-merge rule); documented in `docs/config.md`.
- **`relatedPosts` i18n key** (`Bài viết liên quan`).
- **Markdown callouts** — `> [!note]`, `> [!tip]`, `> [!important]`, `> [!warning]`, `> [!caution]` render as styled callouts via `_markup/render-blockquote.html`. Five color tokens, light + dark mode tuned. Plain blockquotes pass through unchanged. Titles localize through new `i18n/vi.yml` keys (`calloutNote` etc.); override per-callout with `> [!note] Custom title`. CSS lives in dedicated `assets/css/callouts.css` bundled into the main pipeline.
- **`assets/css/callouts.css`** — added to the concat order in `head.html`.
- **Optional word-count byline** — gated on `params.showWordCount: true` (default off). New `wordCount` i18n key (`{{ .Count }} từ`).
- **Archetype expansion** — `archetypes/default.md` now includes `description`, `cover.image`, and pre-populated `tags`/`categories` placeholders.
- **JSON-LD Article schema** on every post page — `headline`, `datePublished`, `dateModified`, `author` (Person), `publisher` (Organization), `image`, `description`, `keywords`. Emits only when `IsPage && Kind == "page"`; passes `validator.schema.org` for the demo posts.
- **OG/Twitter improvements** — `og:locale` from site language, `article:author`, one `article:tag` per post tag, `twitter:site` + `twitter:creator` from new `params.social.twitter`, OG/Twitter description capped at 200 chars (Twitter limit) via rune-safe `truncate`.
- **`_partials/head/seo.html`** + **`_partials/head/og-image.html`** — extracted from `head.html` for cleaner per-site overrides; OG image resolves through `cover.image` → `image` → `params.og.fallbackImage` → `params.profile.avatar`.
- **`params.author`, `params.social.twitter`, `params.og.fallbackImage`** documented in `docs/config.md`.
- **`cover.image` per-post frontmatter** as the preferred OG/Twitter cover key (legacy `image` still works).
- **Skip-link** — first focusable element on every page; jumps to `<main id="main">` (a11y M3).
- **Visible focus rings** — `:focus-visible { outline: 2px solid var(--tsuki-accent) }` site-wide; previously relied on browser defaults that disappeared in dark mode (a11y M3).
- **`Lastmod` byline** — post meta shows "Cập nhật {date}" when modified date is at least 24 h newer than publish date (audit M2).
- **`_markup/render-link.html`** — external markdown links automatically get `rel="noopener noreferrer"` (audit N1).
- **`_markup/render-image.html`** — in-content markdown images automatically get `loading="lazy" decoding="async"` (audit N2).
- **`skipToContent` i18n key.**
- **Theme-contract notes** in `docs/config.md` documenting taxonomy plural names, Vi tag title bundles, and the full effect of `params.search.enable: false` (forward-looking concerns from the v0.1.1 review).

### Fixed

- **Site title in header + copyright in footer now read from `data/profile.yaml: name`** (previously read from non-existent `params.profile.name`, silently falling back to `site.Title`). Sites with `data/profile.yaml: name` set will see the correct name appear in `<header>` and footer for the first time.

### Changed

- **`<meta name="generator">`** no longer leaks Hugo version — emits `tsuki` only (audit N5).
- **Giscus iframe theme sync** posts the current theme as soon as the iframe is ready, eliminating the brief flash to the default theme on first paint (audit L5).
- **Categories are explicitly routing-only** — `categories` taxonomy still routes under `/categories/<slug>/` but does not surface in post meta. Documented inline in `meta.html`.

### Removed

- **`view-transition-name: var(--tsuki-vt-name, none)`** on `.project-card` — dead declaration; nothing set the variable. Removed pending a future card-morph implementation (audit M4).
- **Empty `[original]` block** dropped from `theme.toml` — tsuki is an original theme, not a fork; the empty fields tripped the Hugo theme registry's malformed-frontmatter check (audit L1).

## 0.1.1 — 2026-05-08

Patch release. Audit fixes and documentation/code drift. No new features.

### Fixed

- **TOC config now honors `params.toc.{enable,minWordCount}`** — previously `single.html` and `footer.html` hardcoded a 400-word threshold and ignored the `enable` flag (audit C1).
- **Tag URLs survive taxonomy renames** — `meta.html` and `single.html` now use `.GetTerms "tags"` + `RelPermalink` instead of hardcoded `/tags/...` (audit C3).
- **`params.search.enable: false` removes the route**, not just the header button. `search/list.html` is now gated; disabled sites get a localized fallback message (audit H2).
- **Home page no longer emits dead `<link rel=prev/next>`** to non-existent paginated URLs. Pagination links emit only on paginated kinds with `>1` page (audit H4).
- **Code-copy buttons hidden when `navigator.clipboard` unavailable** (HTTP non-localhost) — no orphan "Lỗi" buttons on insecure-origin previews (audit H5).
- **`recent-posts.html` query bound once** instead of evaluated twice (audit H8). `Draft` filter dropped (already excluded by `RegularPages`).
- **Seven i18n keys added** to `vi.yml`: six audit-flagged keys (`comments`, `month`, `pageNotFound`, `backHome`, `searchSuggestion`, `altSearch`) plus `searchDisabled` for the new search-disabled fallback (audit H1).

### Changed

- **CI asserts CSS budget ≤ 4200 B gz** on every push. Build fails if the fingerprinted bundle grows beyond the documented limit (audit H3).
- **Removed unused `previousPage`/`nextPage` i18n keys.** Pagination has always used `prev`/`next`.
- **`docs/data-schemas.md`** documents the security implication of `markup.goldmark.renderer.unsafe: true` + `markdownify` on `profile.bio`. Treat `data/profile.yaml` as trusted-author input (audit C2 — documentation path).

## 0.1.0 — 2026-05-07

Initial public release.

### Added

- **Layouts** — `baseof`, `home` (hero + projects + recent), `single`, `list`, `archives`, `taxonomy/term`, `_default/taxonomy`, `post/list`, `search/list`, `404`
- **Partials** — `head`, `header`, `footer`, `nav`, `meta`, `post-card`, `pagination`, `archive-group`, `toc`, `comments`, `search-button`, `icon`, `home/{hero,projects,recent-posts}`
- **Render hooks** — `_markup/render-heading.html` for cosmetic anchor links
- **Asset pipeline** — `resources.Concat | minify | fingerprint`. No SCSS, no PostCSS, no Node bundler. CSS bundle ≤ 4 KB gz, JS ≤ 1 KB gz
- **Vietnamese-first** — `time.Format ":date_long"` localized dates, `autoHeadingIDType: github-ascii` for clean URL fragments, line-height tuned for diacritic clearance
- **Dark mode** — CSS custom properties, `prefers-color-scheme` default, persistent toggle via `data-theme` + `localStorage`, no flash on first paint
- **View Transitions API** — `@view-transition: navigation auto` on supported browsers, motion-safe `@keyframes`, falls back to instant nav
- **Table of contents** — sticky on wide viewports, framed block on narrow, IntersectionObserver-driven active heading; gated by `WordCount > 400` and `Params.toc != false`
- **Search** — Pagefind, indexed at build time in CI, UI mounted at `/search/` with full Vi i18n
- **Comments** — Giscus, opt-in via `params.comments.giscus.enable`, theme-sync via `MutationObserver` on `data-theme`
- **i18n** — `i18n/vi.yml` with all UI strings (search, pagination, archive, comments, theme toggle)
- **CI** — `.github/workflows/pages.yml` runs Hugo + Pagefind + uploads to GitHub Pages; `npm ci` resolves Pagefind from `package.json` lockfile (Dependabot-friendly)
- **ExampleSite** — 5 vi-language demo posts, 4 featured projects, profile data, archive, search, all routes verified

### Configuration notes

- Hugo 0.146+ required (uses `_partials`, `_markup`, `_shortcodes` convention).
- Theme defaults are documentation only — Hugo does not deep-merge nested config (`pagination`, `permalinks`, `taxonomies`, `markup`) from themes. Consumer sites must set these in their own `hugo.yaml`. See [`docs/config.md`](docs/config.md).
- Permalink token `:contentbasename` recommended for clean ASCII URLs from leaf bundles.

### Deferred to post-0.1.0

- Self-hosted Be Vietnam Pro / Inter woff2 files (system fonts work fine; user adds woff2 via `static/fonts/` if desired)
- KaTeX math support
- Tag cloud widget
- Image gallery shortcode
