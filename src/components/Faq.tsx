import type { ResolvedFaq } from "@/lib/faq";

/** FAQ in native <details> (content stays in the initial HTML). `action` = tracked booking link. */
export function Faq({ title, items, action }: { title: string; items: ResolvedFaq[]; action?: React.ReactNode }) {
  return (
    <section aria-labelledby="faq-title">
      <h2 id="faq-title" className="font-display text-2xl font-semibold sm:text-3xl">
        {title}
      </h2>
      <div className="mt-5 grid gap-3">
        {items.map((item) => (
          <details key={item.q} className="group rounded-2xl border border-sand-200 bg-white px-5 py-4 shadow-soft transition open:border-ocean-100 open:bg-ocean-50/40">
            <summary className="flex min-h-8 cursor-pointer items-start justify-between gap-4 font-semibold">
              <h3 className="text-base leading-snug">{item.q}</h3>
              <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sand-100 text-lg leading-none text-ocean-700 transition group-open:rotate-45 group-open:bg-ocean-700 group-open:text-white">
                +
              </span>
            </summary>
            <p className="mt-3 leading-relaxed text-ink-soft">{item.a}</p>
            {item.action && action && <div className="mt-3">{action}</div>}
          </details>
        ))}
      </div>
    </section>
  );
}
