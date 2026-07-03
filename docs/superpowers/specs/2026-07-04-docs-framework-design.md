# DHWeb 문서 프레임워크 설계

DHWeb(Next.js + 마크다운 기반 블로그/컨텐츠 사이트)의 **문서 기반 개발 프레임워크** 설계.
일관성 있는 UI 수정과 orchestrator↔subagent 반복 개발이 가능하도록 docs 구조·규칙·에이전트를 정의한다.

이 문서는 **뼈대(구조) 설계**다. 색상·폰트·디자인 가이드·참고 reference 등 세부 규칙은 이후 각 위치에 삽입한다.

---

## 1. 목표

- 블록 배치·상단 탭·카테고리·라이트/다크·컨텐츠 배치에 대한 **규칙을 md로 명시**하여 누가 수정해도 일관성 유지
- subagent가 **최소한의 가이드 문서만** 읽고 개발 진행 (도메인 폴더 + `common/`)
- **orchestrator(Opus)가 요구를 집요하게 파악 → 태스크 생성 → implementer(Sonnet) 구현 → reviewer(Opus) 검토 → 품질 만족까지 반복**
- superpowers(설계·실행·TDD) + gstack(리뷰·QA·배포) 스킬 활용
- GitHub(김다회 계정) push → 이후 Cloudflare 도메인 연결

## 2. 기술 성격 (확정)

| 항목 | 결정 |
|------|------|
| 사이트 종류 | 블로그/컨텐츠 사이트 (카테고리 = 상단 탭, 컨텐츠 계속 추가) |
| 기술 스택 | 프레임워크 (Next.js 등) |
| 컨텐츠 소스 | 마크다운 파일 |
| 테마 | 라이트/다크 모드 |
| 호스팅 | GitHub → Cloudflare |

## 3. docs 구조

```
DHWeb/
├── CLAUDE.md                  ← 진입점: 5분 파악 + 파일맵 + 라우팅 + 오케스트레이션 요약
├── docs/
│   ├── index.md               ← 전체 문서 지도 (파일별 목적·대상 독자)
│   ├── prod.md                ← 제품 스펙: 사이트 목적, 카테고리 체계, 페이지 구성
│   ├── orchestration.md       ← ★오케스트레이션 허브: 요구파악→태스크→개발→리뷰 반복 루프
│   ├── contributing.md        ← 폴더/파일/문서 구조 규칙, 명명, 동기화 의무
│   ├── backlog.md             ← 보류 개발 항목 (세션 간 유지)
│   ├── common/
│   │   ├── coding.md          ← 공통 코딩 규칙 (Next.js/TS/React 컨벤션, 폴더구조)
│   │   └── stack.md           ← 기술 스택 + superpowers/gstack 스킬 라우팅
│   ├── ui/                    ← ★디자인 일관성의 핵심
│   │   ├── design-system.md   ← 색상 토큰·타이포·간격·breakpoint (색상/폰트 가이드 삽입 위치)
│   │   ├── layout.md          ← 블록 배치 규칙, 상단 탭, 그리드, 페이지 골격
│   │   ├── components.md      ← 컴포넌트 카탈로그 (카드, 탭바, 네비, 토글…)
│   │   └── theme.md           ← 라이트/다크 모드 규칙, 토글 동작, 토큰 매핑
│   ├── content/              ← ★마크다운·카테고리
│   │   ├── authoring.md       ← 글 작성 규칙, 파일 배치
│   │   ├── frontmatter.md     ← frontmatter 스키마 (title, category, date, tags…)
│   │   └── categories.md      ← 카테고리 분류 체계 (상단 탭과 매핑)
│   ├── review/              ← 검토 subagent 기준
│   │   ├── review-ui.md       ← UI/디자인 리뷰 기준
│   │   ├── review-content.md  ← 콘텐츠/구조 리뷰 기준
│   │   └── review-code.md     ← 코드 품질 리뷰 기준
│   ├── qa.md                  ← QA 전략, 반응형/접근성 체크 (1파일 → 플랫)
│   ├── deploy.md              ← GitHub → Cloudflare 배포, DNS, 도메인 연결 (1파일 → 플랫)
│   └── dev_his/
│       ├── summary-YYYY-MM.md ← 월별 완료 요약
│       └── {항목}-{날짜}.md    ← 건별 상세
├── reference/                 ← 참고 자료 (디자인 레퍼런스 등, 사용자 제공 예정)
└── .claude/
    └── agents/                ← ★subagent 정의 (모델 고정)
        ├── implementer.md     (Sonnet: 구현, 지정된 최소 문서만 참조)
        └── reviewer.md        (Opus: review/ 기준 품질 판정·피드백)
```

