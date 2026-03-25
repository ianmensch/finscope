# FinScope — Real-Time Crypto Market Analysis Platform

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Zustand](https://img.shields.io/badge/Zustand-5.0-orange?style=flat-square)](https://zustand-demo.pmnd.rs)

**암호화폐 시장 데이터를 실시간으로 분석하고 시각화하는 전문 트레이딩 인터페이스**

</div>

---

## 미리보기

|           커스터마이즈 워크스페이스            |        캔들스틱 차트 + 보조지표        |
| :--------------------------------------------: | :------------------------------------: |
| ![workspace](public/screenshots/workspace.gif) | ![chart](public/screenshots/chart.png) |

|                시장 트리맵                 |                    대시보드                    |
| :----------------------------------------: | :--------------------------------------------: |
| ![treemap](public/screenshots/treemap.png) | ![dashboard](public/screenshots/dashboard.png) |

---

## 서비스 소개

FinScope는 암호화폐 트레이더와 시장 분석가를 위한 **실시간 데이터 분석 플랫폼**입니다.

- **Binance WebSocket**으로 캔들스틱 데이터를 실시간 스트리밍하여 지연 없이 차트에 반영합니다.
- **CoinGecko API** 기반으로 수천 개 종목의 시가총액, 가격 변동, 글로벌 마켓 통계를 제공합니다.
- SMA · EMA · RSI · MACD · 볼린저 밴드 **5종 기술 지표**와 자동 **매수/매도 시그널 생성**을 지원합니다.
- 32컬럼 그리드 기반 **드래그앤드롭 워크스페이스**로 원하는 레이아웃을 자유롭게 구성하고 브라우저에 저장합니다.

---

## 주요 기능

### 실시간 차트 분석

- Binance WebSocket 연동 캔들스틱 (OHLCV) 실시간 업데이트
- 여러 타임프레임 지원 (1m, 5m, 15m, 1h, 4h, 1D 등)
- 기술적 보조지표 5종 — 파라미터(기간, 색상, 표준편차) 개별 설정 가능
- 자동 매수/매도 시그널 마커 차트 위에 표시

### 커스터마이즈 워크스페이스

- 32컬럼 그리드 기반 드래그앤드롭 레이아웃 편집
- **트레이딩 / 오버뷰 / 어낼리시스** 3가지 프리셋 레이아웃
- 위젯 추가·제거·크기조정 인터랙션
- localStorage 자동 저장 — 새로고침 후에도 레이아웃 유지

### 시장 데이터 시각화

- 카테고리별 시가총액 분포 **트리맵** (ECharts)
- 스파크라인 포함 **실시간 티커 리스트** (가격, 24h 변동, 거래량)
- 글로벌 마켓 통계 (총 시가총액, BTC 도미넌스, 24h 거래량)

### 뉴스 피드

- 실시간 암호화폐 뉴스 통합
- 다국어 번역 지원

---

## 기술 스택

### 프레임워크 & 언어

| 기술                                         | 버전 | 역할                           |
| -------------------------------------------- | ---- | ------------------------------ |
| [Next.js](https://nextjs.org)                | 16.2 | 풀스택 프레임워크 (App Router) |
| [React](https://react.dev)                   | 19.2 | UI 렌더링                      |
| [TypeScript](https://www.typescriptlang.org) | 5    | 정적 타입 시스템               |

### UI & 스타일링

| 기술                                    | 버전  | 역할                    |
| --------------------------------------- | ----- | ----------------------- |
| [Tailwind CSS](https://tailwindcss.com) | 4.0   | 유틸리티 기반 스타일링  |
| [shadcn/ui](https://ui.shadcn.com)      | —     | 접근성 기반 UI 컴포넌트 |
| [Lucide React](https://lucide.dev)      | 0.577 | 아이콘 시스템           |

### 상태 관리 & 데이터

| 기술                                                                    | 버전 | 역할                   |
| ----------------------------------------------------------------------- | ---- | ---------------------- |
| [Zustand](https://zustand-demo.pmnd.rs)                                 | 5.0  | 글로벌 상태 관리       |
| [Lightweight Charts](https://tradingview.github.io/lightweight-charts/) | 5.1  | 고성능 금융 차트       |
| [ECharts](https://echarts.apache.org)                                   | 6.0  | 트리맵 시각화          |
| [Decimal.js](https://mikemcl.github.io/decimal.js/)                     | 10.6 | 부동소수점 정밀도 계산 |

### 외부 API / 데이터 소스

| API                                                                                               | 역할                             | 인증            |
| ------------------------------------------------------------------------------------------------- | -------------------------------- | --------------- |
| [CoinGecko](https://www.coingecko.com/en/api)                                                     | 시장 데이터, 시가총액, 가격 변동 | 무료 퍼블릭     |
| [Binance WebSocket](https://developers.binance.com/docs/binance-spot-api-docs/web-socket-streams) | 실시간 캔들스틱 스트리밍         | 공개 스트림     |
| [CryptoPanic](https://cryptopanic.com/developers/api/)                                            | 암호화폐 뉴스 피드               | 무료 퍼블릭     |
| [Google Translate](https://translate.googleapis.com)                                              | 뉴스 번역                        | 무료 엔드포인트 |

---

## 프로젝트 구조

```
finscope/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── page.tsx                  # 메인 페이지 (뷰 라우팅)
│   │   ├── layout.tsx                # 루트 레이아웃
│   │   └── chart/[symbol]/page.tsx   # 종목별 차트 상세 페이지
│   │
│   ├── components/
│   │   ├── ui/                       # shadcn/ui 기본 컴포넌트
│   │   ├── layout/                   # Header, Sidebar, MobileNav
│   │   │
│   │   ├── views/                    # 페이지 수준 뷰 컴포넌트
│   │   │   ├── DashboardView.tsx
│   │   │   ├── ChartView.tsx
│   │   │   ├── TreemapView.tsx
│   │   │   ├── NewsView.tsx
│   │   │   └── WorkspaceView.tsx
│   │   │
│   │   ├── chart/
│   │   │   ├── CandlestickChart.tsx  # 메인 차트 + 보조지표 렌더링
│   │   │   └── ChartToolbar.tsx      # 지표 설정 컨트롤
│   │   │
│   │   ├── market/
│   │   │   ├── MarketOverview.tsx    # 글로벌 마켓 통계
│   │   │   ├── TickerList.tsx        # 종목 목록 + 스파크라인
│   │   │   ├── CoinSparkline.tsx
│   │   │   └── MarketStats.tsx
│   │   │
│   │   ├── treemap/
│   │   │   └── MarketTreemap.tsx     # ECharts 기반 트리맵
│   │   │
│   │   ├── news/
│   │   │   ├── NewsFeed.tsx
│   │   │   └── NewsCard.tsx
│   │   │
│   │   ├── grid/                     # 32컬럼 그리드 시스템
│   │   │   ├── GridLayout.tsx        # 드래그앤드롭 레이아웃
│   │   │   ├── GridOverlay.tsx       # 편집 오버레이
│   │   │   ├── WidgetPicker.tsx      # 위젯 선택기
│   │   │   ├── hooks/
│   │   │   │   ├── useGridDrag.ts    # 그리드 드래그 훅
│   │   │   │   └── useGridResize.ts  # 그리드 리사이즈 훅
│   │   │   ├── types.ts
│   │   │   ├── constants.ts
│   │   │   └── utils/
│   │   │
│   │   └── workspace/
│   │       ├── presets.ts            # 프리셋 레이아웃 정의
│   │       └── WidgetRenderer.tsx    # 위젯 렌더링 엔진
│   │
│   ├── store/                        # Zustand 전역 상태
│   │   ├── marketStore.ts            # 시장 데이터 (코인 목록, 글로벌 통계)
│   │   ├── chartStore.ts             # 차트 상태 (심볼, 캔들, 지표)
│   │   └── workspaceStore.ts         # 워크스페이스 레이아웃 (localStorage 연동)
│   │
│   ├── hooks/
│   │   ├── useMarketData.ts          # 시장 데이터 패칭 + 자동 폴링
│   │   ├── useMarketStats.ts         # Top 상승/하락 종목 계산
│   │   ├── useTickerFilter.ts        # 종목 검색 필터링
│   │   ├── useCandleLoader.ts        # 캔들 데이터 로딩 + 과거 데이터 페이징
│   │   ├── useIndicator.ts           # 기술 지표 시리즈 빌드
│   │   ├── usePriceDisplay.ts        # 가격 변동/변동률 계산
│   │   ├── useWebSocket.ts           # Binance WebSocket 연결 관리
│   │   ├── useNewsFeed.ts            # 뉴스 피드 패칭 + 필터링
│   │   └── useTranslate.ts           # 텍스트 번역 + 캐싱
│   │
│   ├── lib/
│   │   ├── api/
│   │   │   ├── coingecko.ts          # CoinGecko REST API 클라이언트
│   │   │   ├── news.ts               # 뉴스 API 클라이언트
│   │   │   └── translate.ts
│   │   │
│   │   ├── websocket/
│   │   │   └── dataFeeder.ts         # Binance 실시간 스트림 처리
│   │   │
│   │   ├── indicators/               # 기술적 지표 계산 엔진
│   │   │   ├── sma.ts
│   │   │   ├── ema.ts
│   │   │   ├── rsi.ts
│   │   │   ├── macd.ts
│   │   │   ├── bollinger.ts
│   │   │   ├── signals.ts            # 매수/매도 시그널 생성 로직
│   │   │   └── index.ts
│   │   │
│   │   └── math/
│   │       └── precision.ts          # Decimal.js 정밀도 유틸
│   │
│   └── types/                        # TypeScript 타입 정의
│       ├── market.ts
│       ├── chart.ts
│       ├── indicator.ts
│       └── workspace.ts
│
└── public/
    └── screenshots/                  # README 이미지
```

---

## 커스텀 훅

총 **11개**의 커스텀 훅으로 관심사를 분리하고, 순수 함수 추출 + 의존성 주입 패턴을 적용하여 테스트 가능성을 높였습니다.

### 데이터 패칭

| 훅                | 역할                                                     | 주요 특징                                                             |
| ----------------- | -------------------------------------------------------- | --------------------------------------------------------------------- |
| `useMarketData`   | CoinGecko 시장 데이터 + 글로벌 통계 병렬 패칭            | 자동 폴링 (기본 60초), fetcher 주입 가능                              |
| `useCandleLoader` | 캔들 초기 로드 + 스크롤 시 과거 데이터 lazy-load         | 중복 요청 방지, fetcher 주입 가능                                     |
| `useNewsFeed`     | 암호화폐 뉴스 패칭 + 필터링 (hot/rising/bullish/bearish) | 자동 갱신 (120초), 수동 refresh 지원                                  |
| `useWebSocket`    | Binance WebSocket 실시간 캔들 스트리밍                   | `useWebSocketCore` (순수) + 스토어 연동 래퍼 분리, socketFactory 주입 |

### 데이터 가공

| 훅                | 역할                                          | 주요 특징                             |
| ----------------- | --------------------------------------------- | ------------------------------------- |
| `useIndicators`   | 캔들 데이터 → SMA/EMA/RSI/MACD/BB 시리즈 빌드 | 순수 함수 `buildIndicatorSeries` 추출 |
| `usePriceDisplay` | 캔들 데이터 → 가격 변동액/변동률 계산         | 순수 함수 `computePriceDisplay` 추출  |
| `useMarketStats`  | 코인 목록 → Top 3 상승/하락 종목              | 순수 함수 `computeMarketStats` 추출   |
| `useTickerFilter` | 코인 목록 + 검색어 → 필터링 결과 (최대 50개)  | 순수 함수 `filterCoins` 추출          |

### UI / 유틸리티

| 훅              | 역할                                      | 주요 특징                               |
| --------------- | ----------------------------------------- | --------------------------------------- |
| `useTranslate`  | 텍스트 번역 + 캐싱 + 토글                 | 개별 항목별 로딩 상태 관리              |
| `useGridDrag`   | 그리드 아이템 드래그 (포인터 이벤트 기반) | RAFified 이동, 그리드 스냅, 포인터 캡처 |
| `useGridResize` | 그리드 아이템 8방향 리사이즈              | RAFified 이동, 그리드 제약, 포인터 캡처 |

### 설계 원칙

- **순수 함수 추출** — 대부분의 훅이 순수 계산 함수(`compute*`, `build*`, `filter*`)를 별도 export하여 스토어 없이 단위 테스트 가능
- **의존성 주입** — 네트워크 의존 훅(`useMarketData`, `useCandleLoader`, `useWebSocket`, `useNewsFeed`)은 fetcher/factory를 인자로 받아 모킹 용이
- **메모이제이션** — `useMemo`/`useCallback`을 활용하여 불필요한 재계산/재렌더링 방지
- **스토어 분리** — `useWebSocketCore` 등 코어 로직과 Zustand 연동 래퍼를 분리하여 결합도 최소화

---

## 데이터 흐름

```
[ Binance WebSocket ]
        │
        ▼
  dataFeeder.ts  ──▶  chartStore  ──▶  CandlestickChart
                                   ├──▶  Indicators (SMA/EMA/RSI/MACD/BB)
                                   └──▶  Signals (Buy/Sell markers)

[ CoinGecko REST API ]
        │
        ▼
  useMarketData  ──▶  marketStore  ──▶  TickerList
                                   ├──▶  MarketOverview
                                   └──▶  MarketTreemap

[ User Layout Edit ]
        │
        ▼
  workspaceStore  ──▶  GridLayout  ──▶  localStorage
```

---

## 기술적 보조지표

| 지표                              | 유형   | 주요 파라미터            |
| --------------------------------- | ------ | ------------------------ |
| **SMA** — 단순이동평균            | 추세   | 기간 (period)            |
| **EMA** — 지수이동평균            | 추세   | 기간 (period)            |
| **RSI** — 상대강도지수            | 모멘텀 | 기간, 과매수/과매도 레벨 |
| **MACD**                          | 모멘텀 | fast, slow, signal 기간  |
| **Bollinger Bands** — 볼린저 밴드 | 변동성 | 기간, 표준편차 배수      |

---

## 워크스페이스 프리셋

| 프리셋       | 구성                                  |
| ------------ | ------------------------------------- |
| **Trading**  | 대형 캔들스틱 차트 중심 + 지표 패널   |
| **Overview** | 차트 + 티커 리스트 + 시장 통계 균형형 |
| **Analysis** | 트리맵 + 뉴스 + 다중 지표 분석형      |

---

## 반응형 지원

| 환경               | 레이아웃                            |
| ------------------ | ----------------------------------- |
| 데스크탑 (1280px+) | 사이드바 + 헤더 + 32컬럼 그리드     |
| 태블릿 (768px~)    | 사이드바 축소 + 적응형 그리드       |
| 모바일 (~767px)    | 하단 탭 내비게이션 + 단일 컬럼 스택 |

---

## 시작하기

### 요구 사항

- Node.js 20+

### 설치 및 실행

```bash
git clone https://github.com/your-username/finscope.git
cd finscope
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) 접속

### 빌드

```bash
npm run build
npm start
```

### 환경 변수

기본값은 `.env`에 커밋되어 있어 별도 설정 없이 바로 실행 가능합니다.
엔드포인트를 변경하려면 `.env.local`을 생성하여 오버라이드합니다:

```bash
cp .env .env.local
# .env.local에서 필요한 값만 수정
```

| 변수명                              | 기본값                                | 설명                     |
| ----------------------------------- | ------------------------------------- | ------------------------ |
| `NEXT_PUBLIC_COINGECKO_BASE_URL`    | `https://api.coingecko.com/api/v3`    | CoinGecko REST API       |
| `NEXT_PUBLIC_BINANCE_REST_BASE_URL` | `https://api.binance.com/api/v3`      | Binance REST API (Kline) |
| `NEXT_PUBLIC_BINANCE_WS_BASE_URL`   | `wss://stream.binance.com:9443/ws`    | Binance WebSocket 스트림 |
| `NEXT_PUBLIC_CRYPTOPANIC_BASE_URL`  | `https://cryptopanic.com/api/free/v1` | CryptoPanic 뉴스 API     |
| `NEXT_PUBLIC_TRANSLATE_BASE_URL`    | `https://translate.googleapis.com`    | Google Translate API     |

> `.env`는 git에 커밋됩니다 (공개 엔드포인트만 포함). 비밀 키는 반드시 `.env.local`에 넣으세요.

---

## 라이선스

[MIT](LICENSE)
