import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Orbit,
  Pause,
  Play,
  Share2,
  Sparkles,
} from 'lucide-react';

type PlatformFilter = 'all' | 'android' | 'ios' | 'web' | 'soon';
type OrbitKey = 'daily' | 'body' | 'create' | 'play';

interface PlanetApp {
  id: string;
  name: string;
  orbit: OrbitKey;
  angleDeg: number; // initial orbital angle
  color: string;
  logo: string;
  screen: string;
  landscape?: boolean;
  ringed?: boolean;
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

const ORBITS: Record<
  OrbitKey,
  { label: string; short: string; color: string; rx: number; ry: number; speedDegPerSec: number }
> = {
  daily: {
    label: 'Clarity & Daily',
    short: 'ORBIT I · DAILY',
    color: '#f59e0b',
    rx: 155,
    ry: 108,
    speedDegPerSec: 12,
  },
  body: {
    label: 'Body & Habits',
    short: 'ORBIT II · HABITS',
    color: '#10b981',
    rx: 255,
    ry: 174,
    speedDegPerSec: 8.2,
  },
  create: {
    label: 'Create & Connect',
    short: 'ORBIT III · CREATE',
    color: '#38bdf8',
    rx: 365,
    ry: 240,
    speedDegPerSec: 5.8,
  },
  play: {
    label: 'Play & Privacy',
    short: 'ORBIT IV · PRIVACY',
    color: '#ec4899',
    rx: 468,
    ry: 298,
    speedDegPerSec: 4.1,
  },
};

const PLANET_APPS: PlanetApp[] = [
  {
    id: 'drikastro',
    name: 'DrikAstro',
    orbit: 'daily',
    angleDeg: 215,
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
    orbit: 'daily',
    angleDeg: 35,
    color: '#3b82f6',
    logo: '/apps/openweather.png',
    screen: '/apps/screens/openweather.png',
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
    orbit: 'body',
    angleDeg: 292,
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
    orbit: 'body',
    angleDeg: 172,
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
    orbit: 'body',
    angleDeg: 52,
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
    orbit: 'create',
    angleDeg: 342,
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
    orbit: 'create',
    angleDeg: 102,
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
    orbit: 'create',
    angleDeg: 222,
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
    orbit: 'play',
    angleDeg: 145,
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
    orbit: 'play',
    angleDeg: 325,
    color: '#ec4899',
    logo: '/apps/tidely.png',
    screen: '/apps/screens/tidely.webp',
    ringed: true,
    cat: 'Period Tracker · Android (iOS in review)',
    platforms: ['android'],
    status: 'Live',
    purpose: '100% offline, encrypted menstrual cycle tracker with phase-based guidance.',
    features: ['SQLCipher encryption', 'Adaptive PCOS/irregular engine', 'Doctor-ready PDF reports'],
    diff: 'Zero internet permission & one-time Pro — never a subscription.',
    play: 'https://play.google.com/store/apps/details?id=app.tidely',
    web: 'https://tidelyapp.web.app',
  },
];

const FILTERS: Array<{ id: PlatformFilter; label: string }> = [
  { id: 'all', label: 'All (10)' },
  { id: 'android', label: 'Android' },
  { id: 'ios', label: 'iOS' },
  { id: 'web', label: 'Web' },
];

// Deterministic starfield coordinates
const STARFIELD = Array.from({ length: 58 }, (_, i) => ({
  x: ((i * 197 + 37) % 1060) + 20,
  y: ((i * 131 + 23) % 640) + 20,
  r: 0.9 + (i % 3) * 0.65,
  delay: (i * 0.37) % 4.5,
}));

const CENTER_X = 550;
const CENTER_Y = 340;

export function GooglePlayIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 26" aria-hidden="true">
      <path fill="#32BBFF" d="M1 1L14 13 1 25Z" />
      <path fill="#00D26A" d="M1 1L17 10 14 13Z" />
      <path fill="#FFCE00" d="M17 10L23 13 17 16 14 13Z" />
      <path fill="#FF4B55" d="M1 25L14 13 17 16Z" />
    </svg>
  );
}

export function AppleIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
    </svg>
  );
}

interface AppsWordWebProps {
  onBack: () => void;
}

