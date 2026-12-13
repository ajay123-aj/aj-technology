import Link from "next/link";
import Icon from "@/components/Icon";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ProductMark from "@/components/ui/ProductMark";
import StatusBadge from "@/components/ui/StatusBadge";
import { productGradient, type Product } from "@/lib/products";

export default function ProductCard({
  product: p,
  featured = false,
  className = "",
}: {
  product: Product;
  featured?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/products/${p.slug}`}
      aria-label={`${p.name} — ${p.tagline} View product details`}
      className={`group block h-full rounded-2xl ${className}`}
    >
    <SpotlightCard glow={p.glow} className="flex h-full flex-col overflow-hidden p-6 sm:p-7 card-hover">
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 glow-blob rounded-full blur-3xl"
        style={{ background: productGradient(p) }}
        aria-hidden
      />
      <div className="relative flex items-start justify-between gap-3">
        <ProductMark product={p} size={featured ? "lg" : "md"} />
        <StatusBadge status={p.status} />
      </div>

      <p className="relative mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted">{p.category}</p>
      <h3 className={`relative mt-1.5 font-display font-bold tracking-tight text-fg ${featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}>
        {p.name}
      </h3>
      <p className="relative mt-2 font-medium text-fg/90">{p.tagline}</p>
      <p className="relative mt-3 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>

      <ul className="relative mt-5 flex flex-wrap gap-2">
        {p.features.slice(0, featured ? 4 : 3).map((f) => (
          <li key={f.title} className="chip">
            <Icon name={f.icon} className="h-3.5 w-3.5" />
            {f.title}
          </li>
        ))}
      </ul>

      <div className="relative mt-6 flex items-center justify-between border-t border-fg/10 pt-5">
        <span className="text-sm font-semibold text-fg">{p.startingPrice ?? "Get started"}</span>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition group-hover:gap-2.5">
          View product
          <Icon name="arrow-right" className="h-4 w-4" />
        </span>
      </div>
    </SpotlightCard>
    </Link>
  );
}
