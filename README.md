# hugo-onix-theme

![Intro](https://github.com/vaga/hugo-theme-m10c/blob/master/images/cover.png)

A Hugo minimalistic theme for bloggers

Main features:

- Fully responsive
- Open Graph and Google Analytics supported (see Hugo docs)
- Two built-in color schemes (Monokai Pro Ristretto, Gruvbox Dark Soft), plain CSS with custom properties (no Sass, plain `hugo` is enough)
- Five design levels (debug, info, warn, error, fatal) with badges
- Optional vanilla-JS sort, filter and collapsible sections per page
- No external requests; Open Graph can be switched off
- Customizable picture and description
- Customizable menu on sidebar
- Customizable social media links on sidebar
- Optimized for performance 100/100 on Lighthouse
- All Feather and Simple Icons icons included

## Getting started

### Installation

Create a new Hugo site:
```bash
$ hugo new site [path]
```

Clone this repository into `themes/` directory:
```bash
$ cd [path]
$ git clone https://github.com/vaga/hugo-theme-m10c.git themes/hugo-onix-theme
```

Add this line  in the `config.toml` file:
```toml
theme = "hugo-onix-theme"
```

### Configuration

In your `config.toml` file, define the following variables in `params`:

- `author`: Name of the author
- `description`: Short description of the author
- `avatar`: Path of file containing the author avatar image
- `menu_item_separator`: Separator between each menu item. HTML allowed (default: " - ")
- `favicon`: Absolute path of your favicon.ico file (default: "/favicon.ico")
- `opengraph`: `false` removes the Open Graph tags (default: true)
- `interactive`: `true` loads the interactive JS/CSS on every page (default: false; prefer `interactive: true` in a page front matter)

To add a menu item, add the following lines in `menu`:

```
[[menu.main]]
  identifier = "tags"
  name = "Tags"
  url = "/tags/"
```

[Read Hugo documentations](https://gohugo.io/content-management/menus/#readout) for more informations about menu

To add a social link, add the following lines in `params`:

```
[[params.social]]
  icon = "brand-github"
  name = "My Github"
  url = "https://github.com/vaga"
```

To change the color scheme, set `colorScheme` in `params` to one of the bundled schemes:

- `gruvbox-dark-soft` (default)
- `monokai-pro-ristretto`

```toml
[params]
  colorScheme = "gruvbox-dark-soft"
```

Schemes are plain CSS files in `assets/css/schemes/` that set CSS custom properties on `:root`.

### Icons

This theme uses two libraries for icons:

- [Feather](https://feathericons.com/) is used for application-related icons.
- [Simple Icons](https://simpleicons.org) is used for brand icons.

To differentiate brand icons from regular ones, the prefix `brand-` is added
to all icons from the Simple Icons library. (e.g., brand-github, brand-x, brand-mastodon...)

### Styling

To override styles, add a file called `_extra.css` to `[path]/assets/css/`. Use the custom properties
(`--dark-color`, `--primary-color`, ...) from the scheme. Requires Hugo >= 0.158.0; the extended build is not needed.

### Design levels

One contract for all design: five levels named like OpenTelemetry log severities (without TRACE).
Each scheme defines `--level-debug`, `--level-info`, `--level-warn`, `--level-error`, `--level-fatal` and `--level-text` (text on fills).

| Level | gruvbox-dark-soft | monokai-pro-ristretto |
|---|---|---|
| fatal | `#d3869b` | `#a8a9eb` (purple) |
| error | `#fb4934` | `#fd6883` (red) |
| warn | `#fabd2f` | `#f9cc6c` (yellow) |
| info | `#83a598` | `#85dacc` (cyan) |
| debug | `#928374` | `#72696a` (gray) |

Classes: `.badge` (pill), `.badge--<level>` (fill), `.level--<level>` (text/border color only).
Partial: `{{ partial "badge.html" (dict "level" "fatal" "text" "CRITICAL") }}` gives `<span class="badge badge--fatal">CRITICAL</span>`. An unknown level becomes `debug`.

### Interactive pages

Add `interactive: true` to the front matter (or `interactive = true` in `params`). Only then the theme loads
`onix-interactive.js` (deferred) and its CSS. Without JS the page stays complete; `<details>` stay closed.

- Sort: a container with `data-onix-sort` and an `id`; its children carry `data-s-<key>`. A button
  `<button data-onix-for="#id" data-onix-sort-key="<key>" data-onix-sort-type="num|text">` sorts; a second click reverses.
  The active button gets `aria-sort`. Empty values sort last; sorting is stable.
- Filter: `<button data-onix-for="#id" data-onix-filter="<field>:<value>">` toggles `aria-pressed`. Children carry
  `data-f-<field>="token token"`. Buttons of one field are OR, different fields are AND. Hidden children get `hidden`.
  `data-onix-count-for="#id"` shows the number of visible children.
- `<details>`/`<summary>` are styled; `.onix-sticky` makes a header row sticky.

See `exampleSite/content/interactive.md`.

## License

This theme is released under the [**MIT**](/LICENSE.md) License.

## Acknowledgements

- [Feather](https://feathericons.com/) - [MIT](https://github.com/feathericons/feather/blob/master/LICENSE)
- [Simple Icons](https://simpleicons.org) - [CC0 1.0](https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md)
