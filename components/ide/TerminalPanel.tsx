import type { CSSProperties, ReactNode } from "react";
import { CloseIcon } from "./icons";

// Typing speed and pauses for the intro animation (pure CSS, see globals.css).
const CHAR_MS = 45;
const AFTER_CMD_MS = 220;
const AFTER_OUT_MS = 380;
const START_MS = 500;

type Line = { cmd: string; out: ReactNode };

const lines: Line[] = [
  { cmd: "whoami", out: <span className="font-bold text-ide-fg-strong">Tiago Ribeiro</span> },
  { cmd: "cat role.txt", out: "Software engineer: backend, cloud and applied AI." },
  { cmd: "cat location.txt", out: "Porto, Portugal" },
  {
    cmd: "status --hiring",
    out: (
      <>
        <span className="mr-2 inline-block size-2 rounded-full bg-ide-ok align-middle" aria-hidden="true" />
        Open to internships and backend/cloud roles.
      </>
    ),
  },
];

function schedule() {
  let t = START_MS;
  const timed = lines.map((line) => {
    const cmdAt = t;
    t += line.cmd.length * CHAR_MS + AFTER_CMD_MS;
    const outAt = t;
    t += AFTER_OUT_MS;
    return { ...line, cmdAt, outAt };
  });
  return { timed, endAt: t };
}

function Prompt() {
  return (
    <span className="select-none" aria-hidden="true">
      <span className="text-ide-ok">tiago@porto</span>
      <span className="text-ide-muted">:</span>
      <span className="text-ide-accent">~</span>
      <span className="text-ide-muted">$ </span>
    </span>
  );
}

const at = (ms: number, extra?: Record<string, string | number>) =>
  ({ "--d": `${ms}ms`, ...extra }) as CSSProperties;

export function TerminalPanel({ onClose }: { onClose: () => void }) {
  const { timed, endAt } = schedule();
  return (
    <section aria-label="Terminal" className="flex h-full flex-col border-t border-ide-border bg-ide-bg">
      <div className="flex h-9 shrink-0 items-center justify-between px-4">
        <div className="flex gap-5 text-[11px] tracking-wide">
          <span className="border-b border-ide-accent pb-1 text-ide-fg-strong">TERMINAL</span>
          <span className="pb-1 text-ide-muted">OUTPUT</span>
          <span className="pb-1 text-ide-muted">PROBLEMS</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close terminal"
          title="Close terminal (Ctrl+Ç)"
          className="rounded p-0.5 text-ide-muted hover:bg-ide-hover hover:text-ide-fg"
        >
          <CloseIcon size={15} />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-3 text-[13px] leading-[1.6] text-ide-fg">
        {timed.map((line) => (
          <div key={line.cmd}>
            <p className="t-show" style={at(line.cmdAt)}>
              <Prompt />
              <span className="t-type" style={at(line.cmdAt, { "--n": line.cmd.length, "--ms": `${CHAR_MS}ms` })}>
                {line.cmd}
              </span>
            </p>
            <p className="t-show" style={at(line.outAt)}>
              {line.out}
            </p>
          </div>
        ))}
        <p className="t-show" style={at(endAt)} aria-hidden="true">
          <Prompt />
          <span className="t-cursor" />
        </p>
      </div>
    </section>
  );
}
