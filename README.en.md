# PeekCarousel

**Stack · Radial · Classic · Fan shape** card carousels with one JavaScript API.
Keep neighboring cards in view, customize with CSS, and integrate using the
included TypeScript types.

[![npm version](https://img.shields.io/npm/v/peek-carousel.svg?color=2458e8)](https://www.npmjs.com/package/peek-carousel)
[![TypeScript types](https://img.shields.io/npm/types/peek-carousel.svg?color=2458e8)](./docs/integrations.md)
[![license](https://badgen.net/badge/license/Application%20use/blue)](./LICENSE)
[![npm downloads over the last 30 days](https://img.shields.io/npm/dm/peek-carousel.svg?label=downloads%2F30d&color=2458e8)](https://www.npmjs.com/package/peek-carousel)
[![npm cumulative downloads through 2026-12-01](https://img.shields.io/badge/downloads%20to%202026--12--01-1,534-2458e8)](https://api.npmjs.org/downloads/point/2025-11-10:2026-12-01/peek-carousel)

[한국어](./README.md) ·
[Demo](https://lledellebell.github.io/peek-carousel/examples/example-built.html)
· [Quick start](#quick-start) · [API](./docs/en/reference.md#api-and-lifecycle)
· [Releases](https://github.com/lledellebell/peek-carousel-docs/releases/latest)

[![PeekCarousel playground with a card gallery and layout controls](https://lledellebell.github.io/peek-carousel/public/assets/share_image.png)](https://lledellebell.github.io/peek-carousel/examples/example-built.html)

**Try it first:** compare four layouts in the
[live playground](https://lledellebell.github.io/peek-carousel/examples/example-built.html),
or start with a runnable example below.

- **Stack · Radial · Classic · Fan shape** layouts, touch/drag/keyboard
  navigation, and auto-rotation
- Per-instance themes through CSS variables, ARIA states, and focus styles
- No runtime dependencies; ESM, CommonJS, browser UMD, and TypeScript support

The preview supports English, Japanese and Korean. Choose a language in its
header.

## Installation

```shell
npm install peek-carousel@latest
```

For new installations, use the current published version under npm's `latest`
tag. For existing projects, review the
[release notes](https://github.com/lledellebell/peek-carousel-docs/releases) and
verify compatibility before updating. Keep the lockfile for the tested version
when deploying your application.

**Use and customize it in commercial applications and websites.** Publishing
application source or showing an interface logo is not required. Keep the
required copyright, license and origin notices when distributing assets.
Standalone redistribution of newly covered library or template material requires
written permission; existing MIT rights remain. Review the
[application-use terms](./LICENSE) and [copyright guidance](./COPYRIGHT.md).
This is not an open-source license.

## Runnable examples

| Environment | Starter                                                                                                          | What it demonstrates                        |
| ----------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Vanilla JS  | [Product card gallery](https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/vanilla)   | HTML, CSS, initialization and teardown      |
| TypeScript  | [Fan card collection](https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/typescript) | Typed options and DOM checks                |
| React       | [Portfolio gallery](https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/react)        | Refs, effects, Strict Mode and remounting   |
| Next.js     | [App Router gallery](https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/next)        | Client Components, server rendering and CSS |

See
[run commands and verification scope](./docs/integrations.md#runnable-starters).
These applications use the npm package without external images, web fonts or
analytics. No separately published framework wrapper is required.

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

### 1. HTML

Replace image paths and alternative text with your own content.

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

### 2. CSS

Set a height on the container.

```css
.gallery-carousel {
  width: 100%;
  height: 520px;
  overflow: hidden;
}
```

### 3. JavaScript

Initialize after adding markup to the DOM.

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

### Integration checklist

- **Height**: give the container a height so slides can be displayed.
- **Initialization**: wait for the DOM and create one active instance per host.
- **Cleanup**: call `destroy()` before removing or replacing the host. Generated
  DOM changes are restored when the same host is reinitialized, not immediately
  on destruction.

[Full options, API, accessibility and troubleshooting](./docs/en/reference.md) ·
[TypeScript, frameworks and server languages](./docs/integrations.md)

## Browser support

The support target is **iOS/iPadOS Safari 15.0 and later**. Physical-device
verification on iOS 15 has not yet been performed; automated WebKit checks do
not replace it.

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

This repository provides documentation, change notes and support. Install the
library from npm.

## Documentation statistics

[![README views](https://hits.sh/github.com/lledellebell/peek-carousel-docs.svg?label=README%20views&color=2458e8)](https://hits.sh/github.com/lledellebell/peek-carousel-docs/)

Views count badge requests, not unique visitors, and may be affected by image
caching.
