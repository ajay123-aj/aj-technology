import Icon from "@/components/Icon";

/** Accessible FAQ built on <details>; answers are in the HTML for search engines. */
export default function FAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item, i) => (
        <details
          key={item.q}
          className="faq card reveal group px-5 sm:px-6"
          style={{ "--d": `${i * 50}ms` } as React.CSSProperties}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-display text-base font-semibold text-fg sm:text-lg">
            {item.q}
            <span className="faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-fg/10 text-muted transition-transform duration-300">
              <Icon name="x" className="h-4 w-4 rotate-45" />
            </span>
          </summary>
          <p className="pb-5 -mt-1 text-muted leading-relaxed">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}
