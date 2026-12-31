import { useEffect, useState, type FormEvent, type PointerEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Command,
  Copy,
  Cpu,
  LayoutGrid,
  Moon,
  Radio,
  Share2,
  Smartphone,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type CertificationItem,
} from './data/portfolio';
import { Reveal } from './components/Reveal';
import { BentoPreview } from './components/BentoPreview';
import { CommandPalette } from './components/CommandPalette';
import { CircularStamp } from './components/CircularStamp';
import { CompanyLogo, IssuerLogo, MonogramLogo, ProjectBadge } from './components/Logos';
import { AppsWordWeb, AppleIcon, GooglePlayIcon } from './components/AppsWordWeb';

type PageTab = 'overview' | 'apps' | 'web';
type WorkFilter = 'Featured' | 'Shipped Apps' | 'AI & CV' | 'Open Source' | 'All';
type ThemeMode = 'light' | 'dark';

const HERO_PILLS = [
  { label: 'Kotlin & Compose', tilt: '-rotate-3' },
  { label: 'Edge AI', tilt: 'rotate-2' },
  { label: 'BLE & IoT', tilt: '-rotate-2' },
  { label: 'WebRTC', tilt: 'rotate-3' },
  { label: 'KMP', tilt: '-rotate-1' },
  { label: 'SwiftUI', tilt: 'rotate-2' },
];

const HERO_UNIFIED = {
  roleTitle: 'Senior Technical Specialist · Mobile & AI Architect',
  bio: 'With 12+ years of experience, I’ve mentored 30+ developers and architected enterprise Android (Kotlin, Compose, MVI, NDK), Edge AI, and real-time WebRTC/IoT systems—alongside 13+ live apps on Google Play & the App Store.',
  tagline: 'I Architect Mobile & AI Systems That Scale & Ship.',
};

const ABOUT_STATS = [
  { value: '12+', label: 'Years Experience' },
  { value: '106+', label: 'Public GitHub Repos' },
  { value: '13+', label: 'Live Store Apps' },
  { value: '17', label: 'Verified Certifications' },
];

const ABOUT_CHECKLIST = [
  'Senior Technical Specialist @ HCLTech',
  'Ex-Senior Lead Engineer @ Guardian Life',
  '9+ Independent Store Apps Shipped',
  'Anthropic, JetBrains & Google Cloud Certified',
];

const SERVICES = [
  {
    id: 'mobile-apps',
    icon: Smartphone,
    tag: 'ANDROID · IOS · KMP',
    accentBg: 'from-emerald-500 to-teal-500',
    title: 'Mobile App Engineering',
    description:
      'End-to-end development of fast, reliable Android, iOS, and Kotlin Multiplatform apps—from architecture and UI craft to Play Store & App Store launch.',
    proof: 'Shipped Momentum, Kinetic, PulseClock & Zero-Cut',
  },
  {
    id: 'ai-products',
    icon: Cpu,
    tag: 'EDGE AI · RAG · LLMS',
    accentBg: 'from-violet-500 to-fuchsia-500',
    title: 'Practical AI & Automation',
    description:
      'Private on-device voice AI, computer vision (facial recognition & liveness), and custom RAG workflows that turn your business data into smart tools.',
    proof: 'Built Raniva (13-language offline AI) & MeetMind',
  },
  {
    id: 'iot-rtc',
    icon: Radio,
    tag: 'BLE · WEBRTC · ENTERPRISE',
    accentBg: 'from-sky-500 to-indigo-500',
    title: 'IoT, Real-Time & Architecture',
    description:
      'Scalable BLE smart-device pairing, low-latency WebRTC video/audio, and technical leadership to modernize legacy codebases or scale engineering teams.',
    proof: 'Architected platforms at Guardian Life, Ayla & Vectone',
  },
];

const TRUST_LOGOS = [
  { name: 'HCLTech', kind: 'company' as const },
  { name: 'Guardian Life', kind: 'company' as const },
  { name: 'Ayla Networks', kind: 'company' as const },
  { name: 'Worktual (Vectone)', kind: 'company' as const },
  { name: 'Gingerbox Mobility', kind: 'company' as const },
  { name: 'Anubavam LLC', kind: 'company' as const },
  { name: 'Valley Point', kind: 'company' as const },
  { name: 'Anthropic', kind: 'issuer' as const },
  { name: 'JetBrains', kind: 'issuer' as const },
  { name: 'Google Cloud', kind: 'issuer' as const },
];

