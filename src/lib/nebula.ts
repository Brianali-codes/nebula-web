export const NEBULA_LINKS = {
  repo: 'https://github.com/Brianali-codes/Nebula',
  releases: 'https://github.com/Brianali-codes/Nebula/releases',
  latestRelease: 'https://github.com/Brianali-codes/Nebula/releases/latest',
  issues: 'https://github.com/Brianali-codes/Nebula/issues',
  kofi: 'https://ko-fi.com/brianalicodes',
  manifest:
    'https://raw.githubusercontent.com/Brianali-codes/Nebula/master/latest.json',
  releasesApi:
    'https://api.github.com/repos/Brianali-codes/Nebula/releases?per_page=10',
} as const;

export interface LatestManifest {
  version: string;
  releaseDate: string;
  downloadUrl: string;
  forceUpdate?: boolean;
  changelog: string[];
}

export interface ReleaseEntry {
  tag: string;
  name: string;
  publishedAt: string;
  htmlUrl: string;
  apkUrl: string | null;
  apkSizeLabel: string | null;
  bullets: string[];
}

export const FALLBACK_MANIFEST: LatestManifest = {
  version: '1.0.0',
  releaseDate: '2026-12-21',
  downloadUrl: NEBULA_LINKS.latestRelease,
  forceUpdate: false,
  changelog: [
    '64 gapless offline audio layers (30 Ambient + 34 ASMR) with 5s previews',
    'Tactile Bento & Vertical Pillar mixing with Solo, Favorites & Breathe Mode',
    'Custom offline audio uploads (.m4a, .mp3, .wav) and JSON scene backups',
    'Rotary Pomodoro & Sleep timer dials with break ducking and smooth fade-outs',
    'Zen Mode OLED Always-On Display with 30 clock faces and charge auto-launch',
    'Local Insights with streaks, interactive 7-day charts, and sleep check-ins',
    '15 dark themes, Android lock-screen controls, and zero ads or tracking',
  ],
};

function parseBullets(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof raw === 'string') {
    return raw
      .split(/\r?\n/)
      .map((line) =>
        line
          .replace(/\[force\]/gi, '')
          .replace(/^[-*•]\s*/, '')
          .replace(/^#+\s*/, '')
          .replace(/\*\*/g, '')
          .replace(/`/g, '')
          .trim()
      )
      .filter((line) => line && !/^---+$/.test(line));
  }
  return [];
}

function formatBytes(bytes?: number): string | null {
  if (!bytes || bytes <= 0) return null;
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

export async function getLatestManifest(): Promise<LatestManifest> {
  try {
    const res = await fetch(NEBULA_LINKS.manifest, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return FALLBACK_MANIFEST;
    const data = (await res.json()) as Partial<LatestManifest>;
    if (!data.version) return FALLBACK_MANIFEST;

    return {
      version: String(data.version).replace(/^v/i, '').trim(),
      releaseDate: data.releaseDate ?? FALLBACK_MANIFEST.releaseDate,
      downloadUrl: data.downloadUrl || NEBULA_LINKS.latestRelease,
      forceUpdate: Boolean(data.forceUpdate),
      changelog:
        Array.isArray(data.changelog) && data.changelog.length > 0
          ? data.changelog
          : FALLBACK_MANIFEST.changelog,
    };
  } catch {
    return FALLBACK_MANIFEST;
  }
}

export async function getGitHubReleases(): Promise<ReleaseEntry[]> {
  try {
    const res = await fetch(NEBULA_LINKS.releasesApi, {
      headers: { Accept: 'application/vnd.github+json' },
      next: { revalidate: 600 },
    });
    if (!res.ok) return [];

    const list = (await res.json()) as Array<{
      tag_name?: string;
      name?: string;
      published_at?: string;
      html_url?: string;
      body?: string;
      draft?: boolean;
      assets?: Array<{
        name?: string;
        size?: number;
        browser_download_url?: string;
      }>;
    }>;

    if (!Array.isArray(list)) return [];

    return list
      .filter((r) => !r.draft && r.tag_name)
      .map((r) => {
        const apk = r.assets?.find(
          (a) => a.name?.endsWith('.apk') && a.browser_download_url
        );
        return {
          tag: r.tag_name ?? 'v1.0.0',
          name: r.name || r.tag_name || 'Nebula Release',
          publishedAt: (r.published_at ?? '').slice(0, 10),
          htmlUrl: r.html_url ?? NEBULA_LINKS.releases,
          apkUrl: apk?.browser_download_url ?? null,
          apkSizeLabel: formatBytes(apk?.size),
          bullets: parseBullets(r.body),
        };
      });
  } catch {
    return [];
  }
}

export const FAQS = [
  {
    q: 'Is Nebula really 100% offline?',
    a: 'Yes. All 64 bundled sound layers, scenes, Pomodoro and sleep timers, Zen Mode OLED clocks, and local listening insights run completely on-device with zero internet required. The only optional network request is a lightweight, silent check against our static latest.json file on launch to notify you of new releases.',
  },
  {
    q: 'Why is the release APK built for arm64-v8a?',
    a: 'Targeting arm64-v8a covers the vast majority of modern Android phones while stripping out unused legacy CPU binaries, keeping the APK significantly smaller and faster to install.',
  },
  {
    q: 'How do updates work outside the Play Store?',
    a: 'On launch, Nebula checks latest.json hosted on GitHub CDN (no API limits). When a newer version is available, an in-app sheet shows the changelog and opens the direct release download link. You can also dismiss or skip any version.',
  },
  {
    q: 'What does the Ko-fi Supporter Code unlock?',
    a: 'Every core feature—30 ambient tracks, custom uploads, scenes, Pomodoro & sleep timers, 15 default OLED clocks, 4 themes, and Insights—is free. Leaving a voluntary tip on Ko-fi gives you a Supporter Code to enter in Settings, unlocking 11 exclusive dark themes, the 34-track ASMR pack, and 15 Pro OLED AOD clock faces.',
  },
  {
    q: 'Can I import my own sounds and back up my mixes?',
    a: 'Yes. You can import your own .m4a, .mp3, .wav, .ogg, or .aac files directly into the mixer and export or restore your custom saved scenes offline as JSON.',
  },
  {
    q: 'Does Nebula request microphone, location, or contacts permissions?',
    a: 'Never. RECORD_AUDIO is explicitly blocked in the Android manifest, and location or contacts are never requested. The only optional runtime permission on Android 13+ is Notifications, used strictly for lock-screen media controls and timer alerts.',
  },
];