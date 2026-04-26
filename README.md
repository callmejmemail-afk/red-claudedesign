# Holmes Red Myeongdong — Marketing Analytics Dashboard

분산된 마케팅 채널(인스타·네이버·구글·OTA·리뷰 플랫폼·AI 검색) 데이터를 단일 화면에 통합해 **CMO의 채널별 예산 재배분 / 콘텐츠 전략 / 시즌 캠페인 / 서비스 개선** 의사결정을 지원하는 대시보드.

> 포트폴리오 프로젝트. 모든 데이터는 더미.

## 4개 View

| 경로 | View | 사용자 |
|------|------|--------|
| `/v1` | 경영 요약 | 임원·예산 설득 |
| `/v2` | 채널 성과 | CMO 의사결정 |
| `/v3` | SNS·콘텐츠 | 팀원 실행 |
| `/v4` | 리뷰·AEO | 브랜드 관리 |

각 View: 4~5 KPI 카드 + 3~4 차트 + 규칙 기반 AI 인사이트 패널.

## 스택

- **Next.js 14** (App Router) + TypeScript 5
- **Tailwind CSS 3** — 브랜드 토큰 (Holmes Red `#C8102E`, Black `#1A1A1A`)
- **Recharts 2.x** — 모든 차트
- **Supabase** — 프로덕션 데이터 레이어 (현재 fixtures, 환경변수 설정 시 자동 전환)
- **date-fns**, **Pretendard** 한글 폰트

## 실행

```bash
npm install
npm run dev    # http://localhost:3000 → /v1로 redirect
npm run build  # 4개 라우트 동적 렌더, type-check 포함
```

기간 셀렉트 변경 시 URL `?period=...` 갱신, 페이지가 서버에서 재렌더.

## 데이터 레이어

현재 차트-레벨 픽스처(`src/lib/data.ts`) 기반. `src/lib/queries.ts`가 async 함수로 래핑.

**Supabase 연결**:
1. Supabase 프로젝트 생성 → `supabase/schema.sql` 실행
2. Studio Table Import 또는 `\copy`로 `supabase/seed/*.csv` 적재
3. `.env.local` 생성 (`.env.local.example` 복사) → URL/anon key 입력
4. `src/lib/queries.ts`의 각 함수 `// TODO(supabase)` 블록을 실제 쿼리로 교체

연결 안 된 상태에서는 자동으로 fixtures fallback. 페이지/차트 코드 수정 불필요.

Row-level seed 5종은 `supabase/seed/`에 이미 생성됨:
- `channel_performance.csv` 2,920행 (8채널 × 365일)
- `sns_content.csv` 173행
- `reservation.csv` 2,190행
- `review.csv` 1,460행
- `aeo_tracking.csv` 1,560행

## 디자인 시스템

| 역할 | 토큰 | HEX |
|------|------|-----|
| 브랜드 | `brand-red` | `#C8102E` |
| 헤더·텍스트 | `brand-black` | `#1A1A1A` |
| 배경 | `bg` | `#F8F8F8` |
| 카드 | `surface` | `#FFFFFF` |
| 보조 텍스트 | `muted` | `#6B7280` |
| 상승/하락/경고 | `success` / `danger` / `warning` | `#16A34A` / `#DC2626` / `#D97706` |

**시각 시그니처**:
- KPI 카드 상단 레드 4px 액센트 라인
- AI 인사이트 카드 배경 `#FFF7F7` + 좌측 4px 레드 보더
- 차트 그리드 `strokeDasharray="3 3"`, 색 `#F3F4F6` (점선 옅음)
- 라인 차트 `dot={false}`, 광고비는 dashed muted, 매출은 solid red
- ROAS 막대 임계 색: ≥6 red / ≥3 black / <3 muted
- 색상 외 화살표·아이콘으로 상태 구분 (색맹 접근성)

## 반응형 (PRD §6)

- **데스크톱 (≥1024px)**: 멀티 컬럼 풀 레이아웃 (max 1440px)
- **태블릿 (768~1023px)**: 차트 단일 컬럼, 풀 기능
- **모바일 (<768px)**: KPI 카드만 표시, 헤더/탭 압축

## 폴더 구조

```
src/
├── app/
│   ├── (dashboard)/              # 공통 layout (force-dynamic)
│   │   ├── layout.tsx            # Header + FilterBar + TabNav
│   │   └── v{1,2,3,4}/page.tsx   # 4개 View
│   ├── layout.tsx · page.tsx     # 루트 + redirect
│   └── globals.css
├── components/
│   ├── header · filter-bar · tab-nav · kpi-card · chart-card · insight-panel
│   └── charts/                    # 13개 차트 컴포넌트 (모두 "use client")
├── lib/
│   ├── data.ts                    # 차트-레벨 픽스처 + parsePeriod
│   ├── queries.ts                 # ★ Supabase 스왑 포인트
│   ├── supabase.ts                # 클라이언트 팩토리
│   ├── insights.ts                # 규칙 기반 인사이트 (View 1~4)
│   ├── tokens.ts · format.ts · cn.ts
└── types/data.ts                  # PRD §3 row 타입

supabase/
├── schema.sql                     # 5개 테이블 + 인덱스
└── seed/                          # row-level CSV 5종

docs/
└── PRD.md                         # 전체 사양 (진실의 원천)
```

## 라이선스

Portfolio / 학습 목적. 실제 Holmes Red 명동 호텔과 무관한 더미 시뮬레이션.
