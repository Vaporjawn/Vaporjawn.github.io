# Projects page (`/projects`)

Added 2026-12-04. Code lives in `src/pages/projects/`; GitHub data in `src/hooks/useGithubRepos/`.

## Layout

- Summary strip: totals, stars, npm downloads, active/maintained/dormant counts, and a clickable language bar (sets the `language` filter).
- Sticky toolbar: search, one combined sort select (10 options), a Filters popover, quick chips, and a Cards / Compact / Table switch.
- Featured spotlight row and a collapsed Collections group (awesome-* lists) appear only while **no filter is active and the view is Cards**.
- Cards are windowed: 24 per page, more via the "Show more" button or the intersection observer. Reachability checks are deferred until a card is visible.
- Detail drawer opens from the info icon and is driven by the `project` URL param.

## URL params

Defaults are omitted from the URL.

| Param      | Meaning                                              |
| ---------- | ---------------------------------------------------- |
| `q`        | Search text. Several words are ANDed.                |
| `sort`     | One of the ten sort options.                         |
| `view`     | `compact` or `table`; absent means cards.            |
| `language` | Primary language filter.                             |
| `tag`      | Comma-separated tags, all must match.                |
| `demo`     | Only projects with a live demo.                      |
| `active`   | Only projects with activity in the last year.        |
| `project`  | Slug of the project open in the drawer.              |

The chosen view is also stored in `localStorage["projects-view-mode"]` and used only when the URL has no `view`. "Clear all" resets filters but keeps `project`.

## Category derivation (GitHub-only repos)

`deriveCategory` maps repos with no portfolio category from topics, language and name: `awesome-*` names go to Collections; topics such as `cli`, `chrome-extension`, `eslint` give `tool`; web topics and HTML/TypeScript front-end repos give `web`; and so on. Portfolio entries keep their own category. The Status select appears only when two or more statuses exist, and empty Devpost entries are hidden.

## GitHub fields

`GithubRepo` now carries `createdAt`, `archived`, `licenseSpdx` (undefined for none or `NOASSERTION`), `sizeKb` and `openIssuesCount`. `CACHE_VERSION` is 2, so older localStorage caches are discarded and refetched.

## Preview images

Order: portfolio `image` when it is an https URL, then the GitHub OpenGraph image (`opengraph.githubassets.com`), then a gradient with initials. Portfolio image paths that point at files that do not exist are ignored.

## Sticky toolbar and `overflow-x`

`position: sticky` fails when an ancestor has `overflow-x: hidden`. `src/index.css` sets that on `body`, so the page adds a scoped `GlobalStyles` rule, `body { overflow-x: clip }`, which clips without creating a scroll container. Do not remove it. The toolbar's `top` follows the header (`useScrollTrigger` plus `--header-height`).

## Tests

`src/pages/projects/__tests__/` (card, filters, view-state hook, builders, signals, highlight, page features). Page tests need a `ThemeProvider` with `createVaporwaveTheme`; use `helpers/renderProjectsPage.tsx`.
