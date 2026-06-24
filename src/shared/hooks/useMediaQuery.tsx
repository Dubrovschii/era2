'use client';

import { useMediaQuery } from 'react-responsive';
import { useEffect, useState } from 'react';
export const useAppMediaQuery = () => {
  const [mounted, setMouted] = useState(false);

  useEffect(() => {
    setMouted(true);
  }, []);
  const isDesktop = useMediaQuery({ minWidth: 1024 });
  const isTablet = useMediaQuery({ minWidth: 481, maxWidth: 1023 });
  const isMobile = useMediaQuery({ minWidth: 320, maxWidth: 480 });
  if (!mounted) {
    return {
      isDesktop: false,
      isTablet: false,
      isMobile: false,
      mounted: false,
    };
  }
  return {
    isDesktop,
    isTablet,
    isMobile,
    mounted,
  };
};
