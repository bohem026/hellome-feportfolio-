# HelloMe - GitHub 레포지토리 기반 AI 포트폴리오 아카이빙 플랫폼

> GitHub 레포지토리 메타데이터와 커밋 이력을 자동으로 동기화하고, 생성형 AI 기반 README 요약 및 Fact-based 트러블슈팅 리포트 생성·CMS 관리를 지원하는 프론트엔드 아카이빙 플랫폼

🔗 **배포 사이트 : [hellome-feportfolio.vercel.app/](https://hellome-feportfolio.vercel.app/)**

🔗 **GitHub Repository : [github.com/bohem026/HelloMe](https://github.com/bohem026)**

---

## 1. 프로젝트 소개

### 📌 프로젝트 개요

**HelloMe**는 정적인 포트폴리오 사이트의 한계를 넘어, 실제 **GitHub 레포지토리 데이터와 커밋 이력을 기반으로 살아있는 개발 아카이브를 구축**하기 위해 설계한 웹 플랫폼입니다.

단순히 프로젝트 소개 텍스트를 수동으로 하드코딩하는 방식 대신, 관리자 CMS 콘솔에서 GitHub 레포지토리 URL을 연동하면 메타데이터와 커밋 로그를 자동으로 수집합니다. 이후 **OpenAI API**를 통해 README 핵심 요약과 실제 커밋 내역에 근거한 트러블슈팅 리포트를 자동 생성·저장할 수 있도록 구현했습니다.

또한 **Swiss Modern Editorial** 디자인 시스템을 기반으로 그리드, 타이포그래피 위계, 인터랙티브 터미널 소개 및 채용·협업 응대용 AI 어시스턴트까지 통합했습니다.

### 🎯 주요 목표

- **GitHub REST API 연동**을 통한 레포지토리 메타데이터 및 커밋 이력 자동 동기화
- **OpenAI API + Edge Functions** 기반 README 요약 및 Fact-based 트러블슈팅 자동 생성
- **관리자 권한**을 통한 프로젝트 등록·수정·발행 상태 제어
- **Swiss Modern Editorial** 고대비 디자인 시스템 및 반응형 아카이브 UI 구축
- **AI Contact Assistant**를 통한 프로젝트 및 협업 문의 실시간 응대 인터페이스 구현
- **Custom Hooks 패턴**을 통한 유지보수성 극대화
- 웹 표준·접근성·SEO·성능을 고려한 프로덕션 레벨 최적화

---

## 2. 개발 기간

| 구분               | 기간                            |
| ------------------ | ------------------------------- |
| 프로젝트 기간 | **2026.09.01 ~ 2026.11.30**     |
| 프로젝트 유형      | **개인 프로젝트** |

```mermaid
gantt
    title HelloMe 프로젝트 개발 일정
    dateFormat  YYYY-MM-DD
    axisFormat  %m/%d

    section 기획 및 디자인 시스템
    아키텍처 설계 및 DB 스키마 정의 :plan1, 2026-09-01, 7d
    Swiss Editorial 디자인 시스템 정립 :des1, 2026-09-08, 10d

    section 백엔드 & AI 파이프라인
    Supabase DB / RLS / Storage 구축 :back1, 2026-09-18, 10d
    GitHub REST API 동기화 파이프라인 :back2, 2026-09-28, 12d
    Edge Functions & OpenAI 연동     :back3, 2026-10-10, 14d

    section 프론트엔드 & CMS
    Main / About / Works 페이지 구현 :front1, 2026-10-24, 18d
    CMS 콘솔 및 AI Contact 챗봇 구현 :front2, 2026-11-11, 14d

    section 고도화 및 배포
    인터랙션 고도화 및 반응형 검증   :test, 2026-11-25, 8d
```

---

## 3. 개발자 소개 및 담당 역할

| 이름       | 담당 영역                                      | 주요 담당 기능                                                                                      |
| ---------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| **주&nbsp;&nbsp;후&nbsp;&nbsp;산** | **기획 · 디자인 · Frontend · Serverless** | 전체 서비스 기획, Swiss Editorial UI 시스템, Next.js App Router 아키텍처, Supabase DB·RLS·Edge Functions, GitHub & OpenAI 파이프라인 |

---

## 4. 기술 스택

| 분류                       | 기술                                     |
| -------------------------- | ---------------------------------------- |
| **Frontend**               | Next.js (App Router), React, TypeScript  |
| **Styling**                | Modular SCSS, CSS Custom Properties      |
| **Backend / Database**     | Supabase (PostgreSQL, Row Level Security) |
| **Authentication**         | Supabase Auth (GitHub / Admin 권한 제어) |
| **Storage**                | Supabase Storage                         |
| **Serverless**             | Supabase Edge Functions (Deno)           |
| **External API & AI**      | GitHub REST API, OpenAI API              |
| **Deploy**                 | Vercel                                   |
| **Version Control**        | Git, GitHub                              |

---

## 5. 주요 기능

### 🏠 메인 페이지 (`Index`)

- **Swiss Editorial 히어로 & 키네틱 키워드**: 핵심 개발 키워드 롤링 및 고대비 타이포그래피 레이아웃
- **인터랙티브 터미널 도시에(`Dossier Terminal`)**: 개발자 정체성, 학력·부트캠프 이력, 엔지니어링 역량, 프로덕트 딜리버리 철학을 타이핑 애니메이션으로 순차 출력
- **주요 아카이브 프리뷰**: Supabase에 `PUBLISHED` 상태로 게시된 최신 프로젝트 실시간 연동 및 상세 페이지 라우팅
- **엔지니어링 FAQ 아코디언**: 설계 원칙, 풀스택 오너십, 트러블슈팅 확인 경로 및 협업 문의 동선 안내

### 👤 개발자 소개 (`About`)

- **엔지니어링 철학 및 핵심 지표(`Metrics Grid`)**: `IntersectionObserver` 기반 숫자 슬롯머신(`SlotNumber`) 롤링 애니메이션과 실제 게시 프로젝트 개수 동적 바인딩
- **그룹형 개발 연혁 타임라인(`Experience Timeline`)**: 개인 프로젝트, 부트캠프 팀 프로젝트, 게임 개발 교육 과정, 자격증 이력을 스크롤 위치 기반 포커스 스포트라이트 효과와 함께 시각화
- **기술 스택 매트릭스(`Capable Technologies`)**: Frontend Core, Backend & AI, Tools & Workflow, Side Stack(Unity·UE5·C++·C#) 카테고리별 시각화
- **원클릭 이메일 복사(`Direct Electronic Dispatch`)**: 이메일 클릭 시 클립보드 복사 및 모노크롬 토스트 피드백 제공

### 📂 프로젝트 아카이브 (`Works` & `Work Detail`)

- **듀얼 뷰 모드 전환**: 시각적 썸네일 중심의 `:: GRID` 모드와 메타데이터 중심의 `= TABLE` 모드 지원
- **디바운스 검색 & 동적 카테고리 필터**: `useDebounce` 기반 실시간 검색과 DB 카테고리 태그를 자동 집계하는 커스텀 드롭다운 필터
- **동적 엔지니어링 통계**: 게시된 레포지토리 수, 고유 기술 스택 수, 라이브 배포 수 및 4대 역량 비중 프로그레스 바 자동 산출
- **프로젝트 상세 페이지**: 프로젝트 개요, 기술 스택, AI 요약 리포트, 커밋 기반 트러블슈팅 로그, GitHub 레포지토리 및 라이브 데모 링크 제공

### 🤖 AI 협업 어시스턴트 (`Contact Assistant`)

- **실시간 질의응답 챗봇**: 방문자·채용 담당자가 기술 스택, 프로젝트 경험, 협업 가능 여부 등을 질문하면 포트폴리오 컨텍스트 기반으로 즉각 응답
- **추천 질문 퀵 프롬프트**: 원클릭으로 주요 역량 및 연락 정보를 조회할 수 있는 가이드 버튼 제공

### 🛠️ 관리자 페이지 (`CMS Console`)

- **관리자 인증 가드**: Supabase Auth 및 RLS 정책을 활용한 관리자 전용 접근 제어
- **GitHub 레포지토리 자동 파싱**: 레포지토리 URL 입력 시 기본 정보, 언어 통계, Stars, 커밋 로그 자동 동기화
- **AI 콘텐츠 자동 생성**: README 요약 및 커밋 이력 기반 트러블슈팅 초안 자동 생성·편집
- **발행 및 미디어 관리**: 프로젝트 썸네일 Supabase Storage 업로드 및 `DRAFT` / `PUBLISHED` 상태 전환

---

## 6. 트러블 슈팅

| 문제                                     | 원인                                                                                                     | 해결                                                                                                                     |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **AI 및 GitHub API 토큰 노출 위험**      | 클라이언트(브라우저)에서 외부 API를 직접 호출할 경우 Secret Key가 네트워크 탭에 노출될 수 있음            | API 호출 로직을 Supabase Edge Functions로 분리하여 서버 환경 변수로만 인증 처리                                |
| **AI 트러블슈팅 환각(Hallucination) 방지** | 단순 프롬프트만으로 트러블슈팅을 생성하면 실제 구현과 무관한 일반론적 텍스트가 생성될 위험이 있음        | GitHub REST API로 수집한 실제 커밋 메시지와 변경 이력을 컨텍스트로 주입해 근거 기반 리포트 생성          |
| **타임라인 스크롤 포커스 누락 현상**     | 동일한 그룹 ID 중복 및 높이가 낮은 단일 프로젝트 카드가 좁은 Intersection 밴드를 빠르게 통과해 감지 누락 | 각 타임라인 그룹에 고유 ID를 부여하고, 뷰포트 중앙 기준선과의 거리를 `requestAnimationFrame`으로 계산해 100% 순차 강조 |
| **다크모드 시스템 설정 간섭으로 인한 대비 저하** | OS 다크모드 활성화 시 전역 배경색이 어둡게 전환되며 라이트 캔버스(`#faf9f6`) 타이포그래피와 충돌 발생    | 라이트 에디토리얼 캔버스 토큰을 명시적으로 고정하고 각 페이지 컨테이너 스코프 스타일을 격리해 일관된 고대비 가독성 확보  |
| **동적 통계 지표와 하드코딩 데이터 불일치** | 프로젝트가 새로 게시될 때마다 About·Works 페이지의 숫자 지표를 수동으로 수정해야 하는 비효율 발생      | `useProjects` 패칭 결과에서 프로젝트 수, 고유 스택 수, 분야별 비중(%)을 `useMemo`로 실시간 집계하여 `SlotNumber`에 바인딩 |
| **뷰(UI)와 비즈니스 로직 결합도 증가**   | 데이터 패칭, 디바운스 필터링, 옵저버 로직이 페이지 컴포넌트에 혼재되어 가독성과 재사용성이 저하됨         | `useMainPage`, `useAboutPage`, `useWorksPage` 커스텀 훅으로 상태·사이드 이펙트를 완전히 분리하여 선언적 JSX 구조 유지   |

---

## 7. 웹 품질 및 최적화

### ✅ 웹 표준 및 시맨틱 마크업

- `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>` 등 시맨틱 태그 기반 문서 구조화
- W3C HTML/CSS 유효성 기준 준수 및 불필요한 중첩 DOM 최소화

### ✅ 웹 접근성

- 키보드 내비게이션 및 포커스 가시성 보장
- 드롭다운(`aria-expanded`, `aria-haspopup`, `role="listbox"`), 토스트 알림(`role="status"`, `aria-live="polite"`) 등 ARIA 속성 적용
- 고대비 모노크롬 컬러 시스템(`#111111` / `#faf9f6`)을 통한 텍스트 명도 대비 확보

### ✅ 성능 최적화

- **View / Logic 분리 패턴**: Custom Hooks 기반 상태 격리 및 `useMemo` / `useCallback`을 통한 불필요한 리렌더링 방지
- **검색 Debouncing**: `useDebounce` 훅 적용으로 입력 중 과도한 필터링 연산 억제
- **GPU 가속 애니메이션**: `transform`과 `opacity` 중심의 슬롯머신 롤링 및 스크롤 리빌 애니메이션 구현
- **비동기 로딩 UX**: 데이터 패칭 중 레이아웃 흔들림을 방지하는 로딩 상태 및 조건부 렌더링 처리

### ✅ SEO & 브랜딩

- Next.js Metadata API(`title.template`, `description`, `openGraph`)를 활용한 페이지별 동적 타이틀 관리
- 브랜드 아이덴티티를 반영한 커스텀 벡터 Favicon(`src/app/icon.svg`) 및 헤더 로고 시스템 적용

---

## 8. 폴더 구조

```text
src/
├── app/                                # Next.js App Router 엔트리 및 라우트 정의
│   ├── layout.tsx                      # 루트 레이아웃, 전역 폰트(Geist) 및 메타데이터 설정
│   ├── icon.svg                        # HelloMe 브랜드 SVG Favicon
│   ├── globals.css                     # 전역 디자인 토큰 및 베이스 스타일
│   ├── page.tsx                        # 메인 페이지 (/)
│   ├── about/
│   │   └── page.tsx                    # 개발자 소개 페이지 (/about)
│   ├── works/
│   │   ├── page.tsx                    # 프로젝트 아카이브 목록 (/works)
│   │   └── [id]/
│   │       └── page.tsx                # 프로젝트 상세 페이지 (/works/[id])
│   ├── contact/
│   │   └── page.tsx                    # AI 협업 어시스턴트 페이지 (/contact)
│   └── admin/
│       └── page.tsx                    # 관리자 CMS 콘솔 페이지 (/admin)
│
├── components/                         # 페이지 뷰 및 공통 UI 컴포넌트
│   ├── Header/                         # 전역 헤더 및 HelloMe 로고 컴포넌트
│   ├── Footer/                         # 전역 푸터 컴포넌트
│   ├── MainPage/                       # 메인 페이지 뷰 (MainPage.tsx, MainPage.scss)
│   ├── AboutPage/                      # 소개 페이지 뷰 (AboutPage.tsx, AboutPage.scss)
│   ├── WorksPage/                      # 아카이브 페이지 뷰 (WorksPage.tsx, WorksPage.scss)
│   ├── SlotNumber/                     # 숫자 슬롯머신 롤링 애니메이션 컴포넌트
│   └── TechStackIcon/                  # 기술 스택 벡터 아이콘 매핑 컴포넌트
│
├── hooks/                              # 비즈니스 로직 및 상태 관리 커스텀 훅
│   ├── useMainPage.ts                  # 메인 페이지 터미널·FAQ·프리뷰 상태 관리
│   ├── useAboutPage.ts                 # 소개 페이지 스크롤 포커스·지표 파싱·클립보드 복사
│   ├── useWorksPage.ts                 # 아카이브 필터링·드롭다운·동적 통계 집계
│   ├── useProjects.ts                  # Supabase 프로젝트 데이터 패칭 훅
│   └── useDebounce.ts                  # 검색어 입력 디바운스 처리 훅
│
├── constants/                          # 정적 데이터 및 콘텐츠 상수 정의
│   ├── main.tsx                        # 메인 페이지 키워드, 터미널 엔트리, FAQ 상수
│   └── about.ts                        # 프로필 정보, 개발 연혁 타임라인, 기술 스택 상수
│
├── lib/                                # 외부 서비스 클라이언트 설정
│   └── supabase/                       # Supabase Client 및 서버 연동 유틸리티
│
└── types/                              # 프로젝트 전역 TypeScript 인터페이스 정의
```
