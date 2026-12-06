import type { ResolvedFaq } from "@/lib/faq";

/** FAQ in native <details> (content stays in the initial HTML). `action` = tracked booking link. */
export function Faq({ title, items, action }: { title: string; items: ResolvedFaq[]; action?: React.ReactNode }) {
  return (
    <section aria-labelledby="faq-title">
      <h2 id="faq-title" className="font-display text-2xl font-bold">
        {title}
      </h2>
      <div className="mt-4 divide-y divide-sand-200 rounded-2xl border border-sand-200 bg-white">
        {items.map((item) => (
          <details key={item.q} className="group px-5 py-4">
            <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold">
              <h3 className="text-base">{item.q}</h3>
              <span aria-hidden="true" className="mt-0.5 text-ocean-700 transition group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-2 leading-relaxed text-ink-soft">{item.a}</p>
            {item.action && action && <div className="mt-3">{action}</div>}
          </details>
        ))}
      </div>
    </section>
  );
}
