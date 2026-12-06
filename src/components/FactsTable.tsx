import type { Fact, Locale } from "@/types";
import { getSource } from "@/data/sources";
import { UI } from "@/content/ui";

/** Verified/approximate facts with sources. Pending facts are never shown. */
export function FactsTable({ facts, locale, extraRows = [] }: { facts: Fact[]; locale: Locale; extraRows?: [string, string][] }) {
  const ui = UI[locale].facts;
  const visible = facts.filter((f) => f.status !== "pending");
  if (visible.length === 0 && extraRows.length === 0) return null;
  const dateFmt = new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "fr-FR", { dateStyle: "long" });
  return (
    <section aria-labelledby="facts-title">
      <h2 id="facts-title" className="font-display text-2xl font-bold">{ui.title}</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-sand-200 bg-white">
        <table className="w-full text-left text-sm">
          <tbody className="divide-y divide-sand-200">
            {extraRows.map(([label, value]) => (
              <tr key={label}>
                <th scope="row" className="w-2/5 px-4 py-3 align-top font-semibold">{label}</th>
                <td className="px-4 py-3">{value}</td>
              </tr>
            ))}
            {visible.map((f) => {
              const source = getSource(f.sourceId);
              return (
                <tr key={f.label.en}>
                  <th scope="row" className="w-2/5 px-4 py-3 align-top font-semibold">{f.label[locale]}</th>
                  <td className="px-4 py-3">
                    {f.value[locale]}
                    {f.status === "estimate" && <span className="ml-2 text-xs text-ink-soft">({ui.estimate})</span>}
                    {source && (
                      <span className="mt-1 block text-xs text-ink-soft">
                        {ui.source}:{" "}
                        <a href={source.url} rel="noopener" className="underline underline-offset-2">
                          {source.publisher}
                        </a>
                        {source.checkedOn && <> · {ui.lastChecked} {dateFmt.format(new Date(source.checkedOn))}</>}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
