import Link from "next/link";
import type { Locale } from "@/types";
import type { MoroccoDestination } from "@/data/destinations";
import { pathFor } from "@/lib/pages";
import { config } from "@/lib/config";
import { ArrowIcon } from "@/components/Icons";

/** Photo card of one destination (overview page, home page, "more places" lists). */
export function DestinationCard({ d, locale, eager = false }: { d: MoroccoDestination; locale: Locale; eager?: boolean }) {
  return (
    <Link
      href={pathFor(`destination:${d.id}`, locale)}
      className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-2xl bg-ocean-900 text-white shadow-soft"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, image already sized */}
      <img
        src={`${config.basePath}/media/destinations/${d.id}-card.jpg`}
        alt=""
        width={640}
        height={420}
        loading={eager ? "eager" : "lazy"}
        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
      <span className="relative p-5">
        <span className="flex items-center justify-between gap-2 font-display text-2xl font-semibold leading-tight">
          {d.name[locale]}
          <ArrowIcon className="h-5 w-5 shrink-0 text-saffron-400 transition group-hover:translate-x-1" />
        </span>
        <span className="mt-1 block text-sm text-white/85">{d.tagline[locale]}</span>
      </span>
    </Link>
  );
}
