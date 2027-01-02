// Next exports /about as about.html plus an about/ folder without an index, so the server answers
// /about/ with 403. Copy each page into its folder; its canonical still points to /about.
import { copyFileSync, existsSync, readdirSync } from "node:fs";

for (const file of readdirSync("out", { recursive: true, encoding: "utf8" })) {
  if (!file.endsWith(".html") || file === "_not-found.html") continue;
  const folder = `out/${file.slice(0, -".html".length)}`;
  if (existsSync(folder)) copyFileSync(`out/${file}`, `${folder}/index.html`);
}