const WORK_FILTERS: WorkFilter[] = ['Featured', 'Shipped Apps', 'AI & CV', 'Open Source', 'All'];
const FEATURED_IDS = new Set([
  'raniva',
  'zero-cut',
  'drikastro',
  'momentum',
  'meetmind',
  'ios-for-android-devs',
]);

const CERT_FILTERS: Array<'All' | CertificationItem['category']> = [
  'All',
  'AI & LLM',
  'Kotlin & Mobile',
  'Cloud & Core',
];

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = localStorage.getItem('color-scheme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

function handleCardPointerMove(e: PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

function getInitialTab(): PageTab {
  if (typeof window === 'undefined') return 'overview';
  const params = new URLSearchParams(window.location.search);
  if (params.get('tab') === 'web' || window.location.hash === '#app-web') {
    return 'web';
  }
  if (params.get('tab') === 'apps' || window.location.hash === '#apps') {
    return 'apps';
  }
  return 'overview';
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeTab, setActiveTab] = useState<PageTab>(getInitialTab);
  const [expandedExp, setExpandedExp] = useState<string>('hcltech');
  const [workFilter, setWorkFilter] = useState<WorkFilter>('Featured');
  const [appsTabFilter, setAppsTabFilter] = useState<WorkFilter>('All');
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [certFilter, setCertFilter] = useState<'All' | CertificationItem['category']>('All');
  const [cmdOpen, setCmdOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedAppsLink, setCopiedAppsLink] = useState(false);

  // Contact form state (opens pre-filled mailto without backend)
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('Senior / Lead Engineering Role');
  const [contactNotes, setContactNotes] = useState('');

  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', theme);
    }
    try {
      localStorage.setItem('color-scheme', theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme' && (e.newValue === 'light' || e.newValue === 'dark')) {
        setTheme(e.newValue);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    const onHashChange = () => {
      if (window.location.hash === '#app-web') {
        setActiveTab('web');
      } else if (window.location.hash === '#apps') {
        setActiveTab('apps');
      }
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `[Portfolio] ${contactTopic}${contactName ? ` — ${contactName}` : ''}`;
    const body = [
      contactName ? `Name: ${contactName}` : '',
      contactEmail ? `Reply-To: ${contactEmail}` : '',
      `Topic: ${contactTopic}`,
      '',
      contactNotes || 'Hi Sudhakar, I would like to connect regarding...',
    ]
      .filter(Boolean)
      .join('\n');
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyAppsLink = async () => {
    const shareUrl = `${window.location.origin}/#apps`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedAppsLink(true);
      setTimeout(() => setCopiedAppsLink(false), 2400);
    } catch {
      window.location.hash = '#apps';
    }
  };

  const openAppsTab = (filter: WorkFilter = 'All') => {
    setAppsTabFilter(filter);
    setActiveTab('apps');
    window.history.replaceState(null, '', '#apps');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openWebTab = () => {
    setActiveTab('web');
    window.history.replaceState(null, '', '#app-web');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openOverviewTab = (hash = '') => {
    setActiveTab('overview');
    window.history.replaceState(null, '', hash || window.location.pathname);
    if (hash) {
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView();
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToSection = (hash: string) => {
    if (activeTab !== 'overview') {
      openOverviewTab(hash);
    } else {
      document.querySelector(hash)?.scrollIntoView();
    }
  };

  const filterProjectList = (filter: WorkFilter) =>
    PROJECTS.filter((project) => {
      if (filter === 'All') return true;
      if (filter === 'Featured') return FEATURED_IDS.has(project.id);
      if (filter === 'Shipped Apps')
        return project.category === 'Shipped Apps' || project.id === 'raniva';
      if (filter === 'AI & CV') return project.category === 'AI & CV';
      return Boolean(project.repoUrl);
    });

  const filteredProjects = filterProjectList(workFilter);
  const appsCatalogProjects = filterProjectList(appsTabFilter);

  const baseCerts =
    certFilter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === certFilter);

  const visibleCerts = showAllCerts || certFilter !== 'All' ? baseCerts : baseCerts.slice(0, 5);

  return (
    <div className="min-h-screen text-[var(--text-secondary)]">
      <div className="scroll-progress" aria-hidden="true" />

      <a
        href="#main-content"
        className="visually-hidden focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[var(--accent)] focus:px-3.5 py-2 focus:text-xs focus:font-semibold focus:text-[var(--accent-on)]"
      >
        Skip to content
      </a>

      {/* Editorial Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-header)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              openOverviewTab();
            }}
            className="flex items-center gap-2.5 text-[var(--text-primary)] hover:opacity-85 transition-opacity"
          >
            <MonogramLogo className="h-7 w-7" />
            <span className="font-serif-editorial text-2xl tracking-tight">Sudhakar</span>
          </a>

          <nav
            aria-label="Primary"
            className="flex items-center gap-2 sm:gap-5 text-xs sm:text-sm text-[var(--text-secondary)]"
          >
            <button
              type="button"
              onClick={() => openOverviewTab()}
              aria-current={activeTab === 'overview' ? 'page' : undefined}
              className={`rounded-full px-2.5 sm:px-3 py-1 transition-colors ${
                activeTab === 'overview'
                  ? 'bg-[var(--bg-band)] font-medium text-[var(--text-primary)]'
                  : 'hover:text-[var(--text-primary)]'
              }`}
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => openAppsTab('All')}
              aria-current={activeTab === 'apps' ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1 transition-colors ${
                activeTab === 'apps'
                  ? 'bg-[var(--bg-pill-active)] font-medium text-[var(--text-pill-active)]'
                  : 'hover:text-[var(--text-primary)]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Apps ({PROJECTS.length})</span>
            </button>
            <button
              type="button"
              onClick={openWebTab}
              aria-current={activeTab === 'web' ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1 transition-colors ${
                activeTab === 'web'
                  ? 'bg-[var(--bg-pill-active)] font-medium text-[var(--text-pill-active)]'
                  : 'hover:text-[var(--text-primary)]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>App Web</span>
            </button>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('#about');
              }}
              className="hidden md:inline hover:text-[var(--text-primary)] transition-colors"
            >
              About
            </a>
            <a
              href="#experience"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('#experience');
              }}
              className="hidden md:inline hover:text-[var(--text-primary)] transition-colors"
            >
              Experience
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('#contact');
              }}
              className="hidden md:inline hover:text-[var(--text-primary)] transition-colors"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
              aria-pressed={theme === 'dark'}
              className="inline-flex items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
            >
              {theme === 'light' ? (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label="Open quick command palette"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono-code text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Command className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
              <span>⌘K</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-pill-active)] px-4 py-2 text-xs font-semibold text-[var(--text-pill-active)] hover:opacity-90 transition-opacity"
            >
              <span>Book A Call</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-6xl px-5">
        {activeTab === 'web' ? (
          <AppsWordWeb onBack={() => openOverviewTab()} />
        ) : activeTab === 'apps' ? (
          /* Dedicated Tomorrow Lab-Inspired Apps & Projects Catalog Tab */
          <section className="py-12 sm:py-16 space-y-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => openOverviewTab()}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono-code text-xs text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Overview</span>
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyAppsLink}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono-code text-xs text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  {copiedAppsLink ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>Link Copied!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Share Link</span>
                    </>
                  )}
                </button>
                <span className="hidden sm:inline font-mono-code text-xs text-[var(--accent)]">
                  PRODUCT &amp; ENGINEERING CATALOG
                </span>
              </div>
            </div>

            <div className="space-y-4 border-b border-[var(--border-hairline)] pb-8">
              <h1 className="font-serif-editorial text-4xl sm:text-6xl text-[var(--text-primary)]">
                Apps &amp; Systems <span className="gradient-text">Built to Ship.</span>
              </h1>
              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                My independent mobile apps shipped on Google Play and the App Store alongside
                open-source Android, iOS, and AI builds.
              </p>

              <div role="group" aria-label="Filter apps catalog" className="flex flex-wrap gap-2 pt-2">
                {WORK_FILTERS.filter((f) => f !== 'Featured').map((filter) => {
                  const active = appsTabFilter === filter;
                  const count = filterProjectList(filter).length;
                  return (
                    <button
                      key={filter}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setAppsTabFilter(filter)}
                      className={`rounded-full px-3.5 py-1.5 font-mono-code text-xs transition-colors ${
                        active
                          ? 'bg-[var(--bg-pill-active)] text-[var(--text-pill-active)]'
                          : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {filter === 'Shipped Apps' ? 'Mobile Apps' : filter} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 items-start">
              {appsCatalogProjects.map((project, idx) => {
                const indexLabel = String(idx + 1).padStart(2, '0');
                return (
                  <article
                    key={project.id}
                    onPointerMove={handleCardPointerMove}
                    className="spotlight-card group flex flex-col justify-between rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-band)] p-6 hover:border-[var(--border-strong)] transition-all duration-200"
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between font-mono-code text-[11px] text-[var(--text-muted)]">
                        <span>
                          {indexLabel} / {project.category.toUpperCase()}
                        </span>
                        <span>{project.language}</span>
                      </div>
                      <BentoPreview projectId={project.id} />
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-3">
                          <ProjectBadge id={project.id} name={project.name} />
                          <div>
                            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                              {project.name}
                            </h2>
                            <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                              {project.tagline}
                            </span>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-hairline)]">
                      <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                        {project.tags.slice(0, 3).join(' · ')}
                      </span>

                      <div className="flex items-center gap-2">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-pill-active)] px-3 py-1.5 text-xs font-medium text-[var(--text-pill-active)] hover:opacity-90 transition-opacity"
                          >
                            <span>Preview</span>
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                        {project.playStoreUrl && (
                          <a
                            href={project.playStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-code text-xs text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                          >
                            <GooglePlayIcon className="h-3.5 w-3.5 shrink-0" />
                            <span>Play</span>
                          </a>
                        )}
                        {project.appStoreUrl && (
                          <a
                            href={project.appStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-code text-xs text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                          >
                            <AppleIcon className="h-3.5 w-3.5 shrink-0" />
                            <span>iOS</span>
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-code text-xs text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-band)] p-6">
              <div>
                <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  Want to build something similar?
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  Available for Senior Technical Specialist roles and custom app/AI engagements.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigateToSection('#contact')}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-pill-active)] px-5 py-2.5 text-sm font-medium text-[var(--text-pill-active)] hover:opacity-90 transition-opacity"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        ) : (
          <>
        {/* Asymmetric Editorial Hero (Dribbble-inspired) */}
        <section id="top" className="py-10 sm:py-16">
          {/* Status Bar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono-code text-xs text-[var(--text-muted)]">
              Senior Technical Specialist @ HCLTech · 12+ Yrs Experience
            </span>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono-code text-xs text-[var(--text-primary)] shadow-xs">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>Available for Technical Leadership &amp; Product Builds</span>
            </div>
          </div>

          {/* 3-Column Asymmetric Editorial Composition */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Cluster: Stats, Floating Tilted Skill Pills, Stamp & Big Serif Name */}
            <div className="lg:col-span-4 space-y-6 order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    12+ Yrs
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">Mobile &amp; AI Experience</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    13+ Apps
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">Live on Play &amp; App Store</div>
                </div>
              </div>

              {/* Floating Tilted Skill Pills */}
              <div className="flex flex-wrap gap-2 py-2" aria-label="Core capabilities">
                {HERO_PILLS.map((pill) => (
                  <span
                    key={pill.label}
                    className={`${pill.tilt} inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-primary)] shadow-sm transition-all duration-200 hover:rotate-0 hover:scale-110 hover:-translate-y-1 hover:border-[var(--accent)]`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                    {pill.label}
                  </span>
                ))}
              </div>

              <div className="flex items-end justify-between gap-4 pt-2">
                <h1 className="font-serif-editorial text-5xl sm:text-6xl leading-[0.95] tracking-tight text-[var(--text-primary)]">
                  I AM <br />
                  <span className="gradient-text">SUDHAKAR</span>
                </h1>
                <CircularStamp href="#work" variant="solid" />
              </div>
            </div>

            {/* Center Portrait Arch with Animated Ambient Halo */}
            <div className="lg:col-span-4 order-1 lg:order-2 flex justify-center">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="portrait-halo pointer-events-none absolute -inset-4 rounded-[2.6rem] bg-gradient-to-tr from-emerald-500/25 via-sky-500/20 to-violet-500/25 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="orbit-spin pointer-events-none absolute -inset-3 rounded-[2.4rem] border border-dashed border-[var(--border-strong)] opacity-35"
                />
                <div className="relative w-64 sm:w-72 overflow-hidden rounded-[2rem] border border-[var(--border-strong)] bg-[var(--bg-band)] shadow-2xl group">
                  <img
                    src="/portrait.jpg"
                    alt="Sudhakar Raju"
                    className="h-80 sm:h-96 w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--bg-canvas)] via-[var(--bg-canvas)]/55 to-transparent"
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono-code text-[var(--text-primary)]">
                    <span>Chennai, India</span>
                    <span className="text-[var(--accent)]">12+ Yrs · Architect</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Cluster: Role Heading, Sparkle Bio, CTAs & Tagline */}
            <div className="lg:col-span-4 order-3 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[var(--accent)]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{HERO_UNIFIED.roleTitle}</span>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {HERO_UNIFIED.bio}
              </p>

              <p className="font-serif-editorial text-2xl sm:text-3xl leading-snug text-[var(--text-primary)]">
                {HERO_UNIFIED.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-on)] shadow-md hover:bg-[var(--accent-hover)] transition-all hover:-translate-y-0.5"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={openWebTab}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/45 bg-[var(--accent-soft)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] transition-all hover:-translate-y-0.5"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Explore App Web</span>
                </button>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About Me — 3-Column Bento inside Soft Rounded Band */}
        <section id="about" className="py-8">
          <Reveal>
            <div className="rounded-[2rem] border border-[var(--border-hairline)] bg-[var(--bg-band)] p-6 sm:p-10">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
                {/* Left: About Copy + 2x2 Stat Cards */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <h2 className="font-serif-editorial text-4xl text-[var(--text-primary)]">
                      About Me
                    </h2>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {PROFILE.bio}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {ABOUT_STATS.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:shadow-md"
                      >
                        <div className="font-display text-2xl font-bold gradient-text">
                          {stat.value}
                        </div>
                        <div className="mt-1 text-xs text-[var(--text-muted)]">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Center: Spotlight Impact Card */}
                <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-xs">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-4xl font-bold gradient-text">30+</span>
                      <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 font-mono-code text-[11px] font-medium text-[var(--accent)]">
                        Devs Mentored
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      Developers mentored &amp; production platforms scaled—from HCLTech &amp;
                      Guardian Life to Ayla Networks IoT and 9+ independent mobile apps.
                    </p>
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-2 pt-4 border-t border-[var(--border-hairline)]">
                    {SERVICES.map((s, sIdx) => {
                      const Icon = s.icon;
                      return (
                        <div
                          key={s.id}
                          className="flex flex-col items-center gap-1.5 rounded-xl bg-[var(--bg-band)] p-2.5 text-center"
                        >
                          <span className="font-mono-code text-[9px] text-[var(--text-muted)]">
                            0{sIdx + 1}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br ${s.accentBg} text-white`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <span className="font-mono-code text-[10px] text-[var(--text-primary)] leading-tight">
                            {s.id === 'mobile-apps' ? 'Mobile' : s.id === 'ai-products' ? 'Edge AI' : 'IoT & RTC'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Circular Stamp + 4-Item Solid Checkmark List */}
                <div className="lg:col-span-3 flex flex-col justify-between gap-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-xs text-[var(--text-muted)]">
                      TRACK RECORD
                    </span>
                    <CircularStamp
                      text="VERIFIED · CREDENTIALS · "
                      href="#credentials"
                      variant="outline"
                    />
                  </div>

                  <ul className="space-y-3">
                    {ABOUT_CHECKLIST.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--bg-pill-active)] text-[var(--text-pill-active)]"
                        >
                          <Check className="h-3 w-3" />
                        </span>
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Staggered 2-Column Selected Projects (Dribbble-inspired) */}
        <section id="work" className="py-16">
          <Reveal>
            <div className="mb-10 flex flex-col items-center text-center gap-4">
              <h2 className="font-serif-editorial text-4xl sm:text-5xl text-[var(--text-primary)]">
                Selected Projects
              </h2>
              <p className="max-w-xl text-sm text-[var(--text-secondary)]">
                Independent mobile apps on Google Play &amp; App Store alongside open-source
                engineering builds.
              </p>

              <div role="group" aria-label="Filter projects" className="flex flex-wrap justify-center gap-1.5">
                {WORK_FILTERS.map((filter) => {
                  const active = workFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setWorkFilter(filter)}
                      className={`rounded-full px-3.5 py-1.5 font-mono-code text-xs transition-colors ${
                        active
                          ? 'bg-[var(--bg-pill-active)] text-[var(--text-pill-active)]'
                          : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 items-start">
            {filteredProjects.map((project, idx) => {
              const staggered = idx % 2 === 1 ? 'sm:mt-10' : '';
              const indexLabel = String(idx + 1).padStart(2, '0');
              return (
                <Reveal key={project.id} delayMs={Math.min(idx * 40, 200)} className={staggered}>
                  <article
                    onPointerMove={handleCardPointerMove}
                    className="spotlight-card group flex flex-col justify-between rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-band)] p-6 hover:border-[var(--border-strong)] transition-all duration-200"
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between font-mono-code text-[11px] text-[var(--text-muted)]">
                        <span>{indexLabel} / {project.category.toUpperCase()}</span>
                        <span>{project.language}</span>
                      </div>
                      <BentoPreview projectId={project.id} />
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-3">
                          <ProjectBadge id={project.id} name={project.name} />
                          <div>
                            <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                              {project.name}
                            </h3>
                            <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                              {project.tagline}
                            </span>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-hairline)]">
                      <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                        {project.tags.slice(0, 3).join(' · ')}
                      </span>

                      <div className="flex items-center gap-2">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-pill-active)] px-3 py-1.5 text-xs font-medium text-[var(--text-pill-active)] hover:opacity-90 transition-opacity"
                          >
                            <span>Preview</span>
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                        {project.playStoreUrl && (
                          <a
                            href={project.playStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-code text-xs text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                          >
                            <GooglePlayIcon className="h-3.5 w-3.5 shrink-0" />
                            <span>Play</span>
                          </a>
                        )}
                        {project.appStoreUrl && (
                          <a
                            href={project.appStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-code text-xs text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                          >
                            <AppleIcon className="h-3.5 w-3.5 shrink-0" />
                            <span>iOS</span>
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-code text-xs text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {workFilter !== 'All' && (
            <div className="mt-10 flex justify-center sm:justify-start">
              <CircularStamp
                text="OPEN APPS TAB · 17 BUILDS · "
                onClick={() => openAppsTab('All')}
                variant="outline"
              />
            </div>
          )}
        </section>

        {/* Trusted By / Experience & Credential Logo Wall */}
        <section className="py-8">
          <Reveal>
            <div className="rounded-[2rem] border border-[var(--border-hairline)] bg-[var(--bg-band)] p-6 sm:p-10 space-y-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="font-serif-editorial text-4xl text-[var(--text-primary)]">
                  Experience &amp; Credentials
                </h2>
                <p className="max-w-sm text-sm text-[var(--text-secondary)]">
                  12+ years delivering across enterprise finance, IoT, real-time comms, and
                  certified AI engineering.
                </p>
              </div>

              <div className="marquee-viewport py-1" aria-label="Organizations and certification issuers">
                <div className="marquee-track">
                  {[...TRUST_LOGOS, ...TRUST_LOGOS].map((logo, idx) => (
                    <div
                      key={`${logo.name}-${idx}`}
                      className="flex items-center gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-medium text-[var(--text-primary)] shadow-2xs shrink-0 transition-colors hover:border-[var(--border-strong)]"
                    >
                      {logo.kind === 'company' ? (
                        <CompanyLogo company={logo.name} className="h-7 w-7 shrink-0" />
                      ) : (
                        <IssuerLogo issuer={logo.name} />
                      )}
                      <span className="leading-tight whitespace-nowrap">{logo.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Leadership & Experience Timeline */}
        <section id="experience" className="py-16">
          <Reveal>
            <div className="mb-8 flex items-baseline justify-between">
              <h2 className="font-serif-editorial text-4xl text-[var(--text-primary)]">
                Career Timeline
              </h2>
              <span className="font-mono-code text-xs text-[var(--text-muted)]">2013 — Present</span>
            </div>
          </Reveal>

          <div className="divide-y divide-[var(--border-hairline)]">
            {EXPERIENCES.map((exp, idx) => {
              const isExpanded = expandedExp === exp.id;
              return (
                <Reveal key={exp.id} delayMs={Math.min(idx * 40, 200)}>
                  <article className="py-4 first:pt-0">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedExp(isExpanded ? '' : exp.id)}
                      className="group grid w-full grid-cols-1 gap-2 text-left sm:grid-cols-12 sm:items-baseline sm:gap-4"
                    >
                      <span className="font-mono-code text-xs text-[var(--text-muted)] sm:col-span-3">
                        {exp.period}
                      </span>

                      <div className="sm:col-span-8 flex items-start gap-3">
                        <CompanyLogo company={exp.company} className="mt-0.5 h-8 w-8 shrink-0" />
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-baseline gap-x-2">
                            <span className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                              {exp.role}
                            </span>
                            <span className="text-sm text-[var(--text-secondary)]">
                              · {exp.company}
                            </span>
                          </div>
                          <p className="text-sm text-[var(--text-secondary)] line-clamp-2">
                            {exp.summary}
                          </p>
                        </div>
                      </div>

                      <div className="hidden sm:flex sm:col-span-1 justify-end">
                        <ChevronDown
                          className={`h-4 w-4 text-[var(--text-muted)] transition-transform duration-200 ${
                            isExpanded
                              ? 'rotate-180 text-[var(--accent)]'
                              : 'group-hover:text-[var(--text-primary)]'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="mt-4 sm:pl-[25%] space-y-3 pb-2">
                        <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                          {exp.highlights.map((item, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <p className="font-mono-code text-xs text-[var(--text-muted)]">
                            {exp.stack.join(' · ')}
                          </p>
                          {exp.appLink && (
                            <a
                              href={exp.appLink.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono-code text-xs text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
                            >
                              <span>{exp.appLink.label}</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Certifications & Core Stack */}
        <section id="credentials" className="border-t border-[var(--border-hairline)] py-16 space-y-14">
          <div>
            <Reveal>
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="font-serif-editorial text-4xl text-[var(--text-primary)]">
                  Certifications ({CERTIFICATIONS.length})
                </h2>

                <div role="group" aria-label="Filter certifications" className="flex flex-wrap gap-1.5">
                  {CERT_FILTERS.map((filter) => {
                    const active = certFilter === filter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setCertFilter(filter)}
                        className={`rounded-full px-3 py-1 font-mono-code text-xs transition-colors ${
                          active
                            ? 'bg-[var(--bg-pill-active)] text-[var(--text-pill-active)]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {filter}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <div className="divide-y divide-[var(--border-hairline)]">
              {visibleCerts.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3">
                    <IssuerLogo issuer={cert.issuer} />
                    <div>
                      <div className="text-sm font-medium text-[var(--text-primary)]">
                        {cert.title}
                      </div>
                      <div className="font-mono-code text-xs text-[var(--text-muted)]">
                        {cert.issuer} · {cert.issued}
                      </div>
                    </div>
                  </div>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-code text-xs text-[var(--accent)] hover:text-[var(--accent-hover)] shrink-0"
                    >
                      <span>Verify</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
            </div>

            {certFilter === 'All' && (
              <button
                type="button"
                onClick={() => setShowAllCerts((prev) => !prev)}
                className="mt-4 font-mono-code text-xs text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
              >
                {showAllCerts
                  ? 'Show fewer certifications ↑'
                  : `Show all ${CERTIFICATIONS.length} certifications ↓`}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-10 border-t border-[var(--border-hairline)] pt-12 md:grid-cols-2">
            <div className="space-y-4">
              <h2 className="font-serif-editorial text-3xl text-[var(--text-primary)]">
                Core Stack
              </h2>
              <div className="space-y-3">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.title}>
                    <div className="font-mono-code text-xs text-[var(--text-muted)]">
                      {group.title}
                    </div>
                    <p className="mt-1 text-sm text-[var(--text-primary)] leading-relaxed">
                      {group.skills.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-serif-editorial text-3xl text-[var(--text-primary)]">
                Education &amp; Recognition
              </h2>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="font-medium text-[var(--text-primary)]">
                    {PROFILE.education.degree}
                  </div>
                  <div className="text-[var(--text-secondary)]">
                    {PROFILE.education.institution} · {PROFILE.education.period} ·{' '}
                    {PROFILE.education.grade}
                  </div>
                </div>
                <div className="pt-2 space-y-1.5">
                  {PROFILE.awards.map((award) => (
                    <div key={award.title} className="text-[var(--text-primary)]">
                      {award.title}{' '}
                      <span className="text-[var(--text-muted)]">— {award.issuer}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Unified Closing Contact & Footer Card (Dribbble-inspired underline form) */}
        <section id="contact" className="pb-12 pt-4">
          <Reveal>
            <div className="rounded-[2rem] border border-[var(--border-hairline)] bg-[var(--bg-band)] p-6 sm:p-12">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                {/* Left Direct Contact */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <h2 className="font-display text-3xl sm:text-4xl font-light text-[var(--text-primary)] leading-tight">
                      Want To <strong className="font-bold">Discuss</strong> <br />
                      With Me?
                    </h2>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Hiring a Senior Lead Mobile Architect or launching an Android, iOS, or Edge AI
                      product? Let&apos;s connect.
                    </p>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                      >
                        {PROFILE.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-code text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="font-mono-code text-xs text-[var(--text-muted)]">
                      Chennai, Tamil Nadu, India
                    </p>
                  </div>
                </div>

                {/* Right Underline-Style Form */}
                <form onSubmit={handleInquirySubmit} className="lg:col-span-7 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--text-muted)]">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="mt-1 w-full border-b border-[var(--border-strong)] bg-transparent py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[var(--text-muted)]">
                        Work Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="mt-1 w-full border-b border-[var(--border-strong)] bg-transparent py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-medium text-[var(--text-muted)]">
                      Inquiry Type
                    </label>
                    <select
                      id="contact-topic"
                      value={contactTopic}
                      onChange={(e) => setContactTopic(e.target.value)}
                      className="mt-1 w-full border-b border-[var(--border-strong)] bg-transparent py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                    >
                      <option value="Senior / Lead Engineering Role">Senior / Lead Engineering Role</option>
                      <option value="Mobile App Development (Android / iOS)">
                        Mobile App Development (Android / iOS)
                      </option>
                      <option value="Edge AI / Automation Consulting">
                        Edge AI / Automation Consulting
                      </option>
                      <option value="Custom Product / Consulting Enquiry">
                        Custom Product / Consulting Enquiry
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-notes" className="block text-xs font-medium text-[var(--text-muted)]">
                      Project or Role Details
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={2}
                      value={contactNotes}
                      onChange={(e) => setContactNotes(e.target.value)}
                      placeholder="Tell me about the role, timeline, or product idea..."
                      className="mt-1 w-full resize-none border-b border-[var(--border-strong)] bg-transparent py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-pill-active)] px-6 py-3 text-sm font-medium text-[var(--text-pill-active)] hover:opacity-90 transition-opacity"
                    >
                      <span>Send Inquiry</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              </div>

              {/* Integrated Footer Bar */}
              <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 sm:flex-row">
                <span className="font-serif-editorial text-2xl text-[var(--text-primary)]">
                  Sudhakar Raju
                </span>

                <div className="flex flex-wrap items-center gap-6 font-serif-editorial text-lg text-[var(--text-primary)]">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)]"
                  >
                    • GitHub
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)]"
                  >
                    • LinkedIn
                  </a>
                </div>
              </footer>
            </div>
            <div aria-live="polite" className="visually-hidden">
              {copiedEmail ? 'Email address copied to clipboard.' : ''}
            </div>
          </Reveal>
        </section>
          </>
        )}
      </main>

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onCopyEmail={handleCopyEmail}
        copied={copiedEmail}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenAppsTab={() => openAppsTab('All')}
      />
    </div>
  );
}

export default App;
