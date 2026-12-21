import type { Metadata } from 'next';
import { ArrowUpRight, CheckCircle2, Download, ShieldCheck } from 'lucide-react';
import {
  getGitHubReleases,
  getLatestManifest,
  NEBULA_LINKS,
} from '@/lib/nebula';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Releases & Downloads',
  description:
    'Download the latest Nebula Android arm64-v8a APK and browse full release changelogs.',
};

export default async function ReleasesPage() {
  const [manifest, releases] = await Promise.all([
    getLatestManifest(),
    getGitHubReleases(),
  ]);

  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
      <div className="space-y-3">
        <Reveal immediate delay={0}>
          <p className="text-[11px] font-bold tracking-[0.18em] text-[#F5A665] uppercase">
            RELEASES &amp; DOWNLOADS
          </p>
        </Reveal>
        <Reveal immediate delay={70}>
          <h1 className="text-4xl font-extrabold tracking-[-0.035em] text-white sm:text-5xl">
            Download Nebula for Android.
          </h1>
        </Reveal>
        <Reveal immediate delay={140}>
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Prebuilt release APKs target{' '}
            <code className="text-zinc-200">arm64-v8a</code> with R8 shrinking
            and bundled gapless <code className="text-zinc-200">.m4a</code>{' '}
            audio so everything works offline from launch.
          </p>
        </Reveal>
      </div>

      {/* LATEST RELEASE CARD */}
      <Reveal immediate delay={210}>
        <section className="mt-10 rounded-[2rem] border border-[#F5A665]/30 bg-[#141418] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-8">
          <div className="flex flex-col justify-between gap-5 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-[#F5A665]/15 px-3 py-1 text-xs font-extrabold text-[#F5A665]">
                  Latest · v{manifest.version}
                </span>
                <span className="text-xs text-zinc-400">
                  {manifest.releaseDate}
                </span>
              </div>
              <h2 className="pt-1 text-xl font-bold text-white">
                Nebula v{manifest.version} (arm64-v8a)
              </h2>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={manifest.downloadUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F5A665] px-5 py-3 text-xs font-extrabold text-[#0A0A0C] transition hover:brightness-105"
              >
                <Download className="h-4 w-4" />
                Download APK
              </a>
              <a
                href={NEBULA_LINKS.latestRelease}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-4 py-3 text-xs font-bold text-white transition hover:bg-white/10"
              >
                GitHub Release
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <p className="text-[11px] font-bold tracking-[0.14em] text-zinc-500 uppercase">
              WHAT&apos;S NEW
            </p>
            <ul className="space-y-2.5">
              {manifest.changelog.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5A665]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      {/* INSTALL GUIDE */}
      <Reveal delay={80}>
        <section className="mt-8 rounded-3xl border border-white/[0.07] bg-[#121216] p-6 sm:p-8">
          <h2 className="text-base font-bold text-white">
            How to install on Android
          </h2>
          <ol className="mt-4 space-y-2.5 text-sm text-zinc-400">
            <li>
              1. Tap <strong className="text-zinc-200">Download APK</strong>{' '}
              above to save the release file.
            </li>
            <li>
              2. Open the <code className="text-zinc-200">.apk</code> from your
              browser downloads or Files app.
            </li>
            <li>
              3. If prompted, enable{' '}
              <strong className="text-zinc-200">Install unknown apps</strong>{' '}
              for your browser, then tap{' '}
              <strong className="text-zinc-200">Install</strong>.
            </li>
            <li>
              4. Launch Nebula and optionally allow Notifications on Android 13+
              for lock-screen playback controls and timer alerts.
            </li>
          </ol>
          <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-zinc-500">
            <ShieldCheck className="h-4 w-4 text-[#34D399]" />
            Live manifest fed directly from{' '}
            <a
              href={NEBULA_LINKS.manifest}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-300 underline decoration-white/20 underline-offset-4 hover:text-white"
            >
              latest.json
            </a>
          </p>
        </section>
      </Reveal>

      {/* ALL GITHUB RELEASES */}
      {releases.length > 0 && (
        <section className="mt-12 space-y-4">
          <Reveal>
            <h2 className="text-xl font-extrabold text-white">
              All GitHub Releases
            </h2>
          </Reveal>
          <div className="space-y-4">
            {releases.map((rel, idx) => (
              <Reveal key={rel.tag} delay={idx * 50}>
                <article className="rounded-3xl border border-white/[0.07] bg-[#141418] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {rel.name}
                      </h3>
                      <p className="text-xs text-zinc-500">
                        {rel.tag}
                        {rel.publishedAt ? ` · ${rel.publishedAt}` : ''}
                        {rel.apkSizeLabel ? ` · ${rel.apkSizeLabel}` : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {rel.apkUrl && (
                        <a
                          href={rel.apkUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/15"
                        >
                          <Download className="h-3.5 w-3.5 text-[#F5A665]" />
                          APK
                        </a>
                      )}
                      <a
                        href={rel.htmlUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3.5 py-2 text-xs font-semibold text-zinc-300 hover:border-white/25 hover:text-white"
                      >
                        Notes
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  {rel.bullets.length > 0 && (
                    <ul className="mt-4 space-y-1.5 border-t border-white/[0.07] pt-4 text-xs leading-relaxed text-zinc-400">
                      {rel.bullets.slice(0, 8).map((b, i) => (
                        <li key={`${rel.tag}-${i}`} className="flex gap-2">
                          <span className="text-[#F5A665]">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}