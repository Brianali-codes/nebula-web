import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Clock,
  Download,
  Headphones,
  Palette,
  Sliders,
  Sparkles,
  Upload,
} from 'lucide-react';
import { getLatestManifest, NEBULA_LINKS } from '@/lib/nebula';
import { PhoneFrame } from '@/components/PhoneFrame';
import { FaqAccordion } from '@/components/FaqAccordion';
import { DownloadBanner } from '@/components/DownloadBanner';
import { Reveal } from '@/components/Reveal';

const HERO_METRICS = [
  { value: '64', label: 'Gapless audio layers' },
  { value: '30', label: 'OLED Always-On clocks' },
  { value: '15', label: 'Dark studio themes' },
  { value: '0', label: 'Ads, accounts, or trackers' },
];

const FEATURE_CARDS = [
  {
    icon: Sliders,
    accent: '#F5A665',
    span: 'lg:col-span-2',
    title: 'Tactile Bento & Pillar Mixing',
    body: 'Tap any sound card to toggle, drag horizontally to scrub volume with haptic detents, long-press to Solo, or switch into Vertical Pillar faders for precision studio balance.',
  },
  {
    icon: Sparkles,
    accent: '#38BDF8',
    span: 'lg:col-span-1',
    title: 'Organic Breathe Mode',
    body: 'Slow, independent volume drift keeps rain, wind, and binaural ASMR loops feeling alive instead of static—with 5s previews on locked tracks.',
  },
  {
    icon: Upload,
    accent: '#34D399',
    span: 'lg:col-span-1',
    title: 'Custom Offline Uploads',
    body: 'Import your own .m4a, .mp3, .wav, .ogg, or .aac files straight into the mixer and back up custom scenes locally as JSON.',
  },
  {
    icon: Clock,
    accent: '#A78BFA',
    span: 'lg:col-span-2',
    title: '41-Tick Rotary Focus & Sleep Studio',
    body: 'Drag across studio index marks with live end-time readouts. Pair Pomodoro cycles with automatic break ducking (Duck 25%, Pause, or Keep Full) or gentle 5s, 10s, and 30s sleep fade-outs.',
  },
  {
    icon: BarChart3,
    accent: '#F472B6',
    span: 'lg:col-span-1',
    title: 'Private 7-Day Insights',
    body: 'Daily streaks, top layers, tappable 7-day listening & sleep charts, and 1-tap sleep check-ins—stored strictly on your phone.',
  },
  {
    icon: Headphones,
    accent: '#FACC15',
    span: 'lg:col-span-2',
    title: 'Lock-Screen Controls & Background Audio',
    body: 'Reliable Android foreground playback with lock-screen media controls, active scene titles, scheduled Pomodoro & silent sleep notifications, and optional Mix with Other Apps.',
  },
];

const SHOWCASE_PANELS = [
  {
    eyebrow: 'SOUND STUDIO',
    title: '64 gapless layers, zero static loops.',
    body: 'Mix 30 Ambient, Nature & Noise sounds with 34 ASMR triggers (including stereo-panned ear-to-ear layers). Search instantly, pin Favorites, toggle Breathe Mode, or layer your own imported loops.',
    filename: 'mixer-pillars.png',
    label: 'Mixer & Pillar Faders',
    accent: '#F5A665',
  },
  {
    eyebrow: 'FOCUS & SLEEP',
    title: 'A rotary studio dial built for deep work and rest.',
    body: 'Spin through 41 studio ticks with live end-time readouts. Run structured Pomodoro blocks with automatic break ducking, or drift off with smooth 5s–30s fade-outs.',
    filename: 'focus-dial.png',
    label: 'Rotary Focus & Sleep Dial',
    accent: '#A78BFA',
  },
  {
    eyebrow: 'ZEN MODE AOD',
    title: '30 OLED bedside clocks with burn-in protection.',
    body: 'Switch between 15 free default faces and 15 Supporter Pro faces—including Retro Flip split-flap tiles, Matrix Grid, Eclipse Halo, and Polar Rings—with 60s pixel shift and Portrait/Landscape desk modes.',
    filename: 'zen-aod.png',
    label: 'Zen Mode OLED Clock',
    accent: '#38BDF8',
  },
  {
    eyebrow: 'LOCAL INSIGHTS & SCENES',
    title: 'Your focus & sleep habits, charted strictly on-device.',
    body: 'Review daily streaks, tappable 7-day Listening & Sleep Quality bar charts, and top layers—without sending a single byte to a server.',
    filename: 'insights-charts.png',
    label: 'Local Insights & Charts',
    accent: '#34D399',
  },
];

