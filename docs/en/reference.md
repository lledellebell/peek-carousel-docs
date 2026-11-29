# PeekCarousel usage reference

[Quick start](../../README.en.md) · [한국어](../ko/reference.md)

[Options](#configuration-options) · [API](#api-and-lifecycle) ·
[Accessibility](#keyboard-accessibility-and-browsers) ·
[Styling](#multiple-carousels-and-styling) · [Troubleshooting](#troubleshooting)

## Loading built files

See the [quick start](../../README.en.md#quick-start) for ESM and CSS imports.
Without a bundler, load built `dist/peek-carousel.min.css` with `<link>` and
`dist/peek-carousel.js` with a regular `<script>`, then use the global
`PeekCarousel` constructor. CommonJS uses `require('peek-carousel')`.
Construction requires a browser DOM; matching ESM/CommonJS declarations support
TypeScript `NodeNext`.

See [installation](../../README.en.md#installation) to install the npm package.
The UMD filename is `peek-carousel.js`; no `peek-carousel.min.js` is generated.

## Configuration options

The [options JSON Schema](../../schemas/peek-carousel.schema.json) is also
exported as `peek-carousel/schema.json`.

| Option                 | Type      | Default   | Description                                                  |
| ---------------------- | --------- | --------- | ------------------------------------------------------------ |
| `startIndex`           | `number`  | `1`       | Starting index, counted from zero                            |
| `layoutMode`           | `string`  | `'stack'` | `'stack'`, `'radial'`, `'classic'`, or `'fan'`               |
| `autoRotate`           | `boolean` | `false`   | Start auto-rotation on initialization                        |
| `autoRotateInterval`   | `number`  | `2500`    | Auto-rotation interval in milliseconds                       |
| `swipeThreshold`       | `number`  | `50`      | Touch navigation threshold in pixels                         |
| `dragThreshold`        | `number`  | `80`      | Mouse drag navigation threshold in pixels                    |
| `preloadRange`         | `number`  | `2`       | Distance to preload in each direction from the current slide |
| `enableKeyboard`       | `boolean` | `true`    | Handle shortcuts inside the focused carousel                 |
| `enableWheel`          | `boolean` | `true`    | Navigate with wheel input over the track                     |
| `enableTouch`          | `boolean` | `true`    | Enable touch swipes                                          |
| `enableMouse`          | `boolean` | `true`    | Enable mouse dragging at desktop widths                      |
| `showNavigation`       | `boolean` | `true`    | Generate previous and next buttons                           |
| `showCounter`          | `boolean` | `true`    | Generate the current/total counter                           |
| `showIndicators`       | `boolean` | `true`    | Generate slide indicators                                    |
| `showAutoRotateButton` | `boolean` | `true`    | Generate the auto-rotation toggle                            |

`startIndex` and `preloadRange` must be nonnegative safe integers. A starting
index beyond the slide count wraps around. `autoRotateInterval` accepts integers
from 100 to 2,147,483,647; both movement thresholds accept finite, nonnegative
numbers. Invalid numeric options and layout modes fall back to their defaults.
Pass boolean options as `true` or `false`.

`preloadRange: 0` disables additional preloading and sets the initial active
image to `eager` and the others to `lazy`. Existing `loading` attributes are
preserved. Images default to asynchronous decoding, and the initial active image
receives high fetch priority. Author-provided `decoding` and `fetchpriority`
attributes are also preserved. Large ranges are bounded by the number of slides.

Visibility options control UI generation. They do not remove or hide controls
you wrote before initialization.

The JSON Schema defines strict saved/shared configuration. For compatibility,
the runtime constructor normalizes invalid known values to defaults and ignores
unknown keys and inherited properties. Its normalized output must satisfy the
schema. Invalid raw configuration does not necessarily make the constructor
throw.

## API and lifecycle

| Method or property   | Description                                                                      |
| -------------------- | -------------------------------------------------------------------------------- |
| `next()` / `prev()`  | Move to the next / previous slide, wrapping at the ends                          |
| `goTo(index)`        | Navigate to a zero-based index; negative and out-of-range values wrap            |
| `startAutoRotate()`  | Start auto-rotation                                                              |
| `stopAutoRotate()`   | Stop auto-rotation                                                               |
| `toggleAutoRotate()` | Toggle auto-rotation                                                             |
| `destroy()`          | Clean up auto-rotation, momentum animation, event listeners, and progress timers |
| `currentIndex`       | Current slide index                                                              |
| `totalItems`         | Total number of slides                                                           |
| `isAutoRotating`     | Whether auto-rotation is active                                                  |

`goTo()` accepts safe integers only and throws `TypeError` for strings,
fractions, `NaN`, or infinity. API navigation keeps auto-rotation running; call
`stopAutoRotate()` first when needed.

```javascript
carousel.stopAutoRotate();
carousel.goTo(2);
console.log(carousel.currentIndex, carousel.totalItems);

// Call before unmounting the component or removing it from the page
carousel.destroy();
```

Create one instance per container. Pass options during construction; there is no
dedicated API for changing options while running. `destroy()` does not restore
generated markup immediately. Reinitializing the same host after destruction
clears the previous instance's generated controls and restores its DOM changes
before applying the new options. Slide nodes and their listeners are preserved.

## Keyboard, accessibility, and browsers

| Key                        | Action                              |
| -------------------------- | ----------------------------------- |
| `ArrowLeft` / `ArrowRight` | Previous / next slide               |
| `Home` / `End`             | First / last slide                  |
| `Space`                    | Toggle auto-rotation                |
| `1`–`9`                    | Navigate to that slide if it exists |

Keyboard shortcuts apply inside each carousel. The host becomes focusable when
keyboard handling is enabled. Editing fields, links, native buttons, modified
shortcuts, and IME composition retain their native behavior. Slide pickers are
ordinary grouped buttons with `aria-pressed`; all are reachable with Tab, and
arrow/Home/End shortcuts move focus after selecting a slide. Space and Enter
retain native button activation. Set `enableWheel: false` to prioritize normal
page scrolling.

Provide image alternative text and a region label, and retain a way to stop
auto-rotation when enabling it. ARIA states and focus styles are included, but
screen reader behavior, reduced motion preferences, and keyboard focus flow
require verification in the integrating application. Accessibility conformance
and compatibility with specific older mobile operating systems are not
guaranteed.

The support target is iOS/iPadOS Safari 15.0 and later. Distribution JS targets
`safari15`; own-property checks avoid `Object.hasOwn()`, which is unavailable in
early iOS 15. Focus styles include a fallback for missing `:focus-visible`.
Automation exercises current browser engines and selected missing APIs. iOS 15
physical-device, VoiceOver and native touch-gesture checks remain unverified.

## Multiple carousels and styling

```javascript
// Initialize each distinct container once
const gallery = new PeekCarousel('#gallery-carousel', {
  layoutMode: 'classic',
  enableKeyboard: false,
});
const featured = new PeekCarousel('#featured', {
  layoutMode: 'radial',
  enableKeyboard: false,
  autoRotate: true,
  autoRotateInterval: 4000,
});
```

### Fan shape layout

Set `layoutMode: 'fan'` to spread up to five cards around the active slide.
Navigation wraps and supports the existing drag, keyboard, playback, and theme
controls.

### Apply a theme with CSS variables

Load application styles after the library CSS. Set CSS variables on a container
or an ancestor theme element; descendants inherit them. Each carousel can have
its own theme, supported across Stack, Radial, Classic, and Fan shape.
Unspecified values retain the existing defaults for that layout. No JavaScript
initialization option or rebuild is required.

| CSS variable                               | Controls                                    | Example value       |
| ------------------------------------------ | ------------------------------------------- | ------------------- |
| `--peek-carousel-font-family`              | Font family                                 | `system-ui`         |
| `--peek-carousel-text-color`               | Button, counter, and caption text color     | `#172033`           |
| `--peek-carousel-card-radius`              | Image and caption corners                   | `24px`              |
| `--peek-carousel-card-shadow`              | Nonactive and hovered card shadow           | `none`              |
| `--peek-carousel-active-shadow`            | Active card shadow                          | `0 12px 32px #0003` |
| `--peek-carousel-image-filter`             | Image filter across all card states         | `none`              |
| `--peek-carousel-caption-background`       | Caption background color or gradient        | `#ffffff`           |
| `--peek-carousel-button-size`              | Previous, next, and auto-rotate button size | `44px`              |
| `--peek-carousel-button-radius`            | Button corners                              | `12px`              |
| `--peek-carousel-button-background`        | Default button background                   | `#ffffff`           |
| `--peek-carousel-button-hover-background`  | Hovered button background                   | `#e2e8f0`           |
| `--peek-carousel-button-active-background` | Enabled auto-rotate button background       | `#cbd5e1`           |
| `--peek-carousel-button-border-color`      | Button border color                         | `#cbd5e1`           |
| `--peek-carousel-focus-color`              | Button and card focus ring color            | `#2563eb`           |
| `--peek-carousel-counter-background`       | Current/total counter background            | `#ffffff`           |
| `--peek-carousel-indicators-background`    | Indicator group background                  | `#ffffff`           |
| `--peek-carousel-indicator-color`          | Inactive indicator color                    | `#94a3b8`           |
| `--peek-carousel-indicator-track-color`    | Active indicator track color                | `#e2e8f0`           |
| `--peek-carousel-indicator-active-color`   | Active/progress indicator color             | `#2563eb`           |
| `--peek-carousel-indicator-shadow`         | Active indicator shadow                     | `none`              |

Use valid values for each CSS property, such as colors, lengths, shadows, or
filters. The table shows custom examples, not defaults. For styles without a
public variable, use CSS class overrides scoped to a container. Overriding card
`transform`, `position`, or layout dimensions can affect geometry calculations;
start with colors, borders, and shadows.

### Apply user preferences immediately

Call `style.setProperty()` from your application's color picker or theme
settings to update styles without reinitializing. Use `removeProperty()` to
remove an inline value and return to the stylesheet value or default.

```javascript
const container = document.querySelector('#gallery-carousel');
container.style.setProperty(
  '--peek-carousel-indicator-active-color',
  '#ff6b35',
);
container.style.removeProperty('--peek-carousel-indicator-active-color');
```

The
[live custom theme example](https://lledellebell.github.io/peek-carousel/examples/custom-theme.html)
includes Original, Light, and Flat presets, color/radius/button size controls,
and generated CSS. Open the link above to try it directly.

## Troubleshooting

| Symptom                                      | What to check                                                                                                                          |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Empty carousel or overlapping cards          | Load the CSS, set a container height, and check the track and item classes.                                                            |
| Container or items not found                 | Initialize after adding markup to the DOM; verify the selector and item count.                                                         |
| Carousel moves instead of scrolling the page | Set `enableWheel: false` to prioritize page scrolling. Keyboard shortcuts only apply inside the focused carousel.                      |
| Duplicate controls after changing views      | Keep one active instance per container. Call `destroy()` before reinitializing; the next instance resets the previous generated state. |
| Demo photos do not load                      | The main demo requests `picsum.photos`. Check network/CSP settings or supply your own images.                                          |

The main demo requests external photos. The custom theme example uses inline SVG
and can run without external photo requests. See the
[third-party notices](../../THIRD_PARTY_NOTICES.md) for image sources.
