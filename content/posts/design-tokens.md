---
title: "디자인 토큰으로 일관성 유지하기"
category: "Design"
date: "2026-07-03"
excerpt: "색상은 CSS 변수 토큰으로만 관리합니다. 컴포넌트는 hex를 직접 쓰지 않습니다."
---

## 토큰이 단일 소스

모든 색상은 `globals.css`의 CSS 변수로 정의됩니다.

```css
:root {
  --color-bg: #ffffff;
  --color-accent: #2563eb;
}
.dark {
  --color-bg: #0d1117;
  --color-accent: #58a6ff;
}
```

## 규칙

- 컴포넌트에서 hex 색상 직접 사용 금지
- 라이트/다크 값은 `:root` / `.dark` 한 곳에서만 정의
- 새 색상이 필요하면 토큰을 먼저 추가하고 `docs/ui/design-system.md`에 기록

이 규칙 덕분에 사용자가 나중에 색상 가이드를 주면 **토큰 값만 교체**하면 전체 사이트에 반영됩니다.
