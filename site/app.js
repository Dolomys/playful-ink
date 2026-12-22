import data from "./data.js";
const $ = (s) => document.querySelector(s);
const repo = "https://github.com/Dolomys/playful-ink";
const colors = [
  "#e2d6ff",
  "#ffdf91",
  "#c9e6ff",
  "#ffceab",
  "#fff0a7",
  "#ffcadd",
  "#baf1cd",
  "#ddd7ff",
];
const icon = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const input = $("input"),
  grid = $(".grid"),
  dlg = $("dialog"),
  body = $("#body");
const normalize = (s) =>
  s
    .toLowerCase()
    .replaceAll("œ", "oe")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
let lib, ext, group, all, component;
const latest = "Nouveautés";
const isNew = (item) => item.since === data.versions.icons;
const icons = [
  ...data.icons.filter(isNew),
  ...data.icons.filter((i) => !isNew(i)),
];
const featured = [
  "surf",
  "surfer",
  "wave",
  "snorkel",
  "kayak",
  "ski",
  "backpack",
  "campfire",
];
const rank = (item) => {
  const i = featured.indexOf(item.id);
  return i < 0 ? featured.length : i;
};
icons.sort((a, b) => rank(a) - rank(b));
data.icons = icons;

function select(type) {
  lib = type;
  const svg = lib === "icons";
  ext = svg ? "svg" : "webp";
  all = group = svg ? "Toutes" : "Tous";
  component = svg ? "Icon" : "Avatar";
  input.value = "";
  input.placeholder = "Rechercher…";
  document
    .querySelectorAll("[data-tab]")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.tab === type));
  $(".filters").replaceChildren(
    ...[
      all,
      ...(svg ? [latest] : []),
      ...new Set(data[lib].map((i) => i.group)),
    ].map((name) => {
      const button = document.createElement("button");
      button.textContent = name;
      button.onclick = () => {
        group = name;
        if (svg)
          history.replaceState(
            null,
            "",
            name === latest ? "#nouveautes" : "#icones",
          );

        render();
      };
      return button;
    }),
  );
  $(".filters").scrollLeft = 0;
  render();
}
function panel(item) {
  const image =
    ext === "svg"
      ? `<svg class="drawing" viewBox="0 0 80 80" aria-hidden="true"><use href="ink.svg#${item.id}"/></svg>`
      : `<img src="webp/${item.id}.webp" alt="">`;
  return `<span class="panel" style="--color:${colors[data[lib].indexOf(item) % colors.length]}">${image}</span>`;
}
function render() {
  document
    .querySelectorAll(".filters button")
    .forEach((b) => b.setAttribute("aria-pressed", b.textContent === group));
  const terms = normalize(input.value.trim())
    .split(/\s+/)
    .map((t) => (t.length > 3 ? t.replace(/s$/, "") : t));
  const items = data[lib].filter(
    (i) =>
      (group === all || i.group === group || (group === latest && isNew(i))) &&
      terms.every((t) => normalize(Object.values(i).join(" ")).includes(t)),
  );
  grid.replaceChildren(
    ...items.map((i) => {
      const button = document.createElement("button");
      button.className = "tile" + (ext === "webp" ? " face" : "");
      button.innerHTML = panel(i) + "<strong>" + i.name + "</strong>";
      button.onclick = () => detail(i);
      return button;
    }),
  );
  $(".empty").hidden = !!items.length;
}
input.oninput = render;
$("#reset").onclick = () => select(lib);
function route() {
  if (!lib || ["#avatars", "#icones", "#nouveautes"].includes(location.hash))
    select(location.hash === "#avatars" ? "avatars" : "icons");
  if (location.hash === "#nouveautes") {
    group = latest;
    render();
  }
  if (
    ["#icones", "#avatars", "#collection", "#nouveautes"].includes(
      location.hash,
    )
  )
    $("#collection").scrollIntoView();
}
window.onhashchange = route;
document.querySelectorAll(".links a").forEach((link) => {
  link.onclick = () => {
    if (location.hash === link.hash) route();
  };
});
route();
document.querySelectorAll("[data-tab]").forEach(
  (b) =>
    (b.onclick = () => {
      const id = b.dataset.tab;
      history.replaceState(null, "", id === "icons" ? "#icones" : "#avatars");
      select(id);
    }),
);
const code = (text, label) =>
  `<button class="code" title="Copier" aria-label="Copier ${label}"><span>${text.replaceAll("<", "&lt;")}</span>${icon("copy")}</button>`;
