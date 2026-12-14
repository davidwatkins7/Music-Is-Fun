import{readFile,writeFile}from"node:fs/promises";import{resolve}from"node:path";
const root=resolve(import.meta.dirname,".."),src=await readFile(resolve(root,"worker/index.js"),"utf8"),hero=await readFile(resolve(root,"assets/guitars-hero.jpg"));
await writeFile(resolve(root,"dist/server/index.js"),src.replace("__HERO_DATA__",hero.toString("base64")));
