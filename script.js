const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav-wrap");

menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("menu-open");
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("menu-open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

const form = document.querySelector("#enquiry-form");
const status = document.querySelector(".form-status");

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "Thank you. Your enquiry has been received.";
  form.reset();
});
