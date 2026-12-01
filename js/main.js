// Мобильное меню
document.querySelectorAll(".menu-toggle").forEach(btn => {
  btn.addEventListener("click", () => {
    const nav = btn.parentElement.querySelector(".main-nav");
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
});
