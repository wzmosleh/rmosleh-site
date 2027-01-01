// Valeurs communes à toutes les pages : langue, textes et titre.
export default {
  layout: "base.njk",
  eleventyComputed: {
    t: (d) => d.textes[d.lang || "fr"],
    racine: (d) => (d.lang === "ar" ? "/ar/" : "/"),
    titre: (d) => d.titre || (d.cle ? d.textes[d.lang || "fr"].titres[d.cle] : ""),
  },
};
