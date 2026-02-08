export async function loadProducts() {
  const res = await fetch("./data/products.json", { cache: "no-store" });
  if (!res.ok) throw new Error("Falha ao carregar produtos.json");
  return await res.json();
}

export function qs(sel, el=document){ return el.querySelector(sel); }
export function qsa(sel, el=document){ return [...el.querySelectorAll(sel)]; }

export function icon(name){
  // ícones simples em SVG inline (sem CDN)
  const map = {
    search: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10 18a8 8 0 1 1 5.29-14A8 8 0 0 1 10 18Zm11.71 2.29-5.4-5.4a10 10 0 1 0-1.41 1.41l5.4 5.4a1 1 0 0 0 1.41-1.41Z"/></svg>`,
    close: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 0 0 5.7 7.11L10.59 12 5.7 16.89a1 1 0 1 0 1.41 1.41L12 13.41l4.89 4.89a1 1 0 0 0 1.41-1.41L13.41 12l4.89-4.89a1 1 0 0 0 0-1.4Z"/></svg>`,
    link: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10.59 13.41a1 1 0 0 0 1.41 1.41l3.3-3.3a3 3 0 0 0-4.24-4.24l-1.3 1.3a1 1 0 1 0 1.41 1.41l1.3-1.3a1 1 0 0 1 1.41 1.41l-3.3 3.3ZM7 17a5 5 0 0 1 0-7.07l1.4-1.4a1 1 0 0 1 1.42 1.41l-1.41 1.41a3 3 0 1 0 4.24 4.24l1.41-1.41a1 1 0 1 1 1.41 1.41l-1.4 1.4A5 5 0 0 1 7 17Zm10-10a5 5 0 0 1 0 7.07l-1.4 1.4a1 1 0 1 1-1.41-1.41l1.41-1.41a3 3 0 1 0-4.24-4.24l-1.41 1.41a1 1 0 0 1-1.41-1.41l1.4-1.4A5 5 0 0 1 17 7Z"/></svg>`
  };
  return map[name] || "";
}
