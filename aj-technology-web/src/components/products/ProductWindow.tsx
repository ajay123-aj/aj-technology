import Icon from "@/components/Icon";
import ProductMark from "@/components/ui/ProductMark";
import StatusBadge from "@/components/ui/StatusBadge";
import { productGradient, type Product } from "@/lib/products";

/** Always-dark "app window" mock-up for a product: key numbers + top features. */
export default function ProductWindow({
  product: p,
  showHeader = true,
  compact = false,
}: {
  product: Product;
  showHeader?: boolean;
  /** Tighter spacing for the home slider; hides the feature list on short screens. */
  compact?: boolean;
}) {
  return (
    <div className="device card border-beam overflow-hidden rounded-3xl bg-card/90" role="img" aria-label={`${p.name} at a glance`}>
      <div className="device-bar flex items-center gap-2 border-b border-fg/10 px-5 py-3.5">
        <span className="h-3 w-3 rounded-full bg-red-400/80" />
        <span className="h-3 w-3 rounded-full bg-amber-400/80" />
        <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        <span className="ml-3 truncate rounded-md bg-fg/[0.06] px-3 py-1 font-mono text-xs text-muted">
          {p.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
        </span>
      </div>
      {showHeader && (
        <div className={`flex items-center gap-3 px-5 pt-5 ${compact ? "short:pt-4" : ""}`}>
          <ProductMark product={p} />
          <div className="space-y-1">
            <p className="font-display font-semibold text-fg">{p.name}</p>
            <StatusBadge status={p.status} />
          </div>
        </div>
      )}
      <div className={`grid grid-cols-2 gap-3 p-5 ${compact ? "short:gap-2 short:p-4" : ""}`}>
        {p.stats.map((s, i) => (
          <div key={s.label} className={`device-row rounded-2xl border border-fg/[0.06] bg-fg/[0.04] p-4 ${compact ? "short:p-3" : ""}`} style={{ animation: `float 7s ease-in-out ${i * -1.5}s infinite` }}>
            <p className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              <span className="product-text bg-clip-text text-transparent" style={{ backgroundImage: productGradient(p, 90) }}>{s.value}</span>
            </p>
            <p className="mt-1 text-xs leading-snug text-muted">{s.label}</p>
          </div>
        ))}
      </div>
      <ul className={`space-y-2 border-t border-fg/10 px-5 py-4 ${compact ? "short:hidden" : ""}`}>
        {p.features.slice(0, 3).map((f) => (
          <li key={f.title} className="flex items-center gap-3 text-sm text-fg">
            <span className="flex h-6 w-6 items-center justify-center rounded-full text-white" style={{ background: productGradient(p) }}>
              <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
            </span>
            {f.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
