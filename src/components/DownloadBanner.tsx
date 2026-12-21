import { ArrowUpRight, Coffee, Download } from 'lucide-react';
import { NEBULA_LINKS, type LatestManifest } from '@/lib/nebula';

export function DownloadBanner({ manifest }: { manifest: LatestManifest }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div className="relative overflow-hidden rounded-[2rem] border border-[#F5A665]/25 bg-[#161619] p-8 sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#F5A665]/20 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#38BDF8]/12 blur-[90px]"
        />

        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl space-y-3">
            <p className="text-[11px] font-bold tracking-[0.18em] text-[#F5A665] uppercase">
              READY FOR ANDROID · V{manifest.version}
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Your pocket sound studio, completely offline.
            </h2>
            <p className="text-sm leading-relaxed text-zinc-400">
              Grab the lean <code className="text-zinc-200">arm64-v8a</code> APK
              directly from GitHub Releases, inspect the source, or leave a
              voluntary Ko-fi tip to unlock all 11 Supporter themes, 34 ASMR
              layers, and 15 Pro OLED clocks.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
            <a
              href={manifest.downloadUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F5A665] px-6 py-3.5 text-sm font-extrabold text-[#0D0D0F] transition hover:brightness-105"
            >
              <Download className="h-4 w-4" />
              Download v{manifest.version} APK
            </a>

            <a
              href={NEBULA_LINKS.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:border-white/25 hover:bg-white/10"
            >
              GitHub Repo
              <ArrowUpRight className="h-4 w-4 text-zinc-400" />
            </a>

            <a
              href={NEBULA_LINKS.kofi}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#F472B6]/30 bg-[#F472B6]/10 px-5 py-3.5 text-sm font-bold text-[#F472B6] transition hover:bg-[#F472B6]/15"
            >
              <Coffee className="h-4 w-4" />
              Ko-fi
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}