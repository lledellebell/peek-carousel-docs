# PeekCarousel

Usage documentation, release notes and support for PeekCarousel. Install the
library from npm and explore the live previews.

[![license](https://badgen.net/badge/license/Application%20use/blue)](./LICENSE)
[![README views](https://hits.sh/github.com/lledellebell/peek-carousel-docs.svg?label=README%20views&color=2458e8)](https://hits.sh/github.com/lledellebell/peek-carousel-docs/)
[![npm downloads/month](https://img.shields.io/npm/dm/peek-carousel.svg?label=downloads%2Fmonth&color=2458e8)](https://www.npmjs.com/package/peek-carousel)

Views count badge requests, not unique visitors, and may be affected by image
caching. Downloads cover the last month on npm.

A vanilla JavaScript carousel that keeps the previous and next slides visible
beside the active slide.

- **Stack · Radial · Classic · Fan shape** layouts, touch/drag/keyboard
  navigation, and auto-rotation
- Per-instance themes through CSS variables, ARIA states, and focus styles
- No runtime dependencies; ESM, CommonJS, browser UMD, and TypeScript support

[한국어](./README.md) ·
[Demo](https://lledellebell.github.io/peek-carousel/examples/example-built.html)
· [Usage reference](./docs/en/reference.md) · [Change notes](./CHANGELOG.md)

The preview supports English, Japanese and Korean. Choose a language in its
header.

## Installation

New material in 2.0.0 may be used and customized in your own applications.
Standalone library/package redistribution requires written permission. Existing
MIT rights remain. Review the
[application-use and attribution terms](./LICENSE). New covered material uses an
application-use license with redistribution restrictions; it is not open source.

```shell
npm install peek-carousel
```

## Choose a layout

| Layout    | Option value | Presentation and example use                             |
| --------- | ------------ | -------------------------------------------------------- |
| Stack     | `'stack'`    | Overlapping neighbors around a focused featured image    |
| Radial    | `'radial'`   | Cards rotating around a circle for a visual showcase     |
| Classic   | `'classic'`  | Side-by-side horizontal slides for an image gallery      |
| Fan shape | `'fan'`      | Up to five cards spread into a fan for a card collection |

All layouts wrap around and share the public API. Compare them with the same
content in the preview before choosing.

## Quick start

Place items inside a track and set a container height. The example assumes a
bundler that supports CSS imports.

```html
<div
  id="gallery-carousel"
  class="peek-carousel gallery-carousel"
  role="region"
  aria-label="Landscape photos"
>
  <div class="peek-carousel__track">
    <div class="peek-carousel__item">
      <figure class="peek-carousel__figure">
        <img
          class="peek-carousel__image"
          src="lake.jpg"
          alt="Mountains beside a lake"
          width="650"
          height="490"
        />
      </figure>
    </div>
    <div class="peek-carousel__item">
      <figure class="peek-carousel__figure">
        <img
          class="peek-carousel__image"
          src="sea.jpg"
          alt="The sea at sunset"
          width="650"
          height="490"
        />
      </figure>
    </div>
    <div class="peek-carousel__item">
      <figure class="peek-carousel__figure">
        <img
          class="peek-carousel__image"
          src="forest.jpg"
          alt="A forest path"
          width="650"
          height="490"
        />
      </figure>
    </div>
  </div>
</div>
```

```css
.gallery-carousel {
  width: 100%;
  height: 520px;
  overflow: hidden;
}
```

Initialize after adding markup to the DOM. Replace image paths with your own
files.

```javascript
import PeekCarousel from 'peek-carousel';
import 'peek-carousel/dist/peek-carousel.css';

const carousel = new PeekCarousel('#gallery-carousel', {
  startIndex: 0, // Default 1: the second slide
  layoutMode: 'stack', // 'stack' | 'radial' | 'classic' | 'fan'
  autoRotate: false,
  enableKeyboard: false, // Default true: shortcuts within the carousel
  enableWheel: false, // Default true: wheel navigation over the track
});

carousel.next();
// Call carousel.destroy() when unmounting
```

This example starts at the first slide, prioritizes page scrolling and disables
carousel shortcuts. Generated buttons remain keyboard-operable. See the
[configuration options](./docs/en/reference.md#configuration-options) for
defaults and shortcut settings.

Keep one active instance per container. `destroy()` clears events and timers but
does not immediately restore generated controls, classes or image attributes.
Reinitializing the same host after destruction restores the previous generated
state before applying new options. Original slide nodes and their listeners are
preserved. See the
[full options, API, accessibility notes, and troubleshooting](./docs/en/reference.md).

[TypeScript, frameworks and other server languages](./docs/integrations.md)

The browser support target is **iOS/iPadOS Safari 15.0 and later**. Builds and
compatibility fallbacks target that floor; automated WebKit checks do not
replace iOS 15 physical-device verification, which has not yet been performed.

## Styling

Load application styles after the library CSS and set variables on the
container. Changes apply without JavaScript reinitialization.

```css
.gallery-carousel {
  --peek-carousel-card-radius: 24px;
  --peek-carousel-button-background: #ffffff;
  --peek-carousel-indicator-active-color: #2563eb;
}
```

[CSS variables and live updates](./docs/en/reference.md#multiple-carousels-and-styling)
·
[Custom theme example](https://lledellebell.github.io/peek-carousel/examples/custom-theme.html)

## Upgrading from earlier versions

See the [upgrade guide](./CHANGELOG.md#upgrading-to-200) for package entry
points, input handling, lifecycle checks and the 2.0.0 terms. The npm package
and preview are deployed separately, so the latest preview design may differ
from the installed version.

## Support and license

- [Report a bug](https://github.com/lledellebell/peek-carousel-docs/issues)
- [Questions and ideas](https://github.com/lledellebell/peek-carousel-docs/discussions)
- [Security reporting](./SECURITY.md)
- [Copyright and permitted reuse](./COPYRIGHT.md) ·
  [Application-use terms](./LICENSE)
- [Legacy MIT material](./LICENSE-MIT) ·
  [Third-party notices](./THIRD_PARTY_NOTICES.md)
