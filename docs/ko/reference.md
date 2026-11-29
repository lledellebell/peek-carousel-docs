# PeekCarousel 사용 상세

[빠른 시작](../../README.md) · [English](../en/reference.md)

[옵션](#설정-옵션) · [API](#api와-생명주기) · [접근성](#키보드접근성브라우저) ·
[스타일](#여러-캐러셀과-스타일-변경) · [문제 해결](#문제-해결)

## 빌드 파일 불러오기

ESM·CSS import는 [빠른 시작](../../README.md#빠른-시작)을 참조하세요. 번들러
없이 사용하려면 빌드한 `dist/peek-carousel.min.css`를 `<link>`로,
`dist/peek-carousel.js`를 일반 `<script>`로 불러온 뒤 전역 `PeekCarousel`
생성자를 사용합니다. CommonJS는 `require('peek-carousel')`로 불러옵니다.
생성자는 브라우저 DOM이 필요하며 TypeScript `NodeNext`에 맞는 ESM·CommonJS 타입
선언을 제공합니다.

npm 패키지 설치는 [설치 안내](../../README.md#설치)를 참조하세요. UMD 파일
이름은 `peek-carousel.js`이며 `peek-carousel.min.js`는 생성하지 않습니다.

## 설정 옵션

[옵션 JSON Schema](../../schemas/peek-carousel.schema.json)는 패키지의
`peek-carousel/schema.json` 경로로도 제공합니다.

| 옵션                   | 타입      | 기본값    | 설명                                              |
| ---------------------- | --------- | --------- | ------------------------------------------------- |
| `startIndex`           | `number`  | `1`       | 0부터 시작하는 시작 인덱스                        |
| `layoutMode`           | `string`  | `'stack'` | `'stack'`, `'radial'`, `'classic'`, `'fan'`       |
| `autoRotate`           | `boolean` | `false`   | 초기화 시 자동 회전 시작                          |
| `autoRotateInterval`   | `number`  | `2500`    | 자동 회전 간격, 밀리초                            |
| `swipeThreshold`       | `number`  | `50`      | 터치 이동 판정 거리, 픽셀                         |
| `dragThreshold`        | `number`  | `80`      | 마우스 드래그 이동 판정 거리, 픽셀                |
| `preloadRange`         | `number`  | `2`       | 현재 슬라이드의 앞뒤 각 방향에서 미리 로드할 거리 |
| `enableKeyboard`       | `boolean` | `true`    | 포커스가 있는 캐러셀 내부에서 단축키 처리         |
| `enableWheel`          | `boolean` | `true`    | 트랙 위 휠 입력으로 이동                          |
| `enableTouch`          | `boolean` | `true`    | 터치 스와이프 활성화                              |
| `enableMouse`          | `boolean` | `true`    | 데스크톱 너비에서 마우스 드래그 활성화            |
| `showNavigation`       | `boolean` | `true`    | 이전·다음 버튼 생성                               |
| `showCounter`          | `boolean` | `true`    | 현재/전체 슬라이드 카운터 생성                    |
| `showIndicators`       | `boolean` | `true`    | 슬라이드 인디케이터 생성                          |
| `showAutoRotateButton` | `boolean` | `true`    | 자동 회전 토글 버튼 생성                          |

`startIndex`와 `preloadRange`는 0 이상의 안전한 정수여야 합니다. 시작 인덱스가
슬라이드 수를 넘으면 순환 보정합니다. `autoRotateInterval`은 100~2,147,483,647
범위의 정수, 두 이동 임계값은 0 이상의 유한한 숫자를 허용합니다. 잘못된 숫자
옵션과 레이아웃 모드는 기본값으로 대체합니다. 불리언 옵션은 `true` 또는
`false`로 전달하세요.

`preloadRange: 0`은 추가 프리로드를 끄고, 초기 활성 이미지는 `eager`, 나머지는
`lazy`로 지정합니다. 직접 작성한 `loading` 속성은 유지합니다. 이미지에는
기본적으로 비동기 디코딩을 지정하고 초기 활성 이미지의 요청 우선순위를 높입니다.
직접 작성한 `decoding`·`fetchpriority` 속성도 유지합니다. 큰 범위를 지정해도
반복 횟수는 슬라이드 수에 따라 제한됩니다.

표시 옵션은 UI 생성 시 사용합니다. 초기화 전에 직접 작성한 컨트롤을 제거하거나
숨기는 옵션은 아닙니다.

JSON Schema는 저장·공유할 옵션의 엄격한 형식을 정의합니다. 기존 호환성을 위해
런타임 생성자는 잘못된 알려진 값을 기본값으로 복구하고 알 수 없는 키와 상속된
속성을 무시합니다. 정규화한 결과는 스키마를 만족합니다. 생성자가 스키마 위반
입력을 모두 예외로 처리하는 것은 아닙니다.

## API와 생명주기

| 메서드·속성          | 설명                                                        |
| -------------------- | ----------------------------------------------------------- |
| `next()` / `prev()`  | 다음 / 이전 슬라이드로 순환 이동                            |
| `goTo(index)`        | 0부터 시작하는 인덱스로 이동, 음수·범위 초과 값은 순환 보정 |
| `startAutoRotate()`  | 자동 회전 시작                                              |
| `stopAutoRotate()`   | 자동 회전 중지                                              |
| `toggleAutoRotate()` | 자동 회전 상태 전환                                         |
| `destroy()`          | 자동 회전·관성 애니메이션·이벤트 리스너·진행 타이머 정리    |
| `currentIndex`       | 현재 슬라이드 인덱스                                        |
| `totalItems`         | 전체 슬라이드 수                                            |
| `isAutoRotating`     | 자동 회전 활성 여부                                         |

`goTo()`는 안전한 정수만 받으며, 문자열·소수·`NaN`·무한대에는 `TypeError`를
발생시킵니다. API로 이동하면 자동 회전은 유지되므로 필요하면 먼저
`stopAutoRotate()`를 호출하세요.

```javascript
carousel.stopAutoRotate();
carousel.goTo(2);
console.log(carousel.currentIndex, carousel.totalItems);

// 컴포넌트 해제 또는 페이지에서 제거하기 전에 호출
carousel.destroy();
```

컨테이너마다 인스턴스를 하나만 생성하세요. 옵션은 생성 시 전달하며, 실행 중 옵션
변경을 위한 별도 API는 제공하지 않습니다. `destroy()`는 생성한 마크업·CSS
클래스·이미지 속성을 즉시 복원하지 않습니다. 해제 후 같은 요소를 재생성하면 이전
인스턴스의 생성 컨트롤과 DOM 변경을 복원한 뒤 새 옵션을 적용합니다. 슬라이드
노드와 연결된 이벤트 리스너는 유지합니다.

## 키보드·접근성·브라우저

| 키                         | 동작                                            |
| -------------------------- | ----------------------------------------------- |
| `ArrowLeft` / `ArrowRight` | 이전 / 다음 이동                                |
| `Home` / `End`             | 첫 번째 / 마지막 이동                           |
| `Space`                    | 자동 회전 토글                                  |
| `1`~`9`                    | 해당 슬라이드로 이동, 슬라이드 수 이내에서 적용 |

단축키는 각 캐러셀 내부에서만 처리하며, 키보드 제어를 켜면 컨테이너에 초점을 둘
수 있습니다. 입력 필드·링크·일반 버튼·보조키 조합·IME 입력의 기본 동작은
유지합니다. 슬라이드 선택기는 `aria-pressed`를 사용하는 일반 버튼 그룹이며 모든
버튼에 Tab으로 접근할 수 있습니다. 방향키·Home·End로 선택하면 초점도 이동하며
Space·Enter는 기본 버튼 활성화 동작을 사용합니다. 일반 페이지 스크롤을
우선하려면 `enableWheel: false`를 사용하세요.

이미지 대체 텍스트와 영역 이름을 제공하고, 자동 회전을 켤 때는 정지 수단을
유지하세요. ARIA 상태와 포커스 스타일이 제공되지만, 스크린 리더 사용성·모션 감소
설정·키보드 포커스 흐름은 통합한 앱에서 검증해야 합니다. 접근성 규격 준수나 특정
구형 모바일 OS 호환성을 보장하지 않습니다.

지원 기준은 iOS/iPadOS Safari 15.0 이상입니다. 배포 JS는 `safari15`를 대상으로
빌드하고, 초기 iOS 15에 없는 `Object.hasOwn()` 대신 호환 가능한 자체 속성 검사를
사용합니다. `:focus-visible` 미지원 브라우저에는 초점 표시 대체 스타일을
제공합니다. 자동 검증은 현재 브라우저 엔진과 일부 API 부재 조건을 확인합니다.
iOS 15 실기기·VoiceOver·실제 터치 제스처 검증은 아직 수행하지 않았습니다.

## 여러 캐러셀과 스타일 변경

```javascript
// 각각 다른 컨테이너에 한 번씩 초기화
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

### Fan shape 레이아웃

`layoutMode: 'fan'`으로 중앙 카드와 양옆의 카드를 부채꼴로 펼칩니다. 최대 5장이
보이며 이전·다음 이동은 순환합니다. 드래그·키보드·자동 재생과 기존 테마 변수를
함께 사용할 수 있습니다.

### CSS 변수로 테마 적용

라이브러리 CSS 다음에 앱 스타일을 로드하세요. 컨테이너나 상위 테마 요소에 CSS
변수를 지정하면 자식 요소에 상속됩니다. 각 캐러셀에 서로 다른 테마를 적용할 수
있으며 Stack·Radial·Classic·Fan shape 모두 지원합니다. 지정하지 않은 값은 기존
모드의 기본 스타일을 사용합니다. JavaScript 초기화 옵션이나 재빌드는 필요하지
않습니다.

| CSS 변수                                   | 변경 대상                     | 값 예시             |
| ------------------------------------------ | ----------------------------- | ------------------- |
| `--peek-carousel-font-family`              | 글꼴                          | `system-ui`         |
| `--peek-carousel-text-color`               | 버튼·카운터·캡션 글자색       | `#172033`           |
| `--peek-carousel-card-radius`              | 이미지와 캡션의 모서리        | `24px`              |
| `--peek-carousel-card-shadow`              | 일반·hover 카드 그림자        | `none`              |
| `--peek-carousel-active-shadow`            | 활성 카드 그림자              | `0 12px 32px #0003` |
| `--peek-carousel-image-filter`             | 모든 카드 상태의 이미지 필터  | `none`              |
| `--peek-carousel-caption-background`       | 캡션 배경색 또는 그라데이션   | `#ffffff`           |
| `--peek-carousel-button-size`              | 이전·다음·자동 회전 버튼 크기 | `44px`              |
| `--peek-carousel-button-radius`            | 버튼 모서리                   | `12px`              |
| `--peek-carousel-button-background`        | 버튼 기본 배경                | `#ffffff`           |
| `--peek-carousel-button-hover-background`  | 버튼 hover 배경               | `#e2e8f0`           |
| `--peek-carousel-button-active-background` | 자동 회전 활성 버튼 배경      | `#cbd5e1`           |
| `--peek-carousel-button-border-color`      | 버튼 테두리 색상              | `#cbd5e1`           |
| `--peek-carousel-focus-color`              | 버튼·카드 포커스 테두리 색상  | `#2563eb`           |
| `--peek-carousel-counter-background`       | 현재/전체 카운터 배경         | `#ffffff`           |
| `--peek-carousel-indicators-background`    | 인디케이터 그룹 배경          | `#ffffff`           |
| `--peek-carousel-indicator-color`          | 일반 인디케이터 색상          | `#94a3b8`           |
| `--peek-carousel-indicator-track-color`    | 활성 인디케이터의 트랙 색상   | `#e2e8f0`           |
| `--peek-carousel-indicator-active-color`   | 활성·진행 인디케이터 색상     | `#2563eb`           |
| `--peek-carousel-indicator-shadow`         | 활성 인디케이터 그림자        | `none`              |

색상·길이·그림자·필터 등 각 CSS 속성에 맞는 값을 사용하세요. 위 표는 기본값이
아닌 커스텀 값의 예시입니다. 변수로 제공하지 않는 스타일은 컨테이너로 범위를
제한한 CSS 클래스 오버라이드로 변경할 수 있습니다. 카드의
`transform`·`position`·배치 크기를 덮어쓰면 레이아웃 계산에 영향을 줄 수
있으므로 색상·테두리·그림자부터 조정하세요.

### 사용자 설정을 실시간 반영

앱의 색상 선택기나 테마 설정에서 `style.setProperty()`를 호출하면 재초기화 없이
반영됩니다. `removeProperty()`로 인라인 값을 제거하면 스타일시트의 값 또는
기본값으로 돌아옵니다.

```javascript
const container = document.querySelector('#gallery-carousel');
container.style.setProperty(
  '--peek-carousel-indicator-active-color',
  '#ff6b35',
);
container.style.removeProperty('--peek-carousel-indicator-active-color');
```

[실시간 커스텀 테마 예제](https://lledellebell.github.io/peek-carousel/examples/custom-theme.ko.html)는
Original·Light·Flat 프리셋, 색상·모서리·버튼 크기 조절과 CSS 출력 기능을
제공합니다. 위 링크에서 바로 실행할 수 있습니다.

## 문제 해결

| 증상                                  | 확인할 내용                                                                                                               |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| 캐러셀이 비어 있거나 카드가 겹침      | CSS를 로드했는지, 컨테이너에 높이가 있는지, 트랙과 아이템 클래스가 맞는지 확인하세요.                                     |
| 컨테이너·아이템을 찾을 수 없다는 오류 | 마크업을 DOM에 추가한 뒤 초기화하고 셀렉터와 아이템 개수를 확인하세요.                                                    |
| 페이지 스크롤 대신 캐러셀이 이동      | 페이지 스크롤을 우선하려면 `enableWheel: false`로 설정하세요. 키보드 단축키는 포커스가 있는 캐러셀 내부에서만 처리합니다. |
| 화면 전환 후 컨트롤이 중복됨          | 컨테이너마다 활성 인스턴스는 하나만 두세요. 재생성 전에 `destroy()`를 호출하면 다음 초기화가 이전 생성 상태를 정리합니다. |
| 데모 사진이 로드되지 않음             | 기본 데모는 `picsum.photos`를 요청합니다. 네트워크·CSP 설정을 확인하거나 직접 제공하는 이미지로 교체하세요.               |

기본 데모는 외부 사진을 요청합니다. 커스텀 테마 예제는 인라인 SVG를 사용해 외부
사진 요청 없이 실행할 수 있습니다. 이미지 출처는
[제3자 자료 안내](../../THIRD_PARTY_NOTICES.md)를 참조하세요.