function modal(title, tag, html) {
  body.innerHTML = `<span class="tag">${tag}</span><h2 id="heading">${title}</h2>${html}`;
  dlg.showModal();
  dlg.scrollTop = 0;
}
$(".close").onclick = () => dlg.close();
dlg.onclick = (e) => {
  if (e.target === dlg) {
    const r = dlg.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dlg.close();
  }
};
async function copy(button, text) {
  try {
    await navigator.clipboard.writeText(text);
    const old = button.innerHTML;
    button.textContent = "Copié !";
    button.disabled = true;
    setTimeout(() => {
      button.innerHTML = old;
      button.disabled = false;
    }, 1400);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("aria-label", "Texte à copier");
    body.append(area);
    area.select();
  }
}
body.onclick = (e) => {
  const b = e.target.closest(".code");
  if (b && !b.disabled) copy(b, b.querySelector("span").textContent);
};
document.querySelectorAll("[data-skill]").forEach(
  (b) =>
    (b.onclick = () =>
      modal(
        "Playful Ink",
        "Skill de design",
        `
<p>Papier crème, contours à l’encre et boutons en relief. Le skill adapte les couleurs, la typo et les interactions à ton projet.</p>
<b>1. Dans ton terminal</b>${code("npx skills add Dolomys/playful-ink -g", "la commande")}
<b>2. Essaie dans Codex</b>${code("$playful-ink Transforme l’accueil de mon carnet de voyage. Mets la prochaine étape en avant et anime le tampon à la validation.", "le prompt")}
<p>Les deux collections sont facultatives et s’installent séparément.</p>
<a class="primary btn" href="${repo}/blob/main/skills/playful-ink/assets/GUIDE.md">Lire le guide ${icon("arrow")}</a>`,
      )),
);
function install() {
  return code(
    "npm install https://dolomys.github.io/playful-ink/playful-ink-" +
      lib +
      "-" +
      data.versions[lib] +
      ".tgz",
    "la commande npm",
  );
}
function detail(item) {
  const file = ext + "/" + item.id + "." + ext;
  modal(
    item.name,
    item.group,
    `<div class="${ext === "webp" ? "face" : ""}">${panel(item)}</div>
 <a class="btn primary" href="${file}" download>${icon("down")} Télécharger le ${ext === "svg" ? "SVG" : "WebP"}</a>
 ${ext === "svg" ? '<button class="btn" id="raw">' + icon("copy") + "Copier le SVG</button>" : ""}
 <details><summary>Utiliser avec React</summary><p>Installe le pack une seule fois.</p>${install()}<p>Puis importe le composant.</p>${code("import { " + component + ' } from "@playful-ink/' + lib + '/react"\n\n<' + component + ' name="' + item.id + '" size={64} alt="' + item.name + '" />', "le composant")}</details>`,
  );
  if ($("#raw")) {
    const button = $("#raw");
    const content = fetch(file)
      .then((r) => (r.ok ? r.text() : null))
      .catch(() => null);
    button.onclick = async () => {
      const text = await content;
      if (text) copy(button, text);
      else button.textContent = "SVG indisponible";
    };
  }
}
$("#pack").onclick = () =>
  modal(
    ext === "svg" ? "256 icônes SVG" : "23 avatars WebP",
    "Collection complète",
    `
 <p>${ext === "svg" ? "Chaque dessin en SVG, la planche de symboles et le catalogue des mots-clés." : "Les portraits en WebP 192 × 192 px avec leur catalogue."}</p>
 <a class="primary btn" download href="${lib}.zip">${icon("down")} Télécharger le ZIP</a>
 <b>Installer avec npm</b>${install()}
 <a href="${repo}/tree/main/packages/${lib}">Documentation ${icon("arrow")}</a>`,
  );
