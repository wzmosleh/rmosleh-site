import { HtmlBasePlugin } from "@11ty/eleventy";

const polices = {
  "source-serif-4": ["latin-400", "latin-600"],
  "source-sans-3": ["latin-400", "latin-600"],
  amiri: ["arabic-400", "arabic-700"],
  "noto-naskh-arabic": ["arabic-400", "arabic-600"],
};

export default function (config) {
  // Réécrit les liens selon PATH_PREFIX : adresse GitHub d'abord, rmosleh.com ensuite.
  config.addPlugin(HtmlBasePlugin);

  config.addPassthroughCopy("src/css");
  config.addPassthroughCopy("src/images");
  config.addPassthroughCopy("src/admin");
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

  return {
    dir: { input: "src", output: "_site" },
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
}
