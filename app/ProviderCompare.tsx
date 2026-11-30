import { OFFICIAL_COMPARATOR, PARTNERS } from "./config";

export function ProviderCompare() {
  return (
    <section className="mt-10" id="comparer">
      <p className="text-xs font-bold uppercase tracking-wide text-amber-700">
        Comparer les fournisseurs
      </p>
      <h2 className="mt-1 text-2xl font-extrabold leading-tight">
        Changer de fournisseur, en ligne, en quelques minutes
      </h2>
      <p className="mt-2 text-sm text-stone-700">
        Le changement est gratuit, sans coupure de courant, et ton nouveau
        fournisseur s&apos;occupe de résilier l&apos;ancien contrat.
      </p>

      <div className="mt-5 flex flex-col gap-3">
        {PARTNERS.map((p) => (
          <div
            key={p.name}
            className="rounded-xl border border-stone-300 bg-white p-4"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-lg font-bold">{p.name}</h3>
              <span className="text-xs text-stone-500">{p.energies}</span>
            </div>
            <p className="mt-1 text-sm text-stone-700">{p.pitch}</p>
            <a
              href={p.url}
              target="_blank"
              rel={p.affiliate ? "sponsored noopener" : "noopener"}
              className="mt-3 block w-full rounded-lg border-2 border-amber-500 px-4 py-2 text-center font-bold text-amber-700 hover:bg-amber-50"
            >
              Voir les offres {p.name}
            </a>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-stone-500">
        Pour comparer toutes les offres du marché, utilise aussi le{" "}
        <a
          href={OFFICIAL_COMPARATOR}
          target="_blank"
          rel="noopener"
          className="underline"
        >
          comparateur officiel du Médiateur national de l&apos;énergie
        </a>
        . Certains liens de cette page sont des liens partenaires : Kilowatt
        peut être rémunéré par le fournisseur si tu souscris, sans aucun
        surcoût pour toi. Les fournisseurs sont présentés sans classement.
      </p>
    </section>
  );
}
