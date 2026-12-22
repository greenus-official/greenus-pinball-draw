# 그리너스 핀볼 추첨기 (GREENUS Pinball Draw)

구슬이 핀에 부딪히며 떨어지는 물리 추첨기입니다. 그리너스(https://green-bonus.com/)가 이벤트 당첨자 추첨에 씁니다.

- 원본: [Marble Roulette by lazygyu](https://github.com/lazygyu/roulette) (MIT). 이 저장소는 원본을 고친 판이며 원본과 관계된 공식 서비스가 아닙니다.
- 바꾼 것: 이름, 광고 자리(시작·결승선·결과)에 그리너스 로고·배너·메인 페이지 QR 고정(`src/greenusAds.ts`, 그림은 `scripts/make-greenus-assets.py`·`scripts/make-greenus-qr.cjs`),
  원본 서버 연결(광고·맵 공유마당·키워드 스킨)과 방문 통계 제거. 추첨 물리·규칙 코드는 원본 그대로입니다.
- 로컬 빌드: `npm install` → `./node_modules/.bin/parcel build index.html --public-url ./ --dist-dir dist` → `dist/`를 정적 서버로 엽니다.

---

## 원본 README
# Marble roulette

This is a lucky draw by dropping marbles.

[Demo]( https://lazygyu.github.io/roulette )

# Requirements

- Typescript
- Parcel
- box2d-wasm

# Development

```shell
> yarn
> yarn dev
```

# Build

```shell
> yarn build
```

# License

The source code is licensed under the [MIT License](./LICENSE).

## Trademark

**"Marble Roulette"™** and **"마블 룰렛"™** are trademarks of lazygyu
(trademark applications pending in the Republic of Korea).

The MIT License applies to the **source code only**. It does **not** grant any
right to use these names, or any confusingly similar name, as the name or
branding of your own project, product, or service.

You may freely fork, modify, and redistribute this code, including for
commercial purposes, but please publish it under a different name. Nominative
use — factually referring to this project (e.g. "based on Marble Roulette by
lazygyu") — is fine.

**"마블 룰렛"™ / "Marble Roulette"™** 은 lazygyu의 상표이며 현재 대한민국
특허청에 상표 출원 중입니다. 소스 코드는 MIT 라이선스를 따르지만 위 명칭 및
이에 혼동을 줄 수 있는 유사 명칭은 라이선스 대상이 아닙니다. 포크·수정·재배포는
자유롭게 하시되 다른 이름을 사용해 주세요.
