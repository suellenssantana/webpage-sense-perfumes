// Contato: comportamento mínimo (placeholder)
document.addEventListener("submit", (e) => {
  const form = e.target.closest("form");
  if (!form) return;
  e.preventDefault();
  alert("Mensagem enviada! (demo) \nDepois você pode integrar com e-mail, WhatsApp ou backend.");
  form.reset();
});
