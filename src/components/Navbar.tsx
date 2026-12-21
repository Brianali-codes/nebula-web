'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Download, Menu, X } from 'lucide-react';
import { NebulaLogo } from './NebulaLogo';
import { NEBULA_LINKS } from '@/lib/nebula';

const NAV_ITEMS = [
  { href: '/#features', label: 'Features' },
  { href: '/#how-it-works', label: 'How It Works' },
  { href: '/releases', label: 'Releases' },
  { href: '/#faq', label: 'FAQ' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#0A0A0C]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          className="transition-opacity hover:opacity-90"
          onClick={() => setOpen(false)}
        >
          <NebulaLogo size={26} showWordmark />
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.025] p-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === '/releases' && pathname === '/releases';
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-white/10 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={NEBULA_LINKS.repo}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-zinc-300 transition hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
          >
            GitHub
          </a>
          <Link
            href="/releases"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F5A665] px-4 py-2 text-xs font-extrabold text-[#0A0A0C] shadow-[0_0_24px_rgba(245,166,101,0.22)] transition hover:brightness-105"
          >
            <Download className="h-3.5 w-3.5" />
            Download APK
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#141418] text-zinc-200 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/[0.07] bg-[#101014] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-zinc-300 hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2.5 border-t border-white/[0.07] pt-3">
              <a
                href={NEBULA_LINKS.repo}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-full border border-white/10 bg-white/5 py-2.5 text-center text-xs font-bold text-white"
              >
                GitHub
              </a>
              <Link
                href="/releases"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-full bg-[#F5A665] py-2.5 text-center text-xs font-extrabold text-[#0A0A0C]"
              >
                Download APK
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}