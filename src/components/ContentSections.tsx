import type { Section } from "@/content/routes";

export function ContentSections({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.heading} className="prose-block">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">{s.heading}</h2>
          <div className="mt-3 text-[1.05rem] leading-relaxed text-ink-soft">
            {s.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {s.list && (
            <ul className="mt-4 grid gap-2 leading-relaxed text-ink-soft">
              {s.list.map((item) => (
                <li key={item} className="relative pl-6 before:absolute before:left-0 before:top-[0.6em] before:h-2 before:w-2 before:rotate-45 before:bg-clay-500">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </>
  );
}
