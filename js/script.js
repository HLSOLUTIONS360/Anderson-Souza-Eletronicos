// Menu mobile
const btnMenu = document.getElementById("btnMenu");
const nav = document.getElementById("nav");

btnMenu.addEventListener("click", () => {
  nav.classList.toggle("open");
});

// Fechar menu ao clicar em um link (mobile)
document.querySelectorAll(".nav__list a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

// Botão voltar ao topo
const btnTop = document.getElementById("btnTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 250) {
    btnTop.classList.add("show");
  } else {
    btnTop.classList.remove("show");
  }
});

btnTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Ano automático no footer
const yearSpan = document.getElementById("year");
yearSpan.textContent = new Date().getFullYear();

// Apenas para o protótipo: impedir envio real do formulário
const form = document.querySelector(".contact__form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  alert(
 
  );
});
