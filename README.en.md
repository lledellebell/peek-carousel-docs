# PeekCarousel

**Stack · Radial · Classic · Fan shape** card carousels with one JavaScript API.
Keep neighboring cards in view, customize with CSS, and integrate using the
included TypeScript types.

[![npm version](https://img.shields.io/npm/v/peek-carousel.svg?color=2458e8)](https://www.npmjs.com/package/peek-carousel)
[![TypeScript types](https://img.shields.io/npm/types/peek-carousel.svg?color=2458e8)](./docs/integrations.md)
[![license](https://badgen.net/badge/license/Application%20use/blue)](./LICENSE)

[한국어](./README.md) · [日本語](./README.ja.md) ·
[Demo](https://lledellebell.github.io/peek-carousel/examples/example-built.html)
· [Quick start](#quick-start) · [API](./docs/en/reference.md#api-and-lifecycle)
· [Releases](https://github.com/lledellebell/peek-carousel-docs/releases/latest)

[![PeekCarousel playground with a card gallery and layout controls](https://lledellebell.github.io/peek-carousel/public/assets/share_image.png)](https://lledellebell.github.io/peek-carousel/examples/example-built.html)

Compare the four layouts in the demo.

- **Controls**: touch, drag and keyboard navigation, plus auto-rotation.
- **Customization**: CSS themes and included TypeScript types.
- **Dependencies**: no runtime dependencies.

<a id="installation"></a>

## ✓ Installation

```shell
npm install peek-carousel@latest
```

<a id="quick-start"></a>

## ✓ Quick start

Place items inside a track and set a container height. The example assumes a
bundler that supports CSS imports.

### 1. HTML

This example uses text cards; no image files are needed.

```html
<div
  id="gallery-carousel"
  class="peek-carousel gallery-carousel"
  role="region"
  aria-label="Card gallery"
>
  <div class="peek-carousel__track">
    <div class="peek-carousel__item">
      <div class="peek-carousel__figure">First card</div>
    </div>
    <div class="peek-carousel__item">
      <div class="peek-carousel__figure">Second card</div>
    </div>
    <div class="peek-carousel__item">
      <div class="peek-carousel__figure">Third card</div>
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

.gallery-carousel .peek-carousel__figure {
  display: grid;
  place-items: center;
  background: #eef2ff;
  color: #172554;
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

// Call carousel.destroy() when unmounting
```

This example starts at the first slide, prioritizes page scrolling and disables
carousel shortcuts. Generated buttons remain keyboard-operable. See the
[configuration options](./docs/en/reference.md#configuration-options) for
defaults and shortcut settings.

### Integration checklist

- **Height**: give the container a height so slides can be displayed.
- **Initialization**: wait for the DOM and create one active instance per host.
- **Cleanup**: call `destroy()` before removing or replacing the host. It cleans
  up event listeners, timers and other resources, but leaves generated buttons
  and modified DOM attributes in place. Reinitializing the same host clears the
  previous instance's DOM changes before setting up the new instance.

[Full options, API, accessibility and troubleshooting](./docs/en/reference.md) ·
[TypeScript, frameworks and server languages](./docs/integrations.md)

<a id="choose-a-layout"></a>

## ✓ Choose a layout

| Layout    | Option value | Presentation and example use                             |
| --------- | ------------ | -------------------------------------------------------- |
| Stack     | `'stack'`    | Overlapping neighbors around a focused featured image    |
| Radial    | `'radial'`   | Cards rotating around a circle for a visual showcase     |
| Classic   | `'classic'`  | Side-by-side horizontal slides for an image gallery      |
| Fan shape | `'fan'`      | Up to five cards spread into a fan for a card collection |

All layouts wrap around and share the public API. Compare them with the same
content in the preview before choosing.

<a id="styling"></a>

## ✓ Styling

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

<a id="runnable-examples"></a>

## ✓ Runnable examples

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

<a id="browser-support"></a>

## ✓ Browser support

The support target is **iOS/iPadOS Safari 15.0 and later**. Physical-device
verification on iOS 15 has not yet been performed; automated WebKit checks do
not replace it.

<a id="upgrading-from-earlier-versions"></a>

## ✓ Upgrading from earlier versions

See the [upgrade guide](./CHANGELOG.md#upgrading-to-200) for package entry
points, input handling, lifecycle checks and the 2.0.0 terms. The npm package
and preview are deployed separately, so the latest preview design may differ
from the installed version.

<a id="support-and-license"></a>

## ✓ Support and license

**Use and customize it in commercial applications and websites.** Publishing
application source or showing an interface logo is not required. Keep the
required copyright, license and origin notices when distributing assets.
Standalone redistribution of newly covered library or template material requires
written permission; existing MIT rights remain. Review the
[application-use terms](./LICENSE) and [copyright guidance](./COPYRIGHT.md).
This is not an open-source license.

- [Report a bug](https://github.com/lledellebell/peek-carousel-docs/issues)
- [Questions and ideas](https://github.com/lledellebell/peek-carousel-docs/discussions)
- [Security reporting](https://github.com/lledellebell/peek-carousel-docs/blob/main/SECURITY.md)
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
