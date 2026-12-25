document.addEventListener("DOMContentLoaded", () => {
  const loader = document.querySelector(".page-loader");
  const panels = [...document.querySelectorAll(".panel")];
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const triggers = [...document.querySelectorAll("[data-section]")];
  const sidebar = document.querySelector(".sidebar");
  const mobileToggle = document.querySelector(".mobile-toggle");


  // Motion: GSAP is optional. Without it, or with reduced motion, everything stays visible.
  const motion = window.gsap && window.ScrollTrigger && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (motion) gsap.registerPlugin(ScrollTrigger);
  let ctx;

  function animatePanel(panel) {
    if (!motion) return;
    ctx?.revert();
    const scroller = matchMedia("(max-width: 820px)").matches ? window : panel;
    ctx = gsap.context(() => {
      const intro = panel.querySelectorAll(".hero-content > *, .section-header > *");
      gsap.from(intro, { y: 36, autoAlpha: 0, duration: .9, ease: "power3.out", stagger: .09, clearProps: "all" });

      const items = panel.querySelectorAll(".about-layout > *, .stats-grid article, .project-card, .services-list article, .timeline-item, .contact-layout > *");
      if (!items.length) return;
      gsap.set(items, { y: 48, autoAlpha: 0 });
      ScrollTrigger.batch(items, {
        scroller,
        start: "top 92%",
        once: true,
        onEnter: batch => gsap.to(batch, { y: 0, autoAlpha: 1, duration: .8, ease: "power3.out", stagger: .1, clearProps: "all" })
      });
    }, panel);
    ScrollTrigger.refresh();
  }

  function showSection(name, updateHash = true) {
    const target = document.querySelector(`[data-panel="${name}"]`);
    if (!target) return;

    panels.forEach(panel => panel.classList.toggle("active", panel === target));
    navLinks.forEach(link => link.classList.toggle("active", link.dataset.section === name));
    target.scrollTop = 0;
    if (matchMedia("(max-width: 820px)").matches) window.scrollTo(0, 0);
    animatePanel(target);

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

  loader.classList.add("hidden");

  const initial = location.hash.replace("#", "");
  if (initial && document.querySelector(`[data-panel="${initial}"]`)) {
    showSection(initial, false);
  } else {
    animatePanel(document.querySelector(".panel.active"));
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

});
