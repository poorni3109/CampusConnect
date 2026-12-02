export function initNavigation(onNavigate) {
  document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      onNavigate(button.dataset.page);
      document.getElementById("sidebar").classList.remove("open");
    });
  });
  document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => {
      const page = button.dataset.go;
      document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.page === page));
      onNavigate(page);
    });
  });
  document.getElementById("mobile-menu").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });
}
export function showPage(page) {
  document.querySelectorAll(".page").forEach(section => section.classList.toggle("active", section.id === `page-${page}`));
}
