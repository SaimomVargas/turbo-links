import { readFile, writeFile } from "node:fs/promises";

const indexUrl = new URL("../dist/index.html", import.meta.url);
const serverUrl = new URL("../dist-ssr/entry-server.js", import.meta.url);

const { render } = await import(serverUrl.href);
const html = render();

const template = await readFile(indexUrl, "utf8");
const marker = '<div id="root"></div>';

if (!template.includes(marker)) {
  throw new Error("Marcador <div id=\"root\"></div> não encontrado no index.html");
}

const output = template.replace(marker, `<div id="root">${html}</div>`);
await writeFile(indexUrl, output);

console.log(`Pré-renderização concluída: ${html.length} caracteres no #root.`);
