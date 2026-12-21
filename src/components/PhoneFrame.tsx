'use client';

import { useState } from 'react';
import { Smartphone } from 'lucide-react';

interface PhoneFrameProps {
  filename: string;
  alt: string;
  label: string;
  accent?: string;
  size?: 'hero' | 'feature' | 'compact';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<PhoneFrameProps['size']>, string> = {
  hero: 'max-w-[300px] sm:max-w-[338px] lg:max-w-[364px]',
  feature: 'max-w-[272px] sm:max-w-[292px]',
  compact: 'max-w-[235px]',
};

export function PhoneFrame({
  filename,
  alt,
  label,
  accent = '#F5A665',
  size = 'feature',
  className = '',
}: PhoneFrameProps) {
  const [missing, setMissing] = useState(false);

  return (
    <div className={`relative mx-auto w-full ${SIZE_CLASSES[size]} ${className}`}>
      {/* Subtle hardware side keys */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-[3px] h-10 w-[3px] rounded-l-sm bg-white/15"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-38 -left-[3px] h-10 w-[3px] rounded-l-sm bg-white/15"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-32 -right-[3px] h-14 w-[3px] rounded-r-sm bg-white/15"
      />

      {/* Outer titanium-style frame */}
      <div className="relative rounded-[2.9rem] border border-white/15 bg-gradient-to-b from-[#232329] via-[#131317] to-[#0E0E11] p-[10px] shadow-[0_32px_90px_rgba(0,0,0,0.82),inset_0_1px_0_rgba(255,255,255,0.16)]">
        {/* Inner screen bezel */}
        <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[2.25rem] border border-white/8 bg-[#09090B]">
          {/* Subtle top camera cutout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-1/2 z-20 flex h-5 w-20 -translate-x-1/2 items-center justify-end rounded-full bg-black/90 px-2 ring-1 ring-white/10"
          >
            <span className="h-2 w-2 rounded-full bg-[#1a1c26] ring-1 ring-white/15" />
          </div>

          {/* Subtle glass reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-white/[0.045] to-transparent"
          />

          {!missing ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`/screenshots/${filename}`}
              alt={alt}
              onError={() => setMissing(true)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3.5 px-6 text-center">
              <div
                className="flex h-13 w-13 items-center justify-center rounded-2xl border border-white/10"
                style={{ backgroundColor: `${accent}16` }}
              >
                <Smartphone className="h-5 w-5" style={{ color: accent }} />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-white">{label}</p>
                <p className="text-[11px] leading-relaxed text-zinc-500">
                  Add your phone capture to replace this frame.
                </p>
              </div>
              <code className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-zinc-300">
                /screenshots/{filename}
              </code>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}