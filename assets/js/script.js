document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelectorAll("[data-year]");
  year.forEach(el => el.textContent = new Date().getFullYear());
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar .nav-link").forEach(link => {
    const href = link.getAttribute("href") || "";
    if (href.endsWith(current)) link.classList.add("active");
  });
  document.querySelectorAll("[data-search]").forEach(input => {
    input.addEventListener("input", () => {
      const q = input.value.toLowerCase().trim();
      document.querySelectorAll("[data-product]").forEach(card => {
        card.hidden = !card.innerText.toLowerCase().includes(q);
      });
    });
  });
  document.querySelectorAll("form[data-demo-form]").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const msg = form.querySelector("[data-form-message]");
      if (msg) msg.textContent = "Demo form only: connect a real email or form service before publishing.";
      form.reset();
    });
  });
});
