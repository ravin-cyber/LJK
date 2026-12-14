
const langBtn = document.getElementById("langBtn");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

let language = "ta";

langBtn.addEventListener("click", () => {
  language = language === "ta" ? "en" : "ta";

  document.querySelectorAll("[data-ta][data-en]")
    .forEach(el => {
      el.textContent = el.dataset[language];
    });

  langBtn.textContent =
    language === "ta" ? "EN" : "தமிழ்";

  document.documentElement.lang = language;
});

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});
