import { loadProducts, qs, icon } from "./data.js";

let PRODUCTS = [];
let FILTER = "";

function cardTemplate(p){
  return `
  <article class="card" role="button" tabindex="0" aria-label="Abrir detalhes de ${p.name}" data-id="${p.id}">
    <div class="card__img">
      <img src="${p.image}" alt="Imagem do perfume ${p.name}" loading="lazy" />
    </div>
    <div class="card__body">
      <h3 class="card__name">${p.name}</h3>
      <div class="card__meta">
        <span class="badge">${p.type}</span>
        <span class="muted">${p.family}</span>
      </div>
      <p class="muted">${p.short}</p>
      <div class="card__cta" aria-label="Links de compra">
        <a class="linkbtn linkbtn--ml" href="${p.links.ml}" target="_blank" rel="noopener">Mercado Livre</a>
        <a class="linkbtn linkbtn--shopee" href="${p.links.shopee}" target="_blank" rel="noopener">Shopee</a>
        <a class="linkbtn linkbtn--amazon" href="${p.links.amazon}" target="_blank" rel="noopener">Amazon</a>
      </div>
    </div>
  </article>`;
}

function render(){
  const grid = qs("#grid");
  const list = PRODUCTS.filter(p => {
    if (!FILTER) return true;
    const f = FILTER.toLowerCase();
    return (
      p.name.toLowerCase().includes(f) ||
      p.family.toLowerCase().includes(f) ||
      p.type.toLowerCase().includes(f) ||
      p.short.toLowerCase().includes(f) ||
      Object.values(p.notes).flat().join(" ").toLowerCase().includes(f)
    );
  });
  grid.innerHTML = list.map(cardTemplate).join("");
}

function openModal(product){
  const modal = qs("#modal");
  qs("#mTitle").textContent = product.name;
  qs("#mName").textContent = product.name;
  qs("#mFamily").textContent = `${product.type} • ${product.family}`;
  qs("#mDesc").textContent = product.short;
  qs("#mImg").src = product.image;
  qs("#mImg").alt = `Imagem do perfume ${product.name}`;

  qs("#kvIntensity").textContent = product.details.intensity;
  qs("#kvLongevity").textContent = product.details.longevity;
  qs("#kvSillage").textContent = product.details.sillage;
  qs("#kvOccasion").textContent = product.details.occasion;
  qs("#kvSeason").textContent = product.details.season;

  const note = (arr) => arr.map(x => `<li>${x}</li>`).join("");
  qs("#notesTop").innerHTML = note(product.notes.top);
  qs("#notesHeart").innerHTML = note(product.notes.heart);
  qs("#notesBase").innerHTML = note(product.notes.base);

  const ml = qs("#buyML");
  const sh = qs("#buyShopee");
  const am = qs("#buyAmazon");
  ml.href = product.links.ml;
  sh.href = product.links.shopee;
  am.href = product.links.amazon;

  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  // Focus
  const closeBtn = qs("#closeModal");
  closeBtn.focus();
}

function closeModal(){
  const modal = qs("#modal");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function bind(){
  const input = qs("#searchInput");
  input.addEventListener("input", (e) => {
    FILTER = e.target.value.trim();
    render();
  });

  const grid = qs("#grid");
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;

    // If user clicked a buy link, don't open modal
    if (e.target.closest("a")) return;

    const id = card.dataset.id;
    const product = PRODUCTS.find(p => p.id === id);
    if (product) openModal(product);
  });

  grid.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest(".card");
    if (!card) return;
    e.preventDefault();
    const product = PRODUCTS.find(p => p.id === card.dataset.id);
    if (product) openModal(product);
  });

  const modal = qs("#modal");
  qs("#closeModal").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.getAttribute("aria-hidden") === "false") closeModal();
  });
}

async function init(){
  // insert icons
  qs("#searchIcon").innerHTML = icon("search");
  qs("#closeIcon").innerHTML = icon("close");

  PRODUCTS = await loadProducts();
  render();
  bind();
}

init().catch(err => {
  console.error(err);
  const msg = qs("#error");
  if (msg) msg.textContent = "Erro ao carregar o catálogo. Veja o console para detalhes.";
});
