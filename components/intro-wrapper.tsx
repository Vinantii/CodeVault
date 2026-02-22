'use client';

import React, { useEffect, useState } from 'react';

export default function IntroWrapper({
  intro,
  children,
}: {
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      setIsDone(true);
      document.body.style.overflow = 'auto';
    }, 6500);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <>
      {/* Intro remains on top using z-index until finished */}
      {!isDone && (
        <div className="fixed inset-0 z-[100] bg-black">
          {intro}
        </div>
      )}

      {/* The Main Content renders IMMEDIATELY. 
         We hide it from the user's view but keep it in the DOM 
         so the browser can pre-render the Hero and Globe.
      */}
      <div className={!isDone ? "invisible h-0 overflow-hidden" : "visible"}>
        {children}
      </div>
    </>
  );
}