document.addEventListener("DOMContentLoaded", () => {
  const loader = document.querySelector(".page-loader");
  const panels = [...document.querySelectorAll(".panel")];
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const triggers = [...document.querySelectorAll("[data-section]")];
  const sidebar = document.querySelector(".sidebar");
  const mobileToggle = document.querySelector(".mobile-toggle");

  window.addEventListener("load", () => {
    setTimeout(() => loader.classList.add("hidden"), 350);
  });

  function showSection(name, updateHash = true) {
    const target = document.querySelector(`[data-panel="${name}"]`);
    if (!target) return;

    panels.forEach(panel => panel.classList.toggle("active", panel === target));
    navLinks.forEach(link => link.classList.toggle("active", link.dataset.section === name));
    target.scrollTop = 0;

    if (updateHash) history.replaceState(null, "", `#${name}`);
    sidebar.classList.remove("open");
    mobileToggle.classList.remove("open");
    mobileToggle.setAttribute("aria-expanded", "false");
  }

  triggers.forEach(trigger => {
    trigger.addEventListener("click", event => {
      const name = trigger.dataset.section;
      if (!name) return;
      event.preventDefault();
      showSection(name);
    });
  });

  mobileToggle.addEventListener("click", () => {
    const open = sidebar.classList.toggle("open");
    mobileToggle.classList.toggle("open", open);
    mobileToggle.setAttribute("aria-expanded", String(open));
  });

  const initial = location.hash.replace("#", "");
  if (initial && document.querySelector(`[data-panel="${initial}"]`)) {
    showSection(initial, false);
  }

  document.querySelectorAll(".tab-btn").forEach(button => {
    button.addEventListener("click", () => {
      const tab = button.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.toggle("active", btn === button));
      document.querySelectorAll(".tab-panel").forEach(panel => {
        panel.classList.toggle("active", panel.dataset.tabPanel === tab);
      });
    });
  });

  const modal = document.querySelector(".project-modal");
  const modalTitle = document.querySelector(".modal-title");

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".project-open").forEach(button => {
    button.addEventListener("click", event => {
      event.stopPropagation();
      modalTitle.textContent = button.dataset.project;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  document.querySelector(".modal-close").addEventListener("click", closeModal);
  document.querySelector(".modal-backdrop").addEventListener("click", closeModal);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
  });
});
