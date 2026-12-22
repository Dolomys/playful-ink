import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
function checkText(file) {
  return readFileSync(file, "utf8");
}
for (const [lib, ext, count] of [
  ["icons", "svg", 256],
  ["avatars", "webp", 23],
]) {
  test(lib + " — assets, catalog and archives", async () => {
    const { catalog, sources } = await import(
      "../packages/" + lib + "/index.js"
    );
    assert.equal(catalog.length, count);
    assert.equal(new Set(catalog.map((i) => i.id)).size, count);
    const archive = execFileSync(
      "tar",
      [
        "-tzf",
        "dist/playful-ink-" +
          lib +
          "-" +
          JSON.parse(checkText("packages/" + lib + "/package.json")).version +
          ".tgz",
      ],
      { encoding: "utf8" },
    ).split("\n");
    const zip = execFileSync("unzip", ["-Z1", "dist/" + lib + ".zip"], {
      encoding: "utf8",
    }).split("\n");
    assert(archive.includes("package/react.js"));
    assert(archive.includes("package/index.d.ts"));
    for (const { id } of catalog) {
      const path = ext + "/" + id + "." + ext;
      assert(archive.includes("package/" + path));
      assert(zip.includes(path));
      assert.deepEqual(
        Buffer.from(sources[id].split(",")[1], "base64"),
        readFileSync("dist/" + path),
      );
      if (ext === "svg")
        assert(checkText("packages/icons/ink.svg").includes('id="' + id + '"'));
    }
  });
}
test("The skill is self-contained", () => {
  const files = readdirSync("skills/playful-ink", { recursive: true });
  assert(!files.some((f) => /\.(webp|svg)$/.test(f)));
  for (const file of ["SKILL.md", "assets/GUIDE.md", "assets/index.html"])
    assert.doesNotMatch(
      checkText("skills/playful-ink/" + file),
      /bibi|images\/|mascotte/i,
    );
});
test("Gallery scripts and assets", () => {
  execFileSync(process.execPath, ["--input-type=module", "--check"], {
    input: checkText("dist/app.js"),
  });
  for (const [, file] of checkText("dist/index.html").matchAll(
    /(?:href|src)="(?!#|https:|\.\/)([^"]+)"/g,
  ))
    readFileSync("dist/" + file);
});
test("New arrivals and legacy links", () => {
  const catalog = JSON.parse(checkText("packages/icons/catalog.json"));
  assert.equal(catalog.filter((i) => i.since === "1.1.0").length, 141);
  assert.equal(new Set(catalog.map((i) => i.group)).size, 18);
  assert.equal(catalog.find((i) => i.id === "surf").group, "Ocean");
  assert.equal(checkText("dist/ink.svg"), checkText("packages/icons/ink.svg"));
  const old = JSON.parse(
    execFileSync(
      "tar",
      ["-xOzf", "dist/playful-ink-icons-1.0.0.tgz", "package/catalog.json"],
      { encoding: "utf8" },
    ),
  );
  assert.deepEqual(
    catalog.slice(0, old.length).map((i) => i.id),
    old.map((i) => i.id),
  );
});
test("English avatar names and legacy aliases", async () => {
  const { sources, catalog } = await import("../packages/avatars/index.js");
  assert.equal(catalog[0].name, "Fox");
  assert.equal(sources.renard, sources.fox);
  assert.equal(sources.tigre, sources.tiger);
  assert.equal(Object.keys(sources).length, 23);
  assert.deepEqual(
    readFileSync("dist/webp/tigre.webp"),
    readFileSync("dist/webp/tiger.webp"),
  );
});
