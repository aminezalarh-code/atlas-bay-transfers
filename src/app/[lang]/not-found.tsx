import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto max-w-xl flex-1 px-4 py-20 text-center">
      <h1 className="font-display text-3xl font-bold">Page not found · Page introuvable</h1>
      <p className="mt-4 text-ink-soft">This page does not exist or has moved. · Cette page n&apos;existe pas ou a été déplacée.</p>
      <p className="mt-6 flex justify-center gap-4">
        <Link href="/en/" className="font-semibold text-ocean-700 underline">
          Home (EN)
        </Link>
        <Link href="/fr/" className="font-semibold text-ocean-700 underline">
          Accueil (FR)
        </Link>
      </p>
    </main>
  );
}
