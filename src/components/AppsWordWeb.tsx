import { useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Share2 } from 'lucide-react';

type PlatformFilter = 'all' | 'android' | 'ios' | 'web' | 'soon';
type ClusterKey = 'daily' | 'body' | 'create' | 'play';

interface WebAppNode {
  id: string;
  name: string;
  cluster: ClusterKey;
  x: number;
  y: number;
  color: string;
  logo: string;
  screen: string;
  landscape?: boolean;
  cat: string;
  platforms: PlatformFilter[];
  status: string;
  purpose: string;
  features: string[];
  diff: string;
  play?: string;
  ios?: string;
  web?: string;
}

const CLUSTERS: Record<ClusterKey, { label: string; color: string; hx: number; hy: number }> = {
  daily: { label: 'Clarity & Daily', color: '#f59e0b', hx: 290, hy: 185 },
  body: { label: 'Body & Habits', color: '#10b981', hx: 910, hy: 185 },
  create: { label: 'Create & Connect', color: '#3b82f6', hx: 910, hy: 485 },
  play: { label: 'Play & Privacy', color: '#ec4899', hx: 290, hy: 485 },
};

const WEB_APPS: WebAppNode[] = [
  {
    id: 'drikastro',
    name: 'DrikAstro',
    cluster: 'daily',
    x: 120,
    y: 125,
    color: '#f59e0b',
    logo: '/apps/drikastro.png',
    screen: '/apps/screens/drikastro.png',
    cat: 'Vedic Astrology · Web & Android',
    platforms: ['web', 'android'],
    status: 'Live',
    purpose: 'Explore Vedic birth charts, daily Panchangam, and planetary timings.',
    features: ['Birth charts & Dasha', 'Daily Panchangam', 'Multilingual interface'],
    diff: 'Clear modern design without the clutter of old astrology apps.',
    play: 'https://play.google.com/store/apps/details?id=com.thirukanitham.jyotish_app',
    web: 'https://drik-astro.in/',
  },
  {
    id: 'openweather',
    name: 'OpenWeather',
    cluster: 'daily',
    x: 145,
    y: 280,
    color: '#3b82f6',
    logo: '/apps/openweather.png',
    screen: '/apps/screens/openweather.png',
    landscape: true,
    cat: 'Weather · Android',
    platforms: ['android'],
    status: 'Updating',
    purpose: 'Check current conditions, wind, humidity, rain, and a 5-day outlook.',
    features: ['City search & GPS', '5-day forecast', 'Clean home widgets'],
    diff: 'Just the weather you need — no clutter or noisy feeds.',
    play: 'https://play.google.com/store/apps/details?id=com.sudhakar.openweather',
    web: 'https://openweather-18c30.web.app/',
  },
  {
    id: 'pulseclock',
    name: 'PulseClock',
    cluster: 'body',
    x: 1030,
    y: 100,
    color: '#ef4444',
    logo: '/apps/pulseclock.png',
    screen: '/apps/screens/pulseclock.png',
    cat: 'Interval Timer · Android & iOS',
    platforms: ['android', 'ios'],
    status: 'Live',
    purpose: 'High-performance interval timer for HIIT, Tabata, EMOM, boxing, and AMRAP.',
    features: ['Custom routine builder', 'Live round counter', 'Voice coaching cues'],
    diff: 'Built for serious training sessions, far beyond a basic stopwatch.',
    play: 'https://play.google.com/store/apps/details?id=com.fourwings.gymclock',
    ios: 'https://apps.apple.com/us/app/pulseclock-hiit-workout-timer/id6837710492',
    web: 'https://pulseclock.web.app/',
  },
  {
    id: 'kinetic',
    name: 'Kinetic',
    cluster: 'body',
    x: 1085,
    y: 245,
    color: '#10b981',
    logo: '/apps/kinetic.png',
    screen: '/apps/screens/kinetic.png',
    cat: 'Fitness & Food · Android & iOS',
    platforms: ['android', 'ios'],
    status: 'Live',
    purpose: 'Log home or gym workouts alongside a calorie and macro food diary.',
    features: ['Sets, reps & progress', 'Offline food diary', 'Encrypted local backups'],
    diff: 'Runs offline-first with zero forced accounts or cloud APIs.',
    play: 'https://play.google.com/store/apps/details?id=com.kinetic.app',
    ios: 'https://apps.apple.com/us/app/kinetic-workout-food-log/id6835789819',
    web: 'https://kinetic-app.in/',
  },
  {
    id: 'momentum',
    name: 'Momentum',
    cluster: 'body',
    x: 805,
    y: 92,
    color: '#8b5cf6',
    logo: '/apps/momentum.png',
    screen: '/apps/screens/momentum.webp',
    cat: 'Habit Tracker · Android & iOS',
    platforms: ['android', 'ios'],
    status: 'Live',
    purpose: 'Build lasting daily rituals with focus timers and cue-routine-reward loops.',
    features: ['2-minute fallback floors', 'Never Miss Twice protection', 'Local-first privacy'],
    diff: 'Designed for humans, not robots — zero toxic streak anxiety.',
    play: 'https://play.google.com/store/apps/details?id=com.techgimmicks.momentumhabits',
    ios: 'https://apps.apple.com/us/app/momentum-daily-habit-loops/id6841122917',
    web: 'https://momentum-8d536.web.app/',
  },
  {
    id: 'zerocut',
    name: 'Zero-Cut',
    cluster: 'create',
    x: 1080,
    y: 420,
    color: '#f43f5e',
    logo: '/apps/zero-cut.png',
    screen: '/apps/screens/zero-cut.png',
    cat: 'Video Creation · Android',
    platforms: ['android'],
    status: 'Live',
    purpose: 'Plan scenes, present with virtual backdrops & teleprompter, and record in one take.',
    features: ['Built-in teleprompter', 'Virtual backdrops', 'Pause & resume MP4 export'],
    diff: 'Broadcast-quality videos in one take — zero post-production.',
    play: 'https://play.google.com/store/apps/details?id=com.sudhakar.zerocut',
    web: 'https://www.zero-cut.app/',
  },
  {
    id: 'raniva',
    name: 'Raniva',
    cluster: 'create',
    x: 1020,
    y: 565,
    color: '#0ea5e9',
    logo: '/apps/raniva.png',
    screen: '/apps/screens/raniva.webp',
    cat: 'AI Voice Companion · Android',
    platforms: ['android'],
    status: 'Live',
    purpose: 'Talk or type with a private on-device AI voice companion and animated avatar.',
    features: ['100% on-device AI', '13 languages supported', 'Works completely offline'],
    diff: 'No accounts, no sign-ups, no ads, and no cloud eavesdropping.',
    play: 'https://play.google.com/store/apps/details?id=com.raniva.companion',
    web: 'https://raniva.app/',
  },
  {
    id: 'statusvault',
    name: 'Status Vault',
    cluster: 'create',
    x: 790,
    y: 575,
    color: '#22c55e',
    logo: '/apps/status-vault.png',
    screen: '/apps/screens/status-vault.png',
    cat: 'Status Saver · Android',
    platforms: ['android'],
    status: 'Live',
    purpose: 'Preview, save, and share favorite photo and video status stories effortlessly.',
    features: ['Built-in media player', 'One-tap gallery saving', 'Lightweight & fast'],
    diff: 'Privacy-first design with zero dangerous storage permissions.',
    play: 'https://play.google.com/store/apps/details?id=com.techgimmicks.statusvault',
    web: 'https://status-vault-3cd55.web.app/',
  },
  {
    id: 'carromcircle',
    name: 'Carrom Circle',
    cluster: 'play',
    x: 120,
    y: 425,
    color: '#eab308',
    logo: '/apps/carrom-circle.png',
    screen: '/apps/screens/carrom-circle.png',
    cat: 'Board Game · Android',
    platforms: ['android'],
    status: 'Live',
    purpose: 'Play classic Carrom with friends in private rooms or practice vs. the computer.',
    features: ['Classic Queen-cover rules', 'Private room codes', 'Offline vs. computer'],
    diff: 'Just enter a room code and play — no complicated setup.',
    play: 'https://play.google.com/store/apps/details?id=com.techgimmicks.carromcircle',
    web: 'https://carrom-circle.129-225-113-132.sslip.io/',
  },
  {
    id: 'tidely',
    name: 'Tidely',
    cluster: 'play',
    x: 205,
    y: 565,
    color: '#ec4899',
    logo: '/apps/tidely.png',
    screen: '/apps/screens/tidely.webp',
    cat: 'Period Tracker · Android',
    platforms: ['soon', 'android'],
    status: 'Coming Soon',
    purpose: '100% offline, encrypted menstrual cycle tracker with phase-based guidance.',
    features: ['SQLCipher encryption', 'Adaptive PCOS/irregular engine', 'Doctor-ready PDF reports'],
    diff: 'Zero internet permission & one-time Pro — never a subscription.',
    web: 'https://tidelyapp.web.app',
  },
];

