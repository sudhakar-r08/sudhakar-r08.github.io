import { useEffect, useState } from 'react';

const RANIVA_GREETINGS = [
  { lang: 'EN', text: 'Offline Voice AI ready' },
  { lang: 'TA', text: 'வணக்கம் · தமிழ்' },
  { lang: 'HI', text: 'नमस्ते · हिन्दी' },
  { lang: 'JA', text: 'こんにちは · 日本語' },
  { lang: 'ES', text: 'Hola · Español' },
];

export function BentoPreview({ projectId }: { projectId: string }) {
  const [langIdx, setLangIdx] = useState(0);

  useEffect(() => {
    if (projectId !== 'raniva') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setLangIdx((prev) => (prev + 1) % RANIVA_GREETINGS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [projectId]);

  if (projectId === 'raniva') {
    const current = RANIVA_GREETINGS[langIdx];
    return (
      <div className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-control)] px-3.5 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="flex items-end gap-0.5 h-4" aria-hidden="true">
            {[
              { delay: 0, color: 'bg-emerald-500' },
              { delay: 150, color: 'bg-teal-500' },
              { delay: 300, color: 'bg-sky-500' },
              { delay: 120, color: 'bg-indigo-500' },
              { delay: 240, color: 'bg-violet-500' },
            ].map((bar, i) => (
              <span
                key={i}
                style={{ animationDelay: `${bar.delay}ms` }}
                className={`wave-bar w-1 h-4 rounded-full ${bar.color} origin-bottom`}
              />
            ))}
          </div>
          <span className="font-mono-code text-xs text-[var(--text-primary)]">{current.text}</span>
        </div>
        <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono-code text-[10px] font-medium text-[var(--accent)]">
          {current.lang} · 13 langs
        </span>
      </div>
    );
  }

  if (projectId === 'zero-cut') {
    return (
      <div className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-control)] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="rec-blink h-2 w-2 rounded-full bg-rose-500" aria-hidden="true" />
          <span className="font-mono-code text-xs text-[var(--text-primary)]">
            ONE-TAKE TELEPROMPTER
          </span>
        </div>
        <span className="font-mono-code text-[11px] text-[var(--text-muted)]">MP4 · 60fps</span>
      </div>
    );
  }

  if (projectId === 'drikastro') {
    return (
      <div className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-control)] px-3.5 py-2.5">
        <div className="flex items-center gap-2.5">
          <svg
            viewBox="0 0 24 24"
            className="orbit-spin h-4 w-4 text-amber-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" strokeDasharray="3 3" />
            <circle cx="12" cy="3" r="1.5" fill="currentColor" />
            <circle cx="12" cy="12" r="2.5" />
          </svg>
          <span className="font-mono-code text-xs text-[var(--text-primary)]">
            Panchangam &amp; Kundali
          </span>
        </div>
        <span className="font-mono-code text-[11px] text-[var(--text-muted)]">Web + Android</span>
      </div>
    );
  }

  if (projectId === 'momentum') {
    return (
      <div className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-control)] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex gap-1" aria-hidden="true">
            {['bg-emerald-500', 'bg-teal-500', 'bg-sky-500', 'bg-indigo-500', 'bg-[var(--border-strong)]'].map(
              (colorClass, idx) => (
                <span key={idx} className={`h-2.5 w-2.5 rounded-sm ${colorClass}`} />
              )
            )}
          </div>
          <span className="font-mono-code text-xs text-[var(--text-primary)]">
            Cue → Routine → Reward
          </span>
        </div>
        <span className="font-mono-code text-[11px] text-[var(--text-muted)]">2m floor</span>
      </div>
    );
  }

  return null;
}
