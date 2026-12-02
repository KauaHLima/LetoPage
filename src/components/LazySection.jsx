import { Suspense, lazy, useEffect, useRef, useState } from 'react';

const MotionProvider = lazy(() => import('./MotionProvider'));

export default function LazySection({ id, minHeight = 520, children }) {
  const hostRef = useRef(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (shouldRender) return undefined;

    if (window.location.hash) {
      setShouldRender(true);
      return undefined;
    }

    const handleHashChange = () => {
      setShouldRender(true);
    };
    window.addEventListener('hashchange', handleHashChange);

    const el = hostRef.current;
    if (!el) {
      return () => window.removeEventListener('hashchange', handleHashChange);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: '260px 0px' }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [shouldRender]);

  if (shouldRender) {
    return (
      <Suspense
        fallback={
          <div
            id={id}
            style={{ minHeight }}
            aria-hidden="true"
            className="w-full"
          />
        }
      >
        <MotionProvider>{children}</MotionProvider>
      </Suspense>
    );
  }

  return (
    <div
      ref={hostRef}
      id={id}
      style={{ minHeight, scrollMarginTop: '5.5rem' }}
      aria-hidden="true"
      className="w-full"
    />
  );
}