const HOW_IT_WORKS = [
  {
    num: '01',
    title: 'Install the arm64 APK',
    body: 'Download the latest release directly from GitHub. No sign-up wall, no subscription trial, and no cloud account required.',
  },
  {
    num: '02',
    title: 'Blend your soundscape',
    body: 'Layer rain, brown noise, lo-fi vinyl, ASMR triggers, or your own imported files. Save your mixes as one-tap Scenes.',
  },
  {
    num: '03',
    title: 'Dial in Focus, Sleep, or Zen AOD',
    body: 'Set a Pomodoro sprint or sleep fade-out on the rotary dial, or dock your phone into a dimmed OLED bedside clock.',
  },
  {
    num: '04',
    title: 'Stay updated on your terms',
    body: 'Nebula runs 100% offline and quietly checks latest.json on launch when online so you always see the latest changelog.',
  },
];

const THEME_SWATCHES = [
  { name: 'Warm Amber', hex: '#F5A665' },
  { name: 'Cosmic Violet', hex: '#A78BFA' },
  { name: 'Deep Pine', hex: '#34D399' },
  { name: 'Rose Dusk', hex: '#F472B6' },
  { name: 'Supernova Gold', hex: '#FACC15' },
  { name: 'Arctic Frost', hex: '#38BDF8' },
  { name: 'Crimson Eclipse', hex: '#FB7185' },
  { name: 'Cyber Cyan', hex: '#22D3EE' },
];

