# PeekCarousel

PeekCarousel의 사용 문서·변경 안내·사용자 지원 저장소입니다. 설치는 npm을
이용하고, 예제는 미리보기에서 체험하세요.

[![license](https://badgen.net/badge/license/Application%20use/blue)](./LICENSE)
[![README views](https://hits.sh/github.com/lledellebell/peek-carousel-docs.svg?label=README%20views&color=2458e8)](https://hits.sh/github.com/lledellebell/peek-carousel-docs/)
[![npm downloads/month](https://img.shields.io/npm/dm/peek-carousel.svg?label=downloads%2Fmonth&color=2458e8)](https://www.npmjs.com/package/peek-carousel)

방문 배지는 배지 요청 수이며 고유 방문자 수가 아닙니다. 이미지 캐시의 영향을
받을 수 있습니다. 다운로드는 npm 최근 한 달 집계입니다.

활성 슬라이드 양옆에 이전·다음 슬라이드를 보여주는 바닐라 JavaScript
캐러셀입니다.

- **Stack · Radial · Classic · Fan shape** 레이아웃, 터치·드래그·키보드 이동,
  자동 회전
- CSS 변수로 인스턴스별 테마 변경, ARIA 상태와 포커스 스타일
- 런타임 의존성 없음, ESM·CommonJS·브라우저 UMD·TypeScript 지원

[English](./README.en.md) ·
[데모](https://lledellebell.github.io/peek-carousel/examples/example-built.ko.html)
· [사용 상세](./docs/ko/reference.md) · [변경 안내](./CHANGELOG.md)

미리보기는 영어·일본어·한국어를 지원합니다. 화면 상단에서 언어를 바꿀 수
있습니다.

## 설치

2.0.0의 신규 자료는 앱·웹사이트에서 사용하고 맞춤 수정할 수 있습니다. 라이브러리
자체의 재포장·독립 재배포는 서면 허가가 필요합니다. 기존 MIT 자료의 권한은
유지됩니다. [이용 범위와 출처 조건](./LICENSE)을 확인하세요. 새 자료의 조건은
오픈소스 라이선스가 아닌 앱 이용 라이선스입니다.

```shell
npm install peek-carousel
```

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

```css
.gallery-carousel {
  width: 100%;
  height: 520px;
  overflow: hidden;
}
```

마크업이 DOM에 추가된 뒤 초기화합니다. 이미지 경로는 직접 준비한 파일로
바꾸세요.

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

컨테이너마다 활성 인스턴스는 하나만 두세요. `destroy()`는 이벤트와 타이머를
정리하지만 생성한 컨트롤·클래스·이미지 속성은 즉시 복원하지 않습니다. 해제 후
같은 요소를 재초기화하면 이전 생성 상태를 복원한 뒤 새 옵션을 적용합니다. 원래
슬라이드 노드와 연결된 이벤트 리스너는 유지합니다.
[전체 옵션·API·접근성·문제 해결](./docs/ko/reference.md)을 확인하세요.

[TypeScript·프레임워크·다른 서버 언어 연동](./docs/integrations.md)

브라우저 지원 기준은 **iOS/iPadOS Safari 15.0 이상**입니다. 빌드 대상과 호환성
보완을 적용했으며, 자동 WebKit 검증은 iOS 15 실기기 검증을 대신하지 않습니다.
실기기 검증은 아직 수행하지 않았습니다.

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
