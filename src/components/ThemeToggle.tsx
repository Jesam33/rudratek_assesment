'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export const ThemeToggle = () => {
 const { setTheme, resolvedTheme } = useTheme();
 const [mounted, setMounted] = useState(false);

 useEffect(() => {
  setMounted(true);
 }, []);

 if (!mounted) return <div className="w-10 h-10" />;

 const isDark = resolvedTheme === 'dark';

 return (
  <button
   onClick={() => setTheme(isDark ? 'light' : 'dark')}
   className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-[var(--input-bg)] hover:opacity-80 transition-all"
   aria-label="Toggle theme"
  >
   <span className="material-symbols-outlined text-[var(--text-main)] text-xl">
    {isDark ? 'light_mode' : 'dark_mode'}
   </span>
  </button>
 );
};
