---
title: "타이포그래피와 폰트 토큰"
category: "Design"
date: "2026-06-30"
excerpt: "폰트도 토큰으로 관리합니다. 현재는 Pretendard를 기본값으로 사용합니다."
---

## 폰트 토큰

폰트 패밀리는 `--font-sans` 토큰으로 정의하고 Tailwind `font-sans`로 참조합니다.

```css
:root {
  --font-sans: 'Pretendard', system-ui, sans-serif;
}
```

## 규칙

- 본문/제목 모두 토큰 기반 폰트 사용
- 사용자가 폰트 가이드를 주면 토큰 값과 CDN 링크만 교체
- 세부 규칙은 `docs/ui/design-system.md`에 기록

현재는 한글 가독성이 좋은 Pretendard를 CDN으로 로드하고 있습니다.
