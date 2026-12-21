import type { Metadata } from 'next';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms of use, safe listening guidance, and local offline usage terms for Nebula.',
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <Reveal immediate delay={0}>
        <p className="text-[11px] font-bold tracking-[0.18em] text-[#F5A665] uppercase">
          LEGAL
        </p>
      </Reveal>

      <Reveal immediate delay={70}>
        <h1 className="mt-2 text-4xl font-extrabold tracking-[-0.035em] text-white sm:text-5xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2.5 text-xs text-zinc-500">
          Last updated: December 2026
        </p>
      </Reveal>

      <Reveal immediate delay={150}>
        <div className="mt-10 divide-y divide-white/[0.07] rounded-[2rem] border border-white/[0.07] bg-[#141418] px-7 py-2 text-sm leading-relaxed text-zinc-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:px-10 sm:py-3">
          <section className="space-y-2 py-7">
            <h2 className="text-base font-bold text-white sm:text-lg">
              1. Acceptance of Terms
            </h2>
            <p className="text-zinc-400">
              By downloading or using Nebula, you agree to these terms. Nebula
              is provided as an offline ambient soundscape, focus timer, and
              bedside clock application.
            </p>
          </section>

          <section className="space-y-2 py-7">
            <h2 className="text-base font-bold text-white sm:text-lg">
              2. Safe Listening
            </h2>
            <p className="text-zinc-400">
              Please listen at comfortable volume levels, especially when using
              headphones for extended focus or sleep sessions. Do not use Nebula
              while driving or operating machinery where ambient audio could
              reduce situational awareness.
            </p>
          </section>

          <section className="space-y-2 py-7">
            <h2 className="text-base font-bold text-white sm:text-lg">
              3. No Warranty
            </h2>
            <p className="text-zinc-400">
              Nebula is provided &ldquo;as is&rdquo; without warranties of any
              kind. We are not liable for missed alarms, interrupted sleep
              timers caused by device battery optimization, OLED display wear,
              or local data loss if you uninstall the app or clear app storage.
            </p>
          </section>

          <section className="space-y-2 py-7">
            <h2 className="text-base font-bold text-white sm:text-lg">
              4. Custom Audio &amp; Backups
            </h2>
            <p className="text-zinc-400">
              Custom soundscape presets you export as JSON belong to you and may
              be backed up or shared freely. You are responsible for ensuring
              you have the right to use any personal audio files you import into
              the app.
            </p>
          </section>

          <section className="space-y-2 py-7">
            <h2 className="text-base font-bold text-white sm:text-lg">
              5. Voluntary Supporter Unlocks
            </h2>
            <p className="text-zinc-400">
              Optional supporter perks (additional themes, ASMR tracks, and Pro
              OLED clock styles) are unlocked locally via Supporter Codes
              provided as a thank-you for voluntary support on Ko-fi.
            </p>
          </section>
        </div>
      </Reveal>
    </article>
  );
}