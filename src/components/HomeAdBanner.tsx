import React, { useEffect, useRef } from 'react';

const HOME_AD_SCRIPT_SRC =
  '//unfoldedtrade.com/baXgV/s.dXGcl/0DYqW/ct/ueGmk9putZeUwlSkrPwTIc/3EOxT/UPwyM/zLMdtnNtzrcT5FNSTOA-z-N/wS';

interface HomeAdBannerProps {
  enabled: boolean;
}

export const HomeAdBanner: React.FC<HomeAdBannerProps> = ({ enabled }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!enabled || !container) return;

    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    const script = document.createElement('script') as HTMLScriptElement & {
      settings: Record<string, unknown>;
    };
    script.settings = {};
    script.src = HOME_AD_SCRIPT_SRC;
    script.async = true;
    script.referrerPolicy = 'no-referrer-when-downgrade';
    container.appendChild(script);

    return () => {
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <aside
      aria-label="Advertisement"
      className="no-print w-full flex justify-center pt-2 pb-2"
    >
      <div
        ref={containerRef}
        className="w-[300px] h-[100px] max-w-full mx-auto overflow-hidden flex items-center justify-center relative"
      />
    </aside>
  );
};
