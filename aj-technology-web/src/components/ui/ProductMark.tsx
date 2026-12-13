import Icon from "@/components/Icon";
import { productGradient, type Product } from "@/lib/products";

/** Gradient icon tile used as each product's logo mark. */
export default function ProductMark({
  product,
  size = "md",
}: {
  product: Pick<Product, "colors" | "icon" | "name">;
  size?: "sm" | "md" | "lg";
}) {
  const box = size === "lg" ? "h-16 w-16 rounded-2xl" : size === "sm" ? "h-9 w-9 rounded-lg" : "h-12 w-12 rounded-xl";
  const icon = size === "lg" ? "h-8 w-8" : size === "sm" ? "h-[18px] w-[18px]" : "h-6 w-6";
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center text-white ${box}`}
      style={{ background: productGradient(product), boxShadow: `0 10px 30px -10px ${product.colors[0]}` }}
    >
      <span className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/30 to-transparent opacity-60" />
      <Icon name={product.icon} className={`relative ${icon}`} strokeWidth={2} />
    </span>
  );
}
