'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '@/lib/nebula';

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/8 rounded-3xl border border-white/8 bg-[#161619]">
      {FAQS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className="px-6 py-5">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="text-sm font-bold text-white sm:text-base">
                {item.q}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#F5A665]' : ''
                }`}
              />
            </button>

            {isOpen && (
              <p className="mt-3 pr-6 text-sm leading-relaxed text-zinc-400">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}