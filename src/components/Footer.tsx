import Link from 'next/link';
import { NebulaLogo } from './NebulaLogo';
import { NEBULA_LINKS } from '@/lib/nebula';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#070709]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3.5 md:col-span-2">
            <NebulaLogo size={26} showWordmark />
            <p className="max-w-sm text-xs leading-relaxed text-zinc-400">
              An offline-first ambient soundscape studio, Pomodoro &amp; sleep
              timer, and OLED Always-On Display for Android. Zero ads, zero
              accounts, zero tracking.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] font-bold tracking-[0.16em] text-zinc-500 uppercase">
              Product
            </p>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li>
                <Link href="/#features" className="transition hover:text-white">
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/#how-it-works"
                  className="transition hover:text-white"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/releases" className="transition hover:text-white">
                  Releases &amp; APK
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="transition hover:text-white">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] font-bold tracking-[0.16em] text-zinc-500 uppercase">
              Legal &amp; Links
            </p>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li>
                <Link href="/privacy" className="transition hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition hover:text-white">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <a
                  href={NEBULA_LINKS.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  GitHub Repository
                </a>
              </li>
              <li>
                <a
                  href={NEBULA_LINKS.kofi}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  Support on Ko-fi
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.07] pt-6 text-[11px] text-zinc-500 sm:flex-row sm:items-center">
          <p>© 2026 Nebula. Built for quiet focus.</p>
          <p>Android arm64-v8a · Local-First · No Telemetry</p>
        </div>
      </div>
    </footer>
  );
}