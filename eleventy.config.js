import { HtmlBasePlugin } from "@11ty/eleventy";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import katexModule from "@vscode/markdown-it-katex";
import MarkdownIt from "markdown-it";
import QRCode from "qrcode";

const polices = {
  "source-serif-4": ["latin-400", "latin-600"],
  "source-sans-3": ["latin-400", "latin-600"],
};

const md = new MarkdownIt({ linkify: true, typographer: false }).use(katexModule.default || katexModule, {
  output: "mathml",
  throwOnError: false,
});

// Adresses anglaises des rubriques : /realisations/ devient /en/projects/.
const RUBRIQUES_EN = {
  "a-propos": "about",
  enseignement: "teaching",
  realisations: "projects",
  etudiants: "students",
  archives: "archive",
  categorie: "category",
};
function adresse(chemin, lang) {
  if (lang !== "en") return `/${chemin}`;
  return `/en/${chemin.split("/").map((s, i) => (i < 2 && RUBRIQUES_EN[s]) || s).join("/")}`;
}

const LIEN_WEB = /^https?:\/\//i;

// Un lien YouTube seul sur sa ligne devient une vidéo intégrée.
function videos(html) {
  return html.replace(/<p>\s*<a href="([^"]+)"[^>]*>[^<]*<\/a>\s*<\/p>/g, (bloc, lien) => {
    const id = lien
      .replaceAll("&amp;", "&")
      .match(/^https?:\/\/(?:(?:www\.|m\.)?youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/)?.[1];
    return id
      ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="Vidéo YouTube" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`
      : bloc;
  });
}

// Seuls Google Forms et Microsoft Forms peuvent être intégrés ; tout autre lien reste un simple lien.
function formulaireIntegre(lien) {
  let u;
  try {
    u = new URL(lien);
  } catch {
    return "";
  }
  if (u.protocol !== "https:") return "";
  if (u.hostname === "docs.google.com" && u.pathname.startsWith("/forms/")) {
    u.searchParams.set("embedded", "true");
    return u.href;
  }
  if (["forms.office.com", "forms.cloud.microsoft"].includes(u.hostname)) {
    u.searchParams.set("embed", "true");
    return u.href;
  }
  return "";
}

export default function (config) {
  // Réécrit les liens selon PATH_PREFIX : adresse GitHub d'abord, rmosleh.com ensuite.
  config.addPlugin(HtmlBasePlugin);

  // Les photos envoyées depuis le téléphone sont réduites et converties à la construction.
  config.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp", "auto"],
    widths: [480, 960, 1440],
    failOnError: false,
    sharpOptions: { failOn: "none" },
    fixOrientation: true,
    htmlOptions: {
      imgAttributes: { loading: "lazy", decoding: "async", sizes: "(min-width: 48rem) 44rem, 100vw" },
    },
  });

  config.ignores.add("src/admin/**"); // copié tel quel, sans gabarit
  config.addWatchTarget("src/contenu");
  config.addPassthroughCopy("src/css");
  config.addPassthroughCopy("src/documents");
  config.addPassthroughCopy("src/admin");
  config.addPassthroughCopy("src/favicon.svg");
  config.addPassthroughCopy({
    "node_modules/@sveltia/cms/dist/sveltia-cms.js": "admin/sveltia-cms.js",
  });
  config.addPassthroughCopy(
    { "node_modules/@sveltia/cms/dist/chunks": "admin/chunks" },
    { filter: (fichier) => !fichier.endsWith(".map") },
  );
  for (const [nom, graisses] of Object.entries(polices)) {
    for (const g of graisses) {
      const fichier = `${nom}-${g}-normal.woff2`;
      config.addPassthroughCopy({
        [`node_modules/@fontsource/${nom}/files/${fichier}`]: `fonts/${fichier}`,
      });
    }
  }

  // Champ dans la langue de la page, sinon en français.
  config.addFilter("tr", (fiche, champ, lang) => {
    const v = fiche[`${champ}_${lang}`];
    return v && v.length ? v : fiche[`${champ}_fr`];
  });
  config.addFilter("adresse", adresse);
  config.addFilter("lignes", (texte) => (texte || "").split("\n").map((l) => l.trim()).filter(Boolean));
  config.addFilter("markdown", (texte) => videos(md.render(texte || "")));
  config.addFilter("lienWeb", (liens) => (LIEN_WEB.test(liens || "") ? liens : ""));
  config.addFilter("formulaireIntegre", formulaireIntegre);
  config.addFilter("dateLongue", (jour, lang, semaine) =>
    new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "fr-FR", {
      weekday: semaine ? "long" : undefined,
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(`${jour}T00:00:00Z`)),
  );
  config.addFilter("heure", (h, lang) => (lang === "en" ? h : h.replace(/^0/, "").replace(":", "h")));
  config.addFilter("par", (liste, cle) => {
    const groupes = new Map();
    for (const x of liste) groupes.set(x[cle], [...(groupes.get(x[cle]) || []), x]);
    return [...groupes].map(([nom, elements]) => ({ nom, elements }));
  });
  config.addFilter("limit", (liste, n) => liste.slice(0, n));
  config.addFilter("deCategorie", (liste, c) => (c ? liste.filter((a) => a.categorie === c) : liste));
  config.addAsyncFilter("qr", (texte) => QRCode.toString(texte, { type: "svg", margin: 2 }));

  return {
    dir: { input: "src", output: "_site" },
    pathPrefix: process.env.PATH_PREFIX || "/",
    markdownTemplateEngine: false,
  };
}
