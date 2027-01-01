// Lit les fiches écrites par l'administration (src/contenu) et prépare les listes des pages.
import fs from "node:fs";
import path from "node:path";

const dossier = process.env.CONTENU || "src/contenu";

function lire(type) {
  const d = path.join(dossier, type);
  if (!fs.existsSync(d)) return [];
  return fs
    .readdirSync(d)
    .filter((f) => f.endsWith(".json"))
    .map((f) => ({ ...JSON.parse(fs.readFileSync(path.join(d, f), "utf8")), fiche: f.slice(0, -5) }));
}

const adresse = (texte) =>
  texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");

function lendemain(jour) {
  const d = new Date(`${jour}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

function anneeUniversitaire(jour) {
  const [a, m] = jour.split("-").map(Number);
  return m >= 9 ? `${a}-${a + 1}` : `${a - 1}-${a}`;
}

export default function () {
  const aujourdhui =
    process.env.AUJOURDHUI ||
    new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Casablanca" }).format(new Date());

  const classes = lire("classes").sort(
    (x, y) => y.annee.localeCompare(x.annee) || x.nom.localeCompare(y.nom, "fr"),
  );
  // L'adresse ne contient pas l'année : le QR code d'une classe reste valable d'une année à l'autre.
  const prises = new Set(["archives"]);
  const actives = classes.filter((c) => c.active);
  for (const c of actives) {
    const base = adresse(c.nom);
    c.adresse = prises.has(base) ? adresse(`${c.nom} ${c.annee}`) : base;
    if (prises.has(c.adresse)) c.adresse = adresse(c.fiche);
    prises.add(c.adresse);
  }
  const parFiche = new Map(classes.map((c) => [c.fiche, c]));
  const nomsClasses = (fiches) => (fiches || []).map((f) => parFiche.get(f)?.nom).filter(Boolean);

  const annonces = lire("annonces").map((a) => {
    const jour = (a.evenement || "").slice(0, 10);
    const heure = (a.evenement || "").slice(11, 16);
    const publication = a.fiche.match(/^\d{4}-\d{2}-\d{2}/)?.[0] || jour || aujourdhui;
    const expiration = (a.expiration || "").slice(0, 10) || (jour ? lendemain(jour) : "");
    return {
      ...a,
      jour,
      heure: heure === "00:00" ? "" : heure,
      publication,
      noms: a.toutes ? [] : nomsClasses(a.classes),
      expiree: Boolean(expiration) && aujourdhui >= expiration,
      annee: anneeUniversitaire(jour || publication),
    };
  });
  const enCours = annonces
    .filter((a) => !a.expiree)
    .sort((x, y) => (x.jour || "9999").localeCompare(y.jour || "9999") || y.publication.localeCompare(x.publication));
  const archives = annonces
    .filter((a) => a.expiree)
    .sort((x, y) => (y.jour || y.publication).localeCompare(x.jour || x.publication));

  const ressources = lire("ressources").sort((x, y) => x.titre.localeCompare(y.titre, "fr", { numeric: true }));
  for (const c of actives) {
    c.annonces = enCours.filter((a) => a.toutes || (a.classes || []).includes(c.fiche));
    c.ressources = ressources.filter((r) => (r.classes || []).includes(c.fiche));
  }

  const articles = lire("articles")
    .filter((a) => !a.brouillon)
    .map((a) => ({
      ...a,
      date: (a.date || "").slice(0, 10) || aujourdhui,
      chemin: `articles/${a.fiche}/`,
      url: `${a.langue === "en" ? "/en" : ""}/articles/${a.fiche}/`,
    }))
    .sort((x, y) => y.date.localeCompare(x.date));
  const categories = [...new Set(articles.map((a) => a.categorie))].sort();

  const realisations = lire("realisations")
    .filter((r) => r.publiee)
    // Une page de détail seulement s'il y a quelque chose de plus à montrer.
    .map((r) => ({
      ...r,
      detail: Boolean(r.longue_fr || r.captures?.length || r.play_store || r.site || r.code || r.confidentialite),
    }))
    .sort((x, y) => (x.ordre ?? 99) - (y.ordre ?? 99));

  const langues = ["fr", "en"];
  const parLangue = (liste) => langues.flatMap((lang) => liste.map((x) => ({ lang, x })));

  return {
    classes,
    actives,
    archives,
    articles,
    categories,
    realisations,
    languesRealisations: realisations.length ? langues : [],
    realisationsCv: realisations.filter((r) => r.cv),
    pagesClasses: parLangue(actives),
    pagesRealisations: parLangue(realisations.filter((r) => r.detail)),
    pagesArticles: parLangue([null, ...categories]),
  };
}
