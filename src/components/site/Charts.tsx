import { REPLIES_CURVE, type Pair } from "@/data/aac";

export function PairedBars({ data }: { data: Pair[] }) {
  const min = Math.min(0, ...data.map((d) => Math.min(d.base, d.trained)));
  const max = 100;
  const span = max - min;
  const zero = ((0 - min) / span) * 100;
  const bar = (v: number) => {
    const left = v < 0 ? ((v - min) / span) * 100 : zero;
    return { left: `${left}%`, width: `${(Math.abs(v) / span) * 100}%` };
  };
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-4 text-sm font-medium">
        <span className="flex items-center gap-2"><span className="size-4 rounded bg-amber" aria-hidden />Base model</span>
        <span className="flex items-center gap-2"><span className="size-4 rounded bg-primary" aria-hidden />Trained (AAC Expander)</span>
      </div>
      <ul className="space-y-5">
        {data.map((d) => (
          <li key={d.label} className="grid gap-2 sm:grid-cols-[14rem_minmax(0,1fr)] sm:items-center">
            <span className="text-base font-medium">{d.label}</span>
            <div className="space-y-1.5" aria-label={`${d.label}: base ${d.base}%, trained ${d.trained}%`} role="img">
              {([["base", d.base, "bg-amber"], ["trained", d.trained, "bg-primary"]] as const).map(([k, v, c]) => (
                <div key={k} className="grid grid-cols-[minmax(0,1fr)_4.5rem] items-center gap-2">
                  <div className="relative h-5 rounded bg-muted">
                    {min < 0 && <span className="absolute inset-y-[-3px] w-0.5 bg-foreground/60" style={{ left: `${zero}%` }} aria-hidden />}
                    <span className={`absolute inset-y-0 rounded ${c}`} style={bar(v)} />
                  </div>
                  <span className="text-right font-mono text-sm font-semibold tabular-nums">{v}%</span>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}


export function HBars({ data, max }: { data: { label: string; value: number; tone: "base" | "trained" | "muted"; detail?: string }[]; max: number }) {
  const tone = { base: "bg-amber", trained: "bg-primary", muted: "bg-muted-foreground" };
  return (
    <ul className="space-y-4">
      {data.map((d) => (
        <li key={d.label} className="grid gap-2 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-center" role="img" aria-label={`${d.label}: ${d.value}%${d.detail ? `, ${d.detail}` : ""}`}>
          <span className="text-base font-medium">{d.label}</span>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <div className="h-7 rounded bg-muted"><div className={`h-full rounded ${tone[d.tone]}`} style={{ width: `${(d.value / max) * 100}%` }} /></div>
            <span className="font-mono text-sm font-semibold tabular-nums">{d.value}%{d.detail ? <span className="ml-1 font-sans font-normal text-muted-foreground">({d.detail})</span> : null}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function RepliesLine() {
  const W = 560, H = 260, P = { l: 48, r: 20, t: 20, b: 44 };
  const xs = (k: number) => P.l + (k / 16) * (W - P.l - P.r);
  const lo = 50, hi = 72;
  const ys = (v: number) => P.t + (1 - (v - lo) / (hi - lo)) * (H - P.t - P.b);
  const pts = REPLIES_CURVE.map((p) => `${xs(p.k)},${ys(p.found)}`).join(" ");
  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Percent found by replies merged: ${REPLIES_CURVE.map((p) => `K=${p.k}: ${p.found}%`).join(", ")}`}>
        {[50, 55, 60, 65, 70].map((v) => (
          <g key={v}>
            <line x1={P.l} x2={W - P.r} y1={ys(v)} y2={ys(v)} className="stroke-border" />
            <text x={P.l - 8} y={ys(v) + 4} textAnchor="end" className="fill-muted-foreground text-[12px]">{v}%</text>
          </g>
        ))}
        <polyline points={pts} fill="none" className="stroke-primary" strokeWidth={3} />
        {REPLIES_CURVE.map((p) => (
          <g key={p.k}>
            <circle cx={xs(p.k)} cy={ys(p.found)} r={5} className="fill-primary" />
            <text x={xs(p.k)} y={ys(p.found) - 12} textAnchor="middle" className="fill-foreground text-[13px] font-semibold">{p.found}</text>
            <text x={xs(p.k)} y={H - P.b + 20} textAnchor="middle" className="fill-muted-foreground text-[12px]">{p.k}</text>
          </g>
        ))}
        <text x={(W + P.l) / 2} y={H - 6} textAnchor="middle" className="fill-muted-foreground text-[12px]">Sampled replies merged (K)</text>
      </svg>
    </figure>
  );
}
