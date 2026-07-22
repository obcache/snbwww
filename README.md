# Sorry Need Boost website prototype

A self-contained static HTML5/CSS3/JavaScript website for `sorryneedboost.com`.

## Open locally

Open `index.html` directly, or serve the folder with any static server:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deployment

Upload the contents of this folder to the document root for `sorryneedboost.com`. No build step or package manager is required.

## Audio behavior

The landing page requests autoplay with sound. When a browser blocks audible autoplay, a small non-modal prompt offers **Enable sound**, **Not now**, and **Don’t ask again** without blocking navigation or obscuring the main interface. The site remembers the visitor’s sound preference and volume in local storage, retries playback when permission allows, and always exposes a mute/play button with an aligned hover/focus volume fader.

## Contact form

The included form is static and creates a `mailto:` message. Replace the submit handler with your preferred form endpoint before launch if server-side submission is required.

## Legal review

`privacy.html` and `terms.html` are launch-oriented templates, not legal advice. Review them against the actual entity, jurisdiction, hosting, analytics, commerce, licensing, and data flows.

## Included assets

- Original procedural SVG concept artwork in `assets/art/`
- Supplied background music in `assets/audio/`
- Vizmatic product screenshots in `assets/images/`
- Supplied Vector Parallax lore book in `docs/`

## Responsive typography

The landing headline is constrained to two authored lines whenever the viewport can accommodate it. The parent-brand identity, navigation, call to action, and cyan/gold pre-headings use a larger responsive scale, with compact mobile values retained to avoid horizontal overflow.

## Cinematic landing motion

Each active landing frame starts a fresh, slow zoom-and-drift pass with a direction and focal point tailored to that slide. The effect is disabled automatically when the visitor has enabled reduced motion at the operating-system or browser level.
