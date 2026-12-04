# 프로젝트별 연동 · Integrations

[한국어](#한국어-연동-안내) · [English](#use-peekcarousel-across-projects)

## 한국어 연동 안내

PeekCarousel은 브라우저에서 실행합니다. TypeScript 타입 선언을 포함하며,
Python·Go·Ruby·PHP·Java·.NET 서버 프로젝트는 같은 JS·CSS를 정적 파일로 제공해
연동합니다. 해당 서버 언어의 네이티브 API를 제공하는 것은 아닙니다.

### 설치와 실행 환경

[설치 안내](../README.md#설치)에 따라 `npm install peek-carousel`로 설치하세요.
배포용 JS·CSS와 타입 선언이 포함되어 있어 라이브러리 소스를 따로 빌드하거나
`@types` 패키지를 설치할 필요가 없습니다. 앱의 번들러·정적 파일 처리 절차는
그대로 사용하세요. 생성자는 브라우저 DOM이 준비된 뒤 호출해야 합니다.

| 환경                 | 불러오는 방법                        |
| -------------------- | ------------------------------------ |
| TypeScript NodeNext  | ESM 기본 import 또는 CommonJS 생성자 |
| TypeScript Bundler   | 기본 import와 옵션 타입              |
| JavaScript `checkJs` | 기본 import와 JSDoc 옵션 타입        |
| 번들러 없는 브라우저 | CSS link와 UMD script                |
| 서버 템플릿          | HTML과 브라우저용 정적 파일 제공     |

### TypeScript와 JavaScript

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

호스트 높이와 트랙·슬라이드 마크업은 [빠른 시작](../README.md#빠른-시작)을
참조하세요. 여러 인스턴스에는 고유한 ID 또는 각각의 DOM 참조를 사용합니다. 일반
JavaScript에서는 위 코드의 타입 import와 `satisfies`를 빼고 사용하세요.
`checkJs` 환경에서는 JSDoc에 `import('peek-carousel').PeekCarouselOptions`로
옵션 타입을 지정할 수 있습니다.

### 프레임워크 생명주기

| 환경   | 초기화 시점                       | 정리 시점                          |
| ------ | --------------------------------- | ---------------------------------- |
| React  | DOM ref를 사용하는 `useEffect`    | 반환하는 정리 함수에서 `destroy()` |
| Vue    | template ref가 준비된 `onMounted` | `onBeforeUnmount`에서 `destroy()`  |
| Svelte | 동기 `onMount` 콜백               | 반환하는 정리 함수에서 `destroy()` |

인스턴스는 컴포넌트별로 보관하고 DOM 제거·교체 전에 정리하세요. 서버 렌더링
도중이나 렌더마다 초기화하지 마세요. 프레임워크와 캐러셀이 같은 슬라이드 노드를
동시에 재배열·교체하지 않도록 하세요. 슬라이드 목록을 바꿀 때는 먼저 해제하고
마크업을 갱신한 다음 새 인스턴스를 만듭니다.

별도의 React·Vue·Svelte 래퍼 패키지는 제공하지 않습니다. React·Next.js는 아래
[실행 예제](#runnable-starters)로 확인할 수 있습니다. Vue·Svelte 앱 전체 검증은
수행하지 않았습니다. 설치한 프레임워크의 CSS 로딩 및 클라이언트·서버 경계 규칙도
확인하세요.

### Python·Go 등 서버 프로젝트

설치한 패키지의 `dist/peek-carousel.min.css`와 `dist/peek-carousel.js`를 앱의
정적 파일 경로로 복사·제공하세요. 다음은 앱에서 직접 정하는 URL 예시이며,
호스팅된 CDN 주소가 아닙니다. 스크립트는 표시한 순서대로 불러옵니다.

```html
<link rel="stylesheet" href="/static/peek-carousel/peek-carousel.min.css" />
<script src="/static/peek-carousel/peek-carousel.js" defer></script>
<script src="/static/gallery.js" defer></script>
```

별도의 `gallery.js` 파일에서 초기화합니다.

```javascript
const host = document.querySelector('.gallery-carousel');
if (host) {
  const carousel = new PeekCarousel(host, {layoutMode: 'fan', startIndex: 0});
  // 클라이언트 코드가 호스트를 교체하기 전에 carousel.destroy()를 호출하세요.
}
```

Django·Flask·Go templates·Rails·Laravel·Spring·ASP.NET 등에서 같은 방식을 사용할
수 있습니다. 클라이언트 라우팅이나 부분 HTML 교체 전에는 기존 인스턴스의
`destroy()`를 호출하세요. 재배포하는 자산에는 `LICENSE`·`LICENSE-MIT`·
`THIRD_PARTY_NOTICES.md`를 포함하세요. 앱 통합과 라이브러리 자체의 독립 재배포
조건은 [이용 조건](../LICENSE)과 [저작권 안내](../COPYRIGHT.md)를 확인하세요.

## Use PeekCarousel across projects

PeekCarousel runs in the browser. TypeScript projects can use the included
option and instance types; projects written in another server language can serve
the same browser JavaScript and CSS. This does not provide native Python, Go,
Ruby, PHP, Java or .NET APIs.

### Checked entry points

| Project setup                       | Integration                                |
| ----------------------------------- | ------------------------------------------ |
| TypeScript with NodeNext resolution | Default ESM import or CommonJS constructor |
| TypeScript with Bundler resolution  | Default import and named option type       |
| JavaScript with `checkJs`           | Default import and JSDoc option type       |
| Browser without a bundler           | CSS link and UMD script                    |
| Server-rendered templates           | Serve the browser assets with the page     |

Install the published npm package using the
[installation instructions](../README.en.md#installation). No additional
`@types` package or runtime dependency is needed.

### TypeScript and JavaScript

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

### Component lifecycle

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
components. Runnable React and Next.js applications are provided
[below](#runnable-starters). Full Vue and Svelte applications have not been
verified. Follow the installed framework's asset-loading and client/server
boundary rules. When replacing the slide collection, destroy, update the markup,
and initialize a fresh instance.

The patterns follow the official
[React effect documentation](https://react.dev/reference/react/useEffect),
[Vue lifecycle API](https://vuejs.org/api/composition-api-lifecycle.html) and
[Svelte lifecycle documentation](https://svelte.dev/docs/svelte/lifecycle-hooks).

### Python, Go and other server projects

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

<a id="runnable-starters"></a>

## 실행 가능한 앱 · Runnable starter applications

한국어: 공개 문서 저장소의 예제 폴더를 내려받아 실행하세요. Node 버전은 각
도구의 요구 조건을 충족해야 하며, 검증 환경은 Node 26.13.1입니다. 아래 명령의
`react`를 `vanilla`, `typescript`, `next`로 바꾸어 같은 순서로 실행할 수
있습니다.

English: download the examples from the public documentation repository. Use a
Node version supported by the selected tools; verification uses Node 26.13.1.
Replace `react` with `vanilla`, `typescript` or `next` in these commands:

```shell
git clone https://github.com/lledellebell/peek-carousel-docs.git
cd peek-carousel-docs/examples/starters/react
npm install
npm run dev
```

프로덕션 빌드 · Production build:

```shell
npm run build
```

Vite 예제는 `dist/`, Next.js 정적 내보내기는 `out/`에 생성됩니다. Next.js는
`next start` 대신 정적 호스팅으로 `out/`을 제공하세요. 예제의 `preview` 명령은
Vite 앱에만 제공됩니다. 각 예제는 PeekCarousel 2.0.4과 도구 버전을 고정합니다.
설치 후 생성한 lockfile을 앱과 함께 보관하고, 의존성 업데이트 때 다시
검증하세요.

Vite apps build into `dist/`; the Next.js static export builds into `out/`.
Serve `out/` with a static host rather than `next start`. Only Vite apps expose
a `preview` command. Starters pin PeekCarousel 2.0.4 and tool versions. Keep the
lockfile generated by installation and recheck when upgrading dependencies.

### 시작 파일 · Entry files

| Starter                  | Entry                                | Layout / use case     |
| ------------------------ | ------------------------------------ | --------------------- |
| [Vanilla JS][vanilla]    | `index.html` + `main.js`             | Stack / product cards |
| [TypeScript][typescript] | `index.html` + `main.ts`             | Fan / card collection |
| [React][react]           | `main.tsx` + `gallery.tsx`           | Classic / portfolio   |
| [Next.js][next]          | `app/layout.tsx` + `app/gallery.tsx` | Classic / App Router  |

[vanilla]:
  https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/vanilla
[typescript]:
  https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/typescript
[react]:
  https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/react
[next]:
  https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/next

React는 호스트별 ref와 effect 정리 함수를 사용합니다. 슬라이드 콘텐츠는 인스턴스
생존 중 고정하며, Hide/Show로 컴포넌트를 제거·재생성합니다. Next.js는
`'use client'` 경계를 갤러리에만 두고, 전역 CSS는 `app/layout.tsx`에서
불러옵니다. 서버 렌더링이나 render 함수 안에서 생성자를 호출하지 않습니다.

React uses one host ref and effect cleanup per instance. Content stays fixed
while the instance is alive; Hide/Show unmounts and remounts the gallery.
Next.js keeps the `'use client'` boundary in the gallery and imports global CSS
from `app/layout.tsx`. The constructor is never called during server rendering
or inside a render function.

### 검증 범위 · Verification scope

검사는 실제 패키지를 각 앱에 설치해 타입 검사와 프로덕션 빌드를 수행하고,
Chromium·WebKit에서 이동과 세 번의 해제·재생성을 확인합니다. React 개발 모드는
Strict Mode를 켜며, 프로덕션 검사는 개발 전용 effect 재실행 검증과 구분합니다.
프레임워크 전체의 iOS 15 지원이나 실기기 검증·완전한 WCAG 적합성을 보장하지
않습니다. Vite 빌드 목표는 Safari 15이며, Next.js 자체의 브라우저 지원은 별도로
확인하세요. 별도의 이미지·폰트·분석 서버에 요청하지 않습니다.

Checks install the actual package into each app, run type checks and production
builds, and exercise navigation plus three teardown/remount cycles in Chromium
and WebKit. React development enables Strict Mode; production tests do not prove
development-only effect replay. These checks do not certify complete WCAG
conformance or physical iOS 15/framework support. Vite targets Safari 15; check
Next.js browser requirements separately. No external image, font or analytics
requests are needed.

앱 배포 시 필요한 라이선스·출처 고지는 [LICENSE](../LICENSE)와
[COPYRIGHT.md](../COPYRIGHT.md)를 따르세요. 예제는 라이브러리 래퍼를 독립
발행하기 위한 패키지가 아니며, 실수로 npm에 발행하지 않도록 `private: true`로
설정합니다.

For application distribution, retain the notices required by
[LICENSE](../LICENSE) and [COPYRIGHT.md](../COPYRIGHT.md). These are application
starters, not packages for publishing standalone wrappers; `private: true`
prevents accidental npm publication.
