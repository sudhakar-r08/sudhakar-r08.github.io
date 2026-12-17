import { useEffect, useRef, useState } from 'react';
import { Command, ArrowRight, Copy, Check, ExternalLink, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
  copied: boolean;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenAppsTab: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onCopyEmail,
  copied,
  theme,
  onToggleTheme,
  onOpenAppsTab,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setQuery('');
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const actions = [
    { id: 'apps-tab', label: 'Open Dedicated Apps & Projects Tab', type: 'apps' as const },
    { id: 'services', label: 'Jump to Services & Capabilities', type: 'section' as const, href: '#services' },
    { id: 'work', label: 'Jump to Shipped Work & Case Studies', type: 'section' as const, href: '#work' },
    { id: 'experience', label: 'Jump to Experience', type: 'section' as const, href: '#experience' },
    { id: 'credentials', label: 'Jump to Credentials & Skills', type: 'section' as const, href: '#credentials' },
    { id: 'contact', label: 'Jump to Contact / Hire Me', type: 'section' as const, href: '#contact' },
    {
      id: 'theme',
      label: theme === 'light' ? 'Switch to Dark Theme' : 'Switch to Light Theme',
      type: 'theme' as const,
    },
    { id: 'copy-email', label: copied ? 'Email Copied!' : `Copy Email (${PROFILE.email})`, type: 'copy' as const },
    { id: 'github', label: 'Open GitHub (sudhakar-r08)', type: 'external' as const, href: PROFILE.github },
    { id: 'linkedin', label: 'Open LinkedIn', type: 'external' as const, href: PROFILE.linkedin },
    { id: 'techgimmicks', label: 'Open TechGimmicks (techgimmicks.com)', type: 'external' as const, href: PROFILE.techgimmicks },
  ].filter((a) => a.label.toLowerCase().includes(query.trim().toLowerCase()));

  const handleSelect = (action: (typeof actions)[number]) => {
    if (action.type === 'copy') {
      onCopyEmail();
      return;
    }
    if (action.type === 'theme') {
      onToggleTheme();
      onClose();
      return;
    }
    if (action.type === 'apps') {
      onOpenAppsTab();
      onClose();
      return;
    }
    if (action.type === 'external' && action.href) {
      window.open(action.href, '_blank', 'noopener,noreferrer');
      onClose();
      return;
    }
    if (action.type === 'section' && action.href) {
      onClose();
      const target = document.querySelector(action.href);
      target?.scrollIntoView();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="cmd-palette-title"
      className="cmd-dialog"
    >
      <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3">
        <Command className="h-4 w-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
        <h2 id="cmd-palette-title" className="visually-hidden">
          Quick navigation command palette
        </h2>
        <label htmlFor="cmd-search" className="visually-hidden">
          Filter commands and sections
        </label>
        <input
          id="cmd-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search sections, theme, or links..."
          autoFocus
          className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close command palette"
          className="rounded-md p-1 text-[var(--text-muted)] hover:bg-[var(--bg-control)] hover:text-[var(--text-primary)] transition-colors"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="max-h-72 overflow-y-auto p-2">
        {actions.length === 0 ? (
          <p className="px-3 py-6 text-center text-sm text-[var(--text-muted)]">
            No matching commands.
          </p>
        ) : (
          <ul className="space-y-1">
            {actions.map((action) => (
              <li key={action.id}>
                <button
                  type="button"
                  onClick={() => handleSelect(action)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-[var(--text-primary)] hover:bg-[var(--bg-control)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>{action.label}</span>
                  {action.type === 'copy' ? (
                    copied ? (
                      <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                    )
                  ) : action.type === 'theme' ? (
                    theme === 'light' ? (
                      <Moon className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                    ) : (
                      <Sun className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                    )
                  ) : action.type === 'external' ? (
                    <ExternalLink className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-hairline)] px-4 py-2 text-[11px] font-mono-code text-[var(--text-muted)]">
        <span>Esc to close</span>
        <span>Sudhakar Raju · Portfolio</span>
      </div>
    </dialog>
  );
}
