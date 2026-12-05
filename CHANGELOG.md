# 변경 안내 · Release notes

설치와 사용 방법은 [한국어 README](./README.md)와
[English README](./README.en.md)를 참조하세요.

## 2.0.5 — 2026-12-05

일본어 README를 추가하고 한·영 안내를 간결하게 정리했습니다. 빠른 시작은 외부
이미지 없이 실행되는 텍스트 카드로 바꾸고, 언어 전환 링크와 해제 동작 설명을
보완했습니다. npm 패키지에도 세 언어 README를 포함합니다. 2.0.4에서 준비한
스타터·검색 정보 개선을 함께 제공합니다. 라이브러리 API와 이용 조건은
그대로입니다.

Added a Japanese README and streamlined Korean and English guidance. Quick-start
examples use text cards without external images; language links and teardown
explanations are clearer. The npm package includes all three READMEs, along with
the starter and search improvements prepared for 2.0.4. Library APIs and license
terms are unchanged.

## 2.0.4 — 2026-12-05 (npm 미발행 · unpublished)

한·영 README의 레이아웃 소개, 실행 예제와 앱 이용 조건 안내를 개선했습니다.
Vanilla JS·TypeScript·React·Next.js 스타터를 공개 문서에 추가하고 설치·해제
방법을 정리했습니다. npm 검색 설명과 키워드를 갱신했습니다. 라이브러리 런타임
API와 동작, 이용 조건은 변경하지 않았습니다.

Improved bilingual README layout guidance, runnable examples and application-use
explanations. Added Vanilla JS, TypeScript, React and Next.js starters to the
public documentation with setup and cleanup guidance. Updated npm search
metadata. Library runtime APIs, behavior and license terms are unchanged.

## 2.0.3 — 2026-12-03

README의 배지와 설치·이용 조건 안내를 정리하고 불필요한 통계 설명을
제거했습니다. 빌드 도구 Terser를 보안 수정 버전으로 갱신했습니다. 라이브러리
런타임 API와 동작은 변경하지 않았습니다.

Refined README badges, installation and usage guidance, and removed unnecessary
statistics explanations. Updated Terser to a security-patched version for
builds. Library runtime APIs and behavior are unchanged.

## 2.0.2 — 2026-12-01

README의 패키지 배지, 탐색 링크와 빠른 시작 구성을 개선했습니다. 런타임 API와
동작은 변경하지 않았습니다.

Improved README package badges, navigation links and quick-start organization.
Runtime APIs and behavior are unchanged.

## 2.0.1 — 2026-12-01

미리보기 디자인과 코드 복사 피드백을 개선했습니다. 레이아웃 선택과 기본값,
생명주기, 프로젝트 연동 및 버전 전환 안내를 보강했습니다. 문서와 미리보기 자산을
갱신하며 라이브러리 런타임 API는 변경하지 않습니다.

Improved the preview design and copy feedback, and clarified layout selection,
defaults, lifecycle, integrations and upgrading. This release updates
documentation and preview assets without changing the library runtime API.

<a id="upgrading-to-200"></a>

## 2.0.0으로 전환 · Upgrading to 2.0.0

### 코드와 동작 확인 · Code and behavior

2.0.0 전용 API 변경과 1.1.0부터 적용된 동작 보완을 구분하세요. 아래는 더 오래된
버전에서 이동할 때도 확인할 항목이며, 모두 2.0.0에서 새로 바뀐 것은 아닙니다.

- 공개 진입점 `peek-carousel`을 사용하세요. ESM은 기본 import, CommonJS는
  `require('peek-carousel')`, 일반 브라우저 script는 배포 파일
  `dist/peek-carousel.js`의 UMD 생성자를 사용합니다. 내부 소스 경로를 직접
  참조하지 마세요.
- 단축키는 포커스가 있는 캐러셀 내부에서 동작합니다. 페이지 스크롤을 우선하려면
  `enableWheel: false`를 지정하세요. 기본값 `true`는 유지됩니다.
