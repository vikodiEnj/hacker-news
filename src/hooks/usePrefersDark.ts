import { useEffect, useState } from "react";

const QUERY = "(prefers-color-scheme: dark)";

// следит за тёмной темой в настройках системы
export const usePrefersDark = (): boolean => {
  const [isDark, setIsDark] = useState(() => window.matchMedia(QUERY).matches);

  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const onChange = (e: MediaQueryListEvent) => setIsDark(e.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return isDark;
};
