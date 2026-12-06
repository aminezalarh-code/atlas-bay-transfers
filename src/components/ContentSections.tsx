import type { Section } from "@/content/routes";

export function ContentSections({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.heading} className="prose-block">
          <h2 className="font-display text-2xl font-bold text-ink">{s.heading}</h2>
          <div className="mt-3 leading-relaxed text-ink-soft">
            {s.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {s.list && (
            <ul className="mt-3 list-disc space-y-1 pl-6 leading-relaxed text-ink-soft">
              {s.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </>
  );
}