## 4. 설계 원칙 (docs-sample 계승)

- docs 최대 깊이 **3단계**, 파일명 `kebab-case`, 도메인 폴더는 **2파일 이상일 때만** 생성 (1파일이면 `docs/` 루트에 플랫)
- **단일 소스 원칙** — 같은 정보를 2곳에 쓰지 않는다. 중복 시 `See [file]` 참조로 대체
- 각 md는 **간결하되 "반드시 지켜야 할 규칙"은 명시** — subagent가 최소 문서만 읽고 일관성 유지
- subagent는 **자기 도메인 폴더 + `common/` 만** 참조. 어떤 md를 볼지는 orchestrator가 파견 시 구체 지정
  - 예: "docs/ui/layout.md, docs/ui/design-system.md, common/coding.md 읽고 상단 탭 구현해"
- 코드 수정 시 **관련 문서 동기화 의무** (같은 커밋/PR)

## 5. 오케스트레이션 흐름 (`docs/orchestration.md`)

```
① 요구 파악    메인 Opus 세션이 집요하게 질문 (brainstorming 스타일)
② 태스크 생성  Opus: index.md 확인 → 태스크별 [참조 md + 담당 에이전트 + 복잡도] 지정
③ 구현         implementer(Sonnet): 지정된 도메인 md + common/ 만 읽고 TDD 구현
④ 검토         reviewer(Opus): review/ 기준으로 검토 → 구체 피드백
⑤ 반복         피드백 반영 → 재검토 … ★품질 게이트 통과할 때까지
⑥ 검증         gstack /review + /qa
⑦ 배포         gstack /ship (deploy.md, Cloudflare)
⑧ 이력         dev_his/ 기록 + backlog.md 갱신
```

## 6. 에이전트 구성 (`.claude/agents/`)

**설계 판단:** 오케스트레이터는 별도 subagent가 아니라 **메인 Opus 세션** 자체다. subagent는 다른 subagent를 파견할 수 없으므로, 오케스트레이터를 subagent로 만들면 implementer/reviewer 파견이 불가능하다. 따라서 오케스트레이터 역할은 `docs/orchestration.md` + `CLAUDE.md`에 playbook으로 문서화하고, 메인 세션이 실행한다.

| 주체 | 모델 | 역할 |
|------|------|------|
| 메인 세션 | Opus | **오케스트레이터** — orchestration.md 따라 요구파악·태스크생성·파견·품질게이트 |
| `.claude/agents/implementer.md` | **Sonnet** | 구현 — 지정된 최소 문서만 읽고 개발 (TDD) |
| `.claude/agents/reviewer.md` | **Opus** | 검토 — review/ 기준 품질 판정·피드백 (판단 역할이라 Opus) |

→ "태스크 생성 = Opus / 개발 = Sonnet" 요구사항 충족.

## 7. 세부 자료 삽입 위치 (사용자 제공 예정)

| 제공 자료 | 삽입 위치 |
|-----------|-----------|
| 색상 가이드, 폰트 | `docs/ui/design-system.md` |
| 디자인 가이드 (블록/탭 배치) | `docs/ui/layout.md`, `docs/ui/theme.md` |
| 참고 reference | `reference/` + `docs/prod.md`에서 링크 |
| 카테고리 목록 | `docs/content/categories.md` |

## 8. 범위 (Scope)

**이번 설계에 포함:**
- docs 폴더 구조 + 각 md 뼈대(필수 규칙 명시) 생성
- `.claude/agents/` implementer·reviewer 정의
- CLAUDE.md 진입점 작성
- git 초기화 + 김다회 계정 repository 생성 및 push

**이번 설계에서 제외 (이후 단계):**
- 실제 사이트 코드(Next.js 스캐폴딩)
- 색상/폰트/디자인 세부 값 (사용자 제공 후)
- Cloudflare 도메인 실제 연결 (repo push 후)
