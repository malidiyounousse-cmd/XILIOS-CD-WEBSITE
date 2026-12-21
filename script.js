let lang = "fr";
const langBtn = document.getElementById("langBtn");
langBtn.addEventListener("click", () => {
  lang = lang === "fr" ? "en" : "fr";
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-fr][data-en]").forEach(el => {
    el.textContent = el.dataset[lang];
  });
  langBtn.textContent = lang === "fr" ? "FR / EN" : "EN / FR";
});
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});
document.querySelectorAll("#nav a").forEach(a => a.addEventListener("click", () => {
  document.getElementById("nav").classList.remove("open");
}));
document.getElementById("loginBtn").addEventListener("click", () => {
  const note = document.getElementById("loginNote");
  note.textContent = lang === "fr"
    ? "Aperçu uniquement. Une authentification réelle doit être créée côté serveur avant toute mise en ligne de l'espace admin."
    : "Preview only. Real authentication must be implemented server-side before the admin area goes live.";
});
