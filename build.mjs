// npm run build: один файл скрипта, один файл стилів, шрифти поруч.
import { build } from "esbuild";
import { cpSync, statSync, readdirSync } from "node:fs";
import { gzipSync } from "node:zlib"; import { readFileSync } from "node:fs";
await build({ entryPoints: ["src/main.js", "src/style.css"], outdir: ".", bundle: true, minify: true, format: "esm", splitting: true, target: "es2022", loader: { ".woff2": "file" }, assetNames: "fonts/[name]", chunkNames: "[name]-[hash]", external: ["*.webp"], legalComments: "none" });
for (const f of readdirSync(".")) if (/\.(js|css|html)$/.test(f)) console.log(f, Math.round(gzipSync(readFileSync(`./${f}`)).length / 1024) + " КБ стиснуто");
