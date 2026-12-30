import { useEffect, useRef, useState, type PointerEvent } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Share2,
  Sparkles,
} from 'lucide-react';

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
  daily: { label: 'Clarity & Daily', color: '#f59e0b', hx: 300, hy: 185 },
  body: { label: 'Body & Habits', color: '#10b981', hx: 900, hy: 185 },
  create: { label: 'Create & Connect', color: '#3b82f6', hx: 900, hy: 485 },
  play: { label: 'Play & Privacy', color: '#ec4899', hx: 300, hy: 485 },
};

const WEB_APPS: WebAppNode[] = [
  {
    id: 'drikastro',
    name: 'DrikAstro',
    cluster: 'daily',
    x: 118,
    y: 120,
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
    x: 148,
    y: 278,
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
    x: 1035,
    y: 104,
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
    y: 252,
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
    x: 1082,
    y: 418,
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
    y: 566,
    color: '#0ea5e9',
    logo: '/apps/raniva.png',
    screen: '/apps/screens/raniva.webp',
    cat: 'AI Voice Companion · Android & iOS',
    platforms: ['android', 'ios'],
    status: 'Live',
    purpose: 'Talk or type with a private on-device AI voice companion and animated avatar.',
    features: ['100% on-device AI', '13 languages supported', 'Works completely offline'],
    diff: 'No accounts, no sign-ups, no ads, and no cloud eavesdropping.',
    play: 'https://play.google.com/store/apps/details?id=com.raniva.companion',
    ios: 'https://apps.apple.com/app/raniva-ai-voice-companion/id6841087037',
    web: 'https://raniva.app/',
  },
  {
    id: 'statusvault',
    name: 'Status Vault',
    cluster: 'create',
    x: 792,
    y: 576,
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
    x: 118,
    y: 422,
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
    y: 566,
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

// Deterministic stardust positions
const STARS = Array.from({ length: 34 }, (_, i) => ({
  x: ((i * 197 + 43) % 1160) + 20,
  y: ((i * 131 + 29) % 630) + 20,
  r: 1 + (i % 3) * 0.7,
  delay: (i * 0.45) % 4,
}));

function curvePath(x1: number, y1: number, x2: number, y2: number, bend = 0.22) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const cx = mx - dy * bend;
  const cy = my + dx * bend;
  return `M ${x1} ${y1} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`;
}

interface AppsWordWebProps {
  onBack: () => void;
}

export function AppsWordWeb({ onBack }: AppsWordWebProps) {
  const [filter, setFilter] = useState<PlatformFilter>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [touring, setTouring] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<number | null>(null);

  const visibleApps = WEB_APPS.filter((a) => filter === 'all' || a.platforms.includes(filter));
  const activeId = pinnedId ?? hoveredId;
  const activeApp = WEB_APPS.find((a) => a.id === activeId) ?? null;
  const activeIndex = activeApp ? WEB_APPS.findIndex((a) => a.id === activeApp.id) : -1;

  const cancelHide = () => {
    if (hideTimer.current !== null) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  };

  const scheduleHide = () => {
    if (pinnedId || touring) return;
    cancelHide();
    hideTimer.current = window.setTimeout(() => {
      setHoveredId(null);
    }, 200);
  };

  const stepApp = (dir: -1 | 1) => {
    const pool = visibleApps.length > 0 ? visibleApps : WEB_APPS;
    const cur = pool.findIndex((a) => a.id === activeId);
    const nextIdx = cur === -1 ? 0 : (cur + dir + pool.length) % pool.length;
    setPinnedId(pool[nextIdx].id);
    setHoveredId(pool[nextIdx].id);
  };

  // Auto-guided constellation tour
  useEffect(() => {
    if (!touring) return;
    const pool = visibleApps.length > 0 ? visibleApps : WEB_APPS;
    if (!pinnedId || !pool.some((a) => a.id === pinnedId)) {
      setPinnedId(pool[0].id);
      setHoveredId(pool[0].id);
    }
    const timer = window.setInterval(() => {
      setPinnedId((prev) => {
        const idx = pool.findIndex((a) => a.id === prev);
        const next = pool[(idx + 1) % pool.length];
        setHoveredId(next.id);
        return next.id;
      });
    }, 3400);
    return () => window.clearInterval(timer);
  }, [touring, visibleApps, pinnedId]);

  // Keyboard shortcuts (Arrow keys to orbit, Escape to unpin)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTouring(false);
        setPinnedId(null);
        setHoveredId(null);
      } else if (activeId && e.key === 'ArrowRight') {
        setTouring(false);
        stepApp(1);
      } else if (activeId && e.key === 'ArrowLeft') {
        setTouring(false);
        stepApp(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const handleStageMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    setParallax({ x: nx, y: ny });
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
  const stageH = stageRef.current?.clientHeight || 670;
  const popW = Math.min(595, stageW - 36);
  const popH = 385;
  const popLeft = activeApp
    ? activeApp.x < 600
      ? Math.min(stageW - popW - 20, (activeApp.x / 1200) * stageW + 66)
      : Math.max(20, (activeApp.x / 1200) * stageW - popW - 66)
    : 0;
  const popTop = activeApp
    ? Math.max(20, Math.min(stageH - popH - 20, (activeApp.y / 670) * stageH - popH / 2))
    : 0;

  return (
    <section className="py-10 sm:py-14 space-y-8">
      <style>{`
        @keyframes constellationFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
        @keyframes orbitRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes starTwinkle {
          0%, 100% { opacity: 0.18; }
          50% { opacity: 0.72; }
        }
        @keyframes popoverReveal {
          from { opacity: 0; transform: translateY(10px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes phoneSheen {
          0% { transform: translateX(-140%) skewX(-18deg); }
          100% { transform: translateX(260%) skewX(-18deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .c-float, .c-orbit, .c-star, .c-pop, .c-sheen { animation: none !important; }
        }
      `}</style>

      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono-code text-xs text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Overview</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTouring((prev) => !prev)}
            className={`hidden md:inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
              touring
                ? 'bg-[var(--accent)] text-[var(--accent-on)] border-transparent shadow-sm'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
            }`}
          >
            {touring ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Stop Tour</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Guided Tour</span>
              </>
            )}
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
      </div>

      {/* Heading + Filters */}
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <p className="inline-flex items-center gap-1.5 font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive Constellation</span>
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Everyday Apps Word Web
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Glide over any logo to light up its orbit and reveal the live app screen, key features,
            and download links—or hit <strong className="text-[var(--text-primary)]">Guided Tour</strong>{' '}
            to fly through all 10.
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
                  setTouring(false);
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

      {/* Desktop Creative Constellation Stage */}
      <div
        ref={stageRef}
        onPointerMove={handleStageMove}
        onPointerLeave={() => setParallax({ x: 0, y: 0 })}
        onClick={() => {
          setTouring(false);
          setPinnedId(null);
          setHoveredId(null);
        }}
        className="relative hidden md:block w-full h-[670px] rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-lg select-none"
      >
        {/* Dynamic Ambient Aurora Glow tracking active app */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-500"
          style={{
            background: activeApp
              ? `radial-gradient(520px circle at ${(activeApp.x / 1200) * 100}% ${(activeApp.y / 670) * 100}%, ${activeApp.color}2a, transparent 66%)`
              : `radial-gradient(620px circle at ${50 + parallax.x * 6}% ${50 + parallax.y * 6}%, rgba(16, 185, 129, 0.11), transparent 62%), radial-gradient(480px circle at 20% 25%, rgba(245, 158, 11, 0.08), transparent 60%), radial-gradient(480px circle at 82% 78%, rgba(59, 130, 246, 0.09), transparent 60%)`,
          }}
        />

        {/* Subtle Dot Field */}
        <div
          className="absolute inset-0 pointer-events-none opacity-65"
          style={{
            backgroundImage: 'radial-gradient(var(--dot-color) 1.2px, transparent 1.2px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* Rotating Orbital Rings behind Center Hub */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div
            className="c-orbit h-[290px] w-[290px] rounded-full border border-dashed border-[var(--border-strong)] opacity-35"
            style={{ animation: 'orbitRotate 48s linear infinite' }}
          />
        </div>
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div
            className="c-orbit h-[490px] w-[490px] rounded-full border border-dashed border-[var(--border-hairline)] opacity-60"
            style={{ animation: 'orbitRotate 76s linear infinite reverse' }}
          />
        </div>

        {/* Curved Energy Filaments + Traveling Signal Pulses */}
        <svg
          viewBox="0 0 1200 670"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {/* Ambient twinkling stars */}
          {STARS.map((s, i) => (
            <circle
              key={i}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill="currentColor"
              className="c-star text-[var(--text-primary)]"
              style={{ animation: `starTwinkle ${3.2 + (i % 3)}s ease-in-out ${s.delay}s infinite` }}
            />
          ))}

          {/* Hub → Cluster curved paths */}
          {Object.entries(CLUSTERS).map(([key, c], i) => {
            const d = curvePath(600, 335, c.hx, c.hy, i % 2 === 0 ? 0.16 : -0.16);
            const lit = activeApp ? activeApp.cluster === key : false;
            return (
              <g key={`hub-${key}`}>
                <path
                  d={d}
                  fill="none"
                  stroke={c.color}
                  strokeDasharray="6 7"
                  strokeWidth={lit ? 3 : 2}
                  strokeOpacity={activeApp ? (lit ? 0.92 : 0.12) : 0.42}
                  className="transition-all duration-300"
                />
                {(!activeApp || lit) && (
                  <circle r="3.5" fill={c.color} opacity={lit ? 0.95 : 0.65}>
                    <animateMotion
                      dur={`${3.6 + i * 0.55}s`}
                      repeatCount="indefinite"
                      path={d}
                    />
                  </circle>
                )}
              </g>
            );
          })}

          {/* Cluster → App curved filaments */}
          {WEB_APPS.map((app, i) => {
            const c = CLUSTERS[app.cluster];
            const d = curvePath(c.hx, c.hy, app.x, app.y, i % 2 === 0 ? -0.2 : 0.2);
            const matches = filter === 'all' || app.platforms.includes(filter);
            const lit = activeApp?.id === app.id;
            const opacity = activeApp ? (lit ? 0.96 : 0.08) : matches ? 0.46 : 0.07;
            return (
              <g key={`app-${app.id}`}>
                <path
                  d={d}
                  fill="none"
                  stroke={app.color}
                  strokeWidth={lit ? 3.8 : 2.1}
                  strokeOpacity={opacity}
                  className="transition-all duration-300"
                />
                {(lit || (!activeApp && matches)) && (
                  <circle r={lit ? 4.5 : 2.8} fill={app.color} opacity={lit ? 1 : 0.72}>
                    <animateMotion
                      dur={lit ? '1.8s' : `${4.2 + (i % 4) * 0.6}s`}
                      repeatCount="indefinite"
                      path={d}
                    />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {/* Living Center Hub */}
        <div
          className="absolute left-1/2 top-1/2 z-10 rounded-3xl border bg-[var(--bg-canvas)]/95 px-6 py-4 text-center shadow-xl min-w-[205px] backdrop-blur-md transition-all duration-300"
          style={{
            transform: `translate(calc(-50% + ${parallax.x * -8}px), calc(-50% + ${parallax.y * -8}px))`,
            borderColor: activeApp ? activeApp.color : 'var(--accent)',
            boxShadow: activeApp
              ? `0 18px 46px rgba(0,0,0,0.22), 0 0 32px ${activeApp.color}38`
              : undefined,
          }}
        >
          <div
            className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors"
            style={{ color: activeApp ? activeApp.color : 'var(--accent)' }}
          >
            {activeApp
              ? `${String(activeIndex + 1).padStart(2, '0')} / ${WEB_APPS.length} · ${CLUSTERS[activeApp.cluster].label}`
              : '2027 Collection'}
          </div>
          <div className="font-display text-xl font-bold text-[var(--text-primary)] mt-1">
            {activeApp ? activeApp.name : 'Everyday Apps'}
          </div>
          <div className="text-xs text-[var(--text-secondary)] mt-1">
            {activeApp
              ? activeApp.status
              : 'Hover a logo or press Tour'}
          </div>
        </div>

        {/* Cluster Pills */}
        {Object.entries(CLUSTERS).map(([key, c]) => {
          const lit = activeApp ? activeApp.cluster === key : false;
          return (
            <div
              key={key}
              className="absolute z-10 inline-flex items-center gap-1.5 rounded-full border bg-[var(--bg-canvas)]/95 px-3 py-1 text-[11px] font-semibold pointer-events-none whitespace-nowrap transition-all duration-300"
              style={{
                left: `${(c.hx / 1200) * 100}%`,
                top: `${(c.hy / 670) * 100}%`,
                transform: `translate(calc(-50% + ${parallax.x * -4}px), calc(-50% + ${parallax.y * -4}px))`,
                borderColor: lit ? c.color : 'var(--border-hairline)',
                color: lit ? 'var(--text-primary)' : 'var(--text-secondary)',
                opacity: activeApp && !lit ? 0.35 : 1,
              }}
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: c.color }} />
              <span>{c.label}</span>
            </div>
          );
        })}

        {/* Floating Real-Logo App Nodes */}
        {WEB_APPS.map((app, i) => {
          const matches = filter === 'all' || app.platforms.includes(filter);
          const isCurrent = activeApp?.id === app.id;
          const dimmed = activeApp ? !isCurrent : !matches;
          const depth = (i % 3 === 0 ? 10 : i % 3 === 1 ? 6 : 8);
          return (
            <button
              key={app.id}
              type="button"
              onMouseEnter={() => {
                cancelHide();
                if (!pinnedId && !touring) setHoveredId(app.id);
              }}
              onMouseLeave={scheduleHide}
              onClick={(e) => {
                e.stopPropagation();
                setTouring(false);
                setPinnedId((prev) => (prev === app.id ? null : app.id));
                setHoveredId(app.id);
              }}
              className={`absolute flex flex-col items-center gap-2 focus:outline-none transition-opacity duration-200 ${
                isCurrent ? 'z-30' : 'z-20'
              } ${dimmed ? 'opacity-20' : 'opacity-100'}`}
              style={{
                left: `${(app.x / 1200) * 100}%`,
                top: `${(app.y / 670) * 100}%`,
                transform: `translate(calc(-50% + ${parallax.x * depth}px), calc(-50% + ${parallax.y * depth}px))`,
              }}
            >
              <div
                className="c-float flex flex-col items-center gap-2"
                style={{
                  animation: isCurrent
                    ? 'none'
                    : `constellationFloat ${4.6 + (i % 4) * 0.5}s ease-in-out ${(i * 0.35).toFixed(2)}s infinite`,
                }}
              >
                <div className="relative">
                  {/* Soft pulsing halo behind active logo */}
                  {isCurrent && (
                    <span
                      className="absolute -inset-2.5 rounded-[26px] blur-md opacity-60 pointer-events-none"
                      style={{ backgroundColor: app.color }}
                    />
                  )}
                  <div
                    className={`relative h-[76px] w-[76px] rounded-[21px] overflow-hidden border-[2.5px] bg-[var(--bg-canvas)] shadow-lg transition-transform duration-200 ${
                      isCurrent ? 'scale-115' : 'hover:scale-110'
                    }`}
                    style={{
                      borderColor: app.color,
                      boxShadow: isCurrent ? `0 0 28px ${app.color}88` : undefined,
                    }}
                  >
                    <img
                      src={app.logo}
                      alt={`${app.name} logo`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 px-2.5 py-0.5 text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap shadow-sm">
                  {app.name}
                </span>
              </div>
            </button>
          );
        })}

        {/* Creative Side-by-Side Hover Preview Card with Device Bezel */}
        {activeApp && (
          <div
            key={activeApp.id}
            onMouseEnter={cancelHide}
            onMouseLeave={scheduleHide}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label={`${activeApp.name} preview`}
            className="c-pop absolute z-40 grid grid-cols-[235px_1fr] rounded-3xl border-2 bg-[var(--bg-canvas)]/96 backdrop-blur-xl shadow-2xl overflow-hidden"
            style={{
              width: `${popW}px`,
              left: `${popLeft}px`,
              top: `${popTop}px`,
              borderColor: activeApp.color,
              boxShadow: `0 28px 80px rgba(0,0,0,0.45), 0 0 38px ${activeApp.color}28`,
              animation: 'popoverReveal 0.22s cubic-bezier(0.22, 1, 0.36, 1) both',
            }}
          >
            {/* Left: Device Frame with Main App Screen + Glass Sheen */}
            <div
              className="relative flex items-center justify-center p-4 border-r border-[var(--border-hairline)] overflow-hidden"
              style={{
                background: `linear-gradient(155deg, ${activeApp.color}1e, var(--bg-band) 65%)`,
              }}
            >
              <div
                className={`relative w-full overflow-hidden shadow-2xl ${
                  activeApp.landscape
                    ? 'rounded-xl border border-[var(--border-strong)] bg-black p-1'
                    : 'rounded-[24px] border-[4px] border-slate-900/90 bg-slate-950 p-1'
                }`}
              >
                {!activeApp.landscape && (
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 z-10 h-1.5 w-12 rounded-full bg-slate-800/90" />
                )}
                <div className="relative overflow-hidden rounded-[18px]">
                  <img
                    src={activeApp.screen}
                    alt={`${activeApp.name} main screen`}
                    className={`w-full object-cover ${
                      activeApp.landscape ? 'h-[205px] object-center rounded-lg' : 'h-[325px] object-top'
                    }`}
                  />
                  {/* Subtle glass sheen sweep */}
                  <div
                    className="c-sheen pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/18 to-transparent"
                    style={{ animation: 'phoneSheen 2.4s ease-out 0.2s 1 both' }}
                  />
                </div>
              </div>
            </div>

            {/* Right: Features, Differentiator, Prev/Next & Download Links */}
            <div className="flex flex-col justify-between gap-3.5 p-5">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <img
                      src={activeApp.logo}
                      alt={activeApp.name}
                      className="h-11 w-11 rounded-xl border-2 object-cover shrink-0 shadow-sm"
                      style={{ borderColor: activeApp.color }}
                    />
                    <div>
                      <h2 className="font-display text-xl font-bold leading-tight text-[var(--text-primary)]">
                        {activeApp.name}
                      </h2>
                      <p className="text-xs text-[var(--text-secondary)]">{activeApp.cat}</p>
                    </div>
                  </div>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-bold shrink-0"
                    style={{
                      backgroundColor: `${activeApp.color}20`,
                      color: activeApp.color,
                    }}
                  >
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

                <div
                  className="rounded-xl border px-3 py-2 text-xs text-[var(--text-secondary)]"
                  style={{
                    borderColor: `${activeApp.color}40`,
                    backgroundColor: `${activeApp.color}0c`,
                  }}
                >
                  <strong className="text-[var(--text-primary)]">Why different:</strong>{' '}
                  {activeApp.diff}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap gap-1.5">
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
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                    >
                      <span>Web</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {!activeApp.play && !activeApp.ios && (
                    <span className="inline-flex items-center rounded-lg border border-pink-500/40 bg-pink-500/10 px-3 py-2 text-xs font-semibold text-pink-500">
                      Coming Soon
                    </span>
                  )}
                </div>

                {/* Prev / Next Orbit Stepper */}
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous app"
                    onClick={() => {
                      setTouring(false);
                      stepApp(-1);
                    }}
                    className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next app"
                    onClick={() => {
                      setTouring(false);
                      stepApp(1);
                    }}
                    className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile / Narrow Viewport Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
        {visibleApps.map((app) => (
          <article
            key={app.id}
            className="flex gap-3.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 shadow-sm"
            style={{ borderLeftWidth: '4px', borderLeftColor: app.color }}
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
                    <p className="text-[11px] font-medium" style={{ color: app.color }}>
                      {app.status}
                    </p>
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
          Click a logo to pin · Use <kbd className="font-mono-code">←</kbd>/<kbd className="font-mono-code">→</kbd> keys to orbit · <kbd className="font-mono-code">Esc</kbd> to close
        </span>
      </div>
    </section>
  );
}
