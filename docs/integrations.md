# Use PeekCarousel across projects

PeekCarousel runs in the browser. TypeScript projects can use the included
option and instance types; projects written in another server language can serve
the same browser JavaScript and CSS. This does not provide native Python, Go,
Ruby, PHP, Java or .NET APIs.

## Checked entry points

| Project setup                       | Integration                                | Verification                                                |
| ----------------------------------- | ------------------------------------------ | ----------------------------------------------------------- |
| TypeScript with NodeNext resolution | Default ESM import or CommonJS constructor | Strict ESM and CJS consumer fixtures                        |
| TypeScript with Bundler resolution  | Default import and named option type       | Strict Bundler consumer fixture                             |
| JavaScript with `checkJs`           | Default import and JSDoc option type       | Checked JavaScript consumer fixture                         |
| Browser without a bundler           | CSS link and UMD script                    | Built UMD constructor and browser demo                      |
| Server-rendered templates           | Serve the browser assets with the page     | Same browser integration; no server-side carousel execution |

Build and install the local package using the
[installation instructions](../README.en.md#installation). No additional
`@types` package or runtime dependency is needed.

## TypeScript and JavaScript

```typescript
import PeekCarousel, {type PeekCarouselOptions} from 'peek-carousel';
import 'peek-carousel/dist/peek-carousel.css';

const options = {
  layoutMode: 'fan',
  startIndex: 0,
  enableKeyboard: false,
} satisfies PeekCarouselOptions;

const host = document.querySelector<HTMLElement>('.gallery-carousel');
if (!host) {
  throw new Error('Gallery markup is missing');
}
const carousel = new PeekCarousel(host, options);

carousel.next();
```

Call `carousel.destroy()` before removing or replacing the host element.

Plain JavaScript uses the same constructor without the type import or
`satisfies` expression. Checked JavaScript can annotate options with
`import('peek-carousel').PeekCarouselOptions` in JSDoc.

The host needs a height, a `.peek-carousel__track` child, and
`.peek-carousel__item` slides. The [quick start](../README.en.md#quick-start)
contains complete markup. A stable element reference avoids duplicate selector
IDs when several component instances are mounted.

## Component lifecycle

Initialize after the framework has mounted the DOM and destroy before removing
it. Keep each instance local to its component. Do not initialize during server
rendering or on every render, and do not let both the framework and carousel
reorder or replace the same slide nodes.

| Framework | Initialize                      | Cleanup                                  |
| --------- | ------------------------------- | ---------------------------------------- |
| React     | `useEffect` with a DOM ref      | Return a function that calls `destroy()` |
| Vue       | `onMounted` with a template ref | `onBeforeUnmount` calls `destroy()`      |
| Svelte    | Synchronous `onMount` callback  | Return a function that calls `destroy()` |

These are lifecycle integration patterns, not separately published framework
components. The repository currently checks the shared JS/TS entry points; it
does not run a full React, Vue or Svelte application matrix. Follow the
installed framework's asset-loading and client/server boundary rules. When
replacing the slide collection, destroy, update the markup, and initialize a
fresh instance.

The patterns follow the official
[React effect documentation](https://react.dev/reference/react/useEffect),
[Vue lifecycle API](https://vuejs.org/api/composition-api-lifecycle.html) and
[Svelte lifecycle documentation](https://svelte.dev/docs/svelte/lifecycle-hooks).

## Python, Go and other server projects

Django, Flask, Go templates, Rails, Laravel, Spring and ASP.NET can serve the
built assets through their existing static-file mechanism. Render the same HTML
track/items and load the following in order, using application-owned URLs:

```html
<link rel="stylesheet" href="/static/peek-carousel/peek-carousel.min.css" />
<script src="/static/peek-carousel/peek-carousel.js" defer></script>
<script src="/static/gallery.js" defer></script>
```

In the separate `gallery.js` file:

```javascript
const host = document.querySelector('.gallery-carousel');
if (host) {
  const carousel = new PeekCarousel(host, {layoutMode: 'fan', startIndex: 0});
  // Call carousel.destroy() before client-side code replaces this host.
}
```

For client-side route changes or partial HTML replacement, call `destroy()` at
the application's removal boundary before creating the next instance.
Application integration is allowed under [LICENSE](../LICENSE). Include the
current license, legacy MIT license and third-party notices with redistributed
assets. Standalone redistribution of new covered library material requires
separate written permission. Example URLs above are placeholders for the
application's static routing, not hosted CDN URLs.

## 한국어 요약

NodeNext·Bundler 방식의 TypeScript와 타입 검사하는 JavaScript를 검증합니다.
React·Vue·Svelte에서는 DOM 마운트 후 초기화하고 제거 시 `destroy()`를
호출합니다. Python·Go 등 서버 프로젝트는 HTML과 정적 JS/CSS를 제공하는 방식으로
연동합니다. 별도의 네이티브 언어 API나 프레임워크 패키지를 제공하는 것은
아닙니다.
