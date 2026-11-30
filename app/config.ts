// Réglages à compléter. Une valeur `null` s'affiche en jaune « À COMPLÉTER » sur le site.

export const SITE_URL = "https://kilowatt-kappa.vercel.app";

// Coordonnées de l'éditeur (mentions légales, CGV, confidentialité, garantie).
export const PUBLISHER = {
  name: "Zakaria Boutefnouchet" as string | null, // Nom et prénom, ou raison sociale
  legalForm: "Ditta individuale (entreprise individuelle, Italie)" as string | null, // ex. « Entrepreneur individuel », « SRL », « SAS »
  registration: "Partita IVA 04904740612 (Italie)" as string | null, // Numéro d'immatriculation (Partita IVA en Italie)
  address: "Via Gaetano Donizetti 43, Castel Volturno (CE), Italie" as string | null, // Adresse postale complète
  email: "zakariaboutefnouchet776@gmail.com" as string | null, // E-mail de contact
  publicationDirector: "Zakaria Boutefnouchet" as string | null, // Directeur de la publication
  vat: "TVA non applicable" as string | null, // N° de TVA, ou « TVA non applicable »
  mediator: null as string | null, // Médiateur de la consommation (obligatoire pour vendre en France)
};

// Liens de paiement Stripe (Payment Links). Tant qu'un lien est `null`, le bouton reste inactif.
export const STRIPE_LINKS = {
  monthly: "https://buy.stripe.com/9B66oA0Ft6OddLu3qFa3u00" as string | null,
  yearly: "https://buy.stripe.com/eVqfZa1Jx2xXazif9na3u01" as string | null,
};

// Audit de facture d'énergie : 100 % gratuit pour le client, rendu sous 24 h.
// Si une économie existe, le client reçoit un lien pour souscrire en ligne chez un fournisseur.
// Certains liens sont des liens partenaires (affiliation Awin / Daisycon) : Kilowatt peut être
// rémunéré par le fournisseur, sans surcoût pour le client.
export const AUDIT = {
  delay: "24 h",
};

// Fournisseurs affichés dans « Comparer les fournisseurs ».
// Remplacer `url` par le lien d'affiliation (Awin / Daisycon) dès qu'il est disponible
// et passer `affiliate` à true.
export const PARTNERS: {
  name: string;
  energies: string;
  pitch: string;
  url: string;
  affiliate: boolean;
}[] = [
  {
    name: "Plenitude",
    energies: "Électricité · Gaz",
    pitch: "Fournisseur alternatif (groupe Eni). Offres à prix fixe, souscription 100 % en ligne.",
    url: "https://eniplenitude.fr",
    affiliate: false,
  },
  {
    name: "Ohm Énergie",
    energies: "Électricité",
    pitch: "Fournisseur alternatif français, offres indexées ou fixes, souscription en ligne.",
    url: "https://www.ohm-energie.com",
    affiliate: false,
  },
  {
    name: "ENGIE",
    energies: "Électricité · Gaz",
    pitch: "Fournisseur historique du gaz en France, offres de marché pour particuliers et pros.",
    url: "https://particuliers.engie.fr",
    affiliate: false,
  },
];

export const OFFICIAL_COMPARATOR = "https://comparateur-offres.energie-info.fr";

export const GUARANTEE_DAYS = 14;
export const REFUND_DELAY = "5 jours ouvrés";
export const CANCEL_DELAY = "2 jours ouvrés";

export type PlanId = "monthly" | "yearly";

export const PLANS: {
  id: PlanId;
  name: string;
  price: number; // en euros
  priceLabel: string;
  period: string;
  perDay: string;
  highlight?: string;
}[] = [
  {
    id: "monthly",
    name: "Mensuel",
    price: 7.99,
    priceLabel: "7,99 €",
    period: "par mois",
    perDay: "0,27 €",
  },
  {
    id: "yearly",
    name: "Annuel",
    price: 59,
    priceLabel: "59 €",
    period: "par an",
    perDay: "0,16 €",
    highlight: "Tu économises 37 € par rapport au mensuel",
  },
];
