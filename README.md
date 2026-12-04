# PeekCarousel

**Stack · Radial · Classic · Fan shape** 네 가지 레이아웃을 제공하는 카드
캐러셀입니다. 이전·다음 카드를 엿보는 갤러리를 바닐라 JavaScript와 CSS로
구성하세요. TypeScript 타입과 CSS 변수를 제공하며, 같은 API로 레이아웃을 바꿀 수
있습니다.

[![npm version](https://img.shields.io/npm/v/peek-carousel.svg?color=2458e8)](https://www.npmjs.com/package/peek-carousel)
[![TypeScript types](https://img.shields.io/npm/types/peek-carousel.svg?color=2458e8)](./docs/integrations.md)
[![license](https://badgen.net/badge/license/Application%20use/blue)](./LICENSE)
[![npm downloads over the last 30 days](https://img.shields.io/npm/dm/peek-carousel.svg?label=downloads%2F30d&color=2458e8)](https://www.npmjs.com/package/peek-carousel)
[![npm cumulative downloads through 2026-12-01](https://img.shields.io/badge/downloads%20to%202026--12--01-1,534-2458e8)](https://api.npmjs.org/downloads/point/2025-11-10:2026-12-01/peek-carousel)

[English](./README.en.md) ·
[데모](https://lledellebell.github.io/peek-carousel/examples/example-built.ko.html)
· [빠른 시작](#빠른-시작) · [API](./docs/ko/reference.md#api와-생명주기) ·
[릴리스](https://github.com/lledellebell/peek-carousel-docs/releases/latest)

[![PeekCarousel 미리보기: 카드 캐러셀과 레이아웃 컨트롤](https://lledellebell.github.io/peek-carousel/public/assets/share_image.png)](https://lledellebell.github.io/peek-carousel/examples/example-built.ko.html)

**먼저 체험하기:**
[실시간 데모](https://lledellebell.github.io/peek-carousel/examples/example-built.ko.html)에서
네 레이아웃을 비교하거나, 아래 실행 예제로 바로 시작하세요.

- **Stack · Radial · Classic · Fan shape** 레이아웃, 터치·드래그·키보드 이동,
  자동 회전
- CSS 변수로 인스턴스별 테마 변경, ARIA 상태와 포커스 스타일
- 런타임 의존성 없음, ESM·CommonJS·브라우저 UMD·TypeScript 지원

미리보기는 영어·일본어·한국어를 지원합니다. 화면 상단에서 언어를 바꿀 수
있습니다.

## 설치

```shell
npm install peek-carousel@latest
```

신규 설치에는 npm의 최신 공개 버전(`latest` 태그)을 권장합니다. 기존 프로젝트는
[릴리스 안내](https://github.com/lledellebell/peek-carousel-docs/releases)를
확인하고 호환성을 검증한 뒤 업데이트하세요. 배포에는 검증한 버전의 lockfile을
유지하세요.

**상용 앱·웹사이트 사용과 맞춤 수정이 가능합니다.** 앱 소스 공개나 화면의 로고
표시는 요구하지 않습니다. 배포 시 필요한 저작권·라이선스·출처 고지는 유지하세요.
새 조건이 적용되는 자료를 라이브러리나 템플릿 자체로 독립 재배포할 때는 서면
허가가 필요하며, 기존 MIT 권한은 유지됩니다. 오픈소스 라이선스가 아닌
[앱 이용 조건](./LICENSE)과 [저작권 안내](./COPYRIGHT.md)를 확인하세요.

## 바로 실행하기

| 환경       | 실행 예제                                                                                                    | 확인할 내용                      |
| ---------- | ------------------------------------------------------------------------------------------------------------ | -------------------------------- |
| Vanilla JS | [제품 카드 갤러리](https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/vanilla)   | HTML·CSS·초기화·해제             |
| TypeScript | [Fan 카드 컬렉션](https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/typescript) | 옵션 타입·DOM 검사               |
| React      | [포트폴리오 갤러리](https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/react)    | ref·effect·Strict Mode·재마운트  |
| Next.js    | [App Router 갤러리](https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/next)     | Client Component·서버 렌더링·CSS |

[실행 명령과 검증 범위](./docs/integrations.md#runnable-starters)를 참조하세요.
각 예제는 이미지·웹폰트·분석 서버 없이 실행하며, npm 패키지를 사용하는 앱입니다.
별도 프레임워크 래퍼 패키지가 필요하지 않습니다.

## 레이아웃 선택

| 레이아웃  | 옵션 값     | 표현과 활용 예시                                           |
| --------- | ----------- | ---------------------------------------------------------- |
| Stack     | `'stack'`   | 중앙 카드에 집중하고 양옆 카드를 겹쳐 보여주는 대표 이미지 |
| Radial    | `'radial'`  | 원형으로 배치한 카드가 회전하는 시각적 쇼케이스            |
| Classic   | `'classic'` | 가로로 나란히 이동하는 일반 이미지 갤러리                  |
| Fan shape | `'fan'`     | 최대 5장을 부채꼴로 펼쳐 보여주는 카드 컬렉션              |

모든 레이아웃은 순환 이동과 같은 공개 API를 사용합니다. 미리보기에서 같은
콘텐츠로 비교한 뒤 선택하세요.

## 빠른 시작

트랙 안에 아이템을 넣고 컨테이너 높이를 지정하세요. 아래 코드는 CSS import를
지원하는 번들러 환경을 기준으로 합니다.

### 1. HTML

이미지 경로와 대체 텍스트를 콘텐츠에 맞게 바꾸세요.

```html
<div
  id="gallery-carousel"
  class="peek-carousel gallery-carousel"
  role="region"
  aria-label="풍경 사진"
>
  <div class="peek-carousel__track">
    <div class="peek-carousel__item">
      <figure class="peek-carousel__figure">
        <img
          class="peek-carousel__image"
          src="lake.jpg"
          alt="산과 호수"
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
          alt="해 질 무렵 바다"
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
          alt="숲길"
          width="650"
          height="490"
        />
      </figure>
    </div>
  </div>
</div>
```

### 2. CSS

컨테이너 높이를 지정하세요.

```css
.gallery-carousel {
  width: 100%;
  height: 520px;
  overflow: hidden;
}
```

### 3. JavaScript

마크업이 DOM에 추가된 뒤 초기화합니다.

```javascript
import PeekCarousel from 'peek-carousel';
import 'peek-carousel/dist/peek-carousel.css';

const carousel = new PeekCarousel('#gallery-carousel', {
  startIndex: 0, // 기본값 1: 두 번째 슬라이드
  layoutMode: 'stack', // 'stack' | 'radial' | 'classic' | 'fan'
  autoRotate: false,
  enableKeyboard: false, // 기본값 true: 캐러셀 내부 단축키
  enableWheel: false, // 기본값 true: 트랙 위 휠 이동
});

carousel.next();
// 화면에서 제거할 때 carousel.destroy() 호출
```

이 예제는 첫 슬라이드부터 시작하고 페이지 스크롤을 우선하며, 캐러셀 단축키를
끕니다. 생성된 버튼은 키보드로 조작할 수 있습니다. 기본값과 단축키 설정은
[설정 옵션](./docs/ko/reference.md#설정-옵션)을 참조하세요.

### 적용 전 확인

- **높이**: 컨테이너에 높이가 있어야 슬라이드를 표시할 수 있습니다.
- **초기화**: DOM이 준비된 뒤 컨테이너마다 활성 인스턴스를 하나만 생성하세요.
- **해제**: DOM 제거·교체 전에 `destroy()`를 호출하세요. 생성한 DOM 변경은 즉시
  복원하지 않으며 같은 요소를 재초기화할 때 이전 생성 상태를 복원합니다.

[전체 옵션·API·접근성·문제 해결](./docs/ko/reference.md) ·
[TypeScript·프레임워크·다른 서버 언어 연동](./docs/integrations.md)

## 브라우저 지원

지원 목표는 **iOS/iPadOS Safari 15.0 이상**입니다. iOS 15 실기기 검증은 아직
수행하지 않았으며, 자동 WebKit 검사가 이를 대신하지 않습니다.

## 스타일 변경

라이브러리 CSS 다음에 앱 스타일을 로드하고 컨테이너에 변수를 지정하세요.
JavaScript 재초기화 없이 반영됩니다.

```css
.gallery-carousel {
  --peek-carousel-card-radius: 24px;
  --peek-carousel-button-background: #ffffff;
  --peek-carousel-indicator-active-color: #2563eb;
}
```

[CSS 변수와 실시간 변경 방법](./docs/ko/reference.md#여러-캐러셀과-스타일-변경)
·
[커스텀 테마 예제](https://lledellebell.github.io/peek-carousel/examples/custom-theme.ko.html)

## 이전 버전에서 전환

기존 사용자는 [버전 전환 안내](./CHANGELOG.md#upgrading-to-200)에서 공개
진입점·입력 처리·생명주기 확인 항목과 2.0.0의 이용 조건을 확인하세요. npm
패키지와 미리보기는 별도로 배포하므로 최신 미리보기의 디자인이 설치한 버전과
다를 수 있습니다.

## 지원·라이선스

- [버그 제보](https://github.com/lledellebell/peek-carousel-docs/issues)
- [질문·기능 제안](https://github.com/lledellebell/peek-carousel-docs/discussions)
- [보안 취약점 제보](./SECURITY.md)
- [저작권·이용 조건](./COPYRIGHT.md) · [앱 이용 조건](./LICENSE)
- [기존 MIT 자료](./LICENSE-MIT) · [제3자 자료 안내](./THIRD_PARTY_NOTICES.md)

이 저장소는 사용 문서·변경 안내·사용자 지원을 제공합니다. 라이브러리는 npm에서
설치하세요.

## 문서 통계

[![README views](https://hits.sh/github.com/lledellebell/peek-carousel-docs.svg?label=README%20views&color=2458e8)](https://hits.sh/github.com/lledellebell/peek-carousel-docs/)

방문 수는 배지 요청 수이며 고유 방문자 수가 아닙니다. 이미지 캐시의 영향을 받을
수 있습니다.
