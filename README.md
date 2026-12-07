# Atelier design system

The look of Atelier: neutral greys, Source Serif 4 titles, Inter for everything else, quiet outlines, one accent for small status marks.

- **Showcase:** https://and4az.github.io/atelier-design/ (every component, light and dark, with copyable markup)
- **Full spec for people and AI agents:** [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md) (same text as [`llms.txt`](llms.txt))
- **Kit:** [`atelier-kit.zip`](atelier-kit.zip) = `atelier.css` + `atelier.js` + `fonts/`

## Use it

```html
<link rel="stylesheet" href="atelier/atelier.css">
<script src="atelier/atelier.js"></script>
```

Download the kit, unzip it into an `atelier/` folder in your project, and build with the class names from the showcase.
Building with an AI coding agent? Tell it: *"build this in the style of https://and4az.github.io/atelier-design/ — read DESIGN-SYSTEM.md first"*.

## Updates

This repository is generated automatically from Atelier's source every time the design changes, so it is always the
current version. Please don't open pull requests against the generated files; send feedback to Andraž instead.

## License

MIT for the CSS, JS and docs. Fonts are SIL OFL 1.1. The 30 interface icons are Nucleo icons and may only be used as
part of this kit, not as a standalone icon set. Details in [`LICENSE`](LICENSE) and [`NUCLEO-NOTICE.txt`](NUCLEO-NOTICE.txt).
