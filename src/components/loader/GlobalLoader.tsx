'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import CustomLoader from './index';

export default function GlobalLoader() {
  const pathname = usePathname();
  const prevPathname = useRef(pathname);

  // Start visible on SSR & initial hydration so it covers the screen before UI is painted
  const [shouldRender, setShouldRender] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  // Initial page load: wait until document is ready + brief minimum display, then fade out smoothly
  useEffect(() => {
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    let unmountTimer: ReturnType<typeof setTimeout> | undefined;
    let safetyTimer: ReturnType<typeof setTimeout> | undefined;
    let finished = false;

    const startFadeOut = () => {
      if (finished) return;
      finished = true;

      if (safetyTimer) clearTimeout(safetyTimer);

      // Ensure at least one animation frame has painted the underlying app before revealing it
      requestAnimationFrame(() => {
        setIsFadingOut(true);
        unmountTimer = setTimeout(() => {
          setShouldRender(false);
        }, 300);
      });
    };

    const handleReady = () => {
      // Short minimum duration so the loader never flickers awkwardly
      fadeTimer = setTimeout(startFadeOut, 350);
    };

    if (document.readyState === 'complete') {
      handleReady();
    } else {
      window.addEventListener('load', handleReady, { once: true });
    }

    // Hard safety fallback so the loader can never get stuck
    safetyTimer = setTimeout(startFadeOut, 1800);

    return () => {
      window.removeEventListener('load', handleReady);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (unmountTimer) clearTimeout(unmountTimer);
      if (safetyTimer) clearTimeout(safetyTimer);
    };
  }, []);

  // Subsequent client-side route transitions only (never on initial mount)
  useEffect(() => {
    if (prevPathname.current === pathname) return;
    prevPathname.current = pathname;

    setShouldRender(true);
    setIsFadingOut(false);

    let unmountTimer: ReturnType<typeof setTimeout> | undefined;
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
      unmountTimer = setTimeout(() => {
        setShouldRender(false);
      }, 300);
    }, 250);

    return () => {
      clearTimeout(fadeTimer);
      if (unmountTimer) clearTimeout(unmountTimer);
    };
  }, [pathname]);

  if (!shouldRender) return null;

  return (
    <div
      aria-busy={!isFadingOut}
      aria-live="polite"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-4 bg-slate-50 dark:bg-[#0a0a0f] transition-opacity duration-300 ease-out ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <CustomLoader />
      <span className="font-mono text-xs tracking-widest uppercase text-slate-500 dark:text-white/50">XLR8 ing...</span>
    </div>
  );
}
