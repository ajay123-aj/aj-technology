import ProductMark from "@/components/ui/ProductMark";
import { PRODUCTS } from "@/lib/products";

const METRIC: Record<string, string> = {
  "aj-pilot": "deploy ✓ 38s",
  "aj-smart-biz": "site live · SSL",
  "aj-farm-pilot": "tank 82% · pump on",
  "aj-email-editor": "template saved",
  "customer-nurturing": "journey queued",
};

const LOG = [
  { t: "09:41:02", c: "text-cyan-600 dark:text-cyan-400", m: "aj-pilot › build next.js app on main" },
  { t: "09:41:40", c: "text-emerald-600 dark:text-emerald-400", m: "aj-pilot › deployed → app.yourdomain.com (SSL)" },
  { t: "09:42:15", c: "text-lime-600 dark:text-lime-400", m: "farm-pilot › soil dry · pump 2 started" },
  { t: "09:43:01", c: "text-amber-600 dark:text-amber-400", m: "smart-biz › new enquiry via WhatsApp" },
];

/** Always-dark "device" mock-up showing every product running. */
export default function ControlCentre() {
  return (
    <div className="device card border-beam overflow-hidden rounded-3xl bg-card/90" role="img" aria-label="Aj Technology control centre showing all five products running">
      <div className="device-bar flex items-center justify-between border-b border-fg/10 px-5 py-3.5">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-red-400/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        </div>
        <span className="font-mono text-xs text-muted">aj · control-centre</span>
        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse-dot" />
          LIVE
        </span>
      </div>
      <div className="relative space-y-2 p-4 short:space-y-1.5 short:p-3">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-secondary/10 to-transparent animate-scan" aria-hidden />
        {PRODUCTS.map((p, i) => (
          <div key={p.slug} className="device-row flex items-center gap-3 rounded-xl border border-fg/[0.06] bg-fg/[0.03] px-3 py-2.5 short:py-1.5">
            <ProductMark product={p} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-fg">{p.name}</p>
              <p className="truncate font-mono text-[11px] text-muted">{METRIC[p.slug]}</p>
            </div>
            <div className="hidden h-7 w-20 items-end gap-0.5 sm:flex" aria-hidden>
              {[40, 65, 35, 80, 55, 90, 70].map((h, j) => (
                <span key={j} className="w-full rounded-sm" style={{ height: `${(h + i * 7) % 100}%`, background: `linear-gradient(to top, ${p.colors[0]}, ${p.colors[1]})`, opacity: 0.35 + j * 0.09 }} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="device-foot border-t border-fg/10 bg-fg/[0.03] px-5 py-4 short:py-2.5 font-mono text-[11px] leading-6 sm:text-xs">
        {LOG.map((l, i) => (
          <p key={l.t} className={`truncate ${i > 1 ? "short:hidden" : ""}`}>
            <span className="text-muted/70">{l.t}</span> <span className={l.c}>●</span> <span className="text-muted">{l.m}</span>
          </p>
        ))}
        <p className="text-muted">
          <span className="text-secondary">$</span> <span className="inline-block h-3.5 w-2 translate-y-0.5 bg-secondary animate-pulse-dot" />
        </p>
      </div>
    </div>
  );
}
