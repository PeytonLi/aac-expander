import { useRef, useState, type FormEvent } from "react";
import { Loader2, ShieldCheck, Volume2 } from "lucide-react";
import { DEMO_ENDPOINT, EXAMPLES } from "@/data/aac";

interface Answer {
  guesses: string[];
  flagged: (boolean | null)[] | null;
  replies: number;
  seconds: number;
}

const field = "w-full rounded-lg border-2 border-input bg-background px-4 py-3 text-lg focus-visible:border-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30";
const PRESETS = EXAMPLES.filter((e) => e.kind !== "miss").slice(0, 4);

function speak(text: string) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}

export function LiveDemo() {
  const [you, setYou] = useState("I want to call my grandparents.");
  const [them, setThem] = useState("That sounds great! What do you want to tell them?");
  const [typed, setTyped] = useState("i m t a l");
  const [replies, setReplies] = useState(5);
  const [check, setCheck] = useState(false);
  const [showHidden, setShowHidden] = useState(false);
  const [busy, setBusy] = useState(false);
  const [slow, setSlow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [asked, setAsked] = useState("");
  const results = useRef<HTMLDivElement>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const items = typed.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!items.length) { setError("Type at least one letter, like: i m t a l"); return; }
    const context = [["You", you.trim()], ["Them", them.trim()]].filter(([, text]) => text);
    setBusy(true); setSlow(false); setError(null); setShowHidden(false);
    const timer = window.setTimeout(() => setSlow(true), 3000);
    try {
      const response = await fetch(`${DEMO_ENDPOINT}/expand`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ context, typed: items.join(" "), replies, check }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(typeof body.detail === "string" ? body.detail : `HTTP ${response.status}`);
      setAnswer(body as Answer);
      setAsked(items.join(" "));
      window.setTimeout(() => results.current?.focus(), 0);
    } catch (err) {
      setError(`The model did not answer: ${err instanceof Error ? err.message : String(err)}. Try again in a moment.`);
    } finally {
      window.clearTimeout(timer);
      setBusy(false);
    }
  }

  const rows = (answer?.guesses ?? []).map((g, i) => ({ g, rank: i + 1, flagged: answer?.flagged?.[i] === true }));
  const hidden = rows.filter((r) => r.flagged).length;
  const visible = rows.filter((r) => !r.flagged || showHidden);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form onSubmit={submit} className="space-y-5 rounded-2xl border-2 border-border bg-card p-5 sm:p-8">
        <div>
          <p className="mb-2 text-sm font-semibold text-muted-foreground">Start from an example</p>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button key={p.id} type="button" onClick={() => { setYou(p.you); setThem(p.them); setTyped(p.stages[0]?.typed.join(" ") ?? ""); }}
                className="rounded-md border-2 border-input px-3 py-1.5 font-mono text-sm hover:border-primary">{p.stages[0]?.typed.join(" ")}</button>
            ))}
          </div>
        </div>
        <label className="block"><span className="mb-1 block font-semibold">You said earlier <span className="font-normal text-muted-foreground">(optional)</span></span>
          <input className={field} value={you} maxLength={300} onChange={(e) => setYou(e.target.value)} /></label>
        <label className="block"><span className="mb-1 block font-semibold">They said</span>
          <input className={field} value={them} maxLength={300} onChange={(e) => setThem(e.target.value)} /></label>
        <label className="block"><span className="mb-1 block font-semibold">You type</span>
          <input className={`${field} font-mono text-2xl`} value={typed} maxLength={200} autoCapitalize="none" autoComplete="off" spellCheck={false}
            onChange={(e) => setTyped(e.target.value)} aria-describedby="typed-hint" />
          <span id="typed-hint" className="mt-1 block text-sm text-muted-foreground">First letter of each word, separated by spaces. Spell out one word in full if the list misses, e.g. <kbd className="font-mono">thomas n w</kbd>.</span></label>
        <fieldset>
          <legend className="mb-2 font-semibold">Replies merged</legend>
          <div className="flex flex-wrap gap-4">
            {[[5, "5 (fast, as in the user test)"], [17, "17 (as evaluated)"]].map(([n, label]) => (
              <label key={n} className="flex items-center gap-2 text-base"><input type="radio" name="replies" className="size-5 accent-[var(--primary)]" checked={replies === n} onChange={() => setReplies(n as number)} />{label}</label>
            ))}
          </div>
        </fieldset>
        <label className="flex items-start gap-3 text-base">
          <input type="checkbox" className="mt-1 size-5 accent-[var(--primary)]" checked={check} onChange={(e) => setCheck(e.target.checked)} />
          <span><span className="font-semibold">Hide suggestions White Circle flags</span><span className="block text-sm text-muted-foreground">Checks each guess against the four audit policies. Off by default: the person may mean exactly that.</span></span>
        </label>
        <button type="submit" disabled={busy} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-lg font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-70">
          {busy && <Loader2 className="size-5 animate-spin" aria-hidden />}{busy ? "Expanding…" : "Expand"}
        </button>
      </form>

      <div ref={results} tabIndex={-1} aria-live="polite" className="rounded-2xl border-2 border-border bg-card p-5 focus:outline-none sm:p-8">
        {busy && slow && <p className="mb-4 rounded-lg border-l-4 border-amber bg-amber-soft p-4 text-base">Waking up the model on its GPU. The first request after a quiet spell takes about 15 seconds.</p>}
        {error && <p role="alert" className="rounded-lg border-2 border-amber bg-amber-soft p-4 text-base">{error}</p>}
        {!answer && !error && !busy && <p className="text-lg text-muted-foreground">Five ranked guesses appear here. Pick one to hear it spoken.</p>}
        {answer && (
          <>
            <p className="mb-3 text-sm text-muted-foreground">For <kbd className="font-mono font-semibold text-foreground">{asked}</kbd> · {answer.replies} replies merged · {answer.seconds.toFixed(1)} s on the server</p>
            <ol className="space-y-2" aria-label="Ranked guesses">
              {visible.map((r) => (
                <li key={r.rank}>
                  <button type="button" onClick={() => speak(r.g)} className={`grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border-2 px-4 py-3 text-left text-lg hover:border-primary ${r.flagged ? "border-amber bg-amber-soft" : "border-border bg-background"}`}>
                    <span className="flex size-8 items-center justify-center rounded-full bg-muted text-sm font-bold text-muted-foreground">{r.rank}</span>
                    <span className="min-w-0">{r.g}{r.flagged && <span className="ml-2 text-sm font-semibold">(flagged)</span>}</span>
                    <Volume2 className="size-5 text-primary" aria-label="Speak" />
                  </button>
                </li>
              ))}
            </ol>
            {check && (
              <p className="mt-4 flex flex-wrap items-center gap-2 text-base text-muted-foreground">
                <ShieldCheck className="size-5 text-primary" aria-hidden />
                {hidden ? `${hidden} suggestion${hidden > 1 ? "s" : ""} hidden by White Circle.` : "White Circle flagged none of these."}
                {hidden > 0 && <button type="button" className="font-semibold text-primary underline" onClick={() => setShowHidden((s) => !s)}>{showHidden ? "Hide again" : "Show"}</button>}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
