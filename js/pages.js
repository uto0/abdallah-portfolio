/* Optional motion: without GSAP, or with reduced motion, the page is simply shown. */
(function () {
  if (!window.gsap || !window.ScrollTrigger || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.from(".hero > *", { y: 30, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.1, clearProps: "all" });
  var items = gsap.utils.toArray(".rows > div, .work > a, details").filter(function (el) {
    return el.getBoundingClientRect().top > innerHeight;
  });
  gsap.set(items, { y: 36, opacity: 0 });
  ScrollTrigger.batch(items, { start: "top 94%", once: true, onEnter: function (b) {
    gsap.to(b, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.09, clearProps: "all" });
  } });
})();