- 첫 번째 슬라이드는 `startIndex: 0`입니다. 기본값 `1`은 두 번째 슬라이드이며
  변경되지 않았습니다. `goTo()`에는 안전한 정수를 전달하세요.
- DOM 제거·교체 전에 `destroy()`를 호출하세요. 생성 상태는 즉시 복원되지 않으며,
  같은 호스트를 재초기화할 때 이전 생성 상태를 복원합니다. 실행 중 레이아웃이나
  슬라이드 목록을 바꾸는 별도 API는 제공하지 않습니다.
- 기존 BEM 클래스와 공개 CSS 변수를 사용하고 미리보기 전용 클래스에는 의존하지
  마세요. [전체 API](./docs/ko/reference.md)와
  [프로젝트별 연동](./docs/integrations.md)을 참조하세요.

These checks also apply when upgrading from versions older than 1.1.0; they are
not all new breaking changes in 2.0.0. Use public ESM/CJS/UMD entry points,
focus the carousel for shortcuts, set `enableWheel: false` when page scrolling
takes priority, and pass safe integers to `goTo()`. The default `startIndex: 1`
is unchanged. Destroy before replacing DOM, reinitialize for layout or
slide-list changes, and use public BEM classes/CSS variables rather than preview
styles. See the [API reference](./docs/en/reference.md).

### 이용 조건 확인 · License terms

2.0.0의 신규 자료에는 앱 이용 조건이 적용됩니다. 기존 MIT 자료의 권한은
유지됩니다. 배포 시 필요한 고지와 독립 재배포의 조건은 [LICENSE](./LICENSE)와
[저작권 안내](./COPYRIGHT.md)를 확인하세요.

New covered material in 2.0.0 uses application-use terms; existing MIT rights
remain. Review [LICENSE](./LICENSE) and [copyright guidance](./COPYRIGHT.md) for
required notices and standalone redistribution conditions.

## 2.0.0 — 2026-11-29

미리보기와 테마 편집기는 흰 배경·블루 포인트와 영어·일본어·한국어를 지원합니다.
테마 편집기의 드롭다운·색상 선택·슬라이더를 다시 디자인하고 키보드 조작을
검증합니다. 후속 변경은 위 2.0.1 항목을 참조하세요.

새 자료는 앱 통합·맞춤 수정·상업적 앱 이용을 허용하는 이용 조건을 적용합니다.
라이브러리·컴포넌트·템플릿 자체의 독립 재배포는 서면 허가가 필요하며, 출처를
숨기거나 원본을 독자 개발한 것처럼 표시할 수 없습니다. 기존 MIT 자료와 제3자
라이선스의 권한은 유지합니다. 자세한 범위는 `LICENSE`를 확인하세요.

New covered material may be used and customized in applications, including
commercial ones, with attribution. Standalone library/component/template
redistribution requires permission, and false origin claims are prohibited.
Existing MIT and third-party rights are preserved. The preview and theme editor
share a white/blue design, three languages and custom controls.

## 1.1.1 — 2026-11-29

설치·저작권 문서의 중복 설명을 정리했습니다. 런타임 동작과 공개 API는 변경하지
않았습니다. MIT 라이선스와 필수 고지는 유지했습니다.

Simplified installation and copyright documentation without changing runtime
behavior or public APIs. The MIT license and required notices were retained.

## 1.1.0 — 2026-11-29

Fan shape, 키보드·생명주기 처리, ESM/CJS 타입 선언과 옵션 JSON Schema를
추가·개선했습니다. 미리보기 컨트롤과 접근성을 보완했습니다.

Added Fan shape and improved keyboard handling, lifecycle cleanup, ESM/CJS
declarations, option validation and accessible preview controls.

브라우저 지원 대상은 iOS/iPadOS Safari 15.0 이상이며 해당 버전의 실기기 검증은
아직 수행하지 않았습니다. 자동 WebKit 검사가 실기기 검증을 대신하지 않습니다.

The browser target is iOS/iPadOS Safari 15.0 or later. Physical-device testing
at that minimum version has not yet been performed.
