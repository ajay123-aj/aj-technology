import { STATUS_LABEL, type ProductStatus } from "@/lib/products";

const STYLES: Record<ProductStatus, string> = {
  live: "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  new: "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400",
  "coming-soon": "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400",
};

export default function StatusBadge({ status }: { status: ProductStatus }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${STYLES[status]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse-dot" />
      {STATUS_LABEL[status]}
    </span>
  );
}
