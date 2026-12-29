'use client';

import dynamic from 'next/dynamic';

/**
 * Three.js is heavy, so the scene loads as its own chunk after the page
 * is interactive instead of riding in the homepage first load. The
 * placeholder reserves the same space, so nothing shifts when it lands.
 */
export const SystemSceneLazy = dynamic(
  () => import('./SystemScene').then((mod) => mod.SystemScene),
  {
    ssr: false,
    loading: () => (
      <figure className="overflow-hidden rounded-panel border border-border bg-card">
        <div className="flex aspect-[4/3] w-full items-center justify-center sm:aspect-[16/9] lg:aspect-[21/9]">
          <span className="font-mono text-xs text-muted">Loading the system diagram</span>
        </div>
        <figcaption className="border-t border-border px-5 py-4 font-mono text-xs text-muted">
          One system, end to end
        </figcaption>
      </figure>
    )
  }
);
