// Change avec le contenu de la feuille de style : les visiteurs ne gardent pas l'ancienne en mémoire.
import { createHash } from "node:crypto";
import fs from "node:fs";

export default () => createHash("sha1").update(fs.readFileSync("src/css/style.css")).digest("hex").slice(0, 8);
