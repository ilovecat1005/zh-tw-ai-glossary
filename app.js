import { TERMS, CATEGORIES } from "./terms.js";

const $ = (id) => document.getElementById(id);
const query = $("query");
const chips = $("category-chips");
const cards = $("cards");
const empty = $("empty");

let activeCategory = "全部";

function renderChips() {
  chips.textContent = "";
  for (const cat of ["全部", ...CATEGORIES]) {
    const b = document.createElement("button");
    b.className = "chip" + (cat === activeCategory ? " active" : "");
    b.textContent = cat;
    b.addEventListener("click", () => { activeCategory = cat; render(); });
    chips.append(b);
  }
}

function render() {
  const q = query.value.trim().toLowerCase();
  cards.textContent = "";
  let shown = 0;

  for (const term of TERMS) {
    if (activeCategory !== "全部" && term.category !== activeCategory) continue;
    const haystack = `${term.en} ${term.zh} ${term.body} ${term.note || ""}`.toLowerCase();
    if (q && !haystack.includes(q)) continue;
    shown += 1;

    const card = document.createElement("article");
    card.className = "card";

    const h2 = document.createElement("h2");
    h2.innerHTML = `${esc(term.en)}　<span class="zh">${esc(term.zh)}</span>`;
    const cat = document.createElement("span");
    cat.className = "cat";
    cat.textContent = term.category;
    h2.append(cat);

    const body = document.createElement("p");
    body.textContent = term.body;

    card.append(h2, body);

    if (term.note) {
      const note = document.createElement("p");
      note.className = "note";
      note.innerHTML = `<b>台灣用法：</b>${esc(term.note)}`;
      card.append(note);
    }
    if (term.example) {
      const ex = document.createElement("p");
      ex.className = "example";
      ex.textContent = `例：${term.example}`;
      card.append(ex);
    }
    cards.append(card);
  }

  empty.hidden = shown > 0;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

query.addEventListener("input", render);
renderChips();
render();
