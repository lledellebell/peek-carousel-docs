# PeekCarousel

**Stack · Radial · Classic · Fan shape** 네 가지 레이아웃을 제공하는 카드
캐러셀입니다. 이전·다음 카드가 살짝 보이는 갤러리를 바닐라 JavaScript와 CSS로
구현해 보세요. TypeScript 타입과 CSS 변수를 제공하며, 같은 API로 네 가지
레이아웃을 사용할 수 있습니다.

[![npm version](https://img.shields.io/npm/v/peek-carousel.svg?color=2458e8)](https://www.npmjs.com/package/peek-carousel)
[![TypeScript types](https://img.shields.io/npm/types/peek-carousel.svg?color=2458e8)](./docs/integrations.md)
[![license](https://badgen.net/badge/license/Application%20use/blue)](./LICENSE)

[English](./README.en.md) · [日本語](./README.ja.md) ·
[데모](https://lledellebell.github.io/peek-carousel/examples/example-built.ko.html)
· [빠른 시작](#빠른-시작) · [API](./docs/ko/reference.md#api와-생명주기) ·
[릴리스](https://github.com/lledellebell/peek-carousel-docs/releases/latest)

[![PeekCarousel 미리보기: 카드 캐러셀과 레이아웃 컨트롤](https://lledellebell.github.io/peek-carousel/public/assets/share_image.png)](https://lledellebell.github.io/peek-carousel/examples/example-built.ko.html)

데모에서 네 가지 레이아웃을 직접 비교해 보세요.

- **조작**: 터치·드래그·키보드 이동과 자동 회전 지원
- **맞춤 설정**: CSS 테마와 TypeScript 타입 제공
- **의존성**: 런타임 의존성 없음

<a id="설치"></a>

## ✓ 설치

```shell
npm install peek-carousel@latest
```

<a id="빠른-시작"></a>

## ✓ 빠른 시작

트랙 안에 아이템을 넣고 컨테이너 높이를 지정하세요. 아래 코드는 CSS import를
지원하는 번들러 환경을 기준으로 합니다.

### 1. HTML

별도의 이미지 파일 없이 텍스트 카드만으로 구성한 기본 예제입니다.

```html
<div
  id="gallery-carousel"
  class="peek-carousel gallery-carousel"
  role="region"
  aria-label="카드 갤러리"
>
  <div class="peek-carousel__track">
    <div class="peek-carousel__item">
      <div class="peek-carousel__figure">첫 번째 카드</div>
    </div>
    <div class="peek-carousel__item">
      <div class="peek-carousel__figure">두 번째 카드</div>
    </div>
    <div class="peek-carousel__item">
      <div class="peek-carousel__figure">세 번째 카드</div>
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

.gallery-carousel .peek-carousel__figure {
  display: grid;
  place-items: center;
  background: #eef2ff;
  color: #172554;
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

// 화면에서 제거할 때 carousel.destroy() 호출
```

이 예제는 첫 슬라이드부터 시작하고 페이지 스크롤을 우선하며, 캐러셀 내부
단축키를 비활성화합니다. 생성된 버튼은 키보드로 조작할 수 있습니다. 기본값과
단축키 설정은 [설정 옵션](./docs/ko/reference.md#설정-옵션)을 참조하세요.

### 적용 전 확인

- **높이**: 컨테이너에 높이가 있어야 슬라이드를 표시할 수 있습니다.
- **초기화**: DOM이 준비된 뒤 컨테이너마다 활성 인스턴스를 하나만 생성하세요.
- **해제**: DOM을 제거하거나 교체하기 전에 `destroy()`를 호출하세요. 이벤트
  리스너와 타이머 등을 정리하지만, 생성된 버튼과 변경된 DOM 속성은 남습니다.
  같은 컨테이너를 다시 초기화하면 이전 인스턴스가 만든 DOM 변경을 정리한 뒤 새
  인스턴스를 구성합니다.

[전체 옵션·API·접근성·문제 해결](./docs/ko/reference.md) ·
[TypeScript·프레임워크·다른 서버 언어 연동](./docs/integrations.md)

<a id="레이아웃-선택"></a>

## ✓ 레이아웃 선택

| 레이아웃  | 옵션 값     | 표현과 활용 예시                                           |
| --------- | ----------- | ---------------------------------------------------------- |
| Stack     | `'stack'`   | 중앙 카드에 집중하고 양옆 카드를 겹쳐 보여주는 대표 이미지 |
| Radial    | `'radial'`  | 원형으로 배치한 카드가 회전하는 시각적 쇼케이스            |
| Classic   | `'classic'` | 가로로 나란히 이동하는 일반 이미지 갤러리                  |
| Fan shape | `'fan'`     | 최대 5장을 부채꼴로 펼쳐 보여주는 카드 컬렉션              |

모든 레이아웃은 순환 이동을 지원하며, 같은 API를 사용합니다. 미리보기에서 같은
콘텐츠로 비교한 뒤 선택하세요.

<a id="스타일-변경"></a>

## ✓ 스타일 변경

라이브러리 CSS를 불러온 뒤, 프로젝트 CSS에서 컨테이너의 CSS 변수를 재정의하세요.
JavaScript를 다시 초기화하지 않아도 반영됩니다.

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

<a id="바로-실행하기"></a>

## ✓ 바로 실행하기

| 환경       | 실행 예제                                                                                                    | 확인할 내용                      |
| ---------- | ------------------------------------------------------------------------------------------------------------ | -------------------------------- |
| Vanilla JS | [제품 카드 갤러리](https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/vanilla)   | HTML·CSS·초기화·해제             |
| TypeScript | [Fan 카드 컬렉션](https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/typescript) | 옵션 타입·DOM 검사               |
| React      | [포트폴리오 갤러리](https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/react)    | ref·effect·Strict Mode·재마운트  |
| Next.js    | [App Router 갤러리](https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/next)     | Client Component·서버 렌더링·CSS |

[실행 명령과 검증 범위](./docs/integrations.md#runnable-starters)를 참조하세요.
각 예제는 npm 패키지를 직접 불러와 사용하며, 외부 이미지·웹폰트·분석 도구 없이
실행할 수 있습니다. 별도의 프레임워크 래퍼 패키지는 필요하지 않습니다.

<a id="브라우저-지원"></a>

## ✓ 브라우저 지원

지원 목표는 **iOS/iPadOS Safari 15.0 이상**입니다. iOS 15 실기기 테스트는 아직
진행하지 않았습니다. WebKit 자동화 테스트와 별도로 실제 기기에서 확인이
필요합니다.

<a id="이전-버전에서-전환"></a>

## ✓ 이전 버전에서 전환

기존 사용자는 [버전 전환 안내](./CHANGELOG.md#upgrading-to-200)에서 패키지를
불러오는 경로, 입력 처리, 초기화·해제 시 확인할 사항과 2.0.0의 이용 조건을
확인하세요. npm 패키지와 미리보기 데모는 별도로 배포하므로, 최신 미리보기의
디자인이 설치한 패키지 버전과 다를 수 있습니다.

<a id="지원라이선스"></a>

## ✓ 지원·라이선스

**상용 앱·웹사이트 사용과 맞춤 수정이 가능합니다.** 앱 소스 공개나 화면의 로고
표시는 요구하지 않습니다. 배포 시 필요한 저작권·라이선스·출처 고지는 유지하세요.

2.0.0부터 새 이용 조건으로 제공되는 자료를 별도의 라이브러리나 템플릿 형태로
재배포하려면 서면 허가가 필요합니다. 기존 MIT 라이선스 자료의 사용·수정·재배포
권한은 그대로 유지됩니다. 새 이용 조건은 오픈소스 라이선스가 아니므로,
[앱 이용 조건](./LICENSE)과 [저작권 안내](./COPYRIGHT.md)에서 적용 범위를
확인하세요.

- [버그 제보](https://github.com/lledellebell/peek-carousel-docs/issues)
- [질문·기능 제안](https://github.com/lledellebell/peek-carousel-docs/discussions)
- [보안 취약점 제보](https://github.com/lledellebell/peek-carousel-docs/blob/main/SECURITY.md)
- [저작권·이용 조건](./COPYRIGHT.md) · [앱 이용 조건](./LICENSE)
- [기존 MIT 자료](./LICENSE-MIT) · [제3자 자료 안내](./THIRD_PARTY_NOTICES.md)

이 저장소는 사용 문서·변경 안내·사용자 지원을 제공합니다. 라이브러리는 npm에서
설치하세요.

## 문서 통계

[![README views](https://hits.sh/github.com/lledellebell/peek-carousel-docs.svg?label=README%20views&color=2458e8)](https://hits.sh/github.com/lledellebell/peek-carousel-docs/)

방문 수는 배지 요청 수이며 고유 방문자 수가 아닙니다. 이미지 캐시의 영향을 받을
수 있습니다.