export default async function HomePage() {
  const manifest = await getLatestManifest();

  return (
    <>
      {/* EDITORIAL HERO + 3-PHONE FANNED STUDIO STAGE */}
      <section className="relative overflow-hidden border-b border-white/[0.06] pt-16 pb-24 sm:pt-24 sm:pb-28">
        {/* Architectural grid + focused studio spotlight */}
        <div
          aria-hidden="true"
          className="studio-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_18%,#000_25%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[-140px] left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#F5A665]/[0.11] blur-[140px]"
        />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          {/* Centered Editorial Copy */}
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <Reveal immediate delay={0}>
              <Link
                href="/releases"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-zinc-300 uppercase backdrop-blur-md transition hover:border-[#F5A665]/40 hover:text-white"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#F5A665]" />
                Nebula v{manifest.version} · Android arm64-v8a
                <ArrowRight className="h-3 w-3 text-[#F5A665]" />
              </Link>
            </Reveal>

            <Reveal immediate delay={80}>
              <h1 className="mt-6 text-5xl font-extrabold tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.5rem] lg:leading-[1.03]">
                Quiet, engineered for{' '}
                <span className="bg-gradient-to-r from-[#F5A665] via-[#FBD2A8] to-[#38BDF8] bg-clip-text text-transparent">
                  deep focus &amp; rest.
                </span>
              </h1>
            </Reveal>

            <Reveal immediate delay={160}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                An offline-first ambient soundscape studio for Android. Layer 64
                gapless rain, noise, and ASMR tracks, dial in Pomodoro and sleep
                fade-out timers, and dock into 30 dimmed OLED Always-On clocks—with
                zero ads, accounts, or tracking.
              </p>
            </Reveal>

            <Reveal immediate delay={240}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={manifest.downloadUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F5A665] px-7 py-3.5 text-sm font-extrabold text-[#0A0A0C] shadow-[0_12px_40px_rgba(245,166,101,0.25)] transition hover:-translate-y-0.5 hover:brightness-105"
                >
                  <Download className="h-4 w-4" />
                  Download v{manifest.version} APK
                </a>

                <a
                  href={NEBULA_LINKS.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#141418] px-6 py-3.5 text-sm font-bold text-white transition hover:border-white/25 hover:bg-[#1B1B21]"
                >
                  View on GitHub
                  <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* 3-PHONE FANNED STUDIO STAGE */}
          <Reveal immediate delay={320} className="mt-20 sm:mt-28">
            <div className="relative rounded-[2.25rem] border border-white/[0.08] bg-gradient-to-b from-[#151519] via-[#101014] to-[#0C0C0F] px-5 pt-8 pb-8 shadow-[0_30px_100px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)] sm:px-10 sm:pb-10">
              {/* Soft dual-tone studio glow behind the 3 phones */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/4 rounded-full bg-[#F5A665]/18 blur-[120px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-16 left-1/2 h-64 w-64 translate-x-12 rounded-full bg-[#38BDF8]/12 blur-[120px]"
              />

              {/* Fanned Triptych Phone Showcase */}
              <div className="relative flex items-end justify-center pt-2 pb-4">
                {/* Left Slanted Phone (Focus Dial) */}
                <div className="relative z-10 hidden w-[210px] shrink-0 translate-y-4 -mr-8 origin-bottom-right -rotate-[8deg] opacity-90 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:-rotate-[5deg] hover:opacity-100 md:block lg:w-[272px] lg:-mr-12">
                  <PhoneFrame
                    filename="focus-dial.png"
                    alt="Nebula rotary Focus and Sleep timer studio"
                    label="Focus & Sleep Dial"
                    accent="#A78BFA"
                    size="feature"
                  />
                </div>

                {/* Center Hero Phone (Main Mixer) */}
                <div className="relative z-20 -mt-16 w-full max-w-[300px] shrink-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 sm:-mt-20 sm:max-w-[338px] lg:-mt-28 lg:max-w-[364px]">
                  <PhoneFrame
                    filename="hero-mixer.png"
                    alt="Nebula ambient soundscape Bento mixer screen"
                    label="Hero · Bento Sound Mixer"
                    accent="#F5A665"
                    size="hero"
                  />
                </div>

                {/* Right Slanted Phone (Zen Mode AOD) */}
                <div className="relative z-10 hidden w-[210px] shrink-0 translate-y-4 -ml-8 origin-bottom-left rotate-[8deg] opacity-90 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:rotate-[5deg] hover:opacity-100 md:block lg:w-[272px] lg:-ml-12">
                  <PhoneFrame
                    filename="scenes-library.png"
                    alt="Scenes Library with presets"
                    label="Scenes Library"
                    accent="#38BDF8"
                    size="feature"
                  />
                </div>
              </div>

              {/* Integrated Spec Bar Inside Stage */}
              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/[0.07] pt-7 sm:grid-cols-4">
                {HERO_METRICS.map((stat) => (
                  <div key={stat.label} className="text-center sm:text-left">
                    <p className="text-2xl font-extrabold tracking-tight text-white tabular-nums sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-zinc-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ASYMMETRIC BENTO FEATURES */}
      <section
        id="features"
        className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8"
      >
        <Reveal className="max-w-2xl space-y-2.5">
          <p className="text-[11px] font-bold tracking-[0.18em] text-[#F5A665] uppercase">
            CAPABILITIES
          </p>
          <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl">
            Built like a hardware studio, right in your pocket.
          </h2>
          <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
            Every interaction—from haptic fader scrubbing to burn-in-safe OLED
            clocks—is engineered for calm, distraction-free daily use.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURE_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} delay={idx * 60} className={card.span}>
                <div className="flex h-full flex-col justify-between gap-5 rounded-3xl border border-white/[0.07] bg-[#131317] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition duration-300 hover:border-white/15 hover:bg-[#16161B]">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10"
                    style={{ backgroundColor: `${card.accent}15` }}
                  >
                    <Icon className="h-5 w-5" style={{ color: card.accent }} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-white">
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {card.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* ALTERNATING SCREENSHOT SHOWCASE */}
        <div className="mt-24 space-y-12">
          {SHOWCASE_PANELS.map((panel, idx) => (
            <Reveal key={panel.title} delay={60}>
              <div className="grid items-center gap-10 rounded-[2.25rem] border border-white/[0.07] bg-gradient-to-b from-[#141418] to-[#101013] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:p-12 lg:grid-cols-12">
                <div
                  className={`space-y-4 lg:col-span-6 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <p
                    className="text-[11px] font-bold tracking-[0.18em] uppercase"
                    style={{ color: panel.accent }}
                  >
                    {panel.eyebrow}
                  </p>
                  <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-3xl">
                    {panel.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {panel.body}
                  </p>
                </div>

                <div
                  className={`flex justify-center lg:col-span-6 ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <PhoneFrame
                    filename={panel.filename}
                    alt={panel.title}
                    label={panel.label}
                    accent={panel.accent}
                    size="feature"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* PALETTE & SCENES */}
        <Reveal className="mt-12">
          <div className="grid items-center gap-10 rounded-[2.25rem] border border-white/[0.07] bg-[#141418] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:p-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#F5A665] uppercase">
                <Palette className="h-3.5 w-3.5" />
                15 DARK STUDIO PALETTES
              </div>
              <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-3xl">
                4 free palettes + 11 Supporter themes.
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                Every palette re-tunes the entire studio—surfaces, rotary ticks,
                equalizer bars, and ambient glow—so late-night sessions stay
                easy on the eyes.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {THEME_SWATCHES.map((s) => (
                  <span
                    key={s.name}
                    className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0A0A0C] px-3.5 py-1.5 text-xs font-semibold text-zinc-300"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: s.hex }}
                    />
                    {s.name}
                  </span>
                ))}
                <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-zinc-400">
                  +7 more
                </span>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5">
              <PhoneFrame
                filename="scenes-library.png"
                alt="Nebula curated and custom scenes library"
                label="Scenes Library"
                accent="#F472B6"
                size="compact"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8"
      >
        <Reveal className="max-w-2xl space-y-2.5">
          <p className="text-[11px] font-bold tracking-[0.18em] text-[#F5A665] uppercase">
            HOW IT WORKS
          </p>
          <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl">
            From download to quiet in under a minute.
          </h2>
        </Reveal>

        <div className="mt-12 divide-y divide-white/[0.07] rounded-3xl border border-white/[0.07] bg-[#131317] px-6 sm:px-9">
          {HOW_IT_WORKS.map((step, idx) => (
            <Reveal key={step.num} delay={idx * 70}>
              <div className="flex flex-col gap-2 py-7 sm:flex-row sm:items-baseline sm:gap-10">
                <span className="w-10 shrink-0 text-xs font-extrabold tracking-widest text-[#F5A665] tabular-nums">
                  {step.num}
                </span>
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
                    {step.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="mx-auto max-w-4xl scroll-mt-20 px-5 py-20 sm:px-8"
      >
        <Reveal className="mb-10 space-y-2.5 text-center">
          <p className="text-[11px] font-bold tracking-[0.18em] text-[#F5A665] uppercase">
            FAQ
          </p>
          <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl">
            Common questions.
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <FaqAccordion />
        </Reveal>
      </section>

      {/* DOWNLOAD BANNER */}
      <Reveal>
        <DownloadBanner manifest={manifest} />
      </Reveal>
    </>
  );
}