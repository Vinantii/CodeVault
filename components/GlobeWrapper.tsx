'use client';

import dynamic from 'next/dynamic';

const Globe = dynamic(
  () => import('./GlobeDemo').then((mod) => mod.GlobeDemo),
  {
    ssr: false,
    loading: () => <div className="h-[400px] w-full bg-[#1E293B]/10 animate-pulse rounded-2xl" />
  }
);

export default function GlobeWrapper() {
  return <Globe />;
}