'use client';

import { useEffect, useState } from 'react';

// Toggles the `.dark` class on <html> and persists the choice.
// Initial state is read from the class set by the inline script in layout.
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {}
  }

  return (
    <button
      onClick={toggle}
      aria-label="라이트/다크 모드 전환"
      className="rounded-full p-2 text-muted transition hover:bg-surface"
    >
      {dark ? '☀️' : '🌙'}
    </button>
  );
}
