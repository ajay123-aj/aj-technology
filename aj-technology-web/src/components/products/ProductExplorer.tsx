"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProductCard from "@/components/products/ProductCard";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/lib/products";

const ALL = "All";

export default function ProductExplorer() {
  const [active, setActive] = useState<string>(ALL);
  const list = active === ALL ? PRODUCTS : PRODUCTS.filter((p) => p.category === active);

  return (
    <div>
      <div role="tablist" aria-label="Filter products by category" className="mb-10 flex flex-wrap justify-center gap-2">
        {[ALL, ...PRODUCT_CATEGORIES].map((c) => {
          const on = c === active;
          return (
            <button
              key={c}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(c)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition ${on ? "text-white" : "border border-fg/10 bg-card/60 text-muted hover:text-fg"}`}
            >
              {on && (
                <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-accent" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              )}
              <span className="relative">{c}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
