'use client';

import React, { useEffect, useState } from 'react';

export default function IntroWrapper({
  intro,
  children,
}: {
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      setShowIntro(false);
      document.body.style.overflow = 'auto';
    }, 6500);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'auto';
    };
  }, []);

  return <>{showIntro ? intro : children}</>;
}