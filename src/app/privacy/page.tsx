import type { Metadata } from 'next';
import { Reveal } from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Nebula runs 100% locally and offline on your device with zero personal data collection, ads, or tracking.',
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <Reveal immediate delay={0}>
        <p className="text-[11px] font-bold tracking-[0.18em] text-[#F5A665] uppercase">
          LEGAL
        </p>
      </Reveal>

      <Reveal immediate delay={70}>
        <h1 className="mt-2 text-4xl font-extrabold tracking-[-0.035em] text-white sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-2.5 text-xs text-zinc-500">
          Last updated: December 2026
        </p>
      </Reveal>

      <Reveal immediate delay={150}>
        <div className="mt-10 divide-y divide-white/[0.07] rounded-[2rem] border border-white/[0.07] bg-[#141418] px-7 py-2 text-sm leading-relaxed text-zinc-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:px-10 sm:py-3">
          <section className="space-y-2 py-7">
            <h2 className="text-base font-bold text-white sm:text-lg">
              1. 100% Local &amp; Offline
            </h2>
            <p className="text-zinc-400">
              Nebula runs entirely on your device. We do not collect, transmit,
              store, or sell any personal data, usage analytics, crash
              telemetry, or audio recordings.
            </p>
          </section>

          <section className="space-y-2 py-7">
            <h2 className="text-base font-bold text-white sm:text-lg">
              2. Local Storage
            </h2>
            <p className="text-zinc-400">
              Your theme preference, custom sound mixes, imported audio file
              references, listening insights, sleep check-ins, and timer
              settings are stored strictly on your device via local storage.
              Uninstalling the app or clearing app storage permanently deletes
              this data.
            </p>
          </section>

          <section className="space-y-2.5 py-7">
            <h2 className="text-base font-bold text-white sm:text-lg">
              3. Permissions
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-zinc-400">
              <li>
                <strong className="text-zinc-200">
                  Notifications (Optional, Android 13+):
                </strong>{' '}
                Used solely to display media playback controls on your lock
                screen and alert you when a Pomodoro or sleep timer finishes.
              </li>
              <li>
                <strong className="text-zinc-200">
                  Foreground Audio &amp; Wake Lock:
                </strong>{' '}
                Used strictly to keep ambient playback uninterrupted while your
                screen is off.
              </li>
              <li>
                <strong className="text-zinc-200">Blocked / Unused:</strong> No
                Microphone (<code className="text-zinc-300">RECORD_AUDIO</code>
                ), Location, or Contacts access is ever requested.
              </li>
            </ul>
          </section>

          <section className="space-y-2 py-7">
            <h2 className="text-base font-bold text-white sm:text-lg">
              4. Optional Update Checks &amp; External Links
            </h2>
            <p className="text-zinc-400">
              When connected to the internet, Nebula performs a lightweight
              read-only check against a static{' '}
              <code className="text-zinc-300">latest.json</code> release
              manifest hosted on GitHub to let you know when a newer version is
              available. No user identifiers or device telemetry are sent. If
              you choose to visit external pages such as GitHub or Ko-fi, those
              services operate under their own privacy policies.
            </p>
          </section>

          <section className="space-y-2 py-7">
            <h2 className="text-base font-bold text-white sm:text-lg">
              5. Zero Third-Party Ads or Trackers
            </h2>
            <p className="text-zinc-400">
              Nebula contains zero third-party ad networks, tracking SDKs, or
              cloud accounts.
            </p>
          </section>
        </div>
      </Reveal>
    </article>
  );
}