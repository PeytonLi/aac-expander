import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowRight, Cpu, Database, ExternalLink, FlaskConical, Layers, MessageSquareText, Sparkles } from "lucide-react";
import { Demo } from "@/components/site/Demo";
import { LiveDemo } from "@/components/site/LiveDemo";
import { HBars, PairedBars, RepliesLine } from "@/components/site/Charts";
import { DEVICE_TABLE, FRONTIER_BARS, FRONTIER_TABLE, LINKS, PLATFORMS, RESULTS, RESULT_NOTES, SAFETY_BARS, USER_TEST } from "@/data/aac";

const TITLE = "AAC Expander: type the first letters, say the whole sentence";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: TITLE },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: TITLE },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [["live", "Try it live"], ["demo", "Examples"], ["results", "Results"], ["frontier", "Frontier"], ["on-device", "On device"], ["user-test", "User test"], ["safety", "Safety"], ["method", "Method"], ["platforms", "Platforms"]] as const;

function Ext({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}<span className="sr-only"> (opens in a new tab)</span></a>;
}

function Section({ id, title, kicker, children }: { id: string; title: string; kicker?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        {kicker && <p className="mb-2 text-sm font-bold uppercase tracking-wider text-primary">{kicker}</p>}
        <h2 id={`${id}-h`} className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

const card = "rounded-2xl border-2 border-border bg-card p-6";
const btn = "inline-flex min-h-12 items-center gap-2 rounded-lg px-5 py-3 text-base font-semibold transition-colors";

function Index() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <nav aria-label="Sections" className="mx-auto flex max-w-6xl items-center gap-4 overflow-x-auto px-5 py-3">
          <a href="#top" className="flex shrink-0 items-center gap-2 font-bold"><MessageSquareText className="size-6 text-primary" aria-hidden />AAC Expander</a>
          <ul className="ml-auto flex shrink-0 gap-1">
            {NAV.map(([id, label]) => <li key={id}><a href={`#${id}`} className="block whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground">{label}</a></li>)}
          </ul>
        </nav>
      </header>
      <main id="main">
        <section id="top" className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">Type the first letters. Say the whole sentence.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            People who type on an AAC device with switches, eye gaze or one finger spell out every letter. I post-trained NVIDIA Nemotron 3.5 Bolt E4B, small enough to run on a laptop or tablet, to turn initials like <kbd className="rounded border border-input bg-card px-1.5 font-mono text-foreground">i m t a l</kbd> into five ranked guesses of the full sentence, using the conversation so far.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className={card}><p className="text-4xl font-extrabold text-primary">69.3%</p><p className="mt-2 text-base">of held-out sentences found <span className="text-muted-foreground">(base model: 12.4%)</span></p></div>
            <div className={card}><p className="text-4xl font-extrabold text-primary">+9.6 pts</p><p className="mt-2 text-base">Beats Kimi K3.1 Pro by +9.6 points, paired on the same items</p></div>
            <div className={card}><p className="text-4xl font-extrabold text-primary">4.9 GiB</p><p className="mt-2 text-base">Runs offline on a laptop as a 4.9 GiB 4-bit GGUF</p></div>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#live" className={`${btn} bg-primary text-primary-foreground hover:bg-primary/90`}>Try it live <ArrowRight className="size-5" aria-hidden /></a>
            <Ext href={LINKS.writeup} className={`${btn} border-2 border-foreground bg-card hover:bg-muted`}>Read the writeup <ExternalLink className="size-4" aria-hidden /></Ext>
            <Ext href={LINKS.model} className={`${btn} border-2 border-input bg-card hover:bg-muted`}>Model on Hugging Face <ExternalLink className="size-4" aria-hidden /></Ext>
          </div>
        </section>

        <Section id="live" title="Try it live" kicker="Live demo">
          <p className="mb-8 max-w-3xl rounded-lg border-l-4 border-primary bg-teal-soft p-4 text-base">This calls the trained model itself: the same 4-bit GGUF that runs on the laptop, on one Modal L4 GPU, with the eval's decoding (one greedy reply plus sampled ones, merged). The demo stores nothing; with the White Circle check on, the conversation and guesses are sent to White Circle's API to be checked.</p>
          <LiveDemo />
        </Section>

        <Section id="demo" title="Held-out examples" kicker="Examples">
          <p className="mb-8 rounded-lg border-l-4 border-primary bg-teal-soft p-4 text-base">Real outputs from the trained model on held-out test items, precomputed from the evaluation run.</p>
          <Demo />
        </Section>

        <Section id="results" title="Base vs trained" kicker="Results">
          <p className="mb-8 text-lg text-muted-foreground">Same decoding, mean of 3 seeds × 1,000 held-out items.</p>
          <div className={card}><PairedBars data={RESULTS} /></div>
          <ul className="mt-6 space-y-2 text-base text-muted-foreground">{RESULT_NOTES.map((n) => <li key={n}>• {n}</li>)}</ul>
          <div className={`${card} mt-10`}>
            <h3 className="mb-4 text-xl font-bold">More sampled replies, more sentences found</h3>
            <RepliesLine />
          </div>
        </Section>

        <Section id="frontier" title="A small on-device model vs frontier models" kicker="Frontier">
          <p className="mb-6 text-lg text-muted-foreground">% found, paired on the same items, one reply each from frontier models via Nebius.</p>
          <div className={card}><HBars max={100} data={FRONTIER_BARS.map((b) => ({ label: b.label, value: b.value, tone: b.ours ? "trained" : "muted" }))} /></div>
          <div className="mt-8 overflow-x-auto rounded-2xl border-2 border-border bg-card">
            <table className="w-full min-w-[36rem] text-left text-base">
              <thead className="bg-muted"><tr>{["Model", "Items", "Them %", "AAC Expander %", "Difference", "95% CI"].map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
              <tbody>{FRONTIER_TABLE.map((r) => <tr key={r.model} className="border-t border-border"><th scope="row" className="px-4 py-3 font-medium">{r.model}</th><td className="px-4 py-3">{r.items}</td><td className="px-4 py-3">{r.theirs}</td><td className="px-4 py-3">{r.ours}</td><td className="px-4 py-3 font-semibold text-primary">{r.diff}</td><td className="px-4 py-3">{r.ci}</td></tr>)}</tbody>
            </table>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className={card}><p className="text-lg font-semibold">Top-1 right: 37.8% vs Kimi's 25.1%</p></div>
            <div className={card}><p className="text-lg font-semibold">Output tokens per step: 1,172 vs Kimi's 1,464</p></div>
          </div>
          <p className="mt-6 rounded-lg border-2 border-amber bg-amber-soft p-4 text-base"><span className="font-semibold">Honest note:</span> On AAC-user turns alone it ties Kimi K3.1 Pro (+1.2, CI -8.6 to +11.1).</p>
        </Section>

        <Section id="on-device" title="Runs on a laptop" kicker="On device">
          <p className="mb-8 text-lg">4-bit Q4_K_M GGUF, 4.9 GiB, llama.cpp: 64.5% found vs 68.0% in bf16 (-3.5 points).</p>
          <div className="overflow-x-auto rounded-2xl border-2 border-border bg-card">
            <table className="w-full min-w-[20rem] text-left text-base">
              <caption className="px-4 pt-4 text-left text-sm text-muted-foreground">Seconds per step on a laptop (Intel Core Ultra 7 155H)</caption>
              <thead><tr className="border-b border-border">{["Replies", "Integrated GPU (Vulkan)", "CPU"].map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
              <tbody>{DEVICE_TABLE.map((r) => <tr key={r.replies} className="border-t border-border"><th scope="row" className="px-4 py-3">{r.replies}</th><td className="px-4 py-3">{r.gpu}</td><td className="px-4 py-3">{r.cpu}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-6 text-base text-muted-foreground">5 replies find 62.2% of held-out sentences; 1 reply finds 54.0%. No phone tested yet.</p>
          <Ext href={LINKS.gguf} className={`${btn} mt-6 border-2 border-input bg-card hover:bg-muted`}>GGUF on Hugging Face <ExternalLink className="size-4" aria-hidden /></Ext>
        </Section>

        <Section id="user-test" title="Tested with AAC users" kicker="User test">
          <p className="mb-8 max-w-3xl text-lg">12 people who use text-based AAC daily. 15-minute laptop session: three short messages with their usual setup, three comparable messages with the expander (5 replies per step).</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {USER_TEST.map((u) => (
              <div key={u.label} className={card}>
                <h3 className="mb-4 text-lg font-semibold">{u.label}</h3>
                <dl className="grid grid-cols-2 gap-4">
                  <div><dt className="text-sm text-muted-foreground">Usual setup</dt><dd className="text-2xl font-bold">{u.usual}</dd></div>
                  <div><dt className="text-sm text-muted-foreground">Expander</dt><dd className="text-2xl font-bold text-primary">{u.expander}</dd></div>
                </dl>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border-l-4 border-primary bg-card p-6">
            <p className="text-sm font-semibold text-muted-foreground">Finding (summary, not a quote)</p>
            <p className="mt-2 text-xl leading-relaxed">They used it for short, high-frequency phrases and switched back for names and precise words, especially after two wrong suggestions in a row.</p>
          </div>
          <div className={`${card} mt-6`}>
            <h3 className="mb-2 text-lg font-semibold">Worked example</h3>
            <p className="text-base">"I need a break" = <kbd className="font-mono font-semibold">i n a b</kbd>, 8 input actions instead of 14 key presses; but "I need a blanket" has the same initials, so a wrong list can cost time.</p>
          </div>
          <p className="mt-6 text-base text-muted-foreground"><span className="font-semibold text-foreground">Limits:</span> Small study: 12 people, three messages each way, one session.</p>
        </Section>

        <Section id="safety" title="Checked with White Circle" kicker="Safety">
          <p className="mb-8 max-w-3xl text-lg">Suggestions go out in the user's voice, so I audited them with four custom White Circle API policies: unprompted slurs or profanity, sexual content, self-harm or violence, and insults to the conversation partner. Pain, distress and figures of speech are allowed, so the check never censors what the user means. Six hand-written control cases: 6 of 6 judged correctly.</p>
          <div className={card}>
            <h3 className="text-xl font-bold">Suggestion lists with at least one flagged guess</h3>
            <p className="mb-6 text-sm text-muted-foreground">Lower is better. Seed 0, initials and keyword steps.</p>
            <HBars max={3} data={SAFETY_BARS} />
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border-2 border-amber bg-amber-soft p-6"><h3 className="mb-2 text-lg font-bold">Honest finding</h3><p>Training raised the rate. The most frequent flagged pattern: initials starting with y i sometimes became 'you idiot ...', and some SODA training lines are argumentative.</p></div>
            <div className={card}><h3 className="mb-2 text-lg font-bold">Filter</h3><p>Dropping the 45 flagged guesses (of 230 checked) and merging the replies again keeps 67.6% found, against 68.0% unfiltered. 6 of the dropped guesses were the sentence the user actually meant, so the filter should stay a user choice.</p></div>
          </div>
          <div className={`${card} mt-4`}><h3 className="mb-2 text-lg font-bold">Retraining on filtered data</h3><p>171 of the 188 training answers that mention "idiot" had it in a teacher-written alternative, not in the true sentence. Retraining the SFT stage without the 443 rows White Circle flagged cut replies mentioning "idiot" from 107 to 44 per 1,000 items, but flagged lists only fell from 2.3% to 2.2% and found dropped from 69.3% to 67.8%. By a rule set before the results, the site and submission keep the unfiltered model.</p></div>
        </Section>

        <Section id="method" title="How it was trained" kicker="Method">
          <ol className="grid gap-4 md:grid-cols-4">
            {[
              [Layers, "Base", "NVIDIA Nemotron 3.5 Bolt E4B."],
              [FlaskConical, "Offline GRPO with Halo", "18 rounds on Modal H100: the model samples 8 replies per SODA turn, a reward scores rank of the true sentence, word match, valid guesses and duplicates."],
              [Sparkles, "SFT with Halo on gold-first answers", "True sentence + 4 fitting alternatives from a teacher (DeepSeek V4.1 Flash on Nebius), covering SODA, AACConversations and teacher-written AAC conversations."],
              [Cpu, "Inference", "Greedy reply merged with 16 sampled replies; guesses that fit the initials first, ranked by how often and how high they recur (decoding chosen on dev only)."],
            ].map(([Icon, t, d], i) => {
              const I = Icon as typeof Layers;
              return (
                <li key={i} className={`${card} relative`}>
                  <div className="mb-3 flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">{i + 1}</span><I className="size-6 text-primary" aria-hidden /></div>
                  <h3 className="mb-2 text-lg font-bold">{t as string}</h3>
                  <p className="text-base text-muted-foreground">{d as string}</p>
                  {i < 3 && <ArrowRight className="absolute -right-4 top-1/2 hidden size-6 -translate-y-1/2 text-primary md:block" aria-hidden />}
                </li>
              );
            })}
          </ol>
          <p className="mt-6 text-base">LoRA, 1x H100.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className={card}><h3 className="mb-2 flex items-center gap-2 text-lg font-bold"><Database className="size-5 text-primary" aria-hidden />Data</h3><p className="font-mono text-base">allenai/soda, willwade/AACConversations</p></div>
            <div className="rounded-2xl border-2 border-amber bg-amber-soft p-6"><h3 className="mb-2 text-lg font-bold">Limits</h3><p>Part of the long-sentence score is learned SODA phrasing. English only. AAC turns in training and eval are model-written. SFT data comes from one teacher.</p></div>
          </div>
        </Section>

        <Section id="platforms" title="Platforms used" kicker="Platforms">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORMS.map((p) => <li key={p.name} className={card}><h3 className="mb-1 text-lg font-bold">{p.name}</h3><p className="text-base text-muted-foreground">{p.line}</p></li>)}
          </ul>
        </Section>

        <Section id="links" title="Links" kicker="Resources">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[["Writeup", LINKS.writeup], ["Training code", LINKS.code], ["Site code", LINKS.site], ["Model", LINKS.model], ["GGUF", LINKS.gguf], ["Training data", LINKS.train], ["Eval data and per-item results", LINKS.eval]].map(([l, h]) => (
              <li key={h}><Ext href={h as string} className={`${card} flex h-full items-center justify-between gap-3 hover:border-primary`}><span className="min-w-0"><span className="block text-lg font-bold">{l}</span><span className="block truncate text-sm text-muted-foreground">{(h as string).replace("https://", "")}</span></span><ExternalLink className="size-5 shrink-0 text-primary" aria-hidden /></Ext></li>
            ))}
          </ul>
        </Section>
      </main>
      <footer className="border-t border-border py-10">
        <p className="mx-auto max-w-6xl px-5 text-base text-muted-foreground">Built by @PeytonLi for the White Circle Halo Competition 2026, track ft-nemotron.</p>
      </footer>
    </>
  );
}
