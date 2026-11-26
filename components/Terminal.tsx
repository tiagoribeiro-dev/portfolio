import type { CSSProperties, ReactNode } from "react";
import { contact, site } from "@/content";

// Typing speed and pauses for the intro animation (pure CSS, no JS).
const CHAR_MS = 45;
const AFTER_CMD_MS = 220;
const AFTER_OUT_MS = 380;
const START_MS = 250;

type Line = { cmd: string; out: ReactNode };

const lines: Line[] = [
  {
    cmd: "whoami",
    out: (
      <h1 className="text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-term-fg sm:text-[2.25rem]">
        {site.name}
      </h1>
    ),
  },
  { cmd: "cat role.txt", out: <p>{site.role}</p> },
  { cmd: "cat location.txt", out: <p>{site.location}</p> },
  {
    cmd: "status --hiring",
    out: (
      <p>
        <span className="mr-2 inline-block size-2 rounded-full bg-term-ok align-middle" aria-hidden="true" />
        {contact}
      </p>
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
    <span className="select-none text-term-prompt" aria-hidden="true">
      ${" "}
    </span>
  );
}

export function Terminal() {
  const { timed, endAt } = schedule();
  return (
    <div className="overflow-hidden rounded-lg border border-term-border bg-term-bg text-term-muted shadow-sm">
      <div className="border-b border-term-border px-4 py-2 text-xs text-term-muted">
        tiago@porto: ~
      </div>
      <div className="space-y-1 px-4 py-4 text-[0.9rem] leading-relaxed sm:px-5 sm:py-5">
        {timed.map((line) => (
          <div key={line.cmd}>
            <p className="t-show text-term-fg" style={{ "--d": `${line.cmdAt}ms` } as CSSProperties}>
              <Prompt />
              <span
                className="t-type"
                style={{ "--n": line.cmd.length, "--d": `${line.cmdAt}ms`, "--ms": `${CHAR_MS}ms` } as CSSProperties}
              >
                {line.cmd}
              </span>
            </p>
            <div className="t-show mb-2" style={{ "--d": `${line.outAt}ms` } as CSSProperties}>
              {line.out}
            </div>
          </div>
        ))}
        <p className="t-show text-term-fg" style={{ "--d": `${endAt}ms` } as CSSProperties} aria-hidden="true">
          <Prompt />
          <span className="t-cursor" />
        </p>
      </div>
    </div>
  );
}
