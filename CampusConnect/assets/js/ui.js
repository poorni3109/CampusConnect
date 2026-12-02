export function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}
export function emptyState(message) {
  const el = document.createElement("div");
  el.className = "empty-state";
  el.textContent = message;
  return el;
}
export function makeCard(title, lines = []) {
  const card = document.createElement("article");
  card.className = "data-card";
  const h = document.createElement("h3");
  h.textContent = title;
  card.append(h);
  lines.forEach(text => {
    const p = document.createElement("p");
    p.textContent = text;
    card.append(p);
  });
  return card;
}
export function addButton(label, className, handler) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = className;
  btn.textContent = label;
  btn.addEventListener("click", handler);
  return btn;
}