const FILTERS: Array<{ id: PlatformFilter; label: string }> = [
  { id: 'all', label: 'All (10)' },
  { id: 'android', label: 'Android' },
  { id: 'ios', label: 'iOS' },
  { id: 'web', label: 'Web' },
  { id: 'soon', label: 'Coming Soon' },
];

interface AppsWordWebProps {
  onBack: () => void;
}

export function AppsWordWeb({ onBack }: AppsWordWebProps) {
  const [filter, setFilter] = useState<PlatformFilter>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<number | null>(null);

  const activeId = pinnedId ?? hoveredId;
  const activeApp = WEB_APPS.find((a) => a.id === activeId) ?? null;

  const cancelHide = () => {
    if (hideTimer.current !== null) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  };

  const scheduleHide = () => {
    if (pinnedId) return;
    cancelHide();
    hideTimer.current = window.setTimeout(() => {
      setHoveredId(null);
    }, 180);
  };

  const handleCopyLink = async () => {
    const shareUrl = `${window.location.origin}/#app-web`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      window.location.hash = '#app-web';
    }
  };

  const stageW = stageRef.current?.clientWidth || 1100;
  const stageH = stageRef.current?.clientHeight || 660;
  const popW = Math.min(580, stageW - 32);
  const popH = 365;
  const popLeft = activeApp
    ? activeApp.x < 600
      ? Math.min(stageW - popW - 18, (activeApp.x / 1200) * stageW + 64)
      : Math.max(18, (activeApp.x / 1200) * stageW - popW - 64)
    : 0;
  const popTop = activeApp
    ? Math.max(18, Math.min(stageH - popH - 18, (activeApp.y / 670) * stageH - popH / 2))
    : 0;

  return (
    <section className="py-10 sm:py-14 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono-code text-xs text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Overview</span>
        </button>

        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
        >
          {copiedLink ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>Link copied</span>
            </>
          ) : (
            <>
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Share App Web</span>
            </>
          )}
        </button>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Interactive Constellation
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Everyday Apps Word Web
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Hover over any app logo (or click to pin) to preview its main screen, features, and
            download links side by side.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilter(f.id);
                  setPinnedId(null);
                  setHoveredId(null);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                  active
                    ? 'bg-[var(--bg-pill-active)] text-[var(--text-pill-active)] border-transparent'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Interactive Word-Web Stage */}
      <div
        ref={stageRef}
        onClick={() => {
          setPinnedId(null);
          setHoveredId(null);
        }}
        className="relative hidden md:block w-full h-[660px] rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-sm select-none"
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            backgroundImage: 'radial-gradient(var(--dot-color) 1.2px, transparent 1.2px)',
            backgroundSize: '26px 26px',
          }}
        />

        {/* SVG web lines */}
        <svg
          viewBox="0 0 1200 670"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {Object.entries(CLUSTERS).map(([key, c]) => {
            const lit = activeApp ? activeApp.cluster === key : false;
            return (
              <line
                key={`hub-${key}`}
                x1={600}
                y1={335}
                x2={c.hx}
                y2={c.hy}
                stroke={c.color}
                strokeDasharray="6 7"
                strokeWidth={lit ? 3 : 2}
                strokeOpacity={activeApp ? (lit ? 0.9 : 0.12) : 0.38}
                className="transition-all duration-200"
              />
            );
          })}
          {WEB_APPS.map((app) => {
            const c = CLUSTERS[app.cluster];
            const matches = filter === 'all' || app.platforms.includes(filter);
            const lit = activeApp?.id === app.id;
            const opacity = activeApp ? (lit ? 0.95 : 0.1) : matches ? 0.44 : 0.08;
            return (
              <line
                key={`app-${app.id}`}
                x1={c.hx}
                y1={c.hy}
                x2={app.x}
                y2={app.y}
                stroke={app.color}
                strokeWidth={lit ? 3.5 : 2}
                strokeOpacity={opacity}
                className="transition-all duration-200"
              />
            );
          })}
        </svg>

        {/* Center Hub */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 rounded-2xl border border-[var(--accent)]/60 bg-[var(--bg-canvas)] px-6 py-4 text-center shadow-lg min-w-[190px]">
          <div className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
            2027 Collection
          </div>
          <div className="font-display text-xl font-bold text-[var(--text-primary)] mt-0.5">
            Everyday Apps
          </div>
          <div className="text-xs text-[var(--text-secondary)] mt-1">
            Hover a logo to explore
          </div>
        </div>

        {/* Cluster Pills */}
        {Object.entries(CLUSTERS).map(([key, c]) => (
          <div
            key={key}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 px-3 py-1 text-[11px] font-semibold text-[var(--text-secondary)] pointer-events-none whitespace-nowrap"
            style={{
              left: `${(c.hx / 1200) * 100}%`,
              top: `${(c.hy / 670) * 100}%`,
            }}
          >
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: c.color }} />
            <span>{c.label}</span>
          </div>
        ))}

        {/* App Logo Nodes */}
        {WEB_APPS.map((app) => {
          const matches = filter === 'all' || app.platforms.includes(filter);
          const isCurrent = activeApp?.id === app.id;
          const dimmed = activeApp ? !isCurrent : !matches;
          return (
            <button
              key={app.id}
              type="button"
              onMouseEnter={() => {
                cancelHide();
                if (!pinnedId) setHoveredId(app.id);
              }}
              onMouseLeave={scheduleHide}
              onClick={(e) => {
                e.stopPropagation();
                setPinnedId((prev) => (prev === app.id ? null : app.id));
                setHoveredId(app.id);
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 focus:outline-none transition-opacity duration-200 ${
                isCurrent ? 'z-30' : 'z-20'
              } ${dimmed ? 'opacity-20' : 'opacity-100'}`}
              style={{
                left: `${(app.x / 1200) * 100}%`,
                top: `${(app.y / 670) * 100}%`,
              }}
            >
              <div
                className={`h-[74px] w-[74px] rounded-[20px] overflow-hidden border-[2.5px] bg-[var(--bg-canvas)] shadow-lg transition-transform duration-200 ${
                  isCurrent ? 'scale-110' : 'hover:scale-110'
                }`}
                style={{
                  borderColor: app.color,
                  boxShadow: isCurrent ? `0 0 26px ${app.color}66` : undefined,
                }}
              >
                <img
                  src={app.logo}
                  alt={`${app.name} logo`}
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 px-2.5 py-0.5 text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap shadow-sm">
                {app.name}
              </span>
            </button>
          );
        })}

        {/* Side-by-side Hover Preview Card */}
        {activeApp && (
          <div
            onMouseEnter={cancelHide}
            onMouseLeave={scheduleHide}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label={`${activeApp.name} preview`}
            className="absolute z-40 grid grid-cols-[225px_1fr] rounded-2xl border-2 bg-[var(--bg-canvas)] shadow-2xl overflow-hidden transition-all duration-150"
            style={{
              width: `${popW}px`,
              left: `${popLeft}px`,
              top: `${popTop}px`,
              borderColor: activeApp.color,
            }}
          >
            {/* Left: Main App Screen */}
            <div className="flex items-center justify-center bg-[var(--bg-band)] p-3.5 border-r border-[var(--border-hairline)]">
              <img
                src={activeApp.screen}
                alt={`${activeApp.name} main screen`}
                className={`w-full rounded-xl border border-[var(--border-hairline)] shadow-md object-cover ${
                  activeApp.landscape ? 'h-[210px] object-center' : 'h-[330px] object-top'
                }`}
              />
            </div>

            {/* Right: Features & Download Links */}
            <div className="flex flex-col justify-between gap-3.5 p-5">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <img
                      src={activeApp.logo}
                      alt={activeApp.name}
                      className="h-11 w-11 rounded-xl border-2 object-cover shrink-0"
                      style={{ borderColor: activeApp.color }}
                    />
                    <div>
                      <h2 className="font-display text-xl font-bold leading-tight text-[var(--text-primary)]">
                        {activeApp.name}
                      </h2>
                      <p className="text-xs text-[var(--text-secondary)]">{activeApp.cat}</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-band)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-primary)] shrink-0">
                    {activeApp.status}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                  {activeApp.purpose}
                </p>

                <ul className="space-y-1.5">
                  {activeApp.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: activeApp.color }}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-band)] px-3 py-2 text-xs text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">Why different:</strong>{' '}
                  {activeApp.diff}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {activeApp.play && (
                  <a
                    href={activeApp.play}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-pill-active)] px-3 py-2 text-xs font-semibold text-[var(--text-pill-active)] hover:opacity-90 transition-opacity"
                  >
                    <span>Google Play</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {activeApp.ios && (
                  <a
                    href={activeApp.ios}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <span>App Store</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {activeApp.web && (
                  <a
                    href={activeApp.web}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <span>Website</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {!activeApp.play && !activeApp.ios && (
                  <span className="inline-flex items-center rounded-lg border border-pink-500/40 bg-pink-500/10 px-3 py-2 text-xs font-semibold text-pink-500">
                    Coming Soon
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile / Narrow Viewport Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
        {WEB_APPS.filter((a) => filter === 'all' || a.platforms.includes(filter)).map((app) => (
          <article
            key={app.id}
            className="flex gap-3.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5"
          >
            <img
              src={app.screen}
              alt={`${app.name} main screen`}
              className="w-24 h-36 rounded-xl border border-[var(--border-hairline)] object-cover object-top shrink-0"
            />
            <div className="flex flex-1 flex-col justify-between gap-2 min-w-0">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <img
                    src={app.logo}
                    alt={app.name}
                    className="h-8 w-8 rounded-lg border object-cover shrink-0"
                    style={{ borderColor: app.color }}
                  />
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-[var(--text-primary)] truncate">
                      {app.name}
                    </h3>
                    <p className="text-[11px] text-[var(--text-secondary)]">{app.status}</p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{app.purpose}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {app.play && (
                  <a
                    href={app.play}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-[var(--bg-pill-active)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-pill-active)]"
                  >
                    Play ↗
                  </a>
                )}
                {app.ios && (
                  <a
                    href={app.ios}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-[var(--border-hairline)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)]"
                  >
                    iOS ↗
                  </a>
                )}
                {app.web && (
                  <a
                    href={app.web}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-[var(--border-hairline)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)]"
                  >
                    Web ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
        <div className="flex flex-wrap gap-4">
          {Object.values(CLUSTERS).map((c) => (
            <span key={c.label} className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: c.color }} />
              <span>{c.label}</span>
            </span>
          ))}
        </div>
        <span className="hidden md:inline">
          Click a logo to pin its preview open · Click outside to close
        </span>
      </div>
    </section>
  );
}
