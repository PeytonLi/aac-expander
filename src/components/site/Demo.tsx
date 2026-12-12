import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { EXAMPLES, letterCount, type Example, type Stage } from "@/data/aac";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

function StageView({ stage, intended, reduced, delayStart, onDone }: { stage: Stage; intended: string; reduced: boolean; delayStart: boolean; onDone?: () => void }) {
  const total = stage.typed.length;
  const [shown, setShown] = useState(reduced ? total : 0);
  const [showGuesses, setShowGuesses] = useState(reduced);

  useEffect(() => {
    if (reduced) { setShown(total); setShowGuesses(true); onDone?.(); return; }
    if (delayStart) return;
    setShown(0); setShowGuesses(false);
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      if (i <= total) setShown(i);
      else { window.clearInterval(id); setShowGuesses(true); onDone?.(); }
    }, 420);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, delayStart, total]);

  return (
    <div className="space-y-4">
      {stage.label && <p className="text-lg font-semibold text-foreground">{stage.label}</p>}
      <div className="rounded-xl border-2 border-input bg-background p-4" aria-label="Typed on the AAC keyboard">
        <p className="mb-2 text-sm font-medium text-muted-foreground">Typed</p>
        <div className="flex min-h-14 flex-wrap items-center gap-2" aria-live="off">
          {stage.typed.map((k, i) => (
            <kbd key={i} className={`rounded-lg border-2 border-b-4 border-input bg-card px-3 py-2 font-mono text-xl font-semibold text-foreground transition-opacity duration-200 ${i < shown ? "opacity-100" : "opacity-0"}`}>{k}</kbd>
          ))}
          {shown < total && <span className="h-8 w-0.5 animate-pulse bg-primary" aria-hidden />}
        </div>
        <p className="sr-only">{stage.typed.join(" ")}</p>
      </div>
      <ol className={`space-y-2 transition-opacity duration-300 ${showGuesses ? "opacity-100" : "opacity-0"}`} aria-label="Five ranked guesses">
        {stage.guesses.map((g, i) => {
          const hit = stage.rank === i + 1;
          return (
            <li key={i} className={`grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border-2 px-4 py-3 text-lg ${hit ? "border-primary bg-teal-soft font-semibold text-foreground" : "border-border bg-card text-foreground"}`}>
              <span className={`flex size-8 items-center justify-center rounded-full text-sm font-bold ${hit ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{i + 1}</span>
              <span className="min-w-0">{g}</span>
              {hit && <span className="flex shrink-0 items-center gap-1 text-sm font-bold text-primary"><Check className="size-5" aria-hidden />rank {i + 1}</span>}
            </li>
          );
        })}
      </ol>
      {showGuesses && (
        <div className="space-y-1 text-base">
          <p><span className="font-semibold">Intended:</span> {intended}</p>
          <p className="text-muted-foreground">Keystrokes: {total} typed vs {letterCount(intended)} letters</p>
          {stage.rank === null && <p className="flex items-center gap-1 font-medium text-muted-foreground"><X className="size-4" aria-hidden />Not in this list.</p>}
        </div>
      )}
    </div>
  );
}

function ExampleView({ ex, reduced }: { ex: Example; reduced: boolean }) {
  const [stage1Done, setStage1Done] = useState(reduced);
  const [s1, s2] = ex.stages;
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-teal-soft p-4">
          <p className="text-sm font-semibold text-accent-foreground">You</p>
          <p className="text-lg">{ex.you}</p>
        </div>
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-muted p-4">
          <p className="text-sm font-semibold text-muted-foreground">Them</p>
          <p className="text-lg">{ex.them}</p>
        </div>
      </div>
      {s1 && <StageView stage={s1} intended={ex.intended} reduced={reduced} delayStart={false} onDone={() => setStage1Done(true)} />}
      {s2 && (stage1Done || reduced) && <div className="border-t-2 border-dashed border-border pt-6"><StageView stage={s2} intended={ex.intended} reduced={reduced} delayStart={false} /></div>}
      {ex.kind === "miss" && stage1Done && (
        <p className="rounded-lg border-2 border-amber bg-amber-soft p-4 text-base font-medium">Sometimes it misses; the user falls back to normal typing.</p>
      )}
    </div>
  );
}

export function Demo() {
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(EXAMPLES[0]?.id ?? "a");
  const ex = EXAMPLES.find((e) => e.id === active) ?? EXAMPLES[0];

  const onKey = (e: React.KeyboardEvent, idx: number) => {
    let next = idx;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (idx + 1) % EXAMPLES.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (idx - 1 + EXAMPLES.length) % EXAMPLES.length;
    else return;
    e.preventDefault();
    const n = EXAMPLES[next];
    if (n) { setActive(n.id); document.getElementById(`tab-${n.id}`)?.focus(); }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
      <div role="tablist" aria-orientation="vertical" aria-label="Examples" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
        {EXAMPLES.map((e, i) => (
          <button key={e.id} id={`tab-${e.id}`} role="tab" aria-selected={e.id === active} aria-controls="demo-panel" tabIndex={e.id === active ? 0 : -1}
            onClick={() => setActive(e.id)} onKeyDown={(k) => onKey(k, i)}
            className={`shrink-0 rounded-lg border-2 px-4 py-3 text-left text-base transition-colors ${e.id === active ? "border-primary bg-teal-soft font-semibold" : "border-border bg-card hover:border-input"}`}>
            <span className="block font-mono text-sm text-muted-foreground">{e.stages[0]?.typed.join(" ")}</span>
            <span className="block">{e.title}</span>
            {e.kind !== "direct" && <span className={`mt-1 inline-block rounded px-2 py-0.5 text-xs font-semibold ${e.kind === "miss" ? "bg-amber-soft text-foreground" : "bg-muted text-muted-foreground"}`}>{e.kind === "miss" ? "Miss" : "Keyword step"}</span>}
          </button>
        ))}
      </div>
      <div id="demo-panel" role="tabpanel" aria-labelledby={`tab-${active}`} tabIndex={0} className="rounded-2xl border-2 border-border bg-card p-5 sm:p-8">
        {ex && <ExampleView key={ex.id + String(reduced)} ex={ex} reduced={reduced} />}
      </div>
    </div>
  );
}
