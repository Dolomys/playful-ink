import {
  mkdirSync,
  cpSync,
  readFileSync,
  writeFileSync,
  rmSync,
} from "node:fs";
import { execFileSync } from "node:child_process";
import { join, resolve } from "node:path";
const out = resolve("dist");
const json = (file) => JSON.parse(readFileSync(file, "utf8"));
rmSync(out, { force: true, recursive: true });
mkdirSync(out);
cpSync("site", out, { recursive: true });
cpSync("skills/playful-ink/assets/fonts", join(out, "fonts"), {
  recursive: true,
});
writeFileSync(join(out, ".nojekyll"), "");
const data = { versions: {} };
for (const lib of ["icons", "avatars"]) {
  const dir = resolve("packages", lib),
    icons = lib === "icons",
    ext = icons ? "svg" : "webp",
    component = icons ? "Icon" : "Avatar";
  data.versions[lib] = json(join(dir, "package.json")).version;
  const catalog = (data[lib] = json(join(dir, "catalog.json")));
  if (icons) {
    const symbols = catalog.map(({ id }) => {
      const svg = readFileSync(join(dir, ext, id + ".svg"), "utf8").trim();
      return svg
        .replace(
          '<svg xmlns="http://www.w3.org/2000/svg"',
          '<symbol id="' + id + '"',
        )
        .replace("</svg>", "</symbol>");
    });
    const sprite =
      '<svg xmlns="http://www.w3.org/2000/svg">' +
      symbols.join("\n") +
      "</svg>";
    writeFileSync(join(dir, "ink.svg"), sprite);
    writeFileSync(join(out, "ink.svg"), sprite);
  }
  const assets = {};
  for (const { id } of catalog) {
    const file = join(dir, ext, id + "." + ext);
    assets[id] =
      "data:image/" +
      (icons ? "svg+xml" : "webp") +
      ";base64," +
      readFileSync(file).toString("base64");
  }
  const aliases = icons ? {} : json(join(dir, "aliases.json"));
  const save = (file, text) => writeFileSync(join(dir, file), text + "\n");
  save(
    "index.js",
    "export const catalog = " +
      JSON.stringify(catalog) +
      ";\nexport const sources = " +
      JSON.stringify(assets) +
      ";\nfor (const [oldId,id] of Object.entries(" +
      JSON.stringify(aliases) +
      ")) Object.defineProperty(sources,oldId,{value:sources[id]});",
  );
  save(
    "index.d.ts",
    "export type Id = " +
      Object.keys({ ...assets, ...aliases })
        .map((id) => JSON.stringify(id))
        .join(" | ") +
      ";\nexport declare const sources: Record<Id,string>;\nexport declare const catalog: {id:Id;name:string;group:string;keywords:string;since?:string}[];",
  );
  save(
    "react.js",
    `import {createElement} from "react";
import {sources} from "./index.js";
export function ${component}({name,size=48,alt="",style,...props}){
 return createElement("img",{width:size,height:size,alt,...props,src:sources[name],style:{${icons ? "" : 'borderRadius:"50%",'}...style}})
}`,
  );
  save(
    "react.d.ts",
    `import type {ImgHTMLAttributes,ReactElement} from "react";
import type {Id} from "./index.js";
export declare function ${component}(props: Omit<ImgHTMLAttributes<HTMLImageElement>,"src"|"name"> & {name:Id;size?:number}):ReactElement;`,
  );
  cpSync(join(dir, ext), join(out, ext), { recursive: true });
  for (const [oldId, id] of Object.entries(aliases)) {
    cpSync(join(out, ext, id + "." + ext), join(out, ext, oldId + "." + ext));
  }
  execFileSync(
    "zip",
    [
      "-q",
      "-r",
      join(out, lib + ".zip"),
      ext,
      "catalog.json",
      ...(icons ? ["ink.svg"] : []),
    ],
    { cwd: dir },
  );
  const [pack] = JSON.parse(
    execFileSync(
      "npm",
      ["pack", "--json", "--ignore-scripts", "--pack-destination", out],
      { cwd: dir },
    ),
  );
  console.log(pack.filename, catalog.length);
}
writeFileSync(join(out, "data.js"), "export default " + JSON.stringify(data));
