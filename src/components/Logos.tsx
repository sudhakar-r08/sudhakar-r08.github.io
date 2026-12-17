interface LogoProps {
  className?: string;
}

export function MonogramLogo({ className = 'h-7 w-7' }: LogoProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="sr-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="50%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="url(#sr-grad)" />
      <path
        d="M9.5 19.5c0 1.4 1.2 2.5 3 2.5 1.9 0 3-1 3-2.3 0-1.4-1-2-2.9-2.4-2-.4-3.1-1.1-3.1-2.7 0-1.6 1.3-2.6 3.1-2.6 1.7 0 2.9.9 3 2.3M18.5 22V12h3.2c1.8 0 2.9.9 2.9 2.5 0 1.3-.8 2.1-2 2.4l2.2 5.1h-1.8l-2-4.8h-1V22h-1.5Zm1.5-6.1h1.6c1 0 1.6-.5 1.6-1.4 0-.9-.6-1.3-1.6-1.3H20v2.7Z"
        stroke="#ffffff"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CompanyLogo({ company, className = 'h-8 w-8' }: { company: string; className?: string }) {
  const key = company.toLowerCase();

  if (key.includes('hcl')) {
    return (
      <div
        className={`${className} flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-white p-1 shadow-sm overflow-hidden`}
      >
        <img src="/companies/hcltech.svg" alt="HCLTech logo" className="h-full w-full object-contain" />
      </div>
    );
  }

  if (key.includes('guardian')) {
    return (
      <div
        className={`${className} flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-white p-1 shadow-sm overflow-hidden`}
      >
        <img src="/companies/guardian.png" alt="Guardian Life logo" className="h-full w-full object-contain" />
      </div>
    );
  }

  if (key.includes('ayla')) {
    return (
      <div
        className={`${className} flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-white p-1 shadow-sm overflow-hidden`}
      >
        <img src="/companies/ayla.png" alt="Ayla Networks logo" className="h-full w-full object-contain" />
      </div>
    );
  }

  if (key.includes('vectone') || key.includes('worktual')) {
    return (
      <div
        className={`${className} flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-white p-1 shadow-sm overflow-hidden`}
      >
        <img src="/companies/worktual.png" alt="Worktual (formerly Vectone) logo" className="h-full w-full object-contain" />
      </div>
    );
  }

  if (key.includes('infitech')) {
    return (
      <div
        aria-hidden="true"
        className={`${className} flex items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm`}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="4" y="4" width="7" height="7" rx="1.5" />
          <rect x="13" y="13" width="7" height="7" rx="1.5" />
          <path d="M14 7h6M4 17h6" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (key.includes('anubavam')) {
    return (
      <div
        className={`${className} flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-white p-1 shadow-sm overflow-hidden`}
      >
        <img src="/companies/anubavam.png" alt="Anubavam logo" className="h-full w-full object-contain" />
      </div>
    );
  }

  if (key.includes('valley')) {
    return (
      <div
        className={`${className} flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-white p-1 shadow-sm overflow-hidden`}
      >
        <img src="/companies/valleypoint.png" alt="Valley Point Technologies logo" className="h-full w-full object-contain" />
      </div>
    );
  }

  if (key.includes('gingerbox')) {
    return (
      <div
        className={`${className} flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-white p-1 shadow-sm overflow-hidden`}
      >
        <img src="/companies/gingerbox.png" alt="Gingerbox Mobility logo" className="h-full w-full object-contain" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`${className} flex items-center justify-center rounded-lg bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-sm`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
    </div>
  );
}

export function IssuerLogo({ issuer }: { issuer: string }) {
  const key = issuer.toLowerCase();

  if (key.includes('anthropic')) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-amber-500 to-orange-600 font-mono-code text-xs font-bold text-white shadow-sm"
      >
        A\
      </span>
    );
  }

  if (key.includes('jetbrains')) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-fuchsia-600 via-rose-500 to-amber-500 font-mono-code text-[11px] font-bold text-white shadow-sm"
      >
        JB
      </span>
    );
  }

  if (key.includes('google')) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-blue-500 via-emerald-500 to-amber-400 font-mono-code text-xs font-bold text-white shadow-sm"
      >
        G
      </span>
    );
  }

  if (key.includes('hackerrank')) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-emerald-500 to-green-600 font-mono-code text-xs font-bold text-white shadow-sm"
      >
        H
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-sky-600 to-blue-700 font-mono-code text-xs font-bold text-white shadow-sm"
    >
      in
    </span>
  );
}

const PROJECT_GRADIENTS: Record<string, string> = {
  raniva: 'from-emerald-500 via-teal-500 to-cyan-500',
  'zero-cut': 'from-rose-500 to-orange-500',
  drikastro: 'from-amber-500 to-yellow-500',
  momentum: 'from-emerald-500 to-sky-500',
  kinetic: 'from-blue-500 to-indigo-600',
  pulseclock: 'from-red-500 to-rose-600',
  'carrom-circle': 'from-amber-600 to-orange-700',
  'status-vault': 'from-violet-500 to-purple-600',
  openweather: 'from-sky-400 to-blue-600',
  meetmind: 'from-indigo-500 to-violet-600',
  'ios-for-android-devs': 'from-orange-500 to-pink-500',
  'liveness-detection': 'from-teal-500 to-emerald-600',
};

const PROJECT_APP_ICONS: Record<string, string> = {
  raniva: '/apps/raniva.png',
  'zero-cut': '/apps/zero-cut.png',
  drikastro: '/apps/drikastro.png',
  momentum: '/apps/momentum.png',
  kinetic: '/apps/kinetic.svg',
  pulseclock: '/apps/pulseclock.png',
  'carrom-circle': '/apps/carrom-circle.png',
  'status-vault': '/apps/status-vault.png',
  openweather: '/apps/openweather.png',
};

export function ProjectBadge({ id, name }: { id: string; name: string }) {
  const iconSrc = PROJECT_APP_ICONS[id];
  if (iconSrc) {
    return (
      <img
        src={iconSrc}
        alt={`${name} app icon`}
        className="h-10 w-10 shrink-0 rounded-xl border border-[var(--border-hairline)] bg-white object-cover shadow-sm"
      />
    );
  }

  const grad = PROJECT_GRADIENTS[id] ?? 'from-slate-600 to-slate-800';
  const initials = name
    .split(/[\s-_]+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${grad} font-display text-xs font-bold text-white shadow-sm`}
    >
      {initials || 'P'}
    </span>
  );
}
