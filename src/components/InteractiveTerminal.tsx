import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface TerminalEntry {
  id: number;
  command: string;
  output: string[];
}

const COMMAND_OUTPUTS: Record<string, string[]> = {
  help: [
    'Available commands:',
    '  whoami      — role, location & summary',
    '  skills      — core mobile, IoT & AI stack',
    '  experience  — career timeline highlights',
    '  projects    — featured open-source & AI work',
    '  awards      — certifications & recognition',
    '  contact     — email, GitHub & LinkedIn',
    '  clear       — reset terminal output',
  ],
  whoami: [
    `${PROFILE.name} (@${PROFILE.handle})`,
    `Role:     ${PROFILE.title} @ Guardian Life`,
    `Location: ${PROFILE.location}`,
    `Exp:      ${PROFILE.yearsExperience} yrs | ${PROFILE.publicRepos} repos | ${PROFILE.certificationsCount} certs`,
    `Focus:    Kotlin, Compose, KMP, NDK, BLE/IoT, WebRTC & Edge AI`,
  ],
  skills: [
    'Mobile:   Kotlin, Java, Jetpack Compose, KMP, Ktor, Swift 6, NDK',
    'Arch:     Clean Architecture, MVVM, MVI, Coroutines, Dagger, Room',
    'Comms:    WebRTC, VoIP, XMPP (Smack), Socket.IO, BLE / IoT',
    'AI/ML:    TFLite, ML Kit, RAG/ChromaDB, LLMOps, Prompt Engineering',
  ],
  experience: [
    '• 2025–Now  Guardian Life — Senior Lead Engineer',
    '• 2023–2025 Ayla Networks — Lead Android Developer',
    '• 2022–2023 Ayla Networks (Cloud Collab) — SDE III',
    '• 2021–2022 Vectone — Senior Software Engineer (10+ dev team)',
    '• 2018–2021 Infitech Solutions — Senior Software Engineer (CV/IoT)',
    '• 2013–2017 Anubavam, Gingerbox & Valley Point Technologies',
  ],
  projects: [
    '• Raniva & Zero-Cut    — On-device Voice AI & Video Studio (TechGimmicks)',
    '• DrikAstro & Momentum — Astrology & Habit Loops (Play/App Store)',
    '• Kinetic & PulseClock — Fitness, Food Log & HIIT Timer (iOS/Android)',
    '• MeetMind             — Python/Streamlit/ChromaDB RAG assistant',
    '• ios-for-android-devs — Kotlin/Compose to Swift 6/SwiftUI guide',
  ],
  awards: [
    '★ 17 Verified Certifications (Anthropic, JetBrains, Google Cloud, LinkedIn)',
    '★ Claude Academy: Claude Code in action & 101 (Anthropic)',
    '★ Kotlin Professional Certificate by JetBrains',
    "★ Best of Next '23 (Google Cloud Asia Pacific)",
    `🎓 ${PROFILE.education.degree}, ${PROFILE.education.institution} (${PROFILE.education.grade})`,
  ],
  contact: [
    `Email:    ${PROFILE.email}`,
    `Studio:   ${PROFILE.techgimmicks}`,
    `GitHub:   ${PROFILE.github}`,
    `LinkedIn: ${PROFILE.linkedin}`,
  ],
};

const QUICK_COMMANDS = ['whoami', 'skills', 'experience', 'projects', 'awards', 'contact'];

export function InteractiveTerminal() {
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      id: 1,
      command: 'whoami',
      output: COMMAND_OUTPUTS.whoami,
    },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(2);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    const output = COMMAND_OUTPUTS[cmd] ?? [
      `zsh: command not found: ${cmd}. Try "help" or click a command below.`,
    ];

    setHistory((prev) => [...prev, { id: nextId.current++, command: cmd, output }]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <div className="rounded-2xl border border-slate-800/90 bg-[#0b0f17]/95 shadow-2xl shadow-black/60 backdrop-blur-md overflow-hidden">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/70 px-4 py-2.5">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-rose-500/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono-code">
          <TerminalIcon className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          <span>sudhakar@portfolio: ~</span>
        </div>
        <span className="text-[11px] font-mono-code text-slate-500">zsh</span>
      </div>

      {/* Terminal body */}
      <div
        ref={scrollRef}
        className="h-64 overflow-y-auto p-4 font-mono-code text-xs sm:text-[13px] leading-relaxed space-y-3"
        aria-live="polite"
      >
        {history.length === 0 && (
          <p className="text-slate-500">Terminal cleared. Type &quot;help&quot; or select a command.</p>
        )}
        {history.map((entry) => (
          <div key={entry.id} className="space-y-1">
            <div className="flex items-center gap-2 text-slate-200">
              <span className="text-emerald-400 select-none">❯</span>
              <span>{entry.command}</span>
            </div>
            <div className="pl-4 text-slate-300/90 space-y-0.5">
              {entry.output.map((line, i) => (
                <div key={i} className="whitespace-pre-wrap break-words">
                  {line}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Input prompt */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-slate-800/80 bg-slate-950/60 px-4 py-2.5 font-mono-code text-xs sm:text-[13px]"
      >
        <label htmlFor="terminal-input" className="visually-hidden">
          Run portfolio terminal command
        </label>
        <span className="text-emerald-400 select-none" aria-hidden="true">
          ❯
        </span>
        <input
          id="terminal-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Type a command (e.g. "skills", "help")...'
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-md bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
        >
          Run
        </button>
      </form>

      {/* Quick command chips */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-800/60 bg-slate-900/40 px-4 py-2.5">
        <span className="text-[11px] font-mono-code text-slate-500 mr-1">try:</span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="rounded-md border border-slate-700/70 bg-slate-800/60 px-2 py-0.5 font-mono-code text-[11px] text-sky-300 hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-300 transition-colors"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
