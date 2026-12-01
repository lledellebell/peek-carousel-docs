# 제3자 자료 안내 · Third-party notices

## 한국어

신규 자체 제작 자료는 [앱 이용 조건](./LICENSE)을 따릅니다. 기존 MIT 자료의
권한과 원문은 [LICENSE-MIT](./LICENSE-MIT)에 유지되며, 제3자 자료에는 각자의
별도 라이선스가 적용됩니다.

다음 제3자 이미지·상표를 이 프로젝트의 이용 조건으로 재허가하지 않습니다. 이
안내는 별도의 이미지 사용 허가를 부여하지 않습니다.

| 자료                        | 위치·출처                                                         | 범위                                                                              |
| --------------------------- | ----------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Apple 제품 페이지 참고 캡처 | `docs/assets/apple-interaction-reference.png`                     | 인터랙션 참고 자료. Apple 이미지·상표에 대한 권리는 해당 권리자에게 있습니다.     |
| 데모 사진                   | `index.html`, `examples/example-built.html`의 `picsum.photos` URL | 외부 사진 서비스에서 로드합니다. 사진 ID: `1015`, `1018`, `1019`, `1025`, `1035`. |
| 데모 화면 캡처              | `public/assets/share_image.png`                                   | 프로젝트 UI와 데모 사진이 함께 보입니다. 사진 부분을 MIT로 재허가하지 않습니다.   |
| 인라인 SVG 데모 도형        | `examples/custom-theme.html`                                      | 프로젝트 예제 코드로 생성하며 외부 사진을 요청하지 않습니다.                      |

Apple과 제휴하거나 Apple의 승인을 받은 프로젝트가 아닙니다. 이미지·상표 사용은
[Apple의 지식재산권 안내](https://www.apple.com/legal/intellectual-property/)를
확인하세요.

[Lorem Picsum](https://picsum.photos/)의 `/id/{id}/info`에서 사진 작가와 원본
링크를 확인할 수 있습니다. 재배포할 사진의 원본과 해당 이용 조건을 확인하고,
필요한 경우 직접 사용할 권리가 있는 이미지로 교체하세요. 외부 이미지 요청 시
브라우저가 사진 서비스에 접속하므로 오프라인 또는 외부 요청을 제한하는
환경에서는 로컬 이미지를 사용하세요.

개발 도구와 전이 의존성은 각 패키지의 라이선스를 따릅니다. 정확한 의존성 버전은
`package-lock.json`에 고정되어 있으며, 이 프로젝트의 이용 조건이 해당 의존성의
라이선스를 대체하지 않습니다. 라이브러리에는 런타임 npm 의존성이 없습니다.

## English

New covered project material uses the [application-use license](./LICENSE).
Existing MIT rights and notices remain under [LICENSE-MIT](./LICENSE-MIT).
Third-party material retains its separate licenses.

Third-party imagery and trademarks are not relicensed under the project terms.
These notices do not grant separate permission to use them.

- `docs/assets/apple-interaction-reference.png` is an Apple product-page
  reference capture. Rights to Apple imagery and trademarks remain with their
  respective owners.
- `index.html` and `examples/example-built.html` load demo photographs from
  `picsum.photos`, using IDs `1015`, `1018`, `1019`, `1025`, and `1035`.
- `public/assets/share_image.png` captures the project UI together with demo
  photography; the photograph portions are not relicensed as MIT.
- `examples/custom-theme.html` generates SVG demo shapes from project example
  code without external photo requests.

This project is not affiliated with or endorsed by Apple. Refer to
[Apple's intellectual property guidance](https://www.apple.com/legal/intellectual-property/)
for imagery and trademarks.

Use [Lorem Picsum](https://picsum.photos/)'s `/id/{id}/info` endpoint to
identify a photo's author and original source. Check the original image's terms
before redistribution, or replace it with imagery you have the right to use.
External images connect visitors' browsers to the photo service; use local
images for offline use or environments that restrict external requests.

Development tools and transitive dependencies retain their own licenses.
`package-lock.json` records exact dependency versions; the project terms do not
replace their licenses. The library has no runtime npm dependencies.

## Inter preview font · 미리보기 폰트

`public/fonts/inter-latin.woff2` is an Inter text subset supplied by the
[Google Fonts CSS API](https://developers.google.com/fonts/docs/css2). Copyright
2020 [The Inter Project Authors](https://github.com/rsms/inter). It uses the SIL
Open Font License 1.1; its full license is distributed at
[`public/fonts/OFL.txt`](./public/fonts/OFL.txt). The project terms do not
replace this font license. The font is self-hosted; loading it does not contact
Google Fonts.

The subset covers printable ASCII, ©, en/em dashes and curly single quotes at
weights 400–750, matching the English preview. Other glyphs use system
fallbacks.

미리보기의 Inter 폰트는 Google Fonts API에서 문자와 굵기를 제한해 받은 서브셋을
자체 호스팅합니다. OFL 원문을 함께 배포하며 프로젝트 이용 조건으로 재허가하지
않습니다. 영문 화면에 필요한 문자를 포함하며, 나머지 문자는 언어별 폰트 또는
시스템 폰트로 표시합니다.

## Japanese preview font · 일본어 폰트

`public/fonts/noto-sans-ja.woff2` and `noto-sans-ja-bold.woff2` are Noto Sans JP
400 and 700 text subsets derived from the Google Fonts CSS API font. The subsets
retain horizontal text layout features. Japanese pages pair them with Inter.
Copyright 2014–2021 Adobe, with Reserved Font Name “Source”. The SIL Open Font
License 1.1 is included at
[`public/fonts/OFL-noto.txt`](./public/fonts/OFL-noto.txt). See the
[upstream Noto Sans JP source](https://github.com/google/fonts/tree/main/ofl/notosansjp).

## Korean preview font · 한국어 폰트

Korean pages use a self-hosted text subset derived from
[Pretendard v1.3.9](https://github.com/orioncactus/pretendard/tree/v1.3.9). The
subset includes the preview, theme editor, accessible control names, Latin
letters and digits. It retains the 400–750 weight range used by the interface.
It does not load a separate Inter or Noto Sans KR font. Characters outside its
coverage, including some decorative symbols and foreign-language labels, use
system-font fallback.

Copyright (c) 2021, Kil Hyung-jin. Pretendard is licensed under the SIL Open
Font License 1.1 with Reserved Font Name Pretendard. This modified subset is
renamed **Peek Preview KR** internally and is distributed as
`public/fonts/peek-preview-kr.woff2`. Original copyright and license metadata
are retained. The full original license is included at
[`public/fonts/OFL-pretendard.txt`](./public/fonts/OFL-pretendard.txt).

한국어 미리보기는 Pretendard의 글자 형태를 유지한 문자·굵기 서브셋을 자체
호스팅합니다. 예약 이름 조건에 맞춰 서브셋의 내부 이름을 Peek Preview KR로
변경했으며 원저작자와 OFL 고지를 함께 제공합니다. 폰트를 Google Fonts나 외부
CDN에서 불러오지 않습니다. 포함하지 않은 문자는 시스템 폰트를 사용합니다.
프로젝트의 앱 이용 조건으로 이 폰트들을 재허가하지 않습니다.
