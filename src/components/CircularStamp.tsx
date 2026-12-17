import { ArrowUpRight } from 'lucide-react';

interface CircularStampProps {
  text?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'solid' | 'outline';
}

export function CircularStamp({
  text = 'PORTFOLIO VIEW · EXPLORE WORK · ',
  href,
  onClick,
  variant = 'solid',
}: CircularStampProps) {
  const isSolid = variant === 'solid';

  const content = (
    <span
      className={`group relative inline-flex h-24 w-24 items-center justify-center rounded-full transition-transform duration-300 hover:scale-105 ${
        isSolid
          ? 'bg-[var(--bg-pill-active)] text-[var(--text-pill-active)] shadow-lg'
          : 'border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
      }`}
    >
      <svg
        viewBox="0 0 100 100"
        className="stamp-spin absolute inset-0 h-full w-full p-1.5"
        aria-hidden="true"
      >
        <defs>
          <path
            id="stamp-circle"
            d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="7.6"
          fontWeight="600"
          letterSpacing="1.6"
          className="font-mono-code uppercase"
        >
          <textPath href="#stamp-circle">{text}</textPath>
        </text>
      </svg>
      <ArrowUpRight
        className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </span>
  );

  if (href) {
    return (
      <a href={href} aria-label="Explore portfolio work" className="inline-block">
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} aria-label="View all projects" className="inline-block">
      {content}
    </button>
  );
}