export function AppsWordWeb({ onBack }: AppsWordWebProps) {
  const [filter, setFilter] = useState<PlatformFilter>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [orbitPlaying, setOrbitPlaying] = useState(true);
  const [touring, setTouring] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [dockHoverIdx, setDockHoverIdx] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0); // accumulated orbit seconds

  const stageRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);

  const visibleApps = useMemo(
    () => PLANET_APPS.filter((a) => filter === 'all' || a.platforms.includes(filter)),
    [filter]
  );
  const activeId = pinnedId ?? hoveredId;
  const activeApp = PLANET_APPS.find((a) => a.id === activeId) ?? null;
  const activeIndex = activeApp ? PLANET_APPS.findIndex((a) => a.id === activeApp.id) : -1;

  // Smoothly advance orbital angles using rAF; freezes seamlessly while inspecting any planet
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!orbitPlaying || activeId !== null || prefersReduced) {
      lastFrameRef.current = null;
      return;
    }
    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      } else {
        const dt = Math.min(0.06, (now - lastFrameRef.current) / 1000);
        lastFrameRef.current = now;
        setElapsed((prev) => prev + dt);
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [orbitPlaying, activeId]);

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
    }, 180);
  };

  const getPlanetPos = (app: PlanetApp) => {
    const orb = ORBITS[app.orbit];
    const rad = ((app.angleDeg + elapsed * orb.speedDegPerSec) * Math.PI) / 180;
    return {
      x: CENTER_X + Math.cos(rad) * orb.rx,
      y: CENTER_Y + Math.sin(rad) * orb.ry,
    };
  };

  const stepPlanet = (dir: -1 | 1) => {
    const pool = visibleApps.length > 0 ? visibleApps : PLANET_APPS;
    const cur = pool.findIndex((a) => a.id === activeId);
    const nextIdx = cur === -1 ? 0 : (cur + dir + pool.length) % pool.length;
    setPinnedId(pool[nextIdx].id);
    setHoveredId(pool[nextIdx].id);
  };

  // Auto-guided planetary tour
  useEffect(() => {
    if (!touring) return;
    const pool = visibleApps.length > 0 ? visibleApps : PLANET_APPS;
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

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTouring(false);
        setPinnedId(null);
        setHoveredId(null);
      } else if (activeId && e.key === 'ArrowRight') {
        setTouring(false);
        stepPlanet(1);
      } else if (activeId && e.key === 'ArrowLeft') {
        setTouring(false);
        stepPlanet(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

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
  const stageH = stageRef.current?.clientHeight || 680;
  const activePos = activeApp ? getPlanetPos(activeApp) : null;
  const popW = Math.min(585, stageW - 36);
  const popH = 385;
  const popLeft = activePos
    ? activePos.x < CENTER_X
      ? Math.min(stageW - popW - 18, (activePos.x / 1100) * stageW + 58)
      : Math.max(18, (activePos.x / 1100) * stageW - popW - 58)
    : 0;
  const popTop = activePos
    ? Math.max(18, Math.min(stageH - popH - 18, (activePos.y / 680) * stageH - popH / 2))
    : 0;

  return (
    <section className="pt-3 pb-10 sm:pt-4 sm:pb-12 space-y-5">
      <style>{`
        @keyframes starPulse {
          0%, 100% { opacity: 0.16; }
          50% { opacity: 0.78; }
        }
        @keyframes sunCorona {
          0%, 100% { transform: translate(-50%, -50%) scale(0.95); opacity: 0.55; }
          50% { transform: translate(-50%, -50%) scale(1.09); opacity: 0.92; }
        }
        @keyframes cardPop {
          from { opacity: 0; transform: translateY(10px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes glassSweep {
          0% { transform: translateX(-140%) skewX(-18deg); }
          100% { transform: translateX(260%) skewX(-18deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .p-star, .p-corona, .p-card, .p-sweep { animation: none !important; }
        }
      `}</style>

      {/* Desktop Planetary Solar System Stage — framed immediately above the fold */}
      <div
        ref={stageRef}
        onClick={() => {
          setTouring(false);
          setPinnedId(null);
          setHoveredId(null);
        }}
        className="relative hidden md:block w-full h-[calc(100vh-195px)] min-h-[540px] max-h-[650px] rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-xl select-none"
      >
        {/* Deep Cosmos / Observatory Ambient Backdrop */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-500"
          style={{
            background: activeApp
              ? `radial-gradient(560px circle at ${((activePos?.x ?? CENTER_X) / 1100) * 100}% ${((activePos?.y ?? CENTER_Y) / 680) * 100}%, ${activeApp.color}2a, transparent 66%), radial-gradient(ellipse 65% 58% at 50% 50%, rgba(251, 191, 36, 0.08), transparent 72%)`
              : 'radial-gradient(ellipse 58% 52% at 50% 50%, rgba(251, 191, 36, 0.12), transparent 62%), radial-gradient(ellipse 85% 75% at 50% 50%, rgba(56, 189, 248, 0.08), transparent 75%)',
          }}
        />

        {/* SVG Starfield & Elliptical Planetary Orbits */}
        <svg
          viewBox="0 0 1100 680"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {/* Twinkling Stars */}
          {STARFIELD.map((s, i) => (
            <circle
              key={i}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill="currentColor"
              className="p-star text-[var(--text-primary)]"
              style={{ animation: `starPulse ${3.1 + (i % 4) * 0.7}s ease-in-out ${s.delay}s infinite` }}
            />
          ))}

          {/* Concentric Elliptical Orbit Paths */}
          {Object.entries(ORBITS).map(([key, orb]) => {
            const lit = activeApp ? activeApp.orbit === key : false;
            return (
              <g key={key}>
                <ellipse
                  cx={CENTER_X}
                  cy={CENTER_Y}
                  rx={orb.rx}
                  ry={orb.ry}
                  fill="none"
                  stroke={orb.color}
                  strokeWidth={lit ? 2.8 : 1.5}
                  strokeDasharray={lit ? undefined : '5 7'}
                  strokeOpacity={activeApp ? (lit ? 0.85 : 0.14) : 0.36}
                  className="transition-all duration-300"
                />
                {/* Delicate Orbit Ring Label at top */}
                <text
                  x={CENTER_X}
                  y={CENTER_Y - orb.ry - 7}
                  textAnchor="middle"
                  fill={orb.color}
                  fontSize="10"
                  fontWeight="700"
                  letterSpacing="2"
                  opacity={activeApp ? (lit ? 0.95 : 0.18) : 0.65}
                  className="font-mono-code transition-opacity duration-300"
                >
                  {orb.short}
                </text>
              </g>
            );
          })}

          {/* Subtle gravity tether line from Sun to Active Planet */}
          {activeApp && activePos && (
            <line
              x1={CENTER_X}
              y1={CENTER_Y}
              x2={activePos.x}
              y2={activePos.y}
              stroke={activeApp.color}
              strokeWidth="2"
              strokeDasharray="4 6"
              strokeOpacity="0.72"
            />
          )}
        </svg>

        {/* Central Radiant Sun */}
        <div
          className="p-corona pointer-events-none absolute left-1/2 top-1/2 h-[156px] w-[156px] rounded-full blur-2xl"
          style={{
            background: activeApp
              ? `radial-gradient(circle, ${activeApp.color}88, transparent 70%)`
              : 'radial-gradient(circle, rgba(251, 191, 36, 0.72), rgba(245, 158, 11, 0.25) 55%, transparent 72%)',
            animation: 'sunCorona 4.6s ease-in-out infinite',
          }}
        />
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex h-[126px] w-[126px] flex-col items-center justify-center rounded-full border-2 text-center shadow-2xl transition-all duration-300"
          style={{
            background: activeApp
              ? `radial-gradient(circle at 35% 30%, ${activeApp.color}, #111827 88%)`
              : 'radial-gradient(circle at 35% 30%, #fde68a, #f59e0b 55%, #b45309 100%)',
            borderColor: activeApp ? activeApp.color : 'rgba(254, 243, 199, 0.9)',
            color: activeApp ? '#ffffff' : '#1f1300',
            boxShadow: activeApp
              ? `0 0 42px ${activeApp.color}66`
              : '0 0 46px rgba(245, 158, 11, 0.55)',
          }}
        >
          <span className="font-mono-code text-[10px] font-bold uppercase tracking-[0.14em] opacity-85">
            {activeApp ? `${String(activeIndex + 1).padStart(2, '0')} / 10` : '2027'}
          </span>
          <span className="font-display text-sm font-extrabold leading-tight px-2 mt-0.5">
            {activeApp ? activeApp.name : 'App System'}
          </span>
          <span className="text-[10px] font-semibold opacity-80 mt-0.5">
            {activeApp ? activeApp.status : orbitPlaying ? 'Orbiting' : 'Paused'}
          </span>
        </div>

        {/* Orbiting Planets (Exact Real App Logos) */}
        {PLANET_APPS.map((app) => {
          const pos = getPlanetPos(app);
          const matches = filter === 'all' || app.platforms.includes(filter);
          const isCurrent = activeApp?.id === app.id;
          const dimmed = activeApp ? !isCurrent : !matches;
          const planetSize = app.orbit === 'daily' ? 60 : app.orbit === 'body' ? 64 : app.orbit === 'create' ? 66 : 62;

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
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 focus:outline-none transition-opacity duration-200 ${
                isCurrent ? 'z-30' : 'z-20'
              } ${dimmed ? 'opacity-20' : 'opacity-100'}`}
              style={{
                left: `${(pos.x / 1100) * 100}%`,
                top: `${(pos.y / 680) * 100}%`,
              }}
            >
              <div className="relative flex items-center justify-center">
                {/* Saturn-style ring for Tidely (Coming Soon world) */}
                {app.ringed && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute w-[96px] h-[30px] rounded-full border-2 border-pink-400/70 -rotate-12"
                  />
                )}
                {/* Atmosphere halo when focused */}
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2.5 rounded-full blur-md opacity-70"
                    style={{ backgroundColor: app.color }}
                  />
                )}
                {/* Spherical Planet Frame holding the Real Logo */}
                <div
                  className={`relative rounded-full overflow-hidden border-[2.5px] bg-[var(--bg-canvas)] shadow-xl transition-transform duration-200 ${
                    isCurrent ? 'scale-118' : 'hover:scale-112'
                  }`}
                  style={{
                    width: `${planetSize}px`,
                    height: `${planetSize}px`,
                    borderColor: app.color,
                    boxShadow: isCurrent
                      ? `0 0 28px ${app.color}aa, inset 0 0 12px rgba(255,255,255,0.22)`
                      : `0 6px 20px rgba(0,0,0,0.45), 0 0 12px ${app.color}38`,
                  }}
                >
                  <img
                    src={app.logo}
                    alt={`${app.name} logo`}
                    className="h-full w-full object-cover"
                  />
                  {/* Subtle planetary lighting sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.22), transparent 45%, rgba(0,0,0,0.22) 100%)',
                    }}
                  />
                </div>
              </div>
              <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/92 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-primary)] whitespace-nowrap shadow-sm backdrop-blur-xs">
                {app.name}
              </span>
            </button>
          );
        })}

        {/* Side-by-Side Planet Detail Card with Device Bezel */}
        {activeApp && (
          <div
            key={activeApp.id}
            onMouseEnter={cancelHide}
            onMouseLeave={scheduleHide}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label={`${activeApp.name} preview`}
            className="p-card absolute z-40 grid grid-cols-[232px_1fr] rounded-3xl border-2 bg-[var(--bg-canvas)]/96 backdrop-blur-xl shadow-2xl overflow-hidden"
            style={{
              width: `${popW}px`,
              left: `${popLeft}px`,
              top: `${popTop}px`,
              borderColor: activeApp.color,
              boxShadow: `0 28px 80px rgba(0,0,0,0.48), 0 0 38px ${activeApp.color}30`,
              animation: 'cardPop 0.22s cubic-bezier(0.22, 1, 0.36, 1) both',
            }}
          >
            {/* Left: Main App Screen inside Device Frame */}
            <div
              className="relative flex items-center justify-center p-4 border-r border-[var(--border-hairline)] overflow-hidden"
              style={{
                background: `linear-gradient(155deg, ${activeApp.color}22, var(--bg-band) 68%)`,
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
                  <div
                    className="p-sweep pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/18 to-transparent"
                    style={{ animation: 'glassSweep 2.4s ease-out 0.15s 1 both' }}
                  />
                </div>
              </div>
            </div>

            {/* Right: Features, Differentiator & Download Links */}
            <div className="flex flex-col justify-between gap-3.5 p-5">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <img
                      src={activeApp.logo}
                      alt={activeApp.name}
                      className="h-11 w-11 rounded-full border-2 object-cover shrink-0 shadow-sm"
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
                    backgroundColor: `${activeApp.color}0d`,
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
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--bg-pill-active)] px-3 py-2 text-xs font-semibold text-[var(--text-pill-active)] hover:opacity-90 transition-opacity"
                    >
                      <GooglePlayIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>Google Play</span>
                    </a>
                  )}
                  {activeApp.ios && (
                    <a
                      href={activeApp.ios}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                    >
                      <AppleIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>App Store</span>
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

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous planet"
                    onClick={() => {
                      setTouring(false);
                      stepPlanet(-1);
                    }}
                    className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next planet"
                    onClick={() => {
                      setTouring(false);
                      stepPlanet(1);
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

      {/* Liquid Glass OS Dock / Live App Switcher (macOS-style magnification synced with orbits) */}
      <div className="hidden md:flex flex-col items-center gap-2 -mt-2">
        <div
          onMouseLeave={() => {
            setDockHoverIdx(null);
            scheduleHide();
          }}
          className="relative inline-flex items-end gap-2.5 rounded-[26px] border border-[var(--border-strong)] bg-[var(--bg-surface)]/75 px-4 py-2.5 backdrop-blur-xl shadow-xl"
          style={{
            boxShadow:
              '0 18px 46px -14px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
          }}
          role="toolbar"
          aria-label="Live App Switcher Dock"
        >
          {PLANET_APPS.map((app, i) => {
            const matches = filter === 'all' || app.platforms.includes(filter);
            const isCurrent = activeApp?.id === app.id;
            const dist = dockHoverIdx === null ? 99 : Math.abs(dockHoverIdx - i);
            const scale =
              dist === 0 ? 1.5 : dist === 1 ? 1.24 : dist === 2 ? 1.09 : 1;
            const liftY =
              dist === 0 ? -14 : dist === 1 ? -7 : dist === 2 ? -2 : 0;

            return (
              <button
                key={`dock-${app.id}`}
                type="button"
                aria-label={`Inspect ${app.name}`}
                onMouseEnter={() => {
                  cancelHide();
                  setDockHoverIdx(i);
                  if (!pinnedId && !touring) setHoveredId(app.id);
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  setTouring(false);
                  setPinnedId((prev) => (prev === app.id ? null : app.id));
                  setHoveredId(app.id);
                }}
                className={`group relative flex flex-col items-center focus:outline-none transition-opacity duration-200 ${
                  matches ? 'opacity-100' : 'opacity-25'
                }`}
              >
                {/* Floating macOS-style label pill */}
                {dockHoverIdx === i && (
                  <span
                    className="pointer-events-none absolute -top-11 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)]/95 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-primary)] whitespace-nowrap shadow-md backdrop-blur-md"
                  >
                    {app.name}
                  </span>
                )}

                <div
                  className="h-12 w-12 rounded-[14px] overflow-hidden border-2 bg-[var(--bg-canvas)] shadow-md transition-all duration-150 ease-out"
                  style={{
                    borderColor: isCurrent || dockHoverIdx === i ? app.color : 'var(--border-hairline)',
                    transform: `translateY(${liftY}px) scale(${scale})`,
                    boxShadow:
                      isCurrent || dockHoverIdx === i
                        ? `0 10px 24px -6px ${app.color}88`
                        : undefined,
                  }}
                >
                  <img
                    src={app.logo}
                    alt={app.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Running indicator dot */}
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 rounded-full transition-all duration-200"
                  style={{
                    backgroundColor: isCurrent ? app.color : 'transparent',
                    boxShadow: isCurrent ? `0 0 8px ${app.color}` : undefined,
                  }}
                />
              </button>
            );
          })}
        </div>
        <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
          Live App Dock · Hover to magnify &amp; focus planet · Click to pin
        </span>
      </div>

      {/* Mobile / Narrow Viewport Grid */}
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
                    className="h-8 w-8 rounded-full border object-cover shrink-0"
                    style={{ borderColor: app.color }}
                  />
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-[var(--text-primary)] truncate">
                      {app.name}
                    </h3>
                    <p className="text-[11px] font-medium" style={{ color: app.color }}>
                      {ORBITS[app.orbit].label} · {app.status}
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
                    className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-pill-active)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-pill-active)]"
                  >
                    <GooglePlayIcon className="h-3 w-3 shrink-0" />
                    <span>Google Play</span>
                  </a>
                )}
                {app.ios && (
                  <a
                    href={app.ios}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)]"
                  >
                    <AppleIcon className="h-3 w-3 shrink-0" />
                    <span>App Store</span>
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

      {/* Orbit Legend + Controls Below the Stage (so #app-web opens directly on the Planetary System + Dock) */}
      <div className="pt-4 border-t border-[var(--border-hairline)] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
          <div className="flex flex-wrap gap-4">
            {Object.values(ORBITS).map((orb) => (
              <span key={orb.label} className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: orb.color }} />
                <span>{orb.label}</span>
              </span>
            ))}
          </div>
          <span className="hidden md:inline">
            Hover pauses orbit · Click to pin · <kbd className="font-mono-code">←</kbd>/<kbd className="font-mono-code">→</kbd> to jump planets
          </span>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <p className="inline-flex items-center gap-1.5 font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>4 Orbits · 10 Worlds</span>
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              The App Planetary System
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Ten purpose-built apps orbiting around everyday life. Hover any planet or dock icon to
              pause its orbit and inspect its main screen, features, and store links.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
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
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold border transition-colors ${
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

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono-code text-xs text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Overview</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setOrbitPlaying((prev) => !prev);
                setTouring(false);
              }}
              className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
            >
              {orbitPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause Orbits</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume Orbits</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setTouring((prev) => !prev)}
              className={`hidden md:inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                touring
                  ? 'bg-[var(--accent)] text-[var(--accent-on)] border-transparent shadow-sm'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
              }`}
            >
              <Orbit className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{touring ? 'Stop Tour' : 'Guided Tour'}</span>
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
                  <span>Share System</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
